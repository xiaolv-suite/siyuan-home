/**
 * 家长报告单纯模型（1.0a / WO-16-05）：
 * - 输入是本学期该孩子的成绩行（读取层已归一化），输出「一学期一页」的报告数据；
 * - 等级为主：每个 (科目, 量表) 取最近一条已考行；同一学科多量表分卡展示，不合并、不换算；
 * - 描述词缺失就返回 null，由 UI 显示「未配置描述」，不猜、不编；
 * - boundary 只在量表自己配置了且带来源时输出，绝不预置 A=90；
 * - IB 只在 6 科齐全且核心已记录时给总分；1.0a 没有核心数据 → 始终「未完整」，不显示 /45；
 * - 出勤/努力/教师评语 1.0a 无字段，模型不产出，报告整行省略（不写 0、不写占位）；
 * - 纯模型层：不依赖思源 API、不读 i18n、不碰 DOM；HTML 由 `studyReportHtml` 纯函数产出，便于快照测试。
 */
import type { StudyScoreRow, StudySubject } from "./study-domain";
import { STUDY_SUBJECTS, studySubjectLabel } from "./study-domain";
import { effectiveGrade, scorePercent } from "./study-analytics";
import { findStudyScaleWithLegacy } from "./study-domain";
import type { StudyScale } from "./study-scale";

export interface StudyReportLegendItem {
    code: string;
    /** i18n key（内置量表） */
    descriptorKey: string | null;
    /** 自定义量表的纯文本描述 */
    descriptorText: string | null;
}

export interface StudyReportEntry {
    subject: StudySubject;
    subjectLabel: string;
    /** 等级代码；只有百分制分数时是 null（报告显示「—」并小字附分数） */
    code: string | null;
    descriptorKey: string | null;
    descriptorText: string | null;
    /** 家长 note，不是教师评语 */
    note: string | null;
    percent: number | null;
    score: number | null;
    fullScore: number | null;
    date: string;
    legacy: boolean;
}

export interface StudyReportBoundary {
    source: string;
    effectiveFrom?: string;
    ranges: Array<{ grade: string; min: number; max: number }>;
}

export interface StudyReportGroup {
    scale: string;
    labelKey: string | null;
    label: string;
    kind: string;
    ordinal: boolean;
    legacy: boolean;
    entries: StudyReportEntry[];
    legend: StudyReportLegendItem[];
    boundary: StudyReportBoundary | null;
}

export interface StudyReportIbSummary {
    subjectCount: number;
    sum: number;
    max: number;
    /** 1.0a 没有 TOK/EE 记录，恒为 false；1.0b 有核心表后再打开 */
    coreRecorded: boolean;
    complete: boolean;
    /** 只在 complete 时给总分；1.0a 恒为 null（不显示 /45） */
    total: number | null;
}

export interface StudyReportMissing {
    absent: number;
    exempt: number;
    /** 已考但没有分数也没有等级：报告里提示「待补」，不写 0 分 */
    pending: number;
}

export interface StudyReport {
    childName: string;
    term: string | null;
    reportDate: string;
    groups: StudyReportGroup[];
    ib: StudyReportIbSummary | null;
    missing: StudyReportMissing;
    /** 本学期参与报告聚合的成绩行数（含缺测，用于空态判断与页脚 n） */
    totalRows: number;
    /** 「综合/模考」不进报告单的条数 */
    otherRows: number;
    empty: boolean;
}

export interface StudyReportInput {
    rows: readonly StudyScoreRow[];
    childName: string;
    /** YYYY-YYYY-S；null = 全部学期（报告头显示「全部学期」） */
    term: string | null;
    /** 报告日期 YYYY-MM-DD；由调用方给，保证快照可复现 */
    reportDate: string;
}

const IB_SCALE = "ib-dp";
const IB_SUBJECTS_REQUIRED = 6;
const IB_SUBJECT_MAX = 7;

function descriptorOf(scale: StudyScale, code: string): { key: string | null; text: string | null } {
    const descriptor = scale.descriptors?.[code];
    if (!descriptor) return { key: null, text: null };
    return { key: descriptor.labelKey ?? null, text: descriptor.text?.trim() || null };
}

function rowOrder(row: StudyScoreRow): string {
    return [
        String(row.date ?? ""),
        String(row.examName ?? ""),
        String(row.itemID ?? ""),
    ].join("|");
}

/** 同一 (科目, 量表) 取最近一条；同日按考试名、itemID 兜底，保证确定。 */
function latestRows(rows: readonly StudyScoreRow[]): Map<string, StudyScoreRow> {
    const latest = new Map<string, StudyScoreRow>();
    for (const row of rows) {
        const grade = effectiveGrade(row);
        const scale = grade?.scale ?? (scorePercent(row) !== null ? "legacy-percent" : "");
        if (!scale) continue;
        const key = `${row.subject}\u0000${scale}`;
        const current = latest.get(key);
        if (!current || rowOrder(row) > rowOrder(current)) latest.set(key, row);
    }
    return latest;
}

function boundaryOf(scale: StudyScale): StudyReportBoundary | null {
    const boundary = scale.boundaries;
    if (!boundary || !boundary.entries?.length) return null;
    const source = String(boundary.source ?? "").trim();
    // 没有来源的区间不允许出现在报告里：避免被当成学校口径。
    if (!source) return null;
    return {
        source,
        ...(boundary.effectiveFrom ? { effectiveFrom: boundary.effectiveFrom } : {}),
        ranges: boundary.entries.map((entry) => ({ grade: entry.grade, min: entry.min, max: entry.max })),
    };
}

function buildEntry(row: StudyScoreRow, scale: StudyScale | null): StudyReportEntry {
    const grade = effectiveGrade(row);
    const code = grade?.code ?? null;
    const descriptor = scale && code ? descriptorOf(scale, code) : { key: null, text: null };
    const percent = scorePercent(row);
    return {
        subject: row.subject,
        subjectLabel: studySubjectLabel(row.subject),
        code,
        descriptorKey: descriptor.key,
        descriptorText: descriptor.text,
        note: String(row.note ?? "").trim() || null,
        percent,
        score: percent !== null ? Number(row.score) : null,
        fullScore: percent !== null ? Number(row.fullScore) : null,
        date: String(row.date ?? ""),
        legacy: Boolean(grade?.legacy),
    };
}

/**
 * 组装一学期报告单。`rows` 应已按孩子/学期过滤（读取层的 readStudyScoresAll）。
 * 规则：只收已考（taken）行；`other`（综合/模考）不进报告；同科同量表取最近一条。
 */
export function buildStudyReport(input: StudyReportInput): StudyReport {
    const rows = [...(input.rows ?? [])];
    const missing: StudyReportMissing = { absent: 0, exempt: 0, pending: 0 };
    const otherRows = rows.filter((row) => row.subject === "other").length;

    const usable: StudyScoreRow[] = [];
    for (const row of rows) {
        if (row.subject === "other") continue;
        const status = row.scoreStatus ?? "taken";
        if (status === "absent") {
            missing.absent++;
            continue;
        }
        if (status === "exempt") {
            missing.exempt++;
            continue;
        }
        if (status === "planned") continue;
        const grade = effectiveGrade(row);
        const percent = scorePercent(row);
        if (!grade && percent === null) {
            missing.pending++;
            continue;
        }
        // pum 是等级内位置分，不是等级；报告不把它当等级展示。
        if (grade && !grade.counted) continue;
        usable.push(row);
    }

    const latest = latestRows(usable);
    const groups = new Map<string, StudyReportGroup>();
    for (const row of latest.values()) {
        const grade = effectiveGrade(row);
        const scaleId = grade?.scale ?? "legacy-percent";
        const scale = findStudyScaleWithLegacy(scaleId);
        let group = groups.get(scaleId);
        if (!group) {
            group = {
                scale: scaleId,
                labelKey: scale?.labelKey ?? null,
                label: scale?.label ?? scaleId,
                kind: scale?.kind ?? "percent",
                ordinal: scale?.ordinal ?? false,
                legacy: Boolean(grade?.legacy) || scaleId.startsWith("legacy-"),
                entries: [],
                legend: scale
                    ? scale.values.map((value) => ({
                        code: value.code,
                        descriptorKey: descriptorOf(scale, value.code).key,
                        descriptorText: descriptorOf(scale, value.code).text,
                    }))
                    : [],
                boundary: scale ? boundaryOf(scale) : null,
            };
            groups.set(scaleId, group);
        }
        group.entries.push(buildEntry(row, scale ?? null));
    }

    const subjectRank = (subject: StudySubject): number => {
        const index = STUDY_SUBJECTS.indexOf(subject);
        return index < 0 ? STUDY_SUBJECTS.length : index;
    };
    const ordered = [...groups.values()]
        .map((group) => ({
            ...group,
            entries: [...group.entries].sort((a, b) => subjectRank(a.subject) - subjectRank(b.subject)),
        }))
        .sort((a, b) => Number(a.legacy) - Number(b.legacy) || a.scale.localeCompare(b.scale));

    const ibGroup = ordered.find((group) => group.scale === IB_SCALE);
    const ibCodes = (ibGroup?.entries ?? [])
        .map((entry) => (entry.code === null ? Number.NaN : Number(entry.code)))
        .filter((value) => Number.isInteger(value) && value >= 1 && value <= IB_SUBJECT_MAX);
    const ib = ibGroup
        ? {
            subjectCount: ibGroup.entries.length,
            sum: ibCodes.reduce((sum, value) => sum + value, 0),
            max: ibGroup.entries.length * IB_SUBJECT_MAX,
            coreRecorded: false,
            complete: false,
            total: null,
        }
        : null;

    return {
        childName: String(input.childName ?? "").trim(),
        term: input.term,
        reportDate: input.reportDate,
        groups: ordered,
        ib,
        missing,
        totalRows: rows.length,
        otherRows,
        empty: ordered.length === 0,
    };
}

/** IB 行的补充说明：6 科齐全才给「6 科合计」，核心未记录时不出现 /45。 */
export function ibSummaryNote(
    ib: StudyReportIbSummary,
    t: (key: string) => string,
): string {
    if (ib.subjectCount < IB_SUBJECTS_REQUIRED) {
        return t("study.report.ibIncomplete").replace("${n}", String(ib.subjectCount));
    }
    return t("study.report.ibPartial")
        .replace("${sum}", String(ib.sum))
        .replace("${max}", String(ib.max));
}

function escapeHtml(value: string): string {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

export function studyReportDescriptorText(
    item: { descriptorKey: string | null; descriptorText: string | null },
    t: (key: string) => string,
): string {
    if (item.descriptorText) return item.descriptorText;
    if (item.descriptorKey) return t(item.descriptorKey);
    return "";
}

export function studyReportBoundaryText(boundary: StudyReportBoundary, t: (key: string) => string): string {
    const ranges = boundary.ranges
        .map((range) => `${range.grade} ${range.min}–${range.max}`)
        .join(" · ");
    const base = t("study.report.boundary")
        .replace("${ranges}", ranges)
        .replace("${source}", boundary.source);
    return boundary.effectiveFrom
        ? `${base} · ${t("study.report.boundaryFrom").replace("${date}", boundary.effectiveFrom)}`
        : base;
}

/**
 * 打印用 A4 HTML（纯函数，便于快照测试）：一页一学期，控件在 @media print 隐藏。
 * 结构：头 → 每量表一张表（科目/等级/描述/家长备注）→ IB 附注 → 页脚 legend/boundary → 免责声明。
 */
export function studyReportHtml(report: StudyReport, t: (key: string) => string): string {
    const esc = escapeHtml;
    const termText = report.term ?? t("study.report.termAll");
    const missingBits: string[] = [];
    if (report.missing.absent > 0) missingBits.push(t("study.report.missingAbsent").replace("${n}", String(report.missing.absent)));
    if (report.missing.exempt > 0) missingBits.push(t("study.report.missingExempt").replace("${n}", String(report.missing.exempt)));
    if (report.missing.pending > 0) missingBits.push(t("study.report.pending").replace("${n}", String(report.missing.pending)));

    const groupsHtml = report.groups.map((group) => {
        const scaleName = group.labelKey ? t(group.labelKey) : group.label;
        const gradeHeader = group.legacy ? t("study.report.gradeLegacy") : t("study.report.grade");
        const rows = group.entries.map((entry) => {
            const gradeCell = entry.code ? esc(entry.code) : "—";
            const descriptor = entry.code
                ? (studyReportDescriptorText(entry, t) || t("study.report.descriptorMissing"))
                : "—";
            const percentNote = entry.percent !== null
                ? `<div class="pct">${t("study.report.percentNote")
                    .replace("${score}", String(entry.score))
                    .replace("${full}", String(entry.fullScore))}</div>`
                : "";
            return `<tr><td class="sub">${esc(entry.subjectLabel)}${percentNote}</td>`
                + `<td class="grade">${gradeCell}</td>`
                + `<td>${esc(descriptor)}</td>`
                + `<td class="note">${esc(entry.note ?? "—")}</td></tr>`;
        }).join("");
        const legend = group.legend.length > 0
            ? `<div class="legend"><b>${esc(t("study.report.legend"))}</b>（${esc(scaleName)}）`
                + group.legend.map((item) => {
                    const text = studyReportDescriptorText(item, t);
                    return `<span>${esc(item.code)}${text ? ` ${esc(text)}` : ""}</span>`;
                }).join(" · ")
                + `</div>`
            : "";
        const boundary = group.boundary
            ? `<div class="legend">${esc(studyReportBoundaryText(group.boundary, t))}</div>`
            : "";
        return `<section class="scale-block"><h2>${esc(scaleName)}</h2>`
            + `<table><thead><tr><th>${esc(t("study.report.subject"))}</th><th>${esc(gradeHeader)}</th>`
            + `<th>${esc(t("study.report.descriptor"))}</th><th>${esc(t("study.report.note"))}</th></tr></thead>`
            + `<tbody>${rows}</tbody></table>${legend}${boundary}</section>`;
    }).join("");

    const ibHtml = report.ib
        ? `<section class="ib"><b>${esc(t("study.report.ib"))}</b>`
            + `<span>${esc(ibSummaryNote(report.ib, t))}</span>`
            + (report.ib.complete && report.ib.total !== null
                ? `<span>${report.ib.total}/45</span>`
                : "")
            + `</section>`
        : "";

    const emptyHtml = report.empty
        ? `<p class="empty">${esc(t("study.report.empty"))}</p>`
        : "";

    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${esc(t("study.report.title"))}</title>
<style>
@page{size:A4 portrait;margin:14mm 12mm}
body{font-family:system-ui,-apple-system,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;margin:0;padding:18px;color:#1f2328;background:#fff;font-size:12px;line-height:1.5}
.head{display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;border-bottom:1px solid #d0d7de;padding-bottom:8px;margin-bottom:12px}
.head b{font-size:16px}
.head .sub{font-size:11px;color:#57606a}
.meta{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:11px;color:#57606a;margin-bottom:10px}
section{margin:0 0 10px;page-break-inside:avoid}
h2{font-size:13px;margin:0 0 4px}
table{width:100%;border-collapse:collapse}
th,td{border:1px solid #d0d7de;padding:5px 6px;text-align:left;vertical-align:top}
th{background:#f6f8fa;font-weight:600;font-size:11px}
td.sub{width:26%}
td.grade{width:12%;font-weight:600;text-align:center}
td.note{width:34%}
.pct{font-size:10px;color:#57606a;font-weight:400}
.legend{font-size:10px;color:#57606a;margin-top:3px}
.ib{display:flex;gap:10px;align-items:baseline;font-size:11px}
.empty{color:#57606a}
.foot{border-top:1px solid #d0d7de;margin-top:10px;padding-top:6px;font-size:10px;color:#57606a}
.printbtn{padding:7px 18px;border:none;border-radius:8px;background:#0969da;color:#fff;font-size:13px;cursor:pointer}
@media print{.noprint{display:none}body{padding:0}}
</style></head><body>
<div class="head"><b>${esc(t("study.report.title"))}</b><span class="sub">${esc(report.childName)}</span>
<div class="noprint"><button class="printbtn" onclick="window.print()">${esc(t("study.report.print"))}</button></div></div>
<div class="meta"><span>${esc(t("study.report.metaTerm").replace("${term}", termText))}</span><span>${esc(t("study.report.metaDate").replace("${date}", report.reportDate))}</span>
<span>${esc(t("study.report.rowCount").replace("${n}", String(report.totalRows)))}</span>
${missingBits.length > 0 ? `<span>${esc(missingBits.join(" · "))}</span>` : ""}</div>
${emptyHtml}${groupsHtml}${ibHtml}
<div class="foot">${esc(t("study.report.disclaimer"))}</div>
<script>window.print()<\/script></body></html>`;
}
