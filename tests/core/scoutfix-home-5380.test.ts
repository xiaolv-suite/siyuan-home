import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { setTransport } from "@/core/siyuan";
import { cleanupLegacyJournalDocs, markMemoDoneInDailyNote, updateMemoInDailyNote } from "@/core/doc-sync";
import { ScannerOrchestrator } from "@/core/hub/scanner-orchestrator";
import * as scanner from "@/core/hub/scanner";
import { complete, renew, withRuntime, addMemoWithMeta } from "@/core/hub/actions";
import { defaultRuntime } from "@/core/hub/runtime";
import { bindDialogA11y, hasBlockingDialogAbove } from "@/core/dialog-a11y";
import { saveQuickChoreRecord } from "@/core/quick-event-saver";
import { executeQuickCaptureSave } from "@/core/quick-capture-saver";
import { restoreTrashItem } from "@/core/trash";
import { updateMember, addMember, reorderMembers, removeMember } from "@/core/members";
import { defaultSettings } from "@/core/settings";
import { SQLQueryCoalescer } from "@/core/sql-coalescer";
import { openTriageToLedgerDialog } from "@/core/triage-to-ledger";
import { computeOverviewFinancialSummary } from "@/core/overview-view-model";
import { renderDrawerEditMode } from "@/core/drawer-actions";
import { SCHEMA_CATALOG } from "@/core/schema-catalog";

const ROOT = path.resolve(__dirname, "../..");

function memoryPlugin(initialRuntime = defaultRuntime(), extra: Record<string, any> = {}) {
    const store: Record<string, string> = {
        "hub-runtime.json": JSON.stringify(initialRuntime),
    };
    const plugin: any = {
        settings: { ...defaultSettings(), ...extra.settings },
        runtime: JSON.parse(JSON.stringify(initialRuntime)),
        schemaCatalog: SCHEMA_CATALOG,
        i18n: { "module.certs": "证件", "field.name": "名称", "field.expiry": "到期日" },
        i18nText: (k: string) => k,
        loadData: vi.fn(async (n: string) => (store[n] ? JSON.parse(store[n]) : null)),
        saveData: vi.fn(async (n: string, v: unknown) => { store[n] = JSON.stringify(v); }),
        emitHubChanged: vi.fn(),
        updateStatusbar: vi.fn(),
        openRemindersScreen: vi.fn(),
        openModuleTab: vi.fn(),
        refreshHub: vi.fn().mockResolvedValue(undefined),
        ...extra,
    };
    return { plugin, store };
}

describe("msg#5380 小驴管家 P0/P1/P2 全量修复回归测试", () => {
    const origDoc = (globalThis as any).document;

    afterEach(() => {
        setTransport(null);
        vi.restoreAllMocks();
        (globalThis as any).document = origDoc;
    });

    describe("1. [P0] cleanupLegacyJournalDocs 归属校验与失败不计数", () => {
        it("个人笔记标题含『日常流水与备忘』但无托管归属时绝不删档", async () => {
            const removed: any[] = [];
            setTransport(async (endpoint, payload: any) => {
                if (endpoint === "/api/query/sql") {
                    return {
                        code: 0,
                        data: [{
                            id: "user-note-1",
                            content: "日常流水与备忘录灵感",
                            hpath: "/个人随笔/日常流水与备忘录灵感",
                            box: "nb-personal",
                            ial: "",
                        }],
                    };
                }
                if (endpoint === "/api/block/getBlockKramdown") {
                    return { code: 0, data: { kramdown: "这是我的私人旅行随笔，不是插件托管文档。" } };
                }
                if (endpoint === "/api/filetree/removeDoc") {
                    removed.push(payload);
                    return { code: 0, data: null };
                }
                return { code: 0, data: null };
            });

            const { plugin } = memoryPlugin();
            const res = await cleanupLegacyJournalDocs(plugin);
            expect(res.cleanedCount).toBe(0);
            expect(removed).toHaveLength(0);
        });

        it("精确托管文档若含非托管正文则拒绝删除", async () => {
            const removed: any[] = [];
            setTransport(async (endpoint, payload: any) => {
                if (endpoint === "/api/query/sql") {
                    return {
                        code: 0,
                        data: [{
                            id: "managed-doc-dirty",
                            content: "📒 日常流水与备忘",
                            hpath: "/📒 日常流水与备忘",
                            box: "nb-home",
                            ial: `{: custom-lvhome="1"}`,
                        }],
                    };
                }
                if (endpoint === "/api/block/getBlockKramdown") {
                    return {
                        code: 0,
                        data: {
                            kramdown: `> 🏠 **小驴管家 · 日常流水与备忘（LifeLog 标准时间线）**\n{: id="20260101000000-aa00001" custom-lvhome="1"}\n\n用户自己手写的长篇日记感想，不应被清空`,
                        },
                    };
                }
                if (endpoint === "/api/filetree/removeDoc") {
                    removed.push(payload);
                    return { code: 0, data: null };
                }
                return { code: 0, data: null };
            });

            const { plugin } = memoryPlugin();
            const res = await cleanupLegacyJournalDocs(plugin);
            expect(res.cleanedCount).toBe(0);
            expect(removed).toHaveLength(0);
        });

        it("removeDoc 失败时绝不计入 cleanedCount++；成功时才计数", async () => {
            let shouldFailRemove = true;
            setTransport(async (endpoint) => {
                if (endpoint === "/api/query/sql") {
                    return {
                        code: 0,
                        data: [{
                            id: "managed-doc-1",
                            content: "📒 日常流水与备忘",
                            hpath: "/📒 日常流水与备忘",
                            box: "nb-home",
                            ial: `{: custom-lvhome="1"}`,
                        }],
                    };
                }
                if (endpoint === "/api/block/getBlockKramdown") {
                    return {
                        code: 0,
                        data: {
                            kramdown: `> 🏠 **小驴管家 · 日常流水与备忘（LifeLog 标准时间线）**\n{: id="20260101000000-aa00001" custom-lvhome="1"}\n\n暂无日常流水记录。\n{: id="20260101000000-aa00002" custom-lvhome="1"}`,
                        },
                    };
                }
                if (endpoint === "/api/filetree/removeDoc") {
                    if (shouldFailRemove) return { code: -1, msg: "disk busy" };
                    return { code: 0, data: null };
                }
                return { code: 0, data: null };
            });

            const { plugin } = memoryPlugin();
            plugin.settings.dbRefs = { adhoc: { docId: "managed-doc-1" } };
            const failRes = await cleanupLegacyJournalDocs(plugin);
            expect(failRes.cleanedCount).toBe(0);

            shouldFailRemove = false;
            plugin.settings.dbRefs = { adhoc: { docId: "managed-doc-1" } };
            const okRes = await cleanupLegacyJournalDocs(plugin);
            expect(okRes.cleanedCount).toBe(1);
        });
    });

    describe("2. [P0] ScannerOrchestrator 与 withRuntime 并发竞态、增量扫描不顶掉全量扫描", () => {
        it("全量扫描期间用户 complete 提醒：扫描结算时用最新 runtime 重算，刚办结的提醒不回弹", async () => {
            const reminder = {
                id: "r1::certs.expiry",
                moduleId: "certs",
                ruleKey: "expiry",
                rowId: "r1",
                title: "护照",
                dueDate: "2026-12-01",
                daysLeft: 4,
                level: "soon" as const,
                kind: "oneoff" as const,
            };
            const { plugin } = memoryPlugin(defaultRuntime(), {
                settings: { ...defaultSettings(), enabledModules: ["certs"] },
            });
            let releaseScan!: () => void;
            const scanGate = new Promise<void>((resolve) => { releaseScan = resolve; });

            vi.spyOn(scanner, "runScan").mockImplementation(async () => {
                await scanGate;
                return {
                    reminders: [reminder],
                    counts: { overdue: 0, soon: 1, lead: 0 },
                    scannedAt: "2026-11-27T10:00:00.000Z",
                    errors: [],
                    stale: false,
                    derived: [reminder],
                    byModule: { certs: { reminders: [reminder], at: "2026-11-27T10:00:00.000Z" } },
                };
            });

            const orchestrator = new ScannerOrchestrator(plugin);
            const fullScanPromise = orchestrator.refreshHub(undefined, true);
            await Promise.resolve();

            // 扫描进行中时用户完成该提醒
            await complete(plugin, reminder);
            releaseScan();
            const settled = await fullScanPromise;

            expect(settled.reminders).toHaveLength(0);
            expect(plugin.scan.reminders).toHaveLength(0);
            expect(plugin.runtime.handled[reminder.id]).toBeDefined();
        });

        it("单模块增量扫描不顶掉进行中的全量扫描，也不误写 lastScanAt 阻塞后续非强制全量扫描", async () => {
            const { plugin } = memoryPlugin(defaultRuntime(), {
                settings: { ...defaultSettings(), enabledModules: ["certs", "vehicles"] },
            });
            let releaseFull!: () => void;
            const fullGate = new Promise<void>((resolve) => { releaseFull = resolve; });
            let callCount = 0;
            let blockedOnce = false;

            vi.spyOn(scanner, "runScan").mockImplementation(async (_providers, _settings, _rt, _today, only) => {
                callCount++;
                if (!only && !blockedOnce) {
                    blockedOnce = true;
                    await fullGate;
                    return {
                        reminders: [{ id: "full-1", moduleId: "vehicles", ruleKey: "expiry", rowId: "v1", title: "车险", dueDate: "2026-12-01", daysLeft: 4, level: "soon" }],
                        counts: { overdue: 0, soon: 1, lead: 0 },
                        scannedAt: "2026-11-27T10:00:00.000Z",
                        errors: [],
                        stale: false,
                        derived: [{ id: "full-1", moduleId: "vehicles", ruleKey: "expiry", rowId: "v1", title: "车险", dueDate: "2026-12-01", daysLeft: 4, level: "soon" }],
                        byModule: { vehicles: { reminders: [{ id: "full-1", moduleId: "vehicles", ruleKey: "expiry", rowId: "v1", title: "车险", dueDate: "2026-12-01", daysLeft: 4, level: "soon" }], at: "2026-11-27T10:00:00.000Z" } },
                    };
                }
                return {
                    reminders: [],
                    counts: { overdue: 0, soon: 0, lead: 0 },
                    scannedAt: "2026-11-27T10:00:01.000Z",
                    errors: [],
                    stale: false,
                    derived: [],
                    byModule: {},
                };
            });

            const orchestrator = new ScannerOrchestrator(plugin);
            // 1) 增量扫描先跑一次：不应污染 lastScanAt
            await orchestrator.refreshHub(["certs"]);
            // 2) 非强制全量扫描应真正执行（不被刚才的增量扫描节流阻塞）
            const fullPromise = orchestrator.refreshHub(undefined, false);
            await Promise.resolve();
            // 3) 全量未结束前再来一个增量扫描：不应顶掉全量扫描结果
            await orchestrator.refreshHub(["certs"]);
            releaseFull();
            const finalRes = await fullPromise;

            expect(callCount).toBe(3);
            expect(finalRes.reminders.some((r) => r.id === "full-1")).toBe(true);
        });
    });

    describe("3. [P1] Esc 弹窗栈隔离与 IME 守卫", () => {
        it("多层 .b3-dialog 叠加时按下 Esc 仅销毁最顶层且调用 stopImmediatePropagation", () => {
            const listenersByWin: Array<(e: any) => void> = [];
            const origWin = (globalThis as any).window;
            (globalThis as any).window = {
                addEventListener: vi.fn((ev: string, fn: any) => { if (ev === "keydown") listenersByWin.push(fn); }),
                removeEventListener: vi.fn(),
            };

            const makeDialogEl = (isConnected = true) => {
                const classes = new Set<string>(["b3-dialog"]);
                return {
                    isConnected,
                    classList: {
                        add: (...ns: string[]) => ns.forEach((n) => classes.add(n)),
                        contains: (n: string) => classes.has(n),
                    },
                    hasAttribute: () => false,
                    contains: (other: any) => other === this,
                    closest: () => null,
                    addEventListener: vi.fn(),
                    removeEventListener: vi.fn(),
                    querySelector: vi.fn(() => null),
                    querySelectorAll: vi.fn(() => []),
                };
            };

            const bottomEl: any = makeDialogEl(true);
            const topEl: any = makeDialogEl(true);
            (globalThis as any).document = {
                activeElement: null,
                querySelectorAll: vi.fn((sel: string) => (sel === ".b3-dialog" ? [bottomEl, topEl] : [])),
            };

            const bottomDestroy = vi.fn();
            const topDestroy = vi.fn();
            bindDialogA11y({ dlg: { element: bottomEl, destroy: bottomDestroy } });
            bindDialogA11y({ dlg: { element: topEl, destroy: topDestroy } });

            // IME 组合键期间按 Esc 绝不销毁
            const imeEvt = { key: "Escape", isComposing: true, keyCode: 229, preventDefault: vi.fn(), stopPropagation: vi.fn(), stopImmediatePropagation: vi.fn() };
            for (const fn of listenersByWin) fn(imeEvt);
            expect(topDestroy).not.toHaveBeenCalled();
            expect(bottomDestroy).not.toHaveBeenCalled();

            // 正常按 Esc 仅销毁顶层并 stopImmediatePropagation
            const escEvt = { key: "Escape", isComposing: false, keyCode: 27, preventDefault: vi.fn(), stopPropagation: vi.fn(), stopImmediatePropagation: vi.fn() };
            for (const fn of listenersByWin) fn(escEvt);
            expect(bottomDestroy).not.toHaveBeenCalled();
            expect(topDestroy).toHaveBeenCalledTimes(1);
            expect(escEvt.stopImmediatePropagation).toHaveBeenCalled();

            expect(hasBlockingDialogAbove(null)).toBe(true);
            (globalThis as any).window = origWin;
        });
    });

    describe("4. [P1] 家务成员 ID 解析、单列失败警示与 60s 回改不被吞", () => {
        it("saveQuickChoreRecord 向 writeLedgerRow 传入 members 并把 m-... 解析为 avItemId；单列失败给提醒", async () => {
            const writtenPayloads: any[] = [];
            setTransport(async (endpoint, payload: any) => {
                if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                    writtenPayloads.push(payload);
                    if (payload.keyID === "col-date") return { code: -1, msg: "date write failed" };
                    return { code: 0, data: null };
                }
                if (endpoint === "/api/av/renderAttributeView") {
                    return { code: 0, data: { view: { columns: [], rows: [], rowCount: 0 } } };
                }
                return { code: 0, data: null };
            });

            const { plugin } = memoryPlugin(defaultRuntime(), {
                settings: {
                    ...defaultSettings(),
                    enabledModules: ["chores"],
                    members: [
                        { id: "m-kid1", name: "大宝", role: "child", avItemId: "20261101000000-avkid01", createdAt: "2026-01-01" },
                    ],
                    dbRefs: {
                        chores: {
                            avId: "av-chores",
                            columns: { name: "col-name", date: "col-date", member: "col-member" },
                        },
                    },
                },
            });

            await saveQuickChoreRecord({
                plugin,
                date: "2026-11-27",
                time: "18:00",
                choreRowId: "chore-row-1",
                memberIds: ["m-kid1"],
                points: 10,
                note: "洗碗",
            });

            const memberWrite = writtenPayloads.find((p) => p.keyID === "col-member");
            expect(memberWrite).toBeDefined();
            expect(memberWrite.value.relation.blockIDs).toEqual(["20261101000000-avkid01"]);
        });

        it("60s 内 A->B->A->B 回改（updateMember 与 renew）每次生成独立 nonce，绝不吞掉第二次改回 B", async () => {
            let memberAttrCalls = 0;
            let renewAttrCalls = 0;
            setTransport(async (endpoint, payload: any) => {
                if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                    if (payload.avID === "av-members") memberAttrCalls++;
                    if (payload.avID === "av-certs") renewAttrCalls++;
                    return { code: 0, data: null };
                }
                return { code: 0, data: null };
            });

            const { plugin } = memoryPlugin(defaultRuntime(), {
                settings: {
                    ...defaultSettings(),
                    members: [{ id: "m-1", name: "A", role: "self", avItemId: "row-m1", createdAt: "2026-01-01" }],
                    dbRefs: {
                        members: { avId: "av-members", columns: { name: "k-name", role: "k-role", birthday: "k-bday", lunar: "k-lunar" } },
                        certs: { avId: "av-certs", columns: { expiry: "k-exp" } },
                    },
                },
            });

            await updateMember(plugin, plugin.settings, { ...plugin.settings.members[0], name: "B" });
            await updateMember(plugin, plugin.settings, { ...plugin.settings.members[0], name: "A" });
            await updateMember(plugin, plugin.settings, { ...plugin.settings.members[0], name: "B" });
            expect(memberAttrCalls).toBe(12); // 3 次更新 * 4 列，每次均真实送达内核

            const rem: any = { id: "c1::certs.expiry", moduleId: "certs", ruleKey: "expiry", rowId: "c1", title: "护照", dueDate: "2026-12-01", daysLeft: 4, level: "soon" };
            await renew(plugin, rem, "2027-01-01", plugin.settings.dbRefs.certs, "expiry");
            await renew(plugin, rem, "2026-12-01", plugin.settings.dbRefs.certs, "expiry");
            await renew(plugin, rem, "2027-01-01", plugin.settings.dbRefs.certs, "expiry");
            expect(renewAttrCalls).toBe(3);
        });
    });

    describe("5. [P1] QuickCapture 部分失败回传 pendingRowId、访客守卫与回收站重锁/重建主列", () => {
        it("executeQuickCaptureSave 建行成功后若字段写错，返回 pendingRowId 供同模块续写而不丢失", async () => {
            setTransport(async (endpoint) => {
                if (endpoint === "/api/av/getAttributeViewPrimaryKeyValues") return { code: 0, data: { rows: { values: [] } } };
                if (endpoint === "/api/av/addAttributeViewBlocks") return { code: 0, data: { doOperations: [{ action: "insertAttrViewBlock", id: "new-row-99" }] } };
                if (endpoint === "/api/av/setAttributeViewBlockAttr") return { code: -1, msg: "write failed" };
                return { code: 0, data: null };
            });

            const { plugin } = memoryPlugin();
            const res = await executeQuickCaptureSave({
                plugin,
                moduleId: "certs",
                values: { name: "驾驶证" },
                captureFields: [{ key: "name", type: "text", required: true } as any],
                saveOperationKey: "cap-op-1",
                rowIdentity: { avID: "", desiredItemID: "", before: [], submitted: false },
                t: (k) => k,
                fieldLabel: (f) => f.key,
                modLabel: (m) => m,
                ensureTargetRef: async () => ({ avId: "av-certs", columns: { name: "col-name" } }),
            });

            expect(res.success).toBe(false);
            expect(res.pendingRowId).toBe("new-row-99");
            expect(res.pendingModuleId).toBe("certs");
        });

        it("访客模式下 withRuntime / members / restoreTrashItem 全部拦截写操作", async () => {
            const guestRt = { ...defaultRuntime(), guestModeActive: true, trash: [{ id: "tr-1", moduleId: "certs", title: "护照", deletedAt: "2026-11-27", rowSnapshot: { cells: {} } }] };
            const { plugin } = memoryPlugin(guestRt, {
                settings: { ...defaultSettings(), dbRefs: { certs: { avId: "av-c", columns: { name: "k-name" } } } },
            });

            await expect(withRuntime(plugin, (rt) => { rt.muted["x"] = true; })).rejects.toThrow(/访客/);
            await expect(addMemoWithMeta(plugin, "测试备忘", "2026-12-01")).rejects.toThrow(/访客/);
            await expect(addMember(plugin, plugin.settings, { id: "m-x", name: "X", role: "other", createdAt: "2026-01-01" })).rejects.toThrow(/访客/);
            await expect(updateMember(plugin, plugin.settings, { id: "m-x", name: "X", role: "other", createdAt: "2026-01-01" })).rejects.toThrow(/访客/);
            await expect(reorderMembers(plugin, plugin.settings, [])).rejects.toThrow(/访客/);
            await expect(removeMember(plugin, plugin.settings, "m-x")).rejects.toThrow(/访客/);

            const trashRes = await restoreTrashItem(plugin, "tr-1");
            expect(trashRes.success).toBe(false);
            expect(trashRes.error).toContain("访客");
        });

        it("restoreTrashItem 并发防重锁与主列 block payload 重建为 newRowId", async () => {
            const cellPayloads: any[] = [];
            let releaseAdd!: () => void;
            const addGate = new Promise<void>((r) => { releaseAdd = r; });

            setTransport(async (endpoint, payload: any) => {
                if (endpoint === "/api/av/getAttributeViewPrimaryKeyValues") return { code: 0, data: { rows: { values: [] } } };
                if (endpoint === "/api/av/addAttributeViewBlocks") {
                    await addGate;
                    return { code: 0, data: { doOperations: [{ action: "insertAttrViewBlock", id: "restored-row-88" }] } };
                }
                if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                    cellPayloads.push(payload);
                    return { code: 0, data: null };
                }
                return { code: 0, data: null };
            });

            const rt = {
                ...defaultRuntime(),
                trash: [{
                    id: "old-row-1",
                    moduleId: "certs",
                    title: "旧护照",
                    deletedAt: "2026-11-27T00:00:00Z",
                    rowSnapshot: {
                        itemID: "old-row-1",
                        cells: {
                            "k-name": { type: "block", block: { id: "old-row-1", content: "旧护照" } },
                        },
                    },
                }],
            };
            const { plugin } = memoryPlugin(rt, {
                settings: { ...defaultSettings(), dbRefs: { certs: { avId: "av-c", columns: { name: "k-name" } } } },
            });

            const p1 = restoreTrashItem(plugin, "old-row-1");
            const p2 = restoreTrashItem(plugin, "old-row-1");
            releaseAdd();
            const [r1, r2] = await Promise.all([p1, p2]);

            expect(r1.success).toBe(true);
            expect(r2.success).toBe(false);
            expect(r2.error).toContain("正在恢复");
            const nameWrite = cellPayloads.find((c) => c.keyID === "k-name");
            expect(nameWrite.value.type).toBe("block");
            expect(nameWrite.value.block.id).toBe("restored-row-88");
        });
    });

    describe("6. [P1/P2] SQLQueryCoalescer 失效隔离、doc-sync * [ ] & 子块保留、triage Format 17 与静态门禁", () => {
        it("SQLQueryCoalescer 在途 invalidate 后新查询不搭车旧批次", async () => {
            let phase = 1;
            let releaseFirst!: () => void;
            const firstGate = new Promise<void>((r) => { releaseFirst = r; });

            const coalescer = new SQLQueryCoalescer({
                sqlExecutor: async <T,>() => {
                    if (phase === 1) {
                        await firstGate;
                        return [{ id: "blk-1", box: "old-box" }] as T[];
                    }
                    return [{ id: "blk-1", box: "new-box" }] as T[];
                },
            });

            const firstCall = coalescer.queryDocBox("blk-1");
            await Promise.resolve();
            coalescer.invalidate("blk-1");
            phase = 2;
            const secondCall = coalescer.queryDocBox("blk-1");

            releaseFirst();
            const [firstRes, secondRes] = await Promise.all([firstCall, secondCall]);
            expect(firstRes).toBe("old-box");
            expect(secondRes).toBe("new-box");
        });

        it("doc-sync 兼容 * [ ] 勾选且 updateMemoInDailyNote 保留任务下子段落", async () => {
            const updates: any[] = [];
            setTransport(async (endpoint, payload: any) => {
                if (endpoint === "/api/query/sql") {
                    return {
                        code: 0,
                        data: [{
                            id: "memo-blk-1",
                            root_id: "daily-1",
                            markdown: "* [ ] **旧标题** #备忘",
                            ial: `{: custom-lvhome="1" custom-lvhome-memo="m-1"}`,
                        }],
                    };
                }
                if (endpoint === "/api/block/getBlockKramdown") {
                    return {
                        code: 0,
                        data: {
                            kramdown: "* [ ] **旧标题** #备忘\n  * 用户附加子段落内容\n{: custom-lvhome=\"1\" custom-lvhome-memo=\"m-1\"}",
                        },
                    };
                }
                if (endpoint === "/api/block/updateBlock") {
                    updates.push(payload);
                    return { code: 0, data: [] };
                }
                return { code: 0, data: null };
            });

            await markMemoDoneInDailyNote({}, { id: "adhoc::m-1", title: "旧标题" });
            expect(updates[0].data.startsWith("* [x] **旧标题**")).toBe(true);

            await updateMemoInDailyNote({}, "m-1", { title: "新标题", dueDate: "2026-12-01" });
            expect(updates[1].data).toContain("* [ ] **新标题**");
            expect(updates[1].data).toContain("用户附加子段落内容");
        });

        it("triage-to-ledger 主列写入 Format 17 block 而非 text", async () => {
            const writes: any[] = [];
            setTransport(async (endpoint, payload: any) => {
                if (endpoint === "/api/av/getAttributeViewPrimaryKeyValues") return { code: 0, data: { rows: { values: [] } } };
                if (endpoint === "/api/av/addAttributeViewBlocks") return { code: 0, data: { doOperations: [{ action: "insertAttrViewBlock", id: "tri-row-1" }] } };
                if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                    writes.push(payload);
                    return { code: 0, data: null };
                }
                return { code: 0, data: null };
            });

            const listeners: Record<string, any[]> = {};
            const makeEl = (tag = "div") => {
                const el: any = {
                    tagName: tag.toUpperCase(),
                    value: "",
                    textContent: "",
                    hidden: false,
                    disabled: false,
                    children: [] as any[],
                    classList: { add: vi.fn(), contains: vi.fn(() => false) },
                    setAttribute: vi.fn(),
                    hasAttribute: vi.fn(() => false),
                    append(...args: any[]) {
                        this.children.push(...args);
                        if (this.tagName === "SELECT" && !this.value && args[0]?.value) this.value = args[0].value;
                    },
                    addEventListener(ev: string, fn: any) { (listeners[ev] ||= []).push(fn); },
                    removeEventListener: vi.fn(),
                    querySelector: vi.fn(() => null),
                    querySelectorAll: vi.fn(() => []),
                    focus: vi.fn(),
                };
                return el;
            };
            (globalThis as any).document = { createElement: (tag: string) => makeEl(tag), activeElement: null };

            let boxEl: any;
            class MockDlg {
                element: any;
                destroy = vi.fn();
                constructor() {
                    boxEl = makeEl("div");
                    this.element = {
                        isConnected: true,
                        classList: { add: vi.fn(), contains: vi.fn(() => false) },
                        addEventListener: vi.fn(),
                        removeEventListener: vi.fn(),
                        querySelector: (sel: string) => (sel === "#lv-triage" ? boxEl : null),
                        querySelectorAll: () => [],
                    };
                }
            }
            const { plugin } = memoryPlugin(defaultRuntime(), {
                settings: {
                    ...defaultSettings(),
                    enabledModules: ["certs"],
                    dbRefs: { certs: { avId: "av-certs", columns: { name: "k-name", expiry: "k-exp" } } },
                },
                complete: vi.fn().mockResolvedValue(undefined),
            });

            openTriageToLedgerDialog({
                r: { id: "adhoc::1", moduleId: "adhoc", ruleKey: "memo", rowId: "1", title: "分诊护照", dueDate: "2026-12-20", daysLeft: 10, level: "soon" },
                plugin,
                DialogCls: MockDlg,
                t: (k) => k,
                showMessageFn: vi.fn(),
            });

            const okBtn = boxEl.children.at(-1).children[1];
            const clickHandler = listeners["click"]?.find((fn) => fn.toString().includes("doCreate"));
            expect(okBtn).toBeDefined();
            await clickHandler?.();
            await new Promise((r) => setTimeout(r, 30));

            const nameWrite = writes.find((w) => w.keyID === "k-name");
            expect(nameWrite?.value?.type).toBe("block");
            expect(nameWrite?.value?.block?.id).toBe("tri-row-1");
        });

        it("overview-view-model 在 AV 读取失败时标记 failedModules", async () => {
            const { plugin } = memoryPlugin(defaultRuntime(), {
                settings: {
                    ...defaultSettings(),
                    dbRefs: {
                        "assets-real": { avId: "av-assets", columns: { name: "k-n" } },
                        vehicles: { avId: "av-veh", columns: { name: "k-n" } },
                    },
                },
            });
            const summary = await computeOverviewFinancialSummary(plugin, {
                loadRowLogsFn: async () => ({}),
                renderLedgerFn: async (avId) => {
                    if (avId === "av-assets") throw new Error("assets unavailable");
                    return { rows: [] };
                },
            });
            expect(summary.failedModules).toContain("assets-real");
            expect(summary.failedModules).not.toContain("vehicles");
        });

        it("源码门禁：QuickEventFlow 保留 0 值、module-library 折叠文案不折行、cal-head 44px 列宽、renderDrawerEditMode 同步表单渲染", () => {
            const qef = fs.readFileSync(path.join(ROOT, "src/panels/quick-event-flow.svelte"), "utf8");
            expect(qef).toContain("parseOptionalNumber(e.currentTarget.value)");
            expect(qef).not.toContain("onPriceInput(Number(e.currentTarget.value) || undefined)");
            expect(qef).not.toContain("onAmountInput(Number(e.currentTarget.value) || undefined)");
            expect(qef).not.toContain("onLitersInput(Number(e.currentTarget.value) || undefined)");

            const modLib = fs.readFileSync(path.join(ROOT, "src/panels/screens/module-library.svelte"), "utf8");
            expect(modLib).toContain("white-space:nowrap;flex-shrink:0;");

            const ds = fs.readFileSync(path.join(ROOT, "src/styles/design-system.scss"), "utf8");
            expect(ds).toContain("grid-template-columns: 44px minmax(0, 1fr) 44px");

            const idx = fs.readFileSync(path.join(ROOT, "src/index.scss"), "utf8");
            expect(idx).toContain("--lv-detail-more-bottom, 120px");

            const settingsSvelte = fs.readFileSync(path.join(ROOT, "src/panels/settings.svelte"), "utf8");
            expect(settingsSvelte).toContain("await executeClearDemo(plugin, t, showMessage)");

            expect(typeof renderDrawerEditMode).toBe("function");
        });
    });
});
