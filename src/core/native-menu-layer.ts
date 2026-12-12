/**
 * 原生 Menu 在移动管家面板之上的层级修复（12.15 走查 P1）：
 *
 * 思源移动端把 `Menu` 渲染成 body 下的 `.b3-menu--sheet`，自带 z-index 13；
 * 管家移动宿主 `.b3-dialog--lvmobile` 固定 z-index 1000，菜单被面板整块盖住。
 * 这里只抬“从管家面板中打开的那一个原生菜单”，桌面或无移动宿主时完全不动，
 * 不新增全局 z-index 规则。层级优先取思源运行时 `window.siyuan.zIndex`，
 * 并以移动面板基线 1000 兜底。
 */
export const MOBILE_PANEL_SELECTOR = ".b3-dialog--lvmobile";
export const MOBILE_PANEL_Z_INDEX = 1000;
export const NATIVE_MENU_LIFT_CLASS = "lv-native-menu-above-panel";

export interface NativeMenuLayerDoc {
    querySelector(selector: string): Element | null;
}

export interface NativeMenuLayerOptions {
    /** 思源运行时当前层级；不传时读 window.siyuan.zIndex */
    hostZ?: number | null;
    /** 移动面板基线，默认 1000 */
    panelZ?: number;
    /** 测试注入；默认当前 document */
    doc?: NativeMenuLayerDoc | null;
}

/** 计算原生菜单层级：至少高于移动面板，且高于思源当前层级。 */
export function nativeMenuZIndex(
    hostZ?: number | null,
    panelZ: number = MOBILE_PANEL_Z_INDEX,
): number {
    const base = typeof hostZ === "number" && Number.isFinite(hostZ) && hostZ > 0
        ? Math.floor(hostZ)
        : 0;
    return Math.max(panelZ + 1, base + 1);
}

/**
 * 把已打开的原生菜单抬到移动管家面板之上。
 * 返回 false 表示没有移动面板或菜单元素（桌面/调用时机未到），调用方无需处理。
 */
export function liftNativeMenuAboveMobilePanel(
    menu: { element?: HTMLElement | null } | null | undefined,
    options: NativeMenuLayerOptions = {},
): boolean {
    const doc = options.doc === undefined
        ? (typeof document !== "undefined" ? document : null)
        : options.doc;
    if (!doc?.querySelector?.(MOBILE_PANEL_SELECTOR)) return false;
    const element = menu?.element;
    if (!element?.style) return false;
    const hostZ = options.hostZ !== undefined
        ? options.hostZ
        : (typeof window !== "undefined" ? (window as any).siyuan?.zIndex : undefined);
    const z = nativeMenuZIndex(hostZ, options.panelZ);
    element.classList?.add(NATIVE_MENU_LIFT_CLASS);
    element.style.setProperty("z-index", String(z), "important");
    return true;
}

/**
 * 打开菜单后调用：立即抬层，再在下一帧补一次，覆盖宿主在 open 后写回
 * 自身 class/style 的时序；下一帧仅在有移动面板时执行。
 */
export function raiseNativeMenuAboveMobilePanel(
    menu: { element?: HTMLElement | null } | null | undefined,
    options: NativeMenuLayerOptions = {},
): boolean {
    const applied = liftNativeMenuAboveMobilePanel(menu, options);
    if (applied && typeof requestAnimationFrame === "function") {
        requestAnimationFrame(() => liftNativeMenuAboveMobilePanel(menu, options));
    }
    return applied;
}
