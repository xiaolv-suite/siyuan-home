import { describe, test, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import {
    createLvKitShim,
    disposeWave4CanaryShim,
    getWave4CanaryShim,
    initWave4CanaryShim,
    isWave4CanaryShimActive,
} from "@/libs/wave4-canary-shim";

const ROOT = process.cwd();
const RUNTIME_ASSET = path.resolve(ROOT, "public", "lv-kit-runtime.js");
const RUNTIME_SHA256 = "2f1c60c652b220b58bbb096376e09d95926b234968cd523862c787dbc272d7d4";
const RUNTIME_BYTES = 11839;
const RUNTIME_SYMBOL = Symbol.for("xiaolv.runtime.v2");

function readRuntimeAsset(): string {
    return fs.readFileSync(RUNTIME_ASSET, "utf8");
}

function makeRuntimeHost(): { host: Record<string | symbol, unknown> } {
    const sandbox: Record<string, unknown> = { AbortController, performance, console };
    vm.createContext(sandbox);
    vm.runInContext(readRuntimeAsset(), sandbox, { filename: "lv-kit-runtime.js" });
    const host = vm.runInContext("globalThis", sandbox) as Record<string | symbol, unknown>;
    return { host };
}

describe("T-W4-01 canary (siyuan-home)", () => {
    test("public/lv-kit-runtime.js 为根仓原样资产（Vite 静态拷贝不改写）", () => {
        const buf = fs.readFileSync(RUNTIME_ASSET);
        const code = buf.toString("utf8");
        expect(buf.length).toBe(RUNTIME_BYTES);
        expect(crypto.createHash("sha256").update(buf).digest("hex")).toBe(RUNTIME_SHA256);
        expect(code).toContain("xiaolv.runtime.v2");
        expect(code).toContain("microkernel");
        expect(code).not.toMatch(/\b(?:window|globalThis)\.__LV_[A-Z0-9_]+__\s*=/);
        const distAsset = path.resolve(ROOT, "dist", "lv-kit-runtime.js");
        if (fs.existsSync(distAsset)) {
            expect(fs.readFileSync(distAsset).equals(buf)).toBe(true);
        }
    });

    test("有 runtime 接入共享模式、共享写单写者、legacy 只读穿透桥不写旧全局", async () => {
        const { host } = makeRuntimeHost();
        const legacyHub = { capsule: (x: string) => `legacy:${x}` };
        const legacyGlobals: Record<string, unknown> = {
            __LV_KIT_RUNTIME_V2__: { version: 2 },
            __LV_NOTICE_HUB__: legacyHub,
            __LV_AI_GATE__: { name: "old-gate" },
            __LV_AI_HUB__: { name: "old-hub" },
            __LV_AI_ROUTER__: { name: "old-router" },
            __LV_KIT_CHUNKS__: { "lv-kit-compass": { version: 210 } },
        };
        for (const [k, v] of Object.entries(legacyGlobals)) host[k] = v;
        const keysBefore = Object.keys(host).filter((k) => k.startsWith("__LV_")).sort();

        const session = await initWave4CanaryShim({
            host,
            pluginId: "siyuan-home",
            pluginVersion: "2026.12.62",
            kitVersion: "2026.12.62",
        });
        expect(session).toBeTruthy();
        expect(session!.mode).toBe("shared");
        expect(session!.runtimeAttached).toBe(true);
        expect(session!.isLeader()).toBe(true);
        expect(getWave4CanaryShim()).toBe(session);
        expect(isWave4CanaryShimActive()).toBe(true);
        expect(Object.keys(host).filter((k) => k.startsWith("__LV_")).sort()).toEqual(keysBefore);
        expect(host.__LV_NOTICE_HUB__).toBe(legacyHub);
        expect(session!.commitSharedWrite(() => 42)).toEqual({ accepted: true, value: 42, reason: "ok" });

        const bridge = session!.legacy;
        expect(bridge.readOnly).toBe(true);
        expect(bridge.read("__LV_NOTICE_HUB__")).toBe(legacyHub);
        expect((bridge.__LV_NOTICE_HUB__ as { capsule: (x: string) => string }).capsule("x")).toBe("legacy:x");
        (bridge as unknown as Record<string, unknown>).__LV_NOTICE_HUB__ = { hacked: true };
        delete (bridge as unknown as Record<string, unknown>).__LV_AI_GATE__;
        Object.defineProperty(bridge, "__LV_NEW_FROM_BRIDGE__", { value: 1 });
        expect(host.__LV_NOTICE_HUB__).toBe(legacyHub);
        expect((host.__LV_AI_GATE__ as { name: string }).name).toBe("old-gate");
        expect("__LV_NEW_FROM_BRIDGE__" in host).toBe(false);
        expect(Object.keys(host).filter((k) => k.startsWith("__LV_")).sort()).toEqual(keysBefore);
        delete host.__LV_AI_HUB__;
        expect(bridge.read("__LV_AI_HUB__")).toBeUndefined();
        expect((bridge.__LV_AI_HUB__ as { name?: string } | undefined)?.name ?? "legacy-unavailable").toBe("legacy-unavailable");

        disposeWave4CanaryShim();
        expect(getWave4CanaryShim()).toBeNull();
        expect(session!.isActive()).toBe(false);
        const state = (host as any)[RUNTIME_SYMBOL];
        expect(state.leases.size).toBe(0);
        expect(state.activeCore).toBeNull();
        expect(state.coreSemver).toBeNull();
        expect(state.hostMounted).toBe(false);
        expect(state.retireCount).toBeGreaterThanOrEqual(1);
        const micro = state.microkernel.inspectMicrokernel();
        expect(micro.leaderId).toBe("");
        expect(micro.candidateIds.length).toBe(0);
        expect(host.__LV_NOTICE_HUB__).toBe(legacyHub);
    });

    test("脚本加载路径成功（/plugins/siyuan-home/lv-kit-runtime.js 原样加载）", async () => {
        const calls: string[] = [];
        const runtimeCode = readRuntimeAsset();
        let sandbox: Record<string, unknown>;
        const documentStub = {
            createElement(tag: string) {
                return { tag, id: "", src: "", async: false, onload: null as null | (() => void), onerror: null as null | (() => void) };
            },
            head: {
                appendChild(el: { src: string; onload: null | (() => void) }) {
                    calls.push(el.src);
                    vm.runInContext(runtimeCode, sandbox, { filename: "lv-kit-runtime.js" });
                    if (typeof el.onload === "function") el.onload();
                },
            },
            body: {},
        };
        sandbox = {
            AbortController,
            performance,
            console,
            document: documentStub,
            location: { protocol: "http:", pathname: "/stage/build/app/index.html" },
        };
        vm.createContext(sandbox);
        const host = vm.runInContext("globalThis", sandbox) as Record<string | symbol, unknown>;
        const session = await initWave4CanaryShim({
            host,
            pluginId: "siyuan-home",
            pluginVersion: "2026.12.62",
        });
        expect(session).toBeTruthy();
        expect(calls).toEqual(["/plugins/siyuan-home/lv-kit-runtime.js"]);
        expect(session!.mode).toBe("shared");
        expect(session!.runtimeAttached).toBe(true);
        expect(session!.isLeader()).toBe(true);
        disposeWave4CanaryShim();
        expect((host as any)[RUNTIME_SYMBOL].leases.size).toBe(0);
    });

    test("无 runtime / 加载失败静默降级轻壳，不创建协议状态、不写旧全局", async () => {
        const legacyHub = { capsule: () => "legacy-ok" };
        const host: Record<string | symbol, unknown> = { __LV_NOTICE_HUB__: legacyHub };
        const session = await initWave4CanaryShim({
            host,
            pluginId: "siyuan-home",
            pluginVersion: "2026.12.62",
        });
        expect(session).toBeTruthy();
        expect(session!.mode).toBe("light-shell");
        expect(session!.runtimeAttached).toBe(false);
        expect(session!.fallbackReason).toBe("runtime_load_failed");
        expect(session!.isLeader()).toBe(false);
        expect(session!.commitSharedWrite(() => "shared").accepted).toBe(false);
        expect(session!.writeWithFencing(() => "local").accepted).toBe(true);
        expect(session!.legacy.read("__LV_NOTICE_HUB__")).toBe(legacyHub);
        expect(host[RUNTIME_SYMBOL]).toBeUndefined();
        expect(Object.keys(host).sort()).toEqual(["__LV_NOTICE_HUB__"]);
        disposeWave4CanaryShim();
        expect(session!.isActive()).toBe(false);
        expect(Object.keys(host).sort()).toEqual(["__LV_NOTICE_HUB__"]);
        expect(host.__LV_NOTICE_HUB__).toBe(legacyHub);
    });

    test("2 新金丝雀(common+home) + 6 旧内联混版共存：单写者/Leader 退任/旧全局只读穿透", () => {
        const { host } = makeRuntimeHost();
        const oldKeys = [
            "__LV_KIT_RUNTIME_V2__",
            "__LV_NOTICE_HUB__",
            "__LV_AI_GATE__",
            "__LV_AI_HUB__",
            "__LV_AI_ROUTER__",
            "__LV_KIT_CHUNKS__",
        ];
        for (const key of oldKeys) host[key] = { key, legacy: true };
        const keysBefore = Object.keys(host).filter((k) => k.startsWith("__LV_")).sort();
        expect(keysBefore.length).toBe(6);

        const common = createLvKitShim({
            host,
            pluginId: "xiaolv-common",
            pluginVersion: "2026.12.62",
            kitVersion: "2026.12.62",
        });
        const home = createLvKitShim({
            host,
            pluginId: "siyuan-home",
            pluginVersion: "2026.12.61",
            kitVersion: "2026.12.61",
        });
        expect(common.mode).toBe("shared");
        expect(home.mode).toBe("shared");
        expect(common.isLeader()).toBe(true);
        expect(home.isLeader()).toBe(false);
        expect(Object.keys(host).filter((k) => k.startsWith("__LV_")).sort()).toEqual(keysBefore);

        const ledger: string[] = [];
        for (let i = 0; i < 10; i += 1) {
            const a = common.commitSharedWrite(() => ledger.push(`common:${i}`));
            const b = home.commitSharedWrite(() => ledger.push(`home:${i}`));
            expect(a.accepted).toBe(true);
            expect(b.accepted).toBe(false);
            expect(b.reason).toBe("fenced_stale_epoch_or_lease");
        }
        expect(ledger.length).toBe(10);
        expect(ledger.every((x) => x.startsWith("common:"))).toBe(true);

        const bridge = home.legacy;
        expect((bridge.read("__LV_NOTICE_HUB__") as { legacy: boolean }).legacy).toBe(true);
        (bridge as unknown as Record<string, unknown>).__LV_NOTICE_HUB__ = { hacked: true };
        expect((host.__LV_NOTICE_HUB__ as { legacy: boolean }).legacy).toBe(true);
        expect(Object.keys(host).filter((k) => k.startsWith("__LV_")).sort()).toEqual(keysBefore);

        const facade = (host as any)[RUNTIME_SYMBOL].microkernel;
        const oldProxy = facade.getLeaderProxy();
        expect(oldProxy.getPluginId()).toBe("xiaolv-common");
        common.dispose();
        expect(home.isLeader()).toBe(true);
        expect(oldProxy.getPluginId()).toBeUndefined();
        const out = home.commitSharedWrite(() => ledger.push("home:after"));
        expect(out.accepted).toBe(true);
        expect(ledger.at(-1)).toBe("home:after");
        home.dispose();
        const state = (host as any)[RUNTIME_SYMBOL];
        expect(state.leases.size).toBe(0);
        expect(state.activeCore).toBeNull();
        expect(state.retireCount).toBeGreaterThanOrEqual(1);
        expect(Object.keys(host).filter((k) => k.startsWith("__LV_")).sort()).toEqual(keysBefore);
    });

    test("插件生命周期接线：onload 初始化 / onunload 退任释放", () => {
        const src = fs.readFileSync(path.resolve(ROOT, "src", "index.ts"), "utf8");
        expect(src).toMatch(/initWave4CanaryShim\s*\(/);
        expect(src).toMatch(/disposer\.add\(\(\) => disposeWave4CanaryShim\(\)\)/);
        const idx = src.indexOf("onunload(");
        expect(idx).toBeGreaterThanOrEqual(0);
        expect(src.slice(idx)).toMatch(/disposeWave4CanaryShim\s*\(/);
    });
});
