/**
 * 台账安全回收站管理与一键双栈恢复引擎（支持游离行 + 一物一档 .sy + rowlogs 完整打包与还原）
 */
import {
    addDetachedRow,
    batchReplaceAttributeViewBlocks,
    buildPrimaryBlockCell,
    createDocWithMd,
    getAttributeViewItemIDsByBoundIDs,
    getHPathByID,
    newSiYuanId,
    removeDoc,
    removeLedgerRows,
    renderLedgerAll,
    RowIdentityPendingError,
    setBlockAttrs,
    setCellResilient,
    sql,
} from "./siyuan";
import { cleanupRowRuntimeData } from "./hub/runtime";
import { saveRuntime, type HubRuntime } from "./hub/runtime";
import { withRuntime } from "./hub/actions";
import { saveSettings } from "./settings";
import { loadRowLogsStrict, logKey, removeRowLog, updateRowLogs, writeRowLogToEntityDoc, type RowLog } from "./rowlog";
import {
    assertSameEncryptionBoundary,
    buildUniqueEntityHPath,
    captureEntityDocSnapshot,
    ENTITY_DOC_ATTR_AV_ID,
    ENTITY_DOC_ATTR_ENTITY_ID,
    ENTITY_DOC_ATTR_MODULE,
    ENTITY_DOC_ATTR_SOURCE,
    ENTITY_DOC_SOURCE_VALUE,
    inspectRowEntityBinding,
    resolveEntityTargetParentHPath,
    type EntityDocSnapshot,
} from "./entity-doc-binding";

export interface TrashItem {
    id: string;
    moduleId: string;
    title: string;
    deletedAt: string;
    rowSnapshot: {
        itemID?: string;
        cells?: Record<string, any>;
    };
    colKeyMap?: Record<string, string>;
    rowLogBackup?: Record<string, unknown>;
    avId?: string;
    memberIds?: string[];
    wasBoundDoc?: boolean;
    pendingRestore?: TrashPendingRestore;
    entityDocBackup?: EntityDocSnapshot;
}

export interface TrashPendingRestore {
    opNonce: string;
    desiredItemID: string;
    itemID?: string;
    docId?: string;
}

export function buildColKeyMap(columns?: Record<string, string>): Record<string, string> | undefined {
    if (!columns) return undefined;
    const map: Record<string, string> = {};
    for (const [colKey, colId] of Object.entries(columns)) {
        if (typeof colId === "string" && colId) map[colId] = colKey;
    }
    return Object.keys(map).length > 0 ? map : undefined;
}

export function stripRootDocIal(kramdown: string): string {
    if (!kramdown) return "";
    return kramdown
        .replace(/\n\{:\s*[^}\n]*\bid="[^"]+"[^}\n]*\}\s*$/m, "")
        .trim();
}

export function sanitizeRestoredCellValue(cellVal: any): any {
    if (!cellVal || typeof cellVal !== "object") return cellVal;
    const type = cellVal.type;
    if (type === "relation") {
        const blockIDs = Array.isArray(cellVal.relation?.blockIDs)
            ? cellVal.relation.blockIDs.filter((id: unknown): id is string => typeof id === "string" && !!id)
            : [];
        return { type: "relation", relation: { blockIDs } };
    }
    if (type === "mAsset") {
        const assets = Array.isArray(cellVal.mAsset)
            ? cellVal.mAsset.map((a: any) => ({ type: a?.type ?? "file", content: a?.content ?? "", name: a?.name ?? "" }))
            : [];
        return { type: "mAsset", mAsset: assets };
    }
    if (type === "select") {
        const content = cellVal.select?.content ?? cellVal.mSelect?.[0]?.content;
        return typeof content === "string" && content ? { type: "mSelect", mSelect: [{ content }] } : undefined;
    }
    if (type === "mSelect") {
        const list = Array.isArray(cellVal.mSelect)
            ? cellVal.mSelect.map((o: any) => ({ content: String(o?.content ?? "") })).filter((o: any) => o.content)
            : [];
        return { type: "mSelect", mSelect: list };
    }
    if (type === "number" && cellVal.number) {
        return {
            type: "number",
            number: {
                ...(typeof cellVal.number.content === "number" ? { content: cellVal.number.content } : {}),
                isNotEmpty: cellVal.number.isNotEmpty !== false,
            },
        };
    }
    if (type === "date" && cellVal.date) {
        return {
            type: "date",
            date: {
                ...(cellVal.date.content !== undefined ? { content: cellVal.date.content } : {}),
                isNotEmpty: cellVal.date.isNotEmpty !== false,
                ...(cellVal.date.isNotTime !== undefined ? { isNotTime: Boolean(cellVal.date.isNotTime) } : {}),
            },
        };
    }
    if (type === "checkbox" && cellVal.checkbox) {
        return { type: "checkbox", checkbox: { checked: Boolean(cellVal.checkbox.checked) } };
    }
    if (type === "text" && cellVal.text) {
        return { type: "text", text: { content: String(cellVal.text.content ?? "") } };
    }
    if (type === "url" && cellVal.url) {
        return { type: "url", url: { content: String(cellVal.url.content ?? "") } };
    }
    const cleaned = { ...cellVal };
    delete cleaned.id;
    delete cleaned.keyID;
    delete cleaned.itemID;
    delete cleaned.isDetached;
    delete cleaned.rich;
    delete cleaned.createdAt;
    delete cleaned.updatedAt;
    delete cleaned.render;
    return cleaned;
}

async function safeRemoveManagedDoc(notebook: string, docId: string): Promise<{ removed: boolean; attemptedPath: string; error?: string }> {
    if (!notebook || !docId) {
        return { removed: false, attemptedPath: docId || "", error: "missing notebook or docId" };
    }
    let attemptedPath = `/${docId}.sy`;
    try {
        const pRows = await sql<{ parent_id?: string; path?: string }>(
            `SELECT parent_id, path FROM blocks WHERE id='${docId.replace(/'/g, "''")}' LIMIT 1`,
            { retries: 0 },
        ).catch(() => []);
        const docPath = pRows?.[0]?.path;
        if (docPath) {
            attemptedPath = docPath;
            try {
                await removeDoc(notebook, docPath, { retries: 0 });
                return { removed: true, attemptedPath };
            } catch { /* fallback */ }
        }
        try {
            attemptedPath = `/${docId}.sy`;
            await removeDoc(notebook, attemptedPath, { retries: 0 });
            return { removed: true, attemptedPath };
        } catch (err) {
            const pid = pRows?.[0]?.parent_id;
            if (pid && pid !== docId) {
                attemptedPath = `/${pid}/${docId}.sy`;
                await removeDoc(notebook, attemptedPath, { retries: 0 });
                return { removed: true, attemptedPath };
            }
            return {
                removed: false,
                attemptedPath,
                error: err instanceof Error ? err.message : String(err),
            };
        }
    } catch (err) {
        return {
            removed: false,
            attemptedPath,
            error: err instanceof Error ? err.message : String(err),
        };
    }
}

export interface DeleteToTrashEntry {
    row: { itemID: string; cells?: Record<string, any> };
    title: string;
}

export interface LedgerRowReferenceHit {
    moduleId: string;
    colKey: string;
    count: number;
}

export interface LedgerReferenceScan {
    hits: LedgerRowReferenceHit[];
    /** 无法读取的模块（引用检查未完成，需用户显式确认后才能继续删除） */
    readErrors: string[];
}

export class LedgerRowReferencedError extends Error {
    readonly references: LedgerRowReferenceHit[];
    readonly readErrors: string[];
    constructor(references: LedgerRowReferenceHit[], readErrors: string[], message: string) {
        super(message);
        this.name = "LedgerRowReferencedError";
        this.references = references;
        this.readErrors = readErrors;
    }
}

export function formatLedgerReferenceSummary(hits: LedgerRowReferenceHit[], readErrors: string[] = []): string {
    const parts = hits.map((hit) => `${hit.moduleId}.${hit.colKey} ×${hit.count}`);
    if (readErrors.length > 0) parts.push(`以下模块读取失败：${readErrors.join("；")}`);
    return parts.join("、");
}

export interface LedgerReferenceScanOptions {
    /** 正在删除的模块：跳过本批待删行自身的单元格（自关联不应拦截自己的删除） */
    targetModuleId?: string;
    /** 是否把 settings.members 的成员行绑定算作引用（重新关联自身时传 false） */
    includeMemberSettings?: boolean;
}

/**
 * 删除前引用扫描（H1a）：遍历 settings.dbRefs 中所有已建库台账的 relation 单元格，
 * 以及 settings.members 的成员行绑定，找出仍指向待删行的引用。
 * 任一模块读取失败也会记录，由调用方决定是否继续（默认阻断）。
 * 读取按 4 路并发限流，避免 33 张表串行拖慢删除确认。
 */
export async function findLedgerRowReferences(
    plugin: any,
    targetIds: string[],
    options: LedgerReferenceScanOptions = {},
): Promise<LedgerReferenceScan> {
    const ids = new Set((Array.isArray(targetIds) ? targetIds : []).map(String).filter(Boolean));
    const hits: LedgerRowReferenceHit[] = [];
    const readErrors: string[] = [];
    if (ids.size === 0) return { hits, readErrors };
    const agg = new Map<string, LedgerRowReferenceHit>();

    const refs = (plugin?.settings?.dbRefs ?? {}) as Record<string, {
        avId?: string;
        avBlockId?: string;
        columns?: Record<string, string>;
        provisional?: boolean;
    }>;
    // 未成功建库/临时的 ref 不参与引用扫描，避免误报读取失败
    const entries = Object.entries(refs).filter(([, ref]) => Boolean(ref?.avId) && !ref?.provisional);
    let cursor = 0;
    const worker = async () => {
        while (true) {
            const index = cursor++;
            if (index >= entries.length) return;
            const [moduleId, ref] = entries[index];
            let read;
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
            const colKeyById = new Map<string, string>();
            for (const [colKey, colId] of Object.entries(ref.columns ?? {})) {
                if (colId) colKeyById.set(String(colId), colKey);
            }
            const skipSelfRows = options.targetModuleId === moduleId;
            for (const row of read.rows) {
                if (skipSelfRows && ids.has(String(row.itemID))) continue;
                for (const [colId, cell] of Object.entries(row.cells ?? {})) {
                    const blockIDs: unknown = (cell as any)?.relation?.blockIDs;
                    if (!Array.isArray(blockIDs)) continue;
                    if (!blockIDs.some((id) => typeof id === "string" && ids.has(id))) continue;
                    const colKey = colKeyById.get(String(colId)) || String(colId);
                    const key = `${moduleId}:${colKey}`;
                    const hit = agg.get(key) ?? { moduleId, colKey, count: 0 };
                    hit.count++;
                    agg.set(key, hit);
                }
            }
        }
    };
    await Promise.all(Array.from({ length: Math.min(4, entries.length) }, () => worker()));

    if (options.includeMemberSettings !== false) {
        // 成员设置侧绑定也算引用：删除成员台账行前必须让用户知情
        const members: any[] = Array.isArray(plugin?.settings?.members) ? plugin.settings.members : [];
        const memberLinks = members.filter((m) => (m?.avItemId && ids.has(String(m.avItemId))) || (m?.staleAvItemId && ids.has(String(m.staleAvItemId))));
        if (memberLinks.length > 0) {
            agg.set("members:settings", { moduleId: "members", colKey: "settings", count: memberLinks.length });
        }
    }

    hits.push(...agg.values());
    hits.sort((a, b) => `${a.moduleId}:${a.colKey}`.localeCompare(`${b.moduleId}:${b.colKey}`));
    return { hits, readErrors };
}

export interface SnapshotAndDeleteOptions {
    plugin: any;
    moduleId: string;
    ref: { avId: string; docId?: string; notebook?: string; columns?: Record<string, string> };
    entries: DeleteToTrashEntry[];
    idempotencyKey?: string;
    /** 用户已确认继续删除（跳过引用阻断；恢复仍会保留快照） */
    allowReferenced?: boolean;
    /** 发现引用或读取失败时向用户确认；返回 false 则取消删除 */
    confirmReferenced?: (summary: string) => Promise<boolean> | boolean;
}

/**
 * 统一软删除通道：先打包快照（行字段 + 绑定实体 .sy 正文/手写笔记/属性 + rowlogs），
 * 再调用 /api/av/removeAttributeViewBlocks 清理 AV 绑定与非主列孤儿细胞，
 * 并仅移除受控托管实体 .sy 文档（绝不误删用户原有独立个人文档）。
 */
export async function snapshotAndDeleteLedgerRows(
    options: SnapshotAndDeleteOptions,
): Promise<{
    deletedCount: number;
    snapshots: TrashItem[];
    followupErrors: string[];
    cancelled?: boolean;
}> {
    const { plugin, moduleId, ref, entries, idempotencyKey } = options;
    if (plugin?.runtime?.guestModeActive) {
        throw new Error("当前处于访客只读模式，已拦截此写操作");
    }
    if (!ref?.avId || !Array.isArray(entries) || entries.length === 0) {
        return { deletedCount: 0, snapshots: [], followupErrors: [] };
    }

    const targetIds = entries.map((e) => e.row.itemID).filter(Boolean);

    // H1a：删行前检查其它台账 relation / 成员设置引用；默认阻断，用户确认后才继续
    if (!options.allowReferenced && targetIds.length > 0) {
        const scan = await findLedgerRowReferences(plugin, targetIds, { targetModuleId: moduleId });
        if (scan.hits.length > 0 || scan.readErrors.length > 0) {
            const summary = formatLedgerReferenceSummary(scan.hits, scan.readErrors);
            if (!options.confirmReferenced) {
                throw new LedgerRowReferencedError(scan.hits, scan.readErrors, `删除已拦截：${summary}`);
            }
            const approved = await options.confirmReferenced(summary);
            if (!approved) {
                return { deletedCount: 0, snapshots: [], followupErrors: [], cancelled: true };
            }
        }
    }
    let currentLogs: Record<string, any> = {};
    if (typeof plugin?.loadData === "function") {
        try {
            currentLogs = await loadRowLogsStrict(plugin);
        } catch (err) {
            throw new Error(
                `[TRASH-SNAPSHOT-FAILED] 删除前读取流水快照失败，已中止删除：${err instanceof Error ? err.message : String(err)}`,
            );
        }
    }
    const colKeyMap = buildColKeyMap(ref.columns);
    const memberRef = plugin?.settings?.dbRefs?.members;
    const deletedAt = new Date().toISOString();

    // 1. 先完整采集实体 .sy 快照（含用户手写正文）与 rowlogs 备份；任何绑定文档快照失败严格 Fail-Closed 中止删除
    const snapshots: TrashItem[] = [];
    const managedDocsToRemove: Array<{ notebook: string; docId: string }> = [];

    for (const entry of entries) {
        const row = entry.row;
        const binding = inspectRowEntityBinding(row, ref.columns?.name);
        let entityDocBackup: EntityDocSnapshot | undefined;
        if (binding.bound && binding.docId) {
            const captured = await captureEntityDocSnapshot(binding.docId, ref.notebook, entry.title);
            if (!captured) {
                throw new Error(
                    `[TRASH-SNAPSHOT-FAILED] 无法打包绑定实体文档 (${binding.docId}) 快照，已 Fail-Closed 中止删除`,
                );
            }
            entityDocBackup = captured;
            if (captured.isManagedEntityDoc && captured.notebook) {
                managedDocsToRemove.push({ notebook: captured.notebook, docId: captured.docId });
            }
        }
        const rawLog = currentLogs[logKey(ref.avId, row.itemID)];
        const rowLogBackup = rawLog ? JSON.parse(JSON.stringify(rawLog)) : undefined;
        const linkedMemberIds = memberRef?.avId === ref.avId
            ? (plugin?.settings?.members ?? []).filter((m: any) => m.avItemId === row.itemID).map((m: any) => m.id)
            : [];

        snapshots.push({
            id: row.itemID,
            moduleId,
            title: entry.title,
            deletedAt,
            rowSnapshot: JSON.parse(JSON.stringify(row)),
            colKeyMap,
            ...(rowLogBackup ? { rowLogBackup } : {}),
            avId: ref.avId,
            ...(linkedMemberIds.length > 0 ? { memberIds: linkedMemberIds } : {}),
            ...(binding.bound ? { wasBoundDoc: true } : {}),
            ...(entityDocBackup ? { entityDocBackup } : {}),
        });
    }

    const maxTrashCap = Math.max(200, snapshots.length);
    const applySnapshotsToTrash = (rt: HubRuntime) => {
        const trashList = rt.trash ?? [];
        for (let i = snapshots.length - 1; i >= 0; i--) {
            trashList.unshift(JSON.parse(JSON.stringify(snapshots[i])) as any);
        }
        if (trashList.length > maxTrashCap) trashList.length = maxTrashCap;
        rt.trash = trashList;
    };
    const removeSnapshotsFromTrash = (rt: HubRuntime) => {
        const pending = snapshots.slice();
        const trashList: any[] = Array.isArray(rt.trash) ? rt.trash : [];
        rt.trash = trashList.filter((item) => {
            const idx = pending.findIndex((snap) => item
                && item.id === snap.id
                && item.avId === snap.avId
                && item.deletedAt === snap.deletedAt
                && item.moduleId === snap.moduleId);
            if (idx >= 0) {
                pending.splice(idx, 1);
                return false;
            }
            return true;
        });
    };
    const rollbackPersistedSnapshots = async () => {
        try {
            if (typeof plugin?.loadData === "function" && typeof plugin?.saveData === "function") {
                await withRuntime(plugin, removeSnapshotsFromTrash);
            } else if (plugin?.runtime) {
                removeSnapshotsFromTrash(plugin.runtime);
            }
        } catch {
            // 行与文档均未删除；即使回滚落盘失败，残余回收站影子条目也比丢失数据安全
        }
    };

    // 1.5 WAL 顺序：先把快照原样持久化到回收站并确认落盘成功，任何失败都在删除前中止
    if (snapshots.length > 0) {
        if (typeof plugin?.loadData === "function" && typeof plugin?.saveData === "function") {
            await withRuntime(plugin, applySnapshotsToTrash);
        } else if (plugin?.runtime) {
            applySnapshotsToTrash(plugin.runtime);
        }
    }

    const followupErrors: string[] = [];

    // 2. 删除 AV 绑定行（同步清理非主列孤儿细胞，不留残影行）；失败时回滚已落盘快照，原行保持完好
    try {
        await removeLedgerRows(ref.avId, targetIds, {
            idempotencyKey: idempotencyKey ?? `ledger:delete:${ref.avId}:${targetIds.join(",")}:${Date.now()}`,
            retries: 1,
        });
    } catch (err) {
        await rollbackPersistedSnapshots();
        throw err;
    }

    // 3. 清理受控托管 .sy 文档（失败显式记入告警与残余路径，绝不静默吞错）
    for (const docTarget of managedDocsToRemove) {
        const rm = await safeRemoveManagedDoc(docTarget.notebook, docTarget.docId);
        if (!rm.removed) {
            const warnMsg = `实体文档清理失败（残余路径 ${rm.attemptedPath}，docId=${docTarget.docId}）：${rm.error || "unknown"}`;
            followupErrors.push(warnMsg);
            console.warn("[LvHome]", warnMsg);
        }
    }

    // 4. 清理成员关联引用
    if (memberRef?.avId === ref.avId && Array.isArray(plugin?.settings?.members)) {
        try {
            let memberUpdated = false;
            const idSet = new Set(targetIds);
            for (const m of plugin.settings.members) {
                if (m.avItemId && idSet.has(m.avItemId)) {
                    m.avItemId = undefined;
                    m.entityDocId = undefined;
                    m.syncError = "ledger row deleted";
                    m.avRowCreatePending = undefined;
                    memberUpdated = true;
                }
            }
            if (memberUpdated && typeof plugin.saveData === "function") {
                await saveSettings(plugin, plugin.settings);
            }
        } catch (e) {
            followupErrors.push(e instanceof Error ? e.message : String(e));
        }
    }

    // 5. 行已删除：清理活跃运行态数据（失败只记 followupErrors，快照已持久化可恢复）
    if (targetIds.length > 0) {
        try {
            if (typeof plugin?.loadData === "function" && typeof plugin?.saveData === "function") {
                await withRuntime(plugin, (rt) => {
                    for (const id of targetIds) {
                        cleanupRowRuntimeData(rt, id);
                    }
                });
            } else if (plugin?.runtime) {
                for (const id of targetIds) {
                    cleanupRowRuntimeData(plugin.runtime, id);
                }
            }
        } catch (e) {
            followupErrors.push(e instanceof Error ? e.message : String(e));
        }
    }

    if (typeof plugin?.loadData === "function" && typeof plugin?.saveData === "function") {
        try {
            await updateRowLogs(plugin, (logs) => {
                let next = logs;
                for (const id of targetIds) {
                    next = removeRowLog(next, ref.avId, id);
                }
                return next;
            });
        } catch (e) {
            followupErrors.push(e instanceof Error ? e.message : String(e));
        }
    }

    return {
        deletedCount: targetIds.length,
        snapshots,
        followupErrors,
    };
}

export interface RestoreTrashResult {
    success: boolean;
    restoredRowId?: string;
    restoredDocId?: string;
    error?: string;
    /** 非阻断提示：原行 ID 未能复用，跨表引用可能断链（H1b 迁移会做 IdRemap） */
    warning?: string;
}

const inFlightTrashRestores = new WeakMap<object, Set<string>>();

async function persistTrashPendingRestore(
    plugin: { runtime: HubRuntime },
    trashId: string,
    pendingRestore: TrashPendingRestore,
): Promise<void> {
    const inMem = (plugin.runtime.trash ?? []).find((x) => x.id === trashId);
    if (inMem) {
        inMem.pendingRestore = { ...pendingRestore };
    }
    if (typeof (plugin as any).loadData === "function" && typeof (plugin as any).saveData === "function") {
        await withRuntime(plugin as any, (rt) => {
            if ((!rt.trash || rt.trash.length === 0) && Array.isArray(plugin.runtime.trash) && plugin.runtime.trash.length > 0) {
                rt.trash = JSON.parse(JSON.stringify(plugin.runtime.trash));
            }
            const target = (rt.trash ?? []).find((x) => x.id === trashId);
            if (target) {
                target.pendingRestore = { ...pendingRestore };
            }
        });
    } else if (typeof (plugin as any).saveData === "function") {
        await saveRuntime(plugin as any, plugin.runtime);
    }
}

/**
 * 将回收站中的某条快照行一键恢复到思源对应模块台账（支持 .sy 文档正文 + AV 绑定 + rowlogs 双栈还原，
 * 并通过持久化 pendingRestore 实现失败后重试幂等、零重复建行与零重复建档）。
 */
export async function restoreTrashItem(
    plugin: {
        settings: {
            dbRefs?: Record<string, { avId?: string; avBlockId?: string; docId?: string; notebook?: string; columns?: Record<string, string> }>;
            members?: Array<{ id: string; name: string; avItemId?: string; entityDocId?: string; syncError?: string; avRowCreatePending?: unknown }>;
            rootPath?: string;
        };
        runtime: HubRuntime;
        refreshHub?: (only?: string | string[], force?: boolean) => Promise<unknown>;
        i18nText?: (k: string) => string;
    },
    trashId: string,
): Promise<RestoreTrashResult> {
    if (plugin.runtime?.guestModeActive) {
        return { success: false, error: "当前处于访客只读模式，已拦截此写操作" };
    }
    const activeSet = inFlightTrashRestores.get(plugin) ?? new Set<string>();
    if (activeSet.has(trashId)) {
        return { success: false, error: "该记录正在恢复中，请勿重复操作" };
    }
    activeSet.add(trashId);
    inFlightTrashRestores.set(plugin, activeSet);

    try {
        const list = plugin.runtime.trash ?? [];
        const itemIndex = list.findIndex((x) => x.id === trashId);
        if (itemIndex === -1) {
            return { success: false, error: "回收站中未找到该记录" };
        }
        const item = list[itemIndex] as TrashItem;
        const dbRef = plugin.settings.dbRefs?.[item.moduleId];
        if (!dbRef?.avId || !dbRef.columns) {
            return { success: false, error: `对应模块【${item.moduleId}】尚未初始化或已关闭` };
        }

        const title = item.title && item.title !== "—" ? item.title : "已恢复记录";
        const isRetry = Boolean(item.pendingRestore);
        const pending: TrashPendingRestore = item.pendingRestore
            ? { ...item.pendingRestore }
            : {
                opNonce: `${Date.now()}:${Math.random().toString(36).slice(2, 8)}`,
                // H1a：恢复优先复用原行 ID，避免其它台账 relation 仍指向旧 ID 时断链
                desiredItemID: item.id || newSiYuanId(),
            };
        const opNonce = pending.opNonce;
        const desiredItemID = pending.itemID || pending.desiredItemID;
        // 在任何外部写入前先持久化本次恢复的确定性凭据，确保中断/部分失败后重试幂等复用
        await persistTrashPendingRestore(plugin, trashId, pending);

        // 若原行绑定了一物一档 .sy 文档，先在同加密边界内准备/恢复或复用已创建的文档
        let restoredDocId: string | undefined;
        if (item.entityDocBackup) {
            const docBackup = item.entityDocBackup;
            if (docBackup.notebook && dbRef.notebook) {
                await assertSameEncryptionBoundary({
                    dbRef,
                    targetNotebookId: docBackup.notebook,
                });
            }
            if (pending.docId) {
                const existingPendingHPath = await getHPathByID(pending.docId).catch(() => "");
                if (existingPendingHPath) {
                    await assertSameEncryptionBoundary({
                        dbRef,
                        targetDocId: pending.docId,
                    });
                    restoredDocId = pending.docId;
                }
            }
            if (!restoredDocId && !docBackup.isManagedEntityDoc && docBackup.docId) {
                const existingHPath = await getHPathByID(docBackup.docId).catch(() => "");
                if (existingHPath) {
                    await assertSameEncryptionBoundary({
                        dbRef,
                        targetDocId: docBackup.docId,
                    });
                    restoredDocId = docBackup.docId;
                }
            }
            if (!restoredDocId) {
                const targetNotebook = dbRef.notebook || docBackup.notebook;
                if (!targetNotebook) {
                    return { success: false, error: "无法确定恢复实体文档的目标笔记本" };
                }
                const parentHPath = await resolveEntityTargetParentHPath(
                    item.moduleId,
                    dbRef,
                    plugin.settings.rootPath,
                );
                const targetHPath = docBackup.hpath && docBackup.hpath.startsWith("/")
                    ? docBackup.hpath
                    : await buildUniqueEntityHPath(targetNotebook, parentHPath, title, newSiYuanId());
                const md = stripRootDocIal(docBackup.kramdown) || `# ${title}`;
                restoredDocId = await createDocWithMd(targetNotebook, targetHPath, md, {
                    idempotencyKey: `trash:restore-doc:${item.id}:${opNonce}`,
                });
            }
            if (restoredDocId && pending.docId !== restoredDocId) {
                pending.docId = restoredDocId;
                await persistTrashPendingRestore(plugin, trashId, pending);
            }
        }

        // 重试时先探测目标行是否已在 AV 中存在（按 pending.itemID / desiredItemID / restoredDocId 绑定映射），存在则直接复用绝不重复建行
        let newRowId: string | undefined;
        let alreadyBoundToRestoredDoc = false;
        if (isRetry) {
            try {
                const liveAv = await renderLedgerAll(dbRef.avId, 200, { blockID: dbRef.avBlockId });
                const matchedByItem = pending.itemID
                    ? liveAv.rows.find((r) => r.itemID === pending.itemID)
                    : undefined;
                const matchedByDesired = !matchedByItem
                    ? liveAv.rows.find((r) => r.itemID === pending.desiredItemID)
                    : undefined;
                const matchedByDoc = !matchedByItem && !matchedByDesired && restoredDocId
                    ? liveAv.rows.find((r) => inspectRowEntityBinding(r, dbRef.columns?.name).docId === restoredDocId)
                    : undefined;
                const hitRow = matchedByItem ?? matchedByDesired ?? matchedByDoc;
                if (hitRow) {
                    newRowId = hitRow.itemID;
                    alreadyBoundToRestoredDoc = Boolean(
                        restoredDocId && inspectRowEntityBinding(hitRow, dbRef.columns?.name).docId === restoredDocId,
                    );
                }
            } catch { /* fall through to bound lookup or detached create */ }

            if (!newRowId && restoredDocId) {
                const boundMap = await getAttributeViewItemIDsByBoundIDs(dbRef.avId, [restoredDocId]).catch(() => ({}));
                const mappedId = boundMap?.[restoredDocId];
                if (mappedId) {
                    newRowId = mappedId;
                    alreadyBoundToRestoredDoc = true;
                }
            }
        }

        if (!newRowId) {
            // 原行 ID 若仍在 AV 中（删除未落盘/重复恢复），直接复用，避免新增副本
            try {
                const live = await renderLedgerAll(dbRef.avId, 200, { blockID: dbRef.avBlockId });
                if (live.rows.some((r) => r.itemID === desiredItemID)) newRowId = desiredItemID;
            } catch { /* 读取失败时交给 addDetachedRow 自身的身份核对 */ }
            if (!newRowId) {
                newRowId = await addDetachedRow(dbRef.avId, title, {
                    idempotencyKey: `trash:restore:${item.id}:${opNonce}`,
                    rowIdentity: { avID: dbRef.avId, desiredItemID, before: [], submitted: false },
                });
            }
        }
        if (newRowId && pending.itemID !== newRowId) {
            pending.itemID = newRowId;
            await persistTrashPendingRestore(plugin, trashId, pending);
        }

        // 先还原非主列数据，再原子绑定或写主列；任一单元格失败均严格汇总，绝不静默删回收站快照
        const originalCells = item.rowSnapshot?.cells ?? {};
        const failedCellErrors: string[] = [];
        for (const [colId, cellVal] of Object.entries(originalCells)) {
            if (!cellVal) continue;
            const colKey = item.colKeyMap?.[colId]
                ?? Object.entries(dbRef.columns ?? {}).find(([, id]) => id === colId)?.[0];
            const targetColId = (colKey ? dbRef.columns?.[colKey] : undefined)
                ?? (Object.values(dbRef.columns ?? {}).includes(colId) ? colId : undefined);
            if (!targetColId) continue;
            const isPrimaryBlock = colKey === "name" || (cellVal as any)?.type === "block";
            if (isPrimaryBlock && restoredDocId) {
                continue;
            }
            const payloadValue = isPrimaryBlock
                ? buildPrimaryBlockCell({
                    keyID: targetColId,
                    itemID: newRowId,
                    content: String((cellVal as any)?.block?.content ?? (cellVal as any)?.text?.content ?? title),
                    includeRichNull: true,
                })
                : sanitizeRestoredCellValue(cellVal);
            if (!payloadValue) continue;
            try {
                await setCellResilient({
                    avID: dbRef.avId,
                    keyID: targetColId,
                    itemID: newRowId,
                    value: payloadValue as any,
                    plugin,
                    moduleId: item.moduleId,
                    colKey,
                    ref: dbRef,
                    requestOptions: {
                        idempotencyKey: `trash:restore-cell:${item.id}:${opNonce}:${targetColId}`,
                    },
                });
            } catch (cellErr) {
                failedCellErrors.push(`${colKey ?? targetColId}: ${cellErr instanceof Error ? cellErr.message : String(cellErr)}`);
            }
        }

        if (restoredDocId) {
            await setBlockAttrs(restoredDocId, {
                ...(item.entityDocBackup?.attrs ?? {}),
                [ENTITY_DOC_ATTR_SOURCE]: ENTITY_DOC_SOURCE_VALUE,
                [ENTITY_DOC_ATTR_MODULE]: item.moduleId,
                [ENTITY_DOC_ATTR_ENTITY_ID]: newRowId,
                [ENTITY_DOC_ATTR_AV_ID]: dbRef.avId,
            });
            if (!alreadyBoundToRestoredDoc) {
                await batchReplaceAttributeViewBlocks(
                    dbRef.avId,
                    [{ [newRowId]: restoredDocId }],
                    { isDetached: false, idempotencyKey: `trash:restore-bind:${item.id}:${opNonce}` },
                );
            }
        }

        // 双栈还原关联 rowlog 流水备份（任一栈写入失败严格抛错，绝不吞错并完整保留回收站快照供重试）
        if (item.rowLogBackup && typeof item.rowLogBackup === "object") {
            const backupClone = JSON.parse(JSON.stringify(item.rowLogBackup)) as RowLog;
            if (restoredDocId) {
                await writeRowLogToEntityDoc(restoredDocId, backupClone);
            }
            if (typeof (plugin as any).loadData === "function" && typeof (plugin as any).saveData === "function") {
                await updateRowLogs(plugin as any, (current) => ({
                    ...current,
                    [logKey(dbRef.avId!, newRowId)]: backupClone,
                }));
            }
        }

        // members 模块恢复后同步回写 settings.members[].avItemId & entityDocId，恢复成员关联
        if (item.moduleId === "members" && Array.isArray(plugin.settings?.members)) {
            const linkedIds = new Set(item.memberIds ?? []);
            let memberUpdated = false;
            for (const member of plugin.settings.members) {
                if (linkedIds.size > 0 ? linkedIds.has(member.id) : (!member.avItemId && member.name === title)) {
                    member.avItemId = newRowId;
                    if (restoredDocId) member.entityDocId = restoredDocId;
                    member.syncError = undefined;
                    member.avRowCreatePending = undefined;
                    memberUpdated = true;
                }
            }
            if (memberUpdated && typeof (plugin as any).saveData === "function") {
                await saveSettings(plugin as any, plugin.settings as any);
            }
        }

        if (failedCellErrors.length > 0) {
            return {
                success: false,
                restoredRowId: newRowId,
                ...(restoredDocId ? { restoredDocId } : {}),
                error: `部分字段还原失败（已保留回收站快照以便重试）：${failedCellErrors.join("; ")}`,
            };
        }

        // 从回收站列表中移除该条目并经串行队列持久化
        if (typeof (plugin as any).loadData === "function" && typeof (plugin as any).saveData === "function") {
            await withRuntime(plugin as any, (rt) => {
                rt.trash = (rt.trash ?? []).filter((x) => x.id !== trashId);
            });
        } else {
            list.splice(itemIndex, 1);
            plugin.runtime.trash = list;
            await saveRuntime(plugin as any, plugin.runtime);
        }
        try { await plugin.refreshHub?.([item.moduleId], true); } catch { /* ignore */ }

        const idRemapped = Boolean(item.id && newRowId !== item.id);
        return {
            success: true,
            restoredRowId: newRowId,
            ...(restoredDocId ? { restoredDocId } : {}),
            ...(idRemapped
                ? { warning: `原行 ID ${item.id} 未能复用（内核返回 ${newRowId}），其它台账对旧 ID 的引用可能断链，请在恢复后核对关联。` }
                : {}),
        };
    } catch (e) {
        if (e instanceof RowIdentityPendingError) {
            return { success: false, error: "记录可能已恢复，但系统暂时无法确认行身份；请先核对台账，再决定是否重试。" };
        }
        return { success: false, error: e instanceof Error ? e.message : String(e) };
    } finally {
        activeSet.delete(trashId);
    }
}
