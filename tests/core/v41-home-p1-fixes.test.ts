import { describe, it, expect, beforeEach, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { setTransport } from "@/core/siyuan";
import { runHealthCheck } from "@/core/health";
import { resolveOpenNotebookForMemo, withRuntime } from "@/core/hub/actions";
import { resolveTargetDailyNoteDoc } from "@/core/diary-envelope";
import { defaultRuntime, loadRuntime } from "@/core/hub/runtime";
import { initEcosystemIntegration } from "@/core/ecosystem-integration";

const ROOT = path.resolve(__dirname, "../..");

function createMemoryPlugin() {
    const store = new Map<string, unknown>();
    const plugin: any = {
        app: {},
        runtime: defaultRuntime(),
        settings: {
            enabledModules: [],
            dbRefs: {},
            members: [],
        },
        scan: { reminders: [], counts: { overdue: 0, soon: 0, lead: 0 }, scannedAt: "", errors: [], stale: false, derived: [], byModule: {} },
        schemaCatalog: {},
        i18n: {},
        i18nText: (k: string) => k,
        emitHubChanged: vi.fn(),
        updateStatusbar: vi.fn(),
        loadData: vi.fn(async (name: string) => store.get(name) ?? null),
        saveData: vi.fn(async (name: string, data: unknown) => {
            // Simulate realistic async disk write latency
            await new Promise((r) => setTimeout(r, 15));
            store.set(name, JSON.parse(JSON.stringify(data)));
        }),
    };
    return { plugin, store };
}

describe("v4.1 小驴管家 P1/P2 修复回归测试", () => {
    beforeEach(() => {
        setTransport(async () => ({ code: 0, msg: "", data: {} }) as any);
    });

    it("1. lv-exam:stats 经 withRuntime 串行锁写盘，不覆盖并发 runtime 修改", async () => {
        const { plugin } = createMemoryPlugin();
        const ctrl = initEcosystemIntegration({
            plugin,
            t: (k) => k,
            showTab: () => {},
            openRemindersScreen: () => {},
            openModuleTab: () => {},
            addMemo: async () => {},
            complete: async () => {},
            markReminderDoneByBlockId: async () => false,
            emitHubChanged: () => plugin.emitHubChanged(),
        });

        try {
            // 先在锁外触发一个并发的 withRuntime 修改与一个 lv-exam:stats 事件
            const p1 = withRuntime(plugin, (rt) => {
                rt.muted["concurrent-rem-1"] = true;
            }, { allowInGuestMode: true });

            window.dispatchEvent(new CustomEvent("lv-exam:stats", {
                detail: { streak: 7, accuracy: 0.92, attempts: 42, generatedAt: 1700000000000 },
            }));

            await p1;
            // 等待异步 withRuntime 队列排空
            await new Promise((r) => setTimeout(r, 80));

            const persisted = await loadRuntime(plugin);
            expect(persisted.muted["concurrent-rem-1"]).toBe(true);
            expect(persisted.lastExamStats).toEqual({
                streak: 7,
                accuracy: 0.92,
                attempts: 42,
                generatedAt: 1700000000000,
            });
        } finally {
            ctrl.dispose();
        }
    });

    it("2. ScannerOrchestrator expiring-item 同日 per-item 去重，不重复触发", async () => {
        const { lvAutomation } = await import("@/libs/lv-notice-kit");
        const triggerSpy = vi.spyOn(lvAutomation, "trigger").mockResolvedValue({ ok: true } as any);

        try {
            const { ScannerOrchestrator } = await import("@/core/hub/scanner-orchestrator");
            const { plugin } = createMemoryPlugin();
            plugin.settings.enabledModules = ["adhoc"];
            plugin.runtime.memos = [
                {
                    id: "m-exp-1",
                    title: "即将到期证件",
                    dueDate: (() => {
                        const d = new Date(Date.now() + 86400000);
                        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
                    })(),
                    createdAt: "2026-11-01T00:00:00.000Z",
                },
            ];

            const orchestrator = new ScannerOrchestrator(plugin);
            await orchestrator.refreshHub(undefined, true);
            await orchestrator.refreshHub(undefined, true);
            const orchestrator2 = new ScannerOrchestrator(plugin);
            await orchestrator2.refreshHub(undefined, true);

            const expiringCalls = triggerSpy.mock.calls.filter((c) => c[0] === "siyuan-home" && c[1] === "expiring-item");
            expect(expiringCalls).toHaveLength(1);
            expect((expiringCalls[0][2] as any)?.id).toContain("m-exp-1");
            const storedDates = Object.values(plugin.runtime.expiringAlertDates ?? {});
            expect(storedDates).toHaveLength(1);
        } finally {
            triggerSpy.mockRestore();
        }
    });

    it("3. health.runHealthCheck 对已关闭/加密笔记本执行 openNotebook 解锁重查，消除误报缺失", async () => {
        let notebookClosed = true;
        const openedNotebooks: string[] = [];

        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/notebook/lsNotebooks") {
                return {
                    code: 0,
                    msg: "",
                    data: { notebooks: [{ id: "nb-enc", name: "私密台账", closed: notebookClosed }] },
                };
            }
            if (endpoint === "/api/notebook/openNotebook") {
                openedNotebooks.push(String(payload?.notebook ?? ""));
                if (payload?.notebook === "nb-enc") notebookClosed = false;
                return { code: 0, msg: "", data: null };
            }
            if (endpoint === "/api/query/sql") {
                if (notebookClosed) return { code: 0, msg: "", data: [] };
                return { code: 0, msg: "", data: [{ id: "doc-enc-1" }] };
            }
            if (endpoint === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { view: { columns: [{ id: "k1", name: "名称", type: "text" }], rows: [], rowCount: 0 } } };
            }
            return { code: 0, msg: "", data: {} };
        });

        const report = await runHealthCheck(
            {
                enabledModules: ["certs"],
                dbRefs: {
                    certs: { avId: "av-enc", docId: "doc-enc-1", notebook: "nb-enc", columns: { name: "k1" } },
                },
            } as any,
            { certs: { columns: [{ key: "name" }] } },
        );

        expect(openedNotebooks).toEqual(["nb-enc"]);
        expect(report.modules[0].ok).toBe(true);
    });

    it("4. 生态笔记本精确匹配 ID / 注册全名，不误排除用户的 Homework 与 读书管家", async () => {
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/notebook/lsNotebooks") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        notebooks: [
                            { id: "nb-eco", name: "🏠 小驴管家", closed: false },
                            { id: "nb-hw", name: "Homework", closed: false },
                            { id: "nb-book", name: "读书管家", closed: false },
                        ],
                    },
                };
            }
            if (endpoint === "/api/query/sql") {
                const stmt = String(payload?.stmt ?? "");
                if (stmt.includes("custom-dailynote")) {
                    return {
                        code: 0,
                        msg: "",
                        data: [
                            { id: "doc-eco", box: "nb-eco" },
                            { id: "doc-hw", box: "nb-hw" },
                        ],
                    };
                }
            }
            return { code: 0, msg: "", data: {} };
        });

        const pickedForMemo = await resolveOpenNotebookForMemo("nb-hw");
        expect(pickedForMemo).toBe("nb-hw");

        const pickedWithoutPref = await resolveOpenNotebookForMemo();
        expect(pickedWithoutPref).toBe("nb-hw");

        const diaryDoc = await resolveTargetDailyNoteDoc("2026-11-30");
        expect(diaryDoc.docId).toBe("doc-hw");

        // 即使只有“读书管家”，也不被“管家”子串误排除
        setTransport(async (endpoint) => {
            if (endpoint === "/api/notebook/lsNotebooks") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        notebooks: [
                            { id: "nb-eco", name: "🐴 小驴生态", closed: false },
                            { id: "nb-book", name: "读书管家", closed: false },
                        ],
                    },
                };
            }
            return { code: 0, msg: "", data: {} };
        });
        expect(await resolveOpenNotebookForMemo("nb-book")).toBe("nb-book");
        expect(await resolveOpenNotebookForMemo("nb-eco")).toBe("nb-book");

        // 指定 knownEcosystemNotebookIds 时，精确排除给定 ID 而不误伤其他用户笔记本
        setTransport(async (endpoint) => {
            if (endpoint === "/api/notebook/lsNotebooks") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        notebooks: [
                            { id: "nb-eco", name: "🐴 小驴生态", closed: false },
                            { id: "nb-book", name: "读书管家", closed: false },
                            { id: "nb-user", name: "个人笔记", closed: false },
                        ],
                    },
                };
            }
            return { code: 0, msg: "", data: {} };
        });
        expect(await resolveOpenNotebookForMemo(undefined, new Set(["nb-book"]))).toBe("nb-user");
    });

    it("5. index.ts onDataChanged(sync) 触发 reconcileDeviceShard 接入 withDocLock", () => {
        const indexSrc = fs.readFileSync(path.join(ROOT, "src/index.ts"), "utf8");
        expect(indexSrc).toMatch(/withDocLock\([\s\S]{0,200}reconcileDeviceShard/);
    });
});
