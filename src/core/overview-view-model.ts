import type { HomeSettings, Reminder } from "@/types";
import { renderLedgerAll } from "./siyuan";
import { loadRowLogs, getEntries, type MeterEntry } from "./rowlog";
import { calculateSubscriptionStats, normalizeCycleCost } from "./subscriptions";
import { calculateAssetValuationStats } from "./valuation";
import { evaluateBudgetUsage, type BudgetEvaluationResult, type ExpenseRowInput } from "./budget-limit";
import { calculateTieredCost, getDefaultTiers } from "./utility-tiers";
import { inferHouseUtilityType, normalizeShoppingBudgetCategory, parseNoteCurrencyAmount } from "./household-finance";
import {
    DEFAULT_LEDGER_READ_TTL_MS,
    loadFinancialLedgersParallel,
    readFinancialDateStr,
    readFinancialNum,
    readFinancialStr,
    type LedgerReadLike,
} from "./ledger-read-cache";

export interface OverviewReminderBuckets {
    /** 已临期（含已逾期及 14 天内到期） */
    soon: Reminder[];
    /** 本月到期或后续关注（> 14 天） */
    month: Reminder[];
    /** 30 天内（含逾期）计数 */
    due30Count: number;
    /** 7 天内（含逾期）计数 */
    due7Count: number;
    /** 已逾期计数 */
    overdueCount: number;
}

/** 单一逾期谓词：分桶计数与批量顺延集合必须永远同源。 */
export function isOverdueReminder(r: Pick<Reminder, "level" | "daysLeft">): boolean {
    return r.daysLeft < 0 || r.level === "overdue";
}

/**
 * 将筛选后的提醒按紧急度归入「已临期 / 14 天内」与「本月到期 / 后续关注」。
 */
export function bucketUpcomingReminders(reminders: readonly Reminder[]): OverviewReminderBuckets {
    const sorted = [...reminders].sort((a, b) => a.daysLeft - b.daysLeft);
    const soon: Reminder[] = [];
    const month: Reminder[] = [];
    let due30Count = 0;
    let due7Count = 0;
    let overdueCount = 0;

    for (const r of sorted) {
        if (isOverdueReminder(r)) overdueCount++;
        if (r.daysLeft <= 7) due7Count++;
        if (r.daysLeft <= 30) due30Count++;
        if (r.daysLeft <= 14) soon.push(r);
        else if (r.daysLeft <= 30) month.push(r);
    }

    // 若 30 天内均无项，但存在更远期提醒，放入 month 保持首页不失焦
    if (soon.length === 0 && month.length === 0 && sorted.length > 0) {
        month.push(...sorted.slice(0, 6));
    }

    return {
        soon: soon.slice(0, 6),
        month: month.slice(0, 6),
        due30Count,
        due7Count,
        overdueCount,
    };
}

/** HM-P0-1：总览提醒列表与批量顺延共用同一成员筛选口径（未归属提醒跟随当前筛选）。 */
export function filterOverviewRemindersByMember<T extends { memberId?: string }>(
    reminders: readonly T[],
    memberFilter?: string,
): T[] {
    if (!memberFilter) return [...reminders];
    return reminders.filter((r) => !r.memberId || r.memberId === memberFilter);
}

/** HM-P0-1：只返回当前范围内真正逾期的提醒，避免把未筛选成员一起顺延。 */
export function selectOverdueReminderIds(
    reminders: readonly Pick<Reminder, "id" | "level" | "daysLeft">[],
): string[] {
    return reminders
        .filter((r) => isOverdueReminder(r))
        .map((r) => r.id);
}

export interface OverviewFinancialSummary {
    loaded: boolean;
    /** 已纳管实物资产当前估值合计（元） */
    assetTotalAmount: number;
    /** 已纳管实物资产在役件数 */
    assetCount: number;
    /** 有效保单份数 */
    insuranceCount: number;
    /** 本月车辆油电与养护支出（元） */
    vehicleMonthCost: number;
    /** 本月居家物业/水电支出（元） */
    houseMonthCost: number;
    /** 本月购物消费净支出（元，已扣减退款） */
    shoppingMonthCost: number;
    /** 本月人情收礼（元） */
    favorsMonthIn: number;
    /** 本月人情随礼（元） */
    favorsMonthOut: number;
    /** 会员订阅月均折算（元） */
    subscriptionMonthCost: number;
    /** 全家保单月均分摊（元） */
    insuranceMonthCost: number;
    /** 本月车耗与固定订阅合计（元） */
    monthlyVehicleAndSubTotal: number;
    /** 本月家庭全口径净消费合计（购物净额+车耗+居家+订阅+保单分摊，不含人情） */
    householdMonthTotal: number;
    /** 当月分类预算执行评估结果 */
    budgetEvaluation: BudgetEvaluationResult;
    /** 读取失败的模块标识（如 assets-real / vehicles / rowlogs） */
    failedModules: string[];
    /** 尚未启用或未建库的模块标识 */
    unavailableModules: string[];
}

export function emptyOverviewFinancialSummary(): OverviewFinancialSummary {
    return {
        loaded: false,
        assetTotalAmount: 0,
        assetCount: 0,
        insuranceCount: 0,
        vehicleMonthCost: 0,
        houseMonthCost: 0,
        shoppingMonthCost: 0,
        favorsMonthIn: 0,
        favorsMonthOut: 0,
        subscriptionMonthCost: 0,
        insuranceMonthCost: 0,
        monthlyVehicleAndSubTotal: 0,
        householdMonthTotal: 0,
        budgetEvaluation: evaluateBudgetUsage([], {}),
        failedModules: [],
        unavailableModules: [],
    };
}

const OVERVIEW_FINANCIAL_MODULES = [
    "assets-real",
    "memberships",
    "insurance",
    "vehicles",
    "house",
    "shopping",
    "favors",
] as const;

const OVERVIEW_REQUIRE_COLUMNS = new Set<string>([
    "assets-real",
    "memberships",
    "insurance",
    "house",
    "shopping",
    "favors",
]);

interface CachedSummaryEntry {
    depKey: string;
    at: number;
    summary: OverviewFinancialSummary;
}

const cachedSummaryByPlugin = new WeakMap<object, CachedSummaryEntry>();

export function getCachedOverviewFinancialSummary(
    plugin: object,
    depKey: string,
    ttlMs = DEFAULT_LEDGER_READ_TTL_MS,
): OverviewFinancialSummary | undefined {
    const entry = cachedSummaryByPlugin.get(plugin);
    if (!entry || entry.depKey !== depKey) return undefined;
    if (ttlMs > 0 && Date.now() - entry.at >= ttlMs) return undefined;
    return entry.summary;
}

export function setCachedOverviewFinancialSummary(
    plugin: object,
    depKey: string,
    summary: OverviewFinancialSummary,
): void {
    if (summary.failedModules.length > 0) return;
    cachedSummaryByPlugin.set(plugin, { depKey, at: Date.now(), summary });
}

/**
 * 从真实 AV 台账与 RowLogs 聚合「今日管家」顶部指标与右侧固定支出概览（纯读取，零写操作）。
 * 7 张关联台账与 rowLogs 并行拉取，并通过共享短 TTL 并发合并缓存去重，避免切 Tab 或与对账弹窗重复扫表。
 */
export async function computeOverviewFinancialSummary(
    plugin: { settings: HomeSettings; runtime?: { nonExpenseRowIds?: string[] }; loadData?: (name: string) => Promise<any> },
    options: {
        now?: Date;
        ttlMs?: number;
        renderLedgerFn?: (avId: string) => Promise<LedgerReadLike>;
        loadRowLogsFn?: (plugin: any) => Promise<any>;
    } = {},
): Promise<OverviewFinancialSummary> {
    const now = options.now ?? new Date();
    const monthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const renderFn = options.renderLedgerFn ?? renderLedgerAll;
    const logsFn = options.loadRowLogsFn ?? loadRowLogs;
    const dbRefs = plugin.settings?.dbRefs ?? {};
    const nonExpenseSet = new Set<string>(plugin.runtime?.nonExpenseRowIds ?? []);
    const budgetEntries: ExpenseRowInput[] = [];

    const failedModules: string[] = [];
    const unavailableModules: string[] = [];

    let rowLogs: any = {};
    const [logsOutcome, ledgerSlots] = await Promise.all([
        Promise.resolve().then(() => logsFn(plugin)).then(
            (data) => ({ ok: true as const, data }),
            () => ({ ok: false as const, data: {} }),
        ),
        loadFinancialLedgersParallel(dbRefs, OVERVIEW_FINANCIAL_MODULES, renderFn, {
            ttlMs: options.ttlMs,
            requireColumns: OVERVIEW_REQUIRE_COLUMNS,
        }),
    ]);

    if (logsOutcome.ok) {
        rowLogs = logsOutcome.data ?? {};
    } else {
        rowLogs = {};
        failedModules.push("rowlogs");
    }

    for (const moduleId of OVERVIEW_FINANCIAL_MODULES) {
        const slot = ledgerSlots.get(moduleId);
        if (!slot || slot.unavailable) unavailableModules.push(moduleId);
        else if (slot.failed) failedModules.push(moduleId);
    }

    let assetTotalAmount = 0;
    let assetCount = 0;
    const assetsRef = dbRefs["assets-real"];
    const assetsSlot = ledgerSlots.get("assets-real");
    if (assetsRef?.avId && assetsRef.columns && assetsSlot?.res && !assetsSlot.failed) {
        const report = calculateAssetValuationStats(assetsSlot.res.rows ?? [], assetsRef.columns, rowLogs, assetsRef.avId);
        assetTotalAmount = Math.round(report.totalCurrentValuation * 100) / 100;
        assetCount = report.netAssetItems;
    }

    let subscriptionMonthCost = 0;
    const memRef = dbRefs["memberships"];
    const memSlot = ledgerSlots.get("memberships");
    if (memRef?.avId && memRef.columns && memSlot?.res && !memSlot.failed) {
        const report = calculateSubscriptionStats(memSlot.res.rows ?? [], memRef.columns);
        subscriptionMonthCost = Math.round(report.totalMonthlyCost * 100) / 100;
        if (subscriptionMonthCost > 0) {
            budgetEntries.push({ date: `${monthPrefix}-01`, amount: subscriptionMonthCost, category: "memberships" });
        }
    }

    let insuranceCount = 0;
    let insuranceMonthCost = 0;
    const insRef = dbRefs["insurance"];
    const insSlot = ledgerSlots.get("insurance");
    if (insRef?.avId && insRef.columns && insSlot?.res && !insSlot.failed) {
        const rows = insSlot.res.rows ?? [];
        for (const row of rows) {
            const status = readFinancialStr(row.cells?.[insRef.columns.status ?? ""]);
            if (status === "ins_expired" || status === "surrendered") continue;
            insuranceCount++;
            const prem = readFinancialNum(row.cells?.[insRef.columns.premium ?? ""]);
            const cycle = readFinancialStr(row.cells?.[insRef.columns.pay_cycle ?? ""]) || "year";
            if (prem > 0) {
                insuranceMonthCost += normalizeCycleCost(prem, cycle).monthly;
            }
        }
        insuranceMonthCost = Math.round(insuranceMonthCost * 100) / 100;
        if (insuranceMonthCost > 0) {
            budgetEntries.push({ date: `${monthPrefix}-01`, amount: insuranceMonthCost, category: "insurance" });
        }
    }

    let vehicleMonthCost = 0;
    const vehRef = dbRefs["vehicles"];
    const vehSlot = ledgerSlots.get("vehicles");
    if (vehRef?.avId && vehSlot?.res && !vehSlot.failed) {
        for (const row of vehSlot.res.rows ?? []) {
            for (const kind of ["fuelings", "chargings", "maintenance"] as const) {
                const list = getEntries<any>(rowLogs, vehRef.avId, row.itemID, kind);
                for (const entry of list) {
                    const d = String(entry?.date ?? "").trim();
                    if (!d || d.startsWith(monthPrefix)) {
                        const rawAmt = entry?.totalCost ?? entry?.amount ?? entry?.cost
                            ?? (typeof entry?.unitPrice === "number" && typeof entry?.quantity === "number" ? entry.unitPrice * entry.quantity : 0);
                        const amt = Number(rawAmt);
                        if (Number.isFinite(amt) && amt > 0) vehicleMonthCost += amt;
                    }
                }
            }
        }
        vehicleMonthCost = Math.round(vehicleMonthCost * 100) / 100;
        if (vehicleMonthCost > 0) {
            budgetEntries.push({ date: `${monthPrefix}-01`, amount: vehicleMonthCost, category: "vehicles" });
        }
    }

    let houseMonthCost = 0;
    const houseRef = dbRefs["house"];
    const houseSlot = ledgerSlots.get("house");
    if (houseRef?.avId && houseRef.columns && houseSlot?.res && !houseSlot.failed) {
        for (const row of houseSlot.res.rows ?? []) {
            const name = houseRef.columns.name ? readFinancialStr(row.cells?.[houseRef.columns.name]) : "";
            const note = houseRef.columns.note ? readFinancialStr(row.cells?.[houseRef.columns.note]) : "";
            let amt = houseRef.columns.amount ? readFinancialNum(row.cells?.[houseRef.columns.amount]) : 0;
            if (amt <= 0 && note) {
                amt = parseNoteCurrencyAmount(note);
            }
            if (amt > 0) {
                const cycle = readFinancialStr(row.cells?.[houseRef.columns.cycle ?? ""]);
                if (cycle) {
                    houseMonthCost += normalizeCycleCost(amt, cycle).monthly;
                } else {
                    const dateCell = (houseRef.columns.date ? row.cells?.[houseRef.columns.date] : undefined)
                        ?? (houseRef.columns.pay_day ? row.cells?.[houseRef.columns.pay_day] : undefined);
                    const d = readFinancialDateStr(dateCell);
                    if (!d || d.startsWith(monthPrefix)) houseMonthCost += amt;
                }
            }
            const meters = getEntries<MeterEntry>(rowLogs, houseRef.avId, row.itemID, "meters");
            if (meters.length > 0) {
                const tiers = getDefaultTiers(inferHouseUtilityType(name, note));
                for (const m of meters) {
                    const md = String(m?.date ?? "").trim();
                    if ((!md || md.startsWith(monthPrefix)) && typeof m.usage === "number" && Number.isFinite(m.usage) && m.usage > 0) {
                        houseMonthCost += calculateTieredCost(m.usage, tiers).totalCost;
                    }
                }
            }
        }
        houseMonthCost = Math.round(houseMonthCost * 100) / 100;
        if (houseMonthCost > 0) {
            budgetEntries.push({ date: `${monthPrefix}-01`, amount: houseMonthCost, category: "house" });
        }
    }

    let shoppingMonthCost = 0;
    const shopRef = dbRefs["shopping"];
    const shopSlot = ledgerSlots.get("shopping");
    if (shopRef?.avId && shopRef.columns && shopSlot?.res && !shopSlot.failed) {
        const cols = shopRef.columns;
        for (const row of shopSlot.res.rows ?? []) {
            if (nonExpenseSet.has(row.itemID)) continue;
            const note = cols.note ? readFinancialStr(row.cells?.[cols.note]) : "";
            if (/#不计收支|#不计消费|\[不计收支\]|\[不计消费\]|#押金垫付/.test(note)) continue;
            const gross = readFinancialNum(row.cells?.[cols.amount ?? ""]) || readFinancialNum(row.cells?.[cols.price ?? ""]);
            if (gross <= 0) continue;
            const d = readFinancialDateStr(row.cells?.[cols.date ?? ""]);
            if (d && !d.startsWith(monthPrefix)) continue;
            const retStatus = readFinancialStr(row.cells?.[cols.return_status ?? ""]);
            const rawRefund = readFinancialNum(row.cells?.[cols.refund_amount ?? ""]);
            const refund = retStatus === "refunded"
                ? (rawRefund > 0 ? Math.min(gross, rawRefund) : gross)
                : (rawRefund > 0 && retStatus === "returned" ? Math.min(gross, rawRefund) : 0);
            const net = Math.max(0, gross - refund);
            if (net > 0) {
                shoppingMonthCost += net;
                const cat = normalizeShoppingBudgetCategory(readFinancialStr(row.cells?.[cols.category ?? ""]));
                budgetEntries.push({ date: d || `${monthPrefix}-01`, amount: net, category: cat });
            }
        }
        shoppingMonthCost = Math.round(shoppingMonthCost * 100) / 100;
    }

    let favorsMonthIn = 0;
    let favorsMonthOut = 0;
    const favRef = dbRefs["favors"];
    const favSlot = ledgerSlots.get("favors");
    if (favRef?.avId && favRef.columns && favSlot?.res && !favSlot.failed) {
        const cols = favRef.columns;
        for (const row of favSlot.res.rows ?? []) {
            const amt = readFinancialNum(row.cells?.[cols.amount ?? ""]);
            if (amt <= 0) continue;
            const d = readFinancialDateStr(row.cells?.[cols.date ?? ""]);
            if (d && !d.startsWith(monthPrefix)) continue;
            const dir = readFinancialStr(row.cells?.[cols.direction ?? ""]);
            if (dir === "in") favorsMonthIn += amt;
            else favorsMonthOut += amt;
        }
        favorsMonthIn = Math.round(favorsMonthIn * 100) / 100;
        favorsMonthOut = Math.round(favorsMonthOut * 100) / 100;
    }

    const monthlyVehicleAndSubTotal = Math.round((vehicleMonthCost + subscriptionMonthCost) * 100) / 100;
    const householdMonthTotal = Math.round((vehicleMonthCost + houseMonthCost + subscriptionMonthCost + insuranceMonthCost + shoppingMonthCost) * 100) / 100;
    const budgetEvaluation = evaluateBudgetUsage(budgetEntries, plugin.settings?.budgetLimits ?? {}, monthPrefix);

    return {
        loaded: true,
        assetTotalAmount,
        assetCount,
        insuranceCount,
        vehicleMonthCost,
        houseMonthCost,
        shoppingMonthCost,
        favorsMonthIn,
        favorsMonthOut,
        subscriptionMonthCost,
        insuranceMonthCost,
        monthlyVehicleAndSubTotal,
        householdMonthTotal,
        budgetEvaluation,
        failedModules,
        unavailableModules,
    };
}

/** 格式化人民币金额（万级简化或千分位） */
export function formatCnyCompact(amount: number): string {
    if (!Number.isFinite(amount) || amount <= 0) return "¥0";
    if (amount >= 10000) {
        const wan = amount / 10000;
        return `¥${wan >= 100 ? Math.round(wan) : wan.toFixed(1)} 万`;
    }
    return `¥${Math.round(amount).toLocaleString("zh-CN")}`;
}

export interface OverviewQuickRepairPlan {
    moduleId: "favors" | "house";
    fields: Record<string, unknown>;
}

const FAVOR_QUICK_RE = /人情|随礼|礼金|份子|红包|回礼|送礼|请客|满月|乔迁|婚礼|压岁/;

/**
 * 首页「一键快捷记一笔 → 人情/维修」的严格 Schema 对位规划：
 * - 人情往来落 favors：只写入 FAVORS_SCHEMA 合法列（date / direction / amount / person）
 * - 居家维修落 house：只写入 HOUSE_SCHEMA 合法列（category / pay_day / note），绝不注入 date/amount 脏列
 */
export function buildOverviewQuickRepairPlan(
    rawTitle: string,
    validAmount: number | undefined,
    subText: string,
    today: string,
): OverviewQuickRepairPlan {
    const trimmedSub = subText.trim();
    if (FAVOR_QUICK_RE.test(rawTitle)) {
        return {
            moduleId: "favors",
            fields: {
                date: today,
                direction: "out",
                ...(validAmount !== undefined ? { amount: validAmount } : {}),
                ...(trimmedSub ? { person: trimmedSub } : {}),
            },
        };
    }
    const noteParts = [validAmount !== undefined ? `¥${validAmount}` : "", trimmedSub].filter(Boolean);
    return {
        moduleId: "house",
        fields: {
            category: "maintenance_h",
            pay_day: today,
            ...(noteParts.length > 0 ? { note: noteParts.join(" · ") } : {}),
        },
    };
}
