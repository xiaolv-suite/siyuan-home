// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-http.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · 统一 fetch 超时与错误类型 (core/lv-http.ts)
 *
 * T-W2-16 Phase 2 共享原语：
 * 1. fetchWithTimeout：基于 AbortController 的统一超时，超时 abort 底层 fetch，finally 清理定时器；
 * 2. createLinkedTimeoutSignal：复用 core/lv-ai-hub.ts 的 linked timeout 思路（外部 signal 链接 +
 *    timedOut 标记 + cleanup），供需要覆盖响应体读取的调用方复用；
 * 3. 统一错误类型 LvFetchTimeoutError / LvFetchHttpError；
 * 4. 零 DOM/siyuan import（仅使用标准 feat/fetch/AbortController 全局），无顶层副作用。
 */

export const DEFAULT_FETCH_TIMEOUT_MS = 15_000;
export const LV_FETCH_TIMEOUT_CODE = "LV_FETCH_TIMEOUT";
export const LV_FETCH_HTTP_ERROR_CODE = "LV_FETCH_HTTP_ERROR";

/** 超时错误：底层 fetch 已被 abort，保留 timeoutMs / url / cause 便于调用方判定重试或降级。 */
export class LvFetchTimeoutError extends Error {
    readonly code = LV_FETCH_TIMEOUT_CODE;
    readonly url: string;
    readonly timeoutMs: number;

    constructor(url: string, timeoutMs: number, message?: string, cause?: unknown) {
        super(message ?? `请求超时（${timeoutMs}ms）：${url}`, cause !== undefined ? { cause } : undefined);
        this.name = "LvFetchTimeoutError";
        this.url = url;
        this.timeoutMs = timeoutMs;
    }
}

/** HTTP 错误：响应已返回但状态非 2xx。 */
export class LvFetchHttpError extends Error {
    readonly code = LV_FETCH_HTTP_ERROR_CODE;
    readonly url: string;
    readonly status: number;
    readonly statusText: string;
    readonly body?: string;

    constructor(url: string, status: number, statusText = "", body?: string, message?: string) {
        const suffix = statusText ? ` ${statusText}` : "";
        super(message ?? `HTTP ${status}${suffix}：${url}`);
        this.name = "LvFetchHttpError";
        this.url = url;
        this.status = status;
        this.statusText = statusText;
        if (body !== undefined) this.body = body;
    }
}

export interface LvLinkedTimeoutOptions {
    /** 超时 abort reason 的提示文案 */
    message?: string;
}

export interface LvLinkedTimeoutSignal {
    signal: AbortSignal;
    timedOut: () => boolean;
    cleanup: () => void;
}

function createTimeoutReason(message: string): unknown {
    const DomExceptionCtor = (globalThis as { DOMException?: typeof DOMException }).DOMException;
    if (typeof DomExceptionCtor === "function") {
        try {
            return new DomExceptionCtor(message, "TimeoutError");
        } catch {
            /* fall through to plain Error */
        }
    }
    const err = new Error(message);
    err.name = "TimeoutError";
    return err;
}

/**
 * 创建与外部 signal 链接的超时 signal：
 * - timeoutMs > 0 时定时 abort 内部 controller；timeoutMs <= 0 / 非有限值表示不设超时；
 * - 外部 signal 已中止或随后中止时，以外部 reason 同步 abort；
 * - cleanup 幂等：清除定时器并移除外部监听，必须在 finally 中调用。
 */
export function createLinkedTimeoutSignal(
    outerSignal: AbortSignal | null | undefined,
    timeoutMs: number,
    options: LvLinkedTimeoutOptions = {}
): LvLinkedTimeoutSignal {
    const ctrl = new AbortController();
    const outer = outerSignal || null;
    let isTimeout = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let cleaned = false;

    const abortWithOuterReason = () => {
        const reason = outer ? (outer as AbortSignal & { reason?: unknown }).reason : undefined;
        try {
            if (reason !== undefined) ctrl.abort(reason);
            else ctrl.abort();
        } catch {
            try { ctrl.abort(); } catch { /* already aborted */ }
        }
    };

    if (outer) {
        if (outer.aborted) {
            abortWithOuterReason();
        } else {
            outer.addEventListener("abort", abortWithOuterReason, { once: true });
            if (Number.isFinite(timeoutMs) && timeoutMs > 0) {
                timer = setTimeout(() => {
                    if (outer.aborted) return;
                    isTimeout = true;
                    const message = options.message ?? `请求超时（${timeoutMs}ms）`;
                    try { ctrl.abort(createTimeoutReason(message)); } catch { /* already aborted */ }
                }, timeoutMs);
            }
        }
    } else if (Number.isFinite(timeoutMs) && timeoutMs > 0) {
        timer = setTimeout(() => {
            isTimeout = true;
            const message = options.message ?? `请求超时（${timeoutMs}ms）`;
            try { ctrl.abort(createTimeoutReason(message)); } catch { /* already aborted */ }
        }, timeoutMs);
    }

    return {
        signal: ctrl.signal,
        timedOut: () => isTimeout && !(outer ? outer.aborted : false),
        cleanup: () => {
            if (cleaned) return;
            cleaned = true;
            if (timer !== null) {
                clearTimeout(timer);
                timer = null;
            }
            if (outer) outer.removeEventListener("abort", abortWithOuterReason);
        },
    };
}

/** timeoutMs 归一：缺省/NaN 用 fallback；<=0 或 Infinity 表示不设超时（0）。 */
export function resolveFetchTimeoutMs(timeoutMs?: number | null, fallback: number = DEFAULT_FETCH_TIMEOUT_MS): number {
    if (timeoutMs === undefined || timeoutMs === null || Number.isNaN(timeoutMs)) return fallback;
    if (timeoutMs === Infinity) return 0;
    if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) return 0;
    return timeoutMs;
}

function abortReasonOf(signal: AbortSignal): unknown {
    const reason = (signal as AbortSignal & { reason?: unknown }).reason;
    if (reason !== undefined) return reason;
    const err = new Error("Aborted");
    err.name = "AbortError";
    return err;
}

/** 让任意 promise 也受 signal 中止驱动；原 promise 晚到 reject 会被吞掉避免未处理拒绝。 */
function raceWithSignal<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
    if (signal.aborted) {
        promise.catch(() => {});
        return Promise.reject(abortReasonOf(signal));
    }
    return new Promise<T>((resolve, reject) => {
        const onAbort = () => {
            promise.catch(() => {});
            reject(abortReasonOf(signal));
        };
        signal.addEventListener("abort", onAbort, { once: true });
        promise.then(
            (value) => {
                signal.removeEventListener("abort", onAbort);
                resolve(value);
            },
            (error) => {
                signal.removeEventListener("abort", onAbort);
                reject(error);
            }
        );
    });
}

function resolveGlobalFetch(): typeof fetch | null {
    const g = globalThis as typeof globalThis & { fetch?: typeof fetch };
    return typeof g.fetch === "function" ? g.fetch.bind(g) : null;
}

function resolveRequestUrl(input: RequestInfo | URL): string {
    if (typeof input === "string") return input;
    if (input && typeof input === "object") {
        const maybeUrl = (input as { url?: unknown }).url;
        if (typeof maybeUrl === "string" && maybeUrl) return maybeUrl;
        const href = (input as { href?: unknown }).href;
        if (typeof href === "string" && href) return href;
    }
    return String(input);
}

export interface LvFetchOptions {
    /** 超时毫秒；缺省 DEFAULT_FETCH_TIMEOUT_MS；<=0 或 Infinity 关闭超时（仍链接外部 signal）。 */
    timeoutMs?: number;
    /** 外部取消信号（优先于 init.signal；两者不会同时丢失：未传时沿用 init.signal）。 */
    signal?: AbortSignal | null;
    /** 自定义 fetch 实现（测试/宿主注入）；缺省使用 globalThis.fetch。 */
    fetchFn?: typeof fetch;
    /** 超时错误消息前缀 */
    timeoutMessage?: string;
    /** 非 2xx 响应是否抛 LvFetchHttpError；默认 false（保留 Response 供调用方按状态处理）。 */
    throwOnHttpError?: boolean;
    /** 可选：在同一超时窗口内消费响应体（如 res.text()/json()/arrayBuffer()），返回值作为最终结果。 */
    read?: (response: Response) => Promise<unknown> | unknown;
}

export function fetchWithTimeout(
    input: RequestInfo | URL,
    init?: RequestInit,
    options?: Omit<LvFetchOptions, "read"> & { read?: undefined }
): Promise<Response>;
export function fetchWithTimeout<T>(
    input: RequestInfo | URL,
    init: RequestInit | undefined,
    options: LvFetchOptions & { read: (response: Response) => Promise<T> | T }
): Promise<T>;
export async function fetchWithTimeout<T>(
    input: RequestInfo | URL,
    init: RequestInit = {},
    options: LvFetchOptions = {}
): Promise<Response | T> {
    const url = resolveRequestUrl(input);
    const timeoutMs = resolveFetchTimeoutMs(options.timeoutMs);
    const outerSignal = options.signal ?? init.signal ?? undefined;
    const fetchImpl = options.fetchFn ?? resolveGlobalFetch();
    if (!fetchImpl) {
        throw new Error("fetchWithTimeout: 当前环境没有可用的 fetch 实现");
    }
    const linked = createLinkedTimeoutSignal(outerSignal, timeoutMs, {
        message: options.timeoutMessage
            ? `${options.timeoutMessage}（${timeoutMs}ms）：${url}`
            : `请求超时（${timeoutMs}ms）：${url}`,
    });
    try {
        const response = await raceWithSignal(
            Promise.resolve().then(() => fetchImpl(input, { ...init, signal: linked.signal })),
            linked.signal
        );
        if (options.throwOnHttpError && !response.ok) {
            let body: string | undefined;
            try {
                // 错误体读取与响应读取共用同一超时/外部 signal 窗口：超时/取消必须中断 body 读取，
                // 不能因响应已返回而绕过 timeoutMs；仅 clone 不可用等同步能力缺失才降级为无 body。
                body = await raceWithSignal(response.clone().text(), linked.signal);
            } catch (bodyError) {
                if (linked.signal.aborted) throw bodyError;
                /* 某些 mock/宿主 Response 不支持 clone：保留无 body 的错误 */
            }
            throw new LvFetchHttpError(url || response.url || "", response.status, response.statusText, body);
        }
        if (typeof options.read === "function") {
            return (await raceWithSignal(Promise.resolve(options.read(response)), linked.signal)) as T;
        }
        return response;
    } catch (err) {
        if (err instanceof LvFetchHttpError) throw err;
        if (linked.timedOut()) {
            const message = options.timeoutMessage
                ? `${options.timeoutMessage}（${timeoutMs}ms）：${url}`
                : undefined;
            throw new LvFetchTimeoutError(url, timeoutMs, message, err);
        }
        throw err;
    } finally {
        linked.cleanup();
    }
}

/** 非 2xx 响应统一转 LvFetchHttpError（读取 clone 文本作为 body 摘要，不消费原响应体）。 */
export async function assertFetchOk(response: Response, url?: string): Promise<Response> {
    if (response.ok) return response;
    let body: string | undefined;
    try {
        body = await response.clone().text();
    } catch {
        /* ignore */
    }
    throw new LvFetchHttpError(url || response.url || "", response.status, response.statusText, body);
}

export function isLvFetchTimeoutError(err: unknown): err is LvFetchTimeoutError {
    if (err instanceof LvFetchTimeoutError) return true;
    return Boolean(err && typeof err === "object" && (err as { name?: unknown }).name === "LvFetchTimeoutError");
}

export function isAbortError(err: unknown): boolean {
    if (!err || typeof err !== "object") return false;
    const e = err as { name?: string; message?: string };
    return e.name === "AbortError" || e.name === "TimeoutError" || /abort/i.test(String(e.message || ""));
}
