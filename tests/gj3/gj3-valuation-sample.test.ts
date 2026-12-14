/**
 * GJ3 资产台账口径回归：主资产/独立配套计入家庭净值与折旧；
 * 附属配件/耗材与延保保障只计入总持有成本（TCO），不虚增净值。
 * 样例：机身 5,000 + 镜头 2,000 + 配件 100 + 延保 300
 *      → 未折旧净值 7,000，总持有成本 7,400。
 */
import { describe, it, expect } from "vitest";
import { calculateAssetValuationStats } from "@/core/valuation";
import type { AvRow } from "@/core/siyuan";

const cols = {
    name: "c-name",
    amount: "c-amt",
    status: "c-status",
    date: "c-date",
    tier: "c-tier",
    parent: "c-parent",
    role: "c-role",
};

function assetRow(
    id: string,
    name: string,
    amount: number,
    tier?: string,
    parent?: string,
    status = "inuse",
    role?: string,
): AvRow {
    const cells: Record<string, any> = {
        "c-name": { type: "text", text: { content: name } },
        "c-amt": { type: "number", number: { content: amount, isNotEmpty: true } },
        "c-status": { type: "select", select: { content: status } },
    };
    if (tier) cells["c-tier"] = { type: "select", select: { content: tier } };
    if (parent) cells["c-parent"] = { type: "relation", relation: { blockIDs: [parent], contents: null } };
    if (role) cells["c-role"] = { type: "select", select: { content: role } };
    return { itemID: id, cells };
}

describe("GJ3 资产净值 / 总持有成本口径", () => {
    it("相机样例：配件/延保只入 TCO，未折旧净值 7,000、总持有成本 7,400", () => {
        const rows: AvRow[] = [
            assetRow("body", "相机机身", 5000, "main"),
            assetRow("lens", "镜头", 2000, "companion", "body"),
            assetRow("acc", "相机包", 100, "accessory", "body", "inuse", "bag"),
            assetRow("cover", "三年延保", 300, "coverage", "body", "inuse", "warranty"),
        ];

        const report = calculateAssetValuationStats(rows, cols);
        expect(report.totalCurrentValuation).toBe(7000);
        expect(report.totalInitialCost).toBe(7000);
        expect(report.totalHoldingCost).toBe(7400);
        expect(report.netAssetItems).toBe(2);
        expect(report.activeItems).toBe(4);
        expect(report.accessoryItems).toBe(1);
        expect(report.coverageItems).toBe(1);
    });

    it("旧账没有 asset_tier 列时全部按主资产：金额与旧口径完全一致", () => {
        const rows: AvRow[] = [
            assetRow("old-1", "旧笔记本电脑", 8000),
            assetRow("old-2", "旧显示器", 2000),
        ];
        const report = calculateAssetValuationStats(rows, cols);
        expect(report.totalCurrentValuation).toBe(10000);
        expect(report.totalInitialCost).toBe(10000);
        expect(report.totalHoldingCost).toBe(10000);
        expect(report.netAssetItems).toBe(2);
    });

    it("已废弃的配件/延保保留在 TCO 中，但不计入净值；已处置主机退出净值与 TCO", () => {
        const rows: AvRow[] = [
            assetRow("body", "旧机身", 5000, "main", undefined, "disposed"),
            assetRow("lens", "镜头", 2000, "companion", "body"),
            assetRow("acc", "旧相机包", 100, "accessory", "body", "disposed", "bag"),
            assetRow("cover", "过期延保", 300, "coverage", "body", "disposed", "warranty"),
        ];
        const report = calculateAssetValuationStats(rows, cols);
        // 主机已处置：净值只剩独立镜头；TCO 仍保留旧耗材/延保历史支出。
        expect(report.totalCurrentValuation).toBe(2000);
        expect(report.totalInitialCost).toBe(2000);
        expect(report.totalHoldingCost).toBe(2400);
        expect(report.disposedItems).toBe(3);
    });
});
