/**
 * 学业写入守卫（12.15 严格版，fail-closed）。
 *
 * 与共享加密 gate 的差异：共享 gate 在取不到笔记本清单/块归属时会放行给内核兜底；
 * 未成年人学业档案不能赌，本卫兵「不能证明安全就不写」：
 *   guest → read-only/publish → 未建库 → 成员未同步 → 绑定变化
 *   → 查 box / listNotebooks → 关闭本 → 加密本 → assertSameEncryptionBoundary
 *
 * 复用：
 * - encrypted-notebook.ts / lv-encrypted-notebook 的 `isEncryptedNotebookBlocked`；
 * - entity-doc-binding.ts 的 `assertSameEncryptionBoundary`（同笔记本/关闭本/加密边界）；
 * - siyuan.ts 的 `assertAvRefBound`（dbRef.avId === live data-av-id）。
 */
import type { DbRef } from "@/types";
import {
    AvEncryptionBoundaryError,
    assertAvRefBound,
    listNotebooks,
    sql,
    type NotebookInfo,
} from "@/core/siyuan";
import { assertSameEncryptionBoundary } from "@/core/entity-doc-binding";
import { isEncryptedNotebookBlocked } from "@/core/encrypted-notebook";

export type StudyWriteModuleId = "study-scores" | "study-homework";

export type StudyWriteBlockCode =
    | "guest"
    | "read-only"
    | "not-provisioned"
    | "member-not-synced"
    | "binding"
    | "unknown-box"
    | "notebook-closed"
    | "encrypted";

export class StudyWriteBlockedError extends Error {
    readonly code: StudyWriteBlockCode;
    readonly notebookName?: string;

    constructor(code: StudyWriteBlockCode, message: string, notebookName?: string) {
        super(message);
        this.name = "StudyWriteBlockedError";
        this.code = code;
        this.notebookName = notebookName;
    }
}

export interface StudyWriteGuardDeps {
    listNotebooks?: typeof listNotebooks;
    sql?: typeof sql;
    assertAvRefBound?: typeof assertAvRefBound;
    assertSameEncryptionBoundary?: typeof assertSameEncryptionBoundary;
    isEncryptedNotebookBlocked?: typeof isEncryptedNotebookBlocked;
    /** 测试注入；默认读 window.siyuan.isReadOnly / isPublish */
    isReadOnly?: () => boolean;
}

export interface StudyWriteGuardOptions {
    plugin: {
        settings?: { dbRefs?: Record<string, DbRef> };
        runtime?: { guestModeActive?: boolean };
    } | null | undefined;
    moduleId: StudyWriteModuleId;
    dbRef?: DbRef;
    memberAvItemId?: string;
    deps?: StudyWriteGuardDeps;
}

export interface StudyWriteTarget {
    ref: DbRef;
    box: string;
    notebook: NotebookInfo;
}

function blocked(code: StudyWriteBlockCode, notebookName?: string): StudyWriteBlockedError {
    const name = String(notebookName ?? "").trim();
    switch (code) {
        case "guest":
            return new StudyWriteBlockedError(code, "访客模式下不能录入学业数据。");
        case "read-only":
            return new StudyWriteBlockedError(code, "当前思源处于只读/发布模式，无法写入学业档案。");
        case "not-provisioned":
            return new StudyWriteBlockedError(
                code,
                "学业台账（成绩/作业）尚未建库。请先在台账库启用对应模块并完成建库。",
            );
        case "member-not-synced":
            return new StudyWriteBlockedError(
                code,
                "成员尚未同步到台账。请打开成员页保存一次后再试。",
            );
        case "binding":
            return new StudyWriteBlockedError(
                code,
                "台账绑定已变化（可能被移动或重建）。请刷新页面后再试。",
            );
        case "unknown-box":
            return new StudyWriteBlockedError(
                code,
                "无法确认台账所在笔记本，已停止写入以防写错位置。请刷新后重试。",
            );
        case "notebook-closed":
            return new StudyWriteBlockedError(
                code,
                `台账所在笔记本${name ? `「${name}」` : ""}已关闭，无法写入。请先打开笔记本。`,
                name || undefined,
            );
        case "encrypted":
            return new StudyWriteBlockedError(
                code,
                `「学业档案」位于加密笔记本${name ? `「${name}」` : ""}。学业档案不能存放在加密本；请把台账文档移到普通笔记本后再录入。`,
                name || undefined,
            );
    }
}

function defaultIsReadOnly(): boolean {
    if (typeof window === "undefined") return false;
    const w = window as any;
    return w?.siyuan?.isReadOnly === true
        || w?.siyuan?.isPublish === true
        || w?.siyuan?.config?.readonly === true;
}

/**
 * 严格写入前置校验。成功返回目标 ref/box/notebook；任一条件无法证明安全即抛
 * StudyWriteBlockedError（中文 message + 稳定 code），调用方不得继续写。
 */
export async function assertStudyWriteAllowed(options: StudyWriteGuardOptions): Promise<StudyWriteTarget> {
    const deps = options.deps ?? {};
    const plugin = options.plugin;
    if (plugin?.runtime?.guestModeActive) throw blocked("guest");
    if ((deps.isReadOnly ?? defaultIsReadOnly)()) throw blocked("read-only");

    const ref = options.dbRef ?? plugin?.settings?.dbRefs?.[options.moduleId];
    if (!ref?.avId) throw blocked("not-provisioned");

    const memberAvItemId = String(options.memberAvItemId ?? "").trim();
    if (!memberAvItemId) throw blocked("member-not-synced");

    if (!ref.avBlockId) throw blocked("binding");
    try {
        await (deps.assertAvRefBound ?? assertAvRefBound)({
            avId: ref.avId,
            avBlockId: ref.avBlockId,
            docId: ref.docId,
        });
    } catch {
        throw blocked("binding");
    }

    // 严格查 box：即使 dbRef.notebook 有值也以 blocks.box 为准；查不到就 fail-closed。
    const probeId = String(ref.docId || ref.avBlockId || "").trim();
    if (!probeId) throw blocked("unknown-box");
    let box = "";
    try {
        const rows = await (deps.sql ?? sql)<{ box: string }>(
            `SELECT box FROM blocks WHERE id='${probeId.replace(/'/g, "''")}' LIMIT 1`,
        );
        box = String(rows?.[0]?.box ?? "").trim();
    } catch {
        throw blocked("unknown-box");
    }
    if (!box) throw blocked("unknown-box");
    const declaredBox = String(ref.notebook ?? "").trim();
    if (declaredBox && declaredBox !== box) throw blocked("unknown-box");

    let notebooks: NotebookInfo[];
    try {
        notebooks = await (deps.listNotebooks ?? listNotebooks)();
    } catch {
        throw blocked("unknown-box");
    }
    if (!Array.isArray(notebooks) || notebooks.length === 0) throw blocked("unknown-box");

    const notebook = notebooks.find((nb) => String(nb?.id ?? "") === box);
    if (!notebook) throw blocked("unknown-box");
    if (notebook.closed) throw blocked("notebook-closed", notebook.name);
    if ((deps.isEncryptedNotebookBlocked ?? isEncryptedNotebookBlocked)(notebook)) {
        throw blocked("encrypted", notebook.name || notebook.id);
    }

    // 复用实体文档的 fail-closed 边界校验：同笔记本、本存在且未关闭、加密状态一致。
    try {
        const boundary = await (deps.assertSameEncryptionBoundary ?? assertSameEncryptionBoundary)({
            dbRef: { ...ref, notebook: box },
            notebooks,
        });
        if (boundary?.encrypted) throw blocked("encrypted", notebook.name || notebook.id);
        if (boundary?.notebookId && boundary.notebookId !== box) throw blocked("unknown-box");
    } catch (err) {
        if (err instanceof StudyWriteBlockedError) throw err;
        const message = err instanceof Error ? err.message : String(err);
        if (err instanceof AvEncryptionBoundaryError || /加密|关闭|笔记本/.test(message)) {
            if (/关闭/.test(message)) throw blocked("notebook-closed", notebook.name);
            if (/加密/.test(message)) throw blocked("encrypted", notebook.name);
        }
        throw blocked("unknown-box");
    }

    return { ref, box, notebook };
}
