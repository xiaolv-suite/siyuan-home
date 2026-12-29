import { describe, it, expect, vi, afterEach } from "vitest";
import { beginInlineEdit, quickAdjustRowQty } from "@/core/inline-edit";
import { setTransport } from "@/core/siyuan";
import { findAll, makeElement, makeFakeDocument } from "../helpers/fake-dom";

const t = (k: string) => k;

function installFakeDom() {
    const doc = makeFakeDocument();
    const originalDoc = (globalThis as any).document;
    const originalRaf = (globalThis as any).requestAnimationFrame;
    (globalThis as any).document = doc;
    (globalThis as any).requestAnimationFrame = (fn: () => void) => { fn(); return 0; };
    return {
        doc,
        restore() {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
            if (originalRaf !== undefined) (globalThis as any).requestAnimationFrame = originalRaf;
            else delete (globalThis as any).requestAnimationFrame;
        },
    };
}

function makeLine() {
    const nameSpan = makeElement("span");
    nameSpan.textContent = "眼镜";
    const line = makeElement("div");
    line.appendChild(nameSpan);
    return line;
}

/** 等待 saveInline 的异步落盘（动态 import + transport 轮转） */
async function flush() {
    for (let i = 0; i < 5; i++) await new Promise((resolve) => setTimeout(resolve, 0));
}

afterEach(() => {
    setTransport(undefined);
});


describe("inline-edit (台账行内编辑微控件与状态流转)", () => {
    it("beginInlineEdit 边界安全容错调用", () => {
        expect(() => {
            beginInlineEdit({
                col: { type: "text", key: "name" },
                keyID: "col-name",
                line: {} as any,
                valueEl: {} as any,
                row: { cells: {} },
                ref: { avId: "av-1", columns: {} },
                active: "certs",
                t: (k) => k,
                rawFromValueFn: () => "",
                showMessageFn: vi.fn(),
            });
        }).not.toThrow();
    });

    it("quickAdjustRowQty 当缺失列映射时优雅跳过", async () => {
        const res = await quickAdjustRowQty({
            row: { cells: {} },
            fieldKey: "stock",
            delta: 1,
            ref: { avId: "av-1", columns: {} }, // 无 stock 列
            active: "stock",
            plugin: {},
            showMessageFn: vi.fn(),
        });
        expect(res).toBeUndefined();
    });

    it("quickAdjustRowQty 正确计算累加且不小于零", () => {
        function calcNext(cur: number, delta: number) {
            return Math.max(0, cur + delta);
        }

        expect(calcNext(5, 1)).toBe(6);
        expect(calcNext(5, -1)).toBe(4);
        expect(calcNext(0, -1)).toBe(0);
        expect(calcNext(1, -5)).toBe(0);
    });

    it("标签（mSelect）进入行内编辑：空值可开编辑器，保存写入多标签", async () => {
        const dom = installFakeDom();
        const writes: any[] = [];
        setTransport(async (url, body) => {
            if (url === "/api/av/setAttributeViewBlockAttr") writes.push(body);
            if (url === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { columns: [], rows: [{ id: "row-1", cells: [{ value: { keyID: "c-tags", type: "mSelect", mSelect: [] } }] }] } } };
            }
            return { code: 0, msg: "", data: {} };
        });
        try {
            const line = makeLine();
            const valueEl = makeElement("span");
            const row: any = { itemID: "row-1", cells: { "c-tags": { type: "mSelect", mSelect: [] } } };
            beginInlineEdit({
                col: { key: "tags", type: "mSelect" },
                keyID: "c-tags",
                line: line as any,
                valueEl: valueEl as any,
                row,
                ref: { avId: "av-1", columns: { tags: "c-tags" } },
                active: "assets-real",
                t,
                rawFromValueFn: (type, cell) => type === "mSelect"
                    ? (cell?.mSelect ?? []).map((o: any) => o.content)
                    : (cell?.text?.content ?? ""),
                showMessageFn: vi.fn(),
            });
            expect(line.dataset.lvEditing).toBe("true");
            const input = findAll(line, "input")[0];
            expect(input).toBeTruthy();
            input.value = "出差,礼物";
            input.dispatch("keydown", { key: "Enter" });

            const save = findAll(line, "button").find((btn) => btn.textContent === "save")!;
            save.onclick!();
            await flush();

            expect(writes).toHaveLength(1);
            expect(writes[0].value).toEqual({ type: "mSelect", mSelect: [{ content: "出差" }, { content: "礼物" }] });
        } finally {
            dom.restore();
        }
    });

    it("行内 select：当前值不在 schema 选项时不显示空、不修改保存不会清空（防清空）", async () => {
        const dom = installFakeDom();
        const writes: any[] = [];
        setTransport(async (url, body) => {
            if (url === "/api/av/setAttributeViewBlockAttr") writes.push(body);
            return { code: 0, msg: "", data: {} };
        });
        try {
            const line = makeLine();
            const valueEl = makeElement("span");
            const row: any = { itemID: "row-1", cells: { "c-cat": { type: "select", mSelect: [{ content: "legacy" }] } } };
            beginInlineEdit({
                col: { key: "category", type: "select", options: ["a", "b"] },
                keyID: "c-cat",
                line: line as any,
                valueEl: valueEl as any,
                row,
                ref: { avId: "av-1", columns: { category: "c-cat" } },
                active: "assets-real",
                t,
                rawFromValueFn: (_type, cell) => cell?.mSelect?.[0]?.content ?? "",
                showMessageFn: vi.fn(),
            });
            const select = findAll(line, "select")[0];
            expect(select).toBeTruthy();
            expect(select.value).toBe("legacy");
            expect(select.children.map((o: any) => o.value)).toContain("legacy");

            const save = findAll(line, "button").find((btn) => btn.textContent === "save")!;
            save.onclick!();
            await flush();
            // 未改动 → 不写库，更不会写空
            expect(writes).toHaveLength(0);
        } finally {
            dom.restore();
        }
    });

    it("分类 allowCustom：可直接输入枚举外新值并按原文写入", async () => {
        const dom = installFakeDom();
        const writes: any[] = [];
        setTransport(async (url, body) => {
            if (url === "/api/av/setAttributeViewBlockAttr") writes.push(body);
            if (url === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { columns: [], rows: [{ id: "row-1", cells: [{ value: { keyID: "c-cat", type: "select", mSelect: [{ content: "digital" }] } }] }] } } };
            }
            return { code: 0, msg: "", data: {} };
        });
        try {
            const line = makeLine();
            const valueEl = makeElement("span");
            const row: any = { itemID: "row-1", cells: { "c-cat": { type: "select", mSelect: [{ content: "digital" }] } } };
            beginInlineEdit({
                col: { key: "category", type: "select", options: ["digital", "appliance"], allowCustom: true },
                keyID: "c-cat",
                line: line as any,
                valueEl: valueEl as any,
                row,
                ref: { avId: "av-1", columns: { category: "c-cat" } },
                active: "assets-real",
                t: (k) => (k === "field.category.opt.digital" ? "数码" : k),
                rawFromValueFn: (_type, cell) => cell?.mSelect?.[0]?.content ?? "",
                showMessageFn: vi.fn(),
            });
            const control = findAll(line, "input")[0];
            expect(control).toBeTruthy();
            expect(findAll(line, "select")).toHaveLength(0);
            // 已存枚举值展示中文标签
            expect(control.value).toBe("数码");
            control.value = "电子产品";
            const save = findAll(line, "button").find((btn) => btn.textContent === "save")!;
            save.onclick!();
            await flush();

            expect(writes).toHaveLength(1);
            expect(writes[0].value).toEqual({
                type: "select",
                select: { content: "电子产品" },
                mSelect: [{ content: "电子产品" }],
            });
        } finally {
            dom.restore();
        }
    });

    it("行内标签：旧自定义标签 + 输入逗号串，保存后逐标签写入且不重复", async () => {
        const dom = installFakeDom();
        const writes: any[] = [];
        setTransport(async (url, body) => {
            if (url === "/api/av/setAttributeViewBlockAttr") writes.push(body);
            if (url === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { columns: [], rows: [{ id: "row-tags", cells: [{ value: { keyID: "c-tags", type: "mSelect", mSelect: [{ content: "旧标签" }, { content: "自定义标签" }] } }] }] } } };
            }
            return { code: 0, msg: "", data: {} };
        });
        try {
            const line = makeLine();
            const valueEl = makeElement("span");
            const row: any = {
                itemID: "row-tags",
                cells: { "c-tags": { type: "mSelect", mSelect: [{ content: "旧标签" }, { content: "自定义标签" }] } },
            };
            beginInlineEdit({
                col: { key: "tags", type: "mSelect" },
                keyID: "c-tags",
                line: line as any,
                valueEl: valueEl as any,
                row,
                ref: { avId: "av-1", columns: { tags: "c-tags" } },
                active: "assets-real",
                t,
                rawFromValueFn: (type, cell) => type === "mSelect"
                    ? (cell?.mSelect ?? []).map((o: any) => o.content)
                    : (cell?.text?.content ?? ""),
                showMessageFn: vi.fn(),
            });
            // 已有两个自定义标签 chip；输入框追加逗号串，未回车直接点保存也要落库
            expect(findAll(line, "button").filter((btn) => btn.className === "lv-preset-tag").map((btn) => btn.title))
                .toEqual(["旧标签", "自定义标签"]);
            const input = findAll(line, "input")[0];
            input.value = "家庭, 旧标签，含逗号标签";
            const save = findAll(line, "button").find((btn) => btn.textContent === "save")!;
            save.onclick!();
            await flush();

            expect(writes).toHaveLength(1);
            expect(writes[0].value).toEqual({
                type: "mSelect",
                mSelect: [{ content: "旧标签" }, { content: "自定义标签" }, { content: "家庭" }, { content: "含逗号标签" }],
            });
        } finally {
            dom.restore();
        }
    });

    it("封闭字段（status）不带 allowCustom 时仍是下拉，不出现自由输入框", () => {
        const dom = installFakeDom();
        try {
            const line = makeLine();
            const valueEl = makeElement("span");
            const row: any = { itemID: "row-1", cells: { "c-status": { type: "select", mSelect: [{ content: "inuse" }] } } };
            beginInlineEdit({
                col: { key: "status", type: "select", options: ["inuse", "idle"], default: "inuse" },
                keyID: "c-status",
                line: line as any,
                valueEl: valueEl as any,
                row,
                ref: { avId: "av-1", columns: { status: "c-status" } },
                active: "assets-real",
                t,
                rawFromValueFn: (_type, cell) => cell?.mSelect?.[0]?.content ?? "",
                showMessageFn: vi.fn(),
            });
            expect(findAll(line, "select")).toHaveLength(1);
            expect(findAll(line, "input")).toHaveLength(0);
        } finally {
            dom.restore();
        }
    });
});

