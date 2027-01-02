/**
 * 设置存取：模块开关、家庭成员、提醒提前量覆盖、台账落点。
 * 走 loadData/saveData（data/storage/petal/siyuan-home/），随思源同步走。
 * 结构与 docs/design/01 ADR-7 一致：业务数据一律在思源侧，这里只放设置与运行态。
 */
import { formatUserKernelError } from "@/core/siyuan-transport";
import type { Plugin } from "siyuan";
import type { HomeSettings, FamilyMember, MemberRole, CheckinBinding, FamilyAnniversary } from "@/types";
import { BUILT_IN_MODULES, isModuleRetired } from "./modules";
import { DEFAULT_AVATAR, normalizeAvatarImage, normalizeAvatarText } from "./avatar";
import { scheduleHomeVaultBackup } from "./vault-trigger";
import { beginPluginSelfWrite, endPluginSelfWrite } from "./self-write-guard";
import { normalizeAnniversaryStages } from "./anniversary-hub";
import { getSyncSafePersist } from "./sync-safe-save";

const SETTINGS_NAME = "settings.json";
/** Settings dialogs and avatar/member editors can save concurrently.  Queue
 * snapshots per plugin so a slower first write cannot overwrite a newer one. */
const settingsSaveChains = new WeakMap<object, Promise<unknown>>();

export function defaultSettings(): HomeSettings {
    return {
        enabledModules: BUILT_IN_MODULES.filter((m) => m.defaultEnabled).map((m) => m.id),
        members: [],
        familyAnniversaries: [],
        // M-16（与人脉 D6 同口径）：新装默认关闭人脉纪念日聚合（显式 opt-in）；
        // 老版本 settings.json 缺字段时在 loadSettings 中保留旧隐式 true。
        aggregateContactAnniversaries: false,
        anniversaryBridgeEnabled: true,
        contactLeadStages: {},
        contactMuted: {},
        leadOverrides: {},
        notifyHour: 8,
        silentFrom: 22,
        silentTo: 8,
        dbRefs: {},
        onboarded: false,
        webhookEnabled: false,
        webhookUrl: "",
        webhookMode: "bark",
        avatar: DEFAULT_AVATAR,
        budgetLimits: {},
        fuelPresetAmounts: [200, 300, 500],
        chargePresetAmounts: [30, 50, 100],
        columnVisibility: {},
        ledgerSort: {},
        ledgerJournalMode: "dailyNote",
    };
}

/** 内核 getFile 对缺失文件返回的错误信封（{"code":404,"msg":"…","data":null}）在部分前端
 *  会作为普通对象透传给 loadData——形状恰为合法 JSON 对象，一旦被采纳并写回即污染存储
 *  （2026-10-09 R6/R7 审计实锤：hub-runtime.json 被写成纯信封）。真实数据两文件都带
 *  schemaVersion，以此与信封区分。 */
function looksLikeKernelErrorEnvelope(o: Record<string, unknown>): boolean {
    return typeof o.code === "number" && typeof o.msg === "string" && !("schemaVersion" in o);
}

/** 15 组：坏文件容错——loadData 抛错或返回非对象时备份标记并回退默认值，不让 onload 崩溃。
 * 269 波（v3.8.6 全新安装误报"设置文件已损坏"实测）：
 *  1. 内核对缺失存储文件会抛 not found 系错误——那是首次安装的正常路径，静默走默认值；
 *  2. 部分内核把存储内容以原始字符串返回而非解析对象——先尝试 JSON 解析，
 *     解析出对象即合法数据直接采用；非对象标量按缺失处理；
 *  3. 只有"解析失败的字符串内容"（真写坏）与未知异常才落损坏标记。 */
export interface LoadDataSafeOptions {
    /** 区分“确认缺失”与“返回了非对象/非 404 错误信封但未损坏”的合法 JSON（供关键 journal 等 fail-closed 读取使用） */
    strictShapes?: boolean;
}

export interface LoadDataSafeResult<T = unknown> {
    data: T | null;
    corrupted: boolean;
    reason?: string;
    /** strictShapes 下：确认文件缺失/空文件/404 找不到 */
    missing?: boolean;
    /** strictShapes 下：内容为合法 JSON 但不是 plain object（数组/标量/非 404 错误信封） */
    invalidShape?: "non_object_json" | "kernel_error_envelope";
}

function isMissingKernelErrorEnvelope(o: Record<string, unknown>): boolean {
    return o.code === 404;
}

export async function loadDataSafe<T = unknown>(plugin: Plugin, name: string, options?: LoadDataSafeOptions): Promise<LoadDataSafeResult<T>> {
    const strict = options?.strictShapes === true;
    const missingResult = (): LoadDataSafeResult<T> => (strict ? { data: null, corrupted: false, missing: true } : { data: null, corrupted: false });
    const invalidShapeResult = (shape: "non_object_json" | "kernel_error_envelope", reason: string): LoadDataSafeResult<T> => {
        if (strict) return { data: null, corrupted: false, invalidShape: shape, reason };
        return { data: null, corrupted: false };
    };
    try {
        const pluginData = (plugin as unknown as { data?: Record<string, unknown> })?.data;
        if (pluginData && typeof pluginData === "object" && Object.prototype.hasOwnProperty.call(pluginData, name)) {
            delete pluginData[name];
        }
        const data = await plugin.loadData(name);
        if (data === null || data === undefined) return missingResult();
        if (isPlainObject(data)) {
            if (looksLikeKernelErrorEnvelope(data)) {
                if (isMissingKernelErrorEnvelope(data)) return missingResult();
                return invalidShapeResult("kernel_error_envelope", `kernel error envelope code ${String(data.code)}: ${String(data.msg)}`);
            }
            return { data: data as T, corrupted: false };
        }
        if (typeof data === "string") {
            const t = data.trim();
            if (t === "") return missingResult();
            try {
                const parsed = JSON.parse(t);
                if (isPlainObject(parsed)) {
                    if (looksLikeKernelErrorEnvelope(parsed)) {
                        if (isMissingKernelErrorEnvelope(parsed)) return missingResult();
                        return invalidShapeResult("kernel_error_envelope", `kernel error envelope code ${String(parsed.code)}: ${String(parsed.msg)}`);
                    }
                    return { data: parsed as T, corrupted: false };
                }
                return invalidShapeResult("non_object_json", `JSON root is ${parsed === null ? "null" : Array.isArray(parsed) ? "array" : typeof parsed}, expected object`);
            } catch {
                // 非法 JSON 字符串 = 文件真被写坏——保留标记（原始文件不动，留给思源备份）
                const reason = "non-JSON string content";
                await backupCorruptMarker(plugin, name, reason);
                return { data: null, corrupted: true, reason };
            }
        }
        return invalidShapeResult("non_object_json", `root value is ${Array.isArray(data) ? "array" : typeof data}, expected object`);
    } catch (e) {
        const msg = formatUserKernelError(e);
        // 内核对缺失存储文件抛 not found 系错误——首次安装的正常路径，不是损坏
        if (/not found|no such|missing|enoent|不存在/i.test(msg)) return missingResult();
        console.warn(`[LvHome] loadData(${name}) failed: ${msg}`);
        await backupCorruptMarker(plugin, name, msg);
        return { data: null, corrupted: true, reason: msg };
    }
}

async function backupCorruptMarker(plugin: Plugin, name: string, reason: string): Promise<void> {
    beginPluginSelfWrite(plugin);
    try {
        // 只存标记（时间/原因），不改写原文件——原始内容留给用户与思源备份处理
        await plugin.saveData(`${name}.corrupted.json`, { corruptedAt: new Date().toISOString(), source: name, reason });
    } catch {
        // 备份失败也不阻断启动
    } finally {
        endPluginSelfWrite(plugin);
    }
}

const MEMBER_ROLES = new Set<MemberRole>(["self", "spouse", "partner", "child", "elder", "kin", "other"]);

/** 成员记录迁移：不让损坏的单条记录拖垮整份设置，同时补齐下游必需字段。 */
const ANNIVERSARY_RELATIONS = new Set(["family", "friend", "client"]);

function validAnniversaryDate(raw: unknown, lunar: boolean): string | undefined {
    if (typeof raw !== "string") return undefined;
    const value = raw.trim();
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return undefined;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    if (month < 1 || month > 12 || day < 1) return undefined;
    if (lunar) return day <= 30 ? value : undefined;
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day ? value : undefined;
}

/** 家庭纪念日清洗：坏日期/坏关系直接剔除，不把脏形状带进扫描。 */
export function normalizeFamilyAnniversaries(raw: unknown): FamilyAnniversary[] {
    if (!Array.isArray(raw)) return [];
    const seen = new Set<string>();
    const out: FamilyAnniversary[] = [];
    for (const item of raw as Record<string, unknown>[]) {
        if (!isPlainObject(item)) continue;
        const title = typeof item.title === "string" ? item.title.trim().slice(0, 80) : "";
        const calendar = item.calendar === "lunar" ? "lunar" : "solar";
        const date = validAnniversaryDate(item.date, calendar === "lunar");
        const relation = typeof item.relation === "string" && ANNIVERSARY_RELATIONS.has(item.relation)
            ? item.relation as FamilyAnniversary["relation"]
            : "family";
        if (!title || !date) continue;
        const id = typeof item.id === "string" && item.id.trim() ? item.id.trim() : `fa-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
        if (seen.has(id)) continue;
        seen.add(id);
        out.push({
            id,
            title,
            date,
            calendar,
            ...(calendar === "lunar" && item.lunarLeap === true ? { lunarLeap: true } : {}),
            relation,
            leadStages: normalizeAnniversaryStages(item.leadStages),
            ...(item.muted === true ? { muted: true } : {}),
            ...(typeof item.note === "string" && item.note.trim() ? { note: item.note.trim().slice(0, 500) } : {}),
            createdAt: typeof item.createdAt === "string" && item.createdAt ? item.createdAt : new Date().toISOString(),
            ...(typeof item.updatedAt === "string" && item.updatedAt ? { updatedAt: item.updatedAt } : {}),
        });
    }
    return out;
}

export function normalizeContactLeadStages(raw: unknown): Record<string, number[]> {
    if (!isPlainObject(raw)) return {};
    const out: Record<string, number[]> = {};
    for (const [docId, value] of Object.entries(raw)) {
        if (!docId.trim() || !Array.isArray(value)) continue;
        // 先过滤到合法 1..365，再判空；越界值不能伪装成默认档位。
        const valid = value.filter((n) => Number.isFinite(Number(n)) && Number(n) >= 1 && Number(n) <= 365);
        if (!valid.length) continue;
        out[docId] = normalizeAnniversaryStages(valid);
    }
    return out;
}

export function normalizeContactMuted(raw: unknown): Record<string, boolean> {
    if (!isPlainObject(raw)) return {};
    const out: Record<string, boolean> = {};
    for (const [docId, value] of Object.entries(raw)) {
        if (typeof value === "boolean" && docId.trim()) out[docId] = value;
    }
    return out;
}

function normalizeMember(raw: unknown): FamilyMember | undefined {
    if (!isPlainObject(raw)) return undefined;
    const m = { ...raw } as Record<string, unknown>;
    const id = typeof m.id === "string" && m.id.trim() ? m.id : `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    const name = typeof m.name === "string" && m.name.trim() ? m.name : "?";
    const role = typeof m.role === "string" && MEMBER_ROLES.has(m.role as MemberRole) ? m.role as MemberRole : "other";
    const createdAt = typeof m.createdAt === "string" && m.createdAt ? m.createdAt : new Date().toISOString();
    const out: Record<string, unknown> = { ...m, id, name, role, createdAt };
    for (const key of ["birthday", "avItemId", "syncError", "contactSnapshot", "notes"] as const) {
        if (out[key] !== undefined && typeof out[key] !== "string") delete out[key];
    }
    if (isPlainObject(out.avRowCreatePending)) {
        const pending = out.avRowCreatePending;
        const fingerprint = isPlainObject(pending.fingerprint) ? pending.fingerprint : undefined;
        const validFingerprint = fingerprint
            && typeof fingerprint.name === "string"
            && typeof fingerprint.role === "string"
            && MEMBER_ROLES.has(fingerprint.role as MemberRole)
            && (fingerprint.birthday === undefined || typeof fingerprint.birthday === "string")
            && typeof fingerprint.lunarBirthday === "boolean";
        if (typeof pending.avId === "string" && pending.avId.trim()
            && Array.isArray(pending.baselineItemIds) && validFingerprint) {
            const normalizeIds = (value: unknown, limit: number) => Array.isArray(value)
                ? [...new Set(value.filter((id): id is string => typeof id === "string" && !!id.trim()))].slice(0, limit)
                : [];
            out.avRowCreatePending = {
                avId: pending.avId,
                baselineItemIds: normalizeIds(pending.baselineItemIds, 20_000),
                candidateItemIds: normalizeIds(pending.candidateItemIds, 200),
                fingerprint: {
                    name: fingerprint.name,
                    role: fingerprint.role as MemberRole,
                    ...(typeof fingerprint.birthday === "string" ? { birthday: fingerprint.birthday } : {}),
                    lunarBirthday: fingerprint.lunarBirthday,
                    ...(typeof fingerprint.lunarLeap === "boolean" ? { lunarLeap: fingerprint.lunarLeap } : {}),
                    ...(fingerprint.birthdayInputMode === "lunar" || fingerprint.birthdayInputMode === "solar"
                        ? { birthdayInputMode: fingerprint.birthdayInputMode }
                        : {}),
                },
                startedAt: typeof pending.startedAt === "string" ? pending.startedAt : new Date().toISOString(),
            };
        } else {
            delete out.avRowCreatePending;
        }
    } else {
        delete out.avRowCreatePending;
    }
    if (out.lunarBirthday !== undefined && typeof out.lunarBirthday !== "boolean") delete out.lunarBirthday;
    if (out.lunarLeap !== undefined && typeof out.lunarLeap !== "boolean") delete out.lunarLeap;
    if (out.birthdayInputMode !== undefined && out.birthdayInputMode !== "lunar" && out.birthdayInputMode !== "solar") {
        delete out.birthdayInputMode;
    }
    if (out.dedupeContactsBirthday !== undefined && typeof out.dedupeContactsBirthday !== "boolean") delete out.dedupeContactsBirthday;
    if (out.leadStages !== undefined) out.leadStages = normalizeAnniversaryStages(out.leadStages);
    if (out.birthdayMuted !== undefined && typeof out.birthdayMuted !== "boolean") delete out.birthdayMuted;
    // D23：仅 male/female 合法；复制后清洗，避免改写 loadData 返回的对象。
    if (out.sex !== "male" && out.sex !== "female") delete out.sex;
    return out as unknown as FamilyMember;
}

function clampHour(value: unknown, fallback: number): number {
    return typeof value === "number" && Number.isFinite(value)
        ? Math.min(23, Math.max(0, Math.round(value)))
        : fallback;
}

function normalizeDbRefs(raw: unknown, fallback: HomeSettings["dbRefs"]): HomeSettings["dbRefs"] {
    if (!isPlainObject(raw)) return fallback;
    const out: HomeSettings["dbRefs"] = {};
    for (const [moduleId, value] of Object.entries(raw)) {
        if (!isPlainObject(value)) continue;
        const ref = { ...value } as Record<string, unknown>;
        for (const key of ["docId", "avId", "avBlockId", "schema", "notebook", "provisionError"] as const) {
            if (ref[key] !== undefined && typeof ref[key] !== "string") delete ref[key];
        }
        if (ref.schemaVersion !== undefined && ref.schemaVersion !== 1 && ref.schemaVersion !== 2) delete ref.schemaVersion;
        if (ref.provisional !== undefined && typeof ref.provisional !== "boolean") delete ref.provisional;
        if (ref.columns !== undefined) {
            ref.columns = isPlainObject(ref.columns)
                ? Object.fromEntries(Object.entries(ref.columns).filter((entry): entry is [string, string] => typeof entry[1] === "string"))
                : undefined;
            if (ref.columns === undefined) delete ref.columns;
        }
        out[moduleId] = ref as HomeSettings["dbRefs"][string];
    }
    return out;
}

export async function loadSettings(plugin: Plugin): Promise<HomeSettings> {
    const { data, corrupted, reason } = await loadDataSafe(plugin, SETTINGS_NAME);
    const defaults = defaultSettings();
    if (!isPlainObject(data)) {
        // corrupted=true 时保留标记供 onload 弹警告（269 波：原因串随标记透传，弹窗可就地诊断）
        return corrupted ? { ...defaults, corruptedSettings: reason ?? true } : defaults;
    }
    // 用户显式管理模块开关：已有 enabledModules 时完全尊重（含关闭默认模块）；
    // 新增模块的默认启用只走版本化迁移（33.1），运行时不强制回填。
    const known = new Set(BUILT_IN_MODULES.map((m) => m.id));
    const enabled = Array.isArray(data.enabledModules)
        ? data.enabledModules.filter((id: unknown): id is string => typeof id === "string" && known.has(id) && !isModuleRetired(id))
        : defaults.enabledModules;
    const members = Array.isArray(data.members)
        ? data.members.map(normalizeMember).filter((member): member is FamilyMember => !!member)
        : defaults.members;
    const overrides = isPlainObject(data.leadOverrides)
        ? Object.fromEntries(Object.entries(data.leadOverrides).filter((entry): entry is [string, number] => typeof entry[1] === "number" && Number.isFinite(entry[1]) && entry[1] >= 0))
        : defaults.leadOverrides;
    const budgetLimits = isPlainObject(data.budgetLimits)
        ? Object.fromEntries(Object.entries(data.budgetLimits).filter((entry): entry is [string, number] => typeof entry[1] === "number" && Number.isFinite(entry[1]) && entry[1] > 0))
        : defaults.budgetLimits;
    const fuelPresetAmounts = Array.isArray(data.fuelPresetAmounts)
        ? data.fuelPresetAmounts.map(Number).filter((n) => Number.isFinite(n) && n > 0)
        : defaults.fuelPresetAmounts;
    const chargePresetAmounts = Array.isArray(data.chargePresetAmounts)
        ? data.chargePresetAmounts.map(Number).filter((n) => Number.isFinite(n) && n > 0)
        : defaults.chargePresetAmounts;
    const columnVisibility = isPlainObject(data.columnVisibility)
        ? Object.fromEntries(
            Object.entries(data.columnVisibility).filter(
                (entry): entry is [string, string[]] => Array.isArray(entry[1]) && entry[1].every((c) => typeof c === "string")
            )
        )
        : defaults.columnVisibility;
    const pinnedLedgers = Array.isArray(data.pinnedLedgers)
        ? [...new Set(data.pinnedLedgers.filter((id: unknown): id is string => typeof id === "string" && known.has(id) && id !== "members"))]
        : undefined;
    const ledgerSort = isPlainObject(data.ledgerSort)
        ? Object.fromEntries(
            Object.entries(data.ledgerSort).filter(
                (entry): entry is [string, { key: string; asc: boolean }] =>
                    isPlainObject(entry[1]) && typeof (entry[1] as any).key === "string" && typeof (entry[1] as any).asc === "boolean"
            )
        )
        : defaults.ledgerSort;
    const household = isPlainObject(data.household) ? data.household : undefined;
    const validRoles = Array.isArray(household?.roles)
        ? household.roles.filter((role: unknown): role is MemberRole => typeof role === "string" && MEMBER_ROLES.has(role as MemberRole))
        : undefined;
    const validHousehold = household && validRoles && typeof household.children === "number" && Number.isFinite(household.children)
        ? { roles: validRoles, children: Math.max(0, Math.floor(household.children)) }
        : undefined;
    const demoRows = isPlainObject(data.demoRows)
        ? Object.fromEntries(Object.entries(data.demoRows).filter((entry): entry is [string, string[]] => Array.isArray(entry[1])).map(([id, rows]) => [id, rows.filter((row): row is string => typeof row === "string")]))
        : undefined;
    const normalizedDbRefs = normalizeDbRefs(data.dbRefs, defaults.dbRefs);
    // 智能自愈老版本用户：凡已登记家庭成员、家庭角色或已建立台账文档的用户，绝不重复回退至未引导状态
    const hasHistoricalData = members.length > 0
        || (validHousehold && (validHousehold.roles?.length ?? 0) > 0)
        || Object.values(normalizedDbRefs).some((r) => !!r?.docId);
    const onboarded = typeof data.onboarded === "boolean"
        ? data.onboarded
        : (hasHistoricalData || defaults.onboarded);

    const result: HomeSettings = {
        ...defaults,
        ...data,
        enabledModules: enabled,
        members,
        leadOverrides: overrides,
        dbRefs: normalizedDbRefs,
        notifyHour: clampHour(data.notifyHour, defaults.notifyHour),
        silentFrom: clampHour(data.silentFrom, defaults.silentFrom),
        silentTo: clampHour(data.silentTo, defaults.silentTo),
        onboarded,
        household: validHousehold,
        demoRows,
        demoMemberIds: Array.isArray(data.demoMemberIds) ? data.demoMemberIds.filter((id: unknown): id is string => typeof id === "string") : undefined,
        webhookEnabled: typeof data.webhookEnabled === "boolean" ? data.webhookEnabled : defaults.webhookEnabled,
        webhookUrl: typeof data.webhookUrl === "string" ? data.webhookUrl : defaults.webhookUrl,
        webhookMode: data.webhookMode === "ntfy" ? "ntfy" : "bark",
        checkinBindings: normalizeCheckinBindings(data.checkinBindings),
        avatar: normalizeAvatarText(data.avatar),
        avatarImage: normalizeAvatarImage(data.avatarImage),
        budgetLimits,
        fuelPresetAmounts: fuelPresetAmounts.length > 0 ? fuelPresetAmounts : defaults.fuelPresetAmounts,
        chargePresetAmounts: chargePresetAmounts.length > 0 ? chargePresetAmounts : defaults.chargePresetAmounts,
        columnVisibility,
        ledgerSort,
        targetNotebookId: typeof data.targetNotebookId === "string" && data.targetNotebookId ? data.targetNotebookId : undefined,
        guestPinHash: typeof data.guestPinHash === "string" && data.guestPinHash.trim() ? data.guestPinHash.trim() : undefined,
        dedupeContactBirthdays: typeof data.dedupeContactBirthdays === "boolean" ? data.dedupeContactBirthdays : undefined,
        familyAnniversaries: normalizeFamilyAnniversaries(data.familyAnniversaries),
        // 旧版 settings.json 已存在但缺该字段：保留旧隐式 true（老用户原设置不受影响）；
        // 新装空存储走 defaults=false。显式布尔值始终尊重用户选择。
        aggregateContactAnniversaries: typeof data.aggregateContactAnniversaries === "boolean"
            ? data.aggregateContactAnniversaries
            : true,
        anniversaryBridgeEnabled: typeof data.anniversaryBridgeEnabled === "boolean" ? data.anniversaryBridgeEnabled : defaults.anniversaryBridgeEnabled,
        contactLeadStages: normalizeContactLeadStages(data.contactLeadStages),
        contactMuted: normalizeContactMuted(data.contactMuted),
        ...(pinnedLedgers !== undefined ? { pinnedLedgers } : {}),
    };
    lastSerializedSettingsByPlugin.set(plugin, semanticSettingsFingerprint(result));
    /* T-W2-12：登记已落盘基线，同内容保存 0 写盘；sync 周期由 helper 的 eventBus 监听接管。 */
    getSyncSafePersist<HomeSettings>(plugin, SETTINGS_NAME, (value) => writeSettingsPersisted(plugin, value)).markPersisted(result);
    return result;
}

function canonicalSort(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(canonicalSort);
    if (!isPlainObject(value)) return value;
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value).sort()) {
        const entry = value[key];
        if (entry !== undefined) out[key] = canonicalSort(entry);
    }
    return out;
}

/**
 * 规范化设置语义指纹：递归排序键名并剥离 undefined/可选空集合不对称，
 * 避免 loadSettings(...defaults, ...data) 键序差异引发 onDataChanged 误判 changed=true。
 */
export function semanticSettingsFingerprint(settings: HomeSettings | undefined | null): string {
    if (!settings || typeof settings !== "object") return "";
    const normalized = {
        ...settings,
        demoMemberIds: Array.isArray(settings.demoMemberIds) && settings.demoMemberIds.length > 0 ? settings.demoMemberIds : undefined,
        demoRows: isPlainObject(settings.demoRows) && Object.keys(settings.demoRows).length > 0 ? settings.demoRows : undefined,
        targetNotebookId: typeof settings.targetNotebookId === "string" && settings.targetNotebookId ? settings.targetNotebookId : undefined,
        guestPinHash: typeof settings.guestPinHash === "string" && settings.guestPinHash.trim() ? settings.guestPinHash.trim() : undefined,
        dedupeContactBirthdays: typeof settings.dedupeContactBirthdays === "boolean" ? settings.dedupeContactBirthdays : undefined,
    };
    return JSON.stringify(canonicalSort(normalized));
}

export function errText(e: unknown): string {
    if (!e) return "unknown error";
    if (e instanceof Error) return e.message;
    if (typeof e === "string") return e;
    if (typeof e === "object") {
        const obj = e as Record<string, unknown>;
        if (typeof obj.msg === "string" && obj.msg) return obj.msg;
        if (typeof obj.message === "string" && obj.message) return obj.message;
        if (typeof obj.error === "string" && obj.error) return obj.error;
        try {
            return JSON.stringify(e);
        } catch {
            return formatUserKernelError(e);
        }
    }
    return formatUserKernelError(e);
}

const lastSerializedSettingsByPlugin = new WeakMap<object, string>();

async function verifySavedJsonReadback(plugin: Plugin, name: string, expectedJson: string): Promise<void> {
    if (!(plugin as unknown as { app?: unknown })?.app || typeof plugin.loadData !== "function") return;
    const pluginData = (plugin as unknown as { data?: Record<string, unknown> })?.data;
    if (pluginData && typeof pluginData === "object" && Object.prototype.hasOwnProperty.call(pluginData, name)) {
        delete pluginData[name];
    }
    const reread = await plugin.loadData(name);
    let comparable: unknown = reread;
    if (typeof reread === "string") {
        try { comparable = JSON.parse(reread); } catch { /* mismatch handled below */ }
    }
    if (JSON.stringify(comparable) !== expectedJson) {
        throw new Error(`write readback mismatch for ${name}`);
    }
}

/**
 * T-W2-12：settings.json 实际写盘实现（供 lvSyncSafePersist 调用）。
 * 保留原有「失败等待 300ms 重试一次 + 写后回读校验 + 指纹登记 + 备份调度」；
 * begin/endPluginSelfWrite 包裹放在真正落盘时刻（同步中暂存时不触发自写窗口）。
 */
async function writeSettingsPersisted(plugin: Plugin, value: HomeSettings): Promise<void> {
    const snapshot = JSON.parse(JSON.stringify(value)) as HomeSettings;
    const json = JSON.stringify(snapshot);
    const semanticFp = semanticSettingsFingerprint(snapshot);
    // §15：写入失败重试一次（瞬时内核忙/工作区切换等）；仍失败抛带原始信息的错误，由调用方上报
    beginPluginSelfWrite(plugin);
    try {
        try {
            await plugin.saveData(SETTINGS_NAME, snapshot);
            await verifySavedJsonReadback(plugin, SETTINGS_NAME, json);
        } catch (e1) {
            await new Promise((r) => setTimeout(r, 300));
            try {
                await plugin.saveData(SETTINGS_NAME, snapshot);
                await verifySavedJsonReadback(plugin, SETTINGS_NAME, json);
            } catch {
                throw new Error(`settings save failed after retry: ${errText(e1)}`);
            }
        }
        lastSerializedSettingsByPlugin.set(plugin, semanticFp);
        scheduleHomeVaultBackup(plugin);
    } finally {
        endPluginSelfWrite(plugin);
    }
}

export async function saveSettings(plugin: Plugin, settings: HomeSettings): Promise<void> {
    if ((plugin as unknown as { runtime?: { guestModeActive?: boolean } })?.runtime?.guestModeActive) {
        throw new Error("访客只读模式运行中，已拦截写入配置");
    }
    // Capture before queueing: callers often mutate the live settings object
    // immediately after awaiting a panel action.
    const snapshot = JSON.parse(JSON.stringify(settings)) as HomeSettings;
    const semanticFp = semanticSettingsFingerprint(snapshot);
    if (lastSerializedSettingsByPlugin.get(plugin) === semanticFp) return;

    const previous = settingsSaveChains.get(plugin) ?? Promise.resolve();
    const run = previous.then(async () => {
        if (lastSerializedSettingsByPlugin.get(plugin) === semanticFp) return;
        /* T-W2-12：同步中暂存不写盘（返回 deferredBySync），sync-end 后 2500ms 合并写一次；
           写前稳定摘要短路；wrote=false（deferred/same-hash）不触发 readback/自写窗口。 */
        const store = getSyncSafePersist<HomeSettings>(plugin, SETTINGS_NAME, (value) => writeSettingsPersisted(plugin, value));
        const result = await store.save(snapshot);
        if (!result.wrote && result.skippedSameHash) {
            lastSerializedSettingsByPlugin.set(plugin, semanticFp);
        }
    });
    settingsSaveChains.set(plugin, run.catch(() => undefined));
    await run;
}

export interface NormalizedImport {
    settings: HomeSettings;
    /** 未知模块 id（已从 enabledModules 剔除并进报告，不再静默丢弃） */
    droppedModules: string[];
    /** 成员记录修复数（缺 id 补 id、缺名补 ?、非法角色归 other） */
    repairedMembers: number;
}

/**
 * 导入归一化（设置导入/24 组）：在合并前把导入数据校正到合法形状。
 * - enabledModules 只保留已知模块 id（未知 = 版本差/手改 → 剔除并报告）；
 * - members 逐条修复（id/name/role），不给 downstream 留脏形状。
 */
export function normalizeImportedSettings(input: unknown): NormalizedImport {
    const data = isPlainObject(input) ? input : {};
    const defaults = defaultSettings();
    const known = new Set(BUILT_IN_MODULES.map((m) => m.id));
    const rawEnabled: string[] = Array.isArray(data.enabledModules) ? data.enabledModules.filter((x: any) => typeof x === "string") : [];
    const enabled = rawEnabled.filter((id) => known.has(id) && !isModuleRetired(id));
    const droppedModules = [...new Set(rawEnabled.filter((id) => !known.has(id)))];

    let repairedMembers = 0;
    const members = (Array.isArray(data.members) ? data.members : []).flatMap((raw: unknown) => {
        if (!isPlainObject(raw)) return [];
        const fixed = normalizeMember(raw)!;
        if (raw.id !== fixed.id) repairedMembers++;
        if (raw.name !== fixed.name) repairedMembers++;
        if (raw.role !== fixed.role) repairedMembers++;
        return [fixed];
    });

    const settings: HomeSettings = {
        ...defaults,
        ...data,
        enabledModules: enabled,
        members,
        leadOverrides: isPlainObject(data.leadOverrides) ? Object.fromEntries(Object.entries(data.leadOverrides).filter((entry): entry is [string, number] => typeof entry[1] === "number" && Number.isFinite(entry[1]) && entry[1] >= 0)) : defaults.leadOverrides,
        dbRefs: normalizeDbRefs(data.dbRefs, defaults.dbRefs),
        checkinBindings: normalizeCheckinBindings(data.checkinBindings),
        avatar: normalizeAvatarText(data.avatar),
        avatarImage: normalizeAvatarImage(data.avatarImage),
        // 229 波恢复 e2e：导入路径钳制时刻（敌意/手改文件曾可把摘要时刻设为 99 → 摘要永不触发）
        notifyHour: clampHour(data.notifyHour, defaults.notifyHour),
        silentFrom: clampHour(data.silentFrom, defaults.silentFrom),
        silentTo: clampHour(data.silentTo, defaults.silentTo),
        onboarded: typeof data.onboarded === "boolean" ? data.onboarded : defaults.onboarded,
        webhookEnabled: typeof data.webhookEnabled === "boolean" ? data.webhookEnabled : defaults.webhookEnabled,
        webhookUrl: typeof data.webhookUrl === "string" ? data.webhookUrl : defaults.webhookUrl,
        webhookMode: data.webhookMode === "ntfy" ? "ntfy" : "bark",
        budgetLimits: isPlainObject(data.budgetLimits)
            ? Object.fromEntries(Object.entries(data.budgetLimits).filter((entry): entry is [string, number] => typeof entry[1] === "number" && Number.isFinite(entry[1]) && entry[1] > 0))
            : {},
        fuelPresetAmounts: Array.isArray(data.fuelPresetAmounts)
            ? data.fuelPresetAmounts.map(Number).filter((n) => Number.isFinite(n) && n > 0)
            : defaults.fuelPresetAmounts,
        chargePresetAmounts: Array.isArray(data.chargePresetAmounts)
            ? data.chargePresetAmounts.map(Number).filter((n) => Number.isFinite(n) && n > 0)
            : defaults.chargePresetAmounts,
        columnVisibility: isPlainObject(data.columnVisibility)
            ? Object.fromEntries(
                Object.entries(data.columnVisibility).filter(
                    (entry): entry is [string, string[]] => Array.isArray(entry[1]) && entry[1].every((c) => typeof c === "string")
                )
            )
            : {},
        ledgerSort: isPlainObject(data.ledgerSort)
            ? Object.fromEntries(
                Object.entries(data.ledgerSort).filter(
                    (entry): entry is [string, { key: string; asc: boolean }] =>
                        isPlainObject(entry[1]) && typeof (entry[1] as any).key === "string" && typeof (entry[1] as any).asc === "boolean"
                )
            )
            : {},
        guestPinHash: typeof data.guestPinHash === "string" && data.guestPinHash.trim() ? data.guestPinHash.trim() : undefined,
        dedupeContactBirthdays: typeof data.dedupeContactBirthdays === "boolean" ? data.dedupeContactBirthdays : undefined,
        familyAnniversaries: normalizeFamilyAnniversaries(data.familyAnniversaries),
        // 导入旧备份缺该字段时沿用 defaults（新装默认 false）；显式值原样保留。
        aggregateContactAnniversaries: typeof data.aggregateContactAnniversaries === "boolean" ? data.aggregateContactAnniversaries : defaults.aggregateContactAnniversaries,
        anniversaryBridgeEnabled: typeof data.anniversaryBridgeEnabled === "boolean" ? data.anniversaryBridgeEnabled : defaults.anniversaryBridgeEnabled,
        contactLeadStages: normalizeContactLeadStages(data.contactLeadStages),
        contactMuted: normalizeContactMuted(data.contactMuted),
        ...(Array.isArray(data.pinnedLedgers)
            ? { pinnedLedgers: [...new Set(data.pinnedLedgers.filter((id: unknown): id is string => typeof id === "string" && known.has(id) && id !== "members"))] }
            : {}),
    };
    return { settings, droppedModules, repairedMembers };
}

const CHECKIN_METRICS = new Set(["count", "quantity", "duration"]);

/** EC09（D20）：打卡绑定清洗——缺 id/成员/metric 非法剔除；同 itemId+memberId 去重（首见保留） */
export function normalizeCheckinBindings(raw: unknown): CheckinBinding[] {
    if (!Array.isArray(raw)) return [];
    const seen = new Set<string>();
    const out: CheckinBinding[] = [];
    for (const b of raw as Record<string, any>[]) {
        if (!isPlainObject(b)) continue;
        if (typeof b.itemId !== "string" || !b.itemId) continue;
        if (typeof b.memberId !== "string" || !b.memberId) continue;
        if (typeof b.metric !== "string" || !CHECKIN_METRICS.has(b.metric)) continue;
        const key = `${b.itemId}|${b.memberId}`;
        if (seen.has(key)) continue;
        seen.add(key);
        out.push({
            itemId: b.itemId,
            itemName: typeof b.itemName === "string" && b.itemName.trim() ? b.itemName : b.itemId,
            memberId: b.memberId,
            metric: b.metric as CheckinBinding["metric"],
        });
    }
    return out;
}

export function newMember(name: string, role: MemberRole, birthday?: string, lunarBirthday?: boolean): FamilyMember {
    return {
        id: `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
        name,
        role,
        birthday,
        lunarBirthday,
        createdAt: new Date().toISOString(),
    };
}

export function isPlainObject(v: unknown): v is Record<string, unknown> {
    if (typeof v !== "object" || v === null || Array.isArray(v)) return false;
    const prototype = Object.getPrototypeOf(v);
    return prototype === Object.prototype || prototype === null;
}
