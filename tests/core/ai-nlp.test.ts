import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { ensureHomeSharedAiRouter, parseQuickEntryWithAi, auditLifeHealthWithAi, parseSseEventStreamText } from "@/core/ai-nlp";
import { lvAi, lvLaunchpad } from "@/libs/notice";

describe("AI 全面接入与自然语言极速记账 (Epoch 7 Phase 6: ai-nlp)", () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });
    afterEach(() => {
        if (typeof globalThis.window !== "undefined") {
            delete (globalThis.window as any).LvAiRouter;
            delete (globalThis.window as any).getSharedAiRouter;
            delete (globalThis.window as any).__LV_AI_HUB__;
        }
        vi.unstubAllGlobals();
    });

    it("自然语言极速解析：规则回退兜底（离线/无Key时正常提取金额与分类）", async () => {
        const text = "下周五上午10点去车管所换驾照，费用120元";
        const result = await parseQuickEntryWithAi(text);

        expect(result.raw).toBe(text);
        expect(result.amount).toBe(120);
        expect(result.cleanTitle).toContain("换驾照");
        expect(result.isAiParsed).toBe(false);
    });

    it("单装懒挂载：可注入模块加载器且已有 getSharedAiRouter 时不再重复加载", async () => {
        const mountedRouter = { chat: vi.fn() };
        const hostWithRouter: Record<string, any> = { getSharedAiRouter: () => mountedRouter };
        const idleLoader = vi.fn();
        await expect(ensureHomeSharedAiRouter({ windowLike: hostWithRouter, loadRouterModule: idleLoader })).resolves.toBe(mountedRouter);
        expect(idleLoader).not.toHaveBeenCalled();

        const injectedRouter = { chat: vi.fn() };
        const loader = vi.fn(async () => ({ getSharedAiRouter: () => injectedRouter }));
        const emptyHost: Record<string, any> = {};
        await expect(ensureHomeSharedAiRouter({ windowLike: emptyHost, loadRouterModule: loader })).resolves.toBe(injectedRouter);
        expect(loader).toHaveBeenCalledOnce();
        // 注入只返回加载结果，不往 window 替身写全局
        expect(emptyHost.getSharedAiRouter).toBeUndefined();
    });

    it("单装懒挂载负向：模块加载失败返回 null，不抛出、不阻断思源原生回退", async () => {
        const logSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
        const result = await ensureHomeSharedAiRouter({
            windowLike: {},
            loadRouterModule: async () => { throw new Error("chunk load failed"); },
        });
        expect(result).toBeNull();
        logSpy.mockRestore();
    });

    it("自然语言极速解析：大模型成功响应时输出结构化对象 (isAiParsed = true)", async () => {
        const mockAiResponse = {
            content: JSON.stringify({
                title: "车管所换驾照",
                dueDate: "2026-11-13",
                time: "10:00",
                category: "cert",
                priority: "high",
                amount: 120,
            }),
            model: "deepseek-chat",
        };

        vi.spyOn(lvAi, "chat").mockResolvedValueOnce(mockAiResponse);

        const text = "下周五上午10点去车管所换驾照，费用120元";
        const result = await parseQuickEntryWithAi(text);

        expect(result.isAiParsed).toBe(true);
        expect(result.cleanTitle).toBe("车管所换驾照");
        expect(result.dueDate).toBe("2026-11-13");
        expect(result.category).toBe("cert");
        expect(result.priority).toBe("high");
        expect(result.amount).toBe(120);
    });

    it("证件与生活效期全局体检洞察：离线规则版报告生成", async () => {
        const mockPlugin = {
            scan: {
                reminders: [
                    { id: "r1", title: "身份证到期", moduleId: "certs", dueDate: "2026-11-05", daysLeft: 2 },
                    { id: "r2", title: "布洛芬过期", moduleId: "medicine", dueDate: "2026-11-20", daysLeft: 17 },
                    { id: "r3", title: "车险续保", moduleId: "insurance", dueDate: "2026-12-15", daysLeft: 42 },
                ],
            },
        };

        const audit = await auditLifeHealthWithAi(mockPlugin);
        expect(audit.urgentCount).toBe(1);
        expect(audit.upcomingCount).toBe(1);
        expect(audit.reportText).toContain("生活效期全局体检报告");
        expect(audit.reportText).toContain("身份证到期");
        expect(audit.reportText).toContain("布洛芬过期");
        expect(audit.isAiGenerated).toBe(false);
    });

    it("证件与生活效期全局体检洞察：大模型增强版报告生成", async () => {
        const mockPlugin = {
            scan: {
                reminders: [
                    { id: "r1", title: "护照换发", moduleId: "certs", dueDate: "2026-11-06", daysLeft: 3 },
                ],
            },
        };

        vi.spyOn(lvAi, "chat").mockResolvedValueOnce({
            content: "【AI深度效期洞察】：护照即将在3天后失效，出入境需预留6个月效期，请立即预约出入境大厅换发！",
            model: "qwen-plus",
        });

        const audit = await auditLifeHealthWithAi(mockPlugin);
        expect(audit.isAiGenerated).toBe(true);
        expect(audit.reportText).toContain("出入境需预留6个月效期");
        expect(audit.urgentCount).toBe(1);
    });

    it("小驴罗盘 executeAction 能够穿透触发并执行二级行动", async () => {
        const actionSpy = vi.fn();
        const unreg = lvLaunchpad.register({
            id: "siyuan-home-action-test",
            name: "管家",
            fullName: "小驴管家",
            svgIcon: "iconLvHome",
            actions: ["快速记录生活备忘事项", "AI生活效期智能体检"],
            onClick: () => {},
            onAction: actionSpy,
        });

        const ok = lvLaunchpad.executeAction ? lvLaunchpad.executeAction("siyuan-home-action-test", "AI生活效期智能体检") : false;
        expect(ok).toBe(true);
        expect(actionSpy).toHaveBeenCalledWith("AI生活效期智能体检");

        unreg();
    });

    it("回归（P1）：/api/ai/editor/chat 遵循 taskID/input/action 协议并正确解析 SSE 流，绝不吞原始帧", async () => {
        const rawSse = [
            "event: content",
            'data: {"token":"{\\"title\\":\\"体检换证\\","}',
            "",
            "event: content",
            'data: {"token":"\\"dueDate\\":\\"2026-12-01\\",\\"category\\":\\"cert\\",\\"priority\\":\\"high\\",\\"amount\\":150}"}',
            "",
            "event: done",
            "data: [DONE]",
            "",
        ].join("\n");

        expect(parseSseEventStreamText(rawSse)).toBe('{"title":"体检换证","dueDate":"2026-12-01","category":"cert","priority":"high","amount":150}');

        const fetchSpy = vi.fn().mockResolvedValue(
            new Response(rawSse, {
                status: 200,
                headers: { "Content-Type": "text/event-stream; charset=utf-8" },
            }),
        );
        vi.stubGlobal("fetch", fetchSpy);
        vi.stubGlobal("location", { protocol: "http:" });

        const parsed = await parseQuickEntryWithAi("下月去体检换证花150元");
        expect(fetchSpy).toHaveBeenCalledOnce();
        const [, init] = fetchSpy.mock.calls[0];
        const reqBody = JSON.parse(String(init.body));
        expect(reqBody).toHaveProperty("taskID");
        expect(reqBody).toHaveProperty("input");
        expect(reqBody.action).toBe("chat");
        expect(reqBody).not.toHaveProperty("stream");
        expect(parsed.isAiParsed).toBe(true);
        expect(parsed.cleanTitle).toBe("体检换证");
        expect(parsed.amount).toBe(150);
    });

    it("回归（P1）：优先走 getSharedAiRouter()（LvAiRouter 是类，实例才带 chat），且离线规则版体检报告写入日记绝不伪标 custom-sy-ai-source=editor", async () => {
        const routerSpy = vi.fn().mockResolvedValue({
            ok: true,
            content: JSON.stringify({ title: "路由测试", dueDate: "2026-12-02", category: "general", priority: "low", amount: null }),
        });
        const getSharedAiRouter = vi.fn(() => ({ chat: routerSpy }));
        vi.stubGlobal("window", { getSharedAiRouter });

        const res = await parseQuickEntryWithAi("路由测试");
        expect(getSharedAiRouter).toHaveBeenCalled();
        expect(routerSpy).toHaveBeenCalledOnce();
        expect(routerSpy.mock.calls[0][0].source).toBe("siyuan-home");
        expect(res.isAiParsed).toBe(true);
        expect(res.cleanTitle).toBe("路由测试");

        // 检查 launchpad-controller.ts 中离线报告不再无条件写入 custom-sy-ai-source: "editor"
        const fs = await import("node:fs");
        const path = await import("node:path");
        const ctrlSrc = fs.readFileSync(path.resolve(__dirname, "../../src/core/hub/launchpad-controller.ts"), "utf8");
        expect(ctrlSrc).toContain('audit.isAiGenerated');
        expect(ctrlSrc).toContain('"custom-lv-ai-source": "offline-rule"');
    });

    it("修复回归：window.LvAiRouter（类静态）不再被误判为可用路由，无路由时回落思源原生 SSE", async () => {
        const fetchSpy = vi.fn().mockResolvedValue({
            ok: true,
            headers: { get: () => "text/event-stream" },
            body: {
                getReader: () => {
                    let done = false;
                    return {
                        read: async () => {
                            if (done) return { done: true, value: undefined };
                            done = true;
                            const chunk = `event: content\ndata: ${JSON.stringify({ token: JSON.stringify({ title: "SSE测试", dueDate: "2026-12-03", category: "general", priority: "low", amount: null }) })}\n\n`;
                            return { done: false, value: new TextEncoder().encode(chunk) };
                        },
                    };
                },
            },
        });
        vi.stubGlobal("window", { LvAiRouter: { chat: vi.fn() } });
        vi.stubGlobal("fetch", fetchSpy);
        vi.stubGlobal("location", { protocol: "http:" });

        const res = await parseQuickEntryWithAi("SSE测试");
        expect(fetchSpy).toHaveBeenCalled();
        expect(String(fetchSpy.mock.calls[0][0])).toBe("/api/ai/editor/chat");
        expect(res.isAiParsed).toBe(true);
    });

    it("修复回归：__LV_AI_HUB__ 不被调用（其 runTask 只吃 focusBlockContent，会丢 system prompt）", async () => {
        const hubRunTask = vi.fn().mockResolvedValue({ blocks: [{ type: "markdown", text: '{"title":"HUB"}' }] });
        const fetchSpy = vi.fn().mockResolvedValue(
            new Response('event: content\ndata: {"token":"{\\"title\\":\\"SSE2\\",\\"category\\":\\"general\\"}"}\n\nevent: done\ndata: [DONE]\n\n', {
                status: 200,
                headers: { "Content-Type": "text/event-stream; charset=utf-8" },
            }),
        );
        vi.stubGlobal("window", { __LV_AI_HUB__: { runTask: hubRunTask } });
        vi.stubGlobal("fetch", fetchSpy);
        vi.stubGlobal("location", { protocol: "http:" });

        const res = await parseQuickEntryWithAi("HUB测试");
        expect(hubRunTask).not.toHaveBeenCalled();
        expect(String(fetchSpy.mock.calls[0][0])).toBe("/api/ai/editor/chat");
        expect(res.cleanTitle).toBe("SSE2");
    });

    it("修复回归：SSE chat 默认/显式超时会 abort 底层 fetch 并有界回退", async () => {
        let aborted = false;
        let capturedSignal: AbortSignal | undefined;
        const fetchSpy = vi.fn((_url: string, init?: RequestInit) => {
            capturedSignal = init?.signal ?? undefined;
            return new Promise((_resolve, reject) => {
                init?.signal?.addEventListener("abort", () => {
                    aborted = true;
                    reject(Object.assign(new Error("aborted"), { name: "AbortError" }));
                });
            });
        });
        vi.spyOn(lvAi, "chat").mockResolvedValueOnce({ content: "" } as any);
        vi.stubGlobal("window", { LvAiRouter: { chat: vi.fn() } });
        vi.stubGlobal("fetch", fetchSpy);
        vi.stubGlobal("location", { protocol: "http:" });

        const started = Date.now();
        const res = await parseQuickEntryWithAi("SSE超时测试", { timeoutMs: 20 });
        expect(fetchSpy).toHaveBeenCalled();
        expect(capturedSignal).toBeInstanceOf(AbortSignal);
        expect(aborted).toBe(true);
        expect(Date.now() - started).toBeLessThan(1000);
        expect(res.isAiParsed).toBe(false);
        expect(res.cleanTitle).toBeTruthy();
    });
});
