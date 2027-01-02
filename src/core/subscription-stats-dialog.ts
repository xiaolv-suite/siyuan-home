/**
 * T-P2-08：会员/订阅统计弹窗（懒分包 settings-dr 内）。
 * 从 subscriptions.ts 主包移出渲染逻辑以释放主包预算，并新增未来 12 个月现金流热力条。
 */
import { safeCopyText } from "@/libs/core/lv-window-bus";
import type { AvRow } from "@/core/siyuan";
import { calculateSubscriptionStats } from "./subscriptions";
import { projectSubscriptionCashflow } from "./subscription-cashflow";
import { formatAmount } from "./format";
import { bindDialogA11y } from "./dialog-a11y";
import { escapeHtml as esc } from "./modal-shell";

export interface SubscriptionStatsDialogOptions {
    rows: AvRow[];
    columns: Record<string, string>;
    t: (k: string) => string;
    DialogCls: new (options: { title: string; content: string; width?: string }) => { element: HTMLElement; destroy: () => void };
    showMessageFn: (message: string, timeout?: number, type?: "info" | "error") => void;
    /** 可注入参考日期（测试用）；默认当前本地日期 */
    now?: Date | string;
}

export function openSubscriptionStatsDialog(options: SubscriptionStatsDialogOptions): void {
    const { rows, columns, t, DialogCls, showMessageFn } = options;

    const stats = calculateSubscriptionStats(rows, columns, t);
    const heat = projectSubscriptionCashflow(rows, columns, { now: options.now, months: 12 });

    const dlg = new DialogCls({
        title: t("ledger.subscriptionStats"),
        content: `<div class="b3-dialog__content lv-dialog-scroll-body" id="lv-sub-stats-body"></div>
<div class="b3-dialog__action"><button class="b3-button b3-button--cancel" id="lv-sub-stats-close">${t("close")}</button><button class="b3-button" id="lv-sub-stats-copy">${t("ledger.subscriptionCopy")}</button></div>`,
        width: "min(560px, 94vw)",
    });

    const body = dlg.element.querySelector("#lv-sub-stats-body") as HTMLElement;
    const copyBtn = dlg.element.querySelector("#lv-sub-stats-copy") as HTMLButtonElement;
    (dlg.element.querySelector("#lv-sub-stats-close") as HTMLButtonElement).onclick = () => dlg.destroy();
    bindDialogA11y({ dlg });

    if (stats.activeCount === 0) {
        const empty = document.createElement("div");
        empty.className = "lv-caption lv-dialog-empty";
        empty.textContent = t("ledger.subscriptionEmpty");
        body.appendChild(empty);
        copyBtn.disabled = true;
        return;
    }

    const metrics = document.createElement("div");
    metrics.className = "lv-metric-grid-3";

    const mCard = document.createElement("div");
    mCard.className = "lv-metric-item";
    mCard.innerHTML = `<span class="lv-caption">${t("ledger.subscriptionMonthly")}</span><b class="lv-num lv-metric-val lv-tx-accent">¥${formatAmount(stats.totalMonthlyCost)}</b><span class="lv-caption">${t("ledger.subscriptionActiveCount").replace("${n}", String(stats.activeCount))}</span>`;

    const aCard = document.createElement("div");
    aCard.className = "lv-metric-item";
    aCard.innerHTML = `<span class="lv-caption">${t("ledger.subscriptionAnnual")}</span><b class="lv-num lv-metric-val lv-tx-warn">¥${formatAmount(stats.totalAnnualCost)}</b><span class="lv-caption">${t("ledger.subscriptionAnnualNote")}</span>`;

    const rCard = document.createElement("div");
    rCard.className = "lv-metric-item";
    rCard.innerHTML = `<span class="lv-caption">${t("ledger.subscriptionAutoRenew")}</span><b class="lv-num lv-metric-val">${stats.autoRenewRate}%</b><span class="lv-caption">${t("ledger.subscriptionAutoRenewCount").replace("${n}", String(stats.autoRenewCount))}</span>`;

    metrics.append(mCard, aCard, rCard);
    body.appendChild(metrics);

    // T-P2-08：未来 12 个月现金流热力条（按 next_pay 展开续费；纯只读投影）
    const heatSec = document.createElement("section");
    heatSec.className = "lv-sub-cashflow-heat";
    heatSec.setAttribute("data-testid", "subscription-cashflow-heat");
    const cellHtml = heat.cells.map((cell) => {
        const alpha = cell.intensity === 0 ? 0 : 0.14 + cell.intensity * 0.19;
        const barBg = cell.intensity === 0 ? "var(--b3-theme-background)" : `rgba(239, 68, 68, ${alpha.toFixed(2)})`;
        const barHeight = 10 + cell.intensity * 9;
        const amountText = cell.amount > 0 ? `¥${esc(formatAmount(cell.amount))}` : "—";
        const title = `${esc(cell.month)} · ¥${esc(formatAmount(cell.amount))} · ${cell.count}${esc(t("ledger.subscriptionItemUnit"))}`;
        return `<div role="listitem" title="${title}" aria-label="${title}" data-month="${esc(cell.month)}" data-level="${cell.intensity}" style="display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;">
<span style="display:block;width:100%;max-width:28px;height:${barHeight}px;border-radius:4px;background:${barBg};"></span>
<span class="lv-caption" style="font-size:10px;line-height:1;">${cell.monthNumber}</span>
<span class="lv-caption" style="font-size:9px;line-height:1.2;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${amountText}</span>
</div>`;
    }).join("");
    heatSec.innerHTML = `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;flex-wrap:wrap;">
<span class="ft__on-surface lv-section-title" style="margin:0;">${esc(t("ledger.subscriptionHeatTitle"))}</span>
<span class="lv-caption"><b class="lv-num">${esc(t("ledger.subscriptionHeatTotal").replace("${amount}", formatAmount(heat.total)))}</b></span>
</div>
<div role="list" aria-label="${esc(t("ledger.subscriptionHeatTitle"))}" style="display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:4px;align-items:end;">${cellHtml}</div>
<div class="lv-caption" style="margin-top:6px;font-size:11px;">${esc(t("ledger.subscriptionHeatHint"))}</div>`;
    body.appendChild(heatSec);

    if (stats.categoryBreakdown.length > 0) {
        const sec = document.createElement("div");
        sec.innerHTML = `<div class="ft__on-surface lv-section-title">${t("ledger.subscriptionCount").replace("${n}", String(stats.activeCount))}</div>`;

        const list = document.createElement("div");
        list.className = "fn__flex-column";

        for (const c of stats.categoryBreakdown) {
            const item = document.createElement("div");
            item.className = "lv-favor-person-row";
            const catLabel = t(`field.category.opt.${c.category}`) !== `field.category.opt.${c.category}` ? t(`field.category.opt.${c.category}`) : c.category;
            item.innerHTML = `<span style="font-weight:500">${esc(catLabel)} <span class="lv-caption">(${c.count}${t("ledger.subscriptionItemUnit")})</span></span><span><b class="lv-num">¥${formatAmount(c.monthlyCost)}</b><span class="lv-caption">${t("ledger.subscriptionPerMonthShort")} (${t("ledger.subscriptionAnnualInline").replace("${amount}", formatAmount(c.annualCost))})</span></span>`;
            list.appendChild(item);
        }
        sec.appendChild(list);
        body.appendChild(sec);
    }

    copyBtn.onclick = async () => {
        const lines = [
            t("ledger.subscriptionCopyTitle"),
            t("ledger.subscriptionCopySummary")
                .replace("${monthly}", formatAmount(stats.totalMonthlyCost))
                .replace("${annual}", formatAmount(stats.totalAnnualCost)),
            t("ledger.subscriptionCopyCounts")
                .replace("${count}", String(stats.activeCount))
                .replace("${renew}", String(stats.autoRenewCount))
                .replace("${rate}", String(stats.autoRenewRate)),
            t("ledger.subscriptionCopyHeat").replace("${total}", formatAmount(heat.total)),
        ];
        for (const it of stats.items) {
            lines.push(t("ledger.subscriptionCopyItem")
                .replace("${name}", it.name)
                .replace("${amount}", String(it.rawAmount))
                .replace("${cycle}", it.cycle)
                .replace("${monthly}", formatAmount(it.monthlyCost)));
        }
        try {
            if (!(await safeCopyText(lines.join("\n")))) throw new Error("clipboard unavailable");
            showMessageFn(t("ledger.subscriptionCopied"), 2500, "info");
        } catch {
            showMessageFn(t("ledger.copyAsImageFail"), 4000, "error");
        }
    };
}
