<script lang="ts">
    import { isImeComposing } from "@/libs/core/lv-ime";
    import { onMount, tick } from "svelte";
    import type { HomePluginLike } from "@/types/plugin";
    import { childLabel, listStudyChildren, resolveStudyChild } from "@/core/study/study-context";
    import {
        STUDY_HW_STATUSES,
        STUDY_HW_TYPES,
        STUDY_INDEPENDENCE_LEVELS,
        STUDY_QUALITIES,
        STUDY_SUBJECTS,
        studySubjectLabel,
        type StudyHwStatus,
        type StudyHwType,
        type StudyHomeworkRow,
        type StudyIndependence,
        type StudyQuality,
        type StudySubject,
    } from "@/core/study/study-domain";
    import { deriveTerm } from "@/core/study/study-term";
    import {
        homeworkDefaults,
        homeworkTemplateFromRows,
        validateHomeworkInput,
        type StudyHomeworkDraft,
    } from "@/core/study/study-input";
    import { saveHomeworkBatch, type StudyHomeworkSaveInput } from "@/core/study/study-store";
    import { readStudyHomeworkAll } from "@/core/study/study-read";
    import { handleStudyDialogKeydown } from "@/core/study/study-a11y";
    import { isLvHomeMobileViewport } from "@/core/dialog-a11y";
    import { setHomeSheetLayer } from "@/core/sheet-layer";
    import { lvSurfaceStack } from "@/libs/lv-notice-kit";
    import StudyReceipt from "./study-receipt.svelte";
    import UiIcon from "@/ui/icon.svelte";

    interface HomeworkRowDraft {
        id: number;
        subject: string;
        hwType: StudyHwType;
        hwStatus: StudyHwStatus;
        duration: string;
        independence: string;
        quality: string;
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

    // svelte-ignore state_referenced_locally
    const children = listStudyChildren(plugin.settings);
    // svelte-ignore state_referenced_locally
    let selectedChildId = $state(resolveStudyChild(plugin.settings, childId ?? "")?.id ?? children[0]?.id ?? "");
    const selectedChild = $derived(children.find((child) => child.id === selectedChildId) ?? null);
    const defaults = homeworkDefaults();

    let date = $state(defaults.date);
    let saving = $state(false);
    let templateLoading = $state(false);
    let templateApplied = $state(false);
    let templateToken = 0;
    let runError = $state("");
    let receiptVisible = $state(false);
    let receipt = $state<ReceiptCounts>({ ok: 0, partial: 0, pending: 0, failed: 0, skippedExisting: 0 });
    let formEl: HTMLElement | undefined = $state();
    let modalEl: HTMLElement | undefined = $state();
    let rowSeq = 0;

    function blankRow(): HomeworkRowDraft {
        rowSeq += 1;
        return {
            id: rowSeq,
            subject: "",
            hwType: defaults.hwType,
            hwStatus: defaults.hwStatus,
            duration: "",
            independence: "",
            quality: "",
            note: "",
            status: "idle",
            errorCodes: [],
        };
    }

    let rows = $state<HomeworkRowDraft[]>([blankRow(), blankRow(), blankRow()]);

    function numberOrNull(value: string): number | null {
        const text = String(value ?? "").trim();
        if (!text) return null;
        const parsed = Number(text);
        return Number.isFinite(parsed) ? parsed : null;
    }

    function hasRowContent(row: HomeworkRowDraft): boolean {
        return Boolean(row.subject || row.duration || row.note || row.independence || row.quality);
    }

    async function focusFirstSubjectIfIdle() {
        if (isLvHomeMobileViewport()) return;
        if (formEl?.contains(document.activeElement)) return;
        await tick();
        if (isLvHomeMobileViewport()) return;
        formEl?.querySelector<HTMLElement>("[data-hw-subject]")?.focus();
    }

    function headerError(): string {
        if (!selectedChild?.avItemId) return t("study.form.childUnsynced");
        if (!deriveTerm(date)) return t("study.form.dateInvalid");
        return "";
    }

    async function loadTemplate() {
        const child = selectedChild;
        if (!child?.avItemId) {
            rows = [blankRow(), blankRow(), blankRow()];
            templateApplied = false;
            return;
        }
        const token = ++templateToken;
        templateLoading = true;
        try {
            const read = await readStudyHomeworkAll({ settings: plugin.settings }, {
                memberAvItemId: child.avItemId,
                term: "all",
            });
            if (token !== templateToken) return;
            const templates = homeworkTemplateFromRows(read.rows as StudyHomeworkRow[], date);
            if (templates.length === 0) {
                rows = [blankRow(), blankRow(), blankRow()];
                templateApplied = false;
                void focusFirstSubjectIfIdle();
                return;
            }
            const next: HomeworkRowDraft[] = templates.map((template) => ({
                ...blankRow(),
                subject: template.subject,
                hwType: template.hwType,
            }));
            while (next.length < 3) next.push(blankRow());
            rows = next;
            templateApplied = true;
            void focusFirstSubjectIfIdle();
        } catch {
            if (token !== templateToken) return;
            rows = [blankRow(), blankRow(), blankRow()];
            templateApplied = false;
        } finally {
            if (token === templateToken) templateLoading = false;
        }
    }

    function addRow() {
        rows = [...rows, blankRow()];
    }

    function removeRow(id: number) {
        if (rows.length <= 1 || saving) return;
        rows = rows.filter((row) => row.id !== id);
    }

    function rowErrorText(row: HomeworkRowDraft): string {
        if (row.errorCodes.includes("subject.duplicate")) return t("study.form.homeworkSubjectDuplicate");
        if (row.errorCodes.includes("subject.required")) return t("study.form.subjectRequired");
        if (row.errorCodes.includes("duration_min.invalid")) return t("study.form.durationInvalid");
        if (row.message) return row.message;
        if (row.status === "pending") return t("study.form.pending");
        if (row.status === "partial") return t("study.form.partial");
        if (row.errorCodes.length) return t("study.form.rowInvalid");
        return "";
    }

    function draftFor(row: HomeworkRowDraft): StudyHomeworkDraft {
        return {
            memberAvItemId: selectedChild?.avItemId,
            date,
            subject: row.subject || undefined,
            hwType: row.hwType,
            hwStatus: row.hwStatus,
            durationMin: row.duration,
            independence: row.independence || undefined,
            quality: row.quality || undefined,
            note: row.note || undefined,
        };
    }

    function saveInputFor(row: HomeworkRowDraft): StudyHomeworkSaveInput {
        return {
            memberAvItemId: selectedChild!.avItemId!,
            date,
            subject: row.subject as StudySubject,
            hwType: row.hwType,
            hwStatus: row.hwStatus,
            durationMin: numberOrNull(row.duration),
            independence: row.independence ? (row.independence as StudyIndependence) : null,
            quality: row.quality ? (row.quality as StudyQuality) : null,
            note: row.note.trim() || undefined,
            source: "manual",
        };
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
            runError = t("study.form.noHwRows");
            return;
        }

        const subjectCounts = new Map<string, number>();
        for (const row of rows) {
            row.errorCodes = row.errorCodes.filter((code) => code !== "subject.duplicate");
            if (row.subject) subjectCounts.set(row.subject, (subjectCounts.get(row.subject) ?? 0) + 1);
        }
        for (const row of rows) {
            if (row.subject && (subjectCounts.get(row.subject) ?? 0) > 1) {
                row.errorCodes = [...row.errorCodes, "subject.duplicate"];
            }
        }

        for (const row of candidates) {
            row.status = "idle";
            row.message = undefined;
            row.errorCodes = row.errorCodes.filter((code) => code === "subject.duplicate");
        }

        let localFailed = 0;
        const inputs: StudyHomeworkSaveInput[] = [];
        const rowMap: HomeworkRowDraft[] = [];
        for (const row of candidates) {
            if (!row.subject) {
                row.errorCodes = [...row.errorCodes, "subject.required"];
                row.status = "failed";
                localFailed++;
                continue;
            }
            const issues = validateHomeworkInput(draftFor(row));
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
            const result = await saveHomeworkBatch(plugin, inputs);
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
        setHomeSheetLayer("study-homework-form", true);
        const surface = lvSurfaceStack.push({
            id: "study-homework-form",
            type: "dialog",
            dismiss: () => {
                if (saving) return "keep";
                close();
                return true;
            },
        });
        return () => {
            surface();
            setHomeSheetLayer("study-homework-form", false);
        };
    });

    function onCellKeydown(event: KeyboardEvent) {
        if (handleStudyDialogKeydown(event, modalEl, close)) return;
        if (event.key !== "Enter" || isImeComposing(event)) return;
        const target = event.target as HTMLElement;
        if (!(target instanceof HTMLInputElement)) return;
        const cells = [...(formEl?.querySelectorAll<HTMLElement>("[data-hw-cell]") ?? [])]
            .filter((cell) => !(cell as HTMLInputElement).disabled);
        const index = cells.indexOf(target);
        if (index >= 0) {
            event.preventDefault();
            cells[index + 1]?.focus();
        }
    }

    function hwTypeText(value: string): string {
        return t(`field.hw_type.opt.${value}`);
    }

    function hwStatusText(value: string): string {
        return t(`field.hw_status.opt.${value}`);
    }

    function independenceText(value: string): string {
        return value ? t(`field.independence.opt.${value}`) : t("study.form.none");
    }

    function qualityText(value: string): string {
        return value ? t(`field.quality.opt.${value}`) : t("study.form.none");
    }

    $effect(() => {
        void selectedChildId;
        void date;
        // 切换孩子/日期立即清空旧行，避免把 A 孩子的编辑带到 B；模板随后异步回填。
        rows = [blankRow(), blankRow(), blankRow()];
        templateApplied = false;
        void loadTemplate();
    });

    onMount(() => {
        if (isLvHomeMobileViewport()) {
            modalEl?.focus();
            return;
        }
        formEl?.querySelector<HTMLElement>("[data-hw-subject]")?.focus();
    });
</script>

<div class="lv-mask open lv-study-mask" aria-hidden="true" onclick={close}></div>
<div class="lv-modal open lv-study-modal" id="lv-study-homework-modal" role="dialog" aria-modal="true" aria-labelledby="lv-study-homework-title" aria-busy={saving} tabindex="-1" bind:this={modalEl} onkeydown={onCellKeydown}>
    <div class="lv-sheet lv-study-score-sheet lv-study-hw-sheet">
        <div class="lv-sheet-head">
            <b id="lv-study-homework-title" class="lv-sheet-title"><UiIcon name="note" size={15} /> {t("study.homeworkForm.title")}</b>
            <span class="lv-caption">{t("study.form.localHint")}</span>
            <span class="fn__flex-1"></span>
            <button type="button" class="lv-iconbtn" aria-label={t("study.form.close")} title={t("study.form.close")} onclick={close} disabled={saving}>
                <UiIcon name="close" size={16} />
            </button>
        </div>

        <div class="lv-sheet-body lv-study-score-body" bind:this={formEl}>
            <div class="lv-study-hw-head">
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
            </div>

            {#if templateLoading}
                <div class="lv-caption" role="status">{t("study.form.templateLoading")}</div>
            {:else if templateApplied}
                <div class="lv-caption" role="status">{t("study.form.templateApplied")}</div>
            {/if}

            {#if selectedChild?.warning}
                <div class="lv-study-score-warning" role="status">{t("study.form.childUnsynced")}</div>
            {/if}

            <div class="lv-study-score-rows">
                {#each rows as row (row.id)}
                    <div class="lv-study-score-row" class:has-error={row.errorCodes.length > 0} class:is-ok={row.status === "ok"}>
                        <label class="lv-study-score-row__subject">
                            <span>{t("study.form.subject")}</span>
                            <select class="b3-select" bind:value={row.subject} disabled={saving} data-hw-cell data-hw-subject aria-label={t("study.form.subject")}>
                                <option value="">{t("study.form.selectSubject")}</option>
                                {#each STUDY_SUBJECTS as subject (subject)}
                                    <option value={subject}>{studySubjectLabel(subject)}</option>
                                {/each}
                            </select>
                        </label>
                        <label>
                            <span>{t("study.form.hwType")}</span>
                            <select class="b3-select" bind:value={row.hwType} disabled={saving} aria-label={t("study.form.hwType")}>
                                {#each STUDY_HW_TYPES as type (type)}
                                    <option value={type}>{hwTypeText(type)}</option>
                                {/each}
                            </select>
                        </label>
                        <label>
                            <span>{t("study.form.hwStatus")}</span>
                            <select class="b3-select" bind:value={row.hwStatus} disabled={saving} aria-label={t("study.form.hwStatus")}>
                                {#each STUDY_HW_STATUSES as status (status)}
                                    <option value={status}>{hwStatusText(status)}</option>
                                {/each}
                            </select>
                        </label>
                        <label>
                            <span>{t("study.form.duration")}</span>
                            <input class="b3-text-field" inputmode="numeric" bind:value={row.duration}
                                disabled={saving} data-hw-cell aria-label={t("study.form.duration")} />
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
                                <label><span>{t("study.form.independence")}</span>
                                    <select class="b3-select" bind:value={row.independence} disabled={saving} aria-label={t("study.form.independence")}>
                                        <option value="">{t("study.form.none")}</option>
                                        {#each STUDY_INDEPENDENCE_LEVELS as value (value)}
                                            <option value={value}>{independenceText(value)}</option>
                                        {/each}
                                    </select>
                                </label>
                                <label><span>{t("study.form.quality")}</span>
                                    <select class="b3-select" bind:value={row.quality} disabled={saving} aria-label={t("study.form.quality")}>
                                        <option value="">{t("study.form.none")}</option>
                                        {#each STUDY_QUALITIES as value (value)}
                                            <option value={value}>{qualityText(value)}</option>
                                        {/each}
                                    </select>
                                </label>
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
                <UiIcon name="add" size={14} /> {t("study.form.addHwRow")}
            </button>
            <span class="fn__flex-1"></span>
            {#if receipt.failed > 0}
                <button type="button" class="b3-button b3-button--outline" onclick={() => void save(true)} disabled={saving}>
                    {t("study.form.retryFailed")}
                </button>
            {/if}
            <button type="button" class="b3-button" onclick={close} disabled={saving}>{t("study.form.close")}</button>
            <button type="button" class="b3-button b3-button--outline lv-study-score-save" onclick={() => void save(false)} disabled={saving || !selectedChild?.avItemId}>
                {saving ? t("study.form.saving") : t("study.form.saveHomework")}
            </button>
        </div>
    </div>
</div>
