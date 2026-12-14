/**
 * GJ3 前置探针：思源 3.9 relation 列创建时携带自关联目标 avID，
 * 写入/回读路径按 key.relation.blockIDs 处理；不连接真实 6806/6807。
 */
import { afterEach, describe, it, expect } from "vitest";
import { addAttributeViewColumn } from "@/core/siyuan";
import { setTransport } from "@/core/siyuan-transport";
import { ASSETS_REAL_SCHEMA } from "@/core/schema-catalog";
import { resolveRelationTargetAvID } from "@/core/provision-common";
import { toLedgerCell } from "@/core/ledger-writer";

afterEach(() => setTransport(null));

describe("GJ3 自关联能力探针（3.9 载荷契约）", () => {
    it("addAttributeViewColumn 对 relation 列发送 relation.avID = 本台账 avID", async () => {
        let captured: any;
        setTransport(async (endpoint, payload) => {
            if (endpoint === "/api/av/addAttributeViewKey") captured = payload;
            return { code: 0, msg: "", data: null };
        });
        await addAttributeViewColumn("av-assets", {
            keyID: "k-parent",
            name: "归属资产",
            type: "relation",
            relationTargetAvID: "av-assets",
        });
        expect(captured).toEqual(expect.objectContaining({
            avID: "av-assets",
            keyID: "k-parent",
            keyType: "relation",
            relation: { avID: "av-assets", isTwoWay: false, backKeyID: "" },
        }));
    });

    it("schema 的 parent_asset 显式声明自关联目标，默认 member 目标保持兼容", () => {
        const parent = ASSETS_REAL_SCHEMA.columns.find((column) => column.key === "parent_asset");
        expect(parent?.type).toBe("relation");
        expect(parent?.relationTarget).toBe("assets-real");

        expect(resolveRelationTargetAvID({ type: "relation", relationTarget: "assets-real" }, "assets-real", "av-assets", "av-members"))
            .toBe("av-assets");
        expect(resolveRelationTargetAvID({ type: "relation" }, "certs", "av-certs", "av-members"))
            .toBe("av-members");
        expect(resolveRelationTargetAvID({ type: "relation", relationTarget: "members" }, "certs", "av-certs", "av-members"))
            .toBe("av-members");
        expect(resolveRelationTargetAvID({ type: "text" }, "certs", "av-certs", "av-members"))
            .toBeUndefined();
    });

    it("parent_asset 写入不经过成员 ID 解析，保留资产行 itemID", () => {
        expect(toLedgerCell("relation", ["asset-body"], undefined)).toEqual({
            type: "relation",
            relation: { blockIDs: ["asset-body"], contents: null },
        });
        expect(toLedgerCell("relation", "asset-lens", undefined)).toEqual({
            type: "relation",
            relation: { blockIDs: ["asset-lens"], contents: null },
        });
    });
});
