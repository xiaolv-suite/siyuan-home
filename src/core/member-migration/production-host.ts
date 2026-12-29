/**
 * 成员 AV 无损迁移 · 生产宿主（H1b）。
 *
 * 所有读写都走现有 siyuan 内核封装；本文件不含业务判断，只做数据搬运。
 */
import type { Plugin } from "siyuan";
import { localDateKey } from "../hub/rule";
import type { HomeSettings } from "@/types";
import type { HubRuntime } from "@/core/hub/runtime-types";
import { renderLedgerAll, setCellResilient, idempotentAppendDetachedRows, buildPrimaryBlockCell, getAttributeViewKeysByAvID, getFileText, putFileText } from "../siyuan";
import { post } from "../siyuan-transport";
import { HOME_STORAGE_PREFIX, getOrCreateDeviceId, sha256Hex } from "../diary-envelope";
import { loadRuntime, saveRuntime } from "../hub/runtime-store";
import { loadRowLogsStrict, saveRowLogs, type RowLogs } from "../rowlog";
import { saveSettings, loadDataSafe } from "../settings";
import { beginPluginSelfWrite, endPluginSelfWrite } from "../self-write-guard";
import { scanRowLogSources } from "../rowlog-repository";
import {
    MEMBER_MIGRATION_JOURNAL_NAME,
    MemberMigrationJournalCorruptedError,
    pruneArchiveEntries,
    type MemberMigrationJournal,
    type MigrationJournalStore,
} from "./journal";
import type { MemberAvRef, MemberRowRef, DuplicateMemberColumnRef, MemberRelationSite } from "./plan";
import type { AvColumnInfo, AvLedgerRaw, MemberMigrationHost } from "./host";
import type { SnapshotIo } from "./snapshot";

const AV_DIR = "/data/storage/av";
const MEMBER_NAME_RX = /^(姓名|成员|成员姓名|主键|name)$/i;
const MEMBER_ROLE_RX = /^(角色|身份|关系|家庭角色|role)$/i;
const MEMBER_COLUMN_RX = /^(成员|成员姓名|所属成员|member|members?)$/i;

function cellText(cell: any): string {
    return String(cell?.block?.content ?? cell?.text?.content ?? "").trim();
}

function primaryColumn(columns: AvColumnInfo[]): AvColumnInfo | undefined {
    return columns.find((column) => column.type === "block") ?? columns[0];
}

function rowName(row: { cells: Record<string, any> }, columns: AvColumnInfo[]): string {
    const column = primaryColumn(columns);
    return column ? cellText(row.cells?.[column.id]) : "";
}

function rowSummary(row: { cells: Record<string, any> }, columns: AvColumnInfo[]): string {
    const parts: string[] = [];
    for (const column of columns) {
        if (column.type !== "select" && column.type !== "mSelect" && column.type !== "date") continue;
        const cell = row.cells?.[column.id];
        if (column.type === "date") {
            const ms = cell?.date?.isNotEmpty ? Number(cell.date.content) : undefined;
            // 成员生日按本地零点写入，读取统一用本地日期（禁止 toISOString 导致 UTC+8 提前一天）
            if (Number.isFinite(ms)) parts.push(localDateKey(new Date(ms as number)));
            continue;
        }
        const value = cell?.mSelect?.[0]?.content ?? cell?.select?.content;
        if (value) parts.push(String(value));
        if (parts.length >= 2) break;
    }
    return parts.join(" · ");
}

/**
 * 迁移写盘幂等键：纳入方向 + 规范化 blockIDs 摘要。
 * 正向/回滚/重复列合并即使在同一 60s 窗口内，key 也不会因载荷不同触发 -409。
 */
export function buildMemberMigrationWriteKey(input: {
    kind: "relation" | "duplicate";
    direction: "apply" | "rollback";
    avId: string;
    rowItemID: string;
    keyID: string;
    blockIDs: string[];
}): string {
    const ids = [...new Set((input.blockIDs ?? []).map(String).filter(Boolean))].sort();
    const digest = sha256Hex(JSON.stringify(ids)).slice(0, 16);
    return `member-migration:${input.kind}:${input.direction}:${input.avId}:${input.rowItemID}:${input.keyID}:${digest}`;
}

function relationCell(value: string[], memberAvId?: string): Record<string, unknown> {
    return {
        type: "relation",
        relation: {
            blockIDs: value,
            contents: null,
            ...(memberAvId ? { avID: memberAvId } : {}),
        },
    };
}

async function listAvIds(): Promise<string[]> {
    const entries = await post<any>("/api/file/readDir", { path: AV_DIR }, { retries: 0 });
    if (!Array.isArray(entries)) return [];
    return entries
        .filter((entry: any) => entry && !entry.isDir && typeof entry.name === "string" && entry.name.endsWith(".json"))
        .map((entry: any) => entry.name.replace(/\.json$/, ""))
        .filter(Boolean);
}

/**
 * 成员 AV 识别（防误伤其它「主键+角色」台账）：
 * 1) 必须有姓名主键 + 角色列；
 * 2) 且具备成员专有列（生日/农历/头像/关系说明/尺码），或行姓名能命中 settings.members。
 * 6806 实测：联系人/机构台账也有「主键+关系」，但缺少生日/农历，绝不能当成员 AV 迁移。
 */
function looksLikeMemberAv(raw: any, memberNames: Set<string>): boolean {
    const keys: any[] = Array.isArray(raw?.keyValues) ? raw.keyValues.map((item: any) => item?.key).filter(Boolean) : [];
    const hasName = keys.some((key) => key.type === "block" && MEMBER_NAME_RX.test(String(key.name ?? "").trim()));
    const hasRole = keys.some((key) => (key.type === "select" || key.type === "mSelect") && MEMBER_ROLE_RX.test(String(key.name ?? "").trim()));
    if (!hasName || !hasRole) return false;
    const hasMemberSchema = keys.some((key) =>
        (key.type === "date" && /生日|出生/.test(String(key.name ?? "")))
        || (key.type === "checkbox" && /农历/.test(String(key.name ?? "")))
        || (key.type === "mAsset" && /头像/.test(String(key.name ?? "")))
        || /关系说明|上装尺码|下装尺码|鞋码|忌口/.test(String(key.name ?? "")),
    );
    if (hasMemberSchema) return true;
    if (memberNames.size === 0) return false;
    for (const item of raw?.keyValues ?? []) {
        if (item?.key?.type !== "block") continue;
        for (const value of item.values ?? []) {
            const name = String(value?.block?.content ?? "").trim().replace(/\s+/g, " ");
            if (name && memberNames.has(name)) return true;
        }
    }
    return false;
}

export function createMemberMigrationHost(plugin: Plugin): MemberMigrationHost {
    const settings = () => (plugin as any).settings as HomeSettings;
    const memberAvId = () => settings()?.dbRefs?.members?.avId;

    const snapshotIo: SnapshotIo = {
        listDir: (path) => post<any>("/api/file/readDir", { path }, { retries: 0 }).then((data) => (Array.isArray(data) ? data : [])),
        readFile: (path) => getFileText(path),
        writeFile: (path, content) => putFileText(path, content).then(() => undefined),
    };

    const journalStore: MigrationJournalStore = {
        load: async () => {
            const { data, corrupted, reason, invalidShape } = await loadDataSafe(plugin, MEMBER_MIGRATION_JOURNAL_NAME, { strictShapes: true });
            if (invalidShape) {
                // 合法 JSON 但非 plain object（[]/标量/非 404 内核错误信封）：不是“无日志”，必须 fail-closed 保留原证据
                throw new MemberMigrationJournalCorruptedError(reason || invalidShape);
            }
            if (corrupted) {
                // 损坏日志 fail-closed：保留原 journal 证据（loadDataSafe 另写 .corrupted.json 标记），绝不返回 null 让引擎重建覆盖
                throw new MemberMigrationJournalCorruptedError(reason || "corrupted root data");
            }
            if (data === null || data === undefined) return null;
            const journal = data as MemberMigrationJournal;
            if (journal.schemaVersion !== 1 || !journal.migrationId) {
                throw new MemberMigrationJournalCorruptedError("invalid schemaVersion or migrationId");
            }
            return journal;
        },
        save: async (journal) => {
            beginPluginSelfWrite(plugin);
            try {
                await plugin.saveData(MEMBER_MIGRATION_JOURNAL_NAME, journal);
            } finally {
                endPluginSelfWrite(plugin);
            }
        },
    };

    const readAv = async (avId: string, avBlockId?: string): Promise<AvLedgerRaw> => {
        const read = await renderLedgerAll(avId, 200, avBlockId ? { blockID: avBlockId } : undefined);
        return {
            avId,
            avBlockId,
            docId: settings()?.dbRefs?.members?.avId === avId ? settings()?.dbRefs?.members?.docId : undefined,
            columns: (read.columns ?? []).map((column: any) => ({ id: String(column.id ?? ""), name: column.name, type: column.type })),
            rows: read.rows.map((row) => ({ itemID: row.itemID, cells: row.cells ?? {} })),
            complete: read.complete,
        };
    };

    const readMemberRows = async (avId: string, avBlockId?: string): Promise<{ av: MemberAvRef; raw: AvLedgerRaw }> => {
        const raw = await readAv(avId, avBlockId);
        const rows: MemberRowRef[] = raw.rows
            .filter((row) => rowName(row, raw.columns) || row.itemID)
            .map((row) => ({
                itemID: row.itemID,
                name: rowName(row, raw.columns),
                summary: rowSummary(row, raw.columns),
            }));
        return {
            av: { avId, avBlockId, rows },
            raw,
        };
    };

    const scanDuplicateMemberColumns = async (): Promise<DuplicateMemberColumnRef[]> => {
        const out: DuplicateMemberColumnRef[] = [];
        const archived = new Set(
            pruneArchiveEntries(settings()?.memberAvArchive, Date.now())
                .filter((entry) => entry.kind === "relation_column")
                .map((entry) => `${entry.moduleId}:${entry.columnId}`),
        );
        for (const [moduleId, ref] of Object.entries(settings()?.dbRefs ?? {})) {
            if (!ref?.avId || ref.provisional) continue;
            const primary = ref.columns?.member;
            if (!primary) continue;
            let keys: Array<{ id: string; name: string; type: string }>;
            try {
                keys = await getAttributeViewKeysByAvID(ref.avId);
            } catch {
                continue;
            }
            const used = new Set(Object.values(ref.columns ?? {}).map(String));
            for (const key of Array.isArray(keys) ? keys : []) {
                if (key.type !== "relation" || !key.id || key.id === primary) continue;
                if (used.has(String(key.id))) continue;
                if (!MEMBER_COLUMN_RX.test(String(key.name ?? "").trim())) continue;
                if (archived.has(`${moduleId}:${key.id}`)) continue;
                let rowsWithData = 0;
                try {
                    const read = await renderLedgerAll(ref.avId, 200, ref.avBlockId ? { blockID: ref.avBlockId } : undefined);
                    rowsWithData = read.rows.filter((row) => {
                        const ids = (row.cells?.[key.id] as any)?.relation?.blockIDs;
                        return Array.isArray(ids) && ids.length > 0;
                    }).length;
                } catch {
                    rowsWithData = 0;
                }
                out.push({
                    moduleId,
                    avId: ref.avId,
                    avBlockId: ref.avBlockId,
                    primaryKeyId: primary,
                    duplicateKeyId: key.id,
                    duplicateName: key.name,
                    rowsWithData,
                });
            }
        }
        return out;
    };

    /** GJ2：只读扫描全部非空 relation 单元格（含换证链等非成员关联）。 */
    const scanAllRelationCells = async (): Promise<{ sites: MemberRelationSite[]; readErrors: string[] }> => {
        const sites: MemberRelationSite[] = [];
        const readErrors: string[] = [];
        const refs = Object.entries(settings()?.dbRefs ?? {}).filter(([, ref]) => Boolean(ref?.avId) && !ref?.provisional);
        let cursor = 0;
        const worker = async () => {
            while (true) {
                const index = cursor++;
                if (index >= refs.length) return;
                const [moduleId, ref] = refs[index];
                let read: Awaited<ReturnType<typeof renderLedgerAll>>;
                try {
                    read = await renderLedgerAll(ref.avId!, 200, ref.avBlockId ? { blockID: ref.avBlockId } : undefined);
                } catch (error) {
                    readErrors.push(`${moduleId}（${error instanceof Error ? error.message : String(error)}）`);
                    continue;
                }
                if (!read.complete) {
                    readErrors.push(`${moduleId}（读取不完整）`);
                    continue;
                }
                for (const row of read.rows) {
                    for (const [keyID, cell] of Object.entries(row.cells ?? {})) {
                        const blockIDs = (cell as any)?.relation?.blockIDs;
                        if (!Array.isArray(blockIDs) || blockIDs.length === 0) continue;
                        sites.push({
                            moduleId,
                            avId: ref.avId!,
                            avBlockId: ref.avBlockId,
                            rowItemID: row.itemID,
                            keyID,
                            blockIDs: blockIDs.map(String),
                        });
                    }
                }
            }
        };
        await Promise.all(Array.from({ length: Math.min(4, refs.length) }, () => worker()));
        return { sites, readErrors };
    };

    return {
        now: () => Date.now(),
        deviceId: () => {
            try { return getOrCreateDeviceId(); } catch { return "local"; }
        },
        storageRoot: HOME_STORAGE_PREFIX,
        snapshotIo,
        journalStore,

        loadSettings: () => settings(),
        saveSettings: async (next) => {
            await saveSettings(plugin, next);
            (plugin as any).settings = next;
        },
        loadRuntime: () => loadRuntime(plugin),
        saveRuntime: (runtime: HubRuntime) => saveRuntime(plugin, runtime),
        loadRowLogs: () => loadRowLogsStrict(plugin),
        saveRowLogs: (logs: RowLogs) => saveRowLogs(plugin, logs),

        readAv,
        readMemberAvs: async () => {
            const warnings: string[] = [];
            const ref = settings()?.dbRefs?.members;
            let target: MemberAvRef = { avId: ref?.avId ?? "", avBlockId: ref?.avBlockId, docId: ref?.docId, rows: [] };
            if (ref?.avId) {
                try {
                    const read = await readMemberRows(ref.avId, ref.avBlockId);
                    if (!read.raw.complete) {
                        throw new Error(`目标成员表未完整读取（${read.raw.rows.length} 行），为避免漏行已中止盘点`);
                    }
                    target = read.av;
                } catch (error) {
                    // 目标表都读不全时不能给出“可执行”的 Dry-Run
                    throw new Error(`目标成员表读取失败：${error instanceof Error ? error.message : String(error)}`);
                }
            }
            const archived = new Set(pruneArchiveEntries(settings()?.memberAvArchive, Date.now()).filter((entry) => entry.kind === "member_av").map((entry) => entry.avId));
            const memberNames = new Set((settings()?.members ?? []).map((member) => String(member.name ?? "").trim().replace(/\s+/g, " ")).filter(Boolean));
            const orphans: MemberAvRef[] = [];
            let ids: string[] = [];
            try {
                ids = await listAvIds();
            } catch (error) {
                warnings.push(`无法扫描历史成员 AV：${error instanceof Error ? error.message : String(error)}`);
            }
            for (const avId of ids) {
                if (!avId || avId === target.avId || archived.has(avId)) continue;
                let raw: any;
                try {
                    const text = await getFileText(`${AV_DIR}/${avId}.json`);
                    raw = JSON.parse(text);
                } catch {
                    continue;
                }
                if (!looksLikeMemberAv(raw, memberNames)) continue;
                try {
                    const read = await readMemberRows(avId);
                    if (!read.raw.complete) {
                        warnings.push(`历史成员 AV ${avId} 未完整读取，已跳过以避免丢行`);
                        continue;
                    }
                    if (read.av.rows.length > 0) orphans.push(read.av);
                } catch (error) {
                    warnings.push(`历史成员 AV ${avId} 读取失败：${error instanceof Error ? error.message : String(error)}`);
                }
            }
            return { target, orphans, warnings };
        },
        scanRelationSites: async (ids) => {
            const wanted = new Set((ids ?? []).map(String).filter(Boolean));
            if (wanted.size === 0) return { sites: [], readErrors: [] };
            const all = await scanAllRelationCells();
            return {
                sites: all.sites.filter((site) => site.blockIDs.some((id) => wanted.has(id))),
                readErrors: all.readErrors,
            };
        },
        scanRelationCells: scanAllRelationCells,
        scanDuplicateMemberColumns,
        copyMemberRows: async ({ target, source, rowItemIDs }) => {
            const sourceRead = await readAv(source.avId, source.avBlockId);
            if (!sourceRead.complete) throw new Error(`历史成员 AV ${source.avId} 未完整读取`);
            const targetPrimary = primaryColumn(target.columns);
            if (!targetPrimary?.id) throw new Error("目标成员表缺少主键列，无法复制历史成员行");
            const sourcePrimary = primaryColumn(sourceRead.columns);
            if (!sourcePrimary?.id) throw new Error(`历史成员 AV ${source.avId} 缺少主键列`);
            const sourceColById = new Map(sourceRead.columns.map((column) => [column.id, column]));
            const sourceColByName = new Map(sourceRead.columns.map((column) => [String(column.name ?? ""), column]));
            const targetBySourceId = new Map<string, AvColumnInfo>();
            for (const column of target.columns) {
                const sourceColumn = sourceColById.get(column.id) ?? sourceColByName.get(String(column.name ?? ""));
                if (sourceColumn) targetBySourceId.set(sourceColumn.id, column);
            }
            const wanted = new Set(rowItemIDs);
            const rows: Array<{ extKey: string; name: string; cells: Array<Record<string, unknown>> }> = [];
            for (const row of sourceRead.rows) {
                if (!wanted.has(row.itemID)) continue;
                const name = rowName(row, sourceRead.columns) || "未命名成员";
                const cells: Array<Record<string, unknown>> = [];
                for (const [sourceKeyID, cell] of Object.entries(row.cells ?? {})) {
                    const targetColumn = targetBySourceId.get(sourceKeyID);
                    if (!targetColumn?.id) continue;
                    if (sourceKeyID === sourcePrimary.id) {
                        cells.push(buildPrimaryBlockCell({
                            keyID: targetColumn.id,
                            itemID: row.itemID,
                            content: name,
                            includeRichNull: true,
                        }) as Record<string, unknown>);
                    } else {
                        cells.push({ ...(cell as Record<string, unknown>), keyID: targetColumn.id, itemID: row.itemID });
                    }
                }
                if (!cells.some((cell) => cell.keyID === targetPrimary.id)) {
                    cells.unshift(buildPrimaryBlockCell({
                        keyID: targetPrimary.id,
                        itemID: row.itemID,
                        content: name,
                        includeRichNull: true,
                    }) as Record<string, unknown>);
                }
                rows.push({ extKey: name, name, cells });
            }
            if (rows.length === 0) return { requested: rowItemIDs.length, inserted: 0 };
            const res = await idempotentAppendDetachedRows({
                dbRef: { avId: target.avId, avBlockId: target.avBlockId, docId: target.docId },
                extKeyID: targetPrimary.id,
                primaryKeyID: targetPrimary.id,
                rows,
                getExternalKey: (row) => row.extKey,
                toCells: (row) => row.cells,
            });
            return { requested: rowItemIDs.length, inserted: res.inserted };
        },
        writeRelation: async ({ avId, rowItemID, keyID, blockIDs, direction = "apply" }) => {
            const refEntry = Object.entries(settings()?.dbRefs ?? {}).find(([, ref]) => ref?.avId === avId);
            const colKey = refEntry ? Object.entries(refEntry[1].columns ?? {}).find(([, id]) => id === keyID)?.[0] : undefined;
            await setCellResilient({
                avID: avId,
                keyID,
                itemID: rowItemID,
                value: relationCell(blockIDs, memberAvId()),
                plugin,
                moduleId: refEntry?.[0] ?? "members",
                colKey: colKey ?? "member",
                ref: refEntry?.[1],
                schemaCol: colKey ? { key: colKey, type: "relation" } : undefined,
                requestOptions: {
                    idempotencyKey: buildMemberMigrationWriteKey({ kind: "relation", direction, avId, rowItemID, keyID, blockIDs }),
                    retries: 0,
                },
            });
        },
        writeCellRelation: async ({ avId, rowItemID, keyID, blockIDs, direction = "duplicate-apply" }) => {
            const refEntry = Object.entries(settings()?.dbRefs ?? {}).find(([, ref]) => ref?.avId === avId);
            await setCellResilient({
                avID: avId,
                keyID,
                itemID: rowItemID,
                value: relationCell(blockIDs, memberAvId()),
                plugin,
                moduleId: refEntry?.[0] ?? "members",
                colKey: "member",
                ref: refEntry?.[1],
                schemaCol: { key: "member", type: "relation" },
                requestOptions: {
                    idempotencyKey: buildMemberMigrationWriteKey({
                        kind: "duplicate",
                        direction: direction === "duplicate-rollback" ? "rollback" : "apply",
                        avId,
                        rowItemID,
                        keyID,
                        blockIDs,
                    }),
                    retries: 0,
                },
            });
        },
        rowLogSummary: async () => {
            const scan = await scanRowLogSources(plugin);
            return {
                generation: scan.generation,
                fileKeys: scan.fileKeys.length,
                entityKeys: scan.entityKeys.length,
                mixedKeys: scan.mixedKeys.length,
                totalEntries: scan.totalEntries,
            };
        },
        countRuntimeReminderKeys: (runtime) => {
            const maps = [
                runtime.snoozed, runtime.snoozeCounts, runtime.decomposedReminders, runtime.planDates,
                runtime.muted, runtime.handledYear, runtime.handledUntil, runtime.handled,
                runtime.notifiedStages, runtime.notifiedPriorityKeys,
                runtime.expiringAlertDates, runtime.renewHistory, runtime.favorSyncs,
            ];
            return maps.reduce((sum, map) => sum + Object.keys(map ?? {}).length, 0);
        },
    };
}
