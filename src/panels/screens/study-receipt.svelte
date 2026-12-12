<script lang="ts">
    export interface StudyReceiptCounts {
        ok: number;
        partial: number;
        pending: number;
        failed: number;
        skippedExisting: number;
    }

    let {
        counts = { ok: 0, partial: 0, pending: 0, failed: 0, skippedExisting: 0 },
        visible = false,
        t,
    }: {
        counts?: StudyReceiptCounts;
        visible?: boolean;
        t: (key: string) => string;
    } = $props();

    const total = $derived(
        counts.ok + counts.partial + counts.pending + counts.failed + counts.skippedExisting,
    );
    const rows = $derived([
        { key: "ok", count: counts.ok, label: t("study.receipt.ok") },
        { key: "partial", count: counts.partial, label: t("study.receipt.partial") },
        { key: "pending", count: counts.pending, label: t("study.receipt.pending") },
        { key: "failed", count: counts.failed, label: t("study.receipt.failed") },
        { key: "skipped", count: counts.skippedExisting, label: t("study.receipt.skipped") },
    ]);
</script>

{#if visible && total > 0}
    <div class="lv-study-receipt" role="status" aria-live="polite">
        <b class="lv-study-receipt__title">{t("study.receipt.title")}</b>
        <div class="lv-study-receipt__counts">
            {#each rows as row (row.key)}
                <span class="lv-study-receipt__item" data-state={row.key}>
                    {row.label}<b class="lv-num">{row.count}</b>
                </span>
            {/each}
        </div>
    </div>
{/if}
