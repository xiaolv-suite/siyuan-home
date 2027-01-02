import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
    HOME_SANDBOX_LEDGER_COUNT,
    clearHomeSandbox,
    createCleanHomeSandboxState,
    enterHomeSandbox,
    isHomeSandboxClean,
    selectHomeSandboxLedger,
    toggleHomeSandboxReminder,
    useHomeSandboxItem,
} from "../src/core/sandbox-mode";

describe("T-P1-09 小驴管家沙盒（纯内存 5 默认本）", () => {
    it("空库一键进入 5 个默认本，每个本有示例行与提醒，且进入幂等", () => {
        const s1 = enterHomeSandbox(createCleanHomeSandboxState(), 1000);
        expect(s1.active).toBe(true);
        expect(s1.ledgers).toHaveLength(5);
        expect(s1.ledgers).toHaveLength(HOME_SANDBOX_LEDGER_COUNT);
        expect(s1.ledgers.map((l) => l.id)).toEqual(["certs", "health", "assets-real", "medicine", "memberships"]);
        for (const ledger of s1.ledgers) {
            expect(ledger.items.length).toBeGreaterThan(0);
            expect(ledger.reminders.length).toBeGreaterThan(0);
        }
        expect(s1.activeLedgerId).toBe("certs");
        expect(enterHomeSandbox(s1, 2000)).toBe(s1);
    });

    it("切换默认本、模拟使用示例行、处理/撤销提醒只在内存状态生效且幂等", () => {
        let s = enterHomeSandbox(null, 1000);
        s = selectHomeSandboxLedger(s, "medicine");
        expect(s.activeLedgerId).toBe("medicine");
        expect(selectHomeSandboxLedger(s, "medicine")).toBe(s);
        expect(selectHomeSandboxLedger(s, "not-exist")).toBe(s);

        s = useHomeSandboxItem(s, "medicine", "medicine-ibuprofen");
        expect(s.usedItemIds).toEqual(["medicine-ibuprofen"]);
        expect(s.lastUsedId).toBe("medicine-ibuprofen");
        expect(useHomeSandboxItem(s, "medicine", "medicine-ibuprofen")).toBe(s);
        expect(useHomeSandboxItem(s, "medicine", "not-exist")).toBe(s);

        s = toggleHomeSandboxReminder(s, "medicine-rem-ibuprofen");
        expect(s.handledReminderIds).toEqual(["medicine-rem-ibuprofen"]);
        s = toggleHomeSandboxReminder(s, "medicine-rem-ibuprofen");
        expect(s.handledReminderIds).toEqual([]);
        expect(toggleHomeSandboxReminder(s, "not-exist")).toBe(s);
    });

    it("一键清空零残留且重复清空幂等", () => {
        let s = enterHomeSandbox(null, 1000);
        s = selectHomeSandboxLedger(s, "memberships");
        s = useHomeSandboxItem(s, "memberships", "memberships-video");
        s = toggleHomeSandboxReminder(s, "memberships-rem-video");
        expect(isHomeSandboxClean(s)).toBe(false);
        const clean = clearHomeSandbox();
        expect(isHomeSandboxClean(clean)).toBe(true);
        expect(clean).toEqual(createCleanHomeSandboxState());
        expect(clean.active).toBe(false);
        expect(clean.ledgers).toEqual([]);
        expect(clean.activeLedgerId).toBeNull();
        expect(clean.handledReminderIds).toEqual([]);
        expect(clean.usedItemIds).toEqual([]);
        expect(clean.lastUsedId).toBeNull();
        expect(clean.openedAt).toBeNull();
        expect(clearHomeSandbox()).toEqual(clean);
        expect(isHomeSandboxClean(null)).toBe(true);
    });

    it("源码契约：沙盒模型不含持久化/思源写库接口，UI 仅在组件内存持有状态", () => {
        const model = readFileSync(resolve(__dirname, "../src/core/sandbox-mode.ts"), "utf8");
        expect(model).not.toMatch(/localStorage|sessionStorage|storageManager|persist|setStorage|saveData|request\b/i);
        expect(model).not.toMatch(/insertBlock|appendBlock|createDocWithMd|\/api\/av\/|addAttributeView|setBlockAttrs/i);
        const panel = readFileSync(resolve(__dirname, "../src/panels/tab-panel.svelte"), "utf8");
        expect(panel).toContain("SandboxLauncherView");
        expect(panel).toContain('loadHomeChunk("sandbox")');
        const launcher = readFileSync(resolve(__dirname, "../src/panels/SandboxLauncher.svelte"), "utf8");
        expect(launcher).toContain("home-sandbox-enter");
        expect(launcher).toContain("home-sandbox-clear-top");
        expect(launcher).not.toMatch(/localStorage|sessionStorage|plugin\.settings|request\b/i);
    });
});
