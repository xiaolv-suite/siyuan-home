/**
 * 成员 AV 无损迁移 · S3/S4/S5 日志与幂等断点（H1b）。
 *
 * 所有阶段都先写 journal 再继续；journal 是唯一恢复依据。
 * 回滚只依据 journal 里精确记录的 before/after，绝不全量覆盖用户数据。
 */
import type { IdRemapEntry, RowLogKeyChange, RuntimeKeyChange, RuntimePointerChange, SettingsPointerChange } from "./remap";
import type { MemberRelationSite } from "./plan";
import type { MemberMigrationArchiveEntry } from "@/types";

export const MEMBER_MIGRATION_JOURNAL_NAME = "member-migration-journal.json";
export const MEMBER_MIGRATION_ARCHIVE_DAYS = 30;

export type MemberMigrationPhase =
    | "inventoried"
    | "backed_up"
    | "applying_rows"
    | "applying_relations"
    | "applying_runtime"
    | "applying_rowlogs"
    | "applying_duplicates"
    | "verifying"
    | "committed"
    | "rolling_back"
    | "rolled_back"
    | "failed";

export interface MemberMoveRecord {
    oldAvId: string;
    oldItemID: string;
    name: string;
    action: "merge" | "copy" | "skip";
    newItemID?: string;
    /** 复制行后按姓名回读唯一命中；merge 用目标行 ID 或设置指针 */
    resolvedBy?: "name" | "pointer";
    done?: boolean;
    error?: string;
}

export interface RelationRewriteRecord {
    site: MemberRelationSite;
    before: string[];
    after: string[];
    done: boolean;
    verified: boolean;
    /** 回读失败时的可读原因（保留，不阻断已完成的其它改写） */
    error?: string;
}

export interface DuplicateColumnRewrite {
    moduleId: string;
    avId: string;
    avBlockId?: string;
    primaryKeyId: string;
    duplicateKeyId: string;
    duplicateName: string;
    rows: Array<{
        rowItemID: string;
        beforePrimary: string[];
        beforeDuplicate: string[];
        afterPrimary: string[];
        done?: boolean;
    }>;
    archived: boolean;
}

export interface MemberMigrationVerification {
    verifiedAt: string;
    relationOk: boolean;
    relationChecked: number;
    runtimeOk: boolean;
    runtimeStaleKeys: number;
    rowlogsOk: boolean;
    rowlogsStaleKeys: number;
    membersOk: boolean;
    missingMembers: string[];
    settingsPointersOk: boolean;
    errors: string[];
}

export interface MemberMigrationJournal {
    schemaVersion: 1;
    migrationId: string;
    createdAt: string;
    updatedAt: string;
    phase: MemberMigrationPhase;
    backupPath: string;
    backupSha256: string;
    target: { avId: string; avBlockId?: string; docId?: string };
    sourceAvIds: string[];
    remaps: IdRemapEntry[];
    moves: MemberMoveRecord[];
    relationRewrites: RelationRewriteRecord[];
    runtimeChanges: RuntimeKeyChange[];
    runtimePointerChanges: RuntimePointerChange[];
    rowlogChanges: RowLogKeyChange[];
    settingsChanges: SettingsPointerChange[];
    duplicateColumns: DuplicateColumnRewrite[];
    /** S5：旧 AV/重复列归档（30 天，不物理删除） */
    archive?: { entries: MemberMigrationArchiveEntry[]; expiresAt: string };
    verification?: MemberMigrationVerification;
    /** U5：迁移执行锁（deviceId + lease），防双端同时修复撞车 */
    lock?: { owner: string; leaseExpiresAt: string };
    error?: string;
    rolledBackAt?: string;
    rollbackProtected?: { relations: number; runtime: number; rowlogs: number; settings: number; duplicates: number };
}

export class MemberMigrationJournalCorruptedError extends Error {
    readonly code = "MEMBER_MIGRATION_JOURNAL_CORRUPTED";
    readonly reason: string;
    constructor(reason: string) {
        super(`成员迁移日志已损坏或格式无效（${reason}）；已保留原日志证据并阻断迁移/回滚，请先恢复或手动隔离该日志后再试`);
        this.name = "MemberMigrationJournalCorruptedError";
        this.reason = reason;
    }
}

export function isMemberMigrationJournalCorruptedError(err: unknown): err is MemberMigrationJournalCorruptedError {
    return err instanceof MemberMigrationJournalCorruptedError
        || (err as { code?: string } | null | undefined)?.code === "MEMBER_MIGRATION_JOURNAL_CORRUPTED";
}

export interface MigrationJournalStore {
    load(): Promise<MemberMigrationJournal | null>;
    save(journal: MemberMigrationJournal): Promise<void>;
    clear?(): Promise<void>;
}

export function newMigrationId(now = Date.now()): string {
    const cryptoApi = (globalThis as { crypto?: Crypto }).crypto;
    if (cryptoApi && typeof cryptoApi.randomUUID === "function") {
        return `mm-${now.toString(36)}-${cryptoApi.randomUUID().replace(/-/g, "").slice(0, 16)}`;
    }
    if (cryptoApi && typeof cryptoApi.getRandomValues === "function") {
        const bytes = new Uint8Array(8);
        cryptoApi.getRandomValues(bytes);
        return `mm-${now.toString(36)}-${Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("")}`;
    }
    // 无 Web Crypto 的极端环境：退化为时间戳+进程内递增计数（仍保持唯一）
    migrationIdFallbackCounter += 1;
    return `mm-${now.toString(36)}-${migrationIdFallbackCounter.toString(36).padStart(6, "0")}`;
}

let migrationIdFallbackCounter = 0;

export function isPendingPhase(phase: MemberMigrationPhase): boolean {
    return phase !== "committed" && phase !== "rolled_back" && phase !== "failed";
}

export function isTerminalPhase(phase: MemberMigrationPhase): boolean {
    return phase === "committed" || phase === "rolled_back" || phase === "failed";
}

/** 归档到期时间：迁移完成 + 30 天 */
export function archiveExpiry(now: number): string {
    return new Date(now + MEMBER_MIGRATION_ARCHIVE_DAYS * 86400 * 1000).toISOString();
}

/** 清理过期归档条目（只清设置清单，绝不删任何 AV/列数据） */
export function pruneArchiveEntries(
    entries: MemberMigrationArchiveEntry[] | undefined,
    now = Date.now(),
): MemberMigrationArchiveEntry[] {
    if (!Array.isArray(entries)) return [];
    return entries.filter((entry) => {
        const expires = Date.parse(entry?.expiresAt ?? "");
        return !Number.isFinite(expires) || expires > now;
    });
}

/**
 * 执行锁：同一时刻只允许一个迁移；租约到期可被新调用接管（防崩溃死锁）。
 * 返回 null=已获取；返回字符串=被他人持有（含可读原因）。
 */
export function acquireJournalLock(
    journal: MemberMigrationJournal | null,
    owner: string,
    now = Date.now(),
    leaseMs = 10 * 60 * 1000,
): string | null {
    void leaseMs;
    if (!journal) return null;
    if (isTerminalPhase(journal.phase)) return null;
    const current = journal.lock;
    if (!current) return null;
    const expires = Date.parse(current.leaseExpiresAt);
    if (Number.isFinite(expires) && expires <= now) return null;
    if (current.owner && current.owner !== owner) {
        return `另一个窗口/设备正在执行迁移（${current.owner}，租约至 ${current.leaseExpiresAt}）`;
    }
    return null;
}

export function withJournalLock(
    journal: MemberMigrationJournal,
    owner: string,
    now = Date.now(),
    leaseMs = 10 * 60 * 1000,
): MemberMigrationJournal {
    return {
        ...journal,
        lock: { owner, leaseExpiresAt: new Date(now + leaseMs).toISOString() },
    };
}
