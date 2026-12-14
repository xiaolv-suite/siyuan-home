import { describe, expect, it, vi, afterEach } from "vitest";
import { loadActivitySnapshot, projectDiaryActivities, projectLedgerActivity, projectRowLogActivities, invalidateActivitySnapshot } from "@/core/activity";
import { setTransport } from "@/core/siyuan";
import { HEALTH_SCHEMA, VEHICLES_SCHEMA, type ModuleSchema, validateSchema } from "@/core/schema";
import type { RowLogs } from "@/core/rowlog";

describe("活动记录投影", () => {
    const columns = { name: "name-col", date: "date-col", member: "member-col", category: "category-col", hospital: "hospital-col" };
    const schema: ModuleSchema = {
        ...HEALTH_SCHEMA,
        activity: { dateField: "date", detailFields: ["category", "hospital"] },
    };

    it("保留事项日期、成员关系和字段摘要", () => {
        const row = {
            itemID: "row-a",
            cells: {
                "name-col": { text: { content: "年度体检" } },
                "date-col": { date: { content: Date.UTC(2026, 4, 8, 12), isNotEmpty: true } },
                "member-col": { relation: { blockIDs: ["member-row"] } },
                "category-col": { select: { content: "checkup" } },
                "hospital-col": { text: { content: "市中心医院\n体检中心" } },
            },
        };
        const result = projectLedgerActivity({
            moduleId: "health", avId: "av-health", row, schema, columns,
            memberByAvItem: new Map([["member-row", "member-1"]]),
        });
        expect(result).toMatchObject({
            moduleId: "health", rowId: "row-a", title: "健康提醒（明细已隐藏）", eventDate: "2026-05-08",
            memberId: "member-1", source: "ledger",
            details: [
                { key: "category", value: "checkup", valueKey: "field.category.opt.checkup" },
                { key: "hospital", value: "市中心医院 体检中心" },
            ],
        });
    });

    it("只有存在真实系统创建时间或已声明的事项日期才纳入", () => {
        const noDate = projectLedgerActivity({
            moduleId: "health", avId: "av-health", row: { itemID: "row-empty", cells: { "name-col": { text: { content: "旧记录" } } } }, schema, columns,
        });
        expect(noDate).toBeUndefined();

        const createdAt = Date.UTC(2026, 4, 9, 6);
        const created = projectLedgerActivity({
            moduleId: "health", avId: "av-health", row: {
                itemID: "row-created",
                cells: { "name-col": { text: { content: "已录入档案" }, createdAt } },
            }, schema, columns,
        });
        expect(created?.recordedAt).toBe(new Date(createdAt).toISOString());
        expect(created?.eventDate).toBeUndefined();
    });

    it("忽略非法日期，不把空值转成时间戳", () => {
        const result = projectLedgerActivity({
            moduleId: "health", avId: "av-health", row: {
                itemID: "row-invalid",
                cells: {
                    "name-col": { text: { content: "日期无效" } },
                    "date-col": { date: { content: Number.NaN, isNotEmpty: true } },
                },
            }, schema, columns,
        });
        expect(result).toBeUndefined();
    });

    it("schema 活动日期契约必须引用 date 列，摘要字段必须存在", () => {
        expect(validateSchema("health", schema)).toEqual([]);
        expect(validateSchema("bad", {
            ...schema,
            activity: { dateField: "followup_date_missing", detailFields: ["hospital_missing"] },
        })).toEqual(expect.arrayContaining([
            expect.stringContaining("activity.dateField 未知列"),
            expect.stringContaining("activity.detailFields 引用未知列"),
        ]));
        expect(validateSchema("bad-type", {
            ...schema,
            activity: { dateField: "hospital" },
        })).toEqual(expect.arrayContaining([expect.stringContaining("必须是 date 列")]));
    });

    it("车辆流水按父车辆关系投影，缺失时间不造录入时分，孤立数据可见计数", () => {
        const logs: RowLogs = {
            "av-vehicle|car-1": {
                fuelings: [
                    { kind: "fuel", date: "2026-05-08", at: "2026-05-08T12:34:56.000Z", fuelGrade: "95", quantity: 30, odometer: 68420, totalCost: 240 },
                    { kind: "fuel", date: "2026-05-07", fuelGrade: "92", quantity: 20, odometer: 68000 },
                ],
            },
            "av-vehicle|deleted-car": { maintenance: [{ date: "2026-05-02", category: "routine" }] },
        };
        const projected = projectRowLogActivities({
            moduleId: "vehicles", avId: "av-vehicle",
            rows: [{ itemID: "car-1", cells: {
                "name-col": { text: { content: "通勤车" } },
                "member-col": { relation: { blockIDs: ["member-row"] } },
            } }],
            columns,
            memberByAvItem: new Map([["member-row", "member-1"]]),
            logs,
        });
        expect(projected.records).toHaveLength(2);
        expect(projected.records[0]).toMatchObject({
            moduleId: "vehicles", rowId: "car-1", title: "通勤车", memberId: "member-1",
            eventDate: "2026-05-08", recordedAt: "2026-05-08T12:34:56.000Z", logKind: "fuelings",
            details: expect.arrayContaining([
                { key: "fuelGrade", value: "95", valueKey: "activity.value.fuelGrade.95" },
                { key: "quantity", value: "30" },
                { key: "totalCost", value: "240" },
            ]),
        });
        expect(projected.records[1]?.recordedAt).toBeUndefined();
        expect(projected.records[1]?.eventDate).toBe("2026-05-07");
        expect(projected.orphaned).toBe(1);
    });

    it("Gate-4 活动排序：projectDiaryActivities 优先按真实 recordedAt 排序，同日流水(diary/rowlog)优先于批量静态台账行(ledger)", async () => {
        const afternoonIso = "2026-11-25T08:49:20.000Z"; // UTC+8 16:49:20（晚于当日 12:00）
        const [diaryRec] = projectDiaryActivities({
            events: [{
                blockId: "blk-fuel-1",
                docId: "doc-today",
                content: "16:49 🚗 车辆加油 ¥260.00",
                eventId: "evt-fuel-1",
                module: "vehicles",
                action: "fuel",
                target: "veh-deleted",
                avId: "av-veh",
                bizDate: "2026-11-25",
                recordedAt: afternoonIso,
                amount: 260,
                sign: 1,
                attrs: {},
            }],
            liveRowIdsByModule: new Map([["vehicles", new Set(["veh-1"])]]),
        });
        expect(diaryRec.sortAt).toBe(new Date(afternoonIso).getTime());
        expect(diaryRec.sourceInvalidated).toBe(true);

        // 同日稍后批量建 5 条静态车辆行（16:49:22），loadActivitySnapshot 仍应让当天真实流水与 sourceInvalidated 排在最前
        const batchCreatedMs = new Date("2026-11-25T08:49:22.000Z").getTime();
        const mockRows = Array.from({ length: 5 }, (_, i) => ({
            id: `veh-${i + 1}`,
            cells: [{ keyID: "c-name", value: { type: "block", createdAt: batchCreatedMs + i, block: { id: `veh-${i + 1}`, content: `车队-${i + 1}` } } }],
        }));
        setTransport(async (url, body) => {
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt ?? "");
                if (stmt.includes("custom-lv-source") && !stmt.includes("b.id > 'blk-fuel-1'")) {
                    return {
                        code: 0,
                        msg: "",
                        data: [{
                            id: "blk-fuel-1",
                            root_id: "doc-today",
                            content: "16:49 🚗 车辆加油 ¥260.00",
                            ial: `{: id="blk-fuel-1" custom-lv-source="siyuan-home" custom-lv-schema="home-event-v2" custom-lv-type="event-log" custom-lv-event-id="evt-fuel-1" custom-lv-module="vehicles" custom-lv-action="fuel" custom-lv-target="veh-deleted" custom-lv-avid="av-veh" custom-lv-biz-date="2026-11-25" custom-lv-recorded-at="${afternoonIso}" custom-lv-amount="260.00" }`,
                        }],
                    };
                }
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/block/getBlockDOM") {
                return { code: 0, msg: "", data: { id: body.id, dom: `<div data-node-id="${body.id}"><div contenteditable="true">16:49 🚗 车辆加油 ¥260.00</div></div>` } };
            }
            if (url === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { id: "av-veh", view: { columns: [{ id: "c-name", name: "名称", type: "block" }], rows: mockRows } } };
            }
            return { code: 0, msg: "", data: {} };
        });

        const fakePlugin: any = {
            loadData: vi.fn().mockResolvedValue({}),
            settings: {
                enabledModules: ["vehicles"],
                members: [],
                dbRefs: { vehicles: { avId: "av-veh", columns: { name: "c-name" } } },
            },
            schemaCatalog: { vehicles: VEHICLES_SCHEMA },
        };
        try {
            const snap = await loadActivitySnapshot(fakePlugin, { force: true });
            expect(snap.records[0].id).toBe("diary|evt-fuel-1");
            expect(snap.records[0].sourceInvalidated).toBe(true);
            expect(snap.records[0].amount).toBe(260);
        } finally {
            invalidateActivitySnapshot(fakePlugin);
            setTransport(undefined);
        }
    });
});
