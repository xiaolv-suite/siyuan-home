/**
 * topic#150 HM-A-07（P1）：成员迁移跨窗口互斥与 migrationId 强随机回归。
 * - 有 navigator.locks：以 exclusive + ifAvailable 覆盖全程，并发第二入口立即被拒；完成/失败后自动释放；
 * - 无 navigator.locks：进程内互斥 fallback 同样拒绝并发、finally 释放；
 * - migrationId 使用 crypto.randomUUID（无 Math.random）。
 */
import { describe, it, expect, afterEach, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
    MEMBER_MIGRATION_LOCK_NAME,
    MemberMigrationBusyError,
    withMemberMigrationLock,
} from "@/core/member-migration/lock";
import { newMigrationId } from "@/core/member-migration/journal";

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("topic#150 HM-A-07 成员迁移互斥与 migrationId", () => {
    it("navigator.locks：并发第二入口被拒，首个完成/抛错后释放，后续可进入", async () => {
        const held = new Set<string>();
        const requests: Array<{ name: string; mode?: string; ifAvailable?: boolean }> = [];
        const fakeLocks = {
            request: async (
                name: string,
                options: { mode?: string; ifAvailable?: boolean },
                callback: (lock: { name: string } | null) => Promise<unknown>,
            ) => {
                requests.push({ name, mode: options?.mode, ifAvailable: options?.ifAvailable });
                if (held.has(name)) return callback(null);
                held.add(name);
                try {
                    return await callback({ name });
                } finally {
                    held.delete(name);
                }
            },
        };
        vi.stubGlobal("navigator", { locks: fakeLocks });

        let release!: () => void;
        const gate = new Promise<void>((resolve) => { release = resolve; });
        const first = withMemberMigrationLock(async () => {
            await gate;
            return "first";
        });
        // 并发第二入口（模拟另一标签页/窗口）在锁被占用时立即被拒
        await expect(withMemberMigrationLock(async () => "second")).rejects.toBeInstanceOf(MemberMigrationBusyError);
        expect(held.has(MEMBER_MIGRATION_LOCK_NAME)).toBe(true);
        release();
        await expect(first).resolves.toBe("first");
        expect(held.size).toBe(0);

        // 完成后释放：下一入口可进入
        await expect(withMemberMigrationLock(async () => "third")).resolves.toBe("third");
        // 失败也释放：抛错后下一入口仍可进入
        await expect(withMemberMigrationLock(async () => { throw new Error("boom"); })).rejects.toThrow("boom");
        expect(held.size).toBe(0);
        await expect(withMemberMigrationLock(async () => "after-error")).resolves.toBe("after-error");
        expect(requests[0]).toEqual({ name: MEMBER_MIGRATION_LOCK_NAME, mode: "exclusive", ifAvailable: true });
    });

    it("无 navigator.locks 时回退进程内互斥：并发第二入口被拒，finally 释放", async () => {
        vi.stubGlobal("navigator", {});
        let release!: () => void;
        const gate = new Promise<void>((resolve) => { release = resolve; });
        const first = withMemberMigrationLock(async () => {
            await gate;
            return "ok";
        });
        await expect(withMemberMigrationLock(async () => "blocked")).rejects.toBeInstanceOf(MemberMigrationBusyError);
        release();
        await expect(first).resolves.toBe("ok");
        await expect(withMemberMigrationLock(async () => "next")).resolves.toBe("next");
        // 抛错同样释放 fallback 互斥
        await expect(withMemberMigrationLock(async () => { throw new Error("fallback-boom"); })).rejects.toThrow("fallback-boom");
        await expect(withMemberMigrationLock(async () => "after-error")).resolves.toBe("after-error");
    });

    it("newMigrationId 使用 crypto.randomUUID 且不调用 Math.random", () => {
        const randomSpy = vi.spyOn(Math, "random");
        const ids = new Set<string>();
        for (let i = 0; i < 20; i++) ids.add(newMigrationId());
        expect(ids.size).toBe(20);
        expect(randomSpy).not.toHaveBeenCalled();
        for (const id of ids) expect(id).toMatch(/^mm-[a-z0-9]+-[0-9a-f]{16}$/);
        // 源码守卫：newMigrationId 不再使用 Math.random
        const source = fs.readFileSync(path.resolve(__dirname, "../../src/core/member-migration/journal.ts"), "utf8");
        const start = source.indexOf("export function newMigrationId");
        expect(start).toBeGreaterThanOrEqual(0);
        const body = source.slice(start, source.indexOf("let migrationIdFallbackCounter", start));
        expect(body).not.toContain("Math.random");
        expect(body).toContain("cryptoApi.randomUUID");
    });
});
