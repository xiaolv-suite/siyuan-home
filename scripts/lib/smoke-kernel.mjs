// ============================================================
// 冒烟/基准脚本共享件：目标解析 + 共享内核防呆 + 残留清扫
// （改造自小驴考试 scripts/lib/smoke-kernel.mjs @fa57d6a，前缀注册表换为本插件）
// 背景：真机内核常与其他插件项目和真实数据共用——
// 写型冒烟（建删笔记本/写台账文档/建 riff 卡组）不应直打在用工作区：
//   - 其他插件的事件监听（打卡桥/雷切/管家服务桥等）会对冒烟写入产生真实反应
//   - 并发索引放大内核侧 flakiness
//   - 同步开启的工作区会被测试库的建删反复搅动同步桶
// 三层防护：
//   1) resolveTarget：SIYUAN_BASE_URL（兼容 SIYUAN_URL）/ SIYUAN_TOKEN（argv 优先），缺 token 即退出
//   2) sweepOrphans：清扫上次崩溃残留的临时笔记本（前缀注册表匹配）
//   3) guardScratch：目标内核存在非临时笔记本 → 拒跑；SIYUAN_E2E_ALLOW_SHARED=1 显式豁免
// 外发约束：凡会向已配置 AI 模型真实发请求的检查步，默认跳过；SIYUAN_E2E_AI=1 显式启用（aiEnabled()）
// 隔离靶场做法（推荐）：独立 workspace 起第二个思源实例（端口自动顺延为 6807），
// 实例内只装被测插件；每个插件项目用自己的靶场 workspace，不跨项目共用。
// CLI 用法（bash 脚本集成）：node scripts/lib/smoke-kernel.mjs [base] [token]
//   执行 清扫残留 + 防呆守卫；通过退出 0，拒绝退出 1。
// ============================================================
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const SANDBOX_MARKER_FILENAME = ".xiaolv-sandbox.json";
const SANDBOX_MARKER_NAME = "xiaolv-wave0-sandbox";
const FORBIDDEN_HOST_WORKSPACES = ["d:/siyuan", "c:/siyuan"];

/** 历来所有冒烟临时笔记本前缀/名称（新脚本一律用 siyuan-home-smoke-；旧名保留供清扫） */
export const SCRATCH_PREFIXES = [
    "siyuan-home-smoke-",
    "LVH-真机批", // 旧：e2e-core.sh / vitest.live（已更名，保留清扫）
    "LVH-端点实测", // 旧：e2e-endpoints.sh（已更名，保留清扫）
];

export function isScratchName(name) {
    return SCRATCH_PREFIXES.some((p) => name.startsWith(p));
}

/** 目标解析：argv > SIYUAN_BASE_URL > SIYUAN_URL；缺失 base 或 token 均显式退出（禁止回落 6806 或默认凭据） */
export function resolveTarget({ baseArg, tokenArg } = {}) {
    const rawBase = baseArg ?? process.env.SIYUAN_BASE_URL ?? process.env.SIYUAN_URL ?? "";
    const base = String(rawBase).trim().replace(/\/+$/, "");
    const token = tokenArg ?? process.env.SIYUAN_TOKEN ?? "";
    if (!base) {
        console.error("✗ 缺少思源目标地址：请传入第一个参数或设置 SIYUAN_BASE_URL / SIYUAN_URL；禁止默认回落 6806");
        process.exitCode = 1;
        return null;
    }
    if (!token) {
        console.error("✗ 缺少思源 token：请传入第二个参数或设置 SIYUAN_TOKEN；不会使用默认 token");
        process.exitCode = 1;
        return null;
    }
    return { base, token };
}

/** 外发开关（约定 4）：会向 AI 模型真实发请求的检查步默认跳过，SIYUAN_E2E_AI=1 显式启用 */
export function aiEnabled() {
    return process.env.SIYUAN_E2E_AI === "1";
}

/** 统一 api 调用器（思源返回非 2xx 或 code!==0 时抛错） */
export function makeApi(base, token) {
    return async function api(path, body) {
        const res = await fetch(base + path, {
            method: "POST",
            headers: { Authorization: `Token ${token}`, "Content-Type": "application/json" },
            body: JSON.stringify(body ?? {}),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
    };
}

/** 思源建库 id 双形态（3.8.5 裸 id / 3.8.6 { notebook: { id } }） */
export function notebookIdOf(data) {
    return data?.notebook?.id ?? data?.notebook ?? data?.id ?? "";
}

async function listNotebooks(api) {
    const r = await api("/api/notebook/lsNotebooks", {});
    if (r.code !== 0) throw new Error(`lsNotebooks code=${r.code} ${r.msg}`);
    return r.data?.notebooks ?? [];
}

function normalizeFsPath(p) {
    return path.resolve(String(p || "")).toLowerCase().replace(/\\/g, "/");
}

function isForbiddenHostWorkspace(workspaceDir) {
    if (!workspaceDir) return true;
    const norm = normalizeFsPath(workspaceDir);
    if (FORBIDDEN_HOST_WORKSPACES.some((root) => norm === root || norm.startsWith(`${root}/`))) return true;
    if (norm.includes("/.config/siyuan")) return true;
    return false;
}

/**
 * 核对沙箱 owner marker 与非共享内核归属（Fail-Closed）：
 * 1) 必须能通过 /api/system/getConf 拿到工作区目录，且不得指向宿主在用工作区；
 * 2) 必须不存在任何非冒烟前缀笔记本（即便设置 SIYUAN_E2E_ALLOW_SHARED=1 也不允许把共享内核当作独占沙箱清扫）；
 * 3) 必须存在并匹配 .xiaolv-sandbox.json owner marker（含 marker 标识与端口/工作区归属）。
 */
export async function verifySandboxOwnership(api, { base, markerPath } = {}) {
    let targetPort = "";
    if (base) {
        try {
            targetPort = new URL(base).port;
        } catch {
            targetPort = "";
        }
    }
    if (!targetPort || !/^\d+$/.test(targetPort)) {
        console.error(`✗ 拒绝清扫残留库：目标地址 ${base || "(missing)"} 缺少有效端口，禁止清扫。`);
        process.exitCode = 1;
        return false;
    }

    const notebooks = await listNotebooks(api);
    const foreign = notebooks.filter((n) => !isScratchName(n.name));
    if (foreign.length > 0) {
        console.error(
            `✗ 拒绝清扫残留库：目标内核 ${base || "(unknown)"} 存在 ${foreign.length} 个非冒烟笔记本（如「${foreign[0].name}」），不属于独占沙箱。`,
        );
        process.exitCode = 1;
        return false;
    }

    const confRes = await api("/api/system/getConf", {}).catch(() => null);
    const workspaceDir = String(confRes?.data?.conf?.system?.workspaceDir ?? confRes?.data?.system?.workspaceDir ?? "").trim();
    if (!workspaceDir || isForbiddenHostWorkspace(workspaceDir)) {
        console.error(`✗ 拒绝清扫残留库：无法确认隔离沙箱 workspaceDir（actual="${workspaceDir || "missing"}"）。`);
        process.exitCode = 1;
        return false;
    }

    let workspaceReal = "";
    try {
        const wsStat = fs.lstatSync(workspaceDir);
        if (!wsStat.isDirectory() || wsStat.isSymbolicLink()) {
            console.error(`✗ 拒绝清扫残留库：workspaceDir (${workspaceDir}) 非真实目录或含符号链接。`);
            process.exitCode = 1;
            return false;
        }
        workspaceReal = fs.realpathSync(workspaceDir);
    } catch {
        console.error(`✗ 拒绝清扫残留库：workspaceDir (${workspaceDir}) 不存在或无法解析真实路径。`);
        process.exitCode = 1;
        return false;
    }

    if (normalizeFsPath(workspaceReal) !== normalizeFsPath(workspaceDir) || isForbiddenHostWorkspace(workspaceReal)) {
        console.error(
            `✗ 拒绝清扫残留库：workspaceDir (${workspaceDir}) 存在重解析点或指向禁止工作区 (${workspaceReal})。`,
        );
        process.exitCode = 1;
        return false;
    }

    const expectedMarkerPath = path.join(workspaceReal, SANDBOX_MARKER_FILENAME);
    const expectedMarkerNorm = normalizeFsPath(expectedMarkerPath);
    const explicitMarker = markerPath ?? process.env.XIAOLV_SANDBOX_MARKER_PATH;
    if (explicitMarker) {
        try {
            const expStat = fs.lstatSync(explicitMarker);
            if (!expStat.isFile() || expStat.isSymbolicLink()) {
                console.error(`✗ 拒绝清扫残留库：显式 marker (${explicitMarker}) 不是常规文件或含符号链接。`);
                process.exitCode = 1;
                return false;
            }
            const expReal = fs.realpathSync(explicitMarker);
            if (normalizeFsPath(explicitMarker) !== expectedMarkerNorm || normalizeFsPath(expReal) !== expectedMarkerNorm) {
                console.error(
                    `✗ 拒绝清扫残留库：owner marker (${explicitMarker}) 不在目标工作区自身 (${expectedMarkerPath})。`,
                );
                process.exitCode = 1;
                return false;
            }
        } catch {
            console.error(`✗ 拒绝清扫残留库：显式 marker (${explicitMarker}) 不可读取或不在目标工作区。`);
            process.exitCode = 1;
            return false;
        }
    }

    let matchedMarker = null;
    try {
        const markerStat = fs.lstatSync(expectedMarkerPath);
        if (!markerStat.isFile() || markerStat.isSymbolicLink()) {
            console.error(`✗ 拒绝清扫残留库：owner marker (${expectedMarkerPath}) 不是常规文件或含符号链接。`);
            process.exitCode = 1;
            return false;
        }
        const markerReal = fs.realpathSync(expectedMarkerPath);
        if (
            normalizeFsPath(markerReal) !== expectedMarkerNorm ||
            normalizeFsPath(fs.realpathSync(path.dirname(markerReal))) !== normalizeFsPath(workspaceReal)
        ) {
            console.error(`✗ 拒绝清扫残留库：owner marker (${expectedMarkerPath}) 路径校验存在重解析点。`);
            process.exitCode = 1;
            return false;
        }
        const parsed = JSON.parse(fs.readFileSync(markerReal, "utf8"));
        if (parsed && (parsed.marker === SANDBOX_MARKER_NAME || parsed.owner === "xiaolv-sandbox")) {
            matchedMarker = parsed;
        }
    } catch {
        matchedMarker = null;
    }

    if (!matchedMarker) {
        console.error(
            `✗ 拒绝清扫残留库：目标工作区内未找到有效沙箱 owner marker（${expectedMarkerPath}），禁止对未验明归属的内核删库。`,
        );
        process.exitCode = 1;
        return false;
    }

    const rawMarkerPort = matchedMarker.port;
    const markerPortStr = rawMarkerPort === undefined || rawMarkerPort === null ? "" : String(rawMarkerPort).trim();
    const markerPortNum = Number(markerPortStr);
    if (
        !markerPortStr ||
        !Number.isInteger(markerPortNum) ||
        markerPortNum < 1 ||
        markerPortNum > 65535 ||
        String(markerPortNum) !== markerPortStr ||
        String(markerPortNum) !== String(Number(targetPort))
    ) {
        console.error(
            `✗ 拒绝清扫残留库：owner marker (${expectedMarkerPath}) 端口无效或与目标 ${targetPort} 不一致（actual="${markerPortStr || "missing"}"）。`,
        );
        process.exitCode = 1;
        return false;
    }

    const rawMarkerWs = typeof matchedMarker.workspaceDir === "string" ? matchedMarker.workspaceDir.trim() : "";
    if (!rawMarkerWs || isForbiddenHostWorkspace(rawMarkerWs)) {
        console.error(
            `✗ 拒绝清扫残留库：owner marker (${expectedMarkerPath}) 缺少合法 workspaceDir（actual="${rawMarkerWs || "missing"}"）。`,
        );
        process.exitCode = 1;
        return false;
    }

    let markerWsReal = rawMarkerWs;
    try {
        if (fs.existsSync(rawMarkerWs)) {
            const mWsStat = fs.lstatSync(rawMarkerWs);
            if (!mWsStat.isDirectory() || mWsStat.isSymbolicLink()) {
                console.error(`✗ 拒绝清扫残留库：owner marker workspaceDir (${rawMarkerWs}) 非真实目录。`);
                process.exitCode = 1;
                return false;
            }
            markerWsReal = fs.realpathSync(rawMarkerWs);
        }
    } catch {
        console.error(`✗ 拒绝清扫残留库：owner marker workspaceDir (${rawMarkerWs}) 校验失败。`);
        process.exitCode = 1;
        return false;
    }

    if (
        normalizeFsPath(rawMarkerWs) !== normalizeFsPath(workspaceReal) ||
        normalizeFsPath(markerWsReal) !== normalizeFsPath(workspaceReal)
    ) {
        console.error(
            `✗ 拒绝清扫残留库：owner marker (${expectedMarkerPath}) 工作区 ${normalizeFsPath(rawMarkerWs)} 与目标内核 ${normalizeFsPath(workspaceReal)} 不一致。`,
        );
        process.exitCode = 1;
        return false;
    }

    return true;
}

/** 清扫上次崩溃残留的临时笔记本（必须先核对沙箱 owner marker 与非共享内核归属，绝不碰未验明内核或用户数据） */
export async function sweepOrphans(api, { base, markerPath } = {}) {
    const owned = await verifySandboxOwnership(api, { base, markerPath });
    if (!owned) return false;
    const orphans = (await listNotebooks(api)).filter((n) => isScratchName(n.name));
    for (const n of orphans) {
        try {
            await api("/api/notebook/removeNotebook", { notebook: n.id });
            console.log(`  清扫残留临时库：${n.name}`);
        } catch (e) {
            console.log(`  ⚠ 残留清理失败（不影响本次运行）：${n.name} — ${String(e).slice(0, 60)}`);
        }
    }
    return true;
}

/** 共享内核防呆：存在任何非冒烟前缀的笔记本即拒跑写型冒烟。通过/豁免返回 true，拒绝返回 false（exitCode=1） */
export async function guardScratch(api, { base } = {}) {
    const notebooks = await listNotebooks(api);
    const foreign = notebooks.filter((n) => !isScratchName(n.name));
    if (!foreign.length) return true;
    if (process.env.SIYUAN_E2E_ALLOW_SHARED === "1") {
        console.log(`  ⚠ SIYUAN_E2E_ALLOW_SHARED=1：在共享内核上直跑写型冒烟（${foreign.length} 个既有笔记本），临时库用后即清`);
        return true;
    }
    console.error([
        `✗ 目标内核 ${base} 不是隔离靶场：存在 ${foreign.length} 个非冒烟笔记本（如「${foreign[0].name}」）。`,
        "  写型冒烟会建删笔记本并写入台账文档——与其他插件/真实数据共用的内核不宜直跑：",
        "    ① 推荐：独立 workspace 起第二个思源实例（端口自动顺延，只装被测插件），见 CONTRIBUTING「内核靶场约定」；",
        "    ② 或确认风险后设 SIYUAN_E2E_ALLOW_SHARED=1 显式豁免（临时库自清理，脚本崩溃可能残留）。",
    ].join("\n"));
    process.exitCode = 1;
    return false;
}

// CLI 模式（bash 脚本集成入口）：先防呆与核对沙箱 owner marker，确认非共享归属后再清扫残留
// 注意：不用 process.exit()——Node/Windows 下带未排空的 fetch keep-alive 句柄会触发
// libuv 断言崩溃（exit 127）；用 exitCode + 自然排空（keep-alive 空闲数秒后自行退出）
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    const target = resolveTarget({ baseArg: process.argv[2], tokenArg: process.argv[3] });
    if (target) {
        const api = makeApi(target.base, target.token);
        try {
            const ok = await guardScratch(api, { base: target.base });
            if (ok) {
                const owned = await verifySandboxOwnership(api, { base: target.base });
                if (owned) {
                    await sweepOrphans(api, { base: target.base });
                    console.log(`靶场守卫通过：${target.base}`);
                }
            }
        } catch (e) {
            console.error(`✗ 靶场守卫失败（${target.base}）：${e instanceof Error ? e.message : e}`);
            process.exitCode = 1;
        }
    }
}
