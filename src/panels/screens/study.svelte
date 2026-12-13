<script lang="ts">
    import type { HomePluginLike } from "@/types/plugin";
    import { Dialog } from "siyuan";
    import { homeNotify as showMessage } from "@/libs/notice";
    import { cellContentText } from "@/core/avcell";
    import { renderLedgerAll } from "@/core/siyuan";
    import { calculateSchoolingStage } from "@/core/schooling";
    import { panelSession, type StudyTab } from "../panel-session";
    import { consumeStudyTarget } from "@/core/study/study-target";
    import { restoreStudyFocus } from "@/core/study/study-a11y";
    import { childLabel, listStudyChildren, resolveStudyChild } from "@/core/study/study-context";
    import { currentTerm, termLabel, toLocalDateKey } from "@/core/study/study-term";
    import type { StudyHomeworkRow, StudyScoreRow } from "@/core/study/study-domain";
    import { studyKpis } from "@/core/study/study-analytics";
    import {
        readStudyHomeworkAll,
        readStudySchooling,
        readStudyScoresAll,
        type StudyReadWarning,
        type StudySchoolingProjection,
    } from "@/core/study/study-read";
    import UiIcon from "@/ui/icon.svelte";
    import StudyEmpty from "./study-empty.svelte";
    import StudyKpi from "./study-kpi.svelte";
    import StudyScoreTrend from "./study-score-trend.svelte";
    import StudyHomeworkBoard from "./study-homework-board.svelte";
    import StudyReceipt from "./study-receipt.svelte";
    import StudyScoreForm from "./study-score-form.svelte";
    import StudyReport from "./study-report.svelte";
    import StudyHomeworkForm from "./study-homework-form.svelte";
    import StudyExamImport from "./study-exam-import.svelte";

    let {
        plugin,
        t,
        version,
        onGoto,
        onOpenLedger,
    }: {
        plugin: HomePluginLike;
        t: (k: string) => string;
        version?: number;
        onGoto?: (screen: string) => void;
        onOpenLedger?: (moduleId: string) => void;
    } = $props();

    // svelte-ignore state_referenced_locally
    const session = panelSession(plugin);
    const isGuest = $derived.by(() => {
        void version;
        return Boolean(plugin.runtime?.guestModeActive);
    });
    const children = $derived.by(() => {
        void version;
        return listStudyChildren(plugin.settings);
    });

    // 初始孩子来自会话；会话可能存 settings id 或台账 avItemId，统一归一为 settings id。
    // svelte-ignore state_referenced_locally
    let selectedChildId = $state(session.studyChildId ? (resolveStudyChild(plugin.settings, session.studyChildId)?.id ?? "") : "");
    let selectedTerm = $state(session.studyTerm ?? currentTerm() ?? "all");
    let activeTab = $state<StudyTab>(session.studyTab ?? "scores");

    const selectedChild = $derived.by(() => {
        void version;
        return resolveStudyChild(plugin.settings, selectedChildId) ?? children[0] ?? null;
    });

    let scoreRows = $state<StudyScoreRow[]>([]);
    let homeworkRows = $state<StudyHomeworkRow[]>([]);
    let schoolingRows = $state<StudySchoolingProjection[]>([]);
    let loading = $state(false);
    let loadError = $state("");
    let readWarning = $state<StudyReadWarning | null>(null);
    let schoolingWarning = $state<StudyReadWarning | null>(null);
    let dataVersion = $state(0);
    let scoreFormOpen = $state(false);
    let reportOpen = $state(false);
    let homeworkFormOpen = $state(false);
    let examImportOpen = $state(false);
    let scoreInvoker: HTMLElement | undefined;
    let homeworkInvoker: HTMLElement | undefined;
    let examInvoker: HTMLElement | undefined;
    let loadToken = 0;

    const kpis = $derived(studyKpis(scoreRows, homeworkRows));
    const hasData = $derived(scoreRows.length > 0 || homeworkRows.length > 0 || schoolingRows.length > 0);

    const warningText = $derived.by(() => {
        switch (readWarning) {
            case "not-provisioned": return t("study.warning.notProvisioned");
            case "missing-columns": return t("study.warning.missingColumns");
            case "incomplete": return t("study.warning.incomplete");
            case "read-failed": return t("study.warning.readFailed");
            case "member-not-synced": return t("study.warning.memberNotSynced");
            default: return "";
        }
    });

    function recentTerms(base: string): string[] {
        const match = /^(\d{4})-(\d{4})-([12])$/.exec(base);
        if (!match) return base ? [base] : [];
        let start = Number(match[1]);
        let season = Number(match[3]) as 1 | 2;
        const out = [base];
        for (let i = 0; i < 4; i++) {
            if (season === 2) season = 1;
            else { season = 2; start -= 1; }
            out.push(`${start}-${start + 1}-${season}`);
        }
        return out;
    }

    const termOptions = $derived.by(() => {
        const base = currentTerm() ?? selectedTerm;
        const list = recentTerms(base);
        if (selectedTerm && selectedTerm !== "all" && !list.includes(selectedTerm)) list.unshift(selectedTerm);
        return ["all", ...list];
    });

    function goBack() {
        if (typeof window !== "undefined" && window.history.length > 1) window.history.back();
        else onGoto?.("overview");
    }

    /** 12.15.2：无孩子时直达成员新增表单并预选 child；保存后成员页送回本页。 */
    function addChildMember() {
        session.memberEditorRequest = { role: "child", returnToStudy: true };
        onGoto?.("members");
    }

    function invokerFrom(event: MouseEvent | undefined): HTMLElement | undefined {
        const target = event?.currentTarget;
        if (target instanceof HTMLElement) return target;
        return document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
    }

    function openScoreForm(event?: MouseEvent) {
        scoreInvoker = invokerFrom(event);
        scoreFormOpen = true;
    }

    function closeScoreForm() {
        scoreFormOpen = false;
        restoreStudyFocus(scoreInvoker);
    }

    function openHomeworkForm(event?: MouseEvent) {
        homeworkInvoker = invokerFrom(event);
        homeworkFormOpen = true;
    }

    function closeHomeworkForm() {
        homeworkFormOpen = false;
        restoreStudyFocus(homeworkInvoker);
    }

    function openExamImport(event?: MouseEvent) {
        examInvoker = invokerFrom(event);
        examImportOpen = true;
    }

    function closeExamImport() {
        examImportOpen = false;
        restoreStudyFocus(examInvoker);
    }

    function onTabKeydown(event: KeyboardEvent, index: number) {
        if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const buttons = [...(((event.currentTarget as HTMLElement).parentElement
            ?.querySelectorAll<HTMLButtonElement>('[role="tab"]')) ?? [])];
        if (buttons.length === 0) return;
        const next = event.key === "Home"
            ? 0
            : event.key === "End"
                ? buttons.length - 1
                : event.key === "ArrowRight"
                    ? (index + 1) % buttons.length
                    : (index - 1 + buttons.length) % buttons.length;
        buttons[next]?.focus();
        buttons[next]?.click();
    }

    function categoryLabel(value: string | undefined): string {
        if (!value) return "";
        const key = `field.category.opt.${value}`;
        const label = t(key);
        return label === key ? value : label;
    }

    function statusLabel(value: string | undefined): string {
        if (!value) return "";
        const key = `field.status.opt.${value}`;
        const label = t(key);
        return label === key ? value : label;
    }

    function schoolingGrade(row: StudySchoolingProjection): string {
        if (row.grade) return row.grade;
        if (!row.category) return t("study.schooling.unknown");
        const stage = calculateSchoolingStage({
            category: row.category,
            enrollYear: row.enrollYear ?? undefined,
            today: toLocalDateKey(),
        });
        if (!stage?.currentGradeLabel) return t("study.schooling.unknown");
        return `${stage.currentGradeLabel} (${t("study.schooling.estimate")})`;
    }

    function schoolingProgress(row: StudySchoolingProjection): number | null {
        if (!row.category) return null;
        const stage = calculateSchoolingStage({
            category: row.category,
            enrollYear: row.enrollYear ?? undefined,
            today: toLocalDateKey(),
        });
        return stage ? stage.stageProgressPercent : null;
    }

    async function openCsvImport(moduleId: "study-scores" | "study-homework") {
        const ref = plugin.settings.dbRefs?.[moduleId];
        if (!ref?.avId) {
            showMessage(t("diag.missing"), 3000, "info");
            return;
        }
        try {
            const { openCsvImportModal } = await import("@/core/ledger-modals");
            await openCsvImportModal({
                active: moduleId,
                ref,
                plugin,
                t,
                DialogCls: Dialog,
                showMessageFn: showMessage,
                renderLedgerAllFn: renderLedgerAll,
                cellTextFn: cellContentText,
                filterMemberId: selectedChild?.avItemId,
                onReload: async () => { dataVersion += 1; },
            });
        } catch (error) {
            showMessage(error instanceof Error ? error.message : String(error), 5000, "error");
        }
    }

    async function load(memberAvItemId: string) {        const token = ++loadToken;
        loading = true;
        loadError = "";
        readWarning = null;
        schoolingWarning = null;
        try {
            const config = { settings: plugin.settings };
            const term = selectedTerm === "all" ? null : selectedTerm;
            const [scores, homework, schooling] = await Promise.all([
                readStudyScoresAll(config, { memberAvItemId, term }),
                readStudyHomeworkAll(config, { memberAvItemId, term }),
                readStudySchooling(config, memberAvItemId),
            ]);
            if (token !== loadToken) return;
            scoreRows = scores.rows;
            homeworkRows = homework.rows;
            schoolingRows = schooling.rows;
            readWarning = scores.warning ?? homework.warning ?? null;
            schoolingWarning = schooling.warning ?? null;
            loading = false;
        } catch (error) {
            if (token !== loadToken) return;
            scoreRows = [];
            homeworkRows = [];
            schoolingRows = [];
            loadError = error instanceof Error ? error.message : String(error);
            loading = false;
        }
    }

    $effect(() => {
        if (!children.length) return;
        if (!children.some((child) => child.id === selectedChildId)) {
            selectedChildId = children[0].id;
        }
    });

    $effect(() => {
        if (selectedChildId) session.studyChildId = selectedChildId;
    });

    $effect(() => {
        session.studyTerm = selectedTerm;
        session.studyTab = activeTab;
    });

    $effect(() => {
        void version;
        const target = consumeStudyTarget(plugin);
        if (!target) return;
        if (target.childId) {
            const child = resolveStudyChild(plugin.settings, target.childId);
            if (child) selectedChildId = child.id;
        }
        if (target.term) selectedTerm = target.term;
        if (target.tab) activeTab = target.tab;
    });

    $effect(() => {
        void version;
        void dataVersion;
        void selectedTerm;
        if (isGuest || !selectedChild?.avItemId) {
            scoreRows = [];
            homeworkRows = [];
            schoolingRows = [];
            loading = false;
            loadError = "";
            readWarning = null;
            schoolingWarning = null;
            return;
        }
        void load(selectedChild.avItemId);
    });

    $effect(() => {
        if (isGuest) {
            scoreFormOpen = false;
            homeworkFormOpen = false;
            examImportOpen = false;
        }
    });
</script>


<div class="lv-study" id="lv-study-root" aria-label={t("study.title")}>
    <header class="lv-study-head">
        <button type="button" class="lv-iconbtn lv-study-back" aria-label={t("study.back")} title={t("study.back")} onclick={goBack}>
            <UiIcon name="back" size={16} />
        </button>
        <div class="lv-study-head__text">
            <h1>{t("study.title")}</h1>
            <p>{t("study.subtitle")}</p>
        </div>
        <span class="lv-pill-badge lv-study-local">{t("study.localOnly")}</span>
    </header>

    {#if isGuest}
        <StudyEmpty kind="guest" {t} />
    {:else if children.length === 0}
        <StudyEmpty kind="no-child" {t} actionLabel={t("study.child.addAction")} onAction={addChildMember} />
    {:else if !selectedChild}
        <StudyEmpty kind="no-child" {t} actionLabel={t("study.child.addAction")} onAction={addChildMember} />
    {:else}
        <div class="lv-study-controls">
            <div class="lv-study-children" role="group" aria-label={t("study.child.title")}>
                {#each children as child (child.id)}
                    <button
                        type="button"
                        class="lv-study-child"
                        class:on={child.id === selectedChildId}
                        aria-pressed={child.id === selectedChildId}
                        title={child.warning ? t("study.child.unsynced") : childLabel(child)}
                        onclick={() => selectedChildId = child.id}
                    >
                        <span class="lv-study-child__avatar" aria-hidden="true">{childLabel(child).slice(0, 1)}</span>
                        <span>{childLabel(child)}</span>
                        {#if child.warning}<span class="lv-study-child__dot" aria-hidden="true"></span>{/if}
                    </button>
                {/each}
            </div>
            <label class="lv-study-term">
                <span>{t("study.term.label")}</span>
                <select class="b3-select" bind:value={selectedTerm} aria-label={t("study.term.label")}>
                    {#each termOptions as term (term)}
                        <option value={term}>{term === "all" ? t("study.term.all") : termLabel(term)}</option>
                    {/each}
                </select>
            </label>
        </div>

        {#if selectedChild.warning}
            <StudyEmpty kind="unsynced" {t} actionLabel={t("study.child.emptyAction")} onAction={() => onGoto?.("members")} />
        {:else}
            <StudyKpi {kpis} {hasData} {t} />

            <div class="lv-study-toolbar">
                <div class="lv-study-tabs" role="tablist" aria-label={t("study.tabs.label")}>
                    {#each [["scores", "study.tab.scores"], ["homework", "study.tab.homework"], ["schooling", "study.tab.schooling"]] as [tab, key], index (tab)}
                        <button type="button" class="lv-study-tab" class:on={activeTab === tab} role="tab"
                            id={`study-tab-${tab}`} aria-controls="study-panel"
                            tabindex={activeTab === tab ? 0 : -1}
                            aria-selected={activeTab === tab} onkeydown={(event) => onTabKeydown(event, index)}
                            onclick={() => activeTab = tab as StudyTab}>
                            {t(key)}
                        </button>
                    {/each}
                </div>
                {#if activeTab !== "schooling"}
                    <button type="button" class="lv-btn ghost sm" disabled={!selectedChild?.avItemId}
                        onclick={() => void openCsvImport(activeTab === "homework" ? "study-homework" : "study-scores")}>
                        <UiIcon name="folder" size={14} />
                        {t(activeTab === "homework" ? "study.action.importHomework" : "study.action.importScores")}
                    </button>
                {/if}
                {#if activeTab === "scores"}
                    <button type="button" class="lv-btn ghost sm" onclick={(event) => openExamImport(event)}>
                        <UiIcon name="note" size={14} /> {t("study.exam.open")}
                    </button>
                {/if}
            </div>

            {#if warningText}
                <div class="lv-study-warning" role="status">{warningText}</div>
            {/if}

            <div class="lv-study-panel" role="tabpanel" id="study-panel" aria-labelledby={`study-tab-${activeTab}`}>
                {#if loading}
                    <StudyEmpty kind="loading" {t} />
                {:else if loadError}
                    <StudyEmpty kind="error" {t} message={loadError}
                        actionLabel={t("study.error.retry")}
                        onAction={() => selectedChild.avItemId && void load(selectedChild.avItemId)} />
                {:else if (readWarning === "not-provisioned") && !hasData}
                    <StudyEmpty kind="not-provisioned" {t} />
                {:else if (readWarning === "missing-columns" || readWarning === "read-failed") && !hasData}
                    <StudyEmpty kind="error" {t} message={warningText}
                        actionLabel={t("study.error.retry")}
                        onAction={() => selectedChild.avItemId && void load(selectedChild.avItemId)} />
                {:else if activeTab === "scores"}
                    <StudyScoreTrend rows={scoreRows} {t} />
                {:else if activeTab === "homework"}
                    <StudyHomeworkBoard rows={homeworkRows} {t} />
                {:else if schoolingWarning === "not-provisioned"}
                    <StudyEmpty kind="not-provisioned" {t} />
                {:else if schoolingRows.length === 0}
                    <StudyEmpty kind="schooling" {t} />
                {:else}
                    <div class="lv-study-schooling">
                        {#each schoolingRows as row (row.itemID)}
                            <div class="lv-study-school">
                                <div class="lv-study-school__head">
                                    <b>{row.school || row.name || t("study.schooling.unknown")}</b>
                                    <span class="lv-study-school__grade">{schoolingGrade(row)}</span>
                                </div>
                                <div class="lv-study-school__meta">
                                    {#if row.category}<span>{categoryLabel(row.category)}</span>{/if}
                                    {#if row.status}<span>{statusLabel(row.status)}</span>{/if}
                                    {#if row.teacher}<span>{row.teacher}</span>{/if}
                                </div>
                                {#if schoolingProgress(row) !== null}
                                    <div class="lv-study-school__progress" aria-hidden="true">
                                        <span style:width={`${schoolingProgress(row)}%`}></span>
                                    </div>
                                {/if}
                            </div>
                        {/each}
                        <button type="button" class="lv-btn ghost sm" onclick={() => onOpenLedger?.("schooling")}>
                            <UiIcon name="backpack" size={14} /> {t("study.schooling.open")}
                        </button>
                    </div>
                {/if}
            </div>

            <div class="lv-study-actions">
                <button type="button" class="lv-btn primary" onclick={(event) => openScoreForm(event)}>
                    <UiIcon name="add" size={15} /> {t("study.action.score")}
                </button>
                <button type="button" class="lv-btn" onclick={(event) => openHomeworkForm(event)}>
                    <UiIcon name="note" size={15} /> {t("study.action.homework")}
                </button>
                <button type="button" class="lv-btn" disabled={scoreRows.length === 0}
                    onclick={() => { reportOpen = true; }}>
                    <UiIcon name="download" size={15} /> {t("study.action.report")}
                </button>
            </div>

            <StudyReceipt {t} />
        {/if}
    {/if}
</div>

{#if scoreFormOpen && !isGuest && selectedChild}
    <StudyScoreForm
        {plugin}
        {t}
        childId={selectedChild.id}
        onClose={closeScoreForm}
        onSaved={(childId) => {
            if (childId !== selectedChildId) selectedChildId = childId;
            dataVersion += 1;
        }}
    />
{/if}

{#if reportOpen && !isGuest && selectedChild}
    <StudyReport
        rows={scoreRows}
        childName={childLabel(selectedChild)}
        term={selectedTerm === "all" ? null : selectedTerm}
        {t}
        onClose={() => { reportOpen = false; }}
    />
{/if}

{#if homeworkFormOpen && !isGuest && selectedChild}
    <StudyHomeworkForm
        {plugin}
        {t}
        childId={selectedChild.id}
        onClose={closeHomeworkForm}
        onSaved={(childId) => {
            if (childId !== selectedChildId) selectedChildId = childId;
            dataVersion += 1;
        }}
    />
{/if}

{#if examImportOpen && !isGuest && selectedChild}
    <StudyExamImport
        {plugin}
        {t}
        childId={selectedChild.id}
        onClose={closeExamImport}
        onSaved={(childId) => {
            if (childId && childId !== selectedChildId) selectedChildId = childId;
            dataVersion += 1;
        }}
    />
{/if}
