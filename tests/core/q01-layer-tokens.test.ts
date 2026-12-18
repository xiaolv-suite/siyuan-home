import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("Q-01 小驴管家层级令牌统一", () => {
    it("确认框统一走 --lv-z-confirm 令牌，不再把 .b3-dialog 抬到 2000", () => {
        const dialog = read("src/libs/dialog.ts");
        expect(dialog).toContain('top.style.setProperty("z-index", "var(--lv-z-confirm, 1350)", "important")');
        expect(dialog).not.toMatch(/setProperty\("z-index",\s*"2000"/);
    });

    it("管家弹窗与实体迁移向导弹层统一使用 --lv-z-modal(1300) 令牌", () => {
        const scss = read("src/index.scss");
        expect(scss).toMatch(/\.lv-home-detail-dialog,\s*\.lv-home-dialog\s*\{[\s\S]{0,240}?z-index:\s*var\(--lv-z-modal,\s*1300\) !important;/);
        expect(scss).not.toMatch(/\.lv-home-dialog\s*\{[\s\S]{0,120}?z-index:\s*1000\s*!important;/);
        const wizard = read("src/panels/entity-migration-wizard.svelte");
        expect(wizard).toMatch(/\.lv-entity-mig-backdrop\s*\{[\s\S]{0,220}?z-index:\s*var\(--lv-z-modal,\s*1300\);/);
        expect(wizard).not.toMatch(/\.lv-entity-mig-backdrop\s*\{[\s\S]{0,120}?z-index:\s*1200;/);
    });

    it("弹层让位通知层级 200 仍低于模态 1300 / 确认框 1350，不破坏既有层叠次序", () => {
        const scss = read("src/index.scss");
        const sheetRule = scss.match(/body\.lv-home-sheet-open #lv-notice-host\s*\{\s*z-index:\s*(\d+)\s*!important;/);
        expect(sheetRule?.[1]).toBe("200");
        expect(Number(sheetRule?.[1])).toBeLessThan(1300);
        const modalToken = Number(scss.match(/\.lv-home-dialog\s*\{[\s\S]{0,240}?var\(--lv-z-modal,\s*(\d+)\)/)?.[1] ?? 0);
        const confirmToken = Number(read("src/libs/dialog.ts").match(/--lv-z-confirm,\s*(\d+)/)?.[1] ?? 0);
        expect(modalToken).toBe(1300);
        expect(confirmToken).toBe(1350);
        expect(modalToken).toBeLessThan(confirmToken);
    });
});
