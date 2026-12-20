/**
 * topic#150 HM-A-01（P0）：回收站永久删除 WAL 顺序回归。
 * 1) 快照持久化失败 → 删除前中止，不删除 AV 行/托管文档，runtime 不残留影子快照；
 * 2) 正常路径 → 先写快照再删行/文档，落盘快照含完整行/实体文档备份可恢复；
 * 3) 删行失败 → 回滚已持久化快照，原数据完好且不删托管文档。
 */
import { describe, it, expect, afterEach } from "vitest";
import { setTransport } from "@/core/siyuan";
import { snapshotAndDeleteLedgerRows } from "@/core/trash";

afterEach(() => setTransport(null));

const clone = <T>(v: T): T => v === undefined ? v : JSON.parse(JSON.stringify(v));

function makeStore() {
    return new Map<string, any>();
}

interface MockOpts {
    failRuntimeSave?: boolean;
    failRemoveRows?: boolean;
}

function makePlugin(store: Map<string, any>, events: string[], opts: MockOpts = {}) {
    const runtime = {
        schemaVersion: 1,
        snoozed: {}, snoozeCounts: {}, muted: {}, handledYear: {}, handledUntil: {}, handled: {},
        renewHistory: {}, memos: [], namedViews: [], planDates: {}, trash: [] as any[],
    };
    return {
        settings: {
            enabledModules: ["certs"],
            members: [],
            dbRefs: {
                certs: {
                    avId: "av-certs",
                    docId: "doc-certs",
                    notebook: "nb-1",
                    columns: { name: "c-name" },
                },
            },
        },
        runtime,
        loadData: async (name: string) => store.has(name) ? clone(store.get(name)) : null,
        saveData: async (name: string, data: any) => {
            if (name === "hub-runtime.json") {
                if (opts.failRuntimeSave) {
                    events.push("saveRuntime:reject");
                    throw new Error("simulated disk full");
                }
                events.push("saveRuntime");
            }
            store.set(name, clone(data));
        },
    } as any;
}

function setupTransport(events: string[], opts: MockOpts = {}) {
    setTransport(async (endpoint: string, payload: any) => {
        if (endpoint === "/api/av/removeAttributeViewBlocks") {
            events.push("removeRows");
            if (opts.failRemoveRows) return { code: 1, msg: "simulated remove failure", data: null };
            return { code: 0, msg: "", data: null };
        }
        if (endpoint === "/api/block/getBlockKramdown") {
            return { code: 0, msg: "", data: { id: payload.id, kramdown: "# 实体文档\n用户手写正文" } };
        }
        if (endpoint === "/api/attr/getBlockAttrs") {
            return { code: 0, msg: "", data: { "custom-lv-source": "siyuan-home", "custom-lv-entity-id": "row-1" } };
        }
        if (endpoint === "/api/filetree/getHPathByID") {
            return { code: 0, msg: "", data: "/实体文档" };
        }
        if (endpoint === "/api/query/sql") {
            const stmt = String(payload?.stmt ?? "");
            if (/SELECT box FROM blocks WHERE id='doc-entity-1'/i.test(stmt)) {
                return { code: 0, msg: "", data: [{ box: "nb-1" }] };
            }
            if (/SELECT parent_id, path FROM blocks/i.test(stmt)) {
                return { code: 0, msg: "", data: [{ parent_id: "doc-certs", path: "/实体文档.sy" }] };
            }
            return { code: 0, msg: "", data: [] };
        }
        if (endpoint === "/api/filetree/removeDoc") {
            events.push("removeDoc");
            return { code: 0, msg: "", data: null };
        }
        if (endpoint === "/api/notebook/lsNotebooks") {
            return { code: 0, msg: "", data: { notebooks: [] } };
        }
        return { code: 0, msg: "", data: null };
    });
}

const entries = [{
    row: {
        itemID: "row-1",
        cells: {
            "c-name": { type: "block", block: { id: "doc-entity-1", content: "护照" } },
        },
    },
    title: "护照",
}];

describe("topic#150 HM-A-01 回收站 WAL：先持久化快照，后删除", () => {
    it("快照落盘失败 → 拒绝删除，不删行/文档，runtime 不残留影子快照", async () => {
        const events: string[] = [];
        const store = makeStore();
        const opts = { failRuntimeSave: true };
        setupTransport(events, opts);
        const plugin = makePlugin(store, events, opts);

        await expect(snapshotAndDeleteLedgerRows({
            plugin,
            moduleId: "certs",
            ref: plugin.settings.dbRefs.certs,
            entries,
            allowReferenced: true,
        })).rejects.toThrow("simulated disk full");

        expect(events).toEqual(["saveRuntime:reject"]);
        expect(events).not.toContain("removeRows");
        expect(events).not.toContain("removeDoc");
        expect(store.has("hub-runtime.json")).toBe(false);
        expect(plugin.runtime.trash).toEqual([]);
    });

    it("正常路径：先写 runtime 快照，再删 AV 行与托管文档；落盘快照含行/实体文档备份", async () => {
        const events: string[] = [];
        const store = makeStore();
        setupTransport(events);
        const plugin = makePlugin(store, events);

        const res = await snapshotAndDeleteLedgerRows({
            plugin,
            moduleId: "certs",
            ref: plugin.settings.dbRefs.certs,
            entries,
            allowReferenced: true,
        });

        expect(res.deletedCount).toBe(1);
        expect(res.followupErrors).toEqual([]);
        // 关键顺序：snapshot persisted BEFORE removeRows，最后 removeDoc
        expect(events[0]).toBe("saveRuntime");
        const iRow = events.indexOf("removeRows");
        const iDoc = events.indexOf("removeDoc");
        expect(iRow).toBeGreaterThan(0);
        expect(iDoc).toBeGreaterThan(iRow);
        // 删除后仅允许因清理 runtime 行态再次写 runtime，不能早于 removeRows 之外的删除动作
        const runtimeSavesBeforeDelete = events.slice(0, iRow).filter((e) => e === "saveRuntime").length;
        expect(runtimeSavesBeforeDelete).toBe(1);

        const saved = store.get("hub-runtime.json");
        expect(saved.trash).toHaveLength(1);
        expect(saved.trash[0].id).toBe("row-1");
        expect(saved.trash[0].rowSnapshot.itemID).toBe("row-1");
        expect(saved.trash[0].wasBoundDoc).toBe(true);
        expect(saved.trash[0].entityDocBackup?.kramdown).toContain("用户手写正文");
        expect(saved.trash[0].entityDocBackup?.isManagedEntityDoc).toBe(true);
    });

    it("快照已落盘但删 AV 行失败 → 回滚影子快照，原数据/托管文档不动", async () => {
        const events: string[] = [];
        const store = makeStore();
        const opts = { failRemoveRows: true };
        setupTransport(events, opts);
        const plugin = makePlugin(store, events, opts);

        await expect(snapshotAndDeleteLedgerRows({
            plugin,
            moduleId: "certs",
            ref: plugin.settings.dbRefs.certs,
            entries,
            allowReferenced: true,
        })).rejects.toThrow("simulated remove failure");

        expect(events.filter((e) => e === "removeRows")).toHaveLength(1);
        expect(events).not.toContain("removeDoc");
        // 第一次 save 为快照，第二次 save 为回滚
        expect(events.filter((e) => e === "saveRuntime").length).toBeGreaterThanOrEqual(2);
        expect(store.get("hub-runtime.json").trash).toEqual([]);
        expect(plugin.runtime.trash).toEqual([]);
    });
});
