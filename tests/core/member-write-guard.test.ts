/**
 * H1b：成员写前存活校验（新建记录 / 快速记录）与成员页单源主权预览。
 */
import { describe, it, expect, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { setTransport } from "@/core/siyuan";
import { executeQuickCaptureSave } from "@/core/quick-capture-saver";
import { executeLedgerRecordSave } from "@/core/ledger-record-saver";
import { linkNativeMemberRows, previewNativeMemberChanges } from "@/core/member-native-preview";
import { buildMemberMigrationWriteKey } from "@/core/member-migration/production-host";
import { executeCsvPlannedRows } from "@/core/csv-import-dialog";
import { resolveTriageMember } from "@/core/triage-to-ledger";

const MEMBERS_REF = { avId: "av-members", avBlockId: "blk-members", columns: { name: "k-name", role: "k-role" } };

function installMemberAv(rows: Array<{ id: string; name: string }>, certRows: Array<{ id: string; name: string }> = []) {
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
            return {
                code: 0,
                data: {
                    view: {
                        columns: [{ id: "c-name", name: "名称", type: "block" }, { id: "c-renewed", name: "换证后新证", type: "relation" }],
                        rows: certRows.map((row) => ({
                            id: row.id,
                            cells: [{ keyID: "c-name", value: { type: "block", block: { id: row.id, content: row.name } } }],
                        })),
                        rowCount: certRows.length,
                    },
                },
            };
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

describe("H1b 幂等键与写前校验边界", () => {
    it("迁移写盘 key：同载荷稳定、不同载荷/正反向不同（避免 60s -409）", () => {
        const base = { kind: "relation" as const, direction: "apply" as const, avId: "av-1", rowItemID: "r1", keyID: "k1" };
        const a = buildMemberMigrationWriteKey({ ...base, blockIDs: ["b", "a"] });
        const b = buildMemberMigrationWriteKey({ ...base, blockIDs: ["a", "b"] });
        const c = buildMemberMigrationWriteKey({ ...base, blockIDs: ["a"] });
        const d = buildMemberMigrationWriteKey({ ...base, direction: "rollback", blockIDs: ["a", "b"] });
        expect(a).toBe(b); // 集合顺序无关
        expect(c).not.toBe(a);
        expect(d).not.toBe(b);
        expect(a).toContain(":apply:");
    });

    it("certs.renewed_to 等非成员 relation 不再套用成员校验，但仍校验本台账目标存活", async () => {
        installMemberAv([{ id: "live-1", name: "孙堃" }], [{ id: "cert-1", name: "旧证" }]);
        const plugin = {
            settings: { members: [{ id: "m1", name: "孙堃", avItemId: "live-1" }], dbRefs: { members: MEMBERS_REF } },
        } as any;
        // 目标在本台账存在：不走成员校验，放行到建行（mock 未确认 → 抛身份待确认）
        await expect(executeLedgerRecordSave({
            plugin,
            active: "certs",
            ref: { avId: "av-certs", columns: { name: "c-name", renewed_to: "c-renewed" } },
            form: { name: "换证", renewed_to: "cert-1" },
            supportableCols: [{ key: "name", type: "text" }, { key: "renewed_to", type: "relation" }],
            recordOperationKey: "op-renewed",
            t: (key) => key,
        })).rejects.toThrow("identity not confirmed");

        // 本台账不存在：GJ2 整单拦截，0 建行
        const blocked = await executeLedgerRecordSave({
            plugin,
            active: "certs",
            ref: { avId: "av-certs", columns: { name: "c-name", renewed_to: "c-renewed" } },
            form: { name: "换证", renewed_to: "not-a-member-id" },
            supportableCols: [{ key: "name", type: "text" }, { key: "renewed_to", type: "relation" }],
            recordOperationKey: "op-renewed-bad",
            t: (key) => key,
        });
        expect(blocked.success).toBe(false);
        expect(blocked.error).toContain("阻止写入");
    });

    it("成员页预览弹窗自带 action 按钮并绑定关闭/导入（不依赖内核默认按钮）", () => {
        const source = fs.readFileSync(path.resolve(process.cwd(), "src/panels/screens/members.svelte"), "utf8");
        expect(source).toContain('class="b3-dialog__action"');
        expect(source).toContain("#lv-native-preview-close");
        expect(source).toContain("#lv-native-preview-import");
        expect(source).toContain('cancelBtn.onclick = () => dlg.destroy()');
        expect(source).toContain("preview.nativeOnly.length > 0");
        // 负：不得再依赖内核默认 action 按钮（旧实现取不到按钮导致弹窗无操作）
        expect(source).not.toContain('querySelectorAll<HTMLButtonElement>(".b3-dialog__action .b3-button")');
    });

    it("收件箱转台账：成员失效时阻止建行，失效可解析时回传有效 ID", async () => {
        installMemberAv([{ id: "live-1", name: "孙堃" }]);
        const plugin = {
            settings: {
                members: [{ id: "m1", name: "孙堃", avItemId: "dead-id", staleAvItemId: "dead-id" }],
                dbRefs: { members: MEMBERS_REF },
            },
        } as any;
        const bad = await resolveTriageMember(plugin, "ghost-id");
        expect(bad.ok).toBe(false);
        expect(bad.error).toContain("阻止写入");
        const good = await resolveTriageMember(plugin, "dead-id");
        expect(good.ok).toBe(true);
        expect(good.memberId).toBe("live-1");
        const empty = await resolveTriageMember(plugin, "");
        expect(empty.ok).toBe(true);
    });

    it("CSV 导入成员列失效时整批 0 写入", async () => {
        const transport = installMemberAv([{ id: "live-1", name: "孙堃" }]);
        const plugin = {
            settings: {
                members: [{ id: "m1", name: "孙堃", avItemId: "live-1" }],
                dbRefs: { members: MEMBERS_REF, certs: { avId: "av-certs", columns: { name: "c-name", member: "c-member" } } },
            },
        } as any;
        const result = await executeCsvPlannedRows({
            active: "certs",
            ref: { avId: "av-certs", columns: { name: "c-name", member: "c-member" } },
            schemaCols: [{ key: "name", type: "block" }, { key: "member", type: "relation" }],
            plugin,
            t: (key) => key,
            plannedRows: [{ name: "证件A", cells: [{ key: "name", type: "block", value: "证件A" }, { key: "member", type: "relation", value: "ghost-id" }], warnings: [] }] as any,
            importOperationKey: "csv-op",
        });
        expect(result.ok).toBe(0);
        expect(result.failed).toEqual([1]);
        expect(transport.addCalls()).toBe(0);
    });
});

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
