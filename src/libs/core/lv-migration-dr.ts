/**
 * 小驴全生态 · 8 态无损迁移状态机与三层脱敏 DR 引擎 (lv-migration-dr.ts)
 *
 * Wave 0-B 纯无界面底座（Headless Core）：
 * 1. migration-manifest.json 8 态持久化与跨进程冷启动断点续传（IDLE → PREFLIGHT_LOCK_CHECK → BACKUP_CREATED → DRY_RUN_PREVIEWED → MIGRATING_CHUNK → VERIFIED → COMMITTED_SCHEMA_V2 / ROLLBACK_RESTORED）；
 * 2. 50/批写入 + pendingCursor 确定性 legacy-${sha256_16} ID + 实时 getBlockDOM / 显式 LIMIT 分页 SQL 幂等防重；
 * 3. 30 天 *.migrated.bak SHA-256 校验回滚（损坏即 ROLLBACK-FAIL-CLOSED，100% 保护提交后用户手工编辑块并仅剥离 custom-lv-idempotency）；
 * 4. lvBackup v2 三层脱敏 DR 导出（await flush() + 0 明文密钥硬断言，仅导出 configuredSecretSlots[]）+ SHA-256 校验 + Dry-Run 预览 + pre-restore-*.json 保护快照 + 选择性恢复 + 损坏/缺件 DR-FAIL-CLOSED。
 */

export const MIGRATION_BATCH_SIZE = 50;
export const DEFAULT_ROLLBACK_RETENTION_DAYS = 30;
export const DR_BUNDLE_SCHEMA_VERSION = 2;

export type MigrationState =
    | "IDLE"
    | "PREFLIGHT_LOCK_CHECK"
    | "BACKUP_CREATED"
    | "DRY_RUN_PREVIEWED"
    | "MIGRATING_CHUNK"
    | "VERIFIED"
    | "COMMITTED_SCHEMA_V2"
    | "ROLLBACK_RESTORED";

export interface MigrationRowInput {
    avId: string;
    rowId: string;
    kind: string;
    bizDate: string;
    recordedAt: string;
    idx: number;
    amount: number;
    note: string;
    blockId?: string;
    extraAttrs?: Record<string, string>;
}

export interface MigrationManifest {
    schemaVersion: 1 | 2;
    state: MigrationState;
    lockOwnerDeviceId: string | null;
    lockLeaseExpiresAt: number;
    cursor: number;
    pendingCursor?: {
        start: number;
        end: number;
        deterministicIds: string[];
    } | null;
    migratedBlockIds: Record<string, string>;
    migratedBlockHashes: Record<string, string>;
    checksums: Record<string, string>;
    expectedTotals: {
        count: number;
        totalAmount: number;
    };
    committedByDeviceId?: string;
    committedAt?: string;
    rolledBackAt?: string;
}

export interface SiyuanMigrationTransport {
    getFileText: (filePath: string) => Promise<string>;
    putFile: (filePath: string, contentString: string) => Promise<unknown>;
    sql: (stmt: string) => Promise<Array<Record<string, unknown>>>;
    appendBlock: (parentID: string, data: string, dataType: "dom") => Promise<unknown>;
    deleteBlock: (id: string) => Promise<unknown>;
    getBlockDOM: (id: string) => Promise<{ id: string; dom: string } | null>;
    batchSetBlockAttrs: (
        blockAttrs: Array<{ id: string; attrs: Record<string, string | null> }>
    ) => Promise<unknown>;
    createDocWithMd?: (notebook: string, docPath: string, markdown: string) => Promise<string>;
}

export interface DrBundleV2 {
    schemaVersion: 2;
    exportedAt: string;
    configuredSecretSlots: string[];
    pluginChecksums: Record<string, string>;
    refMapDigest: string;
    plugins: Record<string, unknown>;
    bundleSha256: string;
}

export interface DrDryRunPreview {
    valid: true;
    schemaVersion: 2;
    exportedAt: string;
    configuredSecretSlots: string[];
    pluginCount: number;
    pluginStats: Array<{
        pluginId: string;
        bundleRowCount: number | null;
        currentRowCount: number | null;
        rowCountDelta: number | null;
    }>;
    brokenRefs: Array<{
        pluginId: string;
        refType: "docId" | "avId" | "blockId";
        refId: string;
        reason: string;
    }>;
}

export class MigrationLockError extends Error {
    constructor(message: string) {
        super(`[MIGRATION-LOCK-BUSY] ${message}`);
        this.name = "MigrationLockError";
    }
}

export class MigrationReconcileError extends Error {
    constructor(message: string) {
        super(`[MIGRATION-RECONCILE-FAILED] ${message}`);
        this.name = "MigrationReconcileError";
    }
}

export class RollbackFailClosedError extends Error {
    constructor(message: string) {
        super(`[ROLLBACK-FAIL-CLOSED] ${message}`);
        this.name = "RollbackFailClosedError";
    }
}

export class DrFailClosedError extends Error {
    constructor(message: string) {
        super(`[DR-FAIL-CLOSED] ${message}`);
        this.name = "DrFailClosedError";
    }
}

export class DrSecretLeakError extends Error {
    constructor(message: string) {
        super(`[DR-SECURITY-LEAK] ${message}`);
        this.name = "DrSecretLeakError";
    }
}

/* ---------- EN-03：迁移前强制快照 + 坏文件隔离舱 ---------- */

export class PreMigrationSnapshotError extends Error {
    readonly detail: unknown;
    constructor(message: string, cause?: unknown) {
        super(`[PREMIGRATION-SNAPSHOT-FAILED] ${message}`);
        this.name = "PreMigrationSnapshotError";
        this.detail = cause;
    }
}

export interface PreMigrationSnapshotHost {
    /** 直接复用 lvSnapshotVault.runBackupNow（8 仓已有实现），返回 `{ ok, error? }`。 */
    runBackupNow: (pluginId?: string, opts?: { force?: boolean }) => Promise<{ ok?: boolean; error?: string } | void>;
}

export interface PreMigrationSnapshotOptions {
    host: PreMigrationSnapshotHost;
    pluginId?: string;
    /** 人类可读的修复动作，写进错误与 Doctor，例如「多端分片合并」。 */
    reason: string;
    force?: boolean;
}

/**
 * EN-03：任何批量修复/迁移前强制落一份快照。
 * **fail-closed**：备份抛错或返回 `ok:false` 时直接抛 `PreMigrationSnapshotError`，
 * `fn` 一次都不会执行（0 修改）。备份成功才继续，返回值原样透传。
 */
export async function withPreMigrationSnapshot<T>(
    options: PreMigrationSnapshotOptions,
    fn: () => Promise<T> | T,
): Promise<T> {
    const host = options?.host;
    if (!host || typeof host.runBackupNow !== "function") {
        throw new PreMigrationSnapshotError(`备份能力不可用，已阻断「${options?.reason ?? "批量修复"}」`);
    }
    let result: { ok?: boolean; error?: string } | void;
    try {
        result = await host.runBackupNow(options.pluginId, { force: options.force === true });
    } catch (err) {
        throw new PreMigrationSnapshotError(
            `快照失败，已阻断「${options.reason ?? "批量修复"}」：${err instanceof Error ? err.message : String(err)}`,
            err,
        );
    }
    if (result && typeof result === "object" && result.ok === false) {
        throw new PreMigrationSnapshotError(
            `快照失败，已阻断「${options.reason ?? "批量修复"}」：${result.error || "unknown"}`,
            result,
        );
    }
    return await fn();
}

export interface QuarantineCorruptFileHost {
    /** 读原件；文件不存在时应抛错或返回 null。 */
    getFileText: (filePath: string) => Promise<string | null | undefined>;
    /** 写隔离舱副本（通常是 `putFile`）。 */
    putFile: (filePath: string, content: string) => Promise<unknown>;
}

export interface QuarantineResult {
    ok: boolean;
    /** 原件是否可解析（true 时不落隔离舱，`quarantinedPath` 为空）。 */
    healthy: boolean;
    quarantinedPath: string;
    error: string;
}

/**
 * EN-03：坏 JSON/JSONL 原件转存 `quarantine/`，而不是静默丢弃或崩溃。
 * 原文件**不删除、不改写**；隔离舱写入失败返回 `ok:false`，由调用方 fail-closed。
 */
export async function quarantineCorruptFile(
    host: QuarantineCorruptFileHost,
    filePath: string,
    parse: (raw: string) => unknown,
    reason = "corrupt_json",
): Promise<QuarantineResult> {
    let raw: string | null | undefined;
    try {
        raw = await host.getFileText(filePath);
    } catch (err) {
        return { ok: true, healthy: false, quarantinedPath: "", error: err instanceof Error ? err.message : String(err) };
    }
    if (raw === null || raw === undefined) {
        return { ok: true, healthy: true, quarantinedPath: "", error: "" };
    }
    const text = String(raw);
    try {
        parse(text);
        return { ok: true, healthy: true, quarantinedPath: "", error: "" };
    } catch (err) {
        const stamp = new Date().toISOString().replace(/[:.]/g, "-");
        const baseDir = filePath.includes("/") ? filePath.slice(0, filePath.lastIndexOf("/")) : "";
        const baseName = filePath.includes("/") ? filePath.slice(filePath.lastIndexOf("/") + 1) : filePath;
        const quarantinePath = `${baseDir ? `${baseDir}/` : ""}quarantine/${baseName}.${reason}.${stamp}`;
        try {
            await host.putFile(quarantinePath, text);
        } catch (putErr) {
            return {
                ok: false,
                healthy: false,
                quarantinedPath: "",
                error: putErr instanceof Error ? putErr.message : String(putErr),
            };
        }
        return {
            ok: true,
            healthy: false,
            quarantinedPath: quarantinePath,
            error: err instanceof Error ? err.message : String(err),
        };
    }
}

// Pure TypeScript FIPS 180-4 SHA-256 (UTF-8, zero node:crypto dependency)
const SHA256_K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function utf8Bytes(str: string): Uint8Array {
    if (typeof TextEncoder !== "undefined") {
        return new TextEncoder().encode(str);
    }
    const bytes: number[] = [];
    for (let i = 0; i < str.length; i++) {
        let c = str.charCodeAt(i);
        if (c < 0x80) {
            bytes.push(c);
        } else if (c < 0x800) {
            bytes.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
        } else if (c >= 0xd800 && c <= 0xdbff && i + 1 < str.length) {
            const c2 = str.charCodeAt(++i);
            const cp = 0x10000 + (((c & 0x3ff) << 10) | (c2 & 0x3ff));
            bytes.push(
                0xf0 | (cp >> 18),
                0x80 | ((cp >> 12) & 0x3f),
                0x80 | ((cp >> 6) & 0x3f),
                0x80 | (cp & 0x3f)
            );
        } else {
            bytes.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
        }
    }
    return new Uint8Array(bytes);
}

export function sha256Hex(input: string): string {
    const msg = utf8Bytes(input);
    const bitLen = msg.length * 8;
    const padLen = ((msg.length + 8) >> 6) + 1;
    const padded = new Uint8Array(padLen * 64);
    padded.set(msg);
    padded[msg.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(padded.length - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(padded.length - 4, bitLen >>> 0, false);

    let h0 = 0x6a09e667;
    let h1 = 0xbb67ae85;
    let h2 = 0x3c6ef372;
    let h3 = 0xa54ff53a;
    let h4 = 0x510e527f;
    let h5 = 0x9b05688c;
    let h6 = 0x1f83d9ab;
    let h7 = 0x5be0cd19;

    const w = new Uint32Array(64);
    for (let offset = 0; offset < padded.length; offset += 64) {
        for (let i = 0; i < 16; i++) {
            w[i] = view.getUint32(offset + i * 4, false);
        }
        for (let i = 16; i < 64; i++) {
            const s0 =
                ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^
                ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^
                (w[i - 15] >>> 3);
            const s1 =
                ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^
                ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^
                (w[i - 2] >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }

        let a = h0;
        let b = h1;
        let c = h2;
        let d = h3;
        let e = h4;
        let f = h5;
        let g = h6;
        let h = h7;

        for (let i = 0; i < 64; i++) {
            const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
            const ch = (e & f) ^ (~e & g);
            const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
            const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const temp2 = (S0 + maj) >>> 0;
            h = g;
            g = f;
            f = e;
            e = (d + temp1) >>> 0;
            d = c;
            c = b;
            b = a;
            a = (temp1 + temp2) >>> 0;
        }

        h0 = (h0 + a) >>> 0;
        h1 = (h1 + b) >>> 0;
        h2 = (h2 + c) >>> 0;
        h3 = (h3 + d) >>> 0;
        h4 = (h4 + e) >>> 0;
        h5 = (h5 + f) >>> 0;
        h6 = (h6 + g) >>> 0;
        h7 = (h7 + h) >>> 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7].map((n) => n.toString(16).padStart(8, "0")).join("");
}

function escapeXmlAttr(value: string): string {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function escapeSqlLiteral(value: string): string {
    return String(value).replace(/'/g, "''");
}

export function extractLiveTextFromDom(domHtml: string | undefined | null): string {
    if (!domHtml) return "";
    const matches = [...domHtml.matchAll(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/gi)];
    const raw = matches.map((m) => m[1].replace(/<[^>]+>/g, "")).join("\n");
    return raw
        .replace(/&amp;/g, "&")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&quot;/g, '"')
        .replace(/\u200b/g, "")
        .trim();
}

export function deterministicLegacyEventId(row: MigrationRowInput): string {
    const sig = `${row.avId}|${row.rowId}|${row.kind}|${row.bizDate}|${row.recordedAt}|${row.idx}`;
    return `legacy-${sha256Hex(sig).slice(0, 16)}`;
}

export function deterministicMigrationBlockId(row: MigrationRowInput, tsPrefix = "20261124160000"): string {
    if (row.blockId) return row.blockId;
    const suffix = sha256Hex(deterministicLegacyEventId(row)).slice(0, 7);
    return `${tsPrefix}-${suffix}`;
}

export function buildMigratedDiaryItemDom(params: {
    blockId: string;
    eventId: string;
    row: MigrationRowInput;
    text?: string;
}): { text: string; textHash: string; dom: string } {
    const { blockId, eventId, row } = params;
    const text = params.text ?? `${row.bizDate} [${row.kind}] ${row.note} ¥${row.amount.toFixed(2)}`;
    const attrs: Record<string, string> = {
        "custom-lv-source": "siyuan-home",
        "custom-lv-schema": "home-event-v2",
        "custom-lv-idempotency": eventId,
        "custom-lv-event-id": eventId,
        "custom-lv-biz-date": row.bizDate,
        "custom-lv-recorded-at": row.recordedAt,
        "custom-lv-amount": row.amount.toFixed(2),
        "custom-lv-target": row.rowId,
        ...(row.extraAttrs || {}),
    };
    const attrStr = Object.entries(attrs)
        .map(([k, v]) => `${k}="${escapeXmlAttr(v)}"`)
        .join(" ");
    return {
        text,
        textHash: sha256Hex(text),
        dom: `<div data-type="NodeList" data-subtype="u"><div data-type="NodeListItem" data-subtype="u" data-node-id="${escapeXmlAttr(blockId)}" ${attrStr}><div data-type="NodeParagraph"><div contenteditable="true">${escapeXmlAttr(text)}</div></div></div></div>`,
    };
}

export class MigrationStorageStore {
    private transport: SiyuanMigrationTransport;
    private storagePrefix: string;
    private cache: Map<string, unknown>;

    constructor(transport: SiyuanMigrationTransport, storagePrefix = "/data/storage/petal/siyuan-home") {
        this.transport = transport;
        this.storagePrefix = storagePrefix.replace(/\/+$/, "");
        this.cache = new Map();
    }

    async putJson(relPath: string, obj: unknown): Promise<{ str: string; sha256: string }> {
        const str = JSON.stringify(obj, null, 2);
        await this.transport.putFile(`${this.storagePrefix}/${relPath}`, str);
        this.cache.set(relPath, obj);
        return { str, sha256: sha256Hex(str) };
    }

    /** 遵守 B4：每次 loadData 前主动清缓存，强制从内核拉最新盘面 */
    async getJsonFresh<T = unknown>(relPath: string): Promise<{ obj: T; raw: string; sha256: string }> {
        this.cache.delete(relPath);
        const raw = await this.transport.getFileText(`${this.storagePrefix}/${relPath}`);
        const parsed = JSON.parse(raw) as T & { code?: number };
        if (parsed && typeof parsed === "object" && (parsed as { code?: number }).code === 404) {
            throw new Error(`File not found: ${relPath}`);
        }
        this.cache.set(relPath, parsed);
        return { obj: parsed as T, raw, sha256: sha256Hex(raw) };
    }
}

async function existsIdempotencyBlock(
    transport: SiyuanMigrationTransport,
    eventId: string,
    expectedBlockId: string
): Promise<string | null> {
    if (expectedBlockId) {
        try {
            const dom = await transport.getBlockDOM(expectedBlockId);
            if (dom && dom.id === expectedBlockId) return expectedBlockId;
        } catch {}
    }
    const rows = await transport.sql(
        `SELECT b.id FROM attributes a JOIN blocks b ON b.id=a.block_id WHERE a.name='custom-lv-idempotency' AND a.value='${escapeSqlLiteral(eventId)}' LIMIT 1`
    );
    if (!rows || rows.length === 0) return null;
    const candidateId = String(rows[0].id || "");
    if (!candidateId) return null;
    try {
        const dom = await transport.getBlockDOM(candidateId);
        if (dom && dom.id === candidateId) return candidateId;
    } catch {}
    return null;
}

/**
 * 显式 LIMIT Keyset 分页对账（规避 v3.8.12 /api/query/sql 默认 64 行截断）
 */
export async function reconcileMigratedBlocksPaginated(
    transport: SiyuanMigrationTransport,
    pageSize = 100
): Promise<{ actualCount: number; actualTotalAmount: number; rows: Array<{ id: string; eventId: string; amount: string }> }> {
    const safeLimit = Math.max(1, Math.min(500, pageSize));
    const collected: Array<{ id: string; eventId: string; amount: string }> = [];
    let lastId = "";
    while (true) {
        const page = await transport.sql(
            `SELECT b.id, a_id.value AS eventId, a_amt.value AS amount
FROM attributes a_id
JOIN blocks b ON b.id=a_id.block_id
JOIN attributes a_amt ON a_amt.block_id=b.id AND a_amt.name='custom-lv-amount'
JOIN attributes a_schema ON a_schema.block_id=b.id AND a_schema.name='custom-lv-schema' AND a_schema.value='home-event-v2'
WHERE a_id.name='custom-lv-idempotency' AND b.id > '${escapeSqlLiteral(lastId)}'
ORDER BY b.id ASC
LIMIT ${safeLimit}`
        );
        if (!page || page.length === 0) break;
        for (const r of page) {
            collected.push({
                id: String(r.id || ""),
                eventId: String(r.eventId || ""),
                amount: String(r.amount || "0"),
            });
        }
        const nextId = String(page[page.length - 1].id || "");
        if (!nextId || nextId === lastId || page.length < safeLimit) break;
        lastId = nextId;
    }
    const actualTotalAmount = Number(
        collected.reduce((s, r) => s + parseFloat(r.amount || "0"), 0).toFixed(2)
    );
    return { actualCount: collected.length, actualTotalAmount, rows: collected };
}

export async function runEightStateMigration(
    transport: SiyuanMigrationTransport,
    options: {
        storagePrefix?: string;
        deviceId: string;
        ensureDiaryDoc: (bizDate: string) => Promise<string>;
        backupFiles: Record<string, unknown>;
        rows: MigrationRowInput[];
        dryRunOnly?: boolean;
        leaseDurationMs?: number;
        nowMs?: number;
        reconcileMaxAttempts?: number;
        reconcilePollIntervalMs?: number;
        onBeforeChunkRow?: (info: { index: number; cursor: number; manifest: MigrationManifest }) => Promise<void> | void;
        onBeforeCursorPersist?: (info: { batchNum: number; endCursor: number; manifest: MigrationManifest }) => Promise<void> | void;
    }
): Promise<{
    action: "SKIP_ALREADY_V2" | "DRY_RUN_PREVIEWED" | "COMMITTED_SCHEMA_V2";
    manifest: MigrationManifest;
    skippedExistingCount: number;
    newlyWrittenCount: number;
    reconcile?: {
        expectedCount: number;
        actualCount: number;
        expectedTotalAmount: number;
        actualTotalAmount: number;
    };
}> {
    const store = new MigrationStorageStore(transport, options.storagePrefix);
    const startWall = Date.now();
    const currentNow = () => (typeof options.nowMs === "number" ? options.nowMs + (Date.now() - startWall) : Date.now());
    const now = currentNow();
    const leaseMs = options.leaseDurationMs ?? 120_000;
    const NON_TERMINAL_STATES = new Set<MigrationState>([
        "PREFLIGHT_LOCK_CHECK",
        "BACKUP_CREATED",
        "DRY_RUN_PREVIEWED",
        "MIGRATING_CHUNK",
        "VERIFIED",
    ]);

    let manifest: MigrationManifest;
    try {
        manifest = (await store.getJsonFresh<MigrationManifest>("migration-manifest.json")).obj;
    } catch {
        manifest = {
            schemaVersion: 1,
            state: "IDLE",
            lockOwnerDeviceId: null,
            lockLeaseExpiresAt: 0,
            cursor: 0,
            pendingCursor: null,
            migratedBlockIds: {},
            migratedBlockHashes: {},
            checksums: {},
            expectedTotals: {
                count: options.rows.length,
                totalAmount: Number(options.rows.reduce((s, r) => s + r.amount, 0).toFixed(2)),
            },
        };
    }

    // 1. 若其他设备已提交 V2，直接切 SKIP_ALREADY_V2 绝不重复迁写
    if (manifest.state === "COMMITTED_SCHEMA_V2" && manifest.committedByDeviceId !== options.deviceId) {
        return {
            action: "SKIP_ALREADY_V2",
            manifest,
            skippedExistingCount: 0,
            newlyWrittenCount: 0,
        };
    }

    // 2. PREFLIGHT_LOCK_CHECK：覆盖全部非终态，若存在未过期且属于他端的租约，Fail-Closed 拒写
    if (
        manifest.lockOwnerDeviceId &&
        manifest.lockOwnerDeviceId !== options.deviceId &&
        manifest.lockLeaseExpiresAt > currentNow() &&
        NON_TERMINAL_STATES.has(manifest.state)
    ) {
        throw new MigrationLockError(
            `Migration lock held by device ${manifest.lockOwnerDeviceId} until ${new Date(manifest.lockLeaseExpiresAt).toISOString()}`
        );
    }

    const writeAndVerifyLockOwner = async () => {
        await store.putJson("migration-manifest.json", manifest);
        const verified = await store.getJsonFresh<MigrationManifest>("migration-manifest.json");
        if (verified.obj.lockOwnerDeviceId !== options.deviceId) {
            throw new MigrationLockError(
                `Migration lock race lost to device ${verified.obj.lockOwnerDeviceId || "unknown"}`
            );
        }
        manifest = verified.obj;
    };

    if (manifest.state === "IDLE" || manifest.state === "ROLLBACK_RESTORED") {
        manifest.state = "PREFLIGHT_LOCK_CHECK";
        manifest.lockOwnerDeviceId = options.deviceId;
        manifest.lockLeaseExpiresAt = currentNow() + leaseMs;
        await writeAndVerifyLockOwner();
    } else if (manifest.lockOwnerDeviceId !== options.deviceId) {
        manifest.lockOwnerDeviceId = options.deviceId;
        manifest.lockLeaseExpiresAt = currentNow() + leaseMs;
        await writeAndVerifyLockOwner();
    }

    // 3. BACKUP_CREATED（*.migrated.bak + SHA-256 校验和）
    if (!manifest.checksums || Object.keys(manifest.checksums).length === 0 || manifest.state === "PREFLIGHT_LOCK_CHECK") {
        const checksums: Record<string, string> = {};
        for (const [fileName, data] of Object.entries(options.backupFiles)) {
            const bakName = fileName.endsWith(".migrated.bak") ? fileName : `${fileName}.migrated.bak`;
            const res = await store.putJson(bakName, data);
            checksums[bakName] = res.sha256;
        }
        manifest.checksums = checksums;
        manifest.expectedTotals = {
            count: options.rows.length,
            totalAmount: Number(options.rows.reduce((s, r) => s + r.amount, 0).toFixed(2)),
        };
        manifest.cursor = 0;
        manifest.migratedBlockIds = {};
        manifest.migratedBlockHashes = {};
        manifest.state = "BACKUP_CREATED";
        manifest.lockLeaseExpiresAt = currentNow() + leaseMs;
        await writeAndVerifyLockOwner();
    }

    // 4. DRY_RUN_PREVIEWED
    if (manifest.state === "BACKUP_CREATED") {
        manifest.state = "DRY_RUN_PREVIEWED";
        manifest.lockLeaseExpiresAt = currentNow() + leaseMs;
        await writeAndVerifyLockOwner();
    }

    if (options.dryRunOnly) {
        return {
            action: "DRY_RUN_PREVIEWED",
            manifest,
            skippedExistingCount: 0,
            newlyWrittenCount: 0,
        };
    }

    // 5. MIGRATING_CHUNK（50 条/批 + pendingCursor + 幂等恢复）
    manifest.state = "MIGRATING_CHUNK";
    manifest.lockOwnerDeviceId = options.deviceId;
    manifest.lockLeaseExpiresAt = currentNow() + leaseMs;

    let batchNum = Math.floor(manifest.cursor / MIGRATION_BATCH_SIZE);
    let skippedExistingCount = 0;
    let newlyWrittenCount = 0;

    while (manifest.cursor < options.rows.length) {
        const start = manifest.cursor;
        const end = Math.min(options.rows.length, start + MIGRATION_BATCH_SIZE);
        const batchRows = options.rows.slice(start, end);
        const deterministicIds = batchRows.map((r) => deterministicLegacyEventId(r));
        manifest.pendingCursor = { start, end, deterministicIds };
        manifest.lockLeaseExpiresAt = currentNow() + leaseMs;
        await store.putJson("migration-manifest.json", manifest);

        const legacyShard: Array<{ eventId: string; blockId: string; amount: number; bizDate: string }> = [];
        for (let offset = 0; offset < batchRows.length; offset++) {
            const i = start + offset;
            if (options.onBeforeChunkRow) {
                await options.onBeforeChunkRow({ index: i, cursor: manifest.cursor, manifest });
            }
            const row = batchRows[offset];
            const eventId = deterministicIds[offset];
            const blockId = deterministicMigrationBlockId(row);
            const built = buildMigratedDiaryItemDom({ blockId, eventId, row });

            const existingId = await existsIdempotencyBlock(transport, eventId, blockId);
            if (existingId) {
                skippedExistingCount++;
                manifest.migratedBlockIds[eventId] = existingId;
                manifest.migratedBlockHashes[eventId] = built.textHash;
                legacyShard.push({ eventId, blockId: existingId, amount: row.amount, bizDate: row.bizDate });
                continue;
            }

            const docId = await options.ensureDiaryDoc(row.bizDate);
            await transport.appendBlock(docId, built.dom, "dom");
            newlyWrittenCount++;
            manifest.migratedBlockIds[eventId] = blockId;
            manifest.migratedBlockHashes[eventId] = built.textHash;
            legacyShard.push({ eventId, blockId, amount: row.amount, bizDate: row.bizDate });
        }

        await store.putJson(`events/legacy-batch-${batchNum}.json`, legacyShard);

        if (options.onBeforeCursorPersist) {
            await options.onBeforeCursorPersist({ batchNum, endCursor: end, manifest });
        }

        manifest.cursor = end;
        manifest.pendingCursor = null;
        manifest.lockLeaseExpiresAt = currentNow() + leaseMs;
        await store.putJson("migration-manifest.json", manifest);
        batchNum++;
    }

    // 6. VERIFIED：显式 LIMIT Keyset 分页全量对账（兼容 SiYuan SQLite 200~800ms 异步索引延迟）
    const maxAttempts = Math.max(1, options.reconcileMaxAttempts ?? 30);
    const pollIntervalMs = Math.max(10, options.reconcilePollIntervalMs ?? 200);
    let reconcile = await reconcileMigratedBlocksPaginated(transport, 100);
    for (let attempt = 1; attempt < maxAttempts; attempt++) {
        if (
            reconcile.actualCount >= manifest.expectedTotals.count &&
            reconcile.actualTotalAmount === manifest.expectedTotals.totalAmount
        ) {
            break;
        }
        await new Promise((resolve) => setTimeout(resolve, pollIntervalMs));
        reconcile = await reconcileMigratedBlocksPaginated(transport, 100);
    }
    if (
        reconcile.actualCount !== manifest.expectedTotals.count ||
        reconcile.actualTotalAmount !== manifest.expectedTotals.totalAmount
    ) {
        throw new MigrationReconcileError(
            `expected=${JSON.stringify(manifest.expectedTotals)}, actual=${reconcile.actualCount}/${reconcile.actualTotalAmount}`
        );
    }

    manifest.state = "VERIFIED";
    manifest.lockLeaseExpiresAt = currentNow() + leaseMs;
    await store.putJson("migration-manifest.json", manifest);

    // 7. COMMITTED_SCHEMA_V2
    manifest.schemaVersion = 2;
    manifest.state = "COMMITTED_SCHEMA_V2";
    manifest.committedByDeviceId = options.deviceId;
    manifest.committedAt = new Date(now).toISOString();
    manifest.lockOwnerDeviceId = null;
    manifest.lockLeaseExpiresAt = 0;
    await store.putJson("migration-manifest.json", manifest);

    return {
        action: "COMMITTED_SCHEMA_V2",
        manifest,
        skippedExistingCount,
        newlyWrittenCount,
        reconcile: {
            expectedCount: manifest.expectedTotals.count,
            actualCount: reconcile.actualCount,
            expectedTotalAmount: manifest.expectedTotals.totalAmount,
            actualTotalAmount: reconcile.actualTotalAmount,
        },
    };
}

/**
 * 30 天内 SHA-256 校验回滚，100% 保护用户手工编辑块（保留正文，仅剥离 custom-lv-idempotency）
 */
export async function rollbackFromMigration(
    transport: SiyuanMigrationTransport,
    options?: {
        storagePrefix?: string;
        retentionDays?: number;
        nowMs?: number;
    }
): Promise<{
    state: "ROLLBACK_RESTORED";
    deletedUnmodifiedCount: number;
    preservedUserEdited: Array<{ eventId: string; blockId: string; content: string }>;
    restoredFiles: string[];
}> {
    const store = new MigrationStorageStore(transport, options?.storagePrefix);
    const retentionDays = options?.retentionDays ?? DEFAULT_ROLLBACK_RETENTION_DAYS;
    const now = options?.nowMs ?? Date.now();

    let manifest: MigrationManifest;
    try {
        manifest = (await store.getJsonFresh<MigrationManifest>("migration-manifest.json")).obj;
    } catch (err) {
        throw new RollbackFailClosedError(`Missing migration-manifest.json: ${(err as Error).message}`);
    }

    if (manifest.committedAt) {
        const committedMs = Date.parse(manifest.committedAt);
        const maxAgeMs = retentionDays * 24 * 60 * 60 * 1000;
        if (Number.isFinite(committedMs) && now - committedMs > maxAgeMs) {
            throw new RollbackFailClosedError(
                `Rollback window expired (> ${retentionDays} days since ${manifest.committedAt})`
            );
        }
    }

    const checksumEntries = Object.entries(manifest.checksums || {});
    if (checksumEntries.length === 0) {
        throw new RollbackFailClosedError("No backup checksums recorded in manifest");
    }

    const restoredPayloads: Record<string, unknown> = {};
    for (const [bakName, expectedSha] of checksumEntries) {
        let fresh: { obj: unknown; sha256: string };
        try {
            fresh = await store.getJsonFresh(bakName);
        } catch (err) {
            throw new RollbackFailClosedError(`Backup file missing (${bakName}): ${(err as Error).message}`);
        }
        if (fresh.sha256 !== expectedSha) {
            throw new RollbackFailClosedError(
                `Checksum mismatch for ${bakName}: expected ${expectedSha}, got ${fresh.sha256}`
            );
        }
        restoredPayloads[bakName.replace(/\.migrated\.bak$/, "")] = fresh.obj;
    }

    let deletedUnmodifiedCount = 0;
    const preservedUserEdited: Array<{ eventId: string; blockId: string; content: string }> = [];
    const attrsToStrip: Array<{ id: string; attrs: Record<string, string | null> }> = [];

    for (const [eventId, blockId] of Object.entries(manifest.migratedBlockIds || {})) {
        let domRes: { id: string; dom: string } | null = null;
        try {
            domRes = await transport.getBlockDOM(blockId);
        } catch {
            domRes = null;
        }
        if (!domRes || domRes.id !== blockId) continue;

        const liveText = extractLiveTextFromDom(domRes.dom);
        const currentHash = sha256Hex(liveText);
        const expectedHash = manifest.migratedBlockHashes[eventId];

        if (expectedHash && currentHash === expectedHash) {
            await transport.deleteBlock(blockId);
            deletedUnmodifiedCount++;
        } else {
            attrsToStrip.push({
                id: blockId,
                attrs: { "custom-lv-idempotency": null },
            });
            preservedUserEdited.push({
                eventId,
                blockId,
                content: liveText,
            });
        }
    }

    if (attrsToStrip.length > 0) {
        await transport.batchSetBlockAttrs(attrsToStrip);
    }

    const restoredFiles: string[] = [];
    for (const [origName, data] of Object.entries(restoredPayloads)) {
        await store.putJson(origName, data);
        restoredFiles.push(origName);
    }

    manifest.schemaVersion = 1;
    manifest.state = "ROLLBACK_RESTORED";
    manifest.rolledBackAt = new Date(now).toISOString();
    await store.putJson("migration-manifest.json", manifest);

    return {
        state: "ROLLBACK_RESTORED",
        deletedUnmodifiedCount,
        preservedUserEdited,
        restoredFiles,
    };
}

const SECRET_SAFE_BUSINESS_KEY_REGEX =
    /^(?:hasSecret|secretSlot|secretSlots|configuredSecretSlots|secretSlotsToRebind|tokenCount|totalTokens|promptTokens|completionTokens|maxTokens|tokensUsed|tokenUsage|tokenBudget|tokenLimit|tokensPerMinute)$/i;
const SECRET_EXACT_FIELD_NAME_REGEX =
    /^(?:api[-_]?key|fallback[-_]?key|access[-_]?token|refresh[-_]?token|auth[-_]?token|bearer[-_]?token|gist[-_]?token|bot[-_]?token|client[-_]?secret|app[-_]?secret|secret[-_]?key|private[-_]?key|password|passwd|credential|aiKey|backupKey|wereadApiKey|token|secret)$/i;
const SECRET_SUFFIX_FIELD_NAME_REGEX =
    /(?:api[-_]?key|fallback[-_]?key|access[-_]?token|refresh[-_]?token|auth[-_]?token|bearer[-_]?token|gist[-_]?token|bot[-_]?token|client[-_]?secret|app[-_]?secret|secret[-_]?key|private[-_]?key|password|passwd|credential)$/i;
const PLAINTEXT_SECRET_VALUE_REGEXES = [
    /sk-[A-Za-z0-9_-]{8,}/g,
    /Bearer\s+[A-Za-z0-9._-]{6,}/gi,
    /ghp_[A-Za-z0-9]{10,}/g,
    /xox[baprs]-[A-Za-z0-9-]{8,}/g,
];

function isSensitiveSecretField(key: string, val: unknown): boolean {
    if (SECRET_SAFE_BUSINESS_KEY_REGEX.test(key)) return false;
    if (SECRET_EXACT_FIELD_NAME_REGEX.test(key)) {
        // 纯计数/布尔元数据字段不按明文密钥剥离
        if (typeof val === "number" || typeof val === "boolean") {
            return /^(?:password|passwd|secret|token|api[-_]?key|private[-_]?key)$/i.test(key) ? false : false;
        }
        return true;
    }
    if (SECRET_SUFFIX_FIELD_NAME_REGEX.test(key)) {
        if (typeof val === "number" || typeof val === "boolean") return false;
        return true;
    }
    if (typeof val === "string" && /(?:token|secret|key|password)$/i.test(key) && !/(?:count|limit|budget|usage|slot|slots|name|label|mode|type)$/i.test(key)) {
        return true;
    }
    return false;
}

export function sanitizeValueForDr(value: unknown): unknown {
    if (value === null || value === undefined) return value;
    if (typeof value === "string") {
        let out = value;
        for (const rx of PLAINTEXT_SECRET_VALUE_REGEXES) {
            out = out.replace(rx, "[REDACTED_SECRET]");
        }
        return out;
    }
    if (Array.isArray(value)) {
        return value.map((item) => sanitizeValueForDr(item));
    }
    if (typeof value === "object") {
        const clean: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
            if (isSensitiveSecretField(k, v)) {
                continue; // 完全剥离明确密钥字段，绝不误删 tokenCount 等业务数值
            }
            clean[k] = sanitizeValueForDr(v);
        }
        return clean;
    }
    return value;
}

export function scanForPlaintextSecrets(serializedJson: string, extraForbiddenPatterns: RegExp[] = []): string[] {
    const hits: string[] = [];
    for (const rx of [...PLAINTEXT_SECRET_VALUE_REGEXES, ...extraForbiddenPatterns]) {
        const cloned = new RegExp(rx.source, rx.flags.includes("g") ? rx.flags : `${rx.flags}g`);
        for (const m of serializedJson.matchAll(cloned)) {
            if (m[0]) hits.push(m[0]);
        }
    }
    return hits;
}

/**
 * lvBackup v2 三层脱敏 DR 导出：
 * - 导出前调用 await flush()
 * - 强制脱敏并硬断言 0 明文密钥（仅保留 configuredSecretSlots[] 槽位名）
 * - 计算每插件 pluginChecksums、refMapDigest 与整包 bundleSha256
 */
export async function exportDrBundleV2(
    transport: SiyuanMigrationTransport,
    options: {
        storagePrefix?: string;
        configuredSecretSlots: string[];
        plugins: Record<string, unknown>;
        refIds?: string[];
        flush?: () => Promise<void> | void;
        extraForbiddenPatterns?: RegExp[];
        saveToStorage?: boolean;
        nowIso?: string;
    }
): Promise<{ bundle: DrBundleV2; bundleJson: string }> {
    if (typeof options.flush === "function") {
        await options.flush();
    }

    const sanitizedPlugins: Record<string, unknown> = {};
    const pluginChecksums: Record<string, string> = {};
    const sortedPluginIds = Object.keys(options.plugins || {}).sort();

    for (const pluginId of sortedPluginIds) {
        const sanitized = sanitizeValueForDr(options.plugins[pluginId]);
        sanitizedPlugins[pluginId] = sanitized;
        pluginChecksums[pluginId] = sha256Hex(JSON.stringify(sanitized));
    }

    const refMapDigest = sha256Hex(JSON.stringify([...(options.refIds || [])].sort()));
    const corePayload = {
        schemaVersion: DR_BUNDLE_SCHEMA_VERSION as 2,
        exportedAt: options.nowIso || new Date().toISOString(),
        configuredSecretSlots: [...(options.configuredSecretSlots || [])],
        pluginChecksums,
        refMapDigest,
        plugins: sanitizedPlugins,
    };

    const bundleSha256 = sha256Hex(JSON.stringify(corePayload));
    const bundle: DrBundleV2 = {
        ...corePayload,
        bundleSha256,
    };
    const bundleJson = JSON.stringify(bundle, null, 2);

    const secretLeaks = scanForPlaintextSecrets(bundleJson, options.extraForbiddenPatterns);
    if (secretLeaks.length > 0) {
        throw new DrSecretLeakError(
            `Detected ${secretLeaks.length} plaintext secret pattern(s) in DR export; aborting`
        );
    }

    if (options.saveToStorage !== false) {
        const store = new MigrationStorageStore(transport, options.storagePrefix);
        await store.putJson("xiaolv-dr-bundle-v2.json", bundle);
    }

    return { bundle, bundleJson };
}

/**
 * 严格校验证 DR 包完整性（损坏、篡改或缺失/多余插件分片一律 DR-FAIL-CLOSED）
 */
export function verifyDrBundleV2(rawJsonString: string): DrBundleV2 {
    let parsed: Record<string, unknown>;
    try {
        parsed = JSON.parse(rawJsonString) as Record<string, unknown>;
    } catch (err) {
        throw new DrFailClosedError(`Invalid DR JSON: ${(err as Error).message}`);
    }

    if (!parsed || typeof parsed !== "object") {
        throw new DrFailClosedError("DR bundle must be a JSON object");
    }
    if (parsed.schemaVersion !== DR_BUNDLE_SCHEMA_VERSION) {
        throw new DrFailClosedError(`Unsupported schemaVersion: ${String(parsed.schemaVersion)}`);
    }
    if (
        typeof parsed.bundleSha256 !== "string" ||
        !parsed.pluginChecksums ||
        typeof parsed.pluginChecksums !== "object" ||
        !parsed.plugins ||
        typeof parsed.plugins !== "object" ||
        !Array.isArray(parsed.configuredSecretSlots)
    ) {
        throw new DrFailClosedError("Missing required DR bundle v2 fields");
    }

    const { bundleSha256, ...coreWithoutSha } = parsed;
    const expectedOrderCore = {
        schemaVersion: coreWithoutSha.schemaVersion,
        exportedAt: coreWithoutSha.exportedAt,
        configuredSecretSlots: coreWithoutSha.configuredSecretSlots,
        pluginChecksums: coreWithoutSha.pluginChecksums,
        refMapDigest: coreWithoutSha.refMapDigest,
        plugins: coreWithoutSha.plugins,
    };
    const actualBundleSha = sha256Hex(JSON.stringify(expectedOrderCore));
    if (actualBundleSha !== bundleSha256) {
        throw new DrFailClosedError(
            `bundleSha256 mismatch: expected ${bundleSha256}, got ${actualBundleSha}`
        );
    }

    const checksums = parsed.pluginChecksums as Record<string, string>;
    const plugins = parsed.plugins as Record<string, unknown>;
    const checksumKeys = Object.keys(checksums).sort();
    const pluginKeys = Object.keys(plugins).sort();

    if (checksumKeys.length !== pluginKeys.length || checksumKeys.some((k, idx) => k !== pluginKeys[idx])) {
        throw new DrFailClosedError("Mismatch between pluginChecksums keys and plugins keys");
    }

    for (const pluginId of checksumKeys) {
        const expectedSha = checksums[pluginId];
        const actualSha = sha256Hex(JSON.stringify(plugins[pluginId]));
        if (actualSha !== expectedSha) {
            throw new DrFailClosedError(
                `Plugin checksum mismatch for "${pluginId}": expected ${expectedSha}, got ${actualSha}`
            );
        }
    }

    return parsed as unknown as DrBundleV2;
}

function estimateRowCount(payload: unknown): number | null {
    if (!payload || typeof payload !== "object") return null;
    const obj = payload as Record<string, unknown>;
    if (Array.isArray(obj.rows)) return obj.rows.length;
    if (obj.rowlogs && typeof obj.rowlogs === "object" && Array.isArray((obj.rowlogs as { rows?: unknown[] }).rows)) {
        return (obj.rowlogs as { rows: unknown[] }).rows.length;
    }
    if (Array.isArray(obj.events)) return obj.events.length;
    if (Array.isArray(obj.records)) return obj.records.length;
    return null;
}

/**
 * DR 导入前 Dry-Run 预览：校验签名 + 对比条数差 + 检查 docId/avId 断链预警（绝不写盘）
 */
export function previewDrRestoreV2(
    rawJsonString: string,
    options?: {
        currentPlugins?: Record<string, unknown>;
        knownLiveDocIds?: ReadonlySet<string>;
        knownLiveAvIds?: ReadonlySet<string>;
    }
): DrDryRunPreview {
    const bundle = verifyDrBundleV2(rawJsonString);
    const pluginStats: DrDryRunPreview["pluginStats"] = [];
    const brokenRefs: DrDryRunPreview["brokenRefs"] = [];

    for (const [pluginId, payload] of Object.entries(bundle.plugins)) {
        const bundleCount = estimateRowCount(payload);
        const curCount = options?.currentPlugins ? estimateRowCount(options.currentPlugins[pluginId]) : null;
        pluginStats.push({
            pluginId,
            bundleRowCount: bundleCount,
            currentRowCount: curCount,
            rowCountDelta: bundleCount !== null && curCount !== null ? bundleCount - curCount : null,
        });

        if (payload && typeof payload === "object") {
            const pObj = payload as Record<string, unknown>;
            const settings = (pObj.settings || pObj) as Record<string, unknown>;
            const dbRefs = settings?.dbRefs as Record<string, { avId?: string; docId?: string } | string> | undefined;
            if (dbRefs && typeof dbRefs === "object") {
                for (const [, ref] of Object.entries(dbRefs)) {
                    const avId = typeof ref === "string" ? ref : ref?.avId;
                    const docId = typeof ref === "object" ? ref?.docId : undefined;
                    if (avId && options?.knownLiveAvIds && !options.knownLiveAvIds.has(avId)) {
                        brokenRefs.push({ pluginId, refType: "avId", refId: avId, reason: "avId_not_found_in_target_host" });
                    }
                    if (docId && options?.knownLiveDocIds && !options.knownLiveDocIds.has(docId)) {
                        brokenRefs.push({ pluginId, refType: "docId", refId: docId, reason: "docId_not_found_in_target_host" });
                    }
                }
            }
        }
    }

    return {
        valid: true,
        schemaVersion: 2,
        exportedAt: bundle.exportedAt,
        configuredSecretSlots: [...bundle.configuredSecretSlots],
        pluginCount: pluginStats.length,
        pluginStats,
        brokenRefs,
    };
}

export interface DrRestoreResult {
    restored: boolean;
    status: "completed" | "rolled_back" | "partial_failure";
    preRestoreSnapshotPath: string;
    restoredPlugins: string[];
    skippedPlugins: string[];
    secretSlotsToRebind: string[];
    failedPlugins?: Array<{ pluginId: string; error: string }>;
    rolledBackPlugins?: string[];
    rollbackFailedPlugins?: Array<{ pluginId: string; error: string }>;
}

/**
 * DR 选择性恢复：
 * - 先过 verifyDrBundleV2（损坏/缺件 100% DR-FAIL-CLOSED）
 * - 恢复前先写 pre-restore-<ts>.json 保护快照
 * - 支持 selectedPlugins 选择性恢复
 * - 多分片恢复后片失败时，自动尝试用预恢复快照回滚已生效分片，并如实报告回滚/部分失败状态
 * - 绝不覆盖本机 setSecrets，返回 secretSlotsToRebind 供引导重绑
 */
export async function restoreDrBundleV2(
    transport: SiyuanMigrationTransport,
    rawJsonString: string,
    options?: {
        storagePrefix?: string;
        selectedPlugins?: string[];
        currentPluginsState?: Record<string, unknown>;
        applyPluginPayload?: (pluginId: string, payload: unknown, store: MigrationStorageStore) => Promise<void>;
        rollbackPluginPayload?: (pluginId: string, prevState: unknown, store: MigrationStorageStore) => Promise<void>;
        nowTs?: number;
    }
): Promise<DrRestoreResult> {
    const bundle = verifyDrBundleV2(rawJsonString);
    const store = new MigrationStorageStore(transport, options?.storagePrefix);
    const ts = options?.nowTs ?? Date.now();
    const preRestoreSnapshotPath = `pre-restore-${ts}.json`;

    const preStateSnapshot: Record<string, unknown> = { ...(options?.currentPluginsState || {}) };
    const selectedSet = options?.selectedPlugins ? new Set(options.selectedPlugins) : null;

    if (!options?.applyPluginPayload) {
        for (const pluginId of Object.keys(bundle.plugins)) {
            if (selectedSet && !selectedSet.has(pluginId)) continue;
            if (!(pluginId in preStateSnapshot)) {
                try {
                    const prev = await store.getJsonFresh<unknown>(`restored-${pluginId}.json`);
                    if (prev && prev.obj !== undefined) preStateSnapshot[pluginId] = prev.obj;
                } catch { /* best-effort snapshot capture */ }
            }
        }
    }

    await store.putJson(preRestoreSnapshotPath, {
        capturedAt: new Date(ts).toISOString(),
        currentPluginsState: preStateSnapshot,
    });

    const restoredPlugins: string[] = [];
    const skippedPlugins: string[] = [];
    const failedPlugins: Array<{ pluginId: string; error: string }> = [];

    for (const [pluginId, payload] of Object.entries(bundle.plugins)) {
        if (selectedSet && !selectedSet.has(pluginId)) {
            skippedPlugins.push(pluginId);
            continue;
        }
        try {
            if (typeof options?.applyPluginPayload === "function") {
                await options.applyPluginPayload(pluginId, payload, store);
            } else {
                await store.putJson(`restored-${pluginId}.json`, payload);
            }
            restoredPlugins.push(pluginId);
        } catch (err) {
            failedPlugins.push({
                pluginId,
                error: err instanceof Error ? err.message : String(err),
            });
            break;
        }
    }

    if (failedPlugins.length > 0) {
        let loadedPreSnapshot: Record<string, unknown> = preStateSnapshot;
        try {
            const fromDisk = await store.getJsonFresh<{ currentPluginsState?: Record<string, unknown> }>(preRestoreSnapshotPath);
            if (fromDisk?.obj?.currentPluginsState && typeof fromDisk.obj.currentPluginsState === "object") {
                loadedPreSnapshot = fromDisk.obj.currentPluginsState;
            }
        } catch { /* keep in-memory preStateSnapshot */ }

        const rolledBackPlugins: string[] = [];
        const rollbackFailedPlugins: Array<{ pluginId: string; error: string }> = [];
        const remainingRestored: string[] = [];

        for (const pid of [...restoredPlugins].reverse()) {
            const hasPrev = Object.prototype.hasOwnProperty.call(loadedPreSnapshot, pid);
            const prevVal = loadedPreSnapshot[pid];
            try {
                if (typeof options?.rollbackPluginPayload === "function") {
                    await options.rollbackPluginPayload(pid, prevVal, store);
                    rolledBackPlugins.push(pid);
                } else if (typeof options?.applyPluginPayload === "function") {
                    if (hasPrev) {
                        await options.applyPluginPayload(pid, prevVal, store);
                        rolledBackPlugins.push(pid);
                    } else {
                        remainingRestored.push(pid);
                        rollbackFailedPlugins.push({ pluginId: pid, error: "missing_pre_restore_state" });
                    }
                } else if (hasPrev) {
                    await store.putJson(`restored-${pid}.json`, prevVal);
                    rolledBackPlugins.push(pid);
                } else {
                    remainingRestored.push(pid);
                    rollbackFailedPlugins.push({ pluginId: pid, error: "missing_pre_restore_state" });
                }
            } catch (rbErr) {
                remainingRestored.push(pid);
                rollbackFailedPlugins.push({
                    pluginId: pid,
                    error: rbErr instanceof Error ? rbErr.message : String(rbErr),
                });
            }
        }

        const allRolledBack = rollbackFailedPlugins.length === 0;
        return {
            restored: false,
            status: allRolledBack ? "rolled_back" : "partial_failure",
            preRestoreSnapshotPath,
            restoredPlugins: remainingRestored.reverse(),
            skippedPlugins,
            secretSlotsToRebind: [...bundle.configuredSecretSlots],
            failedPlugins,
            rolledBackPlugins,
            ...(rollbackFailedPlugins.length > 0 ? { rollbackFailedPlugins } : {}),
        };
    }

    return {
        restored: true,
        status: "completed",
        preRestoreSnapshotPath,
        restoredPlugins,
        skippedPlugins,
        secretSlotsToRebind: [...bundle.configuredSecretSlots],
    };
}
