/**
 * topic#203 复测残存修复（12.65）：移动端主页面成员筛选胶囊位于面板弹窗容器
 * `.lv-home-panel-dialog .b3-dialog__container .lv-home` 内，design-system 的 0,4,0
 * 旧 44px 规则会覆盖 0,3,0 的紧凑规则。本测试锁定 390×844 浅/深主题下：
 * - 胶囊视觉 32px（30–32 区间）且 min-height:32px（面板容器内沿用旧规则 8px 横向 padding）；
 * - ::after 仍保留 44px 透明命中热区，中心/上下/左右探针全部命中；
 * - 行高 44px、gap 8px、左右 padding 2px/14px，防热区重叠与横滑裁剪，页面无横向溢出。
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";

const ROOT = path.resolve(__dirname, "../..");
const CSS = sass.compile(path.join(ROOT, "src/index.scss"), { style: "expanded", quietDeps: true }).css;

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

const browserTest = systemChrome() ? it : it.skip;

function fixture(theme: "light" | "dark"): string {
    return `<!doctype html><html lang="zh-CN" data-theme-mode="${theme}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <style>${CSS}</style>
    <style>html,body{margin:0;height:100%;width:100%}.b3-dialog__container{width:390px;height:844px}</style>
    </head><body>
    <div class="b3-dialog lv-home-dialog lv-home-panel-dialog" data-appearance="${theme}"><div class="b3-dialog__container">
      <div class="lv-home" data-appearance="${theme}" style="width:100%;height:100%;box-sizing:border-box;overflow:auto">
        <div class="lv-screen"><div class="lv-overview">
          <div class="lv-home-top">
            <div><h1>今日管家</h1><p>2026 年 12 月 30 日 · 未来 30 天有 3 项待办</p></div>
            <div class="lv-home-top__right">
              <div class="lv-member-pills" role="group" aria-label="成员">
                <button type="button" class="lv-m-pill on" aria-pressed="true">全部家人</button>
                <button type="button" class="lv-m-pill" aria-pressed="false">我(本人)</button>
                <button type="button" class="lv-m-pill" aria-label="添加" title="成员"><svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor"/></svg></button>
              </div>
            </div>
          </div>
        </div></div>
      </div>
    </div></div>
    </body></html>`;
}

describe("topic#203 残存修复 · 面板弹窗内成员胶囊 32px 视觉 + 44px 热区", () => {
    it("静态：成员胶囊选择器提升为 0,4,0 并写入 32px 视觉 / 44px ::after（不新增 !important 棘轮）", () => {
        expect(CSS).toMatch(/\.lv-home \.lv-overview \.lv-member-pills \.lv-m-pill\s*\{[^}]*height:\s*32px;[^}]*min-height:\s*32px !important;[^}]*min-width:\s*44px;[^}]*padding:\s*0 10px;/);
        expect(CSS).toMatch(/\.lv-home \.lv-overview \.lv-member-pills \.lv-m-pill::after\s*\{[^}]*height:\s*var\(--lv-m-hit, 44px\)/);
        expect(CSS).toMatch(/\.lv-home \.lv-overview \.lv-member-pills\s*\{[^}]*gap:\s*8px;[^}]*height:\s*var\(--lv-m-hit, 44px\);[^}]*padding-left:\s*2px;[^}]*padding-right:\s*14px/);
    });

    browserTest("390×844 浅/深：胶囊 32px 视觉 + 44px 命中、行 44/gap 8/pad 2+14、无溢出", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            const results: Record<string, Awaited<ReturnType<typeof measure>>> = {};
            for (const theme of ["light", "dark"] as const) {
                const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
                const page = await ctx.newPage();
                await page.setContent(fixture(theme), { waitUntil: "load" });
                await page.waitForTimeout(80);
                results[theme] = await measure(page);
                await ctx.close();
            }
            for (const theme of ["light", "dark"] as const) {
                const m = results[theme];
                expect(m.theme).toBe(theme);
                expect(m.overflowX).toBe(false);
                expect(m.pills.length).toBe(3);
                expect(m.row.h).toBe(44);
                expect(m.row.gap).toBe("8px");
                expect(m.row.padL).toBe("2px");
                expect(m.row.padR).toBe("14px");
                expect(m.row.overflowX).toBe("auto");
                expect(m.row.overflowY).toBe("hidden");
                for (const p of m.pills) {
                    expect(p.h, `${theme} pill "${p.text}" 视觉高度`).toBeGreaterThanOrEqual(30);
                    expect(p.h, `${theme} pill "${p.text}" 视觉高度`).toBeLessThanOrEqual(32);
                    expect(p.minH, `${theme} pill "${p.text}" min-height`).toBe("32px");
                    // 面板弹窗旧规则仍带 6px 8px !important（不新增 important 棘轮），胶囊视觉 32px 内居中显示正常
                    expect(p.padL).toBe("8px");
                    expect(p.padR).toBe("8px");
                    expect(p.w).toBeGreaterThanOrEqual(44);
                    expect(p.afterH, `${theme} pill "${p.text}" ::after 高度`).toBeGreaterThanOrEqual(44);
                    expect(p.afterW, `${theme} pill "${p.text}" ::after 宽度`).toBeGreaterThanOrEqual(44);
                    expect(p.hit.every(Boolean), `${theme} pill "${p.text}" 44px 命中探针`).toBe(true);
                }
            }
            expect(results.light.pills[1].bg).not.toBe(results.dark.pills[1].bg);
        } finally { await browser.close(); }
    });
});

async function measure(page: import("playwright").Page) {
    return await page.evaluate(() => {
        const row = document.querySelector(".lv-member-pills") as HTMLElement;
        const pills = Array.from(document.querySelectorAll(".lv-member-pills .lv-m-pill")) as HTMLElement[];
        const rr = row.getBoundingClientRect();
        const rcs = getComputedStyle(row);
        return {
            theme: document.documentElement.getAttribute("data-theme-mode") || "",
            overflowX: document.documentElement.scrollWidth > innerWidth + 1,
            row: {
                h: Math.round(rr.height), gap: rcs.gap, padL: rcs.paddingLeft, padR: rcs.paddingRight,
                overflowX: rcs.overflowX, overflowY: rcs.overflowY,
            },
            pills: pills.map((el) => {
                const r = el.getBoundingClientRect();
                const cs = getComputedStyle(el);
                const a = getComputedStyle(el, "::after");
                const afterOn = a.content !== "none" && a.content !== "normal";
                const afterH = afterOn ? parseFloat(a.height) || 0 : 0;
                const afterW = afterOn ? parseFloat(a.width) || 0 : 0;
                const effH = Math.max(r.height, afterH);
                const effW = Math.max(r.width, afterW);
                const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
                const dx = Math.min(effW, 44) / 2 - 0.5, dy = Math.min(effH, 44) / 2 - 0.5;
                const points: Array<[number, number]> = [[cx, cy], [cx, cy - dy], [cx, cy + dy], [cx - dx, cy], [cx + dx, cy]];
                return {
                    text: (el.textContent || "").trim() || "[+]",
                    w: +r.width.toFixed(1), h: +r.height.toFixed(1),
                    minH: cs.minHeight, padL: cs.paddingLeft, padR: cs.paddingRight,
                    afterH, afterW: +afterW.toFixed(1),
                    bg: cs.backgroundColor,
                    hit: points.map(([x, y]) => { const h = document.elementFromPoint(x, y); return h === el || Boolean(h && el.contains(h)); }),
                };
            }),
        };
    });
}
