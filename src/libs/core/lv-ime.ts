// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-ime.ts by sync-kit --emit-lock.
/**
 * 中文/日文 IME 输入法合成期守卫（T-W2-16）
 *
 * 纯函数、无 DOM / Node 依赖：兼容 KeyboardEvent、旧版 keyCode 229、which 229 与 Process 键。
 */

export interface ImeKeyEventLike {
    isComposing?: boolean | null;
    keyCode?: number | null;
    which?: number | null;
    key?: string | null;
}

/** 当前键盘事件是否处于输入法合成期（Enter / Escape / Tab 等快捷键应让路）。 */
export function isImeComposing(event: ImeKeyEventLike | null | undefined): boolean {
    if (!event || typeof event !== "object") return false;
    try {
        if (event.isComposing === true) return true;
        if (event.keyCode === 229 || event.which === 229) return true;
        if (event.key === "Process") return true;
        return false;
    } catch {
        return false;
    }
}

export default isImeComposing;
