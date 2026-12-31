/**
 * 提醒中枢运行态持久化与序列化中枢（runtime-store）：
 * 负责 HubRuntime 数据规范化、业务语义指纹计算、基于 WeakMap 的实例写锁与去重持久化。
 */
import { formatUserKernelError } from "@/core/siyuan-transport";
import type { Plugin } from "siyuan";
import type { Reminder } from "@/types";
import type { HubRuntime, AdhocMemo, ReminderNamedView } from "./runtime-types";
import { planMemoDedupeCollapse, applyMemoDedupeCollapse } from "./dedupe";
import { writeMemoDedupeBackup } from "./memo-dedupe-backup";
import { lvWithSyncRetry } from "@/libs/lv-notice-kit";
import { scheduleHomeVaultBackup } from "../vault-trigger";
import { beginPluginSelfWrite, endPluginSelfWrite } from "../self-write-guard";
import { getSyncSafePersist } from "../sync-safe-save";

export const RUNTIME_NAME = "hub-runtime.json";

export function defaultRuntime(): HubRuntime {
    return {
        schemaVersion: 1,
        snoozed: {},
        snoozeCounts: {},
        muted: {},
        handledYear: {},
        handledUntil: {},
        handled: {},
        renewHistory: {},
        memos: [],
        namedViews: [],
        planDates: {},
    };
}

export function isPlainObject(value: unknown): value is Record<string, any> {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
}

export function stringRecord(value: unknown): Record<string, string> {
    if (!isPlainObject(value)) return {};
    return Object.fromEntries(Object.entries(value).filter((entry): entry is [string, string] => typeof entry[1] === "string"));
}

export function booleanRecord(value: unknown): Record<string, boolean> {
    if (!isPlainObject(value)) return {};
    return Object.fromEntries(Object.entries(value).filter((entry): entry is [string, boolean] => typeof entry[1] === "boolean"));
}

function nonEmptyStringRecord(value: unknown): Record<string, string> | undefined {
    if (!isPlainObject(value)) return undefined;
    const clean = Object.fromEntries(
        Object.entries(value)
            .filter(([, entry]) => typeof entry === "string" && entry.length > 0)
            .map(([key, entry]) => [key, entry as string]),
    );
    return Object.keys(clean).length > 0 ? clean : undefined;
}

export function numberRecord(value: unknown): Record<string, number> {
    if (!isPlainObject(value)) return {};
    return Object.fromEntries(Object.entries(value).filter((entry): entry is [string, number] => typeof entry[1] === "number" && Number.isFinite(entry[1])));
}

export function normalizeReminder(value: unknown): Reminder | undefined {
    if (!isPlainObject(value)) return undefined;
    if ([value.id, value.moduleId, value.ruleKey, value.rowId, value.title, value.dueDate].some((field) => typeof field !== "string")) return undefined;
    if (typeof value.daysLeft !== "number" || !Number.isFinite(value.daysLeft)) return undefined;
    if (!["overdue", "soon", "lead", "later"].includes(value.level)) return undefined;
    const reminder: Reminder = {
        id: value.id,
        moduleId: value.moduleId,
        ruleKey: value.ruleKey,
        rowId: value.rowId,
        title: value.title,
        dueDate: value.dueDate,
        daysLeft: value.daysLeft,
        level: value.level,
    };
    if (typeof value.memberId === "string") reminder.memberId = value.memberId;
    if (["oneoff", "recurring", "anniversary", "after"].includes(value.kind)) reminder.kind = value.kind;
    if (typeof value.cycle === "string" && value.cycle) reminder.cycle = value.cycle;
    if (typeof value.lunar === "boolean") reminder.lunar = value.lunar;
    if (typeof value.autoRenew === "boolean") reminder.autoRenew = value.autoRenew;
    if (Array.isArray(value.leadStages)) {
        // 多段提醒提前量（如 [60, 30, 7]）：必须随缓存持久化，否则重载后丢段且
        // 与扫描快照指纹不一致，触发每次后台扫描都整文件重写 hub-runtime.json。
        const stages = value.leadStages.filter((n): n is number => typeof n === "number" && Number.isFinite(n) && n > 0);
        if (stages.length > 0) reminder.leadStages = stages;
    }
    if (value.recurrenceAnchor === "due" || value.recurrenceAnchor === "completion") reminder.recurrenceAnchor = value.recurrenceAnchor;
    if (typeof value.snoozeCount === "number" && Number.isFinite(value.snoozeCount)) {
        reminder.snoozeCount = value.snoozeCount;
        reminder.postponeCount = value.snoozeCount;
    } else if (typeof value.postponeCount === "number" && Number.isFinite(value.postponeCount)) {
        reminder.postponeCount = value.postponeCount;
        reminder.snoozeCount = value.postponeCount;
    }
    if (typeof value.decomposed === "boolean") reminder.decomposed = value.decomposed;
    if (value.priority === "high" || value.priority === "medium" || value.priority === "low") reminder.priority = value.priority;
    if (typeof value.tag === "string") reminder.tag = value.tag;
    return reminder;
}

export function normalizeReminders(value: unknown): Reminder[] {
    return Array.isArray(value) ? value.map(normalizeReminder).filter((r): r is Reminder => !!r) : [];
}

export function normalizeMemo(value: unknown): AdhocMemo | undefined {
    if (!isPlainObject(value) || typeof value.id !== "string" || typeof value.title !== "string" || typeof value.dueDate !== "string" || typeof value.createdAt !== "string") return undefined;
    return {
        id: value.id,
        title: value.title,
        dueDate: value.dueDate,
        createdAt: value.createdAt,
        ...(typeof value.doneAt === "string" ? { doneAt: value.doneAt } : {}),
        ...(value.priority === "high" || value.priority === "medium" || value.priority === "low" ? { priority: value.priority } : {}),
        ...(typeof value.category === "string" ? { category: value.category } : {}),
        ...(value.recurrenceAnchor === "due" || value.recurrenceAnchor === "completion" ? { recurrenceAnchor: value.recurrenceAnchor } : {}),
        ...(typeof value.cycle === "string" ? { cycle: value.cycle } : {}),
        ...(typeof value.snoozeCount === "number" && Number.isFinite(value.snoozeCount) ? { snoozeCount: value.snoozeCount, postponeCount: value.snoozeCount } : {}),
        ...(typeof (value as any).postponeCount === "number" && Number.isFinite((value as any).postponeCount) ? { postponeCount: (value as any).postponeCount, snoozeCount: (value as any).postponeCount } : {}),
        ...((value as any).decomposed ? { decomposed: true } : {}),
    };
}

export function normalizeNamedView(value: unknown): ReminderNamedView | undefined {
    if (!isPlainObject(value) || typeof value.id !== "string" || !value.id.trim() || typeof value.name !== "string" || !value.name.trim()) return undefined;
    return {
        id: value.id.trim(),
        name: value.name.trim(),
        ...(typeof value.filter === "string" ? { filter: value.filter } : {}),
        ...(typeof value.memberId === "string" ? { memberId: value.memberId } : {}),
        ...(typeof value.moduleId === "string" ? { moduleId: value.moduleId } : {}),
        ...(typeof value.dueWithin === "string" ? { dueWithin: value.dueWithin } : {}),
    };
}

export function normalizeCache(value: unknown): HubRuntime["cache"] {
    if (!isPlainObject(value)) return undefined;
    const reminders = normalizeReminders(value.reminders);
    const derived = normalizeReminders(value.derived ?? value.reminders);
    const counts = isPlainObject(value.counts) && ["overdue", "soon", "lead"].every((key) => typeof value.counts[key] === "number" && Number.isFinite(value.counts[key]) && value.counts[key] >= 0)
        ? { overdue: value.counts.overdue, soon: value.counts.soon, lead: value.counts.lead }
        : { overdue: reminders.filter((r) => r.level === "overdue").length, soon: reminders.filter((r) => r.level === "soon").length, lead: reminders.filter((r) => r.level === "lead").length };
    const errors = Array.isArray(value.errors)
        ? value.errors.filter((e) => isPlainObject(e) && typeof e.moduleId === "string" && typeof e.message === "string").map((e) => ({ moduleId: e.moduleId as string, message: e.message as string }))
        : [];
    const byModule: NonNullable<HubRuntime["cache"]>["byModule"] = {};
    if (isPlainObject(value.byModule)) {
        for (const [id, raw] of Object.entries(value.byModule)) {
            if (isPlainObject(raw) && typeof raw.at === "string" && Array.isArray(raw.reminders)) {
                // 264 波：行数口径随快照归一（缺/坏值回退 undefined=无口径，界面回退旧呈现）
                const rowCount = typeof raw.rowCount === "number" && Number.isFinite(raw.rowCount) && raw.rowCount >= 0
                    ? raw.rowCount
                    : undefined;
                byModule[id] = {
                    reminders: normalizeReminders(raw.reminders),
                    at: raw.at,
                    ...(rowCount !== undefined ? { rowCount } : {}),
                    ...(isPlainObject(raw.memberCounts) && Object.keys(numberRecord(raw.memberCounts)).length > 0
                        ? { memberCounts: numberRecord(raw.memberCounts) }
                        : {}),
                };
            }
        }
    }
    return { reminders, counts, errors, derived, byModule };
}

export function normalizeRenewHistory(value: unknown): HubRuntime["renewHistory"] {
    if (!isPlainObject(value)) return {};
    return Object.fromEntries(Object.entries(value).map(([id, entries]) => [id, Array.isArray(entries)
        ? entries.filter((e) => isPlainObject(e) && typeof e.from === "string" && typeof e.to === "string" && typeof e.at === "string").map((e) => ({ from: e.from as string, to: e.to as string, at: e.at as string }))
        : []]));
}

export function normalizeHandled(value: unknown): HubRuntime["handled"] {
    if (!isPlainObject(value)) return {};
    return Object.fromEntries(Object.entries(value).filter((entry) => {
        const record = entry[1];
        return isPlainObject(record) && [record.title, record.moduleId, record.ruleKey, record.dueDate, record.at].every((field) => typeof field === "string");
    }).map(([id, record]) => [id, {
        title: record.title,
        moduleId: record.moduleId,
        ruleKey: record.ruleKey,
        dueDate: record.dueDate,
        at: record.at,
    }]));
}

export function normalizeNestedCounts(value: unknown): Record<string, Record<string, number>> {
    if (!isPlainObject(value)) return {};
    return Object.fromEntries(Object.entries(value).filter((entry) => isPlainObject(entry[1])).map(([date, counts]) => [date, numberRecord(counts)]));
}

export function normalizeTrash(value: unknown): HubRuntime["trash"] {
    if (!Array.isArray(value)) return undefined;
    return value
        .filter((item) => isPlainObject(item) && typeof item.id === "string" && typeof item.moduleId === "string" && typeof item.title === "string" && typeof item.deletedAt === "string")
        .map((item) => ({
            id: item.id as string,
            moduleId: item.moduleId as string,
            title: item.title as string,
            deletedAt: item.deletedAt as string,
            rowSnapshot: isPlainObject(item.rowSnapshot) ? item.rowSnapshot : {},
            ...(isPlainObject(item.colKeyMap) ? { colKeyMap: stringRecord(item.colKeyMap) } : {}),
            ...(isPlainObject(item.rowLogBackup) ? { rowLogBackup: item.rowLogBackup } : {}),
            ...(typeof item.avId === "string" && item.avId ? { avId: item.avId } : {}),
            ...(Array.isArray(item.memberIds)
                ? { memberIds: item.memberIds.filter((id: unknown): id is string => typeof id === "string" && !!id.trim()) }
                : {}),
            ...(typeof item.wasBoundDoc === "boolean" ? { wasBoundDoc: item.wasBoundDoc } : {}),
            ...(isPlainObject(item.pendingRestore) && typeof item.pendingRestore.opNonce === "string" && typeof item.pendingRestore.desiredItemID === "string"
                ? {
                    pendingRestore: {
                        opNonce: String(item.pendingRestore.opNonce),
                        desiredItemID: String(item.pendingRestore.desiredItemID),
                        ...(typeof item.pendingRestore.itemID === "string" && item.pendingRestore.itemID ? { itemID: item.pendingRestore.itemID } : {}),
                        ...(typeof item.pendingRestore.docId === "string" && item.pendingRestore.docId ? { docId: item.pendingRestore.docId } : {}),
                    },
                }
                : {}),
            ...(isPlainObject(item.entityDocBackup) && typeof item.entityDocBackup.docId === "string"
                ? {
                    entityDocBackup: {
                        docId: String(item.entityDocBackup.docId),
                        notebook: String(item.entityDocBackup.notebook ?? ""),
                        hpath: String(item.entityDocBackup.hpath ?? ""),
                        title: String(item.entityDocBackup.title ?? ""),
                        kramdown: String(item.entityDocBackup.kramdown ?? ""),
                        ...(isPlainObject(item.entityDocBackup.attrs) ? { attrs: stringRecord(item.entityDocBackup.attrs) } : {}),
                        isManagedEntityDoc: Boolean(item.entityDocBackup.isManagedEntityDoc),
                    },
                }
                : {}),
        }));
}

/** 旧缓存迁移（33.3）：缺字段补默认值；byModule/derived 为 H02/H04 新增。坏文件容错同 settings（15 组） */
export async function loadRuntime(plugin: Plugin): Promise<HubRuntime> {
    const { data } = await import("../settings").then((m) => m.loadDataSafe(plugin, RUNTIME_NAME));
    if (!isPlainObject(data)) {
        // SiYuan 的 saveData 采用临时文件 + rename；同步读取可能刚好落在“删旧文件→重命名”
        // 的瞬时缺失窗口。此时若内存已有 runtime，必须保留它，绝不能当成“用户清空”回落
        // defaultRuntime，否则下一次 onDataChanged 会把临时缺失误判为语义变化并强制重扫。
        const current = (plugin as unknown as { runtime?: HubRuntime }).runtime;
        if (data === null && isPlainObject(current)) return cloneRuntime(current);
        return defaultRuntime();
    }
    const base = defaultRuntime();
    const optionalString = (key: string): string | undefined => typeof data[key] === "string" ? data[key] : undefined;
    const merged: HubRuntime = {
        ...base,
        ...data,
        schemaVersion: 1,
        scannedAt: optionalString("scannedAt"),
        filterMemberId: optionalString("filterMemberId"),
        hubFilter: optionalString("hubFilter"),
        hubMemberId: optionalString("hubMemberId"),
        hubModuleId: optionalString("hubModuleId"),
        hubDueWithin: optionalString("hubDueWithin"),
        // 263 波：视图偏好（枚举归一，坏值回退 undefined=默认视图）
        hubViewMode: data.hubViewMode === "calendar" || data.hubViewMode === "list" ? data.hubViewMode : undefined,
        hubCalMode: data.hubCalMode === "month" || data.hubCalMode === "week" ? data.hubCalMode : undefined,
        // 267 波：快速记录上次模块（坏值回退 undefined=首个启用模块）
        hubQuickModule: optionalString("hubQuickModule"),
        firstRunWelcomed: typeof data.firstRunWelcomed === "boolean" ? data.firstRunWelcomed : undefined,
        ledgerSortKey: optionalString("ledgerSortKey"),
        ledgerSortAsc: typeof data.ledgerSortAsc === "boolean" ? data.ledgerSortAsc : undefined,
        cache: normalizeCache(data.cache),
        snoozed: stringRecord(data.snoozed),
        snoozeCounts: numberRecord(data.snoozeCounts),
        decomposedReminders: isPlainObject(data.decomposedReminders)
            ? Object.fromEntries(
                Object.entries(data.decomposedReminders).filter(([, v]) => isPlainObject(v) && typeof (v as any).at === "string")
            )
            : undefined,
        planDates: stringRecord(data.planDates),
        muted: booleanRecord(data.muted),
        handledYear: numberRecord(data.handledYear),
        handledUntil: stringRecord(data.handledUntil),
        handled: normalizeHandled(data.handled),
        renewHistory: normalizeRenewHistory(data.renewHistory),
        memos: Array.isArray(data.memos) ? data.memos.map(normalizeMemo).filter((m): m is AdhocMemo => !!m) : [],
        pinnedMemoIds: Array.isArray(data.pinnedMemoIds) ? data.pinnedMemoIds.filter((id: unknown): id is string => typeof id === "string") : undefined,
        pinnedReminderIds: Array.isArray(data.pinnedReminderIds) ? data.pinnedReminderIds.filter((id: unknown): id is string => typeof id === "string") : undefined,
        digestHistory:
            data.digestHistory && typeof data.digestHistory === "object" && typeof data.digestHistory.overdue === "number" && typeof data.digestHistory.at === "string"
                ? { overdue: data.digestHistory.overdue, at: data.digestHistory.at }
                : undefined,
        namedViews: Array.isArray(data.namedViews) ? data.namedViews.map(normalizeNamedView).filter((v): v is ReminderNamedView => !!v) : [],
        activeNamedViewId: optionalString("activeNamedViewId"),
        lastNotifiedDate: optionalString("lastNotifiedDate"),
        lastOverdueAlertDate: optionalString("lastOverdueAlertDate"),
        expiringAlertDates: stringRecord(data.expiringAlertDates),
        lastWeeklyDigest: optionalString("lastWeeklyDigest"),
        todaySilent: optionalString("todaySilent"),
        favorSyncs: isPlainObject(data.favorSyncs) ? Object.fromEntries(Object.entries(data.favorSyncs).filter((entry) => isPlainObject(entry[1]) && typeof entry[1].docId === "string" && typeof entry[1].at === "string").map(([id, sync]) => [id, { docId: sync.docId, at: sync.at }])) : undefined,
        monthlyCompletions: numberRecord(data.monthlyCompletions),
        monthlyDueTotals: numberRecord(data.monthlyDueTotals),
        moduleHistory: normalizeNestedCounts(data.moduleHistory),
        guestModeActive: typeof data.guestModeActive === "boolean" ? data.guestModeActive : undefined,
        notifiedStages: isPlainObject(data.notifiedStages)
            ? Object.fromEntries(
                Object.entries(data.notifiedStages)
                    .filter(([, arr]) => Array.isArray(arr))
                    .map(([k, arr]) => [k, (arr as unknown[]).filter((n): n is number => typeof n === "number" && Number.isFinite(n) && n > 0)])
                    .filter(([, arr]) => (arr as number[]).length > 0),
            )
            : undefined,
        notifiedPriorityKeys: nonEmptyStringRecord(data.notifiedPriorityKeys),
        nonExpenseRowIds: Array.isArray(data.nonExpenseRowIds)
            ? [...new Set(data.nonExpenseRowIds.filter((id: unknown): id is string => typeof id === "string" && !!id.trim()))]
            : undefined,
        trash: normalizeTrash(data.trash),
    };
    if (isPlainObject(data.lastExamStats)
        && [data.lastExamStats.streak, data.lastExamStats.accuracy, data.lastExamStats.attempts, data.lastExamStats.generatedAt].every((n) => typeof n === "number" && Number.isFinite(n))) {
        merged.lastExamStats = {
            streak: data.lastExamStats.streak,
            accuracy: data.lastExamStats.accuracy,
            attempts: data.lastExamStats.attempts,
            generatedAt: data.lastExamStats.generatedAt,
        };
    } else merged.lastExamStats = undefined;
    if (isPlainObject(data.lastCheckinSummary)
        && typeof data.lastCheckinSummary.windowDays === "number" && Number.isFinite(data.lastCheckinSummary.windowDays)
        && typeof data.lastCheckinSummary.pulledAt === "number" && Number.isFinite(data.lastCheckinSummary.pulledAt)) {
        const items = Array.isArray(data.lastCheckinSummary.items) ? data.lastCheckinSummary.items.filter((item) => isPlainObject(item)
            && typeof item.itemId === "string" && typeof item.name === "string" && typeof item.score === "number" && Number.isFinite(item.score))
            .map((item) => ({ itemId: item.itemId as string, name: item.name as string, score: item.score as number })) : [];
        merged.lastCheckinSummary = { items, windowDays: data.lastCheckinSummary.windowDays, pulledAt: data.lastCheckinSummary.pulledAt };
    } else merged.lastCheckinSummary = undefined;
    // topic#101：从合并快照恢复回来的备忘 id（它们本来就与保留项同键，必须免于再次自动合并）。
    // 只保留仍在 memos 里的 id：备忘真的被删/完成后，豁免记录随之作废，不留垃圾键。
    const exemptIds = (Array.isArray(data.memoDedupeExemptIds) ? data.memoDedupeExemptIds : [])
        .filter((id: unknown): id is string => typeof id === "string" && !!id.trim());
    const memoIds = new Set(merged.memos.map((m) => m.id));
    const liveExemptIds = [...new Set(exemptIds)].filter((id) => memoIds.has(id));
    merged.memoDedupeExemptIds = liveExemptIds.length > 0 ? liveExemptIds : undefined;
    // topic#100 P1-6 / topic#101：历史重复备忘在加载侧收敛（同标题 + 同日期 + 同周期语义只留一条），
    // 运行态（延后日/计划日/推迟次数/忽略/置顶）迁移到保留项，随后由既有 saveRuntime 落盘。
    // topic#101 安全网：删除前必须先把被删记录写成一次性快照；快照写失败则不合并（宁可不合并）。
    /* 先按“合并前”内容记指纹：collapse 会原地改写 merged，若用合并后的指纹，
       persistRuntimeSnapshot 会误判“未变化”而跳过落盘，用户退出后合并结果丢失、
       下次启动再次合并并覆盖备份快照。 */
    const preCollapseFingerprint = semanticRuntimeFingerprint(merged);
    /* T-W2-12：登记读盘基线（合并前快照，与 preCollapseFingerprint 同口径）；
       collapse 若改写 merged，下一次保存的语义指纹变化仍会正常落盘。 */
    getSyncSafePersist<HubRuntime>(plugin, RUNTIME_NAME, (value) => writeRuntimePersisted(plugin, value)).markPersisted(cloneRuntime(merged));
    await collapseMemoDuplicatesOnLoad(plugin, merged);
    lastSerializedByPlugin.set(plugin, preCollapseFingerprint);
    return merged;
}

/** 加载侧收敛的结果：`backup` 说明安全网状态（failed 时明确没有删除任何东西）。 */
export interface MemoDedupeCollapseOutcome {
    removed: number;
    aliases: Record<string, string>;
    /** none=没有重复项；written=快照已落盘并完成合并；failed=快照写失败，已放弃合并 */
    backup: "none" | "written" | "failed";
    error?: string;
}

/**
 * 加载侧收敛重复备忘（topic#100 P1-6）：
 * 只合并「未办结 + 同标题 + 同日期 + 同周期语义」的历史重复记录；已办结条目是历史，原样保留。
 * 保留项优先取已挂运行态的那条，并把被合并项的运行态迁移过去，避免用户已做的延后/置顶丢失。
 *
 * topic#101 安全网：删除是不可逆动作，所以先落 `memo-dedupe-backup.json` 一次性快照
 * （被删记录原文 + 保留项 id + 迁移的运行态），写失败/回读校验失败即放弃本次合并。
 */
export async function collapseMemoDuplicatesOnLoad(plugin: Plugin, rt: HubRuntime): Promise<MemoDedupeCollapseOutcome> {
    const plan = planMemoDedupeCollapse(rt);
    if (plan.entries.length === 0) return { removed: 0, aliases: {}, backup: "none" };
    try {
        await writeMemoDedupeBackup(plugin, plan.entries);
    } catch (e) {
        const detail = formatUserKernelError(e);
        // Fail-closed：宁可不合并，也不能在没有快照的情况下删掉用户数据。
        console.warn(`[LvHome] 备忘合并快照写入失败，已放弃本次合并：${detail}`);
        return { removed: 0, aliases: {}, backup: "failed", error: detail };
    }
    const removed = applyMemoDedupeCollapse(rt, plan);
    return { removed, aliases: plan.aliases, backup: "written" };
}

function sortCanonical(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(sortCanonical);
    if (!isPlainObject(value)) return value;
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value).sort()) {
        const entry = value[key];
        if (entry !== undefined) out[key] = sortCanonical(entry);
    }
    return out;
}

/**
 * 提取 HubRuntime 的业务实质指纹（PF09）：
 * 剥离纯易变时间戳（scannedAt、byModule[m].at、pulledAt、generatedAt 等），
 * 并对全部可选 Record/Array 做键序与空值（{}/[] ↔ undefined）双态等价归一，
 * 确保在台账数据与用户操作无实质变动时指纹严格一致，杜绝后台扫描引起频繁写盘及内核重载抖动。
 */
function normalizeFingerprintReminders(value: unknown): unknown[] {
    if (!Array.isArray(value)) return [];
    return value
        .map(normalizeReminder)
        .filter((r): r is Reminder => !!r)
        .sort((a, b) => a.id.localeCompare(b.id))
        .map(sortCanonical);
}

export function semanticRuntimeFingerprint(rt: HubRuntime): string {
    const byModuleFiltered = rt.cache?.byModule
        ? Object.fromEntries(
            Object.entries(rt.cache.byModule)
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([k, v]) => {
                    // topic#133：与 normalizeCache/loadRuntime 同口径——空 memberCounts:{} 省略为缺省，
                    // 仅保留合法有限数字键，避免“磁盘扫描态(有 {}) vs 读盘归一化态(无键)”指纹永不相等。
                    const memberCounts = isPlainObject(v.memberCounts) ? numberRecord(v.memberCounts) : {};
                    const rowCount = typeof v.rowCount === "number" && Number.isFinite(v.rowCount) && v.rowCount >= 0
                        ? v.rowCount
                        : undefined;
                    return [
                        k,
                        {
                            reminders: normalizeFingerprintReminders(v.reminders),
                            rowCount,
                            ...(Object.keys(memberCounts).length > 0 ? { memberCounts: sortCanonical(memberCounts) } : {}),
                        },
                    ];
                }),
        )
        : undefined;

    const normalizedDecomposed = isPlainObject(rt.decomposedReminders)
        ? Object.fromEntries(
            Object.entries(rt.decomposedReminders).filter(([, v]) => isPlainObject(v) && typeof (v as any).at === "string"),
        )
        : {};

    const normalizedFavorSyncs = isPlainObject(rt.favorSyncs)
        ? Object.fromEntries(
            Object.entries(rt.favorSyncs)
                .filter((entry) => isPlainObject(entry[1]) && typeof entry[1].docId === "string" && typeof entry[1].at === "string")
                .map(([id, sync]) => [id, { docId: sync.docId, at: sync.at }]),
        )
        : {};

    const normalizedNotifiedStages = isPlainObject(rt.notifiedStages)
        ? Object.fromEntries(
            Object.entries(rt.notifiedStages)
                .filter(([, arr]) => Array.isArray(arr))
                .map(([k, arr]) => [k, (arr as unknown[]).filter((n): n is number => typeof n === "number" && Number.isFinite(n) && n > 0)])
                .filter(([, arr]) => (arr as number[]).length > 0),
        )
        : {};

    const normalizedNotifiedPriorityKeys = isPlainObject(rt.notifiedPriorityKeys)
        ? Object.fromEntries(
            Object.entries(rt.notifiedPriorityKeys)
                .filter(([, value]) => typeof value === "string" && value.length > 0),
        )
        : {};

    const normalizedMemos = Array.isArray(rt.memos)
        ? rt.memos.map(normalizeMemo).filter((m): m is AdhocMemo => !!m).map(sortCanonical)
        : [];
    const normalizedNamedViews = Array.isArray(rt.namedViews)
        ? rt.namedViews.map(normalizeNamedView).filter((v): v is ReminderNamedView => !!v).map(sortCanonical)
        : [];
    const normalizedPinnedMemoIds = Array.isArray(rt.pinnedMemoIds)
        ? rt.pinnedMemoIds.filter((id): id is string => typeof id === "string")
        : [];
    const normalizedPinnedReminderIds = Array.isArray(rt.pinnedReminderIds)
        ? rt.pinnedReminderIds.filter((id): id is string => typeof id === "string")
        : [];
    // topic#101：合并快照恢复回来的备忘 id（豁免再次合并）——必须进指纹，否则只改这一项时不会落盘。
    const normalizedMemoDedupeExemptIds = Array.isArray(rt.memoDedupeExemptIds)
        ? [...new Set(rt.memoDedupeExemptIds.filter((id): id is string => typeof id === "string" && !!id))].sort()
        : [];
    const normalizedNonExpenseRowIds = Array.isArray(rt.nonExpenseRowIds)
        ? [...new Set(rt.nonExpenseRowIds.filter((id): id is string => typeof id === "string" && !!id.trim()))]
        : [];
    const normalizedTrash = (normalizeTrash(rt.trash) ?? []).map(sortCanonical);

    return JSON.stringify({
        schemaVersion: rt.schemaVersion,
        filterMemberId: rt.filterMemberId,
        hubFilter: rt.hubFilter,
        hubMemberId: rt.hubMemberId,
        hubModuleId: rt.hubModuleId,
        hubDueWithin: rt.hubDueWithin,
        hubViewMode: rt.hubViewMode,
        hubCalMode: rt.hubCalMode,
        hubQuickModule: rt.hubQuickModule,
        firstRunWelcomed: typeof rt.firstRunWelcomed === "boolean" ? rt.firstRunWelcomed : undefined,
        ledgerSortKey: rt.ledgerSortKey,
        ledgerSortAsc: typeof rt.ledgerSortAsc === "boolean" ? rt.ledgerSortAsc : undefined,
        namedViews: normalizedNamedViews,
        activeNamedViewId: rt.activeNamedViewId,
        cache: rt.cache ? {
            reminders: normalizeFingerprintReminders(rt.cache.reminders),
            counts: sortCanonical(rt.cache.counts),
            errors: Array.isArray(rt.cache.errors) ? rt.cache.errors.map(sortCanonical) : [],
            derived: normalizeFingerprintReminders(rt.cache.derived),
            byModule: byModuleFiltered,
        } : undefined,
        snoozed: sortCanonical(stringRecord(rt.snoozed)),
        snoozeCounts: sortCanonical(numberRecord(rt.snoozeCounts)),
        decomposedReminders: sortCanonical(normalizedDecomposed),
        planDates: sortCanonical(stringRecord(rt.planDates)),
        muted: sortCanonical(booleanRecord(rt.muted)),
        handledYear: sortCanonical(numberRecord(rt.handledYear)),
        handledUntil: sortCanonical(stringRecord(rt.handledUntil)),
        handled: sortCanonical(normalizeHandled(rt.handled)),
        renewHistory: sortCanonical(normalizeRenewHistory(rt.renewHistory)),
        memos: normalizedMemos,
        pinnedMemoIds: normalizedPinnedMemoIds,
        pinnedReminderIds: normalizedPinnedReminderIds,
        memoDedupeExemptIds: normalizedMemoDedupeExemptIds,
        digestHistory: rt.digestHistory && typeof rt.digestHistory === "object" && typeof rt.digestHistory.overdue === "number" && typeof rt.digestHistory.at === "string"
            ? { overdue: rt.digestHistory.overdue, at: rt.digestHistory.at }
            : undefined,
        lastNotifiedDate: rt.lastNotifiedDate,
        lastOverdueAlertDate: rt.lastOverdueAlertDate,
        expiringAlertDates: sortCanonical(stringRecord(rt.expiringAlertDates)),
        lastWeeklyDigest: rt.lastWeeklyDigest,
        todaySilent: rt.todaySilent,
        lastExamStats: rt.lastExamStats ? {
            streak: rt.lastExamStats.streak,
            accuracy: rt.lastExamStats.accuracy,
            attempts: rt.lastExamStats.attempts,
        } : undefined,
        lastCheckinSummary: rt.lastCheckinSummary ? {
            items: Array.isArray(rt.lastCheckinSummary.items) ? rt.lastCheckinSummary.items.map(sortCanonical) : [],
            windowDays: rt.lastCheckinSummary.windowDays,
        } : undefined,
        favorSyncs: sortCanonical(normalizedFavorSyncs),
        monthlyCompletions: sortCanonical(numberRecord(rt.monthlyCompletions)),
        monthlyDueTotals: sortCanonical(numberRecord(rt.monthlyDueTotals)),
        moduleHistory: sortCanonical(normalizeNestedCounts(rt.moduleHistory)),
        guestModeActive: rt.guestModeActive === true ? true : undefined,
        notifiedStages: sortCanonical(normalizedNotifiedStages),
        notifiedPriorityKeys: sortCanonical(normalizedNotifiedPriorityKeys),
        nonExpenseRowIds: normalizedNonExpenseRowIds,
        trash: normalizedTrash,
    });
}

// A plugin instance owns a single storage namespace. Sharing this cache globally can
// skip the first write by a newly created instance when its data happens to match.
export const lastSerializedByPlugin = new WeakMap<object, string>();

/**
 * serialize runtime writes per plugin instance. Several panels can persist a
 * preference at the same time (for example a filter change while a reminder
 * action is completing). Calling saveData directly from both handlers lets
 * the slower write win and silently drops the other change. Keep a small
 * per-instance queue here; the snapshot is captured before queueing so a
 * later mutation cannot alter an earlier write in flight.
 */
export const runtimeSaveChains = new WeakMap<object, Promise<unknown>>();

/** Shared per-plugin serialization boundary for all runtime read/modify/write
 * actions and direct preference snapshots. */
export function withRuntimeSaveLock<T>(plugin: Plugin, operation: () => Promise<T>): Promise<T> {
    const previous = runtimeSaveChains.get(plugin) ?? Promise.resolve();
    const run = previous.then(operation);
    runtimeSaveChains.set(plugin, run.catch(() => undefined));
    return run;
}

export function cloneRuntime(rt: HubRuntime): HubRuntime {
    return JSON.parse(JSON.stringify(rt)) as HubRuntime;
}

export async function saveRuntime(plugin: Plugin, rt: HubRuntime): Promise<void> {
    // PF09：业务语义指纹比对，进入串行锁内部后再拍摄快照，防止排队期间并发修改被旧快照覆盖丢失
    return withRuntimeSaveLock(plugin, async () => {
        const snapshot = cloneRuntime(rt);
        const fingerprint = semanticRuntimeFingerprint(snapshot);
        await persistRuntimeSnapshot(plugin, snapshot, fingerprint);
    });
}

/** Persist while the caller already holds withRuntimeSaveLock. */
export async function persistRuntimeUnderLock(plugin: Plugin, rt: HubRuntime): Promise<void> {
    const snapshot = cloneRuntime(rt);
    await persistRuntimeSnapshot(plugin, snapshot, semanticRuntimeFingerprint(snapshot));
}

async function readRuntimeForVerification(plugin: Plugin): Promise<unknown> {
    const pluginData = (plugin as unknown as { data?: Record<string, unknown> })?.data;
    if (pluginData && typeof pluginData === "object" && Object.prototype.hasOwnProperty.call(pluginData, RUNTIME_NAME)) {
        delete pluginData[RUNTIME_NAME];
    }
    const reread = await plugin.loadData(RUNTIME_NAME);
    if (typeof reread === "string") {
        try { return JSON.parse(reread); } catch { return reread; }
    }
    return reread;
}

/**
 * 写后回读核对（SiYuan 原子替换存在瞬时旧读/缺失窗口）：
 * 首次不一致时等待 300ms 再读一次；仍不一致只返回 false，由调用方决定不抛错。
 */
async function verifyRuntimeReadback(plugin: Plugin, expectedJson: string): Promise<boolean> {
    const matches = async (): Promise<boolean> => {
        try {
            return JSON.stringify(await readRuntimeForVerification(plugin)) === expectedJson;
        } catch {
            return false;
        }
    };
    if (await matches()) return true;
    await new Promise((resolve) => setTimeout(resolve, 300));
    return matches();
}

/**
 * T-W2-12：hub-runtime.json 实际写盘实现（供 lvSyncSafePersist 调用）。
 * 保留原有「lvWithSyncRetry 包裹 saveData + 写后回读（非致命告警）+ 指纹登记 + 备份调度」；
 * begin/endPluginSelfWrite 包裹放在真正落盘时刻（同步中暂存时不触发自写窗口）。
 */
async function writeRuntimePersisted(plugin: Plugin, value: HubRuntime): Promise<void> {
    const expectedJson = JSON.stringify(value);
    const fingerprint = semanticRuntimeFingerprint(value);
    beginPluginSelfWrite(plugin);
    let readbackMismatch = false;
    try {
        await lvWithSyncRetry(async () => {
            await plugin.saveData(RUNTIME_NAME, value);
            if ((plugin as unknown as { app?: unknown })?.app && typeof plugin.loadData === "function") {
                const ok = await verifyRuntimeReadback(plugin, expectedJson);
                // 回读失败绝不能抛错：saveData 已成功时文件通常是新内容，
                // 抛错会让 withRuntime 恢复旧 runtime，形成“磁盘新/内存旧”的永久撕裂与重扫回路。
                if (!ok) readbackMismatch = true;
            }
        });
    } finally {
        endPluginSelfWrite(plugin);
    }
    if (readbackMismatch) {
        console.warn(`[LvHome] ${RUNTIME_NAME} readback mismatch after retry; keeping in-memory snapshot`);
    }
    lastSerializedByPlugin.set(plugin, fingerprint);
    scheduleHomeVaultBackup(plugin);
}

export async function persistRuntimeSnapshot(plugin: Plugin, snapshot: HubRuntime, fingerprint: string): Promise<void> {
    // Re-check after an earlier queued write: it may already have stored
    // this exact semantic state while this call was waiting.
    if (lastSerializedByPlugin.get(plugin) === fingerprint) return;
    /* T-W2-12：同步中暂存不写盘（返回 deferredBySync），sync-end 后 2500ms 合并写一次；
       写前稳定摘要短路；wrote=false（deferred/same-hash）不触发 readback/自写窗口。 */
    const store = getSyncSafePersist<HubRuntime>(plugin, RUNTIME_NAME, (value) => writeRuntimePersisted(plugin, value));
    const result = await store.save(snapshot);
    if (!result.wrote && result.skippedSameHash) {
        lastSerializedByPlugin.set(plugin, fingerprint);
    }
}
