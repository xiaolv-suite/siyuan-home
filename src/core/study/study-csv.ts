/**
 * 学业长表 CSV 导入（12.15）：
 * - 一行 = 一场考试 × 一个学科（成绩） / 一天 × 一个学科（作业）；
 * - 无 name 列时按业务规则合成 name；
 * - 注入 member relation、term、x_source=csv、x_ext_id（复用 study-key）；
 * - 宽表（一行多科）只提示转置，不自动拆列；
 * - x_* 内部列不参与映射（调用方过滤），idempotency 由 x_ext_id 承担。
 */
import type { PlannedRow } from "@/core/importer";
import { STUDY_SCORE_KIND_OPTIONS } from "@/core/schema-catalog";
import { homeworkKey, scoreKey } from "./study-key";
import { deriveTerm } from "./study-term";
import {
    findStudyScaleWithLegacy,
    isStudyScoreKind,
    resolveStudyGrade,
    studyExamTypeLabel,
    studyGradeLevelMirror,
    studySubjectLabel,
    type StudyGradeLevel,
} from "./study-domain";
import { STUDY_SCALES, findStudyScaleValue, type StudyScale } from "./study-scale";

export type StudyCsvModuleId = "study-scores" | "study-homework";

export interface StudyCsvDecorateContext {
    memberAvItemId: string;
    memberName?: string;
}

export interface StudyCsvIdempotency {
    extKey: string;
    extKeyID?: string;
    getExternalKey: (row: PlannedRow) => string;
}

export function studyCsvValue(
    row: readonly string[],
    mapping: Record<number, string | undefined>,
    key: string,
): string {
    const entry = Object.entries(mapping).find(([, target]) => target === key);
    return entry ? String(row[Number(entry[0])] ?? "").trim() : "";
}

/** 无 name 列时的行名合成；返回空串时 planImport 会跳过该行。 */
export function studyCsvName(
    moduleId: StudyCsvModuleId,
    row: readonly string[],
    mapping: Record<number, string | undefined>,
): string {
    const date = studyCsvValue(row, mapping, "date");
    const subject = studyCsvValue(row, mapping, "subject");
    if (!date || !subject) return "";
    const subjectText = studySubjectLabel(subject) || subject;
    if (moduleId === "study-homework") return `${date} · ${subjectText} · 作业`;
    const examName = studyCsvValue(row, mapping, "exam_name");
    const examType = studyCsvValue(row, mapping, "exam_type") || "unit";
    return `${date} · ${examName || studyExamTypeLabel(examType) || "考试"} · ${subjectText}`;
}

export function studyCsvRequiredKeys(moduleId: StudyCsvModuleId): string[] {
    return moduleId === "study-homework"
        ? ["date", "subject"]
        : ["date", "exam_name", "subject"];
}

/** 映射前校验必填列；返回中文错误或 null。 */
export function studyCsvMappingError(
    moduleId: StudyCsvModuleId,
    mapping: Record<number, string | undefined>,
): string | null {
    const mapped = new Set(Object.values(mapping).filter(Boolean) as string[]);
    const labels: Record<string, string> = {
        date: "日期",
        exam_name: "考试名称",
        subject: "学科",
    };
    const missing = studyCsvRequiredKeys(moduleId).filter((key) => !mapped.has(key));
    if (missing.length === 0) return null;
    return `缺少必填列：${missing.map((key) => labels[key] ?? key).join("、")}。`;
}

const SUBJECT_HEADER_HINTS = [
    "语文", "数学", "英语", "物理", "化学", "生物", "政治", "历史", "地理",
    "科学", "信息", "体育", "音乐", "美术", "劳动",
];

/** CSV「等级」列允许值；只做明确映射，未知值（如 A*）不猜最近档。 */
export const STUDY_CSV_GRADE_ALLOWED = "A、B、C、D、优、良、合格、待合格";

const STUDY_CSV_GRADE_ALIASES: Record<string, StudyGradeLevel> = {
    a: "a",
    b: "b",
    c: "c",
    d: "d",
    "优": "excellent",
    "优秀": "excellent",
    excellent: "excellent",
    "良": "good",
    "良好": "good",
    good: "good",
    "合格": "pass",
    "及格": "pass",
    pass: "pass",
    "待合格": "fail",
    "不及格": "fail",
    fail: "fail",
};

/** 等级归一化：A/B/C/D 与 优/良/合格/待合格 → grade_level 枚举；未知返回 undefined。 */
export function normalizeStudyGrade(raw: string | null | undefined): StudyGradeLevel | undefined {
    const key = String(raw ?? "").normalize("NFKC").trim().toLowerCase();
    return key ? STUDY_CSV_GRADE_ALIASES[key] : undefined;
}

function gradeWarningMessage(raw: string): string {
    return `「${raw}」不是有效等级；允许值：${STUDY_CSV_GRADE_ALLOWED}`;
}

/** 行号前缀：CSV 报错必须让家长知道是哪一行（第 2 行起是数据行，第 1 行是表头）。 */
function rowPrefix(row: PlannedRow): string {
    return row.line ? `第 ${row.line} 行：` : "";
}

/** 单行最多可接受的分数：没有满分列时按 100 判定，超过必须补「满分」列，绝不静默按 100 截断。 */
const DEFAULT_FULL_SCORE = 100;
const FULL_SCORE_MISSING_MESSAGE = (line: string) =>
    `${line}分数超过 100 但缺少「满分」列。请补「满分」列（如 150）后重新导入，以免把 150 分记成满分 100。`;

/** 量表允许值文案：`A、B、C、D`；没有 values 的表量给空串。 */
function scaleAllowedText(scale: StudyScale): string {
    return scale.values.map((value) => value.code).join("、");
}

function scaleLabelText(scale: StudyScale): string {
    return scale.label || scale.id;
}

/** 1.0a：`评分方式` 列非法（importer 已丢弃该 select 单元格，只能从 warning 里取原文）。 */
function scoreKindWarningMessage(raw: string): string {
    return `「${raw}」不是有效评分方式；允许值：${STUDY_SCORE_KIND_OPTIONS.join("、")}`;
}

function unknownScaleMessage(raw: string): string {
    return `「${raw}」不是已知量表；1.0a 可用：${STUDY_SCALES.map((scale) => scale.id).join("、")}。`;
}

/** 1.0a：`等级（量表）` 列非法 → 行级错误，列出该量表允许值（不猜最近档）。 */
function scaleGradeMessage(raw: string, scale: StudyScale): string {
    const allowed = scaleAllowedText(scale);
    return allowed
        ? `「${raw}」不在量表「${scaleLabelText(scale)}」的允许值内；允许值：${allowed}`
        : `「${raw}」不属于量表「${scaleLabelText(scale)}」；该量表不接受等级。`;
}

/**
 * 1.0a 导入回执的分类型计数：等级行（有等级）与百分制行（其余有内容的行）。
 * 口径与表单一致：一行只归一类，避免「等级没导入」的误判。
 */
export function studyCsvKindCounts(rows: readonly PlannedRow[]): { gradeRows: number; percentRows: number } {
    let gradeRows = 0;
    let percentRows = 0;
    for (const row of rows) {
        const hasGrade = Boolean(cellValueOf(row, "grade") || cellValueOf(row, "grade_level"));
        if (hasGrade) gradeRows++;
        else percentRows++;
    }
    return { gradeRows, percentRows };
}

/** 回执附注：本次导入里等级行/百分制行各多少；空计划返回 null。 */
export function studyCsvReceiptNote(
    rows: readonly PlannedRow[],
    t: (key: string) => string,
): string | null {
    if (rows.length === 0) return null;
    const { gradeRows, percentRows } = studyCsvKindCounts(rows);
    if (gradeRows + percentRows === 0) return null;
    return t("study.csv.receiptKinds")
        .replace("${g}", String(gradeRows))
        .replace("${p}", String(percentRows));
}

function quotedRaw(message: string | undefined): string {
    return /「([^」]*)」/.exec(String(message ?? ""))?.[1] ?? "";
}

/** 宽表检测：一行多科（语文/数学/英语分数列），只提示转置，不自动拆列。 */
export function studyCsvWideTableError(headers: readonly string[]): string | null {
    const normalized = headers.map((header) => String(header ?? "").trim());
    if (normalized.some((header) => /^(学科|科目|subject)$/i.test(header))) return null;
    const subjectLike = normalized.filter((header) => {
        if (!header) return false;
        return SUBJECT_HEADER_HINTS.some((subject) => header.includes(subject));
    });
    if (subjectLike.length < 2) return null;
    return "检测到一行多科的宽表。请先转置为一行一科的长表后再导入。";
}

function upsertCell(row: PlannedRow, key: string, type: string, value: string | boolean): void {
    const index = row.cells.findIndex((cell) => cell.key === key);
    const cell = { key, type, value };
    if (index >= 0) row.cells[index] = cell;
    else row.cells.push(cell);
}

function cellValueOf(row: PlannedRow, key: string): string {
    const cell = row.cells.find((item) => item.key === key);
    return cell === undefined || cell.value === null ? "" : String(cell.value).trim();
}

/**
 * 给 planImport 产出的行补齐学业归属/学期/幂等键/来源。
 * 调用方应在映射校验通过后执行；缺成员/日期/学科时抛中文错误，由对话框阻止导入。
 */
export function studyCsvDecorateRows(
    moduleId: StudyCsvModuleId,
    rows: PlannedRow[],
    ctx: StudyCsvDecorateContext,
): PlannedRow[] {
    const memberAvItemId = String(ctx.memberAvItemId ?? "").trim();
    if (!memberAvItemId) throw new Error("请选择要导入的孩子（成员尚未同步到台账）。");
    for (const row of rows) {
        const prefix = rowPrefix(row);
        const date = cellValueOf(row, "date");
        const subject = cellValueOf(row, "subject");
        if (!date || !deriveTerm(date)) throw new Error(`${prefix}CSV 中存在无效日期，请检查日期列。`);
        if (!subject) throw new Error(`${prefix}CSV 中存在缺少学科的记录，请检查学科列。`);
        if (moduleId === "study-scores" && !cellValueOf(row, "exam_name")) {
            throw new Error(`${prefix}CSV 中存在缺少考试名称的记录，请检查考试名称列。`);
        }

        const term = cellValueOf(row, "term") || deriveTerm(date) || "";
        const examType = cellValueOf(row, "exam_type") || "unit";
        const scoreStatus = cellValueOf(row, "score_status") || "taken";
        const hwType = cellValueOf(row, "hw_type") || "written";
        const hwStatus = cellValueOf(row, "hw_status") || "done";

        if (moduleId === "study-scores") {
            // 1.0a：新列 `评分方式` / `等级（量表）` / `量表`；`等级`（旧）保留 12.15 行为。
            const prefix = rowPrefix(row);
            const kindWarning = row.warnings.find((warning) => warning.key === "score_kind");
            const kindCell = cellValueOf(row, "score_kind");
            if (kindWarning) throw new Error(prefix + scoreKindWarningMessage(quotedRaw(kindWarning.message) || kindCell));
            if (kindCell && !isStudyScoreKind(kindCell)) throw new Error(prefix + scoreKindWarningMessage(kindCell));
            const scaleRaw = cellValueOf(row, "grade_scale");
            if (scaleRaw && !findStudyScaleWithLegacy(scaleRaw)) throw new Error(prefix + unknownScaleMessage(scaleRaw));
            const newGrade = cellValueOf(row, "grade");

            const gradeCell = row.cells.find((cell) => cell.key === "grade_level");
            const gradeWarning = row.warnings.find((warning) =>
                warning.key === "grade_level" && /有效选项|有效等级/.test(warning.message)
            );

            if (newGrade) {
                // 新列优先：按量表校验 + 规范化，`grade_level` 只做可表示镜像（不降档）。
                const resolved = resolveStudyGrade({
                    scoreKind: kindCell,
                    grade: newGrade,
                    gradeScale: scaleRaw,
                });
                const scale = findStudyScaleWithLegacy(resolved.gradeScale);
                const value = scale ? findStudyScaleValue(scale, resolved.grade ?? "") : undefined;
                if (!scale || !value) {
                    throw new Error(prefix + scaleGradeMessage(newGrade, scale ?? {
                        id: resolved.gradeScale,
                        label: resolved.gradeScale,
                    } as StudyScale));
                }
                upsertCell(row, "grade", "text", value.code);
                upsertCell(row, "grade_scale", "text", scale.id);
                const mirror = studyGradeLevelMirror(scale.id, value.code);
                if (mirror) upsertCell(row, "grade_level", "select", mirror);
                else {
                    const staleIndex = row.cells.findIndex((cell) => cell.key === "grade_level");
                    if (staleIndex >= 0) row.cells.splice(staleIndex, 1);
                }
                if (gradeWarning) row.warnings.splice(row.warnings.indexOf(gradeWarning), 1);
            } else {
                const rawGrade = String(gradeCell?.value ?? "").trim() || quotedRaw(gradeWarning?.message);
                if (rawGrade) {
                    const normalized = normalizeStudyGrade(rawGrade);
                    if (normalized) {
                        upsertCell(row, "grade_level", "select", normalized);
                        if (gradeWarning) row.warnings.splice(row.warnings.indexOf(gradeWarning), 1);
                    } else {
                        // 未知等级（A*/A+/E 等）必须阻断整次导入：不能删列后继续写空行或占用 x_ext_id。
                        throw new Error(prefix + gradeWarningMessage(rawGrade));
                    }
                }
            }
            const scoreCell = cellValueOf(row, "score");
            const fullScoreCell = cellValueOf(row, "full_score");
            if (scoreCell && !fullScoreCell) {
                const scoreNumber = Number(scoreCell);
                if (Number.isFinite(scoreNumber) && scoreNumber > DEFAULT_FULL_SCORE) {
                    // 150 分制缺满分列：静默按 100 会写出 150/100 这种不可能的成绩，整次导入阻断。
                    throw new Error(FULL_SCORE_MISSING_MESSAGE(prefix));
                }
                upsertCell(row, "full_score", "number", String(DEFAULT_FULL_SCORE));
                row.warnings.push({ key: "full_score", message: "满分缺省按 100 导入" });
            } else if (!scoreCell) {
                // 仅等级行：不写满分，避免出现「只有等级却有 full_score=100」的混合态。
                const fullIndex = row.cells.findIndex((cell) => cell.key === "full_score");
                if (fullIndex >= 0) row.cells.splice(fullIndex, 1);
            }
            upsertCell(row, "exam_type", "select", examType);
            upsertCell(row, "score_status", "select", scoreStatus);
            upsertCell(row, "term", "text", term);
            upsertCell(row, "x_ext_id", "text", scoreKey({
                memberAvItemId,
                date,
                examType,
                examName: cellValueOf(row, "exam_name"),
                subject,
            }));
        } else {
            upsertCell(row, "hw_type", "select", hwType);
            upsertCell(row, "hw_status", "select", hwStatus);
            upsertCell(row, "term", "text", term);
            upsertCell(row, "x_ext_id", "text", homeworkKey({
                memberAvItemId,
                date,
                subject,
            }));
        }
        upsertCell(row, "member", "relation", memberAvItemId);
        upsertCell(row, "x_source", "select", "csv");
    }
    return rows;
}

/** 学业导入的 x_ext_id 幂等配置；列映射缺失时由 execute 在 heal 后解析。 */
export function studyCsvIdempotency(
    ref: { columns?: Record<string, string> } | null | undefined,
): StudyCsvIdempotency {
    return {
        extKey: "x_ext_id",
        extKeyID: ref?.columns?.x_ext_id || undefined,
        getExternalKey: (row) => cellValueOf(row, "x_ext_id"),
    };
}
