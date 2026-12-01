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
    } = options;
    const labelOf = (key: string) => (t(`field.${key}`) !== `field.${key}` ? t(`field.${key}`) : key);

    let ok = 0;
    let skippedExisting = 0;
    const failed: number[] = [];
    const partial: number[] = [];
    const pending: number[] = [];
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
                await appendAttributeViewDetachedBlocksWithValues(ref.avId!, chunk);
                ok += chunk.length;
            }
        }
    } else {
        for (let i = 0; i < plannedRows.length; i++) {
            const row = plannedRows[i];
            let created = false;
            try {
                const rowOperationKey = `${importOperationKey}:row:${i}`;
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
                if (e instanceof RowIdentityPendingError) pending.push(i + 1);
                else if (created) partial.push(i + 1);
                else failed.push(i + 1);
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

        const executePlannedRows = async (plannedRows: PlannedRow[], preSkipped = 0) => {
            try {
                const importOperationKey = `ledger-import:${active}:${file.name}:${file.size}:${file.lastModified}`;
                const { ok, failed, skippedExisting } = await executeCsvPlannedRows({
                    active,
                    ref,
                    schemaCols,
                    plugin,
                    t,
                    importOperationKey,
                    plannedRows,
                });
                if (onImportSuccess) await onImportSuccess();
                const totalSkip = preSkipped + skippedExisting;
                const failTxt = failed.length ? ` · ${t("ledger.importRowFail").replace("${n}", String(failed.length))}` : "";
                const msg = t("ledger.importDone")
                    .replace("${ok}", String(ok))
                    .replace("${skip}", String(totalSkip))
                    .replace("${n}", String(ok));
                showMessageFn(msg + failTxt, 4000, ok > 0 ? "info" : "error");
            } catch (e) {
                showMessageFn(String(e), 5000, "error");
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

        (dlg.element.querySelector("#lv-csvimp-close") as HTMLButtonElement).onclick = () => dlg.destroy();
        (dlg.element.querySelector("#lv-csvimp-start") as HTMLButtonElement).onclick = async (event: any) => {
            const startBtn = event.currentTarget as HTMLButtonElement;
            if (startBtn.disabled) return;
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
            dlg.destroy();

            confirm(
                t("ledger.importCsv"),
                t("ledger.importConfirm")
                    .replace("${n}", String(plan.rows.length))
                    .replace("${skip}", String(plan.skipped))
                    .replace("${warnings}", String(plan.rows.reduce((n, row) => n + row.warnings.length, 0))),
                () => executePlannedRows(plan.rows, plan.skipped),
            );
        };
    };
    input.click();
}
