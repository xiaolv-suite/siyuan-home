/**
 * 加密笔记本准入（SiYuan 3.9 适配）· 管家薄适配器
 *
 * 唯一事实源已收敛到 `src/libs/lv-encrypted-notebook.ts`（doc#139 v2 契约 A）：
 * 判定、gate 缓存、标签检测、资源路径归属、统一异常全部委托共享实现；
 * 本文件只保留管家自己的默认 gate 绑定（由 siyuan.ts 注入内核 IO）与写入口卫兵。
 *
 * 契约：
 * - 只拦「已确认属于加密笔记本」的写入口；取不到清单或块归属时放行给内核兜底，
 *   并且不缓存坏结果（下一次入口仍会重试）。
 * - 读 / 搜索 / 下载不受影响：本模块只提供写入口卫兵。
 * - 加密本即使已解锁也一律拒绝带标签写入 / 资源写入 / OCR。
 */

import {
    EncryptedNotebookError,
    containsSiyuanTag,
    createBlockNotebookLookup,
    createEncryptedNotebookGate,
    formatEncryptedNotebookBlocked,
    isEncryptedNotebook,
    isEncryptedNotebookBlocked,
    isEncryptedNotebookError,
    notebookIDOfAssetPath,
    type BlockNotebookLookup,
    type BlockNotebookLookupOptions,
    type EncryptedCheckResult,
    type EncryptedNotebookBlockedFormatOptions,
    type EncryptedNotebookGate,
    type EncryptedNotebookGateDeps,
    type NotebookAccessLike,
} from "@/libs/lv-encrypted-notebook";

export {
    EncryptedNotebookError,
    containsSiyuanTag,
    createBlockNotebookLookup,
    createEncryptedNotebookGate,
    formatEncryptedNotebookBlocked,
    isEncryptedNotebook,
    isEncryptedNotebookBlocked,
    isEncryptedNotebookError,
    notebookIDOfAssetPath,
    type BlockNotebookLookup,
    type BlockNotebookLookupOptions,
    type EncryptedCheckResult,
    type EncryptedNotebookBlockedFormatOptions,
    type EncryptedNotebookGate,
    type EncryptedNotebookGateDeps,
    type NotebookAccessLike,
};

/* ---------- 默认 gate 绑定（由 siyuan.ts 注入真实内核 IO，避免循环依赖） ---------- */

let defaultGate: EncryptedNotebookGate | null = null;

export function bindEncryptedNotebookGate(gate: EncryptedNotebookGate | null): void {
    defaultGate = gate;
}

/** 已绑定的 gate；未绑定（测试/极早期）返回 null，调用方放行。 */
export function boundEncryptedNotebookGate(): EncryptedNotebookGate | null {
    return defaultGate;
}

/** 用户提示：优先走调用方传入的 `t()`（i18n 键 `encryptedNotebook.blocked`），缺失时用共享中文兜底。 */
export function encryptedNotebookBlockedMessage(
    notebookName: string,
    t?: (key: string) => string,
): string {
    const name = String(notebookName ?? "").trim();
    if (!name) return formatEncryptedNotebookBlocked("", { action: "标签、附件与 OCR 写入" });
    const raw = typeof t === "function" ? String(t("encryptedNotebook.blocked") ?? "") : "";
    const template = raw && raw !== "encryptedNotebook.blocked" ? raw : "";
    if (template) return template.replace("${name}", name);
    return formatEncryptedNotebookBlocked(name, { action: "标签、附件与 OCR 写入" });
}

/* ---------- 写入口卫兵：目标加密本时抛 EncryptedNotebookError ---------- */

/** 写入口卫兵：目标笔记本是加密本时抛 EncryptedNotebookError。 */
export async function assertNotebookAcceptsAssets(notebookID: string): Promise<void> {
    if (!notebookID || !defaultGate) return;
    const hit = await defaultGate.checkNotebook(notebookID);
    if (!hit.ok) throw new EncryptedNotebookError(hit.names[0] || hit.notebookIDs[0], undefined, hit.notebookIDs);
}

/** 建文档卫兵：正文带 `#标签#` 且目标笔记本是加密本时抛错；不带标签的建文档放行。 */
export async function assertNotebookAcceptsTags(notebookID: string, markdown: string | null | undefined): Promise<void> {
    if (!notebookID || !defaultGate || !containsSiyuanTag(markdown)) return;
    await assertNotebookAcceptsAssets(notebookID);
}

/** 写入口卫兵：块落在加密本内且本次写入带标签时抛错；不带标签的普通写入放行。 */
export async function assertBlockAcceptsTags(blockID: string, markdown: string | null | undefined): Promise<void> {
    if (!blockID || !defaultGate || !containsSiyuanTag(markdown)) return;
    const hit = await defaultGate.checkBlocks([blockID]);
    if (!hit.ok) throw new EncryptedNotebookError(hit.names[0] || hit.notebookIDs[0], undefined, hit.notebookIDs);
}

/** 资源路径卫兵：`?box=` / `/<box>/assets/` 归属加密本时抛错；无法判定放行。 */
export async function assertAssetPathAcceptsWrite(path: string | null | undefined): Promise<void> {
    const notebookID = notebookIDOfAssetPath(path);
    if (!notebookID) return;
    await assertNotebookAcceptsAssets(notebookID);
}
