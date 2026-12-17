/**
 * topic#116 手机端走查 C 修复契约：
 * - MC-HOME-01 新建记录软键盘遮挡（键盘-aware 弹层高度 + 聚焦字段滚动）
 * - MC-HOME-02 深色纪念日入口按钮对比度（不再回退到 #3f6b5a）
 * - MC-HOME-04 360 窄屏 KPI 副标题可换行不裁切
 * - MC-HOME-05 编辑全部空状态下拉有占位文案
 * - MC-HOME-03 首页/设置/台账库关键触控目标在移动端放大到 44px
 */
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");
const read = (rel: string) => readFileSync(path.join(ROOT, rel), "utf8");

describe("MC-HOME-01 新建记录键盘遮挡", () => {
    const src = read("src/panels/screens/ledger-record-modal.svelte");

    it("监听 visualViewport/resize 并把弹层收进可视区", () => {
        expect(src).toContain("window.visualViewport");
        expect(src).toContain('data-keyboard-open={keyboardOpen ? "true" : undefined}');
        expect(src).toMatch(/modalStyle\s*=\s*`top:\$\{[^}]+\}px;height:\$\{vh\}px;bottom:auto;`/);
        expect(src).toContain('baseViewportH - vh > 110');
    });

    it("聚焦字段滚入 .lv-record-body 可见区，关闭后恢复样式", () => {
        expect(src).toContain("scrollFocusedFieldIntoView");
        expect(src).toContain("onfocusin={() => requestAnimationFrame(() => scrollFocusedFieldIntoView())}");
        expect(src).toContain("sheetBodyEl.scrollTop +=");
        expect(src).toMatch(/keyboardOpen\s*=\s*false;\s*modalStyle\s*=\s*"";/);
    });
});

describe("MC-HOME-02 纪念日深色对比", () => {
    const src = read("src/panels/screens/anniversary-brief.svelte");

    it("入口/空态按钮与早/已完成胶囊使用数据色令牌（浅深色均 >=4.5）", () => {
        expect(src).not.toContain("var(--lv-brand");
        expect(src).toContain("var(--lv-data-2, #1f5e42)");
        expect(src).toContain("var(--lv-data-soft, #e8f0ea)");
    });
});

describe("MC-HOME-03 移动端关键触控目标", () => {
    const src = read("src/styles/design-system.scss");

    it("头部图标/标签/主按钮与台账库/设置关键操作在窄屏放大", () => {
        expect(src).toMatch(/\.lv-iconbtn\s*\{\s*min-width:\s*44px\s*!important;\s*min-height:\s*44px\s*!important;/);
        expect(src).toMatch(/\.lv-setnav__item\s*\{\s*min-height:\s*44px\s*!important;/);
        expect(src).toMatch(/\.lv-lib-mod-row \.lv-switch-btn\s*\{\s*width:\s*44px;\s*height:\s*26px;/);
        expect(src).toMatch(/\.lv-lib-open-btn\s*\{\s*min-height:\s*44px\s*!important;/);
        expect(src).toMatch(/\.b3-switch\s*\{\s*width:\s*44px\s*!important;\s*height:\s*24px\s*!important;/);
    });
});

describe("MC-HOME-04 360 KPI 副标题不裁切", () => {
    const src = read("src/styles/design-system.scss");

    it("窄容器允许 KPI 副标题换行", () => {
        expect(src).toMatch(/@container lv-home \(max-width: 380px\)\s*\{\s*\.lv-home \.lv-metric-cell small\s*\{[^}]*white-space:\s*normal;[^}]*overflow:\s*visible;/s);
    });

    it("窄容器副标题均衡换行避免「保/单」「备/选」孤字", () => {
        expect(src).toMatch(/@container lv-home \(max-width: 380px\)\s*\{\s*\.lv-home \.lv-metric-cell small\s*\{[^}]*white-space:\s*normal;[^}]*overflow:\s*visible;[^}]*text-wrap:\s*balance;/s);
    });
});

describe("topic#132 管家手机首页纪念日空态收紧", () => {
    const src = read("src/panels/screens/anniversary-brief.svelte");

    it("0 条纪念日不渲染三零统计，空态压缩视觉行高但保留 44px 命中区", () => {
        expect(src).toMatch(/\{#if entries\.length > 0\}\s*<div class="anniv-brief__stats">/);
        expect(src).toMatch(/\.anniv-brief__empty\s*\{[^}]*padding:\s*2px 0 0;[^}]*margin-top:\s*6px;/s);
        expect(src).toMatch(/\.anniv-brief__empty \.anniv-link\s*\{[^}]*min-height:\s*44px;[^}]*margin-block:\s*-10px;/s);
    });
});

describe("MC-HOME-05 空状态下拉占位", () => {
    it("buildSelectEditor 支持空选项占位文案", () => {
        const src = read("src/core/select-options.ts");
        expect(src).toContain('addOption("", opts.placeholder ?? "")');
        const form = read("src/core/record-form.ts");
        expect(form).toContain("capture.selectOptional");
    });
});
