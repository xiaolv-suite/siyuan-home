// GENERATED — do not edit. Projected from packages/lv-kit/lv-safe-mode.ts by sync-kit --emit-lock.
/**
 * EN-02（限边界版）：模块级熔断器 / 安全模式。
 *
 * 硬边界（doc#161 v3 §2，按 msg#13667 收紧）：
 * - 只在**某个模块**连续异常达到可配置阈值（默认 3）时，切断该模块自己的定时器/观察器回调；
 * - **严禁**停用、卸载或禁用整个插件，也不得影响其他模块与宿主；
 * - 阈值可配、恢复（一键恢复）可配、可单测注入；
 * - 罗盘展示「已安全停用 · 一键恢复」，安全模式下只读导出仍可用。
 *
 * 状态挂 `window.__LV_SAFE_MODE__`（跨 bundle 真单例），同名 namespace 共享计数。
 * W5-B3 P2：canonical slot `runtime.safe-mode` 为真源，兼容窗内镜像旧全局键。
 */
import { LV_SHARED_SLOTS, peekSharedSlot, readLegacyOrSlot, writeSharedSlot } from "./core/lv-shared-slots";

export interface LvSafeModeEntry {
    /** 模块标识，例如 `compass.notice-timer`。 */
    module: string;
    failures: number;
    disabled: boolean;
    lastError: string;
    disabledAt: number;
}

export interface LvSafeModeDisplay {
    module: string;
    label: string;
    disabled: boolean;
    reason: string;
}

export interface LvModuleCircuitBreaker {
    readonly threshold: number;
    /** 记录一次异常；达到阈值只把该 module 标为 disabled，并回调 onTrip 去解绑它自己的句柄。 */
    recordFailure(module: string, error?: unknown, onTrip?: (entry: LvSafeModeEntry) => void): LvSafeModeEntry;
    recordSuccess(module: string): void;
    isDisabled(module: string): boolean;
    /** 一键恢复：清计数与 disabled，回调 onReset 让模块自行重建句柄。 */
    reset(module: string, onReset?: (entry: LvSafeModeEntry) => void): LvSafeModeEntry;
    getStatus(): LvSafeModeEntry[];
    /** 罗盘设置页展示用：正常 / 已安全停用 · 一键恢复。 */
    describe(): LvSafeModeDisplay[];
}

const STORE_KEY = "__LV_SAFE_MODE__";
export const LV_SAFE_MODE_DISABLED_LABEL = "已安全停用 · 一键恢复";

function storeOf(): Map<string, LvSafeModeEntry> {
    const g: any = typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : {});
    const existing = readLegacyOrSlot<Map<string, LvSafeModeEntry>>(g, LV_SHARED_SLOTS.safeMode, STORE_KEY);
    const store = existing && typeof existing.get === "function" ? existing : new Map<string, LvSafeModeEntry>();
    if (peekSharedSlot(g, LV_SHARED_SLOTS.safeMode) === undefined) {
        writeSharedSlot(g, LV_SHARED_SLOTS.safeMode, store, {
            ownerId: "lv-safe-mode",
            version: 1,
            legacyKey: STORE_KEY,
            mirror: true,
        });
    }
    return store;
}

export function createLvModuleCircuitBreaker(options?: { threshold?: number; namespace?: string }): LvModuleCircuitBreaker {
    const threshold = Math.max(1, Math.floor(Number(options?.threshold) || 3));
    const ns = String(options?.namespace || "default");
    const store = storeOf();
    const key = (module: string) => `${ns}::${String(module || "unknown")}`;
    const read = (module: string): LvSafeModeEntry =>
        store.get(key(module)) ?? { module, failures: 0, disabled: false, lastError: "", disabledAt: 0 };
    const write = (entry: LvSafeModeEntry): LvSafeModeEntry => {
        store.set(key(entry.module), entry);
        return entry;
    };
    const listStatus = (): LvSafeModeEntry[] =>
        Array.from(store.values()).filter((e) => e && typeof e.module === "string");

    return {
        threshold,
        recordFailure(module, error, onTrip) {
            const cur = read(module);
            const next = write({
                ...cur,
                failures: cur.failures + 1,
                lastError: error instanceof Error ? error.message : String(error ?? ""),
            });
            if (!next.disabled && next.failures >= threshold) {
                next.disabled = true;
                next.disabledAt = Date.now();
                write(next);
                try { onTrip?.(next); } catch { /* 熔断回调自身异常不得扩散 */ }
            }
            return next;
        },
        recordSuccess(module) {
            const cur = read(module);
            // 已熔断的模块只能显式 reset 恢复：一次偶然成功不能静默复活（防抖动）
            if (cur.disabled) return;
            write({ ...cur, failures: 0, lastError: "" });
        },
        isDisabled(module) {
            return read(module).disabled;
        },
        reset(module, onReset) {
            const next = write({ ...read(module), failures: 0, disabled: false, lastError: "", disabledAt: 0 });
            try { onReset?.(next); } catch { /* ignore */ }
            return next;
        },
        getStatus() {
            return listStatus();
        },
        describe() {
            return listStatus().map((e) => ({
                module: e.module,
                label: e.disabled ? LV_SAFE_MODE_DISABLED_LABEL : "正常",
                disabled: e.disabled,
                reason: e.disabled ? (e.lastError || "连续异常") : "",
            }));
        },
    };
}

/** 包住「定时器/观察器」类回调：连续异常只熔断本模块，其他模块与宿主零牵连。 */
export function guardLvModule<T>(
    breaker: LvModuleCircuitBreaker,
    module: string,
    fn: () => T,
    onTrip?: (entry: LvSafeModeEntry) => void,
): T | undefined {
    if (breaker.isDisabled(module)) return undefined;
    try {
        const out = fn();
        breaker.recordSuccess(module);
        return out;
    } catch (err) {
        breaker.recordFailure(module, err, onTrip);
        return undefined;
    }
}

/** 全生态共享的熔断器实例（阈值 3，namespace=ecosystem）。 */
export const lvSafeMode = createLvModuleCircuitBreaker({ threshold: 3, namespace: "ecosystem" });

/* ===== 一键恢复：模块自注册重建句柄的回调（挂在 window，跨 bundle 共享） ===== */

const RECOVERY_KEY = "__LV_SAFE_MODE_RECOVER__";

function recoveryMap(): Map<string, (entry: LvSafeModeEntry) => void> {
    const g: any = typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : {});
    const existing = readLegacyOrSlot<Map<string, (entry: LvSafeModeEntry) => void>>(g, LV_SHARED_SLOTS.safeModeRecovery, RECOVERY_KEY);
    const map = existing && typeof existing.get === "function" && typeof existing.set === "function"
        ? existing
        : new Map<string, (entry: LvSafeModeEntry) => void>();
    if (peekSharedSlot(g, LV_SHARED_SLOTS.safeModeRecovery) === undefined) {
        writeSharedSlot(g, LV_SHARED_SLOTS.safeModeRecovery, map, {
            ownerId: "lv-safe-mode",
            version: 1,
            legacyKey: RECOVERY_KEY,
            mirror: true,
        });
    }
    return map;
}

/**
 * 模块在创建定时器/观察器时登记自己的重建回调；`recoverLvSafeModeModule` 会先 reset
 * 该 module 的熔断状态，再回调它重建句柄。返回注销函数（句柄销毁时调用）。
 */
export function registerLvSafeModeRecovery(module: string, recover: (entry: LvSafeModeEntry) => void): () => void {
    const key = String(module || "").trim();
    if (!key || typeof recover !== "function") return () => {};
    const map = recoveryMap();
    map.set(key, recover);
    return () => { if (map.get(key) === recover) map.delete(key); };
}

/**
 * 一键恢复单个模块：只恢复已熔断的模块，清计数 + disabled，并让模块自行重建定时器/观察器。
 * 幂等：未熔断（或已被恢复）时直接返回 false，避免重复点击「一键恢复」把监听/弹窗叠加挂两遍。
 */
export function recoverLvSafeModeModule(module: string): boolean {
    const key = String(module || "").trim();
    if (!key) return false;
    const recover = recoveryMap().get(key);
    let recovered = false;
    for (const entry of lvSafeMode.getStatus()) {
        if (entry.module !== key || !entry.disabled) continue;
        recovered = true;
        lvSafeMode.reset(key, (next) => { try { recover?.(next); } catch { /* 恢复回调异常不得扩散 */ } });
    }
    return recovered;
}

/** 罗盘「一键恢复」：恢复全部已安全停用的模块，返回恢复数量。 */
export function recoverAllLvSafeModules(): number {
    const disabled = lvSafeMode.getStatus().filter((entry) => entry.disabled);
    let recovered = 0;
    for (const entry of disabled) if (recoverLvSafeModeModule(entry.module)) recovered += 1;
    return recovered;
}

/* ===== LP4：分包运行时故障隔离（notice-kit 的薄入口只调用这里） ===== */

export interface LvChunkRuntimeStatus {
    chunk: string;
    failures: number;
    disabled: boolean;
    lastError: string;
    disabledAt: number;
}

function markLvChunkError(error: unknown): Error {
    const err = error instanceof Error ? error : new Error(String(error ?? ""));
    try { (err as any).__lvt = true; } catch { /* ignore */ }
    return err;
}

/** 记录一次分包加载/初始化失败；达到阈值只熔断该分包，不牵连其他分包。 */
export function failLvChunk(chunk: string, error: unknown): Error {
    lvSafeMode.recordFailure(`chunk.${chunk}`, error);
    return markLvChunkError(error);
}

/** 分包成功装载/初始化：清零该分包的连续失败计数（已熔断的只能显式 reset）。 */
export function okLvChunk(chunk: string): void {
    lvSafeMode.recordSuccess(`chunk.${chunk}`);
}

export function isLvChunkDisabled(chunk: string): boolean {
    return lvSafeMode.isDisabled(`chunk.${chunk}`);
}

/** 只清该分包的熔断状态，供入口点击/一键恢复单独重试。 */
export function resetLvChunk(chunk: string): void {
    lvSafeMode.reset(`chunk.${chunk}`);
}

/** 已熔断且无处重建时的可识别错误（不重复累计失败次数）。 */
export function disabledLvChunk(chunk: string): Error {
    return markLvChunkError(new Error(`[LvKitChunk] ${chunk} disabled after repeated failures`));
}

export function getLvChunkStatus(): LvChunkRuntimeStatus[] {
    return lvSafeMode.getStatus()
        .filter((entry) => entry.module.startsWith("chunk."))
        .map((entry) => ({
            chunk: entry.module.slice(6),
            failures: entry.failures,
            disabled: entry.disabled,
            lastError: entry.lastError,
            disabledAt: entry.disabledAt,
        }));
}

function runLvChunkSync<T>(chunk: string, run: () => T): T | undefined {
    try { return run(); } catch (error) { failLvChunk(chunk, error); return undefined; }
}
function gateLvChunk(chunk: string): void {
    if (isLvChunkDisabled(chunk)) resetLvChunk(chunk);
}

/** notice-kit 只引 reset/init/run/guard 四个薄入口；status 供诊断页直接读取。 */
export const lvChunkRuntime = {
    reset: resetLvChunk,
    init: <T>(chunk: string, existing: () => T | null, init: () => T): T => {
        if (isLvChunkDisabled(chunk)) {
            const old = existing();
            if (old) return old;
            throw disabledLvChunk(chunk);
        }
        try { return init(); } catch (error) {
            try { (error as any).__lvi = 1; } catch { /* ignore */ }
            throw error;
        }
    },
    run: <T>(chunk: string, get: () => any, load: () => Promise<any>, fn: (c: any) => T): T | undefined => {
        let s: any = null, initFailed = false;
        try { s = get(); }
        catch (error) {
            initFailed = Boolean((error as any)?.__lvi);
            if (!(error as any)?.__lvt) failLvChunk(chunk, error);
        }
        if (s) return runLvChunkSync(chunk, () => fn(s));
        if (initFailed) return undefined;
        gateLvChunk(chunk);
        void load().then((chunkInst) => runLvChunkSync(chunk, () => fn(chunkInst))).catch(() => {});
        return undefined;
    },
    guard: async <T>(chunk: string, load: () => Promise<T>, fallback: () => T | null): Promise<T> => {
        if (isLvChunkDisabled(chunk)) {
            const old = fallback();
            if (old) return old;
            throw disabledLvChunk(chunk);
        }
        try {
            const out = await load();
            if (out) okLvChunk(chunk);
            return out;
        } catch (error) {
            if (!(error as any)?.__lvt) failLvChunk(chunk, error);
            if ((error as any)?.__lvi) {
                const old = fallback();
                if (old) return old;
            }
            throw error;
        }
    },
};
