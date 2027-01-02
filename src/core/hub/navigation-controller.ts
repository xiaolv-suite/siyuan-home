/**
 * 界面导航与快速采集控制器 (NavigationController)
 * 从 index.ts 上帝类中剥离的页签开闭、多端分流定位与快捷文本收集逻辑。
 */

import { openTab, openMobileFileById, getFrontend, Dialog, type TProtyleAction } from "siyuan";
import { lvLaunchpad } from "@/libs/lv-notice-kit";
import { homeNotify, showMessage } from "@/libs/notice";
import { formatUserKernelError } from "@/core/siyuan-transport";
import { TAB_TYPE } from "@/core/plugin-entrypoints";

function tr(plugin: any, key: string, fallback: string): string {
    try {
        const value = plugin?.i18nText?.(key);
        return typeof value === "string" && value && value !== key ? value : fallback;
    } catch {
        return fallback;
    }
}

export class NavigationController {
    private readonly plugin: any;
    private readonly captureDedupe = new Map<string, number>();

    constructor(plugin: any) {
        this.plugin = plugin;
    }

    isMobileView(): boolean {
        if (typeof getFrontend === "function") {
            const fe = getFrontend();
            if (fe === "mobile" || fe === "browser-mobile") return true;
        }
        return Boolean(typeof lvLaunchpad?.isMobileFrontend === "function" && lvLaunchpad.isMobileFrontend());
    }

    /**
     * 快速捕获（T-P0-04）：默认零配置安全落盘到提醒收件箱（adhoc 备忘），
     * 不再依赖默认未启用的 snippets 台账，也不静默丢弃网址；
     * 成功胶囊提供「转为台账」直达 triage-to-ledger（仅列已启用模块）。
     */
    async quickCapture(text: string): Promise<void> {
        const t = (key: string, fallback = key) => tr(this.plugin, key, fallback);
        const normalized = String(text ?? "").trim();
        if (!normalized) {
            showMessage(t("capture.empty", "没有可存入的内容。"), 3000, "info");
            return;
        }
        if (this.plugin?.runtime?.guestModeActive) {
            showMessage(t("guest.writeBlocked", "当前处于访客只读模式，已拦截写入操作"), 3500, "info");
            return;
        }
        const dedupeKey = `memo\u0000${normalized}`;
        const now = Date.now();
        for (const [key, at] of this.captureDedupe) {
            if (now - at > 2_000) this.captureDedupe.delete(key);
        }
        if (this.captureDedupe.has(dedupeKey)) return;
        this.captureDedupe.set(dedupeKey, now);
        try {
            const [{ addMemoWithMeta }, { localDateKey }] = await Promise.all([
                import("@/core/hub/actions"),
                import("@/core/hub/rule"),
            ]);
            const dueDate = localDateKey(new Date());
            const res = await addMemoWithMeta(this.plugin, normalized, dueDate);
            await this.plugin?.notifyHubChanged?.();
            const memoId = res.memoId ?? "";
            showMessage(t("capture.memoSaved", "已存入提醒收件箱，可随时转为台账"), 5000, "info", {
                action: {
                    label: t("capture.triageAction", "转为台账"),
                    onClick: () => {
                        void import("@/core/triage-to-ledger").then(({ openTriageToLedgerDialog }) => {
                            openTriageToLedgerDialog({
                                r: {
                                    id: `adhoc::${memoId}`,
                                    moduleId: "adhoc",
                                    ruleKey: "memo",
                                    rowId: memoId,
                                    title: normalized,
                                    dueDate,
                                    daysLeft: 0,
                                    level: "lead",
                                    kind: "oneoff",
                                },
                                plugin: this.plugin,
                                DialogCls: Dialog,
                                t: (k: string) => t(k),
                                showMessageFn: (m, timeout, type) =>
                                    showMessage(m, timeout ?? 3000, type === "error" ? "error" : "info"),
                            });
                        });
                    },
                },
            });
        } catch (e) {
            this.captureDedupe.delete(dedupeKey);
            const { coalescedNotify } = await import("@/libs/notify-queue");
            coalescedNotify("capture-failed", () =>
                showMessage(
                    t("capture.failed", "存入失败：${msg}").replace("${msg}", formatUserKernelError(e)),
                    5000,
                    "error",
                ));
        }
    }

    async captureTo(moduleId: string, text: string): Promise<void> {
        const { executeCaptureTo } = await import("@/core/quick-capture-action");
        await executeCaptureTo({
            plugin: this.plugin,
            moduleId,
            text,
            captureDedupe: this.captureDedupe,
            t: (k) => this.plugin.i18nText(k),
        });
    }

    showTab(): void {
        void this.plugin.triggerDeferredWarmup();
        if (this.isMobileView()) {
            this.plugin.entrypointsController?.getMobileController()?.openMobilePanel();
            return;
        }

        const title = this.plugin.i18nText("butler");
        const heads = typeof document !== "undefined"
            ? Array.from(document.querySelectorAll<HTMLElement>(".layout-tab-bar .item"))
            : [];
        const mine = heads.filter((h) => h.querySelector(".item__text")?.textContent?.trim() === title);
        if (mine.length) {
            for (const h of mine.slice(0, -1)) {
                h.querySelector(".item__close")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
            }
            mine[mine.length - 1].dispatchEvent(new MouseEvent("click", { bubbles: true }));
            return;
        }

        openTab({
            app: this.plugin.app,
            custom: {
                id: `${this.plugin.name}${TAB_TYPE}`,
                title,
                icon: "iconHome",
            },
        });
    }

    openRemindersScreen(): void {
        this.plugin.pendingScreen = "reminders";
        if (this.isMobileView()) {
            void this.plugin.triggerDeferredWarmup();
            this.plugin.entrypointsController?.getMobileController()?.openMobilePanel("reminders");
            return;
        }
        this.showTab();
        this.plugin.panelScreenSwitch?.("reminders");
    }

    openModuleTab(moduleId: string): void {
        this.plugin.pendingScreen = moduleId;
        if (this.isMobileView()) {
            void this.plugin.triggerDeferredWarmup();
            this.plugin.entrypointsController?.getMobileController()?.openMobilePanel(moduleId);
            return;
        }
        this.showTab();
        this.plugin.panelScreenSwitch?.(moduleId);
    }

    showTabDocs(docId?: string, blockId?: string): void {
        void this.plugin.triggerDeferredWarmup();
        const resolvedDocId = docId ?? (blockId ? undefined : this.plugin.settings.dbRefs[this.plugin.activeLedger]?.docId);
        const primaryTarget = resolvedDocId ?? blockId;
        if (!primaryTarget) return;

        if (this.isMobileView()) {
            const action: TProtyleAction[] | undefined = primaryTarget === blockId && blockId ? ["cb-get-focus", "cb-get-hl"] : undefined;
            if (typeof openMobileFileById === "function") {
                if (!resolvedDocId && blockId) {
                    import("@/core/sql-coalescer").then(({ checkBlockExists }) =>
                        checkBlockExists(blockId)
                    ).then((exists) => {
                        if (exists) {
                            openMobileFileById(this.plugin.app, blockId, ["cb-get-focus", "cb-get-hl"]);
                        } else {
                            homeNotify(tr(this.plugin, "ledger.detachedRowMissing", "对应记录在思源中暂无独立块，已取消跳转"), 2500, "info");
                        }
                    }).catch(() => undefined);
                } else {
                    openMobileFileById(this.plugin.app, primaryTarget, action);
                    if (blockId && resolvedDocId && blockId !== resolvedDocId) {
                        import("@/core/sql-coalescer").then(({ checkBlockExists }) =>
                            checkBlockExists(blockId)
                        ).then((exists) => {
                            if (exists) {
                                openMobileFileById(this.plugin.app, blockId, ["cb-get-focus", "cb-get-hl"]);
                            } else {
                                homeNotify(tr(this.plugin, "ledger.detachedRowOpenedDoc", "已打开台账所在文档（该数据行无独立块锚点）"), 2500, "info");
                            }
                        }).catch(() => undefined);
                    }
                }
            }
            try {
                this.plugin.entrypointsController?.getMobileController()?.closeMobilePanel();
            } catch {
                /* soft close */
            }
            return;
        }

        openTab({
            app: this.plugin.app,
            doc: {
                id: primaryTarget,
                action: primaryTarget === blockId && blockId ? ["cb-get-focus", "cb-get-hl"] : ["cb-get-focus"],
            },
            keepCursor: false,
        });

        if (blockId && resolvedDocId && blockId !== resolvedDocId) {
            import("@/core/sql-coalescer").then(({ checkBlockExists }) =>
                checkBlockExists(blockId)
            ).then((exists) => {
                if (exists) {
                    openTab({
                        app: this.plugin.app,
                        doc: { id: blockId, action: ["cb-get-focus", "cb-get-hl"] },
                        keepCursor: false,
                    });
                }
            }).catch(() => undefined);
        }
    }
}
