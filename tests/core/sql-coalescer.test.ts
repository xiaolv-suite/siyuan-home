import { describe, it, expect, vi, beforeEach } from "vitest";
import { SQLQueryCoalescer } from "@/core/sql-coalescer";

describe("S2 SQLQueryCoalescer 微任务合并、短缓存与熔断降级", () => {
    let executedQueries: string[] = [];

    beforeEach(() => {
        executedQueries = [];
    });

    it("1. 微任务级批合并：并发 5 次 queryDocBox 自动聚合成 1 次批量 IN 查询 (真实查询计数断言)", async () => {
        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            executedQueries.push(stmt);
            return [
                { id: "doc-1", box: "box-A" },
                { id: "doc-2", box: "box-B" },
                { id: "doc-3", box: "box-A" },
                { id: "doc-4", box: "box-C" },
                { id: "doc-5", box: "box-B" },
            ] as T[];
        });

        const coalescer = new SQLQueryCoalescer({ sqlExecutor: mockExecutor });

        // 并发 5 次调用
        const results = await Promise.all([
            coalescer.queryDocBox("doc-1"),
            coalescer.queryDocBox("doc-2"),
            coalescer.queryDocBox("doc-3"),
            coalescer.queryDocBox("doc-4"),
            coalescer.queryDocBox("doc-5"),
        ]);

        // 真实查询次数计数断言：只执行了 1 次 SQL 查询！
        expect(mockExecutor).toHaveBeenCalledTimes(1);
        expect(executedQueries.length).toBe(1);
        expect(executedQueries[0]).toContain("WHERE id IN ('doc-1','doc-2','doc-3','doc-4','doc-5')");

        // 结果准确返回
        expect(results).toEqual(["box-A", "box-B", "box-A", "box-C", "box-B"]);
    });

    it("2. 重复 ID 在同一微任务批次内去重，且共享 resolve", async () => {
        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            executedQueries.push(stmt);
            return [{ id: "doc-same", box: "box-shared" }] as T[];
        });

        const coalescer = new SQLQueryCoalescer({ sqlExecutor: mockExecutor });

        const [r1, r2, r3] = await Promise.all([
            coalescer.queryDocBox("doc-same"),
            coalescer.queryDocBox("doc-same"),
            coalescer.queryDocBox("doc-same"),
        ]);

        expect(mockExecutor).toHaveBeenCalledTimes(1);
        expect(executedQueries[0]).toBe("SELECT id, box FROM blocks WHERE id IN ('doc-same') ORDER BY id ASC LIMIT 50 OFFSET 0");
        expect(r1).toBe("box-shared");
        expect(r2).toBe("box-shared");
        expect(r3).toBe("box-shared");
    });

    it("3. 5 秒短缓存生效：缓存期内再次查询 0 次 SQL 穿透", async () => {
        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            executedQueries.push(stmt);
            return [{ id: "doc-cached", box: "box-cached" }] as T[];
        });

        const coalescer = new SQLQueryCoalescer({ sqlExecutor: mockExecutor, cacheTTL: 5000 });

        const first = await coalescer.queryDocBox("doc-cached");
        expect(first).toBe("box-cached");
        expect(mockExecutor).toHaveBeenCalledTimes(1);

        // 立即再次查询：命中缓存，不执行 SQL
        const second = await coalescer.queryDocBox("doc-cached");
        expect(second).toBe("box-cached");
        expect(mockExecutor).toHaveBeenCalledTimes(1);
    });

    it("4. 批量超时熔断与逐项降级重试 (3000ms 熔断保护模拟)", async () => {
        const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

        // 模拟批量 IN 查询超时（用 30ms 快速超时），单行查询正常返回
        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            executedQueries.push(stmt);
            if (stmt.includes("IN (")) {
                // 模拟批量查询挂起超出超时
                await new Promise((r) => setTimeout(r, 60));
                return [] as T[];
            }
            if (stmt.includes("id = 'doc-slow-1'")) {
                return [{ box: "box-fallback-1" }] as T[];
            }
            if (stmt.includes("id = 'doc-slow-2'")) {
                return [{ box: "box-fallback-2" }] as T[];
            }
            return [] as T[];
        });

        const coalescer = new SQLQueryCoalescer({
            sqlExecutor: mockExecutor,
            timeoutMs: 30, // 30ms 熔断
        });

        const [r1, r2] = await Promise.all([
            coalescer.queryDocBox("doc-slow-1"),
            coalescer.queryDocBox("doc-slow-2"),
        ]);

        expect(r1).toBe("box-fallback-1");
        expect(r2).toBe("box-fallback-2");

        // 验证执行了 1 次超时批查询 + 2 次逐项单行重试
        expect(mockExecutor).toHaveBeenCalledTimes(3);
        expect(executedQueries[0]).toContain("IN ('doc-slow-1','doc-slow-2')");
        expect(executedQueries[1]).toContain("id = 'doc-slow-1'");
        expect(executedQueries[2]).toContain("id = 'doc-slow-2'");

        warnSpy.mockRestore();
    });

    it("5. 批量查询抛错降级重试，单个失败不拖垮其他成功项", async () => {
        const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            executedQueries.push(stmt);
            if (stmt.includes("IN (")) {
                throw new Error("Simulated Batch SQL Syntax Error");
            }
            if (stmt.includes("id = 'doc-ok'")) {
                return [{ box: "box-ok" }] as T[];
            }
            if (stmt.includes("id = 'doc-fail'")) {
                throw new Error("Doc corrupted");
            }
            return [] as T[];
        });

        const coalescer = new SQLQueryCoalescer({ sqlExecutor: mockExecutor });

        const p1 = coalescer.queryDocBox("doc-ok");
        const p2 = coalescer.queryDocBox("doc-fail");

        await expect(p1).resolves.toBe("box-ok");
        await expect(p2).rejects.toThrow("Doc corrupted");

        warnSpy.mockRestore();
    });

    it("6. checkBlockExists 微任务批合并与布尔判定", async () => {
        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            executedQueries.push(stmt);
            return [{ id: "b-exists" }] as T[];
        });

        const coalescer = new SQLQueryCoalescer({ sqlExecutor: mockExecutor });

        const [e1, e2] = await Promise.all([
            coalescer.checkBlockExists("b-exists"),
            coalescer.checkBlockExists("b-missing"),
        ]);

        expect(e1).toBe(true);
        expect(e2).toBe(false);
        expect(mockExecutor).toHaveBeenCalledTimes(1);
        expect(executedQueries[0]).toBe("SELECT id FROM blocks WHERE id IN ('b-exists','b-missing') ORDER BY id ASC LIMIT 50 OFFSET 0");
    });

    it("7. 包含单引号的 ID 严格进行 SQL 双单引号安全转义", async () => {
        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            executedQueries.push(stmt);
            return [{ id: "doc'quoted'id", box: "box-quoted" }] as T[];
        });

        const coalescer = new SQLQueryCoalescer({ sqlExecutor: mockExecutor });

        const result = await coalescer.queryDocBox("doc'quoted'id");
        expect(result).toBe("box-quoted");
        expect(mockExecutor).toHaveBeenCalledTimes(1);
        expect(executedQueries[0]).toBe("SELECT id, box FROM blocks WHERE id IN ('doc''quoted''id') ORDER BY id ASC LIMIT 50 OFFSET 0");
    });

    it("8. 超过 100 项的大批次自动分块查询 (MAX_BATCH_SIZE 守护)", async () => {
        const mockExecutor = vi.fn(async <T>(stmt: string): Promise<T[]> => {
            executedQueries.push(stmt);
            return [] as T[];
        });

        const coalescer = new SQLQueryCoalescer({ sqlExecutor: mockExecutor });

        const promises: Promise<string>[] = [];
        for (let i = 0; i < 150; i++) {
            promises.push(coalescer.queryDocBox(`doc-bulk-${i}`));
        }

        await Promise.all(promises);

        // 150 项分成了 2 批 (100 + 50)
        expect(mockExecutor).toHaveBeenCalledTimes(2);
        expect(executedQueries[0]).toContain("WHERE id IN (");
        expect(executedQueries[1]).toContain("WHERE id IN (");
    });
});
