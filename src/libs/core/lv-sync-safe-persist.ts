// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-sync-safe-persist.ts by sync-kit --emit-lock.
/**
 * 同步友好落盘原语（T-W2-12）
 *
 * 目标：插件在思源同步期间避免与云端同步抢写，并在同步结束后把多次改动合并成一次写盘。
 * - `stableHash(value)`：键序无关的稳定摘要，写入前比对，内容未变 0 写盘；
 * - `sync-start`（默认）期间暂存最新值、不落盘；
 * - `sync-end`（默认）后默认延迟 2500ms（2–3s 窗口）合并，仅在确有未落盘变更时写一次；
 * - 无任何无条件回写：同步结束但无 pending 或摘要未变时直接跳过。
 *
 * 纯 TS，无 Node / DOM 运行时导入；事件目标、定时器与写实现均可注入，便于单测与 goja 内核复用。
 */

export interface LvSyncSafeEventTarget {
    addEventListener?(type: string, listener: (event: unknown) => void): void;
    removeEventListener?(type: string, listener: (event: unknown) => void): void;
}

export interface LvSyncSafePersistResult {
    /** 本次是否真正调用了 write() */
    wrote: boolean;
    /** 内容摘要与上次成功落盘一致，未写盘 */
    skippedSameHash: boolean;
    /** 因同步中而暂存，未写盘 */
    deferredBySync: boolean;
    /** 本次写盘是否合并了多次更新 */
    coalesced: boolean;
    /** 本次涉及的稳定摘要 */
    hash: string;
    /** 未写盘原因（写盘成功时为空） */
    reason?: "same-hash" | "syncing" | "no-pending" | "disposed" | "disposed-during-write";
}

export interface LvSyncSafePersistOptions<T> {
    write: (value: T) => void | Promise<void>;
    /** 初始已落盘基线（仅登记摘要，不触发写盘） */
    initialValue?: T;
    /** 同步开始事件名（默认 "sync-start"） */
    syncStartEvent?: string;
    /** 同步结束事件名（默认 "sync-end"） */
    syncEndEvent?: string;
    syncStartEvents?: readonly string[];
    syncEndEvents?: readonly string[];
    /** 默认 window / globalThis；传 null 可关闭事件监听，改用 handleSyncStart/End */
    eventTarget?: LvSyncSafeEventTarget | null;
    /** sync-end 后合并写盘延迟，默认 2500ms（2–3s 窗口） */
    coalesceMs?: number;
    /**
     * 可选看门狗：sync-start 后超过该毫秒数仍未收到 sync-end，自动触发 handleSyncEnd() 恢复落盘。
     * 默认 DEFAULT_MAX_SYNCING_MS（60000ms）；传 0 或 Infinity 关闭。
     */
    maxSyncingMs?: number;
    setTimer?: (fn: () => void, ms: number) => unknown;
    clearTimer?: (handle: unknown) => void;
    now?: () => number;
    onWrite?: (value: T, meta: { hash: string; coalesced: boolean }) => void;
    onError?: (error: unknown, value: T) => void;
}

/** sync 看门狗默认阈值：60s 未收到 sync-end 即自动恢复（避免 sync-end 丢失后写入永久滞留内存）。 */
export const DEFAULT_MAX_SYNCING_MS = 60_000;

export interface LvSyncSafePersistDisposeOptions {
    /** true：卸载前先清 syncing 并冲刷未落盘变更，返回 Promise；默认 false 保持旧的直接释放语义。 */
    flush?: boolean;
}

export interface LvSyncSafePersist<T> {
    save(value: T): Promise<LvSyncSafePersistResult>;
    flush(): Promise<LvSyncSafePersistResult>;
    markPersisted(value: T): void;
    handleSyncStart(): void;
    handleSyncEnd(): void;
    isSyncing(): boolean;
    hasPending(): boolean;
    lastHash(): string | null;
    /**
     * 释放事件监听与定时器。
     * - 不传 / {flush:false}：保持旧行为，直接丢弃未落盘暂存；
     * - {flush:true}：等价于 disposeAsync()，先清 syncing 再冲刷，成败都释放资源。
     */
    dispose(options?: LvSyncSafePersistDisposeOptions): void | Promise<LvSyncSafePersistResult>;
    /** 卸载前异步冲刷：先清 syncing 标记并 flush()，成功或失败都会释放监听/定时器并清空 pending。 */
    disposeAsync(): Promise<LvSyncSafePersistResult>;
}

function canonicalize(value: unknown, stack: Set<object>): string {
    if (value === null) return "null";
    const kind = typeof value;
    if (kind === "string" || kind === "boolean") return JSON.stringify(value);
    if (kind === "number") return Number.isFinite(value as number) ? JSON.stringify(value) : `number:${String(value)}`;
    if (kind === "undefined") return "undefined";
    if (kind === "bigint") return `bigint:${String(value)}`;
    if (kind === "function" || kind === "symbol") return `${kind}:${String(value)}`;
    const obj = value as object;
    if (stack.has(obj)) return "[Circular]";
    stack.add(obj);
    try {
        if (Array.isArray(value)) {
            return `[${value.map((item) => (item === undefined ? "null" : canonicalize(item, stack))).join(",")}]`;
        }
        const record = value as Record<string, unknown>;
        const keys = Object.keys(record)
            .filter((key) => record[key] !== undefined)
            .sort();
        return `{${keys.map((key) => `${JSON.stringify(key)}:${canonicalize(record[key], stack)}`).join(",")}}`;
    } finally {
        stack.delete(obj);
    }
}

/** 键序无关稳定序列化（用于摘要与调试）。 */
export function stableStringify(value: unknown): string {
    return canonicalize(value, new Set<object>());
}

/** 稳定摘要（双 32 位 FNV-1a 变体，返回 16 位十六进制；不依赖 crypto）。 */
export function stableHash(value: unknown): string {
    const text = stableStringify(value);
    let h1 = 0x811c9dc5;
    let h2 = 0x9747b28c;
    for (let i = 0; i < text.length; i++) {
        const ch = text.charCodeAt(i);
        h1 ^= ch;
        h1 = Math.imul(h1, 0x01000193) >>> 0;
        h2 ^= ch + ((i * 31) & 0xff);
        h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
    }
    const a = (h1 >>> 0).toString(16).padStart(8, "0");
    const b = (h2 >>> 0).toString(16).padStart(8, "0");
    return `${a}${b}`;
}

function defaultEventTarget(): LvSyncSafeEventTarget | null {
    const g = globalThis as unknown as { window?: LvSyncSafeEventTarget; addEventListener?: LvSyncSafeEventTarget["addEventListener"]; removeEventListener?: LvSyncSafeEventTarget["removeEventListener"] };
    if (g.window && typeof g.window.addEventListener === "function") return g.window;
    if (typeof g.addEventListener === "function") return g as LvSyncSafeEventTarget;
    return null;
}

function normalizeDelay(raw: unknown, fallback = 2500): number {
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 0) return fallback;
    return Math.round(n);
}

function normalizeMaxSyncingMs(raw: unknown, fallback = DEFAULT_MAX_SYNCING_MS): number {
    if (raw === undefined) return fallback;
    if (raw === Infinity) return 0;
    const n = Number(raw);
    if (Number.isNaN(n)) return fallback;
    if (!Number.isFinite(n) || n <= 0) return 0;
    return Math.round(n);
}

export function lvSyncSafePersist<T>(options: LvSyncSafePersistOptions<T>): LvSyncSafePersist<T> {
    if (!options || typeof options.write !== "function") {
        throw new TypeError("lvSyncSafePersist: options.write must be a function");
    }
    const write = options.write;
    const coalesceMs = normalizeDelay(options.coalesceMs, 2500);
    const maxSyncingMs = normalizeMaxSyncingMs(options.maxSyncingMs, DEFAULT_MAX_SYNCING_MS);
    const setTimer = options.setTimer || ((fn: () => void, ms: number) => setTimeout(fn, ms));
    const clearTimer = options.clearTimer || ((handle: unknown) => {
        const clear = clearTimeout as unknown as (h: unknown) => void;
        clear(handle);
    });

    let disposed = false;
    let closing = false;
    let syncing = false;
    let lastPersistedHash: string | null = null;
    let pending: { value: T; hash: string } | null = null;
    let pendingUpdates = 0;
    let coalesceTimer: unknown = null;
    let watchdogTimer: unknown = null;
    let inFlight: Promise<LvSyncSafePersistResult> | null = null;
    let closingPromise: Promise<LvSyncSafePersistResult> | null = null;

    const makeResult = (
        wrote: boolean,
        skippedSameHash: boolean,
        deferredBySync: boolean,
        coalesced: boolean,
        hash: string,
        reason?: LvSyncSafePersistResult["reason"],
    ): LvSyncSafePersistResult => ({ wrote, skippedSameHash, deferredBySync, coalesced, hash, ...(reason ? { reason } : {}) });

    const clearCoalesceTimer = () => {
        if (coalesceTimer !== null) {
            try { clearTimer(coalesceTimer); } catch { /* ignore */ }
            coalesceTimer = null;
        }
    };

    const clearWatchdogTimer = () => {
        if (watchdogTimer !== null) {
            try { clearTimer(watchdogTimer); } catch { /* ignore */ }
            watchdogTimer = null;
        }
    };

    const runFlush = async (): Promise<LvSyncSafePersistResult> => {
        if (disposed) return makeResult(false, false, false, false, pending?.hash || lastPersistedHash || "", "disposed");
        if (syncing) return makeResult(false, false, true, false, pending?.hash || lastPersistedHash || "", "syncing");
        let wroteAny = false;
        let lastHash = "";
        let skippedAny = false;
        let coalescedAny = false;
        while (pending && !disposed && !syncing) {
            const current = pending;
            const merged = pendingUpdates > 1;
            pending = null;
            pendingUpdates = 0;
            lastHash = current.hash;
            if (current.hash === lastPersistedHash) {
                skippedAny = true;
                continue;
            }
            try {
                await write(current.value);
            } catch (error) {
                if (!pending) {
                    pending = current;
                    pendingUpdates = Math.max(1, pendingUpdates);
                }
                try { options.onError?.(error, current.value); } catch { /* ignore */ }
                throw error;
            }
            if (disposed) {
                lastPersistedHash = current.hash;
                return makeResult(true, false, false, merged, current.hash, "disposed-during-write");
            }
            lastPersistedHash = current.hash;
            wroteAny = true;
            coalescedAny = coalescedAny || merged;
            try { options.onWrite?.(current.value, { hash: current.hash, coalesced: merged }); } catch { /* ignore */ }
        }
        if (wroteAny) return makeResult(true, false, false, coalescedAny, lastHash);
        if (skippedAny || (lastPersistedHash !== null && (!pending || pending.hash === lastPersistedHash))) {
            const hash = lastHash || pending?.hash || lastPersistedHash || "";
            return makeResult(false, true, false, false, hash, "same-hash");
        }
        return makeResult(false, false, false, false, lastHash || lastPersistedHash || "", "no-pending");
    };

    const flush = (): Promise<LvSyncSafePersistResult> => {
        if (inFlight) {
            const next = inFlight.catch((): void => undefined).then(() => runFlush());
            inFlight = next;
            return next.finally(() => { if (inFlight === next) inFlight = null; });
        }
        const next = runFlush();
        inFlight = next;
        return next.finally(() => { if (inFlight === next) inFlight = null; });
    };

    const save = async (value: T): Promise<LvSyncSafePersistResult> => {
        if (disposed || closing) return makeResult(false, false, false, false, "", "disposed");
        const hash = stableHash(value);
        if (syncing) {
            if (!pending && lastPersistedHash === hash) {
                return makeResult(false, true, true, false, hash, "same-hash");
            }
            if (pending && pending.hash === hash) {
                return makeResult(false, false, true, true, hash, "syncing");
            }
            pending = { value, hash };
            pendingUpdates += 1;
            clearCoalesceTimer();
            return makeResult(false, false, true, pendingUpdates > 1, hash, "syncing");
        }
        if (!pending && lastPersistedHash === hash) {
            return makeResult(false, true, false, false, hash, "same-hash");
        }
        if (!pending || pending.hash !== hash) {
            pending = { value, hash };
            pendingUpdates += 1;
        }
        clearCoalesceTimer();
        return flush();
    };

    const scheduleCoalescedFlush = () => {
        if (disposed || closing || syncing || coalesceTimer !== null) return;
        if (!pending || pending.hash === lastPersistedHash) return;
        coalesceTimer = setTimer(() => {
            coalesceTimer = null;
            if (disposed || closing || syncing || !pending) return;
            void flush().catch(() => { /* error propagates through save/flush call or onError */ });
        }, coalesceMs);
    };

    const handleSyncEnd = () => {
        if (disposed || closing) return;
        clearWatchdogTimer();
        syncing = false;
        if (pending && pending.hash === lastPersistedHash) {
            pending = null;
            pendingUpdates = 0;
            clearCoalesceTimer();
            return;
        }
        scheduleCoalescedFlush();
    };

    const armWatchdogTimer = () => {
        clearWatchdogTimer();
        if (disposed || closing || !syncing || maxSyncingMs <= 0) return;
        watchdogTimer = setTimer(() => {
            watchdogTimer = null;
            if (disposed || closing || !syncing) return;
            handleSyncEnd();
        }, maxSyncingMs);
    };

    const handleSyncStart = () => {
        if (disposed || closing) return;
        syncing = true;
        clearCoalesceTimer();
        armWatchdogTimer();
    };

    const markPersisted = (value: T) => {
        const hash = stableHash(value);
        lastPersistedHash = hash;
        if (pending && pending.hash === hash) {
            pending = null;
            pendingUpdates = 0;
            clearCoalesceTimer();
        }
    };

    if (options.initialValue !== undefined) markPersisted(options.initialValue);

    const target = options.eventTarget === undefined ? defaultEventTarget() : options.eventTarget;
    const startEvents = options.syncStartEvents && options.syncStartEvents.length
        ? options.syncStartEvents
        : [options.syncStartEvent || "sync-start"];
    const endEvents = options.syncEndEvents && options.syncEndEvents.length
        ? options.syncEndEvents
        : [options.syncEndEvent || "sync-end"];
    const onStart = () => handleSyncStart();
    const onEnd = () => handleSyncEnd();
    if (target && typeof target.addEventListener === "function") {
        for (const name of startEvents) {
            try { target.addEventListener(name, onStart); } catch { /* ignore */ }
        }
        for (const name of endEvents) {
            try { target.addEventListener(name, onEnd); } catch { /* ignore */ }
        }
    }

    const releaseResources = () => {
        if (disposed) return;
        disposed = true;
        closing = false;
        syncing = false;
        clearCoalesceTimer();
        clearWatchdogTimer();
        pending = null;
        pendingUpdates = 0;
        if (target && typeof target.removeEventListener === "function") {
            for (const name of startEvents) {
                try { target.removeEventListener(name, onStart); } catch { /* ignore */ }
            }
            for (const name of endEvents) {
                try { target.removeEventListener(name, onEnd); } catch { /* ignore */ }
            }
        }
    };

    const disposeAsync = (): Promise<LvSyncSafePersistResult> => {
        if (disposed) {
            return Promise.resolve(makeResult(false, false, false, false, pending?.hash || lastPersistedHash || "", "disposed"));
        }
        if (closingPromise) return closingPromise;
        closing = true;
        syncing = false;
        clearCoalesceTimer();
        clearWatchdogTimer();
        const drain = (async (): Promise<LvSyncSafePersistResult> => {
            try {
                const result = await flush();
                releaseResources();
                return result;
            } catch (error) {
                releaseResources();
                throw error;
            }
        })();
        closingPromise = drain;
        return drain;
    };

    const dispose = (disposeOptions?: LvSyncSafePersistDisposeOptions): void | Promise<LvSyncSafePersistResult> => {
        if (disposeOptions && disposeOptions.flush === true) return disposeAsync();
        releaseResources();
        return undefined;
    };

    return {
        save,
        flush,
        markPersisted,
        handleSyncStart,
        handleSyncEnd,
        isSyncing: () => syncing,
        hasPending: () => pending !== null,
        lastHash: () => lastPersistedHash,
        dispose,
        disposeAsync,
    };
}

export default lvSyncSafePersist;
