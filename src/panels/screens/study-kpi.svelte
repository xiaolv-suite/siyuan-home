<script lang="ts">
    import type { StudyKpis } from "@/core/study/study-analytics";
    import UiIcon from "@/ui/icon.svelte";
    import type { UiIconName } from "@/ui/icons";

    let { kpis, hasData, t }: { kpis: StudyKpis; hasData: boolean; t: (key: string) => string } = $props();

    const cards = $derived.by((): Array<{ key: string; label: string; value: string; hint: string; icon: UiIconName }> => {
        const hasPercent = kpis.scoreSample > 0;
        const hasGrade = kpis.gradeSample > 0;
        const scoreValue = kpis.scorePercent === null
            ? (hasGrade ? t("study.kpi.gradeOnly") : "—")
            : `${kpis.scorePercent}%`;
        const scoreHint = hasPercent
            ? (hasGrade
                ? t("study.kpi.scoreHintSplit")
                    .replace("${n}", String(kpis.scoreSample))
                    .replace("${g}", String(kpis.gradeSample))
                : t("study.kpi.scoreHint").replace("${n}", String(kpis.scoreSample)))
            : (hasGrade
                ? t("study.kpi.scoreHintGradeOnly").replace("${g}", String(kpis.gradeSample))
                : t("study.kpi.noData"));
        return [
            {
                key: "score",
                label: t("study.kpi.score"),
                value: scoreValue,
                hint: scoreHint,
                icon: "note",
            },
            {
                key: "homework",
                label: t("study.kpi.homework"),
                value: kpis.homeworkCompletion === null ? "—" : `${kpis.homeworkCompletion}%`,
                hint: kpis.homeworkSample > 0 ? t("study.kpi.homeworkHint").replace("${n}", String(kpis.homeworkSample)) : t("study.kpi.noData"),
                icon: "calendar",
            },
            {
                key: "pending",
                label: t("study.kpi.pending"),
                value: hasData ? String(kpis.pendingCount) : "—",
                hint: t("study.kpi.pendingHint"),
                icon: "alert",
            },
            {
                key: "latest",
                label: t("study.kpi.latest"),
                value: kpis.latestUpdate ?? "—",
                hint: kpis.latestUpdate ? t("study.kpi.latestHint") : t("study.kpi.noData"),
                icon: "note",
            },
        ];
    });
</script>

<div class="lv-study-kpis" aria-label={t("study.kpi.title")}>
    {#each cards as card (card.key)}
        <div class="lv-study-kpi" data-kpi={card.key}>
            <span class="lv-study-kpi__icon" aria-hidden="true"><UiIcon name={card.icon} size={16} /></span>
            <span class="lv-study-kpi__label">{card.label}</span>
            <b class="lv-study-kpi__value lv-num">{card.value}</b>
            <span class="lv-study-kpi__hint">{card.hint}</span>
        </div>
    {/each}
</div>
