/**
 * R-管家-07：「上次做过」胶囊扩面统一计算。
 * 将 chores 既有的 lastDone / daysSince 语义推广到：
 * - 车辆：上次保养（maintenance 日志）/ 上次加油（fuelings）/ 上次充电（chargings）
 * - 宠物：上次疫苗 / 上次驱虫（按到期日与周期回推）
 * - 房屋：上次缴费（pay_day 回推）/ 上次维保（maintenance/checks 日志）
 * - 资产：上次维保（maintenance/checks 日志）
 * 纯逻辑可单测；DOM 渲染由 renderLastDoneBadges 薄封装。
 */
import { localDateKey } from "./hub/rule";
import { isNeverDate, addExpiryOffset } from "./dateparse";
import * as rl from "./rowlog";

export interface LastDoneBadgeItem {
    key: string;
    labelKey: string;
    date: string;
    daysSince?: number;
}

export interface DeriveLastDoneInput {
    moduleId: string;
    row: any;
    columns?: Record<string, string>;
    logs?: rl.RowLogs;
    avId?: string;
    rowId?: string;
    today?: Date;
}

const DAY_MS = 86400000;

function startOfDay(d: Date): Date {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function parseYmd(value: unknown): Date | null {
    if (typeof value !== "string") return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(value.trim());
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    if (d.getFullYear() !== Number(m[1]) || d.getMonth() !== Number(m[2]) - 1 || d.getDate() !== Number(m[3])) return null;
    return d;
}

/** 距今 N 天（忽略时分秒，未来日期返回 0 或 undefined？此处未来返回负数，调用方决定是否展示）。 */
export function computeDaysSince(date: string | undefined | null, today: Date = new Date()): number | undefined {
    if (!date || isNeverDate(date)) return undefined;
    const d = parseYmd(date);
    if (!d) return undefined;
    return Math.round((startOfDay(today).getTime() - startOfDay(d).getTime()) / DAY_MS);
}

/** 取日期单元格的 YYYY-MM-DD（AX 日期单元格/文本/数字时间戳均可）。 */
export function ledgerCellDate(cell: any): string | undefined {
    if (!cell) return undefined;
    if (cell.type === "date") {
        const raw = cell.date?.content;
        if (raw === undefined || raw === null || cell.date?.isNotEmpty === false) return undefined;
        const num = Number(raw);
        const d = Number.isFinite(num) && num > 100000000 ? new Date(num) : new Date(String(raw));
        if (isNaN(d.getTime()) || d.getFullYear() < 1900) return undefined;
        return localDateKey(d);
    }
    const text = cell.select?.content ?? cell.text?.content ?? cell.block?.content ?? "";
    const s = String(text).trim();
    return parseYmd(s) ? s.slice(0, 10) : undefined;
}

function latestDate(entries: Record<string, unknown>[]): string | undefined {
    let newest: string | undefined;
    for (const entry of entries ?? []) {
        const date = typeof entry?.date === "string" ? entry.date.slice(0, 10) : "";
        if (!parseYmd(date)) continue;
        if (!newest || date > newest) newest = date;
    }
    return newest;
}

function subtractCycle(dateKey: string, cycle?: string, fallbackUnit: "day" | "week" | "month" | "quarter" | "year" = "month"): string {
    const base = parseYmd(dateKey);
    if (!base) return dateKey;
    const raw = String(cycle ?? "").trim().toLowerCase();
    let result = base;
    if (/^\d+\s*(d|天)$/.test(raw)) {
        const days = parseInt(raw, 10) || 1;
        result = addExpiryOffset(base, -days, "d");
    } else if (/^\d+\s*(m|月)$/.test(raw)) {
        const months = parseInt(raw, 10) || 1;
        result = addExpiryOffset(base, -months, "m");
    } else if (/^\d+\s*(y|年)$/.test(raw)) {
        const years = parseInt(raw, 10) || 1;
        result = addExpiryOffset(base, -years, "y");
    } else if (/^\d+\s*(w|周)$/.test(raw)) {
        const weeks = parseInt(raw, 10) || 1;
        result = addExpiryOffset(base, -weeks * 7, "d");
    } else {
        const unit = raw === "day" || raw === "week" || raw === "month" || raw === "quarter" || raw === "year" ? raw : fallbackUnit;
        switch (unit) {
            case "day": result = addExpiryOffset(base, -1, "d"); break;
            case "week": result = addExpiryOffset(base, -7, "d"); break;
            case "quarter": result = addExpiryOffset(base, -3, "m"); break;
            case "year": result = addExpiryOffset(base, -1, "y"); break;
            default: result = addExpiryOffset(base, -1, "m"); break;
        }
    }
    return localDateKey(result);
}

function makeItem(key: string, labelKey: string, date: string | undefined, today: Date): LastDoneBadgeItem | null {
    if (!date || isNeverDate(date) || !parseYmd(date)) return null;
    return { key, labelKey, date: date.slice(0, 10), daysSince: computeDaysSince(date, today) };
}

/**
 * 按模块推导「上次做过」条目。无数据时返回空数组（不展示空胶囊）。
 */
export function deriveLastDoneItems(input: DeriveLastDoneInput): LastDoneBadgeItem[] {
    const { moduleId, row, columns = {}, logs = {}, avId, rowId } = input;
    const today = input.today ?? new Date();
    const items: LastDoneBadgeItem[] = [];
    const readEntries = (kind: rl.LogKind) => (avId && rowId ? rl.getEntries<Record<string, unknown>>(logs, avId, rowId, kind) : []);
    const col = (key: string) => (columns[key] ? ledgerCellDate(row?.cells?.[columns[key]]) : undefined);

    if (moduleId === "vehicles") {
        const add = (key: string, labelKey: string, kind: rl.LogKind) => {
            const item = makeItem(key, labelKey, latestDate(readEntries(kind)), today);
            if (item) items.push(item);
        };
        add("maintenance", "ledger.lastMaintenance", "maintenance");
        add("fueling", "ledger.lastFueling", "fuelings");
        add("charging", "ledger.lastCharging", "chargings");
    } else if (moduleId === "pets") {
        const cycleCell = columns.cycle ? row?.cells?.[columns.cycle] : undefined;
        const cycle = String(cycleCell?.select?.content ?? cycleCell?.text?.content ?? "").trim();
        const vaccineDue = col("vaccine_due");
        if (vaccineDue) {
            const item = makeItem("vaccine", "ledger.lastVaccine", subtractCycle(vaccineDue, "", "year"), today);
            if (item) items.push(item);
        }
        const dewormDue = col("deworm_due");
        if (dewormDue) {
            const item = makeItem("deworm", "ledger.lastDeworm", subtractCycle(dewormDue, cycle, "month"), today);
            if (item) items.push(item);
        }
    } else if (moduleId === "house") {
        const payDay = col("pay_day");
        if (payDay) {
            const cycle = String(row?.cells?.[columns.cycle]?.select?.content ?? row?.cells?.[columns.cycle]?.text?.content ?? "").trim();
            const payDate = parseYmd(payDay)!;
            const isFuture = payDate.getTime() > startOfDay(today).getTime();
            const item = makeItem("payment", "ledger.lastPayment", isFuture ? subtractCycle(payDay, cycle, "month") : payDay, today);
            if (item) items.push(item);
        }
        const maint = latestDate([...readEntries("maintenance"), ...readEntries("checks")]);
        const item = makeItem("maintenance", "ledger.lastHouseMaintenance", maint, today);
        if (item) items.push(item);
    } else if (moduleId === "assets-real" || moduleId === "assets-virtual") {
        const maint = latestDate([...readEntries("maintenance"), ...readEntries("checks")]);
        const item = makeItem("maintenance", "ledger.lastAssetMaintenance", maint, today);
        if (item) items.push(item);
    }
    return items;
}

export function formatLastDoneText(item: LastDoneBadgeItem, t: (k: string) => string): string {
    const label = t(item.labelKey);
    const base = `${label !== item.labelKey ? label : item.labelKey} ${item.date}`;
    return item.daysSince !== undefined ? `${base} · ${item.daysSince} ${t("days.unit")}` : base;
}

/** 在详情抽屉等命令式 DOM 区域渲染「上次做过」胶囊行。 */
export function renderLastDoneBadges(container: HTMLElement, items: LastDoneBadgeItem[], t: (k: string) => string): HTMLElement | null {
    if (typeof document === "undefined" || items.length === 0) return null;
    const row = document.createElement("div");
    row.className = "lv-last-done-row";
    row.dataset.role = "last-done-badges";
    row.setAttribute("role", "list");
    row.setAttribute("aria-label", t("ledger.choreLast") !== "ledger.choreLast" ? t("ledger.choreLast") : "上次做过");
    for (const item of items) {
        const pill = document.createElement("span");
        pill.className = "lv-last-done-badge";
        pill.dataset.lastDoneKey = item.key;
        pill.setAttribute("role", "listitem");
        pill.title = formatLastDoneText(item, t);
        const label = document.createElement("span");
        label.className = "lv-last-done-label";
        const labelText = t(item.labelKey);
        label.textContent = labelText !== item.labelKey ? labelText : item.labelKey;
        const date = document.createElement("b");
        date.textContent = item.date;
        pill.append(label, date);
        if (item.daysSince !== undefined) {
            const days = document.createElement("span");
            days.className = "lv-last-done-days";
            days.textContent = `${item.daysSince} ${t("days.unit")}`;
            pill.append(days);
        }
        row.appendChild(pill);
    }
    container.appendChild(row);
    return row;
}
