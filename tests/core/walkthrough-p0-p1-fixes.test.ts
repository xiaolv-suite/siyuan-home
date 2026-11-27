import { describe, it, expect, vi, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { bindDialogA11y } from "@/core/dialog-a11y";
import { openLedgerDetailDrawer } from "@/core/ledger-detail-drawer";
import { renderDrawerEditMode } from "@/core/drawer-actions";
import { buildOverviewQuickRepairPlan, computeOverviewFinancialSummary } from "@/core/overview-view-model";
import { HOUSE_SCHEMA, FAVORS_SCHEMA } from "@/core/schema-catalog";
import { defaultSettings } from "@/core/settings";

const ROOT = path.resolve(__dirname, "../..");

describe("小驴管家真核走查 P0/P1 专项回归", () => {
    const origDoc = (globalThis as any).document;

    afterEach(() => {
        (globalThis as any).document = origDoc;
    });

    it("【P0-1】详情抽屉编辑态点「取消」仅退回查看态，不再被 bindDialogA11y 自动销毁弹窗", async () => {
        const makeDomEl = (tag = "div") => {
            const attrs: Record<string, string> = {};
            const classes = new Set<string>();
            const clickListeners: Array<() => void> = [];
            const el: any = {
                tagName: tag.toUpperCase(),
                id: "",
                className: "",
                hidden: false,
                disabled: false,
                textContent: "",
                style: {},
                dataset: {},
                children: [] as any[],
                onclick: null as null | (() => void),
                setAttribute(k: string, v: string) { attrs[k] = v; },
                getAttribute(k: string) { return attrs[k] ?? null; },
                hasAttribute(k: string) { return Object.prototype.hasOwnProperty.call(attrs, k); },
                removeAttribute(k: string) { delete attrs[k]; },
                appendChild(c: any) { this.children.push(c); return c; },
                append(...args: any[]) { this.children.push(...args); },
                addEventListener(ev: string, fn: any) {
                    if (ev === "click") clickListeners.push(fn);
                },
                removeEventListener: vi.fn(),
                querySelector: vi.fn(() => null),
                querySelectorAll: vi.fn(() => []),
                focus: vi.fn(),
                click() {
                    this.onclick?.();
                    for (const fn of clickListeners) fn();
                },
                classList: {
                    add: (...ns: string[]) => ns.forEach((n) => classes.add(n)),
                    toggle: (n: string, force?: boolean) => {
                        const next = force === undefined ? !classes.has(n) : force;
                        if (next) classes.add(n);
                        else classes.delete(n);
                        return next;
                    },
                    contains: (n: string) => classes.has(n),
                },
            };
            return el;
        };

        const closeBtn = makeDomEl("button");
        closeBtn.id = "lv-detail-close";
        closeBtn.className = "b3-button b3-button--cancel";
        closeBtn.setAttribute("data-lv-skip-auto-close", "1");

        const editBtn = makeDomEl("button");
        editBtn.id = "lv-detail-edit";
        const bodyEl = makeDomEl("div");
        bodyEl.id = "lv-detail-body";
        const moreEl = makeDomEl("details");

        const originalDestroy = vi.fn();
        const dlg: any = {
            destroy: originalDestroy,
            element: {
                isConnected: true,
                classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn() },
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                querySelector: vi.fn((sel: string) => {
                    if (sel === "#lv-detail-close") return closeBtn;
                    if (sel === "#lv-detail-edit") return editBtn;
                    if (sel === "#lv-detail-body") return bodyEl;
                    if (sel === ".lv-detail-more") return moreEl;
                    return makeDomEl("button");
                }),
                querySelectorAll: vi.fn((sel: string) => {
                    if (sel.includes(".b3-button--cancel")) return [closeBtn];
                    return [];
                }),
            },
        };

        (globalThis as any).document = {
            activeElement: null,
            createElement: vi.fn((tag: string) => makeDomEl(tag)),
        };

        bindDialogA11y({ dlg, defaultFocus: "#lv-detail-close" });

        // 模拟进入编辑态：renderDrawerEditMode 绑定 cancel.onclick = onCancel
        const onCancel = vi.fn();
        renderDrawerEditMode({
            body: bodyEl,
            dlg,
            row: { itemID: "r1", cells: {} },
            ref: { avId: "av1", columns: { name: "k-name" } },
            active: "certs",
            schemaCols: [{ key: "name", type: "text" }],
            plugin: { settings: { members: [] }, runtime: {} },
            t: (k) => k,
            rawFromValueFn: () => "",
            showMessageFn: vi.fn(),
            onCancel,
            onReload: async () => undefined,
        });
        await new Promise((r) => setTimeout(r, 20));

        // 点取消按钮：仅触发 onCancel，绝不触发 dlg.destroy！
        closeBtn.click();
        expect(onCancel).toHaveBeenCalledTimes(1);
        expect(originalDestroy).not.toHaveBeenCalled();

        // 验证 openLedgerDetailDrawer 源码模板确实在 #lv-detail-close 上标记了 data-lv-skip-auto-close="1"
        const drawerSrc = fs.readFileSync(path.join(ROOT, "src/core/ledger-detail-drawer.ts"), "utf8");
        expect(drawerSrc).toContain('id="lv-detail-close" data-lv-skip-auto-close="1"');
        expect(typeof openLedgerDetailDrawer).toBe("function");
    });

    it("【P0-2】首页「人情/维修」严格对位 house/favors 合法 Schema，绝不注入 date/amount 脏列且月度汇总准确", async () => {
        const houseKeys = new Set(HOUSE_SCHEMA.columns.map((c) => c.key));
        const favorsKeys = new Set(FAVORS_SCHEMA.columns.map((c) => c.key));

        const repairPlan = buildOverviewQuickRepairPlan("更换厨房净水器 RO 滤芯", 280, "王师傅", "2026-11-27");
        expect(repairPlan.moduleId).toBe("house");
        for (const k of Object.keys(repairPlan.fields)) {
            expect(houseKeys.has(k), `house illegal field: ${k}`).toBe(true);
        }
        expect(repairPlan.fields).not.toHaveProperty("date");
        expect(repairPlan.fields).not.toHaveProperty("amount");
        expect(repairPlan.fields).toEqual({
            category: "maintenance_h",
            pay_day: "2026-11-27",
            note: "¥280 · 王师傅",
        });

        const favorPlan = buildOverviewQuickRepairPlan("张三婚礼随礼", 500, "张三", "2026-11-27");
        expect(favorPlan.moduleId).toBe("favors");
        for (const k of Object.keys(favorPlan.fields)) {
            expect(favorsKeys.has(k), `favors illegal field: ${k}`).toBe(true);
        }
        expect(favorPlan.fields).toEqual({
            date: "2026-11-27",
            direction: "out",
            amount: 500,
            person: "张三",
        });

        // 验证 computeOverviewFinancialSummary 能从合法 house 列（pay_day + note）准确统计本月支出
        const summary = await computeOverviewFinancialSummary(
            {
                settings: {
                    ...defaultSettings(),
                    dbRefs: {
                        house: {
                            avId: "av-h",
                            columns: { name: "ch-n", category: "ch-cat", pay_day: "ch-pd", note: "ch-note" },
                        },
                    },
                },
            },
            {
                now: new Date(2026, 10, 27),
                renderLedgerFn: async () => ({
                    rows: [
                        {
                            itemID: "h-repair-1",
                            cells: {
                                "ch-n": { type: "text", text: { content: "更换滤芯" } },
                                "ch-pd": { type: "date", date: { content: new Date("2026-11-27").getTime() } },
                                "ch-note": { type: "text", text: { content: "¥280 · 王师傅" } },
                            },
                        },
                        {
                            itemID: "h-repair-old",
                            cells: {
                                "ch-n": { type: "text", text: { content: "上月维修" } },
                                "ch-pd": { type: "date", date: { content: new Date("2026-10-15").getTime() } },
                                "ch-note": { type: "text", text: { content: "¥150" } },
                            },
                        },
                    ],
                }),
                loadRowLogsFn: async () => ({}),
            },
        );
        expect(summary.houseMonthCost).toBe(280);
    });

    it("【P0-3 & P0-4 & P1】车辆抽屉跨列全宽、模态视口固定、深浅对比度与组件守卫检查", () => {
        const indexScss = fs.readFileSync(path.join(ROOT, "src/index.scss"), "utf8");
        const dsScss = fs.readFileSync(path.join(ROOT, "src/styles/design-system.scss"), "utf8");
        const compiled = sass.compile(path.join(ROOT, "src/index.scss"), { style: "compressed" }).css;

        // P0-3: 车辆摘要头/页签/分栏全宽跨列
        expect(indexScss).toContain("> .lv-drawer-summary-head");
        expect(indexScss).toContain("> .lv-drawer-tabs");
        expect(indexScss).toContain("> #lv-detail-pane-core");
        expect(indexScss).toContain("> #lv-detail-pane-history");

        // P0-4: .lv-home.lv-tab 外层不滚 + .lv-mask/.lv-modal 视口固定
        expect(indexScss).toMatch(/&\.lv-tab\s*\{[\s\S]*?overflow:\s*hidden/);
        expect(dsScss).toMatch(/\.lv-mask\s*\{\s*position:\s*fixed;\s*inset:\s*0;/);
        expect(dsScss).toMatch(/\.lv-modal\s*\{\s*position:\s*fixed;\s*inset:\s*0;/);

        // P1: --lv-tx-3 调深至 >= 4.5:1，.lv-rail-nav 使用 var(--lv-rail)
        expect(dsScss).toContain("--lv-tx-3: #5a6275;");
        expect(dsScss).toMatch(/\.lv-rail-nav\s*\{[\s\S]*?background:\s*var\(--lv-rail\);/);
        expect(compiled).not.toContain(":has(");

        // P1: overview 访客守卫、tools 菜单无障碍/关闭、fuel 校验与不吞错误、onDestroy 清理
        const overviewSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/overview.svelte"), "utf8");
        expect(overviewSrc).toContain('if (isGuest || plugin.runtime?.guestModeActive)');
        expect(overviewSrc).toContain('role="menuitem"');
        expect(overviewSrc).toContain("handleToolsKeydown");
        expect(overviewSrc).toContain("handleToolsPointerDown");
        expect(overviewSrc).toContain('t("home.quickTitleRequired")');
        expect(overviewSrc).not.toContain('ensureModuleTargetRef(plugin, "vehicles").catch(() => undefined)');
        expect(overviewSrc).toContain("onDestroy(");

        // P1: ledger schemaIssues 消费与 createNonDestructiveTypedColumn 接线
        const ledgerSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger.svelte"), "utf8");
        const bannerSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger-missing-cols-banner.svelte"), "utf8");
        expect(ledgerSrc).toContain("createNonDestructiveTypedColumn");
        expect(ledgerSrc).toContain("ref?.schemaIssues");
        expect(bannerSrc).toContain("lv-schema-drift-banner");

        // P2: quick-capture Tab 环包含 textarea；ledger-toolbar 清理定时器
        const captureSrc = fs.readFileSync(path.join(ROOT, "src/panels/quick-capture.svelte"), "utf8");
        const toolbarSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger-toolbar.svelte"), "utf8");
        expect(captureSrc).toContain("textarea");
        expect(toolbarSrc).toContain("onDestroy(");
    });
});
