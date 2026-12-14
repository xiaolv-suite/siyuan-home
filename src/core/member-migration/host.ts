/**
 * 成员 AV 无损迁移 · 宿主端口（H1b）。
 *
 * engine 只依赖这组窄接口：生产实现走 siyuan 内核，测试/U2–U4 仿真用内存假宿主。
 */
import type { HomeSettings } from "@/types";
import type { HubRuntime } from "@/core/hub/runtime-types";
import type { RowLogs } from "@/core/rowlog";
import type { MemberAvRef, DuplicateMemberColumnRef, MemberRelationSite } from "./plan";
import type { SnapshotIo } from "./snapshot";
import type { MigrationJournalStore } from "./journal";

export interface AvColumnInfo {
    id: string;
    name?: string;
    type?: string;
}

export interface AvRowRaw {
    itemID: string;
    /** 列 keyID → 原始 cell（与内核 renderAttributeView 返回结构一致） */
    cells: Record<string, any>;
}

export interface AvLedgerRaw {
    avId: string;
    avBlockId?: string;
    docId?: string;
    columns: AvColumnInfo[];
    rows: AvRowRaw[];
    complete: boolean;
}

export interface RowLogSourceSummary {
    generation: "A" | "B" | "C";
    fileKeys: number;
    entityKeys: number;
    mixedKeys: number;
    totalEntries: number;
}

export interface MemberMigrationHost {
    now(): number;
    deviceId(): string;
    storageRoot: string;
    snapshotIo: SnapshotIo;
    journalStore: MigrationJournalStore;

    loadSettings(): HomeSettings;
    saveSettings(settings: HomeSettings): Promise<void>;
    loadRuntime(): Promise<HubRuntime>;
    saveRuntime(runtime: HubRuntime): Promise<void>;
    loadRowLogs(): Promise<RowLogs>;
    saveRowLogs(logs: RowLogs): Promise<void>;

    /** 只读读取一个 AV（全量分页；complete=false 时不得进入 S3） */
    readAv(avId: string, avBlockId?: string): Promise<AvLedgerRaw>;
    /** 成员 AV 候选：目标 + 历史孤儿（按姓名/角色列识别，排除已归档） */
    readMemberAvs(): Promise<{ target: MemberAvRef; orphans: MemberAvRef[]; warnings: string[] }>;
    /** 扫描所有台账 relation 单元格里引用指定旧 ID 的位置（只读） */
    scanRelationSites(ids: string[]): Promise<{ sites: MemberRelationSite[]; readErrors: string[] }>;
    /** GJ2：只读扫描所有非空 relation 单元格（含换证链等非成员关联），用于迁移前影响预览 */
    scanRelationCells?(): Promise<{ sites: MemberRelationSite[]; readErrors: string[] }>;
    /** 扫描未被 dbRef 使用、但与成员主列同义的历史重复列 */
    scanDuplicateMemberColumns(): Promise<DuplicateMemberColumnRef[]>;
    /** 复制历史成员行到目标 AV（保留原 itemID 优先；内核换 ID 由回读解析） */
    copyMemberRows(input: {
        target: { avId: string; avBlockId?: string; docId?: string; columns: AvColumnInfo[] };
        source: { avId: string; avBlockId?: string; columns?: AvColumnInfo[] };
        rowItemIDs: string[];
    }): Promise<{ requested: number; inserted: number }>;
    /** 写 relation 单元格（按目标 AV 的 avID）；direction 用于幂等键区分正向/回滚 */
    writeRelation(input: {
        avId: string;
        avBlockId?: string;
        rowItemID: string;
        keyID: string;
        blockIDs: string[];
        direction?: "apply" | "rollback";
    }): Promise<void>;
    /** 合并重复列的成员引用到主列（同一行取并集） */
    writeCellRelation(input: {
        avId: string;
        avBlockId?: string;
        rowItemID: string;
        keyID: string;
        blockIDs: string[];
        direction?: "duplicate-apply" | "duplicate-rollback";
    }): Promise<void>;
    rowLogSummary(): Promise<RowLogSourceSummary>;
    countRuntimeReminderKeys(runtime: HubRuntime): number;
}
