import { describe, it, expect, afterEach, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";

vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));
vi.mock("@/index.scss", () => ({}));

import LvHomePlugin from "@/index";
import { setTransport } from "@/core/siyuan";
import { defaultSettings } from "@/core/settings";
import { defaultRuntime } from "@/core/hub/runtime-store";
import { SCHEMA_CATALOG } from "@/core/schema-catalog";
import { resolveTargetDailyNoteDoc } from "@/core/diary-envelope";
import { ensureTodayDailyNoteForMemo, resolveOpenNotebookForMemo } from "@/core/hub/actions";
import {
    replaceJournalDocPreservingFolds,
    updateMemoInDailyNote,
    appendMemoToDailyNote,
    formatDailyJournalMarkdown,
    syncModuleDocSection,
} from "@/core/doc-sync";
import { findLedgerDoc } from "@/core/provision-common";
import { discoverAndAdoptAllLedgers } from "@/core/provision-adoption";
import { saveQuickFuelingRecord } from "@/core/quick-event-saver";
import { installLvKitEncryptionFixture } from "../helpers/lv-kit-encryption-fixture";

function todayIso(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

describe("小驴管家 P0/P1 数据安全止血回归测试", () => {
    afterEach(() => {
        setTransport(null);
    });

    it("P0-1a: resolveTargetDailyNoteDoc 在 listNotebooks/sql 异常时严格 fail-closed 抛错，不落空绕过", async () => {
        setTransport(async (url) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: -1, msg: "kernel busy", data: null };
            }
            return { code: 0, msg: "", data: [] };
        });
        await expect(resolveTargetDailyNoteDoc(todayIso())).rejects.toThrow();

        setTransport(async (url) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日常笔记", closed: false }] } };
            }
            if (url === "/api/query/sql") {
                return { code: -1, msg: "sql error", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });
        await expect(resolveTargetDailyNoteDoc(todayIso())).rejects.toThrow();
    });

    it("P0-1b: resolveTargetDailyNoteDoc 当日探针 unknown 时严格 fail-closed，0 次 createDailyNote", async () => {
        let createDailyCalls = 0;
        setTransport(async (url) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日常笔记", closed: false }] } };
            }
            if (url === "/api/query/sql") {
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/notebook/getNotebookConf") {
                return { code: -1, msg: "conf unavailable", data: null };
            }
            if (url === "/api/filetree/createDailyNote") {
                createDailyCalls += 1;
                return { code: 0, msg: "", data: { id: "should-not-create" } };
            }
            return { code: 0, msg: "", data: {} };
        });

        await expect(resolveTargetDailyNoteDoc(todayIso())).rejects.toThrow();
        expect(createDailyCalls).toBe(0);
    });

    it("P0-1c: resolveTargetDailyNoteDoc 历史建档校验日期格式、解析 dailyNoteSavePath、single-flight 与未知回查", async () => {
        await expect(resolveTargetDailyNoteDoc("2026-02-31", { createHistoryDiaryDoc: true })).rejects.toThrow(/非法业务日期/);
        await expect(resolveTargetDailyNoteDoc("bad-date", { createHistoryDiaryDoc: true })).rejects.toThrow(/非法业务日期/);

        // 模板含未支持语法时 fail-closed，禁止硬编码 /daily note/... 建档
        let createdCount = 0;
        const historySql: string[] = [];
        setTransport(async (url, body: any) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日常笔记", closed: false }] } };
            }
            if (url === "/api/query/sql") {
                historySql.push(String(body?.stmt ?? ""));
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/notebook/getNotebookConf") {
                return { code: 0, msg: "", data: { conf: { dailyNoteSavePath: "/Daily/{{.unsupported}}" } } };
            }
            if (url === "/api/filetree/createDocWithMd") {
                createdCount += 1;
                return { code: 0, msg: "", data: "should-not-create" };
            }
            return { code: 0, msg: "", data: {} };
        });
        await expect(resolveTargetDailyNoteDoc("2025-05-01", { createHistoryDiaryDoc: true })).rejects.toThrow(/dailyNoteSavePath/);
        expect(createdCount).toBe(0);
        expect(historySql.length).toBeGreaterThan(0);
        expect(historySql.some((stmt) => stmt.includes("custom-dailynote-20250501") && /LIMIT\s+64\b/.test(stmt))).toBe(true);

        // 并发建同日历史日记走 single-flight 仅触发 1 次 createDocWithMd，且未知超时后同本回查恢复
        let hpathCalls = 0;
        let createDocCalls = 0;
        let docLanded = false;
        setTransport(async (url, body: any) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日常笔记", closed: false }] } };
            }
            if (url === "/api/query/sql") {
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/notebook/getNotebookConf") {
                return { code: 0, msg: "", data: { conf: { dailyNoteSavePath: '/Journal/{{now | date "2006/01/2006-01-02"}}' } } };
            }
            if (url === "/api/filetree/getIDsByHPath") {
                hpathCalls += 1;
                expect(body?.path).toBe("/Journal/2025/05/2025-05-02");
                return { code: 0, msg: "", data: docLanded ? ["20250502090000-hist01"] : [] };
            }
            if (url === "/api/filetree/createDocWithMd") {
                createDocCalls += 1;
                expect(body?.path).toBe("/Journal/2025/05/2025-05-02");
                await new Promise((r) => setTimeout(r, 15));
                docLanded = true;
                // 模拟写入成功但响应超时未知
                return { code: -408, msg: "request timeout", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });

        const [r1, r2] = await Promise.all([
            resolveTargetDailyNoteDoc("2025-05-02", { createHistoryDiaryDoc: true }),
            resolveTargetDailyNoteDoc("2025-05-02", { createHistoryDiaryDoc: true }),
        ]);
        expect(createDocCalls).toBe(1);
        expect(hpathCalls).toBeGreaterThanOrEqual(2);
        expect(r1).toEqual({ docId: "20250502090000-hist01", isBackdateToToday: false });
        expect(r2).toEqual({ docId: "20250502090000-hist01", isBackdateToToday: false });
    });

    it("P0-2: ensureTodayDailyNoteForMemo 委托 lv-notice-kit（strictNotebook=true 不跨本查询，unknown 返回 null 0 次建档）", async () => {
        const sqlQueries: string[] = [];
        let createCalls = 0;
        setTransport(async (url, body: any) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-strict", name: "DailyNote", closed: false }] } };
            }
            if (url === "/api/query/sql") {
                sqlQueries.push(String(body?.stmt ?? ""));
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/notebook/getNotebookConf") {
                return { code: -1, msg: "err", data: null };
            }
            if (url === "/api/filetree/createDailyNote") {
                createCalls += 1;
                return { code: 0, msg: "", data: { id: "should-not-create" } };
            }
            return { code: 0, msg: "", data: {} };
        });

        const res = await ensureTodayDailyNoteForMemo("nb-strict");
        expect(res).toBeNull();
        expect(createCalls).toBe(0);
        // strictNotebook: true 时，只查 box='nb-strict'，严禁全库无 box 限制查询
        expect(sqlQueries.length).toBeGreaterThan(0);
        expect(sqlQueries.every((q) => q.includes("box='nb-strict'"))).toBe(true);
    });

    it("P0-3: replaceJournalDocPreservingFolds 读取 getBlockKramdown 异常或返回无效结构时严格 fail-closed 抛错，严禁擦除手写块", async () => {
        let updateCalls = 0;
        setTransport(async (url) => {
            if (url === "/api/block/getBlockKramdown") {
                return { code: -1, msg: "io error", data: null };
            }
            if (url === "/api/block/updateBlock") {
                updateCalls += 1;
                return { code: 0, msg: "", data: [] };
            }
            return { code: 0, msg: "", data: {} };
        });
        await expect(replaceJournalDocPreservingFolds("20261201000000-doc1", "## 新内容")).rejects.toThrow();
        expect(updateCalls).toBe(0);

        setTransport(async (url) => {
            if (url === "/api/block/getBlockKramdown") {
                return { code: 0, msg: "", data: { id: "20261201000000-doc1" } }; // missing kramdown string
            }
            if (url === "/api/block/updateBlock") {
                updateCalls += 1;
                return { code: 0, msg: "", data: [] };
            }
            return { code: 0, msg: "", data: {} };
        });
        await expect(replaceJournalDocPreservingFolds("20261201000000-doc1", "## 新内容")).rejects.toThrow();
        expect(updateCalls).toBe(0);
    });

    it("P1-4: findLedgerDoc 全库/别名仅精确匹配 /台账 · ... 形态，且 SQL 异常向上抛错不返回 null", async () => {
        const sqlStmts: string[] = [];
        setTransport(async (url, body: any) => {
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt ?? "");
                sqlStmts.push(stmt);
                // 若存在用户个人笔记 `/随记/家庭药箱` 绝不可被 alias='家庭药箱' 误中
                return { code: 0, msg: "", data: [] };
            }
            return { code: 0, msg: "", data: {} };
        });

        const missed = await findLedgerDoc("nb-1", "/台账 · 药品管理", "medicine");
        expect(missed).toBeNull();
        expect(sqlStmts.some((s) => s.includes("%家庭药箱%"))).toBe(false);
        expect(sqlStmts.some((s) => s.includes("/台账 · 家庭药箱"))).toBe(true);

        setTransport(async (url) => {
            if (url === "/api/query/sql") {
                return { code: -1, msg: "sqlite busy", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });
        await expect(findLedgerDoc("nb-1", "/台账 · 车辆档案", "vehicles")).rejects.toThrow();
    });

    it("P1-5a: updateMemoInDailyNote 读 getBlockKramdown 失败 fail-closed 返回 false；标题与 memo.id 转义防破 Markdown/IAL", async () => {
        let updateCalled = false;
        setTransport(async (url) => {
            if (url === "/api/query/sql") {
                return {
                    code: 0,
                    data: [{ id: "memo-blk-1", root_id: "daily-1", markdown: "- [ ] **old**", ial: '{: custom-lvhome="1" custom-lvhome-memo="m-1"}' }],
                };
            }
            if (url === "/api/block/getBlockKramdown") {
                return { code: -1, msg: "kramdown read failed", data: null };
            }
            if (url === "/api/block/updateBlock") {
                updateCalled = true;
                return { code: 0, data: [] };
            }
            return { code: 0, data: {} };
        });

        const okFail = await updateMemoInDailyNote({}, "m-1", { title: "修改失败保护" });
        expect(okFail).toBe(false);
        expect(updateCalled).toBe(false);

        const updates: string[] = [];
        setTransport(async (url, body: any) => {
            if (url === "/api/query/sql") {
                return {
                    code: 0,
                    data: [{ id: "memo-blk-1", root_id: "daily-1", ial: '{: custom-lvhome="1" custom-lvhome-memo="m-1"}' }],
                };
            }
            if (url === "/api/block/getBlockKramdown") {
                return {
                    code: 0,
                    data: { kramdown: '- [ ] **old** #备忘\n{: custom-lvhome="1" custom-lvhome-memo="m-1"}' },
                };
            }
            if (url === "/api/block/updateBlock") {
                updates.push(String(body?.data ?? ""));
                return { code: 0, data: [] };
            }
            return { code: 0, data: {} };
        });

        const okSuccess = await updateMemoInDailyNote({}, 'm-1" bad="x', { title: '洗牙** {: id="hack"}\n第二行' });
        expect(okSuccess).toBe(true);
        expect(updates[0]).not.toMatch(/(?<!\\)\{:\s*id="hack"/);
        expect(updates[0]).toContain('\\{:');
        expect(updates[0]).not.toContain("\n第二行");
        expect(updates[0]).toContain("\\*\\*");

        const journalMd = formatDailyJournalMarkdown({
            memos: [{ id: "m1", title: '破坏** {: evil="1"}', dueDate: "2026-12-01", createdAt: "2026-12-01T00:00:00Z" }],
            flowItems: [],
        });
        expect(journalMd).toContain("\\*\\*");
        expect(journalMd).not.toMatch(/(?<!\\)\{:\s*evil="1"/);
    });

    it("P1-5b: appendMemoToDailyNote 移除 insertBlock 失败/未知后的根末尾 appendBlock 回退，未确认 fail-closed 返回 ok=false", async () => {
        installLvKitEncryptionFixture();
        const rootContentAppends: any[] = [];
        const zoneBlocks: any[] = [];
        const today = todayIso();

        setTransport(async (url, body: any) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, data: { notebooks: [{ id: "nb-main", name: "日常", closed: false }] } };
            }
            if (url === "/api/query/sql") {
                return { code: 0, data: [] };
            }
            if (url === "/api/notebook/getNotebookConf") {
                return { code: 0, data: { conf: { dailyNoteSavePath: `/daily/${today}` } } };
            }
            if (url === "/api/template/renderSprig") {
                return { code: 0, data: `/daily/${today}` };
            }
            if (url === "/api/filetree/getIDsByHPath") {
                return { code: 0, data: ["20261201000000-dailydoc"] };
            }
            if (url === "/api/block/getChildBlocks") {
                return { code: 0, data: zoneBlocks };
            }
            if (url === "/api/block/appendBlock") {
                const text = String(body?.data ?? "");
                if (text.includes("小驴记录")) {
                    zoneBlocks.push({
                        id: "20261201000001-zonehd",
                        type: "h",
                        subType: "h4",
                        content: text,
                        ial: '{: custom-lv-diary-zone="1" fold="1"}',
                    });
                    return { code: 0, data: [{ doOperations: [{ id: "20261201000001-zonehd" }] }] };
                }
                rootContentAppends.push(body);
                return { code: 0, data: [{ doOperations: [{ id: "should-not-append" }] }] };
            }
            if (url === "/api/block/insertBlock") {
                return { code: -1, msg: "insert rejected", data: null };
            }
            return { code: 0, data: null };
        });

        const res = await appendMemoToDailyNote({}, {
            title: '测试** {: hack="1"}',
            dueDate: today,
            id: 'm-1" injected="x',
        });
        expect(res.ok).toBe(false);
        expect(rootContentAppends).toHaveLength(0);
        expect(res.line).not.toContain('injected="x"');
        expect(res.line).toContain("\\*\\*");
    });

    it("追加止血-1: 45s 后台预热与 discoverAndAdoptAllLedgers 严禁在未引导或已删本时无条件 createNotebook 重建空本", async () => {
        let createNotebookCalls = 0;
        let createDocCalls = 0;
        setTransport(async (url) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-daily", name: "日常笔记", closed: false }] } };
            }
            if (url === "/api/notebook/createNotebook") {
                createNotebookCalls += 1;
                return { code: 0, msg: "", data: "nb-should-not-create" };
            }
            if (url === "/api/filetree/createDocWithMd") {
                createDocCalls += 1;
                return { code: 0, msg: "", data: "doc-should-not-create" };
            }
            if (url === "/api/query/sql") {
                return { code: 0, msg: "", data: [] };
            }
            return { code: 0, msg: "", data: {} };
        });

        // 1) 直接调用 discoverAndAdoptAllLedgers（有启用模块但无历史台账且无管家本）
        const st = defaultSettings();
        st.onboarded = false;
        const report = await discoverAndAdoptAllLedgers(st, SCHEMA_CATALOG);
        expect(report.adoptedCount).toBe(0);
        expect(createNotebookCalls).toBe(0);
        expect(createDocCalls).toBe(0);

        // 2) 通过真实 LvHomePlugin.triggerDeferredWarmup 执行 45s 后台预热链路
        const plugin = new LvHomePlugin({} as any);
        plugin.settings = defaultSettings();
        plugin.runtime = defaultRuntime();
        plugin.saveData = vi.fn().mockResolvedValue(undefined);
        plugin.loadData = vi.fn().mockResolvedValue(null);
        (plugin as any).entrypointsController = { updateStatusbar: vi.fn(), dispose: vi.fn() };
        (plugin as any).i18n = {};

        try {
            await plugin.triggerDeferredWarmup();
            expect(createNotebookCalls).toBe(0);
            expect(createDocCalls).toBe(0);
        } finally {
            plugin.onunload();
        }
    });

    it("追加止血-2: 仅有生态笔记本时 resolveOpenNotebookForMemo 与 ensureTodayDailyNoteForMemo 不回退 open[0]，且源码移除 skipNormalize: true", async () => {
        let createDailyCalls = 0;
        setTransport(async (url) => {
            if (url === "/api/notebook/lsNotebooks") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        notebooks: [
                            { id: "nb-home", name: "🏠 小驴管家", closed: false },
                            { id: "nb-eco", name: "🐴 小驴生态", closed: false },
                        ],
                    },
                };
            }
            if (url === "/api/query/sql") {
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/filetree/createDailyNote") {
                createDailyCalls += 1;
                return { code: 0, msg: "", data: { id: "should-not-create" } };
            }
            return { code: 0, msg: "", data: {} };
        });

        expect(await resolveOpenNotebookForMemo()).toBeUndefined();
        expect(await resolveOpenNotebookForMemo("nb-home")).toBeUndefined();
        expect(await ensureTodayDailyNoteForMemo()).toBeNull();
        expect(createDailyCalls).toBe(0);

        const actionsSrc = fs.readFileSync(path.resolve(__dirname, "../../src/core/hub/actions.ts"), "utf8");
        expect(actionsSrc).not.toContain("?? open[0]");
        expect(actionsSrc).not.toContain("skipNormalize: true");
    });

    it("追加止血-3: 快记加油与 syncModuleDocSection 彻底停用往台账文档底部覆写静态 rowlogs 超级块，车辆仅保留动态 SQL 块", async () => {
        const docBlocks = new Map<string, string>();
        const appendPayloads: string[] = [];
        const updatePayloads: string[] = [];
        const diaryBlocks = new Map<string, { dom: string; attrs: Record<string, string> }>();
        const today = todayIso();

        setTransport(async (url, body: any) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-daily", name: "日常", closed: false }] } };
            }
            if (url === "/api/notebook/getNotebookConf") {
                return { code: 0, msg: "", data: { conf: { dailyNoteSavePath: `/daily/${today}` } } };
            }
            if (url === "/api/template/renderSprig") {
                return { code: 0, msg: "", data: `/daily/${today}` };
            }
            if (url === "/api/filetree/getIDsByHPath") {
                return { code: 0, msg: "", data: ["20261201000000-dailydoc"] };
            }
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt ?? "");
                if (stmt.includes("custom-dailynote")) return { code: 0, msg: "", data: [{ id: "20261201000000-dailydoc", box: "nb-daily" }] };
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/block/getBlockKramdown") {
                const k = docBlocks.get(body.id);
                return k ? { code: 0, msg: "", data: { id: body.id, kramdown: k } } : { code: -1, msg: "not found", data: null };
            }
            if (url === "/api/block/getChildBlocks") {
                return {
                    code: 0,
                    msg: "",
                    data: [...diaryBlocks.entries()].map(([id, b]) => ({
                        id,
                        type: b.dom.includes("小驴记录") ? "h" : "l",
                        subType: b.dom.includes("小驴记录") ? "h4" : "u",
                        content: b.dom,
                        ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                    })),
                };
            }
            if (url === "/api/block/appendBlock" || url === "/api/block/insertBlock") {
                const raw = String(body?.data ?? "");
                appendPayloads.push(raw);
                if (raw.includes("custom-lvhome-sec")) {
                    const secId = raw.match(/id="([^"]+)"/)?.[1] || "sec-1";
                    docBlocks.set(secId, raw);
                    return { code: 0, msg: "", data: [{ doOperations: [{ id: secId, data: raw }] }] };
                }
                const isZone = raw.includes("小驴记录");
                const id = isZone ? "blk-zone-1" : (raw.match(/data-node-id="([^"]+)"/)?.[1] || `blk-${diaryBlocks.size + 1}`);
                const attrs: Record<string, string> = isZone ? { "custom-lv-diary-zone": "1", fold: "1" } : {};
                for (const m of raw.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                diaryBlocks.set(id, { dom: raw, attrs });
                return { code: 0, msg: "", data: [{ doOperations: [{ id, data: raw }] }] };
            }
            if (url === "/api/block/updateBlock") {
                updatePayloads.push(String(body?.data ?? ""));
                return { code: 0, msg: "", data: [{ doOperations: [{ id: body.id }] }] };
            }
            if (url === "/api/block/getBlockDOM") {
                const hit = diaryBlocks.get(body.id);
                return { code: 0, msg: "", data: hit ? { id: body.id, dom: hit.dom } : null };
            }
            if (url === "/api/attr/getBlockAttrs") {
                return { code: 0, msg: "", data: diaryBlocks.get(body.id)?.attrs ?? {} };
            }
            if (url === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { id: body.id, view: { columns: [], rows: [], rowCount: 0 } } };
            }
            return { code: 0, msg: "", data: {} };
        });

        const files = new Map<string, string>();
        const plugin: any = {
            app: {},
            loadData: async (k: string) => files.get(k) ?? null,
            saveData: async (k: string, v: any) => { files.set(k, v); },
            settings: {
                members: [],
                dbRefs: {
                    vehicles: { docId: "20261201000001-vehdoc", avId: "av-veh", columns: { name: "c-name" } },
                    certs: { docId: "20261201000002-certdoc", avId: "av-cert", columns: { name: "c-name" } },
                },
            },
            runtime: { renewHistory: { "row-1": [{ from: "2025-01-01", to: "2026-01-01", at: "2026-01-01T00:00:00Z" }] } },
        };

        await saveQuickFuelingRecord({
            plugin,
            date: today,
            time: "10:15",
            vehicleId: "veh-1",
            kind: "fuel",
            amount: 320,
            liters: 40,
            mileage: 15000,
            isFull: true,
        });
        await syncModuleDocSection(plugin, "certs", { "av-cert|row-1": { vitals: [{ date: today, time: "10:00" }] } } as any);

        const allWrites = [...appendPayloads, ...updatePayloads];
        expect(allWrites.some((w) => w.includes('custom-lvhome-sec="rowlogs"'))).toBe(false);
        expect(allWrites.some((w) => w.includes("日常流水与附属记录"))).toBe(false);
        expect(allWrites.some((w) => w.includes('custom-lvhome-sec="vehicle-diary-sql"'))).toBe(true);
    });
});
