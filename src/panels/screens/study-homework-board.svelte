<script lang="ts">
    import type { StudyHomeworkRow } from "@/core/study/study-domain";
    import { studySubjectLabel } from "@/core/study/study-domain";
    import { homeworkCompletion } from "@/core/study/study-analytics";
    import { toLocalDateKey } from "@/core/study/study-term";
    import StudyEmpty from "./study-empty.svelte";

    let { rows, t }: { rows: StudyHomeworkRow[]; t: (key: string) => string } = $props();

    const todayKey = toLocalDateKey(new Date());

    function statusLabel(status: StudyHomeworkRow["hwStatus"]): string {
        switch (status) {
            case "partial": return t("field.hw_status.opt.partial");
            case "missing": return t("field.hw_status.opt.missing");
            case "exempt": return t("field.hw_status.opt.exempt");
            case "done":
            default: return t("field.hw_status.opt.done");
        }
    }

    const days = $derived.by(() => {
        const out: Array<{ key: string; label: string; percent: number | null; count: number }> = [];
        const now = new Date();
        for (let offset = 13; offset >= 0; offset--) {
            const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - offset);
            const key = toLocalDateKey(date);
            const dayRows = rows.filter((row) => row.date === key);
            out.push({
                key,
                label: `${date.getMonth() + 1}/${date.getDate()}`,
                percent: homeworkCompletion(dayRows),
                count: dayRows.length,
            });
        }
        return out;
    });

    const todayRows = $derived(rows.filter((row) => row.date === todayKey));
</script>

{#if rows.length === 0}
    <StudyEmpty kind="homework" {t} />
{:else}
    <section class="lv-study-hw" aria-label={t("study.homework.title")}>
        <div class="lv-study-hw__bars" aria-label={t("study.homework.recent14")}>
            {#each days as day (day.key)}
                <div class="lv-study-hw__day" title={`${day.key} · ${day.percent === null ? "—" : `${day.percent}%`}`}>
                    <div class="lv-study-hw__track">
                        {#if day.percent !== null}
                            <span class="lv-study-hw__fill" style:height={`${day.percent}%`}></span>
                        {/if}
                    </div>
                    <span class="lv-study-hw__label">{day.label}</span>
                    <span class="lv-study-hw__pct lv-num">{day.percent === null ? "—" : `${day.percent}%`}</span>
                </div>
            {/each}
        </div>

        <div class="lv-study-hw__today">
            <div class="lv-study-hw__today-head">
                <b>{t("study.homework.today")}</b>
                <span class="lv-caption">{todayKey}</span>
            </div>
            {#if todayRows.length === 0}
                <p class="lv-study-hw__empty">{t("study.empty.homework")}</p>
            {:else}
                <div class="lv-study-hw__list">
                    {#each todayRows as row (row.itemID ?? `${row.subject}-${row.date}`)}
                        <div class="lv-study-hw__row">
                            <span class="lv-study-hw__subject">{studySubjectLabel(row.subject)}</span>
                            <span class="lv-study-hw__status" data-status={row.hwStatus}>{statusLabel(row.hwStatus)}</span>
                            {#if row.durationMin !== null && row.durationMin !== undefined}
                                <span class="lv-study-hw__duration">{row.durationMin} {t("study.minute")}</span>
                            {/if}
                            {#if row.note}<span class="lv-study-hw__note">{row.note}</span>{/if}
                        </div>
                    {/each}
                </div>
            {/if}
        </div>
    </section>
{/if}
