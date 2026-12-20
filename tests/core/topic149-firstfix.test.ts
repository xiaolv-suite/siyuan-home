/**
 * topic#149 管家发版前小修回归：
 * 1) 三处英文界面硬编码中文改由词典 key（zh-CN 文案保持不变，en 无中文）；
 * 2) 置顶卡外层改非 button 容器，打开/待办下钻拆为两个独立 button（无嵌套交互；整卡点击面与键盘顺序保留）；
 * 3) 390 移动/粗指针快捷记一笔输入框 min-height 44px，桌面细指针不撑高，不横向溢出。
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("topic#149 管家：英文残留 / 嵌套交互 / 快捷输入 44px", () => {
    it("i18n 三处 key：英文无中文、zh-CN 文案保持原样、源码无硬编码中文", () => {
        const zh = JSON.parse(read("public/i18n/zh-CN.json"));
        const en = JSON.parse(read("public/i18n/en.json"));
        expect(zh["home.pinnedPendingBadge"]).toBe("${n} 待办");
        expect(en["home.pinnedPendingBadge"]).toBe("${n} due");
        expect(zh["act.locateNativeMenu"]).toBe("定位（右键打开原生菜单）");
        expect(en["act.locateNativeMenu"]).toBe("Locate (right-click for native menu)");
        expect(zh["activity.openDocNativeMenu"]).toBe("在文档中打开（右键打开原生文档树菜单）");
        expect(en["activity.openDocNativeMenu"]).toBe("Open as doc (right-click for native doc tree menu)");
        for (const key of ["home.pinnedPendingBadge", "act.locateNativeMenu", "activity.openDocNativeMenu"]) {
            expect(en[key], `${key} 英文不应含中文`).not.toMatch(/[\u3400-\u9fff]/);
        }
        const overview = read("src/panels/screens/overview.svelte");
        const reminder = read("src/panels/screens/reminder-card.svelte");
        const feed = read("src/panels/activity-feed.svelte");
        expect(overview).toContain('t("home.pinnedPendingBadge")');
        expect(overview).not.toContain(">{pending} 待办</span>");
        expect(reminder).toContain('t("act.locateNativeMenu")');
        expect(reminder).not.toContain("右键打开原生菜单");
        expect(feed).toContain('t("activity.openDocNativeMenu")');
        expect(feed).not.toContain("右键打开原生文档树菜单");
    });

    it("置顶卡：非 button 容器 + 两个独立 button，无 role=button 嵌套；打开按钮 ::after 铺满整卡", () => {
        const overview = read("src/panels/screens/overview.svelte");
        expect(overview).not.toMatch(/<button[^>]*class="lv-pinned-card"[^>]*>/);
        expect(overview).not.toContain('role="button"');
        expect(overview).toContain('<div class="lv-pinned-card">');
        expect(overview).toContain('<button type="button" class="lv-pinned-card__open"');
        expect(overview).toContain('class="lv-pill-badge lv-pill-badge--warn lv-pinned-card__drill"');
        expect(overview).toContain('onclick={() => drillReminders(mid)}');
        // DOM 顺序：打开按钮在前（保留原外层 button 的首个 Tab 位），待办下钻在后
        expect(overview.indexOf("lv-pinned-card__open")).toBeLessThan(overview.indexOf("lv-pinned-card__drill"));
        const css = read("src/styles/design-system.scss");
        expect(css).toContain(".lv-pinned-card__open");
        expect(css).toMatch(/&::after\s*\{\s*content:\s*"";\s*position:\s*absolute;\s*inset:\s*0;/);
        expect(css).toMatch(/\.lv-pinned-card__drill\s*\{[^}]*position:\s*relative;[^}]*z-index:\s*1;/);
        expect(css).not.toContain('.lv-pill-badge[role="button"]');
        expect(css).toContain(".lv-home .lv-overview .lv-pinned-card__top .lv-pill-badge.lv-pinned-card__drill { min-height: 44px; min-width: 44px; padding: 0 10px; }");
        expect(css).toContain(".lv-home .lv-overview .lv-quick-add-unified .lv-st-input { min-height: 44px; box-sizing: border-box; }");
    });
});

function compileCss(): string {
    return sass.compile(path.join(ROOT, "src/index.scss"), {
        style: "expanded",
        quietDeps: true,
    }).css;
}

function fixture(appearance: "light" | "dark"): string {
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>html,body{margin:0;height:100%}body{padding:0;background:#f6f7fb}</style>
</head>
<body>
<div class="lv-home" data-appearance="${appearance}" style="width:100%;height:100%;box-sizing:border-box;overflow:auto">
  <div class="lv-overview" style="padding:16px;box-sizing:border-box;width:100%">
    <div class="lv-quick-add-unified lv-rail-block" id="quick">
      <div class="lv-quick-form">
        <div class="lv-quick-inline-row">
          <input type="text" class="lv-st-input lv-memo-input" aria-label="quick title" placeholder="例如：午餐外卖 / 买菜" />
          <input type="number" class="lv-st-input lv-quick-amt-input" aria-label="quick amount" placeholder="¥ 金额" />
        </div>
        <button type="button" class="lv-btn primary">记到采购</button>
      </div>
    </div>
    <div class="lv-home-pinned-sec" id="pinned-sec">
      <div class="lv-pinned-grid">
        <div class="lv-pinned-card" id="pinned-pending">
          <button type="button" class="lv-pinned-card__open" id="pin-open">
            <b>证件</b><small>点击查看明细</small>
          </button>
          <div class="lv-pinned-card__top">
            <span class="lv-pinned-ic" aria-hidden="true">I</span>
            <button type="button" class="lv-pill-badge lv-pill-badge--warn lv-pinned-card__drill" id="pin-drill" title="点击查看该模块的待办提醒">2 待办</button>
          </div>
        </div>
        <div class="lv-pinned-card" id="pinned-count">
          <button type="button" class="lv-pinned-card__open" id="pin-open2">
            <b>车辆</b><small>点击查看明细</small>
          </button>
          <div class="lv-pinned-card__top">
            <span class="lv-pinned-ic" aria-hidden="true">I</span>
            <span class="lv-caption" id="pin-count">3 条记录</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<script>
  window.__hits = { open: 0, drill: 0 };
  document.getElementById("pin-open").addEventListener("click", () => { window.__hits.open += 1; });
  document.getElementById("pin-open2").addEventListener("click", () => { window.__hits.open += 1; });
  document.getElementById("pin-drill").addEventListener("click", () => { window.__hits.drill += 1; });
</script>
</body></html>`;
}

async function tabTo(page: import("playwright").Page, id: string, max = 12) {
    for (let i = 0; i < max; i++) {
        await page.keyboard.press("Tab");
        if (await page.evaluate(() => document.activeElement?.id) === id) return true;
    }
    return false;
}

async function centerOf(page: import("playwright").Page, selector: string) {
    return page.evaluate((sel) => {
        const el = document.querySelector(sel);
        if (!el) throw new Error(`missing ${sel}`);
        const r = el.getBoundingClientRect();
        return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    }, selector);
}

describe("topic#149 管家真实计算（Playwright 默认 headless shell）", () => {
    const css = compileCss();

    it("390×844 移动：快捷输入 ≥44px 且不溢出；置顶卡整卡可点、下钻独立、无嵌套按钮", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            for (const appearance of ["light", "dark"] as const) {
                const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
                const page = await context.newPage();
                await page.setContent(fixture(appearance).replace("</head>", `<style>${css}</style></head>`), { waitUntil: "load" });
                await page.waitForTimeout(80);

                const base = await page.evaluate(() => {
                    const rect = (sel: string) => {
                        const el = document.querySelector(sel);
                        if (!el) throw new Error(`missing ${sel}`);
                        const r = el.getBoundingClientRect();
                        return { w: r.width, h: r.height, left: r.left, right: r.right, top: r.top, bottom: r.bottom };
                    };
                    const row = document.querySelector(".lv-quick-inline-row") as HTMLElement;
                    const quick = document.querySelector("#quick") as HTMLElement;
                    return {
                        memo: rect(".lv-memo-input"),
                        amount: rect(".lv-quick-amt-input"),
                        row: { ...rect(".lv-quick-inline-row"), scrollOverflow: row.scrollWidth > row.clientWidth + 1 },
                        quick: { ...rect("#quick"), scrollOverflow: quick.scrollWidth > quick.clientWidth + 1 },
                        drillMinHeight: getComputedStyle(document.querySelector("#pin-drill") as HTMLElement).minHeight,
                        nestedButtons: document.querySelectorAll(".lv-pinned-card button button").length,
                        docOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
                    };
                });
                expect(base.memo.h, `${appearance}: memo 输入高度`).toBeGreaterThanOrEqual(44);
                expect(base.amount.h, `${appearance}: 金额输入高度`).toBeGreaterThanOrEqual(44);
                expect(base.memo.w).toBeGreaterThan(120);
                expect(base.memo.right).toBeLessThanOrEqual(base.amount.left + 0.5);
                expect(base.amount.right).toBeLessThanOrEqual(base.row.right + 0.5);
                expect(base.row.scrollOverflow, `${appearance}: 快捷输入行不应横向溢出`).toBe(false);
                expect(base.quick.scrollOverflow, `${appearance}: 快捷卡不应横向溢出`).toBe(false);
                expect(base.drillMinHeight).toBe("44px");
                expect(base.nestedButtons).toBe(0);
                expect(base.docOverflow, `${appearance}: 页面不应横向溢出`).toBe(false);

                // 键盘顺序：Tab 到达打开整卡 → 下一 Tab 即待办下钻；Enter 只触发下钻
                expect(await tabTo(page, "pin-open")).toBe(true);
                await page.keyboard.press("Tab");
                expect(await page.evaluate(() => document.activeElement?.id)).toBe("pin-drill");
                await page.keyboard.press("Enter");
                expect(await page.evaluate(() => (window as any).__hits)).toEqual({ open: 0, drill: 1 });

                // 点击顶部图标中心：整卡打开；点击待办胶囊：只下钻
                const icon = await centerOf(page, "#pinned-pending .lv-pinned-ic");
                await page.mouse.click(icon.x, icon.y);
                expect(await page.evaluate(() => (window as any).__hits)).toEqual({ open: 1, drill: 1 });
                const drill = await centerOf(page, "#pin-drill");
                await page.mouse.click(drill.x, drill.y);
                expect(await page.evaluate(() => (window as any).__hits)).toEqual({ open: 1, drill: 2 });

                // 点击第二张卡右上角计数（非按钮装饰区）：仍由整卡打开按钮接管
                const cap = await centerOf(page, "#pin-count");
                await page.mouse.click(cap.x, cap.y);
                expect(await page.evaluate(() => (window as any).__hits)).toEqual({ open: 2, drill: 2 });
                await context.close();
            }
        } finally {
            await browser.close();
        }
    });

    it("1440×900 桌面细指针：快捷输入保持紧凑、待办胶囊 24px 基线，整卡点击/键盘顺序不变", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
            const page = await context.newPage();
            await page.setContent(fixture("light").replace("</head>", `<style>${css}</style></head>`), { waitUntil: "load" });
            await page.waitForTimeout(80);
            const desk = await page.evaluate(() => {
                const input = document.querySelector(".lv-memo-input") as HTMLElement;
                const drill = document.querySelector("#pin-drill") as HTMLElement;
                const open = document.querySelector("#pin-open") as HTMLElement;
                return {
                    inputH: input.getBoundingClientRect().height,
                    inputMinH: getComputedStyle(input).minHeight,
                    drillH: drill.getBoundingClientRect().height,
                    drillMinH: getComputedStyle(drill).minHeight,
                    drillFs: getComputedStyle(drill).fontSize,
                    openPositioned: getComputedStyle(open, "::after").position,
                    openContent: getComputedStyle(open, "::after").content,
                    afterInset: [getComputedStyle(open, "::after").top, getComputedStyle(open, "::after").right, getComputedStyle(open, "::after").bottom, getComputedStyle(open, "::after").left],
                    nestedButtons: document.querySelectorAll(".lv-pinned-card button button").length,
                    docOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
                };
            });
            expect(desk.inputMinH).not.toBe("44px");
            expect(desk.inputH).toBeGreaterThan(30);
            expect(desk.inputH).toBeLessThan(44);
            expect(desk.drillH).toBeGreaterThanOrEqual(24 - 0.5);
            expect(desk.drillH).toBeLessThan(44);
            expect(desk.drillMinH).toBe("24px");
            expect(desk.drillFs).toBe("12px");
            expect(desk.openPositioned).toBe("absolute");
            expect(desk.openContent).not.toBe("none");
            expect(desk.openContent).not.toBe("normal");
            expect(desk.nestedButtons).toBe(0);
            expect(desk.docOverflow).toBe(false);

            expect(await tabTo(page, "pin-open")).toBe(true);
            await page.keyboard.press("Tab");
            expect(await page.evaluate(() => document.activeElement?.id)).toBe("pin-drill");
            const icon = await centerOf(page, "#pinned-pending .lv-pinned-ic");
            await page.mouse.click(icon.x, icon.y);
            const drill = await centerOf(page, "#pin-drill");
            await page.mouse.click(drill.x, drill.y);
            expect(await page.evaluate(() => (window as any).__hits)).toEqual({ open: 1, drill: 1 });
            await context.close();
        } finally {
            await browser.close();
        }
    });
});
