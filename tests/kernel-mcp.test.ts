/* B3 (v2026.12.51) 小驴管家只读内核 MCP lv_home 回归。
   覆盖：注册/注销、4 action、schema 边界、webhook/avatar/凭据零泄露、trash[]、访客模式与健康隐私、
   fail-closed 笔记本/实时 blocks.box、缓存 reminders、SQL 严格只读与注入防护、原型保留键、
   dataPartial、错误脱敏、AV 只读分页、rowlogs 聚合，以及 dist/kernel.js goja 静态扫 + vm 冒烟。 */
import { describe, it, expect, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createKernelReadonlyTransport } from "../src/api/kernel-readonly";

const OPEN_BLOCK = "20261228000000-openblk";
const HEALTH_BLOCK = "20261228000001-healblk";
const MUTED_BLOCK = "20261228000002-mutedblk";
const CLOSED_BLOCK = "20261228000003-closblk";
const MOVED_BLOCK = "20261228000004-movedblk";
const MISSING_BLOCK = "20261228000005-missblk";
const TRASHED_BLOCK = "20261228000006-trashblk";
const INJECTION_ROW = "20261228000007-inj' OR 1=1 --";
const MED_AV_BLOCK = "20261228000100-medblk1";
const MED_AV_DOC = "20261228000101-meddoc1";
const HEALTH_AV_BLOCK = "20261228000102-healblk1";
const HEALTH_AV_DOC = "20261228000103-healdoc1";

const SECRET_WEBHOOK = "https://api.example.invalid/SECRET_WEBHOOK_TOKEN_987654";
const SECRET_AVATAR = "data:image/png;base64,SECRET_AVATAR_BASE64_CONTENT_AAAA";
const SECRET_PIN = "SECRET_PIN_HASH_VALUE";
const SECRET_DIAGNOSIS = "SECRET_DIAGNOSIS_TITLE_肝";
const SECRET_CLOSED_TITLE = "SECRET_CLOSED_ASSET_TITLE";
const SECRET_TRASHED_TITLE = "SECRET_TRASHED_REMINDER_TITLE";
const SECRET_MOVED_TITLE = "SECRET_MOVED_LIVE_BLOCK_TITLE";
const SECRET_MISSING_TITLE = "SECRET_MISSING_BLOCK_TITLE";
const SECRET_INJECTION_TITLE = "SECRET_INJECTION_TITLE";
const SECRET_ENCRYPTED_TITLE = "SECRET_ENCRYPTED_NOTEBOOK_TITLE";
const SECRET_LOCKED_TITLE = "SECRET_LOCKED_NOTEBOOK_TITLE";
const SECRET_UNLOCKED_TITLE = "SECRET_UNLOCKED_NOTEBOOK_TITLE";
const SECRET_AV_NOTE = "SECRET_HEALTH_AV_NOTE_BP_150";
const SECRET_ROWLOG_NOTE = "SECRET_HEALTH_BP_150/95";

function makeFixture(options: { guest?: boolean; runtimeOverride?: Record<string, unknown>; settingsOverride?: Record<string, unknown> } = {}) {
    const longNote = `联系电话 13800138000 邮箱 member@example.com Authorization: Bearer SECRET_MEMBER_TOKEN_123 sk-abcdefghijklmnopqrstuvwx ${"长".repeat(260)} SECRET_MEMBER_NOTE_TAIL`;
    const longMemoTitle = `买药 联系 13800138000 sk-abcdefghijklmnopqrstuvwx ${"长".repeat(260)} SECRET_MEMO_TAIL`;
    const settings: Record<string, unknown> = {
        enabledModules: ["medicine", "health", "assets", "address", "locked", "unlocked", "members"],
        members: [
            {
                id: "m1",
                name: "张三",
                role: "self",
                birthday: "1990-01-01",
                notes: longNote,
                contactSnapshot: "张三 [SECRET_CONTACT_SNAPSHOT_DOC]",
                avItemId: "SECRET_AV_ITEM_ID",
                entityDocId: "SECRET_ENTITY_DOC_ID",
                createdAt: "2026-01-01T00:00:00.000Z",
            },
            {
                id: "m2",
                name: "李四",
                role: "child",
                birthday: "2015-05-05",
                sex: "male",
                notes: "健康档案：过敏原 SECRET_ALLERGY_NOTE",
                contactSnapshot: "李四 [SECRET_CONTACT_SNAPSHOT_CHILD]",
            },
            { id: "m3", name: "已删成员", role: "kin" },
            { id: "m4", name: "__proto__", role: "other" },
        ],
        dbRefs: JSON.parse(JSON.stringify({
            medicine: { notebook: "nb-open", avId: "av-med", avBlockId: MED_AV_BLOCK, docId: MED_AV_DOC },
            health: { notebook: "nb-open", avId: "av-health", avBlockId: HEALTH_AV_BLOCK, docId: HEALTH_AV_DOC },
            assets: { notebook: "nb-closed", avId: "av-assets" },
            address: { notebook: "nb-enc", avId: "av-addr" },
            locked: { notebook: "nb-locked", avId: "av-locked" },
            unlocked: { notebook: "nb-unlocked", avId: "av-unlocked" },
        }).replace(/}$/, ',"__proto__":{"notebook":"nb-open","avId":"av-polluted"},"constructor":{"notebook":"nb-open","avId":"av-ctor"}}')),
        leadOverrides: {},
        notifyHour: 8,
        silentFrom: 22,
        silentTo: 8,
        webhookEnabled: true,
        webhookUrl: SECRET_WEBHOOK,
        webhookMode: "bark",
        avatar: "A",
        avatarImage: SECRET_AVATAR,
        guestPinHash: SECRET_PIN,
        ...(options.settingsOverride || {}),
    };
    const runtime: Record<string, unknown> = {
        schemaVersion: 1,
        guestModeActive: Boolean(options.guest),
        cache: {
            reminders: [
                { id: `${OPEN_BLOCK}::medicine.expiry`, moduleId: "medicine", ruleKey: "expiry", rowId: OPEN_BLOCK, memberId: "m1", title: "药箱过期 联系 13800138000", dueDate: "2026-12-30", daysLeft: 2, level: "soon", tag: "家庭" },
                { id: `${HEALTH_BLOCK}::health.checkup`, moduleId: "health", ruleKey: "checkup", rowId: HEALTH_BLOCK, memberId: "m2", title: SECRET_DIAGNOSIS, dueDate: "2027-01-02", daysLeft: 5, level: "soon", tag: "SECRET_HEALTH_TAG" },
                { id: `${MUTED_BLOCK}::medicine.expiry`, moduleId: "medicine", ruleKey: "expiry", rowId: MUTED_BLOCK, title: "静音提醒", dueDate: "2026-12-31", daysLeft: 3, level: "lead" },
                { id: `${CLOSED_BLOCK}::assets.expiry`, moduleId: "assets", ruleKey: "expiry", rowId: CLOSED_BLOCK, title: SECRET_CLOSED_TITLE, dueDate: "2026-12-29", daysLeft: 1, level: "overdue" },
                { id: `${OPEN_BLOCK}::assets.expiry`, moduleId: "assets", ruleKey: "expiry", rowId: OPEN_BLOCK, title: "SECRET_ASSETS_NOTEBOOK_CLOSED", dueDate: "2026-12-29", daysLeft: 1, level: "overdue" },
                { id: `${MOVED_BLOCK}::medicine.expiry`, moduleId: "medicine", ruleKey: "expiry", rowId: MOVED_BLOCK, title: SECRET_MOVED_TITLE, dueDate: "2026-12-29", daysLeft: 1, level: "overdue" },
                { id: `${MISSING_BLOCK}::medicine.expiry`, moduleId: "medicine", ruleKey: "expiry", rowId: MISSING_BLOCK, title: SECRET_MISSING_TITLE, dueDate: "2026-12-29", daysLeft: 1, level: "overdue" },
                { id: `${TRASHED_BLOCK}::medicine.expiry`, moduleId: "medicine", ruleKey: "expiry", rowId: TRASHED_BLOCK, title: SECRET_TRASHED_TITLE, dueDate: "2026-12-29", daysLeft: 1, level: "overdue" },
                { id: `${INJECTION_ROW}::medicine.expiry`, moduleId: "medicine", ruleKey: "expiry", rowId: INJECTION_ROW, title: SECRET_INJECTION_TITLE, dueDate: "2026-12-29", daysLeft: 1, level: "overdue" },
                { id: `${OPEN_BLOCK}::address.expiry`, moduleId: "address", ruleKey: "expiry", rowId: OPEN_BLOCK, title: SECRET_ENCRYPTED_TITLE, dueDate: "2026-12-29", daysLeft: 1, level: "overdue" },
                { id: `${HEALTH_BLOCK}::locked.expiry`, moduleId: "locked", ruleKey: "expiry", rowId: HEALTH_BLOCK, title: SECRET_LOCKED_TITLE, dueDate: "2026-12-29", daysLeft: 1, level: "overdue" },
                { id: `${MUTED_BLOCK}::unlocked.expiry`, moduleId: "unlocked", ruleKey: "expiry", rowId: MUTED_BLOCK, title: SECRET_UNLOCKED_TITLE, dueDate: "2026-12-29", daysLeft: 1, level: "overdue" },
            ],
        },
        memos: [
            { id: "memo1", title: longMemoTitle, dueDate: "2026-12-29", createdAt: "2026-12-20T00:00:00.000Z", category: "医疗", priority: "high" },
            { id: "memo2", title: "已完成备忘 SECRET_MEMO_DONE", dueDate: "2026-12-20", createdAt: "2026-12-19T00:00:00.000Z", doneAt: "2026-12-21T00:00:00.000Z" },
            { id: "memo-trashed", title: "SECRET_TRASHED_MEMO", dueDate: "2026-12-29", createdAt: "2026-12-20T00:00:00.000Z" },
        ],
        pinnedMemoIds: ["memo1"],
        muted: { [`${MUTED_BLOCK}::medicine.expiry`]: true },
        trash: [
            { id: TRASHED_BLOCK, moduleId: "medicine", title: SECRET_TRASHED_TITLE, deletedAt: "2026-12-27T00:00:00.000Z", rowSnapshot: {} },
            { id: "memo-trashed", moduleId: "adhoc", title: "SECRET_TRASHED_MEMO", deletedAt: "2026-12-27T00:00:00.000Z", rowSnapshot: {} },
            { id: "m3", moduleId: "members", title: "已删成员", deletedAt: "2026-12-27T00:00:00.000Z", rowSnapshot: {} },
        ],
        ...(options.runtimeOverride || {}),
    };
    const rowlogs: Record<string, unknown> = {
        [`av-med|${OPEN_BLOCK}`]: { prices: [{ date: "2026-12-20", price: 12.5, channel: "药店", at: "2026-12-20T00:00:00Z" }], quickflows: [{ at: "2026-12-20T01:00:00Z" }, { at: "2026-12-20T02:00:00Z" }] },
        [`av-health|${HEALTH_BLOCK}`]: { vitals: [{ date: "2026-12-20", val1: "150", val2: "95", note: SECRET_ROWLOG_NOTE }] },
        [`av-unknown|20261228000008-unknblk`]: { prices: [{ date: "2026-12-20", price: 1, channel: "x", at: "2026-12-20T00:00:00Z" }] },
        [`av-med|${TRASHED_BLOCK}`]: { prices: [{ date: "2026-12-20", price: 99, channel: "x", at: "2026-12-20T00:00:00Z" }] },
        "malformed-key": { prices: [{ date: "2026-12-20", price: 5, channel: "x", at: "2026-12-20T00:00:00Z" }] },
    };
    const files: Record<string, unknown> = {
        "settings.json": settings,
        "hub-runtime.json": runtime,
        "rowlogs.json": rowlogs,
        "hub-runtime-backup.json": { reminders: [{ id: "backup-secret", title: "SECRET_BACKUP_FILE" }] },
        "rowlogs-retired-backup.json": { secret: "SECRET_ROWLOGS_BACKUP" },
    };
    return { settings, runtime, rowlogs, files };
}

function makeMock(options: { files?: Record<string, unknown>; notebooks?: any[]; blockBoxes?: Record<string, string>; avRows?: Record<string, number | Error | Record<string, unknown>>; notebooksError?: boolean; sqlError?: boolean; scopeRows?: unknown; scopesError?: boolean } = {}) {
    const files = { ...(options.files || {}) };
    const registered: any[] = [];
    const unregistered: string[] = [];
    const infoLogs: string[] = [];
    const warnLogs: string[] = [];
    const fetchCalls: Array<{ endpoint: string; payload: any }> = [];
    const storageCalls: string[] = [];
    const notebooks = options.notebooks || [
        { id: "nb-open", closed: false },
        { id: "nb-closed", closed: true },
        { id: "nb-enc", encrypted: true },
        { id: "nb-locked", state: "Locked" },
        { id: "nb-unlocked", unlocked: true },
    ];
    const blockBoxes: Record<string, string> = {
        [OPEN_BLOCK]: "nb-open",
        [HEALTH_BLOCK]: "nb-open",
        [MUTED_BLOCK]: "nb-open",
        [CLOSED_BLOCK]: "nb-closed",
        [MOVED_BLOCK]: "nb-closed",
        [TRASHED_BLOCK]: "nb-open",
        "20261228000008-unknblk": "nb-open",
        [MED_AV_BLOCK]: "nb-open",
        [MED_AV_DOC]: "nb-open",
        [HEALTH_AV_BLOCK]: "nb-open",
        [HEALTH_AV_DOC]: "nb-open",
        ...(options.blockBoxes || {}),
    };
    const avRows = options.avRows || { "av-med": 4, "av-health": 7, "av-assets": 3 };
    const scopeRows = options.scopeRows !== undefined
        ? options.scopeRows
        : [
            {
                avID: "av-med",
                scopes: [
                    {
                        notebookIDs: ["nb-open"],
                        documentIDs: [MED_AV_DOC],
                        documentDepth: 0,
                        includeSelectedDocuments: false,
                        secretRuleName: "SECRET_SCOPE_RULE_NAME",
                        tags: ["SECRET_SCOPE_TAG"],
                        actions: [{ type: "collect" }],
                    },
                ],
            },
            { avID: "av-health", scopes: [null] },
        ];
    const respond = (payload: unknown) => ({ ok: true, status: 200, text: async () => JSON.stringify(payload) });
    const defaultBlocksSql = (stmt: string) => {
        const match = stmt.match(/WHERE id IN \(([\s\S]*?)\) LIMIT/i);
        if (!match) return [];
        const ids = [...match[1].matchAll(/'((?:[^']|'')*)'/g)].map((m) => m[1].replace(/''/g, "'"));
        return ids.filter((id) => Object.prototype.hasOwnProperty.call(blockBoxes, id)).map((id) => ({ id, box: blockBoxes[id] }));
    };
    const siyuan: any = {
        plugin: { name: "siyuan-home", lifecycle: { onload: null, onrunning: null, onunload: null } },
        storage: {
            get: async (rel: string) => {
                storageCalls.push(rel);
                if (Object.prototype.hasOwnProperty.call(files, rel)) {
                    const value = files[rel];
                    if (value instanceof Error) throw value;
                    return { text: async () => (typeof value === "string" ? value : JSON.stringify(value)) };
                }
                throw new Error(`open /data/storage/petal/siyuan-home/${rel}: no such file or directory`);
            },
        },
        logger: {
            info: async (message: string) => { infoLogs.push(String(message)); },
            warn: async (message: string) => { warnLogs.push(String(message)); },
            error: async (message: string) => { warnLogs.push(String(message)); },
        },
        client: {
            fetch: async (endpoint: string, init: any) => {
                const payload = init && init.body ? JSON.parse(init.body) : {};
                fetchCalls.push({ endpoint, payload });
                if (endpoint === "/api/notebook/lsNotebooks") {
                    if (options.notebooksError) throw new Error("lsNotebooks failed SECRET_TRANSPORT_MARKER");
                    return respond({ code: 0, data: { notebooks } });
                }
                if (endpoint === "/api/query/sql") {
                    if (options.sqlError) throw new Error("sql failed SECRET_TRANSPORT_MARKER");
                    return respond({ code: 0, data: defaultBlocksSql(payload.stmt) });
                }
                if (endpoint === "/api/av/renderAttributeView") {
                    const avId = String(payload.id || "");
                    const row = avRows[avId];
                    if (row instanceof Error || row === undefined) return respond({ code: -1, msg: "av read failed" });
                    if (typeof row === "number") {
                        return respond({ code: 0, data: { view: { rowCount: row, rows: [{}], columns: [] } } });
                    }
                    return respond({ code: 0, data: { view: row } });
                }
                if (endpoint === "/api/av/getAttributeViewCollectionScopes") {
                    if (options.scopesError) return respond({ code: -1, data: null, msg: "SECRET_UPSTREAM_SCOPE_MARKER" });
                    return respond({ code: 0, data: scopeRows });
                }
                return respond({ code: 0, data: null });
            },
        },
        agent: {
            registerCapability: async (name: string, config: any, handler: any) => {
                registered.push({ name, config, handler });
                return { name: "plugin__siyuan_home__lv_home__test" };
            },
            unregisterCapability: async (name: string) => { unregistered.push(name); },
        },
    };
    return { siyuan, registered, unregistered, infoLogs, warnLogs, fetchCalls, storageCalls };
}

async function boot(options: Parameters<typeof makeMock>[0] = {}) {
    const mock = makeMock(options);
    (globalThis as any).siyuan = mock.siyuan;
    vi.resetModules();
    await import("../src/kernel");
    await mock.siyuan.plugin.lifecycle.onload();
    return { ...mock, reg: mock.registered[0] };
}

async function call(reg: any, input: Record<string, unknown>) {
    return await reg.handler(input);
}

function allSecretValues(): string[] {
    return [
        SECRET_WEBHOOK, SECRET_AVATAR, SECRET_PIN, SECRET_DIAGNOSIS, SECRET_CLOSED_TITLE,
        SECRET_TRASHED_TITLE, SECRET_MOVED_TITLE, SECRET_MISSING_TITLE, SECRET_INJECTION_TITLE,
        SECRET_ROWLOG_NOTE, "SECRET_CONTACT_SNAPSHOT", "SECRET_AV_ITEM_ID", "SECRET_ENTITY_DOC_ID",
        SECRET_ENCRYPTED_TITLE, SECRET_LOCKED_TITLE, SECRET_UNLOCKED_TITLE, "SECRET_HEALTH_TAG",
        "SECRET_MEMBER_NOTE_TAIL", "SECRET_MEMBER_TOKEN_123", "sk-abcdefghijklmnopqrstuvwx",
        "SECRET_MEMO_TAIL", "SECRET_TRASHED_MEMO", "SECRET_BACKUP_FILE", "SECRET_ROWLOGS_BACKUP",
        CLOSED_BLOCK, MOVED_BLOCK, MISSING_BLOCK, TRASHED_BLOCK, INJECTION_ROW, TRASHED_BLOCK,
    ];
}

function expectNoSecrets(...payloads: unknown[]) {
    const raw = JSON.stringify(payloads);
    for (const secret of allSecretValues()) {
        expect(raw.includes(secret), `leaked ${secret}`).toBe(false);
    }
    expect(raw.includes("webhookUrl")).toBe(false);
    expect(raw.includes("avatarImage")).toBe(false);
    expect(raw.includes("guestPinHash")).toBe(false);
    expect(raw.includes("SECRET_ASSETS_NOTEBOOK_CLOSED")).toBe(false);
}

describe("lv_home kernel MCP", () => {
    it("注册/注销与 schema 声明（6 个只读 action，effects localRead）", async () => {
        const { registered, unregistered, infoLogs, reg, siyuan } = await boot({ files: {} });
        expect(registered).toHaveLength(1);
        expect(reg.name).toBe("lv_home");
        expect(reg.config.title).toBe("小驴管家 · 只读查询");
        expect(String(reg.config.description)).toContain("[read]");
        expect(String(reg.config.description)).not.toContain("webhookUrl");
        expect(String(reg.config.description)).not.toContain("avatarImage");
        expect(reg.config.inputSchema.required).toEqual(["action"]);
        expect(reg.config.inputSchema.additionalProperties).toBe(false);
        expect(reg.config.inputSchema.properties.action.enum).toEqual(["stats", "list_reminders", "list_members", "list_memos", "list_software", "get_av_collection_scopes"]);
        expect(reg.config.inputSchema.properties.encryptedNotebook.minLength).toBe(10);
        expect(reg.config.inputSchema.properties.encryptedNotebook.maxLength).toBe(64);
        expect(reg.config.inputSchema.properties.limit.maximum).toBe(50);
        expect(reg.config.inputSchema.properties.level.enum).toEqual(["overdue", "soon", "lead", "later"]);
        expect(reg.config.inputSchema.properties.platform.enum).toEqual(["win", "macos", "linux", "android", "ios", "web", "siyuan_plugin", "extension"]);
        expect(reg.config.effects).toEqual({ localRead: true });
        for (const action of ["stats", "list_reminders", "list_members", "list_memos", "list_software", "get_av_collection_scopes"]) {
            expect(reg.config.actionEffects[action]).toEqual({ localRead: true });
        }
        expect(infoLogs.some((line) => line.includes("registered capability lv_home"))).toBe(true);
        await siyuan.plugin.lifecycle.onunload();
        expect(unregistered).toEqual(["lv_home"]);
    });

    it("只读传输层：SQL 仅允许单条 SELECT（拒绝 ; / -- / 注释 / NUL），AV 仅正整数分页", async () => {
        const calls: any[] = [];
        const transport = createKernelReadonlyTransport({
            storage: { get: async (rel: string) => ({ text: async () => rel }) },
            client: {
                fetch: async (endpoint: string, init: any) => {
                    calls.push({ endpoint, payload: JSON.parse(init.body) });
                    return { ok: true, status: 200, text: async () => JSON.stringify({ code: 0, data: [{ id: "x" }] }) };
                },
            },
        } as any);
        for (const bad of ["DELETE FROM blocks", "SELECT 1; SELECT 2", "SELECT 1 -- x", "SELECT /* x */ 1", "SELECT 1 /* x", "SELECT 1\u0000"]) {
            await expect(transport.sqlRows(bad)).rejects.toThrow();
        }
        expect(calls).toHaveLength(0);
        await expect(transport.sqlRows("SELECT id FROM blocks LIMIT 1")).resolves.toEqual([{ id: "x" }]);
        expect(calls).toHaveLength(1);
        await expect(transport.renderAttributeView({ id: "" })).rejects.toThrow();
        await expect(transport.renderAttributeView({ id: "av", pageSize: -1 })).rejects.toThrow();
        await expect(transport.renderAttributeView({ id: "av", pageSize: 0 })).rejects.toThrow();
        await expect(transport.renderAttributeView({ id: "av", pageSize: 1 })).resolves.toEqual([{ id: "x" }]);
        await expect(transport.getAttributeViewCollectionScopes()).resolves.toEqual([{ id: "x" }]);
        expect(calls[calls.length - 1]).toEqual({ endpoint: "/api/av/getAttributeViewCollectionScopes", payload: {} });
        await expect(transport.getAttributeViewCollectionScopes("20261230000000-encnb01")).resolves.toEqual([{ id: "x" }]);
        expect(calls[calls.length - 1]).toEqual({
            endpoint: "/api/av/getAttributeViewCollectionScopes",
            payload: { encryptedNotebook: "20261230000000-encnb01" },
        });
        const callsBeforeBad = calls.length;
        for (const bad of ["../storage", "x", "20261230000000-enc nb", "20261230000000-encnb01/../x"]) {
            await expect(transport.getAttributeViewCollectionScopes(bad)).rejects.toThrow();
        }
        expect(calls.length).toBe(callsBeforeBad);
        const missingTransport = createKernelReadonlyTransport({
            storage: { get: async () => { throw new Error("no such file"); } },
            client: { fetch: async () => { throw new Error("unexpected"); } },
        } as any);
        await expect(missingTransport.readStorage("x")).resolves.toEqual({ status: "missing" });
        const errorTransport = createKernelReadonlyTransport({
            storage: { get: async () => { throw new Error("disk io exploded"); } },
            client: { fetch: async () => { throw new Error("unexpected"); } },
        } as any);
        const errorState = await errorTransport.readStorage("x");
        expect(errorState.status).toBe("error");
    });

    it("stats：聚合计数、AV 只读行数、rowlogs 聚合、禁止泄露凭据/头像/收回站", async () => {
        const { files } = makeFixture();
        const { reg, fetchCalls, storageCalls } = await boot({ files });
        const res = await call(reg, { action: "stats" });
        expect(res.ok).toBe(true);
        const d = res.data;
        expect(d.enabledModuleCount).toBe(7);
        expect(d.enabledModules).toEqual(["medicine", "health", "assets", "address", "locked", "unlocked", "members"]);
        expect(d.memberCount).toBe(3);
        expect(d.reminderCount).toBe(2);
        expect(d.reminderCounts).toEqual({ overdue: 0, soon: 2, lead: 0, later: 0 });
        expect(d.memoCount).toBe(2);
        expect(d.activeMemoCount).toBe(1);
        expect(d.doneMemoCount).toBe(1);
        expect(d.rowlogEntryCount).toBe(4);
        expect(d.ledgerRowCount).toBe(11);
        expect(d.ledgerModules).toEqual([{ moduleId: "medicine", rowCount: 4 }, { moduleId: "health", rowCount: 7 }]);
        expect(d.guestModeActive).toBe(false);
        expect(d.dataPartial).toBeUndefined();
        expectNoSecrets(res);
        // 仅访问已启用且笔记本可访问的 AV（assets 关闭 / address 加密 / locked 锁定 / 原型键全部跳过）
        const avCalls = fetchCalls.filter((c) => c.endpoint === "/api/av/renderAttributeView");
        expect(avCalls.map((c) => c.payload.id).sort()).toEqual(["av-health", "av-med"]);
        for (const avCall of avCalls) expect(avCall.payload.pageSize).toBe(1);
        // 所有 SQL 均为严格单条 SELECT
        const sqlCalls = fetchCalls.filter((c) => c.endpoint === "/api/query/sql");
        expect(sqlCalls.length).toBeGreaterThan(0);
        for (const sqlCall of sqlCalls) {
            const stmt = String(sqlCall.payload.stmt);
            expect(stmt.startsWith("SELECT ")).toBe(true);
            expect(/[;]|--|\/\*|\*\//.test(stmt)).toBe(false);
            expect(stmt.includes(INJECTION_ROW)).toBe(false);
        }
        expect(storageCalls).not.toContain("hub-runtime-backup.json");
        expect(storageCalls).not.toContain("rowlogs-retired-backup.json");
    });

    it("list_reminders：fail-closed 笔记本/实时 blocks.box + 回收站/静音/健康隐私过滤 + 分页筛选", async () => {
        const { files } = makeFixture();
        const { reg, fetchCalls } = await boot({ files });
        const res = await call(reg, { action: "list_reminders" });
        expect(res.ok).toBe(true);
        expect(res.data.total).toBe(2);
        expect(res.data.reminders.map((r: any) => r.id).sort()).toEqual([
            `${OPEN_BLOCK}::medicine.expiry`,
            `${HEALTH_BLOCK}::health.checkup`,
        ]);
        const health = res.data.reminders.find((r: any) => r.moduleId === "health");
        expect(health.title).toBe("健康提醒（明细已隐藏）");
        expect("tag" in health).toBe(false);
        const medicine = res.data.reminders.find((r: any) => r.moduleId === "medicine");
        expect(medicine.title).toContain("药箱过期");
        expect(medicine.title.includes("13800138000")).toBe(false);
        expect(medicine.title).toContain("138****8000");
        expect(medicine.memberId).toBe("m1");
        expect("rowId" in medicine).toBe(false);
        expect("rowId" in health).toBe(false);
        expectNoSecrets(res);

        const byHealth = await call(reg, { action: "list_reminders", moduleId: "health" });
        expect(byHealth.data.total).toBe(1);
        expect(byHealth.data.reminders[0].title).toBe("健康提醒（明细已隐藏）");
        const byAssets = await call(reg, { action: "list_reminders", moduleId: "assets" });
        expect(byAssets.data.total).toBe(0);
        for (const moduleId of ["address", "locked", "unlocked"]) {
            const blocked = await call(reg, { action: "list_reminders", moduleId });
            expect(blocked.data.total, moduleId).toBe(0);
        }
        const byLevel = await call(reg, { action: "list_reminders", level: "soon" });
        expect(byLevel.data.total).toBe(2);
        expect((await call(reg, { action: "list_reminders", level: "overdue" })).data.total).toBe(0);
        const byMember = await call(reg, { action: "list_reminders", memberId: "m1" });
        expect(byMember.data.total).toBe(1);
        expect(byMember.data.reminders[0].moduleId).toBe("medicine");
        const withMuted = await call(reg, { action: "list_reminders", includeMuted: true });
        expect(withMuted.data.total).toBe(3);
        expect(withMuted.data.reminders.some((r: any) => r.id === `${MUTED_BLOCK}::medicine.expiry` && r.muted === true)).toBe(true);
        expectNoSecrets(withMuted);
        const page1 = await call(reg, { action: "list_reminders", limit: 1 });
        expect(page1.data.reminders).toHaveLength(1);
        expect(page1.data.nextCursor).toBe("1");
        const page2 = await call(reg, { action: "list_reminders", limit: 1, cursor: "1" });
        expect(page2.data.reminders).toHaveLength(1);
        expect(page2.data.reminders[0].id).not.toBe(page1.data.reminders[0].id);
        // SQL 始终是单条 SELECT 且不包含注入串
        for (const c of fetchCalls.filter((x) => x.endpoint === "/api/query/sql")) {
            const stmt = String(c.payload.stmt);
            expect(stmt.startsWith("SELECT ")).toBe(true);
            expect(/[;]|--|\/\*|\*\//.test(stmt)).toBe(false);
            expect(stmt.includes(INJECTION_ROW)).toBe(false);
        }
    });

    it("list_members / list_memos：free text 脱敏截断 ≤200、回收站过滤、不泄露联系人/凭据/已删项", async () => {
        const { files } = makeFixture();
        const { reg } = await boot({ files });
        const members = await call(reg, { action: "list_members" });
        expect(members.ok).toBe(true);
        expect(members.data.total).toBe(3); // m1,m2,m4；m3 在 trash[]
        const m1 = members.data.members.find((m: any) => m.id === "m1");
        expect(m1.name).toBe("张三");
        expect(m1.notes.length).toBeLessThanOrEqual(200);
        expect(m1.notes.includes("13800138000")).toBe(false);
        expect(m1.notes.includes("member@example.com")).toBe(false);
        expect(m1.notes.includes("sk-abcdefghijklmnopqrstuvwx")).toBe(false);
        expect(m1.notes.includes("SECRET_MEMBER_NOTE_TAIL")).toBe(false);
        expect(m1.hasEntityDoc).toBe(true);
        expect("contactSnapshot" in m1).toBe(false);
        expect("avItemId" in m1).toBe(false);
        expect("entityDocId" in m1).toBe(false);
        expect(members.data.members.some((m: any) => m.id === "m3")).toBe(false);
        expectNoSecrets(members);
        const child = await call(reg, { action: "list_members", role: "child" });
        expect(child.data.total).toBe(1);
        expect(child.data.members[0].id).toBe("m2");
        const page1 = await call(reg, { action: "list_members", limit: 1 });
        expect(page1.data.nextCursor).toBe("1");

        const memos = await call(reg, { action: "list_memos" });
        expect(memos.ok).toBe(true);
        expect(memos.data.total).toBe(1);
        const memo = memos.data.memos[0];
        expect(memo.id).toBe("memo1");
        expect(memo.pinned).toBe(true);
        expect(memo.done).toBe(false);
        expect(memo.title.length).toBeLessThanOrEqual(200);
        expect(memo.title.includes("13800138000")).toBe(false);
        expect(memo.title.includes("sk-abcdefghijklmnopqrstuvwx")).toBe(false);
        expect(memo.title.includes("SECRET_MEMO_TAIL")).toBe(false);
        expect(memo.category).toBe("医疗");
        expectNoSecrets(memos);
        const withDone = await call(reg, { action: "list_memos", includeDone: true });
        expect(withDone.data.total).toBe(2);
        expect(withDone.data.memos.some((m: any) => m.id === "memo2" && m.done === true && m.doneAt)).toBe(true);
        expect(withDone.data.memos.some((m: any) => m.id === "memo-trashed")).toBe(false);
        const byCategory = await call(reg, { action: "list_memos", category: "医疗" });
        expect(byCategory.data.total).toBe(1);
        expect((await call(reg, { action: "list_memos", category: "不存在" })).data.total).toBe(0);
    });

    it("访客模式 guestModeActive：成员遮蔽、健康/非白名单模块隐藏、转录脱敏与分类隐藏", async () => {
        const { files } = makeFixture({ guest: true });
        const { reg } = await boot({ files });
        const members = await call(reg, { action: "list_members" });
        expect(members.ok).toBe(true);
        expect(members.data.guestModeActive).toBe(true);
        expect(members.data.total).toBe(3);
        for (const member of members.data.members) {
            expect(Object.keys(member).sort()).toEqual(["id", "name", "role"]);
            expect(member.name).not.toBe("张三");
            expect(member.name).not.toBe("李四");
        }
        expect(members.data.members.find((m: any) => m.id === "m1").name).toBe("张*");
        expect(members.data.members.find((m: any) => m.id === "m2").name).toBe("李*");
        expect(members.data.members.find((m: any) => m.id === "m4").name).toBe("_********");
        expect(JSON.stringify(members.data).includes("过敏原")).toBe(false);
        expectNoSecrets(members);

        const reminders = await call(reg, { action: "list_reminders" });
        expect(reminders.ok).toBe(true);
        expect(reminders.data.guestModeActive).toBe(true);
        expect(reminders.data.total).toBe(1);
        expect(reminders.data.reminders[0].moduleId).toBe("medicine");
        expect("memberId" in reminders.data.reminders[0]).toBe(false);
        expect(reminders.data.reminders[0].title.includes("13800138000")).toBe(false);
        expectNoSecrets(reminders);

        const stats = await call(reg, { action: "stats" });
        expect(stats.ok).toBe(true);
        expect(stats.data.guestModeActive).toBe(true);
        expect(stats.data.enabledModules).toEqual(["medicine", "address"]);
        expect(stats.data.enabledModuleCount).toBe(2);
        expect(stats.data.reminderCount).toBe(1);
        expect(stats.data.reminderCounts).toEqual({ overdue: 0, soon: 1, lead: 0, later: 0 });
        expect(stats.data.memberCount).toBe(3);
        expect(stats.data.rowlogEntryCount).toBe(3);
        expect(stats.data.ledgerRowCount).toBe(4);
        expect(stats.data.ledgerModules).toEqual([{ moduleId: "medicine", rowCount: 4 }]);
        expect(stats.data.dataPartial).toBeUndefined();
        expectNoSecrets(stats);

        const memos = await call(reg, { action: "list_memos" });
        expect(memos.ok).toBe(true);
        expect(memos.data.total).toBe(1);
        expect("category" in memos.data.memos[0]).toBe(false);
        expect(memos.data.memos[0].title).toBe("健康提醒（明细已隐藏）");
        expect(memos.data.memos[0].title.includes("13800138000")).toBe(false);
        expectNoSecrets(memos);

        const guestMemberFilter = await call(reg, { action: "list_reminders", memberId: "m1" });
        expect(guestMemberFilter.ok).toBe(false);
        expect(guestMemberFilter.error.code).toBe("INVALID_ARGUMENT");
        const guestCategoryFilter = await call(reg, { action: "list_memos", category: "医疗" });
        expect(guestCategoryFilter.ok).toBe(false);
        expect(guestCategoryFilter.error.code).toBe("INVALID_ARGUMENT");
    });

    it("原样原型键防护：输入过滤拒绝 __proto__/constructor/prototype，数据侧跳过保留键且不污染原型", async () => {
        const { files } = makeFixture();
        const { reg } = await boot({ files });
        for (const key of ["__proto__", "constructor", "prototype"]) {
            const byModule = await call(reg, { action: "list_reminders", moduleId: key });
            expect(byModule.ok).toBe(false);
            expect(byModule.error.code).toBe("INVALID_ARGUMENT");
            const byMember = await call(reg, { action: "list_reminders", memberId: key });
            expect(byMember.ok).toBe(false);
            expect(byMember.error.code).toBe("INVALID_ARGUMENT");
            const byCategory = await call(reg, { action: "list_memos", category: key });
            expect(byCategory.ok).toBe(false);
            expect(byCategory.error.code).toBe("INVALID_ARGUMENT");
        }
        expect((await call(reg, { action: "list_reminders", moduleId: "toString" })).ok).toBe(true);
        expect(({} as any).polluted).toBeUndefined();
        const stats = await call(reg, { action: "stats" });
        expect(stats.ok).toBe(true);
        expect(stats.data.enabledModules.includes("__proto__")).toBe(false);
    });

    it("参数与 schema 边界", async () => {
        const { files } = makeFixture();
        const { reg } = await boot({ files });
        const cases: Array<Record<string, unknown>> = [
            { action: "nope" },
            {},
            { action: "stats", bogus: 1 },
            { action: "stats", dryRun: true },
            { action: "list_reminders", limit: 51 },
            { action: "list_reminders", limit: 0 },
            { action: "list_reminders", offset: -1 },
            { action: "list_reminders", cursor: "not-a-cursor" },
            { action: "list_reminders", level: "urgent" },
            { action: "list_members", role: "boss" },
            { action: "list_members", limit: "10" },
            { action: "list_memos", includeDone: "yes" },
            { action: "list_reminders", moduleId: "x".repeat(41) },
            { action: "list_reminders", memberId: "x".repeat(81) },
        ];
        for (const input of cases) {
            const res = await call(reg, input);
            expect(res.ok, JSON.stringify(input)).toBe(false);
        }
        const badBool = await call(reg, { action: "list_memos", includeDone: "yes" });
        expect(badBool.error.code).toBe("INVALID_ARGUMENT");
        const badLevel = await call(reg, { action: "list_reminders", level: "urgent" });
        expect(badLevel.error.code).toBe("INVALID_ARGUMENT");
    });

    it("dataPartial 与 fail-closed：corrupt/missing/IO 错误/AV/笔记本/SQL 失败绝不误报为正常或泄露", async () => {
        // 1) hub-runtime 损坏 -> stats/list_memos/list_reminders 均 ok + dataPartial；list_members 按访客 fail-closed
        const corruptRuntime = makeFixture();
        corruptRuntime.files["hub-runtime.json"] = "{not-json";
        const boot1 = await boot({ files: corruptRuntime.files });
        const stats1 = await call(boot1.reg, { action: "stats" });
        expect(stats1.ok).toBe(true);
        expect(stats1.data.dataPartial).toBe(true);
        expect(stats1.data.reminderCount).toBe(0);
        expect(stats1.data.memoCount).toBe(0);
        const rem1 = await call(boot1.reg, { action: "list_reminders" });
        expect(rem1.ok).toBe(true);
        expect(rem1.data.dataPartial).toBe(true);
        expect(rem1.data.total).toBe(0);
        const memos1 = await call(boot1.reg, { action: "list_memos" });
        expect(memos1.ok).toBe(true);
        expect(memos1.data.dataPartial).toBe(true);
        expect(memos1.data.total).toBe(0);
        const members1 = await call(boot1.reg, { action: "list_members" });
        expect(members1.ok).toBe(true);
        expect(members1.data.dataPartial).toBe(true);
        expect(members1.data.guestModeActive).toBe(true);
        expect(members1.data.members.every((m: any) => Object.keys(m).sort().join(",") === "id,name,role")).toBe(true);

        // 2) settings 损坏 -> 无法验证 dbRefs，fail-closed 隐藏全部缓存提醒
        const corruptSettings = makeFixture();
        corruptSettings.files["settings.json"] = "{bad-settings";
        const boot2 = await boot({ files: corruptSettings.files });
        const rem2 = await call(boot2.reg, { action: "list_reminders" });
        expect(rem2.ok).toBe(true);
        expect(rem2.data.total).toBe(0);
        expect(rem2.data.dataPartial).toBe(true);
        const stats2 = await call(boot2.reg, { action: "stats" });
        expect(stats2.data.dataPartial).toBe(true);
        expect(stats2.data.enabledModuleCount).toBe(0);

        // 3) 全缺失（全新安装）：零值且不误报 dataPartial
        const empty = await boot({ files: {} });
        const emptyStats = await call(empty.reg, { action: "stats" });
        expect(emptyStats.ok).toBe(true);
        expect(emptyStats.data.memberCount).toBe(0);
        expect(emptyStats.data.reminderCount).toBe(0);
        expect(emptyStats.data.memoCount).toBe(0);
        expect(emptyStats.data.dataPartial).toBeUndefined();
        for (const action of ["list_reminders", "list_members", "list_memos"]) {
            const res = await call(empty.reg, { action });
            expect(res.ok).toBe(true);
            expect(res.data.total).toBe(0);
            expect(res.data.dataPartial).toBeUndefined();
        }

        // 4) rowlogs 损坏
        const corruptRowlogs = makeFixture();
        corruptRowlogs.files["rowlogs.json"] = "{oops";
        const boot3 = await boot({ files: corruptRowlogs.files });
        const stats3 = await call(boot3.reg, { action: "stats" });
        expect(stats3.data.dataPartial).toBe(true);
        expect(stats3.data.rowlogEntryCount).toBe(0);

        // 5) AV 读失败 / lsNotebooks 失败 / SQL 失败 -> fail-closed + dataPartial
        const base = makeFixture();
        const bootAv = await boot({ files: base.files, avRows: { "av-med": new Error("av broken"), "av-health": 7 } });
        const statsAv = await call(bootAv.reg, { action: "stats" });
        expect(statsAv.data.dataPartial).toBe(true);
        expect(statsAv.data.ledgerModules).toEqual([{ moduleId: "health", rowCount: 7 }]);
        const bootLs = await boot({ files: base.files, notebooksError: true });
        const remLs = await call(bootLs.reg, { action: "list_reminders" });
        expect(remLs.ok).toBe(true);
        expect(remLs.data.total).toBe(0);
        expect(remLs.data.dataPartial).toBe(true);
        const statsLs = await call(bootLs.reg, { action: "stats" });
        expect(statsLs.data.dataPartial).toBe(true);
        const bootSql = await boot({ files: base.files, sqlError: true });
        const remSql = await call(bootSql.reg, { action: "list_reminders" });
        expect(remSql.ok).toBe(true);
        expect(remSql.data.total).toBe(0);
        expect(remSql.data.dataPartial).toBe(true);

        // 6) 存储错误含敏感串：响应与日志均不泄露
        const secretErrorFiles = makeFixture().files;
        secretErrorFiles["hub-runtime.json"] = new Error("disk io error Authorization: Bearer SECRET_STORAGE_ERROR_TOKEN_123456");
        const bootErr = await boot({ files: secretErrorFiles });
        const statsErr = await call(bootErr.reg, { action: "stats" });
        expect(statsErr.ok).toBe(true);
        expect(statsErr.data.dataPartial).toBe(true);
        expect(JSON.stringify(statsErr).includes("SECRET_STORAGE_ERROR_TOKEN_123456")).toBe(false);
        expect([...bootErr.infoLogs, ...bootErr.warnLogs].join("\n").includes("SECRET_STORAGE_ERROR_TOKEN_123456")).toBe(false);
    });

    it("settings 缺 enabledModules 时按 dbRefs 兜底枚举可读模块（仍跳过原型保留键与不可访问本）", async () => {
        const { files } = makeFixture({ settingsOverride: { enabledModules: undefined } });
        const { reg } = await boot({ files });
        const stats = await call(reg, { action: "stats" });
        expect(stats.ok).toBe(true);
        expect(stats.data.enabledModuleCount).toBe(6);
        expect(stats.data.enabledModules).toEqual(["medicine", "health", "assets", "address", "locked", "unlocked"]);
        expect(stats.data.enabledModules.includes("__proto__")).toBe(false);
        expect(stats.data.ledgerRowCount).toBe(11);
        expect(stats.data.rowlogEntryCount).toBe(4);
        expect(stats.data.memberCount).toBe(3);
    });

    it("H2：cache.reminders 空数组权威不复活；旧回退源过滤 handled/handledYear/handledUntil/snoozed 且坏表 fail-closed", async () => {
        const base = makeFixture();
        const rt = base.runtime as any;
        rt.cache.reminders = [];
        rt.reminders = [
            { id: "legacy-1::medicine.expiry", moduleId: "medicine", ruleKey: "expiry", rowId: OPEN_BLOCK, title: "legacy root", dueDate: "2026-12-30", daysLeft: 2, level: "soon" },
        ];
        rt.cache.byModule = {
            medicine: { reminders: [{ id: "legacy-2::medicine.expiry", moduleId: "medicine", ruleKey: "expiry", rowId: OPEN_BLOCK, title: "legacy module", dueDate: "2026-12-30", daysLeft: 2, level: "soon" }] },
        };
        const emptyCache = await boot({ files: base.files });
        const remEmpty = await call(emptyCache.reg, { action: "list_reminders" });
        expect(remEmpty.ok).toBe(true);
        expect(remEmpty.data.total).toBe(0);
        const statsEmpty = await call(emptyCache.reg, { action: "stats" });
        expect(statsEmpty.data.reminderCount).toBe(0);

        const year = new Date().getFullYear();
        const fallback = makeFixture();
        const frt = fallback.runtime as any;
        delete frt.cache;
        const makeRem = (id: string, dueDate: string) => ({
            id, moduleId: "medicine", ruleKey: "expiry", rowId: OPEN_BLOCK, title: id, dueDate, daysLeft: 2, level: "soon",
        });
        frt.reminders = [
            makeRem("r-handled::medicine.expiry", `${year}-12-30`),
            makeRem("r-year::medicine.expiry", `${year}-12-30`),
            makeRem("r-until::medicine.expiry", `${year}-12-30`),
            makeRem("r-snooze::medicine.expiry", `${year}-12-30`),
            makeRem("r-keep::medicine.expiry", `${year}-12-30`),
        ];
        frt.handled = { "r-handled::medicine.expiry": { at: "2026-12-20" } };
        frt.handledYear = { "r-year::medicine.expiry": year };
        frt.handledUntil = { "r-until::medicine.expiry": `${year}-12-31` };
        frt.snoozed = { "r-snooze::medicine.expiry": `${year}-12-31` };
        const fb = await boot({ files: fallback.files });
        const remFb = await call(fb.reg, { action: "list_reminders" });
        expect(remFb.ok).toBe(true);
        expect(remFb.data.reminders.map((r: any) => r.id)).toEqual(["r-keep::medicine.expiry"]);

        const bad = makeFixture();
        const brt = bad.runtime as any;
        delete brt.cache;
        brt.reminders = [makeRem("r-bad::medicine.expiry", `${year}-12-30`)];
        brt.handled = "unreadable";
        const badBoot = await boot({ files: bad.files });
        const remBad = await call(badBoot.reg, { action: "list_reminders" });
        expect(remBad.ok).toBe(true);
        expect(remBad.data.total).toBe(0);
    });

    it("H3：ledger/rowlogs 复用实时 blocks.box，复核 AV 文档归属；块缺失/SQL 失败 fail-closed + dataPartial", async () => {
        const { files } = makeFixture();
        const moved = await boot({ files, blockBoxes: { [HEALTH_AV_BLOCK]: "nb-closed" } });
        const statsMoved = await call(moved.reg, { action: "stats" });
        expect(statsMoved.ok).toBe(true);
        expect(statsMoved.data.ledgerModules).toEqual([{ moduleId: "medicine", rowCount: 4 }]);
        expect(statsMoved.data.ledgerRowCount).toBe(4);
        expect(statsMoved.data.dataPartial).toBeUndefined();
        const avIdsMoved = moved.fetchCalls.filter((c) => c.endpoint === "/api/av/renderAttributeView").map((c) => c.payload.id);
        expect(avIdsMoved).toEqual(["av-med"]);

        const missing = await boot({ files, blockBoxes: { [HEALTH_AV_BLOCK]: "" } });
        const statsMissing = await call(missing.reg, { action: "stats" });
        expect(statsMissing.data.dataPartial).toBe(true);
        expect(statsMissing.data.ledgerModules).toEqual([{ moduleId: "medicine", rowCount: 4 }]);
        const avIdsMissing = missing.fetchCalls.filter((c) => c.endpoint === "/api/av/renderAttributeView").map((c) => c.payload.id);
        expect(avIdsMissing).toEqual(["av-med"]);

        const sqlFail = await boot({ files, sqlError: true });
        const statsSql = await call(sqlFail.reg, { action: "stats" });
        expect(statsSql.data.dataPartial).toBe(true);
        expect(statsSql.data.ledgerRowCount).toBe(0);
    });

    it("H4/M1/M4/M5/M6：脱敏边界、缺 rowCount、空 runtime/缺 settings、保留键与模块域收回站", async () => {
        // M1/H4：base64 data URI、+86/0086/横杠/空格手机号、紧贴前缀证件号、邮箱；跨截断边界先脱敏
        const fixture = makeFixture();
        const rt = fixture.runtime as any;
        const sensitive = "+8613800138000 008613800138000 138-0013-8000 138 0013 8000 A110101199001011234 11010119900101123X data:image/png;base64,QUJDREVGR0hJSktMTU5PUFFSU1RVVldYWVo= a@b.com";
        rt.memos.push({ id: "memo-sensitive", title: sensitive, dueDate: "2026-12-29", createdAt: "2026-12-20T00:00:00.000Z", category: "普通" });
        rt.memos.push({ id: "memo-emoji", title: `😀`.repeat(150) + "尾巴", dueDate: "2026-12-29", createdAt: "2026-12-20T00:00:00.000Z", category: "普通" });
        const b = await boot({ files: fixture.files });
        const normalMemos = await call(b.reg, { action: "list_memos", limit: 50 });
        expect(normalMemos.ok).toBe(true);
        const sensitiveMemo = normalMemos.data.memos.find((m: any) => m.id === "memo-sensitive");
        expect(sensitiveMemo).toBeTruthy();
        for (const raw of [
            "+8613800138000", "8613800138000", "008613800138000", "138-0013-8000", "138 0013 8000",
            "110101199001011234", "11010119900101123X", "QUJDREVGR0hJSktMTU5PUFFSU1RVVldYWVo=", "a@b.com",
        ]) {
            expect(sensitiveMemo.title.includes(raw), `raw secret leaked: ${raw}`).toBe(false);
        }
        expect(sensitiveMemo.title).toContain("+86138****8000");
        expect(sensitiveMemo.title).toContain("0086138****8000");
        expect(sensitiveMemo.title).toContain("A11****34");
        expect(sensitiveMemo.title).toContain("11****3X");
        expect(sensitiveMemo.title).toContain("[data-uri]");
        expect(sensitiveMemo.title).toContain("***@b.com");
        const emojiMemo = normalMemos.data.memos.find((m: any) => m.id === "memo-emoji");
        expect(emojiMemo.title.length).toBeLessThanOrEqual(200);
        expect(/[\uD800-\uDBFF]$/.test(emojiMemo.title)).toBe(false);
        expect(normalMemos.data.memos.find((m: any) => m.id === "memo1").title).not.toBe("健康提醒（明细已隐藏）");

        const shortTransport = createKernelReadonlyTransport({
            storage: { get: async () => { throw new Error("😀".repeat(100)); } },
            client: { fetch: async () => { throw new Error("unexpected"); } },
        } as any);
        const shortError = await shortTransport.readStorage("x");
        expect(shortError.status).toBe("error");
        if (shortError.status === "error") {
            expect(/[\uD800-\uDBFF]$/.test(shortError.message)).toBe(false);
            expect(shortError.message.endsWith("…")).toBe(true);
        }

        // M4：缺 rowCount 且返回满页 -> partial 且不计入；空 rows 才可当 0
        const m4Missing = await boot({ files: makeFixture().files, avRows: { "av-med": { rows: [{}], columns: [] }, "av-health": 7 } });
        const s4Missing = await call(m4Missing.reg, { action: "stats" });
        expect(s4Missing.data.dataPartial).toBe(true);
        expect(s4Missing.data.ledgerModules).toEqual([{ moduleId: "health", rowCount: 7 }]);
        expect(s4Missing.data.ledgerRowCount).toBe(7);
        const m4Empty = await boot({ files: makeFixture().files, avRows: { "av-med": { rows: [], columns: [] }, "av-health": 7 } });
        const s4Empty = await call(m4Empty.reg, { action: "stats" });
        expect(s4Empty.data.dataPartial).toBeUndefined();
        expect(s4Empty.data.ledgerModules).toEqual([{ moduleId: "medicine", rowCount: 0 }, { moduleId: "health", rowCount: 7 }]);

        // M5：0 字节 runtime 按损坏 fail-closed；settings 缺失但有缓存提醒 -> dataPartial
        const emptyRuntime = makeFixture();
        emptyRuntime.files["hub-runtime.json"] = "";
        const er = await boot({ files: emptyRuntime.files });
        const erStats = await call(er.reg, { action: "stats" });
        expect(erStats.ok).toBe(true);
        expect(erStats.data.dataPartial).toBe(true);
        expect(erStats.data.guestModeActive).toBe(true);
        for (const action of ["list_reminders", "list_members", "list_memos"]) {
            const res = await call(er.reg, { action });
            expect(res.ok).toBe(true);
            expect(res.data.dataPartial).toBe(true);
            expect(res.data.guestModeActive).toBe(true);
        }
        const missingSettings = makeFixture();
        delete missingSettings.files["settings.json"];
        const ms = await boot({ files: missingSettings.files });
        const msStats = await call(ms.reg, { action: "stats" });
        expect(msStats.data.dataPartial).toBe(true);
        const msRem = await call(ms.reg, { action: "list_reminders" });
        expect(msRem.data.dataPartial).toBe(true);
        const msMembers = await call(ms.reg, { action: "list_members" });
        expect(msMembers.data.dataPartial).toBe(true);
        const msMemos = await call(ms.reg, { action: "list_memos" });
        expect(msMemos.data.dataPartial).toBe(true);

        // M6：保留键 id 跳过；moduleId 级收回站不跨模块误伤
        const scoped = makeFixture();
        const srt = scoped.runtime as any;
        (scoped.settings.members as any[]).push({ id: "__proto__", name: "坏成员", role: "other" });
        srt.memos.push({ id: "__proto__", title: "坏备忘", dueDate: "2026-12-29", createdAt: "2026-12-20T00:00:00.000Z" });
        srt.cache.reminders.push({ id: "__proto__", moduleId: "medicine", ruleKey: "expiry", rowId: OPEN_BLOCK, title: "坏提醒", dueDate: "2026-12-29", daysLeft: 1, level: "overdue" });
        srt.trash.push({ id: "__proto__", moduleId: "medicine", title: "x", deletedAt: "2026-12-27T00:00:00.000Z", rowSnapshot: {} });
        srt.trash.push({ id: HEALTH_BLOCK, moduleId: "medicine", title: "x", deletedAt: "2026-12-27T00:00:00.000Z", rowSnapshot: {} });
        srt.trash.push({ id: OPEN_BLOCK, moduleId: "health", title: "x", deletedAt: "2026-12-27T00:00:00.000Z", rowSnapshot: {} });
        const sb = await boot({ files: scoped.files });
        const sStats = await call(sb.reg, { action: "stats" });
        expect(sStats.data.reminderCount).toBe(2);
        expect(sStats.data.memberCount).toBe(3);
        expect(sStats.data.memoCount).toBe(2);
        const sRem = await call(sb.reg, { action: "list_reminders" });
        expect(sRem.data.reminders.map((r: any) => r.id).sort()).toEqual([
            `${OPEN_BLOCK}::medicine.expiry`,
            `${HEALTH_BLOCK}::health.checkup`,
        ]);
        const sMembers = await call(sb.reg, { action: "list_members" });
        expect(sMembers.data.members.some((m: any) => m.id === "__proto__")).toBe(false);
        const sMemos = await call(sb.reg, { action: "list_memos" });
        expect(sMemos.data.memos.some((m: any) => m.id === "__proto__")).toBe(false);
        expect(({} as any).polluted).toBeUndefined();
    });

    it("list_software：只读分页读软件台账、筛选/脱敏/回收站/访客 fail-closed", async () => {
        const SOFTWARE_AV_BLOCK = "20261228000200-softblk";
        const SOFTWARE_AV_DOC = "20261228000201-sftdoc1";
        const makeSoftwareFiles = (options: { guest?: boolean } = {}) => {
            const fixture = makeFixture();
            const settings = fixture.files["settings.json"] as any;
            settings.enabledModules = [...settings.enabledModules, "software"];
            settings.dbRefs = {
                ...settings.dbRefs,
                software: { notebook: "nb-open", avId: "av-software", avBlockId: SOFTWARE_AV_BLOCK, docId: SOFTWARE_AV_DOC },
            };
            const runtime = fixture.files["hub-runtime.json"] as any;
            runtime.guestModeActive = Boolean(options.guest);
            runtime.trash.push({ id: "s-row-trashed", moduleId: "software", title: "SECRET_SOFTWARE_TRASHED", deletedAt: "2026-12-27T00:00:00.000Z", rowSnapshot: {} });
            return fixture.files;
        };
        const longDesc = `软件长描述 联系 13800138000 ${"长".repeat(220)} SECRET_SOFTWARE_DESC_TAIL`;
        const columns = [
            { id: "c-name", name: "name", type: "text" },
            { id: "c-platform", name: "platform", type: "mSelect" },
            { id: "c-category", name: "category", type: "select" },
            { id: "c-url", name: "url", type: "url" },
            { id: "c-summary", name: "summary", type: "text" },
            { id: "c-description", name: "description", type: "text" },
            { id: "c-usage", name: "usage_status", type: "select" },
            { id: "c-billing", name: "billing", type: "select" },
            { id: "c-rating", name: "rating", type: "number" },
            { id: "c-tags", name: "tags", type: "mSelect" },
            { id: "c-license", name: "license", type: "text" },
            { id: "c-github", name: "github_repo", type: "text" },
        ];
        const cell = (id: string, value: unknown) => ({ id, value });
        const view = {
            rowCount: 3,
            columns,
            rows: [
                {
                    id: "s-row-1",
                    cells: [
                        cell("c-name", { type: "text", text: { content: "截图工具 联系 13800138000" } }),
                        cell("c-platform", { type: "mSelect", mSelect: [{ content: "win" }, { content: "macos" }] }),
                        cell("c-category", { type: "select", select: { content: "efficiency" }, mSelect: [{ content: "efficiency" }] }),
                        cell("c-url", { type: "url", url: { content: "https://github.com/acme/shot" } }),
                        cell("c-summary", { type: "text", text: { content: "截图与 OCR 识别" } }),
                        cell("c-description", { type: "text", text: { content: longDesc } }),
                        cell("c-usage", { type: "select", select: { content: "primary" } }),
                        cell("c-billing", { type: "select", select: { content: "free_oss" } }),
                        cell("c-rating", { type: "number", number: { content: 5, isNotEmpty: true } }),
                        cell("c-tags", { type: "mSelect", mSelect: [{ content: "截图" }, { content: "OCR" }] }),
                        cell("c-license", { type: "text", text: { content: "MIT" } }),
                        cell("c-github", { type: "text", text: { content: "acme/shot" } }),
                    ],
                },
                {
                    id: "s-row-2",
                    cells: [
                        cell("c-name", { type: "text", text: { content: "音乐播放器" } }),
                        cell("c-platform", { type: "mSelect", mSelect: [{ content: "web" }] }),
                        cell("c-category", { type: "select", select: { content: "media" } }),
                        cell("c-summary", { type: "text", text: { content: "在线听歌" } }),
                        cell("c-usage", { type: "select", select: { content: "backup" } }),
                        cell("c-billing", { type: "select", select: { content: "subscription" } }),
                        cell("c-rating", { type: "number", number: { content: 3, isNotEmpty: true } }),
                    ],
                },
                {
                    id: "s-row-trashed",
                    cells: [cell("c-name", { type: "text", text: { content: "SECRET_SOFTWARE_TRASHED" } })],
                },
            ],
        };
        const { reg, fetchCalls } = await boot({
            files: makeSoftwareFiles(),
            blockBoxes: { [SOFTWARE_AV_BLOCK]: "nb-open", [SOFTWARE_AV_DOC]: "nb-open" },
            avRows: { "av-software": view },
        });
        const res = await call(reg, { action: "list_software" });
        expect(res.ok).toBe(true);
        expect(res.data.total).toBe(2);
        expect(res.data.software.map((s: any) => s.name)).toEqual(["截图工具 联系 138****8000", "音乐播放器"]);
        const first = res.data.software[0];
        expect(first.platforms).toEqual(["win", "macos"]);
        expect(first.category).toBe("efficiency");
        expect(first.url).toBe("https://github.com/acme/shot");
        expect(first.rating).toBe(5);
        expect(first.tags).toEqual(["截图", "OCR"]);
        expect(first.license).toBe("MIT");
        expect(first.githubRepo).toBe("acme/shot");
        expect(first.description.length).toBeLessThanOrEqual(200);
        expect(first.description.endsWith("…")).toBe(true);
        const raw = JSON.stringify(res);
        expect(raw.includes("SECRET_SOFTWARE_TRASHED")).toBe(false);
        expect(raw.includes("SECRET_SOFTWARE_DESC_TAIL")).toBe(false);
        expect(raw.includes("13800138000")).toBe(false);
        const avCalls = fetchCalls.filter((c) => c.endpoint === "/api/av/renderAttributeView");
        expect(avCalls.length).toBeGreaterThan(0);
        expect(avCalls.every((c) => c.payload.id === "av-software" && c.payload.pageSize === 500)).toBe(true);
        expect(avCalls.every((c) => c.payload.blockID === SOFTWARE_AV_BLOCK)).toBe(true);

        expect((await call(reg, { action: "list_software", platform: "web" })).data.software.map((s: any) => s.name)).toEqual(["音乐播放器"]);
        expect((await call(reg, { action: "list_software", category: "media" })).data.total).toBe(1);
        expect((await call(reg, { action: "list_software", usageStatus: "primary" })).data.total).toBe(1);
        expect((await call(reg, { action: "list_software", billing: "subscription" })).data.total).toBe(1);
        expect((await call(reg, { action: "list_software", query: "ocr" })).data.total).toBe(1);
        expect((await call(reg, { action: "list_software", query: "不存在的关键词" })).data.total).toBe(0);
        expect((await call(reg, { action: "list_software", limit: 1 })).data.nextCursor).toBe("1");
        const badCategory = await call(reg, { action: "list_software", category: "__proto__" });
        expect(badCategory.ok).toBe(false);
        const badPlatform = await call(reg, { action: "list_software", platform: "plan9" });
        expect(badPlatform.ok).toBe(false);

        // 访客模式 fail-closed：不暴露任何软件条目
        const guestBoot = await boot({
            files: makeSoftwareFiles({ guest: true }),
            blockBoxes: { [SOFTWARE_AV_BLOCK]: "nb-open", [SOFTWARE_AV_DOC]: "nb-open" },
            avRows: { "av-software": view },
        });
        const guestRes = await call(guestBoot.reg, { action: "list_software" });
        expect(guestRes.ok).toBe(true);
        expect(guestRes.data.total).toBe(0);
        expect(guestRes.data.software).toEqual([]);
        expect(guestRes.data.guestModeActive).toBe(true);

        // 未启用 software 模块时不读取任何 AV
        const disabledBoot = await boot({ files: makeFixture().files });
        const disabledRes = await call(disabledBoot.reg, { action: "list_software" });
        expect(disabledRes.ok).toBe(true);
        expect(disabledRes.data.total).toBe(0);
        expect(disabledBoot.fetchCalls.some((c) => c.endpoint === "/api/av/renderAttributeView" && c.payload.id === "av-software")).toBe(false);
    });

    it("get_av_collection_scopes：3.9.2 原生收集范围只读查询、字段白名单与边界 fail-closed", async () => {
        const { files } = makeFixture();
        const booted = await boot({ files });
        const res = await call(booted.reg, { action: "get_av_collection_scopes" });
        expect(res.ok).toBe(true);
        expect(res.data.scopeKind).toBe("normal");
        expect(res.data.count).toBe(2);
        expect(res.data.views).toEqual([
            {
                avID: "av-med",
                scopes: [{
                    notebookIDs: ["nb-open"],
                    documentIDs: [MED_AV_DOC],
                    documentDepth: 0,
                    includeSelectedDocuments: false,
                }],
            },
            { avID: "av-health", scopes: [null] },
        ]);
        expect(res.data.dataPartial).toBeUndefined();
        const raw = JSON.stringify(res);
        for (const secret of ["SECRET_SCOPE_RULE_NAME", "SECRET_SCOPE_TAG", "secretRuleName", "actions"]) {
            expect(raw.includes(secret), `leaked ${secret}`).toBe(false);
        }
        const scopeCalls = booted.fetchCalls.filter((c) => c.endpoint === "/api/av/getAttributeViewCollectionScopes");
        expect(scopeCalls).toHaveLength(1);
        expect(scopeCalls[0].payload).toEqual({});

        const encrypted = await call(booted.reg, { action: "get_av_collection_scopes", encryptedNotebook: "20261230000000-encnb01" });
        expect(encrypted.ok).toBe(true);
        expect(encrypted.data.scopeKind).toBe("encrypted");
        const encryptedCall = booted.fetchCalls.filter((c) => c.endpoint === "/api/av/getAttributeViewCollectionScopes").pop();
        expect(encryptedCall!.payload).toEqual({ encryptedNotebook: "20261230000000-encnb01" });

        for (const bad of ["../storage", "short", "20261230000000-enc nb"]) {
            const badRes = await call(booted.reg, { action: "get_av_collection_scopes", encryptedNotebook: bad });
            expect(badRes.ok).toBe(false);
            expect(badRes.error.code).toBe("INVALID_ARGUMENT");
        }
        expect(booted.fetchCalls.filter((c) => c.endpoint === "/api/av/getAttributeViewCollectionScopes")).toHaveLength(2);

        // 访客模式拒绝且零网络调用；上游失败/响应非数组 fail-closed 且不泄露上游错误原文
        const guestBoot = await boot({ files: makeFixture({ guest: true }).files });
        const guestRes = await call(guestBoot.reg, { action: "get_av_collection_scopes" });
        expect(guestRes.ok).toBe(false);
        expect(guestRes.error.code).toBe("INVALID_ARGUMENT");
        expect(guestBoot.fetchCalls.filter((c) => c.endpoint === "/api/av/getAttributeViewCollectionScopes")).toHaveLength(0);

        const errorBoot = await boot({ files, scopesError: true });
        const errorRes = await call(errorBoot.reg, { action: "get_av_collection_scopes" });
        expect(errorRes.ok).toBe(false);
        expect(errorRes.error.code).toBe("AV_COLLECTION_SCOPES_UNAVAILABLE");
        expect(JSON.stringify(errorRes).includes("SECRET_UPSTREAM_SCOPE_MARKER")).toBe(false);

        const badShape = await boot({ files, scopeRows: null });
        const badShapeRes = await call(badShape.reg, { action: "get_av_collection_scopes" });
        expect(badShapeRes.ok).toBe(false);
        expect(badShapeRes.error.code).toBe("AV_COLLECTION_SCOPES_UNAVAILABLE");

        // 畸形条目/非法 ID/非数组 scopes：白名单净化、null 保留、partial 标记
        const weird = await boot({
            files,
            scopeRows: [
                {
                    avID: "av-1",
                    scopes: [{
                        notebookIDs: ["nb-a", "nb-a", "bad id", "../x"],
                        documentIDs: [],
                        documentDepth: -1,
                        includeSelectedDocuments: "yes",
                        secret: "x",
                    }],
                },
                { avID: "../bad", scopes: [] },
                null,
                { avID: "av-2", scopes: "not-array" },
            ],
        });
        const weirdRes = await call(weird.reg, { action: "get_av_collection_scopes" });
        expect(weirdRes.ok).toBe(true);
        expect(weirdRes.data.count).toBe(2);
        expect(weirdRes.data.views).toEqual([
            { avID: "av-1", scopes: [{ notebookIDs: ["nb-a"] }] },
            { avID: "av-2", scopes: [] },
        ]);
        expect(weirdRes.data.dataPartial).toBe(true);
    });

    it("dist/kernel.js：goja 静态扫（含 ES2015 降级）与无 DOM 沙箱 vm 冒烟", async () => {
        const kernelPath = path.resolve(process.cwd(), "dist/kernel.js");
        if (!fs.existsSync(kernelPath)) {
            console.warn("dist/kernel.js missing; run pnpm build to enable bundle smoke");
            return;
        }
        const code = fs.readFileSync(kernelPath, "utf8");
        expect(code.length).toBeGreaterThan(1000);
        const forbidden: Array<[string, RegExp]> = [
            ["unicode property", /\\p\{/],
            ["window", /\bwindow\b/],
            ["crypto", /\bcrypto\b/],
            ["setTimeout", /\bsetTimeout\b/],
            ["document", /\bdocument\b/],
            ["process.", /\bprocess\./],
            ["node:", /\bnode:/],
            ["globalThis", /\bglobalThis\b/],
            ["Buffer", /\bBuffer\b/],
            ["localStorage", /\blocalStorage\b/],
            ["require(", /\brequire\s*\(/],
            ["module.exports", /\bmodule\.exports\b/],
            ["regex lookbehind", /\(\?<[=!]/],
            [".at(", /\.at\s*\(/],
            ["replaceAll", /\breplaceAll\s*\(/],
            ["Object.hasOwn", /\bObject\.hasOwn\b/],
            ["optional chaining", /\?\./],
            ["nullish coalescing", /\?\?/],
            ["optional catch", /\bcatch\s*\{/],
            ["Intl.", /\bIntl\./],
            ["TextEncoder", /\bTextEncoder\b/],
            ["new URL", /\bnew\s+URL\b/],
            ["bare fetch(", /(^|[^.\w$])fetch\s*\(/],
            [".flatMap(", /\.flatMap\s*\(/],
            ["fromEntries", /\bfromEntries\b/],
            [".matchAll(", /\.matchAll\s*\(/],
            [".trimStart/.trimEnd", /\.(?:trimStart|trimEnd)\s*\(/],
            ["allSettled", /\ballSettled\b/],
            ["BigInt", /\bBigInt\b/],
        ];
        for (const [label, pattern] of forbidden) {
            expect(pattern.test(code), `dist/kernel.js forbidden ${label}`).toBe(false);
        }

        const { files } = makeFixture();
        const mock = makeMock({ files });
        const context = vm.createContext({ siyuan: mock.siyuan });
        vm.runInContext(code, context);
        const lifecycle = mock.siyuan.plugin.lifecycle;
        expect(typeof lifecycle.onload).toBe("function");
        await lifecycle.onload();
        expect(mock.registered).toHaveLength(1);
        const reg = mock.registered[0];
        expect(reg.name).toBe("lv_home");
        const stats = await reg.handler({ action: "stats" });
        expect(stats.ok).toBe(true);
        expect(stats.data.reminderCount).toBe(2);
        expect(stats.data.ledgerRowCount).toBe(11);
        const reminders = await reg.handler({ action: "list_reminders" });
        expect(reminders.ok).toBe(true);
        expect(reminders.data.total).toBe(2);
        expectNoSecrets(stats, reminders);
        const members = await reg.handler({ action: "list_members" });
        expect(members.ok).toBe(true);
        expect(members.data.total).toBe(3);
        const memos = await reg.handler({ action: "list_memos" });
        expect(memos.ok).toBe(true);
        expect(memos.data.total).toBe(1);
        await lifecycle.onunload();
        expect(mock.unregistered).toEqual(["lv_home"]);
    });
});
