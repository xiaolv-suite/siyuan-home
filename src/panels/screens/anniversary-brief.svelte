<script lang="ts">
    import type { HomePluginLike } from "@/types/plugin";
    import { loadAnniversaryEntries } from "@/core/anniversary-source";
    import { anniversaryStageKey, anniversaryStageTone, type AnniversaryEntry } from "@/core/anniversary-hub";
    import UiIcon from "@/ui/icon.svelte";

    let {
        plugin,
        t,
        version = 0,
        onOpen,
    }: {
        plugin: HomePluginLike;
        t: (k: string) => string;
        version?: number;
        onOpen: () => void;
    } = $props();

    let entries = $state<AnniversaryEntry[]>([]);
    let loadSeq = 0;

    $effect(() => {
        void version;
        void plugin.settings.familyAnniversaries;
        void plugin.settings.aggregateContactAnniversaries;
        void plugin.scan?.scannedAt;
        const seq = ++loadSeq;
        let alive = true;
        void loadAnniversaryEntries(plugin).then((result) => {
            if (!alive || seq !== loadSeq) return;
            entries = result.entries.filter((entry) => entry.daysUntil >= 0 && entry.daysUntil <= 30);
        });
        return () => { alive = false; };
    });

    const top = $derived(entries.slice(0, 4));
    const within7 = $derived(entries.filter((entry) => entry.daysUntil <= 7).length);
    const contacts = $derived(entries.filter((entry) => entry.source === "contact").length);

    function daysText(days: number): string {
        if (days === 0) return t("anniv.today");
        if (days === 1) return t("anniv.tomorrow");
        return t("anniv.inDays").replace("${n}", String(days));
    }
</script>

<section class="anniv-brief" class:is-empty={entries.length === 0} aria-labelledby={entries.length > 0 ? "anniv-brief-title" : undefined} aria-label={entries.length === 0 ? t("anniv.briefTitle") : undefined}>
    {#if entries.length > 0}
    <div class="anniv-brief__head">
        <div>
            <div class="anniv-brief__eyebrow"><UiIcon name="calendar" size={13} /> {t("anniv.briefEyebrow")}</div>
            <h2 id="anniv-brief-title">{t("anniv.briefTitle")}</h2>
            <p>{t("anniv.briefSub")}</p>
        </div>
        <button type="button" class="anniv-brief__enter" onclick={onOpen}>
            {t("anniv.enter")} <UiIcon name="forward" size={12} />
        </button>
    </div>
    {/if}

    {#if entries.length > 0}
        <div class="anniv-brief__stats">
            <div><b>{entries.length}</b><span>{t("anniv.statTotal")}</span></div>
            <div><b>{within7}</b><span>{t("anniv.statWeek")}</span></div>
            <div><b>{contacts}</b><span>{t("anniv.statContacts")}</span></div>
        </div>
    {/if}

    {#if top.length > 0}
        <div class="anniv-brief__list">
            {#each top as entry (entry.id)}
                <button type="button" class="anniv-brief__row" onclick={onOpen}>
                    <time datetime={entry.nextDateKey}>
                        <b>{entry.nextDateKey.slice(8, 10)}</b>
                        <span>{t("anniv.monthShort").replace("${m}", String(Number(entry.nextDateKey.slice(5, 7))))}</span>
                    </time>
                    <span class="anniv-brief__main">
                        <span class="anniv-brief__name">{entry.name}
                            {#if entry.isLunar}<em>{t("anniv.lunar")}</em>{/if}
                            {#if entry.muted}<em class="is-muted">{t("anniv.muted")}</em>{/if}
                        </span>
                        <span class="anniv-brief__meta">{t(entry.titleKey)} · {daysText(entry.daysUntil)}</span>
                    </span>
                    <span class="anniv-brief__stage {anniversaryStageTone(entry.daysUntil)}">{t(anniversaryStageKey(entry.daysUntil))}</span>
                </button>
            {/each}
        </div>
    {:else}
        <div class="anniv-brief__empty">
            <span>{t("anniv.briefEmpty")}</span>
            <button type="button" class="anniv-link" onclick={onOpen}>{t("anniv.add")}</button>
        </div>
    {/if}
</section>

<style>
    .anniv-brief {
        margin: 0 0 16px;
        padding: 16px 18px;
        background: var(--lv-surface, #fff);
        border: 1px solid var(--lv-line, #e5e1d8);
        border-radius: var(--lv-r-3, 14px);
        box-shadow: none;
        min-width: 0;
    }
    /* 管家-08：空态收成一句话（只保留单句提示 + 添加入口），占高明显低于 140px */
    .anniv-brief.is-empty { padding: 12px 14px; }
    .anniv-brief.is-empty .anniv-brief__empty { margin-top: 0; padding-top: 0; }
    .anniv-brief__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .anniv-brief__eyebrow { display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--lv-tx-3, #8b857a); letter-spacing: .06em; }
    .anniv-brief h2 { margin: 3px 0 2px; font-size: 16px; font-weight: 650; color: var(--lv-tx, #25241f); }
    .anniv-brief p { margin: 0; font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-brief__enter {
        border: 0; background: transparent; color: var(--lv-data-2, #1f5e42);
        font-size: 12.5px; cursor: pointer; padding: 5px 2px; display: inline-flex; align-items: center; gap: 4px;
        white-space: nowrap;
    }
    .anniv-brief__enter:hover { text-decoration: underline; text-underline-offset: 3px; }
    .anniv-brief__stats { display: flex; gap: 18px; margin: 10px 0 8px; flex-wrap: wrap; }
    .anniv-brief__stats div { display: flex; align-items: baseline; gap: 5px; }
    .anniv-brief__stats b { font-size: 18px; font-weight: 650; color: var(--lv-tx, #25241f); }
    .anniv-brief__stats span { font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-brief__list { display: grid; gap: 6px; }
    .anniv-brief__row {
        display: grid; grid-template-columns: 42px minmax(0, 1fr) auto; gap: 10px; align-items: center;
        width: 100%; padding: 7px 8px; border: 1px solid transparent; border-radius: 9px;
        background: transparent; text-align: left; cursor: pointer;
    }
    .anniv-brief__row:hover { background: var(--lv-surface-2, #f7f3eb); border-color: var(--lv-line, #e5e1d8); }
    .anniv-brief__row time { text-align: center; line-height: 1.15; }
    .anniv-brief__row time b { display: block; font-size: 18px; font-weight: 650; color: var(--lv-tx, #25241f); }
    .anniv-brief__row time span { font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-brief__main { min-width: 0; }
    .anniv-brief__name { display: flex; align-items: center; gap: 5px; font-size: 13px; font-weight: 600; color: var(--lv-tx, #25241f); flex-wrap: wrap; }
    .anniv-brief__name em {
        font-style: normal; font-size: 12px; padding: 1px 6px; border-radius: 999px;
        color: var(--lv-warn, #a96b25); background: var(--lv-warn-soft, #fbf0df);
    }
    .anniv-brief__name em.is-muted { color: var(--lv-tx-3, #8b857a); background: var(--lv-surface-2, #f7f3eb); }
    .anniv-brief__meta { font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-brief__stage {
        display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border-radius: 999px;
        font-size: 12px; white-space: nowrap;
    }
    .anniv-brief__stage::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
    .anniv-brief__stage.urgent { color: var(--lv-danger, #a95141); background: var(--lv-danger-soft, #f8e9e5); }
    .anniv-brief__stage.soon { color: var(--lv-warn, #a96b25); background: var(--lv-warn-soft, #fbf0df); }
    .anniv-brief__stage.mid { color: var(--lv-info, #4f6f8f); background: var(--lv-info-soft, #eaf0f6); }
    .anniv-brief__stage.early,
    .anniv-brief__stage.done { color: var(--lv-data-2, #1f5e42); background: var(--lv-data-soft, #e8f0ea); }
    .anniv-brief__empty { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding: 2px 0 0; margin-top: 6px; font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-link { border: 0; background: transparent; color: var(--lv-data-2, #1f5e42); font-size: 12px; cursor: pointer; padding: 0 2px; min-height: 24px; display: inline-flex; align-items: center; }
    .anniv-link:hover { text-decoration: underline; text-underline-offset: 3px; }
    @media (max-width: 560px) {
        .anniv-brief { padding: 13px 14px; }
        .anniv-brief__stats { gap: 12px; }
        .anniv-brief__row { grid-template-columns: 38px minmax(0, 1fr); min-height: 44px; }
        .anniv-brief__stage { grid-column: 2; justify-self: start; }
        .anniv-brief__enter { min-height: 44px; }
        .anniv-brief__empty { min-height: 0; }
        .anniv-brief__empty .anniv-link { min-height: 44px; margin-block: -10px; }
        .anniv-link { min-height: 44px; display: inline-flex; align-items: center; padding: 0 4px; }
    }
</style>
