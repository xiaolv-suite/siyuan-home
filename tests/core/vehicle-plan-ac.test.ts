import { describe, it, expect, vi, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import { VEHICLES_SCHEMA } from "@/core/schema";
import { setTransport } from "@/core/siyuan";
import {
    computeVehicleAvSummaryPatch,
    ensureVehicleSummaryColumns,
    syncVehicleSummaryToAv,
} from "@/core/vehicle-summary-sync";
import { saveQuickFuelingRecord, saveQuickSnippetRecord } from "@/core/quick-event-saver";
import { buildVehicleDiarySqlSectionMarkdown, syncModuleDocSection } from "@/core/doc-sync";

const ROOT = path.resolve(__dirname, "../..");

describe("老板 msg#3880：汽车台账与快速记录方案 A + 方案 C 联动", () => {
    afterEach(() => {
        setTransport(undefined);
        vi.restoreAllMocks();
    });

    it("方案 A1-Schema & 计算：VEHICLES_SCHEMA 含 4 个汇总列且 computeVehicleAvSummaryPatch 正确聚合", () => {
        const keys = new Set(VEHICLES_SCHEMA.columns.map((c) => c.key));
        expect([...keys]).toEqual(expect.arrayContaining([
            "last_fuel_date",
            "total_fuel_cost",
            "yearly_fuel_cost",
            "avg_consumption",
        ]));

        const patch = computeVehicleAvSummaryPatch(
            [
                { kind: "fuel", date: "2025-12-10", odometer: 10000, quantity: 40, totalCost: 320, full: true },
                { kind: "fuel", date: "2026-01-15", odometer: 10500, quantity: 40, totalCost: 330.5, full: true },
                { kind: "fuel", date: "2026-02-20", odometer: 11000, quantity: 35, totalCost: 290.25, full: true },
            ],
            [
                { kind: "charging", date: "2026-03-01", odometer: 11200, quantity: 20, totalCost: 24.5, full: true },
            ],
            [],
            { currentYear: 2026, energyType: "hybrid" },
        );
        expect(patch.lastFuelDate).toBe("2026-03-01");
        expect(patch.totalFuelCost).toBe(965.25);
        expect(patch.yearlyFuelCost).toBe(645.25);
        // (40 + 35) / (11000 - 10000) * 100 = 7.5 L/100km
        expect(patch.avgConsumption).toBe(7.5);
    });

    it("方案 A1-兼容补列与回写：老台账缺汇总列时安全 addAttributeViewKey 补列，绝不破坏既有列", async () => {
        const addedCols: Array<{ keyName: string; keyType: string }> = [];
        const writtenCells: Array<{ keyID: string; itemID: string; value: any }> = [];

        setTransport(async (url, body) => {
            if (url === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        id: "av-veh-legacy",
                        view: {
                            columns: [
                                { id: "col-name", name: "名称", type: "block" },
                                { id: "col-mileage", name: "里程", type: "number" },
                            ],
                            rows: [{ id: "veh-1", cells: [] }],
                        },
                    },
                };
            }
            if (url === "/api/av/addAttributeViewKey") {
                addedCols.push({ keyName: body.keyName, keyType: body.keyType });
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/av/setAttributeViewBlockAttr") {
                writtenCells.push({ keyID: body.keyID, itemID: body.itemID, value: body.value });
                return { code: 0, msg: "", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });

        const store: Record<string, any> = {};
        const plugin: any = {
            i18n: {
                "field.last_fuel_date": "最近补能日",
                "field.total_fuel_cost": "累计油电费",
                "field.yearly_fuel_cost": "本年油电费",
                "field.avg_consumption": "综合油耗/能耗",
            },
            loadData: async (k: string) => store[k] ?? null,
            saveData: async (k: string, v: any) => { store[k] = v; },
            settings: {
                dbRefs: {
                    vehicles: {
                        avId: "av-veh-legacy",
                        columns: { name: "col-name", mileage: "col-mileage" },
                    },
                },
            },
        };

        const cols = await ensureVehicleSummaryColumns(plugin);
        expect(cols.name).toBe("col-name");
        expect(cols.mileage).toBe("col-mileage");
        expect(cols.last_fuel_date).toBeTruthy();
        expect(cols.total_fuel_cost).toBeTruthy();
        expect(cols.yearly_fuel_cost).toBeTruthy();
        expect(cols.avg_consumption).toBeTruthy();
        expect(addedCols).toEqual([
            { keyName: "最近补能日", keyType: "date" },
            { keyName: "累计油电费", keyType: "number" },
            { keyName: "本年油电费", keyType: "number" },
            { keyName: "综合油耗/能耗", keyType: "number" },
        ]);

        const syncRes = await syncVehicleSummaryToAv(
            plugin,
            "veh-1",
            {
                "av-veh-legacy|veh-1": {
                    fuelings: [
                        { kind: "fuel", date: "2026-10-01", odometer: 1000, quantity: 40, totalCost: 300, full: true },
                        { kind: "fuel", date: "2026-10-15", odometer: 1500, quantity: 35, totalCost: 280, full: true },
                    ],
                },
            } as any,
            { mileage: 1500, currentYear: 2026 },
        );
        expect(syncRes.failed).toEqual([]);
        expect(syncRes.updatedFields).toEqual(expect.arrayContaining([
            "mileage",
            "last_fuel_date",
            "total_fuel_cost",
            "yearly_fuel_cost",
            "avg_consumption",
        ]));
        expect(writtenCells.find((w) => w.keyID === "col-mileage")?.value).toEqual({ type: "number", number: { content: 1500 } });
        expect(writtenCells.find((w) => w.keyID === cols.total_fuel_cost)?.value).toEqual({ type: "number", number: { content: 580 } });
        expect(writtenCells.find((w) => w.keyID === cols.avg_consumption)?.value).toEqual({ type: "number", number: { content: 7 } });
    });

    it("方案 A1-快速加油联动：saveQuickFuelingRecord 同步回写里程与汽车主表汇总列", async () => {
        const files = new Map<string, string>();
        const blocks = new Map<string, { dom: string; attrs: Record<string, string> }>();
        const writtenCells: Array<{ keyID: string; value: any }> = [];

        setTransport(async (url, body) => {
            if (url === "/api/notebook/lsNotebooks") return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日记", closed: false }] } };
            if (url === "/api/query/sql") return { code: 0, msg: "", data: [{ id: "doc-today", box: "nb-1" }] };
            if (url === "/api/block/appendBlock") {
                const id = body.data.match(/data-node-id="([^"]+)"/)?.[1] || "blk-1";
                const attrs: Record<string, string> = {};
                for (const m of body.data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                blocks.set(id, { dom: body.data, attrs });
                return { code: 0, msg: "", data: [{ doOperations: [{ id, data: body.data }] }] };
            }
            if (url === "/api/block/getBlockDOM") return { code: 0, msg: "", data: blocks.has(body.id) ? { id: body.id, dom: blocks.get(body.id)!.dom } : null };
            if (url === "/api/attr/getBlockAttrs") return { code: 0, msg: "", data: blocks.get(body.id)?.attrs ?? {} };
            if (url === "/api/file/getFile") return { code: 0, msg: "", data: files.get(body.path) ?? null };
            if (url === "/api/file/putFile") { files.set(body.path, body.content); return { code: 0, msg: "", data: null }; }
            if (url === "/api/av/setAttributeViewBlockAttr") {
                writtenCells.push({ keyID: body.keyID, value: body.value });
                return { code: 0, msg: "", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });

        const store: Record<string, any> = {};
        const currentYear = new Date().getFullYear();
        const plugin: any = {
            loadData: async (k: string) => store[k] ?? null,
            saveData: async (k: string, v: any) => { store[k] = v; },
            settings: {
                dbRefs: {
                    vehicles: {
                        avId: "av-veh",
                        columns: {
                            name: "c-name",
                            mileage: "c-mileage",
                            last_fuel_date: "c-last",
                            total_fuel_cost: "c-total",
                            yearly_fuel_cost: "c-year",
                            avg_consumption: "c-avg",
                        },
                    },
                },
            },
        };

        await saveQuickFuelingRecord({
            plugin,
            date: `${currentYear}-11-25`,
            time: "09:30",
            vehicleId: "veh-1",
            kind: "fuel",
            amount: 320,
            liters: 40,
            mileage: 20000,
            unitPrice: 8,
            isFull: true,
        });

        expect(writtenCells.find((w) => w.keyID === "c-mileage")?.value).toEqual({ type: "number", number: { content: 20000 } });
        expect(writtenCells.find((w) => w.keyID === "c-total")?.value).toEqual({ type: "number", number: { content: 320 } });
        expect(writtenCells.find((w) => w.keyID === "c-year")?.value).toEqual({ type: "number", number: { content: 320 } });
        expect(writtenCells.find((w) => w.keyID === "c-last")?.value?.date?.isNotEmpty).toBe(true);
    });

    it("方案 A2-自由随手记关联车辆：日记块自动带 custom-lv-module='vehicles'、custom-lv-target 与 #车辆，并同步写入车辆流水", async () => {
        const files = new Map<string, string>();
        const blocks = new Map<string, { dom: string; attrs: Record<string, string> }>();

        const snipRows: any[] = [];
        setTransport(async (url, body) => {
            if (url === "/api/notebook/lsNotebooks") return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日记", closed: false }] } };
            if (url === "/api/query/sql") return { code: 0, msg: "", data: [{ id: "doc-today", box: "nb-1" }] };
            if (url === "/api/av/addAttributeViewBlocks") {
                const src = body?.srcs?.[0] ?? {};
                const rowId = src.itemID || src.id || "snip-row-1";
                snipRows.push({
                    id: rowId,
                    cells: [{ keyID: "c-name", value: { type: "block", block: { id: rowId, content: src.content || "" } } }],
                });
                return { code: 0, msg: "", data: [{ doOperations: [{ id: rowId, rowID: rowId, action: "insert", avID: body?.avID }] }] };
            }
            if (url === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                const rowId = body?.blocksValues?.[0]?.[0]?.block?.id || "snip-row-1";
                const content = body?.blocksValues?.[0]?.[0]?.block?.content || "";
                snipRows.push({
                    id: rowId,
                    cells: [{ keyID: "c-name", value: { type: "block", block: { id: rowId, content } } }],
                });
                return { code: 0, msg: "", data: [{ doOperations: [{ id: rowId, action: "insert", avID: "av-snip" }] }] };
            }
            if (url === "/api/av/renderAttributeView") return { code: 0, msg: "", data: { id: "av-snip", view: { columns: [{ id: "c-name", name: "名称", type: "block" }], rows: snipRows } } };
            if (url === "/api/block/getChildBlocks") {
                return {
                    code: 0,
                    msg: "",
                    data: [...blocks.entries()].map(([id, b]) => ({
                        id,
                        type: b.attrs["custom-lv-diary-zone"] === "1" ? "h" : "l",
                        subType: b.attrs["custom-lv-diary-zone"] === "1" ? "h4" : "u",
                        content: b.dom,
                        ial: Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" "),
                    })),
                };
            }
            if (url === "/api/block/insertBlock" || url === "/api/block/appendBlock") {
                const id = body.data.match(/data-node-id="([^"]+)"/)?.[1] || `blk-snip-${blocks.size + 1}`;
                const attrs: Record<string, string> = {};
                for (const m of body.data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                blocks.set(id, { dom: body.data, attrs });
                return { code: 0, msg: "", data: [{ doOperations: [{ id, data: body.data }] }] };
            }
            if (url === "/api/block/getBlockDOM") return { code: 0, msg: "", data: blocks.has(body.id) ? { id: body.id, dom: blocks.get(body.id)!.dom } : null };
            if (url === "/api/attr/getBlockAttrs") return { code: 0, msg: "", data: blocks.get(body.id)?.attrs ?? {} };
            if (url === "/api/file/getFile") return { code: 0, msg: "", data: files.get(body.path) ?? null };
            if (url === "/api/file/putFile") { files.set(body.path, body.content); return { code: 0, msg: "", data: null }; }
            return { code: 0, msg: "", data: {} };
        });

        const store: Record<string, any> = {};
        const plugin: any = {
            loadData: async (k: string) => store[k] ?? null,
            saveData: async (k: string, v: any) => { store[k] = v; },
            settings: {
                dbRefs: {
                    snippets: { avId: "av-snip", columns: { name: "c-name" } },
                    vehicles: { avId: "av-veh", columns: { name: "c-v-name" } },
                },
            },
        };

        const logs = await saveQuickSnippetRecord({
            plugin,
            date: "2026-11-25",
            time: "14:00",
            text: "右前轮胎压偏低，周末补气",
            tag: "#备忘",
            linkedVehicleId: "veh-suv-1",
            linkedVehicleName: "家用SUV",
        });

        const diaryBlock = [...blocks.values()].find((b) => b.attrs["custom-lv-source"] === "siyuan-home")!;
        expect(diaryBlock).toBeDefined();
        expect(diaryBlock.attrs["custom-lv-module"]).toBe("vehicles");
        expect(diaryBlock.attrs["custom-lv-target"]).toBe("veh-suv-1");
        expect(diaryBlock.dom).toContain("#车辆");
        expect(diaryBlock.dom).toContain("右前轮胎压偏低，周末补气");

        // 车辆 quickflows 同步入库
        expect(logs["av-veh|veh-suv-1"]?.quickflows).toHaveLength(1);
        expect(logs["av-veh|veh-suv-1"].quickflows[0].detail).toBe("右前轮胎压偏低，周末补气");

        // UI 选择器默认未选，零增加日常摩擦
        const svelteSrc = fs.readFileSync(path.join(ROOT, "src/panels/quick-event-flow.svelte"), "utf8");
        expect(svelteSrc).toContain('id="lv-snip-target"');
        expect(svelteSrc).toContain('let quickSnippetTarget = $state("")');
    });

    it("方案 C-汽车文档动态 SQL 嵌入块：生成原生 {{SELECT ...}} 且多次 syncModuleDocSection 幂等不重复追加", async () => {
        const md = buildVehicleDiarySqlSectionMarkdown();
        expect(md).toContain("{{SELECT");
        expect(md).toContain('custom-lv-module="vehicles"');
        expect(md).toContain("#车辆");

        const docBlocks = new Map<string, string>();
        let appendCalls = 0;
        let updateCalls = 0;

        setTransport(async (url, body) => {
            if (url === "/api/block/getBlockKramdown") {
                const k = docBlocks.get(body.id);
                return k ? { code: 0, msg: "", data: { id: body.id, kramdown: k } } : { code: -1, msg: "not found", data: null };
            }
            if (url === "/api/block/appendBlock") {
                appendCalls++;
                const secId = body.data.match(/id="([^"]+)"/)?.[1];
                if (secId) docBlocks.set(secId, body.data);
                return { code: 0, msg: "", data: [{ doOperations: [{ id: secId }] }] };
            }
            if (url === "/api/block/updateBlock") {
                updateCalls++;
                docBlocks.set(body.id, body.data);
                return { code: 0, msg: "", data: [{ doOperations: [{ id: body.id }] }] };
            }
            return { code: 0, msg: "", data: {} };
        });

        const plugin: any = {
            loadData: async () => ({}),
            saveData: async () => undefined,
            i18nText: () => "车辆管理",
            settings: {
                dbRefs: {
                    vehicles: { avId: "av-veh-sql", docId: "20261125000000-docveh1" },
                },
            },
        };

        await syncModuleDocSection(plugin, "vehicles");
        await syncModuleDocSection(plugin, "vehicles");

        expect(appendCalls).toBe(1);
        expect(updateCalls).toBe(1);
        expect(docBlocks.size).toBe(1);
        const stored = [...docBlocks.values()][0];
        expect(stored).toContain("{{SELECT");
        expect(stored).toContain('custom-lvhome-sec="vehicle-diary-sql"');
    });
});
