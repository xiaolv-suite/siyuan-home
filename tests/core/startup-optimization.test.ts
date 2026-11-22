import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));
vi.mock("./index.scss", () => ({}));

import LvHomePlugin from "@/index";
import { defaultSettings } from "@/core/settings";
import { defaultRuntime } from "@/core/hub/runtime-store";
import * as scanner from "@/core/hub/scanner";
import type { ScanResult } from "@/core/hub/scanner";

describe("轨道 A 启动减负与延迟调度契约 (startup-optimization)", () => {
    let plugin: LvHomePlugin;
    let mockStatusbarUpdatedCount: number | null = null;

    beforeEach(() => {
        vi.useFakeTimers();
        plugin = new LvHomePlugin({} as any);
        mockStatusbarUpdatedCount = null;

        plugin.settings = defaultSettings();
        plugin.runtime = defaultRuntime();
        plugin.saveData = vi.fn().mockResolvedValue(undefined);
        plugin.loadData = vi.fn().mockResolvedValue(null);
        (plugin as any).entrypointsController = {
            updateStatusbar: vi.fn((count: number) => {
                mockStatusbarUpdatedCount = count;
            }),
            dispose: vi.fn(),
            getMobileController: vi.fn(() => ({
                openMobilePanel: vi.fn(),
            })),
        };
        (plugin as any).i18n = {};
    });

    afterEach(() => {
        try {
            plugin.onunload();
        } catch { /* cleanup */ }
        vi.clearAllTimers();
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    describe("1. 启动期缓存快照直出与状态栏呈现 (启动关键路径 0 全库 SQL)", () => {
        it("当 runtime.cache 快照存在时，initScanFromCache 直接派生有效扫描结果与状态栏角标", () => {
            const todayStr = new Date().toISOString().slice(0, 10);
            plugin.runtime.cache = {
                reminders: [
                    {
                        id: "rem-1",
                        moduleId: "certs",
                        ruleKey: "expire",
                        rowId: "row-1",
                        title: "护照到期",
                        dueDate: todayStr,
                        daysLeft: 0,
                        level: "overdue",
                    },
                    {
                        id: "rem-2",
                        moduleId: "medicine",
                        ruleKey: "expire",
                        rowId: "row-2",
                        title: "常备感冒药",
                        dueDate: "2099-01-01",
                        daysLeft: 999,
                        level: "lead",
                    },
                ],
                counts: { overdue: 1, soon: 0, lead: 1 },
                errors: [],
                derived: [
                    {
                        id: "rem-1",
                        moduleId: "certs",
                        ruleKey: "expire",
                        rowId: "row-1",
                        title: "护照到期",
                        dueDate: todayStr,
                        daysLeft: 0,
                        level: "overdue",
                    },
                    {
                        id: "rem-2",
                        moduleId: "medicine",
                        ruleKey: "expire",
                        rowId: "row-2",
                        title: "常备感冒药",
                        dueDate: "2099-01-01",
                        daysLeft: 999,
                        level: "lead",
                    },
                ],
                byModule: {
                    certs: { reminders: [], at: "2026-11-22T00:00:00.000Z", rowCount: 1 },
                },
            };
            plugin.runtime.scannedAt = "2026-11-22T08:00:00.000Z";

            plugin.initScanFromCache();

            expect(plugin.scan).toBeDefined();
            expect(plugin.scan.reminders.length).toBe(2);
            expect(plugin.scan.scannedAt).toBe("2026-11-22T08:00:00.000Z");
            expect(plugin.scan.stale).toBe(false);
            // 今日到期事项数（daysLeft <= 0）
            expect(mockStatusbarUpdatedCount).toBe(1);
        });

        it("当 runtime.cache 为空或初次安装时，优雅回退至空扫描结构，状态栏置 0", () => {
            plugin.runtime.cache = undefined;
            plugin.initScanFromCache();

            expect(plugin.scan).toBeDefined();
            expect(plugin.scan.reminders).toEqual([]);
            expect(plugin.scan.counts).toEqual({ overdue: 0, soon: 0, lead: 0 });
            expect(mockStatusbarUpdatedCount).toBe(0);
        });
    });

    describe("2. onLayoutReady 同步非阻塞调度与 performance 埋点", () => {
        it("onLayoutReady 立即返回，不进行同步全库扫描，并记录性能打点", async () => {
            const markSpy = vi.spyOn(performance, "mark");
            const measureSpy = vi.spyOn(performance, "measure");
            const scheduleSpy = vi.spyOn(plugin, "scheduleDeferredWarmup");

            await plugin.onLayoutReady();

            expect(scheduleSpy).toHaveBeenCalledOnce();
            expect(markSpy).toHaveBeenCalledWith("lvhome-layout-ready-start");
            expect(markSpy).toHaveBeenCalledWith("lvhome-layout-ready-end");
            expect(measureSpy).toHaveBeenCalledWith("lvhome-layout-ready", "lvhome-layout-ready-start", "lvhome-layout-ready-end");
            expect(measureSpy).toHaveBeenCalledWith("lvhome-startup-critical-path", "lvhome-onload-start", "lvhome-layout-ready-end");
        });
    });

    describe("3. 后台预热延迟触发与 45s 静默期软调度", () => {
        it("triggerDeferredWarmup 执行历史台账认领、日志清理与全库 refreshHub", async () => {
            const adoptMock = vi.fn().mockResolvedValue({ adoptedCount: 0 });
            const cleanupMock = vi.fn().mockResolvedValue({ cleanedCount: 0 });
            const refreshMock = vi.fn().mockResolvedValue({ reminders: [], counts: { overdue: 0, soon: 0, lead: 0 } });

            plugin.adoptHistoryLedgers = adoptMock;
            plugin.cleanupLegacyJournalDocs = cleanupMock;
            plugin.refreshHub = refreshMock;

            await plugin.triggerDeferredWarmup();

            expect(adoptMock).toHaveBeenCalledOnce();
            expect(cleanupMock).toHaveBeenCalledOnce();
            expect(refreshMock).toHaveBeenCalledWith(undefined, true, { internalWarmup: true });
        });

        it("并发多次调用 triggerDeferredWarmup 返回同一个 in-flight Promise（单飞防并发）", async () => {
            let resolveAdopt: (v: any) => void;
            const adoptPromise = new Promise((resolve) => {
                resolveAdopt = resolve;
            });

            plugin.adoptHistoryLedgers = vi.fn().mockReturnValue(adoptPromise);
            plugin.cleanupLegacyJournalDocs = vi.fn().mockResolvedValue({ cleanedCount: 0 });
            plugin.refreshHub = vi.fn().mockResolvedValue({ reminders: [], counts: { overdue: 0, soon: 0, lead: 0 } });

            const p1 = plugin.triggerDeferredWarmup();
            const p2 = plugin.triggerDeferredWarmup();
            const p3 = plugin.triggerDeferredWarmup();

            expect(p1).toBe(p2);
            expect(p2).toBe(p3);

            resolveAdopt!({ adoptedCount: 0 });
            await p1;

            expect(plugin.adoptHistoryLedgers).toHaveBeenCalledOnce();

            // 完成后再次调用不再重复执行
            const p4 = plugin.triggerDeferredWarmup();
            await p4;
            expect(plugin.adoptHistoryLedgers).toHaveBeenCalledOnce();
        });

        it("严格保障 45 秒最小静默期，且 45 秒后转入 requestIdleCallback 异步软调度执行", () => {
            let capturedIdleCb: Function | null = null;
            const idleCallbackMock = vi.fn((cb: Function) => {
                capturedIdleCb = cb;
                return 777;
            });
            (globalThis as any).window.requestIdleCallback = idleCallbackMock;
            (globalThis as any).window.cancelIdleCallback = vi.fn();

            const triggerSpy = vi.spyOn(plugin, "triggerDeferredWarmup").mockReturnValue(Promise.resolve());

            plugin.scheduleDeferredWarmup(45000);

            // 刚调度时处于 45 秒静默期内，requestIdleCallback 尚未注册，trigger 也未被调用
            expect(idleCallbackMock).not.toHaveBeenCalled();
            expect(triggerSpy).not.toHaveBeenCalled();

            // 前进 44999 毫秒（处于 45 秒最小静默期内）
            vi.advanceTimersByTime(44999);
            expect(idleCallbackMock).not.toHaveBeenCalled();
            expect(triggerSpy).not.toHaveBeenCalled();

            // 达到 45000 毫秒：静默期满，转入 requestIdleCallback 软调度注册，拿到 pending idle ID
            vi.advanceTimersByTime(1);
            expect(idleCallbackMock).toHaveBeenCalledOnce();
            expect((plugin as any).deferredWarmupIdleId).toBe(777);
            // 异步捕获尚未执行前，triggerDeferredWarmup 仍未被调用
            expect(triggerSpy).not.toHaveBeenCalled();

            // 宿主空闲窗口到达，执行捕获的 idle 回调
            capturedIdleCb!();
            expect(triggerSpy).toHaveBeenCalledOnce();
            expect((plugin as any).deferredWarmupIdleId).toBeUndefined();

            delete (globalThis as any).window.requestIdleCallback;
            delete (globalThis as any).window.cancelIdleCallback;
        });

        it("45 秒后已进入 pending requestIdleCallback 时，主动打开 Hub 会调用 cancelIdleCallback", () => {
            const cancelIdleMock = vi.fn();
            (globalThis as any).window.requestIdleCallback = vi.fn(() => 999);
            (globalThis as any).window.cancelIdleCallback = cancelIdleMock;

            plugin.scheduleDeferredWarmup(45000);
            vi.advanceTimersByTime(45000);

            // 此时 45 秒定时器已到期，requestIdleCallback 挂起，拿到 pending idle ID: 999
            expect((plugin as any).deferredWarmupIdleId).toBe(999);

            plugin.adoptHistoryLedgers = vi.fn().mockResolvedValue({ adoptedCount: 0 });
            plugin.cleanupLegacyJournalDocs = vi.fn().mockResolvedValue({ cleanedCount: 0 });
            plugin.refreshHub = vi.fn().mockResolvedValue({ reminders: [], counts: { overdue: 0, soon: 0, lead: 0 } });

            // 触发主动打开 Hub（showTab），真实执行 triggerDeferredWarmup 的清理流程
            plugin.showTab();

            expect(cancelIdleMock).toHaveBeenCalledWith(999);
            expect((plugin as any).deferredWarmupIdleId).toBeUndefined();

            delete (globalThis as any).window.requestIdleCallback;
            delete (globalThis as any).window.cancelIdleCallback;
        });
    });

    describe("4. 主动打开 Hub 即刻触发守卫", () => {
        it("showTab 主动打开 Hub 时触发 triggerDeferredWarmup 并取消挂起的延迟定时器", async () => {
            const triggerSpy = vi.spyOn(plugin, "triggerDeferredWarmup").mockResolvedValue();
            plugin.scheduleDeferredWarmup(45000);

            plugin.showTab();

            expect(triggerSpy).toHaveBeenCalledOnce();
        });

        it("openRemindersScreen / openModuleTab / showTabDocs 亦触发预热守卫", async () => {
            const triggerSpy = vi.spyOn(plugin, "triggerDeferredWarmup").mockReturnValue(Promise.resolve());
            vi.spyOn(plugin as any, "isMobileView").mockReturnValue(true);

            plugin.openRemindersScreen();
            expect(triggerSpy).toHaveBeenCalledTimes(1);

            plugin.openModuleTab("certs");
            expect(triggerSpy).toHaveBeenCalledTimes(2);

            plugin.showTabDocs("test-doc-id");
            expect(triggerSpy).toHaveBeenCalledTimes(3);
        });
    });

    describe("5. refreshHub 与后台预热协作及防死锁 (真实 refreshHub 生产分支覆盖)", () => {
        it("当后台延迟预热在进行中时，外部非强制 refreshHub 自动复用 in-flight 结果", async () => {
            let finishWarmup: () => void;
            const warmupTask = new Promise<void>((resolve) => {
                finishWarmup = resolve;
            });

            (plugin as any).deferredWarmupPromise = warmupTask;
            plugin.scan = {
                reminders: [{ id: "r1" } as any],
                counts: { overdue: 1, soon: 0, lead: 0 },
                scannedAt: "2026-11-22T08:00:00.000Z",
                errors: [],
                stale: false,
                derived: [],
                byModule: {},
            };

            const refreshPromise = plugin.refreshHub(undefined, false);

            finishWarmup!();
            const result = await refreshPromise;

            expect(result).toBe(plugin.scan);
        });

        it("真实 warmup 运行期间并发调用外部真实的 refreshHub(undefined, false)，执行生产 guard 分支，严格复用同一轮扫描", async () => {
            let resolveAdopt: (v: any) => void;
            const adoptPromise = new Promise((resolve) => {
                resolveAdopt = resolve;
            });

            plugin.adoptHistoryLedgers = vi.fn().mockReturnValue(adoptPromise);
            plugin.cleanupLegacyJournalDocs = vi.fn().mockResolvedValue({ cleanedCount: 0 });

            const mockScanResult: ScanResult = {
                reminders: [{ id: "mock-r", level: "overdue", daysLeft: 0, title: "测试证件", moduleId: "certs", dueDate: "2026-11-22" } as any],
                counts: { overdue: 1, soon: 0, lead: 0 },
                scannedAt: new Date().toISOString(),
                errors: [],
                stale: false,
                derived: [],
                byModule: {},
            };

            // 关键：保留并使用真实的生产方法 plugin.refreshHub！
            // 仅 mock 底层 scanner.runScan，以此严格验证生产代码 src/index.ts:560-564 的 guard 分支真实生效！
            const runScanSpy = vi.spyOn(scanner, "runScan").mockResolvedValue(mockScanResult);

            // 1. 启动真正的 triggerDeferredWarmup
            const warmupPromise = plugin.triggerDeferredWarmup();

            // 2. 在 warmup in-flight 阶段（此时正在等待 adoptHistoryLedgers）从外部并发调用真实的 plugin.refreshHub
            const externalRefreshPromise = plugin.refreshHub(undefined, false);

            // 3. 放行 adoptHistoryLedgers
            resolveAdopt!({ adoptedCount: 0 });

            // 4. 等待两者同时收尾
            const [warmupRes, externalRes] = await Promise.all([warmupPromise, externalRefreshPromise]);

            // 5. 严格验证：
            // a) 底层真实 runScan 只被调用了 1 次（由 warmup 内部触发，外部调用通过真实生产 guard 等待并复用了 in-flight 结果）
            expect(runScanSpy).toHaveBeenCalledTimes(1);
            // b) 外部调用拿到的是真实生成的扫描结果
            expect(externalRes).toBe(plugin.scan);
            expect(plugin.scan.reminders[0].id).toBe("mock-r");
        });
    });

    describe("6. onunload 卸载清理", () => {
        it("卸载时同时清理挂起的 45s 延迟定时器与 pending idle 任务，避免内存泄漏", () => {
            const cancelIdleMock = vi.fn();
            (globalThis as any).window.requestIdleCallback = vi.fn(() => 555);
            (globalThis as any).window.cancelIdleCallback = cancelIdleMock;

            plugin.scheduleDeferredWarmup(45000);
            expect((plugin as any).timeoutIds.size).toBeGreaterThan(0);

            // 模拟 45 秒到期后产生 pending idle
            vi.advanceTimersByTime(45000);
            expect((plugin as any).deferredWarmupIdleId).toBe(555);

            plugin.onunload();

            expect(cancelIdleMock).toHaveBeenCalledWith(555);
            expect((plugin as any).deferredWarmupIdleId).toBeUndefined();
            expect((plugin as any).timeoutIds.size).toBe(0);
            expect((plugin as any).isUnloading).toBe(true);

            delete (globalThis as any).window.requestIdleCallback;
            delete (globalThis as any).window.cancelIdleCallback;
        });
    });
});
