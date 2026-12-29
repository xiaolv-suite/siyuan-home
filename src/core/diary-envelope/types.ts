// T-W3-06：diary-envelope 五域拆解（types 域）。所有导出由 ../diary-envelope.ts 统一 re-export。
import { KernelError } from "../siyuan";
import { mapConcurrent } from "@/libs/core/lv-concurrency";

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

export function compareRecordVersion(
    a: { revision: number; updatedAt: string; deviceId: string },
    b: { revision: number; updatedAt: string; deviceId: string },
): number {
    if (a.revision !== b.revision) return a.revision - b.revision;
    if (a.updatedAt !== b.updatedAt) return a.updatedAt > b.updatedAt ? 1 : -1;
    if (a.deviceId !== b.deviceId) return a.deviceId > b.deviceId ? 1 : -1;
    return 0;
}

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
