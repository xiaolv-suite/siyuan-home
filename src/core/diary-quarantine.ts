/**
 * 日记分片坏件隔离舱（HM-A-13）：
 * - 对账/同步接住 DIARY-SHARD-CORRUPT / DIARY-STATE-CORRUPT 异常后登记坏件路径与原因；
 * - 原始文件原样保留，不静默当空分片、不覆盖；
 * - 设置页「隔离导出」把登记坏件与原始文本导出为 JSON，供人工修复/备份。
 */
import { HOME_STORAGE_PREFIX } from "./diary-envelope";
import type { SyncReconcileFailure } from "./sync-reconcile-diagnostics";
import { trimBoundedLogEntries } from "@/libs/core/lv-bounded-log";

export const DIARY_QUARANTINE_STORAGE_KEY = "diary-quarantine-index.json";
export const DIARY_QUARANTINE_STORE_VERSION = 1;
export const DIARY_QUARANTINE_LIMIT = 20;

export interface DiaryQuarantineEntry {
    path: string;
    code: string;
    reason: string;
    stage: string;
    recordedAt: string;
}

export interface DiaryQuarantineStore {
    schemaVersion: typeof DIARY_QUARANTINE_STORE_VERSION;
    entries: DiaryQuarantineEntry[];
}

export interface DiaryQuarantineExportItem extends DiaryQuarantineEntry {
    storagePath: string;
    readable: boolean;
    bytes?: number;
    rawText?: string;
    error?: string;
}

export interface DiaryQuarantineExportBundle {
    schema: 1;
    exportedAt: string;
    count: number;
    entries: DiaryQuarantineExportItem[];
}

function asEntry(raw: unknown): DiaryQuarantineEntry | null {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const obj = raw as Record<string, unknown>;
    const path = typeof obj.path === "string" ? obj.path.trim() : "";
    const code = typeof obj.code === "string" ? obj.code.trim() : "";
    if (!path || !code) return null;
    return {
        path: path.slice(0, 240),
        code: code.slice(0, 64),
        reason: typeof obj.reason === "string" ? obj.reason.slice(0, 300) : "",
        stage: typeof obj.stage === "string" ? obj.stage.slice(0, 120) : "sync",
        recordedAt: typeof obj.recordedAt === "string" ? obj.recordedAt.slice(0, 40) : new Date(0).toISOString(),
    };
}

export function normalizeDiaryQuarantineStore(raw: unknown): DiaryQuarantineStore {
    if (raw === null || raw === undefined || raw === "") {
        return { schemaVersion: DIARY_QUARANTINE_STORE_VERSION, entries: [] };
    }
    const list = Array.isArray(raw)
        ? raw
        : (raw && typeof raw === "object" && Array.isArray((raw as { entries?: unknown }).entries)
            ? (raw as { entries: unknown[] }).entries
            : []);
    const seen = new Set<string>();
    const entries: DiaryQuarantineEntry[] = [];
    for (const item of list) {
        const entry = asEntry(item);
        if (!entry) continue;
        const key = `${entry.code}::${entry.path}`;
        if (seen.has(key)) continue;
        seen.add(key);
        entries.push(entry);
    }
    return {
        schemaVersion: DIARY_QUARANTINE_STORE_VERSION,
        entries: trimBoundedLogEntries(entries, {
            maxEntries: DIARY_QUARANTINE_LIMIT,
            order: "newest-first",
            timestampKeys: ["recordedAt"],
        }),
    };
}

/** 从对账诊断失败记录中提取可隔离的坏分片/坏状态条目（去重）。 */
export function quarantineEntriesFromSyncFailures(
    failures: readonly SyncReconcileFailure[],
): DiaryQuarantineEntry[] {
    const out: DiaryQuarantineEntry[] = [];
    const seen = new Set<string>();
    for (const failure of failures ?? []) {
        const message = String(failure?.message ?? "");
        const context = failure?.context ?? {};
        let code = typeof context.code === "string" ? context.code : "";
        if (!code) {
            if (message.includes("[DIARY-SHARD-CORRUPT]")) code = "DIARY_SHARD_CORRUPT";
            else if (message.includes("[DIARY-STATE-CORRUPT]") || message.includes("[DIARY-STATE-VERSION]")) code = "DIARY_STATE_CORRUPT";
        }
        if (!code) continue;
        let path = typeof context.path === "string" ? context.path.trim() : "";
        if (!path) {
            const shardMatch = message.match(/Shard\s+(\S+)\s+is\s+/);
            path = shardMatch?.[1] ?? "";
        }
        if (!path && code === "DIARY_STATE_CORRUPT") path = "reconcile-state.json";
        if (!path) continue;
        path = path.replace(/[),;；，。]+$/, "");
        const key = `${code}::${path}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const reason = message.replace(/^\[[^\]]+\]\s*/, "").slice(0, 300);
        out.push({
            path,
            code,
            reason,
            stage: String(failure?.stage ?? "sync").slice(0, 120),
            recordedAt: typeof failure?.at === "string" && failure.at ? failure.at.slice(0, 40) : new Date().toISOString(),
        });
    }
    return trimBoundedLogEntries(out, {
        maxEntries: DIARY_QUARANTINE_LIMIT,
        order: "newest-first",
        timestampKeys: ["recordedAt"],
    });
}

export async function listDiaryQuarantineEntries(plugin: any): Promise<DiaryQuarantineEntry[]> {
    try {
        if (!plugin || typeof plugin.loadData !== "function") return [];
        const raw = await plugin.loadData(DIARY_QUARANTINE_STORAGE_KEY);
        return normalizeDiaryQuarantineStore(raw).entries;
    } catch {
        return [];
    }
}

/** 把最新对账失败里的坏分片条目合并进持久隔离索引；无坏件时不写存储。 */
export async function persistDiaryQuarantineFromFailures(
    plugin: any,
    failures: readonly SyncReconcileFailure[],
): Promise<DiaryQuarantineEntry[]> {
    const incoming = quarantineEntriesFromSyncFailures(failures);
    if (incoming.length === 0) return listDiaryQuarantineEntries(plugin);
    if (!plugin || typeof plugin.loadData !== "function" || typeof plugin.saveData !== "function") {
        return incoming;
    }
    let existing: DiaryQuarantineEntry[] = [];
    try {
        const raw = await plugin.loadData(DIARY_QUARANTINE_STORAGE_KEY);
        existing = normalizeDiaryQuarantineStore(raw).entries;
    } catch {
        existing = [];
    }
    const byKey = new Map<string, DiaryQuarantineEntry>();
    for (const entry of existing) byKey.set(`${entry.code}::${entry.path}`, entry);
    let changed = false;
    for (const entry of incoming) {
        const key = `${entry.code}::${entry.path}`;
        const prev = byKey.get(key);
        if (!prev || prev.reason !== entry.reason || prev.recordedAt !== entry.recordedAt) {
            byKey.set(key, entry);
            changed = true;
        }
    }
    const merged = normalizeDiaryQuarantineStore({
        schemaVersion: DIARY_QUARANTINE_STORE_VERSION,
        entries: [...byKey.values()],
    });
    if (changed) {
        await plugin.saveData(DIARY_QUARANTINE_STORAGE_KEY, merged);
    }
    return merged.entries;
}

function resolveStoragePath(storagePrefix: string, path: string): string {
    if (path.startsWith("/")) return path;
    const prefix = String(storagePrefix || HOME_STORAGE_PREFIX).replace(/\/+$/, "");
    return `${prefix}/${path.replace(/^\/+/, "")}`;
}

/** 导出隔离坏件包（含原始文本，供人工修复；不修改任何源文件）。 */
export async function exportDiaryQuarantineBundle(
    plugin: any,
    transport: { getFileText: (path: string) => Promise<string> },
    storagePrefix: string = HOME_STORAGE_PREFIX,
    now = new Date(),
): Promise<DiaryQuarantineExportBundle> {
    const entries = await listDiaryQuarantineEntries(plugin);
    const items: DiaryQuarantineExportItem[] = [];
    for (const entry of entries) {
        const storagePath = resolveStoragePath(storagePrefix, entry.path);
        try {
            const raw = await transport.getFileText(storagePath);
            const rawText = typeof raw === "string" ? raw : String(raw ?? "");
            items.push({
                ...entry,
                storagePath,
                readable: true,
                bytes: rawText.length,
                rawText,
            });
        } catch (error) {
            items.push({
                ...entry,
                storagePath,
                readable: false,
                error: error instanceof Error ? error.message : String(error),
            });
        }
    }
    return {
        schema: 1,
        exportedAt: now.toISOString(),
        count: items.length,
        entries: items,
    };
}
