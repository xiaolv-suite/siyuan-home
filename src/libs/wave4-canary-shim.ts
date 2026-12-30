/**
 * Wave 4 T-W4-01 微核金丝雀接入层（根仓唯一事实源，各插件仅 vendored 引用）。
 *
 * - 启动：bootstrapLvKitShim 接入外置 public/lv-kit-runtime.js；已加载则直接共享，缺失/异常静默降级轻壳；
 * - 注入去重：以 DOM `script#lv-kit-runtime-script` + 宿主共享 Symbol Promise 单例，8 仓并发注入仅产生 1 个 script；
 * - 运行：唯一协议 Symbol.for("xiaolv.runtime.v2") / ABI_MAJOR=2 / Leader 单写者闸门；
 * - 卸载：dispose -> Leader 退任 + lease.release；最后租约释放时显式/内核 retire(epoch) 0 残留；
 * - 不写/不覆盖任何旧 __LV_*__ 全局；真实 pluginVersion/kitVersion 经 Symbol.for("xiaolv.kit.version") 共享。
 */
import {
    bootstrapLvKitShim,
    type LvKitShimSession,
    type LvKitShimOptions,
} from "./lv-kit-shim";

export {
    createLegacyReadonlyBridge,
    createLvKitShim,
    LV_KIT_SHIM_MAX_RAW_BYTES,
    LV_KIT_SHIM_VERSION,
    LV_KIT_VERSION_SYMBOL_KEY,
} from "./lv-kit-shim";
export type { LvKitShimOptions, LvKitShimSession, LvLegacyReadonlyBridge } from "./lv-kit-shim";

type Host = Record<string | symbol, unknown>;

export interface Wave4CanaryInitOptions {
    pluginId: string;
    host?: Host;
    loadRuntime?: LvKitShimOptions["loadRuntime"];
    pluginVersion?: string;
    kitVersion?: string;
    capabilities?: string[];
    settingsWindow?: boolean;
    openInWindow?: boolean;
    onHostMount?: () => void;
    onHostUnmount?: () => void;
}

const RUNTIME_SYMBOL_KEY = "xiaolv.runtime.v2";
const RUNTIME_SCRIPT_ID = "lv-kit-runtime-script";
const RUNTIME_SCRIPT_STATE_ATTR = "data-lv-kit-runtime-state";
const RUNTIME_SCRIPT_TIMEOUT_MS = 3000;
/** 跨插件 bundle 共享的加载中 Promise 单例键（非 __LV_*__ 全局，不污染旧键集合）。 */
const RUNTIME_LOADING_SYMBOL = Symbol.for("xiaolv.runtime.script-loading");

let activeSession: LvKitShimSession | null = null;
let generation = 0;

function defaultHost(): Host {
    try {
        if (typeof window !== "undefined") return window as unknown as Host;
        if (typeof globalThis !== "undefined") return globalThis as unknown as Host;
    } catch {
        /* ignore */
    }
    return {};
}

function hasRuntimeFacade(host: Host): boolean {
    try {
        const state = host[Symbol.for(RUNTIME_SYMBOL_KEY)] as Record<PropertyKey, unknown> | undefined;
        return Boolean(state && state.protocol === 200 && state.abiMajor === 2 && state.microkernel);
    } catch {
        return false;
    }
}

function getLoadingPromise(host: Host): Promise<void> | null {
    try {
        const p = host[RUNTIME_LOADING_SYMBOL];
        return p && typeof (p as Promise<void>).then === "function" ? (p as Promise<void>) : null;
    } catch {
        return null;
    }
}

function setLoadingPromise(host: Host, promise: Promise<void> | null): void {
    try {
        if (promise) host[RUNTIME_LOADING_SYMBOL] = promise;
        else delete host[RUNTIME_LOADING_SYMBOL];
    } catch {
        /* ignore */
    }
}

function resolveDocument(host: Host): Document | null {
    try {
        const fromHost = (host as { document?: Document }).document;
        if (fromHost) return fromHost;
    } catch {
        /* ignore */
    }
    try {
        return typeof document !== "undefined" ? document : null;
    } catch {
        return null;
    }
}

function readScriptState(script: Element | null): string {
    if (!script) return "";
    try {
        const marked = script.getAttribute?.(RUNTIME_SCRIPT_STATE_ATTR);
        if (marked) return String(marked);
    } catch {
        /* ignore */
    }
    return "";
}

function markScriptState(script: Element | null, state: string): void {
    if (!script) return;
    try {
        script.setAttribute?.(RUNTIME_SCRIPT_STATE_ATTR, state);
    } catch {
        /* ignore */
    }
}

/** 与思源插件静态资源路径同口径：/plugins/<pluginId>/（兼容 /stage/ 前缀）。 */
export function resolveWave4PluginAssetBase(pluginId: string, host: Host): string {
    const id = String(pluginId || "").trim() || "xiaolv-common";
    try {
        const loc = (host as { location?: { pathname?: string; protocol?: string } }).location;
        const pathname = String(loc?.pathname || "");
        if (loc && (loc.protocol === "http:" || loc.protocol === "https:")) {
            const stageIdx = pathname.indexOf("/stage/");
            const prefix = stageIdx >= 0 ? pathname.slice(0, stageIdx) : "";
            return `${prefix}/plugins/${encodeURIComponent(id)}/`;
        }
    } catch {
        /* ignore */
    }
    return "./";
}

/**
 * 按需加载一次性外置 lv-kit-runtime.js：
 * - 已存在 runtime facade：直接 resolve；
 * - 同一 window 正在加载：复用全局 Promise 单例；
 * - DOM 已存在同 id script：复用已有节点并挂监听，绝不重复插入；
 * - 失败/超时：reject 但保留 script 的错误态，由 bootstrap 静默降级轻壳。
 */
export function loadWave4RuntimeScript(host: Host, pluginId: string): Promise<void> {
    if (hasRuntimeFacade(host)) return Promise.resolve();
    const doc = resolveDocument(host);
    if (!doc || typeof doc.createElement !== "function") {
        return Promise.reject(new Error("runtime_document_unavailable"));
    }
    const shared = getLoadingPromise(host);
    if (shared) return shared;

    let script: (HTMLScriptElement & { addEventListener?: Function }) | null = null;
    try {
        const found = typeof doc.getElementById === "function" ? doc.getElementById(RUNTIME_SCRIPT_ID) : null;
        script = (found as unknown as HTMLScriptElement & { addEventListener?: Function }) || null;
    } catch {
        script = null;
    }
    const existingState = readScriptState(script as unknown as Element | null);

    let resolvePromise!: () => void;
    let rejectPromise!: (err: Error) => void;
    const promise = new Promise<void>((resolve, reject) => {
        resolvePromise = resolve;
        rejectPromise = reject;
    });
    let settled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const settle = (error?: Error): void => {
        if (settled) return;
        settled = true;
        if (timer !== null) {
            clearTimeout(timer);
            timer = null;
        }
        setLoadingPromise(host, null);
        if (error) rejectPromise(error);
        else resolvePromise();
    };
    setLoadingPromise(host, promise);

    if (existingState === "loaded") {
        settle(hasRuntimeFacade(host) ? undefined : new Error("runtime_not_installed"));
        return promise;
    }
    if (existingState === "error") {
        settle(new Error("runtime_script_load_failed"));
        return promise;
    }

    const onLoad = (): void => {
        markScriptState(script as unknown as Element | null, "loaded");
        settle(hasRuntimeFacade(host) ? undefined : new Error("runtime_not_installed"));
    };
    const onError = (): void => {
        markScriptState(script as unknown as Element | null, "error");
        settle(new Error("runtime_script_load_failed"));
    };

    timer = setTimeout(
        () => {
            markScriptState(script as unknown as Element | null, "error");
            settle(new Error("runtime_script_timeout"));
        },
        RUNTIME_SCRIPT_TIMEOUT_MS
    );
    try {
        (timer as unknown as { unref?: () => void }).unref?.();
    } catch {
        /* ignore */
    }

    if (!script) {
        script = doc.createElement("script") as HTMLScriptElement & { addEventListener?: Function };
        script.id = RUNTIME_SCRIPT_ID;
        script.src = `${resolveWave4PluginAssetBase(pluginId, host)}lv-kit-runtime.js`;
        script.async = true;
        markScriptState(script as unknown as Element, "loading");
        script.onload = onLoad;
        script.onerror = onError;
        const parent = doc.head || doc.documentElement || doc.body;
        if (!parent || typeof parent.appendChild !== "function") {
            settle(new Error("runtime_script_parent_missing"));
            return promise;
        }
        try {
            parent.appendChild(script);
        } catch {
            settle(new Error("runtime_script_load_failed"));
            return promise;
        }
        return promise;
    }

    // 复用已有节点（可能来自未去重的旧 bundle）：挂监听但不覆盖旧 onload/onerror。
    if (typeof script.addEventListener === "function") {
        script.addEventListener("load", onLoad);
        script.addEventListener("error", onError);
    } else {
        const prevLoad = script.onload;
        const prevError = script.onerror;
        script.onload = ((ev: Event) => {
            try {
                (prevLoad as ((e: Event) => void) | null)?.call(script, ev);
            } catch {
                /* ignore */
            }
            onLoad();
        }) as typeof script.onload;
        script.onerror = ((ev: Event | string) => {
            try {
                (prevError as ((e: Event | string) => void) | null)?.call(script, ev);
            } catch {
                /* ignore */
            }
            onError();
        }) as typeof script.onerror;
    }
    return promise;
}

/**
 * 启动微核 Shim（幂等重建）：任何缺失/异常都不抛出，返回降级轻壳会话（或 null）。
 */
export async function initWave4CanaryShim(
    options: Wave4CanaryInitOptions
): Promise<LvKitShimSession | null> {
    disposeWave4CanaryShim();
    const myGeneration = ++generation;
    const host = options.host || defaultHost();
    try {
        const session = await bootstrapLvKitShim({
            pluginId: options.pluginId,
            host,
            semver: "2.0.0",
            pluginVersion: options.pluginVersion,
            kitVersion: options.kitVersion,
            capabilities: options.capabilities,
            settingsWindow: options.settingsWindow,
            openInWindow: options.openInWindow,
            onHostMount: options.onHostMount,
            onHostUnmount: options.onHostUnmount,
            loadRuntime:
                options.loadRuntime ||
                ((target) => loadWave4RuntimeScript(target, options.pluginId)),
        });
        if (myGeneration !== generation) {
            try {
                session.dispose();
            } catch {
                /* ignore */
            }
            return null;
        }
        activeSession = session;
        return session;
    } catch {
        return null;
    }
}

/**
 * 卸载：取消在途初始化 -> 最后租约显式 retire(epoch) -> dispose（Leader 退任 + lease.release）。
 * 多金丝雀共存时先退任的租约不 retire 共享 core，避免误伤仍在运行的另一个金丝雀。
 */
export function disposeWave4CanaryShim(): void {
    generation += 1;
    const session = activeSession;
    activeSession = null;
    if (!session) return;
    try {
        if (session.mode === "shared" && session.epoch > 0) {
            const diag = session.diagnostics();
            const leaseCount = diag && typeof diag.leaseCount === "number" ? diag.leaseCount : 0;
            if (leaseCount <= 1) {
                session.retireCurrentCore(session.epoch);
            }
        }
    } catch {
        /* ignore */
    }
    try {
        session.dispose();
    } catch {
        /* ignore */
    }
}

export function getWave4CanaryShim(): LvKitShimSession | null {
    return activeSession;
}

export function isWave4CanaryShimActive(): boolean {
    return Boolean(activeSession && activeSession.isActive());
}
