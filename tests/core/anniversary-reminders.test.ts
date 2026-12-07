import { describe, expect, it } from "vitest";
import { FamilyAnniversariesProvider } from "@/core/hub/providers";
import { MEMBERS_SCHEMA } from "@/core/schema";
import { dailyDigest } from "@/core/hub/notify";
import { localDateKey } from "@/core/hub/rule";
import { getReminderRuleSpec } from "@/core/reminders-view-model";
import { markStageNotified, shouldNotifyAtStage } from "@/core/reminder-stage";
import { lunarLeapMonth, lunarToSolarSync } from "@/core/hub/lunar-lazy";
import { defaultRuntime } from "@/core/hub/runtime-store";
import { defaultSettings } from "@/core/settings";
import { buildLvHomeBridge } from "@/bridge/external-bridge";
import type { FamilyAnniversary, Reminder } from "@/types";

function settingsWith(items: FamilyAnniversary[]) {
    return {...defaultSettings(), familyAnniversaries: items};
}

function family(overrides: Partial<FamilyAnniversary> = {}): FamilyAnniversary {
    return {
        id: "fa1",
        title: "结婚纪念日",
        date: "2026-12-20",
        calendar: "solar",
        relation: "family",
        leadStages: [30, 14, 7, 1],
        createdAt: "2026-01-01T00:00:00.000Z",
        ...overrides,
    };
}

describe("纪念日提醒 provider", () => {
    it("生日规则启用 30/14/7/1 多档，leadDays 取最大档", () => {
        const rule = (MEMBERS_SCHEMA.reminders ?? []).find((item) => item.key === "birthday");
        expect(rule).toMatchObject({leadDays: 30, leadStages: [30, 14, 7, 1]});
    });

    it("家庭公历纪念日生成 14 天阶段提醒", async () => {
        const settings = settingsWith([family()]);
        const provider = new FamilyAnniversariesProvider({settings, getDbRef: () => undefined} as any);
        const reminders = await provider.collect(new Date(2026, 11, 6));
        expect(reminders).toHaveLength(1);
        expect(reminders[0]).toMatchObject({
            moduleId: "members",
            ruleKey: "family_anniversary",
            rowId: "family-fa1",
            title: "结婚纪念日",
            dueDate: "2026-12-20",
            daysLeft: 14,
            leadStages: [30, 14, 7, 1],
        });
    });

    it("家庭农历纪念日按农历月日换算", async () => {
        const solar = lunarToSolarSync(2026, 10, 28);
        expect(solar).toBeTruthy();
        const target = solar!;
        const today = new Date(target.getFullYear(), target.getMonth(), target.getDate() - 14);
        const provider = new FamilyAnniversariesProvider({
            settings: settingsWith([family({date: "2000-10-28", calendar: "lunar"})]),
            getDbRef: () => undefined,
        } as any);
        const reminders = await provider.collect(today);
        expect(reminders).toHaveLength(1);
        expect(reminders[0].dueDate).toBe(localDateKey(target));
        expect(reminders[0].daysLeft).toBe(14);
        expect(reminders[0].lunar).toBe(true);
    });

    it("家庭闰月纪念日优先落在闰月，并透传 lunarLeap", async () => {
        const leapYear = [2025, 2026, 2027, 2028].find((year) => lunarLeapMonth(year) > 0);
        expect(leapYear).toBeTruthy();
        const leapMonth = lunarLeapMonth(leapYear!);
        const target = lunarToSolarSync(leapYear!, -leapMonth, 15);
        expect(target).toBeTruthy();
        const today = new Date(target!.getFullYear(), target!.getMonth(), target!.getDate() - 14);
        const provider = new FamilyAnniversariesProvider({
            settings: settingsWith([family({
                date: `2000-${String(leapMonth).padStart(2, "0")}-15`,
                calendar: "lunar",
                lunarLeap: true,
            })]),
            getDbRef: () => undefined,
        } as any);
        const reminders = await provider.collect(today);
        expect(reminders).toHaveLength(1);
        expect(reminders[0].dueDate).toBe(localDateKey(target!));
        expect(reminders[0].lunar).toBe(true);
    });

    it("静音家庭纪念日不进入扫描", async () => {
        const provider = new FamilyAnniversariesProvider({
            settings: settingsWith([family({muted: true})]),
            getDbRef: () => undefined,
        } as any);
        expect(await provider.collect(new Date(2026, 11, 6))).toHaveLength(0);
    });

    it("优先级阶段规则优先使用提醒自身的 leadStages", () => {
        const reminder = {
            moduleId: "members",
            ruleKey: "birthday",
            leadStages: [14, 7],
        } as Pick<Reminder, "moduleId" | "ruleKey" | "leadStages">;
        expect(getReminderRuleSpec(undefined, new Map(), reminder as Reminder)).toEqual({leadStages: [14, 7], leadDays: 14});
    });

    it("30/14/7/1 每档只触发一次", () => {
        const rule = {leadDays: 30, leadStages: [30, 14, 7, 1]};
        expect(shouldNotifyAtStage(30, rule, [])).toBe(true);
        expect(shouldNotifyAtStage(30, rule, [30])).toBe(false);
        expect(shouldNotifyAtStage(14, rule, [30])).toBe(true);
        expect(shouldNotifyAtStage(7, rule, [30, 14])).toBe(true);
        expect(markStageNotified([], rule, 14)).toEqual([14]);
        expect(markStageNotified([30, 14], rule, 7)).toEqual([30, 14, 7]);
    });

    it("每日摘要把提前筹备阶段计入 lead", () => {
        const scan = {
            reminders: [],
            counts: {overdue: 0, soon: 0, lead: 2},
            scannedAt: "2026-12-06T01:00:00.000Z",
            errors: [],
            stale: false,
            derived: [],
            byModule: {},
        } as any;
        const info = dailyDigest(scan, defaultSettings(), defaultRuntime(), new Date(2026, 11, 6, 9));
        expect(info.lead).toBe(2);
        expect(info.shouldNotify).toBe(true);
    });
});

describe("管家桥只读字段", () => {
    it("getReminders 透出 kind/lunar/memberId/leadStages", () => {
        const bridge = buildLvHomeBridge({
            settings: defaultSettings(),
            scan: {
                stale: false,
                reminders: [{
                    id: "r1", title: "妈妈", dueDate: "2026-12-08", daysLeft: 2, level: "soon",
                    moduleId: "members", kind: "anniversary", lunar: true, memberId: "m1", leadStages: [30, 14, 7, 1],
                }],
            } as any,
            showTab: () => undefined,
            openRemindersTab: () => undefined,
            addMemo: async () => undefined,
            onBridgeDisposed: () => undefined,
        });
        expect(bridge.getReminders()[0]).toMatchObject({
            kind: "anniversary",
            lunar: true,
            memberId: "m1",
            leadStages: [30, 14, 7, 1],
        });
    });
});
