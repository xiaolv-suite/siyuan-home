/**
 * 支出趋势、家庭全口径对账与分类预算限额分析对话框（315波 + Wave 1 S1）：
 * 聚合跨台账支出、分析月度环比/年度预测、比对分类月度预算限额，
 * 集中展示进度条、超支预警与预算配置入口。
 */

import { safeCopyText } from "@/libs/core/lv-window-bus";
import { calculateExpenseTrend, formatExpenseTrendReport, calculateFixedVsVariable, type ExpenseEntry } from "./expense-trend";
import { evaluateBudgetUsage, formatBudgetLimitReport, type BudgetEvaluationResult } from "./budget-limit";
import { collectHouseholdFinanceReport, type HouseholdReconciliationReport } from "./household-finance";
import { openBudgetLimitConfigDialog, resolveBudgetCategoryLabel } from "./budget-dialog";
import { formatAmount } from "./format";
import { uiIcon } from "@/ui/icons";
import { escapeHtml, openModalShell } from "./modal-shell";

export interface ExpenseDialogOptions {
    entries: ExpenseEntry[];
    budgetLimits?: Record<string, number>;
    plugin?: any;
    t: (k: string) => string;
    DialogCls: new (options: { title: string; content: string; width?: string }) => {
        element: HTMLElement;
        destroy: () => void;
    };
    showMessageFn: (message: string, timeout?: number, type?: "info" | "error") => void;
}

function renderBudgetBarsHtml(budgetRes: BudgetEvaluationResult, t: (k: string) => string): string {
    const withLimit = budgetRes.categories.filter((c) => c.limit > 0);
    if (withLimit.length === 0) {
        return `<div class="lv-caption" style="padding:8px 0;color:var(--lv-tx-3);">${escapeHtml(t("budget.notConfiguredHint"))}</div>`;
    }
    const itemsHtml = withLimit.map((c) => {
        const label = resolveBudgetCategoryLabel(c.category, t);
        const pct = Math.min(100, Math.round(c.ratio * 100));
        const rawPct = Math.round(c.ratio * 100);
        const badgeCls = c.status === "exceeded" ? "red" : c.status === "warning" ? "orange" : "green";
        const badgeTxt = c.status === "exceeded"
            ? `${t("budget.exceeded")} +¥${formatAmount(c.overflow)}`
            : c.status === "warning"
                ? `${t("budget.warning")} ${rawPct}%`
                : `${rawPct}%`;
        const fillColor = c.status === "exceeded"
            ? "var(--lv-danger)"
            : c.status === "warning"
                ? "var(--lv-warn)"
                : "var(--lv-accent)";
        return `
<div class="lv-spend-item" style="margin-bottom:8px;">
    <div class="lv-spend-row">
        <span>${escapeHtml(label)} <span class="lv-badge ${badgeCls}" style="margin-left:4px;">${escapeHtml(badgeTxt)}</span></span>
        <b>¥${formatAmount(c.spent)} / ¥${formatAmount(c.limit)}</b>
    </div>
    <div class="lv-bar-track">
        <div class="lv-bar-fill" style="width:${pct}%;background:${fillColor};"></div>
    </div>
</div>`;
    }).join("");

    return `
<div style="margin-bottom:12px;padding:10px 12px;border:1px solid var(--lv-line);border-radius:var(--lv-r-card);background:var(--lv-rail);">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap;">
        <b style="font-size:13px;">${escapeHtml(t("budget.monthProgressTitle").replace("${m}", budgetRes.month))}</b>
        <span class="lv-caption">¥${formatAmount(budgetRes.totalSpent)} / ¥${formatAmount(budgetRes.totalLimit)} (${Math.round(budgetRes.overallRatio * 100)}%)</span>
    </div>
    ${itemsHtml}
</div>`;
}

export function openExpenseTrendDialog(opts: ExpenseDialogOptions): void {
    const { entries, plugin, t, DialogCls, showMessageFn } = opts;
    let currentLimits: Record<string, number> = { ...(plugin?.settings?.budgetLimits ?? opts.budgetLimits ?? {}) };

    const trendReport = calculateExpenseTrend(entries);
    const fixedVsVar = calculateFixedVsVariable(entries);
    const trendText = formatExpenseTrendReport(trendReport, "元", fixedVsVar);
    const catLabel = (c: string) => resolveBudgetCategoryLabel(c, t);

    const buildBodyAndReport = () => {
        const hasBudgetLimits = Object.keys(currentLimits).some((k) => Number(currentLimits[k]) > 0);
        const budgetRes = evaluateBudgetUsage(entries, currentLimits);
        const fullReportText = hasBudgetLimits
            ? `${trendText}\n\n${formatBudgetLimitReport(budgetRes, catLabel)}`
            : trendText;
        const html = `${renderBudgetBarsHtml(budgetRes, t)}<pre class="lv-report-pre">${escapeHtml(fullReportText)}</pre>`;
        return { html, fullReportText };
    };

    const initial = buildBodyAndReport();
    const shell = openModalShell({
        DialogCls,
        title: t("ledger.expenseTrendTitle"),
        bodyId: "lv-expense-body",
        body: initial.html,
        width: "min(600px, 94vw)",
        actions: [
            ...(plugin ? [{ id: "budget", label: escapeHtml(t("budget.configBtn")), kind: "outline" as const }] : []),
            { id: "close", label: escapeHtml(t("close")), kind: "cancel" },
            { id: "copy", label: `${uiIcon("copy", "", 13)} ${escapeHtml(t("ledger.copyExpenseReport") || "复制支出分析")}`, kind: "primary" },
        ],
    });

    let activeText = initial.fullReportText;
    const bodyEl = shell.body;

    const budgetBtn = shell.button("budget");
    if (budgetBtn && plugin) {
        budgetBtn.onclick = () => {
            openBudgetLimitConfigDialog({
                plugin,
                t,
                DialogCls,
                showMessageFn,
                onSaved: (nextLimits) => {
                    currentLimits = { ...nextLimits };
                    const next = buildBodyAndReport();
                    activeText = next.fullReportText;
                    if (bodyEl) bodyEl.innerHTML = next.html;
                },
            });
        };
    }

    const copyBtn = shell.button("copy");
    if (copyBtn) {
        copyBtn.onclick = () => void shell.runBusy("copy", async () => {
            try {
                if (!(await safeCopyText(activeText))) throw new Error("clipboard unavailable");
                showMessageFn(t("overview.lifeIndexCopied"), 2500, "info");
            } catch {
                showMessageFn(t("ledger.copyAsImageFail"), 4000, "error");
            }
        });
    }
}

export interface HouseholdReconciliationModalOptions {
    plugin: any;
    t: (k: string) => string;
    DialogCls: new (options: { title: string; content: string; width?: string }) => {
        element: HTMLElement;
        destroy: () => void;
    };
    showMessageFn: (message: string, timeout?: number, type?: "info" | "error") => void;
    onUpdated?: () => void;
}

/**
 * 家庭全口径月度/年度对账与预算执行弹窗（跨全部生活台账）
 */
export async function openHouseholdReconciliationDialog(opts: HouseholdReconciliationModalOptions): Promise<void> {
    const { plugin, t, DialogCls, showMessageFn, onUpdated } = opts;
    if (plugin?.runtime?.guestModeActive) {
        showMessageFn(t("guest.writeBlocked"), 3500, "info");
        return;
    }

    let includeFavors = false;
    let report: HouseholdReconciliationReport = await collectHouseholdFinanceReport(plugin, { includeFavors });

    const renderContent = (): { html: string; textReport: string } => {
        const limits = plugin?.settings?.budgetLimits ?? {};
        const budgetRes = evaluateBudgetUsage(report.entries, limits, report.targetMonth);
        const trendRes = calculateExpenseTrend(report.entries);

        const sourceRows = report.bySource.length > 0
            ? report.bySource.map((s) => `
<div class="lv-dialog-row" style="padding:5px 0;border-bottom:1px solid var(--lv-line);">
    <span>${escapeHtml(s.label)} <span class="lv-caption">(${s.count} 笔 · ${s.ratioPct}%)</span>${s.refundDeduction > 0 ? ` <span class="lv-badge green">已扣退款 ¥${formatAmount(s.refundDeduction)}</span>` : ""}</span>
    <b class="lv-num">¥${formatAmount(s.netTotal)}</b>
</div>`).join("")
            : `<div class="lv-caption" style="padding:8px 0;">${escapeHtml(t("budget.noMonthData"))}</div>`;

        const catRows = report.byCategory.slice(0, 8).map((c) => `
<span class="lv-badge gray">${escapeHtml(resolveBudgetCategoryLabel(c.category, t))} ¥${formatAmount(c.amount)} (${c.ratioPct}%)</span>`).join(" ");

        const favorsCard = `
<div style="margin-top:10px;margin-bottom:8px;padding:8px 12px;border:1px solid var(--lv-line);border-radius:var(--lv-r-2);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
    <div>
        <b style="font-size:12.5px;">${escapeHtml(t("budget.favorsSeparateTitle"))}</b>
        <div class="lv-caption">${escapeHtml(report.targetMonth)}：收礼 ¥${formatAmount(report.favorsMonthIn)} · 随礼 ¥${formatAmount(report.favorsMonthOut)}（${escapeHtml(report.targetYear)}年净往来 ¥${formatAmount(report.favorsYearIn - report.favorsYearOut)}）</div>
    </div>
    <label style="display:inline-flex;align-items:center;gap:6px;font-size:12px;cursor:pointer;">
        <input id="lv-recon-include-favors" type="checkbox" class="b3-switch" ${includeFavors ? "checked" : ""} />
        <span>${escapeHtml(t("budget.includeFavors"))}</span>
    </label>
</div>`;

        const html = `
<div class="lv-metric-grid-4" style="margin-bottom:10px;">
    <div class="lv-metric-item"><span class="lv-caption">${escapeHtml(t("budget.monthNetSpend"))}</span><b class="lv-num lv-metric-val">¥${formatAmount(report.monthTotal)}</b><span class="lv-caption">${escapeHtml(report.targetMonth)}</span></div>
    <div class="lv-metric-item"><span class="lv-caption">${escapeHtml(t("budget.yearNetSpend"))}</span><b class="lv-num lv-metric-val">¥${formatAmount(report.yearTotal)}</b><span class="lv-caption">${escapeHtml(report.targetYear)} 年</span></div>
    <div class="lv-metric-item"><span class="lv-caption">${escapeHtml(t("budget.refundDeducted"))}</span><b class="lv-num lv-metric-val">¥${formatAmount(report.monthRefundDeduction)}</b><span class="lv-caption">自动冲减</span></div>
    <div class="lv-metric-item"><span class="lv-caption">${escapeHtml(t("budget.yearlyForecast"))}</span><b class="lv-num lv-metric-val">¥${formatAmount(trendRes.yearlyForecast)}</b><span class="lv-caption">近3月推算</span></div>
</div>
<div class="lv-caption" style="margin-bottom:10px;padding:6px 10px;border-radius:var(--lv-r-1);background:var(--lv-surface-2);color:var(--lv-tx-2);">${escapeHtml(report.basisSummary)}</div>
${renderBudgetBarsHtml(budgetRes, t)}
<div style="margin-bottom:10px;">
    <div class="lv-dialog-sec-head">${escapeHtml(t("budget.sourceBreakdownTitle"))}</div>
    ${sourceRows}
</div>
${catRows ? `<div style="margin-bottom:10px;"><div class="lv-dialog-sec-head">${escapeHtml(t("budget.categoryShareTitle"))}</div><div style="display:flex;gap:6px;flex-wrap:wrap;">${catRows}</div></div>` : ""}
${favorsCard}`;

        const textLines = [
            `📊 家庭全口径财务对账（${report.targetMonth}）`,
            report.basisSummary,
            `本月净支出：¥${formatAmount(report.monthTotal)}（毛支出 ¥${formatAmount(report.monthGrossTotal)}，已扣退款 ¥${formatAmount(report.monthRefundDeduction)}）`,
            `本年累计净支出：¥${formatAmount(report.yearTotal)}`,
            `人情往来（${report.targetMonth}）：收礼 ¥${formatAmount(report.favorsMonthIn)} · 随礼 ¥${formatAmount(report.favorsMonthOut)}`,
            "",
            "来源明细：",
            ...report.bySource.map((s) => `  • ${s.label}：¥${formatAmount(s.netTotal)}（${s.count} 笔，${s.ratioPct}%）`),
        ];
        if (Object.keys(limits).some((k) => Number(limits[k]) > 0)) {
            textLines.push("", formatBudgetLimitReport(budgetRes, (c) => resolveBudgetCategoryLabel(c, t)));
        }

        return { html, textReport: textLines.join("\n") };
    };

    const initial = renderContent();
    const shell = openModalShell({
        DialogCls,
        title: t("budget.reconciliationTitle"),
        bodyId: "lv-household-recon-body",
        body: initial.html,
        width: "min(640px, 95vw)",
        actions: [
            { id: "budget", label: escapeHtml(t("budget.configBtn")), kind: "outline" },
            { id: "close", label: escapeHtml(t("close")), kind: "cancel" },
            { id: "copy", label: `${uiIcon("copy", "", 13)} ${escapeHtml(t("ledger.copyExpenseReport") || "复制对账单")}`, kind: "primary" },
        ],
    });

    let activeText = initial.textReport;
    const bodyEl = shell.body;

    const bindToggles = () => {
        const favToggle = shell.body.querySelector<HTMLInputElement>("#lv-recon-include-favors");
        if (favToggle) {
            favToggle.onchange = async () => {
                includeFavors = favToggle.checked;
                report = await collectHouseholdFinanceReport(plugin, { includeFavors });
                const next = renderContent();
                activeText = next.textReport;
                if (bodyEl) bodyEl.innerHTML = next.html;
                bindToggles();
            };
        }
    };
    bindToggles();

    const budgetBtn = shell.button("budget");
    if (budgetBtn) {
        budgetBtn.onclick = () => {
            openBudgetLimitConfigDialog({
                plugin,
                t,
                DialogCls,
                showMessageFn,
                onSaved: () => {
                    const next = renderContent();
                    activeText = next.textReport;
                    if (bodyEl) bodyEl.innerHTML = next.html;
                    bindToggles();
                    onUpdated?.();
                },
            });
        };
    }

    const copyBtn = shell.button("copy");
    if (copyBtn) {
        copyBtn.onclick = () => void shell.runBusy("copy", async () => {
            try {
                if (!(await safeCopyText(activeText))) throw new Error("clipboard unavailable");
                showMessageFn(t("overview.lifeIndexCopied"), 2500, "info");
            } catch {
                showMessageFn(t("ledger.copyAsImageFail"), 4000, "error");
            }
        });
    }
}
