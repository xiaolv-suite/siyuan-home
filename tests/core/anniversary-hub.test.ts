import { describe, expect, it } from "vitest";
import {
    anniversaryStageKey,
    anniversaryStageTone,
    buildContactEntries,
    buildContactPersonBirthdayEntries,
    buildFamilyEntries,
    buildMemberEntries,
    dedupeAnniversaryEntries,
    filterAnniversaryEntries,
    findAnniversaryReminderByExternalRef,
    groupAnniversaryEntriesByMonth,
    normalizeAnniversaryStages,
} from "@/core/anniversary-hub";
import { defaultSettings, normalizeContactLeadStages, normalizeContactMuted, normalizeFamilyAnniversaries } from "@/core/settings";
import type { FamilyAnniversary, FamilyMember, Reminder } from "@/types";

const TODAY = "2026-12-06";

function reminder(overrides: Partial<Reminder>): Reminder {
    return {
        id: "r1",
        moduleId: "members",
        ruleKey: "birthday",
        rowId: "20261206120000-abcdefg",
        title: "妈妈",
        dueDate: "2026-12-08",
        daysLeft: 2,
        level: "soon",
        ...overrides,
    } as Reminder;
}

function member(overrides: Partial<FamilyMember> = {}): FamilyMember {
    return {
        id: "m1",
        name: "妈妈",
        role: "elder",
        birthday: "1960-12-08",
        lunarBirthday: false,
        createdAt: "2026-01-01T00:00:00.000Z",
        ...overrides,
    };
}

function family(overrides: Partial<FamilyAnniversary> = {}): FamilyAnniversary {
    return {
        id: "fa1",
        title: "结婚纪念日",
        date: "2015-12-20",
        calendar: "solar",
        relation: "family",
        leadStages: [30, 14, 7, 1],
        createdAt: "2026-01-01T00:00:00.000Z",
        ...overrides,
    };
}

describe("anniversary-hub 纯投影", () => {
    it("多档节奏去重、降序并回退默认", () => {
        expect(normalizeAnniversaryStages([30, 14, 7, 1, 30, 0, -1, 400])).toEqual([30, 14, 7, 1]);
        expect(normalizeAnniversaryStages(undefined)).toEqual([30, 14, 7, 1]);
        expect(normalizeAnniversaryStages([])).toEqual([30, 14, 7, 1]);
    });

    it("阶段文案与语气按剩余天数递进", () => {
        expect(anniversaryStageKey(30)).toBe("anniv.stage30");
        expect(anniversaryStageKey(14)).toBe("anniv.stage14");
        expect(anniversaryStageKey(7)).toBe("anniv.stage7");
        expect(anniversaryStageKey(2)).toBe("anniv.stageUrgent");
        expect(anniversaryStageKey(1)).toBe("anniv.stage1");
        expect(anniversaryStageKey(0)).toBe("anniv.stageToday");
        expect(anniversaryStageTone(2)).toBe("urgent");
        expect(anniversaryStageTone(7)).toBe("soon");
        expect(anniversaryStageTone(14)).toBe("mid");
        expect(anniversaryStageTone(30)).toBe("early");
    });

    it("externalRef 支持精确 id、rowId 与 home: 前缀", () => {
        const reminder = {id: "family-fa1::members.family_anniversary", rowId: "family-fa1"} as Reminder;
        expect(findAnniversaryReminderByExternalRef([reminder], "family-fa1")?.rowId).toBe("family-fa1");
        expect(findAnniversaryReminderByExternalRef([reminder], "home:family-fa1::members.family_anniversary")?.id).toBe(reminder.id);
        expect(findAnniversaryReminderByExternalRef([reminder], "missing")).toBeUndefined();
    });

    it("成员生日映射：农历、静音、节奏、周年", () => {
        const entries = buildMemberEntries(
            [member({contactSnapshot: "妈妈 [20261206120000-doc0001]", leadStages: [14, 7], birthdayMuted: true})],
            [reminder({leadStages: [30, 14, 7, 1]})],
        );
        expect(entries).toHaveLength(1);
        expect(entries[0]).toMatchObject({
            source: "member",
            name: "妈妈",
            titleKey: "anniv.birthday",
            group: "family",
            nextDateKey: "2026-12-08",
            daysUntil: 2,
            leadStages: [14, 7],
            muted: true,
            personDocId: "20261206120000-doc0001",
        });
    });

    it("静音条目在没有扫描提醒时仍保留在二级页，并带静音标记", () => {
        const members = buildMemberEntries([member({birthdayMuted: true})], [], new Date(2026, 11, 6));
        expect(members).toHaveLength(1);
        expect(members[0]).toMatchObject({muted: true, nextDateKey: "2026-12-08"});
        const families = buildFamilyEntries([family({muted: true})], [], new Date(2026, 11, 6));
        expect(families).toHaveLength(1);
        expect(families[0].muted).toBe(true);
    });

    it("家庭纪念日映射：公历周年与备注", () => {
        const entries = buildFamilyEntries(
            [family({note: "订临江餐厅"})],
            [reminder({ruleKey: "family_anniversary", rowId: "family-fa1", dueDate: "2026-12-20", daysLeft: 14, level: "mid"})],
        );
        expect(entries).toHaveLength(1);
        expect(entries[0]).toMatchObject({
            source: "family",
            name: "结婚纪念日",
            titleKey: "anniv.anniversary",
            group: "family",
            daysUntil: 14,
            note: "订临江餐厅",
            yearsCount: 11,
        });
    });

    it("人脉只读摘要映射：节奏、客户分组与礼物摘要", () => {
        const entries = buildContactEntries([
            {
                id: "a1",
                personDocId: "20261206120000-doc0002",
                personName: "王总",
                title: "合作三周年",
                category: "anniversary",
                nextDateKey: "2026-12-28",
                daysUntil: 22,
                isLunar: false,
                remindOffsets: [30, 14],
                group: "client",
                likes: "茶具",
                avoid: "不抽烟",
            },
        ], {
            enabledModules: [],
            members: [],
            leadOverrides: {},
            notifyHour: 8,
            silentFrom: 22,
            silentTo: 8,
            dbRefs: {},
            contactLeadStages: {},
            contactMuted: {},
        });
        expect(entries[0]).toMatchObject({
            source: "contact",
            name: "王总",
            group: "client",
            leadStages: [30, 14],
            personDocId: "20261206120000-doc0002",
            gift: {likes: "茶具", avoid: "不抽烟"},
        });
    });

    it("联系人通过 contactSnapshot 与家庭成员去重，并合并只读摘要", () => {
        const memberEntry = buildMemberEntries(
            [member({contactSnapshot: "妈妈 [20261206120000-doc0001]"})],
            [reminder()],
        )[0];
        const contactEntry = buildContactEntries([{
            id: "c1",
            personDocId: "20261206120000-doc0001",
            personName: "妈妈",
            title: "生日",
            category: "birthday",
            nextDateKey: "2026-12-08",
            daysUntil: 2,
            likes: "香薰",
        }], {enabledModules: [], members: [], leadOverrides: {}, notifyHour: 8, silentFrom: 22, silentTo: 8, dbRefs: {}})[0];
        const deduped = dedupeAnniversaryEntries([memberEntry, contactEntry]);
        expect(deduped).toHaveLength(1);
        expect(deduped[0].source).toBe("member");
        expect(deduped[0].gift).toEqual({likes: "香薰"});
    });

    it("无 contactSnapshot 时按名称+日期去重", () => {
        const a = buildMemberEntries([member()], [reminder()])[0];
        const b = buildContactEntries([{
            id: "c1",
            personDocId: "20261206120000-doc0003",
            personName: "妈妈",
            title: "生日",
            category: "birthday",
            nextDateKey: "2026-12-08",
            daysUntil: 2,
        }], {enabledModules: [], members: [], leadOverrides: {}, notifyHour: 8, silentFrom: 22, silentTo: 8, dbRefs: {}})[0];
        expect(dedupeAnniversaryEntries([a, b])).toHaveLength(1);
    });

    it("同一联系人的生日与同日多个纪念日全部保留", () => {
        const entries = buildContactEntries([
            {
                id: "birthday",
                personDocId: "20261206120000-doc0002",
                personName: "王总",
                title: "生日",
                category: "birthday",
                nextDateKey: "2026-12-08",
                daysUntil: 2,
            },
            {
                id: "wedding",
                personDocId: "20261206120000-doc0002",
                personName: "王总",
                title: "结婚纪念",
                category: "wedding",
                nextDateKey: "2026-12-08",
                daysUntil: 2,
            },
            {
                id: "acquaintance",
                personDocId: "20261206120000-doc0002",
                personName: "王总",
                title: "相识纪念",
                category: "acquaintance",
                nextDateKey: "2026-12-08",
                daysUntil: 2,
            },
        ], defaultSettings());
        expect(entries).toHaveLength(3);
        expect(dedupeAnniversaryEntries(entries)).toHaveLength(3);
    });

    it("联系人主档生日投影：公历/农历，并按 contactSnapshot 与成员合并", () => {
        const people = [
            {
                docId: "20261206120000-doc0001", itemId: "i1", name: "妈妈", group: "家人", tags: [],
                birthday: "1960-12-08",
            },
            {
                docId: "20261206120000-doc0002", itemId: "i2", name: "王总", group: "客户", tags: [],
                birthday: "1990-08-15", isLunar: true,
            },
        ];
        const memberEntry = buildMemberEntries(
            [member({contactSnapshot: "妈妈 [20261206120000-doc0001]"})],
            [],
            new Date(2026, 11, 6),
        )[0];
        const birthdayEntries = buildContactPersonBirthdayEntries(people, defaultSettings(), new Date(2026, 11, 6));
        expect(birthdayEntries).toHaveLength(2);
        const deduped = dedupeAnniversaryEntries([memberEntry, ...birthdayEntries]);
        expect(deduped).toHaveLength(2);
        expect(deduped.find((entry) => entry.personDocId === "20261206120000-doc0001")?.source).toBe("member");
        expect(deduped.find((entry) => entry.personDocId === "20261206120000-doc0002")).toMatchObject({
            source: "contact",
            kind: "birthday",
            isLunar: true,
            group: "client",
        });
    });

    it("筛选与按月分组", () => {
        const entries = [
            buildMemberEntries([member()], [reminder()])[0],
            buildFamilyEntries([family()], [reminder({ruleKey: "family_anniversary", rowId: "family-fa1", dueDate: "2026-12-20", daysLeft: 14})])[0],
        ];
        expect(filterAnniversaryEntries(entries, "family")).toHaveLength(2);
        expect(filterAnniversaryEntries(entries, "client")).toHaveLength(0);
        const groups = groupAnniversaryEntriesByMonth(entries);
        expect(groups).toHaveLength(1);
        expect(groups[0].monthKey).toBe("2026-12");
    });
});

describe("settings 纪念日清洗", () => {
    it("保留合法公历/农历，剔除坏日期与重复 id", () => {
        const list = normalizeFamilyAnniversaries([
            family({id: "fa1", title: "结婚纪念日", date: "2015-12-20"}),
            family({id: "fa1", title: "重复", date: "2020-01-01"}),
            family({id: "fa2", title: "农历生日", date: "2000-08-15", calendar: "lunar", lunarLeap: true, relation: "friend"}),
            family({id: "fa3", title: "坏日期", date: "2026-02-30"}),
            family({id: "fa4", title: "", date: "2026-01-01"}),
        ]);
        expect(list).toHaveLength(2);
        expect(list[0].title).toBe("结婚纪念日");
        expect(list[1]).toMatchObject({calendar: "lunar", lunarLeap: true, relation: "friend"});
    });

    it("联系人偏好只保留合法节奏与布尔静音", () => {
        expect(normalizeContactLeadStages({a: [14, 7], b: "x", c: [], d: [0, -1], e: [999], f: [999, 14]}))
            .toEqual({a: [14, 7], f: [14]});
        expect(normalizeContactMuted({a: true, b: "yes", c: false})).toEqual({a: true, c: false});
    });
});
