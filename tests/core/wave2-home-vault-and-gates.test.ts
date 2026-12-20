import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";

vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));

import LvHomePlugin from "@/index";
import {
    lvAi,
    lvSnapshotVault,
    setLvEcosystemToggles,
    getLvEcosystemToggles,
} from "@/libs/lv-notice-kit";
import { defaultSettings, saveSettings } from "@/core/settings";
import { defaultRuntime, saveRuntime } from "@/core/hub/runtime-store";
import { saveRowLogs } from "@/core/rowlog";
import {
    exportHomeSnapshot,
    countHomeSnapshotRecords,
    previewHomeSnapshotDiff,
    restoreHomeSnapshotMerge,
    sanitizeHomeSettingsForBackup,
    registerHomeSnapshotVault,
    isHomeVaultRegistered,
} from "@/core/vault-adapter";
import {
    runUnifiedAiPrompt,
    parseQuickEntryWithAi,
    auditLifeHealthWithAi,
    resolveHomeAiDestinationInfo,
} from "@/core/ai-nlp";
import { requestAiDecomposition, isAiConfigured } from "@/core/micro-decomposition";
import { buildModuleHealthGuidance } from "@/core/settings-maintenance";
import { sanitizeValueForDr } from "@/core/migration-v2";
import { bindDialogA11y } from "@/core/dialog-a11y";

function createInMemoryPlugin(overrides: Record<string, any> = {}) {
    const store = new Map<string, any>();
    return {
        app: {},
        id: "siyuan-home",
        settings: defaultSettings(),
        runtime: defaultRuntime(),
        scan: { reminders: [], counts: { overdue: 0, soon: 0, lead: 0 }, scannedAt: new Date().toISOString(), errors: [], stale: false, derived: [], byModule: {} },
        emitHubChanged: vi.fn(),
        refreshHub: vi.fn().mockResolvedValue(undefined),
        loadData: vi.fn(async (name: string) => store.has(name) ? JSON.parse(JSON.stringify(store.get(name))) : null),
        saveData: vi.fn(async (name: string, val: any) => {
            store.set(name, JSON.parse(JSON.stringify(val)));
        }),
        _store: store,
        ...overrides,
    };
}

describe("Wave 2 · 小驴管家 lvSnapshotVault 容灾接入 + 隐蔽备份修复 + AI 隐私闸门 + 体验微创", () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        setLvEcosystemToggles({
            aiSiyuanOnly: false,
            autoSnapshotVault: true,
            aiSharedKeyAllowedPlugins: { "siyuan-home": true },
        });
    });

    afterEach(() => {
        setLvEcosystemToggles({
            aiSiyuanOnly: false,
            autoSnapshotVault: true,
            aiSharedKeyAllowedPlugins: { "siyuan-home": true },
        });
        lvSnapshotVault.unregister("siyuan-home");
        vi.unstubAllGlobals();
    });

    describe("1. lvSnapshotVault 容灾适配与隐蔽备份漏洞修复 (msg#5646)", () => {
        it("空库快照 countRecords 严格返回 0；含成员/台账/规则/计划/rowlogs 时精确计数", async () => {
            const plugin = createInMemoryPlugin();
            const emptySnap = await exportHomeSnapshot(plugin);
            expect(countHomeSnapshotRecords(emptySnap)).toBe(0);

            plugin.settings.onboarded = true;
            plugin.settings.members = [{ id: "m-1", name: "家人A", role: "self", createdAt: "2026-11-01" }];
            plugin.settings.dbRefs = {
                certs: { docId: "doc-c", avId: "av-c", columns: { name: "col-1" } },
                vehicles: { docId: "doc-v", avId: "av-v", columns: { name: "col-2" } },
            };
            plugin.settings.budgetLimits = { monthly: 5000 };
            plugin.runtime.memos = [
                { id: "memo-1", title: "交物业费", dueDate: "2026-12-01", createdAt: "2026-11-28" },
            ];
            plugin.runtime.planDates = { "row-1::certs.due": "2026-12-05" };
            await saveRowLogs(plugin as any, {
                "av-v|row-v1": {
                    fuelings: [
                        { date: "2026-11-20", kind: "fuel", quantity: 40, totalCost: 300, at: "2026-11-20T10:00:00Z" },
                        { date: "2026-11-25", kind: "fuel", quantity: 35, totalCost: 260, at: "2026-11-25T10:00:00Z" },
                    ],
                },
            });

            const fullSnap = await exportHomeSnapshot(plugin);
            expect(fullSnap.rowlogs).toBeDefined();
            expect((fullSnap.rowlogs as any)["av-v|row-v1"].fuelings).toHaveLength(2);
            // 1 member + 2 ledgers + (1 onboarded + 1 budgetLimit) + 1 planDate + 1 memo + 2 rowlogs = 9
            expect(countHomeSnapshotRecords(fullSnap)).toBe(9);
        });

        it("KIT-02：快照/手动导出/DR 无损保留普通文本与字段，不再启发式脱敏或丢字段", async () => {
            const plugin = createInMemoryPlugin();
            plugin.settings.onboarded = true;
            plugin.settings.webhookEnabled = true;
            plugin.settings.webhookMode = "bark";
            plugin.settings.webhookUrl = "https://api.day.app/SUPER_SECRET_BARK_TOKEN_999/小驴管家提醒";
            plugin.settings.avatarImage = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAB";
            plugin.settings.members = [
                {
                    id: "m-1",
                    name: "张三",
                    role: "self",
                    notes: "测试 sk-secretkey123456789 和 Bearer token_abc_xyz_999",
                    createdAt: "2026-11-01",
                },
            ];
            (plugin.settings as any).apiKey = "sk-rawApiKeyShouldNeverExport123";
            await saveRowLogs(plugin as any, {
                "av-1|r-1": {
                    quickflows: [{ date: "2026-11-28", token: "secret-row-token", note: "https://api.day.app/BARK2/hi", at: "2026-11-28T08:00:00Z" }],
                },
            });

            const snap = await exportHomeSnapshot(plugin);
            const json = JSON.stringify(snap);

            expect(json).toContain("webhookUrl");
            expect(json).toContain("SUPER_SECRET_BARK_TOKEN_999");
            expect(json).toContain("BARK2");
            expect(json).toContain("sk-secretkey123456789");
            expect(json).toContain("sk-rawApiKeyShouldNeverExport123");
            expect(json).toContain("token_abc_xyz_999");
            expect(json).toContain("secret-row-token");
            expect(json).toContain("data:image/png;base64");
            expect((snap.settings as any).hasWebhookConfigured).toBeUndefined();
            expect((snap.settings as any).apiKey).toBe("sk-rawApiKeyShouldNeverExport123");
            expect((snap.settings as any).webhookUrl).toBe(plugin.settings.webhookUrl);
            expect((snap.settings as any).avatarImage).toBe(plugin.settings.avatarImage);
            expect(((snap.rowlogs as any)["av-1|r-1"].quickflows[0]).token).toBe("secret-row-token");

            // 同步核验手动导出与 migration-v2 DR 无损
            const manualSanitized = sanitizeHomeSettingsForBackup(plugin.settings);
            expect(manualSanitized).toEqual(plugin.settings);
            expect(manualSanitized.webhookUrl).toBe(plugin.settings.webhookUrl);

            const drInput = {
                webhookUrl: "https://api.day.app/DR_BARK_SECRET/msg",
                note: "task-list-template / risk-assessment-2025 / sk-DR_KEY_12345678",
                apiKey: "sk-rawApiKeyShouldNeverExport123",
            };
            const drSanitized = sanitizeValueForDr(drInput);
            expect(drSanitized).toEqual(drInput);

            // 恢复不静默改：写回快照的普通字段/文本
            const target = createInMemoryPlugin();
            expect(await restoreHomeSnapshotMerge(target, JSON.parse(JSON.stringify(snap)))).toBe(true);
            expect((target.settings as any).apiKey).toBe("sk-rawApiKeyShouldNeverExport123");
            expect((target.settings as any).webhookUrl).toBe(plugin.settings.webhookUrl);
            expect((target.settings as any).avatarImage).toBe(plugin.settings.avatarImage);
            expect((target.settings as any).members[0].notes).toContain("sk-secretkey123456789");
            const restoredRowLogs = target._store.get("rowlogs.json") as any;
            expect(restoredRowLogs["av-1|r-1"].quickflows[0].token).toBe("secret-row-token");
            expect(restoredRowLogs["av-1|r-1"].quickflows[0].note).toContain("BARK2");
        });

        it("previewDiff 返回清晰差异摘要，importMerge 无损合并 rowlogs/runtime/settings 且不覆盖本机 webhookUrl", async () => {
            const plugin = createInMemoryPlugin();
            plugin.settings.onboarded = true;
            plugin.settings.webhookUrl = "https://api.day.app/LOCAL_DEVICE_KEEP/notify";
            plugin.settings.webhookEnabled = true;
            plugin.settings.members = [{ id: "m-local", name: "本机成员", role: "self", createdAt: "2026-11-01" }];
            await saveRowLogs(plugin as any, {
                "av-v|r1": {
                    fuelings: [{ date: "2026-11-20", kind: "fuel", quantity: 30, totalCost: 220, at: "2026-11-20T09:00:00Z" }],
                },
            });

            const incoming = {
                version: "0.5.201",
                settings: {
                    onboarded: true,
                    hasWebhookConfigured: true,
                    members: [
                        { id: "m-local", name: "本机成员", role: "self", createdAt: "2026-11-01" },
                        { id: "m-remote", name: "远端新增成员", role: "child", createdAt: "2026-11-02" },
                    ],
                    dbRefs: {
                        certs: { docId: "doc-c", avId: "av-c", columns: { name: "c1" } },
                    },
                    budgetLimits: { food: 3000 },
                },
                runtime: {
                    memos: [{ id: "memo-remote", title: "换机恢复待办", dueDate: "2026-12-10", createdAt: "2026-11-28" }],
                    planDates: { "r1::certs.due": "2026-12-15" },
                    renewHistory: { "r1": [{ from: "2025-11-01", to: "2026-11-01", at: "2025-10-20T00:00:00Z" }] },
                },
                rowlogs: {
                    "av-v|r1": {
                        fuelings: [
                            { date: "2026-11-20", kind: "fuel", quantity: 30, totalCost: 220, at: "2026-11-20T09:00:00Z" },
                            { date: "2026-11-26", kind: "fuel", quantity: 42, totalCost: 315, at: "2026-11-26T09:00:00Z" },
                        ],
                    },
                },
            };

            const diff = await previewHomeSnapshotDiff(plugin, incoming);
            expect(diff.currentCount).toBe(4); // 1 member + (1 onboarded + 1 webhookEnabled) + 1 rowlog
            expect(diff.incomingCount).toBe(10); // 2 members + 1 ledger + (1 onboarded + 1 budget) + (1 plan + 1 renew) + 1 memo + 2 rowlogs
            expect(diff.summary).toContain("操作行日志 1→2");
            expect(diff.summary).toContain("台账绑定 0→1");

            const ok = await restoreHomeSnapshotMerge(plugin, incoming);
            expect(ok).toBe(true);
            expect(plugin.settings.webhookUrl).toBe("https://api.day.app/LOCAL_DEVICE_KEEP/notify");
            expect(plugin.settings.members.map((m: any) => m.id)).toEqual(["m-local", "m-remote"]);
            expect(plugin.settings.dbRefs.certs?.avId).toBe("av-c");
            expect(plugin.runtime.memos.some((m: any) => m.id === "memo-remote")).toBe(true);
            expect(plugin.runtime.planDates["r1::certs.due"]).toBe("2026-12-15");

            const mergedRowlogs = plugin._store.get("rowlogs.json");
            expect(mergedRowlogs["av-v|r1"].fuelings).toHaveLength(2);
            expect(plugin.emitHubChanged).toHaveBeenCalled();
        });

        it("核心保存后节流触发 scheduleAutoBackup，且 onunload 注销适配器后停止触发", async () => {
            const schedSpy = vi.spyOn(lvSnapshotVault, "scheduleAutoBackup").mockImplementation(() => {});
            const unregSpy = vi.spyOn(lvSnapshotVault, "unregister");

            const plugin = createInMemoryPlugin();
            const dispose = registerHomeSnapshotVault(plugin);
            expect(isHomeVaultRegistered(plugin)).toBe(true);
            expect(lvSnapshotVault.getAdapters().some((a) => a.pluginId === "siyuan-home")).toBe(true);

            plugin.settings.onboarded = true;
            await saveSettings(plugin as any, plugin.settings);
            plugin.runtime.memos.push({ id: "m1", title: "测试", dueDate: "2026-12-01", createdAt: "2026-11-28" });
            await saveRuntime(plugin as any, plugin.runtime);
            await saveRowLogs(plugin as any, { "av-1|r1": { quickflows: [{ date: "2026-11-28", at: "2026-11-28T10:00:00Z" }] } });

            expect(schedSpy).toHaveBeenCalledWith("siyuan-home");
            expect(schedSpy).toHaveBeenCalledTimes(3);

            dispose();
            expect(isHomeVaultRegistered(plugin)).toBe(false);
            expect(unregSpy).toHaveBeenCalledWith("siyuan-home");

            schedSpy.mockClear();
            plugin.settings.notifyHour = 9;
            await saveSettings(plugin as any, plugin.settings);
            expect(schedSpy).not.toHaveBeenCalled();
        });

        it("LvHomePlugin onload 注册 lvSnapshotVault，onunload 完整清理适配器", async () => {
            const ls = new Map<string, string>();
            vi.stubGlobal("localStorage", {
                getItem: (k: string) => ls.get(k) ?? null,
                setItem: (k: string, v: string) => ls.set(k, v),
                removeItem: (k: string) => ls.delete(k),
            });
            vi.stubGlobal("MutationObserver", class { observe() {} disconnect() {} });
            vi.stubGlobal("window", {
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                dispatchEvent: vi.fn(),
                clearTimeout: vi.fn(),
                setTimeout: vi.fn(() => 1),
                setInterval: vi.fn(() => 1),
                clearInterval: vi.fn(),
                localStorage: (globalThis as any).localStorage,
            });
            vi.stubGlobal("document", {
                getElementById: () => null,
                querySelectorAll: () => [],
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                createElement: () => ({ style: {}, setAttribute: vi.fn(), remove: vi.fn() }),
            });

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
            expect(isHomeVaultRegistered(p)).toBe(true);
            expect(lvSnapshotVault.getAdapters().some((a) => a.pluginId === "siyuan-home")).toBe(true);

            p.onunload();
            expect(isHomeVaultRegistered(p)).toBe(false);
            expect(lvSnapshotVault.getAdapters().some((a) => a.pluginId === "siyuan-home")).toBe(false);
        });

        it("设置数据管理面板已挂载「立即备份到容灾中心」与「openRestoreWizardDialog」", () => {
            const svelteSrc = fs.readFileSync(path.resolve(import.meta.dirname, "../../src/panels/settings-data-tab.svelte"), "utf8");
            expect(svelteSrc).toContain("lvSnapshotVault.runBackupNow");
            expect(svelteSrc).toContain("lvSnapshotVault.openRestoreWizardDialog");
            expect(svelteSrc).toContain("settings.vaultBackupNow");
            expect(svelteSrc).toContain("settings.vaultRestoreWizard");
        });
    });

    describe("2. AI 隐私统一闸门 (aiSiyuanOnly 硬拦截 + 共享 Key 授权 + 去向标签)", () => {
        it("aiSiyuanOnly 开启时硬拦截外部 AI（runUnifiedAiPrompt 与 requestAiDecomposition 0 次调用 lvAi.chat）", async () => {
            const chatSpy = vi.spyOn(lvAi, "chat").mockResolvedValue({ content: "should never be called", model: "mock" });
            setLvEcosystemToggles({ aiSiyuanOnly: true });
            expect(getLvEcosystemToggles().aiSiyuanOnly).toBe(true);
            expect(resolveHomeAiDestinationInfo().kind).toBe("siyuan");

            await expect(
                runUnifiedAiPrompt([{ role: "user", content: "测试隐私拦截" }]),
            ).rejects.toMatchObject({ name: "LvAiPolicyBlockedError", code: "ai_siyuan_only" });
            expect(chatSpy).not.toHaveBeenCalled();

            await expect(
                requestAiDecomposition({
                    reminder: {
                        id: "r1",
                        moduleId: "certs",
                        ruleKey: "due",
                        rowId: "row-1",
                        title: "测试事项",
                        dueDate: "2026-12-01",
                        daysLeft: 3,
                        level: "soon",
                    },
                    getConfigImpl: () => ({ apiKey: "sk-user-key-1234", endpoint: "https://api.deepseek.com/v1" }),
                }),
            ).rejects.toMatchObject({ name: "LvAiPolicyBlockedError", code: "ai_siyuan_only" });
            expect(chatSpy).not.toHaveBeenCalled();
            expect(isAiConfigured(() => ({ apiKey: "sk-user-key-1234" }))).toBe(false);
        });

        it("aiSiyuanOnly 开启时 parseQuickEntryWithAi / auditLifeHealthWithAi 不外发并安全降级为本地离线规则", async () => {
            const chatSpy = vi.spyOn(lvAi, "chat").mockResolvedValue({ content: "should never leak", model: "mock" });
            setLvEcosystemToggles({ aiSiyuanOnly: true });

            const quick = await parseQuickEntryWithAi("明天买牛奶 25元");
            expect(quick.isAiParsed).toBe(false);
            expect(quick.policyBlocked).toBe(true);
            expect(quick.destinationLabel).toBe("本地离线规则");
            expect(chatSpy).not.toHaveBeenCalled();

            const audit = await auditLifeHealthWithAi({ scan: { reminders: [] } });
            expect(audit.isAiGenerated).toBe(false);
            expect(audit.policyBlocked).toBe(true);
            expect(audit.destinationLabel).toBe("本地离线规则");
            expect(chatSpy).not.toHaveBeenCalled();

            await expect(parseQuickEntryWithAi("明天买牛奶", { throwOnPolicyBlock: true })).rejects.toMatchObject({
                name: "LvAiPolicyBlockedError",
                code: "ai_siyuan_only",
            });
        });

        it("取消共享 Key 授权 (aiSharedKeyAllowedPlugins['siyuan-home'] = false) 时硬拦截共享 Key 外发", async () => {
            const chatSpy = vi.spyOn(lvAi, "chat").mockResolvedValue({ content: "should never be called", model: "mock" });
            vi.spyOn(lvAi, "getConfig").mockReturnValue({ endpoint: "https://api.deepseek.com/v1", hasSecret: true } as any);
            setLvEcosystemToggles({
                aiSiyuanOnly: false,
                aiSharedKeyAllowedPlugins: { "siyuan-home": false },
            });

            await expect(
                runUnifiedAiPrompt([{ role: "user", content: "测试共享 Key 拒绝" }]),
            ).rejects.toMatchObject({ name: "LvAiPolicyBlockedError", code: "ai_shared_key_denied" });
            expect(chatSpy).not.toHaveBeenCalled();
        });
    });

    describe("3. 31 台账自检温和只读引导 + 焦点陷阱 IME/悬浮菜单保护", () => {
        it("buildModuleHealthGuidance 区分缺列（安全补齐）与类型漂移（只读保留绝不覆盖）", () => {
            const t = (k: string) =>
                ({
                    "settings.importDone": "导入完成",
                    "module.vehicles": "车辆档案",
                    "module.certs": "证件管理",
                    "field.mileage": "总里程",
                    "field.plate": "车牌号",
                }[k] ?? k);

            const missingGuide = buildModuleHealthGuidance(
                { moduleId: "vehicles", ok: false, missingColumns: ["mileage"], rows: 3, complete: true },
                t,
            );
            expect(missingGuide.canAdditiveRepair).toBe(true);
            expect(missingGuide.headline).toContain("缺少 1 个推荐字段");
            expect(missingGuide.hint).toContain("绝不覆盖");

            const driftGuide = buildModuleHealthGuidance(
                {
                    moduleId: "certs",
                    ok: false,
                    missingColumns: [],
                    typeDrifts: [{ colKey: "plate", expectedType: "text", actualType: "number" }],
                    rows: 5,
                    complete: true,
                },
                t,
            );
            expect(driftGuide.canAdditiveRepair).toBe(false);
            expect(driftGuide.hasTypeDrift).toBe(true);
            expect(driftGuide.hint).toContain("绝不静默覆盖");
        });

        it("bindDialogA11y 在 IME 合成态 (isComposing/229) 与思源原生悬浮菜单 (.b3-menu) 内按下 Esc 不误关弹窗", () => {
            const listeners: Record<string, ((e: any) => void)[]> = {};
            const menuEl = { closest: (sel: string) => (sel.includes(".b3-menu") ? menuEl : null) };
            const element = {
                classList: { add: vi.fn() },
                addEventListener: vi.fn((event: string, fn: (e: any) => void) => {
                    listeners[event] = listeners[event] || [];
                    listeners[event].push(fn);
                }),
                removeEventListener: vi.fn(),
                querySelector: vi.fn(() => null),
                querySelectorAll: vi.fn(() => []),
            };
            (globalThis as any).document = { activeElement: null, querySelectorAll: () => [] };

            const destroySpy = vi.fn();
            bindDialogA11y({ dlg: { element: element as any, destroy: destroySpy } });

            // 1. IME 合成期 Esc 不关窗
            for (const fn of listeners.keydown || []) {
                fn({ key: "Escape", isComposing: true, preventDefault: vi.fn(), stopPropagation: vi.fn() });
                fn({ key: "Escape", keyCode: 229, preventDefault: vi.fn(), stopPropagation: vi.fn() });
            }
            expect(destroySpy).not.toHaveBeenCalled();

            // 2. 悬浮菜单 (.b3-menu) 内 Esc 不关窗
            for (const fn of listeners.keydown || []) {
                fn({ key: "Escape", target: menuEl, preventDefault: vi.fn(), stopPropagation: vi.fn() });
            }
            expect(destroySpy).not.toHaveBeenCalled();

            // 3. 正常 Esc 关窗
            for (const fn of listeners.keydown || []) {
                fn({ key: "Escape", preventDefault: vi.fn(), stopPropagation: vi.fn() });
            }
            expect(destroySpy).toHaveBeenCalledTimes(1);
        });
    });
});
