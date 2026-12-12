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
    ledgerNewRecordOpen?: boolean;
    ledgerDraftByModule?: Record<string, Record<string, any>>;
    tableDensity?: TableDensity;
    studyChildId?: string;
    studyTerm?: string;
    studyTab?: StudyTab;
    memberEditorRequest?: MemberEditorRequest;
}

const sessions = new WeakMap<object, PanelSessionState>();

export function panelSession(plugin: object): PanelSessionState {
    let state = sessions.get(plugin);
    if (!state) {
        state = { scrollTop: {}, ledgerSearch: "" };
        sessions.set(plugin, state);
    }
    return state;
}
