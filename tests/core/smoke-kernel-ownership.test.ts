import { describe, it, expect, afterEach } from "vitest";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { verifySandboxOwnership, sweepOrphans } from "../../scripts/lib/smoke-kernel.mjs";

const tempDirs: string[] = [];

function makeTempDir(prefix = "lvh-smoke-owner-"): string {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
    tempDirs.push(dir);
    return dir;
}

function makeMockApi({
    workspaceDir,
    notebooks = [{ id: "scratch-1", name: "siyuan-home-smoke-synthetic" }],
}: {
    workspaceDir: string;
    notebooks?: Array<{ id: string; name: string }>;
}) {
    const calls: Array<{ url: string; payload: any }> = [];
    const removed: string[] = [];
    const api = async (url: string, payload?: any) => {
        calls.push({ url, payload });
        if (url === "/api/notebook/lsNotebooks") {
            return { code: 0, data: { notebooks } };
        }
        if (url === "/api/system/getConf") {
            return { code: 0, data: { system: { workspaceDir } } };
        }
        if (url === "/api/notebook/removeNotebook") {
            removed.push(String(payload?.notebook || ""));
            return { code: 0, data: null };
        }
        throw new Error(`Unexpected URL: ${url}`);
    };
    return { api, calls, removed };
}

describe("smoke-kernel verifySandboxOwnership & sweepOrphans 靶场归属绑定守卫", () => {
    afterEach(() => {
        process.exitCode = 0;
        delete process.env.XIAOLV_SANDBOX_MARKER_PATH;
        while (tempDirs.length > 0) {
            const dir = tempDirs.pop()!;
            try {
                fs.rmSync(dir, { recursive: true, force: true });
            } catch {
                // ignore cleanup errors
            }
        }
    });

    it("1. 缺 port 或缺 workspaceDir 的 marker 一律 fail-closed，0 次 removeNotebook", async () => {
        const wsMissingPort = makeTempDir("lvh-ws-noport-");
        fs.writeFileSync(
            path.join(wsMissingPort, ".xiaolv-sandbox.json"),
            JSON.stringify({ marker: "xiaolv-wave0-sandbox", workspaceDir: wsMissingPort }),
        );
        const m1 = makeMockApi({ workspaceDir: wsMissingPort });
        expect(await verifySandboxOwnership(m1.api, { base: "http://127.0.0.1:19387" })).toBe(false);
        expect(await sweepOrphans(m1.api, { base: "http://127.0.0.1:19387" })).toBe(false);
        expect(m1.removed).toEqual([]);

        const wsMissingDir = makeTempDir("lvh-ws-nodir-");
        fs.writeFileSync(
            path.join(wsMissingDir, ".xiaolv-sandbox.json"),
            JSON.stringify({ marker: "xiaolv-wave0-sandbox", port: 19387 }),
        );
        const m2 = makeMockApi({ workspaceDir: wsMissingDir });
        expect(await verifySandboxOwnership(m2.api, { base: "http://127.0.0.1:19387" })).toBe(false);
        expect(await sweepOrphans(m2.api, { base: "http://127.0.0.1:19387" })).toBe(false);
        expect(m2.removed).toEqual([]);

        const wsOnlyMarker = makeTempDir("lvh-ws-bare-");
        fs.writeFileSync(
            path.join(wsOnlyMarker, ".xiaolv-sandbox.json"),
            JSON.stringify({ marker: "xiaolv-wave0-sandbox" }),
        );
        const m3 = makeMockApi({ workspaceDir: wsOnlyMarker });
        expect(await sweepOrphans(m3.api, { base: "http://127.0.0.1:19387" })).toBe(false);
        expect(m3.removed).toEqual([]);
    });

    it("2. marker 放在目标工作区外（含显式 markerPath 或父目录）一律 fail-closed，0 次 removeNotebook", async () => {
        const outerDir = makeTempDir("lvh-outer-");
        const targetWs = path.join(outerDir, "different-workspace-no-marker");
        fs.mkdirSync(targetWs, { recursive: true });

        // 故障复现场景：外置 marker 只有 { marker: "xiaolv-wave0-sandbox" }
        const outsideMarker = path.join(outerDir, "delta-owner-unbound-synthetic.json");
        fs.writeFileSync(outsideMarker, JSON.stringify({ marker: "xiaolv-wave0-sandbox" }));
        const m1 = makeMockApi({ workspaceDir: targetWs });
        expect(await sweepOrphans(m1.api, { base: "http://127.0.0.1:19387", markerPath: outsideMarker })).toBe(false);
        expect(m1.removed).toEqual([]);

        // 即使父目录有带正确 port/workspaceDir 的 .xiaolv-sandbox.json，只要不在目标工作区自身也拒绝
        fs.writeFileSync(
            path.join(outerDir, ".xiaolv-sandbox.json"),
            JSON.stringify({ marker: "xiaolv-wave0-sandbox", port: 19387, workspaceDir: targetWs }),
        );
        const m2 = makeMockApi({ workspaceDir: targetWs });
        expect(await sweepOrphans(m2.api, { base: "http://127.0.0.1:19387" })).toBe(false);
        expect(m2.removed).toEqual([]);

        // 即使目标工作区内也有合法 marker，显式传入的工作区外 markerPath 同样必须 fail-closed
        fs.writeFileSync(
            path.join(targetWs, ".xiaolv-sandbox.json"),
            JSON.stringify({ marker: "xiaolv-wave0-sandbox", port: 19387, workspaceDir: targetWs }),
        );
        const fullOutsideMarker = path.join(outerDir, "outside-full.json");
        fs.writeFileSync(
            fullOutsideMarker,
            JSON.stringify({ marker: "xiaolv-wave0-sandbox", port: 19387, workspaceDir: targetWs }),
        );
        const m3 = makeMockApi({ workspaceDir: targetWs });
        expect(await sweepOrphans(m3.api, { base: "http://127.0.0.1:19387", markerPath: fullOutsideMarker })).toBe(false);
        expect(m3.removed).toEqual([]);
    });

    it("3. 错端口、错工作区路径或缺失目标端口一律 fail-closed，0 次 removeNotebook", async () => {
        const ws = makeTempDir("lvh-ws-mismatch-");
        const otherWs = makeTempDir("lvh-ws-other-");

        // 错端口
        fs.writeFileSync(
            path.join(ws, ".xiaolv-sandbox.json"),
            JSON.stringify({ marker: "xiaolv-wave0-sandbox", port: 19388, workspaceDir: ws }),
        );
        const mPort = makeMockApi({ workspaceDir: ws });
        expect(await sweepOrphans(mPort.api, { base: "http://127.0.0.1:19387" })).toBe(false);
        expect(mPort.removed).toEqual([]);

        // 错路径
        fs.writeFileSync(
            path.join(ws, ".xiaolv-sandbox.json"),
            JSON.stringify({ marker: "xiaolv-wave0-sandbox", port: 19387, workspaceDir: otherWs }),
        );
        const mWs = makeMockApi({ workspaceDir: ws });
        expect(await sweepOrphans(mWs.api, { base: "http://127.0.0.1:19387" })).toBe(false);
        expect(mWs.removed).toEqual([]);

        // base 缺失端口
        fs.writeFileSync(
            path.join(ws, ".xiaolv-sandbox.json"),
            JSON.stringify({ marker: "xiaolv-wave0-sandbox", port: 19387, workspaceDir: ws }),
        );
        const mNoBasePort = makeMockApi({ workspaceDir: ws });
        expect(await sweepOrphans(mNoBasePort.api, { base: "http://127.0.0.1" })).toBe(false);
        expect(mNoBasePort.removed).toEqual([]);
    });

    it("4. 正向绑定校验：marker 在目标工作区自身且 port 与规范化 workspaceDir 精确一致时允许清扫临时库", async () => {
        const ws = makeTempDir("lvh-ws-valid-");
        const markerFile = path.join(ws, ".xiaolv-sandbox.json");
        fs.writeFileSync(
            markerFile,
            JSON.stringify({
                marker: "xiaolv-wave0-sandbox",
                port: 19387,
                workspaceDir: ws,
            }),
        );

        const m = makeMockApi({
            workspaceDir: ws,
            notebooks: [{ id: "scratch-1", name: "siyuan-home-smoke-synthetic" }],
        });
        expect(await verifySandboxOwnership(m.api, { base: "http://127.0.0.1:19387", markerPath: markerFile })).toBe(true);
        expect(await sweepOrphans(m.api, { base: "http://127.0.0.1:19387" })).toBe(true);
        expect(m.removed).toEqual(["scratch-1"]);
    });

    it("5. 即使 marker 合法，目标内核若含非冒烟笔记本仍拒绝清扫（0 次 removeNotebook）", async () => {
        const ws = makeTempDir("lvh-ws-foreign-");
        fs.writeFileSync(
            path.join(ws, ".xiaolv-sandbox.json"),
            JSON.stringify({ marker: "xiaolv-wave0-sandbox", port: 19387, workspaceDir: ws }),
        );
        const m = makeMockApi({
            workspaceDir: ws,
            notebooks: [
                { id: "real-user-nb", name: "我的知识库" },
                { id: "scratch-1", name: "siyuan-home-smoke-synthetic" },
            ],
        });
        expect(await sweepOrphans(m.api, { base: "http://127.0.0.1:19387" })).toBe(false);
        expect(m.removed).toEqual([]);
    });
});
