import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as sass from "sass";

const ROOT = path.resolve(__dirname, "../..");

describe("Graphite Mist 家族像素对齐与布局回归守卫", () => {
    const dsScss = fs.readFileSync(path.join(ROOT, "src/styles/design-system.scss"), "utf8");
    const indexScss = fs.readFileSync(path.join(ROOT, "src/index.scss"), "utf8");
    const compiled = sass.compile(path.join(ROOT, "src/index.scss"), { style: "compressed" }).css;

    it("侧栏宽度收敛至 204px，禁用 222px", () => {
        expect(dsScss).toMatch(/\.lv-rail-nav\s*\{[\s\S]*?width:\s*204px;/);
        expect(dsScss).not.toMatch(/\.lv-rail-nav\s*\{[^}]*width:\s*222px;/);
    });

    it("全屏主标题 h1 统一固定 20px / 650（禁用 clamp 小数）且台账页补齐同级 h1 与均衡工具条", () => {
        expect(dsScss).not.toMatch(/\.lv-hero\s*\{[\s\S]*?h1\s*\{[^}]*clamp\(/);
        expect(dsScss).toMatch(/\.lv-hero\s*\{[\s\S]*?h1\s*\{[^}]*font-size:\s*20px;\s*font-weight:\s*650;/);
        expect(dsScss).toMatch(/\.lv-home-top\s*\{[\s\S]*?h1\s*\{[^}]*font-size:\s*20px;\s*font-weight:\s*650;/);
        expect(dsScss).toMatch(/\.lv-lib-head\s*\{[\s\S]*?h1\s*\{[^}]*font-size:\s*20px;\s*font-weight:\s*650;/);
        expect(dsScss).toMatch(/\.lv-ledger-head\s*\{[\s\S]*?h1\s*\{[^}]*font-size:\s*20px;\s*font-weight:\s*650;/);

        const ledgerToolbar = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger-toolbar.svelte"), "utf8");
        expect(ledgerToolbar).toContain('class="lv-ledger-head"');
        expect(ledgerToolbar).toContain("<h1>");
        expect(ledgerToolbar).not.toContain('<span class="fn__flex-1"></span>');
    });

    it("提醒筛选工具条第 2 行不再右飘（移除 .lv-hub-actions margin-left: auto）且按钮描边统一", () => {
        expect(dsScss).not.toMatch(/\.lv-hub-actions\s*\{[^}]*margin-left:\s*auto/);
        expect(dsScss).toMatch(/\.lv-toolbar\s+\.b3-button--outline\s*\{[^}]*border:\s*1px solid var\(--lv-line\);/);
        expect(dsScss).toMatch(/\.lv-member-tools\s*\{[\s\S]*?\.b3-button--outline\s*\{[^}]*border:\s*1px solid var\(--lv-line\);/);
    });

    it("主按钮统一 border-box 36px 高 / 8px 圆角，辅文提升至 >=12px（零 11px）", () => {
        expect(dsScss).toMatch(/\.lv-btn\s*\{[^}]*box-sizing:\s*border-box;\s*min-height:\s*var\(--lv-control-md\);\s*height:\s*var\(--lv-control-md\);/);
        expect(dsScss).toMatch(/&__quick-btn\s*\{[\s\S]*?box-sizing:\s*border-box;[\s\S]*?min-height:\s*var\(--lv-control-md\);\s*height:\s*var\(--lv-control-md\);\s*border-radius:\s*var\(--lv-r-2\);/);
        expect(dsScss).not.toContain("--lv-font-xs: 11px");
        expect(dsScss).not.toMatch(/font-size:\s*11(\.5)?px/);
        expect(indexScss).not.toMatch(/font-size:\s*11(\.5)?px/);
    });

    it("首页快捷 4 Tab 等宽网格 + 新手引导默认折叠紧凑 + 台账库描述 line-clamp:2 + 移动触控 >=36px", () => {
        expect(dsScss).toMatch(/\.lv-quick-mode-tabs\s*\{\s*display:\s*grid;\s*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\);/);
        const startGuide = fs.readFileSync(path.join(ROOT, "src/panels/screens/overview-start-guide.svelte"), "utf8");
        expect(startGuide).not.toMatch(/<details\s+class="lv-start-guide"\s+open\b/);
        expect(dsScss).toMatch(/\.lv-lib-mod-text[\s\S]*?line-clamp:\s*2;/);
        expect(dsScss).toMatch(/\.lv-q-tab,\s*\.lv-m-pill\s*\{\s*min-height:\s*36px\s*!important;/);
    });

    it("编译后 CSS 保持 0 :has( 与 0 blur(>=15px)", () => {
        expect(compiled).not.toContain(":has(");
        const blurs = [...compiled.matchAll(/blur\((\d+(?:\.\d+)?)px\)/g)].map((m) => Number(m[1]));
        expect(blurs.every((v) => v < 15)).toBe(true);
    });
});
