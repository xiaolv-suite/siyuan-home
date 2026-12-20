/**
 * RowLogRepository（H1b）：14 种行级流水的统一读写/导出与三代兼容。
 *
 * 三代形态（doc#164 L4）：
 *   A = rowlogs.json
 *   B = 实体 .sy 文档 custom-lv-rowlogs 属性（+ 受控 Markdown 区）
 *   C = 混存（同一行两边都有）
 *
 * 铁律：
 * - 读取幂等双读合并（按除 at 外的内容指纹去重），任一侧都不丢；
 * - 迁移只做“补齐 .sy 属性”，不删除 rowlogs.json，迁移半截可续；
 * - 导出统一走合并后的全量快照，含 A/B/C 三代。
 */
import type { Plugin } from "siyuan";
import { loadDataSafe } from "./settings";
import {
    ROWLOGS_NAME,
    countTotalLogEntries,
    loadRowLogs,
    loadRowLogsStrict,
    logKey,
    mergeSingleRowLog,
    upgradeLegacyRowLogs,
    readRowLogFromEntityDoc,
    writeRowLogToEntityDoc,
    type RowLog,
    type RowLogs,
} from "./rowlog";
import { sqlAll } from "./siyuan";
import { sha256Hex } from "./diary-envelope";
import { beginPluginSelfWrite, endPluginSelfWrite } from "./self-write-guard";

export const ROWLOG_MIGRATION_JOURNAL_NAME = "rowlogs-migration-journal.json";

export type RowLogGeneration = "A" | "B" | "C";

export interface RowLogSourceScan {
    generation: RowLogGeneration;
    fileKeys: string[];
    entityKeys: string[];
    /** 同一 key 两边都有 */
    mixedKeys: string[];
    fileOnlyKeys: string[];
    entityOnlyKeys: string[];
    /** 带 custom-lv-rowlogs 属性的实体文档（B/C 代来源） */
    entityDocs: Array<{ key: string; avId: string; rowId: string; docId: string }>;
    /** 全部已绑定实体文档（含尚未写过 rowlogs 属性的纯 A 代） */
    boundDocs: Array<{ key: string; avId: string; rowId: string; docId: string }>;
    totalEntries: number;
    warnings: string[];
}

export function classifyRowLogGeneration(fileKeys: string[], entityKeys: string[]): RowLogGeneration {
    if (fileKeys.length > 0 && entityKeys.length > 0) return "C";
    if (entityKeys.length > 0) return "B";
    return "A";
}

function parseIalAttr(ial: string | undefined, name: string): string | undefined {
    if (!ial) return undefined;
    const m = ial.match(new RegExp(`${name}="([^"]*)"`));
    return m ? m[1] : undefined;
}

/** 只读盘点 A/B/C 三代来源（不写任何数据）。 */
export async function scanRowLogSources(plugin: Plugin): Promise<RowLogSourceScan> {
    const warnings: string[] = [];
    const { data, corrupted } = await loadDataSafe(plugin, ROWLOGS_NAME);
    if (corrupted) warnings.push("rowlogs.json 读取失败/损坏，只按实体文档侧读取");
    const fileKeys = data && typeof data === "object" && !Array.isArray(data)
        ? Object.keys(data as RowLogs).filter((key) => {
            const log = (data as RowLogs)[key];
            return log && typeof log === "object" && countEntries(log) > 0;
        })
        : [];
    const entityDocs: RowLogSourceScan["entityDocs"] = [];
    const boundById = new Map<string, { key: string; avId: string; rowId: string; docId: string }>();
    try {
        const rows = await sqlAll<{ id: string; ial?: string }>(
            `SELECT id, ial FROM blocks WHERE type='d' AND instr(ial, 'custom-lv-source="siyuan-home"') > 0 AND instr(ial, 'custom-lv-rowlogs=') > 0`,
            { retries: 0 },
        );
        for (const row of Array.isArray(rows) ? rows : []) {
            if (!row?.id) continue;
            const avId = parseIalAttr(row.ial, "custom-lv-av-id");
            const rowId = parseIalAttr(row.ial, "custom-lv-entity-id");
            if (!avId || !rowId) continue;
            entityDocs.push({ key: logKey(avId, rowId), avId, rowId, docId: row.id });
        }
    } catch (error) {
        warnings.push(`实体文档流水扫描失败：${error instanceof Error ? error.message : String(error)}`);
    }
    try {
        const rows = await sqlAll<{ id: string; ial?: string }>(
            `SELECT id, ial FROM blocks WHERE type='d' AND instr(ial, 'custom-lv-source="siyuan-home"') > 0 AND instr(ial, 'custom-lv-entity-id=') > 0`,
            { retries: 0 },
        );
        for (const row of Array.isArray(rows) ? rows : []) {
            if (!row?.id) continue;
            const avId = parseIalAttr(row.ial, "custom-lv-av-id");
            const rowId = parseIalAttr(row.ial, "custom-lv-entity-id");
            if (!avId || !rowId) continue;
            boundById.set(row.id, { key: logKey(avId, rowId), avId, rowId, docId: row.id });
        }
    } catch (error) {
        warnings.push(`实体文档绑定扫描失败：${error instanceof Error ? error.message : String(error)}`);
    }
    // settings.members[].entityDocId：即使 SQL 索引尚未回填，也要纳入可迁移候选
    const membersAvId = (plugin as any)?.settings?.dbRefs?.members?.avId;
    const members: any[] = Array.isArray((plugin as any)?.settings?.members) ? (plugin as any).settings.members : [];
    if (membersAvId) {
        for (const member of members) {
            if (!member?.entityDocId || !member?.avItemId) continue;
            boundById.set(member.entityDocId, {
                key: logKey(membersAvId, member.avItemId),
                avId: membersAvId,
                rowId: String(member.avItemId),
                docId: String(member.entityDocId),
            });
        }
    }
    const boundDocs = [...boundById.values()];
    const entityKeys = [...new Set(entityDocs.map((doc) => doc.key))];
    const mixedKeys = fileKeys.filter((key) => entityKeys.includes(key));
    const fileOnlyKeys = fileKeys.filter((key) => !entityKeys.includes(key));
    const entityOnlyKeys = entityKeys.filter((key) => !fileKeys.includes(key));

    const logs = await loadRowLogsStrict(plugin).catch(async () => {
        warnings.push("严格读取失败，已回退普通双读");
        return loadRowLogs(plugin);
    });
    return {
        generation: classifyRowLogGeneration(fileKeys, entityKeys),
        fileKeys,
        entityKeys,
        mixedKeys,
        fileOnlyKeys,
        entityOnlyKeys,
        entityDocs,
        boundDocs,
        totalEntries: countTotalLogEntries(logs),
        warnings,
    };
}

/** 统一读取入口：默认宽松双读；关键事务传 strict=true（损坏直接抛错）。 */
export async function readRowLogRepository(
    plugin: Plugin,
    options: { strict?: boolean } = {},
): Promise<{ logs: RowLogs; generation: RowLogGeneration; scan: RowLogSourceScan }> {
    const scan = await scanRowLogSources(plugin);
    const logs = options.strict ? await loadRowLogsStrict(plugin) : await loadRowLogs(plugin);
    return { logs, generation: scan.generation, scan };
}

/** 统一写入口（保持既有串行写链与实体文档同步语义）。 */
export async function writeRowLogRepository(plugin: Plugin, logs: RowLogs): Promise<void> {
    const { saveRowLogs } = await import("./rowlog");
    await saveRowLogs(plugin, logs);
}

export interface FlatRowLogEntry {
    avId: string;
    rowId: string;
    kind: string;
    date: string;
    index: number;
    entry: Record<string, unknown>;
}

/** 全量导出为扁平条目（CSV/备份/审计统一入口）：覆盖 A/B/C 三代。 */
export function exportRowLogEntries(logs: RowLogs): FlatRowLogEntry[] {
    const out: FlatRowLogEntry[] = [];
    for (const [key, log] of Object.entries(logs ?? {})) {
        if (!log || typeof log !== "object") continue;
        const [avId, rowId] = key.split("|");
        if (!avId || !rowId) continue;
        for (const [kind, value] of Object.entries(log)) {
            if (!Array.isArray(value)) continue;
            value.forEach((entry, index) => {
                if (!entry || typeof entry !== "object") return;
                out.push({
                    avId,
                    rowId,
                    kind,
                    date: String((entry as { date?: unknown }).date ?? ""),
                    index,
                    entry: entry as Record<string, unknown>,
                });
            });
        }
    }
    out.sort((a, b) => `${a.avId}|${a.rowId}|${a.kind}|${a.date}|${a.index}`.localeCompare(`${b.avId}|${b.rowId}|${b.kind}|${b.date}|${b.index}`));
    return out;
}

export interface RowLogMigrationJournal {
    schemaVersion: 1;
    migrationId: string;
    startedAt: string;
    updatedAt: string;
    phase: "running" | "completed" | "failed";
    /** key → 写入 .sy 属性后的内容指纹 */
    processed: Record<string, { docId: string; sha256: string; at: string }>;
    failed: Record<string, string>;
}

export interface RowLogMigrationResult {
    migrationId: string;
    phase: RowLogMigrationJournal["phase"];
    processed: number;
    skipped: number;
    failed: number;
    pending: number;
    journal: RowLogMigrationJournal;
    dryRun: boolean;
}

function countEntries(log?: RowLog): number {
    if (!log) return 0;
    let sum = 0;
    for (const value of Object.values(log)) if (Array.isArray(value)) sum += value.length;
    return sum;
}

export async function loadRowLogMigrationJournal(plugin: Plugin): Promise<RowLogMigrationJournal | null> {
    try {
        const { data, corrupted } = await loadDataSafe(plugin, ROWLOG_MIGRATION_JOURNAL_NAME);
        if (corrupted || !data || typeof data !== "object" || Array.isArray(data)) return null;
        const journal = data as RowLogMigrationJournal;
        if (journal.schemaVersion !== 1 || !journal.processed) return null;
        return journal;
    } catch {
        return null;
    }
}

async function saveRowLogMigrationJournal(plugin: Plugin, journal: RowLogMigrationJournal): Promise<void> {
    beginPluginSelfWrite(plugin);
    try {
        await plugin.saveData(ROWLOG_MIGRATION_JOURNAL_NAME, journal);
    } finally {
        endPluginSelfWrite(plugin);
    }
}

export interface MigrateRowLogsOptions {
    dryRun?: boolean;
    /** 每批处理多少行后落 journal（默认 20） */
    batchSize?: number;
    /** U4：处理到第 N 个候选后模拟强杀（仅测试用） */
    abortAfterProcessed?: number;
    now?: () => number;
}

/**
 * 把 A/C 代的 rowlogs 幂等补写进已绑定实体 .sy 文档（保留 rowlogs.json 作安全副本）。
 * - 每行写前合并两侧内容、写后回读指纹验真；
 * - 每 batchSize 行落一次 journal，强杀后重跑跳过 processed，绝不重复追加；
 * - dryRun 只统计不写。
 */
export async function migrateRowLogsToEntityDocs(
    plugin: Plugin,
    options: MigrateRowLogsOptions = {},
): Promise<RowLogMigrationResult> {
    const now = options.now ?? (() => Date.now());
    const dryRun = options.dryRun === true;
    const batchSize = Math.max(1, options.batchSize ?? 20);
    const scan = await scanRowLogSources(plugin);
    const fileLogs = await (async () => {
        const { data } = await loadDataSafe(plugin, ROWLOGS_NAME);
        return data && typeof data === "object" && !Array.isArray(data) ? (data as RowLogs) : {};
    })();

    let journal = await loadRowLogMigrationJournal(plugin);
    if (!journal) {
        journal = {
            schemaVersion: 1,
            migrationId: `rl-${now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
            startedAt: new Date(now()).toISOString(),
            updatedAt: new Date(now()).toISOString(),
            phase: "running",
            processed: {},
            failed: {},
        };
    }
    let processed = 0;
    let skipped = 0;
    let failed = 0;
    let sinceSave = 0;
    // 纯 A 代（只有 rowlogs.json、.sy 尚无 custom-lv-rowlogs）也必须进入候选：
    // 候选来自全部已绑定实体文档，而不是只来自已写过 rowlogs 属性的文档。
    const candidates = scan.boundDocs.filter((doc) => {
        return Boolean(fileLogs[doc.key]) || scan.entityKeys.includes(doc.key);
    });
    const seen = new Set<string>();
    for (const doc of candidates) {
        if (seen.has(doc.key)) continue;
        seen.add(doc.key);
        if (journal.processed[doc.key]) {
            skipped += 1;
            continue;
        }
        try {
            const fileLog = fileLogs[doc.key];
            const docLog = await readRowLogFromEntityDoc(doc.docId);
            const merged = mergeSingleRowLog(docLog, fileLog);
            if (!merged) {
                skipped += 1;
                continue;
            }
            const fingerprint = sha256Hex(JSON.stringify(merged));
            if (!dryRun) {
                await writeRowLogToEntityDoc(doc.docId, merged);
                const readback = await readRowLogFromEntityDoc(doc.docId);
                const readbackSha = readback ? sha256Hex(JSON.stringify(readback)) : "";
                if (readbackSha !== fingerprint) {
                    throw new Error(`回读指纹不一致（${readbackSha || "空"} ≠ ${fingerprint}）`);
                }
                journal.processed[doc.key] = { docId: doc.docId, sha256: fingerprint, at: new Date(now()).toISOString() };
            }
            processed += 1;
            if (!dryRun && ++sinceSave >= batchSize) {
                journal.updatedAt = new Date(now()).toISOString();
                await saveRowLogMigrationJournal(plugin, journal);
                sinceSave = 0;
            }
            if (options.abortAfterProcessed && processed >= options.abortAfterProcessed) {
                throw new Error("[SIMULATED-ABORT] rowlogs migration");
            }
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            if (message.includes("[SIMULATED-ABORT]")) {
                journal.updatedAt = new Date(now()).toISOString();
                await saveRowLogMigrationJournal(plugin, journal);
                throw error;
            }
            failed += 1;
            journal.failed[doc.key] = message;
        }
    }
    journal.phase = failed > 0 ? "failed" : "completed";
    journal.updatedAt = new Date(now()).toISOString();
    if (!dryRun) await saveRowLogMigrationJournal(plugin, journal);
    return {
        migrationId: journal.migrationId,
        phase: journal.phase,
        processed,
        skipped,
        failed,
        pending: candidates.length - processed - skipped - failed,
        journal,
        dryRun,
    };
}

/** 校验已迁移行的 .sy 属性仍与 journal 指纹一致（U4 回读门禁用）。 */
export async function verifyRowLogsMigration(plugin: Plugin): Promise<{ ok: boolean; checked: number; mismatched: string[] }> {
    const journal = await loadRowLogMigrationJournal(plugin);
    if (!journal) return { ok: true, checked: 0, mismatched: [] };
    const mismatched: string[] = [];
    let checked = 0;
    for (const [key, record] of Object.entries(journal.processed)) {
        checked += 1;
        const log = await readRowLogFromEntityDoc(record.docId);
        const sha = log ? sha256Hex(JSON.stringify(log)) : "";
        if (sha !== record.sha256) mismatched.push(key);
    }
    return { ok: mismatched.length === 0, checked, mismatched };
}

/** 兼容旧调用：版本升级只增字段，幂等。 */
export function normalizeRepositoryLogs(logs: RowLogs): RowLogs {
    return upgradeLegacyRowLogs(logs);
}
