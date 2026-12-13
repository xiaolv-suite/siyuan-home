/**
 * H1b RowLogRepository：A/B/C 三代幂等读取、统一导出、半截迁移可续。
 */
import { describe, it, expect, afterEach } from "vitest";
import { setTransport } from "@/core/siyuan";
import { ROWLOGS_NAME, logKey, type RowLogs } from "@/core/rowlog";
import { encodeEntityRowLogAttr } from "@/core/entity-doc-binding";
import {
    ROWLOG_MIGRATION_JOURNAL_NAME,
    classifyRowLogGeneration,
    exportRowLogEntries,
    migrateRowLogsToEntityDocs,
    readRowLogRepository,
    scanRowLogSources,
    verifyRowLogsMigration,
} from "@/core/rowlog-repository";

const ATTRS = new Map<string, Record<string, string>>();
const DOC_IAL = "custom-lv-source=\"siyuan-home\" custom-lv-av-id=\"av-1\" custom-lv-entity-id=\"row-1\" custom-lv-rowlogs=\"v1:x\"";

function installTransport(
    attrs: Map<string, Record<string, string>>,
    sqlRows: Array<{ id: string; ial: string }> = [],
    boundRows: Array<{ id: string; ial: string }> = sqlRows,
) {
    setTransport(async (endpoint, payload: any) => {
        if (endpoint === "/api/query/sql") {
            const stmt = String(payload.stmt ?? "");
            if (stmt.includes("custom-lv-rowlogs=")) return { code: 0, data: sqlRows };
            if (stmt.includes("custom-lv-entity-id=")) return { code: 0, data: boundRows };
            return { code: 0, data: [] };
        }
        if (endpoint === "/api/attr/getBlockAttrs") {
            return { code: 0, data: attrs.get(String(payload.id)) ?? null };
        }
        if (endpoint === "/api/attr/setBlockAttrs") {
            const id = String(payload.id);
            const next = { ...(attrs.get(id) ?? {}) };
            for (const [key, value] of Object.entries(payload.attrs ?? {})) {
                if (value === null) delete next[key];
                else next[key] = String(value);
            }
            attrs.set(id, next);
            return { code: 0, data: null };
        }
        if (endpoint === "/api/block/getChildBlocks") return { code: 0, data: [] };
        return { code: 0, data: null };
    });
}

function makePlugin(store: Record<string, unknown>) {
    return {
        loadData: async (name: string) => store[name] ?? null,
        saveData: async (name: string, value: unknown) => { store[name] = JSON.parse(JSON.stringify(value)); },
        data: {},
    } as any;
}

afterEach(() => setTransport(null));

describe("RowLogRepository", () => {
    it("代际分类：A=仅 JSON / B=仅 .sy / C=混存", () => {
        expect(classifyRowLogGeneration(["a|1"], [])).toBe("A");
        expect(classifyRowLogGeneration([], ["a|1"])).toBe("B");
        expect(classifyRowLogGeneration(["a|1"], ["a|1"])).toBe("C");
        expect(classifyRowLogGeneration([], [])).toBe("A");
    });

    it("统一导出：扁平条目覆盖全部 14 种流水，坏键安静跳过", () => {
        const logs: RowLogs = {
            [logKey("av-1", "r1")]: {
                vitals: [{ date: "2026-01-01", type: "bp" }],
                fuelings: [{ date: "2026-01-02", quantity: 20 }],
            },
            "bad-key": { prices: [{ date: "2026-01-03", price: 9 }] },
        };
        const rows = exportRowLogEntries(logs);
        expect(rows.map((row) => `${row.kind}:${row.date}`)).toEqual(["fuelings:2026-01-02", "vitals:2026-01-01"]);
    });

    it("A 代：只读 rowlogs.json，不产生任何写操作", async () => {
        installTransport(new Map());
        const store: Record<string, unknown> = { [ROWLOGS_NAME]: { [logKey("av-1", "row-1")]: { vitals: [{ date: "2026-01-01" }] } } };
        const plugin = makePlugin(store);
        const before = JSON.stringify(store);
        const scan = await scanRowLogSources(plugin);
        expect(scan.generation).toBe("A");
        expect(scan.fileKeys).toEqual([logKey("av-1", "row-1")]);
        const read = await readRowLogRepository(plugin);
        expect(read.logs[logKey("av-1", "row-1")].vitals).toHaveLength(1);
        expect(JSON.stringify(store)).toBe(before);
    });

    it("纯 A 代：已绑定 .sy 但尚无 rowlogs 属性时也必须迁入（不得 0 行）", async () => {
        const attrs = new Map<string, Record<string, string>>();
        const boundIal = "custom-lv-source=\"siyuan-home\" custom-lv-av-id=\"av-1\" custom-lv-entity-id=\"row-1\"";
        installTransport(attrs, [], [{ id: "doc-1", ial: boundIal }]);
        const store: Record<string, unknown> = {
            [ROWLOGS_NAME]: { [logKey("av-1", "row-1")]: { vitals: [{ date: "2026-01-01", at: "a" }] } },
        };
        const plugin = makePlugin(store);
        const scan = await scanRowLogSources(plugin);
        expect(scan.generation).toBe("A");
        expect(scan.entityKeys).toHaveLength(0);
        expect(scan.boundDocs.map((doc) => doc.docId)).toEqual(["doc-1"]);
        const result = await migrateRowLogsToEntityDocs(plugin);
        expect(result.processed).toBe(1);
        expect(result.failed).toBe(0);
        expect(result.phase).toBe("completed");
        expect(attrs.get("doc-1")?.["custom-lv-rowlogs"]).toBeTruthy();
    });

    it("C 代：同一行两边都有时按指纹并集读取，不丢任一侧", async () => {
        const attrs = new Map<string, Record<string, string>>();
        attrs.set("doc-1", {
            "custom-lv-rowlogs": encodeEntityRowLogAttr({ vitals: [{ date: "2026-02-01", type: "bp", val1: 118, at: "doc" }] }),
        });
        installTransport(attrs, [{ id: "doc-1", ial: DOC_IAL }]);
        const store: Record<string, unknown> = {
            [ROWLOGS_NAME]: { [logKey("av-1", "row-1")]: { vitals: [{ date: "2026-02-01", type: "bp", val1: 118, at: "file" }, { date: "2026-01-01", type: "bp", val1: 120, at: "file" }] } },
        };
        const scan = await scanRowLogSources(makePlugin(store));
        expect(scan.generation).toBe("C");
        expect(scan.mixedKeys).toEqual([logKey("av-1", "row-1")]);
        const read = await readRowLogRepository(makePlugin(store));
        expect(read.logs[logKey("av-1", "row-1")].vitals).toHaveLength(2);
    });

    it("迁移半截 50% 强杀后续传：不重复追加、最终回读验真通过", async () => {
        const attrs = new Map<string, Record<string, string>>();
        const docs = [
            { id: "doc-1", ial: "custom-lv-source=\"siyuan-home\" custom-lv-av-id=\"av-1\" custom-lv-entity-id=\"row-1\" custom-lv-rowlogs=\"v1:x\"" },
            { id: "doc-2", ial: "custom-lv-source=\"siyuan-home\" custom-lv-av-id=\"av-1\" custom-lv-entity-id=\"row-2\" custom-lv-rowlogs=\"v1:x\"" },
        ];
        installTransport(attrs, docs);
        const store: Record<string, unknown> = {
            [ROWLOGS_NAME]: {
                [logKey("av-1", "row-1")]: { vitals: [{ date: "2026-01-01", at: "a" }] },
                [logKey("av-1", "row-2")]: { valuations: [{ date: "2026-01-02", value: 10, at: "b" }] },
            },
        };
        const plugin = makePlugin(store);
        await expect(migrateRowLogsToEntityDocs(plugin, { abortAfterProcessed: 1, batchSize: 1 }))
            .rejects.toThrow(/SIMULATED-ABORT/);
        const journal = store[ROWLOG_MIGRATION_JOURNAL_NAME] as any;
        expect(Object.keys(journal.processed)).toHaveLength(1);

        const resumed = await migrateRowLogsToEntityDocs(plugin, { batchSize: 1 });
        expect(resumed.processed).toBe(1);
        expect(resumed.skipped).toBe(1);
        expect(resumed.failed).toBe(0);
        expect(Object.keys((store[ROWLOG_MIGRATION_JOURNAL_NAME] as any).processed)).toHaveLength(2);
        // rowlogs.json 保留为安全副本（不破坏性清空）
        expect((store[ROWLOGS_NAME] as any)[logKey("av-1", "row-1")]).toBeDefined();
        const verify = await verifyRowLogsMigration(plugin);
        expect(verify.ok).toBe(true);
        expect(verify.checked).toBe(2);
        // 重新读取：两个来源都无损
        const read = await readRowLogRepository(plugin);
        expect(read.logs[logKey("av-1", "row-1")].vitals).toHaveLength(1);
        expect(read.logs[logKey("av-1", "row-2")].valuations).toHaveLength(1);
    });

    it("迁移写后回读指纹不一致时记失败且不静默成功", async () => {
        const attrs = new Map<string, Record<string, string>>();
        installTransport(attrs, [{ id: "doc-1", ial: DOC_IAL }]);
        const store: Record<string, unknown> = {
            [ROWLOGS_NAME]: { [logKey("av-1", "row-1")]: { vitals: [{ date: "2026-01-01", at: "a" }] } },
        };
        const plugin = makePlugin(store);
        // 让写入后回读返回空属性（模拟落盘失败）
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/query/sql") {
                const stmt = String(payload.stmt ?? "");
                if (stmt.includes("custom-lv-entity-id=") || stmt.includes("custom-lv-rowlogs=")) {
                    return { code: 0, data: [{ id: "doc-1", ial: DOC_IAL }] };
                }
                return { code: 0, data: [] };
            }
            if (endpoint === "/api/attr/getBlockAttrs") return { code: 0, data: null };
            if (endpoint === "/api/block/getChildBlocks") return { code: 0, data: [] };
            return { code: 0, data: null };
        });
        const result = await migrateRowLogsToEntityDocs(plugin);
        expect(result.failed).toBe(1);
        expect(result.phase).toBe("failed");
        expect(Object.keys(result.journal.failed)).toEqual([logKey("av-1", "row-1")]);
    });
});
