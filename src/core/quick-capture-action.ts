import { formatUserKernelError } from "@/core/siyuan-transport";
import { showMessage } from "@/libs/notice";
import { addDetachedRow, newSiYuanId, setCellResilient, RowIdentityPendingError } from "@/core/siyuan";

export interface ExecuteCaptureToOptions {
    plugin: any;
    /** 目标台账模块 ID（不再限定旧书签/地址/摘录三选一） */
    moduleId: string;
    text: string;
    captureDedupe: Map<string, number>;
    t: (k: string) => string;
}

/** legacy 摘录类模块的固定落点列；其他模块按 schema 自动选择首个 url/文本列 */
const LEGACY_TARGET_COLUMNS: Record<string, { key: string; type: "url" | "text" }> = {
    bookmarks: { key: "url", type: "url" },
    address: { key: "address_full", type: "text" },
    snippets: { key: "content", type: "text" },
};

function resolveCaptureTarget(plugin: any, moduleId: string): { key: string; type: "url" | "text" } {
    const legacy = LEGACY_TARGET_COLUMNS[moduleId];
    if (legacy) return legacy;
    const cols: any[] = plugin?.schemaCatalog?.[moduleId]?.columns ?? [];
    const col = cols.find((c) => c?.type === "url")
        ?? cols.find((c) => c?.type === "text" && c?.key !== "name")
        ?? cols.find((c) => c?.type === "text");
    return { key: col?.key ?? "content", type: col?.type === "url" ? "url" : "text" };
}

/**
 * C6c 收尾：按目标模块写入——bookmarks.url / address.address_full / snippets.content
 * （存入字段与各模块 capture 一致；address 场景=收货/登记地址，全文入 address_full）。
 * 模块未启用给引导；失败保留原文（文本本就在原文档中，不丢数据）。
 */
export async function executeCaptureTo(options: ExecuteCaptureToOptions): Promise<void> {
    const { plugin, moduleId, text, captureDedupe, t } = options;

    if (plugin?.runtime?.guestModeActive) {
        showMessage(t("guest.writeBlocked"), 3500, "info");
        return;
    }

    if (!plugin.settings.enabledModules.includes(moduleId)) {
        showMessage(t("capture.moduleOff").replace("${module}", t(`module.${moduleId}`)), 5000, "info");
        return;
    }
    const normalizedText = text.trim();
    if (!normalizedText) {
        showMessage(t("capture.empty"), 3000, "info");
        return;
    }
    const dedupeKey = `${moduleId}\u0000${normalizedText}`;
    const now = Date.now();
    for (const [key, at] of captureDedupe) {
        if (now - at > 2_000) captureDedupe.delete(key);
    }
    if (captureDedupe.has(dedupeKey)) return;
    captureDedupe.set(dedupeKey, now);
    const operationKey = `capture:${moduleId}:${now.toString(36)}:${Math.random().toString(36).slice(2)}`;
    try {
        await plugin.ensureCoreLedgers();
        const ref = plugin.settings.dbRefs[moduleId];
        if (!ref?.avId || !ref.columns) throw new Error("ledger not provisioned");
        const target = resolveCaptureTarget(plugin, moduleId);
        const targetColKey = target.key;
        const targetCol = ref.columns[targetColKey];
        // 目标列缺失时必须在建行前失败，避免留下无法写入正文的空行并误报成功。
        if (!targetCol) throw new Error(`target column unavailable: ${moduleId}`);
        // 码点安全截断（Array.from 按 Unicode 码点切，emoji/生僻字不被劈成乱码）
        const name = Array.from(normalizedText).length > 40 ? `${Array.from(normalizedText).slice(0, 40).join("")}…` : normalizedText;
        const itemID = await addDetachedRow(ref.avId, name, {
            idempotencyKey: `${operationKey}:row`,
            // D02：注入客户端行身份，未知结果时不得按「唯一新增行」认领他人记录。
            rowIdentity: { avID: ref.avId, desiredItemID: newSiYuanId(), before: [], submitted: false },
        });
        await setCellResilient({
            avID: ref.avId,
            keyID: targetCol,
            itemID,
            value: target.type === "url"
                ? { type: "url", url: { content: normalizedText } }
                : { type: "text", text: { content: normalizedText } },
            plugin,
            moduleId,
            colKey: targetColKey,
            ref,
            requestOptions: { idempotencyKey: `${operationKey}:cell` },
        });
        showMessage(t("capture.saved").replace("${module}", t(`module.${moduleId}`)), 3000, "info");
        // 常用语/书签/地址无提醒规则——写入不触发扫描（PF06：无相关变更不重扫）
    } catch (e) {
        if (e instanceof RowIdentityPendingError) {
            // 行可能已提交但身份未确认：保留去重窗口，提示待确认，不诱导立即重试。
            showMessage(t("capture.identityPending").replace("${module}", t(`module.${moduleId}`)), 5000, "info");
            return;
        }
        captureDedupe.delete(dedupeKey);
        const { coalescedNotify } = await import("@/libs/notify-queue");
        coalescedNotify("capture-failed", () =>
            showMessage(t("capture.failed").replace("${msg}", formatUserKernelError(e)), 5000, "error"));
    }
}
