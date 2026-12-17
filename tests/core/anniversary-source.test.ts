import { afterEach, describe, expect, it } from "vitest";
import { loadAnniversaryEntries } from "@/core/anniversary-source";
import { defaultSettings } from "@/core/settings";
import type { HomePluginLike } from "@/types/plugin";

function pluginLike(overrides: Record<string, unknown> = {}): HomePluginLike {
    return {
        // M-16：新装默认 false；本文件其余用例沿用老用户 opt-in=true 验证聚合/降级路径。
        settings: { ...defaultSettings(), aggregateContactAnniversaries: true },
        scan: undefined,
        ...overrides,
    } as unknown as HomePluginLike;
}

afterEach(() => {
    delete (globalThis as Record<string, unknown>).LvContacts;
    delete (globalThis as Record<string, unknown>).lvContacts;
});

describe("纪念日来源：人脉只读聚合与降级", () => {
    it("开关关闭时完全不探测人脉", async () => {
        (globalThis as Record<string, unknown>).LvContacts = {
            getUpcomingAnniversaries: async () => {
                throw new Error("should not be called");
            },
        };
        const plugin = pluginLike();
        plugin.settings.aggregateContactAnniversaries = false;
        const result = await loadAnniversaryEntries(plugin);
        expect(result.contactsStatus).toBe("off");
        expect(result.entries).toEqual([]);
    });

    it("人脉未安装或未开放能力时静默降级", async () => {
        const plugin = pluginLike();
        expect((await loadAnniversaryEntries(plugin)).contactsStatus).toBe("unsupported");
        (globalThis as Record<string, unknown>).LvContacts = { getFacts: async () => [] };
        expect((await loadAnniversaryEntries(plugin)).contactsStatus).toBe("unsupported");
    });

    it("人脉就绪时合并只读摘要并请求 365 天窗口", async () => {
        let requestedWindow: number | undefined;
        (globalThis as Record<string, unknown>).LvContacts = {
            getUpcomingAnniversaries: async (windowDays?: number) => {
                requestedWindow = windowDays;
                return [{
                id: "a1",
                personDocId: "20261206120000-doc0001",
                personName: "王总",
                title: "合作三周年",
                category: "anniversary",
                nextDateKey: "2026-12-28",
                daysUntil: 22,
                group: "client",
                likes: "茶具",
                }];
            },
        };
        const result = await loadAnniversaryEntries(pluginLike());
        expect(requestedWindow).toBe(365);
        expect(result.contactsStatus).toBe("ready");
        expect(result.entries).toHaveLength(1);
        expect(result.entries[0]).toMatchObject({
            source: "contact",
            name: "王总",
            group: "client",
            gift: {likes: "茶具"},
        });
    });

    it("searchPeople 人脉生日投影：公历/农历，且与成员 contactSnapshot 合并", async () => {
        let requestedWindow: number | undefined;
        (globalThis as Record<string, unknown>).LvContacts = {
            getUpcomingAnniversaries: async (windowDays?: number) => {
                requestedWindow = windowDays;
                return [];
            },
            searchPeople: async (keyword?: string) => {
                expect(keyword).toBe("");
                return [
                    {
                        docId: "20261206120000-doc0001", itemId: "i1", name: "妈妈", group: "家人", tags: [],
                        birthday: "1960-12-08",
                    },
                    {
                        docId: "20261206120000-doc0002", itemId: "i2", name: "王总", group: "客户", tags: [],
                        birthday: "1990-08-15", isLunar: true,
                    },
                ];
            },
        };
        const plugin = pluginLike({
            settings: {
                ...defaultSettings(),
                aggregateContactAnniversaries: true,
                members: [{
                    id: "m1",
                    name: "妈妈",
                    role: "elder",
                    birthday: "1960-12-08",
                    lunarBirthday: false,
                    contactSnapshot: "妈妈 [20261206120000-doc0001]",
                    createdAt: "2026-01-01T00:00:00.000Z",
                }],
            },
        });
        const result = await loadAnniversaryEntries(plugin);
        expect(requestedWindow).toBe(365);
        expect(result.contactsStatus).toBe("ready");
        expect(result.entries).toHaveLength(2);
        expect(result.entries.find((entry) => entry.personDocId === "20261206120000-doc0001")?.source).toBe("member");
        expect(result.entries.find((entry) => entry.personDocId === "20261206120000-doc0002")).toMatchObject({
            source: "contact",
            kind: "birthday",
            isLunar: true,
            group: "client",
        });
    });

    it("人脉只有 searchPeople 时仍返回联系人生日", async () => {
        (globalThis as Record<string, unknown>).LvContacts = {
            searchPeople: async () => [{
                docId: "20261206120000-doc0003", itemId: "i3", name: "李工", group: "朋友", tags: [],
                birthday: "1992-03-04",
            }],
        };
        const result = await loadAnniversaryEntries(pluginLike());
        expect(result.contactsStatus).toBe("ready");
        expect(result.entries).toHaveLength(1);
        expect(result.entries[0]).toMatchObject({
            source: "contact",
            name: "李工",
            kind: "birthday",
            group: "friend",
        });
    });

    it("人脉调用失败时保留本地条目并标记 error", async () => {
        (globalThis as Record<string, unknown>).LvContacts = {
            getUpcomingAnniversaries: async () => {
                throw new Error("boom");
            },
        };
        const result = await loadAnniversaryEntries(pluginLike());
        expect(result.contactsStatus).toBe("error");
        expect(result.entries).toEqual([]);
    });
});
