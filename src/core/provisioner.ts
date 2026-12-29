/**
 * 建库器（provisioner）：模块启用 → 幂等创建台账文档与数据库。
 * 落点：专用笔记本（默认 "🏠 小驴管家"，可配）。幂等：已启用再启用 = 跳过；
 * 版本升级补列不删不改。文档/av ID 记入 settings.dbRefs（01 ADR-3/5/7）。
 *
 * Spike 定案后走真实建库路径（siyuan.ts）：div 插入 → createIfNotExist → 加列。
 * members 库是 relation 列（member 列）的目标，先建 members 再建其他模块。
 *
 * D07/D08（2026-10-02）：
 * - 笔记本登记值兼容 ID 与历史名称；ID 查不到不把 ID 当名称建新笔记本；
 *   笔记本被关闭 → openNotebook 恢复而非新建。
 * - dbRef 文档检查区分瞬态错误（网络/响应异常 → 记录后原样返回，不重建）
 *   与内核明确报错（文档不存在 → 重建路径）。
 * - 复用原库时补列续跑（缺列只增不改），成功后清除旧 provisionError；
 *   补登记路径尝试按 root_id 找回 av 块，找回即复用原库。
 */
import type { HomeSettings, DbRef } from "@/types";
import type { ModuleSchema } from "./schema";
import { errText } from "./settings";
import {
    listNotebooks, openNotebook, createDocWithMd, getHPathByID, sql,
    createAndBindAttributeView, AvBindingMismatchError, KernelError,
} from "./siyuan";
import {
    ensureNotebook,
    ledgerHPath,
    stableAvSeed,
    findLedgerDoc,
    findAvBlockRefInDoc,
    verifyAvRefBound,
    reconcileTornAvRef,
    type FoundLedgerDoc,
    type ProvisionResult,
    type ProvisionOptions,
    ensureColumns,
    isXiaoLvHubNotebookName,
    DEFAULT_HUB_ROOT_PATH,
    throwIfProvisionAborted,
    isProvisionAbortError,
} from "./provision-common";
import { invalidateSQLCache } from "./sql-coalescer";
import { createKeyedSingleFlight } from "./single-flight";

export * from "./provision-common";
export * from "./provision-adoption";

/**
 * H1a：模块级建库单飞锁。启动补库与「修复模块」等入口并发时共享同一次执行，
 * 防止同一模块同一秒重复创建 AV 或重复补列。锁键含模块与既有文档，不同模块互不阻塞。
 */
const moduleProvisionFlight = createKeyedSingleFlight();

/**
 * SiYuan 3.9 新建笔记本后索引异步就绪：立即 createDocWithMd 可能返回
 * `document metadata is not ready` / `indexUnavailable`（文档尚未创建，可安全重试）。
 * 仅对这些确定未落盘的瞬态错误短退避重试；网络丢响应/409 仍走下方回读与自愈后缀路径。
 */
const CREATE_DOC_RETRY_DELAYS_MS = [200, 400, 800, 1600] as const;
const CREATE_DOC_TRANSIENT_RE = /metadata(?:\s+is)?\s+not\s+ready|indexUnavailable|index\s+(?:is\s+)?(?:not\s+ready|unavailable)/i;

function isCreateDocTransientError(error: unknown): boolean {
    return CREATE_DOC_TRANSIENT_RE.test(errText(error));
}

async function createDocWithTransientRetry(
    notebookId: string,
    hpath: string,
    markdown: string,
    options: Parameters<typeof createDocWithMd>[3],
): Promise<string> {
    let lastError: unknown;
    for (let attempt = 0; attempt <= CREATE_DOC_RETRY_DELAYS_MS.length; attempt++) {
        try {
            return await createDocWithMd(notebookId, hpath, markdown, options);
        } catch (error) {
            lastError = error;
            const delay = CREATE_DOC_RETRY_DELAYS_MS[attempt];
            if (delay === undefined || !isCreateDocTransientError(error)) throw error;
            await new Promise((resolve) => setTimeout(resolve, delay));
        }
    }
    throw lastError;
}

/**
 * D07 错误分类（保守方向：宁可不重建，不误重建）：
 * - 网络层异常 / malformed envelope（TypeError、code=-1 且非"找不到"消息）→ 瞬态，不重建；
 * - 内核非 -1 错误码，或内核明确返回 "not found/不存在" → 文档缺失，走重建。
 */
export function isDocMissingError(e: unknown): boolean {
    if (!(e instanceof KernelError)) return false;
    if (e.code !== -1) return true;
    return /not found|不存在/i.test(e.kernelMsg);
}

export interface ProvisioningReport {
    issues: { moduleId: string; message: string }[];
}

export function getProvisioningReport(settings: Pick<HomeSettings, "enabledModules" | "dbRefs">): ProvisioningReport {
    const issues: ProvisioningReport["issues"] = [];
    for (const moduleId of settings.enabledModules) {
        const ref = settings.dbRefs[moduleId];
        const message = ref?.provisionError ?? (!ref?.avId ? "Attribute view unavailable" : "");
        if (message) issues.push({ moduleId, message });
    }
    return { issues };
}

async function syncVehicleDiarySqlIfNeeded(settings: HomeSettings, moduleId: string, dbRef: DbRef): Promise<void> {
    if (moduleId !== "vehicles" || !dbRef.docId || !dbRef.avId || dbRef.provisional) return;
    try {
        const { syncModuleDocSection } = await import("./doc-sync");
        await syncModuleDocSection({ settings }, "vehicles", {});
    } catch {
        /* 方案 C 动态 SQL 聚合块同步失败不阻断建库事务 */
    }
}

/**
 * 为模块创建台账文档 + 数据库 + 全部列。幂等：
 * ① dbRefs 有效且非 provisional → 校验文档在（瞬态错误不重建）→ 补列续跑 → 清除旧错误；
 * ② 文档已存在但未登记（重装/手删设置）→ 找回 av 块复用原库 + 补列；
 * ③ 全新 → 建文档 → 建库 → 建列。单模块失败记 provisionError，不中断其他模块。
 */
export async function provisionModule(
    settings: HomeSettings,
    moduleId: string,
    schema: ModuleSchema,
    titleI18n: string,
    opts: ProvisionOptions = {},
): Promise<ProvisionResult> {
    const flightKey = `provision:${moduleId}`;
    return moduleProvisionFlight(flightKey, () => provisionModuleInner(settings, moduleId, schema, titleI18n, opts));
}

async function provisionModuleInner(
    settings: HomeSettings,
    moduleId: string,
    schema: ModuleSchema,
    titleI18n: string,
    opts: ProvisionOptions,
): Promise<ProvisionResult> {
    throwIfProvisionAborted(opts.signal);
    const existing = settings.dbRefs[moduleId];
    if (existing?.docId && !existing.provisional) {
        let docMissing = false;
        throwIfProvisionAborted(opts.signal);
        try {
            await getHPathByID(existing.docId);
        } catch (e) {
            throwIfProvisionAborted(opts.signal);
            if (!isDocMissingError(e)) {
                // D07：网络/瞬态错误 → 记录后原样返回，不重建（防误删/重复建库）
                existing.provisionError = `doc check: ${errText(e)}`;
                return { dbRef: existing, created: false };
            }
            docMissing = true; // 内核明确报错 → 文档已被删除，落到下方重建流程
        }
        if (!docMissing) {
            // 自愈追踪：核对文档当前最新的真实笔记本所属（防止用户在思源中移动了文档导致错位）
            let actualNotebook = existing.notebook;
            try {
                const boxRows = await sql<{ box: string }>(`SELECT box FROM blocks WHERE id='${existing.docId.replace(/'/g, "''")}' LIMIT 1`);
                if (boxRows[0]?.box) {
                    actualNotebook = boxRows[0].box;
                    await openNotebook(actualNotebook, { retries: 1 });
                }
            } catch { /* soft heal */ }

            // 强校验 dbRefs[mod].avId === 文档内真实 data-av-id；若发现撕裂则走恢复/合并路径，绝不盲写
            try {
                await verifyAvRefBound(existing);
            } catch (bindErr) {
                throwIfProvisionAborted(opts.signal);
                if (bindErr instanceof AvBindingMismatchError) {
                    // H1b / S0：成员 AV 默认升级即冻结，不自动迁移/改绑；
                    // 只有用户在 Dry-Run 预览后显式执行迁移，或显式打开 autoMemberReconcile 才自愈。
                    const memberAutoReconcileAllowed = settings.migrationPolicy?.autoMemberReconcile === true;
                    if (moduleId === "members" && !memberAutoReconcileAllowed) {
                        const dbRef: DbRef = {
                            ...existing,
                            notebook: actualNotebook,
                            provisionError: "检测到成员台账绑定撕裂：已按升级冻结策略停止自动改写；请在 设置 → 数据 → 成员数据体检 中预览导入/修复",
                        };
                        settings.dbRefs[moduleId] = dbRef;
                        return { dbRef, created: false };
                    }
                    if (opts.reconcileGhostColumns) {
                        const healed = await reconcileTornAvRef(existing).catch(() => null);
                        // H1a：迁移/回读验真失败绝不改绑，也不继续向孤立 AV 补列；错误留在 dbRef 上可见
                        if (!healed && existing.provisionError) {
                            const dbRef: DbRef = {
                                ...existing,
                                notebook: actualNotebook,
                            };
                            settings.dbRefs[moduleId] = dbRef;
                            return { dbRef, created: false };
                        }
                    } else {
                        const dbRef: DbRef = {
                            ...existing,
                            notebook: actualNotebook,
                            provisionError: errText(bindErr),
                        };
                        settings.dbRefs[moduleId] = dbRef;
                        return { dbRef, created: false };
                    }
                }
            }

            // D08：复用原库 + 补列续跑（成功后清除旧 provisionError）
            const memberAvId = moduleId === "members" ? undefined : settings.dbRefs.members?.avId;
            const { columns, error, schemaIssues } = await ensureColumns(existing.avId, schema, existing.columns, moduleId, opts, memberAvId);
            const dbRef: DbRef = {
                ...existing,
                notebook: actualNotebook,
                schema: existing.schema ?? "home-ledger-v2",
                schemaVersion: existing.schemaVersion ?? 2,
                columns,
                provisionError: error,
                schemaIssues: schemaIssues?.length ? schemaIssues : undefined,
            };
            settings.dbRefs[moduleId] = dbRef;
            throwIfProvisionAborted(opts.signal);
            await syncVehicleDiarySqlIfNeeded(settings, moduleId, dbRef);
            return { dbRef, created: false };
        }
    }
    try {
        throwIfProvisionAborted(opts.signal);
        const notebookId = await ensureNotebook(existing?.notebook, settings.targetNotebookId);
        throwIfProvisionAborted(opts.signal);
        let effectiveRootPath = settings.rootPath?.trim() || "";
        if (!effectiveRootPath) {
            try {
                const nbs = await listNotebooks();
                const nb = nbs.find((n) => n.id === notebookId);
                if (nb && isXiaoLvHubNotebookName(nb.name)) {
                    effectiveRootPath = DEFAULT_HUB_ROOT_PATH;
                }
            } catch { /* ignore */ }
        }
        const hpath = ledgerHPath(titleI18n, effectiveRootPath ? { rootPath: effectiveRootPath, moduleId } : undefined);
        const found = await findLedgerDoc(notebookId, hpath, moduleId);
        throwIfProvisionAborted(opts.signal);
        if (found) {
            const actualNotebookId = found.box || notebookId;
            try {
                await openNotebook(actualNotebookId, { retries: 1 });
            } catch { /* ignore */ }
            // 补登记：优先找回文档内既有 av 块真实 data-av-id（D08），找不回才走 dom 建新库
            let avRef = await findAvBlockRefInDoc(found.id);
            if (!avRef) {
                try {
                    const bound = await createAndBindAttributeView(found.id, stableAvSeed(moduleId, found.id), {
                        idempotencyKey: `provision:av:${moduleId}:${found.id}`,
                        schema: "home-ledger-v2",
                    });
                    avRef = { avId: bound.avId, avBlockId: bound.avBlockId, fromLiveDom: true };
                } catch {
                    avRef = null; // av 创建失败 → provisional 落库，诊断可见
                }
            }
            const avId = avRef?.avId;
            const avBlockId = avRef?.avBlockId;
            if (found.id) invalidateSQLCache(found.id);
            if (avId) invalidateSQLCache(avId);
            const memberAvId = moduleId === "members" ? undefined : settings.dbRefs.members?.avId;
            const { columns, error, schemaIssues } = await ensureColumns(avId, schema, existing?.columns, moduleId, opts, memberAvId);
            const dbRef: DbRef = {
                ...existing,
                docId: found.id,
                avId: avId ?? undefined,
                avBlockId: avBlockId ?? existing?.avBlockId,
                schema: "home-ledger-v2",
                schemaVersion: 2,
                notebook: actualNotebookId,
                provisional: !avId,
                columns,
                provisionError: error,
                schemaIssues: schemaIssues?.length ? schemaIssues : undefined,
            };
            settings.dbRefs[moduleId] = dbRef;
            throwIfProvisionAborted(opts.signal);
            throwIfProvisionAborted(opts.signal);
            await syncVehicleDiarySqlIfNeeded(settings, moduleId, dbRef);
            return { dbRef, created: false };
        }
        let docId: string;
        const docHeaderMarkdown = `# ${titleI18n}\n\n> 🏠 **小驴管家 · ${titleI18n}台账**\n> 💡 快捷直达：按 \`Ctrl+Alt+H\` 可在任意界面随时呼出管家面板；下方为思源原生属性视图数据库（AttributeView），支持直接编辑、增减行与双向同步。\n\n`;
        try {
            docId = await createDocWithTransientRetry(notebookId, hpath, docHeaderMarkdown, {
                idempotencyKey: `provision:doc:${moduleId}:${notebookId}:${hpath}`,
                retries: 0,
            });
        } catch (error) {
            let recovered: FoundLedgerDoc | null = null;
            for (let attempt = 0; attempt < 6 && !recovered; attempt++) {
                if (attempt > 0) await new Promise((resolve) => setTimeout(resolve, 200 * attempt));
                recovered = await findLedgerDoc(notebookId, hpath, moduleId);
            }
            if (recovered) {
                docId = recovered.id;
            } else {
                // 自愈降级：若创建文档报冲突或已存在异常，生成带自愈后缀的新路径，保障建库流程绝不卡死
                const errStr = String(error);
                if (errStr.includes("409") || errStr.includes("exist") || errStr.includes("conflict")) {
                    const fallbackHPath = `${hpath}_${Date.now().toString(36)}`;
                    docId = await createDocWithTransientRetry(notebookId, fallbackHPath, docHeaderMarkdown, { retries: 1 });
                } else {
                    throw error;
                }
            }
        }
        throwIfProvisionAborted(opts.signal);
        if (docId) invalidateSQLCache(docId);
        const avIdSeed = stableAvSeed(moduleId, docId);
        let avId: string | undefined;
        let avBlockId: string | undefined;
        let provisional = false;
        let provisionError: string | undefined;
        try {
            const bound = await createAndBindAttributeView(docId, avIdSeed, {
                idempotencyKey: `provision:av:${moduleId}:${docId}`,
                schema: "home-ledger-v2",
            });
            avId = bound.avId;
            avBlockId = bound.avBlockId;
            if (avId) invalidateSQLCache(avId);
        } catch (e) {
            throwIfProvisionAborted(opts.signal);
            provisional = true;
            provisionError = errText(e);
            console.warn(`[LvHome] module "${moduleId}" provisioned provisionally:`, provisionError);
        }
        const memberAvId = moduleId === "members" ? undefined : settings.dbRefs.members?.avId;
        const { columns, error, schemaIssues } = await ensureColumns(avId, schema, undefined, moduleId, opts, memberAvId);
        const dbRef: DbRef = {
            docId,
            avId,
            avBlockId,
            schema: "home-ledger-v2",
            schemaVersion: 2,
            notebook: notebookId,
            provisional,
            columns,
            provisionError: provisionError ?? error,
            schemaIssues: schemaIssues?.length ? schemaIssues : undefined,
        };
        throwIfProvisionAborted(opts.signal);
        settings.dbRefs[moduleId] = dbRef;
        await syncVehicleDiarySqlIfNeeded(settings, moduleId, dbRef);
        return { dbRef, created: true };
    } catch (e) {
        if (isProvisionAbortError(e)) throw e;
        throwIfProvisionAborted(opts.signal);
        // D07：笔记本/文档创建失败（含瞬态）→ 记录，不向上抛（不中断其他模块建库）
        const msg = errText(e);
        console.warn(`[LvHome] provision "${moduleId}" failed:`, msg);
        const dbRef: DbRef = { ...existing, provisionError: msg };
        settings.dbRefs[moduleId] = dbRef;
        return { dbRef, created: false };
    }
}
