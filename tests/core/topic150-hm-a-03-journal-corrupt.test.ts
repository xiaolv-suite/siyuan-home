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

    it("非对象合法 JSON（[] / 标量 / 内核非 404 错误信封）一律 fail-closed，不写 journal 也不覆盖原文件", async () => {
        const cases: Array<{ label: string; raw: unknown }> = [
            { label: "顶层数组 []", raw: [] },
            { label: "JSON 数组字符串 []", raw: "[]" },
            { label: "非 JSON 字符串 text", raw: "text" },
            { label: "JSON 标量字符串 \"text\"", raw: "\"text\"" },
            { label: "数字 42", raw: 42 },
            { label: "JSON 数字字符串 42", raw: "42" },
            { label: "布尔 true", raw: true },
            { label: "JSON 布尔字符串 true", raw: "true" },
            { label: "内核错误信封 {code:500}", raw: { code: 500, msg: "x" } },
            { label: "内核错误信封 JSON 字符串", raw: JSON.stringify({ code: 500, msg: "x" }) },
            { label: "JSON null 字符串", raw: "null" },
        ];
        for (const { label, raw } of cases) {
            const { plugin, store, saveCalls } = makePlugin({ [MEMBER_MIGRATION_JOURNAL_NAME]: raw });
            const host = createMemberMigrationHost(plugin);
            await expect(host.journalStore.load(), `${label}: load`).rejects.toBeInstanceOf(MemberMigrationJournalCorruptedError);
            await expect(inspectMemberMigration(host), `${label}: inspect`).rejects.toMatchObject({ code: "MEMBER_MIGRATION_JOURNAL_CORRUPTED" });
            await expect(executeMemberMigration(host, { confirmed: true }), `${label}: execute`).rejects.toMatchObject({ code: "MEMBER_MIGRATION_JOURNAL_CORRUPTED" });
            await expect(rollbackMemberMigration(host), `${label}: rollback`).rejects.toMatchObject({ code: "MEMBER_MIGRATION_JOURNAL_CORRUPTED" });
            expect(store.get(MEMBER_MIGRATION_JOURNAL_NAME), `${label}: 原值不改写`).toEqual(raw);
            expect(saveCalls.some((c) => c.name === MEMBER_MIGRATION_JOURNAL_NAME), `${label}: 不写 journal`).toBe(false);
        }
    });

    it("真正缺失/空文件/404 错误信封/not found 才返回 null（允许首次新建迁移）", async () => {
        const missingValues: Array<{ label: string; raw: unknown }> = [
            { label: "null", raw: null },
            { label: "空字符串", raw: "" },
            { label: "空白字符串", raw: "   " },
            { label: "404 错误信封对象", raw: { code: 404, msg: "not found", data: null } },
            { label: "404 错误信封 JSON 字符串", raw: JSON.stringify({ code: 404, msg: "not found", data: null }) },
        ];
        for (const { label, raw } of missingValues) {
            const { plugin, store, saveCalls } = makePlugin(raw === null ? {} : { [MEMBER_MIGRATION_JOURNAL_NAME]: raw });
            const host = createMemberMigrationHost(plugin);
            await expect(host.journalStore.load(), `${label}: 应视为缺失`).resolves.toBeNull();
            expect(saveCalls.some((c) => c.name === MEMBER_MIGRATION_JOURNAL_NAME), `${label}: 不写 journal`).toBe(false);
            expect(store.has(`${MEMBER_MIGRATION_JOURNAL_NAME}.corrupted.json`), `${label}: 不应写损坏标记`).toBe(false);
        }
        // loadData 抛 not found 系错误（真实首装缺失）也返回 null
        const saveCalls: Array<{ name: string }> = [];
        const pluginMissing: any = {
            settings: { dbRefs: {}, members: [] },
            runtime: {},
            loadData: async () => { throw new Error("not found"); },
            saveData: async (name: string) => { saveCalls.push({ name }); },
        };
        const hostMissing = createMemberMigrationHost(pluginMissing);
        await expect(hostMissing.journalStore.load()).resolves.toBeNull();
        expect(saveCalls.some((c) => c.name === MEMBER_MIGRATION_JOURNAL_NAME)).toBe(false);
    });
});
