<script lang="ts">
    import { isImeComposing } from "@/libs/core/lv-ime";
    import { formatUserKernelError } from "@/core/siyuan-transport";
    import { onMount } from "svelte";
    import type { Component } from "svelte";
    import { Dialog } from "siyuan";
    import { homeNotify as showMessage, lvLaunchpad } from "@/libs/notice";
    import AvatarSettings from "./avatar-settings.svelte";
    import ErrorBoundary from "./error-boundary.svelte";
    import TabRailNav from "./tab-rail-nav.svelte";
    import TabGuestBanner from "./tab-guest-banner.svelte";
    import UiIcon from "@/ui/icon.svelte";
    import type { UiIconName } from "@/ui/icons";
    import type { HomePluginLike, IHomeUIContext } from "@/types/plugin";
    import type { ActivityTarget } from "@/core/activity";
    import { formatLocalTime } from "@/core/date-display";
    import { buildCaptureDraftFromText } from "@/core/block-capture";
    import { requestStudyScreen } from "@/core/study/study-target";
    import { resolveStudyChild } from "@/core/study/study-context";
    import { loadHomeChunk } from "@/core/home-chunks/loader";
    import { panelSession, type PluginScreen } from "./panel-session";
    import {
        createPanelHistoryState,
        normalizePanelHistoryState,
        pushPanelHistory,
        replacePanelHistory,
        registerPanelHistoryRestorer,
    } from "@/core/panel-history";

    let { plugin, tabId, onMobileClose }: { plugin: IHomeUIContext; tabId?: string; onMobileClose?: () => void } = $props();
    // i18n 取值统一转 string（1.2.8 起 JSONValue；screens 以 props 接收 string 返回的 t）
    const t = (key: string) => String(plugin.i18n[key] ?? key);

    type ScreenId = PluginScreen;
    type ScreenProps = {
        plugin: IHomeUIContext;
        t: (key: string) => string;
        version?: number;
        activeLedger?: string;
        initialScanError?: string;
        onRetryScan?: () => void;
        onCapture?: (moduleId?: string) => void;
        onGoto?: (screen: ScreenId) => void;
        onOpenStudy?: (childId?: string) => void;
        onOpenLedger?: (moduleId: string) => void;
        onActiveLedgerChange?: (moduleId: string) => void;
    };
    type CaptureProps = { plugin: IHomeUIContext; t: (key: string) => string; version?: number; open?: boolean; onClose?: () => void };
    type ScreenComponent = Component<ScreenProps>;
    // The plugin instance is stable for the lifetime of this panel; the
    // session store is intentionally keyed to that initial instance.
    // svelte-ignore state_referenced_locally
    const session = panelSession(plugin);
    let homeEl: HTMLElement;
    let mainStageEl: HTMLElement;
    let restoreTimers: number[] = [];
    const screenCache = new Map<ScreenId, ScreenComponent>();
    // In Svelte 5 runes mode a capitalized component reference is dynamic by
    // default. Keeping this reference capitalized avoids the deprecated
    // <svelte:component> wrapper while preserving lazy loading behavior.
    let ScreenView = $state<ScreenComponent | null>(null);
    let loadedScreen = $state<ScreenId | null>(null);
    let screenLoadError = $state("");
    let screenLoadRequest = 0;
    let CaptureView = $state<Component<CaptureProps> | null>(null);
    let captureLoadRequest = 0;
    const HISTORY_KEY = "__siyuanHomeScreen";
    // svelte-ignore state_referenced_locally
    const isNativeTab = Boolean(tabId);
    let restoringHistory = false;
    function isScreen(value: unknown): value is ScreenId {
        return value === "overview" || value === "reminders" || value === "ledger" || value === "members" || value === "library" || value === "study";
    }
    function historyScreen(state: unknown): ScreenId | undefined {
        if (!state || typeof state !== "object") return undefined;
        const value = (state as Record<string, unknown>)[HISTORY_KEY] ?? (state as Record<string, unknown>).screen;
        return isScreen(value) ? value : undefined;
    }
    function readBrowserHistoryState(state: unknown) {
        if (!state || typeof state !== "object" || Array.isArray(state)) return undefined;
        const raw = state as Record<string, unknown>;
        return normalizePanelHistoryState({screen: raw[HISTORY_KEY] ?? raw.screen, moduleId: raw.moduleId, scrollTop: raw.scrollTop}, isScreen);
    }
    function buildScreenState(target: ScreenId, moduleId = activeLedger): ReturnType<typeof createPanelHistoryState> {
        return createPanelHistoryState(target, target === "ledger" ? moduleId : undefined, session.scrollTop[target] ?? 0);
    }
    function writeScreenHistory(target: ScreenId, mode: "push" | "replace", moduleId = activeLedger) {
        if (restoringHistory) return;
        const state = buildScreenState(target, moduleId);
        try { sessionStorage.setItem("siyuan-home:last-screen", target); } catch { /* Storage can be disabled by the host. */ }
        if (isNativeTab && tabId) {
            if (mode === "push") pushPanelHistory(plugin, tabId, state);
            else replacePanelHistory(plugin, tabId, state);
            return;
        }
        try {
            const current = history.state && typeof history.state === "object" && !Array.isArray(history.state)
                ? history.state as Record<string, unknown> : {};
            const next = {
                ...current,
                [HISTORY_KEY]: target,
                moduleId: state.moduleId,
                scrollTop: state.scrollTop,
            };
            if (mode === "push") history.pushState(next, "", window.location.href);
            else history.replaceState(next, "", window.location.href);
        } catch (error) {
            // A host may keep a non-cloneable state object. Session restore still
            // works in that case, while plugin navigation itself remains usable.
            console.warn("[LvHome] Could not add plugin tab to browser history:", error);
        }
    }
    function saveCurrentScroll() {
        if (!isScreen(screen)) return;
        const stageTop = mainStageEl?.scrollTop ?? 0;
        const homeTop = homeEl?.scrollTop ?? 0;
        session.scrollTop[screen] = stageTop > 0 ? stageTop : homeTop;
    }
    function restoreScroll(target: ScreenId) {
        const top = session.scrollTop[target] ?? 0;
        // The keyed screen is replaced after the event handler returns. A
        // second frame makes the restore resilient to the browser moving the
        // focused tab button into view while the new screen is mounted.
        restoreTimers.forEach((timer) => window.clearTimeout(timer));
        restoreTimers = [];
        const apply = () => {
            if (homeEl) homeEl.scrollTop = top;
            if (mainStageEl) mainStageEl.scrollTop = top;
        };
        requestAnimationFrame(() => {
            apply();
            requestAnimationFrame(() => {
                apply();
                // Ledger rows arrive asynchronously. Keep the restored
                // position stable through that first render without leaving a
                // long-lived timer or fighting later user scrolling.
                restoreTimers.push(window.setTimeout(apply, 80), window.setTimeout(apply, 260));
            });
        });
    }
    let lastScreenSwitchTime = 0;
    let pendingSwitchTimer: number | undefined;

    function gotoScreen(s: ScreenId, historyMode: "push" | "replace" | "none" = "push") {
        if (screen === s) return;
        const now = Date.now();
        if (now - lastScreenSwitchTime < 100) {
            if (pendingSwitchTimer) window.clearTimeout(pendingSwitchTimer);
            pendingSwitchTimer = window.setTimeout(() => {
                pendingSwitchTimer = undefined;
                gotoScreen(s, historyMode);
            }, 100 - (now - lastScreenSwitchTime));
            return;
        }
        lastScreenSwitchTime = now;
        if (pendingSwitchTimer) {
            window.clearTimeout(pendingSwitchTimer);
            pendingSwitchTimer = undefined;
        }
        saveCurrentScroll();
        if (s !== "ledger") plugin.pendingActivityTarget = undefined;
        screen = s;
        void loadScreen(s);
        if (historyMode !== "none") writeScreenHistory(s, historyMode);
        restoreScroll(s);
    }
    async function loadScreen(target: ScreenId): Promise<void> {
        const request = ++screenLoadRequest;
        screenLoadError = "";
        const cached = screenCache.get(target);
        if (cached) {
            ScreenView = cached;
            loadedScreen = target;
            if (screen === target) restoreScroll(target);
            return;
        }
        try {
            const module = target === "overview"
                ? await import("./screens/overview.svelte")
                : target === "reminders"
                    ? await import("./screens/reminders.svelte")
                    : target === "ledger"
                        ? await import("./screens/ledger.svelte")
                        : target === "library"
                            ? await import("./screens/module-library.svelte")
                            : target === "study"
                                ? await loadHomeChunk("study").then((m) => ({ default: m.StudyScreen ?? m.default }))
                                : await import("./screens/members.svelte");
            const comp = module.default as unknown as ScreenComponent;
            screenCache.set(target, comp);
            if (request !== screenLoadRequest) return;
            ScreenView = comp;
            loadedScreen = target;
            // Browser back/forward changes `screen` through popstate without
            // going through gotoScreen. Re-apply restoration after the lazy
            // component has mounted so its scroll owner and session state are
            // available even when the import resolves after the first frame.
            if (screen === target) restoreScroll(target);
        } catch (error) {
            if (request !== screenLoadRequest) return;
            loadedScreen = null;
            screenLoadError = error instanceof Error ? error.message : String(error);
            showMessage(screenLoadError, 5000, "error");
        }
    }
    async function loadCapture(): Promise<void> {
        if (CaptureView) return;
        const request = ++captureLoadRequest;
        try {
            const module = await loadHomeChunk("quick-flow");
            if (request === captureLoadRequest) CaptureView = module.QuickCapture as unknown as Component<CaptureProps>;
        } catch (error) {
            if (request === captureLoadRequest) showMessage(String(error), 5000, "error");
        }
    }
    function applyPanelHistoryState(state: {screen: string; moduleId?: string; scrollTop?: number}) {
        if (!isScreen(state.screen)) return;
        const next = state.screen;
        restoringHistory = true;
        try {
            if (next === "ledger" && state.moduleId) {
                const allowed = Boolean(plugin.settings?.dbRefs?.[state.moduleId])
                    || (plugin.settings?.enabledModules ?? []).includes(state.moduleId);
                if (allowed) {
                    activeLedger = state.moduleId;
                    plugin.setActiveLedger(state.moduleId);
                }
            }
            if (next !== "ledger") plugin.pendingActivityTarget = undefined;
            if (typeof state.scrollTop === "number") session.scrollTop[next] = state.scrollTop;
            if (screen !== next) {
                screen = next;
                void loadScreen(next);
            }
            restoreScroll(next);
        } finally {
            restoringHistory = false;
        }
    }
    onMount(() => {
        void loadScreen(screen);
        let unregisterRestorer: (() => void) | undefined;
        if (isNativeTab && tabId) {
            unregisterRestorer = registerPanelHistoryRestorer(homeEl, (state) => applyPanelHistoryState(state));
            replacePanelHistory(plugin, tabId, buildScreenState(screen));
        } else if (!historyScreen(history.state)) {
            writeScreenHistory(screen, "replace");
        }
        const onPopState = (event: PopStateEvent) => {
            if (isNativeTab) return;
            const next = readBrowserHistoryState(event.state);
            if (!next) return;
            applyPanelHistoryState(next);
        };
        if (!isNativeTab) window.addEventListener("popstate", onPopState);
        return () => {
            if (!isNativeTab) window.removeEventListener("popstate", onPopState);
            unregisterRestorer?.();
            restoreTimers.forEach((timer) => window.clearTimeout(timer));
            restoreTimers = [];
            if (pendingSwitchTimer) {
                window.clearTimeout(pendingSwitchTimer);
                pendingSwitchTimer = undefined;
            }
        };
    });
    // svelte-ignore state_referenced_locally
    let activeLedger = $state(plugin.activeLedger ?? "certs");
    function openLedger(moduleId: string) {
        const changedModule = activeLedger !== moduleId;
        activeLedger = moduleId;
        plugin.setActiveLedger(moduleId);
        if (screen !== "ledger") gotoScreen("ledger");
        else if (changedModule) {
            saveCurrentScroll();
            writeScreenHistory("ledger", "push", moduleId);
            restoreScroll("ledger");
        }
    }
    function handleActiveLedgerChange(moduleId: string) {
        if (!moduleId) return;
        if (activeLedger !== moduleId) {
            activeLedger = moduleId;
            plugin.setActiveLedger(moduleId);
            if (screen === "ledger") {
                saveCurrentScroll();
                writeScreenHistory("ledger", "push", moduleId);
            }
        } else {
            plugin.setActiveLedger(moduleId);
        }
    }

    function openActivityTarget(target: Omit<ActivityTarget, "requestId">) {
        if (!plugin.settings.enabledModules.includes(target.moduleId) || !plugin.settings.dbRefs?.[target.moduleId]?.avId) {
            showMessage(t("activity.navigationUnavailable"), 4000, "error");
            return;
        }
        const requestId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
        session.scrollTop.ledger = 0;
        activeLedger = target.moduleId;
        plugin.pendingActivityTarget = { ...target, requestId };
        plugin.setActiveLedger(target.moduleId);
        if (screen !== "ledger") gotoScreen("ledger");
    }
    // R6（2026-10-09）：对外入口（状态栏角标/服务桥 openReminders/命令面板）在面板已挂载时
    // 直切页签——pendingScreen 只在挂载时消费，SiYuan 恢复的旧页签路径永远走不到挂载消费
    $effect(() => {
        const switchScreen = (s: string) => {
            if (isScreen(s)) {
                gotoScreen(s);
            } else {
                openLedger(s);
            }
        };
        plugin.panelScreenSwitch = switchScreen;
        return () => { if (plugin.panelScreenSwitch === switchScreen) plugin.panelScreenSwitch = undefined; };
    });
    $effect(() => {
        plugin.openActivityTarget = openActivityTarget;
        return () => {
            if (plugin.openActivityTarget === openActivityTarget) {
                plugin.openActivityTarget = undefined;
                plugin.pendingActivityTarget = undefined;
            }
        };
    });
    // 267 波：快速记录弹层（常驻挂载保草稿；任意页签 ⚡ 呼出）
    let captureOpen = $state(false);
    let captureInvoker: HTMLElement | undefined;
    let captureWasOpen = false;
    function openCapture(moduleId?: string, event?: MouseEvent, initialText?: string) {
        if ((plugin as any).pendingCapture) {
            (plugin as any).pendingCapture = undefined;
        }
        if (plugin.runtime?.guestModeActive) {
            showMessage(t("guest.writeBlocked"), 3500, "info");
            return;
        }
        captureInvoker = event?.currentTarget instanceof HTMLElement
            ? event.currentTarget
            : document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
        const intent = buildCaptureDraftFromText(initialText, plugin.settings?.enabledModules ?? [], moduleId);
        if (intent.mode === "event") {
            if (plugin.runtime) {
                (plugin.runtime as any).hubQuickMode = "event";
                (plugin.runtime as any).hubQuickEventSub = intent.eventSub;
                if (!initialText) (plugin.runtime as any).hubQuickDraft = undefined;
            }
        } else {
            const targetMod = intent.moduleId;
            if (targetMod) plugin.setActiveLedger(targetMod);
            if (plugin.runtime) {
                plugin.runtime.hubQuickModule = targetMod;
                (plugin.runtime as any).hubQuickMode = "ledger";
                (plugin.runtime as any).hubQuickEventSub = undefined;
                if (intent.draft) {
                    (plugin.runtime as any).hubQuickDraft = intent.draft;
                }
            }
        }
        captureOpen = true;
        void loadCapture();
    }
    $effect(() => {
        if (captureOpen) captureWasOpen = true;
        else if (captureWasOpen) {
            captureWasOpen = false;
            requestAnimationFrame(() => captureInvoker?.focus());
        }
    });
    $effect(() => {
        const overlayHandler = (
            kind: "capture" | "spotlight" | "emergency",
            payload?: { module?: string; text?: string },
        ) => {
            if (kind === "capture") openCapture(payload?.module, undefined, payload?.text);
            else if (kind === "spotlight") void openSpotlight();
            else if (kind === "emergency") void openEmergencyCardFromGuest();
        };
        (plugin as any).overlayRequestHandler = overlayHandler;
        const pendingOverlay = (plugin as any).pendingOverlay as
            | { kind: "capture" | "spotlight" | "emergency"; payload?: { module?: string; text?: string } }
            | undefined;
        if (pendingOverlay) {
            (plugin as any).pendingOverlay = undefined;
            overlayHandler(pendingOverlay.kind, pendingOverlay.payload);
        }
        const captureHandler = (e: Event) => {
            const detail = (e as CustomEvent<{ module?: string; text?: string }>)?.detail;
            openCapture(detail?.module, undefined, detail?.text);
        };
        const pendingCapture = (plugin as any).pendingCapture as { module?: string; text?: string } | undefined;
        if (pendingCapture) {
            (plugin as any).pendingCapture = undefined;
            openCapture(pendingCapture.module, undefined, pendingCapture.text);
        }
        const spotlightHandler = () => void openSpotlight();
        const emergencyHandler = () => void openEmergencyCardFromGuest();
        const lifeIndexHandler = async () => {
            try {
                const { openLifeIndexModal } = await import("@/core/overview-modals");
                const allReminders = plugin.scan?.reminders ?? plugin.runtime?.cache?.reminders ?? [];
                await openLifeIndexModal({ plugin, allReminders, t, DialogCls: Dialog, showMessageFn: showMessage });
            } catch (err) {
                console.error("[siyuan-home] failed to open life index modal", err);
            }
        };
        const storeHandler = () => {
            openLedger("stock");
        };
        const locationHandler = async () => {
            try {
                const { openLocationSearchModal } = await import("@/core/overview-modals");
                const allReminders = plugin.scan?.reminders ?? plugin.runtime?.cache?.reminders ?? [];
                await openLocationSearchModal({ plugin, allReminders, t, DialogCls: Dialog, showMessageFn: showMessage });
            } catch (err) {
                console.error("[siyuan-home] failed to open location index modal", err);
            }
        };
        const events = [
            ["siyuan-home:open-capture", captureHandler],
            ["siyuan-home:open-spotlight", spotlightHandler],
            ["siyuan-home:open-emergency", emergencyHandler],
            ["siyuan-home:open-life-index", lifeIndexHandler],
            ["siyuan-home:open-store", storeHandler],
            ["siyuan-home:open-location", locationHandler],
        ] as const;
        for (const [e, fn] of events) window.addEventListener(e, fn as any);
        return () => {
            for (const [e, fn] of events) window.removeEventListener(e, fn as any);
            if ((plugin as any).overlayRequestHandler === overlayHandler) {
                (plugin as any).overlayRequestHandler = undefined;
            }
        };
    });
    // 268 波（Linear 式键盘优先）：N 呼出快速记录、Ctrl+K 全景检索、G 访客模式、1~5 切主屏、? 快捷键帮助（仅焦点在管家内且非输入态有效）
    const SCREEN_HOTKEYS: readonly ScreenId[] = ["overview", "reminders", "ledger", "members", "library"];
    $effect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (isImeComposing(e)) return;
            const el = e.target as HTMLElement | null;
            // 任意宿主弹窗、插件弹窗或生活检索打开时不响应快捷键，杜绝多层抢键与重复弹窗堆叠。
            // 2026-11-21 走查修复：移动宿主本身就是一个 .b3-dialog（b3-dialog--lvmobile），恒命中导致
            // 带物理键盘设备（平板/折叠屏）在移动宿主内快捷键永久失效——排除自身宿主。
            if (document.querySelector("dialog[open], .b3-dialog:not(.b3-dialog--lvmobile), .lv-modal.open, .lv-spotlight-dialog-body")) return;
            if ((e.ctrlKey || e.metaKey) && (e.key === "k" || e.key === "K")) {
                // 仅当焦点落在小驴管家宿主容器内部且非编辑器内部时响应，避免抢占思源官方插入超链接快捷键
                if (homeEl && homeEl.contains(el) && !homeEl.closest(".fn__none") && !el?.isContentEditable && !el?.closest?.("[contenteditable='true']")) {
                    e.preventDefault();
                    void openSpotlight();
                    return;
                }
                return;
            }
            if (captureOpen) return;
            const inActiveHomePanel = Boolean(homeEl && homeEl.contains(el) && !homeEl.closest(".fn__none"));
            const isTypingEl = Boolean(el && (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || el.isContentEditable || el.closest?.("[contenteditable='true']")));
            if (!isImeComposing(e) && !e.metaKey && !e.ctrlKey && !e.altKey && inActiveHomePanel && !isTypingEl) {
                if (e.key === "g" || e.key === "G") {
                    e.preventDefault();
                    void toggleGuestMode();
                    return;
                }
                if (e.key >= "1" && e.key <= "5") {
                    const target = SCREEN_HOTKEYS[Number(e.key) - 1];
                    if (target) {
                        e.preventDefault();
                        if (target === "ledger") openLedger(activeLedger || "certs");
                        else gotoScreen(target);
                    }
                    return;
                }
                if (e.key === "?") {
                    e.preventDefault();
                    void openShortcutHelp();
                    return;
                }
            }
            if (e.key !== "n" && e.key !== "N") return;
            if (isImeComposing(e) || e.metaKey || e.ctrlKey || e.altKey) return;
            // 严格限定焦点在小驴管家容器内且不在输入元素内才触发单键 N，绝不劫持思源其他区域或兄弟插件
            if (!homeEl || !homeEl.contains(el) || homeEl.closest(".fn__none")) return;
            if (el && (["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName) || el.isContentEditable || el.closest?.("[contenteditable='true']"))) return;
            e.preventDefault();
            openCapture();
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    });
    // 状态栏/通知入口可预选页签（plugin.pendingScreen，消费后清空）——初始快照为设计意图。
    // 单次读取落局部量：快照语义不变，且消除同逻辑两处 state_referenced_locally 警告
    // svelte-ignore state_referenced_locally
    const rawPending = plugin.pendingScreen;
    // svelte-ignore state_referenced_locally
    plugin.pendingScreen = undefined;
    if (rawPending && !isScreen(rawPending)) {
        // svelte-ignore state_referenced_locally
        plugin.setActiveLedger(rawPending);
    }
    const pendingScreen: ScreenId | undefined = isScreen(rawPending)
        ? rawPending
        : (rawPending ? "ledger" : undefined);
    function readLastScreen(): ScreenId | undefined {
        try {
            const value = sessionStorage.getItem("siyuan-home:last-screen");
            return isScreen(value) ? value : undefined;
        } catch { return undefined; }
    }
    let screen: ScreenId = $state(pendingScreen ?? historyScreen(history.state) ?? readLastScreen() ?? "overview");
    // 297 波：家庭协作只读访客模式（必须订阅 version，否则点击盾牌切换后横幅与高亮不即时响应）
    const isGuestMode = $derived.by(() => {
        void version;
        return !!plugin.runtime?.guestModeActive;
    });
    async function toggleGuestMode() {
        const next = !plugin.runtime?.guestModeActive;
        // 进入方向加确认：按钮与移动端关闭键相邻，曾发生误触开启访客态导致写操作被禁（2026-11-17 走查）。
        // 退出方向：若已设置本地 4~6 位 PIN 门禁，必须通过 PIN 校验才能解除访客只读态！
        if (next) {
            const proceed = () => void applyGuestMode(next);
            const { confirm } = await import("@/libs/dialog");
            confirm(t("guest.modeToggle"), t("guest.bannerDesc"), proceed);
            return;
        }
        const pinHash = plugin.settings?.guestPinHash;
        if (pinHash) {
            const { openGuestPinVerifyDialog } = await import("@/core/guest-pin-dialog");
            openGuestPinVerifyDialog({
                storedHash: pinHash,
                t,
                DialogCls: Dialog,
                onVerified: () => applyGuestMode(false),
            });
            return;
        }
        await applyGuestMode(next);
    }
    async function applyGuestMode(next: boolean) {
        try {
            const { withRuntime } = await import("@/core/hub/actions");
            await withRuntime(plugin as any, (rt) => {
                rt.guestModeActive = next;
            }, { allowInGuestMode: true });
            version += 1;
            plugin.emitHubChanged?.();
            showMessage(t(next ? "guest.modeActive" : "guest.modeInactive"), 3000, "info");
        } catch {
            showMessage(t("ledger.saveFailed"), 4000, "error");
        }
    }
    async function openEmergencyCardFromGuest() {
        try {
            const { openEmergencyCardDialog } = await import("@/core/emergency-card-dialog");
            const { renderLedgerAll } = await import("@/core/siyuan");
            const { cellContentText } = await import("@/core/avcell");
            await openEmergencyCardDialog({
                t,
                plugin,
                DialogCls: Dialog,
                showMessageFn: showMessage,
                renderLedgerAllFn: renderLedgerAll,
                cellTextFn: cellContentText,
            });
        } catch { /* ignore */ }
    }

    async function openSpotlight() {
        try {
            await (plugin as any).ensureLedgerColumns?.();
            const { openSpotlightDialog } = await import("@/core/spotlight-dialog");
            const { renderLedgerAll } = await import("@/core/siyuan");
            const { cellContentText } = await import("@/core/avcell");
            await openSpotlightDialog({
                t,
                plugin: plugin as any,
                DialogCls: Dialog as any,
                renderLedgerAllFn: renderLedgerAll,
                cellTextFn: cellContentText,
                onNavigateToTarget: (target) => {
                    openActivityTarget(target);
                },
            });
        } catch (e) {
            console.warn("[LvHome] spotlight open failed:", e);
        }
    }

    async function openShortcutHelp() {
        try {
            const { escapeHtml, openModalShell } = await import("@/core/modal-shell");
            const rows: Array<[string, string]> = [
                [t("shortcuts.keyOpen"), t("shortcuts.keyOpenDesc")],
                [t("shortcuts.keySearch"), t("shortcuts.keySearchDesc")],
                [t("shortcuts.keyCapture"), t("shortcuts.keyCaptureDesc")],
                [t("shortcuts.keyGuest"), t("shortcuts.keyGuestDesc")],
                [t("shortcuts.keyTabs"), t("shortcuts.keyTabsDesc")],
                [t("shortcuts.keyHelp"), t("shortcuts.keyHelpDesc")],
                [t("shortcuts.keyEsc"), t("shortcuts.keyEscDesc")],
            ];
            const listHtml = rows.map(([k, desc]) =>
                `<div class="lv-kbd-help-row"><span>${escapeHtml(desc)}</span><kbd class="lv-kbd-help-key">${escapeHtml(k)}</kbd></div>`,
            ).join("");
            const shell = openModalShell({
                DialogCls: Dialog as any,
                title: t("shortcuts.helpTitle"),
                bodyId: "lv-shortcut-help-body",
                body: `<p class="lv-caption" style="margin:0 0 8px;">${escapeHtml(t("shortcuts.helpDesc"))}</p><div class="lv-kbd-help-list">${listHtml}</div>`,
                width: "min(480px, 92vw)",
                actions: [{ id: "close", label: escapeHtml(t("shortcuts.close")), kind: "primary" }],
            });
            const closeBtn = shell.button("close");
            if (closeBtn) closeBtn.onclick = () => shell.close();
        } catch (e) {
            console.warn("[LvHome] shortcut help open failed:", e);
        }
    }
    // 提醒页签待办红点（version 驱动重算，随扫描更新）
    const pendingTotal = $derived.by(() => {
        void version;
        return plugin.scan?.reminders?.length ?? plugin.runtime?.cache?.reminders?.length ?? 0;
    });
    const currentViewTitle = $derived.by(() => {
        void version;
        if (screen === "overview") return t("nav.todayButler");
        if (screen === "reminders") return t("nav.allReminders");
        if (screen === "library") return t("nav.libraryEntry");
        if (screen === "members") return t("tab.members");
        if (screen === "study") return t("study.title");
        const modName = t(`module.${activeLedger}`);
        return modName !== `module.${activeLedger}` ? modName : t("tab.ledger");
    });

    const mobileNavItems: Array<{ id: "overview" | "ledger" | "capture" | "library"; key: string; icon: UiIconName }> = [
        { id: "overview", key: "tab.mobile.today", icon: "home" },
        { id: "ledger", key: "tab.mobile.ledgers", icon: "note" },
        { id: "capture", key: "tab.mobile.quickAdd", icon: "add" },
        { id: "library", key: "tab.mobile.library", icon: "layout" },
    ];

    // Tab 挂载即注册刷新回调（扫描完成 → version 递增驱动各屏 $derived 重算，H02：
    // 动作/扫描后留在当前页即时更新，不靠切页重挂载；多实例安全）
    let version = $state(0);

    // T-P1-09 30 秒可逆体验沙盒：顶栏入口与弹窗在懒分包内，纯内存零持久化；主包仅按需加载入口。
    type SandboxLauncherProps = { t: (key: string) => string; oncleared?: () => void };
    let SandboxLauncherView = $state<Component<SandboxLauncherProps> | null>(null);
    onMount(() => {
        void loadHomeChunk("sandbox")
            .then((module) => { SandboxLauncherView = module.SandboxLauncher as unknown as Component<SandboxLauncherProps>; })
            .catch(() => { /* 分包缺失时不打扰前台；点击继续走既有主流程 */ });
    });
    let initialScanError = $state("");

    /** 学业二级页入口：先写目标（孩子预选），再切 study；同屏重复点击时用 version 唤醒消费。 */
    function openStudy(childId?: string) {
        const child = childId ? resolveStudyChild(plugin.settings, childId) : null;
        const normalizedChildId = child?.id ?? childId;
        if (normalizedChildId) session.studyChildId = normalizedChildId;
        requestStudyScreen(plugin, { childId: normalizedChildId });
        if (screen === "study") version += 1;
        else gotoScreen("study");
    }
    async function refreshInitialScan(force = false) {
        initialScanError = "";
        try {
            await plugin.refreshHub(undefined, force);
            initialScanError = "";
        } catch (e) {
            initialScanError = formatUserKernelError(e);
        }
    }
    $effect(() => {
        const listener = () => {
            version += 1;
            if (plugin.activeLedger && plugin.activeLedger !== activeLedger) {
                activeLedger = plugin.activeLedger;
            }
            if (plugin.runtime?.scannedAt && !plugin.scan?.errors?.length) initialScanError = "";
        };
        // Settings pages may be hosted outside this keyed screen tree. Refresh
        // ordinary plugin-object reads immediately after a saved replacement,
        // including first-run completion and resetting the onboarding wizard.
        const onSettingsReplaced = (event: Event) => {
            const detail = (event as CustomEvent<{ plugin?: HomePluginLike }>).detail;
            if (detail?.plugin && detail.plugin !== plugin) return;
            plugin.ledgerEpoch = (plugin.ledgerEpoch ?? 0) + 1;
            listener();
        };
        (plugin.hubListeners as Set<() => void>).add(listener);
        window.addEventListener("siyuan-home:settings-replaced", onSettingsReplaced);
        // 225 波修复：refreshHub 必须延后到 effect 同步作用域之外——其缓存路径会在本次 flush 内
        // 同步触发 hubListeners（version++），在 effect 依赖跟踪未定型时形成
        // effect_update_depth_exceeded 无限循环（真机首启即崩、页签全冻结）
        const timer = window.setTimeout(() => { void refreshInitialScan(); }, 0);
        return () => {
            window.clearTimeout(timer);
            (plugin.hubListeners as Set<() => void>).delete(listener);
            window.removeEventListener("siyuan-home:settings-replaced", onSettingsReplaced);
        };
    });
</script>

<div class="lv-home lv-tab" bind:this={homeEl} tabindex="-1">
    <div class="lv-shell-frame">
        <!-- 1. 左侧统一扁平导航栏（风格 A · 石墨清雾，告别双重重复导航） -->
        <TabRailNav
            {plugin}
            {screen}
            {activeLedger}
            {pendingTotal}
            {version}
            {t}
            onGotoScreen={gotoScreen}
            onOpenLedger={openLedger}
            onOpenCapture={(e) => openCapture(undefined, e)}
            onOpenSpotlight={openSpotlight}
            onOpenSetting={() => plugin.openSetting()}
        />

        <!-- 2. 中间主工作台 -->
        <div class="lv-main-stage" bind:this={mainStageEl}>
            <header class="lv-tabbar lv-tabbar--slim">
                <div class="lv-appbrand">
                    <span class="lv-logo" aria-hidden="true"><UiIcon name="home" size={18} className="lv-logo-mark" /></span>
                    <div class="lv-appbrand-t">
                        <b>{currentViewTitle}</b>
                    </div>
                </div>
                <span class="lv-tabbar__title lv-rail-dup-hide">{currentViewTitle}</span>
                <span class="fn__flex-1" aria-hidden="true"></span>
                <div class="lv-avatar-wrap">
                    <AvatarSettings {plugin} {t} />
                </div>
                <!-- 呼吸状态点 + 扫描时间，支持点击一键触发重新扫描 -->
                <button type="button" class="lv-hubstatus lv-caption"
                    title={`${t("hub.scannedAt")} ${formatLocalTime(plugin.runtime?.scannedAt) ?? "—"} · ${t("hub.rescan")}`}
                    aria-label={`${t("hub.scannedAt")} ${formatLocalTime(plugin.runtime?.scannedAt) ?? "—"}${plugin.scan?.errors?.length ? ` · ${t("dash.stripErrors")} ${plugin.scan.errors.length}` : ""}`}
                    onclick={() => void refreshInitialScan(true)}>
                    <i class="lv-pulse" class:orange={plugin.scan?.stale && !plugin.scan?.errors?.length}
                        class:red={(plugin.scan?.errors?.length ?? 0) > 0} aria-hidden="true"></i>
                    <span class="lv-num">{formatLocalTime(plugin.runtime?.scannedAt, { hour: "2-digit", minute: "2-digit" }) ?? "—"}</span>
                    {#if plugin.scan?.stale}<span class="lv-badge orange" title={plugin.scan.errors.map((e) => e.moduleId).join(", ")}>{t("hub.stale")}</span>{/if}
                </button>
                <div class="lv-tabbar-actions">
                    <!-- 搜索/快速记录/设置在宽屏由左侧导航栏承担，顶栏同名按钮只在窄屏（无侧栏）出现 -->
                    <button type="button" class="lv-iconbtn lv-rail-dup" aria-label={t("spotlight.title")} title={onMobileClose ? t("spotlight.title") : `${t("spotlight.title")} (Ctrl+K)`} onclick={openSpotlight}><UiIcon name="search" size={16} /></button>
                    <button type="button" class="lv-iconbtn" class:orange={isGuestMode} aria-label={t("guest.modeToggle")} title={onMobileClose ? t("guest.modeToggle") : `${t("guest.modeToggle")} (G)`} onclick={toggleGuestMode}><UiIcon name="shield" size={16} /></button>
                    {#if SandboxLauncherView}
                        <SandboxLauncherView {t} oncleared={() => showMessage(t("sandbox.cleared"), 2400, "info")} />
                    {/if}
                    <button type="button" class="lv-iconbtn lv-rail-dup lv-rail-dup--capture" aria-label={t("capture.title")} title={onMobileClose ? t("capture.title") : `${t("capture.title")} (N)`} onclick={(event) => openCapture(undefined, event)}><UiIcon name="bolt" size={16} /></button>
                    <button type="button" class="lv-iconbtn lv-rail-dup" aria-label={t("tab.settings")} title={t("tab.settings")} onclick={() => plugin.openSetting()}><UiIcon name="settings" size={16} /></button>
                    {#if onMobileClose}
                        <button type="button" class="lv-iconbtn lv-mobile-close" aria-label={t("close")} title={t("close")} onclick={onMobileClose}><UiIcon name="close" size={16} /></button>
                    {/if}
                </div>
            </header>

            {#if isGuestMode}
                <TabGuestBanner
                    {t}
                    onOpenEmergencyCard={openEmergencyCardFromGuest}
                    onToggleGuestMode={toggleGuestMode}
                />
            {/if}

            {#key screen}
                <div id={`lv-panel-${screen}`} class="lv-screen lv-anim" class:lv-panel-ledger={screen === "ledger"} role="tabpanel" tabindex="0">
                    <ErrorBoundary {t} onretry={() => { /* screen switch resets naturally via {#key} */ }}>
                        {#if screenLoadError}
                            <div class="lvx-error" role="alert"><b class="lvx-error__title">{t("error.unknown")}</b><span class="lvx-error__desc">{screenLoadError}</span><span class="lvx-error__actions"><button type="button" class="b3-button b3-button--outline" onclick={() => void loadScreen(screen)}>{t("error.retry")}</button></span></div>
                        {:else if loadedScreen !== screen || !ScreenView}
                            <div class="lv-card lv-screen-loading" role="status" aria-live="polite" aria-busy="true" aria-label={t("activity.loading")}>
                                <span class="lv-skel lv-skel--w42-h16" aria-hidden="true"></span>
                                <span class="lv-skel lv-skel--w78-h12" aria-hidden="true"></span>
                                <span class="lv-skel lv-skel--w64-h12" aria-hidden="true"></span>
                            </div>
                        {:else}
                            <ScreenView {plugin} {t} {version} {activeLedger} {initialScanError} onRetryScan={() => refreshInitialScan(true)} onCapture={(moduleId?: string) => openCapture(moduleId)} onGoto={(s: ScreenId) => gotoScreen(s)} onOpenStudy={openStudy} onOpenLedger={openLedger} onActiveLedgerChange={handleActiveLedgerChange} />
                        {/if}
                    </ErrorBoundary>
                </div>
            {/key}
        </div>

    </div>

    <!-- 移动端统一底部主导航 (4 项 ≥44px 触控目标：今日 / 常用台账 / 记一笔 / 台账库) -->
    <nav class="lv-mobile-bottom-nav" role="tablist" aria-label={t("tab.title")}>
        {#each mobileNavItems as item (item.id)}
            {@const active = item.id !== "capture" && (screen === item.id || (screen === "study" && item.id === "ledger"))}
            <button
                type="button"
                id={`lv-mob-tab-${item.id}`}
                class="lv-mob-nav-item"
                class:on={active}
                role="tab"
                aria-selected={active}
                onclick={(event) => {
                    try { lvLaunchpad.haptic(10); } catch { /* soft */ }
                    if (item.id === "capture") openCapture(undefined, event);
                    else gotoScreen(item.id);
                }}
            >
                <span class="lv-mob-nav-icon">
                    <UiIcon name={item.icon} size={20} />
                    {#if item.id === "overview" && pendingTotal > 0}
                        <span class="lv-mob-badge" aria-hidden="true"></span>
                    {/if}
                </span>
                <span class="lv-mob-nav-label">{t(item.key)}</span>
            </button>
        {/each}
    </nav>

    <!-- 267 波：快速记录弹层（常驻挂载——关闭仅收起，草稿保留） -->
    {#if CaptureView}
        <CaptureView {plugin} {t} {version} bind:open={captureOpen} />
    {/if}
</div>
