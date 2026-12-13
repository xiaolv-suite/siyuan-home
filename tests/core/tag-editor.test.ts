import { describe, it, expect, vi } from "vitest";
import { parseTagTokens, renderTagEditor, tagEditor } from "@/core/tag-editor";
import { makeElement, makeFakeDocument } from "../helpers/fake-dom";

describe("tag-editor (标签自由输入 chips 编辑器)", () => {
    it("parseTagTokens：中英文逗号/分号/顿号分隔并去空去重", () => {
        expect(parseTagTokens("出差,礼物，家庭、读书;学习；读书")).toEqual(["出差", "礼物", "家庭", "读书", "学习"]);
        expect(parseTagTokens(["a", " a ", "", "b"])).toEqual(["a", "b"]);
        expect(parseTagTokens(undefined)).toEqual([]);
        // 负向：分隔符串本身不产出空标签
        expect(parseTagTokens(",,，；")).toEqual([]);
    });

    it("renderTagEditor：回车提交、逗号提交、点 chip 删除、清空", () => {
        const doc = makeFakeDocument();
        const host = makeElement("div");
        const onChange = vi.fn();
        const handle = renderTagEditor(host, { colKey: "tags", t: (k) => k, value: ["读书"], doc, onChange })!;
        expect(handle.get()).toEqual(["读书"]);

        handle.input.value = "出差,礼物";
        const enter = handle.input.dispatch("keydown", { key: "Enter" });
        expect(enter.defaultPrevented).toBe(true);
        expect(handle.get()).toEqual(["读书", "出差", "礼物"]);
        expect(handle.input.value).toBe("");
        expect(onChange).toHaveBeenLastCalledWith(["读书", "出差", "礼物"]);

        handle.input.value = "家庭；学习";
        handle.input.dispatch("keydown", { key: "；" });
        expect(handle.get()).toEqual(["读书", "出差", "礼物", "家庭", "学习"]);

        handle.remove("出差");
        expect(handle.get()).toEqual(["读书", "礼物", "家庭", "学习"]);

        handle.set([]);
        expect(handle.get()).toEqual([]);
        // 负向：清空后不会残留 chips
        const chips = host.children.find((child) => child.className === "lv-chips-wrap")!;
        expect(chips.children).toHaveLength(0);
    });

    it("IME 合成期 Enter 不提交半成品；重复标签去重", () => {
        const doc = makeFakeDocument();
        const host = makeElement("div");
        const handle = renderTagEditor(host, { colKey: "tags", t: (k) => k, value: [], doc })!;

        handle.input.value = "chuxing";
        const composing = handle.input.dispatch("keydown", { key: "Enter", isComposing: true });
        expect(composing.defaultPrevented).toBe(false);
        expect(handle.input.value).toBe("chuxing");
        const chips = host.children.find((child) => child.className === "lv-chips-wrap")!;
        expect(chips.children).toHaveLength(0);

        handle.input.value = "读书,读书";
        handle.input.dispatch("keydown", { key: "Enter" });
        expect(handle.get()).toEqual(["读书"]);
    });

    it("空值与占位：无标签时 chips 为空、输入框提示可见", () => {
        const doc = makeFakeDocument();
        const host = makeElement("div");
        const handle = renderTagEditor(host, {
            colKey: "tags",
            t: (k) => (k === "ledger.tagInputPlaceholder" ? "输入标签" : k),
            value: [],
            doc,
        })!;
        expect(handle.get()).toEqual([]);
        expect(handle.input.placeholder).toBe("输入标签");
    });

    it("Svelte action：父组件刷新不清空未回车的输入；外部值变化才重置", () => {
        const doc = makeFakeDocument();
        const node = makeElement("div");
        const action = tagEditor(node, { colKey: "tags", t: (k) => k, value: ["读书"], doc });
        const input = node.children.find((child) => child.tagName === "INPUT")!;
        const chips = node.children.find((child) => child.className === "lv-chips-wrap")!;

        input.value = "未回车的草稿";
        // 同值刷新（如保存态变化）不得清空输入
        action.update({ colKey: "tags", t: (k) => k, value: ["读书"], doc });
        expect(input.value).toBe("未回车的草稿");

        // 外部值真的变化才重绘
        action.update({ colKey: "tags", t: (k) => k, value: ["读书", "礼物"], doc });
        expect(input.value).toBe("");
        expect(chips.children.map((chip: any) => chip.title)).toEqual(["读书", "礼物"]);

        // 负向：外部清空草稿 → chips 清空
        action.update({ colKey: "tags", t: (k) => k, value: [], doc });
        expect(chips.children).toHaveLength(0);
    });
});
