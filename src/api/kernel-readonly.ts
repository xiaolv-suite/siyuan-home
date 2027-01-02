// 薄适配：只读内核传输实现归位共享 kit `core/lv-kernel-readonly.ts`（T-W2-17）。
// 管家只读探针沿用单次透传语义：renderAttributeView(payload) → kit renderAttributeViewRaw。
// 3.9.2 新能力 getAttributeViewCollectionScopes 先在本适配层做参数校验与同构 POST（不改共享 kit）。
import {
    createKernelReadonlyTransport as createSharedKernelReadonlyTransport,
    type KernelReadonlyApiLike,
    type KernelReadonlyFetchResponseLike,
    type KernelReadonlyNotebook,
    type KernelReadonlyStorageObjectLike,
    type KernelReadonlyStorageState,
    type KernelReadonlyTransport as SharedKernelReadonlyTransport,
} from "../libs/core/lv-kernel-readonly";

export type {
    KernelReadonlyApiLike,
    KernelReadonlyNotebook,
    KernelReadonlyStorageObjectLike,
    KernelReadonlyStorageState,
};

/** 兼容旧名：传输只依赖 ok / status / text。 */
export type KernelReadonlyResponseLike = KernelReadonlyFetchResponseLike;

export interface KernelReadonlyTransport
    extends Pick<SharedKernelReadonlyTransport, "readStorage" | "sqlRows" | "notebookAccess"> {
    renderAttributeView(payload: Record<string, unknown>): Promise<unknown>;
    /** T-P2-13：数据库块收集范围只读查询（不传 encryptedNotebook 时仅普通笔记本边界）。 */
    getAttributeViewCollectionScopes(encryptedNotebook?: string): Promise<unknown>;
}

function asText(value: unknown, fallback = ""): string {
    return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown): number | null {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() && Number.isFinite(Number(value))) return Number(value);
    return null;
}

function errorText(error: unknown): string {
    if (error instanceof Error) return error.message || error.name;
    return String(error ?? "");
}

function shortText(value: unknown, max = 160): string {
    const text = String(value ?? "").replace(/\s+/g, " ").trim();
    return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

async function postKernelReadonly(
    api: KernelReadonlyApiLike,
    route: `/api/${string}`,
    body: Record<string, unknown>,
): Promise<unknown> {
    let response: KernelReadonlyFetchResponseLike;
    try {
        response = await api.client.fetch(route, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
    } catch (error) {
        throw new Error(`${route} 请求失败：${shortText(errorText(error))}`);
    }
    let text = "";
    try {
        text = await response.text();
    } catch (error) {
        throw new Error(`${route} 响应读取失败：${shortText(errorText(error))}`);
    }
    if (!response.ok) throw new Error(`${route} 请求失败（HTTP ${String(response.status)}）`);
    let parsed: unknown;
    try {
        parsed = text ? JSON.parse(text) : null;
    } catch {
        throw new Error(`${route} 返回非 JSON 响应`);
    }
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
        throw new Error(`${route} 返回非对象响应`);
    }
    const record = parsed as Record<string, unknown>;
    const code = asNumber(record.code);
    if (code !== 0) {
        const msg = shortText(record.msg ?? record.message ?? "未知错误");
        throw new Error(`${route} 返回错误（code=${code === null ? "?" : String(code)}）：${msg}`);
    }
    return record.data;
}

export function createKernelReadonlyTransport(api: KernelReadonlyApiLike): KernelReadonlyTransport {
    const transport = createSharedKernelReadonlyTransport(api);
    return {
        readStorage: transport.readStorage,
        sqlRows: transport.sqlRows,
        notebookAccess: transport.notebookAccess,
        renderAttributeView: (payload) => transport.renderAttributeViewRaw(payload),
        getAttributeViewCollectionScopes: async (encryptedNotebook?: string) => {
            const payload: Record<string, unknown> = {};
            if (encryptedNotebook !== undefined && encryptedNotebook !== null && encryptedNotebook !== "") {
                const id = asText(encryptedNotebook).trim();
                if (!/^[A-Za-z0-9_-]{10,64}$/.test(id)) {
                    throw new Error("收集范围查询 encryptedNotebook 非法");
                }
                payload.encryptedNotebook = id;
            }
            return await postKernelReadonly(api, "/api/av/getAttributeViewCollectionScopes", payload);
        },
    };
}
