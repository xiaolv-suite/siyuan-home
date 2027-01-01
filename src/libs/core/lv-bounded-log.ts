// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-bounded-log.ts by sync-kit --emit-lock.
/**
 * 有界日志裁剪助手（T-W3-13）
 *
 * 统一供 `ai-log` / `ai-cost-ledger` / `mcp-write-backups` / `external-command-journal`
 * 等持久化日志按「条数 + TTL」双上限裁剪，防止长期运行无限膨胀。纯函数、不修改入参。
 *
 * 加固点：
 * - 始终按时间戳排序后再裁剪，不再依赖调用方输入顺序；
 * - 缺失/不可解析时间戳的策略显式化（默认 `"newest"`：保留并视为最新，TTL 不丢弃）；
 * - 缺省上限可配置为 `LV_BOUNDED_LOG_DEFAULT_MAX_ENTRIES`，调用方可通过 `maxEntries` 覆盖。
 */

export type LvBoundedLogOrder = "oldest-first" | "newest-first";

/**
 * 缺失/不可解析时间戳条目的策略：
 * - `"newest"`（默认）：保留并视为最新，排序靠最新端，裁条数时优先保留，TTL 不丢弃；
 * - `"oldest"`：保留并视为最旧，排序靠最旧端，裁条数时优先淘汰，TTL 不丢弃；
 * - `"drop"`：直接丢弃（TTL 与条数裁剪前即剔除）。
 */
export type LvBoundedLogMissingTimestampPolicy = "newest" | "oldest" | "drop";

/** 未显式传 `maxEntries` 时的默认条数上限。 */
export const LV_BOUNDED_LOG_DEFAULT_MAX_ENTRIES = 1000;

export interface LvBoundedLogOptions {
    /** 最多保留条数；缺省使用 `LV_BOUNDED_LOG_DEFAULT_MAX_ENTRIES`；显式非法或 ≤0 时返回空数组。 */
    maxEntries?: number;
    /** 可选 TTL（毫秒）；缺失/不可解析时间戳的条目不会被 TTL 丢弃，仅受条数上限约束。 */
    maxAgeMs?: number;
    /** 当前毫秒时间；缺省 Date.now()。 */
    now?: number;
    /** 返回顺序；默认 oldest-first（旧→新），两种顺序都保留最新的 maxEntries 条。 */
    order?: LvBoundedLogOrder;
    /** 自定义时间戳字段优先级；默认 ["timestamp","ts","at","time","createdAt","updatedAt","date"]。 */
    timestampKeys?: readonly string[];
    /** 缺失/不可解析时间戳策略；默认 "newest"。 */
    missingTimestampPolicy?: LvBoundedLogMissingTimestampPolicy;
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

export function trimBoundedLogEntries<T>(entries: readonly T[], options: LvBoundedLogOptions = {}): T[] {
    if (!Array.isArray(entries) || entries.length === 0) return [];
    if (!options || typeof options !== "object") return [];
    const hasExplicitLimit = options.maxEntries !== undefined && options.maxEntries !== null;
    const rawMax = hasExplicitLimit ? Number(options.maxEntries) : LV_BOUNDED_LOG_DEFAULT_MAX_ENTRIES;
    if (!Number.isFinite(rawMax) || rawMax <= 0) return [];
    const maxEntries = Math.floor(rawMax);
    if (maxEntries <= 0) return [];
    const order: LvBoundedLogOrder = options.order === "newest-first" ? "newest-first" : "oldest-first";
    const keys = Array.isArray(options.timestampKeys) && options.timestampKeys.length > 0
        ? options.timestampKeys
        : DEFAULT_TIMESTAMP_KEYS;
    const now = Number.isFinite(Number(options.now)) ? Number(options.now) : Date.now();
    const maxAge = Number(options.maxAgeMs);
    const hasTtl = Number.isFinite(maxAge) && maxAge > 0;
    const missingPolicy: LvBoundedLogMissingTimestampPolicy =
        options.missingTimestampPolicy === "oldest" || options.missingTimestampPolicy === "drop"
            ? options.missingTimestampPolicy
            : "newest";
    const missingSentinel = missingPolicy === "oldest" ? Number.NEGATIVE_INFINITY : Number.POSITIVE_INFINITY;

    const staged: Array<{ entry: T; sortKey: number; index: number }> = [];
    for (let index = 0; index < entries.length; index += 1) {
        const entry = entries[index];
        const ts = readLvLogTimestamp(entry, keys);
        if (ts === null && missingPolicy === "drop") continue;
        if (hasTtl && ts !== null && now - ts > maxAge) continue;
        staged.push({ entry, sortKey: ts === null ? missingSentinel : ts, index });
    }
    if (staged.length === 0) return [];
    const direction = order === "newest-first" ? -1 : 1;
    staged.sort((a, b) => {
        if (a.sortKey !== b.sortKey) return a.sortKey < b.sortKey ? -direction : direction;
        return a.index - b.index;
    });
    const kept = order === "newest-first" ? staged.slice(0, maxEntries) : staged.slice(-maxEntries);
    return kept.map((item) => item.entry);
}

export default trimBoundedLogEntries;
