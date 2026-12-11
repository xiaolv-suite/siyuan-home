/**
 * 加密笔记本准入（SiYuan 3.9 适配）。
 *
 * 背景：3.9 起加密笔记本内统一拒绝闪卡 / 标签 / 资源写入，内核直接返回
 * `Conf.Language(313)` 之类无法解释的错误。管家会写：
 * - 生活流水 / 日记正文里的内联标签（`#日常#`，走 doc-sync 与日记信封）；
 * - 台账附件资源（`/api/asset/upload`）与思源 OCR 结果落盘（`/api/asset/ocr`）。
 * 这些入口在加密笔记本里必须先给出可读提示，而不是把内核错误原样丢给用户。
 *
 * 契约（与拾遗 / 闪卡 / 人脉同一约定）：
 * - 只拦「已确认属于加密笔记本」的目标；取不到清单或块归属时放行给内核兜底，
 *   并且不缓存坏结果（下一次入口仍会重试）。
 * - 读 / 搜索 / 下载不受影响：本模块只提供写入口卫兵。
 * - 普通文档 / 块 / 属性写入不拦：3.9 在解锁后的加密本内仍允许，过度拦截会让
 *   用户彻底失去该笔记本的写能力；只有「带标签的块写入 / 资源写入 / OCR」被拒绝。
 * - 加密本即使已解锁也一律拒绝上述三类写入：跨接口读写与 `?box=` 资源语义不稳定。
 * - 判定逻辑各仓一份，不下沉 lv-kit（冻结期）。
 *
 * 依赖注入：本模块不 import 任何内核传输层，gate 由 siyuan.ts 绑定，
 * 避免 siyuan.ts ↔ 本模块的循环依赖。
 */

export interface NotebookAccessLike {
    id: string;
    name?: string;
    encrypted?: boolean;
    unlocked?: boolean;
    closed?: boolean;
    state?: string;
}

export interface EncryptedCheckResult {
    ok: boolean;
    /** 命中的加密笔记本 ID（去重、按发现顺序）。 */
    notebookIDs: string[];
    /** 命中的加密笔记本名称（与 notebookIDs 等长，缺失名称时回退 ID）。 */
    names: string[];
    /** 加密笔记本内的块 ID（checkBlocks 才有）。 */
    blockedBlockIDs: string[];
}

export interface EncryptedNotebookGateDeps {
    /** 全量笔记本（含已关闭）：3.9 加密本未解锁时通常是 closed=true。 */
    listNotebooks: () => Promise<NotebookAccessLike[]>;
    /** 块 ID → 所属笔记本 ID；查不到的块不出现在 Map 中。 */
    blockNotebooks: (blockIDs: readonly string[]) => Promise<Map<string, string>>;
}

export interface EncryptedNotebookGate {
    /** 丢弃缓存；同步 / 切换工作空间 / 用户解锁加密本后调用。 */
    invalidate(): void;
    /** 用一份最新笔记本列表刷新缓存（内部已拉过列表时顺手同步）。 */
    prime(notebooks: readonly NotebookAccessLike[]): void;
    encryptedNotebookIDs(): string[];
    isEncryptedNotebookID(notebookID: string): boolean;
    encryptedNotebookName(notebookID: string): string;
    checkNotebook(notebookID: string): Promise<EncryptedCheckResult>;
    checkBlocks(blockIDs: readonly string[]): Promise<EncryptedCheckResult>;
}

const ENCRYPTED_STATES = new Set(["Locked", "Unlocked", "Unlocking", "Locking"]);

/** 加密本判定：3.9 起 lsNotebooks 给 encrypted，同时可能带 unlocked/state。 */
export function isEncryptedNotebook(notebook: NotebookAccessLike | null | undefined): boolean {
    if (!notebook) return false;
    if (notebook.encrypted === true) return true;
    if (notebook.unlocked === true) return true;
    return ENCRYPTED_STATES.has(String(notebook.state ?? "").trim());
}

function emptyResult(): EncryptedCheckResult {
    return { ok: true, notebookIDs: [], names: [], blockedBlockIDs: [] };
}

function collect(
    notebookMap: Map<string, string>,
    ids: Iterable<string>,
    blockedBlockIDs: string[] = [],
): EncryptedCheckResult {
    const notebookIDs: string[] = [];
    const names: string[] = [];
    for (const id of ids) {
        if (!id || !notebookMap.has(id) || notebookIDs.includes(id)) continue;
        notebookIDs.push(id);
        names.push(notebookMap.get(id) || id);
    }
    return { ok: notebookIDs.length === 0, notebookIDs, names, blockedBlockIDs };
}

export function createEncryptedNotebookGate(deps: EncryptedNotebookGateDeps): EncryptedNotebookGate {
    const CACHE_TTL_MS = 30_000;
    let encrypted: Map<string, string> | null = null;
    let cachedAt = 0;
    let pending: Promise<Map<string, string>> | null = null;

    const buildMap = (list: readonly NotebookAccessLike[]): Map<string, string> => {
        const map = new Map<string, string>();
        for (const notebook of list ?? []) {
            const id = String(notebook?.id ?? "").trim();
            if (!id || !isEncryptedNotebook(notebook)) continue;
            map.set(id, String(notebook?.name ?? "").trim() || id);
        }
        return map;
    };

    const load = async (): Promise<Map<string, string>> => {
        if (encrypted && Date.now() - cachedAt <= CACHE_TTL_MS) return encrypted;
        if (pending) return pending;
        pending = deps.listNotebooks()
            .then((list) => {
                encrypted = buildMap(list);
                cachedAt = Date.now();
                return encrypted;
            })
            .catch(() => new Map<string, string>())
            .finally(() => {
                pending = null;
            });
        return pending;
    };

    return {
        invalidate() {
            encrypted = null;
            cachedAt = 0;
            pending = null;
        },
        prime(notebooks) {
            encrypted = buildMap(notebooks ?? []);
            cachedAt = Date.now();
        },
        encryptedNotebookIDs() {
            return encrypted ? [...encrypted.keys()] : [];
        },
        isEncryptedNotebookID(notebookID) {
            const id = String(notebookID ?? "").trim();
            return Boolean(id && encrypted?.has(id));
        },
        encryptedNotebookName(notebookID) {
            const id = String(notebookID ?? "").trim();
            return (id && encrypted?.get(id)) || "";
        },
        async checkNotebook(notebookID) {
            const id = String(notebookID ?? "").trim();
            if (!id) return emptyResult();
            return collect(await load(), [id]);
        },
        async checkBlocks(blockIDs) {
            const ids = [...new Set((blockIDs ?? []).map((id) => String(id ?? "").trim()).filter(Boolean))];
            if (ids.length === 0) return emptyResult();
            const map = await load();
            if (map.size === 0) return emptyResult();
            let blockMap: Map<string, string>;
            try {
                blockMap = await deps.blockNotebooks(ids);
            } catch {
                return emptyResult();
            }
            const blockedBlockIDs: string[] = [];
            const hitNotebooks: string[] = [];
            for (const blockID of ids) {
                const notebookID = String(blockMap?.get(blockID) ?? "").trim();
                if (!notebookID || !map.has(notebookID)) continue;
                blockedBlockIDs.push(blockID);
                if (!hitNotebooks.includes(notebookID)) hitNotebooks.push(notebookID);
            }
            return collect(map, hitNotebooks, blockedBlockIDs);
        },
    };
}

/* ---------- 默认 gate 绑定（由 siyuan.ts 注入真实内核 IO，避免循环依赖） ---------- */

let defaultGate: EncryptedNotebookGate | null = null;

export function bindEncryptedNotebookGate(gate: EncryptedNotebookGate | null): void {
    defaultGate = gate;
}

/** 已绑定的 gate；未绑定（测试/极早期）返回 null，调用方放行。 */
export function boundEncryptedNotebookGate(): EncryptedNotebookGate | null {
    return defaultGate;
}

/* ---------- 3.9 拒绝类别：带标签的块写入 / 资源写入 / OCR ---------- */

/**
 * 是否含思源内联标签语法 `#标签#`（可含空格子级）。
 * 先剔除代码块与行内代码，避免把 `#!/bin/sh#` 之类误判为标签。
 */
export function containsSiyuanTag(markdown: string | null | undefined): boolean {
    const text = String(markdown ?? "");
    if (!text.includes("#")) return false;
    const withoutCode = text
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/`[^`\n]*`/g, " ");
    // 标签：前后不能紧跟字母数字/井号，内部至少一个非空白字符，闭区间不超过 64 字符
    return /(^|[^\w#])#[^\s#][^#\n]{0,62}#($|[^\w#])/.test(withoutCode);
}

/** 资源路径 → 归属笔记本：`?box=` 或 `/<box>/assets/...`；无法判定返回空串。 */
export function notebookIDOfAssetPath(path: string | null | undefined): string {
    const raw = String(path ?? "").trim();
    if (!raw) return "";
    const boxed = /[?&]box=([^&#\s]+)/.exec(raw);
    if (boxed) {
        try {
            return decodeURIComponent(boxed[1]).trim();
        } catch {
            return boxed[1].trim();
        }
    }
    const match = /^\/(\d{14}-[0-9a-z]{7})\/assets\//.exec(raw);
    return match ? match[1] : "";
}

export class EncryptedNotebookError extends Error {
    readonly notebookName: string;
    constructor(notebookName: string, message?: string) {
        super(message ?? encryptedNotebookBlockedMessage(notebookName));
        this.name = "EncryptedNotebookError";
        this.notebookName = notebookName;
    }
}

export function isEncryptedNotebookError(error: unknown): error is EncryptedNotebookError {
    if (error instanceof EncryptedNotebookError) return true;
    return typeof error === "object" && error !== null
        && (error as { name?: unknown }).name === "EncryptedNotebookError"
        && typeof (error as { notebookName?: unknown }).notebookName === "string";
}

const DEFAULT_BLOCKED_ZH = "「${name}」是加密笔记本，暂不支持标签、附件与 OCR 写入。请改用普通笔记本。";
const DEFAULT_BLOCKED_ZH_UNKNOWN = "内容位于加密笔记本，暂不支持标签、附件与 OCR 写入。请改用普通笔记本。";

/**
 * 用户提示：优先走调用方传入的 `t()`（i18n 键 `encryptedNotebook.blocked`），
 * 缺失或未传时用中文兜底，保证任何调用路径都能给出可读文案。
 */
export function encryptedNotebookBlockedMessage(
    notebookName: string,
    t?: (key: string) => string,
): string {
    const name = String(notebookName ?? "").trim();
    const raw = typeof t === "function" ? String(t("encryptedNotebook.blocked") ?? "") : "";
    const template = raw && raw !== "encryptedNotebook.blocked" ? raw : DEFAULT_BLOCKED_ZH;
    if (!name) return DEFAULT_BLOCKED_ZH_UNKNOWN;
    return template.replace("${name}", name);
}

/** 写入口卫兵：目标笔记本是加密本时抛 EncryptedNotebookError。 */
export async function assertNotebookAcceptsAssets(notebookID: string): Promise<void> {
    if (!notebookID || !defaultGate) return;
    const hit = await defaultGate.checkNotebook(notebookID);
    if (!hit.ok) throw new EncryptedNotebookError(hit.names[0] || hit.notebookIDs[0]);
}

/** 建文档卫兵：正文带 `#标签#` 且目标笔记本是加密本时抛错；不带标签的建文档放行。 */
export async function assertNotebookAcceptsTags(notebookID: string, markdown: string | null | undefined): Promise<void> {
    if (!notebookID || !defaultGate || !containsSiyuanTag(markdown)) return;
    await assertNotebookAcceptsAssets(notebookID);
}

/** 写入口卫兵：块落在加密本内且本次写入带标签时抛错；不带标签的普通写入放行。 */
export async function assertBlockAcceptsTags(blockID: string, markdown: string | null | undefined): Promise<void> {
    if (!blockID || !defaultGate || !containsSiyuanTag(markdown)) return;
    const hit = await defaultGate.checkBlocks([blockID]);
    if (!hit.ok) throw new EncryptedNotebookError(hit.names[0] || hit.notebookIDs[0]);
}

/** 资源路径卫兵：`?box=` / `/<box>/assets/` 归属加密本时抛错；无法判定放行。 */
export async function assertAssetPathAcceptsWrite(path: string | null | undefined): Promise<void> {
    const notebookID = notebookIDOfAssetPath(path);
    if (!notebookID) return;
    await assertNotebookAcceptsAssets(notebookID);
}
