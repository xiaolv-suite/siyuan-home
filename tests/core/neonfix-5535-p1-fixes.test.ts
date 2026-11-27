import { describe, it, expect, vi, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { bindDialogA11y, hasBlockingDialogAbove } from "@/core/dialog-a11y";
import { lvSurfaceStack } from "@/libs/notice";

const ROOT = path.resolve(__dirname, "../..");

function makeMockDialog(opts: {
    classes?: string[];
    isConnected?: boolean;
    inert?: boolean;
    inlineDisplay?: string;
    computedDisplay?: string;
    containsTarget?: any;
} = {}) {
    const classSet = new Set<string>(["b3-dialog", ...(opts.classes ?? [])]);
    const el: any = {
        isConnected: opts.isConnected ?? true,
        style: { display: opts.inlineDisplay ?? "" },
        __computedDisplay: opts.computedDisplay ?? "flex",
        classList: {
            add: (...ns: string[]) => ns.forEach((n) => classSet.add(n)),
            contains: (n: string) => classSet.has(n),
        },
        hasAttribute: (attr: string) => (attr === "inert" ? Boolean(opts.inert) : false),
        contains: (target: any) => target === el || (opts.containsTarget !== undefined && target === opts.containsTarget),
        closest: () => null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        querySelector: vi.fn(() => null),
        querySelectorAll: vi.fn(() => []),
    };
    return el;
}

describe("msg#5535 P1 修复回归：lvSurfaceStack 模态仲裁、隐藏 .b3-dialog 过滤与加油/充电文案去重", () => {
    const origDoc = (globalThis as any).document;
    const origWin = (globalThis as any).window;
    const origGetComputedStyle = (globalThis as any).getComputedStyle;

    afterEach(() => {
        (globalThis as any).document = origDoc;
        (globalThis as any).window = origWin;
        (globalThis as any).getComputedStyle = origGetComputedStyle;
        try { lvSurfaceStack.pop("lv-notice-active-card"); } catch { /* ignore */ }
        try { lvSurfaceStack.pop("lv-home-quick-capture"); } catch { /* ignore */ }
        try { lvSurfaceStack.pop("lv-home-ledger-record-modal"); } catch { /* ignore */ }
    });

    describe("1. [P1-1a] hasBlockingDialogAbove 与 isTopmostDialogElement 过滤隐藏 .b3-dialog", () => {
        it("跳过 .fn__none、inline display:none、computedStyle display:none、inert 与 .b3-dialog--lvmobile", () => {
            const modalEl = { id: "modal" } as any;
            const hiddenFnNone = makeMockDialog({ classes: ["fn__none"] });
            const hiddenInline = makeMockDialog({ inlineDisplay: "none" });
            const hiddenComputed = makeMockDialog({ computedDisplay: "none" });
            const inertDialog = makeMockDialog({ inert: true });
            const mobileHostDialog = makeMockDialog({ classes: ["b3-dialog--lvmobile"] });
            const selfHostDialog = makeMockDialog({ containsTarget: modalEl });

            (globalThis as any).getComputedStyle = (el: any) => ({ display: el?.__computedDisplay ?? "flex" });
            (globalThis as any).document = {
                querySelectorAll: vi.fn((sel: string) =>
                    sel === ".b3-dialog"
                        ? [hiddenFnNone, hiddenInline, hiddenComputed, inertDialog, mobileHostDialog, selfHostDialog]
                        : []
                ),
            };

            expect(hasBlockingDialogAbove(modalEl)).toBe(false);

            // 加入真正可见的阻塞弹窗后才返回 true
            const visibleBlocking = makeMockDialog({ computedDisplay: "flex" });
            (globalThis as any).document = {
                querySelectorAll: vi.fn((sel: string) =>
                    sel === ".b3-dialog"
                        ? [hiddenFnNone, selfHostDialog, visibleBlocking, hiddenComputed]
                        : []
                ),
            };
            expect(hasBlockingDialogAbove(modalEl)).toBe(true);
        });

        it("存在后续隐藏 .b3-dialog.fn__none 时，bindDialogA11y 仍判定可见顶层弹窗并响应 Esc", () => {
            const listeners: Array<(e: any) => void> = [];
            (globalThis as any).window = {
                addEventListener: vi.fn((ev: string, fn: any) => { if (ev === "keydown") listeners.push(fn); }),
                removeEventListener: vi.fn(),
            };
            (globalThis as any).getComputedStyle = (el: any) => ({ display: el?.__computedDisplay ?? "flex" });

            const activeDlg = makeMockDialog();
            const trailingHidden = makeMockDialog({ classes: ["fn__none"], computedDisplay: "none" });
            (globalThis as any).document = {
                activeElement: null,
                querySelectorAll: vi.fn((sel: string) => (sel === ".b3-dialog" ? [activeDlg, trailingHidden] : [])),
            };

            const destroy = vi.fn();
            bindDialogA11y({ dlg: { element: activeDlg, destroy } });

            const escEvt = {
                key: "Escape",
                isComposing: false,
                keyCode: 27,
                preventDefault: vi.fn(),
                stopPropagation: vi.fn(),
                stopImmediatePropagation: vi.fn(),
            };
            for (const fn of listeners) fn(escEvt);

            expect(destroy).toHaveBeenCalledTimes(1);
            expect(escEvt.preventDefault).toHaveBeenCalled();
            expect(escEvt.stopImmediatePropagation).toHaveBeenCalled();
        });
    });

    describe("2. [P1-1b] 前景弹窗接入 lvSurfaceStack 压在 lv-notice-active-card 之上", () => {
        it("存在活跃 lvNotify 通知卡时，首次按 Esc 优先关闭前景弹窗而不被通知卡吞掉", () => {
            const captureListeners: Array<(e: any) => void> = [];
            const mockWindow: any = {
                addEventListener: vi.fn((ev: string, fn: any, capture?: boolean) => {
                    if (ev === "keydown" && capture) captureListeners.push(fn);
                }),
                removeEventListener: vi.fn(),
            };
            (globalThis as any).window = mockWindow;

            const noticeDismiss = vi.fn(() => true);
            const modalClose = vi.fn();
            let modalOpen = true;
            let showDiscardConfirm = false;

            const popNotice = lvSurfaceStack.push({
                id: "lv-notice-active-card",
                type: "card",
                dismiss: noticeDismiss,
            });
            const popModal = lvSurfaceStack.push({
                id: "lv-home-quick-capture",
                type: "dialog",
                dismiss: () => {
                    if (!modalOpen) return false;
                    if (showDiscardConfirm) {
                        showDiscardConfirm = false;
                        return "keep";
                    }
                    modalOpen = false;
                    modalClose();
                    return true;
                },
            });

            expect(mockWindow.__LV_SURFACE_STACK__.map((s: any) => s.id)).toEqual([
                "lv-notice-active-card",
                "lv-home-quick-capture",
            ]);

            // 先测试 showDiscardConfirm=true：首按 Esc 仅收起确认层，保留弹窗且不触发通知卡
            showDiscardConfirm = true;
            const escConfirm = { key: "Escape", isComposing: false, keyCode: 27, preventDefault: vi.fn(), stopPropagation: vi.fn() };
            for (const fn of captureListeners) fn(escConfirm);
            expect(showDiscardConfirm).toBe(false);
            expect(modalClose).not.toHaveBeenCalled();
            expect(noticeDismiss).not.toHaveBeenCalled();
            expect(escConfirm.preventDefault).toHaveBeenCalled();
            expect(mockWindow.__LV_SURFACE_STACK__.map((s: any) => s.id)).toContain("lv-home-quick-capture");

            // 再次按 Esc：直接关闭前景弹窗并移出栈，通知卡仍未受影响
            const escClose = { key: "Escape", isComposing: false, keyCode: 27, preventDefault: vi.fn(), stopPropagation: vi.fn() };
            for (const fn of captureListeners) fn(escClose);
            expect(modalOpen).toBe(false);
            expect(modalClose).toHaveBeenCalledTimes(1);
            expect(noticeDismiss).not.toHaveBeenCalled();
            expect(escClose.preventDefault).toHaveBeenCalled();
            expect(mockWindow.__LV_SURFACE_STACK__.map((s: any) => s.id)).toEqual(["lv-notice-active-card"]);

            popModal();
            popNotice();
        });

        it("quick-capture.svelte 与 ledger-record-modal.svelte 源码均随 open 注册/清理 lvSurfaceStack", () => {
            const quickCaptureSrc = fs.readFileSync(path.join(ROOT, "src/panels/quick-capture.svelte"), "utf8");
            const ledgerModalSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger-record-modal.svelte"), "utf8");

            expect(quickCaptureSrc).toContain("lvSurfaceStack");
            expect(quickCaptureSrc).toContain('lvSurfaceStack.push(');
            expect(quickCaptureSrc).toContain('id: "lv-home-quick-capture"');
            expect(quickCaptureSrc).toContain("hasBlockingDialogAbove(modalEl)");
            expect(quickCaptureSrc).toContain("return () => {");

            expect(ledgerModalSrc).toContain("lvSurfaceStack");
            expect(ledgerModalSrc).toContain("lvSurfaceStack.push(");
            expect(ledgerModalSrc).toContain('id: "lv-home-ledger-record-modal"');
            expect(ledgerModalSrc).toContain("duplicateConfirmPending || hasBlockingDialogAbove(modalEl)");
            expect(ledgerModalSrc).toContain("return () => {");
        });
    });

    describe("3. [P1-2] 快捷录入加油/充电消除双重 Emoji 与重复「加满/充满」文案", () => {
        it("quick-event-flow.svelte 不再在 fuel.fuelTitle / fuel.chargingTitle 前硬编码 ⛽ / ⚡", () => {
            const qefSrc = fs.readFileSync(path.join(ROOT, "src/panels/quick-event-flow.svelte"), "utf8");
            expect(qefSrc).not.toContain('⛽ {t("fuel.fuelTitle")}');
            expect(qefSrc).not.toContain('⚡ {t("fuel.chargingTitle")}');
            expect(qefSrc).toContain('{t("fuel.fuelTitle")}');
            expect(qefSrc).toContain('{t("fuel.chargingTitle")}');
        });

        it("zh-CN.json 与 en.json 中 capture.fullHint / capture.chargeFullHint 不再重复开头标签词", () => {
            const zh = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
            const en = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/en.json"), "utf8"));

            expect(zh["fuel.fuelTitle"]).toBe("⛽ 加油");
            expect(zh["fuel.chargingTitle"]).toBe("⚡ 充电");
            expect(zh["capture.fullHint"]).toBe("（便于精准统计油耗）");
            expect(zh["capture.chargeFullHint"]).toBe("（便于精准统计电耗）");
            expect(zh["capture.fullHint"].startsWith(zh["capture.isFull"])).toBe(false);
            expect(zh["capture.chargeFullHint"].startsWith(zh["capture.isChargeFull"])).toBe(false);

            expect(en["capture.fullHint"].toLowerCase().startsWith(en["capture.isFull"].toLowerCase())).toBe(false);
            expect(en["capture.chargeFullHint"].toLowerCase().startsWith(en["capture.isChargeFull"].toLowerCase())).toBe(false);
        });
    });
});
