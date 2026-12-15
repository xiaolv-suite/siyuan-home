/**
 * GJ4 · 健康隐私可见范围（纯函数，无 DOM / 无网络）：
 * 先由 schema 声明健康明细字段（`ModuleSchema.privacy`），通知与默认导出只给聚合或脱敏信息。
 * - 可见范围：病名、检查详情、附件等明细只在台账/详情页内可见；
 * - 通知（桌面、手机推送、摘要、家庭群、离线手册）不携带记录标题，只显示模块级提示；
 * - 导出默认遮盖明细，本人主动选择「包含健康明细」后才输出原文；
 * - 所有脱敏只读入参、返回新值，取消导出绝不改写原记录。
 */
import type { Reminder } from "@/types";
import { HEALTH_SCHEMA, PARENTING_SCHEMA } from "./schema-catalog";
import type { ModuleSchema } from "./schema-types";

const PRIVACY_SCHEMAS: Record<string, ModuleSchema> = {
    health: HEALTH_SCHEMA,
    parenting: PARENTING_SCHEMA,
};

/** 声明了隐私可见范围（健康明细）的模块 id */
export const HEALTH_PRIVACY_MODULES: readonly string[] = Object.keys(PRIVACY_SCHEMAS);

export interface HealthPrivacyPolicy {
    detailFields: string[];
    maskTitleInNotifications?: boolean;
}

/** 取模块的隐私声明；普通模块返回 undefined（行为完全不变） */
export function healthPrivacyPolicy(moduleId: string): HealthPrivacyPolicy | undefined {
    return PRIVACY_SCHEMAS[moduleId]?.privacy;
}

export function isHealthPrivacyModule(moduleId: string): boolean {
    return Boolean(PRIVACY_SCHEMAS[moduleId]?.privacy);
}

/** 是否为需要默认遮盖的健康明细字段（病名/检查详情/附件等） */
export function isHealthDetailField(moduleId: string, fieldKey: string | undefined): boolean {
    if (!fieldKey) return false;
    return Boolean(healthPrivacyPolicy(moduleId)?.detailFields.includes(fieldKey));
}

function tr(t: ((k: string) => string) | undefined, key: string, fallback: string): string {
    const val = t?.(key);
    return val && val !== key ? val : fallback;
}

export interface HealthExportMaskOptions {
    /** 本人主动选择「包含健康明细」后为 true：原样输出 */
    includeDetails?: boolean;
    /** i18n 文案（缺省回退中文） */
    t?: (k: string) => string;
    /** 附件数量（用于「已隐藏（N 个附件）」聚合提示） */
    attachmentCount?: number;
}

/**
 * 默认导出单元格遮盖：明细字段替换为脱敏/聚合文案，其它字段原样返回。
 * 纯函数：不读取、不写回原记录，取消导出不会留下任何副作用。
 */
export function maskHealthExportCell(
    moduleId: string,
    fieldKey: string | undefined,
    display: string,
    options: HealthExportMaskOptions = {},
): string {
    if (options.includeDetails || !isHealthDetailField(moduleId, fieldKey)) return display;
    if (display === "" || display === "—" || display === "-") return display;
    if (fieldKey === "attachments") {
        const n = options.attachmentCount;
        if (typeof n === "number" && n > 0) {
            return tr(options.t, "privacy.exportAttachmentsMasked", "已隐藏（${n} 个附件）").replace("${n}", String(n));
        }
    }
    return tr(options.t, "privacy.exportMasked", "已隐藏");
}

/**
 * 通知用的提醒标题：健康/育儿模块不携带自由文本标题（可能含病名或检查详情），
 * 只给模块级聚合提示；其它模块保持原样。
 */
export function privacySafeReminderTitle(
    reminder: Pick<Reminder, "moduleId" | "title">,
    t?: (k: string) => string,
): string {
    if (!isHealthPrivacyModule(reminder.moduleId)) return reminder.title;
    if (!healthPrivacyPolicy(reminder.moduleId)?.maskTitleInNotifications) return reminder.title;
    const fallback = reminder.moduleId === "health"
        ? "健康提醒（明细已隐藏）"
        : "育儿记录提醒（明细已隐藏）";
    return tr(t, `privacy.${reminder.moduleId}TitleMasked`, fallback);
}

/** 首页活动流（共享屏幕场景）剔除健康明细，只保留分类/日期等聚合信息 */
export function redactHealthActivityDetails<T extends { key?: string }>(moduleId: string, details: T[]): T[] {
    if (!isHealthPrivacyModule(moduleId)) return details;
    return details.filter((detail) => !isHealthDetailField(moduleId, detail.key));
}

/**
 * rowlog 明细的隐私键：体征读数/备注等即使不在台账表格列里，也属于健康明细，
 * 活动流与搜索只保留聚合信息（GJ4）。
 */
const HEALTH_ROWLOG_PRIVATE_KEYS: Record<string, readonly string[]> = {
    vitals: ["val1", "val2", "pulse", "note"],
};

/** rowlog 投影明细脱敏：在台账明细字段基础上再剔除体征等 rowlog 专属隐私键 */
export function redactHealthRowLogDetails<T extends { key?: string }>(
    moduleId: string,
    logKind: string | undefined,
    details: T[],
): T[] {
    if (!isHealthPrivacyModule(moduleId)) return details;
    const privateKeys = logKind ? HEALTH_ROWLOG_PRIVATE_KEYS[logKind] ?? [] : [];
    return redactHealthActivityDetails(moduleId, details).filter(
        (detail) => !privateKeys.includes(String(detail.key ?? "")),
    );
}
