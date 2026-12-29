// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-async-scope.ts by sync-kit --emit-lock.
/**
 * 异步请求作用域与定时器作用域（T-W3-02）
 *
 * - `requestScope()`：为一次插件实例建立“最新请求生效”的异步作用域。`begin()` 递增令牌并
 *   中止上一令牌的 AbortSignal / 清理其 onDispose 监听；`run(task)` 在任务等待结束后核对令牌，
 *   过期或被释放时返回 `{ok:false, reason:"superseded"|"disposed"}`，避免旧响应覆盖新状态。
 * - `timerScope()`：集中登记 setTimeout / setInterval / requestAnimationFrame，`dispose()` 一次清空，
 *   释放后的回调一律不再执行，防止插件卸载后的悬挂定时器与跨实例泄漏。
 *
 * 纯 TS、可注入定时器/AbortController，便于单测与无 DOM 环境复用。
 */

export interface LvAbortControllerLike {
    signal?: AbortSignal;
    abort?: () => void;
}

export interface LvRequestScopeOptions {
    createAbortController?: () => LvAbortControllerLike | null;
}

export interface LvRequestContext {
    readonly token: number;
    isCurrent(): boolean;
    onDispose(cleanup: () => void): () => void;
    readonly signal?: AbortSignal;
}

export type LvScopeOutcome<T> =
    | { ok: true; token: number; value: T; reason?: undefined; error?: undefined }
    | { ok: false; token: number; reason: "superseded" | "disposed" | "error"; value?: undefined; error?: unknown };

export interface LvRequestScope {
    readonly disposed: boolean;
    readonly currentToken: number;
    begin(): number;
    isCurrent(token: number): boolean;
    run<T>(task: (context: LvRequestContext) => T | Promise<T>): Promise<LvScopeOutcome<T>>;
    dispose(): void;
}

function defaultAbortController(): LvAbortControllerLike | null {
    const ctor = (globalThis as unknown as { AbortController?: new () => LvAbortControllerLike }).AbortController;
    if (typeof ctor !== "function") return null;
    try {
        return new ctor();
    } catch {
        return null;
    }
}

export function requestScope(options: LvRequestScopeOptions = {}): LvRequestScope {
    const createAbortController = options.createAbortController || defaultAbortController;
    let disposed = false;
    let seq = 0;
    let currentToken = 0;
    let activeController: LvAbortControllerLike | null = null;
    const tokenDisposers = new Map<number, Set<() => void>>();

    const cleanupToken = (token: number): void => {
        const set = tokenDisposers.get(token);
        if (!set) return;
        tokenDisposers.delete(token);
        for (const cleanup of set) {
            try {
                cleanup();
            } catch {
                // 释放清理必须继续；单个回调失败不影响其他监听释放。
            }
        }
    };

    const abortActive = (): void => {
        if (!activeController) return;
        const controller = activeController;
        activeController = null;
        try {
            controller.abort?.();
        } catch {
            // abort 失败不阻断新请求或释放收尾。
        }
    };

    const isCurrent = (token: number): boolean => !disposed && token > 0 && token === currentToken;

    const registerDispose = (token: number, cleanup: () => void): (() => void) => {
        if (typeof cleanup !== "function") return () => undefined;
        if (disposed) {
            try {
                cleanup();
            } catch {
                // 忽略已释放作用域的清理异常。
            }
            return () => undefined;
        }
        let set = tokenDisposers.get(token);
        if (!set) {
            set = new Set<() => void>();
            tokenDisposers.set(token, set);
        }
        set.add(cleanup);
        return () => {
            set?.delete(cleanup);
        };
    };

    const begin = (): number => {
        if (disposed) return currentToken;
        if (currentToken > 0) cleanupToken(currentToken);
        abortActive();
        seq += 1;
        currentToken = seq;
        tokenDisposers.set(currentToken, new Set<() => void>());
        activeController = createAbortController() || null;
        return currentToken;
    };

    const run = async <T>(task: (context: LvRequestContext) => T | Promise<T>): Promise<LvScopeOutcome<T>> => {
        if (typeof task !== "function") throw new TypeError("requestScope.run: task must be a function");
        if (disposed) return { ok: false, token: currentToken, reason: "disposed" };
        const token = begin();
        const context: LvRequestContext = {
            token,
            isCurrent: () => isCurrent(token),
            onDispose: (cleanup) => registerDispose(token, cleanup),
            ...(activeController?.signal ? { signal: activeController.signal } : {}),
        };
        try {
            const value = await task(context);
            if (disposed) return { ok: false, token, reason: "disposed" };
            if (!isCurrent(token)) return { ok: false, token, reason: "superseded" };
            return { ok: true, token, value };
        } catch (error) {
            if (disposed) return { ok: false, token, reason: "disposed", error };
            if (!isCurrent(token)) return { ok: false, token, reason: "superseded", error };
            return { ok: false, token, reason: "error", error };
        }
    };

    const dispose = (): void => {
        if (disposed) return;
        disposed = true;
        abortActive();
        for (const token of Array.from(tokenDisposers.keys())) cleanupToken(token);
        tokenDisposers.clear();
    };

    return {
        get disposed() {
            return disposed;
        },
        get currentToken() {
            return currentToken;
        },
        begin,
        isCurrent,
        run,
        dispose,
    };
}

export type LvTimerHandle = unknown;

export interface LvTimerScopeOptions {
    setTimeoutFn?: (handler: () => void, ms: number) => LvTimerHandle;
    clearTimeoutFn?: (handle: LvTimerHandle) => void;
    setIntervalFn?: (handler: () => void, ms: number) => LvTimerHandle;
    clearIntervalFn?: (handle: LvTimerHandle) => void;
}

export interface LvTimerScope {
    readonly disposed: boolean;
    readonly pendingCount: number;
    setTimeout(handler: () => void, ms?: number): LvTimerHandle;
    clearTimeout(handle: LvTimerHandle): void;
    setInterval(handler: () => void, ms?: number): LvTimerHandle;
    clearInterval(handle: LvTimerHandle): void;
    requestAnimationFrame(handler: (timestamp: number) => void): LvTimerHandle;
    cancelAnimationFrame(handle: LvTimerHandle): void;
    clearAll(): void;
    dispose(): void;
}

interface TimerGlobals {
    setTimeout?: (handler: () => void, ms?: number) => unknown;
    clearTimeout?: (handle: unknown) => void;
    setInterval?: (handler: () => void, ms?: number) => unknown;
    clearInterval?: (handle: unknown) => void;
    requestAnimationFrame?: (handler: (timestamp: number) => void) => unknown;
    cancelAnimationFrame?: (handle: unknown) => void;
}

export function timerScope(options: LvTimerScopeOptions = {}): LvTimerScope {
    const globals = globalThis as unknown as TimerGlobals;
    const setTimeoutFn: (handler: () => void, ms: number) => LvTimerHandle =
        options.setTimeoutFn || ((handler, ms) => (globals.setTimeout ? globals.setTimeout(handler, ms) : undefined));
    const clearTimeoutFn: (handle: LvTimerHandle) => void =
        options.clearTimeoutFn || ((handle) => globals.clearTimeout?.(handle));
    const setIntervalFn: (handler: () => void, ms: number) => LvTimerHandle =
        options.setIntervalFn || ((handler, ms) => (globals.setInterval ? globals.setInterval(handler, ms) : undefined));
    const clearIntervalFn: (handle: LvTimerHandle) => void =
        options.clearIntervalFn || ((handle) => globals.clearInterval?.(handle));
    const nativeRaf = !options.setTimeoutFn && typeof globals.requestAnimationFrame === "function"
        ? globals.requestAnimationFrame
        : null;
    const nativeCancelRaf = nativeRaf && typeof globals.cancelAnimationFrame === "function"
        ? globals.cancelAnimationFrame
        : null;

    let disposed = false;
    const entries = new Map<LvTimerHandle, (handle: LvTimerHandle) => void>();

    const register = (handle: LvTimerHandle, clear: (handle: LvTimerHandle) => void): LvTimerHandle => {
        if (handle !== undefined && handle !== null) entries.set(handle, clear);
        return handle;
    };

    const remove = (handle: LvTimerHandle): ((handle: LvTimerHandle) => void) | null => {
        if (!entries.has(handle)) return null;
        const clear = entries.get(handle) || null;
        entries.delete(handle);
        return clear;
    };

    const clearEntry = (handle: LvTimerHandle): void => {
        const clear = remove(handle);
        if (clear) clear(handle);
    };

    const setTimeoutScoped = (handler: () => void, ms = 0): LvTimerHandle => {
        if (disposed) return undefined;
        let handle: LvTimerHandle;
        const wrapped = (): void => {
            entries.delete(handle);
            if (!disposed) handler();
        };
        handle = setTimeoutFn(wrapped, ms);
        return register(handle, clearTimeoutFn);
    };

    const setIntervalScoped = (handler: () => void, ms = 0): LvTimerHandle => {
        if (disposed) return undefined;
        const wrapped = (): void => {
            if (!disposed) handler();
        };
        const handle = setIntervalFn(wrapped, ms);
        return register(handle, clearIntervalFn);
    };

    const requestAnimationFrameScoped = (handler: (timestamp: number) => void): LvTimerHandle => {
        if (disposed) return undefined;
        let handle: LvTimerHandle;
        if (nativeRaf) {
            const wrapped = (timestamp: number): void => {
                entries.delete(handle);
                if (!disposed) handler(timestamp);
            };
            handle = nativeRaf(wrapped);
            return register(handle, (h) => {
                if (nativeCancelRaf) nativeCancelRaf(h);
                else globals.cancelAnimationFrame?.(h);
            });
        }
        const wrapped = (): void => {
            entries.delete(handle);
            if (!disposed) handler(Date.now());
        };
        handle = setTimeoutFn(wrapped, 16);
        return register(handle, clearTimeoutFn);
    };

    const cancelAnimationFrameScoped = (handle: LvTimerHandle): void => {
        clearEntry(handle);
    };

    const clearAll = (): void => {
        const snapshot = Array.from(entries.entries());
        entries.clear();
        for (const [handle, clear] of snapshot) {
            try {
                clear(handle);
            } catch {
                // 释放必须继续清理剩余定时器。
            }
        }
    };

    const dispose = (): void => {
        if (disposed) return;
        disposed = true;
        clearAll();
    };

    return {
        get disposed() {
            return disposed;
        },
        get pendingCount() {
            return entries.size;
        },
        setTimeout: setTimeoutScoped,
        clearTimeout(handle) {
            clearEntry(handle);
        },
        setInterval: setIntervalScoped,
        clearInterval(handle) {
            clearEntry(handle);
        },
        requestAnimationFrame: requestAnimationFrameScoped,
        cancelAnimationFrame: cancelAnimationFrameScoped,
        clearAll,
        dispose,
    };
}

export default requestScope;
