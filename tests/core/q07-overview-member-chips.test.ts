/**
 * 管家-07 · 桌面总览成员 chips 单行 + 实用工具不另起第三行契约。
 *
 * 1) 静态：@container lv-home (min-width: 761px) 下桌面总览右区 nowrap、成员 chips 横向滚动且不换行，
 *    实用工具 flex:0 0 auto 固定同行；≤760 移动单行规则保留。
 * 2) 真实 Chrome 1440×900：3 / 8 / 15 名成员时 chips 同行（含「+」按钮）、实用工具与 chips 同一行、
 *    头部单行高度；15 人时成员区可横向滚动并最终能滚到「+」按钮，无 display:none；
 *    390×844 粗指针移动端回归：仍单行、44px 热区、可横滑。
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";

const ROOT = path.resolve(__dirname, "../..");
const SCSS_PATH = path.join(ROOT, "src/styles/design-system.scss");
const SCSS = fs.readFileSync(SCSS_PATH, "utf8");

function systemChrome(): string {
    return [
        process.env.CHROME_PATH,
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
        process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, "Google", "Chrome", "Application", "chrome.exe") : "",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/usr/bin/google-chrome",
        "/usr/bin/google-chrome-stable",
    ].filter(Boolean).find((candidate) => fs.existsSync(candidate as string)) as string;
}

function compileCss(): string {
    return sass.compile(path.join(ROOT, "src/index.scss"), { style: "expanded", quietDeps: true }).css;
}

const CSS = compileCss();

describe("管家-07 静态：桌面总览成员 chips 单行与移动规则保留", () => {
    it("桌面容器查询 (min-width: 761px) 锁定单行/横滑/工具按钮固定", () => {
        const start = SCSS.indexOf("@container lv-home (min-width: 761px)");
        expect(start).toBeGreaterThan(-1);
        const end = SCSS.indexOf("@mixin overview-mobile-layout", start);
        expect(end).toBeGreaterThan(start);
        const block = SCSS.slice(start, end);
        expect(block).toMatch(/\.lv-home-top__right\s*\{[^}]*flex-wrap:\s*nowrap;/);
        expect(block).toMatch(/\.lv-home-top__right\s*\{[^}]*min-width:\s*0;/);
        expect(block).toMatch(/\.lv-member-pills\s*\{[^}]*flex-wrap:\s*nowrap;[^}]*overflow-x:\s*auto;/s);
        expect(block).toMatch(/\.lv-member-pills\s*\.lv-m-pill\s*\{[^}]*flex:\s*0 0 auto;[^}]*white-space:\s*nowrap;/s);
        expect(block).toMatch(/\.lv-tools-popover\s*\{[^}]*flex:\s*0 0 auto;/);
        expect(block).not.toMatch(/\.lv-m-pill[^{]*\{[^}]*display:\s*none/);
    });

    it("≤760 移动单行规则与触控 44px 仍保留", () => {
        expect(SCSS).toMatch(/@container lv-home \(max-width: 760px\)\s*\{\s*@include overview-mobile-layout;\s*@include overview-touch-targets-44;/);
        expect(SCSS).toMatch(/@media \(max-width: 760px\), \(pointer: coarse\)\s*\{\s*@include overview-mobile-layout;\s*@include overview-touch-targets-44;/);
        const mixin = SCSS.slice(SCSS.indexOf("@mixin overview-mobile-layout"), SCSS.indexOf("@mixin overview-touch-targets-44"));
        expect(mixin).toMatch(/\.lv-home-top__right\s*\{[^}]*flex-wrap:\s*nowrap;[^}]*width:\s*100%;/s);
        expect(mixin).toMatch(/\.lv-member-pills\s*\{[^}]*flex-wrap:\s*nowrap;[^}]*overflow-x:\s*auto;/s);
        expect(SCSS).toMatch(/@mixin overview-touch-targets-44\s*\{[\s\S]*?\.lv-m-pill,[\s\S]*?min-height:\s*44px !important; min-width:\s*44px;/);
        // 编译后可复跑：桌面容器查询与移动 mixin 都在产物中
        expect(CSS).toContain("@container lv-home (min-width: 761px)");
        expect(CSS).toContain("@container lv-home (max-width: 760px)");
    });
});

const PILL_NAMES = ["爸爸", "妈妈", "小明", "外婆", "外公", "奶奶", "爷爷", "妹妹", "弟弟", "舅舅", "姑姑", "表哥", "表姐", "叔叔", "阿姨"];

function fixture(memberCount: number): string {
    const names = ["全部", ...PILL_NAMES.slice(0, memberCount)];
    const pills = names.map((name, i) => `<button type="button" class="lv-m-pill${i === 0 ? " on" : ""}" aria-pressed="${i === 0}">${name}</button>`).join("")
        + `<button type="button" class="lv-m-pill" aria-label="添加" title="成员"><svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor"/></svg></button>`;
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${CSS}</style>
    <style>html,body{margin:0;height:100%}body{background:#f7f3eb}</style></head>
    <body><div class="lv-home" data-appearance="light" style="width:100%;height:100%;box-sizing:border-box;overflow:auto">
      <div class="lv-screen"><div class="lv-overview">
        <div class="lv-home-top">
          <div><h1>今日管家</h1><p>2026 年 12 月 19 日 · 未来 30 天有 3 项待办</p></div>
          <div class="lv-home-top__right">
            <div class="lv-member-pills" role="group" aria-label="成员">${pills}</div>
            <div class="lv-tools-popover">
              <button type="button" class="lv-btn ghost sm lv-hero-tools-toggle" aria-haspopup="menu" aria-expanded="false"><svg width="13" height="13" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor"/></svg><span>实用工具</span><svg width="11" height="11" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor"/></svg></button>
            </div>
          </div>
        </div>
      </div></div>
    </div></body></html>`;
}

function readLayout() {
    const rect = (el: Element) => {
        const r = el.getBoundingClientRect();
        return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), right: Math.round(r.right), bottom: Math.round(r.bottom) };
    };
    const pills = Array.from(document.querySelectorAll(".lv-member-pills .lv-m-pill"));
    const add = pills[pills.length - 1];
    const list = document.querySelector(".lv-member-pills") as HTMLElement;
    const tools = document.querySelector(".lv-tools-popover .lv-hero-tools-toggle") as HTMLElement;
    const top = document.querySelector(".lv-home-top") as HTMLElement;
    const centerY = (el: Element) => {
        const r = el.getBoundingClientRect();
        return r.top + r.height / 2;
    };
    const pillCenters = pills.map(centerY);
    const listRect = rect(list);
    const addRect = rect(add);
        const firstPill = pills[0];
        const firstAfter = getComputedStyle(firstPill, "::after");
        const firstHasAfter = firstAfter.content && firstAfter.content !== "none" && firstAfter.content !== "normal";
        return {
        rowCount: new Set(pillCenters.map((n) => Math.round(n))).size,
        pillSpreadY: Math.max(...pillCenters) - Math.min(...pillCenters),
        firstCenterY: centerY(pills[0]),
        addCenterY: centerY(add),
        toolsCenterY: centerY(tools),
        addRect, toolsRect: rect(tools), listRect, topRect: rect(top),
        addInsideVisible: addRect.x >= listRect.x - 1 && addRect.right <= listRect.right + 1,
        listScroll: list.scrollWidth - list.clientWidth,
        listScrollWidth: list.scrollWidth,
        toolsRightInTop: rect(tools).right <= rect(top).right + 1,
        topOverflow: top.scrollWidth - top.clientWidth,
        docOverflow: document.documentElement.scrollWidth - window.innerWidth,
        pillHeight: firstPill.getBoundingClientRect().height,
        pillHitHeight: Math.max(firstPill.getBoundingClientRect().height, firstHasAfter ? parseFloat(firstAfter.height) || 0 : 0),
        hiddenPills: pills.filter((p) => getComputedStyle(p).display === "none" || p.getBoundingClientRect().width === 0).length,
        pillCount: pills.length,
    };
}

const browserTest = systemChrome() ? it : it.skip;

describe("管家-07 真实 Chrome：1440 桌面 / 390 移动", () => {
    browserTest("1440×900 成员 3 / 8 / 15：chips 单行、「+」非孤行、实用工具同行、头部单行高度", { timeout: 90_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false });
            const page = await context.newPage();
            for (const count of [3, 8, 15]) {
                await page.setContent(fixture(count), { waitUntil: "load" });
                await page.waitForTimeout(100);
                const m = await page.evaluate(readLayout);
                expect(m.pillCount, `${count} 名成员 pill 数`).toBe(count + 2); // 全部 + N + 添加
                expect(m.hiddenPills, "不得用 display:none 藏芯片").toBe(0);
                expect(m.rowCount, `${count} 名成员 chips 应单行，中心 y=${JSON.stringify(m)}`).toBe(1);
                expect(m.pillSpreadY).toBeLessThanOrEqual(3);
                expect(Math.abs(m.addCenterY - m.firstCenterY), "「+」不能成孤行").toBeLessThanOrEqual(2);
                expect(Math.abs(m.toolsCenterY - m.firstCenterY), "实用工具应与 chips 同行，不另起第三行").toBeLessThanOrEqual(2);
                expect(m.topRect.h, `${count} 名成员头部应保持单行高度（原 15 人时 93px 两行）`).toBeLessThanOrEqual(60);
                expect(m.toolsRightInTop).toBe(true);
                expect(m.topOverflow).toBe(0);
                expect(m.docOverflow).toBe(0);
                if (count === 15) {
                    expect(m.listScroll, "15 名成员需横向滚动兜底").toBeGreaterThan(0);
                    // 横向滚到底后「+」按钮可完整露出（不被删掉/藏掉）
                    await page.evaluate(() => {
                        const list = document.querySelector(".lv-member-pills") as HTMLElement;
                        list.scrollLeft = list.scrollWidth;
                    });
                    await page.waitForTimeout(60);
                    const end = await page.evaluate(readLayout);
                    expect(end.addInsideVisible, "滚到底后「+」应可见可达").toBe(true);
                } else {
                    expect(m.addInsideVisible, `${count} 名成员时「+」应在首屏可见`).toBe(true);
                }
            }
        } finally {
            await browser.close();
        }
    });

    browserTest("390×844 移动粗指针回归：chips 仍单行横滑、44px 热区、工具同行、无横向溢出", { timeout: 90_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            const context = await browser.newContext({
                viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3,
            });
            const page = await context.newPage();
            for (const count of [3, 15]) {
                await page.setContent(fixture(count), { waitUntil: "load" });
                await page.waitForTimeout(100);
                const m = await page.evaluate(readLayout);
                expect(m.rowCount).toBe(1);
                expect(m.pillSpreadY).toBeLessThanOrEqual(3);
                // topic#203 · 孙堃 msg#23143 / 12.65 残存修复：移动端成员胶囊视觉收到 32px，::after 保留 ≥44px 热区
                expect(m.pillHeight).toBe(32);
                expect(m.pillHitHeight).toBeGreaterThanOrEqual(44);
                expect(Math.abs(m.toolsCenterY - m.firstCenterY)).toBeLessThanOrEqual(2);
                expect(m.toolsRightInTop).toBe(true);
                expect(m.topOverflow).toBe(0);
                expect(m.docOverflow).toBe(0);
                expect(m.hiddenPills).toBe(0);
                if (count === 15) {
                    expect(m.listScroll).toBeGreaterThan(0);
                    await page.evaluate(() => {
                        const list = document.querySelector(".lv-member-pills") as HTMLElement;
                        list.scrollLeft = list.scrollWidth;
                    });
                    await page.waitForTimeout(60);
                    const end = await page.evaluate(readLayout);
                    expect(end.addInsideVisible).toBe(true);
                }
            }
        } finally {
            await browser.close();
        }
    });
});
