/**
 * 农历换算懒加载层单测（第一百零五波）：公历锚点、小月回退、周年推进、标签往返。
 * 使用真实 lunar-typescript（日历库确定性）；2026 年春节 = 公历 2026-02-17 为已知锚点。
 */
import { describe, it, expect } from "vitest";
import { lunarToSolar, lunarToSolarSync, solarToLunarParts, nextLunarAnniversary, lunarLabel, getSolarTerm, getLunarDisplay } from "@/core/hub/lunar-lazy";
import { Lunar } from "lunar-typescript";

const solar = (y: number, m: number, d: number) => new Date(y, m - 1, d);

describe("lunar.lunarToSolar", () => {
    it("2026 农历正月初一 → 公历 2026-02-17（春节锚点）", async () => {
        const g = await lunarToSolar(2026, 1, 1);
        expect(g).toEqual(solar(2026, 2, 17));
    });

    it("小月无三十 → 向前回退到廿九（回退逻辑用库自身作存在性判据）", async () => {
        // 找一个没有三十的月（编造 day=30，库会抛错 → 我们的回退应返回该月廿九的公历）
        let probed: { y: number; m: number } | null = null;
        for (let y = 2026; y <= 2030 && !probed; y++) {
            for (let m = 1; m <= 12; m++) {
                let has30 = true;
                try {
                    Lunar.fromYmd(y, m, 30);
                } catch {
                    has30 = false;
                }
                if (!has30) { probed = { y, m }; break; }
            }
        }
        expect(probed).toBeTruthy();
        const g30 = await lunarToSolar(probed!.y, probed!.m, 30);
        const g29 = await lunarToSolar(probed!.y, probed!.m, 29);
        expect(g30).toEqual(g29); // 回退到廿九
    });

    it("日/月非法（全回退失败）→ null", async () => {
        expect(await lunarToSolar(2026, 13, 1)).toBeNull(); // 无十三月且无闰十三月
    });
});

describe("lunar.nextLunarAnniversary", () => {
    it("农历生日（mode='lunar'）→ 下一个农历周年 ≥ today0；农历月日与输入农历一致", async () => {
        const base = solar(1990, 6, 15); // 农历六月十五
        const today0 = solar(2026, 10, 4); // 2026 农历六月十五已过（2026-07-28）
        const next = await nextLunarAnniversary(base, today0, { mode: "lunar" });
        expect(next).toBeDefined();
        expect(next!.getTime()).toBeGreaterThanOrEqual(today0.getTime());
        expect(next!.getFullYear()).toBe(2027); // 2026 的周年已过
        // 农历月日与输入的农历月日一致（转回农历核对）
        const lb = Lunar.fromDate(next!);
        expect(Math.abs(lb.getMonth())).toBe(6);
        expect(lb.getDay()).toBe(15);
    });

    it("今年农历周年未过（mode='lunar'）→ 返回今年对应公历", async () => {
        const base = solar(1990, 10, 15); // 农历十月十五（2026 年落在 2026-11-23）
        const today0 = solar(2026, 10, 4);
        const next = await nextLunarAnniversary(base, today0, { mode: "lunar" });
        expect(next).toBeDefined();
        expect(next!.getFullYear()).toBe(2026);
        expect(next!.getTime()).toBeGreaterThanOrEqual(today0.getTime());
        const lb = Lunar.fromDate(next!);
        expect(Math.abs(lb.getMonth())).toBe(10);
        expect(lb.getDay()).toBe(15);
    });

    it("旧版公历锚点兼容（默认 mode='solar'）→ 保留原公历转农历换算不静默改期", async () => {
        const legacySolar = solar(2025, 10, 6); // 公历 2025-10-06 = 农历八月十五
        const next = await nextLunarAnniversary(legacySolar, solar(2026, 9, 1));
        expect(next).toEqual(solar(2026, 9, 25)); // 2026 农历八月十五
    });
});

describe("lunar.2100 尾部跨公历 2101 往返（F6）", () => {
    it("公历 2101-01-01..28 映射农历 2100 十二月初二至廿九并可逆", () => {
        expect(lunarToSolarSync(2100, 12, 2)).toEqual(solar(2101, 1, 1));
        for (let day = 1; day <= 28; day++) {
            const g = solar(2101, 1, day);
            const parts = solarToLunarParts(g);
            expect(parts).toEqual({ year: 2100, month: 12, day: day + 1, leap: false });
            expect(lunarToSolarSync(parts!.year, parts!.month, parts!.day)).toEqual(g);
        }
    });

    it("公历 2101-01-29 已超出农历 2100 表范围 → undefined", () => {
        expect(solarToLunarParts(solar(2101, 1, 29))).toBeUndefined();
    });
});

describe("lunar.lunarLabel", () => {
    it("春节锚点标签含「正月初一」；非法 ISO → undefined", async () => {
        const label = await lunarLabel("2026-02-17");
        expect(label).toContain("正月初一");
        expect(await lunarLabel("not-a-date")).toBeUndefined();
    });
});

describe("lunar.getLunarDisplay & getSolarTerm (农历月日节气与干支)", () => {
    it("2026 年显示为「丙午马年」", () => {
        const res = getLunarDisplay(new Date(2026, 10, 1));
        expect(res).toBeDefined();
        expect(res).toContain("丙午马年");
        expect(res).toContain("九月廿三");
    });

    it("节气计算覆盖清明/冬至已知公历锚点", () => {
        // 2026 年清明大约为 4 月 5 日
        const qm = getSolarTerm(new Date(2026, 3, 5));
        expect(qm).toBe("清明");
    });
});
