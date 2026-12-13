import { describe, it, expect, afterEach } from "vitest";
import type { StudyAvRowLike } from "@/core/study/study-domain";
import {
    invalidateStudyReadCache,
    readStudyHomework,
    readStudyHomeworkAll,
    readStudySchooling,
    readStudyScores,
    readStudyScoresAll,
    type StudyReadConfig,
} from "@/core/study/study-read";

const SCORE_COLUMNS = {
    name: "k-name", member: "k-member", date: "k-date", term: "k-term",
    exam_name: "k-exam_name", exam_type: "k-exam_type", subject: "k-subject",
    score_status: "k-score_status", score: "k-score", full_score: "k-full_score",
    grade_level: "k-grade_level", class_avg: "k-class_avg", class_rank: "k-class_rank",
    grade_rank: "k-grade_rank", x_source: "k-x_source", x_ext_id: "k-x_ext_id",
    attachments: "k-attachments", tags: "k-tags", note: "k-note",
};
const HOMEWORK_COLUMNS = {
    name: "k-name", member: "k-member", date: "k-date", term: "k-term",
    subject: "k-subject", hw_type: "k-hw_type", hw_status: "k-hw_status",
    duration_min: "k-duration_min", independence: "k-independence", quality: "k-quality",
    x_source: "k-x_source", x_ext_id: "k-x_ext_id", attachments: "k-attachments",
    tags: "k-tags", note: "k-note",
};
const SCHOOL_COLUMNS = {
    name: "k-name", member: "k-member", school: "k-school", grade: "k-grade",
    category: "k-category", status: "k-status", teacher: "k-teacher",
    enroll_year: "k-enroll_year", exam_date: "k-exam_date",
};

const DB_REFS = {
    "study-scores": { avId: "av-scores", columns: SCORE_COLUMNS },
    "study-homework": { avId: "av-homework", columns: HOMEWORK_COLUMNS },
    schooling: { avId: "av-school", columns: SCHOOL_COLUMNS },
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

function scoreRow(
    itemID: string,
    member: string,
    date: string,
    subject: string,
    score: number,
    extra: Record<string, unknown> = {},
): StudyAvRowLike {
    return makeRow(itemID, {
        name: text(`${date} · 期中 · ${subject}`),
        member: rel(member),
        date: dateCell(date),
        subject: sel(subject),
        score: num(score),
        full_score: num(100),
        exam_name: text("期中"),
        exam_type: sel("midterm"),
        score_status: sel("taken"),
        ...extra,
    });
}

function homeworkRow(
    itemID: string,
    member: string,
    date: string,
    subject: string,
    hwStatus: string,
    extra: Record<string, unknown> = {},
): StudyAvRowLike {
    return makeRow(itemID, {
        name: text(`${date} · ${subject} · 作业`),
        member: rel(member),
        date: dateCell(date),
        subject: sel(subject),
        hw_type: sel("written"),
        hw_status: sel(hwStatus),
        duration_min: num(30),
        ...extra,
    });
}

function schoolRow(
    itemID: string,
    member: string,
    fields: Record<string, unknown>,
): StudyAvRowLike {
    return makeRow(itemID, {
        name: text("学籍"),
        member: rel(member),
        school: text("实验小学"),
        grade: text("五年级"),
        category: sel("primary"),
        status: sel("enrolled"),
        enroll_year: num(2022),
        ...fields,
    });
}

function makeConfig(
    render: StudyReadConfig["renderLedgerAllFn"],
    overrides: Partial<StudyReadConfig> = {},
): StudyReadConfig {
    return {
        settings: { dbRefs: DB_REFS } as any,
        renderLedgerAllFn: render,
        ttlMs: 60_000,
        ...overrides,
    };
}

function renderFrom(map: Record<string, StudyAvRowLike[]>, complete = true) {
    return async (avId: string) => ({ rows: map[avId] ?? [], columns: [], complete });
}

const A_SCORES = [
    scoreRow("a-s1", "row-a", "2026-11-10", "math", 90),
    scoreRow("a-s2", "row-a", "2026-10-01", "english", 80),
    scoreRow("a-s3", "row-a", "2026-09-01", "math", 70),
    scoreRow("a-s4", "row-a", "2027-03-01", "chinese", 60),
];
const B_SCORES = [
    scoreRow("b-s1", "row-b", "2026-11-11", "math", 95),
    scoreRow("b-s2", "row-b", "2026-12-01", "math", 85),
];
const A_HOMEWORK = [
    homeworkRow("a-h1", "row-a", "2026-11-10", "math", "done"),
    homeworkRow("a-h2", "row-a", "2026-11-09", "english", "partial"),
    homeworkRow("a-h3", "row-a", "2026-11-08", "math", "missing"),
    homeworkRow("a-h4", "row-a", "2027-03-01", "chinese", "exempt"),
];
const B_HOMEWORK = [
    homeworkRow("b-h1", "row-b", "2026-11-10", "math", "done"),
    homeworkRow("b-h2", "row-b", "2026-11-09", "math", "partial"),
];
const A_SCHOOL = [
    schoolRow("a-school1", "row-a", { school: text("实验小学"), grade: text("五年级") }),
    schoolRow("a-school2", "row-a", { school: text("实验中学"), grade: text("初一"), category: sel("junior"), status: sel("applying"), enroll_year: num(2028) }),
];
const B_SCHOOL = [
    schoolRow("b-school1", "row-b", { school: text("二中"), grade: text("初三"), category: sel("junior"), status: sel("enrolled") }),
];

afterEach(() => {
    invalidateStudyReadCache();
});

describe("study-read 孩子/学期过滤与分页", () => {
    const config = () => makeConfig(renderFrom({
        "av-scores": [...A_SCORES, ...B_SCORES],
        "av-homework": [...A_HOMEWORK, ...B_HOMEWORK],
        "av-school": [...A_SCHOOL, ...B_SCHOOL],
    }));

    it("A/B 隔离：A 的列表/统计不含 B，B 也不含 A", async () => {
        const a = await readStudyScoresAll(config(), { memberAvItemId: "row-a" });
        const b = await readStudyScoresAll(config(), { memberAvItemId: "row-b" });
        expect(a.rows.every((row) => row.memberAvItemId === "row-a")).toBe(true);
        expect(b.rows.every((row) => row.memberAvItemId === "row-b")).toBe(true);
        expect(a.rows.map((row) => row.itemID).sort()).toEqual(["a-s1", "a-s2", "a-s3", "a-s4"]);
        expect(b.rows.map((row) => row.itemID).sort()).toEqual(["b-s1", "b-s2"]);

        const aMath = await readStudyScoresAll(config(), { memberAvItemId: "row-a" });
        expect(aMath.rows.filter((row) => row.subject === "math").map((row) => row.score)).toEqual([90, 70]);

        const aHomework = await readStudyHomeworkAll(config(), { memberAvItemId: "row-a" });
        const bHomework = await readStudyHomeworkAll(config(), { memberAvItemId: "row-b" });
        expect(aHomework.rows.every((row) => row.memberAvItemId === "row-a")).toBe(true);
        expect(bHomework.rows.every((row) => row.memberAvItemId === "row-b")).toBe(true);
        expect(aHomework.total).toBe(4);
        expect(bHomework.total).toBe(2);
    });

    it("term 过滤：第一学期与第二学期互不混入", async () => {
        const term1 = await readStudyScoresAll(config(), { memberAvItemId: "row-a", term: "2026-2027-1" });
        const term2 = await readStudyScoresAll(config(), { memberAvItemId: "row-a", term: "2026-2027-2" });
        const all = await readStudyScoresAll(config(), { memberAvItemId: "row-a", term: "all" });
        expect(term1.rows.map((row) => row.itemID).sort()).toEqual(["a-s1", "a-s2", "a-s3"]);
        expect(term2.rows.map((row) => row.itemID)).toEqual(["a-s4"]);
        expect(all.total).toBe(4);
    });

    it("列表默认 200 行/页；pageSize 超限被夹到 200；分页 total/hasMore 正确", async () => {
        const page1 = await readStudyScores(config(), { memberAvItemId: "row-a", page: 1, pageSize: 2 });
        expect(page1.pageSize).toBe(2);
        expect(page1.total).toBe(4);
        expect(page1.rows).toHaveLength(2);
        expect(page1.hasMore).toBe(true);
        const page2 = await readStudyScores(config(), { memberAvItemId: "row-a", page: 2, pageSize: 2 });
        expect(page2.rows).toHaveLength(2);
        expect(page2.hasMore).toBe(false);

        const clamped = await readStudyScores(config(), { memberAvItemId: "row-a", pageSize: 9999 });
        expect(clamped.pageSize).toBe(200);
    });

    it("无 avItemId 警告；未建库空态；缺列告警", async () => {
        let calls = 0;
        const noCallRender = async () => {
            calls++;
            return { rows: [], columns: [], complete: true };
        };
        const noMember = await readStudyScores(makeConfig(noCallRender), { memberAvItemId: "  " });
        expect(noMember.warning).toBe("member-not-synced");
        expect(noMember.total).toBe(0);
        expect(noMember.empty).toBe(true);
        expect(calls).toBe(0);

        const unprovisioned = await readStudyScores(makeConfig(noCallRender, {
            settings: { dbRefs: {} } as any,
        }), { memberAvItemId: "row-a" });
        expect(unprovisioned.warning).toBe("not-provisioned");
        expect(unprovisioned.empty).toBe(true);
        expect(calls).toBe(0);

        const missingCols = await readStudyScores(makeConfig(noCallRender, {
            settings: {
                dbRefs: {
                    "study-scores": { avId: "av-scores", columns: { member: "k-member", date: "k-date" } },
                },
            } as any,
        }), { memberAvItemId: "row-a" });
        expect(missingCols.warning).toBe("missing-columns");
        expect(calls).toBe(0);
    });

    it("schooling 只读投影：按孩子过滤，字段原样投影", async () => {
        const a = await readStudySchooling(config(), "row-a");
        const b = await readStudySchooling(config(), "row-b");
        expect(a.total).toBe(2);
        expect(b.total).toBe(1);
        expect(a.rows.every((row) => row.itemID.startsWith("a-school"))).toBe(true);
        expect(a.rows[0]).toMatchObject({
            itemID: "a-school1",
            school: "实验小学",
            grade: "五年级",
            category: "primary",
            status: "enrolled",
            enrollYear: 2022,
        });
    });

    it("未建库/读取不完整/读取失败都有明确 warning", async () => {
        const incomplete = await readStudyScoresAll(makeConfig(renderFrom({
            "av-scores": A_SCORES,
        }, false)), { memberAvItemId: "row-a" });
        expect(incomplete.complete).toBe(false);
        expect(incomplete.warning).toBe("incomplete");
        expect(incomplete.rows.length).toBe(4); // 部分行仍返回，但调用方必须显示告警

        const failed = await readStudyScoresAll(makeConfig(async () => {
            throw new Error("kernel down");
        }), { memberAvItemId: "row-a" });
        expect(failed.complete).toBe(false);
        expect(failed.warning).toBe("read-failed");
        expect(failed.rows).toEqual([]);
    });

    it("归一化失败行计入 skipped，不影响其它孩子", async () => {
        const broken = makeRow("broken", {
            name: text("缺成员"),
            date: dateCell("2026-11-10"),
            subject: sel("math"),
            score: num(80),
        });
        const res = await readStudyScoresAll(makeConfig(renderFrom({
            "av-scores": [...A_SCORES, broken, ...B_SCORES],
        })), { memberAvItemId: "row-a" });
        expect(res.total).toBe(4);
        expect(res.skipped).toBe(1);
        expect(res.rows.every((row) => row.memberAvItemId === "row-a")).toBe(true);
    });

    it("行归一化保留显式 term 与 x_ext_id/tags/attachments", async () => {
        const row = scoreRow("a-ext", "row-a", "2026-09-01", "math", 88, {
            term: text("2025-2026-2"),
            x_ext_id: text("score:v1:abc"),
            tags: { type: "mSelect", mSelect: [{ content: "重点" }] },
            attachments: { type: "mAsset", mAsset: [{ content: "assets/a.png" }] },
        });
        const res = await readStudyScoresAll(makeConfig(renderFrom({
            "av-scores": [row],
        })), { memberAvItemId: "row-a" });
        expect(res.rows[0]).toMatchObject({
            term: "2025-2026-2",
            extId: "score:v1:abc",
            tags: ["重点"],
            attachments: ["assets/a.png"],
        });
    });
});

describe("study-read 缓存与大数据分页", () => {
    it("写后缓存失效：失效前命中旧结果，失效后读到新行", async () => {
        const rows = [scoreRow("a-s1", "row-a", "2026-11-10", "math", 90)];
        let calls = 0;
        const render = async () => {
            calls++;
            return { rows: [...rows], columns: [], complete: true };
        };
        const config = makeConfig(render);
        const first = await readStudyScoresAll(config, { memberAvItemId: "row-a" });
        expect(first.total).toBe(1);
        expect(calls).toBe(1);

        rows.push(scoreRow("a-s2", "row-a", "2026-11-11", "english", 80));
        const cached = await readStudyScoresAll(config, { memberAvItemId: "row-a" });
        expect(cached.total).toBe(1);
        expect(calls).toBe(1); // 60s TTL 内仍命中旧缓存

        invalidateStudyReadCache("av-scores");
        const fresh = await readStudyScoresAll(config, { memberAvItemId: "row-a" });
        expect(fresh.total).toBe(2);
        expect(calls).toBe(2);
    });

    it("1000 成绩 + 3000 作业：首屏只返回 200 行，total 保留全量", async () => {
        const scores: StudyAvRowLike[] = [];
        const homework: StudyAvRowLike[] = [];
        for (let i = 0; i < 1000; i++) {
            const date = `2026-${String(9 + (i % 4)).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}`;
            scores.push(scoreRow(`s-${i}`, "row-a", date, i % 2 === 0 ? "math" : "english", 80 + (i % 20)));
        }
        for (let i = 0; i < 3000; i++) {
            const date = `2026-${String(9 + (i % 4)).padStart(2, "0")}-${String(1 + (i % 28)).padStart(2, "0")}`;
            homework.push(homeworkRow(`h-${i}`, "row-a", date, i % 2 === 0 ? "math" : "english", i % 3 === 0 ? "missing" : "done"));
        }
        const config = makeConfig(renderFrom({
            "av-scores": [...scores, ...B_SCORES],
            "av-homework": [...homework, ...B_HOMEWORK],
        }));
        const scorePage = await readStudyScores(config, { memberAvItemId: "row-a" });
        const homeworkPage = await readStudyHomework(config, { memberAvItemId: "row-a" });
        expect(scorePage.rows).toHaveLength(200);
        expect(scorePage.total).toBe(1000);
        expect(scorePage.hasMore).toBe(true);
        expect(homeworkPage.rows).toHaveLength(200);
        expect(homeworkPage.total).toBe(3000);
        expect(homeworkPage.hasMore).toBe(true);
        expect(scorePage.rows.every((row) => row.memberAvItemId === "row-a")).toBe(true);
        expect(homeworkPage.rows.every((row) => row.memberAvItemId === "row-a")).toBe(true);
    });
});

describe("study-read 1.0a 量表等级列（WO-16-02）", () => {
    const COLUMNS_V2 = { ...SCORE_COLUMNS, score_kind: "k-score_kind", grade: "k-grade", grade_scale: "k-grade_scale" };
    const refsV2 = {
        ...DB_REFS,
        "study-scores": { avId: "av-scores", columns: COLUMNS_V2 },
    };
    const rows = [
        makeRow("n1", {
            member: rel("row-a"), date: dateCell("2026-11-10"), subject: sel("math"), score_status: sel("taken"),
            score_kind: sel("ib"), grade: text("7"), grade_scale: text("ib-dp"),
        }),
        makeRow("n2", {
            member: rel("row-a"), date: dateCell("2026-11-11"), subject: sel("english"), score_status: sel("taken"),
            grade_level: sel("excellent"),
        }),
    ];

    it("新列经台账列映射读出 grade/grade_scale/scoreKind；旧行仍走 legacy", async () => {
        const config = makeConfig(renderFrom({ "av-scores": rows }), {
            settings: { dbRefs: refsV2 } as any,
        });
        const all = await readStudyScoresAll(config, { memberAvItemId: "row-a" });
        expect(all.total).toBe(2);
        const [legacy, graded] = all.rows;
        expect(graded).toMatchObject({ scoreKind: "ib", grade: "7", gradeScale: "ib-dp" });
        expect(legacy).toMatchObject({ grade: "优", gradeScale: "legacy-cn-level", scoreKind: "descriptor" });
        expect(legacy.gradeLevel).toBe("excellent");
    });

    it("台账未补三列（旧 ref.columns）时按旧 19 列读出，不跳过行", async () => {
        const config = makeConfig(renderFrom({ "av-scores": rows }));
        const all = await readStudyScoresAll(config, { memberAvItemId: "row-a" });
        expect(all.total).toBe(2);
        expect(all.skipped).toBe(0);
        expect(all.rows.find((row) => row.itemID === "n2")).toMatchObject({
            grade: "优",
            gradeScale: "legacy-cn-level",
        });
        // 新列读不到 → 回退 percent，不伪造等级。
        expect(all.rows.find((row) => row.itemID === "n1")).toMatchObject({
            scoreKind: "percent",
            gradeScale: "legacy-percent",
        });
    });
});
