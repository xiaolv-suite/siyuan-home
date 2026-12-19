/**
 * 管家-06 · 台账 1440 首屏「到期」列可见性契约。
 *
 * 1) 静态：基础 `.lv-table table tbody td` 不再强制 nowrap（此前更高特异度压过 .lv-table tbody td 的换行修复），
 *    普通列允许换行，日期/到期/状态等短列保持 nowrap。
 * 2) 真实 Chrome 1440×900：8 列台账（含到期日/下次到期 + 长名称/长备注）表格不产生横向溢出，
 *    「到期日」列表头与单元格右缘都在表格容器可见范围内；窄到 1000px 面板仍不溢出；
 *    390×844 移动端卡片视图回归（表格规则不外溢到移动卡片）。
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";

const ROOT = path.resolve(__dirname, "../..");
const SCSS_PATH = path.join(ROOT, "src/styles/design-system.scss");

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

const SCSS = fs.readFileSync(SCSS_PATH, "utf8");

describe("管家-06 静态：基础表格不再压过换行修复", () => {
    it("基础 `.lv-table table { tbody td }` 规则不再声明 white-space: nowrap", () => {
        const baseStart = SCSS.indexOf(".lv-table table {");
        expect(baseStart).toBeGreaterThan(-1);
        const baseBlockEnd = SCSS.indexOf("\n  }\n", SCSS.indexOf("tbody td", baseStart));
        const block = SCSS.slice(baseStart, baseBlockEnd);
        expect(block).toMatch(/tbody td\s*\{[^}]*padding:\s*7px 16px;/);
        expect(block).not.toMatch(/tbody td\s*\{[^}]*white-space:\s*nowrap/);
        // 表头保持单行
        expect(block).toMatch(/thead th\s*\{[^}]*white-space:\s*nowrap/);
    });

    it("topic#132 换行修复与短列 nowrap 规则保留", () => {
        expect(SCSS).toMatch(/\.lv-table tbody td\s*\{\s*white-space:\s*normal;\s*overflow-wrap:\s*anywhere;\s*\}/);
        expect(SCSS).toMatch(/\.lv-table tbody td:is\(\[data-col="date"\], \[data-col="expiry"\], \[data-col="due"\], \[data-col="status"\], \[data-col="category"\], \[data-col="member"\], \.lv-check-cell, \.lv-sev-cell\)\s*\{\s*white-space:\s*nowrap;\s*overflow-wrap:\s*normal;\s*\}/);
        expect(SCSS).toContain(".lv-table-scroll-fade");
        expect(SCSS).toContain(".lv-table-scroll-hint");
    });
});

const CSS = compileCss();

interface ColumnSpec { key: string; label: string; value: string; }

const COLUMNS_FULL: ColumnSpec[] = [
    { key: "name", label: "名称", value: "港澳居民来往内地通行证（回乡证）换发" },
    { key: "category", label: "分类", value: "个人证件" },
    { key: "member", label: "成员", value: "妈妈" },
    { key: "status", label: "状态", value: "即将到期" },
    { key: "date", label: "办理日期", value: "2021-05-10" },
    { key: "expiry", label: "到期日", value: "2026-12-28" },
    { key: "due", label: "下次到期", value: "2026-12-31" },
    { key: "note", label: "备注", value: "到期前三十天准备照片与复印件，提前预约出入境大厅窗口，带上旧证与户口簿" },
];

const COLUMNS_FEW: ColumnSpec[] = [
    { key: "name", label: "名称", value: "家庭财产综合保险" },
    { key: "member", label: "成员", value: "全家" },
    { key: "status", label: "状态", value: "有效" },
    { key: "expiry", label: "到期日", value: "2026-12-20" },
    { key: "note", label: "备注", value: "续保联系业务员，比较三家报价后再决定" },
];

function fixture(columns: ColumnSpec[], rows: Array<Record<string, string>>): string {
    const head = columns.map((c) => `<th><button type="button" class="b3-button b3-button--text lv-th-sort-btn">${c.label}</button><span class="lv-col-resizer"></span></th>`).join("");
    const body = rows.map((row) => `<tr class="lv-row-link" tabindex="0">
        <td class="lv-check-cell"><input type="checkbox" class="b3-checkbox lv-checkbox-clean" aria-label="选择" /></td>
        <td class="lv-sev-cell"><button type="button" class="lv-table-open" aria-label="详情"><span class="lv-sev warn"></span></button></td>
        ${columns.map((c) => `<td class="lv-num" data-label="${c.label}" data-col="${c.key}">${row[c.key] ?? ""}</td>`).join("")}
    </tr>`).join("");
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${CSS}</style>
    <style>html,body{margin:0;height:100%}body{background:#f7f3eb}</style></head>
    <body><div class="lv-home" data-appearance="light" style="width:100%;height:844px;box-sizing:border-box;overflow:auto">
      <div class="lv-screen lv-panel-ledger" style="padding-top:0">
        <div class="lv-table-shell">
          <div class="lv-card lv-table-wrap lv-table lv-table-margin-top">
            <table>
              <thead><tr><th class="lv-check-col"><input type="checkbox" class="b3-checkbox lv-checkbox-clean" aria-label="全选" /></th><th class="lv-sev-col"></th>${head}</tr></thead>
              <tbody>${body}</tbody>
            </table>
          </div>
        </div>
      </div>
    </div></body></html>`;
}

const FULL_ROWS = [
    {
        name: "港澳居民来往内地通行证（回乡证）换发",
        category: "个人证件", member: "妈妈", status: "即将到期",
        date: "2021-05-10", expiry: "2026-12-28", due: "2026-12-31",
        note: "到期前三十天准备照片与复印件，提前预约出入境大厅窗口，带上旧证与户口簿",
    },
    {
        name: "机动车驾驶证（长期有效）", category: "个人证件", member: "爸爸", status: "有效",
        date: "2020-03-02", expiry: "2027-03-01", due: "2027-01-15", note: "体检表先在医院盖章",
    },
    {
        name: "家庭财产综合保险", category: "保险", member: "全家", status: "有效",
        date: "2025-12-20", expiry: "2026-12-20", due: "2026-12-19", note: "续保联系业务员",
    },
];

const browserTest = systemChrome() ? it : it.skip;

describe("管家-06 真实 Chrome：1440 到期列首屏可见", () => {
    browserTest("1440×900 八列台账：无横向溢出，到期日/下次到期均在容器可见范围", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ channel: "chrome", headless: true });
        try {
            const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false });
            const page = await context.newPage();
            await page.setContent(fixture(COLUMNS_FULL, FULL_ROWS), { waitUntil: "load" });
            await page.waitForTimeout(120);

            const metrics = await page.evaluate(() => {
                const wrap = document.querySelector(".lv-table-wrap") as HTMLElement;
                const wrapRect = wrap.getBoundingClientRect();
                const ths = Array.from(document.querySelectorAll("thead th"));
                const colInfo = (key: string) => {
                    const th = ths.find((el) => (el.textContent || "").includes(key === "expiry" ? "到期日" : key === "due" ? "下次到期" : key));
                    if (!th) throw new Error(`缺少表头 ${key}`);
                    const r = th.getBoundingClientRect();
                    return { left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width) };
                };
                const expiryCell = document.querySelector('tbody td[data-col="expiry"]') as HTMLElement;
                const nameCell = document.querySelector('tbody td[data-col="name"]') as HTMLElement;
                const noteCell = document.querySelector('tbody td[data-col="note"]') as HTMLElement;
                const cellRect = expiryCell.getBoundingClientRect();
                return {
                    wrapLeft: Math.round(wrapRect.left), wrapRight: Math.round(wrapRect.right),
                    wrapWidth: Math.round(wrapRect.width),
                    scrollWidth: wrap.scrollWidth, clientWidth: wrap.clientWidth,
                    overflow: wrap.scrollWidth - wrap.clientWidth,
                    expiryHead: colInfo("expiry"), dueHead: colInfo("due"),
                    expiryCellRight: Math.round(cellRect.right),
                    expiryText: expiryCell.textContent,
                    overflowX: document.documentElement.scrollWidth > window.innerWidth,
                    whiteSpace: {
                        name: getComputedStyle(nameCell).whiteSpace,
                        note: getComputedStyle(noteCell).whiteSpace,
                        expiry: getComputedStyle(expiryCell).whiteSpace,
                    },
                };
            });

            expect(metrics.overflow, `1440 表格横向溢出 ${metrics.overflow}px（${metrics.scrollWidth} vs ${metrics.clientWidth}）`).toBeLessThanOrEqual(1);
            expect(metrics.expiryHead.right).toBeLessThanOrEqual(metrics.wrapRight + 1);
            expect(metrics.expiryCellRight).toBeLessThanOrEqual(metrics.wrapRight + 1);
            expect(metrics.expiryHead.left).toBeGreaterThanOrEqual(metrics.wrapLeft - 1);
            expect(metrics.dueHead.right).toBeLessThanOrEqual(metrics.wrapRight + 1);
            expect(metrics.expiryText).toBe("2026-12-28");
            expect(metrics.whiteSpace.name).toBe("normal");
            expect(metrics.whiteSpace.note).toBe("normal");
            expect(metrics.whiteSpace.expiry).toBe("nowrap");
            expect(metrics.overflowX).toBe(false);
        } finally {
            await browser.close();
        }
    });

    browserTest("1000px 编辑器面板（1440 窗口内）与列少数据：仍不溢出，其他列不被挤坏", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ channel: "chrome", headless: true });
        try {
            const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false });
            const page = await context.newPage();

            // 模拟 SiYuan 中间编辑器列约 1000px 宽的面板
            await page.setContent(fixture(COLUMNS_FULL, FULL_ROWS), { waitUntil: "load" });
            await page.evaluate(() => {
                const home = document.querySelector(".lv-home") as HTMLElement;
                home.style.width = "1000px";
            });
            await page.waitForTimeout(80);
            const narrow = await page.evaluate(() => {
                const wrap = document.querySelector(".lv-table-wrap") as HTMLElement;
                const wrapRect = wrap.getBoundingClientRect();
                const ths = Array.from(document.querySelectorAll("thead th"));
                const expiryTh = ths.find((el) => (el.textContent || "").includes("到期日"));
                const dueTh = ths.find((el) => (el.textContent || "").includes("下次到期"));
                const nameTd = document.querySelector('tbody td[data-col="name"]') as HTMLElement;
                const expiryTd = document.querySelector('tbody td[data-col="expiry"]') as HTMLElement;
                return {
                    wrapRight: Math.round(wrapRect.right),
                    overflow: wrap.scrollWidth - wrap.clientWidth,
                    expiryRight: Math.round((expiryTh as HTMLElement).getBoundingClientRect().right),
                    expiryCellRight: Math.round(expiryTd.getBoundingClientRect().right),
                    dueRight: Math.round((dueTh as HTMLElement).getBoundingClientRect().right),
                    nameWidth: Math.round(nameTd.getBoundingClientRect().width),
                    nameHeight: Math.round(nameTd.getBoundingClientRect().height),
                    rowHeight: Math.round((nameTd.closest("tr") as HTMLElement).getBoundingClientRect().height),
                };
            });
            expect(narrow.overflow, `1000px 面板横向溢出 ${narrow.overflow}px`).toBeLessThanOrEqual(1);
            expect(narrow.expiryRight).toBeLessThanOrEqual(narrow.wrapRight + 1);
            expect(narrow.expiryCellRight).toBeLessThanOrEqual(narrow.wrapRight + 1);
            expect(narrow.dueRight).toBeLessThanOrEqual(narrow.wrapRight + 1);
            expect(narrow.nameWidth).toBeGreaterThanOrEqual(60);
            expect(narrow.nameHeight).toBeGreaterThan(20);
            expect(narrow.rowHeight).toBeGreaterThanOrEqual(34);

            // 列少数据：表格占满容器、到期列可见
            await page.setContent(fixture(COLUMNS_FEW, [{
                name: "家庭财产综合保险", member: "全家", status: "有效", expiry: "2026-12-20", note: "续保联系业务员，比较三家报价后再决定",
            }]), { waitUntil: "load" });
            await page.waitForTimeout(80);
            const few = await page.evaluate(() => {
                const wrap = document.querySelector(".lv-table-wrap") as HTMLElement;
                const wrapRect = wrap.getBoundingClientRect();
                const expiryTh = Array.from(document.querySelectorAll("thead th")).find((el) => (el.textContent || "").includes("到期日")) as HTMLElement;
                return {
                    overflow: wrap.scrollWidth - wrap.clientWidth,
                    wrapRight: Math.round(wrapRect.right),
                    expiryRight: Math.round(expiryTh.getBoundingClientRect().right),
                    tableWidth: Math.round((wrap.querySelector("table") as HTMLElement).getBoundingClientRect().width),
                    wrapWidth: Math.round(wrapRect.width),
                };
            });
            expect(few.overflow).toBeLessThanOrEqual(1);
            expect(few.expiryRight).toBeLessThanOrEqual(few.wrapRight + 1);
            expect(few.tableWidth).toBeGreaterThanOrEqual(few.wrapWidth - 2);
        } finally {
            await browser.close();
        }
    });

    browserTest("390×844 移动端：卡片容器不套用桌面表格 nowrap/换行规则", { timeout: 60_000 }, async () => {
        const browser = await chromium.launch({ channel: "chrome", headless: true });
        try {
            const context = await browser.newContext({
                viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3,
            });
            const page = await context.newPage();
            const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${CSS}</style></head>
            <body><div class="lv-home" data-appearance="light" style="width:100%;height:844px;box-sizing:border-box;overflow:auto">
              <div class="lv-screen lv-panel-ledger">
                <div class="lv-table-shell">
                  <div class="lv-card lv-table-wrap lv-table lv-table--mobile-cards lv-table-margin-top">
                    <div class="lv-ledger-cards-wrap">
                      <div class="lv-ledger-card">
                        <div class="lv-ledger-card__title">港澳居民来往内地通行证（回乡证）换发</div>
                        <div class="lv-ledger-card__meta">个人证件 · 即将到期 · 到期日 2026-12-28</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div></body></html>`;
            await page.setContent(html, { waitUntil: "load" });
            await page.waitForTimeout(100);
            const m = await page.evaluate(() => {
                const wrap = document.querySelector(".lv-table-wrap") as HTMLElement;
                const card = document.querySelector(".lv-ledger-card") as HTMLElement;
                return {
                    overflowX: document.documentElement.scrollWidth > window.innerWidth,
                    wrapOverflow: wrap.scrollWidth - wrap.clientWidth,
                    cardWidth: Math.round(card.getBoundingClientRect().width),
                    hasTable: Boolean(document.querySelector("table")),
                };
            });
            expect(m.overflowX).toBe(false);
            expect(m.cardWidth).toBeGreaterThan(280);
            expect(m.hasTable).toBe(false);
        } finally {
            await browser.close();
        }
    });
});
