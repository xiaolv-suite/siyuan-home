/**
 * H1b：成员写前存活校验（新建记录 / 快速记录）与成员页单源主权预览。
 */
import { describe, it, expect, afterEach } from "vitest";
import { setTransport } from "@/core/siyuan";
import { executeQuickCaptureSave } from "@/core/quick-capture-saver";
import { executeLedgerRecordSave } from "@/core/ledger-record-saver";
import { linkNativeMemberRows, previewNativeMemberChanges } from "@/core/member-native-preview";

const MEMBERS_REF = { avId: "av-members", avBlockId: "blk-members", columns: { name: "k-name", role: "k-role" } };

function installMemberAv(rows: Array<{ id: string; name: string }>) {
    let addCalls = 0;
    setTransport(async (endpoint, payload: any) => {
        if (endpoint === "/api/av/renderAttributeView") {
            if (payload.id === "av-members") {
                return {
                    code: 0,
                    data: {
                        view: {
                            columns: [{ id: "k-name", name: "姓名", type: "block" }, { id: "k-role", name: "角色", type: "select" }],
                            rows: rows.map((row) => ({
                                id: row.id,
                                cells: [{ keyID: "k-name", value: { type: "block", block: { id: row.id, content: row.name } } }],
                            })),
                            rowCount: rows.length,
                        },
                    },
                };
            }
            return { code: 0, data: { view: { columns: [{ id: "c-name", name: "名称", type: "block" }], rows: [], rowCount: 0 } } };
        }
        if (endpoint === "/api/av/addAttributeViewBlocks") {
            addCalls += 1;
            return { code: 0, data: { id: "new-row" } };
        }
        if (endpoint === "/api/av/setAttributeViewBlockAttr") return { code: 0, data: null };
        if (endpoint === "/api/av/getAttributeViewPrimaryKeyValues") return { code: 0, data: { keys: [] } };
        return { code: 0, data: null };
    });
    return { addCalls: () => addCalls };
}

afterEach(() => setTransport(null));

describe("写前成员存活校验", () => {
    it("负：快速记录引用无法按姓名解析的失效 avItemId → 阻止写入、0 建行", async () => {
        const transport = installMemberAv([{ id: "live-1", name: "孙堃" }]);
        const plugin = {
            settings: {
                members: [{ id: "m1", name: "孙堃", avItemId: "live-1" }],
                dbRefs: { members: MEMBERS_REF, certs: { avId: "av-certs", columns: { name: "c-name", member: "c-member" } } },
            },
            schemaCatalog: {},
        } as any;
        const result = await executeQuickCaptureSave({
            plugin,
            moduleId: "certs",
            values: { name: "测试", member: "ghost-id" },
            captureFields: [{ key: "name", type: "text" }, { key: "member", type: "relation" }] as any,
            saveOperationKey: "op-1",
            t: (key) => key,
            fieldLabel: (field) => field.key,
            modLabel: (mod) => mod,
            ensureTargetRef: async () => ({ avId: "av-certs", columns: { name: "c-name", member: "c-member" } }),
        });
        expect(result.success).toBe(false);
        expect(result.error).toContain("阻止写入");
        expect(transport.addCalls()).toBe(0);
    });

    it("负：新建记录引用失效成员 → 整单 0 写入并返回明确原因", async () => {
        const transport = installMemberAv([{ id: "live-1", name: "孙堃" }]);
        const plugin = {
            settings: {
                members: [{ id: "m1", name: "孙堃", avItemId: "live-1" }],
                dbRefs: { members: MEMBERS_REF },
            },
        } as any;
        const result = await executeLedgerRecordSave({
            plugin,
            active: "certs",
            ref: { avId: "av-certs", columns: { name: "c-name", member: "c-member" } },
            form: { name: "测试", member: "ghost-id" },
            supportableCols: [{ key: "name", type: "text" }, { key: "member", type: "relation" }],
            recordOperationKey: "op-2",
            t: (key) => key,
        });
        expect(result.success).toBe(false);
        expect(result.error).toContain("阻止写入");
        expect(transport.addCalls()).toBe(0);
    });

    it("正：失效 ID 能按姓名唯一解析时改写成活行 ID 后继续", async () => {
        installMemberAv([{ id: "live-1", name: "孙堃" }]);
        const plugin = {
            settings: {
                members: [{ id: "m1", name: "孙堃", avItemId: "dead-id", staleAvItemId: "dead-id" }],
                dbRefs: { members: MEMBERS_REF },
            },
        } as any;
        // addDetachedRow 的 mock 未返回可确认行，会抛身份待确认；关键是前置校验已放行（不再报“阻止写入”）
        await expect(executeLedgerRecordSave({
            plugin,
            active: "certs",
            ref: { avId: "av-certs", columns: { name: "c-name", member: "c-member" } },
            form: { name: "测试", member: "dead-id" },
            supportableCols: [{ key: "name", type: "text" }, { key: "member", type: "relation" }],
            recordOperationKey: "op-3",
            t: (key) => key,
        })).rejects.toThrow("identity not confirmed");
    });
});

describe("成员页单源主权", () => {
    it("正：原生变更只读预览；显式导入只关联同名未关联成员，不新建成员", async () => {
        installMemberAv([
            { id: "live-1", name: "孙堃" },
            { id: "live-2", name: "原生新增" },
        ]);
        const store: Record<string, unknown> = {};
        const plugin = {
            settings: {
                members: [
                    { id: "m1", name: "孙堃", role: "self", createdAt: "x" },
                    { id: "m2", name: "白晓华", role: "spouse", avItemId: "gone", createdAt: "x" },
                ],
                dbRefs: { members: MEMBERS_REF },
            },
            loadData: async (name: string) => store[name] ?? null,
            saveData: async (name: string, value: unknown) => { store[name] = JSON.parse(JSON.stringify(value)); },
            data: {},
        } as any;
        const before = JSON.stringify(plugin.settings);
        const preview = await previewNativeMemberChanges(plugin);
        expect(preview.unlinked.map((row) => row.itemID)).toEqual(["live-1"]);
        expect(preview.nativeOnly.map((row) => row.itemID)).toEqual(["live-2"]);
        expect(preview.missing.map((row) => row.memberName)).toEqual(["白晓华"]);
        expect(JSON.stringify(plugin.settings)).toBe(before); // 预览 0 写入

        const linked = await linkNativeMemberRows(plugin, ["live-1"]);
        expect(linked.linked).toBe(1);
        expect(plugin.settings.members).toHaveLength(2); // 不新建成员
        expect(plugin.settings.members[0].avItemId).toBe("live-1");
    });

    it("负：原生姓名已变时只提示 renamed，不自动改 settings 姓名/关联", async () => {
        installMemberAv([{ id: "live-1", name: "孙堃（改名）" }]);
        const plugin = {
            settings: {
                members: [{ id: "m1", name: "孙堃", role: "self", avItemId: "live-1", createdAt: "x" }],
                dbRefs: { members: MEMBERS_REF },
            },
        } as any;
        const preview = await previewNativeMemberChanges(plugin);
        expect(preview.renamed).toEqual([{ memberId: "m1", memberName: "孙堃", liveName: "孙堃（改名）", avItemId: "live-1" }]);
        expect(plugin.settings.members[0].name).toBe("孙堃");
    });
});
