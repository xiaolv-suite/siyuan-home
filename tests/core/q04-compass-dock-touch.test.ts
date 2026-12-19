/**
 * Q-04 跨插件泄漏回归（小驴管家）：罗盘移动端停靠工具条不再由管家样式全局改写。
 *
 * 背景：12.29 曾用 `lv-kit-touch.scss` 在 `@media (pointer: coarse)` 内全局命中
 * `#lv-launchpad-sheet-mask .lv-dock-tool-btn.lv-mob-more-btn/edit-btn`，把共享罗盘按钮在
 * 所有插件下强制撑到 44px。kit 浮层触控由 lv-kit 源维护，管家不再覆盖。
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";

const ROOT = path.resolve(__dirname, "../..");

function compileCss(): string {
    return sass.compile(path.join(ROOT, "src/index.scss"), {
        style: "expanded",
        quietDeps: true,
    }).css;
}

function selectorsOf(css: string): string[] {
    return [...css.matchAll(/([^{}]+)\{/g)]
        .map((match) => match[1].trim().replace(/\s+/g, " "))
        .filter((selector) => selector && !selector.startsWith("@"));
}

const css = compileCss();
const selectors = selectorsOf(css);
const LEAK_RE = /lv-launchpad-sheet-mask|\.lv-dock-tool-btn|lv-mob-more-btn|lv-mob-edit-btn/;

describe("Q-04 管家样式不泄漏罗盘移动端停靠工具条触控规则", () => {
    it("编译后的管家 CSS 不再包含针对共享罗盘停靠工具条的规则", () => {
        const leaked = selectors.filter((selector) => LEAK_RE.test(selector));
        expect(leaked, `管家样式仍命中共享罗盘工具按钮：\n${leaked.join("\n")}`).toEqual([]);
    });

    it("源码移除 lv-kit-touch.scss 且 index.scss 不再引入", () => {
        const indexScss = fs.readFileSync(path.join(ROOT, "src/index.scss"), "utf8");
        expect(indexScss).not.toMatch(/lv-kit-touch|lv-kit-contrast/);
        expect(fs.existsSync(path.join(ROOT, "src/styles/lv-kit-touch.scss"))).toBe(false);
    });
});

function fixture(): string {
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body{margin:0;font:13px/1.4 sans-serif;background:#1e2433}
button{height:40px;min-height:40px;padding:6px 12px;font-size:12px;border:1px solid #475569;border-radius:8px;background:#2a3142;color:#f8fafc;box-sizing:border-box}
</style>
<style>${css}</style></head>
<body class="body--dark">
  <div id="lv-launchpad-sheet-mask">
    <div class="lv-sheet">
      <div class="lv-sheet-dock-top">
        <div class="lv-dock-tools">
          <button type="button" class="lv-dock-tool-btn lv-mob-more-btn active">更多 7 ▾</button>
          <button type="button" class="lv-dock-tool-btn lv-mob-edit-btn">✏️ 整理</button>
        </div>
      </div>
    </div>
  </div>
</body></html>`;
}

describe("Q-04 隔离 fixture：加载管家 CSS 后共享罗盘按钮保持 kit 基线的 40px", () => {
    it("390×844 粗指针与 1440×900 细指针下高度均为 40px（不再被管家强制 44px）", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            const mobileCtx = await browser.newContext({
                viewport: { width: 390, height: 844 },
                isMobile: true,
                hasTouch: true,
                deviceScaleFactor: 3,
                userAgent: "Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36",
            });
            const mobilePage = await mobileCtx.newPage();
            await mobilePage.setContent(fixture(), { waitUntil: "load" });
            const mobile = await mobilePage.evaluate(() => {
                const pick = (selector: string) => {
                    const el = document.querySelector(selector) as HTMLElement | null;
                    if (!el) throw new Error(`fixture 缺少 ${selector}`);
                    const rect = el.getBoundingClientRect();
                    return {
                        height: Math.round(rect.height * 100) / 100,
                        minHeight: getComputedStyle(el).minHeight,
                    };
                };
                return {
                    coarse: matchMedia("(pointer: coarse)").matches,
                    more: pick(".lv-mob-more-btn"),
                    edit: pick(".lv-mob-edit-btn"),
                };
            });
            expect(mobile.coarse).toBe(true);
            expect(mobile.more.height).toBe(40);
            expect(mobile.edit.height).toBe(40);
            expect(mobile.more.minHeight).toBe("40px");
            expect(mobile.edit.minHeight).toBe("40px");
            await mobileCtx.close();

            const desktopCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
            const desktopPage = await desktopCtx.newPage();
            await desktopPage.setContent(fixture(), { waitUntil: "load" });
            const desktop = await desktopPage.evaluate(() => {
                const el = document.querySelector(".lv-mob-more-btn") as HTMLElement;
                return { height: Math.round(el.getBoundingClientRect().height * 100) / 100, minHeight: getComputedStyle(el).minHeight };
            });
            expect(desktop.height).toBe(40);
            expect(desktop.minHeight).toBe("40px");
            await desktopCtx.close();
        } finally {
            await browser.close();
        }
    });
});
