import { describe, it, expect } from "vitest";
import { buildSelectEditor, liveSelectOptions, mergeSelectOptions, normalizeOptionList } from "@/core/select-options";
import { makeFakeDocument } from "../helpers/fake-dom";

const t = (k: string) => (k === "field.category.opt.digital" ? "数码" : k);

describe("select-options (选项来源合并 · 防清空 · 分类 combobox)", () => {
    it("normalizeOptionList：兼容 schema 字符串枚举与内核 {name,color} 列选项", () => {
        expect(normalizeOptionList(["a", " b ", "a"])).toEqual(["a", "b"]);
        expect(normalizeOptionList([{ name: "家电", color: "red" }, { name: "数码" }])).toEqual(["家电", "数码"]);
        expect(normalizeOptionList(undefined)).toEqual([]);
    });

    it("mergeSelectOptions：schema ∪ 表内真实选项 ∪ 当前值，当前值永不被丢弃", () => {
        expect(mergeSelectOptions(["a", "b"], ["b", "c"], "legacy")).toEqual(["a", "b", "c", "legacy"]);
        // 负向：不存在的当前值也必须补进选项，否则下拉打开显示空、保存清空
        expect(mergeSelectOptions(undefined, [], "自定义分类")).toEqual(["自定义分类"]);
    });

    it("liveSelectOptions：按列 keyID 取表内活选项", () => {
        const avCols = [
            { id: "c-cat", type: "select", options: [{ name: "digital", color: "1" }] },
            { id: "c-tags", type: "mSelect", options: ["读书"] },
        ];
        expect(liveSelectOptions(avCols, "c-cat")).toEqual(["digital"]);
        expect(liveSelectOptions(avCols, "c-missing")).toEqual([]);
        // 负向：未提供列清单时不臆造选项
        expect(liveSelectOptions(undefined, "c-cat")).toEqual([]);
    });

    it("封闭字段：仍是原生 select（可选项含当前未知值），不会变成自由输入", () => {
        const doc = makeFakeDocument();
        const editor = buildSelectEditor(doc, {
            colKey: "status",
            t,
            options: mergeSelectOptions(["inuse", "idle"], ["idle", "legacy"], "legacy"),
            value: "legacy",
            allowCustom: false,
        });
        expect(editor.element.tagName).toBe("SELECT");
        expect(editor.get()).toBe("legacy");
        const values = editor.element.children.map((child: any) => child.value);
        expect(values).toEqual(["", "inuse", "idle", "legacy"]);
    });

    it("分类 combobox：输入枚举外新值原样返回；已知枚举值显示翻译标签", () => {
        const doc = makeFakeDocument();
        const editor = buildSelectEditor(doc, {
            colKey: "category",
            t,
            options: ["digital"],
            value: "digital",
            allowCustom: true,
        });
        expect(editor.element.tagName).toBe("SPAN");
        expect(editor.control.tagName).toBe("INPUT");
        // 已知值展示中文标签
        expect(editor.get()).toBe("数码");
        editor.control.value = "电子产品";
        expect(editor.get()).toBe("电子产品");
        // 负向：combobox 不是 select，不会被枚举限制住
        expect(editor.element.children.some((child: any) => child.tagName === "SELECT")).toBe(false);
    });
});
