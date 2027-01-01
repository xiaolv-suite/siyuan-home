// GENERATED — do not edit. Projected from packages/lv-kit/ecosystem-bridge-kit.ts by sync-kit --emit-lock.
/**
 * 小驴全生态跨插件联邦 SDK（零外部依赖，直接复制到各插件工程内使用）
 * Lv Ecosystem Federation SDK · Epoch 7 / Wave 1A-1B Standard
 *
 * 适用 8 大核心业务插件（已废除旧第 9 格 siyuan-exoskeleton 外骨骼）：
 * 1. siyuan-checkin      (小驴打卡)
 * 2. siyuan-speed-switch (小驴雷切)
 * 3. siyuan-home         (小驴管家)
 * 4. siyuan-glean        (小驴拾遗)
 * 5. siyuan-exam         (小驴考试)
 * 6. siyuan-lv-cards     (小驴闪卡)
 * 7. siyuan-contacts     (小驴人脉)
 * 8. xiaolv-common       (小驴常用)
 *
 * 铁律保障：
 * - 零强依赖：兄弟插件未安装时自动触发 fallback，绝不抛出未捕获异常
 * - 进程内零私有存储穿透：只走公开桥方法与 DOM CustomEvent
 * - 类型完备：涵盖全生态 8 大业务插件标准公开接口与 Wave 1A/1B 冻结契约
 */

import { LV_SHARED_SLOTS, peekSharedSlot, readLegacyOrSlot, writeSharedSlot } from "./core/lv-shared-slots";
import { trimBoundedLogEntries } from "./core/lv-bounded-log";

/* ========================================================================= */
/* 1. 结果包装信封 (ActionResult Envelope)                                    */
/* ========================================================================= */

export interface ActionResult<T = unknown> {
    ok: boolean;
    data?: T;
    code?: string;
    message?: string;
    details?: unknown;
}

/* ========================================================================= */
/* 2. 小驴生态统一事件信封 (Unified Event Bus Envelope v1)                    */
/* ========================================================================= */

export interface EcosystemEventEnvelope<T = Record<string, unknown>> {
    v: 1;
    source: string;
    type: string;
    eventId: string;
    at: string;
    payload: T;
    idempotencyKey: string;
}

export const ECOSYSTEM_EVENTS = Object.freeze({
    // 打卡
    CHECKIN_RECORDED: "checkin:event-recorded",
    CHECKIN_DELETED: "checkin:event-deleted",
    // 人脉
    CONTACTS_INTERACTION: "lv-contacts:interaction-logged",
    CONTACTS_PERSON_CREATED: "lv-contacts:person-created",
    CONTACTS_DATA_CHANGED: "lv-contacts:data-changed",
    // 管家
    HOME_DATA_CHANGED: "lv-home:data-changed",
    // 雷切
    RAIKIRI_NAVIGATED: "lv-raikiri:navigated",
    // 拾遗
    GLEAN_DATA_CHANGED: "lv-glean:data-changed",
    GLEAN_STATUS_CHANGED: "lv-glean:clip-status-changed",
    // 考试
    EXAM_SESSION_ENDED: "lv-exam:session-ended",
    EXAM_WRONGBOOK_CHANGED: "lv-exam:wrongbook-changed",
    EXAM_STATS: "lv-exam:stats",
    // 闪卡
    CARDS_REVIEWED: "lv-cards:reviewed",
    CARDS_INCREMENTAL_EXTRACT: "lv-cards:incremental-extract",
    // 任务视界 (Task Horizon) 联动
    HORIZON_ACTION_CREATED: "horizon:action-created",
    // 常用
    COMMON_CREATED: "xiaolv:common:item-created",
    COMMON_UPDATED: "xiaolv:common:item-updated",
    COMMON_DELETED: "xiaolv:common:item-deleted",
    // 快门
    RAIKIRI_COMMAND_EXECUTED: "lv-raikiri:command-executed",
    RAIKIRI_DATA_CHANGED: "lv-raikiri:data-changed",
    // 联盟伙伴：Task Horizon (任务视界)
    TASK_COMPLETED: "tm:task-completed",
    // 对账治理
    DEDUP_RECONCILED: "lv-dedup:reconciled",
} as const);

/* ========================================================================= */
/* 3. 各插件公开桥类型定义 (Public Bridge Interfaces)                        */
/* ========================================================================= */

// --- ① 小驴打卡 (siyuan-checkin) ---
export interface CheckinItem {
    id: string;
    name: string;
    kind: string;
    unit?: string;
    archived?: boolean;
}

export interface CheckinBatchInput {
    itemId: string;
    value?: number;
    unit?: string;
    source: "api";
    externalRef?: string;
    note?: string;
    occurredAt?: string;
}

export interface CheckinBatchResult {
    kind: "recorded" | "duplicate" | "discarded" | "blocked" | "rejected";
    eventId?: string;
    reason?: string;
    usedFallbackTime?: boolean;
}

export interface CheckinOccasionItem {
    id: string;
    name: string;
    date: string;
    category?: string;
    enabled: boolean;
    priority?: string;
    time?: string;
    externalRef?: string;
    remindOffsets?: number[];
    calendar?: "solar" | "lunar";
    lunarLeap?: boolean;
}

export interface CheckinStreakItem {
    itemId: string;
    current: number;
    longest: number;
    milestones?: {
        achieved: number;
        next?: number;
        progressPct: number;
    };
}

// --- 重要日子 / 生日通用契约（阶段 0）---
export type ImportantDayOwnerPlugin = "contacts" | "home" | "checkin";
export type ImportantDayKind = "birthday" | "anniversary" | "memorial" | "custom";
export type ImportantDayCalendar = "solar" | "lunar";
export type ImportantDayRecurrence = "annual" | "once";

export interface ImportantDayOwner {
    plugin: ImportantDayOwnerPlugin;
    entityId?: string;
}

export interface ImportantDay {
    id: string;
    owner: ImportantDayOwner;
    title: string;
    kind: ImportantDayKind;
    date: string;
    calendar: ImportantDayCalendar;
    lunarLeap?: boolean;
    recurrence: ImportantDayRecurrence;
    /** 0..365，0=当天；去重降序，最多 8 档。 */
    leadStages: number[];
    muted?: boolean;
    externalRef?: string;
    createdAt: string;
    updatedAt: string;
}

export interface ImportantDayOccurrence {
    eventId: string;
    occurrenceDate: string;
    daysUntil: number;
    yearsCount?: number;
    occurrenceKey: string;
    source: ImportantDayOwnerPlugin;
    title: string;
    kind: ImportantDayKind;
    owner: ImportantDayOwner;
}

export interface ImportantDayReminder {
    eventId: string;
    occurrenceKey: string;
    stage: number;
    dueDate: string;
    level: "overdue" | "soon" | "lead" | "later";
    muted: boolean;
    title: string;
    kind: ImportantDayKind;
    owner: ImportantDayOwner;
}

export interface ImportantDayLunarResolver {
    lunarToSolar(year: number, month: number, day: number, leap: boolean): Date | null;
}

export interface ImportantDaySource {
    source: ImportantDayOwnerPlugin;
    events: readonly ImportantDay[];
    lunar?: ImportantDayLunarResolver;
}

export interface ImportantDayBridge {
    listUpcoming(windowDays?: number): Promise<ImportantDayOccurrence[]>;
    getEvent(id: string): Promise<ImportantDay | null>;
    /** 仅 owner 暴露；消费方只读。 */
    createEvent?(input: Omit<ImportantDay, "id" | "createdAt" | "updatedAt">): Promise<{
        ok: boolean;
        event?: ImportantDay;
        alreadyExisted?: boolean;
        reason?: string;
    }>;
    dismissOccurrence?(eventId: string, occurrenceKey: string, until?: string): Promise<boolean>;
    completeOccurrence?(eventId: string, occurrenceKey: string): Promise<boolean>;
    createPreparationTasks?(input: {
        eventId: string;
        occurrenceKey: string;
        tasks: Array<{templateKey: string; title: string; dueDate?: string}>;
    }): Promise<{ok: boolean; created: number; alreadyExisted: number; reason?: string}>;
}

export interface CheckinBridgeApi {
    readonly protocol: "siyuan-checkin";
    readonly version: number;
    whenReady(): Promise<boolean>;
    hasCapability(name: string): boolean;
    queryItems(options?: { includeArchived?: boolean; limit?: number }): CheckinItem[];
    recordEventsBatch(inputs: CheckinBatchInput[]): Promise<CheckinBatchResult[]>;
    getStreaks(itemIds?: string[]): readonly CheckinStreakItem[];
    getStrengthSummary?(): unknown;
    getDailyProjection?(localDate?: string): unknown;
    getEventsInRange?(range: { startDate: string; endDateExclusive: string }, options?: unknown): unknown;
    queryOccasions?(options?: { category?: string; includeDisabled?: boolean }): CheckinOccasionItem[];
    getTodayOccasions?(): unknown[];
    completeOccasion?(id: string, occurrenceDate: string, completed: boolean): Promise<boolean>;
    createItemFromBlock?(options: { blockId: string; name?: string; icon?: string; group?: string; target?: number; unit?: string }): Promise<{ ok: boolean; item?: CheckinItem; alreadyExisted?: boolean; reason?: string }>;
    createOccasion?(input: { name: string; date: string; kind?: string; recurrence?: string; calendar?: "solar" | "lunar"; lunarLeap?: boolean; remindBeforeDays?: number; remindOffsets?: number[]; note?: string; enabled?: boolean; category?: string; externalRef?: string }): Promise<{ ok: boolean; occasion?: unknown; alreadyExisted?: boolean; reason?: string }>;
    createPreparationTasks?(input: { tasks: Array<{ title: string; dueDate?: string; externalRef?: string }>; occasionId?: string; group?: string }): Promise<{ ok: boolean; items?: CheckinItem[]; created?: number; alreadyExisted?: number; reason?: string }>;
    syncBirthdaysFromContacts?(): Promise<{ ok: boolean; count: number; reason?: string }>;
    importantDays?: ImportantDayBridge;
}

// --- ② 小驴人脉 (siyuan-contacts) ---
export interface ContactsPerson {
    docId: string;
    itemId: string;
    name: string;
    group: string;
    tags: string[];
    /** 人脉运行时已返回的可选字段；只读消费，不写入。 */
    birthday?: string;
    isLunar?: boolean;
    lunarLeap?: boolean;
}

/** 人脉只读纪念日摘要（capability: anniversaries.read）。 */
export interface ContactsUpcomingAnniversary {
    id: string;
    personDocId: string;
    personName: string;
    title: string;
    category?: string;
    nextDateKey: string;
    daysUntil: number;
    isLunar?: boolean;
    lunarLeap?: boolean;
    remindOffsets?: number[];
    muted?: boolean;
    group?: "family" | "friend" | "client";
    yearsCount?: number;
    /** 第 2 期礼物偏好接入时可选；当前不依赖。 */
    likes?: string;
    sizes?: string;
    avoid?: string;
}

export interface ContactsInteractionResult {
    recorded: number;
    applied: number;
    skipped: number;
    failed: number;
    unknown: number;
    complete: boolean;
    results: Array<{
        index: number;
        docId?: string;
        status: "applied" | "skipped" | "failed" | "unknown";
        writeState: "not_sent" | "rejected" | "unknown" | "verified";
    }>;
}

export interface ContactsExchangeInput {
    personDocId: string;
    personName?: string;
    kind?: "money" | "item" | "favor";
    direction?: "in" | "out" | "receivable" | "payable";
    description?: string;
    amount?: number;
    currency?: string;
    category?: string;
    date?: string;
    occurredOn?: string;
    dueOn?: string;
    status?: "open" | "settled" | "cancelled";
    settledOn?: string;
    note?: string;
    externalRef: string;
}

export interface ContactsExchangeResult {
    ok?: boolean;
    id?: string;
    duplicated?: boolean;
    recorded?: boolean;
    record?: {
        id: string;
        personDocId: string;
        kind?: "money" | "item" | "favor";
        direction?: "receivable" | "payable";
        description?: string;
        amount?: number;
        currency?: string;
        occurredOn?: string;
        dueOn?: string;
        status?: "open" | "settled" | "cancelled";
        settledOn?: string;
        note?: string;
        externalRef?: string;
    };
}

export interface ContactsBridgeApi {
    readonly protocol: 2;
    whenReady?(): Promise<boolean>;
    hasCapability?(name: string): boolean;
    getOverview?(): unknown;
    searchPeople(kw?: string): Promise<ContactsPerson[]>;
    getPerson(docId: string): Promise<ContactsPerson | null>;
    ensurePerson(name: string, options?: { ref?: string; docId?: string }): Promise<ContactsPerson & { created: boolean }>;
    recordInteraction(docIds: readonly string[], meta?: { ref?: string; date?: string; place?: string; note?: string }): Promise<ContactsInteractionResult>;
    recordExchange?(input: ContactsExchangeInput): Promise<ContactsExchangeResult>;
    appendFact?(personDocId: string, input: { text: string; category?: string; sourceRef?: string }): Promise<unknown>;
    getFacts?(personDocId: string): Promise<unknown[]>;
    /** 只读即将到来的生日/纪念日；人脉未开放时保持 undefined，调用方静默降级。 */
    getUpcomingAnniversaries?(windowDays?: number): Promise<ContactsUpcomingAnniversary[]>;
    importantDays?: ImportantDayBridge;
}

// --- ③ 小驴管家 (siyuan-home) ---
export interface HomeSummary {
    overdue: number;
    soon: number;
    today: number;
    updatedAt: string;
}

export interface HomeReminderItem {
    id: string;
    title: string;
    dueDate: string;
    daysLeft: number;
    level: string;
    moduleId: string;
}

export interface HomeBridgeApi {
    readonly protocol: 1;
    readonly capabilities: readonly string[];
    whenReady(): Promise<boolean>;
    hasCapability?(name: string): boolean;
    getOverview?(): unknown;
    summary(): HomeSummary;
    addMemo(title: string, dueDate: string): Promise<void>;
    openButler(): void;
    openReminders(): void;
    openModule?(moduleId: string): boolean;
    getReminders?(): readonly HomeReminderItem[];
    completeReminder?(id: string): Promise<boolean>;
    importantDays?: ImportantDayBridge;
}

// --- ④ 小驴雷切 (siyuan-speed-switch) ---
export interface RaikiriHomeModuleOptions {
    moduleId: string;
    title: string;
    icon?: string;
    category?: string;
    supportedDevices?: Array<"desktop" | "sidebar" | "mobile">;
    sizes?: Array<"xs" | "small" | "medium" | "tall" | "wide" | "large" | "full">;
    description?: string;
    source?: { pluginId: string; name: string; version?: string };
    read: (config: unknown, device: string, options?: unknown) => Promise<{ title?: string; items: Array<{ label: string; value?: string; command?: string }> }>;
    open?: () => void;
}

export interface RaikiriBridgeApi {
    readonly protocol: 1;
    readonly protocolName?: string;
    readonly capabilities: readonly string[];
    /** 新雷切：工作台表面退役后为 true；提供方应先协商 capabilities 再决定是否注册。 */
    readonly homeSurfaceRetired?: boolean;
    whenReady(): boolean | Promise<boolean>;
    hasCapability?(name: string): boolean;
    openSwitcher(focusSearch?: boolean): ActionResult<boolean>;
    openWorkbench?(options?: { tab?: string; entry?: string }): ActionResult<boolean>;
    openStudio?(options?: { objectId?: string; query?: string; entry?: string }): ActionResult<boolean>;
    getNavigationContext?(): ActionResult<unknown>;
    getWorkspaceStats?(): ActionResult<unknown>;
    searchDocuments?(args: unknown): Promise<ActionResult<unknown>>;
    registerHomeModule?(options: RaikiriHomeModuleOptions): (() => void) | { unregister?: () => void };
    openCommandPalette?(focusSearch?: boolean): void;
    getEditorContext?(): ActionResult<{ blockId: string; docId: string; selectedText: string }>;
    runCommand?(plugin: string, command: string): Promise<ActionResult<unknown>>;
}

// --- ⑤ 小驴拾遗 (siyuan-glean) ---
export interface GleanClip {
    id: string;
    title: string;
    hpath: string;
    status: "inbox" | "later" | "reading" | "done" | "archived";
    url?: string;
    site?: string;
    tags?: string[];
    summary?: string;
}

export interface GleanIngestOptions {
    title?: string;
    docId?: string;
    blockId?: string;
    tags?: string[];
    summary?: string;
    url?: string;
    callerPluginId?: string;
    callerPlugin?: unknown;
}

export interface GleanBridgeOverview {
    protocol: number;
    apiVersion: number;
    version: string;
    capabilities: readonly string[];
    writable: boolean;
    updatedAt: string;
}

export interface GleanBridgeApi {
    readonly protocol: 1;
    readonly apiVersion: 1;
    readonly version?: string;
    readonly capabilities: readonly string[];
    whenReady(): Promise<boolean>;
    hasCapability?(name: string): boolean;
    getOverview?(): GleanBridgeOverview;
    listClips(filter?: { status?: string; site?: string; tag?: string; aiTag?: string; keyword?: string; direction?: "asc" | "desc"; limit?: number; offset?: number }): Promise<GleanClip[]>;
    getClip(id: string): Promise<GleanClip | null>;
    setClipStatus(id: string, status: "inbox" | "later" | "reading" | "done" | "archived"): Promise<void>;
    ingestClip?(options: GleanIngestOptions): Promise<{ ok: boolean; docId?: string }>;
}

// --- ⑥ 小驴考试 (siyuan-exam) ---
export interface ExamStatsDailyEntry {
    date: string;
    attempts: number;
    correct: number;
}

export interface LegacyExamStats {
    streakDays?: number;
    accuracyPercent?: number;
    todayAnswered?: number;
    todayCount?: number;
    totalQuestions?: number;
    wrongbookCount?: number;
}

export interface ExamStats extends LegacyExamStats {
    version?: number;
    generatedAt?: number;
    attempts: number;
    accuracy: number;
    eliminated: number;
    activeWrong: number;
    streak: number;
    hours?: number[];
    daily: ExamStatsDailyEntry[];
}

/** 小驴考试模考成绩只读 DTO（与考试侧 getMockScores 契约一致）。 */
export interface ExamMockScoreSection {
    name: string;
    score: number;
    full: number;
    correct: number;
    total: number;
}

export interface ExamMockScoreDto {
    id: string;
    runId?: string;
    name: string;
    startedAt: number;
    submittedAt?: number;
    total: number;
    full: number;
    percent: number;
    pass?: boolean;
    sections?: ExamMockScoreSection[];
    extraTimeS?: number;
}

export interface ExamMockScoresOptions {
    since?: number;
    limit?: number;
}

export interface ExamMockScoresResult {
    protocol: 1;
    generatedAt: number;
    items: ExamMockScoreDto[];
}

export interface ExamBridgeApi {
    readonly version?: string;
    readonly protocol: 1;
    readonly capabilities: readonly string[];
    whenReady(): Promise<boolean>;
    hasCapability?(name: string): boolean;
    getOverview?(): unknown;
    open?(): void;
    stats?(): (ExamStats & LegacyExamStats) | LegacyExamStats | null | unknown;
    statsRead(): Promise<(ExamStats & LegacyExamStats) | LegacyExamStats | null>;
    getMockScores?(options?: ExamMockScoresOptions): Promise<ExamMockScoresResult> | ExamMockScoresResult;
    practice(): void;
    wrongbook(): void;
    mock(): void;
    report?(): void;
    extractToQuiz?(options: { text: string; sourceBlockId?: string; sourceTitle?: string; type?: "cloze" | "single" | "qa"; bankId?: string }): Promise<boolean>;
    quickGenerateQuestion?(options: unknown): Promise<boolean>;
    queryQuestions?(options: { profile?: "candidate" | "teaching" | "evidence"; bankId?: string; kp?: string; type?: string; limit?: number; offset?: number; ids?: string[] }): Promise<unknown>;
}

// --- ⑦ 小驴闪卡 (siyuan-lv-cards) ---
export interface CardsStats {
    todayReviews: number;
    todayNew: number;
    todayForget: number;
    streak: number;
    dueCount: number;
}

export interface CardsDueSummary {
    unreviewedCount: number;
    unreviewedNewCardCount: number;
    unreviewedOldCardCount: number;
    todayReviewedCount?: number;
    updatedAt: string;
}

/** 渐进阅读划词摘录载荷（Issue #17 标准） */
export interface IncrementalExtractPayload {
    text: string;
    sourceBlockId: string;
    docId: string;
    docTitle?: string;
    sourceUrl?: string;
    tags?: string[];
    createdAt?: string;
}

/** 任务视界 (Task Horizon) 联动行动项载荷 */
export interface TaskHorizonActionPayload {
    taskMarkdown: string;
    quoteText: string;
    sourceDocId: string;
    sourceBlockId?: string;
    sourceTitle?: string;
    sourceUrl?: string;
    priority?: string;
    createdAt?: string;
}

export function formatTaskHorizonItem(quote: string, docId: string, title: string, blockId?: string): string {
    const cleanQuote = quote.replace(/[\r\n]+/g, " ").replace(/"/g, "”").trim().slice(0, 80);
    const refId = blockId || docId;
    const cleanTitle = (title || "文章").replace(/[\r\n]+/g, " ").replace(/'/g, "’");
    return `- [ ] 落地阅读行动项：${cleanQuote} 来源：(( ${refId} '${cleanTitle}' )) {: custom-status="todo" custom-priority="medium" }`;
}

export interface CreateCardInput {
    requestId?: string;
    sourceBlockId?: string;
    deckName?: string;
    front: string;
    back?: string;
    tags?: string[];
    sourceDocId?: string;
    qid?: string;
}

export interface CardsBridgeApi {
    readonly protocol: number;
    readonly protocolName?: string;
    readonly capabilities: readonly string[];
    whenReady(): Promise<boolean>;
    hasCapability?(name: string): boolean;
    getOverview?(): unknown;
    getStats(): Promise<ActionResult<CardsStats>>;
    getDueSummary(): Promise<ActionResult<CardsDueSummary>>;
    openHub?(tab?: string): Promise<ActionResult<boolean>>;
    openReview?(options?: unknown): Promise<ActionResult<boolean>>;
    createCard?(input: CreateCardInput): Promise<ActionResult<boolean | { kind?: "atomic"; createdBlockID?: string; blockID?: string; enrolled?: boolean; ok?: boolean }>>;
    receiveExtract?(envelope: {
        requestId?: string;
        content: string;
        sourceBlockId: string;
        sourceDocId?: string;
        sourceTitle?: string;
        tags?: string[];
    }): Promise<ActionResult<{ kind?: "extract" | "atomic"; createdBlockID?: string; blockID?: string; enrolled?: boolean; ok?: boolean }>>;
    generateDailyTaskMarkdown?(options?: { customPrefix?: string }): Promise<ActionResult<{ markdown: string; dueCount: number }>>;
    getTodaySummaryText?(options?: { customPrefix?: string }): Promise<ActionResult<{ text: string; dueCount: number }>>;
    openCardQuestionDialog?(blockID?: string): void;
    openBlockActionCenter?(blockID: string, anchor?: HTMLElement): void;
    openDeckPicker?(blockIDs: string[]): void;
    makeClozeCard?(blockID: string): void;
    openOcclusionFlow?(blockID: string): void;
    removeCardsFromDeck?(blockIDs: string[]): Promise<unknown> | void;
}

// --- ⑧ 小驴常用 (xiaolv-common) ---
export interface CommonSnippet {
    id: string;
    title: string;
    content: string;
    category?: string;
    tags?: string[];
    alias?: string;
}

export interface CommonCaptureQuoteInput {
    quote: string;
    author?: string;
    sourceDocId?: string;
    sourceBlockId?: string;
    sourceTitle?: string;
    tags?: string[];
    category?: string;
    alias?: string;
    shortcode?: string;
}

export interface CommonBridgeApi {
    readonly protocol: number;
    readonly protocolName?: string;
    readonly capabilities: readonly string[];
    whenReady(): Promise<boolean>;
    hasCapability?(name: string): boolean;
    search(kw: string | { text?: string; itemType?: string; tag?: string; category?: string; scope?: string }): Promise<ActionResult<CommonSnippet[]>>;
    get(id: string): Promise<ActionResult<CommonSnippet | null>>;
    getBatch?(itemIds: string[]): Promise<ActionResult<CommonSnippet[]>>;
    resolve?(itemId: string, fills?: Record<string, string>): Promise<ActionResult<unknown>>;
    recall?(aliasOrKeyword: string, fills?: Record<string, string>): Promise<ActionResult<unknown>>;
    getRecent?(limit?: number): Promise<ActionResult<CommonSnippet[]>>;
    recent?(limit?: number): Promise<ActionResult<CommonSnippet[]>>;
    getFavorites?(): Promise<ActionResult<CommonSnippet[]>>;
    favorites?(): Promise<ActionResult<CommonSnippet[]>>;
    getCategories?(): Promise<ActionResult<string[]>>;
    getTags?(): Promise<ActionResult<string[]>>;
    getClipboardHistory?(): Promise<ActionResult<Array<{ text: string; copiedAt: number }>>>;
    captureQuote?(input: CommonCaptureQuoteInput): Promise<ActionResult<{ id?: string }>>;
}

// --- ⑨ 思源雷切命令画板（已撤除外骨骼入口） ---
export interface SpeedSwitchCommandBridgeApi {
    readonly protocol: number;
    readonly capabilities?: readonly string[];
    whenReady?(): Promise<boolean>;
    hasCapability?(name: string): boolean;
    ping?(): Promise<ActionResult<{ name: string; version: string }>>;
    listCommands?(plugin?: string): Promise<ActionResult<unknown[]>>;
    runCommand?(plugin: string, command: string): Promise<ActionResult<unknown>>;
    openCommandPalette?(focusSearch?: boolean): void;
    getEditorContext?(): ActionResult<{ blockId: string; docId: string; selectedText: string }>;
}

// --- ⑩ Task Horizon 任务视界 (siyuan-plugin-task-horizon) ---
export interface TaskHorizonItem {
    id: string;
    blockId: string;
    title: string;
    docId: string;
    status: string;
    done: boolean;
    priority: "high" | "medium" | "low" | "none" | string;
    startDate?: string;
    completionTime?: string;
    tags: string[];
}

export interface TaskHorizonQueryOptions {
    date?: "today" | string;
    scope?: "current" | "all";
    limit?: number;
    includeCompleted?: boolean;
}

export interface TaskHorizonQueryResult {
    tasks: TaskHorizonItem[];
    total: number;
    partial: boolean;
    truncated: boolean;
}

export interface TaskHorizonStatusOption {
    id: string;
    name: string;
    marker: string;
}

export interface TaskHorizonCompletedEventDetail {
    id: string;
    title: string;
    blockId: string;
    docId: string;
    completedAt: number;
    tags: string[];
    operationId?: string;
    occurrenceId?: string;
    source?: string;
}

export interface TaskHorizonBridgeApi {
    readonly protocol: "task-horizon";
    readonly apiVersion: number;
    readonly version: string;
    readonly capabilities?: readonly string[];
    isReady(): boolean;
    whenReady(): Promise<boolean>;
    hasCapability?(name: string): boolean;
    getTodayTasks(): Promise<TaskHorizonItem[]>;
    queryTasks(options?: TaskHorizonQueryOptions): Promise<TaskHorizonQueryResult>;
    getStatusOptions(): TaskHorizonStatusOption[];
    setTaskStatus(blockId: string, statusId: string): Promise<boolean>;
    openView(viewType: "list" | "checklist" | "timeline" | "kanban" | "calendar" | "whiteboard"): Promise<void> | void;
}

/* ========================================================================= */
/* 4. 统一别名检索表 (Ecosystem Bridge Aliases Registry)                      */
/* ========================================================================= */

export const BRIDGE_ALIASES = Object.freeze({
    checkin: ["siyuanCheckin", "LvCheckin", "lvCheckin", "xiaolvCheckin"],
    contacts: ["LvContacts", "lvContacts", "xiaolvContacts", "siyuanContacts"],
    home: ["LvHome", "lvHome", "xiaolvHome", "siyuanHome"],
    raikiri: ["siyuanSpeedSwitch", "xiaolvSpeedSwitch", "xiaolvRaikiri", "lvRaikiri"],
    glean: ["siyuanGlean", "xiaolvGlean", "lvGlean", "LvGlean"],
    exam: ["LvExam", "siyuanExam", "xiaolvExam", "lvExam"],
    cards: ["xiaolvCards", "lvCards", "LvCards", "siyuanCards"],
    common: ["xiaolvCommon", "LvCommon", "lvCommon", "siyuanCommon"],
    quickgate: ["siyuanSpeedSwitch", "xiaolvSpeedSwitch", "xiaolvRaikiri", "lvRaikiri"],
    taskHorizon: ["TaskHorizon", "taskHorizon", "siyuanTaskHorizon"],
    sireader: ["sireader", "SiReader", "siyuanSireader"],
    simedia: ["siyuanMediaPlayer", "siplayer", "SiMedia"],
} as const);

/* ========================================================================= */
/* 5. 核心工具函数：安全探测、调用与优雅降级                                 */
/* ========================================================================= */

/**
 * 安全获取宿主窗口上的公开桥（自动遍历多别名）
 */
export function getBridgeSafely<T = unknown>(target: keyof typeof BRIDGE_ALIASES): T | undefined {
    if (typeof window === "undefined") return undefined;
    const aliases = BRIDGE_ALIASES[target] || [];
    const w = window as unknown as Record<string, unknown>;
    for (const alias of aliases) {
        if (w[alias] && typeof w[alias] === "object") {
            return w[alias] as T;
        }
    }
    return undefined;
}

/**
 * 跨插件安全执行器（核心范式：分级授权门禁、协议/版本校验、自动就绪等待、能力协商、超时熔断、全异常隔离、优雅降级）
 */
export interface BridgeCallOutcome<T> {
    state: "applied" | "unavailable" | "not_ready" | "unsupported" | "rejected" | "unknown";
    data?: T;
    operationId?: string;
    message?: string;
    hop?: number;
    code?: string;
}

export interface BridgeDiagnosticEntry {
    at: number;
    target: string;
    capability: string;
    state: BridgeCallOutcome<unknown>["state"];
    message?: string;
    operationId?: string;
    callerId?: string;
    hop?: number;
    chain?: string[];
}

export interface BridgeCallerProof {
    readonly pluginId: string;
}

export interface LvBridgeWriteAuthorization {
    readonly target: keyof typeof BRIDGE_ALIASES;
    readonly capability: string;
}

export interface BridgePluginLike {
    name?: unknown;
    loadData?: unknown;
    saveData?: unknown;
}

export interface BridgeCallOptions {
    timeoutMs?: number;
    operationId?: string;
    expectedProtocol?: string | number;
    minVersion?: number;
    requireProtocolVersion?: boolean;
    callerPluginId?: string;
    callerProof?: BridgeCallerProof;
    writeAuthToken?: LvBridgeWriteAuthorization;
    accessMode?: "read" | "write" | "ui-register";
    isExternal?: boolean;
    origin?: string;
    /** KIT-13：当前跳数（默认 0；kit 内部转发时 +1） */
    hop?: number;
    /** KIT-13：最大跳数（默认 6） */
    maxHops?: number;
    /** KIT-13：已经过的桥目标链，用于检测 A→B→A 循环 */
    callChain?: readonly string[];
    /** KIT-13：允许同 caller+target+capability 并发（显式 opt-in；默认单飞防重入） */
    allowConcurrent?: boolean;
    /** KIT-13：结果回调（兼容 callBridge 适配器用于通知调用方/诊断） */
    onOutcome?: (outcome: BridgeCallOutcome<unknown>) => void;
}

/**
 * B8：写类调用在结果未确认（unknown）时旧适配器不再静默执行 fallback；
 * 抛出该错误并携带完整 outcome / operationId / code，调用方或诊断可据此对账。
 */
export class LvBridgeCallOutcomeError extends Error {
    readonly outcome: BridgeCallOutcome<unknown>;
    readonly state: BridgeCallOutcome<unknown>["state"];
    readonly code: string;
    readonly operationId?: string;

    constructor(outcome: BridgeCallOutcome<unknown>) {
        const code = String(outcome.code || outcome.message || `bridge-${outcome.state}`);
        super(`[LvBridge] ${outcome.state}: ${code}${outcome.operationId ? ` (operationId=${outcome.operationId})` : ""}`);
        this.name = "LvBridgeCallOutcomeError";
        this.outcome = outcome;
        this.state = outcome.state;
        this.code = code;
        this.operationId = outcome.operationId;
    }
}

/** 写类桥接辅助工具的通用选项（含显式并发 opt-in 与稳定 operationId）。 */
export interface BridgeWriteHelperOptions {
    callerPluginId?: string;
    callerProof?: BridgeCallerProof;
    writeAuthToken?: LvBridgeWriteAuthorization;
    /** 稳定幂等/对账操作标识；透传给 BridgeCallOutcome.operationId。 */
    operationId?: string;
    /** 默认 false：写调用串行单飞；仅确有幂等保障时显式传 true 允许并发。 */
    allowConcurrent?: boolean;
}

export const BRIDGE_AUTH_POLICY_STORAGE_KEY = "lv_ecosystem_bridge_policy_v1";

export interface LvBridgeAuthPolicy {
    ecosystemInternalWriteEnabled: boolean;
    directionOverrides: Record<string, boolean>;
    externalScriptWriteEnabled: boolean;
    trustedExternalCallers: Record<string, boolean>;
}

const BRIDGE_TARGET_TO_PLUGIN_ID: Record<keyof typeof BRIDGE_ALIASES, string> = {
    checkin: "siyuan-checkin",
    contacts: "siyuan-contacts",
    home: "siyuan-home",
    raikiri: "siyuan-speed-switch",
    quickgate: "siyuan-speed-switch",
    glean: "siyuan-glean",
    exam: "siyuan-exam",
    cards: "siyuan-lv-cards",
    common: "xiaolv-common",
    taskHorizon: "siyuan-plugin-task-horizon",
    sireader: "siyuan-sireader",
    simedia: "siyuan-media-player",
};

const BRIDGE_PLUGIN_ALIAS_TO_ID: Record<string, string> = {
    "siyuan-checkin": "siyuan-checkin", checkin: "siyuan-checkin", "打卡": "siyuan-checkin", "小驴打卡": "siyuan-checkin",
    "siyuan-home": "siyuan-home", home: "siyuan-home", "管家": "siyuan-home", "小驴管家": "siyuan-home",
    "siyuan-contacts": "siyuan-contacts", contacts: "siyuan-contacts", "人脉": "siyuan-contacts", "小驴人脉": "siyuan-contacts",
    "siyuan-glean": "siyuan-glean", glean: "siyuan-glean", "拾遗": "siyuan-glean", "小驴拾遗": "siyuan-glean",
    "siyuan-lv-cards": "siyuan-lv-cards", "lv-cards": "siyuan-lv-cards", cards: "siyuan-lv-cards", "闪卡": "siyuan-lv-cards", "小驴闪卡": "siyuan-lv-cards",
    "siyuan-exam": "siyuan-exam", exam: "siyuan-exam", "考试": "siyuan-exam", "小驴考试": "siyuan-exam",
    "xiaolv-common": "xiaolv-common", common: "xiaolv-common", "常用": "xiaolv-common", "小驴常用": "xiaolv-common",
    "siyuan-speed-switch": "siyuan-speed-switch", "speed-switch": "siyuan-speed-switch", raikiri: "siyuan-speed-switch", leiqie: "siyuan-speed-switch", "雷切": "siyuan-speed-switch", "小驴雷切": "siyuan-speed-switch",
    "lv-launchpad": "lv-launchpad", "lv-block-assistant": "lv-block-assistant",
    "task-horizon": "siyuan-plugin-task-horizon", "siyuan-plugin-task-horizon": "siyuan-plugin-task-horizon",
};

const TRUSTED_INTERNAL_CALLER_IDS = new Set([
    "siyuan-checkin",
    "siyuan-home",
    "siyuan-contacts",
    "siyuan-glean",
    "siyuan-lv-cards",
    "siyuan-exam",
    "xiaolv-common",
    "siyuan-speed-switch",
    "lv-launchpad",
    "lv-block-assistant",
    "siyuan-plugin-task-horizon",
]);

const READ_ONLY_BRIDGE_CAPABILITIES = new Set([
    "stats.read",
    "metrics.read",
    "items.read",
    "streaks.read",
    "occasions.read",
    "reminders.read",
    "tasks.read",
    "clips.read",
    "people.read",
    "anniversaries.read",
    "getUpcomingAnniversaries",
    "cards.read",
    "exam.read",
    "getMockScores",
    "navigation.context",
    "queryItems",
    "getStreaks",
    "getStrengthSummary",
    "getDailyProjection",
    "getEventsInRange",
    "queryOccasions",
    "getTodayOccasions",
    "searchPeople",
    "getPerson",
    "getFacts",
    "getOverview",
    "summary",
    "getReminders",
    "getNavigationContext",
    "getWorkspaceStats",
    "searchDocuments",
    "getEditorContext",
    "ping",
    "listCommands",
    "listClips",
    "getClip",
    "stats",
    "statsRead",
    "queryQuestions",
    "due",
    "getStats",
    "getDueSummary",
    "generateDailyTaskMarkdown",
    "getTodaySummaryText",
    "search",
    "get",
    "getBatch",
    "resolve",
    "recall",
    "getRecent",
    "recent",
    "getFavorites",
    "favorites",
    "getCategories",
    "getTags",
    "getClipboardHistory",
    "tasks.query",
    "getTodayTasks",
    "queryTasks",
    "getStatusOptions",
    "isReady",
    "whenReady",
    "hasCapability",
    "open",
    "openButler",
    "openReminders",
    "openModule",
    "openHub",
    "openReview",
    "openSwitcher",
    "openWorkbench",
    "openStudio",
    "openCommandPalette",
    "practice",
    "wrongbook",
    "mock",
    "report",
    "views.open",
    "openView",
]);

const UI_REGISTER_BRIDGE_CAPABILITIES = new Set([
    "registerHomeModule",
    "registerWidget",
    "registerProvider",
]);

const WRITE_BRIDGE_CAPABILITIES = new Set([
    "events.record.batch",
    "recordEventsBatch",
    "occasions.complete",
    "completeOccasion",
    "createItemFromBlock",
    "syncBirthdaysFromContacts",
    "ensurePerson",
    "recordInteraction",
    "recordExchange",
    "appendFact",
    "addMemo",
    "completeReminder",
    "runCommand",
    "setClipStatus",
    "ingestClip",
    "extractToQuiz",
    "quickGenerateQuestion",
    "createCard",
    "receiveExtract",
    "makeClozeCard",
    "openOcclusionFlow",
    "openDeckPicker",
    "removeCardsFromDeck",
    "captureQuote",
    "tasks.status.write",
    "setTaskStatus",
]);

/**
 * 判定一次桥接调用是否属于写类/未声明只读能力（与 authorizeBridgeCall 口径一致）。
 * 读类与 UI 注册保持兼容并允许并发；未知能力按写类保守处理。
 */
function isBridgeWriteInvocation(
    requiredCapability: string | readonly string[] | undefined,
    accessMode?: BridgeCallOptions["accessMode"],
): boolean {
    const caps = Array.isArray(requiredCapability)
        ? requiredCapability
        : (requiredCapability ? [requiredCapability] : []);
    const isExplicitReadOrUi = accessMode === "read" || accessMode === "ui-register";
    const hasExplicitWriteCap = caps.some((c) => WRITE_BRIDGE_CAPABILITIES.has(c));
    const allInReadWhitelist = caps.length > 0 && caps.every((c) => READ_ONLY_BRIDGE_CAPABILITIES.has(c));
    const allInUiWhitelist = caps.length > 0 && caps.every((c) => UI_REGISTER_BRIDGE_CAPABILITIES.has(c));
    const allInReadOrUiWhitelist = allInReadWhitelist || allInUiWhitelist;
    return accessMode === "write"
        || hasExplicitWriteCap
        || (caps.length === 0 ? !isExplicitReadOrUi : !allInReadOrUiWhitelist);
}

const EXPECTED_STRING_PROTOCOLS: Partial<Record<keyof typeof BRIDGE_ALIASES, readonly string[]>> = {
    checkin: ["siyuan-checkin"],
    contacts: ["siyuan-contacts"],
    home: ["siyuan-home"],
    raikiri: ["siyuan-speed-switch", "raikiri"],
    quickgate: ["siyuan-speed-switch", "raikiri"],
    glean: ["siyuan-glean"],
    exam: ["siyuan-exam"],
    cards: ["siyuan-lv-cards"],
    common: ["xiaolv-common"],
    taskHorizon: ["task-horizon"],
};

let memoryBridgeAuthPolicy: LvBridgeAuthPolicy | null = null;

function createDefaultBridgeAuthPolicy(): LvBridgeAuthPolicy {
    return {
        ecosystemInternalWriteEnabled: true,
        directionOverrides: {},
        externalScriptWriteEnabled: false,
        trustedExternalCallers: {},
    };
}

function normalizeBridgeActorId(raw?: string | null): string {
    const text = String(raw || "").trim();
    if (!text) return "";
    const lower = text.toLowerCase();
    return BRIDGE_PLUGIN_ALIAS_TO_ID[lower] || BRIDGE_PLUGIN_ALIAS_TO_ID[text] || lower;
}

function getBridgePolicyStorage(): { getItem(k: string): string | null; setItem(k: string, v: string): void } | null {
    try {
        const w = typeof window !== "undefined" ? (window as unknown as { localStorage?: { getItem(k: string): string | null; setItem(k: string, v: string): void } }) : null;
        if (w?.localStorage) return w.localStorage;
    } catch { /* ignore */ }
    try {
        if (typeof localStorage !== "undefined") return localStorage;
    } catch { /* ignore */ }
    return null;
}

export function getLvBridgeAuthPolicy(): LvBridgeAuthPolicy {
    const def = createDefaultBridgeAuthPolicy();
    const ls = getBridgePolicyStorage();
    if (ls) {
        try {
            const raw = ls.getItem(BRIDGE_AUTH_POLICY_STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw) as Partial<LvBridgeAuthPolicy>;
                const dirMap: Record<string, boolean> = {};
                if (parsed?.directionOverrides && typeof parsed.directionOverrides === "object") {
                    for (const [k, v] of Object.entries(parsed.directionOverrides)) {
                        if (typeof v === "boolean") dirMap[k] = v;
                    }
                }
                const extMap: Record<string, boolean> = {};
                if (parsed?.trustedExternalCallers && typeof parsed.trustedExternalCallers === "object") {
                    for (const [k, v] of Object.entries(parsed.trustedExternalCallers)) {
                        if (typeof v === "boolean") extMap[k] = v;
                    }
                }
                const policy: LvBridgeAuthPolicy = {
                    ecosystemInternalWriteEnabled: parsed?.ecosystemInternalWriteEnabled !== false,
                    directionOverrides: dirMap,
                    externalScriptWriteEnabled: parsed?.externalScriptWriteEnabled === true,
                    trustedExternalCallers: extMap,
                };
                memoryBridgeAuthPolicy = policy;
                return policy;
            }
        } catch { /* ignore */ }
    }
    return memoryBridgeAuthPolicy ? {
        ...memoryBridgeAuthPolicy,
        directionOverrides: { ...memoryBridgeAuthPolicy.directionOverrides },
        trustedExternalCallers: { ...memoryBridgeAuthPolicy.trustedExternalCallers },
    } : def;
}

export function setLvBridgeAuthPolicy(patch: Partial<LvBridgeAuthPolicy>): LvBridgeAuthPolicy {
    const cur = getLvBridgeAuthPolicy();
    const next: LvBridgeAuthPolicy = {
        ecosystemInternalWriteEnabled: patch.ecosystemInternalWriteEnabled !== undefined ? Boolean(patch.ecosystemInternalWriteEnabled) : cur.ecosystemInternalWriteEnabled,
        directionOverrides: patch.directionOverrides ? { ...cur.directionOverrides, ...patch.directionOverrides } : cur.directionOverrides,
        externalScriptWriteEnabled: patch.externalScriptWriteEnabled !== undefined ? Boolean(patch.externalScriptWriteEnabled) : cur.externalScriptWriteEnabled,
        trustedExternalCallers: patch.trustedExternalCallers ? { ...cur.trustedExternalCallers, ...patch.trustedExternalCallers } : cur.trustedExternalCallers,
    };
    memoryBridgeAuthPolicy = next;
    const ls = getBridgePolicyStorage();
    if (ls) {
        try { ls.setItem(BRIDGE_AUTH_POLICY_STORAGE_KEY, JSON.stringify(next)); } catch { /* ignore */ }
    }
    return next;
}

export function setLvBridgeDirectionAllowed(sourcePluginOrAlias: string, targetPluginOrAlias: string, allowed: boolean): LvBridgeAuthPolicy {
    const src = normalizeBridgeActorId(sourcePluginOrAlias);
    const dst = normalizeBridgeActorId(targetPluginOrAlias);
    if (!src || !dst) return getLvBridgeAuthPolicy();
    return setLvBridgeAuthPolicy({ directionOverrides: { [`${src}->${dst}`]: Boolean(allowed) } });
}

export interface BridgeAuthCheckContext {
    target: keyof typeof BRIDGE_ALIASES;
    capability?: string | readonly string[];
    callerPluginId?: string;
    callerProof?: BridgeCallerProof;
    writeAuthToken?: LvBridgeWriteAuthorization;
    accessMode?: "read" | "write" | "ui-register";
    isExternal?: boolean;
    origin?: string;
}

interface BridgeWeakRef<T extends object> {
    deref(): T | undefined;
}

type BridgeWeakRefCtor = new <T extends object>(target: T) => BridgeWeakRef<T>;

function getBridgeWeakRefCtor(): BridgeWeakRefCtor | undefined {
    const ctor = (globalThis as unknown as { WeakRef?: BridgeWeakRefCtor }).WeakRef;
    return typeof ctor === "function" ? ctor : undefined;
}

interface TrustedCallerRecord {
    readonly pluginId: string;
    readonly pluginRef: BridgeWeakRef<object> | object;
    active: boolean;
}

interface BridgeWriteAuthRecord {
    readonly target: string;
    readonly capabilityKey: string;
    readonly capabilities: readonly string[];
    readonly expiresAt: number;
    consumed: boolean;
}

const BRIDGE_WRITE_AUTH_TTL_MS = 30_000;
const trustedCallerProofs = new WeakMap<object, TrustedCallerRecord>();
const pluginToCallerProof = new WeakMap<object, BridgeCallerProof>();
const bridgeWriteAuthTickets = new WeakMap<object, BridgeWriteAuthRecord>();

function getHostPluginRegistry(): unknown[] | null {
    try {
        if (typeof window === "undefined") return null;
        const w = window as unknown as { siyuan?: { ws?: { app?: { plugins?: unknown } } } };
        const plugins = w?.siyuan?.ws?.app?.plugins;
        return Array.isArray(plugins) ? plugins : null;
    } catch {
        return null;
    }
}

function isRegisteredLivePlugin(plugin: unknown, expectedPluginId: string): boolean {
    if (!plugin || typeof plugin !== "object" || Array.isArray(plugin)) return false;
    const candidate = plugin as BridgePluginLike;
    const pluginId = normalizeBridgeActorId(typeof candidate.name === "string" ? candidate.name : "");
    if (!pluginId || pluginId !== expectedPluginId || !TRUSTED_INTERNAL_CALLER_IDS.has(pluginId)) return false;
    if (typeof candidate.loadData !== "function" || typeof candidate.saveData !== "function") return false;
    const hostPlugins = getHostPluginRegistry();
    if (!hostPlugins || !hostPlugins.includes(plugin)) return false;
    return true;
}

function resolveVerifiedLivePlugin(proof: unknown): { pluginId: string; plugin: object } | null {
    if (!proof || typeof proof !== "object") return null;
    const rec = trustedCallerProofs.get(proof);
    if (!rec || !rec.active) return null;
    const WeakRefCtor = getBridgeWeakRefCtor();
    const pluginObj = WeakRefCtor && rec.pluginRef instanceof WeakRefCtor
        ? (rec.pluginRef as BridgeWeakRef<object>).deref()
        : rec.pluginRef;
    if (!pluginObj || !isRegisteredLivePlugin(pluginObj, rec.pluginId)) {
        rec.active = false;
        return null;
    }
    return { pluginId: rec.pluginId, plugin: pluginObj };
}

function verifyTrustedCallerProof(proof: unknown): string | null {
    return resolveVerifiedLivePlugin(proof)?.pluginId ?? null;
}

export function bindTrustedBridgeCaller(plugin: unknown): BridgeCallerProof {
    if (!plugin || typeof plugin !== "object" || Array.isArray(plugin)) {
        throw new Error("[LvBridgeAuth] 仅真实插件实例可绑定可信调用凭据");
    }
    const candidate = plugin as BridgePluginLike;
    const pluginId = normalizeBridgeActorId(typeof candidate.name === "string" ? candidate.name : "");
    if (!isRegisteredLivePlugin(plugin, pluginId)) {
        throw new Error(`[LvBridgeAuth] 拒绝为未注册或非可信插件签发凭据: ${pluginId || "unknown"}`);
    }
    const prev = pluginToCallerProof.get(plugin);
    if (prev) {
        const prevRec = trustedCallerProofs.get(prev);
        if (prevRec) prevRec.active = false;
    }
    const proof: BridgeCallerProof = Object.freeze({ pluginId });
    const WeakRefCtor = getBridgeWeakRefCtor();
    const pluginRef: BridgeWeakRef<object> | object = WeakRefCtor ? new WeakRefCtor(plugin) : plugin;
    trustedCallerProofs.set(proof, { pluginId, pluginRef, active: true });
    pluginToCallerProof.set(plugin, proof);
    return proof;
}

export function unbindTrustedBridgeCaller(plugin: unknown): void {
    if (!plugin || typeof plugin !== "object") return;
    const proof = pluginToCallerProof.get(plugin);
    if (proof) {
        const rec = trustedCallerProofs.get(proof);
        if (rec) rec.active = false;
        pluginToCallerProof.delete(plugin);
    }
}

export interface BridgeCallerProofSession {
    getProof(): BridgeCallerProof | undefined;
    ensureBound(): BridgeCallerProof | undefined;
    dispose(): void;
}

/**
 * KIT-13：懒重试的桥调用凭据绑定会话。
 * 宿主注册表尚未就绪导致首次 bind 失败时只写诊断，不把失败永久固化；后续 getProof/ensureBound 会自动重试。
 */
export function createBridgeCallerProofSession(
    plugin: unknown,
    options: { source?: string; onDiagnostic?: (entry: BridgeDiagnosticEntry) => void } = {}
): BridgeCallerProofSession {
    let proof: BridgeCallerProof | undefined;
    let disposed = false;
    let lastDiagnosticAt = 0;
    const callerId = String((plugin as { name?: unknown } | null | undefined)?.name ?? "") || "unknown";
    const reportFailure = (message: string) => {
        const now = Date.now();
        if (now - lastDiagnosticAt < 1000) return;
        lastDiagnosticAt = now;
        const entry: BridgeDiagnosticEntry = {
            at: now,
            target: String(options.source || "caller-proof"),
            capability: "bindTrustedBridgeCaller",
            state: "rejected",
            message,
            callerId,
        };
        try { options.onDiagnostic?.(entry); } catch { /* ignore */ }
        pushBridgeDiagnostic(entry);
    };
    const ensureBound = (): BridgeCallerProof | undefined => {
        if (disposed) return undefined;
        if (proof) return proof;
        try {
            proof = bindTrustedBridgeCaller(plugin);
            return proof;
        } catch (error) {
            const msg = error instanceof Error ? error.message : "caller-proof-bind-failed";
            reportFailure(msg || "caller-proof-bind-failed");
            return undefined;
        }
    };
    return {
        ensureBound,
        getProof() {
            return proof || ensureBound();
        },
        dispose() {
            disposed = true;
            proof = undefined;
            try { unbindTrustedBridgeCaller(plugin); } catch { /* ignore */ }
        },
    };
}

/** 设计别名：createBridgeCallerProof 与 createBridgeCallerProofSession 等价。 */
export const createBridgeCallerProof = createBridgeCallerProofSession;

export function issueLvBridgeWriteAuthorization(
    target: keyof typeof BRIDGE_ALIASES,
    capability: string | readonly string[],
    event?: Event
): LvBridgeWriteAuthorization {
    if (!Object.prototype.hasOwnProperty.call(BRIDGE_ALIASES, target)) {
        throw new Error(`[LvBridgeAuth] 无效的桥接目标: ${String(target)}`);
    }
    const caps = (Array.isArray(capability) ? capability : [capability])
        .filter((c): c is string => typeof c === "string" && c.trim().length > 0);
    if (caps.length === 0) {
        throw new Error("[LvBridgeAuth] 写授权票据必须绑定至少一个能力标识");
    }
    const EventCtor = typeof Event === "function"
        ? Event
        : (typeof window !== "undefined" ? (window as unknown as { Event?: unknown }).Event : undefined);
    if (typeof EventCtor !== "function" || !(event instanceof (EventCtor as new (...args: unknown[]) => Event)) || (event as Event).isTrusted !== true) {
        throw new Error("[LvBridgeAuth] 需要真实用户交互手势事件 (isTrusted === true)");
    }
    const uniqueCaps = Array.from(new Set(caps));
    const capabilityKey = uniqueCaps.slice().sort().join("\u0000");
    const firstCap = uniqueCaps[0]!;
    const ticket: LvBridgeWriteAuthorization = Object.freeze({ target, capability: firstCap });
    bridgeWriteAuthTickets.set(ticket, {
        target,
        capabilityKey,
        capabilities: uniqueCaps,
        expiresAt: Date.now() + BRIDGE_WRITE_AUTH_TTL_MS,
        consumed: false,
    });
    return ticket;
}

function consumeBridgeWriteAuthTicket(
    ticket: unknown,
    target: keyof typeof BRIDGE_ALIASES,
    caps: readonly string[]
): boolean {
    if (!ticket || typeof ticket !== "object") return false;
    const record = bridgeWriteAuthTickets.get(ticket);
    if (!record || record.consumed) return false;
    if (Date.now() > record.expiresAt) {
        record.consumed = true;
        return false;
    }
    if (record.target !== target || caps.length === 0) return false;
    const reqUnique = Array.from(new Set(caps));
    const reqKey = reqUnique.slice().sort().join("\u0000");
    if (reqKey !== record.capabilityKey) return false;
    record.consumed = true;
    return true;
}

export function authorizeBridgeCall(ctx: BridgeAuthCheckContext): {
    allowed: boolean;
    tier: 0 | 1 | 2;
    code?: string;
    message?: string;
} {
    const caps = Array.isArray(ctx.capability) ? ctx.capability : (ctx.capability ? [ctx.capability] : []);
    const isExplicitReadOrUi = ctx.accessMode === "read" || ctx.accessMode === "ui-register";
    const isWrite = isBridgeWriteInvocation(ctx.capability, ctx.accessMode);

    if (isExplicitReadOrUi && isWrite) {
        return {
            allowed: false,
            tier: ctx.isExternal ? 2 : 1,
            code: "bridge-access-mode-mismatch",
            message: "只读或 UI 注册模式严禁降级调用写入或未白名单能力",
        };
    }

    // Tier 0：仅明确白名单只读与运行时 UI 注册永久放行
    if (!isWrite) {
        return { allowed: true, tier: 0 };
    }

    let verifiedCallerId = verifyTrustedCallerProof(ctx.callerProof);
    const hasClaimedCallerId = ctx.callerPluginId !== undefined;
    const claimedCallerId = normalizeBridgeActorId(ctx.callerPluginId);
    if (hasClaimedCallerId && (!claimedCallerId || !verifiedCallerId || claimedCallerId !== verifiedCallerId)) {
        verifiedCallerId = null;
    }

    const targetPluginId = BRIDGE_TARGET_TO_PLUGIN_ID[ctx.target] || String(ctx.target);
    let currentOrigin = "";
    try {
        if (typeof window !== "undefined" && window.location && typeof window.location.origin === "string") {
            currentOrigin = window.location.origin;
        }
    } catch { /* ignore */ }
    const isCrossOrigin = Boolean(ctx.origin && currentOrigin && ctx.origin !== currentOrigin);
    const isExternalSource = Boolean(
        ctx.isExternal === true
        || isCrossOrigin
        || !verifiedCallerId
        || !TRUSTED_INTERNAL_CALLER_IDS.has(verifiedCallerId)
    );
    const policy = getLvBridgeAuthPolicy();

    // Tier 2：外部脚本 / 无可信凭据 / 跨源写默认关写强门禁（绝不信任调用方自报布尔或裸字符串）
    if (isExternalSource) {
        const gestureAuthorized = ctx.callerProof === undefined && consumeBridgeWriteAuthTicket(ctx.writeAuthToken, ctx.target, caps);
        const externalNonInternalTrusted = Boolean(
            ctx.callerProof === undefined
            && claimedCallerId
            && !TRUSTED_INTERNAL_CALLER_IDS.has(claimedCallerId)
            && policy.trustedExternalCallers[claimedCallerId] === true
        );
        if (
            gestureAuthorized
            || (ctx.callerProof === undefined && ctx.writeAuthToken === undefined && (policy.externalScriptWriteEnabled === true || externalNonInternalTrusted))
        ) {
            return { allowed: true, tier: 2 };
        }
        return {
            allowed: false,
            tier: 2,
            code: "bridge-external-write-blocked",
            message: "已拦截未授权的外部或跨源生态桥写入请求",
        };
    }

    // Tier 1：经模块私有 WeakMap 验真通过的生态内可信插件 + 可控总开关/按方向撤销
    if (policy.ecosystemInternalWriteEnabled === false) {
        return {
            allowed: false,
            tier: 1,
            code: "bridge-internal-write-disabled",
            message: "生态内部联动写总开关已关闭",
        };
    }
    const callerId = verifiedCallerId!;
    const dirKey = `${callerId}->${targetPluginId}`;
    if (
        policy.directionOverrides[dirKey] === false
        || policy.directionOverrides[callerId] === false
        || policy.directionOverrides[targetPluginId] === false
    ) {
        return {
            allowed: false,
            tier: 1,
            code: "bridge-direction-revoked",
            message: `已撤销生态写入方向授权 (${dirKey})`,
        };
    }
    return { allowed: true, tier: 1 };
}

export function assertBridgeCallAllowed(ctx: BridgeAuthCheckContext): void {
    const verdict = authorizeBridgeCall(ctx);
    if (!verdict.allowed) {
        const err = new Error(verdict.message || "Bridge write rejected") as Error & { code?: string; tier?: number };
        err.name = "LvBridgeAuthError";
        err.code = verdict.code;
        err.tier = verdict.tier;
        throw err;
    }
}

function validateBridgeProtocolAndVersion(
    target: keyof typeof BRIDGE_ALIASES,
    probe: Record<string, unknown>,
    options: BridgeCallOptions
): string | null {
    if (options.requireProtocolVersion && probe.protocol === undefined && probe.version === undefined) {
        return "bridge-protocol-version-missing";
    }
    if (probe.protocol !== undefined) {
        if (options.expectedProtocol !== undefined && probe.protocol !== options.expectedProtocol) {
            return "bridge-protocol-mismatch";
        }
        if (probe.protocol === null || probe.protocol === false) {
            return "bridge-protocol-invalid";
        }
        if (typeof probe.protocol === "number") {
            if (!Number.isFinite(probe.protocol) || probe.protocol <= 0) return "bridge-protocol-invalid";
        } else if (typeof probe.protocol === "string") {
            const p = probe.protocol.trim().toLowerCase();
            if (!p) return "bridge-protocol-invalid";
            const expected = EXPECTED_STRING_PROTOCOLS[target];
            if (expected && !expected.includes(p)) return "bridge-protocol-mismatch";
        } else {
            return "bridge-protocol-invalid";
        }
    }
    if (probe.version !== undefined) {
        const minVer = options.minVersion ?? 1;
        if (typeof probe.version === "number") {
            if (!Number.isFinite(probe.version) || probe.version < minVer) return "bridge-version-unsupported";
        } else if (typeof probe.version === "string") {
            const vt = probe.version.trim();
            if (!vt) return "bridge-version-invalid";
            if (options.minVersion !== undefined) {
                const sm = vt.match(/^v?(\d+)(?:\.\d+)*$/i);
                if (!sm || Number(sm[1]) < minVer) return "bridge-version-unsupported";
            }
        } else {
            return "bridge-version-invalid";
        }
    }
    if (probe.apiVersion !== undefined) {
        if (typeof probe.apiVersion !== "number" || !Number.isFinite(probe.apiVersion) || probe.apiVersion <= 0) {
            return "bridge-api-version-invalid";
        }
    }
    return null;
}

const BRIDGE_DIAGNOSTIC_LIMIT = 200;

function getBridgeGlobalWindow(): any {
    try {
        if (typeof window !== "undefined") return window as any;
        if (typeof globalThis !== "undefined") return globalThis as any;
    } catch { /* ignore */ }
    return null;
}

function ensureBridgeSlot<T>(w: any, slot: string, legacyKey: string, value: T): T {
    if (peekSharedSlot(w, slot) === undefined) {
        writeSharedSlot(w, slot, value, { ownerId: "lv-bridge", version: 1, legacyKey, mirror: true });
    }
    return value;
}

/** KIT-13：读取近期桥调用诊断（不含参数/正文/密钥）。 */
export function getRecentBridgeDiagnostics(): BridgeDiagnosticEntry[] {
    const w = getBridgeGlobalWindow();
    if (!w) return [];
    const arr = readLegacyOrSlot<BridgeDiagnosticEntry[]>(w, LV_SHARED_SLOTS.bridgeDiagnostics, "__LV_BRIDGE_DIAGNOSTICS__");
    if (!Array.isArray(arr)) return [];
    ensureBridgeSlot(w, LV_SHARED_SLOTS.bridgeDiagnostics, "__LV_BRIDGE_DIAGNOSTICS__", arr);
    return arr.slice();
}

export function clearBridgeDiagnostics(): void {
    const w = getBridgeGlobalWindow();
    if (!w) return;
    try {
        const arr = readLegacyOrSlot<BridgeDiagnosticEntry[]>(w, LV_SHARED_SLOTS.bridgeDiagnostics, "__LV_BRIDGE_DIAGNOSTICS__");
        if (Array.isArray(arr)) {
            arr.length = 0;
            ensureBridgeSlot(w, LV_SHARED_SLOTS.bridgeDiagnostics, "__LV_BRIDGE_DIAGNOSTICS__", arr);
        } else {
            ensureBridgeSlot(w, LV_SHARED_SLOTS.bridgeDiagnostics, "__LV_BRIDGE_DIAGNOSTICS__", []);
        }
    } catch { /* ignore */ }
}

function pushBridgeDiagnostic(entry: BridgeDiagnosticEntry): void {
    const w = getBridgeGlobalWindow();
    if (!w) return;
    try {
        const existing = readLegacyOrSlot<BridgeDiagnosticEntry[]>(w, LV_SHARED_SLOTS.bridgeDiagnostics, "__LV_BRIDGE_DIAGNOSTICS__");
        const ring = Array.isArray(existing) ? existing : [];
        ensureBridgeSlot(w, LV_SHARED_SLOTS.bridgeDiagnostics, "__LV_BRIDGE_DIAGNOSTICS__", ring);
        ring.push(entry);
        // 原地回写保持共享 slot 数组引用；按 at 排序保留最新上限条。
        ring.splice(0, ring.length, ...trimBoundedLogEntries(ring, {
            maxEntries: BRIDGE_DIAGNOSTIC_LIMIT,
            timestampKeys: ["at"],
        }));
    } catch { /* ignore */ }
    try {
        const EventCtor = typeof CustomEvent === "function" ? CustomEvent : null;
        if (typeof w.dispatchEvent === "function") {
            w.dispatchEvent(EventCtor ? new EventCtor("lv:bridge-diagnostic", { detail: entry }) : { type: "lv:bridge-diagnostic", detail: entry });
        }
    } catch { /* ignore */ }
}

function getBridgeInFlightMap(): Map<string, { at: number; timeoutMs: number }> {
    const w = getBridgeGlobalWindow();
    if (!w) return new Map();
    try {
        let map = readLegacyOrSlot<Map<string, { at: number; timeoutMs: number }>>(w, LV_SHARED_SLOTS.bridgeInFlight, "__LV_BRIDGE_INFLIGHT__");
        if (!(map instanceof Map)) map = new Map();
        ensureBridgeSlot(w, LV_SHARED_SLOTS.bridgeInFlight, "__LV_BRIDGE_INFLIGHT__", map);
        return map;
    } catch {
        return new Map();
    }
}

function pruneBridgeInFlight(map: Map<string, { at: number; timeoutMs: number }>): void {
    const now = Date.now();
    try {
        for (const [k, v] of map.entries()) {
            if (!v || now - Number(v.at || 0) > Math.max(60_000, Number(v.timeoutMs || 0) * 4)) map.delete(k);
        }
    } catch { /* ignore */ }
}

function acquireBridgeInFlight(key: string, timeoutMs: number): boolean {
    const map = getBridgeInFlightMap();
    pruneBridgeInFlight(map);
    if (map.has(key)) return false;
    map.set(key, { at: Date.now(), timeoutMs });
    return true;
}

function releaseBridgeInFlight(key: string): void {
    const map = getBridgeInFlightMap();
    try { map.delete(key); } catch { /* ignore */ }
}

interface ActiveBridgeCallFrame {
    id: string;
    target: string;
    targetPluginId: string;
    callerId: string;
    normalizedCallerId: string;
    chain: string[];
    hop: number;
    at: number;
}

const BRIDGE_ACTIVE_FRAMES_MAX = 64;

function getActiveBridgeFrames(): ActiveBridgeCallFrame[] {
    const w = getBridgeGlobalWindow();
    if (!w) return [];
    try {
        const existing = readLegacyOrSlot<ActiveBridgeCallFrame[]>(w, LV_SHARED_SLOTS.bridgeActiveFrames, "__LV_BRIDGE_ACTIVE_FRAMES__");
        const frames = Array.isArray(existing) ? existing : [];
        ensureBridgeSlot(w, LV_SHARED_SLOTS.bridgeActiveFrames, "__LV_BRIDGE_ACTIVE_FRAMES__", frames);
        const now = Date.now();
        for (let i = frames.length - 1; i >= 0; i--) {
            const frame = frames[i];
            if (!frame || now - Number(frame.at || 0) > 120000) frames.splice(i, 1);
        }
        if (frames.length > BRIDGE_ACTIVE_FRAMES_MAX) frames.splice(0, frames.length - BRIDGE_ACTIVE_FRAMES_MAX);
        return frames;
    } catch { return []; }
}

/**
 * KIT-13 返工：跨 bundle 共享的活动调用链归因（保守）。
 * 仅当新调用的 caller 与某活动帧的目标插件相同且目标不同（排除同目标并发）时，
 * 继承该帧的 chain 并 hop+1；若调用方显式传 callChain/hop 则优先显式值。
 */
function inferActiveBridgeContext(targetLabel: string, normalizedCallerId: string): { chain: string[]; hop: number } | null {
    const isAnonymous = !normalizedCallerId || normalizedCallerId === "anonymous";
    if (!isAnonymous && !normalizedCallerId) return null;
    const frames = getActiveBridgeFrames();
    for (let i = frames.length - 1; i >= 0; i--) {
        const f = frames[i];
        if (!f || f.target === targetLabel) continue;
        if (isAnonymous || f.targetPluginId === normalizedCallerId) {
            return {
                chain: Array.isArray(f.chain) ? f.chain.slice() : [],
                hop: Number.isFinite(Number(f.hop)) ? Number(f.hop) + 1 : 1,
            };
        }
    }
    return null;
}

function pushActiveBridgeFrame(frame: ActiveBridgeCallFrame): void {
    const frames = getActiveBridgeFrames();
    frames.push(frame);
    if (frames.length > BRIDGE_ACTIVE_FRAMES_MAX) frames.splice(0, frames.length - BRIDGE_ACTIVE_FRAMES_MAX);
}

function removeActiveBridgeFrame(id: string): void {
    try {
        const w = getBridgeGlobalWindow();
        if (!w) return;
        const frames = readLegacyOrSlot<ActiveBridgeCallFrame[]>(w, LV_SHARED_SLOTS.bridgeActiveFrames, "__LV_BRIDGE_ACTIVE_FRAMES__");
        if (!Array.isArray(frames)) return;
        const idx = frames.findIndex((f: ActiveBridgeCallFrame) => f && f.id === id);
        if (idx >= 0) frames.splice(idx, 1);
    } catch { /* ignore */ }
}

/** A write timeout ends the wait, not the operation. Consumers must reconcile unknown results. */
export async function callBridgeOutcome<TBridge, TResult>(
    target: keyof typeof BRIDGE_ALIASES,
    requiredCapability: string | readonly string[],
    caller: (bridge: TBridge) => Promise<TResult> | TResult,
    options: BridgeCallOptions = {},
): Promise<BridgeCallOutcome<TResult>> {
    const timeoutMs = options.timeoutMs ?? 2500;
    const requiredList = (Array.isArray(requiredCapability) ? requiredCapability : [requiredCapability]).filter((cap): cap is string => typeof cap === "string" && cap.length > 0);
    const targetLabel = String(target);
    const callerId = String((options.callerProof as any)?.pluginId || options.callerPluginId || "anonymous");
    const normalizedCallerId = normalizeBridgeActorId(callerId);
    const hasExplicitChain = Array.isArray(options.callChain);
    const hasExplicitHop = options.hop !== undefined && Number.isFinite(Number(options.hop));
    const inferredContext = !hasExplicitChain && !hasExplicitHop ? inferActiveBridgeContext(targetLabel, normalizedCallerId) : null;
    const baseChain = hasExplicitChain ? options.callChain!.slice() : (inferredContext?.chain ?? []);
    const hop = hasExplicitHop ? Math.max(0, Math.floor(Number(options.hop))) : (inferredContext?.hop ?? (hasExplicitChain ? baseChain.length : 0));
    const maxHopsRaw = Number(options.maxHops);
    const maxHops = Number.isFinite(maxHopsRaw) ? Math.max(1, Math.floor(maxHopsRaw)) : 6;
    const nextChain = [...baseChain, targetLabel];
    const capabilityKey = requiredList.slice().sort().join("|");
    const inflightKey = `${callerId}|${targetLabel}|${capabilityKey}`;
    const capabilityLabel = requiredList.join(",");
    const rawOutcome = (state: BridgeCallOutcome<TResult>["state"], message?: string, code?: string): BridgeCallOutcome<TResult> => ({
        state,
        operationId: options.operationId,
        message,
        ...(code ? { code } : {}),
    });
    let inflightAcquired = false;
    let result: BridgeCallOutcome<TResult>;
    try {
        const auth = authorizeBridgeCall({
            target,
            capability: requiredList,
            callerPluginId: options.callerPluginId,
            callerProof: options.callerProof,
            writeAuthToken: options.writeAuthToken,
            accessMode: options.accessMode,
            isExternal: options.isExternal,
            origin: options.origin,
        });
        if (!auth.allowed) {
            result = rawOutcome("rejected", auth.code || "bridge-write-denied", auth.code || "bridge-write-denied");
        } else if (hop >= maxHops) {
            result = rawOutcome("rejected", "bridge-hop-limit", "bridge-hop-limit");
        } else if (nextChain.slice(0, -1).includes(targetLabel)) {
            result = rawOutcome("rejected", "bridge-cycle-detected", "bridge-cycle-detected");
        } else if (!options.allowConcurrent && !acquireBridgeInFlight(inflightKey, timeoutMs)) {
            result = rawOutcome("rejected", "bridge-reentrant-call", "bridge-reentrant-call");
        } else {
            if (!options.allowConcurrent) inflightAcquired = true;
            const timeoutSentinel = {};
            const bounded = async <T>(task: () => Promise<T> | T): Promise<T> => {
                let timer: ReturnType<typeof setTimeout> | undefined;
                try {
                    return await Promise.race([
                        Promise.resolve().then(task),
                        new Promise<never>((_, reject) => { timer = setTimeout(() => reject(timeoutSentinel), timeoutMs); }),
                    ]);
                } finally { if (timer !== undefined) clearTimeout(timer); }
            };
            const activeFrameId = `bf_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
            pushActiveBridgeFrame({
                id: activeFrameId,
                target: targetLabel,
                targetPluginId: BRIDGE_TARGET_TO_PLUGIN_ID[target] || targetLabel,
                callerId,
                normalizedCallerId,
                chain: nextChain.slice(),
                hop,
                at: Date.now(),
            });
            let bridge: TBridge | undefined;
            try {
                bridge = getBridgeSafely<TBridge>(target);
                if (!bridge) {
                    result = rawOutcome("unavailable");
                } else {
                    const probe = bridge as Record<string, unknown>;
                    const protoErr = validateBridgeProtocolAndVersion(target, probe, options);
                    if (protoErr) {
                        result = rawOutcome("unsupported", protoErr, protoErr);
                    } else {
                        let early: BridgeCallOutcome<TResult> | null = null;
                        if (typeof probe.whenReady === "function") {
                            try {
                                const ready = await bounded(() => (probe.whenReady as () => unknown).call(probe));
                                if (ready === false) early = rawOutcome("not_ready");
                            } catch { early = rawOutcome("not_ready"); }
                        }
                        if (early) {
                            result = early;
                        } else {
                            let capOk = true;
                            if (requiredList.length > 0) {
                                if (typeof probe.hasCapability === "function") {
                                    const hasCap = probe.hasCapability as (name: string) => boolean;
                                    if (!requiredList.some((cap) => hasCap.call(probe, cap))) { capOk = false; early = rawOutcome("unsupported"); }
                                } else if (Array.isArray(probe.capabilities)) {
                                    if (!requiredList.some((cap) => (probe.capabilities as unknown[]).includes(cap))) { capOk = false; early = rawOutcome("unsupported"); }
                                }
                            }
                            if (!capOk && early) {
                                result = early;
                            } else {
                                try {
                                    result = { state: "applied", data: await bounded(() => caller(bridge!)), operationId: options.operationId };
                                } catch (error) {
                                    // A thrown transport error may arrive after the side effect committed.
                                    const msg = error === timeoutSentinel ? "operation-timeout" : "operation-result-unconfirmed";
                                    result = rawOutcome("unknown", msg, msg);
                                }
                            }
                        }
                    }
                }
            } catch {
                result = rawOutcome("unavailable", "bridge-probe-failed", "bridge-probe-failed");
            } finally {
                removeActiveBridgeFrame(activeFrameId);
            }
        }
    } catch (error) {
        const msg = error instanceof Error ? error.message : "bridge-call-error";
        result = rawOutcome("unknown", msg, "bridge-call-error");
    } finally {
        if (inflightAcquired) releaseBridgeInFlight(inflightKey);
    }
    result.hop = hop;
    try { options.onOutcome?.(result as BridgeCallOutcome<unknown>); } catch { /* ignore */ }
    if (result.state !== "applied") {
        pushBridgeDiagnostic({
            at: Date.now(),
            target: targetLabel,
            capability: capabilityLabel,
            state: result.state,
            message: result.message,
            operationId: options.operationId,
            callerId,
            hop,
            chain: nextChain,
        });
    }
    return result;
}

/**
 * Legacy read/boolean adapter.
 * - 读类/UI 调用保持兼容：非 applied（含 unknown）执行 fallback；
 * - 写类调用默认串行单飞（不并发），且 unknown（超时/传输异常等结果未确认）绝不静默执行 fallback，
 *   而是抛出 LvBridgeCallOutcomeError（携带 outcome / operationId / code 与诊断）；
 *   需要感知六态结果的写调用应直接迁移到 callBridgeOutcome。
 */
export async function callBridge<TBridge, TResult>(
    target: keyof typeof BRIDGE_ALIASES,
    requiredCapability: string | readonly string[],
    caller: (bridge: TBridge) => Promise<TResult> | TResult,
    fallback: () => TResult,
    timeoutMs = 2500,
    options?: Omit<BridgeCallOptions, "timeoutMs">
): Promise<TResult> {
    const writeInvocation = isBridgeWriteInvocation(requiredCapability, options?.accessMode);
    // B8：写类默认不并发，读类保持 legacy 并发兼容；显式 allowConcurrent 始终优先。
    const result = await callBridgeOutcome(target, requiredCapability, caller, {
        ...options,
        timeoutMs,
        allowConcurrent: options?.allowConcurrent ?? !writeInvocation,
    });
    if (result.state === "applied") return result.data as TResult;
    if (writeInvocation && result.state === "unknown") {
        // B8：写结果未确认时禁止盲目 fallback（可能已落盘/重放），返回可观测错误对账。
        throw new LvBridgeCallOutcomeError(result as BridgeCallOutcome<unknown>);
    }
    return fallback();
}

/* ========================================================================= */
/* 6. 高频业务辅助工具 (Business Action Helpers)                              */
/* ========================================================================= */

/**
 * 自动向小驴打卡记录行为事实（考试、闪卡、拾遗、人脉等专用）
 * 自动处理打卡插件存在性探测与回执对账，未安装时安静返回 false，绝不报错
 */
export interface LogCheckinEventOptions {
    itemId: string;
    value?: number;
    unit?: string;
    externalRef: string;
    note?: string;
    occurredAt?: string;
    callerPluginId?: string;
    callerProof?: BridgeCallerProof;
    writeAuthToken?: LvBridgeWriteAuthorization;
    /** KIT-13：稳定幂等/对账 operationId，缺省由 caller+externalRef 派生 */
    operationId?: string;
    hop?: number;
    maxHops?: number;
    callChain?: readonly string[];
    allowConcurrent?: boolean;
}

/**
 * KIT-13：向打卡记录行为事实的结构化结果版本。
 * 返回六态 outcome：applied=已确认 recorded/duplicate；unknown=超时/未确认（须按 operationId+externalRef 幂等对账）。
 */
export async function logCheckinEventOutcome(options: LogCheckinEventOptions): Promise<BridgeCallOutcome<boolean>> {
    const callerId = String((options.callerProof as any)?.pluginId || options.callerPluginId || "anonymous");
    const operationId = options.operationId || `checkin:${callerId}:${options.externalRef}`;
    const outcome = await callBridgeOutcome<CheckinBridgeApi, boolean>(
        "checkin",
        "events.record.batch",
        async (bridge) => {
            const results = await bridge.recordEventsBatch([{
                itemId: options.itemId,
                value: options.value ?? 1,
                unit: options.unit,
                source: "api",
                externalRef: options.externalRef,
                note: options.note,
                occurredAt: options.occurredAt ?? new Date().toISOString(),
            }]);
            const r = results[0];
            return r?.kind === "recorded" || r?.kind === "duplicate";
        },
        {
            callerPluginId: options.callerPluginId,
            callerProof: options.callerProof,
            writeAuthToken: options.writeAuthToken,
            accessMode: "write",
            timeoutMs: 2500,
            operationId,
            hop: options.hop,
            maxHops: options.maxHops,
            callChain: options.callChain,
            // B8：写调用默认串行单飞；确需并发写入不同 externalRef 的调用方必须显式传 allowConcurrent: true。
            allowConcurrent: options.allowConcurrent === true,
        }
    );
    if (outcome.state === "applied" && outcome.data !== true) {
        const rejected: BridgeCallOutcome<boolean> = { ...outcome, state: "rejected", data: false, message: outcome.message || "checkin-not-recorded", code: "checkin-not-recorded" };
        pushBridgeDiagnostic({
            at: Date.now(),
            target: "checkin",
            capability: "events.record.batch",
            state: rejected.state,
            message: rejected.message,
            operationId,
            callerId,
            hop: outcome.hop,
            chain: ["checkin"],
        });
        return rejected;
    }
    return outcome;
}

/**
 * 自动向小驴打卡记录行为事实（考试、闪卡、拾遗、人脉等专用）
 * 兼容 boolean 包装；写入型调用方需处理 unknown 时改用 logCheckinEventOutcome。
 */
export async function logCheckinEventSafely(options: LogCheckinEventOptions): Promise<boolean> {
    const outcome = await logCheckinEventOutcome(options);
    return outcome.state === "applied" && outcome.data === true;
}

/**
 * 向小驴闪卡（siyuan-lv-cards）安全推送制卡（IDEA-15 联动）
 */
export async function createCardSafely(options: {
    requestId?: string;
    sourceBlockId?: string;
    front: string;
    back?: string;
    tags?: string[];
    deckName?: string;
    sourceDocId?: string;
    qid?: string;
    callerPluginId?: string;
    callerProof?: BridgeCallerProof;
    writeAuthToken?: LvBridgeWriteAuthorization;
    /** B8：显式并发 opt-in；默认 false 串行。 */
    allowConcurrent?: boolean;
}): Promise<{ ok: boolean; state: BridgeCallOutcome<unknown>["state"]; createdBlockID?: string; createdDocID?: string; message?: string }> {
    if (!options || typeof options.front !== "string" || !options.front.trim()) {
        return { ok: false, state: "rejected", message: "empty-front" };
    }
    const outcome = await callBridgeOutcome<CardsBridgeApi, ActionResult<boolean | { kind?: string; enrolled?: boolean; createdBlockID?: string; blockID?: string; ok?: boolean }>>(
        "cards",
        "createCard",
        async (bridge) => {
            if (typeof bridge.createCard === "function") {
                return await bridge.createCard({
                    requestId: options.requestId,
                    sourceBlockId: options.sourceBlockId,
                    deckName: options.deckName ?? "人脉常识",
                    front: options.front,
                    back: options.back ?? "",
                    tags: options.tags ?? ["人脉常识"],
                    sourceDocId: options.sourceDocId,
                    ...(options.qid ? { qid: options.qid } : {}),
                });
            }
            return { ok: false, message: "createCard-not-supported" };
        },
        { operationId: options.requestId, callerPluginId: options.callerPluginId, callerProof: options.callerProof, writeAuthToken: options.writeAuthToken, allowConcurrent: options.allowConcurrent === true },
    );
    if (outcome.state !== "applied") return { ok: false, state: outcome.state, message: outcome.message };
    const res = outcome.data;
    const failedData = res?.data && typeof res.data === "object" ? res.data : undefined;
    const details = res?.details && typeof res.details === "object" ? res.details as { createdBlockID?: string; docID?: string } : undefined;
    const partialId = failedData?.createdBlockID || failedData?.blockID || details?.createdBlockID;
    if (res?.ok !== true || res.data === false) return { ok: false, state: partialId || details?.docID || res?.code === "write-unknown" ? "unknown" : "rejected", createdBlockID: partialId, createdDocID: details?.docID, message: res?.message };
    const data = typeof res.data === "object" ? res.data : undefined;
    const createdBlockID = data?.createdBlockID || data?.blockID;
    if (!createdBlockID) return { ok: false, state: "unknown", message: "missing-created-card-id" };
    const confirmed = data?.enrolled === true && data.ok !== false && data.kind !== "extract";
    return { ok: confirmed, state: confirmed ? "applied" : "unknown", createdBlockID, message: res.message };
}

/** Boolean compatibility adapter for older UI consumers. */
export async function pushFlashcardSafely(options: Parameters<typeof createCardSafely>[0]): Promise<boolean> {
    return (await createCardSafely(options)).ok;
}

/**
 * 安全向小驴拾遗（siyuan-glean）收录文章/摘录切片
 */
export async function ingestClipToGleanSafely(
    options: GleanIngestOptions & { callerPluginId?: string; callerProof?: BridgeCallerProof; writeAuthToken?: LvBridgeWriteAuthorization; allowConcurrent?: boolean },
): Promise<{ ok: boolean; state: BridgeCallOutcome<unknown>["state"]; docId?: string; message?: string }> {
    if (!options || typeof options !== "object" || Array.isArray(options)) {
        return { ok: false, state: "rejected", message: "invalid-ingest-options" };
    }
    const { callerPluginId, callerProof, writeAuthToken, allowConcurrent, callerPlugin: _ignoredRawCallerPlugin, ...ingestOptions } = options;
    const result = await callBridgeOutcome<GleanBridgeApi, { ok: boolean; docId?: string }>(
        "glean",
        "ingestClip",
        async (glean) => {
            if (typeof glean.ingestClip !== "function") {
                return { ok: false };
            }
            const verified = resolveVerifiedLivePlugin(callerProof);
            return await glean.ingestClip(
                verified
                    ? { ...ingestOptions, callerPluginId: verified.pluginId, callerPlugin: verified.plugin }
                    : ingestOptions
            );
        },
        { callerPluginId, callerProof, writeAuthToken, allowConcurrent: allowConcurrent === true },
    );
    if (result.state !== "applied") {
        return { ok: false, state: result.state, message: result.message };
    }
    if (result.data?.ok === true && result.data.docId) {
        return { ok: true, state: "applied", docId: result.data.docId };
    }
    const partial = result.data?.docId;
    return {
        ok: false,
        state: partial ? "unknown" : "rejected",
        docId: partial,
        message: partial ? "ingest-missing-confirmation" : "ingest-rejected",
    };
}

/**
 * 将大额合同、保单条款或长篇说明书安全推入小驴拾遗渐进阅读流
 */
export async function pushToGleanReadingSafely(options: {
    docId?: string;
    blockId?: string;
    title: string;
    module: string;
    summary?: string;
    url?: string;
    tags?: string[];
    callerPluginId?: string;
    callerProof?: BridgeCallerProof;
    writeAuthToken?: LvBridgeWriteAuthorization;
    allowConcurrent?: boolean;
}): Promise<{ mode: "bridge" | "clipboard"; text: string; state?: BridgeCallOutcome<unknown>["state"]; docId?: string }> {
    const cleanTitle = (options.title || "").replace(/[\r\n]+/g, " ").replace(/'/g, "’");
    const fallbackText = `📖 【渐进阅读切片 · ${cleanTitle}】\n* 来源：小驴管家 · ${options.module}\n${options.docId ? `* 关联文档：((${options.docId} '${cleanTitle}'))\n` : ""}${options.summary ? `* 要点摘要：${options.summary}\n` : ""}* 渐进建议：每日消化 1~2 个条款切片，厘清权益与免责条款。`;

    if (typeof window === "undefined") {
        return { mode: "clipboard", text: fallbackText };
    }

    const result = await callBridgeOutcome<GleanBridgeApi, { ok: boolean; docId?: string }>("glean", "ingestClip", async (glean) => {
            if (typeof glean.ingestClip !== "function") return { ok: false };
            const verified = resolveVerifiedLivePlugin(options.callerProof);
            return await glean.ingestClip({
                title: options.title,
                docId: options.docId,
                blockId: options.blockId,
                tags: options.tags ?? ["管家资产", options.module],
                summary: options.summary,
                ...(options.url ? { url: options.url } : {}),
                ...(verified ? { callerPluginId: verified.pluginId, callerPlugin: verified.plugin } : {}),
            });
    }, { callerPluginId: options.callerPluginId, callerProof: options.callerProof, writeAuthToken: options.writeAuthToken, allowConcurrent: options.allowConcurrent === true });
    if (result.state === "applied" && result.data?.ok === true && result.data.docId) {
        return { mode: "bridge", text: fallbackText, state: "applied", docId: result.data.docId };
    }
    const partial = result.data?.docId;
    return { mode: "clipboard", text: fallbackText, docId: partial, state: result.state === "applied" ? (partial ? "unknown" : "rejected") : result.state };
}

/**
 * 向小驴雷切工作台安全注册小组件
 *
 * GH3：先按能力协商，再决定是否注册。新雷切已退役工作台表面后仍保留
 * registerHomeModule 方法但会抛 HOME_SURFACE_RETIRED；不能用 try/catch 当探测器，
 * 否则每次重载都会重复触发异常。协商顺序：
 * 1. homeSurfaceRetired === true → 不支持；
 * 2. 有 capabilities 数组 → 以声明为准（homeModule.retired 视为退役；
 *    registerHomeModule 才视为支持）；
 * 3. 只有 hasCapability 探测函数 → 用退役标记与支持能力两次探测；
 * 4. 无任何能力元数据的旧桥 → 按 registerHomeModule 函数存在性判断。
 * 同一 moduleId 在同一桥实例上只注册一次，重复调用返回同一个幂等注销句柄。
 */
export const RAIKIRI_HOME_MODULE_CAPABILITY = "registerHomeModule";
export const RAIKIRI_HOME_SURFACE_RETIRED_CAPABILITY = "homeModule.retired";

function raikiriSupportsHomeModule(raikiri: RaikiriBridgeApi | undefined): boolean {
    if (!raikiri || typeof raikiri.registerHomeModule !== "function") return false;
    if (raikiri.homeSurfaceRetired === true) return false;
    const capabilities = (raikiri as { capabilities?: unknown }).capabilities;
    if (Array.isArray(capabilities)) {
        if (capabilities.includes(RAIKIRI_HOME_SURFACE_RETIRED_CAPABILITY)) return false;
        return capabilities.includes(RAIKIRI_HOME_MODULE_CAPABILITY);
    }
    if (typeof raikiri.hasCapability === "function") {
        try {
            if (raikiri.hasCapability(RAIKIRI_HOME_SURFACE_RETIRED_CAPABILITY)) return false;
            return raikiri.hasCapability(RAIKIRI_HOME_MODULE_CAPABILITY) === true;
        } catch {
            return false;
        }
    }
    return true;
}

const raikiriHomeModuleRegistrations = new Map<string, { bridge: RaikiriBridgeApi; dispose: () => void }>();

export function registerRaikiriModuleSafely(options: RaikiriHomeModuleOptions): () => void {
    if (typeof window === "undefined") return () => {};
    const raikiri = getBridgeSafely<RaikiriBridgeApi>("raikiri");
    if (!raikiriSupportsHomeModule(raikiri)) return () => {};
    const moduleId = typeof options?.moduleId === "string" ? options.moduleId.trim() : "";
    const existing = moduleId ? raikiriHomeModuleRegistrations.get(moduleId) : undefined;
    if (existing && existing.bridge === raikiri) return existing.dispose;
    if (existing) raikiriHomeModuleRegistrations.delete(moduleId);
    try {
        const handle = raikiri!.registerHomeModule!(options);
        let release: () => void;
        if (typeof handle === "function") release = handle;
        else if (handle && typeof handle.unregister === "function") release = () => handle.unregister!();
        else release = () => {};
        let active = true;
        const dispose = () => {
            if (!active) return;
            active = false;
            if (moduleId && raikiriHomeModuleRegistrations.get(moduleId)?.dispose === dispose) {
                raikiriHomeModuleRegistrations.delete(moduleId);
            }
            try { release(); } catch { /* 宿主注销异常不得扩散 */ }
        };
        if (moduleId) raikiriHomeModuleRegistrations.set(moduleId, { bridge: raikiri!, dispose });
        return dispose;
    } catch (e) {
        console.warn("[小驴生态联邦] 注册雷切小组件失败:", e);
    }
    return () => {};
}

/**
 * 订阅生态广播事件（返回自动退订函数，卸载时调用）
 */
export function subscribeEcosystemEvent<T = Record<string, unknown>>(
    eventName: string,
    handler: (detail: EcosystemEventEnvelope<T>) => void
): () => void {
    if (typeof window === "undefined" || typeof window.addEventListener !== "function") {
        return () => {};
    }
    const listener = (evt: Event) => {
        try {
            const custom = evt as CustomEvent<EcosystemEventEnvelope<T>>;
            if (custom.detail) handler(custom.detail);
        } catch (e) {
            console.error(`[小驴生态联邦] 处理事件 ${eventName} 异常:`, e);
        }
    };
    window.addEventListener(eventName, listener);
    return () => {
        window.removeEventListener(eventName, listener);
    };
}

/**
 * 监听 Task Horizon 任务完成事件 (tm:task-completed 及兼容事件名 task-horizon:task-completed)
 * 返回注销清理函数
 */
export function onTaskHorizonCompleted(
    listener: (detail: TaskHorizonCompletedEventDetail) => void
): () => void {
    if (typeof window === "undefined" || typeof window.addEventListener !== "function") {
        return () => {};
    }
    const recentKeys = new Set<string>();
    const handler = (evt: Event) => {
        try {
            const custom = evt as CustomEvent<TaskHorizonCompletedEventDetail & {taskId?: string}>;
            const raw = custom.detail;
            if (!raw) return;
            const blockId = String(raw.blockId || raw.id || raw.taskId || "");
            const dedupeKey = String(raw.operationId || `${blockId}:${raw.completedAt || ""}`);
            if (dedupeKey && recentKeys.has(dedupeKey)) return;
            if (dedupeKey) {
                recentKeys.add(dedupeKey);
                if (recentKeys.size > 256) {
                    const oldest = recentKeys.values().next().value;
                    if (oldest) recentKeys.delete(oldest);
                }
            }
            listener({...raw, id: String(raw.id || blockId), blockId});
        } catch (e) {
            console.error("[小驴生态联邦] 处理 Task Horizon 完成事件异常:", e);
        }
    };
    window.addEventListener("tm:task-completed", handler);
    window.addEventListener("task-horizon:task-completed", handler);
    return () => {
        window.removeEventListener("tm:task-completed", handler);
        window.removeEventListener("task-horizon:task-completed", handler);
    };
}

/**
 * T-2022：探测宿主窗口是否已加载 Task Horizon 公共接口
 */
export function isTaskHorizonAvailable(): boolean {
    const bridge = getBridgeSafely<TaskHorizonBridgeApi>("taskHorizon");
    return Boolean(bridge && bridge.protocol === "task-horizon");
}

/**
 * T-2022：安全拉取 Task Horizon 今日待办列表（有界超时，未安装或未就绪时优雅返回空数组）
 */
export async function fetchTaskHorizonTodayTasks(limit = 8): Promise<TaskHorizonItem[]> {
    const capped = Math.max(1, Math.min(20, Math.round(limit) || 8));
    return await callBridge<TaskHorizonBridgeApi, TaskHorizonItem[]>(
        "taskHorizon",
        "tasks.query",
        async (bridge) => {
            if (typeof bridge.queryTasks === "function") {
                const res = await bridge.queryTasks({date: "today", scope: "all", limit: capped, includeCompleted: false});
                return Array.isArray(res?.tasks) ? res.tasks : [];
            }
            if (typeof bridge.getTodayTasks === "function") {
                const tasks = await bridge.getTodayTasks();
                return Array.isArray(tasks) ? tasks.slice(0, capped) : [];
            }
            return [];
        },
        () => [],
        2000,
    );
}

/**
 * T-2022 / B8：通过 Task Horizon 公共接口安全切换任务完成状态（结构化 outcome；写调用默认串行）。
 */
export async function setTaskHorizonTaskDoneOutcome(
    blockId: string,
    done: boolean,
    options?: BridgeWriteHelperOptions
): Promise<BridgeCallOutcome<boolean>> {
    if (!blockId) {
        return { state: "rejected", message: "empty-block-id", code: "empty-block-id" };
    }
    return await callBridgeOutcome<TaskHorizonBridgeApi, boolean>(
        "taskHorizon",
        "tasks.status.write",
        async (bridge) => {
            if (typeof bridge.setTaskStatus !== "function") return false;
            const statusOptions = typeof bridge.getStatusOptions === "function" ? bridge.getStatusOptions() : [];
            let targetStatus = done ? "done" : "todo";
            if (Array.isArray(statusOptions) && statusOptions.length) {
                const matched = done
                    ? statusOptions.find((opt) => opt.id === "done" || opt.marker.toUpperCase() === "X")
                    : statusOptions.find((opt) => opt.id === "todo" || opt.marker === " ");
                if (matched?.id) targetStatus = matched.id;
            }
            return (await bridge.setTaskStatus(blockId, targetStatus)) === true;
        },
        {
            callerPluginId: options?.callerPluginId,
            callerProof: options?.callerProof,
            writeAuthToken: options?.writeAuthToken,
            operationId: options?.operationId,
            timeoutMs: 2500,
            accessMode: "write",
            allowConcurrent: options?.allowConcurrent === true,
        },
    );
}

/**
 * T-2022 / B8：通过 Task Horizon 公共接口安全切换任务完成状态（boolean 兼容包装）。
 */
export async function setTaskHorizonTaskDoneSafely(
    blockId: string,
    done: boolean,
    options?: BridgeWriteHelperOptions
): Promise<boolean> {
    const outcome = await setTaskHorizonTaskDoneOutcome(blockId, done, options);
    return outcome.state === "applied" && outcome.data === true;
}

/**
 * T-2022：一键唤起 Task Horizon 指定视图（calendar / kanban / timeline / list 等）
 */
export async function openTaskHorizonViewSafely(
    viewType: "list" | "checklist" | "timeline" | "kanban" | "calendar" | "whiteboard" = "calendar",
): Promise<boolean> {
    return await callBridge<TaskHorizonBridgeApi, boolean>(
        "taskHorizon",
        "views.open",
        async (bridge) => {
            if (typeof bridge.openView !== "function") return false;
            await bridge.openView(viewType);
            return true;
        },
        () => false,
        3000,
    );
}

/**
 * 安全查询小驴打卡事项簿列表（支持按分类筛选，如 birthday/anniversary/expense/subscription 等）
 */
export async function queryCheckinOccasionsSafely(options?: { category?: string; includeDisabled?: boolean }): Promise<CheckinOccasionItem[]> {
    return await callBridge<CheckinBridgeApi, CheckinOccasionItem[]>(
        "checkin",
        "occasions.read",
        (bridge) => {
            if (typeof bridge.queryOccasions !== "function") return [];
            return bridge.queryOccasions(options) || [];
        },
        () => []
    );
}

/**
 * B8：安全完成小驴打卡指定事项（结构化 outcome；写调用默认串行，unknown 不静默吞掉）。
 */
export async function completeCheckinOccasionOutcome(
    id: string,
    occurrenceDate: string,
    completed = true,
    options?: BridgeWriteHelperOptions
): Promise<BridgeCallOutcome<boolean>> {
    return await callBridgeOutcome<CheckinBridgeApi, boolean>(
        "checkin",
        "occasions.complete",
        async (bridge) => {
            if (typeof bridge.completeOccasion !== "function") return false;
            return await bridge.completeOccasion(id, occurrenceDate, completed);
        },
        {
            callerPluginId: options?.callerPluginId,
            callerProof: options?.callerProof,
            writeAuthToken: options?.writeAuthToken,
            operationId: options?.operationId,
            timeoutMs: 2500,
            accessMode: "write",
            allowConcurrent: options?.allowConcurrent === true,
        }
    );
}

/**
 * B8：安全完成小驴打卡指定事项（boolean 兼容包装；需要区分 unknown 时改用 completeCheckinOccasionOutcome）。
 */
export async function completeCheckinOccasionSafely(
    id: string,
    occurrenceDate: string,
    completed = true,
    options?: BridgeWriteHelperOptions
): Promise<boolean> {
    const outcome = await completeCheckinOccasionOutcome(id, occurrenceDate, completed, options);
    return outcome.state === "applied" && outcome.data === true;
}

/* ========================================================================= */
/* 7. 专项生态联邦安全互通工具 (Specialized Interop Helpers)                  */
/* ========================================================================= */

/**
 * 安全推送渐进摘录至小驴闪卡（siyuan-lv-cards）
 * 自动建立双向反链血缘并纳入轻量级渐进学习轮转箱，绝不破坏 FSRS 主队列
 */
export async function sendExtractToCardsSafely(envelope: {
    requestId?: string;
    content: string;
    sourceBlockId: string;
    sourceDocId?: string;
    sourceTitle?: string;
    tags?: string[];
    callerPluginId?: string;
    callerProof?: BridgeCallerProof;
    writeAuthToken?: LvBridgeWriteAuthorization;
    allowConcurrent?: boolean;
}): Promise<{ ok: boolean; message?: string; state?: BridgeCallOutcome<unknown>["state"]; createdBlockID?: string; createdDocID?: string }> {
    const { callerPluginId, callerProof, writeAuthToken, allowConcurrent, ...payload } = envelope;
    const outcome = await callBridgeOutcome<CardsBridgeApi, ActionResult<{ kind?: string; createdBlockID?: string; blockID?: string; enrolled?: boolean; ok?: boolean }>>(
        "cards",
        "receiveExtract",
        async (bridge) => {
            if (typeof bridge.receiveExtract !== "function") return { ok: false, message: "not-supported" };
            return await bridge.receiveExtract(payload);
        },
        { operationId: envelope.requestId, callerPluginId, callerProof, writeAuthToken, allowConcurrent: allowConcurrent === true },
    );
    if (outcome.state !== "applied") return { ok: false, state: outcome.state, message: outcome.message || "cards-not-available" };
    const res = outcome.data;
    const data = res?.data;
    const details = res?.details && typeof res.details === "object" ? res.details as { createdBlockID?: string; docID?: string } : undefined;
    const createdBlockID = data?.createdBlockID || data?.blockID || details?.createdBlockID;
    const confirmed = res?.ok === true && Boolean(createdBlockID) && data?.ok !== false && (data?.kind === "extract" || data?.enrolled === true);
    return { ok: confirmed, state: confirmed ? "applied" : (createdBlockID || details?.docID || res?.code === "write-unknown" ? "unknown" : "rejected"), createdBlockID, createdDocID: details?.docID, message: res?.message };
}

/**
 * 安全读取小驴闪卡今日待复习量与已复习量（只读）
 */
export async function getCardsDueSummarySafely(): Promise<{ ok: boolean; unreviewedCount: number; todayReviewedCount?: number }> {
    return await callBridge<CardsBridgeApi, { ok: boolean; unreviewedCount: number; todayReviewedCount?: number }>(
        "cards",
        "due",
        async (bridge) => {
            if (typeof bridge.getDueSummary !== "function") return { ok: false, unreviewedCount: 0 };
            const res = await bridge.getDueSummary();
            if (res?.ok && res.data) {
                return {
                    ok: true,
                    unreviewedCount: Number.isFinite(res.data.unreviewedCount) && res.data.unreviewedCount >= 0
                        ? res.data.unreviewedCount
                        : Math.max(0, Number(res.data.unreviewedNewCardCount) || 0) + Math.max(0, Number(res.data.unreviewedOldCardCount) || 0),
                    todayReviewedCount: res.data.todayReviewedCount ?? 0,
                };
            }
            return { ok: false, unreviewedCount: 0 };
        },
        () => ({ ok: false, unreviewedCount: 0 })
    );
}

/**
 * 安全唤起小驴闪卡复习界面
 */
export async function openCardsReviewSafely(): Promise<boolean> {
    return await callBridge<CardsBridgeApi, boolean>(
        "cards",
        "openReview",
        async (bridge) => {
            if (typeof bridge.openReview === "function") {
                const res = await bridge.openReview();
                return Boolean(res?.ok);
            }
            if (typeof bridge.openHub === "function") {
                const res = await bridge.openHub();
                return Boolean(res?.ok);
            }
            return false;
        },
        () => false
    );
}

/**
 * 安全检索联系人（小驴人脉 siyuan-contacts）
 */
export async function searchPersonSafely(keyword: string): Promise<ContactsPerson | null> {
    const kw = (keyword || "").trim();
    if (!kw) return null;
    return await callBridge<ContactsBridgeApi, ContactsPerson | null>(
        "contacts",
        "searchPeople",
        async (bridge) => {
            const list = await bridge.searchPeople(kw);
            if (!Array.isArray(list) || list.length === 0) return null;
            const exact = list.find((p) => p.name === kw);
            return exact || list[0] || null;
        },
        () => null
    );
}

/**
 * B8：一键安全沉淀联系人至小驴人脉（创建或查找；结构化 outcome，写调用默认串行）。
 */
export async function ensurePersonOutcome(
    name: string,
    options?: BridgeWriteHelperOptions & { docId?: string }
): Promise<BridgeCallOutcome<{ ok: boolean; person?: ContactsPerson; created?: boolean }>> {
    const cleanName = (name || "").trim();
    if (!cleanName) {
        return { state: "rejected", message: "empty-name", code: "empty-name" };
    }
    const bridgeOpts = options?.docId !== undefined ? { docId: options.docId } : undefined;
    return await callBridgeOutcome<ContactsBridgeApi, { ok: boolean; person?: ContactsPerson; created?: boolean }>(
        "contacts",
        "ensurePerson",
        async (bridge) => {
            const person = await bridge.ensurePerson(cleanName, bridgeOpts);
            return { ok: Boolean(person?.docId), person, created: Boolean(person?.created) };
        },
        {
            callerPluginId: options?.callerPluginId,
            callerProof: options?.callerProof,
            writeAuthToken: options?.writeAuthToken,
            operationId: options?.operationId,
            timeoutMs: 2500,
            accessMode: "write",
            allowConcurrent: options?.allowConcurrent === true,
        }
    );
}

/**
 * 一键安全沉淀联系人至小驴人脉（创建或查找；boolean/对象兼容包装）。
 */
export async function ensurePersonSafely(
    name: string,
    options?: BridgeWriteHelperOptions & { docId?: string }
): Promise<{ ok: boolean; person?: ContactsPerson; created?: boolean }> {
    const outcome = await ensurePersonOutcome(name, options);
    return outcome.state === "applied" && outcome.data ? outcome.data : { ok: false };
}

/**
 * B8：安全向小驴人脉联系人主档案追加事实项（结构化 outcome，写调用默认串行）。
 */
export async function appendPersonFactOutcome(
    personDocId: string,
    fact: { text: string; category?: string; sourceRef?: string },
    options?: BridgeWriteHelperOptions
): Promise<BridgeCallOutcome<boolean>> {
    if (!personDocId || !fact.text) {
        return { state: "rejected", message: "invalid-fact-arguments", code: "invalid-fact-arguments" };
    }
    return await callBridgeOutcome<ContactsBridgeApi, boolean>(
        "contacts",
        "appendFact",
        async (bridge) => {
            if (typeof bridge.appendFact !== "function") return false;
            await bridge.appendFact(personDocId, fact);
            return true;
        },
        {
            callerPluginId: options?.callerPluginId,
            callerProof: options?.callerProof,
            writeAuthToken: options?.writeAuthToken,
            operationId: options?.operationId,
            timeoutMs: 2500,
            accessMode: "write",
            allowConcurrent: options?.allowConcurrent === true,
        }
    );
}

/**
 * 安全向小驴人脉联系人主档案追加事实项（boolean 兼容包装）。
 */
export async function appendPersonFactSafely(
    personDocId: string,
    fact: { text: string; category?: string; sourceRef?: string },
    options?: BridgeWriteHelperOptions
): Promise<boolean> {
    const outcome = await appendPersonFactOutcome(personDocId, fact, options);
    return outcome.state === "applied" && outcome.data === true;
}

/**
 * B8：一键安全存入金句/常用片段至小驴常用（结构化 outcome，写调用默认串行）。
 */
export async function captureQuoteToCommonOutcome(input: {
    quote: string;
    author?: string;
    sourceDocId?: string;
    sourceBlockId?: string;
    sourceTitle?: string;
    tags?: string[];
    category?: string;
    alias?: string;
    shortcode?: string;
    callerPluginId?: string;
    callerProof?: BridgeCallerProof;
    writeAuthToken?: LvBridgeWriteAuthorization;
    operationId?: string;
    allowConcurrent?: boolean;
}): Promise<BridgeCallOutcome<{ ok: boolean; itemId?: string }>> {
    if (!input || typeof input.quote !== "string" || !input.quote.trim()) {
        return { state: "rejected", message: "empty-quote", code: "empty-quote" };
    }
    const {
        callerPluginId,
        callerProof,
        writeAuthToken,
        operationId,
        allowConcurrent,
        ...payload
    } = input;
    return await callBridgeOutcome<CommonBridgeApi, { ok: boolean; itemId?: string }>(
        "common",
        "captureQuote",
        async (bridge) => {
            if (typeof bridge.captureQuote !== "function") return { ok: false };
            const res = await bridge.captureQuote({
                ...payload,
                category: payload.category ?? "拾遗金句",
            });
            return { ok: Boolean(res?.ok), itemId: res?.data?.id };
        },
        {
            callerPluginId,
            callerProof,
            writeAuthToken,
            operationId,
            timeoutMs: 2500,
            accessMode: "write",
            allowConcurrent: allowConcurrent === true,
        }
    );
}

/**
 * 一键安全存入金句/常用片段至小驴常用（对象兼容包装；需要区分 unknown 时改用 captureQuoteToCommonOutcome）。
 */
export async function captureQuoteToCommonSafely(input: {
    quote: string;
    author?: string;
    sourceDocId?: string;
    sourceBlockId?: string;
    sourceTitle?: string;
    tags?: string[];
    category?: string;
    alias?: string;
    shortcode?: string;
    callerPluginId?: string;
    callerProof?: BridgeCallerProof;
    writeAuthToken?: LvBridgeWriteAuthorization;
    operationId?: string;
    allowConcurrent?: boolean;
}): Promise<{ ok: boolean; itemId?: string }> {
    if (!input || typeof input.quote !== "string" || !input.quote.trim()) return { ok: false };
    const outcome = await captureQuoteToCommonOutcome(input);
    return outcome.state === "applied" && outcome.data ? outcome.data : { ok: false };
}

/**
 * 安全读取打卡项目的连续打卡天数（小驴打卡 siyuan-checkin）
 * 优先匹配 v5 数组返回 [{ itemId, current, longest }]，并兼容旧版 Record<itemId, { current, longest }>
 */
export async function getCheckinStreaksSafely(itemId?: string): Promise<{ current: number; longest: number } | null> {
    return await callBridge<CheckinBridgeApi, { current: number; longest: number } | null>(
        "checkin",
        ["streaks.read", "metrics.read", "items.read"],
        async (bridge) => {
            if (typeof bridge.getStreaks !== "function") return null;
            const raw = bridge.getStreaks(itemId ? [itemId] : undefined) as unknown;
            if (Array.isArray(raw)) {
                if (raw.length === 0) return null;
                const target = itemId ? raw.find((s) => s && typeof s === "object" && (s as { itemId?: string }).itemId === itemId) : raw[0];
                if (!target || typeof target !== "object") return null;
                const rec = target as { current?: number; longest?: number };
                return { current: Number(rec.current) || 0, longest: Number(rec.longest) || 0 };
            }
            if (raw && typeof raw === "object") {
                const map = raw as Record<string, { current?: number; longest?: number }>;
                const entry = itemId ? map[itemId] : Object.values(map)[0];
                if (!entry || typeof entry !== "object") return null;
                return { current: Number(entry.current) || 0, longest: Number(entry.longest) || 0 };
            }
            return null;
        },
        () => null
    );
}

/**
 * 安全打开小驴管家总览面板（siyuan-home）
 */
export async function openHomeButlerSafely(): Promise<boolean> {
    return await callBridge<HomeBridgeApi, boolean>(
        "home",
        "openButler",
        (bridge) => {
            if (typeof bridge.openButler === "function") {
                bridge.openButler();
                return true;
            }
            const legacy = bridge as unknown as { openHub?: () => void; openOverview?: () => void };
            if (typeof legacy.openHub === "function") {
                legacy.openHub();
                return true;
            }
            if (typeof legacy.openOverview === "function") {
                legacy.openOverview();
                return true;
            }
            return false;
        },
        () => false,
    );
}

/**
 * 安全打开小驴管家提醒中枢（siyuan-home）
 */
export async function openHomeRemindersSafely(): Promise<boolean> {
    return await callBridge<HomeBridgeApi, boolean>(
        "home",
        "openReminders",
        (bridge) => {
            if (typeof bridge.openReminders === "function") {
                bridge.openReminders();
                return true;
            }
            if (typeof bridge.openButler === "function") {
                bridge.openButler();
                return true;
            }
            return false;
        },
        () => false,
    );
}

/**
 * 安全读取小驴考试模考成绩（只读、协议 1、2.5s 超时）。
 * 返回 callBridgeOutcome 状态，调用方按 unavailable/unsupported/not_ready/rejected/unknown 中文降级。
 */
export async function readExamMockScores(
    options: ExamMockScoresOptions = {},
): Promise<BridgeCallOutcome<ExamMockScoresResult>> {
    const outcome = await callBridgeOutcome<ExamBridgeApi, ExamMockScoresResult>(
        "exam",
        "getMockScores",
        async (bridge) => {
            if (typeof bridge.getMockScores !== "function") {
                throw new Error("getMockScores is not callable");
            }
            return await bridge.getMockScores(options);
        },
        { accessMode: "read", timeoutMs: 2500, expectedProtocol: 1, allowConcurrent: true },
    );
    if (outcome.state !== "applied") return outcome;
    const data = outcome.data;
    if (!data || data.protocol !== 1 || !Array.isArray(data.items)) {
        return { state: "unknown", operationId: outcome.operationId, message: "malformed-mock-scores" };
    }
    return outcome;
}

/**
 * 安全读取小驴考试统计快照（兼容 PublicStats 新契约与旧版字段）
 */
export async function getExamStatsSafely(todayDateKey?: string): Promise<ExamStats | null> {
    const outcome = await callBridgeOutcome<ExamBridgeApi, (ExamStats & LegacyExamStats) | LegacyExamStats | null>(
        "exam",
        ["statsRead", "stats"],
        async (bridge) => {
            if (typeof bridge.statsRead === "function") {
                return await bridge.statsRead();
            }
            if (typeof bridge.stats === "function") {
                return bridge.stats() as (ExamStats & LegacyExamStats) | LegacyExamStats | null;
            }
            return null;
        },
        { allowConcurrent: true },
    );
    if (outcome.state !== "applied" || !outcome.data || typeof outcome.data !== "object" || Array.isArray(outcome.data)) {
        return null;
    }
    const raw = outcome.data as Partial<ExamStats> & LegacyExamStats;
    const now = new Date();
    const localToday = todayDateKey || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const daily: ExamStatsDailyEntry[] = Array.isArray(raw.daily)
        ? raw.daily.filter((d): d is ExamStatsDailyEntry => Boolean(d && typeof d === "object" && typeof d.date === "string"))
        : [];
    const todayEntry = daily.find((d) => d.date === localToday);
    const todayAnswered = typeof raw.todayAnswered === "number"
        ? raw.todayAnswered
        : typeof raw.todayCount === "number"
            ? raw.todayCount
            : (todayEntry && typeof todayEntry.attempts === "number" ? todayEntry.attempts : 0);
    const attempts = typeof raw.attempts === "number"
        ? raw.attempts
        : typeof raw.totalQuestions === "number"
            ? raw.totalQuestions
            : todayAnswered;
    const accuracy = typeof raw.accuracy === "number"
        ? raw.accuracy
        : typeof raw.accuracyPercent === "number"
            ? raw.accuracyPercent
            : 0;
    const eliminated = typeof raw.eliminated === "number" ? raw.eliminated : 0;
    const activeWrong = typeof raw.activeWrong === "number"
        ? raw.activeWrong
        : typeof raw.wrongbookCount === "number"
            ? raw.wrongbookCount
            : 0;
    const streak = typeof raw.streak === "number"
        ? raw.streak
        : typeof raw.streakDays === "number"
            ? raw.streakDays
            : 0;
    return {
        ...(typeof raw.version === "number" ? { version: raw.version } : {}),
        ...(typeof raw.generatedAt === "number" ? { generatedAt: raw.generatedAt } : {}),
        attempts,
        accuracy,
        eliminated,
        activeWrong,
        streak,
        ...(Array.isArray(raw.hours) ? { hours: raw.hours } : {}),
        daily,
        streakDays: streak,
        accuracyPercent: accuracy,
        todayAnswered,
        todayCount: todayAnswered,
        totalQuestions: attempts,
        wrongbookCount: activeWrong,
    };
}

/**
 * 自动探测小驴打卡中与闪卡复习最匹配的打卡项 ID（零配置智能联动）
 */
export async function findMatchingCheckinItemId(configuredId?: string): Promise<string | null> {
    if (configuredId && configuredId.trim()) {
        return configuredId.trim();
    }
    if (typeof window === "undefined") return null;
    const checkin = getBridgeSafely<CheckinBridgeApi>("checkin");
    if (!checkin || typeof checkin.queryItems !== "function") return null;
    try {
        const items = checkin.queryItems({ includeArchived: false });
        if (!Array.isArray(items) || items.length === 0) return null;
        // 1. 优先匹配名称包含「闪卡」的项目
        const flashcardItem = items.find(it => !it.archived && (it.name.includes("闪卡") || it.name.toLowerCase().includes("flashcard")));
        if (flashcardItem) return flashcardItem.id;
        // 2. 次优匹配名称包含「复习」或「记忆」
        const reviewItem = items.find(it => !it.archived && (it.name.includes("复习") || it.name.includes("记忆")));
        if (reviewItem) return reviewItem.id;
    } catch {
        // 静默隔离
    }
    return null;
}

/**
 * 安全查询小驴考试概览与考期目标（若安装且挂载）
 */
export async function getExamOverviewSafely(): Promise<{ name: string; days: number; activeWrongCount?: number } | null> {
    if (typeof window === "undefined") return null;
    const exam = getBridgeSafely<ExamBridgeApi>("exam");
    if (!exam) return null;
    try {
        if (typeof exam.getOverview === "function") {
            const overview: any = exam.getOverview();
            if (overview && typeof overview === "object") {
                const stats: any = overview.stats;
                const activeWrong = stats?.activeWrong ?? stats?.activeWrongCount ?? overview.activeWrongCount;
                const examDateStr = overview.examDate || overview.targetDate || stats?.examDate;
                if (examDateStr && typeof examDateStr === "string") {
                    const target = new Date(examDateStr.includes("T") ? examDateStr : examDateStr.replace(/-/g, "/"));
                    if (!Number.isNaN(target.getTime())) {
                        const now = new Date();
                        const diffMs = target.getTime() - now.getTime();
                        const days = Math.max(0, Math.ceil(diffMs / 86400000));
                        return {
                            name: overview.examTitle || overview.title || "小驴考试目标",
                            days,
                            activeWrongCount: activeWrong,
                        };
                    }
                }
                if (typeof activeWrong === "number") {
                    return {
                        name: overview.examTitle || overview.title || "小驴考试",
                        days: 0,
                        activeWrongCount: activeWrong,
                    };
                }
            }
        }
    } catch {
        // 静默隔离
    }
    return null;
}

/**
 * 安全打开小驴考试模块（练习台、错题本、模考等）
 */
export function openExamModuleSafely(action: "practice" | "wrongbook" | "mock" = "practice"): boolean {
    if (typeof window === "undefined") return false;
    const exam = getBridgeSafely<ExamBridgeApi>("exam");
    if (!exam) return false;
    try {
        if (action === "wrongbook" && typeof exam.wrongbook === "function") {
            exam.wrongbook();
            return true;
        }
        if (action === "mock" && typeof exam.mock === "function") {
            exam.mock();
            return true;
        }
        if (typeof exam.practice === "function") {
            exam.practice();
            return true;
        }
    } catch {
        // 静默隔离
    }
    return false;
}

/**
 * 安全获取小驴常用语中的收藏或最近条目（供制卡素材快速填入）
 */
export async function getCommonSnippetsSafely(): Promise<CommonSnippet[]> {
    if (typeof window === "undefined") return [];
    const common = getBridgeSafely<CommonBridgeApi>("common");
    if (!common) return [];
    try {
        const readFav = typeof common.favorites === "function" ? common.favorites : common.getFavorites;
        if (typeof readFav === "function") {
            const favRes = await readFav.call(common);
            if (favRes && favRes.ok && Array.isArray(favRes.data) && favRes.data.length > 0) {
                return favRes.data;
            }
        }
        const readRec = typeof common.recent === "function" ? common.recent : common.getRecent;
        if (typeof readRec === "function") {
            const recRes = await readRec.call(common);
            if (recRes && recRes.ok && Array.isArray(recRes.data) && recRes.data.length > 0) {
                return recRes.data;
            }
        }
    } catch {
        // 静默隔离
    }
    return [];
}

/* ========================================================================= */
/* 8. Wave 1A / Wave 1B 冻结共享契约导出（向后兼容扩展）                       */
/* ========================================================================= */

export const CANONICAL_HUB_NOTEBOOK_NAME = "🐴 小驴生态";

export const HISTORICAL_HUB_NOTEBOOK_ALIASES = Object.freeze([
    "🐴 小驴生态",
    "🐴 小驴空间",
    "小驴生态",
    "小驴空间",
    "小驴笔记本",
] as const);

export const STANDARD_SUBDIR_MAP = Object.freeze({
    "siyuan-checkin": "/01-小驴打卡",
    "siyuan-home": "/02-小驴管家",
    "siyuan-contacts": "/03-小驴人脉",
    "siyuan-glean": "/04-小驴拾遗",
    "siyuan-lv-cards": "/05-小驴闪卡",
    "siyuan-exam": "/06-小驴考试",
    "xiaolv-common": "/07-小驴常用",
    "siyuan-speed-switch": "/08-小驴雷切",
} as const);

export type CanonicalEcosystemPluginId = keyof typeof STANDARD_SUBDIR_MAP;

export const HISTORICAL_SUBDIR_ALIASES: Readonly<Record<CanonicalEcosystemPluginId, readonly string[]>> = Object.freeze({
    "siyuan-checkin": ["/01-小驴打卡", "/02-小驴打卡", "/小驴打卡", "/打卡"],
    "siyuan-home": ["/02-小驴管家", "/01-小驴管家", "/小驴管家", "/管家"],
    "siyuan-contacts": ["/03-小驴人脉", "/小驴人脉", "/人脉", "/城市", "/出差行程"],
    "siyuan-glean": ["/04-小驴拾遗", "/小驴拾遗", "/拾遗", "/读库数据库", "/摘录导出"],
    "siyuan-lv-cards": ["/05-小驴闪卡", "/07-小驴闪卡", "/小驴闪卡", "/闪卡", "/Obsidian SR", "/Anki", "/小驴闪卡/分享导入"],
    "siyuan-exam": ["/06-小驴考试", "/小驴考试", "/考试", "/题库中心"],
    "xiaolv-common": ["/07-小驴常用", "/小驴常用", "/常用"],
    "siyuan-speed-switch": ["/08-小驴雷切", "/小驴雷切", "/雷切"],
});

function normalizeSubHPathSegment(p?: string): string {
    const clean = String(p || "").trim().replace(/\\+/g, "/").replace(/\/+/g, "/").replace(/^\/+|\/+$/g, "");
    return clean;
}

export function getStandardSubdir(pluginIdOrAlias: string): string {
    const id = normalizeBridgeActorId(pluginIdOrAlias) as CanonicalEcosystemPluginId;
    return STANDARD_SUBDIR_MAP[id] || "";
}

export function getHistoricalSubdirAliases(pluginIdOrAlias: string): readonly string[] {
    const id = normalizeBridgeActorId(pluginIdOrAlias) as CanonicalEcosystemPluginId;
    const canonical = STANDARD_SUBDIR_MAP[id];
    if (!canonical) return [];
    const aliases = HISTORICAL_SUBDIR_ALIASES[id] || [];
    return Array.from(new Set([canonical, ...aliases]));
}

export function qualifyStandardSubHPath(pluginIdOrAlias: string, subPath?: string): string {
    const base = getStandardSubdir(pluginIdOrAlias);
    const sub = normalizeSubHPathSegment(subPath);
    if (!base) return sub ? `/${sub}` : "";
    return sub ? `${base}/${sub}` : base;
}

export function resolveStandardSubdirCandidates(pluginIdOrAlias: string, subPath?: string): string[] {
    const prefixes = getHistoricalSubdirAliases(pluginIdOrAlias);
    const sub = normalizeSubHPathSegment(subPath);
    if (prefixes.length === 0) return sub ? [`/${sub}`] : [];
    const out: string[] = [];
    for (const prefix of prefixes) {
        const joined = sub ? `${prefix}/${sub}` : prefix;
        if (!out.includes(joined)) out.push(joined);
    }
    return out;
}

export function isCanonicalOrAliasSubdir(hpath: string, pluginIdOrAlias?: string): boolean {
    const norm = `/${normalizeSubHPathSegment(hpath)}`;
    if (norm === "/") return false;
    const targetIds: CanonicalEcosystemPluginId[] = pluginIdOrAlias
        ? ([normalizeBridgeActorId(pluginIdOrAlias)].filter((x): x is CanonicalEcosystemPluginId => Boolean(x && x in STANDARD_SUBDIR_MAP)))
        : (Object.keys(STANDARD_SUBDIR_MAP) as CanonicalEcosystemPluginId[]);
    for (const id of targetIds) {
        for (const prefix of getHistoricalSubdirAliases(id)) {
            if (norm === prefix || norm.startsWith(`${prefix}/`)) return true;
        }
    }
    return false;
}

export const CANONICAL_EIGHT_PLUGIN_IDS = Object.freeze([
    "siyuan-checkin",
    "siyuan-speed-switch",
    "siyuan-home",
    "siyuan-glean",
    "siyuan-exam",
    "siyuan-lv-cards",
    "siyuan-contacts",
    "xiaolv-common",
] as const);

export type BridgeTodayKind = "todo" | "habit" | "review" | "expiry";

export interface BridgeTodayItem {
    readonly id: string;
    readonly title: string;
    readonly sourceId:
        | "native"
        | "siyuan-home"
        | "siyuan-checkin"
        | "siyuan-lv-cards"
        | "siyuan-contacts"
        | "siyuan-glean"
        | "siyuan-exam";
    readonly priority?: 0 | 1 | 2;
    readonly status: "todo" | "done" | "expired";
    readonly updatedAt: number;
    readonly meta: {
        readonly kind: BridgeTodayKind;
        readonly due?: string;
        readonly count?: number;
        readonly sensitivity?: "normal" | "private";
    };
    open(): void;
}

export interface BridgeLvLaunchpadRuntimeApi {
    readonly protocol?: number;
    readonly version?: number;
    readonly abiMajor?: number;
    readonly semver?: string;
    readonly epoch?: number;
    readonly leaseToken?: string;
    invalidate?(id: string, patch?: Record<string, unknown>): void;
    updateItem?(id: string, patch?: Record<string, unknown>): void;
    open(mode?: "popover" | "sheet" | "radial" | "center", focusId?: string): void;
    retire?(expectedEpoch: number): Promise<void>;
}

export function getCompassRuntimeApiSafely(): BridgeLvLaunchpadRuntimeApi | undefined {
    if (typeof window === "undefined") return undefined;
    const w = window as unknown as Record<string, unknown>;
    const candidates = [w.__LV_COMPASS_RUNTIME_V2__, w.__LV_LAUNCHPAD__];
    for (const candidate of candidates) {
        if (!candidate || typeof candidate !== "object" || Array.isArray(candidate)) continue;
        const c = candidate as { protocol?: unknown; version?: unknown; abiMajor?: unknown };
        if (c.abiMajor !== undefined && (typeof c.abiMajor !== "number" || !Number.isFinite(c.abiMajor) || c.abiMajor < 2)) {
            continue;
        }
        const hasProtocol = typeof c.protocol === "number" && Number.isFinite(c.protocol) && c.protocol >= 200;
        const hasVersion = typeof c.version === "number" && Number.isFinite(c.version) && c.version >= 200;
        if (hasProtocol || hasVersion) {
            return candidate as BridgeLvLaunchpadRuntimeApi;
        }
    }
    return undefined;
}

// --- 重要日子 / 生日纯函数（阶段 0；无 IO、无存储）---
export const IMPORTANT_DAY_DEFAULT_LEAD_STAGES: readonly number[] = [30, 14, 7, 1];

function importantDayStageList(raw: unknown): number[] {
    const values = Array.isArray(raw) ? raw : [];
    return Array.from(new Set(values
        .map((value) => Number(value))
        .filter((value) => Number.isInteger(value) && value >= 0 && value <= 365)))
        .sort((left, right) => right - left)
        .slice(0, 8);
}

/** 0..365 整数、去重、降序、最多 8 档；空/非法回退默认。 */
export function normalizeImportantDayLeadStages(
    raw: unknown,
    fallback: readonly number[] = IMPORTANT_DAY_DEFAULT_LEAD_STAGES,
): number[] {
    const first = importantDayStageList(raw);
    if (first.length) return first;
    const second = importantDayStageList(fallback);
    return second.length ? second : [...IMPORTANT_DAY_DEFAULT_LEAD_STAGES];
}

function importantDayParseKey(value: string): {year: number; month: number; day: number} | null {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? "").trim());
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    const leap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
    const daysInMonth = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1] ?? 0;
    return day <= daysInMonth ? {year, month, day} : null;
}

/** 农历日期只校验月/日范围（月 1..12、日 1..30），不按公历月份天数拒绝农历 2 月 30 等合法日期。 */
function importantDayParseLunarKey(value: string): {year: number; month: number; day: number} | null {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value ?? "").trim());
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month < 1 || month > 12 || day < 1 || day > 30) return null;
    return {year, month, day};
}

function importantDayCivilDayNumber(year: number, month: number, day: number): number {
    let y = year;
    if (month <= 2) y -= 1;
    const era = Math.floor(y / 400);
    const yoe = y - era * 400;
    const doy = Math.floor((153 * (month + (month > 2 ? -3 : 9)) + 2) / 5) + day - 1;
    const doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
    return era * 146097 + doe - 719468;
}

function importantDayCivilFromDayNumber(value: number): {year: number; month: number; day: number} {
    const z = value + 719468;
    const era = Math.floor(z / 146097);
    const doe = z - era * 146097;
    const yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
    const yearBase = yoe + era * 400;
    const doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
    const mp = Math.floor((5 * doy + 2) / 153);
    const day = doy - Math.floor((153 * mp + 2) / 5) + 1;
    const month = mp + (mp < 10 ? 3 : -9);
    return {year: yearBase + (month <= 2 ? 1 : 0), month, day};
}

function importantDayKeyFromDate(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function importantDayDayNumber(value: string): number {
    const parsed = importantDayParseKey(value);
    return parsed ? importantDayCivilDayNumber(parsed.year, parsed.month, parsed.day) : Number.NaN;
}

function importantDayAddDays(value: string, delta: number): string {
    const parsed = importantDayParseKey(value);
    if (!parsed) return value;
    const next = importantDayCivilFromDayNumber(importantDayCivilDayNumber(parsed.year, parsed.month, parsed.day) + delta);
    return `${String(next.year).padStart(4, "0")}-${String(next.month).padStart(2, "0")}-${String(next.day).padStart(2, "0")}`;
}

function importantDayNormalizedTitle(value: string): string {
    return String(value ?? "").replace(/\s+/g, "").toLocaleLowerCase();
}

export function normalizeImportantDay(raw: unknown): ImportantDay | null {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const value = raw as Record<string, unknown>;
    const id = String(value.id ?? "").trim();
    const ownerRaw = value.owner;
    if (!ownerRaw || typeof ownerRaw !== "object" || Array.isArray(ownerRaw)) return null;
    const owner = ownerRaw as Record<string, unknown>;
    const plugin = owner.plugin;
    if (plugin !== "contacts" && plugin !== "home" && plugin !== "checkin") return null;
    const entityId = typeof owner.entityId === "string" ? owner.entityId.trim().slice(0, 128) : undefined;
    const title = String(value.title ?? "").trim();
    if (!id || !title || title.length > 80) return null;
    const date = String(value.date ?? "").trim();
    const calendarRaw = value.calendar;
    if (calendarRaw !== "solar" && calendarRaw !== "lunar") return null;
    const calendar: ImportantDayCalendar = calendarRaw;
    const anchor = calendar === "lunar" ? importantDayParseLunarKey(date) : importantDayParseKey(date);
    if (!anchor) return null;
    const recurrenceRaw = value.recurrence;
    if (recurrenceRaw !== "annual" && recurrenceRaw !== "once") return null;
    const recurrence: ImportantDayRecurrence = recurrenceRaw;
    if (recurrence === "once" && anchor.year <= 0) return null;
    const kind: ImportantDayKind = value.kind === "birthday" || value.kind === "anniversary" || value.kind === "memorial"
        ? value.kind
        : "custom";
    const externalRef = typeof value.externalRef === "string" ? value.externalRef.trim().slice(0, 200) : "";
    return {
        id,
        owner: {...(entityId ? {entityId} : {}), plugin},
        title,
        kind,
        date,
        calendar,
        ...(calendar === "lunar" && value.lunarLeap === true ? {lunarLeap: true} : {}),
        recurrence,
        leadStages: normalizeImportantDayLeadStages(value.leadStages),
        ...(value.muted === true ? {muted: true} : {}),
        ...(externalRef ? {externalRef} : {}),
        createdAt: String(value.createdAt ?? ""),
        updatedAt: String(value.updatedAt ?? ""),
    };
}

export function importantDayOccurrenceKey(eventId: string, occurrenceDate: string): string {
    return `${String(eventId ?? "").trim()}:${String(occurrenceDate ?? "").trim()}`;
}

export function importantDayPreparationExternalRef(
    eventId: string,
    occurrenceDate: string,
    templateKey: string,
): string {
    return `prep-task:${String(eventId ?? "").trim()}:${String(occurrenceDate ?? "").trim()}:${String(templateKey ?? "").trim()}`.slice(0, 200);
}

function makeImportantDayOccurrence(event: ImportantDay, occurrenceDate: string, todayDayNumber: number): ImportantDayOccurrence {
    const z = importantDayDayNumber(occurrenceDate);
    const anchor = importantDayParseKey(event.date);
    const occurrence = importantDayParseKey(occurrenceDate);
    const yearsCount = anchor && occurrence && anchor.year > 0 && event.calendar === "solar" && occurrence.year >= anchor.year
        ? occurrence.year - anchor.year
        : undefined;
    return {
        eventId: event.id,
        occurrenceDate,
        daysUntil: z - todayDayNumber,
        ...(yearsCount !== undefined ? {yearsCount} : {}),
        occurrenceKey: importantDayOccurrenceKey(event.id, occurrenceDate),
        source: event.owner.plugin,
        title: event.title,
        kind: event.kind,
        owner: event.owner,
    };
}

export function resolveImportantDayOccurrence(
    event: ImportantDay,
    options: {now?: Date; lunar?: ImportantDayLunarResolver} = {},
): ImportantDayOccurrence | null {
    const now = options.now ?? new Date();
    const todayKey = importantDayKeyFromDate(now);
    const todayDayNumber = importantDayDayNumber(todayKey);
    const anchor = event.calendar === "lunar" ? importantDayParseLunarKey(event.date) : importantDayParseKey(event.date);
    if (!anchor) return null;
    if (event.recurrence === "once") {
        if (anchor.year <= 0) return null;
        return makeImportantDayOccurrence(event, event.date, todayDayNumber);
    }
    const floorKey = anchor.year > 0 && event.date > todayKey ? event.date : todayKey;
    const floor = importantDayParseKey(floorKey);
    if (!floor) return null;
    if (event.calendar === "lunar") {
        if (!options.lunar) return null;
        const leapFlags = event.lunarLeap ? [true, false] : [false];
        for (let year = floor.year - 1; year <= floor.year + 2; year += 1) {
            for (const leap of leapFlags) {
                const solar = options.lunar.lunarToSolar(year, anchor.month, anchor.day, leap);
                if (!solar || Number.isNaN(solar.getTime())) continue;
                const key = importantDayKeyFromDate(solar);
                if (key >= floorKey && key >= event.date) {
                    return makeImportantDayOccurrence(event, key, todayDayNumber);
                }
            }
        }
        return null;
    }
    for (let year = floor.year; year <= floor.year + 2; year += 1) {
        let key = `${year}-${String(anchor.month).padStart(2, "0")}-${String(anchor.day).padStart(2, "0")}`;
        if (!importantDayParseKey(key)) {
            if (anchor.month === 2 && anchor.day === 29) key = `${year}-02-28`;
            else continue;
        }
        if (key >= floorKey && key >= event.date) {
            return makeImportantDayOccurrence(event, key, todayDayNumber);
        }
    }
    return null;
}

export function listImportantDayOccurrences(
    events: readonly ImportantDay[],
    options: {now?: Date; windowDays?: number; lunar?: ImportantDayLunarResolver} = {},
): ImportantDayOccurrence[] {
    const windowDays = typeof options.windowDays === "number" && Number.isFinite(options.windowDays) && options.windowDays >= 0
        ? Math.floor(options.windowDays)
        : 90;
    const out: ImportantDayOccurrence[] = [];
    for (const event of events) {
        const occurrence = resolveImportantDayOccurrence(event, {now: options.now, lunar: options.lunar});
        if (!occurrence) continue;
        if (event.recurrence === "once") {
            if (occurrence.daysUntil < -windowDays || occurrence.daysUntil > windowDays) continue;
        } else if (occurrence.daysUntil > windowDays || occurrence.daysUntil < 0) {
            continue;
        }
        out.push(occurrence);
    }
    return out.sort((left, right) => left.daysUntil - right.daysUntil || left.title.localeCompare(right.title, "zh-CN"));
}

export function buildImportantDayReminders(
    event: ImportantDay,
    options: {now?: Date; lunar?: ImportantDayLunarResolver} = {},
): ImportantDayReminder[] {
    const occurrence = resolveImportantDayOccurrence(event, options);
    if (!occurrence) return [];
    const now = options.now ?? new Date();
    const todayDayNumber = importantDayDayNumber(importantDayKeyFromDate(now));
    const stages = normalizeImportantDayLeadStages(event.leadStages);
    return stages.map((stage) => {
        const dueDate = importantDayAddDays(occurrence.occurrenceDate, -stage);
        const dueIn = importantDayDayNumber(dueDate) - todayDayNumber;
        const level: ImportantDayReminder["level"] = dueIn < 0 ? "overdue" : dueIn <= 7 ? "soon" : "lead";
        return {
            eventId: event.id,
            occurrenceKey: occurrence.occurrenceKey,
            stage,
            dueDate,
            level,
            muted: Boolean(event.muted),
            title: event.title,
            kind: event.kind,
            owner: event.owner,
        };
    });
}

export function aggregateUpcomingImportantDays(
    sources: readonly ImportantDaySource[],
    options: {
        now?: Date;
        windowDays?: number;
        priority?: Partial<Record<ImportantDayOwnerPlugin, number>>;
    } = {},
): ImportantDayOccurrence[] {
    const windowDays = typeof options.windowDays === "number" && Number.isFinite(options.windowDays) && options.windowDays >= 0
        ? Math.floor(options.windowDays)
        : 90;
    const priority: Record<ImportantDayOwnerPlugin, number> = {home: 3, contacts: 2, checkin: 1};
    for (const [plugin, value] of Object.entries(options.priority ?? {})) {
        if (value === undefined || !Number.isFinite(value)) continue;
        priority[plugin as ImportantDayOwnerPlugin] = Number(value);
    }
    const candidates: Array<{event: ImportantDay; occurrence: ImportantDayOccurrence}> = [];
    for (const source of sources) {
        for (const event of source.events) {
            const occurrence = resolveImportantDayOccurrence(event, {now: options.now, lunar: source.lunar});
            if (!occurrence) continue;
            if (event.recurrence === "once") {
                if (occurrence.daysUntil < -windowDays || occurrence.daysUntil > windowDays) continue;
            } else if (occurrence.daysUntil > windowDays || occurrence.daysUntil < 0) {
                continue;
            }
            candidates.push({event, occurrence});
        }
    }
    candidates.sort((left, right) => {
        const byPriority = (priority[right.event.owner.plugin] ?? 0) - (priority[left.event.owner.plugin] ?? 0);
        return byPriority || left.occurrence.daysUntil - right.occurrence.daysUntil;
    });
    const chosen: Array<{event: ImportantDay; occurrence: ImportantDayOccurrence}> = [];
    const byEventId = new Map<string, number>();
    const byRef = new Map<string, number>();
    const byEntity = new Map<string, number>();
    const byTitle = new Map<string, number[]>();
    for (const candidate of candidates) {
        const eventId = String(candidate.event.id || "").trim();
        const externalRef = String(candidate.event.externalRef || "").trim();
        const identityMissing = !eventId && !externalRef;
        let existing = -1;
        if (eventId) existing = byEventId.get(eventId) ?? -1;
        if (existing < 0 && externalRef) existing = byRef.get(externalRef) ?? -1;
        if (existing < 0 && identityMissing) {
            const entityId = String(candidate.event.owner.entityId || "").trim();
            const entityKey = entityId ? `${entityId}|${candidate.event.kind}|${candidate.occurrence.occurrenceDate}` : "";
            if (entityKey) existing = byEntity.get(entityKey) ?? -1;
            if (existing < 0) {
                const titleKey = `${importantDayNormalizedTitle(candidate.event.title)}|${candidate.event.kind}|${candidate.occurrence.occurrenceDate}`;
                for (const index of byTitle.get(titleKey) ?? []) {
                    const chosenCandidate = chosen[index];
                    if (!chosenCandidate) continue;
                    const chosenEntity = String(chosenCandidate.event.owner.entityId || "").trim();
                    if (!entityId || !chosenEntity || entityId === chosenEntity) {
                        existing = index;
                        break;
                    }
                }
            }
        }
        if (existing >= 0) continue;
        const index = chosen.length;
        chosen.push(candidate);
        if (eventId) byEventId.set(eventId, index);
        if (externalRef) byRef.set(externalRef, index);
        if (identityMissing) {
            const entityId = String(candidate.event.owner.entityId || "").trim();
            const entityKey = entityId ? `${entityId}|${candidate.event.kind}|${candidate.occurrence.occurrenceDate}` : "";
            if (entityKey) byEntity.set(entityKey, index);
            const titleKey = `${importantDayNormalizedTitle(candidate.event.title)}|${candidate.event.kind}|${candidate.occurrence.occurrenceDate}`;
            const list = byTitle.get(titleKey) ?? [];
            list.push(index);
            byTitle.set(titleKey, list);
        }
    }
    return chosen
        .map((candidate) => candidate.occurrence)
        .sort((left, right) => left.daysUntil - right.daysUntil || left.title.localeCompare(right.title, "zh-CN"));
}

export function importantDayFromContactsUpcoming(
    item: ContactsUpcomingAnniversary,
    personDocId: string,
): ImportantDay | null {
    const next = importantDayParseKey(item.nextDateKey);
    if (!next || !personDocId) return null;
    const title = item.personName ? `${item.personName} · ${item.title}` : item.title;
    const id = `contacts:${personDocId}:${item.id || item.title}`;
    return normalizeImportantDay({
        id,
        owner: {plugin: "contacts", entityId: personDocId},
        title,
        kind: item.category === "birthday" ? "birthday" : "anniversary",
        date: `0000-${String(next.month).padStart(2, "0")}-${String(next.day).padStart(2, "0")}`,
        calendar: item.isLunar ? "lunar" : "solar",
        ...(item.isLunar && item.lunarLeap ? {lunarLeap: true} : {}),
        recurrence: "annual",
        leadStages: normalizeImportantDayLeadStages(item.remindOffsets),
        ...(item.muted ? {muted: true} : {}),
        externalRef: `important-day:contacts:${id}`,
        createdAt: "",
        updatedAt: "",
    });
}

export function importantDayFromCheckinOccasion(item: CheckinOccasionItem): ImportantDay | null {
    const calendar: ImportantDayCalendar = item.calendar === "lunar" ? "lunar" : "solar";
    const anchor = calendar === "lunar" ? importantDayParseLunarKey(item.date) : importantDayParseKey(item.date);
    if (!anchor) return null;
    const category = String(item.category ?? "").trim().toLowerCase();
    const kind: ImportantDayKind = category === "birthday" ? "birthday" : category === "anniversary" ? "anniversary" : "custom";
    const annual = category === "birthday" || category === "anniversary" || category === "festival" || category === "renewal" || category === "health";
    const id = `checkin:${item.id}`;
    return normalizeImportantDay({
        id,
        owner: {plugin: "checkin", entityId: item.id},
        title: item.name,
        kind,
        date: item.date,
        calendar: item.calendar === "lunar" ? "lunar" : "solar",
        ...(item.calendar === "lunar" && item.lunarLeap ? {lunarLeap: true} : {}),
        recurrence: annual ? "annual" : "once",
        leadStages: normalizeImportantDayLeadStages(item.remindOffsets),
        ...(item.enabled ? {} : {muted: true}),
        externalRef: item.externalRef || `important-day:checkin:${item.id}`,
        createdAt: "",
        updatedAt: "",
    });
}



