/**
 * GJ3 回归：复现真实思源 3.9 单元格形状（select -> mSelect[]、主键 -> block.content），
 * 覆盖净值 7000/TCO 7400、子项归位、层级校验、转挂/归档写入载荷与撤销。
 */
import { describe, it, expect } from "vitest";
import {
    assetChangeCellValue,
    assetNameOf,
    assetRoleOf,
    assetStatusOf,
    assetTierOf,
    buildAssetGraph,
    calculateAssetTco,
    planAssetArchive,
    applyAssetChanges,
    reverseAssetChanges,
    validateAssetAssignment,
    type AssetHierarchyColumns,
} from "@/core/asset-hierarchy";
import { calculateAssetValuationStats } from "@/core/valuation";
import type { AvRow } from "@/core/siyuan";

const cols: AssetHierarchyColumns = {
    name: "c-name",
    amount: "c-amt",
    status: "c-status",
    tier: "c-tier",
    parent: "c-parent",
    role: "c-role",
    date: "c-date",
    location: "c-loc",
};

/** 3.9 renderAttributeView 真实返回：block 主键 + select 列读 mSelect 数组 */
function assetRow39(
    id: string,
    name: string,
    amount: number,
    tier?: string,
    parent?: string,
    status = "inuse",
    role?: string,
): AvRow {
    const cells: Record<string, any> = {
        "c-name": { type: "block", block: { id, content: name }, itemID: id, isDetached: true, rich: null },
        "c-amt": { type: "number", number: { content: amount, isNotEmpty: true } },
        "c-status": { type: "select", mSelect: [{ content: status }] },
    };
    if (tier) cells["c-tier"] = { type: "select", mSelect: [{ content: tier }] };
    if (parent) cells["c-parent"] = { type: "relation", relation: { blockIDs: [parent], contents: null } };
    if (role) cells["c-role"] = { type: "select", mSelect: [{ content: role }] };
    return { itemID: id, cells };
}

function cameraRows39(): AvRow[] {
    return [
        assetRow39("body", "【示例】合成相机机身", 5000, "main"),
        assetRow39("lens", "【示例】合成 24-70mm 镜头", 2000, "companion", "body", "inuse", "lens"),
        assetRow39("acc", "【示例】合成 UV 镜与清洁套装", 100, "accessory", "body", "inuse", "consumable"),
        assetRow39("cover", "【示例】合成相机 3 年延保", 300, "coverage", "body", "inuse", "warranty"),
    ];
}

describe("GJ3 真实 3.9 单元格形状", () => {
    it("读取 mSelect/block：层级、角色、状态与名称不再回退 main/未命名资产", () => {
        const rows = cameraRows39();
        const body = rows[0], lens = rows[1], acc = rows[2], cover = rows[3];
        expect(assetNameOf(body, cols)).toBe("【示例】合成相机机身");
        expect(assetTierOf(body, cols)).toBe("main");
        expect(assetTierOf(lens, cols)).toBe("companion");
        expect(assetTierOf(acc, cols)).toBe("accessory");
        expect(assetTierOf(cover, cols)).toBe("coverage");
        expect(assetRoleOf(acc, cols)).toBe("consumable");
        expect(assetRoleOf(lens, cols)).toBe("lens");
        expect(assetStatusOf(lens, cols)).toBe("inuse");

        const graph = buildAssetGraph(rows, cols);
        expect(graph.nodes.get("lens")?.name).toBe("【示例】合成 24-70mm 镜头");
        expect(graph.nodes.get("acc")?.role).toBe("consumable");
        expect(graph.childrenOf.get("body")).toEqual(["lens", "acc", "cover"]);
    });

    it("净值/TCO 口径：机身 5000 + 镜头 2000 计净值，配件 100 + 延保 300 只计 TCO", () => {
        const rows = cameraRows39();
        const graph = buildAssetGraph(rows, cols);
        expect(calculateAssetTco(graph, "body")).toEqual({ netValue: 7000, holdingCost: 7400 });
        expect(calculateAssetTco(graph, "lens")).toEqual({ netValue: 2000, holdingCost: 2000 });

        const report = calculateAssetValuationStats(rows, cols);
        expect(report.totalCurrentValuation).toBe(7000);
        expect(report.totalInitialCost).toBe(7000);
        expect(report.totalHoldingCost).toBe(7400);
        expect(report.netAssetItems).toBe(2);
        expect(report.accessoryItems).toBe(1);
        expect(report.coverageItems).toBe(1);
        expect(report.activeItems).toBe(4);
    });

    it("镜头（companion）下：允许 accessory 二层、拒绝 companion 再挂；配件/延保不能当父级", () => {
        const rows = cameraRows39();
        expect(validateAssetAssignment({
            rows, columns: cols, sourceRowID: null, tier: "accessory", parentID: "lens",
        }).ok).toBe(true);
        const illegal = validateAssetAssignment({
            rows, columns: cols, sourceRowID: null, tier: "companion", parentID: "lens",
        });
        expect(illegal.ok).toBe(false);
        expect(illegal.error).toMatch(/独立配套只能直接挂在主资产下/);
        expect(validateAssetAssignment({
            rows, columns: cols, sourceRowID: null, tier: "accessory", parentID: "acc",
        }).ok).toBe(false);
        expect(validateAssetAssignment({
            rows, columns: cols, sourceRowID: null, tier: "coverage", parentID: "cover",
        }).ok).toBe(false);
        // 镜头下已挂 UV 镜后：TCO = 镜头 2000 + UV 60，净值仍 2000
        const withUv = [...rows, assetRow39("uv", "GJ3 镜头UV镜（合成二层）", 60, "accessory", "lens", "inuse", "film")];
        const graph = buildAssetGraph(withUv, cols);
        expect(calculateAssetTco(graph, "lens")).toEqual({ netValue: 2000, holdingCost: 2060 });
        expect(graph.nodes.get("uv")?.name).toBe("GJ3 镜头UV镜（合成二层）");
    });

    it("归档转挂：真实形状下能识别镜头为转挂目标并生成/反向变更", () => {
        const rows = cameraRows39();
        const plan = planAssetArchive({ rows, columns: cols, hostID: "body", mode: "transfer", transferToID: "lens" });
        expect(plan.ok).toBe(true);
        expect(plan.transferToID).toBe("lens");
        expect(plan.changes).toEqual(expect.arrayContaining([
            { itemID: "body", field: "status", before: "inuse", after: "disposed" },
            { itemID: "lens", field: "parent_asset", before: "body", after: undefined },
            { itemID: "acc", field: "parent_asset", before: "body", after: "lens" },
            { itemID: "cover", field: "parent_asset", before: "body", after: "lens" },
        ]));
        expect(plan.counts).toEqual({ detached: 1, transferred: 2, archivedTogether: 0 });

        const after = applyAssetChanges(rows, cols, plan.changes);
        expect(assetStatusOf(after.find((row) => row.itemID === "body")!, cols)).toBe("disposed");
        const graph = buildAssetGraph(after, cols);
        expect(graph.nodes.get("lens")?.parentID).toBeUndefined();
        expect(graph.nodes.get("acc")?.parentID).toBe("lens");
        expect(graph.nodes.get("cover")?.parentID).toBe("lens");
        expect(calculateAssetTco(graph, "lens")).toEqual({ netValue: 2000, holdingCost: 2400 });

        const restored = applyAssetChanges(after, cols, reverseAssetChanges(plan.changes));
        const backReport = calculateAssetValuationStats(restored, cols);
        expect(backReport.totalCurrentValuation).toBe(7000);
        expect(backReport.totalHoldingCost).toBe(7400);
        expect(assetStatusOf(restored.find((row) => row.itemID === "body")!, cols)).toBe("inuse");
    });

    it("写入载荷：status/tier 采用 select+mSelect 双形态，3.9 可识别 disposed 且可读回", () => {
        expect(assetChangeCellValue("status", "disposed")).toEqual({
            type: "select",
            select: { content: "disposed" },
            mSelect: [{ content: "disposed" }],
        });
        expect(assetChangeCellValue("parent_asset", "lens")).toEqual({
            type: "relation",
            relation: { blockIDs: ["lens"], contents: null },
        });
        expect(assetChangeCellValue("parent_asset", undefined)).toEqual({
            type: "relation",
            relation: { blockIDs: [], contents: null },
        });
        const row: AvRow = assetRow39("body", "机身", 5000, "main");
        const changes = [{ itemID: "body", field: "status" as const, before: "inuse", after: "disposed" }];
        const after = applyAssetChanges([row], cols, changes);
        const payload = after[0].cells?.["c-status"] as any;
        expect(payload.mSelect).toEqual([{ content: "disposed" }]);
        expect(assetStatusOf(after[0], cols)).toBe("disposed");
    });

    it("兼容旧形状：select.content / text.content 仍可读（旧内核/旧账不迁移）", () => {
        const legacy: AvRow = {
            itemID: "old",
            cells: {
                "c-name": { type: "text", text: { content: "旧设备" } },
                "c-amt": { type: "number", number: { content: 8000, isNotEmpty: true } },
                "c-status": { type: "select", select: { content: "inuse" } },
                "c-tier": { type: "select", select: { content: "main" } },
            },
        };
        expect(assetNameOf(legacy, cols)).toBe("旧设备");
        expect(assetTierOf(legacy, cols)).toBe("main");
        expect(assetStatusOf(legacy, cols)).toBe("inuse");
        const report = calculateAssetValuationStats([legacy], cols);
        expect(report.totalCurrentValuation).toBe(8000);
        expect(report.netAssetItems).toBe(1);
    });
});
