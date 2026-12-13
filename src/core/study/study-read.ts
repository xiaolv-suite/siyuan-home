/**
 * 学业读取模型（12.15）：
 * - 复用 renderLedgerAll 全量读取 + ledger-read-cache 短 TTL/并发合并；
 * - 按 members 台账 avItemId + term 过滤，A/B 孩子天然隔离；
 * - AV 行经 study-domain 归一化，异常行计入 skipped，不伪造空成功；
 * - 列表默认 200 行/页，首屏只渲染当前页；KPI/趋势用 *All 读取；
 * - schooling 只读投影，不写回、不重算字段；
 * - 写后调用 invalidateStudyReadCache(avId)（或 invalidateStudyCaches）失效缓存。
 */
import type { DbRef, HomeSettings } from "@/types";
import { renderLedgerAll } from "@/core/siyuan";
import { invalidateSharedLedgerCache, readLedgerCoalesced, type LedgerReadLike } from "@/core/ledger-read-cache";
import { cellContentText, relationCellBlockIDs, selectCellContent } from "@/core/avcell";
import {
    normalizeStudyHomeworkRow,
    normalizeStudyScoreRow,
    type StudyAvRowLike,
    type StudyColumnMap,
    type StudyHomeworkRow,
    type StudyScoreRow,
} from "./study-domain";

export const STUDY_PAGE_SIZE = 200;

export type StudyRenderLedgerFn = (avId: string) => Promise<LedgerReadLike>;

export type StudyReadWarning =
    | "member-not-synced"
    | "not-provisioned"
    | "missing-columns"
    | "incomplete"
    | "read-failed";

export interface StudyReadConfig {
    settings: Pick<HomeSettings, "dbRefs"> | null | undefined;
    /** 测试/预览注入；默认 renderLedgerAll */
    renderLedgerAllFn?: StudyRenderLedgerFn;
    /** 共享读取缓存 TTL；默认 5000ms */
    ttlMs?: number;
    /** 测试注入的当前时间（缓存命中判断） */
    nowMs?: number;
}

export interface StudyFilter {
    memberAvItemId: string;
    /** `null`/空/`all` = 全部学期；否则精确匹配 YYYY-YYYY-S */
    term?: string | null;
}

export interface StudyPageOptions extends StudyFilter {
    page?: number;
    pageSize?: number;
}

export interface StudyRowsResult<T> {
    rows: T[];
    total: number;
    empty: boolean;
    complete: boolean;
    warning?: StudyReadWarning;
    /** 归一化失败被跳过的行数（缺 member/date/subject 等） */
    skipped: number;
}

export interface StudyPageResult<T> extends StudyRowsResult<T> {
    page: number;
    pageSize: number;
    hasMore: boolean;
}

export interface StudySchoolingProjection {
    itemID: string;
    name?: string;
    school?: string;
    grade?: string;
    category?: string;
    status?: string;
    teacher?: string;
    enrollYear?: number | null;
    examDate?: string;
}

interface RawLedger {
    rows: StudyAvRowLike[];
    columns: StudyColumnMap;
    complete: boolean;
    warning?: StudyReadWarning;
}

interface NormalizedLedger<T> {
    rows: T[];
    complete: boolean;
    warning?: StudyReadWarning;
    skipped: number;
}

function moduleRef(config: StudyReadConfig, moduleId: string): DbRef | undefined {
    return config?.settings?.dbRefs?.[moduleId];
}

/**
 * 学业读取使用的 renderLedgerAll：
 * - 调用方注入（测试/预览）原样使用；
 * - 生产默认按模块 avBlockId 传 blockID——3.9 加密本/文档内 AV 不带 blockID 会读空或报错；
 * - 按 blockID 缓存包装函数，保证 ledger-read-cache 的 WeakMap 缓存键稳定。
 */
const renderFnByBlockId = new Map<string, StudyRenderLedgerFn>();
function studyRenderFn(config: StudyReadConfig, avBlockId: string | undefined): StudyRenderLedgerFn {
    if (config.renderLedgerAllFn) return config.renderLedgerAllFn;
    const blockID = String(avBlockId ?? "").trim();
    if (!blockID) return renderLedgerAll;
    let cached = renderFnByBlockId.get(blockID);
    if (!cached) {
        cached = (avId: string) => renderLedgerAll(avId, 200, { blockID });
        renderFnByBlockId.set(blockID, cached);
    }
    return cached;
}

async function loadRawLedger(
    config: StudyReadConfig,
    moduleId: string,
    requiredColumns: readonly string[],
): Promise<RawLedger> {
    const ref = moduleRef(config, moduleId);
    if (!ref?.avId) {
        return { rows: [], columns: {}, complete: true, warning: "not-provisioned" };
    }
    const columns = (ref.columns ?? {}) as StudyColumnMap;
    if (requiredColumns.some((key) => !columns[key])) {
        return { rows: [], columns, complete: true, warning: "missing-columns" };
    }
    const render = studyRenderFn(config, ref.avBlockId);
    try {
        const res = await readLedgerCoalesced(render, ref.avId, {
            ttlMs: config.ttlMs,
            nowMs: config.nowMs,
        });
        const rows = (res?.rows ?? []) as StudyAvRowLike[];
        const complete = res?.complete !== false;
        return {
            rows,
            columns,
            complete,
            ...(complete ? {} : { warning: "incomplete" as const }),
        };
    } catch {
        return { rows: [], columns, complete: false, warning: "read-failed" };
    }
}

/**
 * EN-01 Wave 1b：最近一次学业台账读取摘要，供全生态 Doctor 只读探针使用。
 * 只记录计数与告警码，不含任何行正文；不参与业务判断。
 */
export const lastStudyReadStatus: {
    moduleId: string;
    complete: boolean;
    warning?: string;
    skipped: number;
    rows: number;
    at: number;
} = { moduleId: "", complete: true, skipped: 0, rows: 0, at: 0 };

async function loadNormalized<T>(
    config: StudyReadConfig,
    moduleId: string,
    requiredColumns: readonly string[],
    normalize: (row: StudyAvRowLike, columns: StudyColumnMap) => T | null,
): Promise<NormalizedLedger<T>> {
    const raw = await loadRawLedger(config, moduleId, requiredColumns);
    let result: NormalizedLedger<T>;
    if (raw.warning === "not-provisioned" || raw.warning === "missing-columns" || raw.warning === "read-failed") {
        result = { rows: [], complete: raw.complete, warning: raw.warning, skipped: 0 };
    } else {
        const rows: T[] = [];
        let skipped = 0;
        for (const rawRow of raw.rows) {
            const row = normalize(rawRow, raw.columns);
            if (row) rows.push(row);
            else skipped++;
        }
        result = { rows, complete: raw.complete, warning: raw.warning, skipped };
    }
    lastStudyReadStatus.moduleId = moduleId;
    lastStudyReadStatus.complete = result.complete;
    lastStudyReadStatus.warning = result.warning;
    lastStudyReadStatus.skipped = result.skipped;
    lastStudyReadStatus.rows = result.rows.length;
    lastStudyReadStatus.at = Date.now();
    return result;
}

function memberFilter(filter: StudyFilter): string {
    return String(filter.memberAvItemId ?? "").trim();
}

function termFilter(filter: StudyFilter): string | null {
    const term = String(filter.term ?? "").trim();
    return term && term !== "all" ? term : null;
}

function filterByMemberTerm<T extends { memberAvItemId: string; term?: string }>(
    rows: T[],
    filter: StudyFilter,
): T[] {
    const member = memberFilter(filter);
    if (!member) return [];
    const term = termFilter(filter);
    return rows.filter((row) => row.memberAvItemId === member && (!term || row.term === term));
}

function sortScoreRows(rows: StudyScoreRow[]): StudyScoreRow[] {
    return [...rows].sort(
        (a, b) =>
            b.date.localeCompare(a.date) ||
            String(a.examName ?? "").localeCompare(String(b.examName ?? "")) ||
            a.subject.localeCompare(b.subject) ||
            String(a.itemID ?? "").localeCompare(String(b.itemID ?? "")),
    );
}

function sortHomeworkRows(rows: StudyHomeworkRow[]): StudyHomeworkRow[] {
    return [...rows].sort(
        (a, b) =>
            b.date.localeCompare(a.date) ||
            a.subject.localeCompare(b.subject) ||
            String(a.itemID ?? "").localeCompare(String(b.itemID ?? "")),
    );
}

function normalizePage(value: number | undefined): number {
    if (value === undefined || !Number.isFinite(value)) return 1;
    return Math.max(1, Math.floor(value));
}

function normalizePageSize(value: number | undefined): number {
    if (value === undefined || !Number.isFinite(value)) return STUDY_PAGE_SIZE;
    return Math.max(1, Math.min(STUDY_PAGE_SIZE, Math.floor(value)));
}

function emptyRows<T>(warning?: StudyReadWarning, complete = true): StudyRowsResult<T> {
    return { rows: [], total: 0, empty: true, complete, warning, skipped: 0 };
}

function emptyPage<T>(
    page: number,
    pageSize: number,
    warning?: StudyReadWarning,
    complete = true,
): StudyPageResult<T> {
    return {
        rows: [],
        total: 0,
        empty: true,
        complete,
        warning,
        skipped: 0,
        page,
        pageSize,
        hasMore: false,
    };
}

function pageResult<T>(
    rows: T[],
    page: number,
    pageSize: number,
    meta: { complete: boolean; warning?: StudyReadWarning; skipped: number },
): StudyPageResult<T> {
    const start = (page - 1) * pageSize;
    const pageRows = rows.slice(start, start + pageSize);
    return {
        rows: pageRows,
        total: rows.length,
        empty: rows.length === 0,
        complete: meta.complete,
        warning: meta.warning,
        skipped: meta.skipped,
        page,
        pageSize,
        hasMore: start + pageRows.length < rows.length,
    };
}

/** 成绩列表（分页，默认 200 行/页）；只返回指定孩子 + 学期的行。 */
export async function readStudyScores(
    config: StudyReadConfig,
    options: StudyPageOptions,
): Promise<StudyPageResult<StudyScoreRow>> {
    const page = normalizePage(options.page);
    const pageSize = normalizePageSize(options.pageSize);
    if (!memberFilter(options)) return emptyPage(page, pageSize, "member-not-synced");
    const loaded = await loadNormalized<StudyScoreRow>(
        config,
        "study-scores",
        ["member", "date", "subject"],
        normalizeStudyScoreRow,
    );
    const rows = sortScoreRows(filterByMemberTerm(loaded.rows, options));
    return pageResult(rows, page, pageSize, loaded);
}

/** 成绩全量（KPI/趋势用）；不分页，调用方负责按需渲染。 */
export async function readStudyScoresAll(
    config: StudyReadConfig,
    filter: StudyFilter,
): Promise<StudyRowsResult<StudyScoreRow>> {
    if (!memberFilter(filter)) return emptyRows("member-not-synced");
    const loaded = await loadNormalized<StudyScoreRow>(
        config,
        "study-scores",
        ["member", "date", "subject"],
        normalizeStudyScoreRow,
    );
    const rows = sortScoreRows(filterByMemberTerm(loaded.rows, filter));
    return {
        rows,
        total: rows.length,
        empty: rows.length === 0,
        complete: loaded.complete,
        warning: loaded.warning,
        skipped: loaded.skipped,
    };
}

/** 作业列表（分页，默认 200 行/页）；只返回指定孩子 + 学期的行。 */
export async function readStudyHomework(
    config: StudyReadConfig,
    options: StudyPageOptions,
): Promise<StudyPageResult<StudyHomeworkRow>> {
    const page = normalizePage(options.page);
    const pageSize = normalizePageSize(options.pageSize);
    if (!memberFilter(options)) return emptyPage(page, pageSize, "member-not-synced");
    const loaded = await loadNormalized<StudyHomeworkRow>(
        config,
        "study-homework",
        ["member", "date", "subject"],
        normalizeStudyHomeworkRow,
    );
    const rows = sortHomeworkRows(filterByMemberTerm(loaded.rows, options));
    return pageResult(rows, page, pageSize, loaded);
}

/** 作业全量（完成率/近 14 天用）；不分页。 */
export async function readStudyHomeworkAll(
    config: StudyReadConfig,
    filter: StudyFilter,
): Promise<StudyRowsResult<StudyHomeworkRow>> {
    if (!memberFilter(filter)) return emptyRows("member-not-synced");
    const loaded = await loadNormalized<StudyHomeworkRow>(
        config,
        "study-homework",
        ["member", "date", "subject"],
        normalizeStudyHomeworkRow,
    );
    const rows = sortHomeworkRows(filterByMemberTerm(loaded.rows, filter));
    return {
        rows,
        total: rows.length,
        empty: rows.length === 0,
        complete: loaded.complete,
        warning: loaded.warning,
        skipped: loaded.skipped,
    };
}

function readSchoolingText(row: StudyAvRowLike, columns: StudyColumnMap, key: string): string {
    return cellContentText(row.cells?.[columns[key] ?? ""]).trim();
}

function normalizeSchoolingRow(
    row: StudyAvRowLike,
    columns: StudyColumnMap,
): StudySchoolingProjection | null {
    const memberAvItemId = relationCellBlockIDs(row.cells?.[columns.member ?? ""])[0] ?? "";
    if (!memberAvItemId) return null;
    const enrollRaw = row.cells?.[columns.enroll_year ?? ""]?.number;
    const enrollYear = enrollRaw?.isNotEmpty === false || enrollRaw?.content === undefined
        ? null
        : Number(enrollRaw.content);
    const examRaw = readSchoolingText(row, columns, "exam_date");
    const examDate = /^\d{4}-\d{2}-\d{2}/.test(examRaw) ? examRaw.slice(0, 10) : undefined;
    return {
        itemID: row.itemID,
        name: readSchoolingText(row, columns, "name") || undefined,
        school: readSchoolingText(row, columns, "school") || undefined,
        grade: readSchoolingText(row, columns, "grade") || undefined,
        category: (selectCellContent(row.cells?.[columns.category ?? ""]) ?? "").trim() || undefined,
        status: (selectCellContent(row.cells?.[columns.status ?? ""]) ?? "").trim() || undefined,
        teacher: readSchoolingText(row, columns, "teacher") || undefined,
        enrollYear: Number.isFinite(enrollYear) ? enrollYear : null,
        examDate,
    };
}

/** 学籍卡只读投影：只读 schooling 现有行，不修改字段、不写回。 */
export async function readStudySchooling(
    config: StudyReadConfig,
    memberAvItemId: string,
): Promise<StudyRowsResult<StudySchoolingProjection>> {
    const member = String(memberAvItemId ?? "").trim();
    if (!member) return emptyRows("member-not-synced");
    const raw = await loadRawLedger(config, "schooling", ["member"]);
    if (raw.warning === "not-provisioned" || raw.warning === "missing-columns" || raw.warning === "read-failed") {
        return emptyRows(raw.warning, raw.complete);
    }
    const rows: StudySchoolingProjection[] = [];
    let skipped = 0;
    for (const rawRow of raw.rows) {
        const project = normalizeSchoolingRow(rawRow, raw.columns);
        if (!project) {
            skipped++;
            continue;
        }
        const memberId = relationCellBlockIDs(rawRow.cells?.[raw.columns.member ?? ""])[0] ?? "";
        if (memberId === member) rows.push(project);
    }
    return {
        rows,
        total: rows.length,
        empty: rows.length === 0,
        complete: raw.complete,
        warning: raw.warning,
        skipped,
    };
}

/** 写后失效：传 avId 只清该台账；不传清全部共享读取缓存。 */
export function invalidateStudyReadCache(avId?: string): void {
    invalidateSharedLedgerCache(avId);
}

/** 按模块失效（成绩/作业/学籍）；未建库的模块跳过。 */
export function invalidateStudyCaches(config: StudyReadConfig | null | undefined): void {
    if (!config) return;
    for (const moduleId of ["study-scores", "study-homework", "schooling"]) {
        const avId = moduleRef(config, moduleId)?.avId;
        if (avId) invalidateSharedLedgerCache(avId);
    }
}
