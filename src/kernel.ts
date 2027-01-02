// 小驴管家 · 内核插件：只读 MCP capability lv_home（复用共享 lv-kernel-mcp 运行时）
// 数据来源：settings.json / hub-runtime.json / rowlogs.json 与 dbRefs[moduleId] 指向的 AV 只读接口。
// 全部只读：不改写任何数据、不读取凭据、不返回 webhookUrl / avatarImage / 原始 base64 / 医疗明细原文。
import type * as kernel from "siyuan/kernel";
import {
    McpToolError,
    registerKernelMcpCapability,
    unregisterKernelMcpCapability,
    type KernelMcpSiyuanLike,
    type McpCapabilityDefinition,
    type McpSchema,
    redactSensitiveText,
} from "./libs/lv-kernel-mcp";
import {
    createKernelReadonlyTransport,
    type KernelReadonlyApiLike,
    type KernelReadonlyNotebook,
} from "./api/kernel-readonly";

const api: kernel.ISiyuan = siyuan;
const transport = createKernelReadonlyTransport(api as unknown as KernelReadonlyApiLike);

const CAPABILITY_NAME = "lv_home";
const SETTINGS_FILE = "settings.json";
const RUNTIME_FILE = "hub-runtime.json";
const ROWLOGS_FILE = "rowlogs.json";
const MAX_LIMIT = 50;
const DEFAULT_LIMIT = 20;
const MAX_OFFSET = 100000;
const MAX_CURSOR_LEN = 24;
const MAX_MODULE_ID_LEN = 40;
const MAX_MEMBER_ID_LEN = 80;
const MAX_CATEGORY_LEN = 40;
const MAX_TEXT_LEN = 200;
const MAX_NAME_LEN = 120;
const MAX_BLOCK_IDS = 500;
const MAX_BLOCK_CHUNK = 100;
const MAX_AV_MODULES = 64;
const MAX_COLLECTION_SCOPE_VIEWS = 200;
const MAX_COLLECTION_SCOPES_PER_VIEW = 100;
const MAX_COLLECTION_SCOPE_IDS = 500;
const MAX_REMINDERS = 5000;
const MAX_MEMOS = 5000;
const MAX_MEMBERS = 2000;
const MAX_TRASH_ITEMS = 5000;
const MAX_ROWLOG_KEYS = 5000;
const MAX_ROWLOG_ENTRIES = 100000;

const LEVELS = ["overdue", "soon", "lead", "later"];
const MEMBER_ROLES = ["self", "spouse", "partner", "child", "elder", "kin", "other"];
const GUEST_ALLOWED_MODULES = ["medicine", "address", "food", "stock", "chores", "pets"];
const HEALTH_PRIVACY_MODULES: Record<string, string> = {
    health: "健康提醒（明细已隐藏）",
    parenting: "育儿记录提醒（明细已隐藏）",
};
const RESERVED_KEYS = ["__proto__", "constructor", "prototype"];
const BLOCK_ID_RE = /^[A-Za-z0-9_-]{10,64}$/;

interface DbRefLite {
    notebook?: string;
    avId?: string;
    avBlockId?: string;
    docId?: string;
}

interface EnabledModulesLite {
    known: boolean;
    ids: string[];
}

interface MemberLite {
    id: string;
    name: string;
    role: string;
    birthday?: string;
    lunarBirthday?: boolean;
    lunarLeap?: boolean;
    sex?: string;
    notes?: string;
    entityDocId?: string;
    createdAt?: string;
}

interface SettingsLite {
    enabledModules: EnabledModulesLite;
    members: MemberLite[];
    dbRefs: Map<string, DbRefLite>;
}

interface ReminderLite {
    id: string;
    moduleId: string;
    ruleKey: string;
    rowId: string;
    memberId?: string;
    title: string;
    dueDate: string;
    daysLeft: number;
    level: string;
    kind?: string;
    cycle?: string;
    lunar?: boolean;
    leadStages?: number[];
    autoRenew?: boolean;
    recurrenceAnchor?: string;
    snoozeCount?: number;
    priority?: string;
    tag?: string;
}

interface MemoLite {
    id: string;
    title: string;
    dueDate: string;
    createdAt: string;
    doneAt?: string;
    priority?: string;
    category?: string;
    recurrenceAnchor?: string;
    cycle?: string;
    snoozeCount?: number;
}

interface TrashSets {
    ids: Set<string>;
    moduleRows: Set<string>;
    unscopedIds: Set<string>;
}

interface RuntimeLite {
    guestModeActive: boolean;
    reminders: ReminderLite[];
    memos: MemoLite[];
    muted: Record<string, unknown>;
    pinnedMemoIds: Set<string>;
    trash: TrashSets;
}

interface ParsedJsonFile {
    value: Record<string, unknown> | null;
    missing: boolean;
    error: boolean;
}

interface NotebookAccessResult {
    map: Map<string, KernelReadonlyNotebook> | null;
    failed: boolean;
}

interface AccessGetter {
    (): Promise<NotebookAccessResult>;
}

interface ReminderFilters {
    moduleId?: string | null;
    level?: string | null;
    memberId?: string | null;
    includeMuted: boolean;
}

interface VisibleRemindersResult {
    reminders: ReminderLite[];
    partial: boolean;
}

interface LedgerCountsResult {
    ledgerRowCount: number;
    ledgerModules: Array<{ moduleId: string; rowCount: number }>;
    partial: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function asText(value: unknown, fallback = ""): string {
    return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown): number | null {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() && Number.isFinite(Number(value))) return Number(value);
    return null;
}

function compareText(left: string, right: string): number {
    return left < right ? -1 : left > right ? 1 : 0;
}

function stripTrailingHighSurrogate(text: string): string {
    return text.replace(/[\uD800-\uDBFF]$/, "");
}

function truncateText(text: string, max: number): string {
    const s = String(text ?? "");
    if (max <= 0) return "";
    if (s.length <= max) return stripTrailingHighSurrogate(s);
    return `${stripTrailingHighSurrogate(s.slice(0, Math.max(0, max - 1)))}…`;
}

function isTrashed(trash: TrashSets, moduleId: string, id: string): boolean {
    if (!id) return false;
    if (trash.unscopedIds.has(id)) return true;
    if (moduleId && trash.moduleRows.has(`${moduleId}\u0000${id}`)) return true;
    return false;
}

function isSafeKey(key: string): boolean {
    return Boolean(key) && RESERVED_KEYS.indexOf(key) === -1;
}

function ownValue(record: Record<string, unknown> | undefined | null, key: string): unknown {
    if (!record || !isSafeKey(key)) return undefined;
    return Object.prototype.hasOwnProperty.call(record, key) ? record[key] : undefined;
}

function isValidBlockId(value: unknown): value is string {
    return typeof value === "string" && BLOCK_ID_RE.test(value);
}

function sqlQuote(value: string): string {
    return `'${String(value ?? "").replace(/\u0000/g, "").replace(/'/g, "''")}'`;
}

function maskDigits(value: string): string {
    const chars = Array.from(value);
    if (chars.length <= 4) return "****";
    return `${chars.slice(0, 2).join("")}****${chars.slice(-2).join("")}`;
}

const DATA_URI_BASE64_RE = /data:[^,\s]+;base64,[A-Za-z0-9+/=_-]+/gi;

function maskPhoneText(raw: string): string {
    const digits = raw.replace(/[^\d]/g, "");
    let prefix = "";
    let mobile = digits;
    if (digits.length === 15 && digits.indexOf("0086") === 0) {
        prefix = "0086";
        mobile = digits.slice(4);
    } else if (digits.length === 13 && digits.indexOf("86") === 0) {
        prefix = "86";
        mobile = digits.slice(2);
    }
    if (mobile.length !== 11 || !/^1[3-9]/.test(mobile)) return raw;
    const plus = raw.charAt(0) === "+" ? "+" : "";
    const prefixText = prefix ? plus + prefix : "";
    return prefixText + mobile.slice(0, 3) + "****" + mobile.slice(-4);
}

/** 访客态自由文本脱敏：遮蔽 base64 data URI / 手机号 / 邮箱 / 身份证号 / 证件类长数字。 */
function redactGuestText(text: string): string {
    let out = String(text ?? "");
    out = out.replace(DATA_URI_BASE64_RE, "[data-uri]");
    out = out.replace(/(^|[^\d])((?:(?:\+|00)?86[\s-]?)?1[3-9](?:[\s-]?\d){9})(?!\d)/g, (_match, lead: string, phone: string) => `${lead}${maskPhoneText(phone)}`);
    out = out.replace(/(^|[^\d])(\d{17}[0-9Xx]|\d{15})(?!\d)/g, (_match, lead: string, id: string) => `${lead}${maskDigits(id)}`);
    out = out.replace(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, (match) => {
        const at = match.indexOf("@");
        return `***${at >= 0 ? match.slice(at) : ""}`;
    });
    out = out.replace(/(^|[^\d])(\d{16,19})(?!\d)/g, (_match, lead: string, digits: string) => `${lead}${maskDigits(digits)}`);
    return out;
}

/** 自由文本统一净化：先完整脱敏（含 base64/联系方式/证件号/密钥），再按上限截断，避免截断边界漏脱敏。 */
function sanitizeFreeText(value: unknown, maxLen = MAX_TEXT_LEN): string {
    const raw = asText(value);
    if (!raw) return "";
    const withoutDataUri = raw.replace(DATA_URI_BASE64_RE, "[data-uri]");
    const redacted = redactSensitiveText(withoutDataUri, withoutDataUri.length + 1);
    const safe = redactGuestText(String(redacted ?? ""));
    return truncateText(safe.replace(/\s+/g, " ").trim(), maxLen);
}

function maskDisplayNameForGuest(name: string): string {
    const raw = String(name ?? "").trim();
    if (!raw) return "";
    const chars = Array.from(raw);
    if (chars.length <= 1) return "*";
    return `${chars[0]}${"*".repeat(Math.max(1, chars.length - 1))}`;
}

function isHealthPrivacyModuleId(moduleId: string): boolean {
    return typeof ownValue(HEALTH_PRIVACY_MODULES as Record<string, unknown>, moduleId) === "string";
}

/** 访客模式健康/医疗分类备忘的固定脱敏标题（复用 HEALTH_PRIVACY_MODULES 固定文案）。 */
function guestHealthMemoTitle(category: string): string {
    const key = String(category ?? "").trim().toLowerCase();
    if (!key) return "";
    const healthFixed = ownValue(HEALTH_PRIVACY_MODULES as Record<string, unknown>, "health");
    const parentingFixed = ownValue(HEALTH_PRIVACY_MODULES as Record<string, unknown>, "parenting");
    if (key === "parenting" || key.indexOf("parenting") !== -1 || key.indexOf("育儿") !== -1) {
        return typeof parentingFixed === "string" ? parentingFixed : "";
    }
    if (key.indexOf("health") !== -1 || key.indexOf("medical") !== -1 || key.indexOf("medicine") !== -1 || key.indexOf("医疗") !== -1 || key.indexOf("健康") !== -1 || key.indexOf("医药") !== -1) {
        return typeof healthFixed === "string" ? healthFixed : "";
    }
    return "";
}

type RuntimeMapRead = Record<string, unknown> | null | false;

function readRuntimeRecordMap(value: unknown): RuntimeMapRead {
    if (value === undefined || value === null) return null;
    return isRecord(value) ? value : false;
}

/** 兼容旧版 runtime 回退源（无 cache.reminders 权威列表）时，补做已办/延后过滤，避免已处理提醒复活。 */
function filterFallbackReminders(reminders: ReminderLite[], raw: Record<string, unknown>): ReminderLite[] {
    const handled = readRuntimeRecordMap(raw.handled);
    const handledYear = readRuntimeRecordMap(raw.handledYear);
    const handledUntil = readRuntimeRecordMap(raw.handledUntil);
    const snoozed = readRuntimeRecordMap(raw.snoozed);
    if (handled === false || handledYear === false || handledUntil === false || snoozed === false) return [];
    const yearNow = String(new Date().getFullYear());
    return reminders.filter((reminder) => {
        if (handled && ownValue(handled, reminder.id) !== undefined) return false;
        if (handledYear && ownValue(handledYear, reminder.id) !== undefined) {
            const year = ownValue(handledYear, reminder.id);
            if (typeof year !== "number" && typeof year !== "string") return false;
            if (String(year) === yearNow && reminder.dueDate.indexOf(yearNow) === 0) return false;
        }
        if (handledUntil && ownValue(handledUntil, reminder.id) !== undefined) {
            const until = ownValue(handledUntil, reminder.id);
            if (typeof until !== "string" || !until) return false;
            if (reminder.dueDate <= until) return false;
        }
        if (snoozed && ownValue(snoozed, reminder.id) !== undefined) return false;
        return true;
    });
}

function privacySafeReminderTitle(moduleId: string, title: string): string {
    const fixed = ownValue(HEALTH_PRIVACY_MODULES as Record<string, unknown>, moduleId);
    if (typeof fixed === "string") return fixed;
    const safe = sanitizeFreeText(title, MAX_TEXT_LEN);
    return safe || "未命名提醒";
}

/* ============================ 输入参数校验 ============================ */

function readOptionalString(input: Record<string, unknown>, key: string, maxLen: number): string | null {
    const raw = input[key];
    if (raw === undefined || raw === null || raw === "") return null;
    if (typeof raw !== "string") throw new McpToolError("INVALID_ARGUMENT", `参数 ${key} 必须是字符串`);
    const value = raw.trim();
    if (!value) return null;
    if (value.length > maxLen) throw new McpToolError("INVALID_ARGUMENT", `参数 ${key} 超过长度上限 ${maxLen}`);
    return value;
}

/** 原型键防护：moduleId/memberId/category 过滤参数拒绝 __proto__ / constructor / prototype 等。 */
function readSafeKey(input: Record<string, unknown>, key: string, maxLen: number): string | null {
    const raw = input[key];
    if (raw === undefined || raw === null) return null;
    if (typeof raw !== "string") throw new McpToolError("INVALID_ARGUMENT", `参数 ${key} 必须是字符串`);
    if (raw.length > maxLen) throw new McpToolError("INVALID_ARGUMENT", `参数 ${key} 超过长度上限 ${maxLen}`);
    const value = raw.trim();
    if (!value) return null;
    if (!isSafeKey(value)) throw new McpToolError("INVALID_ARGUMENT", `参数 ${key} 不允许使用原型保留键`);
    return value;
}

function readOptionalEnum(input: Record<string, unknown>, key: string, allowed: string[]): string | null {
    const value = readOptionalString(input, key, 24);
    if (value === null) return null;
    if (allowed.indexOf(value) === -1) throw new McpToolError("INVALID_ARGUMENT", `参数 ${key} 必须是以下之一：${allowed.join(" / ")}`);
    return value;
}

function readInt(input: Record<string, unknown>, key: string, fallback: number, min: number, max: number): number {
    const raw = input[key];
    if (raw === undefined || raw === null) return fallback;
    if (typeof raw !== "number" || !Number.isInteger(raw)) throw new McpToolError("INVALID_ARGUMENT", `参数 ${key} 必须是整数`);
    if (raw < min || raw > max) throw new McpToolError("INVALID_ARGUMENT", `参数 ${key} 超出范围 ${min}..${max}`);
    return raw;
}

function readBoolean(input: Record<string, unknown>, key: string, fallback: boolean): boolean {
    const raw = input[key];
    if (raw === undefined || raw === null) return fallback;
    if (typeof raw !== "boolean") throw new McpToolError("INVALID_ARGUMENT", `参数 ${key} 必须是布尔值`);
    return raw;
}

function readPaging(input: Record<string, unknown>): { limit: number; offset: number } {
    const limit = readInt(input, "limit", DEFAULT_LIMIT, 1, MAX_LIMIT);
    const cursor = readOptionalString(input, "cursor", MAX_CURSOR_LEN);
    let offset: number;
    if (cursor !== null) {
        if (!/^\d{1,12}$/.test(cursor)) throw new McpToolError("INVALID_ARGUMENT", "参数 cursor 必须是上一页返回的 nextCursor");
        const parsed = Number(cursor);
        if (!Number.isSafeInteger(parsed) || parsed < 0 || parsed > MAX_OFFSET) {
            throw new McpToolError("INVALID_ARGUMENT", `参数 cursor 超出范围 0..${MAX_OFFSET}`);
        }
        offset = parsed;
    } else {
        offset = readInt(input, "offset", 0, 0, MAX_OFFSET);
    }
    return { limit, offset };
}

/* ============================ 存储读取 ============================ */

function looksLikeKernelErrorEnvelope(value: Record<string, unknown>): boolean {
    return typeof value.code === "number" && typeof value.msg === "string" &&
        !Object.prototype.hasOwnProperty.call(value, "schemaVersion") &&
        !Object.prototype.hasOwnProperty.call(value, "enabledModules") &&
        !Object.prototype.hasOwnProperty.call(value, "members");
}

async function loadJsonObjectFile(name: string): Promise<ParsedJsonFile> {
    const loaded = await transport.readStorage(name);
    if (loaded.status === "missing") return { value: null, missing: true, error: false };
    if (loaded.status === "error") return { value: null, missing: false, error: true };
    const text = loaded.text.trim();
    if (!text) return { value: null, missing: false, error: true };
    let parsed: unknown;
    try {
        parsed = JSON.parse(text);
    } catch {
        return { value: null, missing: false, error: true };
    }
    if (!isRecord(parsed)) return { value: null, missing: false, error: true };
    if (looksLikeKernelErrorEnvelope(parsed)) {
        if (parsed.code === 404) return { value: null, missing: true, error: false };
        return { value: null, missing: false, error: true };
    }
    return { value: parsed, missing: false, error: false };
}

function parseDbRef(raw: unknown): DbRefLite | null {
    if (!isRecord(raw)) return null;
    const notebook = asText(raw.notebook).trim();
    const avId = asText(raw.avId).trim();
    const avBlockId = asText(raw.avBlockId).trim();
    const docId = asText(raw.docId).trim();
    const out: DbRefLite = {};
    if (notebook && notebook.length <= 128) out.notebook = notebook;
    if (avId && avId.length <= 128) out.avId = avId;
    if (isValidBlockId(avBlockId)) out.avBlockId = avBlockId;
    if (isValidBlockId(docId)) out.docId = docId;
    return Object.keys(out).length ? out : null;
}

function parseSettings(raw: Record<string, unknown> | null): SettingsLite {
    const empty: SettingsLite = { enabledModules: { known: false, ids: [] }, members: [], dbRefs: new Map() };
    if (!raw) return empty;
    let enabled: EnabledModulesLite = { known: false, ids: [] };
    if (Array.isArray(raw.enabledModules)) {
        const ids: string[] = [];
        const seen = new Set<string>();
        for (const entry of raw.enabledModules) {
            if (typeof entry !== "string") continue;
            const id = entry.trim();
            if (!isSafeKey(id) || id.length > MAX_MODULE_ID_LEN || seen.has(id)) continue;
            seen.add(id);
            ids.push(id);
            if (ids.length >= 128) break;
        }
        enabled = { known: true, ids };
    }
    const members: MemberLite[] = [];
    if (Array.isArray(raw.members)) {
        for (const entry of raw.members) {
            if (!isRecord(entry)) continue;
            const id = asText(entry.id).trim();
            const name = asText(entry.name).trim();
            if (!id || !isSafeKey(id) || !name || id.length > 128) continue;
            const roleRaw = asText(entry.role).trim();
            const member: MemberLite = {
                id,
                name: sanitizeFreeText(name, MAX_NAME_LEN),
                role: MEMBER_ROLES.indexOf(roleRaw) >= 0 ? roleRaw : "other",
            };
            if (/^\d{4}-\d{2}-\d{2}$/.test(asText(entry.birthday))) member.birthday = asText(entry.birthday);
            if (entry.lunarBirthday === true) member.lunarBirthday = true;
            if (entry.lunarLeap === true) member.lunarLeap = true;
            if (entry.sex === "male" || entry.sex === "female") member.sex = entry.sex;
            if (typeof entry.notes === "string" && entry.notes.trim()) member.notes = entry.notes;
            if (typeof entry.entityDocId === "string" && entry.entityDocId.trim()) member.entityDocId = entry.entityDocId.trim();
            if (typeof entry.createdAt === "string" && entry.createdAt.trim()) member.createdAt = entry.createdAt.trim().slice(0, 40);
            members.push(member);
            if (members.length >= MAX_MEMBERS) break;
        }
    }
    const dbRefs = new Map<string, DbRefLite>();
    if (isRecord(raw.dbRefs)) {
        for (const moduleId of Object.keys(raw.dbRefs)) {
            if (!isSafeKey(moduleId) || moduleId.length > MAX_MODULE_ID_LEN) continue;
            const ref = parseDbRef(ownValue(raw.dbRefs, moduleId));
            if (ref) dbRefs.set(moduleId, ref);
        }
    }
    return { enabledModules: enabled, members, dbRefs };
}

function effectiveEnabledModuleIds(settings: SettingsLite): string[] {
    if (settings.enabledModules.known) return settings.enabledModules.ids;
    return Array.from(settings.dbRefs.keys());
}

function normalizeReminder(raw: unknown): ReminderLite | null {
    if (!isRecord(raw)) return null;
    const id = asText(raw.id).trim();
    const moduleId = asText(raw.moduleId).trim();
    const ruleKey = asText(raw.ruleKey).trim();
    const rowId = asText(raw.rowId).trim();
    const title = asText(raw.title);
    const dueDate = asText(raw.dueDate).trim();
    const daysLeft = asNumber(raw.daysLeft);
    const level = asText(raw.level).trim();
    if (!id || !isSafeKey(id) || !moduleId || !ruleKey || !rowId || !dueDate || daysLeft === null || LEVELS.indexOf(level) === -1) return null;
    if (!isSafeKey(moduleId) || moduleId.length > MAX_MODULE_ID_LEN) return null;
    const reminder: ReminderLite = {
        id: truncateText(id, 200),
        moduleId,
        ruleKey: truncateText(ruleKey, 80),
        rowId,
        title: sanitizeFreeText(title, 400),
        dueDate: truncateText(dueDate, 40),
        daysLeft,
        level,
    };
    if (typeof raw.memberId === "string" && raw.memberId.trim()) {
        const memberId = raw.memberId.trim();
        if (isSafeKey(memberId)) reminder.memberId = memberId.slice(0, MAX_MEMBER_ID_LEN);
    }
    if (["oneoff", "recurring", "anniversary", "after"].indexOf(asText(raw.kind)) >= 0) reminder.kind = asText(raw.kind);
    if (typeof raw.cycle === "string" && raw.cycle.trim()) reminder.cycle = raw.cycle.trim().slice(0, 40);
    if (raw.lunar === true) reminder.lunar = true;
    if (Array.isArray(raw.leadStages)) {
        const stages: number[] = [];
        for (const entry of raw.leadStages) {
            const n = asNumber(entry);
            if (n !== null && n > 0 && n <= 3650) stages.push(Math.round(n));
            if (stages.length >= 12) break;
        }
        if (stages.length) reminder.leadStages = stages;
    }
    if (raw.autoRenew === true) reminder.autoRenew = true;
    if (raw.recurrenceAnchor === "due" || raw.recurrenceAnchor === "completion") reminder.recurrenceAnchor = raw.recurrenceAnchor;
    if (raw.snoozeCount !== undefined) {
        const n = asNumber(raw.snoozeCount);
        if (n !== null && n >= 0) reminder.snoozeCount = Math.floor(n);
    }
    if (raw.priority === "high" || raw.priority === "medium" || raw.priority === "low") reminder.priority = raw.priority;
    if (typeof raw.tag === "string" && raw.tag.trim()) reminder.tag = sanitizeFreeText(raw.tag.trim(), 80);
    return reminder;
}

function normalizeMemo(raw: unknown): MemoLite | null {
    if (!isRecord(raw)) return null;
    const id = asText(raw.id).trim();
    const title = asText(raw.title);
    const dueDate = asText(raw.dueDate).trim();
    const createdAt = asText(raw.createdAt).trim();
    if (!id || !isSafeKey(id) || !dueDate || !createdAt) return null;
    const memo: MemoLite = {
        id: truncateText(id, 200),
        title: sanitizeFreeText(title, 400),
        dueDate: truncateText(dueDate, 40),
        createdAt: truncateText(createdAt, 40),
    };
    if (typeof raw.doneAt === "string" && raw.doneAt.trim()) memo.doneAt = raw.doneAt.trim().slice(0, 40);
    if (raw.priority === "high" || raw.priority === "medium" || raw.priority === "low") memo.priority = raw.priority;
    if (typeof raw.category === "string" && raw.category.trim()) memo.category = sanitizeFreeText(raw.category.trim(), MAX_CATEGORY_LEN);
    if (raw.recurrenceAnchor === "due" || raw.recurrenceAnchor === "completion") memo.recurrenceAnchor = raw.recurrenceAnchor;
    if (typeof raw.cycle === "string" && raw.cycle.trim()) memo.cycle = raw.cycle.trim().slice(0, 40);
    if (raw.snoozeCount !== undefined) {
        const n = asNumber(raw.snoozeCount);
        if (n !== null && n >= 0) memo.snoozeCount = Math.floor(n);
    }
    return memo;
}

function collectReminderArray(raw: unknown, sink: ReminderLite[]): void {
    if (!Array.isArray(raw)) return;
    for (const entry of raw) {
        if (sink.length >= MAX_REMINDERS) break;
        const reminder = normalizeReminder(entry);
        if (reminder) sink.push(reminder);
    }
}

function parseRuntime(raw: Record<string, unknown> | null): RuntimeLite {
    const trash: TrashSets = { ids: new Set(), moduleRows: new Set(), unscopedIds: new Set() };
    const empty: RuntimeLite = {
        guestModeActive: false,
        reminders: [],
        memos: [],
        muted: {},
        pinnedMemoIds: new Set(),
        trash,
    };
    if (!raw) return empty;

    if (Array.isArray(raw.trash)) {
        let count = 0;
        for (const entry of raw.trash) {
            if (count >= MAX_TRASH_ITEMS) break;
            if (!isRecord(entry)) continue;
            const id = asText(entry.id).trim();
            const moduleId = asText(entry.moduleId).trim();
            if (!id || !isSafeKey(id)) continue;
            trash.ids.add(id);
            if (moduleId && isSafeKey(moduleId)) trash.moduleRows.add(`${moduleId}\u0000${id}`);
            else trash.unscopedIds.add(id);
            count += 1;
        }
    }

    const reminders: ReminderLite[] = [];
    const collectByModule = (byModule: unknown): void => {
        if (!isRecord(byModule)) return;
        for (const key of Object.keys(byModule)) {
            if (reminders.length >= MAX_REMINDERS) break;
            if (!isSafeKey(key)) continue;
            const moduleCache = ownValue(byModule, key);
            if (isRecord(moduleCache)) collectReminderArray(moduleCache.reminders, reminders);
        }
    };

    const cache = isRecord(raw.cache) ? raw.cache : null;
    let hasSource = false;
    if (cache) {
        if (Array.isArray(cache.reminders)) {
            hasSource = true;
            collectReminderArray(cache.reminders, reminders);
        } else if (Array.isArray(cache.derived)) {
            hasSource = true;
            collectReminderArray(cache.derived, reminders);
        } else if (isRecord(cache.byModule)) {
            hasSource = true;
            collectByModule(cache.byModule);
        }
    }
    if (!hasSource) {
        if (Array.isArray(raw.reminders)) collectReminderArray(raw.reminders, reminders);
        else if (cache && isRecord(cache.byModule)) collectByModule(cache.byModule);
    }
    const cacheReminderListAuthoritative = Boolean(cache && Array.isArray(cache.reminders));
    if (!cacheReminderListAuthoritative) {
        const filteredFallback = filterFallbackReminders(reminders, raw);
        reminders.length = 0;
        for (const reminder of filteredFallback) reminders.push(reminder);
    }

    const memos: MemoLite[] = [];
    if (Array.isArray(raw.memos)) {
        for (const entry of raw.memos) {
            if (memos.length >= MAX_MEMOS) break;
            const memo = normalizeMemo(entry);
            if (memo) memos.push(memo);
        }
    }

    const muted = isRecord(raw.muted) ? raw.muted : {};
    const pinnedMemoIds = new Set<string>();
    if (Array.isArray(raw.pinnedMemoIds)) {
        for (const entry of raw.pinnedMemoIds) {
            const id = typeof entry === "string" ? entry.trim() : "";
            if (id && isSafeKey(id)) pinnedMemoIds.add(id);
            if (pinnedMemoIds.size >= MAX_MEMOS) break;
        }
    }

    return {
        guestModeActive: raw.guestModeActive === true,
        reminders,
        memos,
        muted,
        pinnedMemoIds,
        trash,
    };
}

/* ============================ 笔记本与块守卫 ============================ */

function isBlockedNotebook(notebook: KernelReadonlyNotebook | undefined): boolean {
    if (!notebook) return true;
    if (notebook.closed === true || notebook.encrypted === true || notebook.unlocked === true) return true;
    const state = asText(notebook.state).trim().toLowerCase();
    return state === "locked" || state === "unlocked" || state === "locking" || state === "unlocking";
}

async function readNotebookAccess(): Promise<NotebookAccessResult> {
    try {
        const map = await transport.notebookAccess();
        return { map, failed: false };
    } catch {
        return { map: null, failed: true };
    }
}

function makeAccessGetter(): AccessGetter {
    let pending: Promise<NotebookAccessResult> | null = null;
    return () => {
        if (!pending) pending = readNotebookAccess();
        return pending;
    };
}

function filterReminderCandidates(
    settings: SettingsLite,
    runtime: RuntimeLite,
    guest: boolean,
    filters: ReminderFilters,
): ReminderLite[] {
    const enabledSet = settings.enabledModules.known ? new Set(settings.enabledModules.ids) : null;
    const guestSet = new Set(GUEST_ALLOWED_MODULES);
    return runtime.reminders.filter((reminder) => {
        if (isTrashed(runtime.trash, reminder.moduleId, reminder.id) || isTrashed(runtime.trash, reminder.moduleId, reminder.rowId)) return false;
        if (enabledSet && !enabledSet.has(reminder.moduleId)) return false;
        if (guest && !guestSet.has(reminder.moduleId)) return false;
        if (filters.moduleId && reminder.moduleId !== filters.moduleId) return false;
        if (filters.level && reminder.level !== filters.level) return false;
        if (filters.memberId && reminder.memberId !== filters.memberId) return false;
        if (!filters.includeMuted && ownValue(runtime.muted, reminder.id) === true) return false;
        return true;
    });
}

async function verifyReminderRows(
    candidates: ReminderLite[],
    settings: SettingsLite,
    getAccess: AccessGetter,
): Promise<VisibleRemindersResult> {
    if (candidates.length === 0) return { reminders: [], partial: false };
    const access = await getAccess();
    let partial = access.failed;
    if (!access.map) return { reminders: [], partial: true };

    const eligible: ReminderLite[] = [];
    const rowIds: string[] = [];
    const seenRows = new Set<string>();
    let truncated = false;
    for (const reminder of candidates) {
        const ref = settings.dbRefs.get(reminder.moduleId);
        if (!ref || !ref.notebook) continue;
        const notebook = access.map.get(ref.notebook);
        if (isBlockedNotebook(notebook)) continue;
        if (!isValidBlockId(reminder.rowId)) continue;
        eligible.push(reminder);
        if (!seenRows.has(reminder.rowId)) {
            if (rowIds.length >= MAX_BLOCK_IDS) {
                truncated = true;
                continue;
            }
            seenRows.add(reminder.rowId);
            rowIds.push(reminder.rowId);
        }
    }
    if (truncated) partial = true;
    if (eligible.length === 0 || rowIds.length === 0) return { reminders: [], partial };

    const blockBox = new Map<string, string>();
    for (let offset = 0; offset < rowIds.length; offset += MAX_BLOCK_CHUNK) {
        const chunk = rowIds.slice(offset, offset + MAX_BLOCK_CHUNK);
        const statement = `SELECT id, box FROM blocks WHERE id IN (${chunk.map(sqlQuote).join(",")}) LIMIT ${chunk.length}`;
        try {
            const rows = await transport.sqlRows(statement);
            for (const row of rows) {
                const id = asText(row.id).trim();
                const box = asText(row.box).trim();
                if (id && box) blockBox.set(id, box);
            }
        } catch {
            return { reminders: [], partial: true };
        }
    }

    const visible: ReminderLite[] = [];
    for (const reminder of eligible) {
        const box = blockBox.get(reminder.rowId);
        if (!box) continue;
        const notebook = access.map.get(box);
        if (isBlockedNotebook(notebook)) continue;
        visible.push(reminder);
    }
    return { reminders: visible, partial };
}

interface ResolvedBlockBoxes {
    boxes: Map<string, string>;
    failed: boolean;
}

async function resolveBlockBoxes(blockIds: string[]): Promise<ResolvedBlockBoxes> {
    const boxes = new Map<string, string>();
    const unique: string[] = [];
    const seen = new Set<string>();
    for (const rawId of blockIds) {
        const id = asText(rawId).trim();
        if (!isValidBlockId(id) || seen.has(id)) continue;
        seen.add(id);
        unique.push(id);
    }
    for (let offset = 0; offset < unique.length; offset += MAX_BLOCK_CHUNK) {
        const chunk = unique.slice(offset, offset + MAX_BLOCK_CHUNK);
        const statement = `SELECT id, box FROM blocks WHERE id IN (${chunk.map((id) => sqlQuote(id)).join(",")}) LIMIT ${chunk.length}`;
        try {
            const rows = await transport.sqlRows(statement);
            for (const row of rows) {
                const id = asText(row.id).trim();
                const box = asText(row.box).trim();
                if (id && box) boxes.set(id, box);
            }
        } catch {
            return { boxes: new Map<string, string>(), failed: true };
        }
    }
    return { boxes, failed: false };
}

/** 只读聚合各启用模块的实时台账行数：live blocks.box 复核块归属 + pageSize=1 复核 rowCount。 */
async function collectLedgerCounts(settings: SettingsLite, guest: boolean, getAccess: AccessGetter): Promise<LedgerCountsResult> {
    const ledgerModules: Array<{ moduleId: string; rowCount: number }> = [];
    let ledgerRowCount = 0;
    let partial = false;
    const guestSet = new Set(GUEST_ALLOWED_MODULES);
    const candidates: Array<{ moduleId: string; ref: DbRefLite; blockId: string }> = [];
    for (const moduleId of effectiveEnabledModuleIds(settings)) {
        if (guest && !guestSet.has(moduleId)) continue;
        const ref = settings.dbRefs.get(moduleId);
        if (!ref || !ref.avId || !ref.notebook) continue;
        candidates.push({ moduleId, ref, blockId: asText(ref.avBlockId || ref.docId).trim() });
    }
    if (!candidates.length) return { ledgerRowCount, ledgerModules, partial };
    const access = await getAccess();
    if (access.failed || !access.map) return { ledgerRowCount, ledgerModules, partial: true };
    const eligible: Array<{ moduleId: string; ref: DbRefLite; blockId: string }> = [];
    const blockIds: string[] = [];
    for (const candidate of candidates) {
        if (isBlockedNotebook(access.map.get(candidate.ref.notebook))) continue;
        if (!isValidBlockId(candidate.blockId)) {
            partial = true;
            continue;
        }
        eligible.push(candidate);
        blockIds.push(candidate.blockId);
    }
    if (!eligible.length) return { ledgerRowCount, ledgerModules, partial };
    const lookup = await resolveBlockBoxes(blockIds);
    if (lookup.failed) return { ledgerRowCount, ledgerModules, partial: true };
    let checked = 0;
    for (const candidate of eligible) {
        const box = lookup.boxes.get(candidate.blockId);
        if (!box) {
            partial = true;
            continue;
        }
        if (isBlockedNotebook(access.map.get(box))) continue;
        if (checked >= MAX_AV_MODULES) {
            partial = true;
            break;
        }
        checked += 1;
        const payload: Record<string, unknown> = {
            id: candidate.ref.avId,
            blockID: candidate.blockId,
            page: 1,
            pageSize: 1,
        };
        try {
            const data = await transport.renderAttributeView(payload);
            const view = isRecord(data) && isRecord(data.view) ? data.view : null;
            let rowCount: number | null = null;
            if (view) {
                const count = asNumber(view.rowCount);
                if (count !== null && count >= 0) rowCount = Math.floor(count);
                else if (Array.isArray(view.rows) && view.rows.length === 0) rowCount = 0;
            }
            if (rowCount === null) {
                partial = true;
                continue;
            }
            ledgerRowCount += rowCount;
            ledgerModules.push({ moduleId: candidate.moduleId, rowCount });
        } catch {
            partial = true;
        }
    }
    return { ledgerRowCount, ledgerModules, partial };
}

function countRowLogEntries(
    rowlogs: Record<string, unknown> | null,
    settings: SettingsLite,
    guest: boolean,
    runtime: RuntimeLite,
    allowedAvIds: Set<string>,
): { count: number; partial: boolean } {
    if (!rowlogs) return { count: 0, partial: false };
    let partial = false;
    let count = 0;
    const keys = Object.keys(rowlogs);
    if (keys.length > MAX_ROWLOG_KEYS) partial = true;
    const guestSet = new Set(GUEST_ALLOWED_MODULES);
    for (const key of keys.slice(0, MAX_ROWLOG_KEYS)) {
        const sep = key.indexOf("|");
        if (sep <= 0) continue;
        const avId = key.slice(0, sep);
        const rowId = key.slice(sep + 1);
        if (!allowedAvIds.has(avId)) continue;
        let moduleMatched = false;
        let trashed = false;
        for (const moduleId of effectiveEnabledModuleIds(settings)) {
            if (guest && !guestSet.has(moduleId)) continue;
            const ref = settings.dbRefs.get(moduleId);
            if (!ref || ref.avId !== avId || !ref.notebook) continue;
            moduleMatched = true;
            if (isTrashed(runtime.trash, moduleId, rowId)) {
                trashed = true;
                break;
            }
        }
        if (!moduleMatched || trashed) continue;
        const log = rowlogs[key];
        if (!isRecord(log)) continue;
        for (const kind of Object.keys(log)) {
            const entries = log[kind];
            if (!Array.isArray(entries)) continue;
            count += entries.length;
            if (count >= MAX_ROWLOG_ENTRIES) {
                partial = true;
                return { count: MAX_ROWLOG_ENTRIES, partial };
            }
        }
    }
    return { count, partial };
}

interface AllowedAvIdsResult {
    allowed: Set<string>;
    partial: boolean;
}

async function buildAllowedAvIds(settings: SettingsLite, guest: boolean, getAccess: AccessGetter): Promise<AllowedAvIdsResult> {
    const allowed = new Set<string>();
    const guestSet = new Set(GUEST_ALLOWED_MODULES);
    const candidates: Array<{ ref: DbRefLite; blockId: string }> = [];
    for (const moduleId of effectiveEnabledModuleIds(settings)) {
        if (guest && !guestSet.has(moduleId)) continue;
        const ref = settings.dbRefs.get(moduleId);
        if (!ref || !ref.avId || !ref.notebook) continue;
        candidates.push({ ref, blockId: asText(ref.avBlockId || ref.docId).trim() });
    }
    if (!candidates.length) return { allowed, partial: false };
    const access = await getAccess();
    if (access.failed || !access.map) return { allowed, partial: true };
    let partial = false;
    const eligible: Array<{ ref: DbRefLite; blockId: string }> = [];
    const blockIds: string[] = [];
    for (const candidate of candidates) {
        if (isBlockedNotebook(access.map.get(candidate.ref.notebook))) continue;
        if (!isValidBlockId(candidate.blockId)) {
            partial = true;
            continue;
        }
        eligible.push(candidate);
        blockIds.push(candidate.blockId);
    }
    if (!eligible.length) return { allowed, partial };
    const lookup = await resolveBlockBoxes(blockIds);
    if (lookup.failed) return { allowed: new Set<string>(), partial: true };
    for (const candidate of eligible) {
        const box = lookup.boxes.get(candidate.blockId);
        if (!box) {
            partial = true;
            continue;
        }
        if (isBlockedNotebook(access.map.get(box))) continue;
        if (candidate.ref.avId) allowed.add(candidate.ref.avId);
    }
    return { allowed, partial };
}

/* ============================ 只读 action ============================ */

function cleanScopeIdList(value: unknown): string[] {
    if (!Array.isArray(value)) return [];
    const out: string[] = [];
    for (const item of value) {
        if (typeof item !== "string") continue;
        const id = item.trim();
        if (!id || id.length > 64 || !/^[A-Za-z0-9_-]+$/.test(id)) continue;
        if (out.indexOf(id) === -1) out.push(id);
        if (out.length >= MAX_COLLECTION_SCOPE_IDS) break;
    }
    return out;
}

function normalizeCollectionScope(raw: unknown): Record<string, unknown> | null {
    if (!isRecord(raw)) return null;
    const out: Record<string, unknown> = {};
    const notebookIDs = cleanScopeIdList(raw.notebookIDs);
    const documentIDs = cleanScopeIdList(raw.documentIDs);
    if (notebookIDs.length) out.notebookIDs = notebookIDs;
    if (documentIDs.length) out.documentIDs = documentIDs;
    const depth = asNumber(raw.documentDepth);
    if (depth !== null && Number.isFinite(depth) && depth >= 0) out.documentDepth = Math.floor(depth);
    if (typeof raw.includeSelectedDocuments === "boolean") out.includeSelectedDocuments = raw.includeSelectedDocuments;
    return out;
}

async function actionGetAvCollectionScopes(input: Record<string, unknown>): Promise<Record<string, unknown>> {
    const encryptedNotebook = readOptionalString(input, "encryptedNotebook", 64);
    if (encryptedNotebook !== null && !/^[A-Za-z0-9_-]{10,64}$/.test(encryptedNotebook)) {
        throw new McpToolError("INVALID_ARGUMENT", "参数 encryptedNotebook 格式非法");
    }
    const runtimeLoad = await loadJsonObjectFile(RUNTIME_FILE);
    const runtime = parseRuntime(runtimeLoad.value);
    const guest = runtimeLoad.error ? true : runtime.guestModeActive;
    if (guest) {
        throw new McpToolError("INVALID_ARGUMENT", "访客模式下不可查询数据库收集范围");
    }
    let raw: unknown;
    try {
        raw = await transport.getAttributeViewCollectionScopes(encryptedNotebook || undefined);
    } catch {
        throw new McpToolError(
            "AV_COLLECTION_SCOPES_UNAVAILABLE",
            "数据库收集范围查询失败（可能包含未解锁加密本或内核版本不支持）",
        );
    }
    if (!Array.isArray(raw)) {
        throw new McpToolError("AV_COLLECTION_SCOPES_UNAVAILABLE", "数据库收集范围响应格式异常");
    }
    let partial = false;
    if (raw.length > MAX_COLLECTION_SCOPE_VIEWS) partial = true;
    const views: Array<{ avID: string; scopes: Array<Record<string, unknown> | null> }> = [];
    for (const item of raw.slice(0, MAX_COLLECTION_SCOPE_VIEWS)) {
        if (!isRecord(item)) {
            partial = true;
            continue;
        }
        const avID = asText(item.avID).trim();
        if (!avID || avID.length > 64 || !/^[A-Za-z0-9_-]+$/.test(avID)) {
            partial = true;
            continue;
        }
        const rawScopes = Array.isArray(item.scopes) ? item.scopes : [];
        if (rawScopes.length > MAX_COLLECTION_SCOPES_PER_VIEW) partial = true;
        // 上游 scopes 中的 null 表示“无法判断/应排除”，必须保留为 null，不能当成空范围放行。
        const scopes = rawScopes
            .slice(0, MAX_COLLECTION_SCOPES_PER_VIEW)
            .map((scope) => (scope === null ? null : normalizeCollectionScope(scope)));
        views.push({ avID, scopes });
    }
    return {
        scopeKind: encryptedNotebook ? "encrypted" : "normal",
        count: views.length,
        views,
        ...(partial ? { dataPartial: true } : {}),
    };
}

async function actionStats(input: Record<string, unknown>): Promise<Record<string, unknown>> {
    void input;
    const settingsLoad = await loadJsonObjectFile(SETTINGS_FILE);
    const runtimeLoad = await loadJsonObjectFile(RUNTIME_FILE);
    const rowlogsLoad = await loadJsonObjectFile(ROWLOGS_FILE);
    const settings = parseSettings(settingsLoad.value);
    const runtime = parseRuntime(runtimeLoad.value);
    const settingsMissingWithCache = settingsLoad.missing && runtime.reminders.length > 0;
    let partial = settingsLoad.error || runtimeLoad.error || rowlogsLoad.error || settingsMissingWithCache;
    const guest = runtimeLoad.error ? true : runtime.guestModeActive;
    const guestSet = new Set(GUEST_ALLOWED_MODULES);
    const visibleEnabled = effectiveEnabledModuleIds(settings).filter((moduleId) => !guest || guestSet.has(moduleId));

    const getAccess = makeAccessGetter();

    const candidates = filterReminderCandidates(settings, runtime, guest, { includeMuted: false });
    const verified = await verifyReminderRows(candidates, settings, getAccess);
    if (verified.partial) partial = true;
    const reminderCounts: Record<string, number> = { overdue: 0, soon: 0, lead: 0, later: 0 };
    for (const reminder of verified.reminders) {
        if (Object.prototype.hasOwnProperty.call(reminderCounts, reminder.level)) reminderCounts[reminder.level] += 1;
    }

    let activeMemoCount = 0;
    let doneMemoCount = 0;
    for (const memo of runtime.memos) {
        if (isTrashed(runtime.trash, "adhoc", memo.id)) continue;
        if (memo.doneAt) doneMemoCount += 1;
        else activeMemoCount += 1;
    }

    let memberCount = 0;
    for (const member of settings.members) {
        if (isTrashed(runtime.trash, "members", member.id)) continue;
        memberCount += 1;
    }

    const ledger = await collectLedgerCounts(settings, guest, getAccess);
    if (ledger.partial) partial = true;

    const rowlogs = rowlogsLoad.value;
    let rowlogResult: { count: number; partial: boolean } = { count: 0, partial: false };
    if (rowlogs) {
        const allowedResult = await buildAllowedAvIds(settings, guest, getAccess);
        if (allowedResult.partial) partial = true;
        rowlogResult = countRowLogEntries(rowlogs, settings, guest, runtime, allowedResult.allowed);
        if (rowlogResult.partial) partial = true;
    }

    return {
        enabledModuleCount: visibleEnabled.length,
        enabledModules: visibleEnabled,
        memberCount,
        reminderCount: verified.reminders.length,
        reminderCounts,
        memoCount: activeMemoCount + doneMemoCount,
        activeMemoCount,
        doneMemoCount,
        rowlogEntryCount: rowlogResult.count,
        ledgerRowCount: ledger.ledgerRowCount,
        ledgerModules: ledger.ledgerModules,
        guestModeActive: guest,
        ...(partial ? { dataPartial: true } : {}),
    };
}

async function actionListReminders(input: Record<string, unknown>): Promise<Record<string, unknown>> {
    const hasMemberIdFilter = input.memberId !== undefined && input.memberId !== null;
    const filters: ReminderFilters = {
        moduleId: readSafeKey(input, "moduleId", MAX_MODULE_ID_LEN),
        level: readOptionalEnum(input, "level", LEVELS),
        memberId: readSafeKey(input, "memberId", MAX_MEMBER_ID_LEN),
        includeMuted: readBoolean(input, "includeMuted", false),
    };
    const { limit, offset } = readPaging(input);
    const settingsLoad = await loadJsonObjectFile(SETTINGS_FILE);
    const runtimeLoad = await loadJsonObjectFile(RUNTIME_FILE);
    const settings = parseSettings(settingsLoad.value);
    const runtime = parseRuntime(runtimeLoad.value);
    const settingsMissingWithCache = settingsLoad.missing && runtime.reminders.length > 0;
    let partial = settingsLoad.error || runtimeLoad.error || settingsMissingWithCache;
    const guest = runtimeLoad.error ? true : runtime.guestModeActive;
    if (guest && hasMemberIdFilter) {
        throw new McpToolError("INVALID_ARGUMENT", "访客模式下不可按成员筛选提醒");
    }
    const getAccess = makeAccessGetter();
    const candidates = filterReminderCandidates(settings, runtime, guest, filters);
    const verified = await verifyReminderRows(candidates, settings, getAccess);
    if (verified.partial) partial = true;
    const sorted = verified.reminders.slice().sort((a, b) =>
        (a.daysLeft - b.daysLeft) || compareText(a.dueDate, b.dueDate) || compareText(a.id, b.id),
    );
    const page = sorted.slice(offset, offset + limit).map((reminder) => {
        const out: Record<string, unknown> = {
            id: reminder.id,
            moduleId: reminder.moduleId,
            ruleKey: reminder.ruleKey,
            title: privacySafeReminderTitle(reminder.moduleId, reminder.title),
            dueDate: reminder.dueDate,
            daysLeft: reminder.daysLeft,
            level: reminder.level,
        };
        if (reminder.kind) out.kind = reminder.kind;
        if (reminder.cycle) out.cycle = reminder.cycle;
        if (reminder.lunar === true) out.lunar = true;
        if (reminder.autoRenew === true) out.autoRenew = true;
        if (reminder.leadStages && reminder.leadStages.length) out.leadStages = reminder.leadStages.slice();
        if (reminder.recurrenceAnchor) out.recurrenceAnchor = reminder.recurrenceAnchor;
        if (reminder.snoozeCount !== undefined) out.snoozeCount = reminder.snoozeCount;
        if (reminder.priority) out.priority = reminder.priority;
        if (reminder.tag && !isHealthPrivacyModuleId(reminder.moduleId)) out.tag = sanitizeFreeText(reminder.tag, 80);
        if (!guest && reminder.memberId) out.memberId = reminder.memberId;
        if (ownValue(runtime.muted, reminder.id) === true) out.muted = true;
        return out;
    });
    const next = offset + page.length;
    return {
        total: sorted.length,
        limit,
        offset,
        nextCursor: next < sorted.length ? String(next) : null,
        reminders: page,
        guestModeActive: guest,
        ...(partial ? { dataPartial: true } : {}),
    };
}

async function actionListMembers(input: Record<string, unknown>): Promise<Record<string, unknown>> {
    const roleFilter = readOptionalEnum(input, "role", MEMBER_ROLES);
    const { limit, offset } = readPaging(input);
    const settingsLoad = await loadJsonObjectFile(SETTINGS_FILE);
    const runtimeLoad = await loadJsonObjectFile(RUNTIME_FILE);
    const settings = parseSettings(settingsLoad.value);
    const runtime = parseRuntime(runtimeLoad.value);
    const settingsMissingWithCache = settingsLoad.missing && runtime.reminders.length > 0;
    let partial = settingsLoad.error || runtimeLoad.error || settingsMissingWithCache;
    const guest = runtimeLoad.error ? true : runtime.guestModeActive;
    const filtered = settings.members.filter((member) => {
        if (isTrashed(runtime.trash, "members", member.id)) return false;
        if (roleFilter && member.role !== roleFilter) return false;
        return true;
    });
    const page = filtered.slice(offset, offset + limit).map((member) => {
        const safeName = sanitizeFreeText(member.name, MAX_NAME_LEN);
        if (guest) {
            return {
                id: member.id,
                name: maskDisplayNameForGuest(safeName),
                role: member.role,
            };
        }
        const out: Record<string, unknown> = {
            id: member.id,
            name: safeName,
            role: member.role,
            hasEntityDoc: Boolean(member.entityDocId),
        };
        if (member.birthday) out.birthday = member.birthday;
        if (member.lunarBirthday === true) out.lunarBirthday = true;
        if (member.lunarLeap === true) out.lunarLeap = true;
        if (member.sex) out.sex = member.sex;
        if (member.notes) {
            const notes = sanitizeFreeText(member.notes, MAX_TEXT_LEN);
            if (notes) out.notes = notes;
        }
        if (member.createdAt) out.createdAt = member.createdAt;
        return out;
    });
    const next = offset + page.length;
    return {
        total: filtered.length,
        limit,
        offset,
        nextCursor: next < filtered.length ? String(next) : null,
        members: page,
        guestModeActive: guest,
        ...(partial ? { dataPartial: true } : {}),
    };
}

async function actionListMemos(input: Record<string, unknown>): Promise<Record<string, unknown>> {
    const includeDone = readBoolean(input, "includeDone", false);
    const hasCategoryFilter = input.category !== undefined && input.category !== null;
    const categoryFilter = readSafeKey(input, "category", MAX_CATEGORY_LEN);
    const { limit, offset } = readPaging(input);
    const settingsLoad = await loadJsonObjectFile(SETTINGS_FILE);
    const runtimeLoad = await loadJsonObjectFile(RUNTIME_FILE);
    const runtime = parseRuntime(runtimeLoad.value);
    const settingsMissingWithCache = settingsLoad.missing && runtime.reminders.length > 0;
    const partial = runtimeLoad.error || settingsLoad.error || settingsMissingWithCache;
    const guest = runtimeLoad.error ? true : runtime.guestModeActive;
    if (guest && hasCategoryFilter) {
        throw new McpToolError("INVALID_ARGUMENT", "访客模式下不可按分类筛选备忘");
    }
    const filtered = runtime.memos.filter((memo) => {
        if (isTrashed(runtime.trash, "adhoc", memo.id)) return false;
        if (!includeDone && memo.doneAt) return false;
        if (categoryFilter !== null && (memo.category || "") !== categoryFilter) return false;
        return true;
    });
    const sorted = filtered.slice().sort((a, b) =>
        compareText(a.dueDate, b.dueDate) || compareText(a.createdAt, b.createdAt) || compareText(a.id, b.id),
    );
    const page = sorted.slice(offset, offset + limit).map((memo) => {
        let title = sanitizeFreeText(memo.title, MAX_TEXT_LEN) || "未命名备忘";
        if (guest) {
            const fixed = guestHealthMemoTitle(memo.category || "");
            if (fixed) title = fixed;
        }
        const out: Record<string, unknown> = {
            id: memo.id,
            title,
            dueDate: memo.dueDate,
            createdAt: memo.createdAt,
            done: Boolean(memo.doneAt),
        };
        if (memo.doneAt) out.doneAt = memo.doneAt;
        if (memo.priority) out.priority = memo.priority;
        if (!guest && memo.category) out.category = sanitizeFreeText(memo.category, MAX_CATEGORY_LEN);
        if (memo.cycle) out.cycle = memo.cycle;
        if (memo.recurrenceAnchor) out.recurrenceAnchor = memo.recurrenceAnchor;
        if (memo.snoozeCount !== undefined) out.snoozeCount = memo.snoozeCount;
        if (runtime.pinnedMemoIds.has(memo.id)) out.pinned = true;
        return out;
    });
    const next = offset + page.length;
    return {
        total: sorted.length,
        limit,
        offset,
        nextCursor: next < sorted.length ? String(next) : null,
        memos: page,
        guestModeActive: guest,
        ...(partial ? { dataPartial: true } : {}),
    };
}

/* ============================ 软件库只读查询（list_software） ============================ */

const SOFTWARE_PLATFORMS = ["win", "macos", "linux", "android", "ios", "web", "siyuan_plugin", "extension"];
const SOFTWARE_USAGES = ["primary", "backup", "trial", "retired"];
const SOFTWARE_BILLINGS = ["free_oss", "free_closed", "buyout", "subscription"];
const SOFTWARE_AV_PAGE_SIZE = 500;
const SOFTWARE_AV_MAX_PAGES = 20;
const SOFTWARE_MAX_ROWS = 5000;
const SOFTWARE_ITEM_FIELDS = [
    "name", "platform", "category", "url", "summary", "description", "usage_status",
    "billing", "rating", "alternatives", "tags", "license", "github_repo", "github_summary",
    "detail_doc", "membership_ref",
];

function softwareCellValueText(value: unknown): string {
    if (!isRecord(value)) return "";
    const block = isRecord(value.block) ? value.block : null;
    const text = isRecord(value.text) ? value.text : null;
    const url = isRecord(value.url) ? value.url : null;
    const sel = isRecord(value.select) ? value.select : null;
    if (text && typeof text.content === "string") return text.content;
    if (block && typeof block.content === "string") return block.content;
    if (url && typeof url.content === "string") return url.content;
    if (sel && typeof sel.content === "string") return sel.content;
    return "";
}

function softwareCellValueList(value: unknown): string[] {
    if (!isRecord(value)) return [];
    const list: string[] = [];
    if (Array.isArray(value.mSelect)) {
        for (const entry of value.mSelect) {
            if (isRecord(entry) && typeof entry.content === "string" && entry.content.trim()) list.push(entry.content.trim());
        }
    }
    const single = softwareCellValueText(value).trim();
    if (single && !list.includes(single)) list.push(single);
    return list.slice(0, 24);
}

function softwareCellValueNumber(value: unknown): number | null {
    if (!isRecord(value)) return null;
    const num = isRecord(value.number) ? value.number : null;
    if (!num || num.isNotEmpty === false) return null;
    return asNumber(num.content);
}

async function actionListSoftware(input: Record<string, unknown>): Promise<Record<string, unknown>> {
    const queryFilter = readOptionalString(input, "query", 120);
    const categoryFilter = readSafeKey(input, "category", MAX_CATEGORY_LEN);
    const platformFilter = readOptionalEnum(input, "platform", SOFTWARE_PLATFORMS);
    const usageFilter = readOptionalEnum(input, "usageStatus", SOFTWARE_USAGES);
    const billingFilter = readOptionalEnum(input, "billing", SOFTWARE_BILLINGS);
    const { limit, offset } = readPaging(input);
    const settingsLoad = await loadJsonObjectFile(SETTINGS_FILE);
    const runtimeLoad = await loadJsonObjectFile(RUNTIME_FILE);
    const settings = parseSettings(settingsLoad.value);
    const runtime = parseRuntime(runtimeLoad.value);
    const settingsMissingWithCache = settingsLoad.missing && runtime.reminders.length > 0;
    let partial = Boolean(settingsLoad.error || runtimeLoad.error || settingsMissingWithCache);
    const guest = runtimeLoad.error ? true : runtime.guestModeActive;
    const empty = (): Record<string, unknown> => ({
        total: 0,
        limit,
        offset,
        nextCursor: null,
        software: [],
        guestModeActive: guest,
        ...(partial ? { dataPartial: true } : {}),
    });
    // 访客模式按 fail-closed 处理：软件库不属于访客允许模块，不暴露任何条目
    if (guest) return empty();
    const enabled = effectiveEnabledModuleIds(settings);
    if (!enabled.includes("software")) return empty();
    const ref = settings.dbRefs.get("software");
    if (!ref || !ref.avId || !ref.notebook) return empty();
    const blockId = asText(ref.avBlockId || ref.docId).trim();
    if (!isValidBlockId(blockId)) return { ...empty(), dataPartial: true };
    const access = await makeAccessGetter()();
    if (access.failed || !access.map) return { ...empty(), dataPartial: true };
    if (isBlockedNotebook(access.map.get(ref.notebook))) return empty();
    const lookup = await resolveBlockBoxes([blockId]);
    if (lookup.failed) return { ...empty(), dataPartial: true };
    const box = lookup.boxes.get(blockId);
    if (!box) return { ...empty(), dataPartial: true };
    if (isBlockedNotebook(access.map.get(box))) return empty();

    const rawRows: Record<string, unknown>[] = [];
    let rawColumns: Record<string, unknown>[] = [];
    let declared: number | null = null;
    const seenIds = new Set<string>();
    let complete = false;
    try {
        for (let page = 1; page <= SOFTWARE_AV_MAX_PAGES; page++) {
            const data = await transport.renderAttributeView({
                id: ref.avId,
                blockID: blockId,
                page,
                pageSize: SOFTWARE_AV_PAGE_SIZE,
                createIfNotExist: false,
            });
            const view = isRecord(data) && isRecord(data.view) ? data.view : null;
            if (!view) throw new Error("software view missing");
            if (page === 1) {
                rawColumns = Array.isArray(view.columns) ? view.columns.filter(isRecord) : [];
                const count = asNumber(view.rowCount);
                if (count !== null && count >= 0) declared = Math.floor(count);
            }
            const pageRows = Array.isArray(view.rows) ? view.rows.filter(isRecord) : [];
            if (pageRows.length === 0) {
                complete = true;
                break;
            }
            let added = 0;
            for (const rawRow of pageRows) {
                const rowId = asText(rawRow.id).trim();
                if (!rowId || seenIds.has(rowId)) continue;
                if (rawRows.length >= SOFTWARE_MAX_ROWS) {
                    partial = true;
                    break;
                }
                if (isTrashed(runtime.trash, "software", rowId)) continue;
                seenIds.add(rowId);
                rawRows.push(rawRow);
                added += 1;
            }
            if (declared !== null && rawRows.length >= declared) {
                complete = true;
                break;
            }
            if (added === 0) {
                complete = true;
                break;
            }
            if (pageRows.length < SOFTWARE_AV_PAGE_SIZE) {
                complete = true;
                break;
            }
        }
    } catch {
        return { ...empty(), dataPartial: true };
    }
    if (!complete) partial = true;

    const colIdByKey: Record<string, string> = {};
    for (const rawCol of rawColumns) {
        const colId = asText(rawCol.id).trim();
        if (!colId) continue;
        const colName = asText(rawCol.name, asText(rawCol.key)).trim().toLowerCase();
        if (colName && SOFTWARE_ITEM_FIELDS.includes(colName)) colIdByKey[colName] = colId;
    }
    const readCell = (row: Record<string, unknown>, key: string): unknown => {
        const colId = colIdByKey[key];
        if (!colId || !Array.isArray(row.cells)) return undefined;
        const idx = rawColumns.findIndex((c) => asText(c.id) === colId);
        for (let i = 0; i < row.cells.length; i++) {
            const cell = row.cells[i];
            if (!isRecord(cell)) continue;
            const cellId = asText(cell.id);
            if ((cellId && cellId === colId) || (!cellId && idx >= 0 && i === idx)) {
                return isRecord(cell.value) ? cell.value : cell;
            }
        }
        return undefined;
    };

    const q = queryFilter ? queryFilter.toLowerCase() : "";
    const items: Array<Record<string, unknown>> = [];
    for (const row of rawRows) {
        const name = sanitizeFreeText(softwareCellValueText(readCell(row, "name")), MAX_NAME_LEN);
        if (!name) continue;
        const platforms = softwareCellValueList(readCell(row, "platform")).map((v) => truncateText(sanitizeFreeText(v, 40), 40)).filter((v) => SOFTWARE_PLATFORMS.includes(v));
        const category = truncateText(sanitizeFreeText(softwareCellValueText(readCell(row, "category")), 60), 60);
        const usageStatus = truncateText(softwareCellValueText(readCell(row, "usage_status")).trim(), 24);
        const billing = truncateText(softwareCellValueText(readCell(row, "billing")).trim(), 24);
        const url = truncateText(sanitizeFreeText(softwareCellValueText(readCell(row, "url")), 300), 300);
        const summary = truncateText(sanitizeFreeText(softwareCellValueText(readCell(row, "summary")), MAX_TEXT_LEN), MAX_TEXT_LEN);
        const description = truncateText(sanitizeFreeText(softwareCellValueText(readCell(row, "description")), MAX_TEXT_LEN), MAX_TEXT_LEN);
        const alternatives = truncateText(sanitizeFreeText(softwareCellValueText(readCell(row, "alternatives")), MAX_TEXT_LEN), MAX_TEXT_LEN);
        const license = truncateText(sanitizeFreeText(softwareCellValueText(readCell(row, "license")), 80), 80);
        const githubRepo = truncateText(sanitizeFreeText(softwareCellValueText(readCell(row, "github_repo")), 160), 160);
        const githubSummary = truncateText(sanitizeFreeText(softwareCellValueText(readCell(row, "github_summary")), MAX_TEXT_LEN), MAX_TEXT_LEN);
        const tags = softwareCellValueList(readCell(row, "tags")).map((v) => truncateText(sanitizeFreeText(v, 40), 40));
        const ratingRaw = softwareCellValueNumber(readCell(row, "rating"));
        const rating = ratingRaw !== null && ratingRaw >= 1 && ratingRaw <= 5 ? Math.round(ratingRaw) : null;
        if (categoryFilter && category !== categoryFilter) continue;
        if (platformFilter && !platforms.includes(platformFilter)) continue;
        if (usageFilter && usageStatus !== usageFilter) continue;
        if (billingFilter && billing !== billingFilter) continue;
        if (q) {
            const hay = [name, category, summary, description, alternatives, tags.join(" "), githubRepo, githubSummary, license, platforms.join(" ")].join("\n").toLowerCase();
            if (!hay.includes(q)) continue;
        }
        const item: Record<string, unknown> = { id: asText(row.id).trim(), name };
        if (platforms.length) item.platforms = platforms;
        if (category) item.category = category;
        if (url) item.url = url;
        if (summary) item.summary = summary;
        if (description) item.description = description;
        if (usageStatus) item.usageStatus = usageStatus;
        if (billing) item.billing = billing;
        if (rating !== null) item.rating = rating;
        if (alternatives) item.alternatives = alternatives;
        if (tags.length) item.tags = tags;
        if (license) item.license = license;
        if (githubRepo) item.githubRepo = githubRepo;
        if (githubSummary) item.githubSummary = githubSummary;
        items.push(item);
    }
    items.sort((a, b) => {
        const ra = typeof a.rating === "number" ? a.rating : 0;
        const rb = typeof b.rating === "number" ? b.rating : 0;
        return (rb - ra) || compareText(String(a.name), String(b.name));
    });
    const page = items.slice(offset, offset + limit);
    const next = offset + page.length;
    return {
        total: items.length,
        limit,
        offset,
        nextCursor: next < items.length ? String(next) : null,
        software: page,
        guestModeActive: false,
        ...(partial ? { dataPartial: true } : {}),
    };
}

/* ============================ MCP 能力定义与生命周期 ============================ */

const BUSINESS_PROPERTIES: Record<string, McpSchema> = {
    limit: {
        type: "integer",
        minimum: 1,
        maximum: MAX_LIMIT,
        description: "返回条数上限（默认 20，最大 50）。",
    },
    offset: {
        type: "integer",
        minimum: 0,
        maximum: MAX_OFFSET,
        description: "分页偏移（默认 0；也可用 cursor）。",
    },
    cursor: {
        type: "string",
        minLength: 1,
        maxLength: MAX_CURSOR_LEN,
        description: "上一页返回的 nextCursor（十进制偏移字符串）。",
    },
    moduleId: {
        type: "string",
        minLength: 1,
        maxLength: MAX_MODULE_ID_LEN,
        description: "list_reminders 的模块精确过滤（不允许原型保留键）。",
    },
    level: {
        type: "string",
        enum: LEVELS,
        description: "list_reminders 的紧急级别过滤：overdue / soon / lead / later。",
    },
    memberId: {
        type: "string",
        minLength: 1,
        maxLength: MAX_MEMBER_ID_LEN,
        description: "list_reminders 的成员过滤（不允许原型保留键）。",
    },
    includeMuted: {
        type: "boolean",
        description: "list_reminders 是否包含已静音提醒（默认 false）。",
    },
    role: {
        type: "string",
        enum: MEMBER_ROLES,
        description: "list_members 的成员角色过滤。",
    },
    includeDone: {
        type: "boolean",
        description: "list_memos 是否包含已完成备忘（默认 false）。",
    },
    category: {
        type: "string",
        maxLength: MAX_CATEGORY_LEN,
        description: "list_memos 的分类精确过滤 / list_software 的软件分类精确过滤（不允许原型保留键）。",
    },
    query: {
        type: "string",
        maxLength: 120,
        description: "list_software 的关键词过滤（匹配名称、简介、标签、仓库与协议）。",
    },
    platform: {
        type: "string",
        enum: SOFTWARE_PLATFORMS,
        description: "list_software 的适用平台过滤：win / macos / linux / android / ios / web / siyuan_plugin / extension。",
    },
    usageStatus: {
        type: "string",
        enum: SOFTWARE_USAGES,
        description: "list_software 的使用状态过滤：primary / backup / trial / retired。",
    },
    billing: {
        type: "string",
        enum: SOFTWARE_BILLINGS,
        description: "list_software 的收费与授权过滤：free_oss / free_closed / buyout / subscription。",
    },
    encryptedNotebook: {
        type: "string",
        minLength: 10,
        maxLength: 64,
        description: "get_av_collection_scopes 的已解锁加密笔记本 ID（省略时查询普通笔记本边界；未解锁/非法返回不可用）。",
    },
};

const DESCRIPTION = [
    "[read] 小驴管家（Lv Home）只读查询工具：读取插件本地 settings.json / hub-runtime.json / rowlogs.json，并通过 dbRefs[moduleId] 只读分页调用 AV 接口核对实时台账行数 / 读取软件库（software）条目 / 查询数据库块收集范围。",
    "全部 action 均为只读：不改写任何数据、不修改思源文档、不输出推送地址 / 头像图片 / 令牌 / 凭据 / 原始 base64 数据、不输出医疗明细或原始文档正文；自由文本统一脱敏并截断至 200 字以内。",
    "安全约束：尊重 trash[] 回收站与 guestModeActive 访客模式；健康/育儿模块提醒标题固定使用隐私占位文案；reminders 仅保留 dbRef.notebook 与实时 blocks.box 均属于可访问笔记本（未关闭/未加密/未锁定）的条目，任何校验失败按 fail-closed 隐藏。",
].join(" ");

const CAPABILITY_DEFINITION: McpCapabilityDefinition = {
    name: CAPABILITY_NAME,
    title: "小驴管家 · 只读查询",
    description: DESCRIPTION,
    properties: BUSINESS_PROPERTIES,
    actions: {
        stats: {
            description: "汇总统计（[read]）：启用模块、成员/提醒/备忘/台账/rowlog 聚合计数（已过滤回收站、访客与不可访问笔记本；dataPartial 表示存在读取失败或校验不完整）",
            effects: { localRead: true },
            run: (input) => actionStats(input),
        },
        list_reminders: {
            description: "列出 hub-runtime 缓存提醒（[read]）：按 trash/guest/健康隐私/可访问 dbRef.notebook+blocks.box 过滤；自由文本脱敏截断",
            effects: { localRead: true },
            run: (input) => actionListReminders(input),
        },
        list_members: {
            description: "列出家庭成员（[read]）：访客模式遮蔽姓名并隐藏生日/备注，普通模式脱敏自由文本；绝不返回头像/联系方式/凭据字段",
            effects: { localRead: true },
            run: (input) => actionListMembers(input),
        },
        list_memos: {
            description: "列出快速备忘（[read]）：过滤回收站与已完成项（可选 includeDone），标题脱敏截断，访客态额外遮蔽联系方式/证件号",
            effects: { localRead: true },
            run: (input) => actionListMemos(input),
        },
        list_software: {
            description: "列出软件库（[read]）：只读分页读取 software 台账，按关键词/分类/平台/使用状态/收费过滤；访客模式返回空列表，自由文本脱敏截断",
            effects: { localRead: true },
            run: (input) => actionListSoftware(input),
        },
        get_av_collection_scopes: {
            description: "查询数据库块收集范围（[read]）：调用 3.9.2 原生 /api/av/getAttributeViewCollectionScopes，普通本与已解锁加密本边界隔离；仅返回 avID 与收集范围（notebookIDs/documentIDs/documentDepth/includeSelectedDocuments），不返回规则名/标签/动作，写零数据；访客模式拒绝",
            effects: { localRead: true },
            run: (input) => actionGetAvCollectionScopes(input),
        },
    },
};

let registeredName = "";

api.plugin.lifecycle.onload = async () => {
    await api.logger.info(`[${api.plugin.name}] kernel MCP loading (read-only ${CAPABILITY_NAME})`);
    const reg = await registerKernelMcpCapability(api as unknown as KernelMcpSiyuanLike, CAPABILITY_DEFINITION);
    registeredName = reg.registered.name || CAPABILITY_NAME;
    await api.logger.info(`[${api.plugin.name}] registered capability ${CAPABILITY_NAME} as ${registeredName} (read-only)`);
};

api.plugin.lifecycle.onunload = async () => {
    if (!registeredName) return;
    try {
        await unregisterKernelMcpCapability(api as unknown as KernelMcpSiyuanLike, CAPABILITY_NAME);
        await api.logger.info(`[${api.plugin.name}] unregistered capability ${CAPABILITY_NAME}`);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : String(error);
        await api.logger.warn(`[${api.plugin.name}] unregisterCapability failed: ${redactSensitiveText(message, 200)}`);
    }
    registeredName = "";
};
