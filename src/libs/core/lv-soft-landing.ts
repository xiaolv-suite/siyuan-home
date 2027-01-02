// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-soft-landing.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · 休假/30 秒软着陆向导原语（T-P2-02 A 阶段，根仓独立文件）
 *
 * 场景：用户休假或连续多日未打开插件后回归，面对积压列表容易被淹没。
 * 本原语提供纯函数检测与 30 秒向导计划（不操作任何业务数据）：
 * - 触发：manual 强制 / 休假结束回归 / 连续未活跃 >= minGapDays（默认 3 天）；
 * - 计划：3 步共 30 秒，公开展示上限 maxVisible（默认 5），给出三档恢复模式；
 * - 模式：focus=只看最紧急少量；triage=混合快览上限内条目；quiet=全部延后并静音首屏提醒；
 * - 会话状态机：offer → guiding → done / dismissed，纯不可变推进，便于各仓渲染向导 UI；
 * - 不写业务数据、不发网络请求；具体的延后/归档动作由各仓按 choice 自己落地（可撤销）。
 *
 * 本文件为 T-P2-02 A 阶段原语，仅落根仓；B 阶段再投影 8 仓逐仓接入。
 */

import { isLvVacationActive, normalizeLvCalmPrefs, type LvVacationPrefs } from "./lv-calm-prefs";

export const LV_SOFT_LANDING_BUDGET_SECONDS = 30;
export const LV_SOFT_LANDING_DEFAULT_GAP_DAYS = 3;
export const LV_SOFT_LANDING_DEFAULT_MAX_VISIBLE = 5;
export const LV_SOFT_LANDING_STEP_COUNT = 3;

const DAY_MS = 24 * 60 * 60 * 1000;

export type LvSoftLandingReason = "manual" | "vacation-return" | "absence-gap" | "none";
export type LvSoftLandingChoiceId = "focus" | "triage" | "quiet";
export type LvSoftLandingStepId = "gap-summary" | "focus-pick" | "resume-mode";
export type LvSoftLandingPhase = "idle" | "offer" | "guiding" | "done" | "dismissed";

export interface LvSoftLandingCounts {
    overdue?: number;
    dueToday?: number;
    backlog?: number;
    total?: number;
}

export interface LvSoftLandingDetectInput {
    now?: number | Date;
    lastActiveAt?: number | Date | null;
    vacation?: Partial<LvVacationPrefs> | null;
    minGapDays?: number;
    manual?: boolean;
}

export interface LvSoftLandingDetection {
    needed: boolean;
    reason: LvSoftLandingReason;
    gapDays: number;
    now: number;
    lastActiveAt: number | null;
    vacationActive: boolean;
}

export interface LvSoftLandingStep {
    id: LvSoftLandingStepId;
    order: number;
    seconds: number;
    action: "acknowledge" | "choose-mode" | "confirm";
}

export interface LvSoftLandingChoiceOption {
    id: LvSoftLandingChoiceId;
    seconds: number;
    showNow: "urgent" | "mixed" | "none";
    cap: number;
    deferRemainder: boolean;
    muteNotifications: boolean;
}

export interface LvSoftLandingPlan {
    needed: boolean;
    reason: LvSoftLandingReason;
    gapDays: number;
    budgetSeconds: 30;
    maxVisible: number;
    totalItems: number;
    counts: { overdue: number; dueToday: number; backlog: number; total: number };
    visible: { urgent: number; quick: number; deferred: number };
    steps: readonly LvSoftLandingStep[];
    choices: readonly LvSoftLandingChoiceOption[];
}

export interface LvSoftLandingSession {
    plan: LvSoftLandingPlan;
    phase: LvSoftLandingPhase;
    stepIndex: number;
    choice: LvSoftLandingChoiceId | null;
    startedAt: number | null;
    completedAt: number | null;
}

export interface LvSoftLandingAction {
    type: "start" | "next" | "choose" | "dismiss";
    choice?: LvSoftLandingChoiceId;
    now?: number | Date;
}

function toMs(value?: number | Date): number {
    if (value instanceof Date) {
        const t = value.getTime();
        return Number.isFinite(t) ? t : Date.now();
    }
    const n = Number(value);
    return Number.isFinite(n) ? n : Date.now();
}

function toNullableMs(value?: number | Date | null): number | null {
    if (value === null || value === undefined) return null;
    if (value instanceof Date) {
        const t = value.getTime();
        return Number.isFinite(t) ? t : null;
    }
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
}

function nonNegativeInt(value: unknown): number {
    const n = Number(value);
    if (!Number.isFinite(n) || n <= 0) return 0;
    return Math.floor(n);
}

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    const i = Math.floor(n);
    return i < min || i > max ? fallback : i;
}

function localDateKey(ms: number): string {
    const date = new Date(ms);
    if (!Number.isFinite(date.getTime())) return "";
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function vacationEndMs(endDate: string): number | null {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(endDate)) return null;
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(endDate);
    if (!match) return null;
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), 23, 59, 59, 999);
    const t = date.getTime();
    return Number.isFinite(t) ? t : null;
}

/** 检测是否需要展示软着陆向导（纯函数，不修改任何状态）。 */
export function detectLvSoftLanding(input: LvSoftLandingDetectInput = {}): LvSoftLandingDetection {
    const now = toMs(input.now);
    const lastActiveAt = toNullableMs(input.lastActiveAt);
    const minGapDays = clampInt(input.minGapDays, 1, 365, LV_SOFT_LANDING_DEFAULT_GAP_DAYS);
    const vacationPrefs = normalizeLvCalmPrefs({ vacation: input.vacation ?? {} }).vacation;
    const vacationActive = isLvVacationActive(now, { vacation: vacationPrefs });
    const rawGapDays = lastActiveAt !== null ? Math.floor(Math.max(0, now - lastActiveAt) / DAY_MS) : 0;
    const base = { now, lastActiveAt, vacationActive, gapDays: rawGapDays };

    if (input.manual === true) {
        return { ...base, needed: true, reason: "manual" };
    }
    if (vacationActive) {
        return { ...base, needed: false, reason: "none" };
    }
    const endMs = vacationEndMs(vacationPrefs.endDate);
    if (endMs !== null && now > endMs && (lastActiveAt === null || lastActiveAt <= endMs)) {
        const gapDays = lastActiveAt !== null ? Math.max(1, Math.floor((now - lastActiveAt) / DAY_MS)) : Math.max(1, Math.ceil((now - endMs) / DAY_MS));
        return { ...base, gapDays, needed: true, reason: "vacation-return" };
    }
    if (lastActiveAt !== null && rawGapDays >= minGapDays) {
        return { ...base, needed: true, reason: "absence-gap" };
    }
    return { ...base, needed: false, reason: "none" };
}

const SOFT_LANDING_STEPS: readonly LvSoftLandingStep[] = Object.freeze([
    { id: "gap-summary", order: 0, seconds: 8, action: "acknowledge" },
    { id: "focus-pick", order: 1, seconds: 10, action: "choose-mode" },
    { id: "resume-mode", order: 2, seconds: 12, action: "confirm" },
]);

/** 根据检测结果与积压计数生成 30 秒软着陆计划（计数封顶、三档恢复模式）。 */
export function buildLvSoftLandingPlan(
    detection: LvSoftLandingDetection,
    countsInput: LvSoftLandingCounts = {},
    options: { maxVisible?: number } = {},
): LvSoftLandingPlan {
    const maxVisible = clampInt(options.maxVisible, 1, 20, LV_SOFT_LANDING_DEFAULT_MAX_VISIBLE);
    const overdue = nonNegativeInt(countsInput.overdue);
    const dueToday = nonNegativeInt(countsInput.dueToday);
    const backlog = nonNegativeInt(countsInput.backlog);
    const rawTotal = nonNegativeInt(countsInput.total);
    const sum = overdue + dueToday + backlog;
    const total = rawTotal > 0 ? Math.max(rawTotal, sum) : sum;

    const urgent = Math.min(overdue, maxVisible, total);
    const quick = Math.min(dueToday, Math.max(0, maxVisible - urgent), Math.max(0, total - urgent));
    const deferred = Math.max(0, total - urgent - quick);

    const focusCap = Math.min(maxVisible, urgent > 0 ? urgent : Math.min(quick, 3));
    const choices: LvSoftLandingChoiceOption[] = [
        { id: "focus", seconds: 10, showNow: "urgent", cap: focusCap, deferRemainder: true, muteNotifications: false },
        { id: "triage", seconds: 20, showNow: "mixed", cap: Math.min(maxVisible, total), deferRemainder: deferred > 0, muteNotifications: false },
        { id: "quiet", seconds: 5, showNow: "none", cap: 0, deferRemainder: true, muteNotifications: true },
    ];

    return {
        needed: detection.needed,
        reason: detection.reason,
        gapDays: detection.gapDays,
        budgetSeconds: LV_SOFT_LANDING_BUDGET_SECONDS,
        maxVisible,
        totalItems: total,
        counts: { overdue, dueToday, backlog, total },
        visible: { urgent, quick, deferred },
        steps: SOFT_LANDING_STEPS,
        choices,
    };
}

export function getLvSoftLandingChoiceOption(plan: LvSoftLandingPlan, choice: LvSoftLandingChoiceId): LvSoftLandingChoiceOption | null {
    return plan.choices.find((option) => option.id === choice) ?? null;
}

export function createLvSoftLandingSession(plan: LvSoftLandingPlan): LvSoftLandingSession {
    return {
        plan,
        phase: plan.needed ? "offer" : "idle",
        stepIndex: 0,
        choice: null,
        startedAt: null,
        completedAt: null,
    };
}

/** 纯函数推进软着陆会话：offer → guiding → done / dismissed。 */
export function advanceLvSoftLandingSession(session: LvSoftLandingSession, action: LvSoftLandingAction): LvSoftLandingSession {
    const next: LvSoftLandingSession = { ...session };
    const now = toMs(action.now);
    if (action.type === "start") {
        if (session.phase !== "offer") return next;
        next.phase = "guiding";
        next.stepIndex = 0;
        next.startedAt = now;
        return next;
    }
    if (action.type === "next") {
        if (session.phase !== "guiding") return next;
        next.stepIndex = Math.min(session.plan.steps.length - 1, session.stepIndex + 1);
        return next;
    }
    if (action.type === "choose") {
        if (session.phase !== "guiding") return next;
        const choice = action.choice && getLvSoftLandingChoiceOption(session.plan, action.choice) ? action.choice : null;
        if (!choice) return next;
        next.phase = "done";
        next.choice = choice;
        next.stepIndex = session.plan.steps.length - 1;
        next.completedAt = now;
        return next;
    }
    if (action.type === "dismiss") {
        if (session.phase !== "offer" && session.phase !== "guiding") return next;
        next.phase = "dismissed";
        next.completedAt = now;
        return next;
    }
    return next;
}

export function isLvSoftLandingActive(session: LvSoftLandingSession): boolean {
    return session.phase === "offer" || session.phase === "guiding";
}

/** 生成本地日期键（供软着陆与休假状态拼接测试/调用方辅助）。 */
export function lvSoftLandingDateKey(value?: number | Date): string {
    return localDateKey(toMs(value));
}
