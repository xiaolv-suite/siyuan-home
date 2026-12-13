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
    STUDY_SCORE_KIND_OPTIONS,
    STUDY_SCORE_STATUS_OPTIONS,
    STUDY_SOURCE_OPTIONS,
    STUDY_SUBJECT_OPTIONS,
    type StudyScoreKind,
} from "@/core/schema-catalog";
import { cellContentText, relationCellBlockIDs, selectCellContent, type AvCellLike } from "@/core/avcell";
import { deriveTerm, parseStudyDate } from "./study-term";
import {
    DEFAULT_STUDY_SCALE_ID,
    LEGACY_CN_LEVEL_SCALE_ID,
    LEGACY_PERCENT_SCALE_ID,
    findStudyScale,
    findStudyScaleValue,
    type StudyScale,
} from "./study-scale";

export const STUDY_SUBJECTS = STUDY_SUBJECT_OPTIONS;
export const STUDY_EXAM_TYPES = STUDY_EXAM_TYPE_OPTIONS;
export const STUDY_SCORE_STATUSES = STUDY_SCORE_STATUS_OPTIONS;
export const STUDY_HW_TYPES = STUDY_HW_TYPE_OPTIONS;
export const STUDY_HW_STATUSES = STUDY_HW_STATUS_OPTIONS;
export const STUDY_GRADE_LEVELS = STUDY_GRADE_LEVEL_OPTIONS;
export const STUDY_SCORE_KINDS = STUDY_SCORE_KIND_OPTIONS;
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
export type { StudyScoreKind };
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
const SCORE_KIND_SET = new Set<string>(STUDY_SCORE_KINDS);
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
export function isStudyScoreKind(value: unknown): value is StudyScoreKind {
    return typeof value === "string" && SCORE_KIND_SET.has(value);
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
    /** 1.0a：有效评分方式（显式列优先，否则由分数/量表推导；只读，不回写三列） */
    scoreKind?: StudyScoreKind;
    /** 1.0a：有效等级代码，已按量表规范化；无等级时为空 */
    grade?: string;
    /** 1.0a：有效量表 id；旧行是 `legacy-cn-level` / `legacy-percent` */
    gradeScale?: string;
    classAvg?: number | null;
    classRank?: number | null;
    gradeRank?: number | null;
    source?: StudySource;
    extId?: string;
    attachments?: string[];
    tags?: string[];
    note?: string;
}

/* ── 1.0a / WO-16-02：等级量表 → 有效评分方式/等级/量表（只推导，不回写） ── */

/** 12.15.2 `grade_level` 8 值在读路径上的等效 code（A–D 与 优/良/合格/待合格）。 */
export const LEGACY_CN_LEVEL_CODES: Record<StudyGradeLevel, string> = {
    a: "A", b: "B", c: "C", d: "D",
    excellent: "优", good: "良", pass: "合格", fail: "待合格",
};

/**
 * 反向映射：可被 legacy `grade_level` 表示的等级 code → 旧枚举值。
 * `A*` / `9` / `7` / `P` 等不可表示，故意不在表内：镜像时留空，不静默降档。
 */
export const LEGACY_GRADE_LEVEL_BY_CODE: Record<string, StudyGradeLevel> = {
    A: "a", B: "b", C: "c", D: "d",
    优: "excellent", 良: "good", 合格: "pass", 待合格: "fail",
};

/**
 * legacy 两个量表的只读视图：**不进** `STUDY_SCALES`（内置目录仍是 9 套），
 * 只用于读路径给旧行归桶，让 12.15.2 的数据有可解释的量表与档位（plan §2.4 / §4.0）。
 */
export const LEGACY_CN_LEVEL_SCALE: StudyScale = {
    id: LEGACY_CN_LEVEL_SCALE_ID,
    kind: "descriptor",
    label: "等级（旧）",
    labelKey: "study.scale.legacy-cn-level",
    ordinal: true,
    values: [
        { code: "A", order: 4 }, { code: "B", order: 3 }, { code: "C", order: 2 }, { code: "D", order: 1 },
        { code: "优", order: 4 }, { code: "良", order: 3 }, { code: "合格", order: 2 }, { code: "待合格", order: 1 },
    ],
    builtIn: true,
};

export const LEGACY_PERCENT_SCALE: StudyScale = {
    id: LEGACY_PERCENT_SCALE_ID,
    kind: "percent",
    label: "百分制（旧）",
    labelKey: "study.scale.legacy-percent",
    ordinal: false,
    values: [],
    builtIn: true,
};

/** 内置量表 + 两个 legacy 量表；未知 id 返回 undefined（不改 `findStudyScale` 的语义）。 */
export function findStudyScaleWithLegacy(scaleId: string | null | undefined): StudyScale | undefined {
    const key = String(scaleId ?? "").trim();
    if (!key) return undefined;
    if (key === LEGACY_CN_LEVEL_SCALE_ID) return LEGACY_CN_LEVEL_SCALE;
    if (key === LEGACY_PERCENT_SCALE_ID) return LEGACY_PERCENT_SCALE;
    return findStudyScale(key);
}

/** 与 `scorePercent` 同口径：有可计算的百分制分数（满分 > 0、分数不越界）。 */
function hasPercentScore(score: number | null | undefined, fullScore: number | null | undefined): boolean {
    if (score === null || score === undefined || fullScore === null || fullScore === undefined) return false;
    if (!Number.isFinite(score) || !Number.isFinite(fullScore)) return false;
    return fullScore > 0 && score >= 0 && score <= fullScore;
}

export interface StudyGradeResolution {
    /** 有效评分方式：显式列 > 「有百分制分数 → percent」 > 量表 kind */
    scoreKind: StudyScoreKind;
    /** 有效等级代码（已按量表规范化为 values 里的 code）；无等级时 undefined */
    grade?: string;
    /** 有效量表 id；只有百分制的旧行是 `legacy-percent` */
    gradeScale: string;
}

/**
 * 一行成绩的「有效评分方式 / 等级 / 量表」。
 * - 新行：`grade` + `grade_scale` 直接用；量表未知时回退默认量表，等级原样保留（不丢历史值）。
 * - 旧行：只有 `grade_level` → `legacy-cn-level`；只有 `score/full_score` → `legacy-percent`。
 * - 分数与等级并存时以百分制为主（`scoreKind=percent`），等级仍作为附注可显示。
 * - 只推导、不回写三列（plan §2.4「读取层派生有效 kind、不回写」）。
 */
export function resolveStudyGrade(input: {
    scoreKind?: string | null;
    grade?: string | null;
    gradeScale?: string | null;
    gradeLevel?: string | null;
    score?: number | null;
    fullScore?: number | null;
}): StudyGradeResolution {
    const explicitKind = isStudyScoreKind(input.scoreKind) ? input.scoreKind : null;
    const rawGrade = String(input.grade ?? "").trim();
    const rawScale = String(input.gradeScale ?? "").trim();
    const percentFirst: StudyScoreKind = "percent";

    if (rawGrade) {
        const requested = findStudyScaleWithLegacy(rawScale);
        if (requested) {
            const known = findStudyScaleValue(requested, rawGrade);
            return {
                scoreKind: explicitKind ?? (hasPercentScore(input.score, input.fullScore) ? percentFirst : requested.kind),
                grade: known?.code ?? rawGrade,
                gradeScale: requested.id,
            };
        }
        // 量表缺失/未知：先按默认量表规范化，再退回旧中文等级，最后保留原值（不裁剪）。
        const fallback = findStudyScale(DEFAULT_STUDY_SCALE_ID);
        const inDefault = fallback ? findStudyScaleValue(fallback, rawGrade) : undefined;
        const inLegacy = findStudyScaleValue(LEGACY_CN_LEVEL_SCALE, rawGrade);
        const resolvedScale = inDefault ? fallback! : inLegacy ? LEGACY_CN_LEVEL_SCALE : fallback;
        const code = inDefault?.code ?? inLegacy?.code ?? rawGrade;
        const scaleKind: StudyScoreKind = resolvedScale ? resolvedScale.kind : "descriptor";
        return {
            scoreKind: explicitKind ?? (hasPercentScore(input.score, input.fullScore) ? percentFirst : scaleKind),
            grade: code,
            gradeScale: resolvedScale ? resolvedScale.id : DEFAULT_STUDY_SCALE_ID,
        };
    }

    if (isStudyGradeLevel(input.gradeLevel)) {
        return {
            scoreKind: explicitKind ?? (hasPercentScore(input.score, input.fullScore) ? percentFirst : LEGACY_CN_LEVEL_SCALE.kind),
            grade: LEGACY_CN_LEVEL_CODES[input.gradeLevel],
            gradeScale: LEGACY_CN_LEVEL_SCALE_ID,
        };
    }

    return { scoreKind: explicitKind ?? percentFirst, gradeScale: LEGACY_PERCENT_SCALE_ID };
}

/**
 * 写路径镜像：等级 code 能被 legacy `grade_level` 表示时返回旧枚举值，否则 null。
 * 用于 1.0a 新行给 12.15.2 客户端留一个可读的粗略视图（`A*`/`7`/`9` 不降档）。
 */
export function studyGradeLevelMirror(
    scaleId: string | null | undefined,
    code: string | null | undefined,
): StudyGradeLevel | null {
    const scale = findStudyScaleWithLegacy(scaleId);
    const raw = String(code ?? "").trim();
    if (!scale || !raw) return null;
    const known = findStudyScaleValue(scale, raw);
    if (!known) return null;
    return LEGACY_GRADE_LEVEL_BY_CODE[known.code] ?? null;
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
    const score = numberCell(row, columns, "score");
    const fullScore = numberCell(row, columns, "full_score");
    // 1.0a：三列为可选新列，缺映射（旧台账未升级）时按空值读，走 legacy fallback。
    const gradeInfo = resolveStudyGrade({
        scoreKind: selectText(row, columns, "score_kind"),
        grade: textCell(row, columns, "grade"),
        gradeScale: textCell(row, columns, "grade_scale"),
        gradeLevel,
        score,
        fullScore,
    });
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
        score,
        fullScore,
        gradeLevel: isStudyGradeLevel(gradeLevel) ? gradeLevel : undefined,
        scoreKind: gradeInfo.scoreKind,
        grade: gradeInfo.grade,
        gradeScale: gradeInfo.gradeScale,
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
