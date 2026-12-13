#!/usr/bin/env node
/**
 * H1b U2：6806 脱敏副本准备（只读源工作区，0 启动思源、sync 全关）。
 *
 * 用法：
 *   node scripts/h1b-sim-u2.mjs [--source D:\SIYUAN] [--out <temp dir>]
 *
 * 产物：
 *   <out>/data/storage/petal/siyuan-home/**（settings / hub-runtime / rowlogs / events）
 *   <out>/data/storage/av/*.json
 *   <out>/conf/conf.json（sync 字段强制关闭）+ conf/sync-disabled.marker
 *   <out>/u2-manifest.json（源/副本 SHA-256、文件数、字节数、脱敏替换数）
 *
 * 安全：只读取源工作区，只写入系统临时目录；不连接内核、不启动 SiYuan、不触碰 6807。
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";

const args = process.argv.slice(2);
const argValue = (name, fallback) => {
    const index = args.indexOf(name);
    return index >= 0 ? args[index + 1] : fallback;
};

const source = path.resolve(argValue("--source", "D:\\SIYUAN"));
const out = path.resolve(argValue("--out", fs.mkdtempSync(path.join(os.tmpdir(), "h1b-u2-"))));
const DESENSITIZE = [
    ["孙堃", "成员甲"],
    ["白晓华", "成员乙"],
    ["徐晓敏", "成员丙"],
];

const sha = (text) => crypto.createHash("sha256").update(text).digest("hex");

function listFiles(root) {
    const out = [];
    const walk = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) walk(full);
            else out.push(full);
        }
    };
    walk(root);
    return out.sort();
}

function dirDigest(root) {
    const rows = [];
    for (const file of listFiles(root)) {
        rows.push(`${path.relative(root, file).replace(/\\/g, "/")}:${sha(fs.readFileSync(file, "utf8"))}`);
    }
    return sha(rows.join("\n"));
}

if (!fs.existsSync(source)) {
    console.error(`[h1b-u2] source not found: ${source}`);
    process.exit(2);
}
const storage = path.join(source, "data", "storage");
if (!fs.existsSync(path.join(storage, "petal", "siyuan-home"))) {
    console.error(`[h1b-u2] siyuan-home storage not found under ${source}`);
    process.exit(2);
}

const sourceBefore = dirDigest(storage);
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(path.join(out, "data", "storage"), { recursive: true });
fs.mkdirSync(path.join(out, "conf"), { recursive: true });
fs.cpSync(path.join(storage, "petal", "siyuan-home"), path.join(out, "data", "storage", "petal", "siyuan-home"), { recursive: true });
if (fs.existsSync(path.join(storage, "av"))) {
    fs.cpSync(path.join(storage, "av"), path.join(out, "data", "storage", "av"), { recursive: true });
}
let conf = { sync: { enabled: false }, mode: "desensitized-offline" };
try {
    conf = JSON.parse(fs.readFileSync(path.join(source, "conf", "conf.json"), "utf8"));
} catch { /* 源 conf 不存在时用最小副本 */ }
conf.sync = { ...(conf.sync ?? {}), enabled: false, interval: 0, provider: 0, mode: 0 };
fs.writeFileSync(path.join(out, "conf", "conf.json"), JSON.stringify(conf, null, 2));
fs.writeFileSync(path.join(out, "conf", "sync-disabled.marker"), JSON.stringify({ sync: false, network: false, at: new Date().toISOString() }, null, 2));

let replacements = 0;
const replaceInFile = (file) => {
    const raw = fs.readFileSync(file, "utf8");
    let next = raw;
    for (const [from, to] of DESENSITIZE) {
        if (!next.includes(from)) continue;
        const count = next.split(from).length - 1;
        replacements += count;
        next = next.split(from).join(to);
    }
    if (next !== raw) fs.writeFileSync(file, next);
};
for (const file of listFiles(path.join(out, "data", "storage", "petal", "siyuan-home"))) {
    if (file.endsWith(".json")) replaceInFile(file);
}
for (const file of listFiles(path.join(out, "data", "storage", "av"))) {
    if (file.endsWith(".json")) replaceInFile(file);
}

const sourceAfter = dirDigest(storage);
if (sourceBefore !== sourceAfter) {
    console.error("[h1b-u2] source changed during copy; aborting");
    process.exit(3);
}
const copyFiles = listFiles(path.join(out, "data", "storage"));
const manifest = {
    schemaVersion: 1,
    createdAt: new Date().toISOString(),
    source,
    copiedTo: out,
    syncDisabled: true,
    sourceChecksumBefore: sourceBefore,
    sourceChecksumAfter: sourceAfter,
    sourceUnchanged: sourceBefore === sourceAfter,
    fileCount: copyFiles.length,
    bytes: copyFiles.reduce((sum, file) => sum + fs.statSync(file).size, 0),
    desensitizedReplacements: replacements,
    checksums: Object.fromEntries(copyFiles.slice(0, 50).map((file) => [path.relative(out, file).replace(/\\/g, "/"), sha(fs.readFileSync(file, "utf8"))])),
};
fs.writeFileSync(path.join(out, "u2-manifest.json"), JSON.stringify(manifest, null, 2));
console.log(JSON.stringify({ out, fileCount: manifest.fileCount, bytes: manifest.bytes, replacements, sourceUnchanged: manifest.sourceUnchanged }, null, 2));
