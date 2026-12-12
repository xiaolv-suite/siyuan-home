import { afterEach, describe, expect, it, vi } from "vitest";
import { authorizeBridgeCall, readExamMockScores } from "@/libs/ecosystem-bridge-kit";

/** 小驴考试协议 1 公开能力（见 docs/ecosystem-contracts.md）。 */
const EXAM_PROTOCOL1_CAPABILITIES = [
    "open",
    "practice",
    "wrongbook",
    "mock",
    "report",
    "stats",
    "statsRead",
    "getMockScores",
    "whenReady",
    "getOverview",
];

afterEach(() => {
    delete (globalThis as any).LvExam;
    delete (globalThis as any).siyuanExam;
});

describe("小驴考试只读桥授权", () => {
    it("协议 1 能力在 read 模式下全部放行（tier 0）", () => {
        for (const capability of EXAM_PROTOCOL1_CAPABILITIES) {
            expect(authorizeBridgeCall({
                target: "exam",
                capability,
                accessMode: "read",
                isExternal: true,
            })).toEqual({ allowed: true, tier: 0 });
        }
    });

    it("getMockScores 不能借只读白名单走 write 模式", () => {
        const verdict = authorizeBridgeCall({
            target: "exam",
            capability: "getMockScores",
            accessMode: "write",
            isExternal: true,
        });
        expect(verdict.allowed).toBe(false);
        expect(verdict.tier).toBe(2);
        expect(verdict.code).toBe("bridge-external-write-blocked");
    });

    it("readExamMockScores 真实读取不再被 access-mode-mismatch 拒绝", async () => {
        const getMockScores = vi.fn().mockResolvedValue({
            protocol: 1,
            generatedAt: 1,
            items: [],
        });
        (globalThis as any).LvExam = {
            protocol: 1,
            version: "2026.12.15",
            capabilities: ["getMockScores"],
            getMockScores,
        };

        const outcome = await readExamMockScores();
        expect(outcome.state).toBe("applied");
        expect(outcome.data?.items).toEqual([]);
        expect(getMockScores).toHaveBeenCalledTimes(1);
    });
});
