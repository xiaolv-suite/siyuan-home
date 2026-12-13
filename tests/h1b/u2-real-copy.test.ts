/**
 * H1b U2 真实 6806 脱敏副本回放（本地门禁；CI 无副本时 skip）。
 *
 * 前置：node scripts/h1b-sim-u2.mjs --source D:\SIYUAN --out %TEMP%\h1b-u2-real
 * 运行：$env:LV_H1B_U2_DIR="%TEMP%\h1b-u2-real"; vitest run tests/h1b/u2-real-copy.test.ts
 *
 * 本测试只读副本文件做 S1 盘点 + S2 双备份回放；S3–S5 全链路在 h1b-simulations.test.ts 的
 * 6806 形态 fixture 上执行。绝不启动思源、不连接内核、不触碰源工作区/6807。
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import type { HomeSettings } from "@/types";
import type { HubRuntime } from "@/core/hub/runtime-types";
import type { RowLogs } from "@/core/rowlog";
import type { AvColumnInfo, AvLedgerRaw, MemberMigrationHost } from "@/core/member-migration/host";
import type { DuplicateMemberColumnRef, MemberAvRef } from "@/core/member-migration/plan";
import type { MemberMigrationJournal } from "@/core/member-migration/journal";
import { inspectMemberMigration } from "@/core/member-migration/engine";
import { createMigrationSnapshot, loadAndVerifyMigrationSnapshot } from "@/core/member-migration/snapshot";

const ROOT = process.env.LV_H1B_U2_DIR;
const describeReal = ROOT ? describe : describe.skip;

const MEMBER_NAME_RX = /^(姓名|成员|成员姓名|主键|name)$/i;
const MEMBER_ROLE_RX = /^(角色|身份|关系|家庭角色|role)$/i;
const MEMBER_COLUMN_RX = /^(成员|成员姓名|所属成员|member|members?)$/i;

function avDir(): string { return path.join(ROOT!, "data/storage/av"); }
function petalDir(): string { return path.join(ROOT!, "data/storage/petal/siyuan-home"); }

function readJson<T>(file: string, fallback: T): T {
    try {
        return JSON.parse(fs.readFileSync(file, "utf8")) as T;
    } catch {
        return fallback;
    }
}

function loadRawAv(avId: string): any {
    const file = path.join(avDir(), `${avId}.json`);
    return JSON.parse(fs.readFileSync(file, "utf8"));
}

function rawToLedger(avId: string): AvLedgerRaw {
    const raw = loadRawAv(avId);
    const columns: AvColumnInfo[] = (raw.keyValues ?? []).map((item: any) => ({
        id: String(item?.key?.id ?? ""),
        name: item?.key?.name,
        type: item?.key?.type,
    })).filter((column: AvColumnInfo) => Boolean(column.id));
    const itemIds: string[] = [...new Set((raw.views ?? []).flatMap((view: any) => Array.isArray(view.itemIds) ? view.itemIds : []))];
    const rows = itemIds.map((itemID) => {
        const cells: Record<string, any> = {};
        for (const item of raw.keyValues ?? []) {
            const value = (item.values ?? []).find((entry: any) => String(entry.blockID ?? "") === itemID || String(entry?.id ?? "") === itemID);
            if (value) cells[String(item.key.id)] = value;
        }
        return { itemID, cells };
    });
    return { avId, columns, rows, complete: rows.length === itemIds.length };
}

function memberLike(avId: string, memberNames: Set<string>): boolean {
    try {
        const raw = loadRawAv(avId);
        const keys = (raw.keyValues ?? []).map((item: any) => item?.key ?? {});
        const hasName = keys.some((key: any) => key.type === "block" && MEMBER_NAME_RX.test(String(key.name ?? "").trim()));
        const hasRole = keys.some((key: any) => (key.type === "select" || key.type === "mSelect") && MEMBER_ROLE_RX.test(String(key.name ?? "").trim()));
        if (!hasName || !hasRole) return false;
        const hasMemberSchema = keys.some((key: any) =>
            (key.type === "date" && /生日|出生/.test(String(key.name ?? "")))
            || (key.type === "checkbox" && /农历/.test(String(key.name ?? "")))
            || (key.type === "mAsset" && /头像/.test(String(key.name ?? "")))
            || /关系说明|上装尺码|下装尺码|鞋码|忌口/.test(String(key.name ?? "")),
        );
        if (hasMemberSchema) return true;
        for (const item of raw.keyValues ?? []) {
            if (item?.key?.type !== "block") continue;
            for (const value of item.values ?? []) {
                const name = String(value?.block?.content ?? "").trim().replace(/\s+/g, " ");
                if (name && memberNames.has(name)) return true;
            }
        }
        return false;
    } catch {
        return false;
    }
}

function cellText(cell: any): string {
    return String(cell?.block?.content ?? cell?.text?.content ?? "").trim();
}

class RealCopyHost implements MemberMigrationHost {
    settings: HomeSettings;
    runtime: HubRuntime;
    rowlogs: RowLogs;
    journal: MemberMigrationJournal | null = null;
    storageRoot = "/data/storage/petal/siyuan-home";
    constructor() {
        this.settings = readJson<HomeSettings>(path.join(petalDir(), "settings.json"), { enabledModules: [], members: [], leadOverrides: {}, notifyHour: 8, silentFrom: 22, silentTo: 8, dbRefs: {} });
        this.runtime = readJson<HubRuntime>(path.join(petalDir(), "hub-runtime.json"), { schemaVersion: 1, snoozed: {}, planDates: {}, muted: {}, handledYear: {}, handledUntil: {}, handled: {}, renewHistory: {}, memos: [] });
        this.rowlogs = readJson<RowLogs>(path.join(petalDir(), "rowlogs.json"), {});
    }
    now() { return Date.now(); }
    deviceId() { return "u2-readonly"; }
    snapshotIo = {
        listDir: async (dir: string) => {
            const real = path.join(ROOT!, dir.replace(/^\/+/, "").replace(/\//g, path.sep));
            if (!fs.existsSync(real)) return [];
            return fs.readdirSync(real, { withFileTypes: true }).map((entry) => ({ name: entry.name, isDir: entry.isDirectory() }));
        },
        readFile: async (file: string) => fs.readFileSync(path.join(ROOT!, file.replace(/^\/+/, "").replace(/\//g, path.sep)), "utf8"),
        writeFile: async (file: string, content: string) => {
            const real = path.join(ROOT!, file.replace(/^\/+/, "").replace(/\//g, path.sep));
            fs.mkdirSync(path.dirname(real), { recursive: true });
            fs.writeFileSync(real, content);
        },
    };
    journalStore = { load: async () => this.journal, save: async (journal: MemberMigrationJournal) => { this.journal = journal; } };
    loadSettings() { return this.settings; }
    async saveSettings() { throw new Error("U2 read-only host"); }
    async loadRuntime() { return this.runtime; }
    async saveRuntime() { throw new Error("U2 read-only host"); }
    async loadRowLogs() { return this.rowlogs; }
    async saveRowLogs() { throw new Error("U2 read-only host"); }
    async readAv(avId: string) { return rawToLedger(avId); }
    async readMemberAvs(): Promise<{ target: MemberAvRef; orphans: MemberAvRef[]; warnings: string[] }> {
        const ref = this.settings.dbRefs.members;
        const toRef = (avId: string): MemberAvRef => {
            const ledger = rawToLedger(avId);
            const nameCol = ledger.columns.find((column) => column.type === "block");
            const roleCol = ledger.columns.find((column) => column.type === "select" || column.type === "mSelect");
            return {
                avId,
                avBlockId: ref?.avBlockId,
                docId: ref?.docId,
                rows: ledger.rows.map((row) => ({
                    itemID: row.itemID,
                    name: nameCol ? cellText(row.cells[nameCol.id]) : "",
                    summary: roleCol ? String(row.cells[roleCol.id]?.mSelect?.[0]?.content ?? row.cells[roleCol.id]?.select?.content ?? "") : "",
                })),
            };
        };
        const avIds = fs.readdirSync(avDir()).filter((file) => file.endsWith(".json")).map((file) => file.replace(/\.json$/, ""));
        const memberNames = new Set((this.settings.members ?? []).map((member) => String(member.name ?? "").trim().replace(/\s+/g, " ")).filter(Boolean));
        const orphans = avIds
            .filter((avId) => avId !== ref?.avId && memberLike(avId, memberNames))
            .map(toRef)
            .filter((av) => av.rows.length > 0);
        return { target: ref?.avId ? toRef(ref.avId) : { avId: "", rows: [] }, orphans, warnings: [] };
    }
    async scanRelationSites(ids: string[]) {
        const wanted = new Set(ids);
        const sites: any[] = [];
        const readErrors: string[] = [];
        for (const [moduleId, ref] of Object.entries(this.settings.dbRefs ?? {})) {
            if (!ref?.avId || ref.provisional) continue;
            try {
                const ledger = rawToLedger(ref.avId);
                if (!ledger.complete) {
                    readErrors.push(`${moduleId}（读取不完整）`);
                    continue;
                }
                for (const row of ledger.rows) {
                    for (const [keyID, cell] of Object.entries(row.cells)) {
                        const blockIDs = (cell as any)?.relation?.blockIDs;
                        if (!Array.isArray(blockIDs) || !blockIDs.some((id: string) => wanted.has(id))) continue;
                        sites.push({ moduleId, avId: ref.avId, avBlockId: ref.avBlockId, rowItemID: row.itemID, keyID, blockIDs: [...blockIDs] });
                    }
                }
            } catch (error) {
                readErrors.push(`${moduleId}（${error instanceof Error ? error.message : String(error)}）`);
            }
        }
        return { sites, readErrors };
    }
    async scanDuplicateMemberColumns(): Promise<DuplicateMemberColumnRef[]> {
        const out: DuplicateMemberColumnRef[] = [];
        for (const [moduleId, ref] of Object.entries(this.settings.dbRefs ?? {})) {
            if (!ref?.avId || ref.provisional || !ref.columns?.member) continue;
            try {
                const ledger = rawToLedger(ref.avId);
                const used = new Set(Object.values(ref.columns ?? {}).map(String));
                for (const column of ledger.columns) {
                    if (column.type !== "relation" || column.id === ref.columns.member) continue;
                    if (used.has(column.id) || !MEMBER_COLUMN_RX.test(String(column.name ?? "").trim())) continue;
                    const rowsWithData = ledger.rows.filter((row) => Array.isArray((row.cells[column.id] as any)?.relation?.blockIDs) && (row.cells[column.id] as any).relation.blockIDs.length > 0).length;
                    out.push({ moduleId, avId: ref.avId, avBlockId: ref.avBlockId, primaryKeyId: ref.columns.member, duplicateKeyId: column.id, duplicateName: String(column.name ?? ""), rowsWithData });
                }
            } catch { /* skip unreadable */ }
        }
        return out;
    }
    async copyMemberRows() { throw new Error("U2 read-only host"); }
    async writeRelation() { throw new Error("U2 read-only host"); }
    async writeCellRelation() { throw new Error("U2 read-only host"); }
    async rowLogSummary() {
        const keys = Object.keys(this.rowlogs ?? {});
        return { generation: "A" as const, fileKeys: keys.length, entityKeys: 0, mixedKeys: 0, totalEntries: Object.values(this.rowlogs ?? {}).reduce((sum, log) => sum + Object.values(log).reduce((n, list) => n + (Array.isArray(list) ? list.length : 0), 0), 0) };
    }
    countRuntimeReminderKeys(runtime: HubRuntime) {
        return ["snoozed", "snoozeCounts", "planDates", "muted", "handledYear", "handledUntil", "handled", "renewHistory"].reduce((sum, key) => sum + Object.keys((runtime as any)[key] ?? {}).length, 0);
    }
}

describeReal("U2 真实 6806 脱敏副本（只读回放）", () => {
    it("S1 盘点 + S2 双备份 SHA-256 回读通过，源工作区 0 改动", async () => {
        const host = new RealCopyHost();
        const inventory = await inspectMemberMigration(host);
        expect(inventory.summary.target.rows).toBeGreaterThanOrEqual(3);
        expect(inventory.plan.target.avId).toBeTruthy();
        const avIds = [inventory.plan.target.avId, ...inventory.plan.orphans.map((av) => av.avId)].filter(Boolean);
        const { snapshot, backupPath } = await createMigrationSnapshot({
            migrationId: `u2-real-${Date.now().toString(36)}`,
            avIds,
            storageRoot: "/data/storage/petal/siyuan-home",
            io: host.snapshotIo,
        });
        const loaded = await loadAndVerifyMigrationSnapshot(host.snapshotIo, backupPath, snapshot.migrationId);
        expect(loaded.manifestSha256).toBe(snapshot.manifestSha256);
        const manifest = readJson<any>(path.join(ROOT!, "u2-manifest.json"), {});
        expect(manifest.sourceUnchanged).toBe(true);
        const result = {
            targetRows: inventory.summary.target.rows,
            orphans: inventory.summary.orphans,
            affectedTables: inventory.summary.affectedTables,
            affectedRows: inventory.summary.affectedRows,
            affectedCells: inventory.summary.affectedCells,
            duplicateColumns: inventory.summary.duplicateColumns,
            rowlog: inventory.summary.rowlog,
            runtimeKeys: inventory.summary.runtimeReminderKeys,
            blockers: inventory.plan.blockers,
            warnings: inventory.warnings,
            backupPath,
            backupSha256: snapshot.manifestSha256,
            backupFiles: snapshot.files.length,
            backupAvFiles: snapshot.avFiles.length,
            backupBytes: snapshot.totalBytes,
            sourceUnchanged: manifest.sourceUnchanged,
            desensitizedReplacements: manifest.desensitizedReplacements ?? 0,
        };
        fs.writeFileSync(path.join(ROOT!, "u2-real-result.json"), JSON.stringify(result, null, 2));
        expect(result.backupFiles).toBeGreaterThan(0);
        expect(result.backupAvFiles).toBe(avIds.length);
    });
});
