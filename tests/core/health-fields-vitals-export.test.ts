/**
 * 健康域补齐（topic#113，孙堃 12-19 裁定维持 GJ5）：
 * 1) 健康台账新增字段：doctor / cost / checkup_item / medication / dosage / frequency / vaccine_batch
 *    （schema 校验、字段能力矩阵、category 语义表单过滤、费用数值校验、公式清零）。
 * 2) 体征流水（vitals：血压/血糖/心率/体重/体温）进入健康台账 CSV / 归档 / 快照导出与恢复链路，
 *    默认遵守 GJ4 health-privacy 脱敏，主动选「包含健康明细」才输出原值；旧 CSV 列顺序不变、旧导出仍可读。
 * 纯逻辑 node 测试（不启动任何浏览器）。
 */
import { describe, it, expect, vi, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { HEALTH_SCHEMA, SCHEMA_CATALOG } from "@/core/schema-catalog";
import { validateSchema } from "@/core/schema";
import { getFormFields, validateCaptureInput, filterHealthCategoryFields } from "@/core/capture";
import { getFieldCapability } from "@/core/field-capability-matrix";
import { normalizeVitalReading, formatVitalReadingText, summarizeVitals } from "@/core/vitals";
import { buildLedgerCsv, collectRowVitals, formatRowVitalsForExport, exportLedgerCsv, exportArchiveManifestFile, exportSelectedRowsToCsv } from "@/core/ledger-export";
import { exportHomeSnapshot, restoreHomeSnapshotMerge, mergeRowLogsForRestore } from "@/core/vault-adapter";
import { planImport, guessMapping } from "@/core/importer";
import { parseCsv } from "@/core/csv";
import { isHealthDetailField } from "@/core/health-privacy";
import { defaultSettings } from "@/core/settings";
import { defaultRuntime } from "@/core/hub/runtime-store";

const ROOT = path.resolve(__dirname, "../..");
const ZH = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8")) as Record<string, string>;
const EN = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/en.json"), "utf8")) as Record<string, string>;

const NEW_FIELDS = ["doctor", "cost", "checkup_item", "medication", "dosage", "frequency", "vaccine_batch"] as const;

const t = (k: string) => ZH[k] ?? k;
const labelOf = (key: string) => ZH[`field.${key}`] ?? key;

const healthColumns: Record<string, string> = {
    name: "k-name", member: "k-member", category: "k-cat", status: "k-stat", date: "k-date",
    attachments: "k-att", note: "k-note", hospital: "k-hosp", department: "k-dept",
    doctor: "k-doc", diagnosis: "k-diag", cost: "k-cost", checkup_item: "k-item",
    medication: "k-med", dosage: "k-dose", frequency: "k-freq", vaccine_batch: "k-batch",
    followup_date: "k-fu",
};

const healthRows = [
    {
        itemID: "row-1",
        cells: {
            "k-name": { text: { content: "复查" } },
            "k-cat": { select: { content: "checkup" } },
            "k-date": { date: { content: new Date("2026-12-01T00:00:00Z").getTime(), isNotEmpty: true } },
            "k-att": { mAsset: [{ name: "CT报告-肺结节.pdf", content: "/assets/x.pdf" }] },
            "k-note": { text: { content: "空腹复查" } },
            "k-doc": { text: { content: "李医生" } },
            "k-diag": { text: { content: "2型糖尿病" } },
            "k-cost": { number: { content: 123.45, isNotEmpty: true } },
            "k-item": { text: { content: "血常规" } },
            "k-med": { text: { content: "阿莫西林" } },
            "k-dose": { text: { content: "0.5g" } },
            "k-freq": { text: { content: "一日两次" } },
            "k-batch": { text: { content: "2026A" } },
        },
    },
    {
        itemID: "row-2",
        cells: {
            "k-name": { text: { content: "常规体检" } },
            "k-cat": { select: { content: "checkup" } },
            "k-date": { date: { content: new Date("2026-12-02T00:00:00Z").getTime(), isNotEmpty: true } },
        },
    },
];

const rowLogs = {
    "av-health|row-1": {
        vitals: [
            { date: "2026-12-01", type: "bp", val1: 130, val2: 85, pulse: 72, note: "晨起静息" },
            { date: "2026-12-02", type: "bg", val1: 6.1, val2: 1, note: "午餐后" },
            { date: "2026-12-03", type: "weight", val1: 65.2 },
            { date: "2026-12-04", type: "temp", val1: 36.5 },
            { date: "2026-12-05", type: "hr", val1: 68 },
            // 旧 v0.5.184 键：应被归一为 bp 140/90 并带脉率 80
            { date: "2026-12-06", systolic: 140, diastolic: 90, pulse: 80, note: "旧版记录" },
            { date: "2026-12-07", type: "bp", val1: "" },
        ],
    },
    "av-health|row-2": {
        vitals: [{ date: "2026-12-08", type: "bp", val1: 118, val2: 76 }],
    },
};

const cellText = (cell: any) => {
    if (!cell) return "";
    if (cell.text) return String(cell.text.content ?? "");
    if (cell.select) return String(cell.select.content ?? "");
    if (cell.date) return cell.date.isNotEmpty ? new Date(cell.date.content).toISOString().slice(0, 10) : "";
    if (cell.number) return cell.number.isNotEmpty ? String(cell.number.content) : "";
    if (cell.mAsset) return cell.mAsset.map((a: any) => a.name).join("、");
    return "";
};

function captureDownload<T>(fn: () => Promise<T>): { read: () => string; run: Promise<T> } {
    let captured = "";
    const documentStub = { createElement: () => ({ href: "", download: "", click: vi.fn() }) };
    class BlobStub {
        constructor(parts: any[]) { captured = parts.join(""); }
    }
    vi.stubGlobal("document", documentStub);
    vi.stubGlobal("Blob", BlobStub);
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:test");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    return { read: () => captured, run: fn() };
}

afterEach(async () => {
    // 等本轮导出链路的异步收尾/timer 全部落定，再撤掉全局 stub，防跨用例串扰。
    await new Promise((resolve) => setTimeout(resolve, 0));
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("健康台账字段补齐（schema/能力/校验/表单过滤/文案）", () => {
    it("HEALTH_SCHEMA 新增 7 列、通过 validateSchema、cost 数值约束与 privacy.detailFields 同步", () => {
        expect(validateSchema("health", HEALTH_SCHEMA)).toEqual([]);
        expect(HEALTH_SCHEMA.columns.map((c) => c.key)).toEqual(expect.arrayContaining([
            "name", "member", "category", "status", "date", "attachments", "note", "hospital", "department",
            "diagnosis", "followup_date", ...NEW_FIELDS,
        ]));
        const byKey = new Map(HEALTH_SCHEMA.columns.map((c) => [c.key, c]));
        expect(byKey.get("doctor")?.type).toBe("text");
        expect(byKey.get("checkup_item")?.type).toBe("text");
        expect(byKey.get("medication")?.type).toBe("text");
        expect(byKey.get("dosage")?.type).toBe("text");
        expect(byKey.get("frequency")?.type).toBe("text");
        expect(byKey.get("vaccine_batch")?.type).toBe("text");
        expect(byKey.get("cost")).toMatchObject({ type: "number", min: 0, step: 0.01 });
        for (const key of NEW_FIELDS) {
            expect(isHealthDetailField("health", key), `${key} 应属健康隐私明细`).toBe(true);
            expect(HEALTH_SCHEMA.privacy?.detailFields.includes(key)).toBe(true);
        }
        // 旧健康列保留且顺序不倒退（append-only additive）
        expect(HEALTH_SCHEMA.columns.slice(0, 11).map((c) => c.key)).toEqual([
            "name", "member", "category", "status", "date", "attachments", "note", "hospital", "department", "diagnosis", "followup_date",
        ]);
        expect((HEALTH_SCHEMA.columns[9] as any).key).toBe("diagnosis");
    });

    it("新旧字段能力矩阵由 schema 驱动：新字段均为 generic-form，可内联/可 CSV 导入（cost 支持）", () => {
        const schema = SCHEMA_CATALOG.health;
        for (const key of NEW_FIELDS) {
            const col = schema.columns.find((c) => c.key === key)!;
            const cap = getFieldCapability("health", col);
            expect(cap.editSurface, `${key} 表单可编辑`).toBe("generic-form");
            expect(cap.supportsInlineEdit, `${key} 行内编辑`).toBe(true);
            expect(cap.supportsCsvImport, `${key} CSV 导入`).toBe(true);
        }
        const formKeys = getFormFields(schema).map((c) => c.key);
        for (const key of NEW_FIELDS) expect(formKeys).toContain(key);
        // 其它模块不受影响（未污染）
        expect(getFormFields(SCHEMA_CATALOG.shopping).some((c) => NEW_FIELDS.includes(c.key as any))).toBe(false);
    });

    it("费用 cost 校验：空值合法、0/小数合法、负数/非数字/超两位小数非法", () => {
        const cost = HEALTH_SCHEMA.columns.find((c) => c.key === "cost")!;
        expect(validateCaptureInput(cost, "")).toBeUndefined();
        expect(validateCaptureInput(cost, undefined)).toBeUndefined();
        expect(validateCaptureInput(cost, "0")).toBeUndefined();
        expect(validateCaptureInput(cost, 123.45)).toBeUndefined();
        expect(validateCaptureInput(cost, "-1")).toBe("min");
        expect(validateCaptureInput(cost, "abc")).toBe("number");
        expect(validateCaptureInput(cost, "1.234")).toBe("step");
        expect(validateCaptureInput(cost, Number.POSITIVE_INFINITY)).toBe("number");
    });

    it("category 语义分列：按就诊/报告/疫苗/用药/过敏/体检展示对应扩展字段，草稿已有值始终保留", () => {
        const fields = getFormFields(HEALTH_SCHEMA);
        const keysFor = (category: string, values?: Record<string, unknown>) =>
            filterHealthCategoryFields(fields, "health", category, values).map((c) => c.key).filter((k) => NEW_FIELDS.includes(k as any));

        expect(keysFor("visit")).toEqual(["doctor", "cost"]);
        expect(keysFor("report")).toEqual(expect.arrayContaining(["doctor", "cost", "checkup_item"]));
        expect(keysFor("vaccine")).toEqual(expect.arrayContaining(["vaccine_batch", "cost"]));
        expect(keysFor("medication")).toEqual(expect.arrayContaining(["medication", "dosage", "frequency", "cost"]));
        expect(keysFor("allergy")).toEqual(expect.arrayContaining(["medication", "doctor"]));
        expect(keysFor("checkup")).toEqual(expect.arrayContaining(["checkup_item", "doctor", "cost"]));
        // 不相关字段不摊开：就诊不出现疫苗批号/用药剂量；用药不出现体检项目/疫苗批号
        expect(keysFor("visit")).not.toContain("vaccine_batch");
        expect(keysFor("medication")).not.toContain("checkup_item");
        // 未选分类先不摊开扩展字段；已有草稿值不被藏掉（防切换分类丢已填内容）
        expect(keysFor("")).toEqual([]);
        expect(keysFor("visit", { vaccine_batch: "B001", cost: 12 })).toEqual(expect.arrayContaining(["vaccine_batch", "cost", "doctor"]));
        // 非 health 模块原样返回
        const shopping = getFormFields(SCHEMA_CATALOG.shopping);
        expect(filterHealthCategoryFields(shopping, "shopping", "daily").map((c) => c.key)).toEqual(shopping.map((c) => c.key));
        // 既有基础字段始终保留
        for (const key of ["name", "category", "date", "hospital", "department", "diagnosis", "note", "followup_date"]) {
            expect(filterHealthCategoryFields(fields, "health", "visit", {}).map((c) => c.key)).toContain(key);
        }
    });

    it("i18n：中英词典均含新字段与体征导出文案，键集合对齐", () => {
        const keys = NEW_FIELDS.map((k) => `field.${k}`);
        for (const k of keys) {
            expect(ZH[k], `zh ${k}`).toBeTruthy();
            expect(EN[k], `en ${k}`).toBeTruthy();
            expect(ZH[k]).not.toBe(k);
            expect(EN[k]).not.toBe(k);
        }
        for (const k of ["vitals.fasting", "vitals.postMeal", "vitals.pulse", "vitals.csvHeader", "vitals.countLabel", "vitals.archiveTitle", "ledger.vitalWeight", "ledger.vitalTemp"]) {
            expect(ZH[k], `zh ${k}`).toBeTruthy();
            expect(EN[k], `en ${k}`).toBeTruthy();
        }
        expect(Object.keys(ZH).sort()).toEqual(Object.keys(EN).sort());
    });
});

describe("体征归一 / 格式化（五类 + 旧键 + 默认脱敏）", () => {
    it("normalizeVitalReading 兼容新格式与旧 systolic/glucose 键，坏条目返回 null", () => {
        expect(normalizeVitalReading({ date: "2026-12-01", type: "bp", val1: 130, val2: 85, pulse: 72 })).toMatchObject({ type: "bp", val1: 130, val2: 85, pulse: 72 });
        expect(normalizeVitalReading({ date: "2026-12-02", type: "weight", val1: 65.2 })).toMatchObject({ type: "weight", val1: 65.2 });
        expect(normalizeVitalReading({ date: "2026-12-03", type: "temp", val1: 36.5 })).toMatchObject({ type: "temp", val1: 36.5 });
        expect(normalizeVitalReading({ date: "2026-12-04", systolic: 140, diastolic: 90, pulse: 80 })).toMatchObject({ type: "bp", val1: 140, val2: 90, pulse: 80 });
        expect(normalizeVitalReading({ date: "2026-12-05", glucose: 6.8, glucoseTiming: "postprandial" })).toMatchObject({ type: "bg", val1: 6.8, val2: 1 });
        expect(normalizeVitalReading({ date: "2026-12-06", glucose: 5.1 })).toMatchObject({ type: "bg", val2: 0 });
        expect(normalizeVitalReading({ date: "2026-12-07", type: "bp", val1: "" })).toBeNull();
        expect(normalizeVitalReading({ type: "bp", val1: 120 })).toBeNull();
        expect(normalizeVitalReading({ date: "2026-12-07", type: "unknown", val1: 1 })).toBeNull();
        expect(normalizeVitalReading(null)).toBeNull();
        // 不修改入参
        const raw = { date: "2026-12-04", systolic: 140, diastolic: 90 };
        normalizeVitalReading(raw);
        expect(raw).toEqual({ date: "2026-12-04", systolic: 140, diastolic: 90 });
    });

    it("formatVitalReadingText：默认只给日期/类型/已隐藏；含明细才输出数值/单位/上下文/脉搏/备注", () => {
        const bp = normalizeVitalReading({ date: "2026-12-01", type: "bp", val1: 130, val2: 85, pulse: 72, note: "晨起静息" })!;
        expect(formatVitalReadingText(bp, { t })).toBe("2026-12-01 血压 已隐藏");
        const full = formatVitalReadingText(bp, { t, includeDetails: true });
        expect(full).toContain("2026-12-01 血压 130/85 mmHg");
        expect(full).toContain("心率 72 bpm");
        expect(full).toContain("晨起静息");

        const bg = normalizeVitalReading({ date: "2026-12-02", type: "bg", val1: 6.1, val2: 1 })!;
        expect(formatVitalReadingText(bg, { t, includeDetails: true })).toContain("血糖 6.1 mmol/L (餐后)");
        const bgFast = normalizeVitalReading({ date: "2026-12-02", type: "bg", val1: 5.1, val2: 0 })!;
        expect(formatVitalReadingText(bgFast, { t, includeDetails: true })).toContain("(空腹)");
        expect(formatVitalReadingText(normalizeVitalReading({ date: "2026-12-03", type: "weight", val1: 65.2 })!, { t, includeDetails: true })).toContain("体重 65.2 kg");
        expect(formatVitalReadingText(normalizeVitalReading({ date: "2026-12-04", type: "temp", val1: 36.5 })!, { t, includeDetails: true })).toContain("体温 36.5 °C");
        expect(formatVitalReadingText(normalizeVitalReading({ date: "2026-12-05", type: "hr", val1: 68 })!, { t, includeDetails: true })).toContain("心率 68 bpm");
        // 脱敏结果不含读数/备注
        for (const reading of [bp, bg]) {
            const masked = formatVitalReadingText(reading, { t });
            expect(masked).not.toContain("130");
            expect(masked).not.toContain("85");
            expect(masked).not.toContain("72");
            expect(masked).not.toContain("6.1");
            expect(masked).not.toContain("餐后");
            expect(masked).not.toContain("晨起静息");
        }
    });

    it("collectRowVitals 只取当前台账行的有效读数并归一旧格式（7 条中 6 条有效）", () => {
        const readings = collectRowVitals(rowLogs, "av-health", "row-1");
        expect(readings).toHaveLength(6);
        expect(readings.map((r) => r.type)).toEqual(["bp", "bg", "weight", "temp", "hr", "bp"]);
        expect(readings[5]).toMatchObject({ date: "2026-12-06", val1: 140, val2: 90, pulse: 80 });
        expect(collectRowVitals(rowLogs, "av-health", "missing")).toEqual([]);
        expect(collectRowVitals(undefined, "av-health", "row-1")).toEqual([]);
        expect(collectRowVitals({ "av-health|bad": { vitals: "oops" } }, "av-health", "bad")).toEqual([]);
        const summary = summarizeVitals(readings, "bp");
        expect(summary.total).toBe(2);
    });
});

describe("健康台账 CSV：新字段 + 体征列（默认脱敏 / 主动含明细 / 旧格式兼容）", () => {
    it("无 rowLogs 时 CSV 列/行保持旧格式（不强制追加体征列）", () => {
        const csv = buildLedgerCsv({
            moduleId: "health", columns: healthColumns, rows: healthRows,
            schemaCatalog: { health: HEALTH_SCHEMA }, t, cellTextFn: cellText,
        });
        const rows = parseCsv(csv);
        expect(rows[0]).not.toContain("体征记录");
        expect(rows[0]).toContain("医生");
        expect(rows[0]).toContain("费用");
        expect(rows).toHaveLength(3);
    });

    it("默认导出：新增字段与体征读数均遮盖；保留条数/日期/类型；行数不变", () => {
        const csv = buildLedgerCsv({
            moduleId: "health", columns: healthColumns, rows: healthRows,
            schemaCatalog: { health: HEALTH_SCHEMA }, t, cellTextFn: cellText,
            rowLogs, avId: "av-health",
        });
        const rows = parseCsv(csv);
        expect(rows[0][rows[0].length - 1]).toBe("体征记录");
        expect(rows).toHaveLength(3);
        const last = rows[1][rows[1].length - 1];
        expect(last).toContain("体征 6 条");
        for (const secret of ["130/85", "72 bpm", "6.1", "餐后", "65.2", "36.5", "68 bpm", "140/90", "晨起静息", "午餐后", "旧版记录"]) {
            expect(last, `默认体征列不应泄漏 ${secret}`).not.toContain(secret);
        }
        for (const secret of ["李医生", "123.45", "血常规", "阿莫西林", "0.5g", "一日两次", "2026A", "2型糖尿病", "空腹复查", "CT报告-肺结节.pdf"]) {
            expect(csv, `默认 CSV 不应泄漏 ${secret}`).not.toContain(secret);
        }
        // 第 2 行仅挂 1 条体征（2026-12-08 118/76），默认脱敏后仅条数/日期/类型可见
        expect(rows[2][rows[2].length - 1]).toContain("体征 1 条");
        expect(rows[2][rows[2].length - 1]).toContain("2026-12-08");
        expect(rows[2][rows[2].length - 1]).not.toContain("118");
        expect(rows[2][rows[2].length - 1]).not.toContain("76");
    });

    it("主动 includeHealthDetails：新字段与五类体征原值、脉搏、备注全部导出", () => {
        const csv = buildLedgerCsv({
            moduleId: "health", columns: healthColumns, rows: healthRows,
            schemaCatalog: { health: HEALTH_SCHEMA }, t, cellTextFn: cellText,
            includeHealthDetails: true, rowLogs, avId: "av-health",
        });
        const rows = parseCsv(csv);
        const last = rows[1][rows[1].length - 1];
        expect(last).toContain("体征 6 条");
        expect(last).toContain("血压 130/85 mmHg");
        expect(last).toContain("心率 72 bpm");
        expect(last).toContain("晨起静息");
        expect(last).toContain("血糖 6.1 mmol/L (餐后)");
        expect(last).toContain("体重 65.2 kg");
        expect(last).toContain("体温 36.5 °C");
        expect(last).toContain("心率 68 bpm");
        expect(last).toContain("血压 140/90 mmHg");
        for (const value of ["李医生", "123.45", "血常规", "阿莫西林", "0.5g", "一日两次", "2026A", "2型糖尿病", "空腹复查"]) {
            expect(csv).toContain(value);
        }
        // 非健康模块带 rowLogs 也不会混入体征列
        const certsCsv = buildLedgerCsv({
            moduleId: "certs", columns: healthColumns, rows: healthRows,
            schemaCatalog: { health: HEALTH_SCHEMA, certs: { columns: HEALTH_SCHEMA.columns } }, t, cellTextFn: cellText,
            includeHealthDetails: true, rowLogs: { "av-c|row-1": { vitals: [{ date: "2026-12-01", type: "bp", val1: 120, val2: 80 }] } }, avId: "av-c",
        });
        expect(certsCsv).not.toContain("体征记录");
        expect(certsCsv).not.toContain("120/80");
    });

    it("旧导出格式兼容：旧版本导入器忽略末列「体征记录」与新列；新导入器可映射新字段", () => {
        const newCsv = buildLedgerCsv({
            moduleId: "health", columns: healthColumns, rows: healthRows,
            schemaCatalog: { health: HEALTH_SCHEMA }, t, cellTextFn: cellText,
            includeHealthDetails: true, rowLogs, avId: "av-health",
        });
        const table = parseCsv(newCsv);
        const headers = table[0];
        // 旧版本 schema（11 列）无法识别新列，映射表对应 undefined，行仍完整导入基础列
        const oldCols = HEALTH_SCHEMA.columns.filter((c) => !NEW_FIELDS.includes(c.key as any));
        const oldMapping = guessMapping(headers, oldCols, labelOf);
        const oldMappedKeys = Object.values(oldMapping).filter(Boolean);
        expect(oldMappedKeys).not.toContain("doctor");
        expect(oldMappedKeys).not.toContain("vaccine_batch");
        expect(oldMapping[headers.indexOf("体征记录")]).toBeUndefined();
        const oldPlan = planImport(table, oldMapping, oldCols, "name");
        expect(oldPlan.rows).toHaveLength(2);
        expect(oldPlan.rows[0].name).toBe("复查");
        const nonAttachmentWarnings = oldPlan.rows[0].warnings.filter((w) => w.key !== "attachments");
        expect(nonAttachmentWarnings).toEqual([]);
        expect(oldPlan.rows[0].cells.some((c) => NEW_FIELDS.includes(c.key as any))).toBe(false);

        // 新版本 schema 识别全部新字段 + 忽略体征记录列（不把体征列误当台账单元格）
        const newMapping = guessMapping(headers, HEALTH_SCHEMA.columns, labelOf);
        expect(newMapping[headers.indexOf("医生")]).toBe("doctor");
        expect(newMapping[headers.indexOf("费用")]).toBe("cost");
        expect(newMapping[headers.indexOf("体检项目")]).toBe("checkup_item");
        expect(newMapping[headers.indexOf("用药名称")]).toBe("medication");
        expect(newMapping[headers.indexOf("单次剂量")]).toBe("dosage");
        expect(newMapping[headers.indexOf("用药频次")]).toBe("frequency");
        expect(newMapping[headers.indexOf("疫苗批号")]).toBe("vaccine_batch");
        expect(newMapping[headers.indexOf("体征记录")]).toBeUndefined();
        const newPlan = planImport(table, newMapping, HEALTH_SCHEMA.columns, "name");
        expect(newPlan.rows[0].cells).toEqual(expect.arrayContaining([
            expect.objectContaining({ key: "doctor", value: "李医生" }),
            expect.objectContaining({ key: "cost", value: "123.45" }),
            expect.objectContaining({ key: "checkup_item", value: "血常规" }),
            expect.objectContaining({ key: "medication", value: "阿莫西林" }),
            expect.objectContaining({ key: "dosage", value: "0.5g" }),
            expect.objectContaining({ key: "frequency", value: "一日两次" }),
            expect.objectContaining({ key: "vaccine_batch", value: "2026A" }),
        ]));
        expect(newPlan.rows[0].cells.some((c) => c.key === "体征记录")).toBe(false);
    });

    it("exportLedgerCsv 默认无弹窗宿主时走脱敏并带体征；exportSelectedRowsToCsv 已选行也带体征且脱敏", async () => {
        const showMessageFn = vi.fn();
        const capture = captureDownload(() => exportLedgerCsv({
            sourceRef: { avId: "av-health", columns: healthColumns },
            moduleId: "health",
            searchText: "",
            sortAsc: true,
            schemaCatalog: { health: HEALTH_SCHEMA },
            t,
            showMessageFn,
            renderLedgerAllFn: async () => ({ complete: true, rows: healthRows }),
            cellTextFn: cellText,
            rowMatchesSearchFn: () => true,
            sortRowsFn: (r) => r,
            loadRowLogsFn: async () => rowLogs,
        }));
        await capture.run;
        await vi.waitFor(() => expect(capture.read()).toContain("体征记录"), { timeout: 2000 });
        const csv = capture.read();
        expect(csv).toContain("体征 6 条");
        expect(csv).not.toContain("130/85");
        expect(csv).not.toContain("李医生");

        const capture2 = captureDownload(async () => {
            exportSelectedRowsToCsv({
                rows: [healthRows[0]],
                moduleId: "health",
                sourceRef: { avId: "av-health", columns: healthColumns },
                schemaCatalog: { health: HEALTH_SCHEMA },
                t,
                cellTextFn: cellText,
                rowLogs,
            });
        });
        await capture2.run;
        await vi.waitFor(() => expect(capture2.read()).toContain("体征 6 条"), { timeout: 2000 });
        const selected = capture2.read();
        expect(selected).toContain("体征 6 条");
        expect(selected).not.toContain("130/85");
        expect(selected).not.toContain("李医生");
    });
});

describe("健康归档 Markdown：体征段落（默认脱敏 / 主动含明细 / 无附件也能归档体征）", () => {
    it("默认归档：体征条数 + 日期/类型可见，读数/备注/医生/附件名遮盖", async () => {
        const capture = captureDownload(() => exportArchiveManifestFile({
            sourceRef: { avId: "av-health", columns: healthColumns },
            moduleId: "health",
            t,
            showMessageFn: vi.fn(),
            renderLedgerAllFn: async () => ({ complete: true, rows: healthRows }),
            cellTextFn: cellText,
            loadRowLogsFn: async () => rowLogs,
        }));
        await capture.run;
        await vi.waitFor(() => expect(capture.read()).toContain("体征记录"), { timeout: 2000 });
        const md = capture.read();
        expect(md).toContain("体征 7 条");
        expect(md).toContain("2026-12-01");
        expect(md).toContain("2026-12-08");
        expect(md).toContain("血压");
        expect(md).toContain("已隐藏");
        for (const secret of ["130/85", "72 bpm", "6.1", "65.2", "36.5", "68 bpm", "140/90", "晨起静息", "午餐后", "旧版记录", "CT报告-肺结节.pdf"]) {
            expect(md).not.toContain(secret);
        }
    });

    it("主动选择包含健康明细：归档输出原值/备注；无附件但存在体征也能生成归档文件", async () => {
        const buttons: Record<string, any> = {
            "#lv-health-export-cancel": { onclick: null },
            "#lv-health-export-masked": { onclick: null },
            "#lv-health-export-full": { onclick: null },
        };
        class ChoiceDialog {
            element = { querySelector: (sel: string) => buttons[sel] ?? null };
            destroy = vi.fn();
        }
        const rowsNoAttach = [{ itemID: "row-1", cells: { "k-name": { text: { content: "复查" } }, "k-cat": { select: { content: "checkup" } } } }];
        const capture = captureDownload(() => exportArchiveManifestFile({
            sourceRef: { avId: "av-health", columns: healthColumns },
            moduleId: "health",
            t,
            showMessageFn: vi.fn(),
            DialogCls: ChoiceDialog as any,
            renderLedgerAllFn: async () => ({ complete: true, rows: rowsNoAttach }),
            cellTextFn: cellText,
            rowLogs,
        }));
        await capture.run;
        expect(typeof buttons["#lv-health-export-full"].onclick).toBe("function");
        const pending = buttons["#lv-health-export-full"].onclick();
        if (pending && typeof pending.then === "function") await pending;
        await vi.waitFor(() => expect(capture.read()).toContain("血压 130/85 mmHg"), { timeout: 2000 });
        const md = capture.read();
        expect(md).toContain("体征记录");
        expect(md).toContain("体征 6 条");
        expect(md).toContain("血压 130/85 mmHg");
        expect(md).toContain("心率 72 bpm");
        expect(md).toContain("晨起静息");
        expect(md).toContain("血糖 6.1 mmol/L (餐后)");
        expect(md).toContain("体重 65.2 kg");
        expect(md).toContain("体温 36.5 °C");
        expect(md).toContain("血压 140/90 mmHg");
    });
});

describe("快照导出/恢复链路：vitals 与旧格式都不丢", () => {
    function memoryPlugin() {
        const store = new Map<string, any>();
        return {
            app: {},
            settings: defaultSettings(),
            runtime: defaultRuntime(),
            loadData: vi.fn(async (name: string) => store.has(name) ? JSON.parse(JSON.stringify(store.get(name))) : null),
            saveData: vi.fn(async (name: string, val: any) => { store.set(name, JSON.parse(JSON.stringify(val))); }),
            emitHubChanged: vi.fn(),
            refreshHub: vi.fn(async () => undefined),
            _store: store,
        };
    }

    it("exportHomeSnapshot 带 rowlogs.vitals（含旧键）；restoreHomeSnapshotMerge 合并体征且保护本机新数据", async () => {
        const source = memoryPlugin();
        source._store.set("rowlogs.json", rowLogs);
        const snap = await exportHomeSnapshot(source);
        const vitals = (snap.rowlogs as any)["av-health|row-1"].vitals;
        expect(vitals).toHaveLength(7);
        expect(vitals[0]).toMatchObject({ type: "bp", val1: 130, val2: 85, pulse: 72 });
        expect(vitals[5]).toMatchObject({ systolic: 140, diastolic: 90 });

        const target = memoryPlugin();
        target._store.set("rowlogs.json", {
            "av-health|row-1": { vitals: [{ date: "2026-12-10", type: "weight", val1: 64.8, at: "local-new" }] },
            "av-health|row-2": { vitals: [{ date: "2026-12-08", type: "bp", val1: 118, val2: 76 }] },
        });
        const ok = await restoreHomeSnapshotMerge(target, snap);
        expect(ok).toBe(true);
        const merged = target._store.get("rowlogs.json");
        const mergedRow1 = merged["av-health|row-1"].vitals;
        expect(mergedRow1).toEqual(expect.arrayContaining([
            expect.objectContaining({ date: "2026-12-10", val1: 64.8 }),
            expect.objectContaining({ date: "2026-12-01", val1: 130 }),
            expect.objectContaining({ date: "2026-12-06", systolic: 140 }),
        ]));
        // 本机已有同内容 2026-12-08 不重复
        expect(merged["av-health|row-2"].vitals).toHaveLength(1);
        expect(mergedRow1).toHaveLength(8); // 1 本机新 + 7 导入
    });

    it("旧快照（无 vitals / 无 rowlogs）可恢复；mergeRowLogsForRestore 保留本机体征并幂等去重", async () => {
        const legacySnap = { settings: { onboarded: true, members: [] }, runtime: { memos: [] } } as any;
        const target = memoryPlugin();
        target._store.set("rowlogs.json", { "av-health|row-1": { vitals: [{ date: "2026-12-01", type: "bp", val1: 130, val2: 85, pulse: 72, note: "晨起静息" }] } });
        await expect(restoreHomeSnapshotMerge(target, legacySnap)).resolves.toBe(true);
        expect(target._store.get("rowlogs.json")["av-health|row-1"].vitals).toHaveLength(1);

        const merged = mergeRowLogsForRestore(
            { "av-health|row-1": { vitals: [{ date: "2026-12-01", type: "bp", val1: 130, val2: 85, pulse: 72, note: "晨起静息" }] } },
            { "av-health|row-1": { vitals: [
                { date: "2026-12-01", type: "bp", val1: 130, val2: 85, pulse: 72, note: "晨起静息", at: "other" }, // 同内容不同 at 应去重
                { date: "2026-12-02", type: "temp", val1: 36.5 },
            ] } },
        );
        expect(merged["av-health|row-1"].vitals).toHaveLength(2);
        // 旧 fuelings 兼容仍保留
        const withFuel = mergeRowLogsForRestore({}, { "av-v|r1": { fuelings: [{ date: "2026-11-20", cost: 100, liters: 20 }] } });
        expect(withFuel["av-v|r1"].fuelings).toHaveLength(1);
    });
});
