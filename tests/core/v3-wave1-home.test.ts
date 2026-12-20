import { describe, it, expect, vi, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as sass from "sass";
import { defaultSettings, loadSettings, normalizeImportedSettings } from "@/core/settings";
import { evaluateBudgetUsage } from "@/core/budget-limit";
import { collectHouseholdFinanceReport } from "@/core/household-finance";
import { computeOverviewFinancialSummary } from "@/core/overview-view-model";
import {
    createDefaultGuestConfig,
    hashGuestPin,
    isValidGuestPin,
    maskValueForGuest,
    verifyGuestPin,
} from "@/core/guest-mode";
import { formatLedgerCellText } from "@/core/ledger-view-model";
import { computeBillHash, decodeCsvBytes, planBillCsvImport } from "@/core/bill-csv";
import { getQuickTemplates, saveLastQuickTemplate, getLastQuickTemplate } from "@/core/quick-templates";
import {
    deliverPriorityReminderCard,
    filterPriorityReminders,
} from "@/core/hub/priority-reminder-delivery";
import { complete } from "@/core/hub/actions";
import { defaultRuntime } from "@/core/hub/runtime-store";
import { MembersProvider, NumericRuleProvider, SchemaLedgerProvider } from "@/core/hub/providers";
import { CHORES_SCHEMA, MEDICINE_SCHEMA, VEHICLES_SCHEMA } from "@/core/schema";
import { computeNextMaintenancePlan } from "@/core/vehicle";
import { syncFavorExchangeSafely } from "@/libs/contact-picker";
import { initHomeBridgeCallerProof, clearHomeBridgeCallerProof } from "@/core/bridge-caller-proof";
import { setTransport } from "@/core/siyuan";
import type { HomeSettings, Reminder } from "@/types";

const ROOT = path.resolve(__dirname, "../..");

function avMockRows(rows: { id: string; cells: Record<string, any> }[]) {
    setTransport(async (endpoint: string) => {
        if (endpoint === "/api/av/renderAttributeView") {
            return {
                code: 0,
                msg: "",
                data: {
                    view: {
                        columns: [],
                        rowCount: rows.length,
                        rows: rows.map((r) => ({
                            id: r.id,
                            cells: Object.entries(r.cells).map(([keyID, value]) => ({
                                value: { keyID, ...value },
                            })),
                        })),
                    },
                },
            };
        }
        return { code: 0, msg: "", data: {} };
    });
}

describe("Wave 1 小驴管家第三版深度优化全量专项回归", () => {
    afterEach(() => {
        setTransport(null);
        vi.restoreAllMocks();
        delete (globalThis as any).window;
        delete (globalThis as any).LvContacts;
        delete (globalThis as any).siyuanContacts;
    });

    it("1. 家庭全口径月度/年度对账：购物退款扣减 + 不计消费剔除 + 居家抄表阶梯估算 + 车耗 + 订阅 + 保单 + 人情单列", async () => {
        const plugin: any = {
            settings: {
                ...defaultSettings(),
                budgetLimits: { food_sh: 1000, vehicles: 500 },
                dbRefs: {
                    shopping: {
                        avId: "av-shop",
                        columns: {
                            name: "s-n", category: "s-c", date: "s-d", amount: "s-a",
                            return_status: "s-rs", refund_amount: "s-ra", note: "s-note",
                        },
                    },
                    vehicles: { avId: "av-veh", columns: { name: "v-n" } },
                    house: { avId: "av-house", columns: { name: "h-n", note: "h-note", pay_day: "h-pd" } },
                    memberships: { avId: "av-mem", columns: { name: "m-n", amount: "m-a", cycle: "m-c", status: "m-s" } },
                    insurance: { avId: "av-ins", columns: { name: "i-n", premium: "i-p", pay_cycle: "i-c", status: "i-s" } },
                    favors: { avId: "av-fav", columns: { name: "f-n", direction: "f-dir", amount: "f-a", date: "f-d", person: "f-p" } },
                },
            },
            runtime: { nonExpenseRowIds: ["sh-nonexp"] },
        };

        const renderLedgerFn = async (avId: string) => {
            if (avId === "av-shop") {
                return {
                    complete: true,
                    rows: [
                        // 餐饮 850（触发 >=80% 预警）
                        {
                            itemID: "sh-1",
                            cells: {
                                "s-n": { type: "text", text: { content: "山姆食材" } },
                                "s-c": { type: "select", select: { content: "food_sh" } },
                                "s-d": { type: "date", date: { content: new Date(2026, 10, 10).getTime(), isNotEmpty: true } },
                                "s-a": { type: "number", number: { content: 1050, isNotEmpty: true } },
                                "s-rs": { type: "select", select: { content: "refunded" } },
                                "s-ra": { type: "number", number: { content: 200, isNotEmpty: true } },
                            },
                        },
                        // 押金垫付（不计消费）
                        {
                            itemID: "sh-nonexp",
                            cells: {
                                "s-n": { type: "text", text: { content: "租车押金" } },
                                "s-c": { type: "select", select: { content: "daily" } },
                                "s-d": { type: "date", date: { content: new Date(2026, 10, 12).getTime(), isNotEmpty: true } },
                                "s-a": { type: "number", number: { content: 2000, isNotEmpty: true } },
                            },
                        },
                        // 上月购物（计入年度但不计入本月）
                        {
                            itemID: "sh-prev",
                            cells: {
                                "s-n": { type: "text", text: { content: "十月采买" } },
                                "s-c": { type: "select", select: { content: "daily" } },
                                "s-d": { type: "date", date: { content: new Date(2026, 9, 15).getTime(), isNotEmpty: true } },
                                "s-a": { type: "number", number: { content: 300, isNotEmpty: true } },
                            },
                        },
                    ],
                };
            }
            if (avId === "av-veh") {
                return { complete: true, rows: [{ itemID: "v-1", cells: { "v-n": { type: "text", text: { content: "家用SUV" } } } }] };
            }
            if (avId === "av-house") {
                return {
                    complete: true,
                    rows: [
                        {
                            itemID: "h-elec",
                            cells: {
                                "h-n": { type: "text", text: { content: "主宅电费" } },
                                "h-note": { type: "text", text: { content: "物业费 ¥200" } },
                                "h-pd": { type: "date", date: { content: new Date(2026, 10, 1).getTime(), isNotEmpty: true } },
                            },
                        },
                    ],
                };
            }
            if (avId === "av-mem") {
                return {
                    complete: true,
                    rows: [{ itemID: "m-1", cells: { "m-n": { type: "text", text: { content: "视频会员" } }, "m-a": { type: "number", number: { content: 120, isNotEmpty: true } }, "m-c": { type: "select", select: { content: "year" } }, "m-s": { type: "select", select: { content: "active" } } } }],
                };
            }
            if (avId === "av-ins") {
                return {
                    complete: true,
                    rows: [{ itemID: "i-1", cells: { "i-n": { type: "text", text: { content: "百万医疗" } }, "i-p": { type: "number", number: { content: 1200, isNotEmpty: true } }, "i-c": { type: "select", select: { content: "year" } }, "i-s": { type: "select", select: { content: "in_force" } } } }],
                };
            }
            if (avId === "av-fav") {
                return {
                    complete: true,
                    rows: [
                        { itemID: "f-1", cells: { "f-n": { type: "text", text: { content: "同事婚礼" } }, "f-dir": { type: "select", select: { content: "out" } }, "f-a": { type: "number", number: { content: 600, isNotEmpty: true } }, "f-d": { type: "date", date: { content: new Date(2026, 10, 18).getTime(), isNotEmpty: true } }, "f-p": { type: "text", text: { content: "李四" } } } },
                        { itemID: "f-2", cells: { "f-n": { type: "text", text: { content: "满月回礼" } }, "f-dir": { type: "select", select: { content: "in" } }, "f-a": { type: "number", number: { content: 500, isNotEmpty: true } }, "f-d": { type: "date", date: { content: new Date(2026, 10, 20).getTime(), isNotEmpty: true } }, "f-p": { type: "text", text: { content: "王五" } } } },
                    ],
                };
            }
            return { complete: true, rows: [] };
        };

        const loadRowLogsFn = async () => ({
            "av-veh|v-1": {
                fuelings: [{ date: "2026-11-05", totalCost: 400 }],
                maintenance: [{ date: "2026-11-12", cost: 200 }],
            },
            "av-house|h-elec": {
                meters: [{ date: "2026-11-25", reading: 1200, usage: 100, at: "2026-11-25T10:00:00Z" }],
            },
        });

        const report = await collectHouseholdFinanceReport(plugin, {
            now: new Date(2026, 10, 28),
            renderLedgerFn,
            loadRowLogsFn,
        });

        // 100 度电阶梯估算: 100 * 0.612 = 61.2; 物业 ¥200 => house = 261.2
        // shopping net = 1050 - 200 = 850 (nonexp 2000 excluded)
        // vehicles = 400 + 200 = 600
        // memberships = 120/12 = 10; insurance = 1200/12 = 100
        // monthTotal = 850 + 600 + 261.2 + 10 + 100 = 1821.2
        expect(report.monthRefundDeduction).toBe(200);
        expect(report.monthExcludedTotal).toBe(2000);
        expect(report.monthTotal).toBe(1821.2);
        expect(report.yearTotal).toBe(2121.2); // +300 in Oct
        expect(report.favorsMonthOut).toBe(600);
        expect(report.favorsMonthIn).toBe(500);
        expect(report.basisSummary).toContain("购物消费(实付自动扣减退款)");

        // 切换纳入人情支出
        const withFavors = await collectHouseholdFinanceReport(plugin, {
            now: new Date(2026, 10, 28),
            includeFavors: true,
            renderLedgerFn,
            loadRowLogsFn,
        });
        expect(withFavors.monthTotal).toBe(2421.2);

        // overview-view-model 同步修通 house 阶梯水电 + 购物净额 + 预算超支评估
        const summary = await computeOverviewFinancialSummary(plugin, {
            now: new Date(2026, 10, 28),
            renderLedgerFn,
            loadRowLogsFn,
        });
        expect(summary.houseMonthCost).toBe(261.2);
        expect(summary.shoppingMonthCost).toBe(850);
        expect(summary.householdMonthTotal).toBe(1821.2);
        expect(summary.budgetEvaluation.warningCount).toBe(1); // food_sh 850/1000 = 85%
        expect(summary.budgetEvaluation.exceededCount).toBe(1); // vehicles 600/500 = 120%
    });

    it("2. 访客 PIN 门禁（4~6 位校验/SHA-256 哈希/错误拦截）与 13 项高敏字段 100% 脱敏", async () => {
        expect(isValidGuestPin("123")).toBe(false);
        expect(isValidGuestPin("1234567")).toBe(false);
        expect(isValidGuestPin("12ab")).toBe(false);
        expect(isValidGuestPin("2580")).toBe(true);
        expect(isValidGuestPin("135790")).toBe(true);

        const hash = await hashGuestPin("2580", "testsalt");
        expect(hash.startsWith("sha256:testsalt:")).toBe(true);
        expect(await verifyGuestPin("2580", hash)).toBe(true);
        expect(await verifyGuestPin("0000", hash)).toBe(false);
        expect(await verifyGuestPin("123", hash)).toBe(false);

        // settings 持久化保留 guestPinHash
        const fakePlugin: any = {
            loadData: async () => ({ ...defaultSettings(), guestPinHash: hash }),
            saveData: async () => undefined,
        };
        const loaded = await loadSettings(fakePlugin);
        expect(loaded.guestPinHash).toBe(hash);
        expect(normalizeImportedSettings({ guestPinHash: hash }).settings.guestPinHash).toBe(hash);

        // 13 项高敏字段脱敏
        const guestCfg = createDefaultGuestConfig(true);
        const financial13 = [
            "premium", "coverage", "purchase_price", "current_value",
            "balance_snapshot", "total_fuel_cost", "yearly_fuel_cost", "claim_amount",
        ];
        for (const k of financial13) {
            expect(maskValueForGuest(8800, k, guestCfg)).toBe("***");
        }
        const id13 = ["policy_no", "vin", "plate", "credentials_note", "account_no"];
        for (const k of id13) {
            const masked = maskValueForGuest("ABC123456789XYZ", k, guestCfg);
            expect(masked).not.toBe("ABC123456789XYZ");
            expect(String(masked)).toContain("*");
        }
        // formatLedgerCellText 对 block 类型的车牌也脱敏
        expect(
            formatLedgerCellText({ type: "block", block: { content: "苏A88888" } }, "plate", (k) => k, true),
        ).toBe("苏A****88");
    });

    it("3. 微信/支付宝账单 CSV 智能识别、GBK/UTF-8 解码、过滤不计收支与哈希去重导入", () => {
        const wechatCsv = [
            "微信支付账单明细,,,,,,,,,",
            "昵称：小驴,,,,,,,,,",
            "----------------------微信支付账单明细列表--------------------,,,,,,,,,",
            "交易时间,交易类型,交易对方,商品,收/支,金额(元),支付方式,当前状态,交易单号,商户单号,备注",
            "2026-11-20 12:30:00,商户消费,山姆会员店,牛奶鸡蛋,支出,¥168.50,零钱,支付成功,WX001,M001,/",
            "2026-11-20 12:30:00,商户消费,山姆会员店,牛奶鸡蛋,支出,¥168.50,零钱,支付成功,WX001,M001,/", // 同批重复
            "2026-11-21 09:00:00,零钱通,零钱通,理财申购,不计收支,¥500.00,银行卡,支付成功,WX002,M002,/",
            "2026-11-22 10:00:00,商户消费,瑞幸咖啡,拿铁,支出,¥19.90,零钱,已全额退款,WX003,M003,/",
        ].join("\n");

        const plan1 = planBillCsvImport(wechatCsv, [], { targetModule: "shopping" })!;
        expect(plan1).not.toBeNull();
        expect(plan1.platform).toBe("wechat");
        expect(plan1.rows).toHaveLength(1);
        expect(plan1.skippedDuplicates).toBe(1);
        expect(plan1.skippedNonExpense).toBe(1);
        expect(plan1.skippedClosed).toBe(1);
        expect(plan1.rows[0].cells.find((c) => c.key === "amount")?.value).toBe("168.5");
        expect(plan1.rows[0].cells.find((c) => c.key === "category")?.value).toBe("food_sh");
        expect(plan1.rows[0].cells.find((c) => c.key === "note")?.value).toContain(`[bill:#${plan1.rows[0].hash}]`);

        // 二次导入同一账单应 100% 命中去重
        const existingHash = computeBillHash({ amount: 168.5, time: "2026-11-20 12:30:00", merchant: "山姆会员店" });
        expect(existingHash).toBe(plan1.rows[0].hash);
        const plan2 = planBillCsvImport(wechatCsv, [{ note: `[bill:#${existingHash}]` }])!;
        expect(plan2.rows).toHaveLength(0);
        expect(plan2.skippedDuplicates).toBe(2);

        // 支付宝表头识别与 UTF-8 decodeCsvBytes
        const alipayCsv = [
            "支付宝交易记录明细查询",
            "---------------------------------交易记录明细列表------------------------------------",
            "交易时间,交易分类,交易对方,对方账号,商品说明,收/支,金额,收/付款方式,交易状态,交易订单号,商家订单号,备注",
            "2026-11-23 19:15:00,餐饮美食,美团外卖,mt@ali,晚饭,支出,42.00,花呗,交易成功,ALI001,MA001,",
        ].join("\n");
        const decoded = decodeCsvBytes(new TextEncoder().encode(`\uFEFF${alipayCsv}`));
        const aliPlan = planBillCsvImport(decoded, [])!;
        expect(aliPlan.platform).toBe("alipay");
        expect(aliPlan.rows).toHaveLength(1);
        expect(aliPlan.rows[0].cells.find((c) => c.key === "channel")?.value).toBe("支付宝");
    });

    it("4. 高频模板扩展至购物/人情/保单/会员/车辆，并支持「复用上一条」", () => {
        for (const mod of ["shopping", "favors", "insurance", "memberships", "vehicles"]) {
            expect(getQuickTemplates(mod).length).toBeGreaterThanOrEqual(3);
        }
        saveLastQuickTemplate("shopping", { name: "有机鲜奶", category: "food_sh", amount: 28.5 });
        const last = getLastQuickTemplate("shopping");
        expect(last?.values.name).toBe("有机鲜奶");
        expect(last?.values.amount).toBe(28.5);
    });

    it("5. [60/30/7] 分段提醒接线 + 车保顺延 + 家务轮值「本轮轮到谁」+ 药箱断药先过期预警", async () => {
        // 5a. [60/30/7] 分段提醒接线
        const rt = defaultRuntime();
        const vehReminder60: Reminder = {
            id: "v1::vehicles.inspection",
            moduleId: "vehicles",
            ruleKey: "inspection",
            rowId: "v1",
            title: "车辆年检",
            dueDate: "2027-01-25",
            daysLeft: 55,
            level: "lead",
        };
        const schemaCatalog = { vehicles: VEHICLES_SCHEMA } as any;
        const firstFilter = filterPriorityReminders([vehReminder60], { schemaCatalog, runtime: rt });
        expect(firstFilter.map((r) => r.id)).toContain("v1::vehicles.inspection");

        const delivery = deliverPriorityReminderCard({
            reminders: [vehReminder60],
            settings: { ...defaultSettings(), silentFrom: 23, silentTo: 1 },
            runtime: rt,
            schemaCatalog,
            t: (k) => k,
            onOpenReminders: vi.fn(),
        }, new Date(2026, 10, 29, 10, 0));
        expect(delivery.delivered).toBe(true);
        expect(rt.notifiedStages?.["v1::vehicles.inspection"]).toEqual([60]);

        // 同一 60 天段位内不再重复唤醒；进入 30 天段位再次触发
        expect(filterPriorityReminders([vehReminder60], { schemaCatalog, runtime: rt })).toHaveLength(0);
        expect(
            filterPriorityReminders([{ ...vehReminder60, daysLeft: 28 }], { schemaCatalog, runtime: rt }),
        ).toHaveLength(1);

        // 完成后清理 notifiedStages
        const fakePlugin: any = {
            loadData: async () => rt,
            saveData: async () => undefined,
            runtime: rt,
        };
        await complete(fakePlugin, vehReminder60);
        expect(fakePlugin.runtime.notifiedStages?.["v1::vehicles.inspection"]).toBeUndefined();

        // 5b. 车保顺延推算
        const nextPlan = computeNextMaintenancePlan(
            { category: "routine", date: "2026-05-01", odometer: 10000, nextDate: "2026-11-01", nextOdometer: 15000 },
            "2026-11-29",
            15200,
        );
        expect(nextPlan.nextOdometer).toBe(20200);
        expect(nextPlan.nextDate > "2027-05-01").toBe(true);

        // 5c. 家务动态轮值「本轮轮到谁」
        avMockRows([
            {
                id: "ch-1",
                cells: {
                    "c-n": { type: "text", text: { content: "全屋扫拖" } },
                    "c-cycle": { type: "select", select: { content: "week" } },
                    "c-due": { type: "date", date: { content: new Date(2026, 10, 30).getTime(), isNotEmpty: true } },
                },
            },
        ]);
        const choreProvider = new SchemaLedgerProvider("chores", CHORES_SCHEMA, {
            settings: {
                ...defaultSettings(),
                members: [
                    { id: "m1", name: "爸爸", role: "self", createdAt: "" },
                    { id: "m2", name: "妈妈", role: "spouse", createdAt: "" },
                ],
            },
            getDbRef: () => ({ avId: "av-ch", columns: { name: "c-n", cycle: "c-cycle", due: "c-due", last_done: "c-last", member: "c-mem" } }),
            loadRowLogs: async () => ({
                "av-ch|ch-1": { chexecs: [{ date: "2026-11-23", memberId: "m1" }] },
            }),
        });
        const choreOut = await choreProvider.collect(new Date(2026, 10, 29));
        expect(choreOut).toHaveLength(1);
        expect(choreOut[0].title).toContain("本轮轮到：妈妈");
        expect(choreOut[0].memberId).toBe("m2");

        // 5d. 药箱断药与先过期预警
        avMockRows([
            {
                id: "med-invert",
                cells: {
                    "m-n": { type: "text", text: { content: "阿莫西林" } },
                    "m-qty": { type: "number", number: { content: 14, isNotEmpty: true } },
                    "m-th": { type: "number", number: { content: 2, isNotEmpty: true } },
                    "m-exp": { type: "date", date: { content: new Date(2026, 11, 3).getTime(), isNotEmpty: true } },
                    "m-note": { type: "text", text: { content: "每日2次，每次1粒" } },
                },
            },
        ]);
        const medProvider = new NumericRuleProvider("medicine", MEDICINE_SCHEMA, {
            settings: defaultSettings(),
            getDbRef: () => ({
                avId: "av-med",
                columns: { name: "m-n", stock_qty: "m-qty", low_stock_at: "m-th", expiry: "m-exp", note: "m-note" },
            }),
        });
        const medOut = await medProvider.collect(new Date(2026, 10, 29));
        expect(medOut.some((r) => r.ruleKey === "supply_invert")).toBe(true);
        expect(medOut.some((r) => r.ruleKey === "supply_critical")).toBe(true);
    });

    it("6. 跨插件人情幂等桥接与绑定人脉成员生日去重开关", async () => {
        (globalThis as any).window = globalThis;
        const proofPlugin = { name: "siyuan-home", loadData: async () => null, saveData: async () => undefined };
        (globalThis as any).siyuan = { ws: { app: { plugins: [proofPlugin] } } };
        initHomeBridgeCallerProof(proofPlugin);
        const recordExchange = vi.fn().mockResolvedValue({
            recorded: true,
            record: { id: "20261128000000-ex00001", externalRef: "favor:row-fav-1" },
        });
        (globalThis as any).LvContacts = {
            ensurePerson: vi.fn().mockResolvedValue({ docId: "doc-p1", name: "陈敏", created: false }),
            recordExchange,
            recordInteraction: vi.fn(),
        };

        let res: any;
        try {
            res = await syncFavorExchangeSafely({
                personRaw: "陈敏 [doc-p1]",
                direction: "out",
                amount: 800,
                category: "wedding",
                date: "2026-11-28",
                note: "新婚随礼",
                externalRef: "favor:row-fav-1",
            });
        } finally {
            clearHomeBridgeCallerProof(proofPlugin);
            delete (globalThis as any).siyuan;
        }
        expect(res).toEqual({ ok: true, mode: "exchange", personDocId: "doc-p1", personName: "陈敏" });
        expect(recordExchange).toHaveBeenCalledWith(expect.objectContaining({
            personDocId: "doc-p1",
            kind: "money",
            direction: "payable",
            description: "新婚随礼",
            amount: 800,
            occurredOn: "2026-11-28",
            externalRef: "favor:row-fav-1",
        }));

        // 绑定人脉 + 开启生日去重后，MembersProvider 跳过本端重复提醒
        avMockRows([
            { id: "av-m1", cells: { "k-n": { type: "text", text: { content: "妈妈" } }, "k-b": { type: "date", date: { content: new Date(1970, 11, 2).getTime(), isNotEmpty: true } } } },
            { id: "av-m2", cells: { "k-n": { type: "text", text: { content: "宝宝" } }, "k-b": { type: "date", date: { content: new Date(2020, 11, 2).getTime(), isNotEmpty: true } } } },
        ]);
        const memProvider = new MembersProvider({
            settings: {
                ...defaultSettings(),
                members: [
                    { id: "mom", name: "妈妈", role: "elder", avItemId: "av-m1", contactSnapshot: "妈妈 [doc-mom]", dedupeContactsBirthday: true, createdAt: "" },
                    { id: "kid", name: "宝宝", role: "child", avItemId: "av-m2", createdAt: "" },
                ],
            },
            getDbRef: () => ({ avId: "av-members", columns: { name: "k-n", birthday: "k-b", lunar: "k-l" } }),
        });
        const memOut = await memProvider.collect(new Date(2026, 10, 29));
        expect(memOut.map((r) => r.memberId)).toEqual(["kid"]);
    });

    it("7. UI 清晰化减噪 5 项源码契约与 CSS 红线全绿核验", () => {
        const railNav = fs.readFileSync(path.join(ROOT, "src/panels/tab-rail-nav.svelte"), "utf8");
        expect(railNav).toContain("people: false");
        expect(railNav).toContain("class:is-pinned={isPinned}");

        const modLib = fs.readFileSync(path.join(ROOT, "src/panels/screens/module-library.svelte"), "utf8");
        expect(modLib).toContain("lib.starterHead");
        expect(modLib).toContain("lib.tierCore");
        expect(modLib).toContain("lib.tierLight");

        const overview = fs.readFileSync(path.join(ROOT, "src/panels/screens/overview.svelte"), "utf8");
        expect(overview).not.toContain("lv-quick-mode-tabs");
        expect(overview).toContain("QUICK_PRESETS");
        expect(overview).toContain("hubQuickDraft");
        expect(overview).toContain('isGuest ? "***"');

        const toolbar = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger-toolbar.svelte"), "utf8");
        expect(toolbar).toContain("lv-menu-group-label");
        expect(toolbar).toContain("linkedMembers.length > 6");
        expect(toolbar).toContain("availableCategories.length > 6");

        const remBar = fs.readFileSync(path.join(ROOT, "src/panels/screens/reminder-controls-bar.svelte"), "utf8");
        expect(remBar).toContain("lv-hub-more");

        const drawer = fs.readFileSync(path.join(ROOT, "src/core/ledger-detail-drawer.ts"), "utf8");
        expect(drawer).toContain("drawer.menuGroupShare");
        expect(drawer).toContain("drawer.menuGroupSiyuan");
        expect(drawer).toContain("drawer.menuGroupRow");
        expect(drawer).not.toContain("lv-detail-open-direct");

        const compiledCss = sass.compile(path.join(ROOT, "src/index.scss")).css;
        expect(compiledCss).not.toContain(":has(");
        expect(compiledCss).not.toMatch(/^\s*:root\s*\{/m);
        for (const m of compiledCss.matchAll(/blur\(\s*(\d+(?:\.\d+)?)px\s*\)/g)) {
            expect(Number(m[1])).toBeLessThan(15);
        }
    });

    it("8. Neon 走查 P0/P1 根治回归：number/null 安全 trim、零动态 import('siyuan')、访客完整录入禁用", () => {
        const overview = fs.readFileSync(path.join(ROOT, "src/panels/screens/overview.svelte"), "utf8");
        expect(overview).not.toMatch(/\bquickAmount\.trim\s*\(/);
        expect(overview).toContain("String(quickAmount ?? \"\").trim()");
        expect(overview).toMatch(/disabled=\{isGuest\}\s+onclick=\{openQuickCaptureWithDraft\}/);

        const dataTab = fs.readFileSync(path.join(ROOT, "src/panels/settings-data-tab.svelte"), "utf8");
        expect(dataTab).toContain('import { Dialog } from "siyuan"');
        expect(dataTab).not.toMatch(/import\(\s*["']siyuan["']\s*\)/);

        const remTab = fs.readFileSync(path.join(ROOT, "src/panels/settings-reminders-tab.svelte"), "utf8");
        expect(remTab).not.toMatch(/\bcustomBudgetAmt\.trim\s*\(/);
        expect(remTab).toContain("String(customBudgetAmt ?? \"\").trim()");

        const settingsSvelte = fs.readFileSync(path.join(ROOT, "src/panels/settings.svelte"), "utf8");
        expect(settingsSvelte).toContain("String(v ?? \"\").trim()");
    });
});
