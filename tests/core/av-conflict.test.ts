import { describe, it, expect, vi, afterEach } from "vitest";
import { setCell, setAvConflictHandler, AvWriteConflictError } from "@/core/siyuan";
import { canonicalizeAvCell, avCellValuesEqual, resolveAvWriteConflict } from "@/core/av-conflict";
import { setTransport } from "@/core/siyuan-transport";

function installTransport(initialCell: any, options: { readFails?: boolean } = {}) {
    let current = structuredClone(initialCell);
    const writes: any[] = [];
    const reads: any[] = [];
    setTransport(async (url, body) => {
        if (url === "/api/av/renderAttributeView") {
            reads.push(body);
            if (options.readFails) throw new Error("render failed");
            return {
                code: 0,
                msg: "",
                data: {
                    view: {
                        columns: [{ id: "c-note", name: "备注", type: "text" }],
                        rows: [{ id: "row-1", cells: [{ value: structuredClone(current) }] }],
                        rowCount: 1,
                    },
                },
            };
        }
        if (url === "/api/av/setAttributeViewBlockAttr") {
            writes.push(body);
            current = { ...body.value, keyID: body.keyID };
            return { code: 0, msg: "", data: null };
        }
        return { code: 0, msg: "", data: null };
    });
    return { writes, reads, getCurrent: () => current };
}

afterEach(() => {
    setTransport(undefined);
    setAvConflictHandler(null);
});

describe("AV 写入乐观锁与冲突弹窗基础", () => {
    it("期望值一致时正常写入；未传 expectedValue 时不做额外回读", async () => {
        const initial = { keyID: "c-note", type: "text", text: { content: "旧值" } };
        const state = installTransport(initial);
        await setCell("av-1", "c-note", "row-1", { type: "text", text: { content: "新值" } }, {
            expectedValue: { type: "text", text: { content: "旧值" } },
        });
        expect(state.reads).toHaveLength(1);
        expect(state.writes).toHaveLength(1);
        expect(state.writes[0].value).toEqual({ type: "text", text: { content: "新值" } });

        await setCell("av-1", "c-note", "row-1", { type: "text", text: { content: "再次写入" } });
        expect(state.reads).toHaveLength(1);
        expect(state.writes).toHaveLength(2);
    });

    it("期望值与内核当前值不一致时弹冲突解析器；选择 overwrite 才写入", async () => {
        const initial = { keyID: "c-note", type: "text", text: { content: "他人已改" } };
        const state = installTransport(initial);
        const onConflict = vi.fn().mockResolvedValue("overwrite");
        await setCell("av-1", "c-note", "row-1", { type: "text", text: { content: "我的值" } }, {
            expectedValue: { type: "text", text: { content: "旧值" } },
            onConflict,
        });
        expect(onConflict).toHaveBeenCalledTimes(1);
        expect(onConflict.mock.calls[0][0]).toMatchObject({ avID: "av-1", keyID: "c-note", itemID: "row-1" });
        expect(state.writes).toHaveLength(1);
    });

    it("冲突时选择 reload/cancel 抛 AvWriteConflictError 且零写入", async () => {
        for (const choice of ["reload", "cancel"] as const) {
            const state = installTransport({ keyID: "c-note", type: "text", text: { content: "他人已改" } });
            await expect(setCell("av-1", "c-note", "row-1", { type: "text", text: { content: "我的值" } }, {
                expectedValue: { type: "text", text: { content: "旧值" } },
                onConflict: () => choice,
            })).rejects.toMatchObject({ name: "AvWriteConflictError", code: "AV_WRITE_CONFLICT", choice });
            expect(state.writes).toHaveLength(0);
        }
    });

    it("回读失败时 Fail-Closed 取消写入并说明乐观锁校验失败", async () => {
        const state = installTransport({ keyID: "c-note", type: "text", text: { content: "旧值" } }, { readFails: true });
        await expect(setCell("av-1", "c-note", "row-1", { type: "text", text: { content: "新值" } }, {
            expectedValue: { type: "text", text: { content: "旧值" } },
        })).rejects.toThrow(/AV 乐观锁校验失败.*无法回读最新单元格/);
        expect(state.writes).toHaveLength(0);
    });

    it("canonical 比较忽略 keyID/空值包装；全局冲突处理器可注入并在 unload 清理", async () => {
        expect(avCellValuesEqual(
            { type: "text", text: { content: "旧值" } },
            { keyID: "c-note", blockID: "row-1", type: "text", text: { content: "旧值" } },
        )).toBe(true);
        expect(avCellValuesEqual({ type: "mSelect", mSelect: [] }, null)).toBe(true);
        expect(avCellValuesEqual({ type: "text", text: { content: "A" } }, { keyID: "x", type: "text", text: { content: "B" } })).toBe(false);
        expect(canonicalizeAvCell({ type: "checkbox", checkbox: { checked: true } })).not.toBe(canonicalizeAvCell({ type: "checkbox", checkbox: { checked: false } }));

        const handler = vi.fn().mockResolvedValue("overwrite");
        setAvConflictHandler(handler);
        const choice = await resolveAvWriteConflict({
            avID: "av-1", keyID: "c", itemID: "r", expectedValue: 1, actualValue: 2, attemptedValue: 3,
        });
        expect(choice).toBe("overwrite");
        expect(handler).toHaveBeenCalledTimes(1);
    });

    it("冲突弹窗源码与 i18n 键齐备（reload/overwrite/cancel 三动作）", async () => {
        const fs = await import("node:fs");
        const path = await import("node:path");
        const root = path.resolve(process.cwd());
        const conflictSrc = fs.readFileSync(path.join(root, "src/core/av-conflict.ts"), "utf8");
        const siyuanSrc = fs.readFileSync(path.join(root, "src/core/siyuan.ts"), "utf8");
        const idxSrc = fs.readFileSync(path.join(root, "src/index.ts"), "utf8");
        expect(conflictSrc).toContain("showAvWriteConflictDialog");
        expect(conflictSrc).toContain("av.conflictReload");
        expect(conflictSrc).toContain("av.conflictOverwrite");
        expect(siyuanSrc).toContain("expectedValue");
        expect(siyuanSrc).toContain("resolveAvWriteConflict");
        expect(siyuanSrc).toContain("AvWriteConflictError");
        expect(idxSrc).toContain("setAvConflictHandler");
        const zh = JSON.parse(fs.readFileSync(path.join(root, "public/i18n/zh-CN.json"), "utf8"));
        const en = JSON.parse(fs.readFileSync(path.join(root, "public/i18n/en.json"), "utf8"));
        for (const key of ["av.conflictTitle", "av.conflictBody", "av.conflictReload", "av.conflictOverwrite", "av.conflictCancel"]) {
            expect(zh[key]).toBeTruthy();
            expect(en[key]).toBeTruthy();
        }
        expect(new AvWriteConflictError({
            avID: "a", keyID: "k", itemID: "r", expectedValue: 1, actualValue: 2, attemptedValue: 3,
        }).message).toContain("AV-WRITE-CONFLICT");
    });
});
