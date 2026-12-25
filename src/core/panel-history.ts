/**
 * 2026.12.43 Wave 1：SiYuan 3.9.1 #22202 自定义页签原生前进/后退桥。
 * - 页签只保存当前屏幕与台账模块（纯 JSON 值）；
 * - 旧宿主 / 非页签表面（dock / mobile）由调用方决定是否回落浏览器历史；
 * - 页签被关闭后 restorer 自动从 WeakMap 消失，不会恢复不存在的页签。
 */
export interface PanelHistoryState {
    screen: string;
    moduleId?: string;
    scrollTop?: number;
}

export function createPanelHistoryState(screen: string, moduleId?: string, scrollTop?: number): PanelHistoryState {
    const state: PanelHistoryState = {screen};
    if (moduleId) state.moduleId = moduleId;
    if (typeof scrollTop === "number" && Number.isFinite(scrollTop)) state.scrollTop = Math.max(0, Math.round(scrollTop));
    return state;
}

export function normalizePanelHistoryState(
    raw: unknown,
    isScreen: (value: unknown) => boolean,
): PanelHistoryState | undefined {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
    const value = raw as Record<string, unknown>;
    if (!isScreen(value.screen)) return undefined;
    const moduleId = typeof value.moduleId === "string" && value.moduleId.trim() ? value.moduleId.trim() : undefined;
    const scrollTop = typeof value.scrollTop === "number" && Number.isFinite(value.scrollTop) ? value.scrollTop : undefined;
    return createPanelHistoryState(value.screen as string, moduleId, scrollTop);
}

export type PanelHistoryRestorer = (state: PanelHistoryState, direction?: "back" | "forward") => void | Promise<void>;

const restorers = new WeakMap<Element, PanelHistoryRestorer>();

export function registerPanelHistoryRestorer(element: Element, restorer: PanelHistoryRestorer): () => void {
    restorers.set(element, restorer);
    return () => {
        if (restorers.get(element) === restorer) restorers.delete(element);
    };
}

export function restorePanelHistory(
    element: Element,
    raw: unknown,
    direction?: "back" | "forward",
    isScreen: (value: unknown) => boolean = (value) => typeof value === "string",
): void | Promise<void> {
    const restorer = restorers.get(element);
    if (!restorer) return;
    const state = normalizePanelHistoryState(raw, isScreen);
    if (!state) return;
    return restorer(state, direction);
}

function jsonSafeState(state: PanelHistoryState): PanelHistoryState | undefined {
    try {
        return JSON.parse(JSON.stringify(createPanelHistoryState(state.screen, state.moduleId, state.scrollTop))) as PanelHistoryState;
    } catch {
        return undefined;
    }
}

export function pushPanelHistory(plugin: any, tabId: string | undefined, state: PanelHistoryState): boolean {
    if (!tabId) return false;
    const push = plugin?.pushNavigationHistory;
    if (typeof push !== "function") return false;
    const safe = jsonSafeState(state);
    if (!safe) return false;
    try {
        return push.call(plugin, {tabId, state: safe}) !== false;
    } catch {
        return false;
    }
}

export function replacePanelHistory(plugin: any, tabId: string | undefined, state: PanelHistoryState): boolean {
    if (!tabId) return false;
    const replace = plugin?.replaceNavigationHistory;
    if (typeof replace !== "function") return false;
    const safe = jsonSafeState(state);
    if (!safe) return false;
    try {
        return replace.call(plugin, {tabId, state: safe}) !== false;
    } catch {
        return false;
    }
}
