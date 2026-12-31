import { describe, it, expect, vi, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as sass from "sass";
import { setTransport } from "@/core/siyuan";
import { buildFavorsReport } from "@/core/favors";
import { installLvKitEncryptionFixture } from "../helpers/lv-kit-encryption-fixture";
import { calculateAssetValuationStats } from "@/core/valuation";
import { calculateSubscriptionStats } from "@/core/subscriptions";
import { calculateMediaReport } from "@/core/media";
import { matchHouseContracts } from "@/core/contracts";
import { checkBookmarksHealth } from "@/core/bookmarks";
import { cellValue } from "@/core/avcell";
import { computeLedgerNumericSummary, formatLedgerCellText } from "@/core/ledger-view-model";
import { calculateVehicleCostSummary, calculateMaintenanceStats } from "@/core/vehicle";
import { calculateAssetDepreciation } from "@/core/depreciation";
import { calculateNextRecurrenceDate, localDateKey, nextOccurrence } from "@/core/hub/rule";
import { parseExpenseAmountText } from "@/core/ledger-modals";
import { calculateExpenseTrend, calculateFixedVsVariable } from "@/core/expense-trend";
import { evaluateBudgetUsage } from "@/core/budget-limit";
import { NavigationController } from "@/core/hub/navigation-controller";
import { LaunchpadController } from "@/core/hub/launchpad-controller";
import { isAiConfigured } from "@/core/micro-decomposition";
import { registerPluginEntrypoints } from "@/core/plugin-entrypoints";
import {
    DiaryShardWriteError,
    recordHighFrequencyDiaryEvent,
    deleteDiaryEventWithTombstone,
    resolveTargetDailyNoteDoc,
    type SiyuanDiaryTransport,
} from "@/core/diary-envelope";
import { appendRecentRowLogToDailyNote } from "@/core/doc-sync";
import { runEightStateMigration, extractLegacyMigrationRows } from "@/core/migration-v2";
import { saveQuickVitalRecord } from "@/core/quick-event-saver";
import * as ecosystemBridgeKit from "@/libs/ecosystem-bridge-kit";

vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));

import LvHomePlugin from "@/index";

const ROOT = path.resolve(__dirname, "../..");

describe("R9 全生态盲区补查 — 小驴管家全量修复回归守卫", () => {
    afterEach(() => {
        setTransport(undefined);
        vi.restoreAllMocks();
        delete (globalThis as any).document;
        delete (globalThis as any).window;
        delete (globalThis as any).MutationObserver;
    });

    it("[P0-R9-HOME-1] @media print 严格限定在 .lv-home 及管家弹窗内，绝不泄露全局 button/.b3-dialog/.b3-snackbar", () => {
        const compiled = sass.compile(path.join(ROOT, "src/index.scss")).css;
        const printBlocks = [...compiled.matchAll(/@media print\s*\{([\s\S]*?)\n\}/g)].map((m) => m[1]);
        expect(printBlocks.length).toBeGreaterThan(0);
        const printCss = printBlocks.join("\n");

        // 绝不允许顶层裸 button / .b3-dialog / .b3-mask / .b3-snackbar / .filters / .b3-text-field / .b3-select
        expect(printCss).not.toMatch(/(?:^|\}|\n)\s*button\s*(?:,|\{)/);
        expect(printCss).not.toMatch(/(?:^|\}|\n)\s*\.b3-dialog\s*(?:,|\{)/);
        expect(printCss).not.toMatch(/(?:^|\}|\n)\s*\.b3-mask\s*(?:,|\{)/);
        expect(printCss).not.toMatch(/(?:^|\}|\n)\s*\.b3-snackbar\s*(?:,|\{)/);
        expect(printCss).not.toMatch(/(?:^|\}|\n)\s*\.filters\s*(?:,|\{)/);
        expect(printCss).toContain(".lv-home button");
        expect(printCss).toContain(".lv-home-dialog");
    });

    it("[P1-R9-HOME-1] body 级弹窗与详情抽屉扩展类已从 .lv-home 解套至 .lv-home-dialog 等作用域并支持 390px 折叠", () => {
        const compiled = sass.compile(path.join(ROOT, "src/index.scss")).css;
        for (const cls of [
            ".lv-metric-grid-3",
            ".lv-metric-grid-4",
            ".lv-notice-card",
            ".lv-ecard-member-card",
            ".lv-dialog-row",
            ".lv-domain-sec",
            ".lv-vehicle-log-row",
            ".lv-detail-actions",
        ]) {
            expect(compiled).toMatch(new RegExp(`\\.lv-home-dialog[^\\{]*${cls.replace(".", "\\.")}`));
        }
        expect(compiled).toContain("@media (max-width: 480px)");
        expect(compiled).toMatch(/\.lv-home-dialog[^\{]*\.lv-metric-grid-4/);
    });

    it("[P1-R9-HOME-2] AV 日期毫秒时间戳与 mSelect 数组兼容（人情/估值/订阅/影音/合同/书签）", async () => {
        const ts2026 = new Date(2026, 4, 15).getTime(); // 2026-05-15
        const ts2025 = new Date(2025, 0, 10).getTime(); // 2025-01-10

        // 1. favors
        const favorReport = buildFavorsReport(
            [{
                itemID: "f1",
                cells: {
                    c_date: { type: "date", date: { content: ts2026, isNotEmpty: true } },
                    c_dir: { type: "select", mSelect: [{ content: "in" }] },
                    c_person: { type: "text", text: { content: "张三" } },
                    c_cat: { type: "select", mSelect: [{ content: "wedding" }] },
                    c_amt: { type: "number", number: { content: 800 } },
                },
            }],
            { date: "c_date", direction: "c_dir", person: "c_person", category: "c_cat", amount: "c_amt" },
            2026,
        );
        expect(favorReport.totalIn).toBe(800);
        expect(favorReport.availableYears).toContain(2026);

        // 2. valuation (disposed via mSelect excluded + date ms triggers depreciation)
        const valReport = calculateAssetValuationStats(
            [
                {
                    itemID: "a1",
                    cells: {
                        c_name: { type: "block", block: { content: "笔记本" } },
                        c_status: { type: "select", mSelect: [{ content: "inuse" }] },
                        c_cat: { type: "select", mSelect: [{ content: "electronics" }] },
                        c_amt: { type: "number", number: { content: 10000 } },
                        c_date: { type: "date", date: { content: ts2025, isNotEmpty: true } },
                    },
                },
                {
                    itemID: "a2",
                    cells: {
                        c_name: { type: "block", block: { content: "旧手机" } },
                        c_status: { type: "select", mSelect: [{ content: "disposed" }] },
                        c_amt: { type: "number", number: { content: 5000 } },
                    },
                },
            ],
            { name: "c_name", status: "c_status", category: "c_cat", amount: "c_amt", date: "c_date" },
        );
        expect(valReport.activeItems).toBe(1);
        expect(valReport.disposedItems).toBe(1);
        expect(valReport.depreciationEligibleCount).toBe(1);
        expect(valReport.totalDepreciationNetValue).toBeGreaterThan(0);

        // 3. subscriptions (m_expired via mSelect excluded + month via mSelect annualized x12)
        const subStats = calculateSubscriptionStats(
            [
                {
                    itemID: "s1",
                    cells: {
                        c_name: { type: "text", text: { content: "云盘" } },
                        c_status: { type: "select", mSelect: [{ content: "active" }] },
                        c_cycle: { type: "select", mSelect: [{ content: "month" }] },
                        c_amt: { type: "number", number: { content: 20 } },
                        c_next: { type: "date", date: { content: ts2026, isNotEmpty: true } },
                    },
                },
                {
                    itemID: "s2",
                    cells: {
                        c_name: { type: "text", text: { content: "已退" } },
                        c_status: { type: "select", mSelect: [{ content: "m_expired" }] },
                        c_cycle: { type: "select", mSelect: [{ content: "month" }] },
                        c_amt: { type: "number", number: { content: 50 } },
                    },
                },
            ],
            { name: "c_name", status: "c_status", cycle: "c_cycle", amount: "c_amt", next_pay: "c_next" },
        );
        expect(subStats.activeCount).toBe(1);
        expect(subStats.totalAnnualCost).toBe(240);
        expect(subStats.items[0].nextPay).toBe("2026-05-15");

        // 4. media (date ms + mSelect status/category)
        const mediaReport = calculateMediaReport(
            [{
                itemID: "m1",
                cells: {
                    c_name: { type: "text", text: { content: "三体" } },
                    c_date: { type: "date", date: { content: ts2026, isNotEmpty: true } },
                    c_cat: { type: "select", mSelect: [{ content: "book" }] },
                    c_sta: { type: "select", mSelect: [{ content: "done" }] },
                    c_rat: { type: "number", number: { content: 9.5 } },
                },
            }],
            { name: "c_name", date: "c_date", category: "c_cat", status: "c_sta", rating: "c_rat" },
            2026,
        );
        expect(mediaReport.doneCount).toBe(1);
        expect(mediaReport.availableYears).toContain(2026);

        // 5. contracts (date ms expiry + mSelect category)
        const matchedContracts = matchHouseContracts(
            { itemID: "h1", cells: { h_name: { type: "text", text: { content: "阳光花园" } } } },
            { name: "h_name" },
            [{
                itemID: "c1",
                cells: {
                    c_name: { type: "text", text: { content: "阳光花园物业" } },
                    c_cat: { type: "select", mSelect: [{ content: "property" }] },
                    c_exp: { type: "date", date: { content: ts2026, isNotEmpty: true } },
                },
            }],
            { name: "c_name", category: "c_cat", expiry: "c_exp" },
            "2026-05-01",
        );
        expect(matchedContracts[0].expiry).toBe("2026-05-15");
        expect(matchedContracts[0].daysLeft).toBe(14);

        // 6. bookmarks (mSelect category)
        const bmHealth = await checkBookmarksHealth(
            [{
                itemID: "b1",
                cells: {
                    c_name: { type: "text", text: { content: "SiYuan" } },
                    c_url: { type: "url", url: { content: "https://b3log.org" } },
                    c_cat: { type: "select", mSelect: [{ content: "tools" }] },
                },
            }],
            { name: "c_name", url: "c_url", category: "c_cat" },
            async () => ({ ok: true, status: 200 }),
        );
        expect(bmHealth.items[0].category).toBe("tools");
    });

    it("[P1-R9-HOME-3] 周期月末31/2-29保真不退化 + 到期当天留待办 + 预算退款抵扣/科学计数法 + 移动端防错跳", async () => {
        // 1. 31 号经 2 月后不退化为 28 号
        const jan31 = new Date(2026, 0, 31);
        const mar01 = new Date(2026, 2, 1);
        expect(localDateKey(calculateNextRecurrenceDate(jan31, "month", { today: mar01, anchor: "due" }))).toBe("2026-03-31");

        // 2/29 闰日经平年 2 月后 2028 年恢复 2/29
        const leap24 = new Date(2024, 1, 29);
        const feb28_2028 = new Date(2028, 1, 28);
        expect(localDateKey(calculateNextRecurrenceDate(leap24, "year", { today: feb28_2028, anchor: "due" }))).toBe("2028-02-29");

        // 到期当天应留在待办列表（返回今天）
        const today = new Date(2026, 9, 1);
        const ruleMonth = { key: "pay", field: "due", kind: "recurring" as const, leadDays: 7 };
        expect(localDateKey((await nextOccurrence(ruleMonth, { rowId: "r1", title: "房贷", fieldValue: "2026-10-01", cycle: "month" }, today))!)).toBe("2026-10-01");

        // 2. 科学计数法与负数退款
        expect(parseExpenseAmountText("1.5e3")).toBe(1500);
        expect(parseExpenseAmountText("-¥1,200.50")).toBe(-1200.5);

        const trend = calculateExpenseTrend([
            { date: "2026-10-01", amount: 500 },
            { date: "2026-10-02", amount: -120 },
        ]);
        expect(trend.totalAll).toBe(380);
        expect(calculateFixedVsVariable([
            { date: "2026-10-01", amount: 1000, category: "rent" },
            { date: "2026-10-02", amount: -200, category: "rent" },
        ]).fixedTotal).toBe(800);

        const budget = evaluateBudgetUsage(
            [{ date: "2026-10-05", amount: -80, category: "unlim_refund" }],
            {},
            "2026-10",
        );
        expect(budget.totalSpent).toBe(-80);
        expect(budget.categories).toHaveLength(1);
        expect(budget.categories[0]).toMatchObject({ category: "unlim_refund", spent: -80 });

        // 3. 移动端 showTabDocs 当 exists === false 时不强跳游离 itemID
        const openMobileMock = vi.fn();
        vi.doMock("siyuan", async (importOriginal) => {
            const orig: any = await importOriginal();
            return { ...orig, openMobileFileById: openMobileMock };
        });
        setTransport(async (url) => {
            if (url === "/api/query/sql") return { code: 0, msg: "", data: [] };
            return { code: 0, msg: "", data: {} };
        });
        const nav = new NavigationController({
            app: {},
            settings: { dbRefs: { certs: { docId: "doc-certs" } } },
            activeLedger: "certs",
            triggerDeferredWarmup: vi.fn(),
            i18nText: (k: string) => k,
        });
        vi.spyOn(nav, "isMobileView").mockReturnValue(true);
        nav.showTabDocs("doc-certs", "20261125000000-ghost01");
        await new Promise((r) => setTimeout(r, 30));
        // 若真实 siyuan mock 生效或默认空实现，至少不应在 exists=false 时传入 ghost itemID
        for (const call of openMobileMock.mock.calls) {
            expect(call[1]).not.toBe("20261125000000-ghost01");
        }
    });

    it("[P1-R9-HOME-4] 分片/tombstone 写失败显式抛错、快捷键 ⌥⌘H、Dock unmount、停用重载与联合还原校验", async () => {
        installLvKitEncryptionFixture();
        (globalThis as any).window = globalThis;
        // 1. diary-envelope 分片与 tombstone 失败抛 DiaryShardWriteError，且不删块
        const deletedIds: string[] = [];
        const storedBlocks = new Map<string, { dom: string; attrs: Record<string, string> }>();
        const failingTransport: SiyuanDiaryTransport = {
            appendBlock: async (_p, data) => {
                const id = data.match(/data-node-id="([^"]+)"/)?.[1] || "blk-1";
                const attrs: Record<string, string> = {};
                for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                storedBlocks.set(id, { dom: data, attrs });
                return [{ doOperations: [{ id, data }] }];
            },
            updateBlock: async () => {},
            deleteBlock: async (id) => { deletedIds.push(id); },
            getBlockDOM: async (id) => storedBlocks.has(id) ? { id, dom: storedBlocks.get(id)!.dom } : { id, dom: `<div data-type="NodeListItem" data-node-id="${id}"><div contenteditable="true">ok</div></div>` },
            getBlockAttrs: async (id) => storedBlocks.get(id)?.attrs ?? {},
            setBlockAttrs: async () => {},
            sql: async () => [{ id: "doc-today", box: "nb-1" }],
            getFileText: async () => { throw new Error("404"); },
            putFile: async () => { throw new Error("disk full"); },
        };

        await expect(
            recordHighFrequencyDiaryEvent({}, {
                eventId: "evt-1",
                blockId: "blk-1",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                bizDate: "2026-11-25",
                text: "加油",
                transport: failingTransport,
            }),
        ).rejects.toThrow(DiaryShardWriteError);

        await expect(
            deleteDiaryEventWithTombstone({}, {
                eventId: "evt-1",
                blockId: "blk-1",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                bizDate: "2026-11-25",
                transport: failingTransport,
            }),
        ).rejects.toThrow(DiaryShardWriteError);
        expect(deletedIds).toEqual([]);

        // appendRecentRowLogToDailyNote 走 appendShardRecord 并透传错误
        const recentBlocks = new Map<string, { rootId: string; type?: string; subType?: string; dom: string; attrs: Record<string, string> }>();
        setTransport(async (url, body) => {
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt ?? "");
                if (stmt.includes("custom-dailynote")) return { code: 0, msg: "", data: [{ id: "doc-today", box: "nb-1" }] };
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/notebook/lsNotebooks") return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日记", closed: false }] } };
            if (url === "/api/block/getChildBlocks") {
                return {
                    code: 0,
                    msg: "",
                    data: [...recentBlocks.entries()]
                        .filter(([, b]) => b.rootId === body.id)
                        .map(([id, b]) => ({
                            id,
                            type: b.type || "l",
                            subType: b.subType || "u",
                            content: b.dom,
                            ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                        })),
                };
            }
            if (url === "/api/block/appendBlock" || url === "/api/block/insertBlock") {
                const raw = String(body.data || "");
                const isZone = raw.includes("小驴记录");
                const id = isZone ? "blk-zone-r1" : (raw.match(/data-node-id="([^"]+)"/)?.[1] || `blk-r${recentBlocks.size + 1}`);
                const attrs: Record<string, string> = isZone ? { "custom-lv-diary-zone": "1", fold: "1" } : {};
                for (const m of raw.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                recentBlocks.set(id, { rootId: body.parentID || "doc-today", type: isZone ? "h" : "l", subType: isZone ? "h4" : "u", dom: raw, attrs });
                return { code: 0, msg: "", data: [{ doOperations: [{ id, data: raw }] }] };
            }
            if (url === "/api/attr/setBlockAttrs") {
                const b = recentBlocks.get(body.id);
                if (b && body?.attrs) Object.assign(b.attrs, body.attrs);
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/block/getBlockDOM") return { code: 0, msg: "", data: recentBlocks.has(body.id) ? { id: body.id, dom: recentBlocks.get(body.id)!.dom } : null };
            if (url === "/api/attr/getBlockAttrs") return { code: 0, msg: "", data: recentBlocks.get(body.id)?.attrs ?? {} };
            if (url === "/api/file/getFile") return { code: 0, msg: "", data: null };
            if (url === "/api/file/putFile") throw new Error("putFile denied");
            return { code: 0, msg: "", data: {} };
        });
        const recentRes = await appendRecentRowLogToDailyNote(
            {
                i18nText: () => "车辆管理",
                settings: { dbRefs: { vehicles: { avId: "av-veh", docId: "doc-veh" } }, members: [] },
            },
            "vehicles",
            { "av-veh|car-1": { fuelings: [{ kind: "fuel", date: "2026-11-25", time: "09:00", odometer: 1000, quantity: 30, at: "2026-11-25T01:00:00Z" }] } } as any,
        );
        expect(recentRes.ok).toBe(false);
        expect(recentRes.error).toContain("分片写入失败");

        // 2. 快捷键 ⌥⌘H + Dock unmount
        const dockDestroyMock = vi.fn();
        let capturedDock: any;
        const cmds: any[] = [];
        (globalThis as any).MutationObserver = class { observe() {} disconnect() {} };
        (globalThis as any).window = { dispatchEvent: vi.fn(), clearTimeout: vi.fn(), setTimeout: vi.fn() };
        (globalThis as any).document = {
            getElementById: () => null,
            querySelectorAll: () => [],
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            createElement: () => ({ style: {}, setAttribute: vi.fn(), remove: vi.fn() }),
        };
        const ep = registerPluginEntrypoints({
            plugin: {
                addIcons: vi.fn(),
                addTab: vi.fn(),
                addDock: (cfg: any) => { capturedDock = cfg; },
                addTopBar: vi.fn(() => ({ remove: vi.fn() })),
                removeTopBar: vi.fn(),
                addCommand: (c: any) => cmds.push(c),
                addStatusBar: vi.fn(),
            } as any,
            t: (k) => k,
            i18n: { butler: "小驴管家" },
            showTab: vi.fn(),
            openRemindersScreen: vi.fn(),
            openModuleTab: vi.fn(),
            openSetting: vi.fn(),
            getActiveLedger: () => "certs",
            setPendingScreen: vi.fn(),
            getPanelScreenSwitch: () => undefined,
            scheduleTimeout: vi.fn(() => 1),
            mountTab: () => dockDestroyMock,
        });
        expect(cmds.find((c) => c.langKey === "openButler")?.hotkey).toBe("⌥⌘H");
        const dockEl = {} as HTMLElement;
        capturedDock.init({ element: dockEl });
        capturedDock.destroy.call({ element: dockEl });
        expect(dockDestroyMock).toHaveBeenCalledTimes(1);
        ep.dispose();

        // 3. launchpad restoreEcosystemBackupData 严格校验 + monthlyCompletions 恢复
        const saved: Record<string, any> = {};
        const lpc = new LaunchpadController({
            settings: { enabledModules: ["certs"], members: [], dbRefs: {}, onboarded: false },
            runtime: { memos: [], handled: {}, handledYear: {}, handledUntil: {}, monthlyCompletions: {} },
            saveData: async (k: string, v: any) => { saved[k] = v; },
            loadData: async () => null,
            emitHubChanged: vi.fn(),
            refreshHub: vi.fn().mockResolvedValue(undefined),
        });
        expect(await lpc.restoreEcosystemBackupData({})).toBe(false);
        expect(await lpc.restoreEcosystemBackupData([] as any)).toBe(false);
        expect(await lpc.restoreEcosystemBackupData({
            settings: { enabledModules: ["vehicles"], onboarded: true },
            runtime: { monthlyCompletions: { "2026-11": 5 } },
        })).toBe(true);
        expect(saved["hub-runtime.json"].monthlyCompletions).toEqual({ "2026-11": 5 });

        // 4. isAiConfigured 使用 hasSecret / publicFreeEnabled
        expect(isAiConfigured(() => ({ apiKey: "", hasSecret: true }))).toBe(true);
        expect(isAiConfigured(() => ({ apiKey: "", publicFreeEnabled: true }))).toBe(true);
        expect(isAiConfigured(() => ({ apiKey: "" }))).toBe(false);
    });

    it("[P1-R9-HOME-4 & P2] LvHomePlugin onload 可从 onunload 复位重启用 + uninstall 清 localStorage", async () => {
        const ls = new Map<string, string>([
            ["lv_home_device_id_v1", "dev-1"],
            ["siyuan_home_quick_defaults", "{}"],
        ]);
        (globalThis as any).localStorage = {
            getItem: (k: string) => ls.get(k) ?? null,
            setItem: (k: string, v: string) => ls.set(k, v),
            removeItem: (k: string) => ls.delete(k),
        };
        (globalThis as any).MutationObserver = class { observe() {} disconnect() {} };
        (globalThis as any).window = {
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
            clearTimeout: vi.fn(),
            setTimeout: vi.fn(() => 1),
            setInterval: vi.fn(() => 1),
            clearInterval: vi.fn(),
            localStorage: (globalThis as any).localStorage,
        };
        (globalThis as any).document = {
            getElementById: () => null,
            querySelectorAll: () => [],
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            createElement: () => ({ style: {}, setAttribute: vi.fn(), remove: vi.fn() }),
        };

        const p: any = new (LvHomePlugin as any)({ app: {}, id: "siyuan-home" });
        p.eventBus = { on: vi.fn(), off: vi.fn() };
        p.i18n = { butler: "小驴管家", openButler: "打开", "statusbar.tip": "${n}" };
        p.addIcons = vi.fn();
        p.addTab = vi.fn();
        p.addTopBar = vi.fn(() => ({ remove: vi.fn() }));
        p.removeTopBar = vi.fn();
        p.addCommand = vi.fn();
        p.addStatusBar = vi.fn();
        p.loadData = vi.fn().mockResolvedValue(null);
        p.saveData = vi.fn().mockResolvedValue(undefined);

        await p.onload();
        expect(p.isUnloading).toBe(false);
        p.onunload();
        expect(p.isUnloading).toBe(true);

        // 重启用同一实例：disposer 重建且 isUnloading 复位，新清理器不会立即执行
        await p.onload();
        expect(p.isUnloading).toBe(false);
        const testCleanup = vi.fn();
        p.disposer.add(testCleanup);
        expect(testCleanup).not.toHaveBeenCalled();

        await p.uninstall();
        expect(testCleanup).toHaveBeenCalledTimes(1);
        expect(ls.has("lv_home_device_id_v1")).toBe(false);
        expect(ls.has("siyuan_home_quick_defaults")).toBe(false);
    });

    it("[P2-R9-HOME] migration-v2 同设备重跑不回退、日记检索排除关闭本、avcell 清空数值、数值汇总含负数与 round2、体征本地时间转 UTC", async () => {
        // 1. migration-v2 同设备重跑 COMMITTED_SCHEMA_V2 返回 SKIP_ALREADY_V2
        const files = new Map<string, string>();
        const rows = extractLegacyMigrationRows({
            rowlogs: { "av-1|r-1": { fuelings: [{ date: "2026-11-01", totalCost: 100 }] } } as any,
        });
        const blocks = new Map<string, { id: string; dom: string; attrs: Record<string, string> }>();
        const migTransport: any = {
            getFileText: async (p: string) => {
                if (!files.has(p)) throw new Error("404");
                return files.get(p)!;
            },
            putFile: async (p: string, c: string) => { files.set(p, c); },
            appendBlock: async (_doc: string, data: string) => {
                const mId = data.match(/data-node-id="([^"]+)"[^>]*data-type="NodeListItem"/i)
                    || data.match(/data-type="NodeListItem"[^>]*data-node-id="([^"]+)"/i);
                const id = mId ? mId[1] : `blk-${blocks.size + 1}`;
                const attrs: Record<string, string> = {};
                for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                blocks.set(id, { id, dom: data, attrs });
                return [{ doOperations: [{ id, data }] }];
            },
            getBlockDOM: async (id: string) => blocks.has(id) ? { id, dom: blocks.get(id)!.dom } : null,
            getBlockAttrs: async (id: string) => blocks.get(id)?.attrs ?? null,
            batchSetBlockAttrs: async (list: any[]) => {
                for (const item of list) {
                    const b = blocks.get(item.id);
                    if (b) Object.assign(b.attrs, item.attrs);
                }
            },
            sql: async (stmt: string) => {
                if (stmt.includes("custom-lv-idempotency") && stmt.includes("custom-lv-amount")) {
                    return [...blocks.values()]
                        .filter((b) => Boolean(b.attrs["custom-lv-idempotency"]))
                        .map((b) => ({
                            id: b.id,
                            eventId: b.attrs["custom-lv-idempotency"],
                            amount: b.attrs["custom-lv-amount"] || "0",
                        }));
                }
                const m = stmt.match(/a\.value='([^']*)'/);
                if (!m) return [];
                return [...blocks.values()].filter((b) => b.attrs["custom-lv-idempotency"] === m[1]).map((b) => ({ id: b.id }));
            },
        };
        const first = await runEightStateMigration(migTransport, {
            deviceId: "devA",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": { ok: true } },
            rows,
        });
        expect(first.action).toBe("COMMITTED_SCHEMA_V2");
        const second = await runEightStateMigration(migTransport, {
            deviceId: "devA",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": { ok: true } },
            rows,
        });
        expect(second.action).toBe("SKIP_ALREADY_V2");
        expect(JSON.parse(files.get("/data/storage/petal/siyuan-home/migration-manifest.json")!).state).toBe("COMMITTED_SCHEMA_V2");

        // 2. 日记检索排除已关闭笔记本
        setTransport(async (url) => {
            if (url === "/api/notebook/lsNotebooks") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        notebooks: [
                            { id: "nb-closed", name: "旧本", closed: true },
                            { id: "nb-open", name: "日常本", closed: false },
                        ],
                    },
                };
            }
            if (url === "/api/query/sql") {
                return {
                    code: 0,
                    msg: "",
                    data: [
                        { id: "doc-closed", box: "nb-closed" },
                        { id: "doc-open", box: "nb-open" },
                    ],
                };
            }
            return { code: 0, msg: "", data: {} };
        });
        const diaryPick = await resolveTargetDailyNoteDoc("2026-11-25");
        expect(diaryPick.docId).toBe("doc-open");

        // 3. avcell 清空数值传 { isNotEmpty: false }
        expect(cellValue("number", "", { allowEmptyNumber: true })).toEqual({ type: "number", number: { isNotEmpty: false } });

        // 4. ledger-view-model / vehicle / depreciation round2 与负数汇总
        expect(computeLedgerNumericSummary(
            [
                { cells: { c_amt: { number: { content: 100.1 } }, c_qty: { number: { content: 0.1 } } } },
                { cells: { c_amt: { number: { content: -20.05 } }, c_qty: { number: { content: 0.2 } } } },
            ],
            { amount: "c_amt", qty: "c_qty" },
        )).toEqual({ amount: 80.05, qty: 0.3 });
        expect(formatLedgerCellText({ type: "number", number: { content: 12.340000000000002, isNotEmpty: true } }, "amount", (k) => k)).toBe("12.34");
        expect(formatLedgerCellText({ type: "number", number: { content: 0, isNotEmpty: false } }, "amount", (k) => k)).toBe("—");

        const dep = calculateAssetDepreciation({ initialCost: 1000, purchaseDate: "2025-01-01", currentDate: "2026-01-01", salvageRate: 0.07 });
        expect(dep?.salvageRatePercent).toBe(7);
        const maint = calculateMaintenanceStats([
            { category: "routine", date: "2026-01-01", odometer: 1000, cost: 100.1 },
            { category: "routine", date: "2026-02-01", odometer: 2000, cost: 200.2 },
        ]);
        expect(maint.totalCost).toBe(300.3);
        const vSum = calculateVehicleCostSummary(
            [{ kind: "fuel", date: "2026-01-01", odometer: 1000, quantity: 10, totalCost: 0.1 }],
            [{ kind: "charging", date: "2026-01-02", odometer: 1100, quantity: 10, totalCost: 0.2 }],
            [],
        );
        expect(vSum.totalCost).toBe(0.3);

        // 5. 体征打卡桥接 occurredAt 转换本地时间为准确 UTC ISO（不再硬拼 Z）
        let capturedOccurredAt = "";
        const vitalFiles = new Map<string, string>();
        const vitalBlocks = new Map<string, { rootId: string; type?: string; subType?: string; dom: string; attrs: Record<string, string> }>();
        (globalThis as any).fetchSyncPost = async () => ({ code: 0, msg: "", data: {} });
        setTransport(async (url, body) => {
            if (url === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        id: "av-h",
                        view: {
                            columns: [{ id: "c-m", name: "成员", type: "relation" }],
                            rows: [{ id: "h-1", cells: [{ keyID: "c-m", value: { type: "relation", relation: { blockIDs: ["m-1"] } } }] }],
                        },
                    },
                };
            }
            if (url === "/api/av/addAttributeViewBlocks") {
                const itemID = body?.srcs?.[0]?.itemID || "h-1";
                return { code: 0, msg: "", data: [{ doOperations: [{ action: "insert", rowID: itemID, id: itemID }] }] };
            }
            if (url === "/api/notebook/lsNotebooks") return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日记", closed: false }] } };
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt ?? "");
                if (stmt.includes("custom-dailynote")) return { code: 0, msg: "", data: [{ id: "doc-today", box: "nb-1" }] };
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/block/getChildBlocks") {
                return {
                    code: 0,
                    msg: "",
                    data: [...vitalBlocks.entries()]
                        .filter(([, b]) => b.rootId === body.id)
                        .map(([id, b]) => ({
                            id,
                            type: b.type || "l",
                            subType: b.subType || "u",
                            content: b.dom,
                            ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                        })),
                };
            }
            if (url === "/api/block/appendBlock" || url === "/api/block/insertBlock") {
                const raw = String(body.data || "");
                const isZone = raw.includes("小驴记录");
                const id = isZone ? "b-zone-1" : (raw.match(/data-node-id="([^"]+)"/)?.[1] || `b-${vitalBlocks.size + 1}`);
                const attrs: Record<string, string> = isZone ? { "custom-lv-diary-zone": "1", fold: "1" } : {};
                for (const m of raw.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                vitalBlocks.set(id, { rootId: body.parentID || "doc-today", type: isZone ? "h" : "l", subType: isZone ? "h4" : "u", dom: raw, attrs });
                return { code: 0, msg: "", data: [{ doOperations: [{ id, data: raw }] }] };
            }
            if (url === "/api/attr/setBlockAttrs") {
                const b = vitalBlocks.get(body.id);
                if (b && body?.attrs) Object.assign(b.attrs, body.attrs);
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/block/getBlockDOM") return { code: 0, msg: "", data: vitalBlocks.has(body.id) ? { id: body.id, dom: vitalBlocks.get(body.id)!.dom } : null };
            if (url === "/api/attr/getBlockAttrs") return { code: 0, msg: "", data: vitalBlocks.get(body.id)?.attrs ?? {} };
            if (url === "/api/file/getFile") return { code: 0, msg: "", data: vitalFiles.get(body.path) ?? null };
            if (url === "/api/file/putFile") { vitalFiles.set(body.path, body.content); return { code: 0, msg: "", data: null }; }
            return { code: 0, msg: "", data: {} };
        });
        vi.spyOn(ecosystemBridgeKit, "logCheckinEventOutcome").mockImplementation(async (payload: any) => {
            capturedOccurredAt = payload.occurredAt;
            return { state: "applied", data: true } as any;
        });
        const mockPlugin: any = {
            loadData: async () => ({}),
            saveData: async () => undefined,
            settings: {
                members: [{ id: "m-1", avItemId: "m-1", name: "我", role: "self" }],
                dbRefs: { health: { avId: "av-h", columns: { member: "c-m" } } },
                checkinBindings: [{ itemId: "habit-weight", itemName: "称重", memberId: "m-1", metric: "weight" }],
            },
        };
        await saveQuickVitalRecord({
            plugin: mockPlugin,
            date: "2026-11-25",
            time: "08:30",
            memberId: "m-1",
            metricType: "weight",
            weight: 68.5,
        });
        await new Promise((r) => setTimeout(r, 30));
        const expectedLocal = new Date(2026, 10, 25, 8, 30, 0, 0).toISOString();
        expect(capturedOccurredAt.slice(0, 16)).toBe(expectedLocal.slice(0, 16));
    });
});
