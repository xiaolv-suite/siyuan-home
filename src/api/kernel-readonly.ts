/**
 * 内核只读 MCP 传输层：仅由 src/kernel.ts 在 goja 内核插件里使用。
 * 所有 /api/* 请求集中在此文件；不 import DOM / Node 内置模块 / Svelte / 浏览器 client。
 */
export interface KernelReadonlyStorageObjectLike {
    text(): Promise<string>;
}

export interface KernelReadonlyResponseLike {
    ok: boolean;
    status: number;
    text(): Promise<string>;
}

export interface KernelReadonlyApiLike {
    storage: {
        get(relPath: string): Promise<KernelReadonlyStorageObjectLike>;
    };
    client: {
        fetch(
            endpoint: `/api/${string}`,
            init: { method: "POST"; headers: Record<string, string>; body: string },
        ): Promise<KernelReadonlyResponseLike>;
    };
}

export interface KernelReadonlyNotebook {
    id: string;
    closed?: boolean;
    encrypted?: boolean;
    unlocked?: boolean;
    state?: string;
}

export type KernelReadonlyStorageState =
    | { status: "ok"; text: string }
    | { status: "missing" }
    | { status: "error"; message: string };

export interface KernelReadonlyTransport {
    /** 读插件数据目录下的相对路径；区分缺失与真实读取错误。 */
    readStorage(relPath: string): Promise<KernelReadonlyStorageState>;
    /** 只允许只读 SELECT 的 SQL 行查询。 */
    sqlRows(statement: string): Promise<Record<string, unknown>[]>;
    /** lsNotebooks 投影：供调用方按 closed/encrypted/unlocked/state 做 fail-closed 判定。 */
    notebookAccess(): Promise<Map<string, KernelReadonlyNotebook>>;
    /** AV 只读渲染（仅分页 pageSize>=1；绝不使用 pageSize=-1）。 */
    renderAttributeView(payload: Record<string, unknown>): Promise<unknown>;
}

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

function errText(error: unknown): string {
    if (error instanceof Error) return error.message || error.name;
    return String(error);
}

function stripTrailingHighSurrogate(text: string): string {
    return text.replace(/[\uD800-\uDBFF]$/, "");
}

function shortText(value: string, max = 160): string {
    const text = String(value ?? "").replace(/\s+/g, " ").trim();
    if (text.length <= max) return stripTrailingHighSurrogate(text);
    return `${stripTrailingHighSurrogate(text.slice(0, Math.max(0, max - 1)))}…`;
}

function isMissingStorageError(message: string): boolean {
    return /no such file|not exist|not found|missing|ENOENT|404|does not exist|cannot find|不存在/i.test(String(message || ""));
}

export function createKernelReadonlyTransport(api: KernelReadonlyApiLike): KernelReadonlyTransport {
    async function readStorage(relPath: string): Promise<KernelReadonlyStorageState> {
        try {
            const obj = await api.storage.get(relPath);
            if (!obj || typeof obj.text !== "function") return { status: "missing" };
            const text = await obj.text();
            return { status: "ok", text: typeof text === "string" ? text : String(text ?? "") };
        } catch (error: unknown) {
            const message = errText(error);
            if (isMissingStorageError(message)) return { status: "missing" };
            return { status: "error", message: shortText(message, 160) };
        }
    }

    async function kernelPost(endpoint: `/api/${string}`, payload: Record<string, unknown>): Promise<unknown> {
        const res = await api.client.fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });
        const rawText = await res.text();
        let parsed: unknown;
        try {
            parsed = rawText ? JSON.parse(rawText) : null;
        } catch {
            throw new Error(`内核接口 ${endpoint} 返回非 JSON（HTTP ${res.status}）`);
        }
        if (!res.ok) throw new Error(`内核接口 ${endpoint} HTTP ${res.status}`);
        if (!isRecord(parsed)) throw new Error(`内核接口 ${endpoint} 响应格式异常`);
        const code = asNumber(parsed.code);
        if (code !== 0) {
            const msg = asText(parsed.msg, "未知错误");
            throw new Error(`内核接口 ${endpoint} 失败 code=${code ?? "?"}：${shortText(msg)}`);
        }
        return parsed.data;
    }

    async function sqlRows(statement: string): Promise<Record<string, unknown>[]> {
        const stmt = String(statement ?? "").trim();
        if (!/^SELECT\b/i.test(stmt)) throw new Error("只读内核传输仅允许 SELECT 查询");
        if (/[;\u0000]|--|\/\*|\*\//.test(stmt)) throw new Error("只读内核传输拒绝多语句/注释/SQL 分隔符");
        const data = await kernelPost("/api/query/sql", { stmt });
        if (!Array.isArray(data)) return [];
        return data.filter(isRecord);
    }

    async function notebookAccess(): Promise<Map<string, KernelReadonlyNotebook>> {
        const data = await kernelPost("/api/notebook/lsNotebooks", {});
        const out = new Map<string, KernelReadonlyNotebook>();
        const list = Array.isArray(data)
            ? data
            : isRecord(data) && Array.isArray(data.notebooks)
              ? data.notebooks
              : [];
        for (const item of list) {
            if (!isRecord(item)) continue;
            const id = asText(item.id).trim();
            if (!id) continue;
            out.set(id, {
                id,
                closed: item.closed === true,
                encrypted: item.encrypted === true,
                unlocked: item.unlocked === true,
                state: asText(item.state),
            });
        }
        return out;
    }

    async function renderAttributeView(payload: Record<string, unknown>): Promise<unknown> {
        const avId = asText(payload.id).trim();
        if (!avId) throw new Error("AV 只读请求缺少 id");
        const pageSizeRaw = payload.pageSize;
        if (pageSizeRaw !== undefined) {
            const pageSize = asNumber(pageSizeRaw);
            if (pageSize === null || !Number.isInteger(pageSize) || pageSize < 1) {
                throw new Error("AV 只读请求 pageSize 必须为正整数（严禁 -1）");
            }
        }
        return await kernelPost("/api/av/renderAttributeView", payload);
    }

    return { readStorage, sqlRows, notebookAccess, renderAttributeView };
}
