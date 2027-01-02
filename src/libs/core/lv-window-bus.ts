// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-window-bus.ts by sync-kit --emit-lock.
/**
 * 跨窗口失效广播助手（T-W3-13）
 *
 * 优先使用 `BroadcastChannel` 向其它窗口广播 `{type:"invalidate", channel, origin, reason, at}`；
 * 无 `BroadcastChannel` 时安全降级为 `localStorage` + `storage` 事件；两者均不可用时降级为 no-op
 * （`supported=false`、`notify()` 返回 false），绝不抛错阻塞调用方。
 *
 * 纯 TS、可注入通道/存储/事件目标用于单测。
 * T-P0-01 同步承载 DOM 安全原语：safeCopyText(text, doc?) 与 resolvePortalRoot(anchorEl)。
 */

export interface LvBroadcastChannelLike {
    postMessage(message: unknown): void;
    close?: () => void;
    onmessage?: ((event: { data?: unknown }) => void) | null;
}

export type LvBroadcastChannelCtor = new (name: string) => LvBroadcastChannelLike;

export interface LvWindowStorageLike {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
}

export interface LvWindowEventTargetLike {
    addEventListener?(type: string, listener: (event: unknown) => void): void;
    removeEventListener?(type: string, listener: (event: unknown) => void): void;
}

export interface LvWindowInvalidationMessage {
    type: "invalidate";
    channel: string;
    origin: string;
    reason: string;
    at: number;
}

export interface LvWindowInvalidationBusOptions {
    channel?: string;
    onInvalidate: (message: LvWindowInvalidationMessage) => void;
    BroadcastChannelImpl?: LvBroadcastChannelCtor | null;
    storage?: LvWindowStorageLike | null;
    eventTarget?: LvWindowEventTargetLike | null;
    origin?: string;
    now?: () => number;
}

export interface LvWindowInvalidationBus {
    readonly channel: string;
    readonly mode: "broadcast-channel" | "storage" | "none";
    readonly supported: boolean;
    readonly origin: string;
    notify(reason?: string): boolean;
    dispose(): void;
}

export const LV_WINDOW_BUS_DEFAULT_CHANNEL = "lv-kit-invalidation";

function resolveBroadcastChannel(options: LvWindowInvalidationBusOptions): LvBroadcastChannelCtor | null {
    if (options.BroadcastChannelImpl !== undefined) return options.BroadcastChannelImpl;
    const ctor = (globalThis as unknown as { BroadcastChannel?: LvBroadcastChannelCtor }).BroadcastChannel;
    return typeof ctor === "function" ? ctor : null;
}

function resolveStorage(options: LvWindowInvalidationBusOptions): LvWindowStorageLike | null {
    if (options.storage !== undefined) return options.storage;
    try {
        const storage = (globalThis as unknown as { localStorage?: LvWindowStorageLike }).localStorage;
        return storage && typeof storage.getItem === "function" && typeof storage.setItem === "function" ? storage : null;
    } catch {
        return null;
    }
}

function resolveEventTarget(options: LvWindowInvalidationBusOptions): LvWindowEventTargetLike | null {
    if (options.eventTarget !== undefined) return options.eventTarget;
    const g = globalThis as unknown as { window?: LvWindowEventTargetLike; addEventListener?: LvWindowEventTargetLike["addEventListener"] };
    if (g.window && typeof g.window.addEventListener === "function") return g.window;
    if (typeof g.addEventListener === "function") return g as LvWindowEventTargetLike;
    return null;
}

let originSeq = 0;

export function createWindowInvalidationBus(options: LvWindowInvalidationBusOptions): LvWindowInvalidationBus {
    if (!options || typeof options.onInvalidate !== "function") {
        throw new TypeError("createWindowInvalidationBus: onInvalidate must be a function");
    }
    const channelName = String(options.channel || LV_WINDOW_BUS_DEFAULT_CHANNEL).trim() || LV_WINDOW_BUS_DEFAULT_CHANNEL;
    const origin = String(options.origin || `win_${Date.now()}_${++originSeq}`);
    const now = options.now || (() => Date.now());
    const storageKey = `lv_bus_${channelName}`;
    let disposed = false;
    let mode: LvWindowInvalidationBus["mode"] = "none";
    let bc: LvBroadcastChannelLike | null = null;
    let target: LvWindowEventTargetLike | null = null;
    let storage: LvWindowStorageLike | null = null;
    let storageListener: ((event: unknown) => void) | null = null;

    const accept = (input: unknown): void => {
        if (disposed || !input || typeof input !== "object") return;
        const msg = input as Partial<LvWindowInvalidationMessage>;
        if (msg.type !== "invalidate" || msg.channel !== channelName || msg.origin === origin) return;
        try {
            options.onInvalidate({
                type: "invalidate",
                channel: channelName,
                origin: String(msg.origin || ""),
                reason: String(msg.reason || ""),
                at: Number.isFinite(Number(msg.at)) ? Number(msg.at) : now(),
            });
        } catch {
            // 订阅回调异常不得影响广播链路。
        }
    };

    const makeMessage = (reason = ""): LvWindowInvalidationMessage => ({
        type: "invalidate",
        channel: channelName,
        origin,
        reason: String(reason || ""),
        at: now(),
    });

    const Ctor = resolveBroadcastChannel(options);
    if (Ctor) {
        try {
            const channel = new Ctor(channelName);
            channel.onmessage = (event) => accept(event?.data);
            bc = channel;
            mode = "broadcast-channel";
        } catch {
            bc = null;
        }
    }
    if (!bc) {
        storage = resolveStorage(options);
        target = resolveEventTarget(options);
        if (storage && target && typeof target.addEventListener === "function") {
            const key = storageKey;
            storageListener = (event: unknown) => {
                if (disposed) return;
                const ev = event as { key?: string; newValue?: string | null };
                if (ev?.key !== key || !ev.newValue) return;
                try {
                    accept(JSON.parse(ev.newValue));
                } catch {
                    // 非 JSON 或旧格式写入忽略。
                }
            };
            target.addEventListener("storage", storageListener);
            mode = "storage";
        }
    }

    const notify = (reason = ""): boolean => {
        if (disposed) return false;
        const message = makeMessage(reason);
        if (mode === "broadcast-channel" && bc) {
            try {
                bc.postMessage(message);
                return true;
            } catch {
                return false;
            }
        }
        if (mode === "storage" && storage) {
            try {
                storage.setItem(storageKey, JSON.stringify(message));
                return true;
            } catch {
                return false;
            }
        }
        return false;
    };

    const dispose = (): void => {
        if (disposed) return;
        disposed = true;
        if (bc) {
            try {
                bc.onmessage = null;
                bc.close?.();
            } catch {
                // ignore
            }
            bc = null;
        }
        if (target && storageListener && typeof target.removeEventListener === "function") {
            try {
                target.removeEventListener("storage", storageListener);
            } catch {
                // ignore
            }
        }
        storageListener = null;
        target = null;
        storage = null;
    };

    return {
        channel: channelName,
        get mode() {
            return mode;
        },
        get supported() {
            return mode !== "none";
        },
        origin,
        notify,
        dispose,
    };
}

/* ===== T-P0-01 DOM 安全原语：safeCopyText（≤40 行）与 resolvePortalRoot ===== */

/**
 * 全生态统一剪贴板复制原语：优先 navigator.clipboard（HTTPS/安全上下文）；
 * 非 HTTPS 局域网/NAS 不可用或权限拒绝时优雅降级 textarea + document.execCommand("copy")。
 */
export async function safeCopyText(text: string, doc?: Document | null): Promise<boolean> {
    const value = String(text ?? "");
    const ownerDoc = doc !== undefined ? doc : (typeof document !== "undefined" ? document : null);
    const nav = ownerDoc?.defaultView?.navigator ?? (typeof navigator !== "undefined" ? navigator : null);
    const clipboard = nav?.clipboard;
    if (clipboard && typeof clipboard.writeText === "function") {
        try {
            await clipboard.writeText(value);
            return true;
        } catch { /* 非安全上下文 / 权限拒绝 → 降级 */ }
    }
    if (!ownerDoc || typeof ownerDoc.createElement !== "function" || typeof ownerDoc.execCommand !== "function") return false;
    const host = ownerDoc.body ?? ownerDoc.documentElement;
    if (!host || typeof host.appendChild !== "function") return false;
    let area: HTMLTextAreaElement | null = null;
    try {
        area = ownerDoc.createElement("textarea");
        area.value = value;
        area.setAttribute("readonly", "");
        area.style.cssText = "position:absolute;left:-9999px;top:0;opacity:0";
        host.appendChild(area);
        area.focus?.();
        area.select?.();
        area.setSelectionRange?.(0, value.length);
        return ownerDoc.execCommand("copy") === true;
    } catch {
        return false;
    } finally {
        try { area?.parentNode?.removeChild(area); } catch { /* ignore */ }
    }
}

export interface LvPortalAnchorLike {
    ownerDocument?: { body?: HTMLElement | null } | null;
}

/** 副窗 Portal 挂载根：严格返回 anchorEl?.ownerDocument?.body ?? document.body（缺省回退主窗）。 */
export function resolvePortalRoot(anchorEl?: LvPortalAnchorLike | null): HTMLElement {
    return (anchorEl?.ownerDocument?.body ?? document.body) as HTMLElement;
}

export const createLvWindowInvalidationBus = createWindowInvalidationBus;
export const createLvWindowBus = createWindowInvalidationBus;
export default createWindowInvalidationBus;
