import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { computeVirtualRange } from "../src/libs/core/lv-virtual-list.ts";

const read = (...parts: string[]) => readFileSync(resolve(__dirname, "..", ...parts), "utf8");

describe("T-P1-11 Home: 虚拟列表原语真实接线与精确属性 SQL", () => {
    it("ledger-table 使用根仓原语计算窗口与上下垫片", () => {
        const table = read("src", "panels", "screens", "ledger-table.svelte");
        expect(table).toContain('computeVirtualRange } from "@/libs/core/lv-virtual-list"');
        expect(table).toContain("computeVirtualRange({");
        expect(table).toContain("virtualRange.offsetTop");
        expect(table).toContain("virtualRange.paddingBottom");
        expect(table).not.toContain("virtualRange.start * virtualRowHeight");
        const range = computeVirtualRange({ itemCount: 2000, viewportHeight: 600, rowHeight: 48, scrollTop: 48 * 900, overscan: 4 });
        expect(range.start).toBe(896);
        expect(range.offsetTop).toBe(896 * 48);
        expect(range.end - range.start).toBeLessThanOrEqual(22);
        expect(1501 * 48 - 600).toBe(71448);
    });

    it("实体 SQL 嵌入用 attributes 子查询替代全表 IAL LIKE", () => {
        const src = read("src", "core", "entity-doc-binding.ts");
        expect(src).toContain("id IN (SELECT block_id FROM attributes WHERE name IN ('custom-lv-target','custom-lv-entity-id') AND value=");
        expect(src).not.toContain("ial LIKE '%custom-lv-target=");
        expect(JSON.parse(read("plugin.json")).version).toBe("2027.1.1");
    });
});
