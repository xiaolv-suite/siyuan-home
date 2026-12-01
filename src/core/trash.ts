/**
 * 台账安全回收站管理与一键恢复引擎
 */
import { addDetachedRow, buildPrimaryBlockCell, newSiYuanId, setCellResilient, RowIdentityPendingError } from "./siyuan";
import { saveRuntime, type HubRuntime } from "./hub/runtime";
import { withRuntime } from "./hub/actions";
import { saveSettings } from "./settings";
import { logKey, updateRowLogs } from "./rowlog";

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
}

export function buildColKeyMap(columns?: Record<string, string>): Record<string, string> | undefined {
    if (!columns) return undefined;
    const map: Record<string, string> = {};
    for (const [colKey, colId] of Object.entries(columns)) {
        if (typeof colId === "string" && colId) map[colId] = colKey;
    }
    return Object.keys(map).length > 0 ? map : undefined;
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

export interface RestoreTrashResult {
    success: boolean;
    restoredRowId?: string;
    error?: string;
}

const inFlightTrashRestores = new WeakMap<object, Set<string>>();

/**
 * 将回收站中的某条快照行一键恢复到思源对应模块台账
 */
export async function restoreTrashItem(
    plugin: {
        settings: {
            dbRefs?: Record<string, { avId?: string; columns?: Record<string, string> }>;
            members?: Array<{ id: string; name: string; avItemId?: string; syncError?: string; avRowCreatePending?: unknown }>;
        };
        runtime: HubRuntime;
        refreshHub?: (only?: string | string[], force?: boolean) => Promise<unknown>;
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
        const item = list[itemIndex];
        const dbRef = plugin.settings.dbRefs?.[item.moduleId];
        if (!dbRef?.avId || !dbRef.columns) {
            return { success: false, error: `对应模块【${item.moduleId}】尚未初始化或已关闭` };
        }

        const title = item.title && item.title !== "—" ? item.title : "已恢复记录";
        const opNonce = `${Date.now()}:${Math.random().toString(36).slice(2, 8)}`;
        const newRowId = await addDetachedRow(dbRef.avId, title, {
            idempotencyKey: `trash:restore:${item.id}:${opNonce}`,
            // 恢复同样注入行身份：未知结果不认领同名单行，先提示核对。
            rowIdentity: { avID: dbRef.avId, desiredItemID: newSiYuanId(), before: [], submitted: false },
        });

        // 将原单元格数据逐一写回新行（支持列重绑后经 colKeyMap 定位新列，并清洗只读字段）
        const originalCells = item.rowSnapshot?.cells ?? {};
        for (const [colId, cellVal] of Object.entries(originalCells)) {
            if (!cellVal) continue;
            const colKey = item.colKeyMap?.[colId]
                ?? Object.entries(dbRef.columns ?? {}).find(([, id]) => id === colId)?.[0];
            const targetColId = (colKey ? dbRef.columns?.[colKey] : undefined)
                ?? (Object.values(dbRef.columns ?? {}).includes(colId) ? colId : undefined);
            if (!targetColId) continue;
            const isPrimaryBlock = colKey === "name" || (cellVal as any)?.type === "block";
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
                });
            } catch {
                // 部分单列写入失败不中断整行还原
            }
        }

        // 还原关联 rowlog 流水备份
        if (item.rowLogBackup && typeof item.rowLogBackup === "object" && typeof (plugin as any).loadData === "function" && typeof (plugin as any).saveData === "function") {
            try {
                const backupClone = JSON.parse(JSON.stringify(item.rowLogBackup));
                await updateRowLogs(plugin as any, (current) => ({
                    ...current,
                    [logKey(dbRef.avId!, newRowId)]: backupClone,
                }));
            } catch { /* soft rowlog restore */ }
        }

        // members 模块恢复后同步回写 settings.members[].avItemId，恢复成员关联
        if (item.moduleId === "members" && Array.isArray(plugin.settings?.members)) {
            const linkedIds = new Set(item.memberIds ?? []);
            let memberUpdated = false;
            for (const member of plugin.settings.members) {
                if (linkedIds.size > 0 ? linkedIds.has(member.id) : (!member.avItemId && member.name === title)) {
                    member.avItemId = newRowId;
                    member.syncError = undefined;
                    member.avRowCreatePending = undefined;
                    memberUpdated = true;
                }
            }
            if (memberUpdated && typeof (plugin as any).saveData === "function") {
                try {
                    await saveSettings(plugin as any, plugin.settings as any);
                } catch { /* soft */ }
            }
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

        return { success: true, restoredRowId: newRowId };
    } catch (e) {
        if (e instanceof RowIdentityPendingError) {
            return { success: false, error: "记录可能已恢复，但系统暂时无法确认行身份；请先核对台账，再决定是否重试。" };
        }
        return { success: false, error: e instanceof Error ? e.message : String(e) };
    } finally {
        activeSet.delete(trashId);
    }
}
