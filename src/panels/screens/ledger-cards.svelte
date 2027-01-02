<script lang="ts">
    import UiIcon from "@/ui/icon.svelte";
    import { displayOptLabel, isUnknownOptValue } from "@/core/format";
    import { selectCellContent } from "@/core/avcell";

    type LedgerTone = "danger" | "warn" | "ok" | "none";

    let {
        tableKeys = [] as string[],
        visibleRows = [] as any[],
        filteredRows = [] as any[],
        ref,
        selectedItemIds = $bindable<string[]>([]),
        t,
        resolveFieldLabel,
        cellText,
        ledgerTone,
        toneCls,
        allSelected = false,
        onToggleSelectAll,
        onToggleRowSelect,
        onOpenDetail,
        onAdjustQty,
        adjustingQty = {},
        onRowContextMenu,
        onLoadMore,
    }: {
        tableKeys: string[];
        visibleRows: any[];
        filteredRows: any[];
        ref: any;
        selectedItemIds?: string[];
        t: (k: string) => string;
        resolveFieldLabel: (k: string) => string;
        cellText: (v: any, k?: string) => string;
        ledgerTone: (r: any) => LedgerTone;
        toneCls: (tone: LedgerTone) => string;
        allSelected: boolean;
        onToggleSelectAll: () => void;
        onToggleRowSelect: (id: string, rowIndex: number, e?: MouseEvent) => void;
        onOpenDetail: (r: any) => void;
        onAdjustQty: (r: any, k: string, delta: number) => void;
        adjustingQty?: Record<string, boolean>;
        onRowContextMenu?: (e: MouseEvent, r: any) => void;
        onLoadMore?: () => void;
    } = $props();

    const primaryKey = $derived(
        tableKeys.includes("name") ? "name" : tableKeys.includes("title") ? "title" : (tableKeys[0] ?? "name"),
    );

    const detailKeys = $derived(tableKeys.filter((k) => k !== primaryKey));

    function rowTitle(r: any): string {
        return cellText(r.cells?.[ref?.columns?.[primaryKey]], primaryKey)
            || cellText(r.cells?.[ref?.columns?.name], "name")
            || cellText(r.cells?.[ref?.columns?.title], "title")
            || t("ledger.detail");
    }
</script>

<div class="lv-ledger-cards-wrap" data-mobile-cards="true">
    <div class="lv-ledger-cards-bar">
        <label class="lv-ledger-cards-selectall">
            <input
                type="checkbox"
                class="b3-checkbox lv-checkbox-clean"
                checked={allSelected}
                onclick={onToggleSelectAll}
                aria-label={t("hub.selectAll")}
            />
            <span>{t("hub.selectAll")}</span>
        </label>
        <span class="lv-caption lv-tx-muted">
            {t("ledger.summaryRows").replace("${n}", String(filteredRows.length))}
        </span>
    </div>

    <div class="lv-ledger-cards">
        {#each visibleRows as r, idx (r.itemID)}
            {@const tone = ledgerTone(r)}
            {@const title = rowTitle(r)}
            {@const isSelected = selectedItemIds.includes(r.itemID)}
            <article
                class="lv-ledger-card lv-card"
                class:sel={isSelected}
                oncontextmenu={(e) => onRowContextMenu?.(e, r)}
            >
                <div class="lv-ledger-card__head">
                    <input
                        type="checkbox"
                        class="b3-checkbox lv-checkbox-clean"
                        checked={isSelected}
                        onclick={(e) => {
                            e.stopPropagation();
                            onToggleRowSelect(r.itemID, idx, e);
                        }}
                        aria-label={`${t("hub.select")} ${title}`}
                    />
                    <span class="lv-sev {toneCls(tone)}" aria-hidden="true"></span>
                    <button
                        type="button"
                        class="lv-ledger-card__title-btn"
                        onclick={() => onOpenDetail(r)}
                        aria-label={`${t("ledger.detail")}：${title}`}
                    >
                        {title}
                    </button>
                    <button
                        type="button"
                        class="lv-iconbtn lv-ledger-card__open"
                        aria-label={`${t("ledger.detail")}：${title}`}
                        title={t("ledger.detail")}
                        onclick={() => onOpenDetail(r)}
                    >
                        <UiIcon name="forward" size={14} />
                    </button>
                </div>

                <div class="lv-ledger-card__fields">
                    {#each detailKeys as k (k)}
                        {@const v = r.cells?.[ref?.columns?.[k]]}
                        {@const cellVal = cellText(v, k)}
                        {@const rawOption = (k === "category" || k === "status") ? (selectCellContent(v) ?? "") : ""}
                        {@const mappedUnknownOption = rawOption !== "" && rawOption !== "—" && isUnknownOptValue(t, k, rawOption)}
                        {@const displayVal = rawOption !== "" && rawOption !== "—" ? displayOptLabel(t, k, rawOption) : cellVal}
                        {#if k === "qty" || k === "stock_qty"}
                            {@const qtyBusy = !!adjustingQty[`${r.itemID}:${k}`]}
                            <div class="lv-ledger-card__kv lv-ledger-card__kv--stepper" data-col={k}>
                                <span class="lv-ledger-card__k">{resolveFieldLabel(k)}</span>
                                <div class="lv-qty-stepper" aria-busy={qtyBusy}>
                                    <button
                                        type="button"
                                        class="lv-qty-btn"
                                        disabled={qtyBusy}
                                        title={t("ledger.quickDec")}
                                        aria-label={t("ledger.quickDec")}
                                        onclick={(e) => { e.stopPropagation(); onAdjustQty(r, k, -1); }}
                                    ><UiIcon name="minus" size={10} /></button>
                                    <span class="lv-cell-center-min lv-num">{cellVal}</span>
                                    <button
                                        type="button"
                                        class="lv-qty-btn"
                                        disabled={qtyBusy}
                                        title={t("ledger.quickInc")}
                                        aria-label={t("ledger.quickInc")}
                                        onclick={(e) => { e.stopPropagation(); onAdjustQty(r, k, 1); }}
                                    ><UiIcon name="add" size={10} /></button>
                                </div>
                            </div>
                        {:else if displayVal && displayVal !== "—"}
                            <div class="lv-ledger-card__kv" data-col={k}>
                                <span class="lv-ledger-card__k">{resolveFieldLabel(k)}</span>
                                <span
                                    class="lv-ledger-card__v lv-num"
                                    title={mappedUnknownOption ? rawOption : undefined}
                                    class:lv-tx-danger={(k === "expiry" || k === "due") && tone === "danger"}
                                    class:lv-tx-warn={(k === "expiry" || k === "due") && tone === "warn"}
                                >{displayVal}</span>
                            </div>
                        {/if}
                    {/each}
                </div>
            </article>
        {/each}
    </div>

    {#if filteredRows.length > visibleRows.length}
        <button
            type="button"
            class="b3-button b3-button--outline lv-btn-center-block lv-ledger-cards-more"
            onclick={() => onLoadMore?.()}
        >
            {t("ledger.loadMore").replace("${n}", String(filteredRows.length - visibleRows.length))}
        </button>
    {/if}
</div>
