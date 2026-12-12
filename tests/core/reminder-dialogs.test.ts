import { describe, it, expect, vi } from "vitest";
import {
    openReminderPlanDialog,
    openNamedViewSaveDialog,
    openNamedViewDeleteConfirm,
    openReminderRenewDialog,
    openMemoEditDialog,
    openSnoozeMenu,
    openTriageToLedgerDialog,
    openReminderDigestDialog,
    exportReminderIcs,
    formatReminderRenewFailure,
    isReminderRenewResultUnknown,
} from "@/core/reminder-dialogs";
import type { Reminder } from "@/types";

describe("reminder-dialogs (提醒中枢业务弹窗与动作分发中枢)", () => {
    const mockReminder: Reminder = {
        id: "certs::row-1::expiry",
        moduleId: "certs",
        ruleKey: "expiry",
        rowId: "row-1",
        title: "护照到期",
        dueDate: "2026-11-20",
        daysLeft: 23,
        level: "soon",
    };

    const mockPlugin = {
        runtime: {
            planDates: {} as Record<string, string>,
            namedViews: [],
        },
        saveRuntime: vi.fn().mockResolvedValue(undefined),
        refreshHub: vi.fn().mockResolvedValue(undefined),
        renew: vi.fn().mockResolvedValue(undefined),
        updateMemo: vi.fn().mockResolvedValue(undefined),
        snooze: vi.fn().mockResolvedValue(undefined),
    };

    class MockDialog {
        element = {
            querySelector: vi.fn().mockReturnValue({
                addEventListener: vi.fn(),
                onclick: vi.fn(),
                focus: vi.fn(),
                value: "2026-11-01",
            }),
            querySelectorAll: vi.fn().mockReturnValue([]),
        };
        destroy = vi.fn();
    }

    class MockMenu {
        addItem = vi.fn();
        open = vi.fn();
    }

    it("openReminderPlanDialog 安全调用不抛异常", () => {
        expect(() => {
            openReminderPlanDialog({
                r: mockReminder,
                plugin: mockPlugin,
                DialogCls: MockDialog,
                t: (k) => k,
                showMessageFn: vi.fn(),
            });
        }).not.toThrow();
    });

    it("openReminderPlanDialog 正确回显已有 planDates", () => {
        (globalThis as any).document = {};
        try {
            let capturedContent = "";
            class ContentCaptureDialog {
                element = {
                    querySelector: vi.fn().mockReturnValue({
                        addEventListener: vi.fn(),
                        onclick: vi.fn(),
                        value: "2026-11-05",
                    }),
                    querySelectorAll: vi.fn().mockReturnValue([]),
                };
                destroy = vi.fn();
                constructor(options: { content: string }) {
                    capturedContent = options.content;
                }
            }
            mockPlugin.runtime.planDates[mockReminder.id] = "2026-11-05";

            openReminderPlanDialog({
                r: mockReminder,
                plugin: mockPlugin,
                DialogCls: ContentCaptureDialog,
                t: (k) => k,
                showMessageFn: vi.fn(),
            });

            expect(capturedContent).toContain('value="2026-11-05"');
            expect(capturedContent).toContain('id="lv-plan-clear"');
        } finally {
            delete (globalThis as any).document;
        }
    });

    it("openNamedViewSaveDialog 安全调用不抛异常", () => {
        expect(() => {
            openNamedViewSaveDialog({
                plugin: mockPlugin,
                currentFilter: {
                    filter: "all",
                    dueWithin: "all",
                },
                DialogCls: MockDialog,
                t: (k) => k,
                showMessageFn: vi.fn(),
            });
        }).not.toThrow();
    });

    it("openNamedViewDeleteConfirm 安全调用", () => {
        expect(() => {
            openNamedViewDeleteConfirm({
                v: {
                    id: "v-1",
                    name: "紧急视图",
                    filter: "urgent",
                    dueWithin: "7d",
                    createdAt: "2026-10-28",
                },
                plugin: mockPlugin,
                t: (k) => k,
                showMessageFn: vi.fn(),
            });
        }).not.toThrow();
    });

    it("openReminderRenewDialog 安全调用", () => {
        expect(() => {
            openReminderRenewDialog({
                r: mockReminder,
                plugin: mockPlugin,
                DialogCls: MockDialog,
                t: (k) => k,
            });
        }).not.toThrow();
    });

    it("openMemoEditDialog 安全调用", () => {
        expect(() => {
            openMemoEditDialog({
                r: mockReminder,
                plugin: mockPlugin,
                DialogCls: MockDialog,
                t: (k) => k,
                showMessageFn: vi.fn(),
            });
        }).not.toThrow();
    });

    it("openSnoozeMenu 安全打开延后天数菜单", () => {
        expect(() => {
            openSnoozeMenu({
                r: mockReminder,
                ev: {
                    currentTarget: { getBoundingClientRect: () => ({ right: 100, bottom: 200 }) },
                    detail: 1,
                    clientX: 100,
                    clientY: 200,
                } as any,
                MenuCls: MockMenu,
                t: (k) => k,
                onSnooze: vi.fn(),
            });
        }).not.toThrow();
    });

    it("openTriageToLedgerDialog 安全打开备忘转正式台账分诊弹窗", () => {
        expect(() => {
            openTriageToLedgerDialog({
                r: { ...mockReminder, id: "adhoc::m1", moduleId: "adhoc" },
                plugin: {
                    ...mockPlugin,
                    settings: {
                        enabledModules: ["certs", "vehicles"],
                        dbRefs: { certs: { avId: "av-certs" } },
                        members: [],
                    },
                },
                DialogCls: MockDialog,
                t: (k) => k,
                showMessageFn: vi.fn(),
            });
        }).not.toThrow();
    });

    it("openReminderDigestDialog 安全打开提醒周报摘要弹窗", async () => {
        await expect(openReminderDigestDialog({
            filtered: [mockReminder],
            plugin: mockPlugin,
            DialogCls: MockDialog,
            t: (k) => k,
            showMessageFn: vi.fn(),
        })).resolves.not.toThrow();
    });

    it("exportReminderIcs 敏感类别提醒导出前提示确认", async () => {
        const confirmFn = vi.fn();
        const showMessageFn = vi.fn();

        await exportReminderIcs({
            list: [mockReminder], // certs 属于高后果敏感模块
            t: (k) => k === "hub.icsBody" ? "导出 ${n} 条提醒" : k,
            showMessageFn,
            confirmFn,
        });

        expect(confirmFn).toHaveBeenCalledWith(
            "hub.icsTitle",
            expect.stringContaining("1"),
            expect.any(Function),
        );
    });

    it("续期回执：网络/超时不确定态提示先核对，普通错误仍显示可读失败信息", () => {
        const t = (k: string) => ({
            "ledger.savePending": "结果待确认，请先核对台账",
            "ledger.saveFailed": "保存失败：${msg}。输入已保留。",
        }[k] ?? k);

        expect(isReminderRenewResultUnknown(new TypeError("Failed to fetch"))).toBe(true);
        expect(formatReminderRenewFailure(new TypeError("Failed to fetch"), t)).toContain("结果待确认");

        expect(isReminderRenewResultUnknown(new Error("kernel reject"))).toBe(false);
        const definite = formatReminderRenewFailure(new Error("kernel reject"), t);
        expect(definite).toContain("保存失败");
        expect(definite).toContain("kernel reject");
    });

    it("续期成功：aria-busy 结束并给出成功 toast；失败时保留弹窗与输入", async () => {
        (globalThis as any).document = {};
        try {
            const makeRenewDialog = (renew: (r: Reminder, v: string) => Promise<void>) => {
                const els: Record<string, any> = {};
                const makeEl = (value = "") => {
                    const handlers: Record<string, Function> = {};
                    const attrs: Record<string, string> = {};
                    const el: any = {
                        value,
                        style: { display: "" },
                        disabled: false,
                        textContent: "",
                        handlers,
                        attrs,
                        addEventListener: (ev: string, fn: Function) => { handlers[ev] = fn; },
                        setAttribute: (k: string, v: string) => { attrs[k] = v; },
                        removeAttribute: (k: string) => { delete attrs[k]; },
                        focus: () => undefined,
                    };
                    return el;
                };
                ["#lv-renew-date", "#lv-renew-sub", "#lv-renew-err", "#lv-renew-ok", "#lv-renew-cancel"].forEach((sel) => {
                    els[sel] = makeEl(sel === "#lv-renew-date" ? "2026-12-20" : "");
                });
                const dialogAttrs: Record<string, string> = {};
                const element: any = {
                    querySelector: (sel: string) => els[sel] ?? null,
                    querySelectorAll: () => [],
                    classList: { add: () => undefined },
                    addEventListener: () => undefined,
                    setAttribute: (k: string, v: string) => { dialogAttrs[k] = v; },
                    removeAttribute: (k: string) => { delete dialogAttrs[k]; },
                    attrs: dialogAttrs,
                };
                const destroy = vi.fn();
                class RenewDialog {
                    element = element;
                    destroy = destroy;
                }
                const plugin = { runtime: {}, renew };
                return { RenewDialog, els, element, destroy, plugin };
            };

            const successToast = vi.fn();
            const okRun = makeRenewDialog(async () => undefined);
            openReminderRenewDialog({
                r: mockReminder,
                plugin: okRun.plugin,
                DialogCls: okRun.RenewDialog,
                t: (k) => k,
                showMessageFn: successToast,
            });
            await okRun.els["#lv-renew-ok"].handlers.click();
            expect(successToast).toHaveBeenCalledWith("saved", 2500, "info");
            expect(okRun.els["#lv-renew-ok"].attrs["aria-busy"]).toBeUndefined();
            expect(okRun.element.attrs["aria-busy"]).toBeUndefined();
            expect(okRun.destroy).toHaveBeenCalled();

            const failRun = makeRenewDialog(async () => { throw new TypeError("Failed to fetch"); });
            openReminderRenewDialog({
                r: mockReminder,
                plugin: failRun.plugin,
                DialogCls: failRun.RenewDialog,
                t: (k) => (k === "ledger.savePending" ? "结果待确认" : k),
                showMessageFn: vi.fn(),
            });
            await failRun.els["#lv-renew-ok"].handlers.click();
            expect(failRun.destroy).not.toHaveBeenCalled();
            expect(failRun.els["#lv-renew-err"].style.display).toBe("block");
            expect(failRun.els["#lv-renew-err"].textContent).toContain("结果待确认");
            expect(failRun.els["#lv-renew-ok"].disabled).toBe(false);
        } finally {
            delete (globalThis as any).document;
        }
    });
});


