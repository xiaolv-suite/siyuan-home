import { describe, it, expect } from "vitest";
import { buildSelectEditor, canonicalSelectValue, liveSelectOptions, mergeSelectOptions, normalizeOptionList, selectDisplayValue, shouldSyncComboboxInput } from "@/core/select-options";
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
        // 已知值展示中文标签，但 get() 始终给枚举键
        expect(editor.control.value).toBe("数码");
        expect(editor.get()).toBe("digital");
        editor.control.value = "电子产品";
        expect(editor.get()).toBe("电子产品");
        // 负向：combobox 不是 select，不会被枚举限制住
        expect(editor.element.children.some((child: any) => child.tagName === "SELECT")).toBe(false);
    });

    it("canonicalSelectValue：界面标签/大小写都反映射回枚举键，自定义值原样保留", () => {
        const options = ["id", "passport"];
        const label = (opt: string) => (opt === "id" ? "身份" : opt === "passport" ? "护照" : opt);
        expect(canonicalSelectValue("身份", options, label)).toBe("id");
        expect(canonicalSelectValue("护照", options, label)).toBe("passport");
        expect(canonicalSelectValue("ID", options, label)).toBe("id");
        expect(canonicalSelectValue(" 电子产品 ", options, label)).toBe("电子产品");
        expect(canonicalSelectValue("", options, label)).toBe("");
        // 展示方向：枚举键显示标签，自定义值原样
        expect(selectDisplayValue("id", options, label)).toBe("身份");
        expect(selectDisplayValue("电子产品", options, label)).toBe("电子产品");
    });

    it("combobox get() 只产出枚举键：combobox 打开未改动不会把 id 写成 身份", () => {
        const doc = makeFakeDocument();
        const label = (opt: string) => (opt === "id" ? "身份" : opt === "passport" ? "护照" : opt);
        const editor = buildSelectEditor(doc, {
            colKey: "category",
            t: (k) => (k === "field.category.opt.id" ? "身份" : k === "field.category.opt.passport" ? "护照" : k),
            options: ["id", "passport"],
            value: "id",
            allowCustom: true,
        });
        expect(editor.control.value).toBe("身份");
        expect(editor.get()).toBe("id");
        editor.control.value = "护照";
        expect(editor.get()).toBe("passport");
        editor.set("custom-new");
        expect(editor.control.value).toBe("custom-new");
        expect(editor.get()).toBe("custom-new");
        expect(label("id")).toBe("身份");
    });

    it("combobox datalist id 唯一：同页多个浮层不冲突", () => {
        const doc = makeFakeDocument();
        const first = buildSelectEditor(doc, { colKey: "category", t, options: ["a"], allowCustom: true });
        const second = buildSelectEditor(doc, { colKey: "category", t, options: ["a"], allowCustom: true });
        expect(first.control.attributes.list).toBeTruthy();
        expect(second.control.attributes.list).toBeTruthy();
        expect(first.control.attributes.list).not.toBe(second.control.attributes.list);
    });

    it("中文 IME：合成期 input 跳过，compositionend 立即同步；certs 分类延迟到 change", () => {
        const options = ["id", "passport"];
        const label = (opt: string) => (opt === "id" ? "身份" : opt === "passport" ? "护照" : opt);
        const state: Record<string, string> = { category: "" };
        const sync = (event: { isComposing?: boolean }, deferToChange = false) => {
            if (shouldSyncComboboxInput(event, { deferToChange })) {
                state.category = canonicalSelectValue("护照", options, label);
            }
        };

        // 合成期最后一个 input 事件（isComposing=true）不得写值
        sync({ isComposing: true });
        expect(state.category).toBe("");
        // compositionend（isComposing=false）立即同步，避免选词后不失焦直接提交丢值
        sync({ isComposing: false });
        expect(state.category).toBe("passport");

        // certs 分类：input/compositionend 都让路，change 才写（草稿保护）
        state.category = "";
        sync({ isComposing: false }, true);
        expect(state.category).toBe("");
        expect(shouldSyncComboboxInput({ isComposing: false }, { deferToChange: true })).toBe(false);
        expect(shouldSyncComboboxInput({ isComposing: true }, { deferToChange: false })).toBe(false);
        expect(shouldSyncComboboxInput({ isComposing: false }, { deferToChange: false })).toBe(true);
    });
});
