<script lang="ts">
    import type { FamilyMember, Reminder } from "@/types";
    import type { HomePluginLike } from "@/types/plugin";
    import { Menu } from "siyuan";
    import { showDocTreeNativeMenu } from "@/libs/lv-notice-kit";
    import { raiseNativeMenuAboveMobilePanel } from "@/core/native-menu-layer";
    import { queryDocBox } from "@/core/sql-coalescer";
    import { calculateRetirement } from "@/core/retirement";
    import { formatLunarMonthDay, lunarToSolarSync, solarToLunarParts } from "@/core/hub/lunar-lazy";
    import { localDateKey, parseDate, parseLunarYmd } from "@/core/hub/rule";
    import { getContactsBridge } from "@/libs/contact-picker";
    import { redactTextForGuest } from "@/core/guest-redaction";
    import { privacySafeReminderTitle } from "@/core/health-privacy";
    import ActivityFeed from "../activity-feed.svelte";
    import UiIcon from "@/ui/icon.svelte";

    export interface MemberStat {
        chips: { label: string; n: number }[];
        birthday: string | null;
    }

    let {
        member: m,
        plugin,
        t,
        version,
        guestMode = false,
        avatarPath,
        isAvatarBusy = false,
        alerts = [],
        stats = { chips: [], birthday: null },
        contact = null,
        isContactBusy = false,
        reorderBusy = false,
        reassignDisabled = false,
        isFirst = false,
        isLast = false,
        expanded = false,
        isDragOver = false,
        actionBusy = false,
        onToggleExpand,
        onStartEdit,
        onRelinkStale,
        onClearStale,
        onPickAvatar,
        onPickAssetAvatar,
        onOpenAssetTimeline,
        onOpenStudy,
        onLinkContact,
        onUnlinkContact,
        onToggleDedupeBirthday,
        onMove,
        onDelete,
        onReassign,
        onCompleteAlert,
        onDragStart,
        onDragOver,
        onDragLeave,
        onDrop,
        onDragEnd,
    }: {
        member: FamilyMember;
        plugin: HomePluginLike;
        t: (k: string) => string;
        version?: number;
        guestMode?: boolean;
        avatarPath?: string;
        isAvatarBusy?: boolean;
        alerts?: Reminder[];
        stats?: MemberStat;
        contact?: string | null;
        isContactBusy?: boolean;
        reorderBusy?: boolean;
        reassignDisabled?: boolean;
        isFirst?: boolean;
        isLast?: boolean;
        expanded?: boolean;
        isDragOver?: boolean;
        actionBusy?: boolean;
        onToggleExpand: () => void;
        onStartEdit: () => void;
        onRelinkStale?: () => void;
        onClearStale?: () => void;
        onPickAvatar: () => void;
        onPickAssetAvatar?: () => void;
        onOpenAssetTimeline: () => void;
        onOpenStudy?: () => void;
        onLinkContact: () => void;
        onUnlinkContact: () => void;
        onToggleDedupeBirthday?: (next: boolean) => void;
        onMove: (delta: number) => void;
        onDelete: () => void;
        onReassign: () => void;
        onCompleteAlert: (reminder: Reminder) => void;
        onDragStart?: (e: DragEvent) => void;
        onDragOver?: (e: DragEvent) => void;
        onDragLeave?: () => void;
        onDrop?: (e: DragEvent) => void;
        onDragEnd?: () => void;
    } = $props();

    const birthdayText = $derived.by(() => {
        if (!m.birthday) return "";
        if (!m.lunarBirthday) return m.birthday;
        if (m.birthdayInputMode === "lunar") {
            const parsed = parseLunarYmd(m.birthday);
            const label = parsed ? formatLunarMonthDay(parsed.month, parsed.day, Boolean(m.lunarLeap)) : "";
            return label ? `${t("members.lunar")} ${label} (${m.birthday})` : `${t("members.lunar")} ${m.birthday}`;
        }
        const legacySolar = parseDate(m.birthday);
        const lp = legacySolar ? solarToLunarParts(legacySolar) : undefined;
        const label = lp ? formatLunarMonthDay(lp.month, lp.day, lp.leap) : "";
        const badge = t("members.lunarLegacyBadge").replace("${raw}", m.birthday);
        return label ? `${t("members.lunar")} ${label} (${badge})` : `${t("members.lunar")} ${badge}`;
    });

    const retirementSolarBirthday = $derived.by(() => {
        if (!m.birthday) return "";
        if (!m.lunarBirthday || m.birthdayInputMode !== "lunar") return m.birthday;
        const parsed = parseLunarYmd(m.birthday);
        if (!parsed) return m.birthday;
        const solar = (m.lunarLeap ? lunarToSolarSync(parsed.year, -parsed.month, parsed.day) : null)
            ?? lunarToSolarSync(parsed.year, parsed.month, parsed.day);
        return solar ? localDateKey(solar) : m.birthday;
    });

    function openCardMenu(e: MouseEvent) {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const x = rect.right;
        const y = rect.bottom;
        setTimeout(() => {
            const menu = new Menu("lv-member-card");
            menu.addItem({ label: t("members.edit"), disabled: guestMode, click: () => onStartEdit() });
            const docId = plugin.settings?.dbRefs?.members?.docId;
            if (docId) {
                menu.addItem({ label: t("members.openLedger"), disabled: guestMode, click: () => plugin.showTabDocs?.(docId) });
                menu.addItem({
                    label: t("member.nativeDocTreeMenu"),
                    icon: "iconMenu",
                    disabled: guestMode,
                    click: async () => {
                        let notebookId = plugin.settings?.dbRefs?.members?.notebook;
                        if (!notebookId) {
                            try {
                                notebookId = await queryDocBox(docId);
                            } catch {}
                        }
                        if (notebookId) {
                            await showDocTreeNativeMenu({ notebookId, docId, position: { x, y } });
                        }
                    }
                });
            }
            menu.addItem({ label: t("members.assetTimeline"), disabled: guestMode, click: () => onOpenAssetTimeline() });
            if (m.role === "child") {
                menu.addItem({ label: t("study.open"), disabled: guestMode, click: () => onOpenStudy?.() });
            }
            menu.addItem({ label: t("members.uploadAvatar"), disabled: guestMode, click: () => onPickAvatar() });
            menu.addItem({ label: t("member.pickAssetAvatar"), icon: "iconFolder", disabled: guestMode, click: () => onPickAssetAvatar?.() });
            if (contact) {
                menu.addItem({
                    label: t("members.contactUnlink"),
                    disabled: guestMode,
                    click: () => onUnlinkContact(),
                });
            } else if (getContactsBridge()) {
                menu.addItem({
                    label: t("members.contactLink"),
                    disabled: guestMode,
                    click: () => onLinkContact(),
                });
            }
            menu.addItem({ label: t("members.moveUp"), disabled: guestMode || reorderBusy || isFirst, click: () => onMove(-1) });
            menu.addItem({ label: t("members.moveDown"), disabled: guestMode || reorderBusy || isLast, click: () => onMove(1) });
            menu.addItem({ label: t("members.reassignThis"), disabled: guestMode || reassignDisabled, click: () => onReassign() });
            menu.addItem({ label: t("delete"), disabled: guestMode, click: () => onDelete() });
            menu.open({ x, y });
            // 移动端原生菜单是 body 下的 sheet，需抬到 lv-mobile 面板之上；桌面 no-op。
            raiseNativeMenuAboveMobilePanel(menu);
        }, 0);
    }
</script>

<div class="lv-card lv-person" role="group" aria-label={m.name}
    draggable={!reorderBusy && !guestMode}
    ondragstart={(e) => onDragStart?.(e)}
    ondragover={(e) => { e.preventDefault(); onDragOver?.(e); }}
    ondragleave={() => onDragLeave?.()}
    ondrop={(e) => onDrop?.(e)}
    ondragend={() => onDragEnd?.()}
    class:lv-drag-over={isDragOver}>
    <div class="lv-person-head">
        <button class="lv-person-toggle" type="button" aria-expanded={expanded}
            aria-controls={expanded ? `member-details-${m.id}` : undefined}
            aria-label={t("members.toggleDetails").replace("${name}", m.name)}
            onclick={() => onToggleExpand()}>
            {#if avatarPath}
                <img class="lv-avatar lg lv-person-avatar-image" src={new URL(avatarPath, location.origin).href}
                    alt={m.name} width="44" height="44" decoding="async" loading="lazy" />
            {:else}
                <span class="lv-avatar lg lv-person-avatar-fallback">{m.name.slice(0, 1)}</span>
            {/if}
            <div class="lv-person-name">
                <b>{m.name}</b>
                <div class="lv-caption">{t(`role.${m.role}`)}{m.sex ? ` · ${t(`members.sex.${m.sex}`)}` : ""}{birthdayText ? ` · ${birthdayText}` : ""}</div>
            </div>
        </button>
        <button type="button" class="lv-iconbtn"
            title={`${t("members.uploadAvatar")} · ${t("member.pickAssetAvatar")}`}
            aria-label={t("members.uploadAvatar")}
            disabled={guestMode || isAvatarBusy} aria-busy={isAvatarBusy}
            onclick={() => onPickAvatar()}
            oncontextmenu={(e) => { e.preventDefault(); e.stopPropagation(); if (!guestMode) onPickAssetAvatar?.(); }}>
            {isAvatarBusy ? "…" : t("field.avatar")}
        </button>
        <button type="button" class="b3-button b3-button--text lv-member-edit" disabled={guestMode} onclick={() => onStartEdit()}>{t("members.edit")}</button>
        <button type="button" class="b3-button b3-button--text" title={t("members.moreActions")} aria-label={t("members.moreActions")}
            onclick={(e) => openCardMenu(e)}><UiIcon name="moreHorizontal" size={14} /></button>
    </div>
    {#if m.staleAvItemId}
        <div class="lv-caption lv-member-sync-error" role="alert">{t("members.syncError")}: {t("members.staleLink")}</div>
        <div class="lv-person-actions-row">
            <button type="button" class="b3-button b3-button--text" disabled={guestMode} onclick={() => onRelinkStale?.()}>{t("members.relinkStale")}</button>
            <button type="button" class="b3-button b3-button--text" disabled={guestMode} onclick={() => onClearStale?.()}>{t("members.clearStale")}</button>
        </div>
    {:else if m.syncError}
        <div class="lv-caption lv-member-sync-error" role="alert">{t("members.syncError")}: {m.syncError}</div>
    {/if}
    {#if stats.chips.length > 0 || stats.birthday}
        <div class="lv-person-info">
            {#each stats.chips as c (c.label)}
                <span class="lv-badge gray">{c.label} <b class="lv-num">{c.n}</b></span>
            {/each}
            {#if stats.birthday}
                <span class="lv-badge lv-member-birthday">{t("field.birthday")} · {stats.birthday}</span>
            {/if}
        </div>
    {/if}
    {#if alerts.length > 0}
        <button type="button" class="lv-person-alert"
            title={t("members.toggleDetails").replace("${name}", m.name)}
            onclick={() => { if (!expanded) onToggleExpand(); }}>
            <span><UiIcon name="alert" size={13} /> <b>{alerts.length}</b> {alerts.length === 1 ? t("dash.needAttentionOne") : t("dash.needAttention")}</span>
            <span class="lv-caption lv-person-alert-arrow" aria-hidden="true"><UiIcon name="forward" size={12} /></span>
        </button>
    {/if}
    {#if expanded}
        <div id={`member-details-${m.id}`} class="lv-person-expanded">
            {#if m.notes}<p class="lv-member-notes">{guestMode ? redactTextForGuest(m.notes, true) : m.notes}</p>{/if}
            <div class="lv-person-actions-row">
                <button type="button" class="b3-button b3-button--text" disabled={guestMode || reorderBusy || isFirst} aria-busy={reorderBusy} onclick={() => onMove(-1)}>{reorderBusy ? t("ledger.saving") : t("members.moveUp")}</button>
                <button type="button" class="b3-button b3-button--text" disabled={guestMode || reorderBusy || isLast} aria-busy={reorderBusy} onclick={() => onMove(1)}>{reorderBusy ? t("ledger.saving") : t("members.moveDown")}</button>
                {#if plugin.settings?.dbRefs?.members?.docId}
                    <button type="button" class="b3-button b3-button--text" disabled={guestMode} onclick={() => plugin.showTabDocs?.(plugin.settings.dbRefs.members.docId)}>{t("members.openLedger")}</button>
                {/if}
                <button type="button" class="b3-button b3-button--text ft__error lv-tx-danger" disabled={guestMode} onclick={() => onDelete()}>{t("delete")}</button>
            </div>
            {#if contact}
                <div class="lv-person-row-between">
                    <span class="lv-caption lv-member-contact" title={guestMode ? "" : contact ?? ""}>{t("field.contact")}: {guestMode ? redactTextForGuest(contact.split(" [")[0], true) : contact.split(" [")[0]}</span>
                    <span class="lv-flex-spacer"></span>
                    <button type="button" class="b3-button b3-button--text" disabled={guestMode || isContactBusy} onclick={() => onUnlinkContact()}>{t("members.contactUnlink")}</button>
                </div>
                {#if onToggleDedupeBirthday}
                    <label class="lv-person-row-between" style="cursor:pointer;padding:2px 0;">
                        <span class="lv-caption">{t("members.dedupeContactsBirthday")}</span>
                        <span class="lv-flex-spacer"></span>
                        <input type="checkbox" class="b3-switch"
                            aria-label={t("members.dedupeContactsBirthday")}
                            checked={Boolean(m.dedupeContactsBirthday ?? plugin.settings?.dedupeContactBirthdays)}
                            disabled={guestMode || isContactBusy}
                            onchange={(e) => onToggleDedupeBirthday?.((e.currentTarget as HTMLInputElement).checked)} />
                    </label>
                {/if}
            {:else if getContactsBridge()}
                <div class="lv-person-row-between">
                    <span class="lv-caption">{t("members.contactLink")}</span>
                    <span class="lv-flex-spacer"></span>
                    <button type="button" class="b3-button b3-button--text" disabled={guestMode || isContactBusy} onclick={() => onLinkContact()}>{t("members.contactLink")}</button>
                </div>
            {/if}
            {#if alerts.length === 0}
                <span class="lv-caption">{t("dash.allClear")}</span>
            {:else}
                {#each alerts as r (r.id)}
                    <div class="lv-person-row-between">
                        <span class="lv-badge {r.level === 'overdue' ? 'red' : r.level === 'soon' ? 'orange' : 'yellow'}">{r.dueDate}</span>
                        <span>{privacySafeReminderTitle(r, t)}</span>
                        <span class="lv-flex-spacer"></span>
                        <button type="button" class="b3-button b3-button--text" disabled={guestMode || actionBusy} aria-busy={actionBusy} onclick={() => onCompleteAlert(r)}>{actionBusy ? t("ledger.saving") : t("act.done")}</button>
                    </div>
                {/each}
            {/if}
            {#if retirementSolarBirthday}
                {@const ret = calculateRetirement({ birthday: retirementSolarBirthday, sex: m.sex })}
                {#if ret}
                    <div class="lv-member-retire-card">
                        <div class="lv-member-retire-head">
                            <span class="lv-member-retire-title">{t("members.retirementTitle")}</span>
                            {#if ret.isRetired}
                                <span class="lv-badge green">{t("members.retirementRetired")}</span>
                            {:else}
                                <span class="lv-badge orange">{t("members.retirementDaysLeft").replace("${n}", String(ret.daysLeft))}</span>
                            {/if}
                        </div>
                        <div class="lv-member-retire-sub">
                            <span>{t("members.retirementTarget")}: <b>{ret.targetRetireDate}</b> ({t("members.retirementAge").replace("${age}", String(ret.targetRetireAge))}{ret.delayedMonths > 0 ? ` · ${t("members.retirementDelay").replace("${n}", String(ret.delayedMonths))}` : ""})</span>
                            <span>{t("members.retirementCareerProgress")}: {ret.careerProgressPercent}%</span>
                        </div>
                        <div class="lv-member-retire-bar">
                            <div class="lv-member-retire-progress" style="width:{ret.careerProgressPercent}%"></div>
                        </div>
                    </div>
                {/if}
            {/if}
            {#if !guestMode}
                <div class="lv-member-timeline-card">
                    <button type="button" class="b3-button b3-button--outline lv-member-timeline-btn"
                        onclick={() => onOpenAssetTimeline()}>
                        <span class="lv-member-timeline-label">
                            <span class="lv-timeline-icon"><UiIcon name="archive" size={14} /></span>
                            <b class="lv-tx-strong">{t("members.assetTimeline")}</b>
                        </span>
                        <span class="lv-caption lv-member-timeline-meta">
                            <span>{t("members.timelineCertsCount")} / {t("members.timelineContractsCount")}</span>
                            <span aria-hidden="true"><UiIcon name="forward" size={12} /></span>
                        </span>
                    </button>
                </div>
            {/if}
            <ActivityFeed {plugin} {t} {version} memberId={m.id} compact />
        </div>
    {/if}
</div>

