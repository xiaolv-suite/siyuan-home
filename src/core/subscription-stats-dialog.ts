/**
 * T-P2-08：会员/订阅统计弹窗（懒分包 settings-dr 内）。
 * 从 subscriptions.ts 主包移出渲染逻辑以释放主包预算，并新增未来 12 个月现金流热力条。
 * 注意：本文件为新文件，按仓库静态守卫要求全部使用 DOM + textContent 构建，禁止 innerHTML 拼接。
 */
import { safeCopyText } from "@/libs/core/lv-window-bus";
import type { AvRow } from "@/core/siyuan";
import { calculateSubscriptionStats } from "./subscriptions";
import { projectSubscriptionCashflow } from "./subscription-cashflow";
import { formatAmount } from "./format";
import { bindDialogA11y } from "./dialog-a11y";

export interface SubscriptionStatsDialogOptions {
    rows: AvRow[];
    columns: Record<string, string>;
    t: (k: string) => string;
    DialogCls: new (options: { title: string; content: string; width?: string }) => { element: HTMLElement; destroy: () => void };
    showMessageFn: (message: string, timeout?: number, type?: "info" | "error") => void;
    /** 可注入参考日期（测试用）；默认当前本地日期 */
    now?: Date | string;
}

function makeEl<K extends keyof HTMLElementTagNameMap>(tag: K, className = "", text?: string): HTMLElementTagNameMap[K] {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function metricCard(label: string, value: string, note: string, valueClass: string): HTMLElement {
    const card = makeEl("div", "lv-metric-item");
    card.append(
        makeEl("span", "lv-caption", label),
        makeEl("b", `lv-num lv-metric-val ${valueClass}`.trim(), value),
        makeEl("span", "lv-caption", note),
    );
    return card;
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
        const empty = makeEl("div", "lv-caption lv-dialog-empty", t("ledger.subscriptionEmpty"));
        body.appendChild(empty);
        copyBtn.disabled = true;
        return;
    }

    const metrics = makeEl("div", "lv-metric-grid-3");
    metrics.append(
        metricCard(
            t("ledger.subscriptionMonthly"),
            `¥${formatAmount(stats.totalMonthlyCost)}`,
            t("ledger.subscriptionActiveCount").replace("${n}", String(stats.activeCount)),
            "lv-tx-accent",
        ),
        metricCard(
            t("ledger.subscriptionAnnual"),
            `¥${formatAmount(stats.totalAnnualCost)}`,
            t("ledger.subscriptionAnnualNote"),
            "lv-tx-warn",
        ),
        metricCard(
            t("ledger.subscriptionAutoRenew"),
            `${stats.autoRenewRate}%`,
            t("ledger.subscriptionAutoRenewCount").replace("${n}", String(stats.autoRenewCount)),
            "",
        ),
    );
    body.appendChild(metrics);

    // T-P2-08：未来 12 个月现金流热力条（按 next_pay 展开续费；纯只读投影）
    const heatSec = makeEl("section", "lv-sub-cashflow-heat");
    heatSec.setAttribute("data-testid", "subscription-cashflow-heat");

    const heatHead = makeEl("div");
    heatHead.style.display = "flex";
    heatHead.style.alignItems = "center";
    heatHead.style.justifyContent = "space-between";
    heatHead.style.gap = "8px";
    heatHead.style.marginBottom = "8px";
    heatHead.style.flexWrap = "wrap";
    const heatTitle = makeEl("span", "ft__on-surface lv-section-title", t("ledger.subscriptionHeatTitle"));
    heatTitle.style.margin = "0";
    const heatTotal = makeEl("span", "lv-caption");
    heatTotal.append(makeEl("b", "lv-num", t("ledger.subscriptionHeatTotal").replace("${amount}", formatAmount(heat.total))));
    heatHead.append(heatTitle, heatTotal);

    const strip = makeEl("div");
    strip.setAttribute("role", "list");
    strip.setAttribute("aria-label", t("ledger.subscriptionHeatTitle"));
    strip.style.display = "grid";
    strip.style.gridTemplateColumns = "repeat(12,minmax(0,1fr))";
    strip.style.gap = "4px";
    strip.style.alignItems = "end";

    for (const cell of heat.cells) {
        const cellEl = makeEl("div");
        cellEl.setAttribute("role", "listitem");
        const amountText = cell.amount > 0 ? `¥${formatAmount(cell.amount)}` : "—";
        const title = `${cell.month} · ¥${formatAmount(cell.amount)} · ${cell.count}${t("ledger.subscriptionItemUnit")}`;
        cellEl.title = title;
        cellEl.setAttribute("aria-label", title);
        cellEl.setAttribute("data-month", cell.month);
        cellEl.setAttribute("data-level", String(cell.intensity));
        cellEl.style.display = "flex";
        cellEl.style.flexDirection = "column";
        cellEl.style.alignItems = "center";
        cellEl.style.gap = "3px";
        cellEl.style.minWidth = "0";

        const bar = makeEl("span");
        const alpha = cell.intensity === 0 ? 0 : 0.14 + cell.intensity * 0.19;
        bar.style.display = "block";
        bar.style.width = "100%";
        bar.style.maxWidth = "28px";
        bar.style.height = `${10 + cell.intensity * 9}px`;
        bar.style.borderRadius = "4px";
        bar.style.background = cell.intensity === 0 ? "var(--b3-theme-background)" : `rgba(239, 68, 68, ${alpha.toFixed(2)})`;

        const monthLabel = makeEl("span", "lv-caption", String(cell.monthNumber));
        monthLabel.style.fontSize = "12px";
        monthLabel.style.lineHeight = "1";
        const amountLabel = makeEl("span", "lv-caption", amountText);
        amountLabel.style.fontSize = "12px";
        amountLabel.style.lineHeight = "1.2";
        amountLabel.style.maxWidth = "100%";
        amountLabel.style.overflow = "hidden";
        amountLabel.style.textOverflow = "ellipsis";
        amountLabel.style.whiteSpace = "nowrap";

        cellEl.append(bar, monthLabel, amountLabel);
        strip.appendChild(cellEl);
    }

    const heatHint = makeEl("div", "lv-caption", t("ledger.subscriptionHeatHint"));
    heatHint.style.marginTop = "6px";
    heatHint.style.fontSize = "12px";
    heatSec.append(heatHead, strip, heatHint);
    body.appendChild(heatSec);

    if (stats.categoryBreakdown.length > 0) {
        const sec = makeEl("div");
        sec.append(makeEl("div", "ft__on-surface lv-section-title", t("ledger.subscriptionCount").replace("${n}", String(stats.activeCount))));

        const list = makeEl("div", "fn__flex-column");
        for (const c of stats.categoryBreakdown) {
            const item = makeEl("div", "lv-favor-person-row");
            const catLabel = t(`field.category.opt.${c.category}`) !== `field.category.opt.${c.category}` ? t(`field.category.opt.${c.category}`) : c.category;
            const left = makeEl("span");
            left.style.fontWeight = "500";
            left.append(
                makeEl("span", "", `${catLabel} `),
                makeEl("span", "lv-caption", `(${c.count}${t("ledger.subscriptionItemUnit")})`),
            );
            const right = makeEl("span");
            right.append(
                makeEl("b", "lv-num", `¥${formatAmount(c.monthlyCost)}`),
                makeEl("span", "lv-caption", `${t("ledger.subscriptionPerMonthShort")} (${t("ledger.subscriptionAnnualInline").replace("${amount}", formatAmount(c.annualCost))})`),
            );
            item.append(left, right);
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
