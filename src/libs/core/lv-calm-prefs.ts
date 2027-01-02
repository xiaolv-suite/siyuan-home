// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-calm-prefs.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · 时间与安静总闸偏好原语（T-P2-02 A 阶段，根仓独立文件）
 *
 * 统一 8 仓共用偏好：周首日、深夜翻篇（跨零点归属前一日 + 4:00 翻篇切口）、
 * 免打扰时段（支持跨零点）、休假模式；全部为只读决议函数，不写正文/不改数据。
 *
 * 契约：
 * 1. 唯一存储键 `lv_calm_prefs_v1`（localStorage，安全降级），变更广播
 *    `lv-calm-prefs-updated` 且监听 `storage` 跨标签同步；
 * 2. 所有时间决议接受显式 `now` / `prefs`，纯函数可复现；缺省读取当前时间与持久化偏好；
 * 3. 深夜翻篇：`lateNight.enabled` 时，`startHour..endHour` 为深夜窗口，
 *    `carryOver=true` 时把 0..endHour 的本地日期归属前一日，返回 `effectiveDateKey`；
 * 4. 免打扰：`quietHours` / `vacation` 任一命中即 `doNotDisturbActive=true`；
 *    免打扰只表示「应静默/降噪」，不修改通知持久化历史；
 * 5. 本文件为 T-P2-02 A 阶段原语，仅落根仓；B 阶段再投影 8 仓逐仓接入。
 */

export type LvWeekStart = 0 | 1;

export interface LvLateNightPrefs {
    enabled: boolean;
    startHour: number;
    endHour: number;
    carryOver: boolean;
}

export interface LvQuietHoursPrefs {
    enabled: boolean;
    /** 本地时间 HH:MM（含跨零点，如 22:00 → 08:00）。 */
    start: string;
    end: string;
}

export interface LvVacationPrefs {
    enabled: boolean;
    /** YYYY-MM-DD，留空表示不限。 */
    startDate: string;
    endDate: string;
    note?: string;
}

export interface LvCalmPrefs {
    prefsVersion: 1;
    weekStartsOn: LvWeekStart;
    lateNight: LvLateNightPrefs;
    quietHours: LvQuietHoursPrefs;
    vacation: LvVacationPrefs;
}

export interface LvCalmState {
    prefs: LvCalmPrefs;
    calendarDateKey: string;
    effectiveDateKey: string;
    shifted: boolean;
    lateNightActive: boolean;
    quietHoursActive: boolean;
    vacationActive: boolean;
    doNotDisturbActive: boolean;
}

export const LV_CALM_PREFS_STORAGE_KEY = "lv_calm_prefs_v1";
export const LV_CALM_PREFS_EVENT = "lv-calm-prefs-updated";
export const LV_CALM_DEFAULT_LATE_NIGHT: LvLateNightPrefs = Object.freeze({
    enabled: true,
    startHour: 23,
    endHour: 4,
    carryOver: true,
});
export const LV_CALM_DEFAULT_QUIET_HOURS: LvQuietHoursPrefs = Object.freeze({
    enabled: false,
    start: "22:00",
    end: "08:00",
});
export const LV_CALM_DEFAULT_VACATION: LvVacationPrefs = Object.freeze({
    enabled: false,
    startDate: "",
    endDate: "",
    note: "",
});
export const DEFAULT_LV_CALM_PREFS: LvCalmPrefs = Object.freeze({
    prefsVersion: 1,
    weekStartsOn: 1,
    lateNight: LV_CALM_DEFAULT_LATE_NIGHT,
    quietHours: LV_CALM_DEFAULT_QUIET_HOURS,
    vacation: LV_CALM_DEFAULT_VACATION,
});

type DateInput = Date | number | string;

function toDate(value?: DateInput): Date {
    if (value === undefined) return new Date();
    try {
        const date = value instanceof Date ? new Date(value.getTime()) : new Date(value);
        return date;
    } catch {
        return new Date(NaN);
    }
}

function isValidDate(date: Date): boolean {
    return Number.isFinite(date.getTime());
}

function localDateKey(date: Date): string {
    if (!isValidDate(date)) return "";
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    const i = Math.floor(n);
    return i < min || i > max ? fallback : i;
}

/** 解析 HH:MM 为当天分钟数（0..1439）；非法输入返回 null。 */
export function parseLvClockMinutes(value: unknown): number | null {
    const text = String(value ?? "").trim();
    const match = /^(\d{2}):(\d{2})$/.exec(text);
    if (!match) return null;
    const hour = Number(match[1]);
    const minute = Number(match[2]);
    if (!Number.isInteger(hour) || !Number.isInteger(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
    return hour * 60 + minute;
}

function normalizeClock(value: unknown, fallback: string): string {
    const minutes = parseLvClockMinutes(value);
    if (minutes === null) return fallback;
    return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

function normalizeDateKey(value: unknown): string {
    const text = String(value ?? "").trim();
    if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return "";
    return text;
}

/** 把任意来源（旧版本 / 手改 / 未来字段）收敛为合法 LvCalmPrefs，未知字段丢弃。 */
export function normalizeLvCalmPrefs(raw: unknown): LvCalmPrefs {
    const prefs: LvCalmPrefs = {
        prefsVersion: 1,
        weekStartsOn: DEFAULT_LV_CALM_PREFS.weekStartsOn,
        lateNight: { ...DEFAULT_LV_CALM_PREFS.lateNight },
        quietHours: { ...DEFAULT_LV_CALM_PREFS.quietHours },
        vacation: { ...DEFAULT_LV_CALM_PREFS.vacation },
    };
    if (!raw || typeof raw !== "object") return prefs;
    const obj = raw as Record<string, any>;
    if (obj.weekStartsOn === 0 || obj.weekStartsOn === 1) prefs.weekStartsOn = obj.weekStartsOn;
    if (obj.lateNight && typeof obj.lateNight === "object") {
        const late = obj.lateNight as Record<string, unknown>;
        if (typeof late.enabled === "boolean") prefs.lateNight.enabled = late.enabled;
        if (typeof late.carryOver === "boolean") prefs.lateNight.carryOver = late.carryOver;
        prefs.lateNight.startHour = clampInt(late.startHour, 0, 23, DEFAULT_LV_CALM_PREFS.lateNight.startHour);
        prefs.lateNight.endHour = clampInt(late.endHour, 0, 23, DEFAULT_LV_CALM_PREFS.lateNight.endHour);
    }
    if (obj.quietHours && typeof obj.quietHours === "object") {
        const quiet = obj.quietHours as Record<string, unknown>;
        if (typeof quiet.enabled === "boolean") prefs.quietHours.enabled = quiet.enabled;
        prefs.quietHours.start = normalizeClock(quiet.start, DEFAULT_LV_CALM_PREFS.quietHours.start);
        prefs.quietHours.end = normalizeClock(quiet.end, DEFAULT_LV_CALM_PREFS.quietHours.end);
    }
    if (obj.vacation && typeof obj.vacation === "object") {
        const vacation = obj.vacation as Record<string, unknown>;
        if (typeof vacation.enabled === "boolean") prefs.vacation.enabled = vacation.enabled;
        prefs.vacation.startDate = normalizeDateKey(vacation.startDate);
        prefs.vacation.endDate = normalizeDateKey(vacation.endDate);
        prefs.vacation.note = typeof vacation.note === "string" ? vacation.note.slice(0, 200) : "";
    }
    return prefs;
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

let memoryCalmPrefs: LvCalmPrefs | null = null;

export function loadLvCalmPrefs(): LvCalmPrefs {
    try {
        const storage = getSafeStorage();
        if (storage) {
            const raw = storage.getItem(LV_CALM_PREFS_STORAGE_KEY);
            if (raw) {
                const parsed = normalizeLvCalmPrefs(JSON.parse(raw));
                memoryCalmPrefs = parsed;
                return { ...parsed, lateNight: { ...parsed.lateNight }, quietHours: { ...parsed.quietHours }, vacation: { ...parsed.vacation } };
            }
        }
    } catch {
        /* ignore */
    }
    const source = memoryCalmPrefs ?? DEFAULT_LV_CALM_PREFS;
    const normalized = normalizeLvCalmPrefs(source);
    return { ...normalized, lateNight: { ...normalized.lateNight }, quietHours: { ...normalized.quietHours }, vacation: { ...normalized.vacation } };
}

export function saveLvCalmPrefs(prefs: unknown): LvCalmPrefs {
    const normalized = normalizeLvCalmPrefs(prefs);
    memoryCalmPrefs = normalized;
    try {
        const storage = getSafeStorage();
        if (storage) storage.setItem(LV_CALM_PREFS_STORAGE_KEY, JSON.stringify(normalized));
        if (typeof window !== "undefined" && typeof window.dispatchEvent === "function" && typeof CustomEvent === "function") {
            window.dispatchEvent(new CustomEvent(LV_CALM_PREFS_EVENT, { detail: normalized }));
        }
    } catch {
        /* ignore */
    }
    return { ...normalized, lateNight: { ...normalized.lateNight }, quietHours: { ...normalized.quietHours }, vacation: { ...normalized.vacation } };
}

/** 合并局部更新（嵌套字段 shallow merge）并保存、广播。 */
export function updateLvCalmPrefs(patch: Partial<LvCalmPrefs> = {}): LvCalmPrefs {
    const current = loadLvCalmPrefs();
    return saveLvCalmPrefs({
        ...current,
        ...patch,
        lateNight: { ...current.lateNight, ...(patch.lateNight ?? {}) },
        quietHours: { ...current.quietHours, ...(patch.quietHours ?? {}) },
        vacation: { ...current.vacation, ...(patch.vacation ?? {}) },
    });
}

export function subscribeLvCalmPrefs(listener: (prefs: LvCalmPrefs) => void): () => void {
    if (typeof listener !== "function") return () => {};
    const win = typeof window !== "undefined" ? window : undefined;
    if (!win || typeof win.addEventListener !== "function") return () => {};
    const onEvent = () => {
        try {
            listener(loadLvCalmPrefs());
        } catch {
            /* 订阅方异常隔离 */
        }
    };
    const onStorage = (event: StorageEvent) => {
        if (event.key !== LV_CALM_PREFS_STORAGE_KEY) return;
        onEvent();
    };
    try {
        win.addEventListener(LV_CALM_PREFS_EVENT, onEvent as EventListener);
        win.addEventListener("storage", onStorage);
    } catch {
        /* ignore */
    }
    return () => {
        try {
            win.removeEventListener(LV_CALM_PREFS_EVENT, onEvent as EventListener);
            win.removeEventListener("storage", onStorage);
        } catch {
            /* ignore */
        }
    };
}

export function resolveLvWeekStart(prefs?: Partial<LvCalmPrefs>): LvWeekStart {
    return normalizeLvCalmPrefs(prefs).weekStartsOn;
}

/** 以周首日为 0 的星期索引（0..6）。 */
export function resolveLvWeekdayIndex(now: DateInput | undefined, prefs?: Partial<LvCalmPrefs>): number {
    const date = toDate(now);
    if (!isValidDate(date)) return 0;
    const weekStart = resolveLvWeekStart(prefs);
    return (date.getDay() - weekStart + 7) % 7;
}

export function isLvLateNight(now: DateInput | undefined, prefs?: Partial<LvCalmPrefs>): boolean {
    const date = toDate(now);
    const resolved = normalizeLvCalmPrefs(prefs);
    if (!isValidDate(date) || !resolved.lateNight.enabled) return false;
    const hour = date.getHours();
    const start = resolved.lateNight.startHour;
    const end = resolved.lateNight.endHour;
    if (start === end) return false;
    if (start > end) return hour >= start || hour < end;
    return hour >= start && hour < end;
}

/** 计算归属日期：深夜 carryOver 时 0..endHour 归前一日，并返回是否发生偏移。 */
export function resolveLvEffectiveDateKey(now: DateInput | undefined, prefs?: Partial<LvCalmPrefs>): { calendarDateKey: string; effectiveDateKey: string; shifted: boolean } {
    const date = toDate(now);
    const resolved = normalizeLvCalmPrefs(prefs);
    const calendarDateKey = localDateKey(date);
    if (!calendarDateKey) return { calendarDateKey: "", effectiveDateKey: "", shifted: false };
    const hour = date.getHours();
    const late = resolved.lateNight;
    const carry = late.enabled && late.carryOver && hour < late.endHour && late.endHour <= 12;
    if (!carry) return { calendarDateKey, effectiveDateKey: calendarDateKey, shifted: false };
    const prev = new Date(date.getTime());
    prev.setDate(prev.getDate() - 1);
    return { calendarDateKey, effectiveDateKey: localDateKey(prev), shifted: true };
}

export function isLvQuietHoursActive(now: DateInput | undefined, prefs?: Partial<LvCalmPrefs>): boolean {
    const date = toDate(now);
    const resolved = normalizeLvCalmPrefs(prefs);
    if (!isValidDate(date) || !resolved.quietHours.enabled) return false;
    const start = parseLvClockMinutes(resolved.quietHours.start);
    const end = parseLvClockMinutes(resolved.quietHours.end);
    if (start === null || end === null || start === end) return false;
    const current = date.getHours() * 60 + date.getMinutes();
    if (start < end) return current >= start && current < end;
    return current >= start || current < end;
}

export function isLvVacationActive(now: DateInput | undefined, prefs?: Partial<LvCalmPrefs>): boolean {
    const date = toDate(now);
    const resolved = normalizeLvCalmPrefs(prefs);
    if (!isValidDate(date) || !resolved.vacation.enabled) return false;
    const today = localDateKey(date);
    const { startDate, endDate } = resolved.vacation;
    if (startDate && today < startDate) return false;
    if (endDate && today > endDate) return false;
    return true;
}

export function isLvDoNotDisturbActive(now: DateInput | undefined, prefs?: Partial<LvCalmPrefs>): boolean {
    return isLvQuietHoursActive(now, prefs) || isLvVacationActive(now, prefs);
}

/** 一站式状态决议：返回全部时间/安静域布尔与生效日期，供 8 仓统一消费。 */
export function resolveLvCalmState(now?: DateInput, prefs?: Partial<LvCalmPrefs>): LvCalmState {
    const resolved = normalizeLvCalmPrefs(prefs);
    const date = toDate(now);
    const keys = resolveLvEffectiveDateKey(date, resolved);
    const lateNightActive = isLvLateNight(date, resolved);
    const quietHoursActive = isLvQuietHoursActive(date, resolved);
    const vacationActive = isLvVacationActive(date, resolved);
    return {
        prefs: resolved,
        calendarDateKey: keys.calendarDateKey,
        effectiveDateKey: keys.effectiveDateKey,
        shifted: keys.shifted,
        lateNightActive,
        quietHoursActive,
        vacationActive,
        doNotDisturbActive: quietHoursActive || vacationActive,
    };
}
