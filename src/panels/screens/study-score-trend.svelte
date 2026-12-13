<script lang="ts">
    import { pointsToSmoothBezierPath } from "@/core/chart";
    import type { StudyGradeBucket, StudyGradeTrendPoint, StudyTrendPoint } from "@/core/study/study-analytics";
    import { gradeDistribution, gradeTrend, isCountedScore, isGradeRow, subjectTrend } from "@/core/study/study-analytics";
    import type { StudyScoreRow, StudySubject } from "@/core/study/study-domain";
    import { STUDY_SUBJECTS, studySubjectLabel } from "@/core/study/study-domain";
    import StudyEmpty from "./study-empty.svelte";
    import StudyScaleLegend, { studyGradeText, studyScaleText } from "./study-scale-legend.svelte";

    let { rows, t }: { rows: StudyScoreRow[]; t: (key: string) => string } = $props();

    interface GradeScaleView {
        scale: string;
        label: string;
        buckets: StudyGradeBucket[];
        points: StudyGradeTrendPoint[];
        latest?: StudyGradeTrendPoint;
        total: number;
    }

    interface SubjectView {
        subject: StudySubject;
        label: string;
        kind: "percent" | "grade" | "mixed";
        points: StudyTrendPoint[];
        latest?: StudyTrendPoint;
        delta: number | null;
        path: string;
        gradeScales: GradeScaleView[];
        /** 同一学科有多个量表：档位不连线，提示不可比 */
        incomparable: boolean;
    }

    function sparklinePath(points: Array<{ percent: number }>): string {
        if (points.length < 2) return "";
        const coords = points.map((point, index) => ({
            x: 4 + (index * 64) / (points.length - 1),
            y: 24 - (Math.max(0, Math.min(100, point.percent)) / 100) * 20,
        }));
        return pointsToSmoothBezierPath(coords, 0.2);
    }

    function gradeScalesOf(
        subject: StudySubject,
        rows: StudyScoreRow[],
        trend: ReturnType<typeof gradeTrend>,
    ): GradeScaleView[] {
        const subjectRows = rows.filter((row) => row.subject === subject);
        const distribution = gradeDistribution(subjectRows);
        return distribution.groups.map((group) => {
            const points = trend.points.filter((point) => point.scale === group.scale);
            const latest = points[points.length - 1]
                ?? (distribution.latest?.scale === group.scale ? distribution.latest : undefined);
            return {
                scale: group.scale,
                label: studyScaleText(group.scale, t),
                buckets: group.buckets,
                points,
                latest,
                total: group.total,
            };
        });
    }

    const groups = $derived.by((): SubjectView[] => {
        const percentSubjects = new Set<string>(
            rows.filter((row) => row.subject !== "other" && isCountedScore(row)).map((row) => row.subject),
        );
        const gradeSubjects = new Set<string>(
            rows.filter((row) => row.subject !== "other" && isGradeRow(row)).map((row) => row.subject),
        );
        const subjects = STUDY_SUBJECTS.filter(
            (subject) => subject !== "other" && (percentSubjects.has(subject) || gradeSubjects.has(subject)),
        ) as StudySubject[];
        return subjects.map((subject) => {
            const points = subjectTrend(rows, subject, 3);
            const latest = points[points.length - 1];
            const previous = points.length > 1 ? points[points.length - 2] : undefined;
            const delta = latest && previous
                ? Math.round((latest.percent - previous.percent) * 10) / 10
                : null;
            const trend = gradeTrend(rows, subject, 3);
            const gradeScales = gradeScalesOf(subject, rows, trend);
            const hasPercent = percentSubjects.has(subject);
            const hasGrade = gradeScales.length > 0;
            return {
                subject,
                label: studySubjectLabel(subject),
                kind: hasPercent && hasGrade ? "mixed" : hasPercent ? "percent" : "grade",
                points,
                latest,
                delta,
                path: sparklinePath(points),
                gradeScales,
                incomparable: trend.incomparable,
            };
        });
    });

    const hasPercentRows = $derived(rows.some((row) => row.subject !== "other" && isCountedScore(row)));
    const hasGradeRows = $derived(rows.some((row) => row.subject !== "other" && isGradeRow(row)));
    const otherCount = $derived(rows.filter((row) =>
        row.subject === "other" && (isCountedScore(row) || isGradeRow(row))
    ).length);
</script>

{#if groups.length === 0}
    {#if otherCount > 0}
        <div class="lv-study-trend__other-only" role="status">
            <b>{t("study.trend.other").replace("${n}", String(otherCount))}</b>
            <span>{t("study.trend.otherHint")}</span>
        </div>
    {:else}
        <div class="lv-study-trend__empty-pair">
            <StudyEmpty kind="scores" {t} />
            <StudyEmpty kind="grades" {t} />
        </div>
    {/if}
{:else}
    {#if !hasPercentRows}
        <p class="lv-study-trend__note" role="status">{t("study.empty.scores")}</p>
    {/if}
    <div class="lv-study-subjects" role="list" aria-label={t("study.scores.title")}>
        {#each groups as group (group.subject)}
            <div class="lv-study-subject" role="listitem" data-subject={group.subject} data-kind={group.kind}>
                <div class="lv-study-subject__head">
                    <b>{group.label}</b>
                    {#if group.latest}
                        <span class="lv-study-subject__score lv-num">
                            {group.latest.score}<span class="lv-study-subject__full">/{group.latest.fullScore}</span>
                        </span>
                    {:else if group.gradeScales.length > 0}
                        {#each group.gradeScales as gradeScale (gradeScale.scale)}
                            {#if gradeScale.latest}
                                <span class="lv-study-subject__grade lv-num" data-scale={gradeScale.scale}>
                                    {studyGradeText(gradeScale.scale, gradeScale.latest.grade, t)}
                                </span>
                            {/if}
                        {/each}
                    {/if}
                </div>

                {#if group.points.length > 0}
                    <div class="lv-study-subject__meta">
                        {#if group.latest}
                            <span>{group.latest.percent}%</span>
                            {#if group.delta !== null}
                                <span class="lv-study-delta" class:positive={group.delta > 0} class:negative={group.delta < 0}>
                                    {group.delta > 0 ? "+" : ""}{group.delta}
                                </span>
                            {/if}
                        {:else}
                            <span>—</span>
                        {/if}
                        <span class="lv-study-subject__hint">{t("study.trend.recent")}</span>
                    </div>
                    {#if group.path}
                        <svg class="lv-study-sparkline" viewBox="0 0 72 28" role="img" aria-label={`${group.label} ${t("study.trend.label")}`}>
                            <path class="lv-study-sparkline__path" d={group.path} />
                        </svg>
                    {:else}
                        <span class="lv-study-sparkline__insufficient">{t("study.trend.insufficient")}</span>
                    {/if}
                {/if}

                {#if group.gradeScales.length > 0}
                    <div class="lv-study-grade-groups">
                        {#each group.gradeScales as gradeScale (gradeScale.scale)}
                            <section class="lv-study-grade-card" data-scale={gradeScale.scale}
                                aria-label={`${group.label} ${gradeScale.label} ${t("study.trend.gradeDistribution")}`}>
                                <div class="lv-study-grade-card__head">
                                    <b class="lv-study-grade-card__scale">{gradeScale.label}</b>
                                    <span class="lv-study-subject__hint">
                                        {t("study.trend.gradeDistribution")} · <span class="lv-num">{gradeScale.total}</span>
                                    </span>
                                </div>
                                <div class="lv-study-grade-chips">
                                    {#each gradeScale.buckets as bucket (bucket.grade)}
                                        <span class="lv-study-grade-chip" data-code={bucket.grade}>
                                            <b>{studyGradeText(bucket.scale, bucket.grade, t)}</b>
                                            <span class="lv-num">{bucket.count}</span>
                                        </span>
                                    {/each}
                                </div>
                                <div class="lv-study-grade-band" role="img"
                                    aria-label={`${group.label} ${gradeScale.label} ${t("study.trend.gradeLabel")}`}>
                                    {#each gradeScale.points as point, index (point.itemID ?? `${point.date}-${index}`)}
                                        {#if index > 0}<span class="lv-study-grade-arrow" aria-hidden="true">→</span>{/if}
                                        <span class="lv-study-grade-pill">{studyGradeText(point.scale, point.grade, t)}</span>
                                    {:else}
                                        {#if gradeScale.latest}
                                            <span class="lv-study-grade-pill">{studyGradeText(gradeScale.scale, gradeScale.latest.grade, t)}</span>
                                        {/if}
                                    {/each}
                                </div>
                                <StudyScaleLegend scale={gradeScale.scale} {t} dense />
                            </section>
                        {/each}
                    </div>
                    {#if group.incomparable}
                        <p class="lv-study-trend__note" role="status">{t("study.trend.incomparable")}</p>
                    {/if}
                {/if}
            </div>
        {/each}
    </div>
    {#if !hasGradeRows}
        <p class="lv-study-trend__note" role="status">{t("study.empty.grades")}</p>
    {/if}
{/if}

{#if groups.length > 0 && otherCount > 0}
    <p class="lv-study-trend__other" role="status">{t("study.trend.other").replace("${n}", String(otherCount))}</p>
{/if}
