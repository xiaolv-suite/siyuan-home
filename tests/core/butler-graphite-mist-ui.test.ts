import { describe, it, expect, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import {
    DEFAULT_PINNED_MODULES,
    computeLibraryGroups,
    isLedgerPinned,
    resolvePinnedLedgers,
    toggleModuleEnabled,
    togglePinnedLedger,
} from "@/core/navigation-prefs";
import {
    bucketUpcomingReminders,
    computeOverviewFinancialSummary,
    formatCnyCompact,
} from "@/core/overview-view-model";
import { loadSettings, normalizeImportedSettings, defaultSettings } from "@/core/settings";
import { isDrawerFieldEmpty, openLedgerDetailDrawer } from "@/core/ledger-detail-drawer";
import type { HomeSettings, Reminder } from "@/types";

const ROOT = path.resolve(__dirname, "../..");

describe("小驴管家「风格 A · 石墨清雾」三层减负 UI 重构专项回归", () => {
    it("1. 导航去重与移动端 4 项底部导航：消除桌面顶部重复 lv-tabs，保留 4 项触控底栏", () => {
        const tabPanel = fs.readFileSync(path.join(ROOT, "src/panels/tab-panel.svelte"), "utf8");
        const railNav = fs.readFileSync(path.join(ROOT, "src/panels/tab-rail-nav.svelte"), "utf8");

        expect(tabPanel).not.toContain('class="lv-tabs"');
        expect(tabPanel).toContain("lv-tabbar--slim");
        expect(tabPanel).toContain("lv-mobile-bottom-nav");
        expect(tabPanel).toContain('id: "overview"');
        expect(tabPanel).toContain('id: "ledger"');
        expect(tabPanel).toContain('id: "capture"');
        expect(tabPanel).toContain('id: "library"');

        expect(railNav).toContain("nav.quickEntry");
        expect(railNav).toContain("nav.todayButler");
        expect(railNav).toContain("nav.pinnedTitle");
        expect(railNav).toContain("nav.browseByScene");
        expect(railNav).toContain("nav.libraryEntry");
    });

    it("2. 常用台账钉选/取消钉选与 settings.ts 持久化往返", async () => {
        const s: HomeSettings = {
            ...defaultSettings(),
            enabledModules: ["members", "certs", "insurance", "assets-real", "memberships", "vehicles", "medicine"],
        };

        // 未显式配置时按默认推荐置顶
        const initialPins = resolvePinnedLedgers(s);
        expect(initialPins).toEqual(DEFAULT_PINNED_MODULES);
        expect(isLedgerPinned(s, "certs")).toBe(true);
        expect(isLedgerPinned(s, "medicine")).toBe(false);

        // 钉选 medicine，取消钉选 insurance
        togglePinnedLedger(s, "medicine");
        expect(s.pinnedLedgers).toContain("medicine");
        togglePinnedLedger(s, "insurance");
        expect(s.pinnedLedgers).not.toContain("insurance");
        expect(isLedgerPinned(s, "insurance")).toBe(false);

        // members (alwaysOn) 不可被钉选
        togglePinnedLedger(s, "members");
        expect(s.pinnedLedgers).not.toContain("members");

        // settings.ts loadSettings & normalizeImportedSettings 完整保留并去重过滤非法 id
        const fakePlugin: any = {
            loadData: async () => ({
                ...s,
                pinnedLedgers: ["certs", "medicine", "certs", "members", "nonexistent_mod"],
            }),
            saveData: async () => undefined,
        };
        const loaded = await loadSettings(fakePlugin);
        expect(loaded.pinnedLedgers).toEqual(["certs", "medicine"]);

        const imported = normalizeImportedSettings({
            enabledModules: ["members", "certs", "vehicles"],
            pinnedLedgers: ["vehicles", "certs", "members", "unknown_x"],
        });
        expect(imported.settings.pinnedLedgers).toEqual(["vehicles", "certs"]);
    });

    it("3. 台账库按需开启/收起隐藏绝不删除 dbRefs 数据，且去除内部开发状态词", () => {
        const s: HomeSettings = {
            ...defaultSettings(),
            enabledModules: ["members", "certs", "vehicles"],
            pinnedLedgers: ["certs", "vehicles"],
            dbRefs: {
                vehicles: { docId: "doc-v", avId: "av-v", columns: { name: "c-name" } },
            },
        };

        // 关闭 vehicles：仅移出 enabledModules 与 pinnedLedgers，100% 保留 dbRefs！
        const resOff = toggleModuleEnabled(s, "vehicles");
        expect(resOff).toEqual({ enabled: false, changed: true });
        expect(s.enabledModules).not.toContain("vehicles");
        expect(s.pinnedLedgers).not.toContain("vehicles");
        expect(s.dbRefs.vehicles?.avId).toBe("av-v");

        // 重新开启 vehicles：原样恢复，不丢数据
        const resOn = toggleModuleEnabled(s, "vehicles");
        expect(resOn).toEqual({ enabled: true, changed: true });
        expect(s.enabledModules).toContain("vehicles");

        // alwaysOn 模块 (members) 不可关闭
        const resMembers = toggleModuleEnabled(s, "members");
        expect(resMembers).toEqual({ enabled: true, changed: false });
        expect(s.enabledModules).toContain("members");

        // 6 大生活场景分组检索与筛选
        const zh = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
        const en = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/en.json"), "utf8"));
        const t = (k: string) => zh[k] ?? k;

        const disabledGroups = computeLibraryGroups({
            enabledModules: ["members", "certs"],
            filter: "disabled",
            t,
        });
        expect(disabledGroups.some((g) => g.modules.some((m) => m.id === "vehicles"))).toBe(true);
        expect(disabledGroups.some((g) => g.modules.some((m) => m.id === "certs"))).toBe(false);

        const searchGroups = computeLibraryGroups({
            enabledModules: ["members", "certs"],
            query: "药箱",
            t,
        });
        expect(searchGroups).toHaveLength(1);
        expect(searchGroups[0].modules.map((m) => m.id)).toContain("medicine");

        // 去除内部开发状态术语（含设置页生态联动 badge 文案）
        const userStatusKeys = ["ready", "skeleton", "planned", "status.planned", "status.skeleton", "settings.ecoPlanned"];
        for (const key of userStatusKeys) {
            expect(zh[key], `zh[${key}]`).toBeTruthy();
            expect(en[key], `en[${key}]`).toBeTruthy();
            expect(zh[key], `zh[${key}]`).not.toMatch(/核心成熟|开发中|规划中/);
            expect(en[key], `en[${key}]`).not.toMatch(/\b(Planned|WIP)\b/i);
        }
        expect(zh["settings.ecoPlanned"]).toBe("按需开启");
        expect(en["settings.ecoPlanned"]).toBe("Available on demand");
    });

    it("4. 首页 65/35 区块分桶（已临期/14天内 vs 本月到期）与真实财务资产汇总", async () => {
        const reminders: Reminder[] = [
            { id: "r1", moduleId: "certs", ruleKey: "expiry", rowId: "1", title: "宽带续费", dueDate: "2026-12-02", daysLeft: 5, level: "soon", memberId: "m1" },
            { id: "r2", moduleId: "vehicles", ruleKey: "expiry", rowId: "2", title: "车险到期", dueDate: "2026-12-09", daysLeft: 12, level: "soon", memberId: "m1" },
            { id: "r3", moduleId: "medicine", ruleKey: "expiry", rowId: "3", title: "布洛芬效期", dueDate: "2026-12-15", daysLeft: 18, level: "lead", memberId: "m2" },
            { id: "r4", moduleId: "certs", ruleKey: "expiry", rowId: "4", title: "护照换发", dueDate: "2026-12-25", daysLeft: 28, level: "lead", memberId: "m1" },
            { id: "r5", moduleId: "insurance", ruleKey: "expiry", rowId: "5", title: "远期保单", dueDate: "2027-03-01", daysLeft: 95, level: "later", memberId: "m1" },
        ];

        const buckets = bucketUpcomingReminders(reminders);
        expect(buckets.soon.map((r) => r.id)).toEqual(["r1", "r2"]);
        expect(buckets.month.map((r) => r.id)).toEqual(["r3", "r4"]);
        expect(buckets.due30Count).toBe(4);
        expect(buckets.due7Count).toBe(1);
        expect(buckets.overdueCount).toBe(0);

        const m2Buckets = bucketUpcomingReminders(reminders.filter((r) => r.memberId === "m2"));
        expect(m2Buckets.soon).toHaveLength(0);
        expect(m2Buckets.month.map((r) => r.id)).toEqual(["r3"]);

        // 财务汇总纯读取聚合（assets-real + memberships + insurance + vehicles rowlogs + house）
        const summary = await computeOverviewFinancialSummary(
            {
                settings: {
                    ...defaultSettings(),
                    dbRefs: {
                        "assets-real": { avId: "av-a", columns: { name: "ca-n", amount: "ca-a", status: "ca-s" } },
                        memberships: { avId: "av-m", columns: { name: "cm-n", amount: "cm-a", cycle: "cm-c", status: "cm-s" } },
                        insurance: { avId: "av-i", columns: { name: "ci-n", premium: "ci-p", pay_cycle: "ci-c", status: "ci-s" } },
                        vehicles: { avId: "av-v", columns: { name: "cv-n" } },
                        house: { avId: "av-h", columns: { name: "ch-n", amount: "ch-a", cycle: "ch-c" } },
                    },
                },
            },
            {
                now: new Date(2026, 10, 27),
                renderLedgerFn: async (avId) => {
                    if (avId === "av-a") {
                        return {
                            rows: [
                                { itemID: "a1", cells: { "ca-n": { type: "text", text: { content: "电脑" } }, "ca-a": { type: "number", number: { content: 15000, isNotEmpty: true } } } },
                            ],
                        };
                    }
                    if (avId === "av-m") {
                        return {
                            rows: [
                                { itemID: "m1", cells: { "cm-n": { type: "text", text: { content: "宽带" } }, "cm-a": { type: "number", number: { content: 199, isNotEmpty: true } }, "cm-c": { type: "select", select: { content: "month" } } } },
                            ],
                        };
                    }
                    if (avId === "av-i") {
                        return {
                            rows: [
                                { itemID: "i1", cells: { "ci-n": { type: "text", text: { content: "车险" } }, "ci-p": { type: "number", number: { content: 4800, isNotEmpty: true } }, "ci-c": { type: "select", select: { content: "year" } } } },
                            ],
                        };
                    }
                    if (avId === "av-v") {
                        return { rows: [{ itemID: "v1", cells: {} }] };
                    }
                    if (avId === "av-h") {
                        return {
                            rows: [
                                { itemID: "h1", cells: { "ch-n": { type: "text", text: { content: "物业" } }, "ch-a": { type: "number", number: { content: 320, isNotEmpty: true } }, "ch-c": { type: "select", select: { content: "month" } } } },
                            ],
                        };
                    }
                    return { rows: [] };
                },
                loadRowLogsFn: async () => ({
                    "av-v|v1": {
                        fuelings: [{ date: "2026-11-08", amount: 360 }],
                        chargings: [{ date: "2026-11-21", amount: 40 }],
                    },
                }),
            },
        );

        expect(summary.loaded).toBe(true);
        expect(summary.assetTotalAmount).toBe(15000);
        expect(summary.assetCount).toBe(1);
        expect(summary.insuranceCount).toBe(1);
        expect(summary.insuranceMonthCost).toBe(400);
        expect(summary.subscriptionMonthCost).toBe(199);
        expect(summary.vehicleMonthCost).toBe(400);
        expect(summary.houseMonthCost).toBe(320);
        expect(summary.monthlyVehicleAndSubTotal).toBe(599);
        expect(formatCnyCompact(148000)).toBe("¥14.8 万");
    });

    it("5. 详情抽屉 2 分区（核心信息 / 关联记录与附件）与未填空白字段自动折起", async () => {
        expect(isDrawerFieldEmpty("", "点击填写")).toBe(true);
        expect(isDrawerFieldEmpty("—", "点击填写")).toBe(true);
        expect(isDrawerFieldEmpty("点击填写", "点击填写")).toBe(true);
        expect(isDrawerFieldEmpty("主卧书柜", "点击填写")).toBe(false);

        const created: any[] = [];
        const makeEl = (tag = "div") => {
            const classes = new Set<string>();
            const el: any = {
                tagName: tag.toUpperCase(),
                id: "",
                className: "",
                innerHTML: "",
                textContent: "",
                dataset: {},
                style: {},
                children: [] as any[],
                attributes: {} as Record<string, string>,
                onclick: null as any,
                appendChild(c: any) { this.children.push(c); return c; },
                append(...args: any[]) { this.children.push(...args); },
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                setAttribute(k: string, v: string) { this.attributes[k] = v; },
                getAttribute(k: string) { return this.attributes[k]; },
                removeAttribute: vi.fn(),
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
            created.push(el);
            return el;
        };

        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = { createElement: vi.fn((tag: string) => makeEl(tag)) };

        const bodyEl = makeEl("div");
        bodyEl.id = "lv-detail-body";

        class TestDialog {
            element: any;
            destroy = vi.fn();
            constructor() {
                this.element = makeEl("div");
                this.element.querySelector = vi.fn((sel: string) => {
                    if (sel === "#lv-detail-body") return bodyEl;
                    return makeEl("button");
                });
                this.element.querySelectorAll = vi.fn(() => []);
            }
        }

        try {
            await openLedgerDetailDrawer({
                row: {
                    itemID: "row-1",
                    cells: {
                        c_name: { type: "text", text: { content: "普通护照" } },
                        c_loc: { type: "text", text: { content: "" } },
                        c_note: { type: "text", text: { content: "" } },
                    },
                },
                ref: {
                    avId: "av-certs",
                    columns: { name: "c_name", location: "c_loc", note: "c_note" },
                },
                active: "certs",
                plugin: {
                    settings: { dbRefs: {}, members: [] },
                    schemaCatalog: {
                        certs: {
                            columns: [
                                { key: "name", type: "text" },
                                { key: "location", type: "text" },
                                { key: "note", type: "text" },
                            ],
                        },
                    },
                    runtime: {},
                },
                t: (k: string) => {
                    const dict: Record<string, string> = {
                        "ledger.detailEmpty": "点击填写",
                        "drawer.tabCore": "核心信息",
                        "drawer.tabHistory": "关联记录与附件",
                        "drawer.emptyFoldTitle": "补充字段（${n} 项未填写，已自动收起）",
                        "drawer.emptyFoldExpand": "展开补录",
                        "drawer.emptyFoldCollapse": "收起",
                    };
                    return dict[k] ?? k;
                },
                DialogCls: TestDialog as any,
                showMessageFn: vi.fn(),
                renderLedgerAllFn: vi.fn().mockResolvedValue({ complete: true, rows: [] }),
                cellTextFn: (cell: any) => cell?.text?.content || "",
                openNewRecordFn: vi.fn(),
                onReload: vi.fn().mockResolvedValue(undefined),
            });

            const foldBtn = created.find((e) => e.className === "lv-empty-fold-btn");
            expect(foldBtn).toBeDefined();
            expect(foldBtn.innerHTML).toContain("2 项未填写，已自动收起");

            const emptyList = created.find((e) => e.className.includes("lv-empty-fold-list"));
            expect(emptyList).toBeDefined();
            expect(emptyList.className).toContain("lv-drawer-pane--hidden");

            const coreTab = created.find((e) => e.dataset?.dtab === "core");
            const historyTab = created.find((e) => e.dataset?.dtab === "history");
            expect(coreTab?.textContent).toBe("核心信息");
            expect(historyTab?.textContent).toBe("关联记录与附件");

            const paneHistory = created.find((e) => e.id === "lv-detail-pane-history");
            expect(paneHistory.classList.contains("lv-drawer-pane--hidden")).toBe(true);
            historyTab.onclick();
            expect(paneHistory.classList.contains("lv-drawer-pane--hidden")).toBe(false);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("6. 编译后 CSS 保持 0 :has() / 0 blur>=15px / 0 裸 :root 规则", () => {
        const compiled = sass.compile(path.join(ROOT, "src/index.scss")).css;
        expect(compiled).not.toContain(":has(");
        expect(compiled).not.toMatch(/^\s*:root\s*\{/m);
        for (const m of compiled.matchAll(/blur\(\s*(\d+(?:\.\d+)?)px\s*\)/g)) {
            expect(Number(m[1])).toBeLessThan(15);
        }
        // 包含「风格 A · 石墨清雾」核心样式类
        expect(compiled).toContain(".lv-metric-strip");
        expect(compiled).toContain(".lv-home-sheet");
        expect(compiled).toContain(".lv-lib-groups");
        expect(compiled).toContain(".lv-empty-fold-btn");
    });
});
