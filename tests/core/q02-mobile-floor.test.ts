/**
 * Q-02 移动端 44px 触控热区 / 12px 最小字号回归（小驴管家）。
 *
 * 1) 静态：编译 src/index.scss，按媒体/容器上下文断言 —— 移动/窄屏查询内无 <12px 字号；
 *    移动端卡片账簿「全选」触控热区 ≥44px，桌面基础规则保持紧凑。
 * 2) 真实计算（有系统 Chrome 时）：390×844 验证提醒徽标、周视图标题、向导说明、学业 KPI 副标题
 *    与卡片全选热区；320 窄容器验证 @container(lv-home ≤340px) 下的日历日期与脉冲数字。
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

/** 轻量花括号扫描：收集每条规则的选择器、外层 @media/@container 上下文与声明体。 */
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

function isNarrowQuery(context: string[]): boolean {
    return context.some((entry) => {
        if (!/^@(media|container)/.test(entry)) return false;
        const m = /max-width:\s*(\d+)px/.exec(entry);
        return !!m && Number(m[1]) <= 768;
    });
}

function pxFontSizes(body: string): string[] {
    return [...body.matchAll(/font-size\s*:\s*([^;]+);/g)]
        .map((m) => m[1].trim().replace(/\s*!important$/, ""))
        .filter((value) => /^\d+(?:\.\d+)?px$/.test(value));
}

describe("Q-02 静态：小驴管家移动/窄屏字号与触控地板", () => {
    it("移动/窄屏查询内无 <12px 字号声明", () => {
        const hits: string[] = [];
        for (const rule of rules) {
            if (!isNarrowQuery(rule.context)) continue;
            for (const value of pxFontSizes(rule.body)) {
                if (Number.parseFloat(value) < 12) {
                    hits.push(`${rule.selector} { font-size: ${value} } @ ${rule.context.join(" | ")}`);
                }
            }
        }
        expect(hits).toEqual([]);
    });

    it("全仓所有规则无 <12px 字号声明（含基线/非媒体块；显式白名单为空）", () => {
        const whitelist = new Map<string, string>([
            // key: `${selector} { font-size: ${value} } @ ${ctx}` -> reason
        ]);
        const hits: string[] = [];
        for (const rule of rules) {
            for (const value of pxFontSizes(rule.body)) {
                if (Number.parseFloat(value) >= 12) continue;
                const key = `${rule.selector} { font-size: ${value} } @ ${rule.context.join(" | ")}`;
                if (!whitelist.has(key)) hits.push(key);
            }
        }
        expect(hits).toEqual([]);
    });

    it("src 全仓 SCSS/Svelte/TS 源文件不再写死 <12px 字号（含内联样式；TS 仅导出 HTML/共享 kit 白名单豁免）", () => {
        // 仅以下 TS 类别允许保留既有 <12px（不属于插件内可见 UI / 不属本仓写集）：
        // 1) 导出/打印 HTML 模板；2) 6~8 仓同步的共享 kit（本仓不改 kit）。
        const tsWhitelist = new Map<string, string>([
            ["src/core/ledger-export.ts", "导出/打印二维码标签 HTML（window.open 打印），非插件内 UI"],
            ["src/core/study/study-report.ts", "导出的 A4 打印学习报告 HTML，非插件内 UI"],
            ["src/core/offline-manual-exporter.ts", "离线手册 HTML 导出模板，非插件内 UI"],
            ["src/libs/lv-notice-kit.ts", "共享 lv-kit（8 仓同步；本仓不改 kit，另行在 kit 源治）"],
            ["src/libs/lv-ui-prefs.ts", "共享生态 UI 偏好 kit（6 仓同哈希，suite:sync-kit 投映；本仓不改 kit）"],
            ["src/libs/ui/mascots.ts", "共享吉祥物 kit（6 仓同哈希；本仓不改 kit）"],
        ]);
        const files: string[] = [];
        const walk = (dir: string) => {
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory()) {
                    if (entry.name === "node_modules" || entry.name === "dist") continue;
                    walk(full);
                } else if (/\.(scss|svelte|ts)$/.test(entry.name)) {
                    files.push(full);
                }
            }
        };
        walk(path.join(ROOT, "src"));
        const hits: string[] = [];
        const whitelistedHitFiles = new Set<string>();
        for (const file of files) {
            const rel = path.relative(ROOT, file).replace(/\\/g, "/");
            const raw = fs.readFileSync(file, "utf8")
                .replace(/\/\*[\s\S]*?\*\//g, "")
                .replace(/\/\/[^\n]*/g, "");
            const pattern = /(?:font-size\s*:\s*|fontSize\s*[:=]\s*["'`]?\s*|font\s*:\s*[^;\n]*?)(\d+(?:\.\d+)?)px/g;
            for (const match of raw.matchAll(pattern)) {
                if (Number.parseFloat(match[1]) >= 12) continue;
                if (file.endsWith(".ts") && tsWhitelist.has(rel)) {
                    whitelistedHitFiles.add(rel);
                    continue;
                }
                hits.push(`${rel}: ${match[0].trim().slice(0, 80)}`);
            }
        }
        expect(hits).toEqual([]);
        for (const [rel, reason] of tsWhitelist) {
            expect(reason.length, `TS 白名单 ${rel} 需写明豁免依据`).toBeGreaterThan(8);
            expect(whitelistedHitFiles.has(rel), `TS 白名单 ${rel} 当前已无 <12px 字号，请同步删除白名单项`).toBe(true);
        }
    });

    it("6 处窄屏字号目标均保留 12px 下限（含审计表外的向导说明）", () => {
        const targets: Array<{ name: string; match: (selector: string) => boolean }> = [
            { name: "提醒计划徽标", match: (s) => s.includes(".lv-rem") && s.includes(".lv-plan-badge") },
            { name: "脉冲数字", match: (s) => s.includes(".lv-pulse-pill .d") },
            { name: "日历日期", match: (s) => /\.lv-cal-cell \.d\b/.test(s) && !s.includes(".wk") },
            { name: "周视图标题", match: (s) => s.includes(".lv-cal-grid.wk") && s.includes(".tt-line") },
            { name: "向导说明", match: (s) => s.includes(".lv-wiz-flow span:not(.lv-wiz-flow__num)") },
            { name: "学业 KPI 副标题", match: (s) => s.includes(".lv-study-kpi__hint") },
        ];
        for (const target of targets) {
            const matched = rules.filter((rule) => isNarrowQuery(rule.context) && target.match(rule.selector));
            expect(matched.length, `${target.name} 缺少窄屏字号规则`).toBeGreaterThan(0);
            const sizes = matched.flatMap((rule) => pxFontSizes(rule.body));
            expect(sizes.length, `${target.name} 缺少 px 字号声明`).toBeGreaterThan(0);
            for (const value of sizes) {
                expect(Number.parseFloat(value), `${target.name} 窄屏字号应 ≥12px`).toBeGreaterThanOrEqual(12);
            }
        }
    });

    it("卡片账簿全选：移动端抬到 44px，桌面基础仍保持 36px", () => {
        const base = rules.find((rule) => !isNarrowQuery(rule.context)
            && rule.selector.includes(".lv-ledger-cards-selectall")
            && /min-height\s*:\s*36px/.test(rule.body));
        expect(base, "桌面基础 36px 紧凑规则不应被删除").toBeTruthy();

        const mobile = rules.filter((rule) => isNarrowQuery(rule.context)
            && rule.selector.includes(".lv-ledger-cards-selectall")
            && /min-height\s*:\s*44px/.test(rule.body));
        expect(mobile.length, "移动端全选行应抬到 min-height: 44px").toBeGreaterThan(0);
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
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${css}</style>
<style>html,body{margin:0;height:100%}body{padding:0;background:#f6f7fb}</style></head>
<body>
<div class="lv-home" data-appearance="light" style="width:100%;height:844px;box-sizing:border-box;overflow:auto">
  <div class="lv-rem">
    <div class="lv-rem-t"><b><span class="lv-plan-badge">计划中</span></b></div>
  </div>
  <div class="lv-pulse-pill"><span class="d">19</span></div>
  <div class="lv-cal-grid">
    <button type="button" class="lv-cal-cell"><span class="d">19</span></button>
  </div>
  <div class="lv-cal-grid wk">
    <button type="button" class="lv-cal-cell"><span class="d">19</span><span class="tt"><span class="tt-line">周视图提醒</span></span></button>
  </div>
  <div class="lv-wiz-flow">
    <div class="lv-wiz-flow__item"><span class="lv-wiz-flow__num">1</span><span>向导说明文字</span></div>
  </div>
  <div class="lv-study-kpis">
    <div class="lv-study-kpi"><span class="lv-study-kpi__hint">副标题说明</span></div>
  </div>
  <div class="lv-ledger-cards-wrap">
    <div class="lv-ledger-cards-bar">
      <label class="lv-ledger-cards-selectall"><input type="checkbox" /><span>全选</span></label>
    </div>
  </div>
</div>
</body></html>`;
}

const browserTest = systemChrome() ? it : it.skip;

describe("Q-02 真实计算：390×844 / 320 窄容器", () => {
    browserTest("390×844 字号 ≥12、全选热区 ≥44；320 窄容器日历/脉冲字号 ≥12", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            const context = await browser.newContext({
                viewport: { width: 390, height: 844 },
                isMobile: true,
                hasTouch: true,
                deviceScaleFactor: 2,
            });
            const page = await context.newPage();
            await page.setContent(fixture(), { waitUntil: "load" });
            await page.waitForTimeout(120);

            const readMetrics = () => page.evaluate(() => {
                const font = (selector: string) => {
                    const el = document.querySelector(selector);
                    if (!el) throw new Error(`fixture 缺少 ${selector}`);
                    return Number.parseFloat(getComputedStyle(el).fontSize);
                };
                const selectAll = document.querySelector(".lv-ledger-cards-selectall") as HTMLElement | null;
                if (!selectAll) throw new Error("fixture 缺少 .lv-ledger-cards-selectall");
                const rect = selectAll.getBoundingClientRect();
                return {
                    planBadge: font(".lv-rem .lv-plan-badge"),
                    pulseDay: font(".lv-pulse-pill .d"),
                    calDay: font(".lv-cal-grid:not(.wk) .lv-cal-cell .d"),
                    weekTitle: font(".lv-cal-grid.wk .lv-cal-cell .tt-line"),
                    wizText: font(".lv-wiz-flow .lv-wiz-flow__item span:not(.lv-wiz-flow__num)"),
                    kpiHint: font(".lv-study-kpi__hint"),
                    selectAll: { w: Math.round(rect.width), h: Math.round(rect.height) },
                    overflowX: document.documentElement.scrollWidth > window.innerWidth,
                };
            });

            const at390 = await readMetrics();
            expect(at390.planBadge).toBeGreaterThanOrEqual(12);
            expect(at390.weekTitle).toBeGreaterThanOrEqual(12);
            expect(at390.wizText).toBeGreaterThanOrEqual(12);
            expect(at390.kpiHint).toBeGreaterThanOrEqual(12);
            expect(at390.calDay).toBeGreaterThanOrEqual(12);
            expect(at390.pulseDay).toBeGreaterThanOrEqual(12);
            expect(at390.selectAll.w).toBeGreaterThanOrEqual(44);
            expect(at390.selectAll.h).toBeGreaterThanOrEqual(44);
            expect(at390.overflowX).toBe(false);

            // 320 宽下 .lv-home 内容宽 <=340，命中 @container lv-home (max-width:340px)
            await page.setViewportSize({ width: 320, height: 700 });
            await page.waitForTimeout(120);
            const at320 = await readMetrics();
            expect(at320.calDay).toBeGreaterThanOrEqual(12);
            expect(at320.pulseDay).toBeGreaterThanOrEqual(12);
        } finally {
            await browser.close();
        }
    });
});
