import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { SCHEMA_CATALOG } from "@/core/schema-catalog";

describe("S0 基准测试防线固化 (Baseline Invariants)", () => {
    it("1. 34 个生活台账模块元模型完整存在于 SCHEMA_CATALOG", () => {
        const moduleIds = Object.keys(SCHEMA_CATALOG);
        expect(moduleIds.length).toBe(34);
        expect(moduleIds).toContain("certs");
        expect(moduleIds).toContain("medicine");
        expect(moduleIds).toContain("vehicles");
        expect(moduleIds).toContain("memberships");
        expect(moduleIds).toContain("software");
    });

    it("2. vite.config.ts 严格锁定 codeSplitting: false 防崩溃红线", () => {
        const viteConfig = fs.readFileSync(path.resolve(process.cwd(), "vite.config.ts"), "utf-8");
        expect(viteConfig).toMatch(/codeSplitting:\s*false/);
    });

    it("3. package.json 规范与依赖约束", () => {
        const pkg = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "package.json"), "utf-8"));
        const plugin = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), "plugin.json"), "utf-8"));
        expect(pkg.name).toBe("siyuan-home");
        expect(pkg.version).toMatch(/^\d{4}\.\d+\.\d+$/);
        expect(pkg.version).toBe(plugin.version);
    });

    it("4. 入口上帝类 src/index.ts 初始行数在基线范围内 (不超过 1480 行)", () => {
        const indexContent = fs.readFileSync(path.resolve(process.cwd(), "src/index.ts"), "utf-8");
        const lines = indexContent.split("\n").length;
        expect(lines).toBeLessThanOrEqual(1480);
    });
});
