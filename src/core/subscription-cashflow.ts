/**
 * T-P2-08：会员/订阅未来 N 个月（默认 12）续费现金流投影。
 * 纯函数、零依赖：按 next_pay 为锚点展开周期续费，输出每月桶与 0-4 档热力强度。
 * 仅用于只读统计，不改 schema、不写台账。
 */

export type CashflowIntensity = 0 | 1 | 2 | 3 | 4;

export interface SubscriptionCashflowItem {
    id: string;
    name: string;
    amount: number;
    dueDate: string;
}

export interface SubscriptionCashflowCell {
    /** YYYY-MM */
    month: string;
    monthNumber: number;
    amount: number;
    count: number;
    intensity: CashflowIntensity;
    items: SubscriptionCashflowItem[];
}

export interface SubscriptionCashflowHeatmap {
    cells: SubscriptionCashflowCell[];
    max: number;
    total: number;
    activeCount: number;
    startMonth: string;
    endMonth: string;
}

export interface ProjectSubscriptionCashflowOptions {
    /** 参考“今天”，Date 或 YYYY-MM-DD；默认当前本地日期 */
    now?: Date | string;
    /** 个月数，默认 12 */
    months?: number;
}

interface DayParts {
    y: number;
    m: number;
    d: number;
}

const DAY_MS = 86_400_000;
const MAX_SCHEDULE_ITERATIONS = 40_000;

function pad2(n: number): string {
    return String(n).padStart(2, "0");
}

function partsToKey(p: DayParts): string {
    return `${p.y}-${pad2(p.m)}-${pad2(p.d)}`;
}

function partsToUtc(p: DayParts): number {
    return Date.UTC(p.y, p.m - 1, p.d);
}

function daysInMonth(y: number, m: number): number {
    return new Date(Date.UTC(y, m, 0)).getUTCDate();
}

function parseDateKey(raw: unknown): DayParts | undefined {
    if (typeof raw === "number" && Number.isFinite(raw)) {
        const dt = new Date(raw);
        if (!Number.isFinite(dt.getTime())) return undefined;
        return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() };
    }
    if (typeof raw !== "string") return undefined;
    const s = raw.trim();
    const match = s.match(/(\d{4})\s*[-/.年]\s*(\d{1,2})\s*[-/.月]\s*(\d{1,2})/);
    if (!match) return undefined;
    const y = Number(match[1]);
    const m = Number(match[2]);
    const d = Number(match[3]);
    if (!Number.isInteger(y) || m < 1 || m > 12 || d < 1 || d > 31) return undefined;
    const maxDay = daysInMonth(y, m);
    if (d > maxDay) return undefined;
    return { y, m, d };
}

function todayParts(now?: Date | string): DayParts {
    if (typeof now === "string") {
        const parsed = parseDateKey(now);
        if (parsed) return parsed;
    }
    const dt = now instanceof Date && Number.isFinite(now.getTime()) ? now : new Date();
    return { y: dt.getFullYear(), m: dt.getMonth() + 1, d: dt.getDate() };
}

function addMonthsClamped(anchor: DayParts, months: number): DayParts {
    const total = anchor.y * 12 + (anchor.m - 1) + months;
    const y = Math.floor(total / 12);
    const m = ((total % 12) + 12) % 12 + 1;
    const d = Math.min(anchor.d, daysInMonth(y, m));
    return { y, m, d };
}

function addDays(anchor: DayParts, days: number): DayParts {
    const dt = new Date(partsToUtc(anchor) + days * DAY_MS);
    return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}

function cellValue(row: any, keyID?: string): any {
    if (!keyID) return undefined;
    return row?.cells?.[keyID];
}

function cellString(row: any, keyID?: string): string | undefined {
    const cell = cellValue(row, keyID);
    if (!cell) return undefined;
    if (cell.type === "text" || cell.text) {
        const text = cell.text?.content;
        if (typeof text === "string" && text.trim()) return text.trim();
    }
    if (Array.isArray(cell.mSelect) && cell.mSelect.length > 0) {
        const first = cell.mSelect[0]?.content;
        if (typeof first === "string" && first.trim()) return first.trim();
    }
    if (cell.select?.content && typeof cell.select.content === "string" && cell.select.content.trim()) {
        return cell.select.content.trim();
    }
    if (typeof cell.content === "string" && cell.content.trim()) return cell.content.trim();
    return undefined;
}

function cellNumber(row: any, keyID?: string): number | undefined {
    const cell = cellValue(row, keyID);
    if (!cell) return undefined;
    if (cell.type === "number" && typeof cell.number?.content === "number" && Number.isFinite(cell.number.content)) {
        return cell.number.content;
    }
    if (typeof cell.number?.content === "string") {
        const n = Number(cell.number.content);
        if (Number.isFinite(n)) return n;
    }
    return undefined;
}

function cellDateParts(row: any, keyID?: string): DayParts | undefined {
    const cell = cellValue(row, keyID);
    if (!cell) return undefined;
    if (cell.type === "date" && cell.date) {
        const fromDate = parseDateKey(cell.date.content);
        if (fromDate) return fromDate;
    }
    return parseDateKey(cellString(row, keyID));
}

interface CycleSpec {
    unit: "day" | "month";
    step: number;
}

function parseCycle(raw: string | undefined): CycleSpec {
    const c = String(raw ?? "month").toLowerCase().trim();
    switch (c) {
        case "day":
            return { unit: "day", step: 1 };
        case "week":
            return { unit: "day", step: 7 };
        case "quarter":
            return { unit: "month", step: 3 };
        case "half_year":
        case "6month":
            return { unit: "month", step: 6 };
        case "year":
            return { unit: "month", step: 12 };
        case "month":
        default:
            return { unit: "month", step: 1 };
    }
}

function round2(n: number): number {
    return Math.round((n + Number.EPSILON) * 100) / 100;
}

/**
 * 将有效订阅按周期投影到从当前自然月起的未来 months 个自然月。
 * - 只读：与 calculateSubscriptionStats 同口径排除 m_expired / refunded；
 * - 锚点：优先 next_pay；缺失或非法时使用今天；
 * - next_pay 已过期：顺延到 >= 今天的首个续费日（不补记历史扣款）；
 * - 月末锚点保持原始日（如 1/31 月付 → 2/28、3/31），不因逐月夹取而漂移。
 */
export function projectSubscriptionCashflow(
    rows: any[],
    cols: Record<string, string | undefined>,
    options: ProjectSubscriptionCashflowOptions = {},
): SubscriptionCashflowHeatmap {
    const months = Math.max(1, Math.floor(Number(options.months) || 12));
    const today = todayParts(options.now);
    const todayUtc = partsToUtc(today);
    const startIndex = today.y * 12 + (today.m - 1);
    const cells: SubscriptionCashflowCell[] = [];
    for (let i = 0; i < months; i++) {
        const idx = startIndex + i;
        const y = Math.floor(idx / 12);
        const m = (idx % 12) + 1;
        cells.push({
            month: `${y}-${pad2(m)}`,
            monthNumber: m,
            amount: 0,
            count: 0,
            intensity: 0,
            items: [],
        });
    }
    const endUtc = Date.UTC(today.y, today.m - 1 + months, 1);
    let activeCount = 0;
    for (const row of Array.isArray(rows) ? rows : []) {
        const status = cellString(row, cols.status) || "active";
        if (status === "m_expired" || status === "refunded") continue;
        const amount = cellNumber(row, cols.amount) ?? 0;
        if (!Number.isFinite(amount) || amount <= 0) continue;
        activeCount++;
        const name = cellString(row, cols.name) || "Unnamed service";
        const id = String(row?.itemID ?? row?.id ?? "");
        const cycle = parseCycle(cellString(row, cols.cycle));
        const anchor = cellDateParts(row, cols.next_pay) ?? today;
        for (let k = 0; k < MAX_SCHEDULE_ITERATIONS; k++) {
            const due = cycle.unit === "day"
                ? addDays(anchor, cycle.step * k)
                : addMonthsClamped(anchor, cycle.step * k);
            const dueUtc = partsToUtc(due);
            if (dueUtc < todayUtc) continue;
            if (dueUtc >= endUtc) break;
            const idx = due.y * 12 + (due.m - 1) - startIndex;
            if (idx >= 0 && idx < cells.length) {
                const cell = cells[idx];
                cell.amount += amount;
                cell.count++;
                cell.items.push({ id, name, amount: round2(amount), dueDate: partsToKey(due) });
            }
        }
    }
    let max = 0;
    let total = 0;
    for (const cell of cells) {
        cell.amount = round2(cell.amount);
        if (cell.amount > max) max = cell.amount;
        total += cell.amount;
        cell.items.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.name.localeCompare(b.name));
    }
    for (const cell of cells) {
        if (cell.amount <= 0 || max <= 0) {
            cell.intensity = 0;
        } else {
            const ratio = cell.amount / max;
            cell.intensity = (ratio <= 0.25 ? 1 : ratio <= 0.5 ? 2 : ratio <= 0.75 ? 3 : 4) as CashflowIntensity;
        }
    }
    return {
        cells,
        max,
        total: round2(total),
        activeCount,
        startMonth: cells[0]?.month ?? "",
        endMonth: cells[cells.length - 1]?.month ?? "",
    };
}
