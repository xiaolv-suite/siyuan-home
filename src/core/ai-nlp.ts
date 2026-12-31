/**
 * 小驴管家 · AI 自然语言解析与效期全局体检引擎 (Epoch 7 Phase 6)
 * 基于全生态统一 AI 网关 (lvAi)，支持免 Key 共享、自动并发限流与离线规则降级
 */
import { lvAi } from "@/libs/notice";
import {
    assertLvAiChannelAllowed,
    getLvEcosystemToggles,
    LvAiPolicyBlockedError,
    resolveLvAiDestinationLabel,
} from "@/libs/lv-notice-kit";
import type { LvAiDestinationInfo } from "@/libs/lv-ai-gate";
import { parseQuickAdd, type QuickAddResult } from "./quick-add";
import { localDateKey } from "./hub/rule";
import { privacySafeReminderTitle } from "./health-privacy";
import type { Reminder } from "@/types";

export { LvAiPolicyBlockedError };

export function resolveHomeAiDestinationInfo(): LvAiDestinationInfo {
    const toggles = getLvEcosystemToggles();
    const cfg = lvAi.getConfig?.() as { endpoint?: string; apiKey?: string; hasSecret?: boolean; publicFreeEnabled?: boolean } | null;
    if (toggles.aiSiyuanOnly === true) {
        return resolveLvAiDestinationLabel({ channel: "siyuan", endpoint: "/api/ai/editor/chat" });
    }
    if (cfg?.endpoint || cfg?.apiKey || cfg?.hasSecret) {
        return resolveLvAiDestinationLabel({
            channel: "user_custom",
            endpoint: cfg.endpoint || "https://api.deepseek.com/v1",
        });
    }
    if (cfg?.publicFreeEnabled) {
        return resolveLvAiDestinationLabel({ channel: "public_free" });
    }
    return resolveLvAiDestinationLabel({ channel: "siyuan", endpoint: "/api/ai/editor/chat" });
}

export function assertHomeAiChannelAllowed(ctx?: {
    channel?: string;
    endpoint?: string;
    url?: string;
    usesSharedKey?: boolean;
    expectedOrigin?: string;
}): LvAiDestinationInfo & { pluginId: string } {
    return assertLvAiChannelAllowed({
        source: "siyuan-home",
        pluginId: "siyuan-home",
        ...ctx,
    });
}

export function parseSseEventStreamText(raw: string): string {
    if (!raw || typeof raw !== "string") return "";
    const lines = raw.split(/\r?\n/);
    let currentEvent = "";
    let out = "";
    let hasSseFrame = false;
    for (const lineRaw of lines) {
        const line = lineRaw.trim();
        if (!line) {
            currentEvent = "";
            continue;
        }
        if (line.startsWith("event:")) {
            hasSseFrame = true;
            currentEvent = line.slice(6).trim();
            continue;
        }
        if (line.startsWith("data:")) {
            hasSseFrame = true;
            const payload = line.slice(5).trim();
            if (!payload || payload === "[DONE]") continue;
            if (currentEvent === "error") return "";
            try {
                const obj = JSON.parse(payload);
                if (!currentEvent || currentEvent === "content" || currentEvent === "message") {
                    const token =
                        obj?.token ??
                        obj?.delta?.content ??
                        obj?.choices?.[0]?.delta?.content ??
                        obj?.content ??
                        "";
                    if (typeof token === "string") out += token;
                }
            } catch {
                if (!currentEvent || currentEvent === "content" || currentEvent === "message") {
                    out += payload;
                }
            }
        }
    }
    return hasSseFrame ? out.trim() : "";
}

async function readSseResponseBody(res: Response): Promise<string> {
    if (res.body && typeof (res.body as ReadableStream<Uint8Array>).getReader === "function") {
        const reader = res.body.getReader();
        const decoder = new TextDecoder("utf-8");
        let buf = "";
        let currentEvent = "";
        let out = "";
        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += decoder.decode(value, { stream: true });
            const lines = buf.split(/\r?\n/);
            buf = lines.pop() || "";
            for (const raw of lines) {
                const line = raw.trim();
                if (!line) {
                    currentEvent = "";
                    continue;
                }
                if (line.startsWith("event:")) {
                    currentEvent = line.slice(6).trim();
                } else if (line.startsWith("data:")) {
                    const payload = line.slice(5).trim();
                    if (!payload || payload === "[DONE]") continue;
                    if (currentEvent === "error") return "";
                    try {
                        const obj = JSON.parse(payload);
                        if (!currentEvent || currentEvent === "content" || currentEvent === "message") {
                            const token =
                                obj?.token ??
                                obj?.delta?.content ??
                                obj?.choices?.[0]?.delta?.content ??
                                obj?.content ??
                                "";
                            if (typeof token === "string") out += token;
                        }
                    } catch {
                        if (!currentEvent || currentEvent === "content" || currentEvent === "message") {
                            out += payload;
                        }
                    }
                }
            }
        }
        if (buf.trim()) {
            const tail = parseSseEventStreamText(`${currentEvent ? `event: ${currentEvent}\n` : ""}${buf}`);
            if (tail) out += tail;
        }
        return out.trim();
    }
    if (typeof (res as { text?: () => Promise<string> }).text === "function") {
        const text = await res.text();
        return parseSseEventStreamText(text);
    }
    return "";
}

function isPolicyBlockedError(err: unknown): err is LvAiPolicyBlockedError {
    return Boolean(
        err instanceof LvAiPolicyBlockedError ||
            (err && typeof err === "object" && (err as { name?: string }).name === "LvAiPolicyBlockedError"),
    );
}

/** 共享 AI 路由实例的最小调用面（window.getSharedAiRouter() 的返回值）。 */
export interface HomeSharedAiRouterLike {
    chat?: (...args: any[]) => Promise<any>;
    describeRoute?: (...args: any[]) => any;
    getConfig?: () => any;
}

export interface EnsureHomeSharedAiRouterOptions {
    /** 注入 window 替身（单测）；缺省读取真实 window。 */
    windowLike?: Record<string, any> | null;
    /** 注入路由模块加载器（单测）；缺省动态 import("@/libs/lv-ai-router")。 */
    loadRouterModule?: () => Promise<any>;
}

function readHomeSharedAiRouter(host: Record<string, any> | null | undefined): HomeSharedAiRouterLike | null {
    if (!host || typeof host.getSharedAiRouter !== "function") return null;
    try {
        const router = host.getSharedAiRouter();
        return router && typeof router.chat === "function" ? (router as HomeSharedAiRouterLike) : null;
    } catch {
        return null;
    }
}

let defaultRouterLoader: Promise<HomeSharedAiRouterLike | null> | null = null;

/**
 * 单装管家兜底：本插件未安装带 lv-ai-router 的兄弟插件时，按需动态 import 共享路由，
 * 让 window.getSharedAiRouter() 自动挂载，随后统一走 5 级 AI 路由。
 *
 * 约束：
 * - 严禁在 onload 首屏静态 import（由 index.ts 的 45s 静默 warmup 异步预热）；
 * - 可注入 window / 模块加载器，单测零网络、零全局副作用；
 * - 任何失败都返回 null，不阻断调用方回退到 lvAi / 思源原生端点。
 */
export async function ensureHomeSharedAiRouter(
    options?: EnsureHomeSharedAiRouterOptions,
): Promise<HomeSharedAiRouterLike | null> {
    const host = options?.windowLike !== undefined
        ? options.windowLike
        : (typeof window !== "undefined" ? (window as any) : null);
    if (!host) return null;

    const mounted = readHomeSharedAiRouter(host);
    if (mounted) return mounted;

    // 单测 / 非浏览器环境（无 document/location）不做动态 import，避免把路由模块带进 node 测试；
    // 需要模拟加载时显式注入 loadRouterModule。
    if (!options?.loadRouterModule && (typeof document === "undefined" || typeof location === "undefined")) {
        return null;
    }

    try {
        const module = options?.loadRouterModule
            ? await options.loadRouterModule()
            : await (defaultRouterLoader ??= import("@/libs/lv-ai-router")
                  .then(() => readHomeSharedAiRouter(host))
                  .catch(() => null)
                  .then((router) => {
                      if (!router) defaultRouterLoader = null;
                      return router;
                  }));
        const fromModule = module && typeof module.getSharedAiRouter === "function"
            ? module.getSharedAiRouter()
            : module;
        if (fromModule && typeof fromModule.chat === "function") return fromModule as HomeSharedAiRouterLike;
        return readHomeSharedAiRouter(host);
    } catch {
        return null;
    }
}

export const HOME_AI_SSE_TIMEOUT_MS = 60_000;

async function requestSseEditorChat(
    messages: Array<{ role: string; content: string }>,
    options?: { temperature?: number; signal?: AbortSignal; taskType?: string; timeoutMs?: number },
): Promise<string | null> {
    const externalSignal = options?.signal;
    const controller = typeof AbortController === "function" ? new AbortController() : null;
    const onExternalAbort = () => controller?.abort();
    if (controller && externalSignal) {
        if (externalSignal.aborted) controller.abort();
        else externalSignal.addEventListener("abort", onExternalAbort, {once: true});
    }
    const timeoutMs = options?.timeoutMs ?? HOME_AI_SSE_TIMEOUT_MS;
    let timeoutTimer: ReturnType<typeof setTimeout> | undefined;
    if (controller && timeoutMs > 0) {
        timeoutTimer = setTimeout(() => controller.abort(), timeoutMs);
    }
    const signal = controller?.signal ?? externalSignal;
    const toggles = getLvEcosystemToggles();
    try {
        const w = (typeof window !== "undefined" ? window : null) as Record<string, any> | null;
        // 共享路由实例：window.getSharedAiRouter()（LvAiRouter 是类，类上没有 chat；__LV_AI_ROUTER__ 无人赋值）。
        // 单装管家时按需动态 import 共享路由，挂载失败不阻断下面的思源原生 SSE 回退。
        const router = w ? await ensureHomeSharedAiRouter({ windowLike: w }) : null;
        if (router && typeof router.chat === "function") {
            const outcome = await router.chat({
                source: "siyuan-home",
                messages,
                taskType: options?.taskType ?? "extract",
                temperature: options?.temperature,
                preferredProvider: toggles.aiSiyuanOnly ? "siyuan" : undefined,
                signal,
            });
            if (outcome?.ok && typeof outcome.content === "string" && outcome.content.trim()) {
                if (outcome.provider && outcome.provider !== "siyuan" && outcome.provider !== "rule_fallback") {
                    assertHomeAiChannelAllowed({ channel: outcome.provider });
                }
                return outcome.content.trim();
            }
            if (outcome?.blockedCode === "ai_siyuan_only" || outcome?.blockedCode === "ai_shared_key_denied") {
                throw new LvAiPolicyBlockedError(outcome.blockedCode, "siyuan-home", outcome.provider || "user_custom");
            }
        }
        // 注：曾尝试 __LV_AI_HUB__.runTask，但其只会把 context.focusBlockContent 当输入，
        // 会丢掉 system prompt（本函数的 messages 结构），因此直接走下面保留 messages 的思源原生 SSE 端点。
        // 思源 v3.8.12 原生 SSE AI 端点（使用标准 taskID/ids/history/input/action 协议并逐帧解析 SSE）
        if (typeof fetch === "function" && typeof location !== "undefined" && location.protocol?.startsWith("http")) {
            assertHomeAiChannelAllowed({ channel: "siyuan", endpoint: "/api/ai/editor/chat" });
            const systemParts = messages.filter((m) => m.role === "system").map((m) => m.content.trim()).filter(Boolean);
            const nonSystem = messages.filter((m) => m.role !== "system");
            const lastMsg = nonSystem[nonSystem.length - 1]?.content ?? "";
            const input = systemParts.length > 0 ? `${systemParts.join("\n")}\n\n${lastMsg}` : lastMsg;
            const history = nonSystem.slice(0, -1).map((m) => ({
                type: m.role === "assistant" ? "ai" : "user",
                content: m.content,
            }));
            const res = await fetch("/api/ai/editor/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "text/event-stream" },
                body: JSON.stringify({
                    taskID: `lv-home-${Date.now()}`,
                    ids: [],
                    history,
                    input,
                    action: "chat",
                }),
                signal,
            });
            if (res.ok) {
                const ct = (res.headers?.get?.("content-type") || "").toLowerCase();
                if (ct.includes("text/event-stream")) {
                    const sseOut = await readSseResponseBody(res);
                    if (sseOut) return sseOut;
                } else if (ct.includes("application/json")) {
                    const j = await res.json();
                    if (j?.code === undefined || j.code === 0) {
                        const text =
                            j?.data?.content ??
                            (typeof j?.data === "string" ? j.data : undefined) ??
                            j?.content ??
                            j?.choices?.[0]?.message?.content;
                        if (typeof text === "string" && text.trim()) return text.trim();
                    }
                } else {
                    const text = await res.text();
                    if (!text || text.startsWith("<!DOCTYPE") || text.startsWith("<html")) return null;
                    const parsedSse = parseSseEventStreamText(text);
                    if (parsedSse) return parsedSse;
                    try {
                        const j = JSON.parse(text);
                        if (j?.code === undefined || j.code === 0) {
                            const jt = j?.data?.content ?? (typeof j?.data === "string" ? j.data : undefined) ?? j?.content;
                            if (typeof jt === "string" && jt.trim()) return jt.trim();
                        }
                        return null;
                    } catch {
                        if (text.trim()) return text.trim();
                    }
                }
            }
        }
    } catch (err) {
        if (isPolicyBlockedError(err)) throw err;
        /* fallback to lvAi.chat / local rule */
    } finally {
        if (timeoutTimer) clearTimeout(timeoutTimer);
        if (externalSignal) externalSignal.removeEventListener?.("abort", onExternalAbort);
    }
    return null;
}

export async function runUnifiedAiPrompt(
    messages: Array<{ role: "system" | "user" | "assistant"; content: string }>,
    options?: { temperature?: number; signal?: AbortSignal; taskType?: string; timeoutMs?: number },
): Promise<{ content: string } | null> {
    const sseText = await requestSseEditorChat(messages, options);
    if (sseText) return { content: sseText };
    const cfg = lvAi.getConfig?.() as { endpoint?: string; apiKey?: string } | null;
    const rawEndpoint = cfg?.endpoint || "https://api.deepseek.com/v1";
    const usesSharedKey = !(cfg?.apiKey && cfg.apiKey.trim());
    assertHomeAiChannelAllowed({
        channel: "user_custom",
        endpoint: rawEndpoint,
        usesSharedKey,
    });
    const response = await lvAi.chat({
        source: "siyuan-home",
        messages,
        temperature: options?.temperature ?? 0.2,
        priority: "high",
        signal: options?.signal,
    });
    return response?.content ? { content: response.content } : null;
}

export interface ParsedAiQuickEntry extends QuickAddResult {
    /** 是否成功由大语言模型增强解析（false 为本地规则引擎回退） */
    isAiParsed: boolean;
    /** 是否触发全生态 AI 隐私闸门拦截（仅思源 AI 或未授权共享 Key） */
    policyBlocked?: boolean;
    /** 目标通道人类可读标签 */
    destinationLabel?: string;
}

export interface LifeHealthAuditResult {
    /** 结构化 Markdown 洞察体检报告 */
    reportText: string;
    /** 是否由 AI 深度洞察生成 */
    isAiGenerated: boolean;
    /** 逾期/高危项数量 */
    urgentCount: number;
    /** 30天内到期项数量 */
    upcomingCount: number;
    /** 扫描日期 */
    auditDate: string;
    /** 是否触发全生态 AI 隐私闸门拦截 */
    policyBlocked?: boolean;
    /** 目标通道人类可读标签 */
    destinationLabel?: string;
}

/**
 * 自然语言极速记账与备忘解析器 (NLP Quick Parser)
 * 接收一句话自然语言输入，优先通过 lvAi.chat 提取事项名、到期时间、分类、金额；
 * 若未配置大模型或调用超时，平滑回退至本地 QuickAdd 规则引擎。
 */
export async function parseQuickEntryWithAi(
    input: string,
    options?: { signal?: AbortSignal; now?: Date; throwOnPolicyBlock?: boolean; timeoutMs?: number }
): Promise<ParsedAiQuickEntry> {
    const raw = String(input ?? "").trim();
    if (!raw) {
        return {
            cleanTitle: "",
            raw: "",
            isAiParsed: false,
        };
    }

    const now = options?.now ?? new Date();
    const todayISO = localDateKey(now);

    // 先做一次本地基础解析作为保底
    const fallback = parseQuickAdd(raw, now);
    if (options?.signal?.aborted) {
        return {
            ...fallback,
            isAiParsed: false,
        };
    }

    const destLabel = resolveHomeAiDestinationInfo().label;
    let policyBlocked = false;
    try {
        const systemPrompt = `你是一个家庭生活管家 AI 助理。请从用户的日常一句话输入中，提取结构化生活备忘或记账数据。
请必须且仅输出一个合法的 JSON 对象，不要包含 markdown 标记代码块（禁止出现 \`\`\`json 等标记），不要输出任何解释说明。
JSON 字段规范：
{
  "title": "事项名称或备忘核心内容（简练准确，剥离时间/金额修饰词）",
  "dueDate": "YYYY-MM-DD 格式的目标日期，基于当前基准日期推算",
  "time": "HH:mm 格式时间（可选，如 10:00）",
  "category": "task | shopping | finance | cert | medicine | car | general",
  "priority": "high | medium | low",
  "amount": 数字金额（仅纯数字，如 120，无金额填 null）
}
当前基准日期为：${todayISO}。输入语句："${raw}"`;

        const response = await runUnifiedAiPrompt(
            [
                { role: "system", content: systemPrompt },
                { role: "user", content: raw },
            ],
            { temperature: 0.2, signal: options?.signal, timeoutMs: options?.timeoutMs },
        );

        const content = response?.content ? response.content.trim() : "";
        const jsonMatch = content.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            const title = typeof parsed.title === "string" && parsed.title.trim()
                ? parsed.title.trim()
                : fallback.cleanTitle || raw;

            let dueDate = typeof parsed.dueDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(parsed.dueDate)
                ? parsed.dueDate
                : fallback.dueDate;

            let priority = parsed.priority === "high" || parsed.priority === "medium" || parsed.priority === "low"
                ? parsed.priority
                : fallback.priority;

            const category = typeof parsed.category === "string" ? parsed.category : fallback.category;
            const amount = typeof parsed.amount === "number" && Number.isFinite(parsed.amount)
                ? parsed.amount
                : fallback.amount;

            return {
                cleanTitle: title,
                raw,
                dueDate,
                priority,
                category,
                amount,
                cycle: fallback.cycle,
                cycleToken: fallback.cycleToken,
                recurrenceAnchor: fallback.recurrenceAnchor,
                isAiParsed: true,
                destinationLabel: destLabel,
            };
        }
    } catch (err) {
        if (isPolicyBlockedError(err)) {
            if (options?.throwOnPolicyBlock) throw err;
            policyBlocked = true;
        }
        /* 网络未通或未配 Key 时平滑回退 */
    }

    return {
        ...fallback,
        isAiParsed: false,
        ...(policyBlocked ? { policyBlocked: true, destinationLabel: resolveLvAiDestinationLabel({ channel: "rule_fallback" }).label } : {}),
    };
}

/**
 * 证件与生活效期全局体检洞察 (Life Health Audit)
 * 对证件、药品、保单效期进行全局智能分析，输出换发与续费预警
 */
export async function auditLifeHealthWithAi(
    plugin: any,
    options?: { signal?: AbortSignal; now?: Date; throwOnPolicyBlock?: boolean }
): Promise<LifeHealthAuditResult> {
    const now = options?.now ?? new Date();
    const todayISO = localDateKey(now);

    const reminders: Reminder[] = plugin?.scan?.reminders ?? [];
    const urgentItems = reminders.filter((r) => r.daysLeft <= 7);
    const upcomingItems = reminders.filter((r) => r.daysLeft > 7 && r.daysLeft <= 30);
    const plannedItems = reminders.filter((r) => r.daysLeft > 30 && r.daysLeft <= 90);

    const urgentCount = urgentItems.length;
    const upcomingCount = upcomingItems.length;

    const safeT = (k: string) => plugin?.i18nText?.(k) ?? k;
    // 汇总体检数据摘要（发往 AI 的提示词 payload：健康/育儿标题脱敏）
    const summary = {
        today: todayISO,
        urgentList: urgentItems.slice(0, 15).map((r) => ({
            title: privacySafeReminderTitle(r, safeT),
            module: r.moduleId,
            dueDate: r.dueDate,
            daysLeft: r.daysLeft,
        })),
        upcomingList: upcomingItems.slice(0, 15).map((r) => ({
            title: privacySafeReminderTitle(r, safeT),
            module: r.moduleId,
            dueDate: r.dueDate,
            daysLeft: r.daysLeft,
        })),
        plannedCount: plannedItems.length,
        totalTracked: reminders.length,
    };

    const destLabel = resolveHomeAiDestinationInfo().label;
    let policyBlocked = false;
    try {
        if (options?.signal?.aborted) {
            throw new DOMException("Aborted", "AbortError");
        }
        const systemPrompt = `你是一位严谨专业、贴心细致的家庭生活与效期健康顾问。
基于家庭证件、药品、保单与生活待办的效期清单，生成一份高信噪比的【小驴管家 · 生活效期全局体检洞察报告】。
请采用 Markdown 格式，包含：
1. 🚨 高危与即将到期项（包含换证/续费/补药时限预警）
2. ⚠️ 30天内近期关注规划
3. 💡 专业办事与保障避坑建议（如护照出入境建议6个月以上有效期、提前续保优惠等）
字数控制在 280 字以内，语气亲切务实，条理清晰。`;

        const res = await runUnifiedAiPrompt(
            [
                { role: "system", content: systemPrompt },
                { role: "user", content: JSON.stringify(summary) },
            ],
            { temperature: 0.3, signal: options?.signal },
        );

        if (res?.content && res.content.trim()) {
            return {
                reportText: res.content.trim(),
                isAiGenerated: true,
                urgentCount,
                upcomingCount,
                auditDate: todayISO,
                destinationLabel: destLabel,
            };
        }
    } catch (err) {
        if (isPolicyBlockedError(err)) {
            if (options?.throwOnPolicyBlock) throw err;
            policyBlocked = true;
        }
        /* 离线回退 */
    }

    // 本地规则离线生成体检洞察报告
    const lines: string[] = [
        `### 🐴 小驴管家 · 生活效期全局体检报告（离线规则版）`,
        `> 体检日期：${todayISO} · 追踪事项共 ${reminders.length} 项`,
        "",
    ];

    if (urgentCount > 0) {
        lines.push(`#### 🚨 高危与即将到期项（共 ${urgentCount} 项）`);
        urgentItems.slice(0, 8).forEach((item) => {
            const statusText = item.daysLeft <= 0 ? "已逾期" : `剩余 ${item.daysLeft} 天`;
            lines.push(`- **[${item.moduleId}]** ${privacySafeReminderTitle(item, safeT)} — *${statusText}*（到期日: ${item.dueDate}）`);
        });
        lines.push("");
    } else {
        lines.push(`- ✅ **当前暂无紧急临期事项**，所有证件与重点生活合约均在有效期内。`);
        lines.push("");
    }

    if (upcomingCount > 0) {
        lines.push(`#### ⚠️ 30天内近期关注（共 ${upcomingCount} 项）`);
        upcomingItems.slice(0, 8).forEach((item) => {
            lines.push(`- **[${item.moduleId}]** ${privacySafeReminderTitle(item, safeT)} — 剩余 ${item.daysLeft} 天（${item.dueDate}）`);
        });
        lines.push("");
    }

    lines.push(`#### 💡 管家办事与保障避坑建议`);
    lines.push(`- 🪪 **证件换发**：出入境证件（护照/港澳通行证）建议预留 6 个月以上效期，以免影响国际航班与签注；`);
    lines.push(`- 💊 **家庭常备药**：建议每季度清理过期药品，慢性病常备药请至少提前 2 周补齐；`);
    lines.push(`- 🛡️ **车辆与保障**：车险到期前 30 天内续保可享最优无赔款优待系数与续保礼遇。`);

    return {
        reportText: lines.join("\n"),
        isAiGenerated: false,
        urgentCount,
        upcomingCount,
        auditDate: todayISO,
        ...(policyBlocked ? { policyBlocked: true, destinationLabel: resolveLvAiDestinationLabel({ channel: "rule_fallback" }).label } : {}),
    };
}
