<script lang="ts">
    import { showMessage } from "@/libs/notice";
    import { notifyUndo } from "@/core/undo-action";
    import { MODULE_GROUPS, modulesByGroup, BUILT_IN_MODULES } from "@/core/modules";
    import UiIcon from "@/ui/icon.svelte";
    import type { FamilyMember, ModuleGroupId } from "@/types";

    let {
        draftEnabled = $bindable(),
        draftMembers,
        t,
    }: {
        draftEnabled: string[];
        draftMembers: FamilyMember[];
        t: (k: string) => string;
    } = $props();

    let moduleGroup: ModuleGroupId = $state("people");
    let moduleSearch = $state("");
    let showExperimental = $state(false);

    const enabledIds = $derived(new Set(draftEnabled));
    const currentModules = $derived(
        moduleSearch.trim()
            ? BUILT_IN_MODULES.filter((m) => !m.retired && (t(`module.${m.id}`) + m.id).toLowerCase().includes(moduleSearch.trim().toLowerCase()))
            : modulesByGroup(moduleGroup).filter((m) => !m.retired && (m.devStatus !== "planned" || enabledIds.has(m.id)))
    );
    const experimentalModules = $derived(
        moduleSearch.trim()
            ? []
            : modulesByGroup(moduleGroup).filter((m) => !m.retired && m.devStatus === "planned" && !enabledIds.has(m.id))
    );

    function toggleModule(id: string, alwaysOn?: boolean, input?: HTMLInputElement) {
        if (alwaysOn) {
            // 常驻模块不可关：回写视觉状态，避免浏览器已把 checkbox 切走却无 draft 变化
            if (input) input.checked = enabledIds.has(id);
            return;
        }
        if (enabledIds.has(id)) {
            const index = draftEnabled.indexOf(id);
            if (index < 0) return;
            draftEnabled = draftEnabled.filter((x) => x !== id);
            if (input) input.checked = false;
            notifyUndo({
                t,
                message: t("settings.moduleDisabled").replace("${name}", t(`module.${id}`)),
                onUndo: () => {
                    const next = [...draftEnabled];
                    next.splice(Math.min(index, next.length), 0, id);
                    draftEnabled = next;
                    if (input) input.checked = true;
                },
            });
        } else {
            draftEnabled = [...draftEnabled, id];
            if (input) input.checked = true;
            const mod = modulesByGroup("kids").find((m) => m.id === id);
            if (mod?.suggestRoles?.length) {
                const has = draftMembers.some((m) => mod.suggestRoles!.includes(m.role));
                if (!has) showMessage(t("members.suggestOn"), 3200, "info");
            }
        }
    }
</script>

<div class="lv-settings__pane-header">
    <div class="lv-settings__pane-title">{t("tabModules")}</div>
    <div class="lv-set-search-wrap">
        <input
            class="b3-text-field lv-set-search-input"
            type="search"
            placeholder={t("dash.moduleSearch")}
            aria-label={t("dash.moduleSearch")}
            bind:value={moduleSearch}
        />
        {#if moduleSearch}
            <button
                type="button"
                class="b3-button b3-button--text lv-set-search-clear"
                aria-label={t("clear")}
                onclick={() => { moduleSearch = ""; }}
            ><UiIcon name="close" size={12} /></button>
        {/if}
    </div>
</div>

{#if !moduleSearch.trim()}
    <nav class="lv-settings__subnav" aria-label={t("settings.moduleCategory")}>
        {#each MODULE_GROUPS as gid (gid)}
            <button
                type="button"
                class="lv-setnav__item {moduleGroup === gid ? 'on' : ''}"
                aria-current={moduleGroup === gid ? 'true' : undefined}
                onclick={() => (moduleGroup = gid)}
            >{t(`group.${gid}`)}</button>
        {/each}
    </nav>
{/if}

<div class="lv-settings__scroll" aria-label={moduleSearch.trim() ? t("dash.moduleSearch") : t(`group.${moduleGroup}`)}>
    <div class="lv-card lv-setcard lv-setcard--hint">{t("settings.modulesHint")}</div>
    <div class="lv-card lv-setcard">
        <div class="lv-setcard__title">{moduleSearch.trim() ? `${t("dash.moduleSearch")} · ${currentModules.length}` : t(`group.${moduleGroup}`)}</div>
        {#if currentModules.length === 0}
            <div class="lv-caption lv-tx-muted lv-dialog-empty">{t("ledger.searchEmpty")}</div>
        {:else}
            {#each currentModules as mod (mod.id)}
                <div class="fn__flex lv-settings__row lv-settings__row--toggle">
                    <input
                        type="checkbox"
                        class="b3-switch"
                        aria-label={t(`module.${mod.id}`)}
                        checked={enabledIds.has(mod.id)}
                        disabled={mod.alwaysOn}
                        onchange={(e) => toggleModule(mod.id, mod.alwaysOn, e.currentTarget as HTMLInputElement)}
                    />
                    <div class="fn__flex-1 fn__flex-column">
                        <span>
                            {t(`module.${mod.id}`)}
                            {#if mod.alwaysOn}
                                <span class="lv-badge gray">{t("lib.alwaysOnBadge")}</span>
                            {:else if enabledIds.has(mod.id)}
                                <span class="lv-badge green">{t("ready")}</span>
                            {:else}
                                <span class="lv-badge gray">{t("planned")}</span>
                            {/if}
                        </span>
                        <span class="b3-card__info-meta">{t(`module.${mod.id}.desc`)}</span>
                        {#if mod.suggestRoles?.length && !enabledIds.has(mod.id)}
                            <span class="ft__smaller ft__on-surface">
                                {t("settings.suggestRoles")}
                                {mod.suggestRoles.map((r) => t(`role.${r}`)).join(" / ")}
                            </span>
                        {/if}
                    </div>
                </div>
            {/each}
        {/if}
        {#if experimentalModules.length > 0}
            <div class="lv-lib-experimental">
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
                        <UiIcon name={showExperimental ? "chevronUp" : "chevronDown"} size={14} />
                    </span>
                </button>
                {#if showExperimental}
                    {#each experimentalModules as mod (mod.id)}
                        <div class="fn__flex lv-settings__row lv-settings__row--toggle">
                            <input
                                type="checkbox"
                                class="b3-switch"
                                aria-label={t(`module.${mod.id}`)}
                                checked={enabledIds.has(mod.id)}
                                disabled={mod.alwaysOn}
                                onchange={(e) => toggleModule(mod.id, mod.alwaysOn, e.currentTarget as HTMLInputElement)}
                            />
                            <div class="fn__flex-1 fn__flex-column">
                                <span>
                                    {t(`module.${mod.id}`)}
                                    <span class="lv-badge gray">{t("planned")}</span>
                                </span>
                                <span class="b3-card__info-meta">{t(`module.${mod.id}.desc`)}</span>
                                {#if mod.suggestRoles?.length && !enabledIds.has(mod.id)}
                                    <span class="ft__smaller ft__on-surface">
                                        {t("settings.suggestRoles")}
                                        {mod.suggestRoles.map((r) => t(`role.${r}`)).join(" / ")}
                                    </span>
                                {/if}
                            </div>
                        </div>
                    {/each}
                {/if}
            </div>
        {/if}
    </div>
</div>
