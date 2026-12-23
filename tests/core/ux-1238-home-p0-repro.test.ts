import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

// topic#170 管家 3 条 P0 复现合同：只读源码避免依赖新增 helper，基线可直接红、修复后绿。
describe("2026.12.38 管家 P0 复现（基线红 / 修复绿）", () => {
    it("HM-P0-1: 批量顺延使用当前成员筛选后的逾期集合，而不是 allReminders，并带名下文案", () => {
        const overview = read("src/panels/screens/overview.svelte");
        expect(overview).toContain("selectOverdueReminderIds(reminders)");
        expect(overview).not.toContain("allReminders.filter((r: Reminder) => r.level === \"overdue\")");
        expect(overview).toContain("dash.overduePostponedFor");
    });

    it("HM-P0-2: 快捷加油路由到完整弹层并显式选车/展示可编辑单价升数，不再首车+建默认车+写死估值", () => {
        const overview = read("src/panels/screens/overview.svelte");
        expect(overview).toMatch(/if \(quickPreset === "fuel"\) \{\s*openQuickCaptureWithDraft\(\);/);
        expect(overview).not.toContain("home-quick:vehicles:init");
        expect(overview).not.toContain("let targetVehicleId = vRows[0]");
        expect(overview).not.toContain("const unitPrice = isCharging ? 1.2 : 8.2");
        const flow = read("src/panels/quick-event-flow.svelte");
        expect(flow).not.toContain("selectedVehicleId = vehiclesList[0].itemID");
        expect(flow).toContain("resolveStoredFuelVehicle");
        expect(flow).toContain("capture.selectVehiclePlaceholder");
    });

    it("HM-P0-3: 台账搜索/筛选按模块 keyed，不从 panelMemory 全局旧筛选恢复", () => {
        const ledger = read("src/panels/screens/ledger.svelte");
        expect(ledger).toContain("ledgerSearchByModule");
        expect(ledger).toContain("ledgerFilterByModule");
        expect(ledger).toContain("searchByModule[active] ?? \"\"");
        expect(ledger).not.toContain("let searchText = $state(panelMemory.ledgerSearch)");
        expect(ledger).toMatch(/delete searchByModule\[next\];/);
    });
});
