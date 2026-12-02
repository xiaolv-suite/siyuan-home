import { describe, it, expect, vi, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as ledgerLoader from "@/core/ledger-data-loader";
import { ScannerOrchestrator } from "@/core/hub/scanner-orchestrator";
import * as scanner from "@/core/hub/scanner";
import { defaultRuntime } from "@/core/hub/runtime";
import { defaultSettings } from "@/core/settings";
import { SCHEMA_CATALOG } from "@/core/schema-catalog";
import { initEcosystemIntegration } from "@/core/ecosystem-integration";
import { registerPluginContextMenus } from "@/core/plugin-context-menus";
import { toggleReminderPin } from "@/core/hub/actions";
import { executeMicroDecomposition } from "@/core/micro-decomposition";

vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));
vi.mock("@/index.scss", () => ({}));

import LvHomePlugin from "@/index";
import { loadRuntime } from "@/core/hub/runtime";
import { loadSettings } from "@/core/settings";

const ROOT = path.resolve(__dirname, "../..");

function createMemoryPlugin(initialRuntime = defaultRuntime(), extra: Record<string, any> = {}) {
    const store: Record<string, string> = {
        "hub-runtime.json": JSON.stringify(initialRuntime),
    };
    const plugin: any = {
        app: { plugins: [] },
        settings: { ...defaultSettings(), ...extra.settings },
        runtime: JSON.parse(JSON.stringify(initialRuntime)),
        schemaCatalog: SCHEMA_CATALOG,
        ledgerEpoch: 0,
        i18n: { "module.certs": "证件管理", butler: "小驴管家" },
        i18nText: (k: string) => k,
        loadData: vi.fn(async (n: string) => (store[n] ? JSON.parse(store[n]) : null)),
        saveData: vi.fn(async (n: string, v: unknown) => {
            store[n] = JSON.stringify(v);
        }),
        emitHubChanged: vi.fn(),
        updateStatusbar: vi.fn(),
        openRemindersScreen: vi.fn(),
        openModuleTab: vi.fn(),
        refreshHub: vi.fn().mockResolvedValue(undefined),
        ...extra,
    };
    return { plugin, store };
}

describe("小驴管家证件管理页频繁闪烁双层根因专项回归", () => {
    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
        delete (window as any).siyuanCheckin;
        delete (window as any).LvCheckin;
        delete (window as any).xiaolvCheckin;
        delete (window as any).lvCheckin;
    });

    it("1. ledger.svelte：空台账静默刷新零闪烁，且 columnsSig / settings-replaced / 外部 ws-main 均触发无骨架重载", () => {
        const ledgerSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger.svelte"), "utf8");
        const tabPanelSrc = fs.readFileSync(path.join(ROOT, "src/panels/tab-panel.svelte"), "utf8");

        expect(ledgerSrc).not.toMatch(/else\s+if\s*\(\s*rows\.length\s*===\s*0\s*\)\s*\{\s*loading\s*=\s*true;/);
        expect(ledgerSrc).toContain("loadedLedgerKey");
        expect(ledgerSrc).toContain("forceSkeleton");
        expect(ledgerSrc).toMatch(/onLoad=\{\(\)\s*=>\s*void\s+load\(false,\s*true\)\}/);
        expect(ledgerSrc).toContain("shouldShowLedgerSkeleton");
        expect(ledgerSrc).toContain("computeColumnsSig");
        expect(ledgerSrc).toContain("buildLedgerTriggerKey");
        expect(tabPanelSrc).toMatch(/onSettingsReplaced[\s\S]*?plugin\.ledgerEpoch/);

        const shouldShowLedgerSkeleton = (ledgerLoader as any).shouldShowLedgerSkeleton as (opts: {
            isModuleSwitch: boolean;
            forceSkeleton: boolean;
            loadedLedgerKey: string;
            currentKey: string;
        }) => boolean;
        const computeColumnsSig = (ledgerLoader as any).computeColumnsSig as (columns?: Record<string, string>) => string;
        const buildLedgerTriggerKey = (ledgerLoader as any).buildLedgerTriggerKey as (opts: {
            active: string;
            avId?: string;
            columnsSig?: string;
            ledgerEpoch?: number;
            scanSig?: string;
            pendingRequestId?: string;
        }) => string;

        expect(typeof shouldShowLedgerSkeleton).toBe("function");
        expect(typeof computeColumnsSig).toBe("function");
        expect(typeof buildLedgerTriggerKey).toBe("function");

        // 场景 A：首次进入 certs (0 行) -> 展示骨架屏，完成后写入 loadedLedgerKey
        let loadedLedgerKey = "";
        const certsKey = "certs:av-certs";
        let loading = shouldShowLedgerSkeleton({
            isModuleSwitch: true,
            forceSkeleton: false,
            loadedLedgerKey,
            currentKey: certsKey,
        });
        expect(loading).toBe(true);
        const rows: any[] = [];
        const loadError = "";
        loadedLedgerKey = certsKey;
        loading = false;
        const emptyLedgerState = () => !loading && !loadError && Boolean("av-certs") && rows.length === 0;
        expect(emptyLedgerState()).toBe(true);

        // 场景 B：连续 5 次后台刷新 load(false)，loading 恒为 false，emptyLedgerState 恒为 true
        for (let i = 0; i < 5; i++) {
            const nextLoading = shouldShowLedgerSkeleton({
                isModuleSwitch: false,
                forceSkeleton: false,
                loadedLedgerKey,
                currentKey: certsKey,
            });
            expect(nextLoading).toBe(false);
            expect(emptyLedgerState()).toBe(true);
        }

        // 场景 C：非台账事件（lv-exam:stats/pullCheckinSummary）不改 ledgerEpoch/columnsSig/scanSig -> triggerKey 一致不重拉
        const colsA = computeColumnsSig({ name: "c1", expiry: "c2" });
        const k1 = buildLedgerTriggerKey({ active: "certs", avId: "av-certs", columnsSig: colsA, ledgerEpoch: 0, scanSig: "T1", pendingRequestId: "" });
        const k2 = buildLedgerTriggerKey({ active: "certs", avId: "av-certs", columnsSig: colsA, ledgerEpoch: 0, scanSig: "T1", pendingRequestId: "" });
        expect(k1).toBe(k2);

        // 场景 D：settings-replaced 修改列映射（avId 不变）-> columnsSig 与 ledgerEpoch 改变 -> 触发静默重载（loading 仍为 false）
        const colsB = computeColumnsSig({ name: "c1", expiry: "c2", number: "c3" });
        const kSettings = buildLedgerTriggerKey({ active: "certs", avId: "av-certs", columnsSig: colsB, ledgerEpoch: 1, scanSig: "T1", pendingRequestId: "" });
        expect(kSettings).not.toBe(k1);
        expect(shouldShowLedgerSkeleton({
            isModuleSwitch: false,
            forceSkeleton: false,
            loadedLedgerKey,
            currentKey: certsKey,
        })).toBe(false);

        // 场景 E：30s 窗口内外部 ws-main 触发 ledgerEpoch++ + refreshHub(undefined, true) -> triggerKey 变更 -> 静默重载（loading 仍为 false）
        const kWs = buildLedgerTriggerKey({ active: "certs", avId: "av-certs", columnsSig: colsB, ledgerEpoch: 2, scanSig: "T2", pendingRequestId: "" });
        expect(kWs).not.toBe(kSettings);
        expect(shouldShowLedgerSkeleton({
            isModuleSwitch: false,
            forceSkeleton: false,
            loadedLedgerKey,
            currentKey: certsKey,
        })).toBe(false);

        // 场景 F：切换模块或手动点击“重试读取”仍正常显示骨架屏
        expect(shouldShowLedgerSkeleton({
            isModuleSwitch: true,
            forceSkeleton: false,
            loadedLedgerKey,
            currentKey: "vehicles:av-veh",
        })).toBe(true);
        expect(shouldShowLedgerSkeleton({
            isModuleSwitch: false,
            forceSkeleton: true,
            loadedLedgerKey,
            currentKey: certsKey,
        })).toBe(true);
    });

    it("2. scanner-orchestrator & toggleReminderPin/微拆解：缓存命中不广播，且置顶/微拆解在30s缓存窗口内经 notifyHubChanged 即时更新", async () => {
        const remindersSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/reminders.svelte"), "utf8");
        expect(remindersSrc).not.toMatch(/toggleReminderPin[\s\S]{0,80}plugin\.refreshHub\(\)/);

        const p: any = new (LvHomePlugin as any)({ app: {}, id: "siyuan-home" });
        const store = new Map<string, any>();
        p.settings = { ...defaultSettings(), enabledModules: ["certs"] };
        p.runtime = defaultRuntime();
        p.loadData = vi.fn(async (k: string) => store.get(k) ?? null);
        p.saveData = vi.fn(async (k: string, v: any) => { store.set(k, JSON.parse(JSON.stringify(v))); });
        p.updateStatusbar = vi.fn();
        p.registerLaunchpadEntry = vi.fn();

        const listener = vi.fn();
        p.hubListeners.add(listener);

        const remItem = {
            id: "r1::certs.expiry",
            moduleId: "certs",
            ruleKey: "expiry",
            rowId: "r1",
            title: "护照",
            dueDate: "2026-12-10",
            daysLeft: 8,
            level: "soon" as const,
        };
        const runScanSpy = vi.spyOn(scanner, "runScan").mockResolvedValue({
            reminders: [remItem],
            counts: { overdue: 0, soon: 1, lead: 0 },
            scannedAt: "2026-12-02T10:00:00.000Z",
            errors: [],
            stale: false,
            derived: [remItem],
            byModule: { certs: { reminders: [remItem], at: "2026-12-02T10:00:00.000Z", rowCount: 1 } },
        });

        // 首次扫描广播 1 次
        await p.refreshHub(undefined, false);
        await Promise.resolve();
        expect(runScanSpy).toHaveBeenCalledTimes(1);
        expect(listener).toHaveBeenCalledTimes(1);

        // 30s 缓存命中调用 refreshHub(undefined, false)：不额外广播
        listener.mockClear();
        const cachedRes = await p.refreshHub(undefined, false);
        await Promise.resolve();
        expect(cachedRes).toBe(p.scan);
        expect(runScanSpy).toHaveBeenCalledTimes(1);
        expect(listener).toHaveBeenCalledTimes(0);

        // 30s 缓存窗口内置顶操作：toggleReminderPin + notifyHubChanged() 必须即时触发 hubListeners 更新 UI
        await toggleReminderPin(p, remItem.id);
        await p.notifyHubChanged();
        await Promise.resolve();
        expect(p.runtime.pinnedReminderIds).toContain(remItem.id);
        expect(listener).toHaveBeenCalledTimes(1);

        // 30s 缓存窗口内微拆解：executeMicroDecomposition 经 notifyHubChanged() 即时触发 hubListeners
        listener.mockClear();
        p.addMemo = vi.fn().mockResolvedValue(undefined);
        await executeMicroDecomposition({
            plugin: p,
            reminder: remItem as any,
            steps: ["步骤一"],
            todayStr: "2026-12-02",
            autoTrigger: vi.fn().mockResolvedValue({ triggered: 1, success: 1 }),
        });
        await Promise.resolve();
        expect(listener).toHaveBeenCalledTimes(1);
    });

    it("3. ecosystem-integration.ts：3s 空摘要允许 5s 重试；3s 非空成功后跳过 5s；相同统计不重复写盘/广播", async () => {
        vi.useFakeTimers();

        // (a) 3s 返回空 items -> 5s 必须重试并成功拉取
        {
            const { plugin } = createMemoryPlugin();
            let callIndex = 0;
            const getStrengthSummary = vi.fn(() => {
                callIndex += 1;
                if (callIndex === 1) {
                    return { items: [], windowDays: 30 };
                }
                return { items: [{ itemId: "ck-retry", name: "拉伸", score: 88 }], windowDays: 30 };
            });
            (window as any).siyuanCheckin = {
                whenReady: vi.fn().mockResolvedValue(true),
                getStrengthSummary,
            };

            const ctrl = initEcosystemIntegration({
                plugin,
                t: (k: string) => k,
                showTab: vi.fn(),
                openRemindersScreen: vi.fn(),
                openModuleTab: vi.fn(),
                addMemo: vi.fn().mockResolvedValue(undefined),
                complete: vi.fn().mockResolvedValue(undefined),
                markReminderDoneByBlockId: vi.fn().mockResolvedValue(true),
                emitHubChanged: () => plugin.emitHubChanged(),
            });

            try {
                await vi.advanceTimersByTimeAsync(3100);
                expect(getStrengthSummary).toHaveBeenCalledTimes(1);
                expect(plugin.saveData).toHaveBeenCalledTimes(0);
                expect(plugin.emitHubChanged).toHaveBeenCalledTimes(0);

                await vi.advanceTimersByTimeAsync(2500);
                expect(getStrengthSummary).toHaveBeenCalledTimes(2);
                expect(plugin.saveData).toHaveBeenCalledTimes(1);
                expect(plugin.emitHubChanged).toHaveBeenCalledTimes(1);
                expect(plugin.runtime.lastCheckinSummary.items[0].itemId).toBe("ck-retry");
            } finally {
                ctrl.dispose();
            }
        }

        // (a2) 3s 非空但 saveRuntime(saveData) 抛错 -> 不得置 checkinPulledOnce，5s 兜底重试成功落盘并广播
        {
            const { plugin } = createMemoryPlugin();
            const origSave = plugin.saveData;
            let saveAttempts = 0;
            plugin.saveData = vi.fn(async (k: string, v: unknown) => {
                saveAttempts += 1;
                if (saveAttempts === 1) {
                    throw new Error("transient disk error");
                }
                return origSave(k, v);
            });
            const getStrengthSummary = vi.fn(() => ({
                items: [{ itemId: "ck-err-retry", name: "深蹲", score: 95 }],
                windowDays: 30,
            }));
            (window as any).siyuanCheckin = {
                whenReady: vi.fn().mockResolvedValue(true),
                getStrengthSummary,
            };

            const ctrl = initEcosystemIntegration({
                plugin,
                t: (k: string) => k,
                showTab: vi.fn(),
                openRemindersScreen: vi.fn(),
                openModuleTab: vi.fn(),
                addMemo: vi.fn().mockResolvedValue(undefined),
                complete: vi.fn().mockResolvedValue(undefined),
                markReminderDoneByBlockId: vi.fn().mockResolvedValue(true),
                emitHubChanged: () => plugin.emitHubChanged(),
            });

            try {
                await vi.advanceTimersByTimeAsync(3100);
                expect(getStrengthSummary).toHaveBeenCalledTimes(1);
                expect(plugin.saveData).toHaveBeenCalledTimes(1);
                expect(plugin.emitHubChanged).toHaveBeenCalledTimes(0);

                await vi.advanceTimersByTimeAsync(2500);
                expect(getStrengthSummary).toHaveBeenCalledTimes(2);
                expect(plugin.saveData).toHaveBeenCalledTimes(2);
                expect(plugin.emitHubChanged).toHaveBeenCalledTimes(1);
                expect(plugin.runtime.lastCheckinSummary.items[0].itemId).toBe("ck-err-retry");
            } finally {
                ctrl.dispose();
            }
        }

        // (b) 3s 返回非空 items -> 跳过 5s；重复拉取同内容不写盘；相同 lv-exam:stats 不写盘也不广播
        {
            const { plugin } = createMemoryPlugin();
            const getStrengthSummary = vi.fn(() => ({
                items: [{ itemId: "ck-1", name: "晨跑", score: 90 }],
                windowDays: 30,
            }));
            (window as any).siyuanCheckin = {
                whenReady: vi.fn().mockResolvedValue(true),
                getStrengthSummary,
            };

            const ctrl = initEcosystemIntegration({
                plugin,
                t: (k: string) => k,
                showTab: vi.fn(),
                openRemindersScreen: vi.fn(),
                openModuleTab: vi.fn(),
                addMemo: vi.fn().mockResolvedValue(undefined),
                complete: vi.fn().mockResolvedValue(undefined),
                markReminderDoneByBlockId: vi.fn().mockResolvedValue(true),
                emitHubChanged: () => plugin.emitHubChanged(),
            });

            try {
                await vi.advanceTimersByTimeAsync(3100);
                expect(getStrengthSummary).toHaveBeenCalledTimes(1);
                expect(plugin.saveData).toHaveBeenCalledTimes(1);
                expect(plugin.emitHubChanged).toHaveBeenCalledTimes(1);

                await vi.advanceTimersByTimeAsync(2500);
                expect(getStrengthSummary).toHaveBeenCalledTimes(1);
                expect(plugin.saveData).toHaveBeenCalledTimes(1);
                expect(plugin.emitHubChanged).toHaveBeenCalledTimes(1);

                await ctrl.pullCheckinSummary();
                expect(getStrengthSummary).toHaveBeenCalledTimes(2);
                expect(plugin.saveData).toHaveBeenCalledTimes(1);
                expect(plugin.emitHubChanged).toHaveBeenCalledTimes(1);

                vi.useRealTimers();
                plugin.saveData.mockClear();
                plugin.emitHubChanged.mockClear();

                window.dispatchEvent(new CustomEvent("lv-exam:stats", {
                    detail: { streak: 5, accuracy: 0.88, attempts: 20, generatedAt: 1700000000000 },
                }));
                await new Promise((r) => setTimeout(r, 40));
                expect(plugin.saveData).toHaveBeenCalledTimes(1);
                expect(plugin.emitHubChanged).toHaveBeenCalledTimes(1);

                window.dispatchEvent(new CustomEvent("lv-exam:stats", {
                    detail: { streak: 5, accuracy: 0.88, attempts: 20, generatedAt: 1700000009999 },
                }));
                await new Promise((r) => setTimeout(r, 40));
                expect(plugin.saveData).toHaveBeenCalledTimes(1);
                expect(plugin.emitHubChanged).toHaveBeenCalledTimes(1);
                expect(plugin.ledgerEpoch).toBe(0);
            } finally {
                ctrl.dispose();
            }
        }
    });

    it("4. plugin-context-menus.ts：仅拦截明确存储路径/文件名/插件存储字段，普通标题含 siyuan-home/petal 不误拦且强刷并递增 ledgerEpoch", () => {
        const registered = new Map<string, Function>();
        const mockEventBus = {
            on: vi.fn((ev: string, fn: Function) => { registered.set(ev, fn); }),
            off: vi.fn(),
        };
        const refreshHub = vi.fn().mockResolvedValue(undefined);
        const plugin: any = { settings: { enabledModules: ["certs"] }, ledgerEpoch: 0 };
        const ctrl = registerPluginContextMenus({
            plugin,
            eventBus: mockEventBus,
            t: (k: string) => k,
            i18n: {},
            quickCapture: vi.fn().mockResolvedValue(undefined),
            captureTo: vi.fn().mockResolvedValue(undefined),
            showTab: vi.fn(),
            openRemindersScreen: vi.fn(),
            setActiveLedger: vi.fn(),
            refreshHub,
        });

        try {
            const wsHandler = registered.get("ws-main")!;
            expect(wsHandler).toBeDefined();

            // 明确插件存储路径/文件/字段应拦截
            wsHandler({ detail: { cmd: "databaseIndexCommit", data: { path: "/data/storage/petal/siyuan-home/hub-runtime.json" } } });
            wsHandler({ detail: { cmd: "dataChanges", data: [{ plugin: "siyuan-home", action: "save" }] } });
            wsHandler({ detail: { cmd: "databaseIndexCommit", data: { file: "hub-runtime.json" } } });
            wsHandler({ detail: { cmd: "dataChanges", data: { filePath: "siyuan-home/settings.json" } } });
            wsHandler({ detail: { cmd: "databaseIndexCommit", data: { storage: "petal/siyuan-home" } } });
            wsHandler({ detail: { cmd: "dataChanges", data: "/data/storage/petal/siyuan-home/rowlogs.json" } });
            expect(refreshHub).not.toHaveBeenCalled();
            expect(plugin.ledgerEpoch).toBe(0);

            // 反例：普通业务字段/文档标题/内容包含 "siyuan-home" 或 "petal" 或 "hub-runtime" 不得误拦！
            wsHandler({
                detail: {
                    cmd: "databaseIndexCommit",
                    data: { avID: "av-user-1", title: "siyuan-home 使用手册与 petal 插件整理", content: "hub-runtime 说明" },
                },
            });
            expect(refreshHub).toHaveBeenCalledTimes(1);
            expect(refreshHub).toHaveBeenCalledWith(undefined, true);
            expect(plugin.ledgerEpoch).toBe(1);

            // 验证普通字段 name="petal 笔记" 也不误拦（重新初始化绕过 60s 节流）
            const registered2 = new Map<string, Function>();
            const refreshHub2 = vi.fn().mockResolvedValue(undefined);
            const plugin2: any = { settings: { enabledModules: ["certs"] }, ledgerEpoch: 0 };
            const ctrl2 = registerPluginContextMenus({
                plugin: plugin2,
                eventBus: { on: (ev: string, fn: Function) => registered2.set(ev, fn), off: vi.fn() },
                t: (k: string) => k,
                i18n: {},
                quickCapture: vi.fn().mockResolvedValue(undefined),
                captureTo: vi.fn().mockResolvedValue(undefined),
                showTab: vi.fn(),
                openRemindersScreen: vi.fn(),
                setActiveLedger: vi.fn(),
                refreshHub: refreshHub2,
            });
            try {
                registered2.get("ws-main")!({
                    detail: { cmd: "dataChanges", data: [{ name: "siyuan-home petal 笔记本" }] },
                });
                expect(refreshHub2).toHaveBeenCalledTimes(1);
                expect(refreshHub2).toHaveBeenCalledWith(undefined, true);
                expect(plugin2.ledgerEpoch).toBe(1);
            } finally {
                ctrl2.dispose();
            }
        } finally {
            ctrl.dispose();
        }
    });

    it("5. index.ts onDataChanged：仅易变时间戳变化时 runtimeChanged === false；实质变更时递增 ledgerEpoch", async () => {
        const baseSettings = { ...defaultSettings(), enabledModules: ["certs"] };
        const baseRuntime = {
            ...defaultRuntime(),
            scannedAt: "2026-12-02T10:00:00.000Z",
            lastExamStats: { streak: 3, accuracy: 0.85, attempts: 12, generatedAt: 1700000000000 },
            lastCheckinSummary: { items: [{ itemId: "c1", name: "阅读", score: 100 }], windowDays: 30, pulledAt: 1700000000000 },
            cache: {
                reminders: [],
                counts: { overdue: 0, soon: 0, lead: 0 },
                errors: [],
                derived: [],
                byModule: {
                    certs: { reminders: [], at: "2026-12-02T10:00:00.000Z", rowCount: 0 },
                },
            },
        };
        const reloadedRuntimeWithNewTimestamps = {
            ...JSON.parse(JSON.stringify(baseRuntime)),
            scannedAt: "2026-12-02T10:05:00.000Z",
            lastExamStats: { streak: 3, accuracy: 0.85, attempts: 12, generatedAt: 1700000300000 },
            lastCheckinSummary: { items: [{ itemId: "c1", name: "阅读", score: 100 }], windowDays: 30, pulledAt: 1700000300000 },
            cache: {
                ...baseRuntime.cache,
                byModule: {
                    certs: { reminders: [], at: "2026-12-02T10:05:00.000Z", rowCount: 0 },
                },
            },
        };

        const p: any = new (LvHomePlugin as any)({ app: {}, id: "siyuan-home" });
        p.data = {};
        let phase = 1;
        p.loadData = vi.fn(async (name: string) => {
            if (name === "settings.json") return JSON.parse(JSON.stringify(baseSettings));
            if (name === "hub-runtime.json") {
                if (phase === 1) return JSON.parse(JSON.stringify(baseRuntime));
                if (phase === 2) return JSON.parse(JSON.stringify(reloadedRuntimeWithNewTimestamps));
                return {
                    ...JSON.parse(JSON.stringify(reloadedRuntimeWithNewTimestamps)),
                    muted: { "x::certs.expiry": true },
                };
            }
            return null;
        });
        p.settings = await loadSettings(p);
        p.runtime = await loadRuntime(p);
        p.saveData = vi.fn().mockResolvedValue(undefined);
        p.emitHubChanged = vi.fn();
        p.refreshHub = vi.fn().mockResolvedValue(undefined);
        p.initScanFromCache = vi.fn();

        // Phase 2: 仅易变时间戳变化 -> 零动作
        phase = 2;
        await p.onDataChanged("overwrite");
        expect(p.initScanFromCache).not.toHaveBeenCalled();
        expect(p.emitHubChanged).not.toHaveBeenCalled();
        expect(p.refreshHub).not.toHaveBeenCalled();
        expect(p.ledgerEpoch).toBe(0);

        // Phase 3: 业务字段实际变化 -> 递增 ledgerEpoch 并触发刷新
        phase = 3;
        await p.onDataChanged("overwrite");
        expect(p.ledgerEpoch).toBe(1);
        expect(p.initScanFromCache).toHaveBeenCalledTimes(1);
        expect(p.emitHubChanged).toHaveBeenCalledTimes(1);
        expect(p.refreshHub).toHaveBeenCalledWith(undefined, true);
    });
});
