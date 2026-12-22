#!/usr/bin/env node
// GENERATED — do not edit. Template: templates/bazaar-release-preflight.mjs; regenerate with `node scripts/suite.mjs sync-kit --emit-lock`.
/**
 * 思源社区集市（siyuan-note/bazaar）发版硬前提预检 —— 纯 Node、零依赖、断网 fail-closed。
 *
 * 规则镜像 siyuan-note/bazaar `rules/` 快照（commit e1ff6e171721ffea7ff9424f2ee60040e350ecbc）：
 *   - manifest.go：version（golang.org/x/mod/semver 合法且严格高于已上架版本）、name/author/url/readme、
 *     funding、minAppVersion/displayName/description/keywords、backends/frontends/kernels 枚举与 all 互斥、
 *     bootAppearances、disabledInPublish/settingsWindow、publish.resources/data、icon/preview 图片限制
 *   - files.go：包根必要文件 README.md / plugin.json / index.js（大小写敏感）
 *   - names.go：路径首尾空格、Windows 保留设备名
 *   - zip.go：zip 路径必须 `/`、拒绝符号链接/非常规条目
 *   - syncignore.go：拒绝 `.` 开头（`.siyuan` 目录除外）、`*.tmp`、`data/storage/*.json` 同步忽略项
 *   - stage/plugins.json：已上架 version 必须严格递增、已上架 name 不可更改
 *
 * 用法（CI 里无需参数，读 GITHUB_REF_NAME / GITHUB_REPOSITORY）：
 *   node scripts/bazaar-release-preflight.mjs
 *   node scripts/bazaar-release-preflight.mjs --root <repoDir> --tag v2026.12.35 --stage-json <stage-plugins.json>
 *
 * 退出码：0 = BAZAAR_PREFLIGHT_OK；1 = BAZAAR_PREFLIGHT_FAIL（任何一条集市规则未通过，禁止创建 Release）。
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_ROOT = path.resolve(__dirname, "..");
const STAGE_URL = "https://raw.githubusercontent.com/siyuan-note/bazaar/main/stage/plugins.json";
const MAX_ICON_BYTES = 64 * 1024;
const MAX_PREVIEW_BYTES = 512 * 1024;
const MAX_PUBLISH_RESOURCES = 4096;
const MAX_PUBLISH_DATA_FIELDS = 128;
const MAX_PUBLISH_FIELD_NAME_LEN = 128;

const ALLOWED_KEYS = new Set([
    "name", "author", "url", "version",
    "displayName", "description", "readme", "icon", "preview",
    "funding", "keywords", "minAppVersion",
    "backends", "frontends", "kernels", "bootAppearances",
    "disabledInPublish", "settingsWindow", "publish",
]);
const PLATFORM_VALUES = ["windows", "linux", "darwin", "ios", "android", "harmony", "docker", "all"];
const FRONTEND_VALUES = ["desktop", "desktop-window", "mobile", "browser-desktop", "browser-mobile", "all"];
const WINDOWS_DEVICE_NAMES = new Set([
    "CON", "PRN", "AUX", "NUL",
    "COM1", "COM2", "COM3", "COM4", "COM5", "COM6", "COM7", "COM8", "COM9",
    "LPT1", "LPT2", "LPT3", "LPT4", "LPT5", "LPT6", "LPT7", "LPT8", "LPT9",
]);
const FUNDING_KEYS = new Set(["openCollective", "patreon", "github", "custom", "links"]);
const IMAGE_MIME = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif" };

/* ---------------- CLI ---------------- */

function parseArgs(argv) {
    const out = { root: DEFAULT_ROOT, tag: process.env.GITHUB_REF_NAME || "", stageJson: process.env.XIAOLV_BAZAAR_STAGE_FILE || "" };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === "--root") out.root = path.resolve(argv[++i] || "");
        else if (a === "--tag") out.tag = String(argv[++i] || "");
        else if (a === "--stage-json") out.stageJson = String(argv[++i] || "");
        else if (a === "--help" || a === "-h") {
            console.log("用法: node scripts/bazaar-release-preflight.mjs [--root <repoDir>] [--tag v<version>] [--stage-json <stage-plugins.json>]");
            process.exit(0);
        } else {
            console.error(`未知参数: ${a}`);
            process.exit(2);
        }
    }
    return out;
}

/* ---------------- 通用小工具 ---------------- */

const isPlainObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);
const isNonEmptyTrimmedString = (v) => typeof v === "string" && v.length > 0 && v.trim() === v;

function escapeHtmlLike(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&#34;").replace(/'/g, "&#39;");
}

/** 结构相等（对象键序不敏感），用于核对 package.zip 内 plugin.json 与仓库根一致。 */
function deepEqual(a, b) {
    if (a === b) return true;
    if (typeof a !== typeof b || a === null || b === null) return false;
    if (Array.isArray(a) || Array.isArray(b)) {
        if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
        return a.every((v, i) => deepEqual(v, b[i]));
    }
    if (typeof a !== "object") return false;
    const ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (const k of ka) {
        if (!Object.prototype.hasOwnProperty.call(b, k) || !deepEqual(a[k], b[k])) return false;
    }
    return true;
}

/** golang.org/x/mod/semver parse（要求 v 前缀；接受 vMAJOR[.MINOR[.PATCH[-PRE][+BUILD]]]）。 */
function parseXmodSemver(v) {
    if (typeof v !== "string" || v.length < 2 || v[0] !== "v") return null;
    let s = v.slice(1);
    const parseIntPart = () => {
        const m = s.match(/^(0|[1-9]\d*)/);
        if (!m) return null;
        const text = m[0];
        s = s.slice(text.length);
        return text;
    };
    const major = parseIntPart();
    if (major === null) return null;
    if (s === "") return { major, minor: "0", patch: "0", pre: "", build: "" };
    if (s[0] !== ".") return null;
    s = s.slice(1);
    const minor = parseIntPart();
    if (minor === null) return null;
    if (s === "") return { major, minor, patch: "0", pre: "", build: "" };
    if (s[0] !== ".") return null;
    s = s.slice(1);
    const patch = parseIntPart();
    if (patch === null) return null;
    let pre = "";
    let build = "";
    if (s.startsWith("-")) {
        const m = s.match(/^-([0-9A-Za-z.-]+)/);
        if (!m) return null;
        pre = m[1];
        s = s.slice(m[0].length);
        if (s !== "" && !s.startsWith("+")) return null;
    }
    if (s.startsWith("+")) {
        const m = s.match(/^\+([0-9A-Za-z.-]+)/);
        if (!m) return null;
        build = m[1];
        s = s.slice(m[0].length);
    }
    if (s !== "") return null;
    const checkIds = (text, numericNoLeadingZero) => {
        const parts = text.split(".");
        if (parts.some((p) => p === "" || !/^[0-9A-Za-z-]+$/.test(p))) return false;
        if (numericNoLeadingZero && parts.some((p) => /^\d+$/.test(p) && p.length > 1 && p[0] === "0")) return false;
        return true;
    };
    if (pre && !checkIds(pre, true)) return null;
    if (build && !checkIds(build, false)) return null;
    return { major, minor, patch, pre, build };
}

/** 比较两个 x/mod semver；返回 -1/0/1；非法视为小于合法（与 semver.Compare 一致）。 */
function compareXmodSemver(a, b) {
    const pa = parseXmodSemver(a);
    const pb = parseXmodSemver(b);
    if (!pa && !pb) return 0;
    if (!pa) return -1;
    if (!pb) return 1;
    const cmpBig = (x, y) => {
        const bx = BigInt(x), by = BigInt(y);
        return bx < by ? -1 : bx > by ? 1 : 0;
    };
    for (const k of ["major", "minor", "patch"]) {
        const c = cmpBig(pa[k], pb[k]);
        if (c !== 0) return c;
    }
    if (pa.pre === pb.pre) return 0;
    if (pa.pre === "") return 1;
    if (pb.pre === "") return -1;
    const as = pa.pre.split("."), bs = pb.pre.split(".");
    const n = Math.max(as.length, bs.length);
    for (let i = 0; i < n; i++) {
        if (i >= as.length) return -1;
        if (i >= bs.length) return 1;
        const x = as[i], y = bs[i];
        const xn = /^\d+$/.test(x), yn = /^\d+$/.test(y);
        if (xn && yn) {
            const c = cmpBig(x, y);
            if (c !== 0) return c;
        } else if (xn !== yn) {
            return xn ? -1 : 1;
        } else if (x !== y) {
            return x < y ? -1 : 1;
        }
    }
    return 0;
}

/** 本频道发版版本硬规则：必须为三段 CalVer `YYYY.M.N`（bazaar 合法 semver 的子集；四段/预发布均拒）。 */
function validateReleaseVersionText(ver) {
    if (typeof ver !== "string" || ver === "") return "版本号为空";
    if (ver !== ver.trim()) return `版本号 \`${ver}\` 首尾有空白`;
    if (ver[0] === "v" || ver[0] === "V") return `版本号 \`${ver}\` 不应带 v 前缀（tag 才是 v<version>）`;
    if (!/^\d+\.\d+\.\d+$/.test(ver)) {
        return `版本号 \`${ver}\` 不是合法三段语义化版本（只认 MAJOR.MINOR.PATCH，如 2026.12.35）；四段 \`<CalVer>.1/.2\` 会被思源集市 Stage 判非法（bazaar#2728）`;
    }
    if (ver.split(".").some((seg) => seg.length > 1 && seg[0] === "0")) return `版本号 \`${ver}\` 各段不得有前导零`;
    if (!parseXmodSemver(`v${ver}`)) return `版本号 \`${ver}\` 不是合法语义化版本`;
    return "";
}

/* ---------------- ZIP 解析（中央目录 + 条目类型 + 内容解压） ---------------- */

function parseZip(buffer) {
    const issues = [];
    if (!Buffer.isBuffer(buffer) || buffer.length < 22) throw new Error("不是有效 ZIP：文件过短");
    let eocd = -1;
    const min = Math.max(0, buffer.length - 22 - 0xffff);
    for (let i = buffer.length - 22; i >= min; i--) {
        if (buffer.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("不是有效 ZIP：找不到 EOCD");
    const count = buffer.readUInt16LE(eocd + 10);
    const cdOffset = buffer.readUInt32LE(eocd + 16);
    const entries = [];
    let p = cdOffset;
    for (let i = 0; i < count; i++) {
        if (p + 46 > buffer.length || buffer.readUInt32LE(p) !== 0x02014b50) throw new Error("ZIP 中央目录损坏");
        const madeBy = buffer.readUInt16LE(p + 4);
        const flags = buffer.readUInt16LE(p + 8);
        const method = buffer.readUInt16LE(p + 10);
        const crc = buffer.readUInt32LE(p + 16);
        const compSize = buffer.readUInt32LE(p + 20);
        const size = buffer.readUInt32LE(p + 24);
        const nameLen = buffer.readUInt16LE(p + 28);
        const extraLen = buffer.readUInt16LE(p + 30);
        const commentLen = buffer.readUInt16LE(p + 32);
        const extAttr = buffer.readUInt32LE(p + 38);
        const localOffset = buffer.readUInt32LE(p + 42);
        const name = buffer.subarray(p + 46, p + 46 + nameLen).toString("utf8");
        p += 46 + nameLen + extraLen + commentLen;

        if (compSize === 0xffffffff || size === 0xffffffff || localOffset === 0xffffffff) {
            issues.push({ code: "bazaar-zip-zip64", file: `package.zip:${name}`, zh: `package.zip 含 ZIP64 条目 \`${name}\`，请用标准 zip 工具重新打包。` });
            continue;
        }
        if (flags & 0x1) {
            issues.push({ code: "bazaar-zip-encrypted", file: `package.zip:${name}`, zh: `package.zip 条目 \`${name}\` 被加密，无法跨平台解压。` });
            continue;
        }
        const host = madeBy >> 8;
        let unixMode = 0;
        if (host === 3 || host === 19) unixMode = (extAttr >>> 16) & 0xffff;
        const type = unixMode & 0o170000;
        const isDir = name.endsWith("/") || type === 0o040000;
        const isSymlink = type === 0o120000;
        const isRegular = type === 0 || type === 0o100000;
        const entry = { name, isDir, isSymlink, isRegular, method, compSize, size, crc, localOffset, data: null };

        if (name.includes("\\")) {
            issues.push({ code: "bazaar-zip-backslash", file: `package.zip:${name}`, zh: `package.zip 条目路径 \`${name}\` 使用了反斜杠 \\，ZIP 规范要求 /（bazaar rules/zip.go）。` });
        }
        if (isSymlink) {
            issues.push({ code: "bazaar-zip-symlink", file: `package.zip:${name}`, zh: `package.zip 含符号链接条目 \`${name}\`，思源客户端会拒绝安装（bazaar rules/zip.go）。` });
        } else if (!isDir && !isRegular) {
            issues.push({ code: "bazaar-zip-entry-type", file: `package.zip:${name}`, zh: `package.zip 含非常规条目 \`${name}\`（既不是普通文件也不是目录）。` });
        }

        if (!isDir && !isSymlink && isRegular) {
            try {
                if (localOffset + 30 > buffer.length || buffer.readUInt32LE(localOffset) !== 0x04034b50) throw new Error("本地文件头损坏");
                const lNameLen = buffer.readUInt16LE(localOffset + 26);
                const lExtraLen = buffer.readUInt16LE(localOffset + 28);
                const start = localOffset + 30 + lNameLen + lExtraLen;
                const raw = buffer.subarray(start, start + compSize);
                if (method === 0) entry.data = Buffer.from(raw);
                else if (method === 8) entry.data = zlib.inflateRawSync(raw);
                else {
                    issues.push({ code: "bazaar-zip-method", file: `package.zip:${name}`, zh: `package.zip 条目 \`${name}\` 使用了不支持的压缩方法 ${method}。` });
                    continue;
                }
                if (entry.data.length !== size) {
                    issues.push({ code: "bazaar-zip-size", file: `package.zip:${name}`, zh: `package.zip 条目 \`${name}\` 解压字节数 ${entry.data.length} ≠ 目录记录 ${size}。` });
                }
            } catch (err) {
                issues.push({ code: "bazaar-zip-entry-read", file: `package.zip:${name}`, zh: `package.zip 条目 \`${name}\` 无法读取：${err?.message || err}` });
            }
        }
        entries.push(entry);
    }
    return { entries, issues };
}

/** 与思源内核 / bazaar rules/root.go 一致的包根解析：单层包装目录剥离；macOS 残留/并列目录报错。 */
function resolvePackageRoot(entries) {
    const issues = [];
    const dirNames = new Set();
    const fileNames = new Set();
    for (const e of entries) {
        const clean = e.name.replace(/\/+$/, "");
        if (!clean) continue;
        const segs = clean.split("/");
        if (segs.length === 1) {
            if (e.isDir) dirNames.add(segs[0]);
            else fileNames.add(segs[0]);
        } else {
            dirNames.add(segs[0]);
        }
    }
    const topEntries = [...new Set([...dirNames, ...fileNames])];
    const topDirs = [...dirNames].filter((n) => !fileNames.has(n));
    if (topEntries.length === 1 && topDirs.length === 1) {
        return { prefix: `${topDirs[0]}/`, issues };
    }
    const residue = topEntries.filter((n) => n === ".DS_Store" || n === "__MACOSX");
    const nonResidueDirs = topDirs.filter((n) => n !== "__MACOSX");
    const nonResidueFiles = [...fileNames].filter((n) => n !== ".DS_Store");
    if (residue.length > 0 && nonResidueDirs.length === 1 && nonResidueFiles.length === 0) {
        issues.push({
            code: "bazaar-root-macos-residue",
            file: "package.zip",
            zh: `package.zip 解压根有 macOS 压缩残留（${residue.join("、")}）和唯一子目录 \`${nonResidueDirs[0]}\`，内核不会剥离包装目录，请删除残留后重新打包。`,
        });
        return { prefix: "", issues };
    }
    if (nonResidueDirs.length > 1 && fileNames.size === 0) {
        issues.push({
            code: "bazaar-root-ambiguous",
            file: "package.zip",
            zh: `package.zip 解压根有 ${nonResidueDirs.length} 个并列目录且无文件，无法确定包根；请把 README.md/plugin.json 放在 zip 根或只保留一层包装目录。`,
        });
    }
    return { prefix: "", issues };
}

function buildPackageView(entries, prefix) {
    const files = new Map();
    const dirs = new Set();
    for (const e of entries) {
        if (!e.name.startsWith(prefix)) continue;
        const rel = e.name.slice(prefix.length).replace(/\/+$/, "");
        if (!rel) continue;
        if (e.isDir) { dirs.add(rel); continue; }
        if (!e.isRegular || e.isSymlink || e.data === null) continue;
        files.set(rel, e.data);
    }
    // 隐式父目录
    for (const rel of files.keys()) {
        const parts = rel.split("/");
        for (let i = 1; i < parts.length; i++) dirs.add(parts.slice(0, i).join("/"));
    }
    return { files, dirs };
}

/* ---------------- 规则：manifest / 路径 / 同步忽略 / 图片 ---------------- */

function push(issues, code, file, zh) { issues.push({ code, file, zh }); }

function validateName(name, oldName, occupiedNames, issues) {
    if (typeof name !== "string") { push(issues, "bazaar-manifest-name", "plugin.json", "清单字段 `name` 必须是字符串。"); return; }
    if (name === "") { push(issues, "bazaar-manifest-name", "plugin.json", "清单字段 `name` 不能为空。"); return; }
    if (name.trim() === "") { push(issues, "bazaar-manifest-name", "plugin.json", "清单字段 `name` 只含空白字符。"); return; }
    if (oldName) {
        if (name !== oldName) push(issues, "bazaar-name-changed", "plugin.json", `已上架集市包的 name 不可更改：当前 \`${name}\`，集市已登记 \`${oldName}\`。`);
        return;
    }
    if (occupiedNames && occupiedNames.has(name.toLowerCase())) {
        push(issues, "bazaar-name-occupied", "plugin.json", `name \`${name}\` 已被其他集市包占用（跨类型也不可重名，大小写不敏感）。`);
    }
    if (Buffer.byteLength(name, "utf8") > 64) push(issues, "bazaar-name-length", "plugin.json", `name \`${name}\` 超过 64 字节上限。`);
    if (name.startsWith(".")) push(issues, "bazaar-name-format", "plugin.json", `name \`${name}\` 不得以句点开头。`);
    if (name.startsWith(" ") || name.endsWith(" ")) push(issues, "bazaar-name-format", "plugin.json", `name \`${name}\` 不得以空格开头或结尾。`);
    if (name.endsWith(".")) push(issues, "bazaar-name-format", "plugin.json", `name \`${name}\` 不得以句点结尾。`);
    if ([...name].some((ch) => ch.codePointAt(0) < 0x20 || ch.codePointAt(0) > 0x7e)) push(issues, "bazaar-name-ascii", "plugin.json", `name \`${name}\` 只能包含可打印 ASCII 字符。`);
    if (/[<>:"/\\|?*]/.test(name)) push(issues, "bazaar-name-chars", "plugin.json", `name \`${name}\` 含路径保留字符（< > : " / \\ | ? *）。`);
    if (WINDOWS_DEVICE_NAMES.has(name.toUpperCase())) push(issues, "bazaar-name-device", "plugin.json", `name \`${name}\` 是 Windows 保留设备名。`);
    if (escapeHtmlLike(name) !== name) push(issues, "bazaar-name-html", "plugin.json", `name \`${name}\` 含 HTML 特殊字符（& < > ' "）。`);
}

function isValidHttpUrl(value) {
    try {
        const u = new URL(value);
        return (u.protocol === "https:" || u.protocol === "http:") && u.host !== "";
    } catch { return false; }
}

function unsafeFundingUri(s) {
    s = String(s).trim();
    if (!s) return false;
    const lower = s.toLowerCase();
    if (lower.startsWith("https://") || lower.startsWith("http://") || lower.startsWith("mailto:")) return false;
    const i = lower.indexOf(":");
    if (i <= 0) return false;
    const scheme = lower.slice(0, i);
    if (!/^[a-z][a-z0-9+.-]*$/.test(scheme)) return false;
    if (["javascript", "data", "file", "vbscript", "blob"].includes(scheme)) return true;
    return lower.slice(i).startsWith("://");
}

function validateFunding(funding, issues) {
    if (funding === undefined || funding === null) return;
    if (!isPlainObject(funding)) { push(issues, "bazaar-funding", "plugin.json", "funding 必须是对象。"); return; }
    for (const k of Object.keys(funding)) {
        if (!FUNDING_KEYS.has(k)) push(issues, "bazaar-funding-key", "plugin.json", `funding 出现预期外的字段 \`${k}\`（仅允许 openCollective/patreon/github/custom/links）。`);
    }
    for (const key of ["openCollective", "patreon", "github"]) {
        const v = funding[key];
        if (v === undefined || v === null) continue;
        if (typeof v !== "string") { push(issues, "bazaar-funding", "plugin.json", `funding.${key} 必须是字符串。`); continue; }
        if (v === "") continue;
        if (v.startsWith("https://") || v.startsWith("http://")) continue;
        if (v.includes("://") || v.includes(":")) push(issues, "bazaar-funding", "plugin.json", `funding.${key} 值 \`${v}\` 不受支持（只允许平台短名或 http(s) 完整链接）。`);
    }
    if (funding.links !== undefined && funding.links !== null) {
        if (!Array.isArray(funding.links)) push(issues, "bazaar-funding-links", "plugin.json", "funding.links 必须是对象数组。");
        else funding.links.forEach((link, i) => {
            if (!isPlainObject(link)) { push(issues, "bazaar-funding-links", "plugin.json", `funding.links[${i}] 必须是对象。`); return; }
            for (const k of Object.keys(link)) if (k !== "label" && k !== "url") push(issues, "bazaar-funding-links", "plugin.json", `funding.links[${i}] 出现预期外字段 \`${k}\`。`);
            if (!isNonEmptyTrimmedString(link.label)) push(issues, "bazaar-funding-links", "plugin.json", `funding.links[${i}].label 必须是无首尾空白的非空字符串。`);
            if (!isNonEmptyTrimmedString(link.url) || !isValidHttpUrl(link.url)) push(issues, "bazaar-funding-links", "plugin.json", `funding.links[${i}].url 必须是无首尾空白的 http(s) 链接。`);
            else if (link.url.includes("https://ld246.com/sponsor")) push(issues, "bazaar-funding-placeholder", "plugin.json", `funding.links[${i}].url 仍含模板占位链接 https://ld246.com/sponsor。`);
        });
    }
    if (funding.custom !== undefined && funding.custom !== null) {
        if (!Array.isArray(funding.custom)) { push(issues, "bazaar-funding-custom", "plugin.json", "funding.custom 必须是字符串数组。"); return; }
        funding.custom.forEach((item, i) => {
            if (typeof item !== "string") { push(issues, "bazaar-funding-custom", "plugin.json", `funding.custom[${i}] 必须是字符串。`); return; }
            if (item === "") return;
            if (unsafeFundingUri(item)) push(issues, "bazaar-funding-custom", "plugin.json", `funding.custom[${i}] 值 \`${item}\` 含不安全或不受支持的 URI 协议。`);
            if (item.includes("https://ld246.com/sponsor")) push(issues, "bazaar-funding-placeholder", "plugin.json", `funding.custom[${i}] 仍含模板占位链接 https://ld246.com/sponsor。`);
        });
    }
}

function isPublishRelativePath(name) {
    if (!name || /[\\:%]/.test(name) || name.includes("\0")) return false;
    for (const part of name.split("/")) {
        if (part === "" || part === "." || part === ".." || part.trim() !== part || part.endsWith(".")) return false;
    }
    return true;
}

function viewStat(view, rel) {
    const clean = rel.replace(/^\/+|\/+$/g, "");
    if (view.files.has(clean)) return "file";
    if (view.dirs.has(clean)) return "dir";
    return null;
}

function validatePublish(publish, view, issues) {
    if (publish === undefined || publish === null) return;
    if (!isPlainObject(publish)) { push(issues, "bazaar-publish", "plugin.json", "publish 必须是对象。"); return; }
    for (const k of Object.keys(publish)) if (k !== "resources" && k !== "data") push(issues, "bazaar-publish-key", "plugin.json", `publish 出现预期外字段 \`${k}\`（仅允许 resources/data）。`);
    const resources = publish.resources;
    if (resources !== undefined && resources !== null) {
        if (!Array.isArray(resources)) push(issues, "bazaar-publish-resources", "plugin.json", "publish.resources 必须是字符串数组。");
        else {
            if (resources.length > MAX_PUBLISH_RESOURCES) push(issues, "bazaar-publish-resources", "plugin.json", `publish.resources 超过上限 ${MAX_PUBLISH_RESOURCES} 项。`);
            resources.forEach((item, i) => {
                if (typeof item !== "string") { push(issues, "bazaar-publish-resources", "plugin.json", `publish.resources[${i}] 必须是字符串。`); return; }
                if (item.trim() === "") { push(issues, "bazaar-publish-resources", "plugin.json", `publish.resources[${i}] 为空或仅含空白。`); return; }
                const isDirDecl = item.endsWith("/");
                const rel = isDirDecl ? item.slice(0, -1) : item;
                if (!isPublishRelativePath(rel)) { push(issues, "bazaar-publish-resources", "plugin.json", `publish.resources[${i}] 路径 \`${item}\` 不合法（相对包根、/ 分隔、禁止 .. 反斜杠 冒号 % 首尾空格）。`); return; }
                if (rel.toLowerCase() === "plugin.json" || rel.toLowerCase() === "kernel.js") { push(issues, "bazaar-publish-forbidden", "plugin.json", `publish.resources[${i}] 声明了 \`${item}\`，但 plugin.json 与 kernel.js 不对外发布，请删除。`); return; }
                if (view) {
                    const st = viewStat(view, rel);
                    if (!st) { push(issues, "bazaar-publish-missing", "plugin.json", `publish.resources[${i}] 声明的 ${isDirDecl ? "目录" : "文件"} \`${item}\` 在 package.zip 包根中不存在（大小写敏感）。`); return; }
                    if (isDirDecl && st !== "dir") push(issues, "bazaar-publish-type", "plugin.json", `publish.resources[${i}] \`${item}\` 以 / 结尾声明目录，但包内是文件。`);
                    if (!isDirDecl && st !== "file") push(issues, "bazaar-publish-type", "plugin.json", `publish.resources[${i}] \`${item}\` 声明为文件，但包内是目录（递归公开请写 \`${item}/\`）。`);
                }
            });
        }
    }
    const data = publish.data;
    if (data !== undefined && data !== null) {
        if (!Array.isArray(data)) push(issues, "bazaar-publish-data", "plugin.json", "publish.data 必须是字符串数组。");
        else {
            if (data.length > MAX_PUBLISH_DATA_FIELDS) push(issues, "bazaar-publish-data", "plugin.json", `publish.data 超过上限 ${MAX_PUBLISH_DATA_FIELDS} 项。`);
            data.forEach((item, i) => {
                if (typeof item !== "string") { push(issues, "bazaar-publish-data", "plugin.json", `publish.data[${i}] 必须是字符串。`); return; }
                if (item.trim() === "") { push(issues, "bazaar-publish-data", "plugin.json", `publish.data[${i}] 为空或仅含空白。`); return; }
                if (item.length > MAX_PUBLISH_FIELD_NAME_LEN || !/^[A-Za-z0-9_-]+$/.test(item)) push(issues, "bazaar-publish-data", "plugin.json", `publish.data[${i}] 值 \`${item}\` 不合法（仅 ASCII 字母数字 _ -，1–${MAX_PUBLISH_FIELD_NAME_LEN} 字符）。`);
            });
        }
    }
}

function checkArrayField(manifest, key, allowedValues, issues) {
    const raw = manifest[key];
    if (raw === undefined) return;
    if (!Array.isArray(raw)) { push(issues, "bazaar-manifest-type", "plugin.json", `清单字段 \`${key}\` 必须是字符串数组。`); return; }
    let hasAll = false;
    raw.forEach((item, i) => {
        if (typeof item !== "string") { push(issues, "bazaar-manifest-type", "plugin.json", `\`${key}[${i}]\` 必须是字符串。`); return; }
        if (item.trim() === "") { push(issues, "bazaar-manifest-enum", "plugin.json", `\`${key}[${i}]\` 为空或仅含空白${allowedValues ? `，可选值：${allowedValues.join("、")}` : ""}。`); return; }
        if (allowedValues) {
            if (!allowedValues.includes(item)) push(issues, "bazaar-manifest-enum", "plugin.json", `\`${key}[${i}]\` 值 \`${item}\` 不在允许枚举内（${allowedValues.join("、")}）。`);
            if (item === "all") hasAll = true;
        }
    });
    if (allowedValues && hasAll && raw.length > 1) push(issues, "bazaar-manifest-enum", "plugin.json", `清单字段 \`${key}\` 含 "all" 时不得再混入其他值。`);
}

function detectImageMime(data) {
    if (!Buffer.isBuffer(data)) return "";
    if (data.length >= 8 && data.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
    if (data.length >= 3 && data[0] === 0xff && data[1] === 0xd8 && data[2] === 0xff) return "image/jpeg";
    if (data.length >= 12 && data.subarray(0, 4).toString("ascii") === "RIFF" && data.subarray(8, 12).toString("ascii") === "WEBP") return "image/webp";
    if (data.length >= 16 && data.subarray(4, 8).toString("ascii") === "ftyp") {
        let boxSize = data.readUInt32BE(0);
        if (boxSize === 0) boxSize = data.length;
        if (boxSize >= 16 && data.length >= boxSize) {
            const brand = (b) => b === "avif" || b === "avis";
            if (brand(data.subarray(8, 12).toString("ascii"))) return "image/avif";
            for (let off = 16; off + 4 <= boxSize; off += 4) if (brand(data.subarray(off, off + 4).toString("ascii"))) return "image/avif";
        }
    }
    return "";
}

function validateImageField(manifest, field, legacyName, maxBytes, view, issues) {
    let fileName;
    const declared = Object.prototype.hasOwnProperty.call(manifest, field);
    if (declared) {
        const raw = manifest[field];
        if (typeof raw !== "string") { push(issues, "bazaar-image", "plugin.json", `清单字段 \`${field}\` 必须是字符串文件名（如 ${legacyName}）。`); return; }
        fileName = raw;
        if (fileName === "" || fileName.trim() !== fileName) { push(issues, "bazaar-image", "plugin.json", `清单字段 \`${field}\` 必须是无首尾空白的非空文件名。`); return; }
        if (path.isAbsolute(fileName) || fileName === "." || fileName === ".." || /[/\\]/.test(fileName)) {
            push(issues, "bazaar-image", "plugin.json", `清单字段 \`${field}\` 值 \`${fileName}\` 不是包根文件名（图片必须在 package.zip 包根，不能用目录或绝对路径）。`);
            return;
        }
    } else if (view && view.files.has(legacyName)) {
        fileName = legacyName;
    } else {
        return;
    }
    if (view) {
        if (!view.files.has(fileName)) {
            if (view.dirs.has(fileName)) push(issues, "bazaar-image", "plugin.json", `清单字段 \`${field}\` 声明的 \`${fileName}\` 在包内是目录，必须是普通图片文件。`);
            else push(issues, "bazaar-image", "plugin.json", `清单字段 \`${field}\` 声明了图片 \`${fileName}\`，但 package.zip 包根找不到该文件（大小写敏感）。`);
            return;
        }
        const data = view.files.get(fileName);
        const ext = path.extname(fileName).toLowerCase();
        const expectedMime = IMAGE_MIME[ext];
        if (!expectedMime) { push(issues, "bazaar-image", "plugin.json", `图片 \`${fileName}\` 扩展名不受支持（仅 PNG/JPEG/WebP/AVIF，不支持 SVG）。`); return; }
        if (data.length > maxBytes) { push(issues, "bazaar-image", "plugin.json", `图片 \`${fileName}\` 大小 ${(data.length / 1024).toFixed(1)}KB 超过上限 ${(maxBytes / 1024).toFixed(0)}KB。`); return; }
        const actual = detectImageMime(data);
        if (actual !== expectedMime) { push(issues, "bazaar-image", "plugin.json", `图片 \`${fileName}\` 扩展名对应 ${expectedMime}，但文件内容格式为 ${actual || "未知"}。`); }
    }
}

function validateManifest(manifest, opts) {
    const { owner, repo, view, oldName, occupiedNames, targetVersion, issues } = opts;
    if (!isPlainObject(manifest)) { push(issues, "bazaar-manifest", "plugin.json", "plugin.json 必须是 JSON 对象。"); return; }

    for (const k of Object.keys(manifest)) if (!ALLOWED_KEYS.has(k)) push(issues, "bazaar-manifest-unknown-key", "plugin.json", `plugin.json 出现预期外的字段 \`${k}\`（集市不允许未知字段）。`);

    validateName(manifest.name, oldName, occupiedNames, issues);

    if (manifest.author === undefined) push(issues, "bazaar-manifest-author", "plugin.json", "清单缺少必填字段 `author`。");
    else if (typeof manifest.author !== "string") push(issues, "bazaar-manifest-author", "plugin.json", "清单字段 `author` 必须是字符串。");
    else if (manifest.author.trim() === "") push(issues, "bazaar-manifest-author", "plugin.json", "清单字段 `author` 不能为空或仅含空白字符。");

    const wantUrl = `https://github.com/${owner}/${repo}`;
    if (manifest.url === undefined) push(issues, "bazaar-manifest-url", "plugin.json", `清单缺少必填字段 \`url\`，应为 \`${wantUrl}\`。`);
    else if (typeof manifest.url !== "string") push(issues, "bazaar-manifest-url", "plugin.json", `清单字段 \`url\` 必须是字符串，应为 \`${wantUrl}\`。`);
    else if (manifest.url.toLowerCase() !== wantUrl.toLowerCase()) push(issues, "bazaar-manifest-url", "plugin.json", `清单字段 \`url\` 当前为 \`${manifest.url}\`，应为 \`${wantUrl}\`。`);

    if (manifest.version === undefined) push(issues, "bazaar-manifest-version", "plugin.json", "清单缺少必填字段 `version`。");
    else if (typeof manifest.version !== "string") push(issues, "bazaar-manifest-version", "plugin.json", "清单字段 `version` 必须是字符串。");
    else {
        const verErr = validateReleaseVersionText(manifest.version);
        if (verErr) push(issues, "bazaar-version-invalid", "plugin.json", `清单 version ${verErr}`);
        if (targetVersion && manifest.version !== targetVersion) push(issues, "bazaar-version-mismatch", "plugin.json", `清单 version \`${manifest.version}\` 与 tag 目标版本 \`${targetVersion}\` 不一致。`);
    }

    if (manifest.readme === undefined) push(issues, "bazaar-manifest-readme", "plugin.json", "清单缺少必填字段 `readme`（对象，至少含 default）。");
    else if (!isPlainObject(manifest.readme) || Object.keys(manifest.readme).length === 0) push(issues, "bazaar-manifest-readme", "plugin.json", "清单字段 `readme` 必须是非空对象（locale → 文件路径）。");
    else {
        if (!Object.prototype.hasOwnProperty.call(manifest.readme, "default")) push(issues, "bazaar-manifest-readme", "plugin.json", "清单字段 `readme` 缺少必填键 `default`。");
        for (const [locale, val] of Object.entries(manifest.readme)) {
            if (typeof val !== "string") { push(issues, "bazaar-manifest-readme", "plugin.json", `readme.${locale} 必须是字符串文件名。`); continue; }
            if (val.trim() === "") { push(issues, "bazaar-manifest-readme", "plugin.json", `readme.${locale} 为空或仅含空白。`); continue; }
            if (val.startsWith("/") || val.includes("\\") || val.includes("..")) { push(issues, "bazaar-manifest-readme", "plugin.json", `readme.${locale} 路径 \`${val}\` 不合法（须相对包根、/ 分隔、不得以 / 开头、不得含 .. 或反斜杠）。`); continue; }
            if (view && !view.files.has(val)) push(issues, "bazaar-manifest-readme", "plugin.json", `readme.${locale} 声明的文件 \`${val}\` 在 package.zip 包根中不存在（路径大小写敏感）。`);
        }
    }

    validateFunding(manifest.funding, issues);

    if (manifest.minAppVersion !== undefined) {
        const s = manifest.minAppVersion;
        if (typeof s !== "string") push(issues, "bazaar-manifest-minapp", "plugin.json", "minAppVersion 必须是字符串，如 3.8.4。");
        else if (s.trim() === "" || s.trim() !== s) push(issues, "bazaar-manifest-minapp", "plugin.json", "minAppVersion 为空或首尾有空白。");
        else if (s[0] === "v" || s[0] === "V") push(issues, "bazaar-manifest-minapp", "plugin.json", `minAppVersion \`${s}\` 不应带 v 前缀。`);
        else if (!parseXmodSemver(`v${s}`)) push(issues, "bazaar-manifest-minapp", "plugin.json", `minAppVersion \`${s}\` 不是合法语义化版本。`);
    }
    for (const key of ["displayName", "description"]) {
        if (manifest[key] === undefined) continue;
        if (!isPlainObject(manifest[key])) { push(issues, "bazaar-manifest-type", "plugin.json", `清单字段 \`${key}\` 必须是对象（locale → 字符串）。`); continue; }
        for (const [locale, v] of Object.entries(manifest[key])) if (typeof v !== "string") push(issues, "bazaar-manifest-type", "plugin.json", `\`${key}.${locale}\` 必须是字符串。`);
    }
    checkArrayField(manifest, "keywords", null, issues);
    checkArrayField(manifest, "backends", PLATFORM_VALUES, issues);
    checkArrayField(manifest, "frontends", FRONTEND_VALUES, issues);
    checkArrayField(manifest, "kernels", PLATFORM_VALUES, issues);

    if (manifest.bootAppearances !== undefined) {
        const arr = manifest.bootAppearances;
        if (!Array.isArray(arr)) push(issues, "bazaar-manifest-boot", "plugin.json", "bootAppearances 必须是字符串数组。");
        else {
            const seen = new Set();
            arr.forEach((id, i) => {
                if (typeof id !== "string") { push(issues, "bazaar-manifest-boot", "plugin.json", `bootAppearances[${i}] 必须是字符串。`); return; }
                if (id.trim() === "") { push(issues, "bazaar-manifest-boot", "plugin.json", `bootAppearances[${i}] 为空或仅含空白。`); return; }
                if (id.length > 64 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) { push(issues, "bazaar-manifest-boot", "plugin.json", `bootAppearances[${i}] 值 \`${id}\` 无效（小写字母数字连字符，≤64，连字符不连续/不在首尾）。`); return; }
                if (seen.has(id)) push(issues, "bazaar-manifest-boot", "plugin.json", `bootAppearances 重复声明 \`${id}\`。`);
                seen.add(id);
            });
        }
    }
    for (const key of ["disabledInPublish", "settingsWindow"]) {
        if (manifest[key] !== undefined && typeof manifest[key] !== "boolean") push(issues, "bazaar-manifest-type", "plugin.json", `清单字段 \`${key}\` 必须是布尔值 true/false。`);
    }

    validatePublish(manifest.publish, view, issues);
    validateImageField(manifest, "icon", "icon.png", MAX_ICON_BYTES, view, issues);
    validateImageField(manifest, "preview", "preview.png", MAX_PREVIEW_BYTES, view, issues);
}

/* ---------------- 规则：包内路径名 / 同步忽略项 / 必需文件 ---------------- */

function isReservedWindowsDeviceName(name) {
    const base = name.split(".")[0].toUpperCase();
    return WINDOWS_DEVICE_NAMES.has(base);
}

function validatePackagePaths(view, issues) {
    const all = [...view.files.keys(), ...view.dirs];
    for (const rel of all) {
        for (const seg of rel.split("/")) {
            if (seg.startsWith(" ") || seg.endsWith(" ")) push(issues, "bazaar-path-space", `package.zip:${rel}`, `包内路径 \`${rel}\` 的名称 \`${seg}\` 以空格开头或结尾（Windows 不支持）。`);
            if (isReservedWindowsDeviceName(seg)) push(issues, "bazaar-path-device", `package.zip:${rel}`, `包内路径 \`${rel}\` 的名称 \`${seg}\` 是 Windows 保留设备名。`);
        }
    }
}

function validateSyncIgnored(view, packageName, issues) {
    const dotEntries = new Set();
    const tmpFiles = [];
    const legacy = [];
    const legacyNames = ["local.json", "recent-doc.json", "ref-used.json"];
    const installRel = `/plugins/${packageName || ""}`;
    const allDirs = [...view.dirs];
    const allFiles = [...view.files.keys()];
    for (const d of allDirs) {
        const segs = d.split("/");
        for (let i = 0; i < segs.length; i++) {
            if (segs[i].startsWith(".") && segs[i] !== ".siyuan") {
                dotEntries.add(segs.slice(0, i + 1).join("/"));
                break;
            }
        }
    }
    for (const rel of allFiles) {
        const segs = rel.split("/");
        const name = segs[segs.length - 1];
        for (let i = 0; i < segs.length - 1; i++) {
            if (segs[i].startsWith(".") && segs[i] !== ".siyuan") { dotEntries.add(segs.slice(0, i + 1).join("/")); break; }
        }
        if (segs[0].startsWith(".") || name.startsWith(".")) dotEntries.add(rel);
        if (name.endsWith(".tmp")) tmpFiles.push(rel);
        const full = path.posix.join(installRel, rel);
        if (legacyNames.some((n) => full.endsWith(`data/storage/${n}`))) legacy.push(rel);
    }
    const ex = (arr) => arr.slice(0, 5).join("、");
    if (dotEntries.size) push(issues, "bazaar-sync-dot-entry", "package.zip", `package.zip 有 ${dotEntries.size} 个以 . 开头的条目（${ex([...dotEntries])}），思源数据同步会忽略它们（.siyuan 目录除外），请从 package.zip 删除开发残留。`);
    if (tmpFiles.length) push(issues, "bazaar-sync-tmp", "package.zip", `package.zip 有 ${tmpFiles.length} 个 .tmp 文件（${ex(tmpFiles)}），数据同步会忽略它们，请删除。`);
    if (legacy.length) push(issues, "bazaar-sync-storage", "package.zip", `package.zip 有 ${legacy.length} 个路径以 data/storage/{local,recent-doc,ref-used}.json 结尾（${ex(legacy)}），会被同步忽略。`);
}

function validateRequiredFiles(view, issues) {
    for (const f of ["README.md", "plugin.json", "index.js"]) {
        if (view.dirs.has(f) && !view.files.has(f)) push(issues, "bazaar-required-file-dir", `package.zip:${f}`, `包根 \`${f}\` 是目录，集市要求是普通文件。`);
        else if (!view.files.has(f)) push(issues, "bazaar-required-file", `package.zip:${f}`, `package.zip 包根缺少必要文件 \`${f}\`（文件名大小写必须完全一致）。`);
    }
}

/* ---------------- Stage / 已上架版本 ---------------- */

async function loadStage(stageJson) {
    if (stageJson) {
        const p = path.resolve(stageJson);
        if (!fs.existsSync(p)) throw new Error(`stage 快照不存在：${p}`);
        const text = fs.readFileSync(p, "utf8").replace(/^\uFEFF/, "");
        return JSON.parse(text);
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
        const resp = await fetch(STAGE_URL, { signal: controller.signal, headers: { "User-Agent": "xiaolv-release-preflight/1.0" } });
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        return await resp.json();
    } finally {
        clearTimeout(timer);
    }
}

function findStageEntry(stageData, slug) {
    const target = slug.toLowerCase();
    for (const row of Array.isArray(stageData?.repos) ? stageData.repos : []) {
        if (!isPlainObject(row)) continue;
        const pkg = isPlainObject(row.package) ? row.package : {};
        const candidates = [];
        if (typeof pkg.url === "string") candidates.push(pkg.url);
        if (typeof row.url === "string") candidates.push(`https://github.com/${row.url.split("@")[0]}`);
        for (const url of candidates) {
            const m = String(url).trim().match(/github\.com[/:]([^/]+)\/([^/#@]+?)(?:\.git)?\/?$/);
            if (!m) continue;
            const foundSlug = `${m[1]}/${m[2]}`;
            if (foundSlug.toLowerCase() === target) {
                return { listed: true, slug: foundSlug, oldName: String(pkg.name || ""), oldVersion: String(pkg.version || "") };
            }
        }
    }
    return { listed: false, slug, oldName: "", oldVersion: "" };
}

/* ---------------- 主流程 ---------------- */

async function main() {
    const args = parseArgs(process.argv.slice(2));
    const root = args.root;
    const issues = [];
    const fail = () => {
        console.error(`\n✗ BAZAAR_PREFLIGHT_FAIL：${issues.length} 项思源集市规则问题（发版硬前提未通过，禁止创建 Release）\n`);
        for (const it of issues) console.error(`  - [${it.code}] ${it.file}: ${it.zh}`);
        process.exit(1);
    };

    // 1) tag / version
    const tag = String(args.tag || "").trim();
    if (!tag) { push(issues, "bazaar-tag-missing", "git tag", "未提供 tag（GITHUB_REF_NAME/--tag），无法核对发版版本。"); fail(); }
    if (!/^v/.test(tag)) { push(issues, "bazaar-tag-invalid", "git tag", `Release tag \`${tag}\` 必须为 v<version> 形式。`); fail(); }
    const version = tag.slice(1);
    const verErr = validateReleaseVersionText(version);
    if (verErr) push(issues, "bazaar-version-invalid", "git tag", `tag \`${tag}\`：${verErr}`);

    // 2) 仓库根文件
    const pluginJsonPath = path.join(root, "plugin.json");
    const packageJsonPath = path.join(root, "package.json");
    let pluginJson = null;
    let packageJson = null;
    try {
        pluginJson = JSON.parse(fs.readFileSync(pluginJsonPath, "utf8").replace(/^\uFEFF/, ""));
    } catch (err) {
        push(issues, "bazaar-root-manifest", "plugin.json", `无法读取仓库根 plugin.json：${err?.message || err}`);
    }
    try {
        packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf8").replace(/^\uFEFF/, ""));
    } catch (err) {
        push(issues, "bazaar-root-package", "package.json", `无法读取仓库根 package.json：${err?.message || err}`);
    }
    if (packageJson && String(packageJson.version || "") !== version) {
        push(issues, "bazaar-package-version", "package.json", `package.json version \`${packageJson.version}\` 与 tag 版本 \`${version}\` 不一致。`);
    }

    // 3) 从 plugin.json.url 解析 owner/repo，并与 GITHUB_REPOSITORY 核对
    let slug = "";
    if (pluginJson && typeof pluginJson.url === "string") {
        const m = pluginJson.url.trim().match(/^https:\/\/github\.com\/([^/]+)\/([^/]+)$/i);
        if (m) slug = `${m[1]}/${m[2]}`;
    }
    const ghRepo = String(process.env.GITHUB_REPOSITORY || "").trim();
    if (ghRepo && slug && ghRepo.toLowerCase() !== slug.toLowerCase()) {
        push(issues, "bazaar-repo-mismatch", "plugin.json", `plugin.json url 的仓库 \`${slug}\` 与本次 CI 仓库 \`${ghRepo}\` 不一致。`);
    }
    if (!slug) {
        if (ghRepo) slug = ghRepo;
        else push(issues, "bazaar-repo-unknown", "plugin.json", "无法从 plugin.json.url / GITHUB_REPOSITORY 解析 owner/repo。");
    }
    const [owner, repoName] = slug.split("/");

    // 4) stage：已上架版本/名称
    let stageEntry = { listed: false, oldName: "", oldVersion: "" };
    let occupiedNames = null;
    try {
        const stageData = await loadStage(args.stageJson);
        if (!isPlainObject(stageData) || !Array.isArray(stageData.repos)) throw new Error("stage 数据缺少 repos 数组");
        stageEntry = findStageEntry(stageData, slug);
        occupiedNames = new Set();
        for (const row of stageData.repos) {
            const nm = row?.package?.name;
            if (typeof nm === "string" && nm) occupiedNames.add(nm.toLowerCase());
        }
    } catch (err) {
        push(issues, "bazaar-stage-unavailable", "stage/plugins.json", `读取思源集市 stage 失败（fail-closed，无法核对已上架版本）：${err?.message || err}`);
    }

    if (stageEntry.listed && stageEntry.oldVersion) {
        const oldCanon = `v${stageEntry.oldVersion}`;
        if (parseXmodSemver(oldCanon)) {
            if (parseXmodSemver(`v${version}`) && compareXmodSemver(`v${version}`, oldCanon) <= 0) {
                push(issues, "bazaar-version-not-greater", "plugin.json", `本次版本 \`${version}\` 不高于集市已上架版本 \`${stageEntry.oldVersion}\`；更新包必须严格提高语义化版本。`);
            }
        }
    }

    // 5) package.zip：结构与规则
    const zipPath = path.join(root, "package.zip");
    let view = null;
    let zipManifest = null;
    if (!fs.existsSync(zipPath) || fs.statSync(zipPath).size === 0) {
        push(issues, "bazaar-package-missing", "package.zip", "缺少已构建的 package.zip（先执行 pnpm build 后再跑发版门禁）。");
    } else {
        let parsed = null;
        try {
            parsed = parseZip(fs.readFileSync(zipPath));
            issues.push(...parsed.issues);
        } catch (err) {
            push(issues, "bazaar-package-invalid", "package.zip", `无法解析 package.zip：${err?.message || err}`);
        }
        if (parsed) {
            const rootRes = resolvePackageRoot(parsed.entries);
            issues.push(...rootRes.issues);
            if (!rootRes.issues.some((x) => x.code.startsWith("bazaar-root-"))) {
                view = buildPackageView(parsed.entries, rootRes.prefix);
                validateRequiredFiles(view, issues);
                validatePackagePaths(view, issues);
                const pkgNameForSync = pluginJson && typeof pluginJson.name === "string" ? pluginJson.name : "";
                validateSyncIgnored(view, pkgNameForSync, issues);

                if (view.files.has("plugin.json")) {
                    try {
                        zipManifest = JSON.parse(view.files.get("plugin.json").toString("utf8").replace(/^\uFEFF/, ""));
                    } catch (err) {
                        push(issues, "bazaar-zip-manifest", "package.zip:plugin.json", `package.zip 内 plugin.json 不是合法 JSON：${err?.message || err}`);
                    }
                }
                if (zipManifest && pluginJson && !deepEqual(zipManifest, pluginJson)) {
                    push(issues, "bazaar-zip-manifest-stale", "package.zip:plugin.json", "package.zip 内的 plugin.json 与仓库根 plugin.json 不一致（旧构建产物或键序不同）；请重新 pnpm build。");
                }
                if (zipManifest) {
                    validateManifest(zipManifest, { owner, repo: repoName, view, oldName: stageEntry.listed ? stageEntry.oldName : "", occupiedNames: stageEntry.listed ? null : occupiedNames, targetVersion: version, issues });
                }
            }
        }
    }

    // 6) 仓库根 plugin.json 自身（无 zip 也校验；有 zip 时已校验 zip 内清单，再核根清单版本/字段一致性）
    if (pluginJson) {
        if (String(pluginJson.version || "") !== version) {
            if (!issues.some((x) => x.code === "bazaar-version-mismatch" && String(x.zh).includes("清单 version"))) {
                push(issues, "bazaar-version-mismatch", "plugin.json", `仓库根 plugin.json version \`${pluginJson.version}\` 与 tag 目标版本 \`${version}\` 不一致。`);
            }
        }
        if (!view) {
            validateManifest(pluginJson, { owner, repo: repoName, view: null, oldName: stageEntry.listed ? stageEntry.oldName : "", occupiedNames: stageEntry.listed ? null : occupiedNames, targetVersion: version, issues });
        } else if (zipManifest && deepEqual(zipManifest, pluginJson)) {
            // 已校验 zip manifest，无需重复
        } else if (zipManifest) {
            // zip 与根不一致：已报 stale；再校验根清单，避免隐藏问题被旧包掩盖
            validateManifest(pluginJson, { owner, repo: repoName, view: null, oldName: stageEntry.listed ? stageEntry.oldName : "", occupiedNames: stageEntry.listed ? null : occupiedNames, targetVersion: version, issues });
        }
    }

    // 去重
    const seen = new Set();
    const unique = [];
    for (const it of issues) {
        const key = `${it.code}|${it.file}|${it.zh}`;
        if (!seen.has(key)) { seen.add(key); unique.push(it); }
    }
    issues.length = 0;
    issues.push(...unique);
    if (issues.length > 0) fail();

    console.log(`BAZAAR_PREFLIGHT_OK repo=${slug} version=${version} listed=${stageEntry.listed ? (stageEntry.oldVersion || "-") : "unlisted"} zip=${fs.statSync(zipPath).size}B`);
}

main().catch((err) => {
    console.error(`\n✗ BAZAAR_PREFLIGHT_FAIL：预检脚本异常：${err?.stack || err}`);
    process.exit(1);
});
