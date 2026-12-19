/**
 * 管家-08 · 重要日子空态收成一句话 + 快捷记一笔占位 390 不截断契约。
 *
 * 1) 静态：anniversary-brief 空态不渲染头/副标题/三零统计，「未来 30 天」在空态只出现一次；
 *    anniv.briefTitle/briefSub 不再进入空态 DOM；快捷记一笔占位收短（中英同步）。
 * 2) 真实 Chrome 390×844 / 1440×900：空态卡片占高明显低于 140px、无横向溢出、「未来 30 天」计数 = 1；
 *    非空态头部/统计/列表结构保留；快捷记一笔 4 个预设占位在 390 输入框内实测不截断（canvas 测宽 ≤ 内容宽）。
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";

const ROOT = path.resolve(__dirname, "../..");
const BRIEF_PATH = path.join(ROOT, "src/panels/screens/anniversary-brief.svelte");
const BRIEF_SRC = fs.readFileSync(BRIEF_PATH, "utf8");
const ZH = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8")) as Record<string, string>;
const EN = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/en.json"), "utf8")) as Record<string, string>;

function systemChrome(): string {
    return [
        process.env.CHROME_PATH,
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        process.env.LOCALAPPDATA ? path.join(process.env.LOCALAPPDATA, "Google", "Chrome", "Application", "chrome.exe") : "",
        "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        "/usr/bin/google-chrome",
        "/usr/bin/google-chrome-stable",
    ].filter(Boolean).find((candidate) => fs.existsSync(candidate as string)) as string;
}

function compileCss(): string {
    return sass.compile(path.join(ROOT, "src/index.scss"), { style: "expanded", quietDeps: true }).css;
}

const GLOBAL_CSS = compileCss();
const BRIEF_STYLE = /<style>([\s\S]*?)<\/style>/.exec(BRIEF_SRC)?.[1];
if (!BRIEF_STYLE) throw new Error("anniversary-brief.svelte 缺少 scoped style");

const countMentions = (text: string) => (text.match(/未来\s*30\s*天/g) ?? []).length;

describe("管家-08 静态：空态一句话 + 占位收短", () => {
    it("空态只保留 empty 提示与添加入口；标题/副标题/统计仅在 entries > 0 渲染", () => {
        expect(BRIEF_STYLE).toBeTruthy();
        const tpl = BRIEF_SRC.slice(BRIEF_SRC.indexOf("</script>"), BRIEF_SRC.indexOf("<style>"));
        const headIdx = tpl.indexOf("anniv-brief__head");
        expect(headIdx).toBeGreaterThan(-1);
        expect(tpl.slice(0, headIdx).lastIndexOf("{#if entries.length > 0}")).toBeGreaterThan(tpl.indexOf("<section"));
        expect(tpl).toMatch(/\{#if entries\.length > 0\}\s*<div class="anniv-brief__stats">/);
        // 空态分支：只有一句提示 + 按钮，不再渲染三零统计/标题/副标题
        const elseIdx = tpl.indexOf("{:else}");
        const emptyBranch = tpl.slice(elseIdx, tpl.indexOf("{/if}", elseIdx));
        expect(emptyBranch).toContain('class="anniv-brief__empty"');
        expect(emptyBranch).toContain('t("anniv.briefEmpty")');
        expect(emptyBranch).toContain("anniv-link");
        expect(emptyBranch).not.toContain("anniv.briefTitle");
        expect(emptyBranch).not.toContain("anniv.briefSub");
        expect(emptyBranch).not.toContain("anniv-brief__stats");
        // 无 entries 时 aria-labelledby 不指向不存在的 h2
        expect(tpl).toMatch(/aria-labelledby=\{entries\.length > 0 \? "anniv-brief-title" : undefined\}/);
        expect(tpl).toMatch(/aria-label=\{entries\.length === 0 \? t\("anniv\.briefTitle"\) : undefined\}/);
        expect(BRIEF_STYLE).toContain(".anniv-brief.is-empty { padding: 12px 14px; }");
        expect(BRIEF_STYLE).toMatch(/\.anniv-brief\.is-empty \.anniv-brief__empty\s*\{\s*margin-top:\s*0;\s*padding-top:\s*0;\s*\}/);
    });

    it("文案：空态只出现一次「未来 30 天」，快捷记一笔四项标题占位已收短（中英键同步）", () => {
        expect(countMentions(ZH["anniv.briefEmpty"])).toBe(1);
        expect((EN["anniv.briefEmpty"].match(/next\s+30\s+days/gi) ?? []).length).toBe(1);
        expect(countMentions(ZH["anniv.briefSub"])).toBe(0);
        // 空态不渲染 briefTitle；非空态才会渲染标题一次（副标题不含「未来 30 天」）
        expect(countMentions(ZH["anniv.briefTitle"])).toBe(1);
        for (const key of ["home.quickPhShopTitle", "home.quickPhFuelTitle", "home.quickPhFavorTitle", "home.quickPhMemoTitle"]) {
            expect(typeof ZH[key], `${key} zh`).toBe("string");
            expect(typeof EN[key], `${key} en`).toBe("string");
            expect([...ZH[key]].length, `${key} zh 应 ≤14 字`).toBeLessThanOrEqual(14);
            expect([...EN[key]].length, `${key} en 应 ≤26 字符`).toBeLessThanOrEqual(26);
        }
        expect(ZH["home.quickPhShopTitle"]).toBe("例如：午餐外卖 / 买菜");
        expect(ZH["home.quickPhFuelTitle"]).toBe("例如：加满 95# 汽油");
        expect(ZH["home.quickPhMemoTitle"]).toBe("例如：顺路取干洗大衣");
    });
});

function briefHtml(empty: boolean): string {
    const t = (k: string) => ZH[k] ?? k;
    const head = empty ? "" : `<div class="anniv-brief__head">
        <div>
          <div class="anniv-brief__eyebrow"><svg width="13" height="13" viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="2"/></svg> ${t("anniv.briefEyebrow")}</div>
          <h2 id="anniv-brief-title">${t("anniv.briefTitle")}</h2>
          <p>${t("anniv.briefSub")}</p>
        </div>
        <button type="button" class="anniv-brief__enter">${t("anniv.enter")} <svg width="12" height="12" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg></button>
      </div>`;
    const body = empty
        ? `<div class="anniv-brief__empty"><span>${t("anniv.briefEmpty")}</span><button type="button" class="anniv-link">${t("anniv.add")}</button></div>`
        : `${head}
      <div class="anniv-brief__stats">
        <div><b>1</b><span>${t("anniv.statTotal")}</span></div>
        <div><b>1</b><span>${t("anniv.statWeek")}</span></div>
        <div><b>0</b><span>${t("anniv.statContacts")}</span></div>
      </div>
      <div class="anniv-brief__list">
        <button type="button" class="anniv-brief__row">
          <time datetime="2026-12-22"><b>22</b><span>12月</span></time>
          <span class="anniv-brief__main"><span class="anniv-brief__name">妈妈 <em>农历</em></span><span class="anniv-brief__meta">生日 · 3 天后</span></span>
          <span class="anniv-brief__stage urgent">快到了</span>
        </button>
      </div>`;
    const attrs = empty
        ? `class="anniv-brief is-empty" aria-label="${t("anniv.briefTitle")}"`
        : `class="anniv-brief" aria-labelledby="anniv-brief-title"`;
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${GLOBAL_CSS}</style><style>${BRIEF_STYLE}</style>
    <style>html,body{margin:0;height:100%}body{background:#f7f3eb}</style></head>
    <body><div class="lv-home" data-appearance="light" style="width:100%;height:100%;box-sizing:border-box;overflow:auto">
      <div class="lv-screen"><div class="lv-overview"><section ${attrs}>${body}</section></div></div>
    </div></body></html>`;
}

function quickHtml(zhKey: string): string {
    const ph = ZH[zhKey];
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${GLOBAL_CSS}</style>
    <style>html,body{margin:0;height:100%}body{background:#f7f3eb}</style></head>
    <body><div class="lv-home" data-appearance="light" style="width:100%;height:100%;box-sizing:border-box;overflow:auto">
      <div class="lv-screen"><div class="lv-overview"><aside class="lv-home-rail">
        <div class="lv-rail-block lv-quick-add-unified" id="lv-quick-add-box">
          <div class="lv-rail-title"><b>${ZH["home.quickAddTitle"]}</b><button type="button" class="lv-rail-nav__sec-link">${ZH["home.quickFullForm"]}</button></div>
          <div class="lv-quick-preset-chips" role="group" aria-label="${ZH["home.quickPresetsLabel"]}">
            <button type="button" class="lv-q-chip on" aria-pressed="true">${ZH["home.qpFood"]}</button>
            <button type="button" class="lv-q-chip">${ZH["home.qpGrocery"]}</button>
            <button type="button" class="lv-q-chip">${ZH["home.qpDaily"]}</button>
            <button type="button" class="lv-q-chip">${ZH["home.qpFuel"]}</button>
            <button type="button" class="lv-q-chip">${ZH["home.qpFavor"]}</button>
            <button type="button" class="lv-q-chip">${ZH["home.qpMemo"]}</button>
          </div>
          <div class="lv-quick-form">
            <div class="lv-quick-inline-row">
              <input type="text" class="lv-st-input lv-memo-input" placeholder="${ph}" aria-label="${ph}" />
              <input type="number" class="lv-st-input lv-quick-amt-input" placeholder="¥ 金额" aria-label="¥ 金额" />
            </div>
            <button type="button" class="lv-btn primary">记入「购物」</button>
          </div>
        </div>
      </aside></div></div>
    </div></body></html>`;
}

const browserTest = systemChrome() ? it : it.skip;

describe("管家-08 真实 Chrome：空态占高与占位不截断", () => {
    browserTest("390×844 空态：占高明显低于 140px、文案「未来 30 天」仅 1 次、加按钮 ≥44px", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ channel: "chrome", headless: true });
        try {
            const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3 });
            const page = await context.newPage();
            await page.setContent(briefHtml(true), { waitUntil: "load" });
            await page.waitForTimeout(100);
            const m = await page.evaluate(() => {
                const card = document.querySelector(".anniv-brief") as HTMLElement;
                const r = card.getBoundingClientRect();
                const link = card.querySelector(".anniv-link") as HTMLElement;
                const lr = link.getBoundingClientRect();
                const text = (card.textContent || "").replace(/\s+/g, " ").trim();
                return {
                    height: r.height, width: r.width,
                    mentions: (text.match(/未来\s*30\s*天/g) || []).length,
                    text,
                    head: Boolean(card.querySelector(".anniv-brief__head")),
                    stats: Boolean(card.querySelector(".anniv-brief__stats")),
                    empty: Boolean(card.querySelector(".anniv-brief__empty")),
                    link: { w: lr.width, h: lr.height },
                    overflowX: document.documentElement.scrollWidth > window.innerWidth,
                    cardOverflow: card.scrollWidth - card.clientWidth,
                };
            });
            expect(m.height, `空态占高 ${m.height}px 应明显低于 140px（目标 ≤100px）`).toBeLessThanOrEqual(100);
            expect(m.mentions).toBe(1);
            expect(m.text).toContain(ZH["anniv.briefEmpty"]);
            expect(m.text).not.toContain(ZH["anniv.briefSub"]);
            expect(m.head).toBe(false);
            expect(m.stats).toBe(false);
            expect(m.empty).toBe(true);
            expect(m.link.h).toBeGreaterThanOrEqual(44);
            expect(m.link.w).toBeGreaterThanOrEqual(44);
            expect(m.overflowX).toBe(false);
            expect(m.cardOverflow).toBeLessThanOrEqual(1);
        } finally {
            await browser.close();
        }
    });

    browserTest("390×844 与 1440×900 非空回归：头部/统计/列表保留、标题只提一次「未来 30 天」", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ channel: "chrome", headless: true });
        try {
            for (const [width, height, mobile] of [[390, 844, true], [1440, 900, false]] as const) {
                const context = await browser.newContext({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 3 : 1 });
                const page = await context.newPage();
                await page.setContent(briefHtml(false), { waitUntil: "load" });
                await page.waitForTimeout(80);
                const m = await page.evaluate(() => {
                    const card = document.querySelector(".anniv-brief") as HTMLElement;
                    const text = (card.textContent || "").replace(/\s+/g, " ");
                    const r = card.getBoundingClientRect();
                    return {
                        height: r.height,
                        mentions: (text.match(/未来\s*30\s*天/g) || []).length,
                        hasHead: Boolean(card.querySelector(".anniv-brief__head")),
                        hasStats: Boolean(card.querySelector(".anniv-brief__stats")),
                        hasRow: Boolean(card.querySelector(".anniv-brief__row")),
                        overflowX: document.documentElement.scrollWidth > window.innerWidth,
                        cardOverflow: card.scrollWidth - card.clientWidth,
                    };
                });
                expect(m.hasHead, `${width} 非空应有头部`).toBe(true);
                expect(m.hasStats).toBe(true);
                expect(m.hasRow).toBe(true);
                expect(m.mentions).toBe(1);
                expect(m.overflowX).toBe(false);
                expect(m.cardOverflow).toBeLessThanOrEqual(1);
                expect(m.height).toBeGreaterThan(100);
            }
        } finally {
            await browser.close();
        }
    });

    browserTest("390×844 / 1440×900 快捷记一笔：4 个预设占位实测不截断（无省略裁切）", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ channel: "chrome", headless: true });
        try {
            for (const [width, height, mobile] of [[390, 844, true], [1440, 900, false]] as const) {
                const context = await browser.newContext({ viewport: { width, height }, isMobile: mobile, hasTouch: mobile, deviceScaleFactor: mobile ? 3 : 1 });
                const page = await context.newPage();
                for (const key of ["home.quickPhShopTitle", "home.quickPhFuelTitle", "home.quickPhFavorTitle", "home.quickPhMemoTitle"]) {
                    await page.setContent(quickHtml(key), { waitUntil: "load" });
                    await page.waitForTimeout(60);
                    const m = await page.evaluate(() => {
                        const input = document.querySelector(".lv-memo-input") as HTMLInputElement;
                        const cs = getComputedStyle(input);
                        const rect = input.getBoundingClientRect();
                        const contentW = input.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
                        const canvas = document.createElement("canvas");
                        const ctx = canvas.getContext("2d")!;
                        ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
                        const textW = ctx.measureText(input.placeholder).width;
                        return {
                            placeholder: input.placeholder,
                            inputW: rect.width,
                            contentW,
                            textW,
                            fontSize: cs.fontSize,
                            boxOverflow: document.documentElement.scrollWidth > window.innerWidth,
                        };
                    });
                    expect(m.textW, `${width} ${key} "${m.placeholder}" 需 ≤ 内容宽 ${m.contentW.toFixed(1)}px（实测 ${m.textW.toFixed(1)}px @ ${m.fontSize}）`).toBeLessThanOrEqual(m.contentW - 4);
                    expect(m.boxOverflow, `${width} ${key} 无横向溢出`).toBe(false);
                }
            }
        } finally {
            await browser.close();
        }
    });
});
