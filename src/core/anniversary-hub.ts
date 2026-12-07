/**
 * 重要日子（生日 / 家庭纪念日 / 人脉只读纪念日）的纯投影层。
 * 只做字段归一、阶段判定、去重与排序；不读写存储、不调用内核。
 */
import type {
    AnniversaryRelation,
    FamilyAnniversary,
    FamilyMember,
    HomeSettings,
    Reminder,
} from "@/types";
import type { ContactsPerson, ContactsUpcomingAnniversary } from "@/libs/ecosystem-bridge-kit";
import { nextLunarAnniversarySync } from "@/core/hub/lunar-lazy";

export type AnniversaryGroup = AnniversaryRelation;
export type AnniversarySource = "member" | "family" | "contact";
export type AnniversaryFilter = "all" | AnniversaryGroup;

export interface AnniversaryEntry {
    id: string;
    source: AnniversarySource;
    /** 展示的主名称：成员名 / 纪念日标题 / 联系人名 */
    name: string;
    /** 事件类型文案键：生日 / 纪念日 */
    titleKey: "anniv.birthday" | "anniv.anniversary";
    group: AnniversaryGroup;
    kind: "birthday" | "anniversary";
    nextDateKey: string;
    daysUntil: number;
    isLunar: boolean;
    lunarLeap: boolean;
    leadStages: number[];
    muted: boolean;
    note?: string;
    personDocId?: string;
    memberId?: string;
    familyId?: string;
    yearsCount?: number;
    /** 人脉只读摘要（第 2 期礼物偏好接入后可直接展示） */
    gift?: { likes?: string; sizes?: string; avoid?: string };
}

export const DEFAULT_ANNIVERSARY_STAGES: readonly number[] = [30, 14, 7, 1];

/** 多档节奏：只保留 1..365 的整数，去重降序；空值回退默认。 */
export function normalizeAnniversaryStages(raw: unknown, fallback: readonly number[] = DEFAULT_ANNIVERSARY_STAGES): number[] {
    const values = Array.isArray(raw) ? raw : [];
    const out = Array.from(new Set(values
        .map((n) => Number(n))
        .filter((n) => Number.isFinite(n) && n >= 1 && n <= 365)
        .map((n) => Math.floor(n))))
        .sort((a, b) => b - a)
        .slice(0, 8);
    return out.length ? out : [...fallback];
}

export function contactDocIdFromSnapshot(raw?: string): string | undefined {
    if (!raw) return undefined;
    const match = /^(.*?)\s*\[([^\]]+)\]\s*$/.exec(raw.trim());
    return match?.[2]?.trim() || undefined;
}

function yearOf(key: string): number {
    const match = /^(\d{4})/.exec(key);
    return match ? Number(match[1]) : 0;
}

function normalizedName(raw: string): string {
    return String(raw || "")
        .replace(/的生日$/, "")
        .replace(/\s+/g, "")
        .toLowerCase();
}

/**
 * 事件身份：生日只按人+日期合并；纪念日还要带规范化事件标题，
 * 否则同一联系人在同一天的多个纪念日会互相吞掉。
 */
function eventKey(entry: AnniversaryEntry): string {
    if (entry.kind === "birthday") return "";
    if (entry.source === "contact") return normalizedName(entry.note || "");
    return normalizedName(entry.name);
}

function entryKeys(entry: AnniversaryEntry): string[] {
    const event = eventKey(entry);
    const keys = [`name:${normalizedName(entry.name)}|${entry.kind}|${entry.nextDateKey}|${event}`];
    if (entry.personDocId) keys.unshift(`person:${entry.personDocId}|${entry.kind}|${entry.nextDateKey}|${event}`);
    return keys;
}

/** 生日 / 家庭纪念日 / 人脉纪念日合并去重；同一个人只保留一条，联系人摘要并入家庭条目。 */
export function dedupeAnniversaryEntries(entries: readonly AnniversaryEntry[]): AnniversaryEntry[] {
    const priority: Record<AnniversarySource, number> = { member: 3, family: 2, contact: 1 };
    const ordered = [...entries].sort((a, b) => priority[b.source] - priority[a.source] || a.daysUntil - b.daysUntil);
    const byKey = new Map<string, AnniversaryEntry>();
    const unique: AnniversaryEntry[] = [];
    for (const entry of ordered) {
        const keys = entryKeys(entry);
        const existing = keys.map((key) => byKey.get(key)).find(Boolean);
        if (!existing) {
            const stored = {...entry};
            unique.push(stored);
            for (const key of keys) byKey.set(key, stored);
            continue;
        }
        // 家庭条目优先，但补上人脉只读摘要/文档 ID，避免“有联系人却看不到摘要”。
        if (!existing.personDocId && entry.personDocId) existing.personDocId = entry.personDocId;
        if (!existing.gift && entry.gift) existing.gift = entry.gift;
        if (!existing.note && entry.note) existing.note = entry.note;
        for (const key of keys) if (!byKey.has(key)) byKey.set(key, existing);
    }
    return unique.sort((a, b) => a.daysUntil - b.daysUntil || a.name.localeCompare(b.name, "zh-CN"));
}

function dateKey(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function daysBetween(from: Date, to: Date): number {
    const a = Date.UTC(from.getFullYear(), from.getMonth(), from.getDate());
    const b = Date.UTC(to.getFullYear(), to.getMonth(), to.getDate());
    return Math.round((b - a) / 86_400_000);
}

/** 没有扫描提醒时（如用户静音、或下一次在 30 天外）仍为二级页计算下一次发生日。 */
function fallbackOccurrence(anchor: string, lunar: boolean, leap: boolean, today: Date): {key: string; days: number; year: number} | null {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(anchor || "").trim());
    if (!match) return null;
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (lunar) {
        const next = nextLunarAnniversarySync({year: Number(match[1]), month, day, leap}, today);
        if (!next) return null;
        return {key: dateKey(next), days: daysBetween(today, next), year: next.getFullYear()};
    }
    const today0 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    let year = today0.getFullYear();
    const build = (targetYear: number): Date => {
        const maxDay = new Date(targetYear, month, 0).getDate();
        return new Date(targetYear, month - 1, Math.min(day, maxDay));
    };
    let candidate = build(year);
    if (candidate < today0) candidate = build(++year);
    return {key: dateKey(candidate), days: daysBetween(today0, candidate), year: candidate.getFullYear()};
}

export function buildMemberEntries(members: readonly FamilyMember[], reminders: readonly Reminder[], today: Date = new Date()): AnniversaryEntry[] {
    const birthdayReminders = reminders.filter((r) => r.moduleId === "members" && r.ruleKey === "birthday");
    const byMember = new Map<string, Reminder>();
    for (const reminder of birthdayReminders) {
        if (reminder.memberId && !byMember.has(reminder.memberId)) byMember.set(reminder.memberId, reminder);
    }
    const out: AnniversaryEntry[] = [];
    for (const member of members) {
        const reminder = byMember.get(member.id)
            ?? birthdayReminders.find((r) => member.avItemId && r.rowId === member.avItemId)
            ?? birthdayReminders.find((r) => r.title === member.name);
        const isLunar = Boolean(reminder?.lunar || member.lunarBirthday);
        const fallback = reminder ? null : fallbackOccurrence(member.birthday || "", isLunar, Boolean(member.lunarLeap), today);
        if (!reminder && !fallback) continue;
        const nextDateKey = reminder?.dueDate ?? fallback!.key;
        const daysUntil = reminder?.daysLeft ?? fallback!.days;
        const anchorYear = yearOf(member.birthday || "");
        const nextYear = yearOf(nextDateKey);
        out.push({
            id: `member:${member.id}:${nextDateKey}`,
            source: "member",
            name: member.name.trim() || "?",
            titleKey: "anniv.birthday",
            group: "family",
            kind: "birthday",
            nextDateKey,
            daysUntil,
            isLunar,
            lunarLeap: Boolean(member.lunarLeap),
            leadStages: normalizeAnniversaryStages(member.leadStages),
            muted: Boolean(member.birthdayMuted),
            ...(member.notes ? { note: member.notes } : {}),
            ...(contactDocIdFromSnapshot(member.contactSnapshot) ? { personDocId: contactDocIdFromSnapshot(member.contactSnapshot)! } : {}),
            memberId: member.id,
            ...(!isLunar && anchorYear > 1900 && nextYear >= anchorYear ? { yearsCount: nextYear - anchorYear } : {}),
        });
    }
    return out;
}

export function buildFamilyEntries(items: readonly FamilyAnniversary[] | undefined, reminders: readonly Reminder[], today: Date = new Date()): AnniversaryEntry[] {
    if (!items?.length) return [];
    const familyReminders = reminders.filter((r) => r.moduleId === "members" && r.ruleKey === "family_anniversary");
    const byRowId = new Map(familyReminders.map((r) => [r.rowId, r]));
    const out: AnniversaryEntry[] = [];
    for (const item of items) {
        const reminder = byRowId.get(`family-${item.id}`);
        const isLunar = item.calendar === "lunar";
        const fallback = reminder ? null : fallbackOccurrence(item.date, isLunar, Boolean(item.lunarLeap), today);
        if (!reminder && !fallback) continue;
        const nextDateKey = reminder?.dueDate ?? fallback!.key;
        const daysUntil = reminder?.daysLeft ?? fallback!.days;
        const anchorYear = yearOf(item.date);
        const nextYear = yearOf(nextDateKey);
        out.push({
            id: `family:${item.id}:${nextDateKey}`,
            source: "family",
            name: item.title.trim() || "纪念日",
            titleKey: "anniv.anniversary",
            group: item.relation,
            kind: "anniversary",
            nextDateKey,
            daysUntil,
            isLunar,
            lunarLeap: Boolean(item.lunarLeap),
            leadStages: normalizeAnniversaryStages(item.leadStages),
            muted: Boolean(item.muted),
            ...(item.note ? { note: item.note } : {}),
            familyId: item.id,
            ...(!isLunar && anchorYear > 1900 && nextYear >= anchorYear ? { yearsCount: nextYear - anchorYear } : {}),
        });
    }
    return out;
}

export function contactGroup(raw?: string): AnniversaryGroup {
    const value = String(raw || "").trim().toLowerCase();
    if (/客户|合作|client|business/.test(value)) return "client";
    if (/家人|亲属|家庭|family/.test(value)) return "family";
    return "friend";
}

export function buildContactEntries(
    items: readonly ContactsUpcomingAnniversary[] | undefined,
    settings: HomeSettings,
): AnniversaryEntry[] {
    if (!items?.length) return [];
    const out: AnniversaryEntry[] = [];
    for (const item of items) {
        const personDocId = String(item.personDocId || "").trim();
        if (!personDocId || !item.nextDateKey) continue;
        const stages = normalizeAnniversaryStages(settings.contactLeadStages?.[personDocId] ?? item.remindOffsets);
        const muted = Boolean(item.muted || settings.contactMuted?.[personDocId]);
        const kind = item.category === "birthday" ? "birthday" : "anniversary";
        const personName = String(item.personName || "").trim() || String(item.title || "").trim() || "?";
        const group = contactGroup(item.group);
        const gift = {
            ...(item.likes ? { likes: item.likes } : {}),
            ...(item.sizes ? { sizes: item.sizes } : {}),
            ...(item.avoid ? { avoid: item.avoid } : {}),
        };
        out.push({
            id: `contact:${personDocId}:${item.id || kind}:${item.nextDateKey}`,
            source: "contact",
            name: personName,
            titleKey: kind === "birthday" ? "anniv.birthday" : "anniv.anniversary",
            group,
            kind,
            nextDateKey: item.nextDateKey,
            daysUntil: Number(item.daysUntil) || 0,
            isLunar: Boolean(item.isLunar),
            lunarLeap: Boolean(item.lunarLeap),
            leadStages: stages,
            muted,
            personDocId,
            ...(item.title ? { note: item.title } : {}),
            ...(typeof item.yearsCount === "number" ? { yearsCount: item.yearsCount } : {}),
            ...(Object.keys(gift).length ? { gift } : {}),
        });
    }
    return out;
}

/**
 * 人脉联系人自带的生日（`searchPeople` 只读枚举）投影为生日条目。
 * 人脉的 `getUpcomingAnniversaries` 只覆盖自建纪念日，生日需要从联系人主档补齐；
 * 这里只读取姓名/分组/生日本身，不复制电话、地址等隐私字段。
 */
export function buildContactPersonBirthdayEntries(
    people: readonly ContactsPerson[] | undefined,
    settings: HomeSettings,
    today: Date = new Date(),
): AnniversaryEntry[] {
    if (!people?.length) return [];
    const out: AnniversaryEntry[] = [];
    const seen = new Set<string>();
    for (const person of people.slice(0, 500)) {
        const personDocId = String(person.docId || "").trim();
        const birthday = String(person.birthday || "").trim();
        if (!personDocId || !birthday) continue;
        const isLunar = Boolean(person.isLunar);
        const occurrence = fallbackOccurrence(birthday, isLunar, Boolean(person.lunarLeap), today);
        if (!occurrence) continue;
        const id = `contact-birthday:${personDocId}:${occurrence.key}`;
        if (seen.has(id)) continue;
        seen.add(id);
        const anchorYear = yearOf(birthday);
        out.push({
            id,
            source: "contact",
            name: String(person.name || "").trim() || "?",
            titleKey: "anniv.birthday",
            group: contactGroup(person.group),
            kind: "birthday",
            nextDateKey: occurrence.key,
            daysUntil: occurrence.days,
            isLunar,
            lunarLeap: isLunar && Boolean(person.lunarLeap),
            leadStages: normalizeAnniversaryStages(settings.contactLeadStages?.[personDocId]),
            muted: Boolean(settings.contactMuted?.[personDocId]),
            personDocId,
            ...(!isLunar && anchorYear > 1900 && occurrence.year >= anchorYear ? { yearsCount: occurrence.year - anchorYear } : {}),
        });
    }
    return out;
}

/** 跨插件完成回写：按 externalRef（支持 `home:` 前缀）找到对应提醒。 */
export function findAnniversaryReminderByExternalRef(reminders: readonly Reminder[], externalRef: string): Reminder | undefined {
    const ref = String(externalRef || "").trim();
    if (!ref) return undefined;
    const normalized = ref.replace(/^home:/, "");
    return reminders.find((r) => r.id === ref || r.rowId === ref || r.id === normalized || r.rowId === normalized);
}

export function filterAnniversaryEntries(entries: readonly AnniversaryEntry[], filter: AnniversaryFilter = "all"): AnniversaryEntry[] {
    if (filter === "all") return [...entries];
    return entries.filter((entry) => entry.group === filter);
}

export function groupAnniversaryEntriesByMonth(entries: readonly AnniversaryEntry[]): Array<{ monthKey: string; items: AnniversaryEntry[] }> {
    const groups = new Map<string, AnniversaryEntry[]>();
    for (const entry of entries) {
        const monthKey = entry.nextDateKey.slice(0, 7);
        const list = groups.get(monthKey) ?? [];
        list.push(entry);
        groups.set(monthKey, list);
    }
    return [...groups.entries()]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([monthKey, items]) => ({
            monthKey,
            items: [...items].sort((a, b) => a.daysUntil - b.daysUntil || a.name.localeCompare(b.name, "zh-CN")),
        }));
}

export function anniversaryStageKey(daysUntil: number): string {
    if (!Number.isFinite(daysUntil)) return "anniv.stageLater";
    if (daysUntil < 0) return "anniv.stageOverdue";
    if (daysUntil === 0) return "anniv.stageToday";
    if (daysUntil <= 1) return "anniv.stage1";
    if (daysUntil <= 3) return "anniv.stageUrgent";
    if (daysUntil <= 7) return "anniv.stage7";
    if (daysUntil <= 14) return "anniv.stage14";
    if (daysUntil <= 30) return "anniv.stage30";
    return "anniv.stageLater";
}

export function anniversaryStageTone(daysUntil: number): "urgent" | "soon" | "mid" | "early" | "done" {
    if (!Number.isFinite(daysUntil) || daysUntil < 0 || daysUntil <= 3) return "urgent";
    if (daysUntil <= 7) return "soon";
    if (daysUntil <= 14) return "mid";
    if (daysUntil <= 30) return "early";
    return "done";
}
