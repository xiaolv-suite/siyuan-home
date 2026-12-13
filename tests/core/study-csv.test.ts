import { describe, it, expect, afterEach } from "vitest";
import { guessMapping, planImport } from "@/core/importer";
import { decodeCsvBytes } from "@/core/bill-csv";
import { csvImportRetryRows, executeCsvPlannedRows, formatCsvImportReceipt } from "@/core/csv-import-dialog";
import { setTransport } from "@/core/siyuan";
import { homeworkKey, scoreKey } from "@/core/study/study-key";
import {
    normalizeStudyGrade,
    STUDY_CSV_GRADE_ALLOWED,
    studyCsvDecorateRows,
    studyCsvIdempotency,
    studyCsvKindCounts,
    studyCsvMappingError,
    studyCsvName,
    studyCsvReceiptNote,
    studyCsvValue,
    studyCsvWideTableError,
} from "@/core/study/study-csv";

const SCORE_COLS = [
    { key: "name", type: "text" },
    { key: "date", type: "date" },
    { key: "exam_name", type: "text" },
    { key: "exam_type", type: "select", options: ["unit", "midterm"], default: "unit" },
    { key: "subject", type: "select", options: ["math", "english"] },
    { key: "score", type: "number" },
    { key: "full_score", type: "number" },
    { key: "score_status", type: "select", options: ["planned", "taken"], default: "taken" },
    { key: "term", type: "text" },
    { key: "x_source", type: "select", options: ["manual", "csv"] },
    { key: "x_ext_id", type: "text" },
];
const HOMEWORK_COLS = [
    { key: "name", type: "text" },
    { key: "date", type: "date" },
    { key: "subject", type: "select", options: ["math", "english"] },
    { key: "hw_type", type: "select", options: ["written", "recite"], default: "written" },
    { key: "hw_status", type: "select", options: ["done", "partial", "exempt"], default: "done" },
    { key: "duration_min", type: "number" },
    { key: "term", type: "text" },
    { key: "x_source", type: "select", options: ["manual", "csv"] },
    { key: "x_ext_id", type: "text" },
];
const GRADE_COLS = [
    ...SCORE_COLS,
    { key: "grade_level", type: "select", options: ["a", "b", "c", "d", "excellent", "good", "pass", "fail"] },
];
const SCORE_TABLE = [
    ["日期", "考试名称", "考试类型", "学科", "分数"],
    ["2026-11-10", "期中", "midterm", "math", "90"],
    ["2026-11-10", "期中", "midterm", "english", "80"],
];
const SCORE_MAPPING = { 0: "date", 1: "exam_name", 2: "exam_type", 3: "subject", 4: "score" };
const HOMEWORK_TABLE = [
    ["日期", "学科", "作业状态", "用时"],
    ["2026-11-10", "math", "done", "30"],
    ["2026-11-10", "english", "exempt", ""],
];
const HOMEWORK_MAPPING = { 0: "date", 1: "subject", 2: "hw_status", 3: "duration_min" };

function scorePlan() {
    return planImport(SCORE_TABLE, SCORE_MAPPING, SCORE_COLS, "name", {
        getName: (row, mapping) => studyCsvName("study-scores", row, mapping),
        fillDefaults: true,
    });
}
function homeworkPlan() {
    return planImport(HOMEWORK_TABLE, HOMEWORK_MAPPING, HOMEWORK_COLS, "name", {
        getName: (row, mapping) => studyCsvName("study-homework", row, mapping),
        fillDefaults: true,
    });
}

function cellOf(row: any, key: string): any {
    return row.cells.find((cell: any) => cell.key === key);
}

afterEach(() => {
    setTransport(null);
});

describe("study-csv 长表校验/name/注入", () => {
    it("无 name 列时合成成绩 name，并补 member/term/x_source/x_ext_id", () => {
        const plan = scorePlan();
        expect(plan.skipped).toBe(0);
        expect(plan.rows[0].name).toBe("2026-11-10 · 期中 · 数学");
        const decorated = studyCsvDecorateRows("study-scores", plan.rows, { memberAvItemId: "row-a" });
        const [math, english] = decorated;
        expect(cellOf(math, "name")).toBeUndefined();
        expect(cellOf(math, "member")).toMatchObject({ type: "relation", value: "row-a" });
        expect(cellOf(math, "term")?.value).toBe("2026-2027-1");
        expect(cellOf(math, "x_source")?.value).toBe("csv");
        expect(cellOf(math, "full_score")?.value).toBe("100");
        expect(cellOf(math, "x_ext_id")?.value).toBe(scoreKey({
            memberAvItemId: "row-a",
            date: "2026-11-10",
            examType: "midterm",
            examName: "期中",
            subject: "math",
        }));
        expect(math.warnings).toContainEqual({ key: "full_score", message: "满分缺省按 100 导入" });
        expect(cellOf(english, "x_ext_id")?.value).toBe(scoreKey({
            memberAvItemId: "row-a",
            date: "2026-11-10",
            examType: "midterm",
            examName: "期中",
            subject: "english",
        }));
    });

    it("自动映射：考试类型/状态/名称各归其位；无名称列仍按类型合成 name", () => {
        const labels: Record<string, string> = {
            name: "名称",
            date: "日期",
            exam_name: "考试名称",
            exam_type: "考试类型",
            subject: "学科",
            score: "分数",
            score_status: "考试状态",
        };
        const headers = ["考试类型", "考试状态", "考试名称", "日期", "学科", "分数"];
        const mapping = guessMapping(headers, SCORE_COLS, (key) => labels[key] ?? key);
        expect(mapping).toEqual({
            0: "exam_type",
            1: "score_status",
            2: "exam_name",
            3: "date",
            4: "subject",
            5: "score",
        });
        const row = ["midterm", "taken", "期中", "2026-11-10", "math", "90"];
        expect(studyCsvValue(row, mapping, "exam_type")).toBe("midterm");
        expect(studyCsvValue(row, mapping, "score_status")).toBe("taken");
        expect(studyCsvValue(row, mapping, "exam_name")).toBe("期中");
        expect(studyCsvName("study-scores", row, mapping)).toBe("2026-11-10 · 期中 · 数学");

        const noNameMapping = { 0: "date", 1: "exam_type", 2: "subject", 3: "score" };
        expect(studyCsvName("study-scores", ["2026-11-10", "midterm", "math", "90"], noNameMapping))
            .toBe("2026-11-10 · 期中 · 数学");
    });

    it("等级列归一化：A/B/C/D 与 优/良/合格/待合格；未知 A* 行级错误 + 允许值", () => {
        expect(normalizeStudyGrade("A")).toBe("a");
        expect(normalizeStudyGrade("b")).toBe("b");
        expect(normalizeStudyGrade("优")).toBe("excellent");
        expect(normalizeStudyGrade("良好")).toBe("good");
        expect(normalizeStudyGrade("合格")).toBe("pass");
        expect(normalizeStudyGrade("待合格")).toBe("fail");
        expect(normalizeStudyGrade("A*")).toBeUndefined();

        const validPlan = planImport(
            [["日期", "考试名称", "学科", "等级"], ["2026-11-10", "期中", "math", "优"]],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "grade_level" },
            GRADE_COLS,
            "name",
            { getName: (row, mapping) => studyCsvName("study-scores", row, mapping), fillDefaults: true },
        );
        const decorated = studyCsvDecorateRows("study-scores", validPlan.rows, { memberAvItemId: "row-a" });
        expect(cellOf(decorated[0], "grade_level")?.value).toBe("excellent");
        expect(cellOf(decorated[0], "full_score")).toBeUndefined();

        const invalidPlan = planImport(
            [["日期", "考试名称", "学科", "等级"], ["2026-11-11", "月考", "english", "A*"]],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "grade_level" },
            GRADE_COLS,
            "name",
            { getName: (row, mapping) => studyCsvName("study-scores", row, mapping), fillDefaults: true },
        );
        expect(() => studyCsvDecorateRows("study-scores", invalidPlan.rows, { memberAvItemId: "row-a" }))
            .toThrow(STUDY_CSV_GRADE_ALLOWED);
        expect(cellOf(invalidPlan.rows[0], "x_ext_id")).toBeUndefined();

        const okPlan = planImport(
            [["日期", "考试名称", "学科", "等级"], ["2026-11-12", "期末", "math", "A"]],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "grade_level" },
            GRADE_COLS,
            "name",
            { getName: (row, mapping) => studyCsvName("study-scores", row, mapping), fillDefaults: true },
        );
        const okRows = studyCsvDecorateRows("study-scores", okPlan.rows, { memberAvItemId: "row-a" });
        expect(cellOf(okRows[0], "grade_level")?.value).toBe("a");
        expect(String(cellOf(okRows[0], "x_ext_id")?.value ?? "")).toContain("score:v1");
        expect(cellOf(okRows[0], "full_score")).toBeUndefined();
    });

    it("A* 行级错误带 CSV 行号（第 4 行）+ 允许值，0 写入", () => {
        const table = [
            ["日期", "考试名称", "学科", "等级"],
            ["2026-11-10", "月考", "math", "A"],
            ["2026-11-10", "月考", "english", "B"],
            ["2026-11-10", "月考", "math", "A*"],
        ];
        const plan = planImport(
            table,
            { 0: "date", 1: "exam_name", 2: "subject", 3: "grade_level" },
            GRADE_COLS,
            "name",
            { getName: (row, mapping) => studyCsvName("study-scores", row, mapping), fillDefaults: true },
        );
        expect(plan.rows.map((row) => row.line)).toEqual([2, 3, 4]);
        expect(() => studyCsvDecorateRows("study-scores", plan.rows, { memberAvItemId: "row-a" }))
            .toThrow(/第 4 行/);
        expect(() => studyCsvDecorateRows("study-scores", plan.rows, { memberAvItemId: "row-a" }))
            .toThrow(STUDY_CSV_GRADE_ALLOWED);
        expect(plan.rows[2].cells.some((cell) => cell.key === "x_ext_id")).toBe(false);
    });

    it("150 分制缺「满分」列：整次导入阻断（不再静默按 100 写），带行号", () => {
        const table = [
            ["日期", "考试名称", "学科", "分数"],
            ["2026-11-10", "期中", "math", "120"],
            ["2026-11-10", "期中", "english", "150"],
        ];
        const missing = planImport(
            table,
            { 0: "date", 1: "exam_name", 2: "subject", 3: "score" },
            SCORE_COLS,
            "name",
            { getName: (row, mapping) => studyCsvName("study-scores", row, mapping), fillDefaults: true },
        );
        expect(() => studyCsvDecorateRows("study-scores", missing.rows, { memberAvItemId: "row-a" }))
            .toThrow(/第 2 行.*满分/);
        expect(() => studyCsvDecorateRows("study-scores", missing.rows, { memberAvItemId: "row-a" }))
            .toThrow(/150/);

        const withFull = planImport(
            [["日期", "考试名称", "学科", "分数", "满分"], ["2026-11-10", "期中", "math", "120", "150"]],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "score", 4: "full_score" },
            SCORE_COLS,
            "name",
            { getName: (row, mapping) => studyCsvName("study-scores", row, mapping), fillDefaults: true },
        );
        const ok = studyCsvDecorateRows("study-scores", withFull.rows, { memberAvItemId: "row-a" });
        expect(cellOf(ok[0], "score")?.value).toBe("120");
        expect(cellOf(ok[0], "full_score")?.value).toBe("150");
        expect(ok[0].warnings.some((warning) => warning.key === "full_score")).toBe(false);
    });

    it("仅等级行：即使带了旧满分列也不写 full_score（不产生 100 混合态）", () => {
        const plan = planImport(
            [["日期", "考试名称", "学科", "等级", "满分"], ["2026-11-10", "月考", "math", "A", "100"]],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "grade_level", 4: "full_score" },
            GRADE_COLS,
            "name",
            { getName: (row, mapping) => studyCsvName("study-scores", row, mapping), fillDefaults: true },
        );
        const decorated = studyCsvDecorateRows("study-scores", plan.rows, { memberAvItemId: "row-a" });
        expect(cellOf(decorated[0], "grade_level")?.value).toBe("a");
        expect(cellOf(decorated[0], "full_score")).toBeUndefined();
    });

    it("作业同管道：name/term/member/x_ext_id/exempt 状态", () => {
        const plan = homeworkPlan();
        expect(plan.rows[0].name).toBe("2026-11-10 · 数学 · 作业");
        expect(plan.rows[1].name).toBe("2026-11-10 · 英语 · 作业");
        const decorated = studyCsvDecorateRows("study-homework", plan.rows, { memberAvItemId: "row-a" });
        expect(cellOf(decorated[0], "x_ext_id")?.value).toBe(homeworkKey({
            memberAvItemId: "row-a", date: "2026-11-10", subject: "math",
        }));
        expect(cellOf(decorated[1], "hw_status")?.value).toBe("exempt");
        expect(cellOf(decorated[1], "x_source")?.value).toBe("csv");
    });

    it("缺 date/exam_name/subject 映射禁用；宽表提示转置；x_* 不进映射由调用方过滤", () => {
        expect(studyCsvMappingError("study-scores", { 0: "date", 1: "subject" })).toContain("考试名称");
        expect(studyCsvMappingError("study-homework", { 0: "date", 1: "subject" })).toBeNull();
        expect(studyCsvWideTableError(["日期", "语文分数", "数学分数", "英语分数"]))
            .toContain("请先转置");
        expect(studyCsvWideTableError(["日期", "学科", "语文", "数学"])).toBeNull();
        expect(studyCsvMappingError("study-scores", { 0: "date", 1: "exam_name", 2: "subject" })).toBeNull();
    });

    it("GBK / UTF-8 解码复用 decodeCsvBytes", () => {
        const gbk = Uint8Array.from([
            0xC8, 0xD5, 0xC6, 0xDA, 0x2C, 0xD1, 0xA7, 0xBF, 0xC6, 0x0A,
            0x32, 0x30, 0x32, 0x36, 0x2D, 0x31, 0x31, 0x2D, 0x31, 0x30, 0x2C, 0xD3, 0xEF, 0xCE, 0xC4,
        ]);
        expect(decodeCsvBytes(gbk)).toContain("日期,学科");
        expect(decodeCsvBytes(gbk)).toContain("2026-11-10,语文");
        expect(decodeCsvBytes(new TextEncoder().encode("日期,学科\n2026-11-10,数学"))).toContain("数学");
    });

    it("缺成员时 decorate 抛中文错误；idempotency 绑定 x_ext_id 列", () => {
        expect(() => studyCsvDecorateRows("study-scores", scorePlan().rows, { memberAvItemId: "" }))
            .toThrow(/请选择/);
        const ref = { columns: { x_ext_id: "col-x" } };
        const idem = studyCsvIdempotency(ref);
        expect(idem?.extKeyID).toBe("col-x");
        expect(idem?.extKey).toBe("x_ext_id");
        const decorated = studyCsvDecorateRows("study-scores", scorePlan().rows, { memberAvItemId: "row-a" });
        expect(idem?.getExternalKey(decorated[0])).toMatch(/^score:v1:/);
        expect(studyCsvIdempotency({ columns: {} })).toMatchObject({ extKey: "x_ext_id" });
    });
});

describe("study-csv 五态导入（idempotentAppendDetachedRows 分支）", () => {
    function installStore() {
        const stored: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: { view: { columns: [], rows: stored, rowCount: stored.length } },
                };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                for (const cells of payload.blocksValues as any[][]) {
                    const primary = cells.find((cell) => cell.type === "block");
                    stored.push({ id: primary.itemID, cells: cells.map((cell) => ({ value: cell })) });
                }
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });
        return stored;
    }

    function ref() {
        return {
            avId: "av-scores",
            columns: {
                name: "col-name", date: "col-date", exam_name: "col-exam_name",
                exam_type: "col-exam_type", subject: "col-subject", score: "col-score",
                full_score: "col-full_score", score_status: "col-score_status",
                term: "col-term", x_source: "col-x_source", x_ext_id: "col-x_ext_id",
                member: "col-member",
            },
        };
    }

    function plannedRows() {
        return studyCsvDecorateRows("study-scores", scorePlan().rows, { memberAvItemId: "row-a" });
    }

    function executeOptions(rows: any[]) {
        return {
            active: "study-scores",
            ref: ref(),
            schemaCols: SCORE_COLS,
            t: (key: string) => key,
            plannedRows: rows,
            idempotency: {
                extKeyID: "col-x_ext_id",
                getExternalKey: (row: any) => String(cellOf(row, "x_ext_id")?.value ?? ""),
            },
            studyGuardFn: async () => ({}) as any,
        } as any;
    }

    it("ok：首次两行成功；重复文件全部 skippedExisting", async () => {
        const stored = installStore();
        const rows = plannedRows();
        const first = await executeCsvPlannedRows(executeOptions(rows));
        expect(first).toEqual({ ok: 2, failed: [], partial: [], pending: [], skippedExisting: 0 });
        expect(stored).toHaveLength(2);
        const second = await executeCsvPlannedRows(executeOptions(rows));
        expect(second).toEqual({ ok: 0, failed: [], partial: [], pending: [], skippedExisting: 2 });
        expect(stored).toHaveLength(2);
    });

    it("pending/failed 与重试：网络未知不重试，确定失败才进重试队列", async () => {
        const rows = plannedRows();
        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { columns: [], rows: [], rowCount: 0 } } };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                throw new TypeError("Failed to fetch");
            }
            return { code: 0, msg: "", data: {} };
        });
        const pending = await executeCsvPlannedRows(executeOptions(rows));
        expect(pending.ok).toBe(0);
        expect(pending.pending).toEqual([1, 2]);
        expect(csvImportRetryRows(rows, pending).rows).toEqual([]);

        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { columns: [], rows: [], rowCount: 0 } } };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                throw new Error("kernel rejected");
            }
            return { code: 0, msg: "", data: {} };
        });
        const failed = await executeCsvPlannedRows(executeOptions(rows));
        expect(failed.failed).toEqual([1, 2]);
        expect(failed.pending).toEqual([]);
        const retry = csvImportRetryRows(rows, failed);
        expect(retry.rows).toHaveLength(2);
        expect(retry.rowNumbers).toEqual([1, 2]);
    });

    it("partial / pending 不进入自动重试，只有 failed 可重试", () => {
        const rows = [{ name: "r1" }, { name: "r2" }, { name: "r3" }, { name: "r4" }];
        const retry = csvImportRetryRows(rows, {
            ok: 0,
            partial: [2],
            pending: [3],
            failed: [4],
            skippedExisting: 1,
        });
        expect(retry.rowNumbers).toEqual([4]);
        expect(retry.rows.map((row) => row.name)).toEqual(["r4"]);
    });
});

const SCALE_COLS = [
    ...SCORE_COLS,
    { key: "score_kind", type: "select", options: ["percent", "letter", "ib", "descriptor", "pass_fail", "pum"] },
    { key: "grade", type: "text" },
    { key: "grade_scale", type: "text" },
    { key: "grade_level", type: "select", options: ["a", "b", "c", "d", "excellent", "good", "pass", "fail"] },
];

function scalePlan(headers: string[], row: string[], mapping: Record<number, string | undefined>) {
    return planImport([headers, row], mapping, SCALE_COLS, "name", {
        getName: (r, m) => studyCsvName("study-scores", r, m),
        fillDefaults: true,
    });
}

describe("study-csv 1.0a 量表列（WO-16-03 / R5）", () => {
    it("新列导入：等级按量表规范化，量表落库，不补满分", () => {
        const plan = scalePlan(
            ["日期", "考试名称", "学科", "评分方式", "等级（量表）", "量表"],
            ["2026-11-10", "期中", "math", "ib", "7", "ib-dp"],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "score_kind", 4: "grade", 5: "grade_scale" },
        );
        const rows = studyCsvDecorateRows("study-scores", plan.rows, { memberAvItemId: "row-a" });
        expect(cellOf(rows[0], "grade")?.value).toBe("7");
        expect(cellOf(rows[0], "grade_scale")?.value).toBe("ib-dp");
        expect(cellOf(rows[0], "score_kind")?.value).toBe("ib");
        expect(cellOf(rows[0], "grade_level")).toBeUndefined();
        expect(cellOf(rows[0], "full_score")).toBeUndefined();
        expect(String(cellOf(rows[0], "x_ext_id")?.value ?? "")).toContain("score:v1");
    });

    it("可表示时镜像 grade_level（a），A* 不降档（不写镜像）", () => {
        const mirrorPlan = scalePlan(
            ["日期", "考试名称", "学科", "等级（量表）", "量表"],
            ["2026-11-10", "期中", "math", "a", "school-a-d"],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "grade", 4: "grade_scale" },
        );
        const mirrored = studyCsvDecorateRows("study-scores", mirrorPlan.rows, { memberAvItemId: "row-a" });
        expect(cellOf(mirrored[0], "grade")?.value).toBe("A");
        expect(cellOf(mirrored[0], "grade_level")?.value).toBe("a");

        const starPlan = scalePlan(
            ["日期", "考试名称", "学科", "等级（量表）", "量表"],
            ["2026-11-11", "月考", "english", "A*", "cambridge-igcse"],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "grade", 4: "grade_scale" },
        );
        const starred = studyCsvDecorateRows("study-scores", starPlan.rows, { memberAvItemId: "row-a" });
        expect(cellOf(starred[0], "grade")?.value).toBe("A*");
        expect(cellOf(starred[0], "grade_scale")?.value).toBe("cambridge-igcse");
        expect(cellOf(starred[0], "grade_level")).toBeUndefined();
    });

    it("越界等级 → 行级错误并列出该量表允许值，不写 x_ext_id", () => {
        const plan = scalePlan(
            ["日期", "考试名称", "学科", "等级（量表）", "量表"],
            ["2026-11-10", "期中", "math", "A*", "school-a-d"],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "grade", 4: "grade_scale" },
        );
        expect(() => studyCsvDecorateRows("study-scores", plan.rows, { memberAvItemId: "row-a" }))
            .toThrow("允许值：A、B、C、D");
        expect(cellOf(plan.rows[0], "x_ext_id")).toBeUndefined();
    });

    it("未知量表 / 未知评分方式 → 行级错误", () => {
        const unknownScale = scalePlan(
            ["日期", "考试名称", "学科", "等级（量表）", "量表"],
            ["2026-11-10", "期中", "math", "A", "school-xyz"],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "grade", 4: "grade_scale" },
        );
        expect(() => studyCsvDecorateRows("study-scores", unknownScale.rows, { memberAvItemId: "row-a" }))
            .toThrow("不是已知量表");

        const kindPlan = scalePlan(
            ["日期", "考试名称", "学科", "评分方式"],
            ["2026-11-10", "期中", "math", "gpa"],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "score_kind" },
        );
        expect(() => studyCsvDecorateRows("study-scores", kindPlan.rows, { memberAvItemId: "row-a" }))
            .toThrow("不是有效评分方式");
    });

    it("旧文件（等级列 → grade_level）行为不变", () => {
        const plan = planImport(
            [["日期", "考试名称", "学科", "等级"], ["2026-11-10", "期中", "math", "A"]],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "grade_level" },
            SCALE_COLS,
            "name",
            { getName: (row, mapping) => studyCsvName("study-scores", row, mapping), fillDefaults: true },
        );
        const rows = studyCsvDecorateRows("study-scores", plan.rows, { memberAvItemId: "row-a" });
        expect(cellOf(rows[0], "grade_level")?.value).toBe("a");
        expect(cellOf(rows[0], "grade")).toBeUndefined();
        expect(cellOf(rows[0], "grade_scale")).toBeUndefined();
    });

    it("表头自动映射：等级（量表）→ grade，等级→legacy grade_level，不并排抢列", () => {
        const labels: Record<string, string> = {
            score_kind: "评分方式",
            grade: "等级（量表）",
            grade_scale: "量表",
            grade_level: "等级",
        };
        const mapping = guessMapping(
            ["日期", "考试名称", "学科", "评分方式", "等级（量表）", "量表", "等级"],
            SCALE_COLS,
            (key) => labels[key] ?? key,
        );
        expect(mapping).toMatchObject({ 3: "score_kind", 4: "grade", 5: "grade_scale", 6: "grade_level" });

        const legacy = guessMapping(["日期", "考试名称", "学科", "等级"], SCALE_COLS, (key) => labels[key] ?? key);
        expect(legacy[3]).toBe("grade_level");
    });

    it("回执分类型计数：等级行/百分制行各自计数并附在回执末尾", () => {
        const plan = planImport(
            [
                ["日期", "考试名称", "学科", "分数", "等级", "等级（量表）", "量表"],
                ["2026-11-10", "期中", "math", "90", "", "", ""],
                ["2026-11-10", "期中", "english", "", "", "A", "school-a-d"],
            ],
            { 0: "date", 1: "exam_name", 2: "subject", 3: "score", 4: "grade_level", 5: "grade", 6: "grade_scale" },
            SCALE_COLS,
            "name",
            { getName: (row, mapping) => studyCsvName("study-scores", row, mapping), fillDefaults: true },
        );
        const rows = studyCsvDecorateRows("study-scores", plan.rows, { memberAvItemId: "row-a" });
        expect(studyCsvKindCounts(rows)).toEqual({ gradeRows: 1, percentRows: 1 });
        const note = studyCsvReceiptNote(rows, (key) => ({
            "study.csv.receiptKinds": "其中等级行 ${g} 条、百分制行 ${p} 条",
        } as Record<string, string>)[key] ?? key);
        expect(note).toBe("其中等级行 1 条、百分制行 1 条");
        const receipt = formatCsvImportReceipt(
            { ok: 2, failed: [], partial: [], pending: [], skippedExisting: 0 },
            (key) => ({
                "ledger.importDone": "导入完成：成功 ${ok} 行，跳过 ${skip} 行",
            } as Record<string, string>)[key] ?? key,
            note,
        );
        expect(receipt).toContain("导入完成：成功 2 行");
        expect(receipt).toContain("其中等级行 1 条、百分制行 1 条");
        expect(studyCsvReceiptNote([], () => "x")).toBeNull();
    });
});
