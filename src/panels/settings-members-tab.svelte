<script lang="ts">
    import type { FamilyMember, MemberRole } from "@/types";
    import { formatLunarMonthDay, lunarLeapMonth, lunarToSolarSync, nextLunarAnniversarySync, solarToLunarParts } from "@/core/hub/lunar-lazy";
    import { localDateKey, parseDate, parseLunarYmd } from "@/core/hub/rule";
    import LunarDatePicker from "./screens/lunar-date-picker.svelte";
    import UiIcon from "@/ui/icon.svelte";

    let {
        draftMembers = $bindable([]),
        nameErrors = {},
        t,
        onAddMember,
        onRemoveMember,
        onMemberNameInput,
    }: {
        draftMembers: FamilyMember[];
        nameErrors?: Record<string, string>;
        t: (k: string) => string;
        onAddMember: () => void;
        onRemoveMember: (id: string) => void;
        onMemberNameInput?: (id: string) => void;
    } = $props();

    const ROLES: MemberRole[] = ["self", "spouse", "partner", "child", "elder", "kin", "other"];
    let memberScrollEl = $state<HTMLDivElement | undefined>(undefined);
    export function focusMemberName(id: string) {
        if (!memberScrollEl) return;
        const input = Array.from(memberScrollEl.querySelectorAll<HTMLInputElement>("input[data-member-name-id]"))
            .find((el) => el.dataset.memberNameId === id);
        if (input) {
            input.scrollIntoView?.({ block: "nearest" });
            input.focus();
        }
    }
    // 新增成员后自动聚焦姓名输入（与成员页表单新增聚焦一致）
    // svelte-ignore state_referenced_locally
    let lastMemberCount = draftMembers.length;
    $effect(() => {
        const count = draftMembers.length;
        if (count > lastMemberCount) {
            const added = draftMembers[count - 1];
            if (added) requestAnimationFrame(() => focusMemberName(added.id));
        }
        lastMemberCount = count;
    });

    function handleSettingsLunarToggle(i: number, checked: boolean) {
        const cur = draftMembers[i];
        if (!cur) return;
        cur.lunarBirthday = checked;
        if (checked) {
            cur.birthdayInputMode = "lunar";
        } else {
            cur.birthdayInputMode = undefined;
            if (cur.birthday) {
                const parsed = parseLunarYmd(cur.birthday);
                if (parsed) {
                    const testSolar = new Date(parsed.year, parsed.month - 1, parsed.day);
                    const validGregorian = testSolar.getFullYear() === parsed.year
                        && testSolar.getMonth() === parsed.month - 1
                        && testSolar.getDate() === parsed.day;
                    if (!validGregorian) {
                        const converted = (cur.lunarLeap ? lunarToSolarSync(parsed.year, -parsed.month, parsed.day) : null)
                            ?? lunarToSolarSync(parsed.year, parsed.month, parsed.day);
                        cur.birthday = converted ? localDateKey(converted) : "";
                    }
                }
            }
            cur.lunarLeap = undefined;
        }
    }

    function upgradeLegacySolarToLunar(i: number) {
        const cur = draftMembers[i];
        if (!cur?.birthday) return;
        const d = parseDate(cur.birthday);
        const lp = d ? solarToLunarParts(d) : undefined;
        if (lp) {
            cur.birthday = `${lp.year}-${String(lp.month).padStart(2, "0")}-${String(lp.day).padStart(2, "0")}`;
            cur.lunarLeap = lp.leap || undefined;
        }
        cur.birthdayInputMode = "lunar";
    }

    function keepLegacyRawAsLunar(i: number) {
        const cur = draftMembers[i];
        if (!cur) return;
        cur.lunarLeap = undefined;
        cur.birthdayInputMode = "lunar";
    }
</script>

<div class="lv-settings__pane-title">{t("tabMembers")}</div>
<div class="lv-settings__scroll" bind:this={memberScrollEl}>
<div class="lv-card lv-setcard">
    <div class="lv-setcard__hint">{t("settings.membersHint")}</div>
    {#if draftMembers.length === 0}
        <div class="lv-setcard__hint ft__on-surface">{t("members.empty")}</div>
    {/if}
    {#each draftMembers as m, i (m.id)}
        <section class="lv-settings-member" aria-labelledby={`lv-settings-member-${m.id}`}>
            <div class="lv-settings-member__head">
                <h3 id={`lv-settings-member-${m.id}`}>
                    <span class="lv-settings-member__number" aria-hidden="true">{i + 1}</span>
                    <span>{m.name.trim() || t("members.name")}</span>
                </h3>
                <button class="b3-button b3-button--text lv-settings-member__delete" type="button"
                    aria-label={`${t("delete")} ${m.name.trim() || t("members.name")}`} onclick={() => onRemoveMember(m.id)}>
                    {t("delete")}
                </button>
            </div>
            <div class="lv-settings-member__fields">
                <label class="lv-settings-member__field">
                    <span>{t("members.name")}</span>
                    <input
                        class="b3-text-field"
                        class:is-invalid={Boolean(nameErrors?.[m.id])}
                        data-member-name-id={m.id}
                        placeholder={t("members.name")}
                        aria-label={t("members.name")}
                        aria-invalid={Boolean(nameErrors?.[m.id])}
                        aria-describedby={nameErrors?.[m.id] ? `lv-settings-member-${m.id}-name-error` : undefined}
                        bind:value={draftMembers[i].name}
                        oninput={() => onMemberNameInput?.(m.id)}
                    />
                    {#if nameErrors?.[m.id]}
                        <small id={`lv-settings-member-${m.id}-name-error`} class="lv-record-field-error" role="alert">{nameErrors[m.id]}</small>
                    {/if}
                </label>
                <label class="lv-settings-member__field">
                    <span>{t("members.role")}</span>
                    <select class="b3-select" aria-label={t("members.role")} bind:value={draftMembers[i].role}>
                        {#each ROLES as r (r)}
                            <option value={r}>{t(`role.${r}`)}</option>
                        {/each}
                    </select>
                </label>
                <label class="lv-settings-member__field">
                    <span>{t("members.sex")}</span>
                    <select class="b3-select" aria-label={t("members.sex")} bind:value={draftMembers[i].sex}>
                        <option value="">{t("members.sex.unknown")}</option>
                        <option value="male">{t("members.sex.male")}</option>
                        <option value="female">{t("members.sex.female")}</option>
                    </select>
                </label>
                <div class="lv-settings-member__field">
                    <label for={m.lunarBirthday ? `lv-settings-lunar-${m.id}-year` : `lv-settings-bday-${m.id}`}>{t("members.birthday")}</label>
                    {#if m.lunarBirthday}
                        <LunarDatePicker
                            idPrefix={`lv-settings-lunar-${m.id}`}
                            value={draftMembers[i].birthday ?? ""}
                            lunarLeap={Boolean(draftMembers[i].lunarLeap)}
                            {t}
                            onChange={(next) => {
                                draftMembers[i].birthday = next.birthday || undefined;
                                draftMembers[i].lunarLeap = next.lunarLeap || undefined;
                                draftMembers[i].birthdayInputMode = "lunar";
                            }}
                        />
                    {:else}
                        <input id={`lv-settings-bday-${m.id}`} class="b3-text-field" type="date" aria-label={t("members.birthday")} bind:value={draftMembers[i].birthday} />
                    {/if}
                </div>
                <label class="lv-settings-member__calendar">
                    <span>{t("members.lunar")}</span>
                    <input type="checkbox" class="b3-switch" aria-label={t("members.lunar")} checked={Boolean(draftMembers[i].lunarBirthday)} onchange={(e) => handleSettingsLunarToggle(i, (e.currentTarget as HTMLInputElement).checked)} />
                </label>
                {#if draftMembers[i].lunarBirthday}
                    {#if draftMembers[i].birthdayInputMode !== "lunar" && draftMembers[i].birthday}
                        {@const legacySolar = parseDate(draftMembers[i].birthday)}
                        {@const lp = legacySolar ? solarToLunarParts(legacySolar) : undefined}
                        {@const lpLabel = lp ? formatLunarMonthDay(lp.month, lp.day, lp.leap) : ""}
                        {@const nextSolar = legacySolar ? nextLunarAnniversarySync(legacySolar, new Date(), { mode: "solar" }) : undefined}
                        <div class="lv-caption lv-tx-warn">
                            {#if lpLabel && nextSolar}
                                {t("members.lunarLegacyBadge").replace("${raw}", draftMembers[i].birthday!)} · {t("members.lunarPreview").replace("${lunar}", lpLabel).replace("${solar}", localDateKey(nextSolar))}
                            {/if}
                            <button type="button" class="b3-button b3-button--text lv-btn-text-sm" onclick={() => upgradeLegacySolarToLunar(i)}>{t("members.lunarLegacyUpgrade")}</button>
                            <button type="button" class="b3-button b3-button--text lv-btn-text-sm" onclick={() => keepLegacyRawAsLunar(i)}>{t("members.lunarLegacyUseRaw").replace("${raw}", draftMembers[i].birthday!)}</button>
                        </div>
                    {:else}
                        {@const parsed = parseLunarYmd(draftMembers[i].birthday)}
                        {@const canLeap = Boolean(parsed && lunarLeapMonth(parsed.year) === parsed.month)}
                        {#if parsed}
                            {@const nextSolar = nextLunarAnniversarySync({ year: parsed.year, month: parsed.month, day: parsed.day, leap: Boolean(draftMembers[i].lunarLeap && canLeap) }, new Date())}
                            {#if nextSolar}
                                <span class="lv-caption lv-tx-muted">{t("members.lunarPreview").replace("${lunar}", formatLunarMonthDay(parsed.month, parsed.day, Boolean(draftMembers[i].lunarLeap && canLeap))).replace("${solar}", localDateKey(nextSolar))}</span>
                            {/if}
                        {:else}
                            <span class="lv-caption lv-tx-muted">{t("members.lunarHint")}</span>
                        {/if}
                    {/if}
                {/if}
            </div>
        </section>
    {/each}
    <button class="b3-button b3-button--outline lv-setcard__action lv-settings-member__add" type="button" onclick={onAddMember}>
        <UiIcon name="add" size={15} /> {t("add")}
    </button>
</div>
</div>
