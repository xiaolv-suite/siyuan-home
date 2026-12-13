import { describe, it, expect, vi } from "vitest";
import { openLedgerDetailDrawer } from "@/core/ledger-detail-drawer";
import { makeFakeDocument } from "../helpers/fake-dom";

class TestDialog {
    element = {
        querySelector: vi.fn().mockImplementation(() => ({
            onclick: vi.fn(),
            appendChild: vi.fn(),
            append: vi.fn(),
            classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn() },
            style: {},
            setAttribute: vi.fn(),
            addEventListener: vi.fn(),
        })),
        querySelectorAll: vi.fn().mockReturnValue([]),
        classList: { add: vi.fn(), toggle: vi.fn() },
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
    };
    destroy = vi.fn();
    constructor(_options: any) {}
}

describe("ledger-detail-drawer (台账行详情抽屉完整驱动引擎)", () => {
    it("openLedgerDetailDrawer 安全防御与挂载调用", async () => {
        const mockRow = {
            itemID: "row-detail-1",
            cells: {
                c_name: { type: "text", text: { content: "家庭医保卡" } },
                c_category: { type: "select", select: { content: "insurance" } },
            },
        };

        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = {
            createElement: vi.fn().mockImplementation(() => ({
                className: "",
                style: {},
                dataset: {},
                appendChild: vi.fn(),
                append: vi.fn(),
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                setAttribute: vi.fn(),
                getAttribute: vi.fn(),
                removeAttribute: vi.fn(),
                classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn() },
            })),
        };

        let dialogContent = "";
        class TestDialog {
            element = {
                querySelector: vi.fn().mockImplementation((sel: string) => ({
                    onclick: vi.fn(),
                    classList: { add: vi.fn(), toggle: vi.fn() },
                    appendChild: vi.fn(),
                    append: vi.fn(),
                })),
                querySelectorAll: vi.fn().mockReturnValue([]),
                classList: { add: vi.fn(), toggle: vi.fn() },
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
            };
            destroy = vi.fn();
            constructor(options: { content: string }) {
                dialogContent = options.content;
            }
        }

        try {
            await expect(
                openLedgerDetailDrawer({
                    row: mockRow,
                    ref: {
                        avId: "av-detail",
                        columns: {
                            name: "c_name",
                            category: "c_category",
                        },
                    },
                    active: "certs",
                    plugin: {
                        settings: { dbRefs: {}, members: [] },
                        schemaCatalog: {
                            certs: {
                                columns: [
                                    { key: "name", name: "名称", type: "text" },
                                    { key: "category", name: "类别", type: "select" },
                                ],
                            },
                        },
                        runtime: {},
                    },
                    t: (k: string) => k,
                    DialogCls: TestDialog as any,
                    showMessageFn: vi.fn(),
                    renderLedgerAllFn: vi.fn().mockResolvedValue({ complete: true, rows: [] }),
                    cellTextFn: (cell: any) => cell?.text?.content || "",
                    openNewRecordFn: vi.fn(),
                    onReload: vi.fn().mockResolvedValue(undefined),
                })
            ).resolves.not.toThrow();

            expect(dialogContent).toContain("lv-ui-icon");
            expect(dialogContent).not.toContain("📋");
            expect(dialogContent).not.toContain("🔗");
            expect(dialogContent).not.toContain("📑");
            expect(dialogContent).not.toContain("☑️");
            expect(dialogContent).not.toContain("📖");
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("续期流水历史使用 forward 矢量图标替代 Unicode 字符箭头", async () => {
        const mockRow = {
            itemID: "row-detail-2",
            cells: {
                c_name: { type: "text", text: { content: "护照" } },
            },
        };

        const createdElements: any[] = [];
        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = {
            createElement: vi.fn().mockImplementation(() => {
                const el: any = {
                    className: "",
                    style: {},
                    dataset: {},
                    innerHTML: "",
                    textContent: "",
                    appendChild: vi.fn(),
                    append: vi.fn(),
                    addEventListener: vi.fn(),
                    removeEventListener: vi.fn(),
                    setAttribute: vi.fn(),
                    getAttribute: vi.fn(),
                    removeAttribute: vi.fn(),
                    classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn() },
                };
                createdElements.push(el);
                return el;
            }),
        };

        class TestDialog {
            element = {
                querySelector: vi.fn().mockImplementation(() => ({
                    onclick: vi.fn(),
                    appendChild: vi.fn(),
                    append: vi.fn(),
                    classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn() },
                })),
                querySelectorAll: vi.fn().mockReturnValue([]),
                classList: { add: vi.fn(), toggle: vi.fn() },
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
            };
            destroy = vi.fn();
            constructor(_opts: any) {}
        }

        try {
            await openLedgerDetailDrawer({
                row: mockRow,
                ref: {
                    avId: "av-detail",
                    columns: { name: "c_name" },
                },
                active: "certs",
                plugin: {
                    settings: { dbRefs: {}, members: [] },
                    schemaCatalog: {
                        certs: { columns: [{ key: "name", name: "名称", type: "text" }] },
                    },
                    runtime: {
                        renewHistory: {
                            "row-detail-2": [{ from: "2016-01-01", to: "2026-01-01", at: "2026-01-01T00:00:00Z" }],
                        },
                    },
                },
                t: (k: string) => k,
                DialogCls: TestDialog as any,
                showMessageFn: vi.fn(),
                renderLedgerAllFn: vi.fn().mockResolvedValue({ complete: true, rows: [] }),
                cellTextFn: (cell: any) => cell?.text?.content || "",
                openNewRecordFn: vi.fn(),
                onReload: vi.fn().mockResolvedValue(undefined),
            });

            const historyLine = createdElements.find((el) => el.className?.includes("lv-dialog-row-text") && el.innerHTML?.includes("2016-01-01"));
            expect(historyLine).toBeDefined();
            expect(historyLine.innerHTML).toContain("lv-ui-icon");
            expect(historyLine.innerHTML).not.toContain("→");
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("当行包含存放位置字段时，安全渲染同处空间速查按钮", async () => {
        const mockRow = {
            itemID: "row-detail-loc",
            cells: {
                c_name: { type: "text", text: { content: "护照原件" } },
                c_loc: { type: "text", text: { content: "主卧 › 大衣柜 › 顶层文件箱" } },
            },
        };

        const createdElements: any[] = [];
        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = {
            createElement: vi.fn().mockImplementation((tag: string) => {
                const el: any = {
                    tagName: tag.toUpperCase(),
                    className: "",
                    style: {},
                    dataset: {},
                    innerHTML: "",
                    textContent: "",
                    appendChild: vi.fn(),
                    append: vi.fn(),
                    addEventListener: vi.fn(),
                    removeEventListener: vi.fn(),
                    setAttribute: vi.fn(),
                    getAttribute: vi.fn(),
                    removeAttribute: vi.fn(),
                    classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn().mockReturnValue(false) },
                };
                createdElements.push(el);
                return el;
            }),
        };

        class TestDialog {
            element = {
                querySelector: vi.fn().mockImplementation(() => ({
                    onclick: vi.fn(),
                    appendChild: vi.fn(),
                    append: vi.fn(),
                    classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn() },
                })),
                querySelectorAll: vi.fn().mockReturnValue([]),
                classList: { add: vi.fn(), toggle: vi.fn() },
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
            };
            destroy = vi.fn();
            constructor(_opts: any) {}
        }

        try {
            await openLedgerDetailDrawer({
                row: mockRow,
                ref: {
                    avId: "av-detail",
                    columns: { name: "c_name", location: "c_loc" },
                },
                active: "certs",
                plugin: {
                    settings: { dbRefs: {}, members: [] },
                    schemaCatalog: {
                        certs: {
                            columns: [
                                { key: "name", name: "名称", type: "text" },
                                { key: "location", name: "存放位置", type: "text" },
                            ],
                        },
                    },
                    runtime: {},
                },
                t: (k: string) => k,
                DialogCls: TestDialog as any,
                showMessageFn: vi.fn(),
                renderLedgerAllFn: vi.fn().mockResolvedValue({
                    complete: true,
                    rows: [
                        mockRow,
                        {
                            itemID: "row-detail-sibling",
                            cells: {
                                c_name: { type: "text", text: { content: "港澳通行证" } },
                                c_loc: { type: "text", text: { content: "主卧 › 大衣柜 › 顶层文件箱" } },
                            },
                        },
                    ],
                }),
                cellTextFn: (cell: any) => cell?.text?.content || "",
                openNewRecordFn: vi.fn(),
                onReload: vi.fn().mockResolvedValue(undefined),
            });

            const siblingBtn = createdElements.find((el) => el.innerHTML?.includes("ledger.locSiblings"));
            expect(siblingBtn).toBeDefined();
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("成员 relation 列渲染可编辑入口，其它 relation 列保持只读", async () => {
        const mockRow = {
            itemID: "row-detail-member",
            cells: {
                c_name: { type: "text", text: { content: "欧姆龙血压计 HEM1026" } },
            },
        };

        const createdElements: any[] = [];
        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = {
            createElement: vi.fn().mockImplementation((tag: string) => {
                const el: any = {
                    tagName: tag.toUpperCase(),
                    className: "",
                    style: {},
                    dataset: {},
                    innerHTML: "",
                    textContent: "",
                    appendChild: vi.fn(),
                    append: vi.fn(),
                    addEventListener: vi.fn(),
                    removeEventListener: vi.fn(),
                    setAttribute: vi.fn(),
                    getAttribute: vi.fn(),
                    removeAttribute: vi.fn(),
                    classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn().mockReturnValue(false) },
                };
                createdElements.push(el);
                return el;
            }),
        };

        class TestDialog {
            element = {
                querySelector: vi.fn().mockImplementation(() => ({
                    onclick: vi.fn(),
                    appendChild: vi.fn(),
                    append: vi.fn(),
                    classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn() },
                })),
                querySelectorAll: vi.fn().mockReturnValue([]),
                classList: { add: vi.fn(), toggle: vi.fn() },
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
            };
            destroy = vi.fn();
            constructor(_opts: any) {}
        }

        try {
            await openLedgerDetailDrawer({
                row: mockRow,
                ref: {
                    avId: "av-detail",
                    columns: { name: "c_name", member: "c_member", renewed_to: "c_renewed" },
                },
                active: "certs",
                plugin: {
                    settings: { dbRefs: {}, members: [{ id: "m1", name: "爸爸", role: "adult", avItemId: "mem-1" }] },
                    schemaCatalog: {
                        certs: {
                            columns: [
                                { key: "name", name: "名称", type: "text" },
                                { key: "member", name: "成员", type: "relation" },
                                { key: "renewed_to", name: "续期至", type: "relation" },
                            ],
                        },
                    },
                    runtime: {},
                },
                t: (k: string) => k,
                DialogCls: TestDialog as any,
                showMessageFn: vi.fn(),
                renderLedgerAllFn: vi.fn().mockResolvedValue({ complete: true, rows: [] }),
                cellTextFn: (cell: any) => cell?.text?.content || "—",
                openNewRecordFn: vi.fn(),
                onReload: vi.fn().mockResolvedValue(undefined),
            });

            const editable = createdElements.filter((el) => el.dataset?.lvEditable === "true");
            const editableEmpty = editable.filter((el) => el.textContent === "ledger.detailEmpty");
            expect(editableEmpty).toHaveLength(1);
            expect(editableEmpty[0].tabIndex).toBe(0);
            expect(editableEmpty[0].role).toBe("button");
            expect(editableEmpty[0].addEventListener).toHaveBeenCalledWith("click", expect.any(Function));
            // 普通 text 列仍可编辑（不回归）；非 member 的 relation 列保持只读。
            expect(editable.some((el) => el.textContent === "欧姆龙血压计 HEM1026")).toBe(true);
            expect(editable.some((el) => el.textContent === "—")).toBe(false);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("标签（mSelect）列可编辑：空值显示「点击填写」，有值渲染 chips", async () => {
        const emptyRow = {
            itemID: "row-tags-empty",
            cells: {
                c_name: { type: "text", text: { content: "眼镜" } },
                c_tags: { type: "mSelect", mSelect: [] },
            },
        };
        const taggedRow = {
            itemID: "row-tags-filled",
            cells: {
                c_name: { type: "text", text: { content: "眼镜" } },
                c_tags: { type: "mSelect", mSelect: [{ content: "读书" }, { content: "礼物" }] },
            },
        };
        const baseOptions = (row: any, runtime: any = {}) => ({
            row,
            ref: { avId: "av-detail", columns: { name: "c_name", tags: "c_tags" } },
            active: "assets-real",
            plugin: {
                settings: { dbRefs: {}, members: [] },
                schemaCatalog: {
                    "assets-real": {
                        columns: [
                            { key: "name", name: "名称", type: "text" },
                            { key: "tags", name: "标签", type: "mSelect" },
                        ],
                    },
                },
                runtime,
            },
            t: (k: string) => k,
            DialogCls: TestDialog as any,
            showMessageFn: vi.fn(),
            renderLedgerAllFn: vi.fn().mockResolvedValue({ complete: true, rows: [] }),
            cellTextFn: (cell: any) => cell?.text?.content
                || (cell?.mSelect?.length ? cell.mSelect.map((o: any) => o.content).join(", ") : "—"),
            openNewRecordFn: vi.fn(),
            onReload: vi.fn().mockResolvedValue(undefined),
        });

        const originalDoc = (globalThis as any).document;

        // 1) 空标签：必须出现「点击填写」入口（此前是 — 且无点击响应）
        let doc = makeFakeDocument();
        (globalThis as any).document = doc;
        try {
            await openLedgerDetailDrawer(baseOptions(emptyRow));
            const editable = doc.created.filter((el: any) => el.dataset?.lvEditable === "true");
            const emptyTag = editable.find((el: any) => el.textContent === "ledger.detailEmpty");
            expect(emptyTag).toBeTruthy();
            expect(emptyTag.role).toBe("button");
            expect(emptyTag.listeners.click?.length).toBeGreaterThan(0);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }

        // 2) 已有标签：渲染 chips，且仍可点击编辑
        doc = makeFakeDocument();
        (globalThis as any).document = doc;
        try {
            await openLedgerDetailDrawer(baseOptions(taggedRow));
            const chips = doc.created.filter((el: any) => el.className === "lv-preset-tag");
            expect(chips.map((chip: any) => chip.textContent)).toEqual(["读书", "礼物"]);
            const editable = doc.created.filter((el: any) => el.dataset?.lvEditable === "true");
            expect(editable.some((el: any) => el.listeners.click?.length > 0)).toBe(true);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }

        // 3) 访客模式：点击标签被拦截并提示写入受限
        doc = makeFakeDocument();
        (globalThis as any).document = doc;
        try {
            const options = baseOptions(emptyRow, { guestModeActive: true });
            await openLedgerDetailDrawer(options);
            const editable = doc.created.filter((el: any) => el.dataset?.lvEditable === "true");
            const emptyTag = editable.find((el: any) => el.textContent === "ledger.detailEmpty");
            emptyTag.listeners.click[0]({});
            expect(options.showMessageFn).toHaveBeenCalledWith("guest.writeBlocked", 3500, "info");
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("自建 mSelect 列在抽屉里可编辑，并标记 lv-editable", async () => {
        const originalDoc = (globalThis as any).document;
        const doc = makeFakeDocument();
        (globalThis as any).document = doc;
        try {
            await openLedgerDetailDrawer({
                row: {
                    itemID: "row-custom-tags",
                    cells: {
                        c_name: { type: "text", text: { content: "眼镜" } },
                        "c-custom": { type: "mSelect", mSelect: [{ content: "自建标签" }] },
                    },
                },
                ref: { avId: "av-detail", columns: { name: "c_name" } },
                active: "assets-real",
                plugin: {
                    settings: { dbRefs: {}, members: [] },
                    schemaCatalog: { "assets-real": { columns: [{ key: "name", name: "名称", type: "text" }] } },
                    runtime: {},
                },
                t: (k: string) => k,
                DialogCls: TestDialog as any,
                showMessageFn: vi.fn(),
                renderLedgerAllFn: vi.fn().mockResolvedValue({ complete: true, rows: [] }),
                cellTextFn: (cell: any) => cell?.text?.content || "—",
                avCols: [{ id: "c-custom", name: "自建标签列", type: "mSelect", options: [] }],
                openNewRecordFn: vi.fn(),
                onReload: vi.fn().mockResolvedValue(undefined),
            });
            const customEditable = doc.created.filter((el: any) =>
                el.dataset?.lvEditable === "true" && String(el.attributes?.["aria-label"] ?? "").startsWith("自建标签列："));
            expect(customEditable).toHaveLength(1);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });
});
