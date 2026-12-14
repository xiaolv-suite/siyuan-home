/**
 * GJ4 活动流标题脱敏（先红后绿）：
 * 健康/育儿活动记录（ledger / rowlog / diary）标题一律固定文案，多页/所有成员不泄露原始标题；
 * 非健康模块标题保持原文，不误伤。
 */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, vi, afterEach } from "vitest";
import {
    projectLedgerActivity,
    projectRowLogActivities,
    projectDiaryActivities,
    loadActivitySnapshot,
    invalidateActivitySnapshot,
} from "@/core/activity";
import { setTransport } from "@/core/siyuan";
import { HEALTH_SCHEMA, PARENTING_SCHEMA, SHOPPING_SCHEMA, type ModuleSchema } from "@/core/schema";

const RAW_FEVER = "【示例】合成儿童发热就诊";
const RAW_REPORT = "【示例】合成年度体检报告";
const RAW_ALLERGY = "【示例】合成青霉素过敏记录";
const RAW_PARENTING = "疫苗：麻腮风第2剂（儿童医院）";

afterEach(() => {
    setTransport(undefined);
});

const healthCols = {
    name: "h-name", date: "h-date", member: "h-mem", category: "h-cat", hospital: "h-hosp",
    department: "h-dept", diagnosis: "h-diag", note: "h-note", attachments: "h-att",
};
const parentingCols = {
    name: "p-name", date: "p-date", member: "p-mem", category: "p-cat",
};
const shoppingCols = {
    name: "s-name", date: "s-date", member: "s-mem", category: "s-cat",
};

function dateCell(y: number, m: number, d: number) {
    return { type: "date", date: { content: new Date(y, m - 1, d, 12).getTime(), isNotEmpty: true } };
}

function healthRow(itemID: string, title: string, day: number) {
    return {
        itemID,
        cells: {
            "h-name": { type: "block", block: { content: title } },
            "h-date": dateCell(2026, 12, day),
            "h-mem": { type: "relation", relation: { blockIDs: ["mem-child"] } },
            "h-cat": { type: "select", mSelect: [{ content: "visit" }] },
            "h-hosp": { type: "text", text: { content: "合成儿童医院" } },
            "h-diag": { type: "text", text: { content: "右肺下叶结节 8mm" } },
            "h-note": { type: "text", text: { content: "CT示右肺下叶结节" } },
        },
    };
}

describe("GJ4 活动流标题脱敏", () => {
    it("projectLedgerActivity：健康/育儿标题固定文案且明细仍剔除；非健康原文保留", () => {
        const health: ModuleSchema = {
            ...HEALTH_SCHEMA,
            activity: { dateField: "date", detailFields: ["category", "hospital", "diagnosis", "note"] },
        };
        const row = healthRow("h-1", "复查：CT示右肺下叶结节 8mm", 10);
        const activity = projectLedgerActivity({
            moduleId: "health", avId: "av-health", row, schema: health, columns: healthCols,
            memberByAvItem: new Map([["mem-child", "child01"]]),
        });
        expect(activity).toBeDefined();
        expect(activity!.title).toBe("健康提醒（明细已隐藏）");
        expect(JSON.stringify(activity)).not.toContain("右肺下叶结节");
        expect(activity!.memberId).toBe("child01");

        const parentingRow = {
            itemID: "p-1",
            cells: {
                "p-name": { type: "block", block: { content: RAW_PARENTING } },
                "p-date": dateCell(2026, 12, 10),
                "p-mem": { type: "relation", relation: { blockIDs: ["mem-child"] } },
            },
        };
        const parenting = projectLedgerActivity({
            moduleId: "parenting", avId: "av-parenting", row: parentingRow, schema: PARENTING_SCHEMA, columns: parentingCols,
        });
        expect(parenting!.title).toBe("育儿记录提醒（明细已隐藏）");
        expect(JSON.stringify(parenting)).not.toContain("麻腮风");

        // 非健康模块不误伤
        const shoppingRow = {
            itemID: "s-1",
            cells: {
                "s-name": { type: "block", block: { content: "超市采购清单" } },
                "s-date": dateCell(2026, 12, 10),
                "s-cat": { type: "select", mSelect: [{ content: "daily" }] },
            },
        };
        const shopping = projectLedgerActivity({
            moduleId: "shopping", avId: "av-shopping", row: shoppingRow, schema: SHOPPING_SCHEMA, columns: shoppingCols,
        });
        expect(shopping!.title).toBe("超市采购清单");
    });

    it("projectRowLogActivities：健康流水标题脱敏，非健康（购物/车辆）流水原文保留", () => {
        const logs: any = {
            "av-health|h-1": {
                vitals: [{ date: "2026-12-10", val1: "36.5", at: "2026-12-10T08:00:00.000Z" }],
            },
            "av-shopping|s-1": {
                checks: [{ date: "2026-12-10", result: "ok", at: "2026-12-10T09:00:00.000Z" }],
            },
        };
        const health = projectRowLogActivities({
            moduleId: "health", avId: "av-health",
            rows: [healthRow("h-1", RAW_FEVER, 10)],
            columns: healthCols,
            logs,
            memberByAvItem: new Map([["mem-child", "child01"]]),
        });
        expect(health.records).toHaveLength(1);
        expect(health.records[0].title).toBe("健康提醒（明细已隐藏）");
        expect(health.records[0].memberId).toBe("child01");

        const shopping = projectRowLogActivities({
            moduleId: "shopping", avId: "av-shopping",
            rows: [{ itemID: "s-1", cells: { "s-name": { type: "block", block: { content: "超市采购清单" } } } }],
            columns: shoppingCols,
            logs,
        });
        expect(shopping.records[0].title).toBe("超市采购清单");
    });

    it("projectDiaryActivities：健康/育儿日记流水（含行标题回查与内容回退）均脱敏，非健康保留", () => {
        const baseEvent = {
            blockId: "blk-1", docId: "doc-1", eventId: "evt-1", action: "followup",
            avId: "av-health", bizDate: "2026-12-10", recordedAt: "2026-12-10T02:00:00.000Z", attrs: {},
        };
        const records = projectDiaryActivities({
            events: [
                { ...baseEvent, eventId: "evt-h1", module: "health", target: "h-1", content: "followup" },
                { ...baseEvent, eventId: "evt-h2", module: "health", target: "h-missing", content: `09:00 复查：CT示右肺下叶结节` },
                { ...baseEvent, eventId: "evt-p1", module: "parenting", target: "p-1", content: "vaccine" },
                { ...baseEvent, eventId: "evt-s1", module: "shopping", target: "s-1", content: "超市采购清单" },
            ],
            liveRowIdsByModule: new Map([
                ["health", new Set(["h-1"])],
                ["parenting", new Set(["p-1"])],
                ["shopping", new Set(["s-1"])],
            ]),
            rowTitleById: new Map([["h-1", RAW_FEVER], ["p-1", RAW_PARENTING], ["s-1", "超市采购清单"]]),
        });
        const byId = new Map(records.map((r) => [r.eventId, r]));
        expect(byId.get("evt-h1")!.title).toBe("健康提醒（明细已隐藏）");
        expect(byId.get("evt-h2")!.title).toBe("健康提醒（明细已隐藏）");
        expect(byId.get("evt-p1")!.title).toBe("育儿记录提醒（明细已隐藏）");
        expect(byId.get("evt-s1")!.title).toBe("超市采购清单");
        expect(JSON.stringify(records)).not.toContain("右肺下叶结节");
        expect(JSON.stringify(records)).not.toContain("麻腮风");
    });

    it("loadActivitySnapshot 多页：全部健康/育儿记录（含第 3 页）标题脱敏，非健康保留", async () => {
        const columnsOf = (prefix: string) => [
            { id: `${prefix}-name`, name: "名称", type: "block" },
            { id: `${prefix}-date`, name: "日期", type: "date" },
            { id: `${prefix}-cat`, name: "分类", type: "select" },
            { id: `${prefix}-mem`, name: "成员", type: "relation" },
        ];
        const rowCell = (cells: Record<string, any>) => Object.entries(cells).map(([keyID, value]) => ({ keyID, value: { ...value, keyID } }));
        const mk = (id: string, prefix: string, title: string, day: number, extra: Record<string, any> = {}) => ({
            id,
            cells: rowCell({
                [`${prefix}-name`]: { type: "block", block: { content: title } },
                [`${prefix}-date`]: dateCell(2026, 12, day),
                [`${prefix}-cat`]: { type: "select", mSelect: [{ content: "other" }] },
                [`${prefix}-mem`]: { type: "relation", relation: { blockIDs: ["mem-child"] } },
                ...extra,
            }),
        });
        const rowsByAv: Record<string, any[]> = {
            "av-health": [
                mk("h-1", "h", RAW_FEVER, 3),
                mk("h-2", "h", RAW_REPORT, 2),
                mk("h-3", "h", RAW_ALLERGY, 1),
            ],
            "av-parenting": [
                mk("p-1", "p", RAW_PARENTING, 6),
                mk("p-2", "p", "疫苗：百白破第2剂", 5),
                mk("p-3", "p", "生长记录：身高 110cm", 4),
            ],
            "av-shopping": [
                mk("s-1", "s", "超市采购清单", 12),
                mk("s-2", "s", "网购退货记录", 11),
                mk("s-3", "s", "牛奶补货", 10),
            ],
        };
        const colsByAv: Record<string, any[]> = {
            "av-health": columnsOf("h"),
            "av-parenting": columnsOf("p"),
            "av-shopping": columnsOf("s"),
        };
        setTransport(async (endpoint: string, payload: any) => {
            if (endpoint === "/api/av/renderAttributeView") {
                const rows = rowsByAv[payload.id] ?? [];
                return { code: 0, msg: "", data: { view: { columns: colsByAv[payload.id] ?? [], rows, rowCount: rows.length } } };
            }
            if (endpoint === "/api/query/sql") {
                return { code: 0, msg: "", data: [] };
            }
            return { code: 0, msg: "", data: {} };
        });
        const fakePlugin: any = {
            loadData: vi.fn().mockResolvedValue({}),
            settings: {
                enabledModules: ["health", "parenting", "shopping"],
                members: [{ id: "child01", name: "【示例】驴宝宝", avItemId: "mem-child" }],
                dbRefs: {
                    health: { avId: "av-health", columns: { name: "h-name", date: "h-date", category: "h-cat", member: "h-mem" } },
                    parenting: { avId: "av-parenting", columns: { name: "p-name", date: "p-date", category: "p-cat", member: "p-mem" } },
                    shopping: { avId: "av-shopping", columns: { name: "s-name", date: "s-date", category: "s-cat", member: "s-mem" } },
                },
            },
            schemaCatalog: { health: HEALTH_SCHEMA, parenting: PARENTING_SCHEMA, shopping: SHOPPING_SCHEMA },
        };
        try {
            const snap = await loadActivitySnapshot(fakePlugin, { force: true });
            expect(snap.records).toHaveLength(9); // 3 页 × compact pageSize 3
            const healthRecords = snap.records.filter((r) => r.moduleId === "health");
            const parentingRecords = snap.records.filter((r) => r.moduleId === "parenting");
            const shoppingRecords = snap.records.filter((r) => r.moduleId === "shopping");
            expect(healthRecords).toHaveLength(3);
            expect(parentingRecords).toHaveLength(3);
            expect(shoppingRecords).toHaveLength(3);
            // 第 3 页（索引 6..8）应全部是更早日期的健康记录，仍脱敏
            const thirdPage = snap.records.slice(6);
            expect(thirdPage.every((r) => r.moduleId === "health")).toBe(true);
            expect(thirdPage.every((r) => r.title === "健康提醒（明细已隐藏）")).toBe(true);
            expect(healthRecords.every((r) => r.title === "健康提醒（明细已隐藏）")).toBe(true);
            expect(parentingRecords.every((r) => r.title === "育儿记录提醒（明细已隐藏）")).toBe(true);
            expect(shoppingRecords.map((r) => r.title).sort()).toEqual(["牛奶补货", "网购退货记录", "超市采购清单"].sort());
            const titles = JSON.stringify(snap.records.map((r) => r.title));
            expect(titles).not.toContain("合成儿童发热就诊");
            expect(titles).not.toContain("合成年度体检报告");
            expect(titles).not.toContain("合成青霉素过敏记录");
            expect(titles).not.toContain("麻腮风");
        } finally {
            invalidateActivitySnapshot(fakePlugin);
        }
    });

    it("activity-feed.svelte 渲染与搜索均使用脱敏标题函数，不直出 record.title", () => {
        const src = fs.readFileSync(path.resolve(import.meta.dirname, "../../src/panels/activity-feed.svelte"), "utf8");
        expect(src).toContain('import { privacySafeReminderTitle } from "@/core/health-privacy"');
        expect(src).toMatch(/function recordTitle\(record: ActivityRecord\)[\s\S]{0,300}privacySafeReminderTitle/);
        expect(src).toContain("<b>{recordTitle(record) || t(\"ledger.unnamed\")}</b>");
        expect(src).not.toContain("<b>{record.title");
        expect(src).toContain("${recordTitle(record)}");
    });
});
