/**
 * 思源 /api/query/sql 全量分页 helper。
 *
 * 背景：思源内核 /api/query/sql 对不带 LIMIT 的语句默认只返回前 64 行。
 * 所有不带 LIMIT 的 `SELECT ... FROM blocks` 必须走本 helper 显式分页，
 * 避免一物一档文档 / 批次 ID 超过 64 后静默截断（读改写互相覆盖）。
 *
 * 约定：
 * - 调用方传入的语句必须不带 LIMIT；带 LIMIT 的语句原样执行（由调用方自行限定上限）。
 * - 无 ORDER BY 时默认按 `id ASC` 排序后 LIMIT/OFFSET 翻页；已有 ORDER BY 的语句保留原排序。
 * - 单页默认 50（低于 64 上限）；每页条数 < 页大小即视为最后一页。
 * - SQL 文本/转义仍由调用方按现有约定拼接；本 helper 只追加整数 LIMIT/OFFSET 与受控排序字段。
 */
import type { RequestOptions } from "./siyuan-transport";

export type SqlStatementExecutor = (
    stmt: string,
    options?: RequestOptions,
) => Promise<any[]>;

export interface SqlAllOptions extends RequestOptions {
    /** 每页条数（1..60，默认 50，保持在 64 行默认上限以内） */
    pageSize?: number;
    /** 原语句无 ORDER BY 时的排序（默认 `id ASC`；仅接受简单列名/方向） */
    orderBy?: string;
}

const DEFAULT_SQL_PAGE_SIZE = 50;
const MAX_SQL_PAGE_SIZE = 60;
const MAX_SQL_PAGES = 10000;
const SAFE_ORDER_BY = /^[a-zA-Z_][\w.]*(?:\s+(?:ASC|DESC))?(?:\s*,\s*[a-zA-Z_][\w.]*(?:\s+(?:ASC|DESC))?)*$/i;

function safeOrderBy(raw: string | undefined): string {
    const value = String(raw ?? "").trim();
    return value && SAFE_ORDER_BY.test(value) ? value : "id ASC";
}

export async function sqlAllWith<T = Record<string, any>>(
    executor: SqlStatementExecutor,
    stmt: string,
    options?: SqlAllOptions,
): Promise<T[]> {
    const base = String(stmt ?? "").trim().replace(/;+\s*$/, "");
    if (!base) return [];
    const { pageSize: requestedPageSize, orderBy: requestedOrderBy, ...requestOptions } = options ?? {};
    if (/\bLIMIT\s+\d+/i.test(base)) {
        return executor(base, requestOptions) as Promise<T[]>;
    }
    const requested = Number(requestedPageSize);
    const pageSize = Number.isFinite(requested) && requested > 0
        ? Math.max(1, Math.min(MAX_SQL_PAGE_SIZE, Math.floor(requested)))
        : DEFAULT_SQL_PAGE_SIZE;
    const hasOrder = /\bORDER\s+BY\b/i.test(base);
    const orderClause = hasOrder ? "" : ` ORDER BY ${safeOrderBy(requestedOrderBy)}`;
    const out: T[] = [];
    let previousSignature = "";
    for (let page = 0; page < MAX_SQL_PAGES; page++) {
        const offset = page * pageSize;
        const pagedStmt = `${base}${orderClause} LIMIT ${pageSize} OFFSET ${offset}`;
        const rows = (await executor(pagedStmt, requestOptions)) as T[] | null | undefined;
        if (!Array.isArray(rows) || rows.length === 0) break;
        const signature = JSON.stringify(rows);
        if (signature === previousSignature) break;
        previousSignature = signature;
        out.push(...rows);
        // 执行器未按 LIMIT 截断（旧 mock 返回全量）时直接视为已取全；也防止不遵守 OFFSET 的执行器空转
        if (rows.length > pageSize) break;
        if (rows.length < pageSize) break;
    }
    return out;
}
