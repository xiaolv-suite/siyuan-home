import { describe, expect, it, vi, afterEach } from "vitest";

vi.mock("@/core/siyuan", () => ({
    setCellResilient: vi.fn().mockResolvedValue({ keyID: "c-note", healed: false }),
    renderLedgerAll: vi.fn().mockResolvedValue({ complete: true, rows: [] }),
    addDetachedRow: vi.fn().mockResolvedValue("row-new"),
    buildPrimaryBlockCell: vi.fn((opts: any) => ({
        type: "block",
        block: { content: String(opts?.content ?? "") },
        keyID: opts?.keyID,
        itemID: opts?.itemID,
    })),
    newSiYuanId: vi.fn(() => "row-new"),
    RowIdentityPendingError: class RowIdentityPendingError extends Error {},
}));

import { setCellResilient } from "@/core/siyuan";
import { renderDrawerEditMode } from "@/core/drawer-actions";
import { executeLedgerRecordSave } from "@/core/ledger-record-saver";
import { findAll } from "../helpers/fake-dom";

function makeEl(tag = "div"): any {
    const el: any = {
        tagName: tag.toUpperCase(),
        className: "",
        style: {},
        dataset: {},
        textContent: "",
        innerHTML: "",
        type: "",
        disabled: false,
        placeholder: "",
        children: [] as any[],
        appendChild(child: any) { this.children.push(child); return child; },
        append(child: any) { this.children.push(child); return child; },
        replaceChildren(...nodes: any[]) { this.children = nodes; },
        setAttribute() {},
        getAttribute() { return null; },
        hasAttribute() { return false; },
        removeAttribute() {},
        addEventListener() {},
        removeEventListener() {},
        querySelector() { return null; },
        querySelectorAll() { return []; },
        classList: { add() {}, toggle() {}, contains() { return false; } },
    };
    return el;
}

const t = (k: string) => (k === "field.category.opt.digital" ? "数码" : k);

const schemaCols = [
    { key: "category", name: "分类", type: "select", options: ["digital", "appliance"], allowCustom: true },
    { key: "tags", name: "标签", type: "mSelect" },
    { key: "note", name: "备注", type: "text" },
];

function makeOptions() {
    const body = makeEl();
    const save = makeEl("button");
    const cancel = makeEl("button");
    const dlg = {
        element: {
            querySelector: (sel: string) =>
                sel === "#lv-detail-edit" ? save : sel === "#lv-detail-close" ? cancel : null,
        },
        destroy: vi.fn(),
    };
    const row = {
        itemID: "row-edge",
        cells: {
            "c-cat": { type: "select", mSelect: [{ content: "旧分类" }] },
            "c-tags": { type: "mSelect", mSelect: [{ content: "旧标签" }, { content: "自定义标签" }] },
            "c-note": { type: "text", text: { content: "备注, 含逗号" } },
        },
    };
    return {
        body,
        save,
        cancel,
        dlg,
        row,
        args: {
            body,
            dlg,
            row,
            ref: { avId: "av-1", columns: { category: "c-cat", tags: "c-tags", note: "c-note" } },
            active: "assets-real",
            schemaCols,
            plugin: {
                settings: { dbRefs: {}, members: [] },
                runtime: {},
                refreshHub: vi.fn(),
            },
            t,
            rawFromValueFn: (type: string, cell: any) =>
                type === "mSelect"
                    ? (cell?.mSelect ?? []).map((option: any) => option.content)
                    : type === "select"
                        ? (cell?.mSelect?.[0]?.content ?? "")
                        : (cell?.text?.content ?? ""),
            avCols: [{ id: "c-cat", type: "select", options: [{ name: "digital" }] }],
            showMessageFn: vi.fn(),
            onCancel: vi.fn(),
            onReload: vi.fn().mockResolvedValue(undefined),
        },
    };
}

describe("GJ1 编辑全部：旧分类不在新选项表 + 自定义标签 + 逗号文本", () => {
    afterEach(() => {
        delete (globalThis as any).document;
        (setCellResilient as any).mockClear();
    });

    it("只改备注：旧分类与自定义标签原样保留，不产生额外写入", async () => {
        (globalThis as any).document = { createElement: (tag: string) => makeEl(tag) };
        const { body, save, args } = makeOptions();
        renderDrawerEditMode(args);

        // 分类 combobox 显示旧值；标签编辑器显示两个 chip；备注原样
        const categoryInput = findAll(body.children[0], "input")[0];
        expect(categoryInput.value).toBe("旧分类");
        const tagInput = findAll(body.children[1], "input")[0];
        expect(tagInput).toBeTruthy();
        expect(findAll(body.children[1], "button").map((chip) => chip.title)).toEqual(["旧标签", "自定义标签"]);
        const noteInput = findAll(body.children[2], "input")[0];
        expect(noteInput.value).toBe("备注, 含逗号");

        noteInput.value = "新备注, 仍含逗号";
        await save.onclick();

        expect(setCellResilient).toHaveBeenCalledTimes(1);
        expect(setCellResilient).toHaveBeenCalledWith(expect.objectContaining({
            keyID: "c-note",
            itemID: "row-edge",
            value: { type: "text", text: { content: "新备注, 仍含逗号" } },
        }));
        // 负向：分类、标签字段绝不能被顺手写成空/标签或中文展示值
        for (const call of (setCellResilient as any).mock.calls) {
            expect(call[0].keyID).toBe("c-note");
        }
        expect(categoryInput.value).toBe("旧分类");
    });

    it("未改动直接保存：零写入，不清空旧分类/标签", async () => {
        (globalThis as any).document = { createElement: (tag: string) => makeEl(tag) };
        const { save, args } = makeOptions();
        renderDrawerEditMode(args);
        await save.onclick();
        expect(setCellResilient).not.toHaveBeenCalled();
    });

    it("新建保存：复制预填补齐的旧分类、逗号串标签和含逗号文本逐字段落库", async () => {
        const writes: any[] = [];
        (setCellResilient as any).mockImplementation(async (opts: any) => {
            writes.push(opts);
            return { keyID: opts.keyID, healed: false };
        });
        const form = {
            name: "旧账, 含逗号 (副本)",
            category: "旧分类",
            // 复制预填历史上会给逗号串；保存层必须拆成两个标签
            tags: "旧标签, 自定义标签",
            note: "备注, 含逗号",
        };
        const result = await executeLedgerRecordSave({
            plugin: {
                settings: {
                    dbRefs: { "assets-real": { avId: "av-1", columns: { name: "c-name", category: "c-cat", tags: "c-tags", note: "c-note" } } },
                    members: [],
                },
                schemaCatalog: {
                    "assets-real": {
                        columns: [
                            { key: "name", type: "block" },
                            { key: "category", type: "select", options: ["digital", "appliance"], allowCustom: true },
                            { key: "tags", type: "mSelect" },
                            { key: "note", type: "text" },
                        ],
                    },
                },
            },
            active: "assets-real",
            ref: { avId: "av-1", columns: { name: "c-name", category: "c-cat", tags: "c-tags", note: "c-note" } },
            form,
            supportableCols: schemaCols as any,
            t,
        });

        expect(result.success).toBe(true);
        expect(result.itemID).toBe("row-new");
        const byKey = new Map(writes.map((write) => [write.keyID, write]));
        expect(byKey.get("c-cat")?.value).toEqual({
            type: "select",
            select: { content: "旧分类" },
            mSelect: [{ content: "旧分类" }],
        });
        expect(byKey.get("c-tags")?.value).toEqual({
            type: "mSelect",
            mSelect: [{ content: "旧标签" }, { content: "自定义标签" }],
        });
        expect(byKey.get("c-note")?.value).toEqual({ type: "text", text: { content: "备注, 含逗号" } });
    });
});
