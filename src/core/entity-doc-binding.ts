/**
 * 小驴管家 · 10 张核心实体台账「一物一档 .sy」绑定与原子读写引擎 (entity-doc-binding.ts)
 *
 * 覆盖：
 * 1. 现网 10 张 `ready` 核心实体台账识别，严格隔离并保护任何非空 `skeleton`/`planned` 台账；
 * 2. 同加密边界 fail-closed 校验（禁止跨笔记本、跨加密边界、关闭笔记本绑定）；
 * 3. 原生 `/api/av/batchReplaceAttributeViewBlocks`（`isDetached: false`）原地原子替换游离行为绑定 `.sy` 文档，保留原 `itemID` 与全列；
 * 4. 实体 `.sy` 文档受控区（`custom-lv-*` 属性 + 只读摘要区 + 自由手写笔记区 + 受控流水区 + `{{SELECT ... ORDER BY created DESC}}` 嵌入块与 64 条上限提示）；
 * 5. 删实体文档/行时同步调用 `/api/av/removeAttributeViewBlocks` 清理 AV 绑定与非主列孤儿细胞，不留残影行。
 */

import {
    appendBlock,
    AvEncryptionBoundaryError,
    AvValidationError,
    batchReplaceAttributeViewBlocks,
    createDocWithMd,
    getBlockAttrs,
    getBlockKramdown,
    getChildBlocks,
    getHPathByID,
    listNotebooks,
    removeDoc,
    removeLedgerRows,
    setBlockAttrs,
    sql,
    updateBlock,
    type AvRow,
    type NotebookInfo,
    type RequestOptions,
} from "./siyuan";
import { cellContentText, extractPrimaryBlockBinding, selectCellContent } from "./avcell";
import { isHostReadOnlyWriteBlocked } from "./siyuan-transport";
import { BUILT_IN_MODULES } from "./modules";
import { SCHEMA_CATALOG } from "./schema-catalog";
import { getModuleCategoryFolder, MODULE_TITLE_ALIASES } from "./provision-common";
import { AMOUNT_KEYS, formatAmount, optLabel } from "./format";
import { redactSummaryFieldsForGuest, redactTextForGuest } from "./guest-redaction";
import { guardText as sanitizeImportedText, sanitizeEmbedSqlParam } from "./text-guard";
import type { DbRef } from "@/types";
import type { LogKind, RowLog } from "./rowlog";

/** 10 张 one-doc-per-item 核心实体台账；不等于全部 devStatus="ready" 模块（成绩/作业台账 ready 但不走实体文档） */
export const READY_ENTITY_MODULES = [
    "members",
    "certs",
    "health",
    "insurance",
    "pets",
    "assets-real",
    "memberships",
    "medicine",
    "house",
    "vehicles",
] as const;

export type ReadyEntityModuleId = (typeof READY_ENTITY_MODULES)[number];

const READY_ENTITY_SET = new Set<string>(READY_ENTITY_MODULES);

/** 思源 v3.8.12 `Conf.Search.Limit` SQL 嵌入块默认显示上限 */
export const SQL_EMBED_DISPLAY_LIMIT = 64;

export const ENTITY_DOC_ATTR_SOURCE = "custom-lv-source";
export const ENTITY_DOC_ATTR_MODULE = "custom-lv-module";
export const ENTITY_DOC_ATTR_ENTITY_ID = "custom-lv-entity-id";
export const ENTITY_DOC_ATTR_AV_ID = "custom-lv-av-id";
export const ENTITY_DOC_ATTR_ROWLOGS = "custom-lv-rowlogs";
export const ENTITY_DOC_SOURCE_VALUE = "siyuan-home";

const SUMMARY_START = "<!-- lv-home:summary:start -->";
const SUMMARY_END = "<!-- lv-home:summary:end -->";
const NOTES_START = "<!-- lv-home:notes:start -->";
const NOTES_END = "<!-- lv-home:notes:end -->";
const ROWLOGS_START = "<!-- lv-home:rowlogs:start -->";
const ROWLOGS_END = "<!-- lv-home:rowlogs:end -->";
const SQL_EMBED_START = "<!-- lv-home:sql-embed:start -->";
const SQL_EMBED_END = "<!-- lv-home:sql-embed:end -->";

export function isReadyEntityModule(moduleId: string): moduleId is ReadyEntityModuleId {
    return READY_ENTITY_SET.has(moduleId);
}

export function isProtectedSkeletonOrPlannedModule(moduleId: string): boolean {
    const mod = BUILT_IN_MODULES.find((m) => m.id === moduleId);
    if (!mod) return false;
    return mod.devStatus === "skeleton" || mod.devStatus === "planned";
}

export function formatSqlEmbedLimitNotice(totalRelatedCount?: number): string {
    const countPart = typeof totalRelatedCount === "number" && totalRelatedCount > SQL_EMBED_DISPLAY_LIMIT
        ? `（当前共 ${totalRelatedCount} 条，已超出单块 ${SQL_EMBED_DISPLAY_LIMIT} 条显示上限）`
        : "";
    return `思源关联记录嵌入块默认最多显示最近 ${SQL_EMBED_DISPLAY_LIMIT} 条（按创建时间倒序）${countPart}；如需查看全部记录，请点击「查看全部记录」或在管家详情抽屉中查看。`;
}

export function buildEntitySqlEmbedMarkdown(itemID: string, docId?: string): string {
    const safeItem = sanitizeEmbedSqlParam(itemID);
    const safeDoc = docId ? sanitizeEmbedSqlParam(docId) : "";
    const whereClause = safeDoc
        ? `(ial LIKE '%custom-lv-target="${safeItem}"%' OR ial LIKE '%custom-lv-entity-id="${safeItem}"%' OR markdown LIKE '%((${safeDoc}%')`
        : `(ial LIKE '%custom-lv-target="${safeItem}"%' OR ial LIKE '%custom-lv-entity-id="${safeItem}"%')`;
    return [
        "## 🔗 关联日记与历史记录",
        "",
        `{{SELECT * FROM blocks WHERE ${whereClause} AND type != 'query_embed' ORDER BY created DESC LIMIT ${SQL_EMBED_DISPLAY_LIMIT}}}`,
        "",
        `> 💡 **显示说明**：${formatSqlEmbedLimitNotice()}`,
    ].join("\n");
}

export function inspectRowEntityBinding(
    row: AvRow | { itemID: string; cells?: Record<string, any> } | undefined | null,
    primaryKeyID?: string,
): { bound: boolean; isDetached: boolean; docId?: string; title: string } {
    if (!row) return { bound: false, isDetached: true, title: "" };
    let primaryCell = primaryKeyID ? row.cells?.[primaryKeyID] : undefined;
    if (!primaryCell && row.cells) {
        primaryCell = Object.values(row.cells).find((c: any) => c?.type === "block");
    }
    const binding = extractPrimaryBlockBinding(primaryCell, row.itemID);
    const title = String(
        primaryCell?.block?.content
        ?? primaryCell?.text?.content
        ?? "",
    ).trim();
    const isBound = !binding.isDetached && Boolean(binding.blockId) && binding.blockId !== row.itemID;
    return {
        bound: isBound,
        isDetached: !isBound,
        docId: isBound ? binding.blockId : undefined,
        title,
    };
}

/**
 * 强校验 AV 载体与目标实体文档是否处于同一笔记本且同一加密边界（Fail-Closed）。
 */
export async function assertSameEncryptionBoundary(params: {
    dbRef: Pick<DbRef, "avId" | "avBlockId" | "docId" | "notebook">;
    targetDocId?: string;
    targetNotebookId?: string;
    notebooks?: NotebookInfo[];
    requestOptions?: RequestOptions;
}): Promise<{ notebookId: string; encrypted: boolean }> {
    const { dbRef, targetDocId, targetNotebookId, requestOptions } = params;
    let avBox = String(dbRef.notebook ?? "").trim();

    if (!avBox && (dbRef.docId || dbRef.avBlockId)) {
        const probeId = sanitizeEmbedSqlParam(dbRef.docId || dbRef.avBlockId || "");
        try {
            const rows = await sql<{ box: string }>(
                `SELECT box FROM blocks WHERE id='${probeId}' LIMIT 1`,
                requestOptions,
            );
            avBox = String(rows?.[0]?.box ?? "").trim();
        } catch {
            /* handled by fail-closed check below */
        }
    }

    if (!avBox) {
        throw new AvEncryptionBoundaryError("无法确认台账所属笔记本，已拒绝创建或绑定实体文档");
    }

    let docBox = String(targetNotebookId ?? "").trim();
    if (targetDocId) {
        const escapedDocId = sanitizeEmbedSqlParam(targetDocId);
        let queriedBox = "";
        try {
            const rows = await sql<{ box: string }>(
                `SELECT box FROM blocks WHERE id='${escapedDocId}' LIMIT 1`,
                requestOptions,
            );
            queriedBox = String(rows?.[0]?.box ?? "").trim();
        } catch {
            throw new AvEncryptionBoundaryError(`无法核验实体文档 (${targetDocId}) 所属笔记本边界`);
        }
        if (!queriedBox) {
            if (!docBox) {
                throw new AvEncryptionBoundaryError(`目标实体文档 (${targetDocId}) 不存在或缺少笔记本归属`);
            }
        } else {
            docBox = queriedBox;
        }
    } else if (!docBox) {
        docBox = avBox;
    }

    if (docBox !== avBox) {
        throw new AvEncryptionBoundaryError(
            `跨笔记本/加密边界绑定被拒绝：台账位于笔记本 ${avBox}，目标文档位于 ${docBox}`,
        );
    }

    const notebooks = params.notebooks ?? await listNotebooks(requestOptions);
    const avNb = notebooks.find((nb) => nb.id === avBox);
    const docNb = notebooks.find((nb) => nb.id === docBox);

    if (!avNb || !docNb) {
        throw new AvEncryptionBoundaryError(
            `无法在当前工作区核对笔记本 ${avBox} / ${docBox} 的加密状态`,
        );
    }
    if (avNb.closed || docNb.closed) {
        throw new AvEncryptionBoundaryError(`笔记本 ${avNb.name || avNb.id} 当前已关闭，无法安全绑定`);
    }
    if (Boolean(avNb.encrypted) !== Boolean(docNb.encrypted)) {
        throw new AvEncryptionBoundaryError(
            `加密边界不一致：台账笔记本与目标文档加密状态不同 (${String(Boolean(avNb.encrypted))} vs ${String(Boolean(docNb.encrypted))})`,
        );
    }

    return { notebookId: avBox, encrypted: Boolean(avNb.encrypted) };
}

export function sanitizeEntityFileSegment(raw: string, fallback = "未命名记录"): string {
    const cleaned = String(raw ?? "")
        .replace(/[\\/:*?"<>|\r\n]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    if (!cleaned || cleaned === "." || cleaned === "..") return fallback;
    return cleaned.slice(0, 64);
}

export function encodeEntityRowLogAttr(log: RowLog): string {
    const json = JSON.stringify(log ?? {});
    const bytes = new TextEncoder().encode(json);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) {
        bin += String.fromCharCode(bytes[i]);
    }
    if (typeof btoa === "function") {
        return `v1:${btoa(bin)}`;
    }
    return `v1:${Buffer.from(bytes).toString("base64")}`;
}

export function decodeEntityRowLogAttr(raw: string | undefined | null): RowLog | null {
    if (!raw || typeof raw !== "string") return null;
    const trimmed = raw.trim();
    if (!trimmed) return null;
    try {
        if (trimmed.startsWith("v1:")) {
            const b64 = trimmed.slice(3);
            let bytes: Uint8Array;
            if (typeof atob === "function") {
                const bin = atob(b64);
                bytes = new Uint8Array(bin.length);
                for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
            } else {
                bytes = new Uint8Array(Buffer.from(b64, "base64"));
            }
            const json = new TextDecoder().decode(bytes);
            const parsed = JSON.parse(json);
            return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as RowLog) : null;
        }
        const parsed = JSON.parse(trimmed);
        return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as RowLog) : null;
    } catch {
        return null;
    }
}

export function isManagedEntityDocAttrs(attrs: Record<string, string> | null | undefined): boolean {
    if (!attrs) return false;
    return attrs[ENTITY_DOC_ATTR_SOURCE] === ENTITY_DOC_SOURCE_VALUE
        || Boolean(attrs[ENTITY_DOC_ATTR_ENTITY_ID]);
}

function formatSummaryEntriesFromRow(options: {
    moduleId: string;
    row: AvRow;
    columns?: Record<string, string>;
    t?: (k: string) => string;
    members?: Array<{ id: string; avItemId?: string; name: string }>;
    guestModeActive?: boolean;
}): Array<{ key: string; label: string; value: string }> {
    const { moduleId, row, columns = {}, t = (k) => k, members = [], guestModeActive = false } = options;
    const schemaCols = SCHEMA_CATALOG[moduleId]?.columns ?? [];
    const entries: Array<{ key: string; label: string; value: string }> = [];

    for (const col of schemaCols) {
        if (col.type === "mAsset") continue;
        const keyID = columns[col.key];
        if (!keyID) continue;
        const cell = row.cells?.[keyID];
        if (!cell) continue;

        let formatted = "";
        if (col.type === "select") {
            const code = selectCellContent(cell);
            formatted = code ? optLabel(t, col.key, code) : "";
        } else if (col.type === "relation") {
            const ids: string[] = cell?.relation?.blockIDs ?? [];
            const names = ids
                .map((id) => members.find((m) => m.avItemId === id || m.id === id)?.name)
                .filter(Boolean);
            formatted = names.join("、") || cellContentText(cell);
        } else if (AMOUNT_KEYS.has(col.key) && cell?.number?.isNotEmpty !== false && typeof cell?.number?.content === "number") {
            formatted = formatAmount(cell.number.content);
        } else {
            formatted = cellContentText(cell);
        }

        const clean = String(formatted ?? "").trim();
        if (!clean || clean === "—") continue;
        const rawLabel = t(`field.${col.key}`);
        const label = rawLabel && rawLabel !== `field.${col.key}` ? rawLabel : col.key;
        entries.push({ key: col.key, label, value: clean });
    }

    return redactSummaryFieldsForGuest(entries, guestModeActive);
}

export function buildEntitySummarySectionMarkdown(options: {
    moduleId: string;
    title: string;
    row?: AvRow;
    columns?: Record<string, string>;
    t?: (k: string) => string;
    members?: Array<{ id: string; avItemId?: string; name: string }>;
    guestModeActive?: boolean;
}): string {
    const { moduleId, title, row, columns, t = (k) => k, members, guestModeActive = false } = options;
    const modRaw = t(`module.${moduleId}`);
    const modLabel = modRaw && modRaw !== `module.${moduleId}`
        ? modRaw
        : (MODULE_TITLE_ALIASES[moduleId]?.[0] ?? moduleId);
        const safeTitle = sanitizeImportedText(redactTextForGuest(title, guestModeActive));
    const lines: string[] = [
        SUMMARY_START,
        `> 🏠 **${sanitizeImportedText(modLabel)}档案 · ${safeTitle}**（受控摘要区 · 随台账更新自动同步，请勿手工修改本区块）`,
        "",
    ];
    const entries = row
        ? formatSummaryEntriesFromRow({ moduleId, row, columns, t, members, guestModeActive })
        : [];
    if (entries.length > 0) {
        lines.push("| 字段 | 内容 |");
        lines.push("| --- | --- |");
        for (const e of entries) {
            const safeLabel = sanitizeImportedText(e.label).replace(/\|/g, "\\|");
            const safeValue = sanitizeImportedText(e.value).replace(/\|/g, "\\|");
            lines.push(`| ${safeLabel} | ${safeValue} |`);
        }
    } else {
        lines.push(`- 名称：${safeTitle}`);
    }
    lines.push(SUMMARY_END);
    return lines.join("\n");
}

function formatRowLogEntryLine(kind: LogKind, entry: Record<string, unknown>, guestModeActive = false): string {
    const date = String(entry.date ?? "").slice(0, 10) || "—";
    const summaryParts: string[] = [];
    for (const [k, v] of Object.entries(entry)) {
        if (k === "date" || k === "at" || k === "diaryEventId" || k === "diaryBlockId" || k === "diaryDocId") continue;
        if (v === undefined || v === null || v === "") continue;
        const valStr = guestModeActive && (k === "amount" || k === "totalCost" || k === "value" || k === "price" || k === "unitPrice")
            ? "***"
            : redactTextForGuest(String(v), guestModeActive);
        summaryParts.push(`${sanitizeImportedText(k)}: ${sanitizeImportedText(valStr)}`);
    }
    return `- \`${sanitizeImportedText(date)}\` [${sanitizeImportedText(kind)}] ${summaryParts.join(" · ") || "已记录"}`;
}

export function buildEntityRowLogsSectionMarkdown(log?: RowLog | null, guestModeActive = false): string {
    const lines: string[] = [
        ROWLOGS_START,
        "## 📋 变更与流水记录",
        "",
    ];
    const entries: string[] = [];
    if (log && typeof log === "object") {
        for (const [kind, list] of Object.entries(log)) {
            if (!Array.isArray(list) || list.length === 0) continue;
            const sorted = [...list].sort((a, b) =>
                String((b as any)?.date ?? "").localeCompare(String((a as any)?.date ?? "")),
            );
            for (const item of sorted) {
                if (item && typeof item === "object") {
                    entries.push(formatRowLogEntryLine(kind as LogKind, item as Record<string, unknown>, guestModeActive));
                }
            }
        }
    }
    if (entries.length === 0) {
        lines.push("暂无变更与流水记录。");
    } else {
        lines.push(...entries);
    }
    lines.push(ROWLOGS_END);
    return lines.join("\n");
}

export function buildEntityDocMarkdown(options: {
    moduleId: string;
    itemID: string;
    title: string;
    docId?: string;
    row?: AvRow;
    columns?: Record<string, string>;
    rowLog?: RowLog | null;
    handwrittenNotes?: string;
    t?: (k: string) => string;
    members?: Array<{ id: string; avItemId?: string; name: string }>;
    guestModeActive?: boolean;
}): string {
    const {
        moduleId,
        itemID,
        title,
        docId,
        row,
        columns,
        rowLog,
        handwrittenNotes,
        t,
        members,
        guestModeActive = false,
    } = options;
    const safeTitle = sanitizeImportedText(redactTextForGuest(title, guestModeActive)) || "未命名档案";
    const summaryBody = buildEntitySummarySectionMarkdown({
        moduleId,
        title: safeTitle,
        row,
        columns,
        t,
        members,
        guestModeActive,
    });
    const summaryBlock = `{{{row\n${summaryBody}\n}}}\n{: custom-lv-zone="summary"}`;
    const notesContent = handwrittenNotes !== undefined
        ? handwrittenNotes.trim()
        : "## 📝 自由手写笔记\n\n在此补充备注、图片、截图或个人随笔（升级与同步时永久保留，绝不覆盖）。";
    const notesBlock = [NOTES_START, notesContent, NOTES_END].join("\n");
    const rowLogsBody = buildEntityRowLogsSectionMarkdown(rowLog, guestModeActive);
    const rowLogsBlock = `{{{row\n${rowLogsBody}\n}}}\n{: custom-lv-zone="rowlogs"}`;
    const sqlBlock = [SQL_EMBED_START, buildEntitySqlEmbedMarkdown(itemID, docId), SQL_EMBED_END].join("\n");

    return [
        `# ${safeTitle}`,
        "",
        summaryBlock,
        "",
        notesBlock,
        "",
        rowLogsBlock,
        "",
        sqlBlock,
    ].join("\n");
}

function replaceControlledSection(source: string, startMarker: string, endMarker: string, replacement: string): string {
    const startIdx = source.indexOf(startMarker);
    const endIdx = source.indexOf(endMarker);
    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
        const before = source.slice(0, startIdx).trimEnd();
        const after = source.slice(endIdx + endMarker.length).trimStart();
        return [before, replacement, after].filter(Boolean).join("\n\n");
    }
    return `${source.trimEnd()}\n\n${replacement}`;
}

/**
 * 仅增量刷新已有实体 .sy 文档的受控摘要区 / 受控流水区，100% 保护用户手写笔记正文。
 */
export function mergeControlledSectionsPreservingNotes(
    existingMarkdown: string,
    updates: {
        summaryMarkdown?: string;
        rowLogsMarkdown?: string;
        sqlEmbedMarkdown?: string;
    },
): string {
    let next = existingMarkdown || "";
    if (updates.summaryMarkdown) {
        next = replaceControlledSection(next, SUMMARY_START, SUMMARY_END, updates.summaryMarkdown);
    }
    if (updates.rowLogsMarkdown) {
        next = replaceControlledSection(next, ROWLOGS_START, ROWLOGS_END, updates.rowLogsMarkdown);
    }
    if (updates.sqlEmbedMarkdown) {
        next = replaceControlledSection(next, SQL_EMBED_START, SQL_EMBED_END, updates.sqlEmbedMarkdown);
    }
    return next;
}

export async function resolveEntityTargetParentHPath(
    moduleId: string,
    dbRef: Pick<DbRef, "docId" | "notebook">,
    rootPath = "/02-小驴管家",
    moduleTitle?: string,
    requestOptions?: RequestOptions,
): Promise<string> {
    if (dbRef.docId) {
        try {
            const ledgerHPath = await getHPathByID(dbRef.docId, requestOptions);
            if (ledgerHPath && typeof ledgerHPath === "string" && ledgerHPath.trim()) {
                return ledgerHPath.trim().replace(/\/+$/, "");
            }
        } catch {
            /* fallback to canonical path */
        }
    }
    const cleanRoot = rootPath.trim().replace(/\/+$/, "") || "/02-小驴管家";
    const folder = getModuleCategoryFolder(moduleId);
    const modName = moduleTitle || MODULE_TITLE_ALIASES[moduleId]?.[0] || moduleId;
    return `${cleanRoot}/${folder}/${modName}档案`;
}

export async function buildUniqueEntityHPath(
    notebookId: string,
    parentHPath: string,
    title: string,
    itemID: string,
    requestOptions?: RequestOptions,
): Promise<string> {
    const cleanParent = parentHPath.trim().replace(/\/+$/, "") || "";
    const leaf = sanitizeEntityFileSegment(title);
    const baseHPath = `${cleanParent}/${leaf}`;
    const escapedBox = sanitizeEmbedSqlParam(notebookId);
    const escapedPath = sanitizeEmbedSqlParam(baseHPath);
    try {
        const existing = await sql<{ id: string }>(
            `SELECT id FROM blocks WHERE type='d' AND box='${escapedBox}' AND hpath='${escapedPath}' LIMIT 1`,
            requestOptions,
        );
        if (!Array.isArray(existing) || existing.length === 0) {
            return baseHPath;
        }
        return `${baseHPath} (${itemID.slice(-4)})`;
    } catch {
        return baseHPath;
    }
}

export interface CreateAndBindEntityDocOptions {
    moduleId: string;
    dbRef: DbRef;
    itemID: string;
    title: string;
    row?: AvRow;
    rowLog?: RowLog | null;
    rootPath?: string;
    moduleTitle?: string;
    t?: (k: string) => string;
    members?: Array<{ id: string; avItemId?: string; name: string }>;
    requestOptions?: RequestOptions;
    existingDocIdToReuse?: string;
    disambiguateOnConflict?: boolean;
}

export interface CreateAndBindEntityDocResult {
    docId: string;
    hpath: string;
    notebookId: string;
    encrypted: boolean;
    reused: boolean;
    initialMarkdown: string;
}

/**
 * 为已存在的游离行（或新建行）创建/绑定独立实体 .sy 文档，并原子替换为 isDetached: false 绑定行。
 */
export async function createAndBindEntityDocForRow(
    options: CreateAndBindEntityDocOptions,
): Promise<CreateAndBindEntityDocResult> {
    const {
        moduleId,
        dbRef,
        itemID,
        title,
        row,
        rowLog,
        rootPath,
        moduleTitle,
        t,
        members,
        requestOptions,
        existingDocIdToReuse,
        disambiguateOnConflict,
    } = options;

    if (!isReadyEntityModule(moduleId)) {
        throw new AvValidationError(`Module "${moduleId}" is not one of the 10 ready entity modules`);
    }
    if (!dbRef?.avId) {
        throw new AvValidationError(`Missing avId for module "${moduleId}"`);
    }
    if (!itemID) {
        throw new AvValidationError("itemID is required to bind entity document");
    }

    const boundary = await assertSameEncryptionBoundary({
        dbRef,
        targetDocId: existingDocIdToReuse,
        requestOptions,
    });

    let docId = existingDocIdToReuse || "";
    let hpath = "";
    let reused = false;
    let createdNewDoc = false;
    let initialMarkdown = "";

    const attrs: Record<string, string> = {
        [ENTITY_DOC_ATTR_SOURCE]: ENTITY_DOC_SOURCE_VALUE,
        [ENTITY_DOC_ATTR_MODULE]: moduleId,
        [ENTITY_DOC_ATTR_ENTITY_ID]: itemID,
        [ENTITY_DOC_ATTR_AV_ID]: dbRef.avId,
        ...(rowLog && Object.keys(rowLog).length > 0 ? { [ENTITY_DOC_ATTR_ROWLOGS]: encodeEntityRowLogAttr(rowLog) } : {}),
    };

    if (docId) {
        reused = true;
        hpath = await getHPathByID(docId, requestOptions).catch(() => "");
        const summaryMd = buildEntitySummarySectionMarkdown({
            moduleId,
            title,
            row,
            columns: dbRef.columns,
            t,
            members,
        });
        const rowLogsMd = rowLog ? buildEntityRowLogsSectionMarkdown(rowLog) : undefined;
        const sqlMd = [SQL_EMBED_START, buildEntitySqlEmbedMarkdown(itemID, docId), SQL_EMBED_END].join("\n");
        const currentKd = await getBlockKramdown(docId, requestOptions);
        if (!currentKd || typeof currentKd.kramdown !== "string") {
            throw new AvValidationError(`无法读取待复用实体文档 (${docId}) 原文，已 Fail-Closed 中止绑定`);
        }
        initialMarkdown = currentKd.kramdown;
        const childBlocks = await getChildBlocks(docId, requestOptions);
        if (!Array.isArray(childBlocks)) {
            throw new AvValidationError(`无法读取待复用实体文档 (${docId}) 子块结构，已 Fail-Closed 中止绑定`);
        }
        const hasControlledSummary = currentKd.kramdown.includes(SUMMARY_START);
        if (!hasControlledSummary) {
            await appendBlock(docId, `${summaryMd}\n\n${rowLogsMd ?? ""}\n\n${sqlMd}`.trim(), requestOptions);
        } else {
            const merged = mergeControlledSectionsPreservingNotes(currentKd.kramdown, {
                summaryMarkdown: summaryMd,
                rowLogsMarkdown: rowLogsMd,
                sqlEmbedMarkdown: sqlMd,
            });
            if (merged !== currentKd.kramdown) {
                // 复用路径原地写回受控区合并结果（保留用户手写笔记），不再 appendBlock 重复追加摘要/流水/SQL 嵌入块
                await updateBlock(docId, merged, requestOptions);
            }
        }
    } else {
        const parentHPath = await resolveEntityTargetParentHPath(moduleId, dbRef, rootPath, moduleTitle, requestOptions);
        const leaf = sanitizeEntityFileSegment(title);
        hpath = disambiguateOnConflict
            ? `${parentHPath}/${leaf} (${itemID.slice(-4)})`
            : await buildUniqueEntityHPath(boundary.notebookId, parentHPath, title, itemID, requestOptions);

        initialMarkdown = buildEntityDocMarkdown({
            moduleId,
            itemID,
            title,
            row,
            columns: dbRef.columns,
            rowLog,
            t,
            members,
        });
        docId = await createDocWithMd(boundary.notebookId, hpath, initialMarkdown, {
            ...requestOptions,
            idempotencyKey: requestOptions?.idempotencyKey ?? `entity-doc:create:${moduleId}:${itemID}`,
        });
        createdNewDoc = true;
    }

    try {
        await setBlockAttrs(docId, attrs, requestOptions);
        await batchReplaceAttributeViewBlocks(
            dbRef.avId,
            [{ [itemID]: docId }],
            {
                ...requestOptions,
                isDetached: false,
                idempotencyKey: requestOptions?.idempotencyKey
                    ? `${requestOptions.idempotencyKey}:bind`
                    : `entity-doc:bind:${dbRef.avId}:${itemID}:${docId}`,
            },
        );
    } catch (err) {
        if (createdNewDoc && docId) {
            // 新建文档在属性写入或 AV 绑定失败时无补偿会留下孤儿文档，重试还会再建一篇；失败即尽力清理新建文档
            try {
                await safeRemoveEntityDoc(boundary.notebookId, docId);
            } catch { /* 保留原始错误，清理失败不掩盖根因 */ }
        }
        throw err;
    }

    return {
        docId,
        hpath,
        notebookId: boundary.notebookId,
        encrypted: boundary.encrypted,
        reused,
        initialMarkdown,
    };
}

export async function findBoundEntityDocByEntityId(
    itemID: string,
    requestOptions?: RequestOptions,
): Promise<string | null> {
    if (!itemID) return null;
    try {
        const safeId = sanitizeEmbedSqlParam(itemID);
        const rows = await sql<{ id: string }>(
            `SELECT id FROM blocks WHERE type='d' AND instr(ial, '${ENTITY_DOC_ATTR_ENTITY_ID}="${safeId}"') > 0 LIMIT 1`,
            requestOptions,
        );
        return Array.isArray(rows) && rows[0]?.id ? rows[0].id : null;
    } catch {
        return null;
    }
}

/**
 * 新建记录后按需自动为 10 张 `ready` 台账建档并原子绑定（仅在目标 ref 具备完整笔记本上下文时激活，
 * 保障极简单元测试 mock 不被多余文档 API 打断；若显式传入 forceBind 则严格 fail-closed）。
 */
export async function maybeBindNewEntityRow(options: {
    plugin?: any;
    moduleId: string;
    ref?: DbRef;
    itemID: string;
    title: string;
    fields?: Record<string, unknown>;
    t?: (k: string) => string;
    forceBind?: boolean;
}): Promise<{ bound: boolean; docId?: string }> {
    const { plugin, moduleId, ref, itemID, title, t, forceBind } = options;
    if (!isReadyEntityModule(moduleId) || !ref?.avId || !itemID) {
        return { bound: false };
    }
    const hasDocContext = Boolean(ref.notebook && ref.docId);
    if (!hasDocContext && !forceBind && !plugin?.app) {
        return { bound: false };
    }

    const existingDocId = await findBoundEntityDocByEntityId(itemID);
    if (existingDocId) {
        await assertSameEncryptionBoundary({ dbRef: ref, targetDocId: existingDocId });
        return { bound: true, docId: existingDocId };
    }

    const res = await createAndBindEntityDocForRow({
        moduleId,
        dbRef: ref,
        itemID,
        title: title || "未命名档案",
        rootPath: plugin?.settings?.rootPath,
        moduleTitle: t ? t(`module.${moduleId}`) : undefined,
        t,
        members: plugin?.settings?.members,
    });
    return { bound: true, docId: res.docId };
}

/**
 * 更新实体 .sy 文档的只读受控摘要区（绝对不破坏用户手写笔记区）。
 */
export async function syncEntityDocSummary(options: {
    moduleId: string;
    docId: string;
    title: string;
    row?: AvRow;
    columns?: Record<string, string>;
    t?: (k: string) => string;
    members?: Array<{ id: string; avItemId?: string; name: string }>;
}): Promise<boolean> {
    const { moduleId, docId, title, row, columns, t, members } = options;
    if (!docId || !isReadyEntityModule(moduleId)) return false;
    try {
        const blocks = await getChildBlocks(docId, { retries: 0 }).catch(() => null);
        if (!Array.isArray(blocks) || blocks.length === 0) return false;
        const summaryMd = buildEntitySummarySectionMarkdown({
            moduleId,
            title,
            row,
            columns,
            t,
            members,
        });
        const summaryBlock = blocks.find((b) =>
            String(b.ial ?? "").includes('custom-lv-zone="summary"'),
        );
        if (summaryBlock?.id) {
            const wrapped = `{{{row\n${summaryMd}\n}}}\n{: id="${summaryBlock.id}" custom-lv-zone="summary"}`;
            await updateBlock(summaryBlock.id, wrapped, { retries: 0 });
            return true;
        }
        return false;
    } catch (err) {
        if (isHostReadOnlyWriteBlocked(err)) throw err;
        return false;
    }
}

export interface EntityDocSnapshot {
    docId: string;
    notebook: string;
    hpath: string;
    title: string;
    kramdown: string;
    attrs: Record<string, string>;
    isManagedEntityDoc: boolean;
}

/**
 * 读取实体 .sy 文档完整快照（含用户手写正文、标题、hpath 与受控属性），供回收站打包保护使用。
 */
export async function captureEntityDocSnapshot(
    docId: string,
    fallbackNotebook?: string,
    fallbackTitle = "",
): Promise<EntityDocSnapshot | null> {
    if (!docId) return null;
    try {
        const [kdRes, attrsRes, hpathRes, boxRows] = await Promise.all([
            getBlockKramdown(docId, { retries: 0 }),
            getBlockAttrs(docId, { retries: 0 }),
            getHPathByID(docId, { retries: 0 }).catch(() => ""),
            sql<{ box: string }>(`SELECT box FROM blocks WHERE id='${sanitizeEmbedSqlParam(docId)}' LIMIT 1`, { retries: 0 }).catch(() => []),
        ]);
        if (!kdRes || typeof kdRes.kramdown !== "string" || !attrsRes || typeof attrsRes !== "object") {
            return null;
        }
        const notebook = String(boxRows?.[0]?.box ?? fallbackNotebook ?? "").trim();
        const attrs = attrsRes;
        const kramdown = kdRes.kramdown;
        if (!kramdown && !hpathRes) return null;
        return {
            docId,
            notebook,
            hpath: String(hpathRes || ""),
            title: fallbackTitle,
            kramdown,
            attrs,
            isManagedEntityDoc: isManagedEntityDocAttrs(attrs),
        };
    } catch {
        return null;
    }
}

async function safeRemoveEntityDoc(notebook: string, docId: string): Promise<{ removed: boolean; attemptedPath: string; error?: string }> {
    if (!notebook || !docId) {
        return { removed: false, attemptedPath: docId || "", error: "missing notebook or docId" };
    }
    let attemptedPath = `/${docId}.sy`;
    try {
        const pRows = await sql<{ parent_id?: string; path?: string }>(
            `SELECT parent_id, path FROM blocks WHERE id='${sanitizeEmbedSqlParam(docId)}' LIMIT 1`,
            { retries: 0 },
        ).catch(() => []);
        const docPath = pRows?.[0]?.path;
        if (docPath) {
            attemptedPath = docPath;
            try {
                await removeDoc(notebook, docPath, { retries: 0 });
                return { removed: true, attemptedPath };
            } catch { /* try fallbacks */ }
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

/**
 * 删实体文档/绑定行时同步调用 /api/av/removeAttributeViewBlocks 清理 AV 绑定关系与非主列孤儿细胞，
 * 不留残影行；同时仅清理受控托管 .sy 文档，绝不误删用户原有独立文档；清理失败显式返回警告不静默吞错。
 */
export async function deleteBoundEntityRowAndCleanup(options: {
    avId: string;
    itemID: string;
    row?: AvRow;
    primaryKeyID?: string;
    fallbackNotebook?: string;
    deleteManagedDoc?: boolean;
}): Promise<{
    entityDocSnapshot: EntityDocSnapshot | null;
    removedAvRow: boolean;
    removedEntityDoc: boolean;
    warnings: string[];
}> {
    const { avId, itemID, row, primaryKeyID, fallbackNotebook, deleteManagedDoc = true } = options;
    const binding = inspectRowEntityBinding(row, primaryKeyID);
    let entityDocSnapshot: EntityDocSnapshot | null = null;
    if (binding.bound && binding.docId) {
        entityDocSnapshot = await captureEntityDocSnapshot(binding.docId, fallbackNotebook, binding.title);
        if (!entityDocSnapshot) {
            throw new AvValidationError(`无法捕获绑定实体文档 (${binding.docId}) 快照，已 Fail-Closed 中止删除`);
        }
    }

    await removeLedgerRows(avId, [itemID], {
        idempotencyKey: `entity:delete:${avId}:${itemID}:${Date.now()}`,
        retries: 1,
    });

    let removedEntityDoc = false;
    const warnings: string[] = [];
    if (deleteManagedDoc && entityDocSnapshot?.isManagedEntityDoc && entityDocSnapshot.notebook) {
        const rm = await safeRemoveEntityDoc(entityDocSnapshot.notebook, entityDocSnapshot.docId);
        removedEntityDoc = rm.removed;
        if (!rm.removed) {
            const warnMsg = `实体文档清理失败（残余路径 ${rm.attemptedPath}，docId=${entityDocSnapshot.docId}）：${rm.error || "unknown"}`;
            warnings.push(warnMsg);
            console.warn("[LvHome]", warnMsg);
        }
    }

    return {
        entityDocSnapshot,
        removedAvRow: true,
        removedEntityDoc,
        warnings,
    };
}
