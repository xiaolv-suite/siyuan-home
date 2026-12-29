// T-W3-06：diary-envelope 五域拆解（reconcile 域）。所有导出由 ../diary-envelope.ts 统一 re-export。
import { mapConcurrent } from "@/libs/core/lv-concurrency";
import {DiaryReadbackVerificationError, DiaryCorruptError, SiyuanDiaryTransport, ShardEventRecord, SyncCursorState, AppliedRevisionEntry, ReconcileEngineState, saveReconcileState, sha256Hex, validateCustomAttrs, buildDiaryListItemDom, buildDiaryListDom, isConfirmedFileNotFoundError, compareRecordVersion, findLiveBlocksByEventId} from "./types";
import {appendDomInDiaryZone} from "./transport";
import {getWriteShardMonth, withShardWriteLock, SHARD_BACKUP_TTL_MS, ShardCompactionBackupEnvelope, ShardCompactionSummary, ConflictCopyReplaySummary, flushShardQueue} from "./outbox";

export async function readShardFresh(
    transport: SiyuanDiaryTransport,
    storagePrefix: string,
    deviceId: string,
    shardMonth: string,
): Promise<{ shardPath: string; records: ShardEventRecord[]; fileHash: string }> {
    const shardPath = `${storagePrefix}/events/${deviceId}-${shardMonth}.json`;
    const txt = await transport.getFileText(shardPath);
    let parsed: unknown;
    try {
        parsed = JSON.parse(txt);
    } catch (err) {
        // 坏 JSON 必须带可识别错误码，交给上层转「隔离舱/核对」而不是静默当空分片。
        throw new DiaryCorruptError(
            "DIARY_SHARD_CORRUPT",
            shardPath,
            `[DIARY-SHARD-CORRUPT] Shard ${shardPath} is not valid JSON: ${err instanceof Error ? err.message : String(err)}`,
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
    return { shardPath, records: parsed as ShardEventRecord[], fileHash: sha256Hex(txt) };
}

async function readTombstoneCandidatesWithAttrs(
    transport: SiyuanDiaryTransport,
    liveRows: Array<{ id: string; content: string; dom: string; rootId?: string }>,
): Promise<Array<{ row: { id: string; content: string; dom: string; rootId?: string }; rowAttrs: Record<string, string> }>> {
    return mapConcurrent(
        liveRows,
        async (row) => ({ row, rowAttrs: (await transport.getBlockAttrs(row.id)) || {} }),
        4,
    );
}

export function buildRecordAttrs(rec: {
    eventId: string;
    revision: number;
    module: string;
    action: string;
    target: string;
    avId?: string;
    bizDate: string;
    recordedAt?: string;
    updatedAt: string;
    amount?: string;
    extraAttrs?: Record<string, string>;
}): Record<string, string> {
    const attrs: Record<string, string> = {
        "custom-lv-source": "siyuan-home",
        "custom-lv-schema": "home-event-v2",
        "custom-lv-lifelog": "1",
        "custom-lifelog-type": (rec.extraAttrs?.["custom-lifelog-type"] || rec.action || "日常记录").replace(/[：:]/g, "-").trim() || "日常记录",
        "custom-lv-event-id": rec.eventId,
        "custom-lv-revision": String(rec.revision),
        "custom-lv-type": "event-log",
        "custom-lv-module": rec.module,
        "custom-lv-action": rec.action,
        "custom-lv-target": rec.target,
        "custom-lv-biz-date": rec.bizDate,
        "custom-lv-recorded-at": rec.recordedAt || rec.updatedAt,
    };
    if (rec.avId) attrs["custom-lv-avid"] = rec.avId;
    if (rec.amount !== undefined) attrs["custom-lv-amount"] = rec.amount;
    if (rec.extraAttrs) {
        for (const [k, v] of Object.entries(rec.extraAttrs)) {
            if (v !== undefined && v !== null && v !== "") {
                attrs[k] = String(v);
            }
        }
    }
    return validateCustomAttrs(attrs);
}

function patchTargetProtection(
    liveContent: string,
    rec: Pick<ShardEventRecord, "managedText" | "managedTextHash">,
    cur?: AppliedRevisionEntry,
): { protectedByUserEdit: boolean; actualHash: string; expectedHash: string } {
    const actualHash = sha256Hex(String(liveContent ?? "").trim());
    const expectedHashes = new Set<string>();
    if (rec.managedTextHash) expectedHashes.add(rec.managedTextHash);
    if (cur?.managedTextHash) expectedHashes.add(cur.managedTextHash);
    if (typeof rec.managedText === "string") expectedHashes.add(sha256Hex(rec.managedText.trim()));
    return {
        protectedByUserEdit: !expectedHashes.has(actualHash),
        actualHash,
        expectedHash: cur?.managedTextHash || rec.managedTextHash,
    };
}

export async function reconcileDeviceShard(
    state: ReconcileEngineState,
    transport: SiyuanDiaryTransport,
    options: {
        storagePrefix: string;
        deviceId: string;
        shardMonth: string;
        ensureDiaryDoc: (bizDate: string) => Promise<string>;
        blockLevelOverwriteProof?: ReadonlySet<string> | null;
        simulateReadbackFail?: boolean;
    },
): Promise<{
    skippedUnchanged: boolean;
    processed: number;
    skippedUserEdited: number;
    conflicts: number;
    cursor: SyncCursorState;
}> {
    const { storagePrefix, deviceId, shardMonth, ensureDiaryDoc, blockLevelOverwriteProof, simulateReadbackFail } = options;
    const { records, fileHash } = await readShardFresh(transport, storagePrefix, deviceId, shardMonth);

    if (!state.syncCursors[deviceId]) state.syncCursors[deviceId] = {};
    const prevCursor: SyncCursorState = state.syncCursors[deviceId][shardMonth] || {
        ackedSeq: 0,
        gaps: [],
        seenSeqs: [],
        fileHash: null,
    };

    if (prevCursor.fileHash === fileHash && prevCursor.gaps.length === 0) {
        return { skippedUnchanged: true, processed: 0, skippedUserEdited: 0, conflicts: 0, cursor: prevCursor };
    }

    const seenSet = new Set<number>(prevCursor.seenSeqs);
    const maxSeqInFile = records.reduce((m, r) => Math.max(m, r.seq), prevCursor.ackedSeq);
    let processed = 0;
    let skippedUserEdited = 0;
    let conflicts = 0;

    const sortedRecords = [...records].sort((a, b) => a.seq - b.seq);
    for (const rec of sortedRecords) {
        if (seenSet.has(rec.seq)) continue;

        const cur = state.appliedRevisions.get(rec.eventId);
        if (cur && compareRecordVersion({ revision: rec.revision, updatedAt: rec.updatedAt, deviceId }, cur) < 0) {
            seenSet.add(rec.seq);
            processed++;
            continue;
        }

        if (rec.op === "upsert" || rec.op === "patch") {
            const liveRows = await findLiveBlocksByEventId(transport, rec.eventId);
            if (rec.op === "upsert") {
                if (liveRows.length === 0) {
                    if (cur && cur.projectedBefore) {
                        const hasProof = Boolean(blockLevelOverwriteProof && blockLevelOverwriteProof.has(rec.eventId));
                        if (!state.autoBackfillOnMissing || !hasProof) {
                            state.conflictQueue.push({
                                kind: "missing_projected_block_without_tombstone",
                                eventId: rec.eventId,
                                deviceId,
                                shardMonth,
                                reason: hasProof
                                    ? "auto_backfill_disabled"
                                    : "no_block_level_signal_excluding_manual_delete",
                            });
                            seenSet.add(rec.seq);
                            processed++;
                            continue;
                        }
                    }

                    const docId = await ensureDiaryDoc(rec.bizDate);
                    const attrs = buildRecordAttrs(rec);
                    const dom = buildDiaryListDom({
                        blockId: rec.blockId,
                        text: rec.managedText || "",
                        attrs,
                    });
                    await appendDomInDiaryZone(transport, docId, dom, true, {
                        blockId: rec.blockId,
                        eventId: rec.eventId,
                    });

                    if (simulateReadbackFail) {
                        throw new DiaryReadbackVerificationError(
                            "Simulated readback verification failure; refusing cursor commit",
                        );
                    }
                    const liveDom = await transport.getBlockDOM(rec.blockId);
                    if (!liveDom || liveDom.id !== rec.blockId) {
                        throw new DiaryReadbackVerificationError(
                            `Readback getBlockDOM missing for ${rec.blockId}; refusing cursor commit`,
                        );
                    }
                    const verifiedAttrs = await transport.getBlockAttrs(rec.blockId);
                    if (verifiedAttrs?.["custom-lv-event-id"] !== rec.eventId) {
                        throw new DiaryReadbackVerificationError(
                            `Readback attr mismatch for ${rec.blockId}; refusing cursor commit`,
                        );
                    }

                    state.appliedRevisions.set(rec.eventId, {
                        revision: rec.revision,
                        updatedAt: rec.updatedAt,
                        deviceId,
                        op: rec.op,
                        blockId: rec.blockId,
                        managedTextHash: rec.managedTextHash,
                        projectedBefore: true,
                    });
                } else {
                    const targetId = liveRows[0].id;
                    const patchAttrs: Record<string, string> = {
                        "custom-lv-revision": String(rec.revision),
                    };
                    if (rec.amount !== undefined) patchAttrs["custom-lv-amount"] = rec.amount;
                    await transport.setBlockAttrs(targetId, patchAttrs);
                    state.appliedRevisions.set(rec.eventId, {
                        revision: rec.revision,
                        updatedAt: rec.updatedAt,
                        deviceId,
                        op: rec.op,
                        blockId: targetId,
                        managedTextHash: rec.managedTextHash,
                        projectedBefore: true,
                    });
                }
            } else {
                const targetId = liveRows[0]?.id || rec.blockId;
                const attrs = buildRecordAttrs(rec);
                if (liveRows.length > 0) {
                    // HM-A-04：写回前校验实时正文仍等于上次托管文本；用户改过的块保留原块并入 conflictQueue
                    const protection = patchTargetProtection(liveRows[0].content, rec, cur);
                    if (protection.protectedByUserEdit) {
                        state.conflictQueue.push({
                            kind: "patch_user_edited_block_protected",
                            eventId: rec.eventId,
                            deviceId,
                            shardMonth,
                            blockId: targetId,
                            expectedHash: protection.expectedHash,
                            actualHash: protection.actualHash,
                            actualContent: liveRows[0].content,
                            incomingManagedText: rec.managedText,
                            incomingManagedTextHash: rec.managedTextHash,
                        });
                        skippedUserEdited++;
                        conflicts++;
                        seenSet.add(rec.seq);
                        processed++;
                        continue;
                    }
                    const innerDom = buildDiaryListItemDom({
                        blockId: targetId,
                        text: rec.managedText || "",
                        attrs,
                    });
                    await transport.updateBlock(targetId, innerDom, "dom");
                } else {
                    if (cur && cur.projectedBefore) {
                        const hasProof = Boolean(blockLevelOverwriteProof && blockLevelOverwriteProof.has(rec.eventId));
                        if (!state.autoBackfillOnMissing || !hasProof) {
                            state.conflictQueue.push({
                                kind: "missing_projected_block_without_tombstone",
                                eventId: rec.eventId,
                                deviceId,
                                shardMonth,
                                reason: hasProof
                                    ? "auto_backfill_disabled"
                                    : "no_block_level_signal_excluding_manual_delete",
                            });
                            seenSet.add(rec.seq);
                            processed++;
                            continue;
                        }
                    }
                    const docId = await ensureDiaryDoc(rec.bizDate);
                    const listDom = buildDiaryListDom({
                        blockId: targetId,
                        text: rec.managedText || "",
                        attrs,
                    });
                    await appendDomInDiaryZone(transport, docId, listDom, true, {
                        blockId: targetId,
                        eventId: rec.eventId,
                    });
                }
                if (simulateReadbackFail) {
                    throw new DiaryReadbackVerificationError(
                        "Simulated readback verification failure on patch; refusing cursor commit",
                    );
                }
                const liveDom = await transport.getBlockDOM(targetId);
                const verifiedAttrs = await transport.getBlockAttrs(targetId);
                if (!liveDom || liveDom.id !== targetId || verifiedAttrs?.["custom-lv-revision"] !== String(rec.revision)) {
                    throw new DiaryReadbackVerificationError(`Patch readback verify failed for ${targetId}`);
                }
                state.appliedRevisions.set(rec.eventId, {
                    revision: rec.revision,
                    updatedAt: rec.updatedAt,
                    deviceId,
                    op: rec.op,
                    blockId: targetId,
                    managedTextHash: rec.managedTextHash,
                    projectedBefore: true,
                });
            }
        } else if (rec.op === "tombstone") {
            const liveRows = await findLiveBlocksByEventId(transport, rec.eventId);
            for (const { row, rowAttrs } of await readTombstoneCandidatesWithAttrs(transport, liveRows)) {
                const rowRev = Number(rowAttrs["custom-lv-revision"] || 0);
                const currentTextHash = sha256Hex(row.content.trim());
                if (
                    rowAttrs["custom-lv-event-id"] === rec.eventId &&
                    rowRev <= rec.revision &&
                    currentTextHash === rec.managedTextHash
                ) {
                    await transport.deleteBlock(row.id);
                } else {
                    state.conflictQueue.push({
                        kind: "tombstone_user_edited_block_protected",
                        eventId: rec.eventId,
                        blockId: row.id,
                        expectedHash: rec.managedTextHash,
                        actualHash: currentTextHash,
                        actualContent: row.content,
                    });
                }
            }
            state.appliedRevisions.set(rec.eventId, {
                revision: rec.revision,
                updatedAt: rec.updatedAt,
                deviceId,
                op: "tombstone",
                blockId: null,
                managedTextHash: rec.managedTextHash,
                projectedBefore: false,
            });
        }

        seenSet.add(rec.seq);
        if (Array.isArray(rec.supersededSeqs)) {
            for (const ss of rec.supersededSeqs) {
                if (typeof ss === "number" && Number.isInteger(ss) && ss > 0) seenSet.add(ss);
            }
        }
        processed++;
    }

    let ackedSeq = 0;
    while (seenSet.has(ackedSeq + 1)) ackedSeq++;
    const gaps: number[] = [];
    for (let s = ackedSeq + 1; s <= maxSeqInFile; s++) {
        if (!seenSet.has(s)) gaps.push(s);
    }

    const nextCursor: SyncCursorState = {
        ackedSeq,
        gaps,
        seenSeqs: [...seenSet].sort((a, b) => a - b),
        fileHash,
    };
    state.syncCursors[deviceId][shardMonth] = nextCursor;

    return { skippedUnchanged: false, processed, skippedUserEdited, conflicts, cursor: nextCursor };
}

export function parseDiaryShardFileName(fileName: string): {
    isShard: boolean;
    isConflict: boolean;
    isBackup: boolean;
    deviceId?: string;
    shardMonth?: string;
} {
    const clean = String(fileName || "").trim();
    if (!clean || clean.startsWith(".")) {
        return { isShard: false, isConflict: false, isBackup: false };
    }
    if (/\.bak$/i.test(clean)) {
        return { isShard: false, isConflict: false, isBackup: true };
    }
    if (!/\.json$/i.test(clean)) {
        return { isShard: false, isConflict: false, isBackup: false };
    }
    const isConflict = /(?:冲突|conflicted)/i.test(clean);
    const exactMatch = clean.match(/^(.+?)-(\d{4}-\d{2})\.json$/i);
    if (exactMatch && !isConflict) {
        return {
            isShard: true,
            isConflict: false,
            isBackup: false,
            deviceId: exactMatch[1],
            shardMonth: exactMatch[2],
        };
    }
    if (isConflict) {
        const prefixMatch = clean.match(/^(.+?)-(\d{4}-\d{2})(?=[\s.(（]|$)/i);
        return {
            isShard: false,
            isConflict: true,
            isBackup: false,
            deviceId: prefixMatch?.[1],
            shardMonth: prefixMatch?.[2],
        };
    }
    return { isShard: false, isConflict: false, isBackup: false };
}

export function isDiaryShardConflictFile(fileName: string): boolean {
    return parseDiaryShardFileName(fileName).isConflict;
}

export async function discoverAllDeviceShards(
    transport: SiyuanDiaryTransport,
    storagePrefix: string,
): Promise<{
    shards: Array<{ fileName: string; shardPath: string; deviceId: string; shardMonth: string }>;
    conflictFiles: Array<{ fileName: string; filePath: string; deviceId?: string; shardMonth?: string }>;
}> {
    if (typeof transport.readDir !== "function") {
        return { shards: [], conflictFiles: [] };
    }
    const eventsDir = `${storagePrefix}/events`;
    let entries: Array<{ name: string; isDir?: boolean }> = [];
    try {
        entries = (await transport.readDir(eventsDir)) || [];
    } catch (err) {
        if (isConfirmedFileNotFoundError(err)) {
            return { shards: [], conflictFiles: [] };
        }
        throw err instanceof Error ? err : new Error(String(err));
    }

    const shards: Array<{ fileName: string; shardPath: string; deviceId: string; shardMonth: string }> = [];
    const conflictFiles: Array<{ fileName: string; filePath: string; deviceId?: string; shardMonth?: string }> = [];
    for (const entry of entries) {
        if (!entry || entry.isDir || !entry.name) continue;
        const parsed = parseDiaryShardFileName(entry.name);
        if (parsed.isShard && parsed.deviceId && parsed.shardMonth) {
            shards.push({
                fileName: entry.name,
                shardPath: `${eventsDir}/${entry.name}`,
                deviceId: parsed.deviceId,
                shardMonth: parsed.shardMonth,
            });
        } else if (parsed.isConflict) {
            conflictFiles.push({
                fileName: entry.name,
                filePath: `${eventsDir}/${entry.name}`,
                deviceId: parsed.deviceId,
                shardMonth: parsed.shardMonth,
            });
        }
    }
    return { shards, conflictFiles };
}

async function writeShardBackupSnapshot(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile">,
    backupPath: string,
    params: {
        kind: "shard_compact_backup" | "conflict_copy_backup";
        shardPath: string;
        deviceId: string;
        shardMonth: string;
        records: ShardEventRecord[];
        now?: number;
    },
): Promise<{ backupPath: string; sha256: string; expiresAt: number }> {
    const createdAt = params.now ?? Date.now();
    const expiresAt = createdAt + SHARD_BACKUP_TTL_MS;
    const payloadStr = JSON.stringify(params.records);
    const sha256 = sha256Hex(payloadStr);
    const envelope: ShardCompactionBackupEnvelope = {
        schemaVersion: 1,
        kind: params.kind,
        shardPath: params.shardPath,
        deviceId: params.deviceId,
        shardMonth: params.shardMonth,
        createdAt,
        expiresAt,
        sha256,
        records: params.records,
    };
    const serialized = JSON.stringify(envelope, null, 2);
    const expectedHash = sha256Hex(serialized);
    await transport.putFile(backupPath, serialized);
    const readBack = await transport.getFileText(backupPath);
    if (sha256Hex(readBack) !== expectedHash) {
        throw new DiaryReadbackVerificationError(`Shard backup readback hash mismatch for ${backupPath}`);
    }
    return { backupPath, sha256, expiresAt };
}

export async function compactOwnDeviceShard(
    transport: SiyuanDiaryTransport,
    options: {
        storagePrefix: string;
        ownDeviceId: string;
        targetDeviceId: string;
        shardMonth: string;
        now?: number;
    },
): Promise<ShardCompactionSummary> {
    const { storagePrefix, ownDeviceId, targetDeviceId, shardMonth } = options;
    if (!ownDeviceId || targetDeviceId !== ownDeviceId) {
        throw new Error(
            `[DIARY-SHARD-COMPACT-FORBIDDEN] Refusing to compact foreign device shard "${targetDeviceId}" (ownDeviceId="${ownDeviceId}")`,
        );
    }
    const shardPath = `${storagePrefix}/events/${ownDeviceId}-${shardMonth}.json`;
    await flushShardQueue(shardPath);

    return withShardWriteLock(shardPath, async () => {
        let records: ShardEventRecord[] = [];
        try {
            const fresh = await readShardFresh(transport, storagePrefix, ownDeviceId, shardMonth);
            records = fresh.records;
        } catch (err) {
            if (isConfirmedFileNotFoundError(err)) {
                return {
                    deviceId: ownDeviceId,
                    shardMonth,
                    shardPath,
                    skippedUnchanged: true,
                    beforeCount: 0,
                    afterCount: 0,
                    removedRevisions: 0,
                };
            }
            throw err instanceof Error ? err : new Error(String(err));
        }

        if (records.length <= 1) {
            return {
                deviceId: ownDeviceId,
                shardMonth,
                shardPath,
                skippedUnchanged: true,
                beforeCount: records.length,
                afterCount: records.length,
                removedRevisions: 0,
            };
        }

        const byEventId = new Map<string, ShardEventRecord[]>();
        for (const rec of records) {
            const list = byEventId.get(rec.eventId) ?? [];
            list.push(rec);
            byEventId.set(rec.eventId, list);
        }

        const compacted: ShardEventRecord[] = [];
        let hasRemovals = false;
        for (const list of byEventId.values()) {
            if (list.length === 1) {
                compacted.push(list[0]);
                continue;
            }
            hasRemovals = true;
            const sorted = [...list].sort((a, b) => {
                const cmp = compareRecordVersion(
                    { revision: a.revision, updatedAt: a.updatedAt, deviceId: ownDeviceId },
                    { revision: b.revision, updatedAt: b.updatedAt, deviceId: ownDeviceId },
                );
                if (cmp !== 0) return cmp;
                return Number(a.seq || 0) - Number(b.seq || 0);
            });
            const winner = { ...sorted[sorted.length - 1] };
            const superseded = new Set<number>(Array.isArray(winner.supersededSeqs) ? winner.supersededSeqs : []);
            for (const older of sorted.slice(0, -1)) {
                if (typeof older.seq === "number" && Number.isInteger(older.seq) && older.seq > 0 && older.seq !== winner.seq) {
                    superseded.add(older.seq);
                }
                if (Array.isArray(older.supersededSeqs)) {
                    for (const ss of older.supersededSeqs) {
                        if (typeof ss === "number" && Number.isInteger(ss) && ss > 0 && ss !== winner.seq) superseded.add(ss);
                    }
                }
            }
            if (superseded.size > 0) {
                winner.supersededSeqs = [...superseded].sort((a, b) => a - b);
            }
            compacted.push(winner);
        }

        if (!hasRemovals) {
            return {
                deviceId: ownDeviceId,
                shardMonth,
                shardPath,
                skippedUnchanged: true,
                beforeCount: records.length,
                afterCount: records.length,
                removedRevisions: 0,
            };
        }

        compacted.sort((a, b) => Number(a.seq || 0) - Number(b.seq || 0));

        const backupPath = `${storagePrefix}/events/${ownDeviceId}-${shardMonth}.compact.bak`;
        const bakRes = await writeShardBackupSnapshot(transport, backupPath, {
            kind: "shard_compact_backup",
            shardPath,
            deviceId: ownDeviceId,
            shardMonth,
            records,
            now: options.now,
        });

        const serialized = JSON.stringify(compacted, null, 2);
        const expectedHash = sha256Hex(serialized);
        await transport.putFile(shardPath, serialized);
        const readBack = await transport.getFileText(shardPath);
        if (sha256Hex(readBack) !== expectedHash) {
            throw new DiaryReadbackVerificationError(`Compacted shard readback hash mismatch for ${shardPath}`);
        }

        return {
            deviceId: ownDeviceId,
            shardMonth,
            shardPath,
            skippedUnchanged: false,
            beforeCount: records.length,
            afterCount: compacted.length,
            removedRevisions: records.length - compacted.length,
            backupPath: bakRes.backupPath,
            backupSha256: bakRes.sha256,
            backupExpiresAt: bakRes.expiresAt,
        };
    });
}

export async function compactAllOwnDeviceShards(
    transport: SiyuanDiaryTransport,
    options: {
        storagePrefix: string;
        ownDeviceId: string;
        now?: number;
    },
): Promise<ShardCompactionSummary[]> {
    const { shards } = await discoverAllDeviceShards(transport, options.storagePrefix);
    const ownShards = shards.filter((s) => s.deviceId === options.ownDeviceId);
    const summaries: ShardCompactionSummary[] = [];
    for (const s of ownShards) {
        const res = await compactOwnDeviceShard(transport, {
            storagePrefix: options.storagePrefix,
            ownDeviceId: options.ownDeviceId,
            targetDeviceId: s.deviceId,
            shardMonth: s.shardMonth,
            now: options.now,
        });
        summaries.push(res);
    }
    return summaries;
}

export async function scanAndReplayShardConflictCopies(
    state: ReconcileEngineState,
    transport: SiyuanDiaryTransport,
    options: {
        storagePrefix: string;
        ownDeviceId: string;
        ensureDiaryDoc: (bizDate: string) => Promise<string>;
        removeReplayedConflictCopy?: boolean;
        blockLevelOverwriteProof?: ReadonlySet<string> | null;
        persistCheckpoint?: (state: ReconcileEngineState) => Promise<void>;
        now?: number;
    },
): Promise<ConflictCopyReplaySummary> {
    const { storagePrefix, ensureDiaryDoc, blockLevelOverwriteProof } = options;
    const removeAfter = options.removeReplayedConflictCopy !== false;
    const { shards, conflictFiles } = await discoverAllDeviceShards(transport, storagePrefix);
    const summary: ConflictCopyReplaySummary = {
        scannedFiles: shards.length + conflictFiles.length,
        conflictFilesFound: conflictFiles.length,
        replayedFiles: 0,
        replayedEvents: 0,
        skippedDuplicates: 0,
        skippedUserEdited: 0,
        conflictsQueued: 0,
        removedFiles: [],
        errors: [],
    };
    const pendingRemovals: string[] = [];

    for (const conflict of conflictFiles) {
        try {
            const raw = await transport.getFileText(conflict.filePath);
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) {
                summary.errors.push({ file: conflict.filePath, error: "Conflict shard is not a JSON array" });
                continue;
            }
            const records = parsed as ShardEventRecord[];
            const sourceDeviceId = conflict.deviceId || options.ownDeviceId || "conflict-copy";
            const shardMonth = conflict.shardMonth || (records[0] ? getWriteShardMonth(records[0].recordedAt || records[0].deletedAt || records[0].updatedAt) : "unknown");

            const backupPath = `${conflict.filePath}.replayed.bak`;
            await writeShardBackupSnapshot(transport, backupPath, {
                kind: "conflict_copy_backup",
                shardPath: conflict.filePath,
                deviceId: sourceDeviceId,
                shardMonth,
                records,
                now: options.now,
            });

            const sortedRecords = [...records].sort((a, b) => Number(a.seq || 0) - Number(b.seq || 0));
            const initialQueueLen = state.conflictQueue.length;
            for (const rec of sortedRecords) {
                const cur = state.appliedRevisions.get(rec.eventId);
                if (cur && compareRecordVersion({ revision: rec.revision, updatedAt: rec.updatedAt, deviceId: sourceDeviceId }, cur) <= 0) {
                    summary.skippedDuplicates++;
                    continue;
                }
                if (rec.op === "upsert" || rec.op === "patch") {
                    const liveRows = await findLiveBlocksByEventId(transport, rec.eventId);
                    if (rec.op === "upsert") {
                        if (liveRows.length === 0) {
                            if (cur && cur.projectedBefore) {
                                const hasProof = Boolean(blockLevelOverwriteProof && blockLevelOverwriteProof.has(rec.eventId));
                                if (!state.autoBackfillOnMissing || !hasProof) {
                                    state.conflictQueue.push({
                                        kind: "missing_projected_block_without_tombstone",
                                        eventId: rec.eventId,
                                        deviceId: sourceDeviceId,
                                        shardMonth,
                                        reason: hasProof ? "auto_backfill_disabled" : "no_block_level_signal_excluding_manual_delete",
                                    });
                                    continue;
                                }
                            }
                            const docId = await ensureDiaryDoc(rec.bizDate);
                            const attrs = buildRecordAttrs(rec);
                            const dom = buildDiaryListDom({
                                blockId: rec.blockId,
                                text: rec.managedText || "",
                                attrs,
                            });
                            await appendDomInDiaryZone(transport, docId, dom, true, {
                                blockId: rec.blockId,
                                eventId: rec.eventId,
                            });
                            const liveDom = await transport.getBlockDOM(rec.blockId);
                            if (!liveDom || liveDom.id !== rec.blockId) {
                                throw new DiaryReadbackVerificationError(`Conflict replay readback missing for ${rec.blockId}`);
                            }
                            state.appliedRevisions.set(rec.eventId, {
                                revision: rec.revision,
                                updatedAt: rec.updatedAt,
                                deviceId: sourceDeviceId,
                                op: rec.op,
                                blockId: rec.blockId,
                                managedTextHash: rec.managedTextHash,
                                projectedBefore: true,
                            });
                            summary.replayedEvents++;
                        } else {
                            const targetId = liveRows[0].id;
                            const patchAttrs: Record<string, string> = {
                                "custom-lv-revision": String(rec.revision),
                            };
                            if (rec.amount !== undefined) patchAttrs["custom-lv-amount"] = rec.amount;
                            await transport.setBlockAttrs(targetId, patchAttrs);
                            state.appliedRevisions.set(rec.eventId, {
                                revision: rec.revision,
                                updatedAt: rec.updatedAt,
                                deviceId: sourceDeviceId,
                                op: rec.op,
                                blockId: targetId,
                                managedTextHash: rec.managedTextHash,
                                projectedBefore: true,
                            });
                            summary.replayedEvents++;
                        }
                    } else {
                        const targetId = liveRows[0]?.id || rec.blockId;
                        const attrs = buildRecordAttrs(rec);
                        if (liveRows.length > 0) {
                            // HM-A-04：冲突副本回放同样先比对实时正文哈希，用户改过的块不覆盖
                            const protection = patchTargetProtection(liveRows[0].content, rec, cur);
                            if (protection.protectedByUserEdit) {
                                state.conflictQueue.push({
                                    kind: "patch_user_edited_block_protected",
                                    eventId: rec.eventId,
                                    deviceId: sourceDeviceId,
                                    shardMonth,
                                    blockId: targetId,
                                    expectedHash: protection.expectedHash,
                                    actualHash: protection.actualHash,
                                    actualContent: liveRows[0].content,
                                    incomingManagedText: rec.managedText,
                                    incomingManagedTextHash: rec.managedTextHash,
                                });
                                summary.skippedUserEdited++;
                                continue;
                            }
                            const innerDom = buildDiaryListItemDom({
                                blockId: targetId,
                                text: rec.managedText || "",
                                attrs,
                            });
                            await transport.updateBlock(targetId, innerDom, "dom");
                        } else {
                            if (cur && cur.projectedBefore) {
                                const hasProof = Boolean(blockLevelOverwriteProof && blockLevelOverwriteProof.has(rec.eventId));
                                if (!state.autoBackfillOnMissing || !hasProof) {
                                    state.conflictQueue.push({
                                        kind: "missing_projected_block_without_tombstone",
                                        eventId: rec.eventId,
                                        deviceId: sourceDeviceId,
                                        shardMonth,
                                        reason: hasProof ? "auto_backfill_disabled" : "no_block_level_signal_excluding_manual_delete",
                                    });
                                    continue;
                                }
                            }
                            const docId = await ensureDiaryDoc(rec.bizDate);
                            const listDom = buildDiaryListDom({
                                blockId: targetId,
                                text: rec.managedText || "",
                                attrs,
                            });
                            await appendDomInDiaryZone(transport, docId, listDom, true, {
                                blockId: targetId,
                                eventId: rec.eventId,
                            });
                        }
                        state.appliedRevisions.set(rec.eventId, {
                            revision: rec.revision,
                            updatedAt: rec.updatedAt,
                            deviceId: sourceDeviceId,
                            op: rec.op,
                            blockId: targetId,
                            managedTextHash: rec.managedTextHash,
                            projectedBefore: true,
                        });
                        summary.replayedEvents++;
                    }
                } else if (rec.op === "tombstone") {
                    const liveRows = await findLiveBlocksByEventId(transport, rec.eventId);
                    for (const { row, rowAttrs } of await readTombstoneCandidatesWithAttrs(transport, liveRows)) {
                        const rowRev = Number(rowAttrs["custom-lv-revision"] || 0);
                        const currentTextHash = sha256Hex(row.content.trim());
                        if (
                            rowAttrs["custom-lv-event-id"] === rec.eventId &&
                            rowRev <= rec.revision &&
                            currentTextHash === rec.managedTextHash
                        ) {
                            await transport.deleteBlock(row.id);
                        } else {
                            state.conflictQueue.push({
                                kind: "tombstone_user_edited_block_protected",
                                eventId: rec.eventId,
                                blockId: row.id,
                                expectedHash: rec.managedTextHash,
                                actualHash: currentTextHash,
                                actualContent: row.content,
                            });
                        }
                    }
                    state.appliedRevisions.set(rec.eventId, {
                        revision: rec.revision,
                        updatedAt: rec.updatedAt,
                        deviceId: sourceDeviceId,
                        op: "tombstone",
                        blockId: null,
                        managedTextHash: rec.managedTextHash,
                        projectedBefore: false,
                    });
                    summary.replayedEvents++;
                }
            }
            summary.conflictsQueued += state.conflictQueue.length - initialQueueLen;
            summary.replayedFiles++;
            if (removeAfter && typeof transport.removeFile === "function") {
                pendingRemovals.push(conflict.filePath);
            }
        } catch (err) {
            summary.errors.push({
                file: conflict.filePath,
                error: err instanceof Error ? err.message : String(err),
            });
        }
    }
    if (pendingRemovals.length > 0) {
        try {
            if (options.persistCheckpoint) {
                await options.persistCheckpoint(state);
            } else {
                await saveReconcileState(transport, storagePrefix, state);
            }
            for (const filePath of pendingRemovals) {
                try {
                    await transport.removeFile!(filePath);
                    summary.removedFiles.push(filePath);
                } catch (err) {
                    summary.errors.push({
                        file: filePath,
                        error: err instanceof Error ? err.message : String(err),
                    });
                }
            }
        } catch (err) {
            summary.errors.push({
                file: `${storagePrefix}/reconcile-state.json`,
                error: err instanceof Error ? err.message : String(err),
            });
        }
    }
    return summary;
}
