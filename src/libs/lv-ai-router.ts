// GENERATED — do not edit. Projected from packages/lv-kit/lv-ai-router.ts by sync-kit --emit-lock.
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

import { getLvSecretHostService } from "./lv-secret-host";
import { isHostReadOnly } from "./core/lv-host-readonly";
import { LV_SHARED_SLOTS, readLegacyOrSlot, writeSharedSlot } from "./core/lv-shared-slots";
import {
    buildAiRedactedPreview,
    buildAiSourceAttrs,
    buildAiSourceProvenance,
    createAiRunCheckpoint,
    digestAiText,
    estimateAiRun,
    markAiCheckpointItemDone,
    markAiCheckpointItemFailed,
    markAiCheckpointRateLimited,
    parseAiRetryAfterMs,
    parseAiRunCheckpoint,
    resumeAiRunCheckpoint,
    type AiPreviewPolicy,
    type AiRedactedPreview,
    type AiRunCheckpoint,
    type AiRunEstimate,
    type AiRunMessageLike,
    type AiSourceProvenance,
} from "./core/lv-ai-run-guard";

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
    | "socratic"        // 苏格拉底启发式答疑
    | "block_skill";    // 块助手技能（保持独立任务语义）

export type AiCapabilityLevel = "L1" | "L2" | "L3" | "L4" | "L5";
export interface Tier4BatchDiffItem { docId: string; blockId: string; op: "modify" | "delete" | "rewrite" | "set_attr"; beforePreview: string; afterPreview: string; rollbackable: boolean; }
export interface Tier4BatchMutationPlan { scope: "cross_doc_batch" | "same_doc_batch"; operation: "batch_modify" | "batch_delete" | "batch_rewrite_blocks" | "batch_set_attrs"; docIds: string[]; blockIds: string[]; diffs: Tier4BatchDiffItem[]; }
export interface Tier4BatchAuthorization { readonly confirmed: boolean; readonly authorizedBy: "human"; readonly previewDigest: string; readonly token: string; readonly expiresAt?: number; }
export class Tier4AuthorizationError extends Error { constructor(message: string) { super(message); this.name = "Tier4AuthorizationError"; } }

export interface AiChatMessage {
    role: "system" | "user" | "assistant";
    content: string;
}

export interface AiChatPayload {
    messages: AiChatMessage[];
    temperature?: number;
    maxTokens?: number;
    /** T-P2-04：跑前预估可显式指定模型名（缺省按当前路由首跳模型） */
    model?: string;
    stream?: boolean;
    onChunk?: (chunk: string) => void;
    timeoutMs?: number;
    taskType?: AiTaskType;
    /** 用户或调用方指定首选通道（可选，若不指定则自动按最优层级瀑布降级） */
    preferredProvider?: AiProviderType;
    /** 透传自 AI 中枢的通道层级标识（用于缓存隔离与首选映射） */
    preferredTier?: string;
    /** 单次请求级免费公用池开关（隔离并发请求，不修改全局单例配置） */
    allowPublicFree?: boolean;
    /** 发起请求的来源插件 ID 或中文简称（用于共享 Key 授权与闸门校验） */
    source?: string;
    /** 预检弹窗锁定的目标 Origin（防止外发时临时漂移） */
    expectedOrigin?: string;
    /** 外部取消信号 */
    signal?: AbortSignal;
    capability?: AiCapabilityLevel;
    promptId?: string;
    promptVersion?: number;
    piiPolicy?: "strict" | "standard" | "none";
    docAttributes?: Record<string, string>;
    requiresBatchConfirm?: boolean;
    batchMutation?: Tier4BatchMutationPlan;
    batchAuth?: Tier4BatchAuthorization;
    /** T-P2-04：原块溯源（只写结果元数据，绝不改写来源块） */
    sourceBlockId?: string;
    sourceDocId?: string;
    sourceTitle?: string;
    /** T-P2-04：脱敏预览文本；缺省使用 messages 拼接 */
    previewText?: string;
    previewMaxChars?: number;
    /** T-P2-04：跑前预估可选价格（每 1k token，调用方币种） */
    inputPricePer1k?: number;
    outputPricePer1k?: number;
}

export interface AiChatResult {
    ok: boolean;
    /** 是否为本地离线规则兜底结果（严禁冒充真实在线 AI 成功） */
    isFallback?: boolean;
    content: string;
    provider: AiProviderType;
    model: string;
    latencyMs: number;
    error?: string;
    /** KIT-06：隐私/共享 Key 闸门拒绝时的稳定错误码 */
    policyCode?: string;
    /** 是否经历了降级重试及详细链路日志 */
    fallbackHistory?: Array<{ provider: AiProviderType; error: string; latencyMs: number; policyCode?: string; httpStatus?: number; rateLimited?: boolean; retryAfterMs?: number }>;
    /** T-P2-04：HTTP 状态 / 429 断点信息 / 跑前预估 / 脱敏预览 / 原块溯源 */
    httpStatus?: number;
    rateLimited?: boolean;
    retryAfterMs?: number;
    estimate?: AiRunEstimate;
    preview?: AiRedactedPreview;
    sourceProvenance?: AiSourceProvenance;
    sourceAttrs?: Record<string, string>;
}

export interface AiRouterEstimatePayload {
    messages?: readonly AiRunMessageLike[];
    text?: string;
    model?: string;
    maxTokens?: number;
    requestCount?: number;
    routeCount?: number;
    inputPricePer1k?: number;
    outputPricePer1k?: number;
    latencyPerHopMs?: number;
    preferredProvider?: AiProviderType;
    preferredTier?: string;
    allowPublicFree?: boolean;
    source?: string;
    expectedOrigin?: string;
    context?: any;
    piiPolicy?: string;
}

export interface AiBatchRunItemResult {
    id: string;
    card?: any;
}

export interface AiBatchRunResult {
    ok: boolean;
    reason: "completed" | "rate_limited" | "wait" | "failed" | "aborted" | "invalid" | "empty";
    checkpoint: AiRunCheckpoint | null;
    pendingIds: string[];
    results: AiBatchRunItemResult[];
    rateLimited?: boolean;
    retryAfterMs?: number;
}

export interface AiBatchRunOptions {
    batchId?: string;
    checkpoint?: unknown;
    validator?: (raw: string) => any;
    signal?: AbortSignal;
    now?: () => number;
    forceResume?: boolean;
}

export interface UserCustomConfig {
    enabled?: boolean;
    baseUrl?: string;    // 如 "https://api.siliconflow.cn/v1" 或 "https://api.deepseek.com/v1"
    /**
     * 共享配置遗留明文 Key 字段：只按共享 Key 白名单授权使用（source 未授权/为空一律拒绝）；
     * 持久化前必须剥离并迁移到宿主密钥库。
     */
    apiKey?: string;
    /** 脱敏状态标记：密钥是否已安全存入思源密钥库 */
    hasSecret?: boolean;
    /** 对应的思源密钥库槽位名 */
    secretSlot?: string;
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
    expectedOrigin?: string;
}

export interface AiRouterConfig {
    /** 首选通道模式（可选） */
    preferredProvider?: AiProviderType;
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

/** 共享路由实例的协议版本（挂在 window.__LV_AI_ROUTER__ 上用于跨 bundle 复用校验） */
export const LV_AI_ROUTER_PROTOCOL_VERSION = 2;
export const LV_AI_ROUTER_PROTOCOL_ID = "lv-ai-router/protocol-v2";

/** 去向链中单跳数据的出机性质：local=纯本机，lan=局域网，third_party=第三方云端，provider_dependent=取决于用户在思源里选的供应商 */
export type AiRouteEgress = "local" | "lan" | "third_party" | "provider_dependent";

/** 只读去向链中的一跳：描述「实际会尝试什么」，不发任何网络请求 */
export interface AiRouteHop {
    provider: AiProviderType;
    tier: 1 | 2 | 3 | 4 | 5;
    tierName: string;
    endpoint: string;
    model?: string;
    egress: AiRouteEgress;
    /** 数据是否会离开本机（思源内置智能体取不到供应商，按「可能出机」诚实标记为 true） */
    leavesDevice: boolean;
    /** true=已配置；false=缺配置（仍可能被尝试并快速失败）；null=需运行时探测 */
    configured: boolean | null;
    requiresKey: boolean;
    /** 是否使用生态共享 Key（而非插件私有 Key） */
    sharedKey?: boolean;
    note?: string;
}

export interface AiRouteBlockedHop extends AiRouteHop {
    /** 被阻断的原因（中文，可直接给 UI 做去向标签/预检提示） */
    blockedReason: string;
}

export interface AiRouteQuery {
    preferredProvider?: AiProviderType;
    preferredTier?: string;
    /** 与 chat() 的 allowPublicFree 语义一致：true 仍需全局 publicFree.enabled 才能走 */
    allowPublicFree?: boolean;
    source?: string;
}

/** describeAiRoute 的只读返回值：真实尝试顺序 + 被阻断的候选 + 预算信息 */
export interface AiRoutePlan {
    protocol: string;
    /** 调用方显式要求「强制纯离线规则」 */
    forcedOffline: boolean;
    effectivePreferred?: AiProviderType;
    /** 实际会被尝试的顺序链（第一项即首选） */
    hops: AiRouteHop[];
    /** 被预检判定不会尝试的通道及原因（含仅思源模式、未配置 Key、公用池关闭等） */
    blocked: AiRouteBlockedHop[];
    aiSiyuanOnly: boolean;
    allowPublicFree: boolean;
    enableRuleFallback: boolean;
    singleTimeoutMs: number;
    totalBudgetMs: number;
    /** 按当前预算估算的最坏耗时（不会超过总预算） */
    worstCaseMs: number;
    /** 整条链是否存在出机风险 */
    leavesDevice: boolean;
    summary: string;
}

/* ------------------------------------------------------------------------- */
/* 1.1 推荐厂商与分级说明元数据契约 (Referrals & Tier Metadata)               */
/* ------------------------------------------------------------------------- */

export interface AiVendorReferral {
    id: string;
    name: string;
    shortName: string;
    tagline: string;
    freeQuotaHint: string;
    costHint: string;
    badgeText?: string;
    badgeColor?: string;
    baseUrl: string;
    defaultModel: string;
    recommendedModels: string[];
    /** 邀请/推荐注册链接；若为空字符则在界面上隐藏跳转按钮 */
    referralUrl?: string;
    /** 官方文档或控制台链接 */
    officialUrl?: string;
    features: string[];
}

export interface AiTierDescription {
    tier: 1 | 2 | 3 | 4 | 5;
    provider: AiProviderType;
    title: string;
    shortTitle: string;
    icon: string;
    themeColor: string;
    costText: string;
    costTag: string;
    privacyText: string;
    privacyTag: string;
    description: string;
    bestFor: string;
    setupGuide: string;
}

export interface TierProbeResult {
    provider: AiProviderType;
    tier: 1 | 2 | 3 | 4 | 5;
    tierName: string;
    ok: boolean;
    latencyMs: number;
    model?: string;
    error?: string;
    statusText: string;
}

/**
 * 推荐厂商注册表：预留 SiliconFlow/DeepSeek/Bailian/Zhipu/Moonshot/OpenRouter/Groq
 * 严格遵循：referralUrl 为空则隐藏注册跳转按钮
 */
export const AI_PROVIDER_REFERRALS: AiVendorReferral[] = [
    {
        id: "siliconflow",
        name: "硅基流动 (SiliconFlow)",
        shortName: "硅基流动",
        tagline: "国产高可用云端中转 · 极低门槛与丰富前沿模型",
        freeQuotaHint: "🎁 注册即送 2000 万 Token (¥14 额度)",
        costHint: "免费额度极充裕 · 赠额耗尽后极低成本 (约 ¥0.001/千字)",
        badgeText: "重点推荐",
        badgeColor: "#10b981",
        baseUrl: "https://api.siliconflow.cn/v1",
        defaultModel: "deepseek-ai/DeepSeek-V3",
        recommendedModels: [
            "deepseek-ai/DeepSeek-V3",
            "deepseek-ai/DeepSeek-R1",
            "Qwen/Qwen2.5-7B-Instruct",
            "THUDM/glm-4-9b-chat",
        ],
        referralUrl: "https://cloud.siliconflow.cn/i/eFm443fW",
        officialUrl: "https://siliconflow.cn/",
        features: [
            "注册即送 ¥14 / 2000万 Token 体验金",
            "DeepSeek-V3 / R1 满血版极速直连",
            "标准 OpenAI 协议无缝兼容",
            "千兆骨干专线，平均延迟仅两三百毫秒",
        ],
    },
    {
        id: "deepseek",
        name: "DeepSeek 官方开放平台",
        shortName: "DeepSeek",
        tagline: "开源之光 · 业界顶尖推理模型与极致性价比",
        freeQuotaHint: "新用户注册绑定即送 500 万 Token 体验包",
        costHint: "价格极度亲民 (输入仅 ¥1/M · 输出 ¥2/M)",
        badgeText: "旗舰推理",
        badgeColor: "#3b82f6",
        baseUrl: "https://api.deepseek.com/v1",
        defaultModel: "deepseek-chat",
        recommendedModels: ["deepseek-chat", "deepseek-reasoner"],
        referralUrl: "",
        officialUrl: "https://platform.deepseek.com/",
        features: [
            "DeepSeek-V3 全能大模型",
            "DeepSeek-R1 深度长思维链",
            "命中上下文缓存享 1 折优惠",
            "官方原生直连 API 端点",
        ],
    },
    {
        id: "bailian",
        name: "阿里云百炼 (通义千问)",
        shortName: "阿里百炼",
        tagline: "企业级安全合规 · 阿里通义主力大模型集群",
        freeQuotaHint: "新开通百炼赠送千问主力模型 100~400 万免费 Token",
        costHint: "按量计费 · 阿里云基础设施稳定不丢包",
        badgeText: "企业级稳定",
        badgeColor: "#ff6a00",
        baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
        defaultModel: "qwen-plus",
        recommendedModels: ["qwen-plus", "qwen-turbo", "qwen-max"],
        referralUrl: "",
        officialUrl: "https://bailian.console.aliyun.com/",
        features: [
            "阿里通义千问 2.5 旗舰集群",
            "OpenAI 兼容模式一键接入",
            "金融级安全合规与高可用保障",
            "大厂 SLA 服务保证不掉线",
        ],
    },
    {
        id: "zhipu",
        name: "智谱清言 (BigModel GLM)",
        shortName: "智谱清言",
        tagline: "清华自研基座 · 中文常识与语义结构化特化",
        freeQuotaHint: "新注册赠送 2500 万 Token 资源包",
        costHint: "GLM-4-Flash 个人开发者永久免费调用",
        badgeText: "中文特化",
        badgeColor: "#6366f1",
        baseUrl: "https://open.bigmodel.cn/api/paas/v4",
        defaultModel: "glm-4-flash",
        recommendedModels: ["glm-4-flash", "glm-4", "glm-4-air"],
        referralUrl: "",
        officialUrl: "https://open.bigmodel.cn/",
        features: [
            "GLM-4-Flash 个人永久免费",
            "中文语境与知识结构化出色",
            "支持 Function Calling / 深度拟题",
        ],
    },
    {
        id: "moonshot",
        name: "月之暗面 Kimi (Moonshot)",
        shortName: "Kimi",
        tagline: "长文本理解先驱 · 超强长文摘要与考题拆解",
        freeQuotaHint: "新注册赠送 ¥15 开发者体验金",
        costHint: "长文本无损保持 · 阶梯式定价",
        badgeText: "长文专家",
        badgeColor: "#0ea5e9",
        baseUrl: "https://api.moonshot.cn/v1",
        defaultModel: "moonshot-v1-8k",
        recommendedModels: ["moonshot-v1-8k", "moonshot-v1-32k", "moonshot-v1-128k"],
        referralUrl: "",
        officialUrl: "https://platform.moonshot.cn/",
        features: [
            "长达 128k/200k 超长上下文窗口",
            "复杂笔记与大纲无损保持记忆",
            "语义细节检索极其精准",
        ],
    },
    {
        id: "openrouter",
        name: "OpenRouter (全球模型聚合)",
        shortName: "OpenRouter",
        tagline: "一处配置 · 随心调用全球主流开源与商业大模型",
        freeQuotaHint: "内置数十款带有 :free 标签的永久 0 元开源模型",
        costHint: "按 Token 实际成本扣费 · 支持单 Key 路由多模型",
        badgeText: "全球聚合",
        badgeColor: "#8b5cf6",
        baseUrl: "https://openrouter.ai/api/v1",
        defaultModel: "meta-llama/llama-3.1-70b-instruct",
        recommendedModels: [
            "meta-llama/llama-3.1-70b-instruct",
            "google/gemini-flash-1.5",
            "mistralai/mistral-7b-instruct:free",
        ],
        referralUrl: "",
        officialUrl: "https://openrouter.ai/",
        features: [
            "聚合 Claude/GPT-4o/Llama/Gemini 全球模型",
            "数十款 :free 社区开源模型 0 元免充值",
            "统一 OpenAI 标准格式请求",
        ],
    },
    {
        id: "groq",
        name: "Groq (极速推理引擎)",
        shortName: "Groq",
        tagline: "专用 LPU 硬件芯片 · 体验每秒 500+ 字闪电响应",
        freeQuotaHint: "免费版提供充足的每分钟请求限制 (RPM/RPD)",
        costHint: "超高吞吐 · 拟题与打卡闪念几乎 0 延迟秒出",
        badgeText: "毫秒极速",
        badgeColor: "#f43f5e",
        baseUrl: "https://api.groq.com/openai/v1",
        defaultModel: "llama-3.3-70b-versatile",
        recommendedModels: [
            "llama-3.3-70b-versatile",
            "llama-3.1-8b-instant",
            "mixtral-8x7b-32768",
        ],
        referralUrl: "",
        officialUrl: "https://console.groq.com/",
        features: [
            "专用 LPU 芯片架构，500+ Token/s",
            "流式输出几近无感知延迟",
            "免费配额充裕，适合高速高频拟题",
        ],
    },
];

/**
 * 五级自适应瀑布降级分级元数据
 */
export const AI_TIER_DESCRIPTIONS: AiTierDescription[] = [
    {
        tier: 1,
        provider: "siyuan",
        title: "第 1 级：思源内置智能体",
        shortTitle: "思源智能体",
        icon: "🟢",
        themeColor: "#10b981",
        costTag: "由思源配置决定",
        costText: "由思源笔记「设置 ➔ AI」中的官方服务商或自定义配置计费，小驴套件不收取任何额外费用。",
        privacyTag: "供应商由思源设置决定",
        privacyText: "请求经思源内置通道转发到你在思源「设置 ➔ AI」中选择的供应商；若选的是云端服务，内容会离开本机。",
        description: "小驴全家桶无缝复用思源全局模型配置，若您已在思源设置中配置了大模型，无需二次填写，自动优先调度。",
        bestFor: "已在思源笔记中配好 AI 模型的用户，零多余配置开箱即用。",
        setupGuide: "在思源笔记主界面点击「设置」➔「AI」启用并配置服务商即可。",
    },
    {
        tier: 2,
        provider: "user_custom",
        title: "第 2 级：自配商用 API",
        shortTitle: "自配商用 Key",
        icon: "🔵",
        themeColor: "#3b82f6",
        costTag: "低至 ¥0.001/千字 · 赠海量额度",
        costText: "硅基流动/百炼/智谱等主流平台新用户注册即赠送数百万至两千万额度，耗尽后极低成本按量扣费。",
        privacyTag: "直连官方 · 本地不脱敏",
        privacyText: "直连你填写的模型服务地址，无第三方中转；但该通道不会在本地做脱敏，请勿把身份证号、手机号等敏感内容交给它。",
        description: "最高质量与最快响应首选！支持 DeepSeek-V3/R1、Qwen2.5 等业界前沿大模型，拟题质量与逻辑深度最佳。",
        bestFor: "追求题目拟制质量、高深度思考与稳定响应的日常高频用户。",
        setupGuide: "在下方推荐服务商列表中点击「一键填入配置」，然后填写您在该平台申请的 API Key 即可。",
    },
    {
        tier: 3,
        provider: "ollama",
        title: "第 3 级：本地 Ollama 离线推理",
        shortTitle: "本地 Ollama",
        icon: "🟣",
        themeColor: "#8b5cf6",
        costTag: "0 元永久免费",
        costText: "完全基于个人电脑显卡或 CPU 算力运行，无任何调用次数或额度限制。",
        privacyTag: "100% 本地绝对隐私",
        privacyText: "数据永不出本地设备！纯离线局域推理，绝无任何外网传输风险。",
        description: "自动识别本地已启动的 Ollama 服务 (默认 http://127.0.0.1:11434)，智能选取本机已下载的最优模型。",
        bestFor: "断网离线环境、高度私密笔记与重视数据主权的用户。",
        setupGuide: "访问 https://ollama.com 安装后执行 ollama run qwen2.5:7b，小驴将自动即时识别。",
    },
    {
        tier: 4,
        provider: "public_free",
        title: "第 4 级：公开免密免费通道",
        shortTitle: "免费公用池",
        icon: "🌐",
        themeColor: "#f59e0b",
        costTag: "0 元免密即用",
        costText: "无需注册、无需绑定银行卡、无需填写任何密钥，即开即用公共免费通道。",
        privacyTag: "仅本通道 · 外发前本地脱敏",
        privacyText: "🛡️ 仅在请求发往公用池前于本地掩码身份证号、手机号、邮箱、银行卡号与 API Key（不包含人名识别）；公用池约 45 秒/次、100 次/天，超限返回 402。",
        description: "即插即用的轻量应急通道（默认关闭，需在设置中手动开启并确认外发隐私提示后方可使用）；有严格限流，不是稳定的日常备用。",
        bestFor: "手动开启后用于轻量尝鲜与应急体验场景。",
        setupGuide: "默认关闭；需在设置中心手动勾选开启「公开免密免费通道」并确认提示后生效。",
    },
    {
        tier: 5,
        provider: "rule_fallback",
        title: "第 5 级：本地规则离线草稿",
        shortTitle: "离线规则草稿",
        icon: "⚡",
        themeColor: "#ec4899",
        costTag: "0 成本 · 无需网络",
        costText: "纯本地内置规则与模板引擎，不消耗任何外部资源与网络流量。",
        privacyTag: "100% 纯本地运行",
        privacyText: "完全在本地内存中运行，不发起任何网络请求。",
        description: "在线通道全部失败或总预算（默认约 25 秒）耗尽后接管，返回本地离线草稿：ok:false + isFallback:true，不会冒充 AI 成功；插件会以「离线草稿」标记展示。",
        bestFor: "全场景断网防线，保障基础辅助能力随时可用。",
        setupGuide: "系统内嵌守护，无需任何配置，自动默默守护。",
    },
];

/**
 * 安全呼起外部链接（优先通过 Electron shell.openExternal，降级使用 window.open）
 */
export function openExternalUrl(url: string): void {
    if (!url || typeof url !== "string") return;
    const trimmed = url.trim();
    if (!/^https?:\/\//i.test(trimmed)) return;
    let safeUrl: string;
    try {
        const parsed = new URL(trimmed);
        if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return;
        safeUrl = parsed.href;
    } catch {
        return;
    }
    let launched = false;
    try {
        let electron: any = null;
        const globalReq = typeof window !== "undefined"
            ? (window as any).require
            : (typeof globalThis !== "undefined" ? (globalThis as any).require : null);
        if (globalReq && typeof globalReq === "function") {
            try { electron = globalReq("electron"); } catch { /* ignore */ }
        }
        const shell = electron?.shell || ((typeof window !== "undefined" && (window as any)?.require) ? (window as any).require("electron")?.shell : null);
        if (shell && typeof shell.openExternal === "function") {
            shell.openExternal(safeUrl).catch(() => {
                if (typeof window !== "undefined") {
                    window.open(safeUrl, "_blank", "noopener,noreferrer");
                }
            });
            launched = true;
        }
    } catch {
        // ignore
    }
    if (!launched && typeof window !== "undefined") {
        try {
            window.open(safeUrl, "_blank", "noopener,noreferrer");
        } catch {
            // ignore
        }
    }
}

/* ========================================================================= */
/* 1.2 Native block-skill / Gate B contract helpers                           */
/* ========================================================================= */

const SHA256_K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
] as const;

function encodeUtf8Bytes(str: string): Uint8Array {
    if (typeof TextEncoder === "function") {
        return new TextEncoder().encode(str);
    }
    return Uint8Array.from(unescape(encodeURIComponent(str)), (c) => c.charCodeAt(0));
}

export function sha256Hex(input: string): string {
    const msg = encodeUtf8Bytes(String(input));
    const bitLen = msg.length * 8;
    const padded = new Uint8Array((((msg.length + 8) >> 6) + 1) * 64);
    padded.set(msg);
    padded[msg.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(padded.length - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(padded.length - 4, bitLen >>> 0, false);
    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);
    for (let offset = 0; offset < padded.length; offset += 64) {
        for (let i = 0; i < 16; i++) w[i]! = view.getUint32(offset + i * 4, false);
        for (let i = 16; i < 64; i++) {
            const s0 = ((w[i - 15]! >>> 7) | (w[i - 15]! << 25)) ^ ((w[i - 15]! >>> 18) | (w[i - 15]! << 14)) ^ (w[i - 15]! >>> 3);
            const s1 = ((w[i - 2]! >>> 17) | (w[i - 2]! << 15)) ^ ((w[i - 2]! >>> 19) | (w[i - 2]! << 13)) ^ (w[i - 2]! >>> 10);
            w[i]! = (w[i - 16]! + s0 + w[i - 7]! + s1) >>> 0;
        }
        let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
        for (let i = 0; i < 64; i++) {
            const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
            const ch = (e & f) ^ (~e & g);
            const temp1 = (h + S1 + ch + SHA256_K[i]! + w[i]!) >>> 0;
            const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const temp2 = (S0 + maj) >>> 0;
            h = g; g = f; f = e; e = (d + temp1) >>> 0; d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
        }
        h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
        h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
    }
    return [h0, h1, h2, h3, h4, h5, h6, h7].map((x) => x.toString(16).padStart(8, "0")).join("");
}

export function createTier4DryRunPreview(plan: Tier4BatchMutationPlan, nowMs = Date.now()) {
    if (!plan || !Array.isArray(plan.docIds) || !Array.isArray(plan.blockIds) || !Array.isArray(plan.diffs)) {
        throw new Tier4AuthorizationError("Invalid Tier 4 batch mutation plan");
    }
    if (plan.diffs.length === 0) throw new Tier4AuthorizationError("Tier 4 batch mutation plan must include non-empty diffs for Dry-Run preview");
    const docIds = [...new Set(plan.docIds.filter(Boolean))];
    const blockIds = [...new Set(plan.blockIds.filter(Boolean))];
    const previewDigest = sha256Hex(JSON.stringify({ scope: plan.scope, operation: plan.operation, docIds, blockIds, diffs: plan.diffs }));
    return { scope: plan.scope, operation: plan.operation, docCount: docIds.length, blockCount: blockIds.length, docIds, blockIds, diffs: [...plan.diffs], allRollbackable: plan.diffs.every((d) => d.rollbackable === true), previewDigest, createdAt: nowMs };
}

export function isTier4BatchRequired(payload: Pick<AiChatPayload, "requiresBatchConfirm" | "batchMutation">): boolean {
    if (payload.requiresBatchConfirm === true) return true;
    const m = payload.batchMutation;
    return Boolean(m && (m.scope === "cross_doc_batch" || m.scope === "same_doc_batch" || m.docIds.length > 1 || m.blockIds.length > 1));
}

export function assertTier4BatchAuthorized(plan: Tier4BatchMutationPlan | undefined, auth: Tier4BatchAuthorization | undefined, nowMs = Date.now()) {
    if (!plan) throw new Tier4AuthorizationError("Batch mutation requires explicit Dry-Run plan and human secondary authorization");
    const preview = createTier4DryRunPreview(plan, nowMs);
    if (!auth || auth.confirmed !== true || auth.authorizedBy !== "human" || !auth.token?.trim()) {
        throw new Tier4AuthorizationError("Missing human secondary authorization for Tier 4 batch operation");
    }
    if (auth.previewDigest !== preview.previewDigest) throw new Tier4AuthorizationError("Dry-Run preview digest mismatch; re-preview required before execution");
    if (typeof auth.expiresAt !== "number" || !Number.isFinite(auth.expiresAt) || nowMs > auth.expiresAt) throw new Tier4AuthorizationError("Tier 4 secondary authorization token expired");
    return preview;
}

function computeSourceHash16(text: string): string { return sha256Hex(String(text || "")).slice(0, 16); }
function resolveTemplateForTask(taskType: AiTaskType): "T1" | "T2" | "T3" | "T6" | "T7" {
    if (taskType === "question_gen") return "T7";
    if (taskType === "extract") return "T3";
    if (taskType === "format") return "T2";
    if (taskType === "summary" || taskType === "socratic") return "T1";
    return "T6";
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
        out = out.replace(/(^|[^\d])(1[3-9]\d)(\d{4})(\d{4})(?!\d)/g, "$1$2****$4");
    }

    // 4. 银行卡号 (16-19 位)
    if (options.maskBankCard) {
        out = out.replace(/(^|[^\d])([4-6]\d{3})\s?(\d{4})\s?(\d{4})\s?(\d{4,7})(?!\d)/g, "$1$2 **** **** [BANK_CARD]");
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

    // P2-5：错误消息严禁携带原始模型输出（可能含 PII/密钥），只报长度与形态类别便于排障。
    const t = String(rawText ?? ""), c = t.trim();
    throw new Error(`无法从大模型响应中解析合规 JSON length=${t.length} shape=${!c ? "empty" : /^[{[]/.test(c) ? "json_invalid" : "non_json_text"}`);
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
     * 纳入 preferredProvider / preferredTier / model / allowPublicFree 维度，防止切换渠道/模型后串缓存。
     */
    static computeKey(
        taskType: string = "chat",
        messages: Array<{ role: string; content: string }>,
        options?: {
            preferredProvider?: string;
            preferredTier?: string;
            model?: string;
            allowPublicFree?: boolean;
            source?: string;
        }
    ): string {
        const scope = options
            ? `${options.preferredProvider || ""}|${options.preferredTier || ""}|${options.model || ""}|${options.allowPublicFree === undefined ? "" : String(options.allowPublicFree)}|${options.source || ""}::`
            : "";
        const str = `${taskType}::${scope}` + messages.map((m) => `${m.role}:${m.content}`).join("||");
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
        try {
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
        } finally {
            try { await reader.cancel?.(); } catch { /* ignore */ }
            try { reader.releaseLock?.(); } catch { /* ignore */ }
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

function createLinkedAbortController(
    timeoutMs: number,
    externalSignal?: AbortSignal
): { controller: AbortController | null; cleanup: () => void } {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    if (!controller) {
        return { controller: null, cleanup: () => {} };
    }
    const timer = setTimeout(() => {
        try { controller.abort(new DOMException("Timeout", "AbortError")); } catch { controller.abort(); }
    }, timeoutMs);
    const onExternalAbort = () => {
        try { controller.abort(externalSignal?.reason ?? new DOMException("Aborted", "AbortError")); } catch { controller.abort(); }
    };
    if (externalSignal) {
        if (externalSignal.aborted) {
            onExternalAbort();
        } else if (typeof externalSignal.addEventListener === "function") {
            externalSignal.addEventListener("abort", onExternalAbort, { once: true });
        }
    }
    const cleanup = () => {
        clearTimeout(timer);
        if (externalSignal && typeof externalSignal.removeEventListener === "function") {
            externalSignal.removeEventListener("abort", onExternalAbort);
        }
    };
    return { controller, cleanup };
}

function isAbortLikeError(err: unknown, controller?: AbortController | null, externalSignal?: AbortSignal): boolean {
    if (externalSignal?.aborted || controller?.signal?.aborted) return true;
    const e = err as { name?: string; message?: string } | null | undefined;
    if (!e) return false;
    return e.name === "AbortError" || /aborted|abort/i.test(String(e.message || ""));
}

/**
 * 总预算硬闸：把「整体 maxTotalTimeoutMs」变成真正的 AbortSignal，用来在单级 provider 内部就中断请求，
 * 而不是只在每级开始前看一眼时间（旧实现最坏可拖到 ~37s）。
 * 优先使用 AbortSignal.timeout（自带定时器，不占用额外的 setTimeout 句柄）；环境不支持时退化为旧的前置判断。
 */
function createBudgetGuard(maxTotalMs: number, externalSignal?: AbortSignal): {
    signal?: AbortSignal;
    exceeded: () => boolean;
} {
    const anySig = typeof AbortSignal !== "undefined" ? (AbortSignal as any) : null;
    if (!anySig || typeof anySig.timeout !== "function") {
        return { signal: externalSignal, exceeded: () => false };
    }
    let timeoutSignal: AbortSignal;
    try {
        timeoutSignal = anySig.timeout(Math.max(1, maxTotalMs)) as AbortSignal;
    } catch {
        return { signal: externalSignal, exceeded: () => false };
    }
    let combined: AbortSignal = timeoutSignal;
    if (externalSignal) {
        if (typeof anySig.any === "function") {
            try {
                combined = anySig.any([externalSignal, timeoutSignal]) as AbortSignal;
            } catch {
                combined = timeoutSignal;
            }
        } else {
            // 老环境：用控制器把外部取消与预算超时合并，不额外创建定时器
            const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
            if (controller) {
                const onBudget = () => {
                    try { controller.abort((timeoutSignal as any).reason); } catch { controller.abort(); }
                };
                const onExternal = () => {
                    try { controller.abort((externalSignal as any).reason); } catch { controller.abort(); }
                };
                if (timeoutSignal.aborted) onBudget();
                else if (typeof timeoutSignal.addEventListener === "function") timeoutSignal.addEventListener("abort", onBudget, { once: true });
                if (externalSignal.aborted) onExternal();
                else if (typeof externalSignal.addEventListener === "function") externalSignal.addEventListener("abort", onExternal, { once: true });
                combined = controller.signal;
            }
        }
    }
    return {
        signal: combined,
        // 只有「预算到点」且「不是用户主动取消」才算预算用尽
        exceeded: () => timeoutSignal.aborted === true && externalSignal?.aborted !== true,
    };
}

const BLOCKED_AI_HOST_RE = /^(localhost|0\.|10\.|127\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|::1?$|::ffff:|f[cd]|fe[89ab]|ff)/;

function isLocalEndpointHost(hostname: string): boolean {
    const h = String(hostname || "").trim().toLowerCase().replace(/^\[|\]$/g, "");
    return h === "localhost" || h === "127.0.0.1" || h === "::1" || h === "0.0.0.0" || h.endsWith(".localhost") || h.endsWith(".local") || /^::ffff:7f00:/.test(h) || h === "::ffff:127.0.0.1";
}

function classifyRouteEgress(endpoint: string, fallback: AiRouteEgress = "third_party"): AiRouteEgress {
    const raw = String(endpoint || "").trim();
    if (!raw) return fallback;
    if (/^(local|rule|offline|inline):/i.test(raw)) return "local";
    try {
        const u = new URL(raw, "http://127.0.0.1");
        const h = u.hostname.replace(/^\[|\]$/g, "").toLowerCase();
        if (isLocalEndpointHost(h)) return "local";
        if (BLOCKED_AI_HOST_RE.test(h)) return "lan";
        return "third_party";
    } catch {
        return fallback;
    }
}

function statusText(status: number): string {
    return status === 401 ? "认证失败" : status === 403 ? "权限拒绝" : status === 404 ? "接口不存在"
        : status === 408 ? "请求超时" : status === 429 ? "请求过于频繁" : status >= 500 ? "服务端异常"
        : status >= 400 ? "请求错误" : "异常响应";
}

/** T-P2-04：提取 HTTP 429 / Retry-After，供断点续跑判断冷却时间。 */
function responseRateLimitInfo(resp: any): {httpStatus?: number; rateLimited?: boolean; retryAfterMs?: number} {
    const status = typeof resp?.status === "number" && Number.isFinite(resp.status) ? resp.status : undefined;
    let retryAfterMs: number | undefined;
    try {
        const raw = resp?.headers && typeof resp.headers.get === "function"
            ? (resp.headers.get("Retry-After") ?? resp.headers.get("retry-after"))
            : undefined;
        retryAfterMs = parseAiRetryAfterMs(raw);
    } catch { /* ignore */ }
    return {
        ...(status !== undefined ? {httpStatus: status} : {}),
        ...(status === 429 ? {rateLimited: true} : {}),
        ...(retryAfterMs !== undefined ? {retryAfterMs} : {}),
    };
}

function detectRateLimitDetails(
    history: AiChatResult["fallbackHistory"] | undefined,
    direct?: {rateLimited?: boolean; httpStatus?: number; retryAfterMs?: number; error?: string},
): {rateLimited: boolean; retryAfterMs?: number} {
    let rateLimited = direct?.rateLimited === true || direct?.httpStatus === 429;
    let retryAfterMs = typeof direct?.retryAfterMs === "number" ? direct.retryAfterMs : undefined;
    if (Array.isArray(history)) {
        for (const entry of history) {
            if (entry?.rateLimited === true || entry?.httpStatus === 429) {
                rateLimited = true;
                if (typeof entry.retryAfterMs === "number") retryAfterMs = entry.retryAfterMs;
            }
        }
    }
    if (!rateLimited && /(?:^|[^0-9])429(?:[^0-9]|$)|rate[_ -]?limit|请求过于频繁/i.test(String(direct?.error || ""))) {
        rateLimited = true;
    }
    return {rateLimited, ...(retryAfterMs !== undefined ? {retryAfterMs} : {})};
}

function resolveUserCustomChatEndpoint(baseUrl?: string): string {
    const base = String(baseUrl || "https://api.siliconflow.cn/v1").replace(/\/+$/, "");
    return base.endsWith("/chat/completions") ? base : `${base}/chat/completions`;
}

export interface SiyuanFetchFunc {
    (url: string, init?: RequestInit): Promise<Response>;
}

/**
 * 解析并提取思源内核 AI 智能体配置 (兼容 v3.8+ 多模型架构与 v3.0~v3.7 存量单配置架构)
 */
/** 2026-11-21 走查修复：AI 响应内容串化收敛。原 `String(data?.data?.content || data?.data || ...)`
 *  在 data.data 为无 content 字段的对象时输出 "[object Object]" 并被当作有效回复返回。 */
function pickAiResponseContent(data: any): string {
    const d = data?.data;
    if (typeof d === "string") return d;
    if (d && typeof d === "object" && typeof (d as any).content === "string") return (d as any).content;
    if (typeof data?.content === "string") return data.content;
    return "";
}

export function resolveSiyuanAiConfig(conf: any): {
    available: boolean;
    activeProvider?: any;
    activeModel?: string;
    isLegacy?: boolean;
} {
    const ai = conf?.ai;
    if (!ai) return { available: false };

    // 1. 优先探测思源 v3.8+ 新版多模型架构
    if (Array.isArray(ai.providers) && ai.providers.length > 0) {
        const targetModelId = ai.agent?.modelId || ai.editing?.modelId;
        let candidateProvider: any = null;
        let candidateModel = "";

        for (const p of ai.providers) {
            if (!p.enabled) continue;
            const models = Array.isArray(p.models) ? p.models : [];
            if (targetModelId) {
                const matched = models.find((m: any) => m.enabled && (m.id === targetModelId || m.name === targetModelId));
                if (matched) {
                    return {
                        available: true,
                        activeProvider: p,
                        activeModel: matched.displayName || matched.name,
                        isLegacy: false,
                    };
                }
            }
            if (!candidateProvider && models.some((m: any) => m.enabled)) {
                candidateProvider = p;
                const m = models.find((x: any) => x.enabled);
                candidateModel = m?.displayName || m?.name || "default";
            }
        }

        if (candidateProvider) {
            return {
                available: true,
                activeProvider: candidateProvider,
                activeModel: candidateModel,
                isLegacy: false,
            };
        }
    }

    // 2. 兼容思源 v3.0~v3.7 存量单配置架构
    if (ai.enable && (ai.apiKey || ai.apiProxy)) {
        return {
            available: true,
            activeModel: "siyuan-legacy-agent",
            isLegacy: true,
        };
    }

    return { available: false };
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
            return resolveSiyuanAiConfig(resJson?.data?.conf).available;
        } catch {
            return false;
        }
    }

    async probe(): Promise<{ available: boolean; activeModel: string; latencyMs: number; error?: string }> {
        const start = Date.now();
        try {
            const resp = await this.customFetch("/api/system/getConf", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({}),
            });
            if (!resp.ok) {
                return { available: false, activeModel: "", latencyMs: Date.now() - start, error: `getConf 响应异常: ${resp.status}` };
            }
            const resJson = await resp.json();
            const resolved = resolveSiyuanAiConfig(resJson?.data?.conf);
            if (!resolved.available) {
                return { available: false, activeModel: "", latencyMs: Date.now() - start, error: "思源中未启用智能体模型" };
            }

            const activeModel = resolved.activeModel || "siyuan-agent";

            // 优先使用思源 v3.8+ /api/ai/testModel 极速探针测试连通性
            if (resolved.activeProvider) {
                try {
                    const testResp = await this.customFetch("/api/ai/testModel", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            providerConfig: resolved.activeProvider,
                            model: activeModel,
                        }),
                    });
                    if (testResp.ok) {
                        const testData = await testResp.json();
                        const matched = testData?.data?.matched;
                        if (matched === true || (testData?.code === 0 && Array.isArray(testData?.data?.available) && testData.data.available.length > 0)) {
                            return {
                                available: true,
                                activeModel,
                                latencyMs: Date.now() - start,
                            };
                        }
                        if (testData?.data?.msg) {
                            return {
                                available: false,
                                activeModel,
                                latencyMs: Date.now() - start,
                                error: testData.data.msg,
                            };
                        }
                    }
                } catch {
                    // /api/ai/testModel 不可用时降级继续放行
                }
            }

            return {
                available: true,
                activeModel,
                latencyMs: Date.now() - start,
            };
        } catch (err: any) {
            return {
                available: false,
                activeModel: "",
                latencyMs: Date.now() - start,
                error: err?.message || String(err),
            };
        }
    }

    async call(payload: AiChatPayload, timeoutMs = 15000): Promise<AiChatResult> {
        const start = Date.now();
        if (payload.signal?.aborted) {
            return {
                ok: false,
                content: "",
                provider: "siyuan",
                model: "siyuan-kernel-agent",
                latencyMs: 0,
                error: "aborted",
            };
        }
        const { controller, cleanup } = createLinkedAbortController(timeoutMs, payload.signal);

        try {
            const lastMsg = payload.messages[payload.messages.length - 1]?.content || "";
            const systemMsg = payload.messages.find((m) => m.role === "system")?.content || "";
            const fullPrompt = systemMsg ? `${systemMsg}\n\n${lastMsg}` : lastMsg;

            // 1. 唯一首选流式 SSE 主链：POST /api/ai/editor/chat (v3.8.12 原生接口，支持 start/reasoning/content/truncated/error/done)
            let resp: Response | null = null;
            let fetchError: unknown = null;
            try {
                resp = await this.customFetch("/api/ai/editor/chat", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "text/event-stream",
                    },
                    body: JSON.stringify({
                        taskID: `lv-router-${start}`,
                        ids: [],
                        history: [],
                        input: fullPrompt,
                        action: payload.taskType || "chat",
                    }),
                    signal: controller?.signal,
                });
            } catch (err: any) {
                if (isAbortLikeError(err, controller, payload.signal)) {
                    throw err;
                }
                fetchError = err;
                resp = null;
            }

            // 2. 仅当 404/405 老宿主时回退至 /api/ai/chat（网络失败/取消/超时绝不重试）
            if (fetchError) throw fetchError;
            if (resp && (resp.status === 404 || resp.status === 405)) {
                if (controller?.signal?.aborted || payload.signal?.aborted) {
                    throw new DOMException("The operation was aborted", "AbortError");
                }
                resp = await this.customFetch("/api/ai/chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        prompt: fullPrompt,
                        messages: payload.messages,
                    }),
                    signal: controller?.signal,
                });
            }

            if (!resp) {
                throw new Error("思源 AI 接口无响应");
            }
            if (!resp.ok) {
                return {
                    ok: false,
                    content: "",
                    provider: "siyuan",
                    model: "siyuan-kernel-agent",
                    latencyMs: Date.now() - start,
                    error: `思源 AI 接口 HTTP 响应异常: ${resp.status}`,
                    ...responseRateLimitInfo(resp),
                };
            }

            const contentType = resp.headers?.get?.("Content-Type") || "";
            let content = "";

            // 3. 处理 SSE 流式 (text/event-stream)
            if (contentType.includes("text/event-stream") && resp.body && typeof (resp.body as any).getReader === "function") {
                const reader = (resp.body as any).getReader();
                const decoder = new TextDecoder("utf-8");
                let buffer = "";
                let currentEvent = "";
                try {
                    while (true) {
                        const { done, value } = await reader.read();
                        if (done) break;
                        buffer += decoder.decode(value, { stream: true });
                        const lines = buffer.split(/\r?\n/);
                        buffer = lines.pop() || "";
                        for (const rawLine of lines) {
                            const line = rawLine.trim();
                            if (!line) {
                                currentEvent = "";
                            } else if (line.startsWith("event:")) {
                                currentEvent = line.slice(6).trim();
                            } else if (line.startsWith("data:")) {
                                const rawData = line.slice(5).trim();
                                if (rawData === "[DONE]") continue;
                                try {
                                    const dataObj = JSON.parse(rawData);
                                    if ((currentEvent === "content" || !currentEvent) && dataObj.token) {
                                        content += dataObj.token;
                                        payload.onChunk?.(dataObj.token);
                                    } else if (currentEvent === "error" && (dataObj.msg || dataObj.message)) {
                                        throw new Error(String(dataObj.msg || dataObj.message));
                                    }
                                } catch (sseErr: any) {
                                    if (currentEvent === "error" && sseErr?.message) throw sseErr;
                                }
                            }
                        }
                    }
                } finally {
                    try { await reader.cancel?.(); } catch { /* ignore */ }
                    try { reader.releaseLock?.(); } catch { /* ignore */ }
                }
            } else if (typeof (resp as any).json === "function" && typeof (resp as any).text !== "function") {
                const data = await (resp as any).json();
                if (data && data.code !== undefined && data.code !== 0) {
                    throw new Error(data.msg || "思源 AI 服务返回业务错误");
                }
                content = pickAiResponseContent(data).trim();
            } else {
                // 4. 普通 JSON 或纯文本响应安全解析 (杜绝 Unexpected end of JSON input)
                const rawText = typeof (resp as any).text === "function" ? await resp.text() : "";
                try {
                    const data = JSON.parse(rawText);
                    if (data.code !== undefined && data.code !== 0) {
                        throw new Error(data.msg || "思源 AI 服务返回业务错误");
                    }
                    content = pickAiResponseContent(data).trim();
                } catch (parseErr: any) {
                    if (parseErr.message && !parseErr.message.includes("JSON")) {
                        throw parseErr;
                    }
                    // 若返回为缓冲型 SSE 文本流，抽取 token 拼接
                    if (rawText.includes("event:") || rawText.includes("data:")) {
                        const lines = rawText.split("\n");
                        let currentEvent = "";
                        let sseContent = "";
                        for (const rawLine of lines) {
                            const line = rawLine.trim();
                            if (line.startsWith("event:")) {
                                currentEvent = line.slice(6).trim();
                            } else if (line.startsWith("data:")) {
                                try {
                                    const dataObj = JSON.parse(line.slice(5).trim());
                                    if ((!currentEvent || currentEvent === "content") && dataObj.token) {
                                        sseContent += dataObj.token;
                                    }
                                } catch { /* ignore */ }
                            }
                        }
                        if (sseContent) content = sseContent.trim();
                    }
                    if (!content) {
                        content = rawText.trim();
                    }
                }
            }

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
                error: isAbortLikeError(err, controller, payload.signal) ? "aborted" : (err?.message || String(err)),
            };
        } finally {
            cleanup();
        }
    }
}

/**
 * Tier 2: 用户自配 API Key Provider (兼容 OpenAI 规范)
 */
export const LV_AI_TIER2_SECRET_SLOT = "lv_ai_secret_tier2_apikey";
let inMemoryTier2ApiKey = "";
let routerSecretHostSession: any = null;

/** KIT-07/08 阶段1：写入统一委托 lv-secret-host 单写入口；宿主服务不可用时才走旧兼容路径。 */
async function getRouterSecretHostSession(): Promise<any | null> {
    try {
        const w = typeof window !== "undefined" ? (window as any) : (typeof globalThis !== "undefined" ? (globalThis as any) : null);
        let svc = w?.__LV_SECRET_HOST_SERVICE__;
        if (!svc || typeof svc.installSession !== "function") {
            svc = getLvSecretHostService();
        }
        if (!svc || typeof svc.installSession !== "function") return null;
        if (!routerSecretHostSession || typeof routerSecretHostSession.saveSlots !== "function") {
            routerSecretHostSession = svc.installSession("lv-ai-router", [LV_AI_TIER2_SECRET_SLOT]);
        }
        return routerSecretHostSession;
    } catch { return null; }
}

function resolveAiGateBridge(): {
    normalizeLvPluginId?: (source?: string | null) => string;
    assertLvAiChannelAllowed: (ctx: {
        source?: string;
        pluginId?: string;
        channel?: string;
        endpoint?: string;
        url?: string;
        usesSharedKey?: boolean;
        expectedOrigin?: string;
    }) => void;
    getLvEcosystemToggles: () => { aiSiyuanOnly: boolean; aiSharedKeyAllowedPlugins: Record<string, boolean> };
    isLvPluginSharedKeyAllowed: (source?: string | null) => boolean;
} {
    const g = typeof globalThis !== "undefined" ? (globalThis as any) : null;
    const w = typeof window !== "undefined" ? (window as any) : null;
    const gate = w?.__LV_AI_GATE__ || g?.__LV_AI_GATE__;
    if (gate && !gate.__isShellBridge && typeof gate.assertLvAiChannelAllowed === "function") {
        return gate;
    }
    try {
        const dynRequire = g && typeof g.require === "function" ? g.require : (w && typeof w.require === "function" ? w.require : null);
        if (dynRequire) {
            for (const spec of ["./lv-ai-gate.ts", "./lv-ai-gate", "../lv-ai-gate.ts"]) {
                try {
                    const mod = dynRequire(spec);
                    if (mod && typeof mod.assertLvAiChannelAllowed === "function") {
                        return mod;
                    }
                } catch { /* next */ }
            }
        }
    } catch { /* fallback below */ }

    const normalizePid = (src?: string | null): string => String(src || "").trim().toLowerCase();

    const getToggles = () => {
        const allowed: Record<string, boolean> = {
            "siyuan-checkin": true, "siyuan-home": true, "siyuan-contacts": true, "siyuan-glean": true,
            "siyuan-lv-cards": true, "siyuan-exam": true, "xiaolv-common": true, "siyuan-speed-switch": true,
        };
        let aiSiyuanOnly = false;
        try {
            const p = JSON.parse(getSafeStorage()?.getItem("lv_ecosystem_toggles_v1") || "null");
            aiSiyuanOnly = p?.aiSiyuanOnly === true;
            const m = p?.aiSharedKeyAllowedPlugins;
            if (m && typeof m === "object") {
                for (const [k, v] of Object.entries(m)) {
                    const pid = normalizePid(k);
                    if (typeof v === "boolean" && typeof allowed[pid] === "boolean") allowed[pid] = v;
                }
            }
        } catch { /* ignore */ }
        return { aiSiyuanOnly, aiSharedKeyAllowedPlugins: allowed };
    };
    const isAllowed = (src?: string | null) => getToggles().aiSharedKeyAllowedPlugins[normalizePid(src)] === true;
    const safeRel = (raw?: string | null, aiOnly = true): boolean => {
        try {
            const s = decodeURIComponent(String(raw || "").trim());
            return s.startsWith(aiOnly ? "/api/ai/" : "/api/") && !/[\\?#]|\.\.|%(?:2e|5c)/i.test(s);
        } catch { return false; }
    };
    return {
        normalizeLvPluginId: normalizePid,
        getLvEcosystemToggles: getToggles,
        isLvPluginSharedKeyAllowed: isAllowed,
        assertLvAiChannelAllowed: (ctx) => {
            const t = getToggles();
            const ch = String(ctx?.channel || "").trim().toLowerCase();
            const rawUrl = String(ctx?.url || ctx?.endpoint || "").trim();
            const siyuanCh = /^siyuan(_editor|_legacy)?$/.test(ch);
            const isSiyuan = ch === "rule_fallback" || (siyuanCh ? !rawUrl || safeRel(rawUrl) : !ch && safeRel(rawUrl));
            const deny = (code: string, msg: string): never => {
                const err = new Error(msg) as Error & { code?: string };
                err.name = "LvAiPolicyBlockedError";
                err.code = code;
                throw err;
            };
            if (t.aiSiyuanOnly && !isSiyuan) deny("ai_siyuan_only", "仅允许思源本体 AI");
            if (ctx?.usesSharedKey && !isAllowed(ctx?.pluginId || ctx?.source)) deny("ai_shared_key_denied", "未授权共享 AI Key");
            if (ctx?.expectedOrigin && !isSiyuan && rawUrl) {
                let actualOrigin = "";
                try { actualOrigin = new URL(rawUrl).origin; } catch { /* ignore */ }
                if (!actualOrigin || actualOrigin !== ctx.expectedOrigin) deny("ai_origin_mismatch", "外部 AI 目标域名不一致");
            }
            if (siyuanCh) {
                if (rawUrl && !safeRel(rawUrl)) deny("ai_endpoint_blocked", "AI 端点不安全");
            } else if (!ch && rawUrl.startsWith("/") && !rawUrl.startsWith("//")) {
                if (!safeRel(rawUrl, false)) deny("ai_endpoint_blocked", "AI 端点不安全");
            }
        },
    };
}

/** KIT-08：显式/共享 apiKey 一律必须通过 source 共享白名单；无/空/未知/禁用 source 拒绝，不读取共享/宿主槽。 */
export function resolveTier2ApiKey(explicitKey?: string, source?: string): string {
    const direct = String(explicitKey || "").trim();
    const src = String(source || "").trim();
    if (!src || !resolveAiGateBridge().isLvPluginSharedKeyAllowed(src)) return "";
    if (direct) return direct;
    if (inMemoryTier2ApiKey && inMemoryTier2ApiKey.trim()) return inMemoryTier2ApiKey.trim();
    return readTier2HostSecret();
}

function readTier2HostSecret(min = 0): string {
    try {
        const w = typeof window !== "undefined" ? (window as any) : (typeof globalThis !== "undefined" ? (globalThis as any) : null);
        const pluginReader = w?.__LV_SECRET_PLUGIN__ || w?.__LV_HOST_API__?.plugin;
        if (pluginReader && typeof pluginReader.getSecret === "function") {
            const val = String(pluginReader.getSecret(LV_AI_TIER2_SECRET_SLOT) || "").trim();
            if (val.length > min) return val;
        }
        const items = w?.siyuan?.config?.secrets?.items;
        if (Array.isArray(items)) {
            const hit = items.find((it: any) => it && (it.name === LV_AI_TIER2_SECRET_SLOT || it.key === LV_AI_TIER2_SECRET_SLOT));
            if (hit && typeof hit.value === "string" && hit.value.trim().length > min) return hit.value.trim();
        }
    } catch { /* ignore */ }
    return "";
}

export function hasPersistedTier2SecretInHost(): boolean {
    return readTier2HostSecret(3).length > 3;
}

export function hasTier2SecretConfigured(explicitKey?: string): boolean {
    if (String(explicitKey || "").trim().length > 3) return true;
    return hasPersistedTier2SecretInHost();
}

/** KIT-06：统一识别 AI 闸门拒绝（跨 bundle 时不能依赖 instanceof）。 */
export function getLvAiPolicyCode(err: unknown): string | null {
    if (!err || typeof err !== "object") return null;
    const e = err as { name?: unknown; code?: unknown };
    if (e.name === "LvAiPolicyBlockedError" || e.code === "LV_AI_POLICY_BLOCKED") {
        return typeof e.code === "string" && e.code !== "LV_AI_POLICY_BLOCKED" ? e.code : "ai_policy_blocked";
    }
    if (typeof e.code === "string" && (e.code === "ai_siyuan_only" || e.code === "ai_shared_key_denied" || e.code === "ai_origin_mismatch")) {
        return e.code;
    }
    return null;
}

function isLvAiPolicyBlockedError(err: unknown): boolean {
    return getLvAiPolicyCode(err) !== null;
}

function resolveTier2AllowedHost(): string | null {
    const c = loadAiRouterConfig()?.userCustom?.baseUrl;
    const base = c === undefined ? "https://api.siliconflow.cn/v1" : typeof c === "string" ? c.trim() || "https://api.siliconflow.cn/v1" : "";
    const m = /^https?:\/\/([^/@:?#\s]+|\[[0-9a-f:]+\])(?::\d+)?(?:\/|$)/i.exec(base);
    return m ? m[1]!.toLowerCase() : null;
}

export async function saveTier2SecretToHost(
    value: string,
    fetchFunc?: typeof fetch
): Promise<{ ok: boolean; reason?: string; readOnlyFallback?: boolean }> {
    const trimmed = typeof value === "string" ? value.trim() : "";
    const w = typeof window !== "undefined" ? (window as any) : (typeof globalThis !== "undefined" ? (globalThis as any) : null);
    if (isHostReadOnly(w ?? undefined)) {
        return { ok: false, readOnlyFallback: true, reason: "readonly_or_non_admin" };
    }
    const fetchImpl = getSafeFetch(fetchFunc);
    if (!fetchImpl) {
        return { ok: false, readOnlyFallback: true, reason: "fetch_unavailable" };
    }
    const hostSession = await getRouterSecretHostSession();
    if (!hostSession) {
        return { ok: false, reason: "secret_host_unavailable" };
    }
    const allowedHost = resolveTier2AllowedHost();
    if (!allowedHost) {
        return { ok: false, reason: "invalid_allowed_hosts" };
    }
    try {
        const res = await hostSession.saveSlots(
            { [LV_AI_TIER2_SECRET_SLOT]: trimmed },
            { fetch: fetchImpl, source: "lv-ai-router", reason: "save-tier2", timeoutMs: 10000, allowedHosts: [allowedHost] }
        );
        if (res?.ok) {
            inMemoryTier2ApiKey = trimmed;
            bumpRouterAiConfigEpoch("secret_updated", { slot: LV_AI_TIER2_SECRET_SLOT });
            return { ok: true };
        }
        return {
            ok: false,
            reason: res?.reason || "secret_host_failed",
            ...(res?.readOnlyFallback ? { readOnlyFallback: true } : {}),
        };
    } catch (err: any) {
        return { ok: false, reason: err?.message || "secret_host_failed" };
    }
}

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

    isConfigured(source?: string): boolean {
        return resolveTier2ApiKey(this.config.apiKey, source).length > 3;
    }

    async call(payload: AiChatPayload, timeoutMs = 15000): Promise<AiChatResult> {
        const start = Date.now();
        let rawEndpoint = (this.config.baseUrl || "https://api.siliconflow.cn/v1").replace(/\/+$/, "");
        if (!rawEndpoint.endsWith("/chat/completions")) {
            rawEndpoint = `${rawEndpoint}/chat/completions`;
        }
        // 共享配置 userCustom.apiKey 与请求级 Key 都只按共享 Key 白名单授权（source 必须通过白名单）。
        resolveAiGateBridge().assertLvAiChannelAllowed({
            source: payload.source,
            channel: "user_custom",
            endpoint: rawEndpoint,
            usesSharedKey: true,
            expectedOrigin: payload.expectedOrigin,
        });
        const resolvedKey = resolveTier2ApiKey(this.config.apiKey, payload.source);
        if (resolvedKey.length <= 3) {
            return {
                ok: false,
                content: "",
                provider: "user_custom",
                model: this.config.model || "unknown",
                latencyMs: 0,
                error: "未配置用户自定义 API Key",
            };
        }

        if (payload.signal?.aborted) {
            return {
                ok: false,
                content: "",
                provider: "user_custom",
                model: this.config.model || "unknown",
                latencyMs: 0,
                error: "aborted",
            };
        }

        const { controller, cleanup } = createLinkedAbortController(timeoutMs, payload.signal);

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
                    "Authorization": `Bearer ${resolvedKey}`,
                },
                body: JSON.stringify(reqBody),
                signal: controller?.signal,
                redirect: "error",
            });

            if (!resp.ok) {
                return {
                    ok: false,
                    content: "",
                    provider: "user_custom",
                    model,
                    latencyMs: Date.now() - start,
                    error: `用户自配 API ${statusText(resp.status)} [HTTP ${resp.status}]`,
                    ...responseRateLimitInfo(resp),
                };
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
                error: isAbortLikeError(err, controller, payload.signal) ? "aborted" : (err?.message || String(err)),
            };
        } finally {
            cleanup();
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
        const toggles = resolveAiGateBridge().getLvEcosystemToggles();
        if (toggles.aiSiyuanOnly === true) {
            return { available: false, activeModel: "" };
        }
        try { resolveAiGateBridge().assertLvAiChannelAllowed({ channel: "ollama", endpoint: this.baseUrl }); } catch { return { available: false, activeModel: "" }; }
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
                redirect: "error",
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
        resolveAiGateBridge().assertLvAiChannelAllowed({
            source: payload.source,
            channel: "ollama",
            endpoint: this.baseUrl,
            expectedOrigin: payload.expectedOrigin,
        });
        if (payload.signal?.aborted) {
            return {
                ok: false,
                content: "",
                provider: "ollama",
                model: this.specifiedModel || "ollama",
                latencyMs: 0,
                error: "aborted",
            };
        }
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
        const { controller, cleanup } = createLinkedAbortController(timeoutMs, payload.signal);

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
                redirect: "error",
            });

            if (!resp.ok) {
                return {
                    ok: false,
                    content: "",
                    provider: "ollama",
                    model: targetModel,
                    latencyMs: Date.now() - start,
                    error: `Ollama ${statusText(resp.status)} [HTTP ${resp.status}]`,
                    ...responseRateLimitInfo(resp),
                };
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
                error: isAbortLikeError(err, controller, payload.signal) ? "aborted" : (err?.message || String(err)),
            };
        } finally {
            cleanup();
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
        resolveAiGateBridge().assertLvAiChannelAllowed({
            source: payload.source,
            channel: "public_free",
            endpoint: this.endpoints[0] || "https://text.pollinations.ai",
            expectedOrigin: payload.expectedOrigin || boundFreeOrigin(),
        });
        if (payload.signal?.aborted) {
            return {
                ok: false,
                content: "",
                provider: "public_free",
                model: "pollinations-public-tier",
                latencyMs: 0,
                error: "aborted",
            };
        }
        // 关键守卫：外发到公开免费端点前，强制在纯本地执行 PII 隐私脱敏！
        const safeMessages = sanitizeMessages(payload.messages);

        let lastError = "";
        let lastRateLimit: {httpStatus?: number; rateLimited?: boolean; retryAfterMs?: number} = {};

        for (const endpoint of this.endpoints) {
            if (payload.signal?.aborted) {
                return {
                    ok: false,
                    content: "",
                    provider: "public_free",
                    model: "pollinations-public-tier",
                    latencyMs: Date.now() - start,
                    error: "aborted",
                };
            }
            lastRateLimit = {};
            const { controller, cleanup } = createLinkedAbortController(timeoutMs, payload.signal);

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
                    },
                    body: JSON.stringify(body),
                    signal: controller?.signal,
                    redirect: "error",
                });

                if (!resp.ok) {
                    lastRateLimit = responseRateLimitInfo(resp);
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
                lastError = isAbortLikeError(err, controller, payload.signal) ? "aborted" : (err?.message || String(err));
                if (payload.signal?.aborted) break;
            } finally {
                cleanup();
            }
        }

        return {
            ok: false,
            content: "",
            provider: "public_free",
            model: "pollinations-public-tier",
            latencyMs: Date.now() - start,
            error: lastError || "所有公用免费端点均无响应",
            ...lastRateLimit,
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

        let fallbackText: string;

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
            ok: false,
            isFallback: true,
            content: fallbackText,
            provider: "rule_fallback",
            model: "local-heuristic-engine",
            latencyMs: Date.now() - start,
            error: "offline_rule_fallback",
        };
    }

    private fallbackQuestionGen(rawText: string): string {
        const clean = rawText.replace(/<[^>]+>/g, "").trim();
        const sentences = clean.split(/[。！？\n]/).filter((s) => s.trim().length > 6);
        if (sentences.length === 0) {
            return `[问] 请回忆以下核心内容的关键要点：\n[答] ${clean}`;
        }

        const defSentence = sentences.find((s) => /是指|定义为|被称为|核心特征是|主要包括/.test(s)) || sentences[0] || clean;
        // 2026-11-21 走查修复：原 `[是|是指|定义为]` 是单字符集合（{是,|,指,定,义,为}）而非多字交替，
        // 含 `|` 的句子会被误判为定义句。改分组交替。
        const match = defSentence.match(/^([^，。:：是]{2,12})(?:是指|定义为|被称为)/);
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
            // 2026-11-21 走查修复：原字符类把多字单位拆成单字符集合，英文单词（Hello/AI 等）被逐字符撕碎。
            // 改分组交替，仅剥完整的数字+单位短语。
            title: rawText.replace(/(?:\d+(?:\.\d+)?\s*)?(?:毫升|ml|分钟|min|次|个|页|小时|h|kg|斤|公里|km|每天|每日|每周|每月|工作日|隔天)/gi, "").trim() || rawText,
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

function buildHubContextInput(context: any, piiPolicy: string = "standard", maxChars = 12000): string {
    const applyMask = (s: string) => (piiPolicy === "none" ? s : maskPiiText(s));
    const headParts: string[] = [];
    const tailParts: string[] = [];
    const heading = typeof context?.parentOutlineHeading === "string" ? context.parentOutlineHeading.trim() : "";
    if (heading) headParts.push(`[大纲] ${applyMask(heading).slice(0, 300)}`);
    const prev = typeof context?.siblingContext?.prev === "string" ? context.siblingContext.prev.trim() : "";
    if (prev) headParts.push(`[上文] ${applyMask(prev).slice(0, 400)}`);
    const next = typeof context?.siblingContext?.next === "string" ? context.siblingContext.next.trim() : "";
    if (next) tailParts.push(`[下文] ${applyMask(next).slice(0, 400)}`);
    if (Array.isArray(context?.referenceLinks) && context.referenceLinks.length > 0) {
        const refs = context.referenceLinks
            .slice(0, 8)
            .map((r: unknown) => applyMask(String(r || "").trim()))
            .filter(Boolean);
        if (refs.length > 0) tailParts.push(`[引用] ${refs.join(" | ").slice(0, 600)}`);
    }
    const overhead = [...headParts, ...tailParts].reduce((acc, s) => acc + s.length + 2, 0);
    const focusRaw = applyMask(String(context?.focusBlockContent || ""));
    const focusBudget = Math.max(128, maxChars - overhead);
    const focus = focusRaw.length <= focusBudget
        ? focusRaw
        : `${focusRaw.slice(0, Math.max(0, focusBudget - 1))}…`;
    const joined = [...headParts, ...(focus ? [focus] : []), ...tailParts].join("\n\n");
    if (joined.length <= maxChars) return joined;
    return `${joined.slice(0, Math.max(0, maxChars - 1))}…`;
}

function mapPreferredTierToProvider(preferredTier?: string): AiProviderType | undefined {
    if (!preferredTier) return undefined;
    if (preferredTier === "siyuan_editor" || preferredTier === "siyuan_legacy" || preferredTier === "siyuan") return "siyuan";
    if (preferredTier === "user_custom" || preferredTier === "ollama" || preferredTier === "public_free" || preferredTier === "rule_fallback") {
        return preferredTier;
    }
    return undefined;
}

function getRouterKnownEpoch(): number {
    try {
        const w = typeof window !== "undefined" ? (window as any) : null;
        const g = typeof globalThis !== "undefined" ? (globalThis as any) : null;
        const rawW = w ? readLegacyOrSlot<number>(w, LV_SHARED_SLOTS.aiConfigRevision, "__LV_AI_CONFIG_EPOCH__") : undefined;
        const rawG = g && g !== w ? readLegacyOrSlot<number>(g, LV_SHARED_SLOTS.aiConfigRevision, "__LV_AI_CONFIG_EPOCH__") : undefined;
        const raw = rawW ?? rawG;
        return typeof raw === "number" && Number.isFinite(raw) ? raw : 0;
    } catch {
        return 0;
    }
}

function bumpRouterAiConfigEpoch(reason = "router_config_changed", detail?: Record<string, unknown>): number {
    const next = getRouterKnownEpoch() + 1;
    try {
        const w = typeof window !== "undefined" ? (window as any) : null;
        const g: any = typeof globalThis !== "undefined" ? globalThis : null;
        const hosts: any[] = [];
        if (w) hosts.push(w);
        if (g && g !== w) hosts.push(g);
        for (const host of hosts) {
            writeSharedSlot(host, LV_SHARED_SLOTS.aiConfigRevision, next, {
                ownerId: "lv-ai",
                version: next,
                legacyKey: "__LV_AI_CONFIG_EPOCH__",
                mirror: true,
            });
        }
        if (w && typeof w.dispatchEvent === "function") {
            const ev = typeof CustomEvent === "function"
                ? new CustomEvent("lv:ai-config-changed", { detail: { epoch: next, reason, ...(detail || {}) } })
                : ({ type: "lv:ai-config-changed", detail: { epoch: next, reason, ...(detail || {}) } } as unknown as Event);
            w.dispatchEvent(ev);
        }
    } catch { /* ignore */ }
    return next;
}

export class LvAiRouter {
    /** 跨 bundle 复用共享实例的协议守卫字段 */
    readonly lvAiRouterProtocol = LV_AI_ROUTER_PROTOCOL_VERSION;
    readonly lvAiRouterProtocolId = LV_AI_ROUTER_PROTOCOL_ID;

    private config: AiRouterConfig;
    private siyuanProvider: SiyuanAiProvider;
    private userCustomProvider: UserCustomAiProvider;
    private ollamaProvider: OllamaAiProvider;
    private publicFreeProvider: PublicFreeAiProvider;
    private ruleFallbackProvider: RuleFallbackProvider;
    private cache: AiResponseCache;
    private lastKnownEpoch: number;
    private configChangedCleanup?: () => void;

    private customFetchRef?: typeof fetch;

    constructor(config: AiRouterConfig = {}, fetchFunc?: typeof fetch) {
        this.config = {
            enableSiyuan: true,
            enableRuleFallback: true,
            defaultTimeoutMs: 12000,
            maxTotalTimeoutMs: 25000,
            ...config,
            publicFree: { enabled: false, ...config.publicFree },
        };
        this.customFetchRef = fetchFunc;
        this.siyuanProvider = new SiyuanAiProvider(fetchFunc as any);
        this.userCustomProvider = new UserCustomAiProvider(config.userCustom, fetchFunc);
        this.ollamaProvider = new OllamaAiProvider(config.ollama, fetchFunc);
        this.publicFreeProvider = new PublicFreeAiProvider(config.publicFree, fetchFunc);
        this.ruleFallbackProvider = new RuleFallbackProvider();
        this.cache = new AiResponseCache();
        this.lastKnownEpoch = getRouterKnownEpoch();
        if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
            const onCfgChanged = (ev: Event) => {
                this.cache.clear();
                const d = (ev as CustomEvent<{ epoch?: number }>)?.detail;
                this.lastKnownEpoch = typeof d?.epoch === "number" ? d.epoch : getRouterKnownEpoch();
            };
            window.addEventListener("lv:ai-config-changed", onCfgChanged);
            this.configChangedCleanup = () => {
                try { window.removeEventListener("lv:ai-config-changed", onCfgChanged); } catch { /* ignore */ }
            };
        }
    }

    assertTier4BatchAuthorized(plan: Tier4BatchMutationPlan | undefined, auth: Tier4BatchAuthorization | undefined): void {
        assertTier4BatchAuthorized(plan, auth);
    }

    clearCache(): void {
        this.cache.clear();
        this.lastKnownEpoch = getRouterKnownEpoch();
    }

    dispose(): void {
        try { this.configChangedCleanup?.(); } catch { /* ignore */ }
        this.configChangedCleanup = undefined;
    }

    /** 委托复用 Wave 1B lv-ai-hub.ts 统一中枢实例（在浏览器打包环境自动挂载内建兼容 Hub） */
    getHubDelegate(): any {
        const g = typeof globalThis !== "undefined" ? (globalThis as any) : null;
        if (!this.customFetchRef) {
            // 降级桩不是真 hub：不能让 __LV_AI_HUB__ 的早退锁死真 hub 升级（msg#13721 #4）。
            if (g?.__LV_AI_HUB__ && !isDegradedAiHubStub(g.__LV_AI_HUB__)) return g.__LV_AI_HUB__;
            const winHub = typeof window !== "undefined" ? (window as any).__LV_AI_HUB__ : null;
            if (winHub && !isDegradedAiHubStub(winHub)) return winHub;
        }
        try {
            const dynRequire = g && typeof g.require === "function" ? g.require : null;
            if (dynRequire) {
                const hubSpec = "./core/" + "lv-ai-hub.ts";
                const mod = dynRequire(hubSpec);
                if (mod && typeof mod.createLvAiHub === "function") {
                    return mod.createLvAiHub({
                        fetchFn: this.customFetchRef,
                        enableSiyuan: this.config.enableSiyuan,
                        enableRuleFallback: this.config.enableRuleFallback,
                        userCustom: this.config.userCustom,
                        ollama: this.config.ollama,
                        publicFree: this.config.publicFree,
                    });
                }
            }
        } catch { /* standalone single-file fallback */ }
        return this.createBuiltinHubAdapter();
    }

    private createBuiltinHubAdapter(): any {
        const stats = {
            activeRequests: 0,
            totalRequests: 0,
            fallbackCount: 0,
        };
        const runTask = async (hubPayload: any, validator?: (raw: string) => any): Promise<any> => {
            stats.activeRequests++;
            stats.totalRequests++;
            try {
                const taskType: AiTaskType = hubPayload?.taskType || "chat";
                if (isTier4BatchRequired(hubPayload || {})) {
                    assertTier4BatchAuthorized(hubPayload?.batchMutation, hubPayload?.batchAuth);
                }
                const piiPolicy = hubPayload?.piiPolicy || "standard";
                const safeText = buildHubContextInput(hubPayload?.context, piiPolicy, 12000);
                const allowFree = taskType === "block_skill" ? false : (hubPayload?.allowFreePool === true && this.config.publicFree?.enabled === true);
                const preferredProvider = mapPreferredTierToProvider(hubPayload?.preferredTier);
                const templateId = resolveTemplateForTask(taskType);
                const sourceHash = computeSourceHash16(hubPayload?.context?.focusBlockContent || "");

                if (hubPayload?.signal?.aborted) {
                    return {
                        templateId,
                        headline: "已取消，未发起写回",
                        state: "done",
                        outcome: { cancelReason: hubPayload?.cancelReasonHint || "user", completeness: 0 },
                        controls: { canStop: false, canBackground: false, canRetry: true },
                        evidence: [],
                        blocks: [],
                        actions: [],
                        meta: {
                            provider: preferredProvider === "siyuan" ? "siyuan_editor" : (preferredProvider || "siyuan_editor"),
                            model: "aborted",
                            promptId: hubPayload?.promptId || "legacy",
                            promptVersion: hubPayload?.promptVersion || 1,
                            generatedAt: new Date().toISOString(),
                            sourceHash,
                            aiSourceAttr: "editor",
                            capability: hubPayload?.capability || "L3",
                            docAttributes: hubPayload?.context?.docAttributes || hubPayload?.docAttributes || {},
                            offlineDegraded: false,
                            savedToDisk: false,
                            errorReason: "aborted",
                        },
                    };
                }

                // 单次请求级传入 allowPublicFree 与 signal，绝不改写全局单例 routerRef.config.publicFree
                const chatRes: AiChatResult = await this.chat({
                    messages: [{ role: "user", content: safeText }],
                    taskType,
                    preferredProvider,
                    preferredTier: hubPayload?.preferredTier,
                    allowPublicFree: allowFree,
                    source: hubPayload?.sourcePlugin,
                    expectedOrigin: hubPayload?.expectedOrigin,
                    signal: hubPayload?.signal,
                    onChunk: hubPayload?.onChunk,
                    capability: hubPayload?.capability,
                    promptId: hubPayload?.promptId,
                    promptVersion: hubPayload?.promptVersion,
                    piiPolicy,
                    docAttributes: hubPayload?.context?.docAttributes || hubPayload?.docAttributes,
                    requiresBatchConfirm: hubPayload?.requiresBatchConfirm,
                    batchMutation: hubPayload?.batchMutation,
                    batchAuth: hubPayload?.batchAuth,
                });

                if (hubPayload?.signal?.aborted || chatRes.error === "aborted") {
                    return {
                        templateId,
                        headline: "已取消，未发起写回",
                        state: "done",
                        outcome: { cancelReason: hubPayload?.cancelReasonHint || "user", completeness: 0 },
                        controls: { canStop: false, canBackground: false, canRetry: true },
                        evidence: [],
                        blocks: [],
                        actions: [],
                        meta: {
                            provider: chatRes.provider === "siyuan" ? "siyuan_editor" : chatRes.provider,
                            model: chatRes.model || "aborted",
                            promptId: hubPayload?.promptId || "legacy",
                            promptVersion: hubPayload?.promptVersion || 1,
                            generatedAt: new Date().toISOString(),
                            sourceHash,
                            aiSourceAttr: "editor",
                            capability: hubPayload?.capability || "L3",
                            docAttributes: hubPayload?.context?.docAttributes || hubPayload?.docAttributes || {},
                            offlineDegraded: false,
                            savedToDisk: false,
                            errorReason: "aborted",
                        },
                    };
                }

                const isRealSuccess = Boolean(chatRes.ok && !chatRes.isFallback && chatRes.provider !== "rule_fallback");
                if (!isRealSuccess) stats.fallbackCount++;
                let parsed: any;
                if (validator && chatRes.content && isRealSuccess) {
                    parsed = validator(chatRes.content);
                }
                return {
                    templateId,
                    headline: (isRealSuccess ? (chatRes.content || "AI 已完成") : `离线/未配置 (${chatRes.error || "未配置模型"})`).slice(0, 40),
                    state: isRealSuccess ? "done" : "failedFallback",
                    controls: { canStop: false, canBackground: false, canRetry: !isRealSuccess },
                    evidence: [],
                    blocks: chatRes.content ? [{ type: "markdown", text: chatRes.content }] : [],
                    actions: isRealSuccess ? [] : [{ id: "copy", label: "仅复制初稿（未保存）", kind: "copy", needsConfirm: false }],
                    meta: {
                        provider: chatRes.provider === "siyuan" ? "siyuan_editor" : chatRes.provider,
                        model: chatRes.model,
                        promptId: hubPayload?.promptId || "legacy",
                        promptVersion: hubPayload?.promptVersion || 1,
                        generatedAt: new Date().toISOString(),
                        sourceHash,
                        aiSourceAttr: "editor",
                        capability: hubPayload?.capability || "L3",
                        docAttributes: hubPayload?.context?.docAttributes || hubPayload?.docAttributes || {},
                        offlineDegraded: !isRealSuccess,
                        savedToDisk: false,
                        errorReason: isRealSuccess ? undefined : (chatRes.error || "offline_or_unconfigured"),
                        ...(chatRes.rateLimited ? {rateLimited: true, httpStatus: 429} : {}),
                        ...(chatRes.retryAfterMs !== undefined ? {retryAfterMs: chatRes.retryAfterMs} : {}),
                    },
                    parsed,
                };
            } finally {
                stats.activeRequests = Math.max(0, stats.activeRequests - 1);
            }
        };
        const resolveBlockAssistantSourcePlugin = (): string => {
            try {
                const w = typeof window !== "undefined" ? (window as unknown as Record<string, any>) : null;
                const g = typeof globalThis !== "undefined" ? (globalThis as unknown as Record<string, any>) : null;
                const leader = String(w?.__LV_BLOCK_ASSISTANT_HUB__?.leaderPlugin ?? g?.__LV_BLOCK_ASSISTANT_HUB__?.leaderPlugin ?? "").trim();
                if (leader && ["siyuan-checkin", "siyuan-home", "siyuan-contacts", "siyuan-glean", "siyuan-lv-cards", "siyuan-exam", "xiaolv-common", "siyuan-speed-switch"].includes(leader)) return leader;
            } catch { /* ignore */ }
            return "siyuan-lv-cards";
        };
        const api = {
            protocol: 200,
            runTask,
            runBlockSkill: async (skillOpts: any) => runTask({
                requestId: `blk-${skillOpts?.blockId || "0"}-${Date.now()}`,
                generationNonce: 1,
                sourcePlugin: skillOpts?.sourcePlugin || resolveBlockAssistantSourcePlugin(),
                capability: skillOpts?.capability || "L3",
                taskType: "block_skill",
                promptId: `block-skill:${skillOpts?.skillId || "default"}`,
                promptVersion: 1,
                context: {
                    focusBlockContent: skillOpts?.focusBlockContent || `[${skillOpts?.blockType || "block"}] ${skillOpts?.blockId || "0"}`,
                    docAttributes: { blockId: skillOpts?.blockId || "", blockType: skillOpts?.blockType || "" },
                },
                piiPolicy: skillOpts?.piiPolicy || "standard",
                allowFreePool: false,
                requiresBatchConfirm: skillOpts?.requiresBatchConfirm,
                batchMutation: skillOpts?.batchMutation,
                batchAuth: skillOpts?.batchAuth,
                expectedOrigin: skillOpts?.expectedOrigin,
                cancelReasonHint: skillOpts?.cancelReasonHint,
                signal: skillOpts?.signal,
                onChunk: skillOpts?.onChunk,
            }),
            probeAllTiers: () => this.testAllTiers(),
            getStats: () => ({ ...stats }),
            updateOptions: (patch: Partial<AiRouterConfig>) => this.updateConfig(patch),
        };
        return api;
    }

    /** T-P2-04：纯本地跑前预估（不发网络请求，不读密钥）。 */
    estimateRun(payload: AiRouterEstimatePayload = {}): AiRunEstimate {
        const source = payload && typeof payload === "object" ? payload : {};
        const route = describeAiRoute(this.config, {
            preferredProvider: source.preferredProvider,
            preferredTier: source.preferredTier,
            allowPublicFree: source.allowPublicFree,
            source: source.source,
        });
        const firstHop = route.hops.find((hop) => hop.provider !== "rule_fallback") || route.hops[0];
        const contextText = source.context ? buildHubContextInput(source.context, source.piiPolicy || "standard", 12000) : "";
        return estimateAiRun({
            text: typeof source.text === "string" ? source.text : (contextText || undefined),
            messages: source.messages,
            model: source.model || firstHop?.model || "unknown",
            maxTokens: source.maxTokens,
            requestCount: source.requestCount,
            routeCount: source.routeCount ?? Math.max(1, route.hops.length),
            inputPricePer1k: source.inputPricePer1k,
            outputPricePer1k: source.outputPricePer1k,
            latencyPerHopMs: source.latencyPerHopMs,
        });
    }

    /** T-P2-04：统一脱敏原文预览入口（strict/standard/none + 有界截断）。 */
    previewRun(payload: {text?: string; messages?: readonly AiRunMessageLike[]; piiPolicy?: AiPreviewPolicy; maxChars?: number} = {}): AiRedactedPreview {
        return buildAiRedactedPreview({
            text: payload.text,
            messages: payload.messages,
            policy: payload.piiPolicy === "strict" || payload.piiPolicy === "none" ? payload.piiPolicy : "standard",
            maxChars: payload.maxChars,
        });
    }

    private attachChatRunGuards(result: AiChatResult, payload: AiChatPayload): AiChatResult {
        const out: AiChatResult = {...result};
        const previewText = typeof payload.previewText === "string" ? payload.previewText : undefined;
        out.estimate = this.estimateRun(payload);
        out.preview = this.previewRun({
            text: previewText,
            messages: previewText === undefined ? payload.messages : undefined,
            piiPolicy: payload.piiPolicy,
            maxChars: payload.previewMaxChars,
        });
        const provenance = buildAiSourceProvenance({
            sourceBlockId: payload.sourceBlockId,
            sourceDocId: payload.sourceDocId,
            sourceTitle: payload.sourceTitle,
            content: previewText ?? payload.messages.map((m) => m.content).join("\n"),
        });
        if (provenance) {
            out.sourceProvenance = provenance;
            out.sourceAttrs = buildAiSourceAttrs(provenance);
        }
        if (!result.ok) {
            const rate = detectRateLimitDetails(result.fallbackHistory, {
                rateLimited: result.rateLimited,
                httpStatus: result.httpStatus,
                retryAfterMs: result.retryAfterMs,
                error: result.error,
            });
            if (rate.rateLimited) {
                out.rateLimited = true;
                out.httpStatus = 429;
                if (rate.retryAfterMs !== undefined) out.retryAfterMs = rate.retryAfterMs;
            }
        }
        return out;
    }

    private attachTaskRunGuards(card: any, hubPayload: any): any {
        if (!card || typeof card !== "object") return card;
        const piiPolicy: AiPreviewPolicy = hubPayload?.piiPolicy === "strict" || hubPayload?.piiPolicy === "none" ? hubPayload.piiPolicy : "standard";
        const context = hubPayload?.context && typeof hubPayload.context === "object" ? hubPayload.context : {};
        const rawPreviewText = typeof hubPayload?.previewText === "string"
            ? hubPayload.previewText
            : String(context.focusBlockContent || "");
        const guardText = rawPreviewText || buildHubContextInput(context, piiPolicy, 12000);
        const preview = buildAiRedactedPreview({ text: guardText, policy: piiPolicy, maxChars: hubPayload?.previewMaxChars });
        const estimate = this.estimateRun({
            text: guardText,
            maxTokens: hubPayload?.maxTokens,
            preferredProvider: mapPreferredTierToProvider(hubPayload?.preferredTier),
            preferredTier: hubPayload?.preferredTier,
            allowPublicFree: hubPayload?.allowFreePool === true,
            source: hubPayload?.sourcePlugin,
            expectedOrigin: hubPayload?.expectedOrigin,
            inputPricePer1k: hubPayload?.inputPricePer1k,
            outputPricePer1k: hubPayload?.outputPricePer1k,
        });
        const docAttrs = context.docAttributes && typeof context.docAttributes === "object" ? context.docAttributes : {};
        const provenance = buildAiSourceProvenance({
            sourceBlockId: hubPayload?.sourceBlockId ?? context.sourceBlockId ?? context.focusBlockId ?? context.blockId ?? docAttrs.blockId,
            sourceDocId: hubPayload?.sourceDocId ?? context.sourceDocId ?? context.docId ?? docAttrs.docId ?? docAttrs.rootID,
            sourceTitle: hubPayload?.sourceTitle ?? context.sourceTitle ?? context.title,
            content: rawPreviewText || guardText,
        });
        const meta: Record<string, any> = {...(card.meta && typeof card.meta === "object" ? card.meta : {})};
        if (!meta.estimate) meta.estimate = estimate;
        if (!meta.preview) meta.preview = preview;
        if (provenance) {
            meta.sourceProvenance = provenance;
            meta.sourceAttrs = buildAiSourceAttrs(provenance);
        }
        const errorText = String(meta.errorReason || card.error || "");
        const rate = detectRateLimitDetails(undefined, {
            rateLimited: meta.rateLimited === true,
            httpStatus: meta.httpStatus === 429 ? 429 : undefined,
            retryAfterMs: typeof meta.retryAfterMs === "number" ? meta.retryAfterMs : undefined,
            error: errorText,
        });
        if (rate.rateLimited) {
            meta.rateLimited = true;
            meta.httpStatus = 429;
            if (rate.retryAfterMs !== undefined) meta.retryAfterMs = rate.retryAfterMs;
        }
        return {...card, meta};
    }

    async runTask(hubPayload: any, validator?: (raw: string) => any): Promise<any> {
        if (isTier4BatchRequired(hubPayload || {})) {
            assertTier4BatchAuthorized(hubPayload?.batchMutation, hubPayload?.batchAuth);
        }
        const hub = this.getHubDelegate();
        if (hub && typeof hub.runTask === "function") {
            const card = await hub.runTask(hubPayload, validator);
            return this.attachTaskRunGuards(card, hubPayload);
        }
        const piiPolicy = hubPayload?.piiPolicy || "standard";
        const safeText = buildHubContextInput(hubPayload?.context, piiPolicy, 12000);
        const allowFree = hubPayload?.allowFreePool === true && this.config.publicFree?.enabled === true;
        const taskType: AiTaskType = hubPayload?.taskType || "chat";
        const chatRes = await this.chat({
            messages: [{ role: "user", content: safeText }],
            taskType,
            preferredProvider: mapPreferredTierToProvider(hubPayload?.preferredTier),
            preferredTier: hubPayload?.preferredTier,
            allowPublicFree: allowFree,
            signal: hubPayload?.signal,
            onChunk: hubPayload?.onChunk,
            source: hubPayload?.sourcePlugin,
            expectedOrigin: hubPayload?.expectedOrigin,
            capability: hubPayload?.capability,
            promptId: hubPayload?.promptId,
            promptVersion: hubPayload?.promptVersion,
            piiPolicy,
            docAttributes: hubPayload?.context?.docAttributes || hubPayload?.docAttributes,
            requiresBatchConfirm: hubPayload?.requiresBatchConfirm,
            batchMutation: hubPayload?.batchMutation,
            batchAuth: hubPayload?.batchAuth,
        });
        const card: any = {
            templateId: resolveTemplateForTask(taskType),
            headline: (chatRes.content || "").slice(0, 40),
            state: chatRes.ok ? "done" : "failedFallback",
            controls: { canStop: false, canBackground: false, canRetry: true },
            evidence: [],
            blocks: chatRes.content ? [{ type: "markdown", text: chatRes.content }] : [],
            actions: [],
            meta: {
                provider: chatRes.provider === "siyuan" ? "siyuan_editor" : chatRes.provider,
                model: chatRes.model,
                promptId: hubPayload?.promptId || "legacy",
                promptVersion: hubPayload?.promptVersion || 1,
                generatedAt: new Date().toISOString(),
                sourceHash: computeSourceHash16(hubPayload?.context?.focusBlockContent || ""),
                aiSourceAttr: "editor",
                capability: hubPayload?.capability || "L3",
                docAttributes: hubPayload?.context?.docAttributes || hubPayload?.docAttributes || {},
                ...(chatRes.rateLimited ? {rateLimited: true, httpStatus: 429} : {}),
                ...(chatRes.retryAfterMs !== undefined ? {retryAfterMs: chatRes.retryAfterMs} : {}),
            },
            parsed: validator && chatRes.content ? validator(chatRes.content) : undefined,
        };
        return this.attachTaskRunGuards(card, hubPayload);
    }

    /**
     * T-P2-04：批任务 429 断点续跑。检查点只存条目身份/进度/重试时间，不存原文；
     * 429 时保存进度并停在该条，冷却后仅续跑未完成项，绝不重放已完成项。
     */
    async runTaskBatch(hubPayloads: any[], options: AiBatchRunOptions = {}): Promise<AiBatchRunResult> {
        const payloads = Array.isArray(hubPayloads) ? hubPayloads : [];
        const now = typeof options.now === "function" ? options.now : () => Date.now();
        if (payloads.length === 0 || payloads.length > 200) {
            return { ok: false, reason: "empty", checkpoint: null, pendingIds: [], results: [] };
        }
        const ids: string[] = [];
        const byId = new Map<string, any>();
        for (let i = 0; i < payloads.length; i++) {
            const payload = payloads[i];
            const id = String(payload?.itemId ?? payload?.requestId ?? `item-${i + 1}`);
            if (!id || byId.has(id)) {
                return { ok: false, reason: "invalid", checkpoint: null, pendingIds: [], results: [] };
            }
            ids.push(id);
            byId.set(id, payload);
        }
        let checkpoint: AiRunCheckpoint;
        if (options.checkpoint !== undefined) {
            const parsed = parseAiRunCheckpoint(options.checkpoint);
            if (!parsed || parsed.items.length !== ids.length || parsed.items.some((item, i) => item.id !== ids[i])) {
                return { ok: false, reason: "invalid", checkpoint: null, pendingIds: [], results: [] };
            }
            const resumed = resumeAiRunCheckpoint(parsed, { now: now(), force: options.forceResume === true });
            if (!resumed.ok) {
                if (resumed.reason === "wait") {
                    return {
                        ok: false,
                        reason: "wait",
                        checkpoint: parsed,
                        pendingIds: resumed.pendingIds,
                        results: [],
                        rateLimited: true,
                        ...(resumed.retryAfterMs !== undefined ? { retryAfterMs: resumed.retryAfterMs } : {}),
                    };
                }
                return {
                    ok: resumed.reason === "completed",
                    reason: resumed.reason === "completed" ? "completed" : "invalid",
                    checkpoint: resumed.checkpoint || parsed,
                    pendingIds: [],
                    results: [],
                };
            }
            checkpoint = resumed.checkpoint!;
        } else {
            try {
                checkpoint = createAiRunCheckpoint({
                    id: options.batchId || `batch-${now()}`,
                    itemIds: ids,
                    taskType: typeof payloads[0]?.taskType === "string" ? payloads[0].taskType : undefined,
                    sourceBlockId: payloads[0]?.sourceBlockId || payloads[0]?.context?.sourceBlockId,
                    now: now(),
                });
            } catch {
                return { ok: false, reason: "invalid", checkpoint: null, pendingIds: [], results: [] };
            }
        }
        const results: AiBatchRunItemResult[] = [];
        let pendingIds = checkpoint.items.filter((item) => !item.done).map((item) => item.id);
        for (const itemId of [...pendingIds]) {
            if (options.signal?.aborted) {
                return {
                    ok: false,
                    reason: "aborted",
                    checkpoint,
                    pendingIds: checkpoint.items.filter((item) => !item.done).map((item) => item.id),
                    results,
                };
            }
            let card: any;
            try {
                card = await this.runTask(byId.get(itemId), options.validator);
            } catch (err) {
                checkpoint = markAiCheckpointItemFailed(checkpoint, itemId, {
                    now: now(),
                    error: err instanceof Error ? err.message : String(err),
                    retryable: true,
                });
                return {
                    ok: false,
                    reason: "failed",
                    checkpoint,
                    pendingIds: checkpoint.items.filter((item) => !item.done).map((item) => item.id),
                    results,
                };
            }
            results.push({ id: itemId, card });
            const meta = card?.meta && typeof card.meta === "object" ? card.meta : {};
            if (meta.rateLimited === true || meta.httpStatus === 429) {
                const markNow = now();
                checkpoint = markAiCheckpointRateLimited(checkpoint, {
                    now: markNow,
                    retryAfterMs: typeof meta.retryAfterMs === "number" ? meta.retryAfterMs : undefined,
                    error: String(meta.errorReason || "rate_limited_429"),
                });
                return {
                    ok: false,
                    reason: "rate_limited",
                    checkpoint,
                    pendingIds: checkpoint.items.filter((item) => !item.done).map((item) => item.id),
                    results,
                    rateLimited: true,
                    ...(checkpoint.nextRetryAt !== undefined ? { retryAfterMs: Math.max(0, checkpoint.nextRetryAt - now()) } : {}),
                };
            }
            if (card?.outcome?.cancelReason || options.signal?.aborted) {
                return {
                    ok: false,
                    reason: "aborted",
                    checkpoint,
                    pendingIds: checkpoint.items.filter((item) => !item.done).map((item) => item.id),
                    results,
                };
            }
            const text = Array.isArray(card?.blocks)
                ? card.blocks.map((b: any) => String(b?.text || "")).join("\n")
                : String(card?.headline || "");
            if (card?.state === "done" && meta.offlineDegraded !== true) {
                checkpoint = markAiCheckpointItemDone(checkpoint, itemId, { now: now(), digest: digestAiText(text) });
                continue;
            }
            checkpoint = markAiCheckpointItemFailed(checkpoint, itemId, {
                now: now(),
                error: String(meta.errorReason || card?.headline || "failed"),
                retryable: true,
            });
            return {
                ok: false,
                reason: "failed",
                checkpoint,
                pendingIds: checkpoint.items.filter((item) => !item.done).map((item) => item.id),
                results,
            };
        }
        pendingIds = checkpoint.items.filter((item) => !item.done).map((item) => item.id);
        return {
            ok: checkpoint.status === "completed" && pendingIds.length === 0,
            reason: checkpoint.status === "completed" ? "completed" : "aborted",
            checkpoint,
            pendingIds,
            results,
        };
    }

    static cleanAndParseJson = cleanAndParseJson;
    static maskPiiText = maskPiiText;

    updateConfig(newConfig: Partial<AiRouterConfig>): void {
        const shouldBumpEpoch =
            newConfig.preferredProvider !== undefined ||
            newConfig.userCustom !== undefined ||
            newConfig.ollama !== undefined ||
            newConfig.publicFree !== undefined ||
            newConfig.enableSiyuan !== undefined;
        this.applyConfig(newConfig, shouldBumpEpoch ? "router_update_config" : undefined);
    }

    /**
     * 配置热更：外部（其他 bundle / 设置页）写入 localStorage 并广播 lv:ai-config-changed 后，
     * 真正重读配置并重建各 Provider 实例，而不是只清缓存。
     * 返回 false 表示本地没有共享配置（保持当前实例配置不变）。
     */
    reloadFromStorage(epoch?: number): boolean {
        const storage = getSafeStorage();
        let raw: string | null;
        try {
            raw = storage ? storage.getItem(LV_AI_ROUTER_STORAGE_KEY) : null;
        } catch {
            raw = null;
        }
        if (!raw) {
            this.cache.clear();
            this.lastKnownEpoch = typeof epoch === "number" ? epoch : getRouterKnownEpoch();
            return false;
        }
        const fresh = loadAiRouterConfig();
        this.applyConfig(fresh, undefined);
        this.lastKnownEpoch = typeof epoch === "number" ? epoch : getRouterKnownEpoch();
        return true;
    }

    private applyConfig(nextConfig: Partial<AiRouterConfig>, bumpReason?: string): void {
        this.config = {
            ...this.config,
            ...nextConfig,
            publicFree: { enabled: false, ...this.config.publicFree, ...(nextConfig.publicFree || {}) },
        };
        // 始终重建 Provider：配置热更时 endpoint/model/key 变化必须立刻生效
        this.userCustomProvider = new UserCustomAiProvider(this.config.userCustom, this.customFetchRef);
        this.ollamaProvider = new OllamaAiProvider(this.config.ollama, this.customFetchRef);
        this.publicFreeProvider = new PublicFreeAiProvider(this.config.publicFree, this.customFetchRef);
        this.cache.clear();
        if (bumpReason) {
            bumpRouterAiConfigEpoch(bumpReason);
        }
        this.lastKnownEpoch = getRouterKnownEpoch();
    }

    getConfig(): AiRouterConfig {
        return { ...this.config };
    }

    /** 只读预检：返回当前实例「实际会尝试的顺序链」，与 chat() 的瀑布顺序保持一致 */
    describeRoute(query: AiRouteQuery = {}): AiRoutePlan {
        return describeAiRoute(this.config, query);
    }

    /** 一键测试指定通道的连通性与响应延迟 */
    async testChannel(provider: AiProviderType, source?: string): Promise<{ ok: boolean; latencyMs: number; error?: string; model?: string }> {
        const testPayload: AiChatPayload = {
            messages: [{ role: "user", content: "ping" }],
            timeoutMs: 8000,
            taskType: "chat",
            source,
        };
        try {
            const res = await this.invokeSingleProvider(provider, testPayload, 8000);
            return {
                ok: res.ok,
                latencyMs: res.latencyMs,
                error: res.error,
                model: res.model,
            };
        } catch (err) {
            const policyCode = getLvAiPolicyCode(err);
            return {
                ok: false,
                latencyMs: 0,
                error: policyCode ? "ai_policy_blocked" : (err instanceof Error ? err.message : String(err)),
            };
        }
    }

    /** 探测 Tier 1: 思源智能体连通性 */
    async probeTier1(_timeoutMs?: number): Promise<TierProbeResult> {
        const start = Date.now();
        try {
            const probeRes = await this.siyuanProvider.probe();
            if (!probeRes.available) {
                return {
                    provider: "siyuan",
                    tier: 1,
                    tierName: "思源内核智能体",
                    ok: false,
                    latencyMs: Date.now() - start,
                    error: probeRes.error || "思源设置中未启用智能体或未配置Key",
                    statusText: probeRes.error ? probeRes.error.slice(0, 24) : "未配置",
                };
            }
            return {
                provider: "siyuan",
                tier: 1,
                tierName: "思源内核智能体",
                ok: true,
                latencyMs: probeRes.latencyMs,
                model: probeRes.activeModel || "siyuan-kernel-agent",
                statusText: `${probeRes.activeModel} (${probeRes.latencyMs}ms)`,
            };
        } catch (err: any) {
            return {
                provider: "siyuan",
                tier: 1,
                tierName: "思源内核智能体",
                ok: false,
                latencyMs: Date.now() - start,
                error: err?.message || String(err),
                statusText: "探测失败",
            };
        }
    }

    /** 探测 Tier 2: 用户自配商用 Key */
    async probeTier2(timeoutMs = 6000, source?: string): Promise<TierProbeResult> {
        const start = Date.now();
        if (resolveAiGateBridge().getLvEcosystemToggles().aiSiyuanOnly === true) {
            return {
                provider: "user_custom",
                tier: 2,
                tierName: "自配商用 Key",
                ok: false,
                latencyMs: 0,
                error: "ai_siyuan_only",
                statusText: "仅思源AI模式已拦截",
            };
        }
        if (!this.userCustomProvider.isConfigured(source)) {
            const denied = Boolean(source) && !resolveAiGateBridge().isLvPluginSharedKeyAllowed(source);
            return {
                provider: "user_custom",
                tier: 2,
                tierName: "自配商用 Key",
                ok: false,
                latencyMs: 0,
                error: denied ? "ai_shared_key_denied" : "未配置 API Key",
                statusText: denied ? "共享 Key 未授权" : "未配置",
            };
        }
        try {
            const res = await this.userCustomProvider.call({ messages: [{ role: "user", content: "ping" }], taskType: "chat", source }, timeoutMs);
            return {
                provider: "user_custom",
                tier: 2,
                tierName: "自配商用 Key",
                ok: res.ok,
                latencyMs: res.latencyMs,
                model: res.model,
                error: res.error,
                statusText: res.ok ? `${res.latencyMs}ms` : (res.error || "连接失败"),
            };
        } catch (err: any) {
            const policyCode = getLvAiPolicyCode(err);
            return {
                provider: "user_custom",
                tier: 2,
                tierName: "自配商用 Key",
                ok: false,
                latencyMs: Date.now() - start,
                error: policyCode ? "ai_policy_blocked" : (err?.message || String(err)),
                statusText: policyCode ? "被隐私闸门拦截" : "连接异常",
            };
        }
    }

    /** 探测 Tier 3: 本地 Ollama 引擎 */
    async probeTier3(): Promise<TierProbeResult> {
        const start = Date.now();
        if (resolveAiGateBridge().getLvEcosystemToggles().aiSiyuanOnly === true) {
            return {
                provider: "ollama",
                tier: 3,
                tierName: "本地 Ollama",
                ok: false,
                latencyMs: 0,
                error: "ai_siyuan_only",
                statusText: "仅思源AI模式已拦截",
            };
        }
        try {
            const probeRes = await this.ollamaProvider.probe(true);
            if (!probeRes.available) {
                return {
                    provider: "ollama",
                    tier: 3,
                    tierName: "本地 Ollama",
                    ok: false,
                    latencyMs: Date.now() - start,
                    error: "本地 11434 端口未启动或未拉取模型",
                    statusText: "离线未启动",
                };
            }
            return {
                provider: "ollama",
                tier: 3,
                tierName: "本地 Ollama",
                ok: true,
                latencyMs: Date.now() - start,
                model: probeRes.activeModel,
                statusText: `${probeRes.activeModel} (${Date.now() - start}ms)`,
            };
        } catch (err: any) {
            return {
                provider: "ollama",
                tier: 3,
                tierName: "本地 Ollama",
                ok: false,
                latencyMs: Date.now() - start,
                error: err?.message || String(err),
                statusText: "离线",
            };
        }
    }

    /** 探测第 4 级: 公开免密免费通道（默认关闭，需手动开启） */
    async probeTier4(timeoutMs = 6000): Promise<TierProbeResult> {
        const start = Date.now();
        if (resolveAiGateBridge().getLvEcosystemToggles().aiSiyuanOnly === true) {
            return {
                provider: "public_free",
                tier: 4,
                tierName: "免费公用池",
                ok: false,
                latencyMs: 0,
                error: "ai_siyuan_only",
                statusText: "仅思源AI模式已拦截",
            };
        }
        if (this.config.publicFree?.enabled !== true) {
            return {
                provider: "public_free",
                tier: 4,
                tierName: "免费公用池",
                ok: false,
                latencyMs: 0,
                error: "默认关闭（需在设置中手动开启）",
                statusText: "默认关闭",
            };
        }
        try {
            const res = await this.publicFreeProvider.call({ messages: [{ role: "user", content: "ping" }], taskType: "chat" }, timeoutMs);
            return {
                provider: "public_free",
                tier: 4,
                tierName: "免费公用池",
                ok: res.ok,
                latencyMs: res.latencyMs,
                model: res.model,
                error: res.error,
                statusText: res.ok ? `${res.latencyMs}ms` : (res.error || "网络波动"),
            };
        } catch (err: any) {
            return {
                provider: "public_free",
                tier: 4,
                tierName: "免费公用池",
                ok: false,
                latencyMs: Date.now() - start,
                error: err?.message || String(err),
                statusText: "异常",
            };
        }
    }

    /** 探测 Tier 5: 离线规则兜底 */
    probeTier5(): TierProbeResult {
        const start = Date.now();
        this.ruleFallbackProvider.call({ messages: [{ role: "user", content: "ping" }], taskType: "chat" });
        return {
            provider: "rule_fallback",
            tier: 5,
            tierName: "离线规则兜底",
            ok: true,
            latencyMs: Date.now() - start,
            model: "local-heuristic-engine",
            statusText: "始终就绪 (1ms)",
        };
    }

    /** 一键测试全部 5 级通道的连通性与响应延迟 */
    async testAllTiers(timeoutMs = 6000): Promise<Record<AiProviderType, TierProbeResult>> {
        const [siyuan, user_custom, ollama, public_free] = await Promise.all([
            this.probeTier1(timeoutMs),
            this.probeTier2(timeoutMs),
            this.probeTier3(),
            this.probeTier4(timeoutMs),
        ]);
        const rule_fallback = this.probeTier5();
        return { siyuan, user_custom, ollama, public_free, rule_fallback };
    }

    async chat(payload: AiChatPayload): Promise<AiChatResult> {
        const result = await this.chatCore(payload);
        return this.attachChatRunGuards(result, payload);
    }

    private async chatCore(payload: AiChatPayload): Promise<AiChatResult> {
        const start = Date.now();
        const fallbackHistory: Array<{ provider: AiProviderType; error: string; latencyMs: number; policyCode?: string; httpStatus?: number; rateLimited?: boolean; retryAfterMs?: number }> = [];
        const singleTimeout = payload.timeoutMs || this.config.defaultTimeoutMs || 12000;
        const maxTotalTime = this.config.maxTotalTimeoutMs || 25000;
        const effectivePreferred = payload.preferredProvider || this.config.preferredProvider;
        const allowPublicFreeForReq = payload.allowPublicFree !== undefined
            ? (payload.allowPublicFree === true && this.config.publicFree?.enabled === true)
            : (this.config.publicFree?.enabled === true);
        // 「强制纯离线规则」：显式选择规则通道（preferredProvider 或 preferredTier）时，永远给调用方一份可用的本地草稿。
        // 保留 ok:false / isFallback:true 的诚实标记，但 content 必须非空，绝不能把用户丢进「未配置可用 AI」的空错误。
        const forcedOffline = effectivePreferred === "rule_fallback" || payload.preferredTier === "rule_fallback";

        if (payload.signal?.aborted) {
            return {
                ok: false,
                isFallback: false,
                content: "",
                provider: effectivePreferred || "siyuan",
                model: "aborted",
                latencyMs: 0,
                error: "aborted",
                fallbackHistory,
            };
        }

        if (forcedOffline) {
            return this.buildOfflineDraft(payload, "forced_offline_rule", fallbackHistory, start);
        }

        // 总预算硬闸：把 maxTotalTimeoutMs 变成真正的 AbortSignal，在当前 provider 内部就中断（不再只在每级前检查）
        const budget = createBudgetGuard(maxTotalTime, payload.signal);
        const routePayload: AiChatPayload = budget.signal && budget.signal !== payload.signal
            ? { ...payload, signal: budget.signal }
            : payload;
        const budgetResult = () => this.buildOfflineDraft(
            routePayload,
            `总预算 ${maxTotalTime}ms 已用尽，已中断在线通道并生成本地离线草稿`,
            fallbackHistory,
            start
        );

        // 1. 先做隐私/共享 Key 闸门校验，再按规范化 source/渠道/模型读 LRU 缓存
        const gateBridge = resolveAiGateBridge();
        const aiSiyuanOnly = gateBridge.getLvEcosystemToggles().aiSiyuanOnly === true;
        const normalizedSource = gateBridge.normalizeLvPluginId ? gateBridge.normalizeLvPluginId(payload.source) : String(payload.source || "").trim().toLowerCase();
        const preferredEndpoint =
            effectivePreferred === "user_custom" ? (this.config.userCustom?.baseUrl || "https://api.siliconflow.cn/v1") :
            effectivePreferred === "ollama" ? (this.config.ollama?.baseUrl || "http://127.0.0.1:11434") :
            (this.config.publicFree?.endpoint || "https://text.pollinations.ai");
        const externalPreferred = effectivePreferred === "user_custom" || effectivePreferred === "ollama" || effectivePreferred === "public_free";
        let preCachePolicyError: unknown = null;
        if (externalPreferred) {
            try {
                gateBridge.assertLvAiChannelAllowed({
                    source: payload.source, channel: effectivePreferred, endpoint: preferredEndpoint,
                    usesSharedKey: effectivePreferred === "user_custom",
                    expectedOrigin: payload.expectedOrigin,
                });
            } catch (err) {
                if (!isLvAiPolicyBlockedError(err)) throw err;
                preCachePolicyError = err;
            }
        }
        const activeModelHint =
            effectivePreferred === "user_custom" ? (this.config.userCustom?.model || "") :
            effectivePreferred === "ollama" ? (this.config.ollama?.model || "") :
            effectivePreferred === "public_free" ? (this.config.publicFree?.fallbackModel || "") :
            `${this.config.userCustom?.model || ""}|${this.config.ollama?.model || ""}|${effectivePreferred || ""}`;
        const cacheKey = AiResponseCache.computeKey(payload.taskType, payload.messages, {
            preferredProvider: effectivePreferred || "auto",
            preferredTier: payload.preferredTier || "",
            model: activeModelHint,
            allowPublicFree: allowPublicFreeForReq,
            source: normalizedSource + (effectivePreferred === "public_free" || allowPublicFreeForReq ? "|" + boundFreeOrigin() : ""),
        });
        const sharedAllowed = gateBridge.isLvPluginSharedKeyAllowed(payload.source);
        if (!payload.stream && !preCachePolicyError && sharedAllowed) {
            const curEpoch = getRouterKnownEpoch();
            if (curEpoch !== this.lastKnownEpoch) {
                this.cache.clear();
                this.lastKnownEpoch = curEpoch;
            }
            const cached = this.cache.get(cacheKey);
            if (cached && !(aiSiyuanOnly && cached.provider !== "siyuan" && cached.provider !== "rule_fallback")) {
                payload.onChunk?.(cached.content);
                return cached;
            }
        }

        // 2. 若用户指定首选通道，优先调度（含单一真相隐私闸门硬校验）
        const pushPolicyBlock = (provider: AiProviderType, err: unknown): string => {
            const policyCode = getLvAiPolicyCode(err) || "ai_policy_blocked";
            fallbackHistory.push({ provider, error: "ai_policy_blocked", latencyMs: 0, policyCode });
            return policyCode;
        };
        if (effectivePreferred) {
            let preferredBlockedByPolicy = false;
            if (externalPreferred && preCachePolicyError) {
                pushPolicyBlock(effectivePreferred, preCachePolicyError);
                preferredBlockedByPolicy = true;
            }
            if (preferredBlockedByPolicy) {
                // KIT-06：首选外部通道被隐私闸门拒绝时记录 blocked hop，继续默认瀑布/本地规则降级。
            } else if (effectivePreferred === "public_free" && !allowPublicFreeForReq) {
                fallbackHistory.push({
                    provider: "public_free",
                    error: "免费公用池默认关闭",
                    latencyMs: 0,
                });
            } else {
                let res: AiChatResult | null = null;
                try {
                    res = await this.invokeSingleProvider(effectivePreferred, routePayload, singleTimeout);
                } catch (err) {
                    if (isLvAiPolicyBlockedError(err)) {
                        pushPolicyBlock(effectivePreferred, err);
                        res = null;
                    } else {
                        res = {
                            ok: false,
                            isFallback: false,
                            content: "",
                            provider: effectivePreferred,
                            model: "unknown",
                            latencyMs: 0,
                            error: err instanceof Error ? err.message : String(err),
                        };
                    }
                }
                if (res) {
                    if (res.ok) {
                        this.cache.set(cacheKey, res);
                        return res;
                    }
                    if (budget.exceeded()) {
                        return budgetResult();
                    }
                    if (payload.signal?.aborted) {
                        return {
                            ok: false,
                            isFallback: false,
                            content: "",
                            provider: effectivePreferred,
                            model: res.model || "aborted",
                            latencyMs: Date.now() - start,
                            error: "aborted",
                            fallbackHistory,
                        };
                    }
                    fallbackHistory.push({
                        provider: effectivePreferred,
                        error: res.error || "指定通道调用失败",
                        latencyMs: res.latencyMs,
                        ...(res.policyCode ? { policyCode: res.policyCode } : {}),
                        ...(res.httpStatus !== undefined ? { httpStatus: res.httpStatus } : {}),
                        ...(res.rateLimited ? { rateLimited: true } : {}),
                        ...(res.retryAfterMs !== undefined ? { retryAfterMs: res.retryAfterMs } : {}),
                    });
                }
            }
        }

        // 3. 构建默认瀑布流队列（aiSiyuanOnly=true 时绝不加入任何外部通道）
        const pipeline: AiProviderType[] = [];

        if (this.config.enableSiyuan !== false && effectivePreferred !== "siyuan") {
            pipeline.push("siyuan");
        }

        if (!aiSiyuanOnly) {
            if (this.userCustomProvider.isConfigured(payload.source) && effectivePreferred !== "user_custom") {
                pipeline.push("user_custom");
            }

            if (this.config.ollama?.enabled !== false && effectivePreferred !== "ollama") {
                pipeline.push("ollama");
            }

            if (allowPublicFreeForReq && effectivePreferred !== "public_free") {
                pipeline.push("public_free");
            }
        }

        // 依次执行瀑布降级
        for (const providerType of pipeline) {
            if (budget.exceeded()) {
                return budgetResult();
            }
            if (payload.signal?.aborted) {
                return {
                    ok: false,
                    isFallback: false,
                    content: "",
                    provider: providerType,
                    model: "aborted",
                    latencyMs: Date.now() - start,
                    error: "aborted",
                    fallbackHistory,
                };
            }
            if (Date.now() - start > maxTotalTime) {
                break;
            }

            let res: AiChatResult;
            try {
                res = await this.invokeSingleProvider(providerType, routePayload, singleTimeout);
            } catch (err) {
                if (isLvAiPolicyBlockedError(err)) {
                    const policyCode = pushPolicyBlock(providerType, err);
                    if (budget.exceeded()) return budgetResult();
                    if (payload.signal?.aborted) {
                        return {
                            ok: false,
                            isFallback: false,
                            content: "",
                            provider: providerType,
                            model: "aborted",
                            latencyMs: Date.now() - start,
                            error: "aborted",
                            policyCode,
                            fallbackHistory,
                        };
                    }
                    continue;
                }
                res = {
                    ok: false,
                    isFallback: false,
                    content: "",
                    provider: providerType,
                    model: "unknown",
                    latencyMs: 0,
                    error: err instanceof Error ? err.message : String(err),
                };
            }
            if (res.ok) {
                const finalResult: AiChatResult = {
                    ...res,
                    fallbackHistory: fallbackHistory.length > 0 ? fallbackHistory : undefined,
                };
                this.cache.set(cacheKey, finalResult);
                return finalResult;
            }
            if (budget.exceeded()) {
                return budgetResult();
            }
            if (payload.signal?.aborted) {
                return {
                    ok: false,
                    isFallback: false,
                    content: "",
                    provider: providerType,
                    model: res.model || "aborted",
                    latencyMs: Date.now() - start,
                    error: "aborted",
                    fallbackHistory,
                };
            }

            fallbackHistory.push({
                provider: providerType,
                error: res.error || "未知异常",
                latencyMs: res.latencyMs,
                ...(res.policyCode ? { policyCode: res.policyCode } : {}),
                ...(res.httpStatus !== undefined ? { httpStatus: res.httpStatus } : {}),
                ...(res.rateLimited ? { rateLimited: true } : {}),
                ...(res.retryAfterMs !== undefined ? { retryAfterMs: res.retryAfterMs } : {}),
            });
        }

        if (budget.exceeded()) {
            return budgetResult();
        }
        if (payload.signal?.aborted) {
            return {
                ok: false,
                isFallback: false,
                content: "",
                provider: effectivePreferred || "siyuan",
                model: "aborted",
                latencyMs: Date.now() - start,
                error: "aborted",
                fallbackHistory,
            };
        }

        // 4. 终极兜底：本地轻量规则引擎（显式标记 isFallback: true 且 ok: false，绝不冒充真实 AI 成功）
        if (this.config.enableRuleFallback !== false) {
            const reason = fallbackHistory.length > 0
                ? `在线通道不可用 (${fallbackHistory.map((h) => `[${resolveProviderDisplayName(h.provider)}]: ${h.error}`).join("；")})，已生成本地离线初稿`
                : "offline_rule_fallback";
            return this.buildOfflineDraft(routePayload, reason, fallbackHistory, start);
        }

        const lastPolicyBlock = [...fallbackHistory].reverse().find((h) => h.policyCode);
        return {
            ok: false,
            isFallback: false,
            content: "",
            provider: "rule_fallback",
            model: "none",
            latencyMs: Date.now() - start,
            error: lastPolicyBlock ? "ai_policy_blocked" : `全部 AI 通道调用失败：${fallbackHistory.map((h) => `[${resolveProviderDisplayName(h.provider)}]: ${h.error}`).join("；")}`,
            ...(lastPolicyBlock ? { policyCode: lastPolicyBlock.policyCode } : {}),
            fallbackHistory,
        };
    }

    /**
     * 生成永远可用的本地离线规则草稿：
     * - 诚实标记 ok:false / isFallback:true / provider:"rule_fallback"（绝不冒充真实 AI 成功）；
     * - 但 content 必须非空，规则引擎异常时也要给出最小草稿，保证调用方永远有东西可展示。
     */
    private buildOfflineDraft(
        payload: AiChatPayload,
        reason: string,
        fallbackHistory: Array<{ provider: AiProviderType; error: string; latencyMs: number; policyCode?: string; httpStatus?: number; rateLimited?: boolean; retryAfterMs?: number }>,
        start: number
    ): AiChatResult {
        let content: string;
        try {
            const draft = this.ruleFallbackProvider.call(payload);
            content = typeof draft.content === "string" ? draft.content : "";
        } catch {
            content = "";
        }
        if (!content.trim()) {
            const lastUserText = [...(payload.messages || [])].reverse().find((m) => m.role === "user")?.content || "";
            const cleanText = String(lastUserText).replace(/<[^>]+>/g, "").trim().slice(0, 120);
            content = `[离线草稿] 在线 AI 暂不可用，已记录你的请求：${cleanText || "（空请求）"}`;
        }
        const lastPolicyBlock = [...fallbackHistory].reverse().find((h) => h.policyCode);
        return {
            ok: false,
            isFallback: true,
            content,
            provider: "rule_fallback",
            model: "local-heuristic-engine",
            latencyMs: Date.now() - start,
            error: reason,
            ...(lastPolicyBlock ? { policyCode: lastPolicyBlock.policyCode } : {}),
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
                    error: `未知的 AI 通道类型：${resolveProviderDisplayName(provider)}`,
                };
        }
    }
}

function resolveProviderDisplayName(provider: string): string {
    switch (provider) {
        case "siyuan":
            return "思源内置";
        case "user_custom":
            return "自定义 API";
        case "ollama":
            return "本地 Ollama";
        case "public_free":
            return "免费公共通道";
        case "rule_fallback":
            return "离线规则兜底";
        default:
            return "未识别渠道";
    }
}

export const LV_AI_ROUTER_STORAGE_KEY = "lv_ai_router_config_v1";

const AI_ROUTE_TIER_META: Record<AiProviderType, { tier: 1 | 2 | 3 | 4 | 5; tierName: string }> = {
    siyuan: { tier: 1, tierName: "思源内核智能体" },
    user_custom: { tier: 2, tierName: "自配商用 Key" },
    ollama: { tier: 3, tierName: "本地 Ollama" },
    public_free: { tier: 4, tierName: "免费公用池" },
    rule_fallback: { tier: 5, tierName: "离线规则兜底" },
};

function buildRouteHop(
    provider: AiProviderType,
    config: AiRouterConfig,
    query: AiRouteQuery
): AiRouteHop {
    const meta = AI_ROUTE_TIER_META[provider];
    const base = { provider, tier: meta.tier, tierName: meta.tierName };
    switch (provider) {
        case "siyuan":
            return {
                ...base,
                endpoint: "POST /api/ai/editor/chat（老宿主回退 /api/ai/chat）",
                model: "思源当前启用的智能体模型",
                egress: "provider_dependent",
                leavesDevice: true,
                configured: null,
                requiresKey: false,
                note: "需在思源「设置 → AI」启用模型；实际供应商由思源决定，可能为云端",
            };
        case "user_custom": {
            const endpoint = resolveUserCustomChatEndpoint(config.userCustom?.baseUrl);
            const egress = classifyRouteEgress(endpoint, "third_party");
            const hasKey = resolveTier2ApiKey(config.userCustom?.apiKey, query.source).length > 3;
            return {
                ...base,
                endpoint,
                model: config.userCustom?.model || "Qwen/Qwen2.5-7B-Instruct",
                egress,
                leavesDevice: egress === "third_party",
                configured: hasKey,
                requiresKey: true,
                sharedKey: hasKey,
                note: hasKey ? undefined : "未配置 API Key 或未授权，会快速失败后继续降级",
            };
        }
        case "ollama": {
            const endpoint = (config.ollama?.baseUrl || "http://127.0.0.1:11434").replace(/\/+$/, "");
            const egress = classifyRouteEgress(endpoint, "local");
            return {
                ...base,
                endpoint,
                model: config.ollama?.model || "自动嗅探本机已拉取模型",
                egress,
                leavesDevice: egress !== "local",
                configured: null,
                requiresKey: false,
                note: "需本机 Ollama 运行且已拉取模型（运行时探测）",
            };
        }
        case "public_free": {
            const endpoint = (config.publicFree?.endpoint || "https://text.pollinations.ai").replace(/\/+$/, "");
            return {
                ...base,
                endpoint,
                model: config.publicFree?.fallbackModel || "pollinations-public-tier",
                egress: "third_party",
                leavesDevice: true,
                configured: config.publicFree?.enabled === true,
                requiresKey: false,
                note: "外发前本地 PII 脱敏；默认关闭，需全局开关 + 请求级 allowPublicFree",
            };
        }
        case "rule_fallback":
        default:
            return {
                ...base,
                endpoint: "local://lv-rule-engine",
                model: "local-heuristic-engine",
                egress: "local",
                leavesDevice: false,
                configured: true,
                requiresKey: false,
                note: "纯本地启发式规则，ok:false / isFallback:true 诚实标记",
            };
    }
}

/**
 * 只读去向预检：返回「实际会尝试的顺序链」及被阻断通道的原因。
 * 与 chat() 的瀑布顺序严格一致，供打卡/考试/闪卡/管家/罗盘做去向标签与预检，禁止各插件自行猜测。
 * 不发任何网络请求，不修改配置。
 */
export function describeAiRoute(config?: AiRouterConfig, query: AiRouteQuery = {}): AiRoutePlan {
    // 省略 config 时读取当前共享实例配置（仍是只读，不触碰网络/存储写入）
    const cfg: AiRouterConfig = config && typeof config === "object"
        ? config
        : (sharedRouterInstance ? sharedRouterInstance.getConfig() : {});
    const source = query.source;
    const preferred = query.preferredProvider || cfg.preferredProvider;
    const forcedOffline = preferred === "rule_fallback" || query.preferredTier === "rule_fallback";
    let aiSiyuanOnly: boolean;
    try {
        aiSiyuanOnly = resolveAiGateBridge().getLvEcosystemToggles().aiSiyuanOnly === true;
    } catch {
        aiSiyuanOnly = false;
    }
    const allowPublicFree = query.allowPublicFree === undefined
        ? cfg.publicFree?.enabled === true
        : (query.allowPublicFree === true && cfg.publicFree?.enabled === true);
    const singleTimeoutMs = cfg.defaultTimeoutMs || 12000;
    const totalBudgetMs = cfg.maxTotalTimeoutMs || 25000;
    const enableRuleFallback = cfg.enableRuleFallback !== false;

    const hops: AiRouteHop[] = [];
    const blocked: AiRouteBlockedHop[] = [];
    const makeHop = (provider: AiProviderType) => buildRouteHop(provider, cfg, query);
    const block = (provider: AiProviderType, reason: string) => blocked.push({ ...makeHop(provider), blockedReason: reason });
    const add = (provider: AiProviderType) => hops.push(makeHop(provider));

    if (forcedOffline) {
        add("rule_fallback");
        for (const p of ["siyuan", "user_custom", "ollama", "public_free"] as AiProviderType[]) {
            block(p, "已选择「强制纯离线规则」，不会尝试任何在线通道");
        }
    } else {
        if (preferred) {
            const isExternalPref = preferred === "user_custom" || preferred === "ollama" || preferred === "public_free";
            const hasUserCustomKey = resolveTier2ApiKey(cfg.userCustom?.apiKey, source).length > 3;
            if (isExternalPref && aiSiyuanOnly) {
                block(preferred, "已开启「仅允许思源本体 AI」：首选外部通道会被隐私闸门拒绝，不中断降级瀑布");
            } else if (preferred === "user_custom") {
                if (hasUserCustomKey) add("user_custom");
                else block("user_custom", "未配置用户 API Key 或共享 Key 未被授权（不会进入瀑布，继续降级）");
            } else if (preferred === "public_free" && !allowPublicFree) {
                block(preferred, "免密公用池未启用（全局开关或请求级 allowPublicFree 为 false）");
            } else {
                add(preferred);
            }
        }

        // 与 chat() 的默认瀑布顺序严格一致：思源 → 用户 Key → Ollama → 公用池 → 规则兜底
        if (preferred !== "siyuan") {
            if (cfg.enableSiyuan === false) {
                block("siyuan", "思源内置智能体已关闭（enableSiyuan=false）");
            } else {
                add("siyuan");
            }
        }

        if (!aiSiyuanOnly && preferred !== "user_custom") {
            const hasKey = resolveTier2ApiKey(cfg.userCustom?.apiKey, source).length > 3;
            if (hasKey) add("user_custom");
            else block("user_custom", "未配置用户 API Key（不会进入默认瀑布）");
        } else if (aiSiyuanOnly && preferred !== "user_custom") {
            block("user_custom", "已开启「仅允许思源本体 AI」：外部通道被拦截");
        }

        if (!aiSiyuanOnly && preferred !== "ollama") {
            if (cfg.ollama?.enabled === false) block("ollama", "本地 Ollama 已在设置中关闭");
            else add("ollama");
        } else if (aiSiyuanOnly && preferred !== "ollama") {
            block("ollama", "已开启「仅允许思源本体 AI」：外部通道被拦截");
        }

        if (preferred !== "public_free") {
            if (aiSiyuanOnly) block("public_free", "已开启「仅允许思源本体 AI」：外发通道被拦截");
            else if (!allowPublicFree) block("public_free", "免密公用池未启用（默认关闭）");
            else add("public_free");
        }

        if (enableRuleFallback) add("rule_fallback");
        else block("rule_fallback", "本地规则兜底已关闭（enableRuleFallback=false）");
    }

    return {
        protocol: LV_AI_ROUTER_PROTOCOL_ID,
        forcedOffline,
        effectivePreferred: preferred,
        hops,
        blocked,
        aiSiyuanOnly,
        allowPublicFree,
        enableRuleFallback,
        singleTimeoutMs,
        totalBudgetMs,
        worstCaseMs: forcedOffline ? 0 : Math.min(totalBudgetMs, hops.length * singleTimeoutMs),
        leavesDevice: hops.some((h) => h.leavesDevice),
        summary: forcedOffline
            ? "强制纯离线：本地规则草稿"
            : (hops.length > 0
                ? hops.map((h) => h.tierName).join(" → ")
                : "无可用通道"),
    };
}


function getSafeStorage(): any {
    try {
        if (typeof window !== "undefined" && window.localStorage) return window.localStorage;
        if (typeof localStorage !== "undefined") return localStorage;
    } catch {
        // ignore
    }
    return null;
}

function boundFreeOrigin(): string {
    const g: any = globalThis;
    const w: any = typeof window !== "undefined" ? window : g;
    const legacyKey = "__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__";
    let raw: any = readLegacyOrSlot<string>(w, LV_SHARED_SLOTS.aiPublicFreeExpectedOrigin, legacyKey)
        || (g && g !== w ? readLegacyOrSlot<string>(g, LV_SHARED_SLOTS.aiPublicFreeExpectedOrigin, legacyKey) : undefined);
    if (!raw) try { raw = getSafeStorage()?.getItem("lv_ai_public_free_expected_origin_v1"); } catch { /* ignore */ }
    try { const u = new URL(raw); return /^https?:$/.test(u.protocol) ? u.origin : ""; } catch { return ""; }
}

function sanitizeAiRouterConfigForStorage(config: AiRouterConfig): AiRouterConfig {
    const out: AiRouterConfig = {
        ...config,
        publicFree: {
            enabled: config.publicFree?.enabled === true,
            ...(config.publicFree?.endpoint ? { endpoint: config.publicFree.endpoint } : {}),
            ...(config.publicFree?.fallbackModel ? { fallbackModel: config.publicFree.fallbackModel } : {}),
        },
    };
    try { const u = new URL(config.publicFree?.expectedOrigin || ""); if (/^https?:$/.test(u.protocol)) out.publicFree!.expectedOrigin = u.origin; } catch { /* ignore */ }
    const hostHasSecret = hasPersistedTier2SecretInHost();
    if (config.userCustom) {
        const { apiKey: _stripped, ...restCustom } = config.userCustom || {};
        out.userCustom = {
            ...restCustom,
            // hasSecret 只能由宿主真实持久凭据决定，绝不由内存 Key 推导；apiKey 永不写入 localStorage
            hasSecret: hostHasSecret,
            secretSlot: LV_AI_TIER2_SECRET_SLOT,
        };
    }
    return out;
}

let pendingLegacyRouterMigration: { key: string; promise: Promise<{ ok: boolean; reason?: string }> } | null = null;

export async function waitForLegacyAiRouterSecretMigration(): Promise<void> {
    if (pendingLegacyRouterMigration) {
        try {
            await pendingLegacyRouterMigration.promise;
        } catch { /* ignore */ }
    }
}

function scheduleLegacyRouterSecretMigration(legacyKey: string, storage: any): void {
    if (!legacyKey) return;
    if (pendingLegacyRouterMigration && pendingLegacyRouterMigration.key === legacyKey) {
        return;
    }
    const promise = (async () => {
        const res = await saveTier2SecretToHost(legacyKey);
        if (res.ok && storage) {
            try {
                // 明文已在读取/保存时立即剥离，迁移成功后只回填 metadata hasSecret=true，绝不写回 key。
                const latestRaw = storage.getItem(LV_AI_ROUTER_STORAGE_KEY);
                if (latestRaw) {
                    const latestParsed = JSON.parse(latestRaw);
                    if (latestParsed && typeof latestParsed === "object") {
                        const { apiKey: _strippedLegacy, ...restCustom } = latestParsed.userCustom || {};
                        const cleaned: AiRouterConfig = {
                            ...latestParsed,
                            publicFree: (!latestParsed.publicFree || typeof latestParsed.publicFree !== "object")
                                ? { enabled: false }
                                : { ...latestParsed.publicFree, enabled: latestParsed.publicFree.enabled === true },
                            userCustom: {
                                ...restCustom,
                                hasSecret: true,
                                secretSlot: LV_AI_TIER2_SECRET_SLOT,
                            },
                        };
                        storage.setItem(LV_AI_ROUTER_STORAGE_KEY, JSON.stringify(cleaned));
                        try {
                            const sharedRaw = storage.getItem("lv_ai_shared_config");
                            if (sharedRaw) {
                                const sharedParsed = JSON.parse(sharedRaw);
                                if (sharedParsed && typeof sharedParsed === "object") {
                                    const { apiKey: _sharedLegacy, ...restShared } = sharedParsed;
                                    storage.setItem("lv_ai_shared_config", JSON.stringify({
                                        ...restShared,
                                        hasSecret: true,
                                        secretSlot: LV_AI_TIER2_SECRET_SLOT,
                                    }));
                                }
                            }
                        } catch { /* ignore */ }
                        if (sharedRouterInstance) {
                            sharedRouterInstance.updateConfig(cleaned);
                        }
                        if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
                            window.dispatchEvent(new CustomEvent("lv-ai-router-config-updated", { detail: cleaned }));
                        }
                    }
                }
            } catch { /* ignore */ }
        } else if (!res.ok) {
            // 迁移失败：明文已剥离且绝不写回；legacyKey 仅保留在当前页面内存供本会话临时使用，显式告警。
            try { inMemoryTier2ApiKey = legacyKey; } catch { /* ignore */ }
            try { console.warn("[LvAiRouter] 旧明文 API Key 未写入宿主安全库，仅本次会话内存有效，请重启/授权后重新保存"); } catch { /* ignore */ }
        }
        return res;
    })().finally(() => {
        if (pendingLegacyRouterMigration?.promise === promise) {
            pendingLegacyRouterMigration = null;
        }
    });
    pendingLegacyRouterMigration = { key: legacyKey, promise };
}

/** 从 localStorage 读取全生态统一配置（检测到老版本明文 apiKey 时先异步迁入 setSecrets，仅成功后才剥离写回，绝不丢 Key） */
export function loadAiRouterConfig(): AiRouterConfig {
    try {
        const storage = getSafeStorage();
        if (storage) {
            const raw = storage.getItem(LV_AI_ROUTER_STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && typeof parsed === "object") {
                    if (!parsed.publicFree || typeof parsed.publicFree !== "object") {
                        parsed.publicFree = { enabled: false };
                    } else if (parsed.publicFree.enabled !== true) {
                        parsed.publicFree.enabled = false;
                    }
                    const legacyKey = typeof parsed.userCustom?.apiKey === "string" ? parsed.userCustom.apiKey.trim() : "";
                    if (legacyKey) {
                        inMemoryTier2ApiKey = legacyKey;
                        const { apiKey: _omitPlaintext, ...restCustom } = parsed.userCustom || {};
                        const sanitized = sanitizeAiRouterConfigForStorage({ ...parsed, userCustom: restCustom });
                        // KIT-07/08 阶段1：旧明文立即从 localStorage 剥离；迁移失败也绝不写回，仅保留当前页面内存。
                        try { storage.setItem(LV_AI_ROUTER_STORAGE_KEY, JSON.stringify(sanitized)); } catch { /* ignore */ }
                        scheduleLegacyRouterSecretMigration(legacyKey, storage);
                        return sanitized;
                    }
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
        publicFree: { enabled: false },
        ollama: { enabled: true, baseUrl: "http://127.0.0.1:11434" },
    };
}

/** 保存全生态统一配置到 localStorage（严禁写入新明文 apiKey，同时在旧明文 Key 迁移未落盘前保留原旧 Key 不丢失），并向当前窗口广播配置变更事件 */
export function saveAiRouterConfig(config: AiRouterConfig): void {
    const rawKey = typeof config?.userCustom?.apiKey === "string" ? config.userCustom.apiKey.trim() : "";
    if (rawKey) {
        inMemoryTier2ApiKey = rawKey;
    }
    const storage = getSafeStorage();
    let existingLegacyKey = "";
    if (!rawKey && storage) {
        try {
            const prevRaw = storage.getItem(LV_AI_ROUTER_STORAGE_KEY);
            if (prevRaw) {
                const prevParsed = JSON.parse(prevRaw);
                if (prevParsed && typeof prevParsed === "object" && typeof prevParsed.userCustom?.apiKey === "string") {
                    existingLegacyKey = prevParsed.userCustom.apiKey.trim();
                }
            }
        } catch { /* ignore */ }
    }
    const toPersist = sanitizeAiRouterConfigForStorage(config || {});
    const runtimeView = sanitizeAiRouterConfigForStorage(config || {});
    try {
        if (storage) {
            storage.setItem(LV_AI_ROUTER_STORAGE_KEY, JSON.stringify(toPersist));
            if (toPersist.userCustom) {
                try {
                    const nextEndpoint = typeof toPersist.userCustom.baseUrl === "string" ? toPersist.userCustom.baseUrl.trim() : "";
                    const nextModel = typeof toPersist.userCustom.model === "string" ? toPersist.userCustom.model.trim() : "";
                    if (nextEndpoint || nextModel) {
                        let prevShared: Record<string, any> = {};
                        try {
                            const prevSharedRaw = storage.getItem("lv_ai_shared_config");
                            if (prevSharedRaw) {
                                const p = JSON.parse(prevSharedRaw);
                                if (p && typeof p === "object") prevShared = p;
                            }
                        } catch { /* ignore */ }
                        const prevLegacy = typeof prevShared.apiKey === "string" ? prevShared.apiKey.trim() : "";
                        const { apiKey: _oldApiKey, ...restShared } = prevShared;
                        const syncedShared: Record<string, any> = {
                            ...restShared,
                            ...(nextEndpoint ? { endpoint: nextEndpoint } : {}),
                            ...(nextModel ? { model: nextModel } : {}),
                            hasSecret: toPersist.userCustom.hasSecret === true,
                            secretSlot: LV_AI_TIER2_SECRET_SLOT,
                        };
                        storage.setItem("lv_ai_shared_config", JSON.stringify(syncedShared));
                        if (prevLegacy) {
                            inMemoryTier2ApiKey = inMemoryTier2ApiKey || prevLegacy;
                            scheduleLegacyRouterSecretMigration(prevLegacy, storage);
                        }
                    }
                } catch { /* ignore */ }
            }
            const keyToMigrate = rawKey || existingLegacyKey;
            if (keyToMigrate) {
                if (!inMemoryTier2ApiKey) inMemoryTier2ApiKey = keyToMigrate;
                scheduleLegacyRouterSecretMigration(keyToMigrate, storage);
            }
        }
        if (typeof window !== "undefined" && typeof window.dispatchEvent === "function") {
            window.dispatchEvent(new CustomEvent("lv-ai-router-config-updated", { detail: runtimeView }));
        }
    } catch {
        // ignore
    }
    if (sharedRouterInstance) {
        sharedRouterInstance.updateConfig(runtimeView);
    } else {
        bumpRouterAiConfigEpoch("router_config_saved");
    }
}

let sharedRouterInstance: LvAiRouter | null = null;

const LV_KIT_RUNTIME_KEY = "__LV_KIT_RUNTIME_V2__";

function getRouterRuntimeHost(): any {
    try {
        if (typeof window !== "undefined") return window;
        if (typeof globalThis !== "undefined") return globalThis;
    } catch { /* ignore */ }
    return null;
}

function getRouterRuntimeModule(): { rt: any; mod: any } | null {
    const w = getRouterRuntimeHost();
    if (!w) return null;
    try {
        let rt = w[LV_KIT_RUNTIME_KEY];
        if (!rt || rt.version !== 2 || !rt.modules || typeof rt.modules !== "object") {
            rt = { version: 2, modules: {}, aiHub: { owners: new Set<string>() } };
            w[LV_KIT_RUNTIME_KEY] = rt;
        }
        if (!rt.aiHub || !rt.aiHub.owners || typeof rt.aiHub.owners.add !== "function") rt.aiHub = { owners: new Set<string>() };
        let mod = rt.modules.router;
        if (!mod || typeof mod !== "object") {
            mod = { owners: new Set<string>() };
            rt.modules.router = mod;
        }
        if (!mod.owners || typeof mod.owners.add !== "function" || typeof mod.owners.has !== "function") {
            mod.owners = new Set<string>(Array.isArray(mod.owners) ? mod.owners : []);
        }
        return { rt, mod };
    } catch { return null; }
}

function patchRouterGlobal(target: any, key: string, nextValue: any, saved: Array<{ target: any; key: string; had: boolean; value: any; written: any }>): void {
    if (!target) return;
    let had = false, value: any;
    try { had = Object.prototype.hasOwnProperty.call(target, key); value = target[key]; } catch { /* ignore */ }
    try { target[key] = nextValue; } catch { return; }
    saved.push({ target, key, had, value, written: nextValue });
}

function restoreRouterGlobals(saved: Array<{ target: any; key: string; had: boolean; value: any; written: any }>): void {
    for (let i = saved.length - 1; i >= 0; i--) {
        const rec = saved[i]!;
        try {
            if (rec.target[rec.key] !== rec.written) continue;
            if (rec.had) rec.target[rec.key] = rec.value;
            else delete rec.target[rec.key];
        } catch { /* ignore */ }
    }
}

function routerAiHubTargets(): any[] {
    const out: any[] = [];
    try { if (typeof window !== "undefined") out.push(window); } catch { /* ignore */ }
    try { if (typeof globalThis !== "undefined" && !out.includes(globalThis as any)) out.push(globalThis); } catch { /* ignore */ }
    return out;
}

function isCompatibleSharedRouter(candidate: any): candidate is LvAiRouter {
    if (!candidate || typeof candidate.chat !== "function") return false;
    if (typeof candidate.describeRoute !== "function") return false;
    const protocol = Number(candidate.lvAiRouterProtocol);
    return Number.isFinite(protocol) && protocol >= LV_AI_ROUTER_PROTOCOL_VERSION;
}

function mountRouterGlobals(mod: any, router: LvAiRouter): void {
    if (typeof window === "undefined" || mod.mountedGlobals) return;
    const w = window as any;
    const saved: Array<{ target: any; key: string; had: boolean; value: any; written: any }> = [];
    const prev = w.__LV_AI_ROUTER__;
    if (prev && prev !== router) {
        try {
            writeSharedSlot(w, LV_SHARED_SLOTS.aiRouterProtocolConflict, {
                previousProtocol: prev?.lvAiRouterProtocol ?? null,
                expectedProtocol: LV_AI_ROUTER_PROTOCOL_VERSION,
                at: Date.now(),
            }, {
                ownerId: "lv-ai-router",
                version: 1,
                legacyKey: "__LV_AI_ROUTER_PROTOCOL_CONFLICT__",
                mirror: true,
            });
        } catch { /* ignore */ }
    }
    const aliases: Array<[string, any]> = [
        ["LvAiRouter", LvAiRouter],
        ["getSharedAiRouter", getSharedAiRouter],
        ["describeAiRoute", describeAiRoute],
        ["describeSharedAiRoute", describeSharedAiRoute],
        ["LV_AI_ROUTER_PROTOCOL_VERSION", LV_AI_ROUTER_PROTOCOL_VERSION],
        ["loadAiRouterConfig", loadAiRouterConfig],
        ["saveAiRouterConfig", saveAiRouterConfig],
        // KIT-10 兼容期保留旧裸入口（API 弃用；安全收口留 KIT-07/08 阶段2）
        ["saveTier2SecretToHost", saveTier2SecretToHost],
        ["resolveTier2ApiKey", resolveTier2ApiKey],
        ["hasTier2SecretConfigured", hasTier2SecretConfigured],
        ["waitForLegacyAiRouterSecretMigration", waitForLegacyAiRouterSecretMigration],
        ["ensureSharedAiHubMounted", ensureSharedAiHubMounted],
        ["AI_PROVIDER_REFERRALS", AI_PROVIDER_REFERRALS],
        ["AI_TIER_DESCRIPTIONS", AI_TIER_DESCRIPTIONS],
        ["__LV_AI_ROUTER__", router],
    ];
    for (const [key, value] of aliases) patchRouterGlobal(w, key, value, saved);
    mod.savedGlobals = saved;
    mod.mountedGlobals = true;
}

function attachSharedRouterConfigWatch(mod: any): void {
    if (typeof window === "undefined" || typeof window.addEventListener !== "function") return;
    if (mod.watchAttached && typeof mod.watchHandler === "function") return;
    const handler = (ev: Event) => {
        const router = mod.router;
        if (!router) return;
        const detail = (ev as CustomEvent<{ epoch?: number; reason?: string }>)?.detail;
        if (detail?.reason === "router_update_config") return;
        router.reloadFromStorage(typeof detail?.epoch === "number" ? detail.epoch : undefined);
    };
    window.addEventListener("lv:ai-config-changed", handler);
    mod.watchAttached = true;
    mod.watchHandler = handler;
}

function detachSharedRouterConfigWatch(mod: any): void {
    try {
        if (mod?.watchHandler && typeof window !== "undefined" && typeof window.removeEventListener === "function") {
            window.removeEventListener("lv:ai-config-changed", mod.watchHandler);
        }
    } catch { /* ignore */ }
    if (mod) { mod.watchHandler = null; mod.watchAttached = false; }
}

function cleanupRouterAiHub(rt: any, mod: any): void {
    try {
        const saved = Array.isArray(mod?.aiHubSaved) ? mod.aiHubSaved : [];
        const installed = mod?.installedHub;
        const noticeActive = Boolean(rt?.modules?.notice?.owners && rt.modules.notice.owners.size > 0);
        for (const rec of saved) {
            try {
                const current = rec.target[rec.key];
                if (installed && current !== installed) continue;
                const prev = rec.value;
                if (isDegradedAiHubStub(prev) && !noticeActive) {
                    if (Object.prototype.hasOwnProperty.call(rec.target, rec.key)) delete rec.target[rec.key];
                    continue;
                }
                if (rec.had) rec.target[rec.key] = prev;
                else if (Object.prototype.hasOwnProperty.call(rec.target, rec.key)) delete rec.target[rec.key];
            } catch { /* ignore */ }
        }
        if (rt?.aiHub && installed && rt.aiHub.managedHub === installed) rt.aiHub.managedHub = null;
        if (mod) { mod.aiHubSaved = null; mod.installedHub = null; }
    } catch { /* ignore */ }
}

export function isLvAiRouterRuntimeInstalled(): boolean {
    const slot = getRouterRuntimeModule();
    return Boolean(slot && slot.mod.owners && slot.mod.owners.size > 0);
}

export function installLvAiRouterRuntime(owner: string, options: { config?: AiRouterConfig; fetch?: typeof fetch } = {}): () => void {
    const ownerId = String(owner || "").trim();
    const slot = ownerId ? getRouterRuntimeModule() : null;
    if (!slot) return () => { /* noop */ };
    const { rt, mod } = slot;
    if (mod.owners.has(ownerId)) return () => { /* idempotent existing owner */ };
    let disposed = false;
    const uninstall = (): void => {
        if (disposed) return;
        disposed = true;
        try { mod.owners.delete(ownerId); } catch { /* ignore */ }
        try { rt?.aiHub?.owners?.delete?.("router:" + ownerId); } catch { /* ignore */ }
        if (!mod.owners || mod.owners.size > 0) return;
        detachSharedRouterConfigWatch(mod);
        if (mod.routerOwned !== false) {
            try { mod.router?.dispose?.(); } catch { /* ignore */ }
            if (sharedRouterInstance === mod.router) sharedRouterInstance = null;
        }
        restoreRouterGlobals(Array.isArray(mod.savedGlobals) ? mod.savedGlobals : []);
        mod.mountedGlobals = false;
        mod.savedGlobals = [];
        mod.router = null;
        mod.routerOwned = undefined;
        cleanupRouterAiHub(rt, mod);
        if (rt?.modules?.router === mod) delete rt.modules.router;
    };
    mod.owners.add(ownerId);
    if (rt.aiHub?.owners) {
        try { rt.aiHub.owners.add("router:" + ownerId); } catch { /* ignore */ }
    }
    if (mod.owners.size === 1) {
        let router = mod.router as LvAiRouter | null;
        if (!router) {
            const w = typeof window !== "undefined" ? (window as any) : null;
            const external = w?.__LV_AI_ROUTER__;
            if (isCompatibleSharedRouter(external)) {
                router = external;
                mod.routerOwned = false;
            } else {
                router = new LvAiRouter(options.config || loadAiRouterConfig(), options.fetch);
                mod.routerOwned = true;
            }
            mod.router = router;
        } else if (options.config) {
            router.updateConfig(options.config);
        }
        sharedRouterInstance = router;
        mountRouterGlobals(mod, router);
        attachSharedRouterConfigWatch(mod);
        if (!mod.aiHubSaved) {
            const savedHub: Array<{ target: any; key: string; had: boolean; value: any; written: any }> = [];
            for (const target of routerAiHubTargets()) {
                let had = false, value: any;
                try { had = Object.prototype.hasOwnProperty.call(target, "__LV_AI_HUB__"); value = target.__LV_AI_HUB__; } catch { /* ignore */ }
                savedHub.push({ target, key: "__LV_AI_HUB__", had, value, written: value });
            }
            mod.aiHubSaved = savedHub;
            try { ensureSharedAiHubMounted(); } catch { /* ignore */ }
            mod.installedHub = (typeof window !== "undefined" ? (window as any).__LV_AI_HUB__ : null)
                ?? (typeof globalThis !== "undefined" ? (globalThis as any).__LV_AI_HUB__ : null)
                ?? null;
            if (mod.installedHub && rt.aiHub) rt.aiHub.managedHub = mod.installedHub;
        }
    } else if (options.config && mod.router) {
        mod.router.updateConfig(options.config);
    }
    return uninstall;
}

export function getSharedAiRouter(config?: AiRouterConfig): LvAiRouter {
    const slot = getRouterRuntimeModule();
    if (slot) {
        const { mod } = slot;
        let router = mod.router as LvAiRouter | undefined;
        if (!router) {
            const w = typeof window !== "undefined" ? (window as any) : null;
            const external = w?.__LV_AI_ROUTER__;
            if (isCompatibleSharedRouter(external)) {
                router = external;
                mod.routerOwned = false;
            } else {
                router = new LvAiRouter(config || loadAiRouterConfig());
                mod.routerOwned = true;
            }
            mod.router = router;
            // 旧调用方未 install 时仍懒创建兼容别名，但不挂永久配置监听（兼容期）
            mountRouterGlobals(mod, router);
        } else if (config) {
            router.updateConfig(config);
        }
        sharedRouterInstance = router;
        return router;
    }
    if (!sharedRouterInstance) {
        sharedRouterInstance = new LvAiRouter(config || loadAiRouterConfig());
    } else if (config) {
        sharedRouterInstance.updateConfig(config);
    }
    return sharedRouterInstance;
}

/** 只读去向预检快捷入口：可直接用共享实例当前配置（供打卡/考试/闪卡/管家/罗盘统一调用） */
export function describeSharedAiRoute(query: AiRouteQuery = {}): AiRoutePlan {
    return getSharedAiRouter().describeRoute(query);
}

/** 判定 lv-notice-kit 创建的离线兜底桩；桩必须允许被真 hub 顶替。 */
function isDegradedAiHubStub(hub: any): boolean {
    return Boolean(hub && typeof hub === "object" && hub.__lvDegradedStub === true);
}

export function ensureSharedAiHubMounted(): any {
    const g = typeof globalThis !== "undefined" ? (globalThis as any) : null;
    const w = typeof window !== "undefined" ? (window as any) : null;
    // 已有真 hub 直接复用；降级桩不得早退，否则真 AI hub 加载后永远无法升级。
    const existing = [w?.__LV_AI_HUB__, g?.__LV_AI_HUB__].find((hub) => hub && !isDegradedAiHubStub(hub)) || null;
    if (existing) {
        if (w && w.__LV_AI_HUB__ !== existing) w.__LV_AI_HUB__ = existing;
        if (g && g.__LV_AI_HUB__ !== existing) g.__LV_AI_HUB__ = existing;
        return existing;
    }
    const stub = w?.__LV_AI_HUB__ ?? g?.__LV_AI_HUB__ ?? null;
    try {
        const hub = getSharedAiRouter().getHubDelegate();
        if (hub && !isDegradedAiHubStub(hub)) {
            if (g) g.__LV_AI_HUB__ = hub;
            if (w) w.__LV_AI_HUB__ = hub;
            return hub;
        }
    } catch { /* 路由未就绪时保留降级桩，等待下次升级 */ }
    return stub;
}

/* T-P2-04 B：从 router 入口再导出运行护栏原语（投影后随 core/lv-ai-run-guard.ts 分发）。 */
export {
    buildAiRedactedPreview,
    buildAiSourceAttrs,
    buildAiSourceProvenance,
    createAiRunCheckpoint,
    digestAiText,
    estimateAiRun,
    markAiCheckpointItemDone,
    markAiCheckpointItemFailed,
    markAiCheckpointRateLimited,
    parseAiRetryAfterMs,
    parseAiRunCheckpoint,
    resumeAiRunCheckpoint,
};
export type { AiPreviewPolicy, AiRedactedPreview, AiRunCheckpoint, AiRunEstimate, AiRunMessageLike, AiSourceProvenance };
