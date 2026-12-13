/**
 * Wave H1a · P0 数据底座止血：
 * 1) keyed single-flight 合并同键并发；
 * 2) ensureColumns 同 AV 并发只建一次「成员」列；
 * 3) 新增前列回读，已存在同名重复列优先复用；
 * 4) provisionModule 同模块并发共享一次建库执行。
 */
import { describe, it, expect, afterEach } from "vitest";
import { setTransport } from "@/core/siyuan";
import { ensureColumns, provisionModule } from "@/core/provisioner";
import { createKeyedSingleFlight } from "@/core/single-flight";
import type { ModuleSchema } from "@/core/schema";
import { defaultSettings } from "@/core/settings";

afterEach(() => setTransport(null));

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function ledgerSchema(): ModuleSchema {
    return {
        columns: [
            { key: "name", type: "text" },
            { key: "member", type: "relation" },
        ],
        capture: ["name"],
    } as unknown as ModuleSchema;
}

describe("H1a 建库单飞与重复列复用", () => {
    it("createKeyedSingleFlight：同键并发共享一次执行与同一结果，结束后可再次执行", async () => {
        const flight = createKeyedSingleFlight();
        let runs = 0;
        const run = async () => {
            runs++;
            await sleep(10);
            return runs;
        };
        const [a, b] = await Promise.all([
            flight("same", run),
            flight("same", run),
        ]);
        expect(runs).toBe(1);
        expect(a).toBe(1);
        expect(b).toBe(1);
        expect(await flight("same", run)).toBe(2);
        expect(runs).toBe(2);
    });

    it("ensureColumns 同 AV 并发补「成员」列只调用一次 addAttributeViewKey", async () => {
        const liveColumns: any[] = [{ id: "k-name", name: "名称", type: "block" }];
        const added: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: { view: { columns: [...liveColumns], rows: [], rowCount: 0 } },
                };
            }
            if (endpoint === "/api/av/addAttributeViewKey") {
                added.push(payload);
                await sleep(20);
                liveColumns.push({ id: payload.keyID, name: payload.keyName, type: payload.keyType });
                return { code: 0, msg: "", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });

        const schema = ledgerSchema();
        const opts = { resolveName: (k: string) => ({ name: "名称", member: "成员" }[k] ?? k), reconcileGhostColumns: true };
        const [first, second] = await Promise.all([
            ensureColumns("av-1", schema, { name: "k-name" }, "certs", opts, "av-members"),
            ensureColumns("av-1", schema, { name: "k-name" }, "certs", opts, "av-members"),
        ]);

        expect(added).toHaveLength(1);
        expect(added[0].keyName).toBe("成员");
        expect(added[0].keyType).toBe("relation");
        expect(added[0].relation).toEqual({ avID: "av-members", isTwoWay: false, backKeyID: "" });
        expect(first.columns.member).toBeTruthy();
        expect(second.columns.member).toBe(first.columns.member);
    });

    it("新增前列回读：发现并发/历史重复的「成员」列时直接复用，不重复新建", async () => {
        let renders = 0;
        const added: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/renderAttributeView") {
                renders++;
                const columns: any[] = [{ id: "k-name", name: "名称", type: "block" }];
                // 第一次 preflight 时还没有成员列；随后模拟另一个入口已建出「成员」列
                if (renders > 1) columns.push({ id: "k-member-existing", name: "成员", type: "relation" });
                return { code: 0, msg: "", data: { view: { columns, rows: [], rowCount: 0 } } };
            }
            if (endpoint === "/api/av/addAttributeViewKey") {
                added.push(payload);
                return { code: 0, msg: "", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });

        const res = await ensureColumns(
            "av-2",
            ledgerSchema(),
            { name: "k-name" },
            "certs",
            { resolveName: (k: string) => ({ name: "名称", member: "成员" }[k] ?? k), reconcileGhostColumns: true },
            "av-members",
        );
        expect(res.columns.member).toBe("k-member-existing");
        expect(added).toHaveLength(0);
    });

    it("provisionModule 同模块并发只做一次文档检查（模块级单飞）", async () => {
        let docChecks = 0;
        const liveColumns = [
            { id: "k-name", name: "名称", type: "block" },
            { id: "k-member", name: "成员", type: "relation" },
        ];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/filetree/getHPathByID") {
                docChecks++;
                await sleep(20);
                return { code: 0, msg: "", data: "/02-小驴管家/台账 · 证件" };
            }
            if (endpoint === "/api/block/getBlockDOM") {
                return {
                    code: 0,
                    msg: "",
                    data: { id: payload.id, dom: `<div data-type="NodeAttributeView" data-av-id="av-doc"></div>` },
                };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { columns: [...liveColumns], rows: [], rowCount: 0 } } };
            }
            return { code: 0, msg: "", data: {} };
        });

        const settings = defaultSettings();
        settings.dbRefs.certs = {
            docId: "doc-1",
            avId: "av-doc",
            avBlockId: "blk-doc",
            notebook: "nb-1",
            columns: { name: "k-name", member: "k-member" },
        };
        const schema = ledgerSchema();
        const opts = { resolveName: (k: string) => ({ name: "名称", member: "成员" }[k] ?? k), reconcileGhostColumns: true };

        const [a, b] = await Promise.all([
            provisionModule(settings, "certs", schema, "证件", opts),
            provisionModule(settings, "certs", schema, "证件", opts),
        ]);
        expect(docChecks).toBe(1);
        expect(a.dbRef.avId).toBe("av-doc");
        expect(b.dbRef.avId).toBe("av-doc");
        expect(settings.dbRefs.certs.columns.member).toBe("k-member");
    });
});
