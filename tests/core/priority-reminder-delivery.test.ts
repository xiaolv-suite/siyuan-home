import { describe, it, expect, vi, beforeEach } from "vitest";
import {
    deliverPriorityReminderCard,
    filterPriorityReminders,
    formatPriorityItemLine,
    PRIORITY_CATEGORY,
} from "@/core/hub/priority-reminder-delivery";
import { lvNotify } from "@/libs/lv-notice-kit";
import type { Reminder, HomeSettings } from "@/types";
import type { HubRuntime } from "@/core/hub/runtime";

describe("priority-reminder-delivery (重点到期卡片化通知引擎)", () => {
    const t = (k: string) => {
        const dict: Record<string, string> = {
            "module.certs": "证件",
            "module.insurance": "保单",
            "module.medicine": "药品",
            "module.contracts": "合同",
        };
        return dict[k] ?? k;
    };

    const mockSettings = {
        enabledModules: ["certs", "insurance", "medicine"],
        silentFrom: 22,
        silentTo: 8,
    } as unknown as HomeSettings;

    const mockRuntime = {
        planDates: {},
    } as unknown as HubRuntime;

    const mockReminders: Reminder[] = [
        {
            id: "rem-1",
            moduleId: "certs",
            ruleKey: "expiry",
            rowId: "row-1",
            title: "居民身份证",
            dueDate: "2026-11-05",
            daysLeft: 2,
            level: "soon",
        },
        {
            id: "rem-2",
            moduleId: "insurance",
            ruleKey: "expiry",
            rowId: "row-2",
            title: "百万医疗险",
            dueDate: "2026-11-02",
            daysLeft: -1,
            level: "overdue",
        },
        {
            id: "rem-3",
            moduleId: "medicine",
            ruleKey: "expiry",
            rowId: "row-3",
            title: "布洛芬缓释胶囊",
            dueDate: "2026-11-10",
            daysLeft: 7,
            level: "soon",
        },
        {
            id: "rem-4",
            moduleId: "certs",
            ruleKey: "expiry",
            rowId: "row-4",
            title: "护照（远期）",
            dueDate: "2027-11-03",
            daysLeft: 365,
            level: "later",
        },
        {
            id: "rem-5",
            moduleId: "other_non_priority",
            ruleKey: "oneoff",
            rowId: "row-5",
            title: "非核心模块条目",
            dueDate: "2026-11-04",
            daysLeft: 1,
            level: "soon",
        },
    ];

    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it("精准筛选出证件、保单、药品等处于逾期或7天临期内的重点条目并升序排列", () => {
        const filtered = filterPriorityReminders(mockReminders);
        expect(filtered.length).toBe(3);
        expect(filtered[0].title).toBe("百万医疗险"); // daysLeft: -1
        expect(filtered[1].title).toBe("居民身份证"); // daysLeft: 2
        expect(filtered[2].title).toBe("布洛芬缓释胶囊"); // daysLeft: 7
    });

    it("正确格式化单条重点事项的文本行", () => {
        const overdueLine = formatPriorityItemLine(mockReminders[1], t);
        expect(overdueLine).toContain("·【保单】百万医疗险");
        expect(overdueLine).toContain("已逾期 1 天");

        const soonLine = formatPriorityItemLine(mockReminders[0], t);
        expect(soonLine).toContain("·【证件】居民身份证");
        expect(soonLine).toContain("还剩 2 天到期");
    });

    it("成功派发卡片并提供去处理、稍后提醒与今日跳过动作", () => {
        const cardSpy = vi.spyOn(lvNotify, "card").mockReturnValue("card-123");
        vi.spyOn(lvNotify, "isMutedToday").mockReturnValue(false);

        const openReminders = vi.fn();
        const daytime = new Date("2026-11-03T10:00:00Z");

        const res = deliverPriorityReminderCard(
            {
                reminders: mockReminders,
                settings: mockSettings,
                runtime: mockRuntime,
                t,
                onOpenReminders: openReminders,
            },
            daytime,
        );

        expect(res.delivered).toBe(true);
        expect(res.cardId).toBe("card-123");
        expect(res.itemCount).toBe(3);
        expect(cardSpy).toHaveBeenCalledTimes(1);

        const callArg = cardSpy.mock.calls[0][0] as any;
        expect(callArg.source).toBe("小驴管家");
        expect(callArg.category).toBe(PRIORITY_CATEGORY);
        expect(callArg.level).toBe("error"); // 因为含有 overdue 事项
        expect(callArg.allowMute).toBe(true);
        expect(callArg.actions?.length).toBe(1);
        expect(callArg.actions?.[0].label).toBe("去处理");
        expect(callArg.snooze).toBeUndefined();

        // 模拟点击【去处理】
        callArg.actions?.[0].onClick?.();
        expect(openReminders).toHaveBeenCalledTimes(1);
    });

    it("当今日已被免打扰时，静默跳过派发", () => {
        vi.spyOn(lvNotify, "isMutedToday").mockReturnValue(true);
        const cardSpy = vi.spyOn(lvNotify, "card");

        const res = deliverPriorityReminderCard({
            reminders: mockReminders,
            settings: mockSettings,
            runtime: mockRuntime,
            t,
            onOpenReminders: vi.fn(),
        });

        expect(res.delivered).toBe(false);
        expect(res.reason).toBe("muted_today");
        expect(cardSpy).not.toHaveBeenCalled();
    });

    it("当处于静默时段时，静默跳过派发", () => {
        vi.spyOn(lvNotify, "isMutedToday").mockReturnValue(false);
        const cardSpy = vi.spyOn(lvNotify, "card");

        const nightTime = new Date();
        nightTime.setHours(23, 30, 0);

        const res = deliverPriorityReminderCard(
            {
                reminders: mockReminders,
                settings: mockSettings,
                runtime: mockRuntime,
                t,
                onOpenReminders: vi.fn(),
            },
            nightTime,
        );

        expect(res.delivered).toBe(false);
        expect(res.reason).toBe("in_silent_hours");
        expect(cardSpy).not.toHaveBeenCalled();
    });

    it("当没有重点临期/逾期事项时，不触发派发", () => {
        vi.spyOn(lvNotify, "isMutedToday").mockReturnValue(false);
        const cardSpy = vi.spyOn(lvNotify, "card");
        const daytime = new Date("2026-11-03T10:00:00Z");

        const res = deliverPriorityReminderCard(
            {
                reminders: [mockReminders[3]], // 只有 365 天后的护照
                settings: mockSettings,
                runtime: mockRuntime,
                t,
                onOpenReminders: vi.fn(),
            },
            daytime,
        );

        expect(res.delivered).toBe(false);
        expect(res.reason).toBe("no_priority_items");
        expect(cardSpy).not.toHaveBeenCalled();
    });

    it("核心优先模块逾期/临期项按稳定状态键去重：跨心跳/重载不重复弹窗", () => {
        const cardSpy = vi.spyOn(lvNotify, "card").mockReturnValue("card-dedup");
        vi.spyOn(lvNotify, "isMutedToday").mockReturnValue(false);
        const runtime = { planDates: {} } as unknown as HubRuntime;
        const overdue: Reminder = {
            id: "cert-1::certs.expiry",
            moduleId: "certs",
            ruleKey: "expiry",
            rowId: "cert-1",
            title: "居民身份证",
            dueDate: "2026-11-02",
            daysLeft: -1,
            level: "overdue",
        };
        const args = {
            reminders: [overdue],
            settings: mockSettings,
            runtime,
            t,
            onOpenReminders: vi.fn(),
        };
        const daytime = new Date("2026-11-03T10:00:00Z");

        const first = deliverPriorityReminderCard(args, daytime);
        expect(first.delivered).toBe(true);
        expect(first.priorityTriggeredIds).toEqual([overdue.id]);
        expect(runtime.notifiedPriorityKeys?.[overdue.id]).toBe("2026-11-02|overdue|overdue");
        expect(cardSpy).toHaveBeenCalledTimes(1);

        // 30 分钟心跳/重复全量扫描：同一状态不再弹窗
        const second = deliverPriorityReminderCard(args, daytime);
        expect(second.delivered).toBe(false);
        expect(cardSpy).toHaveBeenCalledTimes(1);

        // 重载：仅持久化运行态经 JSON 往返后仍不重复
        const reloaded = JSON.parse(JSON.stringify(runtime)) as HubRuntime;
        const third = deliverPriorityReminderCard({ ...args, runtime: reloaded }, daytime);
        expect(third.delivered).toBe(false);
        expect(cardSpy).toHaveBeenCalledTimes(1);
    });

    it("核心优先项状态变化后仍能再次提醒（soon→overdue、到期日调整），同状态不重复", () => {
        const cardSpy = vi.spyOn(lvNotify, "card").mockReturnValue("card-state");
        vi.spyOn(lvNotify, "isMutedToday").mockReturnValue(false);
        const runtime = { planDates: {} } as unknown as HubRuntime;
        const soon: Reminder = {
            id: "cert-2::certs.expiry",
            moduleId: "certs",
            ruleKey: "expiry",
            rowId: "cert-2",
            title: "驾驶证",
            dueDate: "2026-11-05",
            daysLeft: 2,
            level: "soon",
        };
        const daytime = new Date("2026-11-03T10:00:00Z");
        const send = (reminder: Reminder) =>
            deliverPriorityReminderCard(
                { reminders: [reminder], settings: mockSettings, runtime, t, onOpenReminders: vi.fn() },
                daytime,
            );

        expect(send(soon).delivered).toBe(true);
        expect(send(soon).delivered).toBe(false);
        expect(cardSpy).toHaveBeenCalledTimes(1);

        const overdue = { ...soon, daysLeft: -1, level: "overdue" as const };
        expect(send(overdue).delivered).toBe(true);
        expect(runtime.notifiedPriorityKeys?.[soon.id]).toBe("2026-11-05|overdue|overdue");
        expect(send({ ...overdue, daysLeft: -2 }).delivered).toBe(false);
        expect(cardSpy).toHaveBeenCalledTimes(2);

        const rescheduled = { ...overdue, dueDate: "2026-11-01", daysLeft: -2 };
        expect(send(rescheduled).delivered).toBe(true);
        expect(runtime.notifiedPriorityKeys?.[soon.id]).toBe("2026-11-01|overdue|overdue");
        expect(cardSpy).toHaveBeenCalledTimes(3);
    });

    it("带多段割点的核心优先项同样受 notifiedStages 去重，不再被紧急态绕过", () => {
        const cardSpy = vi.spyOn(lvNotify, "card").mockReturnValue("card-stage");
        vi.spyOn(lvNotify, "isMutedToday").mockReturnValue(false);
        const runtime = { planDates: {} } as unknown as HubRuntime;
        const schemaCatalog = {
            vehicles: { reminders: [{ key: "inspection", field: "inspection_due", leadDays: 60, leadStages: [60, 30, 7] }] },
        } as any;
        const inspection: Reminder = {
            id: "v1::vehicles.inspection",
            moduleId: "vehicles",
            ruleKey: "inspection",
            rowId: "v1",
            title: "车辆年检",
            dueDate: "2026-11-08",
            daysLeft: 5,
            level: "soon",
        };
        const args = {
            reminders: [inspection],
            settings: mockSettings,
            runtime,
            schemaCatalog,
            t,
            onOpenReminders: vi.fn(),
        };
        const daytime = new Date("2026-11-03T10:00:00Z");

        expect(deliverPriorityReminderCard(args, daytime).delivered).toBe(true);
        expect(runtime.notifiedStages?.[inspection.id]).toEqual([7]);
        expect(runtime.notifiedPriorityKeys?.[inspection.id]).toBeUndefined();
        expect(deliverPriorityReminderCard(args, daytime).delivered).toBe(false);
        // 逾期仍在 [60,30,7] 的最后一个段位，不因 isUrgent 绕过 notifiedStages 重复弹窗
        expect(
            deliverPriorityReminderCard(
                { ...args, reminders: [{ ...inspection, daysLeft: -1, level: "overdue" }] },
                daytime,
            ).delivered,
        ).toBe(false);
        expect(cardSpy).toHaveBeenCalledTimes(1);

        // 续期/完成后清理 notifiedStages 后，新任务可再次提醒
        delete runtime.notifiedStages![inspection.id];
        expect(deliverPriorityReminderCard(args, daytime).delivered).toBe(true);
        expect(cardSpy).toHaveBeenCalledTimes(2);
    });
});
