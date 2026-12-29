/**
 * 全量与增量扫描编排器 (ScannerOrchestrator)
 * 从 index.ts 上帝类中剥离的 31 模块台账扫描、每日摘要、临期高优卡片派发与去抖调度。
 */

import { buildScanProviders } from "./registry";
import { runScan, deriveVisible, type ScanResult } from "./scanner";
import { createRuntimeCacheSnapshot } from "./runtime-snapshot";
import { deliverPriorityReminderCard } from "./priority-reminder-delivery";
import { dailyDigest, markNotified, inSilentHours, weeklyPreview, markWeeklyNotified } from "./notify";
import { homeNotify, homeSilent } from "@/libs/notice";
import { purgeHandled } from "./runtime";
import { withRuntime } from "./actions";
import { loadRowLogs } from "@/core/rowlog";
import { lvAutomation } from "@/libs/lv-notice-kit";
import { provisionModule } from "@/core/provisioner";
import { reconcileLiveColumns, throwIfProvisionAborted, type ProvisionProgressOptions } from "@/core/provision-common";
import { renderLedger } from "@/core/siyuan";
import { saveSettings } from "@/core/settings";
import { localDateKey } from "./rule";
import { invalidateSharedLedgerCache } from "@/core/ledger-read-cache";
import { privacySafeReminderTitle } from "@/core/health-privacy";

/** 到期事项跨插件自动化事件 payload（健康/育儿标题脱敏，非健康原样） */
export function buildExpiringItemAutomationPayload(item: any, t?: (k: string) => string): { id: string; title: string; dueDate: string } {
    return {
        id: item.id,
        title: privacySafeReminderTitle(item, t),
        dueDate: item.dueDate,
    };
}

export class ScannerOrchestrator {
    private readonly plugin: any;
    private static readonly FULL_SCAN_MIN_MS = 30 * 1000;
    private lastScanAt = 0;
    private lastHubScanDigest = "";
    private fullScanSeq = 0;
    private incScanSeq = 0;
    private columnHealSignature = "";
    private columnHealInFlight: Promise<void> | null = null;

    constructor(plugin: any) {
        this.plugin = plugin;
    }

    /** HM-A-12/15：已卸载（isUnloading）或 disposer 已销毁后禁止再写状态/弹窗/刷 UI。 */
    private isInactive(): boolean {
        const plugin = this.plugin;
        return Boolean(plugin?.isUnloading || plugin?.disposer?.isDisposed || plugin?.isDisposed);
    }

    private fallbackScan(): ScanResult {
        return this.plugin.scan ?? {
            reminders: [],
            counts: { overdue: 0, soon: 0, lead: 0 },
            scannedAt: new Date().toISOString(),
            errors: [],
            stale: false,
            derived: [],
            byModule: {},
        };
    }

    private columnSignature(refs: Record<string, any>): string {
        return JSON.stringify(Object.entries(refs ?? {})
            .map(([id, ref]) => [id, ref?.avId ?? "", ref?.columns ?? {}])
            .sort(([a], [b]) => String(a).localeCompare(String(b))));
    }

    /**
     * 启动/读取前按真实 AV 列名回填 dbRefs.columns。
     *
     * 旧工作区里 SiYuan 重建属性视图后列 ID 会变化，而缓存映射仍指向旧 ID；
     * 只靠手动“一键自动补齐”会让台账整表读空。这里在扫描前做一次按名对齐，
     * 有变化时落盘，后续表格/检索/统计/提醒都读取新映射。
     */
    async ensureColumnMappings(): Promise<void> {
        if (this.isInactive()) return;
        if (this.columnHealInFlight) return this.columnHealInFlight;
        const refs = (this.plugin.settings?.dbRefs ?? {}) as Record<string, any>;
        const beforeSig = this.columnSignature(refs);
        if (beforeSig === this.columnHealSignature) return;

        const run = (async () => {
            const resolveName = (key: string) => String(this.plugin.i18n?.[`field.${key}`] ?? key);
            let changed = false;
            for (const [moduleId, ref] of Object.entries(refs)) {
                if (!ref?.avId) continue;
                const schema = this.plugin.schemaCatalog?.[moduleId];
                if (!schema?.columns?.length) continue;
                let liveColumns: any[] = [];
                try {
                    liveColumns = (await renderLedger(ref.avId, 1)).columns ?? [];
                } catch {
                    if (this.isInactive()) return;
                    continue;
                }
                if (this.isInactive()) return;
                if (liveColumns.length === 0) continue;
                const reconciled = reconcileLiveColumns({
                    moduleId,
                    schema: schema as any,
                    existing: ref.columns,
                    knownColumns: liveColumns,
                    resolveName,
                    reconcileGhostColumns: true,
                });
                if (JSON.stringify(reconciled.columns ?? {}) !== JSON.stringify(ref.columns ?? {})) {
                    ref.columns = reconciled.columns;
                    changed = true;
                }
            }
            if (changed) {
                this.plugin.ledgerEpoch = (this.plugin.ledgerEpoch ?? 0) + 1;
                if (!this.plugin.runtime?.guestModeActive) {
                    try {
                        await saveSettings(this.plugin, this.plugin.settings);
                    } catch (e) {
                        console.warn("[LvHome] saveSettings after column reconcile failed:", e);
                    }
                }
                if (this.isInactive()) return;
                // 即使 refreshHub 命中缓存提前返回，也要让已挂载的表格/总览重算并读取新映射。
                this.plugin.emitHubChanged?.();
            }
            if (this.isInactive()) return;
            this.columnHealSignature = this.columnSignature(this.plugin.settings?.dbRefs ?? {});
        })();
        this.columnHealInFlight = run;
        try {
            await run;
        } finally {
            this.columnHealInFlight = null;
        }
    }

    async repairModule(moduleId: string): Promise<any> {
        const schema = this.plugin.schemaCatalog[moduleId];
        if (!schema) return;
        const resolveName = (key: string) => String(this.plugin.i18n[`field.${key}`] ?? key);
        const res = await provisionModule(
            this.plugin.settings,
            moduleId,
            schema,
            this.plugin.i18nText("module." + moduleId),
            {
                resolveName,
                reconcileGhostColumns: true,
            },
        );
        try {
            await saveSettings(this.plugin, this.plugin.settings);
        } catch (e) {
            console.warn("[LvHome] saveSettings in repairModule failed:", e);
        }
        await this.plugin.refreshHub(moduleId, true);
        return res;
    }

    async provisionLedgers(options: ProvisionProgressOptions = {}): Promise<void> {
        const { signal, onProgress } = options;
        const resolveName = (key: string) => String(this.plugin.i18n[`field.${key}`] ?? key);
        const enabled = new Set(this.plugin.settings.enabledModules);
        const entries = Object.entries(this.plugin.schemaCatalog).filter(([id]) => enabled.has(id));
        const total = entries.length;
        onProgress?.(0, total, "provision");
        throwIfProvisionAborted(signal);
        let done = 0;
        for (const [id, schema] of entries) {
            throwIfProvisionAborted(signal);
            onProgress?.(done, total, id);
            await provisionModule(
                this.plugin.settings,
                id,
                schema as any,
                this.plugin.i18nText("module." + id),
                { resolveName, reconcileGhostColumns: true, signal },
            );
            done += 1;
            onProgress?.(done, total, id);
        }
        throwIfProvisionAborted(signal);
        try {
            await saveSettings(this.plugin, this.plugin.settings);
        } catch (e) {
            console.warn("[LvHome] saveSettings in provision failed:", e);
        }
        throwIfProvisionAborted(signal);
        onProgress?.(total, total, "provision-done");
    }

    async refreshHub(
        only?: string | string[],
        force = false,
        options?: { internalWarmup?: boolean },
    ): Promise<ScanResult> {
        if (this.isInactive()) return this.fallbackScan();
        // 先按真实 AV 列名校准映射，再扫描/读取；否则旧列 ID 会把整表读空。
        await this.ensureColumnMappings();
        if (this.isInactive()) return this.fallbackScan();
        // 若后台延迟预热正在进行中且本次为外部非强制全量扫描，直接复用其 in-flight 结果
        if (!only && !options?.internalWarmup && this.plugin.deferredWarmupPromise) {
            await this.plugin.deferredWarmupPromise;
            if (this.isInactive()) return this.fallbackScan();
            if (this.plugin.scan) return this.plugin.scan;
        }

        const onlySet = only ? new Set(Array.isArray(only) ? only : [only]) : undefined;
        if (force) {
            if (!onlySet) {
                invalidateSharedLedgerCache();
            } else {
                for (const mid of onlySet) {
                    const avId = this.plugin.settings?.dbRefs?.[mid]?.avId;
                    if (avId) invalidateSharedLedgerCache(avId);
                }
            }
        }
        if (!onlySet && !force && this.lastScanAt && Date.now() - this.lastScanAt < ScannerOrchestrator.FULL_SCAN_MIN_MS) {
            const cached = this.plugin.scan;
            if (cached) {
                return cached;
            }
        }

        const startFullSeq = onlySet ? this.fullScanSeq : ++this.fullScanSeq;
        const myIncSeq = onlySet ? ++this.incScanSeq : 0;
        const seq = onlySet ? myIncSeq : ++this.plugin.scanSeq;
        const perfMark = `lvhome-${onlySet ? "inc" : "scan"}-${seq}`;
        if (typeof performance !== "undefined" && typeof performance.mark === "function") {
            performance.mark(`${perfMark}-start`);
        }

        const moduleStats = new Map<string, { rowCount: number; memberCounts: Record<string, number> }>();
        const deps = {
            settings: this.plugin.settings,
            getDbRef: (id: string) => this.plugin.settings.dbRefs[id],
            loadRowLogs: () => loadRowLogs(this.plugin),
            t: (key: string) => this.plugin.i18nText(key),
            onStats: (id: string, stats: { rowCount: number; memberCounts: Record<string, number> }) =>
                moduleStats.set(id, stats),
        };

        const providers = buildScanProviders(this.plugin.schemaCatalog, deps);
        const now = new Date();
        const scan = await runScan(providers, this.plugin.settings, this.plugin.runtime, now, onlySet, moduleStats);
        if (this.isInactive()) return this.plugin.scan ?? scan;

        if (!onlySet) {
            if (startFullSeq !== this.fullScanSeq) return this.plugin.scan ?? scan;
        } else {
            if (myIncSeq !== this.incScanSeq || startFullSeq !== this.fullScanSeq) return this.plugin.scan ?? scan;
        }

        let finalScan: ScanResult = scan;
        let staleAborted = false;
        let shouldSendWebhook = false;
        let expiringItemsToTrigger: ScanResult["reminders"] = [];
        const enabledSet = new Set<string>(this.plugin.settings?.enabledModules ?? []);

        await withRuntime(this.plugin, async (rt) => {
            if (this.isInactive()) { staleAborted = true; return; }
            if (!onlySet && startFullSeq !== this.fullScanSeq) { staleAborted = true; return; }
            if (onlySet && (myIncSeq !== this.incScanSeq || startFullSeq !== this.fullScanSeq)) { staleAborted = true; return; }

            const mergedByModule: ScanResult["byModule"] = {};
            if (onlySet) {
                const prevByModule = rt.cache?.byModule ?? {};
                for (const [mid, slice] of Object.entries(prevByModule)) {
                    if (!onlySet.has(mid) && (enabledSet.has(mid) || mid === "adhoc")) {
                        mergedByModule[mid] = slice;
                    }
                }
                for (const mid of onlySet) {
                    if (scan.byModule[mid]) mergedByModule[mid] = scan.byModule[mid];
                }
            } else {
                Object.assign(mergedByModule, scan.byModule);
            }

            const sortedModules = Object.keys(mergedByModule).sort();
            const derived = sortedModules.length > 0
                ? sortedModules.flatMap((id) =>
                    [...(mergedByModule[id]?.reminders ?? [])].sort((a, b) => a.id.localeCompare(b.id)),
                )
                : (!onlySet ? (scan.derived?.length ? scan.derived : scan.reminders) : []);

            const mergedErrors = onlySet
                ? [
                    ...(rt.cache?.errors ?? []).filter((e) => !onlySet.has(e.moduleId) && (enabledSet.has(e.moduleId) || e.moduleId === "adhoc")),
                    ...scan.errors,
                ]
                : scan.errors;

            const visible = deriveVisible(derived, this.plugin.settings, rt, now);
            finalScan = {
                reminders: visible.reminders,
                counts: visible.counts,
                scannedAt: scan.scannedAt,
                errors: mergedErrors,
                stale: mergedErrors.length > 0,
                derived,
                byModule: mergedByModule,
            };

            this.plugin.scan = finalScan;
            rt.cache = createRuntimeCacheSnapshot(finalScan);
            rt.scannedAt = finalScan.scannedAt;

            if (!onlySet) {
                let priorityCardDelivered = false;
                let prioritySuppressed = false;
                try {
                    const priorityRes = deliverPriorityReminderCard({
                        reminders: finalScan.reminders,
                        settings: this.plugin.settings,
                        runtime: rt,
                        schemaCatalog: this.plugin.schemaCatalog,
                        t: (k) => this.plugin.i18nText(k),
                        onOpenReminders: () => this.plugin.openRemindersScreen(),
                        onOpenModule: (m) => this.plugin.openModuleTab(m),
                    });
                    priorityCardDelivered = priorityRes.delivered;
                    prioritySuppressed = priorityRes.reason === "muted_today" || priorityRes.reason === "in_silent_hours";
                } catch {
                    /* 优雅降级 */
                }

                // doc#59：重点卡被静音后严禁穿透回落摘要/逾期/周报卡；同扫描周期最多 1 张提醒卡
                let cycleCardDelivered = priorityCardDelivered || prioritySuppressed;

                const digest = dailyDigest(finalScan, this.plugin.settings, rt);
                if (digest.shouldNotify) {
                    markNotified(rt);
                    if (!cycleCardDelivered && (digest.overdue > 0 || digest.soon > 0 || digest.lead > 0)) {
                        const leadText = digest.lead > 0
                            ? this.plugin.i18nText("notify.digestLead").replace("${lead}", String(digest.lead))
                            : "";
                        const text = this.plugin
                            .i18nText("notify.digest")
                            .replace("${overdue}", String(digest.overdue))
                            .replace("${soon}", String(digest.soon))
                            + (leadText ? ` ${leadText}` : "");
                        homeNotify(text, 6000, "info");
                        cycleCardDelivered = true;
                    }
                }

                const today = localDateKey(now);
                let pushedOverdueAlert = false;
                if (
                    finalScan.counts.overdue > 0 &&
                    !inSilentHours(this.plugin.settings, rt) &&
                    rt.lastOverdueAlertDate !== today
                ) {
                    rt.lastOverdueAlertDate = today;
                    const overdueText = this.plugin.i18nText("notify.overdue").replace("${n}", String(finalScan.counts.overdue));
                    if (!cycleCardDelivered) {
                        homeNotify(overdueText, 6000, "error");
                        cycleCardDelivered = true;
                    } else if (!prioritySuppressed) {
                        homeSilent("reminders", overdueText, "warn");
                    }
                    pushedOverdueAlert = true;
                }

                shouldSendWebhook = Boolean(digest.shouldNotify || pushedOverdueAlert);

                const weekly = weeklyPreview(finalScan, this.plugin.settings, rt);
                if (weekly.shouldNotify) {
                    markWeeklyNotified(rt);
                    const weeklyText = this.plugin.i18nText("notify.weekly").replace("${n}", String(weekly.upcoming));
                    if (!cycleCardDelivered) {
                        homeNotify(weeklyText, 6000, "info");
                        cycleCardDelivered = true;
                    } else if (!prioritySuppressed) {
                        homeSilent("reminders", weeklyText, "info");
                    }
                }
            }

            purgeHandled(rt, now);

            const expiringTodayKey = localDateKey(now);
            const activeExpiringDates: Record<string, string> = {};
            for (const [id, dateStr] of Object.entries(rt.expiringAlertDates ?? {})) {
                if (dateStr === expiringTodayKey) activeExpiringDates[id] = dateStr;
            }
            const expiringCandidates = (finalScan.reminders ?? []).filter((r) => typeof r.daysLeft === "number" && r.daysLeft <= 3);
            const nextToTrigger: ScanResult["reminders"] = [];
            for (const item of expiringCandidates) {
                if (activeExpiringDates[item.id] === expiringTodayKey) continue;
                activeExpiringDates[item.id] = expiringTodayKey;
                nextToTrigger.push(item);
            }
            rt.expiringAlertDates = activeExpiringDates;
            expiringItemsToTrigger = nextToTrigger;

            if (!onlySet) {
                const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
                const dueNowCount = finalScan.reminders.filter((r) => r.daysLeft <= 0).length;
                const completedCount = rt.monthlyCompletions?.[monthKey] ?? 0;
                const safeDueTotal = Math.max(dueNowCount + completedCount, rt.monthlyDueTotals?.[monthKey] ?? 0);
                rt.monthlyDueTotals = {
                    ...(rt.monthlyDueTotals ?? {}),
                    [monthKey]: safeDueTotal,
                };
                const { recordModuleHistory } = await import("@/core/hub/runtime");
                if (this.isInactive()) { staleAborted = true; return; }
                recordModuleHistory(rt, finalScan.reminders, now);
            }
        }, { allowInGuestMode: true, skipPersistIf: () => staleAborted });

        if (this.isInactive()) return this.fallbackScan();
        if (staleAborted) {
            // 已被更新一轮全量/增量扫描取代：不落盘、不写状态栏、不广播、不触发自动化，直接返回已提交快照。
            return this.plugin.scan ?? scan;
        }
        if (!onlySet && startFullSeq === this.fullScanSeq) {
            this.lastScanAt = Date.now();
        }
        if (shouldSendWebhook) {
            try {
                const { sendWebhook, buildDigestBody } = await import("@/core/webhook");
                const topTitles = finalScan.reminders
                    .filter((r) => r.level === "overdue" || (r.level === "soon" && r.daysLeft <= 7))
                    .sort((a, b) => a.daysLeft - b.daysLeft)
                    .slice(0, 3)
                    .map((r) => privacySafeReminderTitle(r, (k) => this.plugin.i18nText(k)));
                // 健康/育儿提醒共用同一聚合标题：去重后只发一条，避免重复刷屏。
                await sendWebhook(this.plugin.settings, buildDigestBody(finalScan.counts, [...new Set(topTitles)]));
            } catch { /* soft */ }
        }
        if (this.isInactive()) return this.fallbackScan();

        const scanDigest = `${finalScan.counts.overdue}|${finalScan.counts.soon}|${finalScan.reminders.length}`;
        if (scanDigest !== this.lastHubScanDigest) {
            this.lastHubScanDigest = scanDigest;
            console.debug(
                `[LvHome] 管家扫描完成：${finalScan.counts.overdue} 项逾期，${finalScan.counts.soon} 项临期（共 ${finalScan.reminders.length} 项）`,
            );
        }

        if (typeof performance !== "undefined" && typeof performance.mark === "function") {
            performance.mark(`${perfMark}-end`);
            try {
                performance.measure(perfMark, `${perfMark}-start`, `${perfMark}-end`);
            } catch {
                /* 性能测量 */
            }
        }

        const todayDue = finalScan.reminders.filter((r) => r.daysLeft <= 0).length;
        this.plugin.updateStatusbar(todayDue);

        if (expiringItemsToTrigger.length > 0) {
            for (const item of expiringItemsToTrigger) {
                if (this.isInactive()) return this.fallbackScan();
                try {
                    await lvAutomation.trigger("siyuan-home", "expiring-item", buildExpiringItemAutomationPayload(item, (k) => this.plugin.i18nText(k)));
                } catch {
                    /* 容错降级 */
                }
            }
        }
        if (this.isInactive()) return this.fallbackScan();

        this.plugin.emitHubChanged();
        return finalScan;
    }
}
