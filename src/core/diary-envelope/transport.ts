// T-W3-06：diary-envelope 五域拆解（transport 域）。所有导出由 ../diary-envelope.ts 统一 re-export。
import { appendBlockDom, updateBlockDom, deleteBlock, getBlockDOM, getBlockAttrs, setBlockAttrs, sql, getFileText, putFileText } from "../siyuan";
import { assertBlockAcceptsWrite } from "../encrypted-notebook";
import { isHostReadOnlyWriteBlocked } from "../siyuan-transport";
import { mapConcurrent } from "@/libs/core/lv-concurrency";
import { ensureXiaolvDiaryZone } from "@/libs/lv-notice-kit";
import { HOME_STORAGE_PREFIX, DiaryReadbackVerificationError, BlockDomResult, AppendTransactionResult, SiyuanDiaryTransport, TwoStepIntentRecord, PendingConfirmItem, escapeSqlLiteral, validateCustomAttrs, buildDiaryListDom, extractListItemIdFromOpData, parseIalAttributes, findLiveBlocksByEventId } from "./types";

export function createSiyuanDiaryTransport(plugin?: { data?: Record<string, unknown> }): SiyuanDiaryTransport {
    return {
        appendBlock: (parentID, data, dataType) =>
            dataType === "dom"
                ? appendBlockDom(parentID, data)
                : assertBlockAcceptsWrite(parentID).then(() =>
                      import("../siyuan-transport").then((m) =>
                          m.post<any>("/api/block/appendBlock", { dataType: "markdown", parentID, data }, { retries: 0 }),
                      ),
                  ),
        insertBlock: (previousID, data, dataType, parentID) =>
            assertBlockAcceptsWrite(parentID || previousID).then(() =>
                import("../siyuan-transport").then((m) =>
                    m.post<any>(
                        "/api/block/insertBlock",
                        {
                            dataType: dataType === "dom" ? "dom" : "markdown",
                            previousID,
                            ...(parentID ? { parentID } : {}),
                            data,
                        },
                        { retries: 0 },
                    ),
                ),
            ),
        getChildBlocks: (id) =>
            import("../siyuan-transport").then((m) =>
                m.post<any>("/api/block/getChildBlocks", { id }, { retries: 0 }).then((d) => (Array.isArray(d) ? d : [])),
            ),
        updateBlock: (id, data) => updateBlockDom(id, data),
        deleteBlock: (id) => deleteBlock(id),
        getBlockDOM: (id) => getBlockDOM(id),
        getBlockAttrs: (id) => getBlockAttrs(id),
        setBlockAttrs: (id, attrs) => setBlockAttrs(id, attrs),
        sql: (stmt) => sql(stmt),
        getFileText: async (filePath) => {
            // B4：读取前主动清 this.data[key]，规避思源删除/同步后内存旧值
            if (plugin?.data) {
                const base = filePath.split("/").pop();
                if (base) delete plugin.data[base];
                const rel = filePath.replace(`${HOME_STORAGE_PREFIX}/`, "");
                delete plugin.data[rel];
            }
            return getFileText(filePath);
        },
        putFile: (filePath, contentString) => putFileText(filePath, contentString),
        readDir: (dirPath) =>
            import("../siyuan-transport").then((m) =>
                m.post<any>("/api/file/readDir", { path: dirPath }, { retries: 0 }).then((d) => (Array.isArray(d) ? d : [])),
            ),
        removeFile: (filePath) =>
            import("../siyuan-transport").then((m) =>
                m.post<any>("/api/file/removeFile", { path: filePath }, { retries: 0 }),
            ),
    };
}

function buildDiaryZonePostFn(transport: SiyuanDiaryTransport) {
    return async (endpoint: string, payload: Record<string, unknown>): Promise<{ code: number; msg?: string; data?: any }> => {
        try {
            if (endpoint === "/api/block/getChildBlocks") {
                const data = transport.getChildBlocks ? await transport.getChildBlocks(String(payload.id || "")) : [];
                return { code: 0, data };
            }
            if (endpoint === "/api/query/sql" /* redline-ignore: naked-sql-query */) {
                const data = await transport.sql(String(payload.stmt || ""));
                return { code: 0, data };
            }
            if (endpoint === "/api/block/getBlockDOM") {
                const data = await transport.getBlockDOM(String(payload.id || ""));
                return { code: 0, data };
            }
            if (endpoint === "/api/attr/getBlockAttrs") {
                const data = await transport.getBlockAttrs(String(payload.id || ""));
                return { code: 0, data };
            }
            if (endpoint === "/api/attr/setBlockAttrs") {
                await transport.setBlockAttrs(String(payload.id || ""), (payload.attrs || {}) as Record<string, string | null>);
                return { code: 0, data: null };
            }
            if (endpoint === "/api/block/appendBlock") {
                const raw = await transport.appendBlock(
                    String(payload.parentID || ""),
                    String(payload.data || ""),
                    payload.dataType === "dom" ? "dom" : "markdown",
                );
                const data = typeof raw === "string" && raw ? [{ doOperations: [{ id: raw }] }] : raw;
                return { code: 0, data };
            }
            return { code: -1, msg: `unsupported endpoint ${endpoint}` };
        } catch (err) {
            // 宿主只读拦截必须原样抛出，不能被包装成 code -1 丢失 blocked 语义。
            if (isHostReadOnlyWriteBlocked(err)) throw err;
            return { code: -1, msg: err instanceof Error ? err.message : String(err) };
        }
    };
}

async function listDiaryZoneChildren(
    transport: SiyuanDiaryTransport,
    docId: string,
    zoneHeadingId: string,
    headingLevel: number,
): Promise<Array<{ id: string; type?: string; subType?: string; subtype?: string; content?: string; markdown?: string; ial?: string }>> {
    if (typeof transport.getChildBlocks !== "function") return [];
    const children = (await transport.getChildBlocks(docId)) || [];
    const zoneIdx = children.findIndex((c) => c?.id === zoneHeadingId);
    if (zoneIdx < 0) return [];
    const inZone: Array<{ id: string; type?: string; subType?: string; subtype?: string; content?: string; markdown?: string; ial?: string }> = [];
    for (let i = zoneIdx + 1; i < children.length; i++) {
        const ch = children[i];
        if (!ch) continue;
        const sub = String(ch.subType || ch.subtype || "");
        if (ch.type === "h" || /^h[1-6]$/i.test(sub)) {
            const m = sub.match(/^h([1-6])$/i);
            const lvl = m ? Number(m[1]) : 6;
            if (lvl <= headingLevel) break;
        }
        inZone.push(ch);
    }
    return inZone;
}

async function findConfirmedBlockInDiaryZone(
    transport: SiyuanDiaryTransport,
    docId: string,
    zone: { zoneHeadingId: string; headingLevel: number },
    opts: { receiptId?: string; blockId?: string; eventId?: string },
): Promise<{ confirmed: boolean; zoneChildId?: string; matchedBlockId?: string }> {
    const zoneChildren = await listDiaryZoneChildren(transport, docId, zone.zoneHeadingId, zone.headingLevel);
    if (zoneChildren.length === 0) return { confirmed: false };
    const zoneIds = new Set(zoneChildren.map((c) => String(c.id || "")).filter(Boolean));

    if (opts.receiptId) {
        if (zoneIds.has(opts.receiptId)) {
            return { confirmed: true, zoneChildId: opts.receiptId, matchedBlockId: opts.blockId || opts.receiptId };
        }
        return { confirmed: false };
    }

    for (const ch of zoneChildren) {
        const chId = String(ch.id || "");
        if (!chId) continue;
        if (opts.blockId && chId === opts.blockId) {
            return { confirmed: true, zoneChildId: chId, matchedBlockId: chId };
        }
        if (opts.eventId) {
            const ialAttrs = parseIalAttributes(ch.ial);
            if (ialAttrs["custom-lv-event-id"] === opts.eventId) {
                return { confirmed: true, zoneChildId: chId, matchedBlockId: chId };
            }
        }
    }

    // 真实 SiYuan 内核下 NodeList 包裹 NodeListItem：检查列表子块或父块是否在折叠区内
    if (opts.blockId) {
        const liveDom = await transport.getBlockDOM(opts.blockId).catch(() => null);
        if (liveDom && liveDom.id === opts.blockId) {
            const rows = await transport
                .sql(`SELECT id, parent_id, root_id FROM blocks WHERE id = '${escapeSqlLiteral(opts.blockId)}' LIMIT 1`)
                .catch(() => []);
            const parentId = rows?.[0]?.parent_id ? String(rows[0].parent_id) : "";
            if (parentId && zoneIds.has(parentId)) {
                return { confirmed: true, zoneChildId: parentId, matchedBlockId: opts.blockId };
            }
            const reversedChildren = [...zoneChildren].reverse();
            const childDoms = await mapConcurrent(
                reversedChildren,
                async (child) => {
                    const chId = String(child.id || "");
                    if (!chId) return null;
                    const chDom = await transport.getBlockDOM(chId).catch(() => null);
                    return { chId, chDom };
                },
                4,
            );
            for (const entry of childDoms) {
                if (entry?.chDom?.dom && entry.chDom.dom.includes(`data-node-id="${opts.blockId}"`)) {
                    return { confirmed: true, zoneChildId: entry.chId, matchedBlockId: opts.blockId };
                }
            }
        }
    }

    if (opts.eventId) {
        const liveByEvent = await findLiveBlocksByEventId(transport, opts.eventId).catch(() => []);
        if (liveByEvent.length > 0) {
            const reversedChildren = [...zoneChildren].reverse();
            const [parentChecks, childDoms] = await Promise.all([
                mapConcurrent(
                    liveByEvent,
                    async (row) => {
                        if (zoneIds.has(row.id)) return { row, parentId: "" };
                        const rows = await transport
                            .sql(`SELECT parent_id FROM blocks WHERE id = '${escapeSqlLiteral(row.id)}' LIMIT 1`)
                            .catch(() => []);
                        return { row, parentId: rows?.[0]?.parent_id ? String(rows[0].parent_id) : "" };
                    },
                    4,
                ),
                mapConcurrent(
                    reversedChildren,
                    async (child) => {
                        const chId = String(child.id || "");
                        if (!chId) return null;
                        const chDom = await transport.getBlockDOM(chId).catch(() => null);
                        return { chId, chDom };
                    },
                    4,
                ),
            ]);
            for (const { row, parentId } of parentChecks) {
                if (zoneIds.has(row.id)) {
                    return { confirmed: true, zoneChildId: row.id, matchedBlockId: row.id };
                }
                if (parentId && zoneIds.has(parentId)) {
                    return { confirmed: true, zoneChildId: parentId, matchedBlockId: row.id };
                }
                for (const entry of childDoms) {
                    if (entry?.chDom?.dom && (entry.chDom.dom.includes(`data-node-id="${row.id}"`) || entry.chDom.dom.includes(`custom-lv-event-id="${opts.eventId}"`))) {
                        return { confirmed: true, zoneChildId: entry.chId, matchedBlockId: row.id };
                    }
                }
            }
        }
    }

    return { confirmed: false };
}

export async function appendDomInDiaryZone(
    transport: SiyuanDiaryTransport,
    docId: string,
    dom: string,
    useDiaryZone = true,
    meta?: { blockId?: string; eventId?: string },
): Promise<{ txRes?: AppendTransactionResult[]; zoneHeadingId?: string }> {
    if (!useDiaryZone) {
        const txRes = (await transport.appendBlock(docId, dom, "dom")) as AppendTransactionResult[] | undefined;
        return { txRes, zoneHeadingId: undefined };
    }

    // 极简内存单测传输层未实现 insertBlock/getChildBlocks 时保留传统路径
    if (typeof transport.insertBlock !== "function" || typeof transport.getChildBlocks !== "function") {
        const txRes = (await transport.appendBlock(docId, dom, "dom")) as AppendTransactionResult[] | undefined;
        return { txRes, zoneHeadingId: undefined };
    }

    const targetBlockId =
        meta?.blockId ||
        dom.match(/data-node-id="([^"]+)"[^>]*data-type="(?:NodeParagraph|NodeListItem)"/i)?.[1] ||
        dom.match(/data-type="(?:NodeParagraph|NodeListItem)"[^>]*data-node-id="([^"]+)"/i)?.[1] ||
        dom.match(/data-node-id="([^"]+)"/i)?.[1];
    const targetEventId = meta?.eventId || dom.match(/custom-lv-event-id="([^"]*)"/)?.[1];

    const zone = await ensureXiaolvDiaryZone(docId, { postFn: buildDiaryZonePostFn(transport) });
    const zoneHeadingId = zone.zoneHeadingId;

    // 幂等预检：若该事件/块已确认落于折叠区内（如上次重试回执丢失），直接复用，严禁双写
    if (targetEventId || targetBlockId) {
        const existingInZone = await findConfirmedBlockInDiaryZone(transport, docId, zone, {
            blockId: targetBlockId,
            eventId: targetEventId,
        });
        if (existingInZone.confirmed && existingInZone.zoneChildId) {
            return {
                txRes: [{ doOperations: [{ id: existingInZone.zoneChildId, data: dom }] }],
                zoneHeadingId,
            };
        }
    }

    let inserted: unknown;
    let insertErr: unknown = null;
    try {
        inserted = await transport.insertBlock(zone.anchorBlockId, dom, "dom", docId);
    } catch (err) {
        // 宿主只读拦截必须原样抛出，避免被包装成回执校验失败而丢失 blocked 语义。
        if (isHostReadOnlyWriteBlocked(err)) throw err;
        insertErr = err;
    }

    if (!insertErr && inserted && typeof inserted === "object" && !Array.isArray(inserted)) {
        const code = (inserted as { code?: unknown }).code;
        if (typeof code === "number" && code !== 0) {
            insertErr = new DiaryReadbackVerificationError(
                `insertBlock into diary zone ${zoneHeadingId} rejected with code=${code}`,
            );
        }
    }

    const firstOp = Array.isArray(inserted) ? (inserted as AppendTransactionResult[])[0]?.doOperations?.[0] : undefined;
    const receiptId = firstOp?.id ? String(firstOp.id) : undefined;

    if (!insertErr && receiptId) {
        const verified = await findConfirmedBlockInDiaryZone(transport, docId, zone, {
            receiptId,
            blockId: targetBlockId,
            eventId: targetEventId,
        });
        if (verified.confirmed) {
            return {
                txRes: inserted as AppendTransactionResult[],
                zoneHeadingId,
            };
        }
        throw new DiaryReadbackVerificationError(
            `insertBlock returned ${receiptId}, but block is not inside diary zone ${zoneHeadingId} of ${docId}; refusing root fallback`,
        );
    }

    // 回执缺 ID 或异常不明时先核对是否已实际落入折叠区内（防双写）；无法确认则显式失败抛出，绝不回落根末尾 appendBlock
    const recovered = await findConfirmedBlockInDiaryZone(transport, docId, zone, {
        blockId: targetBlockId,
        eventId: targetEventId,
    });
    if (recovered.confirmed && recovered.zoneChildId) {
        return {
            txRes: [{ doOperations: [{ id: recovered.zoneChildId, data: dom }] }],
            zoneHeadingId,
        };
    }

    const reason = insertErr instanceof Error
        ? insertErr.message
        : receiptId
          ? `unconfirmed zone placement for ${receiptId}`
          : "insertBlock receipt missing block ID and block not found in diary zone";
    throw new DiaryReadbackVerificationError(
        `Diary zone insert failed/unconfirmed in ${docId} (zone=${zoneHeadingId}): ${reason}; refusing root appendBlock fallback`,
    );
}

export async function writeDiaryEnvelopeDom(
    transport: SiyuanDiaryTransport,
    params: {
        docId: string;
        blockId: string;
        text: string;
        attrs: Record<string, string>;
        useDiaryZone?: boolean;
    },
): Promise<{ blockId: string; listBlockId: string | null; verifiedAttrs: Record<string, string>; zoneHeadingId?: string }> {
    const validAttrs = validateCustomAttrs(params.attrs);
    const dom = buildDiaryListDom({
        blockId: params.blockId,
        text: params.text,
        attrs: validAttrs,
    });
    const { txRes, zoneHeadingId } = await appendDomInDiaryZone(
        transport,
        params.docId,
        dom,
        params.useDiaryZone !== false,
        { blockId: params.blockId, eventId: validAttrs["custom-lv-event-id"] },
    );
    const firstOp = Array.isArray(txRes) ? txRes?.[0]?.doOperations?.[0] : undefined;
    const listBlockId = firstOp?.id || null;
    const itemBlockId = extractListItemIdFromOpData(firstOp) || params.blockId;

    // 必须走实时 .sy getBlockDOM 验证存活性（getBlockAttrs 对已删块不报错！）
    const liveDom = await transport.getBlockDOM(itemBlockId);
    if (!liveDom || liveDom.id !== itemBlockId) {
        throw new DiaryReadbackVerificationError(`Live getBlockDOM missing for ${itemBlockId}`);
    }
    const actualAttrs = (await transport.getBlockAttrs(itemBlockId)) || {};
    for (const [k, v] of Object.entries(validAttrs)) {
        if (actualAttrs[k] !== v) {
            throw new DiaryReadbackVerificationError(
                `Attribute mismatch on ${itemBlockId} for ${k}: expected="${v}", actual="${actualAttrs[k] ?? ""}"`,
            );
        }
    }
    return { blockId: itemBlockId, listBlockId, verifiedAttrs: actualAttrs, zoneHeadingId };
}

export async function recoverTwoStepIntent(
    transport: SiyuanDiaryTransport,
    intent: TwoStepIntentRecord,
    pendingConfirmQueue: PendingConfirmItem[],
): Promise<{
    status: "already_settled" | "recovered" | "fail_closed_queued";
    blockId: string | null;
}> {
    if (intent.settled) {
        return { status: "already_settled", blockId: intent.committedBlockId };
    }
    if (!intent.committedBlockId) {
        pendingConfirmQueue.push({
            eventId: intent.eventId,
            expectedDocId: intent.expectedDocId,
            reason: "missing_committed_block_id_fail_closed",
            committedBlockId: null,
        });
        return { status: "fail_closed_queued", blockId: null };
    }

    const validAttrs = validateCustomAttrs(intent.attrs);
    let liveDom: BlockDomResult | null = null;
    try {
        liveDom = await transport.getBlockDOM(intent.committedBlockId);
    } catch {
        liveDom = null;
    }
    if (!liveDom || liveDom.id !== intent.committedBlockId) {
        pendingConfirmQueue.push({
            eventId: intent.eventId,
            expectedDocId: intent.expectedDocId,
            reason: "committed_block_not_found_in_live_sy_fail_closed",
            committedBlockId: intent.committedBlockId,
        });
        return { status: "fail_closed_queued", blockId: null };
    }

    await transport.setBlockAttrs(intent.committedBlockId, validAttrs);
    intent.settled = true;
    return { status: "recovered", blockId: intent.committedBlockId };
}
