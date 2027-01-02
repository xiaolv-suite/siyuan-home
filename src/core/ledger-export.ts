/**
 * 台账数据导出、归档清单生成与实物标签打印引擎（解耦抽取自 ledger.svelte，促进大文件瘦身）
 */

import { formatUserKernelError } from "@/core/siyuan-transport";
import { buildCsv } from "./csv";
import { blockDeepLink, generateQRDataUrl } from "./qr";
import { confirm } from "@/libs/dialog";
import { localDateKey } from "./hub/rule";
import { canGuestAccessModule, redactFieldForGuest, redactMembersForGuest, redactTextForGuest } from "./guest-redaction";
import { isHealthPrivacyModule, maskHealthExportCell } from "./health-privacy";
import { formatVitalReadingText, normalizeVitalReading, type VitalReading } from "./vitals";
import { bindDialogA11y } from "./dialog-a11y";

function tr(t: ((k: string) => string) | undefined, key: string, fallback: string): string {
    try {
        const value = typeof t === "function" ? t(key) : "";
        return typeof value === "string" && value && value !== key ? value : fallback;
    } catch {
        return fallback;
    }
}

/** 收集某条健康台账行挂载的体征读数（rowlogs key = `${avId}|${rowId}`，旧键由 normalizeVitalReading 兼容） */
export function collectRowVitals(
    rowLogs: Record<string, any> | undefined,
    avId: string | undefined,
    rowId: string,
): VitalReading[] {
    if (!rowLogs || typeof rowLogs !== "object" || !avId || !rowId) return [];
    const group = rowLogs[`${avId}|${rowId}`];
    const raw = group && typeof group === "object" ? (group as Record<string, unknown>).vitals : undefined;
    if (!Array.isArray(raw)) return [];
    const out: VitalReading[] = [];
    for (const entry of raw) {
        const normalized = normalizeVitalReading(entry);
        if (normalized) out.push(normalized);
    }
    return out;
}

/** 单行体征导出文本：默认只保留条数/日期/类型并遮盖读数；includeDetails=true 才输出原值/脉搏/备注 */
export function formatRowVitalsForExport(
    readings: readonly VitalReading[],
    options: { includeDetails?: boolean; t?: (k: string) => string } = {},
): string {
    if (readings.length === 0) return "";
    const { includeDetails = false, t } = options;
    const rawCount = t?.("vitals.countLabel");
    const countLabel = (rawCount && rawCount !== "vitals.countLabel" ? rawCount : "${n} vital reading(s)")
        .replace("${n}", String(readings.length));
    const lines = readings.map((reading) => formatVitalReadingText(reading, { includeDetails, t }));
    return `${countLabel}: ${lines.join("; ")}`;
}

export const HIGH_CONSEQUENCE_MODULES = new Set([
    "health",
    "parenting",
    "certs",
    "insurance",
    "assets-real",
    "assets-virtual",
    "contracts",
    "medicine",
    "schooling",
]);

export interface ExportCsvOptions {
    sourceRef?: { avId?: string; columns?: Record<string, string> };
    moduleId: string;
    searchText: string;
    sortKey?: string;
    sortAsc: boolean;
    schemaCatalog?: Record<string, any>;
    guestModeActive?: boolean;
    t: (k: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    renderLedgerAllFn: (avId: string) => Promise<{ complete: boolean; rows: any[] }>;
    cellTextFn: (cell: any, key?: string, raw?: boolean) => string;
    rowMatchesSearchFn: (row: any, q: string, columns?: Record<string, string>) => boolean;
    sortRowsFn: (rows: any[], sortField?: string, ascending?: boolean, sortType?: string) => any[];
    /** 健康导出「脱敏 / 包含明细」选择弹窗宿主（缺省时只走脱敏导出） */
    DialogCls?: new (options: { title: string; content: string; width?: string }) => { element: any; destroy: () => void };
    /** 健康台账导出时读取 rowlogs（含 vitals）；缺省时 CSV 不追加体征列 */
    loadRowLogsFn?: () => Promise<Record<string, any>>;
    /** 测试/低层调用可直接传入已加载 rowlogs */
    rowLogs?: Record<string, any>;
}

export interface BuildLedgerCsvOptions {
    moduleId: string;
    columns: Record<string, string>;
    rows: any[];
    schemaCatalog?: Record<string, any>;
    guestModeActive?: boolean;
    /** 本人主动选择「包含健康明细」后为 true */
    includeHealthDetails?: boolean;
    t: (k: string) => string;
    cellTextFn: (cell: any, key?: string, raw?: boolean) => string;
    /** 健康模块：rowlogs 与对应台账 avId（传入时在 CSV 末尾追加「体征记录」列，旧列顺序不变） */
    rowLogs?: Record<string, any>;
    avId?: string;
}

/**
 * 组装台账 CSV 文本（纯函数，只读入参）：健康/育儿模块默认遮盖病名、检查详情与附件，
 * 只有显式 includeHealthDetails 才输出明细；取消导出不会改写任何原记录。
 */
export function buildLedgerCsv(options: BuildLedgerCsvOptions): string {
    const {
        moduleId,
        columns,
        rows,
        schemaCatalog,
        guestModeActive = false,
        includeHealthDetails = false,
        t,
        cellTextFn,
    } = options;
    const cols = (schemaCatalog?.[moduleId]?.columns ?? []).filter((c: any) => columns[c.key]);
    const label = (c: any) => (t(`field.${c.key}`) !== `field.${c.key}` ? t(`field.${c.key}`) : c.key);
    const maskDetails = isHealthPrivacyModule(moduleId) && !includeHealthDetails;
    // 健康台账：仅在传入 rowlogs 时追加末列「体征记录」，既有列/顺序/行数完全不变（旧版本读新导出可忽略未知列）
    const withVitals = moduleId === "health" && options.rowLogs !== undefined;
    const head = [...cols.map(label), ...(withVitals ? [t("vitals.csvHeader")] : [])];
    return buildCsv(
        head,
        rows.map((r) => {
            const cells = cols.map((c: any) => {
                const rawCell = r.cells?.[columns[c.key]];
                const formatted = cellTextFn(rawCell, c.key, !guestModeActive);
                const masked = maskHealthExportCell(moduleId, c.key, formatted, {
                    includeDetails: !maskDetails,
                    t,
                    attachmentCount: Array.isArray(rawCell?.mAsset) ? rawCell.mAsset.length : 0,
                });
                return guestModeActive ? String(redactFieldForGuest(c.key, masked, true)) : masked;
            });
            if (withVitals) {
                const readings = collectRowVitals(options.rowLogs, options.avId, r.itemID);
                cells.push(formatRowVitalsForExport(readings, { includeDetails: includeHealthDetails, t }));
            }
            return cells;
        }),
    );
}

/** 健康台账导出选择：默认脱敏；「包含健康明细」需本人主动点击；取消零写入 */
export function openHealthExportChoice(options: {
    t: (k: string) => string;
    DialogCls?: ExportCsvOptions["DialogCls"];
    onMasked: () => void | Promise<void>;
    onFull: () => void | Promise<void>;
    onCancel?: () => void | Promise<void>;
}): void {
    const { t, DialogCls, onMasked, onFull, onCancel } = options;
    if (typeof document === "undefined") return;
    if (!DialogCls) {
        // 没有弹窗宿主时宁可脱敏导出，也绝不静默输出健康明细。
        void onMasked();
        return;
    }
    const dlg = new DialogCls({
        title: t("privacy.exportTitle"),
        content: `<div class="b3-dialog__content lv-dialog-col">
  <p class="b3-label">${t("privacy.exportBody")}</p>
  <p class="b3-label__text ft__secondary">${t("privacy.exportHint")}</p>
</div>
<div class="b3-dialog__action">
  <button class="b3-button b3-button--cancel" id="lv-health-export-cancel">${t("cancel")}</button>
  <button class="b3-button b3-button--outline" id="lv-health-export-full">${t("privacy.exportFullBtn")}</button>
  <button class="b3-button" id="lv-health-export-masked">${t("privacy.exportMaskedBtn")}</button>
</div>`,
        width: "min(460px, 94vw)",
    });
    bindDialogA11y({ dlg });
    const bind = (selector: string, fn: () => void | Promise<void>) => {
        const el = dlg.element?.querySelector?.(selector) as HTMLButtonElement | null;
        if (el) el.onclick = () => { dlg.destroy(); return fn(); };
    };
    bind("#lv-health-export-cancel", () => onCancel?.());
    bind("#lv-health-export-masked", onMasked);
    bind("#lv-health-export-full", onFull);
}


export async function exportLedgerCsv(options: ExportCsvOptions): Promise<void> {
    if (typeof document === "undefined") return;
    const {
        sourceRef,
        moduleId,
        searchText,
        sortKey,
        sortAsc,
        schemaCatalog,
        guestModeActive = false,
        t,
        showMessageFn,
        renderLedgerAllFn,
        cellTextFn,
        rowMatchesSearchFn,
        sortRowsFn,
    } = options;

    if (!sourceRef?.columns || !sourceRef.avId) return;
    if (!canGuestAccessModule(moduleId, guestModeActive)) {
        showMessageFn(t("guest.writeBlocked"), 3500, "info");
        return;
    }
    const query = searchText.trim().toLowerCase();
    const sortField = sortKey ? sourceRef.columns[sortKey] : undefined;

    const download = async (includeHealthDetails: boolean) => {
        try {
            const all = await renderLedgerAllFn(sourceRef.avId!);
            if (!all.complete) {
                showMessageFn(t("ledger.loadIncomplete"), 5000, "error");
                return;
            }
            let list = all.rows;
            if (query) list = list.filter((r) => rowMatchesSearchFn(r, query, sourceRef.columns));
            const sortType = sortKey ? schemaCatalog?.[moduleId]?.columns?.find((column: any) => column.key === sortKey)?.type : undefined;
            list = sortRowsFn(list, sortField, sortAsc, sortType);

            let rowLogs: Record<string, any> | undefined;
            if (moduleId === "health") {
                if (options.rowLogs) rowLogs = options.rowLogs;
                else if (options.loadRowLogsFn) {
                    try { rowLogs = await options.loadRowLogsFn(); } catch { rowLogs = {}; }
                }
            }
            const csv = buildLedgerCsv({
                moduleId,
                columns: sourceRef.columns,
                rows: list,
                schemaCatalog,
                guestModeActive,
                includeHealthDetails,
                t,
                cellTextFn,
                ...(rowLogs !== undefined ? { rowLogs, avId: sourceRef.avId } : {}),
            });
            const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            const moduleTitle = t(`module.${moduleId}`) !== `module.${moduleId}` ? t(`module.${moduleId}`) : moduleId;
            a.download = `小驴管家-${moduleTitle}-${localDateKey(new Date())}.csv`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 0);
            const exportFallback = `${moduleTitle} CSV 导出完成`;
            const exportDoneText = isHealthPrivacyModule(moduleId)
                ? tr(t, includeHealthDetails ? "privacy.exportFullDone" : "privacy.exportMaskedDone", exportFallback)
                : tr(t, "ledger.exportCsvDone", exportFallback);
            showMessageFn(exportDoneText, 2500, "info");
        } catch (e) {
            showMessageFn(t("ledger.readFailed").replace("${msg}", formatUserKernelError(e)), 5000, "error");
        }
    };

    // GJ4：健康/育儿台账默认脱敏，只有本人主动点「包含健康明细」才导出原文；取消是纯 no-op。
    if (isHealthPrivacyModule(moduleId)) {
        if (!options.DialogCls) {
            // 无弹窗宿主（低层/测试）时直接 await 脱敏导出，避免悬空 Promise 与竞态。
            await download(false);
            return;
        }
        openHealthExportChoice({
            t,
            DialogCls: options.DialogCls,
            onMasked: () => download(false),
            onFull: () => download(true),
        });
        return;
    }

    if (HIGH_CONSEQUENCE_MODULES.has(moduleId)) {
        confirm(
            t("ledger.exportSensitiveTitle"),
            t("ledger.exportSensitiveBody").replace("${module}", t(`module.${moduleId}`)),
            () => { void download(false); }
        );
        return;
    }
    await download(false);
}

/** 仅将用户选中的行导出为独立 CSV（CAND-18 / POOL-FEAT-14）：健康明细同样默认遮盖 */
export function exportSelectedRowsToCsv(options: {
    rows: any[];
    moduleId: string;
    sourceRef: { avId?: string; columns?: Record<string, string> };
    schemaCatalog?: Record<string, any>;
    guestModeActive?: boolean;
    t: (k: string) => string;
    cellTextFn: (cell: any, key?: string, raw?: boolean) => string;
    /** 健康模块已选行导出：传入 rowlogs 才追加体征列（保持默认脱敏） */
    rowLogs?: Record<string, any>;
}): void {
    if (typeof document === "undefined" || !options.sourceRef?.columns) return;
    const { rows, moduleId, sourceRef, schemaCatalog, guestModeActive = false, t, cellTextFn } = options;
    if (!canGuestAccessModule(moduleId, guestModeActive)) return;
    const csv = buildLedgerCsv({
        moduleId,
        columns: sourceRef.columns,
        rows,
        schemaCatalog,
        guestModeActive,
        includeHealthDetails: false,
        t,
        cellTextFn,
        ...(moduleId === "health" && options.rowLogs !== undefined ? { rowLogs: options.rowLogs, avId: sourceRef.avId } : {}),
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    const moduleTitle = t(`module.${moduleId}`) !== `module.${moduleId}` ? t(`module.${moduleId}`) : moduleId;
    a.download = `小驴管家-${moduleTitle}-已选${rows.length}项-${localDateKey(new Date())}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 0);
}

export interface ExportArchiveManifestOptions {
    sourceRef?: { avId?: string; columns?: Record<string, string> };
    moduleId: string;
    members?: Array<{ avItemId?: string; name: string }>;
    guestModeActive?: boolean;
    t: (k: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    renderLedgerAllFn: (avId: string) => Promise<{ complete: boolean; rows: any[] }>;
    cellTextFn: (cell: any, key?: string) => string;
    /** 健康/育儿归档的脱敏/包含明细选择弹窗宿主（缺省时只走脱敏） */
    DialogCls?: ExportCsvOptions["DialogCls"];
    /** 健康归档时读取 rowlogs（含 vitals） */
    loadRowLogsFn?: () => Promise<Record<string, any>>;
    rowLogs?: Record<string, any>;
}

export async function exportArchiveManifestFile(options: ExportArchiveManifestOptions): Promise<void> {
    if (typeof document === "undefined") return;
    const {
        sourceRef,
        moduleId,
        members = [],
        guestModeActive = false,
        t,
        showMessageFn,
        renderLedgerAllFn,
        cellTextFn,
    } = options;

    if (!sourceRef?.columns || !sourceRef.avId) return;
    const attCol = sourceRef.columns.attachments;
    if (!attCol) {
        showMessageFn(t("ledger.exportArchiveNoAttCol"), 4000, "info");
        return;
    }

    const run = async (includeHealthDetails: boolean) => {
        try {
            const all = await renderLedgerAllFn(sourceRef.avId!);
            if (!all.complete) {
                showMessageFn(t("ledger.loadIncomplete"), 5000, "error");
                return;
            }

            const { buildArchiveManifest, formatArchiveManifestMarkdown, formatArchiveManifestTableMarkdown } = await import("./archive");
            const safeMembers = redactMembersForGuest(members as any, guestModeActive);
            const memberMap = new Map(safeMembers.map((m) => [m.avItemId, m.name]));
            const privacyModule = isHealthPrivacyModule(moduleId);
            const maskDetails = privacyModule && !includeHealthDetails;

            const records = all.rows.map((row) => {
                const rawTitle = sourceRef.columns?.name ? cellTextFn(row.cells?.[sourceRef.columns.name]) : "未命名记录";
                const title = redactTextForGuest(rawTitle, guestModeActive);
                const memId = sourceRef.columns?.member ? String(row.cells?.[sourceRef.columns.member]?.relation?.blockIDs?.[0] ?? "") : "";
                const memberName = memId ? (memberMap.get(memId) ?? "") : "";
                const rawAssets = row.cells?.[attCol]?.mAsset ?? [];
                // GJ4：健康/育儿归档默认不输出附件名与路径，只保留「已隐藏附件 N」占位与总数；主动选含明细才出原文。
                const attList = maskDetails
                    ? rawAssets.map((_: any, index: number) => ({ name: `${t("privacy.exportMasked")} ${index + 1}`, content: "" }))
                    : rawAssets;
                return {
                    id: row.itemID,
                    module: moduleId,
                    title,
                    memberName,
                    date: sourceRef.columns?.date ? cellTextFn(row.cells?.[sourceRef.columns.date]) : undefined,
                    expiry: sourceRef.columns?.expiry ? cellTextFn(row.cells?.[sourceRef.columns.expiry]) : undefined,
                    attachments: attList,
                };
            }).filter((r) => r.attachments.length > 0);

            let rowLogs: Record<string, any> | undefined;
            let vitalsReadings: VitalReading[] = [];
            if (moduleId === "health") {
                if (options.rowLogs) rowLogs = options.rowLogs;
                else if (options.loadRowLogsFn) {
                    try { rowLogs = await options.loadRowLogsFn(); } catch { rowLogs = {}; }
                }
                if (rowLogs) {
                    for (const row of all.rows) vitalsReadings.push(...collectRowVitals(rowLogs, sourceRef.avId, row.itemID));
                }
            }

            if (records.length === 0 && vitalsReadings.length === 0) {
                showMessageFn(t("ledger.exportArchiveEmpty"), 4000, "info");
                return;
            }

            const manifest = buildArchiveManifest(records, {
                maskSensitive: guestModeActive || maskDetails,
            });
            let md = `${formatArchiveManifestMarkdown(manifest, t)}\n\n## 📊 归档汇总对比富表格\n\n${formatArchiveManifestTableMarkdown(manifest, t)}`;
            if (vitalsReadings.length > 0) {
                const countTpl = t("vitals.countLabel");
                const countLabel = (countTpl && countTpl !== "vitals.countLabel" ? countTpl : "${n} vital reading(s)")
                    .replace("${n}", String(vitalsReadings.length));
                const bullets = vitalsReadings
                    .map((reading) => `- ${formatVitalReadingText(reading, { t, includeDetails: includeHealthDetails })}`)
                    .join("\n");
                md += `\n\n## ${t("vitals.archiveTitle")}\n\n> ${countLabel}\n\n${bullets}`;
            }
            const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
            const a = document.createElement("a");
            a.href = URL.createObjectURL(blob);
            a.download = `lv-archive-${moduleId}-${localDateKey(new Date())}.md`;
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 0);
            showMessageFn(t("ledger.exportArchiveSuccess").replace("${n}", String(manifest.totalFiles)), 3500, "info");
        } catch (e) {
            showMessageFn(t("ledger.readFailed").replace("${msg}", formatUserKernelError(e)), 5000, "error");
        }
    };

    if (isHealthPrivacyModule(moduleId)) {
        if (!options.DialogCls) {
            // 无弹窗宿主（低层/测试）时直接 await 脱敏导出，输出可确定性等待。
            await run(false);
            return;
        }
        openHealthExportChoice({
            t,
            DialogCls: options.DialogCls,
            onMasked: () => run(false),
            onFull: () => run(true),
        });
        return;
    }
    await run(false);
}

export interface PrintLabelsOptions {
    sourceRef?: { avId?: string; docId?: string; columns?: Record<string, string> };
    searchText: string;
    t: (k: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    renderLedgerAllFn: (avId: string) => Promise<{ complete: boolean; rows: any[] }>;
    cellTextFn: (cell: any, key?: string) => string;
    rowMatchesSearchFn: (row: any, q: string, columns?: Record<string, string>) => boolean;
}

export async function printLedgerLabels(options: PrintLabelsOptions): Promise<void> {
    if (typeof window === "undefined") return;
    const {
        sourceRef,
        searchText,
        t,
        showMessageFn,
        renderLedgerAllFn,
        cellTextFn,
        rowMatchesSearchFn,
    } = options;

    if (!sourceRef?.avId || !sourceRef.docId) return;
    const query = searchText.trim().toLowerCase();

    try {
        const all = await renderLedgerAllFn(sourceRef.avId);
        if (!all.complete) {
            showMessageFn(t("ledger.loadIncomplete"), 5000, "error");
            return;
        }
        let list = all.rows;
        if (query) list = list.filter((r) => rowMatchesSearchFn(r, query, sourceRef.columns));
        if (list.length === 0) {
            showMessageFn(t("ledger.printNoRows"), 3000, "info");
            return;
        }

        const labels = await Promise.all(list.map(async (r) => {
            const nameCol = sourceRef.columns?.name;
            const nameVal = nameCol ? r.cells?.[nameCol] : undefined;
            const blockId = nameVal?.type === "block" ? nameVal.block?.id : undefined;
            const name = cellTextFn(nameVal, "name");
            const link = blockDeepLink(blockId || sourceRef.docId!);
            let qr = "";
            try { qr = await generateQRDataUrl(link, 160); } catch { qr = ""; }
            return { name, qr };
        }));

        const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${t("ledger.printTitle")}</title>
<style>body{font-family:system-ui,-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;margin:0;padding:20px;color:#1f2328;background:#fff}
.head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;border-bottom:1px solid #d0d7de;padding-bottom:10px;margin-bottom:16px}
.head b{font-size:16px;font-weight:600}
.head .sub{font-size:12px;color:#57606a}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:12px}
.label{border:1px solid #d0d7de;border-radius:10px;padding:14px 12px;text-align:center;page-break-inside:avoid}
.label img{width:132px;height:132px}
.label .nm{font-size:13px;font-weight:600;margin-top:8px;word-break:break-all}
.label .tip{font-size:12px;color:#57606a;margin-top:3px}
.printbtn{padding:7px 18px;border:none;border-radius:8px;background:#0969da;color:#fff;font-size:13px;cursor:pointer}
.printbtn:hover{background:#0860c4}
@media print{.noprint{display:none}body{padding:0}}</style></head><body>
<div class="head"><b>${t("ledger.printTitle")}</b><span class="sub">${t("ledger.printScanTip")} · ${new Date().toLocaleString()}</span></div>
<div class="noprint" style="text-align:center;margin-bottom:14px"><button class="printbtn" onclick="window.print()">${t("ledger.printButton")}</button></div>
<div class="grid">${labels.map((l) => `<div class="label"><img src="${l.qr}" alt="QR" width="132" height="132" decoding="async">${l.name ? `<div class="nm">${esc(l.name)}</div>` : ""}<div class="tip">${t("ledger.printScanTip")}</div></div>`).join("")}</div>
<script>window.print()<\/script></body></html>`;

        const w = window.open("", "_blank");
        if (!w) {
            showMessageFn(t("ledger.printBlocked"), 4000, "error");
            return;
        }
        w.document.write(html);
        w.document.close();
    } catch (e) {
        showMessageFn(t("ledger.readFailed").replace("${msg}", formatUserKernelError(e)), 5000, "error");
    }
}

export interface ExportIcsOptions {
    sourceRef?: { avId?: string; columns?: Record<string, string> };
    moduleId: string;
    t: (k: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    renderLedgerAllFn: (avId: string) => Promise<{ complete: boolean; rows: any[] }>;
    cellTextFn: (cell: any, key?: string) => string;
}

export async function exportLedgerIcsFile(options: ExportIcsOptions): Promise<void> {
    if (typeof document === "undefined") return;
    const { sourceRef, moduleId, t, showMessageFn, renderLedgerAllFn, cellTextFn } = options;
    if (!sourceRef?.columns || !sourceRef.avId) return;

    try {
        const all = await renderLedgerAllFn(sourceRef.avId);
        if (!all.complete) {
            showMessageFn(t("ledger.loadIncomplete"), 5000, "error");
            return;
        }

        const { buildLedgerRowsIcs } = await import("./ics");
        const moduleTitle = t(`module.${moduleId}`) !== `module.${moduleId}` ? t(`module.${moduleId}`) : moduleId;
        // GJ4：健康/育儿 ICS 默认遮盖检查详情（note），附件不进入日历事件。
        const safeCellText = isHealthPrivacyModule(moduleId)
            ? (cell: any, key?: string) => maskHealthExportCell(moduleId, key, cellTextFn(cell, key), { t })
            : cellTextFn;
        const { count, icsText } = buildLedgerRowsIcs(all.rows, sourceRef.columns, `小驴管家 · ${moduleTitle}`, safeCellText);

        if (count === 0) {
            showMessageFn(t("ledger.exportIcsEmpty"), 4000, "info");
            return;
        }

        const blob = new Blob([icsText], { type: "text/calendar;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `lvhome-${moduleId}-${localDateKey(new Date())}.ics`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 0);
        showMessageFn(t("ledger.exportIcsDone").replace("${n}", String(count)), 3000, "info");
    } catch (e) {
        showMessageFn(t("ledger.readFailed").replace("${msg}", formatUserKernelError(e)), 5000, "error");
    }
}

export interface LedgerExportContext {
    sourceRef?: { avId?: string; docId?: string; columns?: Record<string, string> };
    moduleId: string;
    searchText: string;
    sortKey?: string;
    sortAsc: boolean;
    schemaCatalog?: Record<string, any>;
    members?: Array<{ avItemId?: string; name: string }>;
    guestModeActive?: boolean;
    t: (k: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    renderLedgerAllFn: (avId: string) => Promise<{ complete: boolean; rows: any[] }>;
    cellTextFn: (cell: any, key?: string, raw?: boolean) => string;
    rowMatchesSearchFn: (row: any, q: string, columns?: Record<string, string>) => boolean;
    sortRowsFn: (rows: any[], sortField?: string, ascending?: boolean, sortType?: string) => any[];
    DialogCls?: ExportCsvOptions["DialogCls"];
    /** 健康台账导出时读取 rowlogs（含 vitals）；由调用方按需加载，缺省时不追加体征 */
    loadRowLogsFn?: () => Promise<Record<string, any>>;
    rowLogs?: Record<string, any>;
}

/** 导出《我的装机必备软件清单.md》（纯 Markdown，按分类分组、评分降序，10 年可读） */
export async function exportSoftwareMarkdownFile(ctx: LedgerExportContext): Promise<void> {
    if (typeof document === "undefined") return;
    const { sourceRef, searchText, t, showMessageFn, renderLedgerAllFn, cellTextFn, rowMatchesSearchFn } = ctx;
    if (!sourceRef?.columns || !sourceRef.avId) return;
    try {
        const all = await renderLedgerAllFn(sourceRef.avId);
        if (!all.complete) {
            showMessageFn(t("ledger.loadIncomplete"), 5000, "error");
            return;
        }
        const q = String(searchText ?? "").trim();
        const rows = q ? all.rows.filter((row) => rowMatchesSearchFn(row, q, sourceRef.columns)) : all.rows;
        const { buildSoftwareListMarkdown, softwareItemFromRowWithFallback, SOFTWARE_EXPORT_FILENAME } = await import("./software");
        const items = rows
            .map((row) => softwareItemFromRowWithFallback(row, sourceRef.columns, cellTextFn))
            .filter((item) => item.name);
        if (items.length === 0) {
            showMessageFn(t("software.exportMdEmpty"), 4000, "info");
            return;
        }
        const md = buildSoftwareListMarkdown(items, { t, generatedAt: localDateKey(new Date()) });
        const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = SOFTWARE_EXPORT_FILENAME;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 0);
        showMessageFn(t("software.exportMdDone").replace("${n}", String(items.length)), 3500, "info");
    } catch (e) {
        showMessageFn(t("ledger.readFailed").replace("${msg}", formatUserKernelError(e)), 5000, "error");
    }
}

/** 统一分发台账导出、归档清单生成与实物标签打印动作 */
export async function executeLedgerExportAction(
    action: "csv" | "archive" | "print" | "ics" | "software-md",
    ctx: LedgerExportContext
): Promise<void> {
    switch (action) {
        case "csv": return exportLedgerCsv(ctx);
        case "archive": return exportArchiveManifestFile(ctx);
        case "print": return printLedgerLabels(ctx);
        case "ics": return exportLedgerIcsFile(ctx);
        case "software-md": return exportSoftwareMarkdownFile(ctx);
    }
}

