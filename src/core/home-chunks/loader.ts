/**
 * Wave H0 / OPT-13：home-*.js 懒分包加载器。
 *
 * 与 lv-kit 的 loadLvKitChunk 同构：确定性 IIFE + ?rev= 缓存击穿 + 全局注册表。
 * 分包缺失/加载失败时抛出可读错误，由调用点 try/catch 后提示，绝不白屏。
 */
import { HOME_CHUNK_REVS } from "./chunk-revs.generated";

export type HomeChunkName = "io-tools" | "vehicle-anniv" | "study" | "settings-dr" | "quick-flow";

export const HOME_CHUNK_FILES: Record<HomeChunkName, string> = {
    "io-tools": "home-io-tools.js",
    "vehicle-anniv": "home-vehicle-anniv.js",
    study: "home-study.js",
    "settings-dr": "home-settings-dr.js",
    "quick-flow": "home-quick-flow.js",
};

export class HomeChunkLoadError extends Error {
    readonly chunk: string;
    constructor(chunk: string, reason: string) {
        super(`分包 ${HOME_CHUNK_FILES[chunk as HomeChunkName] ?? chunk} 加载失败：${reason}`);
        this.name = "HomeChunkLoadError";
        this.chunk = chunk;
    }
}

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
    if (typeof window !== "undefined") {
        delete (window as any).__LV_HOME_CHUNKS__;
        delete (window as any).__LV_HOME_CHUNK_PROMISES__;
    }
}

export function isHomeChunkLoaded(name: HomeChunkName): boolean {
    const test = testRegistry();
    if (test?.[name]) return true;
    if (typeof window === "undefined") return false;
    return Boolean((window as any).__LV_HOME_CHUNKS__?.[name]);
}

export async function loadHomeChunk<T = any>(name: HomeChunkName): Promise<T> {
    const test = testRegistry();
    if (test?.[name]) return test[name] as T;

    const w = typeof window !== "undefined" ? (window as any) : null;
    if (!w || typeof document === "undefined" || typeof document.createElement !== "function") {
        throw new HomeChunkLoadError(name, "当前环境没有浏览器 DOM，无法按需加载脚本");
    }
    const registered = w.__LV_HOME_CHUNKS__?.[name];
    if (registered) return registered as T;

    w.__LV_HOME_CHUNK_PROMISES__ = w.__LV_HOME_CHUNK_PROMISES__ || {};
    if (w.__LV_HOME_CHUNK_PROMISES__[name]) return (await w.__LV_HOME_CHUNK_PROMISES__[name]) as T;

    const { installHomeChunkHost } = await import("./host.generated");
    installHomeChunkHost(w);

    const file = HOME_CHUNK_FILES[name];
    const rev = encodeURIComponent(HOME_CHUNK_REVS[name] || "dev");
    const src = `${assetBase()}${file}?rev=${rev}`;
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
        s.onload = () => {
            const entry = w.__LV_HOME_CHUNKS__?.[name];
            if (entry) resolve(entry);
            else reject(new HomeChunkLoadError(name, `脚本已加载但未注册 __LV_HOME_CHUNKS__["${name}"]（${src}）`));
        };
        s.onerror = () => {
            try {
                s.remove();
            } catch {
                /* ignore */
            }
            reject(new HomeChunkLoadError(name, `无法下载 ${src}，请确认插件资源完整或刷新页面重试`));
        };
        (document.head || document.body).appendChild(s);
    });

    w.__LV_HOME_CHUNK_PROMISES__[name] = promise;
    try {
        return (await promise) as T;
    } catch (err) {
        delete w.__LV_HOME_CHUNK_PROMISES__[name];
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
