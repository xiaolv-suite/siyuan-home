/**
 * 已知小驴生态专属笔记本精确识别（精确 ID 与注册全名归一化匹配），
 * 避免使用宽泛子串正则误排除用户的 "Homework"、"读书管家" 等个人笔记本。
 */
export const REGISTERED_ECOSYSTEM_NOTEBOOK_NAMES: ReadonlySet<string> = new Set([
    "小驴生态",
    "小驴空间",
    "小驴笔记本",
    "小驴管家",
    "小驴打卡",
    "小驴人脉",
    "小驴拾遗",
    "小驴闪卡",
    "小驴考试",
    "小驴题库",
    "小驴雷切",
    "小驴速切",
    "小驴常用",
    "siyuan-home",
    "siyuan-checkin",
    "siyuan-contacts",
    "siyuan-glean",
    "siyuan-lv-cards",
    "siyuan-exam",
    "siyuan-speed-switch",
    "siyuan-common",
    "lv-home",
    "lv-checkin",
    "lv-contacts",
    "lv-glean",
    "lv-cards",
    "lv-exam",
    "lv-speed-switch",
    "lv-common",
]);

export function normalizeEcosystemNotebookName(name: string | undefined): string {
    if (!name || typeof name !== "string") return "";
    return name
        .trim()
        .replace(/^(?:[\p{Extended_Pictographic}\uFE0F\u200D]+\s*)+/u, "")
        .trim()
        .toLowerCase();
}

export function isRegisteredEcosystemNotebook(
    nb: { id?: string; name?: string },
    knownEcosystemNotebookIds?: ReadonlySet<string>,
): boolean {
    if (nb.id && knownEcosystemNotebookIds?.has(nb.id)) return true;
    const normalized = normalizeEcosystemNotebookName(nb.name);
    return normalized ? REGISTERED_ECOSYSTEM_NOTEBOOK_NAMES.has(normalized) : false;
}

export function collectEcosystemNotebookIds(settings?: {
    targetNotebookId?: string;
    dbRefs?: Record<string, { notebook?: string } | undefined>;
}): Set<string> {
    const ids = new Set<string>();
    if (settings?.targetNotebookId?.trim()) ids.add(settings.targetNotebookId.trim());
    for (const ref of Object.values(settings?.dbRefs ?? {})) {
        if (ref?.notebook?.trim()) ids.add(ref.notebook.trim());
    }
    return ids;
}
