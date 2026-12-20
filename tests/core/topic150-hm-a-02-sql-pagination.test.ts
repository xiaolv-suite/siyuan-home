/**
 * topic#150 HM-A-02（P0）：实体属性/块 SQL 全量分页回归。
 * 模拟思源 /api/query/sql 默认/单次最多返回 64 行的上限，验证：
 * 1) sqlAll 对 130 行结果自动 LIMIT/OFFSET 翻页取全；
 * 2) loadRowLogs / updateRowLogs 读取并写回全部 130 条实体文档流水，不互相覆盖/丢失；
 * 3) SQLQueryCoalescer 批量 id IN（100 个一批）经分页取全 box，不静默丢后 36 个。
 */
import { describe, it, expect, afterEach } from "vitest";
import { setTransport, sqlAll } from "@/core/siyuan";
import { loadRowLogs, updateRowLogs } from "@/core/rowlog";
import { encodeEntityRowLogAttr } from "@/core/entity-doc-binding";
import { SQLQueryCoalescer } from "@/core/sql-coalescer";

afterEach(() => setTransport(null));

function pageSlice<T>(rows: T[], stmt: string, cap = 64): T[] {
    const m = /\bLIMIT\s+(\d+)(?:\s+OFFSET\s+(\d+))?/i.exec(stmt);
    const limit = m ? Math.min(Number(m[1]), cap) : Math.min(64, cap);
    const offset = m && m[2] ? Number(m[2]) : 0;
    return rows.slice(offset, offset + limit);
}

describe("topic#150 HM-A-02 SQL 全量分页（消除 64 行静默截断）", () => {
    it("sqlAll：130 行结果在 64 行上限下按页取全", async () => {
        const rows = Array.from({ length: 130 }, (_, i) => ({
            id: `row-${String(i + 1).padStart(3, "0")}`,
            value: i + 1,
        }));
        const stmts: string[] = [];
        setTransport(async (endpoint, payload: any) => {
            if (endpoint !== "/api/query/sql") return { code: 0, msg: "", data: null };
            const stmt = String(payload?.stmt ?? "");
            stmts.push(stmt);
            return { code: 0, msg: "", data: pageSlice(rows, stmt) };
        });
        const got = await sqlAll<{ id: string; value: number }>(
            "SELECT id, value FROM blocks WHERE type='d'",
        );
        expect(got).toHaveLength(130);
        expect(got[0].id).toBe("row-001");
        expect(got[129].id).toBe("row-130");
        expect(stmts.length).toBeGreaterThanOrEqual(3);
        expect(stmts[0]).toContain("ORDER BY id ASC LIMIT 50 OFFSET 0");
        expect(stmts[1]).toContain("LIMIT 50 OFFSET 50");
        expect(stmts[stmts.length - 1]).toContain("LIMIT 50 OFFSET 100");
    });

    it("loadRowLogs / updateRowLogs：130 条实体文档流水全量读入并原样写回，不丢 65 之后条目", async () => {
        const count = 130;
        const docs = Array.from({ length: count }, (_, i) => {
            const n = String(i + 1).padStart(3, "0");
            const log = { quickflows: [{ text: `log-${n}`, at: `2026-12-20T00:${n}:00.000Z` }] };
            return {
                id: `doc-${n}`,
                ial: `custom-lv-source="siyuan-home" custom-lv-av-id="av-1" custom-lv-entity-id="row-${n}" custom-lv-rowlogs="${encodeEntityRowLogAttr(log)}"`,
            };
        });
        const saved = new Map<string, any>();
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/query/sql") {
                const stmt = String(payload?.stmt ?? "");
                if (stmt.includes("custom-lv-rowlogs=")) {
                    return { code: 0, msg: "", data: pageSlice(docs, stmt) };
                }
                return { code: 0, msg: "", data: [] };
            }
            return { code: 0, msg: "", data: null };
        });
        const plugin: any = {
            settings: { dbRefs: {} },
            runtime: {},
            loadData: async () => null,
            saveData: async (name: string, data: any) => { saved.set(name, JSON.parse(JSON.stringify(data))); },
        };

        const logs = await loadRowLogs(plugin);
        expect(Object.keys(logs)).toHaveLength(count);
        expect(logs["av-1|row-065"]?.quickflows?.[0]).toMatchObject({ text: "log-065" });
        expect(logs["av-1|row-130"]?.quickflows?.[0]).toMatchObject({ text: "log-130" });

        await updateRowLogs(plugin, (current) => {
            const entry = current["av-1|row-001"];
            entry.quickflows = [...(entry.quickflows ?? []), { text: "added" }];
            return current;
        });
        const persisted = saved.get("rowlogs.json");
        expect(persisted).toBeTruthy();
        expect(Object.keys(persisted)).toHaveLength(count);
        expect(persisted["av-1|row-065"]?.quickflows?.[0]).toMatchObject({ text: "log-065" });
        expect(persisted["av-1|row-130"]?.quickflows?.[0]).toMatchObject({ text: "log-130" });
        expect(persisted["av-1|row-001"]?.quickflows?.some((e: any) => e.text === "added")).toBe(true);
    });

    it("SQLQueryCoalescer：单批 100 个 id IN 查询经分页取全 box", async () => {
        const ids = Array.from({ length: 100 }, (_, i) => `blk-${String(i + 1).padStart(3, "0")}`);
        const boxRows = ids.map((id) => ({ id, box: `box-${id}` }));
        const executor = async (stmt: string) => {
            const inMatch = /id IN \(([^)]+)\)/.exec(stmt);
            if (!inMatch) return [];
            const wanted = new Set(inMatch[1].split(",").map((s) => s.trim().replace(/^'|'$/g, "")));
            const selected = boxRows.filter((r) => wanted.has(r.id));
            return pageSlice(selected, stmt);
        };
        const coalescer = new SQLQueryCoalescer({ sqlExecutor: executor });
        const boxes = await Promise.all(ids.map((id) => coalescer.queryDocBox(id)));
        expect(boxes).toHaveLength(100);
        boxes.forEach((box, i) => expect(box, ids[i]).toBe(`box-${ids[i]}`));
    });
});
