import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import {
    HOME_CHUNK_FILES,
    HomeChunkLoadError,
    __HOME_CHUNK_HOST_EPOCH_FOR_TESTS__,
    __registerHomeChunkForTests,
    __resetHomeChunksForTests,
    disposeHomeChunks,
    isHomeChunkLoaded,
    loadHomeChunk,
    tryLoadHomeChunk,
} from "@/core/home-chunks/loader";
import { HOME_CHUNK_REVS } from "@/core/home-chunks/chunk-revs.generated";

const ROOT = path.resolve(__dirname, "../..");
const MANIFEST = path.join(ROOT, "scripts", "home-chunks.manifest.json");

describe("Wave H0 懒分包加载器", () => {
    beforeEach(() => {
        __resetHomeChunksForTests();
        delete (globalThis as any).__LV_HOME_CHUNKS__;
    });
    afterEach(() => {
        __resetHomeChunksForTests();
        delete (globalThis as any).__LV_HOME_CHUNKS__;
        delete (globalThis as any).__LV_HOME_CHUNK_PROMISES__;
    });

    it("四个分包文件名固定，?rev= 摘要随产物生成", () => {
        expect(HOME_CHUNK_FILES).toEqual({
            "io-tools": "home-io-tools.js",
            "vehicle-anniv": "home-vehicle-anniv.js",
            study: "home-study.js",
            "settings-dr": "home-settings-dr.js",
            "quick-flow": "home-quick-flow.js",
            "sandbox": "home-sandbox.js",
            "diary-footprint": "home-diary-footprint.js",
        });
        if (fs.existsSync(MANIFEST)) {
            const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
            for (const item of manifest.chunks) {
                expect(HOME_CHUNK_REVS[item.name], `missing rev for ${item.name}`).toBeTruthy();
            }
        }
    });

    it("冷启动不加载任何分包：未注册、无 promise", () => {
        expect(isHomeChunkLoaded("io-tools")).toBe(false);
        expect(isHomeChunkLoaded("study")).toBe(false);
        expect((globalThis as any).__LV_HOME_CHUNK_PROMISES__).toBeUndefined();
        expect((globalThis as any).__LV_HOME_CHUNKS__).toBeUndefined();
    });

    it("点 CSV/车辆/学业/设置时按需返回分包 API（测试注册表模拟脚本注册）", async () => {
        const io = { openCsvImportDialog: vi.fn() };
        __registerHomeChunkForTests("io-tools", io);
        expect(isHomeChunkLoaded("io-tools")).toBe(true);
        await expect(loadHomeChunk("io-tools")).resolves.toBe(io);
        expect(isHomeChunkLoaded("study")).toBe(false);
    });

    it("分包缺失/加载失败不崩：tryLoadHomeChunk 返回 null 并回报可读错误", async () => {
        const onError = vi.fn();
        const api = await tryLoadHomeChunk("study", onError);
        expect(api).toBeNull();
        expect(onError).toHaveBeenCalledTimes(1);
        expect(String(onError.mock.calls[0][0])).toContain("home-study.js");
        expect(String(onError.mock.calls[0][0])).toContain("加载失败");
    });

    it("loadHomeChunk 失败抛 HomeChunkLoadError（含分包名），调用方可提示", async () => {
        await expect(loadHomeChunk("settings-dr")).rejects.toBeInstanceOf(HomeChunkLoadError);
        await expect(loadHomeChunk("settings-dr")).rejects.toThrow(/home-settings-dr\.js/);
    });

    it("产物清单与 public 文件 SHA 一致（防止提交过期分包）", () => {
        if (!fs.existsSync(MANIFEST)) return;
        const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));
        for (const item of manifest.chunks) {
            const file = path.join(ROOT, "public", item.file);
            expect(fs.existsSync(file), `missing ${item.file} — run pnpm build:chunks`).toBe(true);
            const buf = fs.readFileSync(file);
            expect(buf.byteLength).toBe(item.bytes);
            expect(crypto.createHash("sha256").update(buf).digest("hex")).toBe(item.sha256);
            expect(item.rev).toBe(HOME_CHUNK_REVS[item.name]);
        }
    });

    it("W5-B3 分包导出不泄漏 window：外层 IIFE 包裹、无 __LV_HOME_CHUNK_EXPORT__/顶层 var", () => {
        for (const file of Object.values(HOME_CHUNK_FILES)) {
            const code = fs.readFileSync(path.join(ROOT, "public", file), "utf8");
            expect(code.startsWith(";(function(){\n"), `${file} must be wrapped in an outer IIFE`).toBe(true);
            expect(code.trimEnd().endsWith("})();"), `${file} must close the outer IIFE`).toBe(true);
            expect(code.includes("__LV_HOME_CHUNK_EXPORT__"), `${file} must not contain __LV_HOME_CHUNK_EXPORT__`).toBe(false);
            expect(/^var\s+[A-Za-z_$][\w$]*\s*=/.test(code), `${file} must not start with a top-level var`).toBe(false);
            expect(code.includes("__LV_HOME_CHUNKS__"), `${file} must still register __LV_HOME_CHUNKS__`).toBe(true);
            expect(/\brequire\s*\(/.test(code), `${file} must not contain require()`).toBe(false);
            expect(/\beval\s*\(|new\s+Function\b/.test(code), `${file} must not contain eval/new Function`).toBe(false);
        }
    });

    it("宿主注册表不反向导入被拆分模块（防止主包把分包代码又拉回来）", () => {
        const host = fs.readFileSync(path.join(ROOT, "src/core/home-chunks/host.generated.ts"), "utf8");
        for (const mod of ["csv-import-dialog", "offline-manual-exporter", "sharecard-dialog", "settings.svelte", "study.svelte"]) {
            expect(host).not.toContain(mod);
        }
    });

    it("四个触发点均改为按需加载，冷启动静态 import 已移除", () => {
        const read = (p: string) => fs.readFileSync(path.join(ROOT, p), "utf8");
        const overview = read("src/panels/screens/overview.svelte");
        expect(overview).not.toContain('import AnniversaryHub from "./anniversary-hub.svelte"');
        expect(overview).toContain('tryLoadHomeChunk("vehicle-anniv"');

        const tab = read("src/panels/tab-panel.svelte");
        expect(tab).toContain('await loadHomeChunk("study")');
        expect(tab).toContain('await loadHomeChunk("quick-flow")');
        expect(tab).not.toContain('import("./screens/study.svelte")');
        expect(tab).not.toContain('import("./quick-capture.svelte")');

        const index = read("src/index.ts");
        expect(index).not.toContain('import HomeSettingsPanel from "@/panels/settings.svelte"');
        expect(index).toContain('tryLoadHomeChunk("settings-dr"');

        const drawer = read("src/core/ledger-detail-drawer.ts");
        expect(drawer).toContain('tryLoadHomeChunk("vehicle-anniv"');
        expect(drawer).not.toContain('await import("./vehicle-drawer")');

        const ledgerModals = read("src/core/ledger-modals.ts");
        expect(ledgerModals).toContain('loadHomeChunk("io-tools")');
        expect(ledgerModals).not.toContain('await import("@/core/csv-import-dialog")');

        const drawerActions = read("src/core/drawer-actions.ts");
        expect(drawerActions).toContain('loadHomeChunk("io-tools")');
        expect(drawerActions).not.toContain('from "./sharecard"');
    });

    it("每个分包失败都返回可读错误，入口不白屏", async () => {
        for (const name of Object.keys(HOME_CHUNK_FILES) as Array<keyof typeof HOME_CHUNK_FILES>) {
            const onError = vi.fn();
            await expect(tryLoadHomeChunk(name, onError)).resolves.toBeNull();
            expect(onError).toHaveBeenCalledTimes(1);
            expect(String(onError.mock.calls[0][0])).toContain(HOME_CHUNK_FILES[name]);
        }
    });

    it("停用重启用/换 rev：旧缓存（rev 不匹配）必须失效并回落到重新加载", async () => {
        const w = globalThis as any;
        const stale = { openCsvImportDialog: vi.fn() };
        w.__LV_HOME_CHUNKS__ = { "io-tools": stale };
        w.__LV_HOME_CHUNK_META__ = {
            "io-tools": { rev: "2020-old", epoch: __HOME_CHUNK_HOST_EPOCH_FOR_TESTS__ },
        };
        expect(isHomeChunkLoaded("io-tools")).toBe(false);
        await expect(loadHomeChunk("io-tools")).rejects.toBeInstanceOf(HomeChunkLoadError);
        expect(w.__LV_HOME_CHUNKS__["io-tools"]).toBeUndefined();
        expect(w.__LV_HOME_CHUNK_META__["io-tools"]).toBeUndefined();
    });

    it("停用重启用/热更新：旧宿主 epoch 的缓存即使 rev 相同也必须失效", async () => {
        const w = globalThis as any;
        const stale = { study: true };
        w.__LV_HOME_CHUNKS__ = { study: stale };
        w.__LV_HOME_CHUNK_META__ = { study: { rev: HOME_CHUNK_REVS.study, epoch: Symbol("old-host") } };
        expect(isHomeChunkLoaded("study")).toBe(false);
        await expect(loadHomeChunk("study")).rejects.toBeInstanceOf(HomeChunkLoadError);
        expect(w.__LV_HOME_CHUNKS__.study).toBeUndefined();
        expect(w.__LV_HOME_CHUNK_META__.study).toBeUndefined();
    });

    it("disposeHomeChunks 清空注册表/进行中 Promise/元数据并移除脚本节点", () => {
        const w = globalThis as any;
        w.__LV_HOME_CHUNKS__ = { study: {} };
        w.__LV_HOME_CHUNK_PROMISES__ = { study: Promise.resolve({}) };
        w.__LV_HOME_CHUNK_META__ = { study: { rev: "x", epoch: __HOME_CHUNK_HOST_EPOCH_FOR_TESTS__ } };
        const remove = vi.fn();
        vi.stubGlobal("document", { querySelectorAll: () => [{ remove }] });
        disposeHomeChunks();
        expect(w.__LV_HOME_CHUNKS__).toBeUndefined();
        expect(w.__LV_HOME_CHUNK_PROMISES__).toBeUndefined();
        expect(w.__LV_HOME_CHUNK_META__).toBeUndefined();
        expect(remove).toHaveBeenCalledTimes(1);
        vi.unstubAllGlobals();
    });
});
