/**
 * 家庭全口径月度/年度财务对账聚合引擎（Wave 1 · S1）：
 * 严守 31 台账 AV Schema 0 破坏红线，纯读取跨台账聚合：
 * - shopping：自动扣减已退款金额（return_status === "refunded" 的 refund_amount），支持不计消费标记剔除；
 * - vehicles：聚合 rowLogs 油电补能（fuelings/chargings）与维保（maintenance）；
 * - house：修复 HOUSE_SCHEMA 无 amount 列漏读，融合 rowLogs 抄表阶梯估算费用（meters）+ 备注金额兜底；
 * - memberships & insurance：按周期折算月均固定分摊；
 * - favors：收礼/随礼独立列示（默认不混入日常消费，可一键切换纳入）。
 */
import type { HomeSettings } from "@/types";
import { renderLedgerAll } from "./siyuan";
import { loadRowLogs, getEntries, type MeterEntry, type RowLogs } from "./rowlog";
import { normalizeCycleCost } from "./subscriptions";
import { calculateTieredCost, getDefaultTiers, type UtilityType } from "./utility-tiers";
import { localDateKey } from "./hub/rule";
import { toMonthKey, type ExpenseEntry } from "./expense-trend";

export interface HouseholdExpenseItem extends ExpenseEntry {
    id: string;
    moduleId: string;
    sourceLabel: string;
    title: string;
    month: string;
    grossAmount: number;
    refundDeduction: number;
    isRecurring: boolean;
    isExcluded: boolean;
    excludeReason?: string;
}

export interface HouseholdSourceBreakdown {
    moduleId: string;
    label: string;
    grossTotal: number;
    refundDeduction: number;
    netTotal: number;
    count: number;
    ratioPct: number;
}

export interface HouseholdReconciliationReport {
    targetMonth: string;
    targetYear: string;
    includeFavors: boolean;
    monthTotal: number;
    yearTotal: number;
    monthGrossTotal: number;
    monthRefundDeduction: number;
    monthExcludedTotal: number;
    favorsMonthIn: number;
    favorsMonthOut: number;
    favorsYearIn: number;
    favorsYearOut: number;
    /** 供 evaluateBudgetUsage / calculateExpenseTrend 直接消费的净支出流水 */
    entries: HouseholdExpenseItem[];
    /** 当月各来源台账分布 */
    bySource: HouseholdSourceBreakdown[];
    /** 当月各分类占比 */
    byCategory: Array<{ category: string; amount: number; ratioPct: number; count: number }>;
    /** 透明对账口径说明 */
    basisSummary: string;
    failedModules: string[];
}

export const STANDARD_BUDGET_CATEGORIES: readonly { key: string; labelZh: string; labelEn: string }[] = [
    { key: "food_sh", labelZh: "餐饮食材", labelEn: "Food & Groceries" },
    { key: "daily", labelZh: "日用百货", labelEn: "Daily Supplies" },
    { key: "digital", labelZh: "数码家电", labelEn: "Digital & Appliances" },
    { key: "apparel", labelZh: "服饰鞋包", labelEn: "Apparel" },
    { key: "vehicles", labelZh: "车辆油电维保", labelEn: "Vehicles & Fuel" },
    { key: "house", labelZh: "居家水电物业", labelEn: "Home & Utilities" },
    { key: "memberships", labelZh: "会员订阅", labelEn: "Memberships" },
    { key: "insurance", labelZh: "家庭保险", labelEn: "Insurance" },
    { key: "favors", labelZh: "人情随礼", labelEn: "Favors & Gifts" },
    { key: "other", labelZh: "其他消费", labelEn: "Other" },
];

const NON_EXPENSE_NOTE_RE = /#不计收支|#不计消费|\[不计收支\]|\[不计消费\]|#押金垫付/;

function round2(n: number): number {
    return Math.round(n * 100) / 100;
}

function readNum(cell: any): number {
    if (!cell) return 0;
    if (cell?.type === "number" && cell?.number?.isNotEmpty !== false && typeof cell?.number?.content === "number" && Number.isFinite(cell.number.content)) {
        return cell.number.content;
    }
    if (typeof cell?.number?.content === "number" && cell?.number?.isNotEmpty !== false && Number.isFinite(cell.number.content)) {
        return cell.number.content;
    }
    return 0;
}

function readStr(cell: any): string {
    if (!cell) return "";
    if (typeof cell?.select?.content === "string") return cell.select.content;
    if (Array.isArray(cell?.mSelect) && cell.mSelect[0]?.content) return String(cell.mSelect[0].content);
    if (typeof cell?.text?.content === "string") return cell.text.content;
    if (typeof cell?.block?.content === "string") return cell.block.content;
    return "";
}

function readDateStr(cell: any): string {
    if (!cell) return "";
    if (cell?.date?.isNotEmpty === false) return "";
    const raw = cell?.date?.content ?? cell?.content ?? cell?.text?.content;
    if (!raw) return "";
    if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) {
        const d = new Date(raw);
        return Number.isNaN(d.getTime()) ? "" : localDateKey(d);
    }
    return typeof raw === "string" ? raw.trim().slice(0, 10) : "";
}

export function inferHouseUtilityType(name: string, note = ""): UtilityType {
    const combined = `${name} ${note}`;
    if (/水费|自来水|水表|water/i.test(combined)) return "water";
    if (/燃气|天然气|煤气|气表|gas/i.test(combined)) return "gas";
    return "electricity";
}

export function parseNoteCurrencyAmount(note: string): number {
    const m = String(note ?? "").match(/[¥￥]\s*(\d+(?:\.\d+)?)/);
    if (!m) return 0;
    const parsed = Number(m[1]);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

export interface CollectHouseholdFinanceOptions {
    now?: Date;
    targetMonth?: string;
    includeFavors?: boolean;
    nonExpenseRowIds?: readonly string[];
    renderLedgerFn?: (avId: string) => Promise<{ rows: any[]; complete?: boolean }>;
    loadRowLogsFn?: (plugin: any) => Promise<RowLogs>;
}

/**
 * 跨既有多张台账汇聚家庭全口径月度/年度对账流水与结构分布（纯读取）。
 */
export async function collectHouseholdFinanceReport(
    plugin: { settings: HomeSettings; runtime?: { nonExpenseRowIds?: string[] }; loadData?: (name: string) => Promise<any> },
    options: CollectHouseholdFinanceOptions = {},
): Promise<HouseholdReconciliationReport> {
    const now = options.now ?? new Date();
    const targetMonth = options.targetMonth || `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const targetYear = targetMonth.slice(0, 4);
    const includeFavors = Boolean(options.includeFavors);
    const renderFn = options.renderLedgerFn ?? renderLedgerAll;
    const logsFn = options.loadRowLogsFn ?? loadRowLogs;
    const dbRefs = plugin.settings?.dbRefs ?? {};
    const nonExpenseSet = new Set<string>([
        ...(plugin.runtime?.nonExpenseRowIds ?? []),
        ...(options.nonExpenseRowIds ?? []),
    ]);

    const failedModules: string[] = [];
    let rowLogs: RowLogs = {};
    try {
        rowLogs = await logsFn(plugin as any);
    } catch {
        rowLogs = {};
        failedModules.push("rowlogs");
    }

    const allItems: HouseholdExpenseItem[] = [];
    let monthExcludedTotal = 0;
    let favorsMonthIn = 0;
    let favorsMonthOut = 0;
    let favorsYearIn = 0;
    let favorsYearOut = 0;

    // 1. shopping（自动扣减已退款金额）
    const shopRef = dbRefs["shopping"];
    if (shopRef?.avId && shopRef.columns) {
        try {
            const res = await renderFn(shopRef.avId);
            if (res?.complete === false) failedModules.push("shopping");
            const cols = shopRef.columns;
            for (const row of res.rows ?? []) {
                const grossAmount = round2(readNum(row.cells?.[cols.amount ?? ""]) || readNum(row.cells?.[cols.price ?? ""]));
                if (grossAmount <= 0) continue;
                const date = readDateStr(row.cells?.[cols.date ?? ""]) || `${targetMonth}-01`;
                const month = toMonthKey(date) || targetMonth;
                const cat = readStr(row.cells?.[cols.category ?? ""]) || "daily";
                const retStatus = readStr(row.cells?.[cols.return_status ?? ""]);
                const rawRefund = readNum(row.cells?.[cols.refund_amount ?? ""]);
                const refundDeduction = retStatus === "refunded"
                    ? round2(rawRefund > 0 ? Math.min(grossAmount, rawRefund) : grossAmount)
                    : (rawRefund > 0 && retStatus === "returned" ? round2(Math.min(grossAmount, rawRefund)) : 0);
                const netAmount = round2(Math.max(0, grossAmount - refundDeduction));
                const note = readStr(row.cells?.[cols.note ?? ""]);
                const title = readStr(row.cells?.[cols.name ?? ""]) || "购物消费";
                const isExcluded = nonExpenseSet.has(row.itemID) || NON_EXPENSE_NOTE_RE.test(note);
                if (isExcluded && month === targetMonth) {
                    monthExcludedTotal = round2(monthExcludedTotal + netAmount);
                }
                if (!isExcluded && (netAmount > 0 || refundDeduction > 0)) {
                    allItems.push({
                        id: `shopping:${row.itemID}`,
                        moduleId: "shopping",
                        sourceLabel: "购物消费",
                        title,
                        date,
                        month,
                        grossAmount,
                        refundDeduction,
                        amount: netAmount,
                        category: cat,
                        isRecurring: false,
                        isExcluded: false,
                    });
                }
            }
        } catch {
            failedModules.push("shopping");
        }
    }

    // 2. vehicles（rowLogs 油电 + 维保）
    const vehRef = dbRefs["vehicles"];
    if (vehRef?.avId) {
        try {
            const res = await renderFn(vehRef.avId);
            if (res?.complete === false) failedModules.push("vehicles");
            for (const row of res.rows ?? []) {
                const vehName = vehRef.columns?.name ? (readStr(row.cells?.[vehRef.columns.name]) || "车辆") : "车辆";
                for (const kind of ["fuelings", "chargings", "maintenance"] as const) {
                    const list = getEntries<any>(rowLogs, vehRef.avId, row.itemID, kind);
                    for (let idx = 0; idx < list.length; idx++) {
                        const entry = list[idx];
                        const date = String(entry?.date ?? "").slice(0, 10);
                        const month = toMonthKey(date);
                        if (!month) continue;
                        const rawAmt = entry?.totalCost ?? entry?.amount ?? entry?.cost
                            ?? (typeof entry?.unitPrice === "number" && typeof entry?.quantity === "number" ? entry.unitPrice * entry.quantity : 0);
                        const amt = round2(Number(rawAmt));
                        if (!Number.isFinite(amt) || amt <= 0) continue;
                        const kindLabel = kind === "fuelings" ? "加油" : kind === "chargings" ? "充电" : "维保";
                        allItems.push({
                            id: `vehicles:${row.itemID}:${kind}:${idx}`,
                            moduleId: "vehicles",
                            sourceLabel: "车辆油电维保",
                            title: `${vehName} · ${kindLabel}`,
                            date,
                            month,
                            grossAmount: amt,
                            refundDeduction: 0,
                            amount: amt,
                            category: "vehicles",
                            isRecurring: false,
                            isExcluded: false,
                        });
                    }
                }
            }
        } catch {
            failedModules.push("vehicles");
        }
    }

    // 3. house（兼容 mock amount 列 + 抄表阶梯估算 meters + 备注金额兜底）
    const houseRef = dbRefs["house"];
    if (houseRef?.avId && houseRef.columns) {
        try {
            const res = await renderFn(houseRef.avId);
            if (res?.complete === false) failedModules.push("house");
            const cols = houseRef.columns;
            for (const row of res.rows ?? []) {
                const name = cols.name ? (readStr(row.cells?.[cols.name]) || "居家事务") : "居家事务";
                const note = cols.note ? readStr(row.cells?.[cols.note]) : "";
                let rowAmt = cols.amount ? readNum(row.cells?.[cols.amount]) : 0;
                if (rowAmt <= 0 && note) {
                    rowAmt = parseNoteCurrencyAmount(note);
                }
                if (rowAmt > 0) {
                    const cycle = cols.cycle ? readStr(row.cells?.[cols.cycle]) : "";
                    const effectiveAmt = cycle ? round2(normalizeCycleCost(rowAmt, cycle).monthly) : round2(rowAmt);
                    const rawDate = readDateStr(row.cells?.[cols.date ?? cols.pay_day ?? ""]);
                    const month = cycle ? targetMonth : (toMonthKey(rawDate) || targetMonth);
                    const date = cycle ? `${targetMonth}-01` : (rawDate || `${targetMonth}-01`);
                    if (effectiveAmt > 0) {
                        allItems.push({
                            id: `house:${row.itemID}`,
                            moduleId: "house",
                            sourceLabel: "居家物业水电",
                            title: name,
                            date,
                            month,
                            grossAmount: effectiveAmt,
                            refundDeduction: 0,
                            amount: effectiveAmt,
                            category: "house",
                            isRecurring: Boolean(cycle),
                            isExcluded: false,
                        });
                    }
                }
                // 读取 rowLogs 抄表水电燃气阶梯估算
                const meters = getEntries<MeterEntry>(rowLogs, houseRef.avId, row.itemID, "meters");
                if (meters.length > 0) {
                    const utilityType = inferHouseUtilityType(name, note);
                    const tiers = getDefaultTiers(utilityType);
                    for (let idx = 0; idx < meters.length; idx++) {
                        const m = meters[idx];
                        if (!m?.date || typeof m.usage !== "number" || !Number.isFinite(m.usage) || m.usage <= 0) continue;
                        const month = toMonthKey(m.date);
                        if (!month) continue;
                        const tierCost = round2(calculateTieredCost(m.usage, tiers).totalCost);
                        if (tierCost > 0) {
                            allItems.push({
                                id: `house-meter:${row.itemID}:${idx}`,
                                moduleId: "house",
                                sourceLabel: "居家物业水电",
                                title: `${name} · 阶梯估算`,
                                date: m.date,
                                month,
                                grossAmount: tierCost,
                                refundDeduction: 0,
                                amount: tierCost,
                                category: "house",
                                isRecurring: false,
                                isExcluded: false,
                            });
                        }
                    }
                }
            }
        } catch {
            failedModules.push("house");
        }
    }

    // 4. memberships（活跃订阅按月均分摊）
    const memRef = dbRefs["memberships"];
    if (memRef?.avId && memRef.columns) {
        try {
            const res = await renderFn(memRef.avId);
            if (res?.complete === false) failedModules.push("memberships");
            const cols = memRef.columns;
            for (const row of res.rows ?? []) {
                const status = readStr(row.cells?.[cols.status ?? ""]);
                if (status === "m_expired" || status === "refunded") continue;
                const amt = readNum(row.cells?.[cols.amount ?? ""]);
                if (amt <= 0) continue;
                const cycle = readStr(row.cells?.[cols.cycle ?? ""]) || "month";
                const monthly = round2(normalizeCycleCost(amt, cycle).monthly);
                if (monthly <= 0) continue;
                const title = readStr(row.cells?.[cols.name ?? ""]) || "会员订阅";
                allItems.push({
                    id: `memberships:${row.itemID}`,
                    moduleId: "memberships",
                    sourceLabel: "会员订阅分摊",
                    title,
                    date: `${targetMonth}-01`,
                    month: targetMonth,
                    grossAmount: monthly,
                    refundDeduction: 0,
                    amount: monthly,
                    category: "memberships",
                    isRecurring: true,
                    isExcluded: false,
                });
            }
        } catch {
            failedModules.push("memberships");
        }
    }

    // 5. insurance（有效保单按月均分摊）
    const insRef = dbRefs["insurance"];
    if (insRef?.avId && insRef.columns) {
        try {
            const res = await renderFn(insRef.avId);
            if (res?.complete === false) failedModules.push("insurance");
            const cols = insRef.columns;
            for (const row of res.rows ?? []) {
                const status = readStr(row.cells?.[cols.status ?? ""]);
                if (status === "ins_expired" || status === "surrendered") continue;
                const prem = readNum(row.cells?.[cols.premium ?? ""]);
                if (prem <= 0) continue;
                const cycle = readStr(row.cells?.[cols.pay_cycle ?? ""]) || "year";
                const monthly = round2(normalizeCycleCost(prem, cycle).monthly);
                if (monthly <= 0) continue;
                const title = readStr(row.cells?.[cols.name ?? ""]) || "家庭保单";
                allItems.push({
                    id: `insurance:${row.itemID}`,
                    moduleId: "insurance",
                    sourceLabel: "家庭保单分摊",
                    title,
                    date: `${targetMonth}-01`,
                    month: targetMonth,
                    grossAmount: monthly,
                    refundDeduction: 0,
                    amount: monthly,
                    category: "insurance",
                    isRecurring: true,
                    isExcluded: false,
                });
            }
        } catch {
            failedModules.push("insurance");
        }
    }

    // 6. favors（人情往来单独列示，默认不混入日常消费）
    const favRef = dbRefs["favors"];
    if (favRef?.avId && favRef.columns) {
        try {
            const res = await renderFn(favRef.avId);
            if (res?.complete === false) failedModules.push("favors");
            const cols = favRef.columns;
            for (const row of res.rows ?? []) {
                const amt = round2(readNum(row.cells?.[cols.amount ?? ""]));
                if (amt <= 0) continue;
                const date = readDateStr(row.cells?.[cols.date ?? ""]) || `${targetMonth}-01`;
                const month = toMonthKey(date) || targetMonth;
                const dir = readStr(row.cells?.[cols.direction ?? ""]);
                const person = readStr(row.cells?.[cols.person ?? ""]);
                const title = readStr(row.cells?.[cols.name ?? ""]) || person || "人情往来";
                if (dir === "in") {
                    if (month === targetMonth) favorsMonthIn = round2(favorsMonthIn + amt);
                    if (month.startsWith(targetYear)) favorsYearIn = round2(favorsYearIn + amt);
                } else {
                    if (month === targetMonth) favorsMonthOut = round2(favorsMonthOut + amt);
                    if (month.startsWith(targetYear)) favorsYearOut = round2(favorsYearOut + amt);
                    if (includeFavors) {
                        allItems.push({
                            id: `favors:${row.itemID}`,
                            moduleId: "favors",
                            sourceLabel: "人情随礼",
                            title: person ? `${title} · ${person}` : title,
                            date,
                            month,
                            grossAmount: amt,
                            refundDeduction: 0,
                            amount: amt,
                            category: "favors",
                            isRecurring: false,
                            isExcluded: false,
                        });
                    }
                }
            }
        } catch {
            failedModules.push("favors");
        }
    }

    // 汇总当月与年度
    const monthItems = allItems.filter((it) => it.month === targetMonth);
    const monthTotal = round2(monthItems.reduce((s, it) => s + it.amount, 0));
    const monthGrossTotal = round2(monthItems.reduce((s, it) => s + it.grossAmount, 0));
    const monthRefundDeduction = round2(monthItems.reduce((s, it) => s + it.refundDeduction, 0));
    const yearTotal = round2(allItems.filter((it) => it.month.startsWith(targetYear)).reduce((s, it) => s + it.amount, 0));

    // 按来源汇总
    const sourceMap = new Map<string, HouseholdSourceBreakdown>();
    for (const it of monthItems) {
        const cur = sourceMap.get(it.moduleId) ?? {
            moduleId: it.moduleId,
            label: it.sourceLabel,
            grossTotal: 0,
            refundDeduction: 0,
            netTotal: 0,
            count: 0,
            ratioPct: 0,
        };
        cur.grossTotal = round2(cur.grossTotal + it.grossAmount);
        cur.refundDeduction = round2(cur.refundDeduction + it.refundDeduction);
        cur.netTotal = round2(cur.netTotal + it.amount);
        cur.count += 1;
        sourceMap.set(it.moduleId, cur);
    }
    const bySource = [...sourceMap.values()]
        .map((s) => ({
            ...s,
            ratioPct: monthTotal > 0 ? Math.round((s.netTotal / monthTotal) * 100) : 0,
        }))
        .sort((a, b) => b.netTotal - a.netTotal);

    // 按分类汇总
    const catMap = new Map<string, { amount: number; count: number }>();
    for (const it of monthItems) {
        const cur = catMap.get(it.category) ?? { amount: 0, count: 0 };
        cur.amount = round2(cur.amount + it.amount);
        cur.count += 1;
        catMap.set(it.category, cur);
    }
    const byCategory = [...catMap.entries()]
        .map(([category, v]) => ({
            category,
            amount: v.amount,
            count: v.count,
            ratioPct: monthTotal > 0 ? Math.round((v.amount / monthTotal) * 100) : 0,
        }))
        .sort((a, b) => b.amount - a.amount);

    const basisParts = [
        "购物消费(实付自动扣减退款)",
        "车辆油电维保",
        "居家水电阶梯估算与物业",
        "会员/保单月均分摊",
        includeFavors ? "已纳入人情随礼支出" : "人情往来单独列示不混入日常消费",
    ];
    if (monthExcludedTotal > 0) basisParts.push(`已剔除不计消费 ¥${monthExcludedTotal}`);

    return {
        targetMonth,
        targetYear,
        includeFavors,
        monthTotal,
        yearTotal,
        monthGrossTotal,
        monthRefundDeduction,
        monthExcludedTotal,
        favorsMonthIn,
        favorsMonthOut,
        favorsYearIn,
        favorsYearOut,
        entries: allItems,
        bySource,
        byCategory,
        basisSummary: `对账口径：${basisParts.join(" + ")}`,
        failedModules,
    };
}
