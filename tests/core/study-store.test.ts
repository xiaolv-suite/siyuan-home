import { describe, it, expect, afterEach } from "vitest";
import type { StudyAvRowLike } from "@/core/study/study-domain";
import { scoreKey } from "@/core/study/study-key";
import {
    saveHomeworkBatch,
    saveScoreBatch,
    upsertScore,
    importExamMockScores,
    type StudyScoreSaveInput,
} from "@/core/study/study-store";
import { examMockScoreExtKey } from "@/core/study/study-exam-bridge";
import { StudyWriteBlockedError, type StudyWriteTarget } from "@/core/study/study-write-guard";
import { invalidateStudyReadCache } from "@/core/study/study-read";

const SCORE_COLUMNS = {
    name: "k-name", member: "k-member", date: "k-date", term: "k-term",
    exam_name: "k-exam_name", exam_type: "k-exam_type", subject: "k-subject",
    score_status: "k-score_status", score: "k-score", full_score: "k-full_score",
    score_kind: "k-score_kind", grade: "k-grade", grade_scale: "k-grade_scale",
    grade_level: "k-grade_level", class_avg: "k-class_avg", class_rank: "k-class_rank",
    grade_rank: "k-grade_rank", x_source: "k-x_source", x_ext_id: "k-x_ext_id",
    attachments: "k-attachments", tags: "k-tags", note: "k-note",
};
/** 12.15.2 开通的旧台账：没有 1.0a 三列，写入必须降级而不是整行失败。 */
const SCORE_COLUMNS_LEGACY = {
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
const REF_SCORES = {
    avId: "av-scores",
    avBlockId: "blk-scores",
    docId: "doc-scores",
    notebook: "nb-1",
    columns: SCORE_COLUMNS,
};
const REF_HOMEWORK = {
    avId: "av-homework",
    avBlockId: "blk-homework",
    docId: "doc-homework",
    notebook: "nb-1",
    columns: HOMEWORK_COLUMNS,
};
const REF_SCORES_LEGACY = {
    avId: "av-scores-legacy",
    avBlockId: "blk-scores-legacy",
    docId: "doc-scores-legacy",
    notebook: "nb-1",
    columns: SCORE_COLUMNS_LEGACY,
};
const PLUGIN = {
    settings: {
        dbRefs: { "study-scores": REF_SCORES, "study-homework": REF_HOMEWORK },
        members: [{ id: "m-a", avItemId: "row-a" }],
    },
    runtime: {},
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
function scoreAvRow(itemID: string, extId: string, score = 90): StudyAvRowLike {
    return makeRow(itemID, {
        member: rel("row-a"),
        date: dateCell("2026-11-10"),
        term: text("2026-2027-1"),
        exam_name: text("期中"),
        exam_type: sel("midterm"),
        subject: sel("math"),
        score_status: sel("taken"),
        score: num(score),
        full_score: num(100),
        x_source: sel("manual"),
        x_ext_id: text(extId),
    });
}
function homeworkAvRow(itemID: string, extId: string, status = "done"): StudyAvRowLike {
    return makeRow(itemID, {
        member: rel("row-a"),
        date: dateCell("2026-11-10"),
        term: text("2026-2027-1"),
        subject: sel("math"),
        hw_type: sel("written"),
        hw_status: sel(status),
        duration_min: num(30),
        x_source: sel("manual"),
        x_ext_id: text(extId),
    });
}

const INPUT: StudyScoreSaveInput = {
    memberAvItemId: "row-a",
    date: "2026-11-10",
    examName: "期中",
    examType: "midterm",
    subject: "math",
    score: 90,
};

function guardStub() {
    return async (options: any): Promise<StudyWriteTarget> => ({
        ref: options.moduleId === "study-scores" ? REF_SCORES : REF_HOMEWORK,
        box: "nb-1",
        notebook: { id: "nb-1", name: "普通笔记本", closed: false, encrypted: false },
    });
}

function state() {
    const scores: StudyAvRowLike[] = [];
    const homework: StudyAvRowLike[] = [];
    let renderCalls = 0;
    const renderLedgerAllFn = async (avId: string) => {
        renderCalls++;
        return {
            rows: avId === "av-scores" ? [...scores] : [...homework],
            columns: [],
            complete: true,
        };
    };
    return {
        scores,
        homework,
        get renderCalls() { return renderCalls; },
        renderLedgerAllFn,
    };
}

afterEach(() => {
    invalidateStudyReadCache();
});

describe("study-store 新行单请求与已有行更新", () => {
    it("新行用一次整行 append，不逐格 writeRow", async () => {
        const s = state();
        const appendCalls: any[] = [];
        const writeCalls: any[] = [];
        const result = await saveScoreBatch(PLUGIN as any, [INPUT], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            writeRowFn: (async (opts: any) => { writeCalls.push(opts); return { itemID: opts.itemId, failed: [] }; }) as any,
            newIdFn: () => "20260101-newrow1",
        });
        expect(result.ok).toBe(1);
        expect(result.failed).toEqual([]);
        expect(appendCalls).toHaveLength(1);
        expect(writeCalls).toHaveLength(0);

        const [avId, rows] = appendCalls[0];
        expect(avId).toBe("av-scores");
        expect(rows).toHaveLength(1);
        const cells = rows[0] as any[];
        expect(cells[0]).toMatchObject({
            type: "block",
            keyID: "k-name",
            itemID: "20260101-newrow1",
            block: { id: "20260101-newrow1", content: "2026-11-10 · 期中 · 数学" },
        });
        const keys = new Set(cells.map((cell) => cell.keyID));
        for (const key of ["k-member", "k-date", "k-term", "k-exam_name", "k-exam_type", "k-subject", "k-score", "k-full_score", "k-x_source", "k-x_ext_id"]) {
            expect(keys.has(key), key).toBe(true);
        }
        expect(cells.every((cell) => cell.itemID === "20260101-newrow1")).toBe(true);
        expect(result.items[0].extId).toBe(scoreKey({
            memberAvItemId: "row-a", date: "2026-11-10", examType: "midterm", examName: "期中", subject: "math",
        }));
    });

    it("已有 x_ext_id 命中时走 writeLedgerRow 更新，允许改 name，不新增", async () => {
        const s = state();
        const extId = scoreKey({
            memberAvItemId: "row-a", date: "2026-11-10", examType: "midterm", examName: "期中", subject: "math",
        });
        s.scores.push(scoreAvRow("row-1", extId));
        const appendCalls: any[] = [];
        const writeCalls: any[] = [];
        const options = {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            writeRowFn: (async (opts: any) => { writeCalls.push(opts); return { itemID: opts.itemId, failed: [] }; }) as any,
            newIdFn: () => "should-not-be-used",
        };
        const first = await saveScoreBatch(PLUGIN as any, [INPUT], options);
        expect(first.ok).toBe(1);
        expect(appendCalls).toHaveLength(0);
        expect(writeCalls).toHaveLength(1);
        expect(writeCalls[0]).toMatchObject({
            moduleId: "study-scores",
            itemId: "row-1",
            updateName: true,
            name: "2026-11-10 · 期中 · 数学",
        });

        // 写后缓存已失效：第二次仍会重新预读，而不是命中第一次的旧缓存。
        const readsBefore = s.renderCalls;
        await saveScoreBatch(PLUGIN as any, [INPUT], options);
        expect(s.renderCalls).toBe(readsBefore + 1);
        expect(writeCalls).toHaveLength(2);
        expect(appendCalls).toHaveLength(0);
    });

    it("更新单格失败 → partial，列出失败字段", async () => {
        const s = state();
        const extId = scoreKey({
            memberAvItemId: "row-a", date: "2026-11-10", examType: "midterm", examName: "期中", subject: "math",
        });
        s.scores.push(scoreAvRow("row-1", extId));
        const result = await saveScoreBatch(PLUGIN as any, [INPUT], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async () => { throw new Error("should not append"); }) as any,
            writeRowFn: (async (opts: any) => ({ itemID: opts.itemId, failed: ["class_avg"] })) as any,
        });
        expect(result.ok).toBe(0);
        expect(result.partial).toHaveLength(1);
        expect(result.partial[0].fields).toEqual(["class_avg"]);
        expect(result.items[0].status).toBe("partial");
    });

    it("新行写入结果未知 → pending；确定失败 → failed", async () => {
        const unknown = await saveScoreBatch(PLUGIN as any, [INPUT], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async () => { throw new TypeError("network lost"); }) as any,
        });
        expect(unknown.pending).toHaveLength(1);
        expect(unknown.pending[0].code).toBe("write-result-unknown");
        expect(unknown.failed).toHaveLength(0);

        const definite = await saveScoreBatch(PLUGIN as any, [INPUT], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async () => { throw new Error("kernel rejected"); }) as any,
        });
        expect(definite.failed).toHaveLength(1);
        expect(definite.failed[0].code).toBe("write-failed");
        expect(definite.pending).toHaveLength(0);
    });

    it("守卫拒绝时 0 行创建：append/write 都不调用", async () => {
        const appendCalls: any[] = [];
        const writeCalls: any[] = [];
        const result = await saveScoreBatch(PLUGIN as any, [INPUT], {
            guardFn: (async () => {
                throw new StudyWriteBlockedError("encrypted", "「学业档案」位于加密笔记本「加密本」。");
            }) as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            writeRowFn: (async (...args: any[]) => { writeCalls.push(args); return { itemID: "", failed: [] }; }) as any,
        });
        expect(result.ok).toBe(0);
        expect(result.failed).toHaveLength(1);
        expect(result.failed[0].code).toBe("encrypted");
        expect(result.failed[0].message).toContain("加密");
        expect(appendCalls).toHaveLength(0);
        expect(writeCalls).toHaveLength(0);
    });

    it("校验失败/考试缺 extId → failed，不创建", async () => {
        const appendCalls: any[] = [];
        const bad = await saveScoreBatch(PLUGIN as any, [{
            memberAvItemId: "row-a", date: "2026-11-10", examName: "期中", subject: "math",
        }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
        });
        expect(bad.failed[0].code).toBe("validation");
        expect(bad.failed[0].fields).toContain("score.required");

        const exam = await saveScoreBatch(PLUGIN as any, [{ ...INPUT, source: "exam", extId: "" }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
        });
        expect(exam.failed[0].code).toBe("ext-id-required");
        expect(appendCalls).toHaveLength(0);
    });

    it("upsertScore 返回单项结果", async () => {
        const result = await upsertScore(PLUGIN as any, INPUT, {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async () => ({})) as any,
            newIdFn: () => "20260101-single",
        });
        expect(result.status).toBe("ok");
        expect(result.itemID).toBe("20260101-single");
    });

    it("批量逐科独立：1 成功 + 1 确定失败 + 1 结果未知，不因失败回滚已成功科", async () => {
        const s = state();
        let calls = 0;
        const result = await saveScoreBatch(PLUGIN as any, [
            { ...INPUT, subject: "math" },
            { ...INPUT, subject: "english", score: 80 },
            { ...INPUT, subject: "chinese", score: 70 },
        ], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async () => {
                calls++;
                if (calls === 2) throw new Error("kernel rejected");
                if (calls === 3) throw new TypeError("network lost");
                return {};
            }) as any,
            newIdFn: (() => {
                let n = 0;
                return () => `20260101-batch${++n}`;
            })(),
        });
        expect(result.ok).toBe(1);
        expect(result.failed).toHaveLength(1);
        expect(result.failed[0].code).toBe("write-failed");
        expect(result.pending).toHaveLength(1);
        expect(result.pending[0].code).toBe("write-result-unknown");
        expect(result.items.map((item) => item.status)).toEqual(["ok", "failed", "pending"]);
    });

    it("批量更新：一科成功、一科 partial，成功科不回滚", async () => {
        const s = state();
        const mathExt = scoreKey({
            memberAvItemId: "row-a", date: "2026-11-10", examType: "midterm", examName: "期中", subject: "math",
        });
        const englishExt = scoreKey({
            memberAvItemId: "row-a", date: "2026-11-10", examType: "midterm", examName: "期中", subject: "english",
        });
        s.scores.push(scoreAvRow("row-math", mathExt), scoreAvRow("row-english", englishExt));
        const result = await saveScoreBatch(PLUGIN as any, [
            { ...INPUT, subject: "math" },
            { ...INPUT, subject: "english", score: 80 },
        ], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            writeRowFn: (async (opts: any) => ({ itemID: opts.itemId, failed: opts.itemId === "row-english" ? ["class_avg"] : [] })) as any,
        });
        expect(result.ok).toBe(1);
        expect(result.partial).toHaveLength(1);
        expect(result.partial[0].itemID).toBe("row-english");
        expect(result.partial[0].fields).toEqual(["class_avg"]);
    });

    it("absent 不写 0：score/full_score 单元格不出现，状态写 absent", async () => {
        const appendCalls: any[] = [];
        await saveScoreBatch(PLUGIN as any, [{
            ...INPUT,
            scoreStatus: "absent",
            score: null,
            fullScore: null,
        }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            newIdFn: () => "20260101-absent",
        });
        const cells = appendCalls[0][1][0] as any[];
        const keys = new Set(cells.map((cell) => cell.keyID));
        expect(keys.has("k-score")).toBe(false);
        expect(keys.has("k-full_score")).toBe(false);
        const statusCell = cells.find((cell) => cell.keyID === "k-score_status");
        expect(statusCell?.mSelect?.[0]?.content).toBe("absent");
    });

    it("考试模考导入：新记录写 mock/exam/other；已有 x_ext_id 第二次 skippedExisting", async () => {
        const s = state();
        const appendCalls: any[] = [];
        const dto = {
            id: "bank-1", runId: "run-1", name: "海淀一模",
            startedAt: 1_700_000_000_000, submittedAt: 1_700_000_100_000,
            total: 90, full: 100, percent: 90,
        };
        const options = {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            newIdFn: () => "20260101-exam",
        };
        const first = await importExamMockScores(PLUGIN as any, "row-a", [dto], options);
        expect(first.ok).toBe(1);
        expect(first.skippedExisting).toBe(0);
        const cells = appendCalls[0][1][0] as any[];
        const cell = (key: string) => cells.find((item) => item.keyID === key);
        expect(cell("k-exam_type")?.mSelect?.[0]?.content).toBe("mock");
        expect(cell("k-subject")?.mSelect?.[0]?.content).toBe("other");
        expect(cell("k-x_source")?.mSelect?.[0]?.content).toBe("exam");
        expect(cell("k-x_ext_id")?.text?.content).toBe(examMockScoreExtKey("row-a", dto));

        s.scores.push(scoreAvRow("row-exam", examMockScoreExtKey("row-a", dto), 90));
        const second = await importExamMockScores(PLUGIN as any, "row-a", [dto], options);
        expect(second.ok).toBe(0);
        expect(second.skippedExisting).toBe(1);
        expect(appendCalls).toHaveLength(1);
    });
});

describe("study-store 作业 upsert", () => {
    it("作业新行单请求整行；已有 x_ext_id 更新不新增", async () => {
        const s = state();
        const appendCalls: any[] = [];
        const writeCalls: any[] = [];
        const options = {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            writeRowFn: (async (opts: any) => { writeCalls.push(opts); return { itemID: opts.itemId, failed: [] }; }) as any,
            newIdFn: () => "20260101-homework1",
        };
        const input = {
            memberAvItemId: "row-a",
            date: "2026-11-10",
            subject: "math" as const,
            hwStatus: "done" as const,
        };
        const first = await saveHomeworkBatch(PLUGIN as any, [input], options);
        expect(first.ok).toBe(1);
        expect(appendCalls).toHaveLength(1);
        expect(appendCalls[0][0]).toBe("av-homework");
        const cells = appendCalls[0][1][0] as any[];
        expect(cells[0].block.content).toBe("2026-11-10 · 数学 · 作业");
        expect(cells.some((cell) => cell.keyID === "k-hw_status")).toBe(true);
        expect(cells.some((cell) => cell.keyID === "k-x_ext_id")).toBe(true);

        const extId = first.items[0].extId!;
        s.homework.push(homeworkAvRow("row-h1", extId));
        const second = await saveHomeworkBatch(PLUGIN as any, [input], options);
        expect(second.ok).toBe(1);
        expect(appendCalls).toHaveLength(1);
        expect(writeCalls).toHaveLength(1);
        expect(writeCalls[0]).toMatchObject({ moduleId: "study-homework", itemId: "row-h1", updateName: true });
    });

    it("作业 exempt 写入状态；完成率口径由 analytics 排除", async () => {
        const appendCalls: any[] = [];
        const result = await saveHomeworkBatch(PLUGIN as any, [{
            memberAvItemId: "row-a",
            date: "2026-11-10",
            subject: "math",
            hwStatus: "exempt",
        }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            newIdFn: () => "20260101-exempt",
        });
        expect(result.ok).toBe(1);
        const cells = appendCalls[0][1][0] as any[];
        const status = cells.find((cell) => cell.keyID === "k-hw_status");
        expect(status?.mSelect?.[0]?.content).toBe("exempt");
    });
});

function cellOf(cells: any[], key: string) {
    return cells.find((cell) => cell.keyID === `k-${key}`);
}
function textOf(cells: any[], key: string) {
    return cellOf(cells, key)?.text?.content;
}
function selectOf(cells: any[], key: string) {
    return cellOf(cells, key)?.mSelect?.[0]?.content;
}

describe("study-store 1.0a 三列写入（WO-16-02）", () => {
    it("只有等级的新行：写 grade/grade_scale、镜像 grade_level，不补 full_score=100", async () => {
        const appendCalls: any[] = [];
        const result = await saveScoreBatch(PLUGIN as any, [{
            memberAvItemId: "row-a", date: "2026-11-10", examName: "期中", examType: "midterm",
            subject: "math", score: null, fullScore: null, grade: "a", gradeScale: "school-a-d",
        }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            newIdFn: () => "20260101-graded",
        });
        expect(result.ok).toBe(1);
        const cells = appendCalls[0][1][0] as any[];
        expect(textOf(cells, "grade")).toBe("A");
        expect(textOf(cells, "grade_scale")).toBe("school-a-d");
        expect(selectOf(cells, "grade_level")).toBe("a");
        expect(cellOf(cells, "score")).toBeUndefined();
        expect(cellOf(cells, "full_score")).toBeUndefined();
        expect(cellOf(cells, "score_kind")).toBeUndefined();
    });

    it("表单默认满分 100 + 只有等级：full_score 不落库；有分数行不受影响", async () => {
        const appendCalls: any[] = [];
        const result = await saveScoreBatch(PLUGIN as any, [{
            memberAvItemId: "row-a", date: "2026-11-10", examName: "等级月考", examType: "unit",
            subject: "history", score: null, fullScore: 100, grade: "A", gradeScale: "school-a-d",
        }, {
            memberAvItemId: "row-a", date: "2026-11-10", examName: "等级月考", examType: "unit",
            subject: "math", score: 92, fullScore: 100, scoreKind: "percent",
        }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            newIdFn: () => "20260101-graded-default-full",
        });
        expect(result.ok).toBe(2);
        const allRows = appendCalls.flatMap((call) => call[1] as any[][]);
        const gradeCells = allRows.find((cells) => selectOf(cells, "subject") === "history")!;
        const scoreCells = allRows.find((cells) => selectOf(cells, "subject") === "math")!;
        expect(textOf(gradeCells, "grade")).toBe("A");
        expect(textOf(gradeCells, "grade_scale")).toBe("school-a-d");
        expect(cellOf(gradeCells, "full_score")).toBeUndefined();
        expect(cellOf(scoreCells, "score")?.number?.content).toBe(92);
        expect(cellOf(scoreCells, "full_score")?.number?.content).toBe(100);
    });

    it("A* 不可表示：写 A* 与量表，grade_level 留空（不降档成 A）", async () => {
        const appendCalls: any[] = [];
        await saveScoreBatch(PLUGIN as any, [{
            memberAvItemId: "row-a", date: "2026-11-10", examName: "期中", examType: "midterm",
            subject: "english", score: null, fullScore: null, grade: "A*", gradeScale: "cambridge-igcse",
        }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            newIdFn: () => "20260101-astar",
        });
        const cells = appendCalls[0][1][0] as any[];
        expect(textOf(cells, "grade")).toBe("A*");
        expect(textOf(cells, "grade_scale")).toBe("cambridge-igcse");
        expect(cellOf(cells, "grade_level")).toBeUndefined();
    });

    it("显式 score_kind 与显式 legacy grade_level 优先，不被镜像覆盖", async () => {
        const appendCalls: any[] = [];
        await saveScoreBatch(PLUGIN as any, [{
            memberAvItemId: "row-a", date: "2026-11-10", examName: "期中", examType: "midterm",
            subject: "math", scoreStatus: "taken", score: null, fullScore: null,
            scoreKind: "descriptor", grade: "C", gradeScale: "school-a-d", gradeLevel: "b",
        }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            newIdFn: () => "20260101-explicit",
        });
        const cells = appendCalls[0][1][0] as any[];
        expect(selectOf(cells, "score_kind")).toBe("descriptor");
        expect(textOf(cells, "grade")).toBe("C");
        expect(selectOf(cells, "grade_level")).toBe("b");
    });

    it("只给 legacy grade_level：不 backfill 三列", async () => {
        const appendCalls: any[] = [];
        await saveScoreBatch(PLUGIN as any, [{
            memberAvItemId: "row-a", date: "2026-11-10", examName: "期中", examType: "midterm",
            subject: "math", gradeLevel: "b",
        }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            newIdFn: () => "20260101-legacy",
        });
        const cells = appendCalls[0][1][0] as any[];
        expect(selectOf(cells, "grade_level")).toBe("b");
        expect(cellOf(cells, "grade")).toBeUndefined();
        expect(cellOf(cells, "grade_scale")).toBeUndefined();
        expect(cellOf(cells, "score_kind")).toBeUndefined();
    });

    it("越界等级（A* + school-a-d）→ validation 失败，0 行写入且列出 grade.scale-invalid", async () => {
        const appendCalls: any[] = [];
        const result = await saveScoreBatch(PLUGIN as any, [{
            memberAvItemId: "row-a", date: "2026-11-10", examName: "期中", examType: "midterm",
            subject: "math", grade: "A*", gradeScale: "school-a-d",
        }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: state().renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
        });
        expect(result.ok).toBe(0);
        expect(result.failed[0].code).toBe("validation");
        expect(result.failed[0].fields).toContain("grade.scale-invalid");
        expect(appendCalls).toHaveLength(0);
    });

    it("旧台账未补三列：跳过新列照常写旧列，不整行失败", async () => {
        const appendCalls: any[] = [];
        const result = await saveScoreBatch(PLUGIN as any, [{
            memberAvItemId: "row-a", date: "2026-11-10", examName: "期中", examType: "midterm",
            subject: "math", score: 90, grade: "A", gradeScale: "school-a-d",
        }], {
            guardFn: (async () => ({
                ref: REF_SCORES_LEGACY,
                box: "nb-1",
                notebook: { id: "nb-1", name: "普通笔记本", closed: false, encrypted: false },
            })) as any,
            renderLedgerAllFn: (async () => ({ rows: [], columns: [], complete: true })) as any,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            newIdFn: () => "20260101-legacyref",
        });
        expect(result.ok).toBe(1);
        expect(result.failed).toEqual([]);
        const cells = appendCalls[0][1][0] as any[];
        expect(selectOf(cells, "grade_level")).toBe("a");
        expect(cellOf(cells, "grade")).toBeUndefined();
        expect(cellOf(cells, "grade_scale")).toBeUndefined();
    });

    it("更新已有行：三列经 writeLedgerRow 落库，重复写幂等", async () => {
        const s = state();
        const extId = scoreKey({
            memberAvItemId: "row-a", date: "2026-11-10", examType: "midterm", examName: "期中", subject: "math",
        });
        s.scores.push(scoreAvRow("row-1", extId));
        const writeCalls: any[] = [];
        const input = {
            memberAvItemId: "row-a", date: "2026-11-10", examName: "期中", examType: "midterm" as const,
            subject: "math" as const, score: null, fullScore: null, grade: "B", gradeScale: "school-a-d",
        };
        const options = {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async () => { throw new Error("should not append"); }) as any,
            writeRowFn: (async (opts: any) => { writeCalls.push(opts); return { itemID: opts.itemId, failed: [] }; }) as any,
        };
        const first = await saveScoreBatch(PLUGIN as any, [input], options);
        const second = await saveScoreBatch(PLUGIN as any, [input], options);
        expect(first.ok).toBe(1);
        expect(second.ok).toBe(1);
        expect(writeCalls).toHaveLength(2);
        for (const call of writeCalls) {
            expect(call.fields).toMatchObject({ grade: "B", grade_scale: "school-a-d", grade_level: "b" });
        }
        expect(writeCalls[0].fields).toEqual(writeCalls[1].fields);
    });
});

describe("study-store OPT-03 数据可信（clearNulls / pending 透传）", () => {
    it("编辑已有成绩：clearNulls=true，显式 null 字段交给 writeLedgerRow 清空", async () => {
        const s = state();
        const extId = scoreKey({
            memberAvItemId: "row-a", date: "2026-11-10", examType: "midterm", examName: "期中", subject: "math",
        });
        s.scores.push(scoreAvRow("row-1", extId));
        const writeCalls: any[] = [];
        const result = await saveScoreBatch(PLUGIN as any, [{
            memberAvItemId: "row-a", date: "2026-11-10", examName: "期中", examType: "midterm",
            subject: "math", score: null, fullScore: null, grade: "A", gradeScale: "school-a-d",
        }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async () => { throw new Error("should not append"); }) as any,
            writeRowFn: (async (opts: any) => { writeCalls.push(opts); return { itemID: opts.itemId, failed: [] }; }) as any,
        });
        expect(result.ok).toBe(1);
        expect(writeCalls).toHaveLength(1);
        expect(writeCalls[0].clearNulls).toBe(true);
        // 只填等级 → 分数/满分显式 null（清空旧值），不会留下旧的 percent 数据。
        expect(writeCalls[0].fields).toMatchObject({ score: null, full_score: null, grade: "A" });
    });

    it("旧台账缺 1.0a 可选列时：清空类字段直接跳过，不触发补列", async () => {
        const s = state();
        const legacyRef = { ...REF_SCORES_LEGACY, avId: "av-scores" };
        const legacyPlugin = {
            ...PLUGIN,
            settings: {
                ...PLUGIN.settings,
                dbRefs: { "study-scores": legacyRef, "study-homework": REF_HOMEWORK },
            },
        };
        const extId = scoreKey({
            memberAvItemId: "row-a", date: "2026-11-10", examType: "midterm", examName: "期中", subject: "math",
        });
        s.scores.push(scoreAvRow("row-1", extId));
        const writeCalls: any[] = [];
        await saveScoreBatch(legacyPlugin as any, [{
            memberAvItemId: "row-a", date: "2026-11-10", examName: "期中", examType: "midterm",
            subject: "math", score: 88, fullScore: 100,
        }], {
            guardFn: (async () => ({
                ref: legacyRef,
                box: "nb-1",
                notebook: { id: "nb-1", name: "普通笔记本", closed: false, encrypted: false },
            })) as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async () => { throw new Error("should not append"); }) as any,
            writeRowFn: (async (opts: any) => { writeCalls.push(opts); return { itemID: opts.itemId, failed: [] }; }) as any,
        });
        expect(writeCalls).toHaveLength(1);
        expect(writeCalls[0].fields).not.toHaveProperty("grade");
        expect(writeCalls[0].fields).not.toHaveProperty("grade_scale");
        expect(writeCalls[0].fields).not.toHaveProperty("score_kind");
    });

    it("writeLedgerRow 返回 pending → 该行 pending（不是 partial），不诱导直接重试", async () => {
        const s = state();
        const extId = scoreKey({
            memberAvItemId: "row-a", date: "2026-11-10", examType: "midterm", examName: "期中", subject: "math",
        });
        s.scores.push(scoreAvRow("row-1", extId));
        const result = await saveScoreBatch(PLUGIN as any, [INPUT], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async () => { throw new Error("should not append"); }) as any,
            writeRowFn: (async (opts: any) => ({ itemID: opts.itemId, failed: [], pending: ["score"] })) as any,
        });
        expect(result.ok).toBe(0);
        expect(result.partial).toHaveLength(0);
        expect(result.pending).toHaveLength(1);
        expect(result.pending[0].code).toBe("field-write-unknown");
        expect(result.pending[0].fields).toEqual(["score"]);
        expect(result.items[0].status).toBe("pending");
    });

    it("同一批次里切了孩子（member 不一致）→ 该行 failed，0 写入", async () => {
        const s = state();
        const before = s.renderCalls;
        const writeCalls: any[] = [];
        const appendCalls: any[] = [];
        const result = await saveScoreBatch(PLUGIN as any, [INPUT, { ...INPUT, subject: "english", memberAvItemId: "row-b" }], {
            guardFn: guardStub() as any,
            renderLedgerAllFn: s.renderLedgerAllFn,
            appendRowsFn: (async (...args: any[]) => { appendCalls.push(args); return {}; }) as any,
            writeRowFn: (async (opts: any) => { writeCalls.push(opts); return { itemID: opts.itemId, failed: [] }; }) as any,
            newIdFn: () => "20260101-newrow1",
        });
        expect(result.ok).toBe(1);
        expect(result.failed.map((item) => item.code)).toContain("member-mismatch");
        expect(appendCalls).toHaveLength(1);
        expect(writeCalls).toHaveLength(0);
        expect(s.renderCalls).toBe(before + 1);
    });
});

