import { describe, it, expect, vi, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(process.cwd());

describe("日记坏分片隔离舱与隔离导出", () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("readShardFresh / deserializeReconcileEngineState 坏数据抛可识别 DiaryCorruptError", async () => {
        const { readShardFresh, deserializeReconcileEngineState, DiaryCorruptError } = await import("@/core/diary-envelope");
        const badJsonTransport: any = { getFileText: async () => "{broken-json" };
        await expect(readShardFresh(badJsonTransport, "/data/storage/petal/siyuan-home", "dev-a", "2026-12"))
            .rejects.toMatchObject({
                name: "DiaryCorruptError",
                code: "DIARY_SHARD_CORRUPT",
                path: "/data/storage/petal/siyuan-home/events/dev-a-2026-12.json",
                reason: "not valid JSON",
            });
        const nonArrayTransport: any = { getFileText: async () => JSON.stringify({ not: "array" }) };
        await expect(readShardFresh(nonArrayTransport, "/data/storage/petal/siyuan-home", "dev-a", "2026-12"))
            .rejects.toMatchObject({ code: "DIARY_SHARD_CORRUPT", reason: "not a JSON array" });
        expect(() => deserializeReconcileEngineState(null)).toThrow(DiaryCorruptError);
        expect(() => deserializeReconcileEngineState([])).toThrow(/\[DIARY-STATE-CORRUPT\] Reconcile state is not a JSON object/);
        expect(() => deserializeReconcileEngineState({ version: 2 })).toThrow(/\[DIARY-STATE-VERSION\]/);
    });

    it("appendShardRecordsBatch 坏分片抛 DIARY_SHARD_CORRUPT（不静默当空分片续写）", async () => {
        const { appendShardRecordsBatch } = await import("@/core/diary-envelope");
        const transport: any = {
            getFileText: async () => JSON.stringify({ not: "array" }),
            putFileText: vi.fn(async () => undefined),
        };
        await expect(appendShardRecordsBatch(transport, "/data/storage/petal/siyuan-home", "dev-b", [{
            eventId: "e1", revision: 1, op: "upsert", updatedAt: "2026-12-29T01:00:00.000Z",
            recordedAt: "2026-12-29T01:00:00.000Z", deviceId: "dev-b",
        } as any])).rejects.toMatchObject({
            code: "DIARY_SHARD_CORRUPT",
            path: "/data/storage/petal/siyuan-home/events/dev-b-2026-12.json",
        });
        expect(transport.putFileText).not.toHaveBeenCalled();
    });

    it("同步诊断提取坏件上下文，并持久登记隔离索引", async () => {
        const { recordSyncReconcileFailure, clearSyncReconcileFailures } = await import("@/core/sync-reconcile-diagnostics");
        const { DiaryCorruptError } = await import("@/core/diary-envelope");
        const {
            quarantineEntriesFromSyncFailures,
            persistDiaryQuarantineFromFailures,
            listDiaryQuarantineEntries,
            DIARY_QUARANTINE_STORAGE_KEY,
        } = await import("@/core/diary-quarantine");
        clearSyncReconcileFailures();
        const shardPath = "/data/storage/petal/siyuan-home/events/dev-1-2026-12.json";
        const failure = recordSyncReconcileFailure("sync.reconcile-shard", new DiaryCorruptError(
            "DIARY_SHARD_CORRUPT", shardPath,
            `[DIARY-SHARD-CORRUPT] Shard ${shardPath} is not valid JSON: Unexpected token`,
            "not valid JSON",
        ));
        expect(failure.context).toMatchObject({ code: "DIARY_SHARD_CORRUPT", path: shardPath });
        const entries = quarantineEntriesFromSyncFailures([failure]);
        expect(entries).toHaveLength(1);
        expect(entries[0]).toMatchObject({ path: shardPath, code: "DIARY_SHARD_CORRUPT", stage: "sync.reconcile-shard" });

        const rawFallback = quarantineEntriesFromSyncFailures([{
            stage: "sync.reconcile-subdevice",
            at: "2026-12-29T00:00:00.000Z",
            message: "[DIARY-SHARD-CORRUPT] Shard /tmp/events/d-2-2026-12.json is not a JSON array",
        }]);
        expect(rawFallback[0]?.path).toBe("/tmp/events/d-2-2026-12.json");

        const memory = new Map<string, unknown>();
        const plugin = {
            loadData: vi.fn(async (key: string) => structuredClone(memory.get(key) ?? null)),
            saveData: vi.fn(async (key: string, value: unknown) => { memory.set(key, structuredClone(value)); }),
        };
        await persistDiaryQuarantineFromFailures(plugin, [failure]);
        const listed = await listDiaryQuarantineEntries(plugin);
        expect(listed).toHaveLength(1);
        expect(listed[0].path).toBe(shardPath);
        expect(memory.has(DIARY_QUARANTINE_STORAGE_KEY)).toBe(true);
        // 相同坏件重复上报不重复膨胀
        await persistDiaryQuarantineFromFailures(plugin, [failure]);
        expect((await listDiaryQuarantineEntries(plugin))).toHaveLength(1);
    });

    it("隔离导出打包坏件原始文本；读取失败保留条目标记为不可读", async () => {
        const {
            persistDiaryQuarantineFromFailures,
            exportDiaryQuarantineBundle,
        } = await import("@/core/diary-quarantine");
        const { DiaryCorruptError } = await import("@/core/diary-envelope");
        const memory = new Map<string, unknown>();
        const plugin = {
            loadData: async (key: string) => structuredClone(memory.get(key) ?? null),
            saveData: async (key: string, value: unknown) => { memory.set(key, structuredClone(value)); },
        };
        const goodPath = "/data/storage/petal/siyuan-home/events/dev-good-2026-12.json";
        const badPath = "/data/storage/petal/siyuan-home/reconcile-state.json";
        await persistDiaryQuarantineFromFailures(plugin, [
            { stage: "sync.reconcile-shard", at: "2026-12-29T01:00:00.000Z", message: `[DIARY-SHARD-CORRUPT] Shard ${goodPath} is not a JSON array` },
            { stage: "sync.reconcile-shard", at: "2026-12-29T01:01:00.000Z", message: "[DIARY-STATE-CORRUPT] Reconcile state is not a JSON object" },
        ]);
        const transport = {
            getFileText: async (p: string) => {
                if (p === goodPath) return "{broken-raw";
                throw new Error("文件不可读");
            },
        };
        const bundle = await exportDiaryQuarantineBundle(plugin, transport, "/data/storage/petal/siyuan-home", new Date("2026-12-29T02:00:00Z"));
        expect(bundle.schema).toBe(1);
        expect(bundle.exportedAt).toBe("2026-12-29T02:00:00.000Z");
        expect(bundle.count).toBe(2);
        const good = bundle.entries.find((e) => e.storagePath === goodPath)!;
        expect(good).toMatchObject({ readable: true, rawText: "{broken-raw", bytes: 11 });
        const bad = bundle.entries.find((e) => e.path === "reconcile-state.json")!;
        expect(bad.storagePath).toBe(badPath);
        expect(bad.readable).toBe(false);
        expect(bad.error).toContain("文件不可读");
        expect(JSON.stringify(bundle)).not.toContain("undefined");
    });

    it("隔离导出 UI 与主流程接线静态守卫", () => {
        const about = fs.readFileSync(path.join(ROOT, "src/panels/settings-about-tab.svelte"), "utf8");
        const settings = fs.readFileSync(path.join(ROOT, "src/panels/settings.svelte"), "utf8");
        const maintenance = fs.readFileSync(path.join(ROOT, "src/core/settings-maintenance.ts"), "utf8");
        const index = fs.readFileSync(path.join(ROOT, "src/index.ts"), "utf8");
        expect(about).toContain('data-testid="diary-quarantine-export"');
        expect(about).toContain("onExportDiaryQuarantine");
        expect(settings).toContain("exportDiaryQuarantineData");
        expect(settings).toContain("onExportDiaryQuarantine={exportDiaryQuarantine}");
        expect(maintenance).toContain("export async function exportDiaryQuarantineData");
        expect(index).toContain("persistDiaryQuarantineFromFailures");
        const zh = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
        const en = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/en.json"), "utf8"));
        expect(zh["settings.quarantineExportBtn"]).toBeTruthy();
        expect(en["settings.quarantineExportBtn"]).toBeTruthy();
    });
});
