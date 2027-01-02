// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-settings-search.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · 设置秒搜原语（T-P2-02 A 阶段，根仓独立文件）
 *
 * 两部分组成：
 * 1. 纯检索模型：NFKC + 小写 + 空白折叠；多 token AND；ASCII 词边界匹配避免
 *    "ai" 误命中 "daily"；标题精确 > 前缀 > 包含 > 描述/分组/分区/别名/关键词；
 *    同分按目录顺序稳定排序；支持 i18n key 目录的 lookup 解析，零 DOM/零状态。
 * 2. 通用只读搜索条挂载器 `mountLvSettingsSearch`：挂到思源原生 Setting 弹窗
 *    （或任意带输入框语义的弹窗容器）顶部；只读过滤与定位高亮，不改设置值、
 *    不卸载原生表单项；支持 Ctrl/Cmd+K、"/" 聚焦，Esc 清空/还焦，
 *    Enter/↑/↓/Home/End 键盘流，IME 合成期让路，48px 触控目标与深浅主题变量。
 *
 * 本文件为 T-P2-02 A 阶段原语，仅落根仓；B 阶段再投影 8 仓逐仓接入。
 */

import { isImeComposing } from "./lv-ime";

export interface LvSettingsSearchEntry {
    id: string;
    title: string;
    description?: string;
    group?: string;
    section?: string;
    extra?: string;
    keywords?: readonly string[];
    fallbackId?: string;
}

export interface LvSettingsSearchKeyEntry {
    id: string;
    titleKey: string;
    descKey?: string;
    extraKeys?: readonly string[];
    groupKey?: string;
    sectionKey?: string;
    keywords?: readonly string[];
    fallbackId?: string;
}

export interface LvSettingsSearchHit<T extends LvSettingsSearchEntry = LvSettingsSearchEntry> {
    entry: T;
    id: string;
    title: string;
    description: string;
    group: string;
    section: string;
    score: number;
}

export interface LvSettingsSearchOptions {
    limit?: number;
}

export const LV_SETTINGS_SEARCH_STYLE_ID = "lv-settings-search-style";
export const LV_SETTINGS_SEARCH_DEFAULT_LIMIT = 12;

export const LV_SETTINGS_SEARCH_CSS = [
    ".lv-settings-search{display:flex;flex-direction:column;gap:8px;width:100%;box-sizing:border-box;margin:0 0 10px;font-family:var(--b3-font-family,inherit);color:var(--b3-theme-on-background,#202124);}",
    ".lv-settings-search__bar{display:flex;align-items:center;gap:8px;padding:4px 8px;border:1px solid var(--b3-border-color,#dededb);border-radius:8px;background:var(--b3-theme-surface,#f7f7f6);}",
    ".lv-settings-search__input{flex:1 1 auto;min-width:0;min-height:34px;height:34px;border:none;outline:none;background:transparent;color:inherit;font:inherit;font-size:13px;padding:0 4px;}",
    ".lv-settings-search__icon{flex:0 0 auto;opacity:.62;display:inline-flex;align-items:center;}",
    ".lv-settings-search__clear{flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;min-width:30px;min-height:30px;border:none;border-radius:6px;background:transparent;color:inherit;cursor:pointer;opacity:.72;}",
    ".lv-settings-search__clear:hover{background:var(--b3-theme-surface-lighter,#eeeeec);opacity:1;}",
    ".lv-settings-search__results{display:flex;flex-direction:column;gap:6px;max-height:min(42vh,320px);overflow:auto;}",
    ".lv-settings-search__status{font-size:12px;opacity:.66;padding:0 2px;}",
    ".lv-settings-search__list{display:flex;flex-direction:column;gap:4px;}",
    ".lv-settings-search__item{display:flex;align-items:center;gap:8px;width:100%;min-height:38px;padding:6px 10px;border:1px solid var(--b3-border-color,#dededb);border-radius:8px;background:var(--b3-theme-background,#fff);color:inherit;text-align:left;font:inherit;font-size:13px;cursor:pointer;}",
    ".lv-settings-search__item:hover,.lv-settings-search__item:focus-visible{border-color:var(--b3-theme-primary,#3575f0);outline:none;background:var(--b3-theme-surface,#f7f7f6);}",
    ".lv-settings-search__item-main{display:flex;flex-direction:column;gap:2px;flex:1 1 auto;min-width:0;}",
    ".lv-settings-search__item-title{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".lv-settings-search__item-desc{font-size:12px;opacity:.68;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".lv-settings-search__item-group{flex:0 0 auto;font-size:12px;opacity:.62;max-width:40%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}",
    ".lv-settings-search__empty{display:flex;flex-direction:column;gap:4px;padding:10px 4px;font-size:12px;opacity:.78;}",
    "[data-lv-settings-hit=\"true\"]{outline:2px solid var(--b3-theme-primary,#3575f0);outline-offset:2px;border-radius:6px;transition:outline-color .12s ease;}",
    "@media (pointer:coarse){.lv-settings-search__input,.lv-settings-search__item,.lv-settings-search__clear{min-height:44px;}.lv-settings-search__clear{min-width:44px;}}",
    "@media (prefers-reduced-motion:reduce){[data-lv-settings-hit=\"true\"]{transition:none;}}",
].join("");

export function normalizeLvSettingsSearchText(value: unknown): string {
    return String(value ?? "")
        .normalize("NFKC")
        .toLocaleLowerCase()
        .replace(/\s+/g, " ")
        .trim();
}

function escapeRegExp(value: string): string {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** ASCII 词按词边界匹配（避免 ai 命中 daily）；中文等非 ASCII 保持子串匹配。 */
export function containsLvSettingsSearchTerm(haystack: string, needle: string): boolean {
    if (!needle) return false;
    if (!/^[\x20-\x7e]+$/.test(needle) || !/[a-z0-9]/.test(needle)) return haystack.includes(needle);
    return new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(needle)}(?=$|[^a-z0-9])`).test(haystack);
}

/** 把 titleKey/descKey/extraKeys 目录按 lookup 解析为可直接检索的条目。 */
export function resolveLvSettingsSearchEntries(
    keyEntries: readonly LvSettingsSearchKeyEntry[],
    lookup: (key: string) => string,
): LvSettingsSearchEntry[] {
    const read = (key: string | undefined): string => {
        if (!key) return "";
        try {
            const value = lookup(key);
            return typeof value === "string" ? value : String(value ?? "");
        } catch {
            return "";
        }
    };
    return (keyEntries || []).map((entry) => {
        const extras = (entry.extraKeys ?? []).map((key) => read(key)).filter(Boolean).join(" ");
        const resolved: LvSettingsSearchEntry = {
            id: entry.id,
            title: read(entry.titleKey),
            description: read(entry.descKey),
            group: read(entry.groupKey),
            section: read(entry.sectionKey),
            extra: extras,
            keywords: entry.keywords ? [...entry.keywords] : undefined,
            fallbackId: entry.fallbackId,
        };
        return resolved;
    });
}

/** 通用设置检索：返回按相关性稳定排序的命中（不修改 entry/目录）。 */
export function searchLvSettingsEntries<T extends LvSettingsSearchEntry>(
    entries: readonly T[],
    rawQuery: unknown,
    options: LvSettingsSearchOptions = {},
): LvSettingsSearchHit<T>[] {
    const query = normalizeLvSettingsSearchText(rawQuery);
    if (!query) return [];
    const tokens = query.split(" ").filter(Boolean);
    const limit = Number(options.limit);
    const max = Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 0;
    const scored: Array<LvSettingsSearchHit<T> & { order: number }> = [];

    (entries || []).forEach((entry, order) => {
        if (!entry || typeof entry !== "object") return;
        const title = normalizeLvSettingsSearchText(entry.title);
        const description = normalizeLvSettingsSearchText(entry.description);
        const group = normalizeLvSettingsSearchText(entry.group);
        const section = normalizeLvSettingsSearchText(entry.section);
        const extra = normalizeLvSettingsSearchText(entry.extra);
        const keywords = (entry.keywords ?? []).map((keyword) => normalizeLvSettingsSearchText(keyword));
        const searchableTexts = [title, description, group, section, extra, ...keywords];
        if (!tokens.every((token) => searchableTexts.some((text) => containsLvSettingsSearchTerm(text, token)))) return;

        let score = 0;
        if (title === query) score += 1200;
        else if (title.startsWith(query)) score += 700;
        else if (containsLvSettingsSearchTerm(title, query)) score += 450;
        if (containsLvSettingsSearchTerm(description, query)) score += 90;
        if (containsLvSettingsSearchTerm(group, query)) score += 80;
        if (containsLvSettingsSearchTerm(section, query)) score += 60;
        if (containsLvSettingsSearchTerm(extra, query)) score += 70;
        if (keywords.some((keyword) => containsLvSettingsSearchTerm(keyword, query))) score += 70;
        for (const token of tokens) {
            if (containsLvSettingsSearchTerm(title, token)) score += 40;
            if (containsLvSettingsSearchTerm(description, token)) score += 12;
            if (containsLvSettingsSearchTerm(group, token)) score += 10;
            if (containsLvSettingsSearchTerm(section, token)) score += 8;
            if (containsLvSettingsSearchTerm(extra, token)) score += 10;
            if (keywords.some((keyword) => containsLvSettingsSearchTerm(keyword, token))) score += 8;
        }
        scored.push({
            entry,
            id: entry.id,
            title: entry.title || entry.id,
            description: entry.description ?? "",
            group: entry.group ?? "",
            section: entry.section ?? "",
            score,
            order,
        });
    });

    scored.sort((first, second) => second.score - first.score || first.order - second.order);
    const ordered = scored.map(({ order: _order, ...hit }) => hit);
    return max > 0 ? ordered.slice(0, max) : ordered;
}

/** 按 i18n key 目录直接检索的便捷封装。 */
export function searchLvSettingsKeys(
    keyEntries: readonly LvSettingsSearchKeyEntry[],
    lookup: (key: string) => string,
    rawQuery: unknown,
    options: LvSettingsSearchOptions = {},
): LvSettingsSearchHit[] {
    return searchLvSettingsEntries(resolveLvSettingsSearchEntries(keyEntries, lookup), rawQuery, options);
}

/* ========================================================================= */
/* 通用只读搜索条挂载器（原生 Setting 弹窗 / 自定义隐藏容器）                  */
/* ========================================================================= */

export interface LvSettingsSearchLabels {
    placeholder: string;
    ariaLabel: string;
    shortcutHint: string;
    clear: string;
    resultsLabel: string;
    resultsCount: string;
    noResults: string;
    noResultsHint: string;
}

export const DEFAULT_LV_SETTINGS_SEARCH_LABELS: LvSettingsSearchLabels = {
    placeholder: "搜索设置…",
    ariaLabel: "搜索设置（按 / 或 Ctrl+K 聚焦）",
    shortcutHint: "按 / 或 Ctrl+K 聚焦设置搜索",
    clear: "清空设置搜索",
    resultsLabel: "设置搜索结果",
    resultsCount: "找到 {n} 项设置",
    noResults: "没有匹配「{query}」的设置",
    noResultsHint: "试试功能名或关键词，或按 Esc 清空",
};

export interface LvSettingsSearchMountOptions<T extends LvSettingsSearchEntry = LvSettingsSearchEntry> {
    dialog: HTMLElement;
    entries: () => readonly T[];
    resolveRow: (id: string, hit: LvSettingsSearchHit<T>) => HTMLElement | null;
    labels?: Partial<LvSettingsSearchLabels>;
    className?: string;
    limit?: number;
    hotkeys?: boolean;
    onPick?: (hit: LvSettingsSearchHit<T>) => void;
    doc?: Document;
    win?: Window;
}

export interface LvSettingsSearchController {
    readonly isDisposed: boolean;
    focus(): void;
    clear(): void;
    refresh(): void;
    dispose(): void;
}

/** 注入一次性设置搜索样式（同文档幂等）。 */
export function ensureLvSettingsSearchStyle(explicitDoc?: Document): any {
    const doc: any = explicitDoc ?? (typeof document !== "undefined" ? document : null);
    if (!doc || typeof doc.createElement !== "function") return null;
    try {
        const existing = typeof doc.getElementById === "function" ? doc.getElementById(LV_SETTINGS_SEARCH_STYLE_ID) : null;
        if (existing) return existing;
        const style = doc.createElement("style");
        style.id = LV_SETTINGS_SEARCH_STYLE_ID;
        style.setAttribute?.("data-lv-settings-search-style", "1");
        style.textContent = LV_SETTINGS_SEARCH_CSS;
        (doc.head ?? doc.documentElement ?? doc.body)?.appendChild?.(style);
        return style;
    } catch {
        return null;
    }
}

const FOCUSABLE_SELECTOR = 'input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])';
const SVG_NS = "http://www.w3.org/2000/svg";

function createIcon(doc: any, kind: "search" | "clear"): any {
    const svg = doc.createElementNS ? doc.createElementNS(SVG_NS, "svg") : doc.createElement("span");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", kind === "search" ? "15" : "14");
    svg.setAttribute("height", kind === "search" ? "15" : "14");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.6");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");
    if (doc.createElementNS) {
        if (kind === "search") {
            const circle = doc.createElementNS(SVG_NS, "circle");
            circle.setAttribute("cx", "11");
            circle.setAttribute("cy", "11");
            circle.setAttribute("r", "7");
            svg.appendChild(circle);
            const line = doc.createElementNS(SVG_NS, "path");
            line.setAttribute("d", "m20 20-3.6-3.6");
            svg.appendChild(line);
        } else {
            const path = doc.createElementNS(SVG_NS, "path");
            path.setAttribute("d", "M6 6l12 12M18 6 6 18");
            svg.appendChild(path);
        }
    } else {
        svg.textContent = kind === "search" ? "⌕" : "×";
    }
    return svg;
}

function asElement(value: unknown): HTMLElement | null {
    try {
        return typeof Element !== "undefined" && value instanceof Element && value instanceof HTMLElement ? value : null;
    } catch {
        return null;
    }
}

function noopController(): LvSettingsSearchController {
    return {
        isDisposed: true,
        focus() {},
        clear() {},
        refresh() {},
        dispose() {},
    };
}

/**
 * 挂载通用设置搜索条并返回控制器；不修改任何设置值、不卸载原生表单项。
 * 弹窗关闭时务必调用 controller.dispose()。
 */
export function mountLvSettingsSearch<T extends LvSettingsSearchEntry = LvSettingsSearchEntry>(
    options: LvSettingsSearchMountOptions<T>,
): LvSettingsSearchController {
    const dialog: any = options?.dialog;
    const doc: any = options?.doc ?? dialog?.ownerDocument ?? (typeof document !== "undefined" ? document : null);
    const win: any = options?.win ?? doc?.defaultView ?? (typeof window !== "undefined" ? window : null);
    if (!dialog || !doc || typeof doc.createElement !== "function") return noopController();
    const container = dialog.querySelector?.(".b3-dialog__container") || dialog;
    if (!container) return noopController();

    ensureLvSettingsSearchStyle(doc);
    const labels: LvSettingsSearchLabels = { ...DEFAULT_LV_SETTINGS_SEARCH_LABELS, ...(options.labels ?? {}) };
    const limitRaw = Number(options.limit);
    const limit = Number.isFinite(limitRaw) && limitRaw > 0 ? Math.floor(limitRaw) : LV_SETTINGS_SEARCH_DEFAULT_LIMIT;

    const host: any = doc.createElement("div");
    host.className = `${options.className ? `${options.className} ` : ""}lv-settings-search`;
    host.dataset.lvSettingsSearchHost = "true";

    const bar: any = doc.createElement("div");
    bar.className = "lv-settings-search__bar";
    bar.setAttribute("role", "search");
    const icon = createIcon(doc, "search");
    icon.classList?.add("lv-settings-search__icon");

    const input: any = doc.createElement("input");
    input.type = "search";
    input.className = "b3-text-field lv-settings-search__input";
    input.placeholder = labels.placeholder;
    input.setAttribute("aria-label", labels.ariaLabel);
    input.title = labels.shortcutHint;
    input.setAttribute("aria-keyshortcuts", "Control+K Meta+K /");
    input.autocomplete = "off";
    input.spellcheck = false;
    input.setAttribute("enterkeyhint", "search");

    const clearButton: any = doc.createElement("button");
    clearButton.type = "button";
    clearButton.className = "lv-settings-search__clear";
    clearButton.hidden = true;
    clearButton.setAttribute("aria-label", labels.clear);
    clearButton.appendChild(createIcon(doc, "clear"));
    bar.append(icon, input, clearButton);

    const resultsPanel: any = doc.createElement("section");
    resultsPanel.className = "lv-settings-search__results";
    resultsPanel.hidden = true;
    resultsPanel.setAttribute("role", "region");
    resultsPanel.setAttribute("aria-label", labels.resultsLabel);
    const status: any = doc.createElement("div");
    status.className = "lv-settings-search__status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");
    const list: any = doc.createElement("div");
    list.className = "lv-settings-search__list";
    const empty: any = doc.createElement("div");
    empty.className = "lv-settings-search__empty";
    empty.hidden = true;
    const emptyTitle: any = doc.createElement("strong");
    const emptyHint: any = doc.createElement("span");
    empty.append(emptyTitle, emptyHint);
    resultsPanel.append(status, list, empty);
    host.append(bar, resultsPanel);

    const header = container.querySelector?.(":scope > .b3-dialog__header");
    const body = container.querySelector?.(":scope > .b3-dialog__body");
    if (header && typeof header.insertAdjacentElement === "function") header.insertAdjacentElement("afterend", host);
    else if (body && typeof body.insertAdjacentElement === "function") body.insertAdjacentElement("beforebegin", host);
    else container.prepend?.(host);

    let disposed = false;
    let query = "";
    let hits: LvSettingsSearchHit<T>[] = [];
    let hitTimer: ReturnType<typeof setTimeout> | null = null;
    let hitRow: any = null;
    let hitRowAddedTabIndex = false;
    let lastFocus: any = null;

    function clearHighlight(): void {
        if (hitTimer) {
            clearTimeout(hitTimer);
            hitTimer = null;
        }
        if (hitRow) {
            hitRow.removeAttribute?.("data-lv-settings-hit");
            if (hitRowAddedTabIndex) hitRow.removeAttribute?.("tabindex");
            hitRow = null;
            hitRowAddedTabIndex = false;
        }
        dialog.querySelectorAll?.('[data-lv-settings-hit="true"]').forEach((row: any) => row.removeAttribute?.("data-lv-settings-hit"));
    }

    function focusInput(): void {
        input.focus?.();
        input.select?.();
    }

    function focusResult(index: number): void {
        const buttons = list.querySelectorAll?.("[data-lv-settings-search-result]") ?? [];
        if (!buttons.length) return;
        buttons[Math.max(0, Math.min(index, buttons.length - 1))]?.focus?.();
    }

    function render(): void {
        if (disposed) return;
        clearHighlight();
        const active = query.trim().length > 0;
        clearButton.hidden = !query;
        resultsPanel.hidden = !active;
        if (!active) {
            if (dialog.dataset) delete dialog.dataset.lvSettingsSearching;
            status.textContent = "";
            list.replaceChildren?.();
            empty.hidden = true;
            hits = [];
            return;
        }
        let allHits: LvSettingsSearchHit<T>[] = [];
        try {
            allHits = searchLvSettingsEntries(options.entries?.() ?? [], query);
        } catch {
            allHits = [];
        }
        hits = allHits;
        if (dialog.dataset) dialog.dataset.lvSettingsSearching = "true";
        status.textContent = labels.resultsCount.replace("{n}", String(allHits.length));
        list.replaceChildren?.();
        empty.hidden = allHits.length > 0;
        if (allHits.length === 0) {
            emptyTitle.textContent = labels.noResults.replace("{query}", query.trim());
            emptyHint.textContent = labels.noResultsHint;
        }
        allHits.slice(0, limit).forEach((hit, index) => {
            const button: any = doc.createElement("button");
            button.type = "button";
            button.className = "lv-settings-search__item";
            button.dataset.lvSettingsSearchResult = hit.id;
            const main: any = doc.createElement("span");
            main.className = "lv-settings-search__item-main";
            const title: any = doc.createElement("span");
            title.className = "lv-settings-search__item-title";
            title.textContent = hit.title || hit.id;
            main.appendChild(title);
            if (hit.description) {
                const description: any = doc.createElement("span");
                description.className = "lv-settings-search__item-desc";
                description.textContent = hit.description;
                main.appendChild(description);
            }
            button.appendChild(main);
            const pathText = [hit.section, hit.group].filter(Boolean).join(" · ");
            if (pathText) {
                const group: any = doc.createElement("span");
                group.className = "lv-settings-search__item-group";
                group.textContent = pathText;
                button.appendChild(group);
            }
            button.addEventListener("click", () => openHit(hit));
            button.addEventListener("keydown", (event: KeyboardEvent) => handleResultKeydown(event, index));
            list.appendChild(button);
        });
    }

    function resolveTargetRow(hit: LvSettingsSearchHit<T>): HTMLElement | null {
        try {
            const direct = options.resolveRow?.(hit.id, hit);
            if (direct) return direct;
            if (hit.entry?.fallbackId) return options.resolveRow?.(hit.entry.fallbackId, hit) ?? null;
        } catch {
            /* ignore */
        }
        return null;
    }

    function openHit(hit: LvSettingsSearchHit<T>): void {
        if (disposed) return;
        clearHighlight();
        query = "";
        input.value = "";
        render();
        const row = resolveTargetRow(hit);
        try {
            options.onPick?.(hit);
        } catch {
            /* ignore */
        }
        if (!row || !row.isConnected) return;
        hitRow = row;
        row.setAttribute?.("data-lv-settings-hit", "true");
        hitTimer = setTimeout(() => {
            hitTimer = null;
            if (hitRow) {
                hitRow.removeAttribute?.("data-lv-settings-hit");
                if (hitRowAddedTabIndex) hitRow.removeAttribute?.("tabindex");
                hitRow = null;
                hitRowAddedTabIndex = false;
            }
        }, 1800);
        const reduceMotion = Boolean(win?.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);
        try {
            row.scrollIntoView?.({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
        } catch {
            /* ignore */
        }
        const focusables: any[] = Array.from(row.querySelectorAll?.(FOCUSABLE_SELECTOR) ?? []);
        const focusTarget = focusables.find((element) => typeof element.getClientRects !== "function" || element.getClientRects().length > 0);
        if (focusTarget) {
            focusTarget.focus?.({ preventScroll: true });
        } else {
            if (!row.hasAttribute?.("tabindex")) {
                row.setAttribute?.("tabindex", "-1");
                hitRowAddedTabIndex = true;
            }
            row.focus?.({ preventScroll: true });
        }
    }

    function handleInput(): void {
        query = String(input.value ?? "");
        render();
    }

    function restoreFocus(): void {
        if (lastFocus && lastFocus.isConnected && !host.contains?.(lastFocus) && !lastFocus.hasAttribute?.("disabled")) {
            lastFocus.focus?.({ preventScroll: true });
        } else {
            input.blur?.();
        }
    }

    function clearQueryAndKeepFocus(): void {
        query = "";
        input.value = "";
        render();
        focusInput();
    }

    function handleInputKeydown(event: KeyboardEvent): void {
        if (isImeComposing(event as any)) return;
        if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            if (query) clearQueryAndKeepFocus();
            else restoreFocus();
            return;
        }
        if (event.key === "Enter") {
            event.preventDefault();
            event.stopPropagation();
            const firstHit = hits[0];
            if (firstHit) openHit(firstHit);
            return;
        }
        if (event.key === "ArrowDown" && hits.length > 0) {
            event.preventDefault();
            event.stopPropagation();
            focusResult(0);
        }
    }

    function handleResultKeydown(event: KeyboardEvent, index: number): void {
        if (isImeComposing(event as any)) return;
        if (event.key === "ArrowDown") {
            event.preventDefault();
            focusResult((index + 1) % Math.max(1, hits.length));
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            if (index <= 0) focusInput();
            else focusResult(index - 1);
        } else if (event.key === "Home") {
            event.preventDefault();
            focusResult(0);
        } else if (event.key === "End") {
            event.preventDefault();
            focusResult(hits.length - 1);
        } else if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            clearQueryAndKeepFocus();
        }
    }

    function hasOtherDialogOnTop(): boolean {
        const dialogs: any[] = Array.from(doc.querySelectorAll?.(".b3-dialog") ?? []).filter((element: any) => element?.isConnected);
        if (dialogs.length <= 1) return false;
        return dialogs.some((element: any) => element !== dialog && !dialog.contains?.(element));
    }

    function handleWindowKeydown(event: KeyboardEvent): void {
        if (disposed || event.defaultPrevented || isImeComposing(event as any) || event.repeat) return;
        if (!dialog.isConnected || hasOtherDialogOnTop()) return;
        if ((event.ctrlKey || event.metaKey) && !event.altKey && String(event.key || "").toLowerCase() === "k") {
            event.preventDefault();
            event.stopPropagation();
            focusInput();
            return;
        }
        const target = asElement(event.target);
        const typing = Boolean(target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable));
        if (event.key === "/" && !typing && !event.ctrlKey && !event.metaKey && !event.altKey) {
            event.preventDefault();
            event.stopPropagation();
            focusInput();
            return;
        }
        if (event.key === "Escape" && query) {
            event.preventDefault();
            event.stopPropagation();
            clearQueryAndKeepFocus();
        }
    }

    function handleFocusIn(event: FocusEvent): void {
        if (disposed) return;
        const target = asElement(event.target);
        if (target && !host.contains?.(target)) lastFocus = target;
    }

    input.addEventListener("input", handleInput);
    input.addEventListener("keydown", handleInputKeydown);
    clearButton.addEventListener("click", () => {
        query = "";
        input.value = "";
        render();
        focusInput();
    });
    dialog.addEventListener("focusin", handleFocusIn);
    if (options.hotkeys !== false && win && typeof win.addEventListener === "function") {
        win.addEventListener("keydown", handleWindowKeydown);
    }

    const controller: LvSettingsSearchController = {
        get isDisposed() {
            return disposed;
        },
        focus: focusInput,
        clear() {
            if (disposed) return;
            query = "";
            input.value = "";
            render();
        },
        refresh() {
            if (!disposed) render();
        },
        dispose() {
            if (disposed) return;
            disposed = true;
            clearHighlight();
            try {
                win?.removeEventListener?.("keydown", handleWindowKeydown);
                dialog.removeEventListener("focusin", handleFocusIn);
                host.remove?.();
                if (dialog.dataset) delete dialog.dataset.lvSettingsSearching;
            } catch {
                /* ignore */
            }
        },
    };
    return controller;
}
