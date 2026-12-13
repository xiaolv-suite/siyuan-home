import { describe, it, expect } from "vitest";
import { renderEditableFormFields } from "@/core/record-form";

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
});
