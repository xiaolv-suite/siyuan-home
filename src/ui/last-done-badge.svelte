<script lang="ts">
    import type { LastDoneBadgeItem } from "@/core/last-done";
    import { formatLastDoneText } from "@/core/last-done";

    let {
        items = [],
        t,
    }: {
        items: LastDoneBadgeItem[];
        t: (k: string) => string;
    } = $props();
</script>

{#if items.length > 0}
    <div class="lv-last-done-row" role="list" aria-label={t("ledger.choreLast")}>
        {#each items as item (item.key)}
            <span class="lv-last-done-badge" role="listitem" data-last-done-key={item.key} title={formatLastDoneText(item, t)}>
                <span class="lv-last-done-label">{t(item.labelKey)}</span>
                <b>{item.date}</b>
                {#if item.daysSince !== undefined}
                    <span class="lv-last-done-days">{item.daysSince} {t("days.unit")}</span>
                {/if}
            </span>
        {/each}
    </div>
{/if}
