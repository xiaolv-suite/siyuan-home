/**
 * 学业快录表单纯逻辑（12.15）：
 * - 默认值：日期今天、成绩默认已考/单元测试/满分 100，作业默认已完成/书面；
 * - 业务校验：必填、日期、枚举、分数/满分/排名、已考必须有分数或等级、同场考试学科不重复；
 * - name 合成：`日期 · 考试 · 学科`、`日期 · 学科 · 作业`。
 * 不直接写库；写入网关在 WO-15-05。
 */
import {
    isStudyExamType,
    isStudyGradeLevel,
    isStudyHwStatus,
    isStudyHwType,
    isStudyIndependence,
    isStudyQuality,
    isStudyScoreKind,
    isStudyScoreStatus,
    isStudySubject,
    findStudyScaleWithLegacy,
    resolveStudyGrade,
    studyExamTypeLabel,
    studySubjectLabel,
    type StudyExamType,
    type StudyHwStatus,
    type StudyHwType,
    type StudyHomeworkRow,
    type StudyScoreStatus,
    type StudySubject,
} from "./study-domain";
import { deriveTerm, isValidTerm, parseStudyDate, toLocalDateKey } from "./study-term";
import { findStudyScale, findStudyScaleValue, isStudyScaleGrade } from "./study-scale";

export type StudyInputValue = string | number | null | undefined;

export interface StudyScoreDraft {
    memberAvItemId?: string;
    date?: string;
    term?: string;
    examName?: string;
    examType?: string;
    scoreStatus?: string;
    subject?: string;
    score?: StudyInputValue;
    fullScore?: StudyInputValue;
    gradeLevel?: string;
    /** 1.0a：评分方式与量表等级（教材 plan §3.1 的考试头/行内覆盖） */
    scoreKind?: string;
    grade?: string;
    gradeScale?: string;
    classAvg?: StudyInputValue;
    classRank?: StudyInputValue;
    gradeRank?: StudyInputValue;
    note?: string;
}

export interface StudyHomeworkDraft {
    memberAvItemId?: string;
    date?: string;
    term?: string;
    subject?: string;
    hwType?: string;
    hwStatus?: string;
    durationMin?: StudyInputValue;
    independence?: string;
    quality?: string;
    note?: string;
}

export interface StudyValidationIssue {
    field: string;
    code: string;
    /** 批量校验时的行号（从 0 开始） */
    index?: number;
}

export interface StudyScoreDefaults {
    date: string;
    term: string | null;
    examType: StudyExamType;
    scoreStatus: StudyScoreStatus;
    fullScore: number;
}

export interface StudyHomeworkDefaults {
    date: string;
    term: string | null;
    hwType: StudyHwType;
    hwStatus: StudyHwStatus;
}

function text(value: StudyInputValue | unknown): string {
    return String(value ?? "").trim();
}

function hasText(value: StudyInputValue | unknown): boolean {
    return text(value) !== "";
}

function numberOrNull(value: StudyInputValue | unknown): number | null {
    if (!hasText(value)) return null;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
}

/** 成绩默认值：今天、单元测试、已考、满分 100、学期由日期推导。 */
export function scoreDefaults(now: Date | string = new Date()): StudyScoreDefaults {
    const date = toLocalDateKey(now);
    return {
        date,
        term: deriveTerm(date),
        examType: "unit",
        scoreStatus: "taken",
        fullScore: 100,
    };
}

/** 作业默认值：今天、书面、已完成、学期由日期推导。 */
export function homeworkDefaults(now: Date | string = new Date()): StudyHomeworkDefaults {
    const date = toLocalDateKey(now);
    return {
        date,
        term: deriveTerm(date),
        hwType: "written",
        hwStatus: "done",
    };
}

export interface StudyHomeworkTemplate {
    subject: StudySubject;
    hwType: StudyHwType;
}

/**
 * 昨天同科模板：从已有作业行中取 `date` 前一天的科目与类型，按科目去重。
 * 仅作表单预填，不写库；同科重复保存仍由 homeworkKey upsert。
 */
export function homeworkTemplateFromRows(
    rows: ReadonlyArray<Pick<StudyHomeworkRow, "date" | "subject" | "hwType">>,
    date: string,
): StudyHomeworkTemplate[] {
    const parsed = String(date ?? "").trim();
    if (!parsed) return [];
    const parts = parseStudyDate(parsed);
    if (!parts) return [];
    const yesterday = toLocalDateKey(new Date(parts.year, parts.month - 1, parts.day - 1));
    const seen = new Set<string>();
    const out: StudyHomeworkTemplate[] = [];
    for (const row of rows) {
        if (row.date !== yesterday) continue;
        const subject = String(row.subject ?? "");
        if (!isStudySubject(subject) || seen.has(subject)) continue;
        seen.add(subject);
        out.push({ subject, hwType: isStudyHwType(row.hwType) ? row.hwType : "written" });
    }
    return out;
}

/** 成绩行 name：`2026-11-10 · 期中 · 数学`；exam_name 为空时用考试类型中文。 */
export function scoreName(input: Pick<StudyScoreDraft, "date" | "examName" | "examType" | "subject">): string {
    const date = text(input.date);
    const exam = text(input.examName) || studyExamTypeLabel(text(input.examType)) || "考试";
    const subject = studySubjectLabel(text(input.subject)) || "学科";
    return `${date} · ${exam} · ${subject}`;
}

/** 作业行 name：`2026-11-10 · 数学 · 作业`。 */
export function homeworkName(input: Pick<StudyHomeworkDraft, "date" | "subject">): string {
    const date = text(input.date);
    const subject = studySubjectLabel(text(input.subject)) || "学科";
    return `${date} · ${subject} · 作业`;
}

function validateDateAndTerm(
    draft: Pick<StudyScoreDraft, "date" | "term">,
    issues: StudyValidationIssue[],
): void {
    const date = text(draft.date);
    if (!date) issues.push({ field: "date", code: "date.required" });
    else if (!deriveTerm(date)) issues.push({ field: "date", code: "date.invalid" });
    if (hasText(draft.term) && !isValidTerm(text(draft.term))) {
        issues.push({ field: "term", code: "term.invalid" });
    }
}

function validateMember(draft: Pick<StudyScoreDraft, "memberAvItemId">, issues: StudyValidationIssue[]): void {
    if (!hasText(draft.memberAvItemId)) issues.push({ field: "member", code: "member.required" });
}

function validateOptionalEnum(
    value: string | undefined,
    field: string,
    code: string,
    guard: (candidate: unknown) => boolean,
    issues: StudyValidationIssue[],
): void {
    if (!hasText(value)) return;
    if (!guard(text(value))) issues.push({ field, code });
}

/**
 * 单科成绩校验。返回空数组表示可保存。
 * `taken` 且分数与等级都为空 → `score.required`（表单标红）。
 */
export function validateScoreInput(input: StudyScoreDraft): StudyValidationIssue[] {
    const issues: StudyValidationIssue[] = [];
    validateMember(input, issues);
    validateDateAndTerm(input, issues);

    if (!hasText(input.examName)) issues.push({ field: "exam_name", code: "exam_name.required" });
    validateOptionalEnum(input.examType, "exam_type", "exam_type.invalid", isStudyExamType, issues);
    validateOptionalEnum(input.scoreStatus, "score_status", "score_status.invalid", isStudyScoreStatus, issues);

    const subject = text(input.subject);
    if (!subject) issues.push({ field: "subject", code: "subject.required" });
    else if (!isStudySubject(subject)) issues.push({ field: "subject", code: "subject.invalid" });

    const scoreText = text(input.score);
    const score = numberOrNull(input.score);
    if (scoreText && score === null) {
        issues.push({ field: "score", code: "score.invalid" });
    } else if (score !== null && score < 0) {
        issues.push({ field: "score", code: "score.negative" });
    }

    const fullText = text(input.fullScore);
    const full = numberOrNull(input.fullScore);
    let effectiveFull: number | null = null;
    if (fullText) {
        if (full === null || full <= 0) issues.push({ field: "full_score", code: "full_score.invalid" });
        else effectiveFull = full;
    } else {
        effectiveFull = 100;
    }
    if (score !== null && score >= 0 && effectiveFull !== null && score > effectiveFull) {
        issues.push({ field: "score", code: "score.exceeds_full" });
    }

    const gradeLevelText = text(input.gradeLevel);
    if (gradeLevelText && !isStudyGradeLevel(gradeLevelText)) {
        issues.push({ field: "grade_level", code: "grade_level.invalid" });
    }

    // 1.0a：量表等级。grade 必须在 grade_scale 内；量表未知 → grade_scale.invalid。
    validateOptionalEnum(input.scoreKind, "score_kind", "score_kind.invalid", isStudyScoreKind, issues);
    const gradeScaleText = text(input.gradeScale);
    const gradeScale = gradeScaleText ? findStudyScale(gradeScaleText) : undefined;
    if (gradeScaleText && !gradeScale) issues.push({ field: "grade_scale", code: "grade_scale.invalid" });
    const gradeText = text(input.grade);
    if (gradeText) {
        // 与读路径同一套 fallback 校验：显式量表 → 默认量表 → legacy 中文等级。
        const resolved = resolveStudyGrade({
            scoreKind: text(input.scoreKind),
            grade: gradeText,
            gradeScale: gradeScaleText,
            score: null,
            fullScore: null,
        });
        if (!isStudyScaleGrade(resolved.gradeScale, resolved.grade)) {
            // legacy 桶不在内置目录里，单独按只读视图校验。
            const legacyScale = findStudyScaleWithLegacy(resolved.gradeScale);
            if (!legacyScale || !findStudyScaleValue(legacyScale, resolved.grade ?? "")) {
                issues.push({ field: "grade", code: "grade.scale-invalid" });
            }
        }
    }

    const status = text(input.scoreStatus) || "taken";
    if (status === "taken" && !scoreText && !gradeLevelText && !gradeText) {
        issues.push({ field: "score", code: "score.required" });
    }

    if (hasText(input.classAvg)) {
        const value = numberOrNull(input.classAvg);
        if (value === null || value < 0) issues.push({ field: "class_avg", code: "class_avg.invalid" });
    }
    for (const [field, value] of [
        ["class_rank", input.classRank],
        ["grade_rank", input.gradeRank],
    ] as const) {
        if (!hasText(value)) continue;
        const rank = numberOrNull(value);
        if (rank === null || rank < 1 || !Number.isInteger(rank)) {
            issues.push({ field, code: `${field}.invalid` });
        }
    }
    return issues;
}

/** 作业单行校验。同日同科重复保存是 upsert，不在这里报重复。 */
export function validateHomeworkInput(input: StudyHomeworkDraft): StudyValidationIssue[] {
    const issues: StudyValidationIssue[] = [];
    validateMember(input, issues);
    validateDateAndTerm(input, issues);

    const subject = text(input.subject);
    if (!subject) issues.push({ field: "subject", code: "subject.required" });
    else if (!isStudySubject(subject)) issues.push({ field: "subject", code: "subject.invalid" });

    validateOptionalEnum(input.hwType, "hw_type", "hw_type.invalid", isStudyHwType, issues);
    validateOptionalEnum(input.hwStatus, "hw_status", "hw_status.invalid", isStudyHwStatus, issues);
    validateOptionalEnum(input.independence, "independence", "independence.invalid", isStudyIndependence, issues);
    validateOptionalEnum(input.quality, "quality", "quality.invalid", isStudyQuality, issues);

    if (hasText(input.durationMin)) {
        const duration = numberOrNull(input.durationMin);
        if (duration === null || duration < 0) issues.push({ field: "duration_min", code: "duration_min.invalid" });
    }
    return issues;
}

/**
 * 同场考试批量校验：逐行校验 + 同场考试学科去重。
 * 调用方应先用同一考试头（date/exam_name/exam_type）组装 rows。
 */
export function validateScoreBatch(rows: StudyScoreDraft[]): StudyValidationIssue[] {
    const issues: StudyValidationIssue[] = [];
    const seenSubjects = new Map<string, number>();
    rows.forEach((row, index) => {
        for (const issue of validateScoreInput(row)) issues.push({ ...issue, index });
        const subject = text(row.subject).toLowerCase();
        if (!subject) return;
        if (seenSubjects.has(subject)) {
            issues.push({ field: "subject", code: "subject.duplicate", index });
        } else {
            seenSubjects.set(subject, index);
        }
    });
    return issues;
}

/** 作业批量校验：逐行校验 + 行号；重复同日同科由写入层 upsert。 */
export function validateHomeworkBatch(rows: StudyHomeworkDraft[]): StudyValidationIssue[] {
    const issues: StudyValidationIssue[] = [];
    rows.forEach((row, index) => {
        for (const issue of validateHomeworkInput(row)) issues.push({ ...issue, index });
    });
    return issues;
}
