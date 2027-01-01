/**
 * 思源内核 API 底层 HTTP 传输与请求控制引擎
 * 提供：超时控制、失败重试指数退避、幂等请求去重、最新版本获胜机制与鉴权状态广播
 */
import { hostReadOnlyMessage, isHostReadOnly } from "@/libs/core/lv-host-readonly";

/** fetchSyncPost 的结构化返回（避免测试环境加载 siyuan 包） */
export interface IRawResponse {
    code: number;
    msg: string;
    data?: any;
}

export interface RequestOptions {
    /** 外部取消信号。旧版内核 transport 不接受 signal 时也会停止向调用方交付结果。 */
    signal?: AbortSignal;
    /** 请求截止时间，默认 15 秒。 */
    timeoutMs?: number;
    /** 最大重试次数；默认读端点 1 次、写端点 0 次。 */
    retries?: number;
    /** 本机操作关联/重复点击去重 key；不等同于内核服务端幂等保证。 */
    idempotencyKey?: string;
    /** 同一资源的新请求会使旧请求失效。 */
    latestKey?: string;
}

export interface TransportOptions {
    signal?: AbortSignal;
    idempotencyKey?: string;
}

export type Transport = (endpoint: string, payload: object, options?: TransportOptions) => Promise<IRawResponse>;

let transport: Transport | null = null;
let transportScope: object | undefined = undefined;
const inFlight = new Map<string, Promise<IRawResponse>>();
export const REQUEST_TIMEOUT_MS = 15_000;
const READ_RETRY_ENDPOINTS = new Set([
    "/api/query/sql",
    "/api/notebook/lsNotebooks",
    "/api/filetree/getHPathByID",
    "/api/block/getBlockKramdown",
    "/api/block/getBlockDOM",
    "/api/attr/getBlockAttrs",
    "/api/av/renderAttributeView",
    "/api/av/getAttributeViewPrimaryKeyValues",
    "/api/av/getAttributeViewKeysByAvID",
    "/api/av/getAttributeViewItemIDsByBoundIDs",
    "/api/av/getAttributeViewItemStatuses",
    "/api/file/getFile",
    "/api/asset/getOCRConfig",
    "/api/asset/getImageOCRText",
]);
/**
 * 宿主只读态下必须拦截的内核写端点（T-W3-13）。
 * 集中收口在 request() 入口，统一覆盖 siyuan.ts 写封装、doc-sync / rowlog /
 * entity-doc-binding / diary-envelope 以及各处动态 post；`plugin.saveData` 不经过内核 HTTP，不受影响。
 */
export const WRITE_ENDPOINTS: ReadonlySet<string> = new Set([
    "/api/notebook/createNotebook",
    "/api/filetree/createDocWithMd",
    "/api/filetree/createDailyNote",
    "/api/filetree/renameDoc",
    "/api/filetree/removeDoc",
    "/api/filetree/moveDocs",
    "/api/attr/setBlockAttrs",
    "/api/attr/batchSetBlockAttrs",
    "/api/block/deleteBlock",
    "/api/block/insertBlock",
    "/api/block/prependBlock",
    "/api/block/appendBlock",
    "/api/block/updateBlock",
    "/api/block/foldBlock",
    "/api/block/unfoldBlock",
    "/api/block/moveBlock",
    "/api/file/putFile",
    "/api/file/removeFile",
    "/api/transactions",
    "/api/av/addAttributeViewKey",
    "/api/av/appendAttributeViewDetachedBlocksWithValues",
    "/api/av/addAttributeViewBlocks",
    "/api/av/removeAttributeViewBlocks",
    "/api/av/batchReplaceAttributeViewBlocks",
    "/api/av/setAttributeViewBlockAttr",
    "/api/asset/upload",
]);

const MAX_RETRIES = 2;
const SYNC_LOCK_RETRY_DELAYS_MS = [600, 1400] as const;
const SYNC_LOCK_MSG_RE = /正在应用同步改动|处理或取消恢复结束后可继续编辑|applying\s*sync|sync\s*(?:lock|in\s*progress)/i;
export const IDEMPOTENCY_TTL_MS = 60_000;

export function isSyncLockMessage(msg: unknown): boolean {
    return typeof msg === "string" && SYNC_LOCK_MSG_RE.test(msg);
}

export function isSyncLockResponse(res: IRawResponse | null | undefined): boolean {
    return Boolean(res && res.code === -1 && isSyncLockMessage(res.msg));
}

function rawErrorText(err: unknown): string {
    if (err instanceof KernelError) return err.kernelMsg;
    if (err instanceof Error) return err.message;
    if (typeof err === "string") return err;
    if (err && typeof err === "object") {
        const obj = err as Record<string, unknown>;
        for (const key of ["msg", "message", "error"]) {
            if (typeof obj[key] === "string" && obj[key]) return obj[key] as string;
        }
        try {
            return JSON.stringify(err);
        } catch {
            return "";
        }
    }
    return err === null || err === undefined ? "" : String(err);
}

export function formatUserKernelError(err: unknown, fallback = "操作未完成，请稍后重试"): string {
    const raw = rawErrorText(err);
    const compact = raw.replace(/\s+/g, " ").trim();
    if (!compact) return fallback;
    if (isSyncLockMessage(compact)) {
        return "思源正在应用同步改动，请稍候重试";
    }
    const cleaned = compact
        .replace(/^(?:\[\/api\/[^\]]*\]\s*)+/i, "")
        .replace(/^kernel\s+error\s*(?:\([^)]*\))?\s*[:：]?\s*/i, "")
        .replace(/^unknown\s+kernel\s+error$/i, "")
        .replace(/^malformed\s+response\s+envelope$/i, "")
        .replace(/^request\s+timeout$/i, "请求思源超时，请稍后重试")
        .replace(/^request\s+aborted$/i, "操作已取消")
        .trim();
    return cleaned || fallback;
}
const completedIdempotent = new Map<string, { expiresAt: number; fingerprint: string; response: IRawResponse }>();
const latestVersions = new Map<string, number>();

// SiYuan does not document X-Idempotency-Key as a server-side deduplication
// contract. Creation endpoints therefore never receive automatic replays;
// the key only protects duplicate calls while the original is in flight.
const NON_REPLAYABLE_WRITE_ENDPOINTS = new Set([
    "/api/notebook/createNotebook",
    "/api/filetree/createDocWithMd",
    "/api/block/insertBlock",
    "/api/block/appendBlock",
    "/api/av/addAttributeViewBlocks",
    "/api/av/appendAttributeViewDetachedBlocksWithValues",
    "/api/av/addAttributeViewKey",
    "/api/asset/upload",
]);

/** 请求被调用方取消，UI 应保留现有数据并停止 loading。 */
export class RequestAbortedError extends Error {
    readonly endpoint: string;
    readonly mayHaveReachedServer: boolean;
    constructor(endpoint: string, message = "request aborted", mayHaveReachedServer = false) {
        super(`[${endpoint}] ${message}`);
        this.name = "RequestAbortedError";
        this.endpoint = endpoint;
        this.mayHaveReachedServer = mayHaveReachedServer;
    }
}

/** 同一资源发起新请求后，旧响应被丢弃，避免覆盖最新结果。 */
export class RequestSupersededError extends Error {
    readonly endpoint: string;
    readonly latestKey: string;
    constructor(endpoint: string, latestKey: string) {
        super(`[${endpoint}] superseded by a newer request`);
        this.name = "RequestSupersededError";
        this.endpoint = endpoint;
        this.latestKey = latestKey;
    }
}

export function isRequestAborted(e: unknown): e is RequestAbortedError | RequestSupersededError {
    return e instanceof RequestAbortedError || e instanceof RequestSupersededError;
}

function stableValue(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(stableValue);
    if (value && typeof value === "object") {
        return Object.fromEntries(Object.entries(value as Record<string, unknown>)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([key, item]) => [key, stableValue(item)]));
    }
    return value;
}

function requestKey(endpoint: string, payload: object): string {
    return `${endpoint}:${JSON.stringify(stableValue(payload))}`;
}

/** 测试注入点：替换底层传输（默认为懒加载的 fetchSyncPost） */
export function setTransport(t: Transport | null = null): void {
    const normalized = typeof t === "function" ? t : null;
    transport = normalized;
    transportScope = normalized ? {} : undefined;
    // 测试注入、热重载或宿主切换时不能把上一套 transport 的响应交给新实例。
    inFlight.clear();
    completedIdempotent.clear();
    latestVersions.clear();
}

export function getTransportScope(): object | undefined {
    return transportScope;
}

export function hasCustomTransport(): boolean {
    return typeof transport === "function";
}

const NON_BLOCKING_FETCH_ENDPOINTS = new Set([
    "/api/av/renderAttributeView",
    "/api/asset/ocr",
]);

async function defaultTransport(endpoint: string, payload: object, options?: TransportOptions): Promise<IRawResponse> {
    // 思源 v3.8.12 的 fetchSyncPost 对 /api/av/renderAttributeView 会触发 beginTemplateHTTPRequest：
    // 若对应文档页签切到后台 (.fn__none)，内核前端会自动 abort 该请求并报 net::ERR_ABORTED；
    // 对耗时较长的 /api/asset/ocr 会触发思源原生全屏 "Requesting..." 阻塞遮罩。
    // 在浏览器同源环境中，白名单端点直接走原生 fetch 并透传 AbortSignal，彻底避开误杀与全屏遮罩。
    if (
        NON_BLOCKING_FETCH_ENDPOINTS.has(endpoint) &&
        typeof fetch === "function" &&
        typeof location !== "undefined" &&
        location.protocol?.startsWith("http")
    ) {
        const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
            signal: options?.signal,
        });
        if (res.status === 401 || res.status === 403) return { code: res.status, msg: "token expired" };
        return (await res.json()) as IRawResponse;
    }
    const { fetchSyncPost } = require("siyuan") as {
        fetchSyncPost: (url: string, data: object, headers?: Record<string, string>, process?: boolean, signal?: AbortSignal) => Promise<IRawResponse>;
    };
    return fetchSyncPost(endpoint, payload, undefined, undefined, options?.signal) as unknown as Promise<IRawResponse>;
}

export async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, endpoint: string, signal?: AbortSignal, onTimeout?: () => void, mayHaveReachedServer?: () => boolean): Promise<T> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    let abortListener: (() => void) | undefined;
    try {
        return await Promise.race([
            promise,
            new Promise<T>((_, reject) => {
                timer = setTimeout(() => {
                    reject(new KernelError(endpoint, -408, "request timeout"));
                    onTimeout?.();
                }, timeoutMs);
                if (signal) {
                    abortListener = () => reject(new RequestAbortedError(endpoint, "request aborted", mayHaveReachedServer?.() ?? false));
                    if (signal.aborted) abortListener();
                    else signal.addEventListener("abort", abortListener, { once: true });
                }
            }),
        ]);
    } finally {
        if (timer !== undefined) clearTimeout(timer);
        if (signal && abortListener) signal.removeEventListener("abort", abortListener);
    }
}

/** Wait between retry attempts while still honoring caller cancellation. */
export async function waitForRetryBackoff(ms: number, endpoint: string, signal?: AbortSignal): Promise<void> {
    if (signal?.aborted) throw new RequestAbortedError(endpoint);
    await new Promise<void>((resolve, reject) => {
        let timer: ReturnType<typeof setTimeout> | undefined;
        let abortListener: (() => void) | undefined;
        const cleanup = () => {
            if (timer !== undefined) clearTimeout(timer);
            if (signal && abortListener) signal.removeEventListener("abort", abortListener);
        };
        const finish = () => { cleanup(); resolve(); };
        abortListener = () => { cleanup(); reject(new RequestAbortedError(endpoint)); };
        timer = setTimeout(finish, Math.max(0, ms));
        if (signal) signal.addEventListener("abort", abortListener, { once: true });
        if (signal?.aborted) abortListener();
    });
}

/** 内核调用错误：endpoint/code 可用于诊断区展示（33.5） */
export class KernelError extends Error {
    readonly endpoint: string;
    readonly code: number;
    readonly kernelMsg: string;

    constructor(endpoint: string, code: number, msg: string) {
        super(`[${endpoint}] ${msg}`);
        this.name = "KernelError";
        this.endpoint = endpoint;
        this.code = code;
        this.kernelMsg = msg;
    }
}

export function isKernelError(e: unknown): e is KernelError {
    return e instanceof KernelError;
}

/** token/session 失效。由宿主负责跳转登录；插件通过事件统一通知所有面板。 */
export class AuthExpiredError extends KernelError {
    constructor(endpoint: string, code: number, msg: string) {
        super(endpoint, code, msg || "登录状态已失效");
        this.name = "AuthExpiredError";
    }
}

/** Authenticated request rejected by role/workspace permissions; this is not a login expiry. */
export class PermissionDeniedError extends KernelError {
    constructor(endpoint: string, code: number, msg: string) {
        super(endpoint, code, msg || "当前账号没有执行此操作的权限");
        this.name = "PermissionDeniedError";
    }
}

export function isAuthExpired(e: unknown): e is AuthExpiredError {
    return e instanceof AuthExpiredError;
}

export function isPermissionDenied(e: unknown): e is PermissionDeniedError {
    return e instanceof PermissionDeniedError;
}

/** 宿主处于只读/发布/非管理员态：写请求尚未离开客户端即被明确拦截，不产生未知写入结果。 */
export class HostReadOnlyWriteBlockedError extends KernelError {
    constructor(endpoint: string, message = hostReadOnlyMessage()) {
        super(endpoint, -403, message);
        this.name = "HostReadOnlyWriteBlockedError";
    }
}

export function isHostReadOnlyWriteBlocked(e: unknown): e is HostReadOnlyWriteBlockedError {
    return e instanceof HostReadOnlyWriteBlockedError;
}

/** 写入统一守卫：宿主只读态直接抛 HostReadOnlyWriteBlockedError（code -403，非鉴权/权限失败）。 */
export function assertHostWritable(endpoint: string): void {
    if (isHostReadOnly()) throw new HostReadOnlyWriteBlockedError(endpoint);
}

/** A write may have reached the kernel even though its response was lost. */
export function isWriteResultUnknown(e: unknown): boolean {
    if (e instanceof RequestAbortedError) return e.mayHaveReachedServer;
    if (e instanceof KernelError) {
        if (e.code === -408) return true;
        if (e.code === -1 && e.kernelMsg === "malformed response envelope") return true;
        return false;
    }
    if (e instanceof TypeError) return true;
    return typeof DOMException !== "undefined" && e instanceof DOMException && (e.name === "AbortError" || e.name === "TimeoutError");
}

export function looksLikeAuthFailure(res: IRawResponse): boolean {
    const msg = String(res.msg ?? "").toLowerCase();
    return res.code === 401
        || /unauthori[sz]ed|token.{0,24}(expired|invalid|失效|过期)|(?:expired|invalid).{0,24}token|session.{0,24}(expired|invalid)|not authenticated|login required|登录已失效|未登录|会话失效|鉴权失败/.test(msg);
}

function looksLikePermissionFailure(res: IRawResponse): boolean {
    const msg = String(res.msg ?? "").toLowerCase();
    return res.code === 403 || /forbidden|permission denied|insufficient privilege|无权限|没有权限|权限不足/.test(msg);
}

export function dispatchAuthExpired(endpoint: string, msg: string): void {
    if (typeof window === "undefined" || typeof window.dispatchEvent !== "function") return;
    try {
        const currentLocation = typeof location !== "undefined"
            ? `${location.pathname}${location.search}${location.hash}`
            : "/";
        window.dispatchEvent(new CustomEvent("siyuan-home:auth-expired", {
            detail: { endpoint, message: msg, returnTo: currentLocation },
        }));
    } catch {
        // 测试环境或受限宿主没有 CustomEvent 时，继续将错误交给调用方处理。
    }
}

function nextLatestVersion(latestKey?: string): number | undefined {
    if (!latestKey) return undefined;
    const current = (latestVersions.get(latestKey) ?? 0) + 1;
    latestVersions.set(latestKey, current);
    return current;
}

function ensureLatest(endpoint: string, latestKey: string | undefined, version: number | undefined): void {
    if (latestKey && version !== undefined && latestVersions.get(latestKey) !== version) {
        throw new RequestSupersededError(endpoint, latestKey);
    }
}

function cleanupCompletedIdempotent(now = Date.now()): void {
    for (const [key, entry] of completedIdempotent) {
        if (entry.expiresAt <= now) completedIdempotent.delete(key);
    }
}

function unwrapResponse<T>(endpoint: string, res: IRawResponse): T {
    if (!res || typeof res.code !== "number") throw new KernelError(endpoint, -1, "malformed response envelope");
    if (res.code !== 0) {
        const msg = res.msg ?? "unknown kernel error";
        if (looksLikeAuthFailure(res)) {
            dispatchAuthExpired(endpoint, msg);
            throw new AuthExpiredError(endpoint, res.code, msg);
        }
        if (looksLikePermissionFailure(res)) {
            if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
                try {
                    window.dispatchEvent(new CustomEvent("siyuan-home:permission-denied", {
                        detail: { endpoint, message: msg },
                    }));
                } catch { /* restricted host/test environment */ }
            }
            throw new PermissionDeniedError(endpoint, res.code, msg);
        }
        throw new KernelError(endpoint, res.code, msg);
    }
    return res.data as T;
}

/**
 * 统一请求服务：请求去重、截止时间、有限读取重试、本地操作短缓存、
 * 最新请求获胜和鉴权失效通知。创建类写入不自动重放，避免未知结果时重复创建。
 */
export async function request<T = any>(endpoint: string, payload: object, options: RequestOptions = {}): Promise<T> {
    if (WRITE_ENDPOINTS.has(endpoint)) assertHostWritable(endpoint);
    const idempotencyKey = options.idempotencyKey?.trim();
    const payloadFingerprint = JSON.stringify(stableValue(payload));
    const canRetry = READ_RETRY_ENDPOINTS.has(endpoint);
    const key = `${requestKey(endpoint, payload)}:${idempotencyKey ?? ""}`;
    cleanupCompletedIdempotent();
    const latestVersion = nextLatestVersion(options.latestKey);
    if (idempotencyKey) {
        const cached = completedIdempotent.get(`${endpoint}:${idempotencyKey}`);
        if (cached && cached.expiresAt > Date.now()) {
            if (cached.fingerprint !== payloadFingerprint) {
                throw new KernelError(endpoint, -409, "idempotency key was already used with a different payload");
            }
            ensureLatest(endpoint, options.latestKey, latestVersion);
            return cached.response.data as T;
        }
    }
    const coalesce = !options.signal && (canRetry || !!idempotencyKey);
    const existing = coalesce ? inFlight.get(key) : undefined;
    if (existing) {
        const res = await existing;
        ensureLatest(endpoint, options.latestKey, latestVersion);
        return unwrapResponse<T>(endpoint, res);
    }
    const replayableWrite = !NON_REPLAYABLE_WRITE_ENDPOINTS.has(endpoint);
    const requestedRetries = options.retries ?? (canRetry || (idempotencyKey && replayableWrite) ? 1 : 0);
    const retries = Math.max(0, Math.min(MAX_RETRIES, (canRetry || (idempotencyKey && replayableWrite)) ? requestedRetries : 0));
    const timeoutMs = Math.max(1, options.timeoutMs ?? REQUEST_TIMEOUT_MS);
    let callerAborted = options.signal?.aborted ?? false;
    const attemptControllers = new Set<AbortController>();
    const onAbort = () => {
        callerAborted = true;
        for (const controller of attemptControllers) controller.abort();
    };
    if (options.signal && !callerAborted) options.signal.addEventListener("abort", onAbort, { once: true });
    const run = (async () => {
        let lastError: unknown;
        let timedOut = false;
        let syncLockAttempt = 0;
        let attempt = 0;
        while (true) {
            if (callerAborted) throw new RequestAbortedError(endpoint);
            const controller = new AbortController();
            attemptControllers.add(controller);
            timedOut = false;
            let requestStarted = false;
            try {
                requestStarted = true;
                const response = (transport ?? defaultTransport)(endpoint, payload, {
                    signal: controller.signal,
                    idempotencyKey,
                });
                const rawRes = await withTimeout(response, timeoutMs, endpoint, controller.signal, () => {
                    timedOut = true;
                    controller.abort();
                }, () => requestStarted);
                if (isSyncLockResponse(rawRes) && syncLockAttempt < SYNC_LOCK_RETRY_DELAYS_MS.length) {
                    const syncDelay = SYNC_LOCK_RETRY_DELAYS_MS[syncLockAttempt] ?? 600;
                    syncLockAttempt += 1;
                    await waitForRetryBackoff(syncDelay, endpoint, options.signal);
                    continue;
                }
                return rawRes;
            } catch (error) {
                lastError = error;
                if (callerAborted || (controller.signal.aborted && !timedOut) || error instanceof RequestAbortedError || error instanceof AuthExpiredError || attempt >= retries) throw error;
                await waitForRetryBackoff(180 * (attempt + 1), endpoint, options.signal);
                attempt += 1;
            } finally {
                attemptControllers.delete(controller);
            }
        }
        throw lastError;
    })();
    if (coalesce) inFlight.set(key, run);
    let res: IRawResponse;
    try {
        res = await run;
    } finally {
        if (coalesce && inFlight.get(key) === run) inFlight.delete(key);
        if (options.signal && onAbort) options.signal.removeEventListener("abort", onAbort);
    }
    if (callerAborted) throw new RequestAbortedError(endpoint);
    ensureLatest(endpoint, options.latestKey, latestVersion);
    const value = unwrapResponse<T>(endpoint, res);
    if (idempotencyKey) completedIdempotent.set(`${endpoint}:${idempotencyKey}`, {
        expiresAt: Date.now() + IDEMPOTENCY_TTL_MS,
        fingerprint: payloadFingerprint,
        response: res,
    });
    return value;
}

export async function post<T = any>(endpoint: string, payload: object, options?: RequestOptions): Promise<T> {
    return request<T>(endpoint, payload, options);
}
