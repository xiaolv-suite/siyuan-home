<script lang="ts">
    import { isImeComposing } from "@/libs/core/lv-ime";
    import { onMount } from "svelte";
    import type { HomePluginLike } from "@/types/plugin";
    import { childLabel, listStudyChildren, resolveStudyChild } from "@/core/study/study-context";
    import {
        STUDY_EXAM_TYPES,
        STUDY_SCORE_STATUSES,
        STUDY_SUBJECTS,
        findStudyScaleWithLegacy,
        isStudyGradeLevel,
        studySubjectLabel,
        type StudyExamType,
        type StudyScoreKind,
        type StudyScoreStatus,
        type StudySubject,
    } from "@/core/study/study-domain";
    import { deriveTerm, isValidTerm } from "@/core/study/study-term";
    import { validateScoreInput, scoreDefaults, type StudyScoreDraft } from "@/core/study/study-input";
    import { saveScoreBatch, type StudyScoreSaveInput } from "@/core/study/study-store";
    import { STUDY_SCALES, studyScaleDescriptor, type StudyScale } from "@/core/study/study-scale";
    import { handleStudyDialogKeydown } from "@/core/study/study-a11y";
    import { setHomeSheetLayer } from "@/core/sheet-layer";
import { isLvHomeMobileViewport } from "@/core/dialog-a11y";
    import { lvSurfaceStack } from "@/libs/lv-notice-kit";
    import StudyReceipt from "./study-receipt.svelte";
    import UiIcon from "@/ui/icon.svelte";

    interface ScoreRowDraft {
        id: number;
        subject: string;
        score: string;
        fullScore: string;
        /** 等级代码原文（A / A* / 7 / 优 / P），合法性由 rowScale 决定 */
        grade: string;
        /** 行内量表覆盖："" = 跟本次；FORM_PERCENT_SCALE = 百分制；否则量表 id */
        scale: string;
        classAvg: string;
        classRank: string;
        gradeRank: string;
        note: string;
        status: "idle" | "ok" | "failed" | "partial" | "pending";
        errorCodes: string[];
        message?: string;
    }

    /** 行内「百分制」伪量表 id：只存在于表单，保存时映射成 score_kind=percent、无量表。 */
    const FORM_PERCENT_SCALE = "percent";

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
            scale: "",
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

    /* 1.0a：本次考试的评分方式/量表。切换只影响本次录入（不持久化）。 */
    let batchKind = $state<StudyScoreKind>("percent");
    let batchScale = $state("");
    const batchKindOptions = $derived<StudyScoreKind[]>([
        "percent",
        ...[...new Set(STUDY_SCALES.map((scale) => scale.kind))].filter((kind) => kind !== "percent"),
    ]);
    const batchScaleOptions = $derived<StudyScale[]>(
        batchKind === "percent" ? [] : STUDY_SCALES.filter((scale) => scale.kind === batchKind),
    );

    function kindLabel(kind: string): string {
        return t(`field.score_kind.opt.${kind}`);
    }

    function scaleLabel(scale: StudyScale): string {
        return scale.labelKey ? t(scale.labelKey) : scale.label;
    }

    function rowScaleId(row: ScoreRowDraft): string {
        if (row.scale) return row.scale === FORM_PERCENT_SCALE ? "" : row.scale;
        return batchKind === "percent" ? "" : batchScale;
    }

    function rowKind(row: ScoreRowDraft): StudyScoreKind {
        if (row.scale === FORM_PERCENT_SCALE) return "percent";
        if (!row.scale) return batchKind;
        return findStudyScaleWithLegacy(row.scale)?.kind ?? "percent";
    }

    function rowScale(row: ScoreRowDraft): StudyScale | undefined {
        const id = rowScaleId(row);
        return id ? findStudyScaleWithLegacy(id) : undefined;
    }

    function rowGradeOptions(row: ScoreRowDraft): string[] {
        const scale = rowScale(row);
        return scale ? scale.values.map((value) => value.code) : [];
    }

    function rowLegend(row: ScoreRowDraft): string {
        const scale = rowScale(row);
        if (!scale || scale.kind === "percent") return "";
        return scale.values
            .map((value) => {
                const descriptor = studyScaleDescriptor(scale, value.code, t);
                return descriptor ? `${value.code} ${descriptor}` : value.code;
            })
            .join(" · ");
    }

    /** 行内量表选项：跟本次 / 百分制 / 内置量表 / 当前 legacy 量表（保留旧行语义）。 */
    function rowScaleOptions(row: ScoreRowDraft): Array<{ id: string; label: string }> {
        const options = [
            { id: "", label: t("study.form.followBatch") },
            { id: FORM_PERCENT_SCALE, label: kindLabel("percent") },
            ...STUDY_SCALES.map((scale) => ({ id: scale.id, label: scaleLabel(scale) })),
        ];
        const current = row.scale ? findStudyScaleWithLegacy(row.scale) : undefined;
        if (current && !options.some((option) => option.id === current.id)) {
            options.push({ id: current.id, label: scaleLabel(current) });
        }
        return options;
    }

    /** 切评分方式/量表后，把「跟本次」的行里已经不属于新量表的等级清掉，避免带着非法值保存。 */
    function clearInvalidGrades(): void {
        rows = rows.map((row) => {
            if (row.scale !== "" || !row.grade) return row;
            const scale = rowScale(row);
            // 切到百分制：等级保留（读取时按默认量表解释），不清用户已填的内容。
            if (!scale) return row;
            return rowGradeOptions(row).includes(row.grade) ? row : { ...row, grade: "" };
        });
    }

    function onBatchKindChange(): void {
        batchScale = batchScaleOptions[0]?.id ?? "";
        clearInvalidGrades();
    }

    function onBatchScaleChange(): void {
        clearInvalidGrades();
    }

    function onRowScaleChange(row: ScoreRowDraft): void {
        if (!row.grade) return;
        const scale = rowScale(row);
        if (scale && !rowGradeOptions(row).includes(row.grade)) row.grade = "";
    }

    /** 等级显示：legacy 8 值沿用旧 i18n；量表代码优先描述词，其次原样。 */
    const LEGACY_CODE_TO_LEVEL: Record<string, string> = {
        A: "a", B: "b", C: "c", D: "d",
        优: "excellent", 良: "good", 合格: "pass", 待合格: "fail",
    };

    function gradeLabel(code: string, scaleId?: string): string {
        const legacyLevel = LEGACY_CODE_TO_LEVEL[code];
        if (legacyLevel && (!scaleId || scaleId.startsWith("legacy-"))) {
            return t(`field.grade_level.opt.${legacyLevel}`);
        }
        const scale = scaleId ? findStudyScaleWithLegacy(scaleId) : undefined;
        if (scale) {
            if (legacyLevel) return t(`field.grade_level.opt.${legacyLevel}`);
            return studyScaleDescriptor(scale, code, t) || code;
        }
        return isStudyGradeLevel(code) ? t(`field.grade_level.opt.${code}`) : code;
    }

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
        const scale = rowScale(row);
        const hasScore = canScore && row.score.trim() !== "";
        return {
            memberAvItemId: selectedChild?.avItemId,
            date,
            term: term.trim() || undefined,
            examName: examName.trim(),
            examType,
            scoreStatus: batchStatus,
            subject: row.subject || undefined,
            score: canScore ? row.score : null,
            fullScore: hasScore ? row.fullScore : null,
            scoreKind: canScore ? rowKind(row) : undefined,
            grade: canScore ? (row.grade || undefined) : undefined,
            gradeScale: canScore ? scale?.id : undefined,
            classAvg: row.classAvg,
            classRank: row.classRank,
            gradeRank: row.gradeRank,
            note: row.note || undefined,
        };
    }

    function saveInputFor(row: ScoreRowDraft): StudyScoreSaveInput {
        const scale = rowScale(row);
        const hasScore = canScore && row.score.trim() !== "";
        return {
            memberAvItemId: selectedChild!.avItemId!,
            date,
            term: term.trim() || undefined,
            examName: examName.trim(),
            examType,
            scoreStatus: batchStatus,
            subject: row.subject as StudySubject,
            score: canScore ? numberOrNull(row.score) : null,
            // 只填等级的行不写满分：否则会留下「等级行 + full_score:100」的混合态，
            // 编辑时也无法把旧满分清掉（clearNulls 需要显式 null）。
            fullScore: hasScore ? numberOrNull(row.fullScore) : null,
            scoreKind: canScore ? rowKind(row) : null,
            grade: canScore ? (row.grade || null) : null,
            gradeScale: canScore ? (scale?.id ?? null) : null,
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
        if (row.errorCodes.includes("grade.scale-invalid")) return t("study.form.gradeScaleInvalid");
        if (row.errorCodes.includes("grade_scale.invalid")) return t("study.form.scaleInvalid");
        if (row.errorCodes.includes("score_kind.invalid")) return t("study.form.scoreKindInvalid");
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
        if (event.key !== "Enter" || isImeComposing(event)) return;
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

    function examTypeText(value: string): string {
        return t(`field.exam_type.opt.${value}`);
    }

    function statusText(value: string): string {
        return t(`field.score_status.opt.${value}`);
    }

    onMount(() => {
        if (isLvHomeMobileViewport()) {
            modalEl?.focus();
            return;
        }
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

            <div class="lv-study-score-scale" data-batch-scale>
                <label>
                    <span>{t("study.form.scoreKind")}</span>
                    <select class="b3-select" bind:value={batchKind} onchange={onBatchKindChange}
                        disabled={saving} aria-label={t("study.form.scoreKind")}>
                        {#each batchKindOptions as kind (kind)}
                            <option value={kind}>{kindLabel(kind)}</option>
                        {/each}
                    </select>
                </label>
                {#if batchScaleOptions.length > 0}
                    <label>
                        <span>{t("study.form.scale")}</span>
                        <select class="b3-select" bind:value={batchScale} onchange={onBatchScaleChange}
                            disabled={saving} aria-label={t("study.form.scale")}>
                            {#each batchScaleOptions as scale (scale.id)}
                                <option value={scale.id}>{scaleLabel(scale)}</option>
                            {/each}
                        </select>
                    </label>
                {/if}
                <span class="lv-study-score-scale__hint">{t("study.form.scaleHint")}</span>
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
                            <select class="b3-select" bind:value={row.grade} disabled={saving || !canScore} data-score-cell
                                data-row-scale={rowScaleId(row)} aria-label={t("study.form.grade")}
                                onchange={() => onRowScaleChange(row)}>
                                <option value="">{t("study.form.none")}</option>
                                {#each rowGradeOptions(row) as grade (grade)}
                                    <option value={grade}>{gradeLabel(grade, rowScale(row)?.id)}</option>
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
                                <label class="is-wide"><span>{t("study.form.rowScale")}</span>
                                    <select class="b3-select" bind:value={row.scale} disabled={saving || !canScore}
                                        data-row-scale-select aria-label={t("study.form.rowScale")}
                                        onchange={() => onRowScaleChange(row)}>
                                        {#each rowScaleOptions(row) as option (option.id)}
                                            <option value={option.id}>{option.label}</option>
                                        {/each}
                                    </select>
                                </label>
                                <label><span>{t("study.form.classAvg")}</span><input class="b3-text-field" inputmode="decimal" bind:value={row.classAvg} disabled={saving} aria-label={t("study.form.classAvg")} /></label>
                                <label><span>{t("study.form.classRank")}</span><input class="b3-text-field" inputmode="numeric" bind:value={row.classRank} disabled={saving} aria-label={t("study.form.classRank")} /></label>
                                <label><span>{t("study.form.gradeRank")}</span><input class="b3-text-field" inputmode="numeric" bind:value={row.gradeRank} disabled={saving} aria-label={t("study.form.gradeRank")} /></label>
                                <label class="is-wide"><span>{t("study.form.note")}</span><input class="b3-text-field" bind:value={row.note} disabled={saving} aria-label={t("study.form.note")} /></label>
                            </div>
                        </details>
                        {#if rowLegend(row)}
                            <p class="lv-study-score-legend" data-scale-legend={rowScaleId(row)}>{rowLegend(row)}</p>
                        {/if}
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
