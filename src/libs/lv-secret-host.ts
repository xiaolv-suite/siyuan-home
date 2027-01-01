// GENERATED — do not edit. Projected from packages/lv-kit/lv-secret-host.ts by sync-kit --emit-lock.
/**
 * 小驴全生态统一安全秘密宿主服务 (Lv Secret Host · KIT-07/KIT-08 Phase 1)
 *
 * 单一写入口 + 锁内写入前新鲜回读 + 仅合并目标槽位 + POST 后回读校验 + 绝不持久化明文兜底。
 * - 零外部依赖，可直接复制到各插件 libs 目录逐字节同步。
 * - window.__LV_SECRET_HOST_SERVICE__ 为版本化共享实例；不暴露 resolveTier2ApiKey 一类明文读取入口。
 * - 写失败时明确返回 reason/readOnlyFallback；绝不写回 localStorage/配置 JSON。
 */

import { isHostReadOnly } from "./core/lv-host-readonly";
import { trimBoundedLogEntries } from "./core/lv-bounded-log";
import { LV_SHARED_SLOTS, deleteSharedSlot, peekSharedSlot, readLegacyOrSlot, writeSharedSlot } from "./core/lv-shared-slots";

export const LV_SECRET_HOST_PROTOCOL = "lv-secret-host/v1";
export const LV_SECRET_HOST_SERVICE_KEY = "__LV_SECRET_HOST_SERVICE__";
export const LV_SECRET_HOST_WRITE_LOCK = "lv-secret-host-write-v1";
export const LV_SECRET_HOST_DIAGNOSTICS_LIMIT = 100;

/** 统一槽位注册表（单一常量源；新增插件槽位由 installLvSecretHost 的 allowedSlots 声明） */
export const LV_SECRET_SLOTS = Object.freeze({
    AI_TIER2_API_KEY: "lv_ai_secret_tier2_apikey",
    AI_TIER2_FALLBACK_API_KEY: "lv_ai_secret_tier2_fallback_apikey",
    CARDS_ANKI_CLIENT_KEY: "lv_cards_anki_client_key",
    CHECKIN_WEREAD_API_KEY: "lv_checkin_weread_api_key",
    RAIKIRI_GIST_TOKEN: "lv_raikiri_gist_token",
    EXAM_AI_KEY: "lv-exam-ai-key",
});

export const LV_KNOWN_SECRET_SLOTS: readonly string[] = Object.freeze(Object.values(LV_SECRET_SLOTS));

export type SecretWriteReason =
    | "readonly_or_non_admin"
    | "secrets_read_failed"
    | "secret_unverified"
    | "secret_readback_mismatch"
    | "concurrent_modification"
    | "locked_timeout"
    | "invalid_slot"
    | "invalid_value"
    | "invalid_session"
    | "session_required"
    | `http_${number}`
    | `api_code_${string | number}`;

export interface SecretWriteResult {
    ok: boolean;
    persisted: boolean;
    verified?: boolean;
    readOnlyFallback?: boolean;
    reason?: SecretWriteReason;
    slots?: string[];
}

export type SecretPresenceSource = "host" | "session_memory" | "none";

export interface SecretSlotStatus {
    slot: string;
    configured: boolean;
    source: SecretPresenceSource;
}

export interface SecretWriteOptions {
    session?: LvSecretHostSession;
    reason?: string;
    source?: string;
    timeoutMs?: number;
    lockTimeoutMs?: number;
    readOnly?: boolean;
    /** 测试/宿主适配注入；不持久化 */
    fetch?: typeof fetch;
    /** 可关闭本地缓存更新（默认 true） */
    applyLocalCache?: boolean;
    /** 允许诊断中记录的操作来源/用途，不含任何值 */
    purpose?: string;
    /** 可选绑定目标槽位的 allowedHosts；未传保持旧行为/旧字段不动 */
    allowedHosts?: string[];
}

export interface SecretReadOptions {
    plugin?: SecretPluginLike;
}

export interface SecretStatusOptions extends SecretReadOptions {
    session?: LvSecretHostSession;
}

export interface SecretDiagnosticEntry {
    at: number;
    owner: string;
    source?: string;
    reason?: string;
    purpose?: string;
    slots: string[];
    ok: boolean;
    persisted: boolean;
    verified?: boolean;
    failedReason?: string;
}

export interface SecretPluginLike {
    name?: string;
    getSecret?: (slot: string) => unknown;
    saveSecret?: (slot: string, value: string) => unknown;
    setSecret?: (slot: string, value: string) => unknown;
}

export interface LvSecretHostSession {
    readonly owner: string;
    readonly slots: readonly string[];
    saveSlots(updates: Record<string, string>, options?: Omit<SecretWriteOptions, "session">): Promise<SecretWriteResult>;
    /** 会话内读取（优先 plugin.getSecret / 宿主回显快照，其次本会话内存兜底）；返回值绝不写入 window/localStorage。 */
    readSlot(slot: string, options?: SecretReadOptions): string;
    status(slots?: readonly string[]): SecretSlotStatus[];
    /** 迁移失败时的当前页面内存兜底；刷新即丢，不落盘、不写回 localStorage。 */
    rememberSessionSecret(slot: string, value: string): boolean;
    forgetSessionSecret(slot: string): void;
    dispose(): void;
}

export interface LvSecretHostService {
    readonly protocol: string;
    saveHostSecrets(updates: Record<string, string>, options?: SecretWriteOptions): Promise<SecretWriteResult>;
    getHostSecretStatus(slots: readonly string[], options?: SecretStatusOptions): SecretSlotStatus[];
    hasHostSecret(slot: string, options?: SecretStatusOptions): boolean;
    getRecentDiagnostics(): SecretDiagnosticEntry[];
    installSession(owner: string, allowedSlots: readonly string[], plugin?: SecretPluginLike): LvSecretHostSession;
    activeSessionCount(): number;
}

export interface InstallLvSecretHostOptions {
    owner: string;
    plugin?: SecretPluginLike;
    allowedSlots?: readonly string[];
    service?: LvSecretHostService;
}

interface InternalSessionState {
    owner: string;
    allowedSlots: Set<string>;
    plugin?: SecretPluginLike;
    active: boolean;
    token: symbol;
    memory: Map<string, string>;
}

const SESSION_TOKEN = "__lvSecretHostSessionToken__";
const sessionRegistry = new WeakMap<object, InternalSessionState>();

function getGlobalWindow(): any {
    try {
        if (typeof window !== "undefined") return window;
        if (typeof globalThis !== "undefined") return globalThis;
    } catch { /* ignore */ }
    return null;
}

function resolveFetch(options?: { fetch?: typeof fetch }): typeof fetch | null {
    if (options && typeof options.fetch === "function") return options.fetch;
    try {
        const w = getGlobalWindow();
        const native = (w && typeof w.fetch === "function") ? w.fetch : null;
        if (native) return native.bind(w);
        if (typeof fetch === "function") return fetch;
    } catch { /* ignore */ }
    return null;
}

function detectHostReadOnly(): boolean {
    try {
        return isHostReadOnly(getGlobalWindow() ?? undefined);
    } catch { /* ignore */ }
    return false;
}

function normalizeItems(raw: unknown): Array<Record<string, unknown>> {
    if (!Array.isArray(raw)) return [];
    return raw
        .filter((it): it is Record<string, unknown> => Boolean(it && typeof it === "object" && !Array.isArray(it)))
        .map((it) => ({ ...it }));
}

function itemName(it: Record<string, unknown>): string {
    const n = it?.name ?? it?.key;
    return typeof n === "string" ? n : String(n ?? "");
}

function normalizeAllowedHosts(raw: unknown): string[] | null {
    if (!Array.isArray(raw) || raw.length < 1 || raw.length > 8) return null;
    const list = raw.map((v) => (typeof v === "string" ? v.trim().toLowerCase() : ""));
    return list.every((h) => !h.includes("..") && /^(?:[a-z0-9.-]{1,253}|\[[0-9a-f:]+\])$/.test(h)) ? list : null;
}

function mergeTargetSlots(freshItems: Array<Record<string, unknown>>, updates: Record<string, string>, allowedHosts?: string[]): Array<Record<string, unknown>> {
    const targetSlots = Object.keys(updates);
    let result = freshItems.map((it) => ({ ...it }));
    for (const slot of targetSlots) {
        const rawValue = updates[slot];
        const deleting = String(rawValue).trim() === "";
        const matches = result.filter((it) => itemName(it) === slot);
        if (deleting) {
            result = result.filter((it) => itemName(it) !== slot);
            continue;
        }
        if (matches.length > 0) {
            let replaced = false;
            const next: Array<Record<string, unknown>> = [];
            for (const it of result) {
                if (itemName(it) !== slot) {
                    next.push(it);
                    continue;
                }
                if (replaced) continue; // 防御性去重：同名旧槽只保留一份
                replaced = true;
                const updated: Record<string, unknown> = { ...it, value: rawValue, ...(allowedHosts ? { allowedHosts } : {}) };
                if (!("name" in it) && "key" in it) {
                    updated.key = slot;
                } else {
                    updated.name = slot;
                }
                next.push(updated);
            }
            result = next;
        } else {
            result.push({ name: slot, value: rawValue, ...(allowedHosts ? { allowedHosts } : {}) });
        }
    }
    return result;
}

function stableStringify(value: unknown): string {
    if (value === null || typeof value !== "object") return JSON.stringify(value);
    if (Array.isArray(value)) return `[${value.map((v) => stableStringify(v)).join(",")}]`;
    const obj = value as Record<string, unknown>;
    const keys = Object.keys(obj).sort();
    return `{${keys.map((k) => `${JSON.stringify(k)}:${stableStringify(obj[k])}`).join(",")}}`;
}

function nonTargetSlotsUnchanged(
    before: Array<Record<string, unknown>>,
    after: Array<Record<string, unknown>>,
    targetSlots: readonly string[]
): boolean {
    const targetSet = new Set(targetSlots);
    const canon = (items: Array<Record<string, unknown>>) => {
        const list = items
            .filter((it) => !targetSet.has(itemName(it)))
            .map((it) => ({ name: itemName(it), item: it }));
        list.sort((a, b) => {
            const an = stableStringify(a);
            const bn = stableStringify(b);
            return an < bn ? -1 : an > bn ? 1 : 0;
        });
        return stableStringify(list);
    };
    return canon(before) === canon(after);
}

function verifyTargetSlots(
    readbackItems: Array<Record<string, unknown>>,
    updates: Record<string, string>,
    allowedHosts?: string[]
): SecretWriteReason | null {
    for (const [slot, rawValue] of Object.entries(updates)) {
        const expected = String(rawValue);
        const matches = readbackItems.filter((it) => itemName(it) === slot);
        if (expected.trim() === "") {
            if (matches.length !== 0) return "secret_readback_mismatch";
            continue;
        }
        if (matches.length !== 1) return "secret_readback_mismatch";
        if (String(matches[0]?.value ?? "") !== expected) return "secret_readback_mismatch";
        if (allowedHosts && stableStringify(matches[0]?.allowedHosts) !== stableStringify(allowedHosts)) return "secret_readback_mismatch";
    }
    return null;
}

function extractConfItems(json: any): Array<Record<string, unknown>> | null {
    const candidates = [
        json?.data?.conf?.secrets?.items,
        json?.data?.secrets?.items,
        json?.data?.conf?.secrets,
        json?.data?.items,
    ];
    for (const c of candidates) {
        if (Array.isArray(c)) return normalizeItems(c);
    }
    return null;
}

async function fetchWithTimeout(fetchFn: typeof fetch, url: string, init: RequestInit, timeoutMs: number): Promise<Response> {
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
        const race = [
            Promise.resolve().then(() => fetchFn(url, { ...init, ...(controller ? { signal: controller.signal } : {}) })),
            new Promise<never>((_, reject) => {
                timer = setTimeout(() => {
                    try { controller?.abort(); } catch { /* ignore */ }
                    reject(new Error("fetch_timeout"));
                }, Math.max(50, timeoutMs));
            }),
        ] as const;
        return await Promise.race(race);
    } finally {
        if (timer !== undefined) clearTimeout(timer);
    }
}

async function readFreshSecrets(
    fetchFn: typeof fetch,
    timeoutMs: number
): Promise<{ ok: true; items: Array<Record<string, unknown>> } | { ok: false; reason: SecretWriteReason; readOnly?: boolean }> {
    try {
        const res = await fetchWithTimeout(
            fetchFn,
            "/api/system/getConf",
            { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" },
            timeoutMs
        );
        if (res.status === 401 || res.status === 403) return { ok: false, reason: "readonly_or_non_admin", readOnly: true };
        if (!res.ok) return { ok: false, reason: "secrets_read_failed" };
        let json: any;
        try { json = await res.json(); } catch { return { ok: false, reason: "secrets_read_failed" }; }
        if (!json || (json.code !== undefined && json.code !== 0)) return { ok: false, reason: "secrets_read_failed" };
        const items = extractConfItems(json);
        if (!items) return { ok: false, reason: "secrets_read_failed" };
        return { ok: true, items };
    } catch {
        return { ok: false, reason: "secrets_read_failed" };
    }
}

async function postSetSecrets(
    fetchFn: typeof fetch,
    items: Array<Record<string, unknown>>,
    timeoutMs: number
): Promise<
    | { ok: true; responseItems?: Array<Record<string, unknown>> }
    | { ok: false; reason: SecretWriteReason; readOnly?: boolean }
> {
    try {
        const res = await fetchWithTimeout(
            fetchFn,
            "/api/setting/setSecrets",
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ items }),
            },
            timeoutMs
        );
        if (res.status === 401 || res.status === 403) return { ok: false, reason: "readonly_or_non_admin", readOnly: true };
        if (!res.ok) return { ok: false, reason: `http_${res.status}` };
        let json: any = null;
        try { json = await res.json(); } catch { json = null; }
        if (!json || (json.code !== undefined && json.code !== 0)) {
            const code = json?.code;
            if (code === 401 || code === 403) return { ok: false, reason: "readonly_or_non_admin", readOnly: true };
            return { ok: false, reason: `api_code_${code === undefined || code === null ? "unknown" : String(code)}` };
        }
        const responseItems = Array.isArray(json?.data?.items)
            ? normalizeItems(json.data.items)
            : (Array.isArray(json?.data?.secrets?.items) ? normalizeItems(json.data.secrets.items) : undefined);
        return { ok: true, ...(responseItems ? { responseItems } : {}) };
    } catch {
        return { ok: false, reason: "secret_unverified" };
    }
}

function secretDiagnosticsRing(w: any, create: boolean): SecretDiagnosticEntry[] | null {
    if (!w) return null;
    const slot = LV_SHARED_SLOTS.secretHostDiagnostics;
    const legacyKey = "__LV_SECRET_HOST_DIAGNOSTICS__";
    const existing = readLegacyOrSlot<SecretDiagnosticEntry[]>(w, slot, legacyKey);
    const ring = Array.isArray(existing) ? existing : (create ? [] : null);
    if (ring && peekSharedSlot(w, slot) === undefined) {
        writeSharedSlot(w, slot, ring, { ownerId: "lv-secret-host", version: 1, legacyKey, mirror: true });
    }
    return ring;
}

function readSecretWriteQueue(w: any): Promise<unknown> | undefined {
    if (!w) return undefined;
    const q = readLegacyOrSlot<Promise<unknown>>(w, LV_SHARED_SLOTS.secretHostWriteQueue, "__LV_SECRET_HOST_WRITE_QUEUE__");
    return q && typeof (q as any).then === "function" ? q : undefined;
}

function setSecretWriteQueue(w: any, q: Promise<unknown>): void {
    if (!w) return;
    writeSharedSlot(w, LV_SHARED_SLOTS.secretHostWriteQueue, q, {
        ownerId: "lv-secret-host",
        version: 1,
        legacyKey: "__LV_SECRET_HOST_WRITE_QUEUE__",
        mirror: true,
    });
}

function clearSecretWriteQueue(w: any, q: Promise<unknown>): void {
    if (!w) return;
    if (readSecretWriteQueue(w) === q) {
        deleteSharedSlot(w, LV_SHARED_SLOTS.secretHostWriteQueue, {
            force: true,
            legacyKey: "__LV_SECRET_HOST_WRITE_QUEUE__",
            mirrorDelete: true,
        });
    }
}

function pushDiagnostic(entry: SecretDiagnosticEntry): void {
    try {
        const w = getGlobalWindow();
        if (!w) return;
        const ring = secretDiagnosticsRing(w, true);
        if (!ring) return;
        ring.push(entry);
        // 原地回写保持共享 slot 数组引用；按 at 排序保留最新上限条。
        ring.splice(0, ring.length, ...trimBoundedLogEntries(ring, {
            maxEntries: LV_SECRET_HOST_DIAGNOSTICS_LIMIT,
            timestampKeys: ["at"],
        }));
        try {
            if (typeof w.dispatchEvent === "function") {
                const Evt = typeof CustomEvent === "function" ? CustomEvent : null;
                w.dispatchEvent(Evt ? new Evt("lv:secret-host-write", { detail: entry }) : { type: "lv:secret-host-write", detail: entry });
            }
        } catch { /* ignore */ }
    } catch { /* ignore */ }
}

async function runWithExclusiveLock<T>(
    task: () => Promise<T>,
    lockTimeoutMs: number
): Promise<{ value?: T; timedOut?: boolean }> {
    const w = getGlobalWindow();
    const nav = w?.navigator;
    if (nav && nav.locks && typeof nav.locks.request === "function") {
        let timedOut = false;
        let resolveAcquired!: () => void;
        let rejectAcquired!: (error: unknown) => void;
        const acquiredOrFailed = new Promise<void>((resolve, reject) => {
            resolveAcquired = resolve;
            rejectAcquired = reject;
        });
        const lockPromise = Promise.resolve(nav.locks.request(LV_SECRET_HOST_WRITE_LOCK, async () => {
            if (timedOut) return undefined as unknown as T;
            resolveAcquired();
            return await task();
        }));
        const swallowLockError = (): undefined => undefined;
        // 若锁获取本身失败，立即让等待方感知；同时抑制超时后才发生的 late rejection。
        lockPromise.catch((error: unknown) => {
            try { rejectAcquired(error); } catch { /* ignore */ }
        });
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
            await Promise.race([
                acquiredOrFailed,
                new Promise<never>((_, reject) => {
                    timer = setTimeout(() => { timedOut = true; reject(new Error("locked_timeout")); }, lockTimeoutMs);
                }),
            ]);
        } catch (error) {
            if (timedOut || (error instanceof Error && error.message === "locked_timeout")) {
                lockPromise.catch(swallowLockError);
                return { timedOut: true };
            }
            throw error;
        } finally {
            if (timer !== undefined) clearTimeout(timer);
        }
        // KIT-08 返工：lockTimeoutMs 只限制「获取锁」等待，拿到锁后 task 执行不再被它中止；
        // task 内每次 fetch 自带 timeoutMs，总耗时超时不产生「返回超时但后台仍落盘」的假失败。
        const value = await lockPromise;
        return { value };
    }

    // 无 Web Locks：同源同窗口共享 Promise 队列（跨 bundle 同 window 单例）；跨页面竞态由回读校验兜底。
    const holder = w || {};
    const prev: Promise<unknown> = (w ? readSecretWriteQueue(w) : undefined)
        || (holder.__LV_SECRET_HOST_WRITE_QUEUE__ && typeof holder.__LV_SECRET_HOST_WRITE_QUEUE__.then === "function"
            ? holder.__LV_SECRET_HOST_WRITE_QUEUE__
            : Promise.resolve());
    let releaseGate!: () => void;
    const gate = new Promise<void>((resolve) => { releaseGate = resolve; });
    const swallowPredecessor = (): undefined => undefined;
    const queued = prev.catch(swallowPredecessor).then(() => gate);
    if (w) setSecretWriteQueue(w, queued);
    else try { holder.__LV_SECRET_HOST_WRITE_QUEUE__ = queued; } catch { /* ignore */ }

    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
        await Promise.race([
            Promise.resolve(prev).catch(swallowPredecessor),
            new Promise<never>((_, reject) => {
                timer = setTimeout(() => reject(new Error("locked_timeout")), lockTimeoutMs);
            }),
        ]);
    } catch (error) {
        try { releaseGate(); } catch { /* ignore */ }
        if (w) clearSecretWriteQueue(w, queued);
        else if (holder.__LV_SECRET_HOST_WRITE_QUEUE__ === queued) {
            try { delete holder.__LV_SECRET_HOST_WRITE_QUEUE__; } catch { /* ignore */ }
        }
        if (error instanceof Error && error.message === "locked_timeout") return { timedOut: true };
        throw error;
    } finally {
        if (timer !== undefined) clearTimeout(timer);
    }

    try {
        return { value: await task() };
    } finally {
        try { releaseGate(); } catch { /* ignore */ }
        if (w) clearSecretWriteQueue(w, queued);
        else if (holder.__LV_SECRET_HOST_WRITE_QUEUE__ === queued) {
            try { delete holder.__LV_SECRET_HOST_WRITE_QUEUE__; } catch { /* ignore */ }
        }
    }
}

function readHostSnapshotValue(slot: string): string {
    try {
        const w = getGlobalWindow();
        const items = w?.siyuan?.config?.secrets?.items;
        if (Array.isArray(items)) {
            const hit = items.find((it: any) => it && (it.name === slot || it.key === slot));
            if (hit && typeof hit.value === "string" && hit.value.length > 0) return hit.value;
        }
    } catch { /* ignore */ }
    return "";
}

function pluginSecretReader(plugin: unknown): ((slot: string) => string) | null {
    if (!plugin || typeof plugin !== "object") return null;
    const p = plugin as SecretPluginLike;
    if (typeof p.getSecret !== "function") return null;
    return (slot: string) => {
        try {
            const v = p.getSecret!(slot);
            return typeof v === "string" ? v : (v === undefined || v === null ? "" : String(v));
        } catch {
            return "";
        }
    };
}

function updateLocalHostCache(items: Array<Record<string, unknown>>): void {
    try {
        const w = getGlobalWindow();
        const sy = w?.siyuan;
        if (!sy) return;
        if (!sy.config) sy.config = {};
        if (!sy.config.secrets || typeof sy.config.secrets !== "object") sy.config.secrets = {};
        sy.config.secrets.items = items.map((it) => ({ ...it }));
    } catch { /* ignore */ }
}

function getSessionState(session: unknown): InternalSessionState | null {
    if (!session || typeof session !== "object") return null;
    const token = (session as any)[SESSION_TOKEN];
    if (!token) return null;
    return sessionRegistry.get(session) || null;
}

function createService(): LvSecretHostService {
    const sessions = new Set<InternalSessionState>();

    function resolveActiveSession(session: unknown): InternalSessionState | null {
        const state = getSessionState(session);
        if (!state || !state.active || !sessions.has(state)) return null;
        return state;
    }

    function readSlotForState(state: InternalSessionState, slot: string, options?: SecretReadOptions): string {
        if (!state.active || !state.allowedSlots.has(slot)) return "";
        const pluginReader = pluginSecretReader(options?.plugin || state.plugin);
        if (pluginReader) {
            const v = pluginReader(slot);
            if (v) return v;
        }
        const hostVal = readHostSnapshotValue(slot);
        if (hostVal) return hostVal;
        const mem = state.memory.get(slot);
        return typeof mem === "string" ? mem : "";
    }

    function statusForSlot(state: InternalSessionState | null, slot: string, options?: SecretStatusOptions): SecretSlotStatus {
        if (state && !state.allowedSlots.has(slot)) return { slot, configured: false, source: "none" };
        const pluginReader = pluginSecretReader(options?.plugin || state?.plugin);
        if (pluginReader && pluginReader(slot)) return { slot, configured: true, source: "host" };
        if (readHostSnapshotValue(slot)) return { slot, configured: true, source: "host" };
        if (state && state.active && state.memory.has(slot) && String(state.memory.get(slot) || "").length > 0) {
            return { slot, configured: true, source: "session_memory" };
        }
        return { slot, configured: false, source: "none" };
    }

    const service: LvSecretHostService = {
        protocol: LV_SECRET_HOST_PROTOCOL,

        async saveHostSecrets(updates: Record<string, string>, options: SecretWriteOptions = {}): Promise<SecretWriteResult> {
            const state = resolveActiveSession(options.session);
            const slots = updates && typeof updates === "object" && !Array.isArray(updates) ? Object.keys(updates) : [];
            const owner = state?.owner || "anonymous";
            const diagBase: Omit<SecretDiagnosticEntry, "ok" | "persisted"> = {
                at: Date.now(),
                owner,
                ...(options.source ? { source: options.source } : {}),
                ...(options.reason ? { reason: options.reason } : {}),
                ...(options.purpose ? { purpose: options.purpose } : {}),
                slots: slots.slice(),
            };
            const finish = (result: SecretWriteResult): SecretWriteResult => {
                pushDiagnostic({
                    ...diagBase,
                    ok: result.ok,
                    persisted: result.persisted,
                    ...(result.verified !== undefined ? { verified: result.verified } : {}),
                    ...(result.reason ? { failedReason: result.reason } : {}),
                });
                return result;
            };

            if (!options.session) {
                return finish({ ok: false, persisted: false, reason: "session_required" });
            }
            if (!state) {
                return finish({ ok: false, persisted: false, reason: "invalid_session" });
            }
            if (!updates || typeof updates !== "object" || Array.isArray(updates)) {
                return finish({ ok: false, persisted: false, reason: "invalid_value" });
            }
            const allowedHosts = options.allowedHosts === undefined ? undefined : normalizeAllowedHosts(options.allowedHosts);
            if (allowedHosts === null) return finish({ ok: false, persisted: false, reason: "invalid_value", slots });
            for (const slot of slots) {
                if (typeof slot !== "string" || !slot || !state.allowedSlots.has(slot)) {
                    return finish({ ok: false, persisted: false, reason: "invalid_slot", slots: [String(slot)] });
                }
                if (typeof updates[slot] !== "string") {
                    return finish({ ok: false, persisted: false, reason: "invalid_value", slots: [slot] });
                }
            }
            if (slots.length === 0) {
                return finish({ ok: true, persisted: false, verified: true, slots: [] });
            }
            if (options.readOnly === true || detectHostReadOnly()) {
                return finish({ ok: false, persisted: false, readOnlyFallback: true, reason: "readonly_or_non_admin", slots });
            }
            const fetchFn = resolveFetch(options);
            if (!fetchFn) {
                return finish({ ok: false, persisted: false, reason: "secrets_read_failed", slots });
            }
            const timeoutMs = Number.isFinite(Number(options.timeoutMs)) ? Math.max(50, Number(options.timeoutMs)) : 10000;
            const lockTimeoutMs = Number.isFinite(Number(options.lockTimeoutMs)) ? Math.max(50, Number(options.lockTimeoutMs)) : 12000;

            let outcome: { value?: SecretWriteResult; timedOut?: boolean };
            try {
                outcome = await runWithExclusiveLock(async (): Promise<SecretWriteResult> => {
                    const fresh = await readFreshSecrets(fetchFn, timeoutMs);
                    if (!fresh.ok) {
                        const freshErr = fresh as { reason?: SecretWriteReason; readOnly?: boolean };
                        return { ok: false, persisted: false, reason: freshErr.reason || "secrets_read_failed", ...(freshErr.readOnly ? { readOnlyFallback: true } : {}), slots };
                    }
                    const nextItems = mergeTargetSlots((fresh as { items: Array<Record<string, unknown>> }).items, updates, allowedHosts);
                    const post = await postSetSecrets(fetchFn, nextItems, timeoutMs);
                    if (!post.ok) {
                        const postErr = post as { reason?: SecretWriteReason; readOnly?: boolean };
                        return { ok: false, persisted: false, reason: postErr.reason || "secret_unverified", ...(postErr.readOnly ? { readOnlyFallback: true } : {}), slots };
                    }
                    let readbackItems: Array<Record<string, unknown>> | null = (post as { responseItems?: Array<Record<string, unknown>> }).responseItems || null;
                    if (!readbackItems) {
                        const verifyRead = await readFreshSecrets(fetchFn, timeoutMs);
                        if (!verifyRead.ok) return { ok: false, persisted: false, reason: "secret_unverified", slots };
                        readbackItems = (verifyRead as { items: Array<Record<string, unknown>> }).items;
                    }
                    const targetError = verifyTargetSlots(readbackItems, updates, allowedHosts);
                    if (targetError) {
                        return { ok: false, persisted: false, reason: targetError, verified: false, slots };
                    }
                    if (!nonTargetSlotsUnchanged((fresh as { items: Array<Record<string, unknown>> }).items, readbackItems, slots)) {
                        return { ok: false, persisted: false, reason: "concurrent_modification", verified: false, slots };
                    }
                    if (options.applyLocalCache !== false) updateLocalHostCache(readbackItems);
                    for (const slot of slots) {
                        const nextValue = String(updates[slot] ?? "");
                        if (nextValue.trim() === "") state.memory.delete(slot);
                        else state.memory.set(slot, nextValue);
                    }
                    return { ok: true, persisted: true, verified: true, slots };
                }, lockTimeoutMs);
            } catch {
                return finish({ ok: false, persisted: false, reason: "secret_unverified", slots });
            }
            if (outcome.timedOut) {
                return finish({ ok: false, persisted: false, reason: "locked_timeout", slots });
            }
            return finish(outcome.value || { ok: false, persisted: false, reason: "secret_unverified", slots });
        },

        getHostSecretStatus(slots: readonly string[], options: SecretStatusOptions = {}): SecretSlotStatus[] {
            const state = options.session ? resolveActiveSession(options.session) : null;
            const list = Array.isArray(slots) ? slots : [];
            return list.map((slot) => statusForSlot(state, String(slot), options));
        },

        hasHostSecret(slot: string, options: SecretStatusOptions = {}): boolean {
            return this.getHostSecretStatus([slot], options)[0]?.configured === true;
        },

        getRecentDiagnostics(): SecretDiagnosticEntry[] {
            try {
                const w = getGlobalWindow();
                const arr = secretDiagnosticsRing(w, false);
                return Array.isArray(arr) ? arr.map((e: SecretDiagnosticEntry) => ({ ...e, slots: Array.isArray(e.slots) ? e.slots.slice() : [] })) : [];
            } catch {
                return [];
            }
        },

        installSession(owner: string, allowedSlots: readonly string[], plugin?: SecretPluginLike): LvSecretHostSession {
            const ownerId = String(owner || "anonymous");
            const allowed = new Set<string>((Array.isArray(allowedSlots) ? allowedSlots : []).filter((s): s is string => typeof s === "string" && s.length > 0));
            const state: InternalSessionState = {
                owner: ownerId,
                allowedSlots: allowed,
                plugin,
                active: true,
                token: Symbol("lv-secret-host-session"),
                memory: new Map<string, string>(),
            };
            sessions.add(state);
            const session: LvSecretHostSession = {
                owner: ownerId,
                slots: Object.freeze(Array.from(allowed)),
                saveSlots(updates, opts = {}) {
                    return service.saveHostSecrets(updates, { ...opts, session });
                },
                readSlot(slot, opts) {
                    return readSlotForState(state, String(slot || ""), opts);
                },
                status(slots) {
                    const list = Array.isArray(slots) ? slots : Array.from(allowed);
                    if (!state.active) return list.map((slot) => ({ slot: String(slot), configured: false, source: "none" as const }));
                    return list.filter((slot) => allowed.has(String(slot))).map((slot) => statusForSlot(state, String(slot)));
                },
                rememberSessionSecret(slot, value) {
                    if (!state.active || !allowed.has(slot) || typeof value !== "string" || value.length === 0) return false;
                    state.memory.set(slot, value);
                    return true;
                },
                forgetSessionSecret(slot) {
                    if (!allowed.has(slot)) return;
                    state.memory.delete(slot);
                },
                dispose() {
                    if (!state.active) return;
                    state.active = false;
                    state.memory.clear();
                    sessions.delete(state);
                },
            };
            try { Object.defineProperty(session, SESSION_TOKEN, { value: state.token, enumerable: false }); } catch { /* ignore */ }
            sessionRegistry.set(session, state);
            return session;
        },

        activeSessionCount(): number {
            return sessions.size;
        },
    };
    return service;
}

/** 获取/创建 window 共享单例（无 window 时退化为模块内单例）。 */
export function getLvSecretHostService(): LvSecretHostService {
    const w = getGlobalWindow();
    if (w) {
        try {
            const existing = w[LV_SECRET_HOST_SERVICE_KEY];
            if (existing && existing.protocol === LV_SECRET_HOST_PROTOCOL && typeof existing.saveHostSecrets === "function") {
                return existing as LvSecretHostService;
            }
            const created = createService();
            w[LV_SECRET_HOST_SERVICE_KEY] = created;
            return created;
        } catch { /* ignore */ }
    }
    if (!moduleScopedService) moduleScopedService = createService();
    return moduleScopedService;
}

let moduleScopedService: LvSecretHostService | null = null;

/** 安装一个插件秘密宿主会话；会话是唯一能力对象，不把 raw getter/writer 挂到 window。 */
export function installLvSecretHost(options: InstallLvSecretHostOptions): LvSecretHostSession {
    const owner = String(options?.owner || "").trim();
    if (!owner) throw new Error("[LvSecretHost] owner is required");
    const service = options.service || getLvSecretHostService();
    const allowed = options.allowedSlots !== undefined
        ? options.allowedSlots
        : LV_KNOWN_SECRET_SLOTS;
    return service.installSession(owner, allowed, options.plugin);
}

export function getRecentSecretHostDiagnostics(): SecretDiagnosticEntry[] {
    return getLvSecretHostService().getRecentDiagnostics();
}

export function clearSecretHostDiagnostics(): void {
    try {
        const w = getGlobalWindow();
        if (!w) return;
        const ring = secretDiagnosticsRing(w, false);
        if (ring) ring.length = 0;
        else secretDiagnosticsRing(w, true);
    } catch { /* ignore */ }
}

/** 测试用隔离服务实例（不写入 window 单例）。 */
export function createLvSecretHostServiceForTesting(): LvSecretHostService {
    return createService();
}
