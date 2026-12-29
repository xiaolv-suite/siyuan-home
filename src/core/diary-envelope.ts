/**
 * 小驴管家 · 思源 v3.8.12 日记原子写与分片同步自愈引擎 (diary-envelope.ts)
 *
 * 对齐 doc#20 v4 & lv-diary-envelope.ts：
 * 1. dataType: "dom" 单次原子 NodeListItem 写入 + blockial.go:499 全小写连字符 custom-lv-* 合法性校验；
 * 2. 两步兼容路径缺失持久 committedBlockId 严格 Fail-Closed（不认领同文手写块、不自动删、不重插）；
 * 3. 双日期口径（custom-lv-biz-date vs custom-lv-recorded-at）及历史补记策略；
 * 4. 按写入月（recordedAt）分片 events/<deviceId>-YYYY-MM.json + (deviceId, shardMonth) 水位与缺口追踪；
 * 5. 显式 tombstone + (eventId, revision, managedTextHash) 三指纹核验与冲突审查队列；
 * 6. 显式 LIMIT Keyset 分页 SQL 查询 + 实时 .sy getBlockDOM 存活性核验；
 * 7. 7 大现实复杂场景（退款/互转/AA分摊/固定账单/多币种/票据附件/证件换证链）标量契约。
 */

import {
    appendBlockDom,
    updateBlockDom,
    deleteBlock,
    getBlockDOM,
    getBlockAttrs,
    setBlockAttrs,
    sql,
    getFileText,
    putFileText,
    newSiYuanId,
    listNotebooks,
    createDocWithMd,
    post,
    hasCustomTransport,
    getTransportScope,
    isWriteResultUnknown,
    KernelError,
    type NotebookInfo,
} from "./siyuan";
import { assertBlockAcceptsWrite } from "./encrypted-notebook";
import { mapConcurrent } from "@/libs/core/lv-concurrency";
import {
    ensureXiaolvDiaryZone,
    findTodayDailyNoteProbe,
    findOrCreateTodayDailyNoteDocId,
    withDailyNoteLock,
} from "@/libs/lv-notice-kit";
import { isRegisteredEcosystemNotebook } from "./ecosystem-notebooks";
import { recordSyncReconcileFailure } from "./sync-reconcile-diagnostics";

export const CUSTOM_IAL_NAME_REGEX = /^custom-[a-z][a-z0-9-]*$/;
export const DEFAULT_SQL_PAGE_SIZE = 100;
export const HOME_STORAGE_PREFIX = "/data/storage/petal/siyuan-home";

export class DiaryAttributeValidationError extends Error {
    constructor(message: string) {
        super(`[DIARY-ATTR-INVALID] ${message}`);
        this.name = "DiaryAttributeValidationError";
    }
}

export class DiaryReadbackVerificationError extends Error {
    constructor(message: string) {
        super(`[DIARY-READBACK-FAILED] ${message}`);
        this.name = "DiaryReadbackVerificationError";
    }
}

export type DiaryCorruptCode = "DIARY_SHARD_CORRUPT" | "DIARY_STATE_CORRUPT" | "DIARY_STATE_VERSION";

/** 坏分片 / 坏对账状态：带可识别 code 与 path，供上层记录隔离舱与导出原件，不得静默当空分片。 */
export class DiaryCorruptError extends Error {
    readonly code: DiaryCorruptCode;
    readonly path: string;
    readonly reason: string;

    constructor(code: DiaryCorruptCode, path: string, message: string, reason?: string) {
        super(message);
        this.name = "DiaryCorruptError";
        this.code = code;
        this.path = path;
        this.reason = reason ?? message;
    }
}

export function isDiaryCorruptError(value: unknown): value is DiaryCorruptError {
    return value instanceof DiaryCorruptError
        || Boolean(value && typeof value === "object"
            && typeof (value as { code?: unknown }).code === "string"
            && (value as { code: string }).code.startsWith("DIARY_"));
}

export class DiaryShardWriteError extends Error {
    readonly blockId?: string;
    readonly eventId?: string;
    readonly docId?: string;
    readonly op: "upsert" | "tombstone";
    readonly cause?: unknown;

    constructor(
        message: string,
        meta: { blockId?: string; eventId?: string; docId?: string; op: "upsert" | "tombstone"; cause?: unknown },
    ) {
        super(message);
        this.name = "DiaryShardWriteError";
        this.blockId = meta.blockId;
        this.eventId = meta.eventId;
        this.docId = meta.docId;
        this.op = meta.op;
        this.cause = meta.cause;
    }
}

export interface BlockDomResult {
    id: string;
    dom: string;
}

export interface AppendOperationItem {
    id?: string;
    data?: string;
    action?: string;
}

export interface AppendTransactionResult {
    doOperations?: AppendOperationItem[];
}

export interface SiyuanDiaryTransport {
    appendBlock: (
        parentID: string,
        data: string,
        dataType: "dom" | "markdown",
    ) => Promise<AppendTransactionResult[] | unknown>;
    insertBlock?: (
        previousID: string,
        data: string,
        dataType: "dom" | "markdown",
        parentID?: string,
    ) => Promise<AppendTransactionResult[] | unknown>;
    getChildBlocks?: (
        id: string,
    ) => Promise<Array<{ id: string; type?: string; subType?: string; subtype?: string; content?: string; markdown?: string; ial?: string }>>;
    updateBlock: (id: string, data: string, dataType: "dom") => Promise<unknown>;
    deleteBlock: (id: string) => Promise<unknown>;
    getBlockDOM: (id: string) => Promise<BlockDomResult | null>;
    getBlockAttrs: (id: string) => Promise<Record<string, string> | null>;
    setBlockAttrs: (id: string, attrs: Record<string, string | null>) => Promise<unknown>;
    sql: (stmt: string) => Promise<Array<Record<string, unknown>>>;
    getFileText: (filePath: string) => Promise<string>;
    putFile: (filePath: string, contentString: string) => Promise<unknown>;
    readDir?: (dirPath: string) => Promise<Array<{ name: string; isDir?: boolean }>>;
    removeFile?: (filePath: string) => Promise<unknown>;
}

export interface TwoStepIntentRecord {
    op: "intent";
    eventId: string;
    expectedDocId: string;
    text: string;
    attrs: Record<string, string>;
    committedBlockId: string | null;
    settled: boolean;
}

export interface PendingConfirmItem {
    eventId: string;
    expectedDocId: string;
    reason: string;
    committedBlockId?: string | null;
}

export interface ShardEventRecord {
    eventId: string;
    revision: number;
    seq: number;
    op: "upsert" | "patch" | "tombstone";
    bizDate: string;
    recordedAt?: string;
    deletedAt?: string;
    updatedAt: string;
    module: string;
    action: string;
    target: string;
    avId?: string;
    amount?: string;
    blockId: string;
    managedText?: string;
    managedTextHash: string;
    extraAttrs?: Record<string, string>;
    supersededSeqs?: number[];
}

export interface SyncCursorState {
    ackedSeq: number;
    gaps: number[];
    seenSeqs: number[];
    fileHash: string | null;
}

export interface AppliedRevisionEntry {
    revision: number;
    updatedAt: string;
    deviceId: string;
    op: "upsert" | "patch" | "tombstone";
    blockId: string | null;
    managedTextHash: string;
    projectedBefore: boolean;
}

export interface DiaryConflictItem {
    kind:
        | "missing_projected_block_without_tombstone"
        | "tombstone_user_edited_block_protected"
        | "patch_user_edited_block_protected";
    eventId: string;
    deviceId?: string;
    shardMonth?: string;
    blockId?: string;
    reason?: string;
    expectedHash?: string;
    actualHash?: string;
    actualContent?: string;
    /** 因用户已手工编辑原块而被保护时，保留本次托管更新文本/哈希，避免新内容丢失 */
    incomingManagedText?: string;
    incomingManagedTextHash?: string;
}

export interface ReconcileEngineState {
    autoBackfillOnMissing: boolean;
    syncCursors: Record<string, Record<string, SyncCursorState>>;
    appliedRevisions: Map<string, AppliedRevisionEntry>;
    conflictQueue: DiaryConflictItem[];
}

export function createReconcileEngineState(options?: {
    autoBackfillOnMissing?: boolean;
}): ReconcileEngineState {
    return {
        autoBackfillOnMissing: options?.autoBackfillOnMissing === true,
        syncCursors: {},
        appliedRevisions: new Map(),
        conflictQueue: [],
    };
}

export interface PersistedReconcileState {
    version: 1;
    autoBackfillOnMissing: boolean;
    syncCursors: Record<string, Record<string, SyncCursorState>>;
    appliedRevisions: Record<string, AppliedRevisionEntry>;
    conflictQueue: DiaryConflictItem[];
}

export function serializeReconcileEngineState(state: ReconcileEngineState): PersistedReconcileState {
    return {
        version: 1,
        autoBackfillOnMissing: state.autoBackfillOnMissing === true,
        syncCursors: state.syncCursors ?? {},
        appliedRevisions: Object.fromEntries(state.appliedRevisions.entries()),
        conflictQueue: Array.isArray(state.conflictQueue) ? state.conflictQueue : [],
    };
}

export function deserializeReconcileEngineState(
    raw: unknown,
    options?: { autoBackfillOnMissing?: boolean },
): ReconcileEngineState {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
        throw new DiaryCorruptError(
            "DIARY_STATE_CORRUPT",
            "reconcile-state.json",
            "[DIARY-STATE-CORRUPT] Reconcile state is not a JSON object",
            "Reconcile state is not a JSON object",
        );
    }
    const obj = raw as Partial<PersistedReconcileState>;
    if (obj.version !== undefined && obj.version !== 1) {
        throw new DiaryCorruptError(
            "DIARY_STATE_VERSION",
            "reconcile-state.json",
            `[DIARY-STATE-VERSION] Unsupported reconcile state version: ${String(obj.version)}`,
            `Unsupported reconcile state version: ${String(obj.version)}`,
        );
    }
    const state = createReconcileEngineState({
        autoBackfillOnMissing: options?.autoBackfillOnMissing ?? (obj.autoBackfillOnMissing === true),
    });
    if (obj.syncCursors && typeof obj.syncCursors === "object" && !Array.isArray(obj.syncCursors)) {
        state.syncCursors = obj.syncCursors;
    }
    if (obj.appliedRevisions && typeof obj.appliedRevisions === "object" && !Array.isArray(obj.appliedRevisions)) {
        for (const [k, v] of Object.entries(obj.appliedRevisions)) {
            if (v && typeof v === "object") {
                state.appliedRevisions.set(k, v as AppliedRevisionEntry);
            }
        }
    }
    if (Array.isArray(obj.conflictQueue)) {
        state.conflictQueue = [...obj.conflictQueue];
    }
    return state;
}

export async function loadReconcileState(
    transport: Pick<SiyuanDiaryTransport, "getFileText">,
    storagePrefix: string,
    options?: { autoBackfillOnMissing?: boolean },
): Promise<ReconcileEngineState> {
    const statePath = `${storagePrefix}/reconcile-state.json`;
    try {
        const txt = await transport.getFileText(statePath);
        let parsed: unknown;
        try {
            parsed = JSON.parse(txt);
        } catch (parseErr) {
            throw new DiaryCorruptError(
                "DIARY_STATE_CORRUPT",
                "reconcile-state.json",
                `[DIARY-STATE-CORRUPT] Reconcile state is not valid JSON: ${parseErr instanceof Error ? parseErr.message : String(parseErr)}`,
                "not valid JSON",
            );
        }
        return deserializeReconcileEngineState(parsed, options);
    } catch (err) {
        if (isConfirmedFileNotFoundError(err)) {
            return createReconcileEngineState({ autoBackfillOnMissing: options?.autoBackfillOnMissing === true });
        }
        throw err instanceof Error ? err : new Error(String(err));
    }
}

export async function saveReconcileState(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile">,
    storagePrefix: string,
    state: ReconcileEngineState,
): Promise<{ statePath: string; fileHash: string }> {
    const statePath = `${storagePrefix}/reconcile-state.json`;
    const serialized = JSON.stringify(serializeReconcileEngineState(state), null, 2);
    const expectedHash = sha256Hex(serialized);
    await transport.putFile(statePath, serialized);
    const readBack = await transport.getFileText(statePath);
    if (sha256Hex(readBack) !== expectedHash) {
        throw new DiaryReadbackVerificationError(`Reconcile state readback hash mismatch for ${statePath}`);
    }
    return { statePath, fileHash: expectedHash };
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
        const c = str.charCodeAt(i);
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
                0x80 | (cp & 0x3f),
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

export function escapeXmlAttr(value: string): string {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

export function escapeSqlLiteral(value: string): string {
    return String(value).replace(/'/g, "''");
}

export function validateCustomAttrName(name: string): string {
    if (typeof name !== "string" || !CUSTOM_IAL_NAME_REGEX.test(name)) {
        throw new DiaryAttributeValidationError(
            `Illegal custom attribute name "${name}"; must match ${CUSTOM_IAL_NAME_REGEX.source} (lowercase + hyphens only)`,
        );
    }
    return name;
}

export function validateCustomAttrs(attrs: Record<string, string>): Record<string, string> {
    if (!attrs || typeof attrs !== "object") {
        throw new DiaryAttributeValidationError("attrs must be a non-null object");
    }
    const clean: Record<string, string> = {};
    for (const [k, v] of Object.entries(attrs)) {
        validateCustomAttrName(k);
        if (v === undefined || v === null) {
            throw new DiaryAttributeValidationError(`Attribute "${k}" value cannot be null/undefined in DOM write`);
        }
        clean[k] = String(v);
    }
    return clean;
}

export function buildDiaryListItemDom(params: {
    blockId: string;
    text: string;
    attrs: Record<string, string>;
}): string {
    if (!params.blockId || !/^[a-zA-Z0-9-]+$/.test(params.blockId)) {
        throw new DiaryAttributeValidationError(`Invalid blockId: "${params.blockId}"`);
    }
    const validAttrs = validateCustomAttrs(params.attrs);
    const attrStr = Object.entries(validAttrs)
        .map(([k, v]) => `${k}="${escapeXmlAttr(v)}"`)
        .join(" ");
    const attrsPart = attrStr ? ` ${attrStr}` : "";
    return `<div data-type="NodeParagraph" data-node-id="${escapeXmlAttr(params.blockId)}"${attrsPart}><div contenteditable="true">${escapeXmlAttr(params.text)}</div></div>`;
}

export function buildDiaryListDom(params: {
    blockId: string;
    text: string;
    attrs: Record<string, string>;
}): string {
    return buildDiaryListItemDom(params);
}

export function extractListItemIdFromOpData(op: AppendOperationItem | undefined | null): string | null {
    const data = op?.data || "";
    const m =
        data.match(/data-node-id="([^"]+)"[^>]*data-type="(?:NodeParagraph|NodeListItem)"/i) ||
        data.match(/data-type="(?:NodeParagraph|NodeListItem)"[^>]*data-node-id="([^"]+)"/i) ||
        data.match(/data-node-id="([^"]+)"/i);
    return m ? m[1] : op?.id || null;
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

export function parseIalAttributes(ial: string | undefined | null): Record<string, string> {
    const out: Record<string, string> = {};
    if (!ial) return out;
    const rx = /([a-z0-9-]+)="((?:\\"|[^"])*)"/gi;
    let m: RegExpExecArray | null;
    while ((m = rx.exec(ial)) !== null) {
        out[m[1]] = m[2].replace(/\\"/g, '"').replace(/&quot;/g, '"').replace(/&amp;/g, "&");
    }
    return out;
}

export function createSiyuanDiaryTransport(plugin?: { data?: Record<string, unknown> }): SiyuanDiaryTransport {
    return {
        appendBlock: (parentID, data, dataType) =>
            dataType === "dom"
                ? appendBlockDom(parentID, data)
                : assertBlockAcceptsWrite(parentID).then(() =>
                      import("./siyuan-transport").then((m) =>
                          m.post<any>("/api/block/appendBlock", { dataType: "markdown", parentID, data }, { retries: 0 }),
                      ),
                  ),
        insertBlock: (previousID, data, dataType, parentID) =>
            assertBlockAcceptsWrite(parentID || previousID).then(() =>
                import("./siyuan-transport").then((m) =>
                    m.post<any>(
                        "/api/block/insertBlock",
                        {
                            dataType: dataType === "dom" ? "dom" : "markdown",
                            previousID,
                            ...(parentID ? { parentID } : {}),
                            data,
                        },
                        { retries: 0 },
                    ),
                ),
            ),
        getChildBlocks: (id) =>
            import("./siyuan-transport").then((m) =>
                m.post<any>("/api/block/getChildBlocks", { id }, { retries: 0 }).then((d) => (Array.isArray(d) ? d : [])),
            ),
        updateBlock: (id, data) => updateBlockDom(id, data),
        deleteBlock: (id) => deleteBlock(id),
        getBlockDOM: (id) => getBlockDOM(id),
        getBlockAttrs: (id) => getBlockAttrs(id),
        setBlockAttrs: (id, attrs) => setBlockAttrs(id, attrs),
        sql: (stmt) => sql(stmt),
        getFileText: async (filePath) => {
            // B4：读取前主动清 this.data[key]，规避思源删除/同步后内存旧值
            if (plugin?.data) {
                const base = filePath.split("/").pop();
                if (base) delete plugin.data[base];
                const rel = filePath.replace(`${HOME_STORAGE_PREFIX}/`, "");
                delete plugin.data[rel];
            }
            return getFileText(filePath);
        },
        putFile: (filePath, contentString) => putFileText(filePath, contentString),
        readDir: (dirPath) =>
            import("./siyuan-transport").then((m) =>
                m.post<any>("/api/file/readDir", { path: dirPath }, { retries: 0 }).then((d) => (Array.isArray(d) ? d : [])),
            ),
        removeFile: (filePath) =>
            import("./siyuan-transport").then((m) =>
                m.post<any>("/api/file/removeFile", { path: filePath }, { retries: 0 }),
            ),
    };
}

function buildDiaryZonePostFn(transport: SiyuanDiaryTransport) {
    return async (endpoint: string, payload: Record<string, unknown>): Promise<{ code: number; msg?: string; data?: any }> => {
        try {
            if (endpoint === "/api/block/getChildBlocks") {
                const data = transport.getChildBlocks ? await transport.getChildBlocks(String(payload.id || "")) : [];
                return { code: 0, data };
            }
            if (endpoint === "/api/query/sql") {
                const data = await transport.sql(String(payload.stmt || ""));
                return { code: 0, data };
            }
            if (endpoint === "/api/block/getBlockDOM") {
                const data = await transport.getBlockDOM(String(payload.id || ""));
                return { code: 0, data };
            }
            if (endpoint === "/api/attr/getBlockAttrs") {
                const data = await transport.getBlockAttrs(String(payload.id || ""));
                return { code: 0, data };
            }
            if (endpoint === "/api/attr/setBlockAttrs") {
                await transport.setBlockAttrs(String(payload.id || ""), (payload.attrs || {}) as Record<string, string | null>);
                return { code: 0, data: null };
            }
            if (endpoint === "/api/block/appendBlock") {
                const raw = await transport.appendBlock(
                    String(payload.parentID || ""),
                    String(payload.data || ""),
                    payload.dataType === "dom" ? "dom" : "markdown",
                );
                const data = typeof raw === "string" && raw ? [{ doOperations: [{ id: raw }] }] : raw;
                return { code: 0, data };
            }
            return { code: -1, msg: `unsupported endpoint ${endpoint}` };
        } catch (err) {
            return { code: -1, msg: err instanceof Error ? err.message : String(err) };
        }
    };
}

async function listDiaryZoneChildren(
    transport: SiyuanDiaryTransport,
    docId: string,
    zoneHeadingId: string,
    headingLevel: number,
): Promise<Array<{ id: string; type?: string; subType?: string; subtype?: string; content?: string; markdown?: string; ial?: string }>> {
    if (typeof transport.getChildBlocks !== "function") return [];
    const children = (await transport.getChildBlocks(docId)) || [];
    const zoneIdx = children.findIndex((c) => c?.id === zoneHeadingId);
    if (zoneIdx < 0) return [];
    const inZone: Array<{ id: string; type?: string; subType?: string; subtype?: string; content?: string; markdown?: string; ial?: string }> = [];
    for (let i = zoneIdx + 1; i < children.length; i++) {
        const ch = children[i];
        if (!ch) continue;
        const sub = String(ch.subType || ch.subtype || "");
        if (ch.type === "h" || /^h[1-6]$/i.test(sub)) {
            const m = sub.match(/^h([1-6])$/i);
            const lvl = m ? Number(m[1]) : 6;
            if (lvl <= headingLevel) break;
        }
        inZone.push(ch);
    }
    return inZone;
}

async function findConfirmedBlockInDiaryZone(
    transport: SiyuanDiaryTransport,
    docId: string,
    zone: { zoneHeadingId: string; headingLevel: number },
    opts: { receiptId?: string; blockId?: string; eventId?: string },
): Promise<{ confirmed: boolean; zoneChildId?: string; matchedBlockId?: string }> {
    const zoneChildren = await listDiaryZoneChildren(transport, docId, zone.zoneHeadingId, zone.headingLevel);
    if (zoneChildren.length === 0) return { confirmed: false };
    const zoneIds = new Set(zoneChildren.map((c) => String(c.id || "")).filter(Boolean));

    if (opts.receiptId) {
        if (zoneIds.has(opts.receiptId)) {
            return { confirmed: true, zoneChildId: opts.receiptId, matchedBlockId: opts.blockId || opts.receiptId };
        }
        return { confirmed: false };
    }

    for (const ch of zoneChildren) {
        const chId = String(ch.id || "");
        if (!chId) continue;
        if (opts.blockId && chId === opts.blockId) {
            return { confirmed: true, zoneChildId: chId, matchedBlockId: chId };
        }
        if (opts.eventId) {
            const ialAttrs = parseIalAttributes(ch.ial);
            if (ialAttrs["custom-lv-event-id"] === opts.eventId) {
                return { confirmed: true, zoneChildId: chId, matchedBlockId: chId };
            }
        }
    }

    // 真实 SiYuan 内核下 NodeList 包裹 NodeListItem：检查列表子块或父块是否在折叠区内
    if (opts.blockId) {
        const liveDom = await transport.getBlockDOM(opts.blockId).catch(() => null);
        if (liveDom && liveDom.id === opts.blockId) {
            const rows = await transport
                .sql(`SELECT id, parent_id, root_id FROM blocks WHERE id = '${escapeSqlLiteral(opts.blockId)}' LIMIT 1`)
                .catch(() => []);
            const parentId = rows?.[0]?.parent_id ? String(rows[0].parent_id) : "";
            if (parentId && zoneIds.has(parentId)) {
                return { confirmed: true, zoneChildId: parentId, matchedBlockId: opts.blockId };
            }
            const reversedChildren = [...zoneChildren].reverse();
            const childDoms = await mapConcurrent(
                reversedChildren,
                async (child) => {
                    const chId = String(child.id || "");
                    if (!chId) return null;
                    const chDom = await transport.getBlockDOM(chId).catch(() => null);
                    return { chId, chDom };
                },
                4,
            );
            for (const entry of childDoms) {
                if (entry?.chDom?.dom && entry.chDom.dom.includes(`data-node-id="${opts.blockId}"`)) {
                    return { confirmed: true, zoneChildId: entry.chId, matchedBlockId: opts.blockId };
                }
            }
        }
    }

    if (opts.eventId) {
        const liveByEvent = await findLiveBlocksByEventId(transport, opts.eventId).catch(() => []);
        if (liveByEvent.length > 0) {
            const reversedChildren = [...zoneChildren].reverse();
            const [parentChecks, childDoms] = await Promise.all([
                mapConcurrent(
                    liveByEvent,
                    async (row) => {
                        if (zoneIds.has(row.id)) return { row, parentId: "" };
                        const rows = await transport
                            .sql(`SELECT parent_id FROM blocks WHERE id = '${escapeSqlLiteral(row.id)}' LIMIT 1`)
                            .catch(() => []);
                        return { row, parentId: rows?.[0]?.parent_id ? String(rows[0].parent_id) : "" };
                    },
                    4,
                ),
                mapConcurrent(
                    reversedChildren,
                    async (child) => {
                        const chId = String(child.id || "");
                        if (!chId) return null;
                        const chDom = await transport.getBlockDOM(chId).catch(() => null);
                        return { chId, chDom };
                    },
                    4,
                ),
            ]);
            for (const { row, parentId } of parentChecks) {
                if (zoneIds.has(row.id)) {
                    return { confirmed: true, zoneChildId: row.id, matchedBlockId: row.id };
                }
                if (parentId && zoneIds.has(parentId)) {
                    return { confirmed: true, zoneChildId: parentId, matchedBlockId: row.id };
                }
                for (const entry of childDoms) {
                    if (entry?.chDom?.dom && (entry.chDom.dom.includes(`data-node-id="${row.id}"`) || entry.chDom.dom.includes(`custom-lv-event-id="${opts.eventId}"`))) {
                        return { confirmed: true, zoneChildId: entry.chId, matchedBlockId: row.id };
                    }
                }
            }
        }
    }

    return { confirmed: false };
}

async function appendDomInDiaryZone(
    transport: SiyuanDiaryTransport,
    docId: string,
    dom: string,
    useDiaryZone = true,
    meta?: { blockId?: string; eventId?: string },
): Promise<{ txRes?: AppendTransactionResult[]; zoneHeadingId?: string }> {
    if (!useDiaryZone) {
        const txRes = (await transport.appendBlock(docId, dom, "dom")) as AppendTransactionResult[] | undefined;
        return { txRes, zoneHeadingId: undefined };
    }

    // 极简内存单测传输层未实现 insertBlock/getChildBlocks 时保留传统路径
    if (typeof transport.insertBlock !== "function" || typeof transport.getChildBlocks !== "function") {
        const txRes = (await transport.appendBlock(docId, dom, "dom")) as AppendTransactionResult[] | undefined;
        return { txRes, zoneHeadingId: undefined };
    }

    const targetBlockId =
        meta?.blockId ||
        dom.match(/data-node-id="([^"]+)"[^>]*data-type="(?:NodeParagraph|NodeListItem)"/i)?.[1] ||
        dom.match(/data-type="(?:NodeParagraph|NodeListItem)"[^>]*data-node-id="([^"]+)"/i)?.[1] ||
        dom.match(/data-node-id="([^"]+)"/i)?.[1];
    const targetEventId = meta?.eventId || dom.match(/custom-lv-event-id="([^"]*)"/)?.[1];

    const zone = await ensureXiaolvDiaryZone(docId, { postFn: buildDiaryZonePostFn(transport) });
    const zoneHeadingId = zone.zoneHeadingId;

    // 幂等预检：若该事件/块已确认落于折叠区内（如上次重试回执丢失），直接复用，严禁双写
    if (targetEventId || targetBlockId) {
        const existingInZone = await findConfirmedBlockInDiaryZone(transport, docId, zone, {
            blockId: targetBlockId,
            eventId: targetEventId,
        });
        if (existingInZone.confirmed && existingInZone.zoneChildId) {
            return {
                txRes: [{ doOperations: [{ id: existingInZone.zoneChildId, data: dom }] }],
                zoneHeadingId,
            };
        }
    }

    let inserted: unknown;
    let insertErr: unknown = null;
    try {
        inserted = await transport.insertBlock(zone.anchorBlockId, dom, "dom", docId);
    } catch (err) {
        insertErr = err;
    }

    if (!insertErr && inserted && typeof inserted === "object" && !Array.isArray(inserted)) {
        const code = (inserted as { code?: unknown }).code;
        if (typeof code === "number" && code !== 0) {
            insertErr = new DiaryReadbackVerificationError(
                `insertBlock into diary zone ${zoneHeadingId} rejected with code=${code}`,
            );
        }
    }

    const firstOp = Array.isArray(inserted) ? (inserted as AppendTransactionResult[])[0]?.doOperations?.[0] : undefined;
    const receiptId = firstOp?.id ? String(firstOp.id) : undefined;

    if (!insertErr && receiptId) {
        const verified = await findConfirmedBlockInDiaryZone(transport, docId, zone, {
            receiptId,
            blockId: targetBlockId,
            eventId: targetEventId,
        });
        if (verified.confirmed) {
            return {
                txRes: inserted as AppendTransactionResult[],
                zoneHeadingId,
            };
        }
        throw new DiaryReadbackVerificationError(
            `insertBlock returned ${receiptId}, but block is not inside diary zone ${zoneHeadingId} of ${docId}; refusing root fallback`,
        );
    }

    // 回执缺 ID 或异常不明时先核对是否已实际落入折叠区内（防双写）；无法确认则显式失败抛出，绝不回落根末尾 appendBlock
    const recovered = await findConfirmedBlockInDiaryZone(transport, docId, zone, {
        blockId: targetBlockId,
        eventId: targetEventId,
    });
    if (recovered.confirmed && recovered.zoneChildId) {
        return {
            txRes: [{ doOperations: [{ id: recovered.zoneChildId, data: dom }] }],
            zoneHeadingId,
        };
    }

    const reason = insertErr instanceof Error
        ? insertErr.message
        : receiptId
          ? `unconfirmed zone placement for ${receiptId}`
          : "insertBlock receipt missing block ID and block not found in diary zone";
    throw new DiaryReadbackVerificationError(
        `Diary zone insert failed/unconfirmed in ${docId} (zone=${zoneHeadingId}): ${reason}; refusing root appendBlock fallback`,
    );
}

/**
 * 原子写入单条日记信封（dataType: "dom" NodeListItem），自动落入「#### 🐴 小驴记录」折叠区，并读回 live .sy 与属性核验 100% 一致
 */
export async function writeDiaryEnvelopeDom(
    transport: SiyuanDiaryTransport,
    params: {
        docId: string;
        blockId: string;
        text: string;
        attrs: Record<string, string>;
        useDiaryZone?: boolean;
    },
): Promise<{ blockId: string; listBlockId: string | null; verifiedAttrs: Record<string, string>; zoneHeadingId?: string }> {
    const validAttrs = validateCustomAttrs(params.attrs);
    const dom = buildDiaryListDom({
        blockId: params.blockId,
        text: params.text,
        attrs: validAttrs,
    });
    const { txRes, zoneHeadingId } = await appendDomInDiaryZone(
        transport,
        params.docId,
        dom,
        params.useDiaryZone !== false,
        { blockId: params.blockId, eventId: validAttrs["custom-lv-event-id"] },
    );
    const firstOp = Array.isArray(txRes) ? txRes?.[0]?.doOperations?.[0] : undefined;
    const listBlockId = firstOp?.id || null;
    const itemBlockId = extractListItemIdFromOpData(firstOp) || params.blockId;

    // 必须走实时 .sy getBlockDOM 验证存活性（getBlockAttrs 对已删块不报错！）
    const liveDom = await transport.getBlockDOM(itemBlockId);
    if (!liveDom || liveDom.id !== itemBlockId) {
        throw new DiaryReadbackVerificationError(`Live getBlockDOM missing for ${itemBlockId}`);
    }
    const actualAttrs = (await transport.getBlockAttrs(itemBlockId)) || {};
    for (const [k, v] of Object.entries(validAttrs)) {
        if (actualAttrs[k] !== v) {
            throw new DiaryReadbackVerificationError(
                `Attribute mismatch on ${itemBlockId} for ${k}: expected="${v}", actual="${actualAttrs[k] ?? ""}"`,
            );
        }
    }
    return { blockId: itemBlockId, listBlockId, verifiedAttrs: actualAttrs, zoneHeadingId };
}

/**
 * 两步兼容路径中断恢复：
 * - 若有持久 committedBlockId 且实时 .sy getBlockDOM 证实存在：补写属性并 settle；
 * - 若缺失持久 committedBlockId（或 live .sy 不存在）：严格 Fail-Closed！
 *   严禁按文本搜索认领手写块、严禁自动删除、严禁自动重插！
 */
export async function recoverTwoStepIntent(
    transport: SiyuanDiaryTransport,
    intent: TwoStepIntentRecord,
    pendingConfirmQueue: PendingConfirmItem[],
): Promise<{
    status: "already_settled" | "recovered" | "fail_closed_queued";
    blockId: string | null;
}> {
    if (intent.settled) {
        return { status: "already_settled", blockId: intent.committedBlockId };
    }
    if (!intent.committedBlockId) {
        pendingConfirmQueue.push({
            eventId: intent.eventId,
            expectedDocId: intent.expectedDocId,
            reason: "missing_committed_block_id_fail_closed",
            committedBlockId: null,
        });
        return { status: "fail_closed_queued", blockId: null };
    }

    const validAttrs = validateCustomAttrs(intent.attrs);
    let liveDom: BlockDomResult | null = null;
    try {
        liveDom = await transport.getBlockDOM(intent.committedBlockId);
    } catch {
        liveDom = null;
    }
    if (!liveDom || liveDom.id !== intent.committedBlockId) {
        pendingConfirmQueue.push({
            eventId: intent.eventId,
            expectedDocId: intent.expectedDocId,
            reason: "committed_block_not_found_in_live_sy_fail_closed",
            committedBlockId: intent.committedBlockId,
        });
        return { status: "fail_closed_queued", blockId: null };
    }

    await transport.setBlockAttrs(intent.committedBlockId, validAttrs);
    intent.settled = true;
    return { status: "recovered", blockId: intent.committedBlockId };
}

/**
 * 写入月分片：YYYY-MM 严格取 recordedAt（写入月），绝不取 bizDate（业务发生月）
 */
export function getWriteShardMonth(recordedAt: string): string {
    const raw = String(recordedAt || "").trim();
    const m = raw.match(/^(\d{4}-\d{2})-/);
    if (!m) {
        throw new Error(`[DIARY-SHARD-INVALID-DATE] Invalid recordedAt timestamp: "${recordedAt}"`);
    }
    return m[1];
}

const shardWriteLocks = new Map<string, Promise<unknown>>();
const MAX_SHARD_APPEND_ATTEMPTS = 3;

function withShardWriteLock<T>(shardPath: string, fn: () => Promise<T>): Promise<T> {
    const runInModuleQueue = (): Promise<T> => {
        const prev = shardWriteLocks.get(shardPath) ?? Promise.resolve();
        const next = prev.catch(() => undefined).then(fn);
        const marker = next.catch(() => undefined);
        shardWriteLocks.set(shardPath, marker);
        void marker.finally(() => {
            if (shardWriteLocks.get(shardPath) === marker) {
                shardWriteLocks.delete(shardPath);
            }
        });
        return next;
    };

    const navLocks =
        typeof navigator !== "undefined"
            ? (navigator as Navigator & {
                  locks?: {
                      request: <R>(name: string, cb: (lock: unknown) => Promise<R> | R) => Promise<R>;
                  };
              }).locks
            : undefined;
    if (navLocks && typeof navLocks.request === "function") {
        return navLocks.request(`xiaolv-home-diary:${shardPath}`, () => runInModuleQueue());
    }
    return runInModuleQueue();
}

export function isConfirmedFileNotFoundError(err: unknown): boolean {
    if (err instanceof KernelError) {
        return (
            err.code === 404 ||
            /\b(?:404|ENOENT)\b|file\s+not\s+found|no\s+such\s+file|does\s+not\s+exist|not\s+exist|not\s*found|不存在|找不到/i.test(
                err.kernelMsg,
            )
        );
    }
    if (err && typeof err === "object") {
        const rec = err as { code?: unknown; status?: unknown };
        if (rec.code === "ENOENT" || rec.code === 404 || rec.status === 404) {
            return true;
        }
    }
    if (err instanceof Error && !(err instanceof SyntaxError)) {
        return /^(?:404|ENOENT)$|\bHTTP\s*404\b|\bENOENT\b|file\s+not\s+found|no\s+such\s+file|does\s+not\s+exist|not\s+exist|不存在|找不到/i.test(
            err.message,
        );
    }
    return false;
}

export const DIARY_SHARD_DEBOUNCE_MS = 2000;
export const DIARY_SHARD_MAX_BATCH = 10;
export const SHARD_BACKUP_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const HIGH_RISK_DIARY_OPS = new Set(["tombstone"]);
const HIGH_RISK_DIARY_ACTIONS = new Set([
    "reset",
    "suspend",
    "delete",
    "remove",
    "dispose",
    "close",
    "terminate",
    "disable",
]);

export interface ShardAppendResult {
    shardPath: string;
    shardMonth: string;
    fileHash: string;
    count: number;
    seq: number;
}

export interface ShardCompactionBackupEnvelope {
    schemaVersion: 1;
    kind: "shard_compact_backup" | "conflict_copy_backup";
    shardPath: string;
    deviceId: string;
    shardMonth: string;
    createdAt: number;
    expiresAt: number;
    sha256: string;
    records: ShardEventRecord[];
}

export interface ShardCompactionSummary {
    deviceId: string;
    shardMonth: string;
    shardPath: string;
    skippedUnchanged: boolean;
    beforeCount: number;
    afterCount: number;
    removedRevisions: number;
    backupPath?: string;
    backupSha256?: string;
    backupExpiresAt?: number;
}

export interface ConflictCopyReplaySummary {
    scannedFiles: number;
    conflictFilesFound: number;
    replayedFiles: number;
    replayedEvents: number;
    skippedDuplicates: number;
    /** 因目标块已被用户手工编辑而跳过覆盖并记入 conflictQueue 的事件数 */
    skippedUserEdited: number;
    conflictsQueued: number;
    removedFiles: string[];
    errors: Array<{ file: string; error: string }>;
}

export function isHighRiskShardRecord(record: Pick<ShardEventRecord, "op" | "action">): boolean {
    if (HIGH_RISK_DIARY_OPS.has(String(record.op || "").toLowerCase())) return true;
    const action = String(record.action || "").toLowerCase();
    return HIGH_RISK_DIARY_ACTIONS.has(action);
}

const shardEventKeyOf = (r: { eventId?: string; revision?: number; op?: string }) =>
    `${String(r.eventId || "")}::${Number(r.revision || 0)}::${String(r.op || "")}`;

export async function appendShardRecordsBatch(
    transport: SiyuanDiaryTransport,
    storagePrefix: string,
    deviceId: string,
    batch: Array<Omit<ShardEventRecord, "seq"> & { seq?: number }>,
): Promise<{
    shardPath: string;
    shardMonth: string;
    fileHash: string;
    count: number;
    seqs: number[];
}> {
    if (!batch || batch.length === 0) {
        throw new Error("[DIARY-SHARD-EMPTY-BATCH] Batch must contain at least one record");
    }
    const first = batch[0];
    const timestamp = first.recordedAt || first.deletedAt || first.updatedAt;
    const shardMonth = getWriteShardMonth(timestamp);
    const shardPath = `${storagePrefix}/events/${deviceId}-${shardMonth}.json`;

    return withShardWriteLock(shardPath, async () => {
        for (let attempt = 1; attempt <= MAX_SHARD_APPEND_ATTEMPTS; attempt++) {
            let records: ShardEventRecord[] = [];
            try {
                const txt = await transport.getFileText(shardPath);
                let parsed: unknown;
                try {
                    parsed = JSON.parse(txt);
                } catch (parseErr) {
                    throw new DiaryCorruptError(
                        "DIARY_SHARD_CORRUPT",
                        shardPath,
                        `[DIARY-SHARD-CORRUPT] Shard ${shardPath} is not valid JSON: ${parseErr instanceof Error ? parseErr.message : String(parseErr)}`,
                        "not valid JSON",
                    );
                }
                if (!Array.isArray(parsed)) {
                    throw new DiaryCorruptError(
                        "DIARY_SHARD_CORRUPT",
                        shardPath,
                        `[DIARY-SHARD-CORRUPT] Shard ${shardPath} is not a JSON array`,
                        "not a JSON array",
                    );
                }
                records = parsed as ShardEventRecord[];
            } catch (err) {
                if (!isConfirmedFileNotFoundError(err)) {
                    throw err instanceof Error ? err : new Error(String(err));
                }
                // 仅确认 404 / ENOENT / 不存在时视作新空分片，其余瞬时 I/O、权限或 JSON 损坏一律 Fail-Closed 抛错保留原文件
                records = [];
            }

            const prevCount = records.length;
            const prevKeys = new Set(records.map((r) => shardEventKeyOf(r)));
            const batchKeys = new Set<string>();
            const seqs: number[] = [];

            for (const record of batch) {
                const recMonth = getWriteShardMonth(record.recordedAt || record.deletedAt || record.updatedAt);
                if (recMonth !== shardMonth) {
                    throw new Error(`[DIARY-SHARD-MONTH-MISMATCH] Expected ${shardMonth}, got ${recMonth}`);
                }
                const targetKey = shardEventKeyOf(record);
                batchKeys.add(targetKey);

                const existing = records.find((r) => shardEventKeyOf(r) === targetKey);
                if (existing) {
                    seqs.push(Number(existing.seq || 0));
                } else {
                    const maxSeq = records.reduce((m, r) => Math.max(m, Number(r.seq || 0)), 0);
                    const seq = record.seq && record.seq > 0 ? record.seq : maxSeq + 1;
                    const fullRecord = { ...record, seq } as ShardEventRecord;
                    records.push(fullRecord);
                    seqs.push(seq);
                }
            }

            const serialized = JSON.stringify(records, null, 2);
            const expectedHash = sha256Hex(serialized);
            await transport.putFile(shardPath, serialized);

            // 写后读回校验：确保分片真实落盘；若检测到跨 realm 并发覆写冲突，有界重读合并重试（最多 3 次）
            const readBack = await transport.getFileText(shardPath);
            if (sha256Hex(readBack) === expectedHash) {
                return {
                    shardPath,
                    shardMonth,
                    fileHash: expectedHash,
                    count: records.length,
                    seqs,
                };
            }

            let readBackRecords: ShardEventRecord[] | null = null;
            try {
                const parsedRb = JSON.parse(readBack);
                if (Array.isArray(parsedRb)) readBackRecords = parsedRb as ShardEventRecord[];
            } catch {
                readBackRecords = null;
            }

            const hasConcurrentExternalWrite =
                readBackRecords !== null &&
                readBackRecords.length >= prevCount &&
                readBackRecords.some((r) => {
                    const k = shardEventKeyOf(r);
                    return !prevKeys.has(k) && !batchKeys.has(k);
                });

            if (!hasConcurrentExternalWrite || attempt >= MAX_SHARD_APPEND_ATTEMPTS) {
                throw new DiaryReadbackVerificationError(`Shard readback hash mismatch for ${shardPath}`);
            }
        }
        throw new DiaryReadbackVerificationError(`Shard append exceeded max conflict retries (${MAX_SHARD_APPEND_ATTEMPTS}) for ${shardPath}`);
    });
}

export async function appendShardRecord(
    transport: SiyuanDiaryTransport,
    storagePrefix: string,
    deviceId: string,
    record: Omit<ShardEventRecord, "seq"> & { seq?: number },
): Promise<ShardAppendResult> {
    const res = await appendShardRecordsBatch(transport, storagePrefix, deviceId, [record]);
    return {
        shardPath: res.shardPath,
        shardMonth: res.shardMonth,
        fileHash: res.fileHash,
        count: res.count,
        seq: res.seqs[0] ?? 1,
    };
}

export const DIARY_SHARD_RETRY_BASE_MS = 2000;
export const DIARY_SHARD_RETRY_MAX_MS = 30_000;
export const DIARY_SHARD_MAX_RETRIES = 5;
const SHARD_OUTBOX_FILE_NAME = ".pending-outbox.json";
export const SHARD_OUTBOX_LOCAL_STORAGE_PREFIX = "lv_home_pending_shard_outbox_v1::";

export interface PendingShardOutboxEntry {
    storagePrefix: string;
    deviceId: string;
    shardMonth: string;
    shardPath: string;
    record: Omit<ShardEventRecord, "seq"> & { seq?: number };
    queuedAt: number;
    retryCount: number;
    lastError?: string;
}

export interface ShardOutboxAdapter {
    readRaw(storagePrefix: string): Promise<string | null>;
    writeRaw(storagePrefix: string, serialized: string): Promise<void>;
}

export interface DrainOutboxSummary {
    entriesFound: number;
    drainedEvents: number;
    remainingEvents: number;
    errors: Array<{ key: string; error: string }>;
}

let customShardOutboxAdapter: ShardOutboxAdapter | null = null;

export function setShardOutboxAdapter(adapter: ShardOutboxAdapter | null): void {
    customShardOutboxAdapter = adapter;
}

function outboxFilePath(storagePrefix: string): string {
    return `${storagePrefix}/events/${SHARD_OUTBOX_FILE_NAME}`;
}

function outboxLocalStorageKey(storagePrefix: string): string {
    return `${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}${storagePrefix}`;
}

function outboxEntryKey(entry: Pick<PendingShardOutboxEntry, "deviceId" | "shardMonth" | "record">): string {
    return `${entry.deviceId}:${entry.shardMonth}:${entry.record.eventId}:${entry.record.revision}`;
}

function parseOutboxPayload(raw: string | null): PendingShardOutboxEntry[] {
    if (!raw) return [];
    try {
        const parsed = JSON.parse(raw);
        const list = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.entries) ? parsed.entries : [];
        return list.filter(
            (e: any): e is PendingShardOutboxEntry =>
                Boolean(e && typeof e === "object" && e.deviceId && e.shardMonth && e.record && e.record.eventId),
        );
    } catch {
        return [];
    }
}

function mergeOutboxEntryLists(...lists: PendingShardOutboxEntry[][]): PendingShardOutboxEntry[] {
    const map = new Map<string, PendingShardOutboxEntry>();
    for (const list of lists) {
        for (const entry of list) {
            const key = outboxEntryKey(entry);
            const prev = map.get(key);
            if (!prev || entry.retryCount >= prev.retryCount) {
                map.set(key, entry);
            }
        }
    }
    return [...map.values()].sort((a, b) => (a.queuedAt || 0) - (b.queuedAt || 0));
}

function readLocalStorageOutbox(storagePrefix: string): PendingShardOutboxEntry[] {
    try {
        if (typeof localStorage === "undefined") return [];
        return parseOutboxPayload(localStorage.getItem(outboxLocalStorageKey(storagePrefix)));
    } catch {
        return [];
    }
}

let shardOutboxPersistenceSuspended = false;
// 记录本模块写入过的 outbox 键，兼容仅实现 getItem/setItem/removeItem 的轻量 storage mock
const knownOutboxLocalStorageKeys = new Set<string>();

function writeLocalStorageOutbox(storagePrefix: string, entries: PendingShardOutboxEntry[]): void {
    try {
        // 卸载清理后，在途失败重试不得再把旧分片写回 localStorage 造成重装回放
        if (shardOutboxPersistenceSuspended) return;
        if (typeof localStorage === "undefined") return;
        const key = outboxLocalStorageKey(storagePrefix);
        if (entries.length === 0) {
            localStorage.removeItem(key);
            knownOutboxLocalStorageKeys.delete(key);
        } else {
            localStorage.setItem(key, JSON.stringify({ schemaVersion: 1, updatedAt: Date.now(), entries }));
            knownOutboxLocalStorageKeys.add(key);
        }
    } catch {
        /* ignore localStorage quota/availability */
    }
}

function listLocalStorageKeys(): string[] {
    try {
        if (typeof localStorage === "undefined") return [];
        if (typeof localStorage.key === "function" && typeof localStorage.length === "number") {
            const keys: string[] = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (typeof key === "string") keys.push(key);
            }
            return keys;
        }
    } catch {
        /* fallback below */
    }
    try {
        return Object.keys(localStorage);
    } catch {
        return [];
    }
}

/** 删除所有分片前缀的 localStorage outbox 键（卸载/清理流程使用），返回删除数量。 */
export function clearPendingShardOutboxLocalStorage(): number {
    let removed = 0;
    const keys = new Set<string>([...listLocalStorageKeys(), ...knownOutboxLocalStorageKeys]);
    for (const key of keys) {
        if (!key.startsWith(SHARD_OUTBOX_LOCAL_STORAGE_PREFIX)) continue;
        knownOutboxLocalStorageKeys.delete(key);
        try {
            if (typeof localStorage !== "undefined") localStorage.removeItem(key);
            removed++;
        } catch {
            /* soft cleanup */
        }
    }
    return removed;
}

/**
 * 卸载：丢弃内存待重试队列、清掉所有分片的 localStorage outbox，并暂停 outbox 持久化，
 * 防止卸载瞬间仍在途的失败回写重新落键；下一次 onload 调用 resumeShardOutboxPersistence 恢复。
 */
export function clearPendingShardOutboxOnUninstall(): number {
    shardOutboxPersistenceSuspended = true;
    clearPendingShardQueues();
    return clearPendingShardOutboxLocalStorage();
}

/** 重新启用分片 outbox localStorage 持久化（插件 onload 时调用，恢复正常生命周期）。 */
export function resumeShardOutboxPersistence(): void {
    shardOutboxPersistenceSuspended = false;
}

export async function readPendingShardOutboxEntries(
    transport: Pick<SiyuanDiaryTransport, "getFileText"> | null | undefined,
    storagePrefix: string = HOME_STORAGE_PREFIX,
    adapter: ShardOutboxAdapter | null = customShardOutboxAdapter,
): Promise<PendingShardOutboxEntry[]> {
    let adapterEntries: PendingShardOutboxEntry[] = [];
    if (adapter) {
        try {
            adapterEntries = parseOutboxPayload(await adapter.readRaw(storagePrefix));
        } catch {
            adapterEntries = [];
        }
    }
    let fileEntries: PendingShardOutboxEntry[] = [];
    if (transport && typeof transport.getFileText === "function") {
        try {
            const txt = await transport.getFileText(outboxFilePath(storagePrefix));
            fileEntries = parseOutboxPayload(txt);
        } catch {
            fileEntries = [];
        }
    }
    const localEntries = readLocalStorageOutbox(storagePrefix);
    return mergeOutboxEntryLists(adapterEntries, fileEntries, localEntries);
}

async function writePendingShardOutboxEntries(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile"> | null | undefined,
    storagePrefix: string,
    entries: PendingShardOutboxEntry[],
    adapter: ShardOutboxAdapter | null = customShardOutboxAdapter,
): Promise<void> {
    const serialized = JSON.stringify({ schemaVersion: 1, updatedAt: Date.now(), entries }, null, 2);
    const expectedHash = sha256Hex(serialized);
    writeLocalStorageOutbox(storagePrefix, entries);
    if (adapter) {
        try {
            await adapter.writeRaw(storagePrefix, serialized);
        } catch {
            /* keep localStorage backup */
        }
    }
    if (transport && typeof transport.putFile === "function") {
        try {
            const path = outboxFilePath(storagePrefix);
            await transport.putFile(path, serialized);
            const readBack = await transport.getFileText(path);
            if (sha256Hex(readBack) !== expectedHash) {
                throw new DiaryReadbackVerificationError(`Outbox readback hash mismatch for ${path}`);
            }
        } catch {
            /* transport offline: localStorage/adapter still holds entries */
        }
    }
}

async function appendPendingShardOutboxEntries(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile"> | null | undefined,
    storagePrefix: string,
    newEntries: PendingShardOutboxEntry[],
    adapter: ShardOutboxAdapter | null = customShardOutboxAdapter,
): Promise<void> {
    if (newEntries.length === 0) return;
    await withShardWriteLock(outboxFilePath(storagePrefix), async () => {
        const existing = await readPendingShardOutboxEntries(transport, storagePrefix, adapter);
        const merged = mergeOutboxEntryLists(existing, newEntries);
        await writePendingShardOutboxEntries(transport, storagePrefix, merged, adapter);
    });
}

async function removePendingShardOutboxEntries(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile"> | null | undefined,
    storagePrefix: string,
    keysToRemove: ReadonlySet<string>,
    adapter: ShardOutboxAdapter | null = customShardOutboxAdapter,
): Promise<void> {
    if (keysToRemove.size === 0) return;
    await withShardWriteLock(outboxFilePath(storagePrefix), async () => {
        const existing = await readPendingShardOutboxEntries(transport, storagePrefix, adapter);
        if (existing.length === 0) return;
        const remaining = existing.filter((e) => !keysToRemove.has(outboxEntryKey(e)));
        if (remaining.length !== existing.length) {
            await writePendingShardOutboxEntries(transport, storagePrefix, remaining, adapter);
        }
    });
}

export function snapshotPendingShardQueuesToOutboxSync(): number {
    if (shardOutboxPersistenceSuspended) return 0;
    let count = 0;
    const byPrefix = new Map<string, PendingShardOutboxEntry[]>();
    const now = Date.now();
    for (const bucket of pendingShardQueues.values()) {
        const combined = [...bucket.inFlightItems, ...bucket.items];
        if (combined.length === 0) continue;
        const list = byPrefix.get(bucket.storagePrefix) ?? [];
        for (const item of combined) {
            if (!item.outboxOnFail) continue;
            list.push({
                storagePrefix: bucket.storagePrefix,
                deviceId: bucket.deviceId,
                shardMonth: bucket.shardMonth,
                shardPath: bucket.shardPath,
                record: item.record,
                queuedAt: now,
                retryCount: bucket.retryCount,
            });
            count++;
        }
        if (list.length > 0) byPrefix.set(bucket.storagePrefix, list);
    }
    for (const [prefix, entries] of byPrefix) {
        const merged = mergeOutboxEntryLists(readLocalStorageOutbox(prefix), entries);
        writeLocalStorageOutbox(prefix, merged);
    }
    return count;
}

interface PendingShardQueueItem {
    record: Omit<ShardEventRecord, "seq"> & { seq?: number };
    resolve: (res: ShardAppendResult) => void;
    reject: (err: unknown) => void;
    retryOnFail: boolean;
    outboxOnFail: boolean;
}

interface PendingShardBucket {
    transport: SiyuanDiaryTransport;
    storagePrefix: string;
    deviceId: string;
    shardMonth: string;
    shardPath: string;
    items: PendingShardQueueItem[];
    inFlightItems: PendingShardQueueItem[];
    timer: ReturnType<typeof setTimeout> | null;
    retryCount: number;
    pausedAfterExhaustion?: boolean;
}

const pendingShardQueues = new Map<string, PendingShardBucket>();
const inFlightShardFlushes = new Map<string, Promise<void>>();

export function getPendingShardQueueCount(shardPath?: string): number {
    if (shardPath) {
        const b = pendingShardQueues.get(shardPath);
        return b ? b.items.length + b.inFlightItems.length : 0;
    }
    let total = 0;
    for (const bucket of pendingShardQueues.values()) total += bucket.items.length + bucket.inFlightItems.length;
    return total;
}

export function getPendingShardRetryCount(shardPath: string): number {
    return pendingShardQueues.get(shardPath)?.retryCount ?? 0;
}

export function clearPendingShardQueues(): void {
    for (const bucket of pendingShardQueues.values()) {
        if (bucket.timer !== null) {
            clearTimeout(bucket.timer);
            bucket.timer = null;
        }
        bucket.inFlightItems = [];
    }
    pendingShardQueues.clear();
}

export async function flushShardQueue(
    shardPath: string,
    options?: { scheduleRetryOnFail?: boolean },
): Promise<void> {
    const priorFlush = inFlightShardFlushes.get(shardPath);
    if (priorFlush) {
        await priorFlush.catch(() => undefined);
    }

    const bucket = pendingShardQueues.get(shardPath);
    if (!bucket || bucket.items.length === 0) return;

    if (bucket.timer !== null) {
        clearTimeout(bucket.timer);
        bucket.timer = null;
    }
    if (bucket.pausedAfterExhaustion) {
        bucket.pausedAfterExhaustion = false;
        bucket.retryCount = 0;
    }
    const items = bucket.items.splice(0, bucket.items.length);
    bucket.inFlightItems = [...items];
    let succeeded = false;

    const flushTask = (async () => {
        try {
            const res = await appendShardRecordsBatch(
                bucket.transport,
                bucket.storagePrefix,
                bucket.deviceId,
                items.map((item) => item.record),
            );
            succeeded = true;
            bucket.inFlightItems = [];
            bucket.retryCount = 0;
            bucket.pausedAfterExhaustion = false;
            if (bucket.items.length === 0) {
                pendingShardQueues.delete(shardPath);
            }
            const flushedKeys = new Set(
                items.map((item) =>
                    outboxEntryKey({ deviceId: bucket.deviceId, shardMonth: bucket.shardMonth, record: item.record }),
                ),
            );
            await removePendingShardOutboxEntries(bucket.transport, bucket.storagePrefix, flushedKeys).catch((err) => {
                recordSyncReconcileFailure("diary.flush.remove-outbox", err, { shardPath });
            });
            items.forEach((item, idx) => {
                item.resolve({
                    shardPath: res.shardPath,
                    shardMonth: res.shardMonth,
                    fileHash: res.fileHash,
                    count: res.count,
                    seq: res.seqs[idx] ?? 1,
                });
            });
        } catch (err) {
            snapshotPendingShardQueuesToOutboxSync();
            try {
                const errMsg = err instanceof Error ? err.message : String(err);
                const toOutboxEntries = (list: PendingShardQueueItem[], retryNum: number): PendingShardOutboxEntry[] =>
                    list
                        .filter((item) => item.outboxOnFail)
                        .map((item) => ({
                            storagePrefix: bucket.storagePrefix,
                            deviceId: bucket.deviceId,
                            shardMonth: bucket.shardMonth,
                            shardPath: bucket.shardPath,
                            record: item.record,
                            queuedAt: Date.now(),
                            retryCount: retryNum,
                            lastError: errMsg,
                        }));

                const retryableItems = items.filter((item) => item.retryOnFail);
                const nonRetryableItems = items.filter((item) => !item.retryOnFail);
                if (nonRetryableItems.length > 0) {
                    const immediateOutbox = toOutboxEntries(nonRetryableItems, bucket.retryCount);
                    if (immediateOutbox.length > 0) {
                        await appendPendingShardOutboxEntries(
                            bucket.transport,
                            bucket.storagePrefix,
                            immediateOutbox,
                        ).catch((err) => {
                            recordSyncReconcileFailure("diary.flush.append-outbox", err, { shardPath, retryCount: bucket.retryCount });
                        });
                    }
                    nonRetryableItems.forEach((item) => item.reject(err));
                }

                if (retryableItems.length > 0) {
                    const scheduleRetry = options?.scheduleRetryOnFail !== false;

                    if (!scheduleRetry) {
                        bucket.items.unshift(...retryableItems);
                        pendingShardQueues.set(shardPath, bucket);
                        await appendPendingShardOutboxEntries(
                            bucket.transport,
                            bucket.storagePrefix,
                            toOutboxEntries(retryableItems, bucket.retryCount),
                        ).catch((err) => {
                            recordSyncReconcileFailure("diary.flush.append-outbox", err, { shardPath, retryCount: bucket.retryCount });
                        });
                    } else if (bucket.retryCount < DIARY_SHARD_MAX_RETRIES) {
                        bucket.retryCount += 1;
                        bucket.items.unshift(...retryableItems);
                        pendingShardQueues.set(shardPath, bucket);
                        const delayMs = Math.min(
                            DIARY_SHARD_RETRY_MAX_MS,
                            DIARY_SHARD_RETRY_BASE_MS * (2 ** (bucket.retryCount - 1)),
                        );
                        bucket.timer = setTimeout(() => {
                            if (bucket) bucket.timer = null;
                            void flushShardQueue(shardPath);
                        }, delayMs);
                        snapshotPendingShardQueuesToOutboxSync();
                        await appendPendingShardOutboxEntries(
                            bucket.transport,
                            bucket.storagePrefix,
                            toOutboxEntries(retryableItems, bucket.retryCount),
                        ).catch((err) => {
                            recordSyncReconcileFailure("diary.flush.append-outbox", err, { shardPath, retryCount: bucket.retryCount });
                        });
                    } else {
                        bucket.pausedAfterExhaustion = true;
                        bucket.items.unshift(...retryableItems);
                        pendingShardQueues.set(shardPath, bucket);
                        await appendPendingShardOutboxEntries(
                            bucket.transport,
                            bucket.storagePrefix,
                            toOutboxEntries(retryableItems, bucket.retryCount),
                        ).catch((err) => {
                            recordSyncReconcileFailure("diary.flush.append-outbox", err, { shardPath, retryCount: bucket.retryCount });
                        });
                        retryableItems.forEach((item) => item.reject(err));
                    }
                } else if (bucket.items.length === 0) {
                    pendingShardQueues.delete(shardPath);
                }
            } finally {
                bucket.inFlightItems = [];
            }
        }
    })();

    inFlightShardFlushes.set(shardPath, flushTask);
    try {
        await flushTask;
    } finally {
        if (inFlightShardFlushes.get(shardPath) === flushTask) {
            inFlightShardFlushes.delete(shardPath);
        }
        if (succeeded && (pendingShardQueues.get(shardPath)?.items.length ?? 0) > 0) {
            await flushShardQueue(shardPath, options);
        }
    }
}

export async function flushAllShardQueues(options?: { scheduleRetryOnFail?: boolean }): Promise<void> {
    if (options?.scheduleRetryOnFail === false) {
        snapshotPendingShardQueuesToOutboxSync();
    }
    const keys = [...new Set([...pendingShardQueues.keys(), ...inFlightShardFlushes.keys()])];
    for (const key of keys) {
        await flushShardQueue(key, options);
    }
}

export function enqueueShardRecord(
    transport: SiyuanDiaryTransport,
    storagePrefix: string,
    deviceId: string,
    record: Omit<ShardEventRecord, "seq"> & { seq?: number },
    options?: {
        debounceMs?: number;
        maxBatchSize?: number;
        immediate?: boolean;
        retryOnFail?: boolean;
        outboxOnFail?: boolean;
    },
): Promise<ShardAppendResult> {
    shardOutboxPersistenceSuspended = false;
    const timestamp = record.recordedAt || record.deletedAt || record.updatedAt;
    const shardMonth = getWriteShardMonth(timestamp);
    const shardPath = `${storagePrefix}/events/${deviceId}-${shardMonth}.json`;
    const debounceMs = Math.max(0, options?.debounceMs ?? DIARY_SHARD_DEBOUNCE_MS);
    const maxBatchSize = Math.max(1, options?.maxBatchSize ?? DIARY_SHARD_MAX_BATCH);
    const mustFlushNow = Boolean(options?.immediate) || isHighRiskShardRecord(record) || debounceMs === 0;
    const retryOnFail = options?.retryOnFail ?? !options?.immediate;
    const outboxOnFail = options?.outboxOnFail !== false;

    return new Promise<ShardAppendResult>((resolve, reject) => {
        let bucket = pendingShardQueues.get(shardPath);
        if (!bucket) {
            bucket = {
                transport,
                storagePrefix,
                deviceId,
                shardMonth,
                shardPath,
                items: [],
                inFlightItems: [],
                timer: null,
                retryCount: 0,
            };
            pendingShardQueues.set(shardPath, bucket);
        } else {
            bucket.transport = transport;
            if (bucket.pausedAfterExhaustion) {
                bucket.pausedAfterExhaustion = false;
                bucket.retryCount = 0;
            }
        }
        bucket.items.push({ record, resolve, reject, retryOnFail, outboxOnFail });

        if (mustFlushNow || bucket.items.length >= maxBatchSize) {
            if (bucket.timer !== null) {
                clearTimeout(bucket.timer);
                bucket.timer = null;
            }
            void flushShardQueue(shardPath);
            return;
        }

        if (bucket.retryCount > 0 && bucket.timer !== null) {
            return;
        }
        if (bucket.timer !== null) {
            clearTimeout(bucket.timer);
        }
        bucket.timer = setTimeout(() => {
            if (bucket) bucket.timer = null;
            void flushShardQueue(shardPath);
        }, debounceMs);
    });
}

async function commitAppliedRevisionsToReconcileState(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile">,
    storagePrefix: string,
    records: ReadonlyArray<{
        deviceId: string;
        record: Pick<ShardEventRecord, "eventId" | "revision" | "updatedAt" | "op" | "blockId" | "managedTextHash">;
    }>,
): Promise<void> {
    if (records.length === 0) return;
    const statePath = `${storagePrefix}/reconcile-state.json`;
    await withShardWriteLock(statePath, async () => {
        const state = await loadReconcileState(transport, storagePrefix, { autoBackfillOnMissing: false });
        let changed = false;
        for (const item of records) {
            const cur = state.appliedRevisions.get(item.record.eventId);
            if (
                cur &&
                compareRecordVersion(
                    { revision: item.record.revision, updatedAt: item.record.updatedAt, deviceId: item.deviceId },
                    cur,
                ) < 0
            ) {
                continue;
            }
            state.appliedRevisions.set(item.record.eventId, {
                revision: item.record.revision,
                updatedAt: item.record.updatedAt,
                deviceId: item.deviceId,
                op: item.record.op,
                blockId: item.record.blockId ?? null,
                managedTextHash: item.record.managedTextHash,
                projectedBefore: item.record.op !== "tombstone",
            });
            changed = true;
        }
        if (changed) {
            await saveReconcileState(transport, storagePrefix, state);
        }
    });
}

/**
 * 启动/重连/对账续放入口：读取持久化 Durable Outbox，逐批重放到目标分片，
 * 写后回读核验成功后再移除 Outbox 条目并补提交 appliedRevisions。
 */
export async function drainPendingShardOutbox(
    transport: SiyuanDiaryTransport,
    options?: {
        storagePrefix?: string;
        outboxAdapter?: ShardOutboxAdapter | null;
    },
): Promise<DrainOutboxSummary> {
    const storagePrefix = options?.storagePrefix ?? HOME_STORAGE_PREFIX;
    const adapter = options?.outboxAdapter !== undefined ? options.outboxAdapter : customShardOutboxAdapter;
    const summary: DrainOutboxSummary = {
        entriesFound: 0,
        drainedEvents: 0,
        remainingEvents: 0,
        errors: [],
    };

    const entries = await readPendingShardOutboxEntries(transport, storagePrefix, adapter);
    summary.entriesFound = entries.length;
    if (entries.length === 0) return summary;

    const groups = new Map<string, { storagePrefix: string; deviceId: string; shardMonth: string; entries: PendingShardOutboxEntry[] }>();
    for (const entry of entries) {
        const prefix = entry.storagePrefix || storagePrefix;
        const gKey = `${prefix}:${entry.deviceId}:${entry.shardMonth}`;
        let group = groups.get(gKey);
        if (!group) {
            group = { storagePrefix: prefix, deviceId: entry.deviceId, shardMonth: entry.shardMonth, entries: [] };
            groups.set(gKey, group);
        }
        group.entries.push(entry);
    }

    const drainedKeys = new Set<string>();
    for (const [gKey, group] of groups) {
        try {
            await appendShardRecordsBatch(
                transport,
                group.storagePrefix,
                group.deviceId,
                group.entries.map((e) => e.record),
            );
            await commitAppliedRevisionsToReconcileState(
                transport,
                group.storagePrefix,
                group.entries.map((e) => ({ deviceId: group.deviceId, record: e.record })),
            ).catch((err) => {
                recordSyncReconcileFailure("diary.drain.commit-applied", err, { key: gKey });
                summary.errors.push({
                    key: gKey,
                    error: err instanceof Error ? err.message : String(err),
                });
            });

            for (const entry of group.entries) {
                drainedKeys.add(outboxEntryKey(entry));
                summary.drainedEvents++;
            }

            // 同步清理内存中因重试耗尽而暂停的同条目，防止重放后二次重复投递
            const shardPath = `${group.storagePrefix}/events/${group.deviceId}-${group.shardMonth}.json`;
            const memBucket = pendingShardQueues.get(shardPath);
            if (memBucket && memBucket.items.length > 0) {
                const remainingMem = memBucket.items.filter(
                    (it) => !drainedKeys.has(outboxEntryKey({ deviceId: group.deviceId, shardMonth: group.shardMonth, record: it.record })),
                );
                memBucket.items.splice(0, memBucket.items.length, ...remainingMem);
                if (memBucket.items.length === 0) {
                    if (memBucket.timer !== null) {
                        clearTimeout(memBucket.timer);
                        memBucket.timer = null;
                    }
                    pendingShardQueues.delete(shardPath);
                }
            }
        } catch (err) {
            // 坏分片写回失败也进入诊断环 + 隔离索引，不能只留在本次返回值里被上层忽略
            recordSyncReconcileFailure("diary.drain.append-outbox", err, { key: gKey });
            summary.errors.push({
                key: gKey,
                error: err instanceof Error ? err.message : String(err),
            });
        }
    }

    if (drainedKeys.size > 0) {
        await removePendingShardOutboxEntries(transport, storagePrefix, drainedKeys, adapter);
    }
    const afterEntries = await readPendingShardOutboxEntries(transport, storagePrefix, adapter);
    summary.remainingEvents = afterEntries.length;
    return summary;
}

export async function readShardFresh(
    transport: SiyuanDiaryTransport,
    storagePrefix: string,
    deviceId: string,
    shardMonth: string,
): Promise<{ shardPath: string; records: ShardEventRecord[]; fileHash: string }> {
    const shardPath = `${storagePrefix}/events/${deviceId}-${shardMonth}.json`;
    const txt = await transport.getFileText(shardPath);
    let parsed: unknown;
    try {
        parsed = JSON.parse(txt);
    } catch (err) {
        // 坏 JSON 必须带可识别错误码，交给上层转「隔离舱/核对」而不是静默当空分片。
        throw new DiaryCorruptError(
            "DIARY_SHARD_CORRUPT",
            shardPath,
            `[DIARY-SHARD-CORRUPT] Shard ${shardPath} is not valid JSON: ${err instanceof Error ? err.message : String(err)}`,
            "not valid JSON",
        );
    }
    if (!Array.isArray(parsed)) {
        throw new DiaryCorruptError(
            "DIARY_SHARD_CORRUPT",
            shardPath,
            `[DIARY-SHARD-CORRUPT] Shard ${shardPath} is not a JSON array`,
            "not a JSON array",
        );
    }
    return { shardPath, records: parsed as ShardEventRecord[], fileHash: sha256Hex(txt) };
}

export function compareRecordVersion(
    a: { revision: number; updatedAt: string; deviceId: string },
    b: { revision: number; updatedAt: string; deviceId: string },
): number {
    if (a.revision !== b.revision) return a.revision - b.revision;
    if (a.updatedAt !== b.updatedAt) return a.updatedAt > b.updatedAt ? 1 : -1;
    if (a.deviceId !== b.deviceId) return a.deviceId > b.deviceId ? 1 : -1;
    return 0;
}

/**
 * 强制显式 LIMIT Keyset 分页 SQL 查询，彻底规避 SiYuan v3.8.12 /api/query/sql 默认 64 行截断，禁前导 LIKE
 */
export async function queryBlocksByAttrKeyset(
    transport: Pick<SiyuanDiaryTransport, "sql">,
    options: {
        attrName: string;
        attrValue?: string;
        extraSelect?: string;
        extraJoin?: string;
        extraWhere?: string;
        pageSize?: number;
    },
): Promise<Array<Record<string, unknown>>> {
    const pageSize = Math.max(1, Math.min(500, Number(options.pageSize || DEFAULT_SQL_PAGE_SIZE)));
    const attrNameEsc = escapeSqlLiteral(options.attrName);
    const valCond =
        options.attrValue !== undefined ? ` AND a.value='${escapeSqlLiteral(options.attrValue)}'` : "";
    const extraSel = options.extraSelect ? `, ${options.extraSelect}` : "";
    const extraJoin = options.extraJoin ? ` ${options.extraJoin}` : "";
    const extraWhere = options.extraWhere ? ` AND (${options.extraWhere})` : "";

    const collected: Array<Record<string, unknown>> = [];
    let lastId = "";
    while (true) {
        const stmt = `SELECT b.id, b.content, b.root_id, b.ial${extraSel}
FROM attributes a
JOIN blocks b ON b.id=a.block_id${extraJoin}
WHERE a.name='${attrNameEsc}'${valCond}${extraWhere} AND b.id > '${escapeSqlLiteral(lastId)}'
ORDER BY b.id ASC
LIMIT ${pageSize}`;
        const page = (await transport.sql(stmt)) || [];
        if (page.length === 0) break;
        collected.push(...page);
        const nextId = String(page[page.length - 1].id || "");
        if (!nextId || nextId === lastId || page.length < pageSize) break;
        lastId = nextId;
    }
    return collected;
}

/**
 * 按 eventId 查实时存活块：SQL 显式 LIMIT 定位候选 + 必须过实时 .sy getBlockDOM 验证（过滤已删幽灵索引）
 */
export async function findLiveBlocksByEventId(
    transport: SiyuanDiaryTransport,
    eventId: string,
): Promise<Array<{ id: string; content: string; dom: string; rootId?: string }>> {
    const candidates = await queryBlocksByAttrKeyset(transport, {
        attrName: "custom-lv-event-id",
        attrValue: eventId,
        pageSize: 50,
    });
    const checked = await mapConcurrent(
        candidates,
        async (row): Promise<{ id: string; content: string; dom: string; rootId?: string } | null> => {
            const blockId = String(row.id || "");
            if (!blockId) return null;
            try {
                const domRes = await transport.getBlockDOM(blockId);
                if (domRes && domRes.id === blockId) {
                    return {
                        id: blockId,
                        content: extractLiveTextFromDom(domRes.dom) || String(row.content || ""),
                        dom: domRes.dom,
                        rootId: row.root_id ? String(row.root_id) : undefined,
                    };
                }
            } catch {
                // 实时 .sy 不存在：忽略 SQLite 异步索引延迟残留行
            }
            return null;
        },
        4,
    );
    return checked.filter((item): item is { id: string; content: string; dom: string; rootId?: string } => Boolean(item));
}

async function readTombstoneCandidatesWithAttrs(
    transport: SiyuanDiaryTransport,
    liveRows: Array<{ id: string; content: string; dom: string; rootId?: string }>,
): Promise<Array<{ row: { id: string; content: string; dom: string; rootId?: string }; rowAttrs: Record<string, string> }>> {
    return mapConcurrent(
        liveRows,
        async (row) => ({ row, rowAttrs: (await transport.getBlockAttrs(row.id)) || {} }),
        4,
    );
}

export function buildRecordAttrs(rec: {
    eventId: string;
    revision: number;
    module: string;
    action: string;
    target: string;
    avId?: string;
    bizDate: string;
    recordedAt?: string;
    updatedAt: string;
    amount?: string;
    extraAttrs?: Record<string, string>;
}): Record<string, string> {
    const attrs: Record<string, string> = {
        "custom-lv-source": "siyuan-home",
        "custom-lv-schema": "home-event-v2",
        "custom-lv-lifelog": "1",
        "custom-lifelog-type": (rec.extraAttrs?.["custom-lifelog-type"] || rec.action || "日常记录").replace(/[：:]/g, "-").trim() || "日常记录",
        "custom-lv-event-id": rec.eventId,
        "custom-lv-revision": String(rec.revision),
        "custom-lv-type": "event-log",
        "custom-lv-module": rec.module,
        "custom-lv-action": rec.action,
        "custom-lv-target": rec.target,
        "custom-lv-biz-date": rec.bizDate,
        "custom-lv-recorded-at": rec.recordedAt || rec.updatedAt,
    };
    if (rec.avId) attrs["custom-lv-avid"] = rec.avId;
    if (rec.amount !== undefined) attrs["custom-lv-amount"] = rec.amount;
    if (rec.extraAttrs) {
        for (const [k, v] of Object.entries(rec.extraAttrs)) {
            if (v !== undefined && v !== null && v !== "") {
                attrs[k] = String(v);
            }
        }
    }
    return validateCustomAttrs(attrs);
}

/**
 * HM-A-04：patch 覆盖目标块前的保护判定。
 * 只有实时正文哈希等于上次托管文本（cur.managedTextHash）或本次目标文本（rec.managedTextHash/managedText）
 * 才允许原地 updateBlock；否则说明用户手工改过正文，必须保留原块并入 conflictQueue。
 */
function patchTargetProtection(
    liveContent: string,
    rec: Pick<ShardEventRecord, "managedText" | "managedTextHash">,
    cur?: AppliedRevisionEntry,
): { protectedByUserEdit: boolean; actualHash: string; expectedHash: string } {
    const actualHash = sha256Hex(String(liveContent ?? "").trim());
    const expectedHashes = new Set<string>();
    if (rec.managedTextHash) expectedHashes.add(rec.managedTextHash);
    if (cur?.managedTextHash) expectedHashes.add(cur.managedTextHash);
    if (typeof rec.managedText === "string") expectedHashes.add(sha256Hex(rec.managedText.trim()));
    return {
        protectedByUserEdit: !expectedHashes.has(actualHash),
        actualHash,
        expectedHash: cur?.managedTextHash || rec.managedTextHash,
    };
}

/**
 * 分片对账自愈核心：
 * - 按 (deviceId, shardMonth) 追踪连续 ackedSeq 与 gaps[]；
 * - 缺目标块级证据排除手删时一律入 conflictQueue（默认 autoBackfillOnMissing = false）；
 * - 显式 tombstone 必须 100% 校验 eventId + revision + managedTextHash（经实时 getBlockDOM 正文哈希）；
 * - 仅在投影写回并经实时 getBlockDOM + getBlockAttrs 读回核验通过后提交 checkpoint。
 */
export async function reconcileDeviceShard(
    state: ReconcileEngineState,
    transport: SiyuanDiaryTransport,
    options: {
        storagePrefix: string;
        deviceId: string;
        shardMonth: string;
        ensureDiaryDoc: (bizDate: string) => Promise<string>;
        blockLevelOverwriteProof?: ReadonlySet<string> | null;
        simulateReadbackFail?: boolean;
    },
): Promise<{
    skippedUnchanged: boolean;
    processed: number;
    skippedUserEdited: number;
    conflicts: number;
    cursor: SyncCursorState;
}> {
    const { storagePrefix, deviceId, shardMonth, ensureDiaryDoc, blockLevelOverwriteProof, simulateReadbackFail } = options;
    const { records, fileHash } = await readShardFresh(transport, storagePrefix, deviceId, shardMonth);

    if (!state.syncCursors[deviceId]) state.syncCursors[deviceId] = {};
    const prevCursor: SyncCursorState = state.syncCursors[deviceId][shardMonth] || {
        ackedSeq: 0,
        gaps: [],
        seenSeqs: [],
        fileHash: null,
    };

    if (prevCursor.fileHash === fileHash && prevCursor.gaps.length === 0) {
        return { skippedUnchanged: true, processed: 0, skippedUserEdited: 0, conflicts: 0, cursor: prevCursor };
    }

    const seenSet = new Set<number>(prevCursor.seenSeqs);
    const maxSeqInFile = records.reduce((m, r) => Math.max(m, r.seq), prevCursor.ackedSeq);
    let processed = 0;
    let skippedUserEdited = 0;
    let conflicts = 0;

    const sortedRecords = [...records].sort((a, b) => a.seq - b.seq);
    for (const rec of sortedRecords) {
        if (seenSet.has(rec.seq)) continue;

        const cur = state.appliedRevisions.get(rec.eventId);
        if (cur && compareRecordVersion({ revision: rec.revision, updatedAt: rec.updatedAt, deviceId }, cur) < 0) {
            seenSet.add(rec.seq);
            processed++;
            continue;
        }

        if (rec.op === "upsert" || rec.op === "patch") {
            const liveRows = await findLiveBlocksByEventId(transport, rec.eventId);
            if (rec.op === "upsert") {
                if (liveRows.length === 0) {
                    if (cur && cur.projectedBefore) {
                        const hasProof = Boolean(blockLevelOverwriteProof && blockLevelOverwriteProof.has(rec.eventId));
                        if (!state.autoBackfillOnMissing || !hasProof) {
                            state.conflictQueue.push({
                                kind: "missing_projected_block_without_tombstone",
                                eventId: rec.eventId,
                                deviceId,
                                shardMonth,
                                reason: hasProof
                                    ? "auto_backfill_disabled"
                                    : "no_block_level_signal_excluding_manual_delete",
                            });
                            seenSet.add(rec.seq);
                            processed++;
                            continue;
                        }
                    }

                    const docId = await ensureDiaryDoc(rec.bizDate);
                    const attrs = buildRecordAttrs(rec);
                    const dom = buildDiaryListDom({
                        blockId: rec.blockId,
                        text: rec.managedText || "",
                        attrs,
                    });
                    await appendDomInDiaryZone(transport, docId, dom, true, {
                        blockId: rec.blockId,
                        eventId: rec.eventId,
                    });

                    if (simulateReadbackFail) {
                        throw new DiaryReadbackVerificationError(
                            "Simulated readback verification failure; refusing cursor commit",
                        );
                    }
                    const liveDom = await transport.getBlockDOM(rec.blockId);
                    if (!liveDom || liveDom.id !== rec.blockId) {
                        throw new DiaryReadbackVerificationError(
                            `Readback getBlockDOM missing for ${rec.blockId}; refusing cursor commit`,
                        );
                    }
                    const verifiedAttrs = await transport.getBlockAttrs(rec.blockId);
                    if (verifiedAttrs?.["custom-lv-event-id"] !== rec.eventId) {
                        throw new DiaryReadbackVerificationError(
                            `Readback attr mismatch for ${rec.blockId}; refusing cursor commit`,
                        );
                    }

                    state.appliedRevisions.set(rec.eventId, {
                        revision: rec.revision,
                        updatedAt: rec.updatedAt,
                        deviceId,
                        op: rec.op,
                        blockId: rec.blockId,
                        managedTextHash: rec.managedTextHash,
                        projectedBefore: true,
                    });
                } else {
                    const targetId = liveRows[0].id;
                    const patchAttrs: Record<string, string> = {
                        "custom-lv-revision": String(rec.revision),
                    };
                    if (rec.amount !== undefined) patchAttrs["custom-lv-amount"] = rec.amount;
                    await transport.setBlockAttrs(targetId, patchAttrs);
                    state.appliedRevisions.set(rec.eventId, {
                        revision: rec.revision,
                        updatedAt: rec.updatedAt,
                        deviceId,
                        op: rec.op,
                        blockId: targetId,
                        managedTextHash: rec.managedTextHash,
                        projectedBefore: true,
                    });
                }
            } else {
                const targetId = liveRows[0]?.id || rec.blockId;
                const attrs = buildRecordAttrs(rec);
                if (liveRows.length > 0) {
                    // HM-A-04：写回前校验实时正文仍等于上次托管文本；用户改过的块保留原块并入 conflictQueue
                    const protection = patchTargetProtection(liveRows[0].content, rec, cur);
                    if (protection.protectedByUserEdit) {
                        state.conflictQueue.push({
                            kind: "patch_user_edited_block_protected",
                            eventId: rec.eventId,
                            deviceId,
                            shardMonth,
                            blockId: targetId,
                            expectedHash: protection.expectedHash,
                            actualHash: protection.actualHash,
                            actualContent: liveRows[0].content,
                            incomingManagedText: rec.managedText,
                            incomingManagedTextHash: rec.managedTextHash,
                        });
                        skippedUserEdited++;
                        conflicts++;
                        seenSet.add(rec.seq);
                        processed++;
                        continue;
                    }
                    const innerDom = buildDiaryListItemDom({
                        blockId: targetId,
                        text: rec.managedText || "",
                        attrs,
                    });
                    await transport.updateBlock(targetId, innerDom, "dom");
                } else {
                    if (cur && cur.projectedBefore) {
                        const hasProof = Boolean(blockLevelOverwriteProof && blockLevelOverwriteProof.has(rec.eventId));
                        if (!state.autoBackfillOnMissing || !hasProof) {
                            state.conflictQueue.push({
                                kind: "missing_projected_block_without_tombstone",
                                eventId: rec.eventId,
                                deviceId,
                                shardMonth,
                                reason: hasProof
                                    ? "auto_backfill_disabled"
                                    : "no_block_level_signal_excluding_manual_delete",
                            });
                            seenSet.add(rec.seq);
                            processed++;
                            continue;
                        }
                    }
                    const docId = await ensureDiaryDoc(rec.bizDate);
                    const listDom = buildDiaryListDom({
                        blockId: targetId,
                        text: rec.managedText || "",
                        attrs,
                    });
                    await appendDomInDiaryZone(transport, docId, listDom, true, {
                        blockId: targetId,
                        eventId: rec.eventId,
                    });
                }
                if (simulateReadbackFail) {
                    throw new DiaryReadbackVerificationError(
                        "Simulated readback verification failure on patch; refusing cursor commit",
                    );
                }
                const liveDom = await transport.getBlockDOM(targetId);
                const verifiedAttrs = await transport.getBlockAttrs(targetId);
                if (!liveDom || liveDom.id !== targetId || verifiedAttrs?.["custom-lv-revision"] !== String(rec.revision)) {
                    throw new DiaryReadbackVerificationError(`Patch readback verify failed for ${targetId}`);
                }
                state.appliedRevisions.set(rec.eventId, {
                    revision: rec.revision,
                    updatedAt: rec.updatedAt,
                    deviceId,
                    op: rec.op,
                    blockId: targetId,
                    managedTextHash: rec.managedTextHash,
                    projectedBefore: true,
                });
            }
        } else if (rec.op === "tombstone") {
            const liveRows = await findLiveBlocksByEventId(transport, rec.eventId);
            for (const { row, rowAttrs } of await readTombstoneCandidatesWithAttrs(transport, liveRows)) {
                const rowRev = Number(rowAttrs["custom-lv-revision"] || 0);
                const currentTextHash = sha256Hex(row.content.trim());
                if (
                    rowAttrs["custom-lv-event-id"] === rec.eventId &&
                    rowRev <= rec.revision &&
                    currentTextHash === rec.managedTextHash
                ) {
                    await transport.deleteBlock(row.id);
                } else {
                    state.conflictQueue.push({
                        kind: "tombstone_user_edited_block_protected",
                        eventId: rec.eventId,
                        blockId: row.id,
                        expectedHash: rec.managedTextHash,
                        actualHash: currentTextHash,
                        actualContent: row.content,
                    });
                }
            }
            state.appliedRevisions.set(rec.eventId, {
                revision: rec.revision,
                updatedAt: rec.updatedAt,
                deviceId,
                op: "tombstone",
                blockId: null,
                managedTextHash: rec.managedTextHash,
                projectedBefore: false,
            });
        }

        seenSet.add(rec.seq);
        if (Array.isArray(rec.supersededSeqs)) {
            for (const ss of rec.supersededSeqs) {
                if (typeof ss === "number" && Number.isInteger(ss) && ss > 0) seenSet.add(ss);
            }
        }
        processed++;
    }

    let ackedSeq = 0;
    while (seenSet.has(ackedSeq + 1)) ackedSeq++;
    const gaps: number[] = [];
    for (let s = ackedSeq + 1; s <= maxSeqInFile; s++) {
        if (!seenSet.has(s)) gaps.push(s);
    }

    const nextCursor: SyncCursorState = {
        ackedSeq,
        gaps,
        seenSeqs: [...seenSet].sort((a, b) => a - b),
        fileHash,
    };
    state.syncCursors[deviceId][shardMonth] = nextCursor;

    return { skippedUnchanged: false, processed, skippedUserEdited, conflicts, cursor: nextCursor };
}

export function parseDiaryShardFileName(fileName: string): {
    isShard: boolean;
    isConflict: boolean;
    isBackup: boolean;
    deviceId?: string;
    shardMonth?: string;
} {
    const clean = String(fileName || "").trim();
    if (!clean || clean.startsWith(".")) {
        return { isShard: false, isConflict: false, isBackup: false };
    }
    if (/\.bak$/i.test(clean)) {
        return { isShard: false, isConflict: false, isBackup: true };
    }
    if (!/\.json$/i.test(clean)) {
        return { isShard: false, isConflict: false, isBackup: false };
    }
    const isConflict = /(?:冲突|conflicted)/i.test(clean);
    const exactMatch = clean.match(/^(.+?)-(\d{4}-\d{2})\.json$/i);
    if (exactMatch && !isConflict) {
        return {
            isShard: true,
            isConflict: false,
            isBackup: false,
            deviceId: exactMatch[1],
            shardMonth: exactMatch[2],
        };
    }
    if (isConflict) {
        const prefixMatch = clean.match(/^(.+?)-(\d{4}-\d{2})(?=[\s.(（]|$)/i);
        return {
            isShard: false,
            isConflict: true,
            isBackup: false,
            deviceId: prefixMatch?.[1],
            shardMonth: prefixMatch?.[2],
        };
    }
    return { isShard: false, isConflict: false, isBackup: false };
}

export function isDiaryShardConflictFile(fileName: string): boolean {
    return parseDiaryShardFileName(fileName).isConflict;
}

export async function discoverAllDeviceShards(
    transport: SiyuanDiaryTransport,
    storagePrefix: string,
): Promise<{
    shards: Array<{ fileName: string; shardPath: string; deviceId: string; shardMonth: string }>;
    conflictFiles: Array<{ fileName: string; filePath: string; deviceId?: string; shardMonth?: string }>;
}> {
    if (typeof transport.readDir !== "function") {
        return { shards: [], conflictFiles: [] };
    }
    const eventsDir = `${storagePrefix}/events`;
    let entries: Array<{ name: string; isDir?: boolean }> = [];
    try {
        entries = (await transport.readDir(eventsDir)) || [];
    } catch (err) {
        if (isConfirmedFileNotFoundError(err)) {
            return { shards: [], conflictFiles: [] };
        }
        throw err instanceof Error ? err : new Error(String(err));
    }

    const shards: Array<{ fileName: string; shardPath: string; deviceId: string; shardMonth: string }> = [];
    const conflictFiles: Array<{ fileName: string; filePath: string; deviceId?: string; shardMonth?: string }> = [];
    for (const entry of entries) {
        if (!entry || entry.isDir || !entry.name) continue;
        const parsed = parseDiaryShardFileName(entry.name);
        if (parsed.isShard && parsed.deviceId && parsed.shardMonth) {
            shards.push({
                fileName: entry.name,
                shardPath: `${eventsDir}/${entry.name}`,
                deviceId: parsed.deviceId,
                shardMonth: parsed.shardMonth,
            });
        } else if (parsed.isConflict) {
            conflictFiles.push({
                fileName: entry.name,
                filePath: `${eventsDir}/${entry.name}`,
                deviceId: parsed.deviceId,
                shardMonth: parsed.shardMonth,
            });
        }
    }
    return { shards, conflictFiles };
}

async function writeShardBackupSnapshot(
    transport: Pick<SiyuanDiaryTransport, "getFileText" | "putFile">,
    backupPath: string,
    params: {
        kind: "shard_compact_backup" | "conflict_copy_backup";
        shardPath: string;
        deviceId: string;
        shardMonth: string;
        records: ShardEventRecord[];
        now?: number;
    },
): Promise<{ backupPath: string; sha256: string; expiresAt: number }> {
    const createdAt = params.now ?? Date.now();
    const expiresAt = createdAt + SHARD_BACKUP_TTL_MS;
    const payloadStr = JSON.stringify(params.records);
    const sha256 = sha256Hex(payloadStr);
    const envelope: ShardCompactionBackupEnvelope = {
        schemaVersion: 1,
        kind: params.kind,
        shardPath: params.shardPath,
        deviceId: params.deviceId,
        shardMonth: params.shardMonth,
        createdAt,
        expiresAt,
        sha256,
        records: params.records,
    };
    const serialized = JSON.stringify(envelope, null, 2);
    const expectedHash = sha256Hex(serialized);
    await transport.putFile(backupPath, serialized);
    const readBack = await transport.getFileText(backupPath);
    if (sha256Hex(readBack) !== expectedHash) {
        throw new DiaryReadbackVerificationError(`Shard backup readback hash mismatch for ${backupPath}`);
    }
    return { backupPath, sha256, expiresAt };
}

/**
 * 仅压缩本设备自身写月分片（严禁改写其他设备分片）：
 * - 同一 eventId 保留最新版本记录（revision/updatedAt/seq 最高，含 tombstone 防复活）；
 * - 被折叠旧版本的 seq 记入 surviving.supersededSeqs，保证他端对账 ackedSeq 无假缺口；
 * - 压缩写回前自动生成 30 天 .bak 快照并执行 SHA-256 写后回读校验。
 */
export async function compactOwnDeviceShard(
    transport: SiyuanDiaryTransport,
    options: {
        storagePrefix: string;
        ownDeviceId: string;
        targetDeviceId: string;
        shardMonth: string;
        now?: number;
    },
): Promise<ShardCompactionSummary> {
    const { storagePrefix, ownDeviceId, targetDeviceId, shardMonth } = options;
    if (!ownDeviceId || targetDeviceId !== ownDeviceId) {
        throw new Error(
            `[DIARY-SHARD-COMPACT-FORBIDDEN] Refusing to compact foreign device shard "${targetDeviceId}" (ownDeviceId="${ownDeviceId}")`,
        );
    }
    const shardPath = `${storagePrefix}/events/${ownDeviceId}-${shardMonth}.json`;
    await flushShardQueue(shardPath);

    return withShardWriteLock(shardPath, async () => {
        let records: ShardEventRecord[] = [];
        try {
            const fresh = await readShardFresh(transport, storagePrefix, ownDeviceId, shardMonth);
            records = fresh.records;
        } catch (err) {
            if (isConfirmedFileNotFoundError(err)) {
                return {
                    deviceId: ownDeviceId,
                    shardMonth,
                    shardPath,
                    skippedUnchanged: true,
                    beforeCount: 0,
                    afterCount: 0,
                    removedRevisions: 0,
                };
            }
            throw err instanceof Error ? err : new Error(String(err));
        }

        if (records.length <= 1) {
            return {
                deviceId: ownDeviceId,
                shardMonth,
                shardPath,
                skippedUnchanged: true,
                beforeCount: records.length,
                afterCount: records.length,
                removedRevisions: 0,
            };
        }

        const byEventId = new Map<string, ShardEventRecord[]>();
        for (const rec of records) {
            const list = byEventId.get(rec.eventId) ?? [];
            list.push(rec);
            byEventId.set(rec.eventId, list);
        }

        const compacted: ShardEventRecord[] = [];
        let hasRemovals = false;
        for (const list of byEventId.values()) {
            if (list.length === 1) {
                compacted.push(list[0]);
                continue;
            }
            hasRemovals = true;
            const sorted = [...list].sort((a, b) => {
                const cmp = compareRecordVersion(
                    { revision: a.revision, updatedAt: a.updatedAt, deviceId: ownDeviceId },
                    { revision: b.revision, updatedAt: b.updatedAt, deviceId: ownDeviceId },
                );
                if (cmp !== 0) return cmp;
                return Number(a.seq || 0) - Number(b.seq || 0);
            });
            const winner = { ...sorted[sorted.length - 1] };
            const superseded = new Set<number>(Array.isArray(winner.supersededSeqs) ? winner.supersededSeqs : []);
            for (const older of sorted.slice(0, -1)) {
                if (typeof older.seq === "number" && Number.isInteger(older.seq) && older.seq > 0 && older.seq !== winner.seq) {
                    superseded.add(older.seq);
                }
                if (Array.isArray(older.supersededSeqs)) {
                    for (const ss of older.supersededSeqs) {
                        if (typeof ss === "number" && Number.isInteger(ss) && ss > 0 && ss !== winner.seq) superseded.add(ss);
                    }
                }
            }
            if (superseded.size > 0) {
                winner.supersededSeqs = [...superseded].sort((a, b) => a - b);
            }
            compacted.push(winner);
        }

        if (!hasRemovals) {
            return {
                deviceId: ownDeviceId,
                shardMonth,
                shardPath,
                skippedUnchanged: true,
                beforeCount: records.length,
                afterCount: records.length,
                removedRevisions: 0,
            };
        }

        compacted.sort((a, b) => Number(a.seq || 0) - Number(b.seq || 0));

        const backupPath = `${storagePrefix}/events/${ownDeviceId}-${shardMonth}.compact.bak`;
        const bakRes = await writeShardBackupSnapshot(transport, backupPath, {
            kind: "shard_compact_backup",
            shardPath,
            deviceId: ownDeviceId,
            shardMonth,
            records,
            now: options.now,
        });

        const serialized = JSON.stringify(compacted, null, 2);
        const expectedHash = sha256Hex(serialized);
        await transport.putFile(shardPath, serialized);
        const readBack = await transport.getFileText(shardPath);
        if (sha256Hex(readBack) !== expectedHash) {
            throw new DiaryReadbackVerificationError(`Compacted shard readback hash mismatch for ${shardPath}`);
        }

        return {
            deviceId: ownDeviceId,
            shardMonth,
            shardPath,
            skippedUnchanged: false,
            beforeCount: records.length,
            afterCount: compacted.length,
            removedRevisions: records.length - compacted.length,
            backupPath: bakRes.backupPath,
            backupSha256: bakRes.sha256,
            backupExpiresAt: bakRes.expiresAt,
        };
    });
}

export async function compactAllOwnDeviceShards(
    transport: SiyuanDiaryTransport,
    options: {
        storagePrefix: string;
        ownDeviceId: string;
        now?: number;
    },
): Promise<ShardCompactionSummary[]> {
    const { shards } = await discoverAllDeviceShards(transport, options.storagePrefix);
    const ownShards = shards.filter((s) => s.deviceId === options.ownDeviceId);
    const summaries: ShardCompactionSummary[] = [];
    for (const s of ownShards) {
        const res = await compactOwnDeviceShard(transport, {
            storagePrefix: options.storagePrefix,
            ownDeviceId: options.ownDeviceId,
            targetDeviceId: s.deviceId,
            shardMonth: s.shardMonth,
            now: options.now,
        });
        summaries.push(res);
    }
    return summaries;
}

/**
 * 扫描并幂等重放残留同步冲突副本（*(冲突* / *conflicted*）：
 * - 对每个冲突副本先写入 30 天 .bak 快照，再按版本先后与防手删/防误删规则幂等重放；
 * - 仅当全部记录处理收敛无错误时才清理原冲突副本文件（Fail-Closed）。
 */
export async function scanAndReplayShardConflictCopies(
    state: ReconcileEngineState,
    transport: SiyuanDiaryTransport,
    options: {
        storagePrefix: string;
        ownDeviceId: string;
        ensureDiaryDoc: (bizDate: string) => Promise<string>;
        removeReplayedConflictCopy?: boolean;
        blockLevelOverwriteProof?: ReadonlySet<string> | null;
        persistCheckpoint?: (state: ReconcileEngineState) => Promise<void>;
        now?: number;
    },
): Promise<ConflictCopyReplaySummary> {
    const { storagePrefix, ensureDiaryDoc, blockLevelOverwriteProof } = options;
    const removeAfter = options.removeReplayedConflictCopy !== false;
    const { shards, conflictFiles } = await discoverAllDeviceShards(transport, storagePrefix);
    const summary: ConflictCopyReplaySummary = {
        scannedFiles: shards.length + conflictFiles.length,
        conflictFilesFound: conflictFiles.length,
        replayedFiles: 0,
        replayedEvents: 0,
        skippedDuplicates: 0,
        skippedUserEdited: 0,
        conflictsQueued: 0,
        removedFiles: [],
        errors: [],
    };
    const pendingRemovals: string[] = [];

    for (const conflict of conflictFiles) {
        try {
            const raw = await transport.getFileText(conflict.filePath);
            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) {
                summary.errors.push({ file: conflict.filePath, error: "Conflict shard is not a JSON array" });
                continue;
            }
            const records = parsed as ShardEventRecord[];
            const sourceDeviceId = conflict.deviceId || options.ownDeviceId || "conflict-copy";
            const shardMonth = conflict.shardMonth || (records[0] ? getWriteShardMonth(records[0].recordedAt || records[0].deletedAt || records[0].updatedAt) : "unknown");

            const backupPath = `${conflict.filePath}.replayed.bak`;
            await writeShardBackupSnapshot(transport, backupPath, {
                kind: "conflict_copy_backup",
                shardPath: conflict.filePath,
                deviceId: sourceDeviceId,
                shardMonth,
                records,
                now: options.now,
            });

            const sortedRecords = [...records].sort((a, b) => Number(a.seq || 0) - Number(b.seq || 0));
            const initialQueueLen = state.conflictQueue.length;
            for (const rec of sortedRecords) {
                const cur = state.appliedRevisions.get(rec.eventId);
                if (cur && compareRecordVersion({ revision: rec.revision, updatedAt: rec.updatedAt, deviceId: sourceDeviceId }, cur) <= 0) {
                    summary.skippedDuplicates++;
                    continue;
                }
                if (rec.op === "upsert" || rec.op === "patch") {
                    const liveRows = await findLiveBlocksByEventId(transport, rec.eventId);
                    if (rec.op === "upsert") {
                        if (liveRows.length === 0) {
                            if (cur && cur.projectedBefore) {
                                const hasProof = Boolean(blockLevelOverwriteProof && blockLevelOverwriteProof.has(rec.eventId));
                                if (!state.autoBackfillOnMissing || !hasProof) {
                                    state.conflictQueue.push({
                                        kind: "missing_projected_block_without_tombstone",
                                        eventId: rec.eventId,
                                        deviceId: sourceDeviceId,
                                        shardMonth,
                                        reason: hasProof ? "auto_backfill_disabled" : "no_block_level_signal_excluding_manual_delete",
                                    });
                                    continue;
                                }
                            }
                            const docId = await ensureDiaryDoc(rec.bizDate);
                            const attrs = buildRecordAttrs(rec);
                            const dom = buildDiaryListDom({
                                blockId: rec.blockId,
                                text: rec.managedText || "",
                                attrs,
                            });
                            await appendDomInDiaryZone(transport, docId, dom, true, {
                                blockId: rec.blockId,
                                eventId: rec.eventId,
                            });
                            const liveDom = await transport.getBlockDOM(rec.blockId);
                            if (!liveDom || liveDom.id !== rec.blockId) {
                                throw new DiaryReadbackVerificationError(`Conflict replay readback missing for ${rec.blockId}`);
                            }
                            state.appliedRevisions.set(rec.eventId, {
                                revision: rec.revision,
                                updatedAt: rec.updatedAt,
                                deviceId: sourceDeviceId,
                                op: rec.op,
                                blockId: rec.blockId,
                                managedTextHash: rec.managedTextHash,
                                projectedBefore: true,
                            });
                            summary.replayedEvents++;
                        } else {
                            const targetId = liveRows[0].id;
                            const patchAttrs: Record<string, string> = {
                                "custom-lv-revision": String(rec.revision),
                            };
                            if (rec.amount !== undefined) patchAttrs["custom-lv-amount"] = rec.amount;
                            await transport.setBlockAttrs(targetId, patchAttrs);
                            state.appliedRevisions.set(rec.eventId, {
                                revision: rec.revision,
                                updatedAt: rec.updatedAt,
                                deviceId: sourceDeviceId,
                                op: rec.op,
                                blockId: targetId,
                                managedTextHash: rec.managedTextHash,
                                projectedBefore: true,
                            });
                            summary.replayedEvents++;
                        }
                    } else {
                        const targetId = liveRows[0]?.id || rec.blockId;
                        const attrs = buildRecordAttrs(rec);
                        if (liveRows.length > 0) {
                            // HM-A-04：冲突副本回放同样先比对实时正文哈希，用户改过的块不覆盖
                            const protection = patchTargetProtection(liveRows[0].content, rec, cur);
                            if (protection.protectedByUserEdit) {
                                state.conflictQueue.push({
                                    kind: "patch_user_edited_block_protected",
                                    eventId: rec.eventId,
                                    deviceId: sourceDeviceId,
                                    shardMonth,
                                    blockId: targetId,
                                    expectedHash: protection.expectedHash,
                                    actualHash: protection.actualHash,
                                    actualContent: liveRows[0].content,
                                    incomingManagedText: rec.managedText,
                                    incomingManagedTextHash: rec.managedTextHash,
                                });
                                summary.skippedUserEdited++;
                                continue;
                            }
                            const innerDom = buildDiaryListItemDom({
                                blockId: targetId,
                                text: rec.managedText || "",
                                attrs,
                            });
                            await transport.updateBlock(targetId, innerDom, "dom");
                        } else {
                            if (cur && cur.projectedBefore) {
                                const hasProof = Boolean(blockLevelOverwriteProof && blockLevelOverwriteProof.has(rec.eventId));
                                if (!state.autoBackfillOnMissing || !hasProof) {
                                    state.conflictQueue.push({
                                        kind: "missing_projected_block_without_tombstone",
                                        eventId: rec.eventId,
                                        deviceId: sourceDeviceId,
                                        shardMonth,
                                        reason: hasProof ? "auto_backfill_disabled" : "no_block_level_signal_excluding_manual_delete",
                                    });
                                    continue;
                                }
                            }
                            const docId = await ensureDiaryDoc(rec.bizDate);
                            const listDom = buildDiaryListDom({
                                blockId: targetId,
                                text: rec.managedText || "",
                                attrs,
                            });
                            await appendDomInDiaryZone(transport, docId, listDom, true, {
                                blockId: targetId,
                                eventId: rec.eventId,
                            });
                        }
                        state.appliedRevisions.set(rec.eventId, {
                            revision: rec.revision,
                            updatedAt: rec.updatedAt,
                            deviceId: sourceDeviceId,
                            op: rec.op,
                            blockId: targetId,
                            managedTextHash: rec.managedTextHash,
                            projectedBefore: true,
                        });
                        summary.replayedEvents++;
                    }
                } else if (rec.op === "tombstone") {
                    const liveRows = await findLiveBlocksByEventId(transport, rec.eventId);
                    for (const { row, rowAttrs } of await readTombstoneCandidatesWithAttrs(transport, liveRows)) {
                        const rowRev = Number(rowAttrs["custom-lv-revision"] || 0);
                        const currentTextHash = sha256Hex(row.content.trim());
                        if (
                            rowAttrs["custom-lv-event-id"] === rec.eventId &&
                            rowRev <= rec.revision &&
                            currentTextHash === rec.managedTextHash
                        ) {
                            await transport.deleteBlock(row.id);
                        } else {
                            state.conflictQueue.push({
                                kind: "tombstone_user_edited_block_protected",
                                eventId: rec.eventId,
                                blockId: row.id,
                                expectedHash: rec.managedTextHash,
                                actualHash: currentTextHash,
                                actualContent: row.content,
                            });
                        }
                    }
                    state.appliedRevisions.set(rec.eventId, {
                        revision: rec.revision,
                        updatedAt: rec.updatedAt,
                        deviceId: sourceDeviceId,
                        op: "tombstone",
                        blockId: null,
                        managedTextHash: rec.managedTextHash,
                        projectedBefore: false,
                    });
                    summary.replayedEvents++;
                }
            }
            summary.conflictsQueued += state.conflictQueue.length - initialQueueLen;
            summary.replayedFiles++;
            if (removeAfter && typeof transport.removeFile === "function") {
                pendingRemovals.push(conflict.filePath);
            }
        } catch (err) {
            summary.errors.push({
                file: conflict.filePath,
                error: err instanceof Error ? err.message : String(err),
            });
        }
    }
    if (pendingRemovals.length > 0) {
        try {
            if (options.persistCheckpoint) {
                await options.persistCheckpoint(state);
            } else {
                await saveReconcileState(transport, storagePrefix, state);
            }
            for (const filePath of pendingRemovals) {
                try {
                    await transport.removeFile!(filePath);
                    summary.removedFiles.push(filePath);
                } catch (err) {
                    summary.errors.push({
                        file: filePath,
                        error: err instanceof Error ? err.message : String(err),
                    });
                }
            }
        } catch (err) {
            summary.errors.push({
                file: `${storagePrefix}/reconcile-state.json`,
                error: err instanceof Error ? err.message : String(err),
            });
        }
    }
    return summary;
}

// ── 高频流水业务直写引擎 ──────────────────────────────────────────────────

export function getOrCreateDeviceId(): string {
    const KEY = "lv_home_device_id_v1";
    try {
        if (typeof localStorage !== "undefined") {
            const existing = localStorage.getItem(KEY);
            if (existing && /^[a-z0-9_-]{4,}$/i.test(existing)) return existing;
            const created = `dev-${newSiYuanId().slice(-7)}`;
            localStorage.setItem(KEY, created);
            return created;
        }
    } catch { /* ignore */ }
    return "dev-local";
}

function localYmdToday(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function isValidIsoDate(value: string): boolean {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!m) return false;
    const yyyy = Number(m[1]);
    const mm = Number(m[2]);
    const dd = Number(m[3]);
    const d = new Date(yyyy, mm - 1, dd);
    return d.getFullYear() === yyyy && d.getMonth() + 1 === mm && d.getDate() === dd;
}

const STRICT_HISTORY_GO_LAYOUT_RE = /^(?:2006|01|02|1|2|[-_./ \u4e00-\u9fff])+$/;
const STRICT_HISTORY_SPRIG_DATE_RE = /^now\s*\|\s*date\s*(?:"([^"]*)"|'([^']*)')$/;

function expandHistoryDailyNoteSavePath(pathTemplate: string, bizDate: string): string | null {
    const raw = String(pathTemplate || "").trim();
    if (!raw || !isValidIsoDate(bizDate)) return null;
    const [yyyy, mm, dd] = bizDate.split("-");
    let hasUnsupportedSyntax = false;
    const rendered = raw.replace(/\{\{([\s\S]*?)\}\}/g, (_all: string, expr: string): string => {
        const trimmedExpr = expr.trim();
        const sprigMatch = trimmedExpr.match(STRICT_HISTORY_SPRIG_DATE_RE);
        const layout = sprigMatch ? (sprigMatch[1] ?? sprigMatch[2] ?? "") : "";
        if (
            !sprigMatch
            || !layout
            || !STRICT_HISTORY_GO_LAYOUT_RE.test(layout)
            || !/(?:2006|01|02|1|2)/.test(layout)
            || /_2/.test(layout)
        ) {
            hasUnsupportedSyntax = true;
            return "";
        }
        return layout.replace(/2006|01|02|1|2/g, (tok: string): string => {
            if (tok === "2006") return yyyy;
            if (tok === "01") return mm;
            if (tok === "02") return dd;
            if (tok === "1") return String(Number(mm));
            if (tok === "2") return String(Number(dd));
            return tok;
        });
    });
    if (hasUnsupportedSyntax || rendered.includes("{") || rendered.includes("}")) {
        return null;
    }
    const collapsed = rendered
        .trim()
        .replace(/\\+/g, "/")
        .replace(/\/+/g, "/")
        .replace(/\/+$/, "");
    if (!collapsed) return null;
    const normalized = collapsed.startsWith("/") ? collapsed : `/${collapsed}`;
    return normalized === "/" ? null : normalized;
}

function isCompatibleHistoryDailyRow(
    row: { id?: string; hpath?: string; ial?: string } | undefined,
    targetDateKey: string,
    targetYmd: string,
): boolean {
    if (!row) return true;
    const ial = String(row.ial ?? "");
    const ialMatches = [...ial.matchAll(/custom-dailynote-(\d{8})/g)];
    if (ialMatches.some((m) => m[1] !== targetYmd)) return false;
    const hpath = String(row.hpath ?? "");
    if (/[（(]冲突|\(Conflicted|conflict/i.test(hpath)) return false;
    const dateTail = hpath.match(/(\d{4}-\d{2}-\d{2})(?:\.[^/]+)?$/);
    if (dateTail && dateTail[1] !== targetDateKey) return false;
    return true;
}

/**
 * 双日期策略（bizDate vs recordedAt）定位目标日记文档：
 * 1. 当日或已有对应 bizDate 日记 → 写入该 bizDate 日记；
 * 2. 补记历史日且该日无日记：
 *    - createHistoryDiaryDoc=true 时创建该日日记；
 *    - 默认写入今日日记，并在正文显式标出 [补记 YYYY-MM-DD]。
 */
export async function resolveTargetDailyNoteDoc(
    bizDate: string,
    options?: {
        createHistoryDiaryDoc?: boolean;
        transport?: Pick<SiyuanDiaryTransport, "sql">;
        knownEcosystemNotebookIds?: ReadonlySet<string>;
    },
): Promise<{ docId: string; isBackdateToToday: boolean }> {
    if (!isValidIsoDate(bizDate)) {
        throw new Error(`非法业务日期格式: ${String(bizDate)}`);
    }
    const today = localYmdToday();
    const targetYmd = bizDate.replace(/-/g, "");
    const sqlFn = options?.transport?.sql ?? ((stmt: string) => sql(stmt));
    let notebooks: NotebookInfo[];
    try {
        notebooks = await listNotebooks();
    } catch (err: any) {
        if (options?.transport && !hasCustomTransport() && err?.code === "ERR_PACKAGE_PATH_NOT_EXPORTED") {
            notebooks = [];
        } else {
            throw err;
        }
    }
    if (!Array.isArray(notebooks)) {
        throw new Error("获取思源笔记本列表失败");
    }
    const openNotebookIds = new Set(notebooks.filter((nb) => !nb.closed).map((nb) => nb.id));
    const nonPluginOpenIds = new Set(
        notebooks.filter((nb) => !nb.closed && !isRegisteredEcosystemNotebook(nb, options?.knownEcosystemNotebookIds)).map((nb) => nb.id),
    );
    const hasNbCatalog = notebooks.length > 0;
    const pickDiaryDocFromRows = (rows: unknown): string => {
        if (!Array.isArray(rows) || rows.length === 0) return "";
        const validRows = rows.filter((r: any) => {
            if (!r?.id) return false;
            if (!hasNbCatalog || !r.box) return true;
            return openNotebookIds.has(String(r.box));
        });
        if (validRows.length === 0) return "";
        const preferred = validRows.find((r: any) => !hasNbCatalog || !r.box || nonPluginOpenIds.has(String(r.box)));
        return String((preferred ?? validRows[0]).id);
    };

    // 先查目标日期是否已有思源日记（排除已关闭笔记本，按创建时间升序稳定选择；SQL 失败严格 fail-closed）
    const existingRows = await sqlFn(
        `SELECT DISTINCT b.id, b.root_id, b.box FROM attributes a JOIN blocks b ON b.id = a.block_id WHERE a.name = 'custom-dailynote-${escapeSqlLiteral(targetYmd)}' AND b.type='d' ORDER BY b.created ASC, b.id ASC`,
    );
    if (!Array.isArray(existingRows)) {
        throw new Error("查询目标日期日记失败");
    }
    const picked = pickDiaryDocFromRows(existingRows);
    if (picked) {
        return { docId: picked, isBackdateToToday: false };
    }

    if (bizDate !== today && options?.createHistoryDiaryDoc) {
        let localDailyNbId = "";
        try {
            const w = typeof window !== "undefined" ? (window as any) : undefined;
            const rawLocal = w?.siyuan?.storage?.["local-dailynoteid"];
            if (typeof rawLocal === "string") localDailyNbId = rawLocal.trim();
        } catch { /* ignore */ }

        const openNb =
            (localDailyNbId ? notebooks.find((nb) => nb.id === localDailyNbId && !nb.closed && !isRegisteredEcosystemNotebook(nb, options?.knownEcosystemNotebookIds)) : undefined) ||
            notebooks.find((nb) => !nb.closed && !isRegisteredEcosystemNotebook(nb, options?.knownEcosystemNotebookIds)) ||
            notebooks.find((nb) => !nb.closed);
        if (!openNb) {
            throw new Error("未找到可用开放笔记本，无法创建历史日记");
        }

        const createdDocId = await withDailyNoteLock(`lvhome:history:${openNb.id}:${bizDate}`, async () => {
            const reRows = await sqlFn(
                `SELECT DISTINCT b.id, b.box FROM attributes a JOIN blocks b ON b.id = a.block_id WHERE a.name = 'custom-dailynote-${escapeSqlLiteral(targetYmd)}' AND b.type='d' AND b.box='${escapeSqlLiteral(openNb.id)}' ORDER BY b.created ASC, b.id ASC`,
            );
            if (!Array.isArray(reRows)) {
                throw new Error("历史日记回查返回异常结构");
            }
            const rePicked = pickDiaryDocFromRows(reRows);
            if (rePicked) return rePicked;

            const confRes = await post<{ conf?: { dailyNoteSavePath?: unknown }; dailyNoteSavePath?: unknown }>(
                "/api/notebook/getNotebookConf",
                { notebook: openNb.id },
                { retries: 0 },
            );
            const rawTpl = String(confRes?.conf?.dailyNoteSavePath ?? confRes?.dailyNoteSavePath ?? "").trim();
            const targetHPath = expandHistoryDailyNoteSavePath(rawTpl, bizDate);
            if (!targetHPath) {
                throw new Error(`无法安全解析笔记本 ${openNb.id} 的 dailyNoteSavePath 模板`);
            }

            const checkExistingInNotebook = async (): Promise<string> => {
                const hpathRes = await post<unknown>(
                    "/api/filetree/getIDsByHPath",
                    { notebook: openNb.id, path: targetHPath },
                    { retries: 0 },
                );
                if (!Array.isArray(hpathRes) || hpathRes.some((id) => typeof id !== "string" || !id.trim())) {
                    throw new Error("getIDsByHPath 返回异常结构");
                }
                if (hpathRes.length > 0) {
                    const candidateId = String(hpathRes[0]).trim();
                    const verifyRows = await sqlFn(
                        `SELECT id, hpath, ial FROM blocks WHERE id='${escapeSqlLiteral(candidateId)}' LIMIT 1`,
                    );
                    if (!Array.isArray(verifyRows)) {
                        throw new Error("历史日记校验查询失败");
                    }
                    if (verifyRows[0] && !isCompatibleHistoryDailyRow(verifyRows[0], bizDate, targetYmd)) {
                        throw new Error(`历史日记路径 ${targetHPath} 已被其他日期占用`);
                    }
                    await setBlockAttrs(candidateId, { [`custom-dailynote-${targetYmd}`]: targetYmd }).catch(() => undefined);
                    return candidateId;
                }
                const byAttrRows = await sqlFn(
                    `SELECT DISTINCT b.id, b.box FROM attributes a JOIN blocks b ON b.id = a.block_id WHERE a.name = 'custom-dailynote-${escapeSqlLiteral(targetYmd)}' AND b.type='d' AND b.box='${escapeSqlLiteral(openNb.id)}' ORDER BY b.created ASC, b.id ASC`,
                );
                if (!Array.isArray(byAttrRows)) {
                    throw new Error("历史日记属性回查失败");
                }
                return pickDiaryDocFromRows(byAttrRows);
            };

            const existingByPath = await checkExistingInNotebook();
            if (existingByPath) return existingByPath;

            try {
                const docId = await createDocWithMd(openNb.id, targetHPath, `# ${bizDate}`, { retries: 0 });
                await setBlockAttrs(docId, { [`custom-dailynote-${targetYmd}`]: targetYmd }).catch(() => undefined);
                return docId;
            } catch (err) {
                // 写结果未知/异常后先在同本只读回查，确认已落盘则直接复用，防止重放双建
                const recovered = await checkExistingInNotebook().catch(() => "");
                if (recovered) return recovered;
                if (isWriteResultUnknown(err)) {
                    throw new Error(`历史日记创建结果未知且回查未命中 (${targetHPath})`);
                }
                throw err;
            }
        });

        return { docId: createdDocId, isBackdateToToday: false };
    }

    // 写入默认当日日记：统一委托 lv-notice-kit 三态探针与单飞建档，严禁绕过或宽正则兜底
    if (hasNbCatalog && openNotebookIds.size === 0) {
        throw new Error("工作区无可用开放笔记本，无法定位或创建思源默认当日日记");
    }

    let localTodayNb = "";
    try {
        const w = typeof window !== "undefined" ? (window as any) : undefined;
        const rawLocal = w?.siyuan?.storage?.["local-dailynoteid"];
        if (typeof rawLocal === "string") localTodayNb = rawLocal.trim();
    } catch { /* ignore */ }

    const preferredTodayNb = hasNbCatalog
        ? (
            (localTodayNb && nonPluginOpenIds.has(localTodayNb) ? localTodayNb : "") ||
            notebooks.find((nb) => !nb.closed && !isRegisteredEcosystemNotebook(nb, options?.knownEcosystemNotebookIds))?.id ||
            ""
        )
        : "";

    const kitPostFn = async (endpoint: string, payload: Record<string, unknown>) => {
        if (endpoint === "/api/query/sql" && options?.transport?.sql) {
            try {
                const rows = await options.transport.sql(String(payload?.stmt ?? ""));
                return { code: 0, data: rows };
            } catch (err) {
                return { code: -1, msg: err instanceof Error ? err.message : String(err) };
            }
        }
        try {
            const data = await post(endpoint, payload, { retries: 0 });
            return { code: 0, data };
        } catch (err) {
            return {
                code: err instanceof KernelError ? err.code : -1,
                msg: err instanceof Error ? err.message : String(err),
            };
        }
    };

    const cacheScope = options?.transport ?? getTransportScope();
    const probe = await findTodayDailyNoteProbe(preferredTodayNb || undefined, {
        postFn: kitPostFn,
        strictSprig: true,
        skipNormalize: true,
        cacheScope,
    });

    let todayDocId = "";
    if (probe.status === "found") {
        const liveCheck = await sqlFn(
            `SELECT id, box FROM blocks WHERE id = '${escapeSqlLiteral(probe.docId)}' AND type='d' LIMIT 1`,
        );
        if (!Array.isArray(liveCheck)) {
            throw new Error("核验当日日记存活性失败");
        }
        if (liveCheck.length === 0 || !liveCheck[0]?.id) {
            throw new Error("探针命中的当日日记已不存在，已中止写入");
        }
        const box = String(liveCheck[0].box ?? "");
        if (hasNbCatalog && box && (!openNotebookIds.has(box) || isRegisteredEcosystemNotebook({ id: box }, options?.knownEcosystemNotebookIds))) {
            throw new Error("探针命中的当日日记位于已关闭或生态专属笔记本，已中止写入");
        }
        todayDocId = String(liveCheck[0].id);
    } else if (probe.status === "confirmed-missing") {
        if (hasNbCatalog && !preferredTodayNb) {
            throw new Error("未找到可用的非生态开放日记本，拒绝创建当日日记");
        }
        todayDocId = (await findOrCreateTodayDailyNoteDocId(preferredTodayNb || undefined, {
            postFn: kitPostFn,
            strictSprig: true,
            skipNormalize: true,
            cacheScope,
        })) || "";
    } else {
        throw new Error(`当日日记探测状态未知 (${probe.reason})，已中止写入`);
    }

    if (!todayDocId) {
        throw new Error("无法定位或创建思源默认当日日记");
    }

    return {
        docId: todayDocId,
        isBackdateToToday: bizDate !== today,
    };
}

export interface RecordDiaryEventInput {
    module: string;
    action: string;
    target: string;
    avId?: string;
    bizDate: string;
    recordedAt?: string;
    text: string;
    amount?: string | number;
    quantity?: string | number;
    odometer?: string | number;
    eventId?: string;
    blockId?: string;
    createHistoryDiaryDoc?: boolean;
    extraAttrs?: Record<string, string>;
    transport?: SiyuanDiaryTransport;
    coalesce?: boolean;
    immediate?: boolean;
}

export async function recordHighFrequencyDiaryEvent(
    plugin: any,
    input: RecordDiaryEventInput,
): Promise<{
    eventId: string;
    blockId: string;
    docId: string;
    shardPath: string;
    bizDate: string;
    recordedAt: string;
}> {
    const transport = input.transport ?? createSiyuanDiaryTransport(plugin);
    const recordedAt = input.recordedAt || new Date().toISOString();
    const bizDate = input.bizDate || localYmdToday();
    const eventId = input.eventId || `evt-${newSiYuanId()}`;
    const blockId = input.blockId || newSiYuanId();

    const { docId, isBackdateToToday } = await resolveTargetDailyNoteDoc(bizDate, {
        createHistoryDiaryDoc: input.createHistoryDiaryDoc,
        transport,
    });

    const finalText = isBackdateToToday && !input.text.includes(`[补记 ${bizDate}]`)
        ? `[补记 ${bizDate}] ${input.text}`
        : input.text;

    const extraAttrs: Record<string, string> = { ...(input.extraAttrs ?? {}) };
    if (input.quantity !== undefined && input.quantity !== "") extraAttrs["custom-lv-quantity"] = String(input.quantity);
    if (input.odometer !== undefined && input.odometer !== "") extraAttrs["custom-lv-odometer"] = String(input.odometer);

    const amountStr = input.amount !== undefined && input.amount !== "" ? String(input.amount) : undefined;
    const attrs = buildRecordAttrs({
        eventId,
        revision: 1,
        module: input.module,
        action: input.action,
        target: input.target,
        avId: input.avId,
        bizDate,
        recordedAt,
        updatedAt: recordedAt,
        amount: amountStr,
        extraAttrs,
    });

    const writeRes = await writeDiaryEnvelopeDom(transport, {
        docId,
        blockId,
        text: finalText,
        attrs,
    });

    const deviceId = getOrCreateDeviceId();
    const textHash = sha256Hex(finalText.trim());
    const shardMonth = getWriteShardMonth(recordedAt);
    const shardPath = `${HOME_STORAGE_PREFIX}/events/${deviceId}-${shardMonth}.json`;
    const shardRecord: Omit<ShardEventRecord, "seq"> = {
        eventId,
        revision: 1,
        op: "upsert",
        bizDate,
        recordedAt,
        updatedAt: recordedAt,
        module: input.module,
        action: input.action,
        target: input.target,
        avId: input.avId,
        amount: amountStr,
        blockId: writeRes.blockId,
        managedText: finalText,
        managedTextHash: textHash,
        extraAttrs,
    };

    const shouldCoalesce =
        input.coalesce === true ||
        (input.coalesce === undefined && !input.transport && !hasCustomTransport() && typeof window !== "undefined");

    if (shouldCoalesce && !input.immediate && !isHighRiskShardRecord(shardRecord)) {
        void enqueueShardRecord(transport, HOME_STORAGE_PREFIX, deviceId, shardRecord)
            .then(async () => {
                await commitAppliedRevisionsToReconcileState(transport, HOME_STORAGE_PREFIX, [
                    { deviceId, record: shardRecord },
                ]).catch((err) => {
                    recordSyncReconcileFailure("diary.record-hf.commit-applied", err, { eventId, deviceId, shardMonth });
                });
            })
            .catch((err) => {
                console.warn("[LvHome] 写月分片合并防抖落盘失败（已转存 Durable Outbox，未提交 appliedRevisions）:", err);
            });
    } else {
        try {
            await enqueueShardRecord(transport, HOME_STORAGE_PREFIX, deviceId, shardRecord, { immediate: true });
        } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            throw new DiaryShardWriteError(`日记事件分片写入失败：${msg}`, {
                blockId: writeRes.blockId,
                eventId,
                docId,
                op: "upsert",
                cause: err,
            });
        }
        await commitAppliedRevisionsToReconcileState(transport, HOME_STORAGE_PREFIX, [
            { deviceId, record: shardRecord },
        ]).catch((err) => {
            recordSyncReconcileFailure("diary.record-hf.commit-applied", err, { eventId, deviceId, shardMonth });
        });
    }

    return {
        eventId,
        blockId: writeRes.blockId,
        docId,
        shardPath,
        bizDate,
        recordedAt,
    };
}

/**
 * 删除日记流水事件（先写分片 Tombstone，再校验指纹删除块；若用户手工编辑正文则保护不删）
 */
export async function deleteDiaryEventWithTombstone(
    plugin: any,
    params: {
        eventId: string;
        blockId: string;
        module: string;
        action: string;
        target: string;
        bizDate: string;
        prevRevision?: number;
        expectedText?: string;
        transport?: SiyuanDiaryTransport;
    },
): Promise<{ deleted: boolean; protectedByUserEdit: boolean }> {
    const transport = params.transport ?? createSiyuanDiaryTransport(plugin);
    const deviceId = getOrCreateDeviceId();
    const nowIso = new Date().toISOString();
    const liveDom = await transport.getBlockDOM(params.blockId).catch(() => null);
    const liveText = extractLiveTextFromDom(liveDom?.dom);
    const expectedHash = sha256Hex((params.expectedText ?? liveText).trim());

    try {
        await flushAllShardQueues();
        await enqueueShardRecord(transport, HOME_STORAGE_PREFIX, deviceId, {
            eventId: params.eventId,
            revision: (params.prevRevision ?? 1) + 1,
            op: "tombstone",
            bizDate: params.bizDate,
            recordedAt: nowIso,
            deletedAt: nowIso,
            updatedAt: nowIso,
            module: params.module,
            action: params.action,
            target: params.target,
            blockId: params.blockId,
            managedTextHash: expectedHash,
        }, { immediate: true, outboxOnFail: false });
    } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        throw new DiaryShardWriteError(`删除墓碑分片写入失败，已中止删块以防多端复活：${msg}`, {
            blockId: params.blockId,
            eventId: params.eventId,
            op: "tombstone",
            cause: err,
        });
    }

    if (!liveDom || liveDom.id !== params.blockId) {
        return { deleted: false, protectedByUserEdit: false };
    }
    if (params.expectedText && sha256Hex(liveText.trim()) !== sha256Hex(params.expectedText.trim())) {
        return { deleted: false, protectedByUserEdit: true };
    }
    await transport.deleteBlock(params.blockId);
    return { deleted: true, protectedByUserEdit: false };
}

export interface QueriedDiaryEvent {
    blockId: string;
    docId: string;
    content: string;
    eventId: string;
    module: string;
    action: string;
    target: string;
    avId?: string;
    bizDate: string;
    recordedAt?: string;
    amount?: number;
    sign: number;
    flowScope?: string;
    attrs: Record<string, string>;
}

/**
 * 跨层聚合 SQL 投影：
 * 单表精确查 attributes (name='custom-lv-source' AND value='siyuan-home') + blocks.ial JS 内存解析，
 * 显式 LIMIT Keyset 分页（彻底消除 64 行截断与前导通配符 LIKE '%...'）+ getBlockDOM 存活性校验。
 */
export async function queryDiaryEventsFromSql(
    transport?: Pick<SiyuanDiaryTransport, "sql" | "getBlockDOM">,
    options?: { targetId?: string; moduleId?: string; verifyLiveDom?: boolean },
): Promise<QueriedDiaryEvent[]> {
    const t = transport ?? createSiyuanDiaryTransport();
    const rows = await queryBlocksByAttrKeyset(t, {
        attrName: options?.targetId ? "custom-lv-target" : "custom-lv-source",
        attrValue: options?.targetId ? options.targetId : "siyuan-home",
        pageSize: 100,
    });

    const results: QueriedDiaryEvent[] = [];
    for (const r of rows) {
        const blockId = String(r.id ?? "");
        const docId = String(r.root_id ?? "");
        if (!blockId) continue;

        const attrs = parseIalAttributes(String(r.ial ?? ""));
        if (attrs["custom-lv-source"] !== "siyuan-home") continue;
        if (attrs["custom-lv-type"] && attrs["custom-lv-type"] !== "event-log") continue;
        if (options?.moduleId && attrs["custom-lv-module"] !== options.moduleId) continue;

        let content = String(r.content ?? "");
        if (options?.verifyLiveDom) {
            try {
                const live = await t.getBlockDOM(blockId);
                if (!live || live.id !== blockId) continue;
                const liveTxt = extractLiveTextFromDom(live.dom);
                if (liveTxt) content = liveTxt;
            } catch {
                continue;
            }
        }

        const rawAmt = attrs["custom-lv-amount"];
        const parsedAmt = rawAmt !== undefined && rawAmt !== "" ? Number(rawAmt) : undefined;
        const sign = attrs["custom-lv-sign"] === "-1" ? -1 : 1;

        results.push({
            blockId,
            docId,
            content,
            eventId: attrs["custom-lv-event-id"] || blockId,
            module: attrs["custom-lv-module"] || "",
            action: attrs["custom-lv-action"] || "",
            target: attrs["custom-lv-target"] || "",
            avId: attrs["custom-lv-avid"] || undefined,
            bizDate: attrs["custom-lv-biz-date"] || "",
            recordedAt: attrs["custom-lv-recorded-at"] || undefined,
            amount: parsedAmt !== undefined && Number.isFinite(parsedAmt) ? parsedAmt : undefined,
            sign,
            flowScope: attrs["custom-lv-flow-scope"] || undefined,
            attrs,
        });
    }
    return results;
}
