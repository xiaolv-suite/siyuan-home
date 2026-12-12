/**
 * 学业页孩子上下文（12.15）：
 * 只复用 members(role=child)，不新建孩子主表。
 * - 设置侧成员 id 与 members 台账行 avItemId 是两套 ID；
 * - avItemId 缺失的 child 仍要出现在切换器里，但带警告、不可读台账；
 * - 读取过滤统一使用 avItemId（见 study-read）。
 */
import type { HomeSettings } from "@/types";

export const STUDY_CHILD_UNSYNCED_WARNING = "member-not-synced" as const;
export type StudyChildWarning = typeof STUDY_CHILD_UNSYNCED_WARNING;

export interface StudyChild {
    /** settings.members[].id */
    id: string;
    name: string;
    /** members 台账行 itemID；缺失时不能读该孩子的成绩/作业 */
    avItemId?: string;
    warning?: StudyChildWarning;
}

type StudySettingsLike = Pick<HomeSettings, "members"> | null | undefined;

/** 只列 role=child；保持设置侧顺序；无 avItemId 的成员带 warning。 */
export function listStudyChildren(settings: StudySettingsLike): StudyChild[] {
    const members = settings?.members ?? [];
    return members
        .filter((member) => member?.role === "child")
        .map((member) => {
            const avItemId = String(member.avItemId ?? "").trim() || undefined;
            return {
                id: String(member.id ?? "").trim(),
                name: String(member.name ?? "").trim(),
                ...(avItemId ? { avItemId } : {}),
                ...(avItemId ? {} : { warning: STUDY_CHILD_UNSYNCED_WARNING }),
            };
        });
}

/** 以 settings id 或 members 台账 avItemId 解析孩子；avItemId 优先。 */
export function resolveStudyChild(settings: StudySettingsLike, idOrAvItemId: string | null | undefined): StudyChild | null {
    const key = String(idOrAvItemId ?? "").trim();
    if (!key) return null;
    const children = listStudyChildren(settings);
    return children.find((child) => child.avItemId === key)
        ?? children.find((child) => child.id === key)
        ?? null;
}

/** 孩子显示名；空名给出稳定占位，不显示 undefined。 */
export function childLabel(child: Pick<StudyChild, "name"> | null | undefined): string {
    const name = String(child?.name ?? "").trim();
    return name || "未命名孩子";
}
