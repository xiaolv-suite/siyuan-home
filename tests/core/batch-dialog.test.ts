import { describe, it, expect, vi } from "vitest";
import { openBatchMemberDialog, openBatchLocationDialog, openMemberRelationDialog } from "@/core/batch-dialog";
import type { FamilyMember } from "@/types";

describe("batch-dialog (表格行批量改派成员与存放位置独立弹窗)", () => {
    it("openBatchMemberDialog 空入参安全容错", () => {
        expect(() => {
            openBatchMemberDialog({
                targetCol: "mem_col",
                membersList: [],
                selectedItemIds: [],
                avId: "av-test",
                t: (k) => k,
                DialogCls: class {} as any,
                showMessageFn: vi.fn(),
            });
        }).not.toThrow();
    });

    it("openBatchLocationDialog 空入参安全容错", () => {
        expect(() => {
            openBatchLocationDialog({
                targetCol: "loc_col",
                selectedItemIds: [],
                locOptions: ["客厅", "书房"],
                avId: "av-test",
                t: (k) => k,
                DialogCls: class {} as any,
                showMessageFn: vi.fn(),
            });
        }).not.toThrow();
    });

    it("openMemberRelationDialog 无已关联成员时提示而不打开弹窗", () => {
        const originalDoc = (globalThis as any).document;
        (globalThis as any).document = { createElement: vi.fn() };
        try {
            const showMessageFn = vi.fn();
            const DialogCls = vi.fn();
            const opts = {
                targetCol: "mem_col",
                itemID: "row-1",
                avId: "av-test",
                plugin: { settings: { members: [{ id: "m1", name: "爸爸", role: "adult" }] } },
                t: (k: string) => k,
                DialogCls,
                showMessageFn,
            };
            openMemberRelationDialog(opts as any);
            expect(DialogCls).not.toHaveBeenCalled();
            expect(showMessageFn).toHaveBeenCalledWith("members.notLinked", 4000, "info");
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });
});
