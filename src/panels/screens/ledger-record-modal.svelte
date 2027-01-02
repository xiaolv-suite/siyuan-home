<script lang="ts">
    import { isImeComposing } from "@/libs/core/lv-ime";
    import { formatUserKernelError } from "@/core/siyuan-transport";
    import { RowIdentityPendingError } from "@/core/siyuan";
    import { showMessage, lvSurfaceStack } from "@/libs/notice";
    import { confirm } from "@/libs/dialog";
    import { notifyUndo } from "@/core/undo-action";
    import { localDateKey } from "@/core/hub/rule";
    import type { HomePluginLike } from "@/types/plugin";
    import { parseIdNumber } from "@/core/idcard";
    import { getCertificateProfile, type ColumnDef } from "@/core/schema";
    import { getCaptureFields, getFormFields, getFieldPlaceholder, filterHealthCategoryFields } from "@/core/capture";
    import { canonicalSelectValue, selectDisplayValue, shouldSyncComboboxInput } from "@/core/select-options";
    import { executeLedgerRecordSave, smartExtractTitleFields } from "@/core/ledger-record-saver";
    import {
        getCertificateScalarCols,
        getQuickAssetCols,
        hasAnyFormInput,
        hasCertExclusiveDraft,
        canSubmitRecord,
        prepareCategoryChange,
        validateFieldInput,
        shouldResetDraftForModule,
        numberInputMode,
        applyTemplateDefaults,
        pickContinueContext,
    } from "@/core/ledger-record-view-model";
    import LedgerRecordAttachments from "./ledger-record-attachments.svelte";
    import LedgerRecordMore from "./ledger-record-more.svelte";
    import LedgerRecordFoot from "./ledger-record-foot.svelte";
    import UiIcon from "@/ui/icon.svelte";
    import { memberChips } from "@/core/members";
    import { hasBlockingDialogAbove, isLvHomeMobileViewport } from "@/core/dialog-a11y";
    import { setHomeSheetLayer } from "@/core/sheet-layer";
    import { getContactsBridge, openContactPicker } from "@/libs/contact-picker";
    import { resolveExpiryPreset, stepExpiryDateKey } from "@/core/dateparse";
    import { tagEditor } from "@/core/tag-editor";
    import {
        fetchGithubRepoInfo,
        findSoftwareDuplicates,
        parseGithubRepo,
        createSoftwareDetailDoc,
        linkSoftwareToMembership,
    } from "@/core/software";

    let {
        plugin,
        active,
        ref,
        rows = [],
        avCols = [],
        dynamicLocations = [],
        columnSuggestions = {},
        currentLedgerTemplates = [],
        t,
        open = $bindable(false),
        onRecordSaved,
    }: {
        plugin: HomePluginLike;
        active: string;
        ref?: { avId?: string; docId?: string; columns?: Record<string, string> };
        rows?: any[];
        avCols?: any[];
        dynamicLocations?: string[];
        columnSuggestions?: Record<string, string[]>;
        currentLedgerTemplates?: any[];
        t: (k: string) => string;
        open: boolean;
        onRecordSaved?: (info: { docId?: string; name: string; module: string; discarded?: boolean; partial?: boolean }) => Promise<void> | void;
    } = $props();

    const tr = (key: string, fallback: string): string => {
        try {
            const value = t(key);
            return typeof value === "string" && value && value !== key ? value : fallback;
        } catch {
            return fallback;
        }
    };

    const captureCols = $derived.by(() => getCaptureFields(plugin.schemaCatalog?.[active]));
    const schemaCols = $derived(plugin.schemaCatalog?.[active]?.columns ?? []);
    const missingSchemaCols = $derived.by(() => {
        if (!ref?.columns || avCols.length === 0) return [] as ColumnDef[];
        const existingIds = new Set(avCols.map((c: any) => c?.id));
        return schemaCols.filter((sc) => {
            const registeredId = ref.columns?.[sc.key];
            return !registeredId || !existingIds.has(registeredId);
        });
    });
    const supportableCols = $derived.by(() => {
        const fields = getFormFields(plugin.schemaCatalog?.[active]).filter((field) =>
            !(active === "certs" && field.key.startsWith("x_cert_"))
            && !(field.type === "relation" && field.key !== "member"));
        return filterHealthCategoryFields(fields, active, form.category, form);
    });
    const captureKeys = $derived(new Set(captureCols.map((field) => field.key)));
    const additionalCols = $derived(supportableCols.filter((field) =>
        !captureKeys.has(field.key)
        && !(active === "certs" && (field.key.startsWith("x_cert_")
            || ["holder_no", "issue_date", "issuance_rule", "store_place", "location", "copy_location", "note", "due"].includes(field.key)))));

    let form: Record<string, any> = $state({});
    let draftModuleId = $state("");
    let nameInput: HTMLInputElement | undefined = $state();
    let modalEl: HTMLDivElement | undefined = $state();
    let sheetBodyEl: HTMLDivElement | undefined = $state();
    let keyboardOpen = $state(false);
    let modalStyle = $state("");
    let baseViewportH = 0;
    let closeAfterSave = $state(true);
    let keepContext = $state(false);
    let newRecordTrigger: HTMLElement | null = null;
    let saving = $state(false);
    let saveError = $state("");
    let validationAttempted = $state(false);
    let identityPending = $state(false);
    let pendingItemID = $state<string | null>(null);
    let recordOperationKey = $state<string | null>(null);
    let rowIdentity = $state.raw<import("@/core/siyuan").DetachedRowIdentity | undefined>(undefined);
    let duplicateConfirmPending = $state(false);

    function focusRecordModalStart() {
        requestAnimationFrame(() => {
            if (isLvHomeMobileViewport()) {
                const modal = modalEl ?? document.querySelector<HTMLElement>(".lv-record-modal.open[role='dialog']");
                modal?.focus();
                return;
            }
            nameInput?.focus();
        });
    }

    let wasOpen = false;
    $effect(() => {
        if (open && !wasOpen) {
            wasOpen = true;
            baseViewportH = Math.max(window.innerHeight || 0, window.visualViewport?.height || 0);
            document.querySelector(".lv-main-stage")?.classList.add("lv-scroll-locked");
            document.querySelector(".lv-home")?.classList.add("lv-scroll-locked");
            if (!newRecordTrigger && document.activeElement instanceof HTMLElement) {
                newRecordTrigger = document.activeElement;
            }
            focusRecordModalStart();
        } else if (!open && wasOpen) {
            wasOpen = false;
            keyboardOpen = false;
            modalStyle = "";
            document.querySelector(".lv-main-stage")?.classList.remove("lv-scroll-locked");
            document.querySelector(".lv-home")?.classList.remove("lv-scroll-locked");
            restoreNewRecordFocus();
        }
    });

    /** 软键盘/visualViewport 缩小时把弹层收进可视区，并把聚焦字段滚进可见滚动区（关闭后还原）。 */
    function scrollFocusedFieldIntoView() {
        if (!open || !modalEl || !sheetBodyEl) return;
        const active = document.activeElement as HTMLElement | null;
        if (!active || !sheetBodyEl.contains(active)) return;
        const target = (active.closest(".lv-record-field") as HTMLElement | null) || active;
        const br = sheetBodyEl.getBoundingClientRect();
        const er = target.getBoundingClientRect();
        if (er.width === 0 || er.height === 0) return;
        const pad = 14;
        if (er.top < br.top + pad) sheetBodyEl.scrollTop += er.top - br.top - pad;
        else if (er.bottom > br.bottom - pad) sheetBodyEl.scrollTop += er.bottom - br.bottom + pad;
    }

    $effect(() => {
        if (!open || typeof window === "undefined") {
            keyboardOpen = false;
            modalStyle = "";
            return;
        }
        const vv = window.visualViewport;
        const scheduleScroll = () => {
            requestAnimationFrame(() => requestAnimationFrame(() => scrollFocusedFieldIntoView()));
        };
        const sync = () => {
            const vh = Math.round((vv && Number.isFinite(vv.height) ? vv.height : window.innerHeight) || 0);
            if (!baseViewportH || vh > baseViewportH) baseViewportH = Math.max(baseViewportH, vh, window.innerHeight || 0);
            const kb = baseViewportH > 0 && vh > 0 && baseViewportH - vh > 110;
            keyboardOpen = kb;
            if (kb && vv) {
                modalStyle = `top:${Math.max(0, Math.round(vv.offsetTop || 0))}px;height:${vh}px;bottom:auto;`;
            } else {
                modalStyle = "";
            }
            scheduleScroll();
        };
        sync();
        vv?.addEventListener("resize", sync);
        vv?.addEventListener("scroll", sync);
        window.addEventListener("resize", sync);
        return () => {
            vv?.removeEventListener("resize", sync);
            vv?.removeEventListener("scroll", sync);
            window.removeEventListener("resize", sync);
        };
    });

    $effect(() => {
        if (!open) return;
        // topic#100 P1：与快速记录同口径——弹层打开期间通知横幅降层、移动端底栏让位。
        setHomeSheetLayer("ledger-record", true);
        return () => setHomeSheetLayer("ledger-record", false);
    });

    $effect(() => {
        if (!open) return;
        const popSurface = lvSurfaceStack.push({
            id: "lv-home-ledger-record-modal",
            type: "dialog",
            dismiss: () => {
                if (!open) return false;
                if (duplicateConfirmPending || hasBlockingDialogAbove(modalEl)) return false;
                if (saving) return "keep";
                closeNewRecord();
                return true;
            },
        });
        return () => {
            popSurface();
        };
    });

    const certificateProfile = $derived(active === "certs" && form.category ? getCertificateProfile(String(form.category)) : null);
    const certificateScalarCols = $derived(getCertificateScalarCols(plugin.schemaCatalog?.certs?.columns, certificateProfile));

    const idcardCheck = $derived.by(() => {
        const v = String(form.x_cert_id_number ?? "").trim();
        return v ? parseIdNumber(v) : null;
    });

    $effect(() => {
        const check = idcardCheck;
        if (check?.ok && check.sex && !form.x_cert_id_gender) form.x_cert_id_gender = check.sex;
    });

    const quickAssetCols = $derived(getQuickAssetCols(schemaCols, certificateProfile, active));

    let certificateFiles: Record<string, File[]> = $state({});
    let uploadedCertificateFiles: Record<string, { name: string; content: string }[]> = $state({});
    let lastCertificateCategory = $state("");

    function handleCertificateCategoryChange(category: string) {
        const hasDraft = active === "certs" && hasCertExclusiveDraft(form, certificateFiles, uploadedCertificateFiles, pendingItemID);
        const res = prepareCategoryChange(category, lastCertificateCategory, hasDraft, form, certificateFiles, uploadedCertificateFiles);
        if (res.blocked) {
            showMessage(t("ledger.categoryChangeBlocked"), 5000, "error");
            form = { ...form, category: lastCertificateCategory };
            return;
        }
        lastCertificateCategory = category;
        if (res.newForm) form = res.newForm;
        if (res.newFiles) certificateFiles = res.newFiles;
        if (res.newUploaded) uploadedCertificateFiles = res.newUploaded;
    }

    function fieldLabel(key: string): string {
        return t(`field.${key}`) !== `field.${key}` ? t(`field.${key}`) : key;
    }
    /** select 选项的展示标签（与 field.<key>.opt.<value> 同源） */
    function optionLabel(key: string, opt: string): string {
        return t(`field.${key}.opt.${opt}`) !== `field.${key}.opt.${opt}` ? t(`field.${key}.opt.${opt}`) : opt;
    }
    /** 「分类」combobox：已存枚举值显示标签，自定义值原样显示 */
    function fieldDisplayValue(field: ColumnDef): string {
        return selectDisplayValue(form[field.key], field.options ?? [], (opt) => optionLabel(field.key, opt));
    }
    /** 「分类」combobox：把用户输入（可能是标签）映射回枚举键；枚举外文本原样保留 */
    function applyFieldInput(field: ColumnDef, raw: string) {
        form[field.key] = canonicalSelectValue(raw, field.options ?? [], (opt) => optionLabel(field.key, opt));
    }
    function fieldMetaText(key: string | undefined): string {
        if (!key) return "";
        const value = t(key);
        return value === key ? "" : value;
    }
    function fieldMetaPlaceholder(field: ColumnDef): string {
        return getFieldPlaceholder(field, active, t);
    }
    function formFieldError(field: ColumnDef): string {
        if (!validationAttempted) return "";
        return validateFieldInput(field, form[field.key], plugin.settings.members, t);
    }

    function applyDatePreset(key: string, daysAhead: number) {
        const d = new Date();
        if (daysAhead) d.setDate(d.getDate() + daysAhead);
        form[key] = localDateKey(d);
    }

    function applyExpiryPreset(key: string, preset: "1y" | "6m" | "never") {
        form[key] = resolveExpiryPreset(preset);
    }

    /** 日期框方向键步进：↑/↓ 日，Shift+↑/↓ 月，Alt+↑/↓ 年。 */
    function handleDateKeydown(event: KeyboardEvent, key: string) {
        if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
        if (isImeComposing(event)) return;
        event.preventDefault();
        const direction: 1 | -1 = event.key === "ArrowUp" ? 1 : -1;
        const unit = event.altKey ? "year" : event.shiftKey ? "month" : "day";
        form[key] = stepExpiryDateKey(form[key], direction, unit);
    }

    const EXPIRY_DATE_KEYS = new Set(["expiry", "due", "next_pay", "vaccine_due", "deworm_due", "pay_day", "next_service", "warranty_expiry"]);
    function isExpiryDateField(field: ColumnDef): boolean {
        return EXPIRY_DATE_KEYS.has(field.key);
    }

    function focusCaptureField(key: string) {
        const control = document.getElementById(`lv-new-${key}`);
        const collapsed = control?.closest("details");
        if (collapsed instanceof HTMLDetailsElement) collapsed.open = true;
        requestAnimationFrame(() => control?.focus());
    }

    export function openNewRecordModal(initialForm?: Record<string, any>) {
        const targetRef = ref?.avId ? ref : plugin.settings?.dbRefs?.[active];
        if (!targetRef?.avId) {
            if (typeof plugin.repairModule === "function") {
                showMessage(tr("wiz.provisioningShort", "正在初始化台账..."), 3000, "info");
                void plugin.repairModule(active).then(() => {
                    const freshRef = plugin.settings?.dbRefs?.[active];
                    if (freshRef?.avId) {
                        openNewRecordModal(initialForm);
                    } else {
                        showMessage(t("ledger.notProvisionedHint"), 4500, "info");
                    }
                }).catch(() => {
                    showMessage(t("ledger.notProvisionedHint"), 4500, "info");
                });
                return;
            }
            showMessage(t("ledger.notProvisionedHint"), 4500, "info");
            return;
        }
        newRecordTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        if (shouldResetDraftForModule(draftModuleId, active, Boolean(initialForm))) {
            resetForm();
        }
        draftModuleId = active;
        validationAttempted = false;
        saveError = "";
        softwareNotice = "";
        softwareNoticeKind = "info";
        if (initialForm) form = { ...initialForm };
        open = true;
        focusRecordModalStart();
    }

    function restoreNewRecordFocus() {
        const trigger = newRecordTrigger;
        newRecordTrigger = null;
        requestAnimationFrame(() => {
            if (trigger?.isConnected && !trigger.closest("[inert]")) trigger.focus();
        });
    }

    export function closeNewRecord() {
        if (saving) return;
        open = false;
        restoreNewRecordFocus();
    }

    function openPendingLedger() {
        if (!ref?.docId) return;
        closeNewRecord();
        plugin.showTabDocs(ref.docId);
    }

    function discardUncertainDraft() {
        resetForm();
        showMessage(t("ledger.uncertainDraftDiscarded"), 6000, "error");
    }

    function clearNewRecord() {
        if (pendingItemID) {
            void discardPartialRecord();
            return;
        }
        if (!hasAnyInput) {
            resetForm();
            return;
        }
        const snapshot = {
            form: { ...form },
            draftModuleId,
            lastCertificateCategory,
            certificateFiles: { ...certificateFiles },
            uploadedCertificateFiles: { ...uploadedCertificateFiles },
            saveError,
            validationAttempted,
            identityPending,
            pendingItemID,
            recordOperationKey,
            rowIdentity,
        };
        resetForm();
        notifyUndo({
            t,
            message: t("ledger.draftCleared"),
            onUndo: () => {
                form = snapshot.form;
                draftModuleId = snapshot.draftModuleId;
                lastCertificateCategory = snapshot.lastCertificateCategory;
                certificateFiles = snapshot.certificateFiles;
                uploadedCertificateFiles = snapshot.uploadedCertificateFiles;
                saveError = snapshot.saveError;
                validationAttempted = snapshot.validationAttempted;
                identityPending = snapshot.identityPending;
                pendingItemID = snapshot.pendingItemID;
                recordOperationKey = snapshot.recordOperationKey;
                rowIdentity = snapshot.rowIdentity;
            },
        });
    }

    async function discardPartialRecord() {
        if (!pendingItemID || !ref?.avId || saving || identityPending) return;
        confirm(t("ledger.discardPartial"), t("ledger.discardPartialConfirm"), async () => {
            saving = true;
            try {
                const { removeLedgerRows } = await import("@/core/siyuan");
                await removeLedgerRows(ref!.avId!, [pendingItemID!], { idempotencyKey: `ledger:discard:${pendingItemID}` });
                resetForm();
                if (onRecordSaved) await onRecordSaved({ docId: ref?.docId, name: "", module: active, discarded: true });
                showMessage(t("ledger.discardPartialDone"), 3000, "info");
            } catch (e) {
                showMessage(t("ledger.discardPartialFailed").replace("${msg}", formatUserKernelError(e)), 6000, "error");
            } finally {
                saving = false;
            }
        });
    }

    function saveNewRecord(continueAfter: boolean) {
        if (saving) return;
        identityPending = false;
        closeAfterSave = !continueAfter;
        void createRow();
    }

    const hasAnyInput = $derived(hasAnyFormInput(supportableCols, certificateScalarCols, quickAssetCols, form, certificateFiles, uploadedCertificateFiles));
    const nameMissing = $derived(hasAnyInput && !(form.name && String(form.name).trim()));
    const canSubmitNewRecord = $derived(canSubmitRecord(saving, form.name, hasAnyInput, active, form.category));

    function resetForm() {
        form = {};
        draftModuleId = active;
        lastCertificateCategory = "";
        certificateFiles = {};
        uploadedCertificateFiles = {};
        saveError = ""; validationAttempted = false; identityPending = false; pendingItemID = null; recordOperationKey = null; rowIdentity = undefined;
    }

    function applyLedgerTemplate(tpl: any) {
        const defaults = (tpl.values ?? tpl.fields ?? {}) as Record<string, any>;
        const categoryWasBlank = !form.category;
        form = applyTemplateDefaults(form, defaults);
        if (active === "certs" && categoryWasBlank && defaults.category) {
            handleCertificateCategoryChange(String(defaults.category));
        }
        if (tpl.files?.length && active === "certs") {
            const previous = certificateFiles["attachments"] ?? [];
            certificateFiles = { ...certificateFiles, attachments: [...previous, ...tpl.files] };
        }
        nameInput?.focus();
    }

    function handleNewRecordNameBlur() {
        if (!form.name || typeof form.name !== "string") return;
        const res = smartExtractTitleFields(form.name, schemaCols);
        if (res.cleanTitle !== form.name) {
            form.name = res.cleanTitle;
            if (res.dateColKey && res.extractedDate && !form[res.dateColKey]) {
                form[res.dateColKey] = res.extractedDate;
            }
            if (res.numColKey && res.extractedAmount !== undefined && !form[res.numColKey]) {
                form[res.numColKey] = res.extractedAmount;
            }
        }
    }

    async function createRow() {
        handleNewRecordNameBlur();
        const effectiveRef = ref?.avId ? ref : plugin.settings?.dbRefs?.[active];
        if (!effectiveRef?.avId || saving || identityPending || duplicateConfirmPending) return;
        if (plugin.runtime?.guestModeActive) {
            showMessage(t("guest.writeBlocked"), 4000, "info");
            return;
        }
        validationAttempted = true;
        if (!hasAnyInput) {
            nameInput?.focus();
            showMessage(t("ledger.nameRequired"), 4000, "info");
            return;
        }
        if (nameMissing) {
            saveError = t("ledger.nameRequired");
            showMessage(saveError, 4000, "error");
            return;
        }
        if (active === "certs" && certificateProfile?.category === "id" && String(form.x_cert_id_number ?? "").trim() && idcardCheck && !idcardCheck.ok) {
            saveError = t("ledger.idcardBad").replace("${reason}", t(`ledger.idcardReason.${idcardCheck.reason ?? "format"}`));
            focusCaptureField("x_cert_id_number");
            showMessage(saveError, 4500, "error");
            return;
        }
        const fieldsToValidate = active === "certs"
            ? [...supportableCols, ...(certificateScalarCols as ColumnDef[])]
            : supportableCols;
        for (const field of fieldsToValidate) {
            const error = formFieldError(field);
            if (!error) continue;
            saveError = error;
            focusCaptureField(field.key);
            showMessage(saveError, 4500, "error");
            return;
        }
        const dupName = String(form.name ?? "").trim();
        const nameKey = effectiveRef.columns?.name;
        if (dupName && !pendingItemID && !rowIdentity?.submitted && nameKey) {
            const dupCount = rows.filter((r) => String(r.cells?.[nameKey]?.block?.content ?? r.cells?.[nameKey]?.text?.content ?? "").trim() === dupName).length;
            if (dupCount > 0) {
                duplicateConfirmPending = true;
                confirm(
                    t("ledger.dupTitle"),
                    t("ledger.dupBody").replace("${name}", dupName).replace("${n}", String(dupCount)),
                    () => { duplicateConfirmPending = false; void doCreateRow(); },
                    () => { duplicateConfirmPending = false; },
                );
                return;
            }
        }
        // 软件库：按规范化 URL / GitHub owner/repo 查重（大小写、协议、www、尾斜杠、.git 视为同一软件）
        const dupUrl = String(form.url ?? "").trim();
        const urlKey = effectiveRef.columns?.url;
        if (active === "software" && dupUrl && !pendingItemID && !rowIdentity?.submitted && urlKey) {
            const existing = rows.map((r) => ({
                name: String(r.cells?.[nameKey]?.block?.content ?? r.cells?.[nameKey]?.text?.content ?? "").trim(),
                url: String(r.cells?.[urlKey]?.url?.content ?? r.cells?.[urlKey]?.text?.content ?? "").trim(),
            }));
            const dup = findSoftwareDuplicates(existing, dupUrl);
            if (dup.length > 0 && dup[0].name !== dupName) {
                duplicateConfirmPending = true;
                confirm(
                    t("software.dupTitle"),
                    t("software.dupBody").replace("${name}", dup[0].name || dupUrl),
                    () => { duplicateConfirmPending = false; void doCreateRow(); },
                    () => { duplicateConfirmPending = false; },
                );
                return;
            }
        }
        await doCreateRow();
    }

    async function doCreateRow() {
        const effectiveRef = ref?.avId ? ref : plugin.settings?.dbRefs?.[active];
        if (!effectiveRef?.avId || saving) return;
        const hadIdentityPending = identityPending;
        if (!recordOperationKey) {
            try { recordOperationKey = `ledger:${crypto.randomUUID()}`; }
            catch { recordOperationKey = `ledger:${Date.now().toString(36)}:${Math.random().toString(36).slice(2)}`; }
        }
        rowIdentity ??= { avID: effectiveRef.avId, desiredItemID: "", before: [], submitted: false };
        identityPending = false;
        saving = true;
        saveError = "";

        try {
            const res = await executeLedgerRecordSave({
                plugin,
                active,
                ref: effectiveRef as { avId: string; docId?: string; columns?: Record<string, string> },
                form,
                supportableCols,
                certificateScalarCols,
                quickAssetCols,
                certificateFiles,
                uploadedCertificateFiles,
                missingSchemaCols,
                pendingItemID,
                hadIdentityPending,
                recordOperationKey,
                rowIdentity,
                t,
            });

            pendingItemID = res.itemID ?? pendingItemID;
            recordOperationKey = res.recordOperationKey;
            if (res.remainingFiles) certificateFiles = res.remainingFiles;
            if (res.uploadedFiles) uploadedCertificateFiles = res.uploadedFiles;

            if (!res.success && res.error) {
                // H1b：写入前校验失败（成员关联失效等）——整单未写入，直接显示明确原因
                saveError = res.error;
                showMessage(saveError, 6000, "error");
            } else if (!res.success && res.failedFields.length > 0) {
                saveError = t("ledger.savePartial").replace("${fields}", res.failedFields.join(", "));
                const { coalescedNotify } = await import("@/libs/notify-queue");
                coalescedNotify("ledger-save-error", () => showMessage(saveError, 6000, "error"));
                // 行已创建、仅部分字段失败：必须让列表刷新，否则新行不可见，
                // 用户会重录同名记录并绕过基于旧 rows 的重名校验。
                if (onRecordSaved) {
                    await onRecordSaved({ docId: ref?.docId, name: res.savedName, module: active, partial: true });
                }
            } else {
                const savedName = res.savedName;
                if (closeAfterSave) {
                    resetForm();
                    open = false;
                    restoreNewRecordFocus();
                } else {
                    const retained = keepContext ? pickContinueContext(form) : undefined;
                    resetForm();
                    if (retained) {
                        form = { ...retained };
                        if (active === "certs" && retained.category) lastCertificateCategory = String(retained.category);
                    }
                    showMessage(t("capture.savedEvent") + (savedName ? ` (${savedName})` : ""), 2500, "info");
                    focusRecordModalStart();
                }
                if (onRecordSaved) {
                    await onRecordSaved({ docId: ref?.docId, name: savedName, module: active });
                }
            }
        } catch (e) {
            if (e instanceof RowIdentityPendingError) {
                identityPending = true;
                saveError = t("ledger.savePending");
            } else {
                saveError = t("ledger.saveFailed").replace("${msg}", formatUserKernelError(e));
            }
            showMessage(saveError, 6000, "error");
        } finally {
            saving = false;
        }
    }

    let softwareBusy = $state<"" | "github" | "doc" | "membership">("");
    let softwareNotice = $state("");
    let softwareNoticeKind = $state<"info" | "error">("info");

    function setSoftwareNotice(message: string, kind: "info" | "error" = "info") {
        softwareNotice = message;
        softwareNoticeKind = kind;
    }

    async function handleSoftwareGithubFetch() {
        if (softwareBusy) return;
        const raw = String(form.url ?? "").trim();
        if (!parseGithubRepo(raw)) {
            setSoftwareNotice(t("software.fetchGithubUnsupported"), "error");
            return;
        }
        softwareBusy = "github";
        setSoftwareNotice("");
        try {
            const res = await fetchGithubRepoInfo(raw);
            if ("error" in res) {
                const key = `software.fetchReason.${res.error}`;
                const reason = t(key) !== key ? t(key) : res.error;
                setSoftwareNotice(t("software.fetchGithubFail").replace("${reason}", reason), "error");
                return;
            }
            if (!/^https?:\/\//i.test(String(form.url ?? "").trim())) form.url = res.data.htmlUrl;
            form.github_repo = res.data.fullName;
            form.license = res.data.license;
            form.github_summary = res.data.summary;
            if (!String(form.summary ?? "").trim()) form.summary = res.data.summary;
            setSoftwareNotice(t("software.fetchGithubOk"), "info");
            showMessage(t("software.fetchGithubOk"), 2500, "info");
        } finally {
            softwareBusy = "";
        }
    }

    async function handleSoftwareCreateDetailDoc() {
        if (softwareBusy) return;
        const effectiveRef = ref?.avId ? ref : plugin.settings?.dbRefs?.[active];
        if (!effectiveRef?.avId) return;
        softwareBusy = "doc";
        setSoftwareNotice("");
        try {
            const res = await createSoftwareDetailDoc({ plugin, ref: effectiveRef, fields: { ...form }, t });
            form.detail_doc = res.docId;
            // 行已存在时立即回写；新建草稿场景在保存时随表单一并写入
            if (pendingItemID && effectiveRef.columns?.detail_doc) {
                const { setCellResilient } = await import("@/core/siyuan");
                await setCellResilient({
                    avID: effectiveRef.avId,
                    keyID: effectiveRef.columns.detail_doc,
                    itemID: pendingItemID,
                    value: { type: "text", text: { content: res.docId } },
                    plugin,
                    moduleId: "software",
                    colKey: "detail_doc",
                    ref: effectiveRef as any,
                    requestOptions: { idempotencyKey: `software-detail-doc:${pendingItemID}:${res.docId}` },
                });
                if (onRecordSaved) await onRecordSaved({ docId: ref?.docId, name: String(form.name ?? ""), module: active, partial: true });
            }
            const msg = `${t("software.createDetailDocOk")} · ${t("software.detailDocCreated").replace("${id}", res.docId)}`;
            setSoftwareNotice(msg, "info");
            showMessage(msg, 3000, "info");
        } catch (e) {
            const msg = t("software.createDetailDocFailed").replace("${msg}", formatUserKernelError(e));
            setSoftwareNotice(msg, "error");
            showMessage(msg, 5000, "error");
        } finally {
            softwareBusy = "";
        }
    }

    async function handleSoftwareLinkMembership() {
        if (softwareBusy) return;
        softwareBusy = "membership";
        setSoftwareNotice("");
        try {
            const res = await linkSoftwareToMembership({ plugin, fields: { ...form }, t });
            if ("error" in res) {
                setSoftwareNotice(res.error, "error");
                showMessage(res.error, 5000, "error");
                return;
            }
            form.membership_ref = res.membershipId;
            const msg = t("software.linkMembershipOk").replace("${name}", res.name);
            setSoftwareNotice(msg, "info");
            showMessage(msg, 3500, "info");
        } catch (e) {
            const msg = t("software.linkMembershipFailed").replace("${msg}", formatUserKernelError(e));
            setSoftwareNotice(msg, "error");
            showMessage(msg, 5000, "error");
        } finally {
            softwareBusy = "";
        }
    }

    function handleFieldEnter(event: KeyboardEvent) {
        if (event.key !== "Enter" || isImeComposing(event)) return;
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (saving || identityPending || duplicateConfirmPending) return;
        event.preventDefault();
        saveNewRecord(false);
    }

    const showDesktopAltK = $derived.by(() => {
        if (typeof window === "undefined") return true;
        const coarse = Boolean(window.matchMedia?.("(pointer: coarse)")?.matches);
        return !coarse && (window.innerWidth || 1024) > 680;
    });

    function onNewRecordKeydown(event: KeyboardEvent) {
        if (!open) return;
        if (isImeComposing(event)) return;
        if (duplicateConfirmPending || hasBlockingDialogAbove(modalEl)) return;
        if (event.key === "Tab") {
            if (saving) {
                event.preventDefault();
                document.querySelector<HTMLElement>(".lv-record-modal.open[role='dialog']")?.focus();
                return;
            }
            const sheet = document.querySelector(".lv-record-modal.open .lv-sheet");
            if (sheet) {
                const focusables = Array.from(sheet.querySelectorAll<HTMLElement>('button, input, select, textarea, [tabindex]:not([tabindex="-1"])'))
                    .filter((el) => !el.hasAttribute("disabled") && el.getClientRects().length > 0);
                if (focusables.length > 0) {
                    const first = focusables[0];
                    const last = focusables[focusables.length - 1];
                    if (event.shiftKey && (document.activeElement === first || !sheet.contains(document.activeElement))) {
                        event.preventDefault();
                        last.focus();
                        return;
                    } else if (!event.shiftKey && document.activeElement === last) {
                        event.preventDefault();
                        first.focus();
                        return;
                    }
                }
            }
        }
        if (saving) return;
        if (event.altKey && (event.key === "k" || event.key === "K")) {
            event.preventDefault();
            keepContext = !keepContext;
            showMessage(keepContext ? `${t("capture.keepContext")} ON` : `${t("capture.keepContext")} OFF`, 1500, "info");
            return;
        }
        if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
            event.preventDefault();
            if (canSubmitNewRecord) void saveNewRecord(event.altKey);
            return;
        }
        if (event.key === "Escape") {
            if (event.defaultPrevented) return;
            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation?.();
            closeNewRecord();
            return;
        }
    }
</script>

<svelte:window onkeydown={onNewRecordKeydown} />
<div class="lv-mask" class:open aria-hidden="true" onclick={closeNewRecord}></div>
<div bind:this={modalEl} class="lv-modal lv-record-modal" class:open role="dialog" aria-modal="true" aria-labelledby="lv-new-record-title" aria-busy={saving || duplicateConfirmPending} tabindex="-1" inert={!open || duplicateConfirmPending} data-keyboard-open={keyboardOpen ? "true" : undefined} style={modalStyle || undefined}>
    <div class="lv-sheet lv-record-sheet">
        <div class="lv-sheet-head">
            <div class="lv-record-title">
                <b id="lv-new-record-title">{t("ledger.newRecordTitle").replace("${module}", t(`module.${active}`) !== `module.${active}` ? t(`module.${active}`) : active)}</b>
                <span>{t("ledger.newRecordIntro")}</span>
            </div>
            <button type="button" class="lv-iconbtn" aria-label={t("ledger.closeKeepDraft")} title={t("ledger.closeKeepDraft")} onclick={closeNewRecord} disabled={saving}><UiIcon name="close" size={16} /></button>
        </div>
        <div bind:this={sheetBodyEl} class="lv-sheet-body lv-record-body" onfocusin={() => requestAnimationFrame(() => scrollFocusedFieldIntoView())}>
            <section class="lv-record-section">
                <h3>{t("ledger.newRecordBasic")}</h3>
                {#if currentLedgerTemplates.length > 0}
                    <div class="lv-template-bar">
                        <span class="lv-caption lv-tx-3"><UiIcon name="sparkle" size={13} /> {t("capture.frequentTemplates")}:</span>
                        {#each currentLedgerTemplates as tpl (tpl.id)}
                            <button type="button" class="lv-preset-tag" onclick={() => applyLedgerTemplate(tpl)} disabled={saving}>
                                {#if tpl.icon}<span>{tpl.icon}</span>{/if}
                                <span>{tpl.label}</span>
                            </button>
                        {/each}
                    </div>
                {/if}
                <div class="lv-record-grid">
                    {#each captureCols as e (e.key)}
                        <div class="lv-record-field" class:lv-record-field-wide={e.key === "name" || e.type === "url"}>
                            {#if e.type !== "checkbox"}<label for="lv-new-{e.key}">{fieldLabel(e.key)}{e.required || (active === "certs" && e.key === "category") ? " *" : ""}</label>{/if}
                            {#if e.type === "select"}
                                {#if e.allowCustom}
                                    <input id="lv-new-{e.key}" class="b3-text-field" type="text" list="lv-new-choices-{e.key}" autocomplete="off"
                                        value={fieldDisplayValue(e)}
                                        placeholder={t("ledger.categoryCustomPlaceholder")}
                                        onfocus={active === "certs" && e.key === "category" ? () => { lastCertificateCategory = String(form.category ?? ""); } : undefined}
                                        oninput={(event) => {
                                            if (!shouldSyncComboboxInput(event, { deferToChange: active === "certs" && e.key === "category" })) return;
                                            applyFieldInput(e, (event.currentTarget as HTMLInputElement).value);
                                        }}
                                        oncompositionend={(event) => {
                                            // 拼音选词上屏后 Chromium 不再补 isComposing=false 的 input，只发 compositionend。
                                            if (!shouldSyncComboboxInput(event, { deferToChange: active === "certs" && e.key === "category" })) return;
                                            applyFieldInput(e, (event.currentTarget as HTMLInputElement).value);
                                        }}
                                        onchange={(event) => {
                                            applyFieldInput(e, (event.currentTarget as HTMLInputElement).value);
                                            if (active === "certs" && e.key === "category") handleCertificateCategoryChange(String(form.category ?? ""));
                                        }}
                                        onkeydown={handleFieldEnter}
                                        disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} />
                                    <datalist id="lv-new-choices-{e.key}">
                                        {#each e.options ?? [] as opt (opt)}
                                            <option value={optionLabel(e.key, opt)}></option>
                                        {/each}
                                    </datalist>
                                {:else}
                                <select id="lv-new-{e.key}" class="b3-select" bind:value={form[e.key]} onfocus={active === "certs" && e.key === "category" ? () => { lastCertificateCategory = String(form.category ?? ""); } : undefined} onchange={active === "certs" && e.key === "category" ? (event) => handleCertificateCategoryChange((event.currentTarget as HTMLSelectElement).value) : undefined} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined}>
                                    <option value="">{fieldLabel(e.key)}</option>
                                    {#each e.options ?? [] as opt (opt)}
                                        <option value={opt}>{t(`field.${e.key}.opt.${opt}`) !== `field.${e.key}.opt.${opt}` ? t(`field.${e.key}.opt.${opt}`) : opt}</option>
                                    {/each}
                                </select>
                                {/if}
                            {:else if e.type === "relation"}
                                <div class="lv-record-relation-box" use:memberChips={{ id: `lv-new-${e.key}`, members: plugin.settings?.members, value: form[e.key], disabled: saving || identityPending, useAvItemId: true, allText: t("members.allFamily"), onChange: (v) => { form[e.key] = v; } }}></div>
                            {:else if e.type === "date"}
                                <input id="lv-new-{e.key}" class="b3-text-field" type="date" bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} onkeydown={(event) => handleDateKeydown(event, e.key)} />
                                <div class="lv-preset-tags">
                                    {#if isExpiryDateField(e)}
                                        <button type="button" class="lv-preset-tag lv-preset-tag--expiry" onclick={() => applyExpiryPreset(e.key, "1y")} disabled={saving || identityPending}>{t("capture.presetExpiry1y")}</button>
                                        <button type="button" class="lv-preset-tag lv-preset-tag--expiry" onclick={() => applyExpiryPreset(e.key, "6m")} disabled={saving || identityPending}>{t("capture.presetExpiry6m")}</button>
                                        <button type="button" class="lv-preset-tag lv-preset-tag--expiry" onclick={() => applyExpiryPreset(e.key, "never")} disabled={saving || identityPending}>{t("capture.presetNever")}</button>
                                    {:else}
                                        <button type="button" class="lv-preset-tag" onclick={() => applyDatePreset(e.key, 0)} disabled={saving || identityPending}>{t("capture.presetToday")}</button>
                                        <button type="button" class="lv-preset-tag" onclick={() => applyDatePreset(e.key, 1)} disabled={saving || identityPending}>{t("capture.presetTomorrow")}</button>
                                        <button type="button" class="lv-preset-tag" onclick={() => applyDatePreset(e.key, 7)} disabled={saving || identityPending}>{t("capture.presetNextWeek")}</button>
                                    {/if}
                                </div>
                            {:else if e.type === "number"}
                                <input id="lv-new-{e.key}" class="b3-text-field" type="number" inputMode={numberInputMode(e)} min={e.min} max={e.max} step={e.step ?? "any"} placeholder={fieldMetaPlaceholder(e)} bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} onkeydown={handleFieldEnter} />
                            {:else if e.type === "url"}
                                <input id="lv-new-{e.key}" class="b3-text-field" type="url" placeholder={fieldMetaPlaceholder(e)} bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} onkeydown={handleFieldEnter} />
                                {#if active === "software" && e.key === "url"}
                                    <div class="lv-preset-tags" style="align-items:center;margin-top:4px;">
                                        <button type="button" class="b3-button b3-button--outline lv-btn-text-sm" disabled={saving || identityPending || softwareBusy !== ""} onclick={handleSoftwareGithubFetch}>
                                            <UiIcon name="sparkle" size={12} /> {softwareBusy === "github" ? t("software.fetching") : t("software.fetchGithub")}
                                        </button>
                                        <small class="lv-caption">{t("software.fetchGithubTip")}</small>
                                    </div>
                                {/if}
                            {:else if e.type === "mSelect"}
                                <div id="lv-new-{e.key}" class="lv-mselect-editor fn__flex-1" use:tagEditor={{ colKey: e.key, t, value: form[e.key], disabled: saving || identityPending, placeholder: t("capture.mSelectPlaceholder"), onChange: (v) => { form[e.key] = v; } }}></div>
                                {#if (e.options ?? []).length > 0}
                                    <div class="lv-preset-tags" role="group" aria-label={fieldLabel(e.key)}>
                                        {#each e.options ?? [] as opt (opt)}
                                            <button type="button" class="lv-preset-tag" class:active={(Array.isArray(form[e.key]) ? form[e.key] : []).includes(opt)}
                                                aria-pressed={(Array.isArray(form[e.key]) ? form[e.key] : []).includes(opt)}
                                                disabled={saving || identityPending}
                                                onclick={() => {
                                                    const cur: string[] = Array.isArray(form[e.key]) ? form[e.key] : [];
                                                    form[e.key] = cur.includes(opt) ? cur.filter((v) => v !== opt) : [...cur, opt];
                                                }}>{optionLabel(e.key, opt)}</button>
                                        {/each}
                                    </div>
                                {/if}
                            {:else if e.type === "checkbox"}
                                <label class="lv-record-check"><input id="lv-new-{e.key}" type="checkbox" class="b3-switch" bind:checked={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} />{fieldLabel(e.key)}{e.required ? " *" : ""}</label>
                            {:else if e.key === "name"}
                                <input bind:this={nameInput} id="lv-new-{e.key}" class="b3-text-field" type="text" placeholder={fieldMetaPlaceholder(e)} bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} onblur={handleNewRecordNameBlur} onkeydown={handleFieldEnter} />
                            {:else if ["note", "violations", "diagnosis", "description", "github_summary", "alternatives"].includes(e.key)}
                                <textarea id="lv-new-{e.key}" class="b3-text-field lv-record-textarea" rows="3" placeholder={fieldMetaPlaceholder(e)} bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined}></textarea>
                            {:else}
                                <input id="lv-new-{e.key}" class="b3-text-field" type="text" list={columnSuggestions[e.key] ? `lv-datalist-${e.key}` : undefined} placeholder={fieldMetaPlaceholder(e)} bind:value={form[e.key]} disabled={saving || identityPending} aria-invalid={!!formFieldError(e)} aria-describedby={formFieldError(e) ? `lv-new-${e.key}-error` : undefined} onkeydown={handleFieldEnter} />
                                {#if columnSuggestions[e.key]}
                                    <datalist id="lv-datalist-{e.key}">
                                        {#each columnSuggestions[e.key] as suggestion (suggestion)}
                                            <option value={suggestion}></option>
                                        {/each}
                                    </datalist>
                                {/if}
                                {#if (e.key === "contact" || (active === "favors" && e.key === "person")) && getContactsBridge()}
                                    <button type="button" class="b3-button b3-button--outline lv-btn-text-sm" style="margin-top:4px;align-self:flex-start;" disabled={saving || identityPending}
                                        onclick={() => openContactPicker({ t: (k, v) => { let s = t(k); if (v) for (const [a, b] of Object.entries(v)) s = s.replace(`\${${a}}`, b); return s; }, showMessage }, (snap) => { form[e.key] = snap; })}>
                                        <UiIcon name="users" size={12} /> {t("ledger.pickContact")}
                                    </button>
                                {/if}
                                {#if e.key === "location" || e.key === "store_place" || e.key === "copy_location"}
                                    <div class="lv-preset-tags">
                                        {#each dynamicLocations as loc (loc)}
                                            <button type="button" class="lv-preset-tag" onclick={() => { form[e.key] = loc; }}>{loc}</button>
                                        {/each}
                                    </div>
                                {/if}
                            {/if}
                            {#if fieldMetaText(e.helpKey) || fieldMetaText(e.unitKey)}
                                <small class="lv-capture-field-hint">
                                    {fieldMetaText(e.helpKey)}{#if fieldMetaText(e.helpKey) && fieldMetaText(e.unitKey)} · {/if}{#if fieldMetaText(e.unitKey)}{t("capture.unitLabel")}：{fieldMetaText(e.unitKey)}{/if}
                                </small>
                            {/if}
                            {#if formFieldError(e)}<small class="lv-record-field-error" id="lv-new-{e.key}-error" role="alert">{formFieldError(e)}</small>{/if}
                        </div>
                    {/each}
                </div>
                {#if active === "software"}
                    <div class="lv-preset-tags" style="align-items:center;margin-top:6px;">
                        <button type="button" class="b3-button b3-button--outline lv-btn-text-sm" disabled={saving || identityPending || softwareBusy !== ""} onclick={handleSoftwareCreateDetailDoc} title={t("software.createDetailDocTip")}>
                            <UiIcon name="note" size={12} /> {softwareBusy === "doc" ? t("software.fetching") : t("software.createDetailDoc")}
                        </button>
                        {#if String(form.billing ?? "") === "subscription" || String(form.membership_ref ?? "").trim()}
                            <button type="button" class="b3-button b3-button--outline lv-btn-text-sm" disabled={saving || identityPending || softwareBusy !== ""} onclick={handleSoftwareLinkMembership}>
                                <UiIcon name="repeat" size={12} /> {String(form.membership_ref ?? "").trim() ? t("software.linkMembershipLinked") : t("software.linkMembership")}
                            </button>
                        {/if}
                    </div>
                    {#if softwareNotice}
                        <div class="lv-capture-field-{softwareNoticeKind === "error" ? "error" : "hint"}" role={softwareNoticeKind === "error" ? "alert" : "status"}>{softwareNotice}</div>
                    {/if}
                {/if}
            </section>

            <LedgerRecordMore
                bind:form
                additionalCols={active === "certs" ? [...(certificateScalarCols as ColumnDef[]).filter((c) => !captureKeys.has(c.key)), ...additionalCols] : additionalCols}
                defaultOpen={false}
                members={plugin.settings.members}
                {columnSuggestions}
                {saving}
                {identityPending}
                {t}
                {fieldLabel}
                {fieldMetaPlaceholder}
                {formFieldError}
                onFieldEnter={handleFieldEnter}
            />

            <LedgerRecordAttachments
                bind:certificateFiles
                bind:uploadedCertificateFiles
                {quickAssetCols}
                {active}
                {pendingItemID}
                {ref}
                {saving}
                {identityPending}
                {t}
                {fieldLabel}
            />

            <div class="lv-keep-context-wrap">
                <label class="lv-keep-context-label" title={showDesktopAltK ? `${t("capture.keepContext")} (Alt+K)` : t("capture.keepContext")}>
                    <input type="checkbox" class="b3-switch lv-keep-context-switch" bind:checked={keepContext} aria-label={showDesktopAltK ? `${t("capture.keepContext")} (Alt+K)` : t("capture.keepContext")} />
                    <span class="lv-caption lv-keep-context-text">{t("capture.keepContext")}{#if showDesktopAltK} <span class="lv-keep-context-sub">(Alt+K)</span>{/if}</span>
                </label>
            </div>

            {#if saveError}
                <div class="lv-record-error" role="alert">{saveError}</div>
            {/if}
        </div>
        <LedgerRecordFoot
            {saving}
            {identityPending}
            {pendingItemID}
            {canSubmitNewRecord}
            {t}
            onClose={closeNewRecord}
            onOpenPendingLedger={openPendingLedger}
            onDiscardUncertainDraft={discardUncertainDraft}
            onClearNewRecord={clearNewRecord}
            onSaveNewRecord={saveNewRecord}
        />
    </div>
</div>
