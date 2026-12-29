// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-host-readonly.ts by sync-kit --emit-lock.
/**
 * 宿主只读态探测原语（T-W3-13）
 *
 * 统一覆盖思源插件可见的只读信号：`siyuan.isReadOnly` / 顶层 `isReadOnly` /
 * `siyuan.config.readonly` / `siyuan.isPublish`。任一为 true 即判定只读，供插件写按钮
 * 统一降级与提示，避免 8 仓各自拼装不一致的 readOnly 判断。
 *
 * 纯 TS、无 Node / DOM 依赖。
 */

export interface LvHostReadOnlyProbe {
    isReadOnly?: unknown;
    isPublish?: unknown;
    siyuan?: {
        isReadOnly?: unknown;
        isPublish?: unknown;
        config?: {
            readonly?: unknown;
            readOnly?: unknown;
            isReadOnly?: unknown;
        };
    };
}

/** 探测宿主是否处于只读态；无宿主对象时返回 false。 */
export function isHostReadOnly(source?: unknown): boolean {
    const g = globalThis as unknown as { window?: unknown };
    const roots = source && typeof source === "object" ? [source] : [globalThis, g.window].filter(Boolean);
    return roots.some((raw) => {
        const host = raw as LvHostReadOnlyProbe;
        const sy = host && typeof host === "object" ? host.siyuan : undefined;
        const cfg = sy && typeof sy === "object" ? sy.config : undefined;
        return (
            host?.isReadOnly === true ||
            sy?.isReadOnly === true ||
            sy?.isPublish === true ||
            cfg?.readonly === true ||
            cfg?.readOnly === true ||
            cfg?.isReadOnly === true
        );
    });
}

/** 只读态的统一用户提示（调用方可传入本地化函数覆盖）。 */
export function hostReadOnlyMessage(localize?: (key: string, fallback: string) => string): string {
    const fallback = "当前宿主处于只读模式，写入操作已拦截";
    if (typeof localize === "function") {
        const text = localize("hostReadOnlyBlocked", fallback);
        if (text) return text;
    }
    return fallback;
}

export default isHostReadOnly;
