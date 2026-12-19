/**
 * topic#132 · v2026.12.22 小驴管家 WP1（HM-B1..HM-B4 / M-16）回归契约：
 * - HM-B1 移动总览首屏重排（成员单行横滑 / 提醒前 3 条前置 / 重要日子随后 / 统计一行摘要可展开 / 快捷记一笔可达）
 * - HM-B2 粗指针/≤760px 关键按钮 44px + 桌面标记已办 ≥24px
 * - HM-B3 legacy_cat_x 展示层映射「未分类」并保留原值 tooltip + 1440 到期列不裁切/有溢出提示
 * - HM-B4 引导页角色 chip ≥44px
 * - M-16 aggregateContactAnniversaries 新装默认 false + 老用户保留原值 + 迁移提示
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { defaultSettings, loadSettings, normalizeImportedSettings } from "@/core/settings";
import { displayOptLabel, isUnknownOptValue } from "@/core/format";

const ROOT = path.resolve(import.meta.dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const zh = JSON.parse(read("public/i18n/zh-CN.json"));

describe("HM-B1 移动总览首屏重排", () => {
    const overview = read("src/panels/screens/overview.svelte");
    const css = read("src/styles/design-system.scss");

    it("移动/窄容器切 compactOverview，提醒跨分组只取前 3 条", () => {
        expect(overview).toContain("MOBILE_OVERVIEW_REMINDER_LIMIT = 3");
        expect(overview).toContain("const shownSoon = $derived(compactOverview ? buckets.soon.slice(0, MOBILE_OVERVIEW_REMINDER_LIMIT)");
        expect(overview).toContain("const shownMonth = $derived(");
        expect(overview).toContain("{#each shownSoon as r (r.id)}");
        expect(overview).toContain("{#each shownMonth as r (r.id)}");
        expect(overview).toContain("root.closest<HTMLElement>(\".lv-home\")");
    });

    it("成员筛选单行横滑 + 右缘渐隐，不再多行堆叠", () => {
        expect(css).toMatch(/@mixin overview-mobile-layout[\s\S]*?\.lv-member-pills\s*\{[^}]*flex-wrap:\s*nowrap;[^}]*overflow-x:\s*auto;/);
        expect(css).toMatch(/@mixin overview-mobile-layout[\s\S]*?\.lv-member-pills\.is-overflowing\s*\{[^}]*mask-image:\s*linear-gradient\(to right/);
        expect(css).toMatch(/@mixin overview-mobile-layout[\s\S]*?\.lv-member-pills \.lv-m-pill\s*\{[^}]*flex:\s*0 0 auto;[^}]*white-space:\s*nowrap;/);
    });

    it("移动顺序：顶栏 → 提醒 → 重要日子 → 统计摘要 → 快捷记一笔 → 置顶 → 支出", () => {
        const layout = css.slice(css.indexOf("@mixin overview-mobile-layout"));
        const order = (sel: string) => {
            const m = layout.match(new RegExp(`\\.lv-home \\.lv-overview \\.${sel} \\{ order: (\\d+);`));
            return m ? Number(m[1]) : NaN;
        };
        expect(order("lv-home-top")).toBe(0);
        expect(order("lv-home-todo")).toBe(1);
        expect(order("anniv-brief")).toBe(2);
        expect(order("lv-metric-strip")).toBe(3);
        expect(order("lv-quick-add-unified")).toBe(4);
        expect(order("lv-home-pinned-sec")).toBe(5);
        expect(order("lv-spend-block")).toBe(6);
        expect(layout).toMatch(/\.lv-home-sheet,\s*\.lv-home \.lv-overview \.lv-home-main,\s*\.lv-home \.lv-overview \.lv-home-rail\s*\{\s*display: contents;/);
    });

    it("统计压成一行摘要按钮，可展开 2×2 指标；桌面保持 4 格指标带", () => {
        expect(overview).toContain('class="lv-metric-summary-toggle"');
        expect(overview).toContain("aria-expanded={metricsExpanded}");
        expect(overview).toContain('id="lv-metric-cells"');
        expect(overview).toContain("metricsExpanded = !metricsExpanded");
        expect(css).toContain(".lv-metric-cells { display: contents; }");
        expect(css).toContain(".lv-metric-summary-toggle { display: none; }");
        expect(css).toMatch(/\.lv-metric-summary-copy small\s*\{[^}]*white-space:\s*nowrap;[^}]*text-overflow:\s*ellipsis;/);
        expect(css).toMatch(/\.lv-metric-strip\.is-summary-collapsed \.lv-metric-cells\s*\{\s*display:\s*none;/);
    });

    it("快捷记一笔保持可达且不被挤出移动 DOM 顺序", () => {
        expect(css).toMatch(/\.lv-home \.lv-overview \.lv-quick-add-unified \{ order: 4;/);
        expect(overview).toContain('class="lv-rail-block lv-quick-add-unified"');
    });
});

describe("HM-B2 / HM-B4 触控目标与引导 chip", () => {
    const css = read("src/styles/design-system.scss");
    const touch = css.slice(css.indexOf("@mixin overview-touch-targets-44"));

    it("桌面标记已办勾选由 18px 提升至 24px", () => {
        expect(css).toMatch(/\.lv-todo-check\s*\{[^}]*width:\s*24px;\s*height:\s*24px;/);
    });

    it("粗指针/≤760px 关键按钮统一 44px（顶栏、成员 chip、快捷 chip、查看、完整录入、标记已办、引导 chip）", () => {
        expect(touch).toMatch(/\.lv-m-pill,\s*\.lv-home \.lv-overview \.lv-q-chip\s*\{\s*min-height:\s*44px !important;\s*min-width:\s*44px;/);
        expect(touch).toMatch(/\.lv-hero-tools-toggle,\s*\.lv-home \.lv-overview \.lv-rail-nav__sec-link,\s*\.lv-home \.lv-overview \.lv-sec-head \.lv-btn,\s*\.lv-home \.lv-overview \.lv-todo-actions \.lv-btn/);
        expect(touch).toMatch(/\.lv-overview \.lv-todo-check\s*\{[^}]*width:\s*44px;[^}]*height:\s*44px;/);
        expect(touch).toMatch(/\.lv-onboarding \.lv-rolechip\s*\{\s*min-height:\s*44px !important;\s*min-width:\s*44px;/);
        expect(touch).toMatch(/\.lv-tabbar \.lv-tabbar-actions \.lv-iconbtn\s*\{[^}]*width:\s*44px !important;[^}]*height:\s*44px !important;/);
        expect(touch).toMatch(/\.lv-start-guide__step button\s*\{\s*min-height:\s*44px;\s*min-width:\s*44px;/);
        // 现有 36px 容器规则保留（ui-graphite-mist-alignment 契约），由更高特异性的 44px 规则覆盖
        expect(css).toMatch(/\.lv-q-tab,\s*\.lv-m-pill\s*\{\s*min-height:\s*36px\s*!important;/);
        // 移动顶栏紧凑规则不再把图标按钮压回 34px
        expect(css).not.toMatch(/\.lv-tabbar-actions\s*\{[^}]*height:\s*34px;/);
    });
});

describe("HM-B3 台账展示层映射与到期列可见性", () => {
    const t = (k: string) => (k in zh ? zh[k] : k);

    it("legacy_cat_x 展示为「未分类」，已知枚举仍用 i18n 标签，原值可识别用于 tooltip", () => {
        expect(displayOptLabel(t, "category", "id")).toBe("身份证");
        expect(displayOptLabel(t, "category", "legacy_cat_x")).toBe("未分类");
        expect(displayOptLabel(t, "status", "valid")).toBe("有效");
        expect(displayOptLabel(t, "status", "legacy_status_x")).toBe("未知状态");
        expect(isUnknownOptValue(t, "category", "legacy_cat_x")).toBe(true);
        expect(isUnknownOptValue(t, "category", "id")).toBe(false);
        expect(isUnknownOptValue(t, "category", "—")).toBe(false);
    });

    it("表格/移动卡片/筛选 chips/详情抽屉展示映射，tooltip 保留原值且不删除数据", () => {
        const table = read("src/panels/screens/ledger-table.svelte");
        expect(table).toContain("displayOptLabel(t, k, rawOption)");
        expect(table).toContain("title={mappedUnknownOption ? rawOption : undefined}");
        expect(table).toContain("{displayVal}");
        const cards = read("src/panels/screens/ledger-cards.svelte");
        expect(cards).toContain("displayOptLabel(t, k, rawOption)");
        expect(cards).toContain("title={mappedUnknownOption ? rawOption : undefined}");
        const toolbar = read("src/panels/screens/ledger-toolbar.svelte");
        expect(toolbar).toContain('displayOptLabel(t, "category", catVal)');
        expect(toolbar).toContain("title={unknownCat ? catVal : undefined}");
        const drawer = read("src/core/ledger-detail-drawer.ts");
        expect(drawer).toContain("chip.textContent = displayOptLabel(t, colKey, tag);");
        expect(drawer).toContain("chip.title = tag;");
        // 导出/导入机器可读格式仍输出原值（formatLedgerCellText 保持 raw optLabel）
        const viewModel = read("src/core/ledger-view-model.ts");
        expect(viewModel).toContain("return colKey && s !== \"—\" ? optLabel(t, colKey, s) : s;");
    });

    it("1440 宽表格可收缩不裁切到期列，溢出时有渐隐与可见滚动提示", () => {
        const css = read("src/styles/design-system.scss");
        expect(css).toContain(".lv-table-shell { position: relative; min-width: 0; }");
        expect(css).toMatch(/\.lv-table tbody td\s*\{\s*white-space:\s*normal;\s*overflow-wrap:\s*anywhere;\s*\}/);
        expect(css).toContain('[data-col="expiry"]');
        expect(css).toContain(".lv-table-scroll-fade");
        expect(css).toContain(".lv-table-scroll-hint");
        const table = read("src/panels/screens/ledger-table.svelte");
        expect(table).toContain("measureTableOverflow");
        expect(table).toContain("canScrollTableRight");
        expect(table).toContain("lv-table-scroll-hint");
        expect(table).toContain("scrollTableByPage");
        for (const key of ["ledger.scrollHint", "ledger.scrollEndHint", "ledger.scrollNextCols", "ledger.scrollPrevCols"]) {
            expect(typeof zh[key]).toBe("string");
            expect(zh[key].length).toBeGreaterThan(0);
        }
    });
});

describe("M-16 aggregateContactAnniversaries 新装默认 false + 老用户迁移提示", () => {
    const pluginWithSettings = (data: unknown) => ({
        loadData: async (name: string) => (name === "settings.json" ? (data === null ? null : JSON.parse(JSON.stringify(data))) : null),
        saveData: async () => undefined,
    }) as any;

    it("defaultSettings 新装默认 false", () => {
        expect(defaultSettings().aggregateContactAnniversaries).toBe(false);
    });

    it("空存储新装 → false；老 settings.json 缺字段 → 保留旧隐式 true；显式布尔值始终尊重", async () => {
        expect((await loadSettings(pluginWithSettings(null))).aggregateContactAnniversaries).toBe(false);
        expect((await loadSettings(pluginWithSettings({ enabledModules: ["certs"], members: [] }))).aggregateContactAnniversaries).toBe(true);
        expect((await loadSettings(pluginWithSettings({ enabledModules: ["certs"], aggregateContactAnniversaries: false }))).aggregateContactAnniversaries).toBe(false);
        expect((await loadSettings(pluginWithSettings({ enabledModules: ["certs"], aggregateContactAnniversaries: true }))).aggregateContactAnniversaries).toBe(true);
    });

    it("导入旧备份缺字段走新默认 false，显式值保留", () => {
        expect(normalizeImportedSettings({ enabledModules: ["certs"] }).settings.aggregateContactAnniversaries).toBe(false);
        expect(normalizeImportedSettings({ enabledModules: ["certs"], aggregateContactAnniversaries: true }).settings.aggregateContactAnniversaries).toBe(true);
    });

    it("人脉聚合为显式 opt-in（undefined/false 均不探测），纪念日中枢展示迁移提示", () => {
        const source = read("src/core/anniversary-source.ts");
        expect(source).toContain("if (plugin.settings.aggregateContactAnniversaries !== true)");
        const hub = read("src/panels/screens/anniversary-hub.svelte");
        expect(hub).toContain("checked={plugin.settings.aggregateContactAnniversaries === true}");
        expect(hub).toContain('t("anniv.aggregateMigrateOn")');
        expect(hub).toContain('t("anniv.aggregateMigrateOff")');
        expect(typeof zh["anniv.aggregateMigrateOn"]).toBe("string");
        expect(typeof zh["anniv.aggregateMigrateOff"]).toBe("string");
    });
});
