import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { setTransport, request, isRequestAborted } from "@/core/siyuan-transport";
import { recognizeAsset } from "@/core/siyuan-asset-ocr";
import { renderAttachmentDrawerSection } from "@/core/attachment-drawer";
import { LaunchpadController } from "@/core/hub/launchpad-controller";
import { openMicroDecompositionDialog } from "@/core/micro-decomposition-dialog";
import { lvAi } from "@/libs/notice";
import { mountLvAiThinkingCard } from "@/libs/lv-notice-kit";
import { localDateKey } from "@/core/hub/rule";
import { parseQuickAdd } from "@/core/quick-add";

function createFakeDomEnv() {
    class FakeEl {
        tagName: string;
        id = "";
        className = "";
        type = "";
        disabled = false;
        value = "";
        href = "";
        target = "";
        rel = "";
        src = "";
        alt = "";
        style: Record<string, string> = {};
        dataset: Record<string, string> = {};
        attrs = new Map<string, string>();
        children: FakeEl[] = [];
        parentNode: FakeEl | null = null;
        listeners = new Map<string, Set<(e?: any) => void>>();
        private _text = "";
        private _html = "";
        onclick: ((e?: any) => any) | null = null;
        onchange: ((e?: any) => any) | null = null;
        oncontextmenu: ((e?: any) => any) | null = null;

        constructor(tag = "div") {
            this.tagName = tag.toUpperCase();
        }
        get textContent() {
            return this._text;
        }
        set textContent(v: string) {
            this._text = String(v ?? "");
        }
        get innerHTML() {
            return this._html;
        }
        set innerHTML(v: string) {
            this._html = String(v ?? "");
            if (v === "") this.children = [];
        }
        setAttribute(k: string, v: string) {
            this.attrs.set(k, String(v));
            if (k === "id") this.id = String(v);
        }
        getAttribute(k: string) {
            return this.attrs.get(k) ?? null;
        }
        appendChild(child: FakeEl) {
            child.parentNode = this;
            this.children.push(child);
            return child;
        }
        append(...nodes: FakeEl[]) {
            for (const n of nodes) this.appendChild(n);
        }
        remove() {
            if (this.parentNode) {
                this.parentNode.children = this.parentNode.children.filter((c) => c !== this);
                this.parentNode = null;
            }
        }
        removeChild(child: FakeEl) {
            this.children = this.children.filter((c) => c !== child);
            child.parentNode = null;
            return child;
        }
        addEventListener(ev: string, fn: (e?: any) => void) {
            if (!this.listeners.has(ev)) this.listeners.set(ev, new Set());
            this.listeners.get(ev)!.add(fn);
        }
        removeEventListener(ev: string, fn: (e?: any) => void) {
            this.listeners.get(ev)?.delete(fn);
        }
        click() {
            const ev = { stopPropagation: vi.fn(), preventDefault: vi.fn() };
            if (this.onclick) this.onclick(ev);
            for (const fn of this.listeners.get("click") ?? []) fn(ev);
        }
        focus() {}
        classList = {
            _owner: this as FakeEl,
            add: (...cls: string[]) => {
                const set = new Set(this.className.split(/\s+/).filter(Boolean));
                cls.forEach((c) => set.add(c));
                this.className = [...set].join(" ");
            },
            contains: (c: string) => this.className.split(/\s+/).includes(c),
            toggle: (c: string, force?: boolean) => {
                const set = new Set(this.className.split(/\s+/).filter(Boolean));
                const next = force ?? !set.has(c);
                if (next) set.add(c);
                else set.delete(c);
                this.className = [...set].join(" ");
            },
        };
        querySelector(sel: string): FakeEl | null {
            return this.querySelectorAll(sel)[0] ?? null;
        }
        querySelectorAll(sel: string): FakeEl[] {
            const out: FakeEl[] = [];
            const parts = sel.split(",").map((s) => s.trim()).filter(Boolean);
            const matches = (el: FakeEl): boolean => {
                return parts.some((p) => {
                    if (p.startsWith("#")) return el.id === p.slice(1);
                    if (p.startsWith(".")) {
                        const clsList = p.slice(1).split(".");
                        return clsList.every((c) => el.className.split(/\s+/).includes(c));
                    }
                    return el.tagName.toLowerCase() === p.toLowerCase();
                });
            };
            const walk = (node: FakeEl) => {
                for (const c of node.children) {
                    if (matches(c)) out.push(c);
                    walk(c);
                }
            };
            walk(this);
            return out;
        }
    }

    const head = new FakeEl("head");
    const body = new FakeEl("body");
    const doc = {
        head,
        body,
        activeElement: null as FakeEl | null,
        createElement: (tag: string) => new FakeEl(tag),
        getElementById: (id: string) => head.querySelector(`#${id}`) || body.querySelector(`#${id}`),
        querySelector: (sel: string) => body.querySelector(sel) || head.querySelector(sel),
        querySelectorAll: (sel: string) => [...head.querySelectorAll(sel), ...body.querySelectorAll(sel)],
    };
    return { FakeEl, doc, head, body };
}

function installFakeAiChunk(FakeEl: any) {
    const api = {
        protocol: 200,
        mountLvAiThinkingCard(container: any, options: any = {}) {
            const card = new FakeEl("div");
            card.className = "lv-ai-thinking";
            const cancel = new FakeEl("button");
            cancel.className = "lv-ai-thinking__cancel";
            card.appendChild(cancel);
            container.appendChild(card);
            const ctrl = new AbortController();
            const done = () => card.remove();
            const cancelFn = () => {
                ctrl.abort();
                options.onCancel?.();
            };
            cancel.addEventListener("click", cancelFn);
            return {
                update() {},
                done,
                destroy: done,
                cancel: cancelFn,
                get signal() { return ctrl.signal; },
                get aborted() { return ctrl.signal.aborted; },
                get element() { return card; },
            };
        },
    };
    (globalThis as any).window = {
        addEventListener() {},
        removeEventListener() {},
        __LV_KIT_CHUNKS__: { "lv-kit-ai-hub": api },
    };
}

describe("小驴管家 · AI 等待页统一与非阻塞 OCR 回归测试", () => {
    const origDocument = (globalThis as any).document;
    const origWindow = (globalThis as any).window;
    const origLocation = (globalThis as any).location;
    const origFetch = (globalThis as any).fetch;

    beforeEach(() => {
        setTransport(null);
        vi.restoreAllMocks();
    });

    afterEach(() => {
        setTransport(null);
        if (origDocument !== undefined) (globalThis as any).document = origDocument;
        else delete (globalThis as any).document;
        if (origWindow !== undefined) (globalThis as any).window = origWindow;
        else delete (globalThis as any).window;
        if (origLocation !== undefined) (globalThis as any).location = origLocation;
        else delete (globalThis as any).location;
        if (origFetch !== undefined) (globalThis as any).fetch = origFetch;
        else delete (globalThis as any).fetch;
    });

    it("1. /api/asset/ocr 在浏览器同源环境走原生非阻塞 fetch 并透传 AbortSignal", async () => {
        const fetchSpy = vi.fn().mockImplementation((_url: string, init: RequestInit) => {
            expect(init.method).toBe("POST");
            expect(init.signal).toBeInstanceOf(AbortSignal);
            return Promise.resolve({
                status: 200,
                json: async () => ({ code: 0, msg: "", data: { text: "发票金额 128.00", ocrJSON: [] } }),
            });
        });
        (globalThis as any).fetch = fetchSpy;
        (globalThis as any).location = { protocol: "http:" };

        const ctrl = new AbortController();
        const res = await recognizeAsset("/assets/receipt.png", { signal: ctrl.signal });
        expect(fetchSpy).toHaveBeenCalledWith(
            "/api/asset/ocr",
            expect.objectContaining({
                method: "POST",
                signal: expect.any(AbortSignal),
            }),
        );
        expect(res.text).toBe("发票金额 128.00");

        // 中止 signal 时立即以 RequestAbortedError 拒绝，绝不弹出默认阻塞遮罩
        let capturedSignal: AbortSignal | undefined;
        const slowFetch = vi.fn().mockImplementation((_url: string, init: RequestInit) => {
            capturedSignal = init.signal as AbortSignal;
            return new Promise(() => {});
        });
        (globalThis as any).fetch = slowFetch;
        const abortCtrl = new AbortController();
        const pending = request("/api/asset/ocr", { path: "/assets/slow.png" }, { signal: abortCtrl.signal });
        abortCtrl.abort();
        await expect(pending).rejects.toSatisfy((err: unknown) => isRequestAborted(err));
        expect(capturedSignal?.aborted).toBe(true);
    });

    it("2. 附件抽屉 OCR 识别挂载 .lv-ai-thinking 卡片并支持 AbortSignal 取消", async () => {
        const { FakeEl, doc } = createFakeDomEnv();
        (globalThis as any).document = doc;
        installFakeAiChunk(FakeEl);

        let ocrSignal: AbortSignal | undefined;
        let rejectOcr: ((err: Error) => void) | undefined;

        setTransport(async (endpoint, _payload, options) => {
            if (endpoint === "/api/asset/getImageOCRText") {
                return { code: 0, msg: "", data: { text: "" } };
            }
            if (endpoint === "/api/asset/getOCRConfig") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        config: { provider: "tesseract", model: "chi_sim", auto: false },
                        providers: [{ id: "tesseract", available: true }],
                        models: [],
                        aiModels: [],
                    },
                };
            }
            if (endpoint === "/api/asset/ocr") {
                ocrSignal = options?.signal;
                return await new Promise((_resolve, reject) => {
                    rejectOcr = reject;
                });
            }
            return { code: 0, msg: "", data: {} };
        });

        const body = new FakeEl("div") as any;
        const showMessageFn = vi.fn();
        class FakeDialog {
            element = new FakeEl("div");
            destroy = vi.fn();
        }

        renderAttachmentDrawerSection({
            body,
            assetCols: [{ key: "attachments", name: "附件", type: "mAsset" }],
            ref: { avId: "av-1", columns: { attachments: "col-att" } },
            row: {
                itemID: "row-1",
                cells: {
                    "col-att": {
                        mAsset: [{ name: "bill.png", content: "/assets/bill.png" }],
                    },
                },
            },
            active: "certs",
            t: (k: string) => k,
            DialogCls: FakeDialog,
            showMessageFn,
        });

        const buttons = body.querySelectorAll("button") as any[];
        const ocrBtn = buttons.find((b) => b.textContent === "ledger.ocrOpen");
        expect(ocrBtn).toBeTruthy();

        const runPromise = ocrBtn.onclick();
        // 等待 getImageOCRText + getOCRConfig 微任务完成并挂载思考卡
        for (let i = 0; i < 10 && body.querySelectorAll(".lv-ai-thinking").length === 0; i++) {
            await new Promise((r) => setTimeout(r, 5));
        }

        const thinkingCard = body.querySelector(".lv-ai-thinking");
        expect(thinkingCard).toBeTruthy();
        const cancelBtn = thinkingCard.querySelector(".lv-ai-thinking__cancel");
        expect(cancelBtn).toBeTruthy();
        expect(ocrSignal?.aborted).toBe(false);

        cancelBtn.click();
        expect(ocrSignal?.aborted).toBe(true);
        rejectOcr?.(new Error("aborted"));
        await runPromise;

        expect(body.querySelectorAll(".lv-ai-thinking")).toHaveLength(0);
        expect(showMessageFn).toHaveBeenCalledWith("已取消图片 OCR 识别", 2000, "info");
    });

    it("3. AI 生活效期智能体检 (runLifeHealthAudit) 点击后立即打开弹窗并挂载思考卡，完成后原地填充", async () => {
        const { FakeEl, doc } = createFakeDomEnv();
        (globalThis as any).document = doc;

        // 测试内通过 siyuan stub 验证：检查源码已改为先开 Dialog + mountLvAiThinkingCard(doc-judge) 再 await auditLifeHealthWithAi
        const src = fs.readFileSync(path.resolve(import.meta.dirname, "../../src/core/hub/launchpad-controller.ts"), "utf8");
        expect(src).toContain('scenario: "doc-judge"');
        expect(src).toContain("mountLvAiThinkingCard(");
        expect(src).toContain("signal: thinkingHandle?.signal");
        const dialogOpenIdx = src.indexOf("dlg = new Dialog(");
        const auditCallIdx = src.indexOf("auditLifeHealthWithAi(this.plugin");
        expect(dialogOpenIdx).toBeGreaterThan(-1);
        expect(auditCallIdx).toBeGreaterThan(dialogOpenIdx);

        // 在无 Dialog UI 宿主环境下依然安全回退通知而不抛异常
        delete (globalThis as any).document;
        vi.spyOn(lvAi, "chat").mockResolvedValueOnce({ content: "体检报告正文：暂无风险", model: "mock" });
        const ctrl = new LaunchpadController({
            refreshHub: vi.fn().mockResolvedValue(undefined),
            i18nText: (k: string) => k,
            scan: { reminders: [] },
        });
        await expect(ctrl.runLifeHealthAudit()).resolves.toBeUndefined();
    });

    it("4. 微步骤拆解弹窗 (micro-decomposition-dialog) 挂载 .lv-ai-thinking，取消仅中止 AI 不关闭弹窗", async () => {
        const { FakeEl, doc } = createFakeDomEnv();
        (globalThis as any).document = doc;
        installFakeAiChunk(FakeEl);

        let capturedSignal: AbortSignal | undefined;
        vi.spyOn(lvAi, "chat").mockImplementation((opts: any) => {
            capturedSignal = opts?.signal;
            return new Promise(() => {});
        });

        let rootEl: any;
        const destroySpy = vi.fn();
        class FakeDialog {
            element: any;
            destroy = destroySpy;
            constructor() {
                rootEl = new FakeEl("div");
                const thinkingHost = new FakeEl("div");
                thinkingHost.id = "lv-stale-ai-thinking-host";
                const aiBtn = new FakeEl("button");
                aiBtn.id = "lv-stale-ai-btn";
                const aiLabel = new FakeEl("span");
                aiLabel.id = "lv-stale-ai-label";
                const aiTip = new FakeEl("span");
                aiTip.id = "lv-stale-ai-tip";
                const step1 = new FakeEl("input");
                step1.id = "lv-stale-step-1";
                const step2 = new FakeEl("input");
                step2.id = "lv-stale-step-2";
                const step3 = new FakeEl("input");
                step3.id = "lv-stale-step-3";
                const err = new FakeEl("div");
                err.id = "lv-stale-err";
                const cancel = new FakeEl("button");
                cancel.id = "lv-stale-cancel";
                const submit = new FakeEl("button");
                submit.id = "lv-stale-submit";
                rootEl.append(thinkingHost, aiBtn, aiLabel, aiTip, step1, step2, step3, err, cancel, submit);
                this.element = rootEl;
            }
        }

        openMicroDecompositionDialog({
            plugin: {},
            reminder: {
                id: "r-stale-1",
                moduleId: "chores",
                ruleKey: "due",
                rowId: "row-1",
                title: "整理书房桌面",
                dueDate: "2026-11-20",
                daysLeft: -6,
                level: "overdue",
                postponeCount: 4,
            },
            t: (k: string) => k,
            DialogCls: FakeDialog,
        });

        const aiBtn = rootEl.querySelector("#lv-stale-ai-btn");
        void aiBtn.onclick();
        for (let i = 0; i < 10 && rootEl.querySelectorAll(".lv-ai-thinking").length === 0; i++) {
            await new Promise((r) => setTimeout(r, 5));
        }

        const thinkingCard = rootEl.querySelector(".lv-ai-thinking");
        expect(thinkingCard).toBeTruthy();
        const cancelBtn = thinkingCard.querySelector(".lv-ai-thinking__cancel");
        expect(cancelBtn).toBeTruthy();
        expect(cancelBtn.getAttribute("data-lv-close-bound")).toBe("1");

        // 点击取消拆解：中止 signal、移除思考卡，且不能销毁整个拆解弹窗
        cancelBtn.click();
        expect(rootEl.querySelectorAll(".lv-ai-thinking")).toHaveLength(0);
        expect(destroySpy).not.toHaveBeenCalled();
        expect(capturedSignal === undefined || capturedSignal.aborted).toBe(true);
    });

    it("5. 已清理废弃 overview-quick-memo.svelte，且现役 overview.svelte / quick-capture.svelte 保持提交锁与防写防护", () => {
        expect(fs.existsSync(path.resolve(import.meta.dirname, "../../src/panels/screens/overview-quick-memo.svelte"))).toBe(false);
        const overviewSrc = fs.readFileSync(
            path.resolve(import.meta.dirname, "../../src/panels/screens/overview.svelte"),
            "utf8",
        );
        expect(overviewSrc).toContain("if (quickSaving) return;");
        expect(overviewSrc).toContain("quickSaving = true;");
        expect(overviewSrc).toContain("quickSaving = false;");
        const quickCaptureSrc = fs.readFileSync(
            path.resolve(import.meta.dirname, "../../src/panels/quick-capture.svelte"),
            "utf8",
        );
        expect(quickCaptureSrc).toContain("parseQuickEntryWithAi");
    });

    it("6. 回归守卫：launchpad-controller 严禁动态 import('siyuan') 导致 CJS 评估环境弹窗静默降级为 toast", () => {
        const src = fs.readFileSync(path.resolve(import.meta.dirname, "../../src/core/hub/launchpad-controller.ts"), "utf8");
        expect(src).not.toMatch(/import\s*\(\s*["']siyuan["']\s*\)/);
        expect(src).toMatch(/import\s+\{[^}]*\bDialog\b[^}]*\}\s+from\s+["']siyuan["']/);
    });

    it("7. 冷启动守卫：OCR 与微步骤拆解在 mount 思考卡前先 await AI chunk 就绪", () => {
        const ocrSrc = fs.readFileSync(path.resolve(import.meta.dirname, "../../src/core/attachment-drawer.ts"), "utf8");
        const microSrc = fs.readFileSync(path.resolve(import.meta.dirname, "../../src/core/micro-decomposition-dialog.ts"), "utf8");
        for (const src of [ocrSrc, microSrc]) {
            const ensureIdx = src.indexOf("await ensureLvAiThinkingReady()");
            const mountIdx = src.indexOf("mountLvAiThinkingCard(");
            expect(ensureIdx).toBeGreaterThan(-1);
            expect(mountIdx).toBeGreaterThan(ensureIdx);
        }
    });
});

