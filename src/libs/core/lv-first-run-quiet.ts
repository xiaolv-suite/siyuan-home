// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-first-run-quiet.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · 多仓首装静音协调原语（T-P2-02 A 阶段，根仓独立文件）
 *
 * 场景：用户一次安装多个小驴插件时，各仓首启向导/欢迎通知若同时弹出会互相打架。
 * 本原语用一份共享状态协调「首装波次」：
 * - 波次内第一个新仓获得唯一首装向导名额（primary）；
 * - 同一 24h 静音窗口内其它首次出现的仓标记为 peer-muted（首装类噪音静音，不静音报错/关键确认）；
 * - 已出现过的仓重复启动返回 already-seen，不重复弹首装向导；
 * - 静音窗口过期后新仓可开启下一波次（自然滚动，不永久封锁新插件）。
 *
 * 只读写自身 localStorage 键 `lv_first_run_quiet_v1`，不触碰其它数据。
 * 本文件为 T-P2-02 A 阶段原语，仅落根仓；B 阶段再投影 8 仓逐仓接入。
 */

export const LV_FIRST_RUN_QUIET_STORAGE_KEY = "lv_first_run_quiet_v1";
export const LV_FIRST_RUN_QUIET_EVENT = "lv-first-run-quiet-change";
export const LV_FIRST_RUN_QUIET_DEFAULT_WINDOW_MS = 24 * 60 * 60 * 1000;
export const LV_FIRST_RUN_QUIET_MAX_SOURCES = 64;

export interface LvFirstRunQuietSourceState {
    firstSeenAt: number;
    noticeShownAt?: number;
}

export interface LvFirstRunQuietState {
    version: 1;
    waveStartedAt: number | null;
    quietUntil: number | null;
    primarySource: string | null;
    sources: Record<string, LvFirstRunQuietSourceState>;
}

export type LvFirstRunQuietReason = "primary" | "peer-muted" | "already-seen" | "invalid-source";

export interface LvFirstRunQuietDecision {
    source: string;
    firstRun: boolean;
    allowFirstRunNotice: boolean;
    muted: boolean;
    reason: LvFirstRunQuietReason;
    quietUntil?: number;
}

export interface LvFirstRunQuietOptions {
    now?: number | Date;
    windowMs?: number;
}

function toNowMs(value?: number | Date): number {
    if (value instanceof Date) {
        const t = value.getTime();
        return Number.isFinite(t) ? t : Date.now();
    }
    const n = Number(value);
    return Number.isFinite(n) ? n : Date.now();
}

function sanitizeSource(source: unknown): string {
    return String(source ?? "").trim().slice(0, 80);
}

export function createEmptyLvFirstRunQuietState(): LvFirstRunQuietState {
    return { version: 1, waveStartedAt: null, quietUntil: null, primarySource: null, sources: {} };
}

export function normalizeLvFirstRunQuietState(raw: unknown): LvFirstRunQuietState {
    const state = createEmptyLvFirstRunQuietState();
    if (!raw || typeof raw !== "object") return state;
    const obj = raw as Record<string, any>;
    const wave = Number(obj.waveStartedAt);
    const quiet = Number(obj.quietUntil);
    state.waveStartedAt = Number.isFinite(wave) && wave > 0 ? wave : null;
    state.quietUntil = Number.isFinite(quiet) && quiet > 0 ? quiet : null;
    const primary = sanitizeSource(obj.primarySource);
    state.primarySource = primary || null;
    if (obj.sources && typeof obj.sources === "object" && !Array.isArray(obj.sources)) {
        const entries: Array<[string, LvFirstRunQuietSourceState]> = [];
        for (const [rawKey, rawValue] of Object.entries(obj.sources)) {
            const key = sanitizeSource(rawKey);
            if (!key || !rawValue || typeof rawValue !== "object") continue;
            const value = rawValue as Record<string, any>;
            const firstSeenAt = Number(value.firstSeenAt);
            if (!Number.isFinite(firstSeenAt) || firstSeenAt <= 0) continue;
            const item: LvFirstRunQuietSourceState = { firstSeenAt };
            const shown = Number(value.noticeShownAt);
            if (Number.isFinite(shown) && shown > 0) item.noticeShownAt = shown;
            entries.push([key, item]);
        }
        entries.sort((a, b) => b[1].firstSeenAt - a[1].firstSeenAt);
        for (const [key, item] of entries.slice(0, LV_FIRST_RUN_QUIET_MAX_SOURCES)) {
            state.sources[key] = item;
        }
    }
    if (state.primarySource && !state.sources[state.primarySource]) {
        state.primarySource = null;
    }
    return state;
}

function getSafeStorage(): any {
    try {
        if (typeof window !== "undefined" && window.localStorage) return window.localStorage;
        if (typeof localStorage !== "undefined") return localStorage;
    } catch {
        /* ignore */
    }
    return null;
}

let memoryFirstRunState: LvFirstRunQuietState | null = null;

export function loadLvFirstRunQuietState(): LvFirstRunQuietState {
    try {
        const storage = getSafeStorage();
        if (storage) {
            const raw = storage.getItem(LV_FIRST_RUN_QUIET_STORAGE_KEY);
            if (raw) {
                const parsed = normalizeLvFirstRunQuietState(JSON.parse(raw));
                memoryFirstRunState = parsed;
                return normalizeLvFirstRunQuietState(parsed);
            }
        }
    } catch {
        /* ignore */
    }
    return normalizeLvFirstRunQuietState(memoryFirstRunState);
}

function saveLvFirstRunQuietState(state: LvFirstRunQuietState): LvFirstRunQuietState {
    const normalized = normalizeLvFirstRunQuietState(state);
    memoryFirstRunState = normalized;
    try {
        const storage = getSafeStorage();
        if (storage) storage.setItem(LV_FIRST_RUN_QUIET_STORAGE_KEY, JSON.stringify(normalized));
        if (typeof window !== "undefined" && typeof window.dispatchEvent === "function" && typeof CustomEvent === "function") {
            window.dispatchEvent(new CustomEvent(LV_FIRST_RUN_QUIET_EVENT, { detail: normalized }));
        }
    } catch {
        /* ignore */
    }
    return normalizeLvFirstRunQuietState(normalized);
}

function normalizeWindowMs(value: unknown): number {
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : LV_FIRST_RUN_QUIET_DEFAULT_WINDOW_MS;
}

function pruneSources(state: LvFirstRunQuietState): void {
    const entries = Object.entries(state.sources);
    if (entries.length <= LV_FIRST_RUN_QUIET_MAX_SOURCES) return;
    entries.sort((a, b) => b[1].firstSeenAt - a[1].firstSeenAt);
    const kept: Record<string, LvFirstRunQuietSourceState> = {};
    for (const [key, value] of entries.slice(0, LV_FIRST_RUN_QUIET_MAX_SOURCES)) kept[key] = value;
    state.sources = kept;
}

/**
 * 为 source 申请首装静音决策（会写入首次出现记录）。
 * - 新仓且窗口已过期/未开始：成为本轮 primary，允许首装向导；
 * - 新仓且窗口内已有 primary：peer-muted，静音首装噪音；
 * - 已见过：already-seen，不再展示首装向导。
 */
export function claimLvFirstRunQuietSlot(source: unknown, options: LvFirstRunQuietOptions = {}): LvFirstRunQuietDecision {
    const id = sanitizeSource(source);
    if (!id) return { source: "", firstRun: false, allowFirstRunNotice: false, muted: true, reason: "invalid-source" };
    const now = toNowMs(options.now);
    const windowMs = normalizeWindowMs(options.windowMs);
    const state = loadLvFirstRunQuietState();
    const existing = state.sources[id];
    if (existing) {
        return {
            source: id,
            firstRun: false,
            allowFirstRunNotice: false,
            muted: false,
            reason: "already-seen",
            ...(state.quietUntil ? { quietUntil: state.quietUntil } : {}),
        };
    }
    const waveActive = state.quietUntil !== null && state.waveStartedAt !== null && now <= state.quietUntil && state.primarySource !== null;
    if (!waveActive) {
        state.waveStartedAt = now;
        state.quietUntil = now + windowMs;
        state.primarySource = id;
        state.sources[id] = { firstSeenAt: now };
        pruneSources(state);
        saveLvFirstRunQuietState(state);
        return { source: id, firstRun: true, allowFirstRunNotice: true, muted: false, reason: "primary", quietUntil: state.quietUntil };
    }
    state.sources[id] = { firstSeenAt: now };
    pruneSources(state);
    saveLvFirstRunQuietState(state);
    return {
        source: id,
        firstRun: true,
        allowFirstRunNotice: false,
        muted: true,
        reason: "peer-muted",
        quietUntil: state.quietUntil ?? undefined,
    };
}

/** 只读预判（不写状态，不消耗首装名额）。 */
export function peekLvFirstRunQuietSlot(source: unknown, options: LvFirstRunQuietOptions = {}): LvFirstRunQuietDecision {
    const id = sanitizeSource(source);
    if (!id) return { source: "", firstRun: false, allowFirstRunNotice: false, muted: true, reason: "invalid-source" };
    const now = toNowMs(options.now);
    const state = loadLvFirstRunQuietState();
    if (state.sources[id]) {
        return {
            source: id,
            firstRun: false,
            allowFirstRunNotice: false,
            muted: false,
            reason: "already-seen",
            ...(state.quietUntil ? { quietUntil: state.quietUntil } : {}),
        };
    }
    const waveActive = state.quietUntil !== null && state.waveStartedAt !== null && now <= state.quietUntil && state.primarySource !== null;
    if (!waveActive) {
        return { source: id, firstRun: true, allowFirstRunNotice: true, muted: false, reason: "primary" };
    }
    return {
        source: id,
        firstRun: true,
        allowFirstRunNotice: false,
        muted: true,
        reason: "peer-muted",
        quietUntil: state.quietUntil ?? undefined,
    };
}

export function markLvFirstRunNoticeShown(source: unknown, options: LvFirstRunQuietOptions = {}): boolean {
    const id = sanitizeSource(source);
    if (!id) return false;
    const state = loadLvFirstRunQuietState();
    const entry = state.sources[id];
    if (!entry) return false;
    entry.noticeShownAt = toNowMs(options.now);
    saveLvFirstRunQuietState(state);
    return true;
}

export function isLvFirstRunQuietActive(nowInput?: number | Date): boolean {
    const state = loadLvFirstRunQuietState();
    if (state.quietUntil === null) return false;
    return toNowMs(nowInput) <= state.quietUntil;
}

/** 测试/维护用：清空共享首装静音状态。 */
export function resetLvFirstRunQuietState(): void {
    memoryFirstRunState = null;
    try {
        const storage = getSafeStorage();
        if (storage) storage.removeItem(LV_FIRST_RUN_QUIET_STORAGE_KEY);
    } catch {
        /* ignore */
    }
}
