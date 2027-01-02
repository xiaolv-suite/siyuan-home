/**
 * T-P2-02 B1 local integration bridge (runs inside the repo's existing lazy chunk).
 * Consumes projected lv-kit primitives only; never imported by the main entry.
 */
import { installLvPrivacyShield, isLvPrivacyShieldOn, setLvPrivacyShield } from "./core/lv-privacy-shield";
import { loadLvCalmPrefs, updateLvCalmPrefs } from "./core/lv-calm-prefs";
import { claimLvFirstRunQuietSlot } from "./core/lv-first-run-quiet";
import { advanceLvSoftLandingSession, buildLvSoftLandingPlan, createLvSoftLandingSession, detectLvSoftLanding } from "./core/lv-soft-landing";
import { mountLvSettingsSearch, type LvSettingsSearchController, type LvSettingsSearchEntry } from "./core/lv-settings-search";

export interface CalmGateBridgeOptions {
    source: string;
    rootSelectors?: readonly string[];
    settingsSelectors?: readonly string[];
}

const STYLE_ID = "lv-calm-gate-bridge-style";
const BRIDGE_CSS = [
    ".lv-calm-gate-settings{display:flex;flex-direction:column;gap:8px;padding:10px 12px;margin:0 0 10px;border:1px solid var(--b3-border-color,#dededb);border-radius:8px;background:var(--b3-theme-surface,#f7f7f6);color:var(--b3-theme-on-background,#202124);font-family:var(--b3-font-family,inherit);font-size:13px;}",
    ".lv-calm-gate-settings__title{font-weight:600;font-size:13px;opacity:.92;}",
    ".lv-calm-gate-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-height:34px;}",
    ".lv-calm-gate-row__label{flex:1 1 150px;min-width:0;}",
    ".lv-calm-gate-row select,.lv-calm-gate-row input[type=time],.lv-calm-gate-row input[type=date],.lv-calm-gate-row input[type=number]{min-height:30px;border:1px solid var(--b3-border-color,#dededb);border-radius:6px;background:var(--b3-theme-background,#fff);color:inherit;font:inherit;padding:2px 6px;}",
    ".lv-calm-gate-row input[type=checkbox]{width:16px;height:16px;}",
    ".lv-calm-gate-modal{position:" + "fixed;inset:0;z-index:var(--lv-z-modal, 1200);display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,.34);box-sizing:border-box;}",
    ".lv-calm-gate-modal__panel{width:min(460px,100%);max-height:min(78vh,560px);overflow:auto;padding:16px;border-radius:12px;background:var(--b3-theme-background,#fff);color:var(--b3-theme-on-background,#202124);box-shadow:0 12px 40px rgba(0,0,0,.18);font-family:var(--b3-font-family,inherit);font-size:13px;line-height:1.55;box-sizing:border-box;}",
    ".lv-calm-gate-modal__title{font-size:15px;font-weight:700;margin:0 0 6px;}",
    ".lv-calm-gate-modal__desc{margin:0 0 12px;opacity:.78;}",
    ".lv-calm-gate-modal__steps{display:flex;flex-direction:column;gap:4px;margin:0 0 12px;padding:0;list-style:none;font-size:12px;opacity:.82;}",
    ".lv-calm-gate-modal__actions{display:flex;flex-wrap:wrap;gap:8px;}",
    ".lv-calm-gate-modal__btn{min-height:36px;padding:6px 12px;border:1px solid var(--b3-border-color,#dededb);border-radius:8px;background:var(--b3-theme-surface,#f7f7f6);color:inherit;font:inherit;cursor:pointer;}",
    ".lv-calm-gate-modal__btn--primary{border-color:var(--b3-theme-primary,#3575f0);}",
    "@media (pointer:coarse){.lv-calm-gate-row{min-height:44px;}.lv-calm-gate-modal__btn{min-height:44px;}}",
].join("");

let mountedCleanup: (() => void) | null = null;

function ensureStyle(doc: Document): void {
    if (doc.getElementById(STYLE_ID)) return;
    const style = doc.createElement("style");
    style.id = STYLE_ID;
    style.textContent = BRIDGE_CSS;
    (doc.head || doc.documentElement || doc.body)?.appendChild(style);
}

function storageGet(key: string): string {
    try {
        return typeof localStorage !== "undefined" ? localStorage.getItem(key) ?? "" : "";
    } catch {
        return "";
    }
}

function storageSet(key: string, value: string): void {
    try {
        if (typeof localStorage !== "undefined") localStorage.setItem(key, value);
    } catch {
        /* ignore */
    }
}

function makeCheckbox(doc: Document, id: string, labelText: string, checked: boolean, onChange: (checked: boolean) => void): HTMLElement {
    const row = doc.createElement("label");
    row.className = "lv-calm-gate-row";
    row.setAttribute("data-lv-calm-gate-row", id);
    const input = doc.createElement("input");
    input.type = "checkbox";
    input.checked = checked;
    input.addEventListener("change", () => onChange(Boolean(input.checked)));
    const label = doc.createElement("span");
    label.className = "lv-calm-gate-row__label";
    label.textContent = labelText;
    row.append(input, label);
    return row;
}

function makeTimeRow(doc: Document, id: string, labelText: string, type: "time" | "date", value: string, onChange: (value: string) => void): HTMLElement {
    const row = doc.createElement("label");
    row.className = "lv-calm-gate-row";
    row.setAttribute("data-lv-calm-gate-row", id);
    const label = doc.createElement("span");
    label.className = "lv-calm-gate-row__label";
    label.textContent = labelText;
    const input = doc.createElement("input");
    input.type = type;
    input.value = value;
    input.addEventListener("change", () => onChange(input.value));
    row.append(label, input);
    return row;
}

function createCalmSettingsSection(doc: Document, source: string): HTMLElement {
    const section = doc.createElement("section");
    section.className = "lv-calm-gate-settings";
    section.setAttribute("data-lv-calm-gate-settings", "1");
    const title = doc.createElement("div");
    title.className = "lv-calm-gate-settings__title";
    title.textContent = "\u603b\u95f8 \u00b7 \u9690\u79c1\u4e0e\u5b89\u9759";
    section.appendChild(title);

    const current = loadLvCalmPrefs();
    section.appendChild(makeCheckbox(doc, "calm-privacy-shield", "\u6295\u5c4f\u9690\u79c1\u76fe\uff08\u2325\u21e7\u2318P\uff09", isLvPrivacyShieldOn(), (checked) => {
        setLvPrivacyShield(checked, { source });
    }));
    section.appendChild(makeCheckbox(doc, "calm-week-start", "\u5468\u9996\u65e5\u4e3a\u5468\u4e00", current.weekStartsOn === 1, (checked) => {
        updateLvCalmPrefs({ weekStartsOn: checked ? 1 : 0 });
    }));
    section.appendChild(makeCheckbox(doc, "calm-late-night", "\u6df1\u591c\u7ffb\u7bc7\uff080\u20134 \u70b9\u5f52\u524d\u4e00\u65e5\uff09", current.lateNight.enabled && current.lateNight.carryOver, (checked) => {
        const latest = loadLvCalmPrefs();
        updateLvCalmPrefs({ lateNight: { ...latest.lateNight, enabled: checked, carryOver: checked } });
    }));
    section.appendChild(makeCheckbox(doc, "calm-quiet-hours", "\u591c\u95f4\u514d\u6253\u6270\u65f6\u6bb5", current.quietHours.enabled, (checked) => {
        const latest = loadLvCalmPrefs();
        updateLvCalmPrefs({ quietHours: { ...latest.quietHours, enabled: checked } });
    }));
    section.appendChild(makeTimeRow(doc, "calm-quiet-start", "\u514d\u6253\u6270\u5f00\u59cb", "time", current.quietHours.start, (value) => {
        const latest = loadLvCalmPrefs();
        updateLvCalmPrefs({ quietHours: { ...latest.quietHours, start: value } });
    }));
    section.appendChild(makeTimeRow(doc, "calm-quiet-end", "\u514d\u6253\u6270\u7ed3\u675f", "time", current.quietHours.end, (value) => {
        const latest = loadLvCalmPrefs();
        updateLvCalmPrefs({ quietHours: { ...latest.quietHours, end: value } });
    }));
    section.appendChild(makeCheckbox(doc, "calm-vacation", "\u4f11\u5047\u6a21\u5f0f\uff08\u6682\u505c\u63d0\u9192\uff09", current.vacation.enabled, (checked) => {
        const latest = loadLvCalmPrefs();
        updateLvCalmPrefs({ vacation: { ...latest.vacation, enabled: checked } });
    }));
    section.appendChild(makeTimeRow(doc, "calm-vacation-start", "\u4f11\u5047\u5f00\u59cb", "date", current.vacation.startDate, (value) => {
        const latest = loadLvCalmPrefs();
        updateLvCalmPrefs({ vacation: { ...latest.vacation, startDate: value } });
    }));
    section.appendChild(makeTimeRow(doc, "calm-vacation-end", "\u4f11\u5047\u7ed3\u675f", "date", current.vacation.endDate, (value) => {
        const latest = loadLvCalmPrefs();
        updateLvCalmPrefs({ vacation: { ...latest.vacation, endDate: value } });
    }));
    return section;
}

function collectDomRows(container: HTMLElement): { entries: LvSettingsSearchEntry[]; rowMap: Map<string, HTMLElement> } {
    const entries: LvSettingsSearchEntry[] = [];
    const rowMap = new Map<string, HTMLElement>();
    const nodes = Array.from(container.querySelectorAll<HTMLElement>(".b3-form__group, .b3-form__item, .b3-form__row, .b3-dialog__item, .sw-settings__item, .lv-settings-row, .settings-item, .setting-row, [data-setting-key], [data-setting-id], [data-lv-calm-gate-row]"));
    let index = 0;
    for (const node of nodes) {
        if (node.closest("[data-lv-calm-gate-row]") && node.getAttribute("data-lv-calm-gate-row") === null) continue;
        const text = (node.textContent || "").replace(/\s+/g, " ").trim();
        if (!text) continue;
        const title = (text.split(/[\uff1a:]/)[0] || text).slice(0, 80);
        const id = node.getAttribute("data-lv-calm-gate-row") || node.getAttribute("data-setting-key") || node.getAttribute("data-setting-id") || `row-${index}`;
        const description = text.slice(title.length).replace(/^[\uff1a:\s]+/, "").slice(0, 160);
        const group = node.closest<HTMLElement>(".b3-form__group")?.querySelector<HTMLElement>(".b3-form__label")?.textContent?.trim() || "";
        entries.push({ id, title, description, group });
        rowMap.set(id, node);
        index += 1;
        if (index >= 80) break;
    }
    return { entries, rowMap };
}

function isSettingsContainer(el: HTMLElement): boolean {
    if (el.matches?.(".b3-dialog__container")) {
        const header = el.querySelector(":scope > .b3-dialog__header");
        const title = (header?.textContent || el.closest(".b3-dialog")?.querySelector(".b3-dialog__header")?.textContent || "").trim();
        if (/\u8bbe\u7f6e|\u8a2d\u5b9a|\u504f\u597d|\u914d\u7f6e|setting|preference/i.test(title)) return true;
        return false;
    }
    return true;
}

function showSoftLandingModal(doc: Document, source: string, plan: ReturnType<typeof buildLvSoftLandingPlan>): void {
    if (!doc.body || doc.querySelector(".lv-calm-gate-modal")) return;
    let session = createLvSoftLandingSession(plan);
    const overlay = doc.createElement("div");
    overlay.className = "lv-calm-gate-modal";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    const panel = doc.createElement("div");
    panel.className = "lv-calm-gate-modal__panel";
    const title = doc.createElement("h3");
    title.className = "lv-calm-gate-modal__title";
    title.textContent = "\u6b22\u8fce\u56de\u6765 \u00b7 30 \u79d2\u8f6f\u7740\u9646";
    const desc = doc.createElement("p");
    desc.className = "lv-calm-gate-modal__desc";
    desc.textContent = `\u5df2\u79bb\u5f00 ${plan.gapDays} \u5929\uff0c\u4e0d\u7528\u4e00\u6b21\u5904\u7406\u5b8c\u3002\u7528 30 \u79d2\u9009\u4e00\u4e2a\u6062\u590d\u8282\u594f\u5373\u53ef\u3002`;
    const steps = doc.createElement("ol");
    steps.className = "lv-calm-gate-modal__steps";
    for (const step of plan.steps) {
        const li = doc.createElement("li");
        li.textContent = `${step.seconds} \u79d2 \u00b7 ${step.id}`;
        steps.appendChild(li);
    }
    const actions = doc.createElement("div");
    actions.className = "lv-calm-gate-modal__actions";
    const close = () => {
        try {
            overlay.remove();
        } catch {
            /* ignore */
        }
    };
    const addButton = (label: string, choice: "focus" | "triage" | "quiet" | "dismiss", primary = false) => {
        const button = doc.createElement("button");
        button.type = "button";
        button.className = `lv-calm-gate-modal__btn${primary ? " lv-calm-gate-modal__btn--primary" : ""}`;
        button.textContent = label;
        button.addEventListener("click", () => {
            if (choice === "dismiss") {
                session = advanceLvSoftLandingSession(session, { type: "dismiss" });
            } else {
                session = advanceLvSoftLandingSession(session, { type: "start" });
                session = advanceLvSoftLandingSession(session, { type: "choose", choice });
                try {
                    window.dispatchEvent(new CustomEvent("lv-calm:soft-landing-choice", { detail: { source, choice, plan } }));
                } catch {
                    /* ignore */
                }
            }
            storageSet(`lv_calm_soft_landing_done_${source}`, String(Date.now()));
            close();
        });
        actions.appendChild(button);
    };
    addButton("\u5148\u770b\u6700\u7d27\u6025", "focus", true);
    addButton("\u5feb\u901f\u6d4f\u89c8", "triage");
    addButton("\u5148\u9759\u97f3\u4f11\u606f", "quiet");
    addButton("\u7a0d\u540e\u518d\u8bf4", "dismiss");
    panel.append(title, desc, steps, actions);
    overlay.appendChild(panel);
    doc.body.appendChild(overlay);
}

/**
 * Mount privacy shield hotkey, first-run quiet claim, 30-second soft landing,
 * calm prefs settings section and settings search inside the current lazy chunk.
 */
export function mountCalmGateBridge(options: CalmGateBridgeOptions): () => void {
    if (typeof document === "undefined" || !document.body) return () => {};
    const source = String(options?.source || "").trim();
    if (!source) return () => {};
    if (mountedCleanup) return mountedCleanup;
    const doc = document;
    const now = Date.now();
    ensureStyle(doc);
    const uninstallShield = installLvPrivacyShield({ source });
    const firstRun = claimLvFirstRunQuietSlot(source, { now });
    try {
        (window as any).__lvCalmGate = { source, firstRun };
    } catch {
        /* ignore */
    }
    if (firstRun.muted) {
        try {
            doc.documentElement.setAttribute("data-lv-first-run-muted", source);
        } catch {
            /* ignore */
        }
    }

    const markRoots = () => {
        const selectors = options.rootSelectors?.length ? options.rootSelectors : ["body"];
        let count = 0;
        for (const selector of selectors) {
            doc.querySelectorAll<HTMLElement>(selector).forEach((el) => {
                el.setAttribute("data-lv-private", "1");
                count += 1;
            });
        }
        if (count === 0 && doc.body) doc.body.setAttribute("data-lv-private", "1");
    };
    markRoots();

    const lastKey = `lv_calm_last_active_${source}`;
    const prevRaw = Number(storageGet(lastKey));
    const prefs = loadLvCalmPrefs();
    const detection = detectLvSoftLanding({
        now,
        lastActiveAt: Number.isFinite(prevRaw) && prevRaw > 0 ? prevRaw : null,
        vacation: prefs.vacation,
    });
    storageSet(lastKey, String(now));
    let softTimer: ReturnType<typeof setTimeout> | null = null;
    let softPlan: ReturnType<typeof buildLvSoftLandingPlan> | null = null;
    if (detection.needed) {
        softPlan = buildLvSoftLandingPlan(detection, { overdue: 0, dueToday: 0, backlog: 0 });
        softTimer = setTimeout(() => {
            softTimer = null;
            try {
                if (softPlan) showSoftLandingModal(doc, source, softPlan);
            } catch {
                /* ignore */
            }
        }, 900);
    }

    const enhanced = new WeakMap<HTMLElement, { controller: LvSettingsSearchController; section: HTMLElement }>();
    const enhancedElements = new Set<HTMLElement>();
    const enhanceContainer = (el: HTMLElement) => {
        if (enhanced.has(el) || !isSettingsContainer(el)) return;
        const section = createCalmSettingsSection(doc, source);
        const header = el.querySelector(":scope > .b3-dialog__header");
        const body = el.querySelector(":scope > .b3-dialog__body");
        if (body && body.firstChild) body.insertBefore(section, body.firstChild);
        else if (header) header.insertAdjacentElement("afterend", section);
        else el.prepend(section);
        const { entries: domEntries, rowMap } = collectDomRows(el);
        const calmEntries: LvSettingsSearchEntry[] = [
            { id: "calm-privacy-shield", title: "\u6295\u5c4f\u9690\u79c1\u76fe", description: "\u5168\u5c40\u9690\u79c1\u76fe\u70ed\u952e\u4e0e\u906e\u7f69", group: "\u603b\u95f8", keywords: ["privacy", "shield", "shield-hotkey"] },
            { id: "calm-week-start", title: "\u5468\u9996\u65e5\u4e3a\u5468\u4e00", description: "\u5468\u9996\u65e5\u5207\u6362", group: "\u603b\u95f8", keywords: ["week", "monday"] },
            { id: "calm-late-night", title: "\u6df1\u591c\u7ffb\u7bc7", description: "0\u20134 \u70b9\u5f52\u5c5e\u524d\u4e00\u65e5", group: "\u603b\u95f8", keywords: ["late", "night", "rollover"] },
            { id: "calm-quiet-hours", title: "\u591c\u95f4\u514d\u6253\u6270", description: "\u514d\u6253\u6270\u65f6\u6bb5\u5f00\u5173", group: "\u603b\u95f8", keywords: ["quiet", "dnd", "focus"] },
            { id: "calm-vacation", title: "\u4f11\u5047\u6a21\u5f0f", description: "\u4f11\u5047\u6682\u505c\u63d0\u9192", group: "\u603b\u95f8", keywords: ["vacation", "holiday"] },
        ];
        const allEntries = [...calmEntries, ...domEntries.filter((entry) => !entry.id.startsWith("calm-"))];
        const hasExistingSearch = Boolean(el.querySelector('input[type="search"], .sw-settings__search, [class*="settings-search"], [class*="settingsSearch"]'));
        const controller: LvSettingsSearchController = hasExistingSearch
            ? { get isDisposed() { return false; }, focus() {}, clear() {}, refresh() {}, dispose() {} }
            : mountLvSettingsSearch({
                dialog: el,
                entries: () => allEntries,
                resolveRow: (id) => {
                    if (!id) return null;
                    const own = el.querySelector<HTMLElement>(`[data-lv-calm-gate-row="${id}"]`);
                    if (own) return own;
                    return rowMap.get(id) || el.querySelector<HTMLElement>(`[data-setting-key="${id}"], [data-setting-id="${id}"]`);
                },
                doc,
                win: typeof window !== "undefined" ? window : undefined,
            });
        enhanced.set(el, { controller, section });
        enhancedElements.add(el);
    };

    const scan = () => {
        try {
            const selectors = [".b3-dialog__container", ...(options.settingsSelectors || [])];
            const seen = new Set<HTMLElement>();
            for (const selector of selectors) {
                doc.querySelectorAll<HTMLElement>(selector).forEach((el) => {
                    if (seen.has(el) || !el.isConnected) return;
                    seen.add(el);
                    enhanceContainer(el);
                });
            }
            for (const el of enhancedElements) {
                if (el.isConnected) continue;
                const item = enhanced.get(el);
                if (item) {
                    try {
                        item.controller.dispose();
                        item.section.remove();
                    } catch {
                        /* ignore */
                    }
                }
                enhancedElements.delete(el);
            }
        } catch {
            /* ignore */
        }
    };
    const observer = typeof MutationObserver !== "undefined" && doc.body ? new MutationObserver(() => scan()) : null;
    observer?.observe(doc.body, { childList: true, subtree: true });
    const scanTimers = [setTimeout(scan, 300), setTimeout(markRoots, 800)];
    scan();

    let disposed = false;
    const cleanup = () => {
        if (disposed) return;
        disposed = true;
        observer?.disconnect();
        for (const timer of scanTimers) clearTimeout(timer);
        if (softTimer) clearTimeout(softTimer);
        try {
            uninstallShield();
        } catch {
            /* ignore */
        }
        for (const el of enhancedElements) {
            const item = enhanced.get(el);
            try {
                item?.controller.dispose();
                item?.section.remove();
            } catch {
                /* ignore */
            }
        }
        enhancedElements.clear();
        doc.querySelectorAll<HTMLElement>(".lv-calm-gate-modal").forEach((el) => el.remove());
        doc.documentElement.removeAttribute("data-lv-first-run-muted");
        if (mountedCleanup === cleanup) mountedCleanup = null;
    };
    mountedCleanup = cleanup;
    try {
        if (typeof window !== "undefined") window.addEventListener("pagehide", cleanup, { once: true });
    } catch {
        /* ignore */
    }
    return cleanup;
}
