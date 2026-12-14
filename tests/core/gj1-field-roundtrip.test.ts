import { describe, expect, it } from "vitest";
import { formatLedgerCellText, buildDuplicateRowValues } from "@/core/ledger-view-model";
import { convertFormCellValue } from "@/core/ledger-record-saver";
import { buildCsv, parseCsv } from "@/core/csv";
import { guessMapping, planImport } from "@/core/importer";
import { toLedgerCell } from "@/core/ledger-writer";
import { parseTagTokens } from "@/core/tag-editor";

const t = (k: string) => {
    const labels: Record<string, string> = {
        "field.name": "名称",
        "field.category": "分类",
        "field.tags": "标签",
        "field.note": "备注",
        "field.category.opt.digital": "数码",
    };
    return labels[k] ?? k;
};

const schemaCols: any[] = [
    { key: "name", type: "text" },
    { key: "category", type: "select", options: ["digital", "appliance"], allowCustom: true },
    { key: "tags", type: "mSelect" },
    { key: "note", type: "text" },
];

const columns = { name: "c-name", category: "c-cat", tags: "c-tags", note: "c-note" };

/** 同一条边界记录：旧分类不在新选项表、自定义多标签、名称/备注含逗号。 */
function edgeRow() {
    return {
        itemID: "row-edge",
        cells: {
            "c-name": { type: "block", block: { content: "旧账, 含逗号" } },
            "c-cat": { type: "select", mSelect: [{ content: "旧分类" }] },
            "c-tags": { type: "mSelect", mSelect: [{ content: "旧标签" }, { content: "自定义标签" }] },
            "c-note": { type: "text", text: { content: "备注, 含逗号" } },
        },
    };
}

describe("GJ1 台账自定义分类/标签/中文录入五入口往返", () => {
    it("详情/表格展示：旧分类与自定义标签原样呈现，逗号不被拆分", () => {
        const row = edgeRow();
        const cellText = (v: any, key?: string) => formatLedgerCellText(v, key, t);

        expect(cellText(row.cells["c-name"], "name")).toBe("旧账, 含逗号");
        expect(cellText(row.cells["c-cat"], "category")).toBe("旧分类");
        expect(cellText(row.cells["c-tags"], "tags")).toBe("旧标签, 自定义标签");
        expect(cellText(row.cells["c-note"], "note")).toBe("备注, 含逗号");
        // 展示串回读标签时仍应正好两个，不因逗号/重复而增删
        expect(parseTagTokens(cellText(row.cells["c-tags"], "tags"))).toEqual(["旧标签", "自定义标签"]);
    });

    it("新建（复制副本预填）：多标签保持数组，不被拼成一个标签", () => {
        const row = edgeRow();
        const copied = buildDuplicateRowValues({
            row,
            columns,
            schemaCols,
            cellTextFn: (v: any, key?: string) => formatLedgerCellText(v, key, t),
        });

        expect(copied.name).toBe("旧账, 含逗号 (副本)");
        expect(copied.category).toBe("旧分类");
        // 负向：逗号串不能作为单个标签写入
        expect(copied.tags).toEqual(["旧标签", "自定义标签"]);

        const cell = convertFormCellValue("mSelect", copied.tags) as any;
        expect(cell).toEqual({
            type: "mSelect",
            mSelect: [{ content: "旧标签" }, { content: "自定义标签" }],
        });
    });

    it("新建保存：mSelect 字符串按分隔符拆分并去重（模板/草稿兼容）", () => {
        const cell = convertFormCellValue("mSelect", "旧标签, 自定义标签，旧标签;  家庭 ") as any;
        expect(cell).toEqual({
            type: "mSelect",
            mSelect: [{ content: "旧标签" }, { content: "自定义标签" }, { content: "家庭" }],
        });
        // 负向：空串不产生空标签
        expect(convertFormCellValue("mSelect", " , ， ")).toBeNull();
    });

    it("批量 CSV 导出→导入：旧分类、自定义标签和含逗号文本均不清空、不重复", () => {
        const row = edgeRow();
        const headers = schemaCols.map((col) => t(`field.${col.key}`));
        const values = schemaCols.map((col) => formatLedgerCellText(row.cells[columns[col.key as keyof typeof columns]], col.key, t));
        const csv = buildCsv(headers, [values]);

        // 含逗号字段必须被 RFC4180 引号包住，解析后逐字还原
        expect(csv).toContain('"旧账, 含逗号"');
        expect(csv).toContain('"备注, 含逗号"');
        const parsed = parseCsv(csv);
        expect(parsed[0]).toEqual(["名称", "分类", "标签", "备注"]);
        expect(parsed[1]).toEqual(["旧账, 含逗号", "旧分类", "旧标签, 自定义标签", "备注, 含逗号"]);

        const mapping = guessMapping(parsed[0], schemaCols, (key) => t(`field.${key}`));
        expect(mapping).toEqual({ 0: "name", 1: "category", 2: "tags", 3: "note" });

        const plan = planImport(parsed, mapping, schemaCols, "name");
        expect(plan.skipped).toBe(0);
        expect(plan.rows[0].warnings).toEqual([]);
        const cells = new Map(plan.rows[0].cells.map((cell) => [cell.key, cell]));
        expect(cells.get("category")?.value).toBe("旧分类");
        expect(cells.get("tags")?.value).toBe("旧标签,自定义标签");
        expect(cells.get("note")?.value).toBe("备注, 含逗号");

        // 写入载荷：旧分类仍是原值；标签正好两个且不重复
        expect(toLedgerCell("select", cells.get("category")?.value)).toEqual({
            type: "select",
            select: { content: "旧分类" },
            mSelect: [{ content: "旧分类" }],
        });
        expect(toLedgerCell("mSelect", cells.get("tags")?.value, [])).toEqual({
            type: "mSelect",
            mSelect: [{ content: "旧标签" }, { content: "自定义标签" }],
        });

        // 二次导入同一条 CSV（重开/重复导入）标签仍为两个，不叠加
        const rePlan = planImport(parsed, mapping, schemaCols, "name");
        expect(toLedgerCell("mSelect", rePlan.rows[0].cells.find((cell) => cell.key === "tags")?.value, [])).toEqual({
            type: "mSelect",
            mSelect: [{ content: "旧标签" }, { content: "自定义标签" }],
        });
    });

    it("负向：封闭 select 的未知值不静默写入；重复/空标签被清洗", () => {
        const closed = [{ key: "name", type: "text" }, { key: "status", type: "select", options: ["inuse", "idle"] }];
        const plan = planImport(
            [["h"], ["旧账", "legacy"]],
            { 0: "name", 1: "status" },
            closed,
            "name",
        );
        expect(plan.rows[0].cells.find((cell) => cell.key === "status")).toBeUndefined();
        expect(plan.rows[0].warnings.some((w) => w.message.includes("legacy"))).toBe(true);

        expect(parseTagTokens(["旧标签", " 旧标签 ", "", "自定义标签", "自定义标签"])).toEqual(["旧标签", "自定义标签"]);
        expect(toLedgerCell("mSelect", ["旧标签", "旧标签", " ", "自定义标签"], [])).toEqual({
            type: "mSelect",
            mSelect: [{ content: "旧标签" }, { content: "自定义标签" }],
        });
    });
});
