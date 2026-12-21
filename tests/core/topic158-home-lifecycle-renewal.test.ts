/**
 * topic#158 HM-A-15 / HM-A-12 生命周期与续期回滚回归：
 * - renew 回滚使用续期前真实 AV 单元格原日期，并撤回已写入的日记续期事件
 * - refreshHub / pullCheckinSummary 在卸载/dispose 后（含等待外部桥期间）不再写状态/刷 UI
 * - onload 异步链路在卸载后不再注册全局监听/探针；Doctor 探针可幂等注册与卸载清理
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";

const diaryMocks = vi.hoisted(() => ({
    record: vi.fn(),
    del: vi.fn(),
}));

vi.mock("@/core/diary-envelope", async (importOriginal) => {
    const actual = await importOriginal<typeof import("@/core/diary-envelope")>();
    return {
        ...actual,
        recordHighFrequencyDiaryEvent: diaryMocks.record,
        deleteDiaryEventWithTombstone: diaryMocks.del,
    };
});
vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));
vi.mock("@/index.scss", () => ({}));

import { renew } from "@/core/hub/actions";
import { setTransport } from "@/core/siyuan";
import { ScannerOrchestrator } from "@/core/hub/scanner-orchestrator";
import { initEcosystemIntegration } from "@/core/ecosystem-integration";
import { registerHomeEnwire } from "@/core/encrypted-notebook";
import { registerHomeDoctorChecks } from "@/core/health";
import { initPluginBootstrap } from "@/core/hub/plugin-bootstrap";
import { CompositeDisposer } from "@/core/disposer";
import { listRegisteredDoctorChecks } from "@/libs/lv-en-wire";
import LvHomePlugin from "@/index";

const ROOT = path.resolve(import.meta.dirname, "../..");

function makeMemoryPlugin(store: Record<string, string> = {}): any {
    return {
        loadData: async (name: string) => (store[name] ? JSON.parse(store[name]) : null),
        saveData: async (name: string, value: unknown) => {
            store[name] = JSON.stringify(value);
        },
    };
}

function oldDateCell(endpoint: string, payload: any, oldMs: number, written: any[]) {
    if (endpoint === "/api/av/renderAttributeView") {
        return {
            code: 0,
            msg: "",
            data: {
                view: {
                    columns: [{ id: "k-expiry", name: "到期日", type: "date" }],
                    rowCount: 1,
                    rows: [{
                        id: "row1",
                        cells: [{ keyID: "k-expiry", value: { type: "date", date: { content: oldMs, isNotEmpty: true } } }],
                    }],
                },
            },
        };
    }
    if (endpoint === "/api/av/setAttributeViewBlockAttr") {
        written.push(payload);
        return { code: 0, msg: "", data: null };
    }
    return { code: 0, msg: "", data: null };
}

describe("topic#158 HM-A-15 生命周期与续期回滚", () => {
    beforeEach(() => {
        diaryMocks.record.mockReset();
        diaryMocks.del.mockReset();
        setTransport(undefined);
    });
    afterEach(() => {
        setTransport(undefined);
        delete (globalThis as any).window.siyuanCheckin;
    });

    it("renew 以续期前真实 AV 单元格日期作为原日期写入流水/日记事件", async () => {
        const oldMs = new Date("2026-09-15T00:00:00").getTime();
        const newMs = new Date("2027-01-01T00:00:00").getTime();
        const written: any[] = [];
        let renders = 0;
        setTransport(async (endpoint, payload) => {
            if (endpoint === "/api/av/renderAttributeView") renders++;
            return oldDateCell(endpoint, payload, oldMs, written) as any;
        });
        diaryMocks.record.mockResolvedValue({
            eventId: "evt-renew-1",
            blockId: "blk-renew-1",
            docId: "doc-1",
            bizDate: "2026-12-21",
        });
        const store: Record<string, string> = {};
        const plugin = makeMemoryPlugin(store);
        const reminder: any = {
            id: "row1::certs.expiry",
            moduleId: "certs",
            ruleKey: "expiry",
            rowId: "row1",
            title: "护照",
            dueDate: "2026-10-05", // 故意与真实 AV 单元格旧日期不一致
            daysLeft: 4,
            level: "soon",
        };

        await renew(plugin, reminder, "2027-01-01", { avId: "av-certs", columns: { expiry: "k-expiry" } }, "expiry");

        expect(renders).toBe(1);
        expect(written).toHaveLength(1);
        expect(written[0].value.date.content).toBe(newMs);
        const runtime = JSON.parse(store["hub-runtime.json"]);
        expect(runtime.renewHistory.row1[0].from).toBe("2026-09-15");
        const payload = diaryMocks.record.mock.calls.at(-1)?.[1] as any;
        expect(payload.text).toContain("2026-09-15 → 2027-01-01");
        expect(payload.extraAttrs).toMatchObject({
            "custom-lv-from-date": "2026-09-15",
            "custom-lv-to-date": "2027-01-01",
        });
    });

    it("renew 运行态写失败：AV 回滚到真实旧日期并撤回已写日记续期事件", async () => {
        const oldMs = new Date("2026-09-15T00:00:00").getTime();
        const newMs = new Date("2027-01-01T00:00:00").getTime();
        const written: any[] = [];
        setTransport(async (endpoint, payload) => oldDateCell(endpoint, payload, oldMs, written) as any);
        diaryMocks.record.mockResolvedValue({
            eventId: "evt-rb-1",
            blockId: "blk-rb-1",
            docId: "doc-1",
            bizDate: "2026-12-21",
        });
        diaryMocks.del.mockResolvedValue({ deleted: true, protectedByUserEdit: false });
        const plugin = makeMemoryPlugin();
        plugin.saveData = async () => {
            throw new Error("storage unavailable");
        };
        const reminder: any = {
            id: "row1::certs.expiry",
            moduleId: "certs",
            ruleKey: "expiry",
            rowId: "row1",
            title: "护照",
            dueDate: "2026-10-05",
            daysLeft: 4,
            level: "soon",
        };

        await expect(
            renew(plugin, reminder, "2027-01-01", { avId: "av-certs", columns: { expiry: "k-expiry" } }, "expiry"),
        ).rejects.toThrow("storage unavailable");

        expect(written).toHaveLength(2);
        expect(written[0].value.date.content).toBe(newMs);
        expect(written[1].value.date.content).toBe(oldMs); // 不是 r.dueDate(2026-10-05)
        expect(diaryMocks.del).toHaveBeenCalledWith(
            plugin,
            expect.objectContaining({
                eventId: "evt-rb-1",
                blockId: "blk-rb-1",
                module: "certs",
                action: "renew",
                target: "row1",
                bizDate: "2026-12-21",
            }),
        );
    });

    it("卸载后 refreshHub 直接返回快照，不写 runtime/状态栏/广播", async () => {
        const plugin: any = {
            isUnloading: true,
            disposer: { isDisposed: true },
            settings: { enabledModules: ["certs"], dbRefs: { certs: { avId: "av1", columns: {} } }, members: [] },
            runtime: { lastOverdueAlertDate: "2026-01-01" },
            schemaCatalog: {},
            scan: {
                reminders: [{ id: "r1" }],
                counts: { overdue: 1, soon: 0, lead: 0 },
                errors: [],
                stale: false,
                scannedAt: "old",
                derived: [],
                byModule: {},
            },
            updateStatusbar: vi.fn(),
            emitHubChanged: vi.fn(),
            openModuleTab: vi.fn(),
            openRemindersScreen: vi.fn(),
            i18nText: (k: string) => k,
        };
        const before = JSON.stringify(plugin.runtime);
        const orchestrator = new ScannerOrchestrator(plugin);
        const result = await orchestrator.refreshHub(undefined, true);
        expect(result).toBe(plugin.scan);
        expect(JSON.stringify(plugin.runtime)).toBe(before);
        expect(plugin.updateStatusbar).not.toHaveBeenCalled();
        expect(plugin.emitHubChanged).not.toHaveBeenCalled();
    });

    it("refreshHub 在等待预热期间卸载后不写 runtime/状态栏/广播", async () => {
        let releaseWarmup!: () => void;
        const deferredWarmupPromise = new Promise<void>((resolve) => { releaseWarmup = resolve; });
        const plugin: any = {
            isUnloading: false,
            disposer: { isDisposed: false },
            settings: { enabledModules: [], dbRefs: {}, members: [] },
            runtime: {},
            schemaCatalog: {},
            scan: {
                reminders: [{ id: "r1" }],
                counts: { overdue: 1, soon: 0, lead: 0 },
                errors: [],
                stale: false,
                scannedAt: "old",
                derived: [],
                byModule: {},
            },
            deferredWarmupPromise,
            updateStatusbar: vi.fn(),
            emitHubChanged: vi.fn(),
            i18nText: (k: string) => k,
        };
        const orchestrator = new ScannerOrchestrator(plugin);
        const pending = orchestrator.refreshHub(undefined, false);
        await Promise.resolve();
        await Promise.resolve();
        await Promise.resolve();
        plugin.isUnloading = true;
        plugin.disposer.isDisposed = true;
        releaseWarmup();
        const result = await pending;
        expect(result).toBe(plugin.scan);
        expect(plugin.runtime).toEqual({});
        expect(plugin.updateStatusbar).not.toHaveBeenCalled();
        expect(plugin.emitHubChanged).not.toHaveBeenCalled();
    });

    it("pullCheckinSummary 在 dispose/卸载后（含 whenReady 等待中）不写状态、不广播", async () => {
        let resolveReady!: (v: boolean) => void;
        const getStrengthSummary = vi.fn(() => ({
            items: [{ itemId: "i1", name: "跑步", score: 80 }],
            windowDays: 30,
        }));
        (globalThis as any).window.siyuanCheckin = {
            whenReady: vi.fn(() => new Promise<boolean>((r) => { resolveReady = r; })),
            getStrengthSummary,
        };
        const plugin: any = {
            settings: { enabledModules: ["certs", "members"] },
            runtime: {},
            scan: { reminders: [], stale: false },
            app: { plugins: [] },
        };
        const emitHubChanged = vi.fn();
        const ctrl = initEcosystemIntegration({
            plugin,
            t: (k) => k,
            showTab: vi.fn(),
            openRemindersScreen: vi.fn(),
            openModuleTab: vi.fn(),
            addMemo: vi.fn().mockResolvedValue(undefined),
            complete: vi.fn().mockResolvedValue(undefined),
            markReminderDoneByBlockId: vi.fn().mockResolvedValue(true),
            emitHubChanged,
        });
        const pending = ctrl.pullCheckinSummary();
        ctrl.dispose();
        resolveReady(true);
        await pending;
        expect(getStrengthSummary).not.toHaveBeenCalled();
        expect(plugin.runtime.lastCheckinSummary).toBeUndefined();
        expect(emitHubChanged).not.toHaveBeenCalled();
    });

    it("registerHomeEnwire / registerHomeDoctorChecks 可幂等注册并在清理时移除探针", () => {
        const enwireIds = ["home.target-notebook"];
        const healthIds = ["home.study-truncated", "home.study-orphans", "home.ai-channel"];
        const has = (id: string) => listRegisteredDoctorChecks().some((c) => c.id === id);

        const disposeA = registerHomeEnwire(() => "nb-1", () => true);
        expect(enwireIds.every(has)).toBe(true);
        const disposeB = registerHomeEnwire(() => "nb-1", () => true);
        expect(listRegisteredDoctorChecks().filter((c) => c.id === "home.target-notebook")).toHaveLength(1);
        disposeA(); // 旧 cleanup 不得误删新注册
        expect(has("home.target-notebook")).toBe(true);
        disposeB();
        expect(has("home.target-notebook")).toBe(false);

        const disposeHealth = registerHomeDoctorChecks(() => true);
        expect(healthIds.every(has)).toBe(true);
        disposeHealth();
        expect(healthIds.some(has)).toBe(false);
    });

    it("initPluginBootstrap 同一 disposer 重复调用幂等，disposed 后直接跳过", () => {
        const disposer = new CompositeDisposer();
        const plugin: any = {
            disposer,
            isUnloading: false,
            settings: { onboarded: true, members: [], dbRefs: {}, enabledModules: [], silentFrom: 22, silentTo: 8 },
            runtime: {},
            app: { plugins: [] },
            i18n: {},
            i18nText: (k: string) => k,
            eventBus: { on: vi.fn(), off: vi.fn() },
            refreshHub: vi.fn().mockResolvedValue(undefined),
            registerLaunchpadEntry: vi.fn(),
            searchHomeItems: vi.fn(() => []),
            dumpEcosystemBackupData: vi.fn(),
            restoreEcosystemBackupData: vi.fn(),
        };
        const addSpy = vi.spyOn(globalThis as any, "addEventListener");
        initPluginBootstrap(plugin);
        const afterFirst = addSpy.mock.calls.length;
        initPluginBootstrap(plugin); // 同一 disposer 不再重复注册
        expect(addSpy.mock.calls.length).toBe(afterFirst);
        disposer.dispose();
        initPluginBootstrap(plugin); // disposed 后不再注册
        expect(addSpy.mock.calls.length).toBe(afterFirst);
        addSpy.mockRestore();
    });

    it("index.ts onload 在 await 后检查卸载状态，并接入 Doctor 清理与 study-exam-bridge 卸载", () => {
        const indexSrc = fs.readFileSync(path.join(ROOT, "src/index.ts"), "utf8");
        expect(indexSrc).toMatch(/this\.settings = await loadSettings\(this\);\s*if \(!isAlive\(\)\) return;/);
        expect(indexSrc).toMatch(/this\.runtime = await loadRuntime\(this\);\s*if \(!isAlive\(\)\) return;/);
        expect(indexSrc).toContain("registerHomeEnwire(() => String(this.settings?.targetNotebookId || \"\"), isAlive)");
        expect(indexSrc).toContain("registerHomeDoctorChecks(isAlive)");
        expect(indexSrc).toContain("disposeStudyExamBridge()");

        const bootstrapSrc = fs.readFileSync(path.join(ROOT, "src/core/hub/plugin-bootstrap.ts"), "utf8");
        expect(bootstrapSrc).toContain("bootstrapOwners.get(plugin) === disposer");
        expect(bootstrapSrc).toContain("disposer.isDisposed === true");

        const scannerSrc = fs.readFileSync(path.join(ROOT, "src/core/hub/scanner-orchestrator.ts"), "utf8");
        expect(scannerSrc).toContain("private isInactive(): boolean");
        expect(scannerSrc).toMatch(/if \(this\.isInactive\(\)\) return this\.fallbackScan\(\);/);
    });

    it("LvHomePlugin onload 等待 loadSettings 期间卸载则不再继续注册 auth/bootstrap", async () => {
        const prevDocument = (globalThis as any).document;
        (globalThis as any).document = {
            getElementById: () => null,
            querySelectorAll: () => [],
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            createElement: () => ({
                style: {},
                classList: { add: vi.fn(), remove: vi.fn(), toggle: vi.fn() },
                setAttribute: vi.fn(),
                remove: vi.fn(),
                appendChild: vi.fn(),
                addEventListener: vi.fn(),
            }),
        };
        let releaseLoad!: (value: any) => void;
        try {
            const p: any = new (LvHomePlugin as any)({ app: {}, id: "siyuan-home" });
            p.eventBus = { on: vi.fn(), off: vi.fn() };
            p.i18n = { butler: "小驴管家", openButler: "打开", "statusbar.tip": "${n}" };
            p.addIcons = vi.fn();
            p.addTab = vi.fn();
            p.addTopBar = vi.fn(() => ({ remove: vi.fn() }));
            p.removeTopBar = vi.fn();
            p.addCommand = vi.fn();
            p.addStatusBar = vi.fn();
            p.loadData = vi.fn(() => new Promise((resolve) => { releaseLoad = resolve; }));
            p.saveData = vi.fn().mockResolvedValue(undefined);

            const loading = p.onload();
            await Promise.resolve();
            p.onunload();
            releaseLoad(null);
            await loading;

            expect(p.isUnloading).toBe(true);
            expect(p.authGuardController).toBeUndefined();
            expect(p.contextMenusController).toBeUndefined();
            expect(p.ecosystemController).toBeUndefined();
        } finally {
            if (prevDocument === undefined) delete (globalThis as any).document;
            else (globalThis as any).document = prevDocument;
        }
    });
});
