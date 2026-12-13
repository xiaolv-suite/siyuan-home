/**
 * home-io-tools 分包入口：CSV / 离线手册 / 分享卡 / 演示数据（纯弹层工具）。
 * 只从触发点经 loadHomeChunk("io-tools") 访问，冷启动不加载。
 */
export {
    openCsvImportDialog,
    csvFieldLabel,
    executeCsvPlannedRows,
    extractBillHashTag,
    csvImportRetryRows,
    csvImportReceiptNeedsReview,
    csvImportWarningLines,
    formatCsvImportReceipt,
} from "@/core/csv-import-dialog";
export { planBillCsvImport, decodeCsvBytes, type ExistingBillRef } from "@/core/bill-csv";
export { planImport, guessMapping, type PlannedRow, type ImportCell } from "@/core/importer";
export {
    studyCsvName,
    studyCsvDecorateRows,
    studyCsvIdempotency,
    studyCsvMappingError,
    studyCsvWideTableError,
    studyCsvReceiptNote,
} from "@/core/study/study-csv";
export { exportOfflineHtmlManual } from "@/core/offline-manual-exporter";
export { openYearlyShareCardDialog } from "@/core/sharecard-dialog";
export { renderRecordCardPng, copyPngToClipboard, downloadPng } from "@/core/sharecard";
export { generateDemoData, clearDemoData } from "@/core/demo";
