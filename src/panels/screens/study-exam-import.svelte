<script lang="ts">
    import { onDestroy, onMount } from "svelte";
    import type { HomePluginLike } from "@/types/plugin";
    import { childLabel, listStudyChildren, resolveStudyChild } from "@/core/study/study-context";
    import { STUDY_SUBJECTS, isStudySubject, studySubjectLabel, type StudySubject } from "@/core/study/study-domain";
    import {
        disposeStudyExamBridge,
        examMockScoreExtKey,
        readStudyExamMockScores,
        type StudyExamBridgeState,
    } from "@/core/study/study-exam-bridge";
    import { readStudyScoresAll } from "@/core/study/study-read";
    import { importExamMockScores, type StudyExamImportResult } from "@/core/study/study-store";
    import type { ExamMockScoreDto } from "@/libs/ecosystem-bridge-kit";
    import { toLocalDateKey } from "@/core/study/study-term";
    import { handleStudyDialogKeydown } from "@/core/study/study-a11y";
    import { setHomeSheetLayer } from "@/core/sheet-layer";
import { isLvHomeMobileViewport } from "@/core/dialog-a11y";
    import { lvSurfaceStack } from "@/libs/lv-notice-kit";
    import StudyReceipt from "./study-receipt.svelte";
    import UiIcon from "@/ui/icon.svelte";

    interface ExamItem {
        key: string;
        dto: ExamMockScoreDto;
        imported: boolean;
        /** 契约 v1.1 可选：考试侧建议的学科（中文/枚举原文） */
        subjectHint?: string;
        /** 契约 v1.1 可选：分部分成绩，仅用于展示 */
        sections?: ExamMockScoreDto["sections"];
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
        onSaved?: (childId?: string) => void;
    } = $props();

    // svelte-ignore state_referenced_locally
    const children = listStudyChildren(plugin.settings);
    // svelte-ignore state_referenced_locally
    let selectedChildId = $state(resolveStudyChild(plugin.settings, childId ?? "")?.id ?? children[0]?.id ?? "");
    const selectedChild = $derived(children.find((child) => child.id === selectedChildId) ?? null);
    let subject = $state<StudySubject>("other");
    let loading = $state(false);
    let importing = $state(false);
    let bridgeState = $state<StudyExamBridgeState | "">("");
    let bridgeMessage = $state("");
    let items = $state<ExamItem[]>([]);
    let selected = $state<Set<string>>(new Set());
    let runError = $state("");
    let receiptVisible = $state(false);
    let receipt = $state<ReceiptCounts>({ ok: 0, partial: 0, pending: 0, failed: 0, skippedExisting: 0 });
    let modalEl: HTMLElement | undefined = $state();
    /** 进行中的读取代际：切孩子后旧请求的结果必须丢弃，不能写到新孩子名下。 */
    let loadToken = 0;

    function dateText(ms: number): string {
        return toLocalDateKey(new Date(ms));
    }

    /** 契约 v1.1 的 subjectHint 可能是中文名或枚举 key；能识别才预选，识别不了保持用户选择。 */
    function subjectHintOf(dto: ExamMockScoreDto): StudySubject | undefined {
        const raw = (dto as { subjectHint?: unknown }).subjectHint;
        if (typeof raw !== "string" || !raw.trim()) return undefined;
        const hint = raw.trim();
        if (isStudySubject(hint)) return hint;
        const hit = STUDY_SUBJECTS.find((value) => studySubjectLabel(value) === hint);
        return isStudySubject(hit) ? hit : undefined;
    }

    function sectionsText(dto: ExamMockScoreDto): string {
        const sections = dto.sections ?? [];
        if (!sections.length) return "";
        return sections
            .map((section) => `${section.name} ${section.score}/${section.full}`)
            .join(" · ");
    }

    /** subjectHint 可能是枚举 key（英文）或中文名：统一显示成当前语言标签，避免中西混写。 */
    function subjectHintText(dto: ExamMockScoreDto): string {
        const hint = (dto as { subjectHint?: unknown }).subjectHint;
        if (typeof hint !== "string" || !hint.trim()) return "";
        const resolved = subjectHintOf(dto);
        return resolved ? studySubjectLabel(resolved) : hint.trim();
    }

    async function load(force = false) {
        const token = ++loadToken;
        const child = selectedChild;
        if (!child?.avItemId) {
            items = [];
            bridgeState = "";
            bridgeMessage = t("study.exam.noChild");
            loading = false;
            return;
        }
        loading = true;
        runError = "";
        try {
            const exam = await readStudyExamMockScores({ force });
            const existing = exam.state === "ok" || exam.items.length > 0
                ? await readStudyScoresAll({ settings: plugin.settings }, {
                    memberAvItemId: child.avItemId,
                    term: "all",
                })
                : null;
            if (token !== loadToken) return; // 期间已切孩子：本次结果作废
            bridgeState = exam.state;
            bridgeMessage = exam.message;
            if (exam.state !== "ok" && exam.items.length === 0) {
                items = [];
                selected = new Set();
                return;
            }
            const existingKeys = new Set((existing?.rows ?? []).map((row) => String(row.extId ?? "").trim()).filter(Boolean));
            const nextItems = exam.items.map((dto) => ({
                key: examMockScoreExtKey(child.avItemId!, dto),
                dto,
                imported: existingKeys.has(examMockScoreExtKey(child.avItemId!, dto)),
                subjectHint: typeof (dto as { subjectHint?: unknown }).subjectHint === "string"
                    ? String((dto as { subjectHint?: unknown }).subjectHint)
                    : undefined,
                sections: dto.sections,
            }));
            items = nextItems;
            selected = new Set(nextItems.filter((item) => !item.imported).map((item) => item.key));
            // 消费 subjectHint：整批模考指向同一学科时自动预选，家长仍可手改。
            const hints = [...new Set(nextItems.map((item) => subjectHintOf(item.dto)).filter(Boolean) as StudySubject[])];
            if (hints.length === 1) subject = hints[0];
        } catch (error) {
            if (token !== loadToken) return;
            bridgeState = "unknown";
            bridgeMessage = t("study.exam.unknown");
            items = [];
            selected = new Set();
            runError = error instanceof Error ? error.message : String(error);
        } finally {
            if (token === loadToken) loading = false;
        }
    }

    function toggleItem(key: string) {
        const next = new Set(selected);
        if (next.has(key)) next.delete(key);
        else next.add(key);
        selected = next;
    }

    function selectAll() {
        selected = new Set(items.filter((item) => !item.imported).map((item) => item.key));
    }

    function clearSelection() {
        selected = new Set();
    }

    async function importSelected() {
        if (importing) return;
        const token = loadToken;
        const child = selectedChild;
        if (!child?.avItemId) {
            runError = t("study.child.unsynced");
            return;
        }
        const chosen = items.filter((item) => selected.has(item.key) && !item.imported).map((item) => item.dto);
        if (chosen.length === 0) {
            runError = t("study.exam.selectItem");
            return;
        }
        importing = true;
        runError = "";
        try {
            const result: StudyExamImportResult = await importExamMockScores(plugin, child.avItemId, chosen, { subject });
            if (token !== loadToken) return; // 导入期间切换了孩子：旧结果不再写回界面
            receipt = {
                ok: result.ok,
                partial: result.partial.length,
                pending: result.pending.length,
                failed: result.failed.length,
                skippedExisting: result.skippedExisting,
            };
            receiptVisible = true;
            if (result.failed.length > 0 && result.ok === 0 && result.partial.length === 0 && result.pending.length === 0) {
                runError = result.failed[0]?.message || t("study.form.failed");
            }
            if (result.ok + result.partial.length + result.pending.length > 0) onSaved?.(child.id);
            await load(false);
        } catch (error) {
            runError = error instanceof Error ? error.message : String(error);
        } finally {
            importing = false;
        }
    }

    function close() {
        if (importing) return;
        onClose();
    }

    $effect(() => {
        setHomeSheetLayer("study-exam-import", true);
        const surface = lvSurfaceStack.push({
            id: "study-exam-import",
            type: "dialog",
            dismiss: () => {
                if (importing) return "keep";
                close();
                return true;
            },
        });
        return () => {
            surface();
            setHomeSheetLayer("study-exam-import", false);
        };
    });

    function onDialogKeydown(event: KeyboardEvent) {
        handleStudyDialogKeydown(event, modalEl, close);
    }

    $effect(() => {
        void selectedChildId;
        void load(false);
    });

    onMount(() => {
        if (isLvHomeMobileViewport()) {
            modalEl?.focus();
            return;
        }
        modalEl?.querySelector<HTMLElement>("select,button,input")?.focus();
    });

    // 关窗即移除 lv-exam:session-ended 监听并清缓存，避免多次开关叠加监听。
    onDestroy(() => {
        disposeStudyExamBridge();
    });
</script>

<div class="lv-mask open lv-study-mask" aria-hidden="true" onclick={close}></div>
<div class="lv-modal open lv-study-modal" id="lv-study-exam-modal" role="dialog" aria-modal="true" aria-labelledby="lv-study-exam-title" aria-busy={loading || importing} tabindex="-1" bind:this={modalEl} onkeydown={onDialogKeydown}>
    <div class="lv-sheet lv-study-score-sheet lv-study-exam-sheet">
        <div class="lv-sheet-head">
            <b id="lv-study-exam-title" class="lv-sheet-title"><UiIcon name="note" size={15} /> {t("study.exam.title")}</b>
            <span class="lv-caption">{t("study.exam.readonly")}</span>
            <span class="fn__flex-1"></span>
            <button type="button" class="lv-iconbtn" aria-label={t("study.form.close")} title={t("study.form.close")} onclick={close} disabled={importing}>
                <UiIcon name="close" size={16} />
            </button>
        </div>

        <div class="lv-sheet-body lv-study-score-body">
            <div class="lv-study-hw-head">
                <label>
                    <span>{t("study.exam.child")}</span>
                    <select class="b3-select" bind:value={selectedChildId} disabled={loading || importing} aria-label={t("study.exam.child")}>
                        {#each children as child (child.id)}
                            <option value={child.id}>{childLabel(child)}</option>
                        {/each}
                    </select>
                </label>
                <label>
                    <span>{t("study.exam.subject")}</span>
                    <select class="b3-select" bind:value={subject} disabled={loading || importing} aria-label={t("study.exam.subject")}>
                        {#each STUDY_SUBJECTS as value (value)}
                            <option value={value}>{studySubjectLabel(value)}</option>
                        {/each}
                    </select>
                </label>
            </div>

            <div class="lv-study-exam-toolbar">
                <button type="button" class="lv-btn ghost sm" onclick={() => void load(true)} disabled={loading || importing}>
                    <UiIcon name="repeat" size={14} /> {t("study.exam.refresh")}
                </button>
                <span class="lv-caption">{loading ? t("study.exam.loading") : t("study.exam.selected").replace("${n}", String(selected.size))}</span>
                <span class="fn__flex-1"></span>
                {#if items.length > 0}
                    <button type="button" class="b3-button b3-button--text" onclick={selectAll} disabled={loading || importing}>{t("study.exam.selectAll")}</button>
                    <button type="button" class="b3-button b3-button--text" onclick={clearSelection} disabled={loading || importing}>{t("study.exam.clear")}</button>
                {/if}
            </div>

            {#if bridgeMessage && bridgeState !== "ok"}
                <div class="lv-study-score-warning" role="status">{bridgeMessage}</div>
            {:else if bridgeState === "ok" && bridgeMessage}
                <div class="lv-caption" role="status">{bridgeMessage}</div>
            {/if}

            {#if !loading && items.length === 0 && bridgeState === "ok"}
                <p class="lv-study-exam-empty">{t("study.exam.empty")}</p>
            {:else if items.length > 0}
                <div class="lv-study-exam-list" role="list">
                    {#each items as item (item.key)}
                        <label class="lv-study-exam-row" class:is-imported={item.imported} role="listitem">
                            <input type="checkbox" checked={selected.has(item.key)} disabled={item.imported || importing}
                                onchange={() => toggleItem(item.key)} aria-label={`${item.dto.name} ${dateText(item.dto.submittedAt ?? item.dto.startedAt)}`} />
                            <span class="lv-study-exam-row__main">
                                <b>{item.dto.name || t("study.exam.unnamed")}</b>
                                <span class="lv-caption">{dateText(item.dto.submittedAt ?? item.dto.startedAt)}{#if subjectHintText(item.dto)} · {subjectHintText(item.dto)}{/if}</span>
                                {#if sectionsText(item.dto)}
                                    <span class="lv-caption lv-study-exam-row__sections">{sectionsText(item.dto)}</span>
                                {/if}
                            </span>
                            <span class="lv-study-exam-row__score lv-num">{item.dto.total}/{item.dto.full}</span>
                            <span class="lv-study-exam-row__percent lv-num">{item.dto.percent}%</span>
                            {#if item.imported}
                                <span class="lv-study-exam-row__badge">{t("study.exam.imported")}</span>
                            {/if}
                        </label>
                    {/each}
                </div>
            {/if}

            {#if runError}
                <div class="lv-study-score-warning" role="alert">{runError}</div>
            {/if}

            <StudyReceipt counts={receipt} visible={receiptVisible} {t} />
        </div>

        <div class="lv-sheet-foot lv-study-score-foot">
            <span class="fn__flex-1"></span>
            <button type="button" class="b3-button" onclick={close} disabled={importing}>{t("study.form.close")}</button>
            <button type="button" class="b3-button b3-button--outline lv-study-score-save" onclick={() => void importSelected()} disabled={loading || importing || selected.size === 0}>
                {importing ? t("study.exam.importing") : t("study.exam.import")}
            </button>
        </div>
    </div>
</div>
