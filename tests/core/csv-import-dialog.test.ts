import { describe, it, expect, vi, afterEach } from "vitest";
import {
    csvFieldLabel,
    executeCsvPlannedRows,
    extractBillHashTag,
    openCsvImportDialog,
    csvImportRetryRows,
    csvImportReceiptNeedsReview,
    csvImportWarningLines,
    formatCsvImportReceipt,
} from "@/core/csv-import-dialog";
import { planBillCsvImport } from "@/core/bill-csv";
import { setTransport } from "@/core/siyuan";
import { assertStudyWriteAllowed, StudyWriteBlockedError } from "@/core/study/study-write-guard";

describe("csv-import-dialog (CSV批量导入向导弹窗)", () => {
    afterEach(() => {
        setTransport(null);
    });

    it("csvFieldLabel 优先 schema labelKey（成绩 grade = 等级（量表），不是年级）", () => {
        const t = (k: string) => ({
            "field.score_grade": "等级（量表）",
            "field.grade": "年级",
            "field.grade_level": "等级",
        } as Record<string, string>)[k] ?? k;
        expect(csvFieldLabel(t, [{ key: "grade", labelKey: "field.score_grade" }], "grade")).toBe("等级（量表）");
        expect(csvFieldLabel(t, [{ key: "grade" }], "grade")).toBe("年级");
        expect(csvFieldLabel(t, [{ key: "grade", labelKey: "field.missing" }], "grade")).toBe("年级");
        expect(csvFieldLabel(t, [{ key: "grade", labelKey: "field.missing" }], "unknown_key")).toBe("unknown_key");
    });

    it("openCsvImportDialog 安全容错调用", () => {
        expect(() => {
            openCsvImportDialog({
                active: "certs",
                ref: { avId: "av-1", columns: { name: "name" } },
                schemaCols: [{ key: "name", name: "名称", type: "text" }],
                t: (k) => k,
                DialogCls: class {} as any,
                showMessageFn: vi.fn(),
            });
        }).not.toThrow();
    });

    it("负向回归：同日两笔同名消费（两杯「瑞幸咖啡」）按 [bill:#hash] 去重不拿 r.name 误杀丢单", async () => {
        const storedRows: any[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: [
                                { id: "col-name", type: "block" },
                                { id: "col-note", type: "text" },
                                { id: "col-amount", type: "number" },
                                { id: "col-date", type: "date" },
                                { id: "col-cat", type: "select" },
                                { id: "col-ch", type: "text" },
                            ],
                            rows: storedRows,
                            rowCount: storedRows.length,
                        },
                    },
                };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                for (const cells of payload.blocksValues) {
                    const pk = cells.find((c: any) => c.keyID === "col-name");
                    storedRows.push({
                        id: pk.itemID,
                        cells: cells.map((c: any) => ({ value: c })),
                    });
                }
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });

        const sameDayLuckinCsv = [
            "微信支付账单明细,,,,,,,,,",
            "交易时间,交易类型,交易对方,商品,收/支,金额(元),支付方式,当前状态,交易单号,商户单号,备注",
            "2026-11-29 08:45:10,商户消费,瑞幸咖啡,生椰拿铁,支出,¥19.90,零钱,支付成功,WX-AM,M-AM,/",
            "2026-11-29 14:20:35,商户消费,瑞幸咖啡,生椰拿铁,支出,¥19.90,零钱,支付成功,WX-PM,M-PM,/",
        ].join("\n");

        const plan1 = planBillCsvImport(sameDayLuckinCsv, [], { targetModule: "shopping" })!;
        expect(plan1.rows).toHaveLength(2);
        expect(plan1.rows[0].name).toBe(plan1.rows[1].name);
        expect(extractBillHashTag(plan1.rows[0])).not.toBe(extractBillHashTag(plan1.rows[1]));

        const ref = {
            avId: "av-shopping",
            columns: {
                name: "col-name",
                note: "col-note",
                amount: "col-amount",
                date: "col-date",
                category: "col-cat",
                channel: "col-ch",
            },
        };
        const res1 = await executeCsvPlannedRows({
            active: "shopping",
            ref,
            schemaCols: [
                { key: "name", type: "text" },
                { key: "note", type: "text" },
                { key: "amount", type: "number" },
                { key: "date", type: "date" },
                { key: "category", type: "select" },
                { key: "channel", type: "text" },
            ],
            t: (k) => k,
            plannedRows: plan1.rows,
        });
        expect(res1.ok).toBe(2);
        expect(storedRows).toHaveLength(2);

        // 即使跳过 planBillCsvImport 预过滤、直接对同一批 plannedRows 再执行一次幂等写入，也应基于 [bill:#hash] 全部识别为已存在而不重复入库
        const resDup = await executeCsvPlannedRows({
            active: "shopping",
            ref,
            schemaCols: [],
            t: (k) => k,
            plannedRows: plan1.rows,
        });
        expect(resDup.ok).toBe(0);
        expect(storedRows).toHaveLength(2);

        // 负向验证：第二份导出里包含同日同价的第三杯（18:05），existingRefs 带前两笔的 [bill:#hash] 时绝不能因同日期同金额同名而被误杀
        const eveningCsv = [
            "微信支付账单明细,,,,,,,,,",
            "交易时间,交易类型,交易对方,商品,收/支,金额(元),支付方式,当前状态,交易单号,商户单号,备注",
            "2026-11-29 18:05:00,商户消费,瑞幸咖啡,生椰拿铁,支出,¥19.90,零钱,支付成功,WX-EVE,M-EVE,/",
        ].join("\n");
        const existingRefs = plan1.rows.map((r) => ({
            name: r.name,
            amount: 19.9,
            date: "2026-11-29",
            note: r.entry.note,
        }));
        const plan2 = planBillCsvImport(eveningCsv, existingRefs, { targetModule: "shopping" })!;
        expect(plan2.rows).toHaveLength(1);
        const res2 = await executeCsvPlannedRows({
            active: "shopping",
            ref,
            schemaCols: [],
            t: (k) => k,
            plannedRows: plan2.rows,
        });
        expect(res2.ok).toBe(1);
        expect(storedRows).toHaveLength(3);
    });

    it("负向：分批写入网络失败记 pending（可能已落盘），绝不冒充 failed 自动重试", async () => {
        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                throw new TypeError("Failed to fetch");
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { columns: [], rows: [], rowCount: 0 } } };
            }
            return { code: 0, msg: "", data: {} };
        });
        const res = await executeCsvPlannedRows({
            active: "shopping",
            ref: { avId: "av-shopping", columns: { name: "col-name" } },
            schemaCols: [{ key: "name", type: "text" }],
            t: (k) => k,
            plannedRows: [
                { name: "牛奶", cells: [] },
                { name: "面包", cells: [] },
            ] as any,
        });
        expect(res.ok).toBe(0);
        expect(res.failed).toEqual([]);
        expect(res.pending).toEqual([1, 2]);
    });

    it("正向：idempotency 分支按 x_ext_id 跳过已存在行（学业长表）", async () => {
        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: [],
                            rows: [{
                                id: "row-1",
                                cells: [{ value: { keyID: "col-x", type: "text", text: { content: "score:v1:abc" } } }],
                            }],
                            rowCount: 1,
                        },
                    },
                };
            }
            return { code: 0, msg: "", data: {} };
        });
        const result = await executeCsvPlannedRows({
            active: "study-scores",
            ref: { avId: "av-scores", columns: { name: "col-name", x_ext_id: "col-x" } },
            schemaCols: [{ key: "name", type: "text" }, { key: "x_ext_id", type: "text" }],
            t: (k) => k,
            plannedRows: [{
                name: "2026-11-10 · 期中 · 数学",
                cells: [{ key: "x_ext_id", type: "text", value: "score:v1:abc" }],
            }],
            idempotency: {
                extKeyID: "col-x",
                getExternalKey: (row) => String(row.cells.find((cell) => cell.key === "x_ext_id")?.value ?? ""),
            },
            studyGuardFn: async () => ({}) as any,
        });
        expect(result.ok).toBe(0);
        expect(result.skippedExisting).toBe(1);
        expect(result.failed).toEqual([]);
    });

    it("学业 CSV：写守卫在 heal/写入前 fail-closed，只读/加密 0 写", async () => {
        const append = vi.fn();
        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") append();
            return { code: 0, msg: "", data: {} };
        });
        const rows = [{ name: "行1", cells: [{ key: "member", type: "relation", value: "row-a" }] }];
        const base = {
            active: "study-scores",
            ref: { avId: "av-scores", columns: { name: "col-name" } },
            schemaCols: [{ key: "name", type: "text" }],
            plugin: {},
            t: (k: string) => k,
            plannedRows: rows,
        };
        await expect(executeCsvPlannedRows({
            ...base,
            studyGuardFn: (opts) => assertStudyWriteAllowed({ ...opts, deps: { isReadOnly: () => true } }),
        })).rejects.toThrow("只读");
        await expect(executeCsvPlannedRows({
            ...base,
            studyGuardFn: async () => {
                throw new StudyWriteBlockedError("encrypted", "「学业档案」位于加密笔记本。");
            },
        })).rejects.toThrow("加密");
        expect(append).not.toHaveBeenCalled();
    });

    it("学业 CSV 幂等多批：第 1 批成功计 ok，第 2 批失败只标后续并只重试 failed", async () => {
        const storedRows: any[] = [];
        let appendCalls = 0;
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: [{ id: "col-name", type: "block" }, { id: "col-x", type: "text" }],
                            rows: storedRows,
                            rowCount: storedRows.length,
                        },
                    },
                };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                appendCalls++;
                if (appendCalls === 2) throw new Error("kernel rejected batch 2");
                for (const cells of payload.blocksValues) {
                    const pk = cells.find((cell: any) => cell.keyID === "col-name");
                    storedRows.push({ id: pk.itemID, cells: cells.map((cell: any) => ({ value: cell })) });
                }
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });
        const rows = Array.from({ length: 45 }, (_, index) => ({
            name: `行${index + 1}`,
            cells: [{ key: "x_ext_id", type: "text", value: `score:v1:${index + 1}` }],
        }));
        const result = await executeCsvPlannedRows({
            active: "study-scores",
            ref: { avId: "av-scores", columns: { name: "col-name", x_ext_id: "col-x" } },
            schemaCols: [{ key: "name", type: "text" }, { key: "x_ext_id", type: "text" }],
            plugin: {},
            t: (k: string) => k,
            plannedRows: rows,
            idempotency: {
                extKeyID: "col-x",
                getExternalKey: (row) => String(row.cells[0]?.value ?? ""),
            },
            studyGuardFn: async () => ({}) as any,
        });
        expect(result.ok).toBe(20);
        expect(result.skippedExisting).toBe(0);
        expect(result.failed).toEqual(Array.from({ length: 25 }, (_, index) => 21 + index));
        expect(result.pending).toEqual([]);
        const retry = csvImportRetryRows(rows, result);
        expect(retry.rowNumbers).toEqual(Array.from({ length: 25 }, (_, index) => 21 + index));
        expect(retry.rows).toHaveLength(25);
    });

    it("学业 CSV 幂等多批：第 2 批未知记 pending，未发第 3 批记 failed", async () => {
        let appendCalls = 0;
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: { view: { columns: [{ id: "col-name", type: "block" }], rows: [], rowCount: 0 } },
                };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                appendCalls++;
                if (appendCalls === 2) throw new TypeError("Failed to fetch");
                return { code: 0, msg: "", data: {} };
            }
            return { code: 0, msg: "", data: {} };
        });
        const rows = Array.from({ length: 45 }, (_, index) => ({
            name: `行${index + 1}`,
            cells: [{ key: "x_ext_id", type: "text", value: `score:v1:${index + 1}` }],
        }));
        const result = await executeCsvPlannedRows({
            active: "study-scores",
            ref: { avId: "av-scores", columns: { name: "col-name", x_ext_id: "col-x" } },
            schemaCols: [{ key: "name", type: "text" }, { key: "x_ext_id", type: "text" }],
            plugin: {},
            t: (k: string) => k,
            plannedRows: rows,
            idempotency: { extKeyID: "col-x", getExternalKey: (row) => String(row.cells[0]?.value ?? "") },
            studyGuardFn: async () => ({}) as any,
        });
        expect(result.ok).toBe(20);
        expect(result.pending).toEqual(Array.from({ length: 20 }, (_, index) => 21 + index));
        expect(result.failed).toEqual(Array.from({ length: 5 }, (_, index) => 41 + index));
        expect(csvImportRetryRows(rows, result).rowNumbers).toEqual([41, 42, 43, 44, 45]);
    });

    it("学业 CSV：台账读取不完整时 fail-closed，0 写", async () => {
        let appendCalls = 0;
        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: { view: { columns: [{ id: "col-name", type: "block" }], rows: [], rowCount: 5 } },
                };
            }
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") appendCalls++;
            return { code: 0, msg: "", data: {} };
        });
        const result = await executeCsvPlannedRows({
            active: "study-scores",
            ref: { avId: "av-scores", columns: { name: "col-name", x_ext_id: "col-x" } },
            schemaCols: [{ key: "name", type: "text" }, { key: "x_ext_id", type: "text" }],
            plugin: {},
            t: (k: string) => k,
            plannedRows: [{
                name: "行1",
                cells: [{ key: "x_ext_id", type: "text", value: "score:v1:1" }],
            }],
            idempotency: { extKeyID: "col-x", getExternalKey: (row) => String(row.cells[0]?.value ?? "") },
            studyGuardFn: async () => ({}) as any,
        });
        expect(result.ok).toBe(0);
        expect(result.failed).toEqual([1]);
        expect(appendCalls).toBe(0);
    });

    it("正向：五态回执完整展示 ok / partial / pending / failed / skippedExisting", () => {
        const t = (k: string) => k;
        const msg = formatCsvImportReceipt({
            ok: 3,
            partial: [2],
            pending: [5],
            failed: [4, 6],
            skippedExisting: 1,
        }, t);
        expect(msg).toContain("ledger.importDone");
        expect(msg).toContain("ledger.importPartial");
        expect(msg).toContain("ledger.importPending");
        expect(msg).toContain("ledger.importRowFail");
        expect(csvImportReceiptNeedsReview({ ok: 3, partial: [], pending: [], failed: [], skippedExisting: 1 })).toBe(false);
        expect(csvImportWarningLines([
            { name: "a", cells: [], warnings: [{ key: "grade_level", message: "允许值：A、B" }] },
            { name: "b", cells: [], warnings: [{ key: "full_score", message: "满分缺省按 100 导入" }] },
            { name: "c", cells: [], warnings: [{ key: "grade_level", message: "允许值：A、B" }] },
        ])).toEqual(["允许值：A、B", "满分缺省按 100 导入"]);
    });

    it("负向：只重试确认未创建的 failed 行，partial / pending 绝不自动重试", () => {
        const rows = [{ id: "r1" }, { id: "r2" }, { id: "r3" }];
        const retry = csvImportRetryRows(rows, {
            ok: 1,
            partial: [2],
            pending: [3],
            failed: [1],
            skippedExisting: 0,
        });
        expect(retry.rows).toEqual([{ id: "r1" }]);
        expect(retry.rowNumbers).toEqual([1]);

        // 重试批次仍用原始行号回执，第二次失败不会漂移成批次内序号
        const retryAgain = csvImportRetryRows([{ id: "r2" }], {
            ok: 0,
            partial: [],
            pending: [],
            failed: [2],
            skippedExisting: 0,
        }, [2]);
        expect(retryAgain.rows).toEqual([{ id: "r2" }]);
        expect(retryAgain.rowNumbers).toEqual([2]);
    });

    /** 非账单 CSV 分批写入的最小夹具：45 行 = 20 + 20 + 5，恰好三批。 */
    const makeRows = (count: number) =>
        Array.from({ length: count }, (_, i) => ({ name: `行${i + 1}`, cells: [] })) as any[];
    const batchOptions = {
        active: "shopping",
        ref: { avId: "av-shopping", columns: { name: "col-name" } },
        schemaCols: [{ key: "name", type: "text" }],
        t: (k: string) => k,
    };
    const rowNamesOf = (payload: any): string[] =>
        (payload.blocksValues as any[][]).map((cells) => {
            const pk = cells.find((c: any) => c.type === "block");
            return String(pk?.block?.content ?? "");
        });

    it("负向回归：非账单 CSV 第 2 批失败，后续未发分片全部记 failed 并进重试队列；重试只补失败行", async () => {
        const rows = makeRows(45);
        const written: string[] = [];
        let appendCalls = 0;
        const installSuccess = () => {
            setTransport(async (endpoint, payload: any) => {
                if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                    appendCalls++;
                    written.push(...rowNamesOf(payload));
                }
                return { code: 0, msg: "", data: {} };
            });
        };
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                appendCalls++;
                // 第 2 批确定失败（非网络未知结果）：必须记 failed，不能谎报成功
                if (appendCalls === 2) throw new Error("kernel rejected batch 2");
                written.push(...rowNamesOf(payload));
            }
            return { code: 0, msg: "", data: {} };
        });

        const res = await executeCsvPlannedRows({ ...batchOptions, plannedRows: rows });
        expect(res.ok).toBe(20);
        expect(res.failed).toEqual(Array.from({ length: 25 }, (_, i) => 21 + i));
        expect(res.pending).toEqual([]);
        expect(res.partial).toEqual([]);
        expect(appendCalls).toBe(2); // 第 3 批未再发出请求
        expect(written).toHaveLength(20);

        const retry = csvImportRetryRows(rows, res);
        expect(retry.rowNumbers).toEqual(Array.from({ length: 25 }, (_, i) => 21 + i));
        expect(retry.rows.map((r: any) => r.name)).toEqual(rows.slice(20).map((r: any) => r.name));

        // 重试：只重发失败/未发分片，已成功的 1-20 行绝不重复写入
        installSuccess();
        const res2 = await executeCsvPlannedRows({
            ...batchOptions,
            plannedRows: retry.rows,
            rowNumbers: retry.rowNumbers,
        });
        expect(res2.ok).toBe(25);
        expect(res2.failed).toEqual([]);
        expect(res2.pending).toEqual([]);
        expect(written).toHaveLength(45);
        expect(new Set(written).size).toBe(45);
    });

    it("负向：第 2 批写结果未知记 pending 不自动重试，仅未发送分片记 failed 进重试队列", async () => {
        const rows = makeRows(45);
        let appendCalls = 0;
        setTransport(async (endpoint) => {
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                appendCalls++;
                if (appendCalls === 2) throw new TypeError("Failed to fetch");
            }
            return { code: 0, msg: "", data: {} };
        });

        const res = await executeCsvPlannedRows({ ...batchOptions, plannedRows: rows });
        expect(res.ok).toBe(20);
        // 第 2 批可能已落盘 → pending；第 3 批确认没发出 → failed
        expect(res.pending).toEqual(Array.from({ length: 20 }, (_, i) => 21 + i));
        expect(res.failed).toEqual([41, 42, 43, 44, 45]);
        expect(res.ok + res.pending.length + res.failed.length).toBe(45);

        const retry = csvImportRetryRows(rows, res);
        expect(retry.rowNumbers).toEqual([41, 42, 43, 44, 45]);
    });

    it("正向：分批全部成功时五态计数与重试队列保持原行为", async () => {
        const rows = makeRows(45);
        const written: string[] = [];
        let appendCalls = 0;
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                appendCalls++;
                written.push(...rowNamesOf(payload));
            }
            return { code: 0, msg: "", data: {} };
        });

        const res = await executeCsvPlannedRows({ ...batchOptions, plannedRows: rows });
        expect(appendCalls).toBe(3);
        expect(res).toEqual({ ok: 45, failed: [], partial: [], pending: [], skippedExisting: 0 });
        expect(csvImportRetryRows(rows, res).rows).toEqual([]);
        expect(csvImportReceiptNeedsReview(res)).toBe(false);
        expect(written).toHaveLength(45);
    });

    it("正向：逐行回退路径重试子集时幂等键仍指向原始 CSV 行号", async () => {
        const rows = makeRows(7);
        const keys: string[] = [];
        setTransport(async (endpoint, _payload, options) => {
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                if (options?.idempotencyKey) keys.push(options.idempotencyKey);
                throw new Error("definite failure");
            }
            return { code: 0, msg: "", data: { view: { columns: [], rows: [], rowCount: 0 } } };
        });
        const fallbackOptions = {
            active: "shopping",
            ref: { avId: "av-shopping", columns: {} }, // 无 name 列映射 → 逐行回退路径
            schemaCols: [],
            t: (k: string) => k,
            importOperationKey: "ledger-import:shopping:file.csv:1:1",
        };

        const first = await executeCsvPlannedRows({ ...fallbackOptions, plannedRows: rows });
        expect(first.failed).toEqual([1, 2, 3, 4, 5, 6, 7]);
        expect(keys).toEqual(rows.map((_, index) => `ledger-import:shopping:file.csv:1:1:row:${index + 1}`));

        // 重试子集只有 1 行（批次内索引 0），键仍必须是原始第 7 行，不能漂移成 row:0 去撞别行缓存
        keys.length = 0;
        const retry = await executeCsvPlannedRows({
            ...fallbackOptions,
            plannedRows: [rows[6]],
            rowNumbers: [7],
        });
        expect(retry.failed).toEqual([7]);
        expect(keys).toEqual(["ledger-import:shopping:file.csv:1:1:row:7"]);
    });
});
