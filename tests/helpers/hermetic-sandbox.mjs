/**
 * 小驴全生态 · 套件级绝对隔离沙箱库 (Hermetic Sandbox Library)
 *
 * 平台契约：下列安全不变量只在 Windows（win32）上完整成立。netstat 端口探针、
 * pwsh(Get-CimInstance) 进程探针、taskkill 三个实现都是 Windows-only；在非 win32
 * 平台调用它们会显式抛 [SANDBOX-UNSUPPORTED-PLATFORM]，绝不静默返回空集合或放行——
 * 「不支持的平台」必须是响亮的失败，而不是假装「端口空闲 / 进程已清理」。
 *
 * 本文件由私有仓 helper 入库，仅做两件事：把机器绝对路径改为 env / os.homedir() 派生，
 * 以及给 Windows-only 探针加平台守卫；安全判定逻辑与不变量语义未改动。
 *
 * 保留全部 14 项安全不变量：
 * 1. 五维隔离：--home-dir + USERPROFILE/HOME/XDG_CONFIG_HOME/APPDATA/LOCALAPPDATA/TEMP/TMP/TMPDIR + --fixed-port=false
 * 2. 专用端口池：32000–32999，绝对禁用 6806/6807/6808/3727/14680/2727
 * 3. 路径安全与重解析点防御：词法 + canonical realpath + lstatSync 祖先无 symlink/junction
 * 4. 探针 Fail-Closed：netstat 失败或空输出一律抛错拒启，绝不退化放行
 * 5. 端口占用零连接零请求：启前检测占用即拒启，绝不向外部监听者发 TCP/HTTP 或终止它
 * 6. 独占监听集合硬断言：getListeningPids(port).size === 1 && has(child.pid)
 * 7. 启动后探针异常独立清退分支：即便清理阶段探针异常，仍跳过 HTTP 并强退已核验子内核、删临时根、校验宿主哈希
 * 8. 已退出 child 零 HTTP 零终止（防 OS PID 复用误杀）
 * 9. 未验证裸 PID 零 HTTP 零终止
 * 10. 裸 PID 强杀前二次完整重验身份（防 HTTP exit 等待窗口 TOCTOU PID 复用）
 * 11. 浏览器进程精确校验：chrome.exe + exact path + 登记创建时间(<=2s) + 精确 --user-data-dir 匹配
 * 12. 5 条退出路径 + 信号处理（finally + SIGINT/SIGBREAK/SIGTERM + uncaughtException/unhandledRejection）
 * 13. 宿主配置 SHA-256 零变硬断言（workspace.json & port.json）
 * 14. 孤儿沙箱安全巡检与核验回收（sandboxDoctorRecover / inspectSandboxRuns）
 */
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { execFileSync, spawn } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const SHARED_DIR = path.dirname(fileURLToPath(import.meta.url));
const IS_WIN = process.platform === "win32";
const unsupported = (what) => {
  throw new Error(`[SANDBOX-UNSUPPORTED-PLATFORM] ${what} is Windows-only (platform=${process.platform})`);
};
function realpathOrSelf(target) {
  try {
    return fs.realpathSync(target);
  } catch {
    return target;
  }
}

// tests/helpers/ 上溯两级 = 仓库根；私有仓可继续用 XIAOLV_E2E_ROOT 覆盖。
export const E2E_ROOT_DIR = path.resolve(process.env.XIAOLV_E2E_ROOT || path.join(SHARED_DIR, "..", ".."));
export const E2E_SCRIPTS_DIR = path.resolve(process.env.XIAOLV_E2E_SCRIPTS || path.join(E2E_ROOT_DIR, "scripts"));
export const HOST_CONFIG_DIR = process.env.XIAOLV_E2E_HOST_CONFIG_DIR || path.join(os.homedir(), ".config", "siyuan");
// 内核/浏览器路径没有可移植默认值：必须由调用方经 env 注入，缺失时 startIsolatedKernel 显式报错。
export const KERNEL_PATH = process.env.XIAOLV_E2E_KERNEL_PATH || "";
export const KERNEL_APP_DIR = process.env.XIAOLV_E2E_KERNEL_APP_DIR || (KERNEL_PATH ? path.dirname(KERNEL_PATH) : "");
export const CHROME_PATH =
  process.env.XIAOLV_E2E_CHROME_PATH ||
  (IS_WIN ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" : "/usr/bin/google-chrome");
export const KERNEL_PROCESS_NAME = IS_WIN ? "siyuan-kernel.exe" : "siyuan-kernel";
export const BROWSER_PROCESS_NAME = IS_WIN ? "chrome.exe" : "chrome";
export const HOST_WORKSPACE_JSON = path.join(HOST_CONFIG_DIR, "workspace.json");
export const HOST_PORT_JSON = path.join(HOST_CONFIG_DIR, "port.json");
export const SANDBOX_MARKER_FILE = ".xiaolv-sandbox.json";
export const SANDBOX_MARKER_NAME = "xiaolv-wave0-sandbox";
export const DEFAULT_SANDBOX_RUNS_ROOT = path.join(realpathOrSelf(os.tmpdir()), "xiaolv-hermetic-sandbox-runs");
export const SHARED_SANDBOX_PATH = path.join(SHARED_DIR, "hermetic-sandbox.mjs");

export const FORBIDDEN_PORTS = new Set([6806, 6807, 6808, 3727, 14680, 2727]);
// 路径型禁止根：用 isPathInside 判定，不再靠「含 : 或 \」的启发式分流。
// 本机额外的禁止根（例如宿主的 SiYuan 安装/工作区）经 XIAOLV_E2E_FORBIDDEN_ROOTS 注入，
// 以 path.delimiter 分隔；公开仓不写死任何用户名或盘符。
export const FORBIDDEN_PATH_ROOTS = [
  E2E_ROOT_DIR,
  HOST_CONFIG_DIR,
  ...String(process.env.XIAOLV_E2E_FORBIDDEN_ROOTS || "")
    .split(path.delimiter)
    .filter(Boolean),
].filter(Boolean);
// 子串型禁止标记：跨平台可用，与路径无关。
export const FORBIDDEN_PATH_TOKENS = ["xiaolv-mobile-review"];
// 兼容旧消费侧的导出名（语义已拆分为路径根 + 标记 token 两组）。
export const FORBIDDEN_ROOTS = [...FORBIDDEN_PATH_ROOTS, ...FORBIDDEN_PATH_TOKENS];

export function loadPlaywright() {
  const req = createRequire(import.meta.url);
  return req("playwright");
}

export function sha256File(filePath) {
  if (!fs.existsSync(filePath)) return "MISSING";
  const buf = fs.readFileSync(filePath);
  return crypto.createHash("sha256").update(buf).digest("hex");
}

export function captureHostConfigHashes() {
  return {
    workspaceJson: sha256File(HOST_WORKSPACE_JSON),
    portJson: sha256File(HOST_PORT_JSON),
    capturedAt: new Date().toISOString(),
  };
}

export function normalizePath(p) {
  return path.resolve(p).toLowerCase().replace(/\\/g, "/");
}

export function isPathInside(parent, child) {
  const p = normalizePath(parent);
  const c = normalizePath(child);
  if (p === c) return true;
  const rel = path.relative(p, c).replace(/\\/g, "/");
  return !rel.startsWith("..") && !path.isAbsolute(rel);
}

export function assertNoReparsePointAncestors(targetPath) {
  let cur = path.resolve(targetPath);
  while (true) {
    if (fs.existsSync(cur)) {
      const st = fs.lstatSync(cur);
      if (st.isSymbolicLink()) {
        throw new Error(`[SANDBOX-SECURITY] Ancestor is symlink/reparse point: ${cur}`);
      }
    }
    const parent = path.dirname(cur);
    if (!parent || parent === cur) break;
    cur = parent;
  }
}

export function assertSafeSandboxPath(targetPath) {
  if (!targetPath || typeof targetPath !== "string") {
    throw new Error("[SANDBOX-SECURITY] Empty sandbox path");
  }
  const resolved = path.resolve(targetPath);
  const norm = normalizePath(resolved);
  const rootParsed = path.parse(resolved);
  if (norm === normalizePath(rootParsed.root)) {
    throw new Error(`[SANDBOX-SECURITY] Refusing drive root: ${resolved}`);
  }
  if (norm === normalizePath(os.homedir())) {
    throw new Error(`[SANDBOX-SECURITY] Refusing user homedir: ${resolved}`);
  }
  for (const forb of FORBIDDEN_PATH_ROOTS) {
    if (isPathInside(forb, resolved)) {
      throw new Error(`[SANDBOX-SECURITY] Path inside forbidden root (${forb}): ${resolved}`);
    }
  }
  for (const token of FORBIDDEN_PATH_TOKENS) {
    if (norm.includes(token.toLowerCase())) {
      throw new Error(`[SANDBOX-SECURITY] Path matches forbidden token (${token}): ${resolved}`);
    }
  }
  assertNoReparsePointAncestors(resolved);

  let existing = resolved;
  while (!fs.existsSync(existing)) {
    const parent = path.dirname(existing);
    if (!parent || parent === existing) break;
    existing = parent;
  }
  if (fs.existsSync(existing)) {
    const real = fs.realpathSync(existing);
    const realNorm = normalizePath(real);
    for (const forb of FORBIDDEN_PATH_ROOTS) {
      if (!fs.existsSync(forb)) continue;
      const realForb = fs.realpathSync(forb);
      if (isPathInside(realForb, real)) {
        throw new Error(`[SANDBOX-SECURITY] Realpath resolves inside forbidden root (${forb}): ${real}`);
      }
    }
    for (const token of FORBIDDEN_PATH_TOKENS) {
      if (realNorm.includes(token.toLowerCase())) {
        throw new Error(`[SANDBOX-SECURITY] Realpath contains forbidden token (${token}): ${real}`);
      }
    }
  }
  return resolved;
}

export function assertValidPort(port) {
  const n = Number(port);
  if (!Number.isInteger(n) || FORBIDDEN_PORTS.has(n) || n < 32000 || n > 32999) {
    throw new Error(`[SANDBOX-PORT] Invalid or forbidden port: ${port} (must be 32000-32999)`);
  }
  return n;
}

let customPortProbe = null;
export function setPortProbeForTest(fn) {
  customPortProbe = fn;
}

export function getListeningPids(port) {
  const numPort = Number(port);
  const pids = new Set();
  const usesCustomProbe = typeof customPortProbe === "function";
  // 平台守卫必须在 try 之外：否则 unsupported 会被下面的 catch 改写成「netstat failed」。
  if (!usesCustomProbe && !IS_WIN) {
    unsupported("netstat port probe (getListeningPids)");
  }
  let output = "";
  try {
    if (usesCustomProbe) {
      output = customPortProbe(numPort);
    } else {
      output = execFileSync("netstat", ["-ano", "-p", "tcp"], {
        encoding: "utf8",
        windowsHide: true,
        stdio: ["ignore", "pipe", "pipe"],
      });
    }
  } catch (err) {
    throw new Error(`[SANDBOX-PORT-PROBE-FAILED] netstat failed on port ${numPort}: ${err.message}`);
  }
  if (typeof output !== "string" || !output.trim()) {
    throw new Error(`[SANDBOX-PORT-PROBE-FAILED] Empty or invalid netstat output for port ${numPort}`);
  }
  const lines = output.split(/\r?\n/);
  const portPattern = new RegExp(`(?:127\\.0\\.0\\.1|0\\.0\\.0\\.0|\\[::\\]|\\[::1\\]|\\*):${numPort}\\b`);
  for (const line of lines) {
    if (!portPattern.test(line) || !/\bLISTEN(?:ING)?\b/i.test(line)) continue;
    const m = line.trim().match(/(\d+)\s*$/);
    if (m && m[1]) {
      const pid = Number(m[1]);
      if (pid > 0) pids.add(pid);
    }
  }
  return pids;
}

let terminateObserverForTest = null;
export function setTerminateObserverForTest(fn) {
  terminateObserverForTest = fn;
}

export function terminatePidTree(pid) {
  if (!Number.isInteger(pid) || pid < 1) return Promise.resolve({ pid, ok: false, exitCode: -1 });
  if (typeof terminateObserverForTest === "function") {
    terminateObserverForTest(pid);
  }
  if (!IS_WIN) {
    // 非 win32：明确「没有杀掉」，ok:false 让调用方走 fail-closed 的未确认释放分支；
    // 不能返回 ok:true 假装进程已清理。
    return Promise.resolve({ pid, ok: false, exitCode: -1 });
  }
  return new Promise((resolve) => {
    const killer = spawn(
      process.env.ComSpec || "cmd.exe",
      ["/d", "/s", "/c", `taskkill /PID ${pid} /T /F`],
      { stdio: "ignore", windowsHide: true }
    );
    killer.once("exit", (code) => resolve({ pid, ok: code === 0, exitCode: code }));
    killer.once("error", () => resolve({ pid, ok: false, exitCode: -1 }));
  });
}

/** 同步 taskkill（仅给同步的 emergency 路径用）。非 win32 不执行，返回 false。 */
function taskkillSync(pid) {
  if (!IS_WIN) return false;
  try {
    execFileSync("taskkill", ["/PID", String(pid), "/T", "/F"], { stdio: "ignore", windowsHide: true });
    return true;
  } catch {
    return false;
  }
}

let customProcessInspector = null;
export function setProcessInspectorForTest(fn) {
  customProcessInspector = fn;
}

export function inspectProcessIdentity(pid) {
  if (!Number.isInteger(pid) || pid < 1) return null;
  if (typeof customProcessInspector === "function") {
    return customProcessInspector(pid);
  }
  if (!IS_WIN) {
    unsupported("pwsh Get-CimInstance Win32_Process inspect (inspectProcessIdentity)");
  }
  const cmd = `$p = Get-CimInstance Win32_Process -Filter "ProcessId = ${pid}" -ErrorAction Stop; if ($null -eq $p) { "NULL" } else { [pscustomobject]@{ pid = [int]$p.ProcessId; name = [string]$p.Name; executablePath = [string]$p.ExecutablePath; creationTimeMs = ([datetimeoffset]$p.CreationDate).ToUnixTimeMilliseconds(); commandLine = [string]$p.CommandLine } | ConvertTo-Json -Compress }`;
  let out = "";
  try {
    out = execFileSync("pwsh", ["-NoProfile", "-Command", cmd], {
      encoding: "utf8",
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
    }).trim();
  } catch (err) {
    throw new Error(`[SANDBOX-PROC-INSPECT-FAILED] Cannot verify PID ${pid} identity: ${err.message}`);
  }
  if (!out || out === "NULL") return null;
  return JSON.parse(out);
}

export async function waitForPortFree(port, timeoutMs = 5000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (getListeningPids(port).size === 0) return true;
    await new Promise((r) => setTimeout(r, 150));
  }
  return getListeningPids(port).size === 0;
}

export function createSandboxRun({ runsRoot = DEFAULT_SANDBOX_RUNS_ROOT, runId, port }) {
  assertValidPort(port);
  assertSafeSandboxPath(runsRoot);
  fs.mkdirSync(runsRoot, { recursive: true });
  const runDir = path.join(runsRoot, runId);
  assertSafeSandboxPath(runDir);
  if (fs.existsSync(runDir)) {
    throw new Error(`[SANDBOX-SECURITY] Run dir already exists: ${runDir}`);
  }
  fs.mkdirSync(runDir); // single-layer mkdir fails if exists
  const canonicalRealpath = fs.realpathSync(runDir);
  assertSafeSandboxPath(canonicalRealpath);

  const wsDir = path.join(runDir, "ws");
  const homeDir = path.join(runDir, "home");
  const tmpDir = path.join(runDir, "tmp");
  const browserProfileDir = path.join(runDir, "browser-profile");

  fs.mkdirSync(wsDir);
  fs.mkdirSync(homeDir);
  fs.mkdirSync(path.join(homeDir, ".config"), { recursive: true });
  fs.mkdirSync(path.join(homeDir, "AppData", "Roaming"), { recursive: true });
  fs.mkdirSync(path.join(homeDir, "AppData", "Local"), { recursive: true });
  fs.mkdirSync(tmpDir);
  fs.mkdirSync(browserProfileDir);

  const marker = {
    marker: SANDBOX_MARKER_NAME,
    runId,
    pid: process.pid,
    port,
    canonicalRealpath,
    wsDir,
    homeDir,
    kernelImagePath: KERNEL_PATH,
    createdAt: new Date().toISOString(),
  };
  fs.writeFileSync(path.join(runDir, SANDBOX_MARKER_FILE), JSON.stringify(marker, null, 2), "utf8");

  return {
    runId,
    port,
    runDir,
    canonicalRealpath,
    wsDir,
    homeDir,
    tmpDir,
    browserProfileDir,
    baseURL: `http://127.0.0.1:${port}`,
  };
}

export function safeDeleteSandboxRun(run) {
  if (!run || !run.runDir || !fs.existsSync(run.runDir)) return true;
  assertSafeSandboxPath(run.runDir);
  const st = fs.lstatSync(run.runDir);
  if (st.isSymbolicLink()) {
    throw new Error(`[SANDBOX-SECURITY] Refusing to delete symlink runDir: ${run.runDir}`);
  }
  const markerPath = path.join(run.runDir, SANDBOX_MARKER_FILE);
  if (!fs.existsSync(markerPath)) {
    throw new Error(`[SANDBOX-SECURITY] Missing marker file in ${run.runDir}`);
  }
  const marker = JSON.parse(fs.readFileSync(markerPath, "utf8"));
  const actualReal = fs.realpathSync(run.runDir);
  if (
    marker.marker !== SANDBOX_MARKER_NAME ||
    marker.runId !== run.runId ||
    normalizePath(marker.canonicalRealpath) !== normalizePath(actualReal)
  ) {
    throw new Error(`[SANDBOX-SECURITY] Marker mismatch for ${run.runDir}`);
  }

  for (let attempt = 0; attempt < 15; attempt++) {
    try {
      fs.rmSync(run.runDir, { recursive: true, force: true });
      if (!fs.existsSync(run.runDir)) return true;
    } catch {
      // Wait briefly for Windows file handle release
    }
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 150);
  }
  fs.rmSync(run.runDir, { recursive: true, force: true });
  return !fs.existsSync(run.runDir);
}

export const FORBIDDEN_EXTRA_KERNEL_FLAGS = Object.freeze([
  "home-dir",
  "workspace",
  "port",
  "fixed-port",
  "wd",
  "attach-ui",
  "ssl",
  "enable-pprof",
  "lang",
]);

/**
 * 严格拒绝调用方通过 extraArgs 传入任何可能覆盖沙箱隔离边界的参数
 * 支持拦截：--flag、--flag=value、-flag、-flag=value、-w、-w=val、-w<val> 及组合短参数 -fw 等
 */
export function validateExtraKernelArgs(extraArgs = []) {
  if (extraArgs === undefined || extraArgs === null) return [];
  if (!Array.isArray(extraArgs)) {
    throw new Error("[SANDBOX-FORBIDDEN-ARG] extraArgs must be an array");
  }
  const validated = [];
  for (const rawArg of extraArgs) {
    if (typeof rawArg !== "string" || !rawArg.trim() || rawArg.includes("\0")) {
      throw new Error(`[SANDBOX-FORBIDDEN-ARG] Invalid extraArg entry: ${String(rawArg)}`);
    }
    const trimmed = rawArg.trim();
    const lower = trimmed.toLowerCase();

    // 1. 拦截所有长名安全敏感参数（--flag / --flag=... / -flag / -flag=...）
    for (const flagName of FORBIDDEN_EXTRA_KERNEL_FLAGS) {
      for (const prefix of [`--${flagName}`, `-${flagName}`]) {
        if (lower === prefix || lower.startsWith(`${prefix}=`)) {
          throw new Error(
            `[SANDBOX-FORBIDDEN-ARG] Refusing isolation-overriding extraArg: ${trimmed}`
          );
        }
      }
    }

    // 2. 拦截 Cobra 短参数 -w（-w、-w=dir、-wdir 或组合短参数如 -fw）
    if (trimmed.startsWith("-") && !trimmed.startsWith("--")) {
      const flagCluster = trimmed.slice(1).split("=")[0];
      if (flagCluster === "w" || flagCluster.startsWith("w") || flagCluster.includes("w")) {
        throw new Error(
          `[SANDBOX-FORBIDDEN-ARG] Refusing short workspace flag (-w) in extraArgs: ${trimmed}`
        );
      }
    }

    // 3. 拦截词法命中禁止路径的参数值
    for (const forb of FORBIDDEN_ROOTS) {
      if (lower.includes(forb.toLowerCase().replace(/\\/g, "/")) || lower.includes(forb.toLowerCase())) {
        throw new Error(
          `[SANDBOX-FORBIDDEN-ARG] Refusing extraArg referencing forbidden root (${forb}): ${trimmed}`
        );
      }
    }

    validated.push(trimmed);
  }
  return validated;
}

/**
 * 启动前对最终 argv 执行完整参数解析校验，确保隔离目录/端口/fixed-port 唯一且不可被覆盖
 */
export function assertFinalKernelArgsIsolated(args, run) {
  if (!Array.isArray(args) || args[0] !== "serve") {
    throw new Error("[SANDBOX-ARG-INVARIANT] First kernel arg must be 'serve'");
  }
  const seen = {
    workspace: [],
    homeDir: [],
    port: [],
    fixedPort: [],
  };

  for (let i = 1; i < args.length; i++) {
    const a = String(args[i]);
    const lower = a.toLowerCase();
    const readValue = (flagPrefix) => {
      if (lower.startsWith(`${flagPrefix}=`)) return a.slice(flagPrefix.length + 1);
      if (lower === flagPrefix) {
        const next = args[i + 1];
        if (next === undefined) {
          throw new Error(`[SANDBOX-ARG-INVARIANT] Missing value for ${flagPrefix}`);
        }
        i++;
        return String(next);
      }
      return null;
    };

    const wsVal = readValue("--workspace") ?? readValue("-w");
    if (wsVal !== null) {
      seen.workspace.push(wsVal);
      continue;
    }
    if (a.startsWith("-w") && !a.startsWith("--")) {
      seen.workspace.push(a.startsWith("-w=") ? a.slice(3) : a.slice(2));
      continue;
    }
    const homeVal = readValue("--home-dir");
    if (homeVal !== null) {
      seen.homeDir.push(homeVal);
      continue;
    }
    const portVal = readValue("--port");
    if (portVal !== null) {
      seen.port.push(portVal);
      continue;
    }
    const fixedPortVal = readValue("--fixed-port");
    if (fixedPortVal !== null) {
      seen.fixedPort.push(fixedPortVal);
      continue;
    }
    if (lower === "--wd" || lower.startsWith("--wd=")) {
      throw new Error(`[SANDBOX-ARG-INVARIANT] Unexpected --wd override in final args: ${a}`);
    }
  }

  if (seen.workspace.length !== 1 || normalizePath(seen.workspace[0]) !== normalizePath(run.wsDir)) {
    throw new Error(
      `[SANDBOX-ARG-INVARIANT] --workspace mismatch or duplicated: ${JSON.stringify(seen.workspace)}`
    );
  }
  if (seen.homeDir.length !== 1 || normalizePath(seen.homeDir[0]) !== normalizePath(run.homeDir)) {
    throw new Error(
      `[SANDBOX-ARG-INVARIANT] --home-dir mismatch or duplicated: ${JSON.stringify(seen.homeDir)}`
    );
  }
  if (seen.port.length !== 1 || seen.port[0] !== String(run.port)) {
    throw new Error(
      `[SANDBOX-ARG-INVARIANT] --port mismatch or duplicated: ${JSON.stringify(seen.port)}`
    );
  }
  if (seen.fixedPort.length !== 1 || seen.fixedPort[0].toLowerCase() !== "false") {
    throw new Error(
      `[SANDBOX-ARG-INVARIANT] --fixed-port must appear once as false: ${JSON.stringify(seen.fixedPort)}`
    );
  }
  return true;
}

/**
 * 内核子进程环境白名单：只透传运行必需的系统变量与 XIAOLV_* 配置。
 * 公开仓里不应存在「默认把 GITHUB_TOKEN 等 CI 凭据复制给子进程」的代码路径。
 */
function buildKernelEnv() {
  const allowExact = new Set([
    "PATH", "Path", "PATHEXT", "SystemRoot", "SYSTEMROOT", "windir", "WINDIR",
    "ComSpec", "COMSPEC", "TEMP", "TMP", "TMPDIR", "LANG", "LC_ALL", "LC_CTYPE",
    "HOME", "USERPROFILE", "APPDATA", "LOCALAPPDATA", "XDG_CONFIG_HOME",
    "ProgramData", "ProgramFiles", "ProgramFiles(x86)", "CommonProgramFiles",
    "NUMBER_OF_PROCESSORS", "PROCESSOR_ARCHITECTURE", "OS", "TERM",
  ]);
  const env = {};
  for (const [key, value] of Object.entries(process.env)) {
    if (value === undefined) continue;
    if (allowExact.has(key) || key.startsWith("XIAOLV_")) env[key] = value;
  }
  return env;
}

export async function startIsolatedKernel({
  run,
  extraArgs = [],
  timeoutMs = 30000,
  onSpawn = null,
  detached = false,
  logToFiles = false,
}) {
  assertValidPort(run.port);
  if (!KERNEL_PATH) {
    throw new Error("[SANDBOX-CONFIG] XIAOLV_E2E_KERNEL_PATH required to start an isolated kernel");
  }
  const kernelAppDir = KERNEL_APP_DIR || path.dirname(KERNEL_PATH);
  const safeExtraArgs = validateExtraKernelArgs(extraArgs);
  const preExisting = getListeningPids(run.port);
  if (preExisting.size > 0) {
    throw new Error(
      `[SANDBOX-PORT-OCCUPIED] Port ${run.port} already occupied by PIDs [${[...preExisting].join(", ")}]; refusing to start`
    );
  }

  const env = {
    ...buildKernelEnv(),
    USERPROFILE: run.homeDir,
    HOME: run.homeDir,
    XDG_CONFIG_HOME: path.join(run.homeDir, ".config"),
    TEMP: run.tmpDir,
    TMP: run.tmpDir,
    TMPDIR: run.tmpDir,
    APPDATA: path.join(run.homeDir, "AppData", "Roaming"),
    LOCALAPPDATA: path.join(run.homeDir, "AppData", "Local"),
  };

  const args = [
    "serve",
    "--workspace", run.wsDir,
    "--home-dir", run.homeDir,
    "--port", String(run.port),
    "--fixed-port=false",
    "--lang", "zh-CN",
    ...safeExtraArgs,
  ];
  assertFinalKernelArgsIsolated(args, run);

  const deadline = Date.now() + timeoutMs;
  const logLines = [];
  let outFd = null;
  let errFd = null;
  const stdio = logToFiles
    ? (() => {
        outFd = fs.openSync(path.join(run.tmpDir, "kernel-stdout.log"), "a");
        errFd = fs.openSync(path.join(run.tmpDir, "kernel-stderr.log"), "a");
        return ["ignore", outFd, errFd];
      })()
    : ["ignore", "pipe", "pipe"];

  const child = spawn(KERNEL_PATH, args, {
    cwd: kernelAppDir,
    env,
    detached,
    windowsHide: true,
    stdio,
  });

  if (logToFiles) {
    try { fs.closeSync(outFd); } catch {}
    try { fs.closeSync(errFd); } catch {}
  }

  // Record kernelPid + OS CreationDate + image + ws/home into .xiaolv-sandbox.json immediately
  let expectedMarker = null;
  try {
    const procInfo = inspectProcessIdentity(child.pid);
    const markerPath = path.join(run.runDir, SANDBOX_MARKER_FILE);
    if (fs.existsSync(markerPath)) {
      const marker = JSON.parse(fs.readFileSync(markerPath, "utf8"));
      marker.kernelPid = child.pid;
      marker.kernelCreatedAtMs = procInfo?.creationTimeMs ?? null;
      marker.kernelImagePath = procInfo?.executablePath || KERNEL_PATH;
      fs.writeFileSync(markerPath, JSON.stringify(marker, null, 2), "utf8");
      expectedMarker = {
        kernelPid: marker.kernelPid,
        kernelCreatedAtMs: marker.kernelCreatedAtMs,
        kernelImagePath: marker.kernelImagePath,
        wsDir: marker.wsDir,
        homeDir: marker.homeDir,
      };
    }
  } catch {}

  if (typeof onSpawn === "function") {
    onSpawn({ child, pid: child.pid, port: run.port, expectedMarker });
  }

  const pushLogs = (buf) => {
    for (const line of buf.toString("utf8").split(/\r?\n/)) {
      if (line.trim()) {
        logLines.push(line);
        if (logLines.length > 300) logLines.shift();
      }
    }
  };
  if (child.stdout) child.stdout.on("data", pushLogs);
  if (child.stderr) child.stderr.on("data", pushLogs);

  let exitInfo = null;
  child.once("exit", (code, signal) => {
    exitInfo = { code, signal };
  });

  while (Date.now() < deadline) {
    if (exitInfo) {
      throw new Error(
        `[KERNEL-EARLY-EXIT] code=${exitInfo.code} signal=${exitInfo.signal}\nLogs:\n${logLines.slice(-10).join("\n")}`
      );
    }
    const pids = getListeningPids(run.port);
    if (pids.size > 0) {
      if (pids.size !== 1 || !pids.has(child.pid)) {
        throw new Error(
          `[CRITICAL-PORT-HIJACK] Port ${run.port} listeners [${[...pids].join(", ")}] !== {${child.pid}}`
        );
      }
      try {
        const res = await fetch(`${run.baseURL}/api/system/version`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: "{}",
          signal: AbortSignal.timeout(1500),
        });
        if (res.ok) {
          const json = await res.json();
          const finalPids = getListeningPids(run.port);
          if (finalPids.size !== 1 || !finalPids.has(child.pid)) {
            throw new Error(`[CRITICAL-PORT-HIJACK] Post-ready listeners mismatch`);
          }
          return {
            child,
            pid: child.pid,
            port: run.port,
            baseURL: run.baseURL,
            version: json?.data || "unknown",
            expectedMarker,
            getLogs: () => [...logLines],
          };
        }
      } catch {}
    }
    await new Promise((r) => setTimeout(r, 250));
  }

  throw new Error(
    `[KERNEL-BOOT-TIMEOUT] Timeout ${timeoutMs}ms on port ${run.port}\nLogs:\n${logLines.slice(-10).join("\n")}`
  );
}

export async function stopIsolatedKernel({ kernel, port, expectedMarker = null }) {
  const pid = kernel?.pid || kernel?.child?.pid;
  const child = kernel?.child || null;
  if (!pid) {
    return {
      httpExitSent: false,
      terminateCalled: false,
      skippedExitedChild: false,
      skippedUnverifiedBarePid: false,
      probeError: null,
    };
  }

  // 1. Never touch an already-exited ChildProcess (its PID could already be reused by the OS!)
  if (child && child.exitCode !== null) {
    return {
      httpExitSent: false,
      terminateCalled: false,
      skippedExitedChild: true,
      skippedUnverifiedBarePid: false,
      probeError: null,
    };
  }

  // 2. Verify process ownership BEFORE any HTTP /api/system/exit OR terminatePidTree!
  let isVerifiedOwner = false;
  if (child) {
    isVerifiedOwner = true;
  } else {
    const proc = inspectProcessIdentity(pid);
    if (expectedMarker && verifyKernelProcessOwnership(proc, expectedMarker).owned) {
      isVerifiedOwner = true;
    }
  }

  if (!isVerifiedOwner) {
    return {
      httpExitSent: false,
      terminateCalled: false,
      skippedExitedChild: false,
      skippedUnverifiedBarePid: true,
      probeError: null,
    };
  }

  // 3. Only after ownership is verified: probe port safely and attempt graceful HTTP exit if exclusive listener
  let pids = null;
  let probeError = null;
  if (port) {
    try {
      pids = getListeningPids(port);
    } catch (err) {
      probeError = err;
    }
  }

  let httpExitSent = false;
  if (!probeError && port && pids && pids.size === 1 && pids.has(pid)) {
    try {
      httpExitSent = true;
      await fetch(`http://127.0.0.1:${port}/api/system/exit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ force: true }),
        signal: AbortSignal.timeout(2000),
      });
    } catch {}
  }

  let terminateCalled = false;
  let skippedOnPreKillReverify = false;
  let preKillReverifyReason = null;
  if (child) {
    if (child.exitCode === null) {
      const exited = await new Promise((resolve) => {
        const t = setTimeout(() => resolve(false), httpExitSent ? 3500 : 200);
        child.once("exit", () => {
          clearTimeout(t);
          resolve(true);
        });
      });
      if (!exited && child.exitCode === null) {
        terminateCalled = true;
        await terminatePidTree(pid);
      }
    }
  } else {
    // Re-verify FULL bare-PID ownership immediately before terminatePidTree (prevents TOCTOU PID reuse!)
    const procNow = inspectProcessIdentity(pid);
    const recheck = expectedMarker
      ? verifyKernelProcessOwnership(procNow, expectedMarker)
      : { owned: false, reason: "missing_expected_marker" };
    if (recheck.owned) {
      terminateCalled = true;
      await terminatePidTree(pid);
    } else {
      skippedOnPreKillReverify = true;
      preKillReverifyReason = recheck.reason;
    }
  }

  if (port && !probeError) {
    try {
      await waitForPortFree(port, 5000);
    } catch (err) {
      probeError = err;
    }
  }
  return {
    httpExitSent,
    terminateCalled,
    skippedExitedChild: false,
    skippedUnverifiedBarePid: false,
    skippedOnPreKillReverify,
    preKillReverifyReason,
    probeError: probeError ? probeError.message : null,
  };
}

export function verifyKernelProcessOwnership(proc, marker) {
  if (!proc) return { owned: false, reason: "process_not_running" };
  const nameOk = String(proc.name || "").toLowerCase() === KERNEL_PROCESS_NAME.toLowerCase();
  if (!nameOk) {
    return { owned: false, reason: `image_name_mismatch:${proc.name}` };
  }
  const expectedExe = normalizePath(marker.kernelImagePath || KERNEL_PATH);
  const actualExe = normalizePath(proc.executablePath || "");
  if (!actualExe || actualExe !== expectedExe) {
    return { owned: false, reason: `executable_path_mismatch:${proc.executablePath}` };
  }
  if (!Number.isFinite(marker.kernelCreatedAtMs) || !Number.isFinite(proc.creationTimeMs)) {
    return { owned: false, reason: "missing_creation_timestamp" };
  }
  if (Math.abs(proc.creationTimeMs - marker.kernelCreatedAtMs) > 2000) {
    return {
      owned: false,
      reason: `creation_time_mismatch_pid_reused:expected=${marker.kernelCreatedAtMs},actual=${proc.creationTimeMs}`,
    };
  }
  const cmdNorm = normalizePath(proc.commandLine || "");
  const wsNorm = normalizePath(marker.wsDir || "");
  const homeNorm = normalizePath(marker.homeDir || "");
  if (!wsNorm || !homeNorm || !cmdNorm.includes(wsNorm) || !cmdNorm.includes(homeNorm)) {
    return { owned: false, reason: "cmdline_missing_run_ws_or_home" };
  }
  return { owned: true, reason: "verified_image_creation_and_cmdline" };
}

export function inspectSandboxRuns(runsRoot) {
  if (!runsRoot || !fs.existsSync(runsRoot)) return [];
  const entries = fs.readdirSync(runsRoot, { withFileTypes: true });
  const found = [];
  for (const ent of entries) {
    if (!ent.isDirectory()) continue;
    const runDir = path.join(runsRoot, ent.name);
    const markerPath = path.join(runDir, SANDBOX_MARKER_FILE);
    if (!fs.existsSync(markerPath)) continue;
    try {
      const marker = JSON.parse(fs.readFileSync(markerPath, "utf8"));
      const actualReal = fs.realpathSync(runDir);
      const markerValid =
        marker.marker === SANDBOX_MARKER_NAME &&
        marker.runId === ent.name &&
        normalizePath(marker.canonicalRealpath || "") === normalizePath(actualReal);
      let ownerAlive = false;
      try {
        process.kill(marker.pid, 0);
        ownerAlive = true;
      } catch {}
      const createdAtMs = Date.parse(marker.createdAt || "");
      const ageMs = Number.isFinite(createdAtMs) ? Math.max(0, Date.now() - createdAtMs) : null;
      found.push({
        runDir,
        runId: ent.name,
        markerValid,
        ownerAlive,
        ageMs,
        marker,
      });
    } catch (err) {
      found.push({
        runDir,
        runId: ent.name,
        markerValid: false,
        ownerAlive: false,
        ageMs: null,
        error: err.message,
      });
    }
  }
  return found;
}

export async function sandboxDoctorRecover(runsRoot, { minAgeMs = 0, dryRun = false } = {}) {
  assertSafeSandboxPath(runsRoot);
  if (!fs.existsSync(runsRoot)) return { recovered: [], skipped: [] };
  const entries = fs.readdirSync(runsRoot, { withFileTypes: true });
  const recovered = [];
  const skipped = [];
  for (const ent of entries) {
    if (!ent.isDirectory()) continue;
    const runDir = path.join(runsRoot, ent.name);
    const markerPath = path.join(runDir, SANDBOX_MARKER_FILE);
    if (!fs.existsSync(markerPath)) continue;
    const marker = JSON.parse(fs.readFileSync(markerPath, "utf8"));
    const actualReal = fs.realpathSync(runDir);
    if (
      marker.marker !== SANDBOX_MARKER_NAME ||
      marker.runId !== ent.name ||
      normalizePath(marker.canonicalRealpath) !== normalizePath(actualReal)
    ) {
      throw new Error(`[DOCTOR-SECURITY] Marker verification failed for ${runDir}`);
    }
    let ownerAlive = false;
    try {
      process.kill(marker.pid, 0);
      ownerAlive = true;
    } catch {}
    if (ownerAlive) {
      skipped.push({ runId: marker.runId, reason: "owner_alive" });
      continue;
    }

    if (minAgeMs > 0) {
      const createdAtMs = Date.parse(marker.createdAt || "");
      const ageMs = Number.isFinite(createdAtMs) ? Date.now() - createdAtMs : 0;
      if (ageMs < minAgeMs) {
        skipped.push({ runId: marker.runId, reason: "within_age_grace_window", ageMs });
        continue;
      }
    }

    let killAction = "no_kernel_pid";
    let ownershipCheck = null;
    let killResult = null;
    if (Number.isInteger(marker.kernelPid) && marker.kernelPid > 0) {
      const proc = inspectProcessIdentity(marker.kernelPid);
      ownershipCheck = verifyKernelProcessOwnership(proc, marker);
      if (ownershipCheck.owned) {
        if (!dryRun) {
          killResult = await terminatePidTree(marker.kernelPid);
          let portFree = false;
          try {
            portFree = await waitForPortFree(marker.port, 5000);
          } catch {}
          const stillAlive = inspectProcessIdentity(marker.kernelPid) !== null;
          if (!killResult.ok || stillAlive || !portFree) {
            throw new Error(
              `[DOCTOR-KILL-FAILED] Failed to terminate verified orphan PID ${marker.kernelPid}: killOk=${killResult.ok}, stillAlive=${stillAlive}, portFree=${portFree}`
            );
          }
        }
        killAction = dryRun ? "would_kill_verified_orphan_kernel" : "killed_verified_orphan_kernel";
      } else {
        killAction = `skipped_kill:${ownershipCheck.reason}`;
      }
    }
    if (!dryRun) {
      safeDeleteSandboxRun({ runDir, runId: marker.runId });
    }
    recovered.push({
      runId: marker.runId,
      port: marker.port,
      kernelPid: marker.kernelPid,
      killAction,
      killResult,
      ownershipCheck,
      dryRun,
    });
  }
  return { recovered, skipped };
}

export function assertHostUnchanged(before) {
  const after = captureHostConfigHashes();
  const wsMatch = before.workspaceJson === after.workspaceJson;
  const portMatch = before.portJson === after.portJson;
  return {
    ok: wsMatch && portMatch,
    before,
    after,
    wsMatch,
    portMatch,
  };
}

export function verifyBrowserProcessOwnership(proc, run, expectedCreatedAtMs = null) {
  if (!proc) return { owned: false, reason: "process_not_running" };
  const nameOk = String(proc.name || "").toLowerCase() === BROWSER_PROCESS_NAME.toLowerCase();
  if (!nameOk) {
    return { owned: false, reason: `browser_image_mismatch:${proc.name}` };
  }
  const actualExe = normalizePath(proc.executablePath || "");
  if (!actualExe || actualExe !== normalizePath(CHROME_PATH)) {
    return { owned: false, reason: `browser_exe_mismatch:${proc.executablePath}` };
  }
  if (!Number.isFinite(expectedCreatedAtMs) || !Number.isFinite(proc.creationTimeMs)) {
    return { owned: false, reason: "browser_missing_registered_creation_timestamp" };
  }
  if (Math.abs(proc.creationTimeMs - expectedCreatedAtMs) > 2000) {
    return {
      owned: false,
      reason: `browser_creation_time_mismatch:expected=${expectedCreatedAtMs},actual=${proc.creationTimeMs}`,
    };
  }
  const expectedProfile = normalizePath(run?.browserProfileDir || "");
  if (!expectedProfile) {
    return { owned: false, reason: "browser_missing_expected_profile_dir" };
  }
  const rawCmd = String(proc.commandLine || "");
  const udMatch = rawCmd.match(/(?:^|\s)--user-data-dir=(?:"([^"]+)"|(\S+))/i);
  const actualProfile = udMatch ? normalizePath(udMatch[1] || udMatch[2] || "") : "";
  if (!actualProfile || actualProfile !== expectedProfile) {
    return {
      owned: false,
      reason: `browser_user_data_dir_mismatch:${actualProfile || "missing"}`,
    };
  }
  return { owned: true, reason: "verified_chrome_profile_and_creation" };
}

async function waitForProcessExitAsync(pid, timeoutMs = 2000) {
  const deadline = Date.now() + timeoutMs;
  let lastProbeError = null;
  while (true) {
    try {
      const proc = inspectProcessIdentity(pid);
      lastProbeError = null;
      if (proc === null) {
        return { exited: true, probeError: null };
      }
    } catch (err) {
      lastProbeError = err.message;
    }
    if (Date.now() >= deadline) {
      return { exited: false, probeError: lastProbeError };
    }
    await new Promise((r) => setTimeout(r, 100));
  }
}

export async function cleanupVerifiedBrowserPids(browserEntries, run, { releaseWaitMs = 2000 } = {}) {
  const results = [];
  for (const entry of browserEntries || []) {
    const pid = typeof entry === "number" ? entry : entry?.pid;
    const expectedCreatedAtMs = typeof entry === "object" ? entry?.createdAtMs : null;
    if (!Number.isInteger(pid) || pid < 1) continue;
    let proc = null;
    try {
      proc = inspectProcessIdentity(pid);
    } catch (err) {
      results.push({ pid, terminated: false, released: false, reason: err.message });
      continue;
    }
    const own = verifyBrowserProcessOwnership(proc, run, expectedCreatedAtMs);
    if (!own.owned) {
      results.push({
        pid,
        terminated: false,
        released: own.reason === "process_not_running",
        reason: own.reason,
      });
      continue;
    }
    // 强杀前二次身份重验（防 TOCTOU PID 复用）
    let procRecheck = null;
    try {
      procRecheck = inspectProcessIdentity(pid);
    } catch (err) {
      results.push({ pid, terminated: false, released: false, reason: `recheck_inspect_failed:${err.message}` });
      continue;
    }
    const recheck = verifyBrowserProcessOwnership(procRecheck, run, expectedCreatedAtMs);
    if (!recheck.owned) {
      results.push({
        pid,
        terminated: false,
        released: recheck.reason === "process_not_running",
        reason: `recheck:${recheck.reason}`,
      });
      continue;
    }
    const killRes = await terminatePidTree(pid);
    const exitCheck = await waitForProcessExitAsync(pid, releaseWaitMs);
    if (killRes.ok && exitCheck.exited) {
      results.push({ pid, terminated: true, released: true, reason: own.reason });
    } else if (exitCheck.exited) {
      results.push({ pid, terminated: true, released: true, reason: own.reason });
    } else {
      results.push({
        pid,
        terminated: false,
        released: false,
        reason: exitCheck.probeError
          ? `post_kill_inspect_failed:${exitCheck.probeError}`
          : "post_kill_browser_still_alive",
      });
    }
  }
  return results;
}

function waitSyncForProcessExit(pid, timeoutMs = 2000) {
  const deadline = Date.now() + timeoutMs;
  const sab = new Int32Array(new SharedArrayBuffer(4));
  let lastProbeError = null;
  while (true) {
    let exited = false;
    try {
      const proc = inspectProcessIdentity(pid);
      lastProbeError = null;
      exited = proc === null;
    } catch (err) {
      lastProbeError = err.message;
      exited = false;
    }
    if (exited) {
      return { exited: true, probeError: null };
    }
    if (Date.now() >= deadline) {
      return { exited: false, probeError: lastProbeError };
    }
    Atomics.wait(sab, 0, 0, 100);
  }
}

function waitSyncForKernelAndPortRelease(pid, port, timeoutMs = 2500) {
  const deadline = Date.now() + timeoutMs;
  const sab = new Int32Array(new SharedArrayBuffer(4));
  while (true) {
    let procGone = false;
    let portFree = false;
    try {
      procGone = inspectProcessIdentity(pid) === null;
    } catch {
      procGone = false;
    }
    try {
      portFree = port ? getListeningPids(port).size === 0 : true;
    } catch {
      portFree = false;
    }
    if (procGone && portFree) {
      return { released: true, procGone, portFree };
    }
    if (Date.now() >= deadline) {
      return { released: false, procGone, portFree };
    }
    Atomics.wait(sab, 0, 0, 100);
  }
}

export function emergencyCleanupSandbox({ run, spawned = null, browserEntries = [], releaseWaitMs = 2000 }) {
  const browserResults = [];
  let browsersCleared = true;
  let kernelAction = "none";
  let kernelCleared = false;
  let dirDeleted = false;

  for (const entry of browserEntries || []) {
    const pid = typeof entry === "number" ? entry : entry?.pid;
    const expectedCreatedAtMs = typeof entry === "object" ? entry?.createdAtMs : null;
    if (!Number.isInteger(pid) || pid < 1) continue;
    try {
      const proc = inspectProcessIdentity(pid);
      const own = verifyBrowserProcessOwnership(proc, run, expectedCreatedAtMs);
      if (own.owned) {
        // 强杀前二次身份重验（防 TOCTOU PID 复用）
        const procRecheck = inspectProcessIdentity(pid);
        const recheck = verifyBrowserProcessOwnership(procRecheck, run, expectedCreatedAtMs);
        if (!recheck.owned) {
          if (recheck.reason !== "process_not_running") browsersCleared = false;
          browserResults.push({ pid, terminated: false, released: recheck.reason === "process_not_running", reason: `recheck:${recheck.reason}` });
          continue;
        }
        if (typeof terminateObserverForTest === "function") terminateObserverForTest(pid);
        taskkillSync(pid);
        // 强杀后必须重新核验进程确实消失；仍存活或探针失败一律 fail-closed 保留沙箱目录！
        const brRel = waitSyncForProcessExit(pid, releaseWaitMs);
        if (brRel.exited) {
          browserResults.push({ pid, terminated: true, released: true, reason: own.reason });
        } else {
          browsersCleared = false;
          browserResults.push({
            pid,
            terminated: false,
            released: false,
            reason: brRel.probeError
              ? `post_kill_inspect_failed:${brRel.probeError}`
              : "post_kill_browser_still_alive",
          });
        }
      } else {
        if (own.reason !== "process_not_running") browsersCleared = false;
        browserResults.push({ pid, terminated: false, released: own.reason === "process_not_running", reason: own.reason });
      }
    } catch (err) {
      browsersCleared = false;
      browserResults.push({ pid, terminated: false, released: false, reason: `inspect_failed:${err.message}` });
    }
  }

  const pid = spawned?.pid || spawned?.child?.pid;
  const child = spawned?.child || null;
  if (pid && (!child || child.exitCode === null)) {
    let expectedMarker = spawned?.expectedMarker || null;
    if (!expectedMarker && run?.runDir) {
      try {
        const markerPath = path.join(run.runDir, SANDBOX_MARKER_FILE);
        if (fs.existsSync(markerPath)) {
          expectedMarker = JSON.parse(fs.readFileSync(markerPath, "utf8"));
        }
      } catch {}
    }

    if (!expectedMarker || !Number.isFinite(expectedMarker.kernelCreatedAtMs)) {
      kernelAction = "skipped_kill:missing_expected_marker";
    } else {
      try {
        const proc = inspectProcessIdentity(pid);
        const own = verifyKernelProcessOwnership(proc, expectedMarker);
        if (!own.owned) {
          kernelAction = `skipped_kill:${own.reason}`;
        } else {
          // 强杀前二次完整重验身份 + child.exitCode 状态，防 PID 复用竞态
          const procRecheck = inspectProcessIdentity(pid);
          const recheck = verifyKernelProcessOwnership(procRecheck, expectedMarker);
          if (!recheck.owned) {
            kernelAction = `skipped_kill_recheck:${recheck.reason}`;
          } else if (child && child.exitCode !== null) {
            let portFree = false;
            try {
              portFree = run?.port ? getListeningPids(run.port).size === 0 : true;
            } catch {
              portFree = false;
            }
            kernelAction = "skipped_kill:child_exited_before_kill";
            kernelCleared = portFree;
          } else {
            if (typeof terminateObserverForTest === "function") terminateObserverForTest(pid);
            taskkillSync(pid);
            const rel = waitSyncForKernelAndPortRelease(pid, run?.port, 2500);
            if (rel.released) {
              kernelAction = "killed_verified_kernel";
              kernelCleared = true;
            } else {
              kernelAction = `killed_unconfirmed_release:procGone=${rel.procGone},portFree=${rel.portFree}`;
              kernelCleared = false;
            }
          }
        }
      } catch (err) {
        kernelAction = `skipped_kill:inspect_failed:${err.message}`;
      }
    }
  } else if (child && child.exitCode !== null) {
    let portFree = false;
    try {
      portFree = run?.port ? getListeningPids(run.port).size === 0 : true;
    } catch {
      portFree = false;
    }
    kernelAction = "skipped_kill:child_already_exited";
    kernelCleared = portFree;
  } else {
    kernelAction = "none";
    kernelCleared = true;
  }

  // 仅当确认 child 已退出且端口释放，或已验证强杀且进程/端口均释放时，才删除沙箱目录；
  // 否则必须保留沙箱目录与 .xiaolv-sandbox.json 供后续 doctor 核验恢复！
  if (kernelCleared && browsersCleared) {
    try {
      dirDeleted = safeDeleteSandboxRun(run);
    } catch {}
  }

  return {
    browserResults,
    kernelAction,
    kernelCleared,
    browsersCleared,
    preservedForDoctor: !dirDeleted,
    dirDeleted,
  };
}

export async function withSandbox(
  {
    runsRoot = DEFAULT_SANDBOX_RUNS_ROOT,
    runId = `sandbox-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    port,
    extraArgs = [],
    timeoutMs = 30000,
    releaseWaitMs = 2000,
  },
  fn
) {
  const hostBefore = captureHostConfigHashes();
  const run = createSandboxRun({ runsRoot, runId, port });
  let spawned = null;
  const browserEntries = [];

  const emergencyCleanup = () => {
    try {
      emergencyCleanupSandbox({ run, spawned, browserEntries, releaseWaitMs });
    } catch {}
  };

  const onSigInt = () => {
    emergencyCleanup();
    process.exit(130);
  };
  const onSigBreak = () => {
    emergencyCleanup();
    process.exit(131);
  };
  const onSigTerm = () => {
    emergencyCleanup();
    process.exit(143);
  };
  const onUncaught = (err) => {
    emergencyCleanup();
    throw err;
  };
  const onUnhandled = (reason) => {
    emergencyCleanup();
    throw reason instanceof Error ? reason : new Error(String(reason));
  };

  process.once("SIGINT", onSigInt);
  // SIGBREAK 是 Windows 专有信号：仅 win32 注册，避免在 POSIX 上留下永不触发的监听。
  if (IS_WIN) process.once("SIGBREAK", onSigBreak);
  process.once("SIGTERM", onSigTerm);
  process.once("uncaughtException", onUncaught);
  process.once("unhandledRejection", onUnhandled);

  let kernel = null;
  let bodyThrew = false;
  try {
    kernel = await startIsolatedKernel({
      run,
      extraArgs,
      timeoutMs,
      onSpawn: (info) => {
        spawned = info;
      },
    });
    return await fn({
      run,
      kernel,
      registerBrowserPid: (p) => {
        if (!Number.isInteger(p) || p < 1) return;
        try {
          const proc = inspectProcessIdentity(p);
          if (verifyBrowserProcessOwnership(proc, run, proc?.creationTimeMs).owned) {
            browserEntries.push({ pid: p, createdAtMs: proc.creationTimeMs });
          }
        } catch {}
      },
    });
  } catch (err) {
    bodyThrew = true;
    throw err;
  } finally {
    process.removeListener("SIGINT", onSigInt);
    if (IS_WIN) process.removeListener("SIGBREAK", onSigBreak);
    process.removeListener("SIGTERM", onSigTerm);
    process.removeListener("uncaughtException", onUncaught);
    process.removeListener("unhandledRejection", onUnhandled);
    const cleanupErrors = [];
    let browsersCleared = false;
    try {
      const browserResults = await cleanupVerifiedBrowserPids(browserEntries, run, { releaseWaitMs });
      browsersCleared = browserResults.every((r) => r.released === true);
      if (!browsersCleared) {
        const stuck = browserResults.filter((r) => !r.released);
        cleanupErrors.push(
          new Error(`[SANDBOX-CLEANUP-UNVERIFIED] Browser cleanup incomplete: ${JSON.stringify(stuck)}`)
        );
      }
    } catch (e) {
      browsersCleared = false;
      cleanupErrors.push(e);
    }

    let kernelCleared = false;
    const kernelHandle = kernel || spawned;
    if (!kernelHandle) {
      kernelCleared = true;
    } else {
      let stopInfo = {
        httpExitSent: false,
        skippedUnverifiedBarePid: false,
        skippedOnPreKillReverify: false,
        probeError: null,
      };
      try {
        stopInfo = await stopIsolatedKernel({
          kernel: kernelHandle,
          port: run.port,
          expectedMarker: kernelHandle.expectedMarker || null,
        });
        if (stopInfo?.probeError) cleanupErrors.push(new Error(stopInfo.probeError));
      } catch (e) {
        cleanupErrors.push(e);
      }

      let kernelProcGone = false;
      const kPid = kernelHandle.pid || kernelHandle.child?.pid;
      if (kPid) {
        const kExit = await waitForProcessExitAsync(kPid, releaseWaitMs);
        kernelProcGone = kExit.exited;
        if (!kernelProcGone) {
          cleanupErrors.push(
            new Error(
              kExit.probeError
                ? `[SANDBOX-CLEANUP-UNVERIFIED] Post-stop kernel inspect failed for PID ${kPid}: ${kExit.probeError}`
                : `[SANDBOX-CLEANUP-UNVERIFIED] Kernel PID ${kPid} still present after stop`
            )
          );
        }
      } else {
        kernelProcGone = true;
      }

      let portFree = false;
      try {
        portFree = await waitForPortFree(run.port, 5000);
        if (!portFree) {
          cleanupErrors.push(new Error(`[SANDBOX-CLEANUP-UNVERIFIED] Port ${run.port} still listening after stop`));
        }
      } catch (e) {
        portFree = false;
        cleanupErrors.push(e);
      }

      kernelCleared =
        kernelProcGone &&
        portFree &&
        !stopInfo?.probeError &&
        !stopInfo?.skippedUnverifiedBarePid &&
        !stopInfo?.skippedOnPreKillReverify;
    }

    // Fail-Closed: 仅当浏览器句柄全部释放/不存在、内核已退出、端口空闲且身份核验均通过时才删目录；
    // 否则保留沙箱目录与 .xiaolv-sandbox.json 供后续 doctor 安全恢复！
    if (browsersCleared && kernelCleared) {
      try {
        safeDeleteSandboxRun(run);
      } catch (e) {
        cleanupErrors.push(e);
      }
    } else {
      cleanupErrors.push(
        new Error(
          `[SANDBOX-CLEANUP-PRESERVED] Preserving sandbox ${run.runDir} for doctor recovery (browsersCleared=${browsersCleared}, kernelCleared=${kernelCleared})`
        )
      );
    }

    const hostCheck = assertHostUnchanged(hostBefore);
    if (!hostCheck.ok) {
      throw new Error(`[HOST-POLLUTION] Host config changed! ${JSON.stringify(hostCheck)}`);
    }
    if (cleanupErrors.length > 0 && !bodyThrew) {
      const firstErr = cleanupErrors[0];
      if (!firstErr._alreadyHandled) {
        throw firstErr;
      }
    }
  }
}
