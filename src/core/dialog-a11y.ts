/**
 * 模态对话框无障碍增强辅助工具（WCAG 2.2 AA / APG Modal Dialog 模式）
 * 1. 记忆触发元素并在弹窗销毁后恢复焦点
 * 2. 默认聚焦非破坏操作（取消按钮）或指定输入框
 * 3. 独立捕获 Escape 按键阻断式关闭弹窗（含中文 IME 合成守卫与思源悬浮菜单让路）
 * 4. 键盘 Tab / Shift+Tab 焦点环（接入通用 lv-focus-trap.ts，防止焦点泄露到底层界面）
 */
import { isImeComposing } from "@/libs/core/lv-ime";
import { createFocusTrap, type FocusTrapInstance } from "@/libs/lv-focus-trap";

const FLOATING_MENU_PASSTHROUGH_SELECTOR = '.b3-menu, #commonMenu, .protyle-hint, [role="menu"]';
const TEXT_ENTRY_SELECTOR = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
const CANCEL_OR_CLOSE_SELECTOR = ".b3-button--cancel, [data-type='cancel'], [data-role='close'], .lv-modal-close, .lv-dialog-mobile-close-btn, .b3-dialog__close, #lv-detail-close, #lv-loc-close, #lv-favors-close, #lv-life-index-close, #lv-sub-stats-close, #lv-util-tiers-close, #lv-asset-val-close, #lv-store-close, #lv-mealplan-close, #lv-med-supply-close, #lv-em-close, #lv-member-timeline-close, #lv-rewards-close, #lv-sc-close";

export function isLvHomeMobileViewport(): boolean {
    if (typeof window === "undefined") return false;
    try {
        const cfg = (window as any)?.siyuan?.config;
        if (cfg?.system?.isMobile === true || cfg?.isMobile === true) return true;
        if (typeof document !== "undefined" && document.body?.classList?.contains?.("body--mobile")) return true;
        if (Number(window.innerWidth) <= 680) return true;
        if (typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches === true) return true;
    } catch { /* soft */ }
    return false;
}

export function isTextEntryElement(el: Element | null | undefined): boolean {
    if (!el || typeof (el as Element).matches !== "function") return false;
    try {
        return (el as Element).matches(TEXT_ENTRY_SELECTOR);
    } catch {
        return false;
    }
}

export function shouldAvoidInputAutoFocus(el: Element | null | undefined): boolean {
    return isLvHomeMobileViewport() && isTextEntryElement(el);
}

function isElementInFloatingMenu(el: Element | EventTarget | null | undefined): boolean {
    if (!el || typeof (el as Element).closest !== "function") return false;
    try {
        return Boolean((el as Element).closest(FLOATING_MENU_PASSTHROUGH_SELECTOR));
    } catch {
        return false;
    }
}

function canUseLvFocusTrap(element: unknown): element is HTMLElement {
    if (!element || typeof element !== "object") return false;
    const el = element as HTMLElement;
    return (
        typeof el.contains === "function" &&
        typeof el.hasAttribute === "function" &&
        typeof el.querySelectorAll === "function" &&
        typeof el.addEventListener === "function"
    );
}

function isHiddenDialogElement(d: HTMLElement): boolean {
    if (d.classList?.contains?.("fn__none")) return true;
    if (d.style?.display === "none") return true;
    if (typeof getComputedStyle === "function") {
        try {
            if (getComputedStyle(d).display === "none") return true;
        } catch { /* soft */ }
    }
    return false;
}

export function hasBlockingDialogAbove(modalEl?: HTMLElement | null): boolean {
    if (typeof document === "undefined" || typeof document.querySelectorAll !== "function") return false;
    const dialogs = Array.from(document.querySelectorAll<HTMLElement>(".b3-dialog"));
    for (const d of dialogs) {
        if (!d.isConnected || d.hasAttribute?.("inert")) continue;
        if (isHiddenDialogElement(d)) continue;
        if (d.classList?.contains?.("b3-dialog--lvmobile")) continue;
        if (modalEl && typeof d.contains === "function" && d.contains(modalEl)) continue;
        return true;
    }
    return false;
}

function isTopmostDialogElement(dlgElement: HTMLElement): boolean {
    if (typeof document === "undefined" || typeof document.querySelectorAll !== "function") return true;
    const dialogs = Array.from(document.querySelectorAll<HTMLElement>(".b3-dialog"))
        .filter((el) => el.isConnected !== false && !el.hasAttribute?.("inert") && !isHiddenDialogElement(el));
    if (dialogs.length === 0) return true;
    const selfDialog = dlgElement?.classList?.contains?.("b3-dialog")
        ? dlgElement
        : (dlgElement?.closest?.<HTMLElement>(".b3-dialog") ?? dlgElement);
    const topDialog = dialogs[dialogs.length - 1];
    if (!topDialog || !selfDialog) return true;
    // 若 dlgElement 本身尚未被标记为 .b3-dialog 或不在 dialogs 列表内，只要存在更高层 .b3-dialog 且不包含自己即视为非顶层
    if (topDialog === selfDialog) return true;
    if (typeof topDialog.contains === "function" && topDialog.contains(dlgElement)) return true;
    return false;
}

export interface DialogA11yOptions {
    dlg: { element: HTMLElement; destroy: () => void };
    defaultFocus?: HTMLElement | string | null;
    onClose?: () => void;
    trapFocus?: boolean;
    allowTouchInputFocus?: boolean;
}

export function bindDialogA11y(options: DialogA11yOptions): { restoreFocus: () => void; destroy: () => void } {
    const { dlg, defaultFocus, onClose, trapFocus = true, allowTouchInputFocus = false } = options;
    dlg.element?.classList?.add?.("lv-home-dialog");
    const triggerEl = (typeof document !== "undefined" ? document.activeElement : null) as HTMLElement | null;

    const restoreFocus = () => {
        try {
            triggerEl?.focus?.();
        } catch { /* soft */ }
    };

    let wasConnected = Boolean(dlg.element?.isConnected);
    let destroyed = false;
    let focusTrap: FocusTrapInstance | null = null;

    let parentObserver: MutationObserver | null = null;
    const cleanupListeners = () => {
        observer?.disconnect();
        parentObserver?.disconnect();
        parentObserver = null;
        try {
            focusTrap?.release();
        } catch { /* soft */ }
        focusTrap = null;
        dlg.element?.removeEventListener?.("keydown", handleKeydown);
        if (typeof window !== "undefined") {
            window.removeEventListener("keydown", handleKeydown, true);
        }
    };

    const finalizeClose = (callOriginalDestroy: boolean) => {
        if (destroyed) return;
        destroyed = true;
        cleanupListeners();
        if (callOriginalDestroy) originalDestroy();
        onClose?.();
        restoreFocus();
    };

    const handleKeydown = (e: KeyboardEvent) => {
        if (dlg.element?.isConnected) {
            wasConnected = true;
        } else if (wasConnected && dlg.element?.isConnected === false) {
            finalizeClose(false);
            return;
        }
        if (isImeComposing(e)) return;
        const activeEl = typeof document !== "undefined" ? (document.activeElement as Element | null) : null;
        if (isElementInFloatingMenu(e.target) || isElementInFloatingMenu(activeEl)) {
            return;
        }
        if (e.key === "Escape") {
            if (!isTopmostDialogElement(dlg.element)) return;
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation?.();
            dlg.destroy();
            return;
        }

        if (trapFocus && e.key === "Tab") {
            const activeElement = typeof document !== "undefined" ? (document.activeElement as HTMLElement | null) : null;
            const elementHasContains = typeof dlg.element?.contains === "function";
            const outsideElement = !activeElement
                || (elementHasContains && !dlg.element.contains(activeElement));
            if (activeElement === dlg.element || outsideElement) {
                const focusables = Array.from(
                    dlg.element.querySelectorAll<HTMLElement>(
                        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                    )
                ).filter((el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el === activeElement);
                if (focusables.length > 0) {
                    e.preventDefault();
                    (e.shiftKey ? focusables[focusables.length - 1] : focusables[0]).focus();
                    return;
                }
            }
            if (!focusTrap) {
                const focusables = Array.from(
                    dlg.element.querySelectorAll<HTMLElement>(
                        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                    )
                ).filter((el) => el.offsetWidth > 0 || el.offsetHeight > 0 || el === activeElement);

                if (focusables.length > 0) {
                    const first = focusables[0];
                    const last = focusables[focusables.length - 1];

                    if (e.shiftKey && activeElement === first) {
                        e.preventDefault();
                        last.focus();
                    } else if (!e.shiftKey && activeElement === last) {
                        e.preventDefault();
                        first.focus();
                    }
                }
            }
        }
    };

    dlg.element?.addEventListener?.("keydown", handleKeydown);
    if (typeof window !== "undefined") {
        window.addEventListener("keydown", handleKeydown, true);
    }

    const scheduleFocus = typeof requestAnimationFrame === "function"
        ? requestAnimationFrame
        : (cb: () => void) => setTimeout(cb, 0);

    const normalizeButtons = () => {
        try {
            dlg.element?.querySelectorAll?.<HTMLButtonElement>("button:not([type])").forEach((btn) => {
                btn.type = "button";
            });
            // 自动绑定所有取消/关闭按钮，杜绝无点击行为的假关闭钮
            const cancels = dlg.element?.querySelectorAll?.<HTMLButtonElement>(
                ".b3-button--cancel, [data-type='cancel'], [data-role='close'], .lv-modal-close"
            );
            cancels?.forEach((btn) => {
                if (!btn.getAttribute("data-lv-close-bound") && !btn.hasAttribute?.("data-lv-skip-auto-close")) {
                    btn.setAttribute("data-lv-close-bound", "1");
                    btn.addEventListener("click", () => dlg.destroy());
                }
            });

            // 顶栏 44x44 关闭按钮与移动端 Esc-only 强制关闭面保障（真机教训：手机无 Esc 键且思源 Dialog 默认无关闭叉号或过小）
            if (typeof document !== "undefined" && dlg.element && typeof document.createElement === "function") {
                const header = dlg.element.querySelector?.(".b3-dialog__header");
                const existingHeaderClose = header?.querySelector?.(".lv-dialog-mobile-close-btn, .b3-dialog__close, .lv-modal-close")
                    || dlg.element.querySelector?.(".b3-dialog__close");
                if (header && !existingHeaderClose) {
                    const closeBtn = document.createElement("button");
                    closeBtn.type = "button";
                    closeBtn.className = "lv-dialog-mobile-close-btn";
                    closeBtn.setAttribute("aria-label", "关闭");
                    closeBtn.setAttribute("title", "关闭");
                    closeBtn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
                    closeBtn.onclick = () => dlg.destroy();
                    header.appendChild(closeBtn);
                } else {
                    const isMobile = isLvHomeMobileViewport();
                    if (isMobile) {
                        const hasClose = dlg.element.querySelector(
                            ".b3-button--cancel, [data-type='cancel'], .lv-modal-close, .lv-mobile-close, .lv-dialog-mobile-close-btn, [aria-label*='关闭'], [aria-label*='close']"
                        );
                        if (!hasClose) {
                            const container = dlg.element.querySelector(".b3-dialog__container") || dlg.element;
                            const closeBtn = document.createElement("button");
                            closeBtn.type = "button";
                            closeBtn.className = "lv-dialog-mobile-close-btn";
                            closeBtn.setAttribute("aria-label", "关闭");
                            closeBtn.setAttribute("title", "关闭");
                            closeBtn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`;
                            closeBtn.onclick = () => dlg.destroy();
                            container.appendChild?.(closeBtn);
                        }
                    }
                }
            }
        } catch { /* soft */ }
    };

    const resolveFocusTarget = (guardMobileInput: boolean): HTMLElement | null => {
        let target: HTMLElement | null | undefined;
        if (defaultFocus) {
            target = typeof defaultFocus === "string"
                ? dlg.element?.querySelector?.<HTMLElement>(defaultFocus)
                : defaultFocus;
        } else {
            const cancelBtn = dlg.element?.querySelector?.<HTMLElement>(CANCEL_OR_CLOSE_SELECTOR);
            const fallback = dlg.element?.querySelector?.<HTMLElement>('input:not([disabled]), select:not([disabled]), textarea:not([disabled]), button:not([disabled])');
            target = cancelBtn ?? fallback;
        }
        if (guardMobileInput && isTextEntryElement(target)) {
            let safeTarget: HTMLElement | null = null;
            try {
                const candidates = dlg.element?.querySelectorAll?.<HTMLElement>(CANCEL_OR_CLOSE_SELECTOR);
                if (candidates) {
                    for (const candidate of Array.from(candidates)) {
                        if (!candidate || typeof candidate.focus !== "function" || candidate.hasAttribute?.("disabled")) continue;
                        try {
                            if (typeof candidate.getClientRects === "function" && candidate.getClientRects().length === 0) continue;
                            const cs = typeof getComputedStyle === "function" ? getComputedStyle(candidate) : null;
                            if (cs && (cs.display === "none" || cs.visibility === "hidden")) continue;
                        } catch { /* soft */ }
                        safeTarget = candidate;
                        break;
                    }
                } else {
                    safeTarget = dlg.element?.querySelector?.<HTMLElement>(CANCEL_OR_CLOSE_SELECTOR) ?? null;
                }
            } catch {
                safeTarget = null;
            }
            if (safeTarget) {
                target = safeTarget;
            } else if (dlg.element) {
                dlg.element.tabIndex = -1;
                target = dlg.element;
            }
        }
        return target ?? null;
    };

    normalizeButtons();

    if (trapFocus && canUseLvFocusTrap(dlg.element)) {
        try {
            const guardMobileInput = !allowTouchInputFocus && isLvHomeMobileViewport();
            if (guardMobileInput && dlg.element) dlg.element.tabIndex = -1;
            // 把解析推迟到 lv-focus-trap 的 16ms 初始聚焦时统一执行，避免其默认“首个可聚焦元素”
            // 与下方 rAF 目标（取消钮/桌面 defaultFocus）竞态覆盖。
            const focusProxy = {
                focus: () => {
                    try {
                        const guard = !allowTouchInputFocus && isLvHomeMobileViewport();
                        if (guard && dlg.element) dlg.element.tabIndex = -1;
                        resolveFocusTarget(guard)?.focus?.();
                    } catch { /* soft */ }
                },
            } as unknown as HTMLElement;
            focusTrap = createFocusTrap(dlg.element, {
                initialFocus: focusProxy,
                restoreFocus: false,
                fallbackToContainer: true,
            });
            focusTrap.activate();
        } catch {
            focusTrap = null;
        }
    }

    const observer = typeof MutationObserver !== "undefined" && dlg.element instanceof Node
        ? new MutationObserver(() => normalizeButtons())
        : null;
    try {
        observer?.observe(dlg.element, { childList: true, subtree: true });
    } catch { /* soft */ }

    const attachRemovalObserver = () => {
        if (destroyed || parentObserver || typeof MutationObserver === "undefined" || !(dlg.element instanceof Node)) return;
        if (dlg.element.isConnected) wasConnected = true;
        const watchRoot = dlg.element.parentNode ?? (typeof document !== "undefined" ? document.body : null);
        if (!(watchRoot instanceof Node)) return;
        const watchSubtree = watchRoot !== dlg.element.parentNode;
        parentObserver = new MutationObserver(() => {
            if (dlg.element?.isConnected) {
                wasConnected = true;
            } else if (wasConnected && dlg.element?.isConnected === false) {
                finalizeClose(false);
            }
        });
        try {
            parentObserver.observe(watchRoot, { childList: true, subtree: watchSubtree });
        } catch { /* soft */ }
    };
    attachRemovalObserver();

    scheduleFocus(() => {
        try {
            attachRemovalObserver();
            normalizeButtons();
            if (!focusTrap) {
                const guardMobileInput = !allowTouchInputFocus && isLvHomeMobileViewport();
                resolveFocusTarget(guardMobileInput)?.focus?.();
            }
        } catch { /* soft */ }
    });

    const originalDestroy = typeof dlg.destroy === "function" ? dlg.destroy.bind(dlg) : () => undefined;
    dlg.destroy = () => {
        finalizeClose(true);
    };

    return { restoreFocus, destroy: dlg.destroy };
}
