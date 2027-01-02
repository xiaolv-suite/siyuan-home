import { describe, it, expect } from "vitest";

import {
    LV_FOOTPRINT_ATTR,
    LV_FOOTPRINT_DATE_ATTR,
    LV_FOOTPRINT_HASH_ATTR,
    materializeLegacyBodyMarkdown,
    parseFootprintCalloutMarkdown,
    renderMergedFootprintCallout,
    upsertDiaryFootprint,
} from "@/libs/core/lv-diary-callout";

describe("T-P1-10 diary callout 投影原语", () => {
    it("同日跨仓聚合 1 个折叠 Callout、模板头零覆写、手改 fail-closed", async () => {
        const docs = new Map<string, Array<{ id: string; markdown: string; attrs: Record<string, string> }>>();
        let seq = 0;
        const find = (id: string) => { for (const blocks of docs.values()) { const b = blocks.find((x) => x.id === id); if (b) return b; } return null; };
        const transport = {
            async getChildBlocks(docId: string) { return (docs.get(docId) || []).map((b) => ({ id: b.id, type: "b", markdown: b.markdown, ial: "" })); },
            async getBlockAttrs(id: string) { const b = find(id); return b ? { ...b.attrs } : null; },
            async setBlockAttrs(id: string, attrs: Record<string, string | null>) { const b = find(id)!; for (const [k, v] of Object.entries(attrs)) { if (v === null) delete b.attrs[k]; else b.attrs[k] = String(v); } },
            async getBlockKramdown(id: string) { return find(id)?.markdown ?? null; },
            async appendBlock(parentID: string, data: string) { const id = `blk-${++seq}`; docs.get(parentID)!.push({ id, markdown: data, attrs: {} }); return [{ doOperations: [{ id }] }]; },
            async updateBlock(id: string, data: string) { find(id)!.markdown = data; return { ok: true }; },
        };
        docs.set("doc-diary", [{ id: "tpl-head", markdown: "# 2027-01-02 模板头", attrs: {} }]);
        const e1 = { eventId: "e1", date: "2027-01-02", time: "08:30", source: "siyuan-home", sourceLabel: "管家", icon: "🏠", text: "水电费" };
        const r1 = await upsertDiaryFootprint(transport, { docId: "doc-diary", date: "2027-01-02", entries: [e1] });
        expect(r1.ok).toBe(true);
        expect(r1.created).toBe(true);
        const doc = docs.get("doc-diary")!;
        expect(doc.length).toBe(2);
        expect(doc[0].markdown).toBe("# 2027-01-02 模板头");
        const callout = doc[1]!;
        expect(callout.attrs[LV_FOOTPRINT_ATTR]).toBe("1");
        expect(callout.attrs[LV_FOOTPRINT_DATE_ATTR]).toBe("2027-01-02");
        expect(callout.attrs.fold).toBe("1");
        expect((callout.markdown.match(/\[!info\]/g) || []).length).toBe(1);
        const r2 = await upsertDiaryFootprint(transport, { docId: "doc-diary", date: "2027-01-02", entries: [e1, { eventId: "e2", date: "2027-01-02", time: "09:00", source: "siyuan-contacts", sourceLabel: "人脉", text: "互动" }] });
        expect(r2.updated).toBe(true);
        expect(doc.length).toBe(2);
        const parsed = parseFootprintCalloutMarkdown(callout.markdown);
        expect(parsed.managedLines.length).toBe(2);
        expect(callout.attrs[LV_FOOTPRINT_HASH_ATTR]).toBeTruthy();
        callout.markdown = callout.markdown.replace("水电费", "水电费（手改）");
        const r3 = await upsertDiaryFootprint(transport, { docId: "doc-diary", date: "2027-01-02", entries: [{ eventId: "e3", date: "2027-01-02", time: "10:00", source: "siyuan-home", text: "新条目" }] });
        expect(r3.skippedUserEdited).toBe(true);
        expect(callout.markdown).toContain("水电费（手改）");
        expect(callout.markdown).not.toContain("新条目");
        const merged = renderMergedFootprintCallout({ existingMarkdown: "", entries: [e1], date: "2027-01-02" });
        expect(merged.changed).toBe(true);
    });

    it("追评/助记物化正文幂等、无裸 HTML", () => {
        const attrs = { "custom-card-memo": "助记 <script>x</script>", "custom-clip-hl-replies": JSON.stringify([{ text: "追评" }]) };
        const first = materializeLegacyBodyMarkdown("原正文", attrs);
        expect(first.markdown).toContain("助记");
        expect(first.markdown).toContain("追评");
        expect(first.markdown.includes("<")).toBe(false);
        const second = materializeLegacyBodyMarkdown(first.markdown, attrs);
        expect(second.appendedFields.length).toBe(0);
        expect(second.markdown).toBe(first.markdown);
    });
});
