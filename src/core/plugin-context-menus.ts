import { isModuleRetired } from "./modules";
import { getCleanBlockText } from "../libs/lv-notice-kit";

const SELF_STORAGE_PATH_RE = /(?:^|[\\/])(?:data[\\/])?storage[\\/]petal[\\/]siyuan-home(?:[\\/]|$)|(?:^|[\\/])siyuan-home[\\/](?:hub-runtime|settings|rowlogs|backup[^\\/]*)\.json(?:$|[?#\s])|(?:^|[\\/])hub-runtime\.json(?:$|[?#\s])|^petal[\\/]siyuan-home(?:[\\/]|$)|^hub-runtime\.json$/i;
const SELF_STORAGE_FIELDS = new Set(["path", "file", "filePath", "filepath", "storage", "storagePath", "key", "name", "plugin", "pluginName"]);

function isSelfStorageString(val: string, field?: string): boolean {
    const trimmed = val.trim();
    if (!trimmed) return false;
    if (SELF_STORAGE_PATH_RE.test(trimmed)) return true;
    if ((field === "plugin" || field === "pluginName" || field === "storage") && trimmed === "siyuan-home") {
        return true;
    }
    return false;
}

function isSelfStorageWsPayload(data: unknown, depth = 0, seen?: Set<object>): boolean {
    if (!data || depth > 6) return false;
    if (typeof data === "string") {
        return isSelfStorageString(data);
    }
    if (typeof data !== "object") return false;
    const visited = seen ?? new Set<object>();
    if (visited.has(data)) return false;
    visited.add(data);
    if (Array.isArray(data)) {
        return data.some((item) => isSelfStorageWsPayload(item, depth + 1, visited));
    }
    for (const [k, v] of Object.entries(data as Record<string, unknown>)) {
        if (typeof v === "string") {
            if (SELF_STORAGE_FIELDS.has(k) && isSelfStorageString(v, k)) {
                return true;
            }
        } else if (v && typeof v === "object") {
            if (isSelfStorageWsPayload(v, depth + 1, visited)) {
                return true;
            }
        }
    }
    return false;
}

export interface PluginContextMenusOptions {
    plugin: any;
    eventBus: any;
    t: (k: string) => string;
    i18n: Record<string, any>;
    quickCapture: (text: string) => Promise<void>;
    captureTo: (moduleId: string, text: string) => Promise<void>;
    showTab: () => void;
    openRemindersScreen: () => void;
    setActiveLedger: (mod: string) => void;
    refreshHub: (only?: string | string[], force?: boolean) => Promise<any>;
}

export interface PluginContextMenusController {
    dispose(): void;
}

export function registerPluginContextMenus(options: PluginContextMenusOptions): PluginContextMenusController {
    const {
        plugin,
        eventBus,
        t,
        i18n,
        quickCapture,
        captureTo,
        showTab,
        openRemindersScreen,
        setActiveLedger,
        refreshHub,
    } = options;

    let lastWsRescan = 0;
    const WS_RESCAN_MIN_MS = 60 * 1000;
    let lastScanAt = 0;
    const WAKE_RESCAN_MIN_MS = 10 * 60 * 1000;

    // C6c：块菜单入口——选中文字 → 存入（URL 命中二级菜单分流：存为网址/存为地址；其余进常用语）
    const captureMenuHandler = ((event: { detail: { menu: { addItem: (item: unknown) => void } } }) => {
        if (typeof window === "undefined") return;
        const text = (window.getSelection()?.toString() ?? "").trim();
        if (!text) return;
        if (/^https?:\/\/\S+$/i.test(text)) {
            event.detail.menu.addItem({
                icon: "iconInbox",
                label: t("capture.menuUrl"),
                submenu: ([
                    { id: "bookmarks", labelKey: "capture.toBookmarks" },
                    { id: "address", labelKey: "capture.toAddress" },
                ] as const).filter((it) => !isModuleRetired(it.id)).map((it) => ({
                    label: plugin.settings.enabledModules.includes(it.id)
                        ? t(it.labelKey)
                        : `${t(it.labelKey)}（${t(`module.${it.id}`)}${t("capture.off")}）`,
                    click: () => void captureTo(it.id, text),
                })),
            });
            return;
        }
        event.detail.menu.addItem({
            icon: "iconInbox",
            label: t("capture.menu"),
            click: () => void quickCapture(text),
        });
    }) as any;
    eventBus.on("open-menu-content", captureMenuHandler);

    // 块图标菜单（click-blockicon）：点击任何块开头的图标时，菜单中加入“收录到小驴管家”
    const blockIconHandler = (event?: any) => {
        const detail = event?.detail;
        const menu = detail?.menu;
        const blockEl = detail?.blockElements?.[0];
        if (!menu || !blockEl || typeof menu.addItem !== "function") return;
        const text = getCleanBlockText(blockEl);
        if (!text) return;

        // 块菜单三级化：宿主「插件」二级 → 「小驴管家」→ 具体收录目标（只展开一层）
        menu.addItem({
            type: "submenu",
            icon: "iconLvHome",
            label: "🏠 " + (i18n.butler ?? "小驴管家"),
            submenu: ([
                { id: "snippets", labelKey: "capture.toSnippets", icon: "iconPaperclip" },
                { id: "address", labelKey: "capture.toAddress", icon: "iconLocation" },
                { id: "bookmarks", labelKey: "capture.toBookmarks", icon: "iconBookmark" },
            ] as const).filter((it) => !isModuleRetired(it.id)).map((it) => ({
                icon: it.icon,
                label: plugin.settings.enabledModules.includes(it.id)
                    ? t(it.labelKey)
                    : `${t(it.labelKey)}（${t(`module.${it.id}`)}${t("capture.off")}）`,
                click: () => void captureTo(it.id, text),
            })),
        });
    };
    eventBus.on("click-blockicon", blockIconHandler);

    // 思源插件自定义 URL Scheme 协议监听（siyuan://plugins/siyuan-home?...）
    const siyuanUrlHandler = (event?: any) => {
        const rawUrl = event?.detail?.url;
        if (!rawUrl || typeof rawUrl !== "string") return;
        try {
            const urlObj = new URL(rawUrl.startsWith("siyuan://") ? rawUrl.replace("siyuan://", "http://") : rawUrl);
            const screen = urlObj.searchParams.get("screen");
            const mod = urlObj.searchParams.get("module");
            const action = urlObj.searchParams.get("action");
            if (action === "capture") {
                showTab();
                if (typeof window !== "undefined") {
                    window.dispatchEvent(new CustomEvent("siyuan-home:open-capture", { detail: { module: mod } }));
                }
                return;
            }
            if (mod) setActiveLedger(mod);
            if (screen === "reminders") {
                openRemindersScreen();
            } else if (screen) {
                plugin.pendingScreen = screen;
                if (plugin.panelScreenSwitch) plugin.panelScreenSwitch(screen);
                showTab();
            } else {
                showTab();
            }
        } catch { /* ignore malformed urls */ }
    };
    eventBus.on("open-siyuan-url-plugin", siyuanUrlHandler);

    // 思源属性视图（AttributeView 原生数据库）行右键菜单扩展
    const avMenuHandler = (event?: any) => {
        const menu = event?.detail?.menu;
        if (!menu || typeof menu.addItem !== "function") return;
        menu.addItem({
            icon: "iconLvHome",
            label: "🏠 " + (i18n.butler ?? "小驴管家") + " · 打开管理面板",
            click: () => showTab(),
        });
        menu.addItem({
            icon: "iconZap",
            label: "⚡ " + (i18n["faq.quickCapture"] ?? "快速记录"),
            click: () => {
                if (typeof plugin.requestOverlay === "function") {
                    plugin.requestOverlay("capture");
                    return;
                }
                showTab();
                if (typeof window !== "undefined") {
                    window.dispatchEvent(new CustomEvent("siyuan-home:open-capture"));
                }
            },
        });
    };
    eventBus.on("open-menu-av", avMenuHandler);

    // PF13/15 组：休眠/切走后恢复可见 → 补扫
    const visibilityHandler = () => {
        if (typeof document === "undefined" || document.visibilityState !== "visible") return;
        if (Date.now() - lastScanAt < WAKE_RESCAN_MIN_MS) return;
        lastScanAt = Date.now();
        refreshHub(undefined, true).catch((e: unknown) => console.warn("[LvHome] wake rescan failed:", e));
    };
    if (typeof document !== "undefined") {
        document.addEventListener("visibilitychange", visibilityHandler);
    }

    // PF06/18 组：他端台账变更（websocket 主通道消息）→ 60 秒节流补扫
    const wsHandler = (event?: any) => {
        // 性能护栏 1：前置 60 秒节流防线，时间未到绝不解析或序列化数据
        if (Date.now() - lastWsRescan < WS_RESCAN_MIN_MS) return;

        const detail = event?.detail;
        if (!detail || typeof detail !== "object") return;
        const cmd = detail.cmd;
        // 性能护栏 2：正文打字输入产生的微事务 (transactions) 绝不触发全库台账重扫
        // 铁律：正在云同步期间严禁触发写盘扫描（彻底根除 S3 同步中止: 检测到工作空间文件被修改）
        if (cmd === "setAppStorage" || cmd === "push_reload" || cmd === "syncing" || cmd === "synced" || cmd === "transactions") return;
        const isRelevant = cmd === "databaseIndexCommit" || cmd === "dataChanges";
        if (!isRelevant) return;

        if (detail.data && isSelfStorageWsPayload(detail.data)) {
            return;
        }
        lastWsRescan = Date.now();
        if (plugin && typeof plugin === "object") {
            plugin.ledgerEpoch = (plugin.ledgerEpoch ?? 0) + 1;
        }
        refreshHub(undefined, true).catch((e: unknown) => console.warn("[LvHome] ws rescan failed:", e));
    };
    eventBus.on("ws-main", wsHandler);

    return {
        dispose: () => {
            eventBus.off("open-menu-content", captureMenuHandler);
            eventBus.off("click-blockicon", blockIconHandler);
            eventBus.off("open-siyuan-url-plugin", siyuanUrlHandler);
            eventBus.off("open-menu-av", avMenuHandler);
            eventBus.off("ws-main", wsHandler);
            if (typeof document !== "undefined") {
                document.removeEventListener("visibilitychange", visibilityHandler);
            }
        },
    };
}
