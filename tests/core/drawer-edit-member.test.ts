import { describe, it, expect, vi, afterEach } from "vitest";

vi.mock("@/core/siyuan", () => ({
    setCellResilient: vi.fn().mockResolvedValue({ keyID: "c_member", healed: false }),
    renderLedgerAll: vi.fn().mockResolvedValue({
        complete: true,
        rows: [
            { itemID: "mem-1", cells: { m_name: { text: { content: "爸爸" } } } },
            { itemID: "mem-2", cells: { m_name: { text: { content: "妈妈" } } } },
        ],
    }),
}));

import { setCellResilient } from "@/core/siyuan";
import { renderDrawerEditMode } from "@/core/drawer-actions";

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

describe("drawer edit mode (编辑全部) 成员关系字段", () => {
    afterEach(() => {
        delete (globalThis as any).document;
    });

    it("成员选择后保存写入 relation payload，空值清空为 blockIDs: []", async () => {
        (globalThis as any).document = { createElement: (tag: string) => makeEl(tag) };
        const body = makeEl();
        const save = makeEl("button");
        const cancel = makeEl("button");
        const dlg = {
            element: {
                querySelector: (sel: string) => sel === "#lv-detail-edit"
                    ? save
                    : sel === "#lv-detail-close"
                        ? cancel
                        : null,
            },
            destroy: vi.fn(),
        };
        const onReload = vi.fn().mockResolvedValue(undefined);
        const showMessageFn = vi.fn();
        const row = {
            itemID: "row-1",
            cells: { c_member: { type: "relation", relation: { blockIDs: [] } } },
        };

        renderDrawerEditMode({
            body,
            dlg,
            row,
            ref: { avId: "av-1", columns: { member: "c_member" } },
            active: "assets-real",
            schemaCols: [{ key: "member", name: "成员", type: "relation" }],
            plugin: {
                settings: {
                    members: [
                        { id: "m1", name: "爸爸", role: "adult", avItemId: "mem-1" },
                        { id: "m2", name: "妈妈", role: "adult", avItemId: "mem-2" },
                    ],
                    dbRefs: { members: { avId: "av-members", columns: { name: "m_name" } } },
                },
                runtime: {},
                refreshHub: vi.fn(),
            },
            t: (k: string) => k,
            rawFromValueFn: (type: string, cell: any) => type === "relation"
                ? (cell?.relation?.blockIDs ?? [])
                : (cell?.text?.content ?? ""),
            showMessageFn,
            onCancel: vi.fn(),
            onReload,
        });

        // 成员芯片：第 0 个是「一家人一起」，第 1 个是成员本人。
        const chipsHost = (function find(node: any): any {
            const children = node?.children ?? [];
            if (children.length >= 2 && children[1]?.textContent?.includes("爸爸")) return node;
            for (const child of children) {
                const hit = find(child);
                if (hit) return hit;
            }
            return null;
        })(body);
        expect(chipsHost).toBeTruthy();
        chipsHost.children[1].onclick();
        chipsHost.children[2].onclick();

        await save.onclick();
        expect(setCellResilient).toHaveBeenCalledWith(expect.objectContaining({
            avID: "av-1",
            keyID: "c_member",
            itemID: "row-1",
            value: { type: "relation", relation: { blockIDs: ["mem-1", "mem-2"], contents: null } },
        }));
        expect(onReload).toHaveBeenCalled();
        expect(showMessageFn).toHaveBeenCalledWith("ledger.editSaved", 2500, "info");
    });

    it("失效成员 ID 无法按姓名解析时阻止整次保存，绝不写 relation", async () => {
        (setCellResilient as any).mockClear();
        (globalThis as any).document = { createElement: (tag: string) => makeEl(tag) };
        const body = makeEl();
        const save = makeEl("button");
        const cancel = makeEl("button");
        const dlg = {
            element: {
                querySelector: (sel: string) => sel === "#lv-detail-edit"
                    ? save
                    : sel === "#lv-detail-close"
                        ? cancel
                        : null,
            },
            destroy: vi.fn(),
        };
        const showMessageFn = vi.fn();
        renderDrawerEditMode({
            body,
            dlg,
            row: {
                itemID: "row-1",
                cells: { c_member: { type: "relation", relation: { blockIDs: ["mem-ghost"] } } },
            },
            ref: { avId: "av-1", columns: { member: "c_member" } },
            active: "assets-real",
            schemaCols: [{ key: "member", name: "成员", type: "relation" }],
            plugin: {
                settings: {
                    members: [
                        { id: "m1", name: "爸爸", role: "adult", avItemId: "mem-1" },
                        { id: "m3", name: "查无此人", role: "adult", avItemId: "mem-ghost" },
                    ],
                    dbRefs: { members: { avId: "av-members", columns: { name: "m_name" } } },
                },
                runtime: {},
                refreshHub: vi.fn(),
            },
            t: (k: string) => k,
            rawFromValueFn: (type: string, cell: any) => type === "relation"
                ? (cell?.relation?.blockIDs ?? [])
                : (cell?.text?.content ?? ""),
            showMessageFn,
            onCancel: vi.fn(),
            onReload: vi.fn().mockResolvedValue(undefined),
        });

        const chipsHost = (function find(node: any): any {
            const children = node?.children ?? [];
            if (children.length >= 2 && children[1]?.textContent?.includes("爸爸")) return node;
            for (const child of children) {
                const hit = find(child);
                if (hit) return hit;
            }
            return null;
        })(body);
        chipsHost.children[1].onclick();

        await save.onclick();
        expect(setCellResilient).not.toHaveBeenCalled();
        const errorBox = body.children.find((child: any) => child.className === "lv-record-error");
        expect(errorBox?.textContent).toContain("成员关联已失效");
        expect(errorBox?.style.display).toBe("block");
    });

    it("编辑全部分类：未改动保持枚举键；界面标签反映射；自定义落原文", async () => {
        const created: any[] = [];
        (globalThis as any).document = {
            createElement: (tag: string) => {
                const el = makeEl(tag);
                created.push(el);
                return el;
            },
        };
        const body = makeEl();
        const save = makeEl("button");
        const cancel = makeEl("button");
        const dlg = {
            element: {
                querySelector: (sel: string) => sel === "#lv-detail-edit"
                    ? save
                    : sel === "#lv-detail-close"
                        ? cancel
                        : null,
            },
            destroy: vi.fn(),
        };
        const t = (k: string) => (k === "field.category.opt.id" ? "身份" : k === "field.category.opt.passport" ? "护照" : k);
        const row = {
            itemID: "row-cat",
            cells: { c_cat: { type: "select", mSelect: [{ content: "id" }] } },
        };
        (setCellResilient as any).mockClear();
        renderDrawerEditMode({
            body,
            dlg,
            row,
            ref: { avId: "av-1", columns: { category: "c_cat" } },
            active: "certs",
            schemaCols: [{ key: "category", name: "分类", type: "select", options: ["id", "passport"], allowCustom: true }],
            plugin: { settings: { dbRefs: {}, members: [] }, runtime: {}, refreshHub: vi.fn() },
            t,
            rawFromValueFn: (type: string, cell: any) => type === "select"
                ? (cell?.mSelect?.[0]?.content ?? "")
                : (cell?.text?.content ?? ""),
            showMessageFn: vi.fn(),
            onCancel: vi.fn(),
            onReload: vi.fn().mockResolvedValue(undefined),
        });

        const categoryInput = created.find((el) => el.tagName === "INPUT" && el.type === "text")!;
        expect(categoryInput.value).toBe("身份");

        // 正向：未改动（只可能改了别的字段）→ 不写 category，绝不会写 "身份"
        await save.onclick();
        expect(setCellResilient).not.toHaveBeenCalled();

        // 负向：输入中文标签仍写回英文枚举键
        (setCellResilient as any).mockClear();
        save.disabled = false;
        categoryInput.value = "护照";
        await save.onclick();
        expect(setCellResilient).toHaveBeenCalledWith(expect.objectContaining({
            keyID: "c_cat",
            value: { type: "select", select: { content: "passport" }, mSelect: [{ content: "passport" }] },
        }));

        // 自定义分类原样写入（内核自动建选项）
        (setCellResilient as any).mockClear();
        row.cells.c_cat = { type: "select", mSelect: [{ content: "id" }] };
        categoryInput.value = "电子产品";
        body.children.length = 0;
        dlg.destroy.mockClear();
        renderDrawerEditMode({
            body,
            dlg,
            row,
            ref: { avId: "av-1", columns: { category: "c_cat" } },
            active: "certs",
            schemaCols: [{ key: "category", name: "分类", type: "select", options: ["id", "passport"], allowCustom: true }],
            plugin: { settings: { dbRefs: {}, members: [] }, runtime: {}, refreshHub: vi.fn() },
            t,
            rawFromValueFn: (type: string, cell: any) => type === "select"
                ? (cell?.mSelect?.[0]?.content ?? "")
                : (cell?.text?.content ?? ""),
            showMessageFn: vi.fn(),
            onCancel: vi.fn(),
            onReload: vi.fn().mockResolvedValue(undefined),
        });
        const customInput = created.filter((el) => el.tagName === "INPUT" && el.type === "text").pop()!;
        customInput.value = "电子产品";
        save.disabled = false;
        await save.onclick();
        expect(setCellResilient).toHaveBeenCalledWith(expect.objectContaining({
            value: { type: "select", select: { content: "电子产品" }, mSelect: [{ content: "电子产品" }] },
        }));
    });
});
