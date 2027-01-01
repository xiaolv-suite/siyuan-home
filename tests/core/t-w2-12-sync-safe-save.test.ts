import { describe, it, expect, vi } from "vitest";
import { defaultSettings, saveSettings } from "@/core/settings";
import { defaultRuntime, persistRuntimeSnapshot, semanticRuntimeFingerprint } from "@/core/hub/runtime-store";
import { disposeSyncSafeSaves, getSyncSafePersist, initSyncSafeSaves } from "@/core/sync-safe-save";

function makeEventBus() {
    const listeners = new Map<string, Array<(event: unknown) => void>>();
    return {
        on(type: string, fn: (event: unknown) => void) {
            if (!listeners.has(type)) listeners.set(type, []);
            listeners.get(type)!.push(fn);
        },
        off(type: string, fn: (event: unknown) => void) {
            const list = listeners.get(type) || [];
            const i = list.indexOf(fn);
            if (i >= 0) list.splice(i, 1);
        },
        emit(type: string) {
            for (const fn of (listeners.get(type) || []).slice()) fn({ type });
        },
        count(type: string) {
            return (listeners.get(type) || []).length;
        },
    };
}

function makePlugin() {
    const store = new Map<string, any>();
    const bus = makeEventBus();
    const plugin: any = {
        eventBus: bus,
        saveData: vi.fn(async (name: string, value: any) => {
            store.set(name, JSON.parse(JSON.stringify(value)));
        }),
        loadData: vi.fn(async (name: string) => (store.has(name) ? JSON.parse(JSON.stringify(store.get(name))) : null)),
        _store: store,
    };
    return plugin;
}

const drainMicrotasks = async () => {
    for (let i = 0; i < 25; i++) await Promise.resolve();
};

describe("T-W2-12 小驴管家：settings / runtime 两条主路径接入 lvSyncSafePersist", () => {
    it("sync-start 期间 saveSettings 不写盘；sync-end 2500ms 合并只写一次（最新值）", async () => {
        vi.useFakeTimers();
        try {
            const plugin = makePlugin();
            initSyncSafeSaves(plugin);
            expect(plugin.eventBus.count("sync-start")).toBe(1);
            expect(plugin.eventBus.count("sync-end")).toBe(1);

            plugin.eventBus.emit("sync-start");
            const s1 = { ...defaultSettings(), notifyHour: 8 };
            const s2 = { ...defaultSettings(), notifyHour: 9 };
            await saveSettings(plugin, s1);
            await saveSettings(plugin, s2);
            expect(plugin.saveData).not.toHaveBeenCalled();

            plugin.eventBus.emit("sync-end");
            await vi.advanceTimersByTimeAsync(2499);
            await drainMicrotasks();
            expect(plugin.saveData).not.toHaveBeenCalled();

            await vi.advanceTimersByTimeAsync(1);
            await drainMicrotasks();
            expect(plugin.saveData).toHaveBeenCalledTimes(1);
            expect(plugin.saveData.mock.calls[0][0]).toBe("settings.json");
            expect(plugin.saveData.mock.calls[0][1].notifyHour).toBe(9);

            // 写完后指纹已登记：再次保存相同内容 0 写盘
            await saveSettings(plugin, s2);
            expect(plugin.saveData).toHaveBeenCalledTimes(1);
        } finally {
            vi.useRealTimers();
        }
    });

    it("sync-start 期间 persistRuntimeSnapshot 不写盘；sync-end 2500ms 合并只写一次（最新值）", async () => {
        vi.useFakeTimers();
        try {
            const plugin = makePlugin();
            initSyncSafeSaves(plugin);
            plugin.eventBus.emit("sync-start");
            const rt1 = { ...defaultRuntime(), snoozed: { a: "2027-01-02" } };
            const rt2 = { ...defaultRuntime(), snoozed: { a: "2027-01-03" } };
            await persistRuntimeSnapshot(plugin, rt1, semanticRuntimeFingerprint(rt1));
            await persistRuntimeSnapshot(plugin, rt2, semanticRuntimeFingerprint(rt2));
            expect(plugin.saveData).not.toHaveBeenCalled();

            plugin.eventBus.emit("sync-end");
            await vi.advanceTimersByTimeAsync(2499);
            await drainMicrotasks();
            expect(plugin.saveData).not.toHaveBeenCalled();

            await vi.advanceTimersByTimeAsync(1);
            await drainMicrotasks();
            expect(plugin.saveData).toHaveBeenCalledTimes(1);
            expect(plugin.saveData.mock.calls[0][0]).toBe("hub-runtime.json");
            expect(plugin.saveData.mock.calls[0][1].snoozed.a).toBe("2027-01-03");
        } finally {
            vi.useRealTimers();
        }
    });

    it("同内容 0 写盘：saveSettings 重复调用 + 原语 markPersisted 基线", async () => {
        const plugin = makePlugin();
        const s = { ...defaultSettings(), notifyHour: 7 };
        await saveSettings(plugin, s);
        expect(plugin.saveData).toHaveBeenCalledTimes(1);
        await saveSettings(plugin, s);
        expect(plugin.saveData).toHaveBeenCalledTimes(1);

        const plugin2 = makePlugin();
        const writes: unknown[] = [];
        const store = getSyncSafePersist(plugin2, "baseline.json", async (value) => { writes.push(value); });
        store.markPersisted({ a: 1, b: [2, 3] });
        const r0 = await store.save({ b: [2, 3], a: 1 });
        expect(r0.wrote).toBe(false);
        expect(r0.skippedSameHash).toBe(true);
        expect(writes).toHaveLength(0);
        const r1 = await store.save({ a: 2 });
        expect(r1.wrote).toBe(true);
        expect(writes).toHaveLength(1);
        const r2 = await store.save({ a: 2 });
        expect(r2.wrote).toBe(false);
        expect(r2.skippedSameHash).toBe(true);
        expect(writes).toHaveLength(1);
    });

    it("B1 卸载回归：sync-start 期间保存后立即 dispose 先冲刷不丢数据，随后释放监听且不再写盘", async () => {
        const plugin = makePlugin();
        initSyncSafeSaves(plugin);
        plugin.eventBus.emit("sync-start");
        await saveSettings(plugin, { ...defaultSettings(), notifyHour: 12 });
        expect(plugin.saveData).not.toHaveBeenCalled();

        await disposeSyncSafeSaves(plugin);
        expect(plugin.saveData).toHaveBeenCalledTimes(1);
        expect(plugin.saveData.mock.calls[0][0]).toBe("settings.json");
        expect(plugin.saveData.mock.calls[0][1].notifyHour).toBe(12);
        expect(plugin.eventBus.count("sync-start")).toBe(0);
        expect(plugin.eventBus.count("sync-end")).toBe(0);

        await saveSettings(plugin, { ...defaultSettings(), notifyHour: 13 });
        expect(plugin.saveData).toHaveBeenCalledTimes(1);
    });

    it("dispose 后清理监听/定时器且不再写盘（含 pending 定时器与后续保存）", async () => {
        vi.useFakeTimers();
        try {
            const plugin = makePlugin();
            initSyncSafeSaves(plugin);
            plugin.eventBus.emit("sync-start");
            await saveSettings(plugin, { ...defaultSettings(), notifyHour: 10 });
            plugin.eventBus.emit("sync-end");
            await disposeSyncSafeSaves(plugin);
            expect(plugin.eventBus.count("sync-start")).toBe(0);
            expect(plugin.eventBus.count("sync-end")).toBe(0);
            expect(plugin.saveData).toHaveBeenCalledTimes(1);
            expect(plugin.saveData.mock.calls[0][1].notifyHour).toBe(10);

            await vi.advanceTimersByTimeAsync(5000);
            await drainMicrotasks();
            expect(plugin.saveData).toHaveBeenCalledTimes(1);

            await saveSettings(plugin, { ...defaultSettings(), notifyHour: 11 });
            expect(plugin.saveData).toHaveBeenCalledTimes(1);
        } finally {
            vi.useRealTimers();
        }
    });

    it("onunload 生产接线：调用 disposeSyncSafeSaves 并等待冲刷", async () => {
        const fs = await import("node:fs");
        const path = await import("node:path");
        const src = fs.readFileSync(path.resolve(process.cwd(), "src", "index.ts"), "utf8");
        expect(src).toMatch(/const syncSafeDispose = disposeSyncSafeSaves\(this\);/);
        expect(src).toMatch(/await syncSafeDispose;\s*\n\s*\}\s*\n\s*async uninstall\(\): Promise<void> \{\s*\n\s*await this\.onunload\(\);/);
    });
});
