import { describe, it, expect, vi, afterEach } from "vitest";
import { addDetachedRow, RowIdentityPendingError, setTransport, type DetachedRowIdentity } from "@/core/siyuan";
import { executeLedgerRecordSave } from "@/core/ledger-record-saver";
import { SQLQueryCoalescer } from "@/core/sql-coalescer";
import { ensureColumns } from "@/core/provision-common";

afterEach(() => {
    setTransport(null);
    vi.restoreAllMocks();
});

describe("台账全链路新建与录入真实生产路径回归测试", () => {
    it("1. addDetachedRow: 当内核响应无 rowID 仅返回 null/空时，通过唯一 content 强关联成功确认新增行", async () => {
        const identity: DetachedRowIdentity = { avID: "av-test", desiredItemID: "", before: [], submitted: false };
        let renderCalls = 0;
        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                // 真实思源内核在添加 detached 行时通常返回 data: null
                return { code: 0, msg: "", data: null };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                renderCalls++;
                // 第一次加行前：只有旧行 old-row
                if (renderCalls === 1) {
                    return { code: 0, msg: "", data: { view: { rows: [{ id: "old-row", cells: [{ value: { text: { content: "旧记录" } } }] }] } } };
                }
                // 第二次轮询加行后：内核异步写入成功，出现新增行 kernel-allocated-row-1，且包含 content 强关联
                return {
                    code: 0, msg: "", data: {
                        view: {
                            rows: [
                                { id: "old-row", cells: [{ value: { text: { content: "旧记录" } } }] },
                                { id: "kernel-allocated-row-1", cells: [{ value: { text: { content: "新增证件" } } }] },
                            ],
                        },
                    },
                };
            }
            return { code: 0, msg: "", data: {} };
        });

        const rowID = await addDetachedRow("av-test", "新增证件", { rowIdentity: identity });
        expect(rowID).toBe("kernel-allocated-row-1");
        expect(identity.desiredItemID).toBe("kernel-allocated-row-1");
    });

    it("1b. addDetachedRow 并发交错防线: 若轮询到的唯一新增行为其他并发窗口创建的不同内容行，坚决拒绝采纳并维持 RowIdentityPendingError", async () => {
        const identity: DetachedRowIdentity = { avID: "av-test", desiredItemID: "", before: [], submitted: false };
        let renderCalls = 0;
        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                return { code: 0, msg: "", data: null };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                renderCalls++;
                if (renderCalls === 1) {
                    return { code: 0, msg: "", data: { view: { rows: [{ id: "old-row" }] } } };
                }
                // 另一个窗口并发插入了 "其他窗口的记录"，本次插入由于异步尚未就绪
                return {
                    code: 0, msg: "", data: {
                        view: {
                            rows: [
                                { id: "old-row" },
                                { id: "foreign-window-row", cells: [{ value: { text: { content: "其他窗口的记录" } } }] },
                            ],
                        },
                    },
                };
            }
            return { code: 0, msg: "", data: {} };
        });

        // 期待坚决拒绝冒认他人行，抛出 RowIdentityPendingError 保护数据完整性
        await expect(addDetachedRow("av-test", "我的重要护照", { rowIdentity: identity })).rejects.toBeInstanceOf(RowIdentityPendingError);
        // identity.desiredItemID 绝不可被篡改为 foreign-window-row
        expect(identity.desiredItemID).not.toBe("foreign-window-row");
    });

    it("2. executeLedgerRecordSave: 空成员选择时（[] 或空）不应将家庭成员列标记为 failedFields 导致录入失败", async () => {
        const identity: DetachedRowIdentity = { avID: "av-certs", desiredItemID: "", before: [], submitted: false };
        const writes: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                return { code: 0, msg: "", data: { rowID: "row-1" } };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { rows: [] } } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                writes.push(payload);
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const mockPlugin = {
            settings: {
                dbRefs: {
                    certs: {
                        avId: "av-certs",
                        columns: {
                            name: "col_name",
                            member: "col_member",
                            expiry: "col_expiry",
                        },
                    },
                },
                members: [{ id: "mem-1", avItemId: "mem-1", name: "本人" }],
            },
        };

        const result = await executeLedgerRecordSave({
            plugin: mockPlugin,
            active: "certs",
            ref: { avId: "av-certs", columns: { name: "col_name", member: "col_member", expiry: "col_expiry" } },
            form: {
                name: "居民身份证",
                member: [], // 用户未选择成员，传空数组
                expiry: "2036-10-01",
            },
            supportableCols: [
                { key: "name", type: "text" },
                { key: "member", type: "relation" },
                { key: "expiry", type: "date" },
            ],
            rowIdentity: identity,
            t: (k) => k,
        });

        expect(result.success).toBe(true);
        expect(result.failedFields).toEqual([]);
        expect(result.itemID).toBe("row-1");
        // name 和 expiry 应写入，空 member 不应报错
        expect(writes.some((w) => w.keyID === "col_name")).toBe(true);
        expect(writes.some((w) => w.keyID === "col_expiry")).toBe(true);
    });

    it("3. SQLQueryCoalescer: 未命中或新建文档时不得将空结果持久缓存 5 秒导致刚建台账识别失败", async () => {
        let queryCount = 0;
        let returnBox = false;

        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            queryCount++;
            if (returnBox) {
                return [{ id: "new-doc-id", box: "target-box-id" }] as T[];
            }
            return [] as T[];
        });

        const coalescer = new SQLQueryCoalescer({ sqlExecutor: mockExecutor });

        // 第一次查询：文档尚未被 SQLite 索引，返回 ""
        const first = await coalescer.queryDocBox("new-doc-id");
        expect(first).toBe("");

        // 内核创建/索引就绪
        returnBox = true;

        // 第二次查询：由于第一次未命中（空结果），不应被 5 秒负缓存毒化，再次查询应能命中并返回真实 box
        const second = await coalescer.queryDocBox("new-doc-id");
        expect(second).toBe("target-box-id");
    });

    it("3b. SQLQueryCoalescer: checkBlockExists 未命中时不得缓存 false，且 invalidate 方法能立即驱逐单项缓存", async () => {
        let returnExists = false;
        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            if (returnExists) return [{ id: "new-block-id" }] as T[];
            return [] as T[];
        });

        const coalescer = new SQLQueryCoalescer({ sqlExecutor: mockExecutor });

        const first = await coalescer.checkBlockExists("new-block-id");
        expect(first).toBe(false);

        // 块已插入
        returnExists = true;
        const second = await coalescer.checkBlockExists("new-block-id");
        expect(second).toBe(true);

        // 测试 invalidate 手动驱逐
        coalescer.invalidate("new-block-id");
        const third = await coalescer.checkBlockExists("new-block-id");
        expect(third).toBe(true);
    });

    it("3c. SQLQueryCoalescer 代际 epoch 保护: 在途异步查询期间发生 invalidate，在途结果不得回写缓存", async () => {
        let resolveInFlightQuery: (val: any) => void;
        const inFlightPromise = new Promise<any>((resolve) => {
            resolveInFlightQuery = resolve;
        });

        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            return inFlightPromise as Promise<T[]>;
        });

        const coalescer = new SQLQueryCoalescer({ sqlExecutor: mockExecutor });

        // 启动在途查询
        const queryPromise = coalescer.queryDocBox("stale-doc-id");

        // 等待微任务 flush 启动进入真实在途异步阶段
        await Promise.resolve();

        // 在在途查询尚未完成时，外部执行了 invalidate（如删除或更新文档）
        coalescer.invalidate("stale-doc-id");

        // 在途查询此时返回（携带了旧的 box-stale 数据）
        resolveInFlightQuery!([{ id: "stale-doc-id", box: "box-stale" }]);
        await queryPromise;

        // 再次修改返回值为最新 box-fresh
        mockExecutor.mockResolvedValueOnce([{ id: "stale-doc-id", box: "box-fresh" }]);

        // 验证：由于在途查询被 epoch 拦截，stale 数据没有被回写进缓存，新查询应穿透并返回最新值
        const fresh = await coalescer.queryDocBox("stale-doc-id");
        expect(fresh).toBe("box-fresh");
    });

    it("4. ensureColumns: 当原生 AttributeView 的主属性列未命名或名称为特殊别名但 type 为 block 时，应正确映射 name 列", async () => {
        const schema = {
            columns: [
                { key: "name", type: "text" },
                { key: "expiry", type: "date" },
            ],
        };

        let addColCalls: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/renderAttributeView") {
                // 原生新建的 AV 块，主属性列名为 "" 或未在默认别名中，但 type 为 "block"
                return {
                    code: 0, msg: "", data: {
                        view: {
                            columns: [
                                { id: "primary-block-col-id", name: "", type: "block" },
                            ],
                            rows: [],
                        },
                    },
                };
            }
            if (endpoint === "/api/av/addAttributeViewKey") {
                addColCalls.push(payload);
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const { columns, error } = await ensureColumns(
            "av-fresh",
            schema as any,
            undefined,
            "certs",
            { resolveName: (k) => k },
        );

        expect(error).toBeUndefined();
        // name 列应直接复用 primary-block-col-id，绝不应重复创建多余的文本列
        expect(columns["name"]).toBe("primary-block-col-id");
        // addAttributeViewKey 只为 expiry 调用，不应为 name 重复调用
        expect(addColCalls.some((c) => c.keyName === "name")).toBe(false);
    });

    it("5. healColumnMapping: 自愈时应正确识别 type === 'block' 为 name 列", async () => {
        const { healColumnMapping } = await import("@/core/provision-adoption");
        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0, msg: "", data: {
                        view: {
                            columns: [
                                { id: "healed-primary-col", name: "", type: "block" },
                            ],
                            rows: [],
                        },
                    },
                };
            }
            return { code: 0, msg: "", data: {} };
        });

        const plugin = {
            settings: {
                dbRefs: {
                    certs: { avId: "av-heal", columns: {} },
                },
            },
            schemaCatalog: {
                certs: { columns: [{ key: "name", type: "text" }] },
            },
            saveData: vi.fn(),
        };

        const healed = await healColumnMapping(plugin, "certs", "name");
        expect(healed).toBe("healed-primary-col");
    });
});
