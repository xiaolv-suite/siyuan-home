import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("12.40 管家 P1 复核修复（msg#20630）", () => {
    it("详情弹窗开窗动画末态不保留 transform，fixed 更多菜单按视口坐标定位", () => {
        const indexScss = read("src/index.scss");
        const keyframes = indexScss.match(/@keyframes lv-home-dialog-pop\s*\{[\s\S]*?\n\}/);
        expect(keyframes, "lv-home-dialog-pop keyframes should exist").toBeTruthy();
        const block = keyframes![0];
        expect(block).toMatch(/100%\s*\{[\s\S]*?transform:\s*none;/);
        expect(block).not.toMatch(/100%\s*\{[^}]*transform:\s*scale\(1\)\s*translateY\(0\);/);
        const drawer = read("src/core/ledger-detail-drawer.ts");
        expect(drawer).toMatch(/positionMoreMenu/);
        expect(drawer).toMatch(/window\.innerWidth/);
        expect(drawer).toMatch(/--lv-detail-more-left/);
    });

    it("列宽拖拽初始化读取 th 实际宽并统一 clamp [50,960]，aria-valuenow 不缺失", () => {
        const src = read("src/panels/screens/ledger-table.svelte");
        expect(src).toMatch(/const COL_MIN_WIDTH = 50;/);
        expect(src).toMatch(/const COL_MAX_WIDTH = 960;/);
        expect(src).toMatch(/const clampColWidth = \(width: number\) => Math\.min\(COL_MAX_WIDTH, Math\.max\(COL_MIN_WIDTH, Math\.round\(width\)\)\)/);
        expect(src).toMatch(/table\.querySelectorAll<HTMLTableCellElement>\("thead th\[data-col\]"\)/);
        expect(src).toMatch(/newWidth = clampColWidth\(startWidth \+ diff\)/);
        expect(src).toMatch(/const nextWidth = clampColWidth\(width\);/);
        expect(src).toMatch(/data-col=\{k\}/);
        expect(src).toMatch(/const displayColWidth = colWidth \?\? measuredColWidths\[k\]/);
        expect(src).toMatch(/aria-valuemin=\{COL_MIN_WIDTH\}/);
        expect(src).toMatch(/aria-valuemax=\{COL_MAX_WIDTH\}/);
        expect(src).toMatch(/aria-valuenow=\{Math\.round\(displayColWidth \?\? COL_MIN_WIDTH\)\}/);
        expect(src).not.toMatch(/aria-valuenow=\{colWidth \? Math\.round\(colWidth\) : undefined\}/);
    });
});
