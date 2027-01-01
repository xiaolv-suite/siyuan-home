// T-W3-06：diary-envelope 五域拆解（events 域）。所有导出由 ../diary-envelope.ts 统一 re-export。
import { setBlockAttrs, sql, newSiYuanId, listNotebooks, createDocWithMd, post, hasCustomTransport, getTransportScope, isWriteResultUnknown, KernelError, assertHostWritable, type NotebookInfo } from "../siyuan";
import { findTodayDailyNoteProbe, findOrCreateTodayDailyNoteDocId, withDailyNoteLock } from "@/libs/lv-notice-kit";
import { isRegisteredEcosystemNotebook } from "../ecosystem-notebooks";
import { recordSyncReconcileFailure } from "../sync-reconcile-diagnostics";
import { localDateKey } from "../hub/rule";
import { HOME_STORAGE_PREFIX, DiaryShardWriteError, SiyuanDiaryTransport, ShardEventRecord, sha256Hex, escapeSqlLiteral, extractLiveTextFromDom, parseIalAttributes, queryBlocksByAttrKeyset } from "./types";
import { createSiyuanDiaryTransport, writeDiaryEnvelopeDom } from "./transport";
import { getWriteShardMonth, isHighRiskShardRecord, flushAllShardQueues, enqueueShardRecord, commitAppliedRevisionsToReconcileState } from "./outbox";
import { buildRecordAttrs } from "./reconcile";

export function getOrCreateDeviceId(): string {
    const KEY = "lv_home_device_id_v1";
    try {
        if (typeof localStorage !== "undefined") {
            const existing = localStorage.getItem(KEY);
            if (existing && /^[a-z0-9_-]{4,}$/i.test(existing)) return existing;
            const created = `dev-${newSiYuanId().slice(-7)}`;
            localStorage.setItem(KEY, created);
            return created;
        }
    } catch { /* ignore */ }
    return "dev-local";
}

function isValidIsoDate(value: string): boolean {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!m) return false;
    const yyyy = Number(m[1]);
    const mm = Number(m[2]);
    const dd = Number(m[3]);
    const d = new Date(yyyy, mm - 1, dd);
    return d.getFullYear() === yyyy && d.getMonth() + 1 === mm && d.getDate() === dd;
}

const STRICT_HISTORY_GO_LAYOUT_RE = /^(?:2006|01|02|1|2|[-_./ \u4e00-\u9fff])+$/;

const STRICT_HISTORY_SPRIG_DATE_RE = /^now\s*\|\s*date\s*(?:"([^"]*)"|'([^']*)')$/;

function expandHistoryDailyNoteSavePath(pathTemplate: string, bizDate: string): string | null {
    const raw = String(pathTemplate || "").trim();
    if (!raw || !isValidIsoDate(bizDate)) return null;
    const [yyyy, mm, dd] = bizDate.split("-");
    let hasUnsupportedSyntax = false;
    const rendered = raw.replace(/\{\{([\s\S]*?)\}\}/g, (_all: string, expr: string): string => {
        const trimmedExpr = expr.trim();
        const sprigMatch = trimmedExpr.match(STRICT_HISTORY_SPRIG_DATE_RE);
        const layout = sprigMatch ? (sprigMatch[1] ?? sprigMatch[2] ?? "") : "";
        if (
            !sprigMatch
            || !layout
            || !STRICT_HISTORY_GO_LAYOUT_RE.test(layout)
            || !/(?:2006|01|02|1|2)/.test(layout)
            || /_2/.test(layout)
        ) {
            hasUnsupportedSyntax = true;
            return "";
        }
        return layout.replace(/2006|01|02|1|2/g, (tok: string): string => {
            if (tok === "2006") return yyyy;
            if (tok === "01") return mm;
            if (tok === "02") return dd;
            if (tok === "1") return String(Number(mm));
            if (tok === "2") return String(Number(dd));
            return tok;
        });
    });
    if (hasUnsupportedSyntax || rendered.includes("{") || rendered.includes("}")) {
        return null;
    }
    const collapsed = rendered
        .trim()
        .replace(/\\+/g, "/")
        .replace(/\/+/g, "/")
        .replace(/\/+$/, "");
    if (!collapsed) return null;
    const normalized = collapsed.startsWith("/") ? collapsed : `/${collapsed}`;
    return normalized === "/" ? null : normalized;
}

function isCompatibleHistoryDailyRow(
    row: { id?: string; hpath?: string; ial?: string } | undefined,
    targetDateKey: string,
    targetYmd: string,
): boolean {
    if (!row) return true;
    const ial = String(row.ial ?? "");
    const ialMatches = [...ial.matchAll(/custom-dailynote-(\d{8})/g)];
    if (ialMatches.some((m) => m[1] !== targetYmd)) return false;
    const hpath = String(row.hpath ?? "");
    if (/[（(]冲突|\(Conflicted|conflict/i.test(hpath)) return false;
    const dateTail = hpath.match(/(\d{4}-\d{2}-\d{2})(?:\.[^/]+)?$/);
    if (dateTail && dateTail[1] !== targetDateKey) return false;
    return true;
}

export async function resolveTargetDailyNoteDoc(
    bizDate: string,
    options?: {
        createHistoryDiaryDoc?: boolean;
        transport?: Pick<SiyuanDiaryTransport, "sql">;
        knownEcosystemNotebookIds?: ReadonlySet<string>;
    },
): Promise<{ docId: string; isBackdateToToday: boolean }> {
    if (!isValidIsoDate(bizDate)) {
        throw new Error(`非法业务日期格式: ${String(bizDate)}`);
    }
    const today = localDateKey();
    const targetYmd = bizDate.replace(/-/g, "");
    const sqlFn = options?.transport?.sql ?? ((stmt: string) => sql(stmt));
    let notebooks: NotebookInfo[];
    try {
        notebooks = await listNotebooks();
    } catch (err: any) {
        if (options?.transport && !hasCustomTransport() && err?.code === "ERR_PACKAGE_PATH_NOT_EXPORTED") {
            notebooks = [];
        } else {
            throw err;
        }
    }
    if (!Array.isArray(notebooks)) {
        throw new Error("获取思源笔记本列表失败");
    }
    const openNotebookIds = new Set(notebooks.filter((nb) => !nb.closed).map((nb) => nb.id));
    const nonPluginOpenIds = new Set(
        notebooks.filter((nb) => !nb.closed && !isRegisteredEcosystemNotebook(nb, options?.knownEcosystemNotebookIds)).map((nb) => nb.id),
    );
    const hasNbCatalog = notebooks.length > 0;
    const pickDiaryDocFromRows = (rows: unknown): string => {
        if (!Array.isArray(rows) || rows.length === 0) return "";
        const validRows = rows.filter((r: any) => {
            if (!r?.id) return false;
            if (!hasNbCatalog || !r.box) return true;
            return openNotebookIds.has(String(r.box));
        });
        if (validRows.length === 0) return "";
        const preferred = validRows.find((r: any) => !hasNbCatalog || !r.box || nonPluginOpenIds.has(String(r.box)));
        return String((preferred ?? validRows[0]).id);
    };

    // 先查目标日期是否已有思源日记（排除已关闭笔记本，按创建时间升序稳定选择；SQL 失败严格 fail-closed）
    const existingRows = await sqlFn(
        `SELECT DISTINCT b.id, b.root_id, b.box FROM attributes a JOIN blocks b ON b.id = a.block_id WHERE a.name = 'custom-dailynote-${escapeSqlLiteral(targetYmd)}' AND b.type='d' ORDER BY b.created ASC, b.id ASC LIMIT 64`,
    );
    if (!Array.isArray(existingRows)) {
        throw new Error("查询目标日期日记失败");
    }
    const picked = pickDiaryDocFromRows(existingRows);
    if (picked) {
        return { docId: picked, isBackdateToToday: false };
    }

    if (bizDate !== today && options?.createHistoryDiaryDoc) {
        let localDailyNbId = "";
        try {
            const w = typeof window !== "undefined" ? (window as any) : undefined;
            const rawLocal = w?.siyuan?.storage?.["local-dailynoteid"];
            if (typeof rawLocal === "string") localDailyNbId = rawLocal.trim();
        } catch { /* ignore */ }

        const openNb =
            (localDailyNbId ? notebooks.find((nb) => nb.id === localDailyNbId && !nb.closed && !isRegisteredEcosystemNotebook(nb, options?.knownEcosystemNotebookIds)) : undefined) ||
            notebooks.find((nb) => !nb.closed && !isRegisteredEcosystemNotebook(nb, options?.knownEcosystemNotebookIds)) ||
            notebooks.find((nb) => !nb.closed);
        if (!openNb) {
            throw new Error("未找到可用开放笔记本，无法创建历史日记");
        }

        const createdDocId = await withDailyNoteLock(`lvhome:history:${openNb.id}:${bizDate}`, async () => {
            const reRows = await sqlFn(
                `SELECT DISTINCT b.id, b.box FROM attributes a JOIN blocks b ON b.id = a.block_id WHERE a.name = 'custom-dailynote-${escapeSqlLiteral(targetYmd)}' AND b.type='d' AND b.box='${escapeSqlLiteral(openNb.id)}' ORDER BY b.created ASC, b.id ASC LIMIT 64`,
            );
            if (!Array.isArray(reRows)) {
                throw new Error("历史日记回查返回异常结构");
            }
            const rePicked = pickDiaryDocFromRows(reRows);
            if (rePicked) return rePicked;

            const confRes = await post<{ conf?: { dailyNoteSavePath?: unknown }; dailyNoteSavePath?: unknown }>(
                "/api/notebook/getNotebookConf",
                { notebook: openNb.id },
                { retries: 0 },
            );
            const rawTpl = String(confRes?.conf?.dailyNoteSavePath ?? confRes?.dailyNoteSavePath ?? "").trim();
            const targetHPath = expandHistoryDailyNoteSavePath(rawTpl, bizDate);
            if (!targetHPath) {
                throw new Error(`无法安全解析笔记本 ${openNb.id} 的 dailyNoteSavePath 模板`);
            }

            const checkExistingInNotebook = async (): Promise<string> => {
                const hpathRes = await post<unknown>(
                    "/api/filetree/getIDsByHPath",
                    { notebook: openNb.id, path: targetHPath },
                    { retries: 0 },
                );
                if (!Array.isArray(hpathRes) || hpathRes.some((id) => typeof id !== "string" || !id.trim())) {
                    throw new Error("getIDsByHPath 返回异常结构");
                }
                if (hpathRes.length > 0) {
                    const candidateId = String(hpathRes[0]).trim();
                    const verifyRows = await sqlFn(
                        `SELECT id, hpath, ial FROM blocks WHERE id='${escapeSqlLiteral(candidateId)}' LIMIT 1`,
                    );
                    if (!Array.isArray(verifyRows)) {
                        throw new Error("历史日记校验查询失败");
                    }
                    if (verifyRows[0] && !isCompatibleHistoryDailyRow(verifyRows[0], bizDate, targetYmd)) {
                        throw new Error(`历史日记路径 ${targetHPath} 已被其他日期占用`);
                    }
                    await setBlockAttrs(candidateId, { [`custom-dailynote-${targetYmd}`]: targetYmd }).catch(() => undefined);
                    return candidateId;
                }
                const byAttrRows = await sqlFn(
                    `SELECT DISTINCT b.id, b.box FROM attributes a JOIN blocks b ON b.id = a.block_id WHERE a.name = 'custom-dailynote-${escapeSqlLiteral(targetYmd)}' AND b.type='d' AND b.box='${escapeSqlLiteral(openNb.id)}' ORDER BY b.created ASC, b.id ASC LIMIT 64`,
                );
                if (!Array.isArray(byAttrRows)) {
                    throw new Error("历史日记属性回查失败");
                }
                return pickDiaryDocFromRows(byAttrRows);
            };

            const existingByPath = await checkExistingInNotebook();
            if (existingByPath) return existingByPath;

            try {
                const docId = await createDocWithMd(openNb.id, targetHPath, `# ${bizDate}`, { retries: 0 });
                await setBlockAttrs(docId, { [`custom-dailynote-${targetYmd}`]: targetYmd }).catch(() => undefined);
                return docId;
            } catch (err) {
                // 写结果未知/异常后先在同本只读回查，确认已落盘则直接复用，防止重放双建
                const recovered = await checkExistingInNotebook().catch(() => "");
                if (recovered) return recovered;
                if (isWriteResultUnknown(err)) {
                    throw new Error(`历史日记创建结果未知且回查未命中 (${targetHPath})`);
                }
                throw err;
            }
        });

        return { docId: createdDocId, isBackdateToToday: false };
    }

    // 写入默认当日日记：统一委托 lv-notice-kit 三态探针与单飞建档，严禁绕过或宽正则兜底
    if (hasNbCatalog && openNotebookIds.size === 0) {
        throw new Error("工作区无可用开放笔记本，无法定位或创建思源默认当日日记");
    }

    let localTodayNb = "";
    try {
        const w = typeof window !== "undefined" ? (window as any) : undefined;
        const rawLocal = w?.siyuan?.storage?.["local-dailynoteid"];
        if (typeof rawLocal === "string") localTodayNb = rawLocal.trim();
    } catch { /* ignore */ }

    const preferredTodayNb = hasNbCatalog
        ? (
            (localTodayNb && nonPluginOpenIds.has(localTodayNb) ? localTodayNb : "") ||
            notebooks.find((nb) => !nb.closed && !isRegisteredEcosystemNotebook(nb, options?.knownEcosystemNotebookIds))?.id ||
            ""
        )
        : "";

    const kitPostFn = async (endpoint: string, payload: Record<string, unknown>) => {
        if (endpoint === "/api/query/sql" /* redline-ignore: naked-sql-query */ && options?.transport?.sql) {
            try {
                const rows = await options.transport.sql(String(payload?.stmt ?? ""));
                return { code: 0, data: rows };
            } catch (err) {
                return { code: -1, msg: err instanceof Error ? err.message : String(err) };
            }
        }
        try {
            const data = await post(endpoint, payload, { retries: 0 });
            return { code: 0, data };
        } catch (err) {
            return {
                code: err instanceof KernelError ? err.code : -1,
                msg: err instanceof Error ? err.message : String(err),
            };
        }
    };

    const cacheScope = options?.transport ?? getTransportScope();
    const probe = await findTodayDailyNoteProbe(preferredTodayNb || undefined, {
        postFn: kitPostFn,
        strictSprig: true,
        skipNormalize: true,
        cacheScope,
    });

    let todayDocId = "";
    if (probe.status === "found") {
        const liveCheck = await sqlFn(
            `SELECT id, box FROM blocks WHERE id = '${escapeSqlLiteral(probe.docId)}' AND type='d' LIMIT 1`,
        );
        if (!Array.isArray(liveCheck)) {
            throw new Error("核验当日日记存活性失败");
        }
        if (liveCheck.length === 0 || !liveCheck[0]?.id) {
            throw new Error("探针命中的当日日记已不存在，已中止写入");
        }
        const box = String(liveCheck[0].box ?? "");
        if (hasNbCatalog && box && (!openNotebookIds.has(box) || isRegisteredEcosystemNotebook({ id: box }, options?.knownEcosystemNotebookIds))) {
            throw new Error("探针命中的当日日记位于已关闭或生态专属笔记本，已中止写入");
        }
        todayDocId = String(liveCheck[0].id);
    } else if (probe.status === "confirmed-missing") {
        if (hasNbCatalog && !preferredTodayNb) {
            throw new Error("未找到可用的非生态开放日记本，拒绝创建当日日记");
        }
        todayDocId = (await findOrCreateTodayDailyNoteDocId(preferredTodayNb || undefined, {
            postFn: kitPostFn,
            strictSprig: true,
            skipNormalize: true,
            cacheScope,
        })) || "";
    } else {
        throw new Error(`当日日记探测状态未知 (${probe.reason})，已中止写入`);
    }

    if (!todayDocId) {
        throw new Error("无法定位或创建思源默认当日日记");
    }

    return {
        docId: todayDocId,
        isBackdateToToday: bizDate !== today,
    };
}

export interface RecordDiaryEventInput {
    module: string;
    action: string;
    target: string;
    avId?: string;
    bizDate: string;
    recordedAt?: string;
    text: string;
    amount?: string | number;
    quantity?: string | number;
    odometer?: string | number;
    eventId?: string;
    blockId?: string;
    createHistoryDiaryDoc?: boolean;
    extraAttrs?: Record<string, string>;
    transport?: SiyuanDiaryTransport;
    coalesce?: boolean;
    immediate?: boolean;
}

export async function recordHighFrequencyDiaryEvent(
    plugin: any,
    input: RecordDiaryEventInput,
): Promise<{
    eventId: string;
    blockId: string;
    docId: string;
    shardPath: string;
    bizDate: string;
    recordedAt: string;
}> {
    const transport = input.transport ?? createSiyuanDiaryTransport(plugin);
    assertHostWritable("/api/block/insertBlock");
    const recordedAt = input.recordedAt || new Date().toISOString();
    const bizDate = input.bizDate || localDateKey();
    const eventId = input.eventId || `evt-${newSiYuanId()}`;
    const blockId = input.blockId || newSiYuanId();

    const { docId, isBackdateToToday } = await resolveTargetDailyNoteDoc(bizDate, {
        createHistoryDiaryDoc: input.createHistoryDiaryDoc,
        transport,
    });

    const finalText = isBackdateToToday && !input.text.includes(`[补记 ${bizDate}]`)
        ? `[补记 ${bizDate}] ${input.text}`
        : input.text;

    const extraAttrs: Record<string, string> = { ...(input.extraAttrs ?? {}) };
    if (input.quantity !== undefined && input.quantity !== "") extraAttrs["custom-lv-quantity"] = String(input.quantity);
    if (input.odometer !== undefined && input.odometer !== "") extraAttrs["custom-lv-odometer"] = String(input.odometer);

    const amountStr = input.amount !== undefined && input.amount !== "" ? String(input.amount) : undefined;
    const attrs = buildRecordAttrs({
        eventId,
        revision: 1,
        module: input.module,
        action: input.action,
        target: input.target,
        avId: input.avId,
        bizDate,
        recordedAt,
        updatedAt: recordedAt,
        amount: amountStr,
        extraAttrs,
    });

    const writeRes = await writeDiaryEnvelopeDom(transport, {
        docId,
        blockId,
        text: finalText,
        attrs,
    });

    const deviceId = getOrCreateDeviceId();
    const textHash = sha256Hex(finalText.trim());
    const shardMonth = getWriteShardMonth(recordedAt);
    const shardPath = `${HOME_STORAGE_PREFIX}/events/${deviceId}-${shardMonth}.json`;
    const shardRecord: Omit<ShardEventRecord, "seq"> = {
        eventId,
        revision: 1,
        op: "upsert",
        bizDate,
        recordedAt,
        updatedAt: recordedAt,
        module: input.module,
        action: input.action,
        target: input.target,
        avId: input.avId,
        amount: amountStr,
        blockId: writeRes.blockId,
        managedText: finalText,
        managedTextHash: textHash,
        extraAttrs,
    };

    const shouldCoalesce =
        input.coalesce === true ||
        (input.coalesce === undefined && !input.transport && !hasCustomTransport() && typeof window !== "undefined");

    if (shouldCoalesce && !input.immediate && !isHighRiskShardRecord(shardRecord)) {
        void enqueueShardRecord(transport, HOME_STORAGE_PREFIX, deviceId, shardRecord)
            .then(async () => {
                await commitAppliedRevisionsToReconcileState(transport, HOME_STORAGE_PREFIX, [
                    { deviceId, record: shardRecord },
                ]).catch((err) => {
                    recordSyncReconcileFailure("diary.record-hf.commit-applied", err, { eventId, deviceId, shardMonth });
                });
            })
            .catch((err) => {
                console.warn("[LvHome] 写月分片合并防抖落盘失败（已转存 Durable Outbox，未提交 appliedRevisions）:", err);
            });
    } else {
        try {
            await enqueueShardRecord(transport, HOME_STORAGE_PREFIX, deviceId, shardRecord, { immediate: true });
        } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            throw new DiaryShardWriteError(`日记事件分片写入失败：${msg}`, {
                blockId: writeRes.blockId,
                eventId,
                docId,
                op: "upsert",
                cause: err,
            });
        }
        await commitAppliedRevisionsToReconcileState(transport, HOME_STORAGE_PREFIX, [
            { deviceId, record: shardRecord },
        ]).catch((err) => {
            recordSyncReconcileFailure("diary.record-hf.commit-applied", err, { eventId, deviceId, shardMonth });
        });
    }

    return {
        eventId,
        blockId: writeRes.blockId,
        docId,
        shardPath,
        bizDate,
        recordedAt,
    };
}

export async function deleteDiaryEventWithTombstone(
    plugin: any,
    params: {
        eventId: string;
        blockId: string;
        module: string;
        action: string;
        target: string;
        bizDate: string;
        prevRevision?: number;
        expectedText?: string;
        transport?: SiyuanDiaryTransport;
    },
): Promise<{ deleted: boolean; protectedByUserEdit: boolean }> {
    const transport = params.transport ?? createSiyuanDiaryTransport(plugin);
    assertHostWritable("/api/block/deleteBlock");
    const deviceId = getOrCreateDeviceId();
    const nowIso = new Date().toISOString();
    const liveDom = await transport.getBlockDOM(params.blockId).catch(() => null);
    const liveText = extractLiveTextFromDom(liveDom?.dom);
    const expectedHash = sha256Hex((params.expectedText ?? liveText).trim());

    try {
        await flushAllShardQueues();
        await enqueueShardRecord(transport, HOME_STORAGE_PREFIX, deviceId, {
            eventId: params.eventId,
            revision: (params.prevRevision ?? 1) + 1,
            op: "tombstone",
            bizDate: params.bizDate,
            recordedAt: nowIso,
            deletedAt: nowIso,
            updatedAt: nowIso,
            module: params.module,
            action: params.action,
            target: params.target,
            blockId: params.blockId,
            managedTextHash: expectedHash,
        }, { immediate: true, outboxOnFail: false });
    } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        throw new DiaryShardWriteError(`删除墓碑分片写入失败，已中止删块以防多端复活：${msg}`, {
            blockId: params.blockId,
            eventId: params.eventId,
            op: "tombstone",
            cause: err,
        });
    }

    if (!liveDom || liveDom.id !== params.blockId) {
        return { deleted: false, protectedByUserEdit: false };
    }
    if (params.expectedText && sha256Hex(liveText.trim()) !== sha256Hex(params.expectedText.trim())) {
        return { deleted: false, protectedByUserEdit: true };
    }
    await transport.deleteBlock(params.blockId);
    return { deleted: true, protectedByUserEdit: false };
}

export interface QueriedDiaryEvent {
    blockId: string;
    docId: string;
    content: string;
    eventId: string;
    module: string;
    action: string;
    target: string;
    avId?: string;
    bizDate: string;
    recordedAt?: string;
    amount?: number;
    sign: number;
    flowScope?: string;
    attrs: Record<string, string>;
}

export async function queryDiaryEventsFromSql(
    transport?: Pick<SiyuanDiaryTransport, "sql" | "getBlockDOM">,
    options?: { targetId?: string; moduleId?: string; verifyLiveDom?: boolean },
): Promise<QueriedDiaryEvent[]> {
    const t = transport ?? createSiyuanDiaryTransport();
    const rows = await queryBlocksByAttrKeyset(t, {
        attrName: options?.targetId ? "custom-lv-target" : "custom-lv-source",
        attrValue: options?.targetId ? options.targetId : "siyuan-home",
        pageSize: 100,
    });

    const results: QueriedDiaryEvent[] = [];
    for (const r of rows) {
        const blockId = String(r.id ?? "");
        const docId = String(r.root_id ?? "");
        if (!blockId) continue;

        const attrs = parseIalAttributes(String(r.ial ?? ""));
        if (attrs["custom-lv-source"] !== "siyuan-home") continue;
        if (attrs["custom-lv-type"] && attrs["custom-lv-type"] !== "event-log") continue;
        if (options?.moduleId && attrs["custom-lv-module"] !== options.moduleId) continue;

        let content = String(r.content ?? "");
        if (options?.verifyLiveDom) {
            try {
                const live = await t.getBlockDOM(blockId);
                if (!live || live.id !== blockId) continue;
                const liveTxt = extractLiveTextFromDom(live.dom);
                if (liveTxt) content = liveTxt;
            } catch {
                continue;
            }
        }

        const rawAmt = attrs["custom-lv-amount"];
        const parsedAmt = rawAmt !== undefined && rawAmt !== "" ? Number(rawAmt) : undefined;
        const sign = attrs["custom-lv-sign"] === "-1" ? -1 : 1;

        results.push({
            blockId,
            docId,
            content,
            eventId: attrs["custom-lv-event-id"] || blockId,
            module: attrs["custom-lv-module"] || "",
            action: attrs["custom-lv-action"] || "",
            target: attrs["custom-lv-target"] || "",
            avId: attrs["custom-lv-avid"] || undefined,
            bizDate: attrs["custom-lv-biz-date"] || "",
            recordedAt: attrs["custom-lv-recorded-at"] || undefined,
            amount: parsedAmt !== undefined && Number.isFinite(parsedAmt) ? parsedAmt : undefined,
            sign,
            flowScope: attrs["custom-lv-flow-scope"] || undefined,
            attrs,
        });
    }
    return results;
}
