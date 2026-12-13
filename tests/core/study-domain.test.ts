/**
 * 1.0a / WO-16-02：评分方式与量表的有效值推导 + 读路径四形态。
 * 锁定「只推导、不回写」：旧行不与 12.15.2 的读出字段打架，新列缺失时走 legacy fallback。
 */
import { describe, it, expect } from "vitest";
import type { StudyAvRowLike } from "@/core/study/study-domain";
import {
    LEGACY_CN_LEVEL_CODES,
    LEGACY_CN_LEVEL_SCALE,
    LEGACY_GRADE_LEVEL_BY_CODE,
    LEGACY_PERCENT_SCALE,
    findStudyScaleWithLegacy,
    isStudyScoreKind,
    normalizeStudyScoreRow,
    resolveStudyGrade,
    studyGradeLevelMirror,
} from "@/core/study/study-domain";
import {
    LEGACY_CN_LEVEL_SCALE_ID,
    LEGACY_PERCENT_SCALE_ID,
    STUDY_SCALES,
    findStudyScale,
} from "@/core/study/study-scale";

const COLUMNS_FULL = {
    name: "k-name", member: "k-member", date: "k-date", term: "k-term",
    exam_name: "k-exam_name", exam_type: "k-exam_type", subject: "k-subject",
    score_status: "k-score_status", score: "k-score", full_score: "k-full_score",
    score_kind: "k-score_kind", grade: "k-grade", grade_scale: "k-grade_scale",
    grade_level: "k-grade_level", class_avg: "k-class_avg", class_rank: "k-class_rank",
    grade_rank: "k-grade_rank", x_source: "k-x_source", x_ext_id: "k-x_ext_id",
    attachments: "k-attachments", tags: "k-tags", note: "k-note",
};
/** 12.15.2 的旧台账：没有三列，读路径必须仍能工作。 */
const COLUMNS_LEGACY = {
    name: "k-name", member: "k-member", date: "k-date", term: "k-term",
    exam_name: "k-exam_name", exam_type: "k-exam_type", subject: "k-subject",
    score_status: "k-score_status", score: "k-score", full_score: "k-full_score",
    grade_level: "k-grade_level", class_avg: "k-class_avg", class_rank: "k-class_rank",
    grade_rank: "k-grade_rank", x_source: "k-x_source", x_ext_id: "k-x_ext_id",
    attachments: "k-attachments", tags: "k-tags", note: "k-note",
};

function rel(id: string) {
    return { type: "relation", relation: { blockIDs: [id] } };
}
function text(value: string) {
    return { type: "text", text: { content: value } };
}
function sel(value: string) {
    return { type: "select", mSelect: [{ content: value }] };
}
function num(value: number) {
    return { type: "number", number: { content: value, isNotEmpty: true } };
}
function dateCell(value: string) {
    const [year, month, day] = value.split("-").map(Number);
    return { type: "date", date: { content: new Date(year, month - 1, day, 12).getTime(), isNotEmpty: true } };
}
function makeRow(itemID: string, fields: Record<string, unknown>): StudyAvRowLike {
    const cells: Record<string, any> = {};
    for (const [key, value] of Object.entries(fields)) cells[`k-${key}`] = value;
    return { itemID, cells };
}
const BASE = {
    member: rel("row-a"),
    date: dateCell("2026-11-10"),
    subject: sel("math"),
    score_status: sel("taken"),
};

describe("1.0a resolveStudyGrade：四种行形态 → 有效评分方式/等级/量表", () => {
    it("旧行只有 score/full_score → percent + legacy-percent，无等级", () => {
        expect(resolveStudyGrade({ score: 90, fullScore: 100 })).toEqual({
            scoreKind: "percent",
            gradeScale: LEGACY_PERCENT_SCALE_ID,
        });
    });

    it("旧行只有 grade_level → legacy-cn-level 桶，code 用显示值", () => {
        expect(resolveStudyGrade({ gradeLevel: "a" })).toEqual({
            scoreKind: "descriptor",
            grade: "A",
            gradeScale: LEGACY_CN_LEVEL_SCALE_ID,
        });
        expect(resolveStudyGrade({ gradeLevel: "excellent" })).toMatchObject({
            grade: "优",
            gradeScale: LEGACY_CN_LEVEL_SCALE_ID,
        });
    });

    it("两者都有 → 以百分制为主（kind=percent），等级仍可显示", () => {
        expect(resolveStudyGrade({ gradeLevel: "a", score: 90, fullScore: 100 })).toEqual({
            scoreKind: "percent",
            grade: "A",
            gradeScale: LEGACY_CN_LEVEL_SCALE_ID,
        });
    });

    it("两者都有但分数不可计算（满分 0/越界）→ 仍是等级行", () => {
        expect(resolveStudyGrade({ gradeLevel: "b", score: 120, fullScore: 100 }).scoreKind).toBe("descriptor");
        expect(resolveStudyGrade({ gradeLevel: "b", score: 5, fullScore: 0 }).scoreKind).toBe("descriptor");
    });

    it("新行 grade + grade_scale → 按量表规范化 code，kind 取量表 kind", () => {
        expect(resolveStudyGrade({ grade: "a", gradeScale: "school-a-d" })).toEqual({
            scoreKind: "letter",
            grade: "A",
            gradeScale: "school-a-d",
        });
        expect(resolveStudyGrade({ grade: "7", gradeScale: "ib-dp" })).toEqual({
            scoreKind: "ib",
            grade: "7",
            gradeScale: "ib-dp",
        });
        expect(resolveStudyGrade({ grade: "p", gradeScale: "pass-fail" })).toEqual({
            scoreKind: "pass_fail",
            grade: "P",
            gradeScale: "pass-fail",
        });
    });

    it("显式 score_kind 优先于推导", () => {
        expect(resolveStudyGrade({ scoreKind: "pum", grade: "77", gradeScale: "school-a-d" }).scoreKind).toBe("pum");
        expect(resolveStudyGrade({ scoreKind: "percent", grade: "A", gradeScale: "school-a-d" }).scoreKind).toBe("percent");
        expect(resolveStudyGrade({ scoreKind: "bogus", grade: "A" }).scoreKind).toBe("letter");
    });

    it("量表未知 → 回退默认量表；值不在默认量表时原样保留，不裁剪", () => {
        expect(resolveStudyGrade({ grade: "A", gradeScale: "school-xyz" })).toEqual({
            scoreKind: "letter",
            grade: "A",
            gradeScale: "school-a-d",
        });
        expect(resolveStudyGrade({ grade: "A*", gradeScale: "school-xyz" })).toEqual({
            scoreKind: "letter",
            grade: "A*",
            gradeScale: "school-a-d",
        });
        // 中文等级在默认量表里没有 → 退到 legacy 桶，仍可解释。
        expect(resolveStudyGrade({ grade: "优" })).toEqual({
            scoreKind: "descriptor",
            grade: "优",
            gradeScale: LEGACY_CN_LEVEL_SCALE_ID,
        });
    });

    it("显式量表不含该值 → 保留原值（旧数据不丢、不静默降档）", () => {
        expect(resolveStudyGrade({ grade: "A*", gradeScale: "school-a-d" })).toEqual({
            scoreKind: "letter",
            grade: "A*",
            gradeScale: "school-a-d",
        });
    });

    it("空行/空值安全：没有分数也没有等级 → percent + legacy-percent", () => {
        expect(resolveStudyGrade({})).toEqual({ scoreKind: "percent", gradeScale: LEGACY_PERCENT_SCALE_ID });
        expect(resolveStudyGrade({ grade: "  ", gradeScale: "  ", score: null, fullScore: null })).toEqual({
            scoreKind: "percent",
            gradeScale: LEGACY_PERCENT_SCALE_ID,
        });
    });

    it("isStudyScoreKind 只认 6 个值，不含 gpa", () => {
        for (const kind of ["percent", "letter", "ib", "descriptor", "pass_fail", "pum"]) {
            expect(isStudyScoreKind(kind), kind).toBe(true);
        }
        expect(isStudyScoreKind("gpa")).toBe(false);
        expect(isStudyScoreKind(null)).toBe(false);
    });
});

describe("1.0a legacy 量表只读视图", () => {
    it("不进内置目录：仍有且只有 9 套，findStudyScale 不认 legacy", () => {
        expect(STUDY_SCALES).toHaveLength(9);
        expect(findStudyScale(LEGACY_CN_LEVEL_SCALE_ID)).toBeUndefined();
        expect(findStudyScale(LEGACY_PERCENT_SCALE_ID)).toBeUndefined();
        expect(findStudyScaleWithLegacy(LEGACY_CN_LEVEL_SCALE_ID)).toBe(LEGACY_CN_LEVEL_SCALE);
        expect(findStudyScaleWithLegacy(LEGACY_PERCENT_SCALE_ID)).toBe(LEGACY_PERCENT_SCALE);
        expect(findStudyScaleWithLegacy("school-a-d")?.id).toBe("school-a-d");
        expect(findStudyScaleWithLegacy("nope")).toBeUndefined();
        expect(findStudyScaleWithLegacy("")).toBeUndefined();
    });

    it("legacy-cn-level：8 个 code、档位 4…1 两套并列、无 boundary/gpa", () => {
        expect(LEGACY_CN_LEVEL_SCALE.values.map((value) => value.code)).toEqual([
            "A", "B", "C", "D", "优", "良", "合格", "待合格",
        ]);
        expect(LEGACY_CN_LEVEL_SCALE.ordinal).toBe(true);
        expect(LEGACY_CN_LEVEL_SCALE.values.map((value) => value.order)).toEqual([4, 3, 2, 1, 4, 3, 2, 1]);
        expect(LEGACY_CN_LEVEL_SCALE.boundaries).toBeUndefined();
        expect(LEGACY_CN_LEVEL_SCALE.gpaPoints).toBeUndefined();
        expect(LEGACY_PERCENT_SCALE.values).toEqual([]);
        expect(LEGACY_PERCENT_SCALE.ordinal).toBe(false);
    });

    it("8 值映射与反向映射一一对应", () => {
        expect(Object.keys(LEGACY_CN_LEVEL_CODES)).toHaveLength(8);
        for (const [level, code] of Object.entries(LEGACY_CN_LEVEL_CODES)) {
            expect(LEGACY_GRADE_LEVEL_BY_CODE[code], level).toBe(level);
        }
    });
});

describe("1.0a studyGradeLevelMirror：只镜像可表示的等级", () => {
    it("A–D 与 优/良/合格/待合格 可镜像", () => {
        expect(studyGradeLevelMirror("school-a-d", "A")).toBe("a");
        expect(studyGradeLevelMirror("school-a-d", "d")).toBe("d");
        expect(studyGradeLevelMirror("legacy-cn-level", "优")).toBe("excellent");
        expect(studyGradeLevelMirror("legacy-cn-level", "待合格")).toBe("fail");
        expect(studyGradeLevelMirror("legacy-cn-level", "C")).toBe("c");
    });

    it("A*/9/7/P 等不可表示 → null，不降档", () => {
        expect(studyGradeLevelMirror("cambridge-igcse", "A*")).toBeNull();
        expect(studyGradeLevelMirror("gcse-9-1", "9")).toBeNull();
        expect(studyGradeLevelMirror("ib-dp", "7")).toBeNull();
        expect(studyGradeLevelMirror("pass-fail", "P")).toBeNull();
        expect(studyGradeLevelMirror("school-a-d", "A*")).toBeNull();
    });

    it("空值/未知量表 → null", () => {
        expect(studyGradeLevelMirror(null, "A")).toBeNull();
        expect(studyGradeLevelMirror("nope", "A")).toBeNull();
        expect(studyGradeLevelMirror("school-a-d", "")).toBeNull();
    });
});

describe("1.0a normalizeStudyScoreRow：四形态读出行", () => {
    it("旧行只有分数：旧字段不变，新字段是 percent + legacy-percent", () => {
        const row = normalizeStudyScoreRow(
            makeRow("r1", { ...BASE, score: num(90), full_score: num(100) }),
            COLUMNS_FULL,
        );
        expect(row).toMatchObject({
            itemID: "r1",
            memberAvItemId: "row-a",
            date: "2026-11-10",
            subject: "math",
            score: 90,
            fullScore: 100,
            scoreKind: "percent",
            gradeScale: LEGACY_PERCENT_SCALE_ID,
        });
        expect(row?.grade).toBeUndefined();
        expect(row?.gradeLevel).toBeUndefined();
    });

    it("旧行只有 grade_level：读出 legacy-cn-level 等级，gradeLevel 仍保留", () => {
        const row = normalizeStudyScoreRow(
            makeRow("r2", { ...BASE, grade_level: sel("excellent") }),
            COLUMNS_FULL,
        );
        expect(row).toMatchObject({
            gradeLevel: "excellent",
            grade: "优",
            gradeScale: LEGACY_CN_LEVEL_SCALE_ID,
            scoreKind: "descriptor",
        });
        expect(row?.score).toBeNull();
    });

    it("旧行两者都有：百分制为主，等级作附注", () => {
        const row = normalizeStudyScoreRow(
            makeRow("r3", { ...BASE, score: num(95), full_score: num(100), grade_level: sel("a") }),
            COLUMNS_FULL,
        );
        expect(row).toMatchObject({
            score: 95,
            gradeLevel: "a",
            scoreKind: "percent",
            grade: "A",
            gradeScale: LEGACY_CN_LEVEL_SCALE_ID,
        });
    });

    it("1.0a 新行：三列直接生效，gradeLevel 为空（未镜像）", () => {
        const row = normalizeStudyScoreRow(
            makeRow("r4", { ...BASE, score_kind: sel("ib"), grade: text("7"), grade_scale: text("ib-dp") }),
            COLUMNS_FULL,
        );
        expect(row).toMatchObject({
            scoreKind: "ib",
            grade: "7",
            gradeScale: "ib-dp",
        });
        expect(row?.gradeLevel).toBeUndefined();
        expect(row?.score).toBeNull();
    });

    it("旧台账（缺三列）不报错：仍按 legacy fallback 读出", () => {
        const graded = normalizeStudyScoreRow(
            makeRow("r5", { ...BASE, grade_level: sel("good") }),
            COLUMNS_LEGACY,
        );
        expect(graded).toMatchObject({ grade: "良", gradeScale: LEGACY_CN_LEVEL_SCALE_ID });

        const scored = normalizeStudyScoreRow(
            makeRow("r6", { ...BASE, score: num(80), full_score: num(100) }),
            COLUMNS_LEGACY,
        );
        expect(scored).toMatchObject({ scoreKind: "percent", gradeScale: LEGACY_PERCENT_SCALE_ID });
    });
});
