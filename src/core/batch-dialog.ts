/**
 * 表格行批量改派成员与存放位置弹窗（解耦抽取自 ledger.svelte，促进大文件瘦身）
 */

import { isImeComposing } from "@/libs/core/lv-ime";
import { formatUserKernelError } from "@/core/siyuan-transport";
import { setCellResilient } from "./siyuan";
import type { FamilyMember, DbRef } from "@/types";
import { bindDialogA11y } from "./dialog-a11y";
import { escapeHtml } from "./modal-shell";
import { memberChips, parseMemberIdList, validateMemberAvLinks } from "./members";

export interface BatchMemberDialogOptions {
    targetCol: string;
    membersList: FamilyMember[];
    selectedItemIds: string[];
    avId: string;
    plugin?: any;
    moduleId?: string;
    ref?: DbRef;
    colKey?: string;
    t: (k: string) => string;
    DialogCls: any;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    onBatchSuccess?: (count: number) => Promise<void>;
}

export function openBatchMemberDialog(options: BatchMemberDialogOptions): void {
    if (typeof document === "undefined") return;
    const { targetCol, membersList, selectedItemIds, avId, plugin, moduleId, ref, colKey = "member", t, DialogCls, showMessageFn, onBatchSuccess } = options;
    if (!membersList.length || !selectedItemIds.length || !avId) return;

    const dlg = new DialogCls({
        title: t("ledger.batchMemberTitle"),
        content: `
            <div class="b3-dialog__content lv-dialog-col" id="lv-batch-member-dialog">
                <label class="lv-caption">${escapeHtml(t("ledger.batchMemberTitle"))}：</label>
                <div class="lv-chips-wrap">
                    ${membersList.map((m) => `<button type="button" class="lv-preset-tag lv-batch-mem-tag" data-id="${escapeHtml(m.avItemId)}">${escapeHtml(m.name)}</button>`).join("")}
                </div>
            </div>
            <div class="b3-dialog__action">
                <button class="b3-button b3-button--cancel">${escapeHtml(t("cancel"))}</button>
            </div>
        `,
        width: "min(380px, 94vw)",
    });

    const cancelBtn = dlg.element.querySelector(".b3-button--cancel") as HTMLButtonElement | null;
    if (cancelBtn) cancelBtn.onclick = () => dlg.destroy();
    bindDialogA11y({ dlg, defaultFocus: cancelBtn });

    dlg.element.querySelectorAll(".lv-batch-mem-tag").forEach((btn: any) => {
        btn.onclick = async () => {
            const memId = btn.getAttribute("data-id");
            if (!memId) return;
            dlg.destroy();
            const count = selectedItemIds.length;
            showMessageFn(t("ledger.saving"), 2000, "info");
            try {
                // H1a：写 relation 前校验目标成员行仍在当前成员 AV 中，失效即阻止写入
                const check = await validateMemberAvLinks(plugin, [memId]);
                if (!check.ok || check.validIds.length === 0) {
                    throw new Error(check.error || "成员关联已失效，已阻止写入");
                }
                const targetMemberId = check.validIds[0];
                let currentCol = targetCol;
                for (const rowId of selectedItemIds) {
                    const res = await setCellResilient({
                        avID: avId,
                        keyID: currentCol,
                        itemID: rowId,
                        value: { type: "relation", relation: { blockIDs: [targetMemberId] } },
                        plugin,
                        moduleId,
                        colKey,
                        ref,
                        schemaCol: { key: colKey, type: "relation" },
                    });
                    currentCol = res.keyID;
                }
                showMessageFn(t("ledger.batchMember") + ` (${count})`, 3000, "info");
                if (onBatchSuccess) await onBatchSuccess(count);
            } catch (e) {
                showMessageFn(formatUserKernelError(e), 5000, "error");
            }
        };
    });
}

export interface MemberRelationDialogOptions {
    targetCol: string;
    itemID: string;
    currentIds?: string[];
    avId: string;
    plugin?: any;
    moduleId?: string;
    ref?: DbRef;
    colKey?: string;
    t: (k: string) => string;
    DialogCls: any;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    onSaved?: () => Promise<void>;
}

/**
 * 单行成员关系选择器（详情抽屉专用）：复用 memberChips 的多选/一家人一起/清空语义，
 * 确认后按 relation payload 写入目标列的当前行。
 */
export function openMemberRelationDialog(options: MemberRelationDialogOptions): void {
    if (typeof document === "undefined") return;
    const { targetCol, itemID, currentIds = [], avId, plugin, moduleId, ref, colKey = "member", t, DialogCls, showMessageFn, onSaved } = options;
    if (!avId || !itemID) return;
    const members = ((plugin?.settings?.members ?? []) as FamilyMember[]).filter((m) => !!m.avItemId);
    if (!members.length) {
        showMessageFn(t("members.notLinked"), 4000, "info");
        return;
    }

    let draft: string[] = currentIds.map(String).filter(Boolean);
    const dlg = new DialogCls({
        title: t("ledger.pickMember"),
        content: `
            <div class="b3-dialog__content lv-dialog-col" id="lv-member-relation-dialog">
                <label class="lv-caption">${escapeHtml(t("field.member"))}：</label>
                <div class="lv-chips-wrap" id="lv-member-relation-chips"></div>
            </div>
            <div class="b3-dialog__action">
                <button class="b3-button b3-button--cancel">${escapeHtml(t("cancel"))}</button>
                <button class="b3-button b3-button--text" id="lv-member-relation-clear">${escapeHtml(t("clear"))}</button>
                <button class="b3-button lv-btn primary" id="lv-member-relation-save">${escapeHtml(t("save"))}</button>
            </div>
        `,
        width: "min(420px, 94vw)",
    });

    const host = dlg.element.querySelector("#lv-member-relation-chips") as HTMLElement | null;
    const onChipChange = (val: string | string[]) => {
        draft = parseMemberIdList(val);
    };
    const chips = host
        ? memberChips(host, {
            members,
            value: draft,
            useAvItemId: true,
            allText: t("members.allFamily"),
            onChange: onChipChange,
        })
        : null;

    const cancelBtn = dlg.element.querySelector(".b3-button--cancel") as HTMLButtonElement | null;
    if (cancelBtn) cancelBtn.onclick = () => dlg.destroy();
    const clearBtn = dlg.element.querySelector("#lv-member-relation-clear") as HTMLButtonElement | null;
    if (clearBtn) {
        clearBtn.onclick = () => {
            draft = [];
            chips?.update({
                members,
                value: draft,
                useAvItemId: true,
                allText: t("members.allFamily"),
                onChange: onChipChange,
            });
        };
    }
    const saveBtn = dlg.element.querySelector("#lv-member-relation-save") as HTMLButtonElement | null;
    bindDialogA11y({ dlg, defaultFocus: saveBtn ?? cancelBtn });

    if (saveBtn) {
        saveBtn.onclick = async () => {
            if (saveBtn.disabled) return;
            saveBtn.disabled = true;
            if (cancelBtn) cancelBtn.disabled = true;
            if (clearBtn) clearBtn.disabled = true;
            try {
                const blockIDs = Array.from(new Set(draft)).filter((id) => members.some((m) => m.avItemId === id || m.id === id));
                const before = Array.from(new Set(currentIds.map(String).filter(Boolean))).sort();
                const after = [...blockIDs].sort();
                if (JSON.stringify(before) === JSON.stringify(after)) {
                    dlg.destroy();
                    return;
                }
                showMessageFn(t("ledger.saving"), 2000, "info");
                // H1a：写 relation 前逐个校验 avItemId 在当前成员 AV 存在；失效按姓名唯一解析，否则明确报错
                const check = await validateMemberAvLinks(plugin, blockIDs);
                if (!check.ok) {
                    throw new Error(check.error || "成员关联已失效，已阻止写入");
                }
                await setCellResilient({
                    avID: avId,
                    keyID: targetCol,
                    itemID,
                    value: { type: "relation", relation: { blockIDs: check.validIds, contents: null } },
                    plugin,
                    moduleId,
                    colKey,
                    ref,
                    schemaCol: { key: colKey, type: "relation" },
                });
                dlg.destroy();
                showMessageFn(t("ledger.editSaved"), 2500, "info");
                if (onSaved) await onSaved();
            } catch (e) {
                saveBtn.disabled = false;
                if (cancelBtn) cancelBtn.disabled = false;
                if (clearBtn) clearBtn.disabled = false;
                showMessageFn(formatUserKernelError(e), 5000, "error");
            }
        };
    }
}

export interface BatchLocationDialogOptions {
    targetCol: string;
    selectedItemIds: string[];
    locOptions: string[];
    avId: string;
    plugin?: any;
    moduleId?: string;
    ref?: DbRef;
    colKey?: string;
    t: (k: string) => string;
    DialogCls: any;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    onBatchSuccess?: (count: number) => Promise<void>;
}

export function openBatchLocationDialog(options: BatchLocationDialogOptions): void {
    if (typeof document === "undefined") return;
    const { targetCol, selectedItemIds, locOptions, avId, plugin, moduleId, ref, colKey = "location", t, DialogCls, showMessageFn, onBatchSuccess } = options;
    if (!selectedItemIds.length || !avId) return;

    const dlg = new DialogCls({
        title: t("ledger.batchLocationTitle"),
        content: `
            <div class="b3-dialog__content lv-dialog-col" id="lv-batch-loc-dialog">
                <label class="lv-caption">${escapeHtml(t("ledger.batchLocationTitle"))}：</label>
                <input class="b3-text-field fn__block" id="lv-batch-loc-input" aria-label="${escapeHtml(t("ledger.batchLocationTitle"))}" placeholder="${escapeHtml(t("capture.presetLocations"))}" />
                <div class="lv-chips-wrap">
                    ${locOptions.map((loc) => `<button type="button" class="lv-preset-tag lv-batch-loc-tag" data-loc="${escapeHtml(loc)}">${escapeHtml(loc)}</button>`).join("")}
                </div>
            </div>
            <div class="b3-dialog__action">
                <button class="b3-button b3-button--cancel">${escapeHtml(t("cancel"))}</button>
                <button class="b3-button" id="lv-batch-loc-ok">${escapeHtml(t("save"))}</button>
            </div>
        `,
        width: "min(420px, 94vw)",
    });

    const inp = dlg.element.querySelector("#lv-batch-loc-input") as HTMLInputElement | null;
    dlg.element.querySelectorAll(".lv-batch-loc-tag").forEach((btn: any) => {
        btn.onclick = () => {
            if (inp) inp.value = btn.getAttribute("data-loc") ?? "";
        };
    });

    if (inp) {
        inp.addEventListener("keydown", (e) => {
            if (e.key === "Enter" && !isImeComposing(e)) (dlg.element.querySelector("#lv-batch-loc-ok") as HTMLButtonElement)?.click();
        });
    }

    const cancelBtn = dlg.element.querySelector(".b3-button--cancel") as HTMLButtonElement | null;
    if (cancelBtn) cancelBtn.onclick = () => dlg.destroy();
    bindDialogA11y({ dlg, defaultFocus: inp });

    const okBtn = dlg.element.querySelector("#lv-batch-loc-ok") as HTMLButtonElement | null;
    if (okBtn) {
        okBtn.onclick = async function (this: HTMLButtonElement) {
            const locVal = inp?.value.trim() ?? "";
            if (!locVal) {
                showMessageFn(t("form.required"), 2500, "info");
                inp?.focus();
                return;
            }
            this.disabled = true;
            try {
                const count = selectedItemIds.length;
                let currentCol = targetCol;
                for (const rowId of selectedItemIds) {
                    const res = await setCellResilient({
                        avID: avId,
                        keyID: currentCol,
                        itemID: rowId,
                        value: { type: "text", text: { content: locVal } },
                        plugin,
                        moduleId,
                        colKey,
                        ref,
                        schemaCol: { key: colKey, type: "text" },
                    });
                    currentCol = res.keyID;
                }
                dlg.destroy();
                showMessageFn(t("ledger.batchLocation") + ` (${count})`, 3000, "info");
                if (onBatchSuccess) await onBatchSuccess(count);
            } catch (e) {
                this.disabled = false;
                showMessageFn(formatUserKernelError(e), 5000, "error");
            }
        };
    }
}
