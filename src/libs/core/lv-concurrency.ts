// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-concurrency.ts by sync-kit --emit-lock.
/**
 * 并发与分片原语（T-W2-13）
 *
 * - `mapConcurrent(items, worker, limit = 4)`：有界并发映射，结果按输入顺序返回；
 * - `SQL_CHUNK_LIMIT = 64`：与 `lv-encrypted-notebook.ts` 的 `sqlChunked` 上限保持同一口径。
 *
 * 纯 TS、无 Node / DOM 依赖。
 */

export const DEFAULT_MAP_CONCURRENCY = 4;
export const SQL_CHUNK_LIMIT = 64;

export function normalizeConcurrency(limit: unknown, fallback = DEFAULT_MAP_CONCURRENCY): number {
    const n = Number(limit);
    if (!Number.isFinite(n) || n <= 0) return fallback;
    return Math.max(1, Math.floor(n));
}

/**
 * 有界并发 map：
 * - 最多同时运行 `limit` 个 worker（默认 4，非法值回落 4）；
 * - 返回结果顺序与 items 一致；
 * - 任一 worker 抛错后停止调度新任务，等待已启动任务收尾并抛出首个错误。
 */
export async function mapConcurrent<T, R>(
    items: readonly T[],
    worker: (item: T, index: number) => R | Promise<R>,
    limit: number = DEFAULT_MAP_CONCURRENCY,
): Promise<R[]> {
    if (typeof worker !== "function") throw new TypeError("mapConcurrent: worker must be a function");
    const list = Array.isArray(items) ? items : Array.from(items || []);
    const results = new Array<R>(list.length);
    if (list.length === 0) return results;
    const width = Math.min(list.length, normalizeConcurrency(limit));
    let nextIndex = 0;
    let failed = false;
    let firstError: unknown;

    const runWorker = async (): Promise<void> => {
        while (!failed) {
            const index = nextIndex;
            nextIndex += 1;
            if (index >= list.length) return;
            try {
                results[index] = await worker(list[index], index);
            } catch (error) {
                if (!failed) {
                    failed = true;
                    firstError = error;
                }
                return;
            }
        }
    };

    await Promise.all(Array.from({ length: width }, () => runWorker()));
    if (failed) throw firstError;
    return results;
}

/** 校验并钳制 SQL IN 分片大小到 ≤64（非法/缺省回落 64）。 */
export function clampSqlChunkSize(raw: unknown, fallback = SQL_CHUNK_LIMIT): number {
    const n = Number(raw);
    if (!Number.isFinite(n) || n <= 0) return Math.min(SQL_CHUNK_LIMIT, fallback);
    return Math.max(1, Math.min(SQL_CHUNK_LIMIT, Math.floor(n)));
}

export default mapConcurrent;
