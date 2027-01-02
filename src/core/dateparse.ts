/**
 * 快速录入中文日期解析（16 组规格基准 = 滴答清单官方规则深挖；214 波落地）。
 * 克制范围：仅日期粒度（备忘/到期无时刻语义）；不吸收时刻（下午3点）与重复语法（每天）——
 * 前者归提醒时刻（未做），后者归周期规则列。
 *
 * 支持：今天/明天/后天/大后天、(下)(星期|礼拜|周)X、N天后、M月D日(号)、YYYY-MM-DD；
 * 效期速记：+1y / +6m / +30d（相对今天）；x / X（永不，写入 NEVER_DATE 哨兵）。
 * "周X"取最近未来（含今天）；"M月D日"已过自动进明年；识别后表达式从标题剥离。
 */

export interface ParsedNaturalDate {
    /** 本地时区 yyyy-MM-dd；命中 x（永不）时为 NEVER_DATE */
    date: string;
    /** 剥离日期表达式后的剩余标题（首尾空白收敛） */
    rest: string;
    /** 是否命中「永不」速记（x） */
    never?: boolean;
}

/** 「永不」到期哨兵日期：date 输入与 AV 日期单元格都能无损往返，提醒/色调按永不过期处理。 */
export const NEVER_DATE = "9999-12-31";

export function isNeverDate(value: unknown): boolean {
    if (typeof value !== "string") return false;
    return value.trim().slice(0, 10) === NEVER_DATE;
}

function pad(d: Date): string {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
}

function startOfToday(today: Date): Date {
    return new Date(today.getFullYear(), today.getMonth(), today.getDate());
}

function addDays(base: Date, n: number): Date {
    return new Date(base.getFullYear(), base.getMonth(), base.getDate() + n);
}

/** 加 N 个月，日期溢出时钳制到目标月最后一天（1/31 +1m → 2/28 或 2/29）。 */
function addMonthsClamped(base: Date, n: number): Date {
    const targetFirst = new Date(base.getFullYear(), base.getMonth() + n, 1);
    const lastDay = new Date(targetFirst.getFullYear(), targetFirst.getMonth() + 1, 0).getDate();
    return new Date(targetFirst.getFullYear(), targetFirst.getMonth(), Math.min(base.getDate(), lastDay));
}

/** 加 N 年，2/29 在非闰年钳制到 2/28。 */
function addYearsClamped(base: Date, n: number): Date {
    const year = base.getFullYear() + n;
    const month = base.getMonth();
    const lastDay = new Date(year, month + 1, 0).getDate();
    return new Date(year, month, Math.min(base.getDate(), lastDay));
}

export type ExpiryUnit = "y" | "m" | "d";

/** 效期偏移：+1y / +6m / +30d 统一入口（也用于方向键步进与 -1 回退）。 */
export function addExpiryOffset(base: Date, amount: number, unit: ExpiryUnit): Date {
    const dayStart = startOfToday(base);
    if (unit === "y") return addYearsClamped(dayStart, amount);
    if (unit === "m") return addMonthsClamped(dayStart, amount);
    return addDays(dayStart, amount);
}

/** 效期快捷预设：1y / 6m / never（x）。 */
export function resolveExpiryPreset(preset: "1y" | "6m" | "30d" | "never", today: Date = new Date()): string {
    if (preset === "never") return NEVER_DATE;
    const amount = preset === "1y" ? 1 : preset === "6m" ? 6 : 30;
    const unit: ExpiryUnit = preset === "1y" ? "y" : preset === "6m" ? "m" : "d";
    return pad(addExpiryOffset(today, amount, unit));
}

/**
 * 方向键步进：direction=+1/-1，unit=day/month/year。
 * 空值或「永不」时从今天起步进回有限日期，避免方向键把永不锁死。
 */
export function stepExpiryDateKey(value: string | undefined, direction: 1 | -1, unit: "day" | "month" | "year" = "day", today: Date = new Date()): string {
    const valid = typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !isNeverDate(value);
    const base = valid ? new Date(`${value}T00:00:00`) : startOfToday(today);
    return pad(addExpiryOffset(base, direction, unit === "year" ? "y" : unit === "month" ? "m" : "d"));
}

const WEEKDAY: Record<string, number> = { 日: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6 };

/** 返回 [regex 源, 命中后构造日期]。顺序即优先级：长模式在前。 */
function patterns(today: Date): { re: RegExp; make: (m: RegExpMatchArray) => Date | null }[] {
    const t0 = startOfToday(today);
    return [
        // 效期速记：+1y / +6m / +30d（前后须为边界，避免误吞型号/单词）
        {
            re: /(?:^|\s)\+(\d{1,3})([ymd])(?=\s|$)/i,
            make: (m) => {
                const amount = parseInt(m[1], 10);
                if (!Number.isFinite(amount)) return null;
                const unit = m[2].toLowerCase() as ExpiryUnit;
                return addExpiryOffset(t0, amount, unit);
            },
        },
        // 大后天 / 后天 / 明天 / 今天
        { re: /大后天/, make: () => addDays(t0, 3) },
        { re: /后天/, make: () => addDays(t0, 2) },
        { re: /明天/, make: () => addDays(t0, 1) },
        { re: /今天/, make: () => t0 },
        // N 天后（1-999）
        { re: /(\d{1,3})\s*天[后後]/, make: (m) => addDays(t0, Math.min(999, parseInt(m[1], 10))) },
        // 下周X / 下星期X / 下礼拜X（下周一起算的下一周）
        {
            re: /下(?:周|星期|礼拜)([一二三四五六日])/,
            make: (m) => {
                // 周一起算索引：getDay(日=0) 转周一=0
                const monIdx = (WEEKDAY[m[1]] + 6) % 7;
                const monday = addDays(t0, -((t0.getDay() + 6) % 7));
                return addDays(monday, 7 + monIdx);
            },
        },
        // 周X / 星期X / 礼拜X（最近的未来，含今天）
        {
            re: /(?:周|星期|礼拜)([一二三四五六日])/,
            make: (m) => {
                const target = WEEKDAY[m[1]];
                const diff = (target - t0.getDay() + 7) % 7;
                return addDays(t0, diff);
            },
        },
        // M月D日 / M月D号（今年；已过 → 明年；2/29 自动寻觅下一个闰年）
        {
            re: /(\d{1,2})\s*月\s*(\d{1,2})[日号]/,
            make: (m) => {
                const month = parseInt(m[1], 10);
                const day = parseInt(m[2], 10);
                if (month < 1 || month > 12 || day < 1 || day > 31) return null;
                let year = today.getFullYear();
                let d = new Date(year, month - 1, day);
                if (month === 2 && day === 29) {
                    while (d.getMonth() !== 1 || d.getDate() !== 29 || d < startOfToday(today)) {
                        year++;
                        d = new Date(year, 1, 29);
                    }
                    return d;
                }
                if (d.getMonth() !== month - 1 || d.getDate() !== day) return null; // 不存在（如 2/30、4/31）
                if (d < startOfToday(today)) {
                    d = new Date(year + 1, month - 1, day);
                    if (d.getMonth() !== month - 1 || d.getDate() !== day) return null;
                }
                return d;
            },
        },
        // ISO 透传（yyyy-MM-dd / yyyy/M/d）
        {
            re: /(\d{4})[-/](\d{1,2})[-/](\d{1,2})/,
            make: (m) => {
                const d = new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
                if (d.getMonth() !== parseInt(m[2], 10) - 1 || d.getDate() !== parseInt(m[3], 10)) return null;
                return d;
            },
        },
    ];
}

/** 解析标题中的中文日期表达式。命中 → { date, rest }（表达式已剥离）；未命中 → null。 */
export function parseNaturalDate(text: string, today: Date = new Date()): ParsedNaturalDate | null {
    const src = text.trim();
    if (!src) return null;
    // 「x / X」开头独立词（整串或后接空白）→ 永不：日期哨兵 + never 标记
    const neverMatch = src.match(/^([xX])(?=\s|$)/);
    if (neverMatch) {
        const rest = src.slice(neverMatch[0].length).replace(/\s{2,}/g, " ").trim();
        return { date: NEVER_DATE, rest, never: true };
    }
    for (const p of patterns(today)) {
        const m = src.match(p.re);
        if (!m) continue;
        const d = p.make(m);
        if (!d) continue;
        const rest = src.replace(m[0], " ").replace(/\s{2,}/g, " ").trim();
        return { date: pad(d), rest };
    }
    return null;
}
