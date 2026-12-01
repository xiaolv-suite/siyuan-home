/**
 * 家庭分类月度预算限额配置弹窗（Wave 1 · S1）：
 * 激活 settings.budgetLimits 的可视化配置界面，支持常见生活分类预设与自定义分类限额，
 * 保存后即时驱动总览进度条与超支预警。
 */
import { escapeHtml, openModalShell } from "./modal-shell";
import { STANDARD_BUDGET_CATEGORIES } from "./household-finance";
import { saveSettings } from "./settings";

export function resolveBudgetCategoryLabel(category: string, t: (k: string) => string): string {
    const fieldKey = `field.category.opt.${category}`;
    const trans = t(fieldKey);
    if (trans !== fieldKey) return trans;
    const hit = STANDARD_BUDGET_CATEGORIES.find((c) => c.key === category);
    if (hit) {
        const isZh = /[\u3400-\u9fff]/.test(t("save"));
        return isZh ? hit.labelZh : hit.labelEn;
    }
    return category;
}

export interface OpenBudgetLimitConfigOptions {
    plugin: any;
    t: (k: string) => string;
    DialogCls: new (options: { title: string; content: string; width?: string }) => {
        element: HTMLElement;
        destroy: () => void;
    };
    showMessageFn: (msg: string, timeout?: number, type?: "info" | "error") => void;
    onSaved?: (nextLimits: Record<string, number>) => Promise<void> | void;
}

export function openBudgetLimitConfigDialog(opts: OpenBudgetLimitConfigOptions): void {
    if (typeof document === "undefined") return;
    const { plugin, t, DialogCls, showMessageFn, onSaved } = opts;

    if (plugin?.runtime?.guestModeActive) {
        showMessageFn(t("guest.writeBlocked"), 3500, "info");
        return;
    }

    const currentLimits: Record<string, number> = { ...(plugin?.settings?.budgetLimits ?? {}) };
    const knownKeys = new Set<string>(STANDARD_BUDGET_CATEGORIES.map((c) => c.key));
    const allKeys = [
        ...STANDARD_BUDGET_CATEGORIES.map((c) => c.key),
        ...Object.keys(currentLimits).filter((k) => !knownKeys.has(k)),
    ];

    const rowsHtml = allKeys.map((key) => {
        const label = resolveBudgetCategoryLabel(key, t);
        const val = currentLimits[key] > 0 ? String(currentLimits[key]) : "";
        return `
<div class="lv-dialog-row" style="gap:10px;padding:6px 0;border-bottom:1px solid var(--lv-line);">
    <label for="lv-budget-input-${escapeHtml(key)}" class="fn__flex-1" style="font-size:13px;font-weight:500;">${escapeHtml(label)}</label>
    <div style="display:flex;align-items:center;gap:4px;">
        <span class="lv-caption">¥</span>
        <input id="lv-budget-input-${escapeHtml(key)}" data-budget-cat="${escapeHtml(key)}"
            type="number" inputmode="decimal" min="0" step="100"
            class="b3-text-field lv-budget-input" style="width:120px;text-align:right;"
            placeholder="${escapeHtml(t("budget.unlimited"))}" value="${escapeHtml(val)}" />
    </div>
</div>`;
    }).join("");

    const shell = openModalShell({
        DialogCls,
        title: t("budget.configTitle"),
        bodyId: "lv-budget-config-body",
        body: `
<p class="lv-caption" style="margin:0 0 10px;">${escapeHtml(t("budget.configHint"))}</p>
<div id="lv-budget-rows">${rowsHtml}</div>
<div style="display:flex;gap:8px;align-items:center;margin-top:12px;margin-bottom:8px;flex-wrap:wrap;">
    <input id="lv-budget-custom-name" type="text" class="b3-text-field fn__flex-1" style="min-width:130px;"
        placeholder="${escapeHtml(t("budget.customNamePh"))}" aria-label="${escapeHtml(t("budget.customNamePh"))}" />
    <input id="lv-budget-custom-amt" type="number" inputmode="decimal" min="0" step="100" class="b3-text-field" style="width:110px;"
        placeholder="${escapeHtml(t("budget.customAmtPh"))}" aria-label="${escapeHtml(t("budget.customAmtPh"))}" />
    <button type="button" id="lv-budget-add-custom" class="b3-button b3-button--outline">${escapeHtml(t("add"))}</button>
</div>`,
        width: "min(480px, 94vw)",
        actions: [
            { id: "reset", label: escapeHtml(t("budget.clearAll")), kind: "text" },
            { id: "cancel", label: escapeHtml(t("cancel")), kind: "cancel" },
            { id: "save", label: escapeHtml(t("save")), kind: "primary" },
        ],
    });

    const rowsWrap = shell.body.querySelector<HTMLElement>("#lv-budget-rows");
    const customNameEl = shell.body.querySelector<HTMLInputElement>("#lv-budget-custom-name");
    const customAmtEl = shell.body.querySelector<HTMLInputElement>("#lv-budget-custom-amt");
    const addCustomBtn = shell.body.querySelector<HTMLButtonElement>("#lv-budget-add-custom");

    if (addCustomBtn && rowsWrap) {
        addCustomBtn.onclick = () => {
            const name = (customNameEl?.value ?? "").trim();
            const amt = Number((customAmtEl?.value ?? "").trim());
            if (!name) {
                customNameEl?.focus();
                return;
            }
            const existing = rowsWrap.querySelector<HTMLInputElement>(`[data-budget-cat="${CSS.escape ? CSS.escape(name) : name}"]`);
            if (existing) {
                if (Number.isFinite(amt) && amt > 0) existing.value = String(amt);
                existing.focus();
            } else {
                const row = document.createElement("div");
                row.className = "lv-dialog-row";
                row.style.cssText = "gap:10px;padding:6px 0;border-bottom:1px solid var(--lv-line);";
                const lbl = document.createElement("label");
                lbl.className = "fn__flex-1";
                lbl.style.cssText = "font-size:13px;font-weight:500;";
                lbl.textContent = name;
                const right = document.createElement("div");
                right.style.cssText = "display:flex;align-items:center;gap:4px;";
                const unit = document.createElement("span");
                unit.className = "lv-caption";
                unit.textContent = "¥";
                const inp = document.createElement("input");
                inp.type = "number";
                inp.inputMode = "decimal";
                inp.min = "0";
                inp.step = "100";
                inp.className = "b3-text-field lv-budget-input";
                inp.style.cssText = "width:120px;text-align:right;";
                inp.dataset.budgetCat = name;
                inp.setAttribute("aria-label", name);
                inp.value = Number.isFinite(amt) && amt > 0 ? String(amt) : "";
                right.append(unit, inp);
                row.append(lbl, right);
                rowsWrap.appendChild(row);
            }
            if (customNameEl) customNameEl.value = "";
            if (customAmtEl) customAmtEl.value = "";
        };
    }

    const resetBtn = shell.button("reset");
    if (resetBtn && rowsWrap) {
        resetBtn.onclick = () => {
            rowsWrap.querySelectorAll<HTMLInputElement>(".lv-budget-input").forEach((inp) => {
                inp.value = "";
            });
        };
    }

    const saveBtn = shell.button("save");
    if (saveBtn) {
        saveBtn.onclick = () => void shell.runBusy("save", async () => {
            const nextLimits: Record<string, number> = {};
            rowsWrap?.querySelectorAll<HTMLInputElement>(".lv-budget-input").forEach((inp) => {
                const cat = inp.dataset.budgetCat?.trim();
                const num = Number(inp.value.trim());
                if (cat && Number.isFinite(num) && num > 0) {
                    nextLimits[cat] = Math.round(num * 100) / 100;
                }
            });
            plugin.settings.budgetLimits = nextLimits;
            await saveSettings(plugin, plugin.settings);
            plugin.emitHubChanged?.();
            if (typeof window !== "undefined") {
                window.dispatchEvent(new CustomEvent("siyuan-home:settings-replaced", { detail: { plugin, settings: plugin.settings } }));
            }
            shell.close();
            showMessageFn(t("budget.saved"), 2500, "info");
            if (onSaved) await onSaved(nextLimits);
        });
    }
}
