import { describe, it, expect, vi, afterEach } from "vitest";
import {
    findDuplicateLedgers,
    bindExistingDoc,
    healColumnMapping,
    discoverAndAdoptAllLedgers,
} from "@/core/provision-adoption";
import { setTransport } from "@/core/siyuan";
import type { HomeSettings } from "@/types";

describe("provision-adoption (历史台账发现、重名排查、智能接管与列自愈)", () => {
    afterEach(() => {
        setTransport(null);
    });

    it("findDuplicateLedgers 在缺少笔记本登记时安全返回空数组", async () => {
        const settings = {
            dbRefs: {},
        } as unknown as HomeSettings;

        const duplicates = await findDuplicateLedgers(settings);
        expect(duplicates).toEqual([]);
    });

    it("bindExistingDoc 输入非法文档 ID 时抛错防御", async () => {
        const settings = {
            dbRefs: {},
        } as unknown as HomeSettings;

        await expect(
            bindExistingDoc(settings, "certs", "", {} as any)
        ).rejects.toThrow("invalid document ID or link");
    });

    it("healColumnMapping 在无有效 avId 时优雅返回 undefined", async () => {
        const plugin = {
            settings: { dbRefs: {} },
        };
        const res = await healColumnMapping(plugin, "certs", "name");
        expect(res).toBeUndefined();
    });

    it("H1b S0：成员台账撕裂时接管流程默认冻结，不改 settings.dbRefs.members.avId", async () => {
        setTransport(async (endpoint: string, payload: any) => {
            if (endpoint === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "🏠 小驴管家", closed: false }] } };
            }
            if (endpoint === "/api/filetree/getHPathByID") return { code: 0, msg: "", data: "/02-小驴管家/台账 · 家庭成员" };
            if (endpoint === "/api/block/getBlockDOM") {
                return { code: 0, msg: "", data: { id: payload.id, dom: `<div data-type="NodeAttributeView" data-av-id="av-live" data-node-id="${payload.id}"></div>` } };
            }
            if (endpoint === "/api/query/sql") return { code: 0, msg: "", data: [] };
            return { code: 0, msg: "", data: null };
        });
        const settings = {
            enabledModules: ["members"],
            dbRefs: { members: { docId: "doc-1", avId: "av-old", avBlockId: "blk-1", columns: { name: "k1" } } },
        } as unknown as HomeSettings;
        const report = await discoverAndAdoptAllLedgers(settings, { members: { columns: [{ key: "name", type: "text" }], capture: ["name"] } } as any);
        expect(settings.dbRefs.members.avId).toBe("av-old");
        expect(report.issues.some((issue) => issue.message.includes("升级冻结"))).toBe(true);
        expect(report.adoptedCount).toBe(0);
    });

    it("H1b S0：显式 autoMemberReconcile 时不走冻结提示（保留逃生门）", async () => {
        setTransport(async (endpoint: string, payload: any) => {
            if (endpoint === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "🏠 小驴管家", closed: false }] } };
            }
            if (endpoint === "/api/filetree/getHPathByID") return { code: 0, msg: "", data: "/02-小驴管家/台账 · 家庭成员" };
            if (endpoint === "/api/block/getBlockDOM") {
                return { code: 0, msg: "", data: { id: payload.id, dom: `<div data-type="NodeAttributeView" data-av-id="av-live" data-node-id="${payload.id}"></div>` } };
            }
            if (endpoint === "/api/query/sql") return { code: 0, msg: "", data: [] };
            return { code: 0, msg: "", data: null };
        });
        const settings = {
            enabledModules: ["members"],
            migrationPolicy: { autoMemberReconcile: true },
            dbRefs: { members: { docId: "doc-1", avId: "av-old", avBlockId: "blk-1", columns: { name: "k1" } } },
        } as unknown as HomeSettings;
        const report = await discoverAndAdoptAllLedgers(settings, { members: { columns: [{ key: "name", type: "text" }], capture: ["name"] } } as any);
        expect(report.issues.some((issue) => issue.message.includes("升级冻结"))).toBe(false);
    });

    it("discoverAndAdoptAllLedgers 空模块列表返回空找回报告", async () => {
        setTransport(async (endpoint: string) => {
            if (endpoint === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "🏠 小驴管家", closed: false }] } };
            }
            return { code: 0, msg: "", data: {} };
        });

        const settings = {
            enabledModules: [],
            dbRefs: {},
        } as unknown as HomeSettings;

        const report = await discoverAndAdoptAllLedgers(settings, {});
        expect(report.adoptedCount).toBe(0);
        expect(report.alreadyReadyCount).toBe(0);
        expect(report.issues).toEqual([]);
    });
});

