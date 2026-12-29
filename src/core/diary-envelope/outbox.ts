// T-W3-06：diary-envelope 五域拆解（outbox 域）。所有导出由 ../diary-envelope.ts 统一 re-export。

import { recordSyncReconcileFailure } from "../sync-reconcile-diagnostics";
import { HOME_STORAGE_PREFIX, DiaryReadbackVerificationError, DiaryCorruptError, SiyuanDiaryTransport, ShardEventRecord, loadReconcileState, saveReconcileState, sha256Hex, isConfirmedFileNotFoundError, compareRecordVersion } from "./types";

export function getWriteShardMonth(recordedAt: string): string {
    const raw = String(recordedAt || "").trim();
    const m = raw.match(/^(\d{4}-\d{2})-/);
    if (!m) {
        throw new Error(`[DIARY-SHARD-INVALID-DATE] Invalid recordedAt timestamp: "${recordedAt}"`);
    }
    return m[1];
}

const shardWriteLocks = new Map<string, Promise<unknown>>();

const MAX_SHARD_APPEND_ATTEMPTS = 3;

export function withShardWriteLock<T>(shardPath: string, fn: () => Promise<T>): Promise<T> {
    const runInModuleQueue = (): Promise<T> => {
        const prev = shardWriteLocks.get(shardPath) ?? Promise.resolve();
        const next = prev.catch(() => undefined).then(fn);
        const marker = next.catch(() => undefined);
        shardWriteLocks.set(shardPath, marker);
        void marker.finally(() => {
            if (shardWriteLocks.get(shardPath) === marker) {
                shardWriteLocks.delete(shardPath);
            }
        });
        return next;
    };

    const navLocks =
        typeof navigator !== "undefined"
            ? (navigator as Navigator & {
                  locks?: {
                      request: <R>(name: string, cb: (lock: unknown) => Promise<R> | R) => Promise<R>;
                  };
              }).locks
            : undefined;
    if (navLocks && typeof navLocks.request === "function") {
        return navLocks.request(`xiaolv-home-diary:${shardPath}`, () => runInModuleQueue());
    }
    return runInModuleQueue();
}

export const DIARY_SHARD_DEBOUNCE_MS = 2000;

export const DIARY_SHARD_MAX_BATCH = 10;

export const SHARD_BACKUP_TTL_MS = 30 * 24 * 60 * 60 * 1000;

const HIGH_RISK_DIARY_OPS = new Set(["tombstone"]);

const HIGH_RISK_DIARY_ACTIONS = new Set([
    "reset",
    "suspend",
    "delete",
    "remove",
    "dispose",
    "close",
    "terminate",
    "disable",
]);

export interface ShardAppendResult {
    shardPath: string;
    shardMonth: string;
    fileHash: string;
    count: number;
    seq: number;
}

export interface ShardCompactionBackupEnvelope {
    schemaVersion: 1;
    kind: "shard_compact_backup" | "conflict_copy_backup";
    shardPath: string;
    deviceId: string;
    shardMonth: string;
    createdAt: number;
    expiresAt: number;
    sha256: string;
    records: ShardEventRecord[];
}

export interface ShardCompactionSummary {
    deviceId: string;
    shardMonth: string;
    shardPath: string;
    skippedUnchanged: boolean;
    beforeCount: number;
    afterCount: number;
    removedRevisions: number;
    backupPath?: string;
    backupSha256?: string;
    backupExpiresAt?: number;
}

export interface ConflictCopyReplaySummary {
    scannedFiles: number;
    conflictFilesFound: number;
    replayedFiles: number;
    replayedEvents: number;
    skippedDuplicates: number;
    /** 因目标块已被用户手工编辑而跳过覆盖并记入 conflictQueue 的事件数 */
    skippedUserEdited: number;
    conflictsQueued: number;
    removedFiles: string[];
    errors: Array<{ file: string; error: string }>;
}

export function isHighRiskShardRecord(record: Pick<ShardEventRecord, "op" | "action">): boolean {
    if (HIGH_RISK_DIARY_OPS.has(String(record.op || "").toLowerCase())) return true;
    const action = String(record.action || "").toLowerCase();
    return HIGH_RISK_DIARY_ACTIONS.has(action);
}

const shardEventKeyOf = (r: { eventId?: string; revision?: number; op?: string }) =>
    `${String(r.eventId || "")}::${Number(r.revision || 0)}::${String(r.op || "")}`;

export async function appendShardRecordsBatch(
    transport: SiyuanDiaryTransport,
    storagePrefix: string,
    deviceId: string,
    batch: Array<Omit<ShardEventRecord, "seq"> & { seq?: number }>,
): Promise<{
    shardPath: string;
    shardMonth: string;
    fileHash: string;
    count: number;
    seqs: number[];
}> {
    if (!batch || batch.length === 0) {
        throw new Error("[DIARY-SHARD-EMPTY-BATCH] Batch must contain at least one record");
    }
    const first = batch[0];
    const timestamp = first.recordedAt || first.deletedAt || first.updatedAt;
    const shardMonth = getWriteShardMonth(timestamp);
    const shardPath = `${storagePrefix}/events/${deviceId}-${shardMonth}.json`;

    return withShardWriteLock(shardPath, async () => {
        for (let attempt = 1; attempt <= MAX_SHARD_APPEND_ATTEMPTS; attempt++) {
            let records: ShardEventRecord[] = [];
            try {
                const txt = await transport.getFileText(shardPath);
                let parsed: unknown;
                try {
                    parsed = JSON.parse(txt);
                } catch (parseErr) {
                    throw new DiaryCorruptError(
                        "DIARY_SHARD_CORRUPT",
                        shardPath,
                        `[DIARY-SHARD-CORRUPT] Shard ${shardPath} is not valid JSON: ${parseErr instanceof Error ? parseErr.message : String(parseErr)}`,
                        "not valid JSON",
                    );
                }
                if (!Array.isArray(parsed)) {
                    throw new DiaryCorruptError(
                        "DIARY_SHARD_CORRUPT",
                        shardPath,
                        `[DIARY-SHARD-CORRUPT] Shard ${shardPath} is not a JSON array`,
                        "not a JSON array",
                    );
                }
                records = parsed as ShardEventRecord[];
            } catch (err) {
                if (!isConfirmedFileNotFoundError(err)) {
                    throw err instanceof Error ? err : new Error(String(err));
                }
                // 仅确认 404 / ENOENT / 不存在时视作新空分片，其余瞬时 I/O、权限或 JSON 损坏一律 Fail-Closed 抛错保留原文件
                records = [];
            }

            const prevCount = records.length;
            const prevKeys = new Set(records.map((r) => shardEventKeyOf(r)));
            const batchKeys = new Set<string>();
            const seqs: number[] = [];

            for (const record of batch) {
                const recMonth = getWriteShardMonth(record.recordedAt || record.deletedAt || record.updatedAt);
                if (recMonth !== shardMonth) {
                    throw new Error(`[DIARY-SHARD-MONTH-MISMATCH] Expected ${shardMonth}, got ${recMonth}`);
                }
                const targetKey = shardEventKeyOf(record);
                batchKeys.add(targetKey);

                const existing = records.find((r) => shardEventKeyOf(r) === targetKey);
                if (existing) {
                    seqs.push(Number(existing.seq || 0));
                } else {
                    const maxSeq = records.reduce((m, r) => Math.max(m, Number(r.seq || 0)), 0);
                    const seq = record.seq && record.seq > 0 ? record.seq : maxSeq + 1;
                    const fullRecord = { ...record, seq } as ShardEventRecord;
                    records.push(fullRecord);
                    seqs.push(seq);
                }
            }

            const serialized = JSON.stringify(records, null, 2);
            const expectedHash = sha256Hex(serialized);
            await transport.putFile(shardPath, serialized);

            // 写后读回校验：确保分片真实落盘；若检测到跨 realm 并发覆写冲突，有界重读合并重试（最多 3 次）
            const readBack = await transport.getFileText(shardPath);
            if (sha256Hex(readBack) === expectedHash) {
                return {
                    shardPath,
                    shardMonth,
                    fileHash: expectedHash,
                    count: records.length,
                    seqs,
                };
            }

            let readBackRecords: ShardEventRecord[] | null = null;
            try {
                const parsedRb = JSON.parse(readBack);
                if (Array.isArray(parsedRb)) readBackRecords = parsedRb as ShardEventRecord[];
            } catch { // redline-ignore: empty-catch-risky
                readBackRecords = null;
            }

            const hasConcurrentExternalWrite =
                readBackRecords !== null &&
                readBackRecords.length >= prevCount &&
                readBackRecords.some((r) => {
                    const k = shardEventKeyOf(r);
                    return !prevKeys.has(k) && !batchKeys.has(k);
                });

            if (!hasConcurrentExternalWrite || attempt >= MAX_SHARD_APPEND_ATTEMPTS) {
                throw new DiaryReadbackVerificationError(`Shard readback hash mismatch for ${shardPath}`);
            }
        }
        throw new DiaryReadbackVerificationError(`Shard append exceeded max conflict retries (${MAX_SHARD_APPEND_ATTEMPTS}) for ${shardPath}`);
    });
}

export async function appendShardRecord(
    transport: SiyuanDiaryTransport,
    storagePrefix: string,
    deviceId: string,
    record: Omit<ShardEventRecord, "seq"> & { seq?: number },
): Promise<ShardAppendResult> {
    const res = await appendShardRecordsBatch(transport, storagePrefix, deviceId, [record]);
    return {
        shardPath: res.shardPath,
        shardMonth: res.shardMonth,
        fileHash: res.fileHash,
        count: res.count,
        seq: res.seqs[0] ?? 1,
    };
}

export const DIARY_SHARD_RETRY_BASE_MS = 2000;

export const DIARY_SHARD_RETRY_MAX_MS = 30_000;

export const DIARY_SHARD_MAX_RETRIES = 5;

const SHARD_OUTBOX_FILE_NAME = ".pending-outbox.json";

export const SHARD_OUTBOX_LOCAL_STORAGE_PREFIX = "lv_home_pending_shard_outbox_v1::";

export interface PendingShardOutboxEntry {
    storagePrefix: string;
    deviceId: string;
    shardMonth: string;
    shardPath: string;
    record: Omit<ShardEventRecord, "seq"> & { seq?: number };
    queuedAt: number;
    retryCount: number;
    lastError?: string;
}

export interface ShardOutboxAdapter {
    readRaw(storagePrefix: string): Promise<string | null>;
    writeRaw(storagePrefix: string, serialized: string): Promise<void>;
}

export interface DrainOutboxSummary {
    entriesFound: number;
    drainedEvents: number;
    remainingEvents: number;
    errors: Array<{ key: string; error: string }>;
}

let customShardOutboxAdapter: ShardOutboxAdapter | null = null;

export function setShardOutboxAdapter(adapter: ShardOutboxAdapter | null): void {
    customShardOutboxAdapter = adapter;
}

function outboxFilePath(storagePrefix: string): string {
    return `${storagePrefix}/events/${SHARD_OUTBOX_FILE_NAME}`;
}

function outboxLocalStorageKey(storagePrefix: string): string {
    return `${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}${storagePrefix}`;
}

function outboxEntryKey(entry: Pick<PendingShardOutboxEntry, "deviceId" | "shardMonth" | "record">): string {
    return `${entry.deviceId}:${entry.shardMonth}:${entry.record.eventId}:${entry.record.revision}`;
}

function parseOutboxPayload(raw: string | null): PendingShardOutboxEntry[] {
    if (!raw) return [];
    try {
        const parsed = JSON.parse(raw);
        const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.entries) ? parsed.entries : [];
        return list.filter(
            (e: any): e is PendingShardOutboxEntry =>
                Boolean(e && typeof e === "object" && e.deviceId && e.shardMonth && e.record && e.record.eventId),
        );
    } catch { // redline-ignore: empty-catch-risky
        return [];
    }
}

function mergeOutboxEntryLists(...lists: PendingShardOutboxEntry[][]): PendingShardOutboxEntry[] {
    const map = new Map<string, PendingShardOutboxEntry>();
    for (const list of lists) {
        for (const entry of list) {
            const key = outboxEntryKey(entry);
            const prev = map.get(key);
            if (!prev || entry.retryCount >= prev.retryCount) {
                map.set(key, entry);
            }
        }
    }
    return [...map.values()].sort((a, b) => (a.queuedAt || 0) - (b.queuedAt || 0));
}

function readLocalStorageOutbox(storagePrefix: string): PendingShardOutboxEntry[] {
    try {
        if (typeof localStorage === "undefined") return [];
        return parseOutboxPayload(localStorage.getItem(outboxLocalStorageKey(storagePrefix)));
    } catch { // redline-ignore: empty-catch-risky
        return [];
    }
}

let shardOutboxPersistenceSuspended = false;

const knownOutboxLocalStorageKeys = new Set<string>();

function writeLocalStorageOutbox(storagePrefix: string, entries: PendingShardOutboxEntry[]): void {
    try {
        // 卸载清理后，在途失败重试不得再把旧分片写回 localStorage 造成重装回放
        if (shardOutboxPersistenceSuspended) return;
        if (typeof localStorage === "undefined") return;
        const key = outboxLocalStorageKey(storagePrefix);
        if (entries.length === 0) {
            localStorage.removeItem(key);
            knownOutboxLocalStorageKeys.delete(key);
        } else {
            localStorage.setItem(key, JSON.stringify({ schemaVersion: 1, updatedAt: Date.now(), entries }));
            knownOutboxLocalStorageKeys.add(key);
        }
    } catch { // redline-ignore: empty-catch-risky
        /* ignore localStorage quota/availability */
    }
}

function listLocalStorageKeys(): string[] {
    try {
        if (typeof localStorage === "undefined") return [];
        if (typeof localStorage.key === "function" && typeof localStorage.length === "number") {
            const keys: string[] = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (typeof key === "string") keys.push(key);
            }
            return keys;
        }
    } catch { // redline-ignore: empty-catch-risky
        /* fallback below */
    }
    try {
        return Object.keys(localStorage);
    } catch { // redline-ignore: empty-catch-risky
        return [];
    }
}

export function clearPendingShardOutboxLocalStorage(): number {
    let removed = 0;
    const keys = new Set<string>([...listLocalStorageKeys(), ...knownOutboxLocalStorageKeys]);
    for (const key of keys) {
        if (!key.startsWith(SHARD_OUTBOX_LOCAL_STORAGE_PREFIX)) continue;
        knownOutboxLocalStorageKeys.delete(key);
        try {
            if (typeof localStorage !== "undefined") localStorage.removeItem(key);
            removed++;
        } catch { // redline-ignore: empty-catch-risky
            /* soft cleanup */
        }
    }
    return removed;
}

export function clearPendingShardOutboxOnUninstall(): number {
    shardOutboxPersistenceSuspended = true;
    clearPendingShardQueues();
    return clearPendingShardOutboxLocalStorage();
}

export function resumeShardOutboxPersistence(): void {
    shardOutboxPersistenceSuspended = false;
}

export async function readPendingShardOutboxEntries(
    transport: Pick<SiyuanDiaryTransport, "getFileText"> | null | undefined,
    storagePrefix: string = HOME_STORAGE_PREFIX,
    adapter: ShardOutboxAdapter | null = customShardOutboxAdapter,
): Promise<PendingShardOutboxEntry[]> {
    let adapterEntries: PendingShardOutboxEntry[] = [];
    if (adapter) {
        try {
            adapterEntries = parseOutboxPayload(await adapter.readRaw(storagePrefix));
        } catch { // redline-ignore: empty-catch-risky
            adapterEntries = [];
        }
    }
    let fileEntries: PendingShardOutboxEntry[] = [];
    if (transport && typeof transport.getFileText === "function") {
        try {
            const txt = await transport.getFileText(outboxFilePath(storagePrefix));
            fileEntries = parseOutboxPayload(txt);
        } catch { // redline-ignore: empty-catch-risky
            fileEntries = [];
        }
    }
    const localEntries = readLocalStorageOutbox(storagePrefix);
    return mergeOutboxEntryLists(adapterEntries, fileEntries, localEntries);
}

async function writePendingShardOutboxEntries(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile"> | null | undefined,
    storagePrefix: string,
    entries: PendingShardOutboxEntry[],
    adapter: ShardOutboxAdapter | null = customShardOutboxAdapter,
): Promise<void> {
    const serialized = JSON.stringify({ schemaVersion: 1, updatedAt: Date.now(), entries }, null, 2);
    const expectedHash = sha256Hex(serialized);
    writeLocalStorageOutbox(storagePrefix, entries);
    if (adapter) {
        try {
            await adapter.writeRaw(storagePrefix, serialized);
        } catch { // redline-ignore: empty-catch-risky
            /* keep localStorage backup */
        }
    }
    if (transport && typeof transport.putFile === "function") {
        try {
            const path = outboxFilePath(storagePrefix);
            await transport.putFile(path, serialized);
            const readBack = await transport.getFileText(path);
            if (sha256Hex(readBack) !== expectedHash) {
                throw new DiaryReadbackVerificationError(`Outbox readback hash mismatch for ${path}`);
            }
        } catch { // redline-ignore: empty-catch-risky
            /* transport offline: localStorage/adapter still holds entries */
        }
    }
}

async function appendPendingShardOutboxEntries(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile"> | null | undefined,
    storagePrefix: string,
    newEntries: PendingShardOutboxEntry[],
    adapter: ShardOutboxAdapter | null = customShardOutboxAdapter,
): Promise<void> {
    if (newEntries.length === 0) return;
    await withShardWriteLock(outboxFilePath(storagePrefix), async () => {
        const existing = await readPendingShardOutboxEntries(transport, storagePrefix, adapter);
        const merged = mergeOutboxEntryLists(existing, newEntries);
        await writePendingShardOutboxEntries(transport, storagePrefix, merged, adapter);
    });
}

async function removePendingShardOutboxEntries(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile"> | null | undefined,
    storagePrefix: string,
    keysToRemove: ReadonlySet<string>,
    adapter: ShardOutboxAdapter | null = customShardOutboxAdapter,
): Promise<void> {
    if (keysToRemove.size === 0) return;
    await withShardWriteLock(outboxFilePath(storagePrefix), async () => {
        const existing = await readPendingShardOutboxEntries(transport, storagePrefix, adapter);
        if (existing.length === 0) return;
        const remaining = existing.filter((e) => !keysToRemove.has(outboxEntryKey(e)));
        if (remaining.length !== existing.length) {
            await writePendingShardOutboxEntries(transport, storagePrefix, remaining, adapter);
        }
    });
}

export function snapshotPendingShardQueuesToOutboxSync(): number {
    if (shardOutboxPersistenceSuspended) return 0;
    let count = 0;
    const byPrefix = new Map<string, PendingShardOutboxEntry[]>();
    const now = Date.now();
    for (const bucket of pendingShardQueues.values()) {
        const combined = [...bucket.inFlightItems, ...bucket.items];
        if (combined.length === 0) continue;
        const list = byPrefix.get(bucket.storagePrefix) ?? [];
        for (const item of combined) {
            if (!item.outboxOnFail) continue;
            list.push({
                storagePrefix: bucket.storagePrefix,
                deviceId: bucket.deviceId,
                shardMonth: bucket.shardMonth,
                shardPath: bucket.shardPath,
                record: item.record,
                queuedAt: now,
                retryCount: bucket.retryCount,
            });
            count++;
        }
        if (list.length > 0) byPrefix.set(bucket.storagePrefix, list);
    }
    for (const [prefix, entries] of byPrefix) {
        const merged = mergeOutboxEntryLists(readLocalStorageOutbox(prefix), entries);
        writeLocalStorageOutbox(prefix, merged);
    }
    return count;
}

interface PendingShardQueueItem {
    record: Omit<ShardEventRecord, "seq"> & { seq?: number };
    resolve: (res: ShardAppendResult) => void;
    reject: (err: unknown) => void;
    retryOnFail: boolean;
    outboxOnFail: boolean;
}

interface PendingShardBucket {
    transport: SiyuanDiaryTransport;
    storagePrefix: string;
    deviceId: string;
    shardMonth: string;
    shardPath: string;
    items: PendingShardQueueItem[];
    inFlightItems: PendingShardQueueItem[];
    timer: ReturnType<typeof setTimeout> | null;
    retryCount: number;
    pausedAfterExhaustion?: boolean;
}

const pendingShardQueues = new Map<string, PendingShardBucket>();

const inFlightShardFlushes = new Map<string, Promise<void>>();

export function getPendingShardQueueCount(shardPath?: string): number {
    if (shardPath) {
        const b = pendingShardQueues.get(shardPath);
        return b ? b.items.length + b.inFlightItems.length : 0;
    }
    let total = 0;
    for (const bucket of pendingShardQueues.values()) total += bucket.items.length + bucket.inFlightItems.length;
    return total;
}

export function getPendingShardRetryCount(shardPath: string): number {
    return pendingShardQueues.get(shardPath)?.retryCount ?? 0;
}

export function clearPendingShardQueues(): void {
    for (const bucket of pendingShardQueues.values()) {
        if (bucket.timer !== null) {
            clearTimeout(bucket.timer);
            bucket.timer = null;
        }
        bucket.inFlightItems = [];
    }
    pendingShardQueues.clear();
}

export async function flushShardQueue(
    shardPath: string,
    options?: { scheduleRetryOnFail?: boolean },
): Promise<void> {
    const priorFlush = inFlightShardFlushes.get(shardPath);
    if (priorFlush) {
        await priorFlush.catch(() => undefined);
    }

    const bucket = pendingShardQueues.get(shardPath);
    if (!bucket || bucket.items.length === 0) return;

    if (bucket.timer !== null) {
        clearTimeout(bucket.timer);
        bucket.timer = null;
    }
    if (bucket.pausedAfterExhaustion) {
        bucket.pausedAfterExhaustion = false;
        bucket.retryCount = 0;
    }
    const items = bucket.items.splice(0, bucket.items.length);
    bucket.inFlightItems = [...items];
    let succeeded = false;

    const flushTask = (async () => {
        try {
            const res = await appendShardRecordsBatch(
                bucket.transport,
                bucket.storagePrefix,
                bucket.deviceId,
                items.map((item) => item.record),
            );
            succeeded = true;
            bucket.inFlightItems = [];
            bucket.retryCount = 0;
            bucket.pausedAfterExhaustion = false;
            if (bucket.items.length === 0) {
                pendingShardQueues.delete(shardPath);
            }
            const flushedKeys = new Set(
                items.map((item) =>
                    outboxEntryKey({ deviceId: bucket.deviceId, shardMonth: bucket.shardMonth, record: item.record }),
                ),
            );
            await removePendingShardOutboxEntries(bucket.transport, bucket.storagePrefix, flushedKeys).catch((err) => {
                recordSyncReconcileFailure("diary.flush.remove-outbox", err, { shardPath });
            });
            items.forEach((item, idx) => {
                item.resolve({
                    shardPath: res.shardPath,
                    shardMonth: res.shardMonth,
                    fileHash: res.fileHash,
                    count: res.count,
                    seq: res.seqs[idx] ?? 1,
                });
            });
        } catch (err) {
            snapshotPendingShardQueuesToOutboxSync();
            try {
                const errMsg = err instanceof Error ? err.message : String(err);
                const toOutboxEntries = (list: PendingShardQueueItem[], retryNum: number): PendingShardOutboxEntry[] =>
                    list
                        .filter((item) => item.outboxOnFail)
                        .map((item) => ({
                            storagePrefix: bucket.storagePrefix,
                            deviceId: bucket.deviceId,
                            shardMonth: bucket.shardMonth,
                            shardPath: bucket.shardPath,
                            record: item.record,
                            queuedAt: Date.now(),
                            retryCount: retryNum,
                            lastError: errMsg,
                        }));

                const retryableItems = items.filter((item) => item.retryOnFail);
                const nonRetryableItems = items.filter((item) => !item.retryOnFail);
                if (nonRetryableItems.length > 0) {
                    const immediateOutbox = toOutboxEntries(nonRetryableItems, bucket.retryCount);
                    if (immediateOutbox.length > 0) {
                        await appendPendingShardOutboxEntries(
                            bucket.transport,
                            bucket.storagePrefix,
                            immediateOutbox,
                        ).catch((err) => {
                            recordSyncReconcileFailure("diary.flush.append-outbox", err, { shardPath, retryCount: bucket.retryCount });
                        });
                    }
                    nonRetryableItems.forEach((item) => item.reject(err));
                }

                if (retryableItems.length > 0) {
                    const scheduleRetry = options?.scheduleRetryOnFail !== false;

                    if (!scheduleRetry) {
                        bucket.items.unshift(...retryableItems);
                        pendingShardQueues.set(shardPath, bucket);
                        await appendPendingShardOutboxEntries(
                            bucket.transport,
                            bucket.storagePrefix,
                            toOutboxEntries(retryableItems, bucket.retryCount),
                        ).catch((err) => {
                            recordSyncReconcileFailure("diary.flush.append-outbox", err, { shardPath, retryCount: bucket.retryCount });
                        });
                    } else if (bucket.retryCount < DIARY_SHARD_MAX_RETRIES) {
                        bucket.retryCount += 1;
                        bucket.items.unshift(...retryableItems);
                        pendingShardQueues.set(shardPath, bucket);
                        const delayMs = Math.min(
                            DIARY_SHARD_RETRY_MAX_MS,
                            DIARY_SHARD_RETRY_BASE_MS * (2 ** (bucket.retryCount - 1)),
                        );
                        bucket.timer = setTimeout(() => {
                            if (bucket) bucket.timer = null;
                            void flushShardQueue(shardPath);
                        }, delayMs);
                        snapshotPendingShardQueuesToOutboxSync();
                        await appendPendingShardOutboxEntries(
                            bucket.transport,
                            bucket.storagePrefix,
                            toOutboxEntries(retryableItems, bucket.retryCount),
                        ).catch((err) => {
                            recordSyncReconcileFailure("diary.flush.append-outbox", err, { shardPath, retryCount: bucket.retryCount });
                        });
                    } else {
                        bucket.pausedAfterExhaustion = true;
                        bucket.items.unshift(...retryableItems);
                        pendingShardQueues.set(shardPath, bucket);
                        await appendPendingShardOutboxEntries(
                            bucket.transport,
                            bucket.storagePrefix,
                            toOutboxEntries(retryableItems, bucket.retryCount),
                        ).catch((err) => {
                            recordSyncReconcileFailure("diary.flush.append-outbox", err, { shardPath, retryCount: bucket.retryCount });
                        });
                        retryableItems.forEach((item) => item.reject(err));
                    }
                } else if (bucket.items.length === 0) {
                    pendingShardQueues.delete(shardPath);
                }
            } finally {
                bucket.inFlightItems = [];
            }
        }
    })();

    inFlightShardFlushes.set(shardPath, flushTask);
    try {
        await flushTask;
    } finally {
        if (inFlightShardFlushes.get(shardPath) === flushTask) {
            inFlightShardFlushes.delete(shardPath);
        }
        if (succeeded && (pendingShardQueues.get(shardPath)?.items.length ?? 0) > 0) {
            await flushShardQueue(shardPath, options);
        }
    }
}

export async function flushAllShardQueues(options?: { scheduleRetryOnFail?: boolean }): Promise<void> {
    if (options?.scheduleRetryOnFail === false) {
        snapshotPendingShardQueuesToOutboxSync();
    }
    const keys = [...new Set([...pendingShardQueues.keys(), ...inFlightShardFlushes.keys()])];
    for (const key of keys) {
        await flushShardQueue(key, options);
    }
}

export function enqueueShardRecord(
    transport: SiyuanDiaryTransport,
    storagePrefix: string,
    deviceId: string,
    record: Omit<ShardEventRecord, "seq"> & { seq?: number },
    options?: {
        debounceMs?: number;
        maxBatchSize?: number;
        immediate?: boolean;
        retryOnFail?: boolean;
        outboxOnFail?: boolean;
    },
): Promise<ShardAppendResult> {
    shardOutboxPersistenceSuspended = false;
    const timestamp = record.recordedAt || record.deletedAt || record.updatedAt;
    const shardMonth = getWriteShardMonth(timestamp);
    const shardPath = `${storagePrefix}/events/${deviceId}-${shardMonth}.json`;
    const debounceMs = Math.max(0, options?.debounceMs ?? DIARY_SHARD_DEBOUNCE_MS);
    const maxBatchSize = Math.max(1, options?.maxBatchSize ?? DIARY_SHARD_MAX_BATCH);
    const mustFlushNow = Boolean(options?.immediate) || isHighRiskShardRecord(record) || debounceMs === 0;
    const retryOnFail = options?.retryOnFail ?? !options?.immediate;
    const outboxOnFail = options?.outboxOnFail !== false;

    return new Promise<ShardAppendResult>((resolve, reject) => {
        let bucket = pendingShardQueues.get(shardPath);
        if (!bucket) {
            bucket = {
                transport,
                storagePrefix,
                deviceId,
                shardMonth,
                shardPath,
                items: [],
                inFlightItems: [],
                timer: null,
                retryCount: 0,
            };
            pendingShardQueues.set(shardPath, bucket);
        } else {
            bucket.transport = transport;
            if (bucket.pausedAfterExhaustion) {
                bucket.pausedAfterExhaustion = false;
                bucket.retryCount = 0;
            }
        }
        bucket.items.push({ record, resolve, reject, retryOnFail, outboxOnFail });

        if (mustFlushNow || bucket.items.length >= maxBatchSize) {
            if (bucket.timer !== null) {
                clearTimeout(bucket.timer);
                bucket.timer = null;
            }
            void flushShardQueue(shardPath);
            return;
        }

        if (bucket.retryCount > 0 && bucket.timer !== null) {
            return;
        }
        if (bucket.timer !== null) {
            clearTimeout(bucket.timer);
        }
        bucket.timer = setTimeout(() => {
            if (bucket) bucket.timer = null;
            void flushShardQueue(shardPath);
        }, debounceMs);
    });
}

export async function commitAppliedRevisionsToReconcileState(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile">,
    storagePrefix: string,
    records: ReadonlyArray<{
        deviceId: string;
        record: Pick<ShardEventRecord, "eventId" | "revision" | "updatedAt" | "op" | "blockId" | "managedTextHash">;
    }>,
): Promise<void> {
    if (records.length === 0) return;
    const statePath = `${storagePrefix}/reconcile-state.json`;
    await withShardWriteLock(statePath, async () => {
        const state = await loadReconcileState(transport, storagePrefix, { autoBackfillOnMissing: false });
        let changed = false;
        for (const item of records) {
            const cur = state.appliedRevisions.get(item.record.eventId);
            if (
                cur &&
                compareRecordVersion(
                    { revision: item.record.revision, updatedAt: item.record.updatedAt, deviceId: item.deviceId },
                    cur,
                ) < 0
            ) {
                continue;
            }
            state.appliedRevisions.set(item.record.eventId, {
                revision: item.record.revision,
                updatedAt: item.record.updatedAt,
                deviceId: item.deviceId,
                op: item.record.op,
                blockId: item.record.blockId ?? null,
                managedTextHash: item.record.managedTextHash,
                projectedBefore: item.record.op !== "tombstone",
            });
            changed = true;
        }
        if (changed) {
            await saveReconcileState(transport, storagePrefix, state);
        }
    });
}

export async function drainPendingShardOutbox(
    transport: SiyuanDiaryTransport,
    options?: {
        storagePrefix?: string;
        outboxAdapter?: ShardOutboxAdapter | null;
    },
): Promise<DrainOutboxSummary> {
    const storagePrefix = options?.storagePrefix ?? HOME_STORAGE_PREFIX;
    const adapter = options?.outboxAdapter !== undefined ? options.outboxAdapter : customShardOutboxAdapter;
    const summary: DrainOutboxSummary = {
        entriesFound: 0,
        drainedEvents: 0,
        remainingEvents: 0,
        errors: [],
    };

    const entries = await readPendingShardOutboxEntries(transport, storagePrefix, adapter);
    summary.entriesFound = entries.length;
    if (entries.length === 0) return summary;

    const groups = new Map<string, { storagePrefix: string; deviceId: string; shardMonth: string; entries: PendingShardOutboxEntry[] }>();
    for (const entry of entries) {
        const prefix = entry.storagePrefix || storagePrefix;
        const gKey = `${prefix}:${entry.deviceId}:${entry.shardMonth}`;
        let group = groups.get(gKey);
        if (!group) {
            group = { storagePrefix: prefix, deviceId: entry.deviceId, shardMonth: entry.shardMonth, entries: [] };
            groups.set(gKey, group);
        }
        group.entries.push(entry);
    }

    const drainedKeys = new Set<string>();
    for (const [gKey, group] of groups) {
        try {
            await appendShardRecordsBatch(
                transport,
                group.storagePrefix,
                group.deviceId,
                group.entries.map((e) => e.record),
            );
            await commitAppliedRevisionsToReconcileState(
                transport,
                group.storagePrefix,
                group.entries.map((e) => ({ deviceId: group.deviceId, record: e.record })),
            ).catch((err) => {
                recordSyncReconcileFailure("diary.drain.commit-applied", err, { key: gKey });
                summary.errors.push({
                    key: gKey,
                    error: err instanceof Error ? err.message : String(err),
                });
            });

            for (const entry of group.entries) {
                drainedKeys.add(outboxEntryKey(entry));
                summary.drainedEvents++;
            }

            // 同步清理内存中因重试耗尽而暂停的同条目，防止重放后二次重复投递
            const shardPath = `${group.storagePrefix}/events/${group.deviceId}-${group.shardMonth}.json`;
            const memBucket = pendingShardQueues.get(shardPath);
            if (memBucket && memBucket.items.length > 0) {
                const remainingMem = memBucket.items.filter(
                    (it) => !drainedKeys.has(outboxEntryKey({ deviceId: group.deviceId, shardMonth: group.shardMonth, record: it.record })),
                );
                memBucket.items.splice(0, memBucket.items.length, ...remainingMem);
                if (memBucket.items.length === 0) {
                    if (memBucket.timer !== null) {
                        clearTimeout(memBucket.timer);
                        memBucket.timer = null;
                    }
                    pendingShardQueues.delete(shardPath);
                }
            }
        } catch (err) {
            // 坏分片写回失败也进入诊断环 + 隔离索引，不能只留在本次返回值里被上层忽略
            recordSyncReconcileFailure("diary.drain.append-outbox", err, { key: gKey });
            summary.errors.push({
                key: gKey,
                error: err instanceof Error ? err.message : String(err),
            });
        }
    }

    if (drainedKeys.size > 0) {
        await removePendingShardOutboxEntries(transport, storagePrefix, drainedKeys, adapter);
    }
    const afterEntries = await readPendingShardOutboxEntries(transport, storagePrefix, adapter);
    summary.remainingEvents = afterEntries.length;
    return summary;
}
