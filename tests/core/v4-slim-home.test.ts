import { describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { defaultSettings } from "@/core/settings";
import { defaultRuntime } from "@/core/hub/runtime";
import { BUILT_IN_MODULES } from "@/core/modules";
import {
    computeExperimentalModules,
    computeLibraryGroups,
    isExperimentalModule,
} from "@/core/navigation-prefs";
import {
    invalidateSharedLedgerCache,
    readLedgerCoalesced,
} from "@/core/ledger-read-cache";
import {
    computeOverviewFinancialSummary,
    getCachedOverviewFinancialSummary,
    setCachedOverviewFinancialSummary,
} from "@/core/overview-view-model";
import { collectHouseholdFinanceReport } from "@/core/household-finance";

const ROOT = path.resolve(import.meta.dirname, "../..");

describe("v4.0 小驴管家缓存合并、死代码清理、移动端卡片与实验台账收敛验收", () => {
    it("1. 共享短 TTL 并发合并缓存：overview 与 household-finance 并行拉取合并为单次 AV 读，失败/不完整不缓存且可重试", async () => {
        const plugin: any = {
            settings: {
                ...defaultSettings(),
                dbRefs: {
                    "assets-real": { avId: "av-a", columns: { name: "ca-n", amount: "ca-a", status: "ca-s" } },
                    memberships: { avId: "av-m", columns: { name: "cm-n", amount: "cm-a", cycle: "cm-c", status: "cm-s" } },
                    insurance: { avId: "av-i", columns: { name: "ci-n", premium: "ci-p", pay_cycle: "ci-c", status: "ci-s" } },
                    vehicles: { avId: "av-v", columns: { name: "cv-n" } },
                    house: { avId: "av-h", columns: { name: "ch-n", amount: "ch-a", cycle: "ch-c", pay_day: "ch-d" } },
                    shopping: { avId: "av-s", columns: { name: "cs-n", amount: "cs-a", date: "cs-d", category: "cs-c" } },
                    favors: { avId: "av-f", columns: { name: "cf-n", amount: "cf-a", date: "cf-d", direction: "cf-dir" } },
                },
            },
            runtime: defaultRuntime(),
        };

        const counts = new Map<string, number>();
        const active = new Set<string>();
        let maxConcurrent = 0;

        const renderLedgerFn = vi.fn(async (avId: string) => {
            counts.set(avId, (counts.get(avId) ?? 0) + 1);
            active.add(avId);
            maxConcurrent = Math.max(maxConcurrent, active.size);
            await new Promise((r) => setTimeout(r, 15));
            active.delete(avId);
            if (avId === "av-s") {
                return {
                    complete: true,
                    rows: [
                        { itemID: "s-1", cells: { "cs-a": { type: "number", number: { content: 120, isNotEmpty: true } }, "cs-d": { type: "date", date: { content: new Date(2026, 10, 5).getTime(), isNotEmpty: true } } } },
                    ],
                };
            }
            return { complete: true, rows: [] };
        });
        const loadRowLogsFn = vi.fn(async () => ({}));

        // 并发同时调用 overview 与 household-finance：同 avId 仅发起 1 次真实请求，且多表并行（maxConcurrent > 1）
        const [summary, report] = await Promise.all([
            computeOverviewFinancialSummary(plugin, { now: new Date(2026, 10, 20), renderLedgerFn, loadRowLogsFn }),
            collectHouseholdFinanceReport(plugin, { now: new Date(2026, 10, 20), renderLedgerFn, loadRowLogsFn }),
        ]);

        expect(summary.shoppingMonthCost).toBe(120);
        expect(report.monthTotal).toBe(120);
        expect(maxConcurrent).toBeGreaterThan(1);
        for (const avId of ["av-a", "av-m", "av-i", "av-v", "av-h", "av-s", "av-f"]) {
            expect(counts.get(avId), `${avId} 并发+共享缓存下只应读一次`).toBe(1);
        }

        // TTL 内再次调用继续命中缓存（0 次新请求）
        await computeOverviewFinancialSummary(plugin, { now: new Date(2026, 10, 20), renderLedgerFn, loadRowLogsFn });
        expect(counts.get("av-s")).toBe(1);

        // 写操作失效后重新拉取
        invalidateSharedLedgerCache("av-s");
        await computeOverviewFinancialSummary(plugin, { now: new Date(2026, 10, 20), renderLedgerFn, loadRowLogsFn });
        expect(counts.get("av-s")).toBe(2);

        // 负向回归：读取抛错或 complete: false 不缓存，允许立即重试恢复
        let failOnce = true;
        const flakyFn = vi.fn(async () => {
            if (failOnce) {
                failOnce = false;
                throw new Error("kernel unavailable");
            }
            return { complete: true, rows: [{ itemID: "ok" }] };
        });
        await expect(readLedgerCoalesced(flakyFn, "av-flaky")).rejects.toThrow("kernel unavailable");
        const retried = await readLedgerCoalesced(flakyFn, "av-flaky");
        expect(retried.rows).toHaveLength(1);
        expect(flakyFn).toHaveBeenCalledTimes(2);

        let incompleteOnce = true;
        const incompleteFn = vi.fn(async () => {
            if (incompleteOnce) {
                incompleteOnce = false;
                return { complete: false, rows: [] };
            }
            return { complete: true, rows: [{ itemID: "ok-2" }] };
        });
        const firstInc = await readLedgerCoalesced(incompleteFn, "av-inc");
        expect(firstInc.complete).toBe(false);
        const secondInc = await readLedgerCoalesced(incompleteFn, "av-inc");
        expect(secondInc.complete).toBe(true);
        expect(incompleteFn).toHaveBeenCalledTimes(2);
    });

    it("2. 无日期行与 isNotEmpty=false 空日期单元格不再漏计入当月（shopping / house / favors 口径一致）", async () => {
        const plugin: any = {
            settings: {
                ...defaultSettings(),
                dbRefs: {
                    shopping: { avId: "av-s", columns: { name: "n", amount: "a", date: "d", category: "c" } },
                    house: { avId: "av-h", columns: { name: "n", amount: "a", date: "d", pay_day: "pd" } },
                    favors: { avId: "av-f", columns: { name: "n", amount: "a", date: "d", direction: "dir" } },
                },
            },
            runtime: defaultRuntime(),
        };

        const staleOldEpoch = new Date(2024, 0, 10).getTime();
        const renderLedgerFn = async (avId: string) => {
            if (avId === "av-s") {
                return {
                    complete: true,
                    rows: [
                        // SiYuan 空日期单元格：带有旧时间戳但 isNotEmpty: false
                        { itemID: "s-empty-flag", cells: { a: { type: "number", number: { content: 88, isNotEmpty: true } }, d: { type: "date", date: { content: staleOldEpoch, isNotEmpty: false } } } },
                        // 完全缺少 date cell 的行
                        { itemID: "s-no-cell", cells: { a: { type: "number", number: { content: 12, isNotEmpty: true } } } },
                    ],
                };
            }
            if (avId === "av-h") {
                return {
                    complete: true,
                    rows: [
                        // date 列存在但为空，应回退读 pay_day 或无日期计入当月
                        { itemID: "h-undated", cells: { n: { type: "text", text: { content: "宽带费" } }, a: { type: "number", number: { content: 100, isNotEmpty: true } }, d: { type: "date", date: { content: staleOldEpoch, isNotEmpty: false } } } },
                    ],
                };
            }
            if (avId === "av-f") {
                return {
                    complete: true,
                    rows: [
                        { itemID: "f-undated", cells: { a: { type: "number", number: { content: 200, isNotEmpty: true } }, dir: { type: "select", select: { content: "out" } }, d: { type: "date", date: { content: staleOldEpoch, isNotEmpty: false } } } },
                    ],
                };
            }
            return { complete: true, rows: [] };
        };

        const [summary, report] = await Promise.all([
            computeOverviewFinancialSummary(plugin, { now: new Date(2026, 10, 20), renderLedgerFn, loadRowLogsFn: async () => ({}) }),
            collectHouseholdFinanceReport(plugin, { now: new Date(2026, 10, 20), renderLedgerFn, loadRowLogsFn: async () => ({}) }),
        ]);

        expect(summary.shoppingMonthCost).toBe(100);
        expect(summary.houseMonthCost).toBe(100);
        expect(summary.favorsMonthOut).toBe(200);
        expect(summary.householdMonthTotal).toBe(200);
        expect(report.monthTotal).toBe(200);
        expect(report.favorsMonthOut).toBe(200);
    });

    it("3. 解除 overview.svelte 切 Tab 自增 version 无效重算，并持久化短 TTL summary 快照", () => {
        const tabPanelSrc = fs.readFileSync(path.join(ROOT, "src/panels/tab-panel.svelte"), "utf8");
        const overviewSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/overview.svelte"), "utf8");

        const openLedgerBlock = tabPanelSrc.slice(tabPanelSrc.indexOf("function openLedger("), tabPanelSrc.indexOf("function handleActiveLedgerChange("));
        expect(openLedgerBlock).not.toContain("version += 1");

        const openActBlock = tabPanelSrc.slice(tabPanelSrc.indexOf("function openActivityTarget("), tabPanelSrc.indexOf("const switchScreen =") > -1 ? tabPanelSrc.indexOf("const switchScreen =") : tabPanelSrc.indexOf("// R6"));
        expect(openActBlock).not.toContain("version += 1");

        expect(overviewSrc).toContain("const financialDepKey = $derived.by");
        expect(overviewSrc).toContain("getCachedOverviewFinancialSummary(plugin, financialDepKey)");

        const fakePlugin = { id: "p1" };
        const sample = { loaded: true } as any;
        setCachedOverviewFinancialSummary(fakePlugin, "k1", { ...sample, failedModules: [] });
        expect(getCachedOverviewFinancialSummary(fakePlugin, "k1")).toBeTruthy();
        // 负向：包含 failedModules 时不缓存
        setCachedOverviewFinancialSummary(fakePlugin, "k-fail", { ...sample, failedModules: ["shopping"] });
        expect(getCachedOverviewFinancialSummary(fakePlugin, "k-fail")).toBeUndefined();
    });

    it("4. 核实 9 个零引用废弃 .svelte 文件已彻底删除，且编译 CSS 保持 0 :has(", () => {
        const deletedFiles = [
            "src/libs/components/b3-typography.svelte",
            "src/libs/components/setting-panel.svelte",
            "src/libs/components/sidebar-tabs-layout.svelte",
            "src/panels/overview-pulse-strip.svelte",
            "src/panels/screens/overview-bento-grid.svelte",
            "src/panels/screens/overview-ecosystem-activity.svelte",
            "src/panels/screens/overview-module-grid.svelte",
            "src/panels/screens/overview-quick-memo.svelte",
            "src/panels/screens/overview-upcoming-list.svelte",
        ];
        for (const rel of deletedFiles) {
            expect(fs.existsSync(path.join(ROOT, rel)), `${rel} 必须已清理`).toBe(false);
        }

        const compiledCss = sass.compile(path.join(ROOT, "src/index.scss"), { style: "compressed" }).css;
        expect(compiledCss).not.toContain(":has(");
    });

    it("5. 390x844 手机端通用台账卡片视图与 13 个 planned 骨架收进「更多 / 实验台账」折叠开关（0 破坏 34 Schema）", () => {
        expect(BUILT_IN_MODULES).toHaveLength(34);
        const plannedMods = BUILT_IN_MODULES.filter((m) => isExperimentalModule(m));
        expect(plannedMods).toHaveLength(13);

        const zh = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
        const t = (k: string) => zh[k] ?? k;

        // 默认主分组隐藏未开启的 13 个 planned 模块
        const coreGroups = computeLibraryGroups({
            enabledModules: ["members", "certs"],
            excludeDisabledPlanned: true,
            t,
        });
        const coreIds = coreGroups.flatMap((g) => g.modules.map((m) => m.id));
        for (const pm of plannedMods) {
            expect(coreIds).not.toContain(pm.id);
        }

        // 实验台账折叠区包含全部 13 个未开启 planned 模块；若用户已开启其中之一，则升回主分组
        const expDefault = computeExperimentalModules({ enabledModules: ["members", "certs"], t });
        expect(expDefault).toHaveLength(12); // T-P2-05：snippets 退场至只读归档，不再进实验台账开关

        const coreWithSocial = computeLibraryGroups({
            enabledModules: ["members", "certs", "social"],
            excludeDisabledPlanned: true,
            t,
        });
        expect(coreWithSocial.flatMap((g) => g.modules.map((m) => m.id))).toContain("social");
        expect(computeExperimentalModules({ enabledModules: ["members", "certs", "social"], t })).toHaveLength(11);

        const ledgerCardsSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger-cards.svelte"), "utf8");
        const ledgerTableSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger-table.svelte"), "utf8");
        const libSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/module-library.svelte"), "utf8");
        const settingsModSrc = fs.readFileSync(path.join(ROOT, "src/panels/settings-modules-tab.svelte"), "utf8");

        expect(ledgerCardsSrc).toContain('data-mobile-cards="true"');
        expect(ledgerTableSrc).toContain("<LedgerCards");
        expect(ledgerTableSrc).toContain("isMobileCardView");
        expect(libSrc).toContain("data-toggle-experimental");
        expect(settingsModSrc).toContain("data-toggle-experimental");
    });
});
