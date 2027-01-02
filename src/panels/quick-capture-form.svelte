<script lang="ts">
    import { isImeComposing } from "@/libs/core/lv-ime";
    import { Dialog } from "siyuan";
    import { showMessage } from "@/libs/notice";
    import type { ColumnDef } from "@/core/schema";
    import { SCHEMA_CATALOG } from "@/core/schema-catalog";
    import { localDateKey } from "@/core/hub/rule";
    import { filterCertCaptureFields, getCaptureAssetFields, getFieldPlaceholder } from "@/core/capture";
    import { canonicalSelectValue, selectDisplayValue, shouldSyncComboboxInput } from "@/core/select-options";
    import { capturePhotoFromDevice, preparePhotoFile } from "@/core/camera-capture";
    import { validateAttachmentFiles, attachmentRejectMessageKey, VEHICLE_PHOTO_MAX_BYTES } from "@/core/assets";
    import { smartExtractFieldsFromTitle } from "@/core/block-capture";
    import { tagEditor } from "@/core/tag-editor";
    import { fetchGithubRepoInfo, parseGithubRepo } from "@/core/software";
    import UiIcon from "@/ui/icon.svelte";
    import { memberChips } from "@/core/members";
    import { DEFAULT_LOCATIONS } from "@/core/ledger-view-model";
    import { numberInputMode } from "@/core/ledger-record-view-model";
    import { getContactsBridge, openContactPicker } from "@/libs/contact-picker";
    import { resolveExpiryPreset, stepExpiryDateKey } from "@/core/dateparse";
    import { uploadAsset } from "@/core/siyuan";
    import { post } from "@/core/siyuan-transport";
    import { confirm } from "@/libs/dialog";
    import { canOcrAutofill, mergeOcrAutofillValues, parseOcrAutofill } from "@/core/ocr-autofill";

    let {
        moduleId,
        captureFields,
        activeTarget,
        plugin,
        t,
        saving,
        saveError,
        fieldErrors = $bindable({}),
        values = $bindable({}),
        keepContext = $bindable(false),
        dynamicLocations = [],
        identityPending = false,
        nameEl = $bindable(),
        onSave,
        onClearFieldError,
        onDiscardUncertain,
    }: {
        moduleId: string;
        captureFields: ColumnDef[];
        activeTarget: any;
        plugin: any;
        t: (k: string) => string;
        saving: boolean;
        saveError: string;
        fieldErrors: Record<string, string>;
        values: Record<string, any>;
        keepContext: boolean;
        dynamicLocations?: string[];
        identityPending: boolean;
        nameEl?: HTMLInputElement;
        onSave: (continueAfter: boolean) => void;
        onClearFieldError: (key: string) => void;
        onDiscardUncertain: () => void;
    } = $props();

    const modLabel = (id: string) => (t(`module.${id}`) !== `module.${id}` ? t(`module.${id}`) : id);

    function fieldLabel(field: ColumnDef): string {
        const key = field.labelKey ?? `field.${field.key}`;
        return t(key) !== key ? t(key) : field.key;
    }
    function fieldPlaceholder(field: ColumnDef): string {
        return getFieldPlaceholder(field, moduleId, t);
    }
    function fieldDetail(key: string | undefined): string {
        if (!key) return "";
        const value = t(key);
        return value === key ? "" : value;
    }
    function fieldRequired(field: ColumnDef): boolean {
        return field.required === true;
    }
    function optionLabel(key: string, opt: string): string {
        return t(`field.${key}.opt.${opt}`) !== `field.${key}.opt.${opt}` ? t(`field.${key}.opt.${opt}`) : opt;
    }
    /** 分类 combobox：已存枚举值显示标签，自定义值原样显示 */
    function fieldDisplayValue(field: ColumnDef): string {
        return selectDisplayValue(values[field.key], field.options ?? [], (opt) => optionLabel(field.key, opt));
    }
    /** 分类 combobox：输入映射回枚举键；枚举外文本原样保留（内核自动新建选项） */
    function applyFieldInput(field: ColumnDef, raw: string) {
        values[field.key] = canonicalSelectValue(raw, field.options ?? [], (opt) => optionLabel(field.key, opt));
        onClearFieldError(field.key);
    }

    function applyDatePreset(key: string, daysAhead: number) {
        const d = new Date();
        d.setDate(d.getDate() + daysAhead);
        values[key] = localDateKey(d);
        onClearFieldError(key);
    }

    function applyExpiryPreset(key: string, preset: "1y" | "6m" | "never") {
        values[key] = resolveExpiryPreset(preset);
        onClearFieldError(key);
    }

    /** 日期框方向键步进：↑/↓ 日，Shift+↑/↓ 月，Alt+↑/↓ 年。 */
    function handleDateKeydown(event: KeyboardEvent, key: string) {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        if (isImeComposing(event)) return;
        event.preventDefault();
        const direction: 1 | -1 = event.key === "ArrowUp" ? 1 : -1;
        const unit = event.altKey ? "year" : event.shiftKey ? "month" : "day";
        values[key] = stepExpiryDateKey(values[key], direction, unit);
        onClearFieldError(key);
    }

    const EXPIRY_DATE_KEYS = new Set(["expiry", "due", "next_pay", "vaccine_due", "deworm_due", "pay_day", "next_service", "warranty_expiry"]);
    function isExpiryDateField(field: ColumnDef): boolean {
        return EXPIRY_DATE_KEYS.has(field.key);
    }

    function applyLocationPreset(key: string, loc: string) {
        values[key] = loc;
        onClearFieldError(key);
    }

    function toggleMultiSelect(key: string, opt: string) {
        const current: string[] = Array.isArray(values[key]) ? values[key] : [];
        values[key] = current.includes(opt) ? current.filter((v) => v !== opt) : [...current, opt];
        onClearFieldError(key);
    }

    let githubFetching = $state(false);
    let githubFetchMessage = $state("");

    async function handleGithubFetch(key: string) {
        if (githubFetching) return;
        const raw = String(values[key] ?? "").trim();
        if (!parseGithubRepo(raw)) {
            githubFetchMessage = t("software.fetchGithubUnsupported");
            return;
        }
        githubFetching = true;
        githubFetchMessage = "";
        try {
            const res = await fetchGithubRepoInfo(raw);
            if ("error" in res) {
                const reason = t(`software.fetchReason.${res.error}`) !== `software.fetchReason.${res.error}`
                    ? t(`software.fetchReason.${res.error}`)
                    : res.error;
                githubFetchMessage = t("software.fetchGithubFail").replace("${reason}", reason);
                return;
            }
            if (!/^https?:\/\//i.test(String(values[key] ?? "").trim())) values[key] = res.data.htmlUrl;
            values.github_repo = res.data.fullName;
            values.license = res.data.license;
            values.github_summary = res.data.summary;
            if (!String(values.summary ?? "").trim()) values.summary = res.data.summary;
            onClearFieldError(key);
            if (values.summary !== undefined) onClearFieldError("summary");
            showMessage(t("software.fetchGithubOk"), 2800, "info");
        } finally {
            githubFetching = false;
        }
    }

    const locationPresets = $derived.by(() => {
        const seen = new Set<string>();
        const out: string[] = [];
        for (const loc of [...dynamicLocations, ...DEFAULT_LOCATIONS]) {
            const text = String(loc ?? "").trim();
            if (!text || seen.has(text)) continue;
            seen.add(text);
            out.push(text);
            if (out.length >= 12) break;
        }
        return out;
    });

    function handleEnterSave(e: KeyboardEvent) {
        if (e.key !== "Enter" || isImeComposing(e)) return;
        if (e.ctrlKey || e.metaKey || e.altKey || saving) return;
        e.preventDefault();
        onSave(false);
    }

    function handleNameBlur() {
        if (!values.name || typeof values.name !== "string") return;
        const res = smartExtractFieldsFromTitle(values.name);
        if (res.cleanTitle !== values.name) {
            values.name = res.cleanTitle;
            const dateField = captureFields.find((f) => f.type === "date");
            if (dateField && res.extractedDate && !values[dateField.key]) {
                values[dateField.key] = res.extractedDate;
                onClearFieldError(dateField.key);
            }
            const numField = captureFields.find((f) => f.type === "number" && ["amount", "price", "cost"].includes(f.key));
            if (numField && res.extractedAmount !== undefined && !values[numField.key]) {
                values[numField.key] = res.extractedAmount;
                onClearFieldError(numField.key);
            }
        }
    }

    const assetFields = $derived.by(() => {
        const schema = plugin?.schemaCatalog?.[moduleId] ?? SCHEMA_CATALOG[moduleId];
        const declared = new Set(captureFields.map((c) => c.key));
        const rawAssets = getCaptureAssetFields(schema).filter((c) => !declared.has(c.key));
        return filterCertCaptureFields(rawAssets, moduleId, values.category, values);
    });

    const showDesktopAltK = $derived.by(() => {
        if (typeof window === "undefined") return true;
        return !window.matchMedia?.("(pointer: coarse)")?.matches && (window.innerWidth || 1024) > 680;
    });

    let ocrBusy = $state(false);
    let ocrMessage = $state("");

    const ocrText = (key: string, fallback: string) => {
        const value = t(key);
        return value && value !== key ? value : fallback;
    };

    async function authorizeOcr(): Promise<boolean> {
        // 通过已由其他分包注册进宿主的 post 直连 OCR 端点，避免为主包新增宿主桥导出（主包余量仅 8B）
        const config = await post<any>("/api/asset/getOCRConfig", {});
        const provider = config?.config?.provider;
        const providerState = config?.providers?.find((item: any) => item.id === provider);
        if (!provider || !providerState?.available) {
            ocrMessage = ocrText("capture.ocrNotConfigured", "未配置可用 OCR 引擎，可先手动填写");
            return false;
        }
        if (provider === "ai") {
            const model = config.config.aiModelId
                ? config.aiModels?.find((item: any) => item.id === config.config.aiModelId)
                : undefined;
            if (!model) {
                ocrMessage = ocrText("capture.ocrNotConfigured", "未配置可用 OCR 引擎，可先手动填写");
                return false;
            }
            const confirmTitle = ocrText("ledger.ocrAIConfirmTitle", "AI OCR 识别确认");
            const confirmBody = ocrText("ledger.ocrAIConfirmBody", "将使用 ${provider} / ${model} 识别图片：${engine}")
                .replace("${provider}", provider || "AI")
                .replace("${model}", model.name || model.id || provider || "AI")
                .replace("${engine}", model.name || provider || "AI");
            const confirmed = await new Promise<boolean>((resolve) => {
                confirm(
                    confirmTitle,
                    confirmBody,
                    () => resolve(true),
                    () => resolve(false),
                );
            });
            if (!confirmed) {
                ocrMessage = ocrText("capture.ocrCancelled", "已取消 OCR 识别");
                return false;
            }
        } else if (provider !== "tesseract" && provider !== "paddleocr") {
            ocrMessage = ocrText("capture.ocrNotConfigured", "未配置可用 OCR 引擎，可先手动填写");
            return false;
        }
        return true;
    }

    async function cleanupOcrAsset(path: string) {
        if (!path) return;
        try {
            await post("/api/asset/deleteAsset", { path }, { timeoutMs: 15_000 });
        } catch (err) {
            // 清理失败不影响表单主流程，仅记录告警（孤儿资产可由思源「未使用资源」清理兜底）
            console.warn("[LvHome] OCR temporary asset cleanup failed:", err);
        }
    }

    async function runOcrAutofill(file: File, targetKey?: string) {
        if (!canOcrAutofill(moduleId) || ocrBusy || !file || !file.type?.startsWith("image/")) return;
        ocrBusy = true;
        ocrMessage = ocrText("capture.ocrReading", "正在识别图片并自动填表…");
        let uploadedPath = "";
        let keepUploadedAsset = false;
        try {
            if (!(await authorizeOcr())) return;
            const uploaded = await uploadAsset(file, "/assets/siyuan-home/", { retries: 1 });
            uploadedPath = uploaded.path;
            const recognized = await post<{ text?: string }>("/api/asset/ocr", { path: uploaded.path }, { timeoutMs: 60_000 });
            const parsed = parseOcrAutofill(moduleId, recognized?.text ?? "");
            const allowedKeys = captureFields.map((field) => field.key);
            const merged = mergeOcrAutofillValues(values, parsed.fields, allowedKeys);
            for (const [key, value] of Object.entries(merged.applied)) {
                values[key] = value;
                onClearFieldError(key);
            }
            // 发票图片最终要作为资产附件保存：OCR 成功后才把已上传路径回填进附件列表，避免保存时二次上传；
            // 若识别失败则保留原 File 供用户保存时正常上传，并清理本次临时上传。
            if (moduleId === "assets-real" && targetKey) {
                const current = Array.isArray(values[targetKey]) ? values[targetKey] : [];
                let replaced = false;
                values[targetKey] = current.map((item: any) => {
                    if (item !== file) return item;
                    replaced = true;
                    return { name: uploaded.name, content: uploaded.path, type: file.type, size: file.size, lastModified: file.lastModified, ocrUploaded: true };
                });
                keepUploadedAsset = replaced;
            }
            const count = Object.keys(merged.applied).length;
            if (count > 0) {
                ocrMessage = ocrText("capture.ocrFilled", "OCR 已填入 ${n} 项，请核对后保存").replace("${n}", String(count));
                showMessage(ocrMessage, 2800, "info");
            } else {
                ocrMessage = ocrText("capture.ocrNothing", "OCR 未识别到可自动填入的字段，请手动补充");
                showMessage(ocrMessage, 3200, "info");
            }
        } catch (error) {
            const msg = error instanceof Error ? error.message : String(error);
            ocrMessage = ocrText("capture.ocrFailed", "OCR 识别失败：${msg}").replace("${msg}", msg);
            showMessage(ocrMessage, 5000, "error");
        } finally {
            if (uploadedPath && !keepUploadedAsset) await cleanupOcrAsset(uploadedPath);
            ocrBusy = false;
        }
    }

    function triggerOcrCamera() {
        const inputEl = document.getElementById("lv-cap-ocr-file") as HTMLInputElement | null;
        void capturePhotoFromDevice({
            DialogCls: Dialog,
            t,
            showMessageFn: showMessage,
            fallbackFileInput: () => inputEl?.click(),
            onFileCaptured: async (file) => {
                const prepared = await preparePhotoFile(file);
                void runOcrAutofill(prepared);
            },
        });
    }

    function addAssetFiles(key: string, incoming: File[]) {
        if (!incoming.length) return;
        const current: File[] = Array.isArray(values[key]) ? values[key] : [];
        const vehiclePhoto = moduleId === "vehicles" && key === "attachments";
        const checked = validateAttachmentFiles(incoming, {
            existingCount: current.length,
            imagesOnly: vehiclePhoto,
            maxFileBytes: vehiclePhoto ? VEHICLE_PHOTO_MAX_BYTES : undefined,
        });
        if (checked.rejected.length > 0) {
            const keyName = attachmentRejectMessageKey(checked.rejected[0]!.reason);
            showMessage(vehiclePhoto ? t("vehicle.photoInvalid") : t("ledger.uploadFailed").replace("${msg}", t(keyName)), 5000, "error");
        }
        if (checked.accepted.length === 0) return;
        const seen = new Set(current.map((f) => `${f.name}:${f.size}:${f.lastModified}`));
        const next = [...current];
        for (const f of checked.accepted) {
            const fp = `${f.name}:${f.size}:${f.lastModified}`;
            if (!seen.has(fp)) {
                seen.add(fp);
                next.push(f);
            }
        }
        values[key] = next;
        onClearFieldError(key);
        if (moduleId === "assets-real" && key === "attachments") {
            const firstImage = checked.accepted.find((file) => file.type?.startsWith("image/"));
            if (firstImage) void runOcrAutofill(firstImage, key);
        }
    }

    function removeAssetFile(key: string, idx: number) {
        const current: File[] = Array.isArray(values[key]) ? values[key] : [];
        const removed: any = current[idx];
        values[key] = current.filter((_, i) => i !== idx);
        if (removed?.ocrUploaded && typeof removed.content === "string") void cleanupOcrAsset(removed.content);
    }

    function triggerQuickCaptureCamera(key: string) {
        const inputEl = document.getElementById(`lv-cap-camera-${key}`) as HTMLInputElement | null;
        void capturePhotoFromDevice({
            DialogCls: Dialog,
            t,
            showMessageFn: showMessage,
            fallbackFileInput: () => inputEl?.click(),
            onFileCaptured: async (file) => {
                const prepared = await preparePhotoFile(file);
                addAssetFiles(key, [prepared]);
            },
        });
    }

    function previewThumb(node: HTMLImageElement, file: File) {
        let url = "";
        const bind = (f: File) => {
            if (url) { try { URL.revokeObjectURL(url); } catch { /* soft */ } url = ""; }
            if (f?.type?.startsWith("image/") && typeof URL !== "undefined" && typeof URL.createObjectURL === "function") {
                try { url = URL.createObjectURL(f); node.src = url; } catch { /* soft */ }
            }
        };
        bind(file);
        return {
            update(nextFile: File) { bind(nextFile); },
            destroy() { if (url) { try { URL.revokeObjectURL(url); } catch { /* soft */ } } },
        };
    }

    const filledCaptureCount = $derived.by(() => captureFields.filter((field: any) => {
        const value = values[field.key];
        return value !== undefined && value !== null && value !== "" && value !== false;
    }).length);

    function fieldDescriptionIds(field: ColumnDef): string | undefined {
        const ids = new Set<string>();
        if ((field.helpKey && fieldDetail(field.helpKey)) || (field.unitKey && fieldDetail(field.unitKey))) ids.add(`lv-cap-help-${field.key}`);
        if (fieldErrors[field.key]) ids.add(`lv-cap-error-${field.key}`);
        return ids.size ? [...ids].join(" ") : undefined;
    }
</script>

<div class="lv-capture-context" role="status" aria-live="polite">
    <div class="lv-capture-context__main">
        <span class="lv-capture-context__eyebrow">{t("capture.contextTitle")}</span>
        <strong>{modLabel(moduleId)}</strong>
    </div>
    <span class="lv-capture-context__count">{t("capture.fieldCount").replace("${filled}", String(filledCaptureCount)).replace("${total}", String(captureFields.length))}</span>
    <span class="lv-capture-context__hint">
        {activeTarget?.avId
            ? t("capture.contextHint").replace("${module}", modLabel(moduleId))
            : t("capture.noTarget").replace("${module}", modLabel(moduleId))}
    </span>
</div>
{#if moduleId === "medicine"}
    <div class="lv-frow">
        <label for="lv-cap-ocr-file">{t("capture.ocrMedicineLabel")}</label>
        <div class="lv-col-stretch" style="width:100%;">
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <button type="button" class="b3-button b3-button--outline" disabled={saving || ocrBusy} onclick={triggerOcrCamera}>
                    <UiIcon name="camera" size={13} /> <span>{ocrBusy ? t("capture.ocrReading") : t("capture.ocrMedicineBtn")}</span>
                </button>
                <input id="lv-cap-ocr-file" type="file" accept="image/*" capture="environment" aria-label={t("capture.ocrMedicineBtn")} style="display:none;" disabled={saving || ocrBusy} onchange={async (event) => {
                    const input = event.currentTarget as HTMLInputElement;
                    const raw = Array.from(input.files ?? []);
                    input.value = "";
                    if (!raw.length) return;
                    const prepared = await preparePhotoFile(raw[0]);
                    void runOcrAutofill(prepared);
                }} />
                <small class="lv-caption">{t("capture.ocrMedicineHint")}</small>
            </div>
        </div>
    </div>
{/if}
{#each captureFields as f (f.key)}
    <div class="lv-frow">
        {#if f.key === "name"}
            <label for="lv-cap-name">{fieldLabel(f)} <span class="lv-capture-required" aria-hidden="true">*</span><span class="lv-sr-only">{t("capture.required")}</span></label>
            <input bind:this={nameEl} id="lv-cap-name" class="b3-text-field" type="text"
                placeholder={fieldPlaceholder(f)} bind:value={values.name} disabled={saving} required={fieldRequired(f)}
                aria-invalid={fieldErrors.name ? "true" : undefined}
                aria-describedby={fieldDescriptionIds(f)}
                oninput={() => onClearFieldError(f.key)}
                onblur={handleNameBlur}
                onkeydown={handleEnterSave} />
        {:else}
            <label for="lv-cap-{f.key}">{fieldLabel(f)}{#if fieldRequired(f)} <span class="lv-capture-required" aria-hidden="true">*</span><span class="lv-sr-only">{t("capture.required")}</span>{/if}</label>
        {/if}
        {#if f.key !== "name" && f.type === "select"}
            {#if f.allowCustom}
                <input id="lv-cap-{f.key}" class="b3-text-field" type="text" list="lv-cap-choices-{f.key}" autocomplete="off"
                    value={fieldDisplayValue(f)} placeholder={t("ledger.categoryCustomPlaceholder")}
                    disabled={saving} required={fieldRequired(f)} aria-invalid={fieldErrors[f.key] ? "true" : undefined} aria-describedby={fieldDescriptionIds(f)}
                    oninput={(event) => { if (!shouldSyncComboboxInput(event)) return; applyFieldInput(f, (event.currentTarget as HTMLInputElement).value); }}
                    oncompositionend={(event) => { if (!shouldSyncComboboxInput(event)) return; applyFieldInput(f, (event.currentTarget as HTMLInputElement).value); }}
                    onchange={(event) => applyFieldInput(f, (event.currentTarget as HTMLInputElement).value)}
                    onkeydown={handleEnterSave} />
                <datalist id="lv-cap-choices-{f.key}">
                    {#each f.options ?? [] as opt (opt)}
                        <option value={optionLabel(f.key, opt)}></option>
                    {/each}
                </datalist>
            {:else}
                <select id="lv-cap-{f.key}" class="b3-select" bind:value={values[f.key]} disabled={saving} required={fieldRequired(f)} aria-invalid={fieldErrors[f.key] ? "true" : undefined} aria-describedby={fieldDescriptionIds(f)} onchange={() => onClearFieldError(f.key)}>
                    <option value="">{t("capture.selectOptional")}</option>
                    {#each f.options ?? [] as opt (opt)}
                        <option value={opt}>{t(`field.${f.key}.opt.${opt}`) !== `field.${f.key}.opt.${opt}` ? t(`field.${f.key}.opt.${opt}`) : opt}</option>
                    {/each}
                </select>
            {/if}
        {:else if f.key !== "name" && f.type === "relation"}
            <div id="lv-cap-chips-{f.key}" use:memberChips={{ id: `lv-cap-${f.key}`, members: plugin.settings?.members, value: values[f.key], disabled: saving, useAvItemId: true, allText: t("members.allFamily"), onChange: (v) => { values[f.key] = v; onClearFieldError(f.key); } }}></div>
        {:else if f.key !== "name" && f.type === "mSelect"}
            <div id="lv-cap-{f.key}" class="lv-mselect-editor fn__flex-1" use:tagEditor={{ colKey: f.key, t, value: values[f.key], disabled: saving, placeholder: t("capture.mSelectPlaceholder"), onChange: (v) => { values[f.key] = v; onClearFieldError(f.key); } }}></div>
            {#if (f.options ?? []).length > 0}
                <div class="lv-preset-tags" role="group" aria-label={fieldLabel(f)}>
                    {#each f.options ?? [] as opt (opt)}
                        <button type="button" class="lv-preset-tag" class:active={(Array.isArray(values[f.key]) ? values[f.key] : []).includes(opt)}
                            aria-pressed={(Array.isArray(values[f.key]) ? values[f.key] : []).includes(opt)}
                            disabled={saving} onclick={() => toggleMultiSelect(f.key, opt)}>{optionLabel(f.key, opt)}</button>
                    {/each}
                </div>
            {/if}
        {:else if f.key !== "name" && f.type === "date"}
            <input id="lv-cap-{f.key}" class="b3-text-field" type="date" bind:value={values[f.key]} disabled={saving} required={fieldRequired(f)} aria-invalid={fieldErrors[f.key] ? "true" : undefined} aria-describedby={fieldDescriptionIds(f)} oninput={() => onClearFieldError(f.key)} onkeydown={(event) => handleDateKeydown(event, f.key)} />
            <div class="lv-preset-tags">
                {#if isExpiryDateField(f)}
                    <button type="button" class="lv-preset-tag lv-preset-tag--expiry" onclick={() => applyExpiryPreset(f.key, "1y")}>{t("capture.presetExpiry1y")}</button>
                    <button type="button" class="lv-preset-tag lv-preset-tag--expiry" onclick={() => applyExpiryPreset(f.key, "6m")}>{t("capture.presetExpiry6m")}</button>
                    <button type="button" class="lv-preset-tag lv-preset-tag--expiry" onclick={() => applyExpiryPreset(f.key, "never")}>{t("capture.presetNever")}</button>
                {:else}
                    <button type="button" class="lv-preset-tag" onclick={() => applyDatePreset(f.key, 0)}>{t("capture.presetToday")}</button>
                    <button type="button" class="lv-preset-tag" onclick={() => applyDatePreset(f.key, 1)}>{t("capture.presetTomorrow")}</button>
                    <button type="button" class="lv-preset-tag" onclick={() => applyDatePreset(f.key, 7)}>{t("capture.presetNextWeek")}</button>
                {/if}
            </div>
        {:else if f.key !== "name" && f.type === "number"}
            <input id="lv-cap-{f.key}" class="b3-text-field" type="number" inputMode={numberInputMode(f)} min={f.min} max={f.max} step={f.step ?? "any"} placeholder={fieldPlaceholder(f)} bind:value={values[f.key]} disabled={saving} required={fieldRequired(f)} aria-invalid={fieldErrors[f.key] ? "true" : undefined} aria-describedby={fieldDescriptionIds(f)} oninput={() => onClearFieldError(f.key)} onkeydown={handleEnterSave} />
        {:else if f.key !== "name" && f.type === "checkbox"}
            <input id="lv-cap-{f.key}" class="b3-switch" type="checkbox" checked={values[f.key] === true} disabled={saving} required={fieldRequired(f)} aria-invalid={fieldErrors[f.key] ? "true" : undefined} aria-describedby={fieldDescriptionIds(f)} onchange={(event) => { values[f.key] = event.currentTarget.checked; onClearFieldError(f.key); }} />
        {:else if f.key !== "name" && f.type === "mAsset"}
            <div class="lv-record-file-picker" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <button type="button" class="b3-button b3-button--outline" disabled={saving} onclick={() => triggerQuickCaptureCamera(f.key)}>
                    <UiIcon name="camera" size={13} /> <span>{t("ledger.takePhoto")}</span>
                </button>
                <input id="lv-cap-camera-{f.key}" type="file" accept="image/*" capture="environment" aria-label={t("ledger.takePhoto")} style="display:none;" disabled={saving} onchange={async (event) => {
                    const raw = Array.from((event.currentTarget as HTMLInputElement).files ?? []);
                    (event.currentTarget as HTMLInputElement).value = "";
                    const prepared = await Promise.all(raw.map((file) => preparePhotoFile(file)));
                    addAssetFiles(f.key, prepared);
                }} />
                <label class="b3-button b3-button--outline lv-record-file-btn" for="lv-cap-{f.key}">
                    <UiIcon name="upload" size={13} /> <span>{t("ledger.uploadLocal")}</span>
                </label>
                <input id="lv-cap-{f.key}" type="file" multiple accept={moduleId === "vehicles" && f.key === "attachments" ? "image/*" : "image/*,.pdf"} style="display:none;" disabled={saving} onchange={async (event) => {
                    const raw = Array.from((event.currentTarget as HTMLInputElement).files ?? []);
                    (event.currentTarget as HTMLInputElement).value = "";
                    const prepared = await Promise.all(raw.map((file) => preparePhotoFile(file)));
                    addAssetFiles(f.key, prepared);
                }} />
            </div>
            {#if Array.isArray(values[f.key]) && values[f.key].length > 0}
                <div class="lv-record-file-list">
                    {#each values[f.key] as file, idx (`${file.name}:${file.size}:${idx}`)}
                        <div class="lv-record-file-item">
                            {#if file.type?.startsWith("image/")}
                                <img use:previewThumb={file} alt={t("capture.cameraPreviewAlt")} style="width:36px;height:36px;object-fit:cover;border-radius:6px;flex:none;" />
                            {/if}
                            <span>{file.name}</span>
                            <button type="button" class="b3-button b3-button--text" onclick={() => removeAssetFile(f.key, idx)} disabled={saving}>{t("delete")}</button>
                        </div>
                    {/each}
                </div>
            {/if}
        {:else if f.key !== "name"}
            <input id="lv-cap-{f.key}" class="b3-text-field" type={f.type === "url" ? "url" : "text"} placeholder={fieldPlaceholder(f)} bind:value={values[f.key]} disabled={saving} required={fieldRequired(f)} aria-invalid={fieldErrors[f.key] ? "true" : undefined} aria-describedby={fieldDescriptionIds(f)} oninput={() => onClearFieldError(f.key)} onkeydown={handleEnterSave} />
            {#if (f.key === "contact" || (moduleId === "favors" && f.key === "person")) && getContactsBridge()}
                <button type="button" class="b3-button b3-button--outline lv-btn-text-sm" style="margin-top:4px;align-self:flex-start;" disabled={saving}
                    onclick={() => openContactPicker({ t: (k, v) => { let s = t(k); if (v) for (const [a, b] of Object.entries(v)) s = s.replace(`\${${a}}`, b); return s; }, showMessage }, (snap) => { values[f.key] = snap; onClearFieldError(f.key); })}>
                    <UiIcon name="users" size={12} /> {t("ledger.pickContact")}
                </button>
            {/if}
            {#if f.key === "location" || f.key === "store_place"}
                <div class="lv-preset-tags">
                    {#each locationPresets as loc (loc)}
                        <button type="button" class="lv-preset-tag" onclick={() => applyLocationPreset(f.key, loc)}>{loc}</button>
                    {/each}
                </div>
            {/if}
            {#if moduleId === "software" && f.key === "url"}
                <div class="lv-preset-tags" style="align-items:center;">
                    <button type="button" class="b3-button b3-button--outline lv-btn-text-sm" disabled={saving || githubFetching} onclick={() => handleGithubFetch(f.key)}>
                        <UiIcon name="sparkle" size={12} /> {githubFetching ? t("software.fetching") : t("software.fetchGithub")}
                    </button>
                    <small class="lv-caption">{t("software.fetchGithubTip")}</small>
                </div>
                {#if githubFetchMessage}<small class="lv-capture-field-error" role="alert">{githubFetchMessage}</small>{/if}
            {/if}
        {/if}
        {#if f.key !== "name" && (fieldDetail(f.helpKey) || fieldDetail(f.unitKey))}
            <small id="lv-cap-help-{f.key}" class="lv-capture-field-hint">
                {fieldDetail(f.helpKey)}{#if fieldDetail(f.helpKey) && fieldDetail(f.unitKey)} · {/if}{#if fieldDetail(f.unitKey)}{t("capture.unitLabel")}：{fieldDetail(f.unitKey)}{/if}
            </small>
        {/if}
        {#if fieldErrors[f.key]}<small id="lv-cap-error-{f.key}" class="lv-capture-field-error">{fieldErrors[f.key]}</small>{/if}
    </div>
{/each}
{#each assetFields as af (af.key)}
    <div class="lv-frow">
        <label for="lv-cap-{af.key}">{fieldLabel(af)}</label>
        <div class="lv-col-stretch" style="width:100%;">
            <div class="lv-record-file-picker" style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <button type="button" class="b3-button b3-button--outline" disabled={saving} onclick={() => triggerQuickCaptureCamera(af.key)}>
                    <UiIcon name="camera" size={13} /> <span>{t("ledger.takePhoto")}</span>
                </button>
                <input id="lv-cap-camera-{af.key}" type="file" accept="image/*" capture="environment" aria-label={t("ledger.takePhoto")} style="display:none;" disabled={saving} onchange={async (event) => {
                    const raw = Array.from((event.currentTarget as HTMLInputElement).files ?? []);
                    (event.currentTarget as HTMLInputElement).value = "";
                    const prepared = await Promise.all(raw.map((file) => preparePhotoFile(file)));
                    addAssetFiles(af.key, prepared);
                }} />
                <label class="b3-button b3-button--outline lv-record-file-btn" for="lv-cap-{af.key}">
                    <UiIcon name="upload" size={13} /> <span>{t("ledger.uploadLocal")}</span>
                </label>
                <input id="lv-cap-{af.key}" type="file" multiple accept={moduleId === "vehicles" && af.key === "attachments" ? "image/*" : "image/*,.pdf"} style="display:none;" disabled={saving} onchange={async (event) => {
                    const raw = Array.from((event.currentTarget as HTMLInputElement).files ?? []);
                    (event.currentTarget as HTMLInputElement).value = "";
                    const prepared = await Promise.all(raw.map((file) => preparePhotoFile(file)));
                    addAssetFiles(af.key, prepared);
                }} />
            </div>
            {#if Array.isArray(values[af.key]) && values[af.key].length > 0}
                <div class="lv-record-file-list" style="margin-top:6px;">
                    {#each values[af.key] as file, idx (`${file.name}:${file.size}:${idx}`)}
                        <div class="lv-record-file-item">
                            {#if file.type?.startsWith("image/")}
                                <img use:previewThumb={file} alt={t("capture.cameraPreviewAlt")} style="width:36px;height:36px;object-fit:cover;border-radius:6px;flex:none;" />
                            {/if}
                            <span>{file.name}</span>
                            <button type="button" class="b3-button b3-button--text" onclick={() => removeAssetFile(af.key, idx)} disabled={saving}>{t("delete")}</button>
                        </div>
                    {/each}
                </div>
            {/if}
        </div>
    </div>
{/each}
{#if ocrBusy || ocrMessage}
    <div class="lv-caption" role="status" aria-live="polite" data-testid="quick-capture-ocr-status" style="align-self:flex-start;">{ocrBusy ? t("capture.ocrReading") : ocrMessage}</div>
{/if}
{#if saving}<span class="lv-caption lv-capture-saving" role="status" aria-live="polite">{t("ledger.saving")}</span>{/if}
{#if saveError}
    <span class="lv-caption lv-capture-error-summary" role="alert" aria-live="assertive"><UiIcon name="alert" size={13} /> {saveError}</span>
{/if}
<div class="lv-keep-context-wrap">
    <label class="lv-keep-context-label" title={showDesktopAltK ? `${t("capture.keepContext")} (Alt+K)` : t("capture.keepContext")}>
        <input type="checkbox" class="b3-switch lv-keep-context-switch" bind:checked={keepContext} aria-label={showDesktopAltK ? `${t("capture.keepContext")} (Alt+K)` : t("capture.keepContext")} />
        <span class="lv-caption lv-keep-context-text">{t("capture.keepContext")}{#if showDesktopAltK} <span class="lv-keep-context-sub">(Alt+K)</span>{/if}</span>
    </label>
    {#if identityPending}
        <button type="button" class="b3-button b3-button--text lv-discard-uncertain" onclick={onDiscardUncertain}>{t("capture.discardUncertain")}</button>
    {/if}
</div>
