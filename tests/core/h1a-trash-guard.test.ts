/**
 * H1a · 删除引用拦截：
 * 删除前扫描其它台账 relation / 成员设置引用，默认阻断；用户确认后才继续。
 */
import { describe, it, expect, afterEach, vi } from "vitest";
import { setTransport } from "@/core/siyuan";
import {
    snapshotAndDeleteLedgerRows,
    findLedgerRowReferences,
    LedgerRowReferencedError,
} from "@/core/trash";

afterEach(() => setTransport(null));

function setupTransport() {
    const removed: string[][] = [];
    setTransport(async (endpoint, payload: any) => {
        if (endpoint === "/api/av/renderAttributeView") {
            if (payload.id === "av-certs") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: [
                                { id: "c-name", name: "名称", type: "block" },
                                { id: "c-member", name: "成员", type: "relation" },
                            ],
                            rows: [{ id: "cert-1", cells: [{ keyID: "c-name", value: { type: "block", block: { content: "护照" } } }] }],
                            rowCount: 1,
                        },
                    },
                };
            }
            if (payload.id === "av-assets") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: [
                                { id: "a-name", name: "名称", type: "block" },
                                { id: "a-cert", name: "证件", type: "relation" },
                            ],
                            rows: [{
                                id: "asset-1",
                                cells: [{
                                    keyID: "a-cert",
                                    value: { type: "relation", relation: { blockIDs: ["cert-1"] } },
                                }],
                            }],
                            rowCount: 1,
                        },
                    },
                };
            }
            return { code: 0, msg: "", data: { view: { columns: [], rows: [], rowCount: 0 } } };
        }
        if (endpoint === "/api/av/removeAttributeViewBlocks") {
            removed.push(payload.srcIDs);
            return { code: 0, msg: "", data: null };
        }
        return { code: 0, msg: "", data: {} };
    });
    return { removed };
}

function makePlugin() {
    return {
        settings: {
            enabledModules: ["certs", "assets-real"],
            members: [],
            dbRefs: {
                certs: {
                    avId: "av-certs",
                    docId: "doc-certs",
                    columns: { name: "c-name", member: "c-member" },
                },
                "assets-real": {
                    avId: "av-assets",
                    docId: "doc-assets",
                    columns: { name: "a-name", cert: "a-cert" },
                },
            },
        },
        runtime: { trash: [] as any[] },
    } as any;
}

const entries = [{
    row: {
        itemID: "cert-1",
        cells: { "c-name": { type: "block", block: { id: "cert-1", content: "护照" } } },
    },
    title: "护照",
}];

describe("H1a 删除引用拦截", () => {
    it("findLedgerRowReferences 找出其它台账 relation 引用", async () => {
        setupTransport();
        const scan = await findLedgerRowReferences(makePlugin(), ["cert-1"]);
        expect(scan.readErrors).toEqual([]);
        expect(scan.hits).toEqual([{ moduleId: "assets-real", colKey: "cert", count: 1 }]);
    });

    it("默认无用户确认时阻断删除，AV 行不会被移除", async () => {
        const { removed } = setupTransport();
        const plugin = makePlugin();
        await expect(snapshotAndDeleteLedgerRows({
            plugin,
            moduleId: "certs",
            ref: plugin.settings.dbRefs.certs,
            entries,
        })).rejects.toBeInstanceOf(LedgerRowReferencedError);
        expect(removed).toEqual([]);
        expect(plugin.runtime.trash).toHaveLength(0);
    });

    it("用户取消确认 → 返回 cancelled，不删除", async () => {
        const { removed } = setupTransport();
        const plugin = makePlugin();
        const confirmReferenced = vi.fn().mockResolvedValue(false);
        const res = await snapshotAndDeleteLedgerRows({
            plugin,
            moduleId: "certs",
            ref: plugin.settings.dbRefs.certs,
            entries,
            confirmReferenced,
        });
        expect(confirmReferenced).toHaveBeenCalledWith(expect.stringContaining("assets-real.cert"));
        expect(res.cancelled).toBe(true);
        expect(res.deletedCount).toBe(0);
        expect(removed).toEqual([]);
    });

    it("用户确认后继续删除，并保留回收站快照", async () => {
        const { removed } = setupTransport();
        const plugin = makePlugin();
        const res = await snapshotAndDeleteLedgerRows({
            plugin,
            moduleId: "certs",
            ref: plugin.settings.dbRefs.certs,
            entries,
            confirmReferenced: () => true,
        });
        expect(res.cancelled).toBeUndefined();
        expect(res.deletedCount).toBe(1);
        expect(removed).toEqual([["cert-1"]]);
        expect(plugin.runtime.trash).toHaveLength(1);
        expect(plugin.runtime.trash[0].id).toBe("cert-1");
    });

    it("成员设置侧引用也会被识别（members.settings）", async () => {
        setupTransport();
        const plugin = makePlugin();
        plugin.settings.members = [{ id: "m1", name: "爸爸", avItemId: "cert-1" }];
        const scan = await findLedgerRowReferences(plugin, ["cert-1"]);
        expect(scan.hits).toContainEqual({ moduleId: "members", colKey: "settings", count: 1 });
    });

    it("同模块待删行自身的自关联不误拦，其它行的引用照常计数", async () => {
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/renderAttributeView") {
                if (payload.id === "av-certs") {
                    return {
                        code: 0, msg: "",
                        data: {
                            view: {
                                columns: [
                                    { id: "c-name", name: "名称", type: "block" },
                                    { id: "c-rel", name: "关联", type: "relation" },
                                ],
                                rows: [
                                    { id: "cert-1", cells: [{ keyID: "c-rel", value: { type: "relation", relation: { blockIDs: ["cert-1"] } } }] },
                                    { id: "cert-2", cells: [{ keyID: "c-rel", value: { type: "relation", relation: { blockIDs: ["cert-1"] } } }] },
                                ],
                                rowCount: 2,
                            },
                        },
                    };
                }
                return { code: 0, msg: "", data: { view: { columns: [], rows: [], rowCount: 0 } } };
            }
            return { code: 0, msg: "", data: {} };
        });
        const plugin = makePlugin();
        plugin.settings.dbRefs.certs.columns = { name: "c-name", rel: "c-rel" };
        const scan = await findLedgerRowReferences(plugin, ["cert-1"], { targetModuleId: "certs" });
        expect(scan.hits).toEqual([{ moduleId: "certs", colKey: "rel", count: 1 }]);
    });

    it("provisional ref 不参与扫描，不误报读取失败", async () => {
        setupTransport();
        const plugin = makePlugin();
        plugin.settings.dbRefs.broken = { avId: "av-broken", provisional: true, columns: {} };
        const scan = await findLedgerRowReferences(plugin, ["cert-1"]);
        expect(scan.readErrors).toEqual([]);
        expect(scan.hits.some((hit) => hit.moduleId === "broken")).toBe(false);
    });
});
