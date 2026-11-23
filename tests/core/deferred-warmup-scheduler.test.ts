import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { DeferredWarmupScheduler } from "@/core/hub/deferred-warmup-scheduler";

describe("S3 DeferredWarmupScheduler 延迟预热调度器单测", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.clearAllTimers();
        vi.useRealTimers();
    });

    it("1. 遵循 45 秒最小静默期并在到期后触发预热", async () => {
        let isUnloading = false;
        let executed = false;

        const scheduler = new DeferredWarmupScheduler({
            isUnloading: () => isUnloading,
            scheduleTimeout: (cb, delay) => window.setTimeout(cb, delay),
            clearTimeout: (id) => window.clearTimeout(id),
            runWarmupTasks: async () => {
                executed = true;
            },
        });

        scheduler.schedule(45000);
        expect(executed).toBe(false);

        // 前进 44999ms：未到期
        vi.advanceTimersByTime(44999);
        expect(executed).toBe(false);

        // 前进 1ms：到达 45000ms
        vi.advanceTimersByTime(1);
        // 等待 microtask
        await Promise.resolve();

        expect(executed).toBe(true);
        expect(scheduler.isCompleted).toBe(true);
    });

    it("2. in-flight Promise 单飞防并发保护", async () => {
        let isUnloading = false;
        let taskResolve: () => void;
        let callCount = 0;

        const scheduler = new DeferredWarmupScheduler({
            isUnloading: () => isUnloading,
            scheduleTimeout: (cb, delay) => window.setTimeout(cb, delay),
            runWarmupTasks: () => {
                callCount++;
                return new Promise<void>((resolve) => {
                    taskResolve = resolve;
                });
            },
        });

        const p1 = scheduler.trigger();
        const p2 = scheduler.trigger();
        const p3 = scheduler.trigger();

        expect(p1).toBe(p2);
        expect(p2).toBe(p3);
        expect(callCount).toBe(1);

        taskResolve!();
        await p1;

        expect(scheduler.isCompleted).toBe(true);
        expect(scheduler.inFlightPromise).toBeNull();
    });

    it("3. cancel 取消挂起定时器与空闲帧回调", () => {
        let isUnloading = false;
        const cancelIdleMock = vi.fn();
        (globalThis as any).window.requestIdleCallback = vi.fn(() => 888);
        (globalThis as any).window.cancelIdleCallback = cancelIdleMock;

        const scheduler = new DeferredWarmupScheduler({
            isUnloading: () => isUnloading,
            scheduleTimeout: (cb, delay) => window.setTimeout(cb, delay),
            clearTimeout: (id) => window.clearTimeout(id),
            runWarmupTasks: async () => {},
        });

        scheduler.schedule(45000);
        vi.advanceTimersByTime(45000);
        expect(scheduler.idleId).toBe(888);

        scheduler.cancel();

        expect(cancelIdleMock).toHaveBeenCalledWith(888);
        expect(scheduler.idleId).toBeUndefined();
        expect(scheduler.timerId).toBeUndefined();

        delete (globalThis as any).window.requestIdleCallback;
        delete (globalThis as any).window.cancelIdleCallback;
    });

    it("4. 实现 IDisposable 并在 dispose 时取消调度", () => {
        const scheduler = new DeferredWarmupScheduler({
            isUnloading: () => false,
            scheduleTimeout: (cb, delay) => window.setTimeout(cb, delay),
            clearTimeout: (id) => window.clearTimeout(id),
            runWarmupTasks: async () => {},
        });

        scheduler.schedule(45000);
        expect(scheduler.timerId).toBeDefined();

        scheduler.dispose();
        expect(scheduler.timerId).toBeUndefined();
    });
});
