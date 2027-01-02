import { Dialog, Plugin } from "siyuan";
import { mount, unmount } from "svelte";
import "./index.scss";

import TabPanel from "@/panels/tab-panel.svelte";
import { svelteDialog } from "@/libs/dialog";
import { loadSettings, saveSettings, semanticSettingsFingerprint } from "@/core/settings";
import { loadRuntime, type HubRuntime } from "@/core/hub/runtime";
import { type ProvisioningReport } from "@/core/provisioner";
import { type ScanResult } from "@/core/hub/scanner";
import type { EcosystemController } from "@/core/ecosystem-integration";
import type { PluginContextMenusController } from "@/core/plugin-context-menus";
import { registerPluginEntrypoints, type PluginEntrypointsController } from "@/core/plugin-entrypoints";
import { initPluginAuthGuard, type PluginAuthGuardController } from "@/core/plugin-auth-guard";
import { SCHEMA_CATALOG } from "@/core/schema";
import type { HomeSettings } from "@/types";
import type { LvSearchResultItem } from "@/libs/lv-notice-kit";
import { homeNotify, withDocLock } from "@/libs/notice";
import { CompositeDisposer } from "@/core/disposer";
import { DeferredWarmupScheduler } from "@/core/hub/deferred-warmup-scheduler";
import { restoreScanFromCache, applyRuntimeActionToSnapshot } from "@/core/hub/runtime-snapshot";
import { RemindersController } from "@/core/hub/reminders-controller";
import { ScannerOrchestrator } from "@/core/hub/scanner-orchestrator";
import { NavigationController } from "@/core/hub/navigation-controller";
import { LaunchpadController } from "@/core/hub/launchpad-controller";
import { setRowLogSyncLoader } from "@/core/rowlog";
import {
    clearPendingShardOutboxOnUninstall,
    createSiyuanDiaryTransport,
    drainPendingShardOutbox,
    flushAllShardQueues,
    HOME_STORAGE_PREFIX,
    resumeShardOutboxPersistence,
    snapshotPendingShardQueuesToOutboxSync,
} from "@/core/diary-envelope";
import { saveRuntime, semanticRuntimeFingerprint } from "@/core/hub/runtime-store";
import { disposeSyncSafeSaves, initSyncSafeSaves } from "@/core/sync-safe-save";
import { createSingleFlightUntilStable } from "@/core/single-flight";
import { initPluginBootstrap } from "@/core/hub/plugin-bootstrap";
import { formatUserKernelError } from "@/core/siyuan-transport";
import { setAvConflictHandler, showAvWriteConflictDialog } from "@/core/av-conflict";
import { getSyncReconcileFailures, recordSyncReconcileFailure } from "@/core/sync-reconcile-diagnostics";
import { clearHomeBridgeCallerProof, initHomeBridgeCallerProof } from "@/core/bridge-caller-proof";
import { isWithinSelfWriteWindow } from "@/core/self-write-guard";
import { registerHomeEnwire } from "@/core/encrypted-notebook";
import { disposeStudyExamBridge } from "@/core/study/study-exam-bridge";
import { configureHomeChunks, loadHomeChunk, disposeHomeChunks, tryLoadHomeChunk } from "@/core/home-chunks/loader";
import { disposeWave4CanaryShim, initWave4CanaryShim } from "@/libs/wave4-canary-shim";

/**
 * 小驴管家（Lv Home）微内核装配器
 */
export default class LvHomePlugin extends Plugin {
    settings!: HomeSettings;
    runtime!: HubRuntime;
    scan: ScanResult = {
        reminders: [],
        counts: { overdue: 0, soon: 0, lead: 0 },
        scannedAt: new Date().toISOString(),
        errors: [],
        stale: false,
        derived: [],
        byModule: {},
    };

    /** 树状幂等生命周期管理 (CompositeDisposer) */
    disposer = new CompositeDisposer();
    launchpadScope?: CompositeDisposer;
    readonly timeoutIds = new Set<number>();
    schemaCatalog: Record<string, any> = SCHEMA_CATALOG;
    hubListeners = new Set<() => void>();
    scanSeq = 0;
    ledgerEpoch = 0;
    activeLedger = "certs";
    pendingScreen?: string;
    panelScreenSwitch?: (screen: string) => void;
    /** 面板尚未挂载时的覆盖层意图（快速记录/全景检索/急救卡），挂载后消费 */
    pendingOverlay?: { kind: "capture" | "spotlight" | "emergency"; payload?: { text?: string; module?: string } };
    /** 面板已挂载时由 TabPanel 注册，直接执行覆盖层意图，避免丢失 window 事件 */
    overlayRequestHandler?: (kind: "capture" | "spotlight" | "emergency", payload?: { text?: string; module?: string }) => void;
    pendingActivityTarget?: any;
    openActivityTarget?: (target: any) => void;
    isUnloading = false;
    private onDataChangedInFlight: Promise<void> | null = null;
    private onDataChangedPending = false;
    private onDataChangedPendingReason: string | undefined = undefined;
    private lastDataChangeRefreshAt = 0;
    private dataChangeRefreshInFlight: Promise<void> | null = null;
    private dataChangeRefreshPending = false;
    private deferredDataChangeTimer: ReturnType<typeof setTimeout> | undefined = undefined;
    private static readonly DATA_CHANGE_REFRESH_COOLDOWN_MS = 3000;
    // SiYuan 3.9 的 dataChanges/push_reload 实测在写后约 3-4s 到达；窗口必须覆盖它，
    // 否则本机 saveData 的回响会被误判为外部变更，触发“扫描→写盘→再扫描”的自激回路。
    private static readonly SELF_WRITE_SILENCE_MS = 15000;

    // 领域与编排控制器
    private readonly remindersController = new RemindersController(this);
    private readonly scannerOrchestrator = new ScannerOrchestrator(this);
    private readonly navigationController = new NavigationController(this);
    private readonly launchpadController = new LaunchpadController(this);

    /** 45s 静默期延迟预热调度器 */
    private readonly warmupScheduler = new DeferredWarmupScheduler({
        isUnloading: () => this.isUnloading,
        scheduleTimeout: (cb, delay) => this.scheduleTimeout(cb, delay),
        clearTimeout: (timer) => {
            window.clearTimeout(timer);
            this.timeoutIds.delete(timer);
        },
        trigger: () => this.triggerDeferredWarmup(),
        runWarmupTasks: async () => {
            // 单装生态：45s 静默后异步预热共享 AI 路由（动态 import，不阻塞后续维护任务与首屏）
            void import("@/core/ai-nlp")
                .then(({ ensureHomeSharedAiRouter }) => ensureHomeSharedAiRouter())
                .catch(() => undefined);
            if (this.settings?.onboarded) {
                await drainPendingShardOutbox(createSiyuanDiaryTransport(this), {
                    storagePrefix: HOME_STORAGE_PREFIX,
                }).catch(() => undefined);
                if (this.isUnloading) return;
            }
            await this.adoptHistoryLedgers();
            if (this.isUnloading) return;
            await this.cleanupLegacyJournalDocs();
            if (this.isUnloading) return;
            await this.refreshHub(undefined, true, { internalWarmup: true });
            if (this.isUnloading) return;
            if (this.settings?.onboarded && this.app) {
                const { autoHealMemosFromDailyNote } = await import("@/core/doc-sync");
                if (this.isUnloading) return;
                // v4：停用旧 doc-sync 尾部 ## 历史记录与流水 追写，改为日记 dom 原子信封写
                autoHealMemosFromDailyNote(this);
            }
        },
    });

    get deferredWarmupTimer(): number | undefined { return this.warmupScheduler.timerId; }
    set deferredWarmupTimer(v: number | undefined) { this.warmupScheduler.timerId = v; }
    get deferredWarmupIdleId(): number | undefined { return this.warmupScheduler.idleId; }
    set deferredWarmupIdleId(v: number | undefined) { this.warmupScheduler.idleId = v; }
    get deferredWarmupPromise(): Promise<void> | null { return this.warmupScheduler.inFlightPromise; }
    set deferredWarmupPromise(v: Promise<void> | null) { this.warmupScheduler.inFlightPromise = v; }
    get deferredWarmupCompleted(): boolean { return this.warmupScheduler.isCompleted; }
    set deferredWarmupCompleted(v: boolean) { this.warmupScheduler.isCompleted = v; }

    static readonly DEFERRED_WARMUP_DELAY_MS = DeferredWarmupScheduler.DEFAULT_DELAY_MS;

    private readonly provisionLedgersSingleFlight = createSingleFlightUntilStable(
        () => [...new Set(this.settings.enabledModules)].sort().join("\0"),
        () => this.scannerOrchestrator.provisionLedgers(),
    );

    entrypointsController?: PluginEntrypointsController;
    authGuardController?: PluginAuthGuardController;
    contextMenusController?: PluginContextMenusController;
    ecosystemController?: EcosystemController;

    i18nText(key: string): string { return String(this.i18n?.[key] ?? key); }

    scheduleTimeout(callback: () => void, delay: number): number {
        let timer = 0;
        timer = window.setTimeout(() => {
            this.timeoutIds.delete(timer);
            callback();
        }, delay);
        this.timeoutIds.add(timer);
        return timer;
    }

    private hubChangedScheduled = false;
    emitHubChanged(): void {
        if (this.hubChangedScheduled) return;
        this.hubChangedScheduled = true;
        queueMicrotask(() => {
            this.hubChangedScheduled = false;
            this.hubListeners.forEach((fn) => fn());
        });
    }

    initScanFromCache(): void {
        const { scan, todayDueCount } = restoreScanFromCache(this.runtime?.cache, this.settings, this.runtime);
        this.scan = scan;
        this.updateStatusbar(todayDueCount);
    }

    updateStatusbar(count: number): void { this.entrypointsController?.updateStatusbar(count); }

    async onload() {
        this.isUnloading = false;
        /* T-W2-12：早期挂上 eventBus sync-start/sync-end 监听，settings/runtime 主路径走同步友好落盘。 */
        initSyncSafeSaves(this);
        resumeShardOutboxPersistence();
        configureHomeChunks({ pluginId: this.name });
        if (typeof document !== "undefined") void loadHomeChunk("diary-footprint").catch(() => {});
        // 启动接入不阻塞 onload：有 runtime 共享、缺失/异常静默降级。
        const pluginVersion = typeof __PLUGIN_VERSION__ !== "undefined" ? __PLUGIN_VERSION__ : undefined;
        void initWave4CanaryShim({
            pluginId: this.name || "siyuan-home",
            pluginVersion,
            kitVersion: pluginVersion,
        }).catch(() => undefined);
        initHomeBridgeCallerProof(this);
        this.disposer.dispose();
        this.disposer = new CompositeDisposer();
        const disposer = this.disposer;
        disposer.add(() => disposeWave4CanaryShim());
        const isAlive = (): boolean => !this.isUnloading && !disposer.isDisposed && this.disposer === disposer;
        this.launchpadScope = undefined;
        this.warmupScheduler.cancel();
        this.warmupScheduler.isCompleted = false;

        if (typeof performance !== "undefined" && typeof performance.mark === "function") {
            performance.mark("lvhome-onload-start");
        }

        this.entrypointsController = registerPluginEntrypoints({
            plugin: this,
            t: (k) => this.i18nText(k),
            i18n: this.i18n,
            showTab: () => this.showTab(),
            openRemindersScreen: () => this.openRemindersScreen(),
            openModuleTab: (m) => this.openModuleTab(m),
            openSetting: () => this.openSetting(),
            getActiveLedger: () => this.activeLedger,
            setPendingScreen: (s) => { this.pendingScreen = s; },
            getPanelScreenSwitch: () => this.panelScreenSwitch,
            scheduleTimeout: (fn, delay) => this.scheduleTimeout(fn, delay),
            mountTab: (element, context) => {
                void this.triggerDeferredWarmup();
                const inst = mount(TabPanel, { target: element, props: { plugin: this, tabId: context?.tabId } });
                return () => {
                    if (typeof inst === "function") (inst as () => void)();
                    else if (inst) void unmount(inst);
                };
            },
        });
        this.disposer.add(this.entrypointsController);
        this.disposer.add(this.warmupScheduler);

        setRowLogSyncLoader(() => import("@/core/doc-sync"));
        this.disposer.add(() => setRowLogSyncLoader(null));

        this.settings = await loadSettings(this);
        if (!isAlive()) return;
        this.runtime = await loadRuntime(this);
        if (!isAlive()) return;
        // AV 写入乐观锁冲突弹窗：统一走插件 i18n + 思源 Dialog，每次写入后关闭时清理
        setAvConflictHandler((info) => showAvWriteConflictDialog(info, {
            t: (key) => this.i18nText(key),
            DialogCls: Dialog,
        }));
        disposer.add(() => setAvConflictHandler(null));
        this.initScanFromCache();
        disposer.add(registerHomeEnwire(() => String(this.settings?.targetNotebookId || ""), isAlive));
        // EN-01 Wave 1b：数据质量探针懒加载，避免把健康检查整块并入主包（bundle 预算）。
        void import("@/core/health")
            .then((mod) => {
                if (!isAlive()) return;
                const disposeDoctorChecks = mod.registerHomeDoctorChecks(isAlive);
                if (typeof disposeDoctorChecks === "function") disposer.add(disposeDoctorChecks);
            })
            .catch(() => undefined);
        if (!isAlive()) return;

        this.authGuardController = initPluginAuthGuard({
            plugin: this,
            t: (k) => this.i18nText(k),
            emitHubChanged: () => this.emitHubChanged(),
            scheduleTimeout: (fn, delay) => this.scheduleTimeout(fn, delay),
            showTab: () => this.showTab(),
        });
        this.disposer.add(this.authGuardController);
        this.authGuardController.checkRestoredAuth();

        initPluginBootstrap(this);
        if (!isAlive()) return;

        if (typeof window !== "undefined") {
            const flushOnHide = () => {
                snapshotPendingShardQueuesToOutboxSync();
                void flushAllShardQueues({ scheduleRetryOnFail: true }).catch(() => {});
            };
            const onVisibility = () => {
                if (typeof document !== "undefined" && document.visibilityState === "hidden") flushOnHide();
            };
            window.addEventListener("pagehide", flushOnHide);
            if (typeof document !== "undefined") {
                document.addEventListener("visibilitychange", onVisibility);
            }
            this.disposer.add(() => {
                window.removeEventListener("pagehide", flushOnHide);
                if (typeof document !== "undefined") {
                    document.removeEventListener("visibilitychange", onVisibility);
                }
            });
        }

        if (typeof performance !== "undefined" && typeof performance.mark === "function") {
            performance.mark("lvhome-onload-end");
            try { performance.measure("lvhome-onload", "lvhome-onload-start", "lvhome-onload-end"); } catch { /* measure */ }
        }
    }

    onLayoutReady() {
        if (typeof performance !== "undefined" && typeof performance.mark === "function") {
            performance.mark("lvhome-layout-ready-start");
        }
        try {
            if (this.settings?.onboarded && !this.isUnloading) {
                void drainPendingShardOutbox(createSiyuanDiaryTransport(this), {
                    storagePrefix: HOME_STORAGE_PREFIX,
                }).then(async () => {
                    if (this.isUnloading) return;
                    const { persistDiaryQuarantineFromFailures } = await import("@/core/diary-quarantine");
                    await persistDiaryQuarantineFromFailures(this, getSyncReconcileFailures());
                }).catch(() => undefined);
            }
            this.scheduleDeferredWarmup();
        } catch (e) {
            console.warn("[LvHome] scheduling deferred warmup failed:", e instanceof Error ? e.message : e);
        } finally {
            if (typeof performance !== "undefined" && typeof performance.mark === "function") {
                performance.mark("lvhome-layout-ready-end");
                try {
                    performance.measure("lvhome-layout-ready", "lvhome-layout-ready-start", "lvhome-layout-ready-end");
                    performance.measure("lvhome-startup-critical-path", "lvhome-onload-start", "lvhome-layout-ready-end");
                } catch { /* measure */ }
            }
        }
    }

    private cancelDeferredWarmupSchedule(): void { this.warmupScheduler.cancel(); }
    scheduleDeferredWarmup(delayMs = DeferredWarmupScheduler.DEFAULT_DELAY_MS): void { this.warmupScheduler.schedule(delayMs); }
    triggerDeferredWarmup(): Promise<void> { return this.warmupScheduler.trigger(); }

    async adoptHistoryLedgers() {
        const resolveName = (key: string) =>
            key.startsWith("module.")
                ? this.i18nText(key)
                : String(this.i18n?.[`field.${key}`] ?? key);
        const resolveModuleTitle = (moduleId: string) => this.i18nText(`module.${moduleId}`);
        const { discoverAndAdoptAllLedgers } = await import("@/core/provision-adoption");
        const before = JSON.stringify(this.settings.dbRefs ?? {});
        const report = await discoverAndAdoptAllLedgers(this.settings, this.schemaCatalog, resolveName, resolveModuleTitle);
        // 接管/列自愈可能只改了内存映射；落盘一次，避免下次启动又回到旧列 ID。
        if (!this.runtime?.guestModeActive && JSON.stringify(this.settings.dbRefs ?? {}) !== before) {
            try {
                await saveSettings(this, this.settings);
            } catch (e) {
                console.warn("[LvHome] saveSettings after ledger adoption failed:", e);
            }
        }
        return report;
    }

    async cleanupLegacyJournalDocs() {
        const { cleanupLegacyJournalDocs } = await import("@/core/doc-sync");
        return cleanupLegacyJournalDocs(this);
    }

    private static mergeDataChangeReason(a: string | undefined, b: string | undefined): string | undefined {
        if (a === "sync" || b === "sync") return "sync";
        if (a === "overwrite" || b === "overwrite") return "overwrite";
        return a ?? b;
    }

    private async refreshHubAfterDataChange(reason?: string): Promise<void> {
        if (this.isUnloading) return;
        const isExternalSync = reason === "sync" || reason === "overwrite";
        if (!isExternalSync && isWithinSelfWriteWindow(this, LvHomePlugin.SELF_WRITE_SILENCE_MS)) {
            return;
        }
        const now = Date.now();
        const elapsed = now - this.lastDataChangeRefreshAt;
        if (this.lastDataChangeRefreshAt > 0 && elapsed < LvHomePlugin.DATA_CHANGE_REFRESH_COOLDOWN_MS) {
            if (isExternalSync && this.deferredDataChangeTimer === undefined) {
                const waitMs = Math.max(50, LvHomePlugin.DATA_CHANGE_REFRESH_COOLDOWN_MS - elapsed);
                const setFn = typeof window !== "undefined" && typeof window.setTimeout === "function"
                    ? window.setTimeout.bind(window)
                    : setTimeout;
                this.deferredDataChangeTimer = setFn(() => {
                    this.deferredDataChangeTimer = undefined;
                    if (this.isUnloading) return;
                    this.lastDataChangeRefreshAt = Date.now();
                    void this.runDataChangeRefresh();
                }, waitMs);
            }
            return;
        }
        this.lastDataChangeRefreshAt = now;
        await this.runDataChangeRefresh();
    }

    /**
     * coalesce data-change refreshes：同一时刻只跑一个 force 全量扫描；
     * 扫描进行中到达的事件合并成一次尾部补扫，避免“扫描→写盘→再扫描”重入风暴。
     */
    private async runDataChangeRefresh(): Promise<void> {
        if (this.isUnloading) return;
        if (this.dataChangeRefreshInFlight) {
            this.dataChangeRefreshPending = true;
            return this.dataChangeRefreshInFlight;
        }
        const run = this.refreshHub(undefined, true)
            .then(() => undefined)
            .catch(() => undefined)
            .finally(() => {
                this.dataChangeRefreshInFlight = null;
                if (this.dataChangeRefreshPending && !this.isUnloading) {
                    this.dataChangeRefreshPending = false;
                    this.lastDataChangeRefreshAt = Date.now();
                    void this.runDataChangeRefresh();
                }
            });
        this.dataChangeRefreshInFlight = run;
        await run;
    }

    async onDataChanged(reason?: string): Promise<void> {
        if (this.isUnloading) return;
        if (this.onDataChangedInFlight) {
            this.onDataChangedPending = true;
            this.onDataChangedPendingReason = LvHomePlugin.mergeDataChangeReason(this.onDataChangedPendingReason, reason);
            return this.onDataChangedInFlight;
        }
        const run = (async () => {
            await this.runOnDataChangedOnce(reason);
        })().finally(() => {
            this.onDataChangedInFlight = null;
        });
        this.onDataChangedInFlight = run;
        await run;
        if (this.onDataChangedPending && !this.isUnloading) {
            const nextReason = this.onDataChangedPendingReason;
            this.onDataChangedPending = false;
            this.onDataChangedPendingReason = undefined;
            await this.onDataChanged(nextReason);
        }
    }

    private async runOnDataChangedOnce(reason?: string): Promise<void> {
        if (this.isUnloading) return;
        const isExternalSync = reason === "sync" || reason === "overwrite";
        // 本机自写回响（SiYuan dataChanges）绝不重载/重扫：内存已经是刚写入的新状态；
        // 重载既无意义，又会在原子替换的瞬时缺失窗口把 runtime 回落成 default/旧对象。
        // 外部 sync / overwrite 不受此保护影响。
        if (!isExternalSync && isWithinSelfWriteWindow(this, LvHomePlugin.SELF_WRITE_SILENCE_MS)) {
            return;
        }
        const prev = this.settings;
        const prevSettingsFp = semanticSettingsFingerprint(prev);
        const prevRuntimeFp = this.runtime ? semanticRuntimeFingerprint(this.runtime) : "";
        try {
            // B4：读取前主动清除 this.data 内存缓存，避免思源远端删文件或同步后仍读旧内存
            if (this.data && typeof this.data === "object") {
                for (const key of Object.keys(this.data)) {
                    delete this.data[key];
                }
            }
            const next = await loadSettings(this);
            const nextRuntime = await loadRuntime(this);
            if (this.isUnloading) return;
            const changed = prevSettingsFp !== semanticSettingsFingerprint(next);
            const nextRuntimeFp = nextRuntime ? semanticRuntimeFingerprint(nextRuntime) : "";
            const runtimeChanged = prevRuntimeFp !== nextRuntimeFp;
            if (changed) {
                this.settings = next;
            }
            if (runtimeChanged) {
                this.runtime = nextRuntime;
                this.initScanFromCache();
            }
            if (changed || runtimeChanged) {
                this.ledgerEpoch += 1;
                this.emitHubChanged();
            }
            if (reason === "overwrite") {
                // overwrite 仅清本地缓存刷界面，绝不反向补写日记
                if (changed || runtimeChanged) await this.refreshHubAfterDataChange(reason);
                return;
            }
            if (reason === "sync") {
                // sync 模式下检查设备写月分片自愈对账、冲突副本重放与本设备分片安全压缩
                // HM-A-13：各步失败写入可诊断记录（getDiagnostics/诊断包可读）并保留不阻断主流程的兜底。
                try {
                    const {
                        compactAllOwnDeviceShards,
                        createSiyuanDiaryTransport,
                        discoverAllDeviceShards,
                        getOrCreateDeviceId,
                        HOME_STORAGE_PREFIX,
                        loadReconcileState,
                        reconcileDeviceShard,
                        resolveTargetDailyNoteDoc,
                        saveReconcileState,
                        scanAndReplayShardConflictCopies,
                    } = await import("@/core/diary-envelope");
                    const { collectEcosystemNotebookIds } = await import("@/core/ecosystem-notebooks");
                    const now = new Date();
                    const shardMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
                    const deviceId = getOrCreateDeviceId();
                    const transport = createSiyuanDiaryTransport(this);
                    const knownEcosystemNotebookIds = collectEcosystemNotebookIds(this.settings);
                    const ensureDiaryDoc = async (bizDate: string) => {
                        const { docId } = await resolveTargetDailyNoteDoc(bizDate, {
                            transport,
                            knownEcosystemNotebookIds,
                        });
                        return docId;
                    };
                    try {
                        const drainSummary = await drainPendingShardOutbox(transport, {
                            storagePrefix: HOME_STORAGE_PREFIX,
                        });
                        for (const entry of drainSummary?.errors ?? []) {
                            recordSyncReconcileFailure("sync.drain-outbox", entry.error, {
                                key: String(entry.key ?? ""),
                            });
                        }
                    } catch (err) {
                        recordSyncReconcileFailure("sync.drain-outbox", err);
                    }
                    try {
                        await withDocLock(`reconcile-shard:${deviceId}:${shardMonth}`, async () => { const state = await loadReconcileState(transport, HOME_STORAGE_PREFIX, { autoBackfillOnMissing: false }); const res = await reconcileDeviceShard(state, transport, {
                            storagePrefix: HOME_STORAGE_PREFIX,
                            deviceId,
                            shardMonth,
                            ensureDiaryDoc,
                        });
                            let discovered: Awaited<ReturnType<typeof discoverAllDeviceShards>> = { shards: [], conflictFiles: [] };
                            try {
                                discovered = await discoverAllDeviceShards(transport, HOME_STORAGE_PREFIX);
                            } catch (err) {
                                recordSyncReconcileFailure("sync.discover-shards", err);
                            }
                            let extraChanged = false;
                            for (const s of discovered.shards) {
                                if (s.deviceId === deviceId && s.shardMonth === shardMonth) continue;
                                try {
                                    const subRes = await reconcileDeviceShard(state, transport, {
                                        storagePrefix: HOME_STORAGE_PREFIX,
                                        deviceId: s.deviceId,
                                        shardMonth: s.shardMonth,
                                        ensureDiaryDoc,
                                    });
                                    if (subRes && (!subRes.skippedUnchanged || subRes.processed > 0)) extraChanged = true;
                                } catch (err) {
                                    recordSyncReconcileFailure("sync.reconcile-subdevice", err, {
                                        deviceId: s.deviceId,
                                        shardMonth: s.shardMonth,
                                    });
                                }
                            }
                            let conflictSummary: Awaited<ReturnType<typeof scanAndReplayShardConflictCopies>> | null = null;
                            try {
                                conflictSummary = await scanAndReplayShardConflictCopies(state, transport, {
                                    storagePrefix: HOME_STORAGE_PREFIX,
                                    ownDeviceId: deviceId,
                                    ensureDiaryDoc,
                                    persistCheckpoint: async (s) => {
                                        await saveReconcileState(transport, HOME_STORAGE_PREFIX, s);
                                    },
                                });
                            } catch (err) {
                                recordSyncReconcileFailure("sync.replay-conflict-copies", err);
                            }
                            if (conflictSummary) {
                                for (const entry of conflictSummary.errors ?? []) {
                                    recordSyncReconcileFailure("sync.replay-conflict-copies", entry.error, {
                                        file: String(entry.file ?? ""),
                                    });
                                }
                                if (conflictSummary.replayedEvents > 0 || conflictSummary.conflictsQueued > 0) {
                                    extraChanged = true;
                                }
                            }
                            try {
                                await compactAllOwnDeviceShards(transport, {
                                    storagePrefix: HOME_STORAGE_PREFIX,
                                    ownDeviceId: deviceId,
                                });
                            } catch (err) {
                                recordSyncReconcileFailure("sync.compact-own-shards", err, { deviceId, shardMonth });
                            }
                            if (!res.skippedUnchanged || res.processed > 0 || extraChanged || state.conflictQueue.length > 0) {
                                try {
                                    await saveReconcileState(transport, HOME_STORAGE_PREFIX, state);
                                } catch (err) {
                                    recordSyncReconcileFailure("sync.save-reconcile-state", err, { deviceId, shardMonth });
                                }
                            }
                        }).catch((err) => {
                            recordSyncReconcileFailure("sync.reconcile-shard", err, { deviceId, shardMonth });
                        });
                    } catch (err) {
                        recordSyncReconcileFailure("sync.with-doc-lock", err, { deviceId, shardMonth });
                    }
                } catch (err) {
                    recordSyncReconcileFailure("sync", err);
                }
                // 坏分片/坏对账状态异常已接住并记入诊断：同步维护隔离索引，供设置页「隔离导出」导出原件
                try {
                    const { persistDiaryQuarantineFromFailures } = await import("@/core/diary-quarantine");
                    await persistDiaryQuarantineFromFailures(this, getSyncReconcileFailures());
                } catch (err) {
                    recordSyncReconcileFailure("sync.persist-quarantine", err);
                }
            }
            // 仅 runtime 变化（且不是外部 sync/overwrite）只刷新内存/界面，不强制全量扫描；
            // 全量扫描只留给 settings 变更或明确的外部同步，避免自写回响再次触发扫描链。
            if (changed || (runtimeChanged && isExternalSync)) {
                await this.refreshHubAfterDataChange(reason);
            }
        } catch (e) {
            console.warn("[LvHome] onDataChanged reload settings failed:", e);
        }
    }

    async ensureCoreLedgers(options?: import("@/core/provisioner").ProvisionProgressOptions): Promise<ProvisioningReport> {
        if (options && (options.onProgress || options.signal)) {
            await this.scannerOrchestrator.provisionLedgers(options);
        } else {
            await this.provisionLedgersSingleFlight();
        }
        const { getProvisioningReport } = await import("@/core/provisioner");
        return getProvisioningReport(this.settings);
    }
    repairModule(moduleId: string) { return this.scannerOrchestrator.repairModule(moduleId); }
    refreshHub(only?: string | string[], force = false, options?: { internalWarmup?: boolean }) {
        return this.scannerOrchestrator.refreshHub(only, force, options);
    }

    async notifyHubChanged(): Promise<void> {
        if (this.isUnloading || this.disposer?.isDisposed) return;
        const { scan, nextCache, todayDueCount } = applyRuntimeActionToSnapshot(this.runtime.cache, this.settings, this.runtime, this.scan);
        this.scan = scan;
        this.runtime.cache = nextCache;
        if (!this.runtime?.guestModeActive) {
            try {
                await saveRuntime(this, this.runtime);
            } catch (e) {
                if (this.isUnloading || this.disposer?.isDisposed) return;
                const detail = formatUserKernelError(e);
                const message = this.i18nText("hub.cacheSaveFailed").replace("${msg}", detail);
                this.scan = { ...this.scan, stale: true, errors: [...(this.scan.errors ?? []), { moduleId: "runtime", message: detail }] };
                homeNotify(message, 6500, "error");
            }
        }
        if (this.isUnloading || this.disposer?.isDisposed) return;
        this.updateStatusbar(todayDueCount);
        this.emitHubChanged();
        this.registerLaunchpadEntry();
    }

    quickCapture(text: string) { return this.navigationController.quickCapture(text); }
    captureTo(moduleId: string, text: string) { return this.navigationController.captureTo(moduleId, text); }
    isMobileView(): boolean { return this.navigationController.isMobileView(); }
    showTab() { this.navigationController.showTab(); }
    ensureLedgerColumns() { return this.scannerOrchestrator.ensureColumnMappings(); }

    /**
     * 打开面板并请求一个覆盖层（快速记录 / 全景检索 / 急救卡）。
     * 面板已挂载时直接交给 TabPanel；否则先记住意图，挂载后消费——
     * 不能只 showTab + dispatchEvent，因为自定义页签是异步挂载的，事件会丢。
     */
    requestOverlay(
        kind: "capture" | "spotlight" | "emergency",
        payload?: { text?: string; module?: string },
    ): void {
        if (this.overlayRequestHandler) {
            this.overlayRequestHandler(kind, payload);
            return;
        }
        this.pendingOverlay = { kind, payload };
        this.showTab();
    }

    openRemindersScreen() { this.navigationController.openRemindersScreen(); }
    openModuleTab(moduleId: string) { this.navigationController.openModuleTab(moduleId); }
    showTabDocs(docId?: string, blockId?: string) { this.navigationController.showTabDocs(docId, blockId); }
    setActiveLedger(id: string) { this.activeLedger = id; }

    markReminderDoneByBlockId(blockId: string) { return this.remindersController.markReminderDoneByBlockId(blockId); }
    complete(r: any) { return this.remindersController.complete(r); }
    snooze(id: string, days: number) { return this.remindersController.snooze(id, days); }
    snoozeToDate(id: string, targetDate: string) { return this.remindersController.snoozeToDate(id, targetDate); }
    batchSnooze(ids: string[], targetDate: string) { return this.remindersController.batchSnooze(ids, targetDate); }
    undoBatchSnooze(previousMap: Record<string, string | undefined>) { return this.remindersController.undoBatchSnooze(previousMap); }
    mute(id: string) { return this.remindersController.mute(id); }
    unmute(id: string) { return this.remindersController.unmute(id); }
    restore(id: string) { return this.remindersController.restore(id); }
    renew(r: any, iso: string) { return this.remindersController.renew(r, iso); }
    addMemo(title: string, due: string, options?: any) { return this.remindersController.addMemo(title, due, options); }
    updateMemo(id: string, patch: any) { return this.remindersController.updateMemo(id, patch); }
    removeMemo(id: string) { return this.remindersController.removeMemo(id); }
    toggleTodaySilent() { return this.remindersController.toggleTodaySilent(); }
    listHandled() { return this.remindersController.listHandled(); }

    /**
     * topic#101：「恢复上次备忘合并」——把加载侧合并删掉的备忘按快照写回（幂等）。
     * 入口：设置 → 数据管理 → 备忘合并快照（设置页按钮同样调用本方法）。
     */
    async restoreMemoDedupeBackup() {
        const { restoreMemoDedupeBackup } = await import("@/core/hub/actions");
        const result = await restoreMemoDedupeBackup(this);
        await this.notifyHubChanged();
        return result;
    }

    finishOnboarding(household: { roles: string[]; children: number }, moduleIds: string[], options?: import("@/core/provisioner").ProvisionProgressOptions) {
        return this.launchpadController.finishOnboarding(household, moduleIds, options);
    }
    dumpEcosystemBackupData() { return this.launchpadController.dumpEcosystemBackupData(); }
    restoreEcosystemBackupData(data: Record<string, unknown>) { return this.launchpadController.restoreEcosystemBackupData(data); }
    openDashboard() { this.launchpadController.openDashboard(); }
    getExpiringCount() { return this.launchpadController.getExpiringCount(); }
    handleQuickAction(action: string) { return this.launchpadController.handleQuickAction(action); }
    runLifeHealthAudit() { return this.launchpadController.runLifeHealthAudit(); }
    registerLaunchpadEntry() { this.launchpadController.registerLaunchpadEntry(); }
    searchHomeItems(keyword: string): LvSearchResultItem[] { return this.launchpadController.searchHomeItems(keyword); }
    getDiagnostics() {
        return {
            ...this.launchpadController.getDiagnostics(),
            syncReconcileErrors: getSyncReconcileFailures(),
        };
    }

    mountPanel(element: HTMLElement) {
        const inst = mount(TabPanel, { target: element, props: { plugin: this } });
        return () => { void unmount(inst); };
    }

    private async mountSettingsDialog() {
        const chunk = await tryLoadHomeChunk("settings-dr", (msg) => homeNotify(msg, 5000, "error"));
        if (!chunk) return;
        const component = chunk.SettingsPanel ?? chunk.default;
        try {
            svelteDialog({
                title: this.i18nText("settingsTitle"),
                component,
                props: { plugin: this, settings: this.settings },
                width: "min(920px, calc(100vw - 32px))",
                height: "min(760px, calc(100dvh - 96px))",
            });
        } catch (err) {
            homeNotify(err instanceof Error ? err.message : String(err), 5000, "error");
        }
    }

    openSetting() {
        if (this.runtime?.guestModeActive) {
            const pinHash = this.settings?.guestPinHash;
            if (!pinHash) {
                homeNotify(this.i18nText("guest.writeBlocked"), 3500, "info");
                return;
            }
            void (async () => {
                const { openGuestPinVerifyDialog } = await import("@/core/guest-pin-dialog");
                openGuestPinVerifyDialog({
                    storedHash: pinHash,
                    t: (k) => this.i18nText(k),
                    DialogCls: Dialog as any,
                    onVerified: async () => {
                        try {
                            const { withRuntime } = await import("@/core/hub/actions");
                            await withRuntime(this as any, (rt) => {
                                rt.guestModeActive = false;
                            }, { allowInGuestMode: true });
                            this.emitHubChanged();
                        } catch { /* soft */ }
                        void this.mountSettingsDialog();
                    },
                });
            })();
            return;
        }
        void this.mountSettingsDialog();
    }

    async onunload(): Promise<void> {
        this.isUnloading = true;
        try { disposeWave4CanaryShim(); } catch { /* ignore */ }
        disposeHomeChunks();
        this.onDataChangedPending = false;
        this.onDataChangedPendingReason = undefined;
        this.dataChangeRefreshPending = false;
        this.pendingOverlay = undefined;
        this.overlayRequestHandler = undefined;
        if (this.deferredDataChangeTimer !== undefined) {
            clearTimeout(this.deferredDataChangeTimer);
            this.deferredDataChangeTimer = undefined;
        }
        void flushAllShardQueues({ scheduleRetryOnFail: false }).catch(() => {});
        clearHomeBridgeCallerProof(this);
        this.cancelDeferredWarmupSchedule();
        for (const timer of this.timeoutIds) window.clearTimeout(timer);
        this.timeoutIds.clear();
        this.launchpadScope?.dispose();
        this.launchpadScope = undefined;
        this.disposer.dispose();
        /* T-W2-12 / B1：统一释放同步友好落盘监听并先冲刷未落盘暂存（await 放到本方法末尾，
           保证前面的同步拆卸步骤即使宿主不等待 onunload 也先全部执行）。 */
        const syncSafeDispose = disposeSyncSafeSaves(this);
        this.entrypointsController?.dispose();
        this.entrypointsController = undefined;
        this.authGuardController?.dispose();
        this.authGuardController = undefined;
        this.contextMenusController?.dispose();
        this.contextMenusController = undefined;
        this.ecosystemController?.dispose();
        this.ecosystemController = undefined;
        disposeStudyExamBridge();
        this.hubListeners.clear();
        this.scanSeq++;
        await syncSafeDispose;
    }

    async uninstall(): Promise<void> {
        await this.onunload();
        try {
            if (typeof localStorage !== "undefined") {
                localStorage.removeItem("lv_home_device_id_v1");
                localStorage.removeItem("siyuan_home_quick_defaults");
                localStorage.removeItem("lv_home_last_quick_tpl_v1");
            }
        } catch {
            /* soft cleanup */
        }
        try {
            // 清掉所有分片的 pending shard outbox，避免卸载重装后回放旧分片
            clearPendingShardOutboxOnUninstall();
        } catch {
            /* soft cleanup */
        }
    }
}

