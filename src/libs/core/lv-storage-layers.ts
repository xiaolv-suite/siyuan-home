// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-storage-layers.ts by sync-kit --emit-lock.
/**
 * 插件作用域 L0a / L0b 存储分层原语（T-W2-15）
 *
 * - L0a：`localStorage` 小型缓存层（默认 ≤50KB），带 LRU 淘汰与全链路 try/catch；
 * - L0b：`IndexedDB` 中大型缓存层（默认 ≤20MB），同样带 LRU 淘汰；IndexedDB 不可用、
 *   打开失败或运行期异常时自动降级到内存 Map 实现（同样执行配额与 LRU）。
 *
 * 所有键按 pluginId 作用域隔离（`lv:<pluginId>:l0a:` / `lv:<pluginId>:l0b`），
 * 纯 TS、无 Node 依赖；可注入 storage / indexedDB / maxBytes / now 以便单测。
 */

export const L0A_MAX_BYTES = 50 * 1024;
export const L0B_MAX_BYTES = 20 * 1024 * 1024;
export const L0A_PREFIX = "lv:";
const META_SUFFIX = ":__meta__";
const ITEM_SUFFIX = ":item:";
const IDB_STORE = "kv";

export function utf8ByteLength(text: string): number {
    let bytes = 0;
    const value = String(text ?? "");
    for (let i = 0; i < value.length; i++) {
        const code = value.charCodeAt(i);
        if (code < 0x80) bytes += 1;
        else if (code < 0x800) bytes += 2;
        else if (code >= 0xd800 && code <= 0xdbff && i + 1 < value.length) {
            const next = value.charCodeAt(i + 1);
            if (next >= 0xdc00 && next <= 0xdfff) {
                bytes += 4;
                i += 1;
            } else {
                bytes += 3;
            }
        } else {
            bytes += 3;
        }
    }
    return bytes;
}

function normalizeScope(pluginId: unknown): string {
    const scope = String(pluginId ?? "").trim();
    if (!scope) throw new TypeError("pluginId is required for plugin-scoped storage");
    return scope;
}

function normalizeLimit(raw: unknown, fallback: number): number {
    const n = Number(raw);
    if (!Number.isFinite(n) || n <= 0) return fallback;
    return Math.max(1, Math.floor(n));
}

/* ============================================================================
 * L0a：localStorage ≤50KB LRU + try/catch
 * ========================================================================== */

export interface L0aStorageLike {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
    removeItem(key: string): void;
}

export interface L0aEntryMeta {
    key: string;
    bytes: number;
    at: number;
}

export interface L0aSetResult {
    ok: boolean;
    bytes: number;
    evicted: string[];
    reason?: "too_large" | "quota" | "serialize";
}

export interface L0aOptions {
    pluginId: string;
    storage?: L0aStorageLike | null;
    maxBytes?: number;
    now?: () => number;
}

export interface L0aStorageLayer {
    readonly pluginId: string;
    readonly maxBytes: number;
    get<T = unknown>(key: string): T | null;
    set(key: string, value: unknown): L0aSetResult;
    remove(key: string): void;
    clear(): void;
    keys(): string[];
    usageBytes(): number;
}

function createMemoryStorage(): L0aStorageLike {
    const map = new Map<string, string>();
    return {
        getItem: (key) => (map.has(key) ? map.get(key)! : null),
        setItem: (key, value) => { map.set(key, value); },
        removeItem: (key) => { map.delete(key); },
    };
}

function resolveLocalStorage(storage: L0aStorageLike | null | undefined): L0aStorageLike {
    if (storage === null) return createMemoryStorage();
    if (storage) return storage;
    try {
        const g = globalThis as unknown as { localStorage?: L0aStorageLike };
        if (g.localStorage && typeof g.localStorage.getItem === "function" && typeof g.localStorage.setItem === "function") return g.localStorage;
    } catch { /* ignore */ }
    try {
        const w = (globalThis as unknown as { window?: { localStorage?: L0aStorageLike } }).window;
        if (w && w.localStorage && typeof w.localStorage.getItem === "function") return w.localStorage;
    } catch { /* ignore */ }
    return createMemoryStorage();
}

export function createL0aStorage(options: L0aOptions): L0aStorageLayer {
    const pluginId = normalizeScope(options?.pluginId);
    const maxBytes = normalizeLimit(options?.maxBytes, L0A_MAX_BYTES);
    const storage = resolveLocalStorage(options?.storage);
    const prefix = `${L0A_PREFIX}${pluginId}:l0a`;
    const metaKey = `${prefix}${META_SUFFIX}`;
    const itemKey = (key: string) => `${prefix}${ITEM_SUFFIX}${key}`;
    const now = typeof options?.now === "function" ? options.now : () => Date.now();
    let tick = 0;

    const nextAt = () => {
        tick += 1;
        const base = Number(now());
        return (Number.isFinite(base) ? base : 0) * 1000 + (tick % 1000);
    };

    const readMeta = (): L0aEntryMeta[] => {
        try {
            const raw = storage.getItem(metaKey);
            if (!raw) return [];
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return [];
            return parsed
                .filter((item) => item && typeof item === "object" && typeof item.key === "string")
                .map((item) => ({
                    key: String(item.key),
                    bytes: Math.max(0, Number(item.bytes) || 0),
                    at: Number(item.at) || 0,
                }));
        } catch {
            return [];
        }
    };

    const writeMeta = (entries: L0aEntryMeta[]) => {
        try {
            if (!entries.length) {
                storage.removeItem(metaKey);
                return true;
            }
            storage.setItem(metaKey, JSON.stringify(entries));
            return true;
        } catch {
            return false;
        }
    };

    const totalBytes = (entries: L0aEntryMeta[]) => entries.reduce((sum, entry) => sum + Math.max(0, entry.bytes), 0);

    const removeKey = (key: string, entries?: L0aEntryMeta[]): L0aEntryMeta[] => {
        const list = entries || readMeta();
        try { storage.removeItem(itemKey(key)); } catch { /* ignore */ }
        const next = list.filter((entry) => entry.key !== key);
        writeMeta(next);
        return next;
    };

    const get = <T = unknown>(key: string): T | null => {
        const k = String(key ?? "");
        if (!k) return null;
        try {
            const raw = storage.getItem(itemKey(k));
            if (raw === null || raw === undefined) return null;
            const value = JSON.parse(raw) as T;
            const entries = readMeta();
            const found = entries.find((entry) => entry.key === k);
            if (found) {
                found.at = nextAt();
                writeMeta(entries);
            }
            return value;
        } catch {
            return null;
        }
    };

    const evictOldest = (entries: L0aEntryMeta[], protectedKey: string): { entries: L0aEntryMeta[]; removed: string | null } => {
        const candidates = entries
            .filter((entry) => entry.key !== protectedKey)
            .sort((a, b) => (a.at || 0) - (b.at || 0));
        const oldest = candidates[0];
        if (!oldest) return { entries, removed: null };
        try { storage.removeItem(itemKey(oldest.key)); } catch { /* ignore */ }
        return { entries: entries.filter((entry) => entry.key !== oldest.key), removed: oldest.key };
    };

    const set = (key: string, value: unknown): L0aSetResult => {
        const k = String(key ?? "");
        if (!k) return { ok: false, bytes: 0, evicted: [], reason: "serialize" };
        let serialized: string;
        try {
            const out = JSON.stringify(value === undefined ? null : value);
            if (typeof out !== "string") return { ok: false, bytes: 0, evicted: [], reason: "serialize" };
            serialized = out;
        } catch {
            return { ok: false, bytes: 0, evicted: [], reason: "serialize" };
        }
        const bytes = utf8ByteLength(serialized);
        if (bytes > maxBytes) return { ok: false, bytes, evicted: [], reason: "too_large" };

        const evicted: string[] = [];
        let entries = readMeta().filter((entry) => entry.key !== k);
        let usage = totalBytes(entries);
        while (usage + bytes > maxBytes && entries.length > 0) {
            const step = evictOldest(entries, k);
            if (!step.removed) break;
            entries = step.entries;
            evicted.push(step.removed);
            usage = totalBytes(entries);
        }

        const writeItem = (): boolean => {
            try {
                storage.setItem(itemKey(k), serialized);
                return true;
            } catch {
                return false;
            }
        };

        let ok = writeItem();
        while (!ok && entries.length > 0) {
            const step = evictOldest(entries, k);
            if (!step.removed) break;
            entries = step.entries;
            evicted.push(step.removed);
            ok = writeItem();
        }
        if (!ok) {
            writeMeta(entries);
            return { ok: false, bytes, evicted, reason: "quota" };
        }
        entries = entries.filter((entry) => entry.key !== k);
        entries.push({ key: k, bytes, at: nextAt() });
        if (!writeMeta(entries)) {
            // 元数据写入失败（配额/只读）时撤销本次 item，避免残留无索引幽灵键。
            try { storage.removeItem(itemKey(k)); } catch { /* ignore */ }
            return { ok: false, bytes, evicted, reason: "quota" };
        }
        return { ok: true, bytes, evicted };
    };

    const remove = (key: string) => {
        const k = String(key ?? "");
        if (!k) return;
        removeKey(k);
    };

    const clear = () => {
        const entries = readMeta();
        for (const entry of entries) {
            try { storage.removeItem(itemKey(entry.key)); } catch { /* ignore */ }
        }
        try { storage.removeItem(metaKey); } catch { /* ignore */ }
    };

    return {
        pluginId,
        maxBytes,
        get,
        set,
        remove,
        clear,
        keys: () => readMeta().sort((a, b) => (b.at || 0) - (a.at || 0)).map((entry) => entry.key),
        usageBytes: () => totalBytes(readMeta()),
    };
}

/* ============================================================================
 * L0b：IndexedDB ≤20MB LRU + 内存降级
 * ========================================================================== */

export interface L0bRecord {
    key: string;
    value: string;
    bytes: number;
    at: number;
}

export interface L0bSetResult {
    ok: boolean;
    bytes: number;
    evicted: string[];
    fallback: boolean;
    reason?: "too_large" | "quota" | "serialize" | "error";
}

export interface L0bOptions {
    pluginId: string;
    indexedDB?: IDBFactory | null;
    maxBytes?: number;
    dbName?: string;
    now?: () => number;
}

export interface L0bStorageLayer {
    readonly pluginId: string;
    readonly maxBytes: number;
    readonly usingMemoryFallback: boolean;
    get<T = unknown>(key: string): Promise<T | null>;
    set(key: string, value: unknown): Promise<L0bSetResult>;
    remove(key: string): Promise<void>;
    clear(): Promise<void>;
    keys(): Promise<string[]>;
    usageBytes(): Promise<number>;
    close(): void;
}

interface L0bBackend {
    readonly kind: "indexeddb" | "memory";
    get(key: string): Promise<L0bRecord | null>;
    put(record: L0bRecord): Promise<void>;
    delete(key: string): Promise<void>;
    entries(): Promise<L0bRecord[]>;
    clear(): Promise<void>;
    close(): void;
}

function createMemoryBackend(): L0bBackend {
    const map = new Map<string, L0bRecord>();
    return {
        kind: "memory",
        async get(key) { return map.has(key) ? { ...map.get(key)! } : null; },
        async put(record) { map.set(record.key, { ...record }); },
        async delete(key) { map.delete(key); },
        async entries() { return Array.from(map.values()).map((record) => ({ ...record })); },
        async clear() { map.clear(); },
        close() { /* nothing */ },
    };
}

function getObjectStore(db: IDBDatabase, mode: IDBTransactionMode): IDBObjectStore {
    const tx = db.transaction(IDB_STORE, mode);
    return tx.objectStore(IDB_STORE);
}

function requestResult<T>(request: IDBRequest<T>): Promise<T> {
    return new Promise<T>((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error("IndexedDB request failed"));
    });
}

function transactionDone(tx: IDBTransaction): Promise<void> {
    return new Promise<void>((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error || new Error("IndexedDB transaction failed"));
        tx.onabort = () => reject(tx.error || new Error("IndexedDB transaction aborted"));
    });
}

function openIndexedDb(factory: IDBFactory, dbName: string): Promise<IDBDatabase> {
    return new Promise<IDBDatabase>((resolve, reject) => {
        let settled = false;
        let request: IDBOpenDBRequest;
        try {
            request = factory.open(dbName, 1);
        } catch (error) {
            reject(error);
            return;
        }
        request.onupgradeneeded = () => {
            try {
                const db = request.result;
                if (!db.objectStoreNames.contains(IDB_STORE)) db.createObjectStore(IDB_STORE, { keyPath: "key" });
            } catch (error) {
                reject(error);
            }
        };
        request.onsuccess = () => {
            if (settled) {
                try { request.result.close(); } catch { /* ignore */ }
                return;
            }
            settled = true;
            resolve(request.result);
        };
        request.onerror = () => {
            if (settled) return;
            settled = true;
            reject(request.error || new Error("IndexedDB open failed"));
        };
        request.onblocked = () => {
            if (settled) return;
            settled = true;
            reject(new Error("IndexedDB open blocked"));
        };
    });
}

function createIndexedDbBackend(db: IDBDatabase): L0bBackend {
    const dbName = db.name;
    return {
        kind: "indexeddb",
        async get(key) {
            const store = getObjectStore(db, "readonly");
            const tx = store.transaction;
            const result = await requestResult<L0bRecord | undefined>(store.get(key) as IDBRequest<L0bRecord | undefined>);
            await transactionDone(tx).catch((): void => undefined);
            return result ? { ...result } : null;
        },
        async put(record) {
            const store = getObjectStore(db, "readwrite");
            const tx = store.transaction;
            store.put(record);
            await transactionDone(tx);
        },
        async delete(key) {
            const store = getObjectStore(db, "readwrite");
            const tx = store.transaction;
            store.delete(key);
            await transactionDone(tx);
        },
        async entries() {
            const store = getObjectStore(db, "readonly");
            const tx = store.transaction;
            const rows = await requestResult<L0bRecord[]>(store.getAll() as IDBRequest<L0bRecord[]>);
            await transactionDone(tx).catch((): void => undefined);
            return Array.isArray(rows) ? rows.map((row) => ({ ...row })) : [];
        },
        async clear() {
            const store = getObjectStore(db, "readwrite");
            const tx = store.transaction;
            store.clear();
            await transactionDone(tx);
        },
        close() {
            try { db.close(); } catch { /* ignore */ }
            void dbName;
        },
    };
}

export function createL0bStorage(options: L0bOptions): L0bStorageLayer {
    const pluginId = normalizeScope(options?.pluginId);
    const maxBytes = normalizeLimit(options?.maxBytes, L0B_MAX_BYTES);
    const dbName = String(options?.dbName || `lv-l0b-${pluginId}`).trim() || `lv-l0b-${pluginId}`;
    const now = typeof options?.now === "function" ? options.now : () => Date.now();
    let tick = 0;
    let backendPromise: Promise<L0bBackend> | null = null;
    let resolved: L0bBackend | null = null;
    let forceMemory = false;

    const nextAt = () => {
        tick += 1;
        const base = Number(now());
        return (Number.isFinite(base) ? base : 0) * 1000 + (tick % 1000);
    };

    const resolveFactory = (): IDBFactory | null => {
        if (options?.indexedDB === null) return null;
        if (options?.indexedDB) return options.indexedDB;
        try {
            const g = globalThis as unknown as { indexedDB?: IDBFactory };
            return typeof g.indexedDB !== "undefined" && g.indexedDB ? g.indexedDB : null;
        } catch {
            return null;
        }
    };

    const ensureBackend = async (): Promise<L0bBackend> => {
        if (resolved) return resolved;
        if (backendPromise) return backendPromise;
        backendPromise = (async () => {
            const factory = forceMemory ? null : resolveFactory();
            if (factory) {
                try {
                    const db = await openIndexedDb(factory, dbName);
                    resolved = createIndexedDbBackend(db);
                    return resolved;
                } catch {
                    forceMemory = true;
                }
            }
            resolved = createMemoryBackend();
            return resolved;
        })();
        try {
            return await backendPromise;
        } finally {
            backendPromise = null;
        }
    };

    const switchToMemory = (): L0bBackend => {
        forceMemory = true;
        if (resolved && resolved.kind === "indexeddb") {
            try { resolved.close(); } catch { /* ignore */ }
        }
        resolved = createMemoryBackend();
        return resolved;
    };

    const get = async <T = unknown>(key: string): Promise<T | null> => {
        const k = String(key ?? "");
        if (!k) return null;
        let backend = await ensureBackend();
        try {
            let record = await backend.get(k);
            if (record) {
                const touchedAt = nextAt();
                try {
                    await backend.put({ ...record, at: touchedAt });
                    record = { ...record, at: touchedAt };
                } catch { /* LRU touch is best-effort */ }
            }
            if (!record) return null;
            try { return JSON.parse(record.value) as T; } catch { return null; }
        } catch {
            if (backend.kind === "indexeddb") {
                backend = switchToMemory();
                try {
                    const record = await backend.get(k);
                    return record ? (JSON.parse(record.value) as T) : null;
                } catch { return null; }
            }
            return null;
        }
    };

    const set = async (key: string, value: unknown): Promise<L0bSetResult> => {
        const k = String(key ?? "");
        if (!k) return { ok: false, bytes: 0, evicted: [], fallback: forceMemory, reason: "serialize" };
        let serialized: string;
        try {
            const out = JSON.stringify(value === undefined ? null : value);
            if (typeof out !== "string") return { ok: false, bytes: 0, evicted: [], fallback: forceMemory, reason: "serialize" };
            serialized = out;
        } catch {
            return { ok: false, bytes: 0, evicted: [], fallback: forceMemory, reason: "serialize" };
        }
        const bytes = utf8ByteLength(serialized);
        if (bytes > maxBytes) return { ok: false, bytes, evicted: [], fallback: forceMemory, reason: "too_large" };

        for (let attempt = 0; attempt < 2; attempt++) {
            let backend = await ensureBackend();
            try {
                const all = await backend.entries();
                const existing = all.find((record) => record.key === k);
                let usage = all.reduce((sum, record) => sum + Math.max(0, Number(record.bytes) || 0), 0);
                if (existing) usage -= Math.max(0, Number(existing.bytes) || 0);
                const evicted: string[] = [];
                const candidates = all
                    .filter((record) => record.key !== k)
                    .sort((a, b) => (a.at || 0) - (b.at || 0));
                for (const old of candidates) {
                    if (usage + bytes <= maxBytes) break;
                    await backend.delete(old.key);
                    evicted.push(old.key);
                    usage -= Math.max(0, Number(old.bytes) || 0);
                }
                if (usage + bytes > maxBytes) {
                    return { ok: false, bytes, evicted, fallback: backend.kind === "memory", reason: "quota" };
                }
                const record: L0bRecord = { key: k, value: serialized, bytes, at: nextAt() };
                try {
                    await backend.put(record);
                } catch (error) {
                    // 配额/事务异常：尽量再腾出旧记录后重试一次。
                    for (const old of candidates) {
                        if (old.key === k) continue;
                        try { await backend.delete(old.key); evicted.push(old.key); } catch { /* ignore */ }
                        if (usage - Math.max(0, Number(old.bytes) || 0) + bytes <= maxBytes) break;
                    }
                    try {
                        await backend.put(record);
                    } catch {
                        return { ok: false, bytes, evicted, fallback: backend.kind === "memory", reason: "quota" };
                    }
                }
                return { ok: true, bytes, evicted, fallback: backend.kind === "memory" };
            } catch {
                if (backend.kind === "indexeddb" && attempt === 0) {
                    switchToMemory();
                    continue;
                }
                return { ok: false, bytes, evicted: [], fallback: forceMemory, reason: "error" };
            }
        }
        return { ok: false, bytes, evicted: [], fallback: forceMemory, reason: "error" };
    };

    const remove = async (key: string): Promise<void> => {
        const k = String(key ?? "");
        if (!k) return;
        try {
            const backend = await ensureBackend();
            await backend.delete(k);
        } catch {
            /* ignore */
        }
    };

    const clear = async (): Promise<void> => {
        try {
            const backend = await ensureBackend();
            await backend.clear();
        } catch {
            /* ignore */
        }
    };

    const withBackend = async <T>(fallback: T, fn: (backend: L0bBackend) => Promise<T>): Promise<T> => {
        try {
            return await fn(await ensureBackend());
        } catch {
            return fallback;
        }
    };

    return {
        pluginId,
        maxBytes,
        get usingMemoryFallback() {
            return forceMemory || (resolved ? resolved.kind === "memory" : !resolveFactory());
        },
        get,
        set,
        remove,
        clear,
        keys: () => withBackend<string[]>([], async (backend) => (await backend.entries()).sort((a, b) => (b.at || 0) - (a.at || 0)).map((record) => record.key)),
        usageBytes: () => withBackend<number>(0, async (backend) => (await backend.entries()).reduce((sum, record) => sum + Math.max(0, Number(record.bytes) || 0), 0)),
        close: () => {
            if (resolved) {
                try { resolved.close(); } catch { /* ignore */ }
            }
            resolved = null;
            backendPromise = null;
        },
    };
}

export default createL0aStorage;
