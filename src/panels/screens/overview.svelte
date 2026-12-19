<script lang="ts">
    import { onDestroy } from "svelte";
    import type { Reminder } from "@/types";
    import Onboarding from "../onboarding.svelte";
    import type { HomePluginLike } from "@/types/plugin";
    import { withRuntime } from "@/core/hub/actions";
    import { applyExpiringRemindersFilter, applyRemindersDrillFilter } from "@/core/reminders-view-model";
    import { localDateKey } from "@/core/hub/rule";
    import { BUILT_IN_MODULES } from "@/core/modules";
    import { resolvePinnedLedgers } from "@/core/navigation-prefs";
    import {
        bucketUpcomingReminders,
        buildOverviewQuickRepairPlan,
        computeOverviewFinancialSummary,
        emptyOverviewFinancialSummary,
        formatCnyCompact,
        getCachedOverviewFinancialSummary,
        setCachedOverviewFinancialSummary,
    } from "@/core/overview-view-model";
    import { parseQuickAdd } from "@/core/quick-add";
    import { currentLocalHHMM } from "@/core/quick-actions";
    import { ensureModuleTargetRef, saveQuickFuelingRecord } from "@/core/quick-event-saver";
    import { writeLedgerRow } from "@/core/ledger-writer";
    import { renderLedgerAll } from "@/core/siyuan";
    import { formatUserKernelError } from "@/core/siyuan-transport";
    import { formatLocalTime } from "@/core/date-display";
    import { formatAmount } from "@/core/format";
    import { privacySafeReminderTitle } from "@/core/health-privacy";
    import { resolveBudgetCategoryLabel, openBudgetLimitConfigDialog } from "@/core/budget-dialog";
    import { openHouseholdReconciliationDialog } from "@/core/expense-dialog";
    import { Dialog } from "siyuan";
    import { homeNotify as showMessage, homeInline } from "@/libs/notice";
    import { lvLaunchpad } from "@/libs/lv-notice-kit";
    import UiIcon from "@/ui/icon.svelte";
    import { moduleUiIcon } from "@/ui/icons";
    import { createDefaultGuestConfig, filterGuestReminders, filterGuestVisibleModules } from "@/core/guest-mode";
    import OverviewStartGuide from "./overview-start-guide.svelte";
    import AnniversaryBrief from "./anniversary-brief.svelte";
    import { tryLoadHomeChunk } from "@/core/home-chunks/loader";
    import {
        openLifeIndexModal as showLifeIndex,
        openEmergencyCardModal as showEmergencyCard,
        openLocationSearchModal as showLocationSearch,
        openYearlyShareCardModal as showShareCard,
    } from "@/core/overview-modals";
    import { getLunarDisplay } from "@/core/hub/lunar-lazy";

    let { plugin, t, onGoto, onCapture, version, initialScanError = "", onRetryScan }: {
        plugin: HomePluginLike;
        t: (k: string) => string;
        onGoto: (s: any) => void;
        onCapture?: (moduleId?: string) => void;
        version?: number;
        initialScanError?: string;
        onRetryScan?: () => Promise<void>;
    } = $props();

    type QuickPresetId = "food" | "grocery" | "daily" | "fuel" | "favor" | "memo";
    const QUICK_PRESETS: Array<{ id: QuickPresetId; labelKey: string; defaultTitle: string; category?: string; eventSub?: string; moduleId?: string }> = [
        { id: "food", labelKey: "home.qpFood", defaultTitle: "餐饮美食", category: "food_sh", eventSub: "shopping", moduleId: "shopping" },
        { id: "grocery", labelKey: "home.qpGrocery", defaultTitle: "买菜生鲜", category: "food_sh", eventSub: "shopping", moduleId: "shopping" },
        { id: "daily", labelKey: "home.qpDaily", defaultTitle: "日用百货", category: "daily", eventSub: "shopping", moduleId: "shopping" },
        { id: "fuel", labelKey: "home.qpFuel", defaultTitle: "加油/充电", eventSub: "fuel", moduleId: "vehicles" },
        { id: "favor", labelKey: "home.qpFavor", defaultTitle: "人情随礼", moduleId: "favors" },
        { id: "memo", labelKey: "home.qpMemo", defaultTitle: "", eventSub: "snippet" },
    ];
    let quickPreset = $state<QuickPresetId>("food");
    let quickTitle = $state("");
    let quickAmount = $state<string | number | null>("");
    let quickSub = $state("");
    let quickSaving = $state(false);
    let quickToast = $state("");
    let quickError = $state("");
    let quickToastTimer: ReturnType<typeof setTimeout> | undefined;
    let quickTitleInput = $state<HTMLInputElement | undefined>(undefined);
    let quickAmountInput = $state<HTMLInputElement | undefined>(undefined);
    let financialRefreshSeq = $state(0);
    let showToolsMenu = $state(false);
    let toolsPopoverEl = $state<HTMLDivElement | undefined>(undefined);
    let toolsToggleEl = $state<HTMLButtonElement | undefined>(undefined);

    const onboarded = $derived.by(() => {
        void version;
        return !!plugin.settings.onboarded;
    });

    const isGuest = $derived.by(() => {
        void version;
        return Boolean(plugin.runtime?.guestModeActive);
    });

    const allReminders = $derived.by(() => {
        void version;
        const list = plugin.scan?.reminders ?? [];
        return isGuest ? filterGuestReminders(list, createDefaultGuestConfig(true)) : list;
    });

    const members = $derived.by(() => {
        void version;
        return plugin.settings.members ?? [];
    });

    // svelte-ignore state_referenced_locally
    let memberFilter = $state<string | undefined>(plugin.runtime.filterMemberId);
    // HM-B1：移动/窄容器总览按容器宽度（与 @container lv-home <=760 同口径）切换首屏编排。
    let overviewRootEl = $state<HTMLDivElement | undefined>(undefined);
    let compactOverview = $state(false);
    let metricsExpanded = $state(false);
    const MOBILE_OVERVIEW_REMINDER_LIMIT = 3;
    $effect(() => {
        const root = overviewRootEl;
        if (!root || typeof window === "undefined") return;
        const container = root.closest<HTMLElement>(".lv-home");
        let mq: MediaQueryList | undefined;
        const compute = () => {
            const width = container?.clientWidth ?? window.innerWidth;
            compactOverview = width <= 760 || Boolean(mq?.matches);
        };
        compute();
        const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(compute) : null;
        if (container) resizeObserver?.observe(container);
        if (typeof window.matchMedia === "function") {
            mq = window.matchMedia("(pointer: coarse)");
            mq.addEventListener?.("change", compute);
        }
        window.addEventListener("resize", compute);
        return () => {
            resizeObserver?.disconnect();
            mq?.removeEventListener?.("change", compute);
            window.removeEventListener("resize", compute);
        };
    });
    // 管家-1：成员 chips 右缘渐隐只在实际横向溢出时显示（3/8 人不足滚动时末 pill 不发灰；
    // 15 人溢出保留渐隐提示，+ 可滚达）。ResizeObserver 管容器宽度，MutationObserver 管成员变化。
    let memberPillsEl = $state<HTMLDivElement | undefined>(undefined);
    let memberPillsOverflow = $state(false);
    $effect(() => {
        const el = memberPillsEl;
        if (!el || typeof window === "undefined") return;
        let frame = 0;
        let timer: number | undefined;
        let disposed = false;
        const measure = () => {
            if (disposed) return;
            frame = 0;
            timer = undefined;
            memberPillsOverflow = el.scrollWidth > el.clientWidth + 1;
        };
        const schedule = () => {
            if (disposed || frame || timer !== undefined) return;
            if (typeof requestAnimationFrame === "function") frame = requestAnimationFrame(measure);
            else timer = window.setTimeout(measure, 16);
        };
        measure();
        const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
        resizeObserver?.observe(el);
        const mutationObserver = typeof MutationObserver !== "undefined" ? new MutationObserver(schedule) : null;
        mutationObserver?.observe(el, { childList: true, subtree: true, characterData: true });
        window.addEventListener("resize", schedule);
        document.fonts?.ready?.then(schedule).catch(() => {});
        return () => {
            disposed = true;
            if (frame) {
                if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(frame);
                else window.clearTimeout(frame);
            }
            if (timer !== undefined) window.clearTimeout(timer);
            resizeObserver?.disconnect();
            mutationObserver?.disconnect();
            window.removeEventListener("resize", schedule);
        };
    });
    let anniversaryView = $state(false);
    let AnniversaryHub = $state<any>(null);
    let anniversaryLoadError = $state("");
    async function openAnniversaryHub() {
        anniversaryView = true;
        if (AnniversaryHub) return;
        anniversaryLoadError = "";
        const chunk = await tryLoadHomeChunk("vehicle-anniv", (msg) => {
            anniversaryLoadError = msg;
            showMessage(msg, 5000, "error");
        });
        if (chunk) AnniversaryHub = chunk.AnniversaryHub ?? chunk.default;
    }

    const reminders = $derived(
        memberFilter
            ? allReminders.filter((r: Reminder) => !r.memberId || r.memberId === memberFilter)
            : allReminders,
    );

    const buckets = $derived(bucketUpcomingReminders(reminders));
    const shownSoon = $derived(compactOverview ? buckets.soon.slice(0, MOBILE_OVERVIEW_REMINDER_LIMIT) : buckets.soon);
    const shownMonth = $derived(
        compactOverview
            ? buckets.month.slice(0, Math.max(0, MOBILE_OVERVIEW_REMINDER_LIMIT - shownSoon.length))
            : buckets.month,
    );

    const firstScanPending = $derived.by(() => {
        void version;
        return !initialScanError && !plugin.runtime?.scannedAt && !(plugin.scan?.errors?.length) && allReminders.length === 0;
    });

    const enabledModules = $derived.by(() => {
        void version;
        const raw = plugin.settings.enabledModules ?? [];
        return isGuest ? filterGuestVisibleModules(raw, createDefaultGuestConfig(true)) : raw;
    });

    const pinnedModules = $derived.by(() => {
        void version;
        return resolvePinnedLedgers(plugin.settings, enabledModules);
    });

    const enabledNonMemberCount = $derived(enabledModules.filter((id) => id !== "members" && id !== "adhoc").length);
    const availableLibraryCount = $derived.by(() => {
        const enabledSet = new Set(enabledModules);
        return BUILT_IN_MODULES.filter((m) => !enabledSet.has(m.id)).length;
    });

    const statsByModule = $derived.by(() => {
        void version;
        return plugin.runtime?.cache?.byModule ?? {};
    });
    const rowCountOf = (mid: string): number | undefined => statsByModule[mid]?.rowCount;
    const hasLedgerRows = $derived.by(() => Object.values(statsByModule).some((stats: any) => typeof stats?.rowCount === "number" && stats.rowCount > 0));
    const showStartGuide = $derived(onboarded && (members.length === 0 || !hasLedgerRows));

    const pendingByModule = $derived.by(() => {
        const map = new Map<string, number>();
        for (const r of reminders) map.set(r.moduleId, (map.get(r.moduleId) ?? 0) + 1);
        return map;
    });

    const scanErrors = $derived.by(() => { void version; return plugin.scan?.errors ?? []; });
    const permissionDenied = $derived(scanErrors.some((error) => error.moduleId === "permission"));
    const snapshotLabel = $derived.by(() => {
        const at = plugin.runtime?.scannedAt;
        return formatLocalTime(at, { hour: "2-digit", minute: "2-digit" }) ?? "—";
    });
    const memberOf = (id: string | undefined) => (id ? members.find((m) => m.id === id) : undefined);

    const dateLine = $derived.by(() => {
        const base = new Date().toLocaleDateString("zh-CN", { year: "numeric", month: "long", day: "numeric" });
        const lunar = getLunarDisplay();
        return lunar ? `${base} · ${lunar}` : base;
    });

    const starterModule = $derived(
        enabledModules.find((id) => id !== "members" && id !== "adhoc") ?? undefined,
    );

    const financialDepKey = $derived.by(() => {
        void version;
        if (!onboarded) return "off";
        const db = plugin.settings?.dbRefs ?? {};
        return JSON.stringify([
            plugin.runtime?.scannedAt ?? "",
            db["assets-real"]?.avId ?? "",
            db["memberships"]?.avId ?? "",
            db["insurance"]?.avId ?? "",
            db["vehicles"]?.avId ?? "",
            db["house"]?.avId ?? "",
            db["shopping"]?.avId ?? "",
            db["favors"]?.avId ?? "",
            plugin.settings?.budgetLimits ?? null,
            plugin.runtime?.nonExpenseRowIds ?? null,
            financialRefreshSeq,
        ]);
    });

    // svelte-ignore state_referenced_locally
    let financialSummary = $state(
        // svelte-ignore state_referenced_locally
        getCachedOverviewFinancialSummary(plugin, financialDepKey) ?? emptyOverviewFinancialSummary(),
    );
    let lastLoadedFinancialKey = "";
    $effect(() => {
        const depKey = financialDepKey;
        if (depKey === "off") return;
        const cached = getCachedOverviewFinancialSummary(plugin, depKey);
        if (cached) {
            financialSummary = cached;
            lastLoadedFinancialKey = depKey;
            return;
        }
        if (depKey === lastLoadedFinancialKey && financialSummary.loaded) return;
        let cancelled = false;
        void computeOverviewFinancialSummary(plugin).then((res) => {
            if (!cancelled) {
                financialSummary = res;
                lastLoadedFinancialKey = depKey;
                setCachedOverviewFinancialSummary(plugin, depKey, res);
            }
        }).catch(() => undefined);
        return () => { cancelled = true; };
    });

    const assetDisplayCount = $derived(
        financialSummary.loaded && financialSummary.assetCount > 0
            ? financialSummary.assetCount
            : (rowCountOf("assets-real") ?? 0),
    );
    const insuranceDisplayCount = $derived(
        financialSummary.loaded && financialSummary.insuranceCount > 0
            ? financialSummary.insuranceCount
            : (rowCountOf("insurance") ?? 0),
    );
    const failedFinancialSet = $derived(new Set(financialSummary.failedModules ?? []));
    const assetMetricMain = $derived(
        failedFinancialSet.has("assets-real")
            ? "—"
            : (financialSummary.assetTotalAmount > 0
                ? formatCnyCompact(financialSummary.assetTotalAmount)
                : `${assetDisplayCount} 件`),
    );

    const spendBars = $derived.by(() => {
        const items = [
            { id: "shopping", label: t("home.spendShopping"), amount: financialSummary.shoppingMonthCost, muted: false },
            { id: "vehicles", label: t("home.spendVehicle"), amount: financialSummary.vehicleMonthCost, muted: false },
            { id: "house", label: t("home.spendHouse"), amount: financialSummary.houseMonthCost, muted: false },
            { id: "memberships", label: t("home.spendSub"), amount: financialSummary.subscriptionMonthCost, muted: false },
            { id: "insurance", label: t("home.spendInsurance"), amount: financialSummary.insuranceMonthCost, muted: true },
        ];
        const maxAmt = Math.max(...items.map((x) => x.amount), 1);
        return items.map((x) => {
            const failed = failedFinancialSet.has(x.id) || (x.id === "vehicles" && failedFinancialSet.has("rowlogs"));
            return {
                ...x,
                pct: failed ? 0 : (x.amount > 0 ? Math.max(8, Math.round((x.amount / maxAmt) * 100)) : 0),
                formatted: failed ? "—" : formatCnyCompact(x.amount),
            };
        });
    });

    const budgetEval = $derived(financialSummary.budgetEvaluation);
    const hasConfiguredBudgets = $derived((budgetEval?.totalLimit ?? 0) > 0);
    const budgetAlertCategories = $derived(
        (budgetEval?.categories ?? []).filter((c) => c.limit > 0 && (c.status === "exceeded" || c.status === "warning")).slice(0, 3),
    );

    const currentMonthNum = new Date().getMonth() + 1;

    function openBudgetConfig() {
        if (isGuest) {
            showMessage(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        openBudgetLimitConfigDialog({
            plugin,
            t,
            DialogCls: Dialog,
            showMessageFn: showMessage,
            onSaved: () => { financialRefreshSeq += 1; },
        });
    }

    function openHouseholdRecon() {
        if (isGuest) {
            showMessage(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        void openHouseholdReconciliationDialog({
            plugin,
            t,
            DialogCls: Dialog,
            showMessageFn: showMessage,
            onUpdated: () => { financialRefreshSeq += 1; },
        });
    }

    function openLedgerFor(moduleId: string) {
        plugin.setActiveLedger(moduleId);
        onGoto("ledger");
    }

    function drillReminders(mid: string) {
        applyRemindersDrillFilter(plugin.runtime, mid);
        onGoto("reminders");
        if (isGuest || plugin.runtime?.guestModeActive) return;
        void withRuntime(plugin as any, (rt) => {
            applyRemindersDrillFilter(rt, mid);
        }).catch(() => undefined);
    }

    function openExpiringReminders() {
        applyExpiringRemindersFilter(plugin.runtime);
        onGoto("reminders");
        if (isGuest || plugin.runtime?.guestModeActive) return;
        void withRuntime(plugin as any, (rt) => {
            applyExpiringRemindersFilter(rt);
        }).catch(() => undefined);
    }

    function openStarterRecord() {
        if (starterModule) openLedgerFor(starterModule);
        else onGoto("library");
    }

    function openQuickEvent(sub?: "fuel" | "vital" | "chore" | "shopping" | "snippet") {
        if (onCapture) onCapture(sub ? `event:${sub}` : "event");
    }

    async function setMemberFilter(id: string | undefined) {
        memberFilter = id;
        plugin.runtime.filterMemberId = id;
        if (isGuest || plugin.runtime?.guestModeActive) return;
        try {
            await withRuntime(plugin as any, (rt) => {
                rt.filterMemberId = id;
            });
        } catch (e) {
            showMessage(t("dash.preferenceSaveFailed").replace("${msg}", formatUserKernelError(e)), 5000, "error");
        }
    }

    async function viewAllReminders() {
        const clearFilter = (rt: any) => {
            rt.hubFilter = "all";
            rt.hubMemberId = undefined;
            rt.hubModuleId = undefined;
            rt.hubDueWithin = "all";
            rt.activeNamedViewId = undefined;
        };
        clearFilter(plugin.runtime);
        onGoto("reminders");
        if (isGuest || plugin.runtime?.guestModeActive) return;
        try {
            await withRuntime(plugin as any, (rt) => {
                clearFilter(rt);
            });
        } catch { /* soft */ }
    }

    let retryingScan = $state(false);
    async function retryScan() {
        if (retryingScan) return;
        retryingScan = true;
        try {
            if (onRetryScan) await onRetryScan();
            else await plugin.refreshHub(undefined, true);
        } catch (e) {
            showMessage(t("hub.rescanFailed").replace("${msg}", formatUserKernelError(e)), 5000, "error");
        } finally {
            retryingScan = false;
        }
    }

    let overviewBusy = $state<Set<string>>(new Set());
    async function runOverviewAction(key: string, action: () => Promise<void>) {
        if (isGuest || plugin.runtime?.guestModeActive) {
            showMessage(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        if (overviewBusy.has(key)) return;
        overviewBusy = new Set([...overviewBusy, key]);
        try {
            await action();
        } catch (e) {
            showMessage(t("hub.actionFailed").replace("${msg}", e instanceof Error ? e.message : String(e)), 5000, "error");
        } finally {
            const next = new Set(overviewBusy);
            next.delete(key);
            overviewBusy = next;
        }
    }

    let lastPostponedOverdueMap = $state<Record<string, string | undefined> | null>(null);
    async function handleBatchPostponeOverdue() {
        await runOverviewAction("batch-postpone", async () => {
            const overdueIds = allReminders.filter((r: Reminder) => r.level === "overdue").map((r: Reminder) => r.id);
            if (overdueIds.length === 0) return;
            const todayKey = localDateKey(new Date());
            const prev = await plugin.batchSnooze?.(overdueIds, todayKey);
            lastPostponedOverdueMap = prev ?? {};
            try { lvLaunchpad.haptic(10); } catch { /* soft */ }
            showMessage(t("dash.overduePostponed").replace("${n}", String(overdueIds.length)), 3500, "info");
        });
    }

    async function handleUndoPostpone() {
        await runOverviewAction("batch-postpone", async () => {
            const mapToUndo = lastPostponedOverdueMap;
            if (!mapToUndo || Object.keys(mapToUndo).length === 0) return;
            await plugin.undoBatchSnooze?.(mapToUndo);
            lastPostponedOverdueMap = null;
            showMessage(t("dash.undoSuccess"), 2500, "info");
        });
    }

    const activePreset = $derived(QUICK_PRESETS.find((p) => p.id === quickPreset) ?? QUICK_PRESETS[0]);

    const quickModeConfig = $derived.by(() => {
        if (quickPreset === "fuel") {
            return {
                targetModule: "vehicles",
                targetLabel: t("module.vehicles"),
                phTitle: t("home.quickPhFuelTitle"),
                phAmt: t("home.quickPhFuelAmt"),
                phSub: t("home.quickPhFuelSub"),
                hasSub: true,
            };
        }
        if (quickPreset === "favor") {
            return {
                targetModule: "favors",
                targetLabel: t("module.favors"),
                phTitle: t("home.quickPhFavorTitle"),
                phAmt: t("home.quickPhRepairAmt"),
                phSub: t("home.quickPhFavorSub"),
                hasSub: true,
            };
        }
        if (quickPreset === "memo") {
            return {
                targetModule: "adhoc",
                targetLabel: t("adhoc.name"),
                phTitle: t("home.quickPhMemoTitle"),
                phAmt: t("home.quickPhRepairAmt"),
                phSub: "",
                hasSub: false,
            };
        }
        return {
            targetModule: "shopping",
            targetLabel: t("module.shopping"),
            phTitle: t("home.quickPhShopTitle"),
            phAmt: t("home.quickPhRepairAmt"),
            phSub: "",
            hasSub: false,
        };
    });

    function selectQuickPreset(presetId: QuickPresetId) {
        quickPreset = presetId;
        quickError = "";
        if (presetId !== "memo") {
            requestAnimationFrame(() => quickAmountInput?.focus());
        } else {
            requestAnimationFrame(() => quickTitleInput?.focus());
        }
    }

    function quickAmountText(): string {
        return String(quickAmount ?? "").trim();
    }

    function openQuickCaptureWithDraft() {
        if (isGuest || plugin.runtime?.guestModeActive) {
            showMessage(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        const preset = activePreset;
        const amtText = quickAmountText();
        const rawTitle = quickTitle.trim() || (preset.defaultTitle && amtText ? preset.defaultTitle : "");
        if (plugin.runtime) {
            (plugin.runtime as any).hubQuickDraft = {
                title: rawTitle || undefined,
                amount: amtText || undefined,
                sub: quickSub.trim() || undefined,
                presetId: quickPreset,
                moduleId: preset.moduleId,
                eventSub: preset.eventSub,
            };
        }
        if (preset.eventSub) openQuickEvent(preset.eventSub as any);
        else if (preset.moduleId && onCapture) onCapture(preset.moduleId);
        else openQuickEvent();
    }

    function showQuickFeedback(msg: string) {
        quickError = "";
        quickToast = msg;
        if (quickToastTimer) clearTimeout(quickToastTimer);
        quickToastTimer = setTimeout(() => { quickToast = ""; }, 3200);
    }

    onDestroy(() => {
        if (quickToastTimer) clearTimeout(quickToastTimer);
    });

    function handleToolsPointerDown(e: PointerEvent) {
        if (!showToolsMenu) return;
        const target = e.target as Node | null;
        if (target && toolsPopoverEl && !toolsPopoverEl.contains(target)) {
            showToolsMenu = false;
        }
    }

    function handleToolsKeydown(e: KeyboardEvent) {
        if (!showToolsMenu || e.key !== "Escape") return;
        e.preventDefault();
        e.stopPropagation();
        showToolsMenu = false;
        toolsToggleEl?.focus();
    }

    async function submitQuickAdd() {
        if (quickSaving) return;
        if (isGuest || plugin.runtime?.guestModeActive) {
            showMessage(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        const preset = activePreset;
        const amtText = quickAmountText();
        const fallbackPresetTitle = amtText && preset.defaultTitle ? preset.defaultTitle : "";
        const rawTitle = quickTitle.trim() || fallbackPresetTitle;
        if (!rawTitle) {
            quickToast = "";
            quickError = t("home.quickTitleRequired");
            quickTitleInput?.focus();
            showMessage(t("home.quickTitleRequired"), 2600, "info");
            return;
        }

        quickToast = "";
        quickError = "";
        const parsedFromTitle = parseQuickAdd(rawTitle);
        const parsedAmount = Number(amtText.replace(/[^\d.]/g, ""));
        const validAmount = amtText !== "" && Number.isFinite(parsedAmount) && parsedAmount > 0
            ? parsedAmount
            : parsedFromTitle.amount;
        const subText = quickSub.trim();
        const today = localDateKey(new Date());

        quickSaving = true;
        try {
            if (quickPreset === "memo") {
                const title = parsedFromTitle.cleanTitle || rawTitle;
                const due = parsedFromTitle.dueDate || localDateKey(new Date(Date.now() + 3 * 86400000));
                await plugin.addMemo(title, due, {
                    priority: parsedFromTitle.priority,
                    category: parsedFromTitle.category,
                    cycle: parsedFromTitle.cycle,
                    recurrenceAnchor: parsedFromTitle.recurrenceAnchor,
                    amount: validAmount,
                });
                quickTitle = "";
                quickAmount = "";
                quickSub = "";
                financialRefreshSeq += 1;
                showQuickFeedback(t("home.quickAdded").replace("${target}", t("adhoc.name")).replace("${title}", title));
                return;
            }

            if (quickPreset === "fuel") {
                const parsedMileage = Number(subText.replace(/[^\d.]/g, ""));
                const hasMileage = subText !== "" && Number.isFinite(parsedMileage) && parsedMileage > 0;
                const vRef = await ensureModuleTargetRef(plugin, "vehicles", { autoEnable: true });
                let vRows = vRef?.avId ? ((await renderLedgerAll(vRef.avId)).rows ?? []) : [];
                let targetVehicleId = vRows[0]?.itemID as string | undefined;
                if (!targetVehicleId) {
                    const created = await writeLedgerRow({
                        moduleId: "vehicles",
                        target: vRef,
                        name: t("module.vehicles"),
                        plugin,
                        members: plugin.settings.members,
                        operationKey: `home-quick:vehicles:init:${Date.now()}:${Math.random().toString(36).slice(2, 7)}`,
                        fields: hasMileage ? { mileage: parsedMileage } : {},
                    });
                    if (created.failed.length > 0) {
                        showMessage(t("ledger.savePartial").replace("${fields}", created.failed.join(", ")), 5000, "error");
                    }
                    targetVehicleId = created.itemID;
                }
                const isCharging = /电|kwh|充电/i.test(rawTitle);
                const mileage = hasMileage ? parsedMileage : 0;
                const unitPrice = isCharging ? 1.2 : 8.2;
                const liters = validAmount !== undefined ? Math.max(0.1, Number((validAmount / unitPrice).toFixed(2))) : 0;
                await saveQuickFuelingRecord({
                    plugin,
                    date: today,
                    time: currentLocalHHMM(),
                    vehicleId: targetVehicleId,
                    kind: isCharging ? "charging" : "fuel",
                    amount: validAmount,
                    liters,
                    mileage,
                    unitPrice,
                    note: rawTitle,
                });
                await plugin.refreshHub?.(["vehicles"], true).catch(() => undefined);
                financialRefreshSeq += 1;
                plugin.emitHubChanged?.();
                quickTitle = "";
                quickAmount = "";
                quickSub = "";
                showQuickFeedback(
                    t("home.quickAdded")
                        .replace("${target}", t("module.vehicles"))
                        .replace("${title}", rawTitle + (validAmount !== undefined ? ` · ¥${validAmount}` : "")),
                );
                return;
            }

            if (quickPreset === "favor" || /人情|随礼|礼金|份子|红包|回礼/.test(rawTitle)) {
                const repairPlan = buildOverviewQuickRepairPlan(`人情 ${rawTitle}`, validAmount, subText || rawTitle, today);
                const targetRef = await ensureModuleTargetRef(plugin, "favors", { autoEnable: true });
                const writeRes = await writeLedgerRow({
                    moduleId: "favors",
                    target: targetRef,
                    name: parsedFromTitle.cleanTitle || rawTitle,
                    plugin,
                    members: plugin.settings.members,
                    operationKey: `home-quick:favors:${Date.now()}:${Math.random().toString(36).slice(2, 7)}`,
                    fields: repairPlan.fields,
                });
                await plugin.refreshHub?.(["favors"], true).catch(() => undefined);
                financialRefreshSeq += 1;
                plugin.emitHubChanged?.();
                quickTitle = "";
                quickAmount = "";
                quickSub = "";
                if (writeRes.failed.length > 0) {
                    showMessage(t("ledger.savePartial").replace("${fields}", writeRes.failed.join(", ")), 6000, "error");
                } else {
                    showQuickFeedback(
                        t("home.quickAdded")
                            .replace("${target}", t("module.favors"))
                            .replace("${title}", rawTitle + (validAmount !== undefined ? ` · ¥${validAmount}` : "")),
                    );
                }
                return;
            }

            // 消费预设（餐饮/买菜/日用）：直接写入 shopping（确保消费金额写入 amount，0 破坏 Schema）
            const shopTitle = parsedFromTitle.cleanTitle || rawTitle;
            const shopCat = preset.category || "daily";
            const targetRef = await ensureModuleTargetRef(plugin, "shopping", { autoEnable: true });
            const writeRes = await writeLedgerRow({
                moduleId: "shopping",
                target: targetRef,
                name: shopTitle,
                plugin,
                members: plugin.settings.members,
                operationKey: `home-quick:shopping:${Date.now()}:${Math.random().toString(36).slice(2, 7)}`,
                fields: {
                    category: shopCat,
                    date: today,
                    qty: 1,
                    ...(validAmount !== undefined ? { amount: validAmount } : {}),
                },
            });
            await plugin.refreshHub?.(["shopping"], true).catch(() => undefined);
            financialRefreshSeq += 1;
            plugin.emitHubChanged?.();
            quickTitle = "";
            quickAmount = "";
            quickSub = "";
            if (writeRes.failed.length > 0) {
                showMessage(t("ledger.savePartial").replace("${fields}", writeRes.failed.join(", ")), 6000, "error");
            } else {
                showQuickFeedback(
                    t("home.quickAdded")
                        .replace("${target}", t("module.shopping"))
                        .replace("${title}", shopTitle + (validAmount !== undefined ? ` · ¥${validAmount}` : "")),
                );
            }
        } catch (err) {
            const msg = t("ledger.saveFailed").replace("${msg}", formatUserKernelError(err));
            quickError = msg;
            showMessage(msg, 5000, "error");
        } finally {
            quickSaving = false;
        }
    }

    async function openJournalDoc() {
        const { openDailyJournalDoc } = await import("@/core/doc-sync");
        if (!(await openDailyJournalDoc(plugin))) {
            showMessage(t("capture.docSyncHint"), 3000, "info");
        }
    }

    async function copyDailyHomeBoard(e?: MouseEvent) {
        try {
            const { formatDailyHomeBoardMarkdown } = await import("@/core/reminder-digest");
            const boardItems = allReminders.map((r: Reminder) => ({
                id: r.id,
                moduleId: r.moduleId,
                title: privacySafeReminderTitle(r, t),
                dueDate: r.dueDate,
                daysLeft: r.daysLeft,
                level: r.level,
                location: (r as any).location,
            }));
            const md = formatDailyHomeBoardMarkdown(boardItems, {
                label: (mid) => (t(`module.${mid}`) !== `module.${mid}` ? t(`module.${mid}`) : mid),
                t,
            });
            await navigator.clipboard.writeText(md);
            if (e?.currentTarget) homeInline(e.currentTarget as HTMLElement, t("overview.copyDailyBoardDone"));
            else showMessage(t("overview.copyDailyBoardDone"), 3000, "info");
        } catch {
            showMessage(t("ledger.copyAsImageFail"), 3000, "error");
        }
    }

    const openLifeIndexModal = () => showLifeIndex({ plugin, allReminders, t, DialogCls: Dialog, showMessageFn: showMessage });
    const openEmergencyCardModal = () => showEmergencyCard({ plugin, allReminders, t, DialogCls: Dialog, showMessageFn: showMessage });
    const openShareCardModal = () => showShareCard({ plugin, allReminders, t, DialogCls: Dialog, showMessageFn: showMessage });
    const openLocationIndexModal = () => showLocationSearch({ plugin, allReminders, t, DialogCls: Dialog, showMessageFn: showMessage });

    function urgencyBadge(r: Reminder): { text: string; cls: string } {
        if (r.daysLeft < 0) return { text: t("days.overdue").replace("${n}", String(-r.daysLeft)), cls: "lv-pill-badge--danger" };
        if (r.daysLeft === 0) return { text: t("days.today"), cls: "lv-pill-badge--danger" };
        if (r.daysLeft <= 14) return { text: t("days.after").replace("${n}", String(r.daysLeft)), cls: "lv-pill-badge--warn" };
        return { text: t("days.after").replace("${n}", String(r.daysLeft)), cls: "lv-pill-badge--accent" };
    }
</script>

<svelte:window onpointerdowncapture={handleToolsPointerDown} onkeydown={handleToolsKeydown} />

{#if !onboarded}
    <Onboarding {plugin} {t} onGoto={onGoto} {onCapture} />
{:else}
    {#if permissionDenied}
        <div class="lv-card lv-alert-banner" role="alert" style="margin-bottom:12px;">
            <UiIcon name="alert" size={18} />
            <span class="lv-alert-text">{t("permission.body")}</span>
            <button type="button" class="b3-button b3-button--outline" disabled={retryingScan} aria-busy={retryingScan} onclick={retryScan}>
                {retryingScan ? t("ledger.saving") : t("hub.rescan")}
            </button>
        </div>
    {/if}

    {#if showStartGuide}
        <OverviewStartGuide
            {t}
            {starterModule}
            {onGoto}
            onOpenStarterRecord={openStarterRecord}
            onOpenSettings={() => plugin.openSetting()}
        />
    {/if}

    {#if anniversaryView}
        {#if AnniversaryHub}
            <AnniversaryHub {plugin} {t} {version} onBack={() => (anniversaryView = false)} />
        {:else}
            <div class="lv-home-top">
                <button class="b3-button b3-button--text" onclick={() => (anniversaryView = false)}>{t("study.back")}</button>
                <p class="lv-caption" role="alert">{anniversaryLoadError || t("activity.loading")}</p>
            </div>
        {/if}
    {:else}
    <div class="lv-overview" bind:this={overviewRootEl}>
    <div class="lv-home-top">
        <div>
            <h1>{t("home.title")}</h1>
            <p>
                {buckets.due30Count > 0
                    ? t("home.subtitleDue").replace("${date}", dateLine).replace("${n}", String(buckets.due30Count))
                    : t("home.subtitleCalm").replace("${date}", dateLine)}
            </p>
        </div>
        <div class="lv-home-top__right">
            <div class="lv-member-pills" class:is-overflowing={memberPillsOverflow} bind:this={memberPillsEl} role="group" aria-label={t("tabMembers")}>
                <button
                    type="button"
                    class="lv-m-pill"
                    class:on={!memberFilter}
                    aria-pressed={!memberFilter}
                    onclick={() => void setMemberFilter(undefined)}
                >
                    {t("home.allMembers")}
                </button>
                {#each members as m (m.id)}
                    <button
                        type="button"
                        class="lv-m-pill"
                        class:on={memberFilter === m.id}
                        aria-pressed={memberFilter === m.id}
                        onclick={() => void setMemberFilter(m.id)}
                    >
                        {m.name}
                    </button>
                {/each}
                <button
                    type="button"
                    class="lv-m-pill"
                    aria-label={t("add")}
                    title={t("tab.members")}
                    onclick={() => onGoto("members")}
                >
                    <UiIcon name="add" size={13} />
                </button>
            </div>

            <div class="lv-tools-popover" bind:this={toolsPopoverEl}>
                <button
                    bind:this={toolsToggleEl}
                    type="button"
                    class="lv-btn ghost sm lv-hero-tools-toggle"
                    aria-haspopup="menu"
                    aria-expanded={showToolsMenu}
                    onclick={() => (showToolsMenu = !showToolsMenu)}
                >
                    <UiIcon name="menu" size={13} />
                    <span>{t("home.toolsMenu")}</span>
                    <UiIcon name={showToolsMenu ? "chevronUp" : "chevronDown"} size={11} />
                </button>
                {#if showToolsMenu}
                    <div class="lv-tools-popover__menu lv-hero-tools-group" role="menu">
                        <button type="button" role="menuitem" class="lv-btn ghost sm" onclick={() => { showToolsMenu = false; void openJournalDoc(); }}>
                            <UiIcon name="note" size={13} /> {t("capture.openJournalDoc")}
                        </button>
                        <button type="button" role="menuitem" class="lv-btn ghost sm" onclick={(e) => { showToolsMenu = false; void copyDailyHomeBoard(e); }}>
                            <UiIcon name="home" size={13} /> {t("overview.dailyBoard")}
                        </button>
                        <button type="button" role="menuitem" class="lv-btn ghost sm" title={t("ledger.locSearch")} onclick={() => { showToolsMenu = false; openLocationIndexModal(); }}>
                            <UiIcon name="mapPin" size={13} /> {t("ledger.locSearch")}
                        </button>
                        <button type="button" role="menuitem" class="lv-btn ghost sm" onclick={() => { showToolsMenu = false; openLifeIndexModal(); }}>
                            <UiIcon name="shield" size={13} /> {t("overview.lifeIndex")}
                        </button>
                        <button type="button" role="menuitem" class="lv-btn ghost sm" onclick={() => { showToolsMenu = false; openEmergencyCardModal(); }}>
                            <UiIcon name="alert" size={13} /> {t("overview.emergencyCard")}
                        </button>
                        <button type="button" role="menuitem" class="lv-btn ghost sm" onclick={() => { showToolsMenu = false; openShareCardModal(); }}>
                            <UiIcon name="camera" size={13} /> {t("overview.shareCard")}
                        </button>
                    </div>
                {/if}
            </div>
        </div>
    </div>

    <!-- 顶部 1px 分割 4 格指标带（移动端折叠为一行摘要，可展开） -->
    <div class="lv-metric-strip" class:is-summary-collapsed={compactOverview && !metricsExpanded}>
        {#if compactOverview}
            <button
                type="button"
                class="lv-metric-summary-toggle"
                aria-expanded={metricsExpanded}
                aria-controls="lv-metric-cells"
                onclick={() => (metricsExpanded = !metricsExpanded)}
            >
                <span class="lv-metric-summary-copy">
                    <b>{t("home.metricSummary")}</b>
                    <small>
                        {t("home.metricSummaryLine")
                            .replace("${due}", String(buckets.due30Count))
                            .replace("${spend}", isGuest ? "***" : formatCnyCompact(financialSummary.householdMonthTotal))}
                    </small>
                </span>
                <UiIcon name={metricsExpanded ? "chevronUp" : "chevronDown"} size={14} />
            </button>
        {/if}
        <div id="lv-metric-cells" class="lv-metric-cells">
        <button type="button" class="lv-metric-cell is-clickable" onclick={openExpiringReminders}>
            <span>{t("home.metricDue")}</span>
            <b>{buckets.due30Count} 项</b>
            <small>{t("home.metricDueSub").replace("${soon}", String(buckets.due7Count))}</small>
        </button>
        <button
            type="button"
            class="lv-metric-cell is-clickable"
            disabled={isGuest}
            onclick={() => openLedgerFor(enabledModules.includes("assets-real") ? "assets-real" : (starterModule ?? "certs"))}
        >
            <span>{t("home.metricAssets")}</span>
            <b>{isGuest ? "***" : assetMetricMain}</b>
            <small>
                {isGuest
                    ? t("guest.maskedSub")
                    : t("home.metricAssetsSub")
                        .replace("${count}", String(assetDisplayCount))
                        .replace("${ins}", String(insuranceDisplayCount))}
            </small>
        </button>
        <button
            type="button"
            class="lv-metric-cell is-clickable"
            disabled={isGuest}
            onclick={openHouseholdRecon}
        >
            <span>{t("home.metricSpend")}</span>
            <b>{isGuest ? "***" : formatCnyCompact(financialSummary.householdMonthTotal)}</b>
            <small>
                {isGuest
                    ? t("guest.maskedSub")
                    : t("home.metricSpendHouseholdSub")
                        .replace("${shop}", formatCnyCompact(financialSummary.shoppingMonthCost))
                        .replace("${fixed}", formatCnyCompact(financialSummary.vehicleMonthCost + financialSummary.houseMonthCost + financialSummary.subscriptionMonthCost + financialSummary.insuranceMonthCost))}
            </small>
        </button>
        <button type="button" class="lv-metric-cell is-clickable" onclick={() => onGoto("library")}>
            <span>{t("home.metricPinned")}</span>
            <b>{pinnedModules.length} 个</b>
            <small>
                {t("home.metricPinnedSub")
                    .replace("${on}", String(enabledNonMemberCount))
                    .replace("${off}", String(availableLibraryCount))}
            </small>
        </button>
        </div>
    </div>

    <AnniversaryBrief {plugin} {t} {version} onOpen={() => void openAnniversaryHub()} />

    <!-- 65% 主区 + 35% 静谧侧栏 -->
    <div class="lv-home-sheet">
        <div class="lv-home-main">
            <!-- 最近要处理的事 -->
            <div class="lv-home-todo">
                <div class="lv-sec-head">
                    <div class="lv-sec-head__left">
                        <b>{t("home.todoTitle")}</b>
                        <span>
                            {reminders.length > 0
                                ? t("home.todoSub").replace("${n}", String(reminders.length))
                                : t("home.todoSubEmpty")}
                        </span>
                    </div>
                    <div class="lv-sec-head__actions">
                        {#if buckets.overdueCount > 0}
                            <button
                                type="button"
                                class="lv-btn ghost sm"
                                disabled={overviewBusy.has("batch-postpone")}
                                onclick={handleBatchPostponeOverdue}
                            >
                                {t("dash.postponeOverdueToToday").replace("${n}", String(buckets.overdueCount))}
                            </button>
                        {/if}
                        {#if lastPostponedOverdueMap && Object.keys(lastPostponedOverdueMap).length > 0}
                            <button
                                type="button"
                                class="lv-btn ghost sm lv-tx-accent"
                                disabled={overviewBusy.has("batch-postpone")}
                                onclick={handleUndoPostpone}
                            >
                                {t("dash.undoPostpone")}
                            </button>
                        {/if}
                        <button type="button" class="lv-btn ghost sm" onclick={() => void viewAllReminders()}>
                            <span>{t("home.viewAllRecords")}</span>
                            <UiIcon name="forward" size={12} />
                        </button>
                    </div>
                </div>

                {#if firstScanPending}
                    <div class="lv-todo-rows" role="status" aria-busy="true">
                        {#each [0, 1, 2] as idx (idx)}
                            <div class="lv-todo-row">
                                <div class="lv-skel lv-skel--w56"></div>
                                <div class="lv-skel lv-skel--w26"></div>
                            </div>
                        {/each}
                    </div>
                {:else if reminders.length === 0 && scanErrors.length > 0}
                    <div style="padding:14px 0;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
                        <span class="lv-caption">{initialScanError || t("dash.focusDataErr").replace("${t}", snapshotLabel).replace("${n}", String(scanErrors.length))}</span>
                        <button type="button" class="lv-btn sm" disabled={retryingScan} onclick={retryScan}>{t("hub.rescan")}</button>
                    </div>
                {:else if buckets.soon.length === 0 && buckets.month.length === 0}
                    <div style="padding:16px 0;font-size:13px;color:var(--lv-tx-3);display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                        <span>{t("home.todoEmpty")}</span>
                        {#if memberFilter}
                            <button type="button" class="lv-btn ghost sm" onclick={() => void setMemberFilter(undefined)}>{t("dash.clearFilter")}</button>
                        {/if}
                    </div>
                {:else}
                    {#if buckets.soon.length > 0}
                        <div class="lv-tier-label">{t("home.todoTierSoon")}</div>
                        <div class="lv-todo-rows">
                            {#each shownSoon as r (r.id)}
                                {@const badge = urgencyBadge(r)}
                                {@const mem = memberOf(r.memberId)}
                                {@const safeTitle = privacySafeReminderTitle(r, t)}
                                {@const modName = t(`module.${r.moduleId}`) !== `module.${r.moduleId}` ? t(`module.${r.moduleId}`) : t("adhoc.name")}
                                <div class="lv-todo-row">
                                    <div class="lv-todo-left">
                                        <button
                                            type="button"
                                            class="lv-todo-check"
                                            aria-label={`${t("home.markDone")}：${safeTitle}`}
                                            disabled={overviewBusy.has(r.id)}
                                            onclick={() => void runOverviewAction(r.id, () => plugin.complete(r))}
                                        >
                                            <UiIcon name="check" size={11} />
                                        </button>
                                        <div class="lv-todo-body">
                                            <div class="lv-todo-title">{safeTitle}</div>
                                            <div class="lv-todo-meta">
                                                <span class="lv-pill-badge {badge.cls}">{badge.text}</span>
                                                <span>{modName} · {r.dueDate}{mem ? ` · ${mem.name}` : ""}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="lv-todo-actions">
                                        <button
                                            type="button"
                                            class="lv-btn ghost sm"
                                            onclick={() => r.moduleId !== "adhoc" ? openLedgerFor(r.moduleId) : onGoto("reminders")}
                                        >
                                            {t("home.viewItem")}
                                        </button>
                                    </div>
                                </div>
                            {/each}
                        </div>
                    {/if}

                    {#if shownMonth.length > 0}
                        <div class="lv-tier-label">{t("home.todoTierMonth")}</div>
                        <div class="lv-todo-rows">
                            {#each shownMonth as r (r.id)}
                                {@const badge = urgencyBadge(r)}
                                {@const mem = memberOf(r.memberId)}
                                {@const safeTitle = privacySafeReminderTitle(r, t)}
                                {@const modName = t(`module.${r.moduleId}`) !== `module.${r.moduleId}` ? t(`module.${r.moduleId}`) : t("adhoc.name")}
                                <div class="lv-todo-row">
                                    <div class="lv-todo-left">
                                        <button
                                            type="button"
                                            class="lv-todo-check"
                                            aria-label={`${t("home.markDone")}：${safeTitle}`}
                                            disabled={overviewBusy.has(r.id)}
                                            onclick={() => void runOverviewAction(r.id, () => plugin.complete(r))}
                                        >
                                            <UiIcon name="check" size={11} />
                                        </button>
                                        <div class="lv-todo-body">
                                            <div class="lv-todo-title">{safeTitle}</div>
                                            <div class="lv-todo-meta">
                                                <span class="lv-pill-badge {badge.cls}">{badge.text}</span>
                                                <span>{modName} · {r.dueDate}{mem ? ` · ${mem.name}` : ""}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="lv-todo-actions">
                                        <button
                                            type="button"
                                            class="lv-btn ghost sm"
                                            onclick={() => r.moduleId !== "adhoc" ? openLedgerFor(r.moduleId) : onGoto("reminders")}
                                        >
                                            {t("home.viewItem")}
                                        </button>
                                    </div>
                                </div>
                            {/each}
                        </div>
                    {/if}
                {/if}
            </div>

            <!-- 常用台账快速入口 -->
            <div class="lv-home-pinned-sec">
                <div class="lv-sec-head">
                    <div class="lv-sec-head__left">
                        <b>{t("home.pinnedTitle")}</b>
                        <span>{t("home.pinnedSub")}</span>
                    </div>
                    <button type="button" class="lv-btn ghost sm" onclick={() => onGoto("library")}>
                        <span>{t("home.adjustPins")}</span>
                        <UiIcon name="forward" size={12} />
                    </button>
                </div>

                <div class="lv-pinned-grid">
                    {#each pinnedModules.slice(0, 5) as mid (mid)}
                        {@const count = rowCountOf(mid)}
                        {@const pending = pendingByModule.get(mid) ?? 0}
                        <button type="button" class="lv-pinned-card" onclick={() => openLedgerFor(mid)}>
                            <div class="lv-pinned-card__top">
                                <span class="lv-pinned-ic" aria-hidden="true">
                                    <UiIcon name={moduleUiIcon(mid)} size={15} />
                                </span>
                                {#if pending > 0}
                                    <span
                                        role="button"
                                        tabindex="0"
                                        class="lv-pill-badge lv-pill-badge--warn"
                                        title={t("mod.pendingDrill")}
                                        onclick={(e: MouseEvent) => { e.stopPropagation(); drillReminders(mid); }}
                                        onkeydown={(e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); drillReminders(mid); } }}
                                    >{pending} 待办</span>
                                {:else if typeof count === "number"}
                                    <span class="lv-caption">{count} {t("mod.records")}</span>
                                {/if}
                            </div>
                            <div>
                                <b>{t(`module.${mid}`)}</b>
                                <small>{t("home.pinnedCardSub")}</small>
                            </div>
                        </button>
                    {/each}
                    <button type="button" class="lv-pinned-card lv-pinned-card--add" onclick={() => onGoto("library")}>
                        <div class="lv-pinned-card__top">
                            <span class="lv-pinned-ic" aria-hidden="true">
                                <UiIcon name="add" size={15} />
                            </span>
                        </div>
                        <div>
                            <b>{t("home.moreLedgers")}</b>
                            <small>{t("home.moreLedgersSub").replace("${total}", String(BUILT_IN_MODULES.length))}</small>
                        </div>
                    </button>
                </div>
            </div>
        </div>

        <!-- 右侧 35% 静谧侧栏（移动端 390×844 速记条自动置顶提供 3 秒极速记一笔） -->
        <aside class="lv-home-rail" aria-label={t("home.quickAddTitle")}>
            <div class="lv-rail-block lv-quick-add-unified" id="lv-quick-add-box">
                <div class="lv-rail-title">
                    <b>{t("home.quickAddTitle")}</b>
                    <button type="button" class="lv-rail-nav__sec-link" disabled={isGuest} onclick={openQuickCaptureWithDraft}>
                        {t("home.quickFullForm")}
                    </button>
                </div>

                <div class="lv-quick-preset-chips" role="group" aria-label={t("home.quickPresetsLabel")}>
                    {#each QUICK_PRESETS as qp (qp.id)}
                        <button
                            type="button"
                            class="lv-q-chip"
                            class:on={quickPreset === qp.id}
                            aria-pressed={quickPreset === qp.id}
                            disabled={quickSaving || isGuest}
                            onclick={() => selectQuickPreset(qp.id)}
                        >
                            {t(qp.labelKey)}
                        </button>
                    {/each}
                </div>

                <div class="lv-quick-form">
                    <div class="lv-quick-inline-row">
                        <input
                            bind:this={quickTitleInput}
                            type="text"
                            class="lv-st-input lv-memo-input"
                            bind:value={quickTitle}
                            placeholder={isGuest ? t("guest.writeBlocked") : quickModeConfig.phTitle}
                            aria-label={quickModeConfig.phTitle}
                            disabled={quickSaving || isGuest}
                            oninput={() => { if (quickError) quickError = ""; }}
                            onkeydown={(e: KeyboardEvent) => {
                                if (e.key === "Enter" && !e.isComposing) void submitQuickAdd();
                            }}
                        />
                        <input
                            bind:this={quickAmountInput}
                            type="number"
                            inputMode="decimal"
                            min="0"
                            step="0.01"
                            class="lv-st-input lv-quick-amt-input"
                            bind:value={quickAmount}
                            placeholder={quickModeConfig.phAmt || "¥ 金额"}
                            aria-label={quickModeConfig.phAmt || "¥ 金额"}
                            disabled={quickSaving || isGuest}
                            onkeydown={(e: KeyboardEvent) => {
                                if (e.key === "Enter" && !e.isComposing) void submitQuickAdd();
                            }}
                        />
                    </div>
                    {#if quickModeConfig.hasSub}
                        <input
                            type="text"
                            class="lv-st-input"
                            bind:value={quickSub}
                            placeholder={quickModeConfig.phSub}
                            aria-label={quickModeConfig.phSub}
                            disabled={quickSaving || isGuest}
                            onkeydown={(e: KeyboardEvent) => {
                                if (e.key === "Enter" && !e.isComposing) void submitQuickAdd();
                            }}
                        />
                    {/if}
                    <button
                        type="button"
                        class="lv-btn primary"
                        disabled={quickSaving || isGuest}
                        aria-busy={quickSaving}
                        onclick={() => void submitQuickAdd()}
                    >
                        {quickSaving ? t("ledger.saving") : `${t("home.quickSubmitPrefix")}「${quickModeConfig.targetLabel}」`}
                    </button>
                    {#if quickError}
                        <div class="lv-quick-error" role="alert">{quickError}</div>
                    {/if}
                    {#if quickToast}
                        <div class="lv-quick-toast" role="status">{quickToast}</div>
                    {/if}
                </div>
            </div>

            <div class="lv-rail-block lv-spend-block">
                <div class="lv-rail-title">
                    <b>{t("home.spendTitle")}</b>
                    <div style="display:flex;align-items:center;gap:6px;">
                        <span>{t("home.spendMonthTag").replace("${m}", String(currentMonthNum))}</span>
                        {#if !isGuest}
                            <button type="button" class="lv-rail-nav__sec-link" onclick={openHouseholdRecon}>
                                {t("budget.reconLink")}
                            </button>
                        {/if}
                    </div>
                </div>
                {#if isGuest}
                    <div class="lv-caption" style="padding:10px 0;color:var(--lv-tx-3);">
                        <UiIcon name="shield" size={13} /> {t("guest.financialMaskedDesc")}
                    </div>
                {:else}
                    <div class="lv-spend-list">
                        {#each spendBars as item (item.id)}
                            <div class="lv-spend-item">
                                <div class="lv-spend-row">
                                    <span>{item.label}</span>
                                    <b>{item.formatted}</b>
                                </div>
                                <div class="lv-bar-track">
                                    <div
                                        class="lv-bar-fill"
                                        class:lv-bar-fill--muted={item.muted}
                                        style="width:{item.pct}%;"
                                    ></div>
                                </div>
                            </div>
                        {/each}
                    </div>
                    {#if financialSummary.favorsMonthIn > 0 || financialSummary.favorsMonthOut > 0}
                        <div class="lv-caption" style="margin-top:8px;color:var(--lv-tx-3);">
                            {t("budget.favorsInline").replace("${in}", formatCnyCompact(financialSummary.favorsMonthIn)).replace("${out}", formatCnyCompact(financialSummary.favorsMonthOut))}
                        </div>
                    {/if}
                    {#if hasConfiguredBudgets}
                        <div class="lv-budget-overview-box">
                            <div class="lv-spend-row">
                                <span>
                                    {t("budget.monthProgressShort")}
                                    {#if budgetEval.overallStatus === "exceeded"}
                                        <span class="lv-badge red lv-badge--xs">{t("budget.exceeded")}</span>
                                    {:else if budgetEval.overallStatus === "warning"}
                                        <span class="lv-badge orange lv-badge--xs">{t("budget.warning")}</span>
                                    {/if}
                                </span>
                                <b>¥{formatAmount(budgetEval.totalSpent)} / ¥{formatAmount(budgetEval.totalLimit)}</b>
                            </div>
                            <div class="lv-bar-track">
                                <div
                                    class="lv-bar-fill"
                                    class:is-warn={budgetEval.overallStatus === "warning"}
                                    class:is-exceeded={budgetEval.overallStatus === "exceeded"}
                                    style="width:{Math.min(100, Math.round(budgetEval.overallRatio * 100))}%;"
                                ></div>
                            </div>
                            {#if budgetAlertCategories.length > 0}
                                <div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px;">
                                    {#each budgetAlertCategories as bc (bc.category)}
                                        <span class="lv-badge {bc.status === 'exceeded' ? 'red' : 'orange'} lv-badge--xs">
                                            {resolveBudgetCategoryLabel(bc.category, t)} {Math.round(bc.ratio * 100)}%
                                        </span>
                                    {/each}
                                </div>
                            {/if}
                        </div>
                    {:else}
                        <div style="margin-top:10px;">
                            <button type="button" class="lv-rail-nav__sec-link" onclick={openBudgetConfig}>
                                <UiIcon name="add" size={12} /> {t("budget.setupPrompt")}
                            </button>
                        </div>
                    {/if}
                {/if}
            </div>
        </aside>
    </div>
    </div>
    {/if}
{/if}
