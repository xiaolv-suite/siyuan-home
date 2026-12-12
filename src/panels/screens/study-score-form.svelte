<script lang="ts">
    import { onMount } from "svelte";
    import type { HomePluginLike } from "@/types/plugin";
    import { childLabel, listStudyChildren, resolveStudyChild } from "@/core/study/study-context";
    import {
        STUDY_EXAM_TYPES,
        STUDY_GRADE_LEVELS,
        STUDY_SCORE_STATUSES,
        STUDY_SUBJECTS,
        studySubjectLabel,
        type StudyExamType,
        type StudyGradeLevel,
        type StudyScoreStatus,
        type StudySubject,
    } from "@/core/study/study-domain";
    import { deriveTerm, isValidTerm } from "@/core/study/study-term";
    import { validateScoreInput, scoreDefaults, type StudyScoreDraft } from "@/core/study/study-input";
    import { saveScoreBatch, type StudyScoreSaveInput } from "@/core/study/study-store";
    import { handleStudyDialogKeydown } from "@/core/study/study-a11y";
    import { setHomeSheetLayer } from "@/core/sheet-layer";
    import { lvSurfaceStack } from "@/libs/lv-notice-kit";
    import StudyReceipt from "./study-receipt.svelte";
    import UiIcon from "@/ui/icon.svelte";

    interface ScoreRowDraft {
        id: number;
        subject: string;
        score: string;
        fullScore: string;
        grade: string;
        classAvg: string;
        classRank: string;
        gradeRank: string;
        note: string;
        status: "idle" | "ok" | "failed" | "partial" | "pending";
        errorCodes: string[];
        message?: string;
    }

    interface ReceiptCounts {
        ok: number;
        partial: number;
        pending: number;
        failed: number;
        skippedExisting: number;
    }

    let {
        plugin,
        t,
        childId,
        onClose,
        onSaved,
    }: {
        plugin: HomePluginLike;
        t: (key: string) => string;
        childId?: string;
        onClose: () => void;
        onSaved?: (childId: string) => void;
    } = $props();

    // 打开表单时读取一次孩子列表/预选孩子；表单存续期间不跟随设置热更新。
    // svelte-ignore state_referenced_locally
    const children = listStudyChildren(plugin.settings);
    // svelte-ignore state_referenced_locally
    let selectedChildId = $state(resolveStudyChild(plugin.settings, childId ?? "")?.id ?? children[0]?.id ?? "");
    const selectedChild = $derived(children.find((child) => child.id === selectedChildId) ?? null);

    const defaults = scoreDefaults();
    let date = $state(defaults.date);
    let examName = $state("");
    let examType = $state<StudyExamType>(defaults.examType);
    let batchStatus = $state<StudyScoreStatus>(defaults.scoreStatus);
    let term = $state("");
    let saving = $state(false);
    let runError = $state("");
    let receiptVisible = $state(false);
    let receipt = $state<ReceiptCounts>({ ok: 0, partial: 0, pending: 0, failed: 0, skippedExisting: 0 });
    let formEl: HTMLElement | undefined = $state();
    let modalEl: HTMLElement | undefined = $state();
    let examNameEl: HTMLInputElement | undefined = $state();
    let rowSeq = 0;

    function blankRow(): ScoreRowDraft {
        rowSeq += 1;
        return {
            id: rowSeq,
            subject: "",
            score: "",
            fullScore: String(defaults.fullScore),
            grade: "",
            classAvg: "",
            classRank: "",
            gradeRank: "",
            note: "",
            status: "idle",
            errorCodes: [],
        };
    }

    let rows = $state<ScoreRowDraft[]>([blankRow(), blankRow(), blankRow()]);
    const canScore = $derived(batchStatus === "taken");
    const termPlaceholder = $derived(deriveTerm(date) ?? "");

    function numberOrNull(value: string): number | null {
        const text = String(value ?? "").trim();
        if (!text) return null;
        const parsed = Number(text);
        return Number.isFinite(parsed) ? parsed : null;
    }

    function hasRowContent(row: ScoreRowDraft): boolean {
        return Boolean(
            row.subject || row.score || row.grade || row.note
            || row.classAvg || row.classRank || row.gradeRank,
        );
    }

    function headerError(): string {
        if (!selectedChild?.avItemId) return t("study.form.childUnsynced");
        if (!examName.trim()) return t("study.form.examNameRequired");
        if (!deriveTerm(date)) return t("study.form.dateInvalid");
        if (term.trim() && !isValidTerm(term.trim())) return t("study.form.termInvalid");
        return "";
    }

    function draftFor(row: ScoreRowDraft): StudyScoreDraft {
        return {
            memberAvItemId: selectedChild?.avItemId,
            date,
            term: term.trim() || undefined,
            examName: examName.trim(),
            examType,
            scoreStatus: batchStatus,
            subject: row.subject || undefined,
            score: canScore ? row.score : null,
            fullScore: canScore ? row.fullScore : null,
            gradeLevel: canScore ? (row.grade || undefined) : undefined,
            classAvg: row.classAvg,
            classRank: row.classRank,
            gradeRank: row.gradeRank,
            note: row.note || undefined,
        };
    }

    function saveInputFor(row: ScoreRowDraft): StudyScoreSaveInput {
        return {
            memberAvItemId: selectedChild!.avItemId!,
            date,
            term: term.trim() || undefined,
            examName: examName.trim(),
            examType,
            scoreStatus: batchStatus,
            subject: row.subject as StudySubject,
            score: canScore ? numberOrNull(row.score) : null,
            fullScore: canScore ? numberOrNull(row.fullScore) : null,
            gradeLevel: canScore ? ((row.grade || null) as StudyGradeLevel | null) : null,
            classAvg: numberOrNull(row.classAvg),
            classRank: numberOrNull(row.classRank),
            gradeRank: numberOrNull(row.gradeRank),
            note: row.note.trim() || undefined,
            source: "manual",
        };
    }

    function addRow() {
        rows = [...rows, blankRow()];
    }

    function removeRow(id: number) {
        if (rows.length <= 1 || saving) return;
        rows = rows.filter((row) => row.id !== id);
    }

    function rowErrorText(row: ScoreRowDraft): string {
        if (row.errorCodes.includes("subject.duplicate")) return t("study.form.subjectDuplicate");
        if (row.errorCodes.includes("subject.required")) return t("study.form.subjectRequired");
        if (row.errorCodes.includes("score.required")) return t("study.form.scoreRequired");
        if (row.errorCodes.includes("score.exceeds_full")) return t("study.form.scoreExceeds");
        if (row.errorCodes.includes("full_score.invalid")) return t("study.form.fullScoreInvalid");
        if (row.errorCodes.includes("class_rank.invalid") || row.errorCodes.includes("grade_rank.invalid")) {
            return t("study.form.rankInvalid");
        }
        if (row.message) return row.message;
        if (row.status === "pending") return t("study.form.pending");
        if (row.status === "partial") return t("study.form.partial");
        if (row.errorCodes.length) return t("study.form.rowInvalid");
        return "";
    }

    async function save(onlyFailed = false) {
        if (saving) return;
        const header = headerError();
        if (header) {
            runError = header;
            return;
        }
        runError = "";

        const candidates = rows.filter((row) => (!onlyFailed || row.status === "failed") && hasRowContent(row));
        if (candidates.length === 0) {
            runError = t("study.form.noRows");
            return;
        }

        const subjectCounts = new Map<string, number>();
        for (const row of rows) {
            row.errorCodes = row.errorCodes.filter((code) => code !== "subject.duplicate");
        }
        for (const row of rows) {
            const subject = row.subject.trim();
            if (subject) subjectCounts.set(subject, (subjectCounts.get(subject) ?? 0) + 1);
        }
        for (const row of rows) {
            if (!row.subject) continue;
            if ((subjectCounts.get(row.subject) ?? 0) > 1 && !row.errorCodes.includes("subject.duplicate")) {
                row.errorCodes = [...row.errorCodes, "subject.duplicate"];
            }
        }

        for (const row of candidates) {
            row.status = "idle";
            row.message = undefined;
            row.errorCodes = row.errorCodes.filter((code) => code === "subject.duplicate");
        }

        let localFailed = 0;
        const inputs: StudyScoreSaveInput[] = [];
        const rowMap: ScoreRowDraft[] = [];
        for (const row of candidates) {
            if (!row.subject) {
                row.errorCodes = [...row.errorCodes, "subject.required"];
                row.status = "failed";
                localFailed++;
                continue;
            }
            const issues = validateScoreInput(draftFor(row));
            if (issues.length > 0) {
                row.errorCodes = [...row.errorCodes, ...issues.map((issue) => issue.code)];
                row.status = "failed";
                localFailed++;
                continue;
            }
            if (row.errorCodes.includes("subject.duplicate")) {
                row.status = "failed";
                localFailed++;
                continue;
            }
            inputs.push(saveInputFor(row));
            rowMap.push(row);
        }

        if (inputs.length === 0) {
            receipt = { ok: 0, partial: 0, pending: 0, failed: localFailed, skippedExisting: 0 };
            receiptVisible = true;
            return;
        }

        saving = true;
        try {
            const result = await saveScoreBatch(plugin, inputs);
            result.items.forEach((item, index) => {
                const row = rowMap[index];
                if (!row) return;
                row.status = item.status;
                row.errorCodes = item.fields ? [...item.fields] : [];
                row.message = item.message;
            });
            receipt = {
                ok: result.ok,
                partial: result.partial.length,
                pending: result.pending.length,
                failed: localFailed + result.failed.length,
                skippedExisting: 0,
            };
            receiptVisible = true;
            if (result.failed.length > 0 && result.ok === 0 && result.partial.length === 0 && result.pending.length === 0) {
                runError = result.failed[0]?.message || t("study.form.failed");
            }
            if (result.ok + result.partial.length + result.pending.length > 0) {
                onSaved?.(selectedChild!.id);
            }
        } catch (error) {
            runError = error instanceof Error ? error.message : String(error);
        } finally {
            saving = false;
        }
    }

    function close() {
        if (saving) return;
        onClose();
    }

    $effect(() => {
        setHomeSheetLayer("study-score-form", true);
        const surface = lvSurfaceStack.push({
            id: "study-score-form",
            type: "dialog",
            dismiss: () => {
                if (saving) return "keep";
                close();
                return true;
            },
        });
        return () => {
            surface();
            setHomeSheetLayer("study-score-form", false);
        };
    });

    function onCellKeydown(event: KeyboardEvent) {
        if (handleStudyDialogKeydown(event, modalEl, close)) return;
        if (event.key !== "Enter" || event.isComposing) return;
        const target = event.target as HTMLElement;
        if (!(target instanceof HTMLInputElement)) return;
        const cells = [...(formEl?.querySelectorAll<HTMLElement>("[data-score-cell]") ?? [])]
            .filter((cell) => !(cell as HTMLInputElement).disabled);
        const index = cells.indexOf(target);
        if (index >= 0) {
            event.preventDefault();
            cells[index + 1]?.focus();
        }
    }

    function gradeText(value: string): string {
        return value ? t(`field.grade_level.opt.${value}`) : t("study.form.none");
    }

    function examTypeText(value: string): string {
        return t(`field.exam_type.opt.${value}`);
    }

    function statusText(value: string): string {
        return t(`field.score_status.opt.${value}`);
    }

    onMount(() => {
        examNameEl?.focus();
    });
</script>

<div class="lv-mask open lv-study-mask" aria-hidden="true" onclick={close}></div>
<div class="lv-modal open lv-study-modal" id="lv-study-score-modal" role="dialog" aria-modal="true" aria-labelledby="lv-study-score-title" aria-busy={saving} tabindex="-1" bind:this={modalEl} onkeydown={onCellKeydown}>
    <div class="lv-sheet lv-study-score-sheet">
        <div class="lv-sheet-head">
            <b id="lv-study-score-title" class="lv-sheet-title"><UiIcon name="note" size={15} /> {t("study.form.title")}</b>
            <span class="lv-caption">{t("study.form.localHint")}</span>
            <span class="fn__flex-1"></span>
            <button type="button" class="lv-iconbtn" aria-label={t("study.form.close")} title={t("study.form.close")} onclick={close} disabled={saving}>
                <UiIcon name="close" size={16} />
            </button>
        </div>

        <div class="lv-sheet-body lv-study-score-body" bind:this={formEl}>
            <div class="lv-study-score-head">
                <label>
                    <span>{t("study.form.child")}</span>
                    <select class="b3-select" bind:value={selectedChildId} disabled={saving} aria-label={t("study.form.child")}>
                        {#each children as child (child.id)}
                            <option value={child.id}>{childLabel(child)}</option>
                        {/each}
                    </select>
                </label>
                <label>
                    <span>{t("study.form.date")}</span>
                    <input class="b3-text-field" type="date" bind:value={date} disabled={saving} aria-label={t("study.form.date")} />
                </label>
                <label class="is-wide">
                    <span>{t("study.form.examName")}</span>
                    <input class="b3-text-field" bind:this={examNameEl} bind:value={examName}
                        placeholder={t("study.form.examNamePlaceholder")} disabled={saving} aria-label={t("study.form.examName")} />
                </label>
                <label>
                    <span>{t("study.form.examType")}</span>
                    <select class="b3-select" bind:value={examType} disabled={saving} aria-label={t("study.form.examType")}>
                        {#each STUDY_EXAM_TYPES as type (type)}
                            <option value={type}>{examTypeText(type)}</option>
                        {/each}
                    </select>
                </label>
                <label>
                    <span>{t("study.form.status")}</span>
                    <select class="b3-select" bind:value={batchStatus} disabled={saving} aria-label={t("study.form.status")}>
                        {#each STUDY_SCORE_STATUSES as status (status)}
                            <option value={status}>{statusText(status)}</option>
                        {/each}
                    </select>
                </label>
            </div>

            <details class="lv-study-score-more">
                <summary>{t("study.form.more")}</summary>
                <label>
                    <span>{t("study.form.term")}</span>
                    <input class="b3-text-field" bind:value={term} placeholder={termPlaceholder} disabled={saving} aria-label={t("study.form.term")} />
                </label>
            </details>

            {#if selectedChild?.warning}
                <div class="lv-study-score-warning" role="status">{t("study.form.childUnsynced")}</div>
            {/if}

            <div class="lv-study-score-rows">
                {#each rows as row (row.id)}
                    <div class="lv-study-score-row" class:has-error={row.errorCodes.length > 0} class:is-ok={row.status === "ok"}>
                        <label class="lv-study-score-row__subject">
                            <span>{t("study.form.subject")}</span>
                            <select class="b3-select" bind:value={row.subject} disabled={saving} data-score-cell aria-label={t("study.form.subject")}>
                                <option value="">{t("study.form.selectSubject")}</option>
                                {#each STUDY_SUBJECTS as subject (subject)}
                                    <option value={subject}>{studySubjectLabel(subject)}</option>
                                {/each}
                            </select>
                        </label>
                        <label>
                            <span>{t("study.form.score")}</span>
                            <input class="b3-text-field" inputmode="decimal" bind:value={row.score}
                                disabled={saving || !canScore} data-score-cell aria-label={t("study.form.score")} />
                        </label>
                        <label>
                            <span>{t("study.form.fullScore")}</span>
                            <input class="b3-text-field" inputmode="decimal" bind:value={row.fullScore}
                                disabled={saving || !canScore} data-score-cell aria-label={t("study.form.fullScore")} />
                        </label>
                        <label>
                            <span>{t("study.form.grade")}</span>
                            <select class="b3-select" bind:value={row.grade} disabled={saving || !canScore} data-score-cell aria-label={t("study.form.grade")}>
                                <option value="">{t("study.form.none")}</option>
                                {#each STUDY_GRADE_LEVELS as grade (grade)}
                                    <option value={grade}>{gradeText(grade)}</option>
                                {/each}
                            </select>
                        </label>
                        <button type="button" class="lv-iconbtn lv-study-score-row__remove"
                            aria-label={t("study.form.removeRow")} title={t("study.form.removeRow")}
                            disabled={saving || rows.length <= 1} onclick={() => removeRow(row.id)}>
                            <UiIcon name="close" size={14} />
                        </button>
                        {#if row.status === "ok"}
                            <span class="lv-study-score-row__ok" aria-label={t("study.form.ok")}><UiIcon name="checkCircle" size={16} /></span>
                        {/if}
                        <details class="lv-study-score-row__more">
                            <summary>{t("study.form.more")}</summary>
                            <div class="lv-study-score-row__more-grid">
                                <label><span>{t("study.form.classAvg")}</span><input class="b3-text-field" inputmode="decimal" bind:value={row.classAvg} disabled={saving} aria-label={t("study.form.classAvg")} /></label>
                                <label><span>{t("study.form.classRank")}</span><input class="b3-text-field" inputmode="numeric" bind:value={row.classRank} disabled={saving} aria-label={t("study.form.classRank")} /></label>
                                <label><span>{t("study.form.gradeRank")}</span><input class="b3-text-field" inputmode="numeric" bind:value={row.gradeRank} disabled={saving} aria-label={t("study.form.gradeRank")} /></label>
                                <label class="is-wide"><span>{t("study.form.note")}</span><input class="b3-text-field" bind:value={row.note} disabled={saving} aria-label={t("study.form.note")} /></label>
                            </div>
                        </details>
                        {#if rowErrorText(row)}
                            <p class="lv-study-score-row__error" role="alert">{rowErrorText(row)}</p>
                        {/if}
                    </div>
                {/each}
            </div>

            {#if runError}
                <div class="lv-study-score-warning" role="alert">{runError}</div>
            {/if}

            <StudyReceipt counts={receipt} visible={receiptVisible} {t} />
        </div>

        <div class="lv-sheet-foot lv-study-score-foot">
            <button type="button" class="b3-button b3-button--outline" onclick={addRow} disabled={saving}>
                <UiIcon name="add" size={14} /> {t("study.form.addRow")}
            </button>
            <span class="fn__flex-1"></span>
            {#if receipt.failed > 0}
                <button type="button" class="b3-button b3-button--outline" onclick={() => void save(true)} disabled={saving}>
                    {t("study.form.retryFailed")}
                </button>
            {/if}
            <button type="button" class="b3-button" onclick={close} disabled={saving}>{t("study.form.close")}</button>
            <button type="button" class="b3-button b3-button--outline lv-study-score-save" onclick={() => void save(false)} disabled={saving || !selectedChild?.avItemId}>
                {saving ? t("study.form.saving") : t("study.form.save")}
            </button>
        </div>
    </div>
</div>
