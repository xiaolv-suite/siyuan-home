/**
 * Wave H0 / OPT-13：home-*.js 懒分包加载器。
 *
 * 与 lv-kit 的 loadLvKitChunk 同构：确定性 IIFE + ?rev= 缓存击穿 + 全局注册表。
 * 分包缺失/加载失败时抛出可读错误，由调用点 try/catch 后提示，绝不白屏。
 */
import { HOME_CHUNK_REVS } from "./chunk-revs.generated";

export type HomeChunkName = "io-tools" | "vehicle-anniv" | "study" | "settings-dr" | "quick-flow" | "sandbox" | "diary-footprint";

export const HOME_CHUNK_FILES: Record<HomeChunkName, string> = {
    "io-tools": "home-io-tools.js",
    "vehicle-anniv": "home-vehicle-anniv.js",
    study: "home-study.js",
    "settings-dr": "home-settings-dr.js",
    "quick-flow": "home-quick-flow.js",
    sandbox: "home-sandbox.js",
    "diary-footprint": "home-diary-footprint.js",
};

export class HomeChunkLoadError extends Error {
    readonly chunk: string;
    constructor(chunk: string, reason: string) {
        super(`分包 ${HOME_CHUNK_FILES[chunk as HomeChunkName] ?? chunk} 加载失败：${reason}`);
        this.name = "HomeChunkLoadError";
        this.chunk = chunk;
    }
}

/**
 * 主包级唯一宿主纪元。
 * - 停用/重启用或集市热更新会重新求值主包，得到新 Symbol；
 * - 旧 IIFE 分包的注册表虽然还挂在 window 上，但 epoch 不匹配，必须重新加载，
 *   避免“新主包 + 旧分包”绑死旧宿主。
 */
const HOST_EPOCH = Symbol("lv-home-chunk-host");
const CHUNK_LOAD_TIMEOUT_MS = 20_000;

export const __HOME_CHUNK_HOST_EPOCH_FOR_TESTS__ = HOST_EPOCH;

let configuredPluginId = "";
let configuredBase = "";

/** 插件启动时调用一次；plugin.name 决定 /plugins/<id>/ 资源前缀。 */
export function configureHomeChunks(options: { pluginId?: string; base?: string } = {}): void {
    configuredPluginId = String(options.pluginId || "").trim();
    configuredBase = String(options.base || "").trim();
}

function assetBase(): string {
    if (configuredBase) return configuredBase.endsWith("/") ? configuredBase : `${configuredBase}/`;
    try {
        const loc = typeof window !== "undefined" ? window.location : undefined;
        const pathname = String(loc?.pathname || "");
        if (!loc || (loc.protocol !== "http:" && loc.protocol !== "https:")) return "./";
        const stageIdx = pathname.indexOf("/stage/");
        const prefix = stageIdx >= 0 ? pathname.slice(0, stageIdx) : "";
        const pid = configuredPluginId || "siyuan-home";
        return `${prefix}/plugins/${encodeURIComponent(pid)}/`;
    } catch {
        return "./";
    }
}

function testRegistry(): Record<string, any> | null {
    const g = globalThis as any;
    return g.__LV_HOME_CHUNK_TEST_APIS__ && typeof g.__LV_HOME_CHUNK_TEST_APIS__ === "object"
        ? g.__LV_HOME_CHUNK_TEST_APIS__
        : null;
}

/** 测试专用：预注册分包 API（Node 无 DOM 时走这里）。 */
export function __registerHomeChunkForTests(name: HomeChunkName, api: any): void {
    const g = globalThis as any;
    g.__LV_HOME_CHUNK_TEST_APIS__ = g.__LV_HOME_CHUNK_TEST_APIS__ || {};
    g.__LV_HOME_CHUNK_TEST_APIS__[name] = api;
}

export function __resetHomeChunksForTests(): void {
    const g = globalThis as any;
    delete g.__LV_HOME_CHUNK_TEST_APIS__;
    disposeHomeChunks();
}

function currentRev(name: HomeChunkName): string {
    return HOME_CHUNK_REVS[name] || "dev";
}

function isCacheValid(name: HomeChunkName): boolean {
    const w = typeof window !== "undefined" ? (window as any) : null;
    if (!w) return false;
    const entry = w.__LV_HOME_CHUNKS__?.[name];
    const meta = w.__LV_HOME_CHUNK_META__?.[name];
    return Boolean(entry && meta && meta.rev === currentRev(name) && meta.epoch === HOST_EPOCH);
}

export function isHomeChunkLoaded(name: HomeChunkName): boolean {
    const test = testRegistry();
    if (test?.[name]) return true;
    return isCacheValid(name);
}

/** 停用/重启用、集市热更新或页面卸载时清理分包注册表与脚本节点。 */
export function disposeHomeChunks(): void {
    const w = typeof window !== "undefined" ? (window as any) : null;
    if (w) {
        delete w.__LV_HOME_CHUNKS__;
        delete w.__LV_HOME_CHUNK_PROMISES__;
        delete w.__LV_HOME_CHUNK_META__;
    }
    try {
        if (typeof document !== "undefined" && typeof (document as any).querySelectorAll === "function") {
            (document as any).querySelectorAll('script[id^="lv-home-chunk-"]').forEach((el: any) => {
                try {
                    el.remove();
                } catch {
                    /* ignore */
                }
            });
        }
    } catch {
        /* ignore */
    }
}

export async function loadHomeChunk<T = any>(name: HomeChunkName): Promise<T> {
    const test = testRegistry();
    if (test?.[name]) return test[name] as T;

    const w = typeof window !== "undefined" ? (window as any) : null;
    if (!w) throw new HomeChunkLoadError(name, "当前环境没有浏览器 DOM，无法按需加载脚本");

    const rev = currentRev(name);
    w.__LV_HOME_CHUNK_META__ = w.__LV_HOME_CHUNK_META__ || {};
    w.__LV_HOME_CHUNKS__ = w.__LV_HOME_CHUNKS__ || {};

    const registered = w.__LV_HOME_CHUNKS__[name];
    const meta = w.__LV_HOME_CHUNK_META__[name];
    if (registered && meta && meta.rev === rev && meta.epoch === HOST_EPOCH) return registered as T;

    // 旧宿主 / 旧 rev 的缓存一律作废，不能把旧 IIFE 绑到新主包上。
    if (registered || meta) {
        delete w.__LV_HOME_CHUNKS__[name];
        delete w.__LV_HOME_CHUNK_META__[name];
    }

    if (typeof document === "undefined" || typeof document.createElement !== "function") {
        throw new HomeChunkLoadError(name, "当前环境没有浏览器 DOM，无法按需加载脚本");
    }

    w.__LV_HOME_CHUNK_PROMISES__ = w.__LV_HOME_CHUNK_PROMISES__ || {};
    const inflight = w.__LV_HOME_CHUNK_PROMISES__[name];
    if (inflight && (inflight as any).__lvRev === rev && (inflight as any).__lvEpoch === HOST_EPOCH) {
        return (await inflight) as T;
    }
    if (inflight) delete w.__LV_HOME_CHUNK_PROMISES__[name];

    // 先刷新宿主，再重新求值 <script>，避免分包执行时读到旧模块实例。
    const { installHomeChunkHost } = await import("./host.generated");
    installHomeChunkHost(w);

    const file = HOME_CHUNK_FILES[name];
    const src = `${assetBase()}${file}?rev=${encodeURIComponent(rev)}`;
    const promise = new Promise<any>((resolve, reject) => {
        const sid = `lv-home-chunk-${name}`;
        try {
            document.getElementById(sid)?.remove();
        } catch {
            /* ignore */
        }
        const s = document.createElement("script");
        s.id = sid;
        s.src = src;
        s.async = false;
        let settled = false;
        let timer: ReturnType<typeof setTimeout> | undefined;
        const cleanup = () => {
            if (timer !== undefined) {
                clearTimeout(timer);
                timer = undefined;
            }
        };
        const fail = (err: unknown) => {
            if (settled) return;
            settled = true;
            cleanup();
            try {
                s.remove();
            } catch {
                /* ignore */
            }
            reject(err instanceof Error ? err : new HomeChunkLoadError(name, String(err)));
        };
        s.onload = () => {
            if (settled) return;
            const entry = w.__LV_HOME_CHUNKS__?.[name];
            if (!entry) {
                fail(new HomeChunkLoadError(name, `脚本已加载但未注册 __LV_HOME_CHUNKS__["${name}"]（${src}）`));
                return;
            }
            settled = true;
            cleanup();
            resolve(entry);
        };
        s.onerror = () => {
            fail(new HomeChunkLoadError(name, `无法下载 ${src}，请确认插件资源完整或刷新页面重试`));
        };
        timer = setTimeout(() => {
            fail(new HomeChunkLoadError(name, `加载超时（${CHUNK_LOAD_TIMEOUT_MS} ms）：${src}`));
        }, CHUNK_LOAD_TIMEOUT_MS);
        (document.head || document.body).appendChild(s);
    });
    (promise as any).__lvRev = rev;
    (promise as any).__lvEpoch = HOST_EPOCH;

    w.__LV_HOME_CHUNK_PROMISES__[name] = promise;
    try {
        const entry = (await promise) as T;
        w.__LV_HOME_CHUNK_META__[name] = { rev, epoch: HOST_EPOCH };
        return entry;
    } catch (err) {
        if (w.__LV_HOME_CHUNK_PROMISES__[name] === promise) delete w.__LV_HOME_CHUNK_PROMISES__[name];
        delete w.__LV_HOME_CHUNK_META__[name];
        throw err instanceof HomeChunkLoadError ? err : new HomeChunkLoadError(name, err instanceof Error ? err.message : String(err));
    }
}

/** 调用点统一入口：加载失败时给出可读提示并返回 null，而不是把异常抛到事件循环。 */
export async function tryLoadHomeChunk<T = any>(
    name: HomeChunkName,
    onError?: (message: string) => void,
): Promise<T | null> {
    try {
        return await loadHomeChunk<T>(name);
    } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        onError?.(message);
        return null;
    }
}
