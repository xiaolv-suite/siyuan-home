import { describe, it, expect, vi, afterEach } from "vitest";
import {
    executeCsvPlannedRows,
    extractBillHashTag,
    openCsvImportDialog,
} from "@/core/csv-import-dialog";
import { planBillCsvImport } from "@/core/bill-csv";
import { setTransport } from "@/core/siyuan";

describe("csv-import-dialog (CSV批量导入向导弹窗)", () => {
    afterEach(() => {
        setTransport(null);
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
});
