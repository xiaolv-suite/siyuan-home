import { describe, it, expect, vi, afterEach } from "vitest";
import { installLvKitEncryptionFixture } from "../helpers/lv-kit-encryption-fixture";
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
import { provisionModule } from "@/core/provisioner";
import { defaultSettings } from "@/core/settings";
import { updateRowLogs, appendEntry } from "@/core/rowlog";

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
        expect(writtenCells.find((w) => w.keyID === "col-mileage")?.value).toEqual({ type: "number", number: { content: 1500, isNotEmpty: true } });
        expect(writtenCells.find((w) => w.keyID === cols.total_fuel_cost)?.value).toEqual({ type: "number", number: { content: 580, isNotEmpty: true } });
        expect(writtenCells.find((w) => w.keyID === cols.avg_consumption)?.value).toEqual({ type: "number", number: { content: 7, isNotEmpty: true } });
    });

    it("方案 A1-快速加油联动：saveQuickFuelingRecord 同步回写里程与汽车主表汇总列", async () => {
        const files = new Map<string, string>();
        const blocks = new Map<string, { rootId: string; type?: string; subType?: string; dom: string; attrs: Record<string, string> }>();
        const writtenCells: Array<{ keyID: string; value: any }> = [];

        setTransport(async (url, body) => {
            if (url === "/api/notebook/lsNotebooks") return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日记", closed: false }] } };
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt ?? "");
                if (stmt.includes("custom-dailynote")) return { code: 0, msg: "", data: [{ id: "doc-today", box: "nb-1" }] };
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/block/getChildBlocks") {
                return {
                    code: 0,
                    msg: "",
                    data: [...blocks.entries()]
                        .filter(([, b]) => b.rootId === body.id)
                        .map(([id, b]) => ({
                            id,
                            type: b.type || "l",
                            subType: b.subType || "u",
                            content: b.dom,
                            ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                        })),
                };
            }
            if (url === "/api/block/appendBlock" || url === "/api/block/insertBlock") {
                const raw = String(body.data || "");
                const isZone = raw.includes("小驴记录");
                const id = isZone ? "blk-zone-a1" : (raw.match(/data-node-id="([^"]+)"/)?.[1] || `blk-${blocks.size + 1}`);
                const attrs: Record<string, string> = isZone ? { "custom-lv-diary-zone": "1", fold: "1" } : {};
                for (const m of raw.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                blocks.set(id, { rootId: body.parentID || "doc-today", type: isZone ? "h" : "l", subType: isZone ? "h4" : "u", dom: raw, attrs });
                return { code: 0, msg: "", data: [{ doOperations: [{ id, data: raw }] }] };
            }
            if (url === "/api/attr/setBlockAttrs") {
                const b = blocks.get(body.id);
                if (b && body?.attrs) Object.assign(b.attrs, body.attrs);
                return { code: 0, msg: "", data: null };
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

        expect(writtenCells.find((w) => w.keyID === "c-mileage")?.value).toEqual({ type: "number", number: { content: 20000, isNotEmpty: true } });
        expect(writtenCells.find((w) => w.keyID === "c-total")?.value).toEqual({ type: "number", number: { content: 320, isNotEmpty: true } });
        expect(writtenCells.find((w) => w.keyID === "c-year")?.value).toEqual({ type: "number", number: { content: 320, isNotEmpty: true } });
        expect(writtenCells.find((w) => w.keyID === "c-last")?.value?.date?.isNotEmpty).toBe(true);
    });

    it("方案 A2-自由随手记关联车辆：日记块自动带 custom-lv-module='vehicles'、custom-lv-target 与 #车辆，并同步写入车辆流水", async () => {
        installLvKitEncryptionFixture();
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

        // T-P2-05：snippets 退场，快速事件流不再提供便签/关联车辆选择器写入入口
        const svelteSrc = fs.readFileSync(path.join(ROOT, "src/panels/quick-event-flow.svelte"), "utf8");
        expect(svelteSrc).not.toContain('id="lv-snip-target"');
        expect(svelteSrc).not.toContain('eventSub === "snippet"');
        expect(svelteSrc).not.toContain("saveQuickSnippetRecord");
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

    it("R10-A 回归：provisionModule 建库/复用汽车台账与保存加油/速记/rowlog 均自动落盘方案 C 动态 SQL 块", async () => {
        const docBlocks = new Map<string, { rootId: string; content: string }>();
        const avCols: { id: string; name: string }[] = [];
        const files = new Map<string, string>();
        const diaryBlocks = new Map<string, { dom: string; attrs: Record<string, string> }>();
        let docSeq = 0;
        let avBlkSeq = 0;
        const avSeeds = new Map<string, string>();
        const snipRows: any[] = [];

        setTransport(async (url, body: any) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-home", name: "🏠 小驴管家", closed: false }] } };
            }
            if (url === "/api/notebook/openNotebook") return { code: 0, msg: "", data: null };
            if (url === "/api/filetree/getHPathByID") return { code: 0, msg: "", data: "/台账 · 车辆档案" };
            if (url === "/api/filetree/createDocWithMd") {
                docSeq++;
                return { code: 0, msg: "", data: `20261126010000-docveh${docSeq}` };
            }
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt ?? "");
                if (stmt.includes("custom-dailynote")) return { code: 0, msg: "", data: [{ id: "doc-today", box: "nb-home" }] };
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/block/getBlockKramdown") {
                const blk = docBlocks.get(body.id);
                return blk ? { code: 0, msg: "", data: { id: body.id, kramdown: blk.content } } : { code: -1, msg: "not found", data: null };
            }
            if (url === "/api/block/updateBlock") {
                const existing = docBlocks.get(body.id);
                if (!existing) return { code: -1, msg: "block not found", data: null };
                docBlocks.set(body.id, { rootId: existing.rootId, content: body.data });
                return { code: 0, msg: "", data: [{ doOperations: [{ id: body.id }] }] };
            }
            if (url === "/api/block/appendBlock" || url === "/api/block/insertBlock") {
                const raw = String(body.data || "");
                if (raw.includes("NodeAttributeView")) {
                    avBlkSeq++;
                    const id = `20261126010001-avblk${avBlkSeq}`;
                    const seed = raw.match(/data-av-id="([^"]+)"/)?.[1] || id;
                    avSeeds.set(id, seed);
                    return { code: 0, msg: "", data: [{ doOperations: [{ id, data: raw }] }] };
                }
                if (raw.includes("vehicle-diary-sql") || raw.includes("custom-lvhome-sec")) {
                    const secId = raw.match(/id="([^"]+)"/)?.[1] || `sec-${docBlocks.size + 1}`;
                    docBlocks.set(secId, { rootId: body.parentID, content: raw });
                    return { code: 0, msg: "", data: [{ doOperations: [{ id: secId }] }] };
                }
                const isZone = raw.includes("小驴记录");
                const id = isZone ? `blk-zone-${diaryBlocks.size + 1}` : (raw.match(/data-node-id="([^"]+)"/)?.[1] || `blk-${diaryBlocks.size + 1}`);
                const attrs: Record<string, string> = isZone ? { "custom-lv-diary-zone": "1", fold: "1" } : {};
                for (const m of raw.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                diaryBlocks.set(id, { dom: raw, attrs, rootId: body.parentID || "doc-today", type: isZone ? "h" : "l", subType: isZone ? "h4" : "u" } as any);
                return { code: 0, msg: "", data: [{ doOperations: [{ id, data: raw }] }] };
            }
            if (url === "/api/attr/setBlockAttrs") {
                const b = diaryBlocks.get(body.id);
                if (b && body?.attrs) Object.assign(b.attrs, body.attrs);
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/block/getBlockDOM") {
                if (diaryBlocks.has(body.id)) return { code: 0, msg: "", data: { id: body.id, dom: diaryBlocks.get(body.id)!.dom } };
                const dataAvId = avSeeds.get(body.id) || body.id;
                return {
                    code: 0,
                    msg: "",
                    data: {
                        id: body.id,
                        dom: `<div data-type="NodeAttributeView" data-av-id="${dataAvId}" data-av-type="table" data-node-id="${body.id}" custom-lv-schema="home-ledger-v2"></div>`,
                    },
                };
            }
            if (url === "/api/attr/getBlockAttrs") return { code: 0, msg: "", data: diaryBlocks.get(body.id)?.attrs ?? {} };
            if (url === "/api/block/getChildBlocks") {
                return {
                    code: 0,
                    msg: "",
                    data: [...diaryBlocks.entries()]
                        .filter(([, b]: any) => (b.rootId || "doc-today") === body.id)
                        .map(([id, b]: any) => ({
                            id,
                            type: b.type || "l",
                            subType: b.subType || "u",
                            content: b.dom,
                            ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                        })),
                };
            }
            if (url === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        id: body.id,
                        view: {
                            columns: body.id === "av-snip" ? [{ id: "c-name", name: "名称", type: "block" }] : avCols,
                            rows: body.id === "av-snip" ? snipRows : [],
                            rowCount: body.id === "av-snip" ? snipRows.length : 0,
                        },
                    },
                };
            }
            if (url === "/api/av/addAttributeViewKey") {
                avCols.push({ id: body.keyID, name: body.keyName });
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/av/addAttributeViewBlocks") {
                const src = body?.srcs?.[0] ?? {};
                const rowId = src.itemID || src.id || "snip-row-1";
                snipRows.push({ id: rowId, cells: [{ keyID: "c-name", value: { type: "block", block: { id: rowId, content: src.content || "" } } }] });
                return { code: 0, msg: "", data: [{ doOperations: [{ id: rowId, rowID: rowId, action: "insert", avID: body?.avID }] }] };
            }
            if (url === "/api/av/appendAttributeViewDetachedBlocksWithValues") {
                const rowId = body?.blocksValues?.[0]?.[0]?.block?.id || "snip-row-1";
                const content = body?.blocksValues?.[0]?.[0]?.block?.content || "";
                snipRows.push({ id: rowId, cells: [{ keyID: "c-name", value: { type: "block", block: { id: rowId, content } } }] });
                return { code: 0, msg: "", data: [{ doOperations: [{ id: rowId, action: "insert", avID: "av-snip" }] }] };
            }
            if (url === "/api/av/setAttributeViewBlockAttr") return { code: 0, msg: "", data: null };
            if (url === "/api/file/getFile") return { code: 0, msg: "", data: files.get(body.path) ?? null };
            if (url === "/api/file/putFile") { files.set(body.path, body.content); return { code: 0, msg: "", data: null }; }
            return { code: 0, msg: "", data: {} };
        });

        const settings = defaultSettings();
        settings.targetNotebookId = "nb-home";
        const prov1 = await provisionModule(settings, "vehicles", VEHICLES_SCHEMA, "车辆管理", {
            resolveName: (k) => k,
        });
        expect(prov1.created).toBe(true);
        const vehDocId = prov1.dbRef.docId!;
        expect(vehDocId).toBeTruthy();

        const sqlSecsAfterProv1 = [...docBlocks.values()].filter(
            (b) => b.rootId === vehDocId && b.content.includes("日记车务动态流水（自动聚合）"),
        );
        expect(sqlSecsAfterProv1).toHaveLength(1);
        expect(sqlSecsAfterProv1[0].content).toContain("{{SELECT");

        // 再次初始化（复用既有文档）幂等不重复追加
        await provisionModule(settings, "vehicles", VEHICLES_SCHEMA, "车辆管理", { resolveName: (k) => k });
        expect([...docBlocks.values()].filter((b) => b.content.includes("vehicle-diary-sql"))).toHaveLength(1);

        // 清空文档区块后，模拟通过 saveQuickFuelingRecord / saveQuickSnippetRecord / updateRowLogs 保存涉车记录均会自动补落 SQL 块
        docBlocks.clear();
        const store: Record<string, any> = {};
        const plugin: any = {
            app: {},
            loadData: async (k: string) => store[k] ?? null,
            saveData: async (k: string, v: any) => { store[k] = v; },
            settings: {
                dbRefs: {
                    vehicles: prov1.dbRef,
                    snippets: { avId: "av-snip", docId: "doc-snip", columns: { name: "c-name" } },
                },
            },
        };

        await saveQuickFuelingRecord({
            plugin,
            date: "2026-11-26",
            time: "08:30",
            vehicleId: "veh-l7",
            kind: "fuel",
            amount: 300,
            liters: 38,
            mileage: 12000,
            isFull: true,
        });
        expect([...docBlocks.values()].some((b) => b.rootId === vehDocId && b.content.includes("{{SELECT"))).toBe(true);

        docBlocks.clear();
        await saveQuickSnippetRecord({
            plugin,
            date: "2026-11-26",
            time: "09:00",
            text: "理想L7 玻璃水补充",
            tag: "#备忘",
            linkedVehicleId: "veh-l7",
            linkedVehicleName: "理想L7",
        });
        expect([...docBlocks.values()].some((b) => b.rootId === vehDocId && b.content.includes("{{SELECT"))).toBe(true);

        docBlocks.clear();
        await updateRowLogs(plugin, (cur) =>
            appendEntry(cur, prov1.dbRef.avId!, "veh-l7", "maintenance", {
                category: "routine",
                date: "2026-11-26",
                odometer: 12000,
                diaryEventId: "evt-maint-sql-1",
            }),
        );
        expect([...docBlocks.values()].some((b) => b.rootId === vehDocId && b.content.includes("{{SELECT"))).toBe(true);
    });
});
