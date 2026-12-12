import { describe, it, expect } from "vitest";
import {
    assertStudyWriteAllowed,
    StudyWriteBlockedError,
    type StudyWriteGuardDeps,
} from "@/core/study/study-write-guard";

const REF = {
    avId: "av-scores",
    avBlockId: "blk-scores",
    docId: "doc-scores",
    notebook: "nb-1",
    columns: { name: "k-name", member: "k-member", date: "k-date", subject: "k-subject" },
};
const PLUGIN = {
    settings: { dbRefs: { "study-scores": REF, "study-homework": REF } },
    runtime: {},
};

function notebook(overrides: Record<string, unknown> = {}) {
    return { id: "nb-1", name: "普通笔记本", closed: false, encrypted: false, ...overrides };
}

function makeDeps(overrides: Partial<StudyWriteGuardDeps> = {}): StudyWriteGuardDeps {
    return {
        listNotebooks: (async () => [notebook()]) as any,
        sql: (async () => [{ box: "nb-1" }]) as any,
        assertAvRefBound: (async () => ({ avId: "av-scores", avBlockId: "blk-scores", dom: "" })) as any,
        assertSameEncryptionBoundary: (async () => ({ notebookId: "nb-1", encrypted: false })) as any,
        isReadOnly: () => false,
        ...overrides,
    };
}

async function captureError(promise: Promise<unknown>): Promise<StudyWriteBlockedError> {
    let error: unknown;
    try {
        await promise;
    } catch (err) {
        error = err;
    }
    expect(error).toBeInstanceOf(StudyWriteBlockedError);
    return error as StudyWriteBlockedError;
}

describe("study-write-guard 严格 fail-closed 矩阵", () => {
    it("全部条件满足时返回 ref/box/notebook", async () => {
        const target = await assertStudyWriteAllowed({
            plugin: PLUGIN,
            moduleId: "study-scores",
            dbRef: REF,
            memberAvItemId: "row-a",
            deps: makeDeps(),
        });
        expect(target.box).toBe("nb-1");
        expect(target.notebook.name).toBe("普通笔记本");
        expect(target.ref.avId).toBe("av-scores");
    });

    it("客态：中文拒绝，不做任何 IO", async () => {
        const err = await captureError(assertStudyWriteAllowed({
            plugin: { ...PLUGIN, runtime: { guestModeActive: true } },
            moduleId: "study-scores",
            dbRef: REF,
            memberAvItemId: "row-a",
            deps: makeDeps({
                listNotebooks: (async () => { throw new Error("should not call"); }) as any,
            }),
        }));
        expect(err.code).toBe("guest");
        expect(err.message).toContain("访客模式");
    });

    it("只读/发布模式：中文拒绝", async () => {
        const err = await captureError(assertStudyWriteAllowed({
            plugin: PLUGIN,
            moduleId: "study-scores",
            dbRef: REF,
            memberAvItemId: "row-a",
            deps: makeDeps({ isReadOnly: () => true }),
        }));
        expect(err.code).toBe("read-only");
        expect(err.message).toContain("只读");
    });

    it("未建库：avId 缺失 → 中文拒绝", async () => {
        const err = await captureError(assertStudyWriteAllowed({
            plugin: { settings: { dbRefs: { "study-scores": { avBlockId: "blk-scores" } } } },
            moduleId: "study-scores",
            memberAvItemId: "row-a",
            deps: makeDeps(),
        }));
        expect(err.code).toBe("not-provisioned");
        expect(err.message).toContain("尚未建库");
    });

    it("成员未同步：memberAvItemId 为空 → 中文拒绝", async () => {
        const err = await captureError(assertStudyWriteAllowed({
            plugin: PLUGIN,
            moduleId: "study-scores",
            dbRef: REF,
            memberAvItemId: "  ",
            deps: makeDeps(),
        }));
        expect(err.code).toBe("member-not-synced");
        expect(err.message).toContain("成员尚未同步");
    });

    it("绑定变化：assertAvRefBound 抛错 → 中文拒绝", async () => {
        const err = await captureError(assertStudyWriteAllowed({
            plugin: PLUGIN,
            moduleId: "study-scores",
            dbRef: REF,
            memberAvItemId: "row-a",
            deps: makeDeps({ assertAvRefBound: (async () => { throw new Error("mismatch"); }) as any }),
        }));
        expect(err.code).toBe("binding");
        expect(err.message).toContain("绑定已变化");
    });

    it("无法确认 box：SQL 失败 → fail-closed，不查清单", async () => {
        let listCalls = 0;
        const err = await captureError(assertStudyWriteAllowed({
            plugin: PLUGIN,
            moduleId: "study-scores",
            dbRef: { ...REF, notebook: undefined },
            memberAvItemId: "row-a",
            deps: makeDeps({
                sql: (async () => { throw new Error("sql down"); }) as any,
                listNotebooks: (async () => { listCalls++; return [notebook()]; }) as any,
            }),
        }));
        expect(err.code).toBe("unknown-box");
        expect(err.message).toContain("无法确认");
        expect(listCalls).toBe(0);
    });

    it("无法读取笔记本清单 → fail-closed（共享 gate 会 fail-open，这里必须拒绝）", async () => {
        const err = await captureError(assertStudyWriteAllowed({
            plugin: PLUGIN,
            moduleId: "study-scores",
            dbRef: REF,
            memberAvItemId: "row-a",
            deps: makeDeps({ listNotebooks: (async () => { throw new Error("ls failed"); }) as any }),
        }));
        expect(err.code).toBe("unknown-box");
    });

    it("笔记本已关闭 → 中文拒绝", async () => {
        const err = await captureError(assertStudyWriteAllowed({
            plugin: PLUGIN,
            moduleId: "study-scores",
            dbRef: REF,
            memberAvItemId: "row-a",
            deps: makeDeps({ listNotebooks: (async () => [notebook({ closed: true })]) as any }),
        }));
        expect(err.code).toBe("notebook-closed");
        expect(err.message).toContain("关闭");
    });

    it("加密本（含已解锁）→ 中文拒绝并带笔记本名", async () => {
        const err = await captureError(assertStudyWriteAllowed({
            plugin: PLUGIN,
            moduleId: "study-scores",
            dbRef: REF,
            memberAvItemId: "row-a",
            deps: makeDeps({ listNotebooks: (async () => [notebook({ name: "加密档案", encrypted: true, unlocked: true })]) as any }),
        }));
        expect(err.code).toBe("encrypted");
        expect(err.message).toContain("加密");
        expect(err.message).toContain("加密档案");
    });

    it("笔记本清单缺少目标 box → 无法确认，拒绝", async () => {
        const err = await captureError(assertStudyWriteAllowed({
            plugin: PLUGIN,
            moduleId: "study-scores",
            dbRef: REF,
            memberAvItemId: "row-a",
            deps: makeDeps({ listNotebooks: (async () => [notebook({ id: "other" })]) as any }),
        }));
        expect(err.code).toBe("unknown-box");
    });
});
