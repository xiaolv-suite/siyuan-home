// GENERATED — do not edit. Projected from packages/lv-kit/lv-kernel-mcp.ts by sync-kit --emit-lock.
// 小驴生态 · 内核 MCP capability 统一封装（POC，纯 TS / goja 兼容）
// 目标：让各插件 kernel.js 用一份共享底座完成：
// - siyuan.agent.registerCapability 包装（输入校验、统一信封、effects/actionEffects 自动分类）
// - 写能力安全：默认关闭的用户写开关（petal settings 热读）、dryRun 预览、一次性 confirmToken（TTL + 参数 hash）、
//   写前备份/写后回读/回滚令牌、审计脱敏日志
// 约束：本文件不 import 任何 Node builtins / DOM / siyuan 运行时；仅依赖注入（siyuan 对象或 storage/logger）。
// 分发：由 packages/lv-kit 经 suite.mjs KIT_EXTRA_FILES 投射到各仓 src/libs/lv-kernel-mcp.ts，由各仓 kernel.ts 打包进 kernel.js。
// 详细 API/示例见 packages/lv-kit/docs/lv-kernel-mcp.md。

import { trimBoundedLogEntries } from "./core/lv-bounded-log";

export interface McpEffectFlags {
    localRead?: boolean;
    localWrite?: boolean;
    dataEgress?: boolean;
    externalCost?: boolean;
}

/**
 * R15 远端/云端 MCP 输出脱敏策略。
 * - 所有 capability 成功返回值（只读 data、写 preview/result/backup/readback、回滚 result）都会先经内置脱敏；
 * - 内置强制敏感字段（证件号/银行卡/病历/诊断/联系方式/私密备注）不可通过 allowKeys 豁免；
 * - allowKeys 只能把“软敏感”字段（例如计数型 amount、业务 note）声明为可透出，文本模式脱敏仍生效。
 */
export interface McpRedactionPolicy {
    /** 额外强制整体遮蔽的字段名（大小写/下划线/连字符/空格不敏感） */
    maskKeys?: string[];
    /** 可安全透出的软敏感字段白名单（不能豁免强制敏感字段） */
    allowKeys?: string[];
    /** 是否对自由文本做手机号/邮箱/证件号/银行卡/密钥模式脱敏，默认 true */
    redactText?: boolean;
}

export interface McpStorageObjectLike {
    text(): Promise<string>;
}

export interface McpStorageLike {
    get(path: string): Promise<McpStorageObjectLike>;
    put?(path: string, content: string): Promise<void>;
}

export interface McpLoggerLike {
    info?(message: string): unknown;
    warn?(message: string): unknown;
    error?(message: string): unknown;
}

export interface McpAgentLike {
    registerCapability(
        name: string,
        config: unknown,
        handler: (input: Record<string, unknown>) => unknown,
    ): Promise<{ name?: string; id?: string }>;
    unregisterCapability(name: string): Promise<void>;
}

/** 内核插件运行时里需要的 siyuan 字段（真实 siyuan/kernel.ISiyuan 结构兼容） */
export interface KernelMcpSiyuanLike {
    plugin?: { name?: string };
    storage?: McpStorageLike;
    logger?: McpLoggerLike;
    agent: McpAgentLike;
}

export type McpPhase = "read" | "preview" | "confirm" | "rollback";
export type McpAuditPhase = "read" | "dryRun" | "confirm" | "rollback" | "reject";

export interface McpActionContext {
    capability: string;
    action: string;
    phase: McpPhase;
    dryRun: boolean;
    now: () => number;
    storage?: McpStorageLike;
    logger?: McpLoggerLike;
}

export interface McpRollbackRecord {
    action: string;
    rollbackToken: string;
    backup?: unknown;
    result?: unknown;
    createdAt: number;
    used: boolean;
    rolledBack: boolean;
}

export interface McpActionDefinition {
    description?: string;
    /** true 或 effects.localWrite=true 时归类为写 action（支持 dryRun/confirmToken/备份/回读/回滚） */
    write?: boolean;
    effects?: McpEffectFlags;
    /** 该 action 自身必填的业务参数名（在全局 required 之外按 action 校验） */
    required?: string[];
    /** 写 action 的 dryRun 预览（R15 必填：写 action 必须提供 preview）；仅回给已授权调用方并先经输出脱敏 */
    preview?: (input: Record<string, unknown>, ctx: McpActionContext) => unknown | Promise<unknown>;
    run: (input: Record<string, unknown>, ctx: McpActionContext) => unknown | Promise<unknown>;
    /** 写前备份/快照（可选）；抛错则中止写入 */
    backup?: (input: Record<string, unknown>, ctx: McpActionContext) => unknown | Promise<unknown>;
    /** 写后回读校验（可选）；抛错不撤销写入，但会写入回执的 readback 结果 */
    readback?: (
        input: Record<string, unknown>,
        result: unknown,
        ctx: McpActionContext,
    ) => unknown | Promise<unknown>;
    /** 回滚实现（R15 写 action 必填）；定义后默认自动提供 rollback_write action */
    rollback?: (
        input: Record<string, unknown>,
        ctx: McpActionContext,
        record: McpRollbackRecord,
    ) => unknown | Promise<unknown>;
}

export type McpSchema = Record<string, unknown>;

export interface McpCapabilityDefinition {
    /** capability 本地名（例如 lv_exam / lv_cards），会拼成 plugin__<plugin>__<name>__<hash> */
    name: string;
    title?: string;
    /** 面向模型/用户的自然语言说明，建议标注 [read]/[write] */
    description: string;
    actions: Record<string, McpActionDefinition>;
    /** 远端/云端 MCP 输出脱敏策略（R15）；未提供时仍启用内置默认脱敏 */
    redaction?: McpRedactionPolicy;
    /** 除 action 外的业务入参 JSON Schema 属性表；默认 additionalProperties:false */
    properties?: Record<string, McpSchema>;
    /** 全局必填业务参数（action 始终必填） */
    required?: string[];
    /** 自定义完整 inputSchema 时提供（覆盖自动生成；仍会执行内置白名单/action 必填校验） */
    inputSchema?: McpSchema;
    /** 用户写开关所在 petal JSON 路径（相对 siyuan.storage 根），默认 settings.json */
    settingsPath?: string;
    /** 写开关键名，默认 mcpWritesEnabled */
    writeEnabledKey?: string;
    /** 写开关缺省值；按裁定默认 false（仅测试/显式覆盖时用） */
    writeEnabledDefault?: boolean;
    /** 写开关关闭时的拒绝文案 */
    writeDisabledMessage?: string;
    /** confirmToken 有效期（毫秒），默认 5 分钟 */
    confirmTtlMs?: number;
    /** 内存 pending/preview 令牌上限，默认 50 */
    maxPendingTokens?: number;
    /** 内存回滚记录上限，默认 20 */
    maxRollbackRecords?: number;
    /** 是否在任何写 action 定义 rollback 时自动暴露 rollback_write，默认 true */
    exposeRollbackAction?: boolean;
    /** 自动回滚 action 名，默认 rollback_write */
    rollbackActionName?: string;
    /** 可注入覆盖 storage（默认 register 时取 siyuan.storage） */
    storage?: McpStorageLike;
    logger?: McpLoggerLike;
    now?: () => number;
    random?: () => number;
    /** 审计环形日志条数上限，默认 200 */
    auditLimit?: number;
    /** 审计回调（只含元数据；可用于插件侧持久化） */
    onAudit?: (entry: McpAuditEntry) => void;
}

export interface McpAuditEntry {
    ts: number;
    capability: string;
    action: string;
    phase: McpAuditPhase;
    ok: boolean;
    code?: string;
    dryRun?: boolean;
    durationMs: number;
}

export interface McpToolEnvelope {
    ok: boolean;
    action: string;
    data?: unknown;
    error?: { code: string; message: string };
}

export interface KernelMcpRuntime {
    readonly name: string;
    readonly config: {
        title?: string;
        description: string;
        inputSchema: McpSchema;
        effects: McpEffectFlags;
        actionEffects: Record<string, McpEffectFlags>;
    };
    readonly handler: (input: Record<string, unknown>) => Promise<McpToolEnvelope>;
    readonly getAuditLog: () => McpAuditEntry[];
    readonly getActionNames: () => string[];
    readonly isWriteEnabled: () => Promise<boolean>;
}

export interface KernelMcpRegistration {
    runtime: KernelMcpRuntime;
    registered: { name: string; id?: string };
}

export class McpToolError extends Error {
    readonly code: string;

    constructor(code: string, message: string) {
        super(message);
        this.name = "McpToolError";
        this.code = code;
    }
}

const ACTION_NAME_RE = /^[A-Za-z][A-Za-z0-9_]{0,47}$/;
const CAPABILITY_NAME_RE = /^[A-Za-z][A-Za-z0-9_]{0,47}$/;
const CONTROL_KEYS = new Set(["action", "dryRun", "confirmToken", "rollbackToken"]);
const DEFAULT_SETTINGS_PATH = "settings.json";
const DEFAULT_WRITE_KEY = "mcpWritesEnabled";
const DEFAULT_CONFIRM_TTL_MS = 5 * 60 * 1000;
const DEFAULT_MAX_PENDING = 50;
const DEFAULT_MAX_ROLLBACKS = 20;
const DEFAULT_AUDIT_LIMIT = 200;
const DEFAULT_WRITE_DISABLED_MESSAGE =
    "外部 MCP 写入默认关闭：请在插件设置中开启写开关（settings.json 的 mcpWritesEnabled=true）后重试。";

function isPlainRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function errText(error: unknown): string {
    if (error instanceof Error) return error.message || error.name;
    return String(error);
}

function summarizeText(text: string, maxLen: number): string {
    const s = String(text ?? "");
    if (s.length <= maxLen) return s;
    let head = s.slice(0, maxLen);
    if (/[\uD800-\uDBFF]$/.test(head)) head = head.slice(0, -1);
    return `${head}…`;
}

/**
 * 脱敏文本：去除常见 Token/Bearer/API Key/sk-/ghp_/AIza/xoxb-/data:image base64/长十六进制串并截断。
 * 仅用于日志与错误提示，不用于数据本身。
 */
export function redactSensitiveText(input: unknown, maxLen = 400): string {
    let s = String(input ?? "");
    s = s.replace(/(Authorization\s*[:=：]\s*)(Token|Bearer)\s+[A-Za-z0-9._~+/=-]+/gi, "$1$2 [REDACTED]");
    s = s.replace(/\b(Token|Bearer)(\s*[:：=]\s*|\s+)([A-Za-z0-9._~+/=-]+)/gi, "$1$2[REDACTED]");
    s = s.replace(
        /((?:api[_-]?key|accessAuthCode|authorization|password|passwd|secret|token)["']?\s*[:=：]\s*)("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^\s,;"'{}]+)/gi,
        (_match: string, prefix: string, value: string) =>
            `${prefix}${value[0] === '"' || value[0] === "'" ? value[0] + "[REDACTED]" + value[0] : "[REDACTED]"}`,
    );
    s = s.replace(/\bdata:image\/[A-Za-z0-9.+-]+(?:;[A-Za-z0-9=._-]+)*;base64,[A-Za-z0-9+/=_-]+/gi, "[REDACTED]");
    s = s.replace(/\bsk-[A-Za-z0-9_-]{8,}\b/g, "[REDACTED]");
    s = s.replace(/\b(?:gh[pousr]|github_pat)_[0-9A-Za-z_]{4,}(?![0-9A-Za-z_])/g, "[REDACTED]");
    s = s.replace(/\bAIza[0-9A-Za-z_-]{8,}(?![0-9A-Za-z_-])/g, "[REDACTED]");
    s = s.replace(/\b(?:xox[baprcs]-|xapp-)[0-9A-Za-z_.-]{4,}(?![0-9A-Za-z_.-])/g, "[REDACTED]");
    s = s.replace(/\b[a-f0-9]{32,}\b/gi, "[REDACTED]");
    s = s.replace(/\s+/g, " ").trim();
    return summarizeText(s, maxLen);
}

/* ============================ R15 远端输出脱敏 ============================ */

function hasOwnKey(record: Record<string, boolean>, key: string): boolean {
    return Object.prototype.hasOwnProperty.call(record, key);
}

function normalizeSensitiveKey(key: string): string {
    return String(key ?? "").toLowerCase().replace(/[\s_\-.:/]+/g, "");
}

function stars(count: number): string {
    return new Array(Math.max(1, count) + 1).join("*");
}

const MANDATORY_SENSITIVE_KEYS: string[] = [
    "idcard", "idcardno", "idnumber", "identitycard", "identityno", "identitynumber",
    "passport", "passportno", "passportnumber",
    "bankcard", "bankcardno", "bankaccount", "accountno", "accountnumber", "iban",
    "medicalrecord", "medicalrecordno", "healthrecord", "recordno",
    "diagnosis", "disease", "prescription", "medication", "drugs",
    "phone", "mobile", "tel", "telephone", "cellphone",
    "email", "mail", "wechat", "wechatid", "wxid", "qq",
    "address", "homeaddress", "contactaddress",
    "notes", "privatenote", "secretnote", "sensitivenote",
    "身份证", "身份证号", "证件号", "护照", "银行卡", "银行账号",
    "病历", "病历号", "诊断", "处方", "手机号", "电话", "邮箱", "微信", "住址", "地址", "备注", "私密备注",
];
const SOFT_SENSITIVE_KEYS: string[] = [
    "note", "detail", "amount", "price", "cost", "money", "expense", "balance",
    "salary", "income", "birthday", "sex", "gender", "patient", "health", "fee", "totalamount",
];

function buildKeySet(keys: string[]): Record<string, boolean> {
    const out: Record<string, boolean> = {};
    for (let i = 0; i < keys.length; i++) {
        const normalized = normalizeSensitiveKey(keys[i]);
        if (normalized) out[normalized] = true;
    }
    return out;
}

const MANDATORY_SENSITIVE_KEY_SET = buildKeySet(MANDATORY_SENSITIVE_KEYS);
const SOFT_SENSITIVE_KEY_SET = buildKeySet(SOFT_SENSITIVE_KEYS);

/**
 * R15 自由文本脱敏：手机号/邮箱/18 位身份证/银行卡/密钥/data URI；
 * 与 redactSensitiveText 不同，保留原文空白与长度，不做截断。
 */
export function redactSensitiveFieldText(input: unknown): string {
    let s = String(input ?? "");
    if (!s) return s;
    s = s.replace(/\bdata:image\/[A-Za-z0-9.+-]+(?:;[A-Za-z0-9=._-]+)*;base64,[A-Za-z0-9+/=_-]+/gi, "[REDACTED]");
    s = s.replace(/(Authorization\s*[:=：]\s*)(Token|Bearer)\s+[A-Za-z0-9._~+/=-]+/gi, "$1$2 [REDACTED]");
    s = s.replace(/\b(Token|Bearer)(\s*[:：=]\s*|\s+)([A-Za-z0-9._~+/=-]+)/gi, "$1$2[REDACTED]");
    s = s.replace(
        /((?:api[_-]?key|accessAuthCode|authorization|password|passwd|secret|token)["']?\s*[:=：]\s*)("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|[^\s,;"'{}]+)/gi,
        (_match: string, prefix: string, value: string) =>
            `${prefix}${value[0] === '"' || value[0] === "'" ? value[0] + "[REDACTED]" + value[0] : "[REDACTED]"}`,
    );
    s = s.replace(/\bsk-[A-Za-z0-9_-]{8,}\b/g, "[REDACTED]");
    s = s.replace(/\b(?:gh[pousr]|github_pat)_[0-9A-Za-z_]{4,}(?![0-9A-Za-z_])/g, "[REDACTED]");
    s = s.replace(/\bAIza[0-9A-Za-z_-]{8,}(?![0-9A-Za-z_-])/g, "[REDACTED]");
    s = s.replace(/\b(?:xox[baprcs]-|xapp-)[0-9A-Za-z_.-]{4,}(?![0-9A-Za-z_.-])/g, "[REDACTED]");
    s = s.replace(/\b[a-f0-9]{32,}\b/gi, "[REDACTED]");
    s = s.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, (match: string) => {
        const at = match.indexOf("@");
        return `***${at >= 0 ? match.slice(at) : ""}`;
    });
    s = s.replace(
        /(^|[^\dA-Za-z])([1-9]\d{5}(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}[\dXx])(?![\dA-Za-z])/g,
        (_match: string, lead: string, id: string) => `${lead}${id.slice(0, 3)}${stars(11)}${id.slice(-4)}`,
    );
    s = s.replace(
        /(^|[^\d])((?:\+?86[-\s]?)?1[3-9](?:[-\s]?\d){9})(?!\d)/g,
        (_match: string, lead: string, raw: string) => {
            const digits = raw.replace(/[^\d]/g, "");
            const mobile = digits.length > 11 ? digits.slice(digits.length - 11) : digits;
            const prefix = raw.charAt(0) === "+" ? "+86" : digits.length > 11 ? "86" : "";
            return `${lead}${prefix}${mobile.slice(0, 3)}${stars(4)}${mobile.slice(-4)}`;
        },
    );
    s = s.replace(/(^|[^\d])(\d{16,19})(?!\d)/g, (_match: string, lead: string, digits: string) =>
        `${lead}${digits.slice(0, 4)}${stars(digits.length - 8)}${digits.slice(-4)}`,
    );
    return s;
}

interface OutputSanitizeOptions {
    allow: Record<string, boolean>;
    mask: Record<string, boolean>;
    redactText: boolean;
    stack: unknown[];
    depth: number;
}

function sanitizeOutputNode(value: unknown, opts: OutputSanitizeOptions): unknown {
    if (value === null || value === undefined) return value;
    const valueType = typeof value;
    if (valueType === "string") return opts.redactText ? redactSensitiveFieldText(value) : value;
    if (valueType === "number" || valueType === "boolean") return value;
    if (valueType !== "object") return value;
    if (opts.depth > 24) return "[TRUNCATED]";
    if (opts.stack.indexOf(value) !== -1) return "[Circular]";
    if (value instanceof Date) return isNaN(value.getTime()) ? "" : value.toISOString();
    const nextStack = opts.stack.concat([value]);
    const nextOpts: OutputSanitizeOptions = {
        allow: opts.allow,
        mask: opts.mask,
        redactText: opts.redactText,
        stack: nextStack,
        depth: opts.depth + 1,
    };
    if (Array.isArray(value)) {
        const arr: unknown[] = [];
        for (let i = 0; i < value.length; i++) arr.push(sanitizeOutputNode(value[i], nextOpts));
        return arr;
    }
    const src = value as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    const keys = Object.keys(src);
    for (let i = 0; i < keys.length; i++) {
        const key = keys[i];
        const normalized = normalizeSensitiveKey(key);
        const valueAtKey = src[key];
        let masked = false;
        if (hasOwnKey(opts.mask, normalized)) masked = true;
        else if (hasOwnKey(MANDATORY_SENSITIVE_KEY_SET, normalized)) masked = true;
        else if (hasOwnKey(SOFT_SENSITIVE_KEY_SET, normalized) && !hasOwnKey(opts.allow, normalized)) masked = true;
        const nextValue = masked
            ? valueAtKey === null || valueAtKey === undefined || valueAtKey === ""
                ? valueAtKey
                : "[REDACTED]"
            : sanitizeOutputNode(valueAtKey, nextOpts);
        Object.defineProperty(out, key, { value: nextValue, enumerable: true, configurable: true, writable: true });
    }
    return out;
}

/**
 * R15 远端/云端 MCP 默认输出脱敏：深拷贝并遮蔽敏感字段 + 自由文本模式脱敏；不修改入参。
 * 未传 policy 时也执行内置默认策略（fail-safe）。
 */
export function sanitizeMcpOutput(value: unknown, policy: McpRedactionPolicy = {}): unknown {
    const allow: Record<string, boolean> = {};
    const mask: Record<string, boolean> = {};
    const allowList = Array.isArray(policy.allowKeys) ? policy.allowKeys : [];
    const maskList = Array.isArray(policy.maskKeys) ? policy.maskKeys : [];
    for (let i = 0; i < allowList.length; i++) {
        const key = normalizeSensitiveKey(allowList[i]);
        if (key) allow[key] = true;
    }
    for (let i = 0; i < maskList.length; i++) {
        const key = normalizeSensitiveKey(maskList[i]);
        if (key) mask[key] = true;
    }
    return sanitizeOutputNode(value, {
        allow,
        mask,
        redactText: policy.redactText !== false,
        stack: [],
        depth: 0,
    });
}

/** 稳定序列化：对象键排序、跳过 undefined 对象属性、数组 null 化 undefined；纯 JS 可移植。 */
export function stableStringify(value: unknown): string {
    if (value === undefined) return "null";
    if (value === null || typeof value !== "object") {
        const out = JSON.stringify(value);
        return out === undefined ? "null" : out;
    }
    if (Array.isArray(value)) {
        return `[${value.map((item) => (item === undefined ? "null" : stableStringify(item))).join(",")}]`;
    }
    const obj = value as Record<string, unknown>;
    const keys = Object.keys(obj)
        .filter((key) => obj[key] !== undefined)
        .sort();
    return `{${keys.map((key) => `${JSON.stringify(key)}:${stableStringify(obj[key])}`).join(",")}}`;
}

/** 纯 JS 稳定哈希（两次 FNV-1a 32 位拼 16 位 hex），不依赖 Node crypto。 */
function fnv1aHex(text: string, seed: number): string {
    let hash = seed >>> 0;
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i) & 0xff;
        hash = Math.imul(hash, 0x01000193) >>> 0;
        hash ^= (text.charCodeAt(i) >>> 8) & 0xff;
        hash = Math.imul(hash, 0x01000193) >>> 0;
    }
    return ("00000000" + (hash >>> 0).toString(16)).slice(-8);
}

/** 仅对业务参数（剔除 action/dryRun/confirmToken/rollbackToken）计算稳定 hash。 */
export function hashMcpArgs(action: string, input: Record<string, unknown>): string {
    const args: Record<string, unknown> = {};
    for (const key of Object.keys(input || {})) {
        if (CONTROL_KEYS.has(key)) continue;
        args[key] = input[key];
    }
    const payload = stableStringify({ action, args });
    return `${fnv1aHex(payload, 0x811c9dc5)}${fnv1aHex(payload, 0x9e3779b9)}`;
}

function okEnvelope(action: string, data: unknown): McpToolEnvelope {
    return { ok: true, action, data };
}

function failEnvelope(action: string, code: string, message: string): McpToolEnvelope {
    return { ok: false, action, error: { code, message: redactSensitiveText(message, 300) } };
}

function argsOnly(input: Record<string, unknown>): Record<string, unknown> {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(input || {})) {
        if (CONTROL_KEYS.has(key)) continue;
        out[key] = input[key];
    }
    return out;
}

function safeActionName(raw: unknown): string {
    return typeof raw === "string" ? redactSensitiveText(raw.trim(), 80) : "";
}

/* ============================ 轻量 JSON Schema 子集校验 ============================ */

function schemaTypeOf(value: unknown): string {
    if (value === null) return "null";
    if (Array.isArray(value)) return "array";
    if (typeof value === "number") return Number.isInteger(value) ? "integer" : "number";
    return typeof value;
}

function validationError(message: string): never {
    throw new McpToolError("INVALID_ARGUMENT", message);
}

function schemaTypeNames(raw: unknown): { declared: boolean; types: string[] } {
    if (typeof raw === "string") {
        return raw ? { declared: true, types: [raw] } : { declared: false, types: [] };
    }
    if (Array.isArray(raw)) {
        const types: string[] = [];
        for (let i = 0; i < raw.length; i++) {
            const item: unknown = raw[i];
            if (typeof item !== "string") continue;
            const normalized = item.trim();
            if (normalized.length > 0 && types.indexOf(normalized) === -1) types.push(normalized);
        }
        return { declared: true, types };
    }
    return { declared: false, types: [] };
}

function schemaTypeMatches(actual: string, expected: string): boolean {
    if (expected === "number") return actual === "integer" || actual === "number";
    if (expected === "object") return actual === "object";
    return actual === expected;
}

function validateValueAgainstSchema(schema: McpSchema, value: unknown, path: string): void {
    const typeSpec = schemaTypeNames(schema.type);
    if (typeSpec.declared) {
        const actual = schemaTypeOf(value);
        const matched = typeSpec.types.some((expected) => schemaTypeMatches(actual, expected));
        if (!matched) {
            const allowed = typeSpec.types.length > 0 ? typeSpec.types.join(" | ") : "（允许类型为空）";
            validationError(`参数 ${path || "(root)"} 类型错误：需要 ${allowed}`);
        }
    }
    if (Array.isArray(schema.enum) && schema.enum.indexOf(value) === -1) {
        const options = schema.enum.map((item) => String(item)).join(" / ");
        validationError(`参数 ${path || "(root)"} 必须是以下之一：${options}`);
    }
    if (typeof value === "string") {
        if (typeof schema.minLength === "number" && value.length < schema.minLength) {
            validationError(`参数 ${path} 长度不能小于 ${schema.minLength}`);
        }
        if (typeof schema.maxLength === "number" && value.length > schema.maxLength) {
            validationError(`参数 ${path} 长度不能超过 ${schema.maxLength}`);
        }
    }
    if (typeof value === "number") {
        if (typeof schema.minimum === "number" && value < schema.minimum) {
            validationError(`参数 ${path} 不能小于 ${schema.minimum}`);
        }
        if (typeof schema.maximum === "number" && value > schema.maximum) {
            validationError(`参数 ${path} 不能大于 ${schema.maximum}`);
        }
    }
    if (Array.isArray(value)) {
        if (typeof schema.minItems === "number" && value.length < schema.minItems) {
            validationError(`参数 ${path} 元素数量不能少于 ${schema.minItems}`);
        }
        if (typeof schema.maxItems === "number" && value.length > schema.maxItems) {
            validationError(`参数 ${path} 元素数量不能超过 ${schema.maxItems}`);
        }
        if (isPlainRecord(schema.items)) {
            for (let i = 0; i < value.length; i++) validateValueAgainstSchema(schema.items, value[i], `${path}[${i}]`);
        }
    }
    if (isPlainRecord(value)) {
        validateObjectAgainstSchema(schema, value, path);
    }
}

function validateObjectAgainstSchema(schema: McpSchema, value: Record<string, unknown>, path: string): void {
    const properties = isPlainRecord(schema.properties) ? (schema.properties as Record<string, unknown>) : {};
    const required = Array.isArray(schema.required) ? schema.required.filter((k): k is string => typeof k === "string") : [];
    for (const key of required) {
        if (!Object.prototype.hasOwnProperty.call(value, key) || value[key] === undefined || value[key] === null) {
            validationError(`缺少必填参数 ${path ? `${path}.` : ""}${key}`);
        }
    }
    for (const key of Object.keys(value)) {
        const hasOwnProperty = Object.prototype.hasOwnProperty.call(properties, key);
        const propSchema = hasOwnProperty ? properties[key] : undefined;
        if (!hasOwnProperty || !isPlainRecord(propSchema)) {
            if (schema.additionalProperties === false) {
                validationError(`参数 ${path ? `${path}.` : ""}${key} 不在允许字段内`);
            }
            continue;
        }
        validateValueAgainstSchema(propSchema, value[key], path ? `${path}.${key}` : key);
    }
}

/* ============================ 运行时实现 ============================ */

interface ActionEntry {
    name: string;
    def: McpActionDefinition;
    isWrite: boolean;
    isRollback: boolean;
    effects: McpEffectFlags;
    required: string[];
}

interface PendingConfirm {
    action: string;
    argsHash: string;
    expiresAt: number;
}

interface RollbackEntry extends McpRollbackRecord {
    originalInput: Record<string, unknown>;
}

function normalizeEffects(effects: McpEffectFlags | undefined, isWrite: boolean): McpEffectFlags {
    const out: McpEffectFlags = {};
    if (effects?.dataEgress === true) out.dataEgress = true;
    if (effects?.externalCost === true) out.externalCost = true;
    if (isWrite) {
        out.localRead = effects?.localRead !== false;
        out.localWrite = true;
    } else {
        out.localRead = effects?.localRead !== false;
    }
    return out;
}

function assertCapabilityDefinition(def: McpCapabilityDefinition): void {
    if (!def || typeof def !== "object") throw new Error("McpCapabilityDefinition required");
    if (typeof def.name !== "string" || !CAPABILITY_NAME_RE.test(def.name)) {
        throw new Error(`invalid capability name: ${String(def.name)}`);
    }
    if (typeof def.description !== "string" || !def.description.trim()) {
        throw new Error("capability description must not be empty");
    }
    if (!isPlainRecord(def.actions) || Object.keys(def.actions).length === 0) {
        throw new Error("capability requires at least one action");
    }
    for (const key of Object.keys(def.actions)) {
        if (key === "action" || CONTROL_KEYS.has(key) || !ACTION_NAME_RE.test(key)) {
            throw new Error(`invalid action name: ${key}`);
        }
        const action = def.actions[key];
        if (!action || typeof action !== "object" || typeof action.run !== "function") {
            throw new Error(`action ${key} requires a run handler`);
        }
        const isWriteAction = action.write === true || action.effects?.localWrite === true;
        if (isWriteAction) {
            if (typeof action.preview !== "function") {
                throw new Error(`write action ${key} requires a preview hook (R15)`);
            }
            if (typeof action.rollback !== "function") {
                throw new Error(`write action ${key} requires a rollback hook (R15)`);
            }
        }
    }
    if (def.properties) {
        if (!isPlainRecord(def.properties)) throw new Error("properties must be an object");
        for (const key of Object.keys(def.properties)) {
            if (CONTROL_KEYS.has(key)) throw new Error(`property name is reserved: ${key}`);
            if (!key.trim()) throw new Error("property name must not be empty");
            if (!isPlainRecord(def.properties[key])) throw new Error(`property schema must be an object: ${key}`);
        }
    }
    if (def.inputSchema !== undefined && !isPlainRecord(def.inputSchema)) {
        throw new Error("inputSchema must be an object when provided");
    }
}

export function createKernelMcpRuntime(def: McpCapabilityDefinition): KernelMcpRuntime {
    assertCapabilityDefinition(def);

    const storage = def.storage;
    const logger = def.logger;
    const now = typeof def.now === "function" ? def.now : () => Date.now();
    const random = typeof def.random === "function" ? def.random : () => Math.random();
    const settingsPath = def.settingsPath || DEFAULT_SETTINGS_PATH;
    const writeEnabledKey = def.writeEnabledKey || DEFAULT_WRITE_KEY;
    const writeEnabledFallback = def.writeEnabledDefault === true;
    const writeDisabledMessage = def.writeDisabledMessage || DEFAULT_WRITE_DISABLED_MESSAGE;
    const confirmTtlMs = typeof def.confirmTtlMs === "number" && def.confirmTtlMs > 0 ? def.confirmTtlMs : DEFAULT_CONFIRM_TTL_MS;
    const maxPending = typeof def.maxPendingTokens === "number" && def.maxPendingTokens > 0 ? def.maxPendingTokens : DEFAULT_MAX_PENDING;
    const maxRollbacks = typeof def.maxRollbackRecords === "number" && def.maxRollbackRecords > 0 ? def.maxRollbackRecords : DEFAULT_MAX_ROLLBACKS;
    const auditLimit = typeof def.auditLimit === "number" && def.auditLimit > 0 ? def.auditLimit : DEFAULT_AUDIT_LIMIT;
    const rollbackActionName = def.rollbackActionName || "rollback_write";
    const redactionPolicy: McpRedactionPolicy = isPlainRecord(def.redaction) ? def.redaction : {};

    function safeOutput(value: unknown): unknown {
        return sanitizeMcpOutput(value, redactionPolicy);
    }

    const actions = new Map<string, ActionEntry>();
    for (const name of Object.keys(def.actions)) {
        const actionDef = def.actions[name];
        if (!actionDef) continue;
        const isWrite = actionDef.write === true || actionDef.effects?.localWrite === true;
        actions.set(name, {
            name,
            def: actionDef,
            isWrite,
            isRollback: false,
            effects: normalizeEffects(actionDef.effects, isWrite),
            required: Array.isArray(actionDef.required) ? actionDef.required.filter((k) => typeof k === "string" && k) : [],
        });
    }

    const hasRollbackImplementations = Array.from(actions.values()).some((entry) => typeof entry.def.rollback === "function");
    let autoRollbackEnabled = false;
    if (hasRollbackImplementations && def.exposeRollbackAction !== false) {
        autoRollbackEnabled = true;
        const existingRollback = actions.get(rollbackActionName);
        if (existingRollback) {
            // 插件显式声明同名 action：由运行时的回滚入口接管令牌校验与回滚分发（不再自动覆盖定义）
            existingRollback.isWrite = true;
            existingRollback.isRollback = true;
            existingRollback.effects = { localRead: true, localWrite: true };
            existingRollback.required = ["rollbackToken"];
        } else {
            actions.set(rollbackActionName, {
                name: rollbackActionName,
                def: {
                    description: "回滚一次由本 capability 完成的写操作（使用写操作回执中的 rollbackToken，一次有效）",
                    run: () => {
                        throw new McpToolError("INTERNAL_ERROR", "rollback action is handled by runtime");
                    },
                },
                isWrite: true,
                isRollback: true,
                effects: { localRead: true, localWrite: true },
                required: ["rollbackToken"],
            });
        }
    }
    const autoRollbackAdded = autoRollbackEnabled;

    const actionNames = Array.from(actions.keys());
    const properties: Record<string, McpSchema> = {
        action: {
            type: "string",
            enum: actionNames,
            description: "动作名；读写语义见各 action 描述（描述中标注 [read]/[write]）",
        },
    };
    const declaredProperties = def.properties;
    if (declaredProperties) {
        for (const key of Object.keys(declaredProperties)) {
            const propSchema = declaredProperties[key];
            if (propSchema !== undefined) properties[key] = propSchema;
        }
    }
    const anyWrite = Array.from(actions.values()).some((entry) => entry.isWrite);
    if (anyWrite) {
        properties.dryRun = {
            type: "boolean",
            description: "写 action 默认 true：仅预览并返回一次性 confirmToken；确认写入需再调用 dryRun:false + confirmToken",
        };
        properties.confirmToken = {
            type: "string",
            maxLength: 256,
            description: "dryRun 返回的一次性确认令牌（绑参数 hash、TTL，一次性消费）",
        };
    }
    if (autoRollbackAdded) {
        properties.rollbackToken = {
            type: "string",
            maxLength: 256,
            description: "写操作成功后返回的回滚令牌（传给 rollback_write，一次有效）",
        };
    }
    const requiredTop = Array.from(new Set(["action", ...(Array.isArray(def.required) ? def.required : [])]));
    const generatedSchema: McpSchema = {
        type: "object",
        properties,
        required: requiredTop,
        additionalProperties: false,
    };
    const inputSchema: McpSchema = def.inputSchema || generatedSchema;

    const effects: McpEffectFlags = {};
    const actionEffects: Record<string, McpEffectFlags> = {};
    for (const entry of actions.values()) {
        actionEffects[entry.name] = entry.effects;
        if (entry.effects.localRead) effects.localRead = true;
        if (entry.effects.localWrite) effects.localWrite = true;
        if (entry.effects.dataEgress) effects.dataEgress = true;
        if (entry.effects.externalCost) effects.externalCost = true;
    }
    const config = {
        ...(def.title ? { title: def.title } : {}),
        description: def.description,
        inputSchema,
        effects,
        actionEffects,
    };

    const auditLog: McpAuditEntry[] = [];
    const pending = new Map<string, PendingConfirm>();
    const rollbacks = new Map<string, RollbackEntry>();
    let tokenCounter = 0;

    function pushAudit(phase: McpAuditPhase, action: string, ok: boolean, code: string | undefined, dryRun: boolean | undefined, startedAt: number): void {
        const entry: McpAuditEntry = {
            ts: now(),
            capability: def.name,
            action: summarizeText(action || "(missing)", 64),
            phase,
            ok,
            durationMs: Math.max(0, now() - startedAt),
        };
        if (code) entry.code = code;
        if (dryRun !== undefined) entry.dryRun = dryRun;
        auditLog.push(entry);
        // 原地回写保持数组引用；按 ts 排序保留最新 auditLimit 条（同 ts 稳定保留插入序）。
        auditLog.splice(0, auditLog.length, ...trimBoundedLogEntries(auditLog, {
            maxEntries: auditLimit,
            timestampKeys: ["ts"],
        }));
        if (typeof def.onAudit === "function") {
            try {
                def.onAudit({ ...entry });
            } catch {
                /* 审计回调失败不影响工具结果 */
            }
        }
    }

    function warn(action: string, phase: string, code: string, detail: string): void {
        try {
            if (typeof logger?.warn === "function") {
                logger.warn(`[lv-kernel-mcp] ${def.name}.${action} ${phase} failed code=${code}: ${redactSensitiveText(detail, 240)}`);
            }
        } catch {
            /* logger failure must not break tool */
        }
    }

    async function readWriteEnabled(): Promise<boolean> {
        if (!storage) return writeEnabledFallback;
        try {
            const obj = await storage.get(settingsPath);
            const text = await obj.text();
            if (!text || !text.trim()) return writeEnabledFallback;
            const parsed: unknown = JSON.parse(text);
            if (!isPlainRecord(parsed)) return writeEnabledFallback;
            return parsed[writeEnabledKey] === true;
        } catch {
            // 文件缺失、读失败或 JSON 损坏一律 fail-closed（按默认值，默认 false）
            return writeEnabledFallback;
        }
    }

    function nextToken(prefix: string): string {
        for (let attempt = 0; attempt < 5; attempt++) {
            tokenCounter += 1;
            const randA = Math.floor(Math.max(0, Math.min(0.999999, random())) * 0xffffffff).toString(36);
            const randB = Math.floor(Math.max(0, Math.min(0.999999, random())) * 0xffffffff).toString(36);
            const token = `${prefix}_${now().toString(36)}${tokenCounter.toString(36)}${randA}${randB}`;
            if (!pending.has(token) && !rollbacks.has(token)) return token;
        }
        throw new Error("failed to allocate unique token");
    }

    function prunePending(): void {
        const current = now();
        for (const [token, rec] of Array.from(pending.entries())) {
            if (rec.expiresAt < current) pending.delete(token);
        }
        while (pending.size >= maxPending) {
            const oldest = pending.keys().next().value as string | undefined;
            if (!oldest) break;
            pending.delete(oldest);
        }
    }

    function issueConfirmToken(action: string, args: Record<string, unknown>): { token: string; expiresAt: number } {
        prunePending();
        const token = nextToken("cfm");
        const expiresAt = now() + confirmTtlMs;
        pending.set(token, { action, argsHash: hashMcpArgs(action, args), expiresAt });
        return { token, expiresAt };
    }

    function consumeConfirmToken(token: string, action: string, args: Record<string, unknown>): { ok: boolean; code: string; message: string } {
        const rec = pending.get(token);
        if (!rec) return { ok: false, code: "CONFIRM_TOKEN_INVALID", message: "确认令牌无效或已被使用，请重新 dryRun 预览" };
        pending.delete(token);
        if (rec.expiresAt < now()) return { ok: false, code: "CONFIRM_TOKEN_INVALID", message: "确认令牌已过期，请重新 dryRun 预览" };
        if (rec.action !== action || rec.argsHash !== hashMcpArgs(action, args)) {
            return { ok: false, code: "CONFIRM_TOKEN_INVALID", message: "确认令牌与当前 action/参数不匹配，请重新 dryRun 预览" };
        }
        return { ok: true, code: "", message: "" };
    }

    function createCtx(action: string, phase: McpPhase, dryRun: boolean): McpActionContext {
        return { capability: def.name, action, phase, dryRun, now, storage, logger };
    }

    function mapError(action: string, phase: McpPhase, dryRun: boolean, error: unknown, startedAt: number): McpToolEnvelope {
        const known = error instanceof McpToolError;
        const code = known ? error.code : "INTERNAL_ERROR";
        const detail = errText(error);
        warn(action, phase, code, detail);
        pushAudit(phase === "preview" ? "dryRun" : phase === "confirm" ? "confirm" : phase === "rollback" ? "rollback" : "read", action, false, code, dryRun, startedAt);
        const message = known ? summarizeText(error.message, 300) : "工具执行失败，请查看思源内核日志";
        return failEnvelope(action, code, message);
    }

    async function handleWrite(action: string, entry: ActionEntry, raw: Record<string, unknown>, startedAt: number): Promise<McpToolEnvelope> {
        if (!(await readWriteEnabled())) {
            pushAudit("reject", action, false, "MCP_WRITES_DISABLED", raw.dryRun === true, startedAt);
            return failEnvelope(action, "MCP_WRITES_DISABLED", writeDisabledMessage);
        }
        const rawDryRun = raw.dryRun;
        if (rawDryRun !== undefined && typeof rawDryRun !== "boolean") {
            pushAudit("reject", action, false, "INVALID_ARGUMENT", undefined, startedAt);
            return failEnvelope(action, "INVALID_ARGUMENT", "参数 dryRun 必须是布尔值");
        }
        const dryRun = rawDryRun === undefined ? true : rawDryRun;
        const args = argsOnly(raw);
        if (dryRun) {
            const issued = issueConfirmToken(action, args);
            try {
                const preview = entry.def.preview
                    ? await entry.def.preview(args, createCtx(action, "preview", true))
                    : { action, args: safePreviewArgs(args), note: "该 action 未提供 preview，仅回显业务参数预览" };
                pushAudit("dryRun", action, true, undefined, true, startedAt);
                return okEnvelope(action, {
                    dryRun: true,
                    preview: safeOutput(preview),
                    confirmToken: issued.token,
                    expiresAt: issued.expiresAt,
                    ttlMs: confirmTtlMs,
                });
            } catch (error) {
                pending.delete(issued.token);
                return mapError(action, "preview", true, error, startedAt);
            }
        }
        const tokenRaw = raw.confirmToken;
        if (typeof tokenRaw !== "string" || !tokenRaw.trim()) {
            pushAudit("reject", action, false, "CONFIRM_REQUIRED", false, startedAt);
            return failEnvelope(action, "CONFIRM_REQUIRED", "写操作需要先 dryRun:true 获取 confirmToken，再以 dryRun:false + confirmToken 确认");
        }
        const consumed = consumeConfirmToken(tokenRaw.trim(), action, args);
        if (!consumed.ok) {
            pushAudit("reject", action, false, consumed.code, false, startedAt);
            return failEnvelope(action, consumed.code, consumed.message);
        }
        const ctx = createCtx(action, "confirm", false);
        let backup: unknown = { skipped: true };
        if (typeof entry.def.backup === "function") {
            try {
                backup = await entry.def.backup(args, ctx);
            } catch (error) {
                return mapError(action, "confirm", false, error, startedAt);
            }
        }
        let result: unknown;
        try {
            result = await entry.def.run(args, ctx);
        } catch (error) {
            return mapError(action, "confirm", false, error, startedAt);
        }
        let readback: unknown = { skipped: true };
        if (typeof entry.def.readback === "function") {
            try {
                readback = await entry.def.readback(args, result, ctx);
            } catch (error) {
                readback = { ok: false, error: "READBACK_FAILED", message: redactSensitiveText(errText(error), 200) };
            }
        }
        let rollbackToken: string | undefined;
        if (typeof entry.def.rollback === "function" && autoRollbackEnabled) {
            while (rollbacks.size >= maxRollbacks) {
                const oldest = rollbacks.keys().next().value as string | undefined;
                if (!oldest) break;
                rollbacks.delete(oldest);
            }
            rollbackToken = nextToken("rb");
            rollbacks.set(rollbackToken, {
                action,
                rollbackToken,
                backup,
                result,
                createdAt: now(),
                used: false,
                rolledBack: false,
                originalInput: args,
            });
        }
        pushAudit("confirm", action, true, undefined, false, startedAt);
        return okEnvelope(action, {
            result: safeOutput(result),
            backup: safeOutput(backup),
            readback: safeOutput(readback),
            ...(rollbackToken ? { rollbackToken } : {}),
        });
    }

    async function handleRollback(raw: Record<string, unknown>, startedAt: number): Promise<McpToolEnvelope> {
        const action = rollbackActionName;
        if (!(await readWriteEnabled())) {
            pushAudit("reject", action, false, "MCP_WRITES_DISABLED", undefined, startedAt);
            return failEnvelope(action, "MCP_WRITES_DISABLED", writeDisabledMessage);
        }
        const token = typeof raw.rollbackToken === "string" ? raw.rollbackToken.trim() : "";
        if (!token) {
            pushAudit("reject", action, false, "INVALID_ARGUMENT", undefined, startedAt);
            return failEnvelope(action, "INVALID_ARGUMENT", `${rollbackActionName} 需要提供 rollbackToken`);
        }
        const record = rollbacks.get(token);
        if (!record || record.used || record.rolledBack) {
            pushAudit("reject", action, false, "ROLLBACK_TOKEN_INVALID", undefined, startedAt);
            return failEnvelope(action, "ROLLBACK_TOKEN_INVALID", "回滚令牌无效、已使用或已完成回滚");
        }
        const targetEntry = actions.get(record.action);
        if (!targetEntry || typeof targetEntry.def.rollback !== "function") {
            pushAudit("reject", action, false, "ROLLBACK_TOKEN_INVALID", undefined, startedAt);
            return failEnvelope(action, "ROLLBACK_TOKEN_INVALID", "该写操作不支持回滚");
        }
        // 一次性消费（即使回滚实现抛错也不可重复执行，避免半回滚场景下二次破坏）
        record.used = true;
        const ctx = createCtx(action, "rollback", false);
        const publicRecord: McpRollbackRecord = {
            action: record.action,
            rollbackToken: record.rollbackToken,
            backup: record.backup,
            result: record.result,
            createdAt: record.createdAt,
            used: true,
            rolledBack: false,
        };
        try {
            const rollbackResult = await targetEntry.def.rollback(record.originalInput, ctx, publicRecord);
            record.rolledBack = true;
            pushAudit("rollback", record.action, true, undefined, false, startedAt);
            return okEnvelope(action, { rolledBack: true, action: record.action, result: safeOutput(rollbackResult) });
        } catch (error) {
            return mapError(action, "rollback", false, error, startedAt);
        }
    }

    async function handle(rawInput: Record<string, unknown>): Promise<McpToolEnvelope> {
        const startedAt = now();
        const raw: Record<string, unknown> = isPlainRecord(rawInput) ? rawInput : {};
        const action = safeActionName(raw.action);
        if (action && !actions.has(action)) {
            pushAudit("reject", action, false, "UNKNOWN_ACTION", undefined, startedAt);
            return failEnvelope(action, "UNKNOWN_ACTION", "不支持的 action；请先查看工具 inputSchema 的 action 枚举");
        }
        try {
            validateValueAgainstSchema(inputSchema, raw, "");
        } catch (error) {
            const code = error instanceof McpToolError ? error.code : "INVALID_ARGUMENT";
            const message = error instanceof McpToolError ? error.message : "参数校验失败";
            pushAudit("reject", action, false, code, undefined, startedAt);
            return failEnvelope(action, code, message);
        }
        const entry = actions.get(action);
        if (!entry) {
            pushAudit("reject", action, false, "UNKNOWN_ACTION", undefined, startedAt);
            return failEnvelope(action, "UNKNOWN_ACTION", "不支持的 action；请先查看工具 inputSchema 的 action 枚举");
        }
        // 按 action 白名单：只允许 action + 已声明业务属性 + 该 action 适用的控制参数
        const allowed = new Set<string>(["action", ...Object.keys(properties).filter((key) => key !== "action")]);
        if (!entry.isWrite && !entry.isRollback) {
            allowed.delete("dryRun");
            allowed.delete("confirmToken");
            allowed.delete("rollbackToken");
        } else if (entry.isRollback) {
            allowed.delete("dryRun");
            allowed.delete("confirmToken");
        }
        for (const key of Object.keys(raw)) {
            if (!allowed.has(key)) {
                pushAudit("reject", action, false, "INVALID_ARGUMENT", undefined, startedAt);
                return failEnvelope(action, "INVALID_ARGUMENT", `参数 ${summarizeText(key, 40)} 不适用于 action ${action}`);
            }
        }
        for (const req of entry.required) {
            if (!Object.prototype.hasOwnProperty.call(raw, req) || raw[req] === undefined || raw[req] === null || raw[req] === "") {
                pushAudit("reject", action, false, "INVALID_ARGUMENT", undefined, startedAt);
                return failEnvelope(action, "INVALID_ARGUMENT", `action ${action} 需要参数 ${req}`);
            }
        }
        if (entry.isRollback) return await handleRollback(raw, startedAt);
        if (entry.isWrite) return await handleWrite(action, entry, raw, startedAt);
        try {
            const data = await entry.def.run(argsOnly(raw), createCtx(action, "read", false));
            pushAudit("read", action, true, undefined, undefined, startedAt);
            return okEnvelope(action, safeOutput(data));
        } catch (error) {
            return mapError(action, "read", false, error, startedAt);
        }
    }

    function safePreviewArgs(args: Record<string, unknown>): Record<string, unknown> {
        const out: Record<string, unknown> = {};
        for (const key of Object.keys(args)) {
            const value = args[key];
            if (typeof value === "string") out[key] = summarizeText(value, 200);
            else if (typeof value === "number" || typeof value === "boolean" || value === null) out[key] = value;
            else if (Array.isArray(value)) out[key] = `[array:${value.length}]`;
            else if (typeof value === "object") out[key] = "[object]";
            else out[key] = typeof value;
        }
        return out;
    }

    return {
        name: def.name,
        config,
        handler: handle,
        getAuditLog: () => auditLog.map((entry) => ({ ...entry })),
        getActionNames: () => [...actionNames],
        isWriteEnabled: readWriteEnabled,
    };
}

/**
 * 注册内核 capability 到官方 MCP：默认复用 siyuan.storage / siyuan.logger（def 可显式覆盖）。
 * 调用方在 kernel.ts 的 onload/onunload 里成对调用 register/unregister。
 */
export async function registerKernelMcpCapability(
    siyuan: KernelMcpSiyuanLike,
    def: McpCapabilityDefinition,
): Promise<KernelMcpRegistration> {
    if (!siyuan || typeof siyuan !== "object" || !siyuan.agent) {
        throw new Error("registerKernelMcpCapability requires siyuan.agent");
    }
    const runtime = createKernelMcpRuntime({
        ...def,
        storage: def.storage || siyuan.storage,
        logger: def.logger || siyuan.logger,
    });
    const reg = await siyuan.agent.registerCapability(def.name, runtime.config, (input) => runtime.handler(input));
    const registeredName = typeof reg?.name === "string" && reg.name ? reg.name : def.name;
    const registeredId = typeof reg?.id === "string" && reg.id ? reg.id : undefined;
    return { runtime, registered: { name: registeredName, id: registeredId } };
}

export async function unregisterKernelMcpCapability(siyuan: KernelMcpSiyuanLike, name: string): Promise<void> {
    if (!siyuan || typeof siyuan !== "object" || !siyuan.agent) {
        throw new Error("unregisterKernelMcpCapability requires siyuan.agent");
    }
    await siyuan.agent.unregisterCapability(name);
}

export function readMcpWriteEnabled(
    storage: McpStorageLike | undefined,
    options: { settingsPath?: string; writeEnabledKey?: string; writeEnabledDefault?: boolean } = {},
): Promise<boolean> {
    const settingsPath = options.settingsPath || DEFAULT_SETTINGS_PATH;
    const key = options.writeEnabledKey || DEFAULT_WRITE_KEY;
    const fallback = options.writeEnabledDefault === true;
    if (!storage) return Promise.resolve(fallback);
    return storage
        .get(settingsPath)
        .then((obj) => obj.text())
        .then((text) => {
            if (!text || !text.trim()) return fallback;
            const parsed: unknown = JSON.parse(text);
            if (!isPlainRecord(parsed)) return fallback;
            return parsed[key] === true;
        })
        .catch(() => fallback);
}
