// GENERATED — do not edit. Projected from packages/lv-kit/lv-notice-kit.ts by sync-kit --emit-lock.

import { lvChunkRuntime } from "./lv-safe-mode";
import { getLvSecretHostService } from "./lv-secret-host";
import { deleteSharedSlot, LV_SHARED_SLOTS, peekSharedSlot, readLegacyOrSlot, writeSharedSlot } from "./core/lv-shared-slots";
const K = lvChunkRuntime;

/* ========================================================================= */
/* 1. 通知套件类型定义与协议信封                                             */
/* ========================================================================= */

export type LvNoticeLevel = "info" | "success" | "warn" | "error";

export interface LvNoticeAction {
    label: string;
    primary?: boolean;
    onClick?: () => void | Promise<void>;
    dismissAfterClick?: boolean;
}

export interface LvNoticeSnoozeOption {
    label: string;
    durationMs?: number;
    muteToday?: boolean;
    muteDays?: number;
}

export type LvNoticeDismissReason = "user" | "close" | "snooze" | "timeout" | "replaced" | "action";

export interface CardNoticeOptions {
    source?: string;
    category?: string;
    title?: string;
    message: string;
    level?: LvNoticeLevel;
    diagnosticKind?: "error" | "business-reminder";
    duration?: number;
    actions?: LvNoticeAction[];
    allowMute?: boolean;
    startupDigest?: boolean;
    snooze?: {
        options?: LvNoticeSnoozeOption[];
    };
    onDismiss?: () => void;
    firstRun?: boolean;
}

export interface CapsuleNoticeOptions {
    source?: string;
    category?: string;
    message: string;
    level?: LvNoticeLevel;
    duration?: number;
    archive?: boolean;
    /** 遗留轻提示（showMessage info）保留即时展示，不参与浮层挂起合并。 */
    immediate?: boolean;
    action?: {
        label: string;
        onClick?: () => void | Promise<void>;
    };
}

export interface SilentNoticeOptions {
    source?: string;
    category?: string;
    message: string;
    level?: LvNoticeLevel;
}

export interface LvNoticePacket extends CardNoticeOptions {
    id: string;
    mode: "card" | "capsule" | "silent";
    createdAt: number;
    repeatCount: number;
    read?: boolean;
    archive?: boolean;
    immediate?: boolean;
    action?: {
        label: string;
        onClick?: () => void | Promise<void>;
    };
}

export type LvNoticePostReason =
    | "notice_center_off" | "category_muted" | "category_snoozed"
    | "focus_silent" | "startup_digest" | "first_run_gate"
    | "first_run_queued" | "open_layer_deferred" | "render_failed" | "node_mode";
export interface LvNoticePostResult {
    accepted: boolean;
    visible: boolean;
    deferred?: boolean;
    reason?: LvNoticePostReason;
}

/* ========================================================================= */
/* 2. 浮层与焦点栈类型定义                                                   */
/* ========================================================================= */

export interface LvSurfaceHandle {
    id: string;
    type?: "card" | "dialog" | "menu" | "drawer";
    layer?: "modal" | "popover" | "sheet" | "notice-card";
    priority?: number;
    dismiss: () => boolean | void | "keep";
}

/* ========================================================================= */
/* 3. 全局单例接口与自协商常量                                               */
/* ========================================================================= */

const PROTOCOL_VERSION = 210;
export const LV_ECOSYSTEM_VERSION = 210;
// 体积逼近 180 KiB 棘轮（只降不升，见 packages/lv-kit/README.md「体积预算」）：document 守卫统一走动态 getDoc()，既避免重复 typeof 长表达式，又保证运行期替换 document 不读陈旧快照。
const getDoc = (): Document => (typeof document !== "undefined" ? document : null) as Document;
const byId = (id: string): HTMLElement | null => getDoc()?.getElementById?.(id) ?? null;
const mk = (t: any, tag: string): any => t.createElement(tag);
const qs = <T extends Element = HTMLElement>(t: any, sel: string): T | null => t.querySelector(sel);
const qsa = <T extends Element = HTMLElement>(t: any, sel: string): NodeListOf<T> => t.querySelectorAll(sel);
const on = (t: any, ev: string, fn: (...args: any[]) => any, opt?: any): any => t.addEventListener(ev, fn, opt);
const off = (t: any, ev: string, fn: (...args: any[]) => any, opt?: any): any => t.removeEventListener(ev, fn, opt);
const setAttr = (t: any, k: string, v: string): any => t.setAttribute(k, v);
const getAttr = (t: any, k: string): string | null => t.getAttribute(k);
const getW = (): any => typeof window !== "undefined" ? (window as any) : null;
const isFn = (v: any): v is (...args: any[]) => any => typeof v === "function";
const isStr = (v: any): v is string => typeof v === "string";
const isObj = (v: any): v is Record<string, any> => typeof v === "object";
const isNum = (v: any): v is number => typeof v === "number";
const isArr = (v: any): v is any[] => Array.isArray(v);
const isFin = (v: any): v is number => Number.isFinite(v);
const rid = (n = 6): string => Math.random().toString(36).slice(2, n);
const getGlobal = (): any => typeof globalThis !== "undefined" ? (globalThis as any) : null;
const { aiConfigRevision: SLOT_AI, launchpadLeaderEpoch: SLOT_LE, launchpadLeaderProxy: SLOT_LP, backupHub: SLOT_BK,
    topbarConvergenceTimer: SLOT_TOPBAR_TIMER, desktopThemeObserver: SLOT_DESKTOP_THEME_OBS,
    desktopToolbarObserver: SLOT_DESKTOP_TOOLBAR_OBS, mobileTopbarObserver: SLOT_MOBILE_TOPBAR_OBS,
    mobileEntryHealTimer: SLOT_MOBILE_ENTRY_HEAL, desktopEntryCreating: SLOT_DESKTOP_ENTRY_CREATING,
    bedlineTicker: SLOT_BEDLINE_TICKER, bedlineTickerOff: SLOT_BEDLINE_TICKER_OFF,
    activityTickerOff: SLOT_ACTIVITY_TICKER_OFF, launchpadOnboardingDone: SLOT_ONBOARDING_DONE,
    mobileTopbarUnfit: SLOT_MOBILE_TOPBAR_UNFIT,
    muteUntilCache: SLOT_MUTE_UNTIL_CACHE, snoozeUntilCache: SLOT_SNOOZE_UNTIL_CACHE,
    kitAssetOwnerPlugin: SLOT_ASSET_OWNER, baNativeHosts: SLOT_BA_NATIVE_HOSTS,
    kitChunkStyles: SLOT_KIT_CHUNK_STYLES, firstRunState: SLOT_FIRST_RUN_STATE,
    firstRunStateNode: SLOT_FIRST_RUN_STATE_NODE,
    launchpadCmdRegistered: SLOT_CMD_REG, launchpadCmdOwner: SLOT_CMD_OWNER,
    launchpadCmdCandidates: SLOT_CMD_CANDS,
    searchProviders: SLOT_SEARCH_PROV, automationRules: SLOT_AUTO_RULES,
    mobileEntryOwners: SLOT_MOBILE_OWNERS, mobileEntryReconcilers: SLOT_MOBILE_RECON,
    desktopEntryOwners: SLOT_DESKTOP_OWNERS, customConfigSections: SLOT_CUSTOM_SECTIONS } = LV_SHARED_SLOTS;
const LEGACY_AI = "__LV_AI_CONFIG_EPOCH__", LEGACY_LE = "__LV_KIT_LEADER_EPOCH__";
const LEGACY_AO = "__LV_KIT_ASSET_OWNER_PLUGIN__", LEGACY_STYLES = "__LV_KIT_CHUNK_STYLES__";
const writeMirrorSlot = (host: any, slot: string, value: any, legacyKey: string, version: number, ownerId = "lv-notice-kit"): void => {
    if (host) writeSharedSlot(host, slot, value, { ownerId, version, legacyKey, mirror: true });
};
const getSafeLocation = (): Location | undefined => { const w = getW(); return (w && w.location) ? w.location : (typeof location !== "undefined" ? location : undefined); };
const getWinTimeout = () => { const w = getW(); return w && isFn(w.setTimeout) ? w.setTimeout : setTimeout; };
const hasWindowEvents = (): boolean => { const w = getW(); return Boolean(w && isFn(w.addEventListener)); };
const getViewportWidth = (): number => { const w = getW(); return w && isFin(w.innerWidth) ? w.innerWidth : 390; };
const getViewportHeight = (): number => { const w = getW(); return w && isFin(w.innerHeight) ? w.innerHeight : 800; };
const MUTE_EVT = "lv-notice-mute-changed";
const WIN_CONTROLS = "#windowControls";
const TOPBAR_UNFIT = "__LV_MOBILE_TOPBAR_UNFIT__";
const ENTRY_RECONCILERS = "__LV_MOBILE_ENTRY_RECONCILERS__";
const ENTRY_HEAL = "__LV_MOBILE_ENTRY_HEAL__";

export function safeNodeContains(parent: unknown, child: unknown): boolean {
    if (!parent || !child || !isObj(parent) || !isObj(child)) return false;
    const p = parent as { contains?: unknown };
    if (!isFn(p.contains)) return false;
    try {
        if (typeof Node === "function") {
            const isParentRealNode = parent instanceof Node;
            const isChildRealNode = child instanceof Node;
            if (isParentRealNode && !isChildRealNode) return false;
            if (!isChildRealNode && typeof (child as { nodeType?: unknown }).nodeType !== "number") return false;
        } else if (typeof (child as { nodeType?: unknown }).nodeType !== "number") {
            return false;
        }
        return Boolean((p as { contains: (c: unknown) => boolean }).contains(child));
    } catch {
        return false;
    }
}

export function bumpLvAiConfigEpoch(reason = "config_changed", detail?: Record<string, unknown>): number {
    const d = getCoreAiGateDelegate();
    if (isFn(d?.bumpLvAiConfigEpoch)) {
        return d.bumpLvAiConfigEpoch(reason, detail);
    }
    let next = 1;
    try {
        const g = getGlobal();
        const w = getW();
        const prev = Number(readLegacyOrSlot(w, SLOT_AI, LEGACY_AI) ?? readLegacyOrSlot(g, SLOT_AI, LEGACY_AI) ?? 0) || 0;
        next = prev + 1;
        writeMirrorSlot(w, SLOT_AI, next, LEGACY_AI, next, "lv-ai");
        if (g !== w) writeMirrorSlot(g, SLOT_AI, next, LEGACY_AI, next, "lv-ai");
        if (w && isFn(w.dispatchEvent)) {
            const ev = typeof CustomEvent === "function"
                ? new CustomEvent("lv:ai-config-changed", { detail: { epoch: next, reason, ...(detail || {}) } })
                : ({ type: "lv:ai-config-changed", detail: { epoch: next, reason, ...(detail || {}) } } as unknown as Event);
            w.dispatchEvent(ev);
        }
    } catch { /* ignore */ }
    return next;
}
declare const __dirname: string | undefined;
const STORAGE_PREFIX = "lv_notice_mute_today_";
const HISTORY_STORAGE_PREFIX = "lv_notice_history_";
const MAX_PERSISTED_HISTORY = 50;
const AI_STORAGE_KEY = "lv_ai_shared_config";
const LAUNCHPAD_STORAGE_KEY = "lv_launchpad_states";
const AUTOMATION_RULES_KEY = "lv_automation_rules_config";

export interface LvOmnisearchStreamStatus {
    done: boolean;
    pending: number;
    total: number;
    /** 因单 provider 超时被丢弃的数量（与「确实无结果」区分，空态文案据此提示） */
    timedOut?: number;
}

export interface LvTodayMetric {
    id: "checkin" | "cards" | "home" | "glean" | string;
    pluginId: string;
    name: string;
    shortName: string;
    color: string;
    iconSvg: string;
    count: number;
    total?: number;
    badgeText: string;
    label: string;
    status: "done" | "pending" | "empty" | "uninstalled";
}

export interface LvTodaySummary {
    date: string;
    metrics: LvTodayMetric[];
    allDone: boolean;
}

export interface LvSearchResultItem {
    id: string;
    source: string;              // "打卡" | "拾遗" | "考试" | "闪卡" | "人脉" | "管家" | "常用" | "雷切"
    category: string;
    title: string;
    snippet?: string;
    badge?: string;
    linkBlockId?: string;
    onClick: () => void | Promise<void>;
}

export type LvSearchProvider = (keyword: string) => Promise<LvSearchResultItem[]> | LvSearchResultItem[];

export interface LvAutomationRule {
    id: string;
    name: string;
    desc: string;
    enabled: boolean;
    triggerSource: string;       // 如 "siyuan-exam"
    triggerType: string;         // 如 "wrong-question"
    actionPlugin: string;        // 如 "siyuan-lv-cards"
    actionName: string;          // 如 "create-card"
    execute: (payload: unknown) => Promise<boolean> | boolean;
}

export interface LvLaunchpadItem {
    id: string;
    name: string;
    fullName: string;
    svgIcon: string;
    color?: string;
    desc?: string;
    digit?: number;
    badge?: string;
    badgeType?: "primary" | "warn" | "error" | "success";
    badgeProvider?: () => string | Promise<string> | null | undefined;
    actions?: string[];
    topBarElement?: HTMLElement | null;
    /** 运行时选主元数据（可选；兼容旧插件缺省）：最高 ABI/kitVersion 确定性担任 Active Host Leader。 */
    abiVersion?: number;
    kitVersion?: string;
    assetBase?: string;
    pluginVersion?: string;
    onClick: () => void;
    onAction?: (actionName: string) => void;
}

export interface LvQuickWorkspaceConfig {
    lifeLogCategories: string[];
    lifeLogNotebookId?: string;
    lifeLogDocumentId?: string;
    lifeLogDocumentTitle?: string;
    diaryNotebookId?: string;
    quickNoteNotebookId?: string;
    quickNoteDocumentId?: string;
    quickNoteDocumentTitle?: string;
    quickNoteAttachMode?: "assets" | "local-link";
    diaryZoneDefaultFolded?: boolean;
    diaryZoneHeadingLevel?: 3 | 4;
    /** 罗盘主区「插件磁贴 / 快捷动作坞」显示方式：both=都显示（默认），tabs=分标签显示 */
    compassMainLayout?: "both" | "tabs";
}

export interface LvPluginBackupPayload {
    plugin: string;
    version: string;
    /** 数据代际：v1 = 12.17 及更早旧包，v2 = LP1 起带校验值的包。 */
    generation?: number;
    exportedAt: string;
    data: Record<string, unknown>;
}

export interface LvEcosystemBackupManifest {
    algorithm: "sha256";
    generation: number;
    createdAt: string;
    producer: string;
    pluginVersions: Record<string, string>;
    digests: Record<string, string>;
}

export interface LvEcosystemFullBackup {
    v: 1;
    ecosystem: "xiaolv";
    exportedAt: string;
    plugins: Record<string, LvPluginBackupPayload>;
    expectedPlugins?: string[];
    failed?: string[];
    partial?: boolean;
    /** 数据代际；旧包缺省，按 1 处理。 */
    generation?: number;
    /** 内容校验值/插件版本/代际清单；旧包缺省，按旧格式隔离预检。 */
    manifest?: LvEcosystemBackupManifest;
}

export interface LvBackupRestoreResult {
    success: string[];
    failed: string[];
    skipped?: string[];
    rolledBack?: boolean;
    rollbackFailed?: string[];
    error?: string;
}

export interface LvEcosystemDiagnostics {
    version: number;
    coordinatorHost: string;
    registeredPlugins: string[];
    todayActivitiesCount: number;
    hasSharedAiConfig: boolean;
    sharedAiModel?: string;
    recentErrorCount?: number;
}

export interface LvAiConfig {
    endpoint: string;    // e.g. "https://api.deepseek.com/v1" or "https://dashscope.aliyuncs.com/compatible-mode/v1"
    /** 共享配置遗留明文 Key：只按共享 Key 白名单授权使用，禁止当作插件私有 Key 绕过 source 授权 */
    apiKey?: string;
    hasSecret?: boolean;
    secretSlot?: string;
    model: string;       // e.g. "deepseek-chat" or "qwen-plus"
    temperature?: number;
    maxTokens?: number;
}

export interface LvAiRequestOptions {
    source: string;              // 调用插件名，如 "闪卡"、"考试"、"拾遗"
    messages: Array<{ role: "system" | "user" | "assistant"; content: string }>;
    endpoint?: string;           // 可选，单次请求独立覆写端点
    apiKey?: string;             // 可选，单次请求独立覆写 Key（同样必须通过 source 共享白名单）
    model?: string;              // 可选，覆盖模型
    temperature?: number;
    priority?: "high" | "low";   // 默认 high (前台交互即时响应)；low 为后台批量
    signal?: AbortSignal;
    maxRetries?: number;         // 默认 0 (除 429 限流外不重试)；设置后可对 5xx 等网络故障重试
}

export interface LvAiResponse {
    content: string;
    model: string;
    totalTokens?: number;
}

export interface LvActivityRecord {
    id: string;
    timestamp: number;
    timeStr: string;            // "14:32"
    source: string;             // "打卡" | "拾遗" | "考试" | "闪卡" | "管家" | "人脉" | "雷切" | "常用"
    category: "habit" | "clip" | "exam" | "card" | "task" | "contact" | "note";
    title: string;              // 简要摘要，如 "完成英语单词打卡"、"剪藏《架构白皮书》"
    detail?: string;            // 可选详细内容
    linkBlockId?: string;       // 关联的思源块 ID，可一键跳转
}

interface LvNoticeHub {
    version: number;
    hostPlugin: string;
    post: (packet: LvNoticePacket) => LvNoticePostResult | void;
    dismiss: (id: string, reason?: LvNoticeDismissReason) => void;
    snooze: (id: string, durationMs: number) => void;
    flushStartupDigest?: () => void;
    muteToday: (category: string) => void;
    isMutedToday: (category: string) => boolean;
    snoozeCategory?: (category: string, durationMs: number) => void;
    isCategorySnoozed?: (category: string) => boolean;
    clearCategorySnooze?: (category: string) => void;
    muteDays?: (category: string, days: number) => void;
    muteUntil?: (category: string, untilTimestamp: number) => void;
    isCategoryMuted?: (category: string) => boolean;
    clearCategoryMute?: (category: string) => void;
    getMutedCategories?: () => Array<{ category: string; until: number; untilStr: string }>;
    getHistory: () => LvNoticePacket[];
    clearHistory?: () => void;
    markAllRead?: () => void;
    markRead?: (id: string) => void;
    getUnreadCount?: () => number;
    registerPlugin: (name: string, onRelinquish: () => void) => () => void;
    relinquish: (name: string) => void;
    destroy: () => void;
}

interface LvTickerSubscription {
    id: string;
    plugin: string;
    intervalMs: number;
    lastRun: number;
    callback: (now: Date) => void | Promise<void>;
}

interface LvTickerHub {
    version: number;
    hostPlugin: string;
    subscribe: (plugin: string, intervalMs: number, cb: (now: Date) => void) => () => void;
    onDateCross: (plugin: string, cb: (todayKey: string) => void) => () => void;
    destroy: () => void;
}

interface LvAiGatewayHub {
    version: number;
    setConfig: (cfg: LvAiConfig) => void;
    getConfig: () => LvAiConfig | null;
    chat: (opts: LvAiRequestOptions) => Promise<LvAiResponse>;
}

interface LvActivityStreamHub {
    version: number;
    record: (item: Omit<LvActivityRecord, "id" | "timestamp" | "timeStr">) => void;
    getTodayRecords: () => LvActivityRecord[];
    onActivity: (cb: (item: LvActivityRecord) => void) => () => void;
    formatAsMarkdown: () => string;
    getDailyStats: () => Record<string, number>;
}

export interface LvBackupAuthorization { token: string; }

interface LvBackupHub {
    version: number;
    register: (plugin: string, backupFn: () => Promise<Record<string, unknown>>, restoreFn: (data: Record<string, unknown>) => Promise<boolean>) => () => void;
    exportFull: (options?: { timeoutMs?: number; authorization?: LvBackupAuthorization }) => Promise<LvEcosystemFullBackup>;
    restoreFull: (
        bundle: LvEcosystemFullBackup,
        options?: { authorization?: LvBackupAuthorization; allowLegacy?: boolean; timeoutMs?: number },
    ) => Promise<LvBackupRestoreResult>;
    openExportDialog: () => Promise<void>;
    openRestoreDialog: (file?: File) => Promise<void>;
    getRegisteredPlugins?: () => string[];
}

interface LvLaunchpadHub {
    version: number;
    register: (item: LvLaunchpadItem) => () => void;
    getItems: () => Array<LvLaunchpadItem & { state: "pinned" | "docked" | "hidden" }>;
    setPluginState: (id: string, state: "pinned" | "docked" | "hidden") => void;
    movePluginOrder?: (id: string, direction: "up" | "down") => boolean;
    resetPluginOrder?: () => void;
    getPluginOrder?: () => string[];
    updateItem?: (id: string, patch: Partial<LvLaunchpadItem>) => void;
    executeAction: (id: string, actionName: string) => boolean;
    open: (mode?: "popover" | "center") => void;
    close: () => void;
    checkBedlineReminder?: (now?: Date) => boolean;
    openQuickNote?: () => void;
    openLifeLog?: () => void;
    openDiaryBottom?: () => Promise<void>;
    openTaskManager?: () => void;
    openNewTask?: () => void | Promise<void>;
    reloadUI?: () => void | Promise<void>;
    randomWalk?: () => void | Promise<void>;
    pasteToDailyNote?: () => void | Promise<void>;
    getQuickWorkspaceConfig?: () => LvQuickWorkspaceConfig;
    saveQuickWorkspaceConfig?: (patch: Partial<LvQuickWorkspaceConfig>) => void;
    openQuickWorkspaceConfig?: (tab?: string) => void;
}

interface LvOmnisearchHub {
    version: number;
    ownerSafe?: true;
    registerProvider: (plugin: string, provider: LvSearchProvider) => () => void;
    search: (keyword: string) => Promise<LvSearchResultItem[]>;
    searchStream?: (
        keyword: string,
        onUpdate: (hits: LvSearchResultItem[], status: LvOmnisearchStreamStatus) => void
    ) => Promise<LvSearchResultItem[]>;
}

interface LvAutomationHub {
    version: number;
    ownerSafe?: true;
    registerRule: (rule: LvAutomationRule) => () => void;
    trigger: (source: string, type: string, payload: unknown) => Promise<{ triggered: number; success: number }>;
    getRules: () => LvAutomationRule[];
    toggleRule: (ruleId: string, enabled: boolean) => void;
}

declare global {
    interface Window {
        __LV_NOTICE_HUB__?: LvNoticeHub;
        __LV_TICKER__?: LvTickerHub;
        __LV_SURFACE_STACK__?: LvSurfaceHandle[];
        __LV_DOC_LOCKS__?: Map<string, Promise<unknown>>;
        __LV_AI_GATEWAY__?: LvAiGatewayHub;
        __LV_ACTIVITY_STREAM__?: LvActivityStreamHub;
        __LV_LAUNCHPAD__?: LvLaunchpadHub;
        __LV_LAUNCHPAD_REGISTRY__?: Map<string, LvLaunchpadItem>;
        __LV_OMNISEARCH__?: LvOmnisearchHub;
        __LV_AUTOMATION__?: LvAutomationHub;
    }
}

/* ========================================================================= */
/* 4. 自包含现代 CSS 样式（毛玻璃 + 微悬浮 + 移动端自适应）                 */
/* ========================================================================= */

const LV_DARK_SEL = ":is([data-theme-mode=dark],[data-appearance=dark],body.body--dark,body.theme--dark,body.dark,[data-lv-theme=dark],html.dark)";
const LV_HOST_MOB = "#lv-notice-host{right:0;left:0;top:calc(var(--mobile-topbar-height,48px) + env(safe-area-inset-top,0px) + 8px);bottom:auto;z-index:10!important;align-items:center;padding:0 max(12px,env(safe-area-inset-right,0px)) 0 max(12px,env(safe-area-inset-left,0px));max-height:calc(100dvh - 140px);overflow-y:auto;overscroll-behavior:contain}";
const LV_STYLE_SCOPE = ":is([data-lv-ui],#lv-notice-host,#lv-launchpad-sheet-mask,#lv-launchpad-mobile-ball,#lvLaunchpadDesktopEntry,#lvLaunchpadMobileEntry,#lv-shared-block-capsule,.lv-shared-ba-capsule,.lv-bam,.lv-bam-mobile-mask,.lv-toast,.lv-qw-mask,.lv-desktop-launchpad-popover,.b3-dialog.xlc-sovereign-dialog)";
const STYLES = `${LV_STYLE_SCOPE}{--lv-z-float:960;--lv-z-pop:1000;--lv-z-sheet:1080;--lv-z-quick:1095;--lv-z-ai:1120;--lv-z-dock:1140;--lv-z-notice:10;--lv-z-modal:1300;--lv-z-confirm:1350;--lv-brand:var(--b3-theme-primary,#2563eb);--lv-font-mono:var(--b3-font-family-code,monospace);--lv-safe-surface: #ffffff;--lv-safe-surface-sub:#f8fafc;--lv-safe-text:#0f172a;--lv-safe-text-muted:#64748b;--lv-safe-border:#00000014}:is([data-theme-mode=dark],[data-appearance=dark],body.body--dark,body.theme--dark,html.dark,body.dark) ${LV_STYLE_SCOPE},${LV_STYLE_SCOPE}[data-lv-theme=dark]{--lv-safe-surface: #1e222b;--lv-safe-surface-sub:#272c37;--lv-safe-text:#f1f5f9;--lv-safe-text-muted:#94a3b8;--lv-safe-border:#ffffff1a}#lv-notice-host,#lv-launchpad-sheet-mask,#lv-launchpad-mobile-ball,#lvLaunchpadMobileEntry{box-sizing:border-box;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,sans-serif;letter-spacing:normal;text-transform:none;-webkit-font-smoothing:antialiased;&,*,*:before,*:after{box-sizing:border-box}button{font-family:inherit;text-transform:none;letter-spacing:normal}}#lvLaunchpadMobileEntry{position:relative}html.lv-entry-topbar-only #lv-launchpad-mobile-ball,html.lv-entry-ball-only #lvLaunchpadMobileEntry{display:none!important}#lv-notice-host{position:fixed;right:max(20px,env(safe-area-inset-right,0px));bottom:max(38px,calc(var(--b3-toolbar-height,0px) + 12px + env(safe-area-inset-bottom,0px)));transition:bottom .16s,right .16s;z-index:var(--lv-z-notice,10)!important;pointer-events:none;display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-height:calc(100dvh - 64px);overflow-y:auto;overscroll-behavior:contain;scrollbar-width:none}#lv-notice-host::-webkit-scrollbar{display:none}.lv-notice-more{pointer-events:auto;align-self:flex-end;border:1px solid #0f172a1a;background:#f1f5f9;color:#475569;font-size:11px;font-weight:700;padding:3px 9px;border-radius:999px;cursor:pointer;-webkit-tap-highlight-color:transparent}${LV_DARK_SEL} .lv-notice-more{background:#ffffff14;border-color:#ffffff1f;color:#cbd5e1}.lv-notice-card{--lv-nt-bg:#fffffff7;--lv-nt-border:#0f172a16;--lv-nt-text:#0f172a;--lv-nt-text-sub:#475569;--lv-nt-pill-bg:#f1f5f9;--lv-nt-accent:var(--lv-brand,#2563eb);--lv-nt-on-accent:#fff;pointer-events:auto;width:min(380px,calc(100dvw - 32px));padding:13px 15px;border-radius:14px;background:var(--lv-nt-bg);border:1px solid var(--lv-nt-border);box-shadow:0 10px 28px -6px #0f172a24;backdrop-filter:blur(14px) saturate(180%);-webkit-backdrop-filter:blur(14px) saturate(180%);color:var(--lv-nt-text);font-size:13px;line-height:1.45;transition:transform .25s ease-out,opacity .2s;position:relative;overflow:hidden}${LV_DARK_SEL} .lv-notice-card{--lv-nt-bg:#1c212df5;--lv-nt-border:#ffffff1a;--lv-nt-text:#f8fafc;--lv-nt-text-sub:#cbd5e1;--lv-nt-pill-bg:#ffffff14;box-shadow:0 14px 36px -6px #00000073}.lv-notice-card:before{content:"";position:absolute;top:0;left:0;bottom:0;width:3.5px;background:var(--lv-nt-accent);border-radius:14px 0 0 14px}.lv-notice-card[data-level=error]:before{background:var(--b3-theme-error,#ef4444)}.lv-notice-card[data-level=warn]:before{background:#f59e0b}.lv-notice-card[data-level=success]:before{background:#10b981}.lv-notice-header{display:flex;align-items:center;gap:6px;margin-bottom:6px}.lv-notice-source-badge{font-size:11.5px;font-weight:600;padding:1.5px 7px;border-radius:6px;background:#2563eb1a;color:var(--lv-nt-text-sub);line-height:1.4;white-space:nowrap}.lv-notice-title{font-weight:650;font-size:13px;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--lv-nt-text)}.lv-notice-repeat{font-size:10px;font-weight:700;font-variant-numeric:tabular-nums;padding:1px 5px;border-radius:10px;background:var(--lv-nt-accent);color:#fff}.lv-notice-close-btn{background:transparent;border:none;cursor:pointer;min-width:28px;min-height:28px;display:inline-flex;align-items:center;justify-content:center;padding:0;margin:-4px -4px 0 0;color:var(--lv-nt-text-sub);font-size:14px;line-height:1;border-radius:6px;touch-action:manipulation;transition:transform .15s,background .15s,color .15s}.lv-notice-close-btn:hover{background:var(--lv-nt-pill-bg);color:var(--lv-nt-text);transform:scale(1.08)}.lv-notice-close-btn:active{transform:scale(.92)}.lv-notice-body{font-size:12.5px;color:var(--lv-nt-text-sub);margin-bottom:8px;word-break:break-word;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;cursor:default}.lv-notice-body--expanded{-webkit-line-clamp:999;cursor:zoom-out}.lv-notice-actions{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin-top:4px}.lv-notice-btn{border:1px solid var(--lv-nt-border);cursor:pointer;font-size:11.5px;font-weight:600;padding:4px 10px;border-radius:7px;background:var(--lv-nt-pill-bg);color:var(--lv-nt-text);transition:background .15s,transform .1s;white-space:nowrap}.lv-notice-btn:hover{border-color:var(--lv-nt-accent);color:var(--lv-nt-accent)}.lv-notice-btn:active{transform:scale(.97)}.lv-notice-btn--primary{border-color:transparent;background:var(--lv-nt-accent);color:#fff!important}.lv-notice-btn--primary:hover{background:var(--lv-nt-accent)!important;color:#fff!important;filter:brightness(1.08)}.lv-notice-mute-toggle{margin-left:auto;flex-shrink:0}.lv-notice-mute-menu{display:flex;flex-wrap:wrap;align-items:center;gap:5px;width:100%;margin-top:6px;padding-top:6px;border-top:1px dashed var(--lv-nt-border)}.lv-notice-btn--mute{font-size:11px;font-weight:500;padding:3px 8px;border-radius:6px;background:transparent;color:var(--lv-nt-text-sub);border:1px solid var(--lv-nt-border)}.lv-notice-btn--mute:hover{background:var(--lv-nt-pill-bg);color:var(--lv-nt-text);border-color:var(--lv-nt-accent)}.lv-notice-capsule{pointer-events:auto;display:inline-flex;align-items:center;gap:6px;padding:6px 14px;border-radius:999px;max-width:min(520px,calc(100vw - 40px));background:#fffffff7;border:1px solid #0f172a17;box-shadow:0 8px 24px -4px #0f172a24;backdrop-filter:blur(14px);font-size:12.5px;font-weight:500;color:#0f172a;animation:lvNoticeFadeIn .25s ease-out}.lv-notice-capsule>:not(.lv-notice-capsule-msg){flex-shrink:0}.lv-notice-capsule-msg{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1 1 auto}${LV_DARK_SEL} .lv-notice-capsule{background:#1c212df5;border-color:#ffffff1a;color:#f8fafc;box-shadow:0 10px 28px -4px #00000073}.lv-notice-capsule-action{background:var(--lv-nt-accent,#3576c7);color:var(--lv-nt-on-accent,#fff);border:none;border-radius:999px;padding:2px 10px;font-size:11px;font-weight:500;cursor:pointer;margin-left:6px;line-height:1.4;transition:transform .15s ease-out,opacity .15s;white-space:nowrap}.lv-notice-capsule-action:hover{filter:brightness(1.1);transform:scale(1.05)}.lv-notice-capsule-action:active{transform:scale(.95)}@keyframes lvInlinePop{0%{transform:scale(1)}40%{transform:scale(1.12)}to{transform:scale(1)}}.lv-inline-feedback-active{animation:lvInlinePop .3s ease-out!important}.lv-inline-feedback--success{color:#10b981!important}.lv-inline-feedback--error{color:#ef4444!important}:is(body.body--mobile,[data-is-mobile=true]) ${LV_HOST_MOB}@media(max-width:640px){${LV_HOST_MOB}.lv-notice-card{width:100%;max-width:380px;padding:10px 12px;box-shadow:0 6px 20px #00000029;touch-action:pan-y}.lv-notice-header{margin-bottom:4px}.lv-notice-body{-webkit-line-clamp:2;margin-bottom:6px}.lv-notice-capsule{max-width:calc(100dvw - 24px);touch-action:pan-y}.lv-notice-close-btn,.lv-notice-btn,.lv-notice-capsule-action{touch-action:manipulation!important;-webkit-tap-highlight-color:transparent!important}.lv-notice-close-btn{min-width:44px!important;min-height:44px!important;padding:8px!important;display:inline-flex!important;align-items:center!important;justify-content:center!important}.lv-notice-btn{min-height:44px!important;padding:4px 10px!important;font-size:12px!important}.lv-notice-capsule-action{min-height:44px!important;padding:4px 12px!important;font-size:12px!important}}@keyframes lvNoticeFadeIn{0%{opacity:0;transform:translateY(8px) scale(.96)}to{opacity:1;transform:translateY(0) scale(1)}}#lv-launchpad-mobile-ball{position:fixed;z-index:var(--lv-z-float,960);width:46px;height:46px;border-radius:999px;display:grid;place-items:center;color:#0f172a;background:#ffffffeb;border:1px solid #0f172a1a;box-shadow:0 6px 20px #0f172a29,inset 0 1px #fffc;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);-webkit-tap-highlight-color:transparent;touch-action:none;cursor:pointer;transition:left .22s ease-out,transform .26s ease-out,opacity .2s,box-shadow .2s}${LV_DARK_SEL} #lv-launchpad-mobile-ball{color:#f8fafc;background:#1e2431e6;border-color:#ffffff1f;box-shadow:0 6px 22px #00000073,inset 0 1px #ffffff14}#lv-launchpad-mobile-ball:active,#lv-launchpad-mobile-ball.lv-ball-pressing{transform:scale(.92);box-shadow:0 4px 16px #2563eb47,0 0 0 3px #2563eb29}#lv-launchpad-mobile-ball.lv-ball-edge-left.lv-ball-idle,#lv-launchpad-mobile-ball.lv-ball-edge-left.lv-ball-immersive{transform:translate(-40%) scale(.9);opacity:.55}#lv-launchpad-mobile-ball.lv-ball-edge-right.lv-ball-idle,#lv-launchpad-mobile-ball.lv-ball-edge-right.lv-ball-immersive{transform:translate(40%) scale(.9);opacity:.55}#lv-launchpad-mobile-ball.lv-ball-dragging{transition:none;transform:scale(1.1);opacity:.96;z-index:calc(var(--lv-z-float,960) + 30)}#lv-launchpad-mobile-ball.lv-ball-suppressed{display:none!important;pointer-events:none!important}@keyframes lvSpin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}#lv-shared-block-capsule.lv-shared-ba-capsule{position:fixed;top:0;left:0;will-change:transform;z-index:var(--lv-z-float,960);pointer-events:auto;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;padding:0;border-radius:var(--b3-border-radius,6px);background:transparent;color:var(--b3-theme-on-surface-light,var(--b3-theme-on-surface,#64748b));border:none;box-shadow:none;opacity:.42;transition:opacity .15s,background-color .15s;user-select:none}#lv-shared-block-capsule.lv-shared-ba-capsule:hover,#lv-shared-block-capsule.lv-shared-ba-capsule:focus-within{opacity:.95;background:var(--b3-list-hover,#8080801a)}#lv-shared-block-capsule .lv-shared-ba-capsule__trigger{width:26px;height:26px;padding:0;border:none;background:transparent;color:inherit;cursor:pointer;border-radius:var(--b3-border-radius,6px);display:inline-flex;align-items:center;justify-content:center}#lv-shared-block-capsule.lv-shared-ba-capsule[data-readonly=true] .lv-shared-ba-capsule__trigger{color:var(--b3-card-warning-color,#d97706)}@media(max-width:640px),(pointer:coarse){.lv-bam{position:fixed!important;left:0!important;right:0!important;bottom:0!important;top:auto!important;width:100%!important;max-width:100vw!important;max-height:75dvh!important;border-radius:16px 16px 0 0!important;padding-bottom:max(12px,env(safe-area-inset-bottom,12px))!important}.lv-bam .lv-bam-item,.lv-bam .lv-bam-store-btn{min-height:44px!important;padding:10px 14px!important;font-size:14px!important}.lv-bam .lv-bam__kbd-num,.lv-bam .lv-bam__footer{display:none!important}#lv-shared-block-capsule{display:none!important}}@media print{#lvLaunchpadDesktopEntry,#lvLaunchpadMobileEntry,#lv-desktop-launchpad-popover,#lv-launchpad-sheet-mask,#lv-launchpad-mobile-ball,#lv-notice-host,#lv-quick-workspace-mask,#lv-block-assistant-portal,#lv-shared-block-capsule,#lv-block-ai-result-card,#lv-block-type-picker-root,#lv-block-action-store-mask,#lv-ai-tier4-confirm-mask,#lv-ai-wait-overlay-mask,.lv-ai-wait-mask,.lv-bam,.lv-bam-mobile-mask,.lv-card-badge-pill,.lv-shared-ba-capsule,.lv-toast,.lv-floating-note,.lv-qw-mask,.lv-desktop-launchpad-popover{display:none!important;visibility:hidden!important}}`;

const STYLES_VERSION = "4.4";
const CHUNK_STYLE_SPLIT_MARKER = "/*lv-chunk-split*/";
const LEGACY_CHUNK_STYLE_SPLIT_MARKER = "/*__LV_CHUNK__*/";
const cmpVer = (a: string | null | undefined, b: string): number => {
    const x = String(a || "").split("."), y = b.split(".");
    for (let i = 0; i < Math.max(x.length, y.length); i++) {
        const d = (+(x[i] ?? 0) || 0) - (+(y[i] ?? 0) || 0);
        if (d) return d;
    }
    return 0;
};
const getStyleTarget = () => {
    const d = getDoc() ? getDoc() : null;
    const t = d?.head || d?.body;
    return d && isFn(d.createElement) && t && isFn(t.appendChild) ? [d, t] as const : null;
};

function ensureStyles(): void {
    const p = getStyleTarget();
    if (!p) return;
    const [d, t] = p;
    const ex = d.getElementById?.("lv-notice-styles");
    if (ex && ex.isConnected === false) t.appendChild(ex);
    if (ex && cmpVer(ex.getAttribute?.("data-lv-ver"), STYLES_VERSION) >= 0 && ex.textContent) return;
    const had = ex?.getAttribute?.("data-lv-chunks"), old = ex?.textContent || "";
    const el = ex || mk(d,"style");
    el.id = "lv-notice-styles";
    el.setAttribute?.("data-lv-ver", STYLES_VERSION);
    el.removeAttribute?.("data-lv-chunks");
    el.textContent = STYLES;
    if (!ex) t.appendChild(el);
    const bag = getW() ? readLegacyOrSlot<Record<string, string>>(getW(), SLOT_KIT_CHUNK_STYLES, LEGACY_STYLES) : null;
    if (bag && isObj(bag)) for (const [k, v] of Object.entries(bag)) if (isStr(v) && v) injectChunkStyles(k, v, true);
    if (had) {
        const newAt = old.indexOf(CHUNK_STYLE_SPLIT_MARKER);
        const legacyAt = newAt >= 0 ? -1 : old.indexOf(LEGACY_CHUNK_STYLE_SPLIT_MARKER);
        const nl = newAt >= 0 ? newAt + CHUNK_STYLE_SPLIT_MARKER.length
            : legacyAt >= 0 ? legacyAt + LEGACY_CHUNK_STYLE_SPLIT_MARKER.length
            : old.indexOf("\n") + 1;
        const leg = nl > 0 ? old.slice(nl).trim() : "";
        if (leg) injectChunkStyles("legacy", leg, true);
    }
}

export const LV_ECOSYSTEM_TOGGLES_KEY = "lv_ecosystem_toggles_v1";
const LV_ECOSYSTEM_PLUGIN_IDS = ["siyuan-checkin","siyuan-home","siyuan-contacts","siyuan-glean","siyuan-lv-cards","siyuan-exam","xiaolv-common","siyuan-speed-switch"] as const;

export interface LvEcosystemToggles {
    blockAssistant: boolean; blockAssistantAltBOnly: boolean; launchpad: boolean; noticeCenter: boolean;
    externalModalHarmonizer: boolean; nativeMessageBridge: boolean; aiSiyuanOnly: boolean;
    aiSharedKeyAllowedPlugins: Record<string, boolean>; activityLog: boolean; autoSnapshotVault: boolean;
}

export const STANDARD_SUBDIR_MAP = Object.freeze({
    "siyuan-checkin": "/01-小驴打卡", "siyuan-home": "/02-小驴管家",
    "siyuan-contacts": "/03-小驴人脉", "siyuan-glean": "/04-小驴拾遗",
    "siyuan-lv-cards": "/05-小驴闪卡", "siyuan-exam": "/06-小驴考试",
    "xiaolv-common": "/07-小驴常用", "siyuan-speed-switch": "/08-小驴雷切",
} as const);

const SOURCE_ALIAS_MAP: Record<string, string> = {};
for (const [id, dir] of Object.entries(STANDARD_SUBDIR_MAP)) {
    const zh = dir.slice(4), short = id === "xiaolv-common" ? "common" : id.replace(/^(?:siyuan|xiaolv)-/, "");
    const aliases = [short, zh.slice(2), zh];
    if (id === "siyuan-lv-cards") aliases.push("cards");
    if (id === "siyuan-speed-switch") aliases.push("raikiri", "leiqie");
    for (const a of aliases) SOURCE_ALIAS_MAP[a] = id;
}

type LvAiPolicyBlockCode = "ai_siyuan_only" | "ai_shared_key_denied" | "ai_origin_mismatch";

class LvAiPolicyBlockedErrorImpl extends Error {
    readonly code: LvAiPolicyBlockCode;
    readonly pluginId: string;
    readonly channel: string;
    constructor(code: LvAiPolicyBlockCode, pluginId = "", channel = "", message?: string) {
        const defaultMsg =
            code === "ai_siyuan_only"
                ? "仅允许思源本体 AI"
                : code === "ai_shared_key_denied"
                ? "未授权共享 AI Key"
                : "目标域名不一致";
        super(message || defaultMsg);
        this.name = "LvAiPolicyBlockedError"; this.code = code; this.pluginId = pluginId; this.channel = channel;
    }
}

/**
 * 统一错误类身份：notice-kit 与 lv-ai-gate 是两个独立分发的模块，
 * 同 window 下还可能多插件共载多份实例。用共享槽位收敛到同一个构造器，
 * 保证 `window.__LV_AI_GATE__` 被 gate 覆盖后抛出的错误仍能通过
 * `instanceof LvAiPolicyBlockedError`（闪卡 Wave 1 真机风险）。
 */
const lvAiErrHost: any = getW() ?? globalThis;
export const LvAiPolicyBlockedError: typeof LvAiPolicyBlockedErrorImpl =
    lvAiErrHost.__LV_AI_BLOCKED_ERR__ || (lvAiErrHost.__LV_AI_BLOCKED_ERR__ = LvAiPolicyBlockedErrorImpl);
/** 与同名 const 合并到类型空间：插件侧可继续把 `LvAiPolicyBlockedError` 当类型标注（TS2749 修复）。 */
export type LvAiPolicyBlockedError = LvAiPolicyBlockedErrorImpl;

function getCoreAiGateDelegate(): any {
    const w = getW() ? (getW() as any) : null;
    const g = getGlobal();
    const ex = w?.__LV_AI_GATE__ || g?.__LV_AI_GATE__;
    if (ex?.assertLvAiChannelAllowed && !ex.__isShellBridge) return ex;
    return null;
}

function createLvAiGateShell() {
    return {
        __isShellBridge: true, __lvNoticeGateShell: true, normalizeLvPluginId, resolveLvAiDestinationLabel,
        getLvEcosystemToggles, setLvEcosystemToggles, isLvPluginSharedKeyAllowed,
        assertLvAiChannelAllowed, LvAiPolicyBlockedError,
    };
}

export function normalizeLvPluginId(source?: string | null): string {
    const d = getCoreAiGateDelegate();
    if (d?.normalizeLvPluginId) return d.normalizeLvPluginId(source);
    const raw = String(source || "").trim().toLowerCase();
    if (!raw) return "";
    if (SOURCE_ALIAS_MAP[raw]) return SOURCE_ALIAS_MAP[raw]!;
    return raw;
}

export function resolveLvAiDestinationLabel(ctx: { channel?: string; endpoint?: string; url?: string }) {
    const d = getCoreAiGateDelegate();
    if (d?.resolveLvAiDestinationLabel) return d.resolveLvAiDestinationLabel(ctx);
    const ch = String(ctx?.channel || "").trim().toLowerCase();
    const rawUrl = String(ctx?.url || ctx?.endpoint || "").trim();
    let origin = "", hostname = "", pathname = "";
    if (rawUrl.startsWith("/") && !rawUrl.startsWith("//")) {
        try { pathname = decodeURIComponent(rawUrl); } catch { /* ignore */ }
        if (/[\\?#]|\.\.|%(?:2e|5c)/i.test(pathname)) pathname = "";
    } else if (rawUrl) { try { const u = new URL(rawUrl); origin = u.origin; hostname = u.hostname; pathname = u.pathname; } catch { /* ignore */ } }
    if (ch === "rule_fallback") return { kind: "rule_fallback", label: "本地离线规则", hostname: "local", origin: "" };
    if (((ch === "siyuan" || ch === "siyuan_editor" || ch === "siyuan_legacy") && (!rawUrl || (!origin && pathname.startsWith("/api/ai/")))) || (!ch && !origin && pathname.startsWith("/api/ai/"))) {
        return { kind: "siyuan", label: "思源内置 AI", hostname: "siyuan-kernel", origin: "" };
    }
    if (ch === "public_free") return { kind: "public_free", label: "免密公用池", hostname: hostname || "text.pollinations.ai", origin: origin || "https://text.pollinations.ai" };
    if (ch === "ollama") return { kind: "ollama", label: "本地 Ollama", hostname: hostname || "127.0.0.1", origin: origin || "http://127.0.0.1:11434" };
    return { kind: "user_custom", label: hostname ? `用户自配 ${hostname}` : "用户自配外部接口", hostname, origin };
}

/**
 * 开关缓存必须是跨 bundle 真单例：8 个插件各自内联一份 lv-notice-kit，
 * module-local 缓存会让其余 7 仓一直读旧值（本仓刷新后别仓仍是脏的）。
 */
function getEcosystemToggleCache(): { value: LvEcosystemToggles | null } {
    ensureNoticeCompatRuntime();
    return sharedSlotWin<{ value: LvEcosystemToggles | null }>(LV_SHARED_SLOTS.ecosystemToggles, "__LV_ECOSYSTEM_TOGGLES_CACHE_V1__", () => ({ value: null }));
}

export function getLvEcosystemToggles(): LvEcosystemToggles {
    const d = getCoreAiGateDelegate();
    if (d?.getLvEcosystemToggles) return d.getLvEcosystemToggles();
    const cache = getEcosystemToggleCache();
    if (cache.value) return cache.value;
    const ls = getSafeLocalStorage();
    const allowed: Record<string, boolean> = {};
    for (const id of LV_ECOSYSTEM_PLUGIN_IDS) allowed[id] = true;
    const def: LvEcosystemToggles = { blockAssistant: false, blockAssistantAltBOnly: false, launchpad: true, noticeCenter: true, externalModalHarmonizer: false, nativeMessageBridge: true, aiSiyuanOnly: false, aiSharedKeyAllowedPlugins: allowed, activityLog: true, autoSnapshotVault: true };
    if (!ls) return def;
    try {
        const parsedRaw = ls.getItem(LV_ECOSYSTEM_TOGGLES_KEY);
        const p = parsedRaw ? JSON.parse(parsedRaw) : null;
        const ba = ls.getItem("lv_block_assistant_enabled_v1");
        if (p?.aiSharedKeyAllowedPlugins) for (const [k, v] of Object.entries(p.aiSharedKeyAllowedPlugins)) if (typeof v === "boolean") allowed[normalizeLvPluginId(k) || k] = v;
        cache.value = { blockAssistant: ba === "true" ? true : ba === "false" ? false : p?.blockAssistant === true, blockAssistantAltBOnly: p?.blockAssistantAltBOnly === true, launchpad: p?.launchpad !== false, noticeCenter: p?.noticeCenter !== false, externalModalHarmonizer: p?.externalModalHarmonizer === true, nativeMessageBridge: p?.nativeMessageBridge !== false, aiSiyuanOnly: p?.aiSiyuanOnly === true, aiSharedKeyAllowedPlugins: allowed, activityLog: p?.activityLog !== false, autoSnapshotVault: p?.autoSnapshotVault !== false };
        return cache.value;
    } catch { return def; }
}

export function setLvEcosystemToggles(patch: Partial<LvEcosystemToggles>): LvEcosystemToggles {
    const d = getCoreAiGateDelegate();
    let next: LvEcosystemToggles;
    if (d?.setLvEcosystemToggles) next = d.setLvEcosystemToggles(patch);
    else {
        const cur = getLvEcosystemToggles();
        const nextAllowed = { ...cur.aiSharedKeyAllowedPlugins };
        if (patch.aiSharedKeyAllowedPlugins) for (const [k, v] of Object.entries(patch.aiSharedKeyAllowedPlugins)) if (typeof v === "boolean") nextAllowed[normalizeLvPluginId(k) || k] = v;
        next = { ...cur, ...patch, aiSharedKeyAllowedPlugins: nextAllowed };
        getEcosystemToggleCache().value = next;
        const ls = getSafeLocalStorage();
        try { ls?.setItem(LV_ECOSYSTEM_TOGGLES_KEY, JSON.stringify(next)); if (typeof patch.blockAssistant === "boolean") ls?.setItem("lv_block_assistant_enabled_v1", patch.blockAssistant ? "true" : "false"); } catch { /* ignore */ }
        try { if (getW()) getW().dispatchEvent?.(new CustomEvent("lv-ecosystem-toggles-changed", { detail: next })); } catch { /* ignore */ }
        if (patch.aiSiyuanOnly !== undefined || patch.aiSharedKeyAllowedPlugins !== undefined) {
            bumpLvAiConfigEpoch("ai_privacy_toggle", { aiSiyuanOnly: next.aiSiyuanOnly });
        }
    }
    if (typeof patch.blockAssistant === "boolean") {
        const ba = getBaSharedState() as any;
        ba.cachedEnabled = patch.blockAssistant;
        ba.baWriteEpoch = (ba.baWriteEpoch || 0) + 1;
    }
    notifyPrefsDirty();
    applyEcosystemToggleSideEffects(next);
    return next;
}

function isLvPluginSharedKeyAllowed(source?: string | null): boolean {
    const t = getLvEcosystemToggles(); const pid = normalizeLvPluginId(source);
    // KIT-08：本地/独立加载默认拒绝；空/未知/非白名单来源必须显式为 true 才允许。
    if (!pid || !(LV_ECOSYSTEM_PLUGIN_IDS as readonly string[]).includes(pid)) return false;
    return t.aiSharedKeyAllowedPlugins[pid] === true;
}

export function assertLvAiChannelAllowed(ctx: { source?: string; pluginId?: string; channel?: string; endpoint?: string; url?: string; usesSharedKey?: boolean; expectedOrigin?: string }) {
    const d = getCoreAiGateDelegate();
    if (d?.assertLvAiChannelAllowed) return d.assertLvAiChannelAllowed(ctx);
    const pluginId = normalizeLvPluginId(ctx?.pluginId || ctx?.source);
    const t = getLvEcosystemToggles();
    const dest = resolveLvAiDestinationLabel(ctx || {});
    if (t.aiSiyuanOnly === true && dest.kind !== "siyuan" && dest.kind !== "rule_fallback") throw new LvAiPolicyBlockedError("ai_siyuan_only", pluginId, dest.kind);
    if (ctx?.usesSharedKey === true && !isLvPluginSharedKeyAllowed(pluginId)) throw new LvAiPolicyBlockedError("ai_shared_key_denied", pluginId, dest.kind);
    const exp = String(ctx?.expectedOrigin || "").trim();
    if (exp && dest.kind !== "siyuan" && dest.kind !== "rule_fallback" && (!dest.origin || dest.origin !== exp)) throw new LvAiPolicyBlockedError("ai_origin_mismatch", pluginId, dest.kind);
    return { ...dest, pluginId };
}

function applyEcosystemToggleSideEffects(toggles: LvEcosystemToggles): void {
    try {
        if (!toggles.launchpad && getDoc()) {
            restoreTopBarConvergence();
            closeDesktopLaunchpadPopover(true); closeMobileSheet(true);
            for (const id of [DESKTOP_ENTRY_ID, MOBILE_ENTRY_ID, MOBILE_BALL_ID]) { try { byId(id)?.remove(); } catch { /* ignore */ } }
        } else if (toggles.launchpad && getDoc()) {
            if (getSharedDesktopEntryOwners().size > 0) { buildDesktopEntryButton(true); scheduleTopBarConvergence(40); }
            if (getSharedMobileEntryOwners().size > 0) scheduleMobileEntryDom(20);
        }
        if (toggles.blockAssistant === false || toggles.blockAssistantAltBOnly === true) { try { getBlockAssistantHub().dispose(); } catch { /* ignore */ } }
        if (toggles.autoSnapshotVault === false) { try { lvSnapshotVault.cancelScheduledBackups(); } catch { /* ignore */ } }
        if (getW()) {
            const wAny = getW() as any;
            const mh = wAny.__LV_MODAL_HARMONIZER__;
            if (toggles.externalModalHarmonizer !== true) {
                try { mh?.restoreHidden?.(); } catch { /* ignore */ }
            } else {
                try { wAny.__LV_MODAL_HARMONIZER_WIRER__?.(); } catch { /* ignore */ }
                try { wAny.__LV_MODAL_HARMONIZER__?.resume?.(); } catch { /* ignore */ }
            }
        }
    } catch { /* ignore */ }
}

export function bindVisualViewportInset(el: HTMLElement | null | undefined, options?: { keyboardThreshold?: number; maxHeightProp?: string; onUpdate?: (s: { keyboardOpen: boolean; viewportHeight: number; offsetTop: number }) => void }): () => void {
    if (!el || !getW()) return () => {};
    const threshold = options?.keyboardThreshold ?? 110;
    const sync = () => {
        const vv = (getW() as any).visualViewport; const winH = getW().innerHeight || 800; const vvH = vv?.height ?? winH; const vvTop = vv?.offsetTop ?? 0; const keyboardOpen = winH - vvH > threshold;
        try {
            el.style.setProperty("--lv-vv-h", `${Math.round(vvH)}px`);
            if (options?.maxHeightProp) el.style.setProperty(options.maxHeightProp, `${Math.max(180, Math.round(vvH - 24))}px`);
            if (keyboardOpen) el.setAttribute?.("data-keyboard-open", "true"); else el.removeAttribute?.("data-keyboard-open");
        } catch { /* ignore */ }
        options?.onUpdate?.({ keyboardOpen, viewportHeight: vvH, offsetTop: vvTop });
    };
    sync();
    const vv = (getW() as any).visualViewport;
    vv?.addEventListener?.("resize", sync); vv?.addEventListener?.("scroll", sync); getW().addEventListener?.("resize", sync);
    return () => { vv?.removeEventListener?.("resize", sync); vv?.removeEventListener?.("scroll", sync); getW().removeEventListener?.("resize", sync); };
}

function injectChunkStyles(chunkId: string, cssText: string, skipEnsure?: boolean): void {
    if (!cssText) return;
    if (!skipEnsure) ensureStyles();
    const p = getStyleTarget();
    if (!p) return;
    const [d, t] = p;
    const sid = String(chunkId || "").replace(/[^a-zA-Z0-9_-]/g, "-") || "chunk";
    const id = `lv-chunk-style-${sid}`, len = String(cssText.length);
    const w = getW() ? (getW() as any) : null;
    if (w) sharedSlotWin<Record<string, string>>(SLOT_KIT_CHUNK_STYLES, LEGACY_STYLES, () => ({}))[chunkId] = cssText;
    const ex = d.getElementById?.(id);
    if (ex) {
        if (ex.isConnected === false) t.appendChild(ex);
        if (ex.getAttribute?.("data-lv-chunk-len") === len && ex.textContent === cssText) return;
    }
    const el = ex || mk(d,"style");
    el.id = id;
    el.setAttribute?.("data-lv-chunk", chunkId);
    el.setAttribute?.("data-lv-chunk-len", len);
    el.textContent = cssText;
    if (!ex) t.appendChild(el);
}

const LV_PLUGIN_ID_RE = /xiaolv|siyuan-(checkin|home|contacts|glean|lv-cards|exam|speed-switch)/i;
const getHostPlugins = (w: any): any[] => w?.siyuan?.ws?.app?.plugins || w?.app?.plugins || [];

export function resolveLvAssetBase(preferredPluginId?: string): string {
    try {
        const loc = getSafeLocation();
        const proto = String(loc?.protocol || "").toLowerCase();
        if (proto !== "http:" && proto !== "https:") return "./";
        const pathname = String(loc?.pathname || "");
        const stageIdx = pathname.indexOf("/stage/");
        const basePrefix = stageIdx >= 0 ? pathname.slice(0, stageIdx) : "";
        let pid = String(preferredPluginId || "").trim();
        let assetBase = "";
        try {
            const reg = getSharedLaunchpadRegistry();
            if (!pid) {
                const leader = selectLaunchpadLeader(reg);
                if (leader) { pid = leader.id; assetBase = leader.rank.base; }
            } else {
                const item = reg.get(pid);
                if (item) assetBase = getLaunchpadLeaderRank(item).base;
            }
        } catch { /* ignore */ }
        if (!pid && getW()) {
            const ps = getHostPlugins(getW());
            const found = isArr(ps) ? ps.find((p: any) => p?.name && LV_PLUGIN_ID_RE.test(p.name)) : null;
            if (found?.name) pid = found.name;
        }
        if (assetBase) return assetBase.endsWith("/") ? assetBase : `${assetBase}/`;
        return pid ? `${basePrefix}/plugins/${encodeURIComponent(pid)}/` : "./";
    } catch { return "./"; }
}

const fallbackChunkInstanceCache = new Map<string, any>();

function getChunkInstanceMap(): Map<string, any> {
    if (!getW()) return fallbackChunkInstanceCache;
    const w = getW() as any, cur = w.__LV_KIT_CHUNK_INSTANCES__;
    if (cur && isFn(cur.get) && isFn(cur.set)) return cur;
    const map = new Map<string, any>();
    if (cur && isObj(cur)) for (const [k, v] of Object.entries(cur)) if (v) map.set(k, v);
    return (w.__LV_KIT_CHUNK_INSTANCES__ = map);
}

const CK_AI = "lv-kit-ai-hub", CK_BA = "lv-kit-ba-store", CK_CMP = "lv-kit-compass", CK_CMP_SET = "lv-kit-compass-settings", CK_DAILY = "lv-kit-compass-daily", CK_DCK = "lv-kit-compass-dock", CK_REC = "lv-kit-reconcile", CK_VLT = "lv-kit-vault", BRIDGE_REV = 215;
const PROMISES_KEY = "__LV_KIT_CHUNK_PROMISES__", CHUNKS_KEY = "__LV_KIT_CHUNKS__";

/* ===== LP4：分包故障隔离。重逻辑在 lv-safe-mode.ts，这里只保留薄入口。 ===== */
export function retryLvKitChunk<T = any>(chunkName: string): Promise<T> {
    if (getW()) delete (getW() as any)[PROMISES_KEY]?.[chunkName];
    K?.reset?.(chunkName);
    return loadLvKitChunk<T>(chunkName);
}

/* ===== OPT-00：写入口加密本守卫（自包含，chunk 通过 host 调用，避免运行时 import） ===== */

interface LvEncryptedWriteTarget {
    /** 已确定的笔记本 ID；与 docId 二选一。 */
    notebookID?: string;
    /** 文档 / 块 ID：自动经只读 SQL 解析所属笔记本。 */
    docId?: string;
    /** 被拒绝的动作描述，如「日记写入」「LifeLog 写入」。 */
    action?: string;
}

interface LvEncryptedNotebookCache {
    map: Map<string, string> | null;
    at: number;
    pending: Promise<Map<string, string>> | null;
}

const encryptedNotebookCache: LvEncryptedNotebookCache = { map: null, at: 0, pending: null };

async function loadEncryptedNotebookMap(): Promise<Map<string, string>> {
    const now = Date.now();
    if (encryptedNotebookCache.map && now - encryptedNotebookCache.at < 30_000) return encryptedNotebookCache.map;
    if (encryptedNotebookCache.pending) return encryptedNotebookCache.pending;
    const task = (async (): Promise<Map<string, string>> => {
        try {
            const res = await lvKernelPost("/api/notebook/lsNotebooks", {});
            const list = res?.code === 0 && isArr((res as any)?.data?.notebooks) ? (res as any).data.notebooks : null;
            if (!list) throw 0;
            const next = new Map<string, string>();
            for (const nb of list) {
                const id = String(nb?.id ?? "").trim();
                if (!id) continue;
                const state = String(nb?.state ?? "").trim();
                if (nb?.encrypted === true || nb?.unlocked === true || ["Locked", "Unlocked", "Unlocking", "Locking"].includes(state)) {
                    next.set(id, String(nb?.name ?? "").trim() || id);
                }
            }
            encryptedNotebookCache.map = next;
            encryptedNotebookCache.at = Date.now();
            return next;
        } finally {
            encryptedNotebookCache.pending = null;
        }
    })();
    encryptedNotebookCache.pending = task;
    return task;
}

/**
 * OPT-00 写入口统一守卫：命中加密本立即抛 `EncryptedNotebookError`（可被 `isEncryptedNotebookError` 识别）；
 * 3.8 内核 IO/查询异常 fail-open，3.9+ 及版本未知时 fail-closed。只读，不写任何数据。
 */
export async function assertLvEncryptedWriteTarget(target: LvEncryptedWriteTarget | null | undefined): Promise<void> {
    const action = String(target?.action ?? "").trim() || "写入";
    let notebookID = String(target?.notebookID ?? "").trim();
    try {
        if (!notebookID) {
            const docId = String(target?.docId ?? "").trim();
            if (!docId) return;
            const res = await lvKernelPost("/api/query/sql", { stmt: `SELECT box FROM blocks WHERE id='${escapeSql(docId)}' LIMIT 1` });
            notebookID = res?.code === 0 && isArr(res.data) ? String(res.data[0]?.box ?? "").trim() : "";
            if (!notebookID) throw 0;
        }
        const map = await loadEncryptedNotebookMap();
        const name = map.get(notebookID);
        if (!name) return;
        const err = new Error(`「${name}」是加密笔记本，暂不支持${action}。请改用普通笔记本。`);
        (err as any).name = "EncryptedNotebookError";
        (err as any).notebookName = name;
        (err as any).notebookIDs = [notebookID];
        throw err;
    } catch (err) {
        if ((err as any)?.name === "EncryptedNotebookError") throw err;
        if (/^3\.8(?:\.|$)/.test((globalThis as any).siyuan?.config?.system?.kernelVersion)) return;
        throw Object.assign(Error("无法确认加密笔记本状态，已阻止写入"), { name: "EncryptedNotebookError" });
    }
}

/**
 * W5-B3 fix：daily 子分包（lv-kit-compass-daily）经 host.extractAppendIds /
 * extractAppendIdsList 解析 appendBlock 返回的 doOperations。notice-kit 也可能先于
 * compass 初始化 daily（如 withDocLock/withDailyNoteLock 先触发），因此 host bridge
 * 必须与 chunks/lv-kit-compass.ts 的 extractAppendIds / extractAppendIdsList 保持同实现；
 * 否则 daily 回退空 parser，ensureXiaolvDiaryZone 会抛 appendBlock returned no zoneHeadingId。
 */
function extractAppendIds(resData: any): { blockId?: string; docId?: string } {
    try {
        const op = Array.isArray(resData) ? resData[0]?.doOperations?.[0] : resData?.doOperations?.[0];
        if (op && typeof op === "object") {
            return {
                blockId: typeof op.id === "string" ? op.id : undefined,
                docId: typeof op.rootID === "string" ? op.rootID : (typeof op.parentID === "string" ? op.parentID : undefined),
            };
        }
    } catch { /* ignore */ }
    return {};
}

function extractAppendIdsList(resData: any): { ids: string[]; docId?: string; blockId?: string } {
    try {
        const ops = Array.isArray(resData) ? resData[0]?.doOperations : resData?.doOperations;
        if (Array.isArray(ops)) {
            const ids = ops
                .map((op: any) => (op && typeof op.id === "string" ? op.id : ""))
                .filter(Boolean) as string[];
            const rootId = ops.find((op: any) => op && typeof op.rootID === "string")?.rootID;
            const parentId = ops.find((op: any) => op && typeof op.parentID === "string")?.parentID;
            const docId = typeof rootId === "string" ? rootId : (typeof parentId === "string" ? parentId : undefined);
            return { ids, docId, blockId: ids[0] };
        }
    } catch { /* ignore */ }
    return { ids: [] };
}

function buildChunkHostBridge(): any {
    const w = getW() ? getW() : ({} as any);
    const d = getDoc() ? getDoc() : undefined;
    const ba = getBaSharedState();
    const g = globalThis as any, gOrW = (k: string, bindGlobal = false) => {
        const v = g[k] !== undefined ? g[k] : w[k];
        return bindGlobal && isFn(v) ? v.bind(g) : v;
    };
    const bridge: any = {
        pushDiagError, assertLvEncryptedWriteTarget,
        window: w, document: d, localStorage: getSafeLocalStorage(),
        PROTOCOL_VERSION, ensureStyles, injectChunkStyles, safeRequire, resolveLvAssetBase, safeNodeContains, bumpLvAiConfigEpoch,
        BroadcastChannel: gOrW("BroadcastChannel"),
        getLvEcosystemToggles, setLvEcosystemToggles, resolveLvAiDestinationLabel,
        getTodayKey, getSafeLocalStorage, escapeHtml, lvSurfaceStack, withDocLock, getNotifyFocusUntil, isNotifyFocusActive, setNotifyFocusUntil, clearNotifyFocus, isSiyuanSyncInProgress,
        lvNotify, persistSecretToSiyuanSlot, getAiHub, getActivityHub, lvActivity, lvBackup, LV_FEEDBACK_QQ_GROUP, LV_FEEDBACK_EMAIL, openJoinQqGroup, lvEcosystem,
        getMuteSyncBag, loadMuteUntilMap, saveMuteUntilMap, NOTICE_MUTE_FILE_PATH, isXiaoLvHubNotebook,
        getSharedDailyNoteFlightMap: () => getSharedDailyNotePromiseLock().flightMap, withDailyNoteLock,
        getCompassChunkSync: () => getInitializedChunkSync(CK_CMP),
        loadCompassChunk: () => loadLvKitChunk(CK_CMP),
        getCompassSettingsChunkSync: () => getInitializedChunkSync(CK_CMP_SET),
        loadCompassSettingsChunk: () => loadLvKitChunk(CK_CMP_SET),
        getCompassDockChunkSync: () => getInitializedChunkSync(CK_DCK),
        loadCompassDockChunk: () => loadLvKitChunk(CK_DCK),
        openConflictResolverDialog,
        getReconciliationWhitelist, saveReconciliationWhitelist, addReconciliationWhitelist, removeReconciliationWhitelist, isReconciliationWhitelisted,
        formatSyTimestamp, formatBlockType, isBenignHomonymTitle,
        getLvAiJudge: () => getInitializedChunkSync(CK_AI)?.lvAiJudge ?? lvAiJudge,
        getAiHubUi: () => getInitializedChunkSync(CK_AI),
        loadAiHubUi: () => loadLvKitChunk(CK_AI),
        mountLvAiThinkingCard, getLvAiPresetStages,
        getLaunchpadStates, restoreAllHiddenPlugins, getLaunchpadHub, getSharedLaunchpadRegistry,
        MOBILE_ENTRY_ID, DESKTOP_ENTRY_ID, MOBILE_SHEET_ID, isMobileFrontend, hapticFeedback, getMobileEntryMode, setMobileEntryMode, refreshEntryBadgeDot,
        getLastMobileTopbarTap: () => getLaunchpadRuntimeBag().lastMobileTopbarTap,
        setLastMobileTopbarTap: (val: { ts: number; x: number; y: number }) => { getLaunchpadRuntimeBag().lastMobileTopbarTap = val; },
        getLaunchpadRuntimeBag, syncTopBarConvergence, DESKTOP_POPOVER_ID, iconIdCandidates, bedlineDue,
        isDesktopPopoverOpen, closeDesktopLaunchpadPopover, recomputeBallSuppression, wireMobileSuppression, closeMobileSheet,
        showMessage, DEFAULT_LIFELOG_CATEGORIES, getQuickWorkspaceConfig, saveQuickWorkspaceConfig, lvKernelPost, createSafeAbortController,
        getCurrentOpenDocInfo, listOpenNotebooks, resolveDailyNotebookId, openDocumentById, openBlockById, findOrCreateTodayDailyNoteDocId,
        getDailyNoteBucket, invalidateTodayDailyNoteCache, getXiaolvDiaryZoneConfig, setXiaolvDiaryZoneConfig, escapeKitIalValue, buildXiaolvLifeLogAttrs,
        extractAppendIds, extractAppendIdsList,
        escapeSql, formatXiaolvLifeLogText, formatXiaolvLifeLogMarkdown, isLaunchpadOnboardingDone, markLaunchpadOnboardingDonePermanently,
        lvOmnisearch, lvAutomation, customConfigSections: getSharedCustomConfigSections(), showDocTreeNativeMenu, sanitizeFileNameSegment, lvBlockAssistant,
        getDoubleClickActionId, setDoubleClickActionId, syncEntryOpenState, openQuickWorkspaceConfig,
        readBlockAssistantEnabled, getBaSharedState, applyEcosystemToggleSideEffects,
        setBlockAssistantEnabledInternal: (next: boolean, opts?: { keepStoreDialog?: boolean }) => { getBlockAssistantHub(); (getW() as any)?.__LV_BA_SET_ENABLED__?.(next, opts); },
        DEFAULT_DOUBLE_CLICK_ACTION_ID, DOUBLE_CLICK_ACTION_DISABLED,
        sharedBlockActions: ba.sharedBlockActions, blockAssistantOwners: ba.owners, customRegisteredActionIds: ba.customRegisteredActionIds,
        ensureNoticeKitAiHubMounted, getCleanBlockText, isInsidePluginReviewOrPreviewSubtree, isExcludedBlockAssistElement,
        isInsideEditorZeroTouchSubtree, promoteListItemPrimaryAnchor, isIsolatedSettingsOrChildWindow,
        blockAssistantOpenFns: ba.openFns, blockAssistantBadgeProviders: ba.badgeProviders,
        getBlockAssistantLeader: () => ba.leader,
        invalidateBlockAssistantConfigCache,
        cleanupLegacyBlockAssistantDomResidues: (opts?: { keepStoreDialog?: boolean }) => cleanupLegacyBlockAssistantDomResiduesGlobal(opts),
        cancelPendingCapsuleSchedule: () => { (getW() as any)?.__LV_BA_CANCEL_SCHEDULE__?.(); },
        unmountSharedCapsule: (destroy?: boolean) => { (getW() as any)?.__LV_BA_UNMOUNT__?.(destroy); },
        isReadOnlySafeBlockAction, isActionAllowedForSnapshot, queryBlockElementById, queryActiveProtyle, getBlockAssistantHub,
        removeDetachedBodyPortalById, removeDetachedBodyPortalsBySelector, sanitizeLvUserError,
        lvConfirm: (t: string, m: string, o?: any) => getInitializedChunkSync(CK_CMP)?.lvConfirm?.(t, m, o) ?? loadCompass().then((c) => c.lvConfirm(t, m, o)),
        lvPrompt: (t: string, p?: string, d?: string) => getInitializedChunkSync(CK_CMP)?.lvPrompt?.(t, p, d) ?? loadCompass().then((c) => c.lvPrompt(t, p, d)),
        openVaultRestoreWizard: async () => { await lvSnapshotVault.openRestoreWizardDialog(); },
    };
    for (const k of ["Date", "location", "navigator", "setTimeout", "clearTimeout", "setInterval", "clearInterval", "requestAnimationFrame", "cancelAnimationFrame", "CustomEvent", "Event", "AbortController", "MutationObserver"]) bridge[k] = gOrW(k);
    bridge.fetch = gOrW("fetch", true);
    return bridge;
}

function isChunkCurrent(inst: any, reg: any): boolean {
    if (!reg) return true;
    const rp = isNum(reg.protocol) ? reg.protocol : 0, re = isNum(reg.entryRev) ? reg.entryRev : 0;
    const cp = isNum(inst?.version) ? inst.version : (isNum(inst?.protocol) ? inst.protocol : 0);
    if (cp > rp && cp > PROTOCOL_VERSION) return true;
    const ce = isNum(inst?.__lvEntryRev) ? inst.__lvEntryRev : 0, cr = isNum(inst?.__lvBridgeRev) ? inst.__lvBridgeRev : 0;
    return (rp <= 0 || cp >= rp) && ce >= re && (cp > PROTOCOL_VERSION || cr >= BRIDGE_REV);
}

function initializeChunkEntry(chunkName: string, entry: any): any {
    if (!entry) return null;
    const instMap = getChunkInstanceMap();
    const existing = instMap.get(chunkName);
    if (existing && isChunkCurrent(existing, entry)) return existing;
    const init = () => isFn(entry.init) ? entry.init(buildChunkHostBridge()) : entry;
    const instance: any = K?.init ? K.init(chunkName, () => existing || null, init) : init();
    if (!instance) throw new Error(`[LvKitChunk] empty entry: ${chunkName}`);
    // 热替换旧版本时必须让旧实例释放监听/定时器，避免 8 仓反复热更后叠加泄漏。
    // 顺序：新实例构造成功后再 dispose 旧实例；失败路径不碰旧实例。
    if (existing && existing !== instance && typeof existing.dispose === "function") {
        try { existing.dispose(); } catch { /* 旧实例清理异常不得阻断新实例挂载 */ }
    }
    if (instance && isObj(instance)) {
        instance.__lvBridgeRev = BRIDGE_REV;
        instance.__lvEntryRev = isNum(entry.entryRev) ? entry.entryRev : 0;
    }
    instMap.set(chunkName, instance);
    return instance;
}

function isChunkEntry(e: any): boolean {
    return Boolean(e && (isFn(e.init) || (isNum(e.protocol) && e.protocol >= 200)));
}

function readKitChunkReg(chunkName: string, isValid: (e: any) => boolean): any {
    const wReg = getW() ? (getW() as any)[CHUNKS_KEY]?.[chunkName] : undefined;
    if (isValid(wReg)) return wReg;
    const gReg = getGlobal()?.[CHUNKS_KEY]?.[chunkName];
    return isValid(gReg) ? gReg : null;
}

/** Node/SSR 下没有 <script> 注入能力，只能从随包的 public/<chunk>.js 本地加载。 */
function getLocalChunkSync<T = any>(chunkName: string): T | null {
    // Node 单测默认不加载浏览器 chunk，避免引入浏览器侧副作用；
    // 隔离 E2E 通过 XIAOLV_E2E_NODE_CHUNKS=1 显式开启本地 chunk 加载。
    const proc = (globalThis as any).process;
    if (proc?.env?.XIAOLV_E2E_NODE_CHUNKS !== "1") return null;
    const loc = getSafeLocation();
    const proto = String(loc?.protocol || "").toLowerCase();
    if (proto === "http:" || proto === "https:") return null;
    const nodeReq = getNodeRequire();
    const p = safeRequire<any>("path") ?? (nodeReq ? nodeReq("path") : null);
    let dir = typeof __dirname !== "undefined" ? __dirname : "";
    if (!dir && nodeReq && p) {
        try { dir = isFn(proc?.cwd) ? proc.cwd() : ""; } catch { dir = ""; }
    }
    if (!p || !dir) return null;
    const packageDir = p.basename(dir).toLowerCase() === "libs" ? p.resolve(dir, "../..") : dir;
    const fileName = `${chunkName}.js`;
    const candidates = [
        p.join(packageDir, "dist-chunks", fileName),
        p.join(packageDir, "public", fileName),
    ];
    const isValid = isChunkEntry;
    const readReg = (): any => readKitChunkReg(chunkName, isValid);
    for (const c of candidates) {
        if (!isApprovedLocalChunkPath(p, c, packageDir)) continue;
        let mod = safeRequire<any>(c);
        if (!mod && nodeReq) { try { mod = nodeReq(c); } catch { mod = null; } }
        if (isValid(mod)) return initializeChunkEntry(chunkName, mod) as T;
        const reg = readReg();
        if (reg) return initializeChunkEntry(chunkName, reg) as T;
    }
    return null;
}

const APPROVED_CHUNK_NAMES = new Set([
    CK_AI,
    CK_BA,
    CK_CMP,
    CK_CMP_SET,
    CK_DAILY,
    CK_DCK,
    CK_REC,
    CK_VLT,
]);

function isApprovedChunkName(chunkName: string): boolean {
    return APPROVED_CHUNK_NAMES.has(String(chunkName || ""));
}

function isApprovedLocalChunkPath(pathMod: any, candidate: string, packageDir: string): boolean {
    try {
        const resolved = pathMod.resolve(candidate);
        const roots = [
            pathMod.resolve(packageDir, "dist-chunks"),
            pathMod.resolve(packageDir, "public"),
        ];
        return roots.some((root: string) => {
            const rel = pathMod.relative(root, resolved);
            return rel && !rel.startsWith("..") && !pathMod.isAbsolute(rel);
        });
    } catch {
        return false;
    }
}

function getInitializedChunkSync<T = any>(chunkName: string): T | null {
    if (!isApprovedChunkName(chunkName)) return null;
    const instMap = getChunkInstanceMap();
    const isValidEntry = isChunkEntry;
    const readGlobalChunkReg = (): any => readKitChunkReg(chunkName, isValidEntry);
    if (instMap.has(chunkName)) {
        const existingInst = instMap.get(chunkName), reg = readGlobalChunkReg();
        return isChunkCurrent(existingInst, reg) ? existingInst as T : initializeChunkEntry(chunkName, reg) as T;
    }
    const preReg = readGlobalChunkReg();
    if (preReg) return initializeChunkEntry(chunkName, preReg) as T;
    const loc = getSafeLocation();
    const proto = String(loc?.protocol || "").toLowerCase();
    if (proto !== "http:" && proto !== "https:") {
        const p = safeRequire<any>("path");
        const dir = typeof __dirname !== "undefined" ? __dirname : "";
        if (!p || !dir) return null;
        // Vendored kits live under <plugin>/src/libs; their approved local assets
        // are at <plugin>/public. The shared source package itself owns its own root.
        const packageDir = p.basename(dir).toLowerCase() === "libs" ? p.resolve(dir, "../..") : dir;
        const fileName = `${chunkName}.js`;
        const candidates = [
            p.join(packageDir, "dist-chunks", fileName),
            p.join(packageDir, "public", fileName),
        ];
        for (const c of candidates) {
            if (!isApprovedLocalChunkPath(p, c, packageDir)) continue;
            const mod = safeRequire<any>(c);
            if (isValidEntry(mod)) return initializeChunkEntry(chunkName, mod) as T;
            const regAfterRequire = readGlobalChunkReg();
            if (regAfterRequire) return initializeChunkEntry(chunkName, regAfterRequire) as T;
        }
    }
    return null;
}

export async function loadLvKitChunk<T = any>(chunkName: string, preferredPluginId?: string): Promise<T> {
    const run = () => loadLvKitChunkInner<T>(chunkName, preferredPluginId);
    const fallback = () => getChunkInstanceMap().get(chunkName) || null;
    return K?.guard ? await K.guard<T>(chunkName, run, fallback) : await run();
}

async function loadLvKitChunkInner<T = any>(chunkName: string, preferredPluginId?: string): Promise<T> {
    if (!isApprovedChunkName(chunkName)) throw new Error(`[LvKitChunk] rejected chunk source: ${chunkName}`);
    const existing = getInitializedChunkSync<T>(chunkName);
    if (existing) return existing;
    const local = getLocalChunkSync<T>(chunkName);
    if (local) return local;
    if (!getW() || !getDoc() || !isFn(getDoc().createElement)) {
        // Node/SSR 没有 window/DOM，无法注入 <script> 加载浏览器 chunk。
        // 这里返回 null 让调用方安全降级；不要 reject，否则 Node 侧 E2E/单测会因
        // unhandled rejection 直接失败（msg#10921）。
        return null as unknown as T;
    }
    const w = getW() as any;
    if (!w[CHUNKS_KEY]) w[CHUNKS_KEY] = {};
    if (!w[PROMISES_KEY]) w[PROMISES_KEY] = {};
    if (w[PROMISES_KEY][chunkName]) {
        const pending = w[PROMISES_KEY][chunkName];
        try { return initializeChunkEntry(chunkName, await pending) as T; }
        catch (err) {
            // 迟到/混版留下的 rejected promise 不能永久占位，否则该分包再无重试入口。
            if (w[PROMISES_KEY][chunkName] === pending) delete w[PROMISES_KEY][chunkName];
            throw err;
        }
    }
    const candidates: string[] = [];
    const addCand = (id?: unknown) => { const v = String(id || "").trim(); if (v && !candidates.includes(v)) candidates.push(v); };
    addCand(preferredPluginId);
    try { for (const k of sortLaunchpadLeaderCandidates(getSharedLaunchpadRegistry())) addCand(k); } catch { /* ignore */ }
    addCand(readLegacyOrSlot<string>(w, SLOT_ASSET_OWNER, LEGACY_AO));
    try {
        const ps = getHostPlugins(w);
        if (isArr(ps)) for (const p of ps) if (p?.name && LV_PLUGIN_ID_RE.test(p.name)) addCand(p.name);
    } catch { /* ignore */ }
    if (candidates.length === 0) candidates.push("");
    const loadViaScript = (srcUrl: string) => new Promise<any>((resolve, reject) => {
        const targetParent = getDoc() ? (getDoc().head || getDoc().body) : null;
        if (!targetParent || !isFn(targetParent.appendChild) || !isFn(getDoc().createElement)) {
            reject(new Error(`DOM unavailable for chunk: ${chunkName}`));
            return;
        }
        const sid = `lv-kit-chunk-${chunkName}`;
        try { byId(sid)?.remove(); } catch { /* ignore */ }
        const s = mk(getDoc(),"script"); s.id = sid; s.src = srcUrl; s.async = false;
        s.onload = () => { const e = w[CHUNKS_KEY]?.[chunkName]; if (e) resolve(e); else reject(new Error(`Chunk ${chunkName} missing registration`)); };
        s.onerror = () => { try { s.remove(); } catch { /* ignore */ } reject(new Error(`Failed script: ${srcUrl}`)); };
        targetParent.appendChild(s);
    });
    const loadPromise = (async () => {
        let lastErr: unknown = null;
        // WebView 会按 URL 缓存 chunk 脚本；带 rev 才能在发版后拿到新分包而不是旧缓存。
        const rev = encodeURIComponent(`${PROTOCOL_VERSION}-${BRIDGE_REV}`);
        for (const pid of candidates) { try { return await loadViaScript(`${resolveLvAssetBase(pid || undefined)}${chunkName}.js?rev=${rev}`); } catch (err) { lastErr = err; } }
        throw lastErr instanceof Error ? lastErr : new Error(`Failed chunk ${chunkName}`);
    })();
    w[PROMISES_KEY][chunkName] = loadPromise;
    try { return initializeChunkEntry(chunkName, await loadPromise) as T; } catch (err) { delete w[PROMISES_KEY][chunkName]; throw err; }
}

const loadCompass = () => loadLvKitChunk(CK_CMP);
/**
 * LP4：用户触发某分包功能时，同步调用只在本分包实例可用时执行；
 * 失败只记录本分包并保留入口，下一次点击/一键恢复可单独重试，不牵连其他分包。
 */
function runWithChunk<T>(chunkName: string, fn: (c: any) => T): T | undefined {
    if (K?.run) return K.run(chunkName, () => getInitializedChunkSync(chunkName), () => loadLvKitChunk(chunkName), fn);
    const s = getInitializedChunkSync(chunkName);
    if (s) return fn(s);
    void loadLvKitChunk(chunkName).then(fn).catch(() => {});
    return undefined;
}
function runWithCompassChunk<T>(fn: (c: any) => T): T | undefined { return runWithChunk(CK_CMP, fn); }
function runWithReconcileChunk<T>(fn: (c: any) => T): T | undefined { return runWithChunk(CK_REC, fn); }
function runWithBaStoreChunk<T>(fn: (c: any) => T): T | undefined { return runWithChunk(CK_BA, fn); }

export interface LvVaultPluginAdapter {
    pluginId: string; label: string; schemaVersion: number;
    countRecords(snapshot: Record<string, unknown>): number;
    exportSnapshot(): Promise<Record<string, unknown>>;
    previewDiff(incoming: Record<string, unknown>): Promise<{ currentCount: number; incomingCount: number; summary: string }>;
    importMerge(incoming: Record<string, unknown>): Promise<boolean>;
}

const fallbackVaultAdapters = new Map<string, LvVaultPluginAdapter>();
let vaultIdleGen = 0;
let vaultIdleCancel: (() => void) | null = null;

function getSharedVaultAdapters(): Map<string, LvVaultPluginAdapter> {
    if (!getW()) return fallbackVaultAdapters;
    const w = getW() as any, cur = w.__LV_VAULT_ADAPTERS__;
    if (cur && isFn(cur.get) && isFn(cur.set) && isFn(cur.delete)) return cur;
    const map = new Map<string, LvVaultPluginAdapter>();
    if (isArr(cur)) { for (const x of cur) if (x?.pluginId) map.set(x.pluginId, x); }
    else if (cur && isObj(cur)) { for (const [k, v] of Object.entries(cur)) if ((v as any)?.pluginId) map.set((v as any).pluginId || k, v as LvVaultPluginAdapter); }
    return (w.__LV_VAULT_ADAPTERS__ = map);
}

function clearVaultIdle(): void {
    vaultIdleGen++;
    const w = getW();
    if (w) {
        w.__LV_VAULT_IDLE_GEN__ = Math.max(w.__LV_VAULT_IDLE_GEN__ | 0, vaultIdleGen - 1) + 1;
        w.__LV_VAULT_IDLE_SCHEDULED__ = false;
    }
    const fn = vaultIdleCancel || w?.__LV_VAULT_IDLE_CANCEL__;
    vaultIdleCancel = null;
    if (w) w.__LV_VAULT_IDLE_CANCEL__ = null;
    if (isFn(fn)) try { fn(); } catch { /* ignore */ }
}

function syncVaultAdaptersToChunk(v: any): void {
    if (isFn(v?.register)) for (const ad of getSharedVaultAdapters().values()) v.register(ad);
}

async function withVaultChunk(fn: (v: any) => Promise<any>): Promise<any> {
    const v = await loadLvKitChunk(CK_VLT);
    syncVaultAdaptersToChunk(v);
    return await fn(v);
}

const V_CALL = (m: string, ...a: any[]) => withVaultChunk((v) => v[m](...a));
export const lvSnapshotVault = {
    register(adapter: LvVaultPluginAdapter): () => void {
        if (!adapter?.pluginId) return () => {};
        getSharedVaultAdapters().set(adapter.pluginId, adapter);
        const l = getInitializedChunkSync(CK_VLT);
        if (l) return l.register(adapter);
        // 冷启零抢跑：注册适配器只登记内存记录，不调度 requestIdleCallback / 预载 vault 分包；
        // vault 仅在真实备份/恢复/用户主动打开时按需懒加载，避免 8 仓启动期争抢解析与同步写。
        return () => {
            const cur = getSharedVaultAdapters();
            if (cur.get(adapter.pluginId) === adapter) cur.delete(adapter.pluginId);
            getInitializedChunkSync(CK_VLT)?.unregister?.(adapter.pluginId);
            if (cur.size === 0) clearVaultIdle();
        };
    },
    unregister(pluginId: string) {
        const cur = getSharedVaultAdapters();
        cur.delete(pluginId);
        getInitializedChunkSync(CK_VLT)?.unregister?.(pluginId);
        if (cur.size === 0) clearVaultIdle();
    },
    getAdapters(): LvVaultPluginAdapter[] { const l = getInitializedChunkSync(CK_VLT); if (l) { syncVaultAdaptersToChunk(l); return l.getAdapters(); } return Array.from(getSharedVaultAdapters().values()); },
    scheduleAutoBackup(pluginId?: string, delayMs = 60000) {
        if (!getLvEcosystemToggles().autoSnapshotVault) return;
        const l = getInitializedChunkSync(CK_VLT);
        if (l) { syncVaultAdaptersToChunk(l); l.scheduleAutoBackup(pluginId, delayMs); return; }
        void loadLvKitChunk(CK_VLT).then((v) => { syncVaultAdaptersToChunk(v); v.scheduleAutoBackup(pluginId, delayMs); }).catch(() => {});
    },
    cancelScheduledBackups() { clearVaultIdle(); getInitializedChunkSync(CK_VLT)?.cancelScheduledBackups?.(); },
    runBackupNow: (pluginId?: string, opts?: { force?: boolean; retryDelaysMs?: number[] }) => V_CALL("runBackupNow", pluginId, opts),
    runBackupAll: (opts?: { force?: boolean; retryDelaysMs?: number[] }) => V_CALL("runBackupAll", opts),
    inspectRemoteSnapshots: () => V_CALL("inspectRemoteSnapshots"),
    restorePlugin: (pluginId: string, opts?: { deviceId?: string; slot?: string; storagePath?: string }) => V_CALL("restorePlugin", pluginId, opts),
    detectLegacyVaultArtifacts: () => V_CALL("detectLegacyVaultArtifacts"),
    cleanupLegacyVaultArtifacts: () => V_CALL("cleanupLegacyVaultArtifacts"),
    getDeviceId: (): string => getInitializedChunkSync(CK_VLT)?.getDeviceId?.() || "",
    openRestoreWizardDialog: () => V_CALL("openRestoreWizardDialog"),
};

function getTodayKey(d = new Date()): string {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getSafeLocalStorage(): Storage | null {
    try {
        return typeof localStorage !== "undefined" ? localStorage : null;
    } catch {
        return null;
    }
}

const MUTE_UNTIL_STORAGE_KEY = "lv_notice_mute_until_v1";

const SNOOZE_UNTIL_STORAGE_KEY = "lv_notice_snooze_until_v1";

let memorySnoozeUntilCache: Record<string, number> = {};
let memoryMuteUntilCache: Record<string, number> = {};

function cleanCategoryKey(category: string): string {
    return (category || "").trim().toLowerCase().replace(/^(?:exam-|siyuan-)/, "").replace(/-reminder[s]?$/, "");
}

function loadTimedCategoryMap(lsKey: string, slot: string, legacyKey: string, mem: Record<string, number>): Record<string, number> {
    const ls = getSafeLocalStorage(), now = Date.now(), active: Record<string, number> = {};
    const wc = (getW() ? readSharedSlotValue<Record<string, number>>(slot, legacyKey) : undefined) || mem;
    for (const [k, v] of Object.entries(wc)) if (isNum(v) && isFin(v) && v > now) active[k] = v;
    if (ls) try {
        const p = JSON.parse(ls.getItem(lsKey) || "null");
        if (p && isObj(p) && !isArr(p)) for (const [k, v] of Object.entries(p)) if (isNum(v) && isFin(v) && v > now) active[k] = Math.max(active[k] ?? 0, v);
    } catch { /* ignore */ }
    const copy = { ...active };
    if (getW()) writeSharedSlotMirror<Record<string, number>>(slot, legacyKey, copy);
    return active;
}
function saveTimedCategoryMap(lsKey: string, slot: string, legacyKey: string, map: Record<string, number>): Record<string, number> {
    const copy = { ...map };
    if (getW()) writeSharedSlotMirror<Record<string, number>>(slot, legacyKey, copy);
    try { getSafeLocalStorage()?.setItem(lsKey, JSON.stringify(map)); } catch { /* ignore */ }
    return copy;
}
const loadSnoozeUntilMap = () => (memorySnoozeUntilCache = loadTimedCategoryMap(SNOOZE_UNTIL_STORAGE_KEY, SLOT_SNOOZE_UNTIL_CACHE, "__LV_SNOOZE_UNTIL_CACHE__", memorySnoozeUntilCache));
const saveSnoozeUntilMap = (m: Record<string, number>) => { memorySnoozeUntilCache = saveTimedCategoryMap(SNOOZE_UNTIL_STORAGE_KEY, SLOT_SNOOZE_UNTIL_CACHE, "__LV_SNOOZE_UNTIL_CACHE__", m); };
const snoozeCategoryImpl = (c: string, ms: number) => { if (!c || !isFin(ms) || ms <= 0) return; const m = loadSnoozeUntilMap(); m[c] = Date.now() + ms; saveSnoozeUntilMap(m); };
function hasActiveCategoryMatch(map: Record<string, number>, category: string): boolean {
    const now = Date.now(), clean = cleanCategoryKey(category);
    if (map[category] && map[category] > now) return true;
    return Object.entries(map).some(([k, u]) => u > now && cleanCategoryKey(k) === clean);
}
const isCategorySnoozedImpl = (c: string) => Boolean(c && hasActiveCategoryMatch(loadSnoozeUntilMap(), c));
function clearCategorySnoozeImpl(category: string): void {
    if (!category) return;
    const map = loadSnoozeUntilMap(), clean = cleanCategoryKey(category);
    let ch = false;
    for (const k of Object.keys(map)) if (k === category || cleanCategoryKey(k) === clean) { delete map[k]; ch = true; }
    if (ch) saveSnoozeUntilMap(map);
}
function loadMuteUntilMap(): Record<string, number> {
    if (!getMuteSyncBag().hasSyncedMuteFromDisk && getW()) void syncMuteUntilFromDisk().catch(() => {});
    return (memoryMuteUntilCache = loadTimedCategoryMap(MUTE_UNTIL_STORAGE_KEY, SLOT_MUTE_UNTIL_CACHE, "__LV_MUTE_UNTIL_CACHE__", memoryMuteUntilCache));
}

const NOTICE_MUTE_FILE_PATH = "/data/storage/petal/xiaolv-suite/notice-mute.json";
interface LvMuteSyncBag {
    hasSyncedMuteFromDisk: boolean;
    isDiskMuteSyncInFlight: boolean;
    diskMuteSyncTimer: any;
    pendingDeletedMuteKeys: Set<string>;
    pendingResyncMap: Record<string, number> | null;
}
const sharedWinMap = new Map<string, any>();
function sharedWinSlot<T>(key: string, init: () => T): T {
    if (getW()) {
        const w = getW() as any;
        return (w[key] ??= init()) as T;
    }
    if (!sharedWinMap.has(key)) sharedWinMap.set(key, init());
    return sharedWinMap.get(key) as T;
}

function sharedSlotWin<T>(slot: string, legacyKey: string, init: () => T, ownerId = "lv-notice-kit"): T {
    const w = getW();
    if (!w) {
        if (!sharedWinMap.has(legacyKey)) sharedWinMap.set(legacyKey, init());
        return sharedWinMap.get(legacyKey) as T;
    }
    const host = w as any;
    const existing = readLegacyOrSlot<T>(host, slot, legacyKey);
    const value = existing !== undefined ? existing : init();
    if (peekSharedSlot(host, slot) === undefined) {
        writeSharedSlot(host, slot, value, { ownerId, version: 1, legacyKey, mirror: true });
    }
    return value;
}

function readSharedSlotValue<T>(slot: string, legacyKey: string): T | undefined {
    const w = getW();
    if (!w) return sharedWinMap.get(legacyKey) as T | undefined;
    return readLegacyOrSlot<T>(w, slot, legacyKey);
}
function writeSharedSlotMirror<T>(slot: string, legacyKey: string, value: T): T {
    const w = getW();
    if (!w) { sharedWinMap.set(legacyKey, value); return value; }
    writeMirrorSlot(w, slot, value, legacyKey, 1);
    return value;
}
function clearSharedSlotMirror(slot: string, legacyKey: string): void {
    const w = getW();
    if (!w) { sharedWinMap.delete(legacyKey); return; }
    try { deleteSharedSlot(w, slot, { legacyKey, mirrorDelete: true }); } catch { /* ignore */ }
    try { delete (w as any)[legacyKey]; } catch { /* ignore */ }
}

function getMuteSyncBag(): LvMuteSyncBag {
    return sharedSlotWin<LvMuteSyncBag>(LV_SHARED_SLOTS.muteSyncBag, "__LV_MUTE_SYNC_BAG__", (): LvMuteSyncBag => ({
        hasSyncedMuteFromDisk: false, isDiskMuteSyncInFlight: false, diskMuteSyncTimer: null,
        pendingDeletedMuteKeys: new Set<string>(), pendingResyncMap: null,
    }));
}

async function syncMuteUntilFromDisk(): Promise<void> {
    const g = globalThis as any;
    if (!getW() || (typeof g.process !== "undefined" && (g.process.env?.NODE_ENV === "test" || g.process.env?.VITEST))) return;
    await (await loadLvKitChunk(CK_CMP)).syncMuteUntilFromDisk?.();
}

function scheduleSaveMuteUntilToDisk(map: Record<string, number>): void {
    const g = globalThis as any;
    if (!getW() || (typeof g.process !== "undefined" && (g.process.env?.NODE_ENV === "test" || g.process.env?.VITEST))) return;
    runWithCompassChunk((c) => { c.scheduleSaveMuteUntilToDisk?.(map); });
}

function saveMuteUntilMap(map: Record<string, number>, persistToDisk = true): void {
    memoryMuteUntilCache = { ...map };
    if (getW()) writeSharedSlotMirror<Record<string, number>>(SLOT_MUTE_UNTIL_CACHE, "__LV_MUTE_UNTIL_CACHE__", memoryMuteUntilCache);
    const ls = getSafeLocalStorage();
    if (ls) {
        try {
            ls.setItem(MUTE_UNTIL_STORAGE_KEY, JSON.stringify(map));
        } catch { /* ignore */ }
    }
    if (persistToDisk) {
        scheduleSaveMuteUntilToDisk(map);
    }
}

function emitMuteChanged(detail: { category: string; action: "mute" | "clear"; until?: number }): void {
    try {
        if (getW() && isFn(getW().dispatchEvent)) {
            const ev = typeof CustomEvent === "function"
                ? new CustomEvent(MUTE_EVT, { detail })
                : ({ type: MUTE_EVT, detail } as unknown as Event);
            getW().dispatchEvent(ev);
        }
    } catch { /* ignore */ }
}

function muteCategoryUntilImpl(category: string, untilTimestamp: number): void {
    if (!category || !isFin(untilTimestamp)) return;
    const muteBag = getMuteSyncBag();
    const cleanCat = cleanCategoryKey(category);
    for (const k of Array.from(muteBag.pendingDeletedMuteKeys)) {
        if (k === category || cleanCategoryKey(k) === cleanCat) {
            muteBag.pendingDeletedMuteKeys.delete(k);
        }
    }
    const map = loadMuteUntilMap();
    map[category] = untilTimestamp;
    saveMuteUntilMap(map);
    emitMuteChanged({ category, action: "mute", until: untilTimestamp });
}

function muteCategoryDaysImpl(category: string, days: number): void {
    if (!category || !isFin(days) || days <= 0) return;
    const d = new Date();

    d.setDate(d.getDate() + Math.floor(days));
    d.setHours(23, 59, 59, 999);
    muteCategoryUntilImpl(category, d.getTime());
}

function muteCategoryTodayImpl(category: string): void {
    if (!category) return;
    const d = new Date();
    const now = d.getTime();
    d.setHours(23, 59, 59, 999);
    const endOfDay = d.getTime();

    const minSafeDuration = 8 * 3600 * 1000;
    const until = Math.max(endOfDay, now + minSafeDuration);
    muteCategoryUntilImpl(category, until);
    const ls = getSafeLocalStorage();
    if (!ls) return;
    try {
        const key = `${STORAGE_PREFIX}${getTodayKey()}`;
        try {
            if (isNum(ls.length) && isFn(ls.key) && isFn(ls.removeItem)) {
                for (let i = ls.length - 1; i >= 0; i--) {
                    const k = ls.key(i);

                    if (k && k !== MUTE_UNTIL_STORAGE_KEY && k !== SNOOZE_UNTIL_STORAGE_KEY && (k.startsWith(STORAGE_PREFIX) || k.startsWith("lv_notice_mute_20")) && k !== key) {
                        ls.removeItem(k);
                    }
                }
            }
        } catch { /* ignore */ }
        const raw = ls.getItem(key) || "[]";
        const list = JSON.parse(raw);
        if (isArr(list) && !list.includes(category)) {
            list.push(category);
            ls.setItem(key, JSON.stringify(list));
        }
    } catch { /* storage fallback */ }
}

function isCategoryMutedImpl(category: string): boolean {
    if (!category) return false;
    const now = Date.now();
    const map = loadMuteUntilMap();
    if (map[category] && map[category] > now) {
        return true;
    }
    const cleanCat = cleanCategoryKey(category);
    for (const [k, until] of Object.entries(map)) {
        if (until > now && cleanCategoryKey(k) === cleanCat) return true;
    }
    const ls = getSafeLocalStorage();
    if (!ls) return false;
    try {
        const key = `${STORAGE_PREFIX}${getTodayKey()}`;
        const raw = ls.getItem(key) || ls.getItem(`lv_notice_mute_${getTodayKey()}`);
        if (!raw) return false;
        const list = JSON.parse(raw);
        if (isArr(list)) {
            if (list.includes(category)) return true;
            for (const c of list) {
                if (cleanCategoryKey(String(c)) === cleanCat) return true;
            }
        }
        return false;
    } catch {
        return false;
    }
}

function clearCategoryMuteImpl(category: string): void {
    if (!category) return;
    const muteBag = getMuteSyncBag();
    const map = loadMuteUntilMap();
    const cleanCat = cleanCategoryKey(category);
    let changed = false;
    for (const k of Object.keys(map)) {
        if (k === category || cleanCategoryKey(k) === cleanCat) {
            delete map[k];
            muteBag.pendingDeletedMuteKeys.add(k); // 墓碑：防止磁盘 Read-Merge-Write 把本次取消回写复活
            changed = true;
        }
    }
    if (changed) saveMuteUntilMap(map);
    emitMuteChanged({ category, action: "clear" });
    const ls = getSafeLocalStorage();
    if (!ls) return;
    try {
        const key = `${STORAGE_PREFIX}${getTodayKey()}`;
        const raw = ls.getItem(key);
        if (raw) {
            const list = JSON.parse(raw);
            if (isArr(list)) {
                ls.setItem(key, JSON.stringify(list.filter((c: string) => c !== category && cleanCategoryKey(c) !== cleanCat)));
            }
        }
    } catch { /* ignore */ }
}

function getMutedCategoriesImpl(): Array<{ category: string; until: number; untilStr: string }> {
    const map = loadMuteUntilMap();
    const now = Date.now();
    const out: Array<{ category: string; until: number; untilStr: string }> = [];
    for (const [cat, until] of Object.entries(map)) {
        if (until > now) {
            const d = new Date(until);
            const untilStr = until >= now + 365 * 24 * 3600 * 1000
                ? "永久免打扰"
                : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
            out.push({ category: cat, until, untilStr });
        }
    }
    return out;
}

function isFoldableHeartbeatCategory(category?: string): boolean {
    if (!category) return false;
    return (
        category === "hub-scan" ||
        category === "heartbeat-scan" ||
        category === "journal-sync" ||
        category.endsWith("-scan") ||
        category.endsWith("-progress")
    );
}

function recordIntoHistory(historyList: LvNoticePacket[], packet: LvNoticePacket, keepNewest = false): LvNoticePacket {
    const src = packet.source || "", ttl = packet.title || "", msg = packet.message || "", lvl = packet.level || "info", cat = packet.category || "";
    const idx = historyList.findIndex((p) =>
        (p.source || "") === src && (p.level || "info") === lvl && (((p.title || "") === ttl && (p.message || "") === msg) || (packet.mode === "silent" && p.mode === "silent" && isFoldableHeartbeatCategory(cat) && p.category === cat))
    );
    if (idx >= 0) {
        const target = historyList[idx]!;
        const sameContent = (target.message || "") === msg && (target.title || "") === ttl;
        target.repeatCount = (target.repeatCount || 1) + (packet.repeatCount || 1);
        if (!keepNewest || (packet.createdAt || 0) >= (target.createdAt || 0)) {
            target.createdAt = packet.createdAt || Date.now();
            target.message = packet.message;
            if (packet.title !== undefined) target.title = packet.title;
        }
        if (packet.action) target.action = packet.action;
        if (packet.category) target.category = packet.category;
        // 2026-12-09 走查修复（跨日已读回弹）：历史按最旧→最新合并，旧日键里的 read=false 先落表，
        // 当天的 read=true 合并时原先只降不升，false 永远获胜 → 重启后已读回弹。read 只取「或」。
        if (packet.read === true) target.read = true;
        else if (packet.read === false && (!sameContent || packet.mode !== "silent" || lvl === "warn" || lvl === "error")) target.read = false;
        if (idx > 0) { historyList.splice(idx, 1); historyList.unshift(target); }
        return target;
    }
    historyList.unshift(packet);
    if (historyList.length > 100) historyList.pop();
    return packet;
}

const NOTICE_HISTORY_RETENTION_DAYS = 7;
function parseHistoryKeyDateMs(key: string): number | null {
    if (!key.startsWith(HISTORY_STORAGE_PREFIX)) return null;
    const m = key.slice(HISTORY_STORAGE_PREFIX.length).match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!m) return null;
    const ts = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return isFin(ts) ? ts : null;
}
function loadTodayNoticeHistory(): LvNoticePacket[] {
    const ls = getSafeLocalStorage();
    if (!ls) return [];
    try {
        const todayDateMs = parseHistoryKeyDateMs(`${HISTORY_STORAGE_PREFIX}${getTodayKey()}`) ?? Date.now();
        const rawList: LvNoticePacket[] = [];
        for (let offset = 0; offset < NOTICE_HISTORY_RETENTION_DAYS; offset++) {
            const d = new Date(todayDateMs - offset * 86_400_000);
            const raw = ls.getItem(`${HISTORY_STORAGE_PREFIX}${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}-${String(d.getUTCDate()).padStart(2, "0")}`);
            if (!raw) continue;
            try {
                const parsed = JSON.parse(raw);
                if (isArr(parsed)) for (const p of parsed) if (p && isStr(p.id) && isStr(p.message)) { rawList.push(p); if (rawList.length >= MAX_PERSISTED_HISTORY) break; }
            } catch { /* ignore */ }
            if (rawList.length >= MAX_PERSISTED_HISTORY) break;
        }
        if (rawList.length === 0) return [];
        const compacted: LvNoticePacket[] = [];
        for (let i = rawList.length - 1; i >= 0; i--) {
            const item = rawList[i];
            if (item) recordIntoHistory(compacted, { ...item, repeatCount: item.repeatCount || 1 }, true);
        }
        return compacted;
    } catch { return []; }
}

let noticeHistoryPrunedKey = "";
function saveTodayNoticeHistory(list: ReadonlyArray<LvNoticePacket>): void {
    const ls = getSafeLocalStorage();
    if (!ls) return;
    try {
        const key = `${HISTORY_STORAGE_PREFIX}${getTodayKey()}`;
        if (noticeHistoryPrunedKey !== key) {
            noticeHistoryPrunedKey = key;
            try {
                if (isNum(ls.length) && isFn(ls.key) && isFn(ls.removeItem)) {
                    const todayMs = parseHistoryKeyDateMs(key) ?? Date.now(), maxAgeMs = (NOTICE_HISTORY_RETENTION_DAYS - 1) * 86_400_000;
                    for (let i = ls.length - 1; i >= 0; i--) {
                        const k = ls.key(i);
                        if (!k || !k.startsWith(HISTORY_STORAGE_PREFIX) || k === key) continue;
                        const kMs = parseHistoryKeyDateMs(k);
                        if (kMs === null || (todayMs - kMs) > maxAgeMs || (todayMs - kMs) < -86_400_000) ls.removeItem(k);
                    }
                }
            } catch { /* ignore */ }
        }
        ls.setItem(key, JSON.stringify(list.slice(0, MAX_PERSISTED_HISTORY).map(({ id, mode, source, category, title, message, level, createdAt, repeatCount, read }) => ({
            id, mode, source, category, title, message, level, createdAt, repeatCount, read: Boolean(read),
        }))));
    } catch { /* ignore */ }
}

/* ===== 首启弹层队列（First-Run Notice Queue · Protocol v1.8.6） =====
 * 新工作区首启时多家插件的引导卡/提醒卡同时投递，底部卡片互相堆叠（真机走查实证五层同屏）。
 * - firstRun 卡片按指纹（source|title|category）当天去重，重载不复现；
 * - 同一时刻只渲染一张：active>0 时新卡进入 pending，卡片离场（手动/自动/Esc/滑走统一走 dismiss→onDismiss）
 *   400ms 后串行补投下一张；
 * - 状态挂 window 单例，8 仓模块实例共享同一队列。 */
const FIRST_RUN_DONE_STORAGE_KEY = "lv_notice_first_run_done_v1";

interface FirstRunSharedState {
    active: number;
    pending: LvNoticePacket[];
}

function getLaunchpadCmdCandidates(w: any): any[] {
    const cur = readLegacyOrSlot<any[]>(w, SLOT_CMD_CANDS, "__LV_LAUNCHPAD_CMD_CANDIDATES__");
    const arr = isArr(cur) ? cur : [];
    if (!isArr(cur) || peekSharedSlot(w, SLOT_CMD_CANDS) === undefined) writeMirrorSlot(w, SLOT_CMD_CANDS, arr, "__LV_LAUNCHPAD_CMD_CANDIDATES__", 1);
    return arr;
}
function getFirstRunSlotState(host: any, slot: string, legacyKey: string): FirstRunSharedState {
    const existing = readLegacyOrSlot<FirstRunSharedState>(host, slot, legacyKey);
    const value = existing && isObj(existing) ? existing : { active: 0, pending: [] };
    if (peekSharedSlot(host, slot) === undefined) writeSharedSlot(host, slot, value, { ownerId: "lv-notice-kit", version: 1, legacyKey, mirror: true });
    return value;
}
function getFirstRunShared(): FirstRunSharedState {
    const w = getW();
    return getFirstRunSlotState(w || globalThis, w ? SLOT_FIRST_RUN_STATE : SLOT_FIRST_RUN_STATE_NODE, w ? "__LV_FIRST_RUN_STATE__" : "__LV_FIRST_RUN_STATE_NODE__");
}

function firstRunFingerprint(packet: LvNoticePacket): string {
    return `${packet.source || ""}|${packet.title || ""}|${packet.category || ""}`;
}

function loadFirstRunDoneSet(): Set<string> {
    const ls = getSafeLocalStorage();
    if (!ls) return new Set();
    try {
        const raw = ls.getItem(FIRST_RUN_DONE_STORAGE_KEY);
        const today = getTodayKey();
        if (raw) {
            const parsed = JSON.parse(raw) as { day?: string; keys?: string[] };
            if (parsed?.day === today && isArr(parsed.keys)) return new Set(parsed.keys);
        }
    } catch { /* ignore */ }
    return new Set();
}

function saveFirstRunDoneSet(done: Set<string>): void {
    const ls = getSafeLocalStorage();
    if (!ls) return;
    try {
        ls.setItem(FIRST_RUN_DONE_STORAGE_KEY, JSON.stringify({ day: getTodayKey(), keys: Array.from(done).slice(0, 60) }));
    } catch { /* ignore */ }
}

function gateFirstRunNotice(packet: LvNoticePacket): boolean {
    const done = loadFirstRunDoneSet();
    const fp = firstRunFingerprint(packet);
    if (done.has(fp)) return false;
    done.add(fp);
    saveFirstRunDoneSet(done);
    return true;
}

function wrapFirstRunDismiss(packet: LvNoticePacket, flush: () => void): LvNoticePacket {
    const out = { ...packet } as LvNoticePacket & { __onFirstRunCleanup?: () => void };
    out.__onFirstRunCleanup = () => {
        const shared = getFirstRunShared();
        shared.active = Math.max(0, shared.active - 1);
        const schedule = getWinTimeout();
        schedule(() => flush(), 400);
    };
    return out;
}

function flushFirstRunPending(repost: () => ((p: LvNoticePacket) => void)): void {
    const shared = getFirstRunShared();
    if (shared.active > 0) return;
    const next = shared.pending.shift();
    if (!next) return;
    const replay = { ...next, id: `${next.id}_frq_${Date.now().toString(36)}` } as LvNoticePacket & { __frqReplay?: boolean };
    replay.__frqReplay = true;
    const post = repost();
    post(replay);
}

function createCoordinator(initialPlugin: string): LvNoticeHub {    let hostEl = isFn(getDoc().getElementById) ? byId("lv-notice-host") : null;
    if (!hostEl && getDoc().body && isFn(getDoc().createElement)) {
        hostEl = mk(getDoc(),"div") as HTMLElement;
        hostEl.id = "lv-notice-host";
        setAttr(hostEl,"role", "region");
        setAttr(hostEl,"aria-label", "小驴通知中心");
        getDoc().body.appendChild(hostEl);
    }
    hostEl?.setAttribute("aria-live", "polite");

    const activePackets: LvNoticePacket[] = [];
    const historyList: LvNoticePacket[] = loadTodayNoticeHistory();
    const timers = new Map<string, number>();
    const pluginRegistry = new Map<string, () => void>();

    let unregisterNoticeSurface: (() => void) | null = null;
    let avoidanceCleanup: (() => void) | null = null;
    let avoidanceRafId: number | null = null;

    function syncNoticeHostAvoidance() {
        if (!hostEl || !getDoc() || !getDoc().querySelectorAll || getDoc().hidden) return;
        // 移动端 host 固定在顶部且左右全宽（见 LV_HOST_MOB）；桌面通知坞/悬浮球的避让会写入
        // inline right/bottom，压缩顶部宿主宽度并把卡片推向屏幕左侧。移动端必须清掉这些内联值。
        // 同时按 CSS 的 (max-width: 640px) 命中口径兜底：桌面浏览器窄窗也会套顶部全宽布局。
        const narrowViewport = getW()
            && isFn(getW().matchMedia)
            && getW().matchMedia("(max-width: 640px)").matches;
        if (isMobileFrontend() || narrowViewport) {
            hostEl.style.bottom = "";
            hostEl.style.right = "";
            hostEl.removeAttribute?.("data-lv-avoiding");
            hostEl.removeAttribute?.("data-lv-avoiding-popover");
            return;
        }
        try {
            const vw = getW() ? (getW().innerWidth || 1440) : 1440, vh = getW() ? (getW().innerHeight || 900) : 900;
            let avoidBottom = 0;
            qsa(getDoc(),".lv-bam, .b3-dialog.xlc-dialog--pinned, .xlc-dialog--pinned, .xlc-dialog--mini, .sw-floating-ball").forEach((node) => {
                if (!node || node.closest?.(".fn__none")) return;
                const r = node.getBoundingClientRect?.();
                if (r && (r.width > 0 || r.height > 0)) {
                    if (r.right > vw - 460 && r.bottom > vh - 420) avoidBottom = Math.max(avoidBottom, Math.min(Math.max(120, Math.round(vh - r.top + 14)), Math.max(180, vh - 160)));
                } else avoidBottom = Math.max(avoidBottom, 220);
            });
            hostEl.style.bottom = avoidBottom > 0 ? `${avoidBottom}px` : "";
            if (avoidBottom > 0) hostEl.setAttribute?.("data-lv-avoiding", "true"); else hostEl.removeAttribute?.("data-lv-avoiding");

            let avoidRight = 0;
            const popEl = byId("lv-desktop-launchpad-popover");
            if (popEl && !popEl.classList?.contains?.("lv-popover-closing") && !popEl.classList?.contains?.("fn__none")) {
                const pr = popEl.getBoundingClientRect?.();
                if (pr && (pr.width > 0 || pr.height > 0)) { if (pr.right > vw - 460 && pr.bottom > vh - 420 && pr.left > 240) avoidRight = Math.max(20, Math.round(vw - pr.left + 16)); }
                else { const pw = parseInt(popEl.style?.width || "520", 10) || 520, pR = parseInt(popEl.style?.right || "16", 10) || 16; if (vw - pw - pR > 200) avoidRight = pw + pR + 16; }
            }
            hostEl.style.right = avoidRight > 0 ? `${avoidRight}px` : "";
            if (avoidRight > 0) hostEl.setAttribute?.("data-lv-avoiding-popover", "true"); else hostEl.removeAttribute?.("data-lv-avoiding-popover");
        } catch { /* ignore */ }
    }
    if (getW()) {
        (getW() as any).__LV_SYNC_NOTICE_AVOIDANCE__ = syncNoticeHostAvoidance;
    }

    function teardownAvoidanceWatchers() {
        if (avoidanceRafId !== null) {
            try {
                if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(avoidanceRafId);
                else clearTimeout(avoidanceRafId);
            } catch { /* ignore */ }
            avoidanceRafId = null;
        }
        if (avoidanceCleanup) {
            try { avoidanceCleanup(); } catch { /* ignore */ }
            avoidanceCleanup = null;
        }
    }

    /** K-06：浮层栈顶 z-index（按层映射；忽略通知自身注册的 surface）。 */
    function openLayerZ(): number {
        let z = 0;
        try {
            for (const h of getSurfaceStack()) {
                if (!h || h.id === "lv-notice-active-card" || h.layer === "notice-card" || h.type === "card") continue;
                z = Math.max(z, h.layer === "modal" ? 1300 : h.layer === "sheet" ? 1080 : h.layer === "popover" ? 1000 : 1300);
            }
        } catch { /* ignore */ }
        return z;
    }
    const hasOpenLayer = (): boolean => openLayerZ() > 0;
    const sysZ = (): number => { const z = getW()?.siyuan?.zIndex; return isFin(z) ? z : 0; };

    function syncNoticeSurface() {
        const hasVis = activePackets.length > 0;
        if (hasVis && !avoidanceCleanup && getW() && getDoc() && isFn(getDoc().querySelectorAll)) {
            const sched = () => {
                if (activePackets.length === 0 || hostEl?.isConnected === false) { teardownAvoidanceWatchers(); return; }
                if (getDoc().hidden || avoidanceRafId !== null) return;
                const run = () => {
                    avoidanceRafId = null;
                    if (activePackets.length === 0 || hostEl?.isConnected === false) { teardownAvoidanceWatchers(); return; }
                    syncNoticeHostAvoidance();
                };
                avoidanceRafId = typeof requestAnimationFrame === "function" ? requestAnimationFrame(run) : getW().setTimeout(run, 16);
            };
            let ro: ResizeObserver | null = null, mo: MutationObserver | null = null;
            if (typeof ResizeObserver === "function" && getDoc().body) try { ro = new ResizeObserver(sched); ro.observe(getDoc().body); } catch { ro = null; }
            if (typeof MutationObserver === "function" && getDoc().body) try { mo = new MutationObserver(sched); mo.observe(getDoc().body, { childList: true, subtree: false }); } catch { mo = null; }
            const onVis = () => { if (!getDoc().hidden) sched(); };
            try { getW().addEventListener?.("resize", sched, { passive: true } as any); } catch { /* ignore */ }
            try { getDoc().addEventListener?.("visibilitychange", onVis, { passive: true } as any); } catch { /* ignore */ }
            avoidanceCleanup = () => {
                try { ro?.disconnect(); } catch { /* ignore */ } try { mo?.disconnect(); } catch { /* ignore */ }
                try { getW().removeEventListener?.("resize", sched as any); } catch { /* ignore */ }
                try { getDoc().removeEventListener?.("visibilitychange", onVis as any); } catch { /* ignore */ }
            };
        } else if (!hasVis && avoidanceCleanup) teardownAvoidanceWatchers();
        if (hasVis && !unregisterNoticeSurface) {
            unregisterNoticeSurface = lvSurfaceStack.push({
                id: "lv-notice-active-card", type: "card", layer: "notice-card",
                dismiss: () => {
                    if (getSurfaceStack().some((s) => getSurfaceTierPriority(s) > 100) || qs(getDoc(),".lvct-closeguard")) return false;
                    const top = activePackets[activePackets.length - 1];
                    if (top) { hub.dismiss(top.id); return true; }
                    return false;
                }
            });
        } else if (!hasVis && unregisterNoticeSurface) { unregisterNoticeSurface(); unregisterNoticeSurface = null; }
    }

    function render() {
        syncNoticeSurface();
        if (!hostEl) return;
        if (activePackets.length > 0) ensureStyles();
        syncNoticeHostAvoidance();
        // K-06 决策 1：error/warn 或浮层上的即时轻提示立即贴顶（max(浮层栈顶, 原生对话框 zIndex)+1，上限 1349 低于确认框 1350）；其余恢复默认 token 层级。
        try {
            if (activePackets.length > 0 && (activePackets.some((p) => p.level === "error" || p.level === "warn") || hasOpenLayer())) {
                hostEl.style.setProperty?.("z-index", String(Math.min(Math.max(openLayerZ(), sysZ(), 10) + 1, 1349)), "important");
            } else hostEl.style.removeProperty?.("z-index");
        } catch { /* ignore */ }
        const oldCards = new Map<string, HTMLElement>();
        for (const el of Array.from(hostEl.children || []) as HTMLElement[]) {
            const id = el.dataset?.id || "";
            if (id) oldCards.set(id, el); else el.remove();
        }

        const activeCards = activePackets.filter((p) => p.mode !== "capsule");
        const activeCaps = activePackets.filter((p) => p.mode === "capsule");
        const lvlRank = (l?: string) => (l === "error" ? 2 : l === "warn" ? 1 : 0);
        let topCard: LvNoticePacket | undefined;
        for (const c of activeCards) {
            if (!topCard || lvlRank(c.level) >= lvlRank(topCard.level)) topCard = c;
        }
        const topCap = activeCaps[activeCaps.length - 1];
        const visible: LvNoticePacket[] = [...(topCard ? [topCard] : []), ...(topCap ? [topCap] : [])];
        const openLayer = hasOpenLayer();
        visible.forEach((packet) => {
            const asCapsule = packet.mode === "capsule" || (openLayer && (packet.level === "error" || packet.level === "warn"));
            const prevCard = oldCards.get(packet.id);
            let focusIdx = -1;
            if (prevCard) {
                if ((prevCard as any).__p === packet && (prevCard as any).__c === asCapsule && (prevCard as any).__r === (packet.repeatCount || 1)) {
                    oldCards.delete(packet.id);
                    return;
                }
                const ae = getDoc().activeElement;
                if (ae && prevCard.contains?.(ae)) focusIdx = Array.from(qsa(prevCard,"button")).indexOf(ae as HTMLButtonElement);
                prevCard.remove();
                oldCards.delete(packet.id);
            }
            const card = mk(getDoc(),"div");
            card.className = asCapsule ? "lv-notice-capsule" : "lv-notice-card";
            card.dataset.id = packet.id;
            card.dataset.level = packet.level || "info";

            const onActErr = (err: unknown) => {
                console.error("[LvNotice]", err);
                pushDiagError({ source: packet.source || "通知中心", message: `动作执行失败：${err instanceof Error ? err.message : String(err)}` });
                hub.post({ id: `cap_${Date.now()}_${rid()}`, mode: "capsule", source: "通知中心", message: "⚠️ 动作执行失败，已记录诊断", level: "error", duration: 2600, archive: false, createdAt: Date.now(), repeatCount: 1 });
            };
            if (asCapsule) {
                const actionHtml = packet.action ? `<button type="button" class="lv-notice-capsule-action" data-role="capsule-action">${escapeHtml(packet.action.label)}</button>` : "";
                const repeatHtml = (packet.repeatCount || 1) > 1 ? `<span class="lv-notice-repeat">×${packet.repeatCount}</span>` : "";
                card.innerHTML = `<span class="lv-notice-source-badge">${escapeHtml(packet.source || "提示")}</span><span class="lv-notice-capsule-msg" title="${escapeHtml(packet.message)}">${escapeHtml(packet.message)}</span>${repeatHtml}${actionHtml}`;
                if (packet.action) {
                    const actBtn = qs(card,"[data-role='capsule-action']");
                    actBtn?.addEventListener("click", async (e) => {
                        e.stopPropagation();
                        try { await packet.action?.onClick?.(); } catch (err) { onActErr(err); }
                        hub.dismiss(packet.id, "action");
                    });
                }
            } else {
                const isErr = packet.level === "error";
                const isOneShot = Boolean(packet.firstRun);
                const snoozeOpts: LvNoticeSnoozeOption[] = [];
                if (!isErr && (packet.allowMute === true || Boolean(packet.snooze?.options?.length))) {
                    const pushU = (o: LvNoticeSnoozeOption) => {
                        if (isOneShot && ((o.muteDays && o.muteDays >= 365) || (o as any).muteForever)) return;
                        const lbl = o.label === "今日免打扰" ? "今日不再提醒" : o.label;
                        if ((o.muteToday && snoozeOpts.some(x => x.muteToday)) || (o.muteDays && snoozeOpts.some(x => x.muteDays === o.muteDays)) || (o.durationMs && snoozeOpts.some(x => x.durationMs === o.durationMs))) return;
                        snoozeOpts.push({ ...o, label: lbl });
                    };
                    for (const o of packet.snooze?.options || []) if (packet.allowMute === true || (!(o.muteDays && o.muteDays >= 365) && !(o as any).muteForever)) pushU(o);
                    if (packet.allowMute === true) for (const [lbl, ms, days] of [["15分钟后",900000],["2小时后",7200000],["今日不再提醒",0,-1],["未来3天不通知",0,3],["未来一周不通知",0,7],["永久不再通知",0,3650]] as const) {
                        pushU(days === -1 ? { label: lbl, muteToday: true } : days ? { label: lbl, muteDays: days } : { label: lbl, durationMs: ms });
                    }
                }
                const hasTM = snoozeOpts.some(o => o.muteToday);
                const visibleActions = (packet.actions || []).filter(a => !(hasTM && /^今日(?:不再提醒|免打扰)$/.test((a.label || "").trim())));
                const tmFb = (packet.actions || []).find(a => /^今日(?:不再提醒|免打扰)$/.test((a.label || "").trim()));
                const actionsHtml = visibleActions.map((act, idx) => `<button type="button" class="lv-notice-btn ${act.primary ? "lv-notice-btn--primary" : ""}" data-action-idx="${idx}">${escapeHtml(act.label)}</button>`).join("");
                const muteToggleHtml = snoozeOpts.length > 0 ? `<button type="button" class="lv-notice-btn lv-notice-mute-toggle" data-role="mute-toggle" aria-expanded="false">稍后 / 静音 ▾</button>` : "";
                const muteMenuHtml = snoozeOpts.length > 0 ? `<div class="lv-notice-mute-menu" data-role="mute-menu" style="display:none">${snoozeOpts.map((opt, sIdx) => `<button type="button" class="lv-notice-btn lv-notice-btn--mute" data-snooze-idx="${sIdx}">${escapeHtml(opt.label)}</button>`).join("")}</div>` : "";
                const footerHtml = actionsHtml || muteToggleHtml ? `<div class="lv-notice-actions">${actionsHtml}${muteToggleHtml}</div>${muteMenuHtml}` : "";

                card.innerHTML = `<div class="lv-notice-header"><span class="lv-notice-source-badge">${escapeHtml(packet.source || "小驴")}</span><span class="lv-notice-title">${escapeHtml(packet.title || "")}</span>${packet.repeatCount > 1 ? `<span class="lv-notice-repeat">×${packet.repeatCount}</span>` : ""}<button type="button" class="lv-notice-close-btn" data-role="close" aria-label="关闭">✕</button></div><div class="lv-notice-body">${escapeHtml(packet.message)}</div>${footerHtml}`;
                if (!footerHtml) {
                    const bodyEl = qs(card,".lv-notice-body");
                    bodyEl?.addEventListener("click", () => bodyEl.classList.toggle("lv-notice-body--expanded"));
                }
                qs(card,'[data-role="close"]')?.addEventListener("click", () => hub.dismiss(packet.id, "close"));
                const mTog = qs(card,'[data-role="mute-toggle"]');
                const mMenu = qs(card,'[data-role="mute-menu"]');
                mTog?.addEventListener("click", (e) => {
                    e.stopPropagation();
                    if (!mMenu) return;
                    const open = mMenu.style.display === "none";
                    mMenu.style.display = open ? "flex" : "none";
                    setAttr(mTog,"aria-expanded", open ? "true" : "false");
                });
                qsa(card,"[data-action-idx]").forEach((btn) => {
                    on(btn,"click", async () => {
                        const act = visibleActions[parseInt(getAttr(btn,"data-action-idx") || "0", 10)];
                        if (act?.onClick) try { await act.onClick(); } catch (err) { onActErr(err); }
                        if (act?.dismissAfterClick !== false) hub.dismiss(packet.id, "action");
                    });
                });
                qsa(card,"[data-snooze-idx]").forEach((btn) => {
                    on(btn,"click", async () => {
                        const opt = snoozeOpts[parseInt(getAttr(btn,"data-snooze-idx") || "0", 10)];
                        if (opt?.muteDays && opt.muteDays > 0 && packet.category) {
                            muteCategoryDaysImpl(packet.category, opt.muteDays);
                            hub.muteDays?.(packet.category, opt.muteDays);
                            hub.dismiss(packet.id, "snooze");
                            const desc = opt.muteDays >= 365 ? "永久" : opt.muteDays === 7 ? "未来一周" : `未来 ${opt.muteDays} 天`;
                            lvNotify.capsule({ source: packet.source || "免打扰", message: `🔕 已关闭「${packet.title || packet.category}」提醒（${desc}不通知）`, duration: 2800, archive: false });
                            if (opt.muteDays >= 365 && getW()) try { getW().dispatchEvent(new CustomEvent("lv-notice-mute-forever", { detail: { category: packet.category, source: packet.source, days: opt.muteDays } })); } catch { /* ignore */ }
                        } else if (opt?.muteToday) {
                            if (packet.category) { muteCategoryTodayImpl(packet.category); hub.muteToday?.(packet.category); }
                            else if (tmFb?.onClick) try { await tmFb.onClick(); } catch { /* ignore */ }
                            hub.dismiss(packet.id, "snooze");
                            lvNotify.capsule({ source: packet.source || "免打扰", message: `🔕 已关闭「${packet.title || packet.category || "当前"}」提醒（今日不再提醒）`, duration: 2400, archive: false });
                        } else if (opt?.durationMs) {
                            if (packet.category) {
                                snoozeCategoryImpl(packet.category, opt.durationMs);
                                const mins = Math.round(opt.durationMs / 60000);
                                lvNotify.capsule({ source: packet.source || "稍后提醒", message: `⏰ 「${packet.title || packet.category}」将在 ${mins >= 60 ? `${Math.round(mins / 60)} 小时` : `${mins} 分钟`} 后再次提醒`, duration: 2400, archive: false });
                            }
                            hub.snooze(packet.id, opt.durationMs);
                        } else hub.dismiss(packet.id, "snooze");
                    });
                });
            }

            let touchStartX = 0;
            let touchStartY = 0;
            on(card,"touchstart", (e) => {
                touchStartX = e.touches[0]?.clientX ?? 0;
                touchStartY = e.touches[0]?.clientY ?? 0;
            }, { passive: true });
            on(card,"touchend", (e) => {
                const diffX = (e.changedTouches[0]?.clientX ?? 0) - touchStartX;
                const diffY = (e.changedTouches[0]?.clientY ?? 0) - touchStartY;
                if (diffY < -35 || Math.abs(diffX) > 60) {
                    hapticFeedback(10);
                    hub.dismiss(packet.id);
                }
            }, { passive: true });

            if (asCapsule) {
                on(card,"click", (e) => {
                    const isBtn = (e.target as HTMLElement)?.closest?.("[data-role='capsule-action']");
                    if (!isBtn) {
                        hub.dismiss(packet.id);
                    }
                });
            }

            (card as any).__p = packet;
            (card as any).__c = asCapsule;
            (card as any).__r = packet.repeatCount || 1;
            hostEl?.appendChild(card);
            if (focusIdx >= 0) try { (qsa(card,"button")[focusIdx] as HTMLElement | undefined)?.focus?.(); } catch { /* ignore */ }
        });
        oldCards.forEach((el) => el.remove());

        const overflowCount = Math.max(0, activeCards.length - (topCard ? 1 : 0));
        if (overflowCount > 0) {
            const moreBtn = mk(getDoc(),"button");
            moreBtn.type = "button";
            moreBtn.className = "lv-notice-more";
            setAttr(moreBtn,"aria-label", `还有 ${overflowCount} 条更早的通知，点按打开罗盘通知中心`);
            moreBtn.textContent = `＋${overflowCount}`;
            on(moreBtn,"click", () => {
                try { getLaunchpadHub().open(); } catch { /* ignore */ }
            });
            hostEl?.appendChild(moreBtn);
        }
    }

    let harmonizerDisposer: (() => void) | undefined;
    let harmonizerDisposed = false;
    let aiProgressSuppressorDisposer: (() => void) | undefined;

    const getDigestBag = () => {
        const w = getW() ? (getW() as any) : null;
        if (w) return (w.__LV_STARTUP_DIGEST__ ||= { bootAt: Date.now(), windowMs: 12000, sealed: false, timer: null as any, items: [] as LvNoticePacket[] });
        return { bootAt: Date.now(), windowMs: 12000, sealed: true, timer: null as any, items: [] as LvNoticePacket[] };
    };
    const flushStartupDigest = () => {
        const bag = getDigestBag();
        if (bag.timer) { clearTimeout(bag.timer); bag.timer = null; }
        if (harmonizerDisposed) {
            bag.items.length = 0;
            return;
        }
        bag.sealed = true;
        const batch: LvNoticePacket[] = bag.items.splice(0, bag.items.length);
        if (batch.length === 0) return;
        if (batch.length === 1) {
            hub.post({ ...batch[0]!, startupDigest: false });
            return;
        }
        for (const b of batch) {
            recordIntoHistory(historyList, { ...b, mode: "silent", startupDigest: false });
        }
        saveTodayNoticeHistory(historyList);
        hub.post({
            id: mkNid("digest"),
            mode: "card",
            source: "小驴生态",
            category: "ecosystem-startup-digest",
            title: "今日生态待办摘要",
            message: batch.map((b) => `${b.source || "插件"}：${b.title || b.message}`).join("；"),
            level: "info",
            duration: 0,
            allowMute: false,
            actions: [{ label: "打开罗盘", primary: true, onClick: () => { try { getLaunchpadHub().open(); } catch { /* ignore */ } } }],
            createdAt: Date.now(),
            repeatCount: 1,
        });
    };

    const pendingSurfacePackets: LvNoticePacket[] = [];
    let pendingSurfaceTimer: ReturnType<typeof setTimeout> | null = null;
    const schedulePendingSurfaceFlush = (): void => {
        if (pendingSurfaceTimer !== null || !pendingSurfacePackets.length) return;
        pendingSurfaceTimer = getWinTimeout()(() => {
            pendingSurfaceTimer = null;
            if (harmonizerDisposed || !pendingSurfacePackets.length) return;
            if (hasOpenLayer()) { schedulePendingSurfaceFlush(); return; }
            const batch = pendingSurfacePackets.splice(0, pendingSurfacePackets.length);
            const msgs = Array.from(new Set(batch.map((p) => p.message).filter(Boolean)));
            const merged: LvNoticePacket = batch.length === 1 ? batch[0]! : {
                id: mkNid("merged"),
                mode: "capsule",
                source: batch[batch.length - 1]?.source || batch[0]?.source,
                message: msgs.join("；"),
                level: batch.every((p) => p.level === "success") ? "success" : "info",
                duration: 4000,
                createdAt: Date.now(),
                repeatCount: 1,
            };
            const h = getW()?.__LV_NOTICE_HUB__;
            if (h) h.post(merged);
        }, 120);
    };

    const hub: LvNoticeHub = {
        version: PROTOCOL_VERSION,
        hostPlugin: initialPlugin,
        flushStartupDigest,

        post(packet: LvNoticePacket): LvNoticePostResult | void {
            if (getLvEcosystemToggles().noticeCenter === false && packet.mode !== "silent") return { accepted: false, visible: false, reason: "notice_center_off" };
            if (packet.category && isCategoryMutedImpl(packet.category)) return { accepted: false, visible: false, reason: "category_muted" };
            if (packet.category && isCategorySnoozedImpl(packet.category)) return { accepted: false, visible: false, reason: "category_snoozed" };
            packet.read = packet.read ?? false;
            packet.repeatCount = isNum(packet.repeatCount) && packet.repeatCount > 0 ? packet.repeatCount : 1;
            if (shouldRecordNoticeDiagError(packet)) pushDiagError({ source: packet.source || "unknown", message: `${packet.title ? `${packet.title}：` : ""}${packet.message || ""}`.trim() });
            if (packet.startupDigest && packet.mode === "card" && packet.level !== "error" && !packet.firstRun) {
                const bag = getDigestBag();
                if (!bag.sealed && Date.now() - bag.bootAt < bag.windowMs) {
                    const key = `${packet.source || ""}|${packet.category || ""}`;
                    const idx = bag.items.findIndex((x: LvNoticePacket) => `${x.source || ""}|${x.category || ""}` === key);
                    if (idx >= 0) bag.items[idx] = packet;
                    else bag.items.push(packet);
                    if (!bag.timer) {
                        const waitMs = Math.max(10, bag.bootAt + bag.windowMs - Date.now());
                        const sched = getWinTimeout();
                        bag.timer = sched(() => flushStartupDigest(), waitMs);
                    }
                    return { accepted: true, visible: false, deferred: true, reason: "startup_digest" };
                }
            }
            if (packet.firstRun && packet.mode === "card") {
                const rp = packet as unknown as { __frqReplay?: boolean }, isR = rp.__frqReplay === true;
                if (isR) delete rp.__frqReplay;
                else {
                    if (!gateFirstRunNotice(packet)) return { accepted: false, visible: false, reason: "first_run_gate" };
                    if (getFirstRunShared().active > 0) { getFirstRunShared().pending.push(packet); return { accepted: true, visible: false, deferred: true, reason: "first_run_queued" }; }
                }
            }
            const effectiveMode = isNotifyFocusActive() && (packet.mode === "card" || packet.mode === "capsule") ? "silent" : packet.mode;
            const shouldArchive = packet.archive !== false || packet.level === "warn" || packet.level === "error";
            if (effectiveMode === "silent") { if (shouldArchive) { recordIntoHistory(historyList, packet); saveTodayNoticeHistory(historyList); } return { accepted: true, visible: false, reason: "focus_silent" }; }
            const lvl = packet.level || "info";
            if (!packet.immediate && lvl !== "error" && lvl !== "warn" && hasOpenLayer()) {
                pendingSurfacePackets.push(packet);
                schedulePendingSurfaceFlush();
                return { accepted: true, visible: false, deferred: true, reason: "open_layer_deferred" };
            }
            const existing = activePackets.find((p) => (packet.category && p.category === packet.category) || (p.message === packet.message && p.source === packet.source));
            if (existing) {
                existing.repeatCount += 1; existing.message = packet.message; existing.createdAt = Date.now(); existing.read = false;
                if (timers.has(existing.id)) { clearTimeout(timers.get(existing.id)); timers.delete(existing.id); }
                const nd = packet.duration ?? (packet.level === "error" ? 0 : 4000);
                if (nd > 0) timers.set(existing.id, getW().setTimeout(() => this.dismiss(existing.id, "timeout"), nd));
                if (shouldArchive) {
                    const hi = historyList.indexOf(existing);
                    if (hi < 0) recordIntoHistory(historyList, { ...packet, createdAt: existing.createdAt });
                    else if (hi > 0) { historyList.splice(hi, 1); historyList.unshift(existing); }
                    saveTodayNoticeHistory(historyList);
                }
                try { render(); } catch { return { accepted: false, visible: false, reason: "render_failed" }; }
                return { accepted: true, visible: true };
            }
            if (packet.firstRun && packet.mode === "card") {
                getFirstRunShared().active++;
                packet = wrapFirstRunDismiss(packet, () => flushFirstRunPending(() => hub.post.bind(hub)));
            }
            activePackets.push(packet);
            if (shouldArchive) { recordIntoHistory(historyList, packet); saveTodayNoticeHistory(historyList); }
            try { render(); } catch { return { accepted: false, visible: false, reason: "render_failed" }; }
            const dur = packet.duration ?? (packet.level === "error" ? 0 : 8000);
            if (dur > 0) timers.set(packet.id, getW().setTimeout(() => this.dismiss(packet.id, "timeout"), dur));
            return { accepted: true, visible: true };
        },

        dismiss(id: string, reason: LvNoticeDismissReason = "user") {
            const idx = activePackets.findIndex((p) => p.id === id);
            if (idx < 0) return;
            const [removed] = activePackets.splice(idx, 1);
            if (timers.has(id)) { clearTimeout(timers.get(id)); timers.delete(id); }
            try { (removed as any)?.__onFirstRunCleanup?.(); } catch { /* ignore */ }
            if (reason !== "snooze" && reason !== "replaced") {
                try { removed?.onDismiss?.(); } catch { /* ignore */ }
            }
            let cardEl: Element | null = null;
            if (hostEl) {
                const list: ArrayLike<Element> = hostEl.children?.length ? hostEl.children : hostEl.querySelectorAll?.("[data-id]") || [];
                for (let i = 0; i < list.length; i++) {
                    const k = list[i] as HTMLElement | undefined;
                    if ((k?.dataset?.id ?? k?.getAttribute?.("data-id")) === id) { cardEl = k!; break; }
                }
            }
            if (cardEl && activePackets.length === 0 && !hostEl?.querySelector(".lv-notice-more")) {
                try { hostEl?.style.removeProperty?.("z-index"); } catch { /* ignore */ }
                try { cardEl.remove(); } catch { /* ignore */ }
                syncNoticeSurface();
            } else render();
        },

        snooze(id: string, durationMs: number) {
            const item = activePackets.find((p) => p.id === id);
            if (!item) return;
            if (item.category && isFin(durationMs) && durationMs > 0) snoozeCategoryImpl(item.category, durationMs);
            this.dismiss(id, "snooze");
            const snoozeKey = `snooze:${id}:${Date.now()}`;
            timers.set(snoozeKey, getW().setTimeout(() => {
                timers.delete(snoozeKey);
                if (harmonizerDisposed) return;
                if (item.category) clearCategorySnoozeImpl(item.category);
                this.post({ ...item, id: `snoozed_${Date.now()}_${rid()}`, createdAt: Date.now(), startupDigest: false, title: item.title ? `[稍后提醒] ${item.title}` : undefined });
            }, durationMs));
        },

        ...createSharedMuteHubMethods(),

        getHistory() {
            return [...historyList];
        },

        clearHistory() {
            historyList.length = 0;
            saveTodayNoticeHistory(historyList);
        },

        markAllRead() {
            historyList.forEach((p) => { p.read = true; });
            saveTodayNoticeHistory(historyList);
        },

        markRead(id: string) {
            const target = historyList.find((p) => p.id === id);
            if (target && !target.read) {
                target.read = true;
                saveTodayNoticeHistory(historyList);
            }
        },

        getUnreadCount() {
            return historyList.filter((p) => !p.read).length;
        },

        registerPlugin(name: string, onRelinquish: () => void) {
            pluginRegistry.set(name, onRelinquish);
            return () => {
                pluginRegistry.delete(name);
                if (this.hostPlugin === name) {
                    this.relinquish(name);
                }
            };
        },

        relinquish(name: string) {
            if (this.hostPlugin !== name) return;
            pluginRegistry.delete(name);
            const remaining = Array.from(pluginRegistry.keys());
            const nextHost = remaining[0];
            if (nextHost) {
                this.hostPlugin = nextHost;
                const takeoverFn = pluginRegistry.get(nextHost);
                takeoverFn?.();
            } else {
                this.destroy();
            }
        },

        destroy() {
            harmonizerDisposed = true;
            if (unregisterNoticeSurface) { unregisterNoticeSurface(); unregisterNoticeSurface = null; }
            try {
                const wBus = getW() as any, bus = wBus.__LV_SNACK_BUS__, bridge = wBus.__LV_SNACK_BRIDGE__;
                if (bus) { bus.subs.delete(snackHandler); if (bus.subs.size === 0 && bus.boxObs) { try { bus.boxObs.disconnect(); } catch { /* ignore */ } bus.boxObs = null; } }
                if (bridge) { bridge.attachSubs.delete(tryAttachSnackObserver); if (bridge.attachSubs.size === 0 && bridge.obs) { try { bridge.obs.disconnect(); } catch { /* ignore */ } bridge.obs = null; } }
            } catch { /* ignore */ }
            try { harmonizerDisposer?.(); } catch { /* ignore */ } harmonizerDisposer = undefined;
            try { if ((getW() as any)?.__LV_MODAL_HARMONIZER_WIRER__ === wireHarmonizer) delete (getW() as any).__LV_MODAL_HARMONIZER_WIRER__; } catch { /* ignore */ }
            try { aiProgressSuppressorDisposer?.(); } catch { /* ignore */ } aiProgressSuppressorDisposer = undefined;
            if (pendingSurfaceTimer !== null) { try { clearTimeout(pendingSurfaceTimer); } catch { /* ignore */ } pendingSurfaceTimer = null; }
            pendingSurfacePackets.length = 0;
            timers.forEach((t) => clearTimeout(t)); timers.clear();
            const dBag = getW() ? (getW() as any).__LV_STARTUP_DIGEST__ : null;
            if (dBag) {
                if (dBag.timer) { clearTimeout(dBag.timer); dBag.timer = null; }
                if (isArr(dBag.items)) dBag.items.length = 0;
            }
            teardownAvoidanceWatchers();
            if (getW() && (getW() as any).__LV_SYNC_NOTICE_AVOIDANCE__ === syncNoticeHostAvoidance) delete (getW() as any).__LV_SYNC_NOTICE_AVOIDANCE__;
            hostEl?.remove(); hostEl = null;
            if (getW().__LV_NOTICE_HUB__ === this) delete getW().__LV_NOTICE_HUB__;
        }
    };

    const nativeSnackbarToPacketId = new WeakMap<HTMLElement, string>();

    const extractSnackbarText = (el: HTMLElement): string => {
        try {
            const c = isFn(el.querySelector) ? qs(el,".b3-snackbar__content") : null;
            const raw = c ? (c.innerText || c.textContent || "") : (el.innerText || el.textContent || "");
            return raw.trim();
        } catch {
            return "";
        }
    };

    const isSnackbarError = (el: HTMLElement): boolean => {
        try {
            return Boolean(el.classList && isFn(el.classList.contains) && el.classList.contains("b3-snackbar--error"));
        } catch {
            return false;
        }
    };

    /* 原生加载/进度类提示白名单：思源会在每次打开文档、索引、处理任务时弹出瞬时进度条，
     * 高频时同一句被折叠成 ×130 一类的历史记录（真机截图实证）。这类提示在思源界面本身
     * 已即时反馈，属于纯瞬态噪音——不再归档进通知历史（异常类即使命中也照常留档追踪）。 */
    const NATIVE_NOISE_RE = /正在(?:打开|加载|处理|索引|重建索引|构建索引|缓存|写入|导出|导入)|请稍等|加载中|构建缓存/i;
    const SYNC_HINT_RE = /正在应用同步改动|处理或取消恢复结束后可继续编辑/i;
    const updateNativeSnackbar = (node: Node): void => {
        try {
            const base = ((typeof Element !== "undefined" && node instanceof Element) || typeof (node as any)?.closest === "function" ? node : (node as any)?.parentElement) as HTMLElement | null;
            const sb = base?.closest?.<HTMLElement>(".b3-snackbar");
            if (!sb) return;
            const pid = nativeSnackbarToPacketId.get(sb);
            if (!pid) { recordNativeSnackbar(sb); return; }
            const text = extractSnackbarText(sb);
            if (!text) return;
            const err = isSnackbarError(sb), target = historyList.find((p) => p.id === pid);
            if (target && (target.message !== text || (err && target.level !== "error"))) {
                target.message = text; target.createdAt = Date.now();
                if (err) { target.level = "error"; target.title ||= "思源异常"; target.read = false; }
                saveTodayNoticeHistory(historyList);
            }
        } catch { /* ignore */ }
    };
    const recordNativeSnackbar = (el: HTMLElement): void => {
        try {
            if (nativeSnackbarToPacketId.has(el)) { updateNativeSnackbar(el); return; }
            const text = extractSnackbarText(el);
            if (!text) return;
            const err = isSnackbarError(el), isSync = SYNC_HINT_RE.test(text), isNoise = NATIVE_NOISE_RE.test(text) || isSync;
            const UPGRADE_RE = /(?:发现|检测到|推送|发布)?新版本(?:可用|已发布|上线)?|可升级(?:到|至)?\s*v?\d|升级到\s*v?\d+(?:\.\d+)+|新版(?:本)?\s*v?\d|(?:version|update)\s+v?\d+\.\d+(?:\.\d+)?/i;
            const isUpg = !isSync && UPGRADE_RE.test(text);
            const effErr = err && !isSync, pid = mkNid("sy_native");
            const source = isUpg ? "思源官方" : "思源原生";
            const category = isUpg ? "siyuan-upgrade" : (isSync ? "siyuan-sync-transient" : (effErr ? "siyuan-error" : "siyuan-native"));
            const level = effErr ? "error" : "info";
            let accepted = false;
            try {
                // 原生/第三方通知保留右上角原样显示；小驴通知中心仅静默归档留档，不再隐藏原生 snackbar
                const receipt = hub.post({
                    id: pid, mode: "silent", source, category,
                    message: text, level, createdAt: Date.now(), repeatCount: 1,
                    read: !effErr && !isUpg, archive: isNoise ? false : undefined,
                }) as LvNoticePostResult | undefined;
                accepted = receipt?.accepted !== false;
            } catch { /* ignore */ }
            const archived = accepted && (!isNoise || effErr);
            const top = archived ? historyList[0] : null;
            const actual = top && top.message === text && top.source === source && (top.level || "info") === level && (top.category || "") === category ? top : null;
            nativeSnackbarToPacketId.set(el, actual?.id || pid);
        } catch { /* ignore */ }
    };

    const snackHandler = (muts: MutationRecord[]) => {
        if (getLvEcosystemToggles().nativeMessageBridge === false) return;
        for (const m of muts) {
            m.addedNodes?.forEach?.((n) => {
                const el = n as HTMLElement;
                if (!el || !isFn(el.classList?.contains)) {
                    updateNativeSnackbar(n);
                    return;
                }
                if (el.classList.contains("b3-snackbar")) {
                    recordNativeSnackbar(el);
                } else {
                    if (isFn(el.querySelectorAll)) {
                        const nested = qsa(el,".b3-snackbar");
                        if (nested.length > 0) {
                            nested.forEach((sn) => recordNativeSnackbar(sn));
                            return;
                        }
                    }
                    updateNativeSnackbar(el);
                }
            });
            if (m.type === "characterData" && m.target) {
                updateNativeSnackbar(m.target);
            }
        }
    };
    let snackAttached = false;
    const tryAttachSnackObserver = (): boolean => {
        if (snackAttached) return true;
        if (getLvEcosystemToggles().nativeMessageBridge === false || !getDoc() || typeof MutationObserver !== "function") return false;
        const box = byId("message");
        if (!box) return false;
        try {
            box.querySelectorAll?.<HTMLElement>(".b3-snackbar").forEach((el) => recordNativeSnackbar(el));
            const wBus = getW() as any, bus = (wBus.__LV_SNACK_BUS__ ||= { boxObs: null, subs: new Set() });
            if (!bus.boxObs) {
                bus.boxObs = new MutationObserver((muts: MutationRecord[]) => { for (const fn of bus.subs) try { fn(muts); } catch { /* ignore */ } });
                bus.boxObs.observe(box, { childList: true, subtree: true, characterData: true });
            }
            bus.subs.add(snackHandler);
            return (snackAttached = true);
        } catch { return false; }
    };

    if (getDoc() && typeof MutationObserver === "function" && !tryAttachSnackObserver() && getDoc().body) {
        try {
            const wBus = getW() as any, bridge = (wBus.__LV_SNACK_BRIDGE__ ||= { obs: null, attachSubs: new Set() });
            bridge.attachSubs.add(tryAttachSnackObserver);
            if (!bridge.obs) {
                bridge.obs = new MutationObserver(() => {
                    let allAttached = bridge.attachSubs.size > 0;
                    for (const fn of bridge.attachSubs) try { if (!fn()) allAttached = false; } catch { allAttached = false; }
                    if (allAttached) { try { bridge.obs?.disconnect(); } catch { /* ignore */ } bridge.obs = null; }
                });
                bridge.obs.observe(getDoc().body, { childList: true, subtree: false });
            }
        } catch { /* ignore */ }
    }

    const wireHarmonizer = (): void => {
        if (!getDoc() || !getDoc().body || harmonizerDisposed || harmonizerDisposer) return;
        if (getLvEcosystemToggles().externalModalHarmonizer !== true) return;
        const compassSync = getInitializedChunkSync(CK_CMP);
        if (compassSync?.wireExternalModalHarmonizer) {
            harmonizerDisposer = compassSync.wireExternalModalHarmonizer(hub);
            return;
        }
        if (typeof MutationObserver !== "function") return;
        // 冷启动不再无条件强拉 334KB 罗盘分包：先用 0 依赖轻量哨兵盯 body 直插弹层，
        // 真正出现第三方提醒弹窗时才懒装载罗盘并交给 wireExternalModalHarmonizer 收拢。
        const upgrade = () => {
            if (getLvEcosystemToggles().externalModalHarmonizer !== true) return;
            const stop = harmonizerDisposer;
            harmonizerDisposer = undefined;
            stop?.();
            void loadLvKitChunk(CK_CMP).then((c) => {
                if (!harmonizerDisposed && getLvEcosystemToggles().externalModalHarmonizer === true && c?.wireExternalModalHarmonizer) harmonizerDisposer = c.wireExternalModalHarmonizer(hub);
            }).catch(() => {
                lvNotify.capsule({ message: "收拢器加载失败" });
            });
        };
        const obs = new MutationObserver((muts) => {
            for (const m of muts) for (const n of m.addedNodes) {
                const el: any = n;
                if (/tm-|horizon|remind|notif|dialog|modal/i.test(`${el?.className || ""} ${el?.id || ""}`)) { upgrade(); return; }
            }
        });
        harmonizerDisposer = () => obs.disconnect();
        obs.observe(getDoc().body, { childList: true, subtree: false });
    };
    if (getDoc() && document.body) {
        try { (getW() as any).__LV_MODAL_HARMONIZER_WIRER__ = wireHarmonizer; } catch { /* ignore */ }
        if (getLvEcosystemToggles().externalModalHarmonizer === true) wireHarmonizer();
    }

    if (getDoc() && getDoc().body) {
        aiProgressSuppressorDisposer = installLvAiProgressSuppressor();
    }

    return hub;
}

function escapeHtml(str: string): string {
    return String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]!));
}

const nodeHistoryList: LvNoticePacket[] = [];
let nodeHubInstance: LvNoticeHub | undefined;

const createSharedMuteHubMethods = () => ({
    muteToday: muteCategoryTodayImpl,
    snoozeCategory: snoozeCategoryImpl,
    isCategorySnoozed: isCategorySnoozedImpl,
    clearCategorySnooze: clearCategorySnoozeImpl,
    muteDays: muteCategoryDaysImpl,
    muteUntil: muteCategoryUntilImpl,
    isCategoryMuted: isCategoryMutedImpl,
    isMutedToday: isCategoryMutedImpl,
    clearCategoryMute: clearCategoryMuteImpl,
    getMutedCategories: getMutedCategoriesImpl,
});

function getNodeHub(callerPlugin: string): LvNoticeHub {
    if (!nodeHubInstance) {
        if (nodeHistoryList.length === 0) {
            nodeHistoryList.push(...loadTodayNoticeHistory());
        }
        nodeHubInstance = {
            version: PROTOCOL_VERSION,
            hostPlugin: callerPlugin,
            post(packet: LvNoticePacket) {
                packet.read = packet.read ?? false;
                if ((packet.category && this.isMutedToday(packet.category)) || (packet.category && isCategorySnoozedImpl(packet.category))) return;
                if (shouldRecordNoticeDiagError(packet)) pushDiagError({ source: packet.source || "unknown", message: `${packet.title ? `${packet.title}：` : ""}${packet.message || ""}`.trim() });
                if (!(packet.archive !== false || packet.level === "warn" || packet.level === "error")) return;
                recordIntoHistory(nodeHistoryList, packet);
                saveTodayNoticeHistory(nodeHistoryList);
            },
            dismiss() {},
            snooze(id: string, durationMs: number) {
                const item = nodeHistoryList.find((p) => p.id === id);
                if (item?.category && isFin(durationMs) && durationMs > 0) snoozeCategoryImpl(item.category, durationMs);
            },
            ...createSharedMuteHubMethods(),
            getHistory() { return [...nodeHistoryList]; },
            clearHistory() { nodeHistoryList.length = 0; saveTodayNoticeHistory(nodeHistoryList); },
            markAllRead() { nodeHistoryList.forEach((p) => { p.read = true; }); saveTodayNoticeHistory(nodeHistoryList); },
            markRead(id: string) { const t = nodeHistoryList.find((p) => p.id === id); if (t && !t.read) { t.read = true; saveTodayNoticeHistory(nodeHistoryList); } },
            getUnreadCount() { return nodeHistoryList.filter((p) => !p.read).length; },
            registerPlugin() { return () => {}; },
            relinquish() {},
            destroy() { nodeHistoryList.length = 0; nodeHubInstance = undefined; },
        };
    }
    return nodeHubInstance;
}

function getHub(callerPlugin = "小驴"): LvNoticeHub {
    if (!getW() || !getDoc()) {
        return getNodeHub(callerPlugin);
    }
    ensureNoticeCompatRuntime();

    if (getW().__LV_NOTICE_HUB__) {
        if (getW().__LV_NOTICE_HUB__.version < PROTOCOL_VERSION) {
            try {
                getW().__LV_NOTICE_HUB__.destroy();
            } catch { /* ignore */ }
            const newHub = createCoordinator(callerPlugin);
            getW().__LV_NOTICE_HUB__ = newHub;
            return newHub;
        }
        return getW().__LV_NOTICE_HUB__;
    }

    const hub = createCoordinator(callerPlugin);
    getW().__LV_NOTICE_HUB__ = hub;
    return hub;
}

/* ========================================================================= */
/* 6. 统一浮层与键盘焦点栈 (Top-Surface & Esc Stack)                         */
/* ========================================================================= */

function getSurfaceTierPriority(h: LvSurfaceHandle): number {
    if (isNum(h?.priority) && isFin(h.priority)) return h.priority;
    if (h?.layer === "notice-card" || h?.type === "card" || h?.id === "lv-notice-active-card") return 100;
    return 200;
}

function getSurfaceStack(): LvSurfaceHandle[] {
    if (!getW()) return [];
    ensureNoticeCompatRuntime();
    if (!getW().__LV_SURFACE_STACK__) getW().__LV_SURFACE_STACK__ = [];
    return getW().__LV_SURFACE_STACK__;
}

export const lvSurfaceStack = {
    push(handle: LvSurfaceHandle): () => void {
        const stack = getSurfaceStack(), idx = stack.findIndex(s => s.id === handle.id);
        if (idx >= 0) stack.splice(idx, 1);
        const prio = getSurfaceTierPriority(handle);
        let at = 0;
        for (let i = stack.length - 1; i >= 0; i--) {
            if (getSurfaceTierPriority(stack[i]!) <= prio) { at = i + 1; break; }
        }
        stack.splice(at, 0, handle);
        return () => this.pop(handle.id);
    },
    pop(id: string): void { const s = getSurfaceStack(), i = s.findIndex(x => x.id === id); if (i >= 0) s.splice(i, 1); },
    dismissTop(): boolean {
        const stack = getSurfaceStack(), hasHigherSurface = stack.some((s) => getSurfaceTierPriority(s) > 100);
        const ordered = [...stack].sort((a, b) => getSurfaceTierPriority(a) - getSurfaceTierPriority(b));
        for (let i = ordered.length - 1; i >= 0; i--) {
            const item = ordered[i]!;
            if (hasHigherSurface && getSurfaceTierPriority(item) <= 100) continue;
            const handled = item.dismiss();
            if (handled === false) continue;
            if (handled !== "keep") {
                const curIdx = stack.indexOf(item);
                if (curIdx >= 0) stack.splice(curIdx, 1);
            }
            return true;
        }
        return false;
    },
    top(): LvSurfaceHandle | undefined {
        const s = getSurfaceStack();
        return s.reduce<LvSurfaceHandle | undefined>((b, c) => (!b || getSurfaceTierPriority(c) >= getSurfaceTierPriority(b) ? c : b), undefined);
    }
};

/* ========================================================================= */
/* 7. 统一后台心跳主时钟 (Lv Unified Heartbeat Ticker)                       */
/* ========================================================================= */

let nodeTickerInstance: LvTickerHub | undefined;

function getNodeTicker(callerPlugin: string): LvTickerHub {
    if (!nodeTickerInstance) {
        nodeTickerInstance = {
            version: PROTOCOL_VERSION,
            hostPlugin: callerPlugin,
            subscribe() { return () => {}; },
            onDateCross() { return () => {}; },
            destroy() { nodeTickerInstance = undefined; },
        };
    }
    return nodeTickerInstance;
}

function getTicker(callerPlugin = "小驴"): LvTickerHub {
    if (!getW()) return getNodeTicker(callerPlugin);
    if (getW().__LV_TICKER__ && getW().__LV_TICKER__.version >= PROTOCOL_VERSION) return getW().__LV_TICKER__;
    let migratedSubs: Array<[string, LvTickerSubscription]> = [], migratedDateCross: Array<[string, (todayKey: string) => void]> = [];
    if (getW().__LV_TICKER__) {
        const old = getW().__LV_TICKER__ as any;
        try { const snap = old._snapshot?.(); if (snap) { migratedSubs = snap.subs; migratedDateCross = snap.dateCross; } } catch { /* ignore */ }
        try { old.destroy(); } catch { /* ignore */ }
    }
    const subs = new Map<string, LvTickerSubscription>(migratedSubs), dcSubs = new Map<string, (k: string) => void>(migratedDateCross);
    let lastDay = getTodayKey(), timerId: number | null = null;
    const tick = () => {
        const now = new Date(), today = getTodayKey(now), nowTs = now.getTime();
        if (today !== lastDay) { lastDay = today; dcSubs.forEach((cb) => { try { cb(today); } catch (e) { console.error("[LvTicker]", e); } }); }
        subs.forEach((s) => { if (nowTs - s.lastRun >= s.intervalMs - 500) { s.lastRun = nowTs; try { void s.callback(now); } catch (e) { console.error(`[LvTicker] Subscriber ${s.plugin}/${s.id} error:`, e); } } });
    };
    const stopTimer = () => { if (timerId !== null) { clearInterval(timerId); timerId = null; } };
    const setupTimer = (ms: number) => { stopTimer(); timerId = getW().setInterval(tick, ms); };
    const isHidden = () => Boolean(getDoc() && getDoc().hidden);
    // W3-T-W3-14: document.hidden 时彻底停表（不保留 60s 后台空转），可见时再恢复。
    if (!isHidden()) setupTimer(10000);
    const onVis = () => { if (!getDoc()) return; if (isHidden()) stopTimer(); else { setupTimer(10000); tick(); } };
    if (getDoc() && isFn(getDoc().addEventListener)) on(getDoc(),"visibilitychange", onVis);
    const rm = (m: Map<string, any>, id: string) => { m.delete(id); if (subs.size === 0 && dcSubs.size === 0) tickerHub.destroy(); };
    const tickerHub: LvTickerHub & { _snapshot?: () => any; _removeSub?: (id: string) => void; _removeDateCross?: (id: string) => void } = {
        version: PROTOCOL_VERSION, hostPlugin: callerPlugin,
        subscribe(plugin, intervalMs, callback) {
            const id = mkNid("sub");
            subs.set(id, { id, plugin, intervalMs: Math.max(5000, intervalMs), lastRun: Date.now(), callback });
            return () => { const a = (getW() as any)?.__LV_TICKER__; if (a?._removeSub) a._removeSub(id); else rm(subs, id); };
        },
        onDateCross(plugin, cb) {
            const id = mkNid(`dc_${plugin}`);
            dcSubs.set(id, cb);
            return () => { const a = (getW() as any)?.__LV_TICKER__; if (a?._removeDateCross) a._removeDateCross(id); else rm(dcSubs, id); };
        },
        _snapshot: () => ({ subs: Array.from(subs.entries()), dateCross: Array.from(dcSubs.entries()) }),
        _removeSub: (id) => rm(subs, id),
        _removeDateCross: (id) => rm(dcSubs, id),
        destroy() {
            if (timerId !== null) { clearInterval(timerId); timerId = null; }
            if (getDoc() && isFn(getDoc().removeEventListener)) off(getDoc(),"visibilitychange", onVis);
            subs.clear(); dcSubs.clear();
            if (getW().__LV_TICKER__ === this) delete getW().__LV_TICKER__;
        }
    };
    return (getW().__LV_TICKER__ = tickerHub);
}

export const lvTicker = {
    subscribe: (pluginName: string, intervalMs: number, callback: (now: Date) => void): () => void => getTicker(pluginName).subscribe(pluginName, intervalMs, callback),
    onMinute: (pluginName: string, callback: (now: Date) => void): () => void => lvTicker.subscribe(pluginName, 60000, callback),
    onHour: (pluginName: string, callback: (now: Date) => void): () => void => lvTicker.subscribe(pluginName, 3600000, callback),
    onDateCross: (pluginName: string, callback: (todayKey: string) => void): () => void => getTicker(pluginName).onDateCross(pluginName, callback),
};

/* ========================================================================= */
/* 8. 统一思源内核写屏障与可重入跨窗口互斥锁（W5-B3 瘦身：锁实现下沉 lv-kit-compass-daily 子分包） */
/* ========================================================================= */

export interface LvLockOptions {
    timeoutMs?: number;
    signal?: AbortSignal;
    reentrantToken?: string;
    leaseTtlMs?: number;
}

async function getDailyLockChunk(): Promise<any> {
    const existing = getInitializedChunkSync(CK_DAILY);
    if (existing) return existing;
    return await loadLvKitChunk(CK_DAILY);
}

export function withDocLock<T>(
    docId: string,
    task: (ctx?: { token: string }) => Promise<T>,
    timeoutMs: number | LvLockOptions = 20000
): Promise<T> {
    const existing: any = getInitializedChunkSync(CK_DAILY);
    if (existing && typeof existing.withDocLock === "function") return existing.withDocLock(docId, task, timeoutMs);
    return getDailyLockChunk().then((mod) => {
        if (!mod || typeof mod.withDocLock !== "function") throw new Error("[withDocLock] lock subsystem unavailable");
        return mod.withDocLock(docId, task, timeoutMs);
    });
}

/* ========================================================================= */
/* 9. 客户端通知 API 暴露                                                    */
/* ========================================================================= */

/* ===== 全局专注模式（Protocol v1.7）：时间戳静音——开启后 card/capsule 全生态降级为历史留档 ===== */
const NOTIFY_FOCUS_KEY = "lv_notify_focus_until";

export function getNotifyFocusUntil(): number {
    const ls = getSafeLocalStorage();
    if (!ls) return 0;
    try {
        const n = Number(ls.getItem(NOTIFY_FOCUS_KEY));
        return isFin(n) && n > 0 ? n : 0;
    } catch { return 0; }
}

export function isNotifyFocusActive(): boolean {
    return getNotifyFocusUntil() > Date.now();
}

function refreshEntryFocusState(): void {
    if (!getDoc()) return;
    const focus = isNotifyFocusActive();
    for (const root of [byId(MOBILE_ENTRY_ID), byId(MOBILE_BALL_ID)]) {
        if (!root) continue;
        const moon = qs(root,".lv-entry-moon") as HTMLElement | null;
        if (moon) moon.style.display = focus ? "inline-block" : "none";
    }
}

export function setNotifyFocusUntil(ts: number): void {
    const ls = getSafeLocalStorage();
    if (ls) {
        try { ls.setItem(NOTIFY_FOCUS_KEY, String(Math.max(0, Math.round(ts)))); } catch { /* ignore */ }
    }
    refreshEntryFocusState();
}

export function clearNotifyFocus(): void {
    const ls = getSafeLocalStorage();
    if (ls) {
        try { ls.removeItem(NOTIFY_FOCUS_KEY); } catch { /* ignore */ }
    }
    refreshEntryFocusState();
}

const mkNid = (p: string) => `${p}_${Date.now()}_${rid()}`;
let lastInlineTip = { text: "", at: 0 };
export const lvNotify = {
    setFocusUntil: setNotifyFocusUntil, clearFocus: clearNotifyFocus, isFocusActive: isNotifyFocusActive, getFocusUntil: getNotifyFocusUntil,
    card: (o: CardNoticeOptions): string => { const id = mkNid("card"); getHub(o.source).post({ ...o, id, mode: "card", createdAt: Date.now(), repeatCount: 1 }); return id; },
    capsule: (o: CapsuleNoticeOptions): string => {
        const msg = String(o.message || "").trim();
        if (msg && msg === lastInlineTip.text && Date.now() - lastInlineTip.at < 1500) return "";
        const id = mkNid("cap");
        getHub(o.source).post({ id, mode: "capsule", source: o.source, category: o.category, message: o.message, level: o.level || "info", duration: o.duration ?? 2500, archive: o.archive, immediate: o.immediate, action: o.action, createdAt: Date.now(), repeatCount: 1 });
        return id;
    },
    undo(o: { source?: string; message: string; undoLabel?: string; duration?: number; onUndo: () => void | Promise<void> }): string {
        let fired = false, cid = "";
        cid = this.capsule({ source: o.source || "撤销", message: o.message, duration: o.duration ?? 5000, archive: false, action: { label: o.undoLabel || "撤销", onClick: async () => { if (fired) return; fired = true; try { if (cid) lvNotify.dismiss(cid, "action"); } catch { /* ignore */ } await o.onUndo(); } } });
        return cid;
    },
    inline(target: HTMLElement | null | undefined, tipText?: string, isSuccess = true): void {
        if (!target) return;
        const sc = isSuccess ? "lv-inline-feedback--success" : "lv-inline-feedback--error", orig = getAttr(target,"title");
        target.classList.add("lv-inline-feedback-active", sc);
        if (tipText) setAttr(target,"title", tipText);
        setTimeout(() => { target.classList.remove("lv-inline-feedback-active", sc); if (orig !== null) setAttr(target,"title", orig); else target.removeAttribute("title"); }, 1000);
        if (tipText) {
            try {
                if (isFn(isMobileFrontend) && isMobileFrontend()) {
                    const id = mkNid("cap");
                    getHub("提示").post({ id, mode: "capsule", source: "提示", message: tipText, duration: 1600, level: isSuccess ? "success" : "error", createdAt: Date.now(), repeatCount: 1 });
                }
            } catch { /* ignore */ }
            lastInlineTip = { text: tipText.trim(), at: Date.now() };
        }
    },
    silent: (o: SilentNoticeOptions): void => { getHub(o.source).post({ id: mkNid("sil"), mode: "silent", source: o.source, category: o.category, message: o.message, level: o.level || "info", createdAt: Date.now(), repeatCount: 1 }); },
    dismiss: (id: string, reason: LvNoticeDismissReason = "user") => getW().__LV_NOTICE_HUB__?.dismiss(id, reason),
    snooze: (id: string, ms: number) => getW().__LV_NOTICE_HUB__?.snooze(id, ms),
    flushStartupDigest: () => getW().__LV_NOTICE_HUB__?.flushStartupDigest?.(),
    onMuteChanged: (cb: (detail: { category: string; action: "mute" | "clear"; until?: number }) => void): () => void => {
        if (!hasWindowEvents()) return () => {};
        const h = (e: Event) => { try { cb((e as CustomEvent).detail); } catch { /* ignore */ } };
        on(getW(),MUTE_EVT, h);
        return () => off(getW(),MUTE_EVT, h);
    },
    snoozeCategory: (c: string, ms: number) => { snoozeCategoryImpl(c, ms); (getHub() as any).snoozeCategory?.(c, ms); },
    isCategorySnoozed: isCategorySnoozedImpl, clearCategorySnooze: clearCategorySnoozeImpl,
    muteToday: (c: string) => getHub().muteToday(c),
    muteDays: (c: string, d: number) => { const h = getHub(); if (h.muteDays) h.muteDays(c, d); else muteCategoryDaysImpl(c, d); },
    muteUntil: (c: string, ts: number) => { const h = getHub(); if (h.muteUntil) h.muteUntil(c, ts); else muteCategoryUntilImpl(c, ts); },
    isCategoryMuted: isCategoryMutedImpl, isMutedToday: isCategoryMutedImpl, syncMuteFromDisk: () => syncMuteUntilFromDisk(),
    clearCategoryMute: (c: string) => { const h = getHub(); if (h.clearCategoryMute) h.clearCategoryMute(c); else clearCategoryMuteImpl(c); },
    getMutedCategories: () => { const h = getHub(); return h.getMutedCategories ? h.getMutedCategories() : getMutedCategoriesImpl(); },
    registerPlugin: (p: string, cb: () => void = () => {}) => getHub(p).registerPlugin(p, cb),
    getHistory: (): LvNoticePacket[] => (getW() && getDoc()) ? (getW().__LV_NOTICE_HUB__ ? (getW().__LV_NOTICE_HUB__.getHistory?.() ?? []) : loadTodayNoticeHistory()) : (getHub().getHistory?.() ?? []),
    clearHistory: () => getHub().clearHistory?.(), markAllRead: () => getHub().markAllRead?.(),
    markRead(id: string): void { if (!id) return; const h = getHub(); if (h.markRead) h.markRead(id); else { const t = (h.getHistory?.() ?? []).find((p) => p.id === id); if (t) t.read = true; } },
    getUnreadCount: (): number => {
        if (getW() && getDoc()) {
            const h = getW().__LV_NOTICE_HUB__;
            return h ? (h.getUnreadCount?.() ?? h.getHistory?.().filter((p: LvNoticePacket) => !p.read).length ?? 0) : loadTodayNoticeHistory().filter((p) => !p.read).length;
        }
        const h = getHub(); return h.getUnreadCount?.() ?? h.getHistory?.().filter((p) => !p.read).length ?? 0;
    },
};

/* ========================================================================= */
/* 10. 统一 AI 凭据与并发限流网关 (Lv Unified AI Gateway)                    */
/* ========================================================================= */

let fallbackAiConfig: LvAiConfig | null = null;
const SHARED_SECRET_SLOT = "lv_ai_secret_tier2_apikey";
let inMemorySharedApiKey = "";
let sharedSecretQueue: Promise<unknown> = Promise.resolve();
let pendingLegacySharedMigration: { key: string; promise: Promise<{ ok: boolean; reason?: string }> } | null = null;
let noticeSecretHostSession: any = null;

/** KIT-07/08 阶段1：统一委托 lv-secret-host；服务不可用时才回退旧兼容路径。 */
async function getNoticeSecretHostSession(): Promise<any | null> {
    try {
        const w = getW() ? (getW() as any) : getGlobal();
        let svc = w?.__LV_SECRET_HOST_SERVICE__;
        if (!svc || !isFn(svc.installSession)) {
            svc = getLvSecretHostService();
        }
        if (!svc || !isFn(svc.installSession)) return null;
        if (!noticeSecretHostSession || !isFn(noticeSecretHostSession.saveSlots)) {
            noticeSecretHostSession = svc.installSession("lv-notice-kit", [SHARED_SECRET_SLOT]);
        }
        return noticeSecretHostSession;
    } catch { return null; }
}

function readSharedSecretFromHost(min = 0): string {
    try {
        const w = getW() ? (getW() as any) : getGlobal();
        const pluginReader = w?.__LV_SECRET_PLUGIN__ || w?.__LV_HOST_API__?.plugin;
        if (pluginReader && isFn(pluginReader.getSecret)) {
            const k = String(pluginReader.getSecret(SHARED_SECRET_SLOT) || "").trim();
            if (k.length > min) return k;
        }
        const items = w?.siyuan?.config?.secrets?.items;
        if (isArr(items)) {
            const hit = items.find((it: any) => it && (it.name === SHARED_SECRET_SLOT || it.key === SHARED_SECRET_SLOT));
            if (hit && isStr(hit.value) && hit.value.trim().length > min) return hit.value.trim();
        }
    } catch { /* ignore */ }
    return "";
}

function hasPersistedSharedSecretInHost(): boolean {
    return readSharedSecretFromHost(3).length > 3;
}

export async function waitForLegacySharedSecretMigration(): Promise<void> {
    if (pendingLegacySharedMigration) {
        try {
            await pendingLegacySharedMigration.promise;
        } catch { /* ignore */ }
    }
}

function scrubLegacyAiKeyInStorage(matchKey?: string): void {
    try {
        if (typeof localStorage === "undefined") return;
        const curRaw = localStorage.getItem(AI_STORAGE_KEY);
        if (!curRaw) return;
        const curObj = JSON.parse(curRaw);
        if (!curObj || !isObj(curObj)) return;
        if (matchKey !== undefined && isStr(curObj.apiKey) && curObj.apiKey.trim() && curObj.apiKey.trim() !== matchKey) return;
        const { apiKey: _s, ...restCur } = curObj;
        localStorage.setItem(AI_STORAGE_KEY, JSON.stringify({ ...restCur, hasSecret: true, secretSlot: SHARED_SECRET_SLOT }));
    } catch { /* ignore */ }
}

function scheduleLegacySharedSecretMigration(legacyKey: string): void {
    if (!legacyKey || (pendingLegacySharedMigration && pendingLegacySharedMigration.key === legacyKey)) return;
    const promise = persistSecretToSiyuanSlot(legacyKey).then((res) => {
        if (res.ok) scrubLegacyAiKeyInStorage(legacyKey);
        else {
            // KIT-08：迁移失败仅保留当前页面内存，明文已剥离且绝不写回，显式告警提示用户重新保存/授权。
            try { console.warn("[LvNoticeKit] 旧共享 API Key 未写入宿主安全库，仅本次会话内存有效，请重启/授权后重新保存"); } catch { /* ignore */ }
        }
        return res;
    }).finally(() => {
        if (pendingLegacySharedMigration?.promise === promise) pendingLegacySharedMigration = null;
    });
    pendingLegacySharedMigration = { key: legacyKey, promise };
}

function resolveSharedSecretFromHost(source?: string): string {
    // KIT-08：无/空 source 不读取共享/宿主槽位，与 gate 默认拒绝一致。
    const sourceText = typeof source === "string" ? source.trim() : "";
    if (!sourceText) return "";
    if (!isLvPluginSharedKeyAllowed(sourceText)) return "";
    if (inMemorySharedApiKey && inMemorySharedApiKey.trim()) return inMemorySharedApiKey.trim();
    try {
        const w = getW() ? (getW() as any) : getGlobal();
        if (isFn(w?.resolveTier2ApiKey)) {
            // KIT-08 返工：显式传 source（空/未知 source 已在上面拒绝），否则失败迁移仅存 router 内存兜底的 Key 读不到。
            const k = String(w.resolveTier2ApiKey(undefined, sourceText) || "").trim();
            if (k) return k;
        }
    } catch { /* ignore */ }
    return readSharedSecretFromHost();
}

async function persistSecretToSiyuanSlot(val: string): Promise<{ ok: boolean; reason?: string }> {
    const trimmed = val.trim();
    inMemorySharedApiKey = trimmed;
    const w = getW() ? (getW() as any) : null;
    const hostSession = await getNoticeSecretHostSession();
    if (hostSession) {
        try {
            const res = await hostSession.saveSlots(
                { [SHARED_SECRET_SLOT]: trimmed },
                { source: "lv-notice-kit", reason: "persist-shared-secret", timeoutMs: 10000 }
            );
            if (res?.ok) return { ok: true };
            return { ok: false, ...(res?.reason ? { reason: res.reason } : {}) };
        } catch (err: any) {
            return { ok: false, reason: err?.message || "secret_host_failed" };
        }
    }
    if (w && isFn(w.saveTier2SecretToHost)) {
        return w.saveTier2SecretToHost(trimmed);
    }
    if (typeof fetch !== "function" || w?.siyuan?.isReadOnly === true || w?.isReadOnly === true || w?.isAdmin === false) {
        return Promise.resolve({ ok: false, reason: "readonly_or_no_fetch" });
    }
    const task = sharedSecretQueue.catch(() => {}).then(async () => {
        const aiChunk = await loadLvKitChunk(CK_AI).catch((): any => null);
        if (aiChunk && isFn(aiChunk.persistSecretToSiyuanSlot)) {
            return await aiChunk.persistSecretToSiyuanSlot(trimmed);
        }
        return { ok: false, reason: "ai_hub_chunk_unavailable" };
    });
    sharedSecretQueue = task;
    return task;
}

function getAiHub(): LvAiGatewayHub {
    if (!getW()) {
        return {
            version: PROTOCOL_VERSION,
            setConfig: (cfg) => { fallbackAiConfig = cfg; },
            getConfig: () => fallbackAiConfig,
            chat: async (opts) => executeChatRequest(fallbackAiConfig, opts),
        };
    }

    if (getW().__LV_AI_GATEWAY__ && getW().__LV_AI_GATEWAY__.version >= PROTOCOL_VERSION) {
        return getW().__LV_AI_GATEWAY__;
    }

    function readRouterUserCustomFallback(): LvAiConfig | null {
        try {
            if (typeof localStorage === "undefined") return null;
            const routerRaw = localStorage.getItem("lv_ai_router_config_v1");
            if (!routerRaw) return null;
            const parsed = JSON.parse(routerRaw);
            const uc = parsed?.userCustom;
            if (!uc || !isObj(uc)) return null;
            const ep = isStr(uc.baseUrl) ? uc.baseUrl.trim() : "";
            const mdl = isStr(uc.model) ? uc.model.trim() : "";
            const hasSec = hasPersistedSharedSecretInHost() || uc.hasSecret === true;
            if (!ep && !mdl && !hasSec) return null;
            return {
                endpoint: ep,
                model: mdl,
                hasSecret: hasSec,
                secretSlot: SHARED_SECRET_SLOT,
            };
        } catch {
            return null;
        }
    }

    async function executeChatRequest(cfg: LvAiConfig | null, opts: LvAiRequestOptions): Promise<LvAiResponse> {
        const routerFallback = (!cfg?.endpoint || !cfg?.model) ? readRouterUserCustomFallback() : null;
        const rawEndpoint = opts.endpoint || cfg?.endpoint || routerFallback?.endpoint || "https://api.deepseek.com/v1";
        // P2-4：显式/共享 apiKey 一律必须通过 source 共享白名单（无/空/未知/禁用 source 拒绝）。
        assertLvAiChannelAllowed({
            source: opts.source, channel: "user_custom", endpoint: rawEndpoint,
            usesSharedKey: true,
            expectedOrigin: (opts as LvAiRequestOptions & { expectedOrigin?: string }).expectedOrigin,
        });
        if (opts.signal?.aborted) {
            throw new DOMException("The operation was aborted", "AbortError");
        }
        const apiKey = (opts.apiKey?.trim() || cfg?.apiKey?.trim() || resolveSharedSecretFromHost(opts.source) || "").trim();
        if (!apiKey) throw new Error("[LvAiGateway] 未配置共享 API Key（请在任意小驴插件设置中配置）");
        const endpoint = rawEndpoint.replace(/\/+$/, "");
        const targetUrl = endpoint.endsWith("/chat/completions") ? endpoint : `${endpoint}/chat/completions`;
        const model = opts.model || cfg?.model || routerFallback?.model || "deepseek-chat";
        const aiChunk = await loadLvKitChunk(CK_AI);
        const runFn = isFn(aiChunk.queueAiChatRequest) ? aiChunk.queueAiChatRequest : aiChunk.executeAiChatRequest;
        return await runFn({
            targetUrl, apiKey, model, messages: opts.messages,
            temperature: opts.temperature ?? cfg?.temperature ?? 0.7,
            maxTokens: cfg?.maxTokens, maxRetries: opts.maxRetries,
            priority: opts.priority ?? "high", signal: opts.signal,
        });
    }

    const aiHub: LvAiGatewayHub = {
        version: PROTOCOL_VERSION,
        setConfig(cfg: LvAiConfig) {
            try {
                const rawKey = isStr(cfg?.apiKey) ? cfg.apiKey.trim() : "";
                let existingLegacyKey = "";
                if (!rawKey && typeof localStorage !== "undefined") {
                    try {
                        const prevRaw = localStorage.getItem(AI_STORAGE_KEY);
                        if (prevRaw) {
                            const prevParsed = JSON.parse(prevRaw);
                            if (prevParsed && isObj(prevParsed) && isStr(prevParsed.apiKey)) {
                                existingLegacyKey = prevParsed.apiKey.trim();
                            }
                        }
                    } catch { /* ignore */ }
                }
                if (rawKey) {
                    inMemorySharedApiKey = rawKey;
                    const p = persistSecretToSiyuanSlot(rawKey).then((res) => {
                        if (res.ok) scrubLegacyAiKeyInStorage();
                        else {
                            try { console.warn("[LvNoticeKit] 共享 API Key 未写入宿主安全库，仅本次会话内存有效，请重启/授权后重新保存"); } catch { /* ignore */ }
                        }
                        return res;
                    });
                    pendingLegacySharedMigration = { key: rawKey, promise: p };
                    void p.finally(() => {
                        if (pendingLegacySharedMigration?.promise === p) {
                            pendingLegacySharedMigration = null;
                        }
                    });
                }
                const { apiKey: _stripped, ...rest } = cfg || ({} as LvAiConfig);
                const persistedInHost = hasPersistedSharedSecretInHost();
                const sanitized: LvAiConfig = {
                    ...rest,
                    // KIT-07/08 阶段1：明文 apiKey 永不写入 localStorage；仅保留宿主 metadata。
                    hasSecret: persistedInHost,
                    secretSlot: SHARED_SECRET_SLOT,
                };
                if (typeof localStorage !== "undefined") {
                    localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(sanitized));
                }
                if (!rawKey && existingLegacyKey) {
                    inMemorySharedApiKey = existingLegacyKey;
                    scheduleLegacySharedSecretMigration(existingLegacyKey);
                }
                bumpLvAiConfigEpoch("shared_ai_config_updated", { model: sanitized.model, endpoint: sanitized.endpoint });
            } catch { /* storage fallback */ }
        },
        getConfig(): LvAiConfig | null {
            try {
                if (typeof localStorage !== "undefined") {
                    const raw = localStorage.getItem(AI_STORAGE_KEY);
                    if (raw) {
                        const parsed = JSON.parse(raw);
                        if (parsed && isObj(parsed)) {
                            const legacyKey = isStr(parsed.apiKey) ? parsed.apiKey.trim() : "";
                            if (legacyKey) {
                                inMemorySharedApiKey = legacyKey;
                                const { apiKey: _omitPlaintext, ...rest } = parsed;
                                const sanitized = {
                                    ...rest,
                                    hasSecret: hasPersistedSharedSecretInHost(),
                                    secretSlot: SHARED_SECRET_SLOT,
                                };
                                // KIT-07/08 阶段1：旧明文立即从 localStorage 剥离并写回脱敏 metadata；迁移失败也不再写回明文。
                                try { localStorage.setItem(AI_STORAGE_KEY, JSON.stringify(sanitized)); } catch { /* ignore */ }
                                scheduleLegacySharedSecretMigration(legacyKey);
                                return sanitized as LvAiConfig;
                            }
                            if (!parsed.endpoint || !parsed.model) {
                                const fb = readRouterUserCustomFallback();
                                if (fb) {
                                    return {
                                        ...parsed,
                                        endpoint: parsed.endpoint || fb.endpoint,
                                        model: parsed.model || fb.model,
                                    } as LvAiConfig;
                                }
                            }
                            return parsed as LvAiConfig;
                        }
                    }
                }
            } catch { /* fallback */ }
            return readRouterUserCustomFallback();
        },
        chat(opts: LvAiRequestOptions): Promise<LvAiResponse> {
            return executeChatRequest(this.getConfig(), opts);
        }
    };

    getW().__LV_AI_GATEWAY__ = aiHub;
    return aiHub;
}

export const lvAi = {
    setConfig(config: LvAiConfig): void {
        getAiHub().setConfig(config);
    },
    getConfig(): LvAiConfig | null {
        return getAiHub().getConfig();
    },
    chat(options: LvAiRequestOptions): Promise<LvAiResponse> {
        return getAiHub().chat(options);
    },
    waitForLegacyMigration(): Promise<void> {
        return waitForLegacySharedSecretMigration();
    }
};

/* ========================================================================= */
/* 11. 今日全生态活动主干流 (Lv Unified Daily Activity Stream)                */
/* ========================================================================= */

let fallbackActivityHub: LvActivityStreamHub | null = null;

function getActivityHub(): LvActivityStreamHub {
    const hasWin = getW();
    if (hasWin && getW().__LV_ACTIVITY_STREAM__ && getW().__LV_ACTIVITY_STREAM__.version >= PROTOCOL_VERSION) {
        return getW().__LV_ACTIVITY_STREAM__;
    }
    if (!hasWin && fallbackActivityHub) return fallbackActivityHub;

    const todayActivities: LvActivityRecord[] = [];
    const listeners = new Set<(item: LvActivityRecord) => void>();
    let lastDateKey = getTodayKey();

    // 按日持久化：活动流原本只在内存，重启即清零（罗盘「活动 0 项」、22:30 睡前回顾卡不触发）。
    // 只保留「当天」一份，跨天即丢弃，避免把历史活动混进今日汇编。
    const ACTIVITY_STORE_KEY = "lv_activity_stream_v1";
    const activityLs = (() => { try { return getSafeLocalStorage(); } catch { return null; } })();
    const persistActivities = () => {
        try { activityLs?.setItem(ACTIVITY_STORE_KEY, JSON.stringify({ date: lastDateKey, items: todayActivities })); } catch { /* ignore quota/private mode */ }
    };
    const clearPersistedActivities = () => { try { activityLs?.removeItem(ACTIVITY_STORE_KEY); } catch { /* ignore */ } };
    try {
        const raw = activityLs?.getItem(ACTIVITY_STORE_KEY);
        const parsed: any = raw ? JSON.parse(raw) : null;
        if (parsed && parsed.date === lastDateKey && isArr(parsed.items)) {
            for (const it of parsed.items.slice(-1000)) {
                if (!it || !isStr(it.id) || !isNum(it.timestamp)) continue;
                todayActivities.push({ ...it, source: String(it.source || ""), title: String(it.title || ""), timeStr: String(it.timeStr || "") } as LvActivityRecord);
            }
        } else if (raw) {
            clearPersistedActivities();
        }
    } catch { /* corrupt store: start fresh */ }

    const checkAndResetDay = () => {
        const today = getTodayKey();
        if (today !== lastDateKey) {
            lastDateKey = today;
            todayActivities.length = 0;
            clearPersistedActivities();
        }
    };

    if (hasWin) {
        try {
            try { readSharedSlotValue<(() => void) | null>(SLOT_ACTIVITY_TICKER_OFF, "__LV_ACTIVITY_TICKER_OFF__")?.(); } catch { /* ignore */ }
            writeSharedSlotMirror<(() => void) | null>(SLOT_ACTIVITY_TICKER_OFF, "__LV_ACTIVITY_TICKER_OFF__", lvTicker.onDateCross("lv-activity", (newDay) => {
                lastDateKey = newDay;
                todayActivities.length = 0;
                clearPersistedActivities();
            }));
        } catch { /* ignore */ }
    }

    const activityHub: LvActivityStreamHub = {
        version: PROTOCOL_VERSION,
        record(item: Omit<LvActivityRecord, "id" | "timestamp" | "timeStr">) {
            const now = new Date();
            checkAndResetDay();
            const record: LvActivityRecord = {
                ...item,
                id: `act_${Date.now()}_${rid(5)}`,
                timestamp: now.getTime(),
                timeStr: `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`,
            };
            todayActivities.push(record);
            if (todayActivities.length > 1000) todayActivities.shift();
            persistActivities();
            listeners.forEach(cb => {
                try { cb(record); } catch (e) { console.error("[LvActivity]", e); }
            });
        },
        getTodayRecords: () => { checkAndResetDay(); return [...todayActivities]; },
        onActivity: (cb: (item: LvActivityRecord) => void): (() => void) => { listeners.add(cb); return () => listeners.delete(cb); },
        formatAsMarkdown: () => { checkAndResetDay(); return formatActivityMarkdown(todayActivities); },
        getDailyStats: () => {
            checkAndResetDay();
            const stats: Record<string, number> = { total: todayActivities.length };
            todayActivities.forEach(r => {
                stats[r.category] = (stats[r.category] || 0) + 1;
                stats[r.source] = (stats[r.source] || 0) + 1;
            });
            return stats;
        }
    };

    if (hasWin) getW().__LV_ACTIVITY_STREAM__ = activityHub;
    else fallbackActivityHub = activityHub;
    return activityHub;
}

function formatActivityMarkdown(records: LvActivityRecord[]): string {
    if (!records || records.length === 0) {
        return "*今日暂无小驴生态活动记录*";
    }

    const categoryIcons: Record<string, string> = {
        habit: "✅",
        clip: "🔖",
        exam: "📝",
        card: "🎴",
        task: "📌",
        contact: "👥",
        note: "💡",
    };

    const lines: string[] = ["### 🐴 小驴全家桶 · 今日活动汇编", ""];
    records.forEach(r => {
        const icon = categoryIcons[r.category] || "🔹";
        // 思源块引用语法为 ((blockId "锚文本"))，不能写成 Markdown 链接包裹（会被内核原样显示为乱码文本）
        const linkBlockId = String(r.linkBlockId ?? "").replace(/[^0-9A-Za-z-]/g, "");
        const linkAnchor = String(r.title ?? "").replace(/["\r\n]+/g, " ").trim().slice(0, 40) || "查看原文";
        const link = linkBlockId ? ` ((${linkBlockId} "${linkAnchor}"))` : "";

        const safeTitle = String(r.title ?? "").replace(/[\r\n]+/g, " ").trim();
        const safeDetail = String(r.detail ?? "").replace(/[\r\n]+/g, " ").trim();
        lines.push(`- **${r.timeStr}** [${r.source}] ${icon} ${safeTitle}${safeDetail ? ` — *${safeDetail}*` : ""}${link}`);
    });

    return lines.join("\n");
}

export const lvActivity = {
    record: (item: Omit<LvActivityRecord, "id" | "timestamp" | "timeStr">) => { if (getLvEcosystemToggles().activityLog) getActivityHub().record(item); },
    getTodayRecords: (): LvActivityRecord[] => getActivityHub().getTodayRecords(),
    onActivity: (cb: (item: LvActivityRecord) => void): (() => void) => getActivityHub().onActivity(cb),
    formatAsMarkdown: (): string => getActivityHub().formatAsMarkdown(),
    getDailyStats: (): Record<string, number> => getActivityHub().getDailyStats(),
};

/* ========================================================================= */
/* 12. 全家桶一键联合灾备包 (Lv Ecosystem Full Backup Orchestrator)           */
/* ========================================================================= */

interface BackupProvider {
    plugin: string;
    backup: () => Promise<Record<string, unknown>>;
    restore: (data: Record<string, unknown>) => Promise<boolean>;
}

const backupRegistry = new Map<string, BackupProvider>();
let localBackupHub: LvBackupHub | null = null;

function getSharedRegistry<T>(key: string, local: Map<string, T>): Map<string, T> {
    if (!getW()) return local;
    const host = getW() as unknown as Record<string, unknown>;
    const existing = host[key] as Map<string, T> | undefined;
    if (existing && isFn(existing.get) && isFn(existing.set)) return existing;
    host[key] = local;
    return local;
}

function registerOwned<T>(registry: Map<string, T>, key: string, value: T): () => void {
    registry.set(key, value);
    return () => { if (registry.get(key) === value) registry.delete(key); };
}

const BACKUP_TOKEN_TTL_MS = 30_000;
const BACKUP_SOURCE_RE = /^lv-compass:(?:export|restore)$/;
const backupGestureTokens = new Map<string, { source: string; expiresAt: number }>();

function createBackupToken(): string {
    const random = typeof crypto !== "undefined" && isFn(crypto.randomUUID)
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    return `lvb-${random}`;
}

function issueLvBackupGestureToken(source: string, event?: Event): LvBackupAuthorization {
    if (!(event instanceof Event) || !event.isTrusted || !BACKUP_SOURCE_RE.test(source)) throw new Error("[LvBackup] 需要真实罗盘确认");
    const token = createBackupToken();
    backupGestureTokens.set(token, { source, expiresAt: Date.now() + BACKUP_TOKEN_TTL_MS });
    return { token };
}

function authorizeBackup(auth: LvBackupAuthorization | undefined, operation: "export" | "restore"): void {
    const token = String(auth?.token || "").trim();
    const record = token ? backupGestureTokens.get(token) : undefined;
    const expected = `lv-compass:${operation}`;
    if (!record || record.expiresAt < Date.now() || record.source !== expected) {
        backupGestureTokens.delete(token);
        pushDiagError({ source: "lv-backup", message: "拒绝未授权灾备操作" });
        throw new Error("[LvBackup] 需要来自罗盘用户手势的短期授权");
    }
    backupGestureTokens.delete(token);
}

function getBackupHub(): LvBackupHub {
    if (localBackupHub) return localBackupHub;
    const registry = getSharedRegistry("__LV_BACKUP_PROVIDERS__", backupRegistry);

    const hub: LvBackupHub = {
        version: PROTOCOL_VERSION,
        register(plugin: string, backup: () => Promise<Record<string, unknown>>, restore: (data: Record<string, unknown>) => Promise<boolean>): () => void {
            return registerOwned(registry, plugin, { plugin, backup, restore });
        },
        getRegisteredPlugins: () => Array.from(registry.keys()),

        async exportFull(options?: { timeoutMs?: number; authorization?: LvBackupAuthorization }): Promise<LvEcosystemFullBackup> {
            authorizeBackup(options?.authorization, "export");
            return await (await loadLvKitChunk(CK_CMP)).exportBackupFull(registry, options);
        },
        async restoreFull(
            bundle: LvEcosystemFullBackup,
            options?: { authorization?: LvBackupAuthorization; allowLegacy?: boolean; timeoutMs?: number },
        ): Promise<LvBackupRestoreResult> {
            authorizeBackup(options?.authorization, "restore");
            return await (await loadLvKitChunk(CK_CMP)).restoreBackupFull(registry, bundle, options);
        },
        async openExportDialog(): Promise<void> {
            const compass = await loadLvKitChunk<any>(CK_CMP);
            compass.openEcosystemBackupExportDialog(
                (event: Event) => issueLvBackupGestureToken("lv-compass:export", event),
                (authorization: LvBackupAuthorization) => hub.exportFull({ authorization })
            );
        },
        async openRestoreDialog(file?: File): Promise<void> {
            const compass = await loadLvKitChunk<any>(CK_CMP);
            compass.openEcosystemRestoreDialog(
                (event: Event) => issueLvBackupGestureToken("lv-compass:restore", event),
                (bundle: LvEcosystemFullBackup, authorization: LvBackupAuthorization) => hub.restoreFull(bundle, { authorization }),
                file
            );
        }
    };

    localBackupHub = hub;
    // 备份 hub 仅写 canonical shared slot runtime.backup.hub；旧全局写入已停写并退役（W5-B3 P2/P3-0）。
    try { writeSharedSlot(getW(), SLOT_BK, hub, { ownerId: "lv-notice-kit", version: 1 }); } catch { /* ignore */ }
    return hub;
}

export const lvBackup = {
    register: (p: string, b: () => Promise<Record<string, unknown>>, r: (d: Record<string, unknown>) => Promise<boolean>): () => void => getBackupHub().register(p, b, r),
    exportFull: (o?: { timeoutMs?: number; authorization?: LvBackupAuthorization }): Promise<LvEcosystemFullBackup> => getBackupHub().exportFull(o),
    restoreFull: (
        b: LvEcosystemFullBackup,
        o?: { authorization?: LvBackupAuthorization; allowLegacy?: boolean; timeoutMs?: number },
    ): Promise<LvBackupRestoreResult> => getBackupHub().restoreFull(b, o),
    openExportDialog: (): Promise<void> => getBackupHub().openExportDialog(),
    openRestoreDialog: (f?: File): Promise<void> => getBackupHub().openRestoreDialog(f),
};

/* ========================================================================= */
/* ========================================================================= */
/* 12b. 诊断环形缓冲与一键诊断报告（用户 bug 分诊数据源，Protocol v1.8.6）      */
/* ========================================================================= */

export type LvDiagOriginLayer = "xiaolv" | "siyuan" | "third-party";

export interface LvDiagErrorEntry {
    ts: number;
    source: string;
    message: string;
    stack?: string;
    count: number;
    originLayer?: LvDiagOriginLayer;
    isSyncTransient?: boolean;
}

const DIAG_ERROR_RING_KEY = "lv_diag_error_ring_v1";
const DIAG_ERROR_RING_MAX = 50;
const DIAG_ERROR_MSG_MAX = 300;
const DIAG_ERROR_STACK_MAX = 600;

export const LV_FEEDBACK_QQ_GROUP = "871707735";
export const LV_FEEDBACK_EMAIL = "68298100@qq.com";

export const LV_SPONSOR_CARD_IMAGE = "";
export function openSponsorModal(): void { runWithCompassChunk((c) => c.openSponsorModal()); }

export function openJoinQqGroup(): void { runWithCompassChunk((c) => c.openJoinQqGroup()); }

const DIAG_BIZ_CAT_RE = /^(?:priority-?reminders?|reminders?|daily-review|followups?|overdue|bedline|birthday|cadence)$/i;
const DIAG_BIZ_MSG_RE = /逾期\s*\d+\s*件待处理|请打开管家面板查看|重点事项逾期警报|重要证照与保单药品到期提醒/;
function shouldRecordNoticeDiagError(p: LvNoticePacket): boolean {
    if (p.level !== "error") return false;
    if (p.diagnosticKind === "business-reminder") return false;
    if (p.diagnosticKind === "error") return true;
    if (p.allowMute === true || Boolean(p.snooze?.options?.length)) return false;
    const c = (p.category || "").trim();
    return !(c && DIAG_BIZ_CAT_RE.test(c)) && !DIAG_BIZ_MSG_RE.test(`${p.title || ""} ${p.message || ""}`);
}

function loadDiagRing(): LvDiagErrorEntry[] {
    if (typeof localStorage === "undefined") return [];
    try {
        const raw = localStorage.getItem(DIAG_ERROR_RING_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return isArr(arr) ? arr.filter((e) => e && isStr(e.message) && !DIAG_BIZ_MSG_RE.test(e.message)).slice(-DIAG_ERROR_RING_MAX) : [];
    } catch {
        return [];
    }
}

function saveDiagRing(entries: LvDiagErrorEntry[]): void {
    if (typeof localStorage === "undefined") return;
    try {
        localStorage.setItem(DIAG_ERROR_RING_KEY, JSON.stringify(entries.slice(-DIAG_ERROR_RING_MAX)));
    } catch { /* 容量满或隐私模式：诊断永不影响主流程 */ }
}

function summarizeDiagStack(stack?: string): string | undefined {
    if (!stack) return undefined;
    try {
        const lines = String(stack).split("\n").slice(0, 3).join("\n");
        return lines.length > DIAG_ERROR_STACK_MAX ? `${lines.slice(0, DIAG_ERROR_STACK_MAX)}…` : lines;
    } catch {
        return undefined;
    }
}

const LV_OWN_IDS = "siyuan-(?:checkin|home|contacts|glean|lv-cards|exam|speed-switch)|xiaolv-common";
const TP_RE1 = new RegExp(`plugin:(?!${LV_OWN_IDS})[a-z0-9_-]+`, "i");
const TP_RE2 = new RegExp(`/plugins/(?!(?:${LV_OWN_IDS})\\b)[a-z0-9_-]+`, "i");
const SY_OWN_RE = new RegExp(`小驴|lv-kit|lv-notice-kit|${LV_OWN_IDS}`, "i");
function classifyDiagOriginLayer(source: string, message: string, stack?: string): LvDiagOriginLayer {
    const combined = `${source || ""} ${message || ""} ${stack || ""}`;
    if (TP_RE1.test(combined) || TP_RE2.test(combined) || /sy-plugin-enhance|task-horizon/i.test(combined)) return "third-party";
    if (/^(?:思源原生|思源官方)$/i.test(String(source || "").trim()) || (/思源异常|思源内核|block not found|正在应用同步改动/i.test(combined) && !SY_OWN_RE.test(combined))) return "siyuan";
    return "xiaolv";
}

export function pushDiagError(entry: { source: string; message: string; stack?: string }): void {
    try {
        const msg = String(entry.message || "").trim().slice(0, DIAG_ERROR_MSG_MAX);
        if (!msg) return;
        const src = String(entry.source || "unknown").slice(0, 60);
        const stack = summarizeDiagStack(entry.stack);
        const originLayer = classifyDiagOriginLayer(src, msg, entry.stack);
        const isSyncTransient = /正在应用同步改动|处理或取消恢复结束后可继续编辑/i.test(msg);
        const ring = loadDiagRing();
        const last = ring[ring.length - 1];
        if (last && last.source === src && last.message === msg) {
            last.count += 1;
            last.ts = Date.now();
            last.originLayer = originLayer;
            if (isSyncTransient) last.isSyncTransient = true;
        } else {
            ring.push({
                ts: Date.now(),
                source: src,
                message: msg,
                stack,
                count: 1,
                originLayer,
                ...(isSyncTransient ? { isSyncTransient: true } : {}),
            });
        }
        // 当环形缓冲区超出上限时，优先淘汰第三方插件噪声与同步瞬态提示，保护小驴生态自身错误不被挤出
        while (ring.length > DIAG_ERROR_RING_MAX) {
            const evictIdx = ring.findIndex((e) => (e.originLayer || classifyDiagOriginLayer(e.source, e.message, e.stack)) === "third-party");
            if (evictIdx >= 0) {
                ring.splice(evictIdx, 1);
                continue;
            }
            const syncIdx = ring.findIndex((e) => e.isSyncTransient || (e.originLayer || classifyDiagOriginLayer(e.source, e.message, e.stack)) === "siyuan");
            if (syncIdx >= 0) {
                ring.splice(syncIdx, 1);
                continue;
            }
            ring.shift();
        }
        saveDiagRing(ring);
    } catch { /* 诊断路径永不抛错，避免二次错误风暴 */ }
}

export function getRecentDiagErrors(): LvDiagErrorEntry[] {
    ensureNoticeCompatRuntime();
    return loadDiagRing();
}

export function clearRecentDiagErrors(): void {
    if (typeof localStorage === "undefined") return;
    try {
        localStorage.removeItem(DIAG_ERROR_RING_KEY);
    } catch { /* ignore */ }
}

/* 13. 全生态健康自省与指示器 (Lv Ecosystem Diagnostics)                       */
/* ========================================================================= */

export const lvEcosystem = {
    getDiagnostics(): LvEcosystemDiagnostics {
        const noticeHub = getW() ? getW().__LV_NOTICE_HUB__ : undefined;
        const aiHub = getW() ? getW().__LV_AI_GATEWAY__ : undefined;
        const aiCfg = aiHub?.getConfig();
        const activities = getW() ? getW().__LV_ACTIVITY_STREAM__?.getTodayRecords() ?? [] : [];
        const registered = getBackupHub().getRegisteredPlugins?.() ?? [];
        return { version: PROTOCOL_VERSION, coordinatorHost: noticeHub?.hostPlugin ?? "none", registeredPlugins: registered, todayActivitiesCount: activities.length, hasSharedAiConfig: Boolean(aiCfg?.apiKey || aiCfg?.hasSecret || (getW() && (getW() as any).hasTier2SecretConfigured?.())), sharedAiModel: aiCfg?.model, recentErrorCount: getRecentDiagErrors().length };
    },
    getRecentErrors(): LvDiagErrorEntry[] { return getRecentDiagErrors(); },
    clearRecentErrors(): void { clearRecentDiagErrors(); },
    async buildDiagnosticReport(): Promise<string> { return await (await loadLvKitChunk(CK_CMP)).buildDiagnosticReport(); },
    getStatusBadgeText(): string { const d = this.getDiagnostics(); const c = d.registeredPlugins.length; return `🐴 小驴全家桶 · ${c > 0 ? `${c} 插件已联结` : "单机模式"} · 今日活动 ${d.todayActivitiesCount} 项`; },
    CANONICAL_HUB_NOTEBOOK_NAME: "🐴 小驴生态",
    isHubNotebook(name?: string): boolean { return Boolean(name && /^(🐴\s*)?小驴(生态|空间|笔记本)/.test(name.trim())); },
};
export const CANONICAL_HUB_NOTEBOOK_NAME = "🐴 小驴生态";
const SUBDIR_ALIAS_PACK = "siyuan-checkin:/02-小驴打卡,/小驴打卡,/打卡|siyuan-home:/01-小驴管家,/小驴管家,/管家|siyuan-contacts:/小驴人脉,/人脉,/城市,/出差行程|siyuan-glean:/小驴拾遗,/拾遗,/读库数据库,/摘录导出|siyuan-lv-cards:/07-小驴闪卡,/小驴闪卡,/闪卡,/Obsidian SR,/Anki,/小驴闪卡/分享导入|siyuan-exam:/小驴考试,/考试,/题库中心|xiaolv-common:/小驴常用,/常用|siyuan-speed-switch:/小驴雷切,/雷切";
export function getStandardSubdir(idOrAlias: string): string {
    return (STANDARD_SUBDIR_MAP as Record<string, string>)[normalizeLvPluginId(idOrAlias)] || "";
}
export function resolveStandardSubdirCandidates(idOrAlias: string, subPath?: string): string[] {
    const id = normalizeLvPluginId(idOrAlias), base = (STANDARD_SUBDIR_MAP as Record<string, string>)[id];
    const clean = String(subPath || "").trim().replace(/\\+/g, "/").replace(/\/+/g, "/").replace(/^\/+|\/+$/g, "");
    if (!base) return clean ? [`/${clean}`] : [];
    const extra = (SUBDIR_ALIAS_PACK.split("|").find((x) => x.startsWith(`${id}:`))?.slice(id.length + 1).split(",")) || [];
    return Array.from(new Set([base, ...extra])).map((p) => (clean ? `${p}/${clean}` : p));
}
export function isXiaoLvHubNotebook(name?: string): boolean {
    return lvEcosystem.isHubNotebook(name);
}

/* ========================================================================= */
/* 13.5. 全生态对账、去重与同步冲突治理中枢 (Lv Deduplicator Engine)         */
/* ========================================================================= */

export interface LvConflictDocItem {
    id: string;
    box: string;
    hpath: string;
    title: string;
    updated: string;
    length?: number;
    childCount?: number;
    baseDocId?: string;
    baseDocTitle?: string;
    baseDocHPath?: string;
    baseDocLength?: number;
    baseDocUpdated?: string;
}

export interface LvDuplicateDocEntry {
    id: string;
    box: string;
    hpath: string;
    updated: string;
    length: number;
    childCount?: number;
}

export interface LvDuplicateDocGroup {
    title: string;
    count: number;
    docs: LvDuplicateDocEntry[];
    recommendedKeepId: string;
    isBenign?: boolean;
    isContentDivergent?: boolean;
    divergenceReason?: string;
    isIgnored?: boolean;
    hasEmptyShell?: boolean;
    isSuspectedFork?: boolean;
}

export const RECONCILIATION_WHITELIST_KEY = "lv_reconciliation_whitelist_v1";

export function getReconciliationWhitelist(): Set<string> {
    try {
        const ls = getSafeLocalStorage();
        const raw = ls?.getItem(RECONCILIATION_WHITELIST_KEY);
        if (raw) {
            const arr = JSON.parse(raw);
            if (isArr(arr)) return new Set(arr.map((s) => String(s).trim()).filter(Boolean));
        }
    } catch { /* ignore */ }
    return new Set();
}

export function saveReconciliationWhitelist(set: Set<string>): void {
    try {
        const ls = getSafeLocalStorage();
        ls?.setItem(RECONCILIATION_WHITELIST_KEY, JSON.stringify(Array.from(set)));
    } catch { /* ignore */ }
}

export function addReconciliationWhitelist(title: string): void {
    const trimmed = title.trim();
    if (!trimmed) return;
    const set = getReconciliationWhitelist();
    set.add(trimmed);
    saveReconciliationWhitelist(set);
}

export function removeReconciliationWhitelist(title: string): void {
    const trimmed = title.trim();
    const set = getReconciliationWhitelist();
    set.delete(trimmed);
    saveReconciliationWhitelist(set);
}

export function isReconciliationWhitelisted(title: string): boolean {
    return getReconciliationWhitelist().has(title.trim());
}

export interface LvOrphanDailyNoteEntry {
    id: string;
    box: string;
    boxName: string;
    hpath: string;
    date: string; // YYYY-MM-DD
    length: number;
    updated: string;
    mainDocId?: string;
    mainDocBox?: string;
    mainDocLength?: number;
    snippet: string;
    isEmpty: boolean;
    pendingBlocksCount?: number;
}

export interface LvDocDuplicateBlockGroup {
    content: string;
    type?: string;
    count: number;
    blockIds: string[];
}

export interface LvDuplicateClipDoc {
    id: string;
    title: string;
    box: string;
    hpath: string;
    updated: string;
}

export interface LvDuplicateClipGroup {
    url: string;
    count: number;
    docIds: string[];
    docs?: LvDuplicateClipDoc[];
}

export function formatSyTimestamp(ts?: string): string {
    if (!ts || ts.length < 8) return "";
    const d = `${ts.slice(0, 4)}-${ts.slice(4, 6)}-${ts.slice(6, 8)}`;
    return ts.length >= 14 ? `${d} ${ts.slice(8, 10)}:${ts.slice(10, 12)}` : d;
}

const BLOCK_TYPE_MAP = new Map("p|📝 段落,h|📑 标题,i|☑️ 列表项,c|💻 代码块,b|💬 引述块".split(",").map((x) => x.split("|") as [string, string]));
export function formatBlockType(type?: string): string { return BLOCK_TYPE_MAP.get(type || "") || "🧱 内容块"; }

export function isBenignHomonymTitle(title: string): boolean {
    const t = title.trim();
    return !t || /^(?:(?:1[0-2]|0?[1-9])月?|\d{4}年?|Q[1-4]|第[一二三四五六七八九十0-9]+[章节部分篇卷讲课]|未命名(?:文档)?|Untitled|新建(?:文档|笔记)|首页|目录|概述|导言|学习闪卡|题库|知识点|笔记|临时)$/i.test(t);
}

/* ========================================================================= */
/* 10b. 双栏内容级 Diff 与 LCS 差异比对引擎                                   */
/* ========================================================================= */

export interface LvDocDiffResult { docA: any; docB: any; similarityPercent: number; diffLines: any[]; onlyA: string[]; onlyB: string[]; identicalCount: number; }
export function computeStringSimilarity(s1: string, s2: string): number { return getInitializedChunkSync(CK_REC)?.computeStringSimilarity(s1, s2) ?? (s1 === s2 ? 1 : 0); }
export function computeInlineTokenDiff(a: string, b: string) { return getInitializedChunkSync(CK_REC)?.computeInlineTokenDiff(a, b) ?? { htmlA: escapeHtml(a), htmlB: escapeHtml(b) }; }
export function computeBlockLevelLcsDiff(a: any[], b: any[]) { return getInitializedChunkSync(CK_REC)?.computeBlockLevelLcsDiff(a, b) ?? { rows: [], onlyA: [], onlyB: [], identicalCount: 0, similarityPercent: 0 }; }
export const lvDeduplicator: any = new Proxy({}, {
    get(_t, prop: string) {
        if (prop === "generateAuditReportMarkdown") return (p: any) => getInitializedChunkSync(CK_REC)?.lvDeduplicator?.generateAuditReportMarkdown?.(p) ?? "";
        return async (...args: any[]) => await (await loadLvKitChunk(CK_REC)).lvDeduplicator[prop](...args);
    },
});
export interface LvAiJudgeDocInfo { id: string; title: string; box: string; boxName?: string; hpath: string; updated: string; length: number; snippet: string; }
export interface LvAiJudgeReport { channel: any; latencyMs?: number; fallbackTrace?: string; similarityPercent: number; category: any; categoryLabel: string; categoryBadgeColor: string; keyDifferences: string[]; recommendation: string; suggestedAction: any; suggestedRenameTitle?: string; rawMarkdown: string; }
export const lvAiJudge = {
    heuristicJudge(a: LvAiJudgeDocInfo, b: LvAiJudgeDocInfo): LvAiJudgeReport { return getInitializedChunkSync(CK_AI)?.lvAiJudge?.heuristicJudge(a, b) ?? { channel: "heuristic", similarityPercent: 50, category: "independent-topic", categoryLabel: "独立主题文档", categoryBadgeColor: "var(--b3-theme-success,#059669)", keyDifferences: [], recommendation: "", suggestedAction: "keep-both", rawMarkdown: "" }; },
    async judgeDocPair(a: LvAiJudgeDocInfo, b: LvAiJudgeDocInfo, opts?: { signal?: AbortSignal }) { return await (await loadLvKitChunk(CK_AI)).lvAiJudge.judgeDocPair(a, b, opts); },
    judgeConflictPair(c: LvConflictDocItem) { return getInitializedChunkSync(CK_AI)?.lvAiJudge?.judgeConflictPair(c) ?? { recommendation: "", suggestedAction: "manual-review", suggestedTitle: c.title, details: [] }; },
    judgeOrphanDailyNote(o: LvOrphanDailyNoteEntry) { return getInitializedChunkSync(CK_AI)?.lvAiJudge?.judgeOrphanDailyNote(o) ?? { recommendation: "", details: [], safeToMerge: true }; },
};

/* ========================================================================= */

const launchpadRegistry = new Map<string, LvLaunchpadItem>();
let memoryLaunchpadStates: Record<string, "pinned" | "docked" | "hidden"> = {};

function getSharedLaunchpadRegistry(): Map<string, LvLaunchpadItem> {
    if (getW()) {
        if (!getW().__LV_LAUNCHPAD_REGISTRY__ || !isFn(getW().__LV_LAUNCHPAD_REGISTRY__.get)) {
            getW().__LV_LAUNCHPAD_REGISTRY__ = launchpadRegistry;
        } else if (getW().__LV_LAUNCHPAD_REGISTRY__ !== launchpadRegistry) {
            for (const [k, v] of launchpadRegistry.entries()) {
                if (!getW().__LV_LAUNCHPAD_REGISTRY__.has(k)) {
                    getW().__LV_LAUNCHPAD_REGISTRY__.set(k, v);
                }
            }
        }
        return getW().__LV_LAUNCHPAD_REGISTRY__;
    }
    return launchpadRegistry;
}

function parseKitVersionParts(raw: unknown): number[] {
    return String(raw ?? "").trim().replace(/^v/i, "").split(/[.+-]/).map((seg) => {
        const n = parseInt(seg, 10);
        return Number.isFinite(n) ? n : 0;
    }).slice(0, 4);
}

function compareKitVersionDesc(a: unknown, b: unknown): number {
    const pa = parseKitVersionParts(a), pb = parseKitVersionParts(b);
    const len = Math.max(pa.length, pb.length, 1);
    for (let i = 0; i < len; i++) {
        const d = (pa[i] || 0) - (pb[i] || 0);
        if (d !== 0) return d;
    }
    return 0;
}

function getLaunchpadLeaderRank(item: LvLaunchpadItem | undefined): { abi: number; kit: string; plugin: string; base: string } {
    const abi = Number((item as any)?.abiVersion);
    return {
        abi: Number.isFinite(abi) && abi > 0 ? abi : 0,
        kit: String((item as any)?.kitVersion ?? "").trim(),
        plugin: String((item as any)?.pluginVersion ?? "").trim(),
        base: String((item as any)?.assetBase ?? "").trim(),
    };
}

/** 最高 ABI → 最高 kitVersion → 最高插件版本 → 注册顺序确定性选主（同分保持原注册顺序）。 */
function selectLaunchpadLeader(reg: Map<string, LvLaunchpadItem>): { id: string; item: LvLaunchpadItem; rank: { abi: number; kit: string; plugin: string; base: string } } | null {
    let best: { id: string; item: LvLaunchpadItem; rank: { abi: number; kit: string; plugin: string; base: string } } | null = null;
    for (const [id, item] of reg.entries()) {
        if (!item || !id) continue;
        const rank = getLaunchpadLeaderRank(item);
        if (!best) { best = { id, item, rank }; continue; }
        if (rank.abi !== best.rank.abi) {
            if (rank.abi > best.rank.abi) best = { id, item, rank };
            continue;
        }
        const kitCmp = compareKitVersionDesc(rank.kit, best.rank.kit);
        if (kitCmp !== 0) {
            if (kitCmp > 0) best = { id, item, rank };
            continue;
        }
        const pvCmp = compareKitVersionDesc(rank.plugin, best.rank.plugin);
        if (pvCmp > 0) best = { id, item, rank };
    }
    return best;
}

function sortLaunchpadLeaderCandidates(reg: Map<string, LvLaunchpadItem>): string[] {
    return Array.from(reg.entries()).map(([id, item], idx) => ({ id, rank: getLaunchpadLeaderRank(item), idx }))
        .sort((a, b) => (b.rank.abi - a.rank.abi)
            || compareKitVersionDesc(b.rank.kit, a.rank.kit)
            || compareKitVersionDesc(b.rank.plugin, a.rank.plugin)
            || (a.idx - b.idx))
        .map((x) => x.id);
}

function getLaunchpadLeaderEpoch(w: any = getW()): number {
    return Math.max(Number(readLegacyOrSlot(w, SLOT_LE, LEGACY_LE)) || 0, 0);
}

function getLaunchpadLeaderId(w: any = getW()): string {
    return String((w ? readLegacyOrSlot<string>(w, SLOT_ASSET_OWNER, LEGACY_AO) : "") || "");
}

/**
 * T-W3-14 RuntimeLeaderProxy 契约（与 core/lv-runtime-leader.ts 同语义）：
 * 代理绑定选主 epoch，Leader 变化/热卸载后旧代理立即失效并返回 undefined，
 * 不再解引用旧 Leader 闭包；8→7 卸载时由下一位候选无损接棒。
 */
function createLaunchpadLeaderProxy(epoch: number = getLaunchpadLeaderEpoch()): any {
    const w = getW();
    const isValid = () => Boolean(w && epoch === getLaunchpadLeaderEpoch(w) && Boolean(getLaunchpadLeaderId(w)));
    const methodNames = new Set<string>();
    const currentItem = w ? getSharedLaunchpadRegistry().get(getLaunchpadLeaderId(w)) : undefined;
    if (currentItem) {
        for (const key of Object.keys(currentItem)) {
            if (typeof (currentItem as any)[key] === "function") methodNames.add(key);
        }
    }
    const makeTarget = (): any => {
        const target: any = {
            epoch,
            isCurrent: () => isValid(),
            get leaderId() { return isValid() ? getLaunchpadLeaderId(w) : ""; },
            invoke: (method: string, ...args: any[]) => {
                if (!isValid()) return undefined;
                const item = getSharedLaunchpadRegistry().get(getLaunchpadLeaderId(w));
                if (!item) return undefined;
                const fn = (item as any)[method];
                if (typeof fn !== "function") return undefined;
                try { return fn.apply(item, args); } catch { return undefined; }
            },
        };
        return target;
    };
    if (typeof Proxy !== "function" || !w) return makeTarget();
    const base = makeTarget();
    return new Proxy(base, {
        get(t, prop, receiver) {
            if (prop === "epoch" || prop === "isCurrent" || prop === "leaderId" || prop === "invoke") {
                return Reflect.get(t, prop, receiver);
            }
            const name = String(prop);
            if (!isValid()) return methodNames.has(name) ? (): void => undefined : undefined;
            const item = getSharedLaunchpadRegistry().get(getLaunchpadLeaderId(w));
            if (!item) return undefined;
            const value = (item as any)[prop];
            if (typeof value === "function") {
                methodNames.add(name);
                return (...args: any[]) => {
                    if (!isValid() || getSharedLaunchpadRegistry().get(getLaunchpadLeaderId(w)) !== item) return undefined;
                    try { return value.apply(item, args); } catch { return undefined; }
                };
            }
            return value;
        },
    });
}

function updateLaunchpadLeaderState(reg: Map<string, LvLaunchpadItem>): void {
    const w = getW() as any;
    if (!w) return;
    const leader = selectLaunchpadLeader(reg);
    const nextId = leader?.id || "";
    const prevId = String(readLegacyOrSlot<string>(w, SLOT_ASSET_OWNER, LEGACY_AO) || "");
    if (nextId === prevId) {
        if (prevId && peekSharedSlot(w, SLOT_ASSET_OWNER) === undefined) writeMirrorSlot(w, SLOT_ASSET_OWNER, prevId, LEGACY_AO, 1);
        return;
    }
    writeMirrorSlot(w, SLOT_ASSET_OWNER, nextId, LEGACY_AO, 1);
    const epoch = getLaunchpadLeaderEpoch(w) + 1;
    writeMirrorSlot(w, SLOT_LE, epoch, LEGACY_LE, epoch);
    // 断开缓存代理对旧 Leader 的闭包引用；旧 epoch 代理自此 isCurrent()=false。
    const leaderProxy = createLaunchpadLeaderProxy(epoch);
    writeMirrorSlot(w, SLOT_LP, leaderProxy, "__LV_LAUNCHPAD_LEADER_PROXY__", epoch);
    try {
        if (typeof CustomEvent === "function" && typeof w.dispatchEvent === "function") {
            w.dispatchEvent(new CustomEvent("lv:leader-change", { detail: { leaderId: nextId, previousLeaderId: prevId, epoch } }));
        }
    } catch { /* ignore */ }
}

let healingInProgress = false;
let lastHealTime = 0;
let lastHealPluginCount = -1;
function healMissingPluginsFromHost(reg: Map<string, LvLaunchpadItem>): void {
    if (healingInProgress || !getW()) return;
    const w = getW() as any;
    const plugins: any[] = w.siyuan?.ws?.app?.plugins || w.app?.plugins || [];
    if (!isArr(plugins) || plugins.length === 0) return;
    const now = Date.now();
    if (reg.size > 0 && lastHealPluginCount === plugins.length && now - lastHealTime < 2500) return;
    lastHealTime = now;
    lastHealPluginCount = plugins.length;
    healingInProgress = true;
    try {
        for (const p of plugins) {
            if (!p || !isStr(p.name)) continue;
            if (p.isUnloaded || p.unloaded || p.disposing) continue;
            if (reg.has(p.name)) continue;
            try {
                if (isFn(p.syncLaunchpadRegistry)) {
                    p.syncLaunchpadRegistry();
                } else if (isFn(p.registerLaunchpadEntry)) {
                    p.registerLaunchpadEntry();
                } else if (isFn(p.registerLaunchpad)) {
                    p.registerLaunchpad();
                } else if (p.launchpadItem && isObj(p.launchpadItem)) {
                    reg.set(p.launchpadItem.id || p.name, p.launchpadItem);
                }
            } catch { /* 单个插件唤醒异常隔离 */ }
        }
    } catch { /* ignore */ } finally {
        healingInProgress = false;
    }
}

let cachedLaunchpadStatesRaw: string | null = null;
let cachedLaunchpadStatesParsed: Record<string, "pinned" | "docked" | "hidden"> | null = null;

function getLaunchpadStates(): Record<string, "pinned" | "docked" | "hidden"> {
    const ls = getSafeLocalStorage();
    if (!ls) return { ...memoryLaunchpadStates };
    try {
        const raw = ls.getItem(LAUNCHPAD_STORAGE_KEY);
        if (raw) {
            if (raw !== cachedLaunchpadStatesRaw || !cachedLaunchpadStatesParsed) {
                cachedLaunchpadStatesRaw = raw;

                try {
                    const parsedStates = JSON.parse(raw);
                    cachedLaunchpadStatesParsed = (parsedStates && isObj(parsedStates) && !isArr(parsedStates))
                        ? parsedStates
                        : null;
                } catch {
                    cachedLaunchpadStatesParsed = null;
                }
            }
            return { ...memoryLaunchpadStates, ...(cachedLaunchpadStatesParsed ?? {}) };
        }
        cachedLaunchpadStatesRaw = null;
        cachedLaunchpadStatesParsed = null;
    } catch { /* ignore */ }
    return { ...memoryLaunchpadStates };
}

const LAUNCHPAD_ORDER_STORAGE_KEY = "lv_launchpad_tile_order_v1";
let memoryLaunchpadTileOrder: string[] = [];

function getLaunchpadTileOrder(): string[] {
    const ls = getSafeLocalStorage();
    if (!ls) return [...memoryLaunchpadTileOrder];
    try {
        const raw = ls.getItem(LAUNCHPAD_ORDER_STORAGE_KEY);
        if (raw) {
            const parsed = JSON.parse(raw);
            if (isArr(parsed)) {
                const clean = parsed.filter((x: unknown): x is string => isStr(x) && x.trim().length > 0);
                memoryLaunchpadTileOrder = clean;
                return [...clean];
            }
        }
    } catch { /* ignore */ }
    return [...memoryLaunchpadTileOrder];
}

function saveLaunchpadTileOrder(order: string[]): void {
    const clean: string[] = [];
    const seen = new Set<string>();
    for (const id of order) {
        if (isStr(id) && id.trim() && !seen.has(id)) {
            seen.add(id);
            clean.push(id);
        }
    }
    memoryLaunchpadTileOrder = clean;
    const ls = getSafeLocalStorage();
    if (!ls) return;
    try {
        ls.setItem(LAUNCHPAD_ORDER_STORAGE_KEY, JSON.stringify(clean));
    } catch { /* ignore */ }
}

function resetLaunchpadTileOrder(): void {
    memoryLaunchpadTileOrder = [];
    const ls = getSafeLocalStorage();
    if (!ls) return;
    try {
        ls.removeItem(LAUNCHPAD_ORDER_STORAGE_KEY);
    } catch { /* ignore */ }
}

function sortLaunchpadItems<T extends { id: string; digit?: number }>(list: T[]): T[] {
    const sorted = [...list].sort((a, b) => (a.digit ?? 99) - (b.digit ?? 99));
    const customOrder = getLaunchpadTileOrder();
    if (customOrder.length === 0) return sorted;
    const orderMap = new Map<string, number>();
    customOrder.forEach((id, idx) => orderMap.set(id, idx));
    return sorted.sort((a, b) => {
        const ia = orderMap.has(a.id) ? orderMap.get(a.id)! : Number.MAX_SAFE_INTEGER;
        const ib = orderMap.has(b.id) ? orderMap.get(b.id)! : Number.MAX_SAFE_INTEGER;
        if (ia !== ib) return ia - ib;
        return (a.digit ?? 99) - (b.digit ?? 99);
    });
}

function moveLaunchpadTileInItems(
    items: Array<{ id: string }>,
    pluginId: string,
    direction: "up" | "down"
): boolean {
    const ids = items.map((it) => it.id);
    const idx = ids.indexOf(pluginId);
    if (idx < 0) return false;
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= ids.length) return false;
    const tmp = ids[idx]!;
    ids[idx] = ids[swapIdx]!;
    ids[swapIdx] = tmp;
    saveLaunchpadTileOrder(ids);
    return true;
}

function restoreAllHiddenPlugins(): number {
    const items = getLaunchpadHub().getItems();
    const states = getLaunchpadStates();
    let restored = 0;
    for (const it of items) {
        if (it.state === "hidden" || states[it.id] === "hidden") {
            states[it.id] = "docked";
            restored++;
        }
    }
    if (restored > 0) {
        saveLaunchpadStates(states);
        syncTopBarConvergence({ ignoreHysteresis: true });
        refreshEntryBadgeDot();
    }
    return restored;
}

function saveLaunchpadStates(states: Record<string, "pinned" | "docked" | "hidden">): void {
    memoryLaunchpadStates = { ...states };
    const ls = getSafeLocalStorage();
    if (!ls) return;
    try {
        const raw = JSON.stringify(states);
        ls.setItem(LAUNCHPAD_STORAGE_KEY, raw);
        cachedLaunchpadStatesRaw = raw;
        cachedLaunchpadStatesParsed = { ...states };
    } catch { /* ignore */ }
}

function filterRetiredCompassActions(actions?: string[]): string[] | undefined {
    if (!isArr(actions)) return actions;
    return actions.filter((act) => {
        const s = String(act || "").trim();
        return s.length > 0 && !/开关动作悬浮球|动作悬浮球|floatingball|exoskeleton|外骨骼/i.test(s);
    });
}

let fallbackLaunchpadHub: LvLaunchpadHub | null = null;

function getLaunchpadHub(): LvLaunchpadHub {
    const hasWin = getW();
    const sharedRegistry = getSharedLaunchpadRegistry();

    if (hasWin && getW().__LV_LAUNCHPAD__ && getW().__LV_LAUNCHPAD__.version >= PROTOCOL_VERSION && (getW().__LV_LAUNCHPAD__ as any).__v220 === true) {
        return getW().__LV_LAUNCHPAD__;
    }
    if (!hasWin && fallbackLaunchpadHub) return fallbackLaunchpadHub;

    if (hasWin && getW().__LV_LAUNCHPAD__ && isFn(getW().__LV_LAUNCHPAD__.getItems)) {
        try {
            const prevHub = getW().__LV_LAUNCHPAD__ as any;
            const prevItems = prevHub.getItems();
            if (isArr(prevItems)) for (const prev of prevItems) if (prev?.id && !sharedRegistry.has(prev.id)) { const { state: _s, ...rest } = prev; sharedRegistry.set(prev.id, { ...rest, actions: filterRetiredCompassActions(rest.actions) }); }
            try { prevHub.close?.(); prevHub.destroy?.(); } catch { /* ignore */ }
            if (getDoc()) for (const oid of ["lvLaunchpadDesktopEntry","lvLaunchpadMobileEntry","lv-launchpad-mobile-ball"]) { try { byId(oid)?.remove(); } catch { /* ignore */ } }
        } catch { /* ignore */ }
    }

    const isBanned = (id?: string) => {
        const n = String(id || "").trim().toLowerCase();
        return !n || n === "siyuan-exoskeleton" || n === "exoskeleton" || n === "siyuan-quickgate" || n === "quickgate";
    };

    const hub: LvLaunchpadHub = {
        version: PROTOCOL_VERSION,

        register(item: LvLaunchpadItem): () => void {
            if (isBanned(item?.id)) return () => {};
            let hostMeta: any = null;
            try {
                const ps = getW() ? getHostPlugins(getW()) : [];
                hostMeta = isArr(ps) ? ps.find((p: any) => p && (p.name === item?.id || p.id === item?.id)) || null : null;
            } catch { /* ignore */ }
            const sanitized: LvLaunchpadItem = {
                ...item,
                actions: filterRetiredCompassActions(item.actions),
                abiVersion: item.abiVersion ?? (Number(hostMeta?.abiVersion) || undefined),
                kitVersion: item.kitVersion ?? (typeof hostMeta?.kitVersion === "string" ? hostMeta.kitVersion : undefined),
                pluginVersion: item.pluginVersion ?? (typeof hostMeta?.version === "string" ? hostMeta.version : undefined),
                assetBase: item.assetBase,
            };
            const reg = getSharedLaunchpadRegistry();
            reg.set(item.id, sanitized);
            updateLaunchpadLeaderState(reg);
            let baDisposer: (() => void) | null = null;
            if (hasWin) {
                try { baDisposer = getBlockAssistantHub().ensureLeader(item.id); } catch { /* ignore */ }
                maybeShowOnboardingCard();
                scheduleTopBarConvergence(STARTUP_TOPBAR_COALESCE_MS);
            }
            return () => {
                if (reg.get(item.id) === sanitized) reg.delete(item.id);
                updateLaunchpadLeaderState(reg);
                try { baDisposer?.(); } catch { /* ignore */ }
                if (hasWin) scheduleTopBarConvergence(STARTUP_TOPBAR_COALESCE_MS);
            };
        },

        getItems(): Array<LvLaunchpadItem & { state: "pinned" | "docked" | "hidden" }> {
            const reg = getSharedLaunchpadRegistry();
            healMissingPluginsFromHost(reg);
            const states = getLaunchpadStates();
            const list = Array.from(reg.values())
                .filter((item) => !isBanned(item?.id))
                .map(item => ({ ...item, actions: filterRetiredCompassActions(item.actions), state: states[item.id] || "docked" }));
            return sortLaunchpadItems(list);
        },

        setPluginState(id: string, state: "pinned" | "docked" | "hidden"): void {
            const states = getLaunchpadStates();
            states[id] = state;
            saveLaunchpadStates(states);
            if (hasWin) syncTopBarConvergence();
        },

        movePluginOrder(id: string, direction: "up" | "down"): boolean {
            const moved = moveLaunchpadTileInItems(hub.getItems(), id, direction);
            if (moved && hasWin) syncTopBarConvergence();
            return moved;
        },

        resetPluginOrder(): void { resetLaunchpadTileOrder(); if (hasWin) syncTopBarConvergence(); },
        getPluginOrder(): string[] { return getLaunchpadTileOrder(); },

        updateItem(id: string, patch: Partial<LvLaunchpadItem>): void {
            const item = getSharedLaunchpadRegistry().get(id);
            if (item) {
                Object.assign(item, patch.actions !== undefined ? { ...patch, actions: filterRetiredCompassActions(patch.actions) } : patch);
                refreshEntryBadgeDot();
                if (hasWin) syncTopBarConvergence();
            }
        },

        executeAction(id: string, actionName: string): boolean {
            if (!hasWin) return false;
            const reg = getSharedLaunchpadRegistry();
            healMissingPluginsFromHost(reg);
            const item = reg.get(id);
            if (!item) return false;
            if (item.onAction) {
                if (isArr(item.actions) && item.actions.length > 0 && !item.actions.includes(actionName)) return false;
                try {
                    const res: unknown = item.onAction(actionName);
                    if (res === false) return false;
                    if (res && typeof (res as Promise<unknown>).catch === "function") {
                        (res as Promise<unknown>).catch((err: unknown) => { try { console.warn("[LvLaunchpad]", err); } catch { /* ignore */ } });
                    }
                    return true;
                } catch (err) { try { console.warn("[LvLaunchpad]", err); } catch { /* ignore */ } return false; }
            }
            item.onClick();
            return true;
        },

        open(_mode?: "popover" | "center"): void {
            if (!hasWin) return;
            getW().dispatchEvent(new CustomEvent("lv:launchpad:open", { detail: { mode: _mode || "popover" } }));
            if (_mode === "popover" || (!isMobileFrontend() && _mode !== "center" && getDoc() && Boolean(byId("toolbar")))) {
                openDesktopLaunchpadPopover();
            } else {
                openMobileSheet();
            }
        },

        close(): void {
            if (!hasWin) return;
            getW().dispatchEvent(new CustomEvent("lv:launchpad:close"));
            closeDesktopLaunchpadPopover();
            closeMobileSheet();
        },

        checkBedlineReminder: checkAndTriggerBedline,
        openQuickNote: openQuickNoteDialog,
        openLifeLog: openLifeLogDialog,
        openDiaryBottom,
        openTaskManager,
        openNewTask,
        reloadUI,
        randomWalk,
        pasteToDailyNote,
        getQuickWorkspaceConfig,
        saveQuickWorkspaceConfig,
        openQuickWorkspaceConfig,
    };

    (hub as any).destroy = () => { try { closeDesktopLaunchpadPopover(true); closeMobileSheet(true); } catch { /* ignore */ } if (getDoc()) for (const eid of [DESKTOP_ENTRY_ID,MOBILE_ENTRY_ID,MOBILE_BALL_ID]) { try { byId(eid)?.remove(); } catch { /* ignore */ } } };
    (hub as any).__v220 = true;
    (hub as any).__v210 = true;
    (hub as any).__v180 = true;
    (hub as any).openMobileSheet = openMobileSheet;
    (hub as any).closeMobileSheet = closeMobileSheet;
    (hub as any).openDesktopPopover = openDesktopLaunchpadPopover;
    (hub as any).getTodaySummary = () => getTodaySummary(hub.getItems());
    (hub as any).getLeaderInfo = () => ({ id: getLaunchpadLeaderId(), epoch: getLaunchpadLeaderEpoch() });
    (hub as any).getLeaderProxy = (epoch?: number) => createLaunchpadLeaderProxy(epoch);
    if (hasWin) {
        getW().__LV_LAUNCHPAD__ = hub;
        healMissingPluginsFromHost(sharedRegistry);
    } else {
        fallbackLaunchpadHub = hub;
    }
    return hub;
}

function isIsolatedSettingsOrChildWindow(pluginHost?: unknown): boolean {
    const h = pluginHost as Record<string, unknown> | undefined;
    if (h && (h.settingsWindow === true || h.openInWindow === true || h.isSettingsWindow === true)) {
        return true;
    }
    try {
        const sy = getW() ? (getW() as unknown as { siyuan?: Record<string, unknown> }).siyuan : undefined;
        if (sy && (sy.isSettingsWindow === true || sy.openInWindow === true)) return true;
        if (typeof location !== "undefined" && isStr(location.search) && /[?&](?:settingsWindow|openInWindow)=true\b/i.test(location.search)) {
            return true;
        }
    } catch { /* ignore */ }
    return false;
}

export const lvLaunchpad = {
    openSettings: (t?: string) => openQuickWorkspaceConfig(t),
    register: (i: LvLaunchpadItem) => getLaunchpadHub().register(i),
    getItems: () => getLaunchpadHub().getItems(),
    setPluginState: (id: string, s: "pinned" | "docked" | "hidden") => getLaunchpadHub().setPluginState(id, s),
    movePluginOrder: (id: string, d: "up" | "down") => getLaunchpadHub().movePluginOrder?.(id, d) ?? false,
    resetPluginOrder: () => getLaunchpadHub().resetPluginOrder?.(),
    getPluginOrder: () => getLaunchpadHub().getPluginOrder?.() ?? [],
    updateItem: (id: string, p: Partial<LvLaunchpadItem>) => getLaunchpadHub().updateItem?.(id, p),
    executeAction: (id: string, n: string) => getLaunchpadHub().executeAction(id, n),
    open: (m?: "popover" | "center") => getLaunchpadHub().open(m),
    close: () => getLaunchpadHub().close(),
    getTodaySummary: () => getTodaySummary(getLaunchpadHub().getItems()),
    getLeaderInfo: () => ({ id: getLaunchpadLeaderId(), epoch: getLaunchpadLeaderEpoch() }),
    getLeaderEpoch: () => getLaunchpadLeaderEpoch(),
    getLeaderProxy: (epoch?: number) => createLaunchpadLeaderProxy(epoch),
    isMobileFrontend, ensureMobileEntry, ensureDesktopEntry,
    registerHostApi(api: { openTab?: (opts: any) => any; openMobileFileById?: (app: any, id: string, action?: any) => any; fetchSyncPost?: (url: string, data?: any) => Promise<any>; app?: unknown }) {
        if (!getW()) return;
        const w = getW() as any; const prev = w.__LV_HOST_API__ || {};
        w.__LV_HOST_API__ = { openTab: api.openTab || prev.openTab, openMobileFileById: api.openMobileFileById || prev.openMobileFileById, fetchSyncPost: api.fetchSyncPost || prev.fetchSyncPost, app: api.app || prev.app };
    },
    ensureUnifiedEntry(pluginHost?: unknown): () => void {
        if (isIsolatedSettingsOrChildWindow(pluginHost)) return () => {};
        ensureNoticeCompatRuntime();
        ensureStyles();
        const cleanM = ensureMobileEntry();
        const cleanD = ensureDesktopEntry();
        const host = pluginHost as any;
        if (host?.app && getW()) {
            const w = getW() as any;
            if (!w.__LV_HOST_API__) w.__LV_HOST_API__ = {};
            if (!w.__LV_HOST_API__.app) w.__LV_HOST_API__.app = host.app;
        }
        const wakeAndOpen = (fromGlobal = false) => {
            if (fromGlobal) {
                try {
                    const el = safeRequire<any>("electron") || (getW() && (getW() as any).require ? (getW() as any).require("electron") : null);
                    const win = (el?.remote || safeRequire<any>("@electron/remote"))?.getCurrentWindow?.();
                    if (win) {
                        if (win.isMinimized?.()) win.restore();
                        win.show?.(); win.focus?.();
                        if (win.setAlwaysOnTop) { win.setAlwaysOnTop(true); setTimeout(() => { try { win.setAlwaysOnTop(false); } catch { /* ignore */ } }, 300); }
                    }
                } catch { /* ignore */ }
                try { getW().focus?.(); } catch { /* ignore */ }
                getW().setTimeout(() => { if (isMobileFrontend()) openMobileSheet(); else openDesktopLaunchpadPopover(); }, 80);
                return;
            }
            if (isMobileFrontend()) openMobileSheet(); else toggleDesktopLaunchpadPopover();
        };
        const regCmd = (th: any, tw: (fg?: boolean) => void) => {
            if (!th?.addCommand || !getW()) return false;
            const w = getW() as any;
            writeMirrorSlot(w, SLOT_CMD_REG, true, "__LV_LAUNCHPAD_CMD_REGISTERED__", 1);
            writeMirrorSlot(w, SLOT_CMD_OWNER, th, "__LV_LAUNCHPAD_CMD_OWNER__", 1);
            try { th.addCommand({ langKey: "openLaunchpad", langText: "小驴罗盘：全家桶极速直达与工作台 (Ctrl+Alt+Shift+K 支持最小化呼出)", hotkey: "⌥⇧⌘K", callback: () => tw(false), globalCallback: () => tw(true) }); return true; }
            catch { writeMirrorSlot(w, SLOT_CMD_REG, false, "__LV_LAUNCHPAD_CMD_REGISTERED__", 1); writeMirrorSlot(w, SLOT_CMD_OWNER, undefined, "__LV_LAUNCHPAD_CMD_OWNER__", 1); return false; }
        };
        let didReg = false;
        if (host?.addCommand && getW()) {
            const w = getW() as any;
            const cands = getLaunchpadCmdCandidates(w);
            if (!cands.some((c: any) => c.host === host)) cands.push({ host, wakeAndOpen });
            if (!readSharedSlotValue<boolean>(SLOT_CMD_REG, "__LV_LAUNCHPAD_CMD_REGISTERED__")) didReg = regCmd(host, wakeAndOpen);
        }
        const hostPid = String(host?.name || host?.id || "").trim();
        let autoBaDispose: (() => void) | null = null;
        if (hostPid) { try { autoBaDispose = getBlockAssistantHub().ensureLeader(hostPid); } catch { /* ignore */ } }
        const nativeBaDispose = registerBaNativeSlotsHost(host);
        if (!(getBaSharedState() as any).prefsSynced) runWithBaStoreChunk((c) => c.syncPrefsFromDisk?.());
        let urlCleanup: (() => void) | null = null;
        if (host?.eventBus?.on) {
            const onUrl = (ev: CustomEvent<{ url?: string }>) => {
                const rawUrl = String(ev?.detail?.url || "");
                if (rawUrl.includes("lv-launchpad") || rawUrl.includes("launchpad") || rawUrl.includes("luopan") || rawUrl.includes("action=compass") || rawUrl.includes("action=launchpad")) wakeAndOpen(true);
            };
            try { host.eventBus.on("open-siyuan-url-plugin", onUrl); urlCleanup = () => { try { host.eventBus.off("open-siyuan-url-plugin", onUrl); } catch { /* ignore */ } }; } catch { /* ignore */ }
        }
        return () => {
            cleanM(); cleanD(); urlCleanup?.(); nativeBaDispose(); autoBaDispose?.();
            if (getW()) {
                const w = getW() as any;
                const curCands = getLaunchpadCmdCandidates(w);
                const nextCands = curCands.filter((c: any) => c.host !== host);
                if (nextCands.length !== curCands.length) writeMirrorSlot(w, SLOT_CMD_CANDS, nextCands, "__LV_LAUNCHPAD_CMD_CANDIDATES__", 1);
                const ownerNow = readSharedSlotValue<any>(SLOT_CMD_OWNER, "__LV_LAUNCHPAD_CMD_OWNER__");
                if ((didReg || ownerNow === host) && ownerNow === host) {
                    writeMirrorSlot(w, SLOT_CMD_REG, false, "__LV_LAUNCHPAD_CMD_REGISTERED__", 1);
                    writeMirrorSlot(w, SLOT_CMD_OWNER, undefined, "__LV_LAUNCHPAD_CMD_OWNER__", 1);
                    for (const next of nextCands) if (regCmd(next.host, next.wakeAndOpen)) break;
                }
            }
        };
    },
    openQuickNote: openQuickNoteDialog,
    openLifeLog: openLifeLogDialog,
    openDiaryBottom,
    openTaskManager,
    openNewTask,
    reloadUI,
    randomWalk,
    pasteToDailyNote,
    getQuickWorkspaceConfig,
    saveQuickWorkspaceConfig,
    openJoinQqGroup,
    openSponsorModal,
    openMobileSheet,
    closeMobileSheet,
    haptic: hapticFeedback,
    getMobileEntryMode,
    setMobileEntryMode,
    checkBedlineReminder: checkAndTriggerBedline,
};
/* ========================================================================= */
/* 14b. 移动端统一入口与底部弹射坞 (Lv Mobile Entry & Bottom Sheet)            */
/* ========================================================================= */

const MOBILE_ENTRY_ID = "lvLaunchpadMobileEntry";
const MOBILE_TOPBAR_ID = "mobileTopBar";
const BALL_PRESS = "lv-ball-pressing";
const BALL_DRAG = "lv-ball-dragging";
const BALL_IDLE = "lv-ball-idle";
const BALL_EDGE_L = "lv-ball-edge-left";
const BALL_EDGE_R = "lv-ball-edge-right";
const DESKTOP_ENTRY_ID = "lvLaunchpadDesktopEntry";
const MOBILE_SHEET_ID = "lv-launchpad-sheet-mask";

export function isMobileFrontend(): boolean {
    if (!getDoc() || !isFn(getDoc().getElementById)) return false;
    try {

        if (typeof location !== "undefined" && location.pathname.includes("/stage/build/mobile/")) return true;
    } catch { /* ignore */ }
    try {
        if (document.getElementById(MOBILE_TOPBAR_ID)) return true;
    } catch { /* ignore */ }
    try {
        const syMobile = (globalThis as { siyuan?: { mobile?: unknown } }).siyuan?.mobile;
        if (syMobile === true || (isObj(syMobile) && syMobile !== null)) return true;
    } catch { /* ignore */ }
    try {
        const syConfig = (globalThis as { siyuan?: { config?: { system?: { container?: string; isMobile?: boolean } } } }).siyuan?.config?.system;
        if (syConfig?.container === "mobile" || syConfig?.isMobile) return true;
    } catch { /* ignore */ }
    try {
        if (getDoc() && (getDoc().body?.classList?.contains("body--mobile") || Boolean(qs(getDoc(),".toolbar__mobile")))) return true;
    } catch { /* ignore */ }
    if (typeof navigator === "undefined") return false;
    const ua = navigator.userAgent || "";
    if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;

    if (/Macintosh/i.test(ua) && ((navigator as Navigator & { maxTouchPoints?: number }).maxTouchPoints ?? 0) > 1) return true;
    return false;
}

export function hapticFeedback(durationMs = 10): void {
    try {
        const nav = navigator as Navigator & { vibrate?: (p: number | number[]) => boolean };
        if (isFn(nav?.vibrate)) nav.vibrate(durationMs);
    } catch { /* 触感不可用即忽略 */ }
}

type MobileEntryCleanup = () => void;
const mobileEntryRetryTimers: number[] = [];

/* ===== 入口模式设置（智能单入口 / 顶栏 / 悬浮球 / 都不要）——用户主权，持久化 ===== */

/**
 * `auto` 是 v3 默认智能单入口：顶栏可用时只显顶栏，顶栏缺失/塌陷时自动退化为悬浮球。
 * `both` 仅为旧配置兼容保留，读取时迁移为 `auto`，不再作为可选默认。
 */
export type LvMobileEntryMode = "auto" | "topbar" | "ball" | "both" | "none";
const MOBILE_ENTRY_MODE_KEY = "lv_launchpad_entry_mode";
const MOBILE_BALL_POS_KEY = "lv_launchpad_ball_pos";
const MOBILE_BALL_ID = "lv-launchpad-mobile-ball";
const MOBILE_BALL_IDLE_MS = 3500;
const MOBILE_BALL_LONG_PRESS_MS = 600;
const MOBILE_BALL_DRAG_SLOP_PX = 8;

export function getMobileEntryMode(): LvMobileEntryMode {
    const ls = getSafeLocalStorage();
    if (!ls) return "auto";
    try {
        const raw = ls.getItem(MOBILE_ENTRY_MODE_KEY);
        // v3 默认收敛为智能单入口；旧 `both` 仅作为兼容态保留，不再出现在默认选项里。
        if (raw === "auto" || raw === "topbar" || raw === "ball" || raw === "both" || raw === "none") return raw;
    } catch { /* ignore */ }
    return "auto";
}

export function setMobileEntryMode(mode: LvMobileEntryMode): void {
    const ls = getSafeLocalStorage();
    if (ls) {
        try { ls.setItem(MOBILE_ENTRY_MODE_KEY, mode); } catch { /* ignore */ }
    }
    syncMobileEntryDom();
}

interface LvBallPosition { edge: "left" | "right"; yRatio: number; immersive: boolean; }

export function normalizeBallPosition(raw: unknown): LvBallPosition {
    const obj = (raw && isObj(raw)) ? raw as Record<string, unknown> : {};
    const edge = obj.edge === "right" ? "right" : "left";
    const y = isNum(obj.yRatio) && isFin(obj.yRatio) ? obj.yRatio : 0.5;
    return { edge, yRatio: Math.min(0.85, Math.max(0.15, y)), immersive: obj.immersive === true };
}

export function clampBallYRatio(v: number): number {
    return Math.min(0.85, Math.max(0.15, v));
}

let lastBadgeDotCheckTime = 0;
let lastBadgeDotState = "";

function refreshEntryBadgeDot(): void {
    if (!getDoc()) return;
    try {
        const items = getLaunchpadHub().getItems().filter((it) => it.state !== "hidden");
        const hasBadge = items.some((it) => Boolean(it.badge));
        const hasUrgent = items.some((it) => Boolean(it.badge) && (it.badgeType === "error" || it.badgeType === "warn"));
        const focus = isNotifyFocusActive();
        const stateKey = `${items.length}_${hasBadge}_${hasUrgent}_${focus}`;
        const now = Date.now();
        if (stateKey === lastBadgeDotState && now - lastBadgeDotCheckTime < 400) {
            return;
        }
        lastBadgeDotState = stateKey;
        lastBadgeDotCheckTime = now;
        const targetDotDisplay = hasBadge ? "block" : "none";
        const targetDotBg = hasUrgent ? "var(--b3-theme-error, #ef4444)" : "var(--b3-theme-primary, #3576c7)";
        const targetMoonDisplay = focus ? "inline-block" : "none";
        for (const root of [byId(MOBILE_ENTRY_ID), byId(MOBILE_BALL_ID), byId(DESKTOP_ENTRY_ID)]) {
            if (!root) continue;
            const dot = qs(root,".lv-entry-dot");
            if (dot && isObj(dot) && "style" in dot && (dot as HTMLElement).style) {
                const ds = (dot as HTMLElement).style;
                if (ds.display !== targetDotDisplay) ds.display = targetDotDisplay;
                if (ds.background !== targetDotBg) ds.background = targetDotBg;
            }
            const moon = qs(root,".lv-entry-moon");
            if (moon && isObj(moon) && "style" in moon && (moon as HTMLElement).style) {
                const ms = (moon as HTMLElement).style;
                if (ms.display !== targetMoonDisplay) ms.display = targetMoonDisplay;
            }

            const touchMode = isMobileFrontend();
            if (items.length === 1) {
                const single = items[0];
                if (single) {
                    const singleName = single.fullName || single.name;
                    const nextAria = `${singleName} · 小驴罗盘`;
                    const nextTitle = touchMode ? `${singleName} · 点按直达` : `${singleName} (左键直达 · 右键小驴罗盘)`;
                    if (getAttr(root,"aria-label") !== nextAria) setAttr(root,"aria-label", nextAria);
                    if (getAttr(root,"title") !== nextTitle) setAttr(root,"title", nextTitle);
                }
            } else if (items.length > 1) {
                setAttr(root,"aria-label", "小驴罗盘");
                setAttr(root,"title", touchMode
                    ? `小驴罗盘 · ${items.length} 个插件已联结 · 点按展开`
                    : `小驴罗盘 · 全家桶极速直达 (${items.length} 插件已联结 · 快捷键 1~${items.length})`);
            }
        }
    } catch { /* ignore */ }
}

const COMPASS_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" style="fill:none!important;stroke:currentColor!important;" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5" fill="none"/><path d="M17.5 2.5 21.5 6.5 17.5 10.5 13.5 6.5Z" fill="none"/><rect x="3" y="14" width="7" height="7" rx="1.5" fill="none"/><rect x="14" y="14" width="7" height="7" rx="1.5" fill="none"/></svg>`;
const entryInnerHtml = (dotRectCss: string) => `${COMPASS_SVG}<span class="lv-entry-moon" aria-hidden="true" style="display:none;margin-left:2px;font-size:11px;line-height:1;">🌙</span><span class="lv-entry-dot" aria-hidden="true" style="display:none;position:absolute;${dotRectCss};border-radius:999px;background:var(--b3-theme-primary,#3576c7);box-shadow:0 0 0 1.5px var(--b3-theme-surface,#fff);pointer-events:none;"></span>`;

/** 顶栏是否可承载入口：不存在或塌陷为 0 高（<24px）都视为不可用，先走 body fixed 兜底。 */
function mobileTopBarUsable(topBar: HTMLElement | null): boolean {
    if (!topBar) return false;
    try { return Math.round(topBar.getBoundingClientRect().height) >= 24; } catch { return true; }
}

/** 兜底位：顶栏尚未创建/塌陷时先钉在视口左上，保证入口永远可点（12-03 移动红点根因）。 */
function placeMobileEntryFallback(entry: HTMLElement): void {
    try {
        if (entry.parentElement !== getDoc().body) getDoc().body.appendChild(entry);
    } catch { /* ignore */ }
    entry.style.position = "fixed";
    entry.style.left = "max(6px, env(safe-area-inset-left, 6px))";
    entry.style.top = "max(6px, env(safe-area-inset-top, 6px))";
    entry.style.zIndex = "960";
    entry.style.visibility = getLaunchpadRuntimeBag().ballDialogOpen ? "" : "visible";
}

/** 迁入顶栏：优先插到最后一个原生工具栏按钮之前，保持与宿主按钮同排。 */
function placeMobileEntryInTopBar(entry: HTMLElement, topBar: HTMLElement): void {
    try {
        if (entry.parentElement !== topBar) {
            let inserted = false;
            const nativeButtons = qsa(topBar,":scope > .toolbar__button");
            const last = nativeButtons.length ? nativeButtons[nativeButtons.length - 1] : null;
            if (last && last.parentElement === topBar && isFn(topBar.insertBefore)) {
                topBar.insertBefore(entry, last);
                inserted = true;
            }
            if (!inserted) topBar.appendChild(entry);
        }
    } catch {
        try { topBar.appendChild(entry); } catch { /* ignore */ }
    }
    entry.style.position = "relative";
    entry.style.top = "";
    entry.style.left = "";
    entry.style.zIndex = "";
}

function buildMobileEntryButton(): boolean {
    if (!getDoc()) return false;
    ensureStyles();
    const topBar = byId(MOBILE_TOPBAR_ID);
    const existing = byId(MOBILE_ENTRY_ID);
    if (existing) { // 已存在即幂等成功；顶栏就绪时顺手迁入
        if (topBar && mobileTopBarUsable(topBar)) placeMobileEntryInTopBar(existing, topBar);
        refreshEntryBadgeDot();
        return true;
    }
    const btn = mk(getDoc(),"button");
    btn.type = "button";
    btn.id = MOBILE_ENTRY_ID;
    btn.className = "toolbar__button";
    setAttr(btn,"aria-label", "小驴罗盘");
    setAttr(btn,"aria-haspopup", "dialog");
    setAttr(btn,"title", "小驴罗盘 · 单击打开弹射坞");
    btn.style.position = "relative";

    btn.innerHTML = entryInnerHtml("top:4px;right:4px;width:6px;height:6px");
    on(btn,"click", () => {
        // v3：顶栏入口单击即开，不再做「双击闪记」的二次判定，消除首点迟滞。
        hapticFeedback(8);
        openMobileSheet();
    });
    on(btn,"contextmenu", (e) => {
        e.preventDefault();
        openMobileSheet();
    });

    // 顶栏可能晚于插件加载才创建（移动端冷启动 / 切换文档重建 topbar）：
    // 不再 return false 放弃入口，而是先挂 body fixed 兜底，待顶栏出现后由 observer 迁入。
    if (topBar && mobileTopBarUsable(topBar)) placeMobileEntryInTopBar(btn, topBar);
    else placeMobileEntryFallback(btn);
    updateBallSuppression();
    refreshEntryBadgeDot();
    return true;
}

/* ===== 悬浮球（罗盘 FAB）：可拖拽、贴边吸附、闲置半隐、长按沉浸，点击弹射坞 ===== */

interface LvLaunchpadRuntimeBag {
    ballIdleTimer: number | undefined;
    ballCurrentPos: LvBallPosition | undefined;
    ballResizeHandler: (() => void) | undefined;
    ballResizeTimer: number | undefined;
    desktopPopoverKeyDownHandler: ((e: KeyboardEvent) => void) | null;
    desktopPopoverOutsideClickHandler: ((e: MouseEvent) => void) | null;
    desktopPopoverOutsideBindTimer: number | null;
    desktopPopoverResizeHandler: (() => void) | null;
    desktopGlobalHotkeyWired: boolean;
    desktopGlobalHotkeyHandler: ((e: KeyboardEvent) => void) | null;
    ballDialogObserver: MutationObserver | undefined;
    ballDialogDebounceTimer: number | undefined;
    ballFocusHandler: ((ev: FocusEvent) => void) | undefined;
    ballBlurHandler: (() => void) | undefined;
    ballDialogOpen: boolean;
    ballInputFocused: boolean;
    sheetCloseTimer: number | undefined;
    sheetHistoryArmed: boolean;
    sheetPopHandler: (() => void) | undefined;
    sheetViewportCleanup: (() => void) | undefined;
    lvPopoverPressDepth: number;
    lvPopoverDeferredSwap: (() => void) | null;
    lvPopoverPressCleanups: Array<() => void>;
    desktopToolbarDebounceTimer: number | null;
    desktopThemeDebounceTimer: number | null;
    compassTrailingRetryTimer: number | null;
    mobileTopBarDebounceTimer: number | null;
    mobileSyncRetryTimers: number[];
    lastMobileTopbarTap: { ts: number; x: number; y: number };
}
function getLaunchpadRuntimeBag(): LvLaunchpadRuntimeBag {
    const bag = sharedWinSlot("__LV_LAUNCHPAD_RUNTIME_BAG__", () => ({
        desktopGlobalHotkeyWired: false, ballDialogOpen: false, ballInputFocused: false,
        sheetHistoryArmed: false, lvPopoverPressDepth: 0, lvPopoverPressCleanups: [],
        mobileSyncRetryTimers: [], mobileTopBarDebounceTimer: null,
        lastMobileTopbarTap: { ts: 0, x: 0, y: 0 },
    } as unknown as LvLaunchpadRuntimeBag));
    if (!bag.lastMobileTopbarTap) bag.lastMobileTopbarTap = { ts: 0, x: 0, y: 0 };
    if (bag.mobileTopBarDebounceTimer === undefined) bag.mobileTopBarDebounceTimer = null; // 旧共享 bag 兼容：undefined 会让观察器永久短路
    return bag;
}

function applyBallPosition(ball: HTMLElement, pos: LvBallPosition, idle: boolean): void {
    ensureStyles();
    getLaunchpadRuntimeBag().ballCurrentPos = pos; // 供旋转/折叠屏开合后重钳制使用
    try {
        const vw = getViewportWidth();
        const vv = getW() ? (getW() as any).visualViewport : null;
        const vh = isFin(vv?.height) ? vv.height : getViewportHeight();
        const vTop = isFin(vv?.offsetTop) ? vv.offsetTop : 0;

        const top = Math.min(vTop + vh - 88, Math.max(vTop + 56, Math.round(pos.yRatio * vh)));
        ball.style.position = "fixed";
        ball.style.width = "46px";
        ball.style.height = "46px";
        ball.style.borderRadius = "999px";
        ball.style.zIndex = "970";
        ball.style.top = `max(${top}px, calc(env(safe-area-inset-top, 0px) + 8px))`;
        ball.style.left = pos.edge === "right" ? `max(8px, calc(${Math.max(8, vw - 56)}px - env(safe-area-inset-right, 0px)))` : "max(10px, env(safe-area-inset-left, 0px))";
        ball.classList.remove(BALL_EDGE_L, BALL_EDGE_R);
        ball.classList.add(pos.edge === "right" ? BALL_EDGE_R : BALL_EDGE_L);
        ball.classList.toggle("lv-ball-immersive", pos.immersive);
        ball.classList.toggle(BALL_IDLE, idle && !pos.immersive);
    } catch { /* ignore */ }
}

function persistBallPosition(pos: LvBallPosition): void {
    const ls = getSafeLocalStorage();
    if (!ls) return;
    try { ls.setItem(MOBILE_BALL_POS_KEY, JSON.stringify(pos)); } catch { /* ignore */ }
}

function scheduleBallIdle(ball: HTMLElement, pos: LvBallPosition): void {
    const bag = getLaunchpadRuntimeBag();
    if (bag.ballIdleTimer !== undefined) { try { getW().clearTimeout(bag.ballIdleTimer); } catch { /* ignore */ } }
    bag.ballIdleTimer = getW().setTimeout(() => {
        bag.ballIdleTimer = undefined;
        applyBallPosition(ball, pos, true);
    }, MOBILE_BALL_IDLE_MS);
}

function buildMobileBallButton(): boolean {
    // 双击悬浮球：极速直达 LifeLog
    if (!getDoc() || !getDoc().body || !getLvEcosystemToggles().launchpad) return false;
    ensureStyles();
    const existing = byId(MOBILE_BALL_ID);
    if (existing) { refreshEntryBadgeDot(); return true; } // 幂等

    const ball = mk(getDoc(),"button");
    ball.type = "button";
    ball.id = MOBILE_BALL_ID;
    ball.className = "lv-ball";
    setAttr(ball,"aria-label", "小驴罗盘悬浮球 · 单击打开全家桶，拖拽移动，长按切换沉浸");
    setAttr(ball,"aria-haspopup", "dialog");
    setAttr(ball,"title", "小驴罗盘");
    ball.innerHTML = `${COMPASS_SVG}<span class="lv-entry-moon" aria-hidden="true" style="display:none;position:absolute;top:-3px;left:-3px;font-size:12px;line-height:1;">🌙</span><span class="lv-entry-dot" aria-hidden="true" style="display:none;position:absolute;top:2px;right:2px;width:9px;height:9px;border-radius:999px;background:var(--b3-theme-primary,#3576c7);box-shadow:0 0 0 2px var(--b3-theme-surface,#fff);"></span>`;

    let pos = normalizeBallPosition(undefined);
    try {
        const raw = typeof localStorage !== "undefined" ? localStorage.getItem(MOBILE_BALL_POS_KEY) : null;
        if (raw) pos = normalizeBallPosition(JSON.parse(raw));
    } catch { /* 持久化损坏时回退默认位置 */ }
    applyBallPosition(ball, pos, false);

    let startX = 0, startY = 0, moved = false, dragging = false, suppressClick = false;
    let longPressTimer: number | undefined;

    const clearLongPress = () => {
        if (longPressTimer !== undefined) { try { getW().clearTimeout(longPressTimer); } catch { /* ignore */ } longPressTimer = undefined; }
    };

    const pressStart = (x: number, y: number): void => {
        startX = x; startY = y; moved = dragging = suppressClick = false;
        ball.classList.remove(BALL_IDLE); ball.classList.add(BALL_PRESS);
        clearLongPress();
        longPressTimer = getW().setTimeout(() => {
            longPressTimer = undefined;
            if (moved) return;
            suppressClick = true;
            pos = { ...pos, immersive: !pos.immersive };
            persistBallPosition(pos); applyBallPosition(ball, pos, false);
            ball.classList.remove(BALL_PRESS);
            hapticFeedback(12);
            lvNotify.capsule({ source: "罗盘", message: pos.immersive ? "🫧 悬浮球已切换为半隐沉浸态" : "🔘 悬浮球已恢复常亮态", duration: 1800, archive: false });
        }, MOBILE_BALL_LONG_PRESS_MS);
        scheduleBallIdle(ball, pos);
    };
    const pressMove = (x: number, y: number): void => {
        if (!moved && Math.hypot(x - startX, y - startY) > MOBILE_BALL_DRAG_SLOP_PX) {
            moved = dragging = true; clearLongPress();
            ball.classList.remove(BALL_PRESS); ball.classList.add(BALL_DRAG);
        }
        if (!dragging) return;
        try {
            const vw = getViewportWidth();
            const vh = getViewportHeight();
            const top = Math.min(vh - 88, Math.max(56, y)), yMin = 56 / vh;
            ball.style.top = `${top}px`;
            pos = { ...pos, edge: x < vw / 2 ? "left" : "right", yRatio: Math.min(Math.max(yMin, (vh - 88) / vh), Math.max(yMin, top / vh)) };
            ball.style.left = `${Math.min(vw - 56, Math.max(10, Math.round(x - 23)))}px`;
            ball.classList.remove(BALL_EDGE_L, BALL_EDGE_R);
            ball.classList.add(pos.edge === "right" ? BALL_EDGE_R : BALL_EDGE_L);
        } catch { /* ignore */ }
    };
    const pressEnd = (): void => {
        clearLongPress(); ball.classList.remove(BALL_PRESS);
        if (dragging) {
            dragging = false; suppressClick = true; ball.classList.remove(BALL_DRAG);
            persistBallPosition(pos); applyBallPosition(ball, pos, false); hapticFeedback(6); scheduleBallIdle(ball, pos);
            try { getW().dispatchEvent(new CustomEvent("lv:launchpad:ball-moved", { detail: { edge: pos.edge, yRatio: pos.yRatio } })); } catch { /* ignore */ }
            return;
        }
        scheduleBallIdle(ball, pos);
    };
    const pressCancel = (): void => { clearLongPress(); dragging = false; ball.classList.remove(BALL_PRESS, BALL_DRAG); };
    if (getW() && typeof (getW() as any).PointerEvent === "function") {
        on(ball,"pointerdown", (ev: PointerEvent) => { if (ev.pointerType === "mouse" && ev.button !== 0) return; try { ball.setPointerCapture?.(ev.pointerId); } catch { /* ignore */ } pressStart(ev.clientX, ev.clientY); });
        on(ball,"pointermove", (ev: PointerEvent) => { if (!dragging && ev.buttons === 0 && ev.pointerType === "mouse") return; pressMove(ev.clientX, ev.clientY); });
        on(ball,"pointerup", pressEnd);
        on(ball,"pointercancel", pressCancel);
    } else {
        on(ball,"touchstart", (ev: TouchEvent) => { const t = ev.touches[0]; if (t) pressStart(t.clientX, t.clientY); }, { passive: true });
        on(ball,"touchmove", (ev: TouchEvent) => { const t = ev.touches[0]; if (t) pressMove(t.clientX, t.clientY); }, { passive: true });
        on(ball,"touchend", pressEnd, { passive: true });
        on(ball,"touchcancel", pressCancel, { passive: true });
    }

    ball.addEventListener("click", (e: MouseEvent) => {
        if (suppressClick) { suppressClick = false; e?.preventDefault?.(); e?.stopPropagation?.(); return; } // 拖拽或长按结束的合成 click 不开坞
        // v3：去掉 250ms 单双击判定，单击立即开坞（不再有首点迟滞/双击闪记）。
        hapticFeedback(8);
        openMobileSheet();
        scheduleBallIdle(ball, pos);
    });
    on(ball,"contextmenu", (e) => {
        e.preventDefault();
        if (suppressClick) return;
        openMobileSheet();
    });

    getDoc().body.appendChild(ball);
    refreshEntryBadgeDot();
    scheduleBallIdle(ball, pos);
    wireViewportWatch();
    recomputeBallSuppression();
    return true;
}

/* ===== 横竖屏切换 / 折叠屏开合 / 窗口尺寸变化：悬浮球位置重钳制（防越界出屏） ===== */
function wireViewportWatch(): void {
    const bag = getLaunchpadRuntimeBag();
    if (bag.ballResizeHandler || !hasWindowEvents()) return;
    bag.ballResizeHandler = () => {
        if (bag.ballResizeTimer !== undefined) { try { getW().clearTimeout(bag.ballResizeTimer); } catch { /* ignore */ } }
        bag.ballResizeTimer = getW().setTimeout(() => {
            bag.ballResizeTimer = undefined;
            writeSharedSlotMirror<number>(SLOT_MOBILE_TOPBAR_UNFIT, TOPBAR_UNFIT, 0);
            const ball = getDoc() ? byId(MOBILE_BALL_ID) : null;
            if (ball && bag.ballCurrentPos) applyBallPosition(ball, bag.ballCurrentPos, false);
            selfHealMobileEntryPlacement();
        }, 150); // 折叠屏开合/旋转会连发多次 resize，防抖合并
    };
    on(getW(),"resize", bag.ballResizeHandler);
    on(getW(),"orientationchange", bag.ballResizeHandler);
    const vv = (getW() as any).visualViewport;
    vv?.addEventListener?.("resize", bag.ballResizeHandler);
    vv?.addEventListener?.("scroll", bag.ballResizeHandler);
}

function unwireViewportWatch(): void {
    const bag = getLaunchpadRuntimeBag();
    if (bag.ballResizeHandler && getW() && isFn(getW().removeEventListener)) {
        try {
            off(getW(),"resize", bag.ballResizeHandler);
            off(getW(),"orientationchange", bag.ballResizeHandler);
            const vv = (getW() as any).visualViewport;
            vv?.removeEventListener?.("resize", bag.ballResizeHandler);
            vv?.removeEventListener?.("scroll", bag.ballResizeHandler);
        } catch { /* ignore */ }
    }
    bag.ballResizeHandler = undefined;
    if (bag.ballResizeTimer !== undefined) { try { getW().clearTimeout(bag.ballResizeTimer); } catch { /* ignore */ } bag.ballResizeTimer = undefined; }
}

/**
 * 把入口模式解析成「本次应显示哪些入口」。
 * `auto`：顶栏可用只显顶栏；顶栏缺失/塌陷只显悬浮球（单入口，永不双显）。
 */
function resolveMobileEntryTargets(mode = getMobileEntryMode()): { topbar: boolean; ball: boolean } {
    if (mode === "auto") {
        const unfit = getW() && Boolean(readSharedSlotValue<number>(SLOT_MOBILE_TOPBAR_UNFIT, TOPBAR_UNFIT));
        const topbar = Boolean(getDoc() && !unfit && mobileTopBarUsable(document.getElementById(MOBILE_TOPBAR_ID)) && (!document.getElementById(MOBILE_ENTRY_ID) || isMobileTopbarEntryVisible(true)));
        return { topbar, ball: !topbar };
    }
    return { topbar: mode === "topbar" || mode === "both", ball: mode === "ball" || mode === "both" };
}

function syncMobileEntryDom(): void {
    if (!getDoc() || !isMobileFrontend()) return;
    ensureStyles();
    const mode = getMobileEntryMode();
    const targets = resolveMobileEntryTargets(mode);
    if (mode === "auto" && targets.ball && byId(MOBILE_ENTRY_ID) && !isMobileTopbarEntryVisible(true)) {
        writeSharedSlotMirror<number>(SLOT_MOBILE_TOPBAR_UNFIT, TOPBAR_UNFIT, 1);
    }
    if (targets.topbar) {
        buildMobileEntryButton();
        if (mode === "auto" && !isMobileTopbarEntryVisible(true)) {
            // 顶栏在但入口被主题/弹性布局压窄或裁掉：立刻退化为悬浮球，避免“有按钮却点不到”。
            if (getW()) writeSharedSlotMirror<number>(SLOT_MOBILE_TOPBAR_UNFIT, TOPBAR_UNFIT, 1);
            targets.topbar = false; targets.ball = true;
            try { byId(MOBILE_ENTRY_ID)?.remove(); } catch { /* ignore */ }
        }
    } else {
        try { byId(MOBILE_ENTRY_ID)?.remove(); } catch { /* ignore */ }
    }
    if (targets.ball) {
        buildMobileBallButton();
    } else {
        try { byId(MOBILE_BALL_ID)?.remove(); } catch { /* ignore */ }
    }
    const bag = getLaunchpadRuntimeBag();
    if (isArr(bag.mobileSyncRetryTimers) && bag.mobileSyncRetryTimers.length > 0) {
        bag.mobileSyncRetryTimers.forEach((t) => { try { getW().clearTimeout(t); } catch { /* ignore */ } });
        bag.mobileSyncRetryTimers = [];
    }
    if (!mobileEntryFullyApplied()) {
        if (!isArr(bag.mobileSyncRetryTimers)) bag.mobileSyncRetryTimers = [];
        for (const delay of [1200, 4000]) {
            const tid = Number(getW().setTimeout(() => {
                if (getSharedMobileEntryOwners().size === 0) return;
                syncMobileEntryDom();
            }, delay));
            bag.mobileSyncRetryTimers.push(tid);
        }
    }
    const single = mode !== "both" && mode !== "none";
    const root = getDoc().documentElement;
    if (root?.classList) {
        root.classList.toggle("lv-entry-topbar-only", single && targets.topbar);
        root.classList.toggle("lv-entry-ball-only", single && targets.ball);
    }
    selfHealMobileEntryPlacement();
    updateBallSuppression();
    refreshEntryBadgeDot();
}

/* 顶栏塌陷自愈：思源移动端在无文档视图等状态下 mobileTopBar 可能塌陷为 0 高，
 * static 子项会被居中悬到视口上缘外（48px 按钮只露下半，触控目标减半——真机走查实证）。
 * 检测到宿主塌陷时把入口提升为固定定位钉在视口左上，宿主恢复后还原内联。 */
function selfHealMobileEntryPlacement(): void {
    if (!getDoc()) return;
    // 智能单入口：顶栏「从无到有 / 从有到塌陷」时切换入口形态。
    // 先比对目标形态与现状，交给 sync 一次性收敛，避免这里与 sync 互相递归。
    const targets = resolveMobileEntryTargets();
    const hasTopbar = Boolean(byId(MOBILE_ENTRY_ID));
    const hasBall = Boolean(byId(MOBILE_BALL_ID));
    if (targets.topbar !== hasTopbar || targets.ball !== hasBall) {
        syncMobileEntryDom();
        return;
    }
    const entry = byId(MOBILE_ENTRY_ID);
    if (!entry) { updateBallSuppression(); return; }
    const topBar = byId(MOBILE_TOPBAR_ID);

    if (mobileTopBarUsable(topBar) && topBar) placeMobileEntryInTopBar(entry, topBar);
    else placeMobileEntryFallback(entry);
    // 顶栏被重建 / 从无到有时，把观察目标重新对齐（内部有同目标短路）。
    wireMobileTopBarObserver();
    updateBallSuppression();
}

function mobileEntryFullyApplied(): boolean {
    const targets = resolveMobileEntryTargets();
    const topbarOk = !targets.topbar || Boolean(byId(MOBILE_ENTRY_ID));
    const ballOk = !targets.ball || Boolean(byId(MOBILE_BALL_ID));
    return topbarOk && ballOk;
}

/* ===== 罗盘开启与生态引导持久化（Launchpad Onboarding Persistence · Protocol v1.8.7） ===== */
const ONBOARDING_KEY = "lv_launchpad_onboarding_done";
const DESKTOP_CONVERGENCE_ONBOARDING_KEY = "lv_desktop_convergence_onboarding_done";

export function markLaunchpadOnboardingDonePermanently(): void {
    const ls = getSafeLocalStorage();
    try { ls?.setItem(ONBOARDING_KEY, "1"); } catch { /* ignore */ }
    try { ls?.setItem(DESKTOP_CONVERGENCE_ONBOARDING_KEY, "1"); } catch { /* ignore */ }
    if (getW()) {
        writeSharedSlotMirror<boolean>(SLOT_ONBOARDING_DONE, "__LV_LAUNCHPAD_ONBOARDING_DONE__", true);
    }
    try {
        lvNotify.muteDays("launchpad-convergence", 3650);
        lvNotify.muteDays("launchpad-onboarding", 3650);
        lvNotify.muteDays("launchpad", 3650);
    } catch { /* ignore */ }
}

export function isLaunchpadOnboardingDone(): boolean {
    if (getW() && readSharedSlotValue<boolean>(SLOT_ONBOARDING_DONE, "__LV_LAUNCHPAD_ONBOARDING_DONE__")) {
        return true;
    }
    const ls = getSafeLocalStorage();
    if (ls) {
        try {
            if (ls.getItem(DESKTOP_CONVERGENCE_ONBOARDING_KEY) === "1" || ls.getItem(ONBOARDING_KEY) === "1") {
                return true;
            }
        } catch { /* ignore */ }
    }
    try {
        if (lvNotify.isCategoryMuted("launchpad-convergence") || lvNotify.isCategoryMuted("launchpad-onboarding") || lvNotify.isCategoryMuted("launchpad")) {
            return true;
        }
    } catch { /* ignore */ }
    return false;
}

function maybeShowOnboardingCard(): void {
    if (!getDoc() || isLaunchpadOnboardingDone()) return;
    const items = getLaunchpadHub().getItems();
    if (items.length < 3) return;
    void loadLvKitChunk(CK_CMP).then((c) => c.maybeShowOnboardingCard?.()).catch(() => {});
}

/* ===== 睡前日报定时提醒（Protocol v1.7）：22:30 且今日有活动时一次性卡片 ===== */
const BEDLINE_FORCE_KEY = "lv_launchpad_bedline_force"; // 测试钩子：强制阈值 hh:mm

export function bedlineDue(now: Date): boolean {
    let threshold = "22:30";
    try {
        if (typeof localStorage !== "undefined") {
            const forced = localStorage.getItem(BEDLINE_FORCE_KEY);
            if (forced && /^\d{2}:\d{2}$/.test(forced)) threshold = forced;
        }
    } catch { /* ignore */ }
    const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    return hhmm >= threshold;
}

export function checkAndTriggerBedline(now = new Date()): boolean {
    if (!bedlineDue(now) || isNotifyFocusActive()) return false;
    return Boolean(getInitializedChunkSync(CK_CMP)?.checkAndTriggerBedline?.(now));
}

function maybeStartBedlineReminder(): void {
    if (!getW()) return;
    if (readSharedSlotValue<boolean>(SLOT_BEDLINE_TICKER, "__LV_BEDLINE_TICKER__")) return;
    writeSharedSlotMirror<boolean>(SLOT_BEDLINE_TICKER, "__LV_BEDLINE_TICKER__", true);
    writeSharedSlotMirror<(() => void) | null>(SLOT_BEDLINE_TICKER_OFF, "__LV_BEDLINE_TICKER_OFF__", lvTicker.onMinute("lv-launchpad", (now) => {
        if (bedlineDue(now) && !isNotifyFocusActive()) {
            runWithCompassChunk((c) => c.checkAndTriggerBedline?.(now));
        }
    }));
}

function stopBedlineReminder(): void {
    if (!getW()) return;
    try { readSharedSlotValue<(() => void) | null>(SLOT_BEDLINE_TICKER_OFF, "__LV_BEDLINE_TICKER_OFF__")?.(); } catch { /* ignore */ }
    writeSharedSlotMirror<(() => void) | null>(SLOT_BEDLINE_TICKER_OFF, "__LV_BEDLINE_TICKER_OFF__", null);
    writeSharedSlotMirror<boolean>(SLOT_BEDLINE_TICKER, "__LV_BEDLINE_TICKER__", false);
}

function cleanupSharedLaunchpadTickerIfIdle(): void {
    if (!getW()) return;
    if (getSharedDesktopEntryOwners().size > 0 || getSharedMobileEntryOwners().size > 0) return;
    stopBedlineReminder();
    try { readSharedSlotValue<(() => void) | null>(SLOT_ACTIVITY_TICKER_OFF, "__LV_ACTIVITY_TICKER_OFF__")?.(); } catch { /* ignore */ }
    writeSharedSlotMirror<(() => void) | null>(SLOT_ACTIVITY_TICKER_OFF, "__LV_ACTIVITY_TICKER_OFF__", null);
}

const getSharedMobileEntryOwners = (): Set<string> => sharedSlotWin<Set<string>>(SLOT_MOBILE_OWNERS, "__LV_MOBILE_ENTRY_OWNERS__", () => new Set<string>());
let mobileTopBarObserver: MutationObserver | null = null;
let mobileTopBarObserverTarget: HTMLElement | null = null;

/**
 * 顶栏观察器：顶栏已存在时观察其子树 / 属性（塌陷自愈）；
 * 顶栏尚未创建时观察 document.body 全树，等 `#mobileTopBar` 出现后把入口迁入顶栏，
 * 随后切回顶栏局部观察，避免长期监听正文 DOM。
 */
function wireMobileTopBarObserver(): void {
    if (!getDoc() || !isMobileFrontend() || typeof MutationObserver === "undefined") return;
    const topBar = byId(MOBILE_TOPBAR_ID);
    const target: HTMLElement = topBar || getDoc().body;
    if (!target) return;
    if (mobileTopBarObserver && mobileTopBarObserverTarget === target) return;
    if (getW() && readSharedSlotValue<MutationObserver>(SLOT_MOBILE_TOPBAR_OBS, "__LV_MOBILE_TOPBAR_OBS__")) {
        // 共享 window 上已有其他模块实例的观察器：不重复注册，由其统一驱动 DOM 同步。
        if (!mobileTopBarObserver) return;
    }

    try { mobileTopBarObserver?.disconnect(); } catch { /* ignore */ }
    const bag = getLaunchpadRuntimeBag();
    const observedTarget = target;
    const observer = new MutationObserver(() => {
        if (bag.mobileTopBarDebounceTimer != null || getSharedMobileEntryOwners().size === 0) return;
        // body 兜底观察阶段：顶栏还没出现且入口已在 body 上时无需任何动作，避免编辑期空转。
        if (observedTarget === getDoc().body && !byId(MOBILE_TOPBAR_ID) && byId(MOBILE_ENTRY_ID)) return;
        bag.mobileTopBarDebounceTimer = getW().setTimeout(() => {
            bag.mobileTopBarDebounceTimer = null;
            if (getSharedMobileEntryOwners().size === 0) return;
            writeSharedSlotMirror<number>(SLOT_MOBILE_TOPBAR_UNFIT, TOPBAR_UNFIT, 0);
            if (!byId(MOBILE_ENTRY_ID)) {
                syncMobileEntryDom();
            } else {
                selfHealMobileEntryPlacement();
            }
            // 顶栏出现（或已换成新节点）后，把观察目标从 body 切回顶栏。
            if (byId(MOBILE_TOPBAR_ID)) wireMobileTopBarObserver();
        }, 120);
    });

    try {
        observer.observe(observedTarget, observedTarget === getDoc().body
            ? { childList: true, subtree: true }
            : { childList: true, attributes: true, attributeFilter: ["class", "style"] });
        mobileTopBarObserver = observer;
        mobileTopBarObserverTarget = observedTarget;
        if (getW()) writeSharedSlotMirror<MutationObserver>(SLOT_MOBILE_TOPBAR_OBS, "__LV_MOBILE_TOPBAR_OBS__", observer);
    } catch { /* ignore */ }
}

/* 移动入口塌陷自愈哨兵：共享 window 单例定时器，8 仓模块实例共用一个 */
const getMobileEntryReconcilers = (): Set<() => void> => sharedSlotWin<Set<() => void>>(SLOT_MOBILE_RECON, ENTRY_RECONCILERS, () => new Set<() => void>());
let mobileEntryHealTimer: number | null = null;
function startMobileEntryHealSentinel(): void {
    if (!getW()) return;
    if (readSharedSlotValue<number>(SLOT_MOBILE_ENTRY_HEAL, ENTRY_HEAL) || mobileEntryHealTimer) return;
    if (!isFn(getW().setInterval) || !isFn(getW().clearInterval)) return;
    mobileEntryHealTimer = Number(getW().setInterval(() => {
        try {
            if (getDoc() && getDoc().hidden) return; // 页面隐藏失焦时杜绝空转开销
            const reconcile = getMobileEntryReconcilers().values().next().value;
            if (!reconcile) { stopMobileEntryHealSentinel(); return; }
            writeSharedSlotMirror<number>(SLOT_MOBILE_TOPBAR_UNFIT, TOPBAR_UNFIT, 0);
            reconcile();
        } catch { /* ignore */ }
    }, 30000));
    writeSharedSlotMirror<number>(SLOT_MOBILE_ENTRY_HEAL, ENTRY_HEAL, mobileEntryHealTimer);
}
function stopSharedWinTimer(slot: string, key: string, timer: number | null): null {
    if (!getW()) return null;
    if (timer) { try { clearInterval(timer); } catch { /* ignore */ } }
    const shared = readSharedSlotValue<number>(slot, key);
    if (shared) { try { getW().clearInterval(shared); } catch { /* ignore */ } }
    clearSharedSlotMirror(slot, key);
    return null;
}
function stopMobileEntryHealSentinel(): void {
    mobileEntryHealTimer = stopSharedWinTimer(SLOT_MOBILE_ENTRY_HEAL, ENTRY_HEAL, mobileEntryHealTimer);
}

const clrTimerArr = (arr: number[]) => { arr.forEach((t) => { try { clearTimeout(t); } catch { /* ignore */ } }); arr.length = 0; };
const clrWinTimer = (id: any) => { if (id != null) try { clearTimeout(id); } catch { /* ignore */ } };

function ensureMobileEntry(): MobileEntryCleanup {
    if (!getDoc() || isIsolatedSettingsOrChildWindow() || !getLvEcosystemToggles().launchpad) return () => {};
    ensureStyles();
    if (!isMobileFrontend()) return () => {};

    const owners = getSharedMobileEntryOwners();
    const owner = `owner_${Date.now()}_${rid(8)}`;
    const reconcile = () => { try { selfHealMobileEntryPlacement(); } catch { /* ignore */ } };
    owners.add(owner);
    getMobileEntryReconcilers().add(reconcile);
    writeSharedSlotMirror<number>(SLOT_MOBILE_TOPBAR_UNFIT, TOPBAR_UNFIT, 0);
    const firstOwner = owners.size === 1;
    clrTimerArr(mobileEntryRetryTimers);
    syncMobileEntryDom();
    if (firstOwner) {
        wireMobileSuppression();
        wireMobileTopBarObserver();
        wireViewportWatch();
        startMobileEntryHealSentinel();
        maybeStartBedlineReminder();
    }
    if (!mobileEntryFullyApplied()) {
        for (const delay of [800, 1500, 4000, 10000]) {
            mobileEntryRetryTimers.push(getW().setTimeout(() => {
                if (getSharedMobileEntryOwners().size > 0 && !mobileEntryFullyApplied()) syncMobileEntryDom();
            }, delay));
        }
    }
    return () => {
        owners.delete(owner);
        getMobileEntryReconcilers().delete(reconcile);
        clrTimerArr(mobileEntryRetryTimers);
        if (owners.size > 0) {
            writeSharedSlotMirror<number>(SLOT_MOBILE_TOPBAR_UNFIT, TOPBAR_UNFIT, 0);
            syncMobileEntryDom();
            return;
        }
        stopMobileEntryHealSentinel();
        try {
            mobileTopBarObserver?.disconnect();
            if (getW()) {
                readSharedSlotValue<MutationObserver>(SLOT_MOBILE_TOPBAR_OBS, "__LV_MOBILE_TOPBAR_OBS__")?.disconnect?.();
                clearSharedSlotMirror(SLOT_MOBILE_TOPBAR_OBS, "__LV_MOBILE_TOPBAR_OBS__");
            }
        } catch { /* ignore */ }
        mobileTopBarObserver = null;
        mobileTopBarObserverTarget = null;
        const bag = getLaunchpadRuntimeBag();
        clrWinTimer(bag.mobileTopBarDebounceTimer); bag.mobileTopBarDebounceTimer = null;
        if (isArr(bag.mobileSyncRetryTimers)) clrTimerArr(bag.mobileSyncRetryTimers);
        clrWinTimer(mobileEntryDebounceTimer); mobileEntryDebounceTimer = null;
        clrWinTimer(bag.ballIdleTimer); bag.ballIdleTimer = undefined;
        unwireMobileSuppression();
        unwireViewportWatch();
        cleanupSharedLaunchpadTickerIfIdle();
        bag.ballCurrentPos = undefined;
        try { byId(MOBILE_ENTRY_ID)?.remove(); byId(MOBILE_BALL_ID)?.remove(); } catch { /* ignore */ }
    };
}

/* ===== 桌面端小驴罗盘顶栏收敛入口（Desktop TopBar Entry · Protocol v1.7） ===== */
function getSharedDesktopEntryOwners(): Set<string> {
    return sharedSlotWin<Set<string>>(SLOT_DESKTOP_OWNERS, "__LV_DESKTOP_ENTRY_OWNERS__", () => new Set<string>());
}
const desktopEntryRetryTimers: number[] = [];

const SIYUAN_NATIVE_BUTTON_IDS = new Set([
    "barSearch", "barSync", "barBack", "barForward",
    "barDockL", "barDockR", "barDockB", "barSetting", "barSettings",
    "barHelp", "barHistory", "barMode", "drag", "windowControls",
    "barMainMenu", "barWorkspace", "barExit"
]);

function findPluginTopBarElementInToolbar(item: LvLaunchpadItem): HTMLElement | null {
    if (!getDoc()) return null;
    const toolbar = byId("toolbar");
    if (!toolbar) return null;

    if (item.topBarElement && (item.topBarElement as HTMLElement).isConnected) {
        return item.topBarElement;
    }

    if (!isFn(toolbar.querySelectorAll)) {
        return null;
    }

    try {
        // O(1) 直查：优先使用已挂接的 plugin_<id> / data-plugin-id，避免启动期遍历 toolbar 与读取 innerHTML。
        if (item.id && isFn(toolbar.querySelector)) {
            const idEsc = String(item.id).replace(/["\\]/g, "\\$&");
            const direct = toolbar.querySelector(
                `#plugin_${idEsc}, [id^="plugin_${idEsc}_"], [id^="plugin_${idEsc}:"], [data-plugin-id="${idEsc}"]`
            ) as HTMLElement | null;
            if (direct && direct.id !== DESKTOP_ENTRY_ID) return direct;
        }
        const candidates = Array.from(qsa(toolbar,".toolbar__item, button"));
        for (const el of candidates) {
            if (!el || el.id === DESKTOP_ENTRY_ID) continue;

            if (el.id && SIYUAN_NATIVE_BUTTON_IDS.has(el.id)) continue;

            if (el.closest && isFn(el.closest) &&
                (el.closest(".toolbar__window") || el.closest(WIN_CONTROLS) || el.hasAttribute("data-window-topbar-entry"))) {
                continue;
            }
            if (el.classList && isFn(el.classList.contains)) {
                if (el.classList.contains("toolbar__item--drag") || el.classList.contains("toolbar__window-control")) {
                    continue;
                }
            }

            if (el.id === item.id || (isFn(el.getAttribute) && getAttr(el,"data-plugin-id") === item.id)) {
                return el;
            }

            const ariaLabel = (isFn(el.getAttribute) ? getAttr(el,"aria-label") : "") || "";
            const title = (isFn(el.getAttribute) ? getAttr(el,"title") : "") || "";

            if (item.fullName && (ariaLabel.includes(item.fullName) || title.includes(item.fullName))) {
                return el;
            }

            if (item.name && (ariaLabel.includes(item.name) || title.includes(item.name))) {
                if (item.svgIcon) {
                    const useEl = isFn(el.querySelector) ? qs(el,"use") : null;
                    const href = (useEl && isFn(useEl.getAttribute))
                        ? (getAttr(useEl,"xlink:href") || getAttr(useEl,"href") || "")
                        : "";
                    if (href && href.includes(item.svgIcon)) {
                        return el;
                    }
                    if (isStr(el.innerHTML) && el.innerHTML.includes(item.svgIcon)) {
                        return el;
                    }
                }
            }
        }
    } catch { /* ignore */ }
    return null;
}

function maybeShowDesktopConvergenceOnboarding(itemCount: number): void {
    if (!getDoc() || isLaunchpadOnboardingDone()) return;
    void loadLvKitChunk(CK_CMP).then((c) => c.maybeShowDesktopConvergenceOnboarding?.(itemCount)).catch(() => {});
}

const STARTUP_TOPBAR_COALESCE_MS = 500;

export function scheduleTopBarConvergence(delayMs = 80): void {
    if (!getW() || !getDoc() || isMobileFrontend() || !isFn(getW().setTimeout)) return;
    const prev = readSharedSlotValue<number | null>(SLOT_TOPBAR_TIMER, "__LV_TOPBAR_CONVERGENCE_TIMER__");
    if (prev !== undefined && prev !== null) {
        getW().clearTimeout(prev);
    }
    writeSharedSlotMirror<number | null>(SLOT_TOPBAR_TIMER, "__LV_TOPBAR_CONVERGENCE_TIMER__", getW().setTimeout(() => {
        writeSharedSlotMirror<number | null>(SLOT_TOPBAR_TIMER, "__LV_TOPBAR_CONVERGENCE_TIMER__", null);
        syncTopBarConvergence();
    }, delayMs));
}

let mobileEntryDebounceTimer: number | null = null;
export function scheduleMobileEntryDom(delayMs = 35): void {
    if (!getW() || !getDoc() || !isMobileFrontend() || !isFn(getW().setTimeout)) return;
    if (mobileEntryDebounceTimer !== null) {
        getW().clearTimeout(mobileEntryDebounceTimer);
    }
    mobileEntryDebounceTimer = getW().setTimeout(() => {
        mobileEntryDebounceTimer = null;
        syncMobileEntryDom();
    }, delayMs);
}

const DESKTOP_RIGHT_ANCHOR_SELECTOR = "#barMore, #barSetting, #barSettings, #barHelp, #barMode, #barExit, #windowControls";

function findDesktopRightAnchor(toolbar: HTMLElement): HTMLElement | null {
    if (!toolbar || !isFn(toolbar.querySelector)) return null;
    try {
        const candidates = DESKTOP_RIGHT_ANCHOR_SELECTOR.split(",").map((s) => s.trim());
        for (const sel of candidates) {
            const el = qs(toolbar,sel);
            if (el && el.parentElement === toolbar) return el;
        }
    } catch { /* ignore */ }
    return null;
}

export function syncTopBarConvergence(opts?: { ignoreHysteresis?: boolean }): void {
    if (!getDoc() || isMobileFrontend()) return;
    if (getLvEcosystemToggles().launchpad === false) {
        restoreTopBarConvergence();
        return;
    }
    try {
        const hub = getLaunchpadHub();
        const items = hub.getItems();
        const activeItems = items.filter(it => it.state !== "hidden");

        const hasAnyRegistered = items.length >= 1;
        const hasAnyActive = activeItems.length >= 1;
        const singleActive = activeItems.length === 1 ? activeItems[0]! : null;
        const singleItem = singleActive ? items.find((it) => it.id === singleActive.id) : null;
        const singleNativeEl = singleItem?.topBarElement as HTMLElement | null | undefined;
        const singleHasNative = Boolean(singleNativeEl && singleNativeEl.isConnected !== false && String((singleNativeEl as HTMLElement).style?.display ?? "") !== "none");
        const nowTs = Date.now();
        if (hasAnyRegistered) lastCompassActiveAtLeastTwoAt = nowTs;
        const needShowCompass = singleActive ? !singleHasNative : (hasAnyRegistered || (!opts?.ignoreHysteresis && (nowTs - lastCompassActiveAtLeastTwoAt < 6000)));
        // N=1 隐形轻壳：保留该插件原生顶栏图标，不抢收、不收敛；仅在无原生按钮时以单入口直接直达。
        const needConverge = singleActive ? false : hasAnyActive;

        const compassBtn = byId(DESKTOP_ENTRY_ID);
        if (compassBtn && isObj(compassBtn) && "style" in compassBtn && compassBtn.style) {

            const toolbar = byId("toolbar");
            if (toolbar && compassBtn.parentElement === toolbar && isFn(toolbar.querySelector)) {
                ensureCompassOnRightSide(toolbar, compassBtn);
            }
            const nextDisplay = needShowCompass ? "inline-flex" : "none";
            if (compassBtn.style.display !== nextDisplay) {
                compassBtn.style.display = nextDisplay;
            }
            refreshEntryBadgeDot();
            if (activeItems.length >= 2) {
                maybeShowDesktopConvergenceOnboarding(activeItems.length);
            }
        }

        const managedItems = items.filter(it => isConvergencePluginId(it.id));
        if (items.length >= 2) wireDesktopToolbarObserver();
        if (managedItems.length === 0) {
            restoreTopBarConvergence();
            return;
        }
        ensureTopBarConvergenceStyle();
        try {
            const toolbarEl = byId("toolbar");
            toolbarEl?.setAttribute?.(TOPBAR_CONVERGENCE_SCOPE_ATTR, "1");
        } catch { /* ignore */ }

        for (const item of managedItems) {
            let el = item.topBarElement;
            const connected = el && (el as HTMLElement).isConnected !== false;
            if ((!el || !connected) && isFn(getDoc().getElementById)) {
                const found = findPluginTopBarElementInToolbar(item);
                if (found) {
                    el = found;
                    item.topBarElement = found;
                }
            }
            if (!el || !isObj(el) || !("style" in el) || !el.style) continue;
            if (!isAllowedTopBarElementId((el as HTMLElement).id, item.id)) continue;
            const isPinned = needConverge ? item.state === "pinned" : item.state !== "hidden";
            applyTopBarConvergenceElement(el as HTMLElement, isPinned);
        }
    } catch (err) {
        console.warn("[LvLaunchpad]", err);
    }
}

const TOPBAR_CONVERGENCE_STYLE_ID = "lv-topbar-convergence-style";
const TOPBAR_CONVERGENCE_SCOPE_ATTR = "data-lv-topbar-converging";
const TOPBAR_MANAGED_ATTR = "data-lv-convergence-managed";
const TOPBAR_PREV_DISPLAY_ATTR = "data-lv-conv-prev-display";
const TOPBAR_PREV_PINNED_ATTR = "data-lv-conv-prev-pinned";
const TOPBAR_PREV_PINNED_ABSENT = "lv-topbar-pinned-absent";
const TOPBAR_PREV_DISPLAY_NONE = "lv-topbar-display-none";

function isConvergencePluginId(id: unknown): boolean {
    const raw = String(id ?? "").trim();
    if (!raw) return false;
    return (LV_ECOSYSTEM_PLUGIN_IDS as readonly string[]).includes(raw);
}

function isAllowedTopBarElementId(elId: string | undefined | null, pluginId: string): boolean {
    const id = String(elId ?? "").trim();
    if (!id || !isConvergencePluginId(pluginId)) return false;
    const base = `plugin_${pluginId}`;
    return id === base || id.startsWith(`${base}_`) || id.startsWith(`${base}:`);
}

function getTopBarConvergenceSelector(): string {
    const ids = (LV_ECOSYSTEM_PLUGIN_IDS as readonly string[]).flatMap((id) => {
        const base = `plugin_${id}`;
        return [`[id="${base}"]`, `[id^="${base}_"]`, `[id^="${base}:"]`];
    });
    return `#toolbar[${TOPBAR_CONVERGENCE_SCOPE_ATTR}="1"] > :is(${ids.join(",")})[${TOPBAR_MANAGED_ATTR}="true"]:not([data-lv-pinned="true"]){display:none !important;}`;
}

function ensureTopBarConvergenceStyle(): void {
    if (!getDoc()) return;
    try {
        let styleEl = byId(TOPBAR_CONVERGENCE_STYLE_ID) as HTMLStyleElement | null;
        if (!styleEl) {
            styleEl = mk(getDoc(),"style") as HTMLStyleElement;
            styleEl.id = TOPBAR_CONVERGENCE_STYLE_ID;
            styleEl.setAttribute?.(TOPBAR_MANAGED_ATTR, "style");
            (getDoc().head || getDoc().documentElement)?.appendChild?.(styleEl);
        }
        const css = getTopBarConvergenceSelector();
        if (styleEl.textContent !== css) styleEl.textContent = css;
    } catch { /* ignore */ }
}

function readTopBarAttr(el: HTMLElement, name: string): string | null {
    try {
        return isFn(el.getAttribute) ? getAttr(el,name) : ((el as any)[name] ?? null);
    } catch { return null; }
}
function writeTopBarAttr(el: HTMLElement, name: string, value: string): void {
    try {
        if (isFn(el.setAttribute)) setAttr(el,name, value);
        else (el as any)[name] = value;
    } catch { /* ignore */ }
}
function removeTopBarAttr(el: HTMLElement, name: string): void {
    try {
        if (isFn(el.removeAttribute)) el.removeAttribute(name);
        else delete (el as any)[name];
    } catch { /* ignore */ }
}
function hasTopBarAttr(el: HTMLElement, name: string): boolean {
    try {
        return isFn(el.hasAttribute) ? el.hasAttribute(name) : Object.prototype.hasOwnProperty.call(el, name);
    } catch { return false; }
}

function applyTopBarConvergenceElement(el: HTMLElement, isPinned: boolean): void {
    // KIT-01 返工：无论本次是否 pinned，首次接管都记录原 data-lv-pinned，restore 才能保真。
    if (!hasTopBarAttr(el, TOPBAR_PREV_PINNED_ATTR)) {
        const hadPinned = hasTopBarAttr(el, "data-lv-pinned");
        writeTopBarAttr(el, TOPBAR_PREV_PINNED_ATTR, hadPinned ? String(readTopBarAttr(el, "data-lv-pinned") ?? "true") : TOPBAR_PREV_PINNED_ABSENT);
    }
    if (!hasTopBarAttr(el, TOPBAR_PREV_DISPLAY_ATTR)) {
        const prev = String(el.style.display ?? "");
        writeTopBarAttr(el, TOPBAR_PREV_DISPLAY_ATTR, prev === "none" ? TOPBAR_PREV_DISPLAY_NONE : prev);
    }
    const prevRaw = readTopBarAttr(el, TOPBAR_PREV_DISPLAY_ATTR);
    const originalDisplay = prevRaw === TOPBAR_PREV_DISPLAY_NONE ? "none" : String(prevRaw ?? "");
    const targetDisplay = isPinned ? (originalDisplay === "none" ? "" : originalDisplay) : "none";
    if (el.style.display !== targetDisplay) el.style.display = targetDisplay;
    writeTopBarAttr(el, TOPBAR_MANAGED_ATTR, "true");
    if (isPinned) {
        if (readTopBarAttr(el, "data-lv-pinned") !== "true") writeTopBarAttr(el, "data-lv-pinned", "true");
    } else if (hasTopBarAttr(el, "data-lv-pinned")) {
        removeTopBarAttr(el, "data-lv-pinned");
    }
}

function restoreTopBarConvergenceElement(el: HTMLElement): void {
    if (!el || !el.style) return;
    // KIT-01 返工：仅恢复真正被本套件接管的元素；未接管元素的外部 data-lv-pinned 绝不触碰，重复 restore 幂等。
    const managed = readTopBarAttr(el, TOPBAR_MANAGED_ATTR) === "true";
    const hasPrevDisplay = hasTopBarAttr(el, TOPBAR_PREV_DISPLAY_ATTR);
    const hasPrevPinned = hasTopBarAttr(el, TOPBAR_PREV_PINNED_ATTR);
    if (!managed && !hasPrevDisplay && !hasPrevPinned) return;
    if (hasPrevDisplay) {
        const prevRaw = readTopBarAttr(el, TOPBAR_PREV_DISPLAY_ATTR);
        if (prevRaw !== null) {
            const originalDisplay = prevRaw === TOPBAR_PREV_DISPLAY_NONE ? "none" : prevRaw;
            try {
                if (!originalDisplay && isFn((el.style as any).removeProperty)) (el.style as any).removeProperty("display");
                else el.style.display = originalDisplay;
            } catch { /* ignore */ }
        }
    }
    if (hasPrevPinned) {
        const prevPinned = readTopBarAttr(el, TOPBAR_PREV_PINNED_ATTR);
        if (prevPinned === TOPBAR_PREV_PINNED_ABSENT) removeTopBarAttr(el, "data-lv-pinned");
        else if (prevPinned !== null) writeTopBarAttr(el, "data-lv-pinned", prevPinned);
    }
    removeTopBarAttr(el, TOPBAR_MANAGED_ATTR);
    removeTopBarAttr(el, TOPBAR_PREV_DISPLAY_ATTR);
    removeTopBarAttr(el, TOPBAR_PREV_PINNED_ATTR);
}

/**
 * KIT-01 返工：外部（如闪卡直连复习开关）在收敛接管期间直接改写 display/data-lv-pinned 后，
 * 调用本 helper 刷新 restore 基线；未接管元素 no-op，不影响外部 data-lv-pinned。
 */
export function refreshTopBarConvergenceBaseline(el: HTMLElement | null | undefined): void {
    if (!el || !isObj(el) || !("style" in el) || !el.style) return;
    const tracked = readTopBarAttr(el, TOPBAR_MANAGED_ATTR) === "true"
        || hasTopBarAttr(el, TOPBAR_PREV_DISPLAY_ATTR)
        || hasTopBarAttr(el, TOPBAR_PREV_PINNED_ATTR);
    if (!tracked) return;
    const currentDisplay = String(el.style.display ?? "");
    writeTopBarAttr(el, TOPBAR_PREV_DISPLAY_ATTR, currentDisplay === "none" ? TOPBAR_PREV_DISPLAY_NONE : currentDisplay);
    if (hasTopBarAttr(el, "data-lv-pinned")) {
        writeTopBarAttr(el, TOPBAR_PREV_PINNED_ATTR, String(readTopBarAttr(el, "data-lv-pinned") ?? "true"));
    } else {
        writeTopBarAttr(el, TOPBAR_PREV_PINNED_ATTR, TOPBAR_PREV_PINNED_ABSENT);
    }
}

/** KIT-01：关闭罗盘总入口 / 最后 owner 退出时恢复所有被接管的 8 插件顶栏按钮。 */
export function restoreTopBarConvergence(): void {
    try {
        const w = getW();
        if (w) {
            const prev = readSharedSlotValue<number | null>(SLOT_TOPBAR_TIMER, "__LV_TOPBAR_CONVERGENCE_TIMER__");
            if (prev !== undefined && prev !== null) {
                w.clearTimeout?.(prev);
                writeSharedSlotMirror<number | null>(SLOT_TOPBAR_TIMER, "__LV_TOPBAR_CONVERGENCE_TIMER__", null);
            }
        }
    } catch { /* ignore */ }
    if (getDoc()) {
        try {
            const toolbar = byId("toolbar");
            toolbar?.removeAttribute?.(TOPBAR_CONVERGENCE_SCOPE_ATTR);
            const nodes = isFn(getDoc().querySelectorAll)
                ? Array.from(qsa(getDoc(),`[${TOPBAR_MANAGED_ATTR}="true"]`))
                : [];
            const seen = new Set<HTMLElement>();
            for (const el of nodes) {
                if (seen.has(el)) continue;
                seen.add(el);
                restoreTopBarConvergenceElement(el);
            }
            try {
                const registry = getSharedLaunchpadRegistry();
                for (const item of registry.values()) {
                    const el = item?.topBarElement as HTMLElement | undefined;
                    if (el && !seen.has(el)) { seen.add(el); restoreTopBarConvergenceElement(el); }
                }
            } catch { /* ignore */ }
            byId(TOPBAR_CONVERGENCE_STYLE_ID)?.remove?.();
        } catch { /* ignore */ }
    }
}

let lastCompassMoveAt = 0;
let lastCompassRebuildAt = 0;
let lastCompassActiveAtLeastTwoAt = 0;

export function resetTopBarConvergenceHysteresis(): void {
    lastCompassActiveAtLeastTwoAt = 0;
    lastCompassMoveAt = 0;
    lastCompassRebuildAt = 0;
}

export function resetLaunchpadRegistryForTesting(): void {
    launchpadRegistry.clear();
    if (getW() && (getW() as any).__LV_LAUNCHPAD_REGISTRY__) {
        try { (getW() as any).__LV_LAUNCHPAD_REGISTRY__.clear(); } catch { /* ignore */ }
    }
    resetTopBarConvergenceHysteresis();
}

function placeCompassInRightZone(toolbar: HTMLElement, btn: HTMLElement): void {
    if (!toolbar || !btn) return;

    const barMore = qs(toolbar,"#barMore");
    if (barMore && barMore.parentElement === toolbar && barMore !== btn) {
        if (isFn(barMore.after)) {
            barMore.after(btn);
            return;
        }
        if (barMore.nextSibling) {
            toolbar.insertBefore(btn, barMore.nextSibling);
            return;
        }
        toolbar.insertBefore(btn, barMore);
        return;
    }
    try {
        const anchor = findDesktopRightAnchor(toolbar);
        if (anchor && anchor.parentElement === toolbar && anchor !== btn) {
            toolbar.insertBefore(btn, anchor);
            return;
        }
    } catch { /* ignore */ }
    const winCtrl = qs(toolbar,WIN_CONTROLS);
    if (winCtrl && winCtrl.parentElement === toolbar && winCtrl !== btn) {
        toolbar.insertBefore(btn, winCtrl);
        return;
    }
    toolbar.appendChild(btn);
}

function ensureCompassOnRightSide(toolbar: HTMLElement, btn: HTMLElement): void {
    try {
        if (!btn || btn.parentElement !== toolbar) return;
        const children = Array.from(toolbar.children || []);
        const dragIdx = children.findIndex((c) => c.id === "drag");
        const btnIdx = children.indexOf(btn);

        if (dragIdx !== -1 && btnIdx > dragIdx) {
            return;
        }

        if (btnIdx === -1 || (dragIdx !== -1 && btnIdx < dragIdx)) {
            const now = Date.now();
            if (now - lastCompassMoveAt < 600) return;
            lastCompassMoveAt = now;
            placeCompassInRightZone(toolbar, btn);
        }
    } catch { /* ignore */ }
}

const DESKTOP_POPOVER_ID = "lv-desktop-launchpad-popover";

function syncEntryOpenState(open: boolean): void {
    if (!getDoc() || !isFn(getDoc().getElementById)) return;
    for (const entryId of [DESKTOP_ENTRY_ID, MOBILE_ENTRY_ID]) {
        try {
            const btn = byId(entryId);
            if (!btn) continue;
            if (isFn(btn.setAttribute)) setAttr(btn,"aria-expanded", open ? "true" : "false");
            if (btn.classList && isFn(btn.classList.toggle)) btn.classList.toggle("lv-entry-open", open);
        } catch { /* ignore */ }
    }
}

export function isDesktopPopoverOpen(): boolean {
    if (!getDoc()) return false;
    const el = byId(DESKTOP_POPOVER_ID);
    return Boolean(el && !el.classList?.contains?.("lv-popover-closing"));
}

export function closeDesktopLaunchpadPopover(immediate = false): void {
    if (!getDoc()) return;
    const c = getInitializedChunkSync(CK_CMP);
    if (c?.closeDesktopLaunchpadPopover) { c.closeDesktopLaunchpadPopover(immediate); return; }
    try { lvSurfaceStack.pop("lv-desktop-launchpad-popover"); } catch { /* ignore */ }
    syncEntryOpenState(false);
    try { byId(DESKTOP_POPOVER_ID)?.remove(); } catch { /* ignore */ }
}

export interface LvPopoverBuildOptions {
    view?: "grid" | "list";
    focusedIndex?: number;
    showPrefDrawer?: boolean;
    showInboxDrawer?: boolean;
    inboxFilter?: "all" | "unread" | "alert" | "siyuan";
    actionLimit?: number | "all";
    recentIds?: string[];
    allItems?: ReadonlyArray<LvLaunchpadItem & { state: "pinned" | "docked" | "hidden" }>;
    todaySummary?: LvTodaySummary;
}

export function getTodaySummary(items: ReadonlyArray<LvLaunchpadItem & { state?: "pinned" | "docked" | "hidden" }>): LvTodaySummary {
    return getInitializedChunkSync(CK_CMP)?.getTodaySummary?.(items) ?? { date: getTodayKey(), metrics: [], allDone: false };
}

export function toggleDesktopLaunchpadPopover(anchorEl?: HTMLElement | null): void {
    if (isDesktopPopoverOpen()) {
        closeDesktopLaunchpadPopover();
    } else {
        openDesktopLaunchpadPopover(anchorEl);
    }
}

function tryDirectSingleLaunchpadItem(): boolean {
    try {
        const active = getLaunchpadHub().getItems().filter((it) => it && it.state !== "hidden");
        if (active.length !== 1) return false;
        const single = active[0]!;
        if (isDesktopPopoverOpen()) closeDesktopLaunchpadPopover();
        const res: any = single.onClick?.();
        if (res && typeof res.catch === "function") {
            res.catch((err: unknown) => { try { console.warn("[LvLaunchpad]", err); } catch { /* ignore */ } });
        }
        return true;
    } catch (err) {
        try { console.warn("[LvLaunchpad]", err); } catch { /* ignore */ }
        return false;
    }
}

function wireDesktopGlobalHotkey(): void {
    const bag = getLaunchpadRuntimeBag();
    if (bag.desktopGlobalHotkeyWired || !hasWindowEvents()) return;
    bag.desktopGlobalHotkeyWired = true;
    bag.desktopGlobalHotkeyHandler = (e: KeyboardEvent) => {
        if (!e || e.metaKey || isMobileFrontend()) return;
        // 已被宿主或前置处理器消费（如思源原生快捷键）时不再二次触发，
        // 否则 Ctrl+Alt+Shift+K 会「秒开秒关」。
        if (e.defaultPrevented) return;
        const k = e.key?.toLowerCase();
        // 2026-12-13 v3：去掉裸 Alt+L —— 它会劫持思源原生「左对齐」，
        // 罗盘只保留不冲突的三键组合 Ctrl+Alt+Shift+K。
        if (e.altKey && e.ctrlKey && e.shiftKey && k === "k") {
            try { e.preventDefault(); e.stopPropagation(); } catch { /* ignore */ }
            toggleDesktopLaunchpadPopover();
        }
    };
    on(getW(),"keydown", bag.desktopGlobalHotkeyHandler);
}

function insertDesktopEntryButton(toolbar: HTMLElement, btn: HTMLElement): void {
    if (!toolbar || !btn) return;

    const drag = qs(toolbar,"#drag");
    const barMore = qs(toolbar,"#barMore");
    const winCtrl = qs(toolbar,WIN_CONTROLS);
    if (!drag && !barMore && !winCtrl) {
        return;
    }

    if (btn.parentElement === toolbar && btn.isConnected) {
        const children = Array.from(toolbar.children || []);
        const dragIdx = children.findIndex((c) => c.id === "drag");
        const btnIdx = children.indexOf(btn);
        if (dragIdx !== -1 && btnIdx > dragIdx) {
            return;
        }
    }

    const duplicates: HTMLElement[] = isFn(toolbar.querySelectorAll) ? Array.from(qsa(toolbar,"#" + DESKTOP_ENTRY_ID)) : [];
    if (duplicates.length > 0) {
        let kept = false;
        duplicates.forEach((el) => {
            if (!kept && (el === btn || !btn.isConnected)) {
                kept = true;
            } else {
                try { el.remove(); } catch { /* ignore */ }
            }
        });
        if (btn.isConnected && btn.parentElement === toolbar) {
            const children = Array.from(toolbar.children || []);
            const dragIdx = children.findIndex((c) => c.id === "drag");
            const btnIdx = children.indexOf(btn);
            if (dragIdx !== -1 && btnIdx > dragIdx) return;
        }
    }

    placeCompassInRightZone(toolbar, btn);
}

function buildDesktopEntryButton(forceRebuild = false): boolean {
    if (!getDoc() || isMobileFrontend() || !getLvEcosystemToggles().launchpad) return false;
    const toolbar = byId("toolbar");
    if (!toolbar) return false;
    if (byId(DESKTOP_ENTRY_ID)) { refreshEntryBadgeDot(); scheduleTopBarConvergence(80); return true; }

    if (!qs(toolbar,"#drag") && !qs(toolbar,"#barMore") && !qs(toolbar,WIN_CONTROLS)) {
        wireDesktopToolbarObserver();
        return false;
    }

    const w = getW();
    if (w) {
        if (readSharedSlotValue<boolean>(SLOT_DESKTOP_ENTRY_CREATING, "__LV_DESKTOP_ENTRY_CREATING__")) return true;
        writeSharedSlotMirror<boolean>(SLOT_DESKTOP_ENTRY_CREATING, "__LV_DESKTOP_ENTRY_CREATING__", true);
    }

    try {

        if (!forceRebuild) {
            const nowGuard = Date.now();
            if (lastCompassRebuildAt && nowGuard - lastCompassRebuildAt < 250) {
                const bag = getLaunchpadRuntimeBag();
                if (bag.compassTrailingRetryTimer === null) {
                    const scheduleFn = getW() ? getW().setTimeout : setTimeout;
                    bag.compassTrailingRetryTimer = Number(scheduleFn(() => {
                        bag.compassTrailingRetryTimer = null;
                        if (getSharedDesktopEntryOwners().size === 0) return;
                        if (!byId(DESKTOP_ENTRY_ID)) buildDesktopEntryButton();
                    }, 280));
                }
                return false;
            }
            lastCompassRebuildAt = nowGuard;
        }

        const btn = mk(getDoc(),"button");
        btn.type = "button";
        btn.id = DESKTOP_ENTRY_ID;
        btn.className = "toolbar__item ariaLabel";

        setAttr(btn,"data-location", "right");
        setAttr(btn,"aria-label", "小驴罗盘");
        setAttr(btn,"aria-haspopup", "dialog");
        setAttr(btn,"title", "小驴罗盘 · 全家桶极速直达 (左键展开 · 快捷键 1~8)");
        btn.style.position = "relative";

        const initialAllCount = getLaunchpadHub().getItems().length;
        btn.style.display = initialAllCount >= 1 ? "inline-flex" : "none";
        btn.innerHTML = entryInnerHtml("top:1px;right:1px;width:5.5px;height:5.5px");

        on(btn,"click", () => {
            if (tryDirectSingleLaunchpadItem()) return;
            toggleDesktopLaunchpadPopover(btn);
        });

        on(btn,"contextmenu", (e) => {
            e.preventDefault();
            toggleDesktopLaunchpadPopover(btn);
        });

        insertDesktopEntryButton(toolbar, btn);
        lastCompassRebuildAt = Date.now();
        refreshEntryBadgeDot();
        scheduleTopBarConvergence(80);
        if (initialAllCount >= 2) wireDesktopToolbarObserver();
        return true;
    } finally {
        if (w) writeSharedSlotMirror<boolean>(SLOT_DESKTOP_ENTRY_CREATING, "__LV_DESKTOP_ENTRY_CREATING__", false);
    }
}

let desktopToolbarObserver: MutationObserver | null = null;
let desktopThemeObserver: MutationObserver | null = null;

function wireDesktopToolbarObserver(): void {
    if (!getDoc() || isMobileFrontend()) return;
    const toolbar = byId("toolbar");
    if (!toolbar || typeof MutationObserver === "undefined") return;
    const hasWin = Boolean(getW());
    const bag = getLaunchpadRuntimeBag();

    if (!desktopToolbarObserver && !(hasWin && readSharedSlotValue<MutationObserver>(SLOT_DESKTOP_TOOLBAR_OBS, "__LV_DESKTOP_TOOLBAR_OBS__"))) {
        desktopToolbarObserver = new MutationObserver(() => {
            if (bag.desktopToolbarDebounceTimer !== null || getSharedDesktopEntryOwners().size === 0) return;
            bag.desktopToolbarDebounceTimer = getW().setTimeout(() => {
                bag.desktopToolbarDebounceTimer = null;
                if (getSharedDesktopEntryOwners().size === 0) return;
                if (!byId(DESKTOP_ENTRY_ID)) {
                    buildDesktopEntryButton();
                } else {
                    scheduleTopBarConvergence(120);
                }
            }, 150);
        });

        try {

            desktopToolbarObserver.observe(toolbar, { childList: true });
            if (hasWin) writeSharedSlotMirror<MutationObserver>(SLOT_DESKTOP_TOOLBAR_OBS, "__LV_DESKTOP_TOOLBAR_OBS__", desktopToolbarObserver);
        } catch { /* ignore */ }
    }

    if (!desktopThemeObserver && !(hasWin && readSharedSlotValue<MutationObserver>(SLOT_DESKTOP_THEME_OBS, "__LV_DESKTOP_THEME_OBS__")) && getDoc().documentElement) {
        desktopThemeObserver = new MutationObserver(() => {
            if (bag.desktopThemeDebounceTimer !== null || getSharedDesktopEntryOwners().size === 0) return;
            bag.desktopThemeDebounceTimer = getW().setTimeout(() => {
                bag.desktopThemeDebounceTimer = null;
                if (getSharedDesktopEntryOwners().size === 0) return;
                scheduleTopBarConvergence(120);
            }, 150);
        });
        try {
            desktopThemeObserver.observe(getDoc().documentElement, { attributes: true, attributeFilter: ["class", "data-theme"] });
            if (hasWin) writeSharedSlotMirror<MutationObserver>(SLOT_DESKTOP_THEME_OBS, "__LV_DESKTOP_THEME_OBS__", desktopThemeObserver);
        } catch { /* ignore */ }
    }
}

function ensureDesktopEntry(): MobileEntryCleanup {
    if (!getDoc() || isIsolatedSettingsOrChildWindow() || isMobileFrontend()) return () => {};
    ensureStyles();
    const owners = getSharedDesktopEntryOwners();
    const owner = `owner_desktop_${Date.now()}_${rid(8)}`;
    owners.add(owner);
    if (owners.size === 1) {
        clrTimerArr(desktopEntryRetryTimers);
        wireDesktopGlobalHotkey();
        buildDesktopEntryButton(true);
        if (getSharedLaunchpadRegistry().size >= 2) {
            for (const delay of [800, 2000, 5000]) {
                const sched = getW() ? getW().setTimeout : setTimeout;
                desktopEntryRetryTimers.push(Number(sched(() => {
                    if (getSharedDesktopEntryOwners().size > 0 && !byId(DESKTOP_ENTRY_ID)) buildDesktopEntryButton();
                }, delay)));
            }
        }
    } else if (!byId(DESKTOP_ENTRY_ID)) {
        buildDesktopEntryButton(true);
    } else {
        scheduleTopBarConvergence(80);
    }
    return () => {
        owners.delete(owner);
        clrTimerArr(desktopEntryRetryTimers);
        if (owners.size > 0) return;
        const w = getW() ? (getW() as any) : null;
        try {
            desktopToolbarObserver?.disconnect();
            if (w) {
                readSharedSlotValue<MutationObserver>(SLOT_DESKTOP_TOOLBAR_OBS, "__LV_DESKTOP_TOOLBAR_OBS__")?.disconnect?.();
                clearSharedSlotMirror(SLOT_DESKTOP_TOOLBAR_OBS, "__LV_DESKTOP_TOOLBAR_OBS__");
                clrWinTimer(readSharedSlotValue<number | null>(SLOT_TOPBAR_TIMER, "__LV_TOPBAR_CONVERGENCE_TIMER__"));
                writeSharedSlotMirror<number | null>(SLOT_TOPBAR_TIMER, "__LV_TOPBAR_CONVERGENCE_TIMER__", null);
            }
        } catch { /* ignore */ }
        desktopToolbarObserver = null;
        try {
            desktopThemeObserver?.disconnect();
            if (w) {
                readSharedSlotValue<MutationObserver>(SLOT_DESKTOP_THEME_OBS, "__LV_DESKTOP_THEME_OBS__")?.disconnect?.();
                clearSharedSlotMirror(SLOT_DESKTOP_THEME_OBS, "__LV_DESKTOP_THEME_OBS__");
            }
        } catch { /* ignore */ }
        desktopThemeObserver = null;
        const bag = getLaunchpadRuntimeBag();
        clrWinTimer(bag.desktopToolbarDebounceTimer); bag.desktopToolbarDebounceTimer = null;
        clrWinTimer(bag.desktopThemeDebounceTimer); bag.desktopThemeDebounceTimer = null;
        clrWinTimer(bag.compassTrailingRetryTimer); bag.compassTrailingRetryTimer = null;
        if (bag.desktopGlobalHotkeyHandler && w?.removeEventListener) off(w,"keydown", bag.desktopGlobalHotkeyHandler);
        bag.desktopGlobalHotkeyHandler = null;
        bag.desktopGlobalHotkeyWired = false;
        cleanupSharedLaunchpadTickerIfIdle();
        closeDesktopLaunchpadPopover();
        try { byId(DESKTOP_ENTRY_ID)?.remove(); } catch { /* ignore */ }
        restoreTopBarConvergence();
    };
}

/* ===== 与思源原生移动端的冲突避让：原生/插件全屏对话框打开 / 文本输入聚焦（键盘弹起）时隐藏悬浮球 ===== */

const MOBILE_OVERLAY_SELECTOR = [
    ".b3-dialog--open",
    ".b3-dialog--container",
    ".b3-dialog__container",
    "dialog[open]",
    "#lv-launchpad-sheet-mask:not(.lv-sheet-closing)",
    ".lvct-dialog-mask",
    ".lvct-sheet",
    ".sw__mobile-sheet-overlay",
    ".sw__mobile-sort-overlay",
    ".lv-peek-drawer",
].join(", ");

function isOverlayElementVisible(el: Element): boolean {

    let cur: Element | null = el;
    for (let depth = 0; cur && depth < 12; depth++, cur = cur.parentElement) {
        if (cur === getDoc().body) break;
        const htmlEl = cur as HTMLElement;
        if (htmlEl.hidden === true) return false;
        if (htmlEl.classList && isFn(htmlEl.classList.contains) && htmlEl.classList.contains("fn__none")) {
            return false;
        }
        if (htmlEl.style && htmlEl.style.display === "none") return false;
    }
    return true;
}

function isMobileTopbarEntryVisible(ignoreSuppressed = false): boolean {
    if (!getDoc()) return false;
    const entry = byId(MOBILE_ENTRY_ID);
    if (!entry || entry.isConnected === false || (!ignoreSuppressed && entry.classList?.contains?.("lv-entry-suppressed"))) return false;
    for (let cur: Element | null = entry, d = 0; cur && d < 12 && cur !== getDoc().body && cur !== getDoc().documentElement; d++, cur = cur.parentElement) {
        const h = cur as HTMLElement;
        if (h.hidden === true || h.classList?.contains?.("fn__none") || h.style?.display === "none" || h.style?.visibility === "hidden") return false;
    }
    try {
        const cs = getW() ? getW().getComputedStyle?.(entry) : null;
        if (cs && (cs.display === "none" || cs.visibility === "hidden" || cs.opacity === "0")) return false;
        const r = entry.getBoundingClientRect?.();
        if (r && (r.width <= 0 || r.height <= 0 || r.bottom <= 0 || r.top >= (getW()?.innerHeight || 844) || r.right <= 0 || r.left >= (getW()?.innerWidth || 390))) return false;
    } catch { /* ignore */ }
    return true;
}

function updateBallSuppression(): void {
    if (!getDoc()) return;
    const bag = getLaunchpadRuntimeBag();
    const mobileEntry = byId(MOBILE_ENTRY_ID);
    if (mobileEntry) {
        mobileEntry.classList.toggle("lv-entry-suppressed", bag.ballDialogOpen);
    }
    const ball = byId(MOBILE_BALL_ID);
    if (ball) {
        const suppressBall = bag.ballDialogOpen || bag.ballInputFocused || isMobileTopbarEntryVisible();
        ball.classList.toggle("lv-ball-suppressed", suppressBall);
        ball.setAttribute?.("aria-hidden", suppressBall ? "true" : "false");
    }
}

function recomputeBallSuppression(): void {
    if (!getDoc()) return;
    const bag = getLaunchpadRuntimeBag();
    let open = false;
    try {
        if (isFn(getDoc().querySelectorAll)) {
            const matches = qsa(getDoc(),MOBILE_OVERLAY_SELECTOR);
            for (let i = 0; i < matches.length; i++) {
                const candidate = matches[i];
                if (candidate && isOverlayElementVisible(candidate)) {
                    open = true;
                    break;
                }
            }
        } else if (isFn(getDoc().querySelector)) {
            const first = qs(getDoc(),MOBILE_OVERLAY_SELECTOR);
            open = Boolean(first && isOverlayElementVisible(first));
        }
    } catch { /* ignore */ }
    if (open !== bag.ballDialogOpen) bag.ballDialogOpen = open;
    const el = getDoc().activeElement as HTMLElement | null;

    bag.ballInputFocused = Boolean(el) &&
        (el!.tagName === "INPUT" || el!.tagName === "TEXTAREA" || el!.isContentEditable === true || el!.getAttribute?.("contenteditable") === "true");
    updateBallSuppression();
}

function wireMobileSuppression(): void {
    const bag = getLaunchpadRuntimeBag();
    if (bag.ballDialogObserver || !getDoc()) return;

    if (typeof MutationObserver === "function") {
        bag.ballDialogObserver = new MutationObserver(() => {
            if (bag.ballDialogDebounceTimer !== undefined) return;
            const schedule = getWinTimeout();
            bag.ballDialogDebounceTimer = Number(schedule(() => {
                bag.ballDialogDebounceTimer = undefined;
                recomputeBallSuppression();
            }, 50));
        });
        try {
            bag.ballDialogObserver.observe(document.body, {
                childList: true,
                subtree: false,
            });
        } catch { /* ignore */ }
    }

    if (isFn(getDoc().addEventListener)) {
        bag.ballFocusHandler = () => recomputeBallSuppression();
        bag.ballBlurHandler = () => {
            const schedule = getWinTimeout();
            schedule(() => recomputeBallSuppression(), 40);
        };
        on(getDoc(),"focusin", bag.ballFocusHandler, true);
        on(getDoc(),"focusout", bag.ballBlurHandler, true);
    }
    recomputeBallSuppression();
}

function unwireMobileSuppression(): void {
    const bag = getLaunchpadRuntimeBag();
    if (bag.ballDialogDebounceTimer !== undefined) {
        try {
            if (getW() && isFn(getW().clearTimeout)) getW().clearTimeout(bag.ballDialogDebounceTimer);
            else clearTimeout(bag.ballDialogDebounceTimer);
        } catch { /* ignore */ }
        bag.ballDialogDebounceTimer = undefined;
    }
    try { bag.ballDialogObserver?.disconnect(); } catch { /* ignore */ }
    bag.ballDialogObserver = undefined;
    if (getDoc() && isFn(getDoc().removeEventListener)) {
        if (bag.ballFocusHandler) {
            try { off(getDoc(),"focusin", bag.ballFocusHandler, true); } catch { /* ignore */ }
        }
        if (bag.ballBlurHandler) {
            try { off(getDoc(),"focusout", bag.ballBlurHandler, true); } catch { /* ignore */ }
        }
    }
    bag.ballFocusHandler = undefined;
    bag.ballBlurHandler = undefined;
    bag.ballDialogOpen = false;
    bag.ballInputFocused = false;
}

function closeMobileSheet(immediate = false): void {
    if (!getDoc()) return;
    const c = getInitializedChunkSync(CK_CMP);
    if (c?.closeMobileSheet) { c.closeMobileSheet(immediate); return; }
    syncEntryOpenState(false);
    try { lvSurfaceStack.pop("lv-launchpad-mobile-sheet"); } catch { /* ignore */ }
    try { byId(MOBILE_SHEET_ID)?.remove(); } catch { /* ignore */ }
}

export function iconIdCandidates(svgIcon: string): string[] {
    const id = (svgIcon || "").trim();
    if (!id) return [];
    const camel = id.replace(/-([a-z0-9])/g, (_, c: string) => c.toUpperCase());
    const list = [id, camel];
    if (!/^icon/i.test(id)) {
        const pascal = camel.charAt(0).toUpperCase() + camel.slice(1);
        list.push(`icon${pascal}`);
    }
    return Array.from(new Set(list));
}

function rcSync(m: string, ...a: any[]) { return runWithCompassChunk((c) => c[m](...a)); }
async function rcAsync(m: string, ...a: any[]) { return await (await loadCompass())[m](...a); }
export function buildLaunchpadPopoverHtml(items: ReadonlyArray<LvLaunchpadItem & { state: "pinned" | "docked" | "hidden" }>, isMobile: boolean, opts?: LvPopoverBuildOptions): string { return getInitializedChunkSync(CK_CMP)?.buildLaunchpadPopoverHtml(items, isMobile, opts) ?? ""; }
export function openDesktopLaunchpadPopover(anchorEl?: HTMLElement | null): void {
    if (!getLvEcosystemToggles().launchpad) return;
    // 分包注入中重复点击只保留第一次打开请求，避免加载完成后一次性弹多个浮层。
    if (!getChunkInstanceMap().has(CK_CMP) && (getW() as any)[PROMISES_KEY]?.[CK_CMP]) return;
    rcSync("openDesktopLaunchpadPopover", anchorEl);
}
export function openMobileSheet(): void { if (getLvEcosystemToggles().launchpad) rcSync("openMobileSheet"); }
export function openConflictResolverDialog(): void { runWithReconcileChunk((c) => c.openConflictResolverDialog()); }
export function openQuickNoteDialog(initialPrefix = ""): void { rcSync("openQuickNoteDialog", initialPrefix); }
export function openLifeLogDialog(): void { rcSync("openLifeLogDialog"); }
export function openQuickWorkspaceConfig(initialTab = "topbar"): void { rcSync("openQuickWorkspaceConfig", initialTab); }
export function openTaskManager(): void { rcSync("openTaskManager"); }
export function openNewTask(): Promise<void> { return rcAsync("openNewTask"); }
export function reloadUI(): Promise<void> { return rcAsync("reloadUI"); }
export function randomWalk(): Promise<void> { return rcAsync("randomWalk"); }
export function pasteToDailyNote(): Promise<void> { return rcAsync("pasteToDailyNote"); }
export function openDiaryBottom(): Promise<void> { return rcAsync("openDiaryBottom"); }

/**
 * 查询思源是否正在云同步（仅同步中返回 true）。
 * 必须保持入口冷态可用：打卡在 HTTP(S) 冷启动、compass chunk 尚未注册时依赖它拦截同步中抢建历史日记，
 * 不能把“chunk 尚未加载”等同于“宿主未同步”。无法判断时 fail-open。
 */
export function isSiyuanSyncInProgress(): boolean {
    try {
        if (getW() && (getW() as any)?.siyuan?.config?.sync?.enabled === false) return false;
        if (!getDoc()) return false;
        const desk = qs(getDoc(),"#barSync");
        if (desk && (desk.classList.contains("toolbar__item--active") || qs(desk,".fn__rotate"))) return true;
        const mob = qs(getDoc(),"#toolbarSync");
        return Boolean(mob && (mob.parentElement?.classList.contains("fn__rotate") || qs(mob,".fn__rotate")));
    } catch { return false; }
}
export function compressAndPutImageFile(file: File | Blob, stampBase: string, idx: number): Promise<{ path: string; thumb: string } | null> { return rcAsync("compressAndPutImageFile", file, stampBase, idx); }

export function showMessage(message: string, timeout = 3000, type: "info" | "error" = "info", source?: string): void {
    const raw = String(message ?? "");
    if (type === "error") {
        lvNotify.card({ source, title: source ? `${source}提示` : undefined, message: raw, level: "error", duration: Math.max(timeout, 6000) });
    } else {
        lvNotify.capsule({ source, message: raw, duration: timeout, immediate: true });
    }
}

export function createScopedShowMessage(defaultSource: string) {
    const escaped = defaultSource.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const prefixRe = new RegExp(`^\\[${escaped}\\]\\s*`);
    return (message: string, timeout = 3000, type: "info" | "error" = "info"): void => {
        const raw = String(message ?? "");
        const plain = raw.replace(prefixRe, "");
        showMessage(plain, timeout, type, defaultSource);
    };
}

/* ========================================================================= */
/* 14c. 小驴罗盘 · 极速工作台服务 (Quick Workspace Services)                  */
/* ========================================================================= */

const QUICK_WORKSPACE_CONF_KEY = "lv_launchpad_quick_workspace_conf";
const DEFAULT_LIFELOG_CATEGORIES = ["日记", "工作", "家庭", "思考", "记录"];
let memoryQuickWorkspaceConfig: LvQuickWorkspaceConfig = { lifeLogCategories: DEFAULT_LIFELOG_CATEGORIES, compassMainLayout: "both" };

export function getQuickWorkspaceConfig(): LvQuickWorkspaceConfig {
    const ls = getSafeLocalStorage();
    if (!ls) return { ...memoryQuickWorkspaceConfig };
    try {
        const raw = ls.getItem(QUICK_WORKSPACE_CONF_KEY);
        if (raw) {
            const data = JSON.parse(raw);
            return {
                lifeLogCategories: isArr(data.lifeLogCategories) && data.lifeLogCategories.length > 0 ? data.lifeLogCategories : DEFAULT_LIFELOG_CATEGORIES,
                lifeLogNotebookId: isStr(data.lifeLogNotebookId) ? data.lifeLogNotebookId : undefined,
                lifeLogDocumentId: isStr(data.lifeLogDocumentId) ? data.lifeLogDocumentId : undefined,
                lifeLogDocumentTitle: isStr(data.lifeLogDocumentTitle) ? data.lifeLogDocumentTitle : undefined,
                diaryNotebookId: isStr(data.diaryNotebookId) ? data.diaryNotebookId : undefined,
                quickNoteNotebookId: isStr(data.quickNoteNotebookId) ? data.quickNoteNotebookId : undefined,
                quickNoteDocumentId: isStr(data.quickNoteDocumentId) ? data.quickNoteDocumentId : undefined,
                quickNoteDocumentTitle: isStr(data.quickNoteDocumentTitle) ? data.quickNoteDocumentTitle : undefined,
                quickNoteAttachMode: data.quickNoteAttachMode === "local-link" ? "local-link" : "assets",
                diaryZoneDefaultFolded: data.diaryZoneDefaultFolded !== undefined ? Boolean(data.diaryZoneDefaultFolded) : undefined,
                diaryZoneHeadingLevel: data.diaryZoneHeadingLevel === 3 ? 3 : (data.diaryZoneHeadingLevel === 4 ? 4 : undefined),
                compassMainLayout: data.compassMainLayout === "tabs" ? "tabs" : "both",
            };
        }
    } catch { /* ignore */ }
    return { ...memoryQuickWorkspaceConfig };
}

export function saveQuickWorkspaceConfig(patch: Partial<LvQuickWorkspaceConfig>): void {
    const current = getQuickWorkspaceConfig();
    const next = { ...current, ...patch };
    memoryQuickWorkspaceConfig = next;
    const ls = getSafeLocalStorage();
    if (!ls) return;
    try {
        ls.setItem(QUICK_WORKSPACE_CONF_KEY, JSON.stringify(next));
    } catch { /* ignore */ }
}

function safeRequire<T = any>(moduleName: string): T | null {
    try {
        const g = globalThis as any;
        const req = isFn(g.require) ? g.require : (g.window && isFn(g.window.require) ? g.window.require : null);
        if (isFn(req)) {
            return req(moduleName);
        }
    } catch { /* ignore */ }
    return null;
}

/** Node ESM 下没有全局 require；用 process.getBuiltinModule 拿 createRequire，避免浏览器打包引入 node:module。 */
function getNodeRequire(): ((id: string) => any) | null {
    try {
        const proc = (globalThis as any).process;
        const getBuiltin = proc?.getBuiltinModule;
        if (!isFn(getBuiltin)) return null;
        const mod = getBuiltin("module");
        if (!isFn(mod?.createRequire)) return null;
        return mod.createRequire(proc.cwd() + "/package.json");
    } catch {
        return null;
    }
}

export function sanitizeLvUserError(err: unknown, fallback = "操作未完成，请稍后重试"): string {
    let raw = "";
    try { raw = isStr(err) ? err : String((err as any)?.msg || (err as any)?.message || ""); } catch { /* ignore */ }
    if (!raw) return fallback;
    if (isLvSyncLockError(raw)) return "思源正在同步数据，请稍候再试";
    // P2-5：先脱敏凭据/PII，再清理内部路由/code/fatal，避免错误文本经通知/界面外泄。
    const cleaned = raw.replace(/(?:auth\w*|bearer|token|basic)[\s:=：]+\S+(?:\s+\S+)?|\b(?:[sr]k|g[hil]\w*|xox\w)[-_][\w-]{8,}|(?:key|tok|sec|sig|pass|pwd)[\w-]*\s*[:=：]\s*\S+|\S+@\S+\.\w+|\b(?:\d{11}|\d{17}\w)\b/gi, "***").replace(/\[?\/api\/[\w/-]+\]?/gi, "").replace(/kernel\s*error|\(?\bcode\s*[:=：]\s*-?\d+\)?|msg\s*[:=：]|\(\s*fatal\s*\)/gi, "").replace(/^[\s:：().,-]+|[\s:：().,-]+$/g, "");
    if (!cleaned || /^(\w*Error|Failed to fetch|HTTP\s+\d+)/i.test(cleaned)) {
        return /abort/i.test(raw) ? "操作已取消" : (/fetch|network|timeout/i.test(raw) ? "连接服务超时，请稍后重试" : fallback);
    }
    return cleaned.length > 80 ? `${cleaned.slice(0, 77)}...` : cleaned;
}

async function lvKernelPost(endpoint: string, payload: Record<string, unknown>): Promise<{ code: number; msg: string; data?: any }> {
    const normalizeKernelResponse = (raw: any): { code: number; msg: string; data?: any } => {
        if (!raw || !isObj(raw)) {
            return { code: -1, msg: "内核返回异常" };
        }
        if (isNum(raw.code)) {
            return { code: raw.code, msg: isStr(raw.msg) ? raw.msg : "", data: raw.data };
        }
        return { code: -1, msg: isStr(raw.msg) ? raw.msg : "内核返回缺少状态码", data: raw.data };
    };

    const isAi = endpoint.startsWith("/api/ai/") || endpoint.includes("/ai/chat") || endpoint.startsWith("/api/network/");
    const execOnce = async (): Promise<{ code: number; msg: string; data?: any }> => {
        if (!isAi) {
            try {
                const hostApi = getW() ? (getW() as any).__LV_HOST_API__ : null;
                if (hostApi && isFn(hostApi.fetchSyncPost)) {
                    return normalizeKernelResponse(await hostApi.fetchSyncPost(endpoint, payload));
                }
                if (typeof (globalThis as any).fetchSyncPost === "function") {
                    return normalizeKernelResponse(await (globalThis as any).fetchSyncPost(endpoint, payload));
                }
                const sy = safeRequire("siyuan");
                if (sy && isFn(sy.fetchSyncPost)) {
                    return normalizeKernelResponse(await sy.fetchSyncPost(endpoint, payload));
                }
            } catch (err) {
                return { code: -1, msg: sanitizeLvUserError(err, "请求异常") };
            }
        }
        try {
            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
            const json = await res.json().catch((): any => null);
            if (!res.ok) {
                if (json && isObj(json) && isNum(json.code) && json.code !== 0) {
                    return { code: json.code, msg: isStr(json.msg) ? json.msg : `HTTP ${res.status}`, data: json.data };
                }
                return { code: -1, msg: (json && isStr(json.msg) && json.msg) ? json.msg : `HTTP ${res.status}` };
            }
            return normalizeKernelResponse(json);
        } catch (err) {
            return { code: -1, msg: sanitizeLvUserError(err, "请求异常") };
        }
    };
    if (isAi) return await execOnce();
    try {
        return await lvWithSyncRetry(async () => {
            const r = await execOnce();
            if (r.code !== 0 && isLvSyncLockError(r.msg)) throw r;
            return r;
        }, { maxRetries: 2, baseDelayMs: 250 });
    } catch (err: any) {
        if (err && isNum(err.code)) return err;
        return { code: -1, msg: sanitizeLvUserError(err, "请求异常") };
    }
}

export async function lvAiPost(
    endpoint: string,
    payload: Record<string, unknown>,
    options?: { signal?: AbortSignal; timeoutMs?: number }
): Promise<{ code: number; msg: string; data?: any }> {
    assertLvAiChannelAllowed({ endpoint, url: payload.url as string });
    const endAiWait = beginLvAiWaitSession();
    const timeoutMs = options?.timeoutMs ?? 90000;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    const onAbort = () => ctrl.abort();
    if (options?.signal) {
        if (options.signal.aborted) ctrl.abort();
        else on(options.signal,"abort", onAbort, { once: true });
    }
    try {
        const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            signal: ctrl.signal,
            redirect: "error",
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return await res.json();
    } catch (err: any) {
        if (ctrl.signal.aborted && options?.signal?.aborted) {
            throw new Error("AI request aborted");
        }
        if (ctrl.signal.aborted) {
            throw new Error(`AI request timeout after ${timeoutMs}ms`);
        }
        throw err;
    } finally {
        clearTimeout(timer);
        if (options?.signal) off(options.signal,"abort", onAbort);
        endAiWait();
    }
}

export interface LvAiStageDefinition {
    afterSec: number;
    text: string;
    icon?: string;
}

export type LvAiPresetScenario = "socratic" | "question-gen" | "extract-contacts" | "transform" | "doc-judge" | "general";

export function getLvAiPresetStages(scenario: LvAiPresetScenario): LvAiStageDefinition[] {
    const c = getInitializedChunkSync(CK_AI);
    if (c?.getLvAiPresetStages) return c.getLvAiPresetStages(scenario);
    return [{ afterSec: 0, text: "🧠 正在连接 AI 引擎并读取上下文…", icon: "🧠" }];
}

export function syncLvAiProgressSuppression(): void { getInitializedChunkSync(CK_AI)?.syncLvAiProgressSuppression?.(); }
export function installLvAiProgressSuppressor(): () => void { const c = getInitializedChunkSync(CK_AI); return c ? c.installLvAiProgressSuppressor() : (() => {}); }
function beginLvAiWaitSession(): () => void { const c = getInitializedChunkSync(CK_AI); return c?.beginLvAiWaitSession ? c.beginLvAiWaitSession() : (() => {}); }
export interface LvAiProgressState { elapsedSec: number; stageText: string; stageIcon: string; busy: boolean; }
export interface LvAiProgressTracker { getElapsedSec: () => number; getStageText: () => string; getStageIcon: () => string; getState: () => LvAiProgressState; stop: () => void; dispose: () => void; renderThinkingCardHtml: (cardOpts?: any) => string; }
export interface LvAiThinkingMountOptions { scenario?: LvAiPresetScenario; stages?: LvAiStageDefinition[]; defaultIcon?: string; title?: string; subtitle?: string; cancelLabel?: string | false; compact?: boolean; extraClass?: string; signal?: AbortSignal; onCancel?: () => void; replaceContent?: boolean; }
export interface LvAiThinkingCardHandle { update: (p: any) => void; done: (o?: { keepDom?: boolean }) => void; destroy: () => void; cancel: () => void; readonly signal: AbortSignal; readonly aborted: boolean; readonly element: HTMLElement | null; readonly tracker: LvAiProgressTracker; }
export interface LvAiWaitOverlayOptions extends Omit<LvAiThinkingMountOptions, "replaceContent" | "compact"> { closeOnEsc?: boolean; closeOnMaskClick?: boolean; showCloseButton?: boolean; id?: string; }
export interface LvAiWaitOverlayHandle extends LvAiThinkingCardHandle { readonly mask: HTMLElement | null; }
function createSafeAbortController(): AbortController {
    if (typeof AbortController !== "undefined") return new AbortController();
    const ls = new Set<() => void>();
    const sig: any = { aborted: false, reason: undefined, addEventListener(_t: string, f: any) { if (isFn(f)) ls.add(f); }, removeEventListener(_t: string, f: any) { ls.delete(f); }, dispatchEvent() { return true; }, onabort: null, throwIfAborted() { if (sig.aborted) throw sig.reason ?? new Error("Aborted"); } };
    return { signal: sig, abort(r?: any) { if (sig.aborted) return; sig.aborted = true; sig.reason = r; ls.forEach((f) => { try { f(); } catch { /* ignore */ } }); try { sig.onabort?.(); } catch { /* ignore */ } } } as AbortController;
}
export function createLvAiProgressTracker(options: any = {}): LvAiProgressTracker {
    const c = getInitializedChunkSync(CK_AI);
    if (c) return c.createLvAiProgressTracker(options);
    ensureStyles();
    return { getElapsedSec: () => 0, getStageText: () => "正在思考…", getStageIcon: () => "✨", getState: () => ({ elapsedSec: 0, stageText: "正在思考…", stageIcon: "✨", busy: false }), stop: () => {}, dispose: () => {}, renderThinkingCardHtml: () => "" };
}
export function mountLvAiThinkingCard(container: HTMLElement | null | undefined, options: LvAiThinkingMountOptions = {}): LvAiThinkingCardHandle {
    const c = getInitializedChunkSync(CK_AI);
    if (c) return c.mountLvAiThinkingCard(container, options);
    const ctrl = createSafeAbortController();
    return { update() {}, done() {}, destroy() {}, cancel() { ctrl.abort(); }, get signal(): AbortSignal { return ctrl.signal; }, get aborted(): boolean { return ctrl.signal.aborted; }, get element(): HTMLElement | null { return null; }, tracker: createLvAiProgressTracker({ skipSuppressor: true }) };
}
export function openLvAiWaitOverlay(options: LvAiWaitOverlayOptions = {}): LvAiWaitOverlayHandle {
    const c = getInitializedChunkSync(CK_AI);
    if (c) return c.openLvAiWaitOverlay(options);
    return { ...mountLvAiThinkingCard(null, options), get mask(): HTMLElement | null { return null; } };
}
export async function withLvAiWait<T>(options: LvAiWaitOverlayOptions & { container?: HTMLElement | null; compact?: boolean; replaceContent?: boolean }, taskFn: (signal: AbortSignal, controls: LvAiThinkingCardHandle) => Promise<T>): Promise<T> {
    const c = getInitializedChunkSync(CK_AI) ?? (await loadLvKitChunk(CK_AI).catch((): any => null));
    if (c) return await c.withLvAiWait(options, taskFn);
    return await taskFn(createSafeAbortController().signal, mountLvAiThinkingCard(null, options));
}

export async function ensureLvAiThinkingReady(): Promise<void> {
    if (getInitializedChunkSync(CK_AI)) return;
    await loadLvKitChunk(CK_AI).catch(() => {});
}

function queryActiveProtyle(): HTMLElement | null {
    if (!getDoc() || !isFn(getDoc().querySelector)) return null;
    try {
        return (
            qs(getDoc(),".layout__wnd--active .protyle:not(.fn__none)") ||
            qs(getDoc(),".layout__wnd--active .protyle") ||
            qs(getDoc(),".protyle:not(.fn__none)") ||
            qs(getDoc(),".protyle")
        );
    } catch {
        return null;
    }
}

function getCurrentOpenDocInfo(): { id: string; title: string } | null {
    if (!getDoc()) return null;
    try {
        const activeProtyle = queryActiveProtyle();
        if (!activeProtyle) return null;
        const wysiwyg = qs(activeProtyle,".protyle-wysiwyg") as HTMLElement | null;
        const docId = wysiwyg?.getAttribute("data-doc-id") || qs(activeProtyle,"[data-node-id]")?.getAttribute("data-node-id");
        if (!docId) return null;
        const titleEl = qs(activeProtyle,".protyle-title, .protyle-title__input");
        const title = titleEl?.textContent?.trim() || "当前文档";
        return { id: docId, title };
    } catch { return null; }
}

export type LvDailyNotePostFn = (
    endpoint: string,
    payload: Record<string, unknown>
) => Promise<{ code?: number; msg?: string; data?: any }>;

export interface LvDailyNoteResolveOptions {
    date?: Date;
    postFn?: LvDailyNotePostFn;
    getNow?: () => Date;
    strictNotebook?: boolean;
    strictSprig?: boolean;
    skipNormalize?: boolean;
    cacheScope?: object;
}

export interface LvDailyNoteFindOrCreateOptions extends LvDailyNoteResolveOptions {
    skipPreLockProbe?: boolean;
    expectedNotebookId?: string;
    expectedYmd?: string;
    allowStaleSyncCreate?: boolean;
}

export interface LvDailyNoteResolutionResult {
    docId: string | null;
    errorCode?: number;
    errorMsg?: string;
    isAmbiguousAncestor?: boolean;
    isAmbiguousSameDay?: boolean;
    isSyncStale?: boolean;
    conflictAncestorPath?: string;
    isSyncing?: boolean;
    cancelled?: boolean;
    notebookId?: string;
}

async function listOpenNotebooks(force = false, postFn?: LvDailyNotePostFn): Promise<Array<{ id: string; name: string }>> {
    return await (await loadCompass()).listOpenNotebooks(force, postFn);
}

export async function resolveDailyNotebookId(postFn?: LvDailyNotePostFn): Promise<string> {
    return await (await loadCompass()).resolveDailyNotebookId(postFn);
}

export async function openDocumentById(docId: string): Promise<boolean> {
    return await (await loadCompass()).openDocumentById(docId);
}

export async function openBlockById(blockId: string, rootId?: string): Promise<boolean> {
    return await (await loadCompass()).openBlockById(blockId, rootId);
}

interface DailyNoteSingleFlightResult {
    docId: string;
    ymd: string;
    notebookId: string;
}

interface DailyNoteCacheBucket {
    ymd: string;
    notebookId: string;
    docId: { date: string; ymd: string; notebookId: string; docId: string } | null;
    flightMap: Map<string, Promise<DailyNoteSingleFlightResult | null>>;
}

interface LvDailyNotePromiseLockHub {
    version: number;
    flightMap: Map<string, Promise<DailyNoteSingleFlightResult | null>>;
    mutexMap: Map<string, Promise<unknown>>;
    acquireDailyNoteLock: (key?: string) => Promise<() => void>;
    withDailyNoteLock: <T>(keyOrTask: string | ((ctx?: { token: string }) => Promise<T>), maybeTask?: (ctx?: { token: string }) => Promise<T>, lockOpts?: LvLockOptions) => Promise<T>;
}

const fallbackDailyNoteFlightMap = new Map<string, Promise<DailyNoteSingleFlightResult | null>>();
const fallbackDailyNoteMutexMap = new Map<string, Promise<unknown>>();

function acquireDailyNoteLockOnMap(mutexMap: Map<string, Promise<unknown>>, key = "daily-note"): Promise<() => void> {
    const lockKey = String(key || "daily-note");
    const prev = mutexMap.get(lockKey) || Promise.resolve();
    let releaseFn!: () => void;
    const gate = new Promise<void>((resolve) => {
        releaseFn = resolve;
    });
    const chained = prev.catch(() => {}).then(() => gate);
    mutexMap.set(lockKey, chained);
    return prev.catch(() => {}).then(() => {
        let released = false;
        return () => {
            if (released) return;
            released = true;
            releaseFn();
            if (mutexMap.get(lockKey) === chained) {
                mutexMap.delete(lockKey);
            }
        };
    });
}

function getSharedDailyNotePromiseLock(): LvDailyNotePromiseLockHub {
    const w = getW() ? (getW() as any) : null;
    const existing = w?.__LV_DAILY_NOTE_PROMISE_LOCK__;
    if (existing && isFn(existing.acquireDailyNoteLock) && isFn(existing.withDailyNoteLock) && isFn(existing.flightMap?.get)) {
        return existing as LvDailyNotePromiseLockHub;
    }
    const flightMap: Map<string, Promise<DailyNoteSingleFlightResult | null>> = isFn(existing?.flightMap?.get) ? existing.flightMap : fallbackDailyNoteFlightMap;
    const mutexMap: Map<string, Promise<unknown>> = isFn(existing?.mutexMap?.get) ? existing.mutexMap : fallbackDailyNoteMutexMap;
    const hub: LvDailyNotePromiseLockHub = {
        version: PROTOCOL_VERSION,
        flightMap,
        mutexMap,
        acquireDailyNoteLock: (key = "daily-note") => acquireDailyNoteLockOnMap(mutexMap, key),
        withDailyNoteLock: <T>(keyOrTask: string | ((ctx?: { token: string }) => Promise<T>), maybeTask?: (ctx?: { token: string }) => Promise<T>, lockOpts?: LvLockOptions): Promise<T> => {
            const key = isStr(keyOrTask) ? keyOrTask : "daily-note";
            const task = isFn(keyOrTask) ? keyOrTask : maybeTask;
            if (!isFn(task)) return Promise.resolve(undefined as unknown as T);
            const existing: any = getInitializedChunkSync(CK_DAILY);
            if (existing && typeof existing.withDailyNoteLockOnMap === "function") return existing.withDailyNoteLockOnMap(mutexMap, key, task, lockOpts ?? 20000);
            return getDailyLockChunk().then((mod) => {
                if (!mod || typeof mod.withDailyNoteLockOnMap !== "function") throw new Error("[withDailyNoteLock] lock subsystem unavailable");
                return mod.withDailyNoteLockOnMap(mutexMap, key, task, lockOpts ?? 20000);
            });
        },
    };
    if (w) {
        try { w.__LV_DAILY_NOTE_PROMISE_LOCK__ = hub; } catch { /* ignore */ }
    }
    return hub;
}

export function acquireDailyNoteLock(key = "daily-note"): Promise<() => void> {
    return getSharedDailyNotePromiseLock().acquireDailyNoteLock(key);
}

export async function withDailyNoteLock<T>(
    keyOrTask: string | ((ctx?: { token: string }) => Promise<T>),
    maybeTask?: (ctx?: { token: string }) => Promise<T>,
    lockOpts?: LvLockOptions
): Promise<T> {
    return await getSharedDailyNotePromiseLock().withDailyNoteLock(keyOrTask, maybeTask, lockOpts);
}

const defaultDailyNoteBucket: DailyNoteCacheBucket = {
    ymd: "",
    notebookId: "",
    docId: null,
    get flightMap() {
        return getSharedDailyNotePromiseLock().flightMap;
    },
};
const scopedDailyNoteBuckets = new WeakMap<object, DailyNoteCacheBucket>();

function getDailyNoteBucket(cacheScope?: object): DailyNoteCacheBucket {
    if (!cacheScope) return defaultDailyNoteBucket;
    let bucket = scopedDailyNoteBuckets.get(cacheScope);
    if (!bucket) {
        bucket = {
            ymd: "",
            notebookId: "",
            docId: null,
            flightMap: new Map<string, Promise<DailyNoteSingleFlightResult | null>>(),
        };
        scopedDailyNoteBuckets.set(cacheScope, bucket);
    }
    return bucket;
}

export type DailyNoteProbeResult =
    | { status: "found"; docId: string }
    | { status: "confirmed-missing"; notebookId: string; ymd: string }
    | { status: "unknown"; reason: string };

export function invalidateTodayDailyNoteCache(cacheScope?: object): void {
    const bucket = getDailyNoteBucket(cacheScope);
    bucket.ymd = "";
    bucket.notebookId = "";
    bucket.docId = null;
}

export function findTodayDailyNoteProbe(notebook?: string, opts?: LvDailyNoteResolveOptions): Promise<DailyNoteProbeResult>;
export function findTodayDailyNoteProbe(notebook?: string, d?: Date, opts?: LvDailyNoteResolveOptions): Promise<DailyNoteProbeResult>;
export function findTodayDailyNoteProbe(nb?: string, o?: LvDailyNoteResolveOptions | Date, e?: LvDailyNoteResolveOptions): Promise<DailyNoteProbeResult> {
    return rcAsync("findTodayDailyNoteProbe", nb, o instanceof Date ? { ...(e || {}), date: o } : o);
}
export function findTodayDailyNoteDocId(notebook?: string, opts?: LvDailyNoteResolveOptions): Promise<string | null>;
export function findTodayDailyNoteDocId(notebook?: string, d?: Date, opts?: LvDailyNoteResolveOptions): Promise<string | null>;
export function findTodayDailyNoteDocId(nb?: string, o?: LvDailyNoteResolveOptions | Date, e?: LvDailyNoteResolveOptions): Promise<string | null> {
    return rcAsync("findTodayDailyNoteDocId", nb, o instanceof Date ? { ...(e || {}), date: o } : o);
}
export function findOrCreateTodayDailyNoteDocId(notebook?: string, opts?: LvDailyNoteFindOrCreateOptions): Promise<string | null>;
export function findOrCreateTodayDailyNoteDocId(notebook?: string, d?: Date, opts?: LvDailyNoteFindOrCreateOptions): Promise<string | null>;
export function findOrCreateTodayDailyNoteDocId(nb?: string, o?: LvDailyNoteFindOrCreateOptions | Date, e?: LvDailyNoteFindOrCreateOptions): Promise<string | null> {
    return rcAsync("findOrCreateTodayDailyNoteDocId", nb, o instanceof Date ? { ...(e || {}), date: o } : o);
}
/** 白名单转发罗盘 rich result：调用方可读取失败原因（errorMsg/isSyncing/isSyncStale/isAmbiguousSameDay 等）。 */
export function resolveOrCreateTodayDailyNoteResult(notebook?: string, opts?: LvDailyNoteFindOrCreateOptions): Promise<LvDailyNoteResolutionResult> {
    return rcAsync("resolveOrCreateTodayDailyNoteResult", notebook, opts);
}
export function ensureXiaolvDiaryZone(docId: string, opts?: EnsureXiaolvDiaryZoneOptions): Promise<EnsureXiaolvDiaryZoneResult> {
    return rcAsync("ensureXiaolvDiaryZone", docId, opts);
}
export const XIAOLV_DIARY_ZONE_ATTR = "custom-lv-diary-zone";
export const XIAOLV_DIARY_ZONE_HEADING = "#### 🐴 小驴记录";
const XIAOLV_DIARY_ZONE_CONFIG_KEY = "lv_diary_zone_config_v1";

export interface XiaolvDiaryZoneConfig {
    defaultFolded: boolean;
    headingLevel: 3 | 4;
}

export interface EnsureXiaolvDiaryZoneOptions {
    defaultFolded?: boolean;
    headingLevel?: 3 | 4;
    postFn?: (endpoint: string, payload: Record<string, unknown>) => Promise<{ code: number; msg?: string; data?: any }>;
}

export interface EnsureXiaolvDiaryZoneResult {
    ok: boolean;
    docId: string;
    zoneHeadingId: string;
    anchorBlockId: string;
    insertPosition: "after";
    created: boolean;
    folded: boolean;
    headingLevel: 3 | 4;
}

let inMemoryXiaolvDiaryZoneConfig: XiaolvDiaryZoneConfig = {
    defaultFolded: false,
    headingLevel: 4,
};

export function getXiaolvDiaryZoneConfig(): XiaolvDiaryZoneConfig {
    const ls = getSafeLocalStorage();
    if (ls) {
        try {
            const raw = ls.getItem(XIAOLV_DIARY_ZONE_CONFIG_KEY);
            if (raw) {
                const parsed = JSON.parse(raw) as Record<string, unknown>;
                const headingLevel: 3 | 4 = parsed.headingLevel === 3 ? 3 : 4;
                const defaultFolded = parsed.defaultFolded === true;
                inMemoryXiaolvDiaryZoneConfig = { defaultFolded, headingLevel };
                return { ...inMemoryXiaolvDiaryZoneConfig };
            }
        } catch { /* ignore */ }
    }
    const qw = getQuickWorkspaceConfig();
    if (qw.diaryZoneHeadingLevel || qw.diaryZoneDefaultFolded !== undefined) {
        inMemoryXiaolvDiaryZoneConfig = {
            defaultFolded: qw.diaryZoneDefaultFolded === true,
            headingLevel: qw.diaryZoneHeadingLevel === 3 ? 3 : 4,
        };
    }
    return { ...inMemoryXiaolvDiaryZoneConfig };
}

export function setXiaolvDiaryZoneConfig(patch: {
    defaultFolded?: boolean;
    headingLevel?: 3 | 4;
}): XiaolvDiaryZoneConfig {
    const cur = getXiaolvDiaryZoneConfig();
    const next: XiaolvDiaryZoneConfig = {
        defaultFolded: patch.defaultFolded !== undefined ? Boolean(patch.defaultFolded) : cur.defaultFolded,
        headingLevel: patch.headingLevel === 3 ? 3 : (patch.headingLevel === 4 ? 4 : cur.headingLevel),
    };
    inMemoryXiaolvDiaryZoneConfig = next;
    const ls = getSafeLocalStorage();
    if (ls) {
        try {
            ls.setItem(XIAOLV_DIARY_ZONE_CONFIG_KEY, JSON.stringify(next));
        } catch { /* ignore */ }
    }
    saveQuickWorkspaceConfig({
        diaryZoneDefaultFolded: next.defaultFolded,
        diaryZoneHeadingLevel: next.headingLevel,
    });
    return { ...next };
}

export interface XiaolvLifeLogEntry {
    time?: string;
    date?: string;
    type: string;
    icon?: string;
    body: string;
    tags?: string[];
    refDocId?: string;
    refDocTitle?: string;
    source?: string;
    module?: string;
    eventId?: string;
    target?: string;
    amount?: string | number;
    quantity?: string | number;
    odometer?: string | number;
    extraAttrs?: Record<string, string>;
    notebook?: string;
    docId?: string;
    useDiaryZone?: boolean;
}

export interface ParsedXiaolvLifeLog {
    blockId: string;
    docId?: string;
    time: string;
    date: string;
    type: string;
    body: string;
    tags: string[];
    refDocId?: string;
    refDocTitle?: string;
    source: string;
    module: string;
    eventId?: string;
    target?: string;
    amount?: string;
    quantity?: string;
    odometer?: string;
    rawContent: string;
    attrs: Record<string, string>;
    isLegacy: boolean;
}

function normalizeKitLifeLogType(rawType: string): string {
    return String(rawType || "日常记录")
        .replace(/[\r\n\s]+/g, " ")
        .replace(/[：:]/g, "-")
        .trim() || "日常记录";
}

function escapeKitIalValue(v: string): string {
    return String(v ?? "").replace(/[\r\n]+/g, " ").replace(/"/g, "&quot;");
}

function validateKitCustomAttrMap(attrs: Record<string, string>): Record<string, string> {
    const clean: Record<string, string> = {};
    for (const [k, v] of Object.entries(attrs)) {
        if (!/^custom-[a-z][a-z0-9-]*$/.test(k)) {
            throw new Error(`[DIARY-ATTR-INVALID] Illegal custom attribute name "${k}"`);
        }
        if (v !== undefined && v !== null) {
            clean[k] = String(v);
        }
    }
    return clean;
}

export function buildXiaolvLifeLogAttrs(entry: XiaolvLifeLogEntry): Record<string, string> {
    const pad = (v: number) => String(v).padStart(2, "0");
    const now = new Date();
    const dateStr = (entry.date || `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`).slice(0, 10);
    const timeStr = entry.time || `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const cleanType = normalizeKitLifeLogType(entry.type);
    const cleanSource = String(entry.source || "lv-launchpad").trim() || "lv-launchpad";
    const cleanModule = String(entry.module || "lifelog").trim() || "lifelog";
    const eventId = String(entry.eventId || `ll-${cleanSource.replace(/[^a-zA-Z0-9_-]/g, "")}-${cleanModule.replace(/[^a-zA-Z0-9_-]/g, "")}-${dateStr.replace(/-/g, "")}-${timeStr.replace(/:/g, "")}-${rid(8)}`).trim();
    const attrs: Record<string, string> = {
        "custom-lifelog-type": cleanType, "custom-lv-lifelog": "1",
        "custom-lv-source": cleanSource, "custom-lv-module": cleanModule,
        "custom-lv-event-id": eventId, "custom-lv-date": dateStr,
    };
    for (const [k, val] of [["target", entry.target], ["amount", entry.amount], ["quantity", entry.quantity], ["odometer", entry.odometer]] as const) {
        if (val !== undefined && String(val).trim() !== "") attrs[`custom-lv-${k}`] = String(val).trim();
    }
    if (entry.extraAttrs) Object.assign(attrs, entry.extraAttrs);
    return validateKitCustomAttrMap(attrs);
}

export function formatXiaolvLifeLogText(entry: XiaolvLifeLogEntry): string {
    const pad = (v: number) => String(v).padStart(2, "0");
    const now = new Date();
    const timeStr = entry.time || `${pad(now.getHours())}:${pad(now.getMinutes())}`;
    const cleanType = normalizeKitLifeLogType(entry.type);
    const cleanIcon = entry.icon ? String(entry.icon).trim() : "";
    const typeLabel = cleanIcon && !cleanType.startsWith(cleanIcon) ? `${cleanIcon} ${cleanType}` : cleanType;
    const cleanBody = String(entry.body || "已记录").replace(/[\r\n\s]+/g, " ").trim() || "已记录";
    const tagsPart = entry.tags?.length
        ? ` ${entry.tags.map((t) => String(t).trim()).filter(Boolean).map((t) => (t.startsWith("#") ? t : `#${t}`)).join(" ")}`
        : "";
    const refPart = entry.refDocId
        ? ` ((${entry.refDocId} "${(entry.refDocTitle || "查看台账").replace(/"/g, "'")}"))`
        : "";
    return `${timeStr} ${typeLabel}：${cleanBody}${tagsPart}${refPart}`;
}

export function formatXiaolvLifeLogMarkdown(entry: XiaolvLifeLogEntry): string {
    const text = formatXiaolvLifeLogText(entry);
    const attrs = buildXiaolvLifeLogAttrs(entry);
    const ialStr = Object.entries(attrs)
        .map(([k, v]) => `${k}="${escapeKitIalValue(v)}"`)
        .join(" ");
    return `${text}\n{: ${ialStr} }`;
}

export function parseXiaolvLifeLogBlock(block: {
    id?: string; blockId?: string; content?: string; markdown?: string; dom?: string;
    root_id?: string; rootID?: string; created?: string; updated?: string;
    ial?: string | Record<string, string>; attrs?: Record<string, string>;
} | null | undefined): ParsedXiaolvLifeLog | null {
    return getInitializedChunkSync(CK_CMP)?.parseXiaolvLifeLogBlock?.(block) ?? null;
}

export function appendMarkdownToDailyNote(markdown: string, notebook?: string, opts?: any) { return rcAsync("appendMarkdownToDailyNote", markdown, notebook, opts); }
export function appendXiaolvLifeLogToDailyNote(entry: XiaolvLifeLogEntry, opts?: any) { return rcAsync("appendXiaolvLifeLogToDailyNote", entry, opts); }
export function queryXiaolvLifeLogs(filter?: any) { return rcAsync("queryXiaolvLifeLogs", filter); }

export async function appendQuickNoteToDailyNote(
    textOrOpts: string | { text: string; notebook?: string; tags?: string[]; source?: string; module?: string },
    notebook?: string
): Promise<{ ok: boolean; msg?: string; docId?: string; blockId?: string; ids?: string[]; zoneHeadingId?: string }> {
    if (isStr(textOrOpts)) {
        return appendMarkdownToDailyNote(textOrOpts, notebook);
    }
    const md = textOrOpts.text;
    return appendMarkdownToDailyNote(md, textOrOpts.notebook ?? notebook);
}

export async function appendLifeLogEntryToDailyNote(
    entry: XiaolvLifeLogEntry,
    notebook?: string
): Promise<{ ok: boolean; blockId?: string; docId?: string; msg?: string; zoneHeadingId?: string }> {
    return appendXiaolvLifeLogToDailyNote({
        ...entry,
        notebook: entry.notebook ?? notebook,
    });
}

/* ========================================================================= */
/* 15. 统一全局万物穿透搜索引擎 (Lv Omnisearch Engine)                         */
/* ========================================================================= */

export const LV_OMNISEARCH_PROVIDER_TIMEOUT_MS = 300;
const searchProviders = new Map<string, LvSearchProvider>();

function sortOmniResults(results: LvSearchResultItem[], kw: string): LvSearchResultItem[] {

    const scoreOf = (r: LvSearchResultItem): number => {
        const title = r.title.toLowerCase();
        let score = title === kw ? 6 : title.startsWith(kw) ? 4 : title.includes(kw) ? 2 : 0;
        if (score > 0) return score;
        const snippet = (r.snippet || "").toLowerCase();
        if (snippet.includes(kw)) score += 1;
        const category = (r.category || "").toLowerCase();
        if (category.includes(kw)) score += 1;
        return score;
    };
    return [...results]
        .map((r) => ({ r, score: scoreOf(r) }))
        .sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            return a.r.title.toLowerCase().length - b.r.title.toLowerCase().length;
        })
        .map((x) => x.r);
}

function getOmnisearchHub(): LvOmnisearchHub {
    const registry = sharedSlotWin<Map<string, LvSearchProvider>>(SLOT_SEARCH_PROV, "__LV_SEARCH_PROVIDERS__", () => searchProviders);
    const runSearchStream = async (
        keyword: string,
        onUpdate: (hits: LvSearchResultItem[], status: LvOmnisearchStreamStatus) => void
    ): Promise<LvSearchResultItem[]> => {
        const kw = keyword.trim().toLowerCase();
        if (!kw) {
            onUpdate([], { done: true, pending: 0, total: 0 });
            return [];
        }

        const accumulated: LvSearchResultItem[] = [];
        const providers = Array.from(registry.entries());
        const total = providers.length;
        if (total === 0) {
            onUpdate([], { done: true, pending: 0, total: 0 });
            return [];
        }

        let remaining = total;
        let timedOut = 0;
        // W3-T-W3-14：单插件 300ms 超时隔离，慢/坏插件不拖累其它来源；超时单独计数供空态诚实提示。
        const PROVIDER_TIMEOUT_MS = 300;
        await Promise.all(
            providers.map(async ([plugin, provider]) => {
                let timerId: any = null;
                try {
                    const timeoutPromise = new Promise<LvSearchResultItem[]>((_, reject) => {
                        timerId = setTimeout(() => reject("lv_provider_timeout"), PROVIDER_TIMEOUT_MS);
                    });
                    const providerPromise = Promise.resolve(provider(kw));
                    const items = await Promise.race([providerPromise, timeoutPromise]);
                    if (isArr(items) && items.length > 0) {
                        accumulated.push(...items);
                    }
                } catch (err) {
                    if (err === "lv_provider_timeout") timedOut += 1;
                    else console.warn("[LvOmnisearch]", plugin, err);
                } finally {
                    if (timerId !== null) {
                        clearTimeout(timerId);
                    }
                    remaining -= 1;
                    try {
                        onUpdate(sortOmniResults(accumulated, kw), {
                            done: remaining <= 0,
                            pending: Math.max(0, remaining),
                            total,
                            timedOut,
                        });
                    } catch { /* ignore subscriber error */ }
                }
            })
        );

        return sortOmniResults(accumulated, kw);
    };

    const hasWin = getW();
    if (hasWin && getW().__LV_OMNISEARCH__ && getW().__LV_OMNISEARCH__.version >= PROTOCOL_VERSION && getW().__LV_OMNISEARCH__.ownerSafe === true) {
        return getW().__LV_OMNISEARCH__;
    }

    const hub: LvOmnisearchHub = {
        version: PROTOCOL_VERSION,
        ownerSafe: true,
        registerProvider: (plugin: string, provider: LvSearchProvider) => registerOwned(registry, plugin, provider),
        search: async (keyword: string) => runSearchStream(keyword, () => {}),
        searchStream: runSearchStream,
    };

    if (hasWin) getW().__LV_OMNISEARCH__ = hub;
    return hub;
}

export const lvOmnisearch = {
    registerProvider: (pluginName: string, provider: LvSearchProvider): () => void => getOmnisearchHub().registerProvider(pluginName, provider),
    search: (keyword: string): Promise<LvSearchResultItem[]> => getOmnisearchHub().search(keyword),
    searchStream(keyword: string, onUpdate: (hits: LvSearchResultItem[], status: LvOmnisearchStreamStatus) => void): Promise<LvSearchResultItem[]> {
        const hub = getOmnisearchHub();
        if (isFn(hub.searchStream)) return hub.searchStream(keyword, onUpdate);
        return hub.search(keyword).then((hits) => { onUpdate(hits, { done: true, pending: 0, total: 1 }); return hits; });
    }
};

/* ========================================================================= */
/* 16. 跨插件智能自动化联动引擎 (Lv Automation IFTTT Rules Engine)             */
/* ========================================================================= */

const automationRules = new Map<string, LvAutomationRule>();

function getStoredRuleStates(): Record<string, boolean> {
    const ls = getSafeLocalStorage();
    if (!ls) return {};
    try {
        const raw = ls.getItem(AUTOMATION_RULES_KEY);
        if (raw) return JSON.parse(raw);
    } catch { /* ignore */ }
    return {};
}

function saveStoredRuleStates(states: Record<string, boolean>): void {
    const ls = getSafeLocalStorage();
    if (!ls) return;
    try {
        ls.setItem(AUTOMATION_RULES_KEY, JSON.stringify(states));
    } catch { /* ignore */ }
}

let fallbackAutomationHub: LvAutomationHub | null = null;

function getAutomationHub(): LvAutomationHub {
    const hasWin = getW();
    const registry = sharedSlotWin<Map<string, LvAutomationRule>>(SLOT_AUTO_RULES, "__LV_AUTOMATION_RULES__", () => automationRules);
    if (hasWin && getW().__LV_AUTOMATION__ && getW().__LV_AUTOMATION__.version >= PROTOCOL_VERSION && getW().__LV_AUTOMATION__.ownerSafe === true) {
        return getW().__LV_AUTOMATION__;
    }
    if (!hasWin && fallbackAutomationHub) return fallbackAutomationHub;

    const hub: LvAutomationHub = {
        version: PROTOCOL_VERSION,
        ownerSafe: true,
        registerRule(rule: LvAutomationRule): () => void {
            const states = getStoredRuleStates();
            const isEnabled = states[rule.id] !== undefined ? Boolean(states[rule.id]) : rule.enabled;
            return registerOwned(registry, rule.id, { ...rule, enabled: isEnabled });
        },
        async trigger(source: string, type: string, payload: unknown): Promise<{ triggered: number; success: number }> {
            if (!hasWin) return { triggered: 0, success: 0 };
            const matched = Array.from(registry.values()).filter(r => r.enabled && (r.triggerSource === source || r.triggerSource === "*") && r.triggerType === type);
            let success = 0;
            await Promise.all(matched.map(async (r) => {
                try { if (await r.execute(payload) !== false) success++; }
                catch (e) { console.error("[LvAutomation]", r.id, e); }
            }));
            return { triggered: matched.length, success };
        },
        getRules: (): LvAutomationRule[] => {
            const states = getStoredRuleStates();
            return Array.from(registry.values()).map(r => ({ ...r, enabled: states[r.id] !== undefined ? Boolean(states[r.id]) : r.enabled }));
        },
        toggleRule(ruleId: string, enabled: boolean): void {
            if (!hasWin) return;
            const states = getStoredRuleStates();
            states[ruleId] = enabled;
            saveStoredRuleStates(states);
            const r = registry.get(ruleId);
            if (r) r.enabled = enabled;
        }
    };

    if (hasWin) getW().__LV_AUTOMATION__ = hub;
    else fallbackAutomationHub = hub;
    return hub;
}

export const lvAutomation = {
    registerRule(rule: LvAutomationRule): () => void {
        return getAutomationHub().registerRule(rule);
    },

    trigger(sourcePlugin: string, eventType: string, payload: unknown): Promise<{ triggered: number; success: number }> {
        return getAutomationHub().trigger(sourcePlugin, eventType, payload);
    },

    getRules(): LvAutomationRule[] {
        return getAutomationHub().getRules();
    },

    toggleRule(ruleId: string, enabled: boolean): void {
        getAutomationHub().toggleRule(ruleId, enabled);
    }
};

/* ========================================================================= */
/* 13b. 小驴罗盘 · 独立分类设置窗口 (Section-Driven Launchpad Settings)       */
/* ========================================================================= */

export interface LvConfigSectionDef {
    id: string;
    title: string;
    icon: string;
    badge?: string;
    render: (panel: HTMLElement, toast: (msg?: string) => void) => void;
}

function getSharedCustomConfigSections(): LvConfigSectionDef[] {
    return sharedSlotWin<LvConfigSectionDef[]>(SLOT_CUSTOM_SECTIONS, "__LV_CUSTOM_CONFIG_SECTIONS_V1__", (): LvConfigSectionDef[] => []);
}

export function registerQuickWorkspaceSection(section: LvConfigSectionDef): () => void {
    const sections = getSharedCustomConfigSections();
    sections.push(section);
    return () => {
        const idx = sections.indexOf(section);
        if (idx >= 0) sections.splice(idx, 1);
    };
}

/* ========================================================================= */
/* 14. 思源宿主新特性适配桥接 (SiYuan Host Native Bridge · v3.8.10+)         */
/* ========================================================================= */

export function safeDocTitleFromHPath(docOrPath: unknown, fallback = ""): string {
    if (!docOrPath) return fallback;

    let rawTitle = "";
    let rawPath = "";

    if (isObj(docOrPath) && docOrPath !== null) {
        const obj = docOrPath as Record<string, unknown>;
        if (isStr(obj.title) && obj.title.trim()) {
            rawTitle = obj.title.trim();
        } else if (isStr(obj.name) && obj.name.trim()) {
            rawTitle = obj.name.trim();
        }

        if (!rawTitle) {
            if (isStr(obj.hPath)) rawPath = obj.hPath;
            else if (isStr(obj.hpath)) rawPath = obj.hpath;
            else if (isStr(obj.path)) rawPath = obj.path;
        }
    } else if (isStr(docOrPath)) {
        rawPath = docOrPath;
    }

    if (!rawTitle && rawPath) {
        let clean = rawPath.trim().replace(/\.sy$/i, "");
        if (clean.endsWith("/")) clean = clean.slice(0, -1);
        const lastSlash = clean.lastIndexOf("/");
        rawTitle = lastSlash >= 0 ? clean.slice(lastSlash + 1) : clean;
    }

    if (!rawTitle) return fallback;

    const plain = rawTitle.replace(/<[^>]+>/g, "").trim();
    return plain || fallback;
}

function getHostSiyuan(): any {
    try {
        const g = getGlobal();
        const w = getW() ? (getW() as any) : null;
        const req = isFn(g?.require) ? g.require : (isFn(w?.require) ? w.require : null);
        if (req) { try { const s = req("siyuan"); if (s) return s; } catch { /* ignore */ } }
        return g?.siyuan || g?.window?.siyuan || w?.siyuan || null;
    } catch { return null; }
}

export async function showDocTreeNativeMenu(options: {
    notebookId: string;
    docId?: string;
    position?: { x: number; y: number; w?: number; h?: number };
}): Promise<boolean> {
    return await (await loadCompass()).showDocTreeNativeMenu(options);
}

export async function openNativeAssetPicker(options?: {
    exts?: string[];
    match?: string;
}): Promise<{ path: string } | null> {
    return await (await loadCompass()).openNativeAssetPicker(options);
}

export type NativeDockDirection = "Left" | "Right" | "Bottom" | "left" | "right" | "bottom";

export function toggleNativeDock(dock: NativeDockDirection, visible?: boolean): boolean {
    try {
        const siyuan = getHostSiyuan();
        const norm = (dock.charAt(0).toUpperCase() + dock.slice(1).toLowerCase()) as "Left" | "Right" | "Bottom";
        const fn = siyuan?.[`toggle${norm}Dock`];
        if (isFn(fn)) {
            fn(visible);
            return true;
        }
    } catch { /* ignore */ }
    return false;
}

export function isNativeDockVisible(dock: NativeDockDirection): boolean | null {
    try {
        const siyuan = getHostSiyuan();
        const norm = (dock.charAt(0).toUpperCase() + dock.slice(1).toLowerCase()) as "Left" | "Right" | "Bottom";
        const fn = siyuan?.[`is${norm}DockVisible`];
        if (isFn(fn)) {
            return Boolean(fn());
        }
    } catch { /* ignore */ }
    return null;
}

export function isLvSyncLockError(err: unknown): boolean {
    if (!err) return false;
    let msg = "";
    if (isStr(err)) {
        msg = err;
    } else if (err instanceof Error) {
        msg = `${err.message || ""} ${err.stack || ""}`;
    } else if (isObj(err)) {
        const obj = err as Record<string, unknown>;
        msg = `${String(obj.msg || "")} ${String(obj.message || "")} ${String(obj.data || "")}`;
    }
    const lower = msg.toLowerCase();
    return (
        msg.includes("正在应用同步改动") ||
        msg.includes("同步过程中") ||
        msg.includes("同步中止") ||
        msg.includes("正在同步") ||
        lower.includes("database is locked") ||
        lower.includes("busy") ||
        lower.includes("resource locked") ||
        lower.includes("file is locked")
    );
}

export async function lvWithSyncRetry<T>(
    operation: () => Promise<T>,
    options?: {
        maxRetries?: number;
        baseDelayMs?: number;
        onRetry?: (attempt: number, delayMs: number, err: unknown) => void;
    }
): Promise<T> {
    const maxRetries = options?.maxRetries ?? 3;
    const baseDelay = options?.baseDelayMs ?? 500;
    let lastError: unknown;
    for (let attempt = 1; attempt <= maxRetries + 1; attempt += 1) {
        try {
            return await operation();
        } catch (err) {
            lastError = err;
            if (attempt <= maxRetries && isLvSyncLockError(err)) {
                const delayMs = Math.round(baseDelay * Math.pow(2, attempt - 1));
                options?.onRetry?.(attempt, delayMs, err);
                await new Promise((resolve) => setTimeout(resolve, delayMs));
                continue;
            }
            throw err;
        }
    }
    throw lastError;
}

export const lvHostBridge = {
    safeDocTitleFromHPath,
    showDocTreeNativeMenu,
    openNativeAssetPicker,
    toggleNativeDock,
    isNativeDockVisible,
    lvAiPost,
    installLvAiProgressSuppressor,
    syncLvAiProgressSuppression,
    createLvAiProgressTracker,
    getLvAiPresetStages,
    mountLvAiThinkingCard,
    openLvAiWaitOverlay,
    withLvAiWait,
    isLvSyncLockError,
    lvWithSyncRetry,
    openJoinQqGroup,
    openSponsorModal,
};

/* ========================================================================= */
/* 15. 小驴全能块助手通用中枢与资产库 (Universal Block Assistant & Action Store) */
/* ========================================================================= */

export type UniversalBlockActionCategory =
    | "flashcard"
    | "study"
    | "reading"
    | "native"
    | "organization"
    | "time"
    | "clipboard"
    | "community"
    | "plugin";

export interface UniversalBlockAction {
    id: string;
    group: string; // group / category
    label: string;
    subtitle?: string;
    glyph: string;
    featured?: boolean;
    badgeText?: string;
    sourcePlugin?: string;
    sourcePluginId?: string;
    sourceType?: "native" | "ecosystem" | "community" | "plugin-discovery" | "custom";
    destructive?: boolean;
    supportsBatch?: boolean;
    singleOnly?: boolean;
    preferredBlockKinds?: string[];
    excludedBlockKinds?: string[];
    tags?: string[];
    installed?: boolean;
    requiresPlugin?: string;
    enabledByDefault?: boolean;
    isPinnedByDefault?: boolean;
    readOnlySafe?: boolean;
    getDynamicLabel?: (snapshot?: any) => string;
    isAvailable?: (snapshot: any) => boolean;
    execute: (blockID: string, snapshot?: any, batchIDs?: string[]) => void | Promise<void>;
}

export interface BlockActionStoreConfig {
    version: number;
    enabledActionIds: string[];
    pinnedActionIds: string[];
    doubleClickActionId?: string;
    customSortOrder?: string[];
    updatedAt?: number;
}

export interface CustomBlockActionDef {
    id: string;
    label: string;
    subtitle?: string;
    glyph: string;
    group: string;
    actionType: "prefix-suffix" | "attr";
    prefix?: string;
    suffix?: string;
    attrKey?: string;
    attrValue?: string;
    createdAt?: number;
}

const BLOCK_ASSISTANT_MASTER_STORAGE_KEY = "lv_block_assistant_enabled_v1";

function invalidateBlockAssistantConfigCache(key?: string | null): void {
    if (!key || key === BLOCK_ASSISTANT_MASTER_STORAGE_KEY) getBaSharedState().cachedEnabled = null;
    if (!key || key === LV_ECOSYSTEM_TOGGLES_KEY || key === BLOCK_ASSISTANT_MASTER_STORAGE_KEY) getEcosystemToggleCache().value = null;
    if (!key || key === "lv_block_assistant_store_v1" || key === "lv_block_action_store_v1") {
        getInitializedChunkSync(CK_BA)?.invalidateStoreConfigCache?.();
    }
}

function readBlockAssistantEnabled(): boolean {
    const ba = getBaSharedState() as any;
    if (ba.cachedEnabled !== null) return ba.cachedEnabled;
    try {
        if (typeof localStorage === "undefined") return false;
        const raw = localStorage.getItem(BLOCK_ASSISTANT_MASTER_STORAGE_KEY);
        if (raw === "true") { ba.cachedEnabled = true; return true; }
        if (raw === "false") { ba.cachedEnabled = false; return false; }
        const migrated = Boolean(getInitializedChunkSync(CK_BA)?.hasLegacyBlockAssistantCustomization?.(localStorage));
        if (!migrated) ba.noExplicitLs = true;
        try { localStorage.setItem(BLOCK_ASSISTANT_MASTER_STORAGE_KEY, migrated ? "true" : "false"); } catch { /* ignore */ }
        ba.cachedEnabled = migrated;
        return migrated;
    } catch { return false; }
}

function writeBlockAssistantEnabled(enabled: boolean): void {
    const normalized = Boolean(enabled);
    const ba = getBaSharedState() as any;
    ba.cachedEnabled = normalized;
    ba.noExplicitLs = false;
    getEcosystemToggleCache().value = null;
    try {
        if (typeof localStorage !== "undefined") {
            localStorage.setItem(BLOCK_ASSISTANT_MASTER_STORAGE_KEY, normalized ? "true" : "false");
        }
    } catch { /* ignore */ }
}

function notifyPrefsDirty(): void {
    const ba = getBaSharedState() as any;
    ba.writeEpoch = (ba.writeEpoch || 0) + 1;
    ba.noExplicitLs = false;
    runWithBaStoreChunk((c) => c.savePrefsToDisk?.(ba.writeEpoch));
}

export interface LvBaBadgeResult { isCard?: boolean; dotColor?: string; tooltipHint?: string; }
export type LvBaBadgeProvider = (blockID: string, el?: HTMLElement | null) => LvBaBadgeResult | null;
export interface UniversalBlockAssistantHub {
    version: string;
    protocolVersion?: number;
    hotkey: string;
    registerBadgeProvider?: (id: string, fn: LvBaBadgeProvider) => () => void;
    refreshCapsule?: (blockID?: string) => void;
    leaderPlugin: string | null;
    isEnabled: () => boolean;
    setEnabled: (enabled: boolean) => void;
    dispose: () => void;
    register: (action: UniversalBlockAction) => () => void;
    getActions: (force?: boolean) => UniversalBlockAction[];
    getEnabledActions: (force?: boolean, snapshot?: BlockSnapshot | string | null) => UniversalBlockAction[];
    getPinnedActions: (force?: boolean, snapshot?: BlockSnapshot | string | null) => UniversalBlockAction[];
    getAvailableActions?: (blockIDOrSnapshot: BlockSnapshot | string, force?: boolean) => UniversalBlockAction[];
    getBlockSnapshot?: (blockID: string, el?: HTMLElement | null) => BlockSnapshot;
    ensureLeader: (pluginId: string, openMenuFn?: (blockID: string, anchor: HTMLElement) => void) => () => void;
    openMenu: (blockID: string, anchor: HTMLElement) => void;
    getStoreConfig: () => BlockActionStoreConfig;
    saveStoreConfig: (config: BlockActionStoreConfig) => void;
    resetStoreConfig: () => BlockActionStoreConfig;
    getDoubleClickActionId?: () => string;
    setDoubleClickActionId?: (actionId: string) => string;
    executeDoubleClickAction?: (blockID: string, snapshot?: BlockSnapshot | null) => Promise<{ ok: boolean; status: string; actionId: string }>;
    onDisable?: (cb: () => void) => () => void;
    openStoreDialog: (options?: { onConfigChange?: (config: BlockActionStoreConfig) => void }) => void;
    scanPlugins: (force?: boolean) => UniversalBlockAction[];
    getScanCacheStatus?: () => {
        lastScanTime: number;
        scanCount: number;
        fingerprint: string;
        ttlMs: number;
    };
}

export const DEFAULT_BLOCK_ASSISTANT_ACTION_ID = "morph-block-type";
export const DEFAULT_DOUBLE_CLICK_ACTION_ID = "morph-block-type";
export const DOUBLE_CLICK_ACTION_DISABLED = "none";

const BA_ALIAS_FALLBACK: Record<string, string> = {
    "speedswitch-workbench": "copy-code-for-snippet",
    "add-checkin-item": "bind-checkin-item",
    "toggle-fold-block": "toggle-block-fold",
    "native-clone-block": "duplicate-block",
};
function normalizeBlockActionId(raw: unknown): string {
    const s = String(raw ?? "").trim();
    return getInitializedChunkSync(CK_BA)?.normalizeBlockActionId?.(raw) ?? (BA_ALIAS_FALLBACK[s] || s);
}
function normalizeDoubleClickActionId(raw: unknown): string {
    return getInitializedChunkSync(CK_BA)?.normalizeDoubleClickActionId?.(raw) ?? (String(raw ?? "").trim() || DEFAULT_DOUBLE_CLICK_ACTION_ID);
}
const BA_FALLBACK_ENABLED = "morph-block-type,focus-block,copy-embed-ref,toggle-block-fold,duplicate-block,native-move-up,native-move-down,insert-block-above,insert-block-below,cut-block,delete-block,copy-block-content,copy-block-ref,copy-plain-text,copy-block-id,edit-card-qa,make-cloze,make-occlusion,make-superblock-card,add-to-deck,to-exam-question,exam-ai-generate,to-glean-library,ghostreader-explain,capture-quote-common,contacts-interaction,bind-checkin-item,add-memo,copy-code-for-snippet,community-mindmap,plugin-pangu-spacing,plugin-convert-punctuation,plugin-database-attr,plugin-wordcount,plugin-toc-locate,plugin-mermaid-zoom".split(",");
function defaultBaStoreConfig(): BlockActionStoreConfig {
    return {
        version: 1,
        enabledActionIds: [...BA_FALLBACK_ENABLED],
        pinnedActionIds: [0, 1, 12, 3, 4].map((i) => BA_FALLBACK_ENABLED[i]!),
        doubleClickActionId: DEFAULT_DOUBLE_CLICK_ACTION_ID,
    };
}
function readStoreConfigFromStorage(): BlockActionStoreConfig {
    const c = getInitializedChunkSync(CK_BA);
    if (c?.readStoreConfigFromStorage) return c.readStoreConfigFromStorage();
    try {
        const ls = getSafeLocalStorage();
        const raw = ls?.getItem("lv_block_assistant_store_v1") || ls?.getItem("lv_block_action_store_v1");
        if (raw) {
            const p = JSON.parse(raw);
            if (p && isArr(p.enabledActionIds) && isArr(p.pinnedActionIds)) {
                return { ...p, doubleClickActionId: normalizeDoubleClickActionId(p.doubleClickActionId) };
            }
        }
    } catch { /* ignore */ }
    return defaultBaStoreConfig();
}
function writeStoreConfigToStorage(cfg: BlockActionStoreConfig): void {
    runWithBaStoreChunk((c) => c.writeStoreConfigToStorage(cfg));
}

interface LvBaSharedState {
    sharedBlockActions: Map<string, UniversalBlockAction>;
    customRegisteredActionIds: Set<string>;
    leader: string | null;
    openFn: ((blockID: string, anchor: HTMLElement) => void) | null;
    openFns: Map<string, (blockID: string, anchor: HTMLElement) => void>;
    owners: Set<string>;
    disableHooks: Set<() => void>;
    badgeProviders: Map<string, LvBaBadgeProvider>;
    cachedEnabled: boolean | null;
}
function getBaSharedState(): LvBaSharedState {
    return sharedWinSlot<LvBaSharedState>("__LV_BA_SHARED_STATE_V1__", (): LvBaSharedState => ({
        sharedBlockActions: new Map(), customRegisteredActionIds: new Set(), leader: null,
        openFn: null, openFns: new Map(), owners: new Set(), disableHooks: new Set(),
        badgeProviders: new Map(), cachedEnabled: null,
    }));
}

class Tier4AuthorizationError extends Error {
    constructor(message: string) { super(message); this.name = "Tier4AuthorizationError"; }
}
function resolveBlockAssistantSourcePlugin(): string {
    try {
        const leader = getBaSharedState().leader;
        const pid = leader ? normalizeLvPluginId(leader) : "";
        if (pid && (LV_ECOSYSTEM_PLUGIN_IDS as readonly string[]).includes(pid)) return pid;
    } catch { /* ignore */ }
    return "siyuan-lv-cards";
}
/** 判定「降级桩」：由 lv-notice-kit 本地兜底创建的 hub 副本。
 *  桩必须可被真 hub 升级替换 —— 旧实现把桩永久钉在 window.__LV_AI_HUB__ 上，
 *  之后真 AI hub chunk 加载完也拿回桩，导致全生态一直走离线兜底。 */
function isDegradedAiHubStub(hub: any): boolean {
    return Boolean(hub && isObj(hub) && hub.__lvDegradedStub === true);
}
function ensureNoticeKitAiHubMounted(): any {
    const g = typeof globalThis !== "undefined" ? (globalThis as any) : null;
    const w = typeof window !== "undefined" ? (window as any) : null;
    const existing = w?.__LV_AI_HUB__ ?? g?.__LV_AI_HUB__ ?? null;
    if (existing && !isDegradedAiHubStub(existing)) {
        if (w && w.__LV_AI_HUB__ !== existing) w.__LV_AI_HUB__ = existing;
        return existing;
    }
    // 真 hub 优先：共享路由代理 / 外置 hub chunk 一旦可用就顶掉降级桩
    try {
        if (typeof w?.ensureSharedAiHubMounted === "function") {
            const h = w.ensureSharedAiHubMounted();
            if (h && !isDegradedAiHubStub(h)) { if (w) w.__LV_AI_HUB__ = h; if (g) g.__LV_AI_HUB__ = h; return h; }
        }
        if (typeof w?.getSharedAiRouter === "function") {
            const h = w.getSharedAiRouter()?.getHubDelegate?.();
            if (h && !isDegradedAiHubStub(h)) { if (w) w.__LV_AI_HUB__ = h; if (g) g.__LV_AI_HUB__ = h; return h; }
        }
    } catch { /* ignore */ }
    if (existing) return existing;
    const stats = { activeRequests: 0, totalRequests: 0, fallbackCount: 0 };
    const api = {
        protocol: 200,
        async runTask(p: any): Promise<any> {
            stats.activeRequests++; stats.totalRequests++;
            try {
                if (p?.requiresBatchConfirm === true || p?.batchMutation) {
                    const gr = w?.getSharedAiRouter?.();
                    if (typeof gr?.assertTier4BatchAuthorized !== "function") throw new Tier4AuthorizationError("Tier 4 authorization gate unavailable; batch request rejected");
                    gr.assertTier4BatchAuthorized(p?.batchMutation, p?.batchAuth);
                }
                const pii = p?.piiPolicy === "none" ? "none" : (p?.piiPolicy === "strict" ? "strict" : "standard");
                const ctx = p?.context || {}, focusRaw = String(ctx.focusBlockContent || "");
                const text = (pii === "none" ? focusRaw : focusRaw.replace(/\b(sk-[a-zA-Z0-9_-]{20,}|ghp_[a-zA-Z0-9]{30,}|Bearer\s+[a-zA-Z0-9._-]{20,})\b/g, "[KEY_REDACTED]").replace(/(?<!\d)(1[3-9]\d)(\d{4})(\d{4})(?!\d)/g, "$1****$3")).slice(0, 12000);
                const docAttributes = ctx.docAttributes || p?.docAttributes || {};
                const prefTier = p?.preferredTier, taskType = p?.taskType || "chat", tid = taskType === "block_skill" ? "T6" : "T1";
                const prefProv = prefTier === "siyuan_editor" || prefTier === "siyuan_legacy" ? "siyuan" : prefTier;
                const mk = (id: string, headline: string, state: string, outcome: any, blocks: any[], extra: any) => ({
                    templateId: id, headline, state, outcome, controls: { canStop: false, canBackground: false, canRetry: true }, evidence: [] as any[], blocks, actions: [] as any[],
                    meta: { promptId: p?.promptId || "legacy", promptVersion: p?.promptVersion || 1, generatedAt: new Date().toISOString(), sourceHash: focusRaw.slice(0, 16), aiSourceAttr: "editor", savedToDisk: false, ...extra },
                });
                if (p?.signal?.aborted) return mk("T6", "已取消，未发起写回", "done", { cancelReason: p?.cancelReasonHint || "user", completeness: 0 }, [], { provider: "siyuan_editor", model: "aborted", errorReason: "aborted" });
                const router = w?.getSharedAiRouter?.();
                if (router?.chat) {
                    const r = await router.chat({ messages: [{ role: "user", content: text }], taskType, preferredProvider: prefProv, preferredTier: prefTier, allowPublicFree: taskType === "block_skill" ? false : p?.allowFreePool === true, source: p?.sourcePlugin, expectedOrigin: p?.expectedOrigin, signal: p?.signal, onChunk: p?.onChunk, capability: p?.capability, promptId: p?.promptId, promptVersion: p?.promptVersion, piiPolicy: pii, docAttributes });
                    return mk(tid, r.ok ? "已完成" : "已降级本地草稿", r.ok ? "done" : "failedFallback", { completeness: r.ok ? 1 : 0 }, r.content ? [{ type: "markdown", text: r.content }] : [], { provider: r.provider === "siyuan" ? "siyuan_editor" : r.provider, model: r.model, offlineDegraded: !r.ok, errorReason: r.error });
                }
                const offRes = (id = tid) => mk(id, "当前离线或通道不可用", "failedFallback", { completeness: 0 }, [], { provider: "rule_fallback", model: "local-heuristic-engine", offlineDegraded: true, errorReason: "offline_fallback" });
                if (prefProv === "rule_fallback") return offRes();
                if (prefProv && prefProv !== "siyuan") assertLvAiChannelAllowed({ source: p?.sourcePlugin, channel: prefProv, expectedOrigin: p?.expectedOrigin });
                const aiChunk = await loadLvKitChunk(CK_AI).catch((): any => null);
                const syContent = aiChunk ? await aiChunk.lvEditorChatFallback(text, p?.signal, true) : "";
                if (syContent) return mk(tid, "已完成", "done", { completeness: 1 }, [{ type: "markdown", text: syContent }], { provider: "siyuan_editor", model: "siyuan-editor", offlineDegraded: false });
                return offRes("T6");
            } finally { stats.activeRequests = Math.max(0, stats.activeRequests - 1); }
        },
        runBlockSkill: (so: any) => api.runTask({
            requestId: `blk-${so?.blockId || "0"}-${Date.now()}`, generationNonce: 1,
            sourcePlugin: so?.sourcePlugin || resolveBlockAssistantSourcePlugin(), capability: so?.capability || "L3", taskType: "block_skill",
            promptId: `block-skill:${so?.skillId || "default"}`, promptVersion: 1,
            context: { focusBlockContent: so?.focusBlockContent || `[${so?.blockType}] ${so?.blockId}`, docAttributes: { blockId: so?.blockId, blockType: so?.blockType } },
            piiPolicy: so?.piiPolicy || "standard", allowFreePool: false,
            requiresBatchConfirm: so?.requiresBatchConfirm, batchMutation: so?.batchMutation, batchAuth: so?.batchAuth, signal: so?.signal, onChunk: so?.onChunk,
        }),
        getStats: () => ({ ...stats }),
        __lvDegradedStub: true,
    };
    // 创建期间真 hub 可能已经挂上（并发调用），再查一次，避免桩覆盖真 hub
    const late = (w?.__LV_AI_HUB__ ?? g?.__LV_AI_HUB__) ?? null;
    if (late && !isDegradedAiHubStub(late)) return late;
    try {
        const slot = getNoticeRuntimeModule("notice");
        if (slot) slot.rt.aiHub.managedHub = api;
    } catch { /* ignore */ }
    if (w) w.__LV_AI_HUB__ = api;
    if (g) g.__LV_AI_HUB__ = api;
    return api;
}
export function escapeSql(value: unknown): string {
    return String(value ?? "").replace(/'/g, "''");
}

const WINDOWS_RESERVED_NAMES = /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i;

export function sanitizeFileNameSegment(name: string, fallback = "未命名", maxLength = 80): string {
    const raw = isStr(name) ? name.trim() : "";
    if (!raw) return fallback;
    let clean = raw
        .replace(/[<>:"/\\|?*\u0000-\u001f\r\n\t#~]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/[. ]+$/g, "");
    if (WINDOWS_RESERVED_NAMES.test(clean)) {
        clean = `_${clean}`;
    }
    if (clean.length > maxLength) {
        clean = clean.slice(0, maxLength).trim().replace(/[. ]+$/g, "");
    }
    return clean || fallback;
}

export function sanitizeHPath(rawPath: string, fallback = "/未命名"): string {
    if (!rawPath || !isStr(rawPath)) return fallback;
    const parts = rawPath.split("/").map((seg) => sanitizeFileNameSegment(seg, "")).filter(Boolean);
    if (parts.length === 0) return fallback;
    return "/" + parts.join("/");
}

export function getCleanBlockText(el: HTMLElement | null | undefined): string {
    if (!el) return "";
    const src = qs(el,':scope > [contenteditable="true"]') || qs(el,'[contenteditable="true"]') || el;
    const clone = src.cloneNode(true) as HTMLElement;
    qsa(clone,".protyle-attr, .protyle-action, .protyle-gutters, .lv-card-badge-pill, .protyle-action__drag, .protyle-action__menu").forEach(n => n.remove());
    return (clone.textContent || "").replace(/[\u200B-\u200D\uFEFF]/g, "").trim();
}

const LV_BLOCK_ASSIST_EXCLUDED_SUBTREE_CLASSES = "protyle-breadcrumb,protyle-title,protyle-preview,sy__file,file-tree,b3-list--files,sy__outline,protyle-outline,layout__dockl,layout__dockr,layout__dockb,sy__bookmark,sy__backlink,sy__tag,sy__graph,sy__global,b3-dialog,b3-dialog--open,b3-menu,lv-review,lv-cards-root,lv-card-content,lv-peek-body,lv-detail-preview,protyle-title__rich,block__popover,table__cell-editor,tm-modal,tm-task-detail-note-mount,tm-tab-root".split(",");

const LV_BLOCK_ASSIST_EXCLUDED_SELECTOR = LV_BLOCK_ASSIST_EXCLUDED_SUBTREE_CLASSES.map((c) => `.${c}`).join(", ");

const LV_BLOCK_ASSIST_NON_EDITABLE_PLUGIN_CLASSES = "lv-review,lv-cards-root,lv-card-content,lv-peek-body,lv-detail-preview".split(",");

function hasClassInAncestors(el: Element | null | undefined, classNames: readonly string[]): boolean {
    let cur: Element | null | undefined = el;
    while (cur) {
        const cls = (cur.className && isStr(cur.className)) ? cur.className.split(/\s+/) : [];
        for (const c of classNames) {
            if (cls.includes(c)) return true;
        }
        cur = cur.parentElement;
    }
    return false;
}

function isInsidePluginReviewOrPreviewSubtree(el: Element | null | undefined): boolean {
    if (!el) return false;
    try {
        if (isFn(el.closest) && el.closest(LV_BLOCK_ASSIST_NON_EDITABLE_PLUGIN_CLASSES.map(c => `.${c}`).join(","))) return true;
    } catch { /* ignore */ }
    return hasClassInAncestors(el, LV_BLOCK_ASSIST_NON_EDITABLE_PLUGIN_CLASSES);
}

function isExcludedBlockAssistElement(el: Element | null | undefined): boolean {
    if (!el) return false;
    try {
        if (isFn(el.closest) && (el.closest(LV_BLOCK_ASSIST_EXCLUDED_SELECTOR) || el.closest("dialog[open]"))) {
            return true;
        }
    } catch { /* ignore */ }
    for (let c: Element | null | undefined = el; c; c = c.parentElement) {
        if (c.tagName === "DIALOG" && c.hasAttribute?.("open")) return true;
    }
    return hasClassInAncestors(el, LV_BLOCK_ASSIST_EXCLUDED_SUBTREE_CLASSES);
}

export interface BlockSnapshot {
    blockId: string;
    docId?: string;
    blockKind?: string;
    rawType?: string;
    subtype?: string;
    cleanText?: string;
    hasText?: boolean;
    hasSelection?: boolean;
    hasImage?: boolean;
    hasSvg?: boolean;
    hasMermaid?: boolean;
    isDocument?: boolean;
    isCard?: boolean;
    isAv?: boolean;
    hasAv?: boolean;
    hasCloze?: boolean;
    hasQaPattern?: boolean;
    isFolded?: boolean;
    isReadOnly?: boolean;
}

export const READ_ONLY_SAFE_BLOCK_ACTION_IDS: ReadonlySet<string> = new Set([
    "focus-block",
    "copy-block-content",
    "copy-embed-ref",
    "copy-block-ref",
    "copy-plain-text",
    "copy-block-id",
    "copy-code-for-snippet",
    "ghostreader-explain",
    "plugin-wordcount",
    "plugin-toc-locate",
    "plugin-mermaid-zoom",
]);

export function isReadOnlySafeBlockAction(action: { id?: string; readOnlySafe?: boolean } | string | null | undefined): boolean {
    if (!action) return false;
    if (isStr(action)) return READ_ONLY_SAFE_BLOCK_ACTION_IDS.has(action);
    if (action.readOnlySafe === true) return true;
    return Boolean(action.id && READ_ONLY_SAFE_BLOCK_ACTION_IDS.has(action.id));
}

export function isBlockOrProtyleReadOnly(blockID?: string, el?: HTMLElement | null): boolean {
    const c = getInitializedChunkSync(CK_BA);
    if (c?.isBlockOrProtyleReadOnly) return c.isBlockOrProtyleReadOnly(blockID, el);
    const w = getW() ? (getW() as any) : null;
    return Boolean(w?.siyuan?.isReadOnly === true || w?.isReadOnly === true || w?.siyuan?.config?.readonly === true || w?.siyuan?.isPublish === true);
}

export function isFlashcardBlockElement(el: HTMLElement | null | undefined): boolean {
    return Boolean(getInitializedChunkSync(CK_BA)?.isFlashcardBlockElement?.(el));
}

function promoteListItemPrimaryAnchor(el: HTMLElement | null | undefined): HTMLElement | null {
    if (!el || !isFn(el.getAttribute) || getAttr(el,"data-type") !== "NodeParagraph") return el || null;
    const p = el.parentElement as HTMLElement | null;
    if (!p || p.getAttribute?.("data-type") !== "NodeListItem" || !p.getAttribute?.("data-node-id")) return el;
    const ch = p.children;
    if (ch) {
        for (let i = 0; i < ch.length; i++) {
            const c = ch[i] as HTMLElement | undefined;
            if (c?.getAttribute?.("data-type") === "NodeParagraph") return c === el ? p : el;
        }
    }
    return p;
}

export function buildBlockSnapshot(blockID: string, el?: HTMLElement | null): BlockSnapshot {
    const c = getInitializedChunkSync(CK_BA);
    if (c?.buildBlockSnapshot) return c.buildBlockSnapshot(blockID, el);
    const targetEl = promoteListItemPrimaryAnchor(el || queryBlockElementById(blockID));
    const text = getCleanBlockText(targetEl);
    return {
        blockId: targetEl?.getAttribute?.("data-node-id") || blockID,
        blockKind: "paragraph",
        cleanText: text,
        hasText: text.length > 0,
        isReadOnly: isBlockOrProtyleReadOnly(blockID, targetEl),
    };
}

export function isActionAllowedForSnapshot(action: UniversalBlockAction, snapshot?: BlockSnapshot | null): boolean {
    if (!action) return false;
    if (snapshot?.isReadOnly && !isReadOnlySafeBlockAction(action)) {
        return false;
    }
    if (isFn(action.isAvailable) && snapshot) {
        try {
            return Boolean(action.isAvailable(snapshot));
        } catch {
            return false;
        }
    }
    return true;
}

export function queryBlockElementById(blockID: string, anchor?: Element | null): HTMLElement | null {
    if (!getDoc() || !isFn(getDoc().querySelectorAll) || !blockID) return null;
    try {
        const pick = (nodes: Iterable<HTMLElement> | null | undefined): HTMLElement | null => {
            if (nodes) for (const el of nodes) if (!isExcludedBlockAssistElement(el)) return el;
            return null;
        };
        const sel = `.protyle-wysiwyg [data-node-id="${blockID}"]`;
        const roots: Array<Element | Document | null | undefined> = [
            anchor?.closest?.(".protyle"),
            getDoc().querySelector?.(".layout__wnd--active .protyle:not(.fn__none)") || getDoc().querySelector?.(".layout__wnd--active .protyle"),
        ];
        for (const r of roots) { const hit = pick(r?.querySelectorAll?.<HTMLElement>(sel)); if (hit) return hit; }
        return pick(qsa(getDoc(),`.protyle:not(.fn__none) ${sel}`)) || pick(qsa(getDoc(),sel));
    } catch {
        return null;
    }
}

export interface BlockMorphTarget {
    id: string;               // 标识，如 "paragraph" | "h1" | ...
    name: string;             // 显示名，如 "普通正文"
    glyph: string;            // 符号徽章，如 "¶"
    shortcut: string;         // 单键快捷键，如 "0", "1", "T"
    category: "basic" | "heading" | "container"; // 分组
    description: string;      // 描述说明
    formatMarkdown: (content: string) => string;
}

export const BLOCK_MORPH_TARGETS: readonly BlockMorphTarget[] = ([
    ["paragraph", "普通正文", "¶", "0", 0, (c: string) => c],
    ["task", "待办任务", "☑", "T", 0, (c: string) => `* [ ] ${c}`],
    ["list", "无序列表", "•", "U", 0, (c: string) => `* ${c}`],
    ["ordered-list", "有序列表", "1.", "O", 0, (c: string) => `1. ${c}`],
    ...([1, 2, 3, 4, 5, 6] as const).map((n) => [`h${n}`, `${"一二三四五六"[n - 1]}级标题`, `H${n}`, `${n}`, 1, (c: string) => `${"#".repeat(n)} ${c}`] as const),
    ["quote", "引述高亮", "❝", "Q", 2, (c: string) => c.split(/\r?\n/).map(l => l.trim() ? `> ${l}` : ">").join("\n")],
    ["callout", "提示块", "💡", "N", 2, (c: string) => `> [!NOTE]\n> ${c}`],
    ["code", "代码块", "</>", "C", 2, (c: string) => "```\n" + c + "\n```"],
    ["math", "数学公式", "∑", "M", 2, (c: string) => "$$\n" + c + "\n$$"],
    ["superblock", "超级块", "⊞", "S", 2, (c: string) => `{{{\n${c}\n}}}`],
] as const).map(([id, name, glyph, shortcut, catIdx, formatMarkdown]) => ({ id, name, glyph, shortcut, category: (["basic", "heading", "container"] as const)[catIdx]!, description: name, formatMarkdown }));

export function extractCoreMarkdown(rawMd: string): string {
    if (!rawMd || !isStr(rawMd)) return "";
    let text = rawMd.replace(/\{:[^}]*\}\s*$/g, "").trim();
    const superMatch = text.match(/^\{\{\{(?:row|col)?\s*\r?\n([\s\S]*?)\r?\n\}\}\}$/);
    if (superMatch) return extractCoreMarkdown((superMatch[1] ?? "").trim());
    const codeMatch = text.match(/^```[^\r\n]*\r?\n([\s\S]*?)\r?\n?```$/);
    if (codeMatch) return (codeMatch[1] ?? "").trim();
    const mathMatch = text.match(/^\$\$[\s\r\n]*([\s\S]*?)[\s\r\n]*\$\$$/);
    if (mathMatch) return (mathMatch[1] ?? "").trim();
    if (/^>\s*/m.test(text)) {
        text = text.replace(/^>\s*\[![^\]]+\]\s*\r?\n?/i, "");
        text = text.split(/\r?\n/).map(line => line.replace(/^>\s?/, "")).join("\n").trim();
    }
    return text.replace(/^([-*+]\s*\[[ xX]\]\s*)/, "").replace(/^([-*+]\s+)/, "").replace(/^(\d+\.\s+)/, "").replace(/^(#{1,6}\s+)/, "").trim();
}

export function detectCurrentBlockType(el: HTMLElement | null, rawMd?: string): string {
    if (el) {
        const type = getAttr(el,"data-type"), subtype = getAttr(el,"data-subtype");
        if (type === "NodeSuperBlock") return "superblock";
        if (type === "NodeHeading") return subtype && /^h[1-6]$/i.test(subtype) ? subtype.toLowerCase() : "h1";
        if (type === "NodeCallout") return "callout";
        if (type === "NodeBlockquote") return "quote";
        if (type === "NodeCodeBlock") return "code";
        if (type === "NodeMathBlock") return "math";
        const li = el.closest?.('[data-type="NodeListItem"]');
        if (li) {
            const ls = getAttr(li,"data-subtype");
            if (li.classList?.contains?.("protyle-action--task") || Boolean(li.querySelector?.(".protyle-action--task")) || ls === "t" || el.classList?.contains?.("protyle-action--task")) return "task";
            if (ls === "o") return "ordered-list";
            if (ls === "u") return "list";
        }
    }
    if (rawMd) {
        const clean = rawMd.replace(/\{:[^}]*\}\s*$/g, "").trim();
        if (/^\{\{\{(?:row|col)?\s*\r?\n/.test(clean)) return "superblock";
        if (/^```/.test(clean)) return "code";
        if (/^\$\$/.test(clean)) return "math";
        if (/^>\s*\[!/i.test(clean)) return "callout";
        if (/^>\s*/.test(clean)) return "quote";
        const mh = clean.match(/^(#{1,6})\s+/);
        if (mh && mh[1]) return `h${mh[1].length}`;
        if (/^[-*+]\s*\[[ xX]\]/.test(clean)) return "task";
        if (/^\d+\.\s+/.test(clean)) return "ordered-list";
        if (/^[-*+]\s+/.test(clean)) return "list";
    }
    return "paragraph";
}
export async function morphBlockTypeTo(blockID: string, targetType: string, options?: any): Promise<boolean> { try { return await (await loadLvKitChunk(CK_BA)).morphBlockTypeTo(blockID, targetType, options); } catch { return false; } }
export function openBlockTypeMorphPicker(blockID: string, anchor?: HTMLElement | null, onSelected?: (t: string) => void | Promise<void>, options?: any): () => void {
    const c = getInitializedChunkSync(CK_BA);
    if (c) return c.openBlockTypeMorphPicker(blockID, anchor, onSelected, options);
    let disposed = false;
    let innerDispose: (() => void) | null = null;
    void loadLvKitChunk(CK_BA).then((ch) => {
        if (!disposed) innerDispose = ch.openBlockTypeMorphPicker(blockID, anchor, onSelected, options);
    }).catch(() => {});
    return () => {
        disposed = true;
        try { innerDispose?.(); } catch { /* ignore */ }
    };
}

    const EDITOR_ZERO_TOUCH_ANCESTOR_SELECTOR = ".protyle-wysiwyg, [data-node-id], .protyle-attr, [contenteditable='true']";

    const isInsideEditorZeroTouchSubtree = (el: Element | null | undefined): boolean => {
        if (!el) return false;
        const htmlEl = el as HTMLElement;
        if (isFn(htmlEl.closest)) {
            try {
                if (htmlEl.closest(EDITOR_ZERO_TOUCH_ANCESTOR_SELECTOR)) return true;
            } catch { /* ignore */ }
        }
        const body = getDoc() ? getDoc().body : null;
        let cur: HTMLElement | null = htmlEl;
        let depth = 0;
        while (cur && cur !== body && depth < 64) {
            if (
                cur.classList?.contains?.("protyle-wysiwyg") ||
                cur.classList?.contains?.("protyle-attr") ||
                cur.hasAttribute?.("data-node-id") ||
                cur.getAttribute?.("contenteditable") === "true"
            ) {
                return true;
            }
            cur = cur.parentElement;
            depth++;
        }
        return false;
    };

    const isDetachedBodyPortalNode = (el: Element | null | undefined): el is HTMLElement => {
        if (!el || !getDoc() || !getDoc().body) return false;
        const htmlEl = el as HTMLElement;
        if (htmlEl.parentElement !== document.body) return false;
        return !isInsideEditorZeroTouchSubtree(htmlEl);
    };

    const removeDetachedBodyPortalById = (id: string): void => {
        if (!getDoc() || !getDoc().body) return;
        try {
            const el = byId(id);
            if (isDetachedBodyPortalNode(el)) {
                el.remove();
            }
        } catch { /* ignore */ }
    };

    const removeDetachedBodyPortalsBySelector = (selector: string): void => {
        if (!getDoc() || !getDoc().body || !isFn(getDoc().querySelectorAll)) return;
        try {
            qsa(getDoc(),selector)?.forEach((el) => {
                try {
                    if (isDetachedBodyPortalNode(el)) {
                        el.remove();
                    }
                } catch { /* ignore */ }
            });
        } catch { /* ignore */ }
    };

    const cleanupLegacyBlockAssistantDomResiduesGlobal = (opts?: { keepStoreDialog?: boolean }) => {
        if (!getDoc() || !getDoc().body) return;
        for (const id of ["lv-block-focus-highlight-overlay","lv-shared-block-capsule","lv-block-assistant-portal","lv-block-type-picker-root","lv-block-ai-result-card"]) removeDetachedBodyPortalById(id);
        if (!opts?.keepStoreDialog) removeDetachedBodyPortalById("lv-block-action-store-mask");
        removeDetachedBodyPortalsBySelector(".lv-shared-ba-capsule, .lv-bam, .lv-bam-mobile-mask, .lv-card-badge-pill");
    };

function getBlockAssistantHub(): UniversalBlockAssistantHub {
    const ba = getBaSharedState();
    const w = getW() ? (getW() as unknown as { __LV_BLOCK_ASSISTANT_HUB__?: UniversalBlockAssistantHub }) : {};
    const existingHub = w.__LV_BLOCK_ASSISTANT_HUB__ as any;
    if (existingHub && isFn(existingHub.getStoreConfig) && isNum(existingHub.protocolVersion) && existingHub.protocolVersion >= 500) return existingHub;
    if (existingHub) {
        try {
            if (isFn(existingHub.getActions)) for (const act of existingHub.getActions()) if (act?.id && !ba.sharedBlockActions.has(act.id)) ba.sharedBlockActions.set(act.id, act);
            if (existingHub.leaderPlugin) ba.owners.add(existingHub.leaderPlugin);
            existingHub.dispose?.();
        } catch { /* ignore */ }
    }
    let baUiEpoch = 0;
    const openStoreDialog = (opts?: { onConfigChange?: (config: BlockActionStoreConfig) => void }) => {
        const epoch = baUiEpoch;
        return runWithBaStoreChunk((c) => { if (baUiEpoch === epoch) return c.openStoreDialog(opts); });
    };
    const scanPlugins = (force = false): UniversalBlockAction[] => getInitializedChunkSync(CK_BA)?.scanPlugins?.(force) ?? Array.from(ba.sharedBlockActions.values());
    const isCardsLeaderActive = (): boolean => ba.openFns.has("siyuan-lv-cards") || Boolean(getDoc() && byId("lv-cards-floating-pill"));

    const getDoubleClickActionIdInternal = (): string => {
        return normalizeDoubleClickActionId(readStoreConfigFromStorage().doubleClickActionId);
    };

    const executeDoubleClickActionInternal = async (blockID: string, snapshotOrEl?: BlockSnapshot | HTMLElement | null) => {
        const c = await loadLvKitChunk(CK_BA);
        return await c.executeDoubleClickActionInternal(blockID, snapshotOrEl);
    };

    const canSyncSharedCapsule = (): boolean =>
        !!getDoc() &&
        readBlockAssistantEnabled() &&
        !isIsolatedSettingsOrChildWindow() &&
        !isCardsLeaderActive() &&
        (ba.owners.size > 0 || Boolean(ba.leader));

    const syncSharedCapsuleState = () => {
        if (!canSyncSharedCapsule()) {
            baUiEpoch++;
            getInitializedChunkSync(CK_BA)?.teardownSharedCapsuleController?.();
            cleanupLegacyBlockAssistantDomResiduesGlobal({ keepStoreDialog: true });
            return;
        }
        const epoch = baUiEpoch;
        runWithBaStoreChunk((c) => {
            if (baUiEpoch === epoch && canSyncSharedCapsule()) c.syncSharedCapsuleState();
        });
    };

    const disposeBlockAssistantUi = (opts?: { keepStoreDialog?: boolean }) => {
        baUiEpoch++;
        getInitializedChunkSync(CK_BA)?.teardownSharedCapsuleController?.();
        if (getDoc()) {
            cleanupLegacyBlockAssistantDomResiduesGlobal(opts);
        }
        for (const hook of Array.from(ba.disableHooks)) {
            try { hook(); } catch { /* ignore */ }
        }
    };

    const setBlockAssistantEnabledInternal = (next: boolean, opts?: { keepStoreDialog?: boolean }): void => {
        const enabled = Boolean(next);
        writeBlockAssistantEnabled(enabled);
        const ba = getBaSharedState() as any;
        ba.baWriteEpoch = (ba.baWriteEpoch || 0) + 1;
        notifyPrefsDirty();
        if (!enabled) {
            disposeBlockAssistantUi(opts);
        } else {
            syncSharedCapsuleState();
        }
        try {
            if (getW() && isFn(getW().dispatchEvent)) {
                getW().dispatchEvent(new CustomEvent("lv-block-assistant-toggle", { detail: { enabled } }));
            }
        } catch { /* ignore */ }
    };

    const builtinFallbackOpenMenuFn = (blockID: string, anchor: HTMLElement): void => {
        if (!readBlockAssistantEnabled() || !getDoc() || !getDoc().body) return;
        const epoch = baUiEpoch;
        runWithBaStoreChunk((c) => {
            if (baUiEpoch === epoch && readBlockAssistantEnabled()) {
                c.openUniqueBamMenu(blockID, anchor, { onClosedByTrigger: () => c.notifyMenuClosedByTrigger?.() });
            }
        });
    };
    const resolveBlockSnapshot = (blockIDOrSnapshot?: BlockSnapshot | string | null): BlockSnapshot | null => {
        if (!blockIDOrSnapshot) return null;
        if (isStr(blockIDOrSnapshot)) {
            return buildBlockSnapshot(blockIDOrSnapshot);
        }
        return blockIDOrSnapshot;
    };

    const refreshCapsuleInternal = (blockID?: string): void => {
        if (!readBlockAssistantEnabled() || isCardsLeaderActive()) {
            getInitializedChunkSync(CK_BA)?.unmountSharedCapsule?.(false);
            return;
        }
        const epoch = baUiEpoch;
        runWithBaStoreChunk((c) => {
            if (baUiEpoch === epoch && readBlockAssistantEnabled() && !isCardsLeaderActive()) {
                c.refreshCapsuleInternal(blockID);
            }
        });
    };
    const hub: UniversalBlockAssistantHub = {
        version: "5.0.0", protocolVersion: 500, hotkey: "Alt+B",
        registerBadgeProvider(id: string, fn: LvBaBadgeProvider): () => void {
            if (!id || !isFn(fn)) return () => {};
            ba.badgeProviders.set(id, fn); refreshCapsuleInternal();
            return () => { if (ba.badgeProviders.get(id) === fn) { ba.badgeProviders.delete(id); refreshCapsuleInternal(); } };
        },
        refreshCapsule(blockID?: string): void { refreshCapsuleInternal(blockID); },
        get leaderPlugin() { return ba.leader; },
        isEnabled(): boolean {
            return readBlockAssistantEnabled();
        },
        setEnabled(next: boolean): void {
            setBlockAssistantEnabledInternal(next);
        },
        dispose(): void {
            disposeBlockAssistantUi();
        },
        onDisable(cb: () => void): () => void {
            if (!isFn(cb)) return () => {};
            ba.disableHooks.add(cb);
            return () => {
                ba.disableHooks.delete(cb);
            };
        },
        register(action: UniversalBlockAction): () => void { ba.customRegisteredActionIds.add(action.id); ba.sharedBlockActions.set(action.id, action); return () => { ba.customRegisteredActionIds.delete(action.id); ba.sharedBlockActions.delete(action.id); }; },
        getActions(force = false): UniversalBlockAction[] {
            scanPlugins(force);
            return Array.from(ba.sharedBlockActions.values());
        },
        getEnabledActions(force = false, snapshotOrBlockId?: BlockSnapshot | string | null): UniversalBlockAction[] {
            scanPlugins(force);
            const cfg = readStoreConfigFromStorage();
            const enabledSet = new Set(cfg.enabledActionIds);
            const snap = resolveBlockSnapshot(snapshotOrBlockId);
            return Array.from(ba.sharedBlockActions.values())
                .filter((a) => a.installed !== false && enabledSet.has(a.id) && isActionAllowedForSnapshot(a, snap));
        },
        getPinnedActions(force = false, snapshotOrBlockId?: BlockSnapshot | string | null): UniversalBlockAction[] {
            scanPlugins(force);
            const cfg = readStoreConfigFromStorage();
            const snap = resolveBlockSnapshot(snapshotOrBlockId);
            return cfg.pinnedActionIds
                .map(id => ba.sharedBlockActions.get(id))
                .filter((a): a is UniversalBlockAction => Boolean(a))
                .filter((a) => a.installed !== false && isActionAllowedForSnapshot(a, snap));
        },
        getAvailableActions(blockIDOrSnapshot: BlockSnapshot | string, force = false): UniversalBlockAction[] {
            scanPlugins(force);
            const snap = resolveBlockSnapshot(blockIDOrSnapshot);
            return Array.from(ba.sharedBlockActions.values())
                .filter((a) => a.installed !== false && isActionAllowedForSnapshot(a, snap));
        },
        getBlockSnapshot(blockID: string, el?: HTMLElement | null): BlockSnapshot {
            return buildBlockSnapshot(blockID, el);
        },
        ensureLeader(pluginId: string, openMenuFn?: (blockID: string, anchor: HTMLElement) => void): () => void {
            ba.owners.add(pluginId);
            if (openMenuFn) {
                ba.openFns.set(pluginId, openMenuFn);
            }
            const curHasCustom = ba.leader ? ba.openFns.has(ba.leader) : false;
            if (!ba.leader || (openMenuFn && !curHasCustom)) {
                ba.leader = pluginId;
                ba.openFn = openMenuFn || builtinFallbackOpenMenuFn;
            }
            scanPlugins(true);
            syncSharedCapsuleState();
            if (!(ba as any).prefsSynced) {
                const sc = getInitializedChunkSync(CK_BA);
                if (sc) sc.syncPrefsFromDisk?.();
                else if (typeof setTimeout === "function") setTimeout(() => { if (!(ba as any).prefsSynced) runWithBaStoreChunk((c) => c.syncPrefsFromDisk?.()); }, 0);
            }
            return () => {
                ba.owners.delete(pluginId);
                ba.openFns.delete(pluginId);
                if (ba.leader === pluginId) {
                    let nextLeader: string | null = null;
                    for (const owner of ba.owners) {
                        if (ba.openFns.has(owner)) {
                            nextLeader = owner;
                            break;
                        }
                    }
                    if (!nextLeader) {
                        nextLeader = ba.owners.values().next().value || null;
                    }
                    ba.leader = nextLeader;
                    ba.openFn = nextLeader ? (ba.openFns.get(nextLeader) || builtinFallbackOpenMenuFn) : null;
                }
                scanPlugins(true);
                syncSharedCapsuleState();
            };
        },
        openMenu(blockID: string, anchor: HTMLElement): void {
            if (!readBlockAssistantEnabled() || (anchor && isInsidePluginReviewOrPreviewSubtree(anchor))) return;
            const fn = ba.openFn || (ba.leader ? builtinFallbackOpenMenuFn : null);
            fn?.(blockID, anchor);
        },
        getStoreConfig: () => readStoreConfigFromStorage(),
        saveStoreConfig: (c: BlockActionStoreConfig) => writeStoreConfigToStorage(c),
        resetStoreConfig: () => { const c = getInitializedChunkSync(CK_BA); if (c?.resetStoreConfigToDefault) return c.resetStoreConfigToDefault(); const def = defaultBaStoreConfig(); writeStoreConfigToStorage(def); return def; },
        getDoubleClickActionId: () => getDoubleClickActionIdInternal(),
        setDoubleClickActionId: (id: string) => { const n = normalizeDoubleClickActionId(id); writeStoreConfigToStorage({ ...readStoreConfigFromStorage(), doubleClickActionId: n }); return n; },
        executeDoubleClickAction: (id: string, snap?: BlockSnapshot | null) => executeDoubleClickActionInternal(id, snap || null),
        openStoreDialog,
        scanPlugins,
        getScanCacheStatus: () => getInitializedChunkSync(CK_BA)?.getScanCacheStatus?.() ?? { lastScanTime: 0, scanCount: 0, fingerprint: "", ttlMs: 5000 },
    };

    if (getW()) {
        const wAny = getW() as any;
        wAny.__LV_BLOCK_ASSISTANT_HUB__ = hub;
        wAny.__LV_BA_SET_ENABLED__ = setBlockAssistantEnabledInternal;
        wAny.__LV_BA_CANCEL_SCHEDULE__ = () => getInitializedChunkSync(CK_BA)?.cancelPendingCapsuleSchedule?.();
        wAny.__LV_BA_UNMOUNT__ = (d?: boolean) => getInitializedChunkSync(CK_BA)?.unmountSharedCapsule?.(d);
        wAny.LvBlockAssistant = Object.assign({
            registerAction: (a: UniversalBlockAction) => hub.register(a),
            getBlockSnapshot: (id: string, el?: HTMLElement | null) => buildBlockSnapshot(id, el),
            executeAction: async (actionId: string, blockID: string, snapshot?: any) => {
                const snap = resolveBlockSnapshot(snapshot || blockID), act = hub.getActions().find(a => a.id === normalizeBlockActionId(actionId));
                if (!act || act.installed === false || !isActionAllowedForSnapshot(act, snap)) { if (snap?.isReadOnly) showMessage("当前文档处于只读状态，已拦截写入操作", 1800, "info", "块助手"); return; }
                await act.execute?.(blockID, snap);
            },
            scanInstalledPlugins: (f?: boolean) => hub.scanPlugins(f),
            getSharedCapsuleStatus: () => getInitializedChunkSync(CK_BA)?.getSharedCapsuleStatus?.() ?? { wired: false, mounted: false, activeBlockId: null, cardsLeaderActive: isCardsLeaderActive() },
            openTypePicker: (id: string, anchor?: HTMLElement | null) => openBlockTypeMorphPicker(id, anchor),
            morphType: (id: string, t: string) => morphBlockTypeTo(id, t),
            morphTargets: BLOCK_MORPH_TARGETS,
        }, hub);
    }
    cleanupLegacyBlockAssistantDomResiduesGlobal();
    return hub;
}

function baSafe<T>(fn: (h: UniversalBlockAssistantHub) => T, fb: T): T {
    try { return fn(getBlockAssistantHub()); } catch { return fb; }
}

const baCall = <K extends keyof UniversalBlockAssistantHub>(k: K, fb: any) => (...a: any[]) => baSafe((h: any) => h[k]?.(...a) ?? fb, fb);
export const lvBlockAssistant = {
    hotkey: "Alt+B" as const,
    isEnabled: () => baSafe(h => h.isEnabled(), readBlockAssistantEnabled()),
    setEnabled(next: boolean) { baSafe(h => h.setEnabled(next), undefined); if (!getInitializedChunkSync(CK_BA)) writeBlockAssistantEnabled(Boolean(next)); },
    dispose: baCall("dispose", undefined),
    onDisable: baCall("onDisable", () => {}),
    registerBadgeProvider: baCall("registerBadgeProvider", () => {}),
    refreshCapsule: baCall("refreshCapsule", undefined),
    registerAction: baCall("register", () => {}),
    getActions: (force = false) => baSafe(h => h.getActions(force), Array.from(getBaSharedState().sharedBlockActions.values())),
    getEnabledActions: baCall("getEnabledActions", []),
    getPinnedActions: baCall("getPinnedActions", []),
    getAvailableActions: baCall("getAvailableActions", []),
    getBlockSnapshot: (blockID: string, el?: HTMLElement | null) => buildBlockSnapshot(blockID, el),
    ensureLeader: baCall("ensureLeader", () => {}),
    openMenu: baCall("openMenu", undefined),
    getStoreConfig: () => baSafe(h => h.getStoreConfig(), readStoreConfigFromStorage()),
    saveStoreConfig: baCall("saveStoreConfig", undefined),
    resetStoreConfig: () => baSafe(h => h.resetStoreConfig?.() ?? readStoreConfigFromStorage(), readStoreConfigFromStorage()),
    getDoubleClickActionId: () => baSafe(h => h.getDoubleClickActionId?.() ?? DEFAULT_DOUBLE_CLICK_ACTION_ID, DEFAULT_DOUBLE_CLICK_ACTION_ID),
    setDoubleClickActionId: (actionId: string) => baSafe(h => h.setDoubleClickActionId?.(actionId) ?? normalizeDoubleClickActionId(actionId), normalizeDoubleClickActionId(actionId)),
    executeDoubleClickAction: async (blockID: string, snapshot?: BlockSnapshot | null) => {
        try { return await (getBlockAssistantHub().executeDoubleClickAction?.(blockID, snapshot || null) ?? { ok: false, status: "hub_unavailable", actionId: DEFAULT_DOUBLE_CLICK_ACTION_ID }); }
        catch { return { ok: false, status: "hub_unavailable", actionId: DEFAULT_DOUBLE_CLICK_ACTION_ID }; }
    },
    getSharedCapsuleStatus: () => { const fb = { wired: false, mounted: false, activeBlockId: null as string | null, cardsLeaderActive: false }; return baSafe(() => (getW() as any)?.LvBlockAssistant?.getSharedCapsuleStatus?.() ?? fb, fb); },
    openStoreDialog: baCall("openStoreDialog", undefined),
    scanInstalledPlugins: baCall("scanPlugins", []),
    scanPlugins: (force = false) => lvBlockAssistant.scanInstalledPlugins(force),
    getScanCacheStatus: () => { const fb = { lastScanTime: 0, scanCount: 0, fingerprint: "", ttlMs: 5000 }; return baSafe(h => (h as any).getScanCacheStatus?.() ?? fb, fb); },
    openTypePicker: (blockID: string, anchor?: HTMLElement | null) => openBlockTypeMorphPicker(blockID, anchor),
    morphType: (blockID: string, targetType: string) => morphBlockTypeTo(blockID, targetType),
    get morphTargets(): readonly BlockMorphTarget[] { return BLOCK_MORPH_TARGETS; },
};
function handleBlockAssistantAltBKey(e: KeyboardEvent): void {
    if (!e || e.defaultPrevented || !e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const k = String(e.key || "").toLowerCase();
    const code = String(e.code || "").toLowerCase();
    if ((k !== "b" && code !== "keyb") || !readBlockAssistantEnabled()) return;
    const hub = getBlockAssistantHub();
    const owners = getBaSharedState().owners;
    if (!hub.leaderPlugin && owners.size === 0) return;
    runWithBaStoreChunk((c) => {
        if (readBlockAssistantEnabled() && (hub.leaderPlugin || owners.size > 0)) c.handleAltBKeyDown(e);
    });
}

function getBaNativeHosts(w: any): any[] {
    const cur = readLegacyOrSlot<any[]>(w, SLOT_BA_NATIVE_HOSTS, "__LV_BA_NATIVE_HOSTS__");
    const hosts = isArr(cur) ? cur : [];
    if (!isArr(cur) || peekSharedSlot(w, SLOT_BA_NATIVE_HOSTS) === undefined) {
        writeSharedSlot(w, SLOT_BA_NATIVE_HOSTS, hosts, { ownerId: "lv-kit-ba-store", version: 1, legacyKey: "__LV_BA_NATIVE_HOSTS__", mirror: true });
    }
    return hosts;
}
function registerBaNativeSlotsHost(host: any): () => void {
    if (!getW() || !host || !isObj(host)) return () => {};
    const w = getW() as any;
    const hosts: any[] = getBaNativeHosts(w);
    let disposed = false;
    if (!hosts.includes(host)) hosts.push(host);
    if (readBlockAssistantEnabled()) {
        runWithBaStoreChunk((c) => {
            if (!disposed && hosts.includes(host)) c.registerBaNativeSlotsHost(host);
        });
    }
    return () => {
        disposed = true;
        const idx = hosts.indexOf(host);
        if (idx >= 0) hosts.splice(idx, 1);
        getInitializedChunkSync(CK_BA)?.unregisterBaNativeSlotsHost?.(host);
    };
}

export function getDoubleClickActionId(): string {
    return lvBlockAssistant.getDoubleClickActionId();
}

export function setDoubleClickActionId(actionId: string): string {
    return lvBlockAssistant.setDoubleClickActionId(actionId);
}

/* ========================================================================= */
/* 24. Owner 生命周期（KIT-11）：监听与副作用随 owner 启停，最后 owner 摘除     */
/* ========================================================================= */

const LV_KIT_RUNTIME_KEY = "__LV_KIT_RUNTIME_V2__";
const NOTICE_LEGACY_COMPAT_OWNER = "legacy-compat";

function getNoticeRuntimeHost(): any {
    try {
        if (typeof window !== "undefined") return window;
        if (typeof globalThis !== "undefined") return globalThis;
    } catch { /* ignore */ }
    return null;
}

function getNoticeRuntimeModule(name: string): { rt: any; mod: any } | null {
    const w = getNoticeRuntimeHost();
    if (!w) return null;
    try {
        let rt = w[LV_KIT_RUNTIME_KEY];
        if (!rt || rt.version !== 2 || !rt.modules || typeof rt.modules !== "object") {
            rt = { version: 2, modules: {}, aiHub: { owners: new Set<string>() } };
            w[LV_KIT_RUNTIME_KEY] = rt;
        }
        if (!rt.aiHub || !rt.aiHub.owners || typeof rt.aiHub.owners.add !== "function") rt.aiHub = { owners: new Set<string>() };
        let mod = rt.modules[name];
        if (!mod || typeof mod !== "object") {
            mod = { owners: new Set<string>() };
            rt.modules[name] = mod;
        }
        if (!mod.owners || typeof mod.owners.add !== "function" || typeof mod.owners.has !== "function") {
            mod.owners = new Set<string>(Array.isArray(mod.owners) ? mod.owners : []);
        }
        return { rt, mod };
    } catch { return null; }
}

function ensureNoticeCompatRuntime(): void {
    try {
        if (!getW()) return;
        const slot = getNoticeRuntimeModule("notice");
        if (slot && (slot.mod.mounted || (slot.mod.owners && typeof slot.mod.owners.size === "number" && slot.mod.owners.size > 0))) return;
        installLvNoticeRuntime(NOTICE_LEGACY_COMPAT_OWNER);
    } catch { /* ignore */ }
}

export function isLvNoticeRuntimeInstalled(): boolean {
    try {
        const w = getNoticeRuntimeHost();
        const mod = w?.[LV_KIT_RUNTIME_KEY]?.modules?.notice;
        return Boolean(mod && (mod.mounted || (mod.owners && mod.owners.size > 0)));
    } catch { return false; }
}

export function installLvNoticeRuntime(owner: string): () => void {
    const ownerId = String(owner || "").trim();
    const slot = ownerId ? getNoticeRuntimeModule("notice") : null;
    if (!slot) return () => { /* noop */ };
    const { rt, mod } = slot;
    const legacy = ownerId === NOTICE_LEGACY_COMPAT_OWNER;
    if (!(mod.handlers && typeof mod.handlers.set === "function" && typeof mod.handlers.get === "function")) mod.handlers = new Map<string, any>();
    const handlers: Map<string, any> = mod.handlers;
    if (legacy) {
        if (mod.mounted || mod.legacyCompat) return () => { /* noop */ };
    } else {
        if (mod.owners.has(ownerId)) return () => { /* idempotent existing owner */ };
        if (mod.legacyCompat || handlers.has(NOTICE_LEGACY_COMPAT_OWNER)) {
            try { handlers.delete(NOTICE_LEGACY_COMPAT_OWNER); mod.legacyCompat = false; } catch { /* ignore */ }
        }
    }
    const latestHandler = (): any => {
        let last: any = null;
        try { for (const h of handlers.values()) last = h; } catch { /* ignore */ }
        return last;
    };
    const handler = {
        onToggles(detail: any) { if (detail) { getEcosystemToggleCache().value = detail; applyEcosystemToggleSideEffects(detail); } },
        onStorage(ev: any) {
            const k = ev?.key;
            if (!k || k === LV_ECOSYSTEM_TOGGLES_KEY || k === "lv_block_assistant_enabled_v1") getEcosystemToggleCache().value = null;
        },
        onEsc(e: KeyboardEvent) {
            if (!e || e.isComposing || e.keyCode === 229 || e.key !== "Escape") return;
            if (!getW()?.__LV_SURFACE_STACK__?.length) return;
            if (lvSurfaceStack.dismissTop()) {
                e.preventDefault();
                e.stopPropagation();
                (e as any).stopImmediatePropagation?.();
            }
        },
        onDiagError(ev: any) {
            try {
                const err = ev?.error as Error | undefined;
                pushDiagError({ source: "window.error", message: err?.message || ev?.message || "未知脚本错误", stack: err?.stack });
            } catch { /* ignore */ }
        },
        onDiagRejection(ev: any) {
            try {
                const reason = ev?.reason;
                pushDiagError({ source: "unhandledrejection", message: isStr(reason) ? reason : (reason as Error)?.message || String(reason ?? "未知 Promise 拒绝"), stack: (reason as Error)?.stack });
            } catch { /* ignore */ }
        },
        onAltB(e: KeyboardEvent) { handleBlockAssistantAltBKey(e); },
    };
    handlers.set(ownerId, handler);
    if (legacy) mod.legacyCompat = true;
    else {
        mod.owners.add(ownerId);
        try { rt?.aiHub?.owners?.add?.("notice:" + ownerId); } catch { /* ignore */ }
    }
    const registerListener = (type: string, fn: (ev: any) => void, options?: any): void => {
        const w = getW();
        if (!w || !isFn(w.addEventListener)) return;
        try {
            on(w,type, fn, options);
            if (!Array.isArray(mod.listeners)) mod.listeners = [];
            mod.listeners.push({ type, fn, options });
        } catch { /* ignore */ }
    };
    if (!mod.mounted) {
        mod.mounted = true;
        registerListener("lv-ecosystem-toggles-changed", (ev: Event) => { const d = (ev as CustomEvent<LvEcosystemToggles>)?.detail; latestHandler()?.onToggles?.(d); });
        registerListener("storage", (ev: Event) => latestHandler()?.onStorage?.(ev));
        registerListener("keydown", (e: KeyboardEvent) => latestHandler()?.onEsc?.(e), true);
        registerListener("error", (ev: ErrorEvent) => latestHandler()?.onDiagError?.(ev));
        registerListener("unhandledrejection", (ev: PromiseRejectionEvent) => latestHandler()?.onDiagRejection?.(ev));
        registerListener("keydown", (e: KeyboardEvent) => latestHandler()?.onAltB?.(e));
        // gate shell 协调：有真实 gate 时不动；无 gate 时由 notice runtime 提供兼容 shell 工厂
        try {
            const gateSlot = getNoticeRuntimeModule("gate");
            if (gateSlot) {
                gateSlot.mod.shellFactory = createLvAiGateShell;
                const w = getW();
                if (w && !(w as any).__LV_AI_GATE__) {
                    const shell = createLvAiGateShell();
                    (w as any).__LV_AI_GATE__ = shell;
                    mod.shellInstalled = shell;
                }
            }
        } catch { /* ignore */ }
        try { ensureNoticeKitAiHubMounted(); } catch { /* ignore */ }
    } else if (!legacy) {
        try {
            const gateSlot = getNoticeRuntimeModule("gate");
            if (gateSlot) gateSlot.mod.shellFactory = createLvAiGateShell;
        } catch { /* ignore */ }
    }
    let disposed = false;
    return (): void => {
        if (disposed) return;
        disposed = true;
        try { handlers.delete(ownerId); } catch { /* ignore */ }
        if (!legacy) {
            try { mod.owners.delete(ownerId); } catch { /* ignore */ }
            try { rt?.aiHub?.owners?.delete?.("notice:" + ownerId); } catch { /* ignore */ }
            if (mod.owners && mod.owners.size > 0) return;
        } else if (mod.owners && mod.owners.size > 0) {
            mod.legacyCompat = false;
            return;
        }
        try {
            if (Array.isArray(mod.listeners)) {
                for (const rec of mod.listeners) {
                    try { getW()?.removeEventListener?.(rec.type, rec.fn, rec.options); } catch { /* ignore */ }
                }
            }
            mod.listeners = [];
            const w = getW() as any;
            if (w) {
                try {
                    if (Array.isArray(w.__LV_SURFACE_STACK__)) w.__LV_SURFACE_STACK__.length = 0;
                    delete w.__LV_SURFACE_STACK__;
                    const hub = w.__LV_NOTICE_HUB__;
                    if (hub && isFn(hub.destroy)) { try { hub.destroy(); } catch { /* ignore */ } }
                    try { delete w.__LV_NOTICE_HUB__; } catch { /* ignore */ }
                } catch { /* ignore */ }
            }
            try {
                const shellTargets: any[] = [w];
                if (typeof globalThis !== "undefined" && globalThis !== w) shellTargets.push(globalThis as any);
                for (const target of shellTargets) {
                    if (target && target.__LV_AI_GATE__ && target.__LV_AI_GATE__.__lvNoticeGateShell === true) {
                        try { delete target.__LV_AI_GATE__; } catch { /* ignore */ }
                    }
                }
                const gateMod = rt?.modules?.gate;
                if (gateMod) {
                    if (gateMod.shellFactory) { try { delete gateMod.shellFactory; } catch { gateMod.shellFactory = undefined; } }
                    if (!gateMod.owners || (typeof gateMod.owners.size === "number" && gateMod.owners.size === 0)) {
                        if (rt?.modules?.gate === gateMod) delete rt.modules.gate;
                    }
                }
            } catch { /* ignore */ }
            // 最后 aiHub owner 退出时清理本套件安装的降级桩/真实 hub；外部 hub 保留
            try {
                const owners = rt?.aiHub?.owners;
                if (!owners || (typeof owners.size === "number" && owners.size === 0)) {
                    const managed = rt?.aiHub?.managedHub;
                    const hubTargets: any[] = [typeof window !== "undefined" ? window : null, typeof globalThis !== "undefined" ? globalThis : null];
                    for (const target of hubTargets) {
                        if (!target) continue;
                        const hub = (target as any).__LV_AI_HUB__;
                        if (isDegradedAiHubStub(hub) || (managed && hub === managed)) {
                            try { delete (target as any).__LV_AI_HUB__; } catch { /* ignore */ }
                        }
                    }
                    if (rt?.aiHub) rt.aiHub.managedHub = null;
                }
            } catch { /* ignore */ }
            mod.mounted = false;
            mod.legacyCompat = false;
            if (rt?.modules?.notice === mod) delete rt.modules.notice;
        } catch { /* ignore */ }
    };
}
