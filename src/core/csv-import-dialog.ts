/**
 * CSV 批量导入向导弹窗（解耦抽取自 ledger.svelte，促进大文件瘦身）
 */

import { parseCsv } from "./csv";
import { decodeCsvBytes, planBillCsvImport, type ExistingBillRef } from "./bill-csv";
import { bindDialogA11y } from "./dialog-a11y";
import { planImport, guessMapping, type PlannedRow } from "./importer";
import {
    addDetachedRow,
    appendAttributeViewDetachedBlocksWithValues,
    assertAvRefBound,
    buildPrimaryBlockCell,
    idempotentAppendDetachedRows,
    MAX_AV_BATCH_SIZE,
    newSiYuanId,
    renderLedgerAll,
    setCellResilient,
    validateAvRowCells,
    RowIdentityPendingError,
} from "./siyuan";
import { cellValue } from "./avcell";
import { optLabel } from "./format";
import { confirm } from "@/libs/dialog";
import { localDateKey } from "./hub/rule";
import { isWriteResultUnknown } from "./siyuan-transport";

export interface CsvImportDialogOptions {
    active: string;
    ref: { avId?: string; columns?: Record<string, string> };
    schemaCols: any[];
    plugin?: any;
    t: (k: string) => string;
    DialogCls: any;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    onImportSuccess?: () => Promise<void>;
}

export function extractBillHashTag(row: PlannedRow): string | null {
    const directHash = (row as PlannedRow & { hash?: string }).hash;
    if (typeof directHash === "string" && /^[0-9a-f]{8,16}$/i.test(directHash.trim())) {
        return `[bill:#${directHash.trim().toLowerCase()}]`;
    }
    const noteCell = row.cells?.find((c) => c.key === "note")?.value;
    if (typeof noteCell === "string") {
        const m = noteCell.match(/\[bill:#([0-9a-f]{8,16})\]/i);
        if (m) return `[bill:#${m[1].toLowerCase()}]`;
    }
    return null;
}

export function normalizeBillExternalKey(raw: string): string {
    const m = String(raw ?? "").match(/\[bill:#([0-9a-f]{8,16})\]/i);
    return m ? `[bill:#${m[1].toLowerCase()}]` : raw;
}

export interface ExecuteCsvPlannedRowsOptions {
    active: string;
    ref: { avId?: string; avBlockId?: string; docId?: string; columns?: Record<string, string> };
    schemaCols: any[];
    plugin?: any;
    t: (k: string) => string;
    importOperationKey?: string;
    plannedRows: PlannedRow[];
    /** 重试批次：把每个计划行映射回原始 CSV 行号（1 基），回执展示原始行号。 */
    rowNumbers?: readonly number[];
}

export interface CsvImportReceipt {
    ok: number;
    failed: number[];
    partial: number[];
    pending: number[];
    skippedExisting: number;
}

/** 完整五态回执：ok / partial / pending / failed / skippedExisting。 */
export function formatCsvImportReceipt(receipt: CsvImportReceipt, t: (k: string) => string): string {
    const parts = [
        t("ledger.importDone")
            .replace("${ok}", String(receipt.ok))
            .replace("${skip}", String(receipt.skippedExisting))
            .replace("${n}", String(receipt.ok)),
    ];
    if (receipt.partial.length > 0) {
        parts.push(t("ledger.importPartial").replace("${n}", receipt.partial.join("、")));
    }
    if (receipt.pending.length > 0) {
        parts.push(t("ledger.importPending").replace("${n}", receipt.pending.join("、")));
    }
    if (receipt.failed.length > 0) {
        parts.push(t("ledger.importRowFail").replace("${n}", receipt.failed.join("、")));
    }
    return parts.join("；");
}

/** 只有确认未创建的 failed 行可安全重试；partial / pending 已可能落盘，必须人工核对。 */
export function csvImportRetryRows<T>(
    plannedRows: readonly T[],
    receipt: CsvImportReceipt,
    rowNumbers?: readonly number[],
): { rows: T[]; rowNumbers: number[] } {
    const numbers = rowNumbers ?? plannedRows.map((_, index) => index + 1);
    const byNumber = new Map<number, T>();
    numbers.forEach((number, index) => {
        const row = plannedRows[index];
        if (row !== undefined) byNumber.set(number, row);
    });
    const rows: T[] = [];
    const retryNumbers: number[] = [];
    for (const number of receipt.failed) {
        const row = byNumber.get(number);
        if (row === undefined) continue;
        rows.push(row);
        retryNumbers.push(number);
    }
    return { rows, rowNumbers: retryNumbers };
}

export function csvImportReceiptNeedsReview(receipt: CsvImportReceipt): boolean {
    return receipt.failed.length > 0 || receipt.partial.length > 0 || receipt.pending.length > 0;
}

export async function executeCsvPlannedRows(options: ExecuteCsvPlannedRowsOptions): Promise<{
    ok: number;
    failed: number[];
    partial: number[];
    pending: number[];
    skippedExisting: number;
}> {
    const {
        active,
        ref,
        schemaCols,
        plugin,
        t,
        plannedRows,
        importOperationKey = `ledger-import:${active}:manual`,
        rowNumbers,
    } = options;
    const rowNumberAt = (index: number) => rowNumbers?.[index] ?? index + 1;
    const labelOf = (key: string) => (t(`field.${key}`) !== `field.${key}` ? t(`field.${key}`) : key);

    let ok = 0;
    let skippedExisting = 0;
    const failed: number[] = [];
    const partial: number[] = [];
    const pending: number[] = [];
    const markRows = (from: number, count: number, target: number[]) => {
        for (let index = from; index < from + count; index++) target.push(rowNumberAt(index));
    };
    const markBatchFailure = (from: number, count: number, error: unknown) => {
        // 网络/超时导致响应丢失时写入可能已到达内核：标记 pending，绝不自动重试
        markRows(from, count, isWriteResultUnknown(error) ? pending : failed);
    };
    const neededColKeys = new Set<string>();
    for (const r of plannedRows) {
        for (const c of r.cells) neededColKeys.add(c.key);
    }
    const missingColKeys = [...neededColKeys].filter((k) => !ref.columns?.[k]);
    if (missingColKeys.length > 0 && ref.avId) {
        try {
            const { healColumnMapping } = await import("./provision-adoption");
            const healPlugin = plugin ?? {
                settings: { dbRefs: { [active]: ref } },
                schemaCatalog: { [active]: { columns: schemaCols } },
                i18nText: (k: string) => t(k),
            };
            for (const colKey of missingColKeys) {
                const healedId = await healColumnMapping(healPlugin, active, colKey);
                if (healedId) ref.columns = { ...(ref.columns ?? {}), [colKey]: healedId };
            }
        } catch { /* soft heal before batch import */ }
    }
    if (ref.columns?.name && plannedRows.length > 0) {
        const pkKeyId = ref.columns.name;
        const isBillBatch = plannedRows.some((r) => extractBillHashTag(r) !== null);
        const buildRowCells = (r: PlannedRow): Array<Record<string, any>> => {
            const itemID = newSiYuanId();
            const rowCells: Array<Record<string, any>> = [
                buildPrimaryBlockCell({ keyID: pkKeyId, itemID, content: r.name, includeRichNull: true }),
            ];
            for (const c of r.cells) {
                const colKeyId = ref.columns?.[c.key];
                if (!colKeyId || colKeyId === pkKeyId) continue;
                const val = cellValue(c.type, c.value) as Record<string, any> | null;
                if (val) rowCells.push({ ...val, keyID: colKeyId, itemID });
            }
            return rowCells;
        };
        if (isBillBatch) {
            const extKeyID = ref.columns.note ?? pkKeyId;
            try {
                const batchRes = await idempotentAppendDetachedRows({
                    dbRef: {
                        avId: ref.avId!,
                        avBlockId: ref.avBlockId,
                        docId: ref.docId,
                    },
                    extKeyID,
                    primaryKeyID: pkKeyId,
                    rows: plannedRows,
                    getExternalKey: (r) => {
                        const billTag = extractBillHashTag(r);
                        if (billTag) return billTag;
                        return r.name;
                    },
                    normalizeExistingKey: normalizeBillExternalKey,
                    toCells: buildRowCells,
                });
                ok = batchRes.inserted;
                skippedExisting = batchRes.skippedExisting;
            } catch (e) {
                markBatchFailure(0, plannedRows.length, e);
            }
        } else {
            if (ref.avBlockId) {
                await assertAvRefBound(ref);
            }
            const pendingCells = plannedRows.map((r) => {
                const cells = buildRowCells(r);
                validateAvRowCells(cells, pkKeyId);
                return cells;
            });
            for (let i = 0; i < pendingCells.length; i += MAX_AV_BATCH_SIZE) {
                const chunk = pendingCells.slice(i, i + MAX_AV_BATCH_SIZE);
                try {
                    await appendAttributeViewDetachedBlocksWithValues(ref.avId!, chunk);
                    ok += chunk.length;
                } catch (e) {
                    // 分批写入失败：已成功批次照常计数，本次批次按确定/不确定分别记 failed / pending；
                    // 其后尚未发送的分片确认没有请求发出，五态语义下记 failed 并进入重试队列，避免静默丢行
                    markBatchFailure(i, chunk.length, e);
                    markRows(i + chunk.length, pendingCells.length - (i + chunk.length), failed);
                    break;
                }
            }
        }
    } else {
        for (let i = 0; i < plannedRows.length; i++) {
            const row = plannedRows[i];
            let created = false;
            try {
                // 幂等键用原始 CSV 行号而非批次内索引：重试子集时同一行仍命中同一键，避免与其它行缓存碰撞
                const rowOperationKey = `${importOperationKey}:row:${rowNumberAt(i)}`;
                const itemID = await addDetachedRow(ref.avId!, row.name, {
                    idempotencyKey: rowOperationKey,
                    rowIdentity: { avID: ref.avId!, desiredItemID: newSiYuanId(), before: [], submitted: false },
                });
                created = true;
                for (const c of row.cells) {
                    const schemaCol = schemaCols.find((sc: any) => sc.key === c.key);
                    await setCellResilient({
                        avID: ref.avId!,
                        keyID: ref.columns?.[c.key],
                        itemID,
                        value: cellValue(c.type, c.value),
                        plugin,
                        moduleId: active,
                        colKey: c.key,
                        ref: ref as any,
                        schemaCol,
                        resolveName: labelOf,
                        requestOptions: {
                            idempotencyKey: `${rowOperationKey}:cell:${c.key}`,
                        },
                    });
                }
                ok++;
            } catch (e) {
                if (e instanceof RowIdentityPendingError || (!created && isWriteResultUnknown(e))) pending.push(rowNumberAt(i));
                else if (created) partial.push(rowNumberAt(i));
                else failed.push(rowNumberAt(i));
            }
        }
    }
    return { ok, failed, partial, pending, skippedExisting };
}

export function openCsvImportDialog(options: CsvImportDialogOptions): void {
    if (typeof document === "undefined") return;
    const { active, ref, schemaCols, plugin, t, DialogCls, showMessageFn, onImportSuccess } = options;
    if (!ref?.avId) return;

    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".csv,text/csv";
    input.style.display = "none";
    input.onchange = async () => {
        const file = input.files?.[0];
        if (!file) return;
        let rawText = "";
        let table: string[][];
        try {
            if (typeof file.arrayBuffer === "function") {
                rawText = decodeCsvBytes(await file.arrayBuffer());
            } else {
                rawText = await file.text();
            }
            table = parseCsv(rawText);
        } catch (e) {
            showMessageFn(t("ledger.importBadCsv") + ` (${e instanceof Error ? e.message : String(e)})`, 5000, "error");
            return;
        }
        if (table.length < 2) {
            showMessageFn(t("ledger.importBadCsv"), 5000, "error");
            return;
        }

        const labelOf = (key: string) => (t(`field.${key}`) !== `field.${key}` ? t(`field.${key}`) : key);

        let importBusy = false;
        let retryQueue: { rows: PlannedRow[]; rowNumbers: number[] } | null = null;
        const notify = (msg: string, timeout = 4000, type: "info" | "error" = "info") => {
            try {
                showMessageFn(msg, timeout, type);
            } catch {
                // 通知失败不得反转导入结果
            }
        };

        const retryNumbersFor = (rows: readonly PlannedRow[], rowNumbers?: readonly number[]): number[] =>
            rows.map((_, index) => rowNumbers?.[index] ?? index + 1);

        const executePlannedRows = async (
            plannedRows: PlannedRow[],
            preSkipped = 0,
            ui?: {
                dlg: any;
                statEl: HTMLElement;
                startBtn: HTMLButtonElement;
                closeBtn: HTMLButtonElement;
                selects: HTMLSelectElement[];
                rowNumbers?: readonly number[];
            },
        ) => {
            if (ui) {
                importBusy = true;
                ui.dlg.element.setAttribute("aria-busy", "true");
                ui.startBtn.disabled = true;
                ui.closeBtn.disabled = true;
                ui.statEl.classList.remove("lv-tx-danger");
                ui.statEl.classList.remove("lv-tx-warn");
                ui.statEl.textContent = "正在导入…";
                ui.selects.forEach((sel) => { sel.disabled = true; });
            }
            try {
                const importOperationKey = `ledger-import:${active}:${file.name}:${file.size}:${file.lastModified}`;
                const { ok, failed, partial, pending, skippedExisting } = await executeCsvPlannedRows({
                    active,
                    ref,
                    schemaCols,
                    plugin,
                    t,
                    importOperationKey,
                    plannedRows,
                    rowNumbers: ui?.rowNumbers,
                });
                const receipt: CsvImportReceipt = {
                    ok,
                    failed,
                    partial,
                    pending,
                    skippedExisting: preSkipped + skippedExisting,
                };
                if (onImportSuccess) {
                    try {
                        await onImportSuccess();
                    } catch (e) {
                        // 导入本身已成功，刷新失败必须单独回执，不能误报为整批导入失败
                        notify(
                            t("ledger.importRefreshFailed").replace("${msg}", e instanceof Error ? e.message : String(e)),
                            5000,
                            "error",
                        );
                    }
                }
                const msg = formatCsvImportReceipt(receipt, t);
                const needsReview = csvImportReceiptNeedsReview(receipt);
                if (ui) {
                    ui.statEl.textContent = msg;
                    ui.statEl.classList.toggle("lv-tx-warn", needsReview);
                    const retry = csvImportRetryRows(plannedRows, receipt, ui.rowNumbers);
                    retryQueue = retry.rows.length > 0 ? retry : null;
                    ui.startBtn.textContent = t("error.retry");
                    ui.startBtn.style.display = retryQueue ? "" : "none";
                    ui.startBtn.disabled = false;
                    ui.closeBtn.textContent = t("close");
                } else {
                    notify(msg, needsReview ? 8000 : 4000, needsReview ? "error" : "info");
                }
            } catch (e) {
                const msg = e instanceof Error ? e.message : String(e);
                if (ui) {
                    importBusy = false;
                    retryQueue = { rows: [...plannedRows], rowNumbers: retryNumbersFor(plannedRows, ui.rowNumbers) };
                    ui.statEl.textContent = msg;
                    ui.statEl.classList.add("lv-tx-danger");
                    ui.startBtn.textContent = t("error.retry");
                    ui.startBtn.style.display = "";
                    ui.startBtn.disabled = false;
                    ui.closeBtn.textContent = t("close");
                } else {
                    notify(msg, 5000, "error");
                }
            } finally {
                if (ui) {
                    ui.dlg.element.removeAttribute("aria-busy");
                    ui.closeBtn.disabled = false;
                    importBusy = false;
                }
            }
        };

        // 智能探测微信/支付宝账单 CSV 并自动去重
        let existingRefs: ExistingBillRef[] = [];
        try {
            const existingRead = await renderLedgerAll(ref.avId!);
            const cols = ref.columns ?? {};
            for (const er of existingRead.rows ?? []) {
                const name = cols.name ? String(er.cells?.[cols.name]?.block?.content ?? er.cells?.[cols.name]?.text?.content ?? "") : "";
                const note = cols.note ? String(er.cells?.[cols.note]?.text?.content ?? "") : "";
                const rawAmt = cols.amount ? er.cells?.[cols.amount]?.number?.content : undefined;
                const rawDate = cols.date ? er.cells?.[cols.date]?.date?.content : undefined;
                const date = typeof rawDate === "number" && rawDate > 0 ? localDateKey(new Date(rawDate)) : (typeof rawDate === "string" ? rawDate.slice(0, 10) : "");
                existingRefs.push({
                    name: name || undefined,
                    note: note || undefined,
                    amount: typeof rawAmt === "number" ? rawAmt : undefined,
                    date: date || undefined,
                });
            }
        } catch { /* soft dedupe fallback */ }

        const billPlan = planBillCsvImport(rawText, existingRefs, { targetModule: active });
        if (billPlan) {
            const platformName = billPlan.platform === "wechat" ? t("ledger.billPlatformWechat") : t("ledger.billPlatformAlipay");
            const summaryMsg = t("ledger.billImportSummary")
                .replace("${platform}", platformName)
                .replace("${total}", String(billPlan.totalDataRows))
                .replace("${newCount}", String(billPlan.rows.length))
                .replace("${dupCount}", String(billPlan.skippedDuplicates))
                .replace("${skipCount}", String(billPlan.skippedNonExpense + billPlan.skippedClosed));

            if (billPlan.rows.length === 0) {
                showMessageFn(summaryMsg, 5000, "info");
                return;
            }

            confirm(
                `${t("ledger.importCsv")} · ${platformName}`,
                summaryMsg,
                () => executePlannedRows(billPlan.rows, billPlan.skippedDuplicates + billPlan.skippedNonExpense + billPlan.skippedClosed),
            );
            return;
        }

        const headers = table[0];
        let mapping = guessMapping(headers, schemaCols, labelOf);

        const dlg = new DialogCls({
            title: t("ledger.importCsv"),
            content: `<div class="b3-dialog__content lv-dialog-scroll-body" id="lv-csvimp-body">
<p class="lv-caption ft__on-surface">${t("ledger.importMapHint").replace("${file}", file.name).replace("${n}", String(table.length - 1))}</p>
<div id="lv-csvimp-map"></div></div>
<div class="b3-dialog__action"><span class="lv-caption fn__flex-1" id="lv-csvimp-stat"></span><button class="b3-button b3-button--cancel" id="lv-csvimp-close">${t("cancel")}</button><button class="b3-button" id="lv-csvimp-start">${t("ledger.importStart")}</button></div>`,
            width: "min(560px, 94vw)",
        });

        bindDialogA11y({ dlg });
        // 执行期间（含 Esc/遮罩关闭）保留映射上下文，直到导入真正结束
        const destroyCsvDialog = dlg.destroy.bind(dlg);
        dlg.destroy = () => {
            if (!importBusy) destroyCsvDialog();
        };
        const mapBox = dlg.element.querySelector("#lv-csvimp-map") as HTMLElement;
        const selects: HTMLSelectElement[] = [];
        headers.forEach((h, i) => {
            const line = document.createElement("div");
            line.className = "lv-csv-map-line";
            const label = document.createElement("span");
            label.textContent = h || `#${i + 1}`;
            const sel = document.createElement("select");
            sel.className = "b3-select";
            sel.add(new Option(t("ledger.importSkip"), ""));
            for (const c of schemaCols) sel.add(new Option(labelOf(c.key), c.key));
            sel.value = mapping[i] ?? "";
            selects.push(sel);
            line.append(label, sel);
            mapBox.appendChild(line);
        });

        const closeBtn = dlg.element.querySelector("#lv-csvimp-close") as HTMLButtonElement;
        const startBtn = dlg.element.querySelector("#lv-csvimp-start") as HTMLButtonElement;
        const statEl = dlg.element.querySelector("#lv-csvimp-stat") as HTMLElement;
        closeBtn.onclick = () => {
            if (!importBusy) dlg.destroy();
        };
        startBtn.onclick = async () => {
            if (importBusy || startBtn.disabled) return;
            // 执行结束后保留列映射上下文：仅在用户主动关闭时销毁弹窗
            if (retryQueue) {
                const queue = retryQueue;
                retryQueue = null;
                await executePlannedRows(queue.rows, 0, {
                    dlg,
                    statEl,
                    startBtn,
                    closeBtn,
                    selects,
                    rowNumbers: queue.rowNumbers,
                });
                return;
            }
            mapping = Object.fromEntries(selects.map((s, i) => [i, s.value || undefined]));
            const mappedCount = Object.values(mapping).filter(Boolean).length;
            if (mappedCount === 0) {
                showMessageFn(t("ledger.importNoMap"), 4000, "error");
                return;
            }
            const plan = planImport(table, mapping, schemaCols, "name", {
                labelOf: (colKey, opt) => optLabel(t, colKey, opt),
                fillDefaults: true,
            });
            if (plan.rows.length === 0) {
                showMessageFn(t("ledger.importNoRows"), 4000, "error");
                return;
            }
            startBtn.disabled = true;
            confirm(
                t("ledger.importCsv"),
                t("ledger.importConfirm")
                    .replace("${n}", String(plan.rows.length))
                    .replace("${skip}", String(plan.skipped))
                    .replace("${warnings}", String(plan.rows.reduce((n, row) => n + row.warnings.length, 0))),
                () => {
                    void executePlannedRows(plan.rows, plan.skipped, {
                        dlg,
                        statEl,
                        startBtn,
                        closeBtn,
                        selects,
                    });
                },
                () => {
                    if (!importBusy) startBtn.disabled = false;
                },
            );
        };
    };
    input.click();
}
