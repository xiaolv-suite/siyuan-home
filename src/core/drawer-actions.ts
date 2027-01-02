/**
 * 台账详情抽屉更多操作菜单与快捷键动作绑定器（解耦抽取自 ledger.svelte，促进大文件瘦身）
 */

import { safeCopyText } from "@/libs/core/lv-window-bus";
import { formatAsTaskBlock } from "./block-capture";
import { confirm } from "@/libs/dialog";
import { notifyUndo } from "./undo-action";
import { buildDuplicateRowValues } from "./ledger-view-model";
import { localDateKey } from "./hub/rule";
import { homeInline } from "@/libs/notice";
import { getContactsBridge } from "@/libs/contact-picker";
import { renderEditableFormFields } from "./record-form";
import { validateMemberAvLinks } from "./members";
import { normalizeSelectValue } from "./avcell";
import { optLabel } from "./format";
import { canonicalSelectValue, liveSelectOptions, mergeSelectOptions } from "./select-options";
import { formatUserKernelError } from "./siyuan-transport";
import { loadHomeChunk } from "./home-chunks/loader";
import { sanitizeEmbedSqlParam } from "./text-guard";

const errMsg = (e: unknown) => formatUserKernelError(e);

/** 思源块 ID：`YYYYMMDDHHmmss-xxxxxxx`。任何要拼进 SQL / 块引用 / URL 的 ID 先过这个正则。 */
export const BLOCK_ID_RE = /^\d{14}-[0-9a-z]{7}$/i;

export interface BindDrawerMoreActionsOptions {
    dlg: any;
    row: any;
    cardTitle: string;
    cardDeepLink: string;
    cardRows: { key?: string; label: string; value: string }[];
    active: string;
    ref: { avId?: string; docId?: string; columns?: Record<string, string> };
    plugin?: any;
    t: (k: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    cellTextFn: (cell: any, key?: string) => string;
}

export function bindDrawerMoreActions(options: BindDrawerMoreActionsOptions): void {
    if (typeof document === "undefined") return;
    const { dlg, row, cardTitle, cardDeepLink, cardRows, active, ref, plugin, t, showMessageFn, cellTextFn } = options;

    const more = dlg.element.querySelector(".lv-detail-more") as HTMLDetailsElement | null;
    const closeMore = () => { if (more) more.open = false; };

    const getSafeCardData = async () => {
        const isGuest = Boolean(plugin?.runtime?.guestModeActive);
        const { redactSummaryFieldsForGuest, redactTextForGuest } = await import("./guest-redaction");
        return {
            safeTitle: redactTextForGuest(cardTitle, isGuest),
            safeRows: redactSummaryFieldsForGuest(cardRows, isGuest),
        };
    };

    const buildCard = async () => {
        const { safeTitle, safeRows } = await getSafeCardData();
        const { renderRecordCardPng } = await loadHomeChunk("io-tools");
        const blob = await renderRecordCardPng({
            title: safeTitle,
            moduleLabel: t(`module.${active}`) !== `module.${active}` ? t(`module.${active}`) : active,
            rows: safeRows,
            deepLink: cardDeepLink,
        });
        return { blob, safeTitle };
    };

    // 1. 复制为卡片图片 (PNG)
    const copyCardBtn = dlg.element.querySelector("#lv-detail-card-copy") as HTMLButtonElement | null;
    if (copyCardBtn) {
        copyCardBtn.onclick = async function (this: HTMLButtonElement) {
            closeMore();
            this.disabled = true;
            try {
                const { blob, safeTitle } = await buildCard();
                const { copyPngToClipboard, downloadPng } = await loadHomeChunk("io-tools");
                const ok = await copyPngToClipboard(blob);
                if (ok) showMessageFn(t("ledger.copyAsImageOk"), 2500, "info");
                else {
                    downloadPng(blob, `${safeTitle.slice(0, 20) || "lvhome"}.png`);
                    showMessageFn(t("ledger.copyAsImageFail"), 4000, "info");
                }
            } catch (e) {
                showMessageFn(t("ledger.copyAsImageFail").replace(": Downloaded instead", "") + ` (${errMsg(e)})`, 5000, "error");
            } finally {
                this.disabled = false;
            }
        };
    }

    // 2. 下载卡片 PNG
    const downloadCardBtn = dlg.element.querySelector("#lv-detail-card-png") as HTMLButtonElement | null;
    if (downloadCardBtn) {
        downloadCardBtn.onclick = async function (this: HTMLButtonElement) {
            closeMore();
            this.disabled = true;
            try {
                const { blob, safeTitle } = await buildCard();
                const { downloadPng } = await loadHomeChunk("io-tools");
                downloadPng(blob, `${safeTitle.slice(0, 20) || "lvhome"}.png`);
            } catch (e) {
                showMessageFn(t("ledger.copyAsImageFail").replace(": Downloaded instead", "") + ` (${errMsg(e)})`, 5000, "error");
            } finally {
                this.disabled = false;
            }
        };
    }

    // 3. 复制卡片纯文本（访客模式下强制走统一脱敏中间层）
    const copyTextBtn = dlg.element.querySelector("#lv-detail-card-text") as HTMLButtonElement | null;
    if (copyTextBtn) {
        copyTextBtn.onclick = async () => {
            closeMore();
            const isGuest = Boolean(plugin?.runtime?.guestModeActive);
            const { redactSummaryFieldsForGuest, redactTextForGuest } = await import("./guest-redaction");
            const safeRows = redactSummaryFieldsForGuest(cardRows, isGuest);
            const safeTitle = redactTextForGuest(cardTitle, isGuest);
            const text = safeRows.map((r) => `${r.label}: ${r.value}`).join("\n");
            try {
                if (!(await safeCopyText(`${safeTitle}\n${text}`))) throw new Error("clipboard unavailable");
                homeInline(copyTextBtn, t("ledger.copyAsTextOk"));
            } catch (e) {
                showMessageFn(t("ledger.copyAsImageFail") + ` (${errMsg(e)})`, 5000, "error");
            }
        };
    }

    // 4. 复制卡片脱敏文本
    const copyMaskedBtn = dlg.element.querySelector("#lv-detail-card-masked-text") as HTMLButtonElement | null;
    if (copyMaskedBtn) {
        copyMaskedBtn.onclick = async () => {
            closeMore();
            const { formatMaskedRecordText } = await import("./format");
            const text = formatMaskedRecordText(cardTitle, cardRows);
            try {
                if (!(await safeCopyText(text))) throw new Error("clipboard unavailable");
                homeInline(copyMaskedBtn, t("ledger.copyAsMaskedTextOk"));
            } catch (e) {
                showMessageFn(t("ledger.copyAsImageFail") + ` (${errMsg(e)})`, 5000, "error");
            }
        };
    }

    // 5. 复制思源块引用 ((blockId "title"))
    const copyRefBtn = dlg.element.querySelector("#lv-detail-copy-ref") as HTMLButtonElement | null;
    if (copyRefBtn) {
        copyRefBtn.onclick = async () => {
            closeMore();
            const blockRefText = `((${row.itemID} "${cardTitle}"))`;
            try {
                if (!(await safeCopyText(blockRefText))) throw new Error("clipboard unavailable");
                homeInline(copyRefBtn, t("ledger.blockRefCopied"));
            } catch (e) {
                showMessageFn(formatUserKernelError(e), 5000, "error");
            }
        };
    }

    // 6. 复制为思源任务清单块 - [ ] ((blockId "title"))
    const copyTaskBtn = dlg.element.querySelector("#lv-detail-copy-task") as HTMLButtonElement | null;
    if (copyTaskBtn) {
        copyTaskBtn.onclick = async () => {
            closeMore();
            const taskText = formatAsTaskBlock(cardTitle, undefined, row.itemID);
            try {
                if (!(await safeCopyText(taskText))) throw new Error("clipboard unavailable");
                homeInline(copyTaskBtn, t("ledger.taskBlockCopied"));
            } catch (e) {
                showMessageFn(formatUserKernelError(e), 5000, "error");
            }
        };
    }

    // 7. 推入小驴拾遗渐进阅读流
    const pushGleanBtn = dlg.element.querySelector("#lv-detail-push-glean") as HTMLButtonElement | null;
    if (pushGleanBtn) {
        pushGleanBtn.onclick = async () => {
            closeMore();
            try {
                const { pushToGleanReadingSafely } = await import("@/libs/ecosystem-bridge-kit");
                const { getHomeBridgeCallerProof } = await import("@/core/bridge-caller-proof");
                const res = await pushToGleanReadingSafely({
                    title: cardTitle,
                    module: active,
                    docId: ref.docId,
                    blockId: row.itemID,
                    summary: ref.columns?.note ? cellTextFn(row.cells?.[ref.columns.note], "note") : undefined,
                    callerProof: getHomeBridgeCallerProof(),
                });
                if (res.mode === "bridge") {
                    showMessageFn(t("ledger.pushToGleanSuccess"), 3500, "info");
                } else if (res.state === "unknown") {
                    showMessageFn(t("ledger.pushToGleanUnknown"), 5000, "error");
                } else {
                    if (!(await safeCopyText(res.text))) throw new Error("clipboard unavailable");
                    showMessageFn(t("ledger.pushToGleanFallback"), 3500, "info");
                }
            } catch (e) {
                showMessageFn(formatUserKernelError(e), 5000, "error");
            }
        };
    }

    // 8. 复制思源块嵌入 {{select * from blocks where id='blockId'}}
    const copyEmbedBtn = dlg.element.querySelector("#lv-detail-copy-embed") as HTMLButtonElement | null;
    if (copyEmbedBtn) {
        copyEmbedBtn.onclick = async () => {
            closeMore();
            // blockID 会拼进 SQL 字符串：只接受内核块 ID 形态，非法值拒绝复制（防注入）。
            if (!BLOCK_ID_RE.test(String(row.itemID ?? ""))) {
                showMessageFn(t("ledger.blockEmbedInvalid"), 3500, "error");
                return;
            }
            const blockEmbedText = `{{select * from blocks where id='${sanitizeEmbedSqlParam(String(row.itemID ?? ""))}'}}`;
            try {
                if (!(await safeCopyText(blockEmbedText))) throw new Error("clipboard unavailable");
                showMessageFn(t("ledger.blockEmbedCopied"), 2500, "info");
            } catch (e) {
                showMessageFn(formatUserKernelError(e), 5000, "error");
            }
        };
    }

    // 9. 沉淀至小驴人脉互动记录 (Epoch 6 跨插件联邦规范)
    const recordContactBtn = dlg.element.querySelector("#lv-detail-record-contact") as HTMLButtonElement | null;
    if (recordContactBtn) {
        recordContactBtn.onclick = async () => {
            closeMore();
            try {
                const { getContactsBridge, logContactInteractionSafely, openContactPicker, parseContactSnapshot } = await import("@/libs/contact-picker");
                const bridge = getContactsBridge();
                if (!bridge) {
                    showMessageFn(t("ledger.contactsMissing"), 4000, "info");
                    return;
                }
                const dateKey = ref.columns?.date ? cellTextFn(row.cells?.[ref.columns.date], "date") : localDateKey();
                const modName = t(`module.${active}`) !== `module.${active}` ? t(`module.${active}`) : active;
                const noteContent = `${modName} · ${cardTitle}`;

                let targetDocId: string | undefined;
                if (ref.columns?.contact) {
                    const snap = cellTextFn(row.cells?.[ref.columns.contact], "contact");
                    targetDocId = parseContactSnapshot(snap).docId;
                }
                if (!targetDocId && ref.columns?.member) {
                    const mId = row.cells?.[ref.columns.member]?.relation?.blockIDs?.[0];
                    const targetMember = (plugin.settings?.members ?? []).find((m: any) => m.avItemId === mId || m.id === mId);
                    if (targetMember?.contactSnapshot) {
                        targetDocId = parseContactSnapshot(targetMember.contactSnapshot).docId;
                    }
                }

                if (targetDocId) {
                    const ok = await logContactInteractionSafely({
                        personDocId: targetDocId,
                        date: dateKey,
                        note: noteContent,
                        ref: `home:ledger:${row.itemID}`,
                    });
                    if (ok) showMessageFn(t("ledger.contactInteractionRecorded"), 3000, "info");
                    else showMessageFn(t("ledger.contactInteractionFailed"), 4000, "error");
                } else {
                    openContactPicker({ showMessage: showMessageFn, t }, async (pickedSnapshot) => {
                        const parsed = parseContactSnapshot(pickedSnapshot);
                        if (!parsed.docId) return;
                        const ok = await logContactInteractionSafely({
                            personDocId: parsed.docId,
                            date: dateKey,
                            note: noteContent,
                            ref: `home:ledger:${row.itemID}`,
                        });
                        if (ok) showMessageFn(t("ledger.contactInteractionRecorded"), 3000, "info");
                        else showMessageFn(t("ledger.contactInteractionFailed"), 4000, "error");
                    });
                }
            } catch (e) {
                showMessageFn(formatUserKernelError(e), 5000, "error");
            }
        };
    }
}

export interface RenderDrawerEditModeOptions {
    body: HTMLElement;
    dlg: any;
    row: any;
    ref: { avId?: string; docId?: string; columns?: Record<string, string> };
    active: string;
    schemaCols: any[];
    plugin: any;
    t: (k: string) => string;
    rawFromValueFn: (type: string, cell: any) => any;
    /** 台账真实列清单（renderAttributeView 的 view.columns）：select 选项合并用 */
    avCols?: any[];
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    pickFromContactsFn?: (callback: (snapshot: string) => void) => void;
    onCancel: () => void;
    onReload: () => Promise<void>;
}

/** 渲染详情抽屉整行全量编辑表单模式，并处理修改比对与增量落盘事务 */
export function renderDrawerEditMode(options: RenderDrawerEditModeOptions): void {
    if (typeof document === "undefined") return;
    const {
        body,
        dlg,
        row,
        ref,
        active,
        schemaCols,
        plugin,
        t,
        rawFromValueFn,
        avCols = [],
        showMessageFn,
        pickFromContactsFn,
        onCancel,
        onReload,
    } = options;

    body.innerHTML = "";
    body.scrollTop = 0;
    const more = dlg.element.querySelector(".lv-detail-more") as HTMLDetailsElement | null;
    if (more) {
        more.open = false;
        more.hidden = true;
    }

    const inputs = renderEditableFormFields({
        container: body,
        active,
        schemaCols,
        columns: ref.columns!,
        rowCells: row.cells,
        members: plugin.settings?.members ?? [],
        t,
        rawFromValueFn,
        hasContactsBridge: Boolean(getContactsBridge()),
        onPickContact: pickFromContactsFn,
        avCols,
    });

    const errorBox = document.createElement("div");
    errorBox.className = "lv-record-error";
    errorBox.setAttribute("role", "alert");
    errorBox.style.display = "none";
    body.appendChild(errorBox);

    const save = dlg.element.querySelector("#lv-detail-edit") as HTMLButtonElement | null;
    if (save) save.textContent = t("save");
    const cancel = dlg.element.querySelector("#lv-detail-close") as HTMLButtonElement | null;
    if (cancel) {
        cancel.textContent = t("cancel");
        cancel.onclick = () => onCancel();
    }

    if (!save) return;
    save.onclick = async () => {
        if (save.disabled) return;
        if (plugin.runtime?.guestModeActive) {
            showMessageFn(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        save.disabled = true;
        if (cancel) cancel.disabled = true;
        errorBox.style.display = "none";
        const failed: string[] = [];
        let changed = 0;
        let personChanged = false;
        const personKeyID = ref.columns?.person;
        const previousFavorSync = plugin.runtime?.favorSyncs?.[row.itemID];
        const submitNonce = (() => {
            try { return crypto.randomUUID(); }
            catch { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; }
        })();

        try {
            // H1a：成员 relation 先整体校验，失效 avItemId 一律不写进台账（能按姓名唯一解析则替换）
            const memberLinkPlan = new Map<string, string[]>();
            for (const e of inputs) {
                if (e.type !== "relation" || e.colKey !== "member") continue;
                const raw = e.get();
                const linkIds = (Array.isArray(raw) ? raw.map(String) : raw ? [String(raw)] : []).filter(Boolean);
                const original = rawFromValueFn("relation", row.cells[e.keyID]);
                const originalIds = (Array.isArray(original) ? original.map(String) : []).filter(Boolean);
                // 只有会真正写回的成员字段才校验；未改动的旧值保持原样，不阻断其它字段保存
                if (JSON.stringify([...linkIds].sort()) === JSON.stringify([...originalIds].sort())) continue;
                const check = await validateMemberAvLinks(plugin, linkIds);
                if (!check.ok) {
                    errorBox.textContent = check.error || t("ledger.memberLinkInvalid");
                    errorBox.style.display = "block";
                    save.disabled = false;
                    if (cancel) cancel.disabled = false;
                    return;
                }
                memberLinkPlan.set(e.colKey, check.validIds);
            }

            // GJ3：资产层级改级前按全表校验，避免主机被改成配件父级或留下三层/环。
            if (active === "assets-real") {
                const tierInput = inputs.find((input) => input.colKey === "asset_tier");
                if (tierInput) {
                    const nextTier = tierInput.get();
                    const currentTier = rawFromValueFn("select", row.cells[tierInput.keyID]);
                    if (String(nextTier ?? "") !== String(currentTier ?? "")) {
                        if (!ref.avId) {
                            errorBox.textContent = t("ledger.assetLedgerIncomplete");
                            errorBox.style.display = "block";
                            save.disabled = false;
                            if (cancel) cancel.disabled = false;
                            return;
                        }
                        const { validateAssetAssignment } = await import("./asset-hierarchy");
                        const { renderLedgerAll } = await import("./siyuan");
                        const read = await renderLedgerAll(ref.avId!);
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
                                tier: tierInput.keyID,
                                parent: parentKeyID,
                                role: ref.columns?.accessory_role,
                            },
                            sourceRowID: row.itemID,
                            tier: nextTier as any,
                            parentID,
                        });
                        if (!read.complete || !check.ok) {
                            errorBox.textContent = !read.complete
                                ? t("ledger.assetLedgerIncomplete")
                                : (check.error || t("ledger.relationInvalid"));
                            errorBox.style.display = "block";
                            save.disabled = false;
                            if (cancel) cancel.disabled = false;
                            return;
                        }
                    }
                }
            }

            for (const e of inputs) {
                const effectiveType = e.colKey === "name" ? "block" : e.type;
                const rawValue = e.get();
                const orig = rawFromValueFn(effectiveType, row.cells[e.keyID]);
                // 防御：select 必须写回规范枚举键（而不是 combobox 的界面标签），自定义值原样保留。
                const schemaCol = schemaCols.find((c: any) => c.key === e.colKey);
                const knownOptions = e.type === "select"
                    ? mergeSelectOptions(schemaCol?.options, liveSelectOptions(avCols, e.keyID))
                    : [];
                const canonical = e.type === "select"
                    ? canonicalSelectValue(rawValue, knownOptions, (opt: string) => optLabel(t, e.colKey, opt))
                    : rawValue;
                const v = e.type === "select"
                    ? (normalizeSelectValue(canonical, { ...(schemaCol ?? { key: e.colKey, type: "select" }), options: knownOptions }, {
                        fallbackToDefault: String(canonical ?? "").trim() === "" && schemaCol?.default !== undefined,
                        preserveUnknown: true,
                        labelOf: (opt) => optLabel(t, e.colKey, opt),
                    }) ?? canonical)
                    : rawValue;
                const same = e.type === "checkbox"
                    ? v === orig
                    : e.type === "mSelect" || e.type === "relation"
                        ? JSON.stringify(Array.isArray(v) ? v : []) === JSON.stringify(Array.isArray(orig) ? orig : [])
                        : String(v) === String(orig);
                if (same) continue;

                try {
                    const { cellValue, extractPrimaryBlockBinding } = await import("./avcell");
                    const { setCellResilient } = await import("./siyuan");
                    const binding = effectiveType === "block"
                        ? extractPrimaryBlockBinding(row.cells[e.keyID], row.itemID)
                        : undefined;
                    const linkIds = e.colKey === "member" && memberLinkPlan.has(e.colKey)
                        ? memberLinkPlan.get(e.colKey)!
                        : (Array.isArray(v) ? v.map(String) : v ? [String(v)] : []).filter(Boolean);
                    const nextCell = e.type === "relation"
                        ? { type: "relation", relation: { blockIDs: linkIds, contents: null } }
                        : cellValue(effectiveType, v, {
                            itemID: row.itemID,
                            keyID: e.keyID,
                            ...(binding ? { isDetached: binding.isDetached, blockId: binding.blockId } : {}),
                            allowEmptyNumber: true,
                        });
                    const writeRes = await setCellResilient({
                        avID: ref.avId!,
                        keyID: e.keyID,
                        itemID: row.itemID,
                        value: nextCell,
                        plugin,
                        moduleId: active,
                        colKey: e.colKey,
                        ref: ref as any,
                        requestOptions: {
                            idempotencyKey: `ledger:detail-edit:${row.itemID}:${e.keyID}:${submitNonce}`,
                            retries: 1,
                        },
                    });
                    row.cells[writeRes.keyID] = nextCell;
                    changed++;
                    if (personKeyID && (e.keyID === personKeyID || writeRes.keyID === personKeyID)) personChanged = true;
                } catch {
                    failed.push(e.label);
                }
            }

            if (personChanged && previousFavorSync) {
                delete plugin.runtime.favorSyncs[row.itemID];
                try {
                    const { saveRuntime } = await import("./hub/runtime");
                    await saveRuntime(plugin, plugin.runtime);
                } catch (err) {
                    plugin.runtime.favorSyncs = { ...(plugin.runtime.favorSyncs ?? {}), [row.itemID]: previousFavorSync };
                    showMessageFn(t("ledger.saveFailed").replace("${msg}", errMsg(err)), 6000, "error");
                }
            }

            if (failed.length > 0) {
                if (changed > 0) {
                    await onReload();
                    try { await plugin.refreshHub?.([active]); } catch { /* soft */ }
                }
                errorBox.textContent = t("ledger.editSavePartial").replace("${fields}", failed.join(", "));
                errorBox.style.display = "block";
                save.disabled = false;
                if (cancel) cancel.disabled = false;
                return;
            }

            dlg.destroy();
            if (changed > 0) {
                await onReload();
                try { await plugin.refreshHub?.([active]); } catch { /* soft */ }
            }
            showMessageFn(t("ledger.editSaved"), 2500, "info");
        } catch (err) {
            showMessageFn(t("ledger.saveFailed").replace("${msg}", errMsg(err)), 6000, "error");
            save.disabled = false;
            if (cancel) cancel.disabled = false;
        }
    };
}

export interface RenderDrawerDocTemplatesOptions {
    body: HTMLElement;
    dlg: any;
    row: any;
    ref: { avId?: string; docId?: string; columns?: Record<string, string> };
    active: string;
    schemaCols: any[];
    plugin: any;
    t: (k: string) => string;
    cellTextFn: (cell: any, key?: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
}

/** 渲染详情抽屉支持的文档模板生成按钮群 */
export function renderDrawerDocTemplates(options: RenderDrawerDocTemplatesOptions): void {
    if (typeof document === "undefined") return;
    const { body, dlg, row, ref, active, schemaCols, plugin, t, cellTextFn, showMessageFn } = options;
    const tplList = ((plugin.schemaCatalog?.[active] as any)?.templates ?? []) as { key: string; nameKey: string; file: string }[];
    const isGuest = Boolean(plugin?.runtime?.guestModeActive);
    for (const tp of tplList) {
        const label = t(tp.nameKey) !== tp.nameKey ? t(tp.nameKey) : tp.key;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "b3-button b3-button--outline lv-att-upload-btn";
        btn.textContent = `${t("ledger.genDoc")} · ${label}`;
        if (isGuest) {
            btn.disabled = true;
            btn.title = t("guest.writeBlocked");
        }
        btn.onclick = async () => {
            if (plugin?.runtime?.guestModeActive) {
                showMessageFn(t("guest.writeBlocked"), 3500, "info");
                return;
            }
            try {
                const { getTemplate, renderTemplate, sanitizeDocTitle } = await import("./templates");
                const { createDocWithMd } = await import("./siyuan");
                const { queryDocBox } = await import("./sql-coalescer");
                const file = getTemplate(tp.file);
                if (!file) throw new Error("template missing: " + tp.file);
                const notebook = await queryDocBox(ref.docId!);
                if (!notebook) throw new Error("notebook not found for " + ref.docId);
                const vars: Record<string, string> = { name: String(cellTextFn(row.cells[ref.columns!.name])), date: localDateKey(new Date()) };
                for (const c of schemaCols) vars[c.key] = cellTextFn(row.cells[ref.columns![c.key]]);
                const title = sanitizeDocTitle(`${vars.name} · ${label} · ${vars.date}`);
                const rawRoot = String(plugin.settings?.rootPath || "/02-小驴管家").trim().replace(/\/+$/, "");
                const targetHPath = rawRoot ? `${rawRoot}/05-成长与其它/生成文书/${title}` : `/${title}`;
                const docId = await createDocWithMd(notebook, targetHPath, renderTemplate(file, vars));
                showMessageFn(t("ledger.genDocDone").replace("${title}", title), 3000, "info");
                dlg.destroy();
                plugin.showTabDocs?.(docId);
                notifyUndo({
                    t,
                    message: t("ledger.genDocDone").replace("${title}", title),
                    onUndo: async () => {
                        const { removeDoc } = await import("./siyuan");
                        await removeDoc(notebook, targetHPath);
                    },
                });
            } catch (e) {
                showMessageFn(t("ledger.genDocFailed").replace("${msg}", errMsg(e)), 6000, "error");
            }
        };
        body.appendChild(btn);
    }
}

export interface BindDrawerRowOperationsOptions {
    dlg: any;
    row: any;
    ref: { avId?: string; docId?: string; columns?: Record<string, string> };
    active: string;
    schemaCols: any[];
    plugin: any;
    t: (k: string) => string;
    cellTextFn: (cell: any, key?: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    openNewRecordFn: (initialForm?: Record<string, any>) => void;
    onReload: () => Promise<void>;
}

export { buildDuplicateRowValues };

/** 绑定详情抽屉底栏的“克隆副本”与“删除条目”及其级联清理事务 */
export function bindDrawerRowOperations(options: BindDrawerRowOperationsOptions): void {
    if (typeof document === "undefined") return;
    const { dlg, row, ref, active, schemaCols, plugin, t, cellTextFn, showMessageFn, openNewRecordFn, onReload } = options;

    const more = dlg.element.querySelector(".lv-detail-more") as HTMLDetailsElement | null;
    const dupBtn = dlg.element.querySelector("#lv-detail-duplicate") as HTMLButtonElement | null;
    if (dupBtn) {
        if (plugin.runtime?.guestModeActive) {
            dupBtn.disabled = true;
            dupBtn.title = t("guest.writeBlocked");
        }
        dupBtn.onclick = () => {
            if (more) more.open = false;
            if (plugin.runtime?.guestModeActive) {
                showMessageFn(t("guest.writeBlocked"), 3500, "info");
                return;
            }
            const copiedValues = buildDuplicateRowValues({
                row,
                columns: ref.columns,
                schemaCols,
                cellTextFn,
            });
            const rowName = (ref.columns?.name && cellTextFn(row.cells?.[ref.columns.name])) || "";
            dlg.destroy();
            openNewRecordFn(copiedValues);
            showMessageFn(t("ledger.duplicateSuccess").replace("${name}", copiedValues.name || rowName), 3000, "info");
        };
    }

    const delBtn = dlg.element.querySelector("#lv-detail-del") as HTMLButtonElement | null;
    if (delBtn) {
        if (plugin.runtime?.guestModeActive) {
            delBtn.disabled = true;
            delBtn.title = t("guest.writeBlocked");
        }
        delBtn.onclick = async () => {
            if (more) more.open = false;
            if (plugin.runtime?.guestModeActive) {
                showMessageFn(t("guest.writeBlocked"), 4000, "info");
                return;
            }
            const deletedTitle = (ref.columns?.name && cellTextFn(row.cells?.[ref.columns.name])) || t("ledger.detail");
            let followupErrors: string[] = [];
            let snapshots: Array<{ id: string; title?: string }> = [];
            try {
                const { snapshotAndDeleteLedgerRows } = await import("./trash");
                const delRes = await snapshotAndDeleteLedgerRows({
                    plugin,
                    moduleId: active,
                    ref: {
                        avId: ref.avId!,
                        docId: ref.docId,
                        notebook: (ref as any).notebook,
                        columns: ref.columns,
                    },
                    entries: [{ row, title: deletedTitle }],
                    idempotencyKey: `ledger:delete:${ref.avId!}:${row.itemID}:${Date.now()}`,
                    confirmReferenced: (summary) => new Promise<boolean>((resolve) => {
                        confirm(t("ledger.deleteRefTitle"), t("ledger.deleteRefBody").replace("${refs}", summary), () => resolve(true), () => resolve(false));
                    }),
                });
                if (delRes.cancelled) return;
                followupErrors = delRes.followupErrors;
                snapshots = delRes.snapshots ?? [];
            } catch (e) {
                showMessageFn(t("ledger.delFailed").replace("${msg}", errMsg(e)), 6000, "error");
                return;
            }
            dlg.destroy();
            try {
                await onReload();
                await plugin.refreshHub?.([active]);
            } catch (e) {
                followupErrors.push(errMsg(e));
            }
            if (followupErrors.length) showMessageFn(t("ledger.delFollowupFailed").replace("${msg}", followupErrors.join("; ")), 6000, "error");
            notifyUndo({
                t,
                message: t("ledger.delDone"),
                onUndo: async () => {
                    const { restoreTrashItem } = await import("./trash");
                    const undoErrors: string[] = [];
                    for (const snap of snapshots) {
                        const result = await restoreTrashItem(plugin, snap.id);
                        if (!result?.success) undoErrors.push(result?.error || snap.title || snap.id);
                    }
                    await onReload();
                    await plugin.refreshHub?.([active]);
                    if (undoErrors.length) throw new Error(undoErrors.join("; "));
                },
            });
        };
    }
}


