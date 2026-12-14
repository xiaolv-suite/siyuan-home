/**
 * CSV 导入单测（16 组/191 波）：RFC 4180 解析（引号/换行/BOM）与映射规划（类型改写/错误剔除/名称跳过/表头猜测）。
 */
import { describe, it, expect } from "vitest";
import { parseCsv, buildCsv } from "@/core/csv";
import { planImport, guessMapping } from "@/core/importer";

describe("parseCsv", () => {
    it("往返：buildCsv 的输出可无损解析回行列", () => {
        const csv = buildCsv(["名称", "备注"], [["身份证,新版", "含\"引号\""], ["护照", "两行\n备注"]]);
        const rows = parseCsv(csv);
        expect(rows).toEqual([["名称", "备注"], ["身份证,新版", '含"引号"'], ["护照", "两行\n备注"]]);
    });

    it("BOM 剥离、LF 行结束、空行跳过、尾行无换行", () => {
        expect(parseCsv("\uFEFFa,b\n\nc,d")).toEqual([["a", "b"], ["c", "d"]]);
        expect(parseCsv("a,b\r\nc,d")).toEqual([["a", "b"], ["c", "d"]]);
        expect(parseCsv("a,b\nc,d")).toEqual([["a", "b"], ["c", "d"]]);
    });
});

const COLS = [
    { key: "name", type: "text" },
    { key: "qty", type: "number" },
    { key: "buy_date", type: "date" },
    { key: "status", type: "select", options: ["active", "archived"] },
];

describe("planImport", () => {
    it("类型改写与错误剔除：数字/日期合法入格，非法记 warning 不废弃整行", () => {
        const plan = planImport(
            [["h"], ["相机", "2", "2026-03-01"], ["镜头", "abc", "2026/3/2"], ["三脚架", "1", "坏日期"]],
            { 0: "name", 1: "qty", 2: "buy_date" },
            COLS,
            "name",
        );
        expect(plan.rows).toHaveLength(3);
        expect(plan.rows[0].cells).toContainEqual({ key: "qty", type: "number", value: "2" });
        expect(plan.rows[1].warnings[0].message).toContain("不是数字");
        expect(plan.rows[1].cells.find((c) => c.key === "buy_date")?.value).toBe("2026-03-02"); // 标准日期格式
        expect(plan.rows[2].cells.find((c) => c.key === "buy_date")).toBeUndefined();
        expect(plan.rows[2].cells.find((c) => c.key === "qty")?.value).toBe("1"); // 合法单元格保留
        expect(plan.rows[2].warnings[0]).toEqual({ key: "buy_date", message: "「坏日期」不是有效日期" });
        expect(plan.skipped).toBe(0);
    });

    it("rejects impossible calendar dates and accepts leap days", () => {
        const plan = planImport(
            [["name", "buy_date"], ["过期日期", "2026-02-31"], ["闰日", "2024/2/29"]],
            { 0: "name", 1: "buy_date" }, COLS, "name",
        );
        expect(plan.rows[0].cells).toHaveLength(0);
        expect(plan.rows[0].warnings[0].key).toBe("buy_date");
        expect(plan.rows[1].cells[0].value).toBe("2024-02-29");
    });

    it("validates select options and refuses unsupported cell types", () => {
        const plan = planImport(
            [["name", "status", "attachments"], ["有效", "invalid", "photo.jpg"]],
            { 0: "name", 1: "status", 2: "attachments" },
            [...COLS, { key: "attachments", type: "mAsset" }], "name",
        );
        expect(plan.rows[0].cells).toHaveLength(0);
        expect(plan.rows[0].warnings).toEqual([
            { key: "status", message: "「invalid」不是该字段的有效选项" },
            { key: "attachments", message: "该字段类型暂不支持 CSV 导入" },
        ]);
    });

    it("keeps the first value when multiple CSV columns map to one field", () => {
        const plan = planImport(
            [["name", "qty-a", "qty-b"], ["药品", "2", "9"]],
            { 0: "name", 1: "qty", 2: "qty" }, COLS, "name",
        );
        expect(plan.rows[0].cells).toEqual([{ key: "qty", type: "number", value: "2" }]);
        expect(plan.rows[0].warnings).toEqual([{ key: "qty", message: "多个 CSV 列映射到同一字段，已忽略后续列" }]);
    });

    it("标签列支持多标签拆分；分类 allowCustom 放行自定义值", () => {
        const cols = [
            { key: "name", type: "text" },
            { key: "tags", type: "mSelect" },
            { key: "category", type: "select", options: ["id", "passport"], allowCustom: true },
        ];
        const plan = planImport(
            [["h"], ["证件", "读书, 礼物，家庭", "电子产品"]],
            { 0: "name", 1: "tags", 2: "category" },
            cols,
            "name",
        );
        expect(plan.rows[0].warnings).toEqual([]);
        expect(plan.rows[0].cells).toEqual([
            { key: "tags", type: "mSelect", value: "读书,礼物,家庭", tokens: ["读书", "礼物", "家庭"] },
            { key: "category", type: "select", value: "电子产品" },
        ]);
        // 已知枚举标签也归一化回键
        const plan2 = planImport(
            [["h"], ["证件", "读书", "护照"]],
            { 0: "name", 1: "tags", 2: "category" },
            cols,
            "name",
            { labelOf: (colKey, opt) => (colKey === "category" && opt === "passport" ? "护照" : opt) },
        );
        expect(plan2.rows[0].cells.find((c) => c.key === "category")?.value).toBe("passport");
    });

    it("负向：封闭 select 与固定选项 mSelect 仍拒绝未知值", () => {
        const cols = [
            { key: "name", type: "text" },
            { key: "status", type: "select", options: ["active", "archived"] },
            { key: "labels", type: "mSelect", options: ["urgent", "family"] },
        ];
        const plan = planImport(
            [["h"], ["相机", "custom", "other"]],
            { 0: "name", 1: "status", 2: "labels" },
            cols,
            "name",
        );
        expect(plan.rows[0].cells).toEqual([]);
        expect(plan.rows[0].warnings).toEqual([
            { key: "status", message: "「custom」不是该字段的有效选项" },
            { key: "labels", message: "「other」不是该字段的有效选项" },
        ]);
    });

    it("名称为空整行跳过；name 列不重复入 cells；checkbox 中文/符号识别", () => {
        const plan = planImport(
            [["h"], ["", "1"], ["保险", "是", "1"]],
            { 0: "name", 1: "qty", 2: "insured" },
            [...COLS, { key: "insured", type: "checkbox" }],
            "name",
        );
        expect(plan.skipped).toBe(1);
        expect(plan.rows).toHaveLength(1);
        expect(plan.rows[0].cells.find((c) => c.key === "insured")?.value).toBe(true);
        expect(plan.rows[0].cells.find((c) => c.key === "name")).toBeUndefined();
    });

    it("无 name 列时用 getName 合成行名；返回空串仍跳过", () => {
        const plan = planImport(
            [["日期", "学科"], ["2026-11-10", "数学"], ["", ""]],
            { 0: "date", 1: "subject" },
            [{ key: "name", type: "text" }, { key: "date", type: "date" }, { key: "subject", type: "text" }],
            "name",
            {
                getName: (row) => row[0] && row[1] ? `${row[0]} · ${row[1]}` : "",
            },
        );
        expect(plan.skipped).toBe(1);
        expect(plan.rows.map((row) => row.name)).toEqual(["2026-11-10 · 数学"]);
    });
});

describe("guessMapping", () => {
    const LABELS: Record<string, string> = { name: "名称", qty: "数量", buy_date: "购买日期" };
    it("表头 = 列 key 或 i18n 标签（不区分大小写）→ 命中；其余 undefined", () => {
        const map = guessMapping(["名称", "QTY", "购买日期", "未知列"], COLS, (k) => LABELS[k] ?? k);
        expect(map).toEqual({ 0: "name", 1: "qty", 2: "buy_date", 3: undefined });
    });

    it("学业成绩表头：考试类型/考试状态/考试名称各归其位，无重复目标", () => {
        const scoreCols = [
            { key: "name", type: "text" },
            { key: "date", type: "date" },
            { key: "exam_name", type: "text" },
            { key: "exam_type", type: "select" },
            { key: "subject", type: "select" },
            { key: "score", type: "number" },
            { key: "score_status", type: "select" },
        ];
        const labels: Record<string, string> = {
            name: "名称",
            date: "日期",
            exam_name: "考试名称",
            exam_type: "考试类型",
            subject: "学科",
            score: "分数",
            score_status: "考试状态",
        };
        const map = guessMapping(
            ["考试类型", "考试状态", "考试名称", "日期", "学科", "分数"],
            scoreCols,
            (key) => labels[key] ?? key,
        );
        expect(map).toEqual({
            0: "exam_type",
            1: "score_status",
            2: "exam_name",
            3: "date",
            4: "subject",
            5: "score",
        });
        const targets = Object.values(map).filter(Boolean);
        expect(new Set(targets).size).toBe(targets.length);
    });
});
