import { describe, it, expect } from "vitest";
import type { StudyHomeworkRow, StudyScoreRow, StudySubject } from "@/core/study/study-domain";
import {
    effectiveGrade,
    gradeDistribution,
    gradeOrder,
    gradeTrend,
    groupByExam,
    homeworkCompletion,
    isCountedScore,
    isGradeRow,
    scorePercent,
    studyKpis,
    subjectTrend,
} from "@/core/study/study-analytics";

function score(partial: Partial<StudyScoreRow> & { subject: StudySubject; date: string }): StudyScoreRow {
    return { memberAvItemId: "child-a", ...partial };
}

function homework(partial: Partial<StudyHomeworkRow> & { hwStatus: StudyHomeworkRow["hwStatus"] }): StudyHomeworkRow {
    return {
        memberAvItemId: "child-a",
        date: "2026-12-12",
        subject: "math",
        ...partial,
    };
}

const SCORES: StudyScoreRow[] = [
    score({ date: "2026-11-01", examName: "期中", examType: "midterm", subject: "math", score: 90, fullScore: 100 }),
    score({ date: "2026-11-01", examName: "期中", examType: "midterm", subject: "english", score: 120, fullScore: 150 }),
    score({ date: "2026-11-01", examName: "期中", examType: "midterm", subject: "math", score: 100, fullScore: 100, scoreStatus: "planned" }),
    score({ date: "2026-11-01", examName: "期中", examType: "midterm", subject: "chinese", score: 0, fullScore: 100, scoreStatus: "absent" }),
    score({ date: "2026-11-01", examName: "期中", examType: "midterm", subject: "physics", score: 50, fullScore: 100, scoreStatus: "exempt" }),
    score({ date: "2026-10-01", examName: "月考", examType: "month", subject: "math", score: 80, fullScore: 100 }),
    score({ date: "2026-09-01", examName: "单元", examType: "unit", subject: "math", score: 70, fullScore: 100 }),
    score({ date: "2026-12-01", examName: "期末", examType: "final", subject: "math", score: 95, fullScore: 100 }),
];

describe("study-analytics 得分率与考试聚合", () => {
    it("scorePercent：满分 <=0 不做除法；缺失/越界返回 null；0 分是有效值", () => {
        expect(scorePercent(90, 100)).toBe(90);
        expect(scorePercent(1, 3)).toBe(33.3);
        expect(scorePercent(0, 100)).toBe(0);
        expect(scorePercent(90, 0)).toBeNull();
        expect(scorePercent(90, -1)).toBeNull();
        expect(scorePercent(undefined, 100)).toBeNull();
        expect(scorePercent(-1, 100)).toBeNull();
        expect(scorePercent(101, 100)).toBeNull();
        expect(scorePercent({ score: 120, fullScore: 150 })).toBe(80);
    });

    it("planned/absent/exempt 不计入均分与趋势", () => {
        expect(SCORES.filter(isCountedScore).map((r) => `${r.subject}:${r.score}`)).toEqual([
            "math:90", "english:120", "math:80", "math:70", "math:95",
        ]);
        expect(isCountedScore(SCORES[2])).toBe(false);
        expect(isCountedScore(SCORES[3])).toBe(false);
        expect(isCountedScore(SCORES[4])).toBe(false);
        expect(isCountedScore(score({ date: "2026-11-01", subject: "math", scoreStatus: "taken", gradeLevel: "a" }))).toBe(false);
    });

    it("groupByExam 按 date + exam_name 聚合；统计只计有效成绩", () => {
        const groups = groupByExam(SCORES);
        expect(groups.map((g) => g.examName)).toEqual(["期末", "期中", "月考", "单元"]);
        const midterm = groups.find((g) => g.examName === "期中")!;
        expect(midterm.rows).toHaveLength(5);
        expect(midterm.subjectCount).toBe(4);
        expect(midterm.scoredCount).toBe(2);
        expect(midterm.totalScore).toBe(210);
        expect(midterm.totalFull).toBe(250);
        expect(midterm.averagePercent).toBe(85);
    });

    it("groupByExam 空数据返回空数组，不造组", () => {
        expect(groupByExam([])).toEqual([]);
    });

    it("subjectTrend 只取有效成绩，按日期升序，近 N 次", () => {
        const trend = subjectTrend(SCORES, "math");
        expect(trend.map((p) => [p.date, p.percent])).toEqual([
            ["2026-10-01", 80],
            ["2026-11-01", 90],
            ["2026-12-01", 95],
        ]);
        expect(subjectTrend(SCORES, "math", 2).map((p) => p.date)).toEqual(["2026-11-01", "2026-12-01"]);
        expect(subjectTrend(SCORES, "math", 0)).toEqual([]);
        expect(subjectTrend(SCORES, "physics")).toEqual([]);
        expect(subjectTrend([], "math")).toEqual([]);
    });
});

describe("study-analytics 作业完成率与 KPI", () => {
    const HOMEWORK: StudyHomeworkRow[] = [
        homework({ date: "2026-12-10", hwStatus: "done" }),
        homework({ date: "2026-12-11", hwStatus: "partial" }),
        homework({ date: "2026-12-12", hwStatus: "missing" }),
        homework({ date: "2026-12-12", hwStatus: "exempt" }),
    ];

    it("完成率 = done/(done+partial+missing)，exempt 不进分母", () => {
        expect(homeworkCompletion(HOMEWORK)).toBe(33.3);
        expect(homeworkCompletion([homework({ hwStatus: "done" })])).toBe(100);
        expect(homeworkCompletion([
            homework({ hwStatus: "done" }),
            homework({ hwStatus: "partial" }),
        ])).toBe(50);
    });

    it("空数据 / 全 exempt 返回 null，不返回 0", () => {
        expect(homeworkCompletion([])).toBeNull();
        expect(homeworkCompletion([homework({ hwStatus: "exempt" })])).toBeNull();
    });

    it("studyKpis 空数据：百分比与最近更新为 null，计数为 0", () => {
        expect(studyKpis([], [])).toEqual({
            scorePercent: null,
            homeworkCompletion: null,
            pendingCount: 0,
            latestUpdate: null,
            scoreSample: 0,
            gradeSample: 0,
            homeworkSample: 0,
        });
    });

    it("studyKpis 汇总得分率、完成率、待补录与最近更新", () => {
        const scores: StudyScoreRow[] = [
            score({ date: "2026-11-01", examName: "期中", subject: "math", score: 90, fullScore: 100 }),
            score({ date: "2026-11-01", examName: "期中", subject: "english", score: 120, fullScore: 150 }),
            score({ date: "2026-11-01", examName: "期中", subject: "math", score: 100, fullScore: 100, scoreStatus: "planned" }),
            score({ date: "2026-12-05", examName: "信息模拟", subject: "it", scoreStatus: "taken" }),
        ];
        const kpis = studyKpis(scores, HOMEWORK);
        expect(kpis.scorePercent).toBe(85);
        expect(kpis.homeworkCompletion).toBe(33.3);
        expect(kpis.pendingCount).toBe(1);
        expect(kpis.latestUpdate).toBe("2026-12-12");
        expect(kpis.scoreSample).toBe(2);
        expect(kpis.homeworkSample).toBe(3);
    });
});

describe("study-analytics 等级可见与综合桶", () => {
    const ROWS: StudyScoreRow[] = [
        score({ date: "2026-09-01", examName: "单元", subject: "math", gradeLevel: "b" }),
        score({ date: "2026-10-01", examName: "月考", subject: "math", gradeLevel: "a" }),
        score({ date: "2026-11-01", examName: "期中", subject: "english", gradeLevel: "excellent" }),
        score({ date: "2026-11-01", examName: "期中", subject: "math", gradeLevel: "c", scoreStatus: "planned" }),
        score({ date: "2026-11-01", examName: "期中", subject: "math", gradeLevel: "a", score: 90, fullScore: 100 }),
        score({ date: "2026-11-02", examName: "模考", subject: "other", score: 10, fullScore: 100 }),
        score({ date: "2026-11-03", examName: "模考", subject: "other", gradeLevel: "a" }),
    ];

    it("isGradeRow：已考且只有等级；planned 与分数+等级行都不算", () => {
        expect(isGradeRow(ROWS[0])).toBe(true);
        expect(isGradeRow(ROWS[2])).toBe(true);
        expect(isGradeRow(ROWS[3])).toBe(false);
        expect(isGradeRow(ROWS[4])).toBe(false);
        expect(gradeOrder("a")).toBe(4);
        expect(gradeOrder("excellent")).toBe(4);
        expect(gradeOrder("fail")).toBe(1);
        expect(gradeOrder(null)).toBeNull();
    });

    it("gradeDistribution 只统计等级行，按档位倒序并给最新等级；other 不计入", () => {
        const distribution = gradeDistribution(ROWS);
        expect(distribution.total).toBe(3);
        expect(distribution.buckets.map((b) => [b.grade, b.count])).toEqual(expect.arrayContaining([
            ["A", 1],
            ["优", 1],
            ["B", 1],
        ]));
        // 档位 4/4/3：同档内顺序不作契约。
        expect(distribution.buckets.map((bucket) => bucket.order)).toEqual([4, 4, 3]);
        expect(distribution.groups.map((g) => [g.scale, g.total])).toEqual([["legacy-cn-level", 3]]);
        expect(distribution.buckets.every((bucket) => bucket.legacy && bucket.scale === "legacy-cn-level")).toBe(true);
        expect(distribution.latest?.grade).toBe("优");
        expect(distribution.latest?.date).toBe("2026-11-01");
    });

    it("gradeTrend 按学科取近 N 次等级，只连同一量表，other 不返回", () => {
        expect(gradeTrend(ROWS, "math")).toEqual({
            scale: "legacy-cn-level",
            points: [
                expect.objectContaining({ grade: "B", scale: "legacy-cn-level", order: 3 }),
                expect.objectContaining({ grade: "A", scale: "legacy-cn-level", order: 4 }),
            ],
            incomparable: false,
        });
        expect(gradeTrend(ROWS, "math", 1).points.map((p) => p.grade)).toEqual(["A"]);
        expect(gradeTrend(ROWS, "english").points.map((p) => p.grade)).toEqual(["优"]);
        expect(gradeTrend(ROWS, "other")).toEqual({ scale: null, points: [], incomparable: false });
    });

    it("other 不进得分率/学科趋势；等级样本单列", () => {
        const kpis = studyKpis(ROWS, []);
        expect(kpis.scorePercent).toBe(90);
        expect(kpis.scoreSample).toBe(1);
        expect(kpis.gradeSample).toBe(3);
        expect(subjectTrend(ROWS, "other")).toEqual([]);
        expect(gradeTrend(ROWS, "other").points).toEqual([]);
    });
});

describe("study-analytics 1.0a 量表等级（WO-16-03）", () => {
    const SCALED: StudyScoreRow[] = [
        score({ date: "2026-09-01", subject: "math", grade: "7", gradeScale: "ib-dp", scoreKind: "ib" }),
        score({ date: "2026-10-01", subject: "math", grade: "5", gradeScale: "ib-dp", scoreKind: "ib" }),
        score({ date: "2026-11-01", subject: "math", grade: "B", gradeScale: "school-a-d", scoreKind: "letter" }),
        score({ date: "2026-11-02", subject: "english", grade: "优", gradeScale: "legacy-cn-level" }),
        score({ date: "2026-11-03", subject: "chinese", grade: "P", gradeScale: "pass-fail", scoreKind: "pass_fail" }),
        score({ date: "2026-11-04", subject: "physics", grade: "77", gradeScale: "school-a-d", scoreKind: "pum" }),
        score({ date: "2026-11-05", subject: "history", grade: "A*", gradeScale: "cambridge-igcse", scoreKind: "letter" }),
        score({ date: "2026-11-06", subject: "math", grade: "A", score: 92, fullScore: 100, gradeScale: "school-a-d", scoreKind: "letter" }),
    ];

    it("effectiveGrade：量表优先，旧行回退 legacy，pum/percent 判定正确", () => {
        const ib = effectiveGrade(SCALED[0])!;
        expect(ib).toMatchObject({ scale: "ib-dp", code: "7", order: 7, kind: "ib", legacy: false, counted: true });
        const legacy = effectiveGrade(SCALED[3])!;
        expect(legacy).toMatchObject({ scale: "legacy-cn-level", code: "优", order: 4, legacy: true });
        const pum = effectiveGrade(SCALED[5])!;
        expect(pum).toMatchObject({ scale: "school-a-d", code: "77", kind: "pum", counted: false });
        expect(effectiveGrade(score({ date: "2026-11-01", subject: "math", score: 90, fullScore: 100 }))).toBeNull();
    });

    it("分数+等级并存：以百分制为主，不进等级分布（不重复计数）", () => {
        expect(isGradeRow(SCALED[7])).toBe(false);
        expect(isCountedScore(SCALED[7])).toBe(true);
        expect(gradeDistribution(SCALED).buckets.some((bucket) => bucket.grade === "A")).toBe(false);
    });

    it("pum 不算等级行；P/F 可进分布但无档位（order=null）", () => {
        expect(isGradeRow(SCALED[5])).toBe(false);
        expect(isGradeRow(SCALED[4])).toBe(true);
        const passFail = gradeDistribution([SCALED[4]]);
        expect(passFail.buckets).toEqual([
            { grade: "P", scale: "pass-fail", count: 1, order: null, kind: "pass_fail", legacy: false },
        ]);
        expect(gradeTrend([SCALED[4]], "chinese").points).toEqual([]);
    });

    it("跨量表不合并：同量表分桶并列，桶内按档位倒序", () => {
        const distribution = gradeDistribution(SCALED);
        expect(distribution.groups.map((group) => [group.scale, group.total])).toEqual([
            ["cambridge-igcse", 1],
            ["ib-dp", 2],
            ["legacy-cn-level", 1],
            ["pass-fail", 1],
            ["school-a-d", 1],
        ]);
        const ib = distribution.groups.find((group) => group.scale === "ib-dp")!;
        expect(ib.buckets.map((bucket) => [bucket.grade, bucket.count, bucket.order])).toEqual([
            ["7", 1, 7],
            ["5", 1, 5],
        ]);
    });

    it("gradeTrend：只连最近一次量表，跨量表标不可比", () => {
        const trend = gradeTrend(SCALED, "math");
        expect(trend.scale).toBe("school-a-d");
        expect(trend.points.map((point) => point.grade)).toEqual(["B"]);
        expect(trend.incomparable).toBe(true);

        const pure = gradeTrend([SCALED[0], SCALED[1]], "math");
        expect(pure.incomparable).toBe(false);
        expect(pure.points.map((point) => [point.grade, point.order])).toEqual([["7", 7], ["5", 5]]);
        expect(gradeTrend(SCALED, "history").points.map((point) => point.grade)).toEqual(["A*"]);
    });

    it("KPI：gradeSample 只数可计入的等级行；新 grade 算已录，pum 不计", () => {
        const kpis = studyKpis(SCALED, []);
        // ib×2 + school-a-d B + 优 + P + A* = 6；pum 与「分数+等级」行不计
        expect(kpis.gradeSample).toBe(6);
        expect(kpis.pendingCount).toBe(0);
        expect(kpis.scoreSample).toBe(1);
        const bare = studyKpis([score({ date: "2026-11-01", subject: "math", scoreStatus: "taken" })], []);
        expect(bare.pendingCount).toBe(1);
    });
});
