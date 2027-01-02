/** @vitest-environment node */
import { describe, it, expect, vi, beforeEach } from "vitest";
import { NavigationController } from "@/core/hub/navigation-controller";
import * as noticeMod from "@/libs/notice";

const mocks = vi.hoisted(() => ({
    addMemoWithMeta: vi.fn(async (_plugin: any, title: string, dueDate: string) => ({
        runtime: {},
        inserted: true,
        memoId: "m-t-p0-04",
    })),
    openTriageToLedgerDialog: vi.fn(),
}));

vi.mock("@/core/hub/actions", () => ({ addMemoWithMeta: mocks.addMemoWithMeta }));
vi.mock("@/core/triage-to-ledger", () => ({ openTriageToLedgerDialog: mocks.openTriageToLedgerDialog }));

describe("T-P0-04 快速捕获默认落入提醒收件箱", () => {
    let showSpy: ReturnType<typeof vi.spyOn>;
    let plugin: any;
    let ctrl: NavigationController;

    beforeEach(() => {
        mocks.addMemoWithMeta.mockClear();
        mocks.addMemoWithMeta.mockResolvedValue({ runtime: {}, inserted: true, memoId: "m-t-p0-04" });
        mocks.openTriageToLedgerDialog.mockClear();
        showSpy = vi.spyOn(noticeMod, "showMessage").mockImplementation(() => undefined);
        showSpy.mockClear();
        plugin = {
            settings: {
                enabledModules: ["members", "certs", "health", "assets-real", "medicine", "memberships"],
                dbRefs: {},
            },
            runtime: {},
            i18nText: (k: string) => k,
            notifyHubChanged: vi.fn(async () => undefined),
            ensureCoreLedgers: vi.fn(async () => undefined),
        };
        ctrl = new NavigationController(plugin);
    });

    it("零配置新库直接落收件箱备忘：不依赖 snippets 台账、不建库、0 报错", async () => {
        await ctrl.quickCapture("明天交水费");

        expect(mocks.addMemoWithMeta).toHaveBeenCalledTimes(1);
        expect(mocks.addMemoWithMeta).toHaveBeenCalledWith(
            plugin,
            "明天交水费",
            expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
        );
        expect(plugin.ensureCoreLedgers).not.toHaveBeenCalled();
        expect(plugin.notifyHubChanged).toHaveBeenCalledTimes(1);
        expect(showSpy).toHaveBeenCalledTimes(1);
        const [msg, timeout, type, options] = showSpy.mock.calls[0] as any[];
        expect(msg).toBe("已存入提醒收件箱，可随时转为台账");
        expect(timeout).toBe(5000);
        expect(type).toBe("info");
        expect(options.action.label).toBe("转为台账");
    });

    it("网址不再被静默丢弃，同样安全落收件箱", async () => {
        await ctrl.quickCapture("https://example.com/reading");

        expect(mocks.addMemoWithMeta).toHaveBeenCalledWith(
            plugin,
            "https://example.com/reading",
            expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
        );
        expect(showSpy).toHaveBeenCalledWith(
            "已存入提醒收件箱，可随时转为台账",
            5000,
            "info",
            expect.objectContaining({ action: expect.objectContaining({ label: "转为台账" }) }),
        );
    });

    it("成功胶囊的「转为台账」直呼 triage-to-ledger 并携带收件箱备忘上下文", async () => {
        await ctrl.quickCapture("续办护照");
        const options = (showSpy.mock.calls[0] as any[])[3];
        await options.action.onClick();
        await vi.waitFor(() => expect(mocks.openTriageToLedgerDialog).toHaveBeenCalledTimes(1));

        const arg = mocks.openTriageToLedgerDialog.mock.calls[0][0];
        expect(arg.plugin).toBe(plugin);
        expect(arg.r).toMatchObject({
            id: "adhoc::m-t-p0-04",
            moduleId: "adhoc",
            title: "续办护照",
            dueDate: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
        });
        expect(typeof arg.DialogCls).toBe("function");
        expect(typeof arg.showMessageFn).toBe("function");
    });

    it("空文本与访客模式均不写收件箱，重复触发 2 秒内去重", async () => {
        await ctrl.quickCapture("   ");
        expect(mocks.addMemoWithMeta).not.toHaveBeenCalled();
        expect(showSpy).toHaveBeenCalledWith("没有可存入的内容。", 3000, "info");

        await ctrl.quickCapture("重复内容");
        await ctrl.quickCapture("重复内容");
        expect(mocks.addMemoWithMeta).toHaveBeenCalledTimes(1);

        plugin.runtime.guestModeActive = true;
        await ctrl.quickCapture("访客内容");
        expect(mocks.addMemoWithMeta).toHaveBeenCalledTimes(1);
        expect(showSpy).toHaveBeenLastCalledWith("当前处于访客只读模式，已拦截写入操作", 3500, "info");
    });

    it("写入失败给出错误提示且不占留去重窗口", async () => {
        mocks.addMemoWithMeta.mockRejectedValueOnce(new Error("disk full"));
        await ctrl.quickCapture("失败一次");
        expect(showSpy).toHaveBeenCalledWith(
            expect.stringContaining("存入失败"),
            5000,
            "error",
        );
        await ctrl.quickCapture("失败一次");
        expect(mocks.addMemoWithMeta).toHaveBeenCalledTimes(2);
    });
});
