#!/usr/bin/env node
/**
 * GH2 · 发布产物溯源校验（打卡 / 常用 / 拾遗 同源脚本）
 *
 * 目的：不再用工作目录/修改时间猜测产物来源，改为用
 *   标签(tag) + 清单版本(package.json/plugin.json) + 提交(commit)
 *   + 构建记录(.artifacts/release-provenance.json) + package.zip SHA-256
 * 五项一起识别发布产物。任一不符即退出码 1。
 *
 * 用法：
 *   node scripts/release-provenance.mjs record [--root <dir>] [--tag <tag>] [--commit <sha>] [--no-sidecar]
 *   node scripts/release-provenance.mjs verify [--root <dir>] [--tag <tag>] [--commit <sha>]
 *   node scripts/release-provenance.mjs selftest
 *
 * record 在构建完成、package.zip 与 sidecar 生成后执行，写入：
 *   .artifacts/release-provenance.json
 *   { schema, version, tag, commit, generatedAt,
 *     packageZip: { bytes, sha256, entries: [{path,bytes,crc32}] },
 *     dist:       [{path,bytes,sha256}] }
 * 默认同时刷新 tracked 的 package.zip.sha256（与构建记录同源）；传 --no-sidecar 时只更新
 * .artifacts/release-provenance.json，绝不改写/创建 package.zip.sha256。
 * entries 来自 ZIP 中央目录（不依赖解压），dist 为全量哈希；verify 逐项反查，
 * 因而「只改文件时间」仍通过，「错提交 / 旧包 / 漏分包 / 校验文件不匹配」都会失败。
 */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const DEFAULT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const RECORD_REL = path.join(".artifacts", "release-provenance.json");
const ZIP_REL = "package.zip";
const SIDECAR_REL = "package.zip.sha256";

function parseArgs(argv) {
    const opts = { command: argv[0] || "", root: DEFAULT_ROOT, tag: "", commit: "", noSidecar: false };
    for (let i = 1; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === "--root") opts.root = path.resolve(argv[++i] || DEFAULT_ROOT);
        else if (arg === "--tag") opts.tag = String(argv[++i] || "");
        else if (arg === "--commit") opts.commit = String(argv[++i] || "");
        else if (arg === "--no-sidecar") opts.noSidecar = true;
    }
    return opts;
}

function readJson(file) {
    return JSON.parse(fs.readFileSync(file, "utf8"));
}

function sha256(buffer) {
    return createHash("sha256").update(buffer).digest("hex");
}

let CRC_TABLE = null;
function crc32(buffer) {
    if (typeof zlib.crc32 === "function") return zlib.crc32(buffer) >>> 0;
    if (!CRC_TABLE) {
        CRC_TABLE = new Uint32Array(256);
        for (let n = 0; n < 256; n++) {
            let c = n;
            for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
            CRC_TABLE[n] = c >>> 0;
        }
    }
    let crc = 0xffffffff;
    for (let i = 0; i < buffer.length; i++) crc = CRC_TABLE[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8);
    return (crc ^ 0xffffffff) >>> 0;
}

function crcHex(buffer) {
    return crc32(buffer).toString(16).padStart(8, "0");
}

function gitValue(cwd, args) {
    try {
        return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    } catch {
        return "";
    }
}

/** 读取 ZIP 中央目录；只解析元数据，不依赖系统 unzip。 */
function readZipEntries(buffer) {
    if (!Buffer.isBuffer(buffer) || buffer.length < 22) throw new Error("不是有效 ZIP：文件过短");
    let eocd = -1;
    const min = Math.max(0, buffer.length - 22 - 0xffff);
    for (let i = buffer.length - 22; i >= min; i--) {
        if (buffer.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("不是有效 ZIP：找不到 EOCD");
    const count = buffer.readUInt16LE(eocd + 10);
    let p = buffer.readUInt32LE(eocd + 16);
    const entries = [];
    for (let i = 0; i < count; i++) {
        if (p + 46 > buffer.length || buffer.readUInt32LE(p) !== 0x02014b50) {
            throw new Error("ZIP 中央目录损坏");
        }
        const flags = buffer.readUInt16LE(p + 8);
        const method = buffer.readUInt16LE(p + 10);
        const crc = buffer.readUInt32LE(p + 16);
        const compressedBytes = buffer.readUInt32LE(p + 20);
        const bytes = buffer.readUInt32LE(p + 24);
        const nameLen = buffer.readUInt16LE(p + 28);
        const extraLen = buffer.readUInt16LE(p + 30);
        const commentLen = buffer.readUInt16LE(p + 32);
        const localOffset = buffer.readUInt32LE(p + 42);
        const name = buffer.subarray(p + 46, p + 46 + nameLen).toString(flags & 0x800 ? "utf8" : "latin1");
        if (name && !name.endsWith("/")) {
            entries.push({ path: name, bytes, compressedBytes, crc32: crc.toString(16).padStart(8, "0"), method, localOffset });
        }
        p += 46 + nameLen + extraLen + commentLen;
    }
    return entries.sort((a, b) => a.path.localeCompare(b.path));
}

function extractZipEntry(buffer, entry) {
    const p = entry.localOffset;
    if (p + 30 > buffer.length || buffer.readUInt32LE(p) !== 0x04034b50) {
        throw new Error(`ZIP 本地头损坏：${entry.path}`);
    }
    const nameLen = buffer.readUInt16LE(p + 26);
    const extraLen = buffer.readUInt16LE(p + 28);
    const start = p + 30 + nameLen + extraLen;
    const data = buffer.subarray(start, start + entry.compressedBytes);
    if (entry.method === 0) return data;
    if (entry.method === 8) return zlib.inflateRawSync(data);
    throw new Error(`不支持的 ZIP 压缩方法 ${entry.method}：${entry.path}`);
}

function walkDist(distDir, prefix = "", out = []) {
    for (const name of fs.readdirSync(distDir).sort()) {
        const absolute = path.join(distDir, name);
        const relative = prefix ? `${prefix}/${name}` : name;
        const stat = fs.statSync(absolute);
        if (stat.isDirectory()) walkDist(absolute, relative, out);
        else {
            const buffer = fs.readFileSync(absolute);
            out.push({ path: relative, bytes: buffer.length, sha256: sha256(buffer) });
        }
    }
    return out;
}

function describeEntries(entries) {
    return entries.map((e) => `${e.path}:${e.bytes}:${e.crc32}`).join("\n");
}

function collectDist(root) {
    const distDir = path.join(root, "dist");
    if (!fs.existsSync(distDir)) throw new Error("dist/ 缺失：请先执行 pnpm build");
    const files = walkDist(distDir);
    if (!files.some((file) => file.path === "index.js")) throw new Error("dist/index.js 缺失：构建产物不完整");
    return files;
}

function resolveCommit(root, explicit) {
    return explicit || process.env.RELEASE_COMMIT || process.env.GITHUB_SHA || gitValue(root, ["rev-parse", "HEAD"]);
}

function resolveTag(root, explicit) {
    if (explicit) return explicit;
    if (process.env.RELEASE_TAG) return process.env.RELEASE_TAG;
    // GITHUB_REF_NAME 在 PR 上是 "11/merge"，只有 refs/tags/* 才是发布标签。
    const ref = process.env.GITHUB_REF || "";
    if (ref.startsWith("refs/tags/")) return ref.slice("refs/tags/".length);
    if (process.env.GITHUB_REF_TYPE === "tag" && process.env.GITHUB_REF_NAME) return process.env.GITHUB_REF_NAME;
    return gitValue(root, ["describe", "--tags", "--exact-match", "HEAD"]);
}

function buildRecord(root, { tag = "", commit = "", noSidecar = false } = {}) {
    const plugin = readJson(path.join(root, "plugin.json"));
    const pkg = readJson(path.join(root, "package.json"));
    if (plugin.version !== pkg.version) {
        throw new Error(`版本不一致：package.json=${pkg.version} plugin.json=${plugin.version}`);
    }
    const zipPath = path.join(root, ZIP_REL);
    if (!fs.existsSync(zipPath)) throw new Error("package.zip 缺失：先执行 pnpm build");
    const zipBuffer = fs.readFileSync(zipPath);
    const entries = readZipEntries(zipBuffer).map(({ path: entryPath, bytes, crc32: entryCrc }) => ({ path: entryPath, bytes, crc32: entryCrc }));
    const record = {
        schema: 1,
        version: plugin.version,
        tag: resolveTag(root, tag) || null,
        commit: resolveCommit(root, commit),
        generatedAt: new Date().toISOString(),
        packageZip: { bytes: zipBuffer.length, sha256: sha256(zipBuffer), entries },
        dist: collectDist(root),
    };
    if (!record.commit) throw new Error("无法确定提交：请在 git 仓库内运行或显式传 --commit");
    const target = path.join(root, RECORD_REL);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, `${JSON.stringify(record, null, 2)}\n`, "utf8");
    // sidecar 与构建记录同源生成，避免「包已重建、校验文件还是旧的」；
    // --no-sidecar 用于只刷新 ignored provenance 记录，避免把平台差异 zip 写回 tracked sidecar。
    if (!noSidecar) {
        fs.writeFileSync(path.join(root, SIDECAR_REL), `${record.packageZip.sha256}  package.zip\n`, "utf8");
    }
    console.log(`release provenance: v${record.version} tag=${record.tag || "(无)"} commit=${record.commit.slice(0, 12)} zip=${record.packageZip.sha256.slice(0, 12)} assets=${record.dist.length} sidecar=${noSidecar ? "skipped(--no-sidecar)" : "updated"} -> ${RECORD_REL}`);
    return record;
}

function normalizeTagVersion(tag) {
    const match = String(tag || "").trim().match(/^v?(\d+\.\d+\.\d+(?:\.\d+)?)$/);
    return match ? match[1] : "";
}

function sameEntries(left, right) {
    return describeEntries(left) === describeEntries(right);
}

function verifyRelease(root, { tag = "", commit = "" } = {}) {
    const failures = [];
    const passes = [];
    const fail = (code, detail = "") => {
        failures.push({ code, detail });
        console.log(`FAIL  ${code}${detail ? ` — ${detail}` : ""}`);
    };
    const pass = (code, detail = "") => {
        passes.push({ code, detail });
        console.log(`PASS  ${code}${detail ? ` — ${detail}` : ""}`);
    };

    let plugin;
    let pkg;
    try {
        plugin = readJson(path.join(root, "plugin.json"));
        pkg = readJson(path.join(root, "package.json"));
    } catch (err) {
        fail("manifest-unreadable", String(err?.message || err));
        return { ok: false, failures, passes };
    }

    // 1) 清单版本：package.json = plugin.json = dist/plugin.json
    const distPluginPath = path.join(root, "dist", "plugin.json");
    const distPlugin = fs.existsSync(distPluginPath) ? readJson(distPluginPath) : null;
    if (plugin.version === pkg.version) pass("version-manifest", `${plugin.version}`);
    else fail("version-mismatch", `package.json=${pkg.version} plugin.json=${plugin.version}`);
    if (distPlugin) {
        if (distPlugin.version === plugin.version) pass("version-dist", `${distPlugin.version}`);
        else fail("version-mismatch", `dist/plugin.json=${distPlugin.version} plugin.json=${plugin.version}`);
    } else {
        fail("version-dist", "dist/plugin.json 缺失");
    }

    // 2) 标签与提交
    const expectedCommit = resolveCommit(root, commit);
    const effectiveTag = resolveTag(root, tag);
    if (!expectedCommit) fail("commit-unresolved", "无法确定目标提交（--commit / GITHUB_SHA / git HEAD）");
    else pass("commit-resolved", expectedCommit.slice(0, 12));

    const releaseTag = String(effectiveTag || "").trim();
    if (!releaseTag) {
        pass("tag-skip", "未提供标签（开发态）；发布任务必须显式传 --tag");
    } else {
        const tagVersion = normalizeTagVersion(releaseTag);
        if (!tagVersion) {
            fail("tag-invalid", `标签格式不是 v<版本>：${releaseTag}`);
        } else if (tagVersion !== plugin.version) {
            fail("tag-version", `tag=${releaseTag} 版本 ${tagVersion} != 清单 ${plugin.version}`);
        } else {
            pass("tag-version", `${releaseTag} = ${plugin.version}`);
        }
        const tagCommit = gitValue(root, ["rev-parse", `${releaseTag}^{commit}`]);
        if (!tagCommit) fail("tag-missing", `无法在仓库中解析标签 ${releaseTag}`);
        else if (expectedCommit && tagCommit !== expectedCommit) {
            fail("tag-commit", `tag ${releaseTag} -> ${tagCommit.slice(0, 12)} != 目标提交 ${expectedCommit.slice(0, 12)}`);
        } else {
            pass("tag-commit", tagCommit.slice(0, 12));
        }
    }

    // 3) 构建记录
    const recordPath = path.join(root, RECORD_REL);
    let record = null;
    if (!fs.existsSync(recordPath)) {
        fail("record-missing", `${RECORD_REL} 缺失：发布前必须先跑 record`);
    } else {
        try {
            record = readJson(recordPath);
            pass("record-present", RECORD_REL);
        } catch (err) {
            fail("record-invalid", String(err?.message || err));
        }
    }

    const zipPath = path.join(root, ZIP_REL);
    if (!fs.existsSync(zipPath) || fs.statSync(zipPath).size === 0) {
        fail("package-zip", "package.zip 缺失或为空");
        return { ok: failures.length === 0, failures, passes };
    }
    const zipBuffer = fs.readFileSync(zipPath);
    const zipDigest = sha256(zipBuffer);
    let zipEntries = [];
    try {
        zipEntries = readZipEntries(zipBuffer);
    } catch (err) {
        fail("zip-invalid", String(err?.message || err));
    }

    // 4) 校验文件必须与包一致
    const sidecarPath = path.join(root, SIDECAR_REL);
    if (!fs.existsSync(sidecarPath)) {
        fail("sidecar-missing", SIDECAR_REL);
    } else {
        const sidecar = fs.readFileSync(sidecarPath, "utf8").trim().split(/\s+/)[0].toLowerCase();
        if (!/^[0-9a-f]{64}$/.test(sidecar)) fail("sidecar-format", SIDECAR_REL);
        else if (sidecar !== zipDigest) fail("sidecar", `sidecar=${sidecar.slice(0, 12)} zip=${zipDigest.slice(0, 12)}`);
        else pass("sidecar", zipDigest.slice(0, 12));
    }

    // 5) 构建记录与包/清单/提交互证
    if (record) {
        if (record.schema !== 1) fail("record-schema", `schema=${record.schema}`);
        if (record.version !== plugin.version) fail("record-version", `record=${record.version} 清单=${plugin.version}`);
        else pass("record-version", record.version);

        const recordCommit = String(record.commit || "");
        if (!recordCommit) fail("record-commit", "构建记录缺少 commit");
        else if (expectedCommit && recordCommit !== expectedCommit) {
            fail("record-commit", `record=${recordCommit.slice(0, 12)} != 目标 ${expectedCommit.slice(0, 12)}`);
        } else {
            pass("record-commit", recordCommit.slice(0, 12));
        }

        if (record.tag && releaseTag && record.tag !== releaseTag) {
            fail("record-tag", `record=${record.tag} != tag=${releaseTag}`);
        } else if (record.tag) {
            pass("record-tag", record.tag);
        }

        const recordedZip = record.packageZip || {};
        if (recordedZip.bytes !== zipBuffer.length || recordedZip.sha256 !== zipDigest) {
            fail("record-package", `record=${String(recordedZip.sha256 || "").slice(0, 12)}/${recordedZip.bytes} zip=${zipDigest.slice(0, 12)}/${zipBuffer.length}`);
        } else {
            pass("record-package", zipDigest.slice(0, 12));
        }
        if (Array.isArray(recordedZip.entries) && sameEntries(recordedZip.entries, zipEntries)) {
            pass("record-zip-entries", `${zipEntries.length} files`);
        } else {
            fail("record-zip-entries", "构建记录里的包内条目与 package.zip 不一致");
        }

        let distFiles = null;
        try {
            distFiles = collectDist(root);
        } catch (err) {
            fail("dist-missing", String(err?.message || err));
        }
        if (distFiles) {
            if (Array.isArray(record.dist) && sameEntries(
                record.dist.map((e) => ({ path: e.path, bytes: e.bytes, crc32: "" })),
                distFiles.map((e) => ({ path: e.path, bytes: e.bytes, crc32: "" })),
            ) && record.dist.every((entry) => distFiles.find((f) => f.path === entry.path)?.sha256 === entry.sha256)) {
                pass("record-dist", `${distFiles.length} files`);
            } else {
                fail("record-dist", "dist/ 与构建记录不一致（旧产物或被改动）");
            }
        }
    }

    // 6) 包内条目：必需分包一个不能少，且与 dist/ 同内容（防旧包）
    let distFiles = [];
    try {
        distFiles = collectDist(root);
    } catch { /* 上面已报 */ }
    const distMap = new Map(distFiles.map((file) => [file.path, file]));
    const zipMap = new Map(zipEntries.map((entry) => [entry.path, entry]));
    const resources = Array.isArray(plugin.publish?.resources) ? plugin.publish.resources.map(String) : [];
    for (const resource of resources) {
        if (!zipMap.has(resource)) fail("zip-missing-resource", resource);
        if (!distMap.has(resource)) fail("dist-missing-resource", resource);
    }
    if (zipMap.has("plugin.json")) pass("zip-plugin-json", "plugin.json");
    else fail("zip-missing-resource", "plugin.json");

    for (const entry of zipEntries) {
        const distFile = distMap.get(entry.path);
        if (!distFile) continue;
        let content;
        try {
            content = extractZipEntry(zipBuffer, entry);
        } catch (err) {
            fail("zip-entry", String(err?.message || err));
            continue;
        }
        if (content.length !== distFile.bytes || sha256(content) !== distFile.sha256) {
            fail("zip-content", `${entry.path} 与 dist/ 内容不一致（旧包）`);
        }
    }

    // 7) 包内 plugin.json 版本必须等于清单版本
    if (zipMap.has("plugin.json")) {
        try {
            const entry = zipMap.get("plugin.json");
            const zipPlugin = JSON.parse(extractZipEntry(zipBuffer, entry).toString("utf8"));
            if (zipPlugin.version === plugin.version) pass("zip-version", zipPlugin.version);
            else fail("zip-version", `package.zip=${zipPlugin.version} 清单=${plugin.version}`);
        } catch (err) {
            fail("zip-version", String(err?.message || err));
        }
    }

    return { ok: failures.length === 0, failures, passes };
}

/* ------------------------------ selftest ------------------------------ */

function makeZip(files) {
    const locals = [];
    const centrals = [];
    let offset = 0;
    const dosTime = 0;
    const dosDate = 0x21; // 1980-01-01
    for (const file of files) {
        const name = Buffer.from(file.path, "utf8");
        const data = Buffer.isBuffer(file.data) ? file.data : Buffer.from(file.data);
        const crc = crc32(data);
        const local = Buffer.alloc(30);
        local.writeUInt32LE(0x04034b50, 0);
        local.writeUInt16LE(20, 4);
        local.writeUInt16LE(0x800, 6);
        local.writeUInt16LE(0, 8);
        local.writeUInt16LE(dosTime, 10);
        local.writeUInt16LE(dosDate, 12);
        local.writeUInt32LE(crc, 14);
        local.writeUInt32LE(data.length, 18);
        local.writeUInt32LE(data.length, 22);
        local.writeUInt16LE(name.length, 26);
        local.writeUInt16LE(0, 28);
        const central = Buffer.alloc(46);
        central.writeUInt32LE(0x02014b50, 0);
        central.writeUInt16LE(20, 4);
        central.writeUInt16LE(20, 6);
        central.writeUInt16LE(0x800, 8);
        central.writeUInt16LE(0, 10);
        central.writeUInt16LE(dosTime, 12);
        central.writeUInt16LE(dosDate, 14);
        central.writeUInt32LE(crc, 16);
        central.writeUInt32LE(data.length, 20);
        central.writeUInt32LE(data.length, 24);
        central.writeUInt16LE(name.length, 28);
        central.writeUInt32LE(offset, 42);
        locals.push(local, name, data);
        centrals.push(central, name);
        offset += local.length + name.length + data.length;
    }
    const cd = Buffer.concat(centrals);
    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(files.length, 8);
    eocd.writeUInt16LE(files.length, 10);
    eocd.writeUInt32LE(cd.length, 12);
    eocd.writeUInt32LE(offset, 16);
    return Buffer.concat([...locals, cd, eocd]);
}

const FIXTURE_DIST = {
    "index.js": "console.log('fixture index');\n",
    "index.css": ".fixture{color:red}\n",
    "chunk.js": "export const chunk = 1;\n",
    "plugin.json": `${JSON.stringify({ name: "fixture", version: "1.2.3", publish: { resources: ["index.js", "chunk.js"] } }, null, 2)}\n`,
};

function writeFixture(version = "1.2.3") {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "gh2-provenance-"));
    fs.mkdirSync(path.join(root, "dist"), { recursive: true });
    const distFiles = Object.entries(FIXTURE_DIST).filter(([name]) => !name.endsWith("plugin.json"));
    for (const [name, content] of distFiles) fs.writeFileSync(path.join(root, "dist", name), content);
    const plugin = { name: "fixture", version, publish: { resources: ["index.js", "chunk.js"] } };
    fs.writeFileSync(path.join(root, "dist", "plugin.json"), `${JSON.stringify(plugin, null, 2)}\n`);
    fs.writeFileSync(path.join(root, "plugin.json"), `${JSON.stringify(plugin, null, 2)}\n`);
    fs.writeFileSync(path.join(root, "package.json"), `${JSON.stringify({ name: "fixture", version }, null, 2)}\n`);
    const zipFiles = Object.entries(FIXTURE_DIST).map(([name, content]) => ({ path: name, data: content }));
    const zip = makeZip(zipFiles);
    fs.writeFileSync(path.join(root, ZIP_REL), zip);
    fs.writeFileSync(path.join(root, SIDECAR_REL), `${sha256(zip)}  package.zip\n`);
    const run = (args) => execFileSync("git", args, { cwd: root, stdio: "ignore" });
    run(["init", "-q"]);
    run(["add", "-A"]);
    run(["-c", "user.email=gh2@example.test", "-c", "user.name=gh2", "commit", "-q", "-m", "fixture"]);
    run(["tag", `v${version}`]);
    buildRecord(root, { tag: `v${version}`, commit: gitValue(root, ["rev-parse", "HEAD"]) });
    return root;
}

function selftest() {
    // CI 环境自带 GITHUB_SHA / GITHUB_REF_NAME；自测用的是临时仓库，必须只认临时仓库的 git 事实。
    for (const key of ["GITHUB_SHA", "GITHUB_REF", "GITHUB_REF_NAME", "GITHUB_REF_TYPE", "RELEASE_COMMIT", "RELEASE_TAG"]) delete process.env[key];
    const cases = [];
    const expect = (name, run, code) => cases.push({ name, run, code });
    const clean = (root) => fs.rmSync(root, { recursive: true, force: true });

    const baseline = writeFixture();
    expect("基线（tag/版本/提交/记录/包哈希全部一致）", () => verifyRelease(baseline, { tag: "v1.2.3" }), null);

    const touched = writeFixture();
    {
        const now = new Date();
        fs.utimesSync(path.join(touched, "dist", "index.js"), now, now);
        fs.utimesSync(path.join(touched, "package.zip"), now, now);
        expect("只改文件时间仍通过", () => verifyRelease(touched, { tag: "v1.2.3" }), null);
    }

    const wrongCommit = writeFixture();
    {
        const recordPath = path.join(wrongCommit, RECORD_REL);
        const record = readJson(recordPath);
        record.commit = "f".repeat(40);
        fs.writeFileSync(recordPath, `${JSON.stringify(record, null, 2)}\n`);
        expect("错提交被拦", () => verifyRelease(wrongCommit, { tag: "v1.2.3" }), "record-commit");
    }

    const staleZip = writeFixture();
    {
        fs.appendFileSync(path.join(staleZip, "dist", "index.js"), "// rebuilt\n");
        buildRecord(staleZip, { tag: "v1.2.3", commit: gitValue(staleZip, ["rev-parse", "HEAD"]) });
        expect("旧包（dist 已变、zip 仍旧）被拦", () => verifyRelease(staleZip, { tag: "v1.2.3" }), "zip-content");
    }

    const missingChunk = writeFixture();
    {
        const zip = readZipEntries(fs.readFileSync(path.join(missingChunk, ZIP_REL)))
            .filter((entry) => entry.path !== "chunk.js")
            .map((entry) => ({ path: entry.path, data: fs.readFileSync(path.join(missingChunk, "dist", entry.path)) }));
        const buffer = makeZip(zip);
        fs.writeFileSync(path.join(missingChunk, ZIP_REL), buffer);
        fs.writeFileSync(path.join(missingChunk, SIDECAR_REL), `${sha256(buffer)}  package.zip\n`);
        buildRecord(missingChunk, { tag: "v1.2.3", commit: gitValue(missingChunk, ["rev-parse", "HEAD"]) });
        expect("漏分包被拦", () => verifyRelease(missingChunk, { tag: "v1.2.3" }), "zip-missing-resource");
    }

    const badSidecar = writeFixture();
    {
        fs.writeFileSync(path.join(badSidecar, SIDECAR_REL), `${"0".repeat(64)}  package.zip\n`);
        expect("校验文件不匹配被拦", () => verifyRelease(badSidecar, { tag: "v1.2.3" }), "sidecar");
    }

    const badTag = writeFixture();
    {
        execFileSync("git", ["tag", "v1.2.4"], { cwd: badTag, stdio: "ignore" });
        expect("标签与清单版本不一致被拦", () => verifyRelease(badTag, { tag: "v1.2.4" }), "tag-version");
    }

    let failed = 0;
    for (const item of cases) {
        const result = item.run();
        const codes = result.failures.map((failure) => failure.code);
        const ok = item.code === null ? result.ok : !result.ok && codes.includes(item.code);
        console.log(`${ok ? "PASS" : "FAIL"}  selftest · ${item.name}${ok ? "" : `（期望 ${item.code || "全过"}，实际 ${codes.join(",") || "全过"}）`}`);
        if (!ok) failed++;
    }
    if (failed > 0) {
        console.error(`\nGH2 selftest 未通过：${failed}/${cases.length} 例`);
        process.exit(1);
    }
    console.log(`\nGH2 selftest 通过：${cases.length}/${cases.length} 例（只改时间通过；错提交/旧包/漏分包/校验文件/标签版本均拦截）`);
}

const opts = parseArgs(process.argv.slice(2));
try {
    if (opts.command === "record") buildRecord(opts.root, { tag: opts.tag, commit: opts.commit, noSidecar: opts.noSidecar });
    else if (opts.command === "verify") {
        if (opts.noSidecar) throw new Error("--no-sidecar 仅支持 record 命令");
        const result = verifyRelease(opts.root, { tag: opts.tag, commit: opts.commit });
        if (!result.ok) {
            console.error(`\nGH2 发布溯源校验未通过：${result.failures.length} 项`);
            process.exit(1);
        }
        console.log(`\nGH2 发布溯源校验通过：${result.passes.length} 项`);
    } else if (opts.command === "selftest") {
        if (opts.noSidecar) throw new Error("--no-sidecar 仅支持 record 命令");
        selftest();
    } else {
        console.error("用法: node scripts/release-provenance.mjs <record|verify|selftest> [--root <dir>] [--tag <tag>] [--commit <sha>] (record 可加 --no-sidecar)");
        process.exit(1);
    }
} catch (err) {
    console.error(`GH2 发布溯源校验失败：${err?.message || err}`);
    process.exit(1);
}
