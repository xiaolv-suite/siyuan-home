<script lang="ts">
    import type { HomePluginLike } from "@/types/plugin";
    import type { FamilyAnniversary, HomeSettings } from "@/types";
    import { notifyUndo } from "@/core/undo-action";
    import { showMessage } from "@/libs/notice";
    import { saveSettings } from "@/core/settings";
    import { loadAnniversaryEntries, type ContactsAnniversaryStatus } from "@/core/anniversary-source";
    import {
        anniversaryStageKey,
        anniversaryStageTone,
        DEFAULT_ANNIVERSARY_STAGES,
        filterAnniversaryEntries,
        groupAnniversaryEntriesByMonth,
        normalizeAnniversaryStages,
        type AnniversaryEntry,
        type AnniversaryFilter,
    } from "@/core/anniversary-hub";
    import UiIcon from "@/ui/icon.svelte";

    let {
        plugin,
        t,
        version = 0,
        onBack,
    }: {
        plugin: HomePluginLike;
        t: (k: string) => string;
        version?: number;
        onBack: () => void;
    } = $props();

    let entries = $state<AnniversaryEntry[]>([]);
    let contactsStatus = $state<ContactsAnniversaryStatus>("off");
    let filter = $state<AnniversaryFilter>("all");
    let loading = $state(true);
    let loadError = $state("");
    let saving = $state(false);
    let detailId = $state<string | null>(null);
    let formOpen = $state(false);
    let editingId = $state<string | null>(null);
    let loadSeq = 0;

    type Draft = {
        title: string;
        date: string;
        calendar: "solar" | "lunar";
        lunarLeap: boolean;
        relation: "family" | "friend" | "client";
        note: string;
    };
    let draft = $state<Draft>({title: "", date: "", calendar: "solar", lunarLeap: false, relation: "family", note: ""});

    const filtered = $derived(filterAnniversaryEntries(entries, filter));
    const groups = $derived(groupAnniversaryEntriesByMonth(filtered));
    const detail = $derived(entries.find((entry) => entry.id === detailId) ?? null);

    $effect(() => {
        void version;
        void plugin.settings.familyAnniversaries;
        void plugin.settings.aggregateContactAnniversaries;
        void plugin.scan?.scannedAt;
        void refresh();
    });

    async function refresh(): Promise<void> {
        const seq = ++loadSeq;
        try {
            const result = await loadAnniversaryEntries(plugin);
            if (seq !== loadSeq) return;
            entries = result.entries;
            contactsStatus = result.contactsStatus;
            loadError = "";
        } catch (error) {
            // 读失败不能把 loading 永远挂在 true（转圈死界面），也不静默吞掉。
            if (seq !== loadSeq) return;
            loadError = error instanceof Error ? error.message : String(error);
        } finally {
            if (seq === loadSeq) loading = false;
        }
    }

    async function persist(next: HomeSettings): Promise<boolean> {
        if (saving) return false;
        const previous = plugin.settings;
        saving = true;
        plugin.settings = next;
        try {
            try {
                await saveSettings(plugin as any, next);
            } catch {
                plugin.settings = previous;
                showMessage(t("anniv.saveFailed"), 4000, "error");
                return false;
            }
            try {
                await plugin.refreshHub?.();
            } catch {
                // 扫描失败不回滚已保存的设置；下次心跳/日期跨越会重试扫描。
            }
            await refresh();
            return true;
        } finally {
            saving = false;
        }
    }

    function patchSettings(patch: Partial<HomeSettings>): void {
        void persist({...plugin.settings, ...patch});
    }

    function setFilter(next: AnniversaryFilter): void {
        filter = next;
    }

    function daysText(days: number): string {
        if (days < 0) return t("anniv.overdueDays").replace("${n}", String(Math.abs(days)));
        if (days === 0) return t("anniv.today");
        if (days === 1) return t("anniv.tomorrow");
        return t("anniv.inDays").replace("${n}", String(days));
    }

    function groupLabel(group: string): string {
        return group === "client" ? t("anniv.client") : group === "friend" ? t("anniv.friend") : t("anniv.family");
    }

    function sourceLabel(entry: AnniversaryEntry): string {
        return entry.source === "contact" ? t("anniv.sourceContacts") : entry.source === "family" ? t("anniv.sourceFamily") : t("anniv.sourceMember");
    }

    function monthTitle(monthKey: string): string {
        return t("anniv.monthLabel").replace("${y}", monthKey.slice(0, 4)).replace("${m}", String(Number(monthKey.slice(5, 7))));
    }

    function isFamily(entry: AnniversaryEntry | null): boolean {
        return entry?.source === "family" && Boolean(entry.familyId);
    }

    function familyItem(id: string): FamilyAnniversary | undefined {
        return (plugin.settings.familyAnniversaries ?? []).find((item) => item.id === id);
    }

    function openDetail(entry: AnniversaryEntry): void {
        detailId = entry.id;
    }

    function closeDetail(): void {
        detailId = null;
    }

    /** 保存 toast 弹出时焦点可能落在按钮/消息上；用 capture 阶段确保 Esc 仍能关闭当前抽屉/表单。 */
    function handleEscape(event: KeyboardEvent): void {
        if (event.key !== "Escape") return;
        if (detailId) {
            event.preventDefault();
            event.stopPropagation();
            closeDetail();
            return;
        }
        if (formOpen) {
            event.preventDefault();
            event.stopPropagation();
            formOpen = false;
            editingId = null;
        }
    }

    function toggleMute(entry: AnniversaryEntry): void {
        if (entry.source === "member") {
            patchSettings({members: plugin.settings.members.map((member) => member.id === entry.memberId ? {...member, birthdayMuted: !entry.muted} : member)});
            return;
        }
        if (entry.source === "family") {
            patchSettings({familyAnniversaries: (plugin.settings.familyAnniversaries ?? []).map((item) => item.id === entry.familyId ? {...item, muted: !entry.muted} : item)});
            return;
        }
        const docId = entry.personDocId || "";
        if (!docId) return;
        patchSettings({contactMuted: {...(plugin.settings.contactMuted ?? {}), [docId]: !entry.muted}});
    }

    function toggleStage(entry: AnniversaryEntry, stage: number): void {
        const current = normalizeAnniversaryStages(entry.leadStages);
        const next = current.includes(stage) ? current.filter((n) => n !== stage) : [...current, stage].sort((a, b) => b - a);
        if (!next.length) {
            showMessage(t("anniv.keepOneStage"), 2500, "info");
            return;
        }
        if (entry.source === "member") {
            patchSettings({members: plugin.settings.members.map((member) => member.id === entry.memberId ? {...member, leadStages: next} : member)});
            return;
        }
        if (entry.source === "family") {
            patchSettings({familyAnniversaries: (plugin.settings.familyAnniversaries ?? []).map((item) => item.id === entry.familyId ? {...item, leadStages: next} : item)});
            return;
        }
        const docId = entry.personDocId || "";
        if (!docId) return;
        patchSettings({contactLeadStages: {...(plugin.settings.contactLeadStages ?? {}), [docId]: next}});
    }

    function normalizeDateInput(raw: string, calendar: "solar" | "lunar"): string | null {
        const value = raw.trim();
        if (calendar === "lunar") {
            const match = /^(?:\d{4}-)?(\d{1,2})-(\d{1,2})$/.exec(value);
            if (!match) return null;
            const month = Number(match[1]);
            const day = Number(match[2]);
            if (month < 1 || month > 12 || day < 1 || day > 30) return null;
            return `2000-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        }
        const match = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(value);
        if (!match) return null;
        const year = Number(match[1]);
        const month = Number(match[2]);
        const day = Number(match[3]);
        const date = new Date(year, month - 1, day);
        return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day
            ? `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
            : null;
    }

    function openCreate(): void {
        editingId = null;
        draft = {title: "", date: "", calendar: "solar", lunarLeap: false, relation: "family", note: ""};
        formOpen = true;
    }

    function openEdit(entry: AnniversaryEntry): void {
        if (!entry.familyId) return;
        const item = familyItem(entry.familyId);
        if (!item) return;
        editingId = item.id;
        draft = {
            title: item.title,
            date: item.calendar === "lunar" ? item.date.slice(5) : item.date,
            calendar: item.calendar,
            lunarLeap: Boolean(item.lunarLeap),
            relation: item.relation,
            note: item.note ?? "",
        };
        formOpen = true;
        closeDetail();
    }

    async function saveDraft(): Promise<void> {
        const title = draft.title.trim();
        if (!title) {
            showMessage(t("anniv.titleRequired"), 3000, "error");
            return;
        }
        const date = normalizeDateInput(draft.date, draft.calendar);
        if (!date) {
            showMessage(t("anniv.invalidDate"), 3500, "error");
            return;
        }
        const now = new Date().toISOString();
        const existing = editingId ? familyItem(editingId) : undefined;
        const nextItem: FamilyAnniversary = {
            id: existing?.id ?? `fa-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
            title,
            date,
            calendar: draft.calendar,
            ...(draft.calendar === "lunar" && draft.lunarLeap ? {lunarLeap: true} : {}),
            relation: draft.relation,
            leadStages: existing?.leadStages?.length ? existing.leadStages : [...DEFAULT_ANNIVERSARY_STAGES],
            ...(existing?.muted ? {muted: true} : {}),
            ...(draft.note.trim() ? {note: draft.note.trim()} : {}),
            createdAt: existing?.createdAt ?? now,
            updatedAt: now,
        };
        const list = plugin.settings.familyAnniversaries ?? [];
        const nextList = existing
            ? list.map((item) => item.id === existing.id ? nextItem : item)
            : [...list, nextItem];
        const ok = await persist({...plugin.settings, familyAnniversaries: nextList});
        if (ok) {
            formOpen = false;
            editingId = null;
            showMessage(t("anniv.saved"), 2500, "info");
        }
    }

    function removeFamily(entry: AnniversaryEntry): void {
        if (!entry.familyId || saving) return;
        const previousList = [...(plugin.settings.familyAnniversaries ?? [])];
        const previousDetailId = detailId;
        void persist({
            ...plugin.settings,
            familyAnniversaries: previousList.filter((item) => item.id !== entry.familyId),
        }).then((ok) => {
            if (!ok) return;
            closeDetail();
            showMessage(t("anniv.deleted"), 2500, "info");
            notifyUndo({
                t,
                message: t("anniv.deleted"),
                onUndo: async () => {
                    const restored = await persist({ ...plugin.settings, familyAnniversaries: previousList });
                    if (restored) detailId = previousDetailId;
                },
            });
        });
    }
</script>

<svelte:window onkeydowncapture={handleEscape} onkeyupcapture={handleEscape} />

<div class="anniv-hub">
    <div class="anniv-hub__top">
        <button type="button" class="anniv-back" onclick={onBack}>
            <UiIcon name="back" size={13} /> {t("anniv.back")}
        </button>
        <button type="button" class="b3-button b3-button--outline anniv-add" onclick={openCreate} disabled={saving}>
            <UiIcon name="add" size={12} /> {t("anniv.add")}
        </button>
    </div>

    <div class="anniv-hub__head">
        <div>
            <h1>{t("anniv.title")}</h1>
            <p>{t("anniv.subtitle")}</p>
        </div>
        <div class="anniv-switches">
            <label class="anniv-switch">
                <input type="checkbox" aria-label={t("anniv.aggregate")}
                    checked={plugin.settings.aggregateContactAnniversaries === true}
                    disabled={saving}
                    onchange={(event) => patchSettings({aggregateContactAnniversaries: (event.currentTarget as HTMLInputElement).checked})} />
                <span><b>{t("anniv.aggregate")}</b><small>{t("anniv.aggregateHint")}</small></span>
            </label>
            <label class="anniv-switch">
                <input type="checkbox" aria-label={t("anniv.bridge")}
                    checked={plugin.settings.anniversaryBridgeEnabled !== false}
                    disabled={saving}
                    onchange={(event) => patchSettings({anniversaryBridgeEnabled: (event.currentTarget as HTMLInputElement).checked})} />
                <span><b>{t("anniv.bridge")}</b><small>{t("anniv.bridgeHint")}</small></span>
            </label>
        </div>
    </div>

    <div class="anniv-note anniv-migrate-note" role="note">
        {plugin.settings.aggregateContactAnniversaries === true ? t("anniv.aggregateMigrateOn") : t("anniv.aggregateMigrateOff")}
    </div>

    {#if loadError}
        <div class="anniv-note" role="alert">{t("anniv.loadFailed").replace("${msg}", loadError)}</div>
    {/if}

    {#if contactsStatus === "unsupported"}
        <div class="anniv-note">{t("anniv.contactsUnsupported")}</div>
    {:else if contactsStatus === "error"}
        <div class="anniv-note">{t("anniv.contactsError")}</div>
    {:else if contactsStatus === "off"}
        <div class="anniv-note">{t("anniv.contactsOff")}</div>
    {/if}

    {#if formOpen}
        <form class="anniv-form" onsubmit={(event) => { event.preventDefault(); void saveDraft(); }}>
            <div class="anniv-form__head">
                <b>{editingId ? t("anniv.editTitle") : t("anniv.addTitle")}</b>
                <button type="button" class="anniv-close" aria-label={t("cancel")} onclick={() => { formOpen = false; editingId = null; }}>✕</button>
            </div>
            <div class="anniv-form__grid">
                <label><span>{t("anniv.name")}</span><input class="b3-text-field" aria-label={t("anniv.name")} bind:value={draft.title} maxlength="80" placeholder={t("anniv.namePlaceholder")} /></label>
                <label>
                    <span>{t("anniv.calendar")}</span>
                    <select class="b3-select" aria-label={t("anniv.calendar")} bind:value={draft.calendar}>
                        <option value="solar">{t("anniv.solar")}</option>
                        <option value="lunar">{t("anniv.lunar")}</option>
                    </select>
                </label>
                <label class="anniv-form__date">
                    <span>{t("anniv.date")}</span>
                    <input class="b3-text-field" aria-label={t("anniv.date")} bind:value={draft.date} placeholder={draft.calendar === "lunar" ? "08-15" : "2026-12-20"} />
                    <small>{draft.calendar === "lunar" ? t("anniv.lunarDateHint") : t("anniv.solarDateHint")}</small>
                </label>
                <label>
                    <span>{t("anniv.relation")}</span>
                    <select class="b3-select" aria-label={t("anniv.relation")} bind:value={draft.relation}>
                        <option value="family">{t("anniv.family")}</option>
                        <option value="friend">{t("anniv.friend")}</option>
                        <option value="client">{t("anniv.client")}</option>
                    </select>
                </label>
                {#if draft.calendar === "lunar"}
                    <label class="anniv-form__check">
                        <input type="checkbox" aria-label={t("anniv.leap")} bind:checked={draft.lunarLeap} />
                        <span>{t("anniv.leap")}</span>
                    </label>
                {/if}
                <label class="anniv-form__note"><span>{t("anniv.note")}</span><textarea class="b3-text-field" aria-label={t("anniv.note")} bind:value={draft.note} rows="2" maxlength="500"></textarea></label>
            </div>
            <div class="anniv-form__actions">
                <button type="button" class="b3-button b3-button--cancel" onclick={() => { formOpen = false; editingId = null; }}>{t("cancel")}</button>
                <button type="submit" class="b3-button b3-button--outline" disabled={saving}>{saving ? t("ledger.saving") : t("anniv.save")}</button>
            </div>
        </form>
    {/if}

    <div class="anniv-filters" role="group" aria-label={t("anniv.filter")}>
        <button type="button" class:on={filter === "all"} onclick={() => setFilter("all")}>{t("anniv.all")}</button>
        <button type="button" class:on={filter === "family"} onclick={() => setFilter("family")}>{t("anniv.family")}</button>
        <button type="button" class:on={filter === "friend"} onclick={() => setFilter("friend")}>{t("anniv.friend")}</button>
        <button type="button" class:on={filter === "client"} onclick={() => setFilter("client")}>{t("anniv.client")}</button>
        <span class="anniv-filters__count">{t("anniv.count").replace("${n}", String(filtered.length))}</span>
    </div>

    {#if loading && entries.length === 0}
        <div class="anniv-note">{t("anniv.loading")}</div>
    {:else if groups.length === 0}
        <div class="anniv-empty">
            <UiIcon name="calendar" size={22} />
            <b>{t("anniv.empty")}</b>
            <span>{t("anniv.emptyHint")}</span>
            <button type="button" class="b3-button b3-button--outline" onclick={openCreate}>{t("anniv.add")}</button>
        </div>
    {:else}
        {#each groups as group (group.monthKey)}
            <div class="anniv-month">{monthTitle(group.monthKey)}</div>
            {#each group.items as entry (entry.id)}
                <div
                    class="anniv-row"
                    class:is-muted={entry.muted}
                    tabindex="0"
                    role="button"
                    aria-label={entry.name}
                    onclick={() => openDetail(entry)}
                    onkeydown={(event) => {
                        if (event.target !== event.currentTarget) return;
                        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openDetail(entry); }
                    }}
                >
                    <time datetime={entry.nextDateKey}>
                        <b>{entry.nextDateKey.slice(8, 10)}</b>
                        <span>{t("anniv.monthShort").replace("${m}", String(Number(entry.nextDateKey.slice(5, 7))))}</span>
                    </time>
                    <div class="anniv-row__main">
                        <div class="anniv-row__title">
                            <b>{entry.name}</b>
                            <span class="anniv-tag">{groupLabel(entry.group)}</span>
                            {#if entry.isLunar}<span class="anniv-tag is-lunar">{t("anniv.lunar")}</span>{/if}
                            {#if entry.muted}<span class="anniv-tag is-muted">{t("anniv.muted")}</span>{/if}
                        </div>
                        <div class="anniv-row__sub">{t(entry.titleKey)} · {daysText(entry.daysUntil)} · {sourceLabel(entry)}</div>
                    </div>
                    <div class="anniv-row__side">
                        <span class="anniv-stage {anniversaryStageTone(entry.daysUntil)}">{t(anniversaryStageKey(entry.daysUntil))}</span>
                        <span class="anniv-stages" aria-label={t("anniv.stages")}>
                            {#each [30, 14, 7, 1] as stage (stage)}
                                <button type="button"
                                    class:on={entry.leadStages.includes(stage)}
                                    title={t("anniv.stageToggle").replace("${n}", String(stage))}
                                    onclick={(event) => { event.stopPropagation(); toggleStage(entry, stage); }}>{stage}</button>
                            {/each}
                        </span>
                        <button type="button"
                            class="anniv-mute"
                            class:on={entry.muted}
                            title={entry.muted ? t("anniv.unmute") : t("anniv.mute")}
                            onclick={(event) => { event.stopPropagation(); toggleMute(entry); }}>
                            <UiIcon name="mute" size={12} />
                        </button>
                    </div>
                </div>
            {/each}
        {/each}
    {/if}
</div>

{#if detail}
    <div class="anniv-overlay" role="presentation" onclick={(event) => { if (event.target === event.currentTarget) closeDetail(); }}>
        <div class="anniv-detail" role="dialog" aria-modal="true" aria-labelledby="anniv-detail-title">
            <div class="anniv-detail__head">
                <div>
                    <h2 id="anniv-detail-title">{detail.name}</h2>
                    <p>{t(detail.titleKey)} · {groupLabel(detail.group)}</p>
                </div>
                <button type="button" class="anniv-close" aria-label={t("close")} onclick={closeDetail}>✕</button>
            </div>
            <div class="anniv-detail__date">
                <b>{detail.nextDateKey}</b>
                <span>{daysText(detail.daysUntil)}</span>
                {#if detail.isLunar}<span class="anniv-tag is-lunar">{t("anniv.lunar")}{detail.lunarLeap ? ` · ${t("anniv.leap")}` : ""}</span>{/if}
                {#if detail.yearsCount !== undefined}<span class="anniv-tag">{t("anniv.years").replace("${n}", String(detail.yearsCount))}</span>{/if}
            </div>
            <div class="anniv-detail__stage">
                <span class="anniv-stage {anniversaryStageTone(detail.daysUntil)}">{t(anniversaryStageKey(detail.daysUntil))}</span>
                <span>{t("anniv.stages")}</span>
                <span class="anniv-stages">
                    {#each [30, 14, 7, 1] as stage (stage)}
                        <button type="button" class:on={detail.leadStages.includes(stage)} onclick={() => toggleStage(detail, stage)}>{stage}</button>
                    {/each}
                </span>
                <button type="button" class="anniv-mute" class:on={detail.muted} onclick={() => toggleMute(detail)}>
                    <UiIcon name="mute" size={12} /> {detail.muted ? t("anniv.unmute") : t("anniv.mute")}
                </button>
            </div>
            {#if detail.note}
                <div class="anniv-detail__note">{detail.note}</div>
            {/if}
            <div class="anniv-detail__box">
                <div class="anniv-detail__box-title"><UiIcon name="gift" size={14} /> {t("anniv.giftTitle")}</div>
                {#if detail.source === "contact"}
                    <p>{t("anniv.contactReadonly")}</p>
                    {#if detail.gift?.likes}<p>{t("anniv.giftLikes").replace("${v}", detail.gift.likes)}</p>{/if}
                    {#if detail.gift?.sizes}<p>{t("anniv.giftSizes").replace("${v}", detail.gift.sizes)}</p>{/if}
                    {#if detail.gift?.avoid}<p>{t("anniv.giftAvoid").replace("${v}", detail.gift.avoid)}</p>{/if}
                    <p class="anniv-muted-text">{t("anniv.giftLater")}</p>
                {:else if detail.source === "family"}
                    <p>{t("anniv.familyNote")}</p>
                {:else}
                    <p>{t("anniv.memberGiftLater")}</p>
                {/if}
            </div>
            {#if isFamily(detail)}
                <div class="anniv-detail__actions">
                    <button type="button" class="b3-button b3-button--outline" onclick={() => openEdit(detail)}>{t("anniv.edit")}</button>
                    <button type="button" class="b3-button b3-button--cancel" onclick={() => removeFamily(detail)}>{t("anniv.delete")}</button>
                </div>
            {/if}
            <div class="anniv-detail__foot">{t("anniv.detailFoot")}</div>
        </div>
    </div>
{/if}

<style>
    .anniv-hub { min-width: 0; }
    .anniv-hub__top { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
    .anniv-back { border: 0; background: transparent; color: var(--lv-tx-3, #8b857a); font-size: 12px; cursor: pointer; padding: 4px 0; display: inline-flex; align-items: center; gap: 4px; }
    .anniv-back:hover { color: var(--lv-brand, #3f6b5a); }
    .anniv-add { white-space: nowrap; }
    .anniv-hub__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
    .anniv-hub__head h1 { margin: 0; font-size: 20px; font-weight: 650; color: var(--lv-tx, #25241f); }
    .anniv-hub__head p { margin: 2px 0 0; font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-switches { display: flex; gap: 12px; flex-wrap: wrap; align-items: flex-start; }
    .anniv-switch { display: flex; align-items: flex-start; gap: 6px; cursor: pointer; max-width: 250px; }
    .anniv-switch input { margin: 3px 0 0; accent-color: var(--lv-brand, #3f6b5a); }
    .anniv-switch span { display: flex; flex-direction: column; gap: 1px; }
    .anniv-switch b { font-size: 12px; font-weight: 600; color: var(--lv-tx, #25241f); }
    .anniv-switch small { font-size: 12px; color: var(--lv-tx-3, #8b857a); line-height: 1.4; }
    .anniv-migrate-note { margin-top: 8px; line-height: 1.5; }
    .anniv-note { margin: 10px 0; padding: 8px 10px; border: 1px solid var(--lv-line, #e5e1d8); border-radius: 8px; background: var(--lv-surface-2, #f7f3eb); font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-form { margin: 12px 0; padding: 13px; border: 1px solid var(--lv-line, #e5e1d8); border-radius: 12px; background: var(--lv-surface-2, #f7f3eb); }
    .anniv-form__head { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; font-size: 13px; }
    .anniv-form__grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
    .anniv-form label { display: flex; flex-direction: column; gap: 3px; min-width: 0; font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-form input, .anniv-form select, .anniv-form textarea { width: 100%; min-width: 0; }
    .anniv-form__date small { font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-form__check { flex-direction: row !important; align-items: center; gap: 5px !important; padding-top: 18px; }
    .anniv-form__note { grid-column: span 2; }
    .anniv-form__actions { display: flex; justify-content: flex-end; gap: 8px; margin-top: 10px; }
    .anniv-filters { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; margin: 14px 0 8px; }
    .anniv-filters button { border: 1px solid var(--lv-line, #e5e1d8); background: var(--lv-surface, #fff); color: var(--lv-tx-3, #8b857a); border-radius: 999px; padding: 4px 9px; font-size: 12px; cursor: pointer; }
    .anniv-filters button:hover { color: var(--lv-tx, #25241f); }
    .anniv-filters button.on { color: var(--lv-brand, #3f6b5a); border-color: var(--lv-brand, #3f6b5a); background: var(--lv-brand-soft, #e8f0ea); font-weight: 600; }
    .anniv-filters__count { margin-left: auto; font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-month { margin: 14px 0 6px; font-size: 12px; color: var(--lv-tx-3, #8b857a); letter-spacing: .06em; }
    .anniv-row {
        display: grid; grid-template-columns: 46px minmax(0, 1fr) auto; gap: 10px; align-items: center;
        padding: 9px 11px; margin-bottom: 6px; border: 1px solid var(--lv-line, #e5e1d8); border-radius: 10px;
        background: var(--lv-surface, #fff); cursor: pointer; min-width: 0;
    }
    .anniv-row:hover { border-color: var(--lv-brand, #3f6b5a); background: var(--lv-surface-2, #f7f3eb); }
    .anniv-row.is-muted { opacity: .68; }
    .anniv-row time { text-align: center; line-height: 1.12; }
    .anniv-row time b { display: block; font-size: 18px; font-weight: 650; color: var(--lv-tx, #25241f); }
    .anniv-row time span { font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-row__main { min-width: 0; }
    .anniv-row__title { display: flex; align-items: center; gap: 5px; flex-wrap: wrap; }
    .anniv-row__title b { font-size: 13px; font-weight: 600; color: var(--lv-tx, #25241f); }
    .anniv-row__sub { margin-top: 1px; font-size: 12px; color: var(--lv-tx-3, #8b857a); overflow-wrap: anywhere; }
    .anniv-row__side { display: flex; align-items: center; justify-content: flex-end; gap: 6px; flex-wrap: wrap; }
    .anniv-tag { font-size: 12px; padding: 1px 5px; border-radius: 999px; color: var(--lv-tx-3, #8b857a); background: var(--lv-surface-2, #f7f3eb); border: 1px solid var(--lv-line, #e5e1d8); }
    .anniv-tag.is-lunar { color: var(--lv-warn, #a96b25); background: var(--lv-warn-soft, #fbf0df); border-color: transparent; }
    .anniv-tag.is-muted { color: var(--lv-tx-3, #8b857a); }
    .anniv-stage { display: inline-flex; align-items: center; gap: 4px; padding: 2px 6px; border-radius: 999px; font-size: 12px; white-space: nowrap; }
    .anniv-stage::before { content: ""; width: 5px; height: 5px; border-radius: 50%; background: currentColor; }
    .anniv-stage.urgent { color: var(--lv-danger, #a95141); background: var(--lv-danger-soft, #f8e9e5); }
    .anniv-stage.soon { color: var(--lv-warn, #a96b25); background: var(--lv-warn-soft, #fbf0df); }
    .anniv-stage.mid { color: var(--lv-info, #4f6f8f); background: var(--lv-info-soft, #eaf0f6); }
    .anniv-stage.early, .anniv-stage.done { color: var(--lv-brand, #3f6b5a); background: var(--lv-brand-soft, #e8f0ea); }
    .anniv-stages { display: inline-flex; gap: 2px; }
    .anniv-stages button { border: 1px solid var(--lv-line, #e5e1d8); background: var(--lv-surface, #fff); color: var(--lv-tx-3, #8b857a); border-radius: 5px; padding: 1px 5px; font-size: 12px; cursor: pointer; }
    .anniv-stages button.on { color: var(--lv-brand, #3f6b5a); border-color: var(--lv-brand, #3f6b5a); background: var(--lv-brand-soft, #e8f0ea); }
    .anniv-mute { border: 1px solid var(--lv-line, #e5e1d8); background: var(--lv-surface, #fff); color: var(--lv-tx-3, #8b857a); border-radius: 5px; padding: 2px 5px; cursor: pointer; display: inline-flex; align-items: center; gap: 3px; font-size: 12px; }
    .anniv-mute.on { color: var(--lv-warn, #a96b25); border-color: var(--lv-warn, #a96b25); background: var(--lv-warn-soft, #fbf0df); }
    .anniv-empty { display: flex; flex-direction: column; align-items: center; gap: 5px; padding: 30px 10px; color: var(--lv-tx-3, #8b857a); text-align: center; }
    .anniv-empty b { color: var(--lv-tx, #25241f); font-size: 13px; }
    .anniv-empty span { font-size: 12px; }
    .anniv-overlay { position: fixed; inset: 0; z-index: var(--lv-z-drawer, 260); background: var(--lv-overlay-scrim, rgba(20, 20, 18, .34)); display: flex; justify-content: flex-end; }
    .anniv-detail { width: min(420px, 100vw); height: 100%; overflow-y: auto; background: var(--lv-surface, #fff); border-left: 1px solid var(--lv-line, #e5e1d8); padding: 18px; box-shadow: -10px 0 30px var(--lv-overlay-shadow, rgba(20, 20, 18, .16)); }
    .anniv-detail__head { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
    .anniv-detail__head h2 { margin: 0; font-size: 17px; color: var(--lv-tx, #25241f); }
    .anniv-detail__head p { margin: 2px 0 0; font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-close { border: 1px solid var(--lv-line, #e5e1d8); background: var(--lv-surface, #fff); color: var(--lv-tx-3, #8b857a); width: 28px; height: 28px; border-radius: 7px; cursor: pointer; flex: none; }
    .anniv-detail__date { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; margin: 13px 0; padding: 9px 10px; border: 1px solid var(--lv-line, #e5e1d8); border-radius: 9px; background: var(--lv-surface-2, #f7f3eb); font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-detail__date b { color: var(--lv-tx, #25241f); }
    .anniv-detail__stage { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-detail__note { margin: 12px 0; font-size: 12px; color: var(--lv-tx, #25241f); overflow-wrap: anywhere; }
    .anniv-detail__box { margin: 14px 0; padding: 11px 12px; border: 1px solid var(--lv-line, #e5e1d8); border-radius: 10px; background: var(--lv-surface-2, #f7f3eb); font-size: 12px; color: var(--lv-tx-3, #8b857a); }
    .anniv-detail__box-title { display: flex; align-items: center; gap: 5px; color: var(--lv-tx, #25241f); font-weight: 600; margin-bottom: 4px; }
    .anniv-detail__box p { margin: 3px 0; }
    .anniv-muted-text { color: var(--lv-tx-3, #8b857a); font-size: 12px; }
    .anniv-detail__actions { display: flex; gap: 8px; margin-top: 14px; }
    .anniv-detail__foot { margin-top: 16px; padding-top: 10px; border-top: 1px solid var(--lv-line, #e5e1d8); color: var(--lv-tx-3, #8b857a); font-size: 12px; line-height: 1.5; }
    @media (max-width: 900px) {
        .anniv-form__grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .anniv-form__note { grid-column: span 2; }
    }
    @media (max-width: 680px) {
        .anniv-hub__head { flex-direction: column; }
        .anniv-switches { gap: 8px; }
        .anniv-form__grid { grid-template-columns: 1fr; }
        .anniv-form__note { grid-column: auto; }
        .anniv-row { grid-template-columns: 42px minmax(0, 1fr); }
        .anniv-row__side { grid-column: 2; justify-content: flex-start; padding-top: 2px; }
        /* 390：详情抽屉固定在视口时避开思源手机顶栏；z-index 已高于面板内悬浮工具条。 */
        .anniv-overlay { box-sizing: border-box; padding-top: calc(48px + env(safe-area-inset-top, 0px)); }
        .anniv-detail { width: 100vw; border-left: 0; padding: 15px; height: 100%; }
        .anniv-filters__count { width: 100%; margin-left: 0; }
    }
    /* 窄屏与粗指针：可点元素统一 44px 触控地板（桌面基础规则保持紧凑，不撑大）。 */
    @media (max-width: 680px), (pointer: coarse) {
        .anniv-back, .anniv-add { min-height: 44px; min-width: 44px; }
        .anniv-back { padding: 0 6px; }
        .anniv-add { padding-left: 14px; padding-right: 14px; }
        .anniv-switch { min-height: 44px; align-items: center; }
        .anniv-switch input { margin: 0; flex: none; }
        .anniv-filters button { min-height: 44px; padding: 0 14px; display: inline-flex; align-items: center; justify-content: center; }
        .anniv-row { min-height: 44px; }
        .anniv-row__side { gap: 6px 8px; }
        .anniv-stages { gap: 4px; }
        .anniv-stages button { min-width: 44px; min-height: 44px; padding: 0 6px; display: inline-flex; align-items: center; justify-content: center; }
        .anniv-mute { min-width: 44px; min-height: 44px; padding: 0 8px; justify-content: center; }
        .anniv-close { width: 44px; height: 44px; min-width: 44px; min-height: 44px; font-size: 16px; }
        .anniv-form__check { min-height: 44px; padding-top: 0; }
        .anniv-form input:not([type="checkbox"]), .anniv-form select, .anniv-form textarea { min-height: 44px; }
        .anniv-form .b3-button, .anniv-empty .b3-button, .anniv-detail__actions .b3-button { min-height: 44px; min-width: 44px; }
        .anniv-detail__actions { flex-wrap: wrap; }
    }
</style>


