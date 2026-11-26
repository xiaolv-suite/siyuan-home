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

    it("5. 总览极速记事 (overview-quick-memo.svelte) 在 triggerAiParse 与 addMemo 挂载紧凑思考卡并透传 AbortSignal", () => {
        const svelteSrc = fs.readFileSync(
            path.resolve(import.meta.dirname, "../../src/panels/screens/overview-quick-memo.svelte"),
            "utf8",
        );
        expect(svelteSrc).toContain("mountLvAiThinkingCard(aiThinkingHost");
        expect(svelteSrc).toContain("compact: true");
        expect(svelteSrc).toContain("parseQuickEntryWithAi(memoTitle, { signal: handle.signal })");
        expect(svelteSrc).toContain("if (handle.aborted");
        expect(svelteSrc).toContain("bind:this={aiThinkingHost}");
    });

    function createQuickMemoHarness(deps: {
        plugin: any;
        parseQuickEntryWithAi: (text: string, opts?: { signal?: AbortSignal }) => Promise<any>;
        host: any;
        showMessage?: (msg: string, timeout?: number, type?: string) => void;
        homeNotify?: (msg: string, timeout?: number, type?: string, opts?: any) => void;
    }) {
        const svelteSrc = fs.readFileSync(
            path.resolve(import.meta.dirname, "../../src/panels/screens/overview-quick-memo.svelte"),
            "utf8",
        );
        const match = svelteSrc.match(/<script lang="ts">([\s\S]*?)<\/script>/);
        expect(match).toBeTruthy();
        const scriptBody = match![1]
            .replace(/^\s*import\s+[\s\S]*?from\s+["'][^"']+["'];?\s*$/gm, "")
            .replace(/^\s*import\s+["'][^"']+["'];?\s*$/gm, "");
        const wrappedTs = `
            ${scriptBody}
            return {
                addMemo,
                triggerAiParse,
                setHost: (h: any) => { aiThinkingHost = h; },
                setTitle: (v: string) => { memoTitle = v; },
                setDue: (v: string) => { memoDue = v; },
                getState: () => ({
                    memoTitle,
                    memoDue,
                    savingMemo,
                    aiParsing,
                    persistingMemo,
                    activeThinkingHandle,
                }),
                destroy: () => {
                    for (const fn of __destroyCallbacks) fn();
                },
            };
        `;
        const compiled = ts.transpileModule(wrappedTs, {
            compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
        }).outputText;

        const __destroyCallbacks: Array<() => void> = [];
        const onDestroy = (fn: () => void) => {
            __destroyCallbacks.push(fn);
        };
        const $props = () => ({ plugin: deps.plugin, t: (k: string) => k, embedded: false });
        const $state = <T>(v?: T): T => v as T;
        const $derived: any = <T>(v: T): T => v;
        $derived.by = <T>(fn: () => T): T => fn();

        const factory = new Function(
            "onDestroy",
            "$props",
            "$state",
            "$derived",
            "showMessage",
            "homeNotify",
            "mountLvAiThinkingCard",
            "parseQuickAdd",
            "parseQuickEntryWithAi",
            "localDateKey",
            "lvLaunchpad",
            "UiIcon",
            compiled,
        );
        const harness = factory(
            onDestroy,
            $props,
            $state,
            $derived,
            deps.showMessage ?? vi.fn(),
            deps.homeNotify ?? vi.fn(),
            mountLvAiThinkingCard,
            parseQuickAdd,
            deps.parseQuickEntryWithAi,
            localDateKey,
            { haptic: vi.fn() },
            {},
        );
        harness.setHost(deps.host);
        return harness;
    }

    it("6. 延迟 addMemo 回归：AI 解析完成后立即撤除等待卡与取消按钮，savingMemo 保持锁定直到入库回执", async () => {
        const { FakeEl, doc } = createFakeDomEnv();
        (globalThis as any).document = doc;

        const host = new FakeEl("div") as any;
        let resolveAi!: (val: any) => void;
        let resolveAddMemo!: () => void;
        const addMemoCalls: Array<{ title: string; due: string }> = [];
        const homeNotifySpy = vi.fn();

        const harness = createQuickMemoHarness({
            host,
            homeNotify: homeNotifySpy,
            parseQuickEntryWithAi: () =>
                new Promise((resolve) => {
                    resolveAi = resolve;
                }),
            plugin: {
                runtime: { guestModeActive: false },
                addMemo: vi.fn((title: string, due: string) => {
                    addMemoCalls.push({ title, due });
                    return new Promise<void>((resolve) => {
                        resolveAddMemo = resolve;
                    });
                }),
            },
        });

        harness.setTitle("明天交电费 120");
        const firstSubmit = harness.addMemo();

        // AI 解析阶段：思考卡与取消按钮可见，savingMemo 锁定
        expect(harness.getState().savingMemo).toBe(true);
        expect(host.querySelectorAll(".lv-ai-thinking")).toHaveLength(1);
        expect(host.querySelectorAll(".lv-ai-thinking__cancel")).toHaveLength(1);
        const handleDuringAi = harness.getState().activeThinkingHandle;
        expect(handleDuringAi).toBeTruthy();

        // AI 解析结束，进入延迟中的 plugin.addMemo 持久化阶段
        resolveAi({ cleanTitle: "交电费", dueDate: "2026-11-27", priority: "medium", category: "财务", amount: 120 });
        await new Promise((r) => setTimeout(r, 10));

        // 此时 plugin.addMemo 仍在途：等待卡与取消按钮已立即撤除，但 savingMemo 必须保持锁定
        expect(addMemoCalls).toHaveLength(1);
        expect(host.querySelectorAll(".lv-ai-thinking")).toHaveLength(0);
        expect(host.querySelectorAll(".lv-ai-thinking__cancel")).toHaveLength(0);
        expect(harness.getState().activeThinkingHandle).toBeNull();
        expect(harness.getState().savingMemo).toBe(true);
        expect(harness.getState().persistingMemo).toBe(true);

        // 即使旧句柄被误调用 cancel()，也绝不能把 savingMemo 清零
        handleDuringAi.cancel();
        expect(harness.getState().savingMemo).toBe(true);

        // 在 addMemo 在途期间再次触发 addMemo() 必须被锁拦截，绝不重复提交
        await harness.addMemo();
        expect(addMemoCalls).toHaveLength(1);
        expect(harness.getState().savingMemo).toBe(true);

        // 最终入库回执返回：清空当次草稿并解锁 savingMemo
        resolveAddMemo();
        await firstSubmit;
        expect(harness.getState().savingMemo).toBe(false);
        expect(harness.getState().persistingMemo).toBe(false);
        expect(harness.getState().memoTitle).toBe("");
        expect(homeNotifySpy).toHaveBeenCalledTimes(1);
    });

    it("7. AI 解析阶段取消并输入新草稿重提后，旧 AI 回执晚归不得解锁新提交或清掉新草稿", async () => {
        const { FakeEl, doc } = createFakeDomEnv();
        (globalThis as any).document = doc;

        const host = new FakeEl("div") as any;
        const aiResolvers: Array<(val: any) => void> = [];
        const addMemoCalls: string[] = [];

        const harness = createQuickMemoHarness({
            host,
            parseQuickEntryWithAi: () =>
                new Promise((resolve) => {
                    aiResolvers.push(resolve);
                }),
            plugin: {
                runtime: { guestModeActive: false },
                addMemo: vi.fn(async (title: string) => {
                    addMemoCalls.push(title);
                }),
            },
        });

        // 第一次提交并在 AI 解析中取消
        harness.setTitle("旧草稿待办");
        const run1 = harness.addMemo();
        expect(harness.getState().savingMemo).toBe(true);
        const cancelBtn = host.querySelector(".lv-ai-thinking__cancel");
        expect(cancelBtn).toBeTruthy();
        cancelBtn.click();
        expect(harness.getState().savingMemo).toBe(false);
        expect(host.querySelectorAll(".lv-ai-thinking")).toHaveLength(0);

        // 用户立即录入新草稿并再次提交
        harness.setTitle("新草稿待办");
        const run2 = harness.addMemo();
        expect(harness.getState().savingMemo).toBe(true);
        expect(aiResolvers).toHaveLength(2);

        // 旧 AI 解析请求晚归结算：不得解锁 savingMemo，不得写入旧草稿，不得清空新草稿
        aiResolvers[0]({ cleanTitle: "旧草稿待办" });
        await run1;
        expect(harness.getState().savingMemo).toBe(true);
        expect(harness.getState().memoTitle).toBe("新草稿待办");
        expect(addMemoCalls).toEqual([]);

        // 新请求正常完成入库
        aiResolvers[1]({ cleanTitle: "新草稿待办" });
        await run2;
        expect(addMemoCalls).toEqual(["新草稿待办"]);
        expect(harness.getState().savingMemo).toBe(false);
        expect(harness.getState().memoTitle).toBe("");
    });

    it("8. 回归守卫：launchpad-controller 严禁动态 import('siyuan') 导致 CJS 评估环境弹窗静默降级为 toast", () => {
        const src = fs.readFileSync(path.resolve(import.meta.dirname, "../../src/core/hub/launchpad-controller.ts"), "utf8");
        expect(src).not.toMatch(/import\s*\(\s*["']siyuan["']\s*\)/);
        expect(src).toMatch(/import\s+\{[^}]*\bDialog\b[^}]*\}\s+from\s+["']siyuan["']/);
    });
});
