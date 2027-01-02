<script lang="ts">
    import type { ColumnDef } from "@/core/schema";
    import { memberChips } from "@/core/members";
    import { tagEditor } from "@/core/tag-editor";
    import { canonicalSelectValue, selectDisplayValue, shouldSyncComboboxInput } from "@/core/select-options";
    import { numberInputMode } from "@/core/ledger-record-view-model";
    import { isImeComposing } from "@/libs/core/lv-ime";
    import { stepExpiryDateKey } from "@/core/dateparse";

    let {
        form = $bindable(),
        additionalCols,
        defaultOpen = false,
        members,
        columnSuggestions,
        saving,
        identityPending,
        t,
        fieldLabel,
        fieldMetaPlaceholder,
        formFieldError,
        onFieldEnter,
    }: {
        form: Record<string, any>;
        additionalCols: ColumnDef[];
        defaultOpen?: boolean;
        members: any[];
        columnSuggestions: Record<string, string[]>;
        saving: boolean;
        identityPending: boolean;
        t: (k: string) => string;
        fieldLabel: (k: string) => string;
        fieldMetaPlaceholder: (e: ColumnDef) => string;
        formFieldError: (e: ColumnDef) => string;
        onFieldEnter?: (event: KeyboardEvent) => void;
    } = $props();

    const filledCount = $derived(
        additionalCols.filter((col) => {
            const v = form[col.key];
            if (Array.isArray(v)) return v.length > 0;
            return v !== undefined && v !== null && v !== "" && (typeof v !== "string" || v.trim() !== "");
        }).length
    );
    const isOpen = $derived(defaultOpen || filledCount > 0);

    function optionLabel(key: string, opt: string): string {
        return t(`field.${key}.opt.${opt}`) !== `field.${key}.opt.${opt}` ? t(`field.${key}.opt.${opt}`) : opt;
    }
    function fieldDisplayValue(field: ColumnDef): string {
        return selectDisplayValue(form[field.key], field.options ?? [], (opt) => optionLabel(field.key, opt));
    }
    function applyFieldInput(field: ColumnDef, raw: string) {
        form[field.key] = canonicalSelectValue(raw, field.options ?? [], (opt) => optionLabel(field.key, opt));
    }
    function handleDateKeydown(event: KeyboardEvent, key: string) {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        if (isImeComposing(event) || saving || identityPending) return;
        event.preventDefault();
        const direction: 1 | -1 = event.key === "ArrowUp" ? 1 : -1;
        const unit = event.altKey ? "year" : event.shiftKey ? "month" : "day";
        form[key] = stepExpiryDateKey(form[key], direction, unit);
    }
</script>

{#if additionalCols.length > 0}
    <details class="lv-record-more" open={isOpen}>
        <summary>
            {t("ledger.additionalFields")} <span>{additionalCols.length}</span>
            {#if filledCount > 0}
                <span class="lv-badge blue lv-badge--xs" style="margin-left: 6px;">
                    {t("ledger.filledCount").replace("${n}", String(filledCount))}
                </span>
            {/if}
        </summary>
        <section class="lv-record-section lv-record-section--nested">
            <div class="lv-record-grid">
                {#each additionalCols as e (e.key)}
                    <div class="lv-record-field" class:lv-record-field-wide={e.key === "name" || e.type === "url" || ["note", "violations", "diagnosis", "description", "github_summary", "alternatives"].includes(e.key)}>
                        {#if e.type !== "checkbox"}<label for="lv-new-{e.key}">{fieldLabel(e.key)}{e.required ? " *" : ""}</label>{/if}
                        {#if e.type === "select"}
                            {#if e.allowCustom}
                                <input id="lv-new-{e.key}" class="b3-text-field" type="text" list="lv-new-choices-{e.key}" autocomplete="off"
                                    value={fieldDisplayValue(e)} placeholder={t("ledger.categoryCustomPlaceholder")}
                                    oninput={(event) => { if (!shouldSyncComboboxInput(event)) return; applyFieldInput(e, (event.currentTarget as HTMLInputElement).value); }}
                                    oncompositionend={(event) => { if (!shouldSyncComboboxInput(event)) return; applyFieldInput(e, (event.currentTarget as HTMLInputElement).value); }}
                                    onchange={(event) => applyFieldInput(e, (event.currentTarget as HTMLInputElement).value)}
                                    onkeydown={onFieldEnter}
                                    disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} />
                                <datalist id="lv-new-choices-{e.key}">
                                    {#each e.options ?? [] as opt (opt)}
                                        <option value={optionLabel(e.key, opt)}></option>
                                    {/each}
                                </datalist>
                            {:else}
                            <select id="lv-new-{e.key}" class="b3-select" bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined}>
                                <option value="">{fieldLabel(e.key)}</option>
                                {#each e.options ?? [] as opt (opt)}
                                    <option value={opt}>{t(`field.${e.key}.opt.${opt}`) !== `field.${e.key}.opt.${opt}` ? t(`field.${e.key}.opt.${opt}`) : opt}</option>
                                {/each}
                            </select>
                            {/if}
                        {:else if e.type === "mSelect"}
                            <div id="lv-new-{e.key}" class="lv-mselect-editor fn__flex-1" use:tagEditor={{ colKey: e.key, t, value: form[e.key], disabled: saving || identityPending, onChange: (v: string[]) => { form[e.key] = v; } }}></div>
                        {:else if e.type === "relation"}
                            <div class="lv-record-relation-box" use:memberChips={{ id: `lv-new-${e.key}`, members, value: form[e.key], disabled: saving || identityPending, useAvItemId: true, allText: t("members.allFamily"), onChange: (v) => { form[e.key] = v; } }}></div>
                        {:else if e.type === "date"}
                            <input id="lv-new-{e.key}" class="b3-text-field" type="date" bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} onkeydown={(event) => handleDateKeydown(event, e.key)} />
                        {:else if e.type === "number"}
                            <input id="lv-new-{e.key}" class="b3-text-field" type="number" inputMode={numberInputMode(e)} min={e.min} max={e.max} step={e.step ?? "any"} placeholder={fieldMetaPlaceholder(e)} bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} onkeydown={onFieldEnter} />
                        {:else if e.type === "url"}
                            <input id="lv-new-{e.key}" class="b3-text-field" type="url" placeholder={fieldMetaPlaceholder(e)} bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} onkeydown={onFieldEnter} />
                        {:else if e.type === "checkbox"}
                            <label class="lv-record-check"><input id="lv-new-{e.key}" type="checkbox" class="b3-switch" bind:checked={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} />{fieldLabel(e.key)}{e.required ? " *" : ""}</label>
                        {:else if ["note", "violations", "diagnosis", "description", "github_summary", "alternatives"].includes(e.key)}
                            <textarea id="lv-new-{e.key}" class="b3-text-field lv-record-textarea" rows="3" placeholder={fieldMetaPlaceholder(e)} bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined}></textarea>
                        {:else}
                            <input id="lv-new-{e.key}" class="b3-text-field" type="text" list={columnSuggestions[e.key] ? `lv-datalist-${e.key}` : undefined} placeholder={fieldMetaPlaceholder(e)} bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} onkeydown={onFieldEnter} />
                        {/if}
                        {#if formFieldError(e)}<small class="lv-record-field-error" id="lv-new-{e.key}-error" role="alert">{formFieldError(e)}</small>{/if}
                    </div>
                {/each}
            </div>
        </section>
    </details>
{/if}
