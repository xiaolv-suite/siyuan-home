/** @vitest-environment node */
import { describe, it, expect, vi } from "vitest";
import { registerPluginContextMenus } from "@/core/plugin-context-menus";

describe("plugin-context-menus (思源右键菜单与原生事件桥接器)", () => {
    it("正确在 eventBus 上挂载与卸载全部菜单监听器", () => {
        const registered = new Map<string, Function>();
        const mockEventBus = {
            on: vi.fn((event: string, fn: Function) => {
                registered.set(event, fn);
            }),
            off: vi.fn((event: string) => {
                registered.delete(event);
            }),
        };

        const mockPlugin = {
            settings: { enabledModules: ["snippets", "bookmarks", "address"] },
        };

        const ctrl = registerPluginContextMenus({
            plugin: mockPlugin,
            eventBus: mockEventBus,
            t: (k: string) => k,
            i18n: { butler: "小驴管家" },
            quickCapture: vi.fn().mockResolvedValue(undefined),
            captureTo: vi.fn().mockResolvedValue(undefined),
            showTab: vi.fn(),
            openRemindersScreen: vi.fn(),
            setActiveLedger: vi.fn(),
            refreshHub: vi.fn().mockResolvedValue(undefined),
        });

        expect(mockEventBus.on).toHaveBeenCalledWith("open-menu-content", expect.any(Function));
        expect(mockEventBus.on).toHaveBeenCalledWith("click-blockicon", expect.any(Function));
        expect(mockEventBus.on).toHaveBeenCalledWith("open-siyuan-url-plugin", expect.any(Function));
        expect(mockEventBus.on).toHaveBeenCalledWith("open-menu-av", expect.any(Function));
        expect(mockEventBus.on).toHaveBeenCalledWith("ws-main", expect.any(Function));

        // 验证注销
        ctrl.dispose();
        expect(mockEventBus.off).toHaveBeenCalledWith("open-menu-content", expect.any(Function));
        expect(mockEventBus.off).toHaveBeenCalledWith("click-blockicon", expect.any(Function));
        expect(mockEventBus.off).toHaveBeenCalledWith("open-siyuan-url-plugin", expect.any(Function));
        expect(mockEventBus.off).toHaveBeenCalledWith("open-menu-av", expect.any(Function));
        expect(mockEventBus.off).toHaveBeenCalledWith("ws-main", expect.any(Function));
    });

    it("块图标菜单三级化：只注入一个「小驴管家」子菜单，收录目标在三级且不再嵌套", () => {
        const registered = new Map<string, Function>();
        const mockEventBus = {
            on: vi.fn((event: string, fn: Function) => { registered.set(event, fn); }),
            off: vi.fn(),
        };
        const captureTo = vi.fn().mockResolvedValue(undefined);
        const labels: Record<string, string> = {
            "capture.toSnippets": "存为摘录",
            "capture.toAddress": "存为地址",
            "capture.toBookmarks": "存为书签",
        };
        registerPluginContextMenus({
            plugin: { settings: { enabledModules: ["snippets", "bookmarks", "address"] } },
            eventBus: mockEventBus,
            t: (k: string) => labels[k] ?? k,
            i18n: { butler: "小驴管家" },
            quickCapture: vi.fn().mockResolvedValue(undefined),
            captureTo,
            showTab: vi.fn(),
            openRemindersScreen: vi.fn(),
            setActiveLedger: vi.fn(),
            refreshHub: vi.fn().mockResolvedValue(undefined),
        });

        // 无 DOM 依赖的块元素桩：只要满足 getCleanBlockText 的取值路径即可
        const blockEl = {
            querySelector: () => null,
            cloneNode: () => ({ querySelectorAll: () => [], textContent: "本块正文" }),
        } as unknown as HTMLElement;
        const added: any[] = [];
        registered.get("click-blockicon")!({
            detail: { menu: { addItem: (i: any) => added.push(i) }, blockElements: [blockEl] },
        });

        expect(added).toHaveLength(1);
        const [entry] = added;
        expect(entry.type).toBe("submenu");
        expect(entry.label).toBe("🏠 小驴管家");
        // T-P2-05：snippets 已退场并归属小驴常用，右键菜单不再暴露便签写入入口
        expect(entry.submenu).toHaveLength(2);
        expect(entry.submenu.map((c: any) => c.label)).toEqual(["存为地址", "存为书签"]);
        for (const child of entry.submenu) {
            expect(child.submenu).toBeUndefined();
        }
        entry.submenu[0].click();
        expect(captureTo).toHaveBeenCalledWith("address", "本块正文");
    });

    it("siyuan URL scheme 事件分发与屏幕跳转路由", () => {
        const registered = new Map<string, Function>();
        const mockEventBus = {
            on: vi.fn((event: string, fn: Function) => { registered.set(event, fn); }),
            off: vi.fn(),
        };
        const openRemindersScreen = vi.fn();
        const setActiveLedger = vi.fn();
        const showTab = vi.fn();

        registerPluginContextMenus({
            plugin: { settings: { enabledModules: [] } },
            eventBus: mockEventBus,
            t: (k: string) => k,
            i18n: {},
            quickCapture: vi.fn().mockResolvedValue(undefined),
            captureTo: vi.fn().mockResolvedValue(undefined),
            showTab,
            openRemindersScreen,
            setActiveLedger,
            refreshHub: vi.fn().mockResolvedValue(undefined),
        });

        const urlHandler = registered.get("open-siyuan-url-plugin");
        expect(urlHandler).toBeDefined();

        // 1. 跳转提醒中枢
        urlHandler!({ detail: { url: "siyuan://plugins/siyuan-home?screen=reminders" } });
        expect(openRemindersScreen).toHaveBeenCalled();

        // 2. 预选并切换台账
        urlHandler!({ detail: { url: "siyuan://plugins/siyuan-home?module=vehicle" } });
        expect(setActiveLedger).toHaveBeenCalledWith("vehicle");
        expect(showTab).toHaveBeenCalled();
    });
});
