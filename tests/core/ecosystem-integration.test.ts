import { describe, it, expect, vi } from "vitest";
import { initEcosystemIntegration } from "@/core/ecosystem-integration";

describe("ecosystem-integration (小驴生态深度集成与雷切联动控制器)", () => {
    const mockPlugin = {
        settings: { enabledModules: ["certs", "members"] },
        runtime: {},
        scan: {
            reminders: [
                { id: "rem-1", level: "overdue", daysLeft: -3, title: "证件过期" },
                { id: "rem-2", level: "soon", daysLeft: 2, title: "疫苗接种" },
                { id: "rem-3", level: "lead", daysLeft: 20, title: "车险续约" },
            ],
            stale: false,
        },
        app: { plugins: [] },
    };

    it("初始化生态联动控制器并产出生命周期方法", () => {
        const ctrl = initEcosystemIntegration({
            plugin: mockPlugin,
            t: (k: string) => k,
            showTab: vi.fn(),
            openRemindersScreen: vi.fn(),
            openModuleTab: vi.fn(),
            addMemo: vi.fn().mockResolvedValue(undefined),
            complete: vi.fn().mockResolvedValue(undefined),
            markReminderDoneByBlockId: vi.fn().mockResolvedValue(true),
            emitHubChanged: vi.fn(),
        });

        expect(typeof ctrl.pullCheckinSummary).toBe("function");
        expect(typeof ctrl.buildHomeSummarySnapshot).toBe("function");
        expect(typeof ctrl.ensureSpeedSwitchActions).toBe("function");
        expect(typeof ctrl.dispose).toBe("function");

        // 验证家庭摘要快照生成格式 (EC17 雷切规范)
        const snapshot = ctrl.buildHomeSummarySnapshot();
        expect(snapshot.title).toBe("butler");
        expect(snapshot.sourceHealth).toBe("fresh");
        expect(snapshot.stat).toEqual({ value: "1", label: "hub.groupOverdue" }); // 1 项 daysLeft <= 0
        expect(Array.isArray(snapshot.items)).toBe(true);
        expect(snapshot.items).toHaveLength(2);

        // 安全注销
        expect(() => ctrl.dispose()).not.toThrow();
    });

    it("空提醒时家庭摘要快照降级为空态提示", () => {
        const emptyPlugin = {
            ...mockPlugin,
            scan: { reminders: [], stale: false },
        };
        const ctrl = initEcosystemIntegration({
            plugin: emptyPlugin,
            t: (k: string) => k,
            showTab: vi.fn(),
            openRemindersScreen: vi.fn(),
            openModuleTab: vi.fn(),
            addMemo: vi.fn().mockResolvedValue(undefined),
            complete: vi.fn().mockResolvedValue(undefined),
            markReminderDoneByBlockId: vi.fn().mockResolvedValue(true),
            emitHubChanged: vi.fn(),
        });

        const snapshot = ctrl.buildHomeSummarySnapshot();
        expect(snapshot.emptyHint).toBe("dash.allClear");
        expect(snapshot.stat).toEqual({ value: "0", label: "hub.groupOverdue" });

        ctrl.dispose();
    });

    it("挂载并验证 window.LvHome 四大别名协商协议及安全注销", () => {
        const ctrl = initEcosystemIntegration({
            plugin: mockPlugin,
            t: (k: string) => k,
            showTab: vi.fn(),
            openRemindersScreen: vi.fn(),
            openModuleTab: vi.fn(),
            addMemo: vi.fn().mockResolvedValue(undefined),
            complete: vi.fn().mockResolvedValue(undefined),
            markReminderDoneByBlockId: vi.fn().mockResolvedValue(true),
            emitHubChanged: vi.fn(),
        });

        const w = window as any;
        // 验证 4 大别名全部挂载且指向同一桥实例
        expect(w.LvHome).toBeDefined();
        expect(w.siyuanHome).toBe(w.LvHome);
        expect(w.xiaolvHome).toBe(w.LvHome);
        expect(w.lvHome).toBe(w.LvHome);

        // 协议版本与能力查询
        expect(w.LvHome.protocol).toBe(1);
        expect(w.LvHome.hasCapability("whenReady")).toBe(true);
        expect(w.LvHome.hasCapability("summary")).toBe(true);
        expect(w.LvHome.hasCapability("getOverview")).toBe(true);

        const summary = w.LvHome.summary();
        expect(summary.overdue).toBe(1);
        expect(summary.soon).toBe(1);
        expect(summary.today).toBe(1);

        const overview = w.LvHome.getOverview();
        expect(overview.protocol).toBe(1);
        expect(overview.enabledModules).toEqual(["certs", "members"]);

        // 注销后 4 大别名全部清除
        ctrl.dispose();
        expect(w.LvHome).toBeUndefined();
        expect(w.siyuanHome).toBeUndefined();
        expect(w.xiaolvHome).toBeUndefined();
        expect(w.lvHome).toBeUndefined();
    });
});
