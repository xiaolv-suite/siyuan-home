/**
 * Q-03 小驴管家 / 罗盘文字对比度回归（WCAG AA 数值断言）。
 *
 * 1) 静态：编译 src/index.scss，断言亮/暗语义令牌与四处失败选择器的覆盖规则都存在；
 * 2) 公式：用 WCAG 2.1 相对亮度公式对令牌色值写入精确期望值（非宽松阈值）；
 * 3) 真实计算（有系统 Chrome 时）：把编译后的管家 CSS 与 kit 原始样式一起注入，
 *    在 light / dark 两种主题下读取四处控件的 computed color/background-color 并复算对比度。
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";

const ROOT = path.resolve(__dirname, "../..");

interface CssRule {
    selector: string;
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
    let i = 0;
    const n = css.length;
    while (i < n) {
        const open = css.indexOf("{", i);
        if (open < 0) break;
        const head = css.slice(i, open).trim().replace(/\s+/g, " ");
        if (head.startsWith("@")) {
            // 进入 @media/@supports 容器，继续扫描其内部规则。
            i = open + 1;
            continue;
        }
        let depth = 1;
        let j = open + 1;
        while (j < n && depth > 0) {
            if (css[j] === "{") depth++;
            else if (css[j] === "}") depth--;
            j++;
        }
        const body = css.slice(open + 1, j - 1);
        if (!body.includes("{")) rules.push({ selector: head, body });
        i = j;
    }
    return rules;
}

function hexToRgb(hex: string): [number, number, number] {
    const value = hex.replace("#", "");
    return [0, 2, 4].map((k) => Number.parseInt(value.slice(k, k + 2), 16)) as [number, number, number];
}

function channelLuminance(v: number): number {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function luminanceRgb(rgb: [number, number, number]): number {
    return 0.2126 * channelLuminance(rgb[0]) + 0.7152 * channelLuminance(rgb[1]) + 0.0722 * channelLuminance(rgb[2]);
}

function contrastHex(fg: string, bg: string): number {
    const a = luminanceRgb(hexToRgb(fg));
    const b = luminanceRgb(hexToRgb(bg));
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

function parseRgb(value: string): [number, number, number] {
    const m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(value);
    if (!m) throw new Error(`无法解析 rgb：${value}`);
    return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function contrastRgb(fg: string, bg: string): number {
    const a = luminanceRgb(parseRgb(fg));
    const b = luminanceRgb(parseRgb(bg));
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const round2 = (n: number) => Math.round(n * 100) / 100;

const css = compileCss();
const rules = collectRules(css);

function declarationValue(selectorPart: string, property: string, dark = false): string {
    const rule = rules.find((r) => {
        const sel = r.selector;
        const matchesTheme = dark
            ? /data-theme-mode="dark"|body--dark|html\.dark/.test(sel)
            : !/data-theme-mode="dark"|body--dark|html\.dark/.test(sel);
        return matchesTheme && sel.includes(selectorPart) && new RegExp(`(?:^|;)\\s*${property}\\s*:`).test(r.body);
    });
    if (!rule) throw new Error(`找不到 ${selectorPart} 的 ${property} 规则`);
    const match = new RegExp(`(?:^|;)\\s*${property}\\s*:\\s*([^;]+);`).exec(rule.body);
    if (!match) throw new Error(`找不到 ${selectorPart} 的 ${property} 声明`);
    return match[1].trim().replace(/\s*!important$/, "").trim();
}

describe("Q-03 小驴管家 / 罗盘文字对比度", () => {
    it("亮色语义令牌：主色实底 #2563eb、危险文字 #b91c1c", () => {
        expect(declarationValue(".lv-desktop-launchpad-popover", "--lv-lp-accent-solid")).toBe("#2563eb");
        expect(declarationValue(".lv-desktop-launchpad-popover", "--lv-lp-danger-text")).toBe("#b91c1c");
    });

    it("暗色语义令牌：主色实底仍为 #2563eb（白字 5.17），危险文字改 #f87171", () => {
        expect(declarationValue(".lv-desktop-launchpad-popover", "--lv-lp-accent-solid", true)).toBe("#2563eb");
        expect(declarationValue(".lv-desktop-launchpad-popover", "--lv-lp-danger-text", true)).toBe("#f87171");
    });

    it("四处失败选择器均消费统一语义令牌，且以 !important 覆盖 kit 内联/高优先级声明", () => {
        const targets: Array<[string, string, string]> = [
            ["lv-pop-join-qq-btn", "background", "var(--lv-lp-accent-solid"],
            ["lv-qw-btn-primary", "background", "var(--lv-lp-accent-solid"],
            ["lv-inbox-clear-btn", "color", "var(--lv-lp-danger-text"],
            ["lv-mobile-inbox-clear", "color", "var(--lv-lp-danger-text"],
        ];
        for (const [selectorPart, property, expected] of targets) {
            const rule = rules.find((r) => r.selector.includes(selectorPart)
                && new RegExp(`${property}\\s*:\\s*${expected.replace(/[()]/g, "\\$&")}[^;]*;`).test(r.body));
            expect(rule, `${selectorPart} 应使用 ${expected}`).toBeTruthy();
            expect(rule!.body).toMatch(new RegExp(`${property}\\s*:[^;]*!important`));
        }
    });

    it("WCAG 公式数值断言（写死期望值）", () => {
        // 主按钮背景 + 白字：旧 #60a5fa 仅 2.54，新 #2563eb 精确 5.17。
        expect(round2(contrastHex("#60a5fa", "#ffffff"))).toBe(2.54);
        expect(round2(contrastHex("#2563eb", "#ffffff"))).toBe(5.17);
        // 复古失败：--b3-theme-error 暗色 #d23f31 在 #212735 上 3.20。
        expect(round2(contrastHex("#d23f31", "#212735"))).toBe(3.2);
        // 浅色危险文字：白底 6.47 / 浮层面板 #f8fafc 6.18。
        expect(round2(contrastHex("#b91c1c", "#ffffff"))).toBe(6.47);
        expect(round2(contrastHex("#b91c1c", "#f8fafc"))).toBe(6.18);
        // 暗色危险文字 #f87171：inbox 卡片 #212735 5.40 / 面板 #1e2433 5.60。
        expect(round2(contrastHex("#f87171", "#212735"))).toBe(5.4);
        expect(round2(contrastHex("#f87171", "#1e2433"))).toBe(5.6);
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

const KIT_CSS = `
.lv-desktop-launchpad-popover,.lv-qw-mask,#lv-launchpad-sheet-mask{--lv-lp-panel-bg:#f8fafc;--lv-lp-card-bg:#ffffff;--lv-lp-border:rgba(15,23,42,.09);--lv-lp-text:#0f172a;--lv-lp-accent:#2563eb;--lv-lp-accent-soft:rgba(37,99,235,.1)}
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-desktop-launchpad-popover,
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) .lv-qw-mask,
:is([data-theme-mode="dark"],[data-appearance="dark"],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark) #lv-launchpad-sheet-mask{--lv-lp-panel-bg:rgba(30,36,49,.82);--lv-lp-card-bg:rgba(33,39,53,.92);--lv-lp-border:rgba(255,255,255,.1);--lv-lp-text:#f8fafc;--lv-lp-accent:#60a5fa;--lv-lp-accent-soft:rgba(59,130,246,.2)}
.lv-pop-sub-btn{border:1px solid var(--lv-lp-border);background:var(--lv-lp-card-bg);color:var(--lv-lp-text)}
.lv-pop-sub-btn:hover,.lv-pop-sub-btn.active{border-color:var(--lv-lp-accent);color:var(--lv-lp-accent);background:var(--lv-lp-accent-soft)}
.lv-sheet-action-chip{border:1px solid var(--lv-lp-border);background:var(--lv-lp-card-bg);color:var(--lv-lp-text)}
.lv-qw-btn{padding:6px 13px;background:var(--lv-lp-panel-bg);color:var(--lv-lp-text)}
.lv-qw-btn-primary{background:var(--lv-lp-accent)!important;color:#ffffff!important;border-color:var(--lv-lp-accent)!important}
.lv-qw-btn-primary:hover:not(:disabled){background:var(--lv-lp-accent,#2563eb)!important;color:#ffffff!important;border-color:var(--lv-lp-accent)!important}
.lv-qw-cat-chip.active{background:var(--lv-lp-accent)!important;color:#ffffff!important;border-color:var(--lv-lp-accent)!important}
.lv-qw-time-chip.active{background:var(--lv-lp-accent)!important;border-color:var(--lv-lp-accent)!important;color:#ffffff!important}
`;

function fixture(dark: boolean): string {
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${css}</style><style>${KIT_CSS}</style>
<style>
body{margin:0;font:13px/1.4 sans-serif;background:#ffffff}
body.body--dark{background:#1e2433}
#lv-launchpad-sheet-mask,.lv-qw-mask,.lv-desktop-launchpad-popover{position:relative;display:block;width:420px;padding:12px;background:var(--lv-lp-card-bg)}
.lv-inbox-clear-btn,.lv-mobile-inbox-clear{background:${dark ? "#212735" : "#ffffff"}!important}
.lv-qw-btn-primary{background:var(--lv-lp-accent-solid,#2563eb)}
</style></head>
<body class="${dark ? "body--dark" : "light"}">
  <div class="lv-desktop-launchpad-popover">
    <button type="button" class="lv-pop-sub-btn lv-pop-join-qq-btn" style="background:var(--lv-lp-accent,#2563eb);color:#ffffff;border:none;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:600;"><span>🚀 一键加群</span></button>
    <button type="button" class="lv-pop-sub-btn lv-inbox-clear-btn" style="padding:3px 8px;font-size:12px;color:var(--b3-theme-error,#ef4444);border-color:color-mix(in srgb,var(--b3-theme-error,#ef4444) 40%,transparent);">全部清空</button>
  </div>
  <div id="lv-launchpad-sheet-mask">
    <button type="button" class="lv-sheet-action-chip lv-mobile-inbox-clear" style="padding:4px 8px;font-size:12px;min-height:44px;color:var(--b3-theme-error,#ef4444);">全部清空</button>
  </div>
  <div class="lv-qw-mask" id="lv-quick-workspace-mask">
    <button type="button" class="lv-qw-btn lv-qw-btn-primary">保存并关闭</button>
  </div>
</body></html>`;
}

const browserTest = systemChrome() ? it : it.skip;

describe("Q-03 真实计算：Chrome light/dark 主题", () => {
    browserTest("四处控件 computed 颜色与对比度在亮/暗主题均达标", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ channel: "chrome", headless: true });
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
                const expectedAccent = dark ? "rgb(37, 99, 235)" : "rgb(37, 99, 235)";
                const expectedDanger = dark ? "rgb(248, 113, 113)" : "rgb(185, 28, 28)";
                expect(measured.join.color).toBe("rgb(255, 255, 255)");
                expect(measured.join.background).toBe(expectedAccent);
                expect(measured.primary.color).toBe("rgb(255, 255, 255)");
                expect(measured.primary.background).toBe(expectedAccent);
                expect(measured.clearDesktop.color).toBe(expectedDanger);
                expect(measured.clearMobile.color).toBe(expectedDanger);
                expect(round2(contrastRgb(measured.join.color, measured.join.background))).toBe(5.17);
                expect(round2(contrastRgb(measured.primary.color, measured.primary.background))).toBe(5.17);
                expect(round2(contrastRgb(measured.clearDesktop.color, measured.clearDesktop.background)))
                    .toBe(dark ? 5.4 : 6.47);
                expect(round2(contrastRgb(measured.clearMobile.color, measured.clearMobile.background)))
                    .toBe(dark ? 5.4 : 6.47);
                await page.close();
            }
        } finally {
            await browser.close();
        }
    });
});
