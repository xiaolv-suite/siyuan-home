<script lang="ts">
    import { pointsToSmoothBezierPath } from "@/core/chart";
    import type { StudyGradeBucket, StudyGradeTrendPoint, StudyTrendPoint } from "@/core/study/study-analytics";
    import { gradeDistribution, gradeTrend, isCountedScore, isGradeRow, subjectTrend } from "@/core/study/study-analytics";
    import type { StudyGradeLevel, StudyScoreRow, StudySubject } from "@/core/study/study-domain";
    import { STUDY_SUBJECTS, studySubjectLabel } from "@/core/study/study-domain";
    import StudyEmpty from "./study-empty.svelte";

    let { rows, t }: { rows: StudyScoreRow[]; t: (key: string) => string } = $props();

    interface SubjectView {
        subject: StudySubject;
        label: string;
        kind: "percent" | "grade";
        points: StudyTrendPoint[];
        latest?: StudyTrendPoint;
        delta: number | null;
        path: string;
        gradePoints: StudyGradeTrendPoint[];
        gradeLatest?: StudyGradeTrendPoint;
        gradeBuckets: StudyGradeBucket[];
    }

    function sparklinePath(points: Array<{ percent: number }>): string {
        if (points.length < 2) return "";
        const coords = points.map((point, index) => ({
            x: 4 + (index * 64) / (points.length - 1),
            y: 24 - (Math.max(0, Math.min(100, point.percent)) / 100) * 20,
        }));
        return pointsToSmoothBezierPath(coords, 0.2);
    }

    function gradeLabel(grade: StudyGradeLevel): string {
        return t(`field.grade_level.opt.${grade}`);
    }

    function distributionText(buckets: StudyGradeBucket[]): string {
        return buckets.map((bucket) => `${gradeLabel(bucket.grade)} ${bucket.count}`).join(" · ");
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
            const gradePoints = gradeTrend(rows, subject, 3);
            const distribution = gradeDistribution(rows.filter((row) => row.subject === subject));
            const latest = points[points.length - 1];
            const previous = points.length > 1 ? points[points.length - 2] : undefined;
            const delta = latest && previous
                ? Math.round((latest.percent - previous.percent) * 10) / 10
                : null;
            return {
                subject,
                label: studySubjectLabel(subject),
                kind: points.length > 0 ? "percent" : "grade",
                points,
                latest,
                delta,
                path: sparklinePath(points),
                gradePoints,
                gradeLatest: gradePoints[gradePoints.length - 1] ?? distribution.latest ?? undefined,
                gradeBuckets: distribution.buckets,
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
            {#if group.kind === "percent"}
                <div class="lv-study-subject" role="listitem" data-subject={group.subject} data-kind="percent">
                    <div class="lv-study-subject__head">
                        <b>{group.label}</b>
                        {#if group.latest}
                            <span class="lv-study-subject__score lv-num">
                                {group.latest.score}<span class="lv-study-subject__full">/{group.latest.fullScore}</span>
                            </span>
                        {/if}
                    </div>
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
                    {#if group.gradePoints.length > 0}
                        <div class="lv-study-grade-extra" data-kind="grade-extra">
                            <div class="lv-study-subject__meta">
                                <span>{distributionText(group.gradeBuckets)}</span>
                                <span class="lv-study-subject__hint">{t("study.trend.gradeDistribution")} · {t("study.trend.recent")}</span>
                            </div>
                            <div class="lv-study-grade-band" role="img" aria-label={`${group.label} ${t("study.trend.gradeLabel")}`}>
                                {#each group.gradePoints as point, index (point.itemID ?? `${point.date}-${index}`)}
                                    {#if index > 0}<span class="lv-study-grade-arrow" aria-hidden="true">→</span>{/if}
                                    <span class="lv-study-grade-pill">{gradeLabel(point.grade)}</span>
                                {/each}
                            </div>
                        </div>
                    {/if}
                </div>
            {:else}
                <div class="lv-study-subject" role="listitem" data-subject={group.subject} data-kind="grade">
                    <div class="lv-study-subject__head">
                        <b>{group.label}</b>
                        {#if group.gradeLatest}
                            <span class="lv-study-subject__grade lv-num">{gradeLabel(group.gradeLatest.grade)}</span>
                        {/if}
                    </div>
                    <div class="lv-study-subject__meta">
                        <span>{distributionText(group.gradeBuckets)}</span>
                        <span class="lv-study-subject__hint">{t("study.trend.gradeDistribution")} · {t("study.trend.recent")}</span>
                    </div>
                    <div class="lv-study-grade-band" role="img" aria-label={`${group.label} ${t("study.trend.gradeLabel")}`}>
                        {#each group.gradePoints as point, index (point.itemID ?? `${point.date}-${index}`)}
                            {#if index > 0}<span class="lv-study-grade-arrow" aria-hidden="true">→</span>{/if}
                            <span class="lv-study-grade-pill">{gradeLabel(point.grade)}</span>
                        {:else}
                            {#if group.gradeLatest}
                                <span class="lv-study-grade-pill">{gradeLabel(group.gradeLatest.grade)}</span>
                            {/if}
                        {/each}
                    </div>
                </div>
            {/if}
        {/each}
    </div>
    {#if !hasGradeRows}
        <p class="lv-study-trend__note" role="status">{t("study.empty.grades")}</p>
    {/if}
{/if}

{#if groups.length > 0 && otherCount > 0}
    <p class="lv-study-trend__other" role="status">{t("study.trend.other").replace("${n}", String(otherCount))}</p>
{/if}
