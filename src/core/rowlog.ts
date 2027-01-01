/**
 * 行级子记录日志（子记录模型定案 2026-10-04，解锁时间线类待办）。
 * AV 单元格放不了数组 → 时间线类数据（估值快照/位置变更/价格历史/换证链）存
 * plugin data 文件 rowlogs.json（与 settings 同通道，随思源同步），
 * key = `${avId}|${rowId}`，值按日志类型分组。不建新数据库。
 * 纯逻辑无思源依赖，可单测；持久化函数薄封装 load/save。
 */
import type { Plugin } from "siyuan";
import { loadDataSafe } from "./settings";
import { scheduleHomeVaultBackup } from "./vault-trigger";
import { beginPluginSelfWrite, endPluginSelfWrite } from "./self-write-guard";
import { getBlockAttrs, getChildBlocks, hasCustomTransport, setBlockAttrs, sqlAll, updateBlock } from "./siyuan";
import { isHostReadOnlyWriteBlocked } from "./siyuan-transport";

export const ROWLOGS_NAME = "rowlogs.json";
export const ROWLOGS_RETIREMENT_META_NAME = "rowlogs-retirement-meta.json";
export const ROWLOGS_RETIRED_BACKUP_NAME = "rowlogs-retired-backup.json";
export const ROWLOGS_BACKUP_RETENTION_DAYS = 30;

/** 估值快照（assets；date=快照口径日，value=估值，at=录入时刻） */
export interface ValuationEntry {
    date: string;
    value: number;
    at: string;
}

/** 位置变更（assets 物品搬家）/ 转学插班（schooling）：from→to 一条记录 */
export interface MoveEntry {
    date: string;
    from: string;
    to: string;
    at: string;
}

/** 价格历史（shopping 复购比价；同日多条合法——不同渠道/批次价格并存） */
export interface PriceEntry {
    date: string;
    price: number;
    channel: string;
    at: string;
}

/** 行日志集合：按类型分组（估值=口径日覆盖；其余=追加+完全重复去重） */
export interface RowLog {
    valuations?: ValuationEntry[];
    moves?: MoveEntry[];
    prices?: PriceEntry[];
    transfers?: MoveEntry[];
    meters?: MeterEntry[];
    /** 车辆能源流水：加油（升）与充电（kWh），按车辆行隔离。 */
    fuelings?: Record<string, unknown>[];
    chargings?: Record<string, unknown>[];
    /** 车辆保养/维修流水，按车辆行隔离。 */
    maintenance?: Record<string, unknown>[];
    /** 家务完成留痕（310 波）：{ date, memberId?, note?, at } 追加制，用于轮换判定与责任追溯 */
    chexecs?: Record<string, unknown>[];
    /** 生理指标流水（314 波，G5）：血压/血糖/心率读数时间序列 */
    vitals?: Record<string, unknown>[];
    /** 快捷待买与随手便签的时间戳留痕（用于生成带精确 HH:mm 的标准 LifeLog 记录） */
    quickflows?: Record<string, unknown>[];
}

export type RowLogs = Record<string, RowLog>;

export type LogKind = "valuations" | "moves" | "prices" | "transfers" | "meters" | "checks" | "loans" | "deposits" | "fuelings" | "chargings" | "maintenance" | "chexecs" | "vitals" | "quickflows";

export interface MeterEntry {
    date: string;
    reading: number;
    /** 与前一读数的差值；首表或负差（换表/倒转，不猜原因）不记 */
    usage?: number;
    at: string;
}

export function logKey(avId: string, rowId: string): string {
    return `${avId}|${rowId}`;
}

/** 泛型读取：按日期升序 */
export function getEntries<T>(logs: RowLogs, avId: string, rowId: string, kind: LogKind): T[] {
    return [...((logs[logKey(avId, rowId)]?.[kind] as T[]) ?? [])].sort((a, b) =>
        String((a as { date: string }).date).localeCompare(String((b as { date: string }).date)),
    );
}

/** 泛型追加：完全相同的条目（除 at 外）去重；返回新对象 */
export function appendEntry(logs: RowLogs, avId: string, rowId: string, kind: LogKind, entry: Record<string, unknown>): RowLogs {
    const key = logKey(avId, rowId);
    const log = logs[key] ?? {};
    const list = (log[kind] as unknown as Record<string, unknown>[]) ?? [];
    const sig = (e: Record<string, unknown>) => JSON.stringify({ ...e, at: "" });
    if (list.some((e) => sig(e) === sig(entry))) return logs;
    return { ...logs, [key]: { ...log, [kind]: [...list, entry] } };
}

/** 泛型删除：按条目全等（忽略 at）；行下全空时清 key */
export function removeEntry(logs: RowLogs, avId: string, rowId: string, kind: LogKind, entry: Record<string, unknown>): RowLogs {
    const key = logKey(avId, rowId);
    const log = logs[key];
    const list = log?.[kind] as unknown as Record<string, unknown>[] | undefined;
    if (!list) return logs;
    const sig = (e: Record<string, unknown>) => JSON.stringify({ ...e, at: "" });
    const rest = list.filter((e) => sig(e) !== sig(entry));
    const next = { ...logs, [key]: { ...log, [kind]: rest } };
    pruneKeyIfEmpty(next, key);
    return next;
}

/** 某行估值时间线：按日期升序（同日期去重由 append 保证） */
export function getValuations(logs: RowLogs, avId: string, rowId: string): ValuationEntry[] {
    return getEntries<ValuationEntry>(logs, avId, rowId, "valuations");
}

/** 记一笔估值：同日期覆盖（快照语义——口径日只有一个值），其余追加；返回新对象（调用方持有保存） */
export function appendValuation(logs: RowLogs, avId: string, rowId: string, date: string, value: number, at: string): RowLogs {
    if (!date || !Number.isFinite(value)) return logs;
    const key = logKey(avId, rowId);
    const log = logs[key] ?? {};
    const rest = (log.valuations ?? []).filter((v) => v.date !== date);
    return { ...logs, [key]: { ...log, valuations: [...rest, { date, value, at }] } };
}

/** key 下所有类型皆空时删除该 key（防 rowlogs.json 无限膨胀；单类型删空不误伤其他类型） */
function pruneKeyIfEmpty(logs: RowLogs, key: string): void {
    const log = logs[key];
    if (!log) return;
    if (Object.values(log).every((v) => !Array.isArray(v) || v.length === 0)) delete logs[key];
}

/** 删除某口径日的估值；行下全空时清 key */
export function removeValuation(logs: RowLogs, avId: string, rowId: string, date: string): RowLogs {
    const key = logKey(avId, rowId);
    const log = logs[key];
    if (!log?.valuations) return logs;
    const rest = log.valuations.filter((v) => v.date !== date);
    const next = { ...logs, [key]: { ...log, valuations: rest } };
    pruneKeyIfEmpty(next, key);
    return next;
}

/** 抄表读数时间线：按日期升序（16 组/187 波：house 水电煤） */
export function getMeterReadings(logs: RowLogs, avId: string, rowId: string): MeterEntry[] {
    return getEntries<MeterEntry>(logs, avId, rowId, "meters");
}

/** 记一笔抄表：同日期覆盖（口径日一个读数）；用量=与"日期早于本次的最近读数"之差
 * （回填旧读数也按日期序计差）；首表或负差（换表/倒转，不猜原因）不记用量。返回新对象。 */
export function appendMeterReading(logs: RowLogs, avId: string, rowId: string, date: string, reading: number, at: string): RowLogs {
    if (!date || !Number.isFinite(reading)) return logs;
    const key = logKey(avId, rowId);
    const log = logs[key] ?? {};
    const prev = (log.meters ?? [])
        .filter((m) => m.date < date && Number.isFinite(m.reading))
        .sort((a, b) => a.date.localeCompare(b.date))
        .pop();
    const entry: MeterEntry = { date, reading, at };
    if (prev) {
        const usage = reading - prev.reading;
        if (usage >= 0) entry.usage = usage;
    }
    const rest = (log.meters ?? []).filter((m) => m.date !== date);
    return { ...logs, [key]: { ...log, meters: [...rest, entry] } };
}

/** 删除某口径日的抄表；行下全空时清 key（后续读数的用量不重算——诚实保留既有记录） */
export function removeMeterReading(logs: RowLogs, avId: string, rowId: string, date: string): RowLogs {
    const key = logKey(avId, rowId);
    const log = logs[key];
    if (!log?.meters) return logs;
    const rest = log.meters.filter((m) => m.date !== date);
    const next = { ...logs, [key]: { ...log, meters: rest } };
    pruneKeyIfEmpty(next, key);
    return next;
}

/** 行删除后清整行日志（详情抽屉删除路径调用；不存在的 key 安静返回） */
export function removeRowLog(logs: RowLogs, avId: string, rowId: string): RowLogs {
    const key = logKey(avId, rowId);
    if (!(key in logs)) return logs;
    const next = { ...logs };
    delete next[key];
    return next;
}

const finiteNum = (v: unknown): number | undefined => {
    const n = typeof v === "string" && v.trim() !== "" ? Number(v) : v;
    return typeof n === "number" && Number.isFinite(n) ? n : undefined;
};

/** 旧快速流水（v0.5.184 及以前快速记录写入的 `{cost, liters}` / `{systolic, glucose}`）
 * 补齐为抽屉与统计读取的标准字段。只增字段不删原字段，幂等；返回是否有改动。 */
export function upgradeLegacyEntry(kind: LogKind, entry: Record<string, unknown>): boolean {
    if (!entry || typeof entry !== "object") return false;
    if (kind === "fuelings" || kind === "chargings") {
        if (entry.kind !== undefined) return false;
        const quantity = finiteNum(entry.quantity) ?? finiteNum(entry.liters);
        const totalCost = finiteNum(entry.totalCost) ?? finiteNum(entry.cost);
        if (quantity === undefined && totalCost === undefined) return false;
        entry.kind = kind === "fuelings" ? "fuel" : "charging";
        if (quantity !== undefined) entry.quantity = quantity;
        if (totalCost !== undefined) entry.totalCost = totalCost;
        return true;
    }
    if (kind === "vitals") {
        if (entry.type !== undefined) return false;
        const sys = finiteNum(entry.systolic);
        const glucose = finiteNum(entry.glucose);
        if (sys !== undefined) {
            entry.type = "bp";
            entry.val1 = sys;
            const dia = finiteNum(entry.diastolic);
            if (dia !== undefined) entry.val2 = dia;
            return true;
        }
        if (glucose !== undefined) {
            entry.type = "bg";
            entry.val1 = glucose;
            entry.val2 = entry.glucoseTiming === "postprandial" ? 1 : 0;
            return true;
        }
    }
    return false;
}

export function upgradeLegacyRowLogs(logs: RowLogs): RowLogs {
    for (const log of Object.values(logs)) {
        if (!log || typeof log !== "object") continue;
        for (const kind of ["fuelings", "chargings", "vitals"] as const) {
            const list = log[kind];
            if (Array.isArray(list)) for (const entry of list) upgradeLegacyEntry(kind, entry);
        }
    }
    return logs;
}

export interface RowLogsRetirementMeta {
    schemaVersion: 1;
    retiredAt: string;
    retiredModules: string[];
    retiredAvIds: string[];
    backupFile: string;
    backupSha256: string;
    expiresAt: string;
    preservedKeysCount: number;
    skippedZeroKeys?: boolean;
}

export interface RowLogsRetiredBackup {
    schemaVersion: 1;
    createdAt: string;
    expiresAt: string;
    sha256: string;
    rowlogs: RowLogs;
}

function parseIalAttr(ial: string | undefined, name: string): string | undefined {
    if (!ial) return undefined;
    const m = ial.match(new RegExp(`${name}="([^"]*)"`));
    return m ? m[1] : undefined;
}

async function computeSha256(text: string): Promise<string> {
    const { sha256Hex } = await import("./diary-envelope");
    return sha256Hex(text);
}

/** 合并两份 RowLog（primary 优先，按除 at 外的内容指纹去重） */
export function mergeSingleRowLog(primary?: RowLog | null, fallback?: RowLog | null): RowLog | undefined {
    if (!primary && !fallback) return undefined;
    const merged: RowLog = {};
    const kinds = new Set<string>([
        ...Object.keys(fallback ?? {}),
        ...Object.keys(primary ?? {}),
    ]);
    for (const kind of kinds) {
        const pList = Array.isArray((primary as any)?.[kind]) ? ((primary as any)[kind] as Record<string, unknown>[]) : [];
        const fList = Array.isArray((fallback as any)?.[kind]) ? ((fallback as any)[kind] as Record<string, unknown>[]) : [];
        if (pList.length === 0 && fList.length === 0) continue;
        const out: Record<string, unknown>[] = [];
        const seen = new Set<string>();
        const sig = (e: Record<string, unknown>) => JSON.stringify({ ...e, at: "" });
        for (const item of [...pList, ...fList]) {
            if (!item || typeof item !== "object") continue;
            const s = sig(item);
            if (seen.has(s)) continue;
            seen.add(s);
            out.push(item);
        }
        if (out.length > 0) {
            (merged as any)[kind] = out;
        }
    }
    return Object.keys(merged).length > 0 ? merged : undefined;
}

export class RowLogEntitySyncError extends Error {
    readonly failures: Array<{ key: string; docId: string; message: string }>;
    readonly failedKeys: string[];

    constructor(failures: Array<{ key: string; docId: string; message: string }>) {
        super(
            `[ROWLOG-ENTITY-SYNC-FAILED] 实体文档流水写入失败，已保留 rowlogs.json 副本并可重试：${
                failures.map((f) => `${f.key}(${f.docId}): ${f.message}`).join("; ")
            }`,
        );
        this.name = "RowLogEntitySyncError";
        this.failures = failures;
        this.failedKeys = failures.map((f) => f.key);
    }
}

export async function readRowLogFromEntityDoc(docId: string, options: { strict?: boolean } = {}): Promise<RowLog | null> {
    if (!docId) return null;
    try {
        const attrs = await getBlockAttrs(docId).catch((err) => {
            if (options.strict) throw err;
            return null;
        });
        const { decodeEntityRowLogAttr } = await import("./entity-doc-binding");
        const decoded = decodeEntityRowLogAttr(attrs?.["custom-lv-rowlogs"]);
        if (!decoded) return null;
        upgradeLegacyRowLogs({ single: decoded });
        return decoded;
    } catch (err) {
        if (options.strict) throw err;
        return null;
    }
}

export async function writeRowLogToEntityDoc(docId: string, log: RowLog): Promise<boolean> {
    if (!docId) return false;
    const {
        ENTITY_DOC_ATTR_ROWLOGS,
        buildEntityRowLogsSectionMarkdown,
        encodeEntityRowLogAttr,
    } = await import("./entity-doc-binding");
    const encoded = encodeEntityRowLogAttr(log ?? {});
    await setBlockAttrs(docId, { [ENTITY_DOC_ATTR_ROWLOGS]: encoded }, { retries: 1 });
    try {
        const children = await getChildBlocks(docId, { retries: 0 }).catch(() => null);
        if (Array.isArray(children)) {
            const rowLogBlock = children.find((c) => {
                const ial = String(c?.ial ?? "");
                return ial.includes('custom-lv-zone="rowlogs"');
            });
            if (rowLogBlock?.id) {
                const body = buildEntityRowLogsSectionMarkdown(log);
                const wrapped = `{{{row\n${body}\n}}}\n{: id="${rowLogBlock.id}" custom-lv-zone="rowlogs"}`;
                await updateBlock(rowLogBlock.id, wrapped, { retries: 0 });
            }
        }
    } catch (err) {
        if (isHostReadOnlyWriteBlocked(err)) throw err;
        /* soft markdown projection sync */
    }
    return true;
}

async function resolveBoundEntityDocsMap(plugin: unknown): Promise<Map<string, string>> {
    const map = new Map<string, string>();
    const p = plugin as { settings?: { members?: Array<{ avItemId?: string; entityDocId?: string }>; dbRefs?: Record<string, { avId?: string }> } } | undefined;
    const membersAvId = p?.settings?.dbRefs?.members?.avId;
    if (membersAvId && Array.isArray(p?.settings?.members)) {
        for (const m of p.settings.members) {
            if (m?.avItemId && m?.entityDocId) {
                map.set(logKey(membersAvId, m.avItemId), m.entityDocId);
            }
        }
    }
    if (!hasCustomTransport() && !(plugin as { app?: unknown })?.app) {
        return map;
    }
    try {
        const rows = await sqlAll<{ id: string; ial?: string }>(
            `SELECT id, ial FROM blocks WHERE type='d' AND instr(ial, 'custom-lv-source="siyuan-home"') > 0 AND instr(ial, 'custom-lv-entity-id=') > 0`,
            { retries: 0 },
        );
        if (Array.isArray(rows)) {
            for (const r of rows) {
                if (!r?.id) continue;
                const avId = parseIalAttr(r.ial, "custom-lv-av-id");
                const entityId = parseIalAttr(r.ial, "custom-lv-entity-id");
                if (avId && entityId) {
                    map.set(logKey(avId, entityId), r.id);
                }
            }
        }
    } catch {
        /* fallback when SQL is unavailable in unit mocks */
    }
    return map;
}

async function loadLegacyRowLogsFile(plugin: Plugin): Promise<RowLogs> {
    const { data, corrupted } = await loadDataSafe(plugin, ROWLOGS_NAME);
    if (corrupted || !data || typeof data !== "object" || Array.isArray(data)) return {};
    return upgradeLegacyRowLogs(data as RowLogs);
}

export async function loadRowLogsRetirementMeta(plugin: Plugin): Promise<RowLogsRetirementMeta | null> {
    if (typeof (plugin as any)?.loadData !== "function") return null;
    try {
        const { data, corrupted } = await loadDataSafe(plugin, ROWLOGS_RETIREMENT_META_NAME);
        if (corrupted || !data || typeof data !== "object" || Array.isArray(data)) return null;
        return data as RowLogsRetirementMeta;
    } catch {
        return null;
    }
}

/** 载入全量行日志：已绑定实体行优先从实体 .sy 文档受控区读取，并双读兼容旧 rowlogs.json */
export async function loadRowLogs(plugin: Plugin): Promise<RowLogs> {
    const legacy = await loadLegacyRowLogsFile(plugin);
    if (!hasCustomTransport() && !(plugin as unknown as { app?: unknown })?.app) {
        return legacy;
    }
    try {
        const rows = await sqlAll<{ id: string; ial?: string }>(
            `SELECT id, ial FROM blocks WHERE type='d' AND instr(ial, 'custom-lv-source="siyuan-home"') > 0 AND instr(ial, 'custom-lv-rowlogs=') > 0`,
            { retries: 0 },
        );
        if (!Array.isArray(rows) || rows.length === 0) return legacy;
        const { decodeEntityRowLogAttr } = await import("./entity-doc-binding");
        const out: RowLogs = { ...legacy };
        for (const r of rows) {
            if (!r?.id) continue;
            const avId = parseIalAttr(r.ial, "custom-lv-av-id");
            const entityId = parseIalAttr(r.ial, "custom-lv-entity-id");
            if (!avId || !entityId) continue;
            let docLog = decodeEntityRowLogAttr(parseIalAttr(r.ial, "custom-lv-rowlogs"));
            if (!docLog) {
                try {
                    docLog = await readRowLogFromEntityDoc(r.id, { strict: true });
                } catch (err) {
                    // 区分“无 rowlog”与“读取失败”：失败时保留 rowlogs.json 旧副本并告警
                    console.warn(`[LvHome] rowlog entity read failed (doc=${r.id}); keeping rowlogs.json fallback`, err);
                    continue;
                }
            }
            if (!docLog) continue;
            upgradeLegacyRowLogs({ single: docLog });
            const key = logKey(avId, entityId);
            const merged = mergeSingleRowLog(docLog, out[key]);
            if (merged) out[key] = merged;
        }
        return out;
    } catch {
        return legacy;
    }
}

/** 严格 Fail-Closed 读取全量行日志（供回滚/删前快照等关键事务使用；损坏或内核查询异常直接抛错） */
export async function loadRowLogsStrict(plugin: Plugin): Promise<RowLogs> {
    const { data, corrupted, reason } = await loadDataSafe(plugin, ROWLOGS_NAME);
    if (corrupted) {
        throw new Error(`[ROWLOG-READ-FAILED] 读取 ${ROWLOGS_NAME} 失败或文件损坏：${reason || "corrupted"}`);
    }
    const legacy: RowLogs = (data && typeof data === "object" && !Array.isArray(data))
        ? upgradeLegacyRowLogs(data as RowLogs)
        : {};
    if (!hasCustomTransport() && !(plugin as unknown as { app?: unknown })?.app) {
        return legacy;
    }
    const rows = await sqlAll<{ id: string; ial?: string }>(
        `SELECT id, ial FROM blocks WHERE type='d' AND instr(ial, 'custom-lv-source="siyuan-home"') > 0 AND instr(ial, 'custom-lv-rowlogs=') > 0`,
        { retries: 0 },
    );
    if (!Array.isArray(rows)) {
        throw new Error("[ROWLOG-READ-FAILED] 查询实体文档流水返回非数组结构");
    }
    if (rows.length === 0) return legacy;
    const { decodeEntityRowLogAttr } = await import("./entity-doc-binding");
    const out: RowLogs = { ...legacy };
    for (const r of rows) {
        if (!r?.id) continue;
        const avId = parseIalAttr(r.ial, "custom-lv-av-id");
        const entityId = parseIalAttr(r.ial, "custom-lv-entity-id");
        if (!avId || !entityId) continue;
        let docLog = decodeEntityRowLogAttr(parseIalAttr(r.ial, "custom-lv-rowlogs"));
        if (!docLog) {
            docLog = await readRowLogFromEntityDoc(r.id);
        }
        if (!docLog) {
            throw new Error(`[ROWLOG-READ-FAILED] 实体文档 (${r.id}) 的流水属性解码失败`);
        }
        upgradeLegacyRowLogs({ single: docLog });
        const key = logKey(avId, entityId);
        const merged = mergeSingleRowLog(docLog, out[key]);
        if (merged) out[key] = merged;
    }
    return out;
}

/** 单实体优先双读：优先从指定实体 .sy 文档读取，兼容回退 rowlogs.json */
export async function loadEntityRowLog(
    plugin: Plugin,
    avId: string,
    rowId: string,
    docId?: string,
): Promise<RowLog | undefined> {
    const legacyAll = await loadLegacyRowLogsFile(plugin);
    const legacyLog = legacyAll[logKey(avId, rowId)];
    let resolvedDocId = docId;
    if (!resolvedDocId && (hasCustomTransport() || (plugin as unknown as { app?: unknown })?.app)) {
        const { findBoundEntityDocByEntityId } = await import("./entity-doc-binding");
        resolvedDocId = (await findBoundEntityDocByEntityId(rowId)) ?? undefined;
    }
    if (!resolvedDocId) return legacyLog;
    const docLog = await readRowLogFromEntityDoc(resolvedDocId);
    return mergeSingleRowLog(docLog, legacyLog);
}

export type RowLogSyncHook = (plugin: Plugin, next: RowLogs, previous?: RowLogs) => Promise<void> | void;
export type RowLogSyncLoader = () => Promise<unknown>;

let rowLogSyncHook: RowLogSyncHook | null = null;
let rowLogSyncLoader: RowLogSyncLoader | null = null;

export function setRowLogSyncHook(hook: RowLogSyncHook | null): void {
    rowLogSyncHook = hook;
}

export function setRowLogSyncLoader(loader: RowLogSyncLoader | null): void {
    rowLogSyncLoader = loader;
}

export async function ensureRowLogSyncHook(): Promise<RowLogSyncHook | null> {
    if (rowLogSyncHook) return rowLogSyncHook;
    if (rowLogSyncLoader) {
        try {
            await rowLogSyncLoader();
        } catch (e) {
            console.warn("[LvHome] rowlog sync loader failed:", e);
        }
    }
    return rowLogSyncHook;
}

async function saveRowLogsVerified(plugin: Plugin, snapshot: RowLogs): Promise<void> {
    beginPluginSelfWrite(plugin);
    try {
        await plugin.saveData(ROWLOGS_NAME, snapshot);
        if ((plugin as unknown as { app?: unknown })?.app && typeof plugin.loadData === "function") {
            const pluginData = (plugin as unknown as { data?: Record<string, unknown> })?.data;
            if (pluginData && typeof pluginData === "object" && Object.prototype.hasOwnProperty.call(pluginData, ROWLOGS_NAME)) {
                delete pluginData[ROWLOGS_NAME];
            }
            const reread = await plugin.loadData(ROWLOGS_NAME);
            let comparable: unknown = reread;
            if (typeof reread === "string") {
                try { comparable = JSON.parse(reread); } catch { /* handled below */ }
            }
            if (JSON.stringify(comparable) !== JSON.stringify(snapshot)) {
                throw new Error(`write readback mismatch for ${ROWLOGS_NAME}`);
            }
        }
    } finally {
        endPluginSelfWrite(plugin);
    }
}

async function persistLogsAcrossTargets(
    plugin: Plugin,
    snapshot: RowLogs,
    previous?: RowLogs,
): Promise<void> {
    const boundDocs = await resolveBoundEntityDocsMap(plugin);
    const retirementMeta = await loadRowLogsRetirementMeta(plugin);
    const retiredAvIds = new Set(retirementMeta?.retiredAvIds ?? []);
    const legacyBefore = await loadLegacyRowLogsFile(plugin);

    const changedKeys = new Set<string>();
    for (const k of Object.keys(snapshot)) {
        if (!previous || JSON.stringify(previous[k] ?? null) !== JSON.stringify(snapshot[k] ?? null)) {
            changedKeys.add(k);
        }
    }
    if (previous) {
        for (const k of Object.keys(previous)) {
            if (!(k in snapshot)) changedKeys.add(k);
        }
    }

    // 已退役模块的键仍残留在 rowlogs.json 中，说明上一次实体文档写入失败并已降级双写；
    // 本次持久化自动把它们作为待重试队列重新同步到实体文档。
    const writeKeys = new Set<string>(changedKeys);
    for (const key of Object.keys(legacyBefore)) {
        const avId = key.split("|")[0];
        if (boundDocs.has(key) && retiredAvIds.has(avId) && key in snapshot) {
            writeKeys.add(key);
        }
    }

    const failures: Array<{ key: string; docId: string; message: string }> = [];
    const failedEntityKeys = new Set<string>();
    for (const key of writeKeys) {
        const docId = boundDocs.get(key);
        if (!docId) continue;
        try {
            const ok = await writeRowLogToEntityDoc(docId, snapshot[key] ?? {});
            if (!ok) throw new Error("entity rowlog write returned false");
        } catch (err) {
            failedEntityKeys.add(key);
            const message = err instanceof Error ? err.message : String(err);
            failures.push({ key, docId, message });
            console.warn(
                `[LvHome] rowlog entity doc write failed; keeping rowlogs.json fallback (key=${key}, doc=${docId}):`,
                err,
            );
        }
    }

    // 若某个 ready 模块已正式退役 rowlogs.json，则其已绑定实体的日志不再重复写回 rowlogs.json，
    // 未绑定行及任何非空 skeleton/planned 台账的流水严格保留在 rowlogs.json。
    // 实体写入失败的键不得剔除，降级保留在 rowlogs.json 中等待重试/重启恢复。
    const fileSnapshot: RowLogs = {};
    for (const [key, val] of Object.entries(snapshot)) {
        const avId = key.split("|")[0];
        if (boundDocs.has(key) && retiredAvIds.has(avId) && !failedEntityKeys.has(key)) {
            continue;
        }
        fileSnapshot[key] = val;
    }
    await saveRowLogsVerified(plugin, fileSnapshot);
    if (failures.length > 0) {
        throw new RowLogEntitySyncError(failures);
    }
}

export async function saveRowLogs(plugin: Plugin, logs: RowLogs): Promise<void> {
    if ((plugin as any)?.runtime?.guestModeActive) {
        throw new Error("Guest mode is read-only");
    }
    // Row-log editors are independent dialogs and can finish concurrently.
    // Serialize snapshots per plugin so a slow delete cannot overwrite a
    // newer append.  Clone before queueing because callers commonly keep
    // mutating their local object after awaiting a refresh.
    const snapshot = JSON.parse(JSON.stringify(logs)) as RowLogs;
    await enqueueRowLogWrite(plugin, async () => {
        await persistLogsAcrossTargets(plugin, snapshot);
        scheduleHomeVaultBackup(plugin);
        if ((plugin as any)?.app && (plugin as any)?.settings?.dbRefs) {
            const hook = await ensureRowLogSyncHook();
            if (hook) {
                try {
                    await hook(plugin, snapshot);
                } catch { /* soft */ }
            }
        }
    });
}

const rowLogSaveChains = new WeakMap<object, Promise<unknown>>();

function enqueueRowLogWrite<T>(plugin: Plugin, action: () => Promise<T>): Promise<T> {
    const previous = rowLogSaveChains.get(plugin) ?? Promise.resolve();
    const run = previous.then(action);
    rowLogSaveChains.set(plugin, run.catch(() => undefined));
    return run;
}

function countRowLogEntries(log?: RowLog): number {
    if (!log) return 0;
    let sum = 0;
    for (const v of Object.values(log)) {
        if (Array.isArray(v)) sum += v.length;
    }
    return sum;
}

export function countTotalLogEntries(logs: RowLogs): number {
    let sum = 0;
    for (const log of Object.values(logs)) {
        sum += countRowLogEntries(log);
    }
    return sum;
}

/** Atomic in-process read/modify/write for child logs. The current snapshot is
 * read only after earlier mutations have committed, so concurrent dialogs do
 * not overwrite each other's append/delete changes. */
export function updateRowLogs(plugin: Plugin, update: (current: RowLogs) => RowLogs): Promise<RowLogs> {
    if ((plugin as any)?.runtime?.guestModeActive) {
        return Promise.reject(new Error("Guest mode is read-only"));
    }
    return enqueueRowLogWrite(plugin, async () => {
        const current = await loadRowLogs(plugin);
        const next = update(current);
        const snapshot = JSON.parse(JSON.stringify(next)) as RowLogs;
        await persistLogsAcrossTargets(plugin, snapshot, current);
        scheduleHomeVaultBackup(plugin);
        if ((plugin as any)?.app && (plugin as any)?.settings?.dbRefs) {
            const hook = await ensureRowLogSyncHook();
            if (hook) {
                try {
                    await hook(plugin, snapshot, current);
                } catch { /* soft */ }
            }
        }
        return snapshot;
    });
}

/**
 * 在全部 ready 核心台账完成绑定迁移后安全退役 rowlogs.json 中对应条目：
 * 1) 写前生成 30 天 SHA-256 校验备份并回读验真（失败严格中止）；
 * 2) 仅剥离已完成迁移的 ready 台账流水键，**严格保留任何非空 skeleton/planned 台账流水与未迁移条目**。
 */
export async function retireLegacyRowLogs(
    plugin: Plugin,
    options: {
        retiredModules: string[];
        retiredAvIds: string[];
        onlyKeys?: Set<string>;
        migratedKeys?: Set<string>;
        now?: number;
    },
): Promise<RowLogsRetirementMeta> {
    if ((plugin as any)?.runtime?.guestModeActive) {
        throw new Error("Guest mode is read-only");
    }
    const nowMs = options.now ?? Date.now();
    const targetKeys = options.onlyKeys ?? options.migratedKeys;
    const legacy = await loadLegacyRowLogsFile(plugin);
    // Fail-closed 零键守卫：onlyKeys 缺失或为空集时绝不按 avId 整库清键，直接安全 no-op 返回
    if (!targetKeys || targetKeys.size === 0) {
        return {
            schemaVersion: 1,
            retiredAt: new Date(nowMs).toISOString(),
            retiredModules: [],
            retiredAvIds: [],
            backupFile: "",
            backupSha256: "",
            expiresAt: new Date(nowMs).toISOString(),
            preservedKeysCount: Object.keys(legacy).length,
            skippedZeroKeys: true,
        };
    }

    const createdAt = new Date(nowMs).toISOString();
    const expiresAt = new Date(nowMs + ROWLOGS_BACKUP_RETENTION_DAYS * 86400 * 1000).toISOString();
    const canonicalPayload = JSON.stringify(legacy);
    const sha256 = await computeSha256(canonicalPayload);
    const backup: RowLogsRetiredBackup = {
        schemaVersion: 1,
        createdAt,
        expiresAt,
        sha256,
        rowlogs: legacy,
    };

    beginPluginSelfWrite(plugin);
    try {
        await plugin.saveData(ROWLOGS_RETIRED_BACKUP_NAME, backup);
    } finally {
        endPluginSelfWrite(plugin);
    }
    const pluginData = (plugin as unknown as { data?: Record<string, unknown> })?.data;
    if (pluginData && typeof pluginData === "object" && Object.prototype.hasOwnProperty.call(pluginData, ROWLOGS_RETIRED_BACKUP_NAME)) {
        delete pluginData[ROWLOGS_RETIRED_BACKUP_NAME];
    }
    const readback = await plugin.loadData(ROWLOGS_RETIRED_BACKUP_NAME);
    const parsedReadback = typeof readback === "string"
        ? (() => { try { return JSON.parse(readback); } catch { return null; } })()
        : readback;
    const readbackPayloadValid = Boolean(
        parsedReadback &&
        typeof parsedReadback === "object" &&
        parsedReadback.rowlogs &&
        typeof parsedReadback.rowlogs === "object" &&
        !Array.isArray(parsedReadback.rowlogs),
    );
    const readbackPayloadSha = readbackPayloadValid
        ? await computeSha256(JSON.stringify(parsedReadback.rowlogs))
        : "";
    if (!parsedReadback || parsedReadback.sha256 !== sha256 || !readbackPayloadValid || readbackPayloadSha !== sha256) {
        throw new Error("[ROWLOG-RETIRE-BACKUP-FAILED] 备份写后回读载荷或 SHA-256 校验失败，已 Fail-Closed 中止退役 rowlogs.json");
    }

    const retiredAvSet = new Set(options.retiredAvIds.filter(Boolean));
    const remaining: RowLogs = {};
    for (const [key, val] of Object.entries(legacy)) {
        const avId = key.split("|")[0];
        const isTargeted = retiredAvSet.has(avId) && targetKeys.has(key);
        if (!isTargeted) {
            remaining[key] = val;
        }
    }

    await saveRowLogsVerified(plugin, remaining);
    const meta: RowLogsRetirementMeta = {
        schemaVersion: 1,
        retiredAt: createdAt,
        retiredModules: [...options.retiredModules],
        retiredAvIds: [...retiredAvSet],
        backupFile: ROWLOGS_RETIRED_BACKUP_NAME,
        backupSha256: sha256,
        expiresAt,
        preservedKeysCount: Object.keys(remaining).length,
    };
    beginPluginSelfWrite(plugin);
    try {
        await plugin.saveData(ROWLOGS_RETIREMENT_META_NAME, meta);
    } finally {
        endPluginSelfWrite(plugin);
    }
    return meta;
}

export async function restoreRetiredRowLogsFromBackup(
    plugin: Plugin,
    now = Date.now(),
): Promise<{ restoredKeysCount: number }> {
    if ((plugin as any)?.runtime?.guestModeActive) {
        throw new Error("Guest mode is read-only");
    }
    const { data, corrupted } = await loadDataSafe(plugin, ROWLOGS_RETIRED_BACKUP_NAME);
    if (corrupted || !data || typeof data !== "object") {
        throw new Error("[ROWLOG-RESTORE-FAIL-CLOSED] 未找到有效的 rowlogs 退役备份");
    }
    const backup = data as RowLogsRetiredBackup;
    if (!backup.expiresAt || now > Date.parse(backup.expiresAt)) {
        throw new Error("[ROWLOG-RESTORE-FAIL-CLOSED] rowlogs 备份已超过 30 天保留期");
    }
    const actualSha = await computeSha256(JSON.stringify(backup.rowlogs ?? {}));
    if (!backup.sha256 || actualSha !== backup.sha256) {
        throw new Error("[ROWLOG-RESTORE-FAIL-CLOSED] rowlogs 备份 SHA-256 校验不匹配，拒绝回滚");
    }
    const current = await loadLegacyRowLogsFile(plugin);
    const merged: RowLogs = { ...backup.rowlogs, ...current };
    await saveRowLogsVerified(plugin, merged);
    return { restoredKeysCount: Object.keys(merged).length };
}
