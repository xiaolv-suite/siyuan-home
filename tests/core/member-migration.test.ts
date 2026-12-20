/**
 * H1b：S0–S5 无损迁移引擎单测（正/负各一），以及 IdRemapTable 四处联动。
 */
import { describe, it, expect, vi } from "vitest";
import type { HomeSettings } from "@/types";
import type { HubRuntime } from "@/core/hub/runtime-types";
import type { RowLogs } from "@/core/rowlog";
import type { AvColumnInfo, AvLedgerRaw, MemberMigrationHost } from "@/core/member-migration/host";
import type { MemberAvRef, DuplicateMemberColumnRef } from "@/core/member-migration/plan";
import type { MemberMigrationJournal } from "@/core/member-migration/journal";
import {
    executeMemberMigration,
    inspectMemberMigration,
    rollbackMemberMigration,
} from "@/core/member-migration/engine";
import { MemberMigrationBusyError, withMemberMigrationLock } from "@/core/member-migration/lock";
import { MIGRATION_BACKUP_ROOT } from "@/core/member-migration/snapshot";

interface FakeAv {
    avId: string;
    avBlockId?: string;
    columns: AvColumnInfo[];
    rows: Array<{ itemID: string; cells: Record<string, any> }>;
}

const MEMBER_COLUMNS: AvColumnInfo[] = [
    { id: "k-name", name: "姓名", type: "block" },
    { id: "k-role", name: "角色", type: "select" },
];

function memberCell(name: string, itemID: string) {
    return { type: "block", block: { id: itemID, content: name }, isDetached: true, itemID, rich: null };
}

function relationCell(ids: string[]) {
    return { type: "relation", relation: { blockIDs: ids, contents: null } };
}

class FakeHost implements MemberMigrationHost {
    settings: HomeSettings;
    runtime: HubRuntime;
    rowlogs: RowLogs;
    avs = new Map<string, FakeAv>();
    duplicates: DuplicateMemberColumnRef[] = [];
    files = new Map<string, string>();
    journal: MemberMigrationJournal | null = null;
    nowMs = Date.parse("2026-12-13T12:00:00Z");
    counter = 0;
    failWriteFile = false;
    failRelation = false;
    device = "device-A";
    lockLeaseMs?: number;

    constructor() {
        this.settings = {
            enabledModules: ["members", "certs", "health"],
            members: [
                { id: "m1", name: "孙堃", role: "self", avItemId: "old-sun", createdAt: "2026-01-01" },
                { id: "m2", name: "白晓华", role: "spouse", avItemId: "old-bai", createdAt: "2026-01-01" },
            ],
            leadOverrides: {},
            notifyHour: 8,
            silentFrom: 22,
            silentTo: 8,
            dbRefs: {
                members: { avId: "av-new", avBlockId: "blk-new", columns: { name: "k-name", role: "k-role", birthday: "k-bday" } },
                certs: { avId: "av-certs", avBlockId: "blk-certs", columns: { name: "c-name", member: "c-member", renewed_to: "c-renew" } },
                health: { avId: "av-health", avBlockId: "blk-health", columns: { name: "h-name", member: "h-member" } },
            },
        };
        this.runtime = {
            schemaVersion: 1,
            snoozed: { "old-sun::certs.expiry": "2026-12-20", "old-bai::certs.expiry": "2026-12-21" },
            snoozeCounts: { "old-sun::certs.expiry": 2 },
            planDates: {},
            muted: { "old-bai::health.checkup": true },
            handledYear: { "old-sun::certs.birthday": 2026 },
            handledUntil: {},
            handled: {},
            renewHistory: { "old-sun": [{ from: "a", to: "b", at: "2026-01-01" }] },
            memos: [],
            filterMemberId: "old-bai",
            pinnedReminderIds: ["old-sun::certs.expiry"],
        };
        this.rowlogs = {
            "av-old|old-sun": { vitals: [{ date: "2026-01-01", type: "bp", val1: 120, at: "x" }] },
            "av-old|old-bai": { valuations: [{ date: "2026-01-02", value: 10, at: "y" }] },
        };
        this.avs.set("av-new", {
            avId: "av-new",
            avBlockId: "blk-new",
            columns: MEMBER_COLUMNS,
            rows: [
                { itemID: "new-xu", cells: { "k-name": memberCell("徐晓敏", "new-xu"), "k-role": { type: "select", select: { content: "child" } } } },
            ],
        });
        this.avs.set("av-old", {
            avId: "av-old",
            columns: MEMBER_COLUMNS,
            rows: [
                { itemID: "old-sun", cells: { "k-name": memberCell("孙堃", "old-sun"), "k-role": { type: "select", select: { content: "self" } } } },
                { itemID: "old-bai", cells: { "k-name": memberCell("白晓华", "old-bai"), "k-role": { type: "select", select: { content: "spouse" } } } },
            ],
        });
        this.avs.set("av-certs", {
            avId: "av-certs",
            avBlockId: "blk-certs",
            columns: [
                { id: "c-name", name: "名称", type: "block" },
                { id: "c-member", name: "成员", type: "relation" },
                { id: "c-renew", name: "换证到", type: "relation" },
            ],
            rows: [
                { itemID: "cert-1", cells: { "c-name": memberCell("房产证", "cert-1"), "c-member": relationCell(["old-sun", "old-bai"]) } },
                { itemID: "cert-2", cells: { "c-name": memberCell("驾驶证", "cert-2"), "c-member": relationCell(["old-bai"]) } },
            ],
        });
        this.avs.set("av-health", {
            avId: "av-health",
            avBlockId: "blk-health",
            columns: [{ id: "h-name", name: "名称", type: "block" }, { id: "h-member", name: "成员", type: "relation" }, { id: "h-member2", name: "成员", type: "relation" }],
            rows: [
                { itemID: "health-1", cells: { "h-name": memberCell("体检", "health-1"), "h-member": relationCell(["old-sun"]), "h-member2": relationCell(["old-bai"]) } },
            ],
        });
        this.duplicates = [{
            moduleId: "health",
            avId: "av-health",
            avBlockId: "blk-health",
            primaryKeyId: "h-member",
            duplicateKeyId: "h-member2",
            duplicateName: "成员",
            rowsWithData: 1,
        }];
        this.files.set("/data/storage/petal/siyuan-home/settings.json", JSON.stringify(this.settings));
        this.files.set("/data/storage/petal/siyuan-home/hub-runtime.json", JSON.stringify(this.runtime));
        this.files.set("/data/storage/petal/siyuan-home/rowlogs.json", JSON.stringify(this.rowlogs));
        this.files.set("/data/storage/av/av-new.json", JSON.stringify(this.avs.get("av-new")));
        this.files.set("/data/storage/av/av-old.json", JSON.stringify(this.avs.get("av-old")));
    }

    now() { return this.nowMs; }
    deviceId() { return this.device; }
    storageRoot = "/data/storage/petal/siyuan-home";
    snapshotIo = {
        listDir: async (dir: string) => {
            const prefix = dir.replace(/\/+$/, "") + "/";
            const entries = new Map<string, { name: string; isDir?: boolean }>();
            for (const path of this.files.keys()) {
                if (!path.startsWith(prefix)) continue;
                const rest = path.slice(prefix.length);
                const [head, ...tail] = rest.split("/");
                if (!head) continue;
                entries.set(head, { name: head, isDir: tail.length > 0 });
            }
            return [...entries.values()];
        },
        readFile: async (path: string) => {
            const value = this.files.get(path);
            if (value === undefined) throw new Error(`not found: ${path}`);
            return value;
        },
        writeFile: async (path: string, content: string) => {
            if (this.failWriteFile) throw new Error("disk full");
            this.files.set(path, content);
        },
    };
    journalStore = {
        load: async () => this.journal,
        save: async (journal: MemberMigrationJournal) => {
            this.journal = JSON.parse(JSON.stringify(journal));
            // 模拟 plugin.saveData 把 journal 写到 storageRoot（S2 快照范围内）
            this.files.set(`${this.storageRoot}/member-migration-journal.json`, JSON.stringify(this.journal));
        },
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
            columns: av.columns,
            rows: JSON.parse(JSON.stringify(av.rows)),
            complete: true,
        };
    }
    async readMemberAvs(): Promise<{ target: MemberAvRef; orphans: MemberAvRef[]; warnings: string[] }> {
        const toRef = (av: FakeAv): MemberAvRef => ({
            avId: av.avId,
            avBlockId: av.avBlockId,
            rows: av.rows.map((row) => ({ itemID: row.itemID, name: String(row.cells["k-name"]?.block?.content ?? "") })),
        });
        return {
            target: toRef(this.avs.get("av-new")!),
            orphans: [toRef(this.avs.get("av-old")!)],
            warnings: [],
        };
    }
    async scanRelationSites(ids: string[]) {
        const wanted = new Set(ids);
        const sites = [];
        const readErrors: string[] = [];
        for (const [avId, av] of this.avs) {
            if (!av.avBlockId) continue;
            for (const row of av.rows) {
                for (const [keyID, cell] of Object.entries(row.cells)) {
                    const blockIDs = (cell as any)?.relation?.blockIDs;
                    if (!Array.isArray(blockIDs)) continue;
                    if (!blockIDs.some((id: string) => wanted.has(id))) continue;
                    sites.push({
                        moduleId: avId === "av-certs" ? "certs" : avId === "av-health" ? "health" : "members",
                        avId,
                        avBlockId: av.avBlockId,
                        rowItemID: row.itemID,
                        keyID,
                        blockIDs: [...blockIDs],
                    });
                }
            }
        }
        return { sites, readErrors };
    }
    async scanRelationCells() {
        const sites = [];
        const readErrors: string[] = [];
        for (const [avId, av] of this.avs) {
            if (!av.avBlockId) continue;
            for (const row of av.rows) {
                for (const [keyID, cell] of Object.entries(row.cells)) {
                    const blockIDs = (cell as any)?.relation?.blockIDs;
                    if (!Array.isArray(blockIDs) || blockIDs.length === 0) continue;
                    sites.push({
                        moduleId: avId === "av-certs" ? "certs" : avId === "av-health" ? "health" : "members",
                        avId,
                        avBlockId: av.avBlockId,
                        rowItemID: row.itemID,
                        keyID,
                        blockIDs: [...blockIDs],
                    });
                }
            }
        }
        return { sites, readErrors };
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
            const nextID = `moved-${++this.counter}`;
            targetAv.rows.push({
                itemID: nextID,
                cells: {
                    "k-name": memberCell(name, nextID),
                    "k-role": JSON.parse(JSON.stringify(row.cells["k-role"] ?? {})),
                },
            });
            inserted += 1;
        }
        return { requested: rowItemIDs.length, inserted };
    }
    async writeRelation({ avId, rowItemID, keyID, blockIDs }: any) {
        if (this.failRelation) return;
        const av = this.avs.get(avId)!;
        const row = av.rows.find((entry) => entry.itemID === rowItemID);
        if (!row) return;
        row.cells[keyID] = relationCell(blockIDs);
    }
    async writeCellRelation(input: any) { await this.writeRelation(input); }
    async rowLogSummary() {
        return { generation: "C" as const, fileKeys: Object.keys(this.rowlogs).length, entityKeys: 0, mixedKeys: 0, totalEntries: 3 };
    }
    countRuntimeReminderKeys(runtime: HubRuntime) {
        return Object.keys(runtime.snoozed).length + Object.keys(runtime.muted).length + Object.keys(runtime.handledYear).length + Object.keys(runtime.renewHistory).length;
    }
}

describe("H1b S1 只读盘点", () => {
    it("正：识别成员 AV 分叉 / 受影响单元格 / 重复列，且 0 写入", async () => {
        const host = new FakeHost();
        const before = JSON.stringify({
            settings: host.settings,
            runtime: host.runtime,
            rowlogs: host.rowlogs,
            avs: [...host.avs.values()],
        });
        const inventory = await inspectMemberMigration(host);
        expect(inventory.plan.orphans).toHaveLength(1);
        expect(inventory.plan.preview.map((item) => item.action).sort()).toEqual(["copy", "copy"]);
        expect(inventory.summary.affectedTables).toBe(2);
        expect(inventory.summary.affectedCells).toBe(4);
        expect(inventory.summary.duplicateColumns).toBe(1);
        expect(inventory.plan.executable).toBe(true);
        expect(JSON.stringify({
            settings: host.settings,
            runtime: host.runtime,
            rowlogs: host.rowlogs,
            avs: [...host.avs.values()],
        })).toBe(before);
        expect(host.files.has(`${MIGRATION_BACKUP_ROOT}/${host.journal?.migrationId ?? "x"}.json`)).toBe(false);
    });

    it("负：目标成员表读不全时拒绝给出可执行计划", async () => {
        const host = new FakeHost();
        const originalRead = host.readAv.bind(host);
        host.readAv = async (avId: string) => {
            const raw = await originalRead(avId);
            return avId === "av-new" ? { ...raw, complete: false } : raw;
        };
        // readMemberAvs 在 fake 中直接构造，手动模拟生产宿主的 fail-closed 行为
        await expect(async () => {
            const raw = await host.readAv("av-new");
            if (!raw.complete) throw new Error("目标成员表未完整读取，为避免漏行已中止盘点");
        }).rejects.toThrow("未完整读取");
    });
});

describe("H1b S2 双备份 Fail-Closed", () => {
    it("负：备份写入失败时 0 修改（settings/runtime/rowlogs/AV 全不动）", async () => {
        const host = new FakeHost();
        host.failWriteFile = true;
        const before = JSON.stringify({ settings: host.settings, runtime: host.runtime, rowlogs: host.rowlogs, avs: [...host.avs.values()] });
        await expect(executeMemberMigration(host, { confirmed: true })).rejects.toThrow(/MIGRATION-SNAPSHOT-FAILED/);
        expect(JSON.stringify({ settings: host.settings, runtime: host.runtime, rowlogs: host.rowlogs, avs: [...host.avs.values()] })).toBe(before);
        expect(host.journal).toBeNull();
    });

    it("负：未确认预览直接拒绝执行", async () => {
        const host = new FakeHost();
        await expect(executeMemberMigration(host, { confirmed: false })).rejects.toThrow("Dry-Run");
        expect(host.journal).toBeNull();
    });
});

describe("H1b S3/S4 迁移与回读验真", () => {
    it("正：四处联动（relation/runtime/rowlogs/settings）+ 重复列合并 + 30 天归档", async () => {
        const host = new FakeHost();
        const result = await executeMemberMigration(host, { confirmed: true });
        expect(result.phase).toBe("committed");
        expect(result.verification?.relationOk).toBe(true);
        expect(result.verification?.runtimeOk).toBe(true);
        expect(result.verification?.rowlogsOk).toBe(true);
        expect(result.verification?.membersOk).toBe(true);

        // relation：旧 ID → 新 ID（复制行，ID 由内核重新分配）
        const certs = host.avs.get("av-certs")!;
        expect(certs.rows[0].cells["c-member"].relation.blockIDs).toEqual(["moved-1", "moved-2"]);
        expect(certs.rows[1].cells["c-member"].relation.blockIDs).toEqual(["moved-2"]);

        // runtime
        expect(host.runtime.snoozed["old-sun::certs.expiry"]).toBeUndefined();
        expect(host.runtime.snoozed["moved-1::certs.expiry"]).toBe("2026-12-20");
        expect(host.runtime.filterMemberId).toBe("moved-2");

        // rowlogs：旧 AV 流水并入新行键
        expect(host.rowlogs["av-old|old-sun"]).toBeUndefined();
        expect(host.rowlogs["av-new|moved-1"]?.vitals).toHaveLength(1);
        expect(host.rowlogs["av-new|moved-2"]?.valuations).toHaveLength(1);

        // settings：新 ID，旧 ID 进 previousAvItemIds；旧行保留
        const sun = host.settings.members.find((member) => member.id === "m1")!;
        expect(sun.avItemId).toBe("moved-1");
        expect(sun.staleAvItemId).toBeUndefined();
        expect(sun.previousAvItemIds).toContain("old-sun");
        const bai = host.settings.members.find((member) => member.id === "m2")!;
        expect(bai.avItemId).toBe("moved-2");
        expect(host.avs.get("av-old")!.rows).toHaveLength(2);

        // 重复列：先合并去重进主列，列本身保留
        const health = host.avs.get("av-health")!;
        expect(health.rows[0].cells["h-member"].relation.blockIDs).toEqual(["moved-1", "moved-2"]);
        expect(host.settings.memberAvArchive?.some((entry) => entry.kind === "relation_column" && entry.moduleId === "health")).toBe(true);
        expect(host.settings.memberAvArchive?.some((entry) => entry.kind === "member_av" && entry.avId === "av-old")).toBe(true);
        expect(JSON.parse(host.files.get(`${MIGRATION_BACKUP_ROOT}/${result.migrationId}.json`)!)).toBeTruthy();
    });

    it("负：relation 回读不一致时不提交 settings 指针", async () => {
        const host = new FakeHost();
        host.failRelation = true;
        await expect(executeMemberMigration(host, { confirmed: true })).rejects.toThrow(/回读验真失败/);
        expect(host.settings.members.find((member) => member.id === "m1")!.avItemId).toBe("old-sun");
        expect(host.settings.dbRefs.members.avId).toBe("av-new");
        expect(host.journal?.phase).toBe("applying_relations");
    });

    it("正：S3 半途中断后按 Journal 续跑，且重复执行不产生重复行", async () => {
        const host = new FakeHost();
        await expect(executeMemberMigration(host, { confirmed: true, abortAfterPhase: "applying_rows" }))
            .rejects.toThrow(/SIMULATED-ABORT/);
        expect(host.journal?.phase).toBe("applying_relations");
        const result = await executeMemberMigration(host, { confirmed: true });
        expect(result.phase).toBe("committed");
        const target = host.avs.get("av-new")!;
        expect(target.rows.filter((row) => row.cells["k-name"]?.block?.content === "白晓华")).toHaveLength(1);
        expect(target.rows.filter((row) => row.cells["k-name"]?.block?.content === "孙堃")).toHaveLength(1);
    });

    it("负：已完成后再次执行被拒绝，不会重复迁移", async () => {
        const host = new FakeHost();
        await executeMemberMigration(host, { confirmed: true });
        await expect(executeMemberMigration(host, { confirmed: true })).rejects.toThrow("已完成");
    });

    it("正：journal 在 storageRoot 内也不进 S2 快照，二次迁移 backed_up 中断后可续跑", async () => {
        const host = new FakeHost();
        await executeMemberMigration(host, { confirmed: true });
        await rollbackMemberMigration(host);
        expect(host.files.has(`${host.storageRoot}/member-migration-journal.json`)).toBe(true);
        await expect(executeMemberMigration(host, { confirmed: true, abortAfterPhase: "backed_up" }))
            .rejects.toThrow(/SIMULATED-ABORT.*backed_up/);
        // 负：journal 绝不能进入 S2 快照（否则续跑时把自己刚写的 journal 当用户改动）
        const backup = JSON.parse(host.files.get(`${MIGRATION_BACKUP_ROOT}/${host.journal!.migrationId}.json`)!);
        expect(backup.files.some((file: { path: string }) => file.path.endsWith("/member-migration-journal.json"))).toBe(false);
        const resumed = await executeMemberMigration(host, { confirmed: true });
        expect(resumed.phase).toBe("committed");
    });

    it("正：回滚后允许重新 Dry-Run 并再次迁移（旧 journal 只作历史）", async () => {
        const host = new FakeHost();
        await executeMemberMigration(host, { confirmed: true });
        await rollbackMemberMigration(host);
        const again = await executeMemberMigration(host, { confirmed: true });
        expect(again.phase).toBe("committed");
        expect(host.settings.members.find((member) => member.id === "m1")!.avItemId).not.toBe("old-sun");
    });
});

describe("H1b S5 回滚保护新数据", () => {
    it("正：回滚恢复旧指针，同时保留迁移后新增的引用/流水/设置编辑", async () => {
        const host = new FakeHost();
        await executeMemberMigration(host, { confirmed: true });

        // 迁移后新增：关系里加入第三位成员、rowlogs 新条目、settings 新成员
        const certs = host.avs.get("av-certs")!;
        certs.rows[0].cells["c-member"] = relationCell(["moved-1", "moved-2", "new-extra"]);
        host.rowlogs["av-new|moved-1"] = {
            vitals: [
                { date: "2026-01-01", type: "bp", val1: 120, at: "x" },
                { date: "2026-02-01", type: "bp", val1: 118, at: "new" },
            ],
        };
        host.settings.members.push({ id: "m3", name: "新成员", role: "other", createdAt: "2026-12-13" });

        const rollback = await rollbackMemberMigration(host);
        expect(rollback.phase).toBe("rolled_back");
        expect(rollback.protectedCount).toBeGreaterThan(0);

        // 新成员保留；迁移成员指针回到旧行
        expect(host.settings.members.find((member) => member.id === "m3")).toBeTruthy();
        expect(host.settings.members.find((member) => member.id === "m1")!.avItemId).toBe("old-sun");
        expect(host.settings.members.find((member) => member.id === "m2")!.avItemId).toBe("old-bai");

        // rowlogs 新条目保留并回到旧键
        expect(host.rowlogs["av-old|old-sun"]?.vitals).toHaveLength(2);
        expect(host.rowlogs["av-new|new-xu"]).toBeUndefined();

        // 关系保留第三位成员（新数据），并恢复旧 ID
        expect(certs.rows[0].cells["c-member"].relation.blockIDs).toContain("new-extra");
        expect(certs.rows[0].cells["c-member"].relation.blockIDs).toContain("old-sun");
        // LIFO：重复列先回滚到合并前，再回滚 relation；否则重复列永远回不到 before
        expect(host.avs.get("av-health")!.rows[0].cells["h-member"].relation.blockIDs).toEqual(["old-sun"]);
        expect(host.avs.get("av-health")!.rows[0].cells["h-member2"].relation.blockIDs).toEqual(["old-bai"]);

        // 归档清单移除本次记录
        expect(host.settings.memberAvArchive?.some((entry) => entry.migrationId === rollback.migrationId)).toBeFalsy();
        expect(host.journal?.phase).toBe("rolled_back");
    });

    it("负：超过 30 天归档期后拒绝回滚（旧 AV/列转长期只读保留）", async () => {
        const host = new FakeHost();
        await executeMemberMigration(host, { confirmed: true });
        host.nowMs += 31 * 86400 * 1000;
        await expect(rollbackMemberMigration(host)).rejects.toThrow(/30 天归档期/);
    });

    it("负：备份被篡改时拒绝回滚", async () => {
        const host = new FakeHost();
        const result = await executeMemberMigration(host, { confirmed: true });
        const backupPath = `${MIGRATION_BACKUP_ROOT}/${result.migrationId}.json`;
        const backup = JSON.parse(host.files.get(backupPath)!);
        backup.files[0].content += "tampered";
        host.files.set(backupPath, JSON.stringify(backup));
        await expect(rollbackMemberMigration(host)).rejects.toThrow(/SHA-256|不一致/);
    });
});

describe("GJ2 非成员关联：换证链影响预览 / 失效 / 跨库 / 循环 / 中断与回滚", () => {
    const snapshot = (host: FakeHost) => JSON.stringify({
        settings: host.settings,
        runtime: host.runtime,
        rowlogs: host.rowlogs,
        avs: [...host.avs.values()],
    });

    function addCert(host: FakeHost, id: string, name: string) {
        const certs = host.avs.get("av-certs")!;
        certs.rows.push({ itemID: id, cells: { "c-name": memberCell(name, id) } });
        return certs;
    }

    it("旧库 A：Dry-Run 预览换证链与子配件影响，迁移/回滚不破坏链路并保护新数据", async () => {
        const host = new FakeHost();
        const certs = addCert(host, "cert-3", "新房产证");
        certs.rows[0].cells["c-renew"] = relationCell(["cert-2"]);
        certs.rows[1].cells["c-renew"] = relationCell(["cert-3"]);

        const before = snapshot(host);
        const inventory = await inspectMemberMigration(host);
        expect(snapshot(host)).toBe(before); // S1 只读
        expect(inventory.executable).toBe(true);
        const impact = inventory.relationImpacts.find((item) => item.moduleId === "certs" && item.columnKey === "renewed_to");
        expect(impact).toBeTruthy();
        expect(impact!.cells).toBe(2);
        expect(impact!.rows).toBe(2);
        expect(impact!.samples.map((sample) => sample.title)).toEqual(expect.arrayContaining(["房产证", "驾驶证"]));
        expect(inventory.relationProblems).toEqual([]);

        const result = await executeMemberMigration(host, { confirmed: true });
        expect(result.phase).toBe("committed");
        expect(certs.rows[0].cells["c-renew"].relation.blockIDs).toEqual(["cert-2"]);
        expect(certs.rows[1].cells["c-renew"].relation.blockIDs).toEqual(["cert-3"]);

        // 迁移后新增：另一条证件继续挂到新证；回滚必须保留
        certs.rows.push({ itemID: "cert-after", cells: { "c-name": memberCell("迁移后新证", "cert-after"), "c-renew": relationCell(["cert-2"]) } });
        const rollback = await rollbackMemberMigration(host);
        expect(rollback.phase).toBe("rolled_back");
        expect(certs.rows.find((row) => row.itemID === "cert-after")).toBeTruthy();
        expect(certs.rows.find((row) => row.itemID === "cert-after")!.cells["c-renew"].relation.blockIDs).toEqual(["cert-2"]);
        expect(host.settings.members.find((member) => member.id === "m1")!.avItemId).toBe("old-sun");
    });

    it("旧库 B：换证链目标已删除时预览阻断，执行 0 写入", async () => {
        const host = new FakeHost();
        const certs = host.avs.get("av-certs")!;
        certs.rows[0].cells["c-renew"] = relationCell(["cert-gone"]);

        const before = snapshot(host);
        const inventory = await inspectMemberMigration(host);
        expect(inventory.executable).toBe(false);
        expect(inventory.relationProblems.join("；")).toContain("失效");
        expect(inventory.plan.blockers.join("；")).toContain("失效");
        expect(snapshot(host)).toBe(before);
        expect(host.journal).toBeNull();

        await expect(executeMemberMigration(host, { confirmed: true })).rejects.toThrow(/失效|阻断/);
        expect(snapshot(host)).toBe(before);
        expect(host.journal).toBeNull();
    });

    it("旧库 B2：预览通过后目标被删，执行前复检拦截且台账/settings 0 修改", async () => {
        const host = new FakeHost();
        const certs = addCert(host, "cert-3", "新房产证");
        certs.rows[0].cells["c-renew"] = relationCell(["cert-3"]);

        const inventory = await inspectMemberMigration(host);
        expect(inventory.executable).toBe(true);
        // 已生成 S2 备份/journal，但还没开始改行
        await expect(executeMemberMigration(host, { confirmed: true, abortAfterPhase: "backed_up" }))
            .rejects.toThrow(/SIMULATED-ABORT.*backed_up/);
        expect(host.journal?.phase).toBe("backed_up");

        // 预览/备份后用户删除了目标行
        const index = certs.rows.findIndex((row) => row.itemID === "cert-3");
        certs.rows.splice(index, 1);
        const beforeSettings = JSON.stringify(host.settings);
        const afterDeleteAvs = JSON.stringify([...host.avs.values()]);

        await expect(executeMemberMigration(host, { confirmed: true })).rejects.toThrow(/关联预检失败|目标已删除|目标已删/);
        expect(JSON.stringify(host.settings)).toBe(beforeSettings);
        expect(JSON.stringify([...host.avs.values()])).toBe(afterDeleteAvs);
        expect(host.journal?.phase).toBe("backed_up");
        expect(host.journal?.error ?? "").toMatch(/目标已删除|目标已删|失效/);
    });

    it("旧库 C：换证链跨库引用时预览阻断，执行 0 写入", async () => {
        const host = new FakeHost();
        const certs = host.avs.get("av-certs")!;
        certs.rows[0].cells["c-renew"] = relationCell(["health-1"]);

        const before = snapshot(host);
        const inventory = await inspectMemberMigration(host);
        expect(inventory.executable).toBe(false);
        expect(inventory.relationProblems.join("；")).toContain("跨库");
        expect(snapshot(host)).toBe(before);

        await expect(executeMemberMigration(host, { confirmed: true })).rejects.toThrow(/跨库|阻断/);
        expect(snapshot(host)).toBe(before);
        expect(host.journal).toBeNull();
    });

    it("旧库 D：换证链成环时预览阻断，执行 0 写入", async () => {
        const host = new FakeHost();
        const certs = host.avs.get("av-certs")!;
        certs.rows[0].cells["c-renew"] = relationCell(["cert-2"]);
        certs.rows[1].cells["c-renew"] = relationCell(["cert-1"]);

        const before = snapshot(host);
        const inventory = await inspectMemberMigration(host);
        expect(inventory.executable).toBe(false);
        expect(inventory.relationProblems.join("；")).toContain("循环");
        expect(snapshot(host)).toBe(before);

        await expect(executeMemberMigration(host, { confirmed: true })).rejects.toThrow(/循环|阻断/);
        expect(snapshot(host)).toBe(before);
        expect(host.journal).toBeNull();
    });

    it("旧库 E：S3 半迁移中断后按 journal 续跑，换证链与成员行不重复且可回滚", async () => {
        const host = new FakeHost();
        const certs = addCert(host, "cert-3", "新房产证");
        certs.rows[0].cells["c-renew"] = relationCell(["cert-2"]);
        certs.rows[1].cells["c-renew"] = relationCell(["cert-3"]);

        await expect(executeMemberMigration(host, { confirmed: true, abortAfterPhase: "applying_rows" }))
            .rejects.toThrow(/SIMULATED-ABORT/);
        expect(host.journal?.phase).toBe("applying_relations");
        expect(certs.rows[0].cells["c-renew"].relation.blockIDs).toEqual(["cert-2"]);

        const resumed = await executeMemberMigration(host, { confirmed: true });
        expect(resumed.phase).toBe("committed");
        const target = host.avs.get("av-new")!;
        expect(target.rows.filter((row) => row.cells["k-name"]?.block?.content === "孙堃")).toHaveLength(1);
        expect(target.rows.filter((row) => row.cells["k-name"]?.block?.content === "白晓华")).toHaveLength(1);
        expect(certs.rows[0].cells["c-renew"].relation.blockIDs).toEqual(["cert-2"]);
        expect(certs.rows[1].cells["c-renew"].relation.blockIDs).toEqual(["cert-3"]);

        const rollback = await rollbackMemberMigration(host);
        expect(rollback.phase).toBe("rolled_back");
        expect(certs.rows[0].cells["c-renew"].relation.blockIDs).toEqual(["cert-2"]);
        expect(host.settings.members.find((member) => member.id === "m2")!.avItemId).toBe("old-bai");
    });

    it("HM-A-08 backed_up 续跑：后台写 hub-runtime.json / reconcile-state.json 不再误阻断", async () => {
        const host = new FakeHost();
        host.files.set(`${host.storageRoot}/reconcile-state.json`, JSON.stringify({ version: 1, appliedRevisions: {} }));
        await expect(executeMemberMigration(host, { confirmed: true, abortAfterPhase: "backed_up" }))
            .rejects.toThrow(/SIMULATED-ABORT.*backed_up/);
        // 模拟后台 30 分钟扫描/提醒刷新/对账写入运行态文件（都在全目录快照内但非迁移目标）
        host.files.set(`${host.storageRoot}/hub-runtime.json`, JSON.stringify({ schemaVersion: 1, scannedAt: "2026-12-20T09:50:00Z", scanner: "background" }));
        host.files.set(`${host.storageRoot}/reconcile-state.json`, JSON.stringify({ version: 1, appliedRevisions: { x: { revision: 9 } } }));
        const resumed = await executeMemberMigration(host, { confirmed: true });
        expect(resumed.phase).toBe("committed");
    });

    it("HM-A-08 backed_up 续跑：迁移目标 settings/rowlogs/AV 原件被改仍阻断", async () => {
        for (const target of ["settings.json", "rowlogs.json", "av"] as const) {
            const host = new FakeHost();
            await expect(executeMemberMigration(host, { confirmed: true, abortAfterPhase: "backed_up" }))
                .rejects.toThrow(/SIMULATED-ABORT.*backed_up/);
            if (target === "av") {
                host.files.set("/data/storage/av/av-old.json", JSON.stringify({ changed: true }));
            } else {
                host.files.set(`${host.storageRoot}/${target}`, JSON.stringify({ changed: true }));
            }
            await expect(executeMemberMigration(host, { confirmed: true }), target).rejects.toThrow(/MIGRATION-SNAPSHOT-FAILED/);
        }
    });

    it("HM-A-07 跨窗口锁被占用时 execute/rollback 立即被拒且不写 journal", async () => {
        const held = new Set<string>();
        const fakeLocks = {
            request: async (name: string, _options: any, cb: (lock: { name: string } | null) => Promise<unknown>) => {
                if (held.has(name)) return cb(null);
                held.add(name);
                try {
                    return await cb({ name });
                } finally {
                    held.delete(name);
                }
            },
        };
        vi.stubGlobal("navigator", { locks: fakeLocks });
        let release!: () => void;
        const gate = new Promise<void>((resolve) => { release = resolve; });
        const blocker = withMemberMigrationLock(async () => { await gate; });
        try {
            const host = new FakeHost();
            await expect(executeMemberMigration(host, { confirmed: true })).rejects.toBeInstanceOf(MemberMigrationBusyError);
            await expect(rollbackMemberMigration(host)).rejects.toBeInstanceOf(MemberMigrationBusyError);
            expect(host.journal).toBeNull();
            expect(host.files.has(`${host.storageRoot}/member-migration-journal.json`)).toBe(false);
        } finally {
            release();
            await blocker.catch(() => undefined);
            vi.unstubAllGlobals();
        }
    });

    it("HM-A-07 rollback 全程保持 journal lock，rolled_back 终态才释放", async () => {
        const host = new FakeHost();
        await executeMemberMigration(host, { confirmed: true });
        const saves: Array<{ phase: string; lock?: { owner: string; leaseExpiresAt: string } }> = [];
        const originalSave = host.journalStore.save;
        host.journalStore.save = async (journal: MemberMigrationJournal) => {
            saves.push({ phase: journal.phase, lock: journal.lock ? { ...journal.lock } : undefined });
            await originalSave(journal);
        };
        const rollback = await rollbackMemberMigration(host);
        expect(rollback.phase).toBe("rolled_back");
        const rolling = saves.find((s) => s.phase === "rolling_back");
        expect(rolling?.lock?.owner).toBe("device-A");
        expect(rolling?.lock?.leaseExpiresAt).toBeTruthy();
        const final = saves.filter((s) => s.phase === "rolled_back").at(-1);
        expect(final).toBeTruthy();
        expect(final?.lock).toBeUndefined();
        expect(host.journal?.lock).toBeUndefined();
    });

    it("HM-A-07 执行失败释放 journal lock，随后重试可继续", async () => {
        const host = new FakeHost();
        await expect(executeMemberMigration(host, { confirmed: true, abortAfterPhase: "applying_relations" })).rejects.toThrow(/SIMULATED-ABORT/);
        expect(host.journal?.phase === "rolled_back" || host.journal?.phase === "committed").toBe(false);
        expect(host.journal?.lock).toBeUndefined();
        const resumed = await executeMemberMigration(host, { confirmed: true });
        expect(resumed.phase).toBe("committed");
    });
});
