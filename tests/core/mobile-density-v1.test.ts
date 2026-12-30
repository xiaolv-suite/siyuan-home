/**
 * topic#151 移动端空间与密度规范 v1（管家）回归门禁：
 * - 静态：新规则只追加在 src/index.scss 末尾的 @media (max-width:640px) 作用域，token/关键选择器/单行底栏/去双计齐全，无 <12px 字号、无旧拉伸写法；不修改 design-system.scss 旧契约原句。
 * - 真实计算（Playwright，有系统 Chrome 时运行）：390×844 关键高度/字号/单行/透明外扩 44 命中；1440×900 桌面保持原值。
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";

const ROOT = path.resolve(__dirname, "../..");
const INDEX_SCSS = path.join(ROOT, "src/index.scss");
const DESIGN_SCSS = path.join(ROOT, "src/styles/design-system.scss");
const indexSrc = fs.readFileSync(INDEX_SCSS, "utf8");
const designSrc = fs.readFileSync(DESIGN_SCSS, "utf8");
const marker = indexSrc.indexOf("topic#151 移动端空间与密度规范 v1（管家）");
const block = marker >= 0 ? indexSrc.slice(indexSrc.lastIndexOf("/*", marker)) : "";
const BRIEF_STYLE = /<style>([\s\S]*?)<\/style>/.exec(fs.readFileSync(path.join(ROOT, "src/panels/screens/anniversary-brief.svelte"), "utf8"))?.[1] || "";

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

const CSS = sass.compile(INDEX_SCSS, { style: "expanded", quietDeps: true }).css;

describe("topic#151 移动端密度 v1 · 静态门禁", () => {
    it("只在 src/index.scss 末尾以 @media (max-width:640px) 追加覆盖块，不动共享 kit / 旧契约原句", () => {
        expect(marker).toBeGreaterThan(0);
        const clean = block.replace(/\/\*[\s\S]*?\*\//g, "").trim();
        expect(clean.startsWith("@media (max-width: 640px) {")).toBe(true);
        // 旧契约原句保留在 design-system.scss（topic#70 / mobile-sheet-layer / a11y 等测试依赖）
        expect(designSrc).toMatch(/\.lv-capture-sheet \.lv-event-subnav\s*\{[\s\S]*?grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
        expect(designSrc).toMatch(/\.lv-capture-sheet \.lv-event-subbtn:last-child:nth-child\(odd\)\s*\{[^}]*grid-column:\s*1 \/ -1/);
        expect(designSrc).toMatch(/\.lv-modal \.lv-capture-sheet \.lv-sheet-foot\s*\{[^}]*flex-wrap:\s*wrap/);
        expect(designSrc).toContain(".lv-home .lv-overview .lv-quick-add-unified .lv-st-input { min-height: 44px; box-sizing: border-box; }");
    });

    it("§3.2 移动 token 齐备（只挂管家根作用域，不污染 :root）且全部字号 ≥12px", () => {
        for (const token of [
            "--lv-m-gutter: 12px;",
            "--lv-m-section: 8px;",
            "--lv-m-card-pad: 10px 12px;",
            "--lv-m-card-pad-sm: 8px 10px;",
            "--lv-m-inner: 6px;",
            "--lv-m-inline: 8px;",
            "--lv-m-hit: 44px;",
            "--lv-m-control: 44px;",
            "--lv-m-btn: 36px;",
            "--lv-m-chip: 34px;",
            "--lv-m-fs-meta: 12px;",
            "--lv-m-fs-body: 13px;",
            "--lv-m-fs-input: 16px;",
            "--lv-m-fs-title: 15px;",
            "--lv-m-fs-page: 18px;",
            "--lv-m-r-card: 12px;",
            "--lv-m-r-ctl: 10px;",
        ]) {
            expect(block, `token ${token}`).toContain(token);
        }
        expect(block).toMatch(/\.lv-home,\s*\n\s*\.lv-home-dialog,\s*\n\s*\.b3-dialog--lvmobile\s*\{/);
        expect(block).not.toMatch(/(^|\n)\s*:root\s*\{/);
        const sizes = [...block.matchAll(/font-size:\s*([\d.]+)px/g)].map((m) => Number(m[1]));
        expect(sizes.length).toBeGreaterThan(4);
        for (const size of sizes) expect(size).toBeGreaterThanOrEqual(12);
    });

    it("§3.4 管家清单规则齐全：sec-head/todo/quick-add/pinned/capture-sheet 横滚/单行底栏/热区透明外扩", () => {
        // 顶栏/副题单行省略、成员胶囊 32px 视觉 + 44px 透明外扩（topic#203 · 孙堃 msg#23143 / 12.65 残存修复）
        expect(block).toMatch(/\.lv-home \.lv-overview \.lv-home-top p\s*\{[^}]*-webkit-line-clamp:\s*1/);
        expect(block).toMatch(/\.lv-home \.lv-overview \.lv-member-pills \.lv-m-pill\s*\{[^}]*height:\s*32px;[^}]*min-height:\s*32px !important;[^}]*min-width:\s*44px/);
        expect(block).toMatch(/\.lv-home \.lv-overview \.lv-member-pills \.lv-m-pill::after\s*\{[^}]*height:\s*var\(--lv-m-hit, 44px\)/);
        // 区块头单行 + 34 视觉 / 44 外扩
        expect(block).toMatch(/\.lv-home \.lv-overview \.lv-sec-head__actions\s*\{[^}]*flex-wrap:\s*nowrap/);
        expect(block).toMatch(/\.lv-home \.lv-overview \.lv-sec-head \.lv-btn\s*\{[^}]*height:\s*34px;[^}]*min-height:\s*34px !important/);
        expect(block).toMatch(/\.lv-home \.lv-overview \.lv-sec-head \.lv-btn::after\s*\{[^}]*top:\s*50%;[^}]*height:\s*var\(--lv-m-hit, 44px\);[^}]*transform:\s*translateY\(-50%\)/);
        // 空态去双计（覆盖内联 padding）
        expect(block).toMatch(/\.lv-home \.lv-overview \.lv-home-todo > :not\(\.lv-sec-head\):not\(\.lv-todo-rows\):not\(\.lv-todo-list\)\s*\{[^}]*padding-top:\s*0 !important;[^}]*padding-bottom:\s*0 !important/);
        // 快捷预设单行横滚 + 视觉 34 / 外扩 44
        expect(block).toMatch(/\.lv-home \.lv-overview \.lv-quick-preset-chips\s*\{[^}]*flex-wrap:\s*nowrap;[^}]*height:\s*44px/);
        expect(block).toMatch(/\.lv-home \.lv-overview \.lv-quick-preset-chips \.lv-q-chip\s*\{[^}]*height:\s*var\(--lv-m-chip, 34px\);[^}]*min-height:\s*var\(--lv-m-chip, 34px\) !important/);
        expect(block).toMatch(/\.lv-home \.lv-overview \.lv-quick-preset-chips \.lv-q-chip::after\s*\{[^}]*top:\s*50%;[^}]*height:\s*var\(--lv-m-hit, 44px\);[^}]*transform:\s*translateY\(-50%\)/);
        // 5 类带 1px 边框的 34px 视觉控件统一用真实 44px 绝对高度（border-box 的 padding-box 内 -5px 只有 42px，禁止回归）
        expect(block).not.toMatch(/inset:\s*-5px 0/);
        expect((block.match(/height:\s*var\(--lv-m-hit, 44px\)/g) || []).length).toBeGreaterThanOrEqual(5);
        for (const cls of [".lv-sec-head .lv-btn", ".lv-q-chip", ".lv-event-subbtn", ".lv-pill-chip", ".lv-dt-chip"]) {
            expect(block, `${cls}::after 必须显式 44px 高度`).toMatch(new RegExp(`${cls.replace(/\./g, "\\.")}::after\\s*\\{[^}]*height:\\s*var\\(--lv-m-hit, 44px\\)`));
        }
        expect((block.match(/left:\s*-1px;\s*right:\s*-1px/g) || []).length).toBeGreaterThanOrEqual(5);
        // 快速记录：子分类单行横滚、字段两列 flex、底栏单行（取消/继续/关闭三键同排）
        expect(block).toMatch(/\.lv-home \.lv-modal \.lv-capture-sheet \.lv-event-subnav\s*\{[^}]*display:\s*flex;[^}]*flex-wrap:\s*nowrap;[^}]*height:\s*44px/);
        expect(block).toMatch(/\.lv-home \.lv-modal \.lv-capture-sheet \.lv-event-subbtn\s*\{[^}]*height:\s*var\(--lv-m-chip, 34px\)/);
        expect(block).toMatch(/\.lv-home \.lv-modal \.lv-capture-sheet \.lv-frow\s*\{[^}]*display:\s*flex;[^}]*flex-wrap:\s*nowrap;[^}]*min-height:\s*44px/);
        expect(block).toMatch(/\.lv-home \.lv-modal \.lv-capture-sheet \.lv-frow > :is\(select\.b3-select, input\.b3-text-field\)[^{]*\{[^}]*height:\s*44px;[^}]*min-height:\s*44px/);
        expect(block).toMatch(/\.lv-home \.lv-modal \.lv-capture-sheet \.lv-sheet-foot\s*\{[^}]*flex-wrap:\s*nowrap/);
        expect(block).toMatch(/\.lv-home \.lv-modal \.lv-capture-sheet \.lv-sheet-foot > \.lv-btn:not\(\.primary\):not\(\.ghost\)\s*\{[^}]*order:\s*2;[^}]*flex:\s*1 1 0/);
        expect(block).toMatch(/\.lv-home \.lv-modal \.lv-capture-sheet \.lv-sheet-foot > \.lv-btn\.primary\s*\{[^}]*order:\s*3;[^}]*flex:\s*1\.15 1 0/);
        // 新块不出现旧拉伸写法
        expect(block).not.toMatch(/grid-column:\s*1\s*\/\s*-1/);
        expect(block).not.toMatch(/flex:\s*1 1 100%/);
        // 编译产物包含覆盖块（后加载输出）
        expect(CSS).toContain(".lv-home .lv-overview .lv-quick-preset-chips .lv-q-chip {");
        expect(CSS).toContain(".lv-home .lv-modal .lv-capture-sheet .lv-sheet-foot {");
    });
});

const browserTest = systemChrome() ? it : it.skip;

function fixture(kind: "today" | "quick"): string {
    const today = `<div class="lv-home" style="width:100%;height:100%;box-sizing:border-box;overflow:auto"><div class="lv-screen"><div class="lv-overview">
      <div class="lv-home-top"><div><h1>今日管家</h1><p>2026 年 12 月 20 日 · 距离 30 天内有 3 件事要处理，还有 2 项待确认</p></div>
        <div class="lv-home-top__right"><div class="lv-member-pills is-overflowing" role="group"><button type="button" class="lv-m-pill on">全部</button><button type="button" class="lv-m-pill">爸爸</button><button type="button" class="lv-m-pill">妈妈</button><button type="button" class="lv-m-pill">宝宝</button><button type="button" class="lv-m-pill">爷爷</button></div>
          <div class="lv-tools-popover"><button type="button" class="lv-btn ghost sm lv-hero-tools-toggle">实用工具</button></div></div></div>
      <div class="lv-metric-strip is-summary-collapsed"><button type="button" class="lv-metric-summary-toggle"><span class="lv-metric-summary-copy"><b>本周摘要</b><small>3 项将到期 · 本月家庭支出 ¥2,180</small></span></button><div class="lv-metric-cells"></div></div>
      <section class="anniv-brief is-empty" aria-label="重要日子"><div class="anniv-brief__empty"><span>未来 30 天没有重要日子，去记一个吧</span><button type="button" class="anniv-link">添加重要日子</button></div></section>
      <div class="lv-home-sheet"><div class="lv-home-main">
        <div class="lv-home-todo"><div class="lv-sec-head"><div class="lv-sec-head__left"><b>最近要处理的事</b><span>还有 3 件待办，按到期顺序排列</span></div><div class="lv-sec-head__actions"><button type="button" class="lv-btn ghost sm"><span>查看全部记录</span></button></div></div>
          <div style="padding:16px 0;font-size:13px;color:var(--lv-tx-3);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><span>目前没有需要马上处理的事，先歇一会儿</span></div></div>
        <div class="lv-home-pinned-sec"><div class="lv-sec-head"><div class="lv-sec-head__left"><b>常用台账</b><span>点一下就能记一笔</span></div><button type="button" class="lv-btn ghost sm">调整置顶</button></div>
          <div class="lv-pinned-grid"><div class="lv-pinned-card"><button type="button" class="lv-pinned-card__open"><b>证件管理</b><small>点击查看明细</small></button><div class="lv-pinned-card__top"><span class="lv-pinned-ic">I</span><button type="button" class="lv-pill-badge lv-pill-badge--warn lv-pinned-card__drill">2 待办</button></div></div></div></div>
      </div><aside class="lv-home-rail"><div class="lv-rail-block lv-quick-add-unified" id="lv-quick-add-box"><div class="lv-rail-title"><b>随手记一笔</b><button type="button" class="lv-rail-nav__sec-link">完整录入</button></div>
        <div class="lv-quick-preset-chips" role="group"><button type="button" class="lv-q-chip on">采购</button><button type="button" class="lv-q-chip">日用品</button><button type="button" class="lv-q-chip">日常</button><button type="button" class="lv-q-chip">加油</button><button type="button" class="lv-q-chip">人情</button><button type="button" class="lv-q-chip">便签</button></div>
        <div class="lv-quick-form"><div class="lv-quick-inline-row"><input type="text" class="lv-st-input lv-memo-input" placeholder="例如：午餐外卖 / 买菜"><input type="number" class="lv-st-input lv-quick-amt-input" placeholder="¥ 金额"></div><button type="button" class="lv-btn primary">记到「采购」</button></div></div></aside></div>
    </div></div></div>`;
    const quick = `<div class="lv-home" style="width:100%;height:100%;box-sizing:border-box;overflow:hidden"><div class="lv-mask open"></div><div class="lv-modal open" role="dialog" aria-modal="true"><div class="lv-sheet lv-capture-sheet">
      <div class="lv-sheet-head"><b class="lv-sheet-title">记一笔</b><span class="fn__flex-1"></span><button type="button" class="b3-button b3-button--text">打开台账</button><button type="button" class="lv-iconbtn">×</button></div>
      <div class="lv-sheet-body lv-cap-body"><div class="lv-capture-mode-bar"><button type="button" class="lv-capture-mode-btn active"><span>事件</span></button><button type="button" class="lv-capture-mode-btn"><span>台账</span></button></div>
        <div class="lv-event-subnav" role="tablist"><button type="button" class="lv-event-subbtn active">加油/充电</button><button type="button" class="lv-event-subbtn">健康体征</button><button type="button" class="lv-event-subbtn">家务打卡</button><button type="button" class="lv-event-subbtn">购物清单</button><button type="button" class="lv-event-subbtn">随手便签</button></div>
        <div class="lv-event-card">
          <div class="lv-frow"><label for="lv-fuel-veh">选择车辆</label><select id="lv-fuel-veh" class="b3-select"><option>家用车 · 苏A·12345</option></select></div>
          <div class="lv-frow"><label for="lv-unit-price">单价</label><input id="lv-unit-price" class="b3-text-field" type="number" placeholder="例如：7.68"></div>
          <div class="lv-frow"><span class="lv-frow-label">油品</span><div class="lv-pill-chips"><button type="button" class="b3-chip lv-pill-chip b3-chip--primary">92#</button><button type="button" class="b3-chip lv-pill-chip">95#</button><button type="button" class="b3-chip lv-pill-chip">98#</button><button type="button" class="b3-chip lv-pill-chip">0#</button></div></div>
          <div class="lv-frow"><label for="lv-fuel-amount">金额</label><div class="lv-col-stretch"><input id="lv-fuel-amount" class="b3-text-field" type="number" placeholder="例如：300"><div class="lv-dt-quick-bar" style="margin-top:5px;display:flex;flex-wrap:wrap;gap:5px;"><button type="button" class="b3-chip lv-dt-chip">¥100</button><button type="button" class="b3-chip lv-dt-chip">¥200</button><button type="button" class="b3-chip lv-dt-chip">¥300</button><button type="button" class="b3-chip lv-dt-chip">¥500</button></div></div></div>
          <div class="lv-frow"><span class="lv-frow-label">是否加满</span><label class="lv-checkbox-label"><input type="checkbox"><b>已加满</b><span class="lv-caption">加满后自动按金额与里程计算油耗</span></label></div>
        </div></div>
      <div class="lv-sheet-foot"><button type="button" class="b3-button b3-button--cancel">取消</button><span class="fn__flex-1"></span><button type="button" class="lv-btn">保存并继续</button><button type="button" class="lv-btn primary">保存并关闭</button></div>
    </div></div></div>`;
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${CSS}</style><style>${BRIEF_STYLE}</style><style>html,body{margin:0;height:100%;background:var(--lv-canvas,#f6f7fb)}</style></head><body>${kind === "today" ? today : quick}</body></html>`;
}

async function pageData(page: import("playwright").Page) {
    return await page.evaluate(() => {
        const q = (sel: string) => document.querySelector(sel) as HTMLElement | null;
        const box = (sel: string) => {
            const el = q(sel); if (!el) return null;
            const r = el.getBoundingClientRect(); const cs = getComputedStyle(el);
            return { w: +r.width.toFixed(1), h: +r.height.toFixed(1), x: +r.left.toFixed(1), y: +r.top.toFixed(1), fs: cs.fontSize, minH: cs.minHeight, display: cs.display, wrap: cs.flexWrap, order: cs.order, pos: cs.position };
        };
        const hit = (sel: string) => {
            const el = q(sel); if (!el) return null;
            const r = el.getBoundingClientRect();
            const a = getComputedStyle(el, "::after");
            const aOn = a.content && a.content !== "none" && a.content !== "normal";
            const effW = Math.max(r.width, aOn ? parseFloat(a.width) || 0 : 0);
            const effH = Math.max(r.height, aOn ? parseFloat(a.height) || 0 : 0);
            const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
            // 按真实有效盒边缘内 0.5px 探针：44px 有效区探到 ±21.5px（不是估算的 ±20px）
            const dx = Math.min(effW, 44) / 2 - 0.5;
            const dy = Math.min(effH, 44) / 2 - 0.5;
            const points: Array<[number, number]> = [[cx, cy], [cx, cy - dy], [cx, cy + dy], [cx - dx, cy], [cx + dx, cy], [cx - 14, cy - 14], [cx + 14, cy - 14], [cx - 14, cy + 14], [cx + 14, cy + 14]];
            return points.map(([x, y]) => { const h = document.elementFromPoint(x, y); return h === el || Boolean(h && el.contains(h)); });
        };
        const after = (sel: string) => {
            const el = q(sel); if (!el) return null;
            const a = getComputedStyle(el, "::after"); const r = el.getBoundingClientRect();
            return { content: a.content, top: a.top, bottom: a.bottom, left: a.left, right: a.right, inset: a.inset, pos: a.position, transform: a.transform, pseudoW: parseFloat(a.width) || 0, pseudoH: parseFloat(a.height) || 0, elemH: +r.height.toFixed(1) };
        };
        return {
            overflowX: document.documentElement.scrollWidth > innerWidth + 1,
            top: box(".lv-home-top"),
            h1: box(".lv-home-top h1"),
            todo: box(".lv-home-todo"),
            secBtn: box(".lv-sec-head .lv-btn"),
            secBtnAfter: after(".lv-sec-head .lv-btn"),
            secBtnHit: hit(".lv-sec-head .lv-btn"),
            pill: box(".lv-m-pill"),
            pillAfter: after(".lv-m-pill"),
            pillHit: hit(".lv-m-pill"),
            qchip: box(".lv-q-chip"),
            qchipAfter: after(".lv-q-chip"),
            qchipHit: hit(".lv-q-chip"),
            quickChips: box(".lv-quick-preset-chips"),
            quickInput: box(".lv-memo-input"),
            anniv: box(".anniv-brief"),
            metric: box(".lv-metric-strip"),
            pinOpen: box(".lv-pinned-card__open"),
            pinDrill: box(".lv-pinned-card__drill"),
            sheet: box(".lv-capture-sheet"),
            sheetHead: box(".lv-sheet-head"),
            subnav: box(".lv-event-subnav"),
            subbtn: box(".lv-event-subbtn"),
            subbtnAfter: after(".lv-event-subbtn"),
            subbtnHit: hit(".lv-event-subbtn"),
            frow: box(".lv-frow"),
            frowLabel: box(".lv-frow > label"),
            frowSelect: box(".lv-frow > .b3-select"),
            frowInput: box(".lv-frow > .b3-text-field"),
            pillChip: box(".lv-pill-chip"),
            pillChipAfter: after(".lv-pill-chip"),
            pillChipHit: hit(".lv-pill-chip"),
            dtChip: box(".lv-dt-chip"),
            dtChipAfter: after(".lv-dt-chip"),
            dtChipHit: hit(".lv-dt-chip"),
            dtBar: box(".lv-dt-quick-bar"),
            checkboxLabel: box(".lv-checkbox-label"),
            checkboxCaption: box(".lv-checkbox-label .lv-caption"),
            foot: box(".lv-sheet-foot"),
            cancel: box(".lv-sheet-foot > .b3-button--cancel"),
            cont: box(".lv-sheet-foot > .lv-btn:not(.primary)"),
            primary: box(".lv-sheet-foot > .lv-btn.primary"),
            footSpacer: box(".lv-sheet-foot > .fn__flex-1"),
        };
    });
}

describe("topic#151 移动端密度 v1 · 真实计算门禁（Playwright）", () => {
    browserTest("390×844：今日页密度目标达成（top≤110、todo≤80、metric≤56、anniv 40–50、胶囊 34+外扩 44 命中）", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
            const page = await ctx.newPage();
            await page.setContent(fixture("today"), { waitUntil: "load" });
            await page.waitForTimeout(80);
            const m = await pageData(page);
            expect(m.overflowX).toBe(false);
            expect(m.top!.h).toBeLessThanOrEqual(110);
            expect(m.h1!.fs).toBe("18px");
            expect(m.todo!.h).toBeLessThanOrEqual(80);
            expect(m.secBtn!.h).toBe(34);
            expect(m.secBtnAfter!.pseudoH).toBeGreaterThanOrEqual(44);
            expect(m.secBtnAfter!.pseudoW).toBeGreaterThanOrEqual(44);
            expect(m.secBtnHit!.every(Boolean)).toBe(true);
            // topic#203 · 孙堃 msg#23143 / 12.65 残存修复：成员筛选胶囊视觉收到 32px，::after 保留 44px 透明热区
            expect(m.pill!.h).toBe(32);
            expect(m.pillAfter!.pseudoH).toBeGreaterThanOrEqual(44);
            expect(m.pillAfter!.pseudoW).toBeGreaterThanOrEqual(44);
            expect(m.pillHit!.every(Boolean)).toBe(true);
            expect(m.qchip!.h).toBe(34);
            expect(m.qchipAfter!.pseudoH).toBeGreaterThanOrEqual(44);
            expect(m.qchipAfter!.pseudoW).toBeGreaterThanOrEqual(44);
            expect(m.qchipHit!.every(Boolean)).toBe(true);
            expect(m.quickChips!.h).toBe(44);
            expect(m.quickInput!.h).toBe(44);
            expect(m.metric!.h).toBeLessThanOrEqual(56);
            expect(m.anniv!.h).toBeGreaterThanOrEqual(40);
            expect(m.anniv!.h).toBeLessThanOrEqual(50);
            expect(m.pinDrill!.h).toBeGreaterThanOrEqual(44);
            expect(m.pinOpen!.h).toBeGreaterThanOrEqual(38);
            expect(await page.evaluate(() => Array.from(document.querySelectorAll("body *")).filter((el) => el.childElementCount === 0 && (el.textContent || "").trim()).map((el) => parseFloat(getComputedStyle(el).fontSize)).filter((n) => Number.isFinite(n)).every((n) => n >= 12))).toBe(true);
            await ctx.close();
        } finally { await browser.close(); }
    });

    browserTest("390×844：快速记录子分类单行横滚 44、字段 44、底栏单行 65、无溢出、热区 44 命中", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
            const page = await ctx.newPage();
            await page.setContent(fixture("quick"), { waitUntil: "load" });
            await page.waitForTimeout(80);
            const m = await pageData(page);
            expect(m.overflowX).toBe(false);
            expect(m.sheetHead!.h).toBeLessThanOrEqual(56);
            expect(m.subnav!.display).toBe("flex");
            expect(m.subnav!.wrap).toBe("nowrap");
            expect(m.subnav!.h).toBe(44);
            expect(m.subbtn!.h).toBe(34);
            expect(m.subbtnAfter!.pseudoH).toBeGreaterThanOrEqual(44);
            expect(m.subbtnAfter!.pseudoW).toBeGreaterThanOrEqual(44);
            expect(m.subbtnHit!.every(Boolean)).toBe(true);
            expect(m.frow!.display).toBe("flex");
            expect(m.frow!.wrap).toBe("nowrap");
            expect(m.frow!.h).toBe(44);
            expect(m.frowLabel!.w).toBe(84);
            expect(m.frowSelect!.h).toBe(44);
            expect(m.frowInput!.h).toBe(44);
            expect(m.pillChip!.h).toBe(34);
            expect(m.pillChipAfter!.pseudoH).toBeGreaterThanOrEqual(44);
            expect(m.pillChipAfter!.pseudoW).toBeGreaterThanOrEqual(44);
            expect(m.pillChipHit!.every(Boolean)).toBe(true);
            expect(m.dtChip!.h).toBe(34);
            expect(m.dtChipAfter!.pseudoH).toBeGreaterThanOrEqual(44);
            expect(m.dtChipAfter!.pseudoW).toBeGreaterThanOrEqual(44);
            expect(m.dtChipHit!.every(Boolean)).toBe(true);
            expect(m.dtBar!.h).toBe(44);
            expect(m.checkboxLabel!.w).toBeGreaterThan(160);
            expect(m.checkboxCaption!.w).toBeGreaterThan(80);
            expect(m.foot!.wrap).toBe("nowrap");
            expect(m.foot!.h).toBeLessThanOrEqual(70);
            expect(m.footSpacer!.display).toBe("none");
            expect(m.cancel!.h).toBeGreaterThanOrEqual(44);
            expect(m.cont!.h).toBeGreaterThanOrEqual(44);
            expect(m.primary!.h).toBeGreaterThanOrEqual(44);
            expect(m.cancel!.order).toBe("1");
            expect(m.cont!.order).toBe("2");
            expect(m.primary!.order).toBe("3");
            expect(Math.abs(m.cancel!.y - m.primary!.y)).toBeLessThanOrEqual(1);
            await ctx.close();
        } finally { await browser.close(); }
    });

    browserTest("1440×900 桌面回归：密度块不生效（原始桌面尺寸/换行保留）", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ headless: true });
        try {
            const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
            const page = await ctx.newPage();
            await page.setContent(fixture("today"), { waitUntil: "load" });
            await page.waitForTimeout(80);
            const t = await pageData(page);
            expect(t.overflowX).toBe(false);
            expect(t.h1!.fs).toBe("20px");
            expect(t.qchip!.h).not.toBe(34);
            expect(t.pill!.h).not.toBe(44);
            expect(t.secBtn!.h).not.toBe(34);
            expect(t.quickInput!.h).not.toBe(44);
            expect(t.qchipAfter!.content === "none" || t.qchipAfter!.content === "normal").toBe(true);
            await page.setContent(fixture("quick"), { waitUntil: "load" });
            await page.waitForTimeout(80);
            const q = await pageData(page);
            expect(q.overflowX).toBe(false);
            expect(q.subnav!.h).not.toBe(44);
            expect(q.subbtn!.h).not.toBe(34);
            expect(q.frow!.display).not.toBe("flex");
            expect(q.frowInput!.h).not.toBe(44);
            expect(q.cont!.order).toBe("0");
            expect(q.primary!.order).toBe("0");
            await ctx.close();
        } finally { await browser.close(); }
    });
});
