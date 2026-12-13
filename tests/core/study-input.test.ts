import { describe, it, expect } from "vitest";
import {
    homeworkDefaults,
    homeworkName,
    homeworkTemplateFromRows,
    scoreDefaults,
    scoreName,
    validateHomeworkBatch,
    validateHomeworkInput,
    validateScoreBatch,
    validateScoreInput,
    type StudyScoreDraft,
} from "@/core/study/study-input";

const SCORE_BASE: StudyScoreDraft = {
    memberAvItemId: "20260101-abc",
    date: "2026-11-10",
    examName: "期中",
    subject: "math",
};

const HOMEWORK_BASE = {
    memberAvItemId: "20260101-abc",
    date: "2026-11-10",
    subject: "math",
};

describe("study-input 默认值与 name 合成", () => {
    it("成绩默认：今天/单元测试/已考/满分 100/学期推导", () => {
        expect(scoreDefaults("2026-11-10")).toEqual({
            date: "2026-11-10",
            term: "2026-2027-1",
            examType: "unit",
            scoreStatus: "taken",
            fullScore: 100,
        });
        expect(scoreDefaults(new Date(2026, 0, 2)).date).toBe("2026-01-02");
        expect(scoreDefaults(new Date(2026, 0, 2)).term).toBe("2025-2026-1");
    });

    it("作业默认：今天/书面/已完成/学期推导（8 月归上一学年）", () => {
        expect(homeworkDefaults("2027-08-15")).toEqual({
            date: "2027-08-15",
            term: "2026-2027-2",
            hwType: "written",
            hwStatus: "done",
        });
    });

    it("昨天同科模板：只取前一天、按学科去重、类型回退 written", () => {
        const rows = [
            { date: "2026-12-11", subject: "math", hwType: "written" },
            { date: "2026-12-11", subject: "english", hwType: "recite" },
            { date: "2026-12-11", subject: "math", hwType: "practice" },
            { date: "2026-12-12", subject: "chinese", hwType: "reading" },
        ] as any;
        expect(homeworkTemplateFromRows(rows, "2026-12-12")).toEqual([
            { subject: "math", hwType: "written" },
            { subject: "english", hwType: "recite" },
        ]);
        expect(homeworkTemplateFromRows([{ date: "2026-12-11", subject: "math" }] as any, "2026-12-12"))
            .toEqual([{ subject: "math", hwType: "written" }]);
        expect(homeworkTemplateFromRows(rows, "bad-date")).toEqual([]);
    });

    it("成绩 name：日期 · 考试 · 学科；exam_name 为空时用考试类型", () => {
        expect(scoreName({ date: "2026-11-10", examName: "期中", examType: "midterm", subject: "math" }))
            .toBe("2026-11-10 · 期中 · 数学");
        expect(scoreName({ date: "2026-11-10", examName: "", examType: "final", subject: "english" }))
            .toBe("2026-11-10 · 期末 · 英语");
        expect(scoreName({ date: "2026-11-10", examName: "", examType: "", subject: "other" }))
            .toBe("2026-11-10 · 考试 · 其他");
    });

    it("作业 name：日期 · 学科 · 作业", () => {
        expect(homeworkName({ date: "2026-11-10", subject: "math" })).toBe("2026-11-10 · 数学 · 作业");
        expect(homeworkName({ date: "2026-11-10", subject: "politics" })).toBe("2026-11-10 · 道德与法治 · 作业");
    });
});

describe("study-input 成绩校验", () => {
    it("最简有效行：默认已考/满分 100；等级制只填等级也可保存", () => {
        expect(validateScoreInput({ ...SCORE_BASE, score: 90 })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, gradeLevel: "a" })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, fullScore: "" })).toEqual([]);
    });

    it("学期可手改，但格式非法时拒绝", () => {
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, term: "2026-2027-1" })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, term: "2026-2028-1" }))
            .toContainEqual({ field: "term", code: "term.invalid" });
    });

    it("已考且分数/等级都空 → score.required；planned 不要求分数", () => {
        expect(validateScoreInput(SCORE_BASE)).toEqual([{ field: "score", code: "score.required" }]);
        expect(validateScoreInput({ ...SCORE_BASE, scoreStatus: "planned" })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, scoreStatus: "absent" })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, scoreStatus: "exempt" })).toEqual([]);
    });

    it("分数/满分边界：score<=full、满分<=0 不做除法、排名 >=1 整数", () => {
        expect(validateScoreInput({ ...SCORE_BASE, score: 101, fullScore: 100 }))
            .toContainEqual({ field: "score", code: "score.exceeds_full" });
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, fullScore: 0 }))
            .toContainEqual({ field: "full_score", code: "full_score.invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, score: -1 }))
            .toContainEqual({ field: "score", code: "score.negative" });
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, classRank: 0 }))
            .toContainEqual({ field: "class_rank", code: "class_rank.invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, gradeRank: 1.5 }))
            .toContainEqual({ field: "grade_rank", code: "grade_rank.invalid" });
    });

    it("必填/日期/枚举非法时给出明确 issue", () => {
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, date: "2026-02-30" }))
            .toContainEqual({ field: "date", code: "date.invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, memberAvItemId: "" }))
            .toContainEqual({ field: "member", code: "member.required" });
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, subject: "" }))
            .toContainEqual({ field: "subject", code: "subject.required" });
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, subject: "astronomy" }))
            .toContainEqual({ field: "subject", code: "subject.invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, scoreStatus: "unknown" }))
            .toContainEqual({ field: "score_status", code: "score_status.invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, examName: "" }))
            .toContainEqual({ field: "exam_name", code: "exam_name.required" });
    });

    it("同场考试学科重复 → subject.duplicate（只标后出现行）", () => {
        const issues = validateScoreBatch([
            { ...SCORE_BASE, score: 90 },
            { ...SCORE_BASE, subject: "english", score: 80 },
            { ...SCORE_BASE, subject: "math", score: 85 },
        ]);
        expect(issues).toEqual([{ field: "subject", code: "subject.duplicate", index: 2 }]);
    });
});

describe("study-input 1.0a 量表等级校验（WO-16-02）", () => {
    it("合法：量表内取值，只有等级也算已录（不补满分）", () => {
        expect(validateScoreInput({ ...SCORE_BASE, grade: "A", gradeScale: "school-a-d" })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, grade: "a", gradeScale: "school-a-d" })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, grade: "7", gradeScale: "ib-dp" })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, grade: "A*", gradeScale: "cambridge-igcse" })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, grade: "P", gradeScale: "pass-fail" })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, grade: "优", scoreKind: "descriptor" })).toEqual([]);
    });

    it("越界：A* 不在 school-a-d → grade.scale-invalid，不静默裁剪", () => {
        expect(validateScoreInput({ ...SCORE_BASE, grade: "A*", gradeScale: "school-a-d" }))
            .toContainEqual({ field: "grade", code: "grade.scale-invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, grade: "7", gradeScale: "school-a-d" }))
            .toContainEqual({ field: "grade", code: "grade.scale-invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, grade: "A", gradeScale: "ib-dp" }))
            .toContainEqual({ field: "grade", code: "grade.scale-invalid" });
        // 没写量表 → 按默认 school-a-d 校验。
        expect(validateScoreInput({ ...SCORE_BASE, grade: "A*" }))
            .toContainEqual({ field: "grade", code: "grade.scale-invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, grade: "A" })).toEqual([]);
    });

    it("未知量表 → grade_scale.invalid；未知评分方式 → score_kind.invalid", () => {
        expect(validateScoreInput({ ...SCORE_BASE, grade: "A", gradeScale: "school-xyz" }))
            .toContainEqual({ field: "grade_scale", code: "grade_scale.invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, scoreKind: "gpa" }))
            .toContainEqual({ field: "score_kind", code: "score_kind.invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, score: 90, scoreKind: "ib" })).toEqual([]);
    });

    it("已考必须有分数或等级：新 grade 也算，空行仍报 score.required", () => {
        expect(validateScoreInput({ ...SCORE_BASE, grade: "B", gradeScale: "school-a-d" })).toEqual([]);
        expect(validateScoreInput(SCORE_BASE)).toEqual([{ field: "score", code: "score.required" }]);
        expect(validateScoreInput({ ...SCORE_BASE, grade: "B", gradeScale: "school-a-d", scoreStatus: "planned" })).toEqual([]);
    });

    it("legacy grade_level 校验不变（8 值），可与新列并存", () => {
        expect(validateScoreInput({ ...SCORE_BASE, gradeLevel: "b" })).toEqual([]);
        expect(validateScoreInput({ ...SCORE_BASE, gradeLevel: "A" }))
            .toContainEqual({ field: "grade_level", code: "grade_level.invalid" });
        expect(validateScoreInput({ ...SCORE_BASE, grade: "B", gradeScale: "school-a-d", gradeLevel: "b" })).toEqual([]);
    });
});

describe("study-input 作业校验", () => {
    it("最简有效行与批量校验通过", () => {
        expect(validateHomeworkInput(HOMEWORK_BASE)).toEqual([]);
        expect(validateHomeworkBatch([HOMEWORK_BASE, { ...HOMEWORK_BASE, subject: "english" }])).toEqual([]);
    });

    it("同日同科重复保存是 upsert，不报重复", () => {
        expect(validateHomeworkBatch([HOMEWORK_BASE, { ...HOMEWORK_BASE }])).toEqual([]);
    });

    it("用时不得为负；枚举与必填校验", () => {
        expect(validateHomeworkInput({ ...HOMEWORK_BASE, durationMin: -1 }))
            .toContainEqual({ field: "duration_min", code: "duration_min.invalid" });
        expect(validateHomeworkInput({ ...HOMEWORK_BASE, durationMin: null })).toEqual([]);
        expect(validateHomeworkInput({ ...HOMEWORK_BASE, subject: "" }))
            .toContainEqual({ field: "subject", code: "subject.required" });
        expect(validateHomeworkInput({ ...HOMEWORK_BASE, hwStatus: "unknown" }))
            .toContainEqual({ field: "hw_status", code: "hw_status.invalid" });
        expect(validateHomeworkInput({ ...HOMEWORK_BASE, independence: "alone" }))
            .toContainEqual({ field: "independence", code: "independence.invalid" });
        expect(validateHomeworkInput({ ...HOMEWORK_BASE, quality: "perfect" }))
            .toContainEqual({ field: "quality", code: "quality.invalid" });
    });
});
