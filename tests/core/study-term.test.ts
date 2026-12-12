import { describe, it, expect } from "vitest";
import {
    currentTerm,
    deriveTerm,
    isValidTerm,
    parseStudyDate,
    termLabel,
    toLocalDateKey,
} from "@/core/study/study-term";

describe("study-term 学期推导（8 月归上一学年已定）", () => {
    it("9–12 月 → 当年–次年 第 1 学期", () => {
        expect(deriveTerm("2026-09-01")).toBe("2026-2027-1");
        expect(deriveTerm("2026-12-31")).toBe("2026-2027-1");
    });

    it("1 月 → 上年–当年 第 1 学期", () => {
        expect(deriveTerm("2027-01-01")).toBe("2026-2027-1");
        expect(deriveTerm("2027-01-31")).toBe("2026-2027-1");
    });

    it("2–7 月 → 上年–当年 第 2 学期", () => {
        expect(deriveTerm("2027-02-01")).toBe("2026-2027-2");
        expect(deriveTerm("2027-07-31")).toBe("2026-2027-2");
    });

    it("8 月 → 上年–当年 第 2 学期（暑期归上一学年）", () => {
        expect(deriveTerm("2027-08-01")).toBe("2026-2027-2");
        expect(deriveTerm("2027-08-15")).toBe("2026-2027-2");
        expect(deriveTerm("2027-08-31")).toBe("2026-2027-2");
    });

    it("非法日期返回 null，不猜学期", () => {
        expect(deriveTerm("2026-02-30")).toBeNull();
        expect(deriveTerm("2026-13-01")).toBeNull();
        expect(deriveTerm("2026-9-1")).toBeNull();
        expect(deriveTerm("")).toBeNull();
        expect(deriveTerm(null)).toBeNull();
        expect(deriveTerm(new Date("invalid"))).toBeNull();
    });

    it("currentTerm 按本地日期推导，默认今天", () => {
        expect(currentTerm(new Date(2026, 8, 1))).toBe("2026-2027-1");
        expect(currentTerm(new Date(2027, 0, 10))).toBe("2026-2027-1");
        expect(currentTerm(new Date(2027, 7, 15))).toBe("2026-2027-2");
        expect(currentTerm("2027-03-01")).toBe("2026-2027-2");
        expect(currentTerm()).toBe(deriveTerm(new Date()));
    });

    it("toLocalDateKey / parseStudyDate 按本地年月日，不走 UTC", () => {
        expect(toLocalDateKey(new Date(2026, 0, 2, 23, 59))).toBe("2026-01-02");
        expect(toLocalDateKey("2026-09-01")).toBe("2026-09-01");
        expect(toLocalDateKey("2026-02-30")).toBe("");
        expect(parseStudyDate("2026-09-01")).toEqual({ year: 2026, month: 9, day: 1 });
        expect(parseStudyDate("2026-02-30")).toBeNull();
    });

    it("termLabel / isValidTerm", () => {
        expect(termLabel("2026-2027-1")).toBe("2026-2027 学年 · 第一学期");
        expect(termLabel("2026-2027-2")).toBe("2026-2027 学年 · 第二学期");
        expect(termLabel("bad-term")).toBe("bad-term");
        expect(isValidTerm("2026-2027-1")).toBe(true);
        expect(isValidTerm("2026-2027-3")).toBe(false);
        expect(isValidTerm("2026-2028-1")).toBe(false);
        expect(isValidTerm("")).toBe(false);
    });
});
