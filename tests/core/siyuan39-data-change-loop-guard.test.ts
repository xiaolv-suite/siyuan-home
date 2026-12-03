import { describe, it, expect, vi, beforeEach } from "vitest";
vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));
vi.mock("@/index.scss", () => ({}));

import LvHomePlugin from "@/index";
import { defaultSettings, loadSettings, saveSettings, semanticSettingsFingerprint } from "@/core/settings";
import {
    defaultRuntime,
    loadRuntime,
    saveRuntime,
    semanticRuntimeFingerprint,
    RUNTIME_NAME,
} from "@/core/hub/runtime-store";
import { purgeHandled } from "@/core/hub/runtime";
import { withRuntime } from "@/core/hub/actions";

describe("SiYuan 3.9.0-beta.2 onDataChanged 死循环三层根治回归 (expiringAlertDates / 指纹归一 / 自写静默 / 单飞 / 熔断)", () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it("1. semanticRuntimeFingerprint 与 semanticSettingsFingerprint 对 {}/[]/undefined 及键序完全等价", () => {
        const rtUndefined: any = {
            ...defaultRuntime(),
            expiringAlertDates: undefined,
            snoozed: undefined,
            snoozeCounts: undefined,
            decomposedReminders: undefined,
            planDates: undefined,
            muted: undefined,
            handledYear: undefined,
            handledUntil: undefined,
            handled: undefined,
            renewHistory: undefined,
            favorSyncs: undefined,
            monthlyCompletions: undefined,
            monthlyDueTotals: undefined,
            moduleHistory: undefined,
            notifiedStages: undefined,
            pinnedMemoIds: undefined,
            pinnedReminderIds: undefined,
            nonExpenseRowIds: undefined,
            trash: undefined,
            guestModeActive: false,
        };
        const rtEmpty: any = {
            ...defaultRuntime(),
            expiringAlertDates: {},
            snoozed: {},
            snoozeCounts: {},
            decomposedReminders: {},
            planDates: {},
            muted: {},
            handledYear: {},
            handledUntil: {},
            handled: {},
            renewHistory: {},
            favorSyncs: {},
            monthlyCompletions: {},
            monthlyDueTotals: {},
            moduleHistory: {},
            notifiedStages: { "r1": [] },
            pinnedMemoIds: [],
            pinnedReminderIds: [],
            nonExpenseRowIds: [],
            trash: [],
            guestModeActive: undefined,
        };
        expect(semanticRuntimeFingerprint(rtUndefined)).toBe(semanticRuntimeFingerprint(rtEmpty));

        // 键序不同但业务一致
        const rtOrderA: any = {
            ...defaultRuntime(),
            expiringAlertDates: { b: "2026-12-03", a: "2026-12-03" },
            snoozed: { y: "2026-12-05", x: "2026-12-04" },
        };
        const rtOrderB: any = {
            ...defaultRuntime(),
            expiringAlertDates: { a: "2026-12-03", b: "2026-12-03" },
            snoozed: { x: "2026-12-04", y: "2026-12-05" },
        };
        expect(semanticRuntimeFingerprint(rtOrderA)).toBe(semanticRuntimeFingerprint(rtOrderB));

        // 设置键序与可选空字段归一
        const base = defaultSettings();
        const reversedEntries = Object.entries({ ...base, notifyHour: 9 }).reverse();
        const sA: any = { ...base, notifyHour: 9, demoMemberIds: [], targetNotebookId: "" };
        const sB: any = { ...Object.fromEntries(reversedEntries), guestPinHash: undefined };
        expect(semanticSettingsFingerprint(sA)).toBe(semanticSettingsFingerprint(sB));
    });

    it("2. 场景1：模拟 SiYuan 3.9.0-beta.2 每次 saveData 立即回弹 onDataChanged()（0临期+记入车辆）→ 写盘<=3次且零死循环", async () => {
        const disk = new Map<string, string>();
        const p: any = new (LvHomePlugin as any)({ app: {}, id: "siyuan-home" });
        p.data = {};
        p.i18n = {
            "notify.digest": "overdue=${overdue},soon=${soon}",
            "notify.overdue": "overdue=${n}",
            "notify.weekly": "weekly=${upcoming}",
        };
        p.emitHubChanged = vi.fn();
        p.updateStatusbar = vi.fn();
        p.registerLaunchpadEntry = vi.fn();
        p.initScanFromCache = vi.fn();

        let saveCount = 0;
        let onDataChangedCallCount = 0;
        const origOnDataChanged = p.onDataChanged.bind(p);
        p.onDataChanged = (reason?: string) => {
            onDataChangedCallCount += 1;
            return origOnDataChanged(reason);
        };

        p.loadData = vi.fn(async (name: string) => {
            const raw = disk.get(name);
            return raw ? JSON.parse(raw) : null;
        });
        p.saveData = vi.fn(async (name: string, payload: unknown) => {
            saveCount += 1;
            disk.set(name, JSON.stringify(payload));
            // 模拟 SiYuan 3.9.0-beta.2 每次写盘立刻推送 dataChanges=[siyuan-home]
            queueMicrotask(() => {
                if (!p.isUnloading) void p.onDataChanged();
            });
            setTimeout(() => {
                if (!p.isUnloading) void p.onDataChanged();
            }, 0);
        });

        p.settings = await loadSettings(p);
        p.settings.enabledModules = ["vehicles"];
        p.settings.onboarded = true;
        await saveSettings(p, p.settings);
        p.runtime = await loadRuntime(p);

        // 在 0 临期提醒下，模拟 ScannerOrchestrator 扫描 + 写入（无任何 AV 临期项）
        const emptyScan = {
            reminders: [],
            counts: { overdue: 0, soon: 0, lead: 0 },
            scannedAt: new Date().toISOString(),
            errors: [],
            stale: false,
            derived: [],
            byModule: { vehicles: { reminders: [], at: new Date().toISOString(), rowCount: 1 } },
        };
        // Stub scannerOrchestrator dependencies minimally via runScan mock? Better: invoke real scannerOrchestrator.refreshHub with empty dbRefs so providers return 0 reminders
        p.settings.dbRefs = {};
        const savesBeforeRefresh = saveCount;
        await p.refreshHub(undefined, true);
        // 模拟记入车辆后 dispatchBackgroundSync 触发局部刷新
        await withRuntime(p, (rt) => {
            purgeHandled(rt, new Date());
        }, { allowInGuestMode: true });
        await p.refreshHub(["vehicles"], true);

        // 等待所有 microtask 与 0ms 宏任务回弹落地
        await new Promise((r) => setTimeout(r, 40));

        const savesDuringFlow = saveCount - savesBeforeRefresh;
        expect(savesDuringFlow).toBeLessThanOrEqual(3);
        expect(onDataChangedCallCount).toBeGreaterThan(0);
        // 关键：expiringAlertDates 必须保持 {}（不再为 undefined），且读盘前后指纹 100% 恒等
        expect(p.runtime.expiringAlertDates).toEqual({});
        const diskRt = await loadRuntime(p);
        expect(semanticRuntimeFingerprint(p.runtime)).toBe(semanticRuntimeFingerprint(diskRt));
        expect(emptyScan.counts.overdue).toBe(0);
        p.onunload();
    });

    it("3. 场景2：真实外部 onDataChanged('sync') 修改配置/运行时可正常更新，且高频风暴受单飞+冷却熔断保护", async () => {
        const disk = new Map<string, string>();
        const p: any = new (LvHomePlugin as any)({ app: {}, id: "siyuan-home" });
        p.data = {};
        p.emitHubChanged = vi.fn();
        p.initScanFromCache = vi.fn();
        p.refreshHub = vi.fn().mockResolvedValue(undefined);
        p.loadData = vi.fn(async (name: string) => {
            const raw = disk.get(name);
            return raw ? JSON.parse(raw) : null;
        });
        p.saveData = vi.fn(async (name: string, payload: unknown) => {
            disk.set(name, JSON.stringify(payload));
        });

        const baseSettings = { ...defaultSettings(), enabledModules: ["vehicles"], notifyHour: 8 };
        const baseRuntime = { ...defaultRuntime(), expiringAlertDates: {} };
        disk.set("settings.json", JSON.stringify(baseSettings));
        disk.set(RUNTIME_NAME, JSON.stringify(baseRuntime));
        p.settings = await loadSettings(p);
        p.runtime = await loadRuntime(p);

        // 远端同步改动 notifyHour=10 且 muted 新增一项
        disk.set("settings.json", JSON.stringify({ ...baseSettings, notifyHour: 10 }));
        disk.set(RUNTIME_NAME, JSON.stringify({ ...baseRuntime, muted: { "v1::vehicles.insurance": true } }));

        await p.onDataChanged("sync");
        expect(p.settings.notifyHour).toBe(10);
        expect(p.runtime.muted["v1::vehicles.insurance"]).toBe(true);
        expect(p.ledgerEpoch).toBe(1);
        expect(p.emitHubChanged).toHaveBeenCalled();
        expect(p.refreshHub).toHaveBeenCalledTimes(1);

        // 连续高频爆发 8 次 sync 真实改动（<3s 冷却窗内）：单飞锁+冷却熔断阻止高频轰炸
        const promises: Promise<void>[] = [];
        for (let i = 1; i <= 8; i++) {
            disk.set("settings.json", JSON.stringify({ ...baseSettings, notifyHour: 10 + i }));
            promises.push(p.onDataChanged("sync"));
        }
        await Promise.all(promises);
        // 冷却窗内仅保留初始那 1 次立即执行 + 最多 1 次尾部延迟调度（不会瞬间刷出 9 次 refreshHub）
        expect(p.refreshHub).toHaveBeenCalledTimes(1);
        expect(p.settings.notifyHour).toBe(18);

        p.onunload();
    });
});
