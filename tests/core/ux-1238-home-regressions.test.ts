import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
    filterOverviewRemindersByMember,
    selectOverdueReminderIds,
} from "@/core/overview-view-model";
import { resolveStoredFuelVehicle } from "@/core/fuel";
import { getLedgerModuleSession, panelSession, setLedgerModuleSession } from "@/panels/panel-session";
import { findDuplicateMemberDraft, validateMemberDraft } from "@/core/member-validation";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("2026.12.38 体验首包（topic#170）管家 P0 复现回归", () => {
    it("HM-P0-1: 成员筛选后批量顺延只动当前筛选成员的逾期提醒，文案注明名下 N 条", () => {
        const reminders = [
            { id: "a-overdue", memberId: "member-a", level: "overdue" as const, daysLeft: -2 },
            { id: "b-overdue", memberId: "member-b", level: "overdue" as const, daysLeft: -1 },
            { id: "a-soon", memberId: "member-a", level: "soon" as const, daysLeft: 3 },
        ];
        const scoped = filterOverviewRemindersByMember(reminders, "member-a");
        expect(scoped.map((r) => r.id)).toEqual(["a-overdue", "a-soon"]);
        expect(selectOverdueReminderIds(scoped)).toEqual(["a-overdue"]);
        expect(selectOverdueReminderIds(filterOverviewRemindersByMember(reminders, undefined)))
            .toEqual(["a-overdue", "b-overdue"]);

        const overviewSrc = read("src/panels/screens/overview.svelte");
        expect(overviewSrc).toContain("selectOverdueReminderIds(reminders)");
        expect(overviewSrc).not.toContain("allReminders.filter((r: Reminder) => r.level === \"overdue\")");
        expect(overviewSrc).toContain("dash.overduePostponedFor");
        const zh = JSON.parse(read("public/i18n/zh-CN.json"));
        expect(zh["dash.overduePostponedFor"]).toContain("\${name}");
        expect(zh["dash.overduePostponedFor"]).toContain("\${n}");
        expect(zh["dash.overduePostponedFor"]).toContain("已顺延");
    });

    it("HM-P0-2: 快捷加油打开完整弹层，必须显式选车（两车/无车不静默首车/建默认车/写死估值）", () => {
        const vehicles = [{ itemID: "veh-a", name: "A" }, { itemID: "veh-b", name: "B" }];
        expect(resolveStoredFuelVehicle(vehicles, undefined)).toBeUndefined();
        expect(resolveStoredFuelVehicle(vehicles, "missing")).toBeUndefined();
        expect(resolveStoredFuelVehicle(vehicles, "veh-b")).toEqual(vehicles[1]);
        expect(resolveStoredFuelVehicle([], "veh-a")).toBeUndefined();

        const overviewSrc = read("src/panels/screens/overview.svelte");
        expect(overviewSrc).not.toContain("saveQuickFuelingRecord");
        expect(overviewSrc).not.toContain("home-quick:vehicles:init");
        expect(overviewSrc).not.toContain("let targetVehicleId = vRows[0]");
        expect(overviewSrc).not.toContain("const unitPrice = isCharging ? 1.2 : 8.2");
        expect(overviewSrc).toMatch(/if \(quickPreset === "fuel"\) \{\s*openQuickCaptureWithDraft\(\);/);
        expect(overviewSrc).toContain("home.quickFuelModalHint");

        const quickFlowSrc = read("src/panels/quick-event-flow.svelte");
        expect(quickFlowSrc).not.toContain("selectedVehicleId = vehiclesList[0].itemID");
        expect(quickFlowSrc).toContain("resolveStoredFuelVehicle");
        expect(quickFlowSrc).toContain("capture.selectVehiclePlaceholder");
        expect(quickFlowSrc).toContain("capture.unitPrice");
        expect(quickFlowSrc).toContain("capture.fuelLiters");
    });

    it("HM-P0-2 回归：无保存单价不预填/回写估价，仅在已有保存值或用户手动输入后写回", async () => {
        const fuelMod: any = await import("@/core/fuel");
        const defaultsMod: any = await import("@/core/quick-defaults");
        const resolveStoredUnitPrice = fuelMod.resolveStoredUnitPrice;
        const buildFuelingQuickDefaults = defaultsMod.buildFuelingQuickDefaults;
        expect(typeof resolveStoredUnitPrice).toBe("function");
        expect(typeof buildFuelingQuickDefaults).toBe("function");
        // 无保存值：不预填硬编码 8.25 / 1.20
        expect(resolveStoredUnitPrice(undefined)).toBeUndefined();
        expect(resolveStoredUnitPrice(undefined)).not.toBe(8.25);
        expect(resolveStoredUnitPrice(undefined)).not.toBe(1.2);
        // 已有保存值/用户手动输入：保留并写回
        expect(resolveStoredUnitPrice(7.68)).toBe(7.68);

        const plugin: any = { runtime: {} };
        const noPricePatch = buildFuelingQuickDefaults({
            vehicleId: "veh-1", kind: "fuel", amount: 300, liters: 36.36, unitPrice: undefined,
        });
        expect(Object.prototype.hasOwnProperty.call(noPricePatch, "fuelPrice")).toBe(false);
        defaultsMod.saveQuickDefaults(plugin, noPricePatch);
        const savedNoPrice = defaultsMod.loadQuickDefaults(plugin);
        expect(savedNoPrice.fuelVehicleId).toBe("veh-1");
        expect(savedNoPrice.fuelAmount).toBe(300);
        expect(Object.prototype.hasOwnProperty.call(savedNoPrice, "fuelPrice")).toBe(false);

        const chargeNoPricePatch = buildFuelingQuickDefaults({
            vehicleId: "veh-1", kind: "charging", amount: 50, liters: 40, unitPrice: undefined,
        });
        expect(Object.prototype.hasOwnProperty.call(chargeNoPricePatch, "chargePrice")).toBe(false);

        const manualPatch = buildFuelingQuickDefaults({
            vehicleId: "veh-2", kind: "fuel", amount: 300, liters: 36.36, unitPrice: 8.25,
        });
        expect(manualPatch.fuelPrice).toBe(8.25);
        defaultsMod.saveQuickDefaults(plugin, manualPatch);
        expect(defaultsMod.loadQuickDefaults(plugin).fuelPrice).toBe(8.25);

        const quickFlowSrc = read("src/panels/quick-event-flow.svelte");
        expect(quickFlowSrc).not.toContain("qDefs.fuelPrice ?? 8.25");
        expect(quickFlowSrc).not.toContain("qDefs.chargePrice ?? 1.20");
        expect(quickFlowSrc).toContain("resolveStoredUnitPrice");
    });

    it("HM-P0-1 回归：逾期计数与顺延集合共用同一谓词（level=overdue 与 daysLeft<0 不漂移）", async () => {
        const { bucketUpcomingReminders } = await import("@/core/overview-view-model");
        const reminders: any[] = [
            { id: "neg", memberId: "a", level: "soon", daysLeft: -1 },
            { id: "lvl", memberId: "a", level: "overdue", daysLeft: 2 },
            { id: "normal", memberId: "a", level: "soon", daysLeft: 5 },
        ];
        const buckets = bucketUpcomingReminders(reminders);
        expect(buckets.overdueCount).toBe(2);
        expect(selectOverdueReminderIds(reminders)).toEqual(["neg", "lvl"]);
    });

    it("HM-P0-3: 台账搜索/筛选按模块 keyed 隔离，证件搜护照不会带给购物", () => {
        const plugin: object = {};
        const session = panelSession(plugin);
        setLedgerModuleSession(session, "certs", { search: "护照", memberId: "m-1", category: "cert" });
        expect(getLedgerModuleSession(session, "certs")).toEqual({ search: "护照", memberId: "m-1", category: "cert" });
        expect(getLedgerModuleSession(session, "shopping")).toEqual({ search: "", memberId: "", category: "" });
        setLedgerModuleSession(session, "shopping", { search: "牛奶", category: "food" });
        expect(getLedgerModuleSession(session, "certs")).toEqual({ search: "护照", memberId: "m-1", category: "cert" });
        expect(getLedgerModuleSession(session, "shopping")).toEqual({ search: "牛奶", memberId: "", category: "food" });
        setLedgerModuleSession(session, "certs", { search: "", memberId: "", category: "" });
        expect(getLedgerModuleSession(session, "certs")).toEqual({ search: "", memberId: "", category: "" });

        const ledgerSrc = read("src/panels/screens/ledger.svelte");
        expect(ledgerSrc).toContain("ledgerSearchByModule");
        expect(ledgerSrc).toContain("ledgerFilterByModule");
        expect(ledgerSrc).toContain("searchByModule[active] ?? \"\"");
        expect(ledgerSrc).toMatch(/delete searchByModule\[next\];/);
        expect(ledgerSrc).toMatch(/delete filterByModule\[next\];/);
    });
});

describe("2026.12.38 体验首包（topic#170）管家 U1/U2 改善回归", () => {
    it("HM-UX-04: 设置页未保存关闭三选一守卫与保存中禁关已接线", () => {
        const settingsSrc = read("src/panels/settings.svelte");
        expect(settingsSrc).toContain("openUnsavedChangesDialog");
        expect(settingsSrc).toContain("requestCloseSettings");
        expect(settingsSrc).toContain("if (saving || migrationBusy || demoBusy) return;");
        expect(settingsSrc).toContain('data-action="continue"');
        expect(settingsSrc).toContain('data-action="discard"');
        expect(settingsSrc).toContain('data-action="save"');
        expect(settingsSrc).toContain("settings.saveChanges");
        expect(settingsSrc).toContain("settings.discardChanges");
        expect(settingsSrc).toContain("settings.continueEditing");
        expect(settingsSrc).toContain("onGuardKeydown");
        expect(settingsSrc).toContain("onScrimClick");
        expect(settingsSrc).toContain("onCloseButtonClick");
        expect(settingsSrc).toContain("revertDraft(false)");
    });

    it("HM-UX-05①: 模块停用直做并给出 5s 撤销胶囊，撤销后开关视觉回写为开启", () => {
        const modulesSrc = read("src/panels/settings-modules-tab.svelte");
        expect(modulesSrc).toContain("if (input) input.checked = true;");
        expect(modulesSrc).toMatch(/onchange=\{\(e\) => toggleModule\(mod\.id, mod\.alwaysOn, e\.currentTarget as HTMLInputElement\)\}/);
        expect(modulesSrc).toMatch(/draftEnabled = draftEnabled\.filter[\s\S]*?notifyUndo\([\s\S]*?next\.splice[\s\S]*?draftEnabled = next;[\s\S]*?if \(input\) input\.checked = true;/);
    });

    it("HM-UX-05②: 成员草稿共用 validateMemberDraft，空名/重名与设置页内联错误聚焦一致", () => {
        const existing = [{ id: "m-1", name: "妈妈" }, { id: "m-2", name: "爸爸" }];
        expect(validateMemberDraft({ id: "m-new", name: "   " }, existing)).toEqual({
            ok: false, name: "", error: "ledger.nameRequired", duplicate: false,
        });
        expect(validateMemberDraft({ id: "m-new", name: "妈妈" }, existing).duplicate).toBe(true);
        expect(validateMemberDraft({ id: "m-1", name: "妈妈" }, existing, { editId: "m-1" }).duplicate).toBe(false);
        expect(findDuplicateMemberDraft([...existing, { id: "m-new", name: "妈妈" }], existing))
            .toEqual({ id: "m-new", name: "妈妈" });
        expect(findDuplicateMemberDraft(existing, existing)).toBeNull();

        const settingsSrc = read("src/panels/settings.svelte");
        expect(settingsSrc).toContain("validateMemberDraft");
        expect(settingsSrc).toContain("findDuplicateMemberDraft");
        expect(settingsSrc).toContain("membersTab?.focusMemberName");
        expect(settingsSrc).toContain("nameErrors={memberNameErrors}");
        expect(settingsSrc).toContain('newMember("", "other")');
        expect(settingsSrc).toContain("name: m.name.trim()");
        expect(settingsSrc).not.toContain('name: m.name.trim() || "?"');

        const membersTabSrc = read("src/panels/settings-members-tab.svelte");
        expect(membersTabSrc).toContain("export function focusMemberName");
        expect(membersTabSrc).toContain("data-member-name-id={m.id}");
        expect(membersTabSrc).toContain("aria-invalid={Boolean(nameErrors?.[m.id])}");
        expect(membersTabSrc).toContain("lv-record-field-error");
        expect(membersTabSrc).toMatch(/if \(count > lastMemberCount\)/);

        const editorSrc = read("src/panels/screens/member-form-editor.svelte");
        expect(editorSrc).toContain("validateMemberDraft");
        expect(editorSrc).not.toContain('(plugin.settings.members ?? []).some((m: any) => m.name.trim() === name.trim())');
    });
});
