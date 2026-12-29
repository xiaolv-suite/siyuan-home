<script lang="ts">
    import { formatUserKernelError } from "@/core/siyuan-transport";
    import { homeNotify } from "@/libs/notice";
    import { confirm } from "@/libs/dialog";
    import UiIcon from "@/ui/icon.svelte";
    import { createMemberMigrationHost } from "@/core/member-migration/production-host";
    import {
        executeMemberMigration,
        inspectMemberMigration,
        rollbackMemberMigration,
        type ExecuteMemberMigrationResult,
        type MemberMigrationInventory,
        type RollbackMemberMigrationResult,
    } from "@/core/member-migration/engine";
    import { filterMemberMigrationPlan } from "@/core/member-migration/plan";

    let { plugin, t }: { plugin: any; t: (k: string) => string } = $props();

    let loading = $state(false);
    let busy = $state(false);
    let error = $state("");
    let inventory = $state<MemberMigrationInventory | null>(null);
    let confirmed = $state(false);
    let result = $state<ExecuteMemberMigrationResult | null>(null);
    let rollbackResult = $state<RollbackMemberMigrationResult | null>(null);
    let selectedOrphans = $state<Set<string>>(new Set());
    let selectedDuplicates = $state<Set<string>>(new Set());

    const isGuestMode = $derived(Boolean(plugin?.runtime?.guestModeActive));
    const journal = $derived(inventory?.journal ?? null);
    const archiveExpired = $derived.by(() => {
        const expires = Date.parse(journal?.archive?.expiresAt ?? "");
        return Number.isFinite(expires) && expires <= Date.now();
    });
    const isPendingJournal = $derived(Boolean(journal && journal.phase !== "committed" && journal.phase !== "rolled_back"));
    const isCommitted = $derived(journal?.phase === "committed" && !archiveExpired);
    const plan = $derived.by(() => {
        if (!inventory) return null;
        return filterMemberMigrationPlan(inventory.plan, {
            orphanIds: [...selectedOrphans],
            duplicateColumnKeys: [...selectedDuplicates],
        });
    });
    const canExecute = $derived(Boolean(
        plan
        && plan.executable
        && confirmed
        && !busy
        && !isGuestMode
        && (plan.selectedOrphanIds.length > 0 || plan.relationSites.length > 0 || plan.duplicateColumns.length > 0),
    ));
    const errText = (e: unknown) => (formatUserKernelError(e));

    function applyDefaults(next: MemberMigrationInventory) {
        selectedOrphans = new Set(next.plan.preview.filter((item) => item.selected && item.action !== "blocked").map((item) => item.oldItemID));
        selectedDuplicates = new Set(next.plan.duplicateColumns.map((dup) => `${dup.moduleId}:${dup.duplicateKeyId}`));
        confirmed = false;
    }

    async function runInspect() {
        if (loading) return;
        loading = true;
        error = "";
        try {
            const host = createMemberMigrationHost(plugin);
            const next = await inspectMemberMigration(host);
            inventory = next;
            applyDefaults(next);
        } catch (e) {
            error = errText(e);
            inventory = null;
        } finally {
            loading = false;
        }
    }

    async function runExecute() {
        if (!canExecute) return;
        busy = true;
        error = "";
        try {
            const host = createMemberMigrationHost(plugin);
            result = await executeMemberMigration(host, {
                confirmed: true,
                orphanIds: [...selectedOrphans],
                duplicateColumnKeys: [...selectedDuplicates],
            });
            homeNotify(t("memberMig.done")
                .replace("${copied}", String(result.copiedRows))
                .replace("${cells}", String(result.rewrittenCells + result.mergedDuplicateCells))
                .replace("${runtime}", String(result.remappedRuntimeKeys))
                .replace("${rowlogs}", String(result.remappedRowlogKeys)), 5000, "info");
            await plugin?.emitHubChanged?.();
            await runInspect();
        } catch (e) {
            error = t("memberMig.error").replace("${msg}", errText(e));
        } finally {
            busy = false;
        }
    }

    async function runResume() {
        if (busy) return;
        busy = true;
        error = "";
        try {
            const host = createMemberMigrationHost(plugin);
            result = await executeMemberMigration(host, { confirmed: true });
            await plugin?.emitHubChanged?.();
            await runInspect();
        } catch (e) {
            error = t("memberMig.error").replace("${msg}", errText(e));
        } finally {
            busy = false;
        }
    }

    function runRollback() {
        confirm(t("memberMig.rollbackTitle"), t("memberMig.rollbackConfirm"), async () => {
            busy = true;
            error = "";
            try {
                const host = createMemberMigrationHost(plugin);
                rollbackResult = await rollbackMemberMigration(host);
                homeNotify(t("memberMig.rollbackDone")
                    .replace("${n}", String(rollbackResult.restoredRelations + rollbackResult.restoredRuntime + rollbackResult.restoredRowlogs + rollbackResult.restoredSettings))
                    .replace("${p}", String(rollbackResult.protectedCount)), 5000, "info");
                await plugin?.emitHubChanged?.();
                await runInspect();
            } catch (e) {
                error = t("memberMig.error").replace("${msg}", errText(e));
            } finally {
                busy = false;
            }
        });
    }
</script>

<div class="lv-setcard lv-mt-10" data-lv-member-migration="1">
    <div class="lv-setcard__hint" style="margin-bottom:8px;">{t("memberMig.hint")}</div>
    <div class="lv-setcard__actions" style="flex-wrap:wrap;">
        <button type="button" class="b3-button b3-button--outline" disabled={loading || busy} aria-busy={loading} onclick={runInspect}>
            <UiIcon name="search" size={13} /> {loading ? t("memberMig.inspecting") : t("memberMig.inspect")}
        </button>
        {#if isPendingJournal}
            <button type="button" class="b3-button b3-button--outline" disabled={busy || isGuestMode} onclick={runResume}>
                {busy ? t("memberMig.executing") : t("memberMig.resume")}
            </button>
        {/if}
        {#if isCommitted}
            <button type="button" class="b3-button b3-button--text ft__error lv-tx-danger" disabled={busy || isGuestMode} onclick={runRollback}>
                <UiIcon name="history" size={13} /> {t("memberMig.rollback")}
            </button>
        {/if}
    </div>

    {#if error}
        <div class="lv-caption lv-tx-danger" role="alert" style="margin-top:8px;white-space:pre-wrap;">{error}</div>
    {/if}

    {#if inventory}
        <div class="lv-caption" style="margin-top:10px;display:flex;flex-wrap:wrap;gap:10px 18px;">
            <span>{t("memberMig.target")}：<b>{inventory.summary.target.rows}</b></span>
            <span>{t("memberMig.orphans")}：<b>{inventory.summary.orphans.length}</b></span>
            <span>{t("memberMig.affected")}：<b>{inventory.summary.affectedTables}</b> / <b>{inventory.summary.affectedRows}</b> / <b>{inventory.summary.affectedCells}</b></span>
            <span>{t("memberMig.duplicates")}：<b>{inventory.summary.duplicateColumns}</b></span>
            <span>{t("memberMig.rowlogs")}：<b>{inventory.summary.rowlog.generation}</b> ({inventory.summary.rowlog.fileKeys}/{inventory.summary.rowlog.entityKeys}/{inventory.summary.rowlog.mixedKeys})</span>
            <span>{t("memberMig.runtimeKeys")}：<b>{inventory.summary.runtimeReminderKeys}</b></span>
        </div>

        {#if inventory.relationImpacts.length > 0 && !isCommitted && !isPendingJournal}
            <div class="lv-caption" style="font-weight:600;margin-top:12px;">{t("memberMig.relationImpacts")}</div>
            {#each inventory.relationImpacts as impact (impact.moduleId + impact.keyID)}
                <div class="lv-caption" style="padding:4px 0;">
                    <b>{impact.moduleId}.{impact.columnName ?? impact.columnKey}</b>
                    <span class="lv-tx-muted" style="margin-left:6px;">{impact.cells} / {impact.rows}</span>
                    {#if impact.samples.length > 0}
                        <span class="lv-tx-muted" style="margin-left:6px;">{impact.samples.map((sample) => sample.title).join("、")}</span>
                    {/if}
                    {#if impact.problems.length > 0}
                        <div class="lv-tx-danger" style="white-space:pre-wrap;">{impact.problems.join("；")}</div>
                    {/if}
                </div>
            {/each}
        {/if}

        {#if inventory.plan.clean && inventory.plan.blockers.length === 0 && !isCommitted}
            <div class="lv-caption lv-tx-accent" style="margin-top:8px;">{t("memberMig.healthy")}</div>
        {/if}

        {#if isPendingJournal}
            <div class="lv-caption lv-tx-warn" style="margin-top:8px;">{t("memberMig.pending").replace("${phase}", journal?.phase ?? "")}</div>
        {/if}
        {#if isCommitted && journal?.archive?.expiresAt}
            <div class="lv-caption lv-tx-muted" style="margin-top:8px;">{t("memberMig.archive").replace("${date}", String(journal.archive.expiresAt).slice(0, 10))}</div>
        {/if}

        {#if inventory.plan.blockers.length > 0 || inventory.readErrors.length > 0}
            <div class="lv-caption lv-tx-danger" style="margin-top:8px;">
                {t("memberMig.blocked")}：{[...inventory.plan.blockers, ...inventory.readErrors].join("；")}
            </div>
        {/if}

        {#if plan && plan.preview.length > 0 && !isCommitted && !isPendingJournal}
            <div class="lv-caption" style="font-weight:600;margin-top:12px;">{t("memberMig.preview")}</div>
            <div style="max-height:220px;overflow:auto;margin-top:4px;">
                {#each plan.preview as item (item.oldAvId + item.oldItemID)}
                    <label class="fn__flex" style="gap:8px;align-items:center;padding:4px 0;">
                        <input type="checkbox" class="b3-switch" aria-label={item.name || item.oldItemID} disabled={item.action === "blocked" || busy}
                            checked={selectedOrphans.has(item.oldItemID)}
                            onchange={(e) => {
                                const next = new Set(selectedOrphans);
                                if ((e.currentTarget as HTMLInputElement).checked) next.add(item.oldItemID);
                                else next.delete(item.oldItemID);
                                selectedOrphans = next;
                            }} />
                        <span><b>{item.name || item.oldItemID}</b>
                            <span class="lv-caption lv-tx-muted" style="margin-left:6px;">
                                {item.action === "merge" ? t("memberMig.merge") : item.action === "copy" ? t("memberMig.copy") : t("memberMig.blockedRow")}
                            </span>
                            {#if item.reason}<span class="lv-caption lv-tx-warn" style="margin-left:6px;">{item.reason}</span>{/if}
                        </span>
                    </label>
                {/each}
            </div>
        {/if}

        {#if plan && plan.duplicateColumns.length > 0 && !isCommitted && !isPendingJournal}
            <div class="lv-caption" style="font-weight:600;margin-top:12px;">{t("memberMig.archiveCols")}</div>
            {#each plan.duplicateColumns as dup (dup.moduleId + dup.duplicateKeyId)}
                <label class="fn__flex" style="gap:8px;align-items:center;padding:4px 0;">
                    <input type="checkbox" class="b3-switch" aria-label={`${dup.moduleId} ${dup.duplicateName}`} disabled={busy}
                        checked={selectedDuplicates.has(`${dup.moduleId}:${dup.duplicateKeyId}`)}
                        onchange={(e) => {
                            const next = new Set(selectedDuplicates);
                            if ((e.currentTarget as HTMLInputElement).checked) next.add(`${dup.moduleId}:${dup.duplicateKeyId}`);
                            else next.delete(`${dup.moduleId}:${dup.duplicateKeyId}`);
                            selectedDuplicates = next;
                        }} />
                    <span>{dup.moduleId} · {dup.duplicateName} <span class="lv-caption lv-tx-muted">({dup.rowsWithData})</span></span>
                </label>
            {/each}
        {/if}

        {#if !isCommitted && !isPendingJournal && plan && (plan.preview.length > 0 || plan.duplicateColumns.length > 0)}
            <label class="fn__flex" style="gap:8px;align-items:flex-start;margin-top:12px;">
                <input type="checkbox" class="b3-switch" aria-label={t("memberMig.confirm")} bind:checked={confirmed} disabled={busy || isGuestMode} />
                <span class="lv-caption">{t("memberMig.confirm")}</span>
            </label>
            <div class="lv-setcard__actions" style="margin-top:8px;">
                <button type="button" class="b3-button b3-button--outline" disabled={!canExecute} aria-busy={busy} onclick={runExecute}>
                    <UiIcon name="shield" size={13} /> {busy ? t("memberMig.executing") : t("memberMig.execute")}
                </button>
            </div>
        {/if}

        {#if result?.verification}
            <div class="lv-caption lv-tx-accent" style="margin-top:8px;">
                {t("memberMig.verified")}：relation {result.verification.relationChecked} / runtime {result.verification.runtimeStaleKeys} / rowlogs {result.verification.rowlogsStaleKeys}
            </div>
        {/if}
        {#if rollbackResult}
            <div class="lv-caption lv-tx-accent" style="margin-top:8px;">
                {t("memberMig.rollbackSummary").replace("${n}", String(rollbackResult.protectedCount))}
            </div>
        {/if}
    {:else if !loading && !error}
        <div class="lv-caption lv-tx-muted" style="margin-top:8px;">{t("memberMig.empty")}</div>
    {/if}
</div>
