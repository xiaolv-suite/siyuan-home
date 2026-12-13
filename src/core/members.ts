/**
 * 成员数据访问层（A4/D04/D05/D06）：settings.members 为主数据引用，members 台账行为思源侧档案。
 * 所有 av 写入经本 DAL：设置页保存走 syncMembersToAv、成员页走 add/update/remove。
 * - 按 avItemId 精确写回（同名不误写他人）；无关联行时补建或回填；
 * - 支持清空生日等字段；AV 写失败记入 member.syncError（可见可重试，不阻断其他成员）；
 * - 成员删除仅移除引用（台账行保留，33 引用完整性：悬空引用显示"未指定成员"）。
 */
import type { Plugin } from "siyuan";
import type { FamilyMember, HomeSettings, DbRef, MemberRowCreatePending } from "@/types";
import { addDetachedRow, newSiYuanId, setCellResilient, renderLedgerAll, RowIdentityPendingError } from "./siyuan";
import { saveSettings, errText } from "./settings";
import { selectCellValue, blockCellValue } from "./avcell";
import { lunarToSolarSync } from "./hub/lunar-lazy";
import { findLedgerRowReferences, formatLedgerReferenceSummary, type LedgerRowReferenceHit } from "./trash";

export function colMsToLocalDate(ms?: number): string | undefined {
    if (!ms) return undefined;
    const d = new Date(ms);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function birthdayToAvMs(birthday?: string, lunarBirthday?: boolean, lunarLeap?: boolean): number | undefined {
    if (!birthday) return undefined;
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(birthday.trim());
    if (match) {
        const y = Number(match[1]);
        const m = Number(match[2]);
        const day = Number(match[3]);
        const d = new Date(y, m - 1, day);
        if (d.getFullYear() === y && d.getMonth() === m - 1 && d.getDate() === day) {
            return d.getTime();
        }
        if (lunarBirthday && m >= 1 && m <= 12 && day >= 1 && day <= 30) {
            const solar = (lunarLeap ? lunarToSolarSync(y, -m, day) : null) ?? lunarToSolarSync(y, m, day);
            if (solar) return solar.getTime();
        }
        return undefined;
    }
    const fallback = new Date(`${birthday}T00:00:00`);
    return Number.isFinite(fallback.getTime()) ? fallback.getTime() : undefined;
}

/** Serialize member writes per plugin.  Settings and the members AV are a
 * small two-store transaction; concurrent dialogs must not interleave their
 * read/modify/write cycles and lose a sibling update. */
const memberWriteChains = new WeakMap<object, Promise<unknown>>();
function enqueueMemberWrite<T>(plugin: Plugin, run: () => Promise<T>): Promise<T> {
    const previous = memberWriteChains.get(plugin) ?? Promise.resolve();
    const next = previous.then(run);
    memberWriteChains.set(plugin, next.catch(() => undefined));
    return next;
}

const GUEST_WRITE_BLOCKED_MSG = "当前处于访客只读模式，已拦截写入操作";

function guardGuestMemberWrite(plugin: unknown): void {
    if ((plugin as { runtime?: { guestModeActive?: boolean } } | undefined)?.runtime?.guestModeActive) {
        throw new Error(GUEST_WRITE_BLOCKED_MSG);
    }
}

function nextMemberNonce(): string {
    try { return crypto.randomUUID(); }
    catch { return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`; }
}

/** 行级写入：主键 name + role/birthday/lunar；生日可清空（D05：清空字段） */
function memberOperationKey(prefix: string, m: FamilyMember, includeNonce = false): string {
    // Member id is stable across a retry; field fingerprint changes when a
    // later edit is intentionally submitted.  Overwrite edits pass includeNonce=true
    // so A->B->A->B edits within 60s never collide with the transport short cache.
    const fingerprint = [m.name.trim(), m.role, m.birthday ?? "", m.lunarBirthday ? "1" : "0", m.lunarLeap ? "1" : "0", m.birthdayInputMode ?? ""].join("|");
    const base = `${prefix}:${encodeURIComponent(m.id)}:${encodeURIComponent(fingerprint)}`;
    return includeNonce ? `${base}:${nextMemberNonce()}` : base;
}

async function writeMemberCells(plugin: any, ref: DbRef, itemID: string, m: FamilyMember, operationKey = memberOperationKey("member", m)): Promise<void> {
    const c = ref.columns ?? {};

    async function setMemberCellWithHeal(colKey: string, val: unknown) {
        if (!c[colKey] && !plugin) return;
        await setCellResilient({
            avID: ref.avId!,
            keyID: c[colKey],
            itemID,
            value: val,
            plugin,
            moduleId: "members",
            colKey,
            ref,
            requestOptions: { idempotencyKey: `${operationKey}:${colKey}`, retries: 1 },
        });
    }

    if (m.name) {
        await setMemberCellWithHeal(
            "name",
            blockCellValue(itemID, m.name, {
                keyID: c["name"],
                ...(m.entityDocId ? { isDetached: false, blockId: m.entityDocId } : {}),
                includeRichNull: true,
            }),
        );
    }
    if (m.role) await setMemberCellWithHeal("role", selectCellValue(m.role));
    const birthdayMs = birthdayToAvMs(m.birthday, m.lunarBirthday, m.lunarLeap);
    if (birthdayMs !== undefined) {
        await setMemberCellWithHeal("birthday", { type: "date", date: { content: birthdayMs, isNotEmpty: true, isNotTime: true } });
    } else {
        await setMemberCellWithHeal("birthday", { type: "date", date: { isNotEmpty: false } });
    }
    await setMemberCellWithHeal("lunar", { type: "checkbox", checkbox: { checked: !!m.lunarBirthday } });
}

function memberFingerprint(m: FamilyMember): MemberRowCreatePending["fingerprint"] {
    return {
        name: m.name.trim(),
        role: m.role,
        ...(m.birthday ? { birthday: m.birthday } : {}),
        lunarBirthday: !!m.lunarBirthday,
        ...(m.lunarLeap ? { lunarLeap: true } : {}),
        ...(m.birthdayInputMode ? { birthdayInputMode: m.birthdayInputMode } : {}),
    };
}

function cellText(row: { cells: Record<string, any> }, key?: string): string {
    if (!key) return "";
    const cell = row.cells[key];
    return String(cell?.text?.content ?? cell?.block?.content ?? "").trim();
}

function matchesFingerprint(row: { cells: Record<string, any> }, columns: Record<string, string> | undefined, fp: MemberRowCreatePending["fingerprint"]): boolean {
    if (!columns?.name || cellText(row, columns.name) !== fp.name) return false;
    if (columns.role) {
        const role = row.cells[columns.role]?.mSelect?.[0]?.content ?? row.cells[columns.role]?.select?.content ?? row.cells[columns.role]?.text?.content;
        if (role !== fp.role) return false;
    }
    if (columns.birthday) {
        const date = row.cells[columns.birthday]?.date;
        const expectedBirthday = colMsToLocalDate(birthdayToAvMs(fp.birthday, fp.lunarBirthday, fp.lunarLeap));
        if (date?.isNotEmpty) {
            const value = colMsToLocalDate(date.content);
            if (value !== expectedBirthday) return false;
        } else if (expectedBirthday) return false;
    }
    if (columns.lunar) {
        const checked = row.cells[columns.lunar]?.checkbox?.checked;
        if (typeof checked === "boolean" && checked !== fp.lunarBirthday) return false;
    }
    return true;
}

interface PendingMemberRowResolution {
    candidates: string[];
    rowId?: string;
}

/** Read back the complete ledger and reconcile an uncertain create. Never guesses among
 * multiple rows and never turns an unresolved create into another create attempt. */
async function resolvePendingMemberRow(ref: DbRef, pending: MemberRowCreatePending): Promise<PendingMemberRowResolution> {
    if (pending.avId !== ref.avId) return { candidates: [] };
    const read = await renderLedgerAll(ref.avId!);
    if (!read.complete) throw new Error("成员台账未完整读取，无法核实行身份");
    const baseline = new Set(pending.baselineItemIds);
    const appeared = read.rows.filter((row) => !baseline.has(row.itemID));
    const matching = appeared.filter((row) => matchesFingerprint(row, ref.columns, pending.fingerprint));
    // A sole new row is uniquely attributable to this pending operation. With
    // concurrent additions, only a unique full member fingerprint is enough.
    if (matching.length === 1) return { candidates: [matching[0].itemID], rowId: matching[0].itemID };
    if (matching.length > 1) return { candidates: matching.map((row) => row.itemID) };
    if (appeared.length === 1 && pending.candidateItemIds.length === 0) {
        return { candidates: [appeared[0].itemID], rowId: appeared[0].itemID };
    }
    return { candidates: pending.candidateItemIds.filter((id) => appeared.some((row) => row.itemID === id)) };
}

async function reconcilePendingMemberRow(plugin: Plugin, settings: HomeSettings, ref: DbRef, m: FamilyMember): Promise<boolean> {
    const pending = m.avRowCreatePending;
    if (!pending) return false;
    const resolution = await resolvePendingMemberRow(ref, pending);
    pending.candidateItemIds = resolution.candidates;
    if (!resolution.rowId) {
        m.syncError = resolution.candidates.length
            ? `成员台账存在多个待确认候选行（${resolution.candidates.length}）`
            : "成员台账新建结果仍待核实；未再次创建行";
        await saveSettings(plugin, settings);
        return false;
    }
    m.avItemId = resolution.rowId;
    m.avRowCreatePending = undefined;
    m.syncError = undefined;
    // Persist the recovered identity before any follow-up cell write.
    await saveSettings(plugin, settings);
    try {
        await writeMemberCells(plugin, ref, resolution.rowId, m, memberOperationKey("member-create", m));
        m.syncError = undefined;
        await saveSettings(plugin, settings);
        return true;
    } catch (error) {
        m.syncError = errText(error);
        await saveSettings(plugin, settings);
        return false;
    }
}

/** 建行并回填 avItemId；失败记 syncError（身份未确认时防重试建行语义由调用方呈现，D02/D05） */
async function createMemberRow(plugin: Plugin, settings: HomeSettings, ref: DbRef, m: FamilyMember): Promise<boolean> {
    if (m.avRowCreatePending) return reconcilePendingMemberRow(plugin, settings, ref, m);
    let read;
    try {
        read = await renderLedgerAll(ref.avId!);
        if (!read.complete) throw new Error("成员台账未完整读取，无法安全新建成员行");
    } catch (e) {
        m.syncError = errText(e);
        return false;
    }
    const pending: MemberRowCreatePending = {
        avId: ref.avId!,
        baselineItemIds: read.rows.map((row) => row.itemID),
        candidateItemIds: [],
        fingerprint: memberFingerprint(m),
        startedAt: new Date().toISOString(),
    };
    m.avRowCreatePending = pending;
    m.syncError = "成员台账行正在创建；若请求结果未知，将先核实，不会重复创建";
    // This marker must reach durable settings before the non-replayable create.
    try { await saveSettings(plugin, settings); }
    catch (error) { m.avRowCreatePending = undefined; m.syncError = errText(error); return false; }
    try {
        const operationKey = memberOperationKey("member-create", m);
        const itemID = await addDetachedRow(ref.avId!, m.name, {
            idempotencyKey: `${operationKey}:row`,
            retries: 0,
            // D02/D05：成员行建行同样注入客户端身份，未知结果只进 pending 对账，
            // 不得按「唯一新增行」认领他人或历史记录。
            rowIdentity: { avID: ref.avId!, desiredItemID: newSiYuanId(), before: [], submitted: false },
        });
        m.avItemId = itemID;
        m.avRowCreatePending = undefined;
        m.syncError = undefined;
        await saveSettings(plugin, settings);
        await writeMemberCells(plugin, ref, itemID, m, operationKey);
        try {
            const { maybeBindNewEntityRow } = await import("./entity-doc-binding");
            const bindRes = await maybeBindNewEntityRow({
                plugin,
                moduleId: "members",
                ref,
                itemID,
                title: m.name,
            });
            if (bindRes.bound && bindRes.docId) {
                m.entityDocId = bindRes.docId;
                await saveSettings(plugin, settings);
            }
        } catch (bindErr) {
            if (bindErr instanceof Error && bindErr.name === "AvEncryptionBoundaryError") {
                m.syncError = errText(bindErr);
                await saveSettings(plugin, settings);
                return false;
            }
        }
        m.syncError = undefined;
        return true;
    } catch (e) {
        if (e instanceof RowIdentityPendingError) {
            pending.candidateItemIds = [...new Set(e.candidates)];
        } else {
            // A definite kernel rejection is safe to retry later; unknown
            // outcomes are wrapped above as RowIdentityPendingError.
            m.avRowCreatePending = undefined;
        }
        m.syncError = errText(e);
        try { await saveSettings(plugin, settings); } catch { /* keep the in-memory pending marker */ }
        return false;
    }
}

export async function addMember(plugin: Plugin, settings: HomeSettings, member: FamilyMember): Promise<void> {
    guardGuestMemberWrite(plugin);
    return enqueueMemberWrite(plugin, async () => {
        // A stable member id is the operation identity. Replaying a timed-out
        // submit cannot append another settings record and can resume any AV
        // sync that stopped after the row identity had already been saved.
        const previous = settings.members;
        if (!previous.some((m) => m.id === member.id)) settings.members = [...previous, member];
        try {
            await saveSettings(plugin, settings);
        } catch (error) {
            settings.members = previous;
            throw error;
        }
        let ref = settings.dbRefs.members;
        if (!ref?.avId && typeof (plugin as any).repairModule === "function") {
            try { await (plugin as any).repairModule("members"); } catch { /* soft */ }
            ref = settings.dbRefs.members;
        }
        const currentMember = settings.members.find((m) => m.id === member.id) ?? member;
        if (ref?.avId && ref.columns) {
            if (!currentMember.avItemId) {
                await createMemberRow(plugin, settings, ref, currentMember); // 失败不阻断：设置侧已生效，syncError 可见可重试
            } else if (currentMember.syncError) {
                try {
                    await writeMemberCells(plugin, ref, currentMember.avItemId, currentMember, memberOperationKey("member-create", currentMember));
                    currentMember.syncError = undefined;
                } catch (error) {
                    currentMember.syncError = errText(error);
                }
            }
            await saveSettings(plugin, settings);
        }
    });
}

/** 编辑成员（D05）：设置侧为准；有 avItemId → 精确写回（含改名）；无 → 补建关联行 */
export async function updateMember(plugin: Plugin, settings: HomeSettings, member: FamilyMember): Promise<void> {
    guardGuestMemberWrite(plugin);
    return enqueueMemberWrite(plugin, async () => {
        const previous = settings.members;
        if (!previous.some((m) => m.id === member.id)) throw new Error("member not found");
        settings.members = previous.map((m) => (m.id === member.id ? member : m));
        try {
            await saveSettings(plugin, settings);
        } catch (error) {
            settings.members = previous;
            throw error;
        }
        let ref = settings.dbRefs.members;
        if (!ref?.avId && typeof (plugin as any).repairModule === "function") {
            try { await (plugin as any).repairModule("members"); } catch { /* soft */ }
            ref = settings.dbRefs.members;
        }
        if (!ref?.avId || !ref.columns) return;
        const target = settings.members.find((m) => m.id === member.id)!;
        if (target.avItemId) {
            try {
                await writeMemberCells(plugin, ref, target.avItemId, target, memberOperationKey("member-update", target, true));
                target.syncError = undefined;
            } catch (e) {
                target.syncError = errText(e);
            }
        } else {
            await createMemberRow(plugin, settings, ref, target);
        }
        await saveSettings(plugin, settings);
    });
}

/** 成员显示排序（17 组/197 波：网格拖拽）：仅重排 settings.members（台账行序不动，行序无显示语义）。
 * orderedIds 未覆盖的成员（并发新增等）按原相对顺序附尾，不丢人。 */
export async function reorderMembers(plugin: Plugin, settings: HomeSettings, orderedIds: string[]): Promise<void> {
    guardGuestMemberWrite(plugin);
    return enqueueMemberWrite(plugin, async () => {
        const rank = new Map(orderedIds.map((id, i) => [id, i]));
        const previous = settings.members;
        settings.members = [...previous].sort((a, b) =>
            (rank.get(a.id) ?? orderedIds.length) - (rank.get(b.id) ?? orderedIds.length));
        try { await saveSettings(plugin, settings); }
        catch (error) { settings.members = previous; throw error; }
    });
}

/** 删除成员：仅移除设置侧引用（台账行保留） */
export async function removeMember(plugin: Plugin, settings: HomeSettings, id: string): Promise<void> {
    guardGuestMemberWrite(plugin);
    return enqueueMemberWrite(plugin, async () => {
        const previous = settings.members;
        settings.members = previous.filter((m) => m.id !== id);
        if (settings.members.length === previous.length) return;
        try { await saveSettings(plugin, settings); }
        catch (error) { settings.members = previous; throw error; }
    });
}

function memberChanged(a: FamilyMember, b: FamilyMember): boolean {
    return a.name !== b.name
        || a.role !== b.role
        || (a.birthday ?? "") !== (b.birthday ?? "")
        || !!a.lunarBirthday !== !!b.lunarBirthday
        || !!a.lunarLeap !== !!b.lunarLeap
        || (a.birthdayInputMode ?? "") !== (b.birthdayInputMode ?? "");
}

export interface MemberSyncReport {
    created: number;
    updated: number;
    failed: string[];
}

/**
 * 设置页保存后的差异同步（D05 统一双写）：与保存前的成员快照比对，
 * 新增建行、变更写回、删除仅设置侧（行保留）。逐成员容错，失败进报告与 syncError。
 */
export async function syncMembersToAv(
    plugin: Plugin,
    settings: HomeSettings,
    prev: FamilyMember[],
): Promise<MemberSyncReport> {
    const ref = settings.dbRefs.members;
    const report: MemberSyncReport = { created: 0, updated: 0, failed: [] };
    if (!ref?.avId || !ref.columns) return report; // 未建库：仅设置侧生效（原语义）
    const prevById = new Map(prev.map((m) => [m.id, m]));
    let dirty = false;
    for (const m of settings.members) {
        const before = prevById.get(m.id);
        try {
            if (m.avRowCreatePending) {
                if (await createMemberRow(plugin, settings, ref, m)) report.created++;
                else report.failed.push(m.name);
            } else if (!before) {
                if (!m.avItemId && (await createMemberRow(plugin, settings, ref, m))) report.created++;
                else if (!m.avItemId) report.failed.push(m.name);
            } else if (memberChanged(before, m)) {
                if (m.avItemId) {
                    await writeMemberCells(plugin, ref, m.avItemId, m, memberOperationKey("member-sync", m, true));
                    m.syncError = undefined;
                    report.updated++;
                } else if (await createMemberRow(plugin, settings, ref, m)) {
                    report.created++;
                } else {
                    report.failed.push(m.name);
                }
            }
        } catch (e) {
            m.syncError = errText(e);
            report.failed.push(m.name);
        }
        if ((m.syncError ?? undefined) !== (before?.syncError ?? undefined)) dirty = true;
    }
    if (report.created > 0 || report.updated > 0 || dirty) await saveSettings(plugin, settings);
    return report;
}

export interface AmbiguousCandidate {
    id: string;
    /** 候选行区分信息（角色·生日等，可空串）——同名候选之间用户靠它辨认（D06 收尾） */
    summary: string;
}

export interface BackfillResult {
    linked: string[];
    unmatched: string[];
    /** 同名多候选：不自动回填，附候选明细供人工选择对话框（D06） */
    ambiguous: { memberId: string; member: string; candidates: AmbiguousCandidate[] }[];
    /** 已有 avItemId 但台账行已不存在：清除关联并报告（D06） */
    stale: string[];
}

/**
 * 老成员关联回填（诊断区工具，D06）：按姓名主键匹配 members 库行。
 * - 唯一候选才自动回填；同名多候选进 ambiguous 不静默共用行；
 * - 已有 avItemId 也验证行存在，失效则清除关联（stale）；
 * - 重复运行不新增成员、不产生重复关联。
 */
export async function backfillMemberLinks(
    plugin: Plugin,
    settings: HomeSettings,
): Promise<BackfillResult> {
    const ref = settings.dbRefs.members;
    const empty: BackfillResult = { linked: [], unmatched: [], ambiguous: [], stale: [] };
    if (!ref?.avId || !ref.columns?.name) return empty;
    const ledger = await renderLedgerAll(ref.avId);
    if (!ledger.complete) throw new Error("成员台账未完整读取，不能安全回填关联");
    const { rows } = ledger;
    const nameKey = ref.columns.name;
    // D06 收尾：候选行区分摘要（角色/生日——ref.columns 里有才显示，缺失留空串）
    const roleKey = ref.columns.role;
    const birthdayKey = ref.columns.birthday;
    const summaryOf = (rowItemID: string): string => {
        const r = rows.find((x) => x.itemID === rowItemID);
        if (!r) return "";
        const parts: string[] = [];
        if (roleKey) {
            const v = r.cells[roleKey];
            const s = v?.mSelect?.[0]?.content ?? v?.select?.content ?? v?.text?.content ?? "";
            if (s) parts.push(s);
        }
        if (birthdayKey) {
            const v = r.cells[birthdayKey];
            const d = v?.date?.isNotEmpty ? colMsToLocalDate(v.date.content) : undefined;
            if (d) parts.push(d);
        }
        return parts.join(" · ");
    };
    const byName = new Map<string, string[]>();
    const rowIds = new Set(rows.map((r) => r.itemID));
    for (const r of rows) {
        const v = r.cells[nameKey];
        const name = (v?.text?.content ?? v?.block?.content ?? "").trim();
        if (!name) continue;
        byName.set(name, [...(byName.get(name) ?? []), r.itemID]);
    }
    const result: BackfillResult = empty;
    let dirty = false;
    for (const m of settings.members) {
        if (m.avRowCreatePending) {
            try {
                const resolution = await resolvePendingMemberRow(ref, m.avRowCreatePending);
                const nextCandidates = [...new Set(resolution.candidates)];
                if (JSON.stringify(nextCandidates) !== JSON.stringify(m.avRowCreatePending.candidateItemIds)) {
                    m.avRowCreatePending.candidateItemIds = nextCandidates;
                    dirty = true;
                }
                if (resolution.rowId) {
                    m.avItemId = resolution.rowId;
                    m.avRowCreatePending = undefined;
                    m.syncError = undefined;
                    result.linked.push(m.name);
                    dirty = true;
                } else if (nextCandidates.length > 1) {
                    m.syncError = `成员台账存在多个待确认候选行（${nextCandidates.length}）`;
                    result.ambiguous.push({
                        memberId: m.id,
                        member: m.name,
                        candidates: nextCandidates.map((id) => ({ id, summary: summaryOf(id) })),
                    });
                    dirty = true;
                } else {
                    m.syncError = "成员台账新建结果仍待核实；未再次创建行";
                    result.unmatched.push(m.name);
                    dirty = true;
                }
            } catch (error) {
                m.syncError = errText(error);
                result.unmatched.push(m.name);
                dirty = true;
            }
            continue;
        }
        if (m.avItemId) {
            if (!rowIds.has(m.avItemId)) {
                // H1a：失效关联不静默清空，保留原 ID 并标记，等用户显式「重新关联」或清除
                m.staleAvItemId = m.avItemId;
                m.syncError = "ledger row missing";
                result.stale.push(m.name);
                dirty = true;
            } else if (m.staleAvItemId) {
                m.staleAvItemId = undefined;
                dirty = true;
            }
            continue;
        }
        const cands = byName.get(m.name.trim()) ?? [];
        if (cands.length === 1) {
            m.avItemId = cands[0];
            m.staleAvItemId = undefined;
            m.syncError = undefined;
            result.linked.push(m.name);
            dirty = true;
        } else if (cands.length > 1) {
            result.ambiguous.push({
                memberId: m.id,
                member: m.name,
                candidates: cands.map((id) => ({ id, summary: summaryOf(id) })),
            });
        } else {
            result.unmatched.push(m.name);
        }
    }
    if (dirty) await saveSettings(plugin, settings);
    return result;
}

export interface MemberAvLinkValidation {
    ok: boolean;
    ids: string[];
    /** 校验后可安全写入的成员行 ID（失效项按姓名唯一解析后替换） */
    validIds: string[];
    /** 失效 ID → 按姓名重新解析出的有效行 ID */
    resolved: Array<{ from: string; to: string; memberName: string }>;
    /** 无法解析的失效 ID（含成员名，便于提示） */
    invalid: string[];
    error?: string;
}

/**
 * 写入前校验成员 relation 目标（H1a）：
 * 每个 avItemId 必须存在于当前成员 AV（settings.dbRefs.members）。
 * 失效项只按「唯一同名成员行」解析；仍无法唯一确定时明确报错（调用方必须阻止写入），
 * 绝不把失效 ID 写进 26 张台账。
 */
export async function validateMemberAvLinks(plugin: any, ids: string[]): Promise<MemberAvLinkValidation> {
    const unique = Array.from(new Set((Array.isArray(ids) ? ids : []).map(String).filter(Boolean)));
    const base: MemberAvLinkValidation = { ok: true, ids: unique, validIds: [], resolved: [], invalid: [] };
    if (unique.length === 0) return base;

    const ref = plugin?.settings?.dbRefs?.members;
    if (!ref?.avId) {
        return { ...base, ok: false, error: "成员台账尚未初始化，已阻止写入成员关联（请先完成成员建库）" };
    }
    let read;
    try {
        read = await renderLedgerAll(ref.avId, 200, ref.avBlockId ? { blockID: ref.avBlockId } : undefined);
    } catch (error) {
        return { ...base, ok: false, error: `成员台账读取失败，已阻止写入成员关联：${errText(error)}` };
    }
    if (!read.complete) {
        return { ...base, ok: false, error: "成员台账未完整读取，已阻止写入成员关联" };
    }

    const live = new Set(read.rows.map((row) => row.itemID));
    const nameKey = ref.columns?.name;
    const byName = new Map<string, string[]>();
    if (nameKey) {
        for (const row of read.rows) {
            const name = cellText(row, nameKey);
            if (!name) continue;
            byName.set(name, [...(byName.get(name) ?? []), row.itemID]);
        }
    }
    const members: FamilyMember[] = Array.isArray(plugin?.settings?.members) ? plugin.settings.members : [];
    const validIds: string[] = [];
    const resolved: MemberAvLinkValidation["resolved"] = [];
    const invalid: string[] = [];

    for (const id of unique) {
        if (live.has(id)) {
            if (!validIds.includes(id)) validIds.push(id);
            continue;
        }
        const linked = members.filter((m) => m.avItemId === id || m.staleAvItemId === id);
        const memberName = linked.length === 1 ? String(linked[0].name ?? "").trim() : "";
        const candidates = memberName ? (byName.get(memberName) ?? []) : [];
        if (candidates.length === 1) {
            if (!validIds.includes(candidates[0])) validIds.push(candidates[0]);
            resolved.push({ from: id, to: candidates[0], memberName });
        } else {
            invalid.push(memberName ? `${memberName}（${id}）` : id);
        }
    }

    if (invalid.length > 0) {
        return {
            ...base,
            ok: false,
            validIds,
            resolved,
            invalid,
            error: `成员关联已失效且无法按姓名唯一解析：${invalid.join("、")}；已阻止写入，请到成员设置页重新关联后再保存`,
        };
    }
    return { ...base, ok: true, validIds, resolved };
}

const STALE_MEMBER_LINK_MESSAGE = "成员台账行已失效；请在成员设置页点「重新关联」或「清除失效关联」";

/** 显式「重新关联」：按成员姓名在成员台账中唯一匹配后恢复关联（不自动清空原 ID）。 */
export async function relinkStaleMember(
    plugin: Plugin,
    settings: HomeSettings,
    memberId: string,
): Promise<{
    ok: boolean;
    avItemId?: string;
    candidateId?: string;
    candidates?: AmbiguousCandidate[];
    /** 旧行 ID 仍被其它业务台账引用时的影响面（命中则本次不改绑） */
    references?: LedgerRowReferenceHit[];
    readErrors?: string[];
    previousAvItemIds?: string[];
    error?: string;
}> {
    guardGuestMemberWrite(plugin);
    return enqueueMemberWrite(plugin, async () => {
        const ref = settings.dbRefs.members;
        const target = settings.members.find((m) => m.id === memberId);
        if (!target) return { ok: false, error: "member not found" };
        if (!ref?.avId) return { ok: false, error: "成员台账尚未初始化" };
        const ledger = await renderLedgerAll(ref.avId, 200, ref.avBlockId ? { blockID: ref.avBlockId } : undefined);
        if (!ledger.complete) return { ok: false, error: "成员台账未完整读取，暂不能重新关联" };
        const nameKey = ref.columns?.name;
        const name = target.name.trim();
        const candidates = nameKey
            ? ledger.rows.filter((row) => cellText(row, nameKey) === name).map((row) => row.itemID)
            : [];
        if (candidates.length === 0) {
            return { ok: false, error: `成员台账中未找到同名行「${name}」` };
        }
        if (candidates.length > 1) {
            const roleKey = ref.columns?.role;
            const birthdayKey = ref.columns?.birthday;
            return {
                ok: false,
                error: `成员台账存在多个同名行（${candidates.length}），请到台账中确认后再关联`,
                candidates: candidates.map((id) => {
                    const row = ledger.rows.find((r) => r.itemID === id);
                    const parts: string[] = [];
                    if (row && roleKey) {
                        const v = row.cells[roleKey];
                        const role = v?.mSelect?.[0]?.content ?? v?.select?.content ?? v?.text?.content ?? "";
                        if (role) parts.push(String(role));
                    }
                    if (row && birthdayKey) {
                        const v = row.cells[birthdayKey];
                        const d = v?.date?.isNotEmpty ? colMsToLocalDate(v.date.content) : undefined;
                        if (d) parts.push(d);
                    }
                    return { id, summary: parts.join(" · ") };
                }),
            };
        }
        const oldId = target.avItemId;
        if (oldId && oldId !== candidates[0]) {
            // 旧指针绝不静默丢弃：先记入历史，再查它是否仍被其它台账引用
            const previous = new Set(target.previousAvItemIds ?? []);
            previous.add(oldId);
            target.previousAvItemIds = Array.from(previous);

            const scan = await findLedgerRowReferences(plugin, [oldId], {
                targetModuleId: "members",
                includeMemberSettings: false,
            });
            if (scan.hits.length > 0 || scan.readErrors.length > 0) {
                const summary = formatLedgerReferenceSummary(scan.hits, scan.readErrors);
                target.syncError = `旧关联仍被引用：${summary}`;
                await saveSettings(plugin, settings);
                return {
                    ok: false,
                    avItemId: oldId,
                    candidateId: candidates[0],
                    references: scan.hits,
                    readErrors: scan.readErrors,
                    previousAvItemIds: target.previousAvItemIds,
                    error: `旧关联仍被 ${summary} 引用，未改绑（旧指针已保留；请先处理这些引用）`,
                };
            }
        }
        target.avItemId = candidates[0];
        if (!target.staleAvItemId || target.staleAvItemId === oldId) target.staleAvItemId = undefined;
        target.syncError = undefined;
        await saveSettings(plugin, settings);
        return { ok: true, avItemId: candidates[0], previousAvItemIds: target.previousAvItemIds };
    });
}

/** 显式「清除失效关联」：只有用户操作才把失效 avItemId 清空（H1a 不静默清）。 */
export async function clearStaleMemberLink(plugin: Plugin, settings: HomeSettings, memberId: string): Promise<boolean> {
    guardGuestMemberWrite(plugin);
    return enqueueMemberWrite(plugin, async () => {
        const target = settings.members.find((m) => m.id === memberId);
        if (!target || !target.staleAvItemId) return false;
        target.avItemId = undefined;
        target.staleAvItemId = undefined;
        target.syncError = undefined;
        await saveSettings(plugin, settings);
        return true;
    });
}

export { STALE_MEMBER_LINK_MESSAGE };

export interface ReassignOptions {
    /** 来源成员的 avItemId；或者 "unassigned" / undefined 表示改派未指定成员或失效成员的行 */
    fromAvItemId?: string | "unassigned";
    /** 目标成员的 avItemId（必填） */
    toAvItemId: string;
    /** 限制改派的模块列表，不传则遍历全部已启用且带有 member 列的模块 */
    moduleIds?: string[];
}

export interface ReassignResult {
    /** 成功更新的行数 */
    updated: number;
    /** 涉及更新的模块 */
    modules: string[];
    /** 失败的行记录详情 */
    failures: Array<{ moduleId: string; rowId: string; error: string }>;
}

/**
 * 批量改派台账行的责任成员（§15 引用完整性）：
 * 遍历启用模块，查找 relation 成员引用为 fromAvItemId（或悬空/未指定）的行，
 * 将其 member relation 列值批量重定向至 toAvItemId。
 */
export async function reassignMemberRows(
    plugin: Plugin,
    settings: HomeSettings,
    options: ReassignOptions,
): Promise<ReassignResult> {
    guardGuestMemberWrite(plugin);
    return enqueueMemberWrite(plugin, async () => {
        const reassignNonce = nextMemberNonce();
        const { fromAvItemId, toAvItemId, moduleIds } = options;
        const result: ReassignResult = { updated: 0, modules: [], failures: [] };
        if (!toAvItemId) return result;

        const targetModules = moduleIds ?? settings.enabledModules;
        const touchedModules = new Set<string>();

        for (const moduleId of targetModules) {
            if (moduleId === "members") continue;
            const ref = settings.dbRefs[moduleId];
            const memberKey = ref?.columns?.member;
            if (!ref?.avId || !memberKey) continue;

            try {
                const all = await renderLedgerAll(ref.avId);
                if (!all.rows || all.rows.length === 0) continue;

                for (const row of all.rows) {
                    const cell = row.cells[memberKey];
                    const blockIDs: string[] | undefined = cell?.relation?.blockIDs;
                    const currentBlockId = blockIDs && blockIDs.length > 0 ? blockIDs[0] : undefined;

                    let matches = false;
                    if (!fromAvItemId || fromAvItemId === "unassigned") {
                        // 匹配未指定成员或当前关联块 ID 已不存在于有效成员中
                        matches = !currentBlockId || !settings.members.some((m) => m.avItemId === currentBlockId);
                    } else {
                        matches = currentBlockId === fromAvItemId;
                    }

                    if (matches && currentBlockId !== toAvItemId) {
                        try {
                            await setCellResilient({
                                avID: ref.avId,
                                keyID: memberKey,
                                itemID: row.itemID,
                                value: {
                                    type: "relation",
                                    relation: { blockIDs: [toAvItemId] },
                                },
                                plugin,
                                moduleId,
                                colKey: "member",
                                ref,
                                requestOptions: {
                                    idempotencyKey: `reassign:${ref.avId}:${memberKey}:${row.itemID}:${toAvItemId}:${reassignNonce}`,
                                    retries: 1,
                                },
                            });
                            result.updated++;
                            touchedModules.add(moduleId);
                        } catch (err) {
                            result.failures.push({
                                moduleId,
                                rowId: row.itemID,
                                error: err instanceof Error ? err.message : String(err),
                            });
                        }
                    }
                }
            } catch (err) {
                result.failures.push({
                    moduleId,
                    rowId: "",
                    error: err instanceof Error ? err.message : String(err),
                });
            }
        }

        result.modules = Array.from(touchedModules);
        return result;
    });
}

export function parseMemberIdList(val: unknown): string[] {
    if (Array.isArray(val)) return val.map(String).filter(Boolean);
    if (typeof val === "string" && val) return val.includes(",") ? val.split(",").map((s) => s.trim()).filter(Boolean) : [val.trim()];
    return [];
}

export interface MemberChipsOptions {
    members?: Array<{ id: string; name: string; avItemId?: string }>;
    value: unknown;
    disabled?: boolean;
    useAvItemId?: boolean;
    allText?: string;
    id?: string;
    onChange: (val: string | string[]) => void;
}

export function memberChips(node: HTMLElement, options: MemberChipsOptions) {
    let opts = options;
    let selected: string[] = parseMemberIdList(opts.value);
    const render = () => {
        node.replaceChildren();
        node.className = "lv-pill-chips lv-member-multichips";
        const members = (opts.members ?? []).filter((m) => Boolean(opts.useAvItemId ? m.avItemId : m.id));
        const allIds = members.map((m) => (opts.useAvItemId ? m.avItemId! : m.id));
        const isAll = allIds.length > 0 && allIds.every((id) => selected.includes(id));

        // 先更新内部选中集合并重渲染，再回调全量数组：点击应立即高亮，且连续点多人的回调不能基于过期闭包。
        const commit = (next: string[]) => {
            selected = Array.from(new Set(next.map(String).filter(Boolean)));
            render();
            opts.onChange([...selected]);
        };

        const btn = (text: string, active: boolean, onClick: () => void) => {
            const b = document.createElement("button");
            b.type = "button";
            b.className = `b3-chip lv-pill-chip ${active ? "b3-chip--primary" : "b3-chip--secondary"}`;
            b.textContent = text;
            b.disabled = Boolean(opts.disabled);
            b.onclick = onClick;
            node.appendChild(b);
        };

        btn(`👨‍👩‍👧‍👦 ${opts.allText || "一家人一起"}`, isAll, () => commit(isAll ? [] : allIds));
        for (const m of members) {
            const mid = opts.useAvItemId ? m.avItemId! : m.id;
            const sel = selected.includes(mid);
            btn(`${sel ? "✓ " : ""}${m.name}`, sel, () => {
                commit(sel ? selected.filter((x) => x !== mid) : [...selected, mid]);
            });
        }

        if (opts.id) {
            const selectEl = document.createElement("select");
            selectEl.id = opts.id;
            selectEl.className = "b3-select lv-mt-4";
            selectEl.disabled = Boolean(opts.disabled);
            selectEl.add(new Option("全部", ""));
            for (const m of members) {
                const mid = opts.useAvItemId ? m.avItemId! : m.id;
                selectEl.add(new Option(m.name, mid, false, selected.includes(mid)));
            }
            selectEl.onchange = () => commit(selectEl.value ? [selectEl.value] : []);
            node.appendChild(selectEl);
        }
    };
    render();
    return {
        update(next: MemberChipsOptions) {
            opts = next;
            selected = parseMemberIdList(next.value);
            render();
        },
        destroy() { node.replaceChildren(); },
    };
}

