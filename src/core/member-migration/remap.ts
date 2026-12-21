/**
 * 成员 AV 迁移 · IdRemapTable 原子联动（H1b / doc#164 S3）。
 *
 * 换 rowId / avId 时，四处引用必须一起改：
 *   1) 26 张台账的 relation 单元格（由 engine 逐格改写）；
 *   2) hub-runtime.json 提醒键与筛选项；
 *   3) rowlogs（JSON key 与 .sy 属性里的 avId|rowId 键）；
 *   4) settings（members[].avItemId / staleAvItemId / previousAvItemIds / dbRefs.members）。
 *
 * 本文件只做纯数据变换，不落盘；engine 负责日志、回读验真与保护新数据回滚。
 */
import type { HomeSettings } from "@/types";
import type { HubRuntime } from "@/core/hub/runtime-types";
import { mergeSingleRowLog, type RowLog, type RowLogs } from "@/core/rowlog";

export type IdRemapReason = "merge_by_name" | "moved_row" | "settings_pointer" | "same_id";

export interface IdRemapEntry {
    /** 旧成员行 itemID（旧 AV 中的行） */
    oldId: string;
    /** 新成员行 itemID（目标 AV 中可用的行） */
    newId: string;
    oldAvId: string;
    newAvId: string;
    memberName: string;
    reason: IdRemapReason;
}

/** 提醒键改写位置：保留足够信息供 S4 验真 / S5 精确回滚。 */
export interface RuntimeKeyChange {
    map: string;
    oldKey: string;
    newKey: string;
    /** 改写前该键的值（JSON 可序列化），用于精确回滚 */
    value: unknown;
}

export interface RuntimePointerChange {
    field: string;
    oldValue: string;
    newValue: string;
}

export interface RuntimeRemapResult {
    runtime: HubRuntime;
    keyChanges: RuntimeKeyChange[];
    pointerChanges: RuntimePointerChange[];
    /** 同一新键已有不同值时发生的内容合并（不覆盖、计数供审计） */
    mergedConflicts: number;
}

export interface RowLogKeyChange {
    oldKey: string;
    newKey: string;
    /** 旧键在迁移前的完整日志（回滚用） */
    before: RowLog;
    /** 旧键迁移后的完整日志（= 合并结果） */
    after: RowLog;
}

export interface RowLogRemapResult {
    logs: RowLogs;
    changes: RowLogKeyChange[];
    mergedConflicts: number;
}

export interface SettingsPointerChange {
    /** 稳定路径，如 members[2].avItemId、dbRefs.members.avId */
    path: string;
    before: string | string[] | null;
    after: string | string[] | null;
}

export interface SettingsRemapResult {
    settings: HomeSettings;
    changes: SettingsPointerChange[];
}

const RUNTIME_REMINDER_MAPS = [
    "snoozed",
    "snoozeCounts",
    "decomposedReminders",
    "planDates",
    "muted",
    "handledYear",
    "handledUntil",
    "handled",
    "notifiedStages",
    "notifiedPriorityKeys",
    "expiringAlertDates",
] as const;

const RUNTIME_ROW_MAPS = ["renewHistory", "favorSyncs"] as const;

/** 把 `${rowId}::module.rule` 里的 rowId 段替换；同时处理值为数组/字符串的置顶 id。 */
function remapReminderId(id: string, remap: Map<string, string>): string | null {
    for (const [oldId, newId] of remap) {
        if (oldId === newId) continue;
        if (id.startsWith(`${oldId}::`)) return `${newId}::${id.slice(oldId.length + 2)}`;
        if (id.includes(`::${oldId}::`)) return id.replace(`::${oldId}::`, `::${newId}::`);
        if (id === oldId) return newId;
    }
    return null;
}

function remapMapKeys<T>(
    map: Record<string, T> | undefined,
    remap: Map<string, string>,
    mapName: string,
    changes: RuntimeKeyChange[],
    onConflict: () => void,
): Record<string, T> {
    if (!map || typeof map !== "object" || Array.isArray(map)) return (map ?? {}) as Record<string, T>;
    const out: Record<string, T> = { ...map };
    for (const [key, value] of Object.entries(map)) {
        const nextKey = remapReminderId(key, remap);
        if (!nextKey || nextKey === key) continue;
        if (Object.prototype.hasOwnProperty.call(out, nextKey) && nextKey !== key) {
            const existing = out[nextKey];
            if (JSON.stringify(existing) !== JSON.stringify(value)) onConflict();
            // 新键已有内容：保留既有值（通常是更新写入），但旧键必须迁走
            delete out[key];
            changes.push({ map: mapName, oldKey: key, newKey: nextKey, value });
            continue;
        }
        delete out[key];
        out[nextKey] = value;
        changes.push({ map: mapName, oldKey: key, newKey: nextKey, value });
    }
    return out;
}

/**
 * 提醒运行态整体改写（幂等）：已改写过的键不会重复出现，回滚只依赖 changes。
 */
export function remapRuntime(runtime: HubRuntime, entries: IdRemapEntry[]): RuntimeRemapResult {
    const remap = new Map(entries.filter((e) => e.oldId && e.newId).map((e) => [e.oldId, e.newId]));
    const keyChanges: RuntimeKeyChange[] = [];
    const pointerChanges: RuntimePointerChange[] = [];
    let mergedConflicts = 0;
    const rt: HubRuntime = { ...runtime };
    if (remap.size === 0) return { runtime: rt, keyChanges, pointerChanges, mergedConflicts };

    const onConflict = () => { mergedConflicts += 1; };

    for (const name of RUNTIME_REMINDER_MAPS) {
        (rt as any)[name] = remapMapKeys((runtime as any)[name], remap, name, keyChanges, onConflict);
    }
    for (const name of RUNTIME_ROW_MAPS) {
        (rt as any)[name] = remapMapKeys((runtime as any)[name], remap, name, keyChanges, onConflict);
    }

    if (Array.isArray(runtime.pinnedReminderIds)) {
        rt.pinnedReminderIds = runtime.pinnedReminderIds
            .map((id) => remapReminderId(id, remap) ?? id);
    }
    if (Array.isArray(runtime.nonExpenseRowIds)) {
        rt.nonExpenseRowIds = runtime.nonExpenseRowIds.map((id) => remap.get(id) ?? id);
    }
    if (Array.isArray(runtime.trash)) {
        rt.trash = runtime.trash.map((item) => (Array.isArray(item.memberIds)
            ? { ...item, memberIds: item.memberIds.map((id) => remap.get(id) ?? id) }
            : item));
    }

    for (const field of ["filterMemberId", "hubMemberId"] as const) {
        const value = runtime[field];
        const next = value ? remap.get(value) : undefined;
        if (value && next && next !== value) {
            (rt as any)[field] = next;
            pointerChanges.push({ field, oldValue: value, newValue: next });
        }
    }
    if (Array.isArray(runtime.namedViews)) {
        rt.namedViews = runtime.namedViews.map((view) => {
            if (!view.memberId) return view;
            const next = remap.get(view.memberId);
            return next ? { ...view, memberId: next } : view;
        });
    }

    const remapReminderList = (list: unknown): any => {
        if (!Array.isArray(list)) return list;
        return list.map((item: any) => {
            if (!item || typeof item !== "object" || typeof item.memberId !== "string") return item;
            const next = remap.get(item.memberId);
            return next ? { ...item, memberId: next } : item;
        });
    };

    if (rt.cache) {
        rt.cache = {
            ...rt.cache,
            reminders: remapReminderList(rt.cache.reminders),
            derived: remapReminderList(rt.cache.derived),
            byModule: Object.fromEntries(Object.entries(rt.cache.byModule ?? {}).map(([moduleId, snapshot]) => [
                moduleId,
                {
                    ...snapshot,
                    reminders: remapReminderList(snapshot.reminders),
                    ...(snapshot.memberCounts
                        ? {
                            memberCounts: Object.entries(snapshot.memberCounts).reduce<Record<string, number>>((acc, [key, count]) => {
                                const next = remap.get(key) ?? key;
                                acc[next] = (acc[next] ?? 0) + count;
                                return acc;
                            }, {}),
                        }
                        : {}),
                },
            ])),
        };
    }

    return { runtime: rt, keyChanges, pointerChanges, mergedConflicts };
}

/** 反向回滚提醒运行态：仅当当前键值与迁移时一致、且旧键未被占用时才恢复（保护迁移后新写入）。 */
export function restoreRuntimeFromChanges(
    runtime: HubRuntime,
    changes: Array<RuntimeKeyChange | RuntimePointerChange>,
): { runtime: HubRuntime; restored: number; protectedCount: number } {
    const rt: HubRuntime = { ...runtime };
    let restored = 0;
    let protectedCount = 0;
    for (const change of changes) {
        if ("map" in change) {
            const map = (rt as any)[change.map];
            if (!map || typeof map !== "object") { protectedCount += 1; continue; }
            const current = map[change.newKey];
            if (current === undefined) {
                // 新键已被用户改走：不覆盖新数据
                if (Object.prototype.hasOwnProperty.call(map, change.oldKey)) protectedCount += 1;
                else {
                    map[change.oldKey] = change.value;
                    restored += 1;
                }
                continue;
            }
            if (JSON.stringify(current) !== JSON.stringify(change.value) || Object.prototype.hasOwnProperty.call(map, change.oldKey)) {
                protectedCount += 1;
                continue;
            }
            delete map[change.newKey];
            map[change.oldKey] = change.value;
            restored += 1;
            continue;
        }
        const field = (change as RuntimePointerChange).field;
        const current = (rt as any)[field];
        if (current !== change.newValue) {
            if (current !== change.oldValue) protectedCount += 1;
            continue;
        }
        (rt as any)[field] = change.oldValue;
        restored += 1;
    }
    return { runtime: rt, restored, protectedCount };
}

export function rowLogKeyOf(avId: string, rowId: string): string {
    return `${avId}|${rowId}`;
}

/**
 * rowlogs 键改写（幂等）：旧行日志并入新行日志，按内容指纹去重合并，绝不覆盖任一侧。
 * 只改键，不删除条目。
 */
export function remapRowLogs(logs: RowLogs, entries: IdRemapEntry[]): RowLogRemapResult {
    const out: RowLogs = { ...logs };
    const changes: RowLogKeyChange[] = [];
    let mergedConflicts = 0;
    for (const entry of entries) {
        if (!entry.oldId || !entry.newId) continue;
        const oldKey = rowLogKeyOf(entry.oldAvId, entry.oldId);
        const newKey = rowLogKeyOf(entry.newAvId, entry.newId);
        if (oldKey === newKey) continue;
        const before = out[oldKey];
        if (!before) continue;
        const merged = mergeSingleRowLog(out[newKey], before);
        if (!merged) continue;
        if (out[newKey] && JSON.stringify(out[newKey]) !== JSON.stringify(merged)) mergedConflicts += 1;
        delete out[oldKey];
        out[newKey] = merged;
        changes.push({ oldKey, newKey, before, after: merged });
    }
    return { logs: out, changes, mergedConflicts };
}

/** 反向回滚 rowlogs：把新键条目并回旧键（保留迁移后新增条目），旧键已存在的条目按指纹去重。 */
export function restoreRowLogsFromChanges(
    logs: RowLogs,
    changes: RowLogKeyChange[],
): { logs: RowLogs; restored: number; protectedCount: number } {
    const out: RowLogs = { ...logs };
    let restored = 0;
    let protectedCount = 0;
    for (const change of changes) {
        const current = out[change.newKey];
        if (!current) {
            // 新键已不存在：若旧键仍在则视为已被用户处理
            if (out[change.oldKey]) protectedCount += 1;
            continue;
        }
        const merged = mergeSingleRowLog(out[change.oldKey], current);
        if (!merged) continue;
        out[change.oldKey] = merged;
        delete out[change.newKey];
        restored += 1;
    }
    return { logs: out, restored, protectedCount };
}

/**
 * settings 指针改写：成员自身 avItemId / staleAvItemId / previousAvItemIds，
 * 以及 dbRefs.members 的 avId / avBlockId。只记录精确的 before/after 供回滚。
 */
export function remapSettingsPointers(
    settings: HomeSettings,
    entries: IdRemapEntry[],
    target: { avId: string; avBlockId?: string },
): SettingsRemapResult {
    const remap = new Map(entries.filter((e) => e.oldId && e.newId && e.oldId !== e.newId).map((e) => [e.oldId, e.newId]));
    // 稳定寻址：按 member.id 记录路径，删/排成员后回滚不会写错人；无 id 时才退回旧下标格式。
    const memberPath = (member: { id?: string }, index: number, field: string) =>
        member.id ? `members[id=${member.id}].${field}` : `members[${index}].${field}`;
    const changes: SettingsPointerChange[] = [];
    const next: HomeSettings = {
        ...settings,
        members: (settings.members ?? []).map((member) => ({ ...member })),
        dbRefs: { ...(settings.dbRefs ?? {}) },
    };
    if (remap.size === 0 && next.dbRefs.members?.avId === target.avId) {
        return { settings: next, changes };
    }

    for (let i = 0; i < (next.members ?? []).length; i++) {
        const member = next.members[i];
        if (!member) continue;
        const id = member.avItemId;
        const mapped = id ? remap.get(id) : undefined;
        if (id && mapped && mapped !== id) {
            changes.push({ path: memberPath(member, i, "avItemId"), before: id, after: mapped });
            // 旧行 ID 不擦除：追加进 previousAvItemIds（去重），供后续追溯/二次迁移
            const beforePrevious = Array.isArray(member.previousAvItemIds) ? [...member.previousAvItemIds] : null;
            const previous = [...new Set([...(member.previousAvItemIds ?? []), id].filter(Boolean))];
            if (previous.length !== (member.previousAvItemIds?.length ?? 0)) {
                changes.push({ path: memberPath(member, i, "previousAvItemIds"), before: beforePrevious, after: previous });
                member.previousAvItemIds = previous;
            }
            member.avItemId = mapped;
            if (member.staleAvItemId === id) {
                changes.push({ path: memberPath(member, i, "staleAvItemId"), before: id, after: null });
                member.staleAvItemId = undefined;
            }
        }
        if (member.staleAvItemId) {
            const staleMapped = remap.get(member.staleAvItemId);
            if (staleMapped && staleMapped !== member.staleAvItemId) {
                const previous = Array.isArray(member.previousAvItemIds) ? [...member.previousAvItemIds] : [];
                if (!previous.includes(member.staleAvItemId)) previous.push(member.staleAvItemId);
                changes.push({ path: memberPath(member, i, "staleAvItemId"), before: member.staleAvItemId, after: null });
                changes.push({ path: memberPath(member, i, "previousAvItemIds"), before: member.previousAvItemIds ?? null, after: previous });
                member.staleAvItemId = undefined;
                member.previousAvItemIds = previous;
            }
        }
        if (Array.isArray(member.previousAvItemIds) && member.previousAvItemIds.length > 0) {
            // 历史 ID 是追溯用途，绝不因迁移删除；只去重
            const deduped = [...new Set(member.previousAvItemIds.filter(Boolean))];
            if (deduped.length !== member.previousAvItemIds.length) {
                changes.push({ path: memberPath(member, i, "previousAvItemIds"), before: member.previousAvItemIds, after: deduped });
                member.previousAvItemIds = deduped;
            }
        }
        const pending = member.avRowCreatePending;
        if (pending && Array.isArray(pending.candidateItemIds) && pending.candidateItemIds.some((id2) => remap.has(id2))) {
            const before = [...pending.candidateItemIds];
            const after = [...new Set(before.map((id2) => remap.get(id2) ?? id2))];
            changes.push({ path: memberPath(member, i, "avRowCreatePending.candidateItemIds"), before, after });
            member.avRowCreatePending = { ...pending, candidateItemIds: after };
        }
    }

    const memberRef = next.dbRefs.members ?? {};
    if (memberRef.avId !== target.avId) {
        changes.push({ path: "dbRefs.members.avId", before: memberRef.avId ?? null, after: target.avId });
        next.dbRefs.members = { ...memberRef, avId: target.avId };
    }
    if (target.avBlockId && next.dbRefs.members?.avBlockId !== target.avBlockId) {
        changes.push({ path: "dbRefs.members.avBlockId", before: next.dbRefs.members?.avBlockId ?? null, after: target.avBlockId });
        next.dbRefs.members = { ...next.dbRefs.members!, avBlockId: target.avBlockId };
    }
    return { settings: next, changes };
}

/** 反向回滚 settings：仅当当前值仍等于迁移后的值时才恢复（保护迁移后新编辑/新成员）。 */
export function restoreSettingsPointers(
    settings: HomeSettings,
    changes: SettingsPointerChange[],
): { settings: HomeSettings; restored: number; protectedCount: number } {
    const next: HomeSettings = {
        ...settings,
        members: (settings.members ?? []).map((member) => ({
            ...member,
            ...(member.avRowCreatePending ? { avRowCreatePending: { ...member.avRowCreatePending } } : {}),
        })),
        dbRefs: { ...(settings.dbRefs ?? {}) },
    };
    let restored = 0;
    let protectedCount = 0;

    // 新路径按 member.id 稳定寻址；旧 journal 的 members[i] 仍兼容。
    const parseMemberPath = (path: string): { member: HomeSettings["members"][number]; field: string } | null => {
        const byId = path.match(/^members\[id=(.+?)\]\.(.+)$/);
        if (byId) {
            const member = next.members.find((entry) => entry.id === byId[1]);
            return member ? { member, field: byId[2] } : null;
        }
        const byIndex = path.match(/^members\[(\d+)\]\.(.+)$/);
        if (byIndex) {
            const member = next.members[Number(byIndex[1])];
            return member ? { member, field: byIndex[2] } : null;
        }
        return null;
    };

    const readPath = (path: string): string | string[] | null | undefined => {
        const parsed = parseMemberPath(path);
        if (parsed) {
            const { member, field } = parsed;
            if (field === "avRowCreatePending.candidateItemIds") return member.avRowCreatePending?.candidateItemIds ?? null;
            const key = field as keyof typeof member;
            return ((member as any)[key] ?? null) as string | string[] | null;
        }
        if (path === "dbRefs.members.avId") return next.dbRefs.members?.avId ?? null;
        if (path === "dbRefs.members.avBlockId") return next.dbRefs.members?.avBlockId ?? null;
        return undefined;
    };

    const writePath = (path: string, value: string | string[] | null): boolean => {
        const parsed = parseMemberPath(path);
        if (parsed) {
            const { member, field } = parsed;
            if (field === "avRowCreatePending.candidateItemIds") {
                if (!member.avRowCreatePending) return false;
                member.avRowCreatePending = {
                    ...member.avRowCreatePending,
                    candidateItemIds: Array.isArray(value) ? value : value ? [value] : [],
                };
                return true;
            }
            (member as any)[field] = value === null ? undefined : value;
            return true;
        }
        if (path === "dbRefs.members.avId" || path === "dbRefs.members.avBlockId") {
            const key = path.endsWith("avId") ? "avId" : "avBlockId";
            next.dbRefs.members = { ...(next.dbRefs.members ?? {}), [key]: value === null ? undefined : value };
            return true;
        }
        return false;
    };

    for (const change of changes) {
        const current = readPath(change.path);
        if (current === undefined) continue;
        if (JSON.stringify(current) !== JSON.stringify(change.after)) {
            protectedCount += 1;
            continue;
        }
        if (writePath(change.path, change.before)) restored += 1;
    }
    return { settings: next, restored, protectedCount };
}
