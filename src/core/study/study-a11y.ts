/**
 * 学业弹层键盘/焦点收口（12.15）：
 * - Esc 关闭；Tab 在弹层内循环，避免焦点跑到宿主；
 * - 关闭后由调用屏恢复触发按钮焦点。
 */
const FOCUSABLE = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled]):not([type='hidden'])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "summary",
    "[tabindex]:not([tabindex='-1'])",
].join(",");

export function studyFocusables(container: HTMLElement | null | undefined): HTMLElement[] {
    if (!container) return [];
    return [...container.querySelectorAll<HTMLElement>(FOCUSABLE)]
        .filter((el) => el.offsetParent !== null || el === document.activeElement);
}

/** 处理弹层 Esc / Tab；返回 true 表示事件已被消费。 */
export function handleStudyDialogKeydown(
    event: KeyboardEvent,
    container: HTMLElement | null | undefined,
    onClose: () => void,
): boolean {
    if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onClose();
        return true;
    }
    if (event.key !== "Tab") return false;
    const focusables = studyFocusables(container);
    if (focusables.length === 0) {
        if (container) {
            event.preventDefault();
            container.focus();
            return true;
        }
        return false;
    }
    const current = document.activeElement as HTMLElement | null;
    const index = current ? focusables.indexOf(current) : -1;
    if (event.shiftKey) {
        if (index <= 0) {
            event.preventDefault();
            focusables[focusables.length - 1]?.focus();
            return true;
        }
    } else if (index === focusables.length - 1 || index === -1) {
        event.preventDefault();
        focusables[0]?.focus();
        return true;
    }
    return false;
}

/** 关闭弹层后把焦点还给触发按钮（下一帧，避免被 unmount 覆盖）。 */
export function restoreStudyFocus(element: HTMLElement | null | undefined): void {
    requestAnimationFrame(() => element?.focus());
}
