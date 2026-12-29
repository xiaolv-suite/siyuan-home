<script lang="ts">
    import { isImeComposing } from "@/libs/core/lv-ime";
    import { confirm } from "@/libs/dialog";
    import { homeNotify } from "@/libs/notice";
    import { lvSnapshotVault } from "@/libs/lv-notice-kit";
    import { withPreMigrationSnapshot } from "@/libs/lv-en-wire";
    import UiIcon from "@/ui/icon.svelte";
    import {
        executeEntityMigration,
        loadEntityMigrationJournal,
        previewEntityMigrationDryRun,
        rollbackEntityMigration,
        type ConflictResolutionChoice,
        type EntityMigrationDryRunReport,
        type EntityMigrationJournal,
        type EntityMigrationRollbackResult,
        type MigrationPendingItem,
    } from "@/core/entity-migration";

    let {
        plugin,
        t,
        open = $bindable(false),
        onCompleted,
    }: {
        plugin: any;
        t: (k: string) => string;
        open: boolean;
        onCompleted?: () => void;
    } = $props();

    let step = $state<1 | 2 | 3>(1);
    let busy = $state(false);
    let errorMsg = $state("");
    let preview = $state<EntityMigrationDryRunReport | null>(null);
    let resolutions = $state<Record<string, ConflictResolutionChoice>>({});
    let journal = $state<EntityMigrationJournal | null>(null);
    let rollbackResult = $state<EntityMigrationRollbackResult | null>(null);

    const isGuest = $derived(Boolean(plugin?.runtime?.guestModeActive));
    const conflictItems = $derived.by(() => {
        if (!preview) return [] as MigrationPendingItem[];
        return preview.modules.flatMap((m) => m.pendingItems.filter((it) => Boolean(it.conflictType)));
    });
    const unresolvedCount = $derived.by(() =>
        conflictItems.filter((it) => !(resolutions[it.key] ?? resolutions[it.itemID])).length,
    );

    $effect(() => {
        if (!open) return;
        errorMsg = "";
        rollbackResult = null;
        void (async () => {
            try {
                const existingJournal = await loadEntityMigrationJournal(plugin);
                if (existingJournal) {
                    journal = existingJournal;
                }
                if (!preview && !busy) {
                    await runDryRunPreview();
                }
            } catch (err) {
                // 打开向导时后台预读失败（坏日志/权限/内核忙）不能让异常逃逸成未处理拒绝；用户可手动重试。
                errorMsg = err instanceof Error ? err.message : String(err);
            } finally {
                busy = false;
            }
        })();
    });

    async function runDryRunPreview() {
        if (busy) return;
        busy = true;
        errorMsg = "";
        try {
            const report = await previewEntityMigrationDryRun(plugin, { t });
            preview = report;
            const nextRes: Record<string, ConflictResolutionChoice> = { ...resolutions };
            for (const mod of report.modules) {
                for (const it of mod.pendingItems) {
                    if (it.conflictType === "encryption_boundary") {
                        nextRes[it.key] = "skip";
                    }
                }
            }
            resolutions = nextRes;
        } catch (err) {
            errorMsg = err instanceof Error ? err.message : String(err);
        } finally {
            busy = false;
        }
    }

    function setResolution(item: MigrationPendingItem, choice: ConflictResolutionChoice) {
        if (item.conflictType === "encryption_boundary" && choice !== "skip") return;
        resolutions = { ...resolutions, [item.key]: choice };
    }

    async function runMigrationCommit() {
        if (isGuest) {
            homeNotify(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        if (busy) return;
        if (unresolvedCount > 0) {
            errorMsg = t("entityMig.unresolvedConflicts").replace("${n}", String(unresolvedCount));
            return;
        }
        busy = true;
        errorMsg = "";
        try {
            const res = await withPreMigrationSnapshot(
                {
                    host: lvSnapshotVault,
                    pluginId: "siyuan-home",
                    reason: "实体台账迁移",
                },
                () => executeEntityMigration(plugin, {
                    resolutions,
                    retireRowLogs: true,
                    t,
                }),
            );
            journal = res;
            step = 3;
            homeNotify(t("entityMig.commitDone").replace("${n}", String(res.migratedCount)), 3500, "info");
            plugin.emitHubChanged?.();
            onCompleted?.();
        } catch (err) {
            errorMsg = err instanceof Error ? err.message : String(err);
        } finally {
            busy = false;
        }
    }

    function requestRollback() {
        if (isGuest) {
            homeNotify(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        if (busy) return;
        confirm(
            t("entityMig.rollbackTitle"),
            t("entityMig.rollbackConfirm"),
            async () => {
                busy = true;
                errorMsg = "";
                try {
                    const res = await rollbackEntityMigration(plugin);
                    rollbackResult = res;
                    const updatedJournal = await loadEntityMigrationJournal(plugin);
                    if (updatedJournal) journal = updatedJournal;
                    homeNotify(t("entityMig.rollbackDone").replace("${n}", String(res.restoredRowsCount)), 3500, "info");
                    plugin.emitHubChanged?.();
                    onCompleted?.();
                } catch (err) {
                    errorMsg = err instanceof Error ? err.message : String(err);
                } finally {
                    busy = false;
                }
            },
        );
    }

    function shortChecksum(sha: string): string {
        if (!sha) return "—";
        return sha.length > 16 ? `${sha.slice(0, 12)}…${sha.slice(-4)}` : sha;
    }

    function closeWizard() {
        if (busy) return;
        open = false;
    }

    function handleWizardKeydown(e: KeyboardEvent) {
        if (!open) return;
        if (isImeComposing(e)) return;
        if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation?.();
            closeWizard();
        }
    }
</script>

<svelte:window onkeydowncapture={handleWizardKeydown} />

{#if open}
    <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
    <div class="lv-entity-mig-backdrop" role="presentation" onclick={(e) => { if (e.target === e.currentTarget) closeWizard(); }}>
        <div
            class="lv-entity-mig-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lv-entity-mig-title"
        >
            <div class="lv-entity-mig-head">
                <div>
                    <h3 id="lv-entity-mig-title" class="lv-entity-mig-title">{t("entityMig.wizardTitle")}</h3>
                    <p class="lv-caption lv-tx-muted lv-entity-mig-sub">{t("entityMig.wizardSubtitle")}</p>
                </div>
                <button type="button" class="lv-iconbtn" aria-label={t("close")} disabled={busy} onclick={closeWizard}>
                    <UiIcon name="close" size={14} />
                </button>
            </div>

            <div class="lv-entity-mig-steps" role="tablist" aria-label={t("entityMig.wizardTitle")}>
                <button type="button" class="lv-entity-mig-step {step === 1 ? 'on' : ''}" role="tab" aria-selected={step === 1} disabled={busy} onclick={() => { if (!busy) step = 1; }}>
                    1. {t("entityMig.step1Short")}
                </button>
                <button type="button" class="lv-entity-mig-step {step === 2 ? 'on' : ''}" role="tab" aria-selected={step === 2} disabled={busy || !preview} onclick={() => { if (!busy && preview) step = 2; }}>
                    2. {t("entityMig.step2Short")}
                </button>
                <button type="button" class="lv-entity-mig-step {step === 3 ? 'on' : ''}" role="tab" aria-selected={step === 3} disabled={busy || !journal} onclick={() => { if (!busy && journal) step = 3; }}>
                    3. {t("entityMig.step3Short")}
                </button>
            </div>

            {#if errorMsg}
                <div class="lv-diag-error-card lv-entity-mig-error" role="alert">{errorMsg}</div>
            {/if}

            <div class="lv-entity-mig-body">
                {#if step === 1}
                    <div class="lv-entity-mig-card">
                        <div class="lv-entity-mig-card-head">
                            <b>{t("entityMig.step1Title")}</b>
                            <button type="button" class="b3-button b3-button--outline lv-btn-xs" disabled={busy} onclick={runDryRunPreview}>
                                {busy ? t("ledger.loading") : t("entityMig.recheckBtn")}
                            </button>
                        </div>
                        <p class="lv-caption lv-tx-muted">{t("entityMig.step1Hint")}</p>

                        {#if busy && !preview}
                            <div class="lv-diag-stat-card lv-mt-8" role="status" aria-live="polite" aria-busy="true">
                                <span class="lv-caption lv-tx-muted">{t("ledger.loading")}</span>
                            </div>
                        {:else if !preview}
                            <div class="lv-diag-stat-card lv-mt-8" role="status">
                                <span class="lv-caption lv-tx-muted">{t("ledger.empty")}</span>
                            </div>
                        {:else}
                            <div class="lv-diag-grid lv-mt-8">
                                <div class="lv-diag-stat-card">
                                    <span class="lv-caption lv-tx-muted">{t("entityMig.metricPending")}</span>
                                    <b>{preview.pendingCount}</b>
                                </div>
                                <div class="lv-diag-stat-card">
                                    <span class="lv-caption lv-tx-muted">{t("entityMig.metricBound")}</span>
                                    <b>{preview.alreadyBoundCount}</b>
                                </div>
                                <div class="lv-diag-stat-card">
                                    <span class="lv-caption lv-tx-muted">{t("entityMig.metricConflicts")}</span>
                                    <b style="color:{preview.conflictCount > 0 ? 'var(--lv-warn)' : 'var(--lv-tx)'}">{preview.conflictCount}</b>
                                </div>
                                <div class="lv-diag-stat-card">
                                    <span class="lv-caption lv-tx-muted">{t("entityMig.metricRowLogs")}</span>
                                    <b>{preview.rowLogEntriesPendingCount}</b>
                                </div>
                            </div>

                            {#if preview.modules.length === 0}
                                <div class="lv-diag-stat-card lv-mt-10" role="status">
                                    <span class="lv-caption lv-tx-muted">{t("entityMig.allBound")}</span>
                                </div>
                            {:else}
                                <div class="lv-entity-mig-list lv-mt-10">
                                    {#each preview.modules as mod (mod.moduleId)}
                                        <div class="lv-entity-mig-row">
                                            <div class="lv-entity-mig-row-main">
                                                <b>{mod.moduleLabel}</b>
                                                <span class="lv-caption lv-tx-muted">{mod.targetParentHPath}</span>
                                            </div>
                                            <div class="lv-entity-mig-row-meta">
                                                {#if mod.boundaryError}
                                                    <span class="lv-badge red">{t("entityMig.boundaryBlocked")}</span>
                                                {:else if mod.pendingCount === 0}
                                                    <span class="lv-badge green">{t("entityMig.allBound")}</span>
                                                {:else}
                                                    <span class="lv-badge blue">{t("entityMig.pendingBadge").replace("${n}", String(mod.pendingCount))}</span>
                                                    {#if mod.conflictCount > 0}
                                                        <span class="lv-badge orange">{t("entityMig.conflictBadge").replace("${n}", String(mod.conflictCount))}</span>
                                                    {/if}
                                                {/if}
                                            </div>
                                        </div>
                                    {/each}
                                </div>
                            {/if}

                            {#if preview.preservedNonReadyModules.length > 0}
                                <p class="lv-caption lv-tx-muted lv-mt-8">
                                    {t("entityMig.preservedNonReadyHint")}
                                </p>
                            {/if}
                        {/if}
                    </div>
                {:else if step === 2}
                    <div class="lv-entity-mig-card">
                        <b>{t("entityMig.step2Title")}</b>
                        <p class="lv-caption lv-tx-muted">{t("entityMig.step2Hint")}</p>

                        {#if conflictItems.length === 0}
                            <div class="lv-diag-stat-card lv-mt-8">
                                <span>{t("entityMig.noConflictsReady")}</span>
                            </div>
                        {:else}
                            <div class="lv-entity-mig-list lv-mt-8">
                                {#each conflictItems as item (item.key)}
                                    {@const chosen = resolutions[item.key] ?? resolutions[item.itemID]}
                                    <div class="lv-entity-mig-conflict">
                                        <div class="lv-entity-mig-row-main">
                                            <b>{item.title}</b>
                                            <span class="lv-caption lv-tx-muted">{item.conflictDetail}</span>
                                        </div>
                                        {#if item.conflictType === "encryption_boundary"}
                                            <span class="lv-badge red">{t("entityMig.boundaryAutoSkip")}</span>
                                        {:else}
                                            <div class="lv-entity-mig-choices">
                                                {#if item.existingDocId}
                                                    <button
                                                        type="button"
                                                        class="b3-button {chosen === 'reuse' ? '' : 'b3-button--outline'} lv-btn-xs"
                                                        disabled={busy}
                                                        onclick={() => setResolution(item, "reuse")}
                                                    >
                                                        {t("entityMig.choiceReuse")}
                                                    </button>
                                                {/if}
                                                <button
                                                    type="button"
                                                    class="b3-button {chosen === 'create_new' ? '' : 'b3-button--outline'} lv-btn-xs"
                                                    disabled={busy}
                                                    onclick={() => setResolution(item, "create_new")}
                                                >
                                                    {t("entityMig.choiceCreateNew")}
                                                </button>
                                                <button
                                                    type="button"
                                                    class="b3-button {chosen === 'skip' ? '' : 'b3-button--outline'} lv-btn-xs"
                                                    disabled={busy}
                                                    onclick={() => setResolution(item, "skip")}
                                                >
                                                    {t("entityMig.choiceSkip")}
                                                </button>
                                            </div>
                                        {/if}
                                    </div>
                                {/each}
                            </div>
                        {/if}

                        <div class="lv-diag-stat-card lv-mt-10">
                            <span class="lv-caption">{t("entityMig.backupGuarantee")}</span>
                        </div>
                    </div>
                {:else}
                    <div class="lv-entity-mig-card">
                        <b>{t("entityMig.step3Title")}</b>
                        {#if journal}
                            <div class="lv-diag-grid lv-mt-8">
                                <div class="lv-diag-stat-card">
                                    <span class="lv-caption lv-tx-muted">{t("entityMig.metricBeforeTotal")}</span>
                                    <b>{journal.beforeTotalRows}</b>
                                </div>
                                <div class="lv-diag-stat-card">
                                    <span class="lv-caption lv-tx-muted">{t("entityMig.metricMigrated")}</span>
                                    <b style="color:var(--lv-ok)">{journal.migratedCount}</b>
                                </div>
                                <div class="lv-diag-stat-card">
                                    <span class="lv-caption lv-tx-muted">{t("entityMig.metricSkipped")}</span>
                                    <b>{journal.skippedCount}</b>
                                </div>
                                <div class="lv-diag-stat-card">
                                    <span class="lv-caption lv-tx-muted">{t("entityMig.metricFailed")}</span>
                                    <b style="color:{journal.failedCount > 0 ? 'var(--lv-danger)' : 'var(--lv-tx)'}">{journal.failedCount}</b>
                                </div>
                            </div>

                            <div class="lv-diag-stat-card lv-mt-8">
                                <div class="lv-entity-mig-row">
                                    <span class="lv-caption">{t("entityMig.metricMigratedLogs")}</span>
                                    <b>{journal.rowLogsMigratedCount}</b>
                                </div>
                                <div class="lv-entity-mig-row lv-mt-4">
                                    <span class="lv-caption">{t("entityMig.backupChecksum")}</span>
                                    <code>{shortChecksum(journal.backupSha256)}</code>
                                </div>
                                <div class="lv-entity-mig-row lv-mt-4">
                                    <span class="lv-caption">{t("entityMig.backupExpires")}</span>
                                    <span>{journal.expiresAt.slice(0, 10)}</span>
                                </div>
                            </div>

                            {#if journal.status === "COMMITTED" || journal.status === "IN_PROGRESS"}
                                <div class="lv-mt-10">
                                    <button type="button" class="b3-button b3-button--outline ft__error lv-tx-danger" disabled={busy || isGuest} onclick={requestRollback}>
                                        {busy ? t("ledger.saving") : t("entityMig.rollbackBtn")}
                                    </button>
                                </div>
                            {:else}
                                <div class="lv-diag-stat-card lv-mt-10">
                                    <b>{t("entityMig.rolledBackBadge")}</b>
                                    {#if rollbackResult}
                                        <p class="lv-caption lv-tx-muted lv-mt-4">
                                            {t("entityMig.rollbackSummary")
                                                .replace("${rows}", String(rollbackResult.restoredRowsCount))
                                                .replace("${deleted}", String(rollbackResult.deletedUnmodifiedDocs.length))
                                                .replace("${protected}", String(rollbackResult.protectedModifiedDocs.length))}
                                        </p>
                                    {/if}
                                </div>
                            {/if}
                        {:else}
                            <p class="lv-caption lv-tx-muted lv-mt-8">{t("entityMig.noJournalYet")}</p>
                        {/if}
                    </div>
                {/if}
            </div>

            <div class="lv-entity-mig-foot">
                <button type="button" class="b3-button b3-button--cancel" disabled={busy} onclick={closeWizard}>
                    {t("close")}
                </button>
                <span class="fn__flex-1"></span>
                {#if step === 1}
                    {#if journal}
                        <button type="button" class="b3-button b3-button--outline" disabled={busy} onclick={() => (step = 3)}>
                            {t("entityMig.viewJournalBtn")}
                        </button>
                    {/if}
                    <button type="button" class="b3-button" disabled={busy || !preview || preview.pendingCount === 0} onclick={() => (step = 2)}>
                        {t("entityMig.nextStepBtn")}
                    </button>
                {:else if step === 2}
                    <button type="button" class="b3-button b3-button--outline" disabled={busy} onclick={() => (step = 1)}>
                        {t("entityMig.prevStepBtn")}
                    </button>
                    <button type="button" class="b3-button" disabled={busy || isGuest || unresolvedCount > 0} onclick={runMigrationCommit}>
                        {busy ? t("ledger.saving") : t("entityMig.commitBtn")}
                    </button>
                {:else}
                    <button type="button" class="b3-button b3-button--outline" disabled={busy} onclick={() => (step = 1)}>
                        {t("entityMig.backToPreviewBtn")}
                    </button>
                {/if}
            </div>
        </div>
    </div>
{/if}

<style>
    .lv-entity-mig-backdrop {
        position: fixed;
        inset: 0;
        /* Q-01：统一模态层令牌（1300），低于确认框令牌 1350。 */
        z-index: var(--lv-z-modal, 1300);
        background: var(--lv-backdrop, rgba(15, 23, 42, 0.48));
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px;
        box-sizing: border-box;
    }
    .lv-entity-mig-dialog {
        width: min(680px, 100%);
        max-height: min(100%, calc(100dvh - 32px));
        background: var(--lv-surface, var(--b3-theme-surface, #fff));
        color: var(--lv-tx, var(--b3-theme-on-surface, #18181b));
        border: 1px solid var(--lv-line, var(--b3-border-color, #e4e4e7));
        border-radius: 14px;
        box-shadow: var(--lv-shadow-3, 0 18px 42px rgba(0, 0, 0, 0.22));
        display: flex;
        flex-direction: column;
        overflow: hidden;
    }
    .lv-entity-mig-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 10px;
        padding: 14px 16px 10px;
        border-bottom: 1px solid var(--lv-line, var(--b3-border-color, #e4e4e7));
    }
    .lv-entity-mig-title {
        margin: 0;
        font-size: 15.5px;
        font-weight: 700;
    }
    .lv-entity-mig-sub {
        margin: 3px 0 0;
    }
    .lv-entity-mig-steps {
        display: flex;
        gap: 6px;
        padding: 10px 16px;
        border-bottom: 1px solid var(--lv-line, var(--b3-border-color, #e4e4e7));
        background: var(--lv-surface-2, var(--b3-theme-background, #f7f7f9));
        flex-wrap: wrap;
    }
    .lv-entity-mig-step {
        border: 1px solid var(--lv-line, var(--b3-border-color, #d4d4d8));
        background: var(--lv-surface, var(--b3-theme-surface, #fff));
        color: var(--lv-tx-2, #52525b);
        border-radius: 999px;
        padding: 5px 12px;
        font-size: 12px;
        font-weight: 600;
        cursor: pointer;
    }
    .lv-entity-mig-step.on {
        background: var(--lv-accent-soft, rgba(37, 99, 235, 0.12));
        color: var(--lv-accent, var(--b3-theme-primary, #2563eb));
        border-color: var(--lv-accent, var(--b3-theme-primary, #2563eb));
    }
    .lv-entity-mig-step:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
    .lv-entity-mig-error {
        margin: 10px 16px 0;
    }
    .lv-entity-mig-body {
        flex: 1 1 auto;
        overflow-y: auto;
        padding: 14px 16px;
        display: flex;
        flex-direction: column;
        gap: 12px;
    }
    .lv-entity-mig-card {
        display: flex;
        flex-direction: column;
        gap: 6px;
        overflow-wrap: anywhere;
    }
    .lv-entity-mig-card-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
    }
    .lv-entity-mig-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
    }
    .lv-entity-mig-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        padding: 8px 10px;
        border-radius: 8px;
        border: 1px solid var(--lv-line, var(--b3-border-color, #e4e4e7));
        background: var(--lv-surface-2, var(--b3-theme-background, #f8fafc));
    }
    .lv-entity-mig-row-main {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
        flex: 1 1 180px;
        overflow-wrap: anywhere;
    }
    .lv-entity-mig-row-meta {
        display: flex;
        align-items: center;
        gap: 6px;
        flex-wrap: wrap;
    }
    .lv-entity-mig-conflict {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 10px 12px;
        border-radius: 8px;
        border: 1px solid var(--lv-line, var(--b3-border-color, #e4e4e7));
        background: var(--lv-surface-2, var(--b3-theme-background, #f8fafc));
    }
    .lv-entity-mig-choices {
        display: flex;
        gap: 6px;
        flex-wrap: wrap;
    }
    .lv-entity-mig-foot {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        padding: 12px 16px;
        border-top: 1px solid var(--lv-line, var(--b3-border-color, #e4e4e7));
    }
    @media (max-width: 540px) {
        .lv-entity-mig-backdrop {
            padding: 6px;
        }
        .lv-entity-mig-dialog {
            max-height: min(100%, calc(100dvh - 16px));
        }
        .lv-entity-mig-step,
        .lv-entity-mig-choices .b3-button,
        .lv-entity-mig-foot .b3-button {
            min-height: 40px;
        }
    }
</style>
