// 薄适配：只读内核传输实现归位共享 kit `core/lv-kernel-readonly.ts`（T-W2-17）。
// 管家只读探针沿用单次透传语义：renderAttributeView(payload) → kit renderAttributeViewRaw。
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
}

export function createKernelReadonlyTransport(api: KernelReadonlyApiLike): KernelReadonlyTransport {
    const transport = createSharedKernelReadonlyTransport(api);
    return {
        readStorage: transport.readStorage,
        sqlRows: transport.sqlRows,
        notebookAccess: transport.notebookAccess,
        renderAttributeView: (payload) => transport.renderAttributeViewRaw(payload),
    };
}
