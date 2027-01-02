// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-ai-run-guard.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · AI 运行预估 / 429 断点续跑 / 原块溯源 / 脱敏预览原语（T-P2-04 A→B）
 *
 * 纯 TypeScript，无 Node/DOM/框架依赖、无顶层副作用；已由 lv-ai-router 接入并进入 KIT_EXTRA_FILES 投影各仓：
 * 1. `estimateAiRun`：批任务跑前启发式预估（输入/输出 token、可选成本、耗时上限），不发起网络请求；
 * 2. 429 断点续跑：`createAiRunCheckpoint` / `markAiCheckpointRateLimited` / `resumeAiRunCheckpoint`
 *    只保存条目身份与进度，不保存原始正文；检查点不可变、版本化、损坏 fail-closed；
 * 3. 原块溯源：`buildAiSourceProvenance` / `buildAiSourceAttrs` / `readAiSourceProvenance`
 *    把来源块 ID、文档 ID 与内容摘要写入结果元数据（绝不改写原块 Markdown/属性）；
 * 4. 脱敏预览：`buildAiRedactedPreview` 在展示/外发前统一遮蔽密钥、证件号、银行卡、手机号、邮箱，
 *    支持 strict/standard/none 策略与有界截断。
 *
 * 本文件为共享纯原语；接入方见 lv-ai-router.ts（chat/runTask/runTaskBatch）。
 */

export const LV_AI_ESTIMATE_VERSION = 1 as const;
export const LV_AI_CHECKPOINT_VERSION = 1 as const;
export const LV_AI_PREVIEW_VERSION = 1 as const;
export const LV_AI_PROVENANCE_VERSION = 1 as const;

export const LV_AI_EXPECTED_OUTPUT_TOKENS_DEFAULT = 512;
export const LV_AI_LATENCY_PER_HOP_MS_DEFAULT = 1500;
export const LV_AI_CHECKPOINT_MAX_ITEMS = 200;
export const LV_AI_CHECKPOINT_MAX_RETRY_MS = 300000;
export const LV_AI_PREVIEW_DEFAULT_MAX_CHARS = 1200;
export const LV_AI_PREVIEW_MAX_CHARS = 20000;
export const LV_AI_SOURCE_BLOCK_ID_RE = /^\d{14}-[0-9a-z]{7}$/i;
export const LV_AI_SOURCE_ATTRS = Object.freeze({
    blockId: "custom-lv-ai-source-block-id",
    docId: "custom-lv-ai-source-doc-id",
    digest: "custom-lv-ai-source-digest",
    capturedAt: "custom-lv-ai-source-at",
});

/* ========================================================================= */
/* 0. 纯工具                                                                  */
/* ========================================================================= */

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function finiteNumber(value: unknown): number | undefined {
    return typeof value === "number" && Number.isFinite(value) ? value : undefined;
}

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
    const n = finiteNumber(value);
    if (n === undefined) return fallback;
    return Math.min(max, Math.max(min, Math.trunc(n)));
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
    const n = finiteNumber(value);
    if (n === undefined) return fallback;
    return Math.min(max, Math.max(min, n));
}

function normalizeTimestamp(value: unknown, fallback: number): number {
    const n = finiteNumber(value);
    return n !== undefined && n >= 0 ? Math.trunc(n) : fallback;
}

function cleanText(value: unknown, maxLen: number): string {
    if (typeof value !== "string" && typeof value !== "number") return "";
    return String(value)
        .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, maxLen);
}

/** 确定性短摘要（与 lv-sync-safe-persist 同风格 FNV-1a 双 32 位，无加密依赖）。 */
export function digestAiText(value: unknown): string {
    const text = typeof value === "string" ? value : String(value ?? "");
    let h1 = 0x811c9dc5;
    let h2 = 0x9747b28c;
    for (let i = 0; i < text.length; i++) {
        const ch = text.charCodeAt(i);
        h1 ^= ch;
        h1 = Math.imul(h1, 0x01000193) >>> 0;
        h2 ^= ch + ((i * 31) & 0xff);
        h2 = Math.imul(h2, 0x85ebca6b) >>> 0;
    }
    return `${(h1 >>> 0).toString(16).padStart(8, "0")}${(h2 >>> 0).toString(16).padStart(8, "0")}`;
}

/* ========================================================================= */
/* 1. 跑前预估                                                                */
/* ========================================================================= */

export interface AiRunMessageLike {
    role?: unknown;
    content?: unknown;
}

export interface AiRunEstimateInput {
    text?: string;
    messages?: readonly AiRunMessageLike[];
    model?: string;
    maxTokens?: number;
    requestCount?: number;
    routeCount?: number;
    inputPricePer1k?: number;
    outputPricePer1k?: number;
    latencyPerHopMs?: number;
}

export interface AiRunEstimate {
    version: typeof LV_AI_ESTIMATE_VERSION;
    basis: "heuristic-v1";
    model: string;
    inputChars: number;
    perRequestInputTokens: number;
    estimatedInputTokens: number;
    estimatedOutputTokens: number;
    estimatedTotalTokens: number;
    estimatedCost?: number;
    hasCostEstimate: boolean;
    estimatedLatencyMs: number;
    requestCount: number;
    routeCount: number;
}

/** 字符级 token 启发式：CJK 字符约 1 token/字，其它字符约 4 字符/token。 */
export function estimateAiTokens(raw: unknown): number {
    const text = typeof raw === "string" ? raw : String(raw ?? "");
    if (!text.trim()) return 0;
    const cjk = text.match(/[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/g)?.length ?? 0;
    const other = Math.max(0, text.length - cjk);
    return cjk + Math.ceil(other / 4);
}

function estimateMessageTokens(messages: readonly AiRunMessageLike[] | undefined, text: string | undefined): {tokens: number; chars: number} {
    let tokens = 0;
    let chars = 0;
    if (typeof text === "string" && text.length > 0) {
        const t = estimateAiTokens(text);
        tokens += t + 4;
        chars += text.length;
    }
    if (Array.isArray(messages)) {
        for (const message of messages.slice(0, 64)) {
            const content = typeof message?.content === "string" ? message.content : "";
            if (!content) continue;
            tokens += estimateAiTokens(content) + 4;
            chars += content.length;
        }
    }
    return {tokens, chars};
}

/** 纯本地跑前预估：不读取凭据、不发网络请求；价格为调用方自定义币种/每 1k token。 */
export function estimateAiRun(input: AiRunEstimateInput | null | undefined): AiRunEstimate {
    const source: Record<string, unknown> = isRecord(input) ? input : {};
    const requestCount = clampInt(source.requestCount, 1, 1000, 1);
    const routeCount = clampInt(source.routeCount, 1, 10, 1);
    const maxTokens = clampInt(source.maxTokens, 1, 65536, LV_AI_EXPECTED_OUTPUT_TOKENS_DEFAULT);
    const latencyPerHopMs = clampNumber(source.latencyPerHopMs, 0, 60000, LV_AI_LATENCY_PER_HOP_MS_DEFAULT);
    const perRequest = estimateMessageTokens(
        Array.isArray(source.messages) ? (source.messages as readonly AiRunMessageLike[]) : undefined,
        typeof source.text === "string" ? source.text : undefined,
    );
    const estimatedInputTokens = perRequest.tokens * requestCount;
    const estimatedOutputTokens = maxTokens * requestCount;
    const estimatedTotalTokens = estimatedInputTokens + estimatedOutputTokens;
    const inputPrice = finiteNumber(source.inputPricePer1k);
    const outputPrice = finiteNumber(source.outputPricePer1k);
    const hasCostEstimate = (inputPrice !== undefined && inputPrice >= 0) || (outputPrice !== undefined && outputPrice >= 0);
    const estimatedCost = hasCostEstimate
        ? Math.round((
            (estimatedInputTokens / 1000) * Math.max(0, inputPrice ?? 0)
            + (estimatedOutputTokens / 1000) * Math.max(0, outputPrice ?? 0)
        ) * 10000) / 10000
        : undefined;
    const model = cleanText(source.model, 80) || "unknown";
    return {
        version: LV_AI_ESTIMATE_VERSION,
        basis: "heuristic-v1",
        model,
        inputChars: perRequest.chars,
        perRequestInputTokens: perRequest.tokens,
        estimatedInputTokens,
        estimatedOutputTokens,
        estimatedTotalTokens,
        ...(estimatedCost !== undefined ? {estimatedCost} : {}),
        hasCostEstimate,
        estimatedLatencyMs: Math.round(routeCount * latencyPerHopMs),
        requestCount,
        routeCount,
    };
}

/* ========================================================================= */
/* 2. 429 断点续跑                                                            */
/* ========================================================================= */

export type AiRunCheckpointStatus = "running" | "paused_429" | "completed" | "failed";

export interface AiRunCheckpointItem {
    id: string;
    digest?: string;
    done: boolean;
    attempts: number;
    lastError?: string;
}

export interface AiRunCheckpoint {
    v: typeof LV_AI_CHECKPOINT_VERSION;
    id: string;
    taskType?: string;
    sourceBlockId?: string;
    status: AiRunCheckpointStatus;
    createdAt: number;
    updatedAt: number;
    attempts: number;
    nextRetryAt?: number;
    lastError?: string;
    items: AiRunCheckpointItem[];
}

export interface AiRunCheckpointResumeResult {
    ok: boolean;
    reason?: "invalid" | "completed" | "wait";
    retryAfterMs?: number;
    pendingIds: string[];
    checkpoint?: AiRunCheckpoint;
}

const CHECKPOINT_STATUSES: readonly AiRunCheckpointStatus[] = ["running", "paused_429", "completed", "failed"];

function cleanCheckpointId(value: unknown): string {
    if (typeof value !== "string") return "";
    const text = value.trim();
    if (!text || text.length > 160 || /[\u0000-\u001f\u007f]/.test(text)) return "";
    return text;
}

function errorExcerpt(value: unknown): string {
    return cleanText(value, 160);
}

/** 429 指数退避（确定性，无抖动）：1s, 2s, 4s, 8s, 16s, 30s 封顶。 */
export function computeAi429RetryDelayMs(attempt: number): number {
    const n = Math.max(1, Math.trunc(finiteNumber(attempt) ?? 1));
    return Math.min(30000, 1000 * (2 ** Math.min(n - 1, 5)));
}

/** 解析 HTTP Retry-After（秒数或 HTTP-date）；无效返回 undefined，最大值钳到 5 分钟。 */
export function parseAiRetryAfterMs(value: unknown, nowMs = Date.now()): number | undefined {
    if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
        return Math.min(LV_AI_CHECKPOINT_MAX_RETRY_MS, Math.round(value));
    }
    if (typeof value !== "string") return undefined;
    const text = value.trim();
    if (!text) return undefined;
    if (/^\d+(?:\.\d+)?$/.test(text)) {
        const ms = Math.round(Number(text) * 1000);
        return Number.isFinite(ms) ? Math.min(LV_AI_CHECKPOINT_MAX_RETRY_MS, Math.max(0, ms)) : undefined;
    }
    const when = Date.parse(text);
    if (!Number.isFinite(when)) return undefined;
    const now = finiteNumber(nowMs) ?? Date.now();
    return Math.min(LV_AI_CHECKPOINT_MAX_RETRY_MS, Math.max(0, Math.round(when - now)));
}

export function createAiRunCheckpoint(input: {
    id: string;
    itemIds: readonly string[];
    taskType?: string;
    sourceBlockId?: string;
    now?: number;
}): AiRunCheckpoint {
    if (!isRecord(input)) throw new TypeError("Invalid AI checkpoint input");
    const id = cleanCheckpointId(input.id);
    if (!id) throw new TypeError("Invalid AI checkpoint id");
    const rawItems = Array.isArray(input.itemIds) ? input.itemIds : [];
    if (rawItems.length === 0 || rawItems.length > LV_AI_CHECKPOINT_MAX_ITEMS) {
        throw new RangeError(`AI checkpoint requires 1..${LV_AI_CHECKPOINT_MAX_ITEMS} items`);
    }
    const seen = new Set<string>();
    const items: AiRunCheckpointItem[] = [];
    for (const raw of rawItems) {
        const itemId = cleanCheckpointId(raw);
        if (!itemId) throw new TypeError("Invalid AI checkpoint item id");
        if (seen.has(itemId)) throw new RangeError("Duplicate AI checkpoint item id");
        seen.add(itemId);
        items.push({id: itemId, done: false, attempts: 0});
    }
    const now = normalizeTimestamp(input.now, Date.now());
    const taskType = cleanText(input.taskType, 64);
    const sourceBlockId = normalizeAiSourceBlockId(input.sourceBlockId);
    return {
        v: LV_AI_CHECKPOINT_VERSION,
        id,
        ...(taskType ? {taskType} : {}),
        ...(sourceBlockId ? {sourceBlockId} : {}),
        status: "running",
        createdAt: now,
        updatedAt: now,
        attempts: 0,
        items,
    };
}

/** 严格解析持久化检查点；任何字段损坏/版本未知/越界均返回 null（fail-closed）。 */
export function parseAiRunCheckpoint(raw: unknown): AiRunCheckpoint | null {
    if (!isRecord(raw) || raw.v !== LV_AI_CHECKPOINT_VERSION) return null;
    const id = cleanCheckpointId(raw.id);
    if (!id) return null;
    const status = raw.status;
    if (typeof status !== "string" || !CHECKPOINT_STATUSES.includes(status as AiRunCheckpointStatus)) return null;
    const createdAt = finiteNumber(raw.createdAt);
    const updatedAt = finiteNumber(raw.updatedAt);
    const attempts = finiteNumber(raw.attempts);
    if (createdAt === undefined || createdAt < 0 || updatedAt === undefined || updatedAt < 0) return null;
    if (attempts === undefined || attempts < 0 || !Number.isInteger(attempts)) return null;
    if (!Array.isArray(raw.items) || raw.items.length === 0 || raw.items.length > LV_AI_CHECKPOINT_MAX_ITEMS) return null;
    const seen = new Set<string>();
    const items: AiRunCheckpointItem[] = [];
    for (const rawItem of raw.items) {
        if (!isRecord(rawItem)) return null;
        const itemId = cleanCheckpointId(rawItem.id);
        if (!itemId || seen.has(itemId)) return null;
        if (typeof rawItem.done !== "boolean") return null;
        const itemAttempts = finiteNumber(rawItem.attempts);
        if (itemAttempts === undefined || itemAttempts < 0 || !Number.isInteger(itemAttempts)) return null;
        const digest = rawItem.digest === undefined ? undefined : cleanText(rawItem.digest, 64);
        const lastError = rawItem.lastError === undefined ? undefined : errorExcerpt(rawItem.lastError);
        seen.add(itemId);
        items.push({
            id: itemId,
            ...(digest ? {digest} : {}),
            done: rawItem.done,
            attempts: itemAttempts,
            ...(lastError ? {lastError} : {}),
        });
    }
    const taskType = raw.taskType === undefined ? undefined : cleanText(raw.taskType, 64);
    const sourceBlockId = raw.sourceBlockId === undefined ? undefined : normalizeAiSourceBlockId(raw.sourceBlockId);
    const nextRetryAt = raw.nextRetryAt === undefined ? undefined : finiteNumber(raw.nextRetryAt);
    if (raw.nextRetryAt !== undefined && (nextRetryAt === undefined || nextRetryAt < 0)) return null;
    const lastError = raw.lastError === undefined ? undefined : errorExcerpt(raw.lastError);
    return {
        v: LV_AI_CHECKPOINT_VERSION,
        id,
        ...(taskType ? {taskType} : {}),
        ...(sourceBlockId ? {sourceBlockId} : {}),
        status: status as AiRunCheckpointStatus,
        createdAt: Math.trunc(createdAt),
        updatedAt: Math.trunc(updatedAt),
        attempts,
        ...(nextRetryAt !== undefined ? {nextRetryAt: Math.trunc(nextRetryAt)} : {}),
        ...(lastError ? {lastError} : {}),
        items,
    };
}

function requireCheckpoint(raw: unknown): AiRunCheckpoint {
    const parsed = parseAiRunCheckpoint(raw);
    if (!parsed) throw new TypeError("Invalid AI checkpoint");
    return parsed;
}

function cloneCheckpoint(cp: AiRunCheckpoint): AiRunCheckpoint {
    return {
        ...cp,
        items: cp.items.map((item) => ({...item})),
    };
}

/** 收到 429 时只更新重试时间与状态，不丢已完成项；已完成检查点拒绝改写。 */
export function markAiCheckpointRateLimited(
    raw: unknown,
    options: {now?: number; retryAfterMs?: number; error?: string} = {},
): AiRunCheckpoint {
    const cp = cloneCheckpoint(requireCheckpoint(raw));
    if (cp.status === "completed" || cp.items.every((item) => item.done)) {
        throw new RangeError("Completed AI checkpoint cannot be paused");
    }
    const now = normalizeTimestamp(options.now, Date.now());
    const attempts = cp.attempts + 1;
    const delay = clampNumber(options.retryAfterMs, 0, LV_AI_CHECKPOINT_MAX_RETRY_MS, computeAi429RetryDelayMs(attempts));
    cp.status = "paused_429";
    cp.attempts = attempts;
    cp.updatedAt = now;
    cp.nextRetryAt = Math.trunc(now + delay);
    cp.lastError = errorExcerpt(options.error) || "rate_limited_429";
    return cp;
}

/** 标记单个条目成功（幂等）；全部完成后状态自动收口为 completed。 */
export function markAiCheckpointItemDone(
    raw: unknown,
    itemId: string,
    options: {now?: number; digest?: string} = {},
): AiRunCheckpoint {
    const cp = cloneCheckpoint(requireCheckpoint(raw));
    const cleanId = cleanCheckpointId(itemId);
    const item = cp.items.find((entry) => entry.id === cleanId);
    if (!item) throw new RangeError("Unknown AI checkpoint item");
    const now = normalizeTimestamp(options.now, Date.now());
    item.done = true;
    const digest = cleanText(options.digest, 64);
    if (digest) item.digest = digest;
    delete item.lastError;
    cp.updatedAt = now;
    if (cp.items.every((entry) => entry.done)) {
        cp.status = "completed";
        delete cp.nextRetryAt;
        delete cp.lastError;
    }
    return cp;
}

/** 标记单个条目失败；retryable=true 时保持 running，否则收口 failed。 */
export function markAiCheckpointItemFailed(
    raw: unknown,
    itemId: string,
    options: {now?: number; error?: string; retryable?: boolean} = {},
): AiRunCheckpoint {
    const cp = cloneCheckpoint(requireCheckpoint(raw));
    const cleanId = cleanCheckpointId(itemId);
    const item = cp.items.find((entry) => entry.id === cleanId);
    if (!item) throw new RangeError("Unknown AI checkpoint item");
    const now = normalizeTimestamp(options.now, Date.now());
    item.attempts += 1;
    item.lastError = errorExcerpt(options.error) || "failed";
    cp.updatedAt = now;
    cp.status = options.retryable === false ? "failed" : "running";
    delete cp.nextRetryAt;
    return cp;
}

/** 429 冷却到期后恢复：未到期返回 wait，绝不跳过等待或重放已完成项。 */
export function resumeAiRunCheckpoint(
    raw: unknown,
    options: {now?: number; force?: boolean} = {},
): AiRunCheckpointResumeResult {
    const cp = parseAiRunCheckpoint(raw);
    if (!cp) return {ok: false, reason: "invalid", pendingIds: []};
    const pendingIds = cp.items.filter((item) => !item.done).map((item) => item.id);
    if (pendingIds.length === 0) return {ok: false, reason: "completed", pendingIds: [], checkpoint: cp};
    const now = normalizeTimestamp(options.now, Date.now());
    if (cp.status === "paused_429" && cp.nextRetryAt !== undefined && now < cp.nextRetryAt && options.force !== true) {
        return {ok: false, reason: "wait", retryAfterMs: cp.nextRetryAt - now, pendingIds, checkpoint: cp};
    }
    const resumed = cloneCheckpoint(cp);
    resumed.status = "running";
    resumed.updatedAt = now;
    delete resumed.nextRetryAt;
    delete resumed.lastError;
    return {ok: true, pendingIds, checkpoint: resumed};
}

/* ========================================================================= */
/* 3. 原块溯源                                                                */
/* ========================================================================= */

export interface AiSourceProvenanceInput {
    sourceBlockId?: unknown;
    sourceDocId?: unknown;
    sourceTitle?: unknown;
    content?: unknown;
    now?: number;
}

export interface AiSourceProvenance {
    version: typeof LV_AI_PROVENANCE_VERSION;
    sourceBlockId: string;
    sourceDocId: string;
    sourceTitle: string;
    contentDigest: string;
    contentChars: number;
    capturedAt: number;
}

export function isAiSourceBlockId(value: unknown): value is string {
    return typeof value === "string" && LV_AI_SOURCE_BLOCK_ID_RE.test(value.trim());
}

export function normalizeAiSourceBlockId(value: unknown): string {
    return isAiSourceBlockId(value) ? value.trim() : "";
}

/** 构造原块溯源元数据；来源块 ID 非法返回 null；不修改任何原块内容。 */
export function buildAiSourceProvenance(input: AiSourceProvenanceInput | null | undefined): AiSourceProvenance | null {
    if (!isRecord(input)) return null;
    const sourceBlockId = normalizeAiSourceBlockId(input.sourceBlockId);
    if (!sourceBlockId) return null;
    const content = typeof input.content === "string" ? input.content : "";
    return {
        version: LV_AI_PROVENANCE_VERSION,
        sourceBlockId,
        sourceDocId: normalizeAiSourceBlockId(input.sourceDocId),
        sourceTitle: cleanText(input.sourceTitle, 200),
        contentDigest: digestAiText(content),
        contentChars: content.length,
        capturedAt: normalizeTimestamp(input.now, Date.now()),
    };
}

/** 生成可写入 AI 结果块的自定义属性（仅结果元数据，不写原块）。 */
export function buildAiSourceAttrs(provenance: AiSourceProvenance | null | undefined): Record<string, string> {
    if (!provenance || !isAiSourceBlockId(provenance.sourceBlockId)) return {};
    return {
        [LV_AI_SOURCE_ATTRS.blockId]: provenance.sourceBlockId,
        [LV_AI_SOURCE_ATTRS.digest]: provenance.contentDigest,
        [LV_AI_SOURCE_ATTRS.capturedAt]: String(Math.trunc(provenance.capturedAt)),
        ...(provenance.sourceDocId ? {[LV_AI_SOURCE_ATTRS.docId]: provenance.sourceDocId} : {}),
    };
}

/** 从结果块属性恢复原块溯源；缺来源块 ID 或摘要格式异常返回 null。 */
export function readAiSourceProvenance(attrs: unknown): {sourceBlockId: string; sourceDocId: string; contentDigest: string; capturedAt: number} | null {
    if (!isRecord(attrs)) return null;
    const sourceBlockId = normalizeAiSourceBlockId(attrs[LV_AI_SOURCE_ATTRS.blockId]);
    if (!sourceBlockId) return null;
    const contentDigest = cleanText(attrs[LV_AI_SOURCE_ATTRS.digest], 64);
    if (!/^[0-9a-f]{16}$/.test(contentDigest)) return null;
    const capturedAt = finiteNumber(Number(attrs[LV_AI_SOURCE_ATTRS.capturedAt]));
    const sourceDocId = normalizeAiSourceBlockId(attrs[LV_AI_SOURCE_ATTRS.docId]);
    return {
        sourceBlockId,
        sourceDocId,
        contentDigest,
        capturedAt: capturedAt !== undefined && capturedAt >= 0 ? Math.trunc(capturedAt) : 0,
    };
}

/* ========================================================================= */
/* 4. 脱敏预览                                                                */
/* ========================================================================= */

export type AiPreviewPolicy = "strict" | "standard" | "none";

export interface AiRedactedPreviewInput {
    text?: string;
    messages?: readonly AiRunMessageLike[];
    policy?: AiPreviewPolicy;
    maxChars?: number;
}

export interface AiRedactedPreview {
    version: typeof LV_AI_PREVIEW_VERSION;
    policy: AiPreviewPolicy;
    text: string;
    masked: boolean;
    redactionCount: number;
    truncated: boolean;
    originalChars: number;
    shownChars: number;
}

function applyMask(
    source: string,
    pattern: RegExp,
    replacement: string | ((...args: string[]) => string),
): {text: string; count: number} {
    let count = 0;
    const text = source.replace(pattern, (...args: string[]) => {
        count += 1;
        return typeof replacement === "function" ? replacement(...args) : replacement.replace(/\$(\d+)/g, (_m, n) => args[Number(n)] ?? "");
    });
    return {text, count};
}

/** 纯本地脱敏文本：standard/strict 遮蔽密钥、Bearer、证件号、银行卡、手机号、邮箱；strict 额外遮蔽 URL query 值。 */
export function redactAiPreviewText(raw: unknown, policy: AiPreviewPolicy = "standard"): {text: string; redactionCount: number} {
    const source = String(raw ?? "").replace(/\r\n?/g, "\n");
    if (policy === "none" || !source) return {text: source, redactionCount: 0};
    let text = source;
    let redactionCount = 0;
    const steps: Array<[RegExp, string | ((...args: string[]) => string)]> = [
        [/\b(Authorization\s*[:=]\s*)(?:Bearer\s+)?([^\s"',;]{8,})/gi, (_m, head) => `${head}[REDACTED]`],
        [/\b(sk-[A-Za-z0-9_-]{16,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AIza[0-9A-Za-z_-]{20,}|xox[baprs]-[A-Za-z0-9-]{10,})/g, "[KEY_REDACTED]"],
        [/\b(api[_-]?key|access[_-]?token|secret|password|passwd|token)\s*[:=]\s*([^\s"',;&]{4,})/gi, (_m, key) => `${key}=[REDACTED]`],
        [/\bBearer\s+[A-Za-z0-9._~+/=-]{12,}\b/g, "Bearer [REDACTED]"],
        [/\b([1-9]\d{5})(?:18|19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])(\d{3}[\dXx])\b/g, "$1********$2"],
        [/\b([4-6]\d{3})\s?(\d{4})\s?(\d{4})\s?(\d{4,7})\b/g, (_m, head) => `${head} **** **** [BANK_CARD]`],
        [/(^|[^\d])(1[3-9]\d)(\d{4})(\d{4})(?!\d)/g, (_m, prefix, head, _mid, tail) => `${prefix}${head}****${tail}`],
        [/\b([a-zA-Z0-9_.+-])[a-zA-Z0-9_.+-]*@([a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+)\b/g, "$1***@$2"],
    ];
    if (policy === "strict") {
        steps.push([/([?&][^=\s&#]+)=([^&#\s]+)/g, "$1=[REDACTED]"]);
    }
    for (const [pattern, replacement] of steps) {
        const step = applyMask(text, pattern, replacement);
        text = step.text;
        redactionCount += step.count;
    }
    return {text, redactionCount};
}

/** 构造有界脱敏预览；不会返回原始密钥/证件号，超长按 Unicode 码点截断。 */
export function buildAiRedactedPreview(input: AiRedactedPreviewInput | null | undefined): AiRedactedPreview {
    const source: Record<string, unknown> = isRecord(input) ? input : {};
    const policy: AiPreviewPolicy = source.policy === "strict" || source.policy === "none" ? source.policy : "standard";
    let raw = "";
    if (typeof source.text === "string") {
        raw = source.text;
    } else if (Array.isArray(source.messages)) {
        raw = (source.messages as readonly AiRunMessageLike[])
            .slice(0, 64)
            .map((message) => {
                const role = cleanText(message?.role, 24) || "message";
                const content = typeof message?.content === "string" ? message.content : "";
                return `${role}: ${content}`;
            })
            .join("\n");
    }
    raw = raw.replace(/\r\n?/g, "\n");
    const redacted = redactAiPreviewText(raw, policy);
    const maxChars = clampInt(source.maxChars, 1, LV_AI_PREVIEW_MAX_CHARS, LV_AI_PREVIEW_DEFAULT_MAX_CHARS);
    const chars = Array.from(redacted.text);
    const truncated = chars.length > maxChars;
    const text = truncated ? `${chars.slice(0, Math.max(0, maxChars - 1)).join("")}…` : redacted.text;
    return {
        version: LV_AI_PREVIEW_VERSION,
        policy,
        text,
        masked: redacted.redactionCount > 0,
        redactionCount: redacted.redactionCount,
        truncated,
        originalChars: raw.length,
        shownChars: text.length,
    };
}
