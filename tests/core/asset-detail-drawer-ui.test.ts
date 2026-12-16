import { describe, it, expect, vi } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import { renderRowLogSection } from "@/core/drawer-sections";
import { openLedgerDetailDrawer } from "@/core/ledger-detail-drawer";
import { makeElement, makeFakeDocument } from "../helpers/fake-dom";

const ROOT = path.resolve(__dirname, "../..");

describe("资产详情抽屉 UI（topic#116 wave2）", () => {
    it("详情内业务卡片不受 lv-kit 全局 .lv-notice-card 380px 宽度污染", () => {
        const scss = fs.readFileSync(path.join(ROOT, "src/index.scss"), "utf8");
        expect(scss).toMatch(/#lv-detail-body\s+\.lv-notice-card\s*\{[\s\S]*?width:\s*auto;[\s\S]*?max-width:\s*none;/);
        for (const rel of ["src/core/drawer-module-sections.ts", "src/core/asset-hierarchy-section.ts"]) {
            const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
            expect(content).not.toContain("lv-notice-card");
        }
    });

    it("资产详情声明宽屏容器、双列核心字段与记录双列/移动端单列规则", () => {
        const scss = fs.readFileSync(path.join(ROOT, "src/index.scss"), "utf8");
        expect(scss).toContain(".lv-home-detail-dialog.lv-home-detail-dialog--asset");
        expect(scss).toMatch(/\.lv-home-detail-dialog--asset\s*\{[\s\S]*?width:\s*min\(920px,\s*94vw\)/);
        expect(scss).toMatch(/#lv-detail-pane-core\s*>\s*\.lv-kv-grid\s*\{[\s\S]*?repeat\(2,\s*minmax\(0,\s*1fr\)\)/);
        expect(scss).toMatch(/\.lv-asset-records-grid\s*\{[\s\S]*?repeat\(auto-fit,\s*minmax\(400px,\s*1fr\)\)/);
        expect(scss).toMatch(/@media \(max-width:\s*760px\)[\s\S]*?\.lv-asset-records-grid\s*\{\s*grid-template-columns:\s*1fr;/);
        expect(scss).toMatch(/@media \(max-width:\s*640px\)[\s\S]*?\.lv-detail-record-add\s*\{\s*width:\s*100%;/);
    });

    it("资产详情抽屉挂载资产宽屏类与主体类，并渲染卡片化记录区", async () => {
        const originalDoc = (globalThis as any).document;
        const doc = makeFakeDocument();
        (globalThis as any).document = doc;

        const addedClasses: string[] = [];
        const body = makeElement("div");
        const toggle = vi.fn();
        body.classList.toggle = toggle as any;
        const actions: any = {
            textContent: "",
            hidden: false,
            disabled: false,
            title: "",
            style: {},
            classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn().mockReturnValue(false) },
            addEventListener: vi.fn(),
            querySelector: vi.fn().mockReturnValue({ style: { setProperty: vi.fn() }, addEventListener: vi.fn() }),
        };
        class AssetDialog {
            element = {
                classList: { add: vi.fn((...names: string[]) => { addedClasses.push(...names); }) },
                querySelector: vi.fn((sel: string) => sel === "#lv-detail-body" ? body : actions),
                addEventListener: vi.fn(),
            };
            destroy = vi.fn();
            constructor(_options: any) {}
        }

        try {
            await openLedgerDetailDrawer({
                row: {
                    itemID: "row-glasses",
                    cells: {
                        c_name: { type: "text", text: { content: "眼镜" } },
                        c_amount: { type: "number", number: { content: 700, isNotEmpty: true } },
                    },
                },
                ref: { avId: "av-assets", columns: { name: "c_name", amount: "c_amount" } },
                active: "assets-real",
                plugin: {
                    settings: { dbRefs: {}, members: [] },
                    schemaCatalog: {
                        "assets-real": {
                            columns: [
                                { key: "name", name: "名称", type: "text" },
                                { key: "amount", name: "金额", type: "number" },
                            ],
                        },
                    },
                    runtime: {},
                },
                t: (k: string) => k,
                DialogCls: AssetDialog as any,
                showMessageFn: vi.fn(),
                renderLedgerAllFn: vi.fn().mockResolvedValue({ complete: true, rows: [] }),
                cellTextFn: (cell: any) => cell?.text?.content || String(cell?.number?.content ?? ""),
                openNewRecordFn: vi.fn(),
                onReload: vi.fn().mockResolvedValue(undefined),
            });

            expect(addedClasses).toContain("lv-home-detail-dialog");
            expect(addedClasses).toContain("lv-home-detail-dialog--asset");
            expect(toggle).toHaveBeenCalledWith("lv-detail-body-asset", true);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("renderRowLogSection 卡片变体输出记录卡、无挤压输入与无障碍标签", async () => {
        const originalDoc = (globalThis as any).document;
        const doc = makeFakeDocument();
        (globalThis as any).document = doc;
        try {
            const host = makeElement("div");
            await renderRowLogSection({
                body: host,
                card: true,
                icon: "mapPin",
                row: { itemID: "row-glasses", cells: {} },
                active: "assets-real",
                plugin: {},
                t: (k: string) => k,
                showMessageFn: vi.fn(),
                title: "位置变更记录",
                emptyText: "还没有位置变更记录。",
                addLabel: "记一笔",
                kind: "moves",
                fields: [
                    { key: "date", type: "date", placeholder: "", width: 130 },
                    { key: "from", type: "text", placeholder: "原位置", width: 90 },
                    { key: "to", type: "text", placeholder: "新位置", width: 90 },
                ],
                load: vi.fn().mockResolvedValue([]),
                add: vi.fn().mockResolvedValue(true),
                remove: vi.fn().mockResolvedValue(undefined),
                format: (e: any) => e.date,
            });

            const card = host.children.find((el: any) => String(el.className).includes("lv-detail-record-card"));
            expect(card).toBeTruthy();
            expect(card.className).toContain("lv-detail-card");
            expect(card.dataset.role).toBe("asset-moves-section");
            const form = card.children.find((el: any) => String(el.className).includes("lv-detail-record-form"));
            expect(form).toBeTruthy();
            const inputs = form.children.filter((el: any) => el.tagName === "INPUT");
            expect(inputs).toHaveLength(3);
            expect(inputs.every((inp: any) => String(inp.className).includes("lv-detail-record-input"))).toBe(true);
            expect(inputs[0].dataset.fieldType).toBe("date");
            expect(inputs[1].attributes["aria-label"]).toBe("原位置");
            expect(inputs[1].style.width).toBeUndefined();
            const list = card.children.find((el: any) => String(el.className).includes("lv-detail-record-list"));
            expect(list.children.some((el: any) => String(el.className).includes("lv-detail-record-empty"))).toBe(true);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });
});
