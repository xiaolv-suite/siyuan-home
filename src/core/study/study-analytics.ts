/**
 * 学业统计口径（12.15 / 12.15.1，plan §4.2 / §7.1）：
 * - 得分率、均分、趋势只计 `taken` 且有有效分数/满分的行；
 *   `planned` / `absent` / `exempt` 不参与均分与趋势。
 * - 等级行只进等级分布/等级趋势，不换算百分比；`subject === "other"` 单独桶，
 *   不进总得分率与学科趋势。
 * - `full_score <= 0` 不做除法，返回 null。
 * - 作业完成率 = done / (done + partial + missing)；exempt 不计入分母。
 * - 空数据 / 无有效样本返回 null，不返回 0，不画假线。
 * 所有函数为纯函数，不读写存储。
 */
import type {
    StudyExamType,
    StudyGradeLevel,
    StudyHomeworkRow,
    StudyScoreKind,
    StudyScoreRow,
    StudySubject,
} from "./study-domain";
import { findStudyScaleWithLegacy, isStudyGradeLevel, resolveStudyGrade } from "./study-domain";
import { LEGACY_CN_LEVEL_SCALE_ID, LEGACY_PERCENT_SCALE_ID, findStudyScaleValue } from "./study-scale";
import { parseStudyDate } from "./study-term";

export interface StudyExamGroup {
    key: string;
    date: string;
    examName: string;
    examType?: StudyExamType;
    rows: StudyScoreRow[];
    subjectCount: number;
    scoredCount: number;
    totalScore: number | null;
    totalFull: number | null;
    averagePercent: number | null;
    /** 等级（非百分制）行数：混合制考试里这部分不参与总分/平均分。 */
    gradeCount: number;
    /** true = 同一场考试同时有百分制行与等级行；UI 必须分开说明，不能把总分当成整场总分。 */
    mixed: boolean;
}

export interface StudyTrendPoint {
    itemID?: string;
    date: string;
    percent: number;
    score: number;
    fullScore: number;
    examName?: string;
    examType?: StudyExamType;
}

export interface StudyGradeTrendPoint {
    itemID?: string;
    date: string;
    /** 等级代码原文（A / A* / 7 / 9 / 优 / P）；渲染由量表 legend 决定 */
    grade: string;
    /** 该点所属量表 id；跨量表不连线 */
    scale: string;
    /** 同量表档位；无顺序（P/F 等）为 null */
    order: number | null;
    examName?: string;
}

export interface StudyGradeBucket {
    grade: string;
    scale: string;
    count: number;
    order: number | null;
    kind: StudyScoreKind;
    legacy: boolean;
}

/** 一个量表的分布块；跨量表并列展示，不合并（plan §3.2）。 */
export interface StudyGradeGroup {
    scale: string;
    total: number;
    buckets: StudyGradeBucket[];
}

export interface StudyGradeDistribution {
    total: number;
    buckets: StudyGradeBucket[];
    groups: StudyGradeGroup[];
    latest: StudyGradeTrendPoint | null;
}

/** 一行成绩的有效等级（量表感知）；`grade_level` 旧行进 legacy-cn-level 桶。 */
export interface StudyEffectiveGrade {
    scale: string;
    code: string;
    order: number | null;
    kind: StudyScoreKind;
    legacy: boolean;
    /** `pum` 是等级内位置分，不计入等级分布/趋势，只作附注 */
    counted: boolean;
}

/** 某学科的等级趋势：只连同一量表；量表变过则 `incomparable = true`。 */
export interface StudyGradeTrend {
    scale: string | null;
    points: StudyGradeTrendPoint[];
    incomparable: boolean;
}

/** 等级档位：A/优=4、B/良=3、C/合格=2、D/待合格=1；只用于排序，不换算百分比。 */
const GRADE_ORDER: Record<StudyGradeLevel, number> = {
    a: 4,
    excellent: 4,
    b: 3,
    good: 3,
    c: 2,
    pass: 2,
    d: 1,
    fail: 1,
};

/** legacy `grade_level` 的档位（保留给 12.15 调用方与旧测试）。 */
export function gradeOrder(grade: StudyGradeLevel | null | undefined): number | null {
    return grade && isStudyGradeLevel(grade) ? GRADE_ORDER[grade] : null;
}

/**
 * 一行成绩的有效等级（1.0a / R3）：量表优先，旧行回退 `legacy-cn-level`。
 * 与读路径同一套推导（`resolveStudyGrade`），所以统计口径与表单看到的一致。
 * `pum` 保留 `counted=false`：只作附注，不进分布/趋势/得分率。
 */
export function effectiveGrade(
    row: Pick<StudyScoreRow, "scoreKind" | "grade" | "gradeScale" | "gradeLevel" | "score" | "fullScore">,
): StudyEffectiveGrade | null {
    const resolved = resolveStudyGrade(row);
    const code = resolved.grade;
    if (!code) return null;
    const scale = findStudyScaleWithLegacy(resolved.gradeScale);
    const legacy = resolved.gradeScale === LEGACY_CN_LEVEL_SCALE_ID || resolved.gradeScale === LEGACY_PERCENT_SCALE_ID;
    const value = scale ? findStudyScaleValue(scale, code) : undefined;
    const ordered = scale?.ordinal && resolved.scoreKind !== "pum" ? value?.order : undefined;
    return {
        scale: resolved.gradeScale,
        code,
        order: ordered === undefined ? null : ordered,
        kind: resolved.scoreKind,
        legacy,
        counted: resolved.scoreKind !== "pum",
    };
}

export interface StudyKpis {
    /** 本学期得分率（各科得分率的算术平均） */
    scorePercent: number | null;
    /** 作业完成率（done / done+partial+missing） */
    homeworkCompletion: number | null;
    /** 待补录：已考但分数与等级都为空的成绩行 */
    pendingCount: number;
    /** 成绩/作业中最近的一条日期；无数据为 null */
    latestUpdate: string | null;
    /** 计入得分率的成绩条数 */
    scoreSample: number;
    /** 计入等级分布/等级趋势的等级条数（不含「其他」） */
    gradeSample: number;
    /** 计入作业完成率的分母条数（不含 exempt） */
    homeworkSample: number;
}

function round1(value: number): number {
    return Math.round(value * 10) / 10;
}

function isScorePercentRow(value: unknown): value is Pick<StudyScoreRow, "score" | "fullScore"> {
    return typeof value === "object" && value !== null;
}

/**
 * 单科得分率（0–100，保留 1 位小数）。
 * 支持 `scorePercent(score, fullScore)` 或 `scorePercent(row)`。
 * 分数/满分缺失、非数值、满分 <=0、分数越界均返回 null。
 */
export function scorePercent(score: number | null | undefined, fullScore: number | null | undefined): number | null;
export function scorePercent(row: Pick<StudyScoreRow, "score" | "fullScore">): number | null;
export function scorePercent(
    scoreOrRow: number | null | undefined | Pick<StudyScoreRow, "score" | "fullScore">,
    fullScore?: number | null,
): number | null {
    let score: number | null | undefined;
    let full: number | null | undefined;
    if (isScorePercentRow(scoreOrRow)) {
        score = scoreOrRow.score;
        full = scoreOrRow.fullScore;
    } else {
        score = scoreOrRow;
        full = fullScore;
    }
    if (score === null || score === undefined || full === null || full === undefined) return null;
    if (!Number.isFinite(score) || !Number.isFinite(full)) return null;
    if (full <= 0 || score < 0 || score > full) return null;
    return round1((score / full) * 100);
}

/** 该成绩行是否参与均分/趋势/得分率。 */
export function isCountedScore(row: StudyScoreRow): boolean {
    if ((row.scoreStatus ?? "taken") !== "taken") return false;
    return scorePercent(row) !== null;
}

/**
 * 等级行：已考、有可计入的有效等级、且没有可计算的百分制分数。
 * 同时有分数与等级的行以百分制为主（见 plan §2.4），不重复进等级分布。
 * `pum` 行不算等级行（等级内位置分不是等级）。
 */
export function isGradeRow(row: StudyScoreRow): boolean {
    if ((row.scoreStatus ?? "taken") !== "taken") return false;
    const grade = effectiveGrade(row);
    if (!grade || !grade.counted) return false;
    return scorePercent(row) === null;
}

/** 一场考试的聚合键：同 `date + exam_name`；考试名为空时用 exam_type 兜底。 */
export function examGroupKey(row: Pick<StudyScoreRow, "date" | "examName" | "examType">): string {
    const name = String(row.examName ?? "").trim();
    const type = row.examType ?? "";
    return `${String(row.date ?? "").trim()}|${name || type}`;
}

/**
 * 按考试组聚合：组内保留全部行（含 planned/absent/exempt 用于展示），
 * 统计只计有效成绩。组按日期倒序，同日期按考试名排序。
 */
export function groupByExam(rows: StudyScoreRow[]): StudyExamGroup[] {
    const groups = new Map<string, StudyExamGroup>();
    for (const row of rows) {
        const key = examGroupKey(row);
        let group = groups.get(key);
        if (!group) {
            group = {
                key,
                date: String(row.date ?? "").trim(),
                examName: String(row.examName ?? "").trim(),
                examType: row.examType,
                rows: [],
                subjectCount: 0,
                scoredCount: 0,
                totalScore: null,
                totalFull: null,
                averagePercent: null,
                gradeCount: 0,
                mixed: false,
            };
            groups.set(key, group);
        }
        group.rows.push(row);
    }
    for (const group of groups.values()) {
        const subjects = new Set<string>();
        let totalScore = 0;
        let totalFull = 0;
        let percentSum = 0;
        let scored = 0;
        let gradeRows = 0;
        for (const row of group.rows) {
            subjects.add(row.subject);
            if (isGradeRow(row)) gradeRows++;
            if (!isCountedScore(row)) continue;
            const percent = scorePercent(row);
            if (percent === null) continue;
            totalScore += Number(row.score);
            totalFull += Number(row.fullScore);
            percentSum += percent;
            scored++;
        }
        group.subjectCount = subjects.size;
        group.scoredCount = scored;
        group.gradeCount = gradeRows;
        // 混合制：同一场考试既有百分制行又有等级行。总分/平均分只代表百分制那部分，
        // UI 必须分开讲，不能把 scored 行的总分冒充整场总分。
        group.mixed = scored > 0 && gradeRows > 0;
        group.totalScore = scored > 0 ? round1(totalScore) : null;
        group.totalFull = scored > 0 ? round1(totalFull) : null;
        group.averagePercent = scored > 0 ? round1(percentSum / scored) : null;
    }
    return [...groups.values()].sort(
        (a, b) => b.date.localeCompare(a.date) || a.examName.localeCompare(b.examName),
    );
}

/**
 * 某学科近 N 次有效成绩，按日期升序返回（用于点线）。
 * 只计 taken 的有效分数；无数据返回 []，不画假点。
 */
export function subjectTrend(rows: StudyScoreRow[], subject: StudySubject, limit = 3): StudyTrendPoint[] {
    if (subject === "other" || limit <= 0) return [];
    const points: StudyTrendPoint[] = [];
    for (const row of rows) {
        if (row.subject !== subject || !isCountedScore(row)) continue;
        const percent = scorePercent(row);
        if (percent === null) continue;
        points.push({
            itemID: row.itemID,
            date: row.date,
            percent,
            score: Number(row.score),
            fullScore: Number(row.fullScore),
            examName: row.examName,
            examType: row.examType,
        });
    }
    points.sort(
        (a, b) =>
            a.date.localeCompare(b.date) ||
            String(a.itemID ?? "").localeCompare(String(b.itemID ?? "")) ||
            String(a.examName ?? "").localeCompare(String(b.examName ?? "")),
    );
    return points.slice(-limit);
}

function gradePointOf(row: StudyScoreRow): StudyGradeTrendPoint | null {
    const grade = effectiveGrade(row);
    if (!grade) return null;
    return {
        itemID: row.itemID,
        date: row.date,
        grade: grade.code,
        scale: grade.scale,
        order: grade.order,
        examName: row.examName,
    };
}

function compareGradeAsc(a: StudyGradeTrendPoint, b: StudyGradeTrendPoint): number {
    return a.date.localeCompare(b.date)
        || String(a.itemID ?? "").localeCompare(String(b.itemID ?? ""))
        || String(a.examName ?? "").localeCompare(String(b.examName ?? ""));
}

/**
 * 等级分布：按 `(量表, 等级)` 分桶，跨量表不合并；同量表内按档位从高到低，
 * 无档位（P/F 等）排最后。`pum` 不计入。附最近一条可排序的等级。
 */
export function gradeDistribution(rows: StudyScoreRow[]): StudyGradeDistribution {
    const gradeRows = rows.filter((row) => row.subject !== "other" && isGradeRow(row));
    const counts = new Map<string, StudyGradeBucket>();
    for (const row of gradeRows) {
        const grade = effectiveGrade(row);
        if (!grade) continue;
        const key = `${grade.scale}\u0000${grade.code}`;
        const bucket = counts.get(key);
        if (bucket) bucket.count++;
        else {
            counts.set(key, {
                grade: grade.code,
                scale: grade.scale,
                count: 1,
                order: grade.order,
                kind: grade.kind,
                legacy: grade.legacy,
            });
        }
    }
    const byBucket = (a: StudyGradeBucket, b: StudyGradeBucket): number =>
        (b.order ?? -1) - (a.order ?? -1) || a.grade.localeCompare(b.grade);
    const buckets = [...counts.values()].sort(
        (a, b) => a.scale.localeCompare(b.scale) || byBucket(a, b),
    );
    const scaleIds = [...new Set(buckets.map((bucket) => bucket.scale))];
    const groups: StudyGradeGroup[] = scaleIds.map((scale) => {
        const groupBuckets = buckets.filter((bucket) => bucket.scale === scale).sort(byBucket);
        return {
            scale,
            total: groupBuckets.reduce((sum, bucket) => sum + bucket.count, 0),
            buckets: groupBuckets,
        };
    });
    const latestRow = gradeRows
        .map(gradePointOf)
        .filter((point): point is StudyGradeTrendPoint => point !== null && point.order !== null)
        .sort((a, b) => compareGradeAsc(b, a))[0] ?? null;
    return { total: gradeRows.length, buckets, groups, latest: latestRow };
}

/**
 * 某学科近 N 次等级：只连同一量表（取最近一条等级行的量表）；
 * 该学科存在其他量表时 `incomparable = true`，UI 显示「量表变更，不可比」。
 */
export function gradeTrend(rows: StudyScoreRow[], subject: StudySubject, limit = 3): StudyGradeTrend {
    if (subject === "other" || limit <= 0) return { scale: null, points: [], incomparable: false };
    const all = rows
        .filter((row) => row.subject === subject && isGradeRow(row))
        .map(gradePointOf)
        .filter((point): point is StudyGradeTrendPoint => point !== null);
    if (all.length === 0) return { scale: null, points: [], incomparable: false };
    const latest = [...all].sort((a, b) => compareGradeAsc(b, a))[0];
    const scale = latest.scale;
    const points = all
        .filter((point) => point.scale === scale && point.order !== null)
        .sort(compareGradeAsc)
        .slice(-limit);
    const incomparable = all.some((point) => point.scale !== scale);
    return { scale, points, incomparable };
}

/** 作业完成率：done / (done+partial+missing)；exempt 不计入分母；无有效作业返回 null。 */
export function homeworkCompletion(rows: StudyHomeworkRow[]): number | null {
    const counts = homeworkCounts(rows);
    if (counts.denominator === 0) return null;
    return round1((counts.done / counts.denominator) * 100);
}

function homeworkCounts(rows: StudyHomeworkRow[]): { done: number; denominator: number } {
    let done = 0;
    let denominator = 0;
    for (const row of rows) {
        const status = row.hwStatus ?? "done";
        if (status === "exempt") continue;
        if (status !== "done" && status !== "partial" && status !== "missing") continue;
        denominator++;
        if (status === "done") done++;
    }
    return { done, denominator };
}

function latestStudyDate(rows: Array<Pick<StudyScoreRow, "date"> | Pick<StudyHomeworkRow, "date">>): string | null {
    let latest: string | null = null;
    for (const row of rows) {
        const date = String(row.date ?? "").trim();
        if (!parseStudyDate(date)) continue;
        if (!latest || date > latest) latest = date;
    }
    return latest;
}

/**
 * 学业页 4 个 KPI。调用方先按孩子/学期过滤；
 * 无有效成绩/作业时相应百分比与最近更新为 null，不返回 0。
 */
export function studyKpis(scoreRows: StudyScoreRow[], homeworkRows: StudyHomeworkRow[]): StudyKpis {
    const counted = scoreRows.filter((row) => row.subject !== "other" && isCountedScore(row));
    let percentSum = 0;
    let percentCount = 0;
    for (const row of counted) {
        const percent = scorePercent(row);
        if (percent === null) continue;
        percentSum += percent;
        percentCount++;
    }
    const gradeSample = scoreRows.filter((row) => row.subject !== "other" && isGradeRow(row)).length;
    const homework = homeworkCounts(homeworkRows);
    const pendingCount = scoreRows.filter((row) => {
        const status = row.scoreStatus ?? "taken";
        // 1.0a：新 `grade` 也算已录，避免只录量表的行被当成待补录。
        const hasGrade = effectiveGrade(row) !== null;
        return status === "taken" && row.score == null && !hasGrade;
    }).length;
    return {
        scorePercent: percentCount > 0 ? round1(percentSum / percentCount) : null,
        homeworkCompletion: homework.denominator > 0 ? round1((homework.done / homework.denominator) * 100) : null,
        pendingCount,
        latestUpdate: latestStudyDate([...scoreRows, ...homeworkRows]),
        scoreSample: percentCount,
        gradeSample,
        homeworkSample: homework.denominator,
    };
}
