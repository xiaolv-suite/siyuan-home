/**
 * 快刷打卡联动持久重试队列（HM-A-11）。
 *
 * 打卡桥（logCheckinEventSafely）未就绪/超时/抛错时返回 false 或异常，旧实现把结果丢弃导致
 * “管家记了账、打卡缺记录”。本模块把事件持久化到插件数据文件，按稳定 externalRef 去重，
 * 并支持显式 flush / 成功联动时顺带重放 / 指数退避定时重试。
 */
import { loadDataSafe } from "./settings";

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
const RETRY_INITIAL_DELAY_MS = 4000;
const RETRY_MAX_DELAY_MS = 60000;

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
        return events;
    } catch {
        return [];
    }
}

async function saveCheckinRetryQueue(plugin: any, events: QueuedCheckinEvent[]): Promise<boolean> {
    if (typeof plugin?.saveData !== "function") return false;
    const payload: StoredQueue = { version: 1, events };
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
        const { logCheckinEventSafely } = await import("@/libs/ecosystem-bridge-kit");
        const { getHomeBridgeCallerProof } = await import("@/core/bridge-caller-proof");
        const result: any = await logCheckinEventSafely({
            itemId: event.itemId,
            ...(event.value !== undefined ? { value: event.value } : {}),
            ...(event.unit !== undefined ? { unit: event.unit } : {}),
            externalRef: event.externalRef,
            ...(event.note !== undefined ? { note: event.note } : {}),
            ...(event.occurredAt !== undefined ? { occurredAt: event.occurredAt } : {}),
            callerProof: getHomeBridgeCallerProof(),
        });
        if (result) return { ok: true };
        return { ok: false, error: "bridge-false" };
    } catch (err) {
        return { ok: false, error: err instanceof Error ? err.message : String(err) };
    }
}

export async function enqueueCheckinEvent(plugin: any, event: CheckinEventPayload): Promise<boolean> {
    if (!isUsablePlugin(plugin)) return false;
    const normalized = normalizeQueuedEvent({ ...event, enqueuedAt: new Date().toISOString(), attempts: 0 });
    if (!normalized) return false;
    const events = await loadCheckinRetryQueue(plugin);
    const key = queueKeyOf(normalized);
    if (events.some((e) => queueKeyOf(e) === key)) return true;
    events.push(normalized);
    while (events.length > MAX_QUEUE_EVENTS) events.shift();
    return await saveCheckinRetryQueue(plugin, events);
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
        const events = await loadCheckinRetryQueue(plugin);
        if (events.length === 0) {
            clearRetryTimer(plugin);
            return { attempted: 0, succeeded: 0, remaining: 0 };
        }
        const remaining: QueuedCheckinEvent[] = [];
        let attempted = 0;
        let succeeded = 0;
        for (const event of events) {
            attempted++;
            const res = await attemptLogCheckinEvent(event);
            if (res.ok) {
                succeeded++;
                continue;
            }
            remaining.push({
                ...event,
                attempts: event.attempts + 1,
                lastAttemptAt: new Date().toISOString(),
                lastError: res.error || "bridge-false",
            });
        }
        const saved = await saveCheckinRetryQueue(plugin, remaining);
        if (remaining.length === 0 && saved) clearRetryTimer(plugin);
        return { attempted, succeeded, remaining: remaining.length };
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
