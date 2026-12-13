<script lang="ts">
    import type { StudyScoreRow } from "@/core/study/study-domain";
    import {
        buildStudyReport,
        ibSummaryNote,
        studyReportBoundaryText,
        studyReportDescriptorText,
        studyReportHtml,
    } from "@/core/study/study-report";
    import { toLocalDateKey } from "@/core/study/study-term";
    import { handleStudyDialogKeydown } from "@/core/study/study-a11y";
    import { setHomeSheetLayer } from "@/core/sheet-layer";
    import { lvSurfaceStack } from "@/libs/lv-notice-kit";
    import StudyScaleLegend from "./study-scale-legend.svelte";
    import StudyEmpty from "./study-empty.svelte";
    import UiIcon from "@/ui/icon.svelte";

    let {
        rows,
        childName,
        term,
        t,
        onClose,
    }: {
        rows: StudyScoreRow[];
        childName: string;
        /** null = 全部学期 */
        term: string | null;
        t: (key: string) => string;
        onClose: () => void;
    } = $props();

    // 报告日期取当天；纯模型要求由调用方给，保证可测/可复现。
    const reportDate = toLocalDateKey(new Date());
    const report = $derived(buildStudyReport({ rows, childName, term, reportDate }));
    const termText = $derived(term ?? t("study.report.termAll"));

    let modalEl: HTMLElement | undefined = $state();
    let printBlocked = $state(false);

    function gradeHeader(legacy: boolean): string {
        return legacy ? t("study.report.gradeLegacy") : t("study.report.grade");
    }

    /** 复用 ledger-export 的窗口打印模式：新窗口写 HTML，HTML 里自己触发 window.print()。 */
    function print(): void {
        printBlocked = false;
        const html = studyReportHtml(report, t);
        const win = window.open("", "_blank");
        if (!win) {
            printBlocked = true;
            return;
        }
        win.document.write(html);
        win.document.close();
    }

    function onKeydown(event: KeyboardEvent): void {
        handleStudyDialogKeydown(event, modalEl, onClose);
    }

    $effect(() => {
        setHomeSheetLayer("study-report", true);
        const surface = lvSurfaceStack.push({
            id: "study-report",
            type: "dialog",
            dismiss: () => {
                onClose();
                return true;
            },
        });
        return () => {
            surface();
            setHomeSheetLayer("study-report", false);
        };
    });
</script>

<div class="lv-mask open lv-study-mask" aria-hidden="true" onclick={onClose}></div>
<div class="lv-modal open lv-study-modal" id="lv-study-report-modal" role="dialog" aria-modal="true"
    aria-labelledby="lv-study-report-title" tabindex="-1" bind:this={modalEl} onkeydown={onKeydown}>
    <div class="lv-sheet lv-study-report-sheet">
        <div class="lv-sheet-head">
            <b id="lv-study-report-title" class="lv-sheet-title"><UiIcon name="note" size={15} /> {t("study.report.title")}</b>
            <span class="lv-caption">{t("study.report.disclaimer")}</span>
            <span class="fn__flex-1"></span>
            <button type="button" class="lv-iconbtn" aria-label={t("study.report.close")} title={t("study.report.close")} onclick={onClose}>
                <UiIcon name="close" size={16} />
            </button>
        </div>

        <div class="lv-sheet-body lv-study-report-body">
            <div class="lv-study-report-meta">
                <b class="lv-study-report-meta__child">{childName}</b>
                <span>{t("study.report.metaTerm").replace("${term}", termText)}</span>
                <span>{t("study.report.metaDate").replace("${date}", reportDate)}</span>
                <span>{t("study.report.rowCount").replace("${n}", String(report.totalRows))}</span>
                {#if report.missing.absent > 0}
                    <span class="lv-study-report-meta__warn">{t("study.report.missingAbsent").replace("${n}", String(report.missing.absent))}</span>
                {/if}
                {#if report.missing.exempt > 0}
                    <span>{t("study.report.missingExempt").replace("${n}", String(report.missing.exempt))}</span>
                {/if}
                {#if report.missing.pending > 0}
                    <span class="lv-study-report-meta__warn">{t("study.report.pending").replace("${n}", String(report.missing.pending))}</span>
                {/if}
                {#if report.otherRows > 0}
                    <span>{t("study.report.otherSkipped").replace("${n}", String(report.otherRows))}</span>
                {/if}
            </div>

            {#if report.empty}
                <StudyEmpty kind="grades" {t} message={t("study.report.empty")} />
                <p class="lv-study-report-hint">{t("study.report.emptyHint")}</p>
            {:else}
                {#each report.groups as group (group.scale)}
                    <section class="lv-study-report-scale" data-scale={group.scale} data-legacy={group.legacy}
                        aria-label={group.labelKey ? t(group.labelKey) : group.label}>
                        <h3 class="lv-study-report-scale__title">{group.labelKey ? t(group.labelKey) : group.label}</h3>
                        <div class="lv-study-report-grid" role="table"
                            aria-label={`${group.labelKey ? t(group.labelKey) : group.label} ${t("study.report.descriptor")}`}>
                            <div class="lv-study-report-grid__head" role="row">
                                <span role="columnheader">{t("study.report.subject")}</span>
                                <span role="columnheader">{gradeHeader(group.legacy)}</span>
                                <span role="columnheader">{t("study.report.descriptor")}</span>
                                <span role="columnheader">{t("study.report.note")}</span>
                            </div>
                            {#each group.entries as entry (entry.subject)}
                                <div class="lv-study-report-grid__row" role="row" data-subject={entry.subject}>
                                    <span class="lv-study-report-cell lv-study-report-cell--subject" role="cell">
                                        <span class="lv-study-report-cell__label">{t("study.report.subject")}</span>
                                        <b>{entry.subjectLabel}</b>
                                        {#if entry.percent !== null}
                                            <span class="lv-study-report-pct">
                                                {t("study.report.percentNote")
                                                    .replace("${score}", String(entry.score))
                                                    .replace("${full}", String(entry.fullScore))}
                                            </span>
                                        {/if}
                                    </span>
                                    <span class="lv-study-report-cell lv-study-report-cell--grade lv-num" role="cell">
                                        <span class="lv-study-report-cell__label">{gradeHeader(group.legacy)}</span>
                                        <b>{entry.code ?? "—"}</b>
                                    </span>
                                    <span class="lv-study-report-cell" role="cell">
                                        <span class="lv-study-report-cell__label">{t("study.report.descriptor")}</span>
                                        {#if entry.code}
                                            {studyReportDescriptorText(entry, t) || t("study.report.descriptorMissing")}
                                        {:else}
                                            —
                                        {/if}
                                    </span>
                                    <span class="lv-study-report-cell lv-study-report-cell--note" role="cell">
                                        <span class="lv-study-report-cell__label">{t("study.report.note")}</span>
                                        {entry.note ?? "—"}
                                    </span>
                                </div>
                            {/each}
                        </div>
                        <StudyScaleLegend scale={group.scale} {t} dense />
                        {#if group.boundary}
                            <p class="lv-study-report-boundary">{studyReportBoundaryText(group.boundary, t)}</p>
                        {/if}
                    </section>
                {/each}
                {#if report.ib}
                    <p class="lv-study-report-ib">
                        <b>{t("study.report.ib")}</b>
                        <span>{ibSummaryNote(report.ib, t)}</span>
                    </p>
                {/if}
            {/if}

            {#if printBlocked}
                <p class="lv-study-report-warn" role="alert">{t("study.report.printBlocked")}</p>
            {/if}
            <p class="lv-study-report-disclaimer">{t("study.report.disclaimer")}</p>
        </div>

        <div class="lv-sheet-foot lv-study-report-foot">
            <button type="button" class="b3-button b3-button--outline" onclick={onClose}>{t("study.report.close")}</button>
            <span class="fn__flex-1"></span>
            <button type="button" class="b3-button" onclick={print} disabled={report.empty}>
                {t("study.report.print")}
            </button>
        </div>
    </div>
</div>
