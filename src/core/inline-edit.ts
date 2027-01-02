/**
 * 台账行内编辑微控件与状态流转（解耦抽取自 ledger.svelte，促进大文件瘦身）
 */

import { isImeComposing } from "@/libs/core/lv-ime";
import { formatUserKernelError } from "@/core/siyuan-transport";
import { setCellResilient } from "./siyuan";
import { cellValue, extractPrimaryBlockBinding, normalizeSelectValue } from "./avcell";
import { optLabel } from "./format";
import { buildSelectEditor, mergeSelectOptions, type SelectEditor } from "./select-options";
import { renderTagEditor, type TagEditorHandle } from "./tag-editor";
import { notifyUndo } from "./undo-action";

export interface InlineEditOptions {
    col: any;
    keyID: string;
    line: HTMLElement;
    valueEl: HTMLElement;
    row: any;
    ref: { avId?: string; columns?: Record<string, string> };
    active: string;
    plugin?: any;
    t: (k: string) => string;
    rawFromValueFn: (type: string, cell: any) => any;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    /** 台账真实列选项（renderAttributeView 的 view.columns[].options），与 schema 枚举合并使用 */
    liveOptions?: string[];
    hasContactsBridge?: boolean;
    onPickContact?: (callback: (picked: string) => void) => void;
    DialogCls?: any;
    onSaveSuccess?: () => Promise<void>;
}

export function beginInlineEdit(options: InlineEditOptions): void {
    if (typeof document === "undefined") return;
    const { col, keyID, line, valueEl, row, ref, active, plugin, t, rawFromValueFn, showMessageFn, liveOptions, hasContactsBridge, onPickContact, DialogCls, onSaveSuccess } = options;
    const EDITABLE = new Set(["text", "number", "date", "checkbox", "select", "mSelect", "url", "block"]);
    if (col.type === "relation") {
        // relation 没有通用行内控件：成员列交给专用选择器，其它关系列保持只读（换证链等有独立入口）。
        if (col.key === "member" && DialogCls && line.dataset.lvEditing !== "true") {
            if (plugin?.runtime?.guestModeActive) {
                showMessageFn(t("guest.writeBlocked"), 3500, "info");
                return;
            }
            import("./batch-dialog").then(({ openMemberRelationDialog }) => openMemberRelationDialog({
                targetCol: keyID,
                itemID: row.itemID,
                currentIds: (row.cells?.[keyID]?.relation?.blockIDs ?? []).map(String),
                avId: ref.avId!,
                plugin,
                moduleId: active,
                ref: ref as any,
                colKey: "member",
                t,
                DialogCls,
                showMessageFn,
                onSaved: onSaveSuccess,
            }));
        }
        return;
    }
    if (!EDITABLE.has(col.type) || line.dataset.lvEditing === "true") return;

    valueEl.setAttribute("aria-hidden", "true");
    line.dataset.lvEditing = "true";
    const originalChildren = Array.from(line.children);
    const effectiveType = col.key === "name" ? "block" : col.type;
    const current = rawFromValueFn(effectiveType, row.cells[keyID]);

    const editor = document.createElement("div");
    editor.className = "lv-inline-editor";

    let control: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    let controlHost: HTMLElement | undefined;
    let tagHandle: TagEditorHandle | null = null;
    let selectHandle: SelectEditor | null = null;
    const longText = col.type === "text" && /(^|_)(note|memo|description|remark|address)($|_)/i.test(String(col.key));

    if (col.type === "mSelect") {
        const host = document.createElement("div");
        host.className = "lv-inline-mselect";
        tagHandle = renderTagEditor(host, {
            colKey: col.key,
            t,
            value: Array.isArray(current) ? current : [],
            doc: document,
        });
        control = (tagHandle?.input ?? host) as HTMLInputElement;
        controlHost = host;
    } else if (col.type === "select") {
        // 选项 = schema 枚举 ∪ 表里真实选项 ∪ 当前值：当前值不在枚举时仍显示且保存不清空。
        selectHandle = buildSelectEditor(document, {
            colKey: col.key,
            t,
            options: mergeSelectOptions(col.options, liveOptions, current),
            value: current,
            allowCustom: Boolean(col.allowCustom),
            className: "b3-select lv-inline-input",
        });
        control = selectHandle.control as HTMLSelectElement | HTMLInputElement;
        controlHost = selectHandle.element;
    } else if (longText) {
        const area = document.createElement("textarea");
        area.className = "b3-text-field lv-inline-textarea";
        area.rows = 2;
        area.value = String(current ?? "");
        control = area;
    } else {
        const input = document.createElement("input");
        input.className = col.type === "checkbox" ? "b3-switch" : "b3-text-field lv-inline-input";
        input.type = col.type === "checkbox" ? "checkbox" : col.type === "number" ? "number" : col.type === "date" ? "date" : col.type === "url" ? "url" : "text";
        if (col.type === "checkbox") input.checked = !!current;
        else input.value = String(current ?? "");
        if (col.type === "number") input.step = "any";
        control = input;
    }

    const actions = document.createElement("span");
    actions.className = "lv-inline-actions";

    const save = document.createElement("button");
    save.type = "button";
    save.className = "b3-button b3-button--text lv-btn-text-sm lv-tx-accent";
    save.textContent = t("save");

    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "b3-button b3-button--text lv-btn-text-sm";
    cancel.textContent = t("cancel");
    actions.append(save, cancel);
    editor.append(controlHost ?? control);

    if ((col.key === "contact" || (active === "favors" && col.key === "person")) && String((control as any).tagName) === "INPUT" && hasContactsBridge && onPickContact) {
        const pick = document.createElement("button");
        pick.type = "button";
        pick.className = "b3-button b3-button--outline lv-btn-text-sm";
        pick.textContent = t("ledger.pickContact");
        pick.onclick = () => onPickContact((picked) => { control.value = picked; });
        editor.append(pick);
    }
    editor.append(actions);

    const colName = t(`field.${col.key}`) !== `field.${col.key}` ? t(`field.${col.key}`) : col.name || col.key;
    control.setAttribute("aria-label", colName);
    line.replaceChildren(...[originalChildren[0], editor]);

    const restore = () => {
        line.replaceChildren(...originalChildren);
        delete line.dataset.lvEditing;
        valueEl.removeAttribute("aria-hidden");
    };

    cancel.onclick = restore;

    const inlineValue = (ctrl: any) => {
        if (ctrl?.type === "checkbox") return ctrl.checked;
        return ctrl.value;
    };

    const saveInline = async () => {
        if (save.disabled) return;
        const value = tagHandle ? tagHandle.get() : selectHandle ? selectHandle.get() : inlineValue(control);
        if (col.type === "number" && value !== "" && !Number.isFinite(Number(value))) {
            showMessageFn(t("ledger.logInvalid"), 3000, "error");
            control.focus();
            return;
        }
        const original = rawFromValueFn(effectiveType, row.cells[keyID]);
        const rawValue = String(value ?? "").trim();
        const knownOptions = mergeSelectOptions(col.options, liveOptions);
        const normalizedVal = col.type === "select"
            ? (normalizeSelectValue(rawValue, { ...col, options: knownOptions }, {
                // 只有清空才回落到默认值；非空未知值原样保留（并补进选项），绝不改动已有值。
                fallbackToDefault: rawValue === "" && col.default !== undefined,
                preserveUnknown: true,
                labelOf: (opt: string) => optLabel(t, col.key, opt),
            }) ?? rawValue)
            : value;
        const same = col.type === "checkbox"
            ? value === original
            : col.type === "mSelect"
                ? JSON.stringify(Array.isArray(value) ? value : []) === JSON.stringify(Array.isArray(original) ? original : [])
                : String(normalizedVal) === String(original);
        if (same) { restore(); return; }

        // GJ3：资产层级/归属改级前按全表校验，避免把主机改成配件父级或留下三层/环。
        if (active === "assets-real" && col.key === "asset_tier") {
            if (!ref.avId) {
                showMessageFn(t("ledger.assetLedgerIncomplete"), 5000, "error");
                return;
            }
            const { validateAssetAssignment } = await import("./asset-hierarchy");
            const { renderLedgerAll } = await import("./siyuan");
            try {
                const read = await renderLedgerAll(ref.avId!);
                if (!read.complete) {
                    showMessageFn(t("ledger.assetLedgerIncomplete"), 5000, "error");
                    return;
                }
                const parentKeyID = ref.columns?.parent_asset;
                const parentID = parentKeyID
                    ? String(row.cells?.[parentKeyID]?.relation?.blockIDs?.[0] ?? "") || null
                    : null;
                const check = validateAssetAssignment({
                    rows: read.rows ?? [],
                    columns: {
                        name: ref.columns?.name,
                        amount: ref.columns?.amount,
                        status: ref.columns?.status,
                        tier: keyID,
                        parent: parentKeyID,
                        role: ref.columns?.accessory_role,
                    },
                    sourceRowID: row.itemID,
                    tier: normalizedVal as any,
                    parentID,
                });
                if (!check.ok) {
                    showMessageFn(check.error ?? t("ledger.relationInvalid"), 6000, "error");
                    return;
                }
            } catch (error) {
                showMessageFn(t("ledger.saveFailed").replace("${msg}", error instanceof Error ? error.message : String(error)), 6000, "error");
                return;
            }
        }

        save.disabled = true;
        cancel.disabled = true;
        control.disabled = true;
        try {
            const binding = effectiveType === "block"
                ? extractPrimaryBlockBinding(row.cells[keyID], row.itemID)
                : undefined;
            const nextCell = cellValue(effectiveType, normalizedVal, {
                itemID: row.itemID,
                keyID,
                ...(binding ? { isDetached: binding.isDetached, blockId: binding.blockId } : {}),
                allowEmptyNumber: true,
            });
            const res = await setCellResilient({
                avID: ref.avId!,
                keyID,
                itemID: row.itemID,
                value: nextCell,
                expectedValue: row.cells[keyID],
                conflictT: t,
                plugin,
                moduleId: active,
                colKey: col.key,
                ref,
                schemaCol: col,
                requestOptions: {
                    idempotencyKey: `ledger:inline:${row.itemID}:${keyID}:${Date.now()}`,
                    retries: 1,
                },
            });
            row.cells[res.keyID] = nextCell;
            showMessageFn(t("ledger.editSaved"), 2500, "info");
            if (onSaveSuccess) await onSaveSuccess();
        } catch (error) {
            save.disabled = false;
            cancel.disabled = false;
            control.disabled = false;
            showMessageFn(t("ledger.saveFailed").replace("${msg}", error instanceof Error ? error.message : String(error)), 6000, "error");
        }
    };

    save.onclick = () => { void saveInline(); };
    control.addEventListener("keydown", (event: KeyboardEvent) => {
        /* IME 合成期让路：Enter 属确认选字，误触会以拼音半成品保存。 */
        if (isImeComposing(event)) return;
        if (event.key === "Escape") { event.preventDefault(); restore(); }
        else if (!tagHandle && event.key === "Enter" && (String((control as any).tagName) !== "TEXTAREA" || event.ctrlKey || event.metaKey)) {
            // 标签编辑器自带「回车提交标签」，不在这里整格保存。
            event.preventDefault();
            void saveInline();
        }
    });

    requestAnimationFrame(() => control.focus());
}

export interface QuickAdjustRowQtyOptions {
    row: any;
    fieldKey: string;
    delta: number;
    ref?: { avId?: string; columns?: Record<string, string> };
    active: string;
    plugin: any;
    t?: (k: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
}

const adjustingRowKeys = new Set<string>();

/** 台账列表数量/库存快速 +1 / -1 增量微调 */
export async function quickAdjustRowQty(options: QuickAdjustRowQtyOptions): Promise<number | undefined> {
    const { row, fieldKey, delta, ref, active, plugin, showMessageFn } = options;
    if (plugin?.runtime?.guestModeActive) {
        const msg = plugin?.i18n?.["guest.writeBlocked"] ? String(plugin.i18n["guest.writeBlocked"]) : "访客只读模式运行中，已拦截写入操作";
        showMessageFn(msg, 3500, "info");
        return undefined;
    }
    if (!ref?.avId) return undefined;
    const lockKey = `${row.itemID}:${fieldKey}`;
    if (adjustingRowKeys.has(lockKey)) return undefined;
    adjustingRowKeys.add(lockKey);
    const colId = ref.columns?.[fieldKey];
    const cell = colId ? row.cells?.[colId] : undefined;
    let cur = 0;
    if (typeof cell?.number?.content === "number" && !isNaN(cell.number.content)) {
        cur = cell.number.content;
    } else if (cell?.text?.content) {
        const parsed = parseFloat(cell.text.content);
        if (!isNaN(parsed)) cur = parsed;
    }
    const next = Math.max(0, cur + delta);
    try {
        const res = await setCellResilient({
            avID: ref.avId,
            keyID: colId,
            itemID: row.itemID,
            value: { type: "number", number: { content: next, isNotEmpty: true } },
            expectedValue: cell,
            plugin,
            moduleId: active,
            colKey: fieldKey,
            ref,
            schemaCol: { key: fieldKey, type: "number" },
        });
        if (!row.cells[res.keyID]) row.cells[res.keyID] = { type: "number", number: {} };
        row.cells[res.keyID].number = { content: next, isNotEmpty: true };
        showMessageFn(`${delta > 0 ? "+1" : "-1"} (${next})`, 1500, "info");
        if (next !== cur) {
            notifyUndo({
                t: options.t,
                message: `${delta > 0 ? "+1" : "-1"} (${next})`,
                onUndo: async () => {
                    if (adjustingRowKeys.has(lockKey)) return;
                    adjustingRowKeys.add(lockKey);
                    try {
                        const undoRes = await setCellResilient({
                            avID: ref.avId!,
                            keyID: colId,
                            itemID: row.itemID,
                            value: { type: "number", number: { content: cur, isNotEmpty: true } },
                            expectedValue: row.cells?.[res.keyID],
                            plugin,
                            moduleId: active,
                            colKey: fieldKey,
                            ref,
                            schemaCol: { key: fieldKey, type: "number" },
                        });
                        if (!row.cells[undoRes.keyID]) row.cells[undoRes.keyID] = { type: "number", number: {} };
                        row.cells[undoRes.keyID].number = { content: cur, isNotEmpty: true };
                        void plugin.refreshHub?.(active);
                    } finally {
                        adjustingRowKeys.delete(lockKey);
                    }
                },
            });
        }
        // 库存变动后轻量触发单模块重扫，自动更新/解除到期与低库存提醒
        void plugin.refreshHub?.(active);
        return next;
    } catch (e) {
        showMessageFn(formatUserKernelError(e), 3000, "error");
        return undefined;
    } finally {
        adjustingRowKeys.delete(lockKey);
    }
}

