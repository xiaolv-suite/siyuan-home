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

export const ROWLOGS_NAME = "rowlogs.json";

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

/** 载入 rowlogs.json（坏文件容错同 settings：备份标记 + 回退空） */
export async function loadRowLogs(plugin: Plugin): Promise<RowLogs> {
    const { data, corrupted } = await loadDataSafe(plugin, ROWLOGS_NAME);
    if (corrupted || !data || typeof data !== "object" || Array.isArray(data)) return {};
    return upgradeLegacyRowLogs(data as RowLogs);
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
        await saveRowLogsVerified(plugin, snapshot);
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
        await saveRowLogsVerified(plugin, snapshot);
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
