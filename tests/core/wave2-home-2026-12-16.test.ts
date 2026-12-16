import { describe, it, expect, vi, beforeEach } from "vitest";
import {
    defaultRuntime,
    loadRuntime,
    saveRuntime,
    semanticRuntimeFingerprint,
    RUNTIME_NAME,
} from "@/core/hub/runtime-store";
import { withRuntime } from "@/core/hub/actions";
import { runHealthCheck } from "@/core/health";
import { loadActivitySnapshot, invalidateActivitySnapshot } from "@/core/activity";
import { setTransport } from "@/core/siyuan";
import { VEHICLES_SCHEMA } from "@/core/schema";
import { defaultSettings } from "@/core/settings";
import { ScannerOrchestrator } from "@/core/hub/scanner-orchestrator";
import {
    createGuestPinThrottleState,
    guestPinBackoffMs,
    guestPinRetryRemainingMs,
    registerGuestPinFailure,
    resetGuestPinThrottle,
} from "@/core/guest-mode";

function makeRuntimePlugin() {
    const disk = new Map<string, string>();
    const plugin: any = {
        disk,
        loadData: vi.fn(async (name: string) => {
            const raw = disk.get(name);
            return raw ? JSON.parse(raw) : null;
        }),
        saveData: vi.fn(async (name: string, payload: unknown) => {
            disk.set(name, JSON.stringify(payload));
        }),
    };
    return plugin;
}

describe("wave2-home 2026-12-16 · runtime 同步写盘回路（leadStages 规范化）", () => {
    it("loadRuntime 保留多段提醒 leadStages/autoRenew，且与写入前语义指纹一致", async () => {
        const plugin = makeRuntimePlugin();
        const scanReminder = {
            id: "r1::anniversary.birthday",
            moduleId: "anniversary",
            ruleKey: "birthday",
            rowId: "r1",
            title: "家人生日",
            dueDate: "2026-12-20",
            daysLeft: 4,
            level: "soon" as const,
            leadStages: [30, 7, 1],
            autoRenew: true,
        };
        const rt = {
            ...defaultRuntime(),
            scannedAt: "2026-12-16T00:00:00.000Z",
            cache: {
                reminders: [scanReminder],
                counts: { overdue: 0, soon: 1, lead: 0 },
                errors: [],
                derived: [scanReminder],
                byModule: {
                    anniversary: { reminders: [scanReminder], at: "2026-12-16T00:00:00.000Z", rowCount: 1 },
                },
            },
        };
        await saveRuntime(plugin, rt);
        expect(plugin.saveData).toHaveBeenCalledTimes(1);

        const loaded = await loadRuntime(plugin);
        const loadedReminder = loaded.cache?.byModule.anniversary.reminders[0];
        expect(loadedReminder?.leadStages).toEqual([30, 7, 1]);
        expect(loadedReminder?.autoRenew).toBe(true);
        expect(semanticRuntimeFingerprint(loaded)).toBe(semanticRuntimeFingerprint(rt));
    });

    it("后台扫描仅刷新 scannedAt/byModule.at 时不再反复重写 hub-runtime.json", async () => {
        const plugin = makeRuntimePlugin();
        plugin.runtime = defaultRuntime();
        const scanReminder = {
            id: "r1::anniversary.birthday",
            moduleId: "anniversary",
            ruleKey: "birthday",
            rowId: "r1",
            title: "家人生日",
            dueDate: "2026-12-20",
            daysLeft: 4,
            level: "soon" as const,
            leadStages: [30, 7, 1],
            autoRenew: true,
        };
        const cacheFor = (at: string) => ({
            reminders: [{ ...scanReminder }],
            counts: { overdue: 0, soon: 1, lead: 0 },
            errors: [],
            derived: [{ ...scanReminder }],
            byModule: {
                anniversary: { reminders: [{ ...scanReminder }], at, rowCount: 1 },
            },
        });
        const rt: any = {
            ...defaultRuntime(),
            scannedAt: "2026-12-16T00:00:00.000Z",
            cache: cacheFor("2026-12-16T00:00:00.000Z"),
        };
        await saveRuntime(plugin, rt);
        expect(plugin.saveData).toHaveBeenCalledTimes(1);

        for (let i = 1; i <= 3; i++) {
            const at = `2026-12-16T00:0${i}:04.000Z`;
            const cache = cacheFor(at);
            await withRuntime(plugin, (live: any) => {
                live.cache = cache;
                live.scannedAt = at;
            }, { allowInGuestMode: true });
        }

        // 只有易变时间戳变化，语义指纹未变：不应产生第二次写盘。
        expect(plugin.saveData).toHaveBeenCalledTimes(1);
        const persisted = JSON.parse(plugin.disk.get(RUNTIME_NAME));
        expect(persisted.schemaVersion).toBe(1);
    });
});

describe("wave2-home 2026-12-16 · 扫描序列被取代后的陈旧中止", () => {
    it("被更新一轮全量扫描取代：不落盘、不更新状态栏/不广播，返回已提交快照", async () => {
        const committed: any = {
            reminders: [],
            counts: { overdue: 0, soon: 0, lead: 0 },
            scannedAt: "2026-12-16T00:00:00.000Z",
            errors: [],
            stale: false,
            derived: [],
            byModule: {},
        };
        let orchestrator: ScannerOrchestrator;
        let firstLoad = true;
        const plugin: any = {
            settings: { ...defaultSettings(), enabledModules: [], dbRefs: {} },
            runtime: defaultRuntime(),
            schemaCatalog: {},
            i18nText: (k: string) => k,
            scan: committed,
            loadData: vi.fn(async (name: string) => {
                if (name === RUNTIME_NAME && firstLoad) {
                    firstLoad = false;
                    // 模拟：withRuntime 读取运行态期间，更新一轮全量扫描已经启动（fullScanSeq 递增）。
                    (orchestrator as any).fullScanSeq += 1;
                }
                return null;
            }),
            saveData: vi.fn(async () => undefined),
            updateStatusbar: vi.fn(),
            emitHubChanged: vi.fn(),
            refreshHub: vi.fn(),
            openRemindersScreen: vi.fn(),
            openModuleTab: vi.fn(),
        };
        orchestrator = new ScannerOrchestrator(plugin);
        const initialRuntime = plugin.runtime;
        const result = await orchestrator.refreshHub(undefined, true);
        expect(result).toBe(committed);
        expect(plugin.updateStatusbar).not.toHaveBeenCalled();
        expect(plugin.emitHubChanged).not.toHaveBeenCalled();
        expect(plugin.saveData).not.toHaveBeenCalled();
        expect(plugin.runtime).toBe(initialRuntime);
    });
});

describe("wave2-home 2026-12-16 · 访客 PIN 会话级退避（L-01）", () => {
    it("前 3 次失败即时重试，之后 5s/10s/20s/30s 封顶递增，重置后归零", () => {
        expect([0, 1, 2, 3].map(guestPinBackoffMs)).toEqual([0, 0, 0, 0]);
        expect([4, 5, 6, 7, 20].map(guestPinBackoffMs)).toEqual([5000, 10000, 20000, 30000, 30000]);
        const state = createGuestPinThrottleState();
        const t0 = 1_000_000;
        expect(registerGuestPinFailure(state, t0)).toBe(0);
        expect(registerGuestPinFailure(state, t0)).toBe(0);
        expect(registerGuestPinFailure(state, t0)).toBe(0);
        expect(guestPinRetryRemainingMs(state, t0)).toBe(0);
        expect(registerGuestPinFailure(state, t0)).toBe(5000);
        expect(guestPinRetryRemainingMs(state, t0 + 1200)).toBe(3800);
        expect(guestPinRetryRemainingMs(state, t0 + 5000)).toBe(0);
        resetGuestPinThrottle(state);
        expect(state.failures).toBe(0);
        expect(state.lockedUntil).toBe(0);
    });
});

describe("wave2-home 2026-12-16 · runHealthCheck 只读纪律", () => {
    beforeEach(() => {
        setTransport(undefined);
    });

    it("台账文档暂不可见且笔记本关闭时不调用 openNotebook，明确回报笔记本关闭", async () => {
        const calls: string[] = [];
        setTransport(async (endpoint: string) => {
            calls.push(endpoint);
            if (endpoint === "/api/query/sql") return { code: 0, msg: "", data: [] } as any;
            if (endpoint === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-closed", name: "家庭", closed: true }] } } as any;
            }
            if (endpoint === "/api/notebook/openNotebook") {
                return { code: 0, msg: "", data: null } as any;
            }
            return { code: 0, msg: "", data: {} } as any;
        });
        try {
            const report = await runHealthCheck(
                {
                    enabledModules: ["certs"],
                    dbRefs: {
                        certs: { avId: "av-c", docId: "d-missing", notebook: "nb-closed", columns: { name: "c-name" } },
                    },
                } as any,
                { certs: { columns: [{ key: "name", type: "block" }] } },
            );
            expect(calls).not.toContain("/api/notebook/openNotebook");
            expect(report.modules[0]).toMatchObject({ moduleId: "certs", ok: false, notebookClosed: true });
            expect(report.modules[0].error).toMatch(/closed|未打开|关闭/);
        } finally {
            setTransport(undefined);
        }
    });
});

describe("wave2-home 2026-12-16 · 活动流读取不完整走降级而非整模块消失", () => {
    beforeEach(() => {
        setTransport(undefined);
    });

    it("台账超过分页上限/读取不完整时保留已读记录并给出降级说明", async () => {
        const created = Date.UTC(2026, 4, 8, 4);
        const row = (id: string, name: string) => ({
            id,
            cells: [{ keyID: "c-name", value: { type: "block", createdAt: created, block: { id, content: name } } }],
        });
        setTransport(async (url: string, body: any) => {
            if (url === "/api/query/sql") return { code: 0, msg: "", data: [] } as any;
            if (url === "/api/av/renderAttributeView") {
                if (body?.page && body.page >= 2) {
                    return { code: 0, msg: "", data: { view: { columns: [{ id: "c-name", name: "名称", type: "block" }], rows: [], rowCount: 5 } } } as any;
                }
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: [{ id: "c-name", name: "名称", type: "block" }],
                            rows: [row("v1", "车辆A"), row("v2", "车辆B")],
                            rowCount: 5,
                        },
                    },
                } as any;
            }
            return { code: 0, msg: "", data: {} } as any;
        });
        const fakePlugin: any = {
            loadData: vi.fn().mockResolvedValue({}),
            settings: {
                enabledModules: ["vehicles"],
                members: [],
                dbRefs: { vehicles: { avId: "av-veh", columns: { name: "c-name" } } },
            },
            schemaCatalog: {
                vehicles: {
                    ...VEHICLES_SCHEMA,
                    activity: { dateField: "name", detailFields: [] },
                },
            },
        };
        try {
            const snap = await loadActivitySnapshot(fakePlugin, { force: true });
            expect(snap.records.map((r) => r.rowId).sort()).toEqual(["v1", "v2"]);
            expect(snap.errors.some((e) => e.moduleId === "vehicles" && /2\/5|仅显示|不完整/.test(e.message))).toBe(true);
        } finally {
            invalidateActivitySnapshot(fakePlugin);
            setTransport(undefined);
        }
    });
});
