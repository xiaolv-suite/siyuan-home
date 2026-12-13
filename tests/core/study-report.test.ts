/**
 * 1.0a / WO-16-05：家长报告单纯模型 + 打印 HTML。
 * 关注点：等级为主、描述缺失不编、无默认 boundary、IB 不完整不显示 /45、
 * 缺测/待补计数、同科同量表取最近一条、跨量表不合并。
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { StudyScoreRow, StudySubject } from "@/core/study/study-domain";
import {
    buildStudyReport,
    ibSummaryNote,
    studyReportBoundaryText,
    studyReportDescriptorText,
    studyReportHtml,
} from "@/core/study/study-report";

const zh = JSON.parse(
    readFileSync(fileURLToPath(new URL("../../public/i18n/zh-CN.json", import.meta.url)), "utf8"),
) as Record<string, string>;
const t = (key: string): string => zh[key] ?? key;

function row(partial: Partial<StudyScoreRow> & { date: string; subject: StudySubject }): StudyScoreRow {
    return { memberAvItemId: "row-a", ...partial };
}

const BASE = { childName: "小满", term: "2026-2027-1", reportDate: "2026-12-13" };

function build(rows: StudyScoreRow[], extra: Partial<typeof BASE> = {}) {
    return buildStudyReport({ ...BASE, ...extra, rows });
}

describe("study-report 聚合：量表分组与最近一条", () => {
    it("A–D 单量表：每科一条、描述取量表、分布 n 与 legend", () => {
        const report = build([
            row({ date: "2026-10-01", subject: "chinese", grade: "A", gradeScale: "school-a-d", scoreKind: "letter" }),
            row({ date: "2026-11-01", subject: "math", grade: "B", gradeScale: "school-a-d", scoreKind: "letter", note: "计算粗心" }),
            row({ date: "2026-09-01", subject: "math", grade: "C", gradeScale: "school-a-d", scoreKind: "letter" }),
        ]);
        expect(report.empty).toBe(false);
        expect(report.groups).toHaveLength(1);
        const group = report.groups[0];
        expect(group.scale).toBe("school-a-d");
        expect(group.entries.map((entry) => [entry.subject, entry.code])).toEqual([
            ["chinese", "A"],
            ["math", "B"],
        ]);
        expect(group.entries[0].descriptorKey).toBe("study.scale.school-a-d.desc.a");
        expect(group.entries[1].note).toBe("计算粗心");
        expect(group.legend.map((item) => item.code)).toEqual(["A", "B", "C", "D"]);
        expect(group.boundary).toBeNull();
        expect(report.totalRows).toBe(3);
    });

    it("同科同量表按日期取最近；同日期按考试名/itemID 确定", () => {
        const report = build([
            row({ date: "2026-11-01", subject: "math", examName: "期中", grade: "B", gradeScale: "school-a-d" }),
            row({ date: "2026-11-01", subject: "math", examName: "月考", grade: "A", gradeScale: "school-a-d", itemID: "z" }),
            row({ date: "2026-10-01", subject: "math", examName: "单元", grade: "C", gradeScale: "school-a-d" }),
        ]);
        const entry = report.groups[0].entries[0];
        expect(entry.code).toBe("B");
        expect(entry.date).toBe("2026-11-01");
    });

    it("旧行（grade_level）进 legacy 组、无描述、表头标 legacy", () => {
        const report = build([
            row({ date: "2026-11-01", subject: "english", gradeLevel: "excellent" }),
        ]);
        const group = report.groups[0];
        expect(group.scale).toBe("legacy-cn-level");
        expect(group.legacy).toBe(true);
        const entry = group.entries[0];
        expect(entry.code).toBe("优");
        expect(entry.descriptorKey).toBeNull();
        expect(studyReportDescriptorText(entry, t)).toBe("");
        expect(group.legend).toHaveLength(8);
    });

    it("多量表：同科不同量表分卡，不合并、不换算", () => {
        const report = build([
            row({ date: "2026-11-01", subject: "math", grade: "B", gradeScale: "school-a-d", scoreKind: "letter" }),
            row({ date: "2026-11-02", subject: "physics", grade: "7", gradeScale: "ib-dp", scoreKind: "ib" }),
            row({ date: "2026-11-03", subject: "english", grade: "A*", gradeScale: "cambridge-igcse", scoreKind: "letter" }),
        ]);
        expect(report.groups.map((group) => group.scale)).toEqual([
            "cambridge-igcse",
            "ib-dp",
            "school-a-d",
        ]);
        for (const group of report.groups) {
            expect(group.entries).toHaveLength(1);
        }
        expect(report.groups.find((group) => group.scale === "cambridge-igcse")!.entries[0].code).toBe("A*");
    });

    it("只有百分制的行：等级显示空（报告用 —），小字保留分数", () => {
        const report = build([
            row({ date: "2026-11-01", subject: "math", score: 92, fullScore: 100 }),
        ]);
        const group = report.groups[0];
        expect(group.scale).toBe("legacy-percent");
        const entry = group.entries[0];
        expect(entry.code).toBeNull();
        expect(entry.percent).toBe(92);
        expect(entry.score).toBe(92);
        expect(group.legend).toEqual([]);
    });

    it("缺测/待补计数：absent/exempt/pending 分开；planned 与 other 不计入", () => {
        const report = build([
            row({ date: "2026-11-01", subject: "math", grade: "A", gradeScale: "school-a-d" }),
            row({ date: "2026-11-01", subject: "english", scoreStatus: "absent" }),
            row({ date: "2026-11-01", subject: "physics", scoreStatus: "exempt" }),
            row({ date: "2026-11-01", subject: "chinese", scoreStatus: "taken" }),
            row({ date: "2026-11-01", subject: "history", scoreStatus: "planned" }),
            row({ date: "2026-11-01", subject: "other", score: 90, fullScore: 100 }),
        ]);
        expect(report.missing).toEqual({ absent: 1, exempt: 1, pending: 1 });
        expect(report.otherRows).toBe(1);
        expect(report.totalRows).toBe(6);
        expect(report.groups.flatMap((group) => group.entries.map((entry) => entry.subject))).toEqual(["math"]);
    });

    it("空学期：empty=true，不产出假科目", () => {
        const report = build([]);
        expect(report.empty).toBe(true);
        expect(report.groups).toEqual([]);
        expect(report.ib).toBeNull();
    });
});

describe("study-report IB 完整性", () => {
    const ibRows = (subjects: StudySubject[]) => subjects.map((subject, index) =>
        row({
            date: "2026-11-01",
            subject,
            grade: String(7 - (index % 3)),
            gradeScale: "ib-dp",
            scoreKind: "ib",
        }));

    it("少于 6 科：未完整（n/6 科），无 /45", () => {
        const report = build(ibRows(["math", "english", "physics", "chemistry", "biology"]));
        expect(report.ib).toMatchObject({ subjectCount: 5, coreRecorded: false, complete: false, total: null });
        expect(ibSummaryNote(report.ib!, t)).toBe("未完整（5/6 科）");
        expect(studyReportHtml(report, t)).not.toMatch(/\d+\s*\/\s*45/);
    });

    it("满 6 科：给 6 科合计，但核心未记录仍不显示 /45", () => {
        const report = build(ibRows(["math", "english", "physics", "chemistry", "biology", "history"]));
        expect(report.ib).toMatchObject({ subjectCount: 6, complete: false, total: null });
        expect(report.ib!.sum).toBe(7 + 6 + 5 + 7 + 6 + 5);
        expect(ibSummaryNote(report.ib!, t)).toContain("6 科合计 36/42");
        expect(studyReportHtml(report, t)).not.toMatch(/\d+\s*\/\s*45/);
    });
});

describe("study-report boundary：只在配置且有来源时出现", () => {
    it("内置量表的报告分组一律无 boundary（不预置 A=90）", () => {
        const report = build([
            row({ date: "2026-11-01", subject: "math", grade: "A", gradeScale: "school-a-d" }),
            row({ date: "2026-11-02", subject: "physics", grade: "7", gradeScale: "ib-dp" }),
        ]);
        for (const group of report.groups) expect(group.boundary).toBeNull();
        expect(studyReportHtml(report, t)).not.toContain("区间：");
    });

    it("有来源的区间按区段 + 来源 + 生效日渲染", () => {
        const text = studyReportBoundaryText({
            source: "XX 学校 2026 手册",
            effectiveFrom: "2026-09-01",
            ranges: [{ grade: "A", min: 90, max: 100 }, { grade: "B", min: 80, max: 89 }],
        }, t);
        expect(text).toBe("区间：A 90–100 · B 80–89（来源：XX 学校 2026 手册） · 生效 2026-09-01");
    });
});

describe("study-report 打印 HTML（快照 + 硬约束）", () => {
    const report = build([
        row({ date: "2026-11-01", subject: "chinese", grade: "A", gradeScale: "school-a-d", note: "朗读好" }),
        row({ date: "2026-11-02", subject: "english", gradeLevel: "good" }),
        row({ date: "2026-11-03", subject: "math", score: 88, fullScore: 100 }),
        row({ date: "2026-11-04", subject: "english", scoreStatus: "absent" }),
    ]);
    const html = studyReportHtml(report, t);

    it("固定要素：标题/孩子/学期/日期/免责声明/打印按钮隐藏", () => {
        expect(html).toContain("<!doctype html>");
        expect(html).toContain("家长报告单");
        expect(html).toContain("小满");
        expect(html).toContain("2026-2027-1");
        expect(html).toContain("2026-12-13");
        expect(html).toContain("家长自用记录，非学校官方成绩单");
        expect(html).toContain("@media print{.noprint{display:none}");
        expect(html).toContain("window.print()");
        expect(html).toContain("缺考 1 条");
    });

    it("表头区分「等级（量表）」与「等级（旧）」；描述缺失显示未配置", () => {
        expect(html).toContain("等级（量表）");
        expect(html).toContain("等级（旧）");
        expect(html).toContain("未配置描述");
        expect(html).toContain("朗读好");
    });

    it("无假精度：不出现 /45、不出现「相当于」或百分比换算", () => {
        expect(html).not.toContain("/45");
        expect(html).not.toContain("相当于");
        expect(html).not.toContain("≈");
    });

    it("孩子名与备注做 HTML 转义", () => {
        const risky = buildStudyReport({
            ...BASE,
            childName: '<b>A&B</b>',
            rows: [row({ date: "2026-11-01", subject: "math", grade: "A", gradeScale: "school-a-d", note: "<script>x</script>" })],
        });
        const escaped = studyReportHtml(risky, t);
        expect(escaped).toContain("&lt;b&gt;A&amp;B&lt;/b&gt;");
        expect(escaped).not.toContain("<script>x</script>");
        expect(escaped).toContain("&lt;script&gt;x&lt;/script&gt;");
    });

    it("快照", () => {
        expect(html).toMatchSnapshot();
    });
});
