<script lang="ts">
    import { BUILT_IN_MODULES, getModule } from "@/core/modules";
    import { fetchSyncPost } from "siyuan";
    import { isReadyEntityModule } from "@/core/entity-doc-binding";
    import {
        computeExperimentalModules,
        computeLibraryGroups,
        isLedgerPinned,
        resolvePinnedLedgers,
        toggleModuleEnabled,
        togglePinnedLedger,
    } from "@/core/navigation-prefs";
    import { createDefaultGuestConfig, filterGuestVisibleModules } from "@/core/guest-mode";
    import { saveSettings } from "@/core/settings";
    import { homeNotify as showMessage } from "@/libs/notice";
    import type { HomePluginLike } from "@/types/plugin";
    import type { ModuleGroupId } from "@/types";
    import UiIcon from "@/ui/icon.svelte";
    import { moduleUiIcon } from "@/ui/icons";

    let {
        plugin,
        t,
        version,
        onGoto,
    }: {
        plugin: HomePluginLike;
        t: (k: string) => string;
        version?: number;
        onGoto?: (s: any) => void;
    } = $props();

    let searchQuery = $state("");
    let libFilter = $state<"all" | "enabled" | "disabled">("all");
    let busyModuleId = $state<string | null>(null);
    let starterBusy = $state(false);
    // 2026-12-29 冻结口径（msg#22728）：13 个 planned 规划模块不新增功能，默认折叠在「更多 / 实验台账」区
    let showExperimental = $state(false);
    const STARTER_CORE_MODULES = ["certs", "assets-real", "health", "medicine", "house", "shopping"] as const;
    let expandedGroups = $state<Record<ModuleGroupId, boolean>>({
        people: true,
        assets: true,
        living: true,
        kids: false,
        travel: false,
        media: false,
    });

    const missingStarterModules = $derived(
        STARTER_CORE_MODULES.filter((id) => !enabledModules.includes(id)),
    );

    async function enableStarterCombo() {
        if (isGuest) {
            showMessage(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        if (starterBusy || missingStarterModules.length === 0) return;
        starterBusy = true;
        const prev = [...(plugin.settings.enabledModules ?? [])];
        plugin.settings.enabledModules = [...new Set([...prev, ...STARTER_CORE_MODULES])];
        try {
            await saveSettings(plugin as any, plugin.settings);
            await plugin.ensureCoreLedgers?.().catch(() => undefined);
            await plugin.refreshHub?.(undefined, true).catch(() => undefined);
            plugin.emitHubChanged?.();
            showMessage(t("lib.starterApplied"), 2600, "info");
        } catch (err) {
            plugin.settings.enabledModules = prev;
            showMessage(t("settings.saveFailed") + ` (${err instanceof Error ? err.message : String(err)})`, 5000, "error");
        } finally {
            starterBusy = false;
        }
    }

    const isGuest = $derived.by(() => {
        void version;
        return Boolean(plugin.runtime?.guestModeActive);
    });

    const enabledModules = $derived.by(() => {
        void version;
        const base = plugin.settings?.enabledModules ?? [];
        return isGuest ? filterGuestVisibleModules(base, createDefaultGuestConfig(true)) : base;
    });

    const pinnedIds = $derived.by(() => {
        void version;
        return resolvePinnedLedgers(plugin.settings, enabledModules);
    });

    const groups = $derived.by(() => {
        void version;
        return computeLibraryGroups({
            enabledModules,
            query: searchQuery,
            filter: libFilter,
            excludeDisabledPlanned: !searchQuery.trim(),
            t,
        });
    });

    const experimentalModules = $derived.by(() => {
        void version;
        return computeExperimentalModules({
            enabledModules,
            query: searchQuery,
            filter: libFilter,
            t,
        });
    });

    // T-P2-05：snippets 退场后的只读轻入口（仅直读历史 AV，不写设置/数据）
    let legacyArchiveText = $state("");
    const legacySnippetRef = $derived((plugin.settings as any)?.dbRefs?.snippets);
    async function loadLegacyArchive() {
        const avId = legacySnippetRef?.avId;
        if (!avId || legacyArchiveText) return;
        try {
            const res = await fetchSyncPost("/api/av/renderAttributeView", { id: avId, page: 1, pageSize: 200 });
            const view = (res as any)?.data?.view;
            const cols: any[] = view.columns ?? [];
            const rows: any[] = view.rows ?? [];
            const ref = legacySnippetRef.columns ?? {};
            const read = (row: any, key: string) => {
                const i = cols.findIndex((c: any) => c?.id === (ref[key] || key));
                const v = row?.cells?.[i]?.value ?? row?.cells?.[i] ?? {};
                return (v?.text?.content ?? v?.block?.content ?? "") + "";
            };
            legacyArchiveText = rows.map((row: any) => {
                const name = read(row, "name");
                const content = read(row, "content");
                return name || content ? `${name || t("lib.legacySnippetsUntitled")}：${content || "—"}` : "";
            }).join("\n") || t("lib.legacySnippetsEmpty");
        } catch {
            legacyArchiveText = t("lib.legacySnippetsError");
        }
    }
    function toggleGroup(gid: ModuleGroupId) {
        expandedGroups = { ...expandedGroups, [gid]: !expandedGroups[gid] };
    }

    async function handleTogglePin(moduleId: string) {
        if (isGuest) {
            showMessage(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        const prev = plugin.settings.pinnedLedgers ? [...plugin.settings.pinnedLedgers] : undefined;
        togglePinnedLedger(plugin.settings, moduleId);
        try {
            await saveSettings(plugin as any, plugin.settings);
            plugin.emitHubChanged?.();
        } catch (err) {
            plugin.settings.pinnedLedgers = prev;
            showMessage(t("settings.saveFailed") + ` (${err instanceof Error ? err.message : String(err)})`, 5000, "error");
        }
    }

    async function handleToggleEnable(moduleId: string) {
        if (isGuest) {
            showMessage(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        const mod = getModule(moduleId);
        if (!mod || mod.alwaysOn || busyModuleId) return;

        const prevEnabled = [...(plugin.settings.enabledModules ?? [])];
        const prevPinned = plugin.settings.pinnedLedgers ? [...plugin.settings.pinnedLedgers] : undefined;
        const { enabled, changed } = toggleModuleEnabled(plugin.settings, moduleId);
        if (!changed) return;

        busyModuleId = moduleId;
        try {
            await saveSettings(plugin as any, plugin.settings);
            if (enabled) {
                try {
                    if (!plugin.settings.dbRefs?.[moduleId]?.avId && typeof plugin.repairModule === "function") {
                        await plugin.repairModule(moduleId);
                    } else {
                        await plugin.ensureCoreLedgers?.();
                    }
                } catch (provisionErr) {
                    plugin.settings.enabledModules = prevEnabled;
                    plugin.settings.pinnedLedgers = prevPinned;
                    await saveSettings(plugin as any, plugin.settings).catch(() => undefined);
                    showMessage(
                        t("ledger.rebuildFailed").replace("${msg}", provisionErr instanceof Error ? provisionErr.message : String(provisionErr)),
                        5000,
                        "error",
                    );
                    return;
                }
            }
            await plugin.refreshHub?.(undefined, true).catch(() => undefined);
            plugin.emitHubChanged?.();
            const name = t(`module.${moduleId}`);
            showMessage(
                t(enabled ? "lib.enabledToast" : "lib.disabledToast").replace("${name}", name),
                2600,
                "info",
            );
        } catch (err) {
            plugin.settings.enabledModules = prevEnabled;
            plugin.settings.pinnedLedgers = prevPinned;
            showMessage(t("settings.saveFailed") + ` (${err instanceof Error ? err.message : String(err)})`, 5000, "error");
        } finally {
            busyModuleId = null;
        }
    }

    function openModule(moduleId: string) {
        if (moduleId === "members") {
            onGoto?.("members");
            return;
        }
        plugin.setActiveLedger(moduleId);
        onGoto?.("ledger");
    }
</script>

<div class="lv-lib-head">
    <div>
        <h1>{t("lib.title")}</h1>
        <p>{t("lib.subtitle").replace("${total}", String(BUILT_IN_MODULES.length))}</p>
    </div>
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="lv-pill-badge lv-pill-badge--accent">
            {t("lib.summaryBadge")
                .replace("${on}", String(enabledModules.length))
                .replace("${total}", String(BUILT_IN_MODULES.length))
                .replace("${pin}", String(pinnedIds.length))}
        </span>
        <button type="button" class="lv-btn ghost sm" onclick={() => onGoto?.("reminders")}>
            <UiIcon name="bell" size={14} /> <span>{t("nav.allReminders")}</span>
        </button>
        <button type="button" class="lv-btn ghost sm" onclick={() => onGoto?.("members")}>
            <UiIcon name="users" size={14} /> <span>{t("tab.members")}</span>
        </button>
    </div>
</div>

<section class="lv-pinned-strip" aria-label={t("lib.pinnedHead")}>
    <div class="lv-pinned-strip__head">
        <b>{t("lib.pinnedHead")}</b>
        <span>{t("lib.pinnedHint")}</span>
    </div>
    <div class="lv-pinned-chips">
        {#if pinnedIds.length === 0}
            <span class="lv-caption">{t("lib.pinnedEmpty")}</span>
        {:else}
            {#each pinnedIds as pid (pid)}
                <span class="lv-pin-chip">
                    <UiIcon name={moduleUiIcon(pid)} size={13} />
                    <span>{t(`module.${pid}`)}</span>
                    <button
                        type="button"
                        aria-label={`${t("lib.unpin")} ${t(`module.${pid}`)}`}
                        title={t("lib.unpin")}
                        disabled={isGuest}
                        onclick={() => void handleTogglePin(pid)}
                    >
                        <UiIcon name="close" size={12} />
                    </button>
                </span>
            {/each}
        {/if}
    </div>
</section>

<section class="lv-pinned-strip lv-starter-strip" aria-label={t("lib.starterHead")}>
    <div class="lv-pinned-strip__head">
        <div>
            <b>{t("lib.starterHead")}</b>
            <span style="margin-left:8px;">{t("lib.starterHint")}</span>
        </div>
        {#if missingStarterModules.length > 0}
            <button type="button" class="lv-btn sm" disabled={isGuest || starterBusy} aria-busy={starterBusy} onclick={() => void enableStarterCombo()}>
                {starterBusy ? t("ledger.saving") : t("lib.starterApplyBtn")}
            </button>
        {:else}
            <span class="lv-badge green">{t("lib.starterReady")}</span>
        {/if}
    </div>
    <div class="lv-pinned-chips">
        {#each STARTER_CORE_MODULES as sid (sid)}
            {@const on = enabledModules.includes(sid)}
            <span class="lv-badge {on ? 'blue' : 'gray'}">
                <UiIcon name={moduleUiIcon(sid)} size={12} /> {t(`module.${sid}`)}
            </span>
        {/each}
    </div>
</section>

{#if legacySnippetRef?.avId}
    <details data-legacy-snippets="readonly" ontoggle={(e) => { if (e.currentTarget.open) void loadLegacyArchive(); }}>
        <summary>{t("lib.legacySnippetsTitle")}</summary>
        <pre style="white-space:pre-wrap;">{legacyArchiveText}</pre>
    </details>
{/if}
<div class="lv-lib-toolbar">
    <label class="lv-search-field">
        <UiIcon name="search" size={14} />
        <input
            type="search"
            bind:value={searchQuery}
            placeholder={t("lib.searchPlaceholder")}
            aria-label={t("lib.searchPlaceholder")}
        />
    </label>
    <div class="lv-seg" role="group" aria-label={t("filter")}>
        <button type="button" class="lv-seg-btn" class:on={libFilter === "all"} onclick={() => (libFilter = "all")}>
            {t("lib.filterAll").replace("${total}", String(BUILT_IN_MODULES.length))}
        </button>
        <button type="button" class="lv-seg-btn" class:on={libFilter === "enabled"} onclick={() => (libFilter = "enabled")}>
            {t("lib.filterEnabled")}
        </button>
        <button type="button" class="lv-seg-btn" class:on={libFilter === "disabled"} onclick={() => (libFilter = "disabled")}>
            {t("lib.filterDisabled")}
        </button>
    </div>
</div>

<div class="lv-lib-groups">
    {#if groups.length === 0}
        <div class="lv-lib-group" style="padding:22px;text-align:center;color:var(--lv-tx-3);font-size:13px;">
            {t("lib.emptySearch")}
        </div>
    {:else}
        {#each groups as grp (grp.groupId)}
            {@const isOpen = Boolean(searchQuery.trim() || libFilter !== "all" || expandedGroups[grp.groupId])}
            <section class="lv-lib-group" aria-label={t(`group.${grp.groupId}`)}>
                <button
                    type="button"
                    class="lv-lib-group__head"
                    class:is-collapsed={!isOpen}
                    aria-expanded={isOpen}
                    onclick={() => toggleGroup(grp.groupId)}
                >
                    <span class="lv-lib-group__left">
                        <b>{t(`group.${grp.groupId}`)}</b>
                        <span>
                            {t("lib.groupSummary")
                                .replace("${desc}", t(`group.${grp.groupId}.desc`))
                                .replace("${on}", String(grp.enabledCount))
                                .replace("${total}", String(grp.totalCount))}
                        </span>
                    </span>
                    <span class="lv-caption lv-lib-group__toggle" style="display:inline-flex;align-items:center;gap:4px;white-space:nowrap;flex-shrink:0;">
                        <span>{isOpen ? t("lib.collapse") : t("lib.expand")}</span>
                        <UiIcon name={isOpen ? "chevronUp" : "chevronDown"} size={12} />
                    </span>
                </button>
                {#if isOpen}
                    <div class="lv-lib-group-body">
                        {#each grp.modules as mod (mod.id)}
                            {@const enabled = enabledModules.includes(mod.id)}
                            {@const pinned = enabled && !mod.alwaysOn && isLedgerPinned(plugin.settings, mod.id, enabledModules)}
                            <div class="lv-lib-mod-row">
                                <div class="lv-lib-mod-info">
                                    <span class="lv-pinned-ic" aria-hidden="true">
                                        <UiIcon name={moduleUiIcon(mod.id)} size={15} />
                                    </span>
                                    <div class="lv-lib-mod-text">
                                        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                            <b>{t(`module.${mod.id}`)}</b>
                                            <span
                                                class="lv-badge {mod.devStatus === 'ready' ? 'blue' : 'gray'} lv-badge--xs"
                                                title={mod.devStatus === "ready" ? undefined : t("lib.lightCapabilityHint")}
                                            >
                                                {mod.devStatus === "ready" ? t("lib.tierCore") : t("lib.tierLight")}
                                            </span>
                                            {#if isReadyEntityModule(mod.id)}
                                                <span class="lv-badge green lv-badge--xs" title={t("lib.oneDocPerItemHint")}>
                                                    {t("lib.oneDocPerItemBadge")}
                                                </span>
                                            {:else}
                                                <span class="lv-lib-mod-cap" title={t("lib.lightCapabilityHint")}>
                                                    {t("lib.lightCapabilityShort")}
                                                </span>
                                            {/if}
                                        </div>
                                        <small>{t(`module.${mod.id}.desc`)}</small>
                                    </div>
                                </div>
                                <div class="lv-lib-mod-ctrl">
                                    {#if enabled}
                                        <button
                                            type="button"
                                            class="lv-btn ghost sm lv-lib-open-btn"
                                            onclick={() => openModule(mod.id)}
                                        >
                                            {t("lib.openLedger")}
                                        </button>
                                    {/if}
                                    {#if enabled && !mod.alwaysOn}
                                        <button
                                            type="button"
                                            class="lv-pin-btn"
                                            class:on={pinned}
                                            disabled={isGuest}
                                            onclick={() => void handleTogglePin(mod.id)}
                                        >
                                            {pinned ? t("lib.pinned") : t("lib.pin")}
                                        </button>
                                    {/if}
                                    {#if mod.alwaysOn}
                                        <span class="lv-pill-badge">{t("lib.alwaysOnBadge")}</span>
                                    {:else}
                                        <button
                                            type="button"
                                            class="lv-switch-btn"
                                            class:on={enabled}
                                            role="switch"
                                            aria-checked={enabled}
                                            aria-label={t("lib.toggleEnableLabel").replace("${name}", t(`module.${mod.id}`))}
                                            disabled={isGuest || busyModuleId === mod.id}
                                            aria-busy={busyModuleId === mod.id}
                                            onclick={() => void handleToggleEnable(mod.id)}
                                        ></button>
                                    {/if}
                                </div>
                            </div>
                        {/each}
                    </div>
                {/if}
            </section>
        {/each}
    {/if}
    {#if !searchQuery.trim() && experimentalModules.length > 0}
        <section class="lv-lib-experimental" aria-label={t("lib.experimentalHead")} data-planned-frozen="true" data-planned-count={experimentalModules.length}>
            <button
                type="button"
                class="lv-lib-experimental__toggle"
                data-toggle-experimental
                aria-expanded={showExperimental}
                onclick={() => { showExperimental = !showExperimental; }}
            >
                <span class="lv-lib-experimental__meta">
                    <b>{t("lib.experimentalHead")}</b>
                    <small>{t("lib.experimentalHint")}</small>
                </span>
                <span class="lv-lib-experimental__ctrl">
                    <span class="lv-badge gray">{t("lib.experimentalCount").replace("${n}", String(experimentalModules.length))}</span>
                    <span class="lv-caption">{showExperimental ? t("lib.collapse") : t("lib.expand")}</span>
                    <UiIcon name={showExperimental ? "chevronUp" : "chevronDown"} size={14} />
                </span>
            </button>
            {#if showExperimental}
                <div class="lv-lib-group-body">
                    {#each experimentalModules as mod (mod.id)}
                        {@const enabled = enabledModules.includes(mod.id)}
                        <div class="lv-lib-mod-row">
                            <div class="lv-lib-mod-info">
                                <span class="lv-pinned-ic" aria-hidden="true">
                                    <UiIcon name={moduleUiIcon(mod.id)} size={15} />
                                </span>
                                <div class="lv-lib-mod-text">
                                    <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                        <b>{t(`module.${mod.id}`)}</b>
                                        <span class="lv-badge gray lv-badge--xs" title={t("lib.lightCapabilityHint")}>{t("lib.tierLight")}</span>
                                        <span class="lv-lib-mod-cap" title={t("lib.lightCapabilityHint")}>{t("lib.lightCapabilityShort")}</span>
                                    </div>
                                    <small>{t(`module.${mod.id}.desc`)}</small>
                                </div>
                            </div>
                            <div class="lv-lib-mod-ctrl">
                                <button
                                    type="button"
                                    class="lv-switch-btn"
                                    class:on={enabled}
                                    role="switch"
                                    aria-checked={enabled}
                                    aria-label={t("lib.toggleEnableLabel").replace("${name}", t(`module.${mod.id}`))}
                                    disabled={isGuest || busyModuleId === mod.id}
                                    aria-busy={busyModuleId === mod.id}
                                    onclick={() => void handleToggleEnable(mod.id)}
                                ></button>
                            </div>
                        </div>
                    {/each}
                </div>
            {/if}
        </section>
    {/if}
</div>
