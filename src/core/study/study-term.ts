/**
 * 学期推导（12.15 冻结）：`YYYY-YYYY-S`。
 * 口径（孙堃 msg#13291 已定）：
 *   9–12 月 → 当年–次年 第 1 学期
 *   1 月    → 上年–当年 第 1 学期
 *   2–7 月  → 上年–当年 第 2 学期
 *   8 月    → 上年–当年 第 2 学期（暑期归上一学年）
 * 纯函数；日期一律按本地年月日处理，不走 UTC，避免时区偏移。
 */

export interface StudyLocalDateParts {
    year: number;
    month: number;
    day: number;
}

const DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const TERM_RE = /^(\d{4})-(\d{4})-([12])$/;

/** 解析 `YYYY-MM-DD` 或 Date 的本地年月日；非法日期返回 null。 */
export function parseStudyDate(value: Date | string | null | undefined): StudyLocalDateParts | null {
    if (value instanceof Date) {
        if (Number.isNaN(value.getTime())) return null;
        return { year: value.getFullYear(), month: value.getMonth() + 1, day: value.getDate() };
    }
    const text = String(value ?? "").trim();
    const match = DATE_RE.exec(text);
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    // 用本地 Date 回读，拒绝 2 月 30 日、4 月 31 日等“格式合法但日历不存在”的日期。
    const check = new Date(year, month - 1, day);
    if (check.getFullYear() !== year || check.getMonth() !== month - 1 || check.getDate() !== day) return null;
    return { year, month, day };
}

/** 把 Date 转成本地 `YYYY-MM-DD`；非法 Date 返回空串。 */
export function toLocalDateKey(value: Date | string | null | undefined = new Date()): string {
    if (typeof value === "string") {
        const parts = parseStudyDate(value);
        return parts ? formatDateParts(parts) : "";
    }
    const parts = parseStudyDate(value);
    return parts ? formatDateParts(parts) : "";
}

function formatDateParts(parts: StudyLocalDateParts): string {
    return `${String(parts.year).padStart(4, "0")}-${String(parts.month).padStart(2, "0")}-${String(parts.day).padStart(2, "0")}`;
}

/**
 * 推导学期：`YYYY-YYYY-S`。
 * 8 月归上一学年第二学期（已定）；非法日期返回 null。
 */
export function deriveTerm(value: Date | string | null | undefined): string | null {
    const parts = parseStudyDate(value);
    if (!parts) return null;
    const { year, month } = parts;
    let startYear: number;
    let season: 1 | 2;
    if (month >= 9) {
        startYear = year;
        season = 1;
    } else if (month === 1) {
        startYear = year - 1;
        season = 1;
    } else {
        // 2–7 月与 8 月（暑期归上一学年）
        startYear = year - 1;
        season = 2;
    }
    return `${startYear}-${startYear + 1}-${season}`;
}

/** 当前学期；默认取系统本地今天。非法输入返回 null。 */
export function currentTerm(now: Date | string = new Date()): string | null {
    return deriveTerm(now);
}

/** `YYYY-YYYY-S` 是否合法（前后学年必须连续）。 */
export function isValidTerm(value: unknown): value is string {
    if (typeof value !== "string") return false;
    const match = TERM_RE.exec(value.trim());
    if (!match) return false;
    return Number(match[2]) === Number(match[1]) + 1;
}

/** 学期显示名：`2026-2027 学年 · 第一学期`；非法值原样返回。 */
export function termLabel(term: string | null | undefined): string {
    const text = String(term ?? "").trim();
    if (!isValidTerm(text)) return text;
    const match = TERM_RE.exec(text)!;
    return `${match[1]}-${match[2]} 学年 · ${match[3] === "1" ? "第一学期" : "第二学期"}`;
}
