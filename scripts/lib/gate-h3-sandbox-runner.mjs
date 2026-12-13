/**
 * 小驴管家 · Wave 0-B 共享隔离沙箱受管接入层 (gate-h3-sandbox-runner.mjs)
 *
 * 严格复用 tests/helpers/hermetic-sandbox.mjs 全部 14 项安全不变量，
 * 并在正常与 5 路信号/异常中断路径强制执行 Fail-Closed 门禁：
 * 1. 仅允许自起并验证归属的沙箱（拒绝 --base/--token/SIYUAN_BASE_URL/SIYUAN_TOKEN）；
 * 2. 受管 Chrome（严格 executablePath: CHROME_PATH + --user-data-dir 枚举真实 PID 并校验归属，0 PID/校验失败禁止导航）；
 * 3. 严禁吞掉 ctx.close()、stopIsolatedKernel、PID 探测或端口释放异常；
 * 4. 任何正常/紧急中断路径下，若浏览器或内核/端口释放未确认，严格保留带 .xiaolv-sandbox.json 标记目录且非零退出！
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { createServer } from "node:net";
import { execFileSync } from "node:child_process";
import { pathToFileURL, fileURLToPath } from "node:url";

const REPO_ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const SHARED_SANDBOX_CANDIDATES = [
    // 仓库内 helper 优先：公开仓 / 干净克隆 / CI 都不依赖任何本机路径。
    path.join(REPO_ROOT_DIR, "tests", "helpers", "hermetic-sandbox.mjs"),
    process.env.XIAOLV_E2E_SHARED_SANDBOX,
    process.env.XIAOLV_E2E_ROOT
        ? path.join(process.env.XIAOLV_E2E_ROOT, "scripts", "e2e", "shared", "hermetic-sandbox.mjs")
        : null,
].filter(Boolean).map((candidate) => path.resolve(candidate));
const SHARED_SANDBOX_PATH = SHARED_SANDBOX_CANDIDATES.find((candidate) => fs.existsSync(candidate))
    || SHARED_SANDBOX_CANDIDATES[0];
export async function loadSharedSandbox(sharedPath = SHARED_SANDBOX_PATH) {
    if (!fs.existsSync(sharedPath)) {
        throw new Error(`[SANDBOX-MISSING] Wave 0-B shared hermetic-sandbox.mjs not found: ${sharedPath}`);
    }
    try {
        return await import(/* @vite-ignore */ pathToFileURL(sharedPath).href);
    } catch {
        const req = createRequire(import.meta.url);
        return req(sharedPath);
    }
}

export function assertSelfStartedSandboxOnly({ argv = process.argv.slice(2), env = process.env } = {}) {
    const hasFlag = (flag) => argv.some((a) => a === flag || String(a).startsWith(`${flag}=`));
    if (hasFlag("--base") || hasFlag("--token") || env.SIYUAN_BASE_URL || env.SIYUAN_TOKEN) {
        throw new Error(
            "[SANDBOX-ONLY] Gate-H3 仅允许自起并验证归属的隔离沙箱，禁止通过 --base/--token 或 SIYUAN_BASE_URL/SIYUAN_TOKEN 附着外部实例",
        );
    }
}

function isPortBindable(port) {
    return new Promise((resolve) => {
        const srv = createServer();
        srv.once("error", () => resolve(false));
        srv.listen(port, "127.0.0.1", () => srv.close(() => resolve(true)));
    });
}

export async function pickAvailableSandboxPort(shared) {
    for (let attempt = 0; attempt < 60; attempt++) {
        const port = 32000 + Math.floor(Math.random() * 1000);
        try {
            shared.assertValidPort(port);
        } catch {
            continue;
        }
        if (shared.getListeningPids(port).size > 0) continue;
        if (await isPortBindable(port)) return port;
    }
    throw new Error("[SANDBOX-PORT] 无法在 32000–32999 分配空闲隔离端口");
}

/**
 * 枚举与沙箱 profile 匹配的受管 chrome.exe PID（fail-closed：探测失败直接抛错，绝不静默返回 []）
 */
export function findChromePidsForProfile(
    browserProfileDir,
    {
        chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
        execSyncFn = execFileSync,
    } = {},
) {
    if (!browserProfileDir) {
        throw new Error("[SANDBOX-BROWSER-PROBE-FAILED] Missing browserProfileDir");
    }
    const normTarget = path.resolve(browserProfileDir).toLowerCase().replace(/\\/g, "/");
    const normChrome = path.resolve(chromePath).toLowerCase().replace(/\\/g, "/");
    const cmd = `Get-CimInstance Win32_Process -Filter "Name = 'chrome.exe'" -ErrorAction Stop | ForEach-Object { [pscustomobject]@{ pid = [int]$_.ProcessId; exe = [string]$_.ExecutablePath; cmd = [string]$_.CommandLine } } | ConvertTo-Json -Compress`;
    let out = "";
    try {
        out = execSyncFn("pwsh", ["-NoProfile", "-Command", cmd], {
            encoding: "utf8",
            windowsHide: true,
            stdio: ["ignore", "pipe", "pipe"],
        }).trim();
    } catch (err) {
        throw new Error(
            `[SANDBOX-BROWSER-PROBE-FAILED] Cannot enumerate chrome.exe processes: ${err instanceof Error ? err.message : String(err)}`,
        );
    }
    if (!out) return [];
    let parsed;
    try {
        parsed = JSON.parse(out);
    } catch (err) {
        throw new Error(
            `[SANDBOX-BROWSER-PROBE-FAILED] Invalid JSON from chrome process probe: ${err instanceof Error ? err.message : String(err)}`,
        );
    }
    const list = Array.isArray(parsed) ? parsed : [parsed];
    const pids = [];
    for (const item of list) {
        const actualExe = item?.exe ? path.resolve(String(item.exe)).toLowerCase().replace(/\\/g, "/") : "";
        if (!actualExe || actualExe !== normChrome) continue;
        const rawCmd = String(item?.cmd || "");
        const m = rawCmd.match(/(?:^|\s)--user-data-dir=(?:"([^"]+)"|(\S+))/i);
        const actualProfile = m ? path.resolve(m[1] || m[2] || "").toLowerCase().replace(/\\/g, "/") : "";
        if (actualProfile && actualProfile === normTarget && Number.isInteger(item?.pid) && item.pid > 0) {
            pids.push(item.pid);
        }
    }
    return pids;
}

function readSandboxMarkerSafe(run) {
    if (!run?.runDir) return null;
    try {
        const markerPath = path.join(run.runDir, ".xiaolv-sandbox.json");
        if (fs.existsSync(markerPath)) {
            return JSON.parse(fs.readFileSync(markerPath, "utf8"));
        }
    } catch {}
    return null;
}

/**
 * 中断/异常路径紧急清退（Fail-Closed）：
 * - 若浏览器启动已开始但尚未完成 PID 核验登记（browserEntries.length === 0），
 *   或存在未核验/关窗失败状态，则只通过 Wave 0-B 共享守卫停止已核验进程，
 *   严禁删除沙箱目录与 .xiaolv-sandbox.json！
 */
export function performEmergencyCleanup({
    shared,
    run,
    spawned = null,
    browserEntries = [],
    browserLaunchStarted = false,
    browserRegistrationComplete = false,
    browserUnverifiedReason = null,
    browserCloseError = null,
    releaseWaitMs = 2000,
}) {
    const browserStateUncertain = Boolean(
        (browserLaunchStarted && (!browserRegistrationComplete || !Array.isArray(browserEntries) || browserEntries.length === 0))
        || browserUnverifiedReason
        || browserCloseError,
    );

    if (!browserStateUncertain) {
        return shared.emergencyCleanupSandbox({ run: run.external ? { ...run, runDir: "" } : run, spawned, browserEntries, releaseWaitMs });
    }

    const markerFallback = spawned ? (spawned.expectedMarker || readSandboxMarkerSafe(run)) : null;
    const safeSpawned = spawned ? { ...spawned, expectedMarker: markerFallback } : null;
    // 传 runDir: "" 阻止共享 emergencyCleanupSandbox 删除目录与 marker，同时保留 run.port 与 run.browserProfileDir 用于停止已核验进程
    const noDeleteRun = { ...run, runDir: "" };
    const res = shared.emergencyCleanupSandbox({
        run: noDeleteRun,
        spawned: safeSpawned,
        browserEntries,
        releaseWaitMs,
    });
    return {
        ...res,
        browsersCleared: false,
        dirDeleted: false,
        preservedForDoctor: true,
        preserveReason:
            browserUnverifiedReason
            || browserCloseError
            || (!browserRegistrationComplete ? "browser_pid_registration_incomplete" : "browser_launch_started_without_verified_pids"),
    };
}

export async function verifyAndReleaseKernelHandle({
    shared,
    run,
    kernelHandle,
    releaseWaitMs = 2500,
}) {
    const errors = [];
    if (!kernelHandle) {
        let portFree = false;
        try {
            portFree = await shared.waitForPortFree(run.port, 5000);
            if (!portFree) errors.push(new Error(`[SANDBOX-CLEANUP-UNVERIFIED] Port ${run.port} still listening`));
        } catch (e) {
            errors.push(e);
        }
        return { kernelCleared: portFree && errors.length === 0, errors };
    }

    let stopInfo = {
        httpExitSent: false,
        skippedExitedChild: false,
        skippedUnverifiedBarePid: false,
        skippedOnPreKillReverify: false,
        probeError: null,
    };
    try {
        stopInfo = await shared.stopIsolatedKernel({
            kernel: kernelHandle,
            port: run.port,
            expectedMarker: kernelHandle.expectedMarker || null,
        });
        if (stopInfo?.probeError) errors.push(new Error(stopInfo.probeError));
        if (stopInfo?.skippedUnverifiedBarePid || stopInfo?.skippedOnPreKillReverify) {
            errors.push(new Error(`[SANDBOX-CLEANUP-UNVERIFIED] Kernel stop skipped: ${JSON.stringify(stopInfo)}`));
        }
    } catch (e) {
        errors.push(e);
    }

    let kernelProcGone = false;
    const kPid = kernelHandle.pid || kernelHandle.child?.pid;
    if (kPid) {
        const deadline = Date.now() + releaseWaitMs;
        let lastProbeErr = null;
        while (true) {
            try {
                const proc = shared.inspectProcessIdentity(kPid);
                lastProbeErr = null;
                if (proc === null) {
                    kernelProcGone = true;
                    break;
                }
            } catch (e) {
                lastProbeErr = e instanceof Error ? e.message : String(e);
            }
            if (Date.now() >= deadline) {
                errors.push(
                    new Error(
                        lastProbeErr
                            ? `[SANDBOX-CLEANUP-UNVERIFIED] Post-stop kernel inspect failed for PID ${kPid}: ${lastProbeErr}`
                            : `[SANDBOX-CLEANUP-UNVERIFIED] Kernel PID ${kPid} still present after stop`,
                    ),
                );
                break;
            }
            await new Promise((r) => setTimeout(r, 100));
        }
    } else {
        kernelProcGone = true;
    }

    let portFree = false;
    try {
        portFree = await shared.waitForPortFree(run.port, 5000);
        if (!portFree) {
            errors.push(new Error(`[SANDBOX-CLEANUP-UNVERIFIED] Port ${run.port} still listening after stop`));
        }
    } catch (e) {
        portFree = false;
        errors.push(e);
    }

    const kernelCleared = Boolean(
        kernelProcGone
        && portFree
        && !stopInfo?.probeError
        && !stopInfo?.skippedUnverifiedBarePid
        && !stopInfo?.skippedOnPreKillReverify
        && errors.length === 0,
    );
    return { kernelCleared, errors };
}

function createExternalSandboxRun({ shared, workspacePath, runId, port }) {
    if (!workspacePath || !path.isAbsolute(workspacePath) || !fs.existsSync(workspacePath)) throw new Error("[SANDBOX-INJECTION-FAIL-CLOSED] External workspace must be an existing absolute directory");
    const canonical = fs.realpathSync(workspacePath);
    if (canonical.toLowerCase() !== path.resolve(workspacePath).toLowerCase()) throw new Error("[SANDBOX-INJECTION-FAIL-CLOSED] External workspace resolves through a reparse point");
    const markerPath = path.join(canonical, ".xiaolv-sandbox.json");
    if (!fs.existsSync(markerPath) || fs.lstatSync(markerPath).isSymbolicLink()) throw new Error("[SANDBOX-INJECTION-FAIL-CLOSED] Missing shared sandbox marker");
    const marker = JSON.parse(fs.readFileSync(markerPath, "utf8"));
    if (marker.marker !== "xiaolv-wave0-sandbox" || marker.runId !== runId || Number(marker.port) !== Number(port) || String(marker.canonicalRealpath).toLowerCase() !== canonical.toLowerCase()) throw new Error("[SANDBOX-INJECTION-FAIL-CLOSED] Shared sandbox marker mismatch");
    shared.assertValidPort(Number(port));
    const homeDir = path.join(canonical, ".xiaolv-e2e-home");
    const tmpDir = path.join(canonical, ".xiaolv-e2e-tmp");
    const browserProfileDir = path.join(canonical, ".xiaolv-e2e-browser-profile");
    for (const dir of [homeDir, tmpDir, browserProfileDir]) fs.mkdirSync(dir, { recursive: true });
    return { runId, port: Number(port), runDir: canonical, canonicalRealpath: canonical, wsDir: canonical, homeDir, tmpDir, browserProfileDir, baseURL: `http://127.0.0.1:${port}`, external: true };
}

export async function runInGateH3Sandbox(
    {
        port,
        workspacePath = "",
        runId = `lvhome-gateh3-${Date.now()}-${process.pid}`,
        runsRoot,
        timeoutMs = 35000,
        releaseWaitMs = 2500,
        shared: injectedShared = null,
        registerSignals = true,
        onEmergencyCleanup = null,
        exitFn = (code) => process.exit(code),
    } = {},
    fn,
) {
    if (process.env.XIAOLV_E2E_EXTERNAL !== "1") assertSelfStartedSandboxOnly();
    const shared = injectedShared ?? (await loadSharedSandbox());
    const chosenPort = port ?? (await pickAvailableSandboxPort(shared));
    shared.assertValidPort(chosenPort);

    const hostBefore = shared.captureHostConfigHashes();
    const run = workspacePath
        ? createExternalSandboxRun({ shared, workspacePath, runId, port: chosenPort })
        : shared.createSandboxRun({ ...(runsRoot ? { runsRoot } : {}), runId, port: chosenPort });

    let spawned = null;
    let kernel = null;
    let bodyThrew = false;
    const browserEntries = [];
    let browserLaunchStarted = false;
    let browserRegistrationComplete = false;
    let browserUnverifiedReason = null;
    let browserCloseError = null;
    const cleanupErrors = [];
    let dirDeleted = false;

    const emergencyCleanup = () => {
        try {
            const out = performEmergencyCleanup({
                shared,
                run,
                spawned,
                browserEntries,
                browserLaunchStarted,
                browserRegistrationComplete,
                browserUnverifiedReason,
                browserCloseError,
                releaseWaitMs,
            });
            onEmergencyCleanup?.(out);
            return out;
        } catch {
            const fallback = { dirDeleted: false, preservedForDoctor: true };
            onEmergencyCleanup?.(fallback);
            return fallback;
        }
    };

    const onSigInt = () => {
        emergencyCleanup();
        exitFn(130);
    };
    const onSigBreak = () => {
        emergencyCleanup();
        exitFn(131);
    };
    const onSigTerm = () => {
        emergencyCleanup();
        exitFn(143);
    };
    const onUncaught = (err) => {
        emergencyCleanup();
        throw err;
    };
    const onUnhandled = (reason) => {
        emergencyCleanup();
        throw reason instanceof Error ? reason : new Error(String(reason));
    };

    if (registerSignals) {
        process.once("SIGINT", onSigInt);
        process.once("SIGBREAK", onSigBreak);
        process.once("SIGTERM", onSigTerm);
        process.once("uncaughtException", onUncaught);
        process.once("unhandledRejection", onUnhandled);
    }

    try {
        const startKernel = async () => {
            // External workspace: boot our own kernel on the injected workspace/port (the orchestrator shut its seed kernel down).
            kernel = await shared.startIsolatedKernel({
                run,
                timeoutMs,
                onSpawn: (info) => {
                    spawned = info;
                },
            });
            return kernel;
        };

        const stopAndVerifyKernel = async () => {
            // External workspace: stop only the kernel this run started.
            const kHandle = kernel || spawned;
            const rel = await verifyAndReleaseKernelHandle({
                shared,
                run,
                kernelHandle: kHandle,
                releaseWaitMs,
            });
            if (!rel.kernelCleared) {
                throw rel.errors[0] || new Error("[SANDBOX-CLEANUP-UNVERIFIED] Kernel release unverified before restart");
            }
            kernel = null;
            spawned = null;
        };

        const markBrowserLaunchStarted = () => {
            browserLaunchStarted = true;
            browserRegistrationComplete = false;
        };

        const markBrowserRegistrationComplete = () => {
            browserRegistrationComplete = true;
        };

        const markBrowserUnverified = (reason) => {
            browserUnverifiedReason = String(reason || "browser_unverified");
            browserRegistrationComplete = false;
        };

        const markBrowserCloseError = (err) => {
            browserCloseError = err instanceof Error ? err.message : String(err || "browser_close_failed");
        };

        const registerBrowserPid = (p) => {
            if (!Number.isInteger(p) || p < 1) {
                browserUnverifiedReason = `invalid_browser_pid:${String(p)}`;
                browserRegistrationComplete = false;
                throw new Error(`[SANDBOX-BROWSER-UNVERIFIED] ${browserUnverifiedReason}`);
            }
            let proc = null;
            try {
                proc = shared.inspectProcessIdentity(p);
            } catch (err) {
                browserUnverifiedReason = `browser_inspect_failed:${err instanceof Error ? err.message : String(err)}`;
                browserRegistrationComplete = false;
                throw err;
            }
            const own = shared.verifyBrowserProcessOwnership(proc, run, proc?.creationTimeMs);
            if (!own.owned) {
                browserUnverifiedReason = `browser_ownership_failed:${own.reason}`;
                browserRegistrationComplete = false;
                throw new Error(`[SANDBOX-BROWSER-UNVERIFIED] ${browserUnverifiedReason}`);
            }
            if (!browserEntries.some((b) => b.pid === p)) {
                browserEntries.push({ pid: p, createdAtMs: proc.creationTimeMs });
            }
        };

        const result = await fn({
            run,
            shared,
            hostBefore,
            startKernel,
            stopAndVerifyKernel,
            markBrowserLaunchStarted,
            markBrowserRegistrationComplete,
            markBrowserUnverified,
            markBrowserCloseError,
            registerBrowserPid,
            triggerEmergencyCleanup: emergencyCleanup,
        });

        return {
            result,
            run,
            hostBefore,
            hostAfter: shared.captureHostConfigHashes(),
        };
    } catch (err) {
        bodyThrew = true;
        throw err;
    } finally {
        if (registerSignals) {
            process.removeListener("SIGINT", onSigInt);
            process.removeListener("SIGBREAK", onSigBreak);
            process.removeListener("SIGTERM", onSigTerm);
            process.removeListener("uncaughtException", onUncaught);
            process.removeListener("unhandledRejection", onUnhandled);
        }

        let browsersCleared = false;
        try {
            const browserResults = await shared.cleanupVerifiedBrowserPids(browserEntries, run, { releaseWaitMs });
            const allReleased = browserResults.every((r) => r.released === true);
            if (!allReleased) {
                const stuck = browserResults.filter((r) => !r.released);
                cleanupErrors.push(
                    new Error(`[SANDBOX-CLEANUP-UNVERIFIED] Browser cleanup incomplete: ${JSON.stringify(stuck)}`),
                );
            }
            if (browserLaunchStarted) {
                if (browserEntries.length === 0) {
                    cleanupErrors.push(
                        new Error(
                            `[SANDBOX-CLEANUP-UNVERIFIED] Browser launch started but 0 verified PIDs registered (${browserUnverifiedReason || "unverified"})`,
                        ),
                    );
                } else if (!browserRegistrationComplete) {
                    cleanupErrors.push(
                        new Error(
                            `[SANDBOX-CLEANUP-UNVERIFIED] Browser PID registration incomplete (${browserUnverifiedReason || "partial_registration"})`,
                        ),
                    );
                } else if (browserUnverifiedReason) {
                    cleanupErrors.push(
                        new Error(`[SANDBOX-CLEANUP-UNVERIFIED] Browser verification failed: ${browserUnverifiedReason}`),
                    );
                } else if (browserCloseError) {
                    cleanupErrors.push(
                        new Error(`[SANDBOX-CLEANUP-UNVERIFIED] Browser context close failed: ${browserCloseError}`),
                    );
                }
                browsersCleared = Boolean(
                    browserEntries.length > 0
                    && browserRegistrationComplete
                    && !browserUnverifiedReason
                    && !browserCloseError
                    && allReleased,
                );
            } else {
                browsersCleared = Boolean(
                    browserEntries.length === 0
                    && !browserUnverifiedReason
                    && !browserCloseError
                    && allReleased,
                );
            }
        } catch (e) {
            browsersCleared = false;
            cleanupErrors.push(e);
        }

        const kernelHandle = kernel || spawned;
        let kernelCleared = false;
        if (!kernelHandle) {
            // 仍检查端口是否空闲
            const rel = await verifyAndReleaseKernelHandle({ shared, run, kernelHandle: null, releaseWaitMs });
            kernelCleared = rel.kernelCleared;
            cleanupErrors.push(...rel.errors);
        } else {
            const rel = await verifyAndReleaseKernelHandle({ shared, run, kernelHandle, releaseWaitMs });
            kernelCleared = rel.kernelCleared;
            cleanupErrors.push(...rel.errors);
        }

        // Fail-Closed：仅当浏览器句柄全部核验释放、内核已确认消失、端口空闲且身份核验通过时才删目录；
        // 否则严格保留带 .xiaolv-sandbox.json 标记的沙箱目录并抛出非零错误！
        if (browsersCleared && kernelCleared) {
            try {
                dirDeleted = run.external ? true : shared.safeDeleteSandboxRun(run);
                if (!dirDeleted) {
                    cleanupErrors.push(new Error(`[SANDBOX-CLEANUP-UNVERIFIED] Failed to delete sandbox dir ${run.runDir}`));
                }
            } catch (e) {
                dirDeleted = false;
                cleanupErrors.push(e);
            }
        } else {
            dirDeleted = false;
            cleanupErrors.push(
                new Error(
                    `[SANDBOX-CLEANUP-PRESERVED] Preserving sandbox ${run.runDir} for doctor recovery (browsersCleared=${browsersCleared}, kernelCleared=${kernelCleared})`,
                ),
            );
        }

        const hostCheck = shared.assertHostUnchanged(hostBefore);
        if (!hostCheck.ok) {
            throw new Error(`[HOST-POLLUTION] Host config changed! ${JSON.stringify(hostCheck)}`);
        }
        const residualPids = [...shared.getListeningPids(run.port)];
        if (residualPids.length > 0) {
            throw new Error(`[SANDBOX-RESIDUAL-PORT] Residual PIDs on port ${run.port}: ${residualPids}`);
        }
        if (cleanupErrors.length > 0 && !bodyThrew) {
            throw cleanupErrors[0];
        }
    }
}
