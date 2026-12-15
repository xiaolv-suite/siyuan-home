/**
 * 统一访客脱敏中间层（Guest Redaction Middleware）：
 * 确保实体文档摘要、详情抽屉、离线手册/CSV/归档/打印/ICS 导出、以及 Spotlight / Omnisearch 搜索
 * 在访客只读模式下使用同一套脱敏策略，彻底阻断金额、证件号、成员隐私与自由文本中的敏感信息泄漏。
 */
import type { FamilyMember } from "@/types";
import {
    createDefaultGuestConfig,
    FINANCIAL_FIELD_KEYS,
    isModuleAllowedForGuest,
    maskValueForGuest,
    SENSITIVE_ID_FIELD_KEYS,
} from "./guest-mode";
import {
    AMOUNT_KEYS,
    maskSensitiveFieldValue,
    SENSITIVE_CREDENTIAL_KEYS,
    SENSITIVE_ID_KEYS,
} from "./format";
import { maskCredentialNumber, maskIdNumber } from "./idcard";
import type { SpotlightItem } from "./spotlight";

const ID_CARD_INLINE_RE = /\b\d{15}(?:\d{2}[0-9Xx])?\b/g;

export function isGuestActive(pluginOrFlag: unknown): boolean {
    if (typeof pluginOrFlag === "boolean") return pluginOrFlag;
    if (pluginOrFlag && typeof pluginOrFlag === "object") {
        const obj = pluginOrFlag as { runtime?: { guestModeActive?: boolean }; guestModeActive?: boolean };
        return Boolean(obj.runtime?.guestModeActive ?? obj.guestModeActive);
    }
    return false;
}

export function canGuestAccessModule(moduleId: string, guestActive: boolean): boolean {
    if (!guestActive) return true;
    return isModuleAllowedForGuest(moduleId, createDefaultGuestConfig(true));
}

export function maskDisplayNameForGuest(name: string | undefined | null): string {
    const raw = String(name ?? "").trim();
    if (!raw) return "";
    const chars = Array.from(raw);
    if (chars.length <= 1) return "*";
    return `${chars[0]}${"*".repeat(Math.max(1, chars.length - 1))}`;
}

/** 对自由文本（备注、标题、摘要、流水）中的手机号、邮箱、身份证号统一脱敏 */
/** 访客态活动流白名单模块：洞察、模块下拉与记录列表统一使用，避免泄露健康/育儿/财务等模块存在性 */
export const GUEST_ACTIVITY_MODULE_IDS: readonly string[] = ["medicine", "address", "food", "stock", "chores", "pets"];

export function canGuestViewActivityRecord(record: { moduleId?: string }, guestActive: boolean): boolean {
    if (!guestActive) return true;
    if (!record.moduleId) return true;
    return GUEST_ACTIVITY_MODULE_IDS.includes(record.moduleId);
}

export function redactTextForGuest(text: string | undefined | null, guestActive: boolean): string {
    const raw = String(text ?? "");
    if (!guestActive || !raw || raw === "—") return raw;
    let out = maskSensitiveFieldValue(undefined, raw);
    out = out.replace(ID_CARD_INLINE_RE, (id) => maskIdNumber(id));
    return out;
}

/** 统一字段级访客脱敏：覆盖金额、证件号、凭据号、成员名与自由文本 */
export function redactFieldForGuest<T>(
    colKey: string | undefined,
    value: T,
    guestActive: boolean,
): T | string {
    if (!guestActive) return value;
    if (value === null || value === undefined) return value;
    const key = String(colKey ?? "");
    if (typeof value === "string" && (value === "" || value === "—")) return value;

    const cfg = createDefaultGuestConfig(true);

    if (FINANCIAL_FIELD_KEYS.includes(key) || AMOUNT_KEYS.has(key)) {
        return "***";
    }
    if (SENSITIVE_ID_KEYS.has(key) || key === "x_cert_id_number") {
        return maskIdNumber(String(value));
    }
    if (SENSITIVE_CREDENTIAL_KEYS.has(key)) {
        return maskCredentialNumber(String(value));
    }
    if (SENSITIVE_ID_FIELD_KEYS.includes(key)) {
        return maskValueForGuest(String(value), key, cfg);
    }
    if (key === "member") {
        return String(value)
            .split("、")
            .map((part) => maskDisplayNameForGuest(part))
            .filter(Boolean)
            .join("、") || "—";
    }
    if (key === "birthday") {
        return "***";
    }
    if (typeof value === "string") {
        return redactTextForGuest(value, true);
    }
    return value;
}

export function redactMemberForGuest(member: FamilyMember, guestActive: boolean): FamilyMember {
    if (!guestActive) return member;
    return {
        ...member,
        name: maskDisplayNameForGuest(member.name),
        birthday: member.birthday ? "***" : undefined,
        notes: member.notes ? "***" : undefined,
        contactSnapshot: undefined,
        avItemId: undefined,
    };
}

export function redactMembersForGuest(members: FamilyMember[] | undefined, guestActive: boolean): FamilyMember[] {
    const list = members ?? [];
    if (!guestActive) return list;
    return list.map((m) => redactMemberForGuest(m, true));
}

export interface SummaryFieldEntry {
    key?: string;
    label: string;
    value: string;
}

/** 实体文档只读摘要区 & 详情抽屉卡片行统一访客脱敏 */
export function redactSummaryFieldsForGuest<T extends SummaryFieldEntry>(
    entries: T[],
    guestActive: boolean,
): T[] {
    if (!guestActive) return entries;
    return entries.map((entry) => ({
        ...entry,
        value: String(redactFieldForGuest(entry.key, entry.value, true) ?? "—"),
    }));
}

/** Spotlight 搜索条目访客脱敏 */
export function redactSpotlightItemForGuest(item: SpotlightItem, guestActive: boolean): SpotlightItem {
    if (!guestActive) return item;
    return {
        ...item,
        title: redactTextForGuest(item.title, true),
        memberName: item.memberName ? maskDisplayNameForGuest(item.memberName) : undefined,
        amount: undefined,
        note: item.note ? redactTextForGuest(item.note, true) : undefined,
        location: item.location ? redactTextForGuest(item.location, true) : undefined,
    };
}
