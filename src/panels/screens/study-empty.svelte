<script lang="ts">
    import UiIcon from "@/ui/icon.svelte";
    import type { UiIconName } from "@/ui/icons";

    export type StudyEmptyKind =
        | "no-child" | "unsynced" | "not-provisioned" | "guest"
        | "scores" | "grades" | "homework" | "schooling" | "loading" | "error";

    let {
        kind,
        t,
        message,
        actionLabel,
        onAction,
    }: {
        kind: StudyEmptyKind;
        t: (key: string) => string;
        message?: string;
        actionLabel?: string;
        onAction?: () => void;
    } = $props();

    const meta = $derived.by((): { icon: UiIconName; title: string; desc: string; action?: string } => {
        switch (kind) {
            case "no-child":
                return { icon: "users", title: t("study.child.empty"), desc: t("study.child.emptyHint"), action: t("study.child.emptyAction") };
            case "unsynced":
                return { icon: "alert", title: t("study.child.unsynced"), desc: t("study.child.unsyncedHint") };
            case "not-provisioned":
                return { icon: "folder", title: t("study.warning.notProvisioned"), desc: t("study.warning.notProvisionedHint") };
            case "guest":
                return { icon: "shield", title: t("study.empty.guest"), desc: t("study.empty.guestHint") };
            case "scores":
                return { icon: "note", title: t("study.empty.scores"), desc: t("study.empty.scoresHint") };
            case "grades":
                return { icon: "note", title: t("study.empty.grades"), desc: t("study.empty.gradesHint") };
            case "homework":
                return { icon: "note", title: t("study.empty.homeworkHistory"), desc: t("study.empty.homeworkHistoryHint") };
            case "schooling":
                return { icon: "bookmark", title: t("study.empty.schooling"), desc: t("study.empty.schoolingHint") };
            case "loading":
                return { icon: "info", title: t("study.loading"), desc: t("study.loadingHint") };
            case "error":
            default:
                return { icon: "alert", title: t("study.empty.error"), desc: t("study.empty.errorHint") };
        }
    });
</script>

<div class="lv-study-empty" role="status" aria-live="polite">
    <span class="lv-study-empty__icon" aria-hidden="true"><UiIcon name={meta.icon} size={24} /></span>
    <b>{message || meta.title}</b>
    <span class="lv-study-empty__desc">{meta.desc}</span>
    {#if onAction}
        <button type="button" class="lv-btn ghost sm" onclick={onAction}>{actionLabel || meta.action || t("study.empty.retry")}</button>
    {/if}
</div>
