// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-bounded-log.ts by sync-kit --emit-lock.
/**
 * 有界日志裁剪助手（T-W3-13）
 *
 * 统一供 `ai-log` / `ai-cost-ledger` / `mcp-write-backups` / `external-command-journal`
 * 等持久化日志按「条数 + TTL」双上限裁剪，防止长期运行无限膨胀。纯函数、不修改入参。
 */

export interface LvBoundedLogOptions {
    /** 最多保留条数；非法或 ≤0 时返回空数组。 */
    maxEntries: number;
    /** 可选 TTL（毫秒）；缺失/不可读时间戳的条目不会被 TTL 丢弃，仅受条数上限约束。 */
    maxAgeMs?: number;
    /** 当前毫秒时间；缺省 Date.now()。 */
    now?: number;
    /** 条目时间顺序；默认 oldest-first（旧→新，保留末尾最新）。 */
    order?: "oldest-first" | "newest-first";
    /** 自定义时间戳字段优先级；默认 ["timestamp","ts","at","createdAt","updatedAt"]。 */
    timestampKeys?: readonly string[];
}

const DEFAULT_TIMESTAMP_KEYS = ["timestamp", "ts", "at", "time", "createdAt", "updatedAt", "date"] as const;

function normalizeTimestamp(raw: unknown): number | null {
    if (typeof raw === "number" && Number.isFinite(raw)) {
        // 10 位秒级时间戳自动换算为毫秒（避免 1.7e9 与 1.7e12 混用导致全部误判过期）。
        return raw >= 1e9 && raw < 1e11 ? Math.round(raw * 1000) : raw;
    }
    if (typeof raw === "string" && raw.trim()) {
        const trimmed = raw.trim();
        if (/^\d+(?:\.\d+)?$/.test(trimmed)) return normalizeTimestamp(Number(trimmed));
        const parsed = Date.parse(trimmed);
        return Number.isFinite(parsed) ? parsed : null;
    }
    if (raw instanceof Date) {
        const time = raw.getTime();
        return Number.isFinite(time) ? time : null;
    }
    return null;
}

/** 读取条目时间戳（毫秒）；读不到返回 null。 */
export function readLvLogTimestamp(entry: unknown, keys: readonly string[] = DEFAULT_TIMESTAMP_KEYS): number | null {
    if (!entry || typeof entry !== "object") return null;
    const record = entry as Record<string, unknown>;
    for (const key of keys) {
        if (!Object.prototype.hasOwnProperty.call(record, key)) continue;
        const ts = normalizeTimestamp(record[key]);
        if (ts !== null) return ts;
    }
    return null;
}

export function trimBoundedLogEntries<T>(entries: readonly T[], options: LvBoundedLogOptions): T[] {
    if (!Array.isArray(entries) || entries.length === 0) return [];
    if (!options || typeof options !== "object") return [];
    const hasLimit = options.maxEntries !== undefined && options.maxEntries !== null;
    const rawMax = Number(options.maxEntries);
    if (hasLimit && (!Number.isFinite(rawMax) || rawMax <= 0)) return [];
    const maxEntries = hasLimit ? Math.floor(rawMax) : Number.POSITIVE_INFINITY;
    const order = options.order === "newest-first" ? "newest-first" : "oldest-first";
    const keys = Array.isArray(options.timestampKeys) && options.timestampKeys.length > 0
        ? options.timestampKeys
        : DEFAULT_TIMESTAMP_KEYS;
    const now = Number.isFinite(Number(options.now)) ? Number(options.now) : Date.now();
    const maxAge = Number(options.maxAgeMs);
    const hasTtl = Number.isFinite(maxAge) && maxAge > 0;

    let kept = entries.filter((entry) => {
        if (!hasTtl) return true;
        const ts = readLvLogTimestamp(entry, keys);
        if (ts === null) return true;
        return now - ts <= maxAge;
    });
    if (Number.isFinite(maxEntries) && kept.length > maxEntries) {
        kept = order === "newest-first" ? kept.slice(0, maxEntries) : kept.slice(kept.length - maxEntries);
    }
    return kept.slice();
}

export default trimBoundedLogEntries;
