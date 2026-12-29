/**
 * AV 单元格乐观锁冲突：规范化比较 + 冲突提示弹窗 + 可注入解析器。
 * setCell 在带 expectedValue 时先回读内核当前值；不一致则交给 resolveAvWriteConflict，
 * 只有用户明确选择「仍用我的值覆盖」才继续写入，否则抛 AvWriteConflictError。
 */

export type AvConflictChoice = "reload" | "overwrite" | "cancel";

export interface AvWriteConflictInfo {
    avID: string;
    keyID: string;
    itemID: string;
    expectedValue: unknown;
    actualValue: unknown;
    attemptedValue: unknown;
    /** 内核当前行/单元格是否存在（false 表示读取时行/列缺失）。 */
    rowFound?: boolean;
}

export class AvWriteConflictError extends Error {
    readonly code = "AV_WRITE_CONFLICT";
    readonly info: AvWriteConflictInfo;
    readonly choice: AvConflictChoice;

    constructor(info: AvWriteConflictInfo, choice: AvConflictChoice = "cancel") {
        const action = choice === "reload" ? "已放弃写入并保留最新值" : "已取消写入";
        super(`[AV-WRITE-CONFLICT] 数据已被其他窗口修改（${action}）；请重新加载最新值后重试`);
        this.name = "AvWriteConflictError";
        this.info = info;
        this.choice = choice;
    }
}

export type AvConflictHandler = (
    info: AvWriteConflictInfo,
) => Promise<AvConflictChoice> | AvConflictChoice;

let globalConflictHandler: AvConflictHandler | null = null;

/** 插件运行时注册带 i18n/Dialog 的冲突弹窗；测试可注入替身，传 null 恢复默认。 */
export function setAvConflictHandler(handler: AvConflictHandler | null): void {
    globalConflictHandler = handler;
}

export function getAvConflictHandler(): AvConflictHandler | null {
    return globalConflictHandler;
}

const COMPARE_OMIT_KEYS = new Set(["keyID", "blockID", "itemID", "valueType", "rich"]);

function canonicalCell(value: unknown): unknown {
    if (value === undefined || value === null) return null;
    if (typeof value !== "object") return value;
    if (Array.isArray(value)) {
        const arr = value.map((item) => canonicalCell(item));
        return arr.length ? arr : null;
    }
    const raw = value as Record<string, unknown>;
    // renderAttributeView 行 cell 包装：{ valueType, value: { keyID, type, ... } }
    if (Object.prototype.hasOwnProperty.call(raw, "value") && raw.value && typeof raw.value === "object"
        && (Object.prototype.hasOwnProperty.call(raw, "valueType") || Object.prototype.hasOwnProperty.call(raw, "keyID"))) {
        return canonicalCell(raw.value);
    }
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(raw).sort()) {
        if (COMPARE_OMIT_KEYS.has(key)) continue;
        const next = canonicalCell(raw[key]);
        if (next !== null) out[key] = next;
    }
    if (Object.keys(out).length === 0) return null;
    const type = typeof out.type === "string" ? out.type : "";
    if (type === "text") {
        const text = out.text as { content?: unknown } | undefined;
        if (!text || String(text.content ?? "") === "") return null;
    } else if (type === "number") {
        const num = out.number as { content?: unknown; isNotEmpty?: unknown } | undefined;
        if (!num || num.isNotEmpty === false || num.content === null || num.content === undefined) return null;
    } else if (type === "date") {
        const date = out.date as { isNotEmpty?: unknown } | undefined;
        if (!date || date.isNotEmpty === false) return null;
    } else if (type === "checkbox") {
        const cb = out.checkbox as { checked?: unknown } | undefined;
        if (!cb || cb.checked === false) return null;
    } else if (type === "mSelect" || type === "select") {
        const sel = out.mSelect as unknown[] | undefined;
        if (!sel || (Array.isArray(sel) && sel.length === 0)) return null;
    } else if (type === "relation") {
        const rel = out.relation as { blockIDs?: unknown[] } | undefined;
        if (!rel || !Array.isArray(rel.blockIDs) || rel.blockIDs.length === 0) return null;
    } else if (type === "block") {
        const block = out.block as { content?: unknown } | undefined;
        if (!block || String(block.content ?? "") === "") return null;
    }
    return out;
}

/** 把内核 cell 与本地 row.cells 快照归一成可比较结构（忽略 keyID/row 包装与空值差异）。 */
export function canonicalizeAvCell(value: unknown): string {
    try {
        return JSON.stringify(canonicalCell(value));
    } catch {
        return String(value);
    }
}

export function avCellValuesEqual(expected: unknown, actual: unknown): boolean {
    return canonicalizeAvCell(expected) === canonicalizeAvCell(actual);
}

function truncateForDisplay(value: unknown): string {
    try {
        if (typeof value === "string") return value.length > 300 ? `${value.slice(0, 300)}…` : value;
        const json = JSON.stringify(value, null, 2) ?? String(value);
        return json.length > 600 ? `${json.slice(0, 600)}…` : json;
    } catch {
        return String(value);
    }
}

export interface ShowAvConflictDialogOptions {
    t?: (key: string) => string;
    DialogCls?: any;
}

/** 冲突弹窗：允许「重新加载最新值 / 仍用我的值覆盖 / 取消」。 */
export async function showAvWriteConflictDialog(
    info: AvWriteConflictInfo,
    options: ShowAvConflictDialogOptions = {},
): Promise<AvConflictChoice> {
    if (typeof document === "undefined") return "cancel";
    const tr = (key: string, fallback: string): string => {
        try {
            const value = options.t?.(key);
            return value && value !== key ? value : fallback;
        } catch {
            return fallback;
        }
    };
    // 禁止 bundle 内裸动态 import("siyuan")（宿主 require shim 无法解析相对/裸模块）；
    // 插件运行时通过 setAvConflictHandler 注入 Dialog，测试可直接传入 DialogCls。
    const { openModalShell, escapeHtml } = await import("./modal-shell");
    let DialogCls = options.DialogCls;
    if (!DialogCls) {
        try {
            const host = globalThis as { require?: (id: string) => any; window?: { require?: (id: string) => any } };
            const hostRequire = host.require ?? host.window?.require;
            DialogCls = hostRequire?.("siyuan")?.Dialog;
        } catch { /* host require unavailable */ }
    }
    if (!DialogCls) return "cancel";
    const reloadLabel = tr("av.conflictReload", "重新加载最新值");
    const overwriteLabel = tr("av.conflictOverwrite", "仍用我的值覆盖");
    const cancelLabel = tr("av.conflictCancel", "取消");
    return new Promise<AvConflictChoice>((resolve) => {
        let settled = false;
        let shell: ReturnType<typeof openModalShell> | null = null;
        const finish = (choice: AvConflictChoice) => {
            if (settled) return;
            settled = true;
            resolve(choice);
            try {
                shell?.close();
            } catch { /* dialog already closed */ }
        };
        shell = openModalShell({
            DialogCls,
            title: tr("av.conflictTitle", "数据已被其他窗口修改"),
            bodyId: "lv-av-conflict-body",
            defaultFocus: "reload",
            onClose: () => {
                if (!settled) {
                    settled = true;
                    resolve("cancel");
                }
            },
            body: `<p class="ft__on-surface">${escapeHtml(tr(
                "av.conflictBody",
                "该单元格在你打开后已被其他窗口或同步修改。为避免覆盖对方改动，本次写入已被乐观锁拦截；请选择重新加载最新值，或确认用你的值覆盖。",
            ))}</p>
<div class="lv-dialog-row"><b>${escapeHtml(tr("av.conflictCurrent", "最新值"))}：</b><code class="lv-av-conflict-value">${escapeHtml(truncateForDisplay(info.actualValue))}</code></div>
<div class="lv-dialog-row"><b>${escapeHtml(tr("av.conflictAttempted", "本次尝试写入"))}：</b><code class="lv-av-conflict-value">${escapeHtml(truncateForDisplay(info.attemptedValue))}</code></div>`,
            actions: [
                { id: "reload", label: escapeHtml(reloadLabel), kind: "primary" },
                { id: "overwrite", label: escapeHtml(overwriteLabel), kind: "outline" },
                { id: "cancel", label: escapeHtml(cancelLabel), kind: "cancel" },
            ],
        });
        shell.button("reload")?.addEventListener("click", () => finish("reload"));
        shell.button("overwrite")?.addEventListener("click", () => finish("overwrite"));
        shell.button("cancel")?.addEventListener("click", () => finish("cancel"));
    });
}

export async function resolveAvWriteConflict(
    info: AvWriteConflictInfo,
    options: {
        onConflict?: AvConflictHandler;
        t?: (key: string) => string;
        DialogCls?: any;
    } = {},
): Promise<AvConflictChoice> {
    if (options.onConflict) return await options.onConflict(info);
    if (globalConflictHandler) return await globalConflictHandler(info);
    return await showAvWriteConflictDialog(info, { t: options.t, DialogCls: options.DialogCls });
}
