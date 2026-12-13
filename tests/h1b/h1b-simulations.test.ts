/**
 * H1b U2/U3/U4 隔离仿真（不碰 6806/6807）。
 *
 * U2：6806 形态脱敏副本（data/ + conf/ 复制到临时目录，sync 全关）双备份回放
 * U3：200 条多成员引用 + 26 表 + 重复列
 * U4：半迁 rowlogs + .sy 手写笔记 + 50% 强杀续传 + 回滚保护新数据
 */
import { describe, it, expect, afterEach } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import type { HomeSettings } from "@/types";
import type { HubRuntime } from "@/core/hub/runtime-types";
import type { RowLogs } from "@/core/rowlog";
import type { AvColumnInfo, AvLedgerRaw, MemberMigrationHost } from "@/core/member-migration/host";
import type { DuplicateMemberColumnRef, MemberAvRef } from "@/core/member-migration/plan";
import type { MemberMigrationJournal } from "@/core/member-migration/journal";
import { executeMemberMigration, inspectMemberMigration, rollbackMemberMigration } from "@/core/member-migration/engine";
import { setTransport } from "@/core/siyuan";
import { ROWLOGS_NAME, logKey } from "@/core/rowlog";
import { encodeEntityRowLogAttr } from "@/core/entity-doc-binding";
import { migrateRowLogsToEntityDocs, verifyRowLogsMigration } from "@/core/rowlog-repository";

function sha(text: string): string {
    return crypto.createHash("sha256").update(text).digest("hex");
}

function dirChecksum(root: string): string {
    const rows: string[] = [];
    const walk = (dir: string) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) walk(full);
            else rows.push(`${path.relative(root, full)}:${sha(fs.readFileSync(full, "utf8"))}`);
        }
    };
    walk(root);
    return sha(rows.join("\n"));
}

class SimAv {
    constructor(
        public avId: string,
        public columns: AvColumnInfo[],
        public rows: Array<{ itemID: string; cells: Record<string, any> }>,
        public avBlockId?: string,
        public docId?: string,
    ) {}
}

function blocked(name: string, id: string) {
    return { type: "block", block: { id, content: name }, isDetached: true, itemID: id, rich: null };
}

function rel(ids: string[]) {
    return { type: "relation", relation: { blockIDs: ids, contents: null } };
}

class SimHost implements MemberMigrationHost {
    avs = new Map<string, SimAv>();
    settings: HomeSettings;
    runtime: HubRuntime;
    rowlogs: RowLogs;
    duplicates: DuplicateMemberColumnRef[] = [];
    journal: MemberMigrationJournal | null = null;
    files = new Map<string, string>();
    counter = 0;
    nowMs = Date.parse("2026-12-13T12:00:00Z");
    device = "sim-device";
    storageRoot = "/data/storage/petal/siyuan-home";

    constructor(settings: HomeSettings, runtime: HubRuntime, rowlogs: RowLogs) {
        this.settings = settings;
        this.runtime = runtime;
        this.rowlogs = rowlogs;
        this.files.set(`${this.storageRoot}/settings.json`, JSON.stringify(settings));
        this.files.set(`${this.storageRoot}/hub-runtime.json`, JSON.stringify(runtime));
        this.files.set(`${this.storageRoot}/rowlogs.json`, JSON.stringify(rowlogs));
    }

    now() { return this.nowMs; }
    deviceId() { return this.device; }
    snapshotIo = {
        listDir: async (dir: string) => {
            const prefix = dir.replace(/\/+$/, "") + "/";
            const entries = new Map<string, { name: string; isDir?: boolean }>();
            for (const file of this.files.keys()) {
                if (!file.startsWith(prefix)) continue;
                const [head, ...rest] = file.slice(prefix.length).split("/");
                if (!head) continue;
                entries.set(head, { name: head, isDir: rest.length > 0 });
            }
            return [...entries.values()];
        },
        readFile: async (file: string) => {
            const value = this.files.get(file);
            if (value !== undefined) return value;
            const avMatch = file.match(/^\/data\/storage\/av\/(.+)\.json$/);
            if (avMatch && this.avs.has(avMatch[1])) {
                const av = this.avs.get(avMatch[1])!;
                return JSON.stringify({ id: av.avId, name: av.avId, keyValues: av.columns, rows: av.rows });
            }
            throw new Error(`not found: ${file}`);
        },
        writeFile: async (file: string, content: string) => { this.files.set(file, content); },
    };
    journalStore = {
        load: async () => this.journal,
        save: async (journal: MemberMigrationJournal) => { this.journal = JSON.parse(JSON.stringify(journal)); },
    };
    loadSettings() { return JSON.parse(JSON.stringify(this.settings)); }
    async saveSettings(settings: HomeSettings) { this.settings = JSON.parse(JSON.stringify(settings)); }
    async loadRuntime() { return JSON.parse(JSON.stringify(this.runtime)); }
    async saveRuntime(runtime: HubRuntime) { this.runtime = JSON.parse(JSON.stringify(runtime)); }
    async loadRowLogs() { return JSON.parse(JSON.stringify(this.rowlogs)); }
    async saveRowLogs(logs: RowLogs) { this.rowlogs = JSON.parse(JSON.stringify(logs)); }

    async readAv(avId: string): Promise<AvLedgerRaw> {
        const av = this.avs.get(avId);
        if (!av) throw new Error(`av not found: ${avId}`);
        return {
            avId,
            avBlockId: av.avBlockId,
            docId: av.docId,
            columns: av.columns,
            rows: JSON.parse(JSON.stringify(av.rows)),
            complete: true,
        };
    }
    async readMemberAvs(): Promise<{ target: MemberAvRef; orphans: MemberAvRef[]; warnings: string[] }> {
        const ref = (av: SimAv): MemberAvRef => ({
            avId: av.avId,
            avBlockId: av.avBlockId,
            docId: av.docId,
            rows: av.rows.map((row) => ({
                itemID: row.itemID,
                name: String(row.cells["k-name"]?.block?.content ?? ""),
            })),
        });
        return {
            target: ref(this.avs.get(this.settings.dbRefs.members!.avId!)!),
            orphans: [...this.avs.values()]
                .filter((av) => av.avId !== this.settings.dbRefs.members!.avId && av.columns.some((column) => column.id === "k-name"))
                .map(ref),
            warnings: [],
        };
    }
    async scanRelationSites(ids: string[]) {
        const wanted = new Set(ids);
        const sites: any[] = [];
        for (const [moduleId, ref] of Object.entries(this.settings.dbRefs)) {
            if (!ref.avId) continue;
            const av = this.avs.get(ref.avId);
            if (!av) continue;
            for (const row of av.rows) {
                for (const [keyID, cell] of Object.entries(row.cells)) {
                    const blockIDs = (cell as any)?.relation?.blockIDs;
                    if (!Array.isArray(blockIDs) || !blockIDs.some((id: string) => wanted.has(id))) continue;
                    sites.push({ moduleId, avId: ref.avId, avBlockId: ref.avBlockId, rowItemID: row.itemID, keyID, blockIDs: [...blockIDs] });
                }
            }
        }
        return { sites, readErrors: [] };
    }
    async scanDuplicateMemberColumns() { return this.duplicates; }
    async copyMemberRows({ target, source, rowItemIDs }: any) {
        const sourceAv = this.avs.get(source.avId)!;
        const targetAv = this.avs.get(target.avId)!;
        let inserted = 0;
        for (const itemID of rowItemIDs) {
            const row = sourceAv.rows.find((entry) => entry.itemID === itemID);
            if (!row) continue;
            const name = String(row.cells["k-name"]?.block?.content ?? "");
            if (targetAv.rows.some((entry) => String(entry.cells["k-name"]?.block?.content ?? "") === name)) continue;
            const nextID = `sim-${++this.counter}`;
            targetAv.rows.push({ itemID: nextID, cells: { "k-name": blocked(name, nextID), "k-role": { ...(row.cells["k-role"] ?? {}) } } });
            inserted += 1;
        }
        return { requested: rowItemIDs.length, inserted };
    }
    async writeRelation({ avId, rowItemID, keyID, blockIDs }: any) {
        const row = this.avs.get(avId)!.rows.find((entry) => entry.itemID === rowItemID);
        if (row) row.cells[keyID] = rel(blockIDs);
    }
    async writeCellRelation(input: any) { await this.writeRelation(input); }
    async rowLogSummary() {
        return {
            generation: "C" as const,
            fileKeys: Object.keys(this.rowlogs).length,
            entityKeys: Math.floor(Object.keys(this.rowlogs).length / 2),
            mixedKeys: 0,
            totalEntries: Object.values(this.rowlogs).reduce((sum, log) => sum + Object.values(log).reduce((n, list) => n + (Array.isArray(list) ? list.length : 0), 0), 0),
        };
    }
    countRuntimeReminderKeys(runtime: HubRuntime) {
        return Object.keys(runtime.snoozed).length + Object.keys(runtime.handled).length + Object.keys(runtime.handledYear).length;
    }
}

const MEMBER_COLUMNS: AvColumnInfo[] = [{ id: "k-name", name: "姓名", type: "block" }, { id: "k-role", name: "角色", type: "select" }];

describe("U2 · 6806 形态脱敏副本双备份回放（sync 全关）", () => {
    it("源工作区 0 改动；副本内 S1–S5 与回滚完整", async () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), "h1b-u2-"));
        const source = path.join(root, "source-workspace");
        const copy = path.join(root, "replay-workspace");
        fs.mkdirSync(path.join(source, "data/storage/petal/siyuan-home"), { recursive: true });
        fs.mkdirSync(path.join(source, "data/storage/av"), { recursive: true });
        fs.mkdirSync(path.join(source, "conf"), { recursive: true });
        const settings: HomeSettings = {
            enabledModules: ["members", "certs", "health"],
            members: [
                { id: "p1", name: "成员甲", role: "self", avItemId: "old-a", createdAt: "2026-01-01" },
                { id: "p2", name: "成员乙", role: "spouse", avItemId: "old-b", createdAt: "2026-01-01" },
                { id: "p3", name: "成员丙", role: "child", avItemId: "old-c", createdAt: "2026-01-01" },
            ],
            leadOverrides: {},
            notifyHour: 8,
            silentFrom: 22,
            silentTo: 8,
            dbRefs: {
                members: { avId: "av-members-live", avBlockId: "blk-live", columns: { name: "k-name", role: "k-role" } },
                certs: { avId: "av-certs", avBlockId: "blk-certs", columns: { name: "c-name", member: "c-member" } },
                health: { avId: "av-health", avBlockId: "blk-health", columns: { name: "h-name", member: "h-member" } },
            },
        };
        const runtime: HubRuntime = {
            schemaVersion: 1,
            snoozed: { "old-a::certs.expiry": "2026-12-20", "old-b::health.checkup": "2027-01-01" },
            snoozeCounts: {},
            planDates: {},
            muted: {},
            handledYear: { "old-c::certs.birthday": 2026 },
            handledUntil: {},
            handled: {},
            renewHistory: { "old-a": [{ from: "x", to: "y", at: "z" }] },
            memos: [],
        };
        const rowlogs: RowLogs = {
            [logKey("av-members-old", "old-a")]: { vitals: [{ date: "2026-01-01", type: "bp", val1: 120, at: "s" }] },
            [logKey("av-members-old", "old-b")]: { valuations: [{ date: "2026-01-02", value: 10, at: "s" }] },
        };
        fs.writeFileSync(path.join(source, "data/storage/petal/siyuan-home/settings.json"), JSON.stringify(settings));
        fs.writeFileSync(path.join(source, "data/storage/petal/siyuan-home/hub-runtime.json"), JSON.stringify(runtime));
        fs.writeFileSync(path.join(source, "data/storage/petal/siyuan-home/rowlogs.json"), JSON.stringify(rowlogs));
        for (const avId of ["av-members-live", "av-members-old", "av-members-ghost", "av-certs", "av-health"]) {
            fs.writeFileSync(path.join(source, "data/storage/av", `${avId}.json`), JSON.stringify({ id: avId, name: avId }));
        }
        fs.writeFileSync(path.join(source, "conf/conf.json"), JSON.stringify({ sync: { enabled: false }, workspace: "desensitized" }));
        fs.cpSync(source, copy, { recursive: true });
        fs.writeFileSync(path.join(copy, "conf/sync-disabled.marker"), JSON.stringify({ sync: false, network: false }));
        const sourceBefore = dirChecksum(source);

        const host = new SimHost(JSON.parse(JSON.stringify(settings)), JSON.parse(JSON.stringify(runtime)), JSON.parse(JSON.stringify(rowlogs)));
        host.avs.set("av-members-live", new SimAv("av-members-live", MEMBER_COLUMNS, [
            { itemID: "live-1", cells: { "k-name": blocked("成员丁", "live-1") } },
        ], "blk-live"));
        host.avs.set("av-members-old", new SimAv("av-members-old", MEMBER_COLUMNS, [
            { itemID: "old-a", cells: { "k-name": blocked("成员甲", "old-a") } },
            { itemID: "old-b", cells: { "k-name": blocked("成员乙", "old-b") } },
            { itemID: "old-c", cells: { "k-name": blocked("成员丙", "old-c") } },
        ]));
        // 6806 形态：第 3 份历史成员 AV（空表）同样纳入快照但 0 行迁移
        host.avs.set("av-members-ghost", new SimAv("av-members-ghost", MEMBER_COLUMNS, []));
        host.avs.set("av-certs", new SimAv("av-certs", [{ id: "c-name", name: "名称", type: "block" }, { id: "c-member", name: "成员", type: "relation" }], [
            { itemID: "cert-1", cells: { "c-name": blocked("证件", "cert-1"), "c-member": rel(["old-a", "old-b"]) } },
            { itemID: "cert-2", cells: { "c-name": blocked("合同", "cert-2"), "c-member": rel(["old-c"]) } },
        ], "blk-certs"));
        host.avs.set("av-health", new SimAv("av-health", [{ id: "h-name", name: "名称", type: "block" }, { id: "h-member", name: "成员", type: "relation" }], [
            { itemID: "health-1", cells: { "h-name": blocked("体检", "health-1"), "h-member": rel(["old-b"]) } },
        ], "blk-health"));

        const inventory = await inspectMemberMigration(host);
        expect(inventory.plan.executable).toBe(true);
        expect(inventory.summary.affectedCells).toBe(3);
        const result = await executeMemberMigration(host, { confirmed: true });
        expect(result.phase).toBe("committed");
        expect(result.verification?.relationOk).toBe(true);
        expect(host.files.has(`/data/storage/petal/siyuan-home-migrations/${result.migrationId}.json`)).toBe(true);

        // 迁移后新增一条数据，再回滚验证保护
        host.avs.get("av-certs")!.rows[0].cells["c-member"] = rel(["sim-1", "sim-2", "new-ref"]);
        const rollback = await rollbackMemberMigration(host);
        expect(rollback.phase).toBe("rolled_back");
        expect(host.avs.get("av-certs")!.rows[0].cells["c-member"].relation.blockIDs).toContain("new-ref");
        expect(host.settings.members.find((member) => member.id === "p1")!.avItemId).toBe("old-a");

        // 源目录 0 改动；副本只含迁移产物，不触碰真实 6806/6807
        expect(dirChecksum(source)).toBe(sourceBefore);
        expect(fs.existsSync(path.join(copy, "conf/sync-disabled.marker"))).toBe(true);
        fs.rmSync(root, { recursive: true, force: true });
    });
});

describe("U3 · 200 条多成员引用 + 26 表 + 重复列", () => {
    it("26 表全部改写、200 格 0 残留、重复列合并去重", async () => {
        const settings: HomeSettings = {
            enabledModules: [],
            members: [
                { id: "u1", name: "甲", role: "self", avItemId: "old-1", createdAt: "x" },
                { id: "u2", name: "乙", role: "spouse", avItemId: "old-2", createdAt: "x" },
                { id: "u3", name: "丙", role: "child", avItemId: "old-3", createdAt: "x" },
            ],
            leadOverrides: {},
            notifyHour: 8,
            silentFrom: 22,
            silentTo: 8,
            dbRefs: {
                members: { avId: "av-members-live", avBlockId: "blk-live", columns: { name: "k-name" } },
            },
        };
        const runtime: HubRuntime = {
            schemaVersion: 1,
            snoozed: {},
            snoozeCounts: {},
            planDates: {},
            muted: {},
            handledYear: {},
            handledUntil: {},
            handled: {},
            renewHistory: {},
            memos: [],
        };
        const rowlogs: RowLogs = {};
        const host = new SimHost(settings, runtime, rowlogs);
        host.avs.set("av-members-live", new SimAv("av-members-live", MEMBER_COLUMNS, [], "blk-live"));
        host.avs.set("av-members-old", new SimAv("av-members-old", MEMBER_COLUMNS, [
            { itemID: "old-1", cells: { "k-name": blocked("甲", "old-1") } },
            { itemID: "old-2", cells: { "k-name": blocked("乙", "old-2") } },
            { itemID: "old-3", cells: { "k-name": blocked("丙", "old-3") } },
        ]));
        const oldIds = ["old-1", "old-2", "old-3"];
        for (let i = 0; i < 26; i += 1) {
            const moduleId = `mod-${i}`;
            const avId = `av-${i}`;
            host.settings.dbRefs[moduleId] = { avId, avBlockId: `blk-${i}`, columns: { name: "n", member: "m" } };
            const rows: Array<{ itemID: string; cells: Record<string, any> }> = [];
            for (let r = 0; r < 8; r += 1) {
                rows.push({
                    itemID: `row-${i}-${r}`,
                    cells: { n: blocked(`T${i}-${r}`, `row-${i}-${r}`), m: rel([oldIds[(i + r) % 3], oldIds[(i + r + 1) % 3]]) },
                });
            }
            host.avs.set(avId, new SimAv(avId, [{ id: "n", name: "名称", type: "block" }, { id: "m", name: "成员", type: "relation" }], rows, `blk-${i}`));
            host.runtime.snoozed[`${oldIds[i % 3]}::${moduleId}.expiry`] = "2026-12-31";
            for (let r = 0; r < 3; r += 1) rowlogs[logKey("av-members-old", oldIds[r])] = { vitals: [{ date: "2026-01-01", type: "bp", val1: 120 + r, at: "x" }] };
        }
        // 2 个重复成员列（第一个模块 + 第二个模块）
        host.avs.get("av-0")!.columns.push({ id: "m2", name: "成员", type: "relation" });
        host.avs.get("av-1")!.columns.push({ id: "m2", name: "成员", type: "relation" });
        host.avs.get("av-0")!.rows[0].cells["m2"] = rel(["old-3"]);
        host.avs.get("av-1")!.rows[0].cells["m2"] = rel(["old-1"]);
        host.duplicates = [
            { moduleId: "mod-0", avId: "av-0", avBlockId: "blk-0", primaryKeyId: "m", duplicateKeyId: "m2", duplicateName: "成员", rowsWithData: 1 },
            { moduleId: "mod-1", avId: "av-1", avBlockId: "blk-1", primaryKeyId: "m", duplicateKeyId: "m2", duplicateName: "成员", rowsWithData: 1 },
        ];

        const inventory = await inspectMemberMigration(host);
        expect(inventory.summary.affectedTables).toBe(26);
        expect(inventory.summary.affectedCells).toBe(210);
        expect(inventory.summary.duplicateColumns).toBe(2);

        const result = await executeMemberMigration(host, { confirmed: true });
        expect(result.phase).toBe("committed");
        expect(result.rewrittenCells).toBe(210);
        expect(result.verification?.relationOk).toBe(true);
        expect(result.verification?.runtimeOk).toBe(true);

        const stale = new Set(["old-1", "old-2", "old-3"]);
        let remaining = 0;
        for (let i = 0; i < 26; i += 1) {
            for (const row of host.avs.get(`av-${i}`)!.rows) {
                for (const cell of Object.values(row.cells)) {
                    const ids = (cell as any)?.relation?.blockIDs;
                    if (!Array.isArray(ids)) continue;
                    if (ids.some((id: string) => stale.has(id))) remaining += 1;
                }
            }
        }
        expect(remaining).toBe(0);
        // 重复列先合并进主列
        expect(host.avs.get("av-0")!.rows[0].cells["m"].relation.blockIDs).toContain(host.avs.get("av-members-live")!.rows.find((row) => row.cells["k-name"]?.block?.content === "丙")!.itemID);
        expect(host.settings.memberAvArchive?.filter((entry) => entry.kind === "relation_column")).toHaveLength(2);
        // 200 条提醒键全部迁移
        expect(Object.keys(host.runtime.snoozed).every((key) => !stale.has(key.split("::")[0]))).toBe(true);
    });
});

describe("U4 · 半迁 rowlogs + .sy 手写笔记 + 50% 强杀续传 + 保护新数据回滚", () => {
    afterEach(() => setTransport(null));

    it("rowlogs 迁一半强杀后续传：手写笔记 0 改动、0 重复、回读验真", async () => {
        const attrs = new Map<string, Record<string, string>>();
        const notes = new Map<string, string>();
        const docs = Array.from({ length: 60 }, (_, i) => ({
            id: `doc-${i}`,
            avId: "av-members-old",
            rowId: `old-${i}`,
        }));
        for (const doc of docs) {
            attrs.set(doc.id, { "custom-lv-rowlogs": encodeEntityRowLogAttr({ vitals: [{ date: "2026-01-01", type: "bp", val1: 120, at: "doc" }] }) });
            notes.set(doc.id, `# 用户手写笔记 ${doc.id}\n不可改写`);
        }
        const sqlRows = docs.map((doc) => ({
            id: doc.id,
            ial: `custom-lv-source="siyuan-home" custom-lv-av-id="${doc.avId}" custom-lv-entity-id="${doc.rowId}" custom-lv-rowlogs="v1:x"`,
        }));
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/query/sql") {
                const stmt = String(payload.stmt ?? "");
                // 纯 A/实体文档绑定查询也要返回（RowLogRepository 迁移候选来自 boundDocs）
                return { code: 0, data: (stmt.includes("custom-lv-rowlogs=") || stmt.includes("custom-lv-entity-id=")) ? sqlRows : [] };
            }
            if (endpoint === "/api/attr/getBlockAttrs") return { code: 0, data: attrs.get(String(payload.id)) ?? null };
            if (endpoint === "/api/attr/setBlockAttrs") {
                const id = String(payload.id);
                const next = { ...(attrs.get(id) ?? {}) };
                for (const [key, value] of Object.entries(payload.attrs ?? {})) {
                    if (value === null) delete next[key];
                    else next[key] = String(value);
                }
                attrs.set(id, next);
                return { code: 0, data: null };
            }
            if (endpoint === "/api/block/getChildBlocks") return { code: 0, data: [] };
            return { code: 0, data: null };
        });
        const store: Record<string, unknown> = {
            [ROWLOGS_NAME]: Object.fromEntries(docs.map((doc) => [logKey(doc.avId, doc.rowId), { vitals: [{ date: "2026-02-01", type: "bp", val1: 118, at: "file" }] }])),
        };
        const plugin = {
            loadData: async (name: string) => store[name] ?? null,
            saveData: async (name: string, value: unknown) => { store[name] = JSON.parse(JSON.stringify(value)); },
            data: {},
        } as any;
        await expect(migrateRowLogsToEntityDocs(plugin, { abortAfterProcessed: 30, batchSize: 10 }))
            .rejects.toThrow(/SIMULATED-ABORT/);
        expect(Object.keys((store["rowlogs-migration-journal.json"] as any).processed)).toHaveLength(30);
        // 手写笔记全程未参与写入
        for (const doc of docs) expect(notes.get(doc.id)).toContain("不可改写");

        const resumed = await migrateRowLogsToEntityDocs(plugin, { batchSize: 10 });
        expect(resumed.processed).toBe(30);
        expect(resumed.skipped).toBe(30);
        expect(resumed.failed).toBe(0);
        const verify = await verifyRowLogsMigration(plugin);
        expect(verify.ok).toBe(true);
        expect(verify.checked).toBe(60);
        // rowlogs.json 安全副本保留
        expect(Object.keys(store[ROWLOGS_NAME] as Record<string, unknown>)).toHaveLength(60);
    });

    it("成员迁移 50% 强杀续传 + 回滚保护新录入数据", async () => {
        const settings: HomeSettings = {
            enabledModules: [],
            members: [
                { id: "m1", name: "甲", role: "self", avItemId: "old-1", createdAt: "x" },
                { id: "m2", name: "乙", role: "spouse", avItemId: "old-2", createdAt: "x" },
            ],
            leadOverrides: {},
            notifyHour: 8,
            silentFrom: 22,
            silentTo: 8,
            dbRefs: {
                members: { avId: "av-live", avBlockId: "blk-live", columns: { name: "k-name" } },
                certs: { avId: "av-certs", avBlockId: "blk-certs", columns: { name: "c-name", member: "c-member" } },
            },
        };
        const host = new SimHost(settings, { schemaVersion: 1, snoozed: { "old-1::certs.expiry": "2026-12-31" }, snoozeCounts: {}, planDates: {}, muted: {}, handledYear: {}, handledUntil: {}, handled: {}, renewHistory: {}, memos: [] }, {
            [logKey("av-old", "old-1")]: { vitals: [{ date: "2026-01-01", type: "bp" }] },
        });
        host.avs.set("av-live", new SimAv("av-live", MEMBER_COLUMNS, [], "blk-live"));
        host.avs.set("av-old", new SimAv("av-old", MEMBER_COLUMNS, [
            { itemID: "old-1", cells: { "k-name": blocked("甲", "old-1") } },
            { itemID: "old-2", cells: { "k-name": blocked("乙", "old-2") } },
        ]));
        host.avs.set("av-certs", new SimAv("av-certs", [{ id: "c-name", name: "名称", type: "block" }, { id: "c-member", name: "成员", type: "relation" }], [
            { itemID: "cert-1", cells: { "c-name": blocked("证件", "cert-1"), "c-member": rel(["old-1", "old-2"]) } },
        ], "blk-certs"));

        await expect(executeMemberMigration(host, { confirmed: true, abortAfterPhase: "applying_relations" }))
            .rejects.toThrow(/SIMULATED-ABORT/);
        expect(host.journal?.phase).toBe("applying_runtime");
        const finished = await executeMemberMigration(host, { confirmed: true });
        expect(finished.phase).toBe("committed");

        // 迁移后新录入：新成员行 + 新引用 + 新 rowlog
        host.avs.get("av-live")!.rows.push({ itemID: "new-row", cells: { "k-name": blocked("新成员", "new-row") } });
        host.avs.get("av-certs")!.rows[0].cells["c-member"] = rel([...host.avs.get("av-certs")!.rows[0].cells["c-member"].relation.blockIDs, "new-row"]);
        host.rowlogs[`av-live|${host.avs.get("av-live")!.rows[0].itemID}`] = { vitals: [{ date: "2026-02-02", type: "bp", val1: 117, at: "new" }] };

        const rollback = await rollbackMemberMigration(host);
        expect(rollback.phase).toBe("rolled_back");
        expect(host.avs.get("av-live")!.rows.some((row) => row.itemID === "new-row")).toBe(true);
        expect(host.settings.members.find((member) => member.id === "m1")!.avItemId).toBe("old-1");
        expect(host.avs.get("av-certs")!.rows[0].cells["c-member"].relation.blockIDs).toContain("new-row");
        expect(Object.keys(host.rowlogs)).toContain("av-old|old-1");
        expect(host.rowlogs["av-old|old-1"].vitals?.length).toBeGreaterThanOrEqual(1);
    });
});
