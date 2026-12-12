import { describe, it, expect } from "vitest";
import type { StudyHomeworkRow, StudyScoreRow, StudySubject } from "@/core/study/study-domain";
import {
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
        expect(distribution.buckets.map((b) => [b.grade, b.count])).toEqual([
            ["a", 1],
            ["excellent", 1],
            ["b", 1],
        ]);
        expect(distribution.latest?.grade).toBe("excellent");
        expect(distribution.latest?.date).toBe("2026-11-01");
    });

    it("gradeTrend 按学科取近 N 次等级，other 不返回", () => {
        expect(gradeTrend(ROWS, "math").map((p) => p.grade)).toEqual(["b", "a"]);
        expect(gradeTrend(ROWS, "math", 1).map((p) => p.grade)).toEqual(["a"]);
        expect(gradeTrend(ROWS, "english").map((p) => p.grade)).toEqual(["excellent"]);
        expect(gradeTrend(ROWS, "other")).toEqual([]);
    });

    it("other 不进得分率/学科趋势；等级样本单列", () => {
        const kpis = studyKpis(ROWS, []);
        expect(kpis.scorePercent).toBe(90);
        expect(kpis.scoreSample).toBe(1);
        expect(kpis.gradeSample).toBe(3);
        expect(subjectTrend(ROWS, "other")).toEqual([]);
        expect(gradeTrend(ROWS, "other")).toEqual([]);
    });
});
