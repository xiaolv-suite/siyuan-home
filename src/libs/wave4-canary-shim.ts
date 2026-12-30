/**
 * Wave 4 T-W4-01 微核金丝雀接入层（common + home 共用同口径，仅根仓 shim 的 vendored 封装）。
 *
 * - 启动：bootstrapLvKitShim 接入外置 public/lv-kit-runtime.js；已加载则直接共享，缺失/异常静默降级轻壳；
 * - 运行：唯一协议 Symbol.for("xiaolv.runtime.v2") / ABI_MAJOR=2 / Leader 单写者闸门；
 * - 卸载：dispose -> Leader 退任 + lease.release；最后租约释放时显式/内核 retire(epoch) 0 残留；
 * - 不写/不覆盖任何旧 __LV_*__ 全局；旧仓只读穿透桥由 session.legacy 提供。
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
const RUNTIME_SCRIPT_TIMEOUT_MS = 3000;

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

/** 按需加载一次性外置 lv-kit-runtime.js（IIFE 自动安装到 canonical Symbol 状态，不写 __LV_*__ 全局）。 */
export function loadWave4RuntimeScript(host: Host, pluginId: string): Promise<void> {
    if (hasRuntimeFacade(host)) return Promise.resolve();
    let doc: Document | null = null;
    try {
        doc =
            (host as { document?: Document }).document ||
            (typeof document !== "undefined" ? document : null);
    } catch {
        doc = null;
    }
    if (!doc || typeof doc.createElement !== "function") {
        return Promise.reject(new Error("runtime_document_unavailable"));
    }
    return new Promise<void>((resolve, reject) => {
        let settled = false;
        let timer: ReturnType<typeof setTimeout> | null = null;
        const settle = (action: () => void): void => {
            if (settled) return;
            settled = true;
            if (timer !== null) {
                clearTimeout(timer);
                timer = null;
            }
            action();
        };
        const script = doc.createElement("script");
        script.id = RUNTIME_SCRIPT_ID;
        script.src = `${resolveWave4PluginAssetBase(pluginId, host)}lv-kit-runtime.js`;
        script.async = true;
        script.onload = () => {
            settle(() =>
                hasRuntimeFacade(host)
                    ? resolve()
                    : reject(new Error("runtime_not_installed"))
            );
        };
        script.onerror = () => settle(() => reject(new Error("runtime_script_load_failed")));
        timer = setTimeout(
            () => settle(() => reject(new Error("runtime_script_timeout"))),
            RUNTIME_SCRIPT_TIMEOUT_MS
        );
        try {
            (timer as unknown as { unref?: () => void }).unref?.();
        } catch {
            /* ignore */
        }
        const parent = doc.head || doc.documentElement || doc.body;
        if (!parent || typeof parent.appendChild !== "function") {
            settle(() => reject(new Error("runtime_script_parent_missing")));
            return;
        }
        parent.appendChild(script);
    });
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
