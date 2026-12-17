import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));
vi.mock("@/index.scss", () => ({}));

import LvHomePlugin from "@/index";
import { defaultSettings } from "@/core/settings";
import { defaultRuntime, loadRuntime, saveRuntime, semanticRuntimeFingerprint, RUNTIME_NAME } from "@/core/hub/runtime-store";
import { withRuntime } from "@/core/hub/actions";

function makePlugin(disk: Map<string, string>): any {
    const plugin: any = new (LvHomePlugin as any)({ app: {}, id: "siyuan-home" });
    plugin.app = {};
    plugin.data = {};
    plugin.isUnloading = false;
    plugin.i18n = {};
    plugin.settings = defaultSettings();
    plugin.runtime = defaultRuntime();
    plugin.emitHubChanged = vi.fn();
    plugin.updateStatusbar = vi.fn();
    plugin.registerLaunchpadEntry = vi.fn();
    plugin.initScanFromCache = vi.fn();
    plugin.refreshHub = vi.fn().mockResolvedValue(undefined);
    plugin.loadData = vi.fn(async (name: string) => {
        const raw = disk.get(name);
        return raw ? JSON.parse(raw) : null;
    });
    plugin.saveData = vi.fn(async (name: string, payload: unknown) => {
        disk.set(name, JSON.stringify(payload));
    });
    return plugin;
}

describe("hub-runtime 自激写盘回路回归", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });
    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    it("延迟 4s 的自写回响 + 回读瞬时 null：不回滚 runtime、不强制重扫、不二次写盘", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const disk = new Map<string, string>();
        const plugin = makePlugin(disk);
        let nullReads = false;
        plugin.loadData = vi.fn(async (name: string) => {
            if (name === RUNTIME_NAME && nullReads) return null;
            const raw = disk.get(name);
            return raw ? JSON.parse(raw) : null;
        });
        plugin.saveData = vi.fn(async (name: string, payload: unknown) => {
            disk.set(name, JSON.stringify(payload));
            // 整个用例保持回读空窗，验证“仍不一致也不抛错/不回滚”。
            nullReads = true;
            // SiYuan 3.9 的 dataChanges 实测延迟约 3-4s，落在旧 3s 静默窗口之外。
            setTimeout(() => { void plugin.onDataChanged(); }, 4000);
        });

        const pending = withRuntime(plugin, (rt: any) => { rt.muted["r1"] = true; }, { allowInGuestMode: true });
        await vi.advanceTimersByTimeAsync(4000);
        await pending;

        expect(plugin.runtime.muted["r1"]).toBe(true);
        expect(plugin.refreshHub).not.toHaveBeenCalled();
        expect(plugin.saveData).toHaveBeenCalledTimes(1);
        expect(warn).toHaveBeenCalled();

        // 同一语义状态再次保存必须被指纹跳过，不能形成第二写。
        await saveRuntime(plugin, plugin.runtime);
        expect(plugin.saveData).toHaveBeenCalledTimes(1);
    });

    it("回读首次旧值/空值、300ms 后恢复：保留新 runtime 且不告警", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const disk = new Map<string, string>();
        const plugin = makePlugin(disk);
        let reads = 0;
        plugin.loadData = vi.fn(async (name: string) => {
            if (name === RUNTIME_NAME) {
                reads += 1;
                if (reads === 2) return null; // loadRuntime 1 次；写后回读首次命中瞬时空窗
            }
            const raw = disk.get(name);
            return raw ? JSON.parse(raw) : null;
        });

        const pending = withRuntime(plugin, (rt: any) => { rt.muted["r2"] = true; }, { allowInGuestMode: true });
        await vi.advanceTimersByTimeAsync(500);
        await pending;

        expect(plugin.runtime.muted["r2"]).toBe(true);
        expect(plugin.saveData).toHaveBeenCalledTimes(1);
        expect(warn).not.toHaveBeenCalled();
    });

    it("瞬时 null 的 loadRuntime 保留当前 runtime，不回落 defaultRuntime", async () => {
        const plugin = makePlugin(new Map());
        plugin.runtime = { ...defaultRuntime(), hubViewMode: "list" };
        plugin.loadData = vi.fn(async () => null);

        const loaded = await loadRuntime(plugin);
        expect(loaded.hubViewMode).toBe("list");
        expect(loaded.schemaVersion).toBe(1);
    });

    it("真实外部 overwrite 仍正常重载并只请求一次刷新", async () => {
        const disk = new Map<string, string>();
        const plugin = makePlugin(disk);
        disk.set(RUNTIME_NAME, JSON.stringify({ ...defaultRuntime(), muted: { external: true } }));

        await plugin.onDataChanged("overwrite");

        expect(plugin.runtime.muted.external).toBe(true);
        expect(plugin.refreshHub).toHaveBeenCalledTimes(1);
    });

    it("用户显式 runtime 动作仍只落盘一次", async () => {
        const disk = new Map<string, string>();
        const plugin = makePlugin(disk);

        await withRuntime(plugin, (rt: any) => { rt.muted["user"] = true; }, { allowInGuestMode: true });

        expect(plugin.runtime.muted.user).toBe(true);
        expect(plugin.saveData).toHaveBeenCalledTimes(1);
    });

    it("topic#133 回归 A：byModule.memberCounts={} 与缺省在语义指纹中等价", () => {
        const make = (memberCounts?: Record<string, number>) => ({
            ...defaultRuntime(),
            cache: {
                reminders: [],
                counts: { overdue: 0, soon: 0, lead: 0 },
                errors: [],
                derived: [],
                byModule: {
                    certs: {
                        reminders: [],
                        at: "2026-12-17T00:00:00.000Z",
                        rowCount: 0,
                        ...(memberCounts !== undefined ? { memberCounts } : {}),
                    },
                },
            },
        });
        expect(semanticRuntimeFingerprint(make({}) as any)).toBe(semanticRuntimeFingerprint(make(undefined) as any));
        // 非空 memberCounts 仍必须进入语义指纹，不能被误删
        expect(semanticRuntimeFingerprint(make({ a: 1 }) as any)).not.toBe(semanticRuntimeFingerprint(make(undefined) as any));
    });

    it("topic#133 回归 B：读盘归一化 + 连续 3 次扫描仅改时间戳并重建空 memberCounts 不再写盘", async () => {
        const disk = new Map<string, string>();
        const rtWithEmpty = {
            ...defaultRuntime(),
            cache: {
                reminders: [],
                counts: { overdue: 0, soon: 0, lead: 0 },
                errors: [],
                derived: [],
                byModule: {
                    certs: { reminders: [], at: "2026-12-17T00:00:00.000Z", rowCount: 0, memberCounts: {} },
                },
            },
        };
        disk.set(RUNTIME_NAME, JSON.stringify(rtWithEmpty));
        const plugin = makePlugin(disk);
        plugin.runtime = await loadRuntime(plugin);
        plugin.saveData.mockClear();

        for (let i = 1; i <= 3; i++) {
            await withRuntime(plugin, (rt: any) => {
                const at = `2026-12-17T00:0${i}:04.000Z`;
                rt.scannedAt = at;
                rt.cache.byModule.certs.at = at;
                rt.cache.byModule.certs.memberCounts = {};
            }, { allowInGuestMode: true });
        }
        expect(plugin.saveData).not.toHaveBeenCalled();
    });

    it("topic#133 回归 C：自写 overwrite 回响在语义相同时不触发 refreshHub 也不写盘", async () => {
        const disk = new Map<string, string>();
        disk.set(RUNTIME_NAME, JSON.stringify({
            ...defaultRuntime(),
            cache: {
                reminders: [], counts: { overdue: 0, soon: 0, lead: 0 }, errors: [], derived: [],
                byModule: { certs: { reminders: [], at: "2026-12-17T00:00:00.000Z", rowCount: 0, memberCounts: {} } },
            },
        }));
        const plugin = makePlugin(disk);
        plugin.runtime = await loadRuntime(plugin);
        plugin.runtime.cache!.byModule.certs.memberCounts = {};
        plugin.refreshHub.mockClear();
        plugin.saveData.mockClear();

        await plugin.onDataChanged("overwrite");

        expect(plugin.refreshHub).not.toHaveBeenCalled();
        expect(plugin.saveData).not.toHaveBeenCalled();
    });
});
