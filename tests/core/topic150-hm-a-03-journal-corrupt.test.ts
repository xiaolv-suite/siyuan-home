/**
 * topic#150 HM-A-03（P0）：成员迁移 journal 损坏 fail-closed 回归。
 * - 损坏/格式无效的 journal 不再被当作“无日志”而新建 backed_up 覆盖回滚清单；
 * - inspect / execute / rollback 均被明确错误阻断；原 journal 内容不被改写；
 * - 真正不存在（null）才返回 null，正常新迁移路径仍可用（由既有 member-migration 套件覆盖）。
 */
import { describe, it, expect, afterEach } from "vitest";
import { setTransport } from "@/core/siyuan";
import {
    createMemberMigrationHost,
} from "@/core/member-migration/production-host";
import {
    executeMemberMigration,
    inspectMemberMigration,
    rollbackMemberMigration,
} from "@/core/member-migration/engine";
import {
    MemberMigrationJournalCorruptedError,
    MEMBER_MIGRATION_JOURNAL_NAME,
} from "@/core/member-migration/journal";

afterEach(() => setTransport(null));

function makePlugin(initial: Record<string, any>) {
    const store = new Map<string, any>(Object.entries(initial));
    const saveCalls: Array<{ name: string; data: any }> = [];
    const plugin: any = {
        settings: { dbRefs: {}, members: [] },
        runtime: {},
        loadData: async (name: string) => store.has(name) ? store.get(name) : null,
        saveData: async (name: string, data: any) => {
            saveCalls.push({ name, data });
            store.set(name, typeof data === "string" ? data : JSON.parse(JSON.stringify(data)));
        },
    };
    return { plugin, store, saveCalls };
}

describe("topic#150 HM-A-03 迁移 journal 损坏 fail-closed", () => {
    it("损坏 journal（非法 JSON）：load/inspect/execute/rollback 全部明确报错，原文件不改、不写新 journal", async () => {
        const raw = "{not-valid-json";
        const { plugin, store, saveCalls } = makePlugin({ [MEMBER_MIGRATION_JOURNAL_NAME]: raw });
        const host = createMemberMigrationHost(plugin);

        await expect(host.journalStore.load()).rejects.toBeInstanceOf(MemberMigrationJournalCorruptedError);
        await expect(inspectMemberMigration(host)).rejects.toMatchObject({ code: "MEMBER_MIGRATION_JOURNAL_CORRUPTED" });
        await expect(executeMemberMigration(host, { confirmed: true })).rejects.toMatchObject({ code: "MEMBER_MIGRATION_JOURNAL_CORRUPTED" });
        await expect(rollbackMemberMigration(host)).rejects.toMatchObject({ code: "MEMBER_MIGRATION_JOURNAL_CORRUPTED" });

        // 原 journal 证据未被覆盖/改写，且没有任何代码写入新 journal（不自动重建 backed_up）
        expect(store.get(MEMBER_MIGRATION_JOURNAL_NAME)).toBe(raw);
        expect(saveCalls.some((c) => c.name === MEMBER_MIGRATION_JOURNAL_NAME)).toBe(false);
        // loadDataSafe 对坏 JSON 仅另写 .corrupted.json 标记（证据副本），不影响原文件
        expect(saveCalls.some((c) => c.name === `${MEMBER_MIGRATION_JOURNAL_NAME}.corrupted.json`)).toBe(true);
    });

    it("格式无效 journal（schemaVersion 不合法）：同样 fail-closed，不返回 null、不覆盖原文件", async () => {
        const raw = JSON.stringify({ schemaVersion: 2, migrationId: "old-mig" });
        const { plugin, store, saveCalls } = makePlugin({ [MEMBER_MIGRATION_JOURNAL_NAME]: raw });
        const host = createMemberMigrationHost(plugin);

        await expect(host.journalStore.load()).rejects.toBeInstanceOf(MemberMigrationJournalCorruptedError);
        await expect(inspectMemberMigration(host)).rejects.toMatchObject({ code: "MEMBER_MIGRATION_JOURNAL_CORRUPTED" });
        await expect(executeMemberMigration(host, { confirmed: true })).rejects.toMatchObject({ code: "MEMBER_MIGRATION_JOURNAL_CORRUPTED" });
        await expect(rollbackMemberMigration(host)).rejects.toMatchObject({ code: "MEMBER_MIGRATION_JOURNAL_CORRUPTED" });

        expect(store.get(MEMBER_MIGRATION_JOURNAL_NAME)).toBe(raw);
        expect(saveCalls.some((c) => c.name === MEMBER_MIGRATION_JOURNAL_NAME)).toBe(false);
    });

    it("真正不存在 journal 才返回 null（允许首次新建迁移）", async () => {
        const { plugin } = makePlugin({});
        const host = createMemberMigrationHost(plugin);
        await expect(host.journalStore.load()).resolves.toBeNull();
    });
});
