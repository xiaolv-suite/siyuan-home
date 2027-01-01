/**
 * T-W2-12：同步友好落盘小 helper（小驴管家）
 *
 * 只承载 settings.ts `saveSettings` 与 runtime-store `persistRuntimeSnapshot` 两条主路径
 * （其余迁移/日志/备份等低频写入保持直写立即落盘）：
 * - 按 plugin + storageName 复用 lvSyncSafePersist；
 * - 通过 plugin.eventBus 适配器监听 `sync-start` / `sync-end`（每个 plugin 只订阅一次，
 *   同步开始后新建的 key 也会立即进入同步暂存态）；
 * - 写入前稳定摘要短路（同内容 0 写盘），`sync-end` 后默认 2500ms 合并写一次；
 * - `onunload` 调 `disposeSyncSafeSaves(plugin)` 先冲刷未落盘暂存，再释放监听与定时器，dispose 后不再写盘。
 */

import {
    lvSyncSafePersist,
    type LvSyncSafePersist,
} from "@/libs/core/lv-sync-safe-persist";

export interface HomeSyncEventBusLike {
    on?: (type: string, listener: (event: unknown) => void) => void;
    off?: (type: string, listener: (event: unknown) => void) => void;
}

interface SyncSafeBucket {
    stores: Map<string, LvSyncSafePersist<unknown>>;
    syncing: boolean;
    detach: (() => void) | null;
}

const buckets = new WeakMap<object, SyncSafeBucket>();
const disposedPlugins = new WeakSet<object>();
const disposePromises = new WeakMap<object, Promise<void>>();

function getBucket(plugin: object): SyncSafeBucket {
    let bucket = buckets.get(plugin);
    if (bucket) return bucket;
    const bus = (plugin as { eventBus?: HomeSyncEventBusLike } | null | undefined)?.eventBus;
    bucket = { stores: new Map(), syncing: false, detach: null };
    buckets.set(plugin, bucket);
    if (bus && typeof bus.on === "function") {
        const onSyncStart = (): void => {
            if (buckets.get(plugin) !== bucket) return;
            bucket!.syncing = true;
            for (const store of bucket!.stores.values()) store.handleSyncStart();
        };
        const onSyncEnd = (): void => {
            if (buckets.get(plugin) !== bucket) return;
            bucket!.syncing = false;
            for (const store of bucket!.stores.values()) store.handleSyncEnd();
        };
        try {
            bus.on?.("sync-start", onSyncStart);
            bus.on?.("sync-end", onSyncEnd);
            bucket.detach = () => {
                try {
                    bus.off?.("sync-start", onSyncStart);
                    bus.off?.("sync-end", onSyncEnd);
                } catch {
                    /* ignore */
                }
            };
        } catch {
            bucket.detach = null;
        }
    }
    return bucket;
}

/** onload 早期调用：立即挂上 eventBus 的 sync-start/sync-end 监听（避免首次写盘前漏事件）。 */
export function initSyncSafeSaves(plugin: object): void {
    disposedPlugins.delete(plugin);
    disposePromises.delete(plugin);
    getBucket(plugin);
}

/** 取（或创建）某 plugin 下某 storageName 的同步安全落盘器；writer 在首次创建时固定。 */
export function getSyncSafePersist<T>(
    plugin: object,
    key: string,
    write: (value: T) => Promise<void> | void,
): LvSyncSafePersist<T> {
    if (disposedPlugins.has(plugin)) {
        /* dispose 后不再接受任何写盘（返回已释放原语，save 得 disposed 结果）。 */
        const dead = lvSyncSafePersist<unknown>({ write: () => { throw new Error("sync-safe persist disposed"); }, eventTarget: null });
        dead.dispose();
        return dead as LvSyncSafePersist<T>;
    }
    const bucket = getBucket(plugin);
    let store = bucket.stores.get(key);
    if (!store) {
        store = lvSyncSafePersist<unknown>({
            write: (value) => write(value as T),
            eventTarget: null,
        });
        bucket.stores.set(key, store);
        if (bucket.syncing) store.handleSyncStart();
    }
    return store as LvSyncSafePersist<T>;
}

export function isSyncSafeSaving(plugin: object): boolean {
    return buckets.get(plugin)?.syncing === true;
}

/**
 * 插件卸载时统一释放（B1）：先解绑 eventBus 监听并拒绝后续写盘，
 * 再清 syncing 标记并冲刷各 store 未落盘暂存（含 sync-start 期间暂存与待合并定时器），
 * 无论写盘成败都释放资源；返回 Promise 供 onunload 在有界拆除预算内等待。
 */
export function disposeSyncSafeSaves(plugin: object): Promise<void> {
    disposedPlugins.add(plugin);
    const pendingDispose = disposePromises.get(plugin);
    if (pendingDispose) return pendingDispose;
    const bucket = buckets.get(plugin);
    if (!bucket) return Promise.resolve();
    buckets.delete(plugin);
    bucket.detach?.();
    bucket.detach = null;
    bucket.syncing = false;
    const stores = [...bucket.stores.values()];
    bucket.stores.clear();
    const promise = Promise.all(stores.map((store) => {
        try {
            const task = store.disposeAsync();
            return task && typeof task.then === "function" ? task.catch(() => undefined) : Promise.resolve();
        } catch {
            return Promise.resolve();
        }
    })).then(() => undefined);
    disposePromises.set(plugin, promise);
    return promise;
}
