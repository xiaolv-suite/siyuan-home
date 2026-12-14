/**
 * GJ3 资产层级：主资产 → 独立配套/附属配件/延保保障；
 * 仅独立配套可再挂一层（最多 2 层），禁止成环；归档主机可解除归属/转挂镜头并可撤销。
 */
import { describe, it, expect } from "vitest";
import {
    ASSET_TIER_OPTIONS,
    ACCESSORY_ROLE_OPTIONS,
    assetTierOf,
    buildAssetGraph,
    calculateAssetTco,
    isNetValueAssetTier,
    planAssetArchive,
    applyAssetChanges,
    reverseAssetChanges,
    validateAssetAssignment,
} from "@/core/asset-hierarchy";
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
    location: "c-loc",
    member: "c-member",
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

function cameraRows(): AvRow[] {
    return [
        assetRow("body", "相机机身", 5000, "main"),
        assetRow("lens", "镜头", 2000, "companion", "body"),
        assetRow("acc", "相机包", 100, "accessory", "body", "inuse", "bag"),
        assetRow("cover", "三年延保", 300, "coverage", "body", "inuse", "warranty"),
    ];
}

describe("GJ3 资产层级与归档分流", () => {
    it("四层枚举固定，旧行缺列默认主资产（不迁移、不虚增）", () => {
        expect(ASSET_TIER_OPTIONS).toEqual(["main", "companion", "accessory", "coverage"]);
        expect(ACCESSORY_ROLE_OPTIONS).toEqual([
            "case", "film", "lens", "battery", "bag", "cable", "consumable", "warranty", "repair", "other",
        ]);
        expect(assetTierOf({ itemID: "old", cells: {} }, { tier: "c-tier" })).toBe("main");
        expect(isNetValueAssetTier("main")).toBe(true);
        expect(isNetValueAssetTier("companion")).toBe(true);
        expect(isNetValueAssetTier("accessory")).toBe(false);
        expect(isNetValueAssetTier("coverage")).toBe(false);
    });

    it("层级深度：主机→镜头→UV 镜允许 2 层；历史坏链再挂一层被拒绝", () => {
        const rows = [
            ...cameraRows(),
            assetRow("sub-lens", "转接环", 150, "companion", "lens"),
            assetRow("uv", "UV 镜", 80, "accessory", "lens", "inuse", "film"),
            assetRow("cap", "镜头盖", 20, "accessory", "sub-lens", "inuse", "other"),
        ];
        const check = validateAssetAssignment({
            rows,
            columns: cols,
            sourceRowID: "cap",
            tier: "accessory",
            parentID: "sub-lens",
        });
        expect(check.ok).toBe(false);
        expect(check.error).toMatch(/层级|3 层/);

        const ok = validateAssetAssignment({
            rows: rows.filter((row) => row.itemID !== "cap"),
            columns: cols,
            sourceRowID: "uv",
            tier: "accessory",
            parentID: "lens",
        });
        expect(ok.ok).toBe(true);
        expect(ok.depth).toBe(2);
    });

    it("独立配套只能直挂主资产；附属配件/延保不能再当父级", () => {
        const rows = cameraRows();
        expect(validateAssetAssignment({
            rows, columns: cols, sourceRowID: "lens", tier: "companion", parentID: "acc",
        }).ok).toBe(false);
        expect(validateAssetAssignment({
            rows, columns: cols, sourceRowID: "acc", tier: "accessory", parentID: "cover",
        }).ok).toBe(false);
        expect(validateAssetAssignment({
            rows, columns: cols, sourceRowID: "lens", tier: "companion", parentID: "body",
        }).ok).toBe(true);
    });

    it("禁止成环：机身挂到自己的镜头下被拒绝，且主资产不能有父级", () => {
        const rows = cameraRows();
        const cycle = validateAssetAssignment({
            rows, columns: cols, sourceRowID: "body", tier: "main", parentID: "lens",
        });
        expect(cycle.ok).toBe(false);
        expect(cycle.error).toMatch(/循环|主资产/);

        const mainParent = validateAssetAssignment({
            rows, columns: cols, sourceRowID: "body", tier: "main", parentID: "lens",
        });
        expect(mainParent.ok).toBe(false);
    });

    it("已有子项的资产不能改级为配件/耗材，避免留下三层", () => {
        const rows = cameraRows();
        const check = validateAssetAssignment({
            rows, columns: cols, sourceRowID: "body", tier: "accessory", parentID: null,
        });
        expect(check.ok).toBe(false);
        expect(check.error).toContain("子项");
    });

    it("归档机身→解除归属：主机处置、镜头独立、成本不重复；撤销还原", () => {
        const rows = cameraRows();
        const graph = buildAssetGraph(rows, cols);
        expect(calculateAssetTco(graph, "body")).toEqual({ netValue: 7000, holdingCost: 7400 });

        const plan = planAssetArchive({ rows, columns: cols, hostID: "body", mode: "detach" });
        expect(plan.ok).toBe(true);
        expect(plan.changes).toEqual(expect.arrayContaining([
            { itemID: "body", field: "status", before: "inuse", after: "disposed" },
            { itemID: "lens", field: "parent_asset", before: "body", after: undefined },
            { itemID: "acc", field: "parent_asset", before: "body", after: undefined },
            { itemID: "cover", field: "parent_asset", before: "body", after: undefined },
        ]));

        const after = applyAssetChanges(rows, cols, plan.changes);
        const report = calculateAssetValuationStats(after, cols);
        expect(report.totalCurrentValuation).toBe(2000);
        expect(report.totalHoldingCost).toBe(2400);
        expect(report.disposedItems).toBe(1);

        const undo = reverseAssetChanges(plan.changes);
        const restored = applyAssetChanges(after, cols, undo);
        const back = calculateAssetValuationStats(restored, cols);
        expect(back.totalCurrentValuation).toBe(7000);
        expect(back.totalHoldingCost).toBe(7400);
        expect(back.disposedItems).toBe(0);
    });

    it("归档机身→转挂镜头：镜头独立、配件/延保挂到镜头；撤销后一致", () => {
        const rows = cameraRows();
        const plan = planAssetArchive({
            rows, columns: cols, hostID: "body", mode: "transfer", transferToID: "lens",
        });
        expect(plan.ok).toBe(true);
        expect(plan.changes).toEqual(expect.arrayContaining([
            { itemID: "lens", field: "parent_asset", before: "body", after: undefined },
            { itemID: "acc", field: "parent_asset", before: "body", after: "lens" },
            { itemID: "cover", field: "parent_asset", before: "body", after: "lens" },
        ]));

        const after = applyAssetChanges(rows, cols, plan.changes);
        const graph = buildAssetGraph(after, cols);
        expect(calculateAssetTco(graph, "lens")).toEqual({ netValue: 2000, holdingCost: 2400 });
        expect(calculateAssetValuationStats(after, cols).totalHoldingCost).toBe(2400);

        const restored = applyAssetChanges(after, cols, reverseAssetChanges(plan.changes));
        const back = calculateAssetValuationStats(restored, cols);
        expect(back.totalCurrentValuation).toBe(7000);
        expect(back.totalHoldingCost).toBe(7400);
    });

    it("转挂目标必须是本机名下的独立配套；无效目标 0 变更", () => {
        const rows = cameraRows();
        for (const transferToID of ["acc", "cover", "missing", "body"]) {
            const plan = planAssetArchive({
                rows, columns: cols, hostID: "body", mode: "transfer", transferToID,
            });
            expect(plan.ok).toBe(false);
            expect(plan.changes).toEqual([]);
        }
    });

    it("随主机同归档：配件/延保同处置留 TCO，镜头独立；主资产不会被静默带走", () => {
        const rows = cameraRows();
        const plan = planAssetArchive({ rows, columns: cols, hostID: "body", mode: "together" });
        expect(plan.ok).toBe(true);
        expect(plan.counts.detached).toBe(1); // 镜头独立
        expect(plan.counts.archivedTogether).toBe(2); // 配件 + 延保
        const after = applyAssetChanges(rows, cols, plan.changes);
        const report = calculateAssetValuationStats(after, cols);
        expect(report.totalCurrentValuation).toBe(2000);
        expect(report.totalHoldingCost).toBe(2400);
    });
});
