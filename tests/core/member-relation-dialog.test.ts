import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("@/core/dialog-a11y", () => ({ bindDialogA11y: vi.fn() }));
vi.mock("@/core/siyuan", () => ({
    setCellResilient: vi.fn(),
    renderLedgerAll: vi.fn().mockResolvedValue({
        complete: true,
        rows: [
            { itemID: "mem-1", cells: { m_name: { text: { content: "爸爸" } } } },
            { itemID: "mem-2", cells: { m_name: { text: { content: "妈妈" } } } },
        ],
    }),
}));

import { setCellResilient } from "@/core/siyuan";
import { openMemberRelationDialog } from "@/core/batch-dialog";

function makeEl(tag = "div"): any {
    const el: any = {
        tagName: tag.toUpperCase(),
        className: "",
        style: {},
        dataset: {},
        textContent: "",
        innerHTML: "",
        type: "",
        disabled: false,
        children: [] as any[],
        appendChild(child: any) { this.children.push(child); return child; },
        append(child: any) { this.children.push(child); return child; },
        replaceChildren(...nodes: any[]) { this.children = nodes; },
        setAttribute() {},
        getAttribute() { return null; },
        hasAttribute() { return false; },
        removeAttribute() {},
        addEventListener() {},
        removeEventListener() {},
        querySelector() { return null; },
        querySelectorAll() { return []; },
        classList: { add() {}, toggle() {}, contains() { return false; } },
    };
    return el;
}

function setupDom() {
    const host = makeEl();
    const cancelBtn = makeEl("button");
    const clearBtn = makeEl("button");
    const saveBtn = makeEl("button");
    let dialogContent = "";
    class TestDialog {
        element = {
            querySelector: (sel: string) => sel === "#lv-member-relation-chips"
                ? host
                : sel === "#lv-member-relation-clear"
                    ? clearBtn
                    : sel === "#lv-member-relation-save"
                        ? saveBtn
                        : sel === ".b3-button--cancel"
                            ? cancelBtn
                            : null,
            querySelectorAll: () => [],
            addEventListener() {},
            removeEventListener() {},
            classList: { add() {} },
        };
        destroy = vi.fn();
        constructor(opts: { content: string }) {
            dialogContent = opts.content;
        }
    }
    (globalThis as any).document = { createElement: (tag: string) => makeEl(tag) };
    return { host, clearBtn, saveBtn, TestDialog, getContent: () => dialogContent };
}

const members = [{ id: "m1", name: "爸爸", role: "adult", avItemId: "mem-1" }];
const twoMembers = [
    { id: "m1", name: "爸爸", role: "adult", avItemId: "mem-1" },
    { id: "m2", name: "妈妈", role: "adult", avItemId: "mem-2" },
];

function openPicker(currentIds: string[], onSaved = vi.fn().mockResolvedValue(undefined), memberList = members) {
    const dom = setupDom();
    const showMessageFn = vi.fn();
    openMemberRelationDialog({
        targetCol: "c_member",
        itemID: "row-1",
        currentIds,
        avId: "av-1",
        plugin: {
            settings: {
                members: memberList,
                dbRefs: { members: { avId: "av-members", columns: { name: "m_name" } } },
            },
        },
        moduleId: "assets-real",
        ref: { avId: "av-1", columns: { member: "c_member" } },
        colKey: "member",
        t: (k: string) => k,
        DialogCls: dom.TestDialog as any,
        showMessageFn,
        onSaved,
    });
    return { ...dom, showMessageFn, onSaved };
}

describe("member-relation-dialog (详情抽屉单行成员选择器)", () => {
    beforeEach(() => {
        (setCellResilient as any).mockClear();
    });
    afterEach(() => {
        delete (globalThis as any).document;
    });

    it("空成员选择后写入 relation payload 并刷新", async () => {
        const { host, saveBtn, TestDialog, showMessageFn, onSaved } = openPicker([]);
        expect(host.children).toHaveLength(2);
        expect(host.children[0].textContent).toContain("members.allFamily");
        host.children[1].onclick();
        expect(host.children[1].textContent).toContain("爸爸");
        await saveBtn.onclick();
        expect(setCellResilient).toHaveBeenCalledWith(expect.objectContaining({
            avID: "av-1",
            keyID: "c_member",
            itemID: "row-1",
            value: { type: "relation", relation: { blockIDs: ["mem-1"], contents: null } },
        }));
        expect(TestDialog).toBeDefined();
        expect(showMessageFn).toHaveBeenCalledWith("ledger.editSaved", 2500, "info");
        expect(onSaved).toHaveBeenCalled();
    });

    it("已有成员取消勾选后保存即清空", async () => {
        const { host, saveBtn } = openPicker(["mem-1"]);
        expect(host.children[1].textContent).toContain("✓ 爸爸");
        host.children[1].onclick();
        await saveBtn.onclick();
        expect(setCellResilient).toHaveBeenCalledWith(expect.objectContaining({
            value: { type: "relation", relation: { blockIDs: [], contents: null } },
        }));
    });

    it("连续点两名成员后保存写入两人的 blockIDs", async () => {
        const { host, saveBtn } = openPicker([], undefined, twoMembers);
        host.children[1].onclick();
        host.children[2].onclick();
        await saveBtn.onclick();
        expect(setCellResilient).toHaveBeenCalledWith(expect.objectContaining({
            value: { type: "relation", relation: { blockIDs: ["mem-1", "mem-2"], contents: null } },
        }));
    });

    it("未改动值时直接关闭，不产生空写", async () => {
        const { saveBtn, onSaved } = openPicker(["mem-1"]);
        await saveBtn.onclick();
        expect(setCellResilient).not.toHaveBeenCalled();
        expect(onSaved).not.toHaveBeenCalled();
    });

    it("失效 avItemId 按姓名唯一解析后写入有效行 ID（不把失效 ID 写进台账）", async () => {
        const { host, saveBtn } = openPicker(
            [],
            undefined,
            [{ id: "m1", name: "爸爸", role: "adult", avItemId: "mem-stale" }],
        );
        host.children[1].onclick(); // 选中该失效成员 → 触发保存差异
        await saveBtn.onclick();
        expect(setCellResilient).toHaveBeenCalledWith(expect.objectContaining({
            value: { type: "relation", relation: { blockIDs: ["mem-1"], contents: null } },
        }));
    });

    it("无法按姓名解析的失效 avItemId 明确报错且绝不写 relation", async () => {
        const { host, saveBtn, showMessageFn } = openPicker(
            [],
            undefined,
            [{ id: "m3", name: "查无此人", role: "adult", avItemId: "mem-ghost" }],
        );
        host.children[1].onclick();
        await saveBtn.onclick();
        expect(setCellResilient).not.toHaveBeenCalled();
        expect(showMessageFn).toHaveBeenCalledWith(expect.stringContaining("成员关联已失效"), 5000, "error");
    });
});
