/**
 * 台账行详情抽屉跨模块流转与快捷入库流
 * 包含：
 * 1. 处方流转入药箱 (Rx to Medicine)
 * 2. 采购条目药箱入库加减库存 (Shopping Stock-In)
 * 3. 采购条目转固定资产档案 (Shopping to Asset-Real)
 */

import { formatUserKernelError } from "@/core/siyuan-transport";
import { notifyUndo } from "./undo-action";
import { bindDialogA11y } from "./dialog-a11y";
import { uiIcon } from "@/ui/icons";
import { assetTierOf, validateAssetAssignment, type AssetTier } from "./asset-hierarchy";

const errMsg = (e: unknown) => (formatUserKernelError(e));
const escapeHtml = (value: unknown) => String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export type DrawerShowMessageFn = (
    msg: string,
    timeout?: number,
    type?: string,
    options?: { action?: { label: string; onClick: () => void | Promise<void> } },
) => void;

export function resolveViewTargetLabel(t: (k: string) => string): string {
    const label = t("ledger.viewTargetRow");
    return !label || label === "ledger.viewTargetRow" ? "查看目标行" : label;
}

export function navigateToTargetRow(plugin: any, moduleId: string, rowId?: string, dlg?: any): void {
    if (!moduleId || !rowId) return;
    try {
        dlg?.destroy?.();
    } catch { /* soft */ }
    if (typeof plugin?.openActivityTarget === "function") {
        plugin.openActivityTarget({ moduleId, rowId });
        return;
    }
    if (plugin && typeof plugin === "object") {
        plugin.pendingActivityTarget = {
            requestId: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
            moduleId,
            rowId,
        };
    }
    if (typeof plugin?.openModuleTab === "function") {
        plugin.openModuleTab(moduleId);
    }
}

export interface RxToMedicineButtonOptions {
    body: HTMLElement;
    row: any;
    ref: { avId?: string; columns?: Record<string, string> };
    active: string;
    plugin: any;
    t: (k: string) => string;
    showMessageFn: DrawerShowMessageFn;
    cellTextFn: (cell: any, key?: string) => string;
}

/**
 * 就医台账：处方流转入药箱快捷按钮
 */
export function renderRxToMedicineButton(options: RxToMedicineButtonOptions): void {
    if (typeof document === "undefined") return;
    const { body, row, ref, active, plugin, t, showMessageFn, cellTextFn } = options;
    if (active !== "health" || !ref?.columns) return;
    const medRef = plugin.settings?.dbRefs?.["medicine"];
    if (!medRef?.avId) return;
    const name = String(cellTextFn(row.cells?.[ref.columns.name]));
    if (!name || name === "—") return;

    const isGuest = Boolean(plugin?.runtime?.guestModeActive);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "b3-button b3-button--outline lv-att-upload-btn";
    btn.textContent = t("ledger.rxToMedicine");
    if (isGuest) {
        btn.disabled = true;
        btn.title = t("guest.writeBlocked");
    }

    let pendingMedicineID: string | null = null;
    let medicineOperationKey: string | null = null;

    btn.onclick = async () => {
        if (plugin?.runtime?.guestModeActive) {
            showMessageFn(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        if (btn.disabled) return;
        btn.disabled = true;
        try {
            const { addDetachedRow, newSiYuanId, setCellResilient } = await import("./siyuan");
            const { selectCellValue } = await import("./avcell");
            if (!medicineOperationKey) medicineOperationKey = `ledger:rx-to-medicine:${row.itemID}:${Date.now()}`;
            const itemID = pendingMedicineID ?? await addDetachedRow(medRef.avId!, name, {
                idempotencyKey: `${medicineOperationKey}:row`,
                retries: 1,
                rowIdentity: { avID: medRef.avId!, desiredItemID: newSiYuanId(), before: [], submitted: false },
            });
            pendingMedicineID = itemID;
            await setCellResilient({
                avID: medRef.avId!,
                keyID: medRef.columns?.category,
                itemID,
                value: selectCellValue("rx"),
                plugin,
                moduleId: "medicine",
                colKey: "category",
                ref: medRef,
                requestOptions: {
                    idempotencyKey: `${medicineOperationKey}:category`,
                    retries: 1,
                },
            });
            const relBlock = row.cells?.[ref.columns!.member]?.relation?.blockIDs?.[0];
            if (relBlock) {
                await setCellResilient({
                    avID: medRef.avId!,
                    keyID: medRef.columns?.member,
                    itemID,
                    value: { type: "relation", relation: { blockIDs: [relBlock], contents: null } },
                    plugin,
                    moduleId: "medicine",
                    colKey: "member",
                    ref: medRef,
                    requestOptions: {
                        idempotencyKey: `${medicineOperationKey}:member`,
                        retries: 1,
                    },
                });
            }
            showMessageFn(t("ledger.rxToMedicineDone").replace("${name}", name), 3000, "info");
            pendingMedicineID = null;
            medicineOperationKey = null;
            notifyUndo({
                t,
                message: t("ledger.rxToMedicineDone").replace("${name}", name),
                onUndo: async () => {
                    const { removeLedgerRows } = await import("./siyuan");
                    await removeLedgerRows(medRef.avId!, [itemID], { idempotencyKey: `ledger:rx-to-medicine:undo:${itemID}` });
                    pendingMedicineID = null;
                    medicineOperationKey = null;
                    btn.disabled = false;
                },
            });
        } catch (e) {
            const { RowIdentityPendingError } = await import("./siyuan");
            if (e instanceof RowIdentityPendingError) {
                // 行可能已创建：保持按钮禁用，提示先核对，避免重复建行。
                showMessageFn(t("common.identityPending"), 6000, "info");
                return;
            }
            showMessageFn(t("ledger.rxToMedicineFailed").replace("${msg}", errMsg(e)), 6000, "error");
            btn.disabled = false;
        }
    };
    body.appendChild(btn);
}

export interface StockInButtonOptions {
    body: HTMLElement;
    row: any;
    ref: { avId?: string; columns?: Record<string, string> };
    active: string;
    plugin: any;
    t: (k: string) => string;
    DialogCls: any;
    dlg?: any;
    showMessageFn: DrawerShowMessageFn;
    cellTextFn: (cell: any, key?: string) => string;
}

/**
 * 采购清单：药箱入库加减库存按钮与对齐弹窗
 */
export function renderStockInButton(options: StockInButtonOptions): void {
    if (typeof document === "undefined") return;
    const { body, row, ref, active, plugin, t, DialogCls, dlg, showMessageFn, cellTextFn } = options;
    if (active !== "shopping" || !ref?.columns) return;
    const medRef = plugin.settings?.dbRefs?.["medicine"];
    if (!medRef?.avId) return;
    const name = String(cellTextFn(row.cells?.[ref.columns.name]));
    if (!name || name === "—") return;
    const qtyRaw = cellTextFn(row.cells?.[ref.columns.qty]);
    const qty = qtyRaw !== "—" && qtyRaw !== "" && Number.isFinite(Number(qtyRaw)) && Number(qtyRaw) > 0 ? Number(qtyRaw) : 1;

    const isGuest = Boolean(plugin?.runtime?.guestModeActive);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "b3-button b3-button--outline lv-att-upload-btn";
    btn.textContent = t("ledger.stockIn");
    if (isGuest) {
        btn.disabled = true;
        btn.title = t("guest.writeBlocked");
    }

    let pendingStockItemID: string | null = null;
    let stockOperationKey: string | null = null;
    let stockWrite: { itemID: string; value: number; idempotencyKey: string } | null = null;
    let stockInBusy = false;

    btn.onclick = async () => {
        if (plugin?.runtime?.guestModeActive) {
            showMessageFn(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        if (stockInBusy) return;
        stockInBusy = true;
        btn.disabled = true;
        try {
            const { renderLedgerAll, addDetachedRow, newSiYuanId, setCellResilient } = await import("./siyuan");
            const res = await renderLedgerAll(medRef.avId!);
            if (!res.complete) throw new Error(t("ledger.loadIncomplete"));
            const nameKey = medRef.columns?.name;
            const stockColKey = medRef.columns?.stock ? "stock" : "stock_qty";
            let stockKey = medRef.columns?.stock ?? medRef.columns?.stock_qty;
            if (!stockKey) {
                try {
                    const { healColumnMapping } = await import("./provision-adoption");
                    stockKey = await healColumnMapping(plugin, "medicine", stockColKey);
                } catch { /* soft */ }
            }
            if (!nameKey || !stockKey) throw new Error("stock column is unavailable");

            const matches = res.rows.filter((r) => String(cellTextFn(r.cells?.[nameKey])).trim() === name);
            const dialog = new DialogCls({
                title: t("ledger.stockIn"),
                content: `<div class="b3-dialog__content lv-dialog-col"><p class="ft__on-surface" id="lv-stockin-body"></p></div>
<div class="b3-dialog__action"><button class="b3-button b3-button--cancel" id="lv-stockin-cancel">${t("cancel")}</button><button class="b3-button" id="lv-stockin-ok">${t("save")}</button></div>`,
                width: "min(420px, 94vw)",
                destroyCallback: () => {
                    if (!stockCommitted) {
                        stockInBusy = false;
                        btn.disabled = false;
                    }
                },
            });
            bindDialogA11y({ dlg: dialog });
            let stockCommitted = false;
            const bodyEl = dialog.element.querySelector("#lv-stockin-body") as HTMLElement;
            if (bodyEl) bodyEl.textContent = t("ledger.stockInBody").replace("${name}", name).replace("${qty}", String(qty)).replace("${n}", String(matches.length));
            const cancel = dialog.element.querySelector("#lv-stockin-cancel") as HTMLButtonElement;
            const ok = dialog.element.querySelector("#lv-stockin-ok") as HTMLButtonElement;
            if (cancel) cancel.onclick = () => { dialog.destroy(); stockInBusy = false; btn.disabled = false; };
            if (ok) {
                ok.onclick = async () => {
                    if (ok.disabled) return;
                    ok.disabled = true;
                    if (cancel) cancel.disabled = true;
                    try {
                        const latest = await renderLedgerAll(medRef.avId!);
                        if (!latest.complete) throw new Error(t("ledger.loadIncomplete"));
                        const latestMatches = nameKey ? latest.rows.filter((r) => String(cellTextFn(r.cells?.[nameKey])).trim() === name) : [];
                        const target = stockWrite ? { itemID: stockWrite.itemID, cells: {} as any } : latestMatches[0];
                        if (!stockOperationKey) stockOperationKey = `ledger:stock-in:${row.itemID}:${Date.now()}`;
                        if (target) {
                            if (!stockWrite) {
                                const cur = target.cells?.[stockKey]?.number;
                                const curVal = cur?.isNotEmpty && typeof cur.content === "number" ? cur.content : 0;
                                stockWrite = { itemID: target.itemID, value: curVal + qty, idempotencyKey: `${stockOperationKey}:cell:${target.itemID}` };
                            }
                            await setCellResilient({
                                avID: medRef.avId!,
                                keyID: stockKey,
                                itemID: stockWrite.itemID,
                                value: { type: "number", number: { content: stockWrite.value, isNotEmpty: true } },
                                plugin,
                                moduleId: "medicine",
                                colKey: stockColKey,
                                ref: medRef,
                                requestOptions: {
                                    idempotencyKey: stockWrite.idempotencyKey,
                                    retries: 1,
                                },
                            });
                        } else {
                            const itemID = pendingStockItemID ?? await addDetachedRow(medRef.avId!, name, {
                                idempotencyKey: `${stockOperationKey}:row`,
                                retries: 1,
                                rowIdentity: { avID: medRef.avId!, desiredItemID: newSiYuanId(), before: [], submitted: false },
                            });
                            pendingStockItemID = itemID;
                            if (!stockWrite) stockWrite = { itemID, value: qty, idempotencyKey: `${stockOperationKey}:cell:${itemID}` };
                            await setCellResilient({
                                avID: medRef.avId!,
                                keyID: stockKey,
                                itemID: stockWrite.itemID,
                                value: { type: "number", number: { content: stockWrite.value, isNotEmpty: true } },
                                plugin,
                                moduleId: "medicine",
                                colKey: stockColKey,
                                ref: medRef,
                                requestOptions: {
                                    idempotencyKey: stockWrite.idempotencyKey,
                                    retries: 1,
                                },
                            });
                            pendingStockItemID = null;
                        }
                        const targetRowId = stockWrite?.itemID;
                        stockCommitted = true;
                        stockOperationKey = null;
                        stockWrite = null;
                        dialog.destroy();
                        try {
                            await plugin.refreshHub?.(["medicine"]);
                        } catch { /* soft */ }
                        const doneMsg = t("ledger.stockInDone").replace("${qty}", String(qty)).replace("${name}", name);
                        showMessageFn(doneMsg, 4500, "info", targetRowId ? {
                            action: {
                                label: resolveViewTargetLabel(t),
                                onClick: () => navigateToTargetRow(plugin, "medicine", targetRowId, dlg),
                            },
                        } : undefined);
                    } catch (e) {
                        const { RowIdentityPendingError } = await import("./siyuan");
                        if (e instanceof RowIdentityPendingError) {
                            // 行可能已创建：保持弹窗按钮禁用，提示先核对药箱台账。
                            showMessageFn(t("common.identityPending"), 6000, "info");
                            return;
                        }
                        showMessageFn(t("ledger.stockInFailed").replace("${msg}", errMsg(e)), 6000, "error");
                        ok.disabled = false;
                        if (cancel) cancel.disabled = false;
                    } finally {
                        stockInBusy = false;
                        btn.disabled = false;
                    }
                };
            }
        } catch (e) {
            showMessageFn(t("ledger.stockInFailed").replace("${msg}", errMsg(e)), 6000, "error");
            stockInBusy = false;
            btn.disabled = false;
        }
    };
    body.appendChild(btn);
}

export interface ShoppingToAssetButtonOptions {
    body: HTMLElement;
    row: any;
    ref: { avId?: string; columns?: Record<string, string> };
    active: string;
    plugin: any;
    t: (k: string) => string;
    DialogCls: any;
    dlg?: any;
    showMessageFn: DrawerShowMessageFn;
    cellTextFn: (cell: any, key?: string) => string;
}

/**
 * 采购清单：一键转固定资产档案
 */
export function renderShoppingToAssetButton(options: ShoppingToAssetButtonOptions): void {
    if (typeof document === "undefined") return;
    const { body, row, ref, active, plugin, t, DialogCls, dlg: parentDlg, showMessageFn, cellTextFn } = options;
    if (active !== "shopping" || !ref?.columns) return;
    const assetsRef = plugin.settings?.dbRefs?.["assets-real"];
    if (!assetsRef?.avId || !assetsRef.columns) return;
    const name = String(cellTextFn(row.cells?.[ref.columns.name]));
    if (!name || name === "—") return;

    const isGuest = Boolean(plugin?.runtime?.guestModeActive);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "b3-button b3-button--outline lv-att-upload-btn lv-ml-6";
    btn.textContent = t("ledger.shoppingToAsset");
    if (isGuest) {
        btn.disabled = true;
        btn.title = t("guest.writeBlocked");
    }

    let busy = false;
    btn.onclick = async () => {
        if (plugin?.runtime?.guestModeActive) {
            showMessageFn(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        if (busy) return;
        busy = true;
        btn.disabled = true;
        try {
            const { mapShoppingToAssetReal } = await import("./valuation");
            const draft = mapShoppingToAssetReal(row, ref.columns!);
            const { renderLedgerAll } = await import("./siyuan");
            let assetRows: any[] = [];
            try {
                const live = await renderLedgerAll(assetsRef.avId);
                assetRows = live.rows ?? [];
            } catch { /* 归属列表读取失败不阻断建档，仍按主资产写入 */ }
            const assetNameCol = assetsRef.columns?.name;
            const assetTierCol = assetsRef.columns?.asset_tier;
            const assetStatusCol = assetsRef.columns?.status;
            const parentOptions = assetRows
                .filter((assetRow) => {
                    const tier = assetTierOf(assetRow, { tier: assetTierCol });
                    const status = String(assetStatusCol ? cellTextFn(assetRow.cells?.[assetStatusCol]) : "").trim();
                    return (tier === "main" || tier === "companion") && status !== "disposed";
                })
                .map((assetRow) => {
                    const label = assetNameCol ? String(cellTextFn(assetRow.cells?.[assetNameCol]) ?? "").trim() : "";
                    return `<option value="${escapeHtml(assetRow.itemID)}">${escapeHtml(label || assetRow.itemID)}</option>`;
                })
                .join("");
            const tierOptions = (["main", "companion", "accessory", "coverage"] as AssetTier[])
                .map((tier) => `<option value="${tier}">${t(`ledger.assetLevel${tier.charAt(0).toUpperCase()}${tier.slice(1)}`)}</option>`)
                .join("");

            const catOptions = [
                "digital",
                "appliance",
                "furniture",
                "apparel",
                "collection",
                "sports",
                "other_ar",
            ].map((val) => `<option value="${val}" ${val === draft.suggestedCategory ? "selected" : ""}>${t(`field.category.opt.${val}`)}</option>`).join("");

            const dlg = new DialogCls({
                title: t("ledger.shoppingToAssetTitle"),
                content: `<div class="b3-dialog__content lv-dialog-col">
                    <p class="lv-caption">${t("ledger.shoppingToAssetIntro")}</p>
                    <label class="lv-form-group">
                        <span class="lv-caption">${t("field.name")}</span>
                        <input class="b3-text-field" id="lv-s2a-name" value="${escapeHtml(draft.name)}" />
                    </label>
                    <label class="lv-form-group">
                        <span class="lv-caption">${t("field.category")}</span>
                        <select class="b3-select" id="lv-s2a-cat">${catOptions}</select>
                    </label>
                    <label class="lv-form-group">
                        <span class="lv-caption">${t("field.amount")}</span>
                        <input class="b3-text-field" id="lv-s2a-amount" type="number" inputMode="numeric" value="${draft.amount ?? ""}" />
                    </label>
                    <label class="lv-form-group">
                        <span class="lv-caption">${t("field.asset_tier")}</span>
                        <select class="b3-select" id="lv-s2a-tier">${tierOptions}</select>
                    </label>
                    <label class="lv-form-group" id="lv-s2a-parent-wrap">
                        <span class="lv-caption">${t("field.parent_asset")}</span>
                        <select class="b3-select" id="lv-s2a-parent"><option value="">${t("ledger.assetNoParent")}</option>${parentOptions}</select>
                    </label>
                    <label class="lv-form-group" id="lv-s2a-role-wrap" style="display:none">
                        <span class="lv-caption">${t("field.accessory_role")}</span>
                        <select class="b3-select" id="lv-s2a-role"><option value="other" selected>${t("field.accessory_role.opt.other")}</option><option value="bag">${t("field.accessory_role.opt.bag")}</option><option value="lens">${t("field.accessory_role.opt.lens")}</option><option value="battery">${t("field.accessory_role.opt.battery")}</option><option value="consumable">${t("field.accessory_role.opt.consumable")}</option><option value="warranty">${t("field.accessory_role.opt.warranty")}</option></select>
                    </label>
                </div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" id="lv-s2a-cancel">${t("cancel")}</button>
                    <button class="b3-button" id="lv-s2a-save">${t("save")}</button>
                </div>`,
                width: "min(420px, 94vw)",
            });

            let s2aSaving = false;
            bindDialogA11y({
                dlg,
                defaultFocus: "#lv-s2a-name",
                onClose: () => {
                    if (!s2aSaving) {
                        busy = false;
                        btn.disabled = false;
                    }
                },
            });
            const cancelBtn = dlg.element.querySelector("#lv-s2a-cancel") as HTMLButtonElement | null;
            if (cancelBtn) cancelBtn.onclick = () => dlg.destroy();

            const tierSelect = dlg.element.querySelector("#lv-s2a-tier") as HTMLSelectElement | null;
            const parentSelect = dlg.element.querySelector("#lv-s2a-parent") as HTMLSelectElement | null;
            const roleSelect = dlg.element.querySelector("#lv-s2a-role") as HTMLSelectElement | null;
            const parentWrap = dlg.element.querySelector("#lv-s2a-parent-wrap") as HTMLElement | null;
            const roleWrap = dlg.element.querySelector("#lv-s2a-role-wrap") as HTMLElement | null;
            const syncTier = () => {
                const tier = tierSelect?.value || "main";
                if (roleWrap?.style) roleWrap.style.display = tier === "accessory" ? "" : "none";
                if (parentWrap?.style) parentWrap.style.display = tier === "main" ? "none" : "";
                if (parentSelect && tier === "main") parentSelect.value = "";
            };
            if (tierSelect) tierSelect.onchange = syncTier;
            syncTier();

            const saveBtn = dlg.element.querySelector("#lv-s2a-save") as HTMLButtonElement | null;
            if (saveBtn) {
                saveBtn.onclick = async function (this: HTMLButtonElement) {
                    s2aSaving = true;
                    const nameVal = (dlg.element.querySelector("#lv-s2a-name") as HTMLInputElement)?.value.trim() || draft.name;
                    const catVal = (dlg.element.querySelector("#lv-s2a-cat") as HTMLSelectElement)?.value || draft.suggestedCategory;
                    const amtVal = Number((dlg.element.querySelector("#lv-s2a-amount") as HTMLInputElement)?.value) || draft.amount;
                    const tierVal = (tierSelect?.value || "main") as AssetTier;
                    const parentVal = parentSelect?.value || "";
                    const roleVal = roleSelect?.value || "other";
                    const check = validateAssetAssignment({
                        rows: assetRows,
                        columns: {
                            tier: assetsRef.columns?.asset_tier,
                            parent: assetsRef.columns?.parent_asset,
                            status: assetsRef.columns?.status,
                            name: assetsRef.columns?.name,
                            amount: assetsRef.columns?.amount,
                        },
                        sourceRowID: null,
                        tier: tierVal,
                        parentID: parentVal || null,
                    });
                    if (!check.ok) {
                        s2aSaving = false;
                        this.disabled = false;
                        showMessageFn(check.error || t("ledger.relationInvalid"), 6000, "error");
                        return;
                    }

                    this.disabled = true;
                    dlg.destroy();
                    try {
                        // 经写入网关：分类 select 双形态、购买日转时间戳（此前单形态 + 日期字符串，分类与日期落盘为空）
                        const { writeLedgerRow } = await import("./ledger-writer");
                        const { itemID, failed } = await writeLedgerRow({
                            moduleId: "assets-real",
                            target: assetsRef,
                            name: nameVal,
                            fields: {
                                category: catVal,
                                amount: Number.isFinite(amtVal) ? amtVal : undefined,
                                date: draft.date,
                                channel: draft.channel,
                                member: draft.memberId,
                                asset_tier: tierVal,
                                parent_asset: parentVal ? [parentVal] : undefined,
                                accessory_role: tierVal === "accessory" ? roleVal : undefined,
                                note: draft.note ? `${draft.note} (来自购物记录)` : "来自购物记录",
                            },
                        });
                        if (failed.length > 0) {
                            showMessageFn(t("ledger.writePartialFailed").replace("${fields}", failed.map((k) => t(`field.${k}`)).join("、")), 6000, "error");
                        }
                        showMessageFn(t("ledger.shoppingToAssetDone").replace("${name}", nameVal), 4500, "info", itemID ? {
                            action: {
                                label: resolveViewTargetLabel(t),
                                onClick: () => navigateToTargetRow(plugin, "assets-real", itemID, parentDlg),
                            },
                        } : undefined);
                        btn.innerHTML = `${uiIcon("check", "", 13)} ${t("ledger.shoppingToAssetDoneShort")}`;
                        btn.disabled = true;
                    } catch (err) {
                        showMessageFn(t("ledger.saveFailed").replace("${msg}", errMsg(err)), 6000, "error");
                        busy = false;
                        btn.disabled = false;
                    }
                };
            }
        } catch (e) {
            showMessageFn(t("ledger.logReadFailed").replace("${msg}", errMsg(e)), 6000, "error");
            busy = false;
            btn.disabled = false;
        }
    };
    body.appendChild(btn);
}
