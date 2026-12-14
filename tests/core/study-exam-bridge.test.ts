import { describe, it, expect, vi, beforeEach } from "vitest";
import type { BridgeCallOutcome, ExamMockScoresResult } from "@/libs/ecosystem-bridge-kit";

vi.mock("@/libs/ecosystem-bridge-kit", async (importOriginal) => {
    const actual = await importOriginal<typeof import("@/libs/ecosystem-bridge-kit")>();
    return {
        ...actual,
        readExamMockScores: vi.fn(),
    };
});

import { readExamMockScores } from "@/libs/ecosystem-bridge-kit";
import {
    dedupeStudyExamMockScores,
    examMockScoreExtKey,
    handleStudyExamSessionEnded,
    invalidateStudyExamBridgeCache,
    readStudyExamMockScores,
} from "@/core/study/study-exam-bridge";
import { importExamMockScores } from "@/core/study/study-store";
import type { StudyAvRowLike } from "@/core/study/study-domain";
import type { StudyWriteTarget } from "@/core/study/study-write-guard";
import { invalidateStudyReadCache } from "@/core/study/study-read";

const mockedRead = vi.mocked(readExamMockScores);

const ITEM = {
    id: "bank-1",
    runId: "run-1",
    name: "海淀一模",
    startedAt: 1000,
    submittedAt: 2000,
    total: 90,
    full: 100,
    percent: 90,
};

function ok(items = [ITEM]): BridgeCallOutcome<ExamMockScoresResult> {
    return { state: "applied", data: { protocol: 1, generatedAt: 3000, items } };
}

beforeEach(() => {
    invalidateStudyExamBridgeCache();
    mockedRead.mockReset();
});

describe("study-exam-bridge 降级与缓存", () => {
    it("applied → ok；60s 缓存命中，force 绕过", async () => {
        mockedRead.mockResolvedValue(ok());
        let now = 10_000;
        const first = await readStudyExamMockScores({ now: () => now });
        expect(first.state).toBe("ok");
        expect(first.items).toHaveLength(1);
        expect(mockedRead).toHaveBeenCalledTimes(1);

        now += 59_000;
        const cached = await readStudyExamMockScores({ now: () => now });
        expect(cached.fromCache).toBe(true);
        expect(mockedRead).toHaveBeenCalledTimes(1);

        await readStudyExamMockScores({ now: () => now, force: true });
        expect(mockedRead).toHaveBeenCalledTimes(2);
    });

    it("unavailable / unsupported / not_ready / rejected 返回中文降级", async () => {
        for (const [state, text] of [
            ["unavailable", "未安装小驴考试"],
            ["unsupported", "版本过旧"],
            ["not_ready", "正在启动"],
            ["rejected", "读取被拒绝"],
        ] as const) {
            invalidateStudyExamBridgeCache();
            mockedRead.mockResolvedValue({ state });
            const res = await readStudyExamMockScores();
            expect(res.state).toBe(state);
            expect(res.items).toEqual([]);
            expect(res.message).toContain(text);
        }
    });

    it("unknown 超时显示上次成功缓存并标截至时间", async () => {
        mockedRead.mockResolvedValueOnce(ok());
        await readStudyExamMockScores({ now: () => 10_000 });
        mockedRead.mockResolvedValueOnce({ state: "unknown", message: "operation-timeout" });
        const res = await readStudyExamMockScores({ now: () => 80_000 });
        expect(res.state).toBe("unknown");
        expect(res.items).toHaveLength(1);
        expect(res.fromCache).toBe(true);
        expect(res.cachedAt).toBe(10_000);
        expect(res.message).toContain("上次结果");
    });

    it("lv-exam:session-ended（mode=mock）失效缓存；非 mock 不失效", async () => {
        mockedRead.mockResolvedValue(ok());
        await readStudyExamMockScores({ now: () => 10_000 });
        expect(handleStudyExamSessionEnded({ payload: { mode: "practice" } })).toBe(false);
        expect(handleStudyExamSessionEnded({ mode: "mock" })).toBe(true);
        await readStudyExamMockScores({ now: () => 11_000 });
        expect(mockedRead).toHaveBeenCalledTimes(2);
    });

    it("examMockScoreExtKey 与 examKey 一致，旧记录用 runId 兜底", () => {
        expect(examMockScoreExtKey("row-a", ITEM)).toBe("score:exam:v1:row-a:run-1");
        expect(examMockScoreExtKey("row-a", { ...ITEM, runId: undefined }))
            .toBe("score:exam:v1:row-a:bank-1");
    });

    it("同一场考试并存旧记录与新记录时只留一条，优先真实 runId", async () => {
        const legacy = { ...ITEM, runId: undefined, submittedAt: 2100 };
        mockedRead.mockResolvedValue(ok([legacy, ITEM]));
        const res = await readStudyExamMockScores({ now: () => 10_000 });
        expect(res.items).toHaveLength(1);
        expect(res.items[0].runId).toBe("run-1");
        expect(examMockScoreExtKey("row-a", res.items[0])).toBe("score:exam:v1:row-a:run-1");
        expect(dedupeStudyExamMockScores([ITEM, { ...ITEM }])).toHaveLength(1);
    });

    it("同一蓝图的两次考试（开考时刻不同）仍保留两条且键不同", async () => {
        const second = { ...ITEM, runId: "run-2", startedAt: 9000, submittedAt: 9500, total: 80 };
        mockedRead.mockResolvedValue(ok([second, ITEM]));
        const res = await readStudyExamMockScores({ now: () => 10_000 });
        expect(res.items).toHaveLength(2);
        expect(new Set(res.items.map((item) => examMockScoreExtKey("row-a", item))).size).toBe(2);
    });

    it("同一成绩连续导入两次只落一份（真实 importExamMockScores 路径）", async () => {
        invalidateStudyReadCache();
        const rows: StudyAvRowLike[] = [];
        let seq = 0;
        const appendRowsFn = async (_avId: string, batch: unknown[][]) => {
            for (const cells of batch) {
                const list = cells as Array<Record<string, any>>;
                const row: StudyAvRowLike = {
                    itemID: String(list[0]?.itemID ?? ""),
                    cells: Object.fromEntries(list.map((cell) => [String(cell.keyID), cell as any])),
                };
                rows.push(row);
            }
            return {};
        };
        const writeRowFn = async (opts: any) => {
            const row = rows.find((item) => item.itemID === opts.itemId);
            if (row) for (const [key, value] of Object.entries(opts.fields ?? {})) row.cells[`k-${key}`] = value as any;
            return { itemID: opts.itemId, failed: [] };
        };
        const columns = {
            name: "k-name", member: "k-member", date: "k-date", term: "k-term",
            exam_name: "k-exam_name", exam_type: "k-exam_type", subject: "k-subject",
            score_status: "k-score_status", score: "k-score", full_score: "k-full_score",
            score_kind: "k-score_kind", grade: "k-grade", grade_scale: "k-grade_scale",
            grade_level: "k-grade_level", class_avg: "k-class_avg", class_rank: "k-class_rank",
            grade_rank: "k-grade_rank", x_source: "k-x_source", x_ext_id: "k-x_ext_id",
            attachments: "k-attachments", tags: "k-tags", note: "k-note",
        };
        const plugin = {
            settings: {
                dbRefs: { "study-scores": { avId: "av-scores", avBlockId: "blk", docId: "doc", notebook: "nb", columns } },
                members: [{ id: "m", avItemId: "row-a" }],
            },
            runtime: {},
        };
        const options = {
            guardFn: (async (): Promise<StudyWriteTarget> => ({
                ref: { avId: "av-scores", avBlockId: "blk", docId: "doc", notebook: "nb", columns } as any,
                box: "nb",
                notebook: { id: "nb", name: "普通本", closed: false, encrypted: false },
            })) as any,
            renderLedgerAllFn: async () => ({ rows: [...rows], columns: [], complete: true }),
            appendRowsFn: appendRowsFn as any,
            writeRowFn: writeRowFn as any,
            newIdFn: () => `row-${++seq}`,
        };
        // 第二次读取考试端时仍返回同一条成绩（模拟连续点导入）。
        const EXAM = { ...ITEM, startedAt: 1_700_000_000_000, submittedAt: 1_700_000_100_000 };
        mockedRead.mockResolvedValue(ok([EXAM]));
        const firstExam = await readStudyExamMockScores({ now: () => 10_000, force: true });
        const first = await importExamMockScores(plugin as any, "row-a", firstExam.items, options);
        mockedRead.mockResolvedValue(ok([EXAM]));
        const secondExam = await readStudyExamMockScores({ now: () => 20_000, force: true });
        const second = await importExamMockScores(plugin as any, "row-a", secondExam.items, options);
        expect(first.ok).toBe(1);
        expect(second.ok).toBe(0);
        expect(second.skippedExisting).toBe(1);
        expect(rows).toHaveLength(1);
        expect(rows[0].cells["k-x_ext_id"]).toMatchObject({ text: { content: "score:exam:v1:row-a:run-1" } });
    });
});

