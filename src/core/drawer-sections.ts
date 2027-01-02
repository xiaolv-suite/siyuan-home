import { isImeComposing } from "@/libs/core/lv-ime";
import { formatUserKernelError } from "@/core/siyuan-transport";
const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/**
 * 台账详情抽屉专属扩展区块（解耦抽取自 ledger.svelte，促进大文件瘦身）
 * 包含：证件换证链 (Certs Renew Chain)、人情转人脉 (Favors to Contacts)、购物转资产 (Shopping to Asset)
 */

import { renderLedgerAll, setCellResilient } from "./siyuan";
import {
    previewRelationImpact,
    validateSelfRelationTargets,
    type RelationImpactPreview,
} from "./relation-guard";
import { bindDialogA11y } from "./dialog-a11y";
import { saveRuntime } from "./hub/runtime";
import { blockDeepLink, generateQRDataUrl } from "./qr";
import { localDateKey } from "./hub/rule";
import type { LogKind } from "./rowlog";
import { markActivityLine, rowLogActivityId, type ActivityTarget } from "./activity";
import { uiIcon, type UiIconName } from "@/ui/icons";

const errMsg = (e: unknown) => (formatUserKernelError(e));

export * from "./drawer-conversions";

export interface RenewChainSectionOptions {
    body: HTMLElement;
    row: any;
    rows: any[];
    ref: { avId?: string; columns?: Record<string, string> };
    active: string;
    plugin?: any;
    t: (k: string) => string;
    DialogCls: any;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    cellTextFn: (cell: any) => string;
    onChainUpdated?: (targetRowId: string) => Promise<void>;
}

export interface LinkRenewTargetOptions {
    rowID: string;
    targetID: string;
    ref: { avId?: string; avBlockId?: string; columns?: Record<string, string> };
    active: string;
    plugin?: any;
    t: (k: string) => string;
    confirmImpact: (preview: RelationImpactPreview) => Promise<boolean>;
}

export interface LinkRenewTargetResult {
    ok: boolean;
    cancelled?: boolean;
    error?: string;
    preview?: RelationImpactPreview;
}

/**
 * GJ2：换证链 picker 点击目标后的写前门卫。
 * picker 列表是打开时的快照；并发删除/归档/跨库/成环必须在确认写前重新校验：
 * 1) 与 ledger-record-saver 同门卫 validateSelfRelationTargets（目标存活/跨库/成环）；
 * 2) 重新读取最新台账，用最新行计算影响预览；
 * 3) 用户在影响确认框确认后，再校验一次才落盘，全程失败 0 写入。
 */
export async function linkRenewTarget(options: LinkRenewTargetOptions): Promise<LinkRenewTargetResult> {
    const { rowID, targetID, ref, active, plugin, t, confirmImpact } = options;
    const relKey = ref.columns?.renewed_to;
    if (!ref.avId || !relKey) {
        return { ok: false, error: t("ledger.relationInvalid") };
    }
    const check = await validateSelfRelationTargets({
        plugin,
        moduleId: active,
        ref: ref as any,
        columnKey: "renewed_to",
        keyID: relKey,
        ids: [targetID],
        sourceRowID: rowID,
    });
    if (!check.ok) {
        return { ok: false, error: check.error || t("ledger.relationInvalid") };
    }

    let fresh: { rows: any[]; columns?: Array<{ id?: string; type?: string }>; complete: boolean };
    try {
        fresh = await renderLedgerAll(ref.avId, 200);
    } catch (error) {
        return {
            ok: false,
            error: `${t("ledger.relationInvalid")}（${errMsg(error)}）`,
        };
    }
    if (!fresh.complete) {
        return { ok: false, error: t("ledger.loadIncomplete") };
    }
    const impact = previewRelationImpact({
        rows: fresh.rows,
        keyID: relKey,
        sourceRowID: rowID,
        targetIDs: [targetID],
        titleKeyID: ref.columns?.name,
        columns: (fresh.columns ?? []).map((column: any) => ({ id: String(column?.id ?? ""), type: column?.type })),
    });
    if (!impact.ok) {
        return { ok: false, error: impact.error || t("ledger.relationInvalid"), preview: impact };
    }
    if (impact.affected.length > 0 && !(await confirmImpact(impact))) {
        return { ok: false, cancelled: true, preview: impact };
    }

    // 确认框可能停留数秒：落盘前再挡一次并发删除/归档/跨库/成环变更。
    const finalCheck = await validateSelfRelationTargets({
        plugin,
        moduleId: active,
        ref: ref as any,
        columnKey: "renewed_to",
        keyID: relKey,
        ids: [targetID],
        sourceRowID: rowID,
    });
    if (!finalCheck.ok) {
        return { ok: false, error: finalCheck.error || t("ledger.relationInvalid"), preview: impact };
    }
    await setCellResilient({
        avID: ref.avId,
        keyID: relKey,
        itemID: rowID,
        value: { type: "relation", relation: { blockIDs: [targetID], contents: null } },
        plugin,
        moduleId: active,
        colKey: "renewed_to",
        ref,
        schemaCol: { key: "renewed_to", type: "relation" },
        requestOptions: {
            idempotencyKey: `ledger:renew-link:${rowID}:${targetID}`,
            retries: 1,
        },
    });
    return { ok: true, preview: impact };
}

export function renderRenewChainSection(options: RenewChainSectionOptions): void {
    if (typeof document === "undefined") return;
    const { body, row, rows, ref, active, plugin, t, DialogCls, showMessageFn, cellTextFn, onChainUpdated } = options;
    if (active !== "certs" || !ref.columns) return;
    const relKey = ref.columns.renewed_to;
    if (!relKey) return;

    const nameOf = (id: string) => {
        const r = rows.find((x) => x.itemID === id);
        return r ? String(cellTextFn(r.cells[ref.columns!.name])) : "?";
    };

    const forward = (row.cells[relKey]?.relation?.blockIDs ?? []) as string[];
    const backward = rows.filter((r) => ((r.cells[relKey]?.relation?.blockIDs ?? []) as string[]).includes(row.itemID));

    // GJ2：写入换证链前先展示受影响记录；取消时 0 写入。
    const confirmImpact = (preview: RelationImpactPreview) => new Promise<boolean>((resolve) => {
        if (typeof document === "undefined") { resolve(false); return; }
        const lines = preview.affected.slice(0, 12).map((entry) => {
            const kind = entry.direction === "forward"
                ? t("ledger.newCert")
                : entry.direction === "backward"
                    ? t("ledger.oldCert")
                    : t("field.renewed_to");
            return `<li><b>${esc(entry.title)}</b> <span class="ft__on-surface">${esc(kind)}</span></li>`;
        }).join("");
        const dlg = new DialogCls({
            title: t("ledger.renewImpactTitle"),
            content: `<div class="b3-dialog__content lv-dialog-col" id="lv-renew-impact">
                <div>${esc(t("ledger.renewImpactBody").replace("${n}", String(preview.affected.length)))}</div>
                <ul style="max-height:240px;overflow:auto;margin:8px 0 0;padding-left:18px;">${lines}</ul>
            </div>
            <div class="b3-dialog__action">
                <button class="b3-button b3-button--cancel" id="lv-renew-impact-cancel">${esc(t("cancel"))}</button>
                <button class="b3-button b3-button--text" id="lv-renew-impact-ok">${esc(t("ledger.renewImpactConfirm"))}</button>
            </div>`,
            width: "min(460px, 94vw)",
        });
        let settled = false;
        const finish = (value: boolean, destroy: boolean) => {
            if (settled) return;
            settled = true;
            if (destroy) dlg.destroy();
            resolve(value);
        };
        bindDialogA11y({ dlg, onClose: () => finish(false, false) });
        const cancelBtn = dlg.element.querySelector("#lv-renew-impact-cancel") as HTMLButtonElement | null;
        const okBtn = dlg.element.querySelector("#lv-renew-impact-ok") as HTMLButtonElement | null;
        if (cancelBtn) cancelBtn.onclick = () => finish(false, true);
        if (okBtn) okBtn.onclick = () => finish(true, true);
    });

    const linkBtn = () => {
        const isGuest = Boolean(plugin?.runtime?.guestModeActive);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "b3-button b3-button--outline lv-att-upload-btn";
        btn.textContent = t("ledger.linkNew");
        if (isGuest) {
            btn.disabled = true;
            btn.title = t("guest.writeBlocked");
        }
        btn.onclick = () => {
            if (plugin?.runtime?.guestModeActive) {
                showMessageFn(t("guest.writeBlocked"), 3500, "info");
                return;
            }
            const picker = new DialogCls({
                title: t("ledger.pickNew"),
                content: `<div class="b3-dialog__content lv-dialog-scroll-body" id="lv-pick-body"></div>`,
                width: "min(420px, 94vw)",
            });
            bindDialogA11y({ dlg: picker });
            const list = picker.element.querySelector("#lv-pick-body") as HTMLElement;
            for (const r of rows) {
                if (r.itemID === row.itemID) continue;
                const b = document.createElement("button");
                b.type = "button";
                b.className = "b3-button b3-button--text fn__block fn__text-left";
                const exp = ref.columns!.expiry ? cellTextFn(r.cells[ref.columns!.expiry]) : "";
                b.textContent = `${String(cellTextFn(r.cells[ref.columns!.name]))}${exp && exp !== "—" ? ` · ${exp}` : ""}`;
                b.onclick = async () => {
                    b.disabled = true;
                    try {
                        const linked = await linkRenewTarget({
                            rowID: row.itemID,
                            targetID: r.itemID,
                            ref,
                            active,
                            plugin,
                            t,
                            confirmImpact,
                        });
                        if (!linked.ok) {
                            if (!linked.cancelled) {
                                showMessageFn(linked.error || t("ledger.relationInvalid"), 6000, "error");
                            }
                            b.disabled = false;
                            return;
                        }
                        picker.destroy();
                        showMessageFn(t("ledger.linked").replace("${name}", String(cellTextFn(r.cells[ref.columns!.name]))), 2500, "info");
                        if (onChainUpdated) await onChainUpdated(row.itemID);
                    } catch (e) {
                        showMessageFn(t("ledger.renewLinkFailed").replace("${msg}", errMsg(e)), 6000, "error");
                        b.disabled = false;
                    }
                };
                list.appendChild(b);
            }
            if (!list.children.length) list.innerHTML = `<div class="ft__on-surface fn__text-center">${t("ledger.noOtherRows")}</div>`;
        };
        return btn;
    };

    if (forward.length === 0 && backward.length === 0) {
        body.appendChild(linkBtn());
        return;
    }

    const head = document.createElement("div");
    head.className = "ft__on-surface lv-dialog-sec-head";
    head.textContent = t("ledger.renewChain");
    body.appendChild(head);

    for (const id of forward) {
        const line = document.createElement("div");
        line.className = "lv-dialog-row-text";
        line.innerHTML = `${uiIcon("forward", "", 12)} <span>${esc(nameOf(id))} (${t("ledger.newCert")})</span>`;
        body.appendChild(line);
    }
    for (const r of backward) {
        const line = document.createElement("div");
        line.className = "lv-dialog-row-text";
        line.innerHTML = `${uiIcon("back", "", 12)} <span>${esc(String(cellTextFn(r.cells[ref.columns!.name])))} (${t("ledger.oldCert")})</span>`;
        body.appendChild(line);
    }
    body.appendChild(linkBtn());
}

export interface FavorsSyncSectionOptions {
    body: HTMLElement;
    row: any;
    ref: { avId?: string; columns?: Record<string, string> };
    active: string;
    plugin: any;
    t: (k: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    selectContentFn: (cell: any) => string | undefined;
    rawDateFn: (cell: any) => string;
}

export function renderFavorsSyncSection(options: FavorsSyncSectionOptions): void {
    if (typeof document === "undefined") return;
    const { body, row, ref, active, plugin, t, showMessageFn, selectContentFn, rawDateFn } = options;
    if (active !== "favors" || !ref.columns?.person) return;
    const personName = (row.cells[ref.columns.person]?.text?.content ?? "").trim();
    if (!personName) return;

    const synced = plugin.runtime?.favorSyncs?.[row.itemID];
    const head = document.createElement("div");
    head.className = "ft__on-surface lv-dialog-sec-head";
    head.textContent = t("ec15.title");
    body.appendChild(head);

    const isGuest = Boolean(plugin?.runtime?.guestModeActive);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "b3-button b3-button--outline lv-att-upload-btn";
    btn.textContent = synced ? t("ec15.again") : t("ec15.record");
    if (isGuest) {
        btn.disabled = true;
        btn.title = t("guest.writeBlocked");
    }

    btn.onclick = async () => {
        if (plugin?.runtime?.guestModeActive) {
            showMessageFn(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        btn.disabled = true;
        try {
            const { syncFavorExchangeSafely } = await import("@/libs/contact-picker");
            const dateVal = ref.columns!.date ? rawDateFn(row.cells[ref.columns!.date]) : "";
            const dir = selectContentFn(row.cells[ref.columns!.direction ?? ""]) ?? "";
            const cat = selectContentFn(row.cells[ref.columns!.category ?? ""]) ?? "";
            const amount = row.cells[ref.columns!.amount ?? ""]?.number;
            const amountNum = typeof amount?.content === "number" && amount.isNotEmpty !== false ? amount.content : undefined;
            const rowName = (row.cells[ref.columns!.name ?? ""]?.block?.content ?? row.cells[ref.columns!.name ?? ""]?.text?.content ?? "").trim();
            const rowNote = (row.cells[ref.columns!.note ?? ""]?.text?.content ?? "").trim();
            const noteText = [rowName, rowNote].filter(Boolean).join(" · ");

            const syncRes = await syncFavorExchangeSafely({
                personRaw: personName,
                direction: dir === "in" ? "in" : "out",
                amount: amountNum,
                category: cat || undefined,
                date: dateVal || undefined,
                note: noteText || undefined,
                externalRef: `favor:${row.itemID}`,
            });

            if (syncRes.mode === "missing") {
                showMessageFn(t("ledger.contactsMissing"), 5000, "info");
                btn.disabled = false;
                return;
            }
            if (!syncRes.ok || !syncRes.personDocId) {
                showMessageFn(t("ec15.failed").replace("${msg}", syncRes.error || "sync failed"), 6000, "error");
                btn.disabled = false;
                return;
            }

            plugin.runtime.favorSyncs = {
                ...(plugin.runtime.favorSyncs ?? {}),
                [row.itemID]: { docId: syncRes.personDocId, at: new Date().toISOString() },
            };
            await saveRuntime(plugin, plugin.runtime);
            showMessageFn(t("ec15.done").replace("${n}", syncRes.personName || personName).replace("${r}", "1"), 3000, "info");
            btn.disabled = false;
        } catch (e) {
            showMessageFn(t("ec15.failed").replace("${msg}", errMsg(e)), 6000, "error");
            btn.disabled = false;
        }
    };

    if (synced) {
        const tag = document.createElement("span");
        tag.className = "lv-caption lv-tx-accent lv-ml-8";
        tag.style.fontWeight = "normal";
        tag.textContent = t("ec15.synced");
        head.appendChild(tag);
    }

    body.appendChild(btn);
}

export interface RenderRowLogSectionOptions {
    body: HTMLElement;
    row: any;
    active: string;
    plugin?: any;
    isGuestReadOnly?: boolean;
    activityTarget?: ActivityTarget;
    t: (k: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    title: string;
    emptyText: string;
    addLabel: string;
    kind?: LogKind;
    /** 可选：区块标题矢量图标（仅卡片变体渲染）。 */
    icon?: UiIconName;
    /** 可选：以独立卡片承载标题/记录/新增表单（资产详情等宽布局使用）。 */
    card?: boolean;
    fields: { key: string; type: "date" | "number" | "text"; placeholder: string; width: number }[];
    load: () => Promise<Record<string, any>[]>;
    add: (vals: Record<string, string>) => Promise<boolean>;
    remove: (entry: Record<string, any>) => Promise<void>;
    format: (entry: Record<string, any>) => string;
}

export async function renderRowLogSection(options: RenderRowLogSectionOptions): Promise<void> {
    if (typeof document === "undefined") return;
    const { body, row, active, plugin, isGuestReadOnly, activityTarget, t, showMessageFn, title, emptyText, addLabel, kind, icon, card, fields, load, add, remove, format } = options;
    const isGuest = Boolean(isGuestReadOnly || plugin?.runtime?.guestModeActive);

    const host = card ? document.createElement("section") : body;
    if (card) {
        host.className = "lv-detail-card lv-detail-record-card";
        if (host.dataset) host.dataset.role = `asset-${kind ?? "log"}-section`;
        body.appendChild(host);
    }
    const section = document.createElement("div");
    if (card) section.className = "lv-detail-record-list";
    let loaded: Record<string, any>[] = [];
    let loadFailed = false;

    const render = () => {
        section.replaceChildren();
        for (const e of loaded) {
            const line = document.createElement("div");
            line.className = card ? "lv-dialog-row lv-dialog-row-text lv-detail-record-item" : "lv-dialog-row lv-dialog-row-text";
            line.style.gap = "6px";
            if (kind) {
                line.dataset.lvActivityId = rowLogActivityId(active, row.itemID, kind, e);
                if (line.dataset.lvActivityId === activityTarget?.activityId) markActivityLine(line);
            }
            const text = document.createElement("span");
            text.textContent = format(e);
            const del = document.createElement("button");
            del.type = "button";
            del.className = "b3-button b3-button--text lv-btn-text-sm";
            del.textContent = t("delete");
            if (isGuest) {
                del.disabled = true;
                del.title = t("guest.writeBlocked");
            }
            del.onclick = async () => {
                if (isGuestReadOnly || plugin?.runtime?.guestModeActive) {
                    showMessageFn(t("guest.writeBlocked"), 3500, "info");
                    return;
                }
                del.disabled = true;
                try {
                    await remove(e);
                } catch (err) {
                    showMessageFn(t("ledger.logDeleteFailed").replace("${msg}", errMsg(err)), 5000, "error");
                    del.disabled = false;
                    return;
                }
                loaded = loaded.filter((item) => item !== e);
                loadFailed = false;
                render();
                try {
                    loaded = await load();
                    render();
                } catch (err) {
                    loadFailed = true;
                    render();
                    showMessageFn(t("ledger.logReadFailed").replace("${msg}", errMsg(err)), 5000, "error");
                }
            };
            line.append(text, del);
            section.appendChild(line);
        }
        if (loadFailed) {
            const error = document.createElement("div");
            error.className = "ft__on-surface lv-tx-danger";
            error.textContent = t("ledger.logReadFailed");
            section.appendChild(error);
        } else if (loaded.length === 0) {
            const none = document.createElement("div");
            none.className = card ? "lv-detail-record-empty" : "ft__on-surface lv-caption";
            none.textContent = emptyText;
            section.appendChild(none);
        }
    };

    const head = document.createElement("div");
    head.className = card ? "ft__on-surface lv-dialog-sec-head lv-detail-record-head" : "ft__on-surface lv-dialog-sec-head";
    if (icon) {
        head.innerHTML = `${uiIcon(icon, "", 13)} <span>${esc(title)}</span>`;
    } else {
        head.textContent = title;
    }
    host.appendChild(head);
    host.appendChild(section);

    const form = document.createElement("div");
    form.className = card ? "lv-dialog-form-row lv-detail-record-form" : "lv-dialog-form-row";
    const inputs: Record<string, HTMLInputElement> = {};
    for (const f of fields) {
        const inp = document.createElement("input");
        inp.type = f.type;
        inp.className = card ? "b3-text-field lv-select-sm lv-detail-record-input" : "b3-text-field lv-select-sm";
        inp.placeholder = f.placeholder;
        if (card) {
            if (inp.dataset) inp.dataset.fieldType = f.type;
        } else {
            inp.style.width = `${f.width}px`;
        }
        inp.setAttribute("aria-label", f.placeholder || f.key);
        if (f.type === "date") inp.value = localDateKey(new Date());
        inp.onkeydown = (e: KeyboardEvent) => {
            if (e.key === "Enter" && !isImeComposing(e)) {
                e.preventDefault();
                if (isGuestReadOnly || plugin?.runtime?.guestModeActive) {
                    showMessageFn(t("guest.writeBlocked"), 3500, "info");
                    return;
                }
                addBtn.click();
            }
        };
        inputs[f.key] = inp;
        form.appendChild(inp);
    }
    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.className = card ? "b3-button b3-button--outline lv-btn-text-sm lv-detail-record-add" : "b3-button b3-button--outline lv-btn-text-sm";
    addBtn.textContent = addLabel;
    if (isGuest) {
        addBtn.disabled = true;
        addBtn.title = t("guest.writeBlocked");
    }
    addBtn.onclick = async () => {
        if (isGuestReadOnly || plugin?.runtime?.guestModeActive) {
            showMessageFn(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        if (addBtn.disabled) return;
        const vals = Object.fromEntries(Object.entries(inputs).map(([k, i]) => [k, i.value]));
        if (!vals.date) {
            showMessageFn(t("ledger.logInvalid"), 3000, "error");
            return;
        }
        addBtn.disabled = true;
        try {
            if (await add(vals)) {
                for (const i of Object.values(inputs)) i.value = "";
                loadFailed = false;
                try {
                    loaded = await load();
                } catch (err) {
                    loadFailed = true;
                    showMessageFn(t("ledger.logReadFailed").replace("${msg}", errMsg(err)), 5000, "error");
                }
                render();
            }
        } catch (err) {
            showMessageFn(t("ledger.logSaveFailed").replace("${msg}", errMsg(err)), 5000, "error");
        } finally {
            addBtn.disabled = false;
        }
    };
    form.appendChild(addBtn);
    host.appendChild(form);
    try {
        loaded = await load();
    } catch (err) {
        loadFailed = true;
        showMessageFn(t("ledger.logReadFailed").replace("${msg}", errMsg(err)), 5000, "error");
    }
    render();
}

export interface RenderDrawerQrSectionOptions {
    body: HTMLElement;
    row: any;
    ref: { avId?: string; docId?: string; columns?: Record<string, string> };
    active: string;
    t: (k: string) => string;
}

export function renderDrawerQrSection(options: RenderDrawerQrSectionOptions): void {
    if (typeof document === "undefined") return;
    const { body, row, ref, active, t } = options;
    const nameKey = ref.columns?.name;
    const nameVal = nameKey ? row.cells?.[nameKey] : undefined;
    const blockId = nameVal?.type === "block" ? nameVal.block?.id : undefined;
    const link = blockDeepLink(blockId || ref.docId || "");
    const wrap = document.createElement("div");
    wrap.className = active === "vehicles" ? "lv-qr-wrap lv-detail-wide" : "lv-qr-wrap";
    const head = document.createElement("p");
    head.className = "ft__on-surface lv-caption";
    head.style.margin = "0 0 6px";
    head.textContent = t("ledger.qrTitle");
    const rowEl = document.createElement("div");
    rowEl.className = "lv-dialog-row__left";
    const img = document.createElement("img");
    img.alt = "QR";
    img.className = "lv-qr-img";
    const hint = document.createElement("span");
    hint.className = "lv-caption fn__flex-1";
    hint.textContent = t("ledger.qrHint");
    rowEl.append(img, hint);
    wrap.append(head, rowEl);
    body.appendChild(wrap);
    generateQRDataUrl(link, 128).then((url) => { img.src = url; }).catch(() => { wrap.remove(); });
}

