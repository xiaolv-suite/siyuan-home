/**
 * 管家-05 · 纪念日与生日 Hub 字号 / 触控地板契约。
 *
 * 1) 静态：anniversary-hub.svelte 的 scoped 样式内 <12px 字号归零（含标签/阶段/静音/脚注），
 *    且移动/粗指针块给可点元素 44px 兜底；桌面基础规则保持紧凑（关闭 28px、阶段按钮不撑成 44px）。
 * 2) 真实计算（系统 Chrome）：390×844 粗指针下可点元素 ≥44px、正文 ≥12px、无横向溢出；
 *    1440×900 精细指针下桌面紧凑基线不被移动规则撑大。
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const ROOT = path.resolve(__dirname, "../..");
const HUB_PATH = path.join(ROOT, "src/panels/screens/anniversary-hub.svelte");

function extractStyle(): string {
    const src = fs.readFileSync(HUB_PATH, "utf8");
    const m = /<style>([\s\S]*?)<\/style>/.exec(src);
    if (!m) throw new Error("anniversary-hub.svelte 缺少 <style> 块");
    return m[1];
}

const STYLE = extractStyle();

interface CssRule {
    selector: string;
    context: string[];
    body: string;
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
            if (head.startsWith("/*")) {
                const close = css.indexOf("*/", idx);
                idx = close === -1 ? len : close + 2;
                continue;
            }
            if (head.startsWith("@")) {
                const nested = /^@(media|container|supports)/.test(head) ? [...ctx, head.replace(/\s+/g, " ")] : ctx;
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
    const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
    parseBlock(0, []);
    return rules;
}

const rules = collectRules(STYLE);

function isTouchQuery(context: string[]): boolean {
    return context.some((entry) => /pointer:\s*coarse/.test(entry));
}

function selectors(rule: CssRule): string[] {
    return rule.selector.split(",").map((s) => s.trim());
}

function ruleMatches(rule: CssRule, target: string): boolean {
    return selectors(rule).some((sel) => sel === target || sel.endsWith(" " + target));
}

function pxValues(body: string, prop: string): number[] {
    return [...body.matchAll(new RegExp(`${prop}\\s*:\\s*([^;]+);`, "g"))]
        .map((m) => /^(\d+(?:\.\d+)?)px$/.exec(m[1].trim().replace(/\s*!important$/, "")))
        .filter((m): m is RegExpExecArray => Boolean(m))
        .map((m) => Number.parseFloat(m[1]));
}

describe("管家-05 静态：纪念日 Hub scoped 字号与触控", () => {
    it("整个 scoped 样式块内无 <12px 的 px 字号声明", () => {
        const hits: string[] = [];
        for (const rule of rules) {
            for (const size of pxValues(rule.body, "font-size")) {
                if (size < 12) hits.push(`${rule.selector} { font-size: ${size}px } @ ${rule.context.join(" | ")}`);
            }
        }
        expect(hits).toEqual([]);
    });

    it("桌面基础规则保持紧凑：关闭 28px、阶段/静音按钮不带 44px 撑大", () => {
        const baseClose = rules.filter((r) => !isTouchQuery(r.context) && ruleMatches(r, ".anniv-close"));
        expect(baseClose.length).toBeGreaterThan(0);
        const body = baseClose.map((r) => r.body).join("\n");
        expect(pxValues(body, "width")).toContain(28);
        expect(pxValues(body, "height")).toContain(28);

        const baseStage = rules.filter((r) => !isTouchQuery(r.context) && ruleMatches(r, ".anniv-stages button"));
        expect(baseStage.length).toBeGreaterThan(0);
        for (const r of baseStage) {
            expect(pxValues(r.body, "min-width").some((v) => v >= 44)).toBe(false);
            expect(pxValues(r.body, "min-height").some((v) => v >= 44)).toBe(false);
        }
    });

    it("窄屏/粗指针块给关闭、阶段、静音、筛选、返回、开关与行卡 44px 兜底", () => {
        const touch = rules.filter((r) => isTouchQuery(r.context));
        expect(touch.length).toBeGreaterThan(0);
        const merged = new Map<string, string[]>();
        for (const r of touch) {
            for (const sel of selectors(r)) {
                merged.set(sel, [...(merged.get(sel) ?? []), r.body]);
            }
        }
        const pick = (sel: string) => (merged.get(sel) ?? []).join("\n");

        const close = pick(".anniv-close");
        expect(pxValues(close, "width").some((v) => v >= 44)).toBe(true);
        expect(pxValues(close, "height").some((v) => v >= 44)).toBe(true);

        for (const sel of [".anniv-stages button", ".anniv-mute"]) {
            const body = pick(sel);
            expect(pxValues(body, "min-width").some((v) => v >= 44), `${sel} min-width`).toBe(true);
            expect(pxValues(body, "min-height").some((v) => v >= 44), `${sel} min-height`).toBe(true);
        }
        for (const sel of [".anniv-back", ".anniv-add", ".anniv-filters button", ".anniv-row", ".anniv-switch", ".anniv-form__check", ".anniv-form .b3-button", '.anniv-form input:not([type="checkbox"])', ".anniv-form select", ".anniv-form textarea"]) {
            const body = pick(sel);
            expect(pxValues(body, "min-height").some((v) => v >= 44), `${sel} min-height`).toBe(true);
        }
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
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${STYLE}</style>
<style>
html,body{margin:0;height:100%}
body{font-family:system-ui,"Microsoft YaHei",sans-serif;background:#f7f3eb;color:#25241f}
.lv-home{box-sizing:border-box;width:100%;height:100%;overflow:auto;padding:12px;background:#f7f3eb}
.lv-home[data-appearance="dark"]{background:#1b1c1a;color:#ece9e2}
</style></head>
<body>
<div class="lv-home" data-appearance="light">
  <div class="anniv-hub">
    <div class="anniv-hub__top">
      <button type="button" class="anniv-back">‹ 返回</button>
      <button type="button" class="b3-button b3-button--outline anniv-add">＋ 添加纪念日</button>
    </div>
    <div class="anniv-hub__head">
      <div><h1>纪念日与生日</h1><p>家人的生日、纪念日与重要日子</p></div>
      <div class="anniv-switches">
        <label class="anniv-switch"><input type="checkbox" /><span><b>聚合人脉纪念日</b><small>从联系人只读同步生日与纪念日</small></span></label>
        <label class="anniv-switch"><input type="checkbox" / checked><span><b>纪念日桥接</b><small>同步到提醒与日记</small></span></label>
      </div>
    </div>
    <div class="anniv-note anniv-migrate-note" role="note">人脉聚合已开启：纪念日列表会合并联系人生日与纪念日。</div>
    <div class="anniv-filters" role="group" aria-label="筛选">
      <button type="button" class="on">全部</button>
      <button type="button">家人</button>
      <button type="button">朋友</button>
      <button type="button">客户</button>
      <span class="anniv-filters__count">共 2 条</span>
    </div>
    <div class="anniv-month">2026 年 12 月</div>
    <div class="anniv-row" tabindex="0" role="button" aria-label="妈妈">
      <time datetime="2026-12-22"><b>22</b><span>12月</span></time>
      <div class="anniv-row__main">
        <div class="anniv-row__title"><b>妈妈</b><span class="anniv-tag">家人</span><span class="anniv-tag is-lunar">农历</span></div>
        <div class="anniv-row__sub">生日 · 3 天后 · 家庭成员</div>
      </div>
      <div class="anniv-row__side">
        <span class="anniv-stage urgent">快到了</span>
        <span class="anniv-stages" aria-label="提醒节奏">
          <button type="button" class="on">30</button><button type="button" class="on">14</button><button type="button" class="on">7</button><button type="button">1</button>
        </span>
        <button type="button" class="anniv-mute" title="静音"><svg width="12" height="12" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/></svg></button>
      </div>
    </div>
    <div class="anniv-row is-muted" tabindex="0" role="button" aria-label="结婚纪念日">
      <time datetime="2026-12-28"><b>28</b><span>12月</span></time>
      <div class="anniv-row__main">
        <div class="anniv-row__title"><b>结婚纪念日</b><span class="anniv-tag">家人</span><span class="anniv-tag is-muted">已静音</span></div>
        <div class="anniv-row__sub">纪念日 · 9 天后 · 家庭纪念日</div>
      </div>
      <div class="anniv-row__side">
        <span class="anniv-stage mid">将近</span>
        <span class="anniv-stages" aria-label="提醒节奏">
          <button type="button" class="on">30</button><button type="button">14</button><button type="button">7</button><button type="button">1</button>
        </span>
        <button type="button" class="anniv-mute on" title="取消静音"><svg width="12" height="12" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/></svg></button>
      </div>
    </div>
  </div>
  <div class="anniv-form">
    <div class="anniv-form__head"><b>添加家庭纪念日</b><button type="button" class="anniv-close" aria-label="取消">✕</button></div>
    <div class="anniv-form__grid">
      <label><span>名称</span><input class="b3-text-field" aria-label="名称" placeholder="如：结婚纪念日" /></label>
      <label><span>日历</span><select class="b3-select" aria-label="日历"><option>公历</option><option>农历</option></select></label>
      <label class="anniv-form__date"><span>日期</span><input class="b3-text-field" aria-label="日期" placeholder="2026-12-20" /><small>公历，如 2026-12-20</small></label>
      <label><span>关系</span><select class="b3-select" aria-label="关系"><option>家人</option><option>亲友</option></select></label>
      <label class="anniv-form__note"><span>备注</span><textarea class="b3-text-field" aria-label="备注" rows="2"></textarea></label>
    </div>
    <div class="anniv-form__actions">
      <button type="button" class="b3-button b3-button--cancel">取消</button>
      <button type="submit" class="b3-button b3-button--outline">保存</button>
    </div>
  </div>
  <div class="anniv-overlay" role="presentation">
    <div class="anniv-detail" role="dialog" aria-modal="true">
      <div class="anniv-detail__head">
        <div><h2>妈妈</h2><p>生日 · 家人</p></div>
        <button type="button" class="anniv-close" aria-label="关闭">✕</button>
      </div>
      <div class="anniv-detail__date"><b>2026-12-22</b><span>3 天后</span><span class="anniv-tag is-lunar">农历</span></div>
      <div class="anniv-detail__stage">
        <span class="anniv-stage urgent">快到了</span><span>提醒节奏</span>
        <span class="anniv-stages"><button type="button" class="on">30</button><button type="button" class="on">14</button><button type="button" class="on">7</button><button type="button">1</button></span>
        <button type="button" class="anniv-mute"><svg width="12" height="12" viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/></svg> 静音</button>
      </div>
      <div class="anniv-detail__note">记得提前订蛋糕</div>
      <div class="anniv-detail__box"><div class="anniv-detail__box-title">礼物建议</div><p>礼物记录可在人脉中查看</p><p class="anniv-muted-text">稍后补充</p></div>
      <div class="anniv-detail__actions">
        <button type="button" class="b3-button b3-button--outline">编辑</button>
        <button type="button" class="b3-button b3-button--cancel">删除</button>
      </div>
      <div class="anniv-detail__foot">纪念日只保存在小驴管家，不会改动思源原文 Markdown。</div>
    </div>
  </div>
</div>
</body></html>`;
}

const browserTest = systemChrome() ? it : it.skip;

describe("管家-05 真实计算：390 粗指针 / 1440 桌面", () => {
    browserTest("390×844 粗指针：可点元素热区 ≥44、字号 ≥12、无横向溢出", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ channel: "chrome", headless: true });
        try {
            const context = await browser.newContext({
                viewport: { width: 390, height: 844 },
                isMobile: true,
                hasTouch: true,
                deviceScaleFactor: 3,
            });
            const page = await context.newPage();
            await page.setContent(fixture(), { waitUntil: "load" });
            await page.waitForTimeout(120);

            const metrics = await page.evaluate(() => {
                const rectOf = (el: Element) => {
                    const r = el.getBoundingClientRect();
                    return { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 };
                };
                const font = (selector: string) => {
                    const el = document.querySelector(selector);
                    if (!el) throw new Error(`fixture 缺少 ${selector}`);
                    return Number.parseFloat(getComputedStyle(el).fontSize);
                };
                const targets = Array.from(document.querySelectorAll(".anniv-hub button, .anniv-hub .anniv-row, .anniv-hub label.anniv-switch, .anniv-detail button, .anniv-form input:not([type='checkbox']), .anniv-form select, .anniv-form textarea"))
                    .filter((el) => {
                        const style = getComputedStyle(el);
                        return style.display !== "none" && style.visibility !== "hidden";
                    })
                    .map((el) => ({
                        label: `${el.tagName.toLowerCase()}.${el.className.split(" ").join(".")}`,
                        text: (el.textContent || "").trim().slice(0, 12),
                        ...rectOf(el),
                    }));
                return {
                    coarse: window.matchMedia("(pointer: coarse)").matches,
                    fonts: {
                        sub: font(".anniv-row__sub"),
                        tag: font(".anniv-tag"),
                        stage: font(".anniv-stage"),
                        stageBtn: font(".anniv-stages button"),
                        mute: font(".anniv-mute"),
                        filterBtn: font(".anniv-filters button"),
                        note: font(".anniv-note"),
                        foot: font(".anniv-detail__foot"),
                    },
                    close: rectOf(document.querySelector(".anniv-close")!),
                    targets,
                    overflowX: document.documentElement.scrollWidth > window.innerWidth,
                };
            });

            expect(metrics.coarse).toBe(true);
            for (const [name, size] of Object.entries(metrics.fonts)) {
                expect(size, `${name} 字号应 ≥12px`).toBeGreaterThanOrEqual(12);
            }
            expect(metrics.close.w).toBeGreaterThanOrEqual(44);
            expect(metrics.close.h).toBeGreaterThanOrEqual(44);
            const undersized = metrics.targets.filter((t) => t.w < 44 || t.h < 44);
            expect(undersized, `390 粗指针下热区 <44px 的可点元素: ${JSON.stringify(undersized)}`).toEqual([]);
            expect(metrics.targets.length).toBeGreaterThanOrEqual(20);
            expect(metrics.overflowX).toBe(false);
        } finally {
            await browser.close();
        }
    });

    browserTest("1440×900 精细指针：桌面紧凑基线（关闭 28px、阶段按钮不撑到 44px），字号仍 ≥12", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ channel: "chrome", headless: true });
        try {
            const context = await browser.newContext({
                viewport: { width: 1440, height: 900 },
                isMobile: false,
                hasTouch: false,
                deviceScaleFactor: 1,
            });
            const page = await context.newPage();
            await page.setContent(fixture(), { waitUntil: "load" });
            await page.waitForTimeout(120);

            const metrics = await page.evaluate(() => {
                const rectOf = (el: Element) => {
                    const r = el.getBoundingClientRect();
                    return { w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10 };
                };
                const font = (selector: string) => Number.parseFloat(getComputedStyle(document.querySelector(selector)!).fontSize);
                return {
                    coarse: window.matchMedia("(pointer: coarse)").matches,
                    close: rectOf(document.querySelector(".anniv-close")!),
                    stageBtn: rectOf(document.querySelector(".anniv-stages button")!),
                    mute: rectOf(document.querySelector(".anniv-mute")!),
                    fonts: {
                        sub: font(".anniv-row__sub"),
                        tag: font(".anniv-tag"),
                        stageBtn: font(".anniv-stages button"),
                    },
                };
            });

            expect(metrics.coarse).toBe(false);
            expect(metrics.close.w).toBe(28);
            expect(metrics.close.h).toBe(28);
            expect(metrics.stageBtn.w).toBeLessThan(44);
            expect(metrics.stageBtn.h).toBeLessThan(44);
            for (const [name, size] of Object.entries(metrics.fonts)) {
                expect(size, `${name} 桌面字号应 ≥12px`).toBeGreaterThanOrEqual(12);
            }
        } finally {
            await browser.close();
        }
    });
});
