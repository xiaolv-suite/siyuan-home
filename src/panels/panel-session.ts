import type { MemberRole } from "@/types";

/** Ephemeral UI state scoped to a plugin instance; never persisted to notes or settings. */
export type PluginScreen = "overview" | "reminders" | "ledger" | "members" | "library" | "study";
export type StudyTab = "scores" | "homework" | "schooling";
export type TableDensity = "comfortable" | "compact";

/** 12.15.2 学业 onboarding：跨屏交给成员页的一次性新增意图。 */
export interface MemberEditorRequest {
    role?: MemberRole;
    returnToStudy?: boolean;
}

export interface PanelSessionState {
    scrollTop: Partial<Record<PluginScreen, number>>;
    ledgerSearch: string;
    ledgerFilterMemberId?: string;
    ledgerFilterCategory?: string;
    /** SS/HM-P0-3：台账搜索按模块 keyed 保存，绝不跨模块复用旧筛选。 */
    ledgerSearchByModule?: Record<string, string>;
    /** SS/HM-P0-3：台账成员/分类筛选按模块 keyed 保存。 */
    ledgerFilterByModule?: Record<string, { memberId?: string; category?: string }>;
    ledgerNewRecordOpen?: boolean;
    ledgerDraftByModule?: Record<string, Record<string, any>>;
    tableDensity?: TableDensity;
    studyChildId?: string;
    studyTerm?: string;
    studyTab?: StudyTab;
    memberEditorRequest?: MemberEditorRequest;
}

const sessions = new WeakMap<object, PanelSessionState>();

export interface LedgerModuleSession {
    search: string;
    memberId: string;
    category: string;
}

/** HM-P0-3：读取某模块自己的搜索/筛选状态，不继承其他模块。 */
export function getLedgerModuleSession(session: PanelSessionState, moduleId: string): LedgerModuleSession {
    const filter = session.ledgerFilterByModule?.[moduleId];
    return {
        search: session.ledgerSearchByModule?.[moduleId] ?? "",
        memberId: filter?.memberId ?? "",
        category: filter?.category ?? "",
    };
}

/** HM-P0-3：按模块 keyed 保存搜索/筛选，清空字段即删除对应键。 */
export function setLedgerModuleSession(
    session: PanelSessionState,
    moduleId: string,
    patch: Partial<LedgerModuleSession>,
): void {
    if (patch.search !== undefined) {
        const searchMap = (session.ledgerSearchByModule ??= {});
        if (patch.search) searchMap[moduleId] = patch.search;
        else delete searchMap[moduleId];
    }
    const hasFilterPatch = patch.memberId !== undefined || patch.category !== undefined;
    if (hasFilterPatch) {
        const filterMap = (session.ledgerFilterByModule ??= {});
        const bucket = { ...(filterMap[moduleId] ?? {}) };
        if (patch.memberId !== undefined) {
            if (patch.memberId) bucket.memberId = patch.memberId;
            else delete bucket.memberId;
        }
        if (patch.category !== undefined) {
            if (patch.category) bucket.category = patch.category;
            else delete bucket.category;
        }
        if (Object.keys(bucket).length > 0) filterMap[moduleId] = bucket;
        else delete filterMap[moduleId];
    }
}

export function panelSession(plugin: object): PanelSessionState {
    let state = sessions.get(plugin);
    if (!state) {
        state = { scrollTop: {}, ledgerSearch: "" };
        sessions.set(plugin, state);
    }
    return state;
}
