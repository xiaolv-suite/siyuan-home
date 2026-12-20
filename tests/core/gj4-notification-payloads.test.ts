/**
 * GJ4 推送/通知 payload 面回归（先红后绿）：
 * 提醒标题不仅在屏上卡片脱敏，所有外发/复制/AI/桥接/自动化 payload 也走 privacySafeReminderTitle；
 * 健康/育儿 maskTitleInNotifications 时固定文案，非健康原样不误伤。
 */
import { describe, it, expect, vi, afterEach } from "vitest";
import type { Reminder } from "@/types";

const diaryRecordMock = vi.hoisted(() => vi.fn(async (_plugin: unknown, _input: unknown) => ({})));
vi.mock("@/core/diary-envelope", () => ({
    recordHighFrequencyDiaryEvent: diaryRecordMock,
}));
import { copyReminderAsTaskBlock, formatFamilyNotice, formatReminderBlockRef, formatReminderTaskBlock } from "@/core/reminders-view-model";
import { formatDailyHomeBoardMarkdown } from "@/core/reminder-digest";
import { requestAiDecomposition } from "@/core/micro-decomposition";
import { auditLifeHealthWithAi } from "@/core/ai-nlp";
import { buildLvHomeBridge, type BridgeHost } from "@/bridge/external-bridge";
import { defaultSettings } from "@/core/settings";
import { complete, renew } from "@/core/hub/actions";
import { defaultRuntime, listHandled } from "@/core/hub/runtime";
import { setTransport } from "@/core/siyuan";
import { RemindersController } from "@/core/hub/reminders-controller";
import { buildExpiryReminderWidgetPayload } from "@/core/ecosystem-integration";
import { buildExpiringItemAutomationPayload } from "@/core/hub/scanner-orchestrator";
import { lvActivity, lvAi } from "@/libs/notice";
import * as ecosystemBridgeKit from "@/libs/ecosystem-bridge-kit";

const t = (k: string) => {
    const dict: Record<string, string> = {
        "module.health": "病历与健康",
        "module.parenting": "育儿",
        "module.certs": "证件管理",
        "module.insurance": "保单",
        "module.shopping": "采购",
        "privacy.healthTitleMasked": "健康提醒（明细已隐藏）",
        "privacy.parentingTitleMasked": "育儿记录提醒（明细已隐藏）",
        "hub.familyNoticeCopied": "已复制",
        "hub.taskBlockCopied": "已复制",
    };
    return dict[k] ?? k;
};

const healthReminder: Reminder = {
    id: "health::row-1::followup",
    moduleId: "health",
    ruleKey: "followup",
    rowId: "row-1",
    title: "复查：CT示右肺下叶结节 8mm",
    dueDate: "2026-12-20",
    daysLeft: 3,
    level: "soon",
};
const parentingReminder: Reminder = {
    id: "parenting::row-2::vaccine",
    moduleId: "parenting",
    ruleKey: "vaccine",
    rowId: "row-2",
    title: "疫苗：麻腮风第2剂（儿童医院）",
    dueDate: "2026-12-22",
    daysLeft: 5,
    level: "soon",
};
const certsReminder: Reminder = {
    id: "certs::row-3::expiry",
    moduleId: "certs",
    ruleKey: "expiry",
    rowId: "row-3",
    title: "护照到期换发",
    dueDate: "2026-12-25",
    daysLeft: 8,
    level: "soon",
};

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    setTransport(null);
});

describe("GJ4 通知/推送 payload 面脱敏（健康/育儿固定文案，非健康不误伤）", () => {
    it("复制为任务块 copyReminderAsTaskBlock：剪贴板 payload 不带原始健康/育儿标题", async () => {
        const copied: string[] = [];
        vi.stubGlobal("navigator", { clipboard: { writeText: vi.fn(async (text: string) => { copied.push(text); }) } });
        const notify = vi.fn();

        await copyReminderAsTaskBlock(healthReminder, t, notify);
        await copyReminderAsTaskBlock(parentingReminder, t, notify);
        await copyReminderAsTaskBlock(certsReminder, t, notify);

        expect(copied).toHaveLength(3);
        expect(copied[0]).not.toContain("右肺下叶结节");
        expect(copied[0]).toContain("健康提醒（明细已隐藏）");
        expect(copied[1]).not.toContain("麻腮风");
        expect(copied[1]).toContain("育儿记录提醒（明细已隐藏）");
        // 非健康模块不误伤
        expect(copied[2]).toContain("护照到期换发");
    });

    it("每日生活看板 Markdown（批量复制/日记看板 payload）：健康标题固定文案", () => {
        const md = formatDailyHomeBoardMarkdown(
            [
                { ...healthReminder, location: "" },
                { ...parentingReminder, location: "" },
                { ...certsReminder, location: "" },
            ] as any,
            { date: "2026-12-15", label: (id) => t(`module.${id}`), t } as any,
        );
        expect(md).not.toContain("右肺下叶结节");
        expect(md).not.toContain("麻腮风");
        expect(md).toContain("健康提醒（明细已隐藏）");
        expect(md).toContain("育儿记录提醒（明细已隐藏）");
        expect(md).toContain("护照到期换发");
    });

    it("AI 微拆解 requestAiDecomposition：发往模型的 user prompt 不带原始健康标题", async () => {
        const chatImpl = vi.fn().mockResolvedValue({ content: '["步骤一","步骤二","步骤三"]' });
        await requestAiDecomposition({
            reminder: healthReminder,
            getConfigImpl: () => ({ apiKey: "sk-mock" }),
            chatImpl,
        });
        const messages = chatImpl.mock.calls[0][0].messages as Array<{ role: string; content: string }>;
        const userPrompt = messages.find((m) => m.role === "user")?.content ?? "";
        expect(userPrompt).not.toContain("右肺下叶结节");
        expect(userPrompt).toContain("健康提醒（明细已隐藏）");
    });

    it("AI 生活效期体检（离线回退与 AI 提示词）：健康标题不写进提示词/报告", async () => {
        const plugin: any = {
            scan: {
                reminders: [
                    { ...healthReminder },
                    { ...parentingReminder },
                    { ...certsReminder, daysLeft: 2 },
                ],
            },
            i18nText: t,
        };
        const offline = await auditLifeHealthWithAi(plugin);
        expect(offline.isAiGenerated).toBe(false);
        expect(offline.reportText).not.toContain("右肺下叶结节");
        expect(offline.reportText).not.toContain("麻腮风");
        expect(offline.reportText).toContain("健康提醒（明细已隐藏）");
        expect(offline.reportText).toContain("护照到期换发");
    });

    it("外部服务桥 getReminders：健康/育儿标题脱敏、非健康保留", () => {
        const host: BridgeHost = {
            settings: defaultSettings(),
            scan: {
                reminders: [healthReminder as any, parentingReminder as any, certsReminder as any],
                stale: false,
            } as any,
            showTab: () => undefined,
            openRemindersTab: () => undefined,
            openModuleTab: () => undefined,
            addMemo: async () => undefined,
            onBridgeDisposed: () => undefined,
        };
        const api = buildLvHomeBridge(host);
        const rems = api.getReminders();
        const byId = new Map(rems.map((r: any) => [r.id, r]));
        expect(byId.get(healthReminder.id)?.title).toBe("健康提醒（明细已隐藏）");
        expect(byId.get(parentingReminder.id)?.title).toBe("育儿记录提醒（明细已隐藏）");
        expect(byId.get(certsReminder.id)?.title).toBe("护照到期换发");
    });

    it("家庭群通知固定文案对照（既有行为）", () => {
        expect(formatFamilyNotice(healthReminder, { moduleName: "病历与健康", t })).toContain("健康提醒（明细已隐藏）");
        expect(formatFamilyNotice(certsReminder, { moduleName: "证件管理", t })).toContain("护照到期换发");
    });

    it("任务块/双链引用辅助函数：健康/育儿脱敏，非健康保留", () => {
        const healthTask = formatReminderTaskBlock(healthReminder, t);
        const healthRef = formatReminderBlockRef(healthReminder, t);
        expect(healthTask).not.toContain("右肺下叶结节");
        expect(healthTask).toContain("健康提醒（明细已隐藏）");
        expect(healthRef).toContain("健康提醒（明细已隐藏）");
        expect(healthRef).not.toContain("右肺下叶结节");
        const certsRef = formatReminderBlockRef(certsReminder, t);
        const certsTask = formatReminderTaskBlock(certsReminder, t);
        expect(certsRef).toContain("护照到期换发");
        expect(certsTask).toContain("护照到期换发");
    });

    it("AI 体检在线路径：发往 lvAi.chat 的提示词同样不含原始健康标题", async () => {
        const spy = vi.spyOn(lvAi, "chat").mockResolvedValueOnce({ content: "AI 报告" } as any);
        const plugin: any = {
            scan: { reminders: [healthReminder, certsReminder] },
            i18nText: t,
        };
        const audit = await auditLifeHealthWithAi(plugin);
        expect(audit.isAiGenerated).toBe(true);
        const messages = spy.mock.calls[0][0].messages as Array<{ role: string; content: string }>;
        const user = messages.find((m) => m.role === "user")?.content ?? "";
        expect(user).not.toContain("右肺下叶结节");
        expect(user).toContain("健康提醒（明细已隐藏）");
        expect(user).toContain("护照到期换发");
    });

    it("完成动作与已处理列表：活动广播/打卡联动/留痕标题不泄露健康原文", async () => {
        const store: Record<string, string> = {};
        const plugin: any = {
            runtime: defaultRuntime(),
            i18nText: t,
            settings: { members: [], checkinBindings: [{ itemId: "habit-1", memberId: "m-1" }] },
            loadData: async (n: string) => (store[n] ? JSON.parse(store[n]) : null),
            saveData: async (n: string, v: unknown) => { store[n] = JSON.stringify(v); },
            notifyHubChanged: vi.fn(async () => undefined),
        };
        const activitySpy = vi.spyOn(lvActivity, "record").mockImplementation(() => undefined as any);
        const checkinSpy = vi.spyOn(ecosystemBridgeKit, "logCheckinEventOutcome").mockResolvedValue({ state: "applied", data: true } as any);

        const reminder = { ...healthReminder, id: "row-1::health.followup", memberId: "m-1" };
        await complete(plugin, reminder);
        const handled = plugin.runtime.handled[reminder.id];
        expect(handled.title).toBe("健康提醒（明细已隐藏）");
        const entries = listHandled(plugin.runtime, [reminder]);
        expect(entries[0].title).toBe("健康提醒（明细已隐藏）");

        const controller = new RemindersController(plugin);
        await controller.complete(reminder);
        expect(activitySpy).toHaveBeenCalled();
        const activityTitle = String(activitySpy.mock.calls.at(-1)?.[0]?.title ?? "");
        expect(activityTitle).not.toContain("右肺下叶结节");
        expect(activityTitle).toContain("健康提醒（明细已隐藏）");
        expect(checkinSpy).toHaveBeenCalled();
        const checkinNote = String((checkinSpy.mock.calls.at(-1)?.[0] as any)?.note ?? "");
        expect(checkinNote).not.toContain("右肺下叶结节");
        expect(checkinNote).toContain("健康提醒（明细已隐藏）");
    });

    it("续期写回日记事件 text payload：健康提醒不把原始标题写进日记流水", async () => {
        const store: Record<string, string> = {};
        const plugin: any = {
            i18nText: t,
            loadData: async (n: string) => (store[n] ? JSON.parse(store[n]) : null),
            saveData: async (n: string, v: unknown) => { store[n] = JSON.stringify(v); },
        };
        setTransport(async () => ({ code: 0, msg: "", data: null } as any));
        diaryRecordMock.mockClear();
        const r: Reminder = { ...healthReminder, id: "row-1::health.followup", rowId: "row-1" };
        await renew(plugin, r, "2027-01-01", { avId: "av-health", columns: { followup_date: "k-followup" } }, "followup_date");
        expect(diaryRecordMock).toHaveBeenCalled();
        const payload = diaryRecordMock.mock.calls.at(-1)?.[1] as any;
        expect(payload.text).not.toContain("右肺下叶结节");
        expect(payload.text).toContain("健康提醒（明细已隐藏）");
    });

    it("雷切到期小组件与 expiring-item 自动化事件 payload：健康/育儿固定文案，非健康原样", () => {
        const widget = buildExpiryReminderWidgetPayload([healthReminder, parentingReminder, { ...certsReminder, daysLeft: 6 }], t);
        const labels = widget.items.map((item) => item.label);
        expect(labels).toContain("健康提醒（明细已隐藏）");
        expect(labels).toContain("育儿记录提醒（明细已隐藏）");
        expect(labels).toContain("护照到期换发");
        expect(labels.join("|")).not.toContain("右肺下叶结节");
        expect(labels.join("|")).not.toContain("麻腮风");

        const healthPayload = buildExpiringItemAutomationPayload(healthReminder, t);
        const certsPayload = buildExpiringItemAutomationPayload(certsReminder, t);
        expect(healthPayload.title).toBe("健康提醒（明细已隐藏）");
        expect(healthPayload.title).not.toContain("右肺下叶结节");
        expect(certsPayload.title).toBe("护照到期换发");
    });
});
