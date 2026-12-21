/**
 * 重点到期卡片化通知引擎 (Priority Reminder Delivery)
 * 遵循小驴生态统一通知套件 Epoch 7 规范
 *
 * 专门针对三大生命线核心模块：
 * 1. certs（证件）：身份证、护照、驾照、签证等；
 * 2. insurance（保单）：车险、寿险、重疾、百万医疗等；
 * 3. medicine（药品）：急救药、慢性病处方药效期、疫苗等；
 * 扩展支持其他重要资产与合同关键逾期事项。
 */
import type { HomeSettings, Reminder, ReminderRuleSpec } from "@/types";
import type { ModuleSchema } from "@/core/schema-types";
import type { HubRuntime } from "./runtime";
import { inSilentHours } from "./notify";
import { lvNotify } from "@/libs/lv-notice-kit";
import { shouldNotifyAtStage, markStageNotified, stageBadgeLabel } from "@/core/reminder-stage";
import { privacySafeReminderTitle } from "@/core/health-privacy";

export const PRIORITY_CATEGORY = "priority-reminders";

export const CORE_PRIORITY_MODULES = new Set([
    "certs",
    "insurance",
    "medicine",
    "contracts",
    "vehicles",
]);

export interface PriorityReminderDeliveryOptions {
    reminders: Reminder[];
    settings: HomeSettings;
    runtime: HubRuntime;
    schemaCatalog?: Record<string, ModuleSchema>;
    t: (key: string) => string;
    onOpenReminders: () => void;
    onOpenModule?: (moduleId: string) => void;
}

export interface PriorityReminderDeliveryResult {
    delivered: boolean;
    cardId?: string;
    itemCount: number;
    stageTriggeredIds?: string[];
    priorityTriggeredIds?: string[];
    reason?: string;
}

/**
 * 无多段割点的核心优先项：按「到期日 + 级别 + 逾期态」生成稳定状态键。
 * 同一状态跨扫描心跳/重载复用同一键（不重复弹窗）；到期日调整或 soon→overdue 等状态变化会换键，允许再次提醒。
 */
export function priorityReminderStateKey(
    r: Pick<Reminder, "dueDate" | "daysLeft" | "level">,
): string {
    const isOverdue = r.level === "overdue" || r.daysLeft < 0;
    return `${r.dueDate}|${r.level}|${isOverdue ? "overdue" : "active"}`;
}

/** 查找提醒对应的 schema 分段规则（含 [60, 30, 7] 等 leadStages） */
export function findStageRuleForReminder(
    r: Pick<Reminder, "moduleId" | "ruleKey" | "leadStages">,
    schemaCatalog?: Record<string, ModuleSchema>,
): Pick<ReminderRuleSpec, "leadDays" | "leadStages"> | undefined {
    // 家庭纪念日/成员生日可使用逐条节奏，优先用提醒自身携带的 leadStages。
    if (r.leadStages?.length) {
        return {leadDays: Math.max(...r.leadStages), leadStages: r.leadStages};
    }
    const rules = schemaCatalog?.[r.moduleId]?.reminders ?? [];
    const hit = rules.find((rule) => rule.key === r.ruleKey);
    return hit?.leadStages?.length ? hit : undefined;
}

/**
 * 筛选属于重点生命线模块且处于紧迫态（逾期或 7 天内临期）的事项，
 * 以及命中 [60, 30, 7] 等分段提醒割点且本段尚未通知的事项。
 */
export function filterPriorityReminders(
    reminders: Reminder[],
    options?: { schemaCatalog?: Record<string, ModuleSchema>; runtime?: HubRuntime },
): Reminder[] {
    const notifiedStages = options?.runtime?.notifiedStages ?? {};
    const notifiedPriorityKeys = options?.runtime?.notifiedPriorityKeys ?? {};
    return (reminders || [])
        .filter((r) => {
            const isPriorityMod = CORE_PRIORITY_MODULES.has(r.moduleId);
            const isUrgent = r.level === "overdue" || (r.level === "soon" && r.daysLeft <= 7) || r.daysLeft <= 7;
            const stageRule = findStageRuleForReminder(r, options?.schemaCatalog);
            if (stageRule) {
                // 多段提醒（含核心优先模块的 [60, 30, 7] 分段项）统一按割点去重：每段只唤醒一次，
                // 不再因 isPriorityMod && isUrgent 绕过 notifiedStages。
                return shouldNotifyAtStage(r.daysLeft, stageRule, notifiedStages[r.id] ?? []);
            }
            if (isPriorityMod && isUrgent) {
                // 单段/无割点核心优先项：用持久化稳定状态键去重，状态变化才再次提醒。
                return notifiedPriorityKeys[r.id] !== priorityReminderStateKey(r);
            }
            return false;
        })
        .sort((a, b) => a.daysLeft - b.daysLeft);
}

/**
 * 格式化单条重点事项简要文本
 */
export function formatPriorityItemLine(
    r: Reminder,
    t: (k: string) => string,
    schemaCatalog?: Record<string, ModuleSchema>,
): string {
    const modLabel = t(`module.${r.moduleId}`) !== `module.${r.moduleId}` ? t(`module.${r.moduleId}`) : r.moduleId;
    let dueStatus: string;
    if (r.daysLeft < 0) {
        dueStatus = `已逾期 ${Math.abs(r.daysLeft)} 天`;
    } else if (r.daysLeft === 0) {
        dueStatus = "今日到期";
    } else {
        dueStatus = `还剩 ${r.daysLeft} 天到期`;
    }
    const stageRule = findStageRuleForReminder(r, schemaCatalog);
    const stageTxt = stageRule ? stageBadgeLabel(r.daysLeft, stageRule, t) : "";
    return `·【${modLabel}】${privacySafeReminderTitle(r, t)}（${dueStatus}${stageTxt ? ` · ${stageTxt}` : ""}）`;
}

/**
 * 派发重点到期交互卡片
 * 支持【去处理】快捷按钮、【稍后提醒】及【今日跳过】
 */
export function deliverPriorityReminderCard(
    options: PriorityReminderDeliveryOptions,
    now: Date = new Date(),
): PriorityReminderDeliveryResult {
    const { reminders, settings, runtime, schemaCatalog, t, onOpenReminders } = options;

    // 1. 今日免打扰、多天免打扰与稍后提醒窗口比对
    if (lvNotify.isMutedToday(PRIORITY_CATEGORY) || lvNotify.isCategoryMuted?.(PRIORITY_CATEGORY) || lvNotify.isCategorySnoozed?.(PRIORITY_CATEGORY)) {
        return { delivered: false, itemCount: 0, reason: "muted_today" };
    }

    // 2. 静默时段防护
    if (inSilentHours(settings, runtime, now)) {
        return { delivered: false, itemCount: 0, reason: "in_silent_hours" };
    }

    // 3. 筛选重点紧迫事项（含 [60, 30, 7] 分段割点首次触达事项）
    const priorityItems = filterPriorityReminders(reminders, { schemaCatalog, runtime });
    if (priorityItems.length === 0) {
        return { delivered: false, itemCount: 0, reason: "no_priority_items" };
    }

    const hasOverdue = priorityItems.some((r) => r.daysLeft < 0 || r.level === "overdue");
    const topItems = priorityItems.slice(0, 3);
    const itemLines = topItems.map((r) => formatPriorityItemLine(r, t, schemaCatalog));

    if (priorityItems.length > 3) {
        itemLines.push(`… 等共 ${priorityItems.length} 项需关注`);
    }

    const hasLifeDays = priorityItems.some((r) => r.moduleId === "members"
        && (r.ruleKey === "birthday" || r.ruleKey === "family_anniversary"));
    const title = hasOverdue
        ? "重点事项逾期警报"
        : hasLifeDays
            ? t("hub.anniversaryPriorityTitle") !== "hub.anniversaryPriorityTitle"
                ? t("hub.anniversaryPriorityTitle")
                : "重要日子筹备提醒"
            : "重要证照与保单药品到期提醒";
    const message = `发现 ${priorityItems.length} 项重要事项需处理：\n${itemLines.join("\n")}`;

    const cardId = lvNotify.card({
        source: "小驴管家",
        category: PRIORITY_CATEGORY,
        title,
        message,
        level: hasOverdue ? "error" : "warn",
        duration: hasOverdue ? 0 : 12000,
        allowMute: true,
        actions: [
            {
                label: "去处理",
                primary: true,
                onClick: () => {
                    onOpenReminders();
                },
            },
        ],
    } as Parameters<typeof lvNotify.card>[0] & { allowMute?: boolean });

    // 记录已触达的多段割点（保证 [60, 30, 7] 每段各唤醒一次）；无割点核心项记录稳定状态键
    const stageTriggeredIds: string[] = [];
    const priorityTriggeredIds: string[] = [];
    for (const r of priorityItems) {
        const stageRule = findStageRuleForReminder(r, schemaCatalog);
        if (stageRule) {
            const prev = runtime.notifiedStages?.[r.id] ?? [];
            const next = markStageNotified(prev, stageRule, r.daysLeft);
            if (next !== prev) {
                runtime.notifiedStages = { ...(runtime.notifiedStages ?? {}), [r.id]: next };
                stageTriggeredIds.push(r.id);
            }
            continue;
        }
        const key = priorityReminderStateKey(r);
        if (runtime.notifiedPriorityKeys?.[r.id] !== key) {
            runtime.notifiedPriorityKeys = { ...(runtime.notifiedPriorityKeys ?? {}), [r.id]: key };
            priorityTriggeredIds.push(r.id);
        }
    }

    return {
        delivered: true,
        cardId,
        itemCount: priorityItems.length,
        ...(stageTriggeredIds.length ? { stageTriggeredIds } : {}),
        ...(priorityTriggeredIds.length ? { priorityTriggeredIds } : {}),
    };
}
