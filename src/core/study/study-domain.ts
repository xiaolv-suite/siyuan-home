/**
 * 孩子学习档案领域模型（12.15）：
 * 枚举常量复用 schema 单源，提供类型守卫、中文显示名与成绩/作业行视图类型。
 * 纯模型层，不依赖思源 API、网络或存储。
 */
import {
    STUDY_EXAM_TYPE_OPTIONS,
    STUDY_GRADE_LEVEL_OPTIONS,
    STUDY_HW_SOURCE_OPTIONS,
    STUDY_HW_STATUS_OPTIONS,
    STUDY_HW_TYPE_OPTIONS,
    STUDY_INDEPENDENCE_OPTIONS,
    STUDY_QUALITY_OPTIONS,
    STUDY_SCORE_STATUS_OPTIONS,
    STUDY_SOURCE_OPTIONS,
    STUDY_SUBJECT_OPTIONS,
} from "@/core/schema-catalog";
import { cellContentText, relationCellBlockIDs, selectCellContent, type AvCellLike } from "@/core/avcell";
import { deriveTerm, parseStudyDate } from "./study-term";

export const STUDY_SUBJECTS = STUDY_SUBJECT_OPTIONS;
export const STUDY_EXAM_TYPES = STUDY_EXAM_TYPE_OPTIONS;
export const STUDY_SCORE_STATUSES = STUDY_SCORE_STATUS_OPTIONS;
export const STUDY_HW_TYPES = STUDY_HW_TYPE_OPTIONS;
export const STUDY_HW_STATUSES = STUDY_HW_STATUS_OPTIONS;
export const STUDY_GRADE_LEVELS = STUDY_GRADE_LEVEL_OPTIONS;
export const STUDY_INDEPENDENCE_LEVELS = STUDY_INDEPENDENCE_OPTIONS;
export const STUDY_QUALITIES = STUDY_QUALITY_OPTIONS;
export const STUDY_SOURCES = STUDY_SOURCE_OPTIONS;
export const STUDY_HW_SOURCES = STUDY_HW_SOURCE_OPTIONS;

export type StudySubject =
    | "chinese" | "math" | "english" | "physics" | "chemistry" | "biology" | "politics" | "history"
    | "geography" | "science" | "it" | "pe" | "music" | "art" | "labor" | "other";
export type StudyExamType = "unit" | "month" | "midterm" | "final" | "mock" | "zhongkao" | "gaokao" | "other";
export type StudyScoreStatus = "planned" | "taken" | "absent" | "exempt";
export type StudyHwType = "written" | "recite" | "reading" | "practice" | "project" | "other";
export type StudyHwStatus = "done" | "partial" | "missing" | "exempt";
export type StudyGradeLevel = "a" | "b" | "c" | "d" | "excellent" | "good" | "pass" | "fail";
export type StudyIndependence = "independent" | "guided" | "corrected";
export type StudyQuality = "good" | "ok" | "needs_work";
export type StudySource = "manual" | "csv" | "exam";
export type StudyHwSource = "manual" | "csv";

export const STUDY_SUBJECT_LABELS: Record<StudySubject, string> = {
    chinese: "语文",
    math: "数学",
    english: "英语",
    physics: "物理",
    chemistry: "化学",
    biology: "生物",
    politics: "道德与法治",
    history: "历史",
    geography: "地理",
    science: "科学",
    it: "信息技术",
    pe: "体育",
    music: "音乐",
    art: "美术",
    labor: "劳动",
    other: "其他",
};

export const STUDY_EXAM_TYPE_LABELS: Record<StudyExamType, string> = {
    unit: "单元测试",
    month: "月考",
    midterm: "期中",
    final: "期末",
    mock: "模考",
    zhongkao: "中考",
    gaokao: "高考",
    other: "其他",
};

const SUBJECT_SET = new Set<string>(STUDY_SUBJECTS);
const EXAM_TYPE_SET = new Set<string>(STUDY_EXAM_TYPES);
const SCORE_STATUS_SET = new Set<string>(STUDY_SCORE_STATUSES);
const HW_TYPE_SET = new Set<string>(STUDY_HW_TYPES);
const HW_STATUS_SET = new Set<string>(STUDY_HW_STATUSES);
const GRADE_LEVEL_SET = new Set<string>(STUDY_GRADE_LEVELS);
const INDEPENDENCE_SET = new Set<string>(STUDY_INDEPENDENCE_LEVELS);
const QUALITY_SET = new Set<string>(STUDY_QUALITIES);
const SOURCE_SET = new Set<string>(STUDY_SOURCES);
const HW_SOURCE_SET = new Set<string>(STUDY_HW_SOURCES);

export function isStudySubject(value: unknown): value is StudySubject {
    return typeof value === "string" && SUBJECT_SET.has(value);
}
export function isStudyExamType(value: unknown): value is StudyExamType {
    return typeof value === "string" && EXAM_TYPE_SET.has(value);
}
export function isStudyScoreStatus(value: unknown): value is StudyScoreStatus {
    return typeof value === "string" && SCORE_STATUS_SET.has(value);
}
export function isStudyHwType(value: unknown): value is StudyHwType {
    return typeof value === "string" && HW_TYPE_SET.has(value);
}
export function isStudyHwStatus(value: unknown): value is StudyHwStatus {
    return typeof value === "string" && HW_STATUS_SET.has(value);
}
export function isStudyGradeLevel(value: unknown): value is StudyGradeLevel {
    return typeof value === "string" && GRADE_LEVEL_SET.has(value);
}
export function isStudyIndependence(value: unknown): value is StudyIndependence {
    return typeof value === "string" && INDEPENDENCE_SET.has(value);
}
export function isStudyQuality(value: unknown): value is StudyQuality {
    return typeof value === "string" && QUALITY_SET.has(value);
}
export function isStudySource(value: unknown): value is StudySource {
    return typeof value === "string" && SOURCE_SET.has(value);
}
export function isStudyHwSource(value: unknown): value is StudyHwSource {
    return typeof value === "string" && HW_SOURCE_SET.has(value);
}

/** 学科代码 → 中文显示名；未知值原样返回，避免吞掉历史脏数据。 */
export function studySubjectLabel(value: string | null | undefined): string {
    const text = String(value ?? "").trim();
    return isStudySubject(text) ? STUDY_SUBJECT_LABELS[text] : text;
}

/** 考试类型代码 → 中文显示名；未知值原样返回。 */
export function studyExamTypeLabel(value: string | null | undefined): string {
    const text = String(value ?? "").trim();
    return isStudyExamType(text) ? STUDY_EXAM_TYPE_LABELS[text] : text;
}

/** 成绩行视图：memberAvItemId 必须是 members 台账行的 AV itemID，不是 settings 成员 id。 */
export interface StudyScoreRow {
    itemID?: string;
    name?: string;
    memberAvItemId: string;
    date: string;
    term?: string;
    examName?: string;
    examType?: StudyExamType;
    subject: StudySubject;
    scoreStatus?: StudyScoreStatus;
    score?: number | null;
    fullScore?: number | null;
    gradeLevel?: StudyGradeLevel | null;
    classAvg?: number | null;
    classRank?: number | null;
    gradeRank?: number | null;
    source?: StudySource;
    extId?: string;
    attachments?: string[];
    tags?: string[];
    note?: string;
}

/** 作业行视图：status 口径见 plan §4.2（done/partial/missing 进分母，exempt 不计）。 */
export interface StudyHomeworkRow {
    itemID?: string;
    name?: string;
    memberAvItemId: string;
    date: string;
    term?: string;
    subject: StudySubject;
    hwType?: StudyHwType;
    hwStatus: StudyHwStatus;
    durationMin?: number | null;
    independence?: StudyIndependence | null;
    quality?: StudyQuality | null;
    source?: StudyHwSource;
    extId?: string;
    attachments?: string[];
    tags?: string[];
    note?: string;
}

/** 读取层最小 AV 行接口，避免领域模型依赖 siyuan.ts。 */
export interface StudyAvRowLike {
    itemID: string;
    cells: Record<string, AvCellLike | undefined>;
}

/** schema 列 key → AV 列 keyID（ref.columns）。缺映射时该列按空值处理。 */
export type StudyColumnMap = Record<string, string | undefined>;

function cellAt(
    row: StudyAvRowLike,
    columns: StudyColumnMap | null | undefined,
    key: string,
): AvCellLike | undefined {
    const keyID = columns?.[key];
    return keyID ? row.cells?.[keyID] : undefined;
}

function textCell(row: StudyAvRowLike, columns: StudyColumnMap | null | undefined, key: string): string {
    return cellContentText(cellAt(row, columns, key)).trim();
}

function selectText(row: StudyAvRowLike, columns: StudyColumnMap | null | undefined, key: string): string {
    return (selectCellContent(cellAt(row, columns, key)) ?? "").trim();
}

function numberCell(row: StudyAvRowLike, columns: StudyColumnMap | null | undefined, key: string): number | null {
    const cell = cellAt(row, columns, key);
    if (cell?.number?.isNotEmpty === false) return null;
    const raw = cell?.number?.content;
    if (raw === undefined || raw === null || String(raw).trim() === "") return null;
    const value = Number(raw);
    return Number.isFinite(value) ? value : null;
}

function dateCell(row: StudyAvRowLike, columns: StudyColumnMap | null | undefined, key: string): string | null {
    const raw = textCell(row, columns, key);
    if (!raw) return null;
    const candidate = /^\d{4}-\d{2}-\d{2}/.test(raw) ? raw.slice(0, 10) : raw;
    return parseStudyDate(candidate) ? candidate : null;
}

function memberCell(row: StudyAvRowLike, columns: StudyColumnMap | null | undefined): string {
    return relationCellBlockIDs(cellAt(row, columns, "member"))[0] ?? "";
}

function multiSelectCell(
    row: StudyAvRowLike,
    columns: StudyColumnMap | null | undefined,
    key: string,
): string[] | undefined {
    const list = cellAt(row, columns, key)?.mSelect
        ?.map((item) => String(item?.content ?? "").trim())
        .filter(Boolean);
    return list && list.length > 0 ? list : undefined;
}

function assetCell(
    row: StudyAvRowLike,
    columns: StudyColumnMap | null | undefined,
    key: string,
): string[] | undefined {
    const list = cellAt(row, columns, key)?.mAsset
        ?.map((item) => String(item?.content ?? item?.name ?? "").trim())
        .filter(Boolean);
    return list && list.length > 0 ? list : undefined;
}

/**
 * AV 成绩行 → StudyScoreRow。
 * 无 member 关联、无合法日期、学科缺失/越界时返回 null（由读取层计入 skipped，不伪造数据）。
 * term 为空时按日期推导；已有 term 一律保留（用户手改不自动重算）。
 */
export function normalizeStudyScoreRow(
    row: StudyAvRowLike,
    columns: StudyColumnMap | null | undefined,
): StudyScoreRow | null {
    if (!row || !columns) return null;
    const memberAvItemId = memberCell(row, columns);
    const date = dateCell(row, columns, "date");
    const subject = selectText(row, columns, "subject");
    if (!memberAvItemId || !date || !isStudySubject(subject)) return null;

    const examType = selectText(row, columns, "exam_type");
    const scoreStatus = selectText(row, columns, "score_status");
    const gradeLevel = selectText(row, columns, "grade_level");
    const source = selectText(row, columns, "x_source");
    return {
        itemID: row.itemID,
        name: textCell(row, columns, "name") || undefined,
        memberAvItemId,
        date,
        term: textCell(row, columns, "term") || deriveTerm(date) || undefined,
        examName: textCell(row, columns, "exam_name") || undefined,
        examType: examType ? (isStudyExamType(examType) ? examType : undefined) : "unit",
        subject,
        scoreStatus: scoreStatus
            ? (isStudyScoreStatus(scoreStatus) ? scoreStatus : undefined)
            : "taken",
        score: numberCell(row, columns, "score"),
        fullScore: numberCell(row, columns, "full_score"),
        gradeLevel: isStudyGradeLevel(gradeLevel) ? gradeLevel : undefined,
        classAvg: numberCell(row, columns, "class_avg"),
        classRank: numberCell(row, columns, "class_rank"),
        gradeRank: numberCell(row, columns, "grade_rank"),
        source: isStudySource(source) ? source : "manual",
        extId: textCell(row, columns, "x_ext_id") || undefined,
        attachments: assetCell(row, columns, "attachments"),
        tags: multiSelectCell(row, columns, "tags"),
        note: textCell(row, columns, "note") || undefined,
    };
}

/**
 * AV 作业行 → StudyHomeworkRow。
 * 无 member 关联、无合法日期、学科缺失/越界时返回 null；hw_status 缺省按 done。
 */
export function normalizeStudyHomeworkRow(
    row: StudyAvRowLike,
    columns: StudyColumnMap | null | undefined,
): StudyHomeworkRow | null {
    if (!row || !columns) return null;
    const memberAvItemId = memberCell(row, columns);
    const date = dateCell(row, columns, "date");
    const subject = selectText(row, columns, "subject");
    if (!memberAvItemId || !date || !isStudySubject(subject)) return null;

    const hwType = selectText(row, columns, "hw_type");
    const hwStatus = selectText(row, columns, "hw_status");
    const independence = selectText(row, columns, "independence");
    const quality = selectText(row, columns, "quality");
    const source = selectText(row, columns, "x_source");
    return {
        itemID: row.itemID,
        name: textCell(row, columns, "name") || undefined,
        memberAvItemId,
        date,
        term: textCell(row, columns, "term") || deriveTerm(date) || undefined,
        subject,
        hwType: hwType ? (isStudyHwType(hwType) ? hwType : undefined) : "written",
        hwStatus: isStudyHwStatus(hwStatus) ? hwStatus : "done",
        durationMin: numberCell(row, columns, "duration_min"),
        independence: isStudyIndependence(independence) ? independence : undefined,
        quality: isStudyQuality(quality) ? quality : undefined,
        source: isStudyHwSource(source) ? source : "manual",
        extId: textCell(row, columns, "x_ext_id") || undefined,
        attachments: assetCell(row, columns, "attachments"),
        tags: multiSelectCell(row, columns, "tags"),
        note: textCell(row, columns, "note") || undefined,
    };
}
