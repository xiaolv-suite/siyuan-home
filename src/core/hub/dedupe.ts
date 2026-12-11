/**
 * 提醒去重（reminder-dedupe，topic#100 P1-6）：
 * 同一事项被反复生成/反复同步时，提醒中枢不得堆出「同标题 + 同日期」的重复卡片。
 *
 * 去重键 = 提醒类型 + 归一化标题 + 到期日：
 * - 类型：台账规则用 `${moduleId}.${ruleKey}`（同一行的效期、签注、续费是不同类型，各自保留）；
 *   备忘用 `adhoc.memo`（周期备忘再带 cycle，一次性与周期语义不同，各自保留）。
 * - 不同日期天然不同键，跨轮次的历史事项不会被合并。
 *
 * 三层落地（生成 / 加载 / 合并）：
 * 1. 生成：addMemoWithMeta 命中同键未办备忘时不再新增（阻断重复来源）；
 * 2. 加载：loadRuntime 把历史重复备忘收敛为一条，运行态（延后/计划日/置顶/次数）迁移到保留项；
 *    删除前必须先把被删记录写入 `memo-dedupe-backup.json` 一次性快照（写失败则放弃本次合并），
 *    快照可由「恢复上次备忘合并」写回（见 memo-dedupe-backup.ts / restoreMemoDedupeBackup）；
 * 3. 合并：applyRuntime 对呈现列表兜底去重，任何来源都不会渲染出两条同样的卡片。
 *
 * 边界：去重只作用于「同标题 + 同日期 + 同类型」。完成一条只影响一条——保留项是真实记录，
 * 不会把多条合成一个 id，也不会连带完成其它日期的同名事项。
 * 恢复过的备忘记在 `runtime.memoDedupeExemptIds`：整组不再自动合并，且呈现侧不再折叠。
 */
import type { Reminder } from "@/types";
import type { AdhocMemo, HubRuntime } from "./runtime-types";

/** 标题归一：合并空白、去首尾、忽略大小写（"某某 事项 " 与 "某某 事项" 视为同一条）。 */
export function normalizeReminderTitle(title: string): string {
    return String(title ?? "").replace(/\s+/g, " ").trim().toLocaleLowerCase();
}

/** 备忘去重键（生成/加载侧用，与呈现侧保持一致口径）。 */
export function memoDedupeKey(memo: Pick<AdhocMemo, "title" | "dueDate"> & { cycle?: string }): string {
    return `adhoc.memo.${memo.cycle ? "recurring" : "oneoff"}\u0000${normalizeReminderTitle(memo.title)}\u0000${memo.dueDate}`;
}

/** 提醒去重键（呈现侧用）。 */
export function reminderDedupeKey(r: Pick<Reminder, "moduleId" | "ruleKey" | "title" | "dueDate"> & { cycle?: string }): string {
    if (r.moduleId === "adhoc") return memoDedupeKey({ title: r.title, dueDate: r.dueDate, cycle: r.cycle });
    return `${r.moduleId}.${r.ruleKey}\u0000${normalizeReminderTitle(r.title)}\u0000${r.dueDate}`;
}


/**
 * 呈现侧兜底去重：保持调用方给的顺序（首条胜出），O(n)。
 * `exemptMemoIds`：用户从合并快照恢复回来的备忘——它们本来就与保留项同键，
 * 恢复后必须能再被看见，否则「恢复」在界面上等于没发生。
 */
export function dedupeRemindersForDisplay(list: Reminder[], exemptMemoIds?: ReadonlySet<string>): Reminder[] {
    if (!Array.isArray(list) || list.length < 2) return list;
    const exempt = exemptMemoIds && exemptMemoIds.size > 0 ? exemptMemoIds : undefined;
    const seen = new Set<string>();
    const out: Reminder[] = [];
    for (const r of list) {
        if (exempt && r.moduleId === "adhoc") {
            const memoId = r.id.startsWith("adhoc::") ? r.id.slice("adhoc::".length) : r.id;
            if (exempt.has(memoId)) {
                out.push(r);
                continue;
            }
        }
        const key = reminderDedupeKey(r);
        if (seen.has(key)) continue;
        seen.add(key);
        out.push(r);
    }
    return out;
}

export interface CollapsedMemos {
    memos: AdhocMemo[];
    /** 被合并掉的备忘 id → 保留项 id（运行态迁移用） */
    aliases: Record<string, string>;
}

/**
 * 历史重复备忘收敛：同键且都未办结的多条只留一条。
 * 保留优先级：已挂运行态（置顶/延后/计划日）> 创建更早 > 数组靠前，
 * 这样被 UI 引用过的 id 尽量活下来，运行态尽量不丢。
 * `exemptIds`：用户已从合并快照显式恢复的备忘，整组不再自动合并（恢复必须站得住）。
 */
export function collapseDuplicateMemos(
    memos: AdhocMemo[],
    hasState?: (memoId: string) => boolean,
    exemptIds?: ReadonlySet<string>,
): CollapsedMemos {
    if (!Array.isArray(memos) || memos.length < 2) return { memos: memos ?? [], aliases: {} };
    const groups = new Map<string, AdhocMemo[]>();
    for (const m of memos) {
        if (!m || m.doneAt) continue; // 已办结是历史，不参与合并
        const key = memoDedupeKey(m);
        const bucket = groups.get(key);
        if (bucket) bucket.push(m);
        else groups.set(key, [m]);
    }
    const aliases: Record<string, string> = {};
    const dropIds = new Set<string>();
    for (const bucket of groups.values()) {
        if (bucket.length < 2) continue;
        if (exemptIds && bucket.some((m) => exemptIds.has(m.id))) continue; // 已恢复：整组保留原样
        const survivor = [...bucket].sort((a, b) => {
            const stateA = hasState?.(a.id) ? 1 : 0;
            const stateB = hasState?.(b.id) ? 1 : 0;
            if (stateA !== stateB) return stateB - stateA;
            const at = String(a.createdAt ?? "").localeCompare(String(b.createdAt ?? ""));
            return at !== 0 ? at : 0;
        })[0];
        for (const m of bucket) {
            if (m === survivor) continue;
            dropIds.add(m.id);
            aliases[m.id] = survivor.id;
        }
    }
    if (dropIds.size === 0) return { memos, aliases };
    return { memos: memos.filter((m) => !dropIds.has(m.id)), aliases };
}

/** 生成侧：找出与新备忘同键的未办结备忘（阻断重复新增）。 */
export function findActiveMemoDuplicate(
    memos: AdhocMemo[],
    candidate: { title: string; dueDate: string; cycle?: string },
): AdhocMemo | undefined {
    const key = memoDedupeKey(candidate);
    return (memos ?? []).find((m) => !!m && !m.doneAt && memoDedupeKey(m) === key);
}

/* ───────────────────────── 加载侧收敛：先快照、再删除 ───────────────────────── */

export const memoFullId = (memoId: string): string => `adhoc::${memoId}`;

/** 被合并项在收敛前挂着的运行态：写进快照，恢复时原样写回。 */
export interface MemoDedupeMigratedState {
    snoozed?: string;
    planDates?: string;
    handledUntil?: string;
    snoozeCount?: number;
    muted?: boolean;
    decomposed?: { at: string; steps?: string[] };
    /** 该备忘在置顶清单里（pinnedMemoIds） */
    pinnedMemo?: boolean;
    /** 该备忘的提醒 id 在置顶清单里（pinnedReminderIds） */
    pinnedReminder?: boolean;
}

/** 快照里的一条：被删备忘原文 + 保留项 + 迁移过去的运行态。 */
export interface MemoDedupeEntry {
    deleted: AdhocMemo;
    survivorId: string;
    dedupeKey: string;
    migrated: MemoDedupeMigratedState;
}

/** 一次加载侧收敛的完整计划（纯读，不改运行态）。 */
export interface MemoDedupeCollapsePlan {
    /** 收敛后的备忘列表 */
    memos: AdhocMemo[];
    /** 被合并掉的备忘 id → 保留项 id */
    aliases: Record<string, string>;
    /** 即将被删除的记录（快照载荷）；为空表示没有重复项 */
    entries: MemoDedupeEntry[];
}

/** 读某条备忘当前挂着的运行态（合并前快照 / 恢复写回共用一份口径）。 */
export function memoRuntimeStateOf(rt: HubRuntime, memoId: string): MemoDedupeMigratedState {
    const full = memoFullId(memoId);
    const state: MemoDedupeMigratedState = {};
    const snoozed = rt.snoozed?.[full];
    if (snoozed !== undefined) state.snoozed = snoozed;
    const planDate = rt.planDates?.[full];
    if (planDate !== undefined) state.planDates = planDate;
    const handledUntil = rt.handledUntil?.[full];
    if (handledUntil !== undefined) state.handledUntil = handledUntil;
    const snoozeCount = rt.snoozeCounts?.[full];
    if (snoozeCount !== undefined) state.snoozeCount = snoozeCount;
    if (rt.muted?.[full]) state.muted = true;
    const decomposed = rt.decomposedReminders?.[full];
    if (decomposed) state.decomposed = { ...decomposed };
    if (rt.pinnedMemoIds?.includes(memoId)) state.pinnedMemo = true;
    if (rt.pinnedReminderIds?.includes(full)) state.pinnedReminder = true;
    return state;
}

/**
 * 计算加载侧收敛计划：只计算，不删任何东西。
 * 删除动作必须由调用方在快照落盘成功后通过 `applyMemoDedupeCollapse` 执行。
 */
export function planMemoDedupeCollapse(rt: HubRuntime): MemoDedupeCollapsePlan {
    const memos = Array.isArray(rt.memos) ? rt.memos : [];
    if (memos.length < 2) return { memos, aliases: {}, entries: [] };
    const exemptIds = new Set((rt.memoDedupeExemptIds ?? []).filter((id): id is string => typeof id === "string" && !!id));
    const hasState = (memoId: string): boolean => Object.keys(memoRuntimeStateOf(rt, memoId)).length > 0;
    const { memos: deduped, aliases } = collapseDuplicateMemos(memos, hasState, exemptIds);
    const entries: MemoDedupeEntry[] = Object.entries(aliases).map(([from, to]) => {
        const deleted = memos.find((m) => m.id === from);
        return {
            deleted: deleted ? { ...deleted } : { id: from, title: "", dueDate: "", createdAt: "" },
            survivorId: to,
            dedupeKey: deleted ? memoDedupeKey(deleted) : "",
            migrated: memoRuntimeStateOf(rt, from),
        };
    });
    return { memos: deduped, aliases, entries };
}

/**
 * 执行收敛：删除重复备忘并把运行态迁移到保留项。
 * 只能在快照写好之后调用——本函数自身不做任何持久化。
 */
export function applyMemoDedupeCollapse(rt: HubRuntime, plan: MemoDedupeCollapsePlan): number {
    const aliasEntries = Object.entries(plan.aliases);
    if (aliasEntries.length === 0) return 0;
    rt.memos = plan.memos;
    for (const [from, to] of aliasEntries) {
        const fromFull = memoFullId(from);
        const toFull = memoFullId(to);
        for (const map of [rt.snoozed, rt.planDates, rt.handledUntil]) {
            if (map?.[fromFull] !== undefined && map?.[toFull] === undefined) map[toFull] = map[fromFull];
            if (map) delete map[fromFull];
        }
        if (rt.snoozeCounts && rt.snoozeCounts[fromFull] !== undefined) {
            if (rt.snoozeCounts[toFull] === undefined) rt.snoozeCounts[toFull] = rt.snoozeCounts[fromFull];
            delete rt.snoozeCounts[fromFull];
        }
        if (rt.muted?.[fromFull] && !rt.muted[toFull]) rt.muted[toFull] = true;
        if (rt.muted) delete rt.muted[fromFull];
        if (rt.decomposedReminders?.[fromFull] && !rt.decomposedReminders[toFull]) rt.decomposedReminders[toFull] = rt.decomposedReminders[fromFull];
        if (rt.decomposedReminders) delete rt.decomposedReminders[fromFull];
        if (rt.pinnedMemoIds) rt.pinnedMemoIds = rt.pinnedMemoIds.map((id) => (id === from ? to : id)).filter((id, idx, arr) => arr.indexOf(id) === idx);
        if (rt.pinnedReminderIds) rt.pinnedReminderIds = rt.pinnedReminderIds.map((id) => (id === fromFull ? toFull : id)).filter((id, idx, arr) => arr.indexOf(id) === idx);
    }
    return aliasEntries.length;
}
