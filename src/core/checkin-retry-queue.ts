/**
 * 快刷打卡联动持久重试队列（HM-A-11）。
 *
 * 打卡桥（logCheckinEventSafely）未就绪/超时/抛错时返回 false 或异常，旧实现把结果丢弃导致
 * “管家记了账、打卡缺记录”。本模块把事件持久化到插件数据文件，按稳定 externalRef 去重，
 * 并支持显式 flush / 成功联动时顺带重放 / 指数退避定时重试。
 */
import { loadDataSafe } from "./settings";
import { trimBoundedLogEntries } from "@/libs/core/lv-bounded-log";

export const CHECKIN_RETRY_QUEUE_NAME = "checkin-event-retry-queue.json";

export interface CheckinEventPayload {
    itemId: string;
    value?: number;
    unit?: string;
    externalRef: string;
    note?: string;
    occurredAt?: string;
}

export interface QueuedCheckinEvent extends CheckinEventPayload {
    enqueuedAt: string;
    attempts: number;
    lastAttemptAt?: string;
    lastError?: string;
}

interface StoredQueue {
    version: 1;
    events: QueuedCheckinEvent[];
}

export interface CheckinRetryFlushResult {
    attempted: number;
    succeeded: number;
    remaining: number;
}

const MAX_QUEUE_EVENTS = 200;
const QUEUE_TIMESTAMP_KEYS = ["enqueuedAt", "lastAttemptAt"] as const;
const RETRY_INITIAL_DELAY_MS = 4000;
const RETRY_MAX_DELAY_MS = 60000;

/** 统一按入队时间保留最新 MAX_QUEUE_EVENTS 条（旧→新），不改变事件字段与重试恢复依据。 */
function trimCheckinRetryQueue(events: readonly QueuedCheckinEvent[]): QueuedCheckinEvent[] {
    return trimBoundedLogEntries(events, {
        maxEntries: MAX_QUEUE_EVENTS,
        order: "oldest-first",
        timestampKeys: QUEUE_TIMESTAMP_KEYS,
    });
}

function queueKeyOf(event: Pick<CheckinEventPayload, "itemId" | "externalRef">): string {
    return `${event.itemId}\u0000${event.externalRef}`;
}

function isUsablePlugin(plugin: any): plugin is object {
    return Boolean(plugin && (typeof plugin === "object" || typeof plugin === "function"));
}

function normalizeQueuedEvent(raw: any): QueuedCheckinEvent | null {
    if (!raw || typeof raw !== "object") return null;
    const itemId = typeof raw.itemId === "string" ? raw.itemId.trim() : "";
    const externalRef = typeof raw.externalRef === "string" ? raw.externalRef : "";
    if (!itemId || !externalRef) return null;
    const event: QueuedCheckinEvent = {
        itemId,
        externalRef,
        enqueuedAt: typeof raw.enqueuedAt === "string" && raw.enqueuedAt ? raw.enqueuedAt : new Date().toISOString(),
        attempts: Number.isFinite(raw.attempts) && raw.attempts > 0 ? Math.floor(raw.attempts) : 0,
    };
    if (typeof raw.value === "number" && Number.isFinite(raw.value)) event.value = raw.value;
    if (typeof raw.unit === "string") event.unit = raw.unit;
    if (typeof raw.note === "string") event.note = raw.note;
    if (typeof raw.occurredAt === "string" && raw.occurredAt) event.occurredAt = raw.occurredAt;
    if (typeof raw.lastAttemptAt === "string") event.lastAttemptAt = raw.lastAttemptAt;
    if (typeof raw.lastError === "string") event.lastError = raw.lastError;
    return event;
}

export async function loadCheckinRetryQueue(plugin: any): Promise<QueuedCheckinEvent[]> {
    if (typeof plugin?.loadData !== "function") return [];
    try {
        const { data } = await loadDataSafe<StoredQueue | QueuedCheckinEvent[]>(plugin, CHECKIN_RETRY_QUEUE_NAME);
        const rawList = Array.isArray(data) ? data : Array.isArray(data?.events) ? data.events : [];
        const seen = new Set<string>();
        const events: QueuedCheckinEvent[] = [];
        for (const raw of rawList) {
            const event = normalizeQueuedEvent(raw);
            if (!event) continue;
            const key = queueKeyOf(event);
            if (seen.has(key)) continue;
            seen.add(key);
            events.push(event);
        }
        return trimCheckinRetryQueue(events);
    } catch {
        return [];
    }
}

async function saveCheckinRetryQueue(plugin: any, events: QueuedCheckinEvent[]): Promise<boolean> {
    if (typeof plugin?.saveData !== "function") return false;
    const payload: StoredQueue = { version: 1, events: trimCheckinRetryQueue(events) };
    try {
        await plugin.saveData(CHECKIN_RETRY_QUEUE_NAME, payload);
        return true;
    } catch (err) {
        try {
            console.warn("[LvHome] 保存打卡联动重试队列失败:", err instanceof Error ? err.message : String(err));
        } catch { /* ignore */ }
        return false;
    }
}

async function attemptLogCheckinEvent(event: CheckinEventPayload): Promise<{ ok: boolean; error?: string }> {
    try {
        const { logCheckinEventOutcome } = await import("@/libs/ecosystem-bridge-kit");
        const { getHomeBridgeCallerProof } = await import("@/core/bridge-caller-proof");
        const outcome: any = await logCheckinEventOutcome({
            itemId: event.itemId,
            ...(event.value !== undefined ? { value: event.value } : {}),
            ...(event.unit !== undefined ? { unit: event.unit } : {}),
            externalRef: event.externalRef,
            ...(event.note !== undefined ? { note: event.note } : {}),
            ...(event.occurredAt !== undefined ? { occurredAt: event.occurredAt } : {}),
            callerProof: getHomeBridgeCallerProof(),
        });
        if (outcome?.state === "applied" && outcome.data === true) return { ok: true };
        if (outcome?.state === "unknown") return { ok: false, error: outcome.message || "bridge-unknown" };
        return { ok: false, error: "bridge-false" };
    } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
}

// HM-A-11 返工：队列文件读改写（enqueue / flush 落盘）按插件串行化，避免 load→save 丢并发新事件
const queueMutationChains = new WeakMap<object, Promise<unknown>>();

function withQueueMutationLock<T>(plugin: object, task: () => Promise<T>): Promise<T> {
    const previous = queueMutationChains.get(plugin) ?? Promise.resolve();
    const run = previous.catch(() => undefined).then(task);
    const tail = run.catch(() => undefined);
    queueMutationChains.set(plugin, tail);
    void tail.finally(() => {
        if (queueMutationChains.get(plugin) === tail) queueMutationChains.delete(plugin);
    });
    return run;
}

export async function enqueueCheckinEvent(plugin: any, event: CheckinEventPayload): Promise<boolean> {
    if (!isUsablePlugin(plugin)) return false;
    const normalized = normalizeQueuedEvent({ ...event, enqueuedAt: new Date().toISOString(), attempts: 0 });
    if (!normalized) return false;
    return await withQueueMutationLock(plugin, async () => {
        const events = await loadCheckinRetryQueue(plugin);
        const key = queueKeyOf(normalized);
        if (events.some((e) => queueKeyOf(e) === key)) return true;
        return await saveCheckinRetryQueue(plugin, trimCheckinRetryQueue([...events, normalized]));
    });
}

const inFlightFlushes = new WeakMap<object, Promise<CheckinRetryFlushResult>>();
const retryTimers = new WeakMap<object, ReturnType<typeof setTimeout>>();

function clearRetryTimer(plugin: object): void {
    const timer = retryTimers.get(plugin);
    if (timer !== undefined) {
        clearTimeout(timer);
        retryTimers.delete(plugin);
    }
}

function scheduleRetryFlush(plugin: any, delayMs = RETRY_INITIAL_DELAY_MS): void {
    if (!isUsablePlugin(plugin)) return;
    if (retryTimers.has(plugin)) return;
    try {
        const timer = setTimeout(() => {
            retryTimers.delete(plugin);
            void flushCheckinRetryQueue(plugin).then((res) => {
                if (res.remaining > 0) {
                    scheduleRetryFlush(plugin, Math.min(Math.max(delayMs * 2, RETRY_INITIAL_DELAY_MS), RETRY_MAX_DELAY_MS));
                }
            }).catch(() => undefined);
        }, delayMs);
        (timer as any)?.unref?.();
        retryTimers.set(plugin, timer);
    } catch { /* 环境无定时器时保留持久队列，下次联动时顺带重放 */ }
}

/**
 * 重放持久重试队列：逐条调用打卡桥，成功移出队列，失败累计 attempts 并保留。
 * 同一插件并发调用复用同一进行中的 flush，避免重复提交；队列清空时取消退避定时器。
 */
export function flushCheckinRetryQueue(plugin: any): Promise<CheckinRetryFlushResult> {
    if (!isUsablePlugin(plugin)) return Promise.resolve({ attempted: 0, succeeded: 0, remaining: 0 });
    const existing = inFlightFlushes.get(plugin);
    if (existing) return existing;
    const run = (async (): Promise<CheckinRetryFlushResult> => {
        const events = await withQueueMutationLock(plugin, () => loadCheckinRetryQueue(plugin));
        if (events.length === 0) {
            clearRetryTimer(plugin);
            return { attempted: 0, succeeded: 0, remaining: 0 };
        }
        // attempt 期间不持锁（可能等满桥超时）；先记录本次结果，最后在锁内与队列最新状态合并
        const succeededKeys = new Set<string>();
        const failuresByKey = new Map<string, { attempts: number; lastAttemptAt: string; lastError: string }>();
        let attempted = 0;
        let succeeded = 0;
        for (const event of events) {
            const key = queueKeyOf(event);
            attempted++;
            const res = await attemptLogCheckinEvent(event);
            if (res.ok) {
                succeeded++;
                succeededKeys.add(key);
                continue;
            }
            failuresByKey.set(key, {
                attempts: event.attempts + 1,
                lastAttemptAt: new Date().toISOString(),
                lastError: res.error || "bridge-false",
            });
        }
        const merged = await withQueueMutationLock(plugin, async () => {
            // 锁内重新 load：保留 flush 等待 attempt 期间并发入队的新事件，只移除本次成功项、只更新本次失败项
            const current = await loadCheckinRetryQueue(plugin);
            const next: QueuedCheckinEvent[] = [];
            for (const item of current) {
                const key = queueKeyOf(item);
                if (succeededKeys.has(key)) continue; // 已成功投递：移出队列，过期快照不使其复活
                const failure = failuresByKey.get(key);
                if (failure) {
                    next.push({
                        ...item,
                        attempts: Math.max(item.attempts, failure.attempts),
                        lastAttemptAt: failure.lastAttemptAt,
                        lastError: failure.lastError,
                    });
                } else {
                    next.push(item); // 并发新入队 / 非本次快照项：原样保留
                }
            }
            const trimmedNext = trimCheckinRetryQueue(next);
            const saved = await saveCheckinRetryQueue(plugin, trimmedNext);
            return { next: trimmedNext, saved };
        });
        if (merged.next.length === 0 && merged.saved) clearRetryTimer(plugin);
        else if (merged.next.length > 0 && !retryTimers.has(plugin)) scheduleRetryFlush(plugin);
        return { attempted, succeeded, remaining: merged.next.length };
    })();
    inFlightFlushes.set(plugin, run);
    void run.finally(() => {
        if (inFlightFlushes.get(plugin) === run) inFlightFlushes.delete(plugin);
    }).catch(() => undefined);
    return run;
}

/**
 * 统一打卡联动投递：
 * - 直接调用打卡桥；成功时顺带重放历史积压队列；
 * - 桥返回 false / 抛错 / 超时时把本事件持久化入队并安排退避重试，不再静默丢弃。
 */
export async function deliverCheckinEventSafely(plugin: any, event: CheckinEventPayload): Promise<boolean> {
    const res = await attemptLogCheckinEvent(event);
    if (res.ok) {
        await flushCheckinRetryQueue(plugin).catch(() => undefined);
        return true;
    }
    const queued = await enqueueCheckinEvent(plugin, event);
    if (queued) scheduleRetryFlush(plugin);
    else {
        try {
            console.warn("[LvHome] 打卡联动失败且入队失败:", event.itemId, res.error || "bridge-false");
        } catch { /* ignore */ }
    }
    return false;
}
