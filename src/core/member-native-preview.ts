/**
 * 成员页单源主权（H1b / D2）：原生 AV 变更只读预览，绝不自动改 settings。
 *
 * 成员页为唯一写入口；这里只做两件事：
 *   1) previewNativeMemberChanges：只读比对原生成员 AV 与 settings.members，列出差异；
 *   2) linkNativeMemberRows：用户显式勾选「预览导入」后，仅把同名且尚未关联的成员行
 *      关联到 settings（不改姓名/角色/生日，不自动新建成员）。
 */
import type { Plugin } from "siyuan";
import type { HomeSettings } from "@/types";
import { renderLedgerAll } from "./siyuan";
import { saveSettings } from "./settings";
import { localDateKey } from "./hub/rule";

export interface NativeMemberRow {
    itemID: string;
    name: string;
    summary?: string;
}

export interface NativeMemberChangePreview {
    avId?: string;
    liveRows: NativeMemberRow[];
    /** 已在 settings 中关联的活行 */
    matched: number;
    /** 活行在 settings 里没有关联：可按姓名安全预览导入的部分 */
    unlinked: NativeMemberRow[];
    /** settings 关联的行在原生 AV 中已不存在（不自动清空，仅提示） */
    missing: Array<{ memberId: string; memberName: string; avItemId: string }>;
    /** settings 关联存在、但原生姓名与 settings 姓名不同 */
    renamed: Array<{ memberId: string; memberName: string; liveName: string; avItemId: string }>;
    /** 原生新增且 settings 里无同名成员（需用户到成员页显式新建） */
    nativeOnly: NativeMemberRow[];
    error?: string;
}

function normalizeName(name: string | undefined | null): string {
    return String(name ?? "").trim().replace(/\s+/g, " ");
}

function cellText(cell: any): string {
    return String(cell?.block?.content ?? cell?.text?.content ?? "").trim();
}

/** 只读预览：不写任何数据。 */
export async function previewNativeMemberChanges(plugin: Plugin): Promise<NativeMemberChangePreview> {
    const settings = (plugin as any)?.settings as HomeSettings | undefined;
    const ref = settings?.dbRefs?.members;
    const empty: NativeMemberChangePreview = {
        avId: ref?.avId,
        liveRows: [],
        matched: 0,
        unlinked: [],
        missing: [],
        renamed: [],
        nativeOnly: [],
    };
    if (!ref?.avId) return { ...empty, error: "成员台账尚未初始化" };
    let read;
    try {
        read = await renderLedgerAll(ref.avId, 200, ref.avBlockId ? { blockID: ref.avBlockId } : undefined);
    } catch (error) {
        return { ...empty, error: error instanceof Error ? error.message : String(error) };
    }
    if (!read.complete) return { ...empty, error: "原生成员表未完整读取，已跳过预览（不自动导入）" };

    const nameKey = ref.columns?.name;
    const roleKey = ref.columns?.role;
    const birthdayKey = ref.columns?.birthday;
    const liveRows: NativeMemberRow[] = read.rows.map((row) => {
        const name = nameKey ? cellText(row.cells?.[nameKey]) : "";
        const parts: string[] = [];
        if (roleKey) {
            const cell = row.cells?.[roleKey];
            const value = cell?.mSelect?.[0]?.content ?? cell?.select?.content;
            if (value) parts.push(String(value));
        }
        if (birthdayKey) {
            const cell = row.cells?.[birthdayKey];
            if (cell?.date?.isNotEmpty) {
                const ms = Number(cell.date.content);
                // 生日以本地零点写入：必须按本地日期读取，toISOString() 在 UTC+8 会提前一天
                if (Number.isFinite(ms)) parts.push(localDateKey(new Date(ms)));
            }
        }
        return { itemID: row.itemID, name: name || "未命名", summary: parts.join(" · ") };
    });

    const members = Array.isArray(settings?.members) ? settings.members : [];
    const liveIds = new Set(liveRows.map((row) => row.itemID));
    const liveById = new Map(liveRows.map((row) => [row.itemID, row]));
    const settingsAvIds = new Set(members.map((member) => member.avItemId).filter(Boolean) as string[]);
    const settingsByName = new Map<string, typeof members>();
    for (const member of members) {
        const key = normalizeName(member.name);
        if (!key) continue;
        settingsByName.set(key, [...(settingsByName.get(key) ?? []), member]);
    }

    const missing: NativeMemberChangePreview["missing"] = [];
    const renamed: NativeMemberChangePreview["renamed"] = [];
    let matched = 0;
    for (const member of members) {
        if (!member.avItemId) continue;
        if (!liveIds.has(member.avItemId)) {
            missing.push({ memberId: member.id, memberName: member.name, avItemId: member.avItemId });
            continue;
        }
        matched += 1;
        const live = liveById.get(member.avItemId);
        if (live && normalizeName(live.name) !== normalizeName(member.name)) {
            renamed.push({ memberId: member.id, memberName: member.name, liveName: live.name, avItemId: member.avItemId });
        }
    }

    const unlinked: NativeMemberRow[] = [];
    const nativeOnly: NativeMemberRow[] = [];
    for (const row of liveRows) {
        if (settingsAvIds.has(row.itemID)) continue;
        const sameName = settingsByName.get(normalizeName(row.name)) ?? [];
        // 同名且当前没有关联（或关联已失效）→ 可安全预览导入；其余是原生新增，需显式新建
        if (sameName.some((member) => !member.avItemId || !liveIds.has(member.avItemId) || member.staleAvItemId)) {
            unlinked.push(row);
        } else {
            nativeOnly.push(row);
        }
    }

    // 原生侧同名但 settings 已有另一条关联：提示为未关联（用户可显式改绑）
    return { avId: ref.avId, liveRows, matched, unlinked, missing, renamed, nativeOnly };
}

/**
 * 用户显式「预览导入」：只按姓名把活行关联到尚未关联/关联失效的同名成员。
 * 幂等；不新建成员、不改姓名角色生日、不动原生 AV。
 */
export async function linkNativeMemberRows(
    plugin: Plugin,
    rowItemIDs: string[],
): Promise<{ linked: number; skipped: number; settings: HomeSettings }> {
    const settings = (plugin as any)?.settings as HomeSettings;
    if (!settings) throw new Error("settings 尚未加载");
    if ((plugin as any)?.runtime?.guestModeActive) throw new Error("访客只读模式运行中，已拦截写入");
    const wanted = new Set((rowItemIDs ?? []).map(String).filter(Boolean));
    if (wanted.size === 0) return { linked: 0, skipped: 0, settings };
    const preview = await previewNativeMemberChanges(plugin);
    if (preview.error) throw new Error(preview.error);
    const liveById = new Map(preview.liveRows.map((row) => [row.itemID, row]));
    const liveIds = new Set(preview.liveRows.map((row) => row.itemID));
    const linkedNames = new Set((settings.members ?? []).filter((member) => member.avItemId && liveIds.has(member.avItemId)).map((member) => normalizeName(member.name)));
    const next: HomeSettings = {
        ...settings,
        members: (settings.members ?? []).map((member) => ({ ...member })),
    };
    let linked = 0;
    let skipped = 0;
    for (const itemID of wanted) {
        const row = liveById.get(itemID);
        if (!row) { skipped += 1; continue; }
        const name = normalizeName(row.name);
        const candidates = next.members.filter((member) =>
            normalizeName(member.name) === name
            && (!member.avItemId || !liveIds.has(member.avItemId)),
        );
        if (candidates.length !== 1 || linkedNames.has(name)) { skipped += 1; continue; }
        const target = candidates[0];
        if (target.avItemId && target.avItemId !== itemID) target.previousAvItemIds = [...new Set([...(target.previousAvItemIds ?? []), target.avItemId])];
        target.avItemId = itemID;
        target.staleAvItemId = undefined;
        target.syncError = undefined;
        linkedNames.add(name);
        linked += 1;
    }
    if (linked > 0) {
        await saveSettings(plugin as any, next);
        (plugin as any).settings = next;
    }
    return { linked, skipped, settings: next };
}
