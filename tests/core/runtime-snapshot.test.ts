import { describe, it, expect } from "vitest";
import {
    createRuntimeCacheSnapshot,
    restoreScanFromCache,
    applyRuntimeActionToSnapshot,
    type HubRuntimeCache,
} from "@/core/hub/runtime-snapshot";
import { defaultSettings } from "@/core/settings";
import { defaultRuntime } from "@/core/hub/runtime-store";
import type { Reminder } from "@/types";

describe("S4 runtime-snapshot 运行态与缓存快照解耦", () => {
    const todayStr = "2026-11-23";
    const settings = defaultSettings();
    const runtime = defaultRuntime();

    it("1. createRuntimeCacheSnapshot 标准化构造完整快照", () => {
        const snapshot = createRuntimeCacheSnapshot({
            reminders: [{ id: "r1", title: "测试", daysLeft: 0 } as any],
            counts: { overdue: 1, soon: 0, lead: 0 },
        });

        expect(snapshot.reminders.length).toBe(1);
        expect(snapshot.counts.overdue).toBe(1);
        expect(snapshot.errors).toEqual([]);
        expect(snapshot.derived.length).toBe(1);
        expect(snapshot.byModule).toEqual({});
    });

    it("2. restoreScanFromCache 空缓存安全回退", () => {
        const { scan, todayDueCount } = restoreScanFromCache(undefined, settings, runtime, new Date(todayStr));
        expect(scan.reminders).toEqual([]);
        expect(scan.counts).toEqual({ overdue: 0, soon: 0, lead: 0 });
        expect(todayDueCount).toBe(0);
    });

    it("3. restoreScanFromCache 正常恢复派生视图与角标数", () => {
        const cache: HubRuntimeCache = {
            reminders: [],
            counts: { overdue: 0, soon: 0, lead: 0 },
            errors: [],
            derived: [
                {
                    id: "r-overdue",
                    moduleId: "certs",
                    ruleKey: "expire",
                    rowId: "1",
                    title: "已到期",
                    dueDate: "2026-11-20",
                    daysLeft: -3,
                    level: "overdue",
                } as Reminder,
                {
                    id: "r-future",
                    moduleId: "certs",
                    ruleKey: "expire",
                    rowId: "2",
                    title: "未来事项",
                    dueDate: "2026-12-20",
                    daysLeft: 27,
                    level: "lead",
                } as Reminder,
            ],
            byModule: {},
        };

        const { scan, todayDueCount } = restoreScanFromCache(cache, settings, runtime, new Date(todayStr));
        expect(scan.reminders.length).toBe(2);
        expect(todayDueCount).toBe(1);
        expect(scan.derived.length).toBe(2);
    });

    it("4. applyRuntimeActionToSnapshot 动作后重算且保留结构完整性", () => {
        const cache: HubRuntimeCache = {
            reminders: [],
            counts: { overdue: 0, soon: 0, lead: 0 },
            errors: [{ moduleId: "certs", message: "warn" }],
            derived: [
                {
                    id: "certs:expire:row-done",
                    moduleId: "certs",
                    ruleKey: "expire",
                    rowId: "row-done",
                    title: "已办结",
                    dueDate: "2026-11-20",
                    daysLeft: -3,
                    level: "overdue",
                } as Reminder,
            ],
            byModule: {
                certs: { reminders: [], at: "2026-11-23T00:00:00.000Z", rowCount: 1 },
            },
        };

        const rt = {
            ...runtime,
            handled: {
                "certs:expire:row-done": { title: "已办结", moduleId: "certs", ruleKey: "expire", dueDate: "2026-11-20", at: "2026-11-23" },
            },
        };

        const { scan, nextCache, todayDueCount } = applyRuntimeActionToSnapshot(cache, settings, rt, undefined, new Date(todayStr));

        // 已办结条目被过滤，可见为 0
        expect(scan.reminders.length).toBe(0);
        expect(todayDueCount).toBe(0);
        // 保留原 derived 与 errors
        expect(nextCache.derived.length).toBe(1);
        expect(nextCache.errors.length).toBe(1);
        expect(nextCache.byModule.certs).toBeDefined();
    });
});
