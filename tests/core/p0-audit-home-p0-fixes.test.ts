/**
 * 2026-12-16 审计 P0 回归（小驴管家）：
 * - M-03 实体迁移退役后 rowlog 写入失败不得剔除 rowlogs.json 副本，错误可见且可重试；
 * - M-04 活动流 rowlog 明细脱敏（vitals.note/原始读数）；
 * - M-04 罗盘穿透搜索 searchHomeItems 健康/育儿提醒标题按 GJ4 脱敏。
 */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, vi, afterEach } from "vitest";
import { setTransport } from "@/core/siyuan";
import { canGuestViewActivityRecord } from "@/core/guest-redaction";
import {
    clearLastQuickTemplates,
    getLastQuickTemplate,
    saveLastQuickTemplate,
} from "@/core/quick-templates";
import {
    ENTITY_DOC_ATTR_ROWLOGS,
    decodeEntityRowLogAttr,
    encodeEntityRowLogAttr,
} from "@/core/entity-doc-binding";
import {
    RowLogEntitySyncError,
    ROWLOGS_NAME,
    ROWLOGS_RETIREMENT_META_NAME,
    appendEntry,
    loadRowLogs,
    logKey,
    saveRowLogs,
    updateRowLogs,
} from "@/core/rowlog";
import { projectRowLogActivities } from "@/core/activity";
import { LaunchpadController } from "@/core/hub/launchpad-controller";

function clone<T>(value: T): T {
    return value === undefined ? value : JSON.parse(JSON.stringify(value));
}

afterEach(() => {
    setTransport(null);
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

function createRetiredEntityHarness() {
    const key = logKey("av-certs", "row-idcard");
    const oldLog = { checks: [{ date: "2026-10-01", result: "已核验", at: "2026-10-01T08:00:00Z" }] };
    const store: Record<string, any> = {
        [ROWLOGS_NAME]: { [key]: clone(oldLog) },
        [ROWLOGS_RETIREMENT_META_NAME]: {
            schemaVersion: 1,
            retiredAt: "2026-11-01T00:00:00.000Z",
            retiredModules: ["certs"],
            retiredAvIds: ["av-certs"],
            backupFile: "",
            backupSha256: "",
            expiresAt: "2027-01-01T00:00:00.000Z",
            preservedKeysCount: 0,
        },
    };
    const attrs: Record<string, string> = {
        "custom-lv-source": "siyuan-home",
        "custom-lv-av-id": "av-certs",
        "custom-lv-entity-id": "row-idcard",
        [ENTITY_DOC_ATTR_ROWLOGS]: encodeEntityRowLogAttr(oldLog as any),
    };
    let failSetAttrs = true;
    let failGetAttrs = false;
    let sqlRowsOverride: any[] | null = null;
    const ialText = () =>
        `{: id="doc-idcard" ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`;
    const transport = async (endpoint: string, body: any) => {
        if (endpoint === "/api/query/sql") {
            if (sqlRowsOverride) return { code: 0, data: sqlRowsOverride };
            return { code: 0, data: [{ id: "doc-idcard", ial: ialText() }] };
        }
        if (endpoint === "/api/attr/setBlockAttrs") {
            if (failSetAttrs) return { code: -1, msg: "sync locked" };
            for (const [k, v] of Object.entries(body.attrs ?? {})) attrs[k] = String(v);
            return { code: 0, data: null };
        }
        if (endpoint === "/api/attr/getBlockAttrs") {
            if (failGetAttrs) return { code: -1, msg: "attrs unavailable" };
            return { code: 0, data: { ...attrs } };
        }
        if (endpoint === "/api/block/getChildBlocks") return { code: 0, data: [] };
        return { code: 0, data: null };
    };
    const createPlugin = () =>
        ({
            app: { mock: true },
            runtime: { guestModeActive: false },
            settings: { dbRefs: { certs: { avId: "av-certs" } }, members: [] },
            loadData: vi.fn(async (name: string) => (store[name] === undefined ? null : clone(store[name]))),
            saveData: vi.fn(async (name: string, val: any) => {
                if (val === null || val === undefined) delete store[name];
                else store[name] = clone(val);
            }),
            i18nText: (k: string) => k,
        }) as any;
    return {
        key,
        oldLog,
        store,
        attrs,
        createPlugin,
        transport,
        setFailSetAttrs: (value: boolean) => {
            failSetAttrs = value;
        },
        setFailGetAttrs: (value: boolean) => {
            failGetAttrs = value;
        },
        setSqlRows: (rows: any[] | null) => {
            sqlRowsOverride = rows;
        },
    };
}

describe("2026-12-16 审计 P0 修复（小驴管家）", () => {
    it("M-03 实体 rowlog 写入失败：错误可见、rowlogs.json 保留副本、重启不丢、恢复后可重试同步", async () => {
        const h = createRetiredEntityHarness();
        setTransport(h.transport);
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const plugin = h.createPlugin();
        const newEntry = { date: "2026-12-16", result: "再次核验通过", at: "2026-12-16T01:00:00Z" };

        const err = await updateRowLogs(plugin, (cur: any) =>
            appendEntry(cur, "av-certs", "row-idcard", "checks", newEntry),
        ).catch((e) => e);

        expect(err).toBeInstanceOf(RowLogEntitySyncError);
        expect((err as RowLogEntitySyncError).failedKeys).toEqual([h.key]);
        expect(warn).toHaveBeenCalled();
        // 写失败不得把 key 从 rowlogs.json 剔除：新旧流水都在降级副本里
        const legacyAfterFail = h.store[ROWLOGS_NAME];
        expect(legacyAfterFail[h.key]).toBeDefined();
        expect(legacyAfterFail[h.key].checks).toHaveLength(2);
        expect(legacyAfterFail[h.key].checks).toEqual(expect.arrayContaining([expect.objectContaining(newEntry)]));

        // 模拟重启/重载：新增流水仍可完整读回
        const restarted = h.createPlugin();
        const loaded = await loadRowLogs(restarted);
        expect(loaded[h.key]?.checks).toEqual(expect.arrayContaining([expect.objectContaining(newEntry)]));

        // 故障恢复后再次保存：待重试队列自动把实体文档补齐，并从 rowlogs.json 安全退役
        h.setFailSetAttrs(false);
        await saveRowLogs(restarted, loaded);
        expect(h.store[ROWLOGS_NAME][h.key]).toBeUndefined();
        const decoded = decodeEntityRowLogAttr(h.attrs[ENTITY_DOC_ATTR_ROWLOGS]);
        expect(decoded?.checks).toHaveLength(2);
        expect(decoded?.checks).toEqual(expect.arrayContaining([expect.objectContaining(newEntry)]));
    });

    it("M-03 实体 rowlog 读取失败：保留 rowlogs.json 旧副本并输出告警，不静默丢失", async () => {
        const h = createRetiredEntityHarness();
        setTransport(h.transport);
        h.setFailGetAttrs(true);
        h.setSqlRows([
            {
                id: "doc-idcard",
                ial: `{: id="doc-idcard" custom-lv-source="siyuan-home" custom-lv-av-id="av-certs" custom-lv-entity-id="row-idcard" custom-lv-rowlogs="not-json" }`,
            },
        ]);
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const loaded = await loadRowLogs(h.createPlugin());
        expect(loaded[h.key]?.checks).toEqual(h.oldLog.checks);
        expect(warn).toHaveBeenCalledWith(
            expect.stringContaining("rowlog entity read failed"),
            expect.anything(),
        );
    });

    it("M-04 活动流 rowlog 投影：健康体征 note/读数从 details 与序列化结果中剔除，非健康模块不误伤", () => {
        const rawNote = "复查：CT示右肺下叶结节 8mm";
        const logs: any = {
            "av-health|h-1": {
                vitals: [{
                    date: "2026-12-10",
                    type: "bp",
                    val1: 118,
                    val2: 76,
                    pulse: 72,
                    note: rawNote,
                    at: "2026-12-10T08:00:00.000Z",
                }],
            },
            "av-parenting|p-1": {
                chexecs: [{
                    date: "2026-12-10",
                    points: 1,
                    note: "疫苗：麻腮风第2剂（儿童医院）",
                    at: "2026-12-10T09:00:00.000Z",
                }],
            },
            "av-shopping|s-1": {
                chexecs: [{
                    date: "2026-12-10",
                    points: 3,
                    note: "超市采购备注",
                    at: "2026-12-10T10:00:00.000Z",
                }],
            },
        };
        const health = projectRowLogActivities({
            moduleId: "health",
            avId: "av-health",
            rows: [{ itemID: "h-1", cells: { "h-name": { type: "block", block: { content: "【示例】合成儿童发热就诊" } } } }],
            columns: { name: "h-name" },
            logs,
        });
        expect(health.records).toHaveLength(1);
        expect(health.records[0].title).toBe("健康提醒（明细已隐藏）");
        expect(health.records[0].details).toEqual([]);
        expect(JSON.stringify(health.records[0].details)).not.toMatch(/118|76|72|结节/);

        const parenting = projectRowLogActivities({
            moduleId: "parenting",
            avId: "av-parenting",
            rows: [{ itemID: "p-1", cells: { "p-name": { type: "block", block: { content: "疫苗：麻腮风第2剂（儿童医院）" } } } }],
            columns: { name: "p-name" },
            logs,
        });
        expect(parenting.records[0].title).toBe("育儿记录提醒（明细已隐藏）");
        expect(JSON.stringify(parenting.records[0])).not.toContain("麻腮风");
        expect(parenting.records[0].details).toEqual([{ key: "points", value: "1" }]);

        const shopping = projectRowLogActivities({
            moduleId: "shopping",
            avId: "av-shopping",
            rows: [{ itemID: "s-1", cells: { "s-name": { type: "block", block: { content: "超市采购清单" } } } }],
            columns: { name: "s-name" },
            logs,
        });
        expect(shopping.records[0].details).toEqual([
            { key: "points", value: "3" },
            { key: "note", value: "超市采购备注" },
        ]);
    });

    it("M-04 罗盘穿透搜索：健康/育儿提醒标题与片段均按 GJ4 脱敏，访客态不可按原文匹配", () => {
        const reminders = [
            { id: "r-health", moduleId: "health", title: "复查：CT示右肺下叶结节 8mm", dueDate: "2026-12-20", daysLeft: 4 },
            { id: "r-parenting", moduleId: "parenting", title: "疫苗：麻腮风第2剂（儿童医院）", dueDate: "2026-12-21", daysLeft: 5 },
            { id: "r-cert", moduleId: "certs", title: "居民身份证", dueDate: "2026-12-30", daysLeft: 14 },
        ];
        const plugin: any = {
            runtime: { guestModeActive: false, memos: [] },
            scan: { reminders },
            settings: { members: [] },
            i18nText: (k: string) => k,
            showTab: vi.fn(),
            openRemindersScreen: vi.fn(),
            openModuleTab: vi.fn(),
        };
        const ctrl = new LaunchpadController(plugin);

        const healthHits = ctrl.searchHomeItems("CT");
        expect(healthHits.map((i) => i.id)).toEqual(["home:rem:r-health"]);
        expect(healthHits[0].title).toBe("健康提醒（明细已隐藏）");
        expect(healthHits[0].category).toBe("健康");
        expect((healthHits[0] as any).privacySafe).toBe(true);
        expect(JSON.stringify(healthHits)).not.toContain("CT示");
        expect(JSON.stringify(healthHits)).not.toContain("结节");

        const parentingHits = ctrl.searchHomeItems("麻腮风");
        expect(parentingHits).toHaveLength(1);
        expect(parentingHits[0].title).toBe("育儿记录提醒（明细已隐藏）");
        expect(parentingHits[0].category).toBe("育儿");
        expect(JSON.stringify(parentingHits)).not.toContain("麻腮风");

        const certHits = ctrl.searchHomeItems("身份证");
        expect(certHits[0].title).toBe("居民身份证");
        expect(certHits[0].category).toBe("证件");
        expect((certHits[0] as any).privacySafe).toBeUndefined();

        plugin.runtime.guestModeActive = true;
        expect(ctrl.searchHomeItems("CT示").find((i) => i.id === "home:rem:r-health")).toBeUndefined();
        expect(ctrl.searchHomeItems("麻腮风").find((i) => i.id === "home:rem:r-parenting")).toBeUndefined();
    });

    it("M-15 访客活动流：洞察/模块下拉/跳转统一走白名单与成员名脱敏", () => {
        expect(canGuestViewActivityRecord({ moduleId: "health" }, true)).toBe(false);
        expect(canGuestViewActivityRecord({ moduleId: "parenting" }, true)).toBe(false);
        expect(canGuestViewActivityRecord({ moduleId: "shopping" }, true)).toBe(false);
        expect(canGuestViewActivityRecord({ moduleId: "medicine" }, true)).toBe(true);
        expect(canGuestViewActivityRecord({ moduleId: "health" }, false)).toBe(true);
        const src = fs.readFileSync(path.resolve(__dirname, "../../src/panels/activity-feed.svelte"), "utf8");
        expect(src).toContain('import { canGuestViewActivityRecord, maskDisplayNameForGuest } from "@/core/guest-redaction"');
        expect(src).toMatch(/const visibleRecords = \$derived\(\(snapshot\?\.records \?\? \[\]\)\.filter\(\(record\) => canGuestViewActivityRecord\(record, isGuest\)\)\)/);
        expect(src).toMatch(/const moduleOptions = \$derived\.by\(\(\) => \{[\s\S]{0,180}visibleRecords/);
        expect(src).toContain("const input = visibleRecords.map");
        expect(src).toContain("const knownModules = [...new Set(visibleRecords.map");
        expect(src).toContain("visibleRecords.find((record) => record.memberId === memberId)");
        expect(src).toContain("maskDisplayNameForGuest(raw)");
    });

    it("M-15 快速记录缓存：健康等敏感模块与字段不落 localStorage，旧明文自动清理，带 TTL 且有清除入口", () => {
        const storage = new Map<string, string>();
        vi.stubGlobal("localStorage", {
            getItem: (k: string) => (storage.has(k) ? storage.get(k)! : null),
            setItem: (k: string, v: string) => {
                storage.set(k, String(v));
            },
            removeItem: (k: string) => {
                storage.delete(k);
            },
            clear: () => storage.clear(),
        });
        clearLastQuickTemplates();

        // 敏感模块完全不缓存（健康标题/备注不落盘也不进内存）
        saveLastQuickTemplate("health", { name: "复查：CT示右肺下叶结节 8mm", note: "CT示结节" });
        expect(getLastQuickTemplate("health")).toBeUndefined();
        expect(storage.get("lv_home_last_quick_tpl_v1")).toBeUndefined();

        // 普通模块持久化非敏感字段，敏感键被剔除
        saveLastQuickTemplate("shopping", {
            name: "有机鲜奶",
            category: "food_sh",
            amount: 28.5,
            phone: "13812345678",
            note: "门禁密码",
        });
        const raw = storage.get("lv_home_last_quick_tpl_v1")!;
        expect(raw).toContain("有机鲜奶");
        expect(raw).not.toContain("13812345678");
        expect(raw).not.toContain("门禁密码");
        expect(getLastQuickTemplate("shopping")?.values).toMatchObject({ name: "有机鲜奶", amount: 28.5 });

        // 旧版本遗留（无 savedAt）与敏感模块明文在读取时自动清理
        clearLastQuickTemplates();
        storage.set("lv_home_last_quick_tpl_v1", JSON.stringify({
            health: { id: "__last_health", label: "复用", icon: "🔁", values: { name: "复查：CT示结节" } },
            shopping: { id: "__last_shopping", label: "复用：有机鲜奶", icon: "🔁", values: { name: "有机鲜奶" }, savedAt: Date.now() },
            stock: { id: "__last_stock", label: "复用：纸巾", icon: "🔁", values: { name: "抽纸" } },
        }));
        expect(getLastQuickTemplate("shopping")?.values.name).toBe("有机鲜奶");
        const purged = JSON.parse(storage.get("lv_home_last_quick_tpl_v1")!);
        expect(purged.health).toBeUndefined();
        expect(purged.stock).toBeUndefined();
        expect(purged.shopping).toBeDefined();

        // 超过 24h TTL 自动失效并被清除
        clearLastQuickTemplates();
        storage.set("lv_home_last_quick_tpl_v1", JSON.stringify({
            vehicles: { id: "__last_vehicles", label: "复用：家用 SUV", icon: "🔁", values: { name: "家用 SUV" }, savedAt: Date.now() - 25 * 60 * 60 * 1000 },
        }));
        expect(getLastQuickTemplate("vehicles")).toBeUndefined();
        expect(storage.has("lv_home_last_quick_tpl_v1")).toBe(false);

        // 卸载时清理缓存键
        const indexSrc = fs.readFileSync(path.resolve(__dirname, "../../src/index.ts"), "utf8");
        expect(indexSrc).toContain('localStorage.removeItem("lv_home_last_quick_tpl_v1")');
        clearLastQuickTemplates();
    });
});
