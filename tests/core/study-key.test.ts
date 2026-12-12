import { describe, it, expect } from "vitest";
import {
    examKey,
    fnv16,
    homeworkKey,
    normalizeStudyKeyPart,
    scoreKey,
} from "@/core/study/study-key";

const BASE = {
    memberAvItemId: "20260101-abc",
    date: "2026-11-10",
    examType: "midterm",
    examName: "海淀区期末统考",
    subject: "math",
};

describe("study-key 幂等键（公式冻结 v1）", () => {
    it("FNV-1a 16 hex 与 bill-csv 双 32 位写法一致（固定向量）", () => {
        expect(fnv16("abc")).toBe("1a47e90b75b28bcb");
        expect(fnv16("hello world")).toBe("d58b3fa7d7b6f56b");
        expect(fnv16("")).toHaveLength(16);
    });

    it("scoreKey 公式与固定向量", () => {
        expect(scoreKey(BASE)).toBe("score:v1:033c34aaef33993f");
        expect(scoreKey(BASE)).toMatch(/^score:v1:[0-9a-f]{16}$/);
        expect(scoreKey({ ...BASE })).toBe(scoreKey(BASE));
    });

    it("homeworkKey 公式与固定向量", () => {
        expect(homeworkKey({ memberAvItemId: BASE.memberAvItemId, date: BASE.date, subject: BASE.subject }))
            .toBe("hw:v1:8aaf7967ad15e860");
        expect(homeworkKey({ memberAvItemId: BASE.memberAvItemId, date: BASE.date, subject: BASE.subject }))
            .toMatch(/^hw:v1:[0-9a-f]{16}$/);
    });

    it("examKey 优先 runId，缺失回退 id", () => {
        expect(examKey({ memberAvItemId: "20260101-abc", runId: "r-abc", id: "id-1" }))
            .toBe("score:exam:v1:20260101-abc:r-abc");
        expect(examKey({ memberAvItemId: "20260101-abc", id: "id-1" }))
            .toBe("score:exam:v1:20260101-abc:id-1");
        expect(examKey({ memberAvItemId: "20260101-abc", runId: "  ", id: "id-1" }))
            .toBe("score:exam:v1:20260101-abc:id-1");
    });

    it("手工与 CSV 同字段同键（跨来源去重）", () => {
        const manual = scoreKey(BASE);
        const csv = scoreKey({ ...BASE });
        expect(csv).toBe(manual);
        expect(homeworkKey({ memberAvItemId: BASE.memberAvItemId, date: BASE.date, subject: "math" }))
            .toBe(homeworkKey({ memberAvItemId: BASE.memberAvItemId, date: BASE.date, subject: "math" }));
    });

    it("归一化与 bill-csv 对齐：NBSP、trim、空白折叠、小写", () => {
        expect(normalizeStudyKeyPart("\u00A0  20260101-ABC  ")).toBe("20260101-abc");
        expect(normalizeStudyKeyPart(" 海淀区 \t 期末  统考 ")).toBe("海淀区 期末 统考");
        expect(scoreKey({
            memberAvItemId: " 20260101-ABC ",
            date: " 2026-11-10 ",
            examType: " MIDTERM ",
            examName: " 海淀区期末统考 ",
            subject: " MATH ",
        })).toBe(scoreKey(BASE));
    });

    it("关键字段变化会产生不同键", () => {
        const base = scoreKey(BASE);
        expect(scoreKey({ ...BASE, subject: "english" })).not.toBe(base);
        expect(scoreKey({ ...BASE, date: "2026-11-11" })).not.toBe(base);
        expect(scoreKey({ ...BASE, examType: "final" })).not.toBe(base);
        expect(scoreKey({ ...BASE, examName: "海淀区一模" })).not.toBe(base);
        expect(scoreKey({ ...BASE, memberAvItemId: "20260101-def" })).not.toBe(base);
        expect(homeworkKey({ memberAvItemId: BASE.memberAvItemId, date: BASE.date, subject: "math" }))
            .not.toBe(homeworkKey({ memberAvItemId: BASE.memberAvItemId, date: BASE.date, subject: "english" }));
    });

    it("同一输入重复计算稳定（跨调用/跨进程不漂移）", () => {
        const keys = new Set(Array.from({ length: 5 }, () => scoreKey(BASE)));
        expect(keys.size).toBe(1);
        const hwKeys = new Set(Array.from({ length: 5 }, () => homeworkKey({
            memberAvItemId: BASE.memberAvItemId,
            date: BASE.date,
            subject: "math",
        })));
        expect(hwKeys.size).toBe(1);
    });
});
