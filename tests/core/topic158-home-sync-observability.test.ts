import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";

vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));
vi.mock("@/index.scss", () => ({}));

import LvHomePlugin from "@/index";
import { defaultSettings, loadSettings } from "@/core/settings";
import {
    defaultRuntime,
    loadRuntime,
    saveRuntime,
    semanticRuntimeFingerprint,
    RUNTIME_NAME,
} from "@/core/hub/runtime-store";
import { buildDiagnosticPackage } from "@/core/diagnostics";
import { complete, restore, renew } from "@/core/hub/actions";
import { setTransport } from "@/core/siyuan";
import {
    clearSyncReconcileFailures,
    getSyncReconcileFailures,
    recordSyncReconcileFailure,
} from "@/core/sync-reconcile-diagnostics";

const ROOT = path.resolve(import.meta.dirname, "../..");

describe("topic#158 HM-A-13：sync 对账/冲突副本回放/月度压实失败可诊断", () => {
    beforeEach(() => {
        clearSyncReconcileFailures();
        vi.restoreAllMocks();
    });
    afterEach(() => {
        setTransport(null);
    });

    it("recordSyncReconcileFailure 记录结构化阶段/消息/上下文并限制环形队列长度", () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const first = recordSyncReconcileFailure("sync.replay-conflict-copies", new Error("boom conflict"), {
            file: "a.json",
            long: "x".repeat(300),
        });
        expect(first.stage).toBe("sync.replay-conflict-copies");
        expect(first.message).toContain("boom conflict");
        expect(first.context?.file).toBe("a.json");
        expect(String(first.context?.long).length).toBe(200);
        expect(warn).toHaveBeenCalledTimes(1);

        for (let i = 0; i < 25; i++) recordSyncReconcileFailure(`stage.${i}`, new Error(`err-${i}`));
        const all = getSyncReconcileFailures();
        expect(all).toHaveLength(20);
        expect(all[0].stage).toBe("stage.5");
        expect(all[19].stage).toBe("stage.24");
        expect(getSyncReconcileFailures()).not.toBe(all);

        // 脱敏诊断包带出可诊断的 sync 失败摘要（截断 ≤200）
        const pkg = buildDiagnosticPackage({
            diag: {
                version: "test",
                errors: [],
                ledgers: [],
                contracts: [],
                syncReconcileErrors: all.map((e) => ({ stage: e.stage, at: e.at, message: "z".repeat(400) })),
            },
            enabledModules: [],
            platform: "Test",
            generatedAt: "2026-12-21T00:00:00.000Z",
        });
        expect(pkg.syncReconcileErrors).toHaveLength(20);
        expect(pkg.syncReconcileErrors?.[0]).toMatchObject({ stage: "stage.5", at: all[0].at });
        expect(pkg.syncReconcileErrors?.[0].message.length).toBeLessThanOrEqual(200);
    });

    it("notifiedPriorityKeys 参与语义指纹并经 saveRuntime/loadRuntime 持久化", async () => {
        const disk: Record<string, unknown> = {};
        const plugin: any = {
            loadData: vi.fn(async (name: string) => disk[name] ?? null),
            saveData: vi.fn(async (name: string, data: unknown) => {
                disk[name] = JSON.parse(JSON.stringify(data));
            }),
        };
        const rt = defaultRuntime();
        const before = semanticRuntimeFingerprint(rt);
        rt.notifiedPriorityKeys = { "cert-1::certs.expiry": "2026-11-02|overdue|overdue" };
        const after = semanticRuntimeFingerprint(rt);
        expect(after).not.toBe(before);

        await saveRuntime(plugin, rt);
        expect(plugin.saveData).toHaveBeenCalledTimes(1);
        const loaded = await loadRuntime(plugin);
        expect(loaded.notifiedPriorityKeys).toEqual(rt.notifiedPriorityKeys);
        expect(semanticRuntimeFingerprint(loaded)).toBe(after);
    });

    it("onDataChanged('sync') 对账失败写入可诊断记录、getDiagnostics 可读且不阻断流程", async () => {
        const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
        const disk = new Map<string, string>();
        const p: any = new (LvHomePlugin as any)({ app: {}, id: "siyuan-home" });
        p.data = {};
        p.i18n = {};
        p.emitHubChanged = vi.fn();
        p.updateStatusbar = vi.fn();
        p.initScanFromCache = vi.fn();
        p.refreshHub = vi.fn().mockResolvedValue(undefined);
        p.loadData = vi.fn(async (name: string) => {
            const raw = disk.get(name);
            return raw ? JSON.parse(raw) : null;
        });
        p.saveData = vi.fn(async (name: string, payload: unknown) => {
            disk.set(name, JSON.stringify(payload));
        });
        disk.set("settings.json", JSON.stringify(defaultSettings()));
        disk.set(RUNTIME_NAME, JSON.stringify(defaultRuntime()));
        p.settings = await loadSettings(p);
        p.runtime = await loadRuntime(p);
        p.launchpadController = {
            getDiagnostics: () => ({ version: "test", scannedAt: 0, errors: [], ledgers: [], contracts: [] }),
        };

        await expect(p.onDataChanged("sync")).resolves.toBeUndefined();

        const failures = getSyncReconcileFailures();
        expect(failures.length).toBeGreaterThan(0);
        expect(failures.some((f) => f.stage.startsWith("sync"))).toBe(true);
        expect(warn).toHaveBeenCalled();
        const diag = p.getDiagnostics();
        expect(Array.isArray(diag.syncReconcileErrors)).toBe(true);
        expect(diag.syncReconcileErrors.length).toBeGreaterThan(0);
    });

    it("完成/恢复清理 notifiedPriorityKeys，不误清其它提醒状态", async () => {
        const plugin: any = {
            runtime: defaultRuntime(),
            loadData: async () => JSON.parse(JSON.stringify(plugin.runtime)),
            saveData: async (_name: string, data: any) => {
                plugin.runtime = JSON.parse(JSON.stringify(data));
            },
        };
        plugin.runtime.notifiedPriorityKeys = {
            "cert-1::certs.expiry": "2026-11-02|overdue|overdue",
            "other::x.y": "2026-12-01|soon|active",
        };
        const reminder: any = {
            id: "cert-1::certs.expiry",
            moduleId: "certs",
            ruleKey: "expiry",
            rowId: "cert-1",
            title: "居民身份证",
            dueDate: "2026-11-02",
            daysLeft: -1,
            level: "overdue",
        };
        await complete(plugin, reminder);
        expect(plugin.runtime.notifiedPriorityKeys?.[reminder.id]).toBeUndefined();
        expect(plugin.runtime.notifiedPriorityKeys?.["other::x.y"]).toBe("2026-12-01|soon|active");

        plugin.runtime.notifiedPriorityKeys[reminder.id] = "2026-11-02|overdue|overdue";
        await restore(plugin, reminder.id);
        expect(plugin.runtime.notifiedPriorityKeys?.[reminder.id]).toBeUndefined();
    });

    it("续期清理 notifiedPriorityKeys，不误清其它提醒状态", async () => {
        setTransport(async (endpoint: string) => {
            if (endpoint === "/api/av/setAttributeViewBlockAttr") return { code: 0, msg: "", data: null } as any;
            throw new Error(`unexpected endpoint in renew test: ${endpoint}`);
        });
        const plugin: any = {
            runtime: defaultRuntime(),
            loadData: async () => JSON.parse(JSON.stringify(plugin.runtime)),
            saveData: async (_name: string, data: any) => {
                plugin.runtime = JSON.parse(JSON.stringify(data));
            },
        };
        plugin.runtime.notifiedPriorityKeys = {
            "cert-2::certs.expiry": "2026-11-02|overdue|overdue",
            "other::x.y": "2026-12-01|soon|active",
        };
        const reminder: any = {
            id: "cert-2::certs.expiry",
            moduleId: "certs",
            ruleKey: "expiry",
            rowId: "cert-2",
            title: "居民身份证",
            dueDate: "2026-11-02",
            daysLeft: -1,
            level: "overdue",
        };
        await renew(plugin, reminder, "2027-01-01", { avId: "av-certs", columns: { expiry: "k-expiry" } }, "expiry");
        expect(plugin.runtime.notifiedPriorityKeys?.[reminder.id]).toBeUndefined();
        expect(plugin.runtime.notifiedPriorityKeys?.["other::x.y"]).toBe("2026-12-01|soon|active");
    });

    it("index.ts sync 分支与相关 diary-envelope 链路不再用空 catch 吞错", () => {
        const indexSrc = fs.readFileSync(path.join(ROOT, "src/index.ts"), "utf8");
        const syncStart = indexSrc.indexOf('if (reason === "sync")');
        const syncEnd = indexSrc.indexOf("// 仅 runtime 变化", syncStart);
        expect(syncStart).toBeGreaterThan(0);
        expect(syncEnd).toBeGreaterThan(syncStart);
        const syncBlock = indexSrc.slice(syncStart, syncEnd);
        expect(syncBlock).not.toMatch(/\.catch\(\(\) => (?:undefined|null)/);
        expect(syncBlock).toContain("recordSyncReconcileFailure");
        expect(syncBlock).toContain("drainSummary?.errors");
        expect(syncBlock).toContain("conflictSummary.errors");

        const envelopeSrc = fs.readFileSync(path.join(ROOT, "src/core/diary-envelope.ts"), "utf8");
        expect(envelopeSrc).toContain('recordSyncReconcileFailure("diary.flush.remove-outbox"');
        expect(envelopeSrc).toContain('recordSyncReconcileFailure("diary.flush.append-outbox"');
        expect(envelopeSrc).toContain('recordSyncReconcileFailure("diary.drain.commit-applied"');
        expect(envelopeSrc).toContain('recordSyncReconcileFailure("diary.record-hf.commit-applied"');
    });
});
