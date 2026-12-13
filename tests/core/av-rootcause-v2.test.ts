import { describe, it, expect, afterEach, vi } from "vitest";
import {
    setTransport,
    createAndBindAttributeView,
    buildPrimaryBlockCell,
    idempotentAppendDetachedRows,
    AvBindingMismatchError,
    AvValidationError,
    renderLedger,
} from "@/core/siyuan";
import {
    findAvBlockInDoc,
    findLedgerDoc,
    verifyAvRefBound,
    reconcileTornAvRef,
} from "@/core/provision-common";
import { executeQuickCaptureSave } from "@/core/quick-capture-saver";
import { executeLedgerRecordSave } from "@/core/ledger-record-saver";
import { writeLedgerRow } from "@/core/ledger-writer";

describe("msg#3265 四处实锤根因全覆盖单测 (Wave 2 Pilot 1)", () => {
    afterEach(() => {
        setTransport(null);
        vi.restoreAllMocks();
    });

    it("1. createAndBindAttributeView 使用 dataType:'dom' + custom-lv-schema='home-ledger-v2'，findAvBlockInDoc 解析真实 data-av-id（绝不混同 blocks.id）", async () => {
        const blocks = new Map<string, { rootId: string; dom: string }>();
        const renderCalls: Array<{ id: string; blockID?: string; createIfNotExist?: boolean }> = [];

        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/query/sql") {
                const stmt = String(payload.stmt);
                if (stmt.includes("NodeAttributeView")) {
                    return {
                        code: 0,
                        msg: "",
                        data: [...blocks.entries()].map(([id, b]) => ({ id, root_id: b.rootId, markdown: "" })),
                    };
                }
                return { code: 0, msg: "", data: [] };
            }
            if (endpoint === "/api/block/appendBlock") {
                expect(payload.dataType).toBe("dom");
                expect(payload.data).toContain('custom-lv-schema="home-ledger-v2"');
                const domBlockId = "20261125010000-blkreal";
                blocks.set(domBlockId, { rootId: payload.parentID, dom: payload.data });
                return { code: 0, msg: "", data: [{ doOperations: [{ id: domBlockId, data: payload.data }] }] };
            }
            if (endpoint === "/api/block/getBlockDOM") {
                const hit = blocks.get(payload.id);
                return hit ? { code: 0, msg: "", data: { id: payload.id, dom: hit.dom } } : { code: -1, msg: "not found" };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                renderCalls.push(payload);
                return { code: 0, msg: "", data: { view: { columns: [], rows: [], rowCount: 0 } } };
            }
            return { code: 0, msg: "", data: {} };
        });

        const bound = await createAndBindAttributeView("doc-veh-1", "20261125010000-avreal1");
        expect(bound.avId).toBe("20261125010000-avreal1");
        expect(bound.avBlockId).toBe("20261125010000-blkreal");
        expect(bound.avId).not.toBe(bound.avBlockId);
        expect(renderCalls[0]).toEqual({
            id: "20261125010000-avreal1",
            blockID: "20261125010000-blkreal",
            createIfNotExist: true,
        });

        const resolvedAvId = await findAvBlockInDoc("doc-veh-1");
        expect(resolvedAvId).toBe("20261125010000-avreal1");
    });

    it("2. 读写前强校验 dbRefs.avId === live data-av-id，撕裂时阻断盲写并支持迁入可见 AV 自愈", async () => {
        const orphanRows = [
            { id: "row-orphan-1", cells: [{ keyID: "k-old-name", value: { type: "block", block: { id: "row-orphan-1", content: "孤立车辆A" } } }] },
        ];
        const liveRows: any[] = [];
        const appendedBatches: any[] = [];

        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/block/getBlockDOM") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        id: payload.id,
                        dom: `<div data-type="NodeAttributeView" data-av-id="av-live-visible" data-node-id="${payload.id}"></div>`,
                    },
                };
            }
            if (endpoint === "/api/query/sql") {
                return { code: 0, msg: "", data: [{ id: "blk-live-1", root_id: "doc-1", markdown: "" }] };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                if (payload.id === "av-orphan-stale") {
                    return {
                        code: 0,
                        msg: "",
                        data: { view: { columns: [{ id: "k-old-name", name: "名称", type: "block" }], rows: orphanRows, rowCount: 1 } },
                    };
                }
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: [{ id: "k-new-name", name: "名称", type: "block" }],
                            rows: liveRows,
                            rowCount: liveRows.length,
                        },
                    },
                };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                appendedBatches.push(payload);
                // 模拟内核落盘：迁移后可见 AV 能回读到新行
                for (const cells of payload.blocksValues ?? []) {
                    const pk = cells.find((c: any) => c.keyID === "k-new-name");
                    liveRows.push({
                        id: pk?.itemID ?? `row-${liveRows.length + 1}`,
                        cells: cells.map((c: any) => ({ keyID: c.keyID, value: c })),
                    });
                }
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const tornRef = { docId: "doc-1", avId: "av-orphan-stale", avBlockId: "blk-live-1", columns: { name: "k-old-name" } };
        await expect(verifyAvRefBound(tornRef)).rejects.toThrow(AvBindingMismatchError);

        await expect(
            writeLedgerRow({
                moduleId: "vehicles",
                target: tornRef,
                name: "盲写车辆",
            }),
        ).rejects.toThrow(AvBindingMismatchError);

        const healed = await reconcileTornAvRef(tornRef);
        expect(healed).toEqual({ migratedRows: 1, newAvId: "av-live-visible", newAvBlockId: "blk-live-1" });
        expect(tornRef.avId).toBe("av-live-visible");
        expect(appendedBatches).toHaveLength(1);
    });

    it("2b. 迁移写入失败绝不改绑：保留原 avId 并留下可读 provisionError", async () => {
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/block/getBlockDOM") {
                return {
                    code: 0,
                    msg: "",
                    data: { id: "blk-live-1", dom: `<div data-type="NodeAttributeView" data-av-id="av-live-visible"></div>` },
                };
            }
            if (endpoint === "/api/query/sql") {
                return { code: 0, msg: "", data: [{ id: "blk-live-1", root_id: "doc-1", markdown: "" }] };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                if (payload.id === "av-orphan-stale") {
                    return { code: 0, msg: "", data: { view: { columns: [{ id: "k-old-name", name: "名称", type: "block" }], rows: [{ id: "row-o1", cells: [{ keyID: "k-old-name", value: { type: "block", block: { content: "孤立行" } } }] }], rowCount: 1 } } };
                }
                return { code: 0, msg: "", data: { view: { columns: [{ id: "k-new-name", name: "名称", type: "block" }], rows: [], rowCount: 0 } } };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                return { code: -1, msg: "append rejected", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });

        const tornRef: any = { docId: "doc-1", avId: "av-orphan-stale", avBlockId: "blk-live-1", columns: { name: "k-old-name" } };
        const healed = await reconcileTornAvRef(tornRef);
        expect(healed).toBeNull();
        expect(tornRef.avId).toBe("av-orphan-stale");
        expect(tornRef.avBlockId).toBe("blk-live-1");
        expect(String(tornRef.provisionError)).toContain("撕裂 AV 迁移失败");
    });

    it("2c. 迁移后回读验真失败绝不改绑（不静默）", async () => {
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/block/getBlockDOM") {
                return {
                    code: 0,
                    msg: "",
                    data: { id: payload.id, dom: `<div data-type="NodeAttributeView" data-av-id="av-live-visible"></div>` },
                };
            }
            if (endpoint === "/api/query/sql") {
                return { code: 0, msg: "", data: [{ id: "blk-live-1", root_id: "doc-1", markdown: "" }] };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                if (payload.id === "av-orphan-stale") {
                    return { code: 0, msg: "", data: { view: { columns: [{ id: "k-old-name", name: "名称", type: "block" }], rows: [{ id: "row-o1", cells: [{ keyID: "k-old-name", value: { type: "block", block: { content: "孤立行" } } }] }], rowCount: 1 } } };
                }
                // 模拟内核写入丢失：回读仍为空
                return { code: 0, msg: "", data: { view: { columns: [{ id: "k-new-name", name: "名称", type: "block" }], rows: [], rowCount: 0 } } };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const tornRef: any = { docId: "doc-1", avId: "av-orphan-stale", avBlockId: "blk-live-1", columns: { name: "k-old-name" } };
        const healed = await reconcileTornAvRef(tornRef);
        expect(healed).toBeNull();
        expect(tornRef.avId).toBe("av-orphan-stale");
        expect(String(tornRef.provisionError)).toContain("回读未找到迁移行");
    });

    it("2d. 孤立 AV 读取不完整绝不改绑，避免只迁前 100 行丢行", async () => {
        let orphanReads = 0;
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/block/getBlockDOM") {
                return {
                    code: 0,
                    msg: "",
                    data: { id: payload.id, dom: `<div data-type="NodeAttributeView" data-av-id="av-live-visible"></div>` },
                };
            }
            if (endpoint === "/api/query/sql") {
                return { code: 0, msg: "", data: [{ id: "blk-live-1", root_id: "doc-1", markdown: "" }] };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                if (payload.id === "av-orphan-stale") {
                    orphanReads++;
                    // 只有 1 行可见，但 rowCount=2：多页读回同一行 → complete=false
                    return {
                        code: 0,
                        msg: "",
                        data: {
                            view: {
                                columns: [{ id: "k-old-name", name: "名称", type: "block" }],
                                rows: [{ id: "row-o1", cells: [{ keyID: "k-old-name", value: { type: "block", block: { content: "孤立行" } } }] }],
                                rowCount: 2,
                            },
                        },
                    };
                }
                throw new Error("可见 AV 不应在孤立表未完整时被读取");
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                throw new Error("孤立表未完整时不得迁移");
            }
            return { code: 0, msg: "", data: {} };
        });

        const tornRef: any = { docId: "doc-1", avId: "av-orphan-stale", avBlockId: "blk-live-1", columns: { name: "k-old-name" } };
        const healed = await reconcileTornAvRef(tornRef);
        expect(healed).toBeNull();
        expect(tornRef.avId).toBe("av-orphan-stale");
        expect(tornRef.avBlockId).toBe("blk-live-1");
        expect(String(tornRef.provisionError)).toContain("孤立 AV 未完整读取");
        expect(orphanReads).toBeGreaterThan(1);
    });

    it("3. findLedgerDoc 排除 (冲突 副本", async () => {
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/query/sql") {
                expect(String(payload.stmt)).toContain("NOT LIKE '%(冲突%'");
                return {
                    code: 0,
                    msg: "",
                    data: [
                        { id: "doc-conflict", box: "nb-1", hpath: "/台账 · 车辆档案 (冲突 2026-11-24)", content: "" },
                        { id: "doc-clean", box: "nb-1", hpath: "/台账 · 车辆档案", content: "" },
                    ],
                };
            }
            return { code: 0, msg: "", data: {} };
        });

        const found = await findLedgerDoc("nb-1", "/台账 · 车辆档案", "vehicles");
        expect(found?.id).toBe("doc-clean");
    });

    it("4. quick-capture-saver / ledger-record-saver / ledger-writer 对 name 主键强制发 type:'block' + rich:null，严禁 type:'text'", async () => {
        const cellWrites: Array<{ keyID: string; value: any }> = [];

        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                const id = payload.srcs?.[0]?.itemID || "20261125010101-row0001";
                return { code: 0, msg: "", data: { doOperations: [{ action: "insertAttrViewBlock", id }] } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                cellWrites.push({ keyID: payload.keyID, value: payload.value });
                return { code: 0, msg: "", data: null };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { columns: [], rows: [], rowCount: 0 } } };
            }
            return { code: 0, msg: "", data: {} };
        });

        const ref = { avId: "av-veh", columns: { name: "k-name" } };
        const fakePlugin: any = {
            settings: { members: [], dbRefs: { vehicles: ref } },
            schemaCatalog: { vehicles: { columns: [{ key: "name", type: "text" }] } },
            runtime: {},
            saveData: vi.fn().mockResolvedValue(undefined),
            refreshHub: vi.fn().mockResolvedValue(undefined),
        };

        await executeQuickCaptureSave({
            plugin: fakePlugin,
            moduleId: "vehicles",
            values: { name: "理想L7" },
            captureFields: [{ key: "name", type: "text" } as any],
            saveOperationKey: "op-qc-1",
            t: (k) => k,
            fieldLabel: (f) => f.key,
            modLabel: (m) => m,
            ensureTargetRef: async () => ref,
        });

        await executeLedgerRecordSave({
            plugin: fakePlugin,
            active: "vehicles",
            ref,
            form: { name: "蔚来ET5" },
            supportableCols: [{ key: "name", type: "text" }],
            t: (k) => k,
        });

        await writeLedgerRow({
            moduleId: "vehicles",
            target: ref,
            name: "问界M7",
        });

        expect(cellWrites).toHaveLength(3);
        for (const w of cellWrites) {
            expect(w.value.type).toBe("block");
            expect(w.value.rich).toBeNull();
            expect(w.value.block.id).toBeTruthy();
            expect(w.value.block.content).toBeTruthy();
        }
    });

    it("5. idempotentAppendDetachedRows <=20 行/批 + 外部主键去重 + renderLedger 拒绝 pageSize:-1", async () => {
        const batchSizes: number[] = [];
        const existingRows: any[] = [];

        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: [{ id: "k-pk", type: "block" }, { id: "k-ext", type: "text" }],
                            rows: existingRows,
                            rowCount: existingRows.length,
                        },
                    },
                };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                batchSizes.push(payload.blocksValues.length);
                for (const cells of payload.blocksValues) {
                    const pk = cells.find((c: any) => c.keyID === "k-pk");
                    existingRows.push({
                        id: pk.itemID,
                        cells: cells.map((c: any) => ({ value: c })),
                    });
                }
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const rows = Array.from({ length: 45 }, (_, i) => ({
            itemID: `20261125010500-it${String(i).padStart(5, "0")}`,
            extId: `ext-${i}`,
            name: `资产-${i}`,
        }));

        const res1 = await idempotentAppendDetachedRows({
            dbRef: { avId: "av-1" },
            extKeyID: "k-ext",
            primaryKeyID: "k-pk",
            rows,
            getExternalKey: (r) => r.extId,
            toCells: (r) => [
                buildPrimaryBlockCell({ keyID: "k-pk", itemID: r.itemID, content: r.name }),
                { keyID: "k-ext", type: "text", text: { content: r.extId } },
            ],
        });
        expect(res1).toEqual({ totalRequested: 45, skippedExisting: 0, inserted: 45, batches: 3 });
        expect(batchSizes).toEqual([20, 20, 5]);

        const res2 = await idempotentAppendDetachedRows({
            dbRef: { avId: "av-1" },
            extKeyID: "k-ext",
            primaryKeyID: "k-pk",
            rows,
            getExternalKey: (r) => r.extId,
            toCells: (r) => [
                buildPrimaryBlockCell({ keyID: "k-pk", itemID: r.itemID, content: r.name }),
                { keyID: "k-ext", type: "text", text: { content: r.extId } },
            ],
        });
        expect(res2).toEqual({ totalRequested: 45, skippedExisting: 45, inserted: 0, batches: 0 });

        await expect(renderLedger("av-1", -1)).rejects.toThrow(AvValidationError);
    });
});
