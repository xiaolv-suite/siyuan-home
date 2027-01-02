<script lang="ts">
    import UiIcon from "@/ui/icon.svelte";
    import SandboxExperience from "./SandboxExperience.svelte";
    import {
        clearHomeSandbox,
        createCleanHomeSandboxState,
        enterHomeSandbox,
        type HomeSandboxState,
    } from "@/core/sandbox-mode";

    let { t, oncleared }: { t: (key: string) => string; oncleared?: () => void } = $props();
    let sandbox: HomeSandboxState = $state(createCleanHomeSandboxState());
    let open = $state(false);

    function openSandbox() {
        sandbox = enterHomeSandbox(sandbox);
        open = true;
    }
    function clearSandbox() {
        sandbox = clearHomeSandbox();
        open = false;
        oncleared?.();
    }
</script>

<button
    type="button"
    class="lv-iconbtn"
    class:orange={sandbox.active}
    data-testid={sandbox.active ? "home-sandbox-resume" : "home-sandbox-enter"}
    aria-label={t("sandbox.enterTitle")}
    style="position:relative;z-index:calc(var(--lv-z-modal, 270) + 10);"
    onclick={openSandbox}
><UiIcon name="sparkle" size={16} /></button>
{#if sandbox.active}
    <button
        type="button"
        class="lv-iconbtn"
        data-testid="home-sandbox-clear-top"
        aria-label={t("sandbox.clearTitle")}
        style="position:relative;z-index:calc(var(--lv-z-modal, 270) + 10);"
        onclick={clearSandbox}
    ><UiIcon name="trash" size={16} /></button>
{/if}

<SandboxExperience
    {open}
    model={sandbox}
    {t}
    onstate={(next) => { sandbox = next; }}
    onclear={clearSandbox}
    onclose={() => { open = false; }}
/>
