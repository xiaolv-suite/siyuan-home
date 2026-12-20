/**
 * 实体台账迁移跨窗口互斥（HM-A-05）。
 *
 * 优先使用 Web Locks API（navigator.locks.request）覆盖 execute/rollback 全程：
 * 另一标签页/窗口正在执行时以 ifAvailable 立即返回 null，本入口抛 EntityMigrationBusyError（拒绝并发，不写半截数据）。
 * 无 Web Locks 的环境退化为进程内互斥（同一时间仅一个入口；释放后后续入口可继续）。
 */
export const ENTITY_MIGRATION_LOCK_NAME = "xiaolv-home:entity-migration";

export class EntityMigrationBusyError extends Error {
    readonly code = "ENTITY_MIGRATION_BUSY";
    constructor(message = "另一个窗口/标签页正在执行实体迁移或回滚，请稍后重试") {
        super(message);
        this.name = "EntityMigrationBusyError";
    }
}

interface WebLockManagerLike {
    request(
        name: string,
        options: { mode?: string; ifAvailable?: boolean },
        callback: (lock: unknown) => Promise<unknown>,
    ): Promise<unknown>;
}

function webLocks(): WebLockManagerLike | undefined {
    try {
        const nav = typeof navigator !== "undefined" ? (navigator as unknown as { locks?: WebLockManagerLike }) : undefined;
        const locks = nav?.locks;
        return locks && typeof locks.request === "function" ? locks : undefined;
    } catch {
        return undefined;
    }
}

let inProcessLockHeld = false;

export async function withEntityMigrationLock<T>(task: () => Promise<T>): Promise<T> {
    const locks = webLocks();
    if (locks) {
        let result!: T;
        await locks.request(ENTITY_MIGRATION_LOCK_NAME, { mode: "exclusive", ifAvailable: true }, async (lock) => {
            if (!lock) throw new EntityMigrationBusyError();
            result = await task();
        });
        return result;
    }
    if (inProcessLockHeld) throw new EntityMigrationBusyError();
    inProcessLockHeld = true;
    try {
        return await task();
    } finally {
        inProcessLockHeld = false;
    }
}
