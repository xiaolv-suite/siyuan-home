import { afterEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
    assertSelfStartedSandboxOnly,
    findChromePidsForProfile,
    loadSharedSandbox,
    performEmergencyCleanup,
    runInGateH3Sandbox,
} from "../../scripts/lib/gate-h3-sandbox-runner.mjs";

const tempDirs: string[] = [];

function makeFakeRun(port: number) {
    const runDir = fs.mkdtempSync(path.join(os.tmpdir(), "lvhome-gateh3-unit-"));
    tempDirs.push(runDir);
    const wsDir = path.join(runDir, "ws");
    const homeDir = path.join(runDir, "home");
    const browserProfileDir = path.join(runDir, "chrome-profile");
    fs.mkdirSync(wsDir, { recursive: true });
    fs.mkdirSync(homeDir, { recursive: true });
    fs.mkdirSync(browserProfileDir, { recursive: true });
    const marker = {
        marker: "xiaolv-wave0-sandbox",
        runId: path.basename(runDir),
        canonicalRealpath: fs.realpathSync(runDir),
        pid: process.pid,
        kernelPid: 77701,
        kernelCreatedAtMs: Date.now(),
        port,
        wsDir,
        homeDir,
        createdAt: new Date().toISOString(),
    };
    fs.writeFileSync(path.join(runDir, ".xiaolv-sandbox.json"), JSON.stringify(marker, null, 2));
    return {
        runId: marker.runId,
        port,
        runDir,
        wsDir,
        homeDir,
        browserProfileDir,
        baseURL: `http://127.0.0.1:${port}`,
    };
}

describe("Gate-H3 隔离沙箱 Fail-Closed 与受管 Chrome 负例回归", () => {
    afterEach(() => {
        for (const d of tempDirs.splice(0)) {
            try { fs.rmSync(d, { recursive: true, force: true }); } catch {}
        }
        vi.restoreAllMocks();
    });

    it("1. 禁止外部 --base/--token 或 SIYUAN_BASE_URL/SIYUAN_TOKEN 附着运行", () => {
        expect(() => assertSelfStartedSandboxOnly({ argv: ["--base=http://127.0.0.1:6806"], env: {} })).toThrow(/SANDBOX-ONLY/);
        expect(() => assertSelfStartedSandboxOnly({ argv: [], env: { SIYUAN_TOKEN: "abc" } })).toThrow(/SANDBOX-ONLY/);
        expect(() => assertSelfStartedSandboxOnly({ argv: [], env: {} })).not.toThrow();
    });

    it("2. findChromePidsForProfile 探针异常 Fail-Closed 抛错，严格按 CHROME_PATH + --user-data-dir 过滤", () => {
        expect(() =>
            findChromePidsForProfile("C:\\tmp\\profile-1", {
                execSyncFn: () => { throw new Error("CIM timeout"); },
            }),
        ).toThrow(/SANDBOX-BROWSER-PROBE-FAILED/);

        const pids = findChromePidsForProfile("C:\\tmp\\profile-1", {
            execSyncFn: () =>
                JSON.stringify([
                    { pid: 1001, exe: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", cmd: 'chrome.exe --user-data-dir="C:\\tmp\\profile-1"' },
                    { pid: 1002, exe: "C:\\Other\\chromium.exe", cmd: 'chromium.exe --user-data-dir="C:\\tmp\\profile-1"' },
                    { pid: 1003, exe: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", cmd: 'chrome.exe --user-data-dir="C:\\tmp\\other"' },
                ]),
        });
        expect(pids).toEqual([1001]);
    });

    it("3. 负例：浏览器启动已开始但 0 PID 登记 / 未核验时，正常退出路径保留带标记目录并抛错非零退出", async () => {
        const realShared = await loadSharedSandbox();
        const run = makeFakeRun(32461);
        const safeDeleteSpy = vi.fn(() => {
            fs.rmSync(run.runDir, { recursive: true, force: true });
            return true;
        });
        const mockShared = {
            ...realShared,
            assertValidPort: vi.fn(),
            getListeningPids: vi.fn(() => new Set()),
            captureHostConfigHashes: vi.fn(() => ({ workspaceJson: "h1", portJson: "h2" })),
            assertHostUnchanged: vi.fn(() => ({ ok: true })),
            createSandboxRun: vi.fn(() => run),
            startIsolatedKernel: vi.fn(async ({ onSpawn }) => {
                const info = { child: null, pid: 77701, port: 32461, expectedMarker: { kernelPid: 77701 } };
                onSpawn?.(info);
                return info;
            }),
            cleanupVerifiedBrowserPids: vi.fn(async () => []),
            stopIsolatedKernel: vi.fn(async () => ({ httpExitSent: true, probeError: null })),
            inspectProcessIdentity: vi.fn(() => null),
            waitForPortFree: vi.fn(async () => true),
            safeDeleteSandboxRun: safeDeleteSpy,
        };

        await expect(
            runInGateH3Sandbox(
                { port: 32461, shared: mockShared, registerSignals: false, releaseWaitMs: 50 },
                async ({ startKernel, markBrowserLaunchStarted, markBrowserUnverified }) => {
                    await startKernel();
                    markBrowserLaunchStarted();
                    markBrowserUnverified("0_chrome_pids_for_profile");
                },
            ),
        ).rejects.toThrow(/SANDBOX-CLEANUP-UNVERIFIED/);

        expect(safeDeleteSpy).not.toHaveBeenCalled();
        expect(fs.existsSync(run.runDir)).toBe(true);
        expect(fs.existsSync(path.join(run.runDir, ".xiaolv-sandbox.json"))).toBe(true);
    });

    it("4. 负例：browser.close() 抛错时绝不吞错，保留沙箱目录并抛出非零退出", async () => {
        const realShared = await loadSharedSandbox();
        const run = makeFakeRun(32462);
        const safeDeleteSpy = vi.fn(() => true);
        const mockShared = {
            ...realShared,
            assertValidPort: vi.fn(),
            getListeningPids: vi.fn(() => new Set()),
            captureHostConfigHashes: vi.fn(() => ({ workspaceJson: "h1", portJson: "h2" })),
            assertHostUnchanged: vi.fn(() => ({ ok: true })),
            createSandboxRun: vi.fn(() => run),
            startIsolatedKernel: vi.fn(async ({ onSpawn }) => {
                const info = { child: null, pid: 77702, port: 32462, expectedMarker: { kernelPid: 77702 } };
                onSpawn?.(info);
                return info;
            }),
            verifyBrowserProcessOwnership: vi.fn(() => ({ owned: true, reason: "ok" })),
            cleanupVerifiedBrowserPids: vi.fn(async () => [{ pid: 9991, released: true }]),
            stopIsolatedKernel: vi.fn(async () => ({ httpExitSent: true, probeError: null })),
            inspectProcessIdentity: vi.fn((pid) => (pid === 9991 ? { creationTimeMs: 12345 } : null)),
            waitForPortFree: vi.fn(async () => true),
            safeDeleteSandboxRun: safeDeleteSpy,
        };

        await expect(
            runInGateH3Sandbox(
                { port: 32462, shared: mockShared, registerSignals: false, releaseWaitMs: 50 },
                async ({ startKernel, markBrowserLaunchStarted, registerBrowserPid, markBrowserRegistrationComplete, markBrowserCloseError }) => {
                    await startKernel();
                    markBrowserLaunchStarted();
                    registerBrowserPid(9991);
                    markBrowserRegistrationComplete();
                    markBrowserCloseError(new Error("close failed"));
                },
            ),
        ).rejects.toThrow(/Browser context close failed/);

        expect(safeDeleteSpy).not.toHaveBeenCalled();
        expect(fs.existsSync(run.runDir)).toBe(true);
    });

    it("5. 负例：SIGINT 在浏览器未完成 PID 登记期间触发，emergencyCleanup 置空 runDir 只停核不删目录与 marker", async () => {
        const realShared = await loadSharedSandbox();
        const run = makeFakeRun(32463);
        const emergencyReports: any[] = [];
        const exitSpy = vi.spyOn(process, "exit").mockImplementation((() => undefined) as any);
        const safeDeleteSpy = vi.fn(() => true);

        const mockShared = {
            ...realShared,
            assertValidPort: vi.fn(),
            getListeningPids: vi.fn(() => new Set()),
            captureHostConfigHashes: vi.fn(() => ({ workspaceJson: "h1", portJson: "h2" })),
            assertHostUnchanged: vi.fn(() => ({ ok: true })),
            createSandboxRun: vi.fn(() => run),
            startIsolatedKernel: vi.fn(async ({ onSpawn }) => {
                const info = { child: null, pid: 77703, port: 32463, expectedMarker: { kernelPid: 77703, kernelCreatedAtMs: null } };
                onSpawn?.(info);
                return info;
            }),
            cleanupVerifiedBrowserPids: vi.fn(async () => []),
            stopIsolatedKernel: vi.fn(async () => ({ httpExitSent: true, probeError: null })),
            inspectProcessIdentity: vi.fn(() => null),
            waitForPortFree: vi.fn(async () => true),
            emergencyCleanupSandbox: vi.fn((args) => realShared.emergencyCleanupSandbox(args)),
            safeDeleteSandboxRun: safeDeleteSpy,
        };

        try {
            await expect(
                runInGateH3Sandbox(
                    {
                        port: 32463,
                        shared: mockShared,
                        registerSignals: true,
                        releaseWaitMs: 50,
                        onEmergencyCleanup: (rep) => emergencyReports.push(rep),
                    },
                    async ({ startKernel, markBrowserLaunchStarted }) => {
                        await startKernel();
                        markBrowserLaunchStarted();
                        process.emit("SIGINT", "SIGINT");
                        throw new Error("interrupted during browser launch");
                    },
                ),
            ).rejects.toThrow(/interrupted during browser launch/);

            expect(exitSpy).toHaveBeenCalledWith(130);
            expect(mockShared.emergencyCleanupSandbox).toHaveBeenCalledTimes(1);
            expect(mockShared.emergencyCleanupSandbox.mock.calls[0][0].run.runDir).toBe("");
            expect(emergencyReports[0]).toMatchObject({
                browsersCleared: false,
                dirDeleted: false,
                preservedForDoctor: true,
            });
            expect(safeDeleteSpy).not.toHaveBeenCalled();
            expect(fs.existsSync(run.runDir)).toBe(true);
            expect(fs.existsSync(path.join(run.runDir, ".xiaolv-sandbox.json"))).toBe(true);

            const directOut = performEmergencyCleanup({
                shared: realShared,
                run,
                spawned: null,
                browserEntries: [],
                browserLaunchStarted: true,
                releaseWaitMs: 50,
            });
            expect(directOut.dirDeleted).toBe(false);
            expect(directOut.preservedForDoctor).toBe(true);
            expect(fs.existsSync(run.runDir)).toBe(true);
        } finally {
            exitSpy.mockRestore();
        }
    });

    it("6. 负例：stopIsolatedKernel 遇到 probeError 或内核 PID 仍存活时保留带标记目录并抛错非零退出", async () => {
        const realShared = await loadSharedSandbox();
        const run = makeFakeRun(32464);
        const safeDeleteSpy = vi.fn(() => true);

        const mockShared = {
            ...realShared,
            assertValidPort: vi.fn(),
            getListeningPids: vi.fn(() => new Set()),
            captureHostConfigHashes: vi.fn(() => ({ workspaceJson: "h1", portJson: "h2" })),
            assertHostUnchanged: vi.fn(() => ({ ok: true })),
            createSandboxRun: vi.fn(() => run),
            startIsolatedKernel: vi.fn(async ({ onSpawn }) => {
                const info = { child: null, pid: 77704, port: 32464, expectedMarker: { kernelPid: 77704 } };
                onSpawn?.(info);
                return info;
            }),
            cleanupVerifiedBrowserPids: vi.fn(async () => []),
            stopIsolatedKernel: vi.fn(async () => ({ httpExitSent: false, probeError: "netstat failed" })),
            inspectProcessIdentity: vi.fn(() => ({ name: "SiYuan-Kernel.exe" })),
            waitForPortFree: vi.fn(async () => true),
            safeDeleteSandboxRun: safeDeleteSpy,
        };

        await expect(
            runInGateH3Sandbox(
                { port: 32464, shared: mockShared, registerSignals: false, releaseWaitMs: 50 },
                async ({ startKernel }) => {
                    await startKernel();
                },
            ),
        ).rejects.toThrow(/netstat failed/);

        expect(safeDeleteSpy).not.toHaveBeenCalled();
        expect(fs.existsSync(run.runDir)).toBe(true);
        expect(fs.existsSync(path.join(run.runDir, ".xiaolv-sandbox.json"))).toBe(true);
    });

    it("7. 负例（真实信号 + 纯函数）：部分浏览器 PID 登记后遇归属拒绝触发 SIGTERM（browserRegistrationComplete=false），只清退已核验部分 PID 与内核并保留沙箱目录与 marker", async () => {
        const realShared = await loadSharedSandbox();
        const run = makeFakeRun(32465);
        const emergencyReports: any[] = [];
        const emergencyCalls: any[] = [];
        let exitCode: number | null = null;
        const safeDeleteSpy = vi.fn(() => true);

        const mockShared = {
            ...realShared,
            assertValidPort: vi.fn(),
            getListeningPids: vi.fn(() => new Set()),
            captureHostConfigHashes: vi.fn(() => ({ workspaceJson: "h1", portJson: "h2" })),
            assertHostUnchanged: vi.fn(() => ({ ok: true })),
            createSandboxRun: vi.fn(() => run),
            startIsolatedKernel: vi.fn(async ({ onSpawn }) => {
                const info = { child: null, pid: 77705, port: 32465, expectedMarker: { kernelPid: 77705, kernelCreatedAtMs: null } };
                onSpawn?.(info);
                return info;
            }),
            inspectProcessIdentity: vi.fn((pid) => {
                if (pid === 44551 || pid === 44552) {
                    return { pid, name: "chrome.exe", executablePath: realShared.CHROME_PATH, creationTimeMs: 1700000000000, commandLine: `--user-data-dir="${run.browserProfileDir}"` };
                }
                return null;
            }),
            verifyBrowserProcessOwnership: vi.fn((proc) => {
                if (proc?.pid === 44551) return { owned: true, reason: "verified" };
                return { owned: false, reason: "browser_user_data_dir_mismatch:wrong-profile" };
            }),
            cleanupVerifiedBrowserPids: vi.fn(async (entries) => entries.map((e: any) => ({ pid: e.pid, released: true }))),
            stopIsolatedKernel: vi.fn(async () => ({ httpExitSent: true, probeError: null })),
            waitForPortFree: vi.fn(async () => true),
            emergencyCleanupSandbox: vi.fn((args) => {
                emergencyCalls.push({ runDir: args.run.runDir, browserEntries: [...args.browserEntries], spawnedPid: args.spawned?.pid });
                return realShared.emergencyCleanupSandbox(args);
            }),
            safeDeleteSandboxRun: safeDeleteSpy,
        };

        await expect(
            runInGateH3Sandbox(
                {
                    port: 32465,
                    shared: mockShared,
                    registerSignals: true,
                    releaseWaitMs: 50,
                    onEmergencyCleanup: (rep) => emergencyReports.push(rep),
                    exitFn: (code) => { exitCode = code; },
                },
                async ({ startKernel, markBrowserLaunchStarted, registerBrowserPid }) => {
                    await startKernel();
                    markBrowserLaunchStarted();
                    registerBrowserPid(44551);
                    try {
                        registerBrowserPid(44552);
                    } catch (err) {
                        process.emit("SIGTERM", "SIGTERM");
                        throw err;
                    }
                },
            ),
        ).rejects.toThrow(/SANDBOX-BROWSER-UNVERIFIED/);

        expect(exitCode).toBe(143);
        expect(emergencyCalls).toHaveLength(1);
        expect(emergencyCalls[0].runDir).toBe("");
        expect(emergencyCalls[0].browserEntries.map((b: any) => b.pid)).toEqual([44551]);
        expect(emergencyCalls[0].spawnedPid).toBe(77705);
        expect(emergencyReports[0]).toMatchObject({
            browsersCleared: false,
            dirDeleted: false,
            preservedForDoctor: true,
        });
        expect(safeDeleteSpy).not.toHaveBeenCalled();
        expect(fs.existsSync(run.runDir)).toBe(true);
        expect(fs.existsSync(path.join(run.runDir, ".xiaolv-sandbox.json"))).toBe(true);

        // 纯函数直接复测：部分登记（1 个 PID 在列但 browserRegistrationComplete=false）也必须保留目录
        const partialDirect = performEmergencyCleanup({
            shared: mockShared,
            run,
            spawned: null,
            browserEntries: [{ pid: 44551, createdAtMs: 1700000000000 }],
            browserLaunchStarted: true,
            browserRegistrationComplete: false,
            releaseWaitMs: 50,
        });
        expect(partialDirect.dirDeleted).toBe(false);
        expect(partialDirect.preservedForDoctor).toBe(true);
        expect(partialDirect.preserveReason).toBe("browser_pid_registration_incomplete");
        expect(fs.existsSync(run.runDir)).toBe(true);
    });
});
