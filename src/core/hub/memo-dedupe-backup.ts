/**
 * 备忘合并快照（memo-dedupe-backup，topic#101 安全网）：
 *
 * 加载侧合并重复备忘是**不可逆**动作——把同标题 + 同日期 + 同周期语义的多条未办结备忘
 * 物理删除，只留一条，并把延后/计划日/置顶/推迟次数迁移到保留项。用户若认为合并错了，
 * 没有快照就再也拿不回来。
 *
 * 约定（Fail-Closed）：
 * - 真正删除之前，先把「被删记录原文 + 保留项 id + 迁移的运行态」写成一次性快照；
 * - 快照写入失败（或写后回读校验失败）→ **不执行删除**，宁可不合并；
 * - 快照是独立存储槽 `memo-dedupe-backup.json`（不塞进 hub-runtime.json，避免污染运行态指纹）；
 * - 只保留最近一次合并批次：下一次合并覆盖它，恢复成功后可清空。
 */
import { formatUserKernelError } from "@/core/siyuan-transport";
import type { Plugin } from "siyuan";
import type { MemoDedupeEntry } from "./dedupe";
import { beginPluginSelfWrite, endPluginSelfWrite } from "../self-write-guard";

export const MEMO_DEDUPE_BACKUP_NAME = "memo-dedupe-backup.json";
export const MEMO_DEDUPE_BACKUP_VERSION = 1;

export interface MemoDedupeBackupFile {
    version: number;
    createdAt: string;
    /** 同一批合并的标识（恢复时按批提示用） */
    batchId: string;
    /** 本次合并删除的记录（含保留项与迁移的运行态） */
    entries: MemoDedupeEntry[];
}

const errText = (e: unknown): string => (formatUserKernelError(e));

/** 校验快照载荷：版本 + 结构 + 每条记录的必备字段，任何一项不合格都视为不可恢复。 */
export function isValidMemoDedupeBackup(value: unknown): value is MemoDedupeBackupFile {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const file = value as MemoDedupeBackupFile;
    if (file.version !== MEMO_DEDUPE_BACKUP_VERSION) return false;
    if (typeof file.createdAt !== "string" || !file.createdAt) return false;
    if (typeof file.batchId !== "string") return false;
    if (!Array.isArray(file.entries)) return false;
    return file.entries.every((entry) => {
        if (!entry || typeof entry !== "object") return false;
        const deleted = (entry as MemoDedupeEntry).deleted;
        if (!deleted || typeof deleted !== "object") return false;
        if (typeof deleted.id !== "string" || !deleted.id) return false;
        if (typeof deleted.title !== "string" || typeof deleted.dueDate !== "string" || typeof deleted.createdAt !== "string") return false;
        return typeof (entry as MemoDedupeEntry).survivorId === "string";
    });
}

export function buildMemoDedupeBackup(
    entries: MemoDedupeEntry[],
    now: Date = new Date(),
    batchId?: string,
): MemoDedupeBackupFile {
    const createdAt = now.toISOString();
    return {
        version: MEMO_DEDUPE_BACKUP_VERSION,
        createdAt,
        batchId: batchId ?? `dedupe-${createdAt}`,
        // 深拷贝：快照不能被后续运行态迁移改写
        entries: JSON.parse(JSON.stringify(entries)) as MemoDedupeEntry[],
    };
}

/**
 * 写入合并快照（写后回读校验，任一环节失败都抛错 → 调用方必须放弃删除）。
 */
export async function writeMemoDedupeBackup(
    plugin: Plugin,
    entries: MemoDedupeEntry[],
    options: { now?: Date; batchId?: string } = {},
): Promise<MemoDedupeBackupFile> {
    if (!Array.isArray(entries) || entries.length === 0) {
        throw new Error("[MEMO-DEDUPE-BACKUP-FAILED] 快照载荷为空，拒绝执行合并");
    }
    const payload = buildMemoDedupeBackup(entries, options.now, options.batchId);
    const expected = JSON.stringify(payload);
    beginPluginSelfWrite(plugin);
    try {
        await plugin.saveData(MEMO_DEDUPE_BACKUP_NAME, payload);
    } catch (e) {
        throw new Error(`[MEMO-DEDUPE-BACKUP-FAILED] 快照写入失败：${errText(e)}`);
    } finally {
        endPluginSelfWrite(plugin);
    }
    // SiYuan 宿主会缓存最近一次 saveData 的内存副本，回读前先清掉，避免校验到刚写进内存的同一对象。
    const pluginData = (plugin as unknown as { data?: Record<string, unknown> })?.data;
    if (pluginData && typeof pluginData === "object" && Object.prototype.hasOwnProperty.call(pluginData, MEMO_DEDUPE_BACKUP_NAME)) {
        delete pluginData[MEMO_DEDUPE_BACKUP_NAME];
    }
    let readback: unknown;
    try {
        readback = await plugin.loadData(MEMO_DEDUPE_BACKUP_NAME);
    } catch (e) {
        throw new Error(`[MEMO-DEDUPE-BACKUP-FAILED] 快照回读失败：${errText(e)}`);
    }
    const parsed = typeof readback === "string" ? safeParse(readback) : readback;
    if (!isValidMemoDedupeBackup(parsed) || JSON.stringify(parsed) !== expected) {
        throw new Error("[MEMO-DEDUPE-BACKUP-FAILED] 快照写后回读校验失败，已放弃本次合并");
    }
    return payload;
}

/** 读快照：没有快照返回 undefined；有但坏了抛错（绝不返回半份数据）。 */
export async function readMemoDedupeBackup(plugin: Plugin): Promise<MemoDedupeBackupFile | undefined> {
    let raw: unknown;
    try {
        raw = await plugin.loadData(MEMO_DEDUPE_BACKUP_NAME);
    } catch (e) {
        throw new Error(`[MEMO-DEDUPE-BACKUP-CORRUPT] 快照读取失败：${errText(e)}`);
    }
    if (raw === null || raw === undefined) return undefined;
    // 空字符串视为“没有快照”（宿主清空槽位时的兼容返回）；非空字符串解析失败 = JSON 损坏，必须报错。
    if (typeof raw === "string" && raw.trim() === "") return undefined;
    const parsed = typeof raw === "string" ? safeParse(raw) : raw;
    if (parsed === null || parsed === undefined) {
        // JSON 字面量 "null" 等价于清空槽位；其余无法解析的非空文本才是损坏。
        if (typeof raw === "string" && raw.trim() !== "" && raw.trim() !== "null") {
            throw new Error("[MEMO-DEDUPE-BACKUP-CORRUPT] 快照不是合法 JSON，已停止恢复以免写坏运行态");
        }
        return undefined;
    }
    if (!isValidMemoDedupeBackup(parsed)) {
        throw new Error("[MEMO-DEDUPE-BACKUP-CORRUPT] 快照格式不合法，已停止恢复以免写坏运行态");
    }
    return parsed;
}

/** 恢复失败归因：区分损坏快照 / 没有快照 / 其他真实错误，供设置面板给出不同回执。 */
export function classifyMemoDedupeRestoreError(error: unknown): "corrupt" | "empty" | "failed" {
    const message = error instanceof Error ? error.message : String(error ?? "");
    if (message.includes("[MEMO-DEDUPE-BACKUP-CORRUPT]")) return "corrupt";
    if (message.includes("没有可恢复")) return "empty";
    return "failed";
}

/** 清空快照（恢复成功或用户主动放弃）。清不掉不抛错：快照残留只是多一份备份。 */
export async function clearMemoDedupeBackup(plugin: Plugin): Promise<boolean> {
    beginPluginSelfWrite(plugin);
    try {
        await plugin.saveData(MEMO_DEDUPE_BACKUP_NAME, null);
    } catch {
        return false;
    } finally {
        endPluginSelfWrite(plugin);
    }
    const pluginData = (plugin as unknown as { data?: Record<string, unknown> })?.data;
    if (pluginData && typeof pluginData === "object" && Object.prototype.hasOwnProperty.call(pluginData, MEMO_DEDUPE_BACKUP_NAME)) {
        delete pluginData[MEMO_DEDUPE_BACKUP_NAME];
    }
    return true;
}

function safeParse(text: string): unknown {
    try {
        return JSON.parse(text);
    } catch {
        return null;
    }
}
