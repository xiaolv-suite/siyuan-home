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
    it("1. addDetachedRow: 当内核响应直接包含可信 rowID 时，安全确认该行并记录期望身份", async () => {
        const identity: DetachedRowIdentity = { avID: "av-test", desiredItemID: "", before: [], submitted: false };
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                // 可信响应凭据：思源内核在返回中明确提供本次操作分配的 insertAttrViewBlock 操作行 ID
                return { code: 0, msg: "", data: { doOperations: [{ action: "insertAttrViewBlock", id: "kernel-allocated-row-1" }] } };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { rows: [{ id: "old-row" }] } } };
            }
            return { code: 0, msg: "", data: {} };
        });

        const rowID = await addDetachedRow("av-test", "新增证件", { rowIdentity: identity });
        expect(rowID).toBe("kernel-allocated-row-1");
        expect(identity.desiredItemID).toBe("kernel-allocated-row-1");
    });

    it("1b. addDetachedRow 同名并发先可见防线: 两窗口并发录入同名记录，他人同名行先可见且无专属凭据时坚决拒绝冒认并维持 RowIdentityPendingError", async () => {
        const identityA: DetachedRowIdentity = { avID: "av-test", desiredItemID: "", before: [], submitted: false };
        let renderCalls = 0;
        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                // A 窗口发送插入，但响应丢失或返回未知无凭据
                return { code: 0, msg: "", data: null };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                renderCalls++;
                if (renderCalls === 1) {
                    return { code: 0, msg: "", data: { view: { rows: [{ id: "old-row" }] } } };
                }
                // B 窗口录入了同名记录 "阿莫西林胶囊" 且先可见，其分配的 ID 为 row-of-window-B
                return {
                    code: 0, msg: "", data: {
                        view: {
                            rows: [
                                { id: "old-row" },
                                { id: "row-of-window-B", cells: [{ value: { text: { content: "阿莫西林胶囊" } } }] },
                            ],
                        },
                    },
                };
            }
            return { code: 0, msg: "", data: {} };
        });

        // A 窗口即使也是新建同名药品，也绝不能凭借内容同名将 B 的行认领为自己的！
        await expect(addDetachedRow("av-test", "阿莫西林胶囊", { rowIdentity: identityA })).rejects.toBeInstanceOf(RowIdentityPendingError);
        expect(identityA.desiredItemID).not.toBe("row-of-window-B");
    });

    it("1c. executeLedgerRecordSave: 在 addDetachedRow 身份未确认(未知响应/超时)时，严格硬抛异常且零后续 cell 写入", async () => {
        const identity: DetachedRowIdentity = { avID: "av-test", desiredItemID: "", before: [], submitted: false };
        const writeCalls: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                return { code: 0, msg: "", data: null };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { rows: [] } } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                writeCalls.push(payload);
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const plugin = { settings: { dbRefs: { medicine: { avId: "av-test", columns: { name: "c_name", expiry: "c_exp" } } } } };
        await expect(executeLedgerRecordSave({
            plugin: plugin as any,
            active: "medicine",
            ref: { avId: "av-test", columns: { name: "c_name", expiry: "c_exp" } },
            form: { name: "阿莫西林胶囊", expiry: "2026-12-31" },
            supportableCols: [{ key: "name", type: "text" }, { key: "expiry", type: "date" }],
            rowIdentity: identity,
            t: (k) => k,
        })).rejects.toBeInstanceOf(RowIdentityPendingError);

        // 核心铁律断言：在身份未确立时，绝对不得向任何行写入表单单元格！
        expect(writeCalls.length).toBe(0);
    });

    it("1d. writeLedgerRow 共享写入入口防线: transport 抛出网络丢失异常且前置快照无他人行时抛出 RowIdentityPendingError，且 0 次 setCell 写入", async () => {
        const writeCalls: any[] = [];
        let renderCalls = 0;
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                // 真实网络中断/超时异常（捕获进入 recovery 分支）
                throw new TypeError("network response lost");
            }
            if (endpoint === "/api/av/renderAttributeView") {
                renderCalls++;
                // 前置快照：无他人行
                if (renderCalls === 1) {
                    return { code: 0, msg: "", data: { view: { rows: [] } } };
                }
                // 请求丢失后恢复查询才出现他人新建的行
                return { code: 0, msg: "", data: { view: { rows: [{ id: "foreign-row-999" }] } } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                writeCalls.push(payload);
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const { writeLedgerRow } = await import("@/core/ledger-writer");
        await expect(writeLedgerRow({
            moduleId: "medicine",
            target: { avId: "av-test", columns: { name: "c_name", spec: "c_spec" } },
            name: "感冒灵",
            fields: { spec: "10g*9袋" },
        })).rejects.toBeInstanceOf(RowIdentityPendingError);

        // 共享写入入口铁律：在连接丢失且仅有他人行时，绝对不得向他人行调用 setCell！
        expect(writeCalls.length).toBe(0);
    });

    it("1e. writeLedgerRow 负例防线1: 收到 operations 下 updateAttrViewBlock 时坚决拒绝当作行 ID，抛错且 0 次 setCell", async () => {
        const writeCalls: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                return { code: 0, msg: "", data: { operations: [{ action: "updateAttrViewBlock", rowID: "foreign-row-999" }] } };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { rows: [] } } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                writeCalls.push(payload);
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const { writeLedgerRow } = await import("@/core/ledger-writer");
        await expect(writeLedgerRow({
            moduleId: "medicine",
            target: { avId: "av-test", columns: { name: "c_name", spec: "c_spec" } },
            name: "感冒灵",
            fields: { spec: "10g*9袋" },
        })).rejects.toBeInstanceOf(RowIdentityPendingError);

        expect(writeCalls.length).toBe(0);
    });

    it("1f. writeLedgerRow 负例防线2: 收到 doOperations 下非 insert 操作(如 updateAttrViewBlock)时坚决拒绝，抛错且 0 次 setCell", async () => {
        const writeCalls: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                return { code: 0, msg: "", data: { doOperations: [{ action: "updateAttrViewBlock", rowID: "foreign-row-999" }] } };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { rows: [] } } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                writeCalls.push(payload);
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const { writeLedgerRow } = await import("@/core/ledger-writer");
        await expect(writeLedgerRow({
            moduleId: "medicine",
            target: { avId: "av-test", columns: { name: "c_name", spec: "c_spec" } },
            name: "感冒灵",
            fields: { spec: "10g*9袋" },
        })).rejects.toBeInstanceOf(RowIdentityPendingError);

        expect(writeCalls.length).toBe(0);
    });

    it("1g. writeLedgerRow 负例防线3: 收到无类型顶层字符串数组时坚决拒绝采纳，抛错且 0 次 setCell", async () => {
        const writeCalls: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                return { code: 0, msg: "", data: ["foreign-row-999"] };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { rows: [] } } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                writeCalls.push(payload);
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const { writeLedgerRow } = await import("@/core/ledger-writer");
        await expect(writeLedgerRow({
            moduleId: "medicine",
            target: { avId: "av-test", columns: { name: "c_name", spec: "c_spec" } },
            name: "感冒灵",
            fields: { spec: "10g*9袋" },
        })).rejects.toBeInstanceOf(RowIdentityPendingError);

        expect(writeCalls.length).toBe(0);
    });

    it("1h. writeLedgerRow 负例防线4: 收到 operations 下缺失 action 的 rowID 时坚决拒绝，抛错且 0 次 setCell", async () => {
        const writeCalls: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                return { code: 0, msg: "", data: { operations: [{ rowID: "foreign-row-999" }] } };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { rows: [] } } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                writeCalls.push(payload);
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const { writeLedgerRow } = await import("@/core/ledger-writer");
        await expect(writeLedgerRow({
            moduleId: "medicine",
            target: { avId: "av-test", columns: { name: "c_name", spec: "c_spec" } },
            name: "感冒灵",
            fields: { spec: "10g*9袋" },
        })).rejects.toBeInstanceOf(RowIdentityPendingError);

        expect(writeCalls.length).toBe(0);
    });

    it("1i. writeLedgerRow 负例防线5: 收到 operations 下 action='' 的 itemID 时坚决拒绝，抛错且 0 次 setCell", async () => {
        const writeCalls: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                return { code: 0, msg: "", data: { operations: [{ action: "", itemID: "foreign-row-999" }] } };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { rows: [] } } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                writeCalls.push(payload);
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const { writeLedgerRow } = await import("@/core/ledger-writer");
        await expect(writeLedgerRow({
            moduleId: "medicine",
            target: { avId: "av-test", columns: { name: "c_name", spec: "c_spec" } },
            name: "感冒灵",
            fields: { spec: "10g*9袋" },
        })).rejects.toBeInstanceOf(RowIdentityPendingError);

        expect(writeCalls.length).toBe(0);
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
