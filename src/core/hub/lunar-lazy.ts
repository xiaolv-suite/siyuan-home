/**
 * 农历换算层（1900-2100）。唯一农历表来自共享 `core/lv-lunar.ts`，
 * 本文件只保留 home 的兼容接口、周年/节气展示语义，避免重复维护月长表。
 */
import {
    LUNAR_DAY_NAMES,
    LUNAR_MONTH_NAMES,
    lunarLeapMonth as sharedLunarLeapMonth,
    lunarToSolarWithShortMonthFallback,
    solarToLunar,
    type LunarDate,
} from "@/libs/core/lv-lunar";

type LunarParts = LunarDate;

/** 公历 Date → 农历部件（供旧版公历锚点兼容与迁移预填）。 */
export function solarToLunarParts(date: Date): LunarParts | undefined {
    return solarToLunar(date);
}

/** 返回指定农历年的闰月月份（0 表示无闰月；1..12 表示闰一月..闰腊月）。 */
export function lunarLeapMonth(year: number): number {
    return sharedLunarLeapMonth(year);
}

/** 格式化农历月日文案（如 "八月十五"、"腊月廿五"、"闰四月初八"）。 */
export function formatLunarMonthDay(month: number, day: number, leap = false): string {
    if (!Number.isInteger(month) || !Number.isInteger(day) || month < 1 || month > 12 || day < 1 || day > 30) {
        return "";
    }
    return `${leap ? "闰" : ""}${LUNAR_MONTH_NAMES[month - 1]}月${LUNAR_DAY_NAMES[day - 1]}`;
}

/** 同步版农历 (年,月,日) → 公历；日不存在时向前回退（决策 D7）。负月表示闰月。 */
export function lunarToSolarSync(y: number, m: number, d: number): Date | null {
    if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d) || m === 0 || Math.abs(m) > 12 || d < 1 || d > 30) return null;
    const leap = m < 0;
    const month = Math.abs(m);
    return lunarToSolarWithShortMonthFallback(y, month, d, leap) ?? null;
}

/** 农历 (年,月,日) → 公历；日不存在时向前回退。负月表示闰月。 */
export async function lunarToSolar(y: number, m: number, d: number): Promise<Date | null> {
    return lunarToSolarSync(y, m, d);
}

export interface LunarAnniversaryInput {
    year?: number;
    month: number;
    day: number;
    leap?: boolean;
}

export interface LunarAnniversaryOptions {
    leap?: boolean;
    /**
     * - "lunar": Date/对象直接按农历月日计算
     * - "solar": 旧版公历锚点兼容（先 partsForDate 转农历再求下一次周年）
     */
    mode?: "lunar" | "solar";
}

/**
 * 同步版农历周年换算：
 * - 显式传入 `{ month, day, leap? }` 或 `options.mode === "lunar"` 时直接按农历月日计算；
 * - 传入 `Date` 且 `options.mode !== "lunar"`（默认/旧版 `"solar"`）时保持公历锚点转农历的向后兼容，避免存量数据静默改期；
 * - 闰月生日优先当年同闰月，无闰月时回退平月同日（决策 D2）；小月无三十回退廿九（决策 D7）。
 */
export function nextLunarAnniversarySync(
    base: Date | LunarAnniversaryInput,
    today0: Date,
    options?: LunarAnniversaryOptions,
): Date | undefined {
    let month: number;
    let day: number;
    let leap: boolean;
    if (base instanceof Date) {
        if (options?.mode === "lunar") {
            month = base.getMonth() + 1;
            day = base.getDate();
            leap = Boolean(options?.leap);
        } else {
            const lb = solarToLunarParts(base);
            if (!lb) return undefined;
            month = lb.month;
            day = lb.day;
            leap = options?.leap ?? lb.leap;
        }
    } else {
        month = base.month;
        day = base.day;
        leap = Boolean(base.leap ?? options?.leap);
    }
    if (!Number.isInteger(month) || !Number.isInteger(day) || month < 1 || month > 12 || day < 1 || day > 30) {
        return undefined;
    }
    const normalizedToday = new Date(today0.getFullYear(), today0.getMonth(), today0.getDate());
    const lm = leap ? -month : month;
    for (let y = normalizedToday.getFullYear() - 1; y <= normalizedToday.getFullYear() + 2; y++) {
        const candidates = lm < 0 ? ([lm, -lm] as const) : ([lm] as const);
        for (const m of candidates) {
            const g = lunarToSolarSync(y, m, day);
            if (g && g >= normalizedToday) return g;
        }
    }
    return undefined;
}

/** 农历周年：闰月生日优先同闰月，无闰月时回退平月同日。 */
export async function nextLunarAnniversary(
    base: Date | LunarAnniversaryInput,
    today0: Date,
    options?: LunarAnniversaryOptions,
): Promise<Date | undefined> {
    return nextLunarAnniversarySync(base, today0, options);
}

/** Solar → 农历文本（供 UI 显示）。 */
export async function lunarLabel(iso: string): Promise<string | undefined> {
    const d = new Date(`${iso}T00:00:00`);
    const p = Number.isNaN(d.getTime()) ? undefined : solarToLunarParts(d);
    if (!p) return undefined;
    const nums = "〇一二三四五六七八九";
    const day = p.day <= 10 ? `初${p.day === 10 ? "十" : nums[p.day]}` : p.day < 20 ? `十${nums[p.day - 10]}` : p.day === 20 ? "二十" : p.day < 30 ? `廿${nums[p.day - 20]}` : "三十";
    return `${String(p.year).replace(/[0-9]/g, (n) => nums[Number(n)])}年${p.leap ? "闰" : ""}${LUNAR_MONTH_NAMES[p.month - 1]}月${day}`;
}

const TERM_INFO = [0, 21208, 42467, 63836, 85337, 107014, 128867, 150921, 173149, 195551, 218072, 240693, 263365, 286058, 308703, 331233, 353609, 375780, 397693, 419289, 440516, 461330, 481689, 501538];
const SOLAR_TERMS = ["小寒", "大寒", "立春", "雨水", "惊蛰", "春分", "清明", "谷雨", "立夏", "小满", "芒种", "夏至", "小暑", "大暑", "立秋", "处暑", "白露", "秋分", "寒露", "霜降", "立冬", "小雪", "大雪", "冬至"];
const TIAN_GAN = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
const DI_ZHI = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
const SHENG_XIAO = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];

export function getSolarTerm(date: Date): string | undefined {
    const y = date.getFullYear();
    const m = date.getMonth();
    const d = date.getDate();
    for (let i = 0; i < 2; i++) {
        const termIndex = m * 2 + i;
        const termUtc = new Date(Date.UTC(1900, 0, 6, 2, 5) + (31556925974.7 * (y - 1900) + TERM_INFO[termIndex] * 60000));
        if (termUtc.getUTCMonth() === m && termUtc.getUTCDate() === d) {
            return SOLAR_TERMS[termIndex];
        }
    }
    return undefined;
}

/** 获取农历综合展示文本（如 "丙午马年 · 九月廿三" 或 "丙午马年 · 九月廿三 · 霜降"） */
export function getLunarDisplay(date: Date = new Date()): string | undefined {
    const p = solarToLunarParts(date);
    if (!p) return undefined;
    const nums = "〇一二三四五六七八九";
    const day = p.day <= 10 ? `初${p.day === 10 ? "十" : nums[p.day]}` : p.day < 20 ? `十${nums[p.day - 10]}` : p.day === 20 ? "二十" : p.day < 30 ? `廿${nums[p.day - 20]}` : "三十";
    const offset = (p.year - 4) % 60;
    const gan = TIAN_GAN[offset % 10] ?? "";
    const zhiIdx = offset % 12;
    const zhi = DI_ZHI[zhiIdx] ?? "";
    const xiao = SHENG_XIAO[zhiIdx] ?? "";
    const yearText = `${gan}${zhi}${xiao}年`;
    const monthDayText = `${p.leap ? "闰" : ""}${LUNAR_MONTH_NAMES[p.month - 1]}月${day}`;
    const term = getSolarTerm(date);
    return term ? `${yearText} · ${monthDayText} · ${term}` : `${yearText} · ${monthDayText}`;
}
