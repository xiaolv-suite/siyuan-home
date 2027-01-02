<script lang="ts">
    import UiIcon from "@/ui/icon.svelte";
    import {
        selectHomeSandboxLedger,
        toggleHomeSandboxReminder,
        useHomeSandboxItem,
        type HomeSandboxState,
    } from "@/core/sandbox-mode";

    let {
        open,
        model,
        t,
        onstate,
        onclear,
        onclose,
    }: {
        open: boolean;
        model: HomeSandboxState;
        t: (key: string) => string;
        onstate: (next: HomeSandboxState) => void;
        onclear: () => void;
        onclose: () => void;
    } = $props();

    const selected = $derived(model.ledgers.find((ledger) => ledger.id === model.activeLedgerId) ?? model.ledgers[0]);
    const isHandled = (id: string) => model.handledReminderIds.includes(id);
    const isUsed = (id: string) => model.usedItemIds.includes(id);

    function closeOnBackdrop(event: MouseEvent) {
        if (event.target === event.currentTarget) onclose();
    }
</script>

<svelte:window onkeydown={(event) => { if (open && event.key === "Escape") onclose(); }} />

{#if open}
    <div
        class="lv-modal open"
        role="dialog"
        aria-modal="true"
        aria-label={t("sandbox.title")}
        data-testid="home-sandbox"
        onclick={closeOnBackdrop}
        style="padding:10px;background:rgba(0,0,0,.42);box-sizing:border-box;"
    >
        <div
            class="lv-card"
            style="width:min(860px,100%);max-height:92vh;overflow:auto;padding:14px;display:grid;gap:10px;background:var(--b3-theme-background,#fff);color:var(--b3-theme-on-background,#1f2329);border:1px solid var(--b3-border-color,#e5e7eb);border-radius:12px;box-sizing:border-box;"
        >
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <strong style="font-size:15px;">{t("sandbox.title")}</strong>
                <span class="lv-badge">{t("sandbox.badge")}</span>
                <span style="flex:1;"></span>
                <button type="button" class="lv-iconbtn" aria-label={t("close")} title={t("close")} data-testid="home-sandbox-close" onclick={onclose}>
                    <UiIcon name="close" size={16} />
                </button>
            </div>

            <p class="lv-caption" style="margin:0;line-height:1.55;" data-testid="home-sandbox-note">{t("sandbox.note")}</p>

            <div role="tablist" aria-label={t("sandbox.ledgers")} style="display:flex;gap:6px;flex-wrap:wrap;">
                {#each model.ledgers as ledger (ledger.id)}
                    {@const active = ledger.id === selected?.id}
                    <button
                        type="button"
                        role="tab"
                        aria-selected={active}
                        data-testid={`home-sandbox-ledger-${ledger.id}`}
                        onclick={() => onstate(selectHomeSandboxLedger(model, ledger.id))}
                        class="b3-button"
                        style={`display:inline-flex;align-items:center;gap:5px;padding:5px 9px;border-radius:999px;border:1px solid ${active ? "var(--b3-theme-primary,#3575f0)" : "var(--b3-border-color,#e5e7eb)"};background:${active ? "var(--b3-theme-primary-light,#eef3ff)" : "transparent"};color:inherit;cursor:pointer;font-size:12.5px;`}
                    >
                        <UiIcon name={ledger.icon as never} size={14} />
                        <span>{ledger.name}</span>
                    </button>
                {/each}
            </div>

            {#if selected}
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;align-items:start;">
                    <section class="lv-card" aria-label={t("sandbox.items")} style="padding:10px;display:grid;gap:8px;border:1px solid var(--b3-border-color,#e5e7eb);">
                        <div style="display:flex;align-items:center;gap:6px;">
                            <strong style="font-size:13px;">{t("sandbox.items")}</strong>
                            <span class="lv-caption">{selected.name} · {selected.summary}</span>
                        </div>
                        {#each selected.items as item (item.id)}
                            <div data-testid={`home-sandbox-item-${item.id}`} style="display:grid;gap:4px;padding:8px;border-radius:8px;border:1px solid var(--b3-border-color,#e5e7eb);background:var(--b3-theme-surface,#f7f8fa);">
                                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                                    <b style="font-size:13px;">{item.title}</b>
                                    {#if item.badge}<span class="lv-badge orange">{item.badge}</span>{/if}
                                    {#if isUsed(item.id)}<span class="lv-badge" data-testid="home-sandbox-used">{t("sandbox.used")}</span>{/if}
                                    <span style="flex:1;"></span>
                                    <button
                                        type="button"
                                        class="b3-button b3-button--outline"
                                        data-testid={`home-sandbox-use-${item.id}`}
                                        onclick={() => onstate(useHomeSandboxItem(model, selected.id, item.id))}
                                        style="font-size:12px;padding:3px 8px;"
                                    >{isUsed(item.id) ? t("sandbox.usedAction") : t("sandbox.use")}</button>
                                </div>
                                {#each item.fields as field (field)}
                                    <span class="lv-caption" style="overflow-wrap:anywhere;">{field}</span>
                                {/each}
                            </div>
                        {/each}
                    </section>

                    <section class="lv-card" aria-label={t("sandbox.reminders")} style="padding:10px;display:grid;gap:8px;align-content:start;border:1px solid var(--b3-border-color,#e5e7eb);">
                        <strong style="font-size:13px;">{t("sandbox.reminders")}</strong>
                        {#each selected.reminders as reminder (reminder.id)}
                            {@const done = isHandled(reminder.id)}
                            <div data-testid={`home-sandbox-reminder-${reminder.id}`} style="display:flex;align-items:center;gap:8px;padding:8px;border-radius:8px;border:1px solid var(--b3-border-color,#e5e7eb);background:var(--b3-theme-surface,#f7f8fa);">
                                <div style="display:grid;gap:2px;min-width:0;flex:1;">
                                    <span style={`font-size:13px;overflow-wrap:anywhere;${done ? "opacity:.55;text-decoration:line-through;" : ""}`}>{reminder.title}</span>
                                    <span class="lv-caption">{t("sandbox.due")} {reminder.due}</span>
                                </div>
                                <button
                                    type="button"
                                    class="b3-button"
                                    aria-pressed={done}
                                    data-testid={`home-sandbox-reminder-toggle-${reminder.id}`}
                                    onclick={() => onstate(toggleHomeSandboxReminder(model, reminder.id))}
                                    style="font-size:12px;padding:3px 8px;white-space:nowrap;"
                                >{done ? t("sandbox.handled") : t("sandbox.handle")}</button>
                            </div>
                        {/each}
                    </section>
                </div>
            {/if}

            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;border-top:1px solid var(--b3-border-color,#e5e7eb);padding-top:10px;">
                <span class="lv-caption" data-testid="home-sandbox-progress">{t("sandbox.progress")} {model.usedItemIds.length} · {t("sandbox.handledCount")} {model.handledReminderIds.length}</span>
                <span style="flex:1;"></span>
                <button type="button" class="b3-button b3-button--cancel" data-testid="home-sandbox-clear" onclick={onclear}>{t("sandbox.clear")}</button>
                <button type="button" class="b3-button" data-testid="home-sandbox-close-footer" onclick={onclose}>{t("close")}</button>
            </div>
        </div>
    </div>
{/if}
