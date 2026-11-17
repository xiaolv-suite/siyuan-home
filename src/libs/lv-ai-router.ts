/**
 * 小驴全生态 AI 智能调度中枢 · 标准核心套件 (Lv Ecosystem AI Router Kit)
 * Epoch 8 Standard · Protocol v1.2.0 (Phase 3: 5-Tier Adaptive AI Router)
 *
 * 核心设计哲学：
 * 1. 五级自适应瀑布降级（思源智能体 -> 用户Key -> 本地Ollama -> 免密公用池 -> 本地规则兜底）；
 * 2. 纯本地 PII 隐私脱敏护盾：外发前在纯本地抹除身份证、手机号、密码、Key 等敏感数据；
 * 3. LRU 内存响应缓存：相同输入 30 分钟内 0ms 瞬间命中返回；
 * 4. 健壮 JSON 容错解析：自动清洗 Markdown 代码块及尾随逗号；
 * 5. 跨端统一异常与全生命周期降级追踪 (fallbackHistory)；
 * 6. 零外部 npm 依赖：单个独立 .ts 文件，复制即可在任何小驴插件内使用。
 */

/* ========================================================================= */
/* 1. 类型契约定义 (Type Contracts)                                          */
/* ========================================================================= */

export type AiProviderType =
    | "siyuan"          // 思源内核已配置智能体 (/api/ai/chat)
    | "user_custom"     // 用户在插件设置中自配的 OpenAI 格式 API Key
    | "ollama"          // 本机已运行的 Ollama (http://127.0.0.1:11434)
    | "public_free"     // 公开免费通道 (如 Pollinations.ai / 小驴官方免密公用池)
    | "rule_fallback";  // 本地轻量规则与启发式离线兜底

export type AiTaskType =
    | "chat"            // 通用问答与对话
    | "question_gen"    // 闪卡/试题拟题
    | "extract"         // 实体与参数提取（如打卡意图、证照字段）
    | "summary"         // 长文摘要与大纲提炼
    | "format"          // 排版与文本清洗
    | "socratic";       // 苏格拉底启发式答疑

export interface AiChatMessage {
    role: "system" | "user" | "assistant";
    content: string;
}

export interface AiChatPayload {
    messages: AiChatMessage[];
    temperature?: number;
    maxTokens?: number;
    stream?: boolean;
    onChunk?: (chunk: string) => void;
    timeoutMs?: number;
    taskType?: AiTaskType;
    /** 用户或调用方指定首选通道（可选，若不指定则自动按最优层级瀑布降级） */
    preferredProvider?: AiProviderType;
}

export interface AiChatResult {
    ok: boolean;
    content: string;
    provider: AiProviderType;
    model: string;
    latencyMs: number;
    error?: string;
    /** 是否经历了降级重试及详细链路日志 */
    fallbackHistory?: Array<{ provider: AiProviderType; error: string; latencyMs: number }>;
}

export interface UserCustomConfig {
    enabled?: boolean;
    baseUrl?: string;    // 如 "https://api.siliconflow.cn/v1" 或 "https://api.deepseek.com/v1"
    apiKey?: string;
    model?: string;      // 如 "Qwen/Qwen2.5-7B-Instruct" 或 "deepseek-chat"
}

export interface OllamaConfig {
    enabled?: boolean;
    baseUrl?: string;    // 默认 "http://127.0.0.1:11434"
    model?: string;      // 默认自动嗅探已安装的模型（如 qwen2.5:7b / llama3）
}

export interface PublicFreeConfig {
    enabled?: boolean;
    endpoint?: string;   // 默认 "https://text.pollinations.ai/"
    fallbackModel?: string;
}

export interface AiRouterConfig {
    /** 是否启用思源内核智能体探测（默认 true） */
    enableSiyuan?: boolean;
    /** 用户自填配置 */
    userCustom?: UserCustomConfig;
    /** 本地 Ollama 配置 */
    ollama?: OllamaConfig;
    /** 公开免费通道配置 */
    publicFree?: PublicFreeConfig;
    /** 是否启用离线规则兜底（默认 true，确保系统永不白屏报错） */
    enableRuleFallback?: boolean;
    /** 单级超时时间（毫秒，默认 12000） */
    defaultTimeoutMs?: number;
    /** 整体多级瀑布总超时时间（毫秒，默认 25000） */
    maxTotalTimeoutMs?: number;
}

/* ========================================================================= */
/* 2. 隐私脱敏护盾 (Local PII Sanitizer)                                     */
/* ========================================================================= */

export interface PiiMaskOptions {
    maskIdCard?: boolean;
    maskPhone?: boolean;
    maskEmail?: boolean;
    maskKeys?: boolean;
    maskBankCard?: boolean;
}

const DEFAULT_PII_OPTIONS: PiiMaskOptions = {
    maskIdCard: true,
    maskPhone: true,
    maskEmail: true,
    maskKeys: true,
    maskBankCard: true,
};

/**
 * 脱敏单段文本中的 PII 敏感信息（纯本地运行，不产生任何外发请求）
 */
export function maskPiiText(text: string, options: PiiMaskOptions = DEFAULT_PII_OPTIONS): string {
    if (!text || typeof text !== "string") return text;
    let out = text;

    // 1. 密钥与 Token (sk-... 或 ghp_... 或 Bearer ...)
    if (options.maskKeys) {
        out = out.replace(/\b(sk-[a-zA-Z0-9_-]{20,}|ghp_[a-zA-Z0-9]{30,}|Bearer\s+[a-zA-Z0-9._-]{20,})\b/g, "[KEY_REDACTED]");
    }

    // 2. 中国大陆 18 位身份证号码
    if (options.maskIdCard) {
        out = out.replace(/\b([1-9]\d{5})(?:18|19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(\d{3}[\dXx])\b/g, "$1********$2");
    }

    // 3. 手机号码 (11 位)
    if (options.maskPhone) {
        out = out.replace(/(?<!\d)(1[3-9]\d)(\d{4})(\d{4})(?!\d)/g, "$1****$3");
    }

    // 4. 银行卡号 (16-19 位)
    if (options.maskBankCard) {
        out = out.replace(/(?<!\d)([4-6]\d{3})\s?(\d{4})\s?(\d{4})\s?(\d{4,7})(?!\d)/g, "$1 **** **** [BANK_CARD]");
    }

    // 5. 电子邮箱
    if (options.maskEmail) {
        out = out.replace(/\b([a-zA-Z0-9_.+-])[a-zA-Z0-9_.+-]*@([a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)\b/g, "$1***@$2");
    }

    return out;
}

/**
 * 对完整消息数组批量脱敏
 */
export function sanitizeMessages<T extends { role: string; content: string }>(
    messages: readonly T[],
    options: PiiMaskOptions = DEFAULT_PII_OPTIONS
): T[] {
    return messages.map((m) => ({
        ...m,
        content: maskPiiText(m.content, options),
    }));
}

/* ========================================================================= */
/* 3. 健壮 JSON 容错提取与解析器 (Robust JSON Cleaner)                        */
/* ========================================================================= */

/**
 * 从大模型可能带有 Markdown 代码块、前后说明文字或尾随逗号的原始响应中提取合规 JSON
 */
export function cleanAndParseJson<T = any>(rawText: string, fallback?: T): T {
    if (!rawText || typeof rawText !== "string") {
        if (fallback !== undefined) return fallback;
        throw new Error("JSON 输入为空");
    }

    let text = rawText.trim();

    // 1. 优先尝试直接原生解析
    try {
        return JSON.parse(text) as T;
    } catch { /* soft */ }

    // 2. 剥离 Markdown 代码块（如 ```json ... ``` 或 ``` ... ```）
    const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
    if (codeBlockMatch && codeBlockMatch[1]) {
        text = codeBlockMatch[1].trim();
        try {
            return JSON.parse(text) as T;
        } catch { /* soft */ }
    }

    // 3. 正则捕获最外层的 JSON 对象 {...} 或数组 [...]
    const objMatch = text.match(/(\{[\s\S]*\}|\[[\s\S]*\])/);
    if (objMatch && objMatch[1]) {
        text = objMatch[1].trim();
        try {
            return JSON.parse(text) as T;
        } catch {
            // 4. 修复对象或数组末尾尾随逗号 (Trailing comma fix)
            const noTrailingComma = text.replace(/,\s*([\]}])/g, "$1");
            try {
                return JSON.parse(noTrailingComma) as T;
            } catch { /* soft */ }
        }
    }

    if (fallback !== undefined) {
        return fallback;
    }

    throw new Error(`无法从大模型响应中解析合规 JSON: ${rawText.slice(0, 120)}...`);
}

/* ========================================================================= */
/* 4. LRU 内存响应缓存 (In-Memory Response Cache)                            */
/* ========================================================================= */

export interface CacheEntry {
    result: AiChatResult;
    expiresAt: number;
}

export class AiResponseCache {
    private maxEntries: number;
    private defaultTtlMs: number;
    private cache: Map<string, CacheEntry> = new Map();

    constructor(maxEntries = 200, defaultTtlMs = 1000 * 60 * 30) { // 默认 30 分钟缓存
        this.maxEntries = maxEntries;
        this.defaultTtlMs = defaultTtlMs;
    }

    /**
     * 生成请求缓存键 (FNV-1a 极速哈希)
     */
    static computeKey(taskType: string = "chat", messages: Array<{ role: string; content: string }>): string {
        const str = `${taskType}::` + messages.map((m) => `${m.role}:${m.content}`).join("||");
        let hash = 2166136261;
        for (let i = 0; i < str.length; i++) {
            hash ^= str.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        return (hash >>> 0).toString(36);
    }

    get(key: string): AiChatResult | null {
        const entry = this.cache.get(key);
        if (!entry) return null;

        if (Date.now() > entry.expiresAt) {
            this.cache.delete(key);
            return null;
        }

        // LRU 命中：移到最后
        this.cache.delete(key);
        this.cache.set(key, entry);
        return {
            ...entry.result,
            latencyMs: 0, // 缓存命中耗时标定为 0
        };
    }

    set(key: string, result: AiChatResult, ttlMs?: number): void {
        if (!result.ok) return; // 失败结果不进入缓存

        if (this.cache.size >= this.maxEntries) {
            const oldestKey = this.cache.keys().next().value;
            if (oldestKey !== undefined) this.cache.delete(oldestKey);
        }

        const expiresAt = Date.now() + (ttlMs || this.defaultTtlMs);
        this.cache.set(key, { result, expiresAt });
    }

    clear(): void {
        this.cache.clear();
    }

    size(): number {
        return this.cache.size;
    }
}

/* ========================================================================= */
/* 5. 流式响应解析器 (Stream Parser)                                         */
/* ========================================================================= */

export interface SseChunkHandler {
    (delta: string): void;
}

export function extractOpenAiDelta(line: string): string {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) return "";
    const rawJson = trimmed.slice(5).trim();
    if (rawJson === "[DONE]") return "";
    try {
        const parsed = JSON.parse(rawJson);
        return String(parsed?.choices?.[0]?.delta?.content || "");
    } catch {
        return "";
    }
}

export function extractOllamaDelta(line: string): string {
    const trimmed = line.trim();
    if (!trimmed) return "";
    try {
        const parsed = JSON.parse(trimmed);
        return String(parsed?.message?.content || parsed?.response || "");
    } catch {
        return "";
    }
}

export async function consumeStream(
    stream: any,
    extractor: (line: string) => string,
    onChunk?: SseChunkHandler
): Promise<string> {
    let fullText = "";
    if (!stream) return fullText;

    if (typeof stream.getReader === "function") {
        const reader = stream.getReader();
        const decoder = new TextDecoder("utf-8");
        let buffer = "";

        while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const lines = buffer.split("\n");
            buffer = lines.pop() || "";

            for (const line of lines) {
                const delta = extractor(line);
                if (delta) {
                    fullText += delta;
                    onChunk?.(delta);
                }
            }
        }
        if (buffer) {
            const delta = extractor(buffer);
            if (delta) {
                fullText += delta;
                onChunk?.(delta);
            }
        }
    }
    return fullText;
}

/* ========================================================================= */
/* 6. 五级自适应 Providers 实现                                              */
/* ========================================================================= */

function getSafeFetch(fetchFunc?: any): any {
    if (fetchFunc) return fetchFunc;
    if (typeof window !== "undefined" && typeof (window as any).fetch === "function") {
        return (window as any).fetch.bind(window);
    }
    if (typeof globalThis !== "undefined" && typeof (globalThis as any).fetch === "function") {
        return (globalThis as any).fetch.bind(globalThis);
    }
    return async () => { throw new Error("fetch is not available in current environment"); };
}

export interface SiyuanFetchFunc {
    (url: string, init?: RequestInit): Promise<Response>;
}

/**
 * Tier 1: 思源内核已配置智能体 Provider
 */
export class SiyuanAiProvider {
    private customFetch: SiyuanFetchFunc;

    constructor(fetchFunc?: SiyuanFetchFunc) {
        this.customFetch = getSafeFetch(fetchFunc);
    }

    async isAvailable(): Promise<boolean> {
        try {
            const resp = await this.customFetch("/api/system/getConf", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({}),
            });
            if (!resp.ok) return false;
            const resJson = await resp.json();
            const conf = resJson?.data?.conf;
            return Boolean(conf?.ai?.enable && (conf?.ai?.apiKey || conf?.ai?.apiProxy));
        } catch {
            return false;
        }
    }

    async call(payload: AiChatPayload, timeoutMs = 15000): Promise<AiChatResult> {
        const start = Date.now();
        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

        try {
            const lastMsg = payload.messages[payload.messages.length - 1]?.content || "";
            const systemMsg = payload.messages.find((m) => m.role === "system")?.content || "";
            const fullPrompt = systemMsg ? `${systemMsg}\n\n${lastMsg}` : lastMsg;

            const resp = await this.customFetch("/api/ai/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    prompt: fullPrompt,
                    messages: payload.messages,
                }),
                signal: controller?.signal,
            });

            if (!resp.ok) {
                throw new Error(`思源 AI 接口 HTTP 响应异常: ${resp.status}`);
            }

            const data = await resp.json();
            if (data.code !== 0) {
                throw new Error(data.msg || "思源 AI 服务返回业务错误");
            }

            const content = String(data.data?.content || data.data || "").trim();
            if (!content) {
                throw new Error("思源 AI 返回内容为空");
            }

            return {
                ok: true,
                content,
                provider: "siyuan",
                model: "siyuan-kernel-agent",
                latencyMs: Date.now() - start,
            };
        } catch (err: any) {
            return {
                ok: false,
                content: "",
                provider: "siyuan",
                model: "siyuan-kernel-agent",
                latencyMs: Date.now() - start,
                error: err?.message || String(err),
            };
        } finally {
            if (timer) clearTimeout(timer);
        }
    }
}

/**
 * Tier 2: 用户自配 API Key Provider (兼容 OpenAI 规范)
 */
export class UserCustomAiProvider {
    private config: UserCustomConfig;
    private customFetch: typeof fetch;

    constructor(config: UserCustomConfig = {}, fetchFunc?: typeof fetch) {
        this.config = {
            baseUrl: "https://api.siliconflow.cn/v1",
            model: "Qwen/Qwen2.5-7B-Instruct",
            ...config,
        };
        this.customFetch = getSafeFetch(fetchFunc);
    }

    isConfigured(): boolean {
        return Boolean(this.config.apiKey && this.config.apiKey.trim().length > 3);
    }

    async call(payload: AiChatPayload, timeoutMs = 15000): Promise<AiChatResult> {
        const start = Date.now();
        if (!this.isConfigured()) {
            return {
                ok: false,
                content: "",
                provider: "user_custom",
                model: this.config.model || "unknown",
                latencyMs: 0,
                error: "未配置用户自定义 API Key",
            };
        }

        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

        try {
            let baseUrl = (this.config.baseUrl || "https://api.siliconflow.cn/v1").replace(/\/+$/, "");
            if (!baseUrl.endsWith("/chat/completions")) {
                baseUrl = `${baseUrl}/chat/completions`;
            }

            const model = this.config.model || "Qwen/Qwen2.5-7B-Instruct";
            const reqBody = {
                model,
                messages: payload.messages,
                temperature: payload.temperature ?? 0.6,
                max_tokens: payload.maxTokens ?? 2048,
                stream: false,
            };

            const resp = await this.customFetch(baseUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${this.config.apiKey?.trim()}`,
                },
                body: JSON.stringify(reqBody),
                signal: controller?.signal,
            });

            if (!resp.ok) {
                const errBody = await resp.text().catch(() => "");
                throw new Error(`用户自配 API 请求失败 [HTTP ${resp.status}]: ${errBody.slice(0, 200)}`);
            }

            const data = await resp.json();
            const choice = data?.choices?.[0];
            const content = String(choice?.message?.content || "").trim();

            if (!content) {
                throw new Error("模型响应成功，但返回内容为空");
            }

            return {
                ok: true,
                content,
                provider: "user_custom",
                model,
                latencyMs: Date.now() - start,
            };
        } catch (err: any) {
            return {
                ok: false,
                content: "",
                provider: "user_custom",
                model: this.config.model || "unknown",
                latencyMs: Date.now() - start,
                error: err?.message || String(err),
            };
        } finally {
            if (timer) clearTimeout(timer);
        }
    }
}

/**
 * Tier 3: 本地 Ollama 自动感知与离线推理 Provider
 */
export class OllamaAiProvider {
    private baseUrl: string;
    private specifiedModel?: string;
    private customFetch: typeof fetch;
    private cachedStatus: { available: boolean; models: string[]; expireAt: number } | null = null;

    constructor(config: OllamaConfig = {}, fetchFunc?: typeof fetch) {
        this.baseUrl = (config.baseUrl || "http://127.0.0.1:11434").replace(/\/+$/, "");
        this.specifiedModel = config.model;
        this.customFetch = getSafeFetch(fetchFunc);
    }

    async probe(forceRefresh = false): Promise<{ available: boolean; activeModel: string }> {
        const now = Date.now();
        if (!forceRefresh && this.cachedStatus && this.cachedStatus.expireAt > now) {
            const m = this.specifiedModel || this.cachedStatus.models[0] || "qwen2.5:latest";
            return { available: this.cachedStatus.available, activeModel: m };
        }

        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), 1500) : null;

        try {
            const resp = await this.customFetch(`${this.baseUrl}/api/tags`, {
                method: "GET",
                signal: controller?.signal,
            });

            if (!resp.ok) {
                this.cachedStatus = { available: false, models: [], expireAt: now + 30000 };
                return { available: false, activeModel: "" };
            }

            const data = await resp.json();
            const models = Array.isArray(data?.models) ? data.models.map((m: any) => String(m.name)) : [];
            const isAlive = models.length > 0;

            this.cachedStatus = {
                available: isAlive,
                models,
                expireAt: now + 60000,
            };

            const preferred = this.specifiedModel
                ? (models.includes(this.specifiedModel) ? this.specifiedModel : (models[0] || "qwen2.5:latest"))
                : (models.find((m: string) => m.includes("qwen") || m.includes("deepseek") || m.includes("llama")) || models[0] || "qwen2.5:latest");

            return { available: isAlive, activeModel: preferred };
        } catch {
            this.cachedStatus = { available: false, models: [], expireAt: now + 30000 };
            return { available: false, activeModel: "" };
        } finally {
            if (timer) clearTimeout(timer);
        }
    }

    async call(payload: AiChatPayload, timeoutMs = 30000): Promise<AiChatResult> {
        const start = Date.now();
        const probeRes = await this.probe();
        if (!probeRes.available) {
            return {
                ok: false,
                content: "",
                provider: "ollama",
                model: "none",
                latencyMs: Date.now() - start,
                error: "本地 Ollama 未启动或未拉取任何模型",
            };
        }

        const targetModel = probeRes.activeModel;
        const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

        try {
            const resp = await this.customFetch(`${this.baseUrl}/api/chat`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    model: targetModel,
                    messages: payload.messages,
                    stream: false,
                    options: {
                        temperature: payload.temperature ?? 0.6,
                    },
                }),
                signal: controller?.signal,
            });

            if (!resp.ok) {
                const errTxt = await resp.text().catch(() => "");
                throw new Error(`Ollama 响应异常 [HTTP ${resp.status}]: ${errTxt.slice(0, 200)}`);
            }

            const data = await resp.json();
            const content = String(data?.message?.content || "").trim();

            if (!content) {
                throw new Error("Ollama 返回内容为空");
            }

            return {
                ok: true,
                content,
                provider: "ollama",
                model: targetModel,
                latencyMs: Date.now() - start,
            };
        } catch (err: any) {
            return {
                ok: false,
                content: "",
                provider: "ollama",
                model: targetModel,
                latencyMs: Date.now() - start,
                error: err?.message || String(err),
            };
        } finally {
            if (timer) clearTimeout(timer);
        }
    }
}

/**
 * Tier 4: 公开免密免费 AI 通道 Provider (带本地 PII 隐私脱敏)
 */
export class PublicFreeAiProvider {
    private endpoints: string[];
    private customFetch: typeof fetch;

    constructor(config: PublicFreeConfig = {}, fetchFunc?: typeof fetch) {
        const primary = (config.endpoint || "https://text.pollinations.ai/").replace(/\/+$/, "");
        this.endpoints = [primary];
        this.customFetch = getSafeFetch(fetchFunc);
    }

    async call(payload: AiChatPayload, timeoutMs = 10000): Promise<AiChatResult> {
        const start = Date.now();
        // 关键守卫：外发到公开免费端点前，强制在纯本地执行 PII 隐私脱敏！
        const safeMessages = sanitizeMessages(payload.messages);

        let lastError = "";

        for (const endpoint of this.endpoints) {
            const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
            const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;

            try {
                const body = {
                    messages: safeMessages,
                    model: "openai",
                    temperature: payload.temperature ?? 0.6,
                    jsonMode: false,
                };

                const resp = await this.customFetch(`${endpoint}/`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "User-Agent": "Xiaolv-Suite-AI-Router/1.0",
                    },
                    body: JSON.stringify(body),
                    signal: controller?.signal,
                });

                if (!resp.ok) {
                    throw new Error(`公用免费通道 HTTP 响应异常: ${resp.status}`);
                }

                let text = await resp.text();
                try {
                    const parsed = JSON.parse(text);
                    if (parsed?.choices?.[0]?.message?.content) {
                        text = parsed.choices[0].message.content;
                    } else if (parsed?.content) {
                        text = parsed.content;
                    }
                } catch {
                    // 纯文本直接使用
                }

                const cleanContent = text.trim();
                if (!cleanContent) {
                    throw new Error("公用免费通道返回内容为空");
                }

                payload.onChunk?.(cleanContent);

                return {
                    ok: true,
                    content: cleanContent,
                    provider: "public_free",
                    model: "pollinations-public-tier",
                    latencyMs: Date.now() - start,
                };
            } catch (err: any) {
                lastError = err?.message || String(err);
            } finally {
                if (timer) clearTimeout(timer);
            }
        }

        return {
            ok: false,
            content: "",
            provider: "public_free",
            model: "pollinations-public-tier",
            latencyMs: Date.now() - start,
            error: lastError || "所有公用免费端点均无响应",
        };
    }
}

/**
 * Tier 5: 本地轻量规则与启发式离线兜底 Provider
 */
export class RuleFallbackProvider {
    call(payload: AiChatPayload): AiChatResult {
        const start = Date.now();
        const lastMsg = payload.messages[payload.messages.length - 1]?.content || "";
        const taskType = payload.taskType || "chat";

        let fallbackText = "";

        switch (taskType) {
            case "question_gen":
                fallbackText = this.fallbackQuestionGen(lastMsg);
                break;
            case "extract":
                fallbackText = this.fallbackExtract(lastMsg);
                break;
            case "summary":
                fallbackText = this.fallbackSummary(lastMsg);
                break;
            case "format":
                fallbackText = this.fallbackFormat(lastMsg);
                break;
            default:
                fallbackText = this.fallbackGeneral(lastMsg);
                break;
        }

        return {
            ok: true,
            content: fallbackText,
            provider: "rule_fallback",
            model: "local-heuristic-engine",
            latencyMs: Date.now() - start,
        };
    }

    private fallbackQuestionGen(rawText: string): string {
        const clean = rawText.replace(/<[^>]+>/g, "").trim();
        const sentences = clean.split(/[。！？\n]/).filter((s) => s.trim().length > 6);
        if (sentences.length === 0) {
            return `[问] 请回忆以下核心内容的关键要点：\n[答] ${clean}`;
        }

        const defSentence = sentences.find((s) => /是指|定义为|被称为|核心特征是|主要包括/.test(s)) || sentences[0] || clean;
        const match = defSentence.match(/^([^，。:：是]{2,12})[是|是指|定义为]/);
        if (match && match[1]) {
            const subject = match[1].trim();
            return `[问] 什么是「${subject}」？其核心定义与特征是什么？\n[答] ${defSentence}`;
        }

        return `[问] 如何理解下述核心概念？\n[答] ${defSentence}`;
    }

    private fallbackExtract(rawText: string): string {
        const numMatch = rawText.match(/(\d+(?:\.\d+)?)\s*(毫升|ml|分钟|min|次|个|页|小时|h|kg|斤|公里|km)/i);
        const freqMatch = rawText.match(/(每天|每日|每周|每月|工作日|隔天)/);

        const extracted: Record<string, any> = {
            title: rawText.replace(/[0-9\s毫升ml分钟min次个页小时hkg斤公里km每天每日每周每月工作日隔天]/gi, "").trim() || rawText,
            frequency: freqMatch ? freqMatch[1] : "每天",
            target: numMatch && numMatch[1] ? parseFloat(numMatch[1]) : 1,
            unit: numMatch && numMatch[2] ? numMatch[2] : "次",
        };

        return JSON.stringify(extracted, null, 2);
    }

    private fallbackSummary(rawText: string): string {
        const clean = rawText.replace(/<[^>]+>/g, "").trim();
        const lines = clean.split("\n").map((l) => l.trim()).filter(Boolean);

        const points: string[] = [];
        for (const line of lines) {
            if (/^[0-9一二三四五六七八九十][.、\s]|^[-*•]/.test(line)) {
                points.push(line);
                if (points.length >= 4) break;
            }
        }

        if (points.length >= 2) {
            return `【核心大纲提取】\n${points.join("\n")}`;
        }

        const snippet = clean.slice(0, 160);
        return `【要点提炼】\n${snippet}${clean.length > 160 ? "…" : ""}`;
    }

    private fallbackFormat(rawText: string): string {
        return rawText.replace(/[\r\n]{3,}/g, "\n\n").trim();
    }

    private fallbackGeneral(rawText: string): string {
        return `[离线启发式回复] 已识别到您的请求。系统已在离线保护模式下记录您的输入：\n> ${rawText.slice(0, 100)}`;
    }
}

/* ========================================================================= */
/* 7. 全生态调度中枢核心类 (LvAiRouter)                                       */
/* ========================================================================= */

export class LvAiRouter {
    private config: AiRouterConfig;
    private siyuanProvider: SiyuanAiProvider;
    private userCustomProvider: UserCustomAiProvider;
    private ollamaProvider: OllamaAiProvider;
    private publicFreeProvider: PublicFreeAiProvider;
    private ruleFallbackProvider: RuleFallbackProvider;
    private cache: AiResponseCache;

    constructor(config: AiRouterConfig = {}, fetchFunc?: typeof fetch) {
        this.config = {
            enableSiyuan: true,
            enableRuleFallback: true,
            defaultTimeoutMs: 12000,
            maxTotalTimeoutMs: 25000,
            ...config,
        };

        this.siyuanProvider = new SiyuanAiProvider(fetchFunc as any);
        this.userCustomProvider = new UserCustomAiProvider(config.userCustom, fetchFunc);
        this.ollamaProvider = new OllamaAiProvider(config.ollama, fetchFunc);
        this.publicFreeProvider = new PublicFreeAiProvider(config.publicFree, fetchFunc);
        this.ruleFallbackProvider = new RuleFallbackProvider();
        this.cache = new AiResponseCache();
    }

    static cleanAndParseJson = cleanAndParseJson;
    static maskPiiText = maskPiiText;

    updateConfig(newConfig: Partial<AiRouterConfig>): void {
        this.config = { ...this.config, ...newConfig };
        if (newConfig.userCustom) {
            this.userCustomProvider = new UserCustomAiProvider(this.config.userCustom);
        }
        if (newConfig.ollama) {
            this.ollamaProvider = new OllamaAiProvider(this.config.ollama);
        }
        if (newConfig.publicFree) {
            this.publicFreeProvider = new PublicFreeAiProvider(this.config.publicFree);
        }
    }

    getConfig(): AiRouterConfig {
        return { ...this.config };
    }

    /** 一键测试指定通道的连通性与响应延迟 */
    async testChannel(provider: AiProviderType): Promise<{ ok: boolean; latencyMs: number; error?: string; model?: string }> {
        const testPayload: AiChatPayload = {
            messages: [{ role: "user", content: "ping" }],
            timeoutMs: 8000,
            taskType: "chat",
        };
        const res = await this.invokeSingleProvider(provider, testPayload, 8000);
        return {
            ok: res.ok,
            latencyMs: res.latencyMs,
            error: res.error,
            model: res.model,
        };
    }

    async chat(payload: AiChatPayload): Promise<AiChatResult> {
        const start = Date.now();
        const fallbackHistory: Array<{ provider: AiProviderType; error: string; latencyMs: number }> = [];
        const singleTimeout = payload.timeoutMs || this.config.defaultTimeoutMs || 12000;
        const maxTotalTime = this.config.maxTotalTimeoutMs || 25000;

        // 1. 尝试从 LRU 内存缓存中读取（仅针对非流式且未禁缓存的请求）
        const cacheKey = AiResponseCache.computeKey(payload.taskType, payload.messages);
        if (!payload.stream) {
            const cached = this.cache.get(cacheKey);
            if (cached) {
                payload.onChunk?.(cached.content);
                return cached;
            }
        }

        // 2. 若用户指定首选通道，优先调度
        if (payload.preferredProvider) {
            const res = await this.invokeSingleProvider(payload.preferredProvider, payload, singleTimeout);
            if (res.ok) {
                this.cache.set(cacheKey, res);
                return res;
            }
            fallbackHistory.push({
                provider: payload.preferredProvider,
                error: res.error || "指定通道调用失败",
                latencyMs: res.latencyMs,
            });
        }

        // 3. 构建默认瀑布流队列
        const pipeline: AiProviderType[] = [];

        if (this.config.enableSiyuan !== false && payload.preferredProvider !== "siyuan") {
            pipeline.push("siyuan");
        }

        if (this.userCustomProvider.isConfigured() && payload.preferredProvider !== "user_custom") {
            pipeline.push("user_custom");
        }

        if (this.config.ollama?.enabled !== false && payload.preferredProvider !== "ollama") {
            pipeline.push("ollama");
        }

        if (this.config.publicFree?.enabled !== false && payload.preferredProvider !== "public_free") {
            pipeline.push("public_free");
        }

        // 依次执行瀑布降级
        for (const providerType of pipeline) {
            if (Date.now() - start > maxTotalTime) {
                break;
            }

            const res = await this.invokeSingleProvider(providerType, payload, singleTimeout);
            if (res.ok) {
                const finalResult: AiChatResult = {
                    ...res,
                    fallbackHistory: fallbackHistory.length > 0 ? fallbackHistory : undefined,
                };
                this.cache.set(cacheKey, finalResult);
                return finalResult;
            }

            fallbackHistory.push({
                provider: providerType,
                error: res.error || "未知异常",
                latencyMs: res.latencyMs,
            });
        }

        // 4. 终极兜底：本地轻量规则引擎（保证业务永不白屏报错）
        if (this.config.enableRuleFallback !== false) {
            const fallbackRes = this.ruleFallbackProvider.call(payload);
            const finalResult: AiChatResult = {
                ...fallbackRes,
                fallbackHistory,
            };
            payload.onChunk?.(fallbackRes.content);
            return finalResult;
        }

        return {
            ok: false,
            content: "",
            provider: "rule_fallback",
            model: "none",
            latencyMs: Date.now() - start,
            error: `全通道调用失败: ${fallbackHistory.map((h) => `[${h.provider}]: ${h.error}`).join("; ")}`,
            fallbackHistory,
        };
    }

    private async invokeSingleProvider(
        provider: AiProviderType,
        payload: AiChatPayload,
        timeoutMs: number
    ): Promise<AiChatResult> {
        switch (provider) {
            case "siyuan":
                return this.siyuanProvider.call(payload, timeoutMs);
            case "user_custom":
                return this.userCustomProvider.call(payload, timeoutMs);
            case "ollama":
                return this.ollamaProvider.call(payload, timeoutMs);
            case "public_free":
                return this.publicFreeProvider.call(payload, timeoutMs);
            case "rule_fallback":
                return this.ruleFallbackProvider.call(payload);
            default:
                return {
                    ok: false,
                    content: "",
                    provider,
                    model: "unknown",
                    latencyMs: 0,
                    error: `未知的 Provider 类型: ${provider}`,
                };
        }
    }
}

export const LV_AI_ROUTER_STORAGE_KEY = "lv_ai_router_config_v1";

function getSafeStorage(): any {
    try {
        if (typeof window !== "undefined" && window.localStorage) return window.localStorage;
        if (typeof localStorage !== "undefined") return localStorage;
    } catch {
        // ignore
    }
    return null;
}

/** 从 localStorage 读取全生态统一配置（无配置时返回默认五级自适应参数） */
export function loadAiRouterConfig(): AiRouterConfig {
    try {
        const storage = getSafeStorage();
        if (storage) {
            const raw = storage.getItem(LV_AI_ROUTER_STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === "object") {
                    return parsed;
                }
            }
        }
    } catch {
        // ignore
    }
    return {
        enableSiyuan: true,
        enableRuleFallback: true,
        defaultTimeoutMs: 12000,
        maxTotalTimeoutMs: 25000,
        publicFree: { enabled: true },
        ollama: { enabled: true, baseUrl: "http://127.0.0.1:11434" },
    };
}

/** 保存全生态统一配置到 localStorage，并向当前窗口广播配置变更事件 */
export function saveAiRouterConfig(config: AiRouterConfig): void {
    try {
        const storage = getSafeStorage();
        if (storage) {
            storage.setItem(LV_AI_ROUTER_STORAGE_KEY, JSON.stringify(config));
        }
        if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
            window.dispatchEvent(new CustomEvent("lv-ai-router-config-updated", { detail: config }));
        }
    } catch {
        // ignore
    }
    if (sharedRouterInstance) {
        sharedRouterInstance.updateConfig(config);
    }
}

let sharedRouterInstance: LvAiRouter | null = null;

export function getSharedAiRouter(config?: AiRouterConfig): LvAiRouter {
    if (!sharedRouterInstance) {
        const initialConfig = config || loadAiRouterConfig();
        sharedRouterInstance = new LvAiRouter(initialConfig);
    } else if (config) {
        sharedRouterInstance.updateConfig(config);
    }
    return sharedRouterInstance;
}

// 自动挂载至全局 window，供小驴全家桶任意插件与罗盘免 import 无缝复用
if (typeof window !== "undefined") {
    (window as any).LvAiRouter = LvAiRouter;
    (window as any).getSharedAiRouter = getSharedAiRouter;
    (window as any).loadAiRouterConfig = loadAiRouterConfig;
    (window as any).saveAiRouterConfig = saveAiRouterConfig;
}
