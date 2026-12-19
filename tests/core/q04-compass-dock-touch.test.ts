/**
 * 罗盘移动端停靠工具条粗指针 44px 触控热区回归（小驴管家）。
 *
 * 1) 静态：编译 src/index.scss，断言 `@media (pointer: coarse)` 内存在
 *    `.lv-mob-more-btn` / `.lv-mob-edit-btn` 的 44px + 居中规则，粗指针块之外没有任何
 *    针对这两个按钮的规则（桌面细指针保持现状高度）。
 * 2) 真实 Chrome：390×844 粗指针下两按钮 rect.height=44；1440×900 细指针下保持 40 不变。
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";

const ROOT = path.resolve(__dirname, "../..");

interface CssRule {
    selector: string;
    context: string[];
    body: string;
}

function compileCss(): string {
    return sass.compile(path.join(ROOT, "src/index.scss"), {
        style: "expanded",
        quietDeps: true,
    }).css;
}

function collectRules(css: string): CssRule[] {
    const rules: CssRule[] = [];
    const len = css.length;
    const parseBlock = (start: number, ctx: string[]): number => {
        let idx = start;
        while (idx < len) {
            while (idx < len && /\s/.test(css[idx])) idx++;
            if (idx >= len) return idx;
            if (css[idx] === "}") return idx + 1;
            let j = idx;
            let inStr: string | null = null;
            while (j < len && css[j] !== "{" && css[j] !== ";" && css[j] !== "}") {
                if (inStr) {
                    if (css[j] === inStr && css[j - 1] !== "\\") inStr = null;
                } else if (css[j] === '"' || css[j] === "'") {
                    inStr = css[j];
                }
                j++;
            }
            if (j >= len) return len;
            const head = css.slice(idx, j).trim();
            if (css[j] === ";") {
                idx = j + 1;
                continue;
            }
            if (css[j] === "}") return j + 1;
            if (head.startsWith("@")) {
                const nested = /^@(media|container|supports)/.test(head) ? [...ctx, head] : ctx;
                idx = parseBlock(j + 1, nested);
                continue;
            }
            let k = j + 1;
            let depth = 1;
            while (k < len && depth > 0) {
                if (css[k] === "{") depth++;
                else if (css[k] === "}") depth--;
                k++;
            }
            rules.push({ selector: head.replace(/\s+/g, " "), context: ctx, body: css.slice(j + 1, k - 1) });
            idx = k;
        }
        return idx;
    };
    parseBlock(0, []);
    return rules;
}

const css = compileCss();
const rules = collectRules(css);
const isCoarseCtx = (context: string[]) => context.some((entry) => /pointer\s*:\s*coarse/.test(entry));
const isCoarseRule = (rule: CssRule) => isCoarseCtx(rule.context)
    && /lv-mob-more-btn|lv-mob-edit-btn/.test(rule.selector);

describe("罗盘停靠工具条触控热区 · 静态规则", () => {
    it("粗指针块内存在两按钮的 min-height:44px + 垂直/水平居中 + 内边距规则", () => {
        const matched = rules.filter(isCoarseRule);
        expect(matched.length).toBeGreaterThan(0);
        const selectorText = matched.map((r) => r.selector).join(",");
        expect(selectorText).toContain(".lv-dock-tool-btn.lv-mob-more-btn");
        expect(selectorText).toContain(".lv-dock-tool-btn.lv-mob-edit-btn");
        const body = matched.map((r) => r.body).join("\n");
        expect(body).toMatch(/min-height\s*:\s*44px\s*!important/);
        expect(body).toMatch(/display\s*:\s*inline-flex\s*!important/);
        expect(body).toMatch(/align-items\s*:\s*center\s*!important/);
        expect(body).toMatch(/justify-content\s*:\s*center\s*!important/);
        expect(body).toMatch(/padding\s*:\s*6px 10px\s*!important/);
        expect(body).toMatch(/box-sizing\s*:\s*border-box\s*!important/);
    });

    it("粗指针块之外没有针对这两个按钮的规则，桌面细指针不被撑高", () => {
        const outside = rules.filter((rule) => !isCoarseCtx(rule.context)
            && /lv-mob-more-btn|lv-mob-edit-btn/.test(rule.selector));
        expect(outside).toEqual([]);
    });
});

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

function fixture(): string {
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>
body{margin:0;font:13px/1.4 sans-serif;background:#1e2433}
button{min-height:40px;padding:6px 12px;font-size:12px;border:1px solid #475569;border-radius:8px;background:#2a3142;color:#f8fafc}
${css}
</style></head>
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

const browserTest = systemChrome() ? it : it.skip;

describe("罗盘停靠工具条触控热区 · Chrome 真实计算", () => {
    browserTest("390×844 粗指针 rect.height=44；1440×900 细指针保持 40 不变", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ channel: "chrome", headless: true });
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
                    const cs = getComputedStyle(el);
                    const rect = el.getBoundingClientRect();
                    return {
                        width: Math.round(rect.width * 100) / 100,
                        height: Math.round(rect.height * 100) / 100,
                        minHeight: cs.minHeight,
                        alignItems: cs.alignItems,
                        justifyContent: cs.justifyContent,
                    };
                };
                return {
                    coarse: matchMedia("(pointer: coarse)").matches,
                    more: pick(".lv-mob-more-btn"),
                    edit: pick(".lv-mob-edit-btn"),
                };
            });
            expect(mobile.coarse).toBe(true);
            expect(mobile.more.height).toBe(44);
            expect(mobile.edit.height).toBe(44);
            expect(mobile.more.minHeight).toBe("44px");
            expect(mobile.edit.minHeight).toBe("44px");
            expect(mobile.more.alignItems).toBe("center");
            expect(mobile.more.justifyContent).toBe("center");
            expect(mobile.more.width).toBeGreaterThan(44);
            expect(mobile.edit.width).toBeGreaterThan(44);
            await mobileCtx.close();

            const desktopCtx = await browser.newContext({
                viewport: { width: 1440, height: 900 },
                isMobile: false,
                hasTouch: false,
                deviceScaleFactor: 1,
            });
            const desktopPage = await desktopCtx.newPage();
            await desktopPage.setContent(fixture(), { waitUntil: "load" });
            const desktop = await desktopPage.evaluate(() => {
                const pick = (selector: string) => {
                    const el = document.querySelector(selector) as HTMLElement | null;
                    if (!el) throw new Error(`fixture 缺少 ${selector}`);
                    const cs = getComputedStyle(el);
                    return {
                        height: Math.round(el.getBoundingClientRect().height * 100) / 100,
                        minHeight: cs.minHeight,
                    };
                };
                return {
                    coarse: matchMedia("(pointer: coarse)").matches,
                    more: pick(".lv-mob-more-btn"),
                    edit: pick(".lv-mob-edit-btn"),
                };
            });
            expect(desktop.coarse).toBe(false);
            expect(desktop.more.height).toBe(40);
            expect(desktop.edit.height).toBe(40);
            expect(desktop.more.minHeight).toBe("40px");
            expect(desktop.edit.minHeight).toBe("40px");
            await desktopCtx.close();
        } finally {
            await browser.close();
        }
    });
});
