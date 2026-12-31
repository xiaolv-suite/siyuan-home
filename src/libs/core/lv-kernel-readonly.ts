// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-kernel-readonly.ts by sync-kit --emit-lock.
/**
 * 公共只读内核 / MCP 传输层（T-W2-17）
 *
 * 统一沉淀 5 仓内核只读 MCP 传输实现：checkin (`readStorage` / `storageJson` / `notebookAccess`)、
 * contacts (`storageJson` / `notebooks` / `renderAttributeView` / `attributeViewKeys`)、
 * glean (`childBlocks`) 与 home (`renderAttributeViewRaw` 单次透传探针)。供 `sync-kit`
 * 投射到各仓 `src/libs/core/lv-kernel-readonly.ts`（checkin 为 `src/render/core/lv-kernel-readonly.ts`），
 * 由仓内薄适配器复用（只投影、不复制实现）。
 *
 * 用途：仅作为插件 `kernel.js` 的只读传输层，与 `lv-kernel-mcp.ts` 成对打包进插件内核入口
 * （`kernel.js` = 仓内 `kernel.ts` 业务 + `lv-kernel-mcp.ts` + 本文件）；主包 UI 不直接依赖。
 * 本模块只提供只读能力（storage 读取 / SELECT 查询 / 笔记本投影 / 属性视图读取），
 * 不包含任何写入动作；写能力默认关闭且由 `lv-kernel-mcp.ts`（MCP 写开关）单独守卫。
 *
 * 约束：零 DOM / Node 内置 / Svelte / siyuan 运行时导入；只读 SELECT、单条无注释、不写任何数据。
 * 兼容 goja 内核（仅 ES2015 语法与 Map/Set/Promise/JSON）。
 */

export interface KernelReadonlyStorageObjectLike {
    text(): Promise<string>;
}

export interface KernelReadonlyStorageLike {
    get(relativePath: string): Promise<KernelReadonlyStorageObjectLike>;
}

export interface KernelReadonlyFetchInit {
    method: string;
    headers: Record<string, string>;
    body: string;
}

export interface KernelReadonlyFetchResponseLike {
    ok: boolean;
    status: number;
    text(): Promise<string>;
}

export interface KernelReadonlyApiLike {
    storage: KernelReadonlyStorageLike;
    client: {
        fetch(path: string, init: KernelReadonlyFetchInit): Promise<KernelReadonlyFetchResponseLike>;
    };
}

export interface KernelReadonlyNotebook {
    id: string;
    name: string;
    closed: boolean;
    encrypted: boolean;
    unlocked: boolean;
    state: string;
}

export interface KernelReadonlyAvColumn {
    id: string;
    name: string;
    type: string;
}

export interface KernelReadonlyAvCell {
    value: Record<string, unknown>;
}

export interface KernelReadonlyAvRow {
    id: string;
    cells: KernelReadonlyAvCell[];
}

export interface KernelReadonlyAttributeView {
    columns: KernelReadonlyAvColumn[];
    rows: KernelReadonlyAvRow[];
}

export interface KernelReadonlyAttributeKey {
    id: string;
    name: string;
    type: string;
}

export type KernelReadonlyStorageState =
    | { status: "ok"; text: string }
    | { status: "missing" }
    | { status: "error"; message: string };

export interface KernelReadonlyTransport {
    /** 读插件数据目录下的相对路径；区分缺失与真实读取错误（fail-closed）。 */
    readStorage(relativePath: string): Promise<KernelReadonlyStorageState>;
    /** 读 JSON：缺失返回 null，其余错误抛错。 */
    storageJson(relativePath: string): Promise<unknown | null>;
    /** 只允许只读 SELECT 的 SQL 行查询。 */
    sqlRows(statement: string): Promise<Record<string, unknown>[]>;
    /** `lsNotebooks` 投影（checkin 兼容命名）。 */
    notebookAccess(): Promise<Map<string, KernelReadonlyNotebook>>;
    /** `lsNotebooks` 投影（contacts 兼容命名，与 notebookAccess 等价）。 */
    notebooks(): Promise<Map<string, KernelReadonlyNotebook>>;
    /** 读取文档/块的直接子块（glean 摘录兼容；只读 `getChildBlocks`）。 */
    childBlocks(id: string): Promise<Record<string, unknown>[]>;
    /** 属性视图键定义（只读）。 */
    attributeViewKeys(avId: string): Promise<KernelReadonlyAttributeKey[]>;
    /** 属性视图分页读取与校验（只读）。 */
    renderAttributeView(avId: string, dbBlockId: string): Promise<KernelReadonlyAttributeView>;
    /**
     * 属性视图原始单次渲染（home 只读探针兼容）：透传 payload 至
     * `/api/av/renderAttributeView`，不自动分页，返回 `data` 原样。
     */
    renderAttributeViewRaw(payload: Record<string, unknown>): Promise<unknown>;
}

const MAX_AV_PAGE_SIZE = 500;
const MAX_AV_PAGES = 200;
const STORAGE_PATH_ERROR = "存储路径必须是插件数据目录内的相对路径";

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asText(value: unknown, fallback = ""): string {
    return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown): number | null {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() && Number.isFinite(Number(value))) return Number(value);
    return null;
}

function shortText(value: unknown, max = 160): string {
    const text = String(value ?? "").replace(/\s+/g, " ").trim();
    return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function errorText(error: unknown): string {
    if (error instanceof Error) return error.message || error.name;
    return String(error ?? "");
}

function isMissingStorageError(message: string): boolean {
    return /ENOENT|no such file|not found|does not exist|cannot find|not exist|404|文件不存在|不存在/i.test(String(message || ""));
}

function assertRelativeStoragePath(relativePath: string): string {
    const value = String(relativePath ?? "").trim();
    if (!value || value.startsWith("/") || value.includes("..") || value.includes("\\")) {
        throw new Error(STORAGE_PATH_ERROR);
    }
    return value;
}

/** 轻量只读内核传输实现：不缓存、不写入，每次调用都读取实时状态。 */
export function createKernelReadonlyTransport(api: KernelReadonlyApiLike): KernelReadonlyTransport {
    async function post(route: string, body: Record<string, unknown>): Promise<unknown> {
        let response: KernelReadonlyFetchResponseLike;
        try {
            response = await api.client.fetch(route, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(body),
            });
        } catch (error) {
            throw new Error(`${route} 请求失败：${shortText(errorText(error), 160)}`);
        }
        let text = "";
        try {
            text = await response.text();
        } catch (error) {
            throw new Error(`${route} 响应读取失败：${shortText(errorText(error), 120)}`);
        }
        if (!response.ok) {
            throw new Error(`${route} 请求失败（HTTP ${String(response.status)}）`);
        }
        let payload: unknown;
        try {
            payload = text ? JSON.parse(text) : null;
        } catch {
            throw new Error(`${route} 返回非 JSON 响应`);
        }
        if (!isRecord(payload)) throw new Error(`${route} 返回非对象响应`);
        const code = asNumber(payload.code);
        if (code !== 0) {
            const message = shortText(payload.msg ?? payload.message ?? "未知错误", 160);
            throw new Error(`${route} 返回错误（code=${code === null ? "?" : String(code)}）：${message}`);
        }
        return payload.data;
    }

    async function readStorage(relativePath: string): Promise<KernelReadonlyStorageState> {
        let pathValue: string;
        try {
            pathValue = assertRelativeStoragePath(relativePath);
        } catch (error) {
            return { status: "error", message: errorText(error) };
        }
        try {
            const obj = await api.storage.get(pathValue);
            if (!obj || typeof obj.text !== "function") return { status: "missing" };
            const text = await obj.text();
            return { status: "ok", text: typeof text === "string" ? text : String(text ?? "") };
        } catch (error) {
            const message = errorText(error);
            if (isMissingStorageError(message)) return { status: "missing" };
            return { status: "error", message: shortText(message, 160) };
        }
    }

    async function storageJson(relativePath: string): Promise<unknown | null> {
        const pathValue = assertRelativeStoragePath(relativePath);
        const result = await readStorage(pathValue);
        if (result.status === "missing") return null;
        if (result.status === "error") {
            throw new Error(`存储读取失败 ${shortText(pathValue, 120)}：${shortText(result.message, 120)}`);
        }
        if (!result.text || !result.text.trim()) return null;
        try {
            return JSON.parse(result.text);
        } catch {
            throw new Error(`存储文件不是合法 JSON：${pathValue}`);
        }
    }

    async function sqlRows(statement: string): Promise<Record<string, unknown>[]> {
        const stmt = String(statement ?? "").trim();
        if (!/^SELECT\b/i.test(stmt)) {
            throw new Error("只读内核传输仅允许只读查询：只允许只读 SELECT 语句");
        }
        if (stmt.includes(";")) {
            throw new Error("只读内核传输仅允许单条查询：只允许单条 SELECT 查询");
        }
        if (stmt.includes("--") || stmt.includes("/*") || stmt.includes("*/") || stmt.includes("\0")) {
            throw new Error("只读内核传输仅允许不含注释或空字节的单条 SELECT 查询");
        }
        const data = await post("/api/query/sql", { stmt });
        if (!Array.isArray(data)) throw new Error("/api/query/sql 返回异常形状（非数组）");
        const rows: Record<string, unknown>[] = [];
        for (const item of data) {
            if (isRecord(item)) rows.push(item);
        }
        return rows;
    }

    async function notebookAccess(): Promise<Map<string, KernelReadonlyNotebook>> {
        const data = await post("/api/notebook/lsNotebooks", {});
        const list = Array.isArray(data)
            ? data
            : isRecord(data) && Array.isArray(data.notebooks)
                ? data.notebooks
                : [];
        const out = new Map<string, KernelReadonlyNotebook>();
        for (const item of list) {
            if (!isRecord(item)) continue;
            const id = asText(item.id).trim();
            if (!id) continue;
            out.set(id, {
                id,
                name: asText(item.name),
                closed: item.closed === true,
                encrypted: item.encrypted === true,
                unlocked: item.unlocked === true,
                state: asText(item.state),
            });
        }
        return out;
    }

    async function childBlocks(id: string): Promise<Record<string, unknown>[]> {
        const blockId = String(id ?? "").trim();
        if (!blockId) throw new Error("块标识不能为空");
        const data = await post("/api/block/getChildBlocks", { id: blockId });
        if (!Array.isArray(data)) return [];
        const rows: Record<string, unknown>[] = [];
        for (const item of data) {
            if (isRecord(item)) rows.push(item);
        }
        return rows;
    }

    async function attributeViewKeys(avId: string): Promise<KernelReadonlyAttributeKey[]> {
        const id = String(avId ?? "").trim();
        if (!id) throw new Error("avId 不能为空");
        const data = await post("/api/av/getAttributeView", { id });
        if (!isRecord(data) || !isRecord(data.av) || !Array.isArray(data.av.keyValues)) {
            throw new Error("/api/av/getAttributeView 返回异常形状");
        }
        const keys: KernelReadonlyAttributeKey[] = [];
        for (const entry of data.av.keyValues) {
            if (!isRecord(entry) || !isRecord(entry.key)) continue;
            const key = entry.key;
            if (typeof key.id !== "string" || typeof key.name !== "string" || typeof key.type !== "string") continue;
            keys.push({ id: key.id, name: key.name, type: key.type });
        }
        return keys;
    }

    async function renderAttributeView(avId: string, dbBlockId: string): Promise<KernelReadonlyAttributeView> {
        const id = String(avId ?? "").trim();
        const blockId = String(dbBlockId ?? "").trim();
        if (!id || !blockId) throw new Error("属性视图标识不能为空");
        const mergedRows = new Map<string, KernelReadonlyAvRow>();
        let columns: KernelReadonlyAvColumn[] = [];
        let declaredRowCount: number | undefined;
        let completed = false;
        for (let page = 1; page <= MAX_AV_PAGES; page++) {
            const data = await post("/api/av/renderAttributeView", {
                id,
                blockID: blockId,
                query: "",
                page,
                pageSize: MAX_AV_PAGE_SIZE,
                createIfNotExist: false,
            });
            if (!isRecord(data) || !isRecord(data.view)) {
                throw new Error("/api/av/renderAttributeView 返回异常形状");
            }
            const view = data.view;
            if (!Array.isArray(view.columns) || !Array.isArray(view.rows)) {
                throw new Error("/api/av/renderAttributeView 返回异常形状（columns/rows 非数组）");
            }
            if (page === 1) {
                for (const column of view.columns) {
                    if (!isRecord(column) || typeof column.id !== "string" || typeof column.name !== "string" || typeof column.type !== "string") {
                        throw new Error("/api/av/renderAttributeView 列定义异常");
                    }
                    columns.push({ id: column.id, name: column.name, type: column.type });
                }
                if (typeof view.rowCount === "number" && Number.isFinite(view.rowCount) && view.rowCount >= 0) {
                    declaredRowCount = Math.floor(view.rowCount);
                }
            }
            const pageRows: KernelReadonlyAvRow[] = [];
            for (const rawRow of view.rows) {
                if (!isRecord(rawRow) || typeof rawRow.id !== "string" || !Array.isArray(rawRow.cells)) {
                    throw new Error("/api/av/renderAttributeView 行定义异常");
                }
                const cells: KernelReadonlyAvCell[] = [];
                for (const rawCell of rawRow.cells) {
                    if (!isRecord(rawCell) || !isRecord(rawCell.value)) continue;
                    cells.push({ value: rawCell.value });
                }
                pageRows.push({ id: rawRow.id, cells });
            }
            const before = mergedRows.size;
            for (const row of pageRows) {
                if (!mergedRows.has(row.id)) mergedRows.set(row.id, row);
            }
            if (pageRows.length === 0) {
                if (declaredRowCount !== undefined && mergedRows.size < declaredRowCount) {
                    throw new Error(`属性视图分页读取不完整（已读取 ${mergedRows.size}/${declaredRowCount} 行）`);
                }
                completed = true;
                break;
            }
            if (mergedRows.size === before) {
                if (declaredRowCount === undefined) {
                    completed = true;
                    break;
                }
                throw new Error(`属性视图分页读取未前进（第 ${page} 页未返回新行）`);
            }
            if (declaredRowCount !== undefined && mergedRows.size > declaredRowCount) {
                throw new Error(`属性视图分页读取超过声明总数（已读取 ${mergedRows.size}/${declaredRowCount} 行）`);
            }
            if (declaredRowCount !== undefined && mergedRows.size >= declaredRowCount) {
                completed = true;
                break;
            }
            if (declaredRowCount === undefined && pageRows.length < MAX_AV_PAGE_SIZE) {
                completed = true;
                break;
            }
        }
        if (!completed) {
            throw new Error("属性视图分页读取超过安全页数或仍有满页未收齐");
        }
        return { columns, rows: Array.from(mergedRows.values()) };
    }

    async function renderAttributeViewRaw(payload: Record<string, unknown>): Promise<unknown> {
        if (!isRecord(payload)) throw new Error("AV 只读渲染缺少 id");
        const body = payload;
        const id = asText(body.id).trim();
        if (!id) throw new Error("AV 只读渲染缺少 id");
        const pageSizeRaw = body.pageSize;
        if (pageSizeRaw !== undefined) {
            const pageSize = asNumber(pageSizeRaw);
            if (pageSize === null || !Number.isInteger(pageSize) || pageSize < 1) {
                throw new Error("AV 只读渲染 pageSize 必须为正整数（不得使用 -1）");
            }
        }
        return post("/api/av/renderAttributeView", body);
    }

    return {
        readStorage,
        storageJson,
        sqlRows,
        notebookAccess,
        notebooks: notebookAccess,
        childBlocks,
        attributeViewKeys,
        renderAttributeView,
        renderAttributeViewRaw,
    };
}

export default createKernelReadonlyTransport;
