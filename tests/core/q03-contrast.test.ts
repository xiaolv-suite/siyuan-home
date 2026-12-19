/**
 * Q-03 跨插件泄漏回归（小驴管家）：不再全局覆盖共享罗盘 / 快速记录 / 移动启动台浮层。
 *
 * 背景：12.29 曾把共享罗盘对比度修复写进管家 `lv-kit-contrast.scss`，以 `!important`
 * 全局命中 `.lv-desktop-launchpad-popover` / `#lv-launchpad-sheet-mask` / `.lv-qw-mask`，
 * 导致加载管家后所有插件的罗盘与快速记录外观被改写。kit 浮层归 lv-kit 源统一维护，
 * 管家自身样式不得再命中这些全局根。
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
// 共享 kit 浮层根与其中被 Q-03 覆盖的控件；管家自有 .lv-sheet-*（均限定在 .lv-home 内）不算泄漏。
const LEAK_RE = /lv-desktop-launchpad-popover|lv-launchpad-sheet-mask|\.lv-qw-mask|\.lv-pop-|lv-sheet-join-qq-btn|lv-inbox-clear-btn|lv-mobile-inbox-clear|lv-mob-more-btn|lv-mob-edit-btn/;

describe("Q-03 管家样式不泄漏共享罗盘 / 快速记录 / 移动启动台", () => {
    it("编译后的管家 CSS 不再命中任何共享 kit 浮层根或子选择器", () => {
        const leaked = selectors.filter((selector) => LEAK_RE.test(selector));
        expect(leaked, `管家样式仍全局命中共享 kit 浮层：\n${leaked.join("\n")}`).toEqual([]);
    });

    it("源码移除 lv-kit-contrast/touch 覆盖文件，index.scss 不再引入", () => {
        const indexScss = fs.readFileSync(path.join(ROOT, "src/index.scss"), "utf8");
        expect(indexScss).not.toMatch(/lv-kit-contrast|lv-kit-touch/);
        expect(fs.existsSync(path.join(ROOT, "src/styles/lv-kit-contrast.scss"))).toBe(false);
        expect(fs.existsSync(path.join(ROOT, "src/styles/lv-kit-touch.scss"))).toBe(false);
    });
});

const KIT_CSS = `
.lv-desktop-launchpad-popover,.lv-qw-mask,#lv-launchpad-sheet-mask{--lv-lp-panel-bg:#f8fafc;--lv-lp-card-bg:#ffffff;--lv-lp-border:rgba(15,23,42,.09);--lv-lp-text:#0f172a;--lv-lp-accent:#0ea5e9;--lv-lp-accent-soft:rgba(14,165,233,.1);--b3-theme-error:#ef4444}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-desktop-launchpad-popover,
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-qw-mask,
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) #lv-launchpad-sheet-mask{--lv-lp-panel-bg:rgba(30,36,49,.82);--lv-lp-card-bg:rgba(33,39,53,.92);--lv-lp-border:rgba(255,255,255,.1);--lv-lp-text:#f8fafc;--lv-lp-accent:#38bdf8;--lv-lp-accent-soft:rgba(56,189,248,.2);--b3-theme-error:#f87171}
.lv-pop-sub-btn.lv-pop-join-qq-btn{background:#0ea5e9!important;color:#ffffff!important;border:none}
.lv-qw-btn.lv-qw-btn-primary{background:#0ea5e9!important;color:#ffffff!important;border-color:#0ea5e9!important}
.lv-inbox-clear-btn,.lv-mobile-inbox-clear{color:#ef4444!important}
`;

function fixture(dark: boolean): string {
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${KIT_CSS}</style><style>${css}</style>
<style>
body{margin:0;font:13px/1.4 sans-serif;background:#ffffff}
body.body--dark{background:#1e2433}
#lv-launchpad-sheet-mask,.lv-qw-mask,.lv-desktop-launchpad-popover{position:relative;display:block;width:420px;padding:12px;background:var(--lv-lp-card-bg)}
</style></head>
<body class="${dark ? "body--dark" : "light"}">
  <div class="lv-desktop-launchpad-popover">
    <button type="button" class="lv-pop-sub-btn lv-pop-join-qq-btn">一键加群</button>
    <button type="button" class="lv-pop-sub-btn lv-inbox-clear-btn">全部清空</button>
  </div>
  <div id="lv-launchpad-sheet-mask">
    <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-clear">全部清空</button>
  </div>
  <div class="lv-qw-mask">
    <button type="button" class="lv-qw-btn lv-qw-btn-primary">保存并关闭</button>
  </div>
</body></html>`;
}

describe("Q-03 隔离 fixture：加载管家 CSS 后 kit 原始样式保持不变", () => {
    it("light / dark 下共享罗盘主按钮、清空按钮颜色不被管家覆盖", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            for (const dark of [false, true]) {
                const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
                await page.setContent(fixture(dark), { waitUntil: "load" });
                const measured = await page.evaluate(() => {
                    const pick = (selector: string) => {
                        const el = document.querySelector(selector) as HTMLElement | null;
                        if (!el) throw new Error(`fixture 缺少 ${selector}`);
                        const cs = getComputedStyle(el);
                        return { color: cs.color, background: cs.backgroundColor };
                    };
                    return {
                        join: pick(".lv-pop-join-qq-btn"),
                        primary: pick(".lv-qw-btn-primary"),
                        clearDesktop: pick(".lv-inbox-clear-btn"),
                        clearMobile: pick(".lv-mobile-inbox-clear"),
                    };
                });
                const expectedAccent = "rgb(14, 165, 233)";
                const expectedDanger = "rgb(239, 68, 68)";
                expect(measured.join.background, `dark=${dark} kit join 按钮背景应保持 kit 值`).toBe(expectedAccent);
                expect(measured.primary.background, `dark=${dark} kit quick-workspace 主按钮应保持 kit 值`).toBe(expectedAccent);
                expect(measured.clearDesktop.color, `dark=${dark} 桌面清空按钮应保持 kit 值`).toBe(expectedDanger);
                expect(measured.clearMobile.color, `dark=${dark} 移动清空按钮应保持 kit 值`).toBe(expectedDanger);
                await page.close();
            }
        } finally {
            await browser.close();
        }
    });
});
