import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(__dirname, "../..");
const viteSource = fs.readFileSync(path.join(ROOT, "vite.config.ts"), "utf8");
const packageJson = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));

function loadResolver() {
    const match = viteSource.match(/function resolveReleaseZipMtime\(\): Date \{[\s\S]*?\n\}/);
    if (!match) throw new Error("resolveReleaseZipMtime not found");
    const js = match[0].replace(/\): Date \{/, ") {").replace(/: Date(\s|;)/g, "$1");
    const context: any = {
        Date,
        process: { env: {} as Record<string, string | undefined> },
        pluginManifest: { version: "2026.12.71" },
    };
    vm.createContext(context);
    const resolver = vm.runInContext(`${js}\nresolveReleaseZipMtime`, context);
    return { resolver, context };
}

describe("T-W3-03 home deterministic package.zip mtime & workflow guards", () => {
    it("locks CalVer lastDay + (patch-lastDay)*2s & SOURCE_DATE_EPOCH priority", () => {
        const { resolver, context } = loadResolver();
        const at = (version: string, epoch?: string) => {
            context.pluginManifest.version = version;
            context.process.env.SOURCE_DATE_EPOCH = epoch;
            return resolver().toISOString();
        };
        expect(at("2026.12.31")).toBe("2026-12-31T12:00:00.000Z");
        expect(at("2026.12.32")).toBe("2026-12-31T12:00:02.000Z");
        expect(at("2026.12.60")).toBe("2026-12-31T12:00:58.000Z");
        expect(at("2026.12.61")).toBe("2026-12-31T12:01:00.000Z");
        expect(at("2026.12.100")).toBe("2026-12-31T12:02:18.000Z");
        expect(at("2026.11.61")).toBe("2026-11-30T12:01:02.000Z");
        expect(at("2026.2.100")).toBe("2026-02-28T12:02:24.000Z");
        expect(at("2027.1.1")).toBe("2027-01-01T12:00:00.000Z");
        expect(at("2026.12.61", "1700000000")).toBe("2023-11-14T22:13:20.000Z");
    });

    it("uses fixed RELEASE_ZIP_MTIME, sorted entries, level 9 and no wall-clock Date.now", () => {
        expect(viteSource).toContain("const RELEASE_ZIP_MTIME = resolveReleaseZipMtime();");
        expect(viteSource).toContain("date: RELEASE_ZIP_MTIME");
        expect(viteSource).toContain("readdirSync(dir).sort()");
        expect(viteSource).toContain('compressionOptions: { level: 9 }');
        expect(viteSource).toMatch(/\\d\{1,3\}/);
        expect(viteSource).toContain("const extraSeconds = (patch - lastDay) * 2;");
        expect(viteSource).not.toContain("Date.now()");
        expect(viteSource).not.toContain('import zipPack from "vite-plugin-zip-pack"');
        expect(viteSource).toContain("function deterministicZipPack");
    });

    it("release/preflight never overwrite deterministic package.zip with Info-ZIP mtimes", () => {
        const release = fs.readFileSync(path.join(ROOT, ".github/workflows/release.yml"), "utf8");
        expect(release).toMatch(/zip-from-dist:\s*false/);
        expect(release).not.toMatch(/zip-from-dist:\s*true/);
        const preflight = fs.readFileSync(path.join(ROOT, ".github/workflows/linux-zip-preflight.yml"), "utf8");
        expect(preflight).not.toMatch(/\bzip\s+-r\b/);
        expect(preflight).toContain("pnpm build");
    });

    it("repro:audit double-build script is wired into package.json and CI post-test", () => {
        expect(packageJson.scripts["repro:audit"]).toBe("node scripts/reproducible-build-audit.cjs");
        const script = fs.readFileSync(path.join(ROOT, "scripts/reproducible-build-audit.cjs"), "utf8");
        expect(script).toMatch(/for \(let round = 1; round <= 2; round \+= 1\)/);
        expect(script).toContain("dist/index.js");
        expect(script).toContain("dist/index.css");
        expect(script).toContain("package.zip");
        expect(script).toMatch(/createHash\(['"]sha256['"]\)/);
        const ci = fs.readFileSync(path.join(ROOT, ".github/workflows/ci.yml"), "utf8");
        expect(ci).toMatch(/post-test-commands:[\s\S]*pnpm run repro:audit/);
    });
});
