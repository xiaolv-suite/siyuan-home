import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { validateFuelingInput, validateVitalInput } from "@/core/quick-actions";
import { canSubmitRecord } from "@/core/ledger-record-view-model";
import { computeOverviewFinancialSummary } from "@/core/overview-view-model";

const ROOT = path.resolve(__dirname, "../..");

describe("老板实机反馈 3 项回归测试（先失败后修复）", () => {
    it("1. [P0] 消除点击按钮闪黑屏根因：禁用全屏遮罩常驻可见/backdrop-filter/全局button缩放/切屏opacity:0与ledger跳屏", () => {
        const indexScss = fs.readFileSync(path.join(ROOT, "src/index.scss"), "utf8");
        const dsScss = fs.readFileSync(path.join(ROOT, "src/styles/design-system.scss"), "utf8");
        const tabPanelSrc = fs.readFileSync(path.join(ROOT, "src/panels/tab-panel.svelte"), "utf8");
        const compiled = sass.compile(path.join(ROOT, "src/index.scss"), { style: "compressed" }).css;

        // .lv-mask 关闭态必须隐藏 visibility，且不得使用 backdrop-filter 导致 D3D11/Electron 合成层黑闪
        expect(dsScss).toMatch(/\.lv-mask\s*\{[^}]*visibility:\s*hidden;/);
        expect(dsScss).toMatch(/\.lv-mask\s*\{[^}]*&\.open\s*\{[^}]*visibility:\s*visible;/);
        expect(compiled).not.toContain("backdrop-filter");

        // .b3-dialog__container 不得保留 will-change: transform, opacity，且开窗动画不得从 opacity:0 黑闪
        expect(indexScss).not.toMatch(/will-change:\s*transform,\s*opacity/);
        expect(indexScss).not.toMatch(/@keyframes lv-home-dialog-pop\s*\{\s*0%\s*\{\s*opacity:\s*0;/);
        expect(indexScss).not.toMatch(/@keyframes lv-dialog-in\s*\{\s*from\s*\{\s*opacity:\s*0;/);

        // 不得对容器内全部 button:active 施加 blanket transform: scale(0.97)
        expect(dsScss).not.toMatch(/:is\(\.lv-btn,\s*\.lv-iconbtn,\s*\.b3-button,\s*button\):not\(:disabled\):not\(\[aria-busy="true"\]\):active\s*\{\s*transform:\s*scale\(0\.97\)/);

        // 切屏不得用 opacity:0 + backwards 延迟隐藏整屏内容
        expect(dsScss).not.toMatch(/\.lv-anim\.lv-screen\s*>\s*\*\s*\{\s*animation:\s*lv-rise[^}]*backwards/);

        // openLedger / openActivityTarget 在台账页切模块时不得先跳到 overview 再跳回 ledger
        expect(tabPanelSrc).not.toMatch(/if\s*\(screen === "ledger"\)\s*\{\s*(?:\/\/[^\n]*\n\s*)*screen = "overview";/);
        expect(tabPanelSrc).toContain("screenCache");
    });

    it("2a. [P0] 精简快捷录入必填项：加油三选一即可、血压支持仅填高压、证件台账分类可留空", () => {
        // 加油/充电：金额、油量/电量、里程任填一项即可，不再强制同时填里程+油量
        expect(validateFuelingInput({ amount: 200 })).toEqual([]);
        expect(validateFuelingInput({ mileage: 15000 })).toEqual([]);
        expect(validateFuelingInput({ quantity: 30 })).toEqual([]);
        expect(validateFuelingInput({}).length).toBeGreaterThan(0);
        expect(validateFuelingInput({ amount: -1 })).toContain("amount");

        // 血压：填高压即可通过，低压不再硬拦
        expect(validateVitalInput({ metricType: "bp", systolic: 120 })).toEqual([]);
        expect(validateVitalInput({ metricType: "bp" })).toEqual(["systolic"]);

        // 证件台账：只填名称、不选证件类型也允许提交
        expect(canSubmitRecord(false, "护照", true, "certs", "")).toBe(true);
    });

    it("2b. [P0] 修复主页一键快捷记一笔（4 模式）与车耗统计读取 totalCost", async () => {
        const overviewSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/overview.svelte"), "utf8");
        const quickEventFlowSrc = fs.readFileSync(path.join(ROOT, "src/panels/quick-event-flow.svelte"), "utf8");
        const quickEventSaverSrc = fs.readFileSync(path.join(ROOT, "src/core/quick-event-saver.ts"), "utf8");

        // 主页加油/充电不得因未填金额/里程而拦截，也不得在空车辆库时强跳走放弃保存
        expect(overviewSrc).not.toContain('t("home.quickFuelRequired")');
        expect(overviewSrc).not.toMatch(/if\s*\(!vRows\.length\)\s*\{[^}]*openQuickEvent\("fuel"\);\s*return;/);
        // 主页快捷录入必须有内联错误/成功状态与自动启用模块
        expect(overviewSrc).toContain("quickError");
        expect(overviewSrc).toContain("autoEnable: true");
        expect(quickEventSaverSrc).toContain("autoEnable");

        // 快捷流水弹窗：健康体征不再在空成员时拦截保存；加油表单去掉 * 与 required
        expect(quickEventFlowSrc).not.toMatch(/if\s*\(!vitalMemberId\)\s*\{/);
        expect(quickEventFlowSrc).not.toContain('t("capture.amountCny")} *');
        expect(quickEventFlowSrc).not.toContain('t("capture.fuelLiters")} *');
        expect(quickEventFlowSrc).not.toContain('t("capture.currentMileage")} *');
        expect(quickEventFlowSrc).not.toContain('t("capture.diastolic")} *');

        // computeOverviewFinancialSummary 必须读取 buildFuelingLog 写入的 totalCost 字段
        const summary = await computeOverviewFinancialSummary(
            {
                settings: {
                    dbRefs: { vehicles: { avId: "av-veh", columns: { name: "c-n" } } },
                } as any,
            },
            {
                now: new Date(2026, 10, 27),
                renderLedgerFn: async () => ({ rows: [{ itemID: "veh-1", cells: {} }] }),
                loadRowLogsFn: async () => ({
                    "av-veh|veh-1": {
                        fuelings: [{ kind: "fuel", date: "2026-11-27", totalCost: 380, odometer: 0, quantity: 46 }],
                    },
                }),
            },
        );
        expect(summary.vehicleMonthCost).toBe(380);
        expect(summary.monthlyVehicleAndSubTotal).toBe(380);
    });

    it("3. [P1] 全功能走查修复：Spotlight 跨屏位置查找、台账列显隐即时响应、弹窗缺库提示", () => {
        const tabPanelSrc = fs.readFileSync(path.join(ROOT, "src/panels/tab-panel.svelte"), "utf8");
        const ledgerSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger.svelte"), "utf8");
        const ledgerModalsSrc = fs.readFileSync(path.join(ROOT, "src/core/ledger-modals.ts"), "utf8");

        // tab-panel 挂载时即监听 siyuan-home:open-location，确保 Spotlight > 位置查找在任意屏可用
        expect(tabPanelSrc).toContain("siyuan-home:open-location");

        // 台账列显隐切换后必须触发响应式更新
        expect(ledgerSrc).toContain("colVisTick");

        // ledger-modals 缺 avId 时不得静默 return，必须给出提示
        expect(ledgerModalsSrc).not.toMatch(/export async function openEnergyDashboardModal[\s\S]*?if\s*\(!ref\?\.avId \|\| active !== "vehicles"\)\s*return;/);
        expect(ledgerModalsSrc).not.toMatch(/export async function openFavorsReportModal[\s\S]*?if\s*\(!ref\?\.avId \|\| !ref\.columns\)\s*return;/);
    });
});
