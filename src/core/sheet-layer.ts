/**
 * 全屏弹层层叠协调（sheet-layer，topic#100 P1）：
 *
 * `.lv-modal` 弹层（快速记录、台账建档）打开时，在 `body` 上打一个全局标记，
 * 让同一屏里两个"更高/更晚"的浮层让位：
 * 1. 统一通知横幅 `#lv-notice-host`：kit 内联写入 z-index ≥ 1200，实测 390×844
 *    会完整盖住「快速记录」标题与「记日常流水 / 建立档案记录」两个主选项；
 * 2. 移动端底部主导航 `.lv-mobile-bottom-nav`：固定在视口底，实测压住底部
 *    动作区最后一行（「保存并继续」只露半行）。
 *
 * 只改层叠与可见性，不动任何提醒/记录业务；用 owner 集合而非布尔开关，
 * 多个弹层可以同时登记，先关的不误伤后开的。
 */
export const HOME_SHEET_OPEN_CLASS = "lv-home-sheet-open";

const sheetOwners = new Set<string>();

/** 登记/注销一个打开中的弹层（owner 用稳定的组件标识，重复调用幂等）。 */
export function setHomeSheetLayer(owner: string, open: boolean): void {
    if (typeof document === "undefined" || !document.body?.classList) return;
    if (open) sheetOwners.add(owner);
    else sheetOwners.delete(owner);
    document.body.classList.toggle(HOME_SHEET_OPEN_CLASS, sheetOwners.size > 0);
}

/** 当前是否有弹层登记（测试与调试用）。 */
export function isHomeSheetLayerOpen(): boolean {
    return sheetOwners.size > 0;
}

/** 清空登记（插件卸载/测试隔离用，避免标记残留）。 */
export function resetHomeSheetLayer(): void {
    sheetOwners.clear();
    if (typeof document !== "undefined" && document.body?.classList) {
        document.body.classList.remove(HOME_SHEET_OPEN_CLASS);
    }
}
