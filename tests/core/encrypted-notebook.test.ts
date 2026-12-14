import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
    assertAssetPathAcceptsWrite,
    assertBlockAcceptsTags,
    boundEncryptedNotebookGate,
    containsSiyuanTag,
    createEncryptedNotebookGate,
    encryptedNotebookBlockedMessage,
    EncryptedNotebookError,
    isEncryptedNotebook,
    isEncryptedNotebookError,
    notebookIDOfAssetPath,
} from "@/core/encrypted-notebook";
import { addAttributeViewColumn, appendBlock, createDocWithMd, deleteBlock, getImageOCRText, recognizeAsset, removeDoc, setBlockAttrs, setTransport } from "@/core/siyuan";

const ENC = "20261101000000-box0001";

function resetGate(): void {
    boundEncryptedNotebookGate()?.invalidate();
}

describe("3.9 加密笔记本判定", () => {
    it("encrypted / unlocked / state 任一命中都视为加密本", () => {
        expect(isEncryptedNotebook({ id: "a", encrypted: true })).toBe(true);
        expect(isEncryptedNotebook({ id: "a", unlocked: true })).toBe(true);
        expect(isEncryptedNotebook({ id: "a", state: "Locked" })).toBe(true);
        expect(isEncryptedNotebook({ id: "a", state: "Unlocking" })).toBe(true);
        expect(isEncryptedNotebook({ id: "a", state: "Normal" })).toBe(false);
        expect(isEncryptedNotebook({ id: "a" })).toBe(false);
        expect(isEncryptedNotebook(null)).toBe(false);
    });

    it("tags 检测：识别 #标签#，忽略标题与代码", () => {
        expect(containsSiyuanTag("- 今天 #日常#")).toBe(true);
        expect(containsSiyuanTag("#车辆# #加油# 95号")).toBe(true);
        expect(containsSiyuanTag("# 一级标题")).toBe(false);
        expect(containsSiyuanTag("## 二级标题")).toBe(false);
        expect(containsSiyuanTag("```bash\n#!/bin/sh# echo\n```")).toBe(false);
        expect(containsSiyuanTag("行内 `#不是标签#` 引用")).toBe(false);
        expect(containsSiyuanTag("普通正文 3#4 无标签")).toBe(false);
        expect(containsSiyuanTag("")).toBe(false);
    });

    it("资源路径 → 笔记本：?box= 与 /<box>/assets/", () => {
        expect(notebookIDOfAssetPath(`assets/a.png?box=${ENC}`)).toBe(ENC);
        expect(notebookIDOfAssetPath(`/assets/siyuan-home/a.png?box=${ENC}&t=1`)).toBe(ENC);
        expect(notebookIDOfAssetPath(`/${ENC}/assets/a.png`)).toBe(ENC);
        expect(notebookIDOfAssetPath("assets/siyuan-home/a.png")).toBe("");
        expect(notebookIDOfAssetPath("/data/assets/a.png")).toBe("");
    });

    it("提示文案走 i18n 模板，缺失时用中文兜底", () => {
        const en = (key: string) => (key === "encryptedNotebook.blocked" ? "“${name}” is encrypted." : key);
        expect(encryptedNotebookBlockedMessage("私密本", en)).toBe("“私密本” is encrypted.");
        expect(encryptedNotebookBlockedMessage("私密本")).toContain("私密本");
        expect(encryptedNotebookBlockedMessage("私密本")).toContain("加密笔记本");
    });
});

describe("gate 缓存与失败策略", () => {
    it("命中加密本、缓存复用、失败放行且不缓存坏结果", async () => {
        let listCalls = 0;
        let failNext = false;
        const gate = createEncryptedNotebookGate({
            listNotebooks: async () => {
                listCalls += 1;
                if (failNext) {
                    failNext = false;
                    throw new Error("lsNotebooks failed");
                }
                return [
                    { id: "box-normal", name: "工作" },
                    { id: ENC, name: "私密本", encrypted: true },
                ];
            },
            blockNotebooks: async (ids) => new Map(ids.map((id) => [id, id === "block-enc" ? ENC : "box-normal"])),
        });

        expect((await gate.checkNotebook("box-normal")).ok).toBe(true);
        expect(listCalls).toBe(1);
        const blocked = await gate.checkNotebook(ENC);
        expect(blocked.ok).toBe(false);
        expect(blocked.names).toEqual(["私密本"]);
        expect(listCalls).toBe(1);

        const blocks = await gate.checkBlocks(["block-normal", "block-enc", "block-enc"]);
        expect(blocks.ok).toBe(false);
        expect(blocks.blockedBlockIDs).toEqual(["block-enc"]);

        gate.invalidate();
        failNext = true;
        expect((await gate.checkNotebook(ENC)).ok).toBe(true, "读失败必须放行");
        expect((await gate.checkNotebook(ENC)).ok).toBe(false, "失败结果不得缓存");
        expect(listCalls).toBe(3);
    });

    it("无任何加密本时块级判定不产生额外 SQL", async () => {
        let blockLookups = 0;
        const gate = createEncryptedNotebookGate({
            listNotebooks: async () => [{ id: "box-normal", name: "工作" }],
            blockNotebooks: async () => {
                blockLookups += 1;
                return new Map();
            },
        });
        expect((await gate.checkBlocks(["b1", "b2"])).ok).toBe(true);
        expect(blockLookups).toBe(0);
    });
});

describe("写入口卫兵（内核传输 mock）", () => {
    const calls: string[] = [];

    beforeEach(() => {
        calls.length = 0;
        resetGate();
        setTransport(async (endpoint, payload: any) => {
            calls.push(endpoint);
            if (endpoint === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [
                    { id: ENC, name: "私密本", closed: false, encrypted: true },
                    { id: "box-plain", name: "工作", closed: false, encrypted: false },
                ] } };
            }
            if (endpoint === "/api/query/sql") {
                const stmt = String(payload?.stmt ?? "");
                if (stmt.includes("type = 'av'")) {
                    return { code: 0, msg: "", data: stmt.includes("20261101000000-avenc01") ? [{ id: "avblk-enc", box: ENC }] : [] };
                }
                if (stmt.includes("doc-enc")) return { code: 0, msg: "", data: [{ id: "doc-enc", box: ENC }] };
                if (stmt.includes("doc-plain")) return { code: 0, msg: "", data: [{ id: "doc-plain", box: "box-plain" }] };
                return { code: 0, msg: "", data: [] };
            }
            if (endpoint === "/api/block/appendBlock") {
                return { code: 0, msg: "", data: [{ doOperations: [{ id: "20261101000001-newblk1" }] }] };
            }
            if (endpoint === "/api/filetree/createDocWithMd") {
                return { code: 0, msg: "", data: "20261101000002-docnew1" };
            }
            return { code: 0, msg: "", data: null };
        });
    });

    afterEach(() => {
        setTransport(null);
        resetGate();
    });

    it("GH6：无标签的块写入同样被拒且不发请求；普通本照常", async () => {
        let blocked: unknown = null;
        try {
            await appendBlock("doc-enc", "- 普通记录，无标签");
        } catch (error) {
            blocked = error;
        }
        expect(isEncryptedNotebookError(blocked)).toBe(true);
        expect((blocked as EncryptedNotebookError).notebookName).toBe("私密本");
        expect(calls).not.toContain("/api/block/appendBlock");

        calls.length = 0;
        blocked = null;
        try {
            await appendBlock("doc-enc", "- 今天 #日常#");
        } catch (error) {
            blocked = error;
        }
        expect(isEncryptedNotebookError(blocked)).toBe(true);
        expect(calls).not.toContain("/api/block/appendBlock");

        const id = await appendBlock("doc-plain", "- 普通记录，无标签");
        expect(id).toBe("20261101000001-newblk1");
        expect(calls).toContain("/api/block/appendBlock");
    });

    it("GH6：无标签的建文、删块、改属性、删文档、AV 列写入均零写入；普通本照常", async () => {
        await expect(createDocWithMd(ENC, "/台账/车辆", "# 台账")).rejects.toBeInstanceOf(EncryptedNotebookError);
        expect(calls).not.toContain("/api/filetree/createDocWithMd");

        await expect(deleteBlock("doc-enc")).rejects.toBeInstanceOf(EncryptedNotebookError);
        expect(calls).not.toContain("/api/block/deleteBlock");

        await expect(setBlockAttrs("doc-enc", { "custom-x": "1" })).rejects.toBeInstanceOf(EncryptedNotebookError);
        expect(calls).not.toContain("/api/attr/setBlockAttrs");

        await expect(removeDoc(ENC, "/台账/车辆")).rejects.toBeInstanceOf(EncryptedNotebookError);
        expect(calls).not.toContain("/api/filetree/removeDoc");

        await expect(addAttributeViewColumn("20261101000000-avenc01", { name: "金额", type: "text" })).rejects.toBeInstanceOf(EncryptedNotebookError);
        expect(calls).not.toContain("/api/av/addAttributeViewKey");

        const docId = await createDocWithMd("box-plain", "/台账/车辆", "# 台账");
        expect(docId).toBe("20261101000002-docnew1");
    });

    it("加密本带标签的建文档被拒；无标签建文档同样被拒；普通本放行", async () => {
        await expect(createDocWithMd(ENC, "/日记/2026-12-10", "# 2026-12-10\n#日常#")).rejects.toBeInstanceOf(EncryptedNotebookError);
        expect(calls).not.toContain("/api/filetree/createDocWithMd");
        await expect(createDocWithMd(ENC, "/台账/车辆", "# 台账")).rejects.toBeInstanceOf(EncryptedNotebookError);
        await expect(createDocWithMd("box-plain", "/台账/车辆", "# 台账")).resolves.toBeTruthy();
    });

    it("OCR 写入被拒；读取 OCR 文本保持可用", async () => {
        await expect(recognizeAsset(`assets/photo.png?box=${ENC}`)).rejects.toBeInstanceOf(EncryptedNotebookError);
        expect(calls).not.toContain("/api/asset/ocr");

        const text = await getImageOCRText(`assets/photo.png?box=${ENC}`);
        expect(text).toBe("");
        expect(calls).toContain("/api/asset/getImageOCRText");
    });

    it("资源落点卫兵：加密本 assets 拒绝，工作区 assets 放行", async () => {
        await expect(assertAssetPathAcceptsWrite(`/${ENC}/assets/a.png`)).rejects.toBeInstanceOf(EncryptedNotebookError);
        await expect(assertAssetPathAcceptsWrite("/assets/siyuan-home/a.png")).resolves.toBeUndefined();
        await expect(assertBlockAcceptsTags("doc-enc", "- 无标签")).resolves.toBeUndefined();
    });
});
