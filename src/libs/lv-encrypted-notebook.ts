// GENERATED — do not edit. Projected from packages/lv-kit/lv-encrypted-notebook.ts by sync-kit --emit-lock.
/**
 * 加密笔记本准入（SiYuan 3.9 适配 · doc#139 v2 契约 A 唯一事实源）
 *
 * 合并管家 / 人脉 / 拾遗 / 闪卡 / 考试五套分叉实现，零内核依赖、纯 DI：
 * 1) 归一化 Notebook 访问标记（`encrypted` / `unlocked` / `state`）；
 * 2) 一个可缓存、可失效的 gate：笔记本 / 块 → 是否加密（IO 由调用方注入）；
 * 3) 唯一共享 SQL 读取助手（`sqlAll` 显式 LIMIT 分页 / `sqlChunked` 分片 ≤64），以及带缓存上限与分片的块 → 笔记本查询构造器；
 * 4) 资源路径归属判定（同时支持 `?box=` 与 `/<box>/assets/`）；
 * 5) 统一提示文案与异常类型，避免每个入口各写一套。
 *
 * 兼容契约：
 * - **3.8 fail-open**：3.8 的 `lsNotebooks` 没有 `encrypted` / `unlocked` / `state`
 *   字段，判定结果一律为「非加密本」，全部入口放行；只有拿到明确加密标记时才拦截。
 * - 取不到笔记本清单时放行（保持旧行为），且不缓存坏结果，下一次入口重试；
 *   存在加密本时块归属查询失败不再 fail-open，按 `unverified_block` 拒绝并等待重试。
 * - 加密本即使已解锁也一律拒绝写入口（跨接口读写与 `?box=` 资源语义不稳定）。
 * - 读 / 搜索不受影响：本模块只提供写入口卫兵，不改变任何读路径。
 *
 * 各仓保留极薄适配器（绑定自家 `kernelPost` / i18n / `assert*` 抛出辅助函数），
 * 旧单测零破坏迁移。
 */

export interface NotebookAccessLike {
    id: string;
    name?: string;
    encrypted?: boolean;
    unlocked?: boolean;
    closed?: boolean;
    state?: string;
}

export interface EncryptedCheckResult {
    ok: boolean;
    /** 命中的加密笔记本 ID（去重、按发现顺序）。 */
    notebookIDs: string[];
    /** 命中的加密笔记本名称（与 notebookIDs 等长，缺失名称时回退 ID）。 */
    names: string[];
    /** 加密笔记本内的块 ID（checkBlocks 才有）。 */
    blockedBlockIDs: string[];
    /** checkBlocks 中无法确认归属（尚未入 blocks 索引 / 查不到）的块 ID；仅存在未确认块或命中原因为该值时返回。 */
    unverifiedBlockIDs?: string[];
    /** 拒绝原因分类：encrypted_notebook=命中加密本；unverified_block=块尚未入索引无法确认。 */
    reason?: "encrypted_notebook" | "unverified_block";
}

export interface EncryptedNotebookGateDeps {
    /** 全量笔记本（含已关闭）：3.9 加密本未解锁时通常是 closed=true。 */
    listNotebooks: () => Promise<NotebookAccessLike[]>;
    /** 块 ID → 所属笔记本 ID；查不到的块不出现在 Map 中。 */
    blockNotebooks: (blockIDs: readonly string[]) => Promise<Map<string, string>>;
    /** 缓存有效期（毫秒）。默认 30_000；传 0 表示仅手动 invalidate（兼容闪卡）。 */
    ttlMs?: number;
    /** 时钟注入（测试 / 长驻进程）；默认 Date.now。 */
    now?: () => number;
    /**
     * 缓存主动失效回调（lock/unlock 事件、同步/切换工作空间等）：
     * invalidate/prime/handleNotebookLockChange 触发时调用，调用方可在此清理块归属 lookup 缓存。
     */
    onInvalidate?: () => void;
}

export interface EncryptedNotebookGate {
    /** 丢弃缓存；同步 / 切换工作空间 / 用户解锁加密本后调用。 */
    invalidate(): void;
    /** 用一份最新笔记本列表刷新缓存（内部已拉过列表时顺手同步）。 */
    prime(notebooks: readonly NotebookAccessLike[]): void;
    /**
     * 加密本锁定/解锁事件主动失效接口：立即丢弃 gate 缓存并通知 onInvalidate（清理块归属缓存）。
     * kind 仅作语义标注（lock/unlock/locked/unlocked），notebookID 可选。
     */
    handleNotebookLockChange(kind?: "lock" | "unlock" | "locked" | "unlocked" | string, notebookID?: string): void;
    encryptedNotebookIDs(): string[];
    isEncryptedNotebookID(notebookID: string): boolean;
    /** 已缓存的加密本名称（未知返回空串）。 */
    encryptedNotebookName(notebookID: string): string;
    /** 单个笔记本准入（文档落点、导入目标）。 */
    checkNotebook(notebookID: string): Promise<EncryptedCheckResult>;
    /** 批量笔记本准入（多目标导入 / 批量操作）。 */
    checkNotebooks(notebookIDs: readonly string[]): Promise<EncryptedCheckResult>;
    /** 批量块准入（来源块 / 宿主文档 / 批量制卡）。 */
    checkBlocks(blockIDs: readonly string[]): Promise<EncryptedCheckResult>;
}

export interface BlockNotebookLookupOptions {
    /** 块 → 笔记本缓存的条目上限，默认 2000；超限整体清空后重建。 */
    cacheLimit?: number;
    /** 单条 SQL 的 IN 分片大小，默认 64（上限 64，超过自动钳制）。 */
    chunkSize?: number;
    /** 块 → 笔记本缓存 TTL（毫秒），默认 30_000；传 0 表示仅手动 clear/invalidate（兼容旧行为）。 */
    ttlMs?: number;
    /** 时钟注入（测试 / 长驻进程）；默认 Date.now。 */
    now?: () => number;
}

export interface BlockNotebookLookup {
    lookup(blockIDs: readonly string[]): Promise<Map<string, string>>;
    clear(): void;
    /** clear 的显式别名（lock/unlock 主动失效调用更语义化）。 */
    invalidate(): void;
}

export interface EncryptedNotebookBlockedFormatOptions {
    /** 被拒绝的动作描述，如「标签、附件与 OCR 写入」。 */
    action?: string;
    /** 同时命中的其他加密本数量（>0 时追加「另有 N 个」）。 */
    extraCount?: number;
}

const DEFAULT_TTL_MS = 30_000;
const DEFAULT_CACHE_LIMIT = 2_000;
const DEFAULT_CHUNK_SIZE = 64;
const ENCRYPTED_STATES = new Set(["Locked", "Unlocked", "Unlocking", "Locking"]);

/** 加密本判定：3.9 起 lsNotebooks 给 encrypted，同时可能带 unlocked/state。 */
export function isEncryptedNotebook(notebook: NotebookAccessLike | null | undefined): boolean {
    if (!notebook) return false;
    if (notebook.encrypted === true) return true;
    if (notebook.unlocked === true) return true; // 闪卡旧实现漏判了 unlocked===true，契约 A 补齐
    return ENCRYPTED_STATES.has(String(notebook.state ?? "").trim());
}

/** 加密本即使已解锁也不纳入写入口：跨接口读写与资源 `?box=` 语义不稳定，统一拒绝。 */
export function isEncryptedNotebookBlocked(notebook: NotebookAccessLike | null | undefined): boolean {
    return isEncryptedNotebook(notebook);
}

function emptyResult(): EncryptedCheckResult {
    return { ok: true, notebookIDs: [], names: [], blockedBlockIDs: [] };
}

function collect(
    notebookMap: Map<string, string>,
    ids: Iterable<string>,
    blockedBlockIDs: string[] = [],
): EncryptedCheckResult {
    const notebookIDs: string[] = [];
    const names: string[] = [];
    for (const id of ids) {
        if (!id || !notebookMap.has(id) || notebookIDs.includes(id)) continue;
        notebookIDs.push(id);
        names.push(notebookMap.get(id) || id);
    }
    return { ok: notebookIDs.length === 0, notebookIDs, names, blockedBlockIDs };
}

function normalizeIDs(ids: readonly string[] | null | undefined): string[] {
    return [...new Set((ids ?? []).map((id) => String(id ?? "").trim()).filter(Boolean))];
}

function positiveInt(raw: unknown, fallback: number): number {
    const value = Number(raw);
    if (!Number.isFinite(value)) return fallback;
    const rounded = Math.floor(value);
    return rounded > 0 ? rounded : fallback;
}

/* ---------- 唯一共享 SQL 读取助手：显式 LIMIT 分页 + ≤64 分片 ---------- */

/** 思源 `/api/query/sql` 默认只返回前 64 行：分片上限与单页上限均为 64。 */
export const SQL_MAX_LIMIT = 64;
const DEFAULT_SQL_PAGE_SIZE = 50;
const MAX_SQL_PAGES = 10000;
const SAFE_SQL_ORDER_BY = /^[a-zA-Z_][\w.]*(?:\s+(?:ASC|DESC))?(?:\s*,\s*[a-zA-Z_][\w.]*(?:\s+(?:ASC|DESC))?)*$/i;

export type SqlQueryExecutor<T = Record<string, any>> = (stmt: string) => Promise<T[]>;

export interface SqlAllOptions {
    /** 每页条数（1..64，默认 50；显式 LIMIT 避开默认 64 行截断）。 */
    pageSize?: number;
    /** 原语句无 ORDER BY 时的排序（默认 `id ASC`；仅接受简单列名/方向）。 */
    orderBy?: string;
}

export interface SqlChunkedOptions extends SqlAllOptions {
    /** 单条 IN 分片上限（1..64，默认 64；超过 64 一律钳制为 64）。 */
    chunkSize?: number;
}

function safeSqlOrderBy(raw: string | undefined): string {
    const value = String(raw ?? "").trim();
    return value && SAFE_SQL_ORDER_BY.test(value) ? value : "id ASC";
}

/**
 * 全量 SQL 读取：不带 LIMIT 的 SELECT 强制追加 `LIMIT 50 OFFSET n`（单页 ≤64）翻页，
 * 直至不满页/重复页；已带 LIMIT 的语句原样单次执行；查询异常原样抛给调用方（绝不吞错放行）。
 */
export async function sqlAll<T = Record<string, any>>(
    querySql: SqlQueryExecutor<T>,
    stmt: string,
    opts?: SqlAllOptions,
): Promise<T[]> {
    const base = String(stmt ?? "").trim().replace(/;+\s*$/, "");
    if (!base) return [];
    if (/\bLIMIT\s+\d+/i.test(base)) return querySql(base);
    const requested = Number(opts?.pageSize);
    const pageSize = Number.isFinite(requested) && requested > 0
        ? Math.max(1, Math.min(SQL_MAX_LIMIT, Math.floor(requested)))
        : DEFAULT_SQL_PAGE_SIZE;
    const hasOrder = /\bORDER\s+BY\b/i.test(base);
    const orderClause = hasOrder ? "" : ` ORDER BY ${safeSqlOrderBy(opts?.orderBy)}`;
    const out: T[] = [];
    let previousSignature = "";
    for (let page = 0; page < MAX_SQL_PAGES; page++) {
        const rows = await querySql(`${base}${orderClause} LIMIT ${pageSize} OFFSET ${page * pageSize}`);
        if (!Array.isArray(rows) || rows.length === 0) break;
        const signature = JSON.stringify(rows);
        if (signature === previousSignature) break;
        previousSignature = signature;
        out.push(...rows);
        // 执行器未遵守 LIMIT/OFFSET（旧 mock 返回全量）时直接收下，防止空转。
        if (rows.length > pageSize || rows.length < pageSize) break;
    }
    return out;
}

/**
 * 分片 SQL 读取：把参数按 ≤64 切片后逐片构造语句，经 sqlAll 强制显式 LIMIT 执行并合并结果。
 * 任何一片的查询异常都会原样抛出，避免静默截断或 fail-open。
 */
export async function sqlChunked<T = Record<string, any>>(
    querySql: SqlQueryExecutor<T>,
    items: readonly string[],
    buildStmt: (chunk: string[]) => string,
    opts?: SqlChunkedOptions,
): Promise<T[]> {
    const size = Math.max(1, Math.min(SQL_MAX_LIMIT, positiveInt(opts?.chunkSize, SQL_MAX_LIMIT)));
    const list = Array.isArray(items) ? items : [];
    const out: T[] = [];
    for (let start = 0; start < list.length; start += size) {
        const stmt = buildStmt(list.slice(start, start + size));
        if (stmt) out.push(...(await sqlAll<T>(querySql, stmt, opts)));
    }
    return out;
}

/**
 * 缓存「笔记本是否加密」的 gate。列表读取按需发生；失败时放行且不写坏缓存。
 * `ttlMs=0` 时缓存只在 `invalidate()` 前有效（闪卡语义），默认 30s（管家/人脉/拾遗）。
 */
export function createEncryptedNotebookGate(deps: EncryptedNotebookGateDeps): EncryptedNotebookGate {
    const ttlMs = typeof deps.ttlMs === "number" && Number.isFinite(deps.ttlMs)
        ? Math.max(0, deps.ttlMs)
        : DEFAULT_TTL_MS;
    const now = deps.now ?? (() => Date.now());
    let encrypted: Map<string, string> | null = null;
    let loadedAt = 0;
    let pending: Promise<Map<string, string>> | null = null;
    let generation = 0;

    const buildMap = (list: readonly NotebookAccessLike[]): Map<string, string> => {
        const map = new Map<string, string>();
        for (const notebook of list ?? []) {
            const id = String(notebook?.id ?? "").trim();
            if (!id || !isEncryptedNotebookBlocked(notebook)) continue;
            map.set(id, String(notebook?.name ?? "").trim() || id);
        }
        return map;
    };

    const fresh = (): Map<string, string> | null => {
        if (!encrypted) return null;
        if (ttlMs === 0) return encrypted;
        return now() - loadedAt <= ttlMs ? encrypted : null;
    };

    const load = async (): Promise<Map<string, string>> => {
        const cached = fresh();
        if (cached) return cached;
        if (pending) return pending;
        const gen = generation;
        const tracked = deps.listNotebooks()
            .then((list) => {
                const map = buildMap(list);
                if (gen === generation) {
                    encrypted = map;
                    loadedAt = now();
                }
                return map;
            })
            .catch(() => {
                // 读失败不缓存空结果，下一次入口仍会重试；本次放行交给内核兜底。
                return new Map<string, string>();
            })
            .finally(() => {
                if (pending === tracked) pending = null;
            });
        pending = tracked;
        return tracked;
    };

    const notifyInvalidate = () => {
        try {
            deps.onInvalidate?.();
        } catch {
            // 清理回调失败不影响主流程；下次 TTL/入口仍会重试。
        }
    };

    const gate: EncryptedNotebookGate = {
        invalidate() {
            generation++;
            encrypted = null;
            loadedAt = 0;
            pending = null;
            notifyInvalidate();
        },
        prime(notebooks) {
            generation++;
            encrypted = buildMap(notebooks ?? []);
            loadedAt = now();
            pending = null;
            notifyInvalidate();
        },
        handleNotebookLockChange(_kind?: string, _notebookID?: string) {
            // 加密本锁定/解锁会改变内核侧可访问性，不能等 TTL：立即失效笔记本与块归属缓存。
            gate.invalidate();
        },
        encryptedNotebookIDs() {
            return encrypted ? [...encrypted.keys()] : [];
        },
        isEncryptedNotebookID(notebookID) {
            const id = String(notebookID ?? "").trim();
            return Boolean(id && encrypted?.has(id));
        },
        encryptedNotebookName(notebookID) {
            const id = String(notebookID ?? "").trim();
            return (id && encrypted?.get(id)) || "";
        },
        async checkNotebook(notebookID) {
            return gate.checkNotebooks([notebookID]);
        },
        async checkNotebooks(notebookIDs) {
            const ids = normalizeIDs(notebookIDs);
            if (ids.length === 0) return emptyResult();
            return collect(await load(), ids);
        },
        async checkBlocks(blockIDs) {
            const ids = normalizeIDs(blockIDs);
            if (ids.length === 0) return emptyResult();
            const map = await load();
            // 3.8 / 无任何加密本：维持 fail-open 且零块归属 SQL。
            if (map.size === 0) return emptyResult();
            let blockMap: Map<string, string>;
            try {
                blockMap = await deps.blockNotebooks(ids);
            } catch {
                // 存在加密本时块归属查询失败无法确认安全：不得 fail-open 放行，按 unverified_block 拒绝等待重试。
                return {
                    ok: false,
                    notebookIDs: [],
                    names: [],
                    blockedBlockIDs: [],
                    unverifiedBlockIDs: ids,
                    reason: "unverified_block",
                };
            }
            const blockedBlockIDs: string[] = [];
            const unverifiedBlockIDs: string[] = [];
            const hitNotebooks: string[] = [];
            for (const blockID of ids) {
                const notebookID = String(blockMap?.get(blockID) ?? "").trim();
                if (!notebookID) {
                    // 新块尚未写入 blocks 索引 / 查不到归属：存在加密本时不得静默放行，fail-closed 等待重试。
                    unverifiedBlockIDs.push(blockID);
                    continue;
                }
                if (!map.has(notebookID)) continue;
                blockedBlockIDs.push(blockID);
                if (!hitNotebooks.includes(notebookID)) hitNotebooks.push(notebookID);
            }
            const blocked = collect(map, hitNotebooks, blockedBlockIDs);
            if (blockedBlockIDs.length > 0) {
                return {
                    ...blocked,
                    reason: "encrypted_notebook",
                    ...(unverifiedBlockIDs.length > 0 ? { unverifiedBlockIDs } : {}),
                };
            }
            if (unverifiedBlockIDs.length > 0) {
                return {
                    ok: false,
                    notebookIDs: [],
                    names: [],
                    blockedBlockIDs: [],
                    unverifiedBlockIDs,
                    reason: "unverified_block",
                };
            }
            return blocked;
        },
    };
    return gate;
}

/* ---------- 3.9 拒绝类别：带标签的块写入 ---------- */

/**
 * 是否含思源内联标签语法 `#标签#`（可含空格子级）。
 * 先剔除代码块与行内代码，避免把 `#!/bin/sh#` 之类误判为标签。
 */
export function containsSiyuanTag(markdown: string | null | undefined): boolean {
    const text = String(markdown ?? "");
    if (!text.includes("#")) return false;
    const withoutCode = text
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/`[^`\n]*`/g, " ");
    // 标签：前后不能紧跟字母数字/井号，内部至少一个非空白字符，闭区间不超过 64 字符
    return /(^|[^\w#])#[^\s#][^#\n]{0,62}#($|[^\w#])/.test(withoutCode);
}

/* ---------- 资源路径归属：`?box=` 与 `/<box>/assets/` 双形态 ---------- */

/** 资源路径 → 归属笔记本：`?box=` 或 `/<box>/assets/...`；无法判定返回空串。 */
export function notebookIDOfAssetPath(path: string | null | undefined): string {
    const raw = String(path ?? "").trim();
    if (!raw) return "";
    const boxed = /[?&]box=([^&#\s]+)/.exec(raw);
    if (boxed) {
        const id = boxed[1];
        if (!id) return "";
        try {
            return decodeURIComponent(id).trim();
        } catch {
            return id.trim();
        }
    }
    const match = /^\/(\d{14}-[0-9a-z]{7})\/assets\//.exec(raw);
    return match?.[1] ?? "";
}

/* ---------- 块 → 笔记本 SQL 查询（缓存上限 + 分片） ---------- */

/**
 * 构造块 → 笔记本查询器：只读 `SELECT id, box FROM blocks`，经 sqlChunked 按 ≤64 分片并显式 LIMIT；
 * 结果按 `cacheLimit` 上限与 `ttlMs`（默认 30s，0=仅手动清理）缓存；
 * 未查询到的块不写负缓存，下一次入口仍会重试（等待 blocks 索引补齐）；
 * 查询异常原样抛给调用方，由 gate 按 `unverified_block` 拒绝写入（fail-closed，不再静默放行）。
 */
export function createBlockNotebookLookup(
    querySql: (stmt: string) => Promise<Array<{ id?: string; box?: string }>>,
    opts?: { cacheLimit?: number; chunkSize?: number; ttlMs?: number; now?: () => number },
): BlockNotebookLookup {
    const cacheLimit = positiveInt(opts?.cacheLimit, DEFAULT_CACHE_LIMIT);
    const chunkSize = Math.min(SQL_MAX_LIMIT, positiveInt(opts?.chunkSize, DEFAULT_CHUNK_SIZE));
    const ttlMs = typeof opts?.ttlMs === "number" && Number.isFinite(opts.ttlMs)
        ? Math.max(0, opts.ttlMs)
        : DEFAULT_TTL_MS;
    const now = opts?.now ?? (() => Date.now());
    const cache = new Map<string, { box: string; at: number }>();
    const freshBox = (id: string): string => {
        const cached = cache.get(id);
        if (!cached) return "";
        if (ttlMs === 0) return cached.box;
        if (now() - cached.at <= ttlMs) return cached.box;
        cache.delete(id);
        return "";
    };

    const lookup: BlockNotebookLookup = {
        async lookup(blockIDs) {
            const out = new Map<string, string>();
            const missing: string[] = [];
            for (const raw of blockIDs ?? []) {
                const id = String(raw ?? "").trim();
                if (!id) continue;
                const cached = freshBox(id);
                if (cached) out.set(id, cached);
                else if (!missing.includes(id)) missing.push(id);
            }
            const rows = await sqlChunked(
                querySql,
                missing,
                (chunk) => `SELECT id, box FROM blocks WHERE id IN (${chunk.map((id) => `'${id.replace(/'/g, "''")}'`).join(",")}) LIMIT ${SQL_MAX_LIMIT}`,
                { chunkSize },
            );
            for (const row of rows) {
                const id = String(row?.id ?? "").trim();
                const box = String(row?.box ?? "").trim();
                if (!id || !box) continue;
                out.set(id, box);
                if (!cache.has(id) && cache.size >= cacheLimit) cache.clear();
                cache.set(id, { box, at: now() });
            }
            return out;
        },
        clear() {
            cache.clear();
        },
        invalidate() {
            cache.clear();
        },
    };
    return lookup;
}

/* ---------- 统一异常与文案 ---------- */

export class EncryptedNotebookError extends Error {
    readonly notebookName: string;
    readonly notebookIDs: string[];

    constructor(notebookName: string, message?: string, notebookIDs: readonly string[] = []) {
        const name = String(notebookName ?? "").trim();
        super(message ?? formatEncryptedNotebookBlocked(name));
        this.name = "EncryptedNotebookError";
        this.notebookName = name;
        this.notebookIDs = [...notebookIDs];
    }
}

export function isEncryptedNotebookError(error: unknown): error is EncryptedNotebookError {
    if (error instanceof EncryptedNotebookError) return true;
    if (typeof error !== "object" || error === null) return false;
    const record = error as {name?: unknown; notebookName?: unknown};
    return record.name === "EncryptedNotebookError" && typeof record.notebookName === "string";
}

const DEFAULT_BLOCKED_ZH = "「${name}」${extra}是加密笔记本，暂不支持${action}。请改用普通笔记本。";
const DEFAULT_BLOCKED_ZH_UNKNOWN = "内容位于加密笔记本，暂不支持${action}。请改用普通笔记本。";

/**
 * 用户提示：`notebookName` 为空时输出通用文案；`action` 描述本次被拒绝的动作，
 * `extraCount` 用于批量命中多个加密本时补充「另有 N 个」。
 * 各仓适配器可自行套 i18n 模板后再回退到本函数。
 */
export function formatEncryptedNotebookBlocked(
    notebookName: string,
    opts?: EncryptedNotebookBlockedFormatOptions,
): string {
    const name = String(notebookName ?? "").trim();
    const action = String(opts?.action ?? "").trim() || "标签、附件与 OCR 写入";
    const rawExtra = Number(opts?.extraCount);
    const extraCount = Number.isFinite(rawExtra) ? Math.max(0, Math.floor(rawExtra)) : 0;
    const extra = extraCount > 0 ? `（另有 ${extraCount} 个加密笔记本）` : "";
    if (!name) return DEFAULT_BLOCKED_ZH_UNKNOWN.replace("${action}", action);
    return DEFAULT_BLOCKED_ZH
        .replace("${name}", name)
        .replace("${extra}", extra)
        .replace("${action}", action);
}

/* ---------- OPT-00：写入口统一守卫（fail-closed on encrypted, fail-open on IO） ---------- */

/**
 * 写入口统一准入：命中加密本就抛出可识别的 `EncryptedNotebookError`，普通本 / 3.8 无字段直接放行。
 * 各仓写入口只需在真正落库前 `await assertNotebookWriteAllowed(gate, notebookID, "动作")`。
 */
export async function assertNotebookWriteAllowed(
    gate: Pick<EncryptedNotebookGate, "checkNotebook">,
    notebookID: string | null | undefined,
    action: string,
): Promise<void> {
    const id = String(notebookID ?? "").trim();
    if (!id || !gate || typeof gate.checkNotebook !== "function") return;
    const res = await gate.checkNotebook(id);
    if (res.ok) return;
    const name = res.names[0] || "";
    throw new EncryptedNotebookError(name, formatEncryptedNotebookBlocked(name, { action, extraCount: Math.max(0, res.names.length - 1) }), res.notebookIDs);
}

/**
 * 批量块写入口：命中加密本内的块即拒绝（用于批量制卡 / 批量标签 / 批量 OCR）。
 * 调用方必须在真正写库前 await；普通块 / 3.8 无字段直接放行。
 */
export async function assertBlocksWriteAllowed(
    gate: Pick<EncryptedNotebookGate, "checkBlocks">,
    blockIDs: readonly string[],
    action: string,
): Promise<void> {
    const ids = normalizeIDs(blockIDs);
    if (ids.length === 0 || !gate || typeof gate.checkBlocks !== "function") return;
    const res = await gate.checkBlocks(ids);
    if (res.ok) return;
    const name = res.names[0] || "";
    if (!name && res.reason === "unverified_block" && (res.unverifiedBlockIDs?.length ?? 0) > 0) {
        throw new EncryptedNotebookError(
            "",
            `内容所在块尚未完成索引，无法确认是否位于加密笔记本，暂不支持${String(action ?? "").trim() || "写入"}。请稍后重试或改用普通笔记本。`,
            res.notebookIDs,
        );
    }
    throw new EncryptedNotebookError(name, formatEncryptedNotebookBlocked(name, { action, extraCount: Math.max(0, res.names.length - 1) }), res.notebookIDs);
}

/**
 * lock/unlock 主动失效统一入口：调用 gate.handleNotebookLockChange 并清理可选块归属 lookup。
 * 插件收到加密本锁定/解锁事件（或切换工作空间/lock 状态变化）时可直接调用，无需等 TTL。
 */
export function invalidateEncryptedNotebookCaches(
    gate: Pick<EncryptedNotebookGate, "handleNotebookLockChange"> | null | undefined,
    lookup?: Pick<BlockNotebookLookup, "clear"> | Pick<BlockNotebookLookup, "invalidate"> | null,
): void {
    try {
        gate?.handleNotebookLockChange?.();
    } catch {
        // 忽略 gate 失效异常，仍尝试清理 lookup。
    }
    try {
        if (lookup && typeof (lookup as { clear?: () => void }).clear === "function") {
            (lookup as { clear: () => void }).clear();
        } else if (lookup && typeof (lookup as { invalidate?: () => void }).invalidate === "function") {
            (lookup as { invalidate: () => void }).invalidate();
        }
    } catch {
        // 忽略清理异常。
    }
}

/* ---------- EN-04：配置期选库标灰 + 表单前全局横幅 ---------- */

export interface NotebookOptionInput {
    id?: unknown;
    name?: unknown;
    encrypted?: unknown;
    unlocked?: unknown;
    state?: unknown;
    [key: string]: unknown;
}

export interface AnnotatedNotebookOption extends NotebookOptionInput {
    value: string;
    label: string;
    /** 下拉框直接绑 `disabled`：加密本一律不可选，不等用户填完表单再报错。 */
    disabled: boolean;
    /** 中文原因，接在下拉项后面（`title` / 徽标）。 */
    disabledReason: string;
    encrypted: boolean;
}

export interface AnnotateNotebookOptionsOptions {
    /** 被拒绝的动作描述，例如「打卡写入」「附件上传」。 */
    action?: string;
    /** 自定义禁用原因；默认走 `formatEncryptedNotebookBlocked` 文案。 */
    reason?: string;
}

/**
 * EN-04：把 `lsNotebooks` 结果转成「可直接绑进 `<select>` 的选项」。
 * 加密本（含已解锁 `unlocked:true` / `state` 四态）统一 `disabled: true` 并给出中文原因，
 * 不改变原对象其他字段，调用方只多读 `disabled` / `disabledReason`。
 */
export function annotateNotebookOptions<T extends NotebookOptionInput>(
    notebooks: readonly T[] | null | undefined,
    opts?: AnnotateNotebookOptionsOptions,
): AnnotatedNotebookOption[] {
    const list = Array.isArray(notebooks) ? notebooks : [];
    return list.map((notebook) => {
        const id = String(notebook?.id ?? "").trim();
        const name = String(notebook?.name ?? "").trim() || id;
        const encrypted = isEncryptedNotebookBlocked(notebook as NotebookAccessLike);
        const reason = encrypted
            ? (String(opts?.reason ?? "").trim() || formatEncryptedNotebookBlocked(name, { action: opts?.action }))
            : "";
        return {
            ...(notebook as T),
            value: id,
            label: name,
            disabled: encrypted,
            disabledReason: reason,
            encrypted,
        };
    });
}

export interface WorkspaceWriteBannerInput {
    /** 当前工作区只读（发布态 / 订阅只读 / 内核只读）。 */
    readOnly?: boolean;
    /** 文档处于发布态（`.protyle-attr` 里 custom-riff-decks 之外只读）。 */
    published?: boolean;
    /** 3.8 内核降级：加密本相关接口不可用。 */
    degraded38?: boolean;
    /** 命中的加密本名称（可空）。 */
    notebookName?: string;
    /** 被限制的动作描述。 */
    action?: string;
}

export interface WorkspaceWriteBanner {
    show: boolean;
    level: "info" | "warning";
    /** 中文横幅文案，直接渲染在表单上方。 */
    text: string;
    reasons: Array<"read_only" | "published" | "degraded_3_8" | "encrypted">;
}

/**
 * EN-04：写入前全局横幅。四种情况任一命中就返回 `{show:true}`；
 * 都没有命中返回 `{show:false}`（调用方按 `show` 决定是否插入横幅，不猜文案）。
 */
export function getWorkspaceWriteBanner(input?: WorkspaceWriteBannerInput): WorkspaceWriteBanner {
    const reasons: WorkspaceWriteBanner["reasons"] = [];
    if (input?.readOnly === true) reasons.push("read_only");
    if (input?.published === true) reasons.push("published");
    if (input?.degraded38 === true) reasons.push("degraded_3_8");
    const name = String(input?.notebookName ?? "").trim();
    if (name) reasons.push("encrypted");
    if (reasons.length === 0) {
        return { show: false, level: "info", text: "", reasons };
    }
    const action = String(input?.action ?? "").trim() || "写入";
    const parts: string[] = [];
    if (reasons.includes("encrypted")) parts.push(formatEncryptedNotebookBlocked(name, { action }));
    if (reasons.includes("read_only")) parts.push("当前工作区为只读，保存会被内核拒绝");
    if (reasons.includes("published")) parts.push("当前文档处于发布态，正文不可改写");
    if (reasons.includes("degraded_3_8")) parts.push("思源 3.8 降级模式：加密本相关接口不可用，已按普通只读处理");
    const level: WorkspaceWriteBanner["level"] = reasons.includes("encrypted") || reasons.includes("read_only") ? "warning" : "info";
    return { show: true, level, text: `${parts.join("；")}。可改为只读浏览或换普通笔记本。`, reasons };
}

/* ---------- GH6：3.8 宿主能力受限提示（与各仓薄适配器同口径） ---------- */

/**
 * 仅读取宿主版本，不发起任何内核调用；3.8.x 返回 true，3.9+/3.80/4.x/空值返回 false。
 * 各仓旧的 `isKernel38Host()` 薄适配器统一归位到本共享模块。
 */
export function isKernel38Host(): boolean {
    const version = (globalThis as unknown as { siyuan?: { config?: { system?: { kernelVersion?: unknown } } } })
        .siyuan?.config?.system?.kernelVersion;
    return typeof version === "string" && /^3\.8(?:\.|$)/.test(version.trim());
}

/**
 * 工作区写入横幅 + 3.8 降级提示。
 * `degradedText` 由调用方从 i18n 取；只在「降级」是唯一原因时替换共享实现的中文兜底文案，
 * 其余原因（加密本 / 只读 / 发布态）原样返回，3.9 及以上不显示。
 */
export function kernel38WriteBanner(
    input: Omit<WorkspaceWriteBannerInput, "degraded38">,
    degradedText: string,
): WorkspaceWriteBanner {
    const banner = getWorkspaceWriteBanner({ ...input, degraded38: isKernel38Host() });
    return banner.reasons.length === 1 && banner.reasons[0] === "degraded_3_8"
        ? { ...banner, text: degradedText }
        : banner;
}
