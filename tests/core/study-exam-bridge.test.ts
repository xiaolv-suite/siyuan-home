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
    examMockScoreExtKey,
    handleStudyExamSessionEnded,
    invalidateStudyExamBridgeCache,
    readStudyExamMockScores,
} from "@/core/study/study-exam-bridge";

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
});
