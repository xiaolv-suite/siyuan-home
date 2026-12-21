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
    annotateNotebookOptions,
    containsSiyuanTag,
    createBlockNotebookLookup,
    createEncryptedNotebookGate,
    formatEncryptedNotebookBlocked,
    getWorkspaceWriteBanner,
    isEncryptedNotebook,
    isEncryptedNotebookBlocked,
    isEncryptedNotebookError,
    notebookIDOfAssetPath,
    type AnnotatedNotebookOption,
    type BlockNotebookLookup,
    type BlockNotebookLookupOptions,
    type EncryptedCheckResult,
    type EncryptedNotebookBlockedFormatOptions,
    type EncryptedNotebookGate,
    type EncryptedNotebookGateDeps,
    type NotebookAccessLike,
    type WorkspaceWriteBanner,
    type WorkspaceWriteBannerInput,
} from "@/libs/lv-encrypted-notebook";
import { registerDoctorChecks, type LvDoctorCheckResult, type LvDoctorSnapshot } from "@/libs/lv-en-wire";
import { unregisterDoctorCheck } from "./doctor-check-cleanup";

export {
    EncryptedNotebookError,
    annotateNotebookOptions,
    containsSiyuanTag,
    createBlockNotebookLookup,
    createEncryptedNotebookGate,
    formatEncryptedNotebookBlocked,
    getWorkspaceWriteBanner,
    isEncryptedNotebook,
    isEncryptedNotebookBlocked,
    isEncryptedNotebookError,
    notebookIDOfAssetPath,
    type AnnotatedNotebookOption,
    type BlockNotebookLookup,
    type BlockNotebookLookupOptions,
    type EncryptedCheckResult,
    type EncryptedNotebookBlockedFormatOptions,
    type EncryptedNotebookGate,
    type EncryptedNotebookGateDeps,
    type NotebookAccessLike,
    type WorkspaceWriteBanner,
    type WorkspaceWriteBannerInput,
};

/* ---------- GH6：3.8 宿主能力受限提示 ---------- */

/**
 * GH6：3.8 内核的 `lsNotebooks` 不带 `encrypted` / `unlocked` / `state`，
 * 写入口按契约 A fail-open 放行，加密本识别与只读判断都不可用。
 * 只读宿主版本，不发起任何内核调用；3.9 及以上返回 false。
 */
export function isKernel38Host(): boolean {
    const version = (globalThis as unknown as {siyuan?: {config?: {system?: {kernelVersion?: unknown}}}})
        .siyuan?.config?.system?.kernelVersion;
    return typeof version === "string" && /^3\.8(?:\.|$)/.test(version.trim());
}

/**
 * GH6：工作区写入横幅 + 3.8 降级提示。
 * `degradedText` 由调用方从 i18n 取；只在「降级」是唯一原因时替换共享实现的中文兜底文案，
 * 其余原因原样返回，3.9 及以上不显示。
 */
export function kernel38WriteBanner(
    input: Omit<WorkspaceWriteBannerInput, "degraded38">,
    degradedText: string,
): WorkspaceWriteBanner {
    const banner = getWorkspaceWriteBanner({...input, degraded38: isKernel38Host()});
    return banner.reasons.length === 1 && banner.reasons[0] === "degraded_3_8" ? {...banner, text: degradedText} : banner;
}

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

/**
 * 通用写入卫兵（GH6）：任何内容写入前都判定目标笔记本，命中加密本（含已解锁）即抛错。
 * 旧实现只在正文带 `#标签#` 时才判定，导致无标签的台账/正文可写进已解锁的加密本。
 */
export async function assertNotebookAcceptsWrite(notebookID: string): Promise<void> {
    if (!notebookID || !defaultGate) return;
    const hit = await defaultGate.checkNotebook(notebookID);
    if (!hit.ok) throw new EncryptedNotebookError(hit.names[0] || hit.notebookIDs[0], undefined, hit.notebookIDs);
}

/** 写入口卫兵：目标笔记本是加密本时抛 EncryptedNotebookError。 */
export async function assertNotebookAcceptsAssets(notebookID: string): Promise<void> {
    await assertNotebookAcceptsWrite(notebookID);
}

/** 通用块卫兵（GH6）：块落在加密本（含已解锁）时抛错，与写入内容是否带标签无关。 */
export async function assertBlockAcceptsWrite(blockID: string): Promise<void> {
    if (!blockID || !defaultGate) return;
    const hit = await defaultGate.checkBlocks([blockID]);
    if (!hit.ok) throw new EncryptedNotebookError(hit.names[0] || hit.notebookIDs[0], undefined, hit.notebookIDs);
}

/** 标签专项卫兵（保留兼容）：仅当正文带 `#标签#` 时判定；通用写入口请用 assertNotebookAcceptsWrite。 */
export async function assertNotebookAcceptsTags(notebookID: string, markdown: string | null | undefined): Promise<void> {
    if (!notebookID || !defaultGate || !containsSiyuanTag(markdown)) return;
    await assertNotebookAcceptsAssets(notebookID);
}

/** 标签专项块卫兵（保留兼容）：仅当本次写入带标签时判定；通用写入口请用 assertBlockAcceptsWrite。 */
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

/* ---------- Wave 1b · EN-wire 仓级只读 Doctor 探针 ---------- */

const ENWIRE_CHECK_ID = "home.target-notebook";
const ENWIRE_CHECK_TITLE = "管家 · 写入目标";

/** 注册写入目标的只读探针；只读设置台采集的 `snapshot.notebooks`，零写入。
 * HM-A-12：支持 isActive/cleanup 幂等注销；卸载后旧闭包不再返回数据。 */
export function registerHomeEnwire(getTargetNotebookId: () => string, isActive?: () => boolean): () => void {
    let active = true;
    const run = (snapshot: LvDoctorSnapshot): LvDoctorCheckResult | undefined => {
        if (!active || (isActive && !isActive())) return undefined;
        const targetId = String(getTargetNotebookId() || "").trim();
        if (!snapshot?.notebooks) {
            return { id: ENWIRE_CHECK_ID, title: ENWIRE_CHECK_TITLE, status: "skipped", summary: "未采集笔记本清单", safeForExport: true };
        }
        if (!targetId) {
            return { id: ENWIRE_CHECK_ID, title: ENWIRE_CHECK_TITLE, status: "ok", summary: "写入目标为管家库（未指定笔记本）", safeForExport: true };
        }
        const target = (snapshot.notebooks.list || []).find((nb) => String(nb?.id || "") === targetId);
        if (!target) {
            return { id: ENWIRE_CHECK_ID, title: ENWIRE_CHECK_TITLE, status: "warn", summary: `目标笔记本 ${targetId} 不在当前工作区`, safeForExport: true };
        }
        const name = String(target.name || targetId);
        if (isEncryptedNotebookBlocked({ ...target, id: targetId })) {
            return { id: ENWIRE_CHECK_ID, title: ENWIRE_CHECK_TITLE, status: "warn", summary: `写入目标「${name}」是加密本，写入会被拒`, safeForExport: true };
        }
        return { id: ENWIRE_CHECK_ID, title: ENWIRE_CHECK_TITLE, status: "ok", summary: `写入目标「${name}」为普通本`, safeForExport: true };
    };
    registerDoctorChecks([
        {
            id: ENWIRE_CHECK_ID,
            title: ENWIRE_CHECK_TITLE,
            run,
        },
    ]);
    let disposed = false;
    return () => {
        if (disposed) return;
        disposed = true;
        active = false;
        unregisterDoctorCheck(ENWIRE_CHECK_ID, run);
    };
}
