import { describe, it, expect } from "vitest";
import {
    childLabel,
    listStudyChildren,
    resolveStudyChild,
    STUDY_CHILD_UNSYNCED_WARNING,
} from "@/core/study/study-context";

const SETTINGS = {
    members: [
        { id: "m-self", name: "家长", role: "self", createdAt: "2026-01-01" },
        { id: "m-a", name: "小A", role: "child", avItemId: "row-a", createdAt: "2026-01-01" },
        { id: "m-b", name: "小B", role: "child", avItemId: "row-b", createdAt: "2026-01-01" },
        { id: "m-c", name: "小C", role: "child", createdAt: "2026-01-01" },
        { id: "m-elder", name: "奶奶", role: "elder", createdAt: "2026-01-01" },
        { id: "m-other", name: " ", role: "child", avItemId: "row-other", createdAt: "2026-01-01" },
    ],
} as any;

describe("study-context 孩子上下文", () => {
    it("只列 role=child，保持设置顺序，不混入 self/elder", () => {
        const children = listStudyChildren(SETTINGS);
        expect(children.map((c) => c.id)).toEqual(["m-a", "m-b", "m-c", "m-other"]);
        expect(children.some((c) => c.id === "m-self" || c.id === "m-elder")).toBe(false);
    });

    it("无 avItemId 的孩子仍列出，但带 member-not-synced 警告", () => {
        const children = listStudyChildren(SETTINGS);
        const a = children.find((c) => c.id === "m-a")!;
        const c = children.find((c) => c.id === "m-c")!;
        expect(a.avItemId).toBe("row-a");
        expect(a.warning).toBeUndefined();
        expect(c.avItemId).toBeUndefined();
        expect(c.warning).toBe(STUDY_CHILD_UNSYNCED_WARNING);
        expect(STUDY_CHILD_UNSYNCED_WARNING).toBe("member-not-synced");
    });

    it("resolveStudyChild 支持 settings id 与 avItemId，avItemId 优先", () => {
        expect(resolveStudyChild(SETTINGS, "m-a")?.name).toBe("小A");
        expect(resolveStudyChild(SETTINGS, "row-b")?.id).toBe("m-b");
        expect(resolveStudyChild(SETTINGS, " row-a ")?.id).toBe("m-a");
        expect(resolveStudyChild(SETTINGS, "m-c")?.warning).toBe("member-not-synced");
        expect(resolveStudyChild(SETTINGS, "missing")).toBeNull();
        expect(resolveStudyChild(SETTINGS, "")).toBeNull();
        expect(resolveStudyChild(null, "row-a")).toBeNull();
    });

    it("childLabel 空名有稳定占位", () => {
        expect(childLabel({ name: "小A" })).toBe("小A");
        expect(childLabel({ name: "  " })).toBe("未命名孩子");
        expect(childLabel(null)).toBe("未命名孩子");
    });

    it("A/B 孩子解析互不串", () => {
        expect(resolveStudyChild(SETTINGS, "row-a")?.id).toBe("m-a");
        expect(resolveStudyChild(SETTINGS, "row-b")?.id).toBe("m-b");
        expect(resolveStudyChild(SETTINGS, "row-a")?.avItemId).not.toBe("row-b");
    });
});
