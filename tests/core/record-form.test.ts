import { describe, it, expect } from "vitest";
import { renderEditableFormFields } from "@/core/record-form";
import { findAll, makeElement, makeFakeDocument } from "../helpers/fake-dom";

function makeEl(tag = "div"): any {
    const el: any = {
        tagName: tag.toUpperCase(),
        className: "",
        style: {},
        dataset: {},
        textContent: "",
        type: "",
        disabled: false,
        children: [] as any[],
        appendChild(child: any) { this.children.push(child); return child; },
        append(child: any) { this.children.push(child); return child; },
        replaceChildren(...nodes: any[]) { this.children = nodes; },
        setAttribute() {},
        getAttribute() { return null; },
        removeAttribute() {},
        classList: { add() {}, toggle() {}, contains() { return false; } },
    };
    return el;
}

function collectTexts(el: any, out: string[] = []): string[] {
    if (typeof el?.textContent === "string" && el.textContent) out.push(el.textContent);
    for (const child of el?.children ?? []) collectTexts(child, out);
    return out;
}

describe("record-form (详情抽屉动态编辑表单控件生成器)", () => {
    it("renderEditableFormFields 边界安全容错调用", () => {
        const inputs = renderEditableFormFields({
            container: {} as any,
            schemaCols: [{ key: "name", type: "text" }, { key: "status", type: "select", options: ["ok", "pending"] }],
            columns: { name: "col-name", status: "col-status" },
            rowCells: {},
            t: (k) => k,
            rawFromValueFn: () => "",
        });
        expect(Array.isArray(inputs)).toBe(true);
    });

    it("「编辑全部」表单包含成员关系字段，其它 relation 列不进通用表单", () => {
        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = { createElement: (tag: string) => makeEl(tag) };
        try {
            const container = makeEl();
            const inputs = renderEditableFormFields({
                container,
                active: "certs",
                schemaCols: [
                    { key: "name", type: "text" },
                    { key: "member", type: "relation" },
                    { key: "renewed_to", type: "relation" },
                ],
                columns: { name: "c_name", member: "c_member", renewed_to: "c_renewed" },
                rowCells: {
                    c_name: { type: "text", text: { content: "护照" } },
                    c_member: { type: "relation", relation: { blockIDs: ["mem-1"] } },
                },
                members: [
                    { id: "m1", name: "爸爸", role: "adult", avItemId: "mem-1" },
                    { id: "m2", name: "妈妈", role: "adult", avItemId: "mem-2" },
                ],
                t: (k) => k,
                rawFromValueFn: (type, cell) => type === "relation"
                    ? (cell?.relation?.blockIDs ?? [])
                    : (cell?.text?.content ?? ""),
            });

            expect(inputs.map((entry) => entry.colKey)).toEqual(["name", "member"]);
            const memberInput = inputs.find((entry) => entry.colKey === "member")!;
            expect(memberInput.type).toBe("relation");
            expect(memberInput.get()).toEqual(["mem-1"]);
            expect(collectTexts(container).some((text) => text.includes("爸爸"))).toBe(true);

            // 追加选择第二名成员后，绑定值应为全量数组（而不是最后一次点击）。
            const chipsHost = (function find(node: any): any {
                const children = node?.children ?? [];
                if (children.length >= 3 && children[1]?.textContent?.includes("爸爸")) return node;
                for (const child of children) {
                    const hit = find(child);
                    if (hit) return hit;
                }
                return null;
            })(container);
            expect(chipsHost).toBeTruthy();
            chipsHost.children[2].onclick();
            expect(memberInput.get()).toEqual(["mem-1", "mem-2"]);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("「编辑全部」标签列复用标签编辑器；分类为 combobox；状态仍是闭集下拉", () => {
        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = makeFakeDocument();
        try {
            const container = makeElement("div");
            const inputs = renderEditableFormFields({
                container,
                active: "assets-real",
                schemaCols: [
                    { key: "tags", type: "mSelect" },
                    { key: "category", type: "select", options: ["digital", "appliance"], allowCustom: true },
                    { key: "status", type: "select", options: ["inuse", "idle"], default: "inuse" },
                ],
                columns: { tags: "c-tags", category: "c-cat", status: "c-status" },
                rowCells: {
                    "c-tags": { type: "mSelect", mSelect: [{ content: "读书" }] },
                    "c-cat": { type: "select", mSelect: [{ content: "digital" }] },
                    "c-status": { type: "select", mSelect: [{ content: "inuse" }] },
                },
                avCols: [{ id: "c-cat", type: "select", options: [{ name: "digital" }, { name: "native_new" }] }],
                t: (k) => (k === "field.category.opt.digital" ? "数码" : k),
                rawFromValueFn: (type, cell) => type === "mSelect"
                    ? (cell?.mSelect ?? []).map((o: any) => o.content)
                    : (cell?.mSelect?.[0]?.content ?? ""),
            });

            expect(inputs.map((entry) => entry.colKey)).toEqual(["tags", "category", "status"]);

            const tagsInput = inputs.find((entry) => entry.colKey === "tags")!;
            expect(tagsInput.get()).toEqual(["读书"]);
            const tagTextInput = findAll(container.children[0], "input")[0];
            expect(tagTextInput).toBeTruthy();
            expect(String(tagTextInput.placeholder)).toContain("标签");
            tagTextInput.value = "出差，礼物";
            tagTextInput.dispatch("keydown", { key: "Enter" });
            expect(tagsInput.get()).toEqual(["读书", "出差", "礼物"]);

            // 分类：combobox（input），且能选到表内原生新增的选项
            const categoryCol = container.children[1];
            const categoryInput = findAll(categoryCol, "input")[0];
            expect(categoryInput).toBeTruthy();
            expect(categoryInput.attributes.list).toBeTruthy();
            const categoryList = findAll(categoryCol, "datalist")[0];
            expect(categoryList.children.map((o: any) => o.value)).toContain("native_new");
            expect(findAll(categoryCol, "select")).toHaveLength(0);

            // 负向：状态列仍是 select，没有自由输入
            const statusCol = container.children[2];
            expect(findAll(statusCol, "select")).toHaveLength(1);
            expect(findAll(statusCol, "input")).toHaveLength(0);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("「编辑全部」空状态下拉显示占位文案而不是空白", () => {
        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = makeFakeDocument();
        try {
            const container = makeElement("div");
            const inputs = renderEditableFormFields({
                container,
                active: "certs",
                schemaCols: [{ key: "status", type: "select", options: ["valid", "expired", "renewed", "void"] }],
                columns: { status: "c-status" },
                rowCells: {},
                t: (k) => (k === "capture.selectOptional" ? "请选择（可选）" : k),
                rawFromValueFn: () => "",
            });
            const statusCol = container.children[0];
            const select = findAll(statusCol, "select")[0];
            expect(select).toBeTruthy();
            expect(select.children[0].textContent).toBe("请选择（可选）");
            expect(select.children[0].value).toBe("");
            expect(inputs[0].get()).toBe("");
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("「编辑全部」select 当前值不在选项表时不丢值（补齐为可选项）", () => {
        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = makeFakeDocument();
        try {
            const container = makeElement("div");
            const inputs = renderEditableFormFields({
                container,
                active: "assets-real",
                schemaCols: [{ key: "category", type: "select", options: ["digital"], allowCustom: true }],
                columns: { category: "c-cat" },
                rowCells: { "c-cat": { type: "select", mSelect: [{ content: "旧分类" }] } },
                t: (k) => k,
                rawFromValueFn: (_type, cell) => cell?.mSelect?.[0]?.content ?? "",
            });
            const input = findAll(container, "input")[0];
            expect(input.value).toBe("旧分类");
            expect(inputs[0].get()).toBe("旧分类");
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("只改其它字段时 category 保持枚举键；标签输入写成枚举键；自定义落原文", () => {
        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = makeFakeDocument();
        try {
            const container = makeElement("div");
            const inputs = renderEditableFormFields({
                container,
                active: "certs",
                schemaCols: [
                    { key: "note", type: "text" },
                    { key: "category", type: "select", options: ["id", "passport"], allowCustom: true },
                ],
                columns: { note: "c-note", category: "c-cat" },
                rowCells: {
                    "c-note": { type: "text", text: { content: "旧备注" } },
                    "c-cat": { type: "select", mSelect: [{ content: "id" }] },
                },
                t: (k) => (k === "field.category.opt.id" ? "身份" : k === "field.category.opt.passport" ? "护照" : k),
                rawFromValueFn: (type, cell) => type === "select"
                    ? (cell?.mSelect?.[0]?.content ?? "")
                    : (cell?.text?.content ?? ""),
            });
            const note = inputs.find((entry) => entry.colKey === "note")!;
            const category = inputs.find((entry) => entry.colKey === "category")!;
            // 界面显示中文标签，但值必须是英文枚举键（仅改备注也不能把 id 覆写成 身份）
            expect(category.get()).toBe("id");
            note.get();
            expect(category.get()).toBe("id");

            // 用户在 combobox 里选/输「护照」→ 规范键 passport
            const categoryInput = findAll(container.children[1], "input")[0];
            categoryInput.value = "护照";
            expect(category.get()).toBe("passport");

            // 自定义分类原样保留
            categoryInput.value = "电子产品";
            expect(category.get()).toBe("电子产品");
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });
});
