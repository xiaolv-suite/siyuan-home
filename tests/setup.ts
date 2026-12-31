import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach } from "vitest";

// 测试全局环境注入：为 lv-notice-kit 等需要 window/CommonJS require 的生态组件提供轻量兼容模拟
if (typeof (globalThis as any).require !== "function") {
    (globalThis as any).require = createRequire(import.meta.url);
}
if (typeof globalThis.window === "undefined") {
    const storage = new Map<string, string>();
    const fakeLocalStorage = {
        getItem: (k: string) => storage.get(k) ?? null,
        setItem: (k: string, v: string) => { storage.set(k, String(v)); },
        removeItem: (k: string) => { storage.delete(k); },
        clear: () => { storage.clear(); },
    };

    const eventListeners = new Map<string, Set<Function>>();

    (globalThis as any).window = globalThis;
    (globalThis as any).localStorage = fakeLocalStorage;
    (globalThis as any).dispatchEvent = (event: any) => {
        const set = eventListeners.get(event?.type || "");
        if (set) {
            for (const fn of set) {
                try { fn(event); } catch { /* ignore */ }
            }
        }
        return true;
    };
    (globalThis as any).addEventListener = (type: string, listener: Function) => {
        if (!eventListeners.has(type)) eventListeners.set(type, new Set());
        eventListeners.get(type)!.add(listener);
    };
    (globalThis as any).removeEventListener = (type: string, listener: Function) => {
        eventListeners.get(type)?.delete(listener);
    };
    if (typeof (globalThis as any).CustomEvent === "undefined") {
        (globalThis as any).CustomEvent = class CustomEvent {
            type: string;
            detail: any;
            constructor(type: string, params: any = {}) {
                this.type = type;
                this.detail = params?.detail;
            }
        };
    }
}

if (typeof (globalThis as any).HTMLElement === "undefined") {
    (globalThis as any).HTMLElement = class HTMLElement {};
}

// W5-B3 瘦身后日记/诊断/写锁链路下沉到 lv-kit-compass-daily 子分包；单测直接调用
// notice-kit 的日记 API 时需先登记该分包入口（等价浏览器加载 public/lv-kit-compass-daily.js）。
{
    const dailyCode = readFileSync(resolve(import.meta.dirname, "../public/lv-kit-compass-daily.js"), "utf8");
    const mod = { exports: {} as any };
    new Function("module", "exports", dailyCode)(mod, mod.exports);
    const g = globalThis as any;
    const entry = g.__LV_KIT_CHUNKS__?.["lv-kit-compass-daily"] ?? mod.exports;
    g.__LV_KIT_CHUNKS__ = { ...(g.__LV_KIT_CHUNKS__ || {}), "lv-kit-compass-daily": entry };
    if (g.window && g.window !== g) {
        g.window.__LV_KIT_CHUNKS__ = { ...(g.window.__LV_KIT_CHUNKS__ || {}), "lv-kit-compass-daily": entry };
    }
}

// 单测里会使用 fake timers / 替换 window；每个用例前重置 daily 实例缓存，
// 让分包按当前 Date/window 环境重新初始化（桥接的 Date 在 init 时捕获）。
beforeEach(() => {
    const g = globalThis as any;
    const clear = (host: any) => {
        const inst = host?.__LV_KIT_CHUNK_INSTANCES__;
        if (inst && typeof inst.delete === "function") inst.delete("lv-kit-compass-daily");
    };
    clear(g);
    if (g.window && g.window !== g) clear(g.window);
});
