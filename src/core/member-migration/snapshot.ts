/**
 * 成员 AV 无损迁移 · S2 EN-03 双保险快照（Fail-Closed）。
 *
 * 备份范围：
 *   - /data/storage/petal/siyuan-home/**（settings / hub-runtime / rowlogs / 事件分片 / 日记信封…）
 *   - 涉及迁移的 /data/storage/av/<avId>.json 原件
 * 生成 SHA-256 清单并回读验证；任一文件读取/写入/校验失败立即抛错，调用方 0 修改。
 */
import { sha256Hex } from "@/core/diary-envelope";

export const MIGRATION_BACKUP_ROOT = "/data/storage/petal/siyuan-home-migrations";
export const MIGRATION_BACKUP_SCHEMA_VERSION = 1;

export interface MigrationSnapshotFile {
    path: string;
    sha256: string;
    bytes: number;
    content: string;
}

export interface MigrationSnapshot {
    schemaVersion: 1;
    migrationId: string;
    createdAt: string;
    storageRoot: string;
    files: MigrationSnapshotFile[];
    avFiles: MigrationSnapshotFile[];
    totalBytes: number;
    manifestSha256: string;
}

export interface SnapshotIo {
    listDir(path: string): Promise<Array<{ name: string; isDir?: boolean }>>;
    readFile(path: string): Promise<string>;
    writeFile(path: string, content: string): Promise<void>;
}

export interface CreateSnapshotOptions {
    migrationId: string;
    avIds: string[];
    storageRoot: string;
    io: SnapshotIo;
    now?: number;
    /** 需要排除的文件（迁移自身日志/备份，避免递归） */
    excludePaths?: string[];
}

const MAX_FILES = 5000;
const MAX_DEPTH = 6;

function canonicalManifest(files: MigrationSnapshotFile[], avFiles: MigrationSnapshotFile[]): string {
    return JSON.stringify({
        files: files.map((f) => ({ path: f.path, sha256: f.sha256, bytes: f.bytes })),
        avFiles: avFiles.map((f) => ({ path: f.path, sha256: f.sha256, bytes: f.bytes })),
    });
}

export function migrationSnapshotSha(snapshot: Pick<MigrationSnapshot, "files" | "avFiles">): string {
    return sha256Hex(canonicalManifest(snapshot.files ?? [], snapshot.avFiles ?? []));
}

async function listFilesRecursive(
    io: SnapshotIo,
    root: string,
    excludes: Set<string>,
    warnings: string[],
): Promise<string[]> {
    const out: string[] = [];
    const walk = async (dir: string, depth: number) => {
        if (depth > MAX_DEPTH) {
            warnings.push(`目录层级超过 ${MAX_DEPTH} 层，已停止递归：${dir}`);
            return;
        }
        let entries: Array<{ name: string; isDir?: boolean }>;
        try {
            entries = await io.listDir(dir);
        } catch (error) {
            // 目录不存在（新装用户）视为空；其余错误向上抛，由 S2 Fail-Closed 中止
            if (/not found|404|不存在/i.test(String(error))) return;
            throw error;
        }
        for (const entry of entries ?? []) {
            if (!entry?.name) continue;
            const child = `${dir}/${entry.name}`.replace(/\/+/g, "/");
            if (excludes.has(child)) continue;
            if (out.length >= MAX_FILES) {
                warnings.push(`备份文件数达到上限 ${MAX_FILES}，已停止递归：${dir}`);
                return;
            }
            if (entry.isDir) await walk(child, depth + 1);
            else out.push(child);
        }
    };
    await walk(root.replace(/\/+$/, ""), 0);
    return out.sort();
}

/** 读取文件并生成快照条目；读取失败直接抛错（不写半截备份）。 */
async function snapshotFile(io: SnapshotIo, path: string): Promise<MigrationSnapshotFile> {
    const content = await io.readFile(path);
    const text = typeof content === "string" ? content : String(content ?? "");
    return { path, sha256: sha256Hex(text), bytes: text.length, content: text };
}

/**
 * S2：采集快照、写入备份文件并回读验证。
 * 返回快照；调用方必须先把返回值写入 journal，才能进入 S3。
 */
export async function createMigrationSnapshot(
    options: CreateSnapshotOptions,
): Promise<{ snapshot: MigrationSnapshot; backupPath: string; warnings: string[] }> {
    const { migrationId, avIds, storageRoot, io } = options;
    if (!migrationId) throw new Error("[MIGRATION-SNAPSHOT-FAILED] migrationId 不能为空");
    const warnings: string[] = [];
    const backupPath = `${MIGRATION_BACKUP_ROOT}/${migrationId}.json`;
    const excludes = new Set<string>([
        backupPath,
        ...(options.excludePaths ?? []),
    ]);

    const paths = await listFilesRecursive(io, storageRoot, excludes, warnings);
    const files: MigrationSnapshotFile[] = [];
    for (const path of paths) files.push(await snapshotFile(io, path));

    const avFiles: MigrationSnapshotFile[] = [];
    for (const avId of [...new Set((avIds ?? []).filter(Boolean))]) {
        const path = `/data/storage/av/${avId}.json`;
        try {
            avFiles.push(await snapshotFile(io, path));
        } catch (error) {
            throw new Error(`[MIGRATION-SNAPSHOT-FAILED] 无法备份 AV 原件 ${avId}：${error instanceof Error ? error.message : String(error)}`);
        }
    }

    const totalBytes = [...files, ...avFiles].reduce((sum, file) => sum + file.bytes, 0);
    const snapshot: MigrationSnapshot = {
        schemaVersion: MIGRATION_BACKUP_SCHEMA_VERSION,
        migrationId,
        createdAt: new Date(options.now ?? Date.now()).toISOString(),
        storageRoot,
        files,
        avFiles,
        totalBytes,
        manifestSha256: "",
    };
    snapshot.manifestSha256 = migrationSnapshotSha(snapshot);

    const payload = JSON.stringify(snapshot);
    try {
        await io.writeFile(backupPath, payload);
    } catch (error) {
        throw new Error(`[MIGRATION-SNAPSHOT-FAILED] 备份写入失败，已 Fail-Closed：${error instanceof Error ? error.message : String(error)}`);
    }

    const readback = await io.readFile(backupPath);
    let parsed: MigrationSnapshot | null = null;
    try {
        parsed = JSON.parse(readback) as MigrationSnapshot;
    } catch {
        parsed = null;
    }
    if (!parsed || parsed.migrationId !== migrationId || parsed.schemaVersion !== 1) {
        throw new Error("[MIGRATION-SNAPSHOT-FAILED] 备份回读结构不匹配，已 Fail-Closed");
    }
    const readbackSha = migrationSnapshotSha(parsed);
    if (parsed.manifestSha256 !== snapshot.manifestSha256 || readbackSha !== snapshot.manifestSha256) {
        throw new Error(
            `[MIGRATION-SNAPSHOT-FAILED] 备份 SHA-256 校验失败（期望 ${snapshot.manifestSha256}，回读 ${readbackSha}），已 Fail-Closed`,
        );
    }
    if (parsed.files.length !== files.length || parsed.avFiles.length !== avFiles.length) {
        throw new Error("[MIGRATION-SNAPSHOT-FAILED] 备份文件清单数量不一致，已 Fail-Closed");
    }
    return { snapshot, backupPath, warnings };
}

/** 读取已有备份并独立重算 SHA-256（回滚/续跑前的完整性校验）。 */
export async function loadAndVerifyMigrationSnapshot(
    io: SnapshotIo,
    backupPath: string,
    migrationId?: string,
): Promise<MigrationSnapshot> {
    const text = await io.readFile(backupPath);
    let snapshot: MigrationSnapshot;
    try {
        snapshot = JSON.parse(text) as MigrationSnapshot;
    } catch {
        throw new Error("[MIGRATION-SNAPSHOT-FAILED] 备份不是合法 JSON");
    }
    if (!snapshot || snapshot.schemaVersion !== 1 || !Array.isArray(snapshot.files) || !Array.isArray(snapshot.avFiles)) {
        throw new Error("[MIGRATION-SNAPSHOT-FAILED] 备份结构无效");
    }
    if (migrationId && snapshot.migrationId !== migrationId) {
        throw new Error(`[MIGRATION-SNAPSHOT-FAILED] 备份 migrationId 不匹配（${snapshot.migrationId} ≠ ${migrationId}）`);
    }
    const recomputed = migrationSnapshotSha(snapshot);
    if (!snapshot.manifestSha256 || recomputed !== snapshot.manifestSha256) {
        throw new Error(`[MIGRATION-SNAPSHOT-FAILED] 备份 SHA-256 不匹配（期望 ${snapshot.manifestSha256 ?? "空"}，实际 ${recomputed}）`);
    }
    for (const file of [...snapshot.files, ...snapshot.avFiles]) {
        if (!file?.path || typeof file.content !== "string") {
            throw new Error("[MIGRATION-SNAPSHOT-FAILED] 备份条目缺少 path/content");
        }
        if (sha256Hex(file.content) !== file.sha256) {
            throw new Error(`[MIGRATION-SNAPSHOT-FAILED] 备份文件内容与 SHA-256 不一致：${file.path}`);
        }
    }
    return snapshot;
}

/**
 * 回读比对：确认备份后 live 文件未被并发改动。
 * 任一现有文件 hash 不一致 → 抛错（调用方保持 0 修改，让用户重开预览）。
 */
export async function assertLiveFilesUnchanged(
    io: SnapshotIo,
    snapshot: MigrationSnapshot,
): Promise<void> {
    for (const file of snapshot.files) {
        let current: string;
        try {
            current = await io.readFile(file.path);
        } catch (error) {
            if (/not found|404|不存在/i.test(String(error))) {
                throw new Error(`[MIGRATION-SNAPSHOT-FAILED] 备份后文件消失：${file.path}`);
            }
            throw error;
        }
        if (sha256Hex(current) !== file.sha256) {
            throw new Error(`[MIGRATION-SNAPSHOT-FAILED] 备份后文件被改动，已中止：${file.path}`);
        }
    }
}
