/**
 * GitHub Issue #9 回归测试：家庭成员生日设置农历提醒不正确
 * 覆盖：
 * 1. 普通农历生日（birthdayInputMode="lunar"）
 * 2. 腊月跨公历年
 * 3. 正月跨年
 * 4. 农历闰月生日（D2）
 * 5. 小月三十与非闰年 02-29/02-30 兜底不溢出（D7）
 * 6. 今年已过滚转次年
 * 7. 成员保存/回显/AV 写入 + MembersProvider 扫描端到端
 * 8. 旧版公历锚点（birthdayLunar=true, birthdayInputMode=undefined）零静默改期兼容
 * 9. 闰月 2023-02-30 不确定建行（avRowCreatePending）指纹保存/归一化/匹配恢复完整闭环
 */
import { describe, it, expect, afterEach } from "vitest";
import { Lunar } from "lunar-typescript";
import { nextLunarAnniversary, lunarToSolar } from "@/core/hub/lunar-lazy";
import { buildReminder, localDateKey, nextOccurrence } from "@/core/hub/rule";
import { MembersProvider } from "@/core/hub/providers";
import { addMember, updateMember, backfillMemberLinks, colMsToLocalDate } from "@/core/members";
import { defaultSettings, normalizeImportedSettings } from "@/core/settings";
import { setTransport } from "@/core/siyuan";
import type { FamilyMember, HomeSettings, ReminderRuleSpec } from "@/types";

const solar = (y: number, m: number, d: number) => new Date(y, m - 1, d);
const birthdayRule: ReminderRuleSpec = { key: "birthday", field: "birthday", kind: "anniversary", leadDays: 30, lunarField: "lunar" };

describe("Issue #9: 农历生日与提醒周年换算", () => {
    afterEach(() => setTransport(null));

    it("1. 普通农历生日：1960-08-15 (lunar=true, birthdayInputMode='lunar') 按农历八月十五计算", async () => {
        const today = solar(2026, 9, 1);
        const r = await buildReminder(
            birthdayRule,
            "members",
            { rowId: "row-1", title: "外婆", fieldValue: "1960-08-15", lunar: true, birthdayInputMode: "lunar", memberId: "m1" },
            { today, leadOverride: 30 },
        );
        expect(r).not.toBeNull();
        expect(r!.dueDate).toBe("2026-09-25");
        expect(r!.daysLeft).toBe(24);
        expect(r!.lunar).toBe(true);
        const checkLunar = Lunar.fromDate(solar(2026, 9, 25));
        expect(checkLunar.getMonth()).toBe(8);
        expect(checkLunar.getDay()).toBe(15);

        const onDay = await buildReminder(
            birthdayRule,
            "members",
            { rowId: "row-1", title: "外婆", fieldValue: "1960-08-15", lunar: true, birthdayInputMode: "lunar", memberId: "m1" },
            { today: solar(2026, 9, 25), leadOverride: 30 },
        );
        expect(onDay!.dueDate).toBe("2026-09-25");
        expect(onDay!.daysLeft).toBe(0);
        expect(onDay!.level).toBe("soon");
    });

    it("2. 腊月跨公历年：农历腊月廿五 (1985-12-25) 在公历年底与次年初均精准命中次年 1/2 月", async () => {
        const decDue = await nextOccurrence(
            birthdayRule,
            { rowId: "r", title: "爸", fieldValue: "1985-12-25", lunar: true, birthdayInputMode: "lunar" },
            solar(2026, 12, 20),
        );
        expect(localDateKey(decDue!)).toBe("2027-02-01");

        const janRem = await buildReminder(
            birthdayRule,
            "members",
            { rowId: "r", title: "爸", fieldValue: "1985-12-25", lunar: true, birthdayInputMode: "lunar" },
            { today: solar(2027, 1, 20), leadOverride: 30 },
        );
        expect(janRem).not.toBeNull();
        expect(janRem!.dueDate).toBe("2027-02-01");
        expect(janRem!.daysLeft).toBe(12);

        const afterDue = await nextOccurrence(
            birthdayRule,
            { rowId: "r", title: "爸", fieldValue: "1985-12-25", lunar: true, birthdayInputMode: "lunar" },
            solar(2027, 2, 2),
        );
        expect(localDateKey(afterDue!)).toBe("2028-01-21");
    });

    it("3. 正月跨年：农历正月初五 (1990-01-05) 在春节前与年底跨年均准确", async () => {
        const beforeCny = await nextOccurrence(
            birthdayRule,
            { rowId: "r", title: "姐", fieldValue: "1990-01-05", lunar: true, birthdayInputMode: "lunar" },
            solar(2026, 1, 15),
        );
        expect(localDateKey(beforeCny!)).toBe("2026-02-21");

        const yearEnd = await nextOccurrence(
            birthdayRule,
            { rowId: "r", title: "姐", fieldValue: "1990-01-05", lunar: true, birthdayInputMode: "lunar" },
            solar(2026, 12, 25),
        );
        expect(localDateKey(yearEnd!)).toBe("2027-02-10");
    });

    it("4. 农历闰月生日：有该闰月之年走闰月，无闰月之年回退平月同日（D2）", async () => {
        const leapYearTarget = await nextOccurrence(
            birthdayRule,
            { rowId: "r", title: "哥", fieldValue: "2023-02-08", lunar: true, lunarLeap: true, birthdayInputMode: "lunar" },
            solar(2023, 2, 20),
        );
        expect(localDateKey(leapYearTarget!)).toBe("2023-03-29");
        expect(Lunar.fromDate(leapYearTarget!).getMonth()).toBe(-2);

        const normalYearTarget = await nextOccurrence(
            birthdayRule,
            { rowId: "r", title: "哥", fieldValue: "2023-02-08", lunar: true, lunarLeap: true, birthdayInputMode: "lunar" },
            solar(2026, 1, 1),
        );
        expect(localDateKey(normalYearTarget!)).toBe("2026-03-26");
        expect(Lunar.fromDate(normalYearTarget!).getMonth()).toBe(2);
    });

    it("5. 小月三十与非闰年 02-29/02-30 兜底：不溢出也不跳年（D7）", async () => {
        const d1230 = await nextOccurrence(
            birthdayRule,
            { rowId: "r", title: "叔", fieldValue: "1990-12-30", lunar: true, birthdayInputMode: "lunar" },
            solar(2026, 1, 20),
        );
        expect(localDateKey(d1230!)).toBe("2026-02-16");

        const d0229 = await nextOccurrence(
            birthdayRule,
            { rowId: "r", title: "姨", fieldValue: "1990-02-29", lunar: true, birthdayInputMode: "lunar" },
            solar(2026, 3, 1),
        );
        const l0229 = Lunar.fromDate(d0229!);
        expect(l0229.getMonth()).toBe(2);
        expect(l0229.getDay()).toBe(29);

        const d0230 = await nextOccurrence(
            birthdayRule,
            { rowId: "r", title: "舅", fieldValue: "1990-02-30", lunar: true, birthdayInputMode: "lunar" },
            solar(2026, 3, 1),
        );
        const l0230 = Lunar.fromDate(d0230!);
        expect(l0230.getMonth()).toBe(2);
        expect([29, 30]).toContain(l0230.getDay());
    });

    it("6. 今年农历生日已过 → 自动滚转到明年农历同日", async () => {
        const afterPassed = await nextLunarAnniversary(solar(1990, 8, 15), solar(2026, 9, 26), { mode: "lunar" });
        expect(afterPassed).toBeDefined();
        expect(localDateKey(afterPassed!)).toBe("2027-09-15");
        const l = Lunar.fromDate(afterPassed!);
        expect(l.getMonth()).toBe(8);
        expect(l.getDay()).toBe(15);
    });

    it("7. 成员保存/回显/AV 写入 + MembersProvider 扫描端到端无偏移", async () => {
        const avRows = new Map<string, Record<string, any>>();
        let seq = 0;
        const COLS = { name: "k-name", role: "k-role", birthday: "k-bday", lunar: "k-lunar" };
        setTransport(async (endpoint: string, payload: any) => {
            if (endpoint === "/api/av/getAttributeViewPrimaryKeyValues") {
                return { code: 0, msg: "", data: { rows: { values: [...avRows.keys()].map((id) => ({ id })) } } };
            }
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                const id = `row-${++seq}`;
                avRows.set(id, {});
                return { code: 0, msg: "", data: { doOperations: [{ action: "insertAttrViewBlock", id }] } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                avRows.get(payload.itemID)![payload.keyID] = payload.value;
                return { code: 0, msg: "", data: null };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: Object.entries(COLS).map(([k, id]) => ({ id, type: "text", name: k })),
                            rowCount: avRows.size,
                            rows: [...avRows.entries()].map(([id, cells]) => ({
                                id,
                                cells: Object.entries(cells).map(([keyID, value]) => ({ value: { keyID, ...value } })),
                            })),
                        },
                    },
                };
            }
            throw new Error("unexpected endpoint " + endpoint);
        });

        const store: Record<string, string> = {};
        const plugin = {
            loadData: async (n: string) => (store[n] ? JSON.parse(store[n]) : null),
            saveData: async (n: string, v: unknown) => { store[n] = JSON.stringify(v); },
        } as any;
        const st: HomeSettings = {
            ...defaultSettings(),
            members: [],
            dbRefs: { members: { avId: "av-members", columns: COLS } },
            leadOverrides: { "members.birthday": 30 },
        };

        const grandma: FamilyMember = {
            id: "mem-grandma",
            name: "外婆",
            role: "elder",
            birthday: "1960-08-15",
            lunarBirthday: true,
            birthdayInputMode: "lunar",
            createdAt: "2026-01-01T00:00:00Z",
        };
        await addMember(plugin, st, grandma);

        const saved: HomeSettings = JSON.parse(store["settings.json"]);
        expect(saved.members[0].birthday).toBe("1960-08-15");
        expect(saved.members[0].lunarBirthday).toBe(true);
        expect(saved.members[0].birthdayInputMode).toBe("lunar");
        const avDateMs = avRows.get(grandma.avItemId!)![COLS.birthday]?.date?.content;
        expect(colMsToLocalDate(avDateMs)).toBe("1960-08-15");

        await updateMember(plugin, st, { ...st.members[0], birthday: "1990-02-29", lunarBirthday: true, birthdayInputMode: "lunar" });
        expect(st.members[0].birthday).toBe("1990-02-29");

        const expected0229 = await lunarToSolar(2026, 2, 29);
        const provider = new MembersProvider({
            settings: st,
            getDbRef: () => st.dbRefs.members,
        });
        const reminders = await provider.collect(solar(2026, 4, 1));
        expect(reminders).toHaveLength(1);
        expect(reminders[0].dueDate).toBe(localDateKey(expected0229!));
        expect(reminders[0].lunar).toBe(true);
        expect(reminders[0].memberId).toBe("mem-grandma");
    });

    it("8. 旧版公历锚点零静默改期：2025-10-06（未标 birthdayInputMode）仍指向农历八月十五 2026-09-25", async () => {
        // 2025-10-06 公历 = 农历 2025 年八月十五；2026 年八月十五 = 公历 2026-09-25
        // 绝不能在升级后被静默改期成农历十月初六 (2026-11-14)
        const legacyOcc = await nextOccurrence(
            birthdayRule,
            { rowId: "row-legacy", title: "旧成员", fieldValue: "2025-10-06", lunar: true },
            solar(2026, 9, 1),
        );
        expect(localDateKey(legacyOcc!)).toBe("2026-09-25");

        const COLS = { name: "k-name", role: "k-role", birthday: "k-bday", lunar: "k-lunar" };
        setTransport(async (endpoint: string) => {
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: Object.entries(COLS).map(([k, id]) => ({ id, type: "text", name: k })),
                            rowCount: 1,
                            rows: [{
                                id: "row-legacy",
                                cells: [
                                    { value: { keyID: COLS.name, type: "text", text: { content: "旧成员" } } },
                                    { value: { keyID: COLS.role, type: "select", select: { content: "elder" } } },
                                    { value: { keyID: COLS.birthday, type: "date", date: { content: solar(2025, 10, 6).getTime(), isNotEmpty: true } } },
                                    { value: { keyID: COLS.lunar, type: "checkbox", checkbox: { checked: true } } },
                                ],
                            }],
                        },
                    },
                };
            }
            throw new Error("unexpected endpoint " + endpoint);
        });

        const st: HomeSettings = {
            ...defaultSettings(),
            members: [{
                id: "m-legacy",
                name: "旧成员",
                role: "elder",
                birthday: "2025-10-06",
                lunarBirthday: true,
                avItemId: "row-legacy",
                createdAt: "2025-10-06T00:00:00Z",
            }],
            dbRefs: { members: { avId: "av-members", columns: COLS } },
            leadOverrides: { "members.birthday": 30 },
        };
        const provider = new MembersProvider({ settings: st, getDbRef: () => st.dbRefs.members });
        const reminders = await provider.collect(solar(2026, 9, 1));
        expect(reminders).toHaveLength(1);
        expect(reminders[0].dueDate).toBe("2026-09-25");
        expect(reminders[0].daysLeft).toBe(24);
    });

    it("9. 闰月 2023-02-30 不确定建行快照与 settings 归一化保留 lunarLeap，回读精确匹配 2023-04-19", async () => {
        const avRows = new Map<string, Record<string, any>>();
        const COLS = { name: "k-name", role: "k-role", birthday: "k-bday", lunar: "k-lunar" };
        let dropNextAddResponse = true;
        setTransport(async (endpoint: string, payload: any) => {
            if (endpoint === "/api/av/getAttributeViewPrimaryKeyValues") {
                return { code: 0, msg: "", data: { rows: { values: [...avRows.keys()].map((id) => ({ id })) } } };
            }
            if (endpoint === "/api/av/addAttributeViewBlocks") {
                if (dropNextAddResponse) {
                    dropNextAddResponse = false;
                    // 模拟：服务端已写入（按闰二月 2023-02-30 -> 2023-04-19），但响应丢失
                    avRows.set("row-leap-committed", {
                        [COLS.name]: { type: "text", text: { content: "闰二月成员" } },
                        [COLS.role]: { type: "select", select: { content: "kin" } },
                        [COLS.birthday]: { type: "date", date: { content: solar(2023, 4, 19).getTime(), isNotEmpty: true } },
                        [COLS.lunar]: { type: "checkbox", checkbox: { checked: true } },
                    });
                    avRows.set("row-noise", {
                        [COLS.name]: { type: "text", text: { content: "干扰成员" } },
                    });
                    throw new TypeError("network response lost");
                }
                const id = `row-${avRows.size + 1}`;
                avRows.set(id, {});
                return { code: 0, msg: "", data: { doOperations: [{ action: "insertAttrViewBlock", id }] } };
            }
            if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                avRows.get(payload.itemID)![payload.keyID] = payload.value;
                return { code: 0, msg: "", data: null };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: Object.entries(COLS).map(([k, id]) => ({ id, type: "text", name: k })),
                            rowCount: avRows.size,
                            rows: [...avRows.entries()].map(([id, cells]) => ({
                                id,
                                cells: Object.entries(cells).map(([keyID, value]) => ({ value: { keyID, ...value } })),
                            })),
                        },
                    },
                };
            }
            throw new Error("unexpected endpoint " + endpoint);
        });

        const store: Record<string, string> = {};
        const plugin = {
            loadData: async (n: string) => (store[n] ? JSON.parse(store[n]) : null),
            saveData: async (n: string, v: unknown) => { store[n] = JSON.stringify(v); },
        } as any;
        const st: HomeSettings = {
            ...defaultSettings(),
            members: [],
            dbRefs: { members: { avId: "av-members", columns: COLS } },
        };

        const leapMember: FamilyMember = {
            id: "mem-leap-0230",
            name: "闰二月成员",
            role: "kin",
            birthday: "2023-02-30",
            lunarBirthday: true,
            lunarLeap: true,
            birthdayInputMode: "lunar",
            createdAt: "2026-01-01T00:00:00Z",
        };
        await addMember(plugin, st, leapMember);

        expect(st.members[0].avItemId).toBeUndefined();
        expect(st.members[0].avRowCreatePending?.fingerprint.lunarLeap).toBe(true);
        expect(st.members[0].avRowCreatePending?.fingerprint.birthdayInputMode).toBe("lunar");

        // 经过 settings.json 持久化反序列化 + normalizeImportedSettings 后不得丢失 lunarLeap
        const reloaded = normalizeImportedSettings(JSON.parse(store["settings.json"])).settings;
        expect(reloaded.members[0].avRowCreatePending?.fingerprint.lunarLeap).toBe(true);
        expect(reloaded.members[0].avRowCreatePending?.fingerprint.birthdayInputMode).toBe("lunar");

        const backfill = await backfillMemberLinks(plugin, reloaded);
        expect(backfill.linked).toEqual(["闰二月成员"]);
        expect(reloaded.members[0].avItemId).toBe("row-leap-committed");
        expect(reloaded.members[0].avRowCreatePending).toBeUndefined();
        expect(avRows.size).toBe(2);
    });
});
