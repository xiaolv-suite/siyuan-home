/**
 * 小驴管家 · 10 张核心实体台账「一物一档 .sy」3 步无损迁移向导引擎 (entity-migration.ts)
 *
 * 严格遵循：
 * - 第 1 步 · 演练预览（Dry-Run，零磁盘写入）：仅扫描 10 张 `ready` 核心实体台账，严格保底不删不改任何非空 `skeleton`/`planned` 台账；
 * - 第 2 步 · 冲突人工确认队列 + 30 天 SHA-256 备份 + 原子迁移（`batchReplaceAttributeViewBlocks` + `rowlogs` 双写迁入 `.sy`）；
 * - 第 3 步 · 总账核对单 + 30 天一键回滚（严格校验 SHA-256 与有效期，绝不删除用户已手写修改的文档）。
 */

import {
    batchReplaceAttributeViewBlocks,
    buildPrimaryBlockCell,
    getBlockKramdown,
    removeDoc,
    renderLedgerAll,
    setCellResilient,
    sql,
    type AvRow,
} from "./siyuan";
import { sha256Hex } from "./diary-envelope";
import {
    assertSameEncryptionBoundary,
    createAndBindEntityDocForRow,
    ENTITY_DOC_ATTR_AV_ID,
    ENTITY_DOC_ATTR_ENTITY_ID,
    inspectRowEntityBinding,
    READY_ENTITY_MODULES,
    resolveEntityTargetParentHPath,
    sanitizeEntityFileSegment,
} from "./entity-doc-binding";
import { BUILT_IN_MODULES } from "./modules";
import {
    countTotalLogEntries,
    loadRowLogs,
    loadRowLogsStrict,
    logKey,
    mergeSingleRowLog,
    retireLegacyRowLogs,
    ROWLOGS_RETIREMENT_META_NAME,
    saveRowLogs,
    type RowLog,
    type RowLogs,
} from "./rowlog";
import { setBlockAttrs } from "./siyuan";
import { loadDataSafe, saveSettings } from "./settings";
import { withEntityMigrationLock } from "./entity-migration-lock";

export const ENTITY_MIGRATION_BACKUP_NAME = "entity-migration-backup.json";
export const ENTITY_MIGRATION_JOURNAL_NAME = "entity-migration-journal.json";
export const ENTITY_MIGRATION_RETENTION_DAYS = 30;

export type ConflictType = "duplicate_title" | "existing_entity_doc" | "encryption_boundary";
export type ConflictResolutionChoice = "reuse" | "create_new" | "skip";

export class EntityMigrationConflictError extends Error {
    constructor(message: string) {
        super(`[ENTITY-MIGRATION-CONFLICT] ${message}`);
        this.name = "EntityMigrationConflictError";
    }
}

export class EntityMigrationBackupError extends Error {
    constructor(message: string) {
        super(`[ENTITY-MIGRATION-BACKUP-FAILED] ${message}`);
        this.name = "EntityMigrationBackupError";
    }
}

export class EntityMigrationRollbackError extends Error {
    constructor(message: string) {
        super(`[ENTITY-MIGRATION-ROLLBACK-FAIL-CLOSED] ${message}`);
        this.name = "EntityMigrationRollbackError";
    }
}

/** 台账读取不完整（分页截断/读取异常）时 fail-closed 抛出的错误（HM-A-05）。 */
export class EntityMigrationLedgerIncompleteError extends Error {
    readonly code = "ENTITY_MIGRATION_LEDGER_INCOMPLETE";
    constructor(message: string) {
        super(`[ENTITY-MIGRATION-LEDGER-INCOMPLETE] ${message}`);
        this.name = "EntityMigrationLedgerIncompleteError";
    }
}

export interface MigrationPendingItem {
    key: string; // `${moduleId}:${itemID}`
    moduleId: string;
    avId: string;
    itemID: string;
    title: string;
    targetHPath: string;
    rowLogCount: number;
    conflictType?: ConflictType;
    conflictDetail?: string;
    existingDocId?: string;
    existingDocHPath?: string;
    row: AvRow;
}

export interface ModuleDryRunSummary {
    moduleId: string;
    moduleLabel: string;
    avId: string;
    ledgerDocId?: string;
    notebookId?: string;
    encrypted?: boolean;
    targetParentHPath: string;
    totalRows: number;
    alreadyBoundCount: number;
    pendingCount: number;
    conflictCount: number;
    boundaryError?: string;
    pendingItems: MigrationPendingItem[];
}

export interface EntityMigrationDryRunReport {
    generatedAt: string;
    modules: ModuleDryRunSummary[];
    totalRows: number;
    alreadyBoundCount: number;
    pendingCount: number;
    conflictCount: number;
    boundaryConflictCount: number;
    rowLogEntriesPendingCount: number;
    preservedNonReadyModules: string[];
}

export interface EntityMigrationBackupRowSnapshot {
    moduleId: string;
    avId: string;
    primaryKeyID: string;
    itemID: string;
    title: string;
    row: AvRow;
    hadRowLog: boolean;
}

export interface EntityMigrationBackupPayload {
    schemaVersion: 1;
    migrationId: string;
    createdAt: string;
    modules: Array<{
        moduleId: string;
        avId: string;
        docId?: string;
        notebook?: string;
        columns?: Record<string, string>;
    }>;
    rows: EntityMigrationBackupRowSnapshot[];
    rowlogsSnapshot: RowLogs;
}

export interface EntityMigrationBackupFile {
    schemaVersion: 1;
    migrationId: string;
    createdAt: string;
    expiresAt: string;
    retentionDays: number;
    sha256: string;
    payload: EntityMigrationBackupPayload;
}

export interface MigratedDocRecord {
    moduleId: string;
    avId: string;
    itemID: string;
    docId: string;
    notebookId: string;
    hpath: string;
    reused: boolean;
    contentSha256: string;
}

export interface EntityMigrationJournal {
    schemaVersion: 1;
    migrationId: string;
    status: "IN_PROGRESS" | "COMMITTED" | "ROLLED_BACK";
    committedAt: string;
    rolledBackAt?: string;
    expiresAt: string;
    backupFile: string;
    backupSha256: string;
    beforeTotalRows: number;
    migratedCount: number;
    skippedCount: number;
    failedCount: number;
    rowLogsMigratedCount: number;
    rowLogsRetired: boolean;
    createdDocs: MigratedDocRecord[];
    failures: Array<{ key: string; moduleId: string; itemID: string; title: string; reason: string }>;
}

export interface EntityMigrationRollbackResult {
    migrationId: string;
    restoredRowsCount: number;
    restoredRowLogsCount: number;
    deletedUnmodifiedDocs: string[];
    protectedModifiedDocs: string[];
}

function stripIalTail(kramdown: string): string {
    return String(kramdown ?? "")
        .replace(/\n\{:\s*[^}\n]*\bid="[^"]+"[^}\n]*\}\s*$/m, "")
        .trim();
}

function parseEntityIdFromIal(ial?: string): string | undefined {
    if (!ial) return undefined;
    const m = ial.match(new RegExp(`${ENTITY_DOC_ATTR_ENTITY_ID}="([^"]*)"`));
    return m ? m[1] : undefined;
}

/**
 * 第 1 步 · 演练预览（Dry-Run，严格零磁盘写入）：
 * 扫描 10 张 `ready` 核心实体台账的存量游离行、目标目录与重名/加密边界冲突，
 * 并显式列明受保护的非空 `skeleton`/`planned` 台账（绝不修改或删除）。
 */
export async function previewEntityMigrationDryRun(
    plugin: any,
    options?: { t?: (k: string) => string },
): Promise<EntityMigrationDryRunReport> {
    const t = options?.t ?? ((k: string) => (typeof plugin?.i18nText === "function" ? plugin.i18nText(k) : k));
    const dbRefs = plugin?.settings?.dbRefs ?? {};
    const enabledModules = new Set<string>(plugin?.settings?.enabledModules ?? []);
    const allLogs = typeof plugin?.loadData === "function"
        ? await loadRowLogs(plugin).catch(() => ({} as RowLogs))
        : ({} as RowLogs);

    const preservedNonReadyModules: string[] = [];
    for (const mod of BUILT_IN_MODULES) {
        if (mod.devStatus !== "ready" && (dbRefs[mod.id]?.avId || enabledModules.has(mod.id))) {
            preservedNonReadyModules.push(mod.id);
        }
    }

    const modules: ModuleDryRunSummary[] = [];
    let totalRows = 0;
    let alreadyBoundCount = 0;
    let pendingCount = 0;
    let conflictCount = 0;
    let boundaryConflictCount = 0;
    let rowLogEntriesPendingCount = 0;

    for (const moduleId of READY_ENTITY_MODULES) {
        const ref = dbRefs[moduleId];
        if (!ref?.avId) continue;

        const modRaw = t(`module.${moduleId}`);
        const moduleLabel = modRaw && modRaw !== `module.${moduleId}` ? modRaw : moduleId;

        let boundaryError: string | undefined;
        let notebookId = ref.notebook;
        let encrypted: boolean | undefined;
        try {
            const boundary = await assertSameEncryptionBoundary({ dbRef: ref });
            notebookId = boundary.notebookId;
            encrypted = boundary.encrypted;
        } catch (err) {
            boundaryError = err instanceof Error ? err.message : String(err);
        }

        let ledger: Awaited<ReturnType<typeof renderLedgerAll>>;
        try {
            ledger = await renderLedgerAll(ref.avId, 200, { blockID: ref.avBlockId });
        } catch (err) {
            throw new EntityMigrationLedgerIncompleteError(
                `台账「${moduleLabel}」(${ref.avId}) 读取失败，已 Fail-Closed 中止预览：${err instanceof Error ? err.message : String(err)}`,
            );
        }
        if (!ledger.complete) {
            throw new EntityMigrationLedgerIncompleteError(
                `台账「${moduleLabel}」(${ref.avId}) 读取不完整（${ledger.rows.length}/${ledger.rowCount} 行），已 Fail-Closed 中止预览，避免漏行误判为已迁移`,
            );
        }
        const targetParentHPath = await resolveEntityTargetParentHPath(
            moduleId,
            ref,
            plugin?.settings?.rootPath,
            moduleLabel,
        );

        let existingDocs: Array<{ id: string; hpath: string; content?: string; ial?: string }> = [];
        if (notebookId) {
            try {
                const escBox = notebookId.replace(/'/g, "''");
                const escPrefix = targetParentHPath.replace(/'/g, "''");
                const pageSize = 500;
                const seenDocIds = new Set<string>();
                for (let page = 0; page < 100; page++) {
                    const offset = page * pageSize;
                    const batch = await sql<{ id: string; hpath: string; content?: string; ial?: string }>(
                        `SELECT id, hpath, content, ial FROM blocks WHERE type='d' AND box='${escBox}' AND hpath LIKE '${escPrefix}/%' ORDER BY id ASC LIMIT ${pageSize} OFFSET ${offset}`,
                    );
                    if (!Array.isArray(batch) || batch.length === 0) break;
                    let added = 0;
                    for (const doc of batch) {
                        if (doc?.id && !seenDocIds.has(doc.id)) {
                            seenDocIds.add(doc.id);
                            existingDocs.push(doc);
                            added++;
                        }
                    }
                    if (batch.length < pageSize || added === 0) break;
                }
            } catch {
                /* soft query */
            }
        }

        const existingByHPath = new Map<string, { id: string; hpath: string; entityId?: string }>();
        const existingByEntityId = new Map<string, { id: string; hpath: string }>();
        for (const doc of existingDocs) {
            const entityId = parseEntityIdFromIal(doc.ial);
            if (doc.hpath) {
                existingByHPath.set(doc.hpath, { id: doc.id, hpath: doc.hpath, entityId });
            }
            if (entityId) {
                existingByEntityId.set(entityId, { id: doc.id, hpath: doc.hpath });
            }
        }

        const primaryKeyID = ref.columns?.name;
        const pendingItems: MigrationPendingItem[] = [];
        let modBound = 0;
        let modConflicts = 0;
        const plannedPathsInModule = new Set<string>();

        for (const row of ledger.rows) {
            const binding = inspectRowEntityBinding(row, primaryKeyID);
            if (binding.bound) {
                modBound++;
                continue;
            }
            const title = binding.title || "未命名记录";
            const candidateHPath = `${targetParentHPath}/${sanitizeEntityFileSegment(title)}`;
            const rowLog = allLogs[logKey(ref.avId, row.itemID)];
            const rowLogCount = rowLog ? countTotalLogEntries({ single: rowLog }) : 0;

            let conflictType: ConflictType | undefined;
            let conflictDetail: string | undefined;
            let existingDocId: string | undefined;
            let existingDocHPath: string | undefined;

            if (boundaryError) {
                conflictType = "encryption_boundary";
                conflictDetail = boundaryError;
                boundaryConflictCount++;
            } else {
                const byEntity = existingByEntityId.get(row.itemID);
                const byPath = existingByHPath.get(candidateHPath);
                if (byEntity) {
                    conflictType = "existing_entity_doc";
                    existingDocId = byEntity.id;
                    existingDocHPath = byEntity.hpath;
                    conflictDetail = `已存在对应档案文档「${byEntity.hpath}」`;
                } else if (byPath) {
                    conflictType = "duplicate_title";
                    existingDocId = byPath.id;
                    existingDocHPath = byPath.hpath;
                    conflictDetail = `目标目录已有同名笔记「${byPath.hpath}」`;
                } else if (plannedPathsInModule.has(candidateHPath)) {
                    conflictType = "duplicate_title";
                    conflictDetail = `台账内存在多条同名记录「${title}」，将产生路径重名`;
                }
            }
            plannedPathsInModule.add(candidateHPath);

            if (conflictType) {
                modConflicts++;
            }
            rowLogEntriesPendingCount += rowLogCount;
            pendingItems.push({
                key: `${moduleId}:${row.itemID}`,
                moduleId,
                avId: ref.avId,
                itemID: row.itemID,
                title,
                targetHPath: candidateHPath,
                rowLogCount,
                ...(conflictType ? { conflictType, conflictDetail, existingDocId, existingDocHPath } : {}),
                row,
            });
        }

        totalRows += ledger.rows.length;
        alreadyBoundCount += modBound;
        pendingCount += pendingItems.length;
        conflictCount += modConflicts;

        modules.push({
            moduleId,
            moduleLabel,
            avId: ref.avId,
            ledgerDocId: ref.docId,
            notebookId,
            encrypted,
            targetParentHPath,
            totalRows: ledger.rows.length,
            alreadyBoundCount: modBound,
            pendingCount: pendingItems.length,
            conflictCount: modConflicts,
            ...(boundaryError ? { boundaryError } : {}),
            pendingItems,
        });
    }

    return {
        generatedAt: new Date().toISOString(),
        modules,
        totalRows,
        alreadyBoundCount,
        pendingCount,
        conflictCount,
        boundaryConflictCount,
        rowLogEntriesPendingCount,
        preservedNonReadyModules,
    };
}

function resolveChoice(
    resolutions: Record<string, ConflictResolutionChoice> | undefined,
    item: MigrationPendingItem,
): ConflictResolutionChoice | undefined {
    if (!resolutions) return undefined;
    return resolutions[item.key] ?? resolutions[item.itemID];
}

/**
 * 第 2 步 · 冲突人工确认 + 30 天 SHA-256 备份 + 原子迁移：
 * 1) 任何冲突项必须先有明确人工抉择（reuse / create_new / skip），跨加密边界项严禁强制迁移；
 * 2) 写前生成 30 天备份快照并执行写后回读 SHA-256 校验，校验失败严格中止；
 * 3) 调用 /api/av/batchReplaceAttributeViewBlocks（isDetached:false）原子绑定并保留原 itemID 与全列，
 *    同步迁入 rowlogs 并按需安全退役 rowlogs.json（严格保留非空 skeleton/planned）。
 */
export async function executeEntityMigration(
    plugin: any,
    options: {
        resolutions?: Record<string, ConflictResolutionChoice>;
        retireRowLogs?: boolean;
        t?: (k: string) => string;
        now?: number;
    } = {},
): Promise<EntityMigrationJournal> {
    if (plugin?.runtime?.guestModeActive) {
        throw new Error("当前处于访客只读模式，已拦截迁移写操作");
    }

    // HM-A-05：execute/rollback 全程互斥，防止并发执行互相踩踏备份/行状态
    return withEntityMigrationLock(async () => {
    const t = options.t ?? ((k: string) => (typeof plugin?.i18nText === "function" ? plugin.i18nText(k) : k));
    const preview = await previewEntityMigrationDryRun(plugin, { t });
    const nowMs = options.now ?? Date.now();
    const createdAt = new Date(nowMs).toISOString();
    const expiresAt = new Date(nowMs + ENTITY_MIGRATION_RETENTION_DAYS * 86400 * 1000).toISOString();
    const migrationId = `mig-${nowMs.toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

    // 1. 强门禁：所有冲突项必须人工确认；加密边界冲突绝不允许强行写入
    for (const mod of preview.modules) {
        for (const item of mod.pendingItems) {
            if (!item.conflictType) continue;
            const choice = resolveChoice(options.resolutions, item);
            if (!choice) {
                throw new EntityMigrationConflictError(
                    `记录「${item.title}」(${mod.moduleLabel}) 存在未确认冲突：${item.conflictDetail || item.conflictType}`,
                );
            }
            if (item.conflictType === "encryption_boundary" && choice !== "skip") {
                throw new EntityMigrationConflictError(
                    `记录「${item.title}」处于跨加密边界状态，仅允许跳过处理：${item.conflictDetail}`,
                );
            }
            if (choice === "reuse" && !item.existingDocId) {
                throw new EntityMigrationConflictError(
                    `记录「${item.title}」缺少可复用的已有文档 ID`,
                );
            }
        }
    }

    const allLogs = typeof plugin?.loadData === "function"
        ? await loadRowLogs(plugin).catch(() => ({} as RowLogs))
        : ({} as RowLogs);

    const rowsToBackup: EntityMigrationBackupRowSnapshot[] = [];
    const itemsToMigrate: Array<{
        mod: ModuleDryRunSummary;
        item: MigrationPendingItem;
        choice?: ConflictResolutionChoice;
    }> = [];
    let skippedCount = 0;

    for (const mod of preview.modules) {
        const ref = plugin.settings?.dbRefs?.[mod.moduleId];
        const primaryKeyID = ref?.columns?.name ?? "";
        for (const item of mod.pendingItems) {
            const choice = item.conflictType ? resolveChoice(options.resolutions, item) : undefined;
            if (choice === "skip") {
                skippedCount++;
                continue;
            }
            itemsToMigrate.push({ mod, item, choice });
            rowsToBackup.push({
                moduleId: mod.moduleId,
                avId: mod.avId,
                primaryKeyID,
                itemID: item.itemID,
                title: item.title,
                row: JSON.parse(JSON.stringify(item.row)),
                hadRowLog: Boolean(allLogs[logKey(mod.avId, item.itemID)]),
            });
        }
    }

    // 2. 写前生成 30 天 SHA-256 备份快照并强制回读验真（失败即中止，绝不半途改库）
    if (typeof plugin?.saveData !== "function" || typeof plugin?.loadData !== "function") {
        throw new EntityMigrationBackupError("插件持久化通道不可用，无法创建 30 天可回滚备份");
    }
    // HM-A-05：检查是否存在未完成迁移检查点；续跑时合并保留原始完整备份（已迁移行原始数据与迁移前 rowlogs 不得被覆盖）
    const previousJournal = await loadEntityMigrationJournal(plugin);
    const resuming = previousJournal?.status === "IN_PROGRESS";
    let originalBackup: EntityMigrationBackupFile | undefined;
    if (resuming) {
        const { data: existingRaw, corrupted: existingCorrupted } = await loadDataSafe<EntityMigrationBackupFile>(plugin, ENTITY_MIGRATION_BACKUP_NAME);
        const existing = existingRaw && typeof existingRaw === "object" ? existingRaw : null;
        const existingPayloadSha = existing?.payload ? sha256Hex(JSON.stringify(existing.payload)) : "";
        if (existingCorrupted || !existing || !existing.payload || !existing.sha256 || existingPayloadSha !== existing.sha256) {
            throw new EntityMigrationBackupError("检测到未完成的迁移检查点，但原始备份缺失或 SHA-256 校验失败；为避免覆盖回滚数据已拒绝续跑");
        }
        if (existing.expiresAt && !Number.isNaN(Date.parse(existing.expiresAt)) && nowMs > Date.parse(existing.expiresAt)) {
            throw new EntityMigrationBackupError("原始迁移备份已超过 30 天保留期，已拒绝续跑覆盖备份");
        }
        originalBackup = existing;
    }
    const previewModules = preview.modules.map((m) => {
        const ref = plugin.settings?.dbRefs?.[m.moduleId];
        return {
            moduleId: m.moduleId,
            avId: m.avId,
            docId: ref?.docId,
            notebook: ref?.notebook,
            columns: ref?.columns ? { ...ref.columns } : undefined,
        };
    });
    const effectiveMigrationId = originalBackup?.migrationId || migrationId;
    const effectiveCreatedAt = originalBackup?.createdAt || createdAt;
    const effectiveExpiresAt = originalBackup?.expiresAt || expiresAt;
    let backupPayload: EntityMigrationBackupPayload;
    if (originalBackup) {
        const original = originalBackup.payload;
        // 保留原始备份全部行快照（已迁移行是迁移前原始数据，绝不以剩余行快照覆盖），仅追加原快照中没有的新待迁移行
        const mergedRows: EntityMigrationBackupRowSnapshot[] = (original.rows ?? []).map((r) => JSON.parse(JSON.stringify(r)));
        const seenRowKeys = new Set(mergedRows.map((r) => `${r.avId}:${r.itemID}`));
        for (const r of rowsToBackup) {
            const key = `${r.avId}:${r.itemID}`;
            if (!seenRowKeys.has(key)) {
                seenRowKeys.add(key);
                mergedRows.push(r);
            }
        }
        const mergedRowLogs: RowLogs = JSON.parse(JSON.stringify(original.rowlogsSnapshot ?? {}));
        for (const r of rowsToBackup) {
            const key = logKey(r.avId, r.itemID);
            if (!(key in mergedRowLogs) && allLogs[key]) {
                mergedRowLogs[key] = JSON.parse(JSON.stringify(allLogs[key]));
            }
        }
        const mergedModules = (original.modules ?? []).map((m) => JSON.parse(JSON.stringify(m)));
        const seenModules = new Set(mergedModules.map((m) => `${m.moduleId}:${m.avId}`));
        for (const m of previewModules) {
            const key = `${m.moduleId}:${m.avId}`;
            if (!seenModules.has(key)) {
                seenModules.add(key);
                mergedModules.push(m);
            }
        }
        backupPayload = {
            schemaVersion: 1,
            migrationId: effectiveMigrationId,
            createdAt: effectiveCreatedAt,
            modules: mergedModules,
            rows: mergedRows,
            rowlogsSnapshot: mergedRowLogs,
        };
    } else {
        backupPayload = {
            schemaVersion: 1,
            migrationId,
            createdAt,
            modules: previewModules,
            rows: rowsToBackup,
            rowlogsSnapshot: JSON.parse(JSON.stringify(allLogs)),
        };
    }
    const canonicalPayloadStr = JSON.stringify(backupPayload);
    const resumeBackupUnchanged = Boolean(originalBackup && JSON.stringify(originalBackup.payload) === canonicalPayloadStr);
    let backupSha256 = originalBackup?.sha256 ?? "";
    if (!resumeBackupUnchanged) {
        backupSha256 = sha256Hex(canonicalPayloadStr);
        const backupFile: EntityMigrationBackupFile = {
            schemaVersion: 1,
            migrationId: effectiveMigrationId,
            createdAt: effectiveCreatedAt,
            expiresAt: effectiveExpiresAt,
            retentionDays: ENTITY_MIGRATION_RETENTION_DAYS,
            sha256: backupSha256,
            payload: backupPayload,
        };

        await plugin.saveData(ENTITY_MIGRATION_BACKUP_NAME, backupFile);
        if (plugin?.data && typeof plugin.data === "object") {
            delete plugin.data[ENTITY_MIGRATION_BACKUP_NAME];
        }
        const readbackRaw = await plugin.loadData(ENTITY_MIGRATION_BACKUP_NAME);
        const readback = typeof readbackRaw === "string"
            ? (() => { try { return JSON.parse(readbackRaw); } catch { return null; } })()
            : readbackRaw;
        const readbackSha = readback?.payload ? sha256Hex(JSON.stringify(readback.payload)) : "";
        if (!readback || readback.sha256 !== backupSha256 || readbackSha !== backupSha256) {
            throw new EntityMigrationBackupError("30 天迁移备份写后 SHA-256 校验失败，已安全中止迁移");
        }
    }

    // 3. 逐项原子迁移（增量持久化 journal 检查点，任何中途中断重入或回滚均完整感知已建文档）
    const resumedDocs = resuming ? [...(previousJournal?.createdDocs ?? [])] : [];
    const createdDocs: MigratedDocRecord[] = [...resumedDocs];
    const failures: EntityMigrationJournal["failures"] = [];
    const migratedKeys = new Set<string>();
    const migratedModulesSet = new Set<string>();
    const migratedAvIdsSet = new Set<string>();
    let migratedCount = 0;
    let rowLogsMigratedCount = 0;
    let membersDirty = false;

    const buildJournalSnapshot = (status: EntityMigrationJournal["status"], rowLogsRetired = false): EntityMigrationJournal => ({
        schemaVersion: 1,
        migrationId: effectiveMigrationId,
        status,
        committedAt: effectiveCreatedAt,
        expiresAt: effectiveExpiresAt,
        backupFile: ENTITY_MIGRATION_BACKUP_NAME,
        backupSha256,
        beforeTotalRows: preview.totalRows,
        migratedCount,
        skippedCount,
        failedCount: failures.length,
        rowLogsMigratedCount,
        rowLogsRetired,
        createdDocs: [...createdDocs],
        failures: [...failures],
    });
    await plugin.saveData(ENTITY_MIGRATION_JOURNAL_NAME, buildJournalSnapshot("IN_PROGRESS", false));

    for (const { mod, item, choice } of itemsToMigrate) {
        const ref = plugin.settings?.dbRefs?.[mod.moduleId];
        if (!ref) continue;
        const rowLogKey = logKey(mod.avId, item.itemID);
        const rowLog: RowLog | undefined = allLogs[rowLogKey];
        const rowLogEntryCount = rowLog ? countTotalLogEntries({ single: rowLog }) : 0;

        try {
            const bindRes = await createAndBindEntityDocForRow({
                moduleId: mod.moduleId,
                dbRef: ref,
                itemID: item.itemID,
                title: item.title,
                row: item.row,
                rowLog,
                rootPath: plugin?.settings?.rootPath,
                moduleTitle: mod.moduleLabel,
                t,
                members: plugin?.settings?.members,
                existingDocIdToReuse: choice === "reuse" ? item.existingDocId : undefined,
                disambiguateOnConflict: choice === "create_new",
            });

            if (!createdDocs.some((d) => d.moduleId === mod.moduleId && d.itemID === item.itemID && d.docId === bindRes.docId)) {
                createdDocs.push({
                    moduleId: mod.moduleId,
                    avId: mod.avId,
                    itemID: item.itemID,
                    docId: bindRes.docId,
                    notebookId: bindRes.notebookId,
                    hpath: bindRes.hpath,
                    reused: bindRes.reused,
                    contentSha256: sha256Hex(stripIalTail(bindRes.initialMarkdown)),
                });
            }

            if (mod.moduleId === "members" && Array.isArray(plugin?.settings?.members)) {
                for (const m of plugin.settings.members) {
                    if (m.avItemId === item.itemID) {
                        m.entityDocId = bindRes.docId;
                        membersDirty = true;
                    }
                }
            }

            migratedCount++;
            rowLogsMigratedCount += rowLogEntryCount;
            if (rowLog) migratedKeys.add(rowLogKey);
            migratedModulesSet.add(mod.moduleId);
            migratedAvIdsSet.add(mod.avId);
            await plugin.saveData(ENTITY_MIGRATION_JOURNAL_NAME, buildJournalSnapshot("IN_PROGRESS", false));
        } catch (err) {
            failures.push({
                key: item.key,
                moduleId: mod.moduleId,
                itemID: item.itemID,
                title: item.title,
                reason: err instanceof Error ? err.message : String(err),
            });
            await plugin.saveData(ENTITY_MIGRATION_JOURNAL_NAME, buildJournalSnapshot("IN_PROGRESS", false));
        }
    }

    if (membersDirty) {
        await saveSettings(plugin, plugin.settings).catch(() => undefined);
    }

    // 4. 仅当 migratedKeys 非空且全部 ready 台账无失败/跳过时，安全退役 rowlogs.json 中对应已迁移键（严格保留非空 skeleton/planned）
    let rowLogsRetired = false;
    if (options.retireRowLogs !== false && failures.length === 0 && migratedAvIdsSet.size > 0 && migratedKeys.size > 0) {
        const retiredModules = preview.modules
            .filter((m) => !m.boundaryError && m.pendingItems.every((it) => {
                const c = resolveChoice(options.resolutions, it);
                return c !== "skip" && !failures.some((f) => f.key === it.key);
            }))
            .map((m) => m.moduleId);
        const retiredAvIds = retiredModules
            .map((id) => plugin.settings?.dbRefs?.[id]?.avId)
            .filter((id): id is string => Boolean(id));
        if (retiredModules.length > 0 && retiredAvIds.length > 0) {
            const meta = await retireLegacyRowLogs(plugin, {
                retiredModules,
                retiredAvIds,
                onlyKeys: migratedKeys,
                now: nowMs,
            }).catch(() => null);
            rowLogsRetired = Boolean(meta && !meta.skippedZeroKeys);
        }
    }

    const journal = buildJournalSnapshot("COMMITTED", rowLogsRetired);
    await plugin.saveData(ENTITY_MIGRATION_JOURNAL_NAME, journal);
    return journal;
    });
}

export async function loadEntityMigrationJournal(plugin: any): Promise<EntityMigrationJournal | null> {
    if (typeof plugin?.loadData !== "function") return null;
    try {
        const { data, corrupted } = await loadDataSafe(plugin, ENTITY_MIGRATION_JOURNAL_NAME);
        if (corrupted || !data || typeof data !== "object") return null;
        return data as EntityMigrationJournal;
    } catch {
        return null;
    }
}

/**
 * 第 3 步 · 30 天内一键回滚（Fail-Closed）：
 * - 严格校验 30 天有效期与备份 SHA-256（任何篡改或过期直接拒绝回滚）；
 * - 通过 batchReplaceAttributeViewBlocks(isDetached: true) 还原为游离行并恢复主列文本；
 * - 还原 rowlogs.json 快照；
 * - 仅删除本次新建且未被用户手写修改的空绑定文档，100% 保护用户已手写修改过的文档与复用文档！
 */
export async function rollbackEntityMigration(
    plugin: any,
    options?: { now?: number },
): Promise<EntityMigrationRollbackResult> {
    if (plugin?.runtime?.guestModeActive) {
        throw new EntityMigrationRollbackError("当前处于访客只读模式，已拦截回滚操作");
    }
    return withEntityMigrationLock(async () => {
    if (typeof plugin?.loadData !== "function" || typeof plugin?.saveData !== "function") {
        throw new EntityMigrationRollbackError("插件持久化通道不可用");
    }

    const { data: rawBackup, corrupted } = await loadDataSafe(plugin, ENTITY_MIGRATION_BACKUP_NAME);
    if (corrupted || !rawBackup || typeof rawBackup !== "object") {
        throw new EntityMigrationRollbackError("未找到有效的一物一档迁移备份快照");
    }
    const backup = rawBackup as EntityMigrationBackupFile;
    const nowMs = options?.now ?? Date.now();
    if (!backup.expiresAt || Number.isNaN(Date.parse(backup.expiresAt)) || nowMs > Date.parse(backup.expiresAt)) {
        throw new EntityMigrationRollbackError("备份已超过 30 天有效保留期，为保障数据安全已拒绝回滚");
    }
    if (!backup.payload || !backup.sha256) {
        throw new EntityMigrationRollbackError("备份文件缺少完整数据或 SHA-256 校验码");
    }
    const recomputedSha = sha256Hex(JSON.stringify(backup.payload));
    if (recomputedSha !== backup.sha256) {
        throw new EntityMigrationRollbackError(
            `备份 SHA-256 校验失败（期望 ${backup.sha256}，实际 ${recomputedSha}），怀疑已被篡改或损坏，已安全中止回滚`,
        );
    }

    const journal = await loadEntityMigrationJournal(plugin);
    if (journal && journal.migrationId === backup.migrationId && journal.backupSha256 !== backup.sha256) {
        throw new EntityMigrationRollbackError("迁移日志与备份 SHA-256 指纹不一致，已安全中止回滚");
    }

    // 0. 严格 Fail-Closed 读取当前最新全量流水（含迁移后在 .sy 文档与 rowlogs.json 中新产生的流水），读取失败直接中止回滚
    let latestLogsBeforeRollback: RowLogs;
    try {
        latestLogsBeforeRollback = await loadRowLogsStrict(plugin);
    } catch (err) {
        throw new EntityMigrationRollbackError(
            `读取当前最新操作流水失败，已 Fail-Closed 中止回滚以防覆盖新日志：${err instanceof Error ? err.message : String(err)}`,
        );
    }

    let restoredRowsCount = 0;
    const migratedItemIdsByAv = new Map<string, string[]>();
    for (const rowSnap of backup.payload.rows) {
        if (!migratedItemIdsByAv.has(rowSnap.avId)) {
            migratedItemIdsByAv.set(rowSnap.avId, []);
        }
        migratedItemIdsByAv.get(rowSnap.avId)!.push(rowSnap.itemID);
    }

    // 1. 仅对当前仍存在于 AV 中的已迁移行执行原子回退（若用户迁移后已主动删除某行则跳过，不阻断其余行回滚）
    // HM-A-05：读取异常/不完整时绝不假定全部 itemID 仍有效（旧实现 fail-open 回退为全集，会对不存在/已删行下发写请求）
    const liveIdsByAv = new Map<string, Set<string>>();
    const avIdsToValidate = new Set<string>([...migratedItemIdsByAv.keys()]);
    for (const m of backup.payload.modules ?? []) {
        if (m?.avId) avIdsToValidate.add(m.avId);
    }
    for (const avId of avIdsToValidate) {
        const modEntry = backup.payload.modules.find((m) => m.avId === avId);
        const avBlockId = modEntry ? plugin.settings?.dbRefs?.[modEntry.moduleId]?.avBlockId : undefined;
        let live: Awaited<ReturnType<typeof renderLedgerAll>>;
        try {
            live = await renderLedgerAll(avId, 200, { blockID: avBlockId });
        } catch (err) {
            throw new EntityMigrationRollbackError(
                `读取当前台账 ${avId} 失败，无法确认现存行；已 Fail-Closed 中止回滚：${err instanceof Error ? err.message : String(err)}`,
            );
        }
        if (!live.complete) {
            throw new EntityMigrationRollbackError(
                `当前台账 ${avId} 读取不完整（${live.rows.length}/${live.rowCount} 行）；已 Fail-Closed 中止回滚，避免漏读误删/误改`,
            );
        }
        liveIdsByAv.set(avId, new Set(live.rows.map((r) => r.itemID)));
    }

    for (const [avId, itemIDs] of migratedItemIdsByAv) {
        const liveSet = liveIdsByAv.get(avId) ?? new Set<string>();
        const activeIds = itemIDs.filter((id) => liveSet.has(id));
        if (activeIds.length === 0) continue;
        const oldNew = activeIds.map((id) => ({ [id]: id }));
        await batchReplaceAttributeViewBlocks(avId, oldNew, {
            isDetached: true,
            idempotencyKey: `entity-rollback:av:${backup.migrationId}:${avId}`,
        });
    }
    for (const rowSnap of backup.payload.rows) {
        const liveSet = liveIdsByAv.get(rowSnap.avId) ?? new Set<string>();
        if (!liveSet.has(rowSnap.itemID)) continue;
        if (rowSnap.primaryKeyID) {
            await setCellResilient({
                avID: rowSnap.avId,
                keyID: rowSnap.primaryKeyID,
                itemID: rowSnap.itemID,
                value: buildPrimaryBlockCell({
                    keyID: rowSnap.primaryKeyID,
                    itemID: rowSnap.itemID,
                    content: rowSnap.title,
                    isDetached: true,
                    includeRichNull: true,
                }),
                plugin,
                moduleId: rowSnap.moduleId,
                colKey: "name",
                ref: plugin.settings?.dbRefs?.[rowSnap.moduleId],
                requestOptions: { idempotencyKey: `entity-rollback:pk:${backup.migrationId}:${rowSnap.itemID}` },
            });
        }
        restoredRowsCount++;
    }

    // 3. 清理本次新建且未手写修改的空绑定文档，并解除保护文档与回滚行之间的实体绑定关系（必须在还原 rowlogs 前执行）
    const deletedUnmodifiedDocs: string[] = [];
    const protectedModifiedDocs: string[] = [];
    const docsToInspect = journal?.migrationId === backup.migrationId ? journal.createdDocs : [];

    for (const docRec of docsToInspect) {
        if (docRec.reused) {
            await setBlockAttrs(docRec.docId, { [ENTITY_DOC_ATTR_ENTITY_ID]: null, [ENTITY_DOC_ATTR_AV_ID]: null }, { retries: 0 }).catch(() => undefined);
            protectedModifiedDocs.push(docRec.docId);
            continue;
        }
        try {
            const kd = await getBlockKramdown(docRec.docId, { retries: 0 }).catch(() => null);
            if (!kd || typeof kd.kramdown !== "string") {
                await setBlockAttrs(docRec.docId, { [ENTITY_DOC_ATTR_ENTITY_ID]: null, [ENTITY_DOC_ATTR_AV_ID]: null }, { retries: 0 }).catch(() => undefined);
                protectedModifiedDocs.push(docRec.docId);
                continue;
            }
            const currentHash = sha256Hex(stripIalTail(kd.kramdown));
            if (currentHash !== docRec.contentSha256) {
                await setBlockAttrs(docRec.docId, { [ENTITY_DOC_ATTR_ENTITY_ID]: null, [ENTITY_DOC_ATTR_AV_ID]: null }, { retries: 0 }).catch(() => undefined);
                protectedModifiedDocs.push(docRec.docId);
                continue;
            }
            const pRows = await sql<{ path?: string; parent_id?: string }>(
                `SELECT path, parent_id FROM blocks WHERE id='${docRec.docId.replace(/'/g, "''")}' LIMIT 1`,
                { retries: 0 },
            ).catch(() => []);
            const docPath = pRows?.[0]?.path || `/${docRec.docId}.sy`;
            await removeDoc(docRec.notebookId, docPath, { retries: 0 });
            deletedUnmodifiedDocs.push(docRec.docId);
        } catch {
            protectedModifiedDocs.push(docRec.docId);
        }
    }

    // 3b. 先重置 rowlogs 退役状态，再按条目无损合并还原（保留迁移后其他行与同行新增的全部日志）
    await plugin.saveData(ROWLOGS_RETIREMENT_META_NAME, null).catch(() => undefined);
    const preSnapshotLogs = backup.payload.rowlogsSnapshot ?? {};
    const mergedLogs: RowLogs = JSON.parse(JSON.stringify(latestLogsBeforeRollback ?? {}));
    for (const [key, preLog] of Object.entries(preSnapshotLogs)) {
        const postLog = mergedLogs[key];
        const combined = mergeSingleRowLog(postLog, preLog);
        if (combined) {
            mergedLogs[key] = combined;
        }
    }
    await saveRowLogs(plugin, mergedLogs);
    const restoredRowLogsCount = countTotalLogEntries(mergedLogs);

    // 4. 清理 members[].entityDocId 引用
    if (Array.isArray(plugin?.settings?.members)) {
        const rolledBackSet = new Set(backup.payload.rows.filter((r) => r.moduleId === "members").map((r) => r.itemID));
        let changed = false;
        for (const m of plugin.settings.members) {
            if (m.avItemId && rolledBackSet.has(m.avItemId) && m.entityDocId) {
                m.entityDocId = undefined;
                changed = true;
            }
        }
        if (changed) {
            await saveSettings(plugin, plugin.settings).catch(() => undefined);
        }
    }

    if (journal && journal.migrationId === backup.migrationId) {
        journal.status = "ROLLED_BACK";
        journal.rolledBackAt = new Date(nowMs).toISOString();
        await plugin.saveData(ENTITY_MIGRATION_JOURNAL_NAME, journal);
    }

    return {
        migrationId: backup.migrationId,
        restoredRowsCount,
        restoredRowLogsCount,
        deletedUnmodifiedDocs,
        protectedModifiedDocs,
    };
    });
}
