import { localDateKey } from "./hub/rule";

export interface LedgerReadLike {
    rows: any[];
    columns?: Record<string, any>;
    rowCount?: number;
    complete?: boolean;
}

export type RenderLedgerFn = (avId: string) => Promise<LedgerReadLike>;

interface CacheEntry {
    at: number;
    value?: LedgerReadLike;
    promise?: Promise<LedgerReadLike>;
}

export const DEFAULT_LEDGER_READ_TTL_MS = 5000;

const cacheByRenderFn = new WeakMap<Function, Map<string, CacheEntry>>();
const activeCaches = new Set<Map<string, CacheEntry>>();

function getFnCache(renderFn: RenderLedgerFn): Map<string, CacheEntry> {
    let map = cacheByRenderFn.get(renderFn);
    if (!map) {
        map = new Map<string, CacheEntry>();
        cacheByRenderFn.set(renderFn, map);
        if (activeCaches.size >= 32) {
            const first = activeCaches.values().next().value;
            if (first) activeCaches.delete(first);
        }
        activeCaches.add(map);
    }
    return map;
}

/**
 * 共享短 TTL 并发合并台账读取：
 * 1. 同一个 renderFn + avId 在途并发请求自动合并为单次底层调用；
 * 2. 仅缓存 complete !== false 的完整结果（TTL 默认 5s），读取失败或 incomplete 不缓存；
 * 3. 不同 renderFn（含测试 mock）通过 WeakMap 天然隔离，互不污染。
 */
export function readLedgerCoalesced(
    renderFn: RenderLedgerFn,
    avId: string,
    options: { ttlMs?: number; nowMs?: number } = {},
): Promise<LedgerReadLike> {
    const ttlMs = options.ttlMs ?? DEFAULT_LEDGER_READ_TTL_MS;
    const nowMs = options.nowMs ?? Date.now();
    const map = getFnCache(renderFn);
    const existing = map.get(avId);

    if (existing?.value && ttlMs > 0 && nowMs - existing.at < ttlMs) {
        return Promise.resolve(existing.value);
    }
    if (existing?.promise) {
        return existing.promise;
    }

    const entry: CacheEntry = { at: nowMs };
    const req = Promise.resolve()
        .then(() => renderFn(avId))
        .then((res) => {
            if (res && res.complete !== false) {
                entry.value = res;
                entry.at = Date.now();
            } else {
                if (map.get(avId) === entry) map.delete(avId);
            }
            return res;
        })
        .catch((err) => {
            if (map.get(avId) === entry) map.delete(avId);
            throw err;
        })
        .finally(() => {
            if (entry.promise === req) entry.promise = undefined;
        });

    entry.promise = req;
    map.set(avId, entry);
    return req;
}

/**
 * 失效共享台账读取缓存（写操作或强制重扫后调用）。
 */
export function invalidateSharedLedgerCache(avId?: string): void {
    for (const map of activeCaches) {
        if (avId) map.delete(avId);
        else map.clear();
    }
}

export interface FinancialLedgerSlot {
    moduleId: string;
    res?: LedgerReadLike;
    failed: boolean;
    unavailable: boolean;
}

/**
 * 并行拉取多个财务关联台账，并共享短 TTL 并发合并缓存。
 */
export async function loadFinancialLedgersParallel(
    dbRefs: Record<string, { avId?: string; columns?: Record<string, string> } | undefined>,
    moduleIds: readonly string[],
    renderFn: RenderLedgerFn,
    options: { ttlMs?: number; requireColumns?: ReadonlySet<string> } = {},
): Promise<Map<string, FinancialLedgerSlot>> {
    const results = await Promise.all(
        moduleIds.map(async (moduleId): Promise<FinancialLedgerSlot> => {
            const ref = dbRefs[moduleId];
            const needsCols = options.requireColumns ? options.requireColumns.has(moduleId) : true;
            if (!ref?.avId || (needsCols && !ref.columns)) {
                return { moduleId, failed: false, unavailable: true };
            }
            try {
                const res = await readLedgerCoalesced(renderFn, ref.avId, { ttlMs: options.ttlMs });
                const failed = res?.complete === false;
                return { moduleId, res, failed, unavailable: false };
            } catch {
                return { moduleId, failed: true, unavailable: false };
            }
        }),
    );
    return new Map(results.map((slot) => [slot.moduleId, slot]));
}

export function readFinancialNum(cell: any): number {
    if (!cell) return 0;
    if (cell?.type === "number" && cell?.number?.isNotEmpty !== false && typeof cell?.number?.content === "number" && Number.isFinite(cell.number.content)) {
        return cell.number.content;
    }
    if (typeof cell?.number?.content === "number" && cell?.number?.isNotEmpty !== false && Number.isFinite(cell.number.content)) {
        return cell.number.content;
    }
    return 0;
}

export function readFinancialStr(cell: any): string {
    if (!cell) return "";
    if (typeof cell?.select?.content === "string") return cell.select.content;
    if (Array.isArray(cell?.mSelect) && cell.mSelect[0]?.content) return String(cell.mSelect[0].content);
    if (typeof cell?.text?.content === "string") return cell.text.content;
    if (typeof cell?.block?.content === "string") return cell.block.content;
    return "";
}

/**
 * 统一读取思源 AV 日期单元格（兼容 isNotEmpty === false 空日期被旧时间戳污染导致无日期行漏计入当月）。
 */
export function readFinancialDateStr(cell: any): string {
    if (!cell) return "";
    if (cell?.date?.isNotEmpty === false) return "";
    const raw = cell?.date?.content ?? cell?.content ?? cell?.text?.content;
    if (!raw) return "";
    if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) {
        const d = new Date(raw);
        return Number.isNaN(d.getTime()) ? "" : localDateKey(d);
    }
    return typeof raw === "string" ? raw.trim().slice(0, 10) : "";
}
