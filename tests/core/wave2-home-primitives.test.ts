/** Wave 2 共享原语接入回归：IME / 农历去重 / 并发池 / 色值收敛。 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { isImeComposing } from "@/libs/core/lv-ime";
import {
    LUNAR_DAY_NAMES,
    LUNAR_MONTH_NAMES,
    formatLunar,
    lunarToSolar,
    lunarToSolarWithShortMonthFallback,
    solarToLunar,
} from "@/libs/core/lv-lunar";
import {
    formatLunarMonthDay,
    getSolarTerm,
    lunarLeapMonth,
    lunarToSolarSync,
    solarToLunarParts,
} from "@/core/hub/lunar-lazy";
import { findLiveBlocksByEventId } from "@/core/diary-envelope";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("T-W2-17 农历唯一真源收口", () => {
    it("home 不再内嵌农历月长表，统一从 core/lv-lunar 投射", () => {
        const src = read("src/core/hub/lunar-lazy.ts");
        expect(src).toContain("@/libs/core/lv-lunar");
        expect(src).not.toContain("01096d");
        expect(src).not.toContain("DATA =");
    });

    it("solarToLunarParts / lunarToSolarSync 与共享原语一致（含 1933/2060 边界与 2101 尾日）", () => {
        const dates = [
            new Date(1933, 6, 22),
            new Date(1933, 7, 20),
            new Date(2060, 3, 30),
            new Date(2060, 4, 29),
            new Date(2026, 9, 28),
            new Date(2101, 0, 1),
            new Date(2101, 0, 29),
        ];
        for (const date of dates) {
            expect(solarToLunarParts(date)).toEqual(solarToLunar(date));
        }
        expect(lunarToSolarSync(2100, 12, 2)).toEqual(lunarToSolar(2100, 12, 2, false));
        expect(lunarToSolarSync(2026, -10, 28)).toBeNull();
        const leapYear = [2025, 2026, 2027, 2028].find((year) => lunarLeapMonth(year) > 0)!;
        const leapMonth = lunarLeapMonth(leapYear);
        expect(lunarToSolarSync(leapYear, -leapMonth, 15)).toEqual(lunarToSolar(leapYear, leapMonth, 15, true));
        expect(lunarToSolarSync(2026, 10, 30)).toEqual(lunarToSolarWithShortMonthFallback(2026, 10, 30, false));
        for (const [year, month] of [[1933, 7], [2026, 10], [2060, 4]] as const) {
            expect(lunarLeapMonth(year)).toBeGreaterThanOrEqual(0);
            expect(solarToLunarParts(new Date(year, month - 1, 15))).toBeTruthy();
        }
    });

    it("formatLunarMonthDay / getSolarTerm 保持既有展示口径", () => {
        expect(formatLunarMonthDay(1, 1)).toBe(`${LUNAR_MONTH_NAMES[0]}月${LUNAR_DAY_NAMES[0]}`);
        expect(formatLunarMonthDay(8, 15, true)).toBe(`闰${LUNAR_MONTH_NAMES[7]}月${LUNAR_DAY_NAMES[14]}`);
        expect(formatLunar(({ year: 2026, month: 8, day: 15, leap: false }))).toBe(formatLunarMonthDay(8, 15));
        expect(formatLunarMonthDay(0, 1)).toBe("");
        expect(getSolarTerm(new Date(2026, 3, 5))).toBe("清明");
    });
});

describe("T-W2-16 IME 共享守卫接入", () => {
    it("isImeComposing 覆盖 isComposing/keyCode/which/Process 键", () => {
        expect(isImeComposing({ isComposing: true })).toBe(true);
        expect(isImeComposing({ keyCode: 229 } as any)).toBe(true);
        expect(isImeComposing({ which: 229 } as any)).toBe(true);
        expect(isImeComposing({ key: "Process" } as any)).toBe(true);
        expect(isImeComposing({ key: "Enter", isComposing: false, keyCode: 13 } as any)).toBe(false);
    });

    it("spotlight-dialog 的输入/卡片 Enter 处理与核心文本点均改用共享守卫", () => {
        const spotlight = read("src/core/spotlight-dialog.ts");
        expect(spotlight).toContain('from "@/libs/core/lv-ime"');
        expect(spotlight).toContain("isImeComposing(e)");
        expect(spotlight).not.toContain("e.isComposing");
        expect(spotlight.match(/if \(isImeComposing\(e\)\) return;/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
        for (const rel of [
            "src/core/batch-dialog.ts",
            "src/core/bind-dialog.ts",
            "src/core/dialog-a11y.ts",
            "src/core/drawer-sections.ts",
            "src/core/guest-pin-dialog.ts",
            "src/core/inline-edit.ts",
            "src/core/reminder-dialogs.ts",
            "src/core/tag-editor.ts",
            "src/panels/quick-capture-form.svelte",
            "src/panels/quick-capture.svelte",
            "src/panels/quick-event-flow.svelte",
            "src/panels/screens/calendar.svelte",
            "src/panels/screens/ledger-toolbar.svelte",
            "src/panels/screens/ledger-record-modal.svelte",
            "src/panels/screens/member-form-editor.svelte",
            "src/panels/screens/overview.svelte",
            "src/panels/screens/study-homework-form.svelte",
            "src/panels/screens/study-score-form.svelte",
            "src/panels/tab-panel.svelte",
            "src/panels/settings.svelte",
        ]) {
            const src = read(rel);
            expect(src, rel).toContain("isImeComposing");
            expect(src, rel).not.toMatch(/[.](?:e|event)\.isComposing|e\.keyCode\s*===?\s*229/);
        }
    });
});

describe("T-W2-13 批量读写接入 mapConcurrent(4)", () => {
    it("findLiveBlocksByEventId 并行核验 DOM（最多 4 并发、结果保持输入顺序）", async () => {
        const rows = Array.from({ length: 8 }, (_, index) => ({ id: `20261229-00000${index}`, content: `row-${index}`, root_id: "doc-1" }));
        let active = 0;
        let peak = 0;
        const transport: any = {
            sql: async () => rows,
            getBlockDOM: async (blockId: string) => {
                active += 1;
                peak = Math.max(peak, active);
                await new Promise((resolve) => setTimeout(resolve, 8));
                active -= 1;
                return { id: blockId, dom: `<div data-node-id="${blockId}">row</div>` };
            },
        };
        const live = await findLiveBlocksByEventId(transport, "evt-wave2");
        expect(live.map((item) => item.id)).toEqual(rows.map((row) => row.id));
        expect(peak).toBeGreaterThan(1);
        expect(peak).toBeLessThanOrEqual(4);
        expect(read("src/core/diary-envelope.ts")).toContain('from "@/libs/core/lv-concurrency"');
        expect(read("src/core/diary-envelope.ts")).toContain("mapConcurrent");
        expect(read("src/core/diary-envelope.ts")).not.toContain('const rowAttrs = (await transport.getBlockAttrs(row.id)) || {};');
    });
});

describe("T-W2-14 非回退硬编码色值收敛", () => {
    it("管家 UI 非回退色值改为语义 token + 原色兜底", () => {
        expect(read("src/core/hub/launchpad-controller.ts")).toContain('color: "var(--lv-data-accent, #10b981)"');
        expect(read("src/core/camera-capture.ts")).toContain("background:var(--lv-media-bg, #000)");
        expect(read("src/panels/entity-migration-wizard.svelte")).toContain("var(--lv-backdrop, rgba(15, 23, 42, 0.48))");
        expect(read("src/panels/screens/anniversary-hub.svelte")).toContain("var(--lv-overlay-scrim, rgba(20, 20, 18, .34))");
        expect(read("src/panels/screens/anniversary-hub.svelte")).toContain("var(--lv-overlay-shadow, rgba(20, 20, 18, .16))");
    });
});
