<script lang="ts">
    import { onDestroy, onMount, tick } from "svelte";
    import { notifyUndo } from "@/core/undo-action";
    import { saveSettings } from "@/core/settings";
import { SETTINGS_REPLACED_EVENT } from "@/core/settings-events";
    import { AVATAR_IMAGE_LIMIT, AVATAR_PRESETS, DEFAULT_AVATAR, normalizeAvatarImage, normalizeAvatarText } from "@/core/avatar";
    import UiIcon from "@/ui/icon.svelte";
    import type { HomeSettings } from "@/types";
    import type { HomePluginLike, IHomeUIContext } from "@/types/plugin";

    type CropSession = {
        image: HTMLImageElement;
        url: string;
        zoom: number;
        centerX: number;
        centerY: number;
        pointer?: { id: number; x: number; y: number };
    };

    let { plugin, t }: { plugin: IHomeUIContext; t: (key: string) => string } = $props();
    // Initial settings are a snapshot; subsequent avatar writes update both local state and plugin.settings.
    // svelte-ignore state_referenced_locally
    let avatarText = $state(normalizeAvatarText(plugin.settings.avatar));
    // svelte-ignore state_referenced_locally
    let avatarImage = $state(normalizeAvatarImage(plugin.settings.avatarImage));
    let avatarImageFailed = $state(false);
    let customText = $state("");
    let status = $state("");
    let saving = $state(false);
    let editingCrop = $state(false);
    let cropSession: CropSession | undefined;
    let dialog: HTMLDialogElement;
    let trigger: HTMLButtonElement;
    let fileInput = $state<HTMLInputElement>();
    let cropCanvas = $state<HTMLCanvasElement>();
    let previewCanvas = $state<HTMLCanvasElement>();
    let zoom = $state(1);

    onDestroy(() => {
        if (cropSession) URL.revokeObjectURL(cropSession.url);
        if (dialog?.open) dialog.close();
    });

    const presetLabels: Record<string, string> = {
        "我": "avatar.default",
        "★": "avatar.star",
        "🐴": "avatar.donkey",
        "🌿": "avatar.leaf",
        "☀": "avatar.sun",
        "🎯": "avatar.target",
    };

    onMount(() => {
        const onSettingsReplaced = (event: Event) => {
            const detail = (event as CustomEvent<{ plugin?: HomePluginLike }>).detail;
            if (detail?.plugin !== plugin || !plugin.settings) return;
            avatarText = normalizeAvatarText(plugin.settings.avatar);
            avatarImage = normalizeAvatarImage(plugin.settings.avatarImage);
            avatarImageFailed = false;
            customText = presetLabels[avatarText] ? "" : avatarText;
        };
        window.addEventListener(SETTINGS_REPLACED_EVENT, onSettingsReplaced);
        return () => window.removeEventListener(SETTINGS_REPLACED_EVENT, onSettingsReplaced);
    });

    function openSettings() {
        if (dialog.open) return;
        status = "";
        avatarText = normalizeAvatarText(plugin.settings.avatar);
        avatarImage = normalizeAvatarImage(plugin.settings.avatarImage);
        avatarImageFailed = false;
        customText = presetLabels[avatarText] ? "" : avatarText;
        dialog.showModal();
        requestAnimationFrame(() => dialog.querySelector<HTMLButtonElement>("[data-avatar-preset]")?.focus());
    }

    function closeSettings() {
        if (cropSession) clearCrop();
        if (dialog.open) dialog.close();
    }

    function closeFromEscape(event: Event) {
        event.preventDefault();
        if (editingCrop) cancelCrop();
        else closeSettings();
    }

    async function persist(text: string, image?: string): Promise<boolean> {
        if (saving) return false;
        saving = true;
        status = "";
        const next: HomeSettings = {
            ...plugin.settings,
            avatar: normalizeAvatarText(text),
            avatarImage: normalizeAvatarImage(image),
        };
        try {
            await saveSettings(plugin as any, next);
            plugin.settings = next;
            avatarText = next.avatar;
            avatarImage = next.avatarImage;
            avatarImageFailed = false;
            customText = presetLabels[next.avatar] ? "" : next.avatar;
            status = t("avatar.saved");
            return true;
        } catch {
            status = t("avatar.saveFailed");
            return false;
        } finally {
            saving = false;
        }
    }

    async function applyText() {
        const raw = customText.trim();
        if (!raw) {
            status = t("avatar.customRequired");
            dialog.querySelector<HTMLInputElement>("[data-avatar-text]")?.focus();
            return;
        }
        await persist(normalizeAvatarText(raw), avatarImageFailed ? undefined : normalizeAvatarImage(plugin.settings.avatarImage));
    }

    function handleAvatarImageError() {
        avatarImageFailed = true;
    }

    async function choosePhoto(event: Event) {
        const file = (event.currentTarget as HTMLInputElement).files?.[0];
        (event.currentTarget as HTMLInputElement).value = "";
        if (!file) return;
        if (file.size > 10 * 1024 * 1024) {
            status = t("avatar.tooLarge");
            return;
        }
        if (!["image/png", "image/jpeg", "image/webp", "image/gif"].includes(file.type)) {
            status = t("avatar.invalidImage");
            return;
        }
        let url: string | undefined;
        try {
            url = URL.createObjectURL(file);
            const image = new Image();
            image.src = url;
            await image.decode();
            if (!image.naturalWidth || !image.naturalHeight || image.naturalWidth * image.naturalHeight > 40_000_000) throw new Error("invalid-image");
            cropSession = { image, url, zoom: 1, centerX: 0.5, centerY: 0.5 };
            url = undefined;
            editingCrop = true;
            zoom = 1;
            status = "";
            await tick();
            paintCrop();
            requestAnimationFrame(() => cropCanvas?.focus());
        } catch {
            if (url) URL.revokeObjectURL(url);
            status = t("avatar.invalidImage");
        }
    }

    function cropRect() {
        if (!cropSession) return undefined;
        const { image } = cropSession;
        const size = Math.min(image.naturalWidth, image.naturalHeight) / Math.max(1, Math.min(4, cropSession.zoom));
        return {
            x: Math.max(0, Math.min(image.naturalWidth - size, cropSession.centerX * image.naturalWidth - size / 2)),
            y: Math.max(0, Math.min(image.naturalHeight - size, cropSession.centerY * image.naturalHeight - size / 2)),
            size,
        };
    }

    function paintCrop() {
        const crop = cropRect();
        if (!cropSession || !crop || !cropCanvas || !previewCanvas) return;
        cropSession.centerX = (crop.x + crop.size / 2) / cropSession.image.naturalWidth;
        cropSession.centerY = (crop.y + crop.size / 2) / cropSession.image.naturalHeight;
        for (const canvas of [cropCanvas, previewCanvas]) {
            const context = canvas.getContext("2d");
            if (!context) return;
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.drawImage(cropSession.image, crop.x, crop.y, crop.size, crop.size, 0, 0, canvas.width, canvas.height);
        }
    }

    function moveCrop(dx: number, dy: number) {
        const crop = cropRect();
        if (!cropSession || !crop) return;
        cropSession.centerX -= dx * crop.size / Math.max(1, cropCanvas.getBoundingClientRect().width) / cropSession.image.naturalWidth;
        cropSession.centerY -= dy * crop.size / Math.max(1, cropCanvas.getBoundingClientRect().height) / cropSession.image.naturalHeight;
        paintCrop();
    }

    function onCropPointerDown(event: PointerEvent) {
        if (!cropSession || event.button !== 0) return;
        cropSession.pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
        cropCanvas.setPointerCapture(event.pointerId);
        cropCanvas.focus();
        event.preventDefault();
    }

    function onCropPointerMove(event: PointerEvent) {
        const pointer = cropSession?.pointer;
        if (!pointer || pointer.id !== event.pointerId) return;
        moveCrop(event.clientX - pointer.x, event.clientY - pointer.y);
        pointer.x = event.clientX;
        pointer.y = event.clientY;
    }

    function onCropKeydown(event: KeyboardEvent) {
        if (!cropSession) return;
        const distance = event.shiftKey ? 24 : 6;
        const delta: Record<string, [number, number]> = {
            ArrowLeft: [distance, 0], ArrowRight: [-distance, 0], ArrowUp: [0, distance], ArrowDown: [0, -distance],
        };
        const direction = delta[event.key];
        if (!direction) return;
        event.preventDefault();
        moveCrop(...direction);
    }

    function resetCrop() {
        if (!cropSession) return;
        cropSession.zoom = 1;
        cropSession.centerX = 0.5;
        cropSession.centerY = 0.5;
        zoom = 1;
        paintCrop();
    }

    function clearCrop() {
        if (cropSession) URL.revokeObjectURL(cropSession.url);
        cropSession = undefined;
        editingCrop = false;
    }

    function cancelCrop() {
        clearCrop();
        status = "";
        requestAnimationFrame(() => dialog.querySelector<HTMLButtonElement>("[data-avatar-photo]")?.focus());
    }

    async function saveCrop() {
        if (!cropSession || saving) return;
        try {
            const image = cropCanvas.toDataURL("image/png");
            if (image.length > AVATAR_IMAGE_LIMIT) {
                status = t("avatar.imageTooLarge");
                return;
            }
            if (await persist(normalizeAvatarText(plugin.settings.avatar), image)) clearCrop();
        } catch {
            status = t("avatar.saveFailed");
        }
    }

    async function clearPhoto() {
        if (!avatarImage || saving) return;
        const prevAvatar = plugin.settings.avatar;
        const prevImage = plugin.settings.avatarImage;
        if (!(await persist(normalizeAvatarText(plugin.settings.avatar)))) return;
        notifyUndo({
            t,
            message: t("avatar.photoCleared"),
            onUndo: async () => {
                await persist(prevAvatar ?? "", prevImage);
            },
        });
    }

    async function resetAvatar() {
        if (saving) return;
        const prevAvatar = plugin.settings.avatar;
        const prevImage = plugin.settings.avatarImage;
        if (!(await persist(DEFAULT_AVATAR))) return;
        status = t("avatar.saved");
        notifyUndo({
            t,
            message: t("avatar.resetDone"),
            onUndo: async () => {
                await persist(prevAvatar ?? "", prevImage);
            },
        });
    }

    function updateZoom(value: string) {
        if (!cropSession) return;
        cropSession.zoom = Number(value);
        zoom = cropSession.zoom;
        paintCrop();
    }

    let dialogPointerDownTarget: EventTarget | null = null;
</script>

<button class="lv-avatar-trigger" bind:this={trigger} type="button" aria-label={t("avatar.settings")} title={t("avatar.settings")} onclick={openSettings}>
    {#if avatarImage && !avatarImageFailed}
        <img src={avatarImage} alt="" width="34" height="34" decoding="async" onerror={handleAvatarImageError} />
    {:else}
        <span>{avatarText}</span>
    {/if}
</button>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<dialog
    class="lv-avatar-dialog"
    bind:this={dialog}
    aria-labelledby="lv-avatar-title"
    oncancel={closeFromEscape}
    onclose={() => { if (trigger?.isConnected) trigger.focus(); }}
    onpointerdown={(event) => { dialogPointerDownTarget = event.target; }}
    onpointerup={() => { setTimeout(() => { dialogPointerDownTarget = null; }, 0); }}
    onpointercancel={() => { dialogPointerDownTarget = null; }}
    onclick={(event) => {
        const target = dialogPointerDownTarget;
        dialogPointerDownTarget = null;
        if (event.target === dialog && (target === null || target === dialog)) closeSettings();
    }}
>
    {#if editingCrop}
        <h2 id="lv-avatar-title">{t("avatar.cropTitle")}</h2>
        <p>{t("avatar.cropHint")}</p>
        <div class="lv-avatar-crop-stage">
            <canvas class="lv-avatar-crop-canvas" bind:this={cropCanvas} width="256" height="256" tabindex="0" aria-label={t("avatar.cropArea")}
                onpointerdown={onCropPointerDown} onpointermove={onCropPointerMove} onpointerup={() => { if (cropSession) cropSession.pointer = undefined; }}
                onpointercancel={() => { if (cropSession) cropSession.pointer = undefined; }} onkeydown={onCropKeydown}></canvas>
            <canvas class="lv-avatar-preview" bind:this={previewCanvas} width="64" height="64" aria-label={t("avatar.preview")}></canvas>
        </div>
        <div class="lv-avatar-crop-tools">
            <label for="lv-avatar-zoom">{t("avatar.zoom")} <output>{Math.round(zoom * 100)}%</output></label>
            <button class="b3-button b3-button--outline" type="button" onclick={resetCrop}>{t("avatar.cropReset")}</button>
            <input id="lv-avatar-zoom" type="range" min="1" max="4" step="0.01" value={zoom} oninput={(event) => updateZoom(event.currentTarget.value)} />
        </div>
        <p class="lv-avatar-status" role="status" aria-live="polite">{status}</p>
        <div class="lv-avatar-actions">
            <button class="b3-button b3-button--outline" type="button" disabled={saving} onclick={cancelCrop}>{t("avatar.cancel")}</button>
            <button class="lv-btn primary" type="button" disabled={saving} onclick={saveCrop}>{saving ? t("ledger.saving") : t("avatar.usePhoto")}</button>
        </div>
    {:else}
        <div class="lv-avatar-head">
            <div><h2 id="lv-avatar-title">{t("avatar.title")}</h2><p>{t("avatar.hint")}</p></div>
            <button class="lv-avatar-close" type="button" aria-label={t("avatar.close")} title={t("avatar.close")} onclick={closeSettings}><UiIcon name="close" size={16} /></button>
        </div>
        <div class="lv-avatar-current">
            {#if avatarImage && !avatarImageFailed}<img src={avatarImage} alt="" width="42" height="42" decoding="async" onerror={handleAvatarImageError} />{:else}<span>{avatarText}</span>{/if}
            <b>{avatarImage && !avatarImageFailed ? t("avatar.photo") : presetLabels[avatarText] ? t(presetLabels[avatarText]) : avatarText}</b>
        </div>
        <div class="lv-avatar-presets" role="group" aria-label={t("avatar.title")}>
            {#each AVATAR_PRESETS as preset (preset)}
                <button type="button" data-avatar-preset aria-pressed={avatarText === preset} disabled={saving}
                    onclick={() => { void persist(preset); }}>
                    <span>{preset}</span><small>{t(presetLabels[preset])}</small>
                </button>
            {/each}
        </div>
        <div class="lv-avatar-custom">
            <label for="lv-avatar-text">{t("avatar.custom")}</label>
            <div><input id="lv-avatar-text" data-avatar-text class="b3-text-field" maxlength="4" bind:value={customText} placeholder={t("avatar.customPlaceholder")} aria-label={t("avatar.customPlaceholder")} disabled={saving} />
                <button class="b3-button b3-button--outline" type="button" disabled={saving} onclick={applyText}>{t("avatar.apply")}</button></div>
            <small>{t("avatar.customHint")}</small>
        </div>
        <input bind:this={fileInput} type="file" accept="image/png,image/jpeg,image/webp,image/gif" hidden aria-label={t("avatar.photo")} onchange={choosePhoto} />
        <div class="lv-avatar-actions">
            <button class="lv-btn primary" type="button" data-avatar-photo disabled={saving} onclick={() => fileInput.click()}>{avatarImage ? t("avatar.editPhoto") : t("avatar.photo")}</button>
            {#if avatarImage}<button class="b3-button b3-button--outline" type="button" disabled={saving} onclick={clearPhoto}>{t("avatar.clearPhoto")}</button>{/if}
            <button class="b3-button b3-button--text" type="button" disabled={saving} onclick={resetAvatar}>{t("avatar.reset")}</button>
        </div>
        <p class="lv-avatar-status" role="status" aria-live="polite">{status}</p>
    {/if}
</dialog>

