#!/usr/bin/env node
/**
 * Wave H0 / OPT-13：构建 home-*.js 懒分包（确定性 IIFE，0 require）。
 *
 * 产物：
 *   public/home-io-tools.js
 *   public/home-vehicle-anniv.js
 *   public/home-study.js
 *   public/home-settings-dr.js
 *   src/core/home-chunks/host.generated.ts     宿主模块注册表
 *   src/core/home-chunks/chunk-revs.generated.ts ?rev= 用的产物摘要
 *   scripts/home-chunks.manifest.json          产物/源摘要清单
 *
 * 设计要点：
 * - 分包只带走自己的功能代码；其余 src/ 模块外置为 window.__LVH_*，
 *   主包注册同一份模块实例，避免出现两份 settings / rowlog / transport；
 * - `.svelte` 组件随分包自带（只共享外置的 svelte 运行时），
 *   避免组件默认导出跨包传递；
 * - 分包代码里绝不出现 require()，避免思源 window.eval 的 require 桩；
 * - 宿主注册表按源码 import 精确收集命名导出，避免 namespace import
 *   把未使用导出重新拉回主包。
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { build } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { HOME_CHUNKS } from "./home-chunks.config.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const SRC = path.join(ROOT, "src");
const PUBLIC = path.join(ROOT, "public");
const CHUNK_DIR = path.join(ROOT, "src", "core", "home-chunks");
const MANIFEST_PATH = path.join(ROOT, "scripts", "home-chunks.manifest.json");

const toPosix = (p) => p.replace(/\\/g, "/");
const relFromRoot = (abs) => toPosix(path.relative(ROOT, abs));
const sha256 = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

function readJson(file, fallback) {
    try {
        return JSON.parse(fs.readFileSync(file, "utf8"));
    } catch {
        return fallback;
    }
}

const PLUGIN_VERSION = readJson(path.join(ROOT, "plugin.json"), {}).version || "0.0.0";

function resolveFile(base) {
    const candidates = [base, `${base}.ts`, `${base}.svelte`, `${base}.js`, `${base}.mjs`, path.join(base, "index.ts")];
    for (const c of candidates) {
        try {
            if (fs.statSync(c).isFile()) return path.normalize(c);
        } catch {
            /* next */
        }
    }
    return null;
}

function resolveSpecifier(spec, importer) {
    if (spec.startsWith("@/")) return resolveFile(path.join(SRC, spec.slice(2)));
    if (spec.startsWith(".")) return resolveFile(path.resolve(path.dirname(importer), spec));
    return null;
}

function globalKeyForPath(abs) {
    const rel = relFromRoot(abs).replace(/\.(ts|svelte|js|mjs)$/, "");
    return `__LVH_${rel.replace(/[^A-Za-z0-9_]/g, "_")}`;
}

function globalKeyForPackage(spec) {
    return `__LVH_pkg_${spec.replace(/[^A-Za-z0-9_]/g, "_")}`;
}

function matchesOwn(chunk, abs) {
    const rel = relFromRoot(abs);
    const files = chunk.ownFiles || [];
    if (files.includes(rel)) return true;
    if ((chunk.ownExcludes || []).includes(rel)) return false;
    if ((chunk.ownPrefixes || []).some((p) => rel.startsWith(p))) return true;
    if ((chunk.ownPrefixIncludes || []).some((p) => rel.startsWith(p))) return true;
    return false;
}

/** 分包自带所有 .svelte 组件，只共享 svelte 运行时。 */
function isBundledFile(chunk, abs, mainModules) {
    if (abs.endsWith(".svelte")) return true;
    if (matchesOwn(chunk, abs)) return true;
    // 主包根本不引用的模块（只被分包用到）直接打进分包，避免“外置后又把整块拉回主包”。
    return !mainModules.has(path.normalize(abs));
}

function externalKeyFor(source, importer, chunk, keyToSource, mainModules) {
    if (source === "siyuan") {
        const key = globalKeyForPackage("siyuan");
        keyToSource.set(key, { spec: "siyuan" });
        return key;
    }
    if (source === "svelte" || source.startsWith("svelte/")) {
        const key = globalKeyForPackage(source);
        keyToSource.set(key, { spec: source });
        return key;
    }
    if (source.startsWith("@/") || source.startsWith(".") || path.isAbsolute(source)) {
        const abs = path.isAbsolute(source)
            ? resolveFile(source)
            : resolveSpecifier(source, importer || path.join(SRC, "index.ts"));
        if (!abs) return null;
        if (!toPosix(abs).startsWith(toPosix(SRC) + "/")) return null;
        if (isBundledFile(chunk, abs, mainModules)) return null;
        const key = globalKeyForPath(abs);
        keyToSource.set(key, { abs });
        return key;
    }
    return null;
}

function makeExternalPlugin(chunk, keyToSource, mainModules) {
    return {
        name: "home-chunk-external",
        enforce: "pre",
        resolveId(source, importer) {
            const key = externalKeyFor(source, importer, chunk, keyToSource, mainModules);
            return key ? { id: key, external: true } : null;
        },
        transform(code, id) {
            if (!toPosix(id).startsWith(toPosix(SRC) + "/")) return null;
            if (!code.includes("import(")) return null;
            let changed = false;
            const next = code.replace(/import\s*\(\s*(["'])([^"']+)\1\s*\)/g, (full, _q, spec, offset) => {
                // `typeof import("...")` / `import("...").Type` 是类型位置，不能改写。
                const before = code.slice(Math.max(0, offset - 16), offset);
                if (/typeof\s*$/.test(before)) return full;
                const after = code.slice(offset + full.length);
                if (/^\s*\.[A-Z]/.test(after)) return full; // import("x").Type 类型限定名
                const key = externalKeyFor(spec, id, chunk, keyToSource, mainModules);
                if (!key) return full;
                changed = true;
                return `Promise.resolve(${key})`;
            });
            return changed ? { code: next, map: null } : null;
        },
    };
}

/** W5-B3：lib IIFE 的导出变量名（仅作 Rollup/footer 内部引用；外层 IIFE 包裹后不落 window）。 */
const CHUNK_EXPORT_NAME = "__lvHomeChunkExport";

/** 与主包一致的压缩参数，避免分包行为/体积漂移。 */
const TERSER_OPTIONS = {
    ecma: 2022,
    compress: {
        ecma: 2022,
        passes: 6,
        drop_console: true,
        drop_debugger: true,
        pure_getters: false,
        unsafe_arrows: true,
        toplevel: true,
        reduce_funcs: true,
        reduce_vars: true,
        inline: 3,
        booleans_as_integers: false,
        dead_code: true,
        unused: true,
        keep_fargs: false,
        sequences: true,
        hoist_funs: true,
        collapse_vars: true,
        join_vars: true,
        loops: true,
        side_effects: true,
        evaluate: true,
        conditionals: true,
        comparisons: true,
    },
    mangle: { toplevel: true },
    format: { comments: false, ecma: 2022 },
};

async function buildChunk(chunk, keyToSource, mainModules) {
    const entry = path.join(ROOT, chunk.entry);
    if (!fs.existsSync(entry)) throw new Error(`missing chunk entry: ${chunk.entry}`);
    const outDir = path.join(ROOT, "tmp", "home-chunks", chunk.name);
    fs.rmSync(outDir, { recursive: true, force: true });

    await build({
        configFile: false,
        root: ROOT,
        logLevel: "warn",
        plugins: [
            makeExternalPlugin(chunk, keyToSource, mainModules),
            svelte({
                configFile: path.join(ROOT, "svelte.config.js"),
                // 分包组件自带样式（编译进组件 JS），避免额外 CSS 文件漏发。
                emitCss: false,
            }),
        ],
        resolve: { alias: { "@": SRC } },
        define: {
            "process.env.NODE_ENV": JSON.stringify("production"),
            "process.env.DEV_MODE": JSON.stringify(false),
            __PLUGIN_VERSION__: JSON.stringify(PLUGIN_VERSION),
        },
        build: {
            outDir,
            emptyOutDir: true,
            target: "es2022",
            minify: "terser",
            terserOptions: TERSER_OPTIONS,
            sourcemap: false,
            lib: {
                entry,
                formats: ["iife"],
                name: CHUNK_EXPORT_NAME,
                fileName: () => `${chunk.name}.js`,
            },
            rollupOptions: {
                output: {
                    // 外置模块 id 本身就是全局名，原样引用。
                    globals: (id) => id,
                    footer: `;(function(e){if(!e)return;var g=typeof window!=="undefined"?window:(typeof globalThis!=="undefined"?globalThis:null);if(g){g.__LV_HOME_CHUNKS__=g.__LV_HOME_CHUNKS__||{};g.__LV_HOME_CHUNKS__[${JSON.stringify(chunk.name)}]=e;}})(typeof ${CHUNK_EXPORT_NAME}!=="undefined"?${CHUNK_EXPORT_NAME}:undefined);`,
                },
            },
        },
    });

    const outFile = path.join(outDir, `${chunk.name}.js`);
    const raw = fs.readFileSync(outFile, "utf8").replace(/\r\n/g, "\n").trimEnd();
    // W5-B3：外层 IIFE 包裹，避免 Rollup IIFE 顶层 var（导出变量，经 terser mangle 后为短名）泄漏到 window；
    // footer 仍在闭包内，window.__LV_HOME_CHUNKS__[chunk] 注册不变，__LVH_* 仍从全局宿主读取。
    const code = `;(function(){\n${raw}\n})();\n`;
    if (!code.startsWith(";(function(){\n") || !code.trimEnd().endsWith("})();")) {
        throw new Error(`${chunk.file}: chunk must be wrapped in an outer IIFE`);
    }
    if (code.includes("__LV_HOME_CHUNK_EXPORT__")) {
        throw new Error(`${chunk.file}: chunk must not contain __LV_HOME_CHUNK_EXPORT__`);
    }
    if (/^var\s+[A-Za-z_$][\w$]*\s*=/.test(code)) {
        throw new Error(`${chunk.file}: top-level var would leak to window`);
    }

    // 红线检查：分包不得引入 require / eval / new Function。
    if (/\brequire\s*\(/.test(code)) {
        const m = code.match(/\brequire\s*\([^)]*\)/);
        throw new Error(`${chunk.file}: found require() in IIFE chunk: ${m?.[0]}`);
    }
    if (/\beval\s*\(|new\s+Function\b/.test(code)) {
        throw new Error(`${chunk.file}: found eval/new Function`);
    }

    const dest = path.join(PUBLIC, chunk.file);
    fs.writeFileSync(dest, code, "utf8");
    const bytes = Buffer.byteLength(code);
    const gz = zlib.gzipSync(Buffer.from(code), { level: 6 }).length;
    return { chunk, code, dest, bytes, gz, sha256: sha256(Buffer.from(code)) };
}

// ---------- 源级 import 收集（决定宿主注册哪些命名导出） ----------

function parseNamedList(inner) {
    const names = [];
    for (const raw of inner.split(",")) {
        const part = raw.trim();
        if (!part || /^type\s/.test(part)) continue;
        const m = part.match(/^([A-Za-z_$][\w$]*|\"[^\"]+\"|'[^']+')(?:\s+as\s+[A-Za-z_$][\w$]*)?$/);
        if (m) names.push(m[1].replace(/^["']|["']$/g, ""));
    }
    return names;
}

function parseImportClause(clause) {
    const text = clause.trim();
    if (!text) return { names: [], namespace: false };
    if (text.startsWith("*")) return { names: [], namespace: true };
    const brace = text.indexOf("{");
    if (brace >= 0) {
        const before = text.slice(0, brace).replace(/,\s*$/, "").trim();
        const close = text.indexOf("}", brace);
        const inner = close > brace ? text.slice(brace + 1, close) : "";
        return { names: [...(before ? ["default"] : []), ...parseNamedList(inner)], namespace: false };
    }
    return { names: ["default"], namespace: false };
}

function recordExternal(used, key, names, namespace) {
    if (!used.has(key)) used.set(key, { names: new Set(), namespace: false });
    const entry = used.get(key);
    if (namespace) entry.namespace = true;
    for (const n of names) entry.names.add(n);
}

/** 主包（index.ts）实际会打包的 src 模块集合。 */
function collectMainModules() {
    const files = new Set();
    const seen = new Set();
    const queue = [path.join(SRC, "index.ts")];
    while (queue.length) {
        const file = path.normalize(queue.shift());
        if (seen.has(file)) continue;
        seen.add(file);
        files.add(file);
        let text;
        try {
            text = fs.readFileSync(file, "utf8");
        } catch {
            continue;
        }
        const follow = (spec) => {
            const abs = spec.startsWith(".") ? resolveSpecifier(spec, file) : spec.startsWith("@/") ? resolveSpecifier(spec, file) : null;
            if (!abs) return;
            if (!toPosix(abs).startsWith(toPosix(SRC) + "/")) return;
            if (/home-chunks[\\/](host|chunk-revs)\.generated\.ts$/.test(abs)) return;
            if (!seen.has(abs)) queue.push(abs);
        };
        for (const m of text.matchAll(/import\s+([\s\S]*?)\s+from\s+["']([^"']+)["']/g)) {
            if (/^type\b/.test(m[1].trim())) continue;
            follow(m[2]);
        }
        for (const m of text.matchAll(/export\s+([\s\S]*?)\s+from\s+["']([^"']+)["']/g)) {
            if (/^type\b/.test(m[1].trim())) continue;
            follow(m[2]);
        }
        for (const m of text.matchAll(/import\s*\(\s*(["'])([^"']+)\1\s*\)/g)) {
            const offset = m.index || 0;
            const before = text.slice(Math.max(0, offset - 16), offset);
            if (/typeof\s*$/.test(before)) continue;
            const after = text.slice(offset + m[0].length);
            if (/^\s*\.[A-Z]/.test(after)) continue;
            follow(m[2]);
        }
    }
    // 各分包的 own 模块不属于主包；即便历史上有静态引用，也应由分包承载。
    for (const chunk of HOME_CHUNKS) {
        for (const file of [...files]) {
            if (matchesOwn(chunk, file)) files.delete(file);
        }
    }
    return files;
}

/** 解析 Rolldown IIFE 的「参数 ← 全局」映射（支持 arrow / function 两种包装）。 */
function parseWrapperMapping(code) {
    const idx = code.lastIndexOf("({},");
    if (idx < 0) return new Map();
    const argsStart = idx + 4;
    const end = code.indexOf(");", argsStart);
    if (end < 0) return new Map();
    const args = code
        .slice(argsStart, end)
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.startsWith("__LVH_"));
    const head = code.slice(0, 4000);
    const fn = head.match(/=\s*function\s*\(([^)]*)\)/);
    const arrow = head.match(/=\s*\(\s*\(([^)]*)\)\s*=>/);
    const paramsText = fn?.[1] || arrow?.[1] || "";
    const params = paramsText.split(",").map((s) => s.trim());
    const map = new Map();
    for (let i = 0; i < args.length; i++) {
        if (params[i + 1]) map.set(params[i + 1], args[i]);
    }
    return map;
}

function collectExportNames(abs, seen = new Set()) {
    const key = path.normalize(abs);
    if (seen.has(key)) return new Set();
    seen.add(key);
    const names = new Set();
    if (key.endsWith(".svelte")) {
        names.add("default");
        return names;
    }
    let text;
    try {
        text = fs.readFileSync(key, "utf8");
    } catch {
        return names;
    }
    for (const m of text.matchAll(/export\s+(?:async\s+)?(?:function|const|let|var|class|enum)\s+([A-Za-z_$][\w$]*)/g)) {
        names.add(m[1]);
    }
    if (/export\s+default\b/.test(text)) names.add("default");
    for (const m of text.matchAll(/export\s*\*\s*from\s*["']([^"']+)["']/g)) {
        const dep = resolveSpecifier(m[1], key);
        if (dep) for (const n of collectExportNames(dep, seen)) names.add(n);
    }
    for (const m of text.matchAll(/export\s*\*\s*as\s+([A-Za-z_$][\w$]*)\s+from\s*["']/g)) {
        names.add(m[1]);
    }
    for (const m of text.matchAll(/export\s*(?:type\s*)?\{([^}]*)\}/g)) {
        for (const raw of m[1].split(",")) {
            const part = raw.trim();
            if (!part || /^type\s/.test(part)) continue;
            const asMatch = part.match(/\bas\s+([A-Za-z_$][\w$]*)$/);
            if (asMatch) names.add(asMatch[1]);
            else {
                const direct = part.match(/^([A-Za-z_$][\w$]*)$/);
                if (direct) names.add(direct[1]);
            }
        }
    }
    return names;
}

function collectSvelteHelperExports() {
    const file = path.join(ROOT, "node_modules", "svelte", "src", "internal", "client", "index.js");
    return collectExportNames(file);
}

/** 从分包入口沿“会被打进分包”的文件遍历 import，得到宿主导出清单。 */
function collectChunkUsage(chunk, code, keyToSource, mainModules) {
    const used = new Map();
    const queue = [path.join(ROOT, chunk.entry)];
    const seen = new Set();
    let hasSvelteComponent = false;

    while (queue.length) {
        const file = path.normalize(queue.shift());
        if (seen.has(file)) continue;
        seen.add(file);
        let text;
        try {
            text = fs.readFileSync(file, "utf8");
        } catch {
            continue;
        }
        if (file.endsWith(".svelte")) hasSvelteComponent = true;

        // import ... from "x"
        for (const m of text.matchAll(/import\s+([\s\S]*?)\s+from\s+["']([^"']+)["']/g)) {
            const clause = m[1].trim();
            if (/^type\b/.test(clause)) continue;
            const spec = m[2];
            const abs = spec.startsWith(".") ? resolveSpecifier(spec, file) : spec.startsWith("@/") ? resolveSpecifier(spec, file) : null;
            if (abs && isBundledFile(chunk, abs, mainModules)) {
                queue.push(abs);
                continue;
            }
            const key = externalKeyFor(spec, file, chunk, keyToSource, mainModules);
            if (!key) continue;
            const parsed = parseImportClause(clause);
            recordExternal(used, key, parsed.names, parsed.namespace);
        }
        // export ... from "x"
        for (const m of text.matchAll(/export\s+([\s\S]*?)\s+from\s+["']([^"']+)["']/g)) {
            const clause = m[1].trim();
            if (/^type\b/.test(clause)) continue;
            const spec = m[2];
            const abs = spec.startsWith(".") ? resolveSpecifier(spec, file) : spec.startsWith("@/") ? resolveSpecifier(spec, file) : null;
            if (abs && isBundledFile(chunk, abs, mainModules)) {
                queue.push(abs);
                continue;
            }
            const key = externalKeyFor(spec, file, chunk, keyToSource, mainModules);
            if (!key) continue;
            if (clause.startsWith("*")) {
                const asMatch = clause.match(/^\*\s+as\s+([A-Za-z_$][\w$]*)/);
                recordExternal(used, key, asMatch ? [asMatch[1]] : [], !asMatch);
            } else if (clause.startsWith("{")) {
                const inner = clause.slice(1, clause.indexOf("}"));
                recordExternal(used, key, parseNamedList(inner), false);
            }
        }
        // import("x")
        for (const m of text.matchAll(/import\s*\(\s*(["'])([^"']+)\1\s*\)/g)) {
            const offset = m.index || 0;
            const before = text.slice(Math.max(0, offset - 300), offset);
            if (/typeof\s*$/.test(before)) continue;
            const after = text.slice(offset + m[0].length);
            if (/^\s*\.[A-Z]/.test(after)) continue;
            const abs = m[2].startsWith(".") ? resolveSpecifier(m[2], file) : m[2].startsWith("@/") ? resolveSpecifier(m[2], file) : null;
            if (abs && isBundledFile(chunk, abs, mainModules)) {
                queue.push(abs);
                continue;
            }
            const key = externalKeyFor(m[2], file, chunk, keyToSource, mainModules);
            if (!key) continue;
            const destructure = before.match(/(?:const|let|var)\s*\{([^}]*)\}\s*=\s*(?:await\s*)?$/);
            if (destructure) recordExternal(used, key, parseNamedList(destructure[1]), false);
            else {
                const thenDestructure = after.match(/^\s*\.then\(\s*\(\s*\{([^}]*)\}/);
                if (thenDestructure) recordExternal(used, key, parseNamedList(thenDestructure[1]), false);
                else {
                    const property = after.match(/^\s*\)*\s*\.([A-Za-z_$][\w$]*)/);
                    if (property) recordExternal(used, key, [property[1]], false);
                    else recordExternal(used, key, [], true);
                }
            }
        }
    }
    if (hasSvelteComponent) {
        const key = globalKeyForPackage("svelte/internal/client");
        keyToSource.set(key, { spec: "svelte/internal/client" });
        const available = collectSvelteHelperExports();
        const names = new Set();
        for (const [param, target] of parseWrapperMapping(code)) {
            if (target !== key) continue;
            const re = new RegExp(`\\b${param}\\.([A-Za-z_$][\\w$]*)`, "g");
            for (const m of code.matchAll(re)) if (available.has(m[1])) names.add(m[1]);
            const re2 = new RegExp(`\\b${param}\\[\\s*["']([^"']+)["']\\s*\\]`, "g");
            for (const m of code.matchAll(re2)) if (available.has(m[1])) names.add(m[1]);
        }
        recordExternal(used, key, [...names], names.size === 0);
    }
    return used;
}

function generateHost(used, keyToSource) {
    const lines = [
        "/* eslint-disable */",
        "// @generated by scripts/build-home-chunks.mjs — 请勿手改。",
        "// 宿主模块注册表：分包通过 __LVH_* 全局读取主包同一份模块实例。",
        "",
    ];
    const entries = [...used.entries()].sort(([a], [b]) => a.localeCompare(b));
    let v = 0;
    const bodies = [];
    for (const [key, entry] of entries) {
        const src = keyToSource.get(key);
        if (!src) throw new Error(`host module missing for ${key}`);
        const spec = src.spec
            ? JSON.stringify(src.spec)
            : JSON.stringify(
                  relFromRoot(src.abs)
                      .replace(/^src\//, "@/")
                      .replace(/\.(ts|js|mjs)$/, ""),
              );
        const named = [...entry.names].sort();
        const useNamespace = entry.namespace || named.length === 0;
        if (useNamespace) {
            const local = `__m${v++}`;
            lines.push(`import * as ${local} from ${spec};`);
            bodies.push(`    ${JSON.stringify(key)}: ${local},`);
        } else {
            const imports = named.map((n) => {
                const local = `__v${v++}`;
                return `${n} as ${local}`;
            });
            const props = named.map((n, i) => `${JSON.stringify(n)}: __v${v - named.length + i}`);
            lines.push(`import { ${imports.join(", ")} } from ${spec};`);
            bodies.push(`    ${JSON.stringify(key)}: { ${props.join(", ")} },`);
        }
    }
    lines.push("", "const MODULES: Record<string, Record<string, unknown>> = {");
    lines.push(...bodies);
    lines.push("};", "");
    lines.push(
        "export function installHomeChunkHost(target?: unknown): void {",
        '    const w: any = target ?? (typeof window !== "undefined" ? window : typeof globalThis !== "undefined" ? globalThis : null);',
        "    if (!w) return;",
        '    w.__LV_HOME_CHUNK_MODS__ = w.__LV_HOME_CHUNK_MODS__ || {};',
        "    for (const [key, mod] of Object.entries(MODULES)) {",
        "        w.__LV_HOME_CHUNK_MODS__[key] = mod;",
        "        w[key] = mod;",
        "    }",
        "}",
        "",
        "export const HOME_CHUNK_HOST_KEYS = Object.keys(MODULES);",
        "",
    );
    fs.writeFileSync(path.join(CHUNK_DIR, "host.generated.ts"), lines.join("\n"), "utf8");
}

function generateRevs(results) {
    const map = {};
    for (const r of results) map[r.chunk.name] = `${PLUGIN_VERSION}-${r.sha256.slice(0, 12)}`;
    const out = [
        "/* eslint-disable */",
        "// @generated by scripts/build-home-chunks.mjs — 请勿手改。",
        "",
        `export const HOME_CHUNK_REVS: Record<string, string> = ${JSON.stringify(map, null, 4)};`,
        "",
    ];
    fs.writeFileSync(path.join(CHUNK_DIR, "chunk-revs.generated.ts"), out.join("\n"), "utf8");
    return map;
}

function verifyCoverage(results) {
    const host = fs.readFileSync(path.join(CHUNK_DIR, "host.generated.ts"), "utf8");
    for (const r of results) {
        for (const m of r.code.matchAll(/(__LVH_[A-Za-z0-9_]+)/g)) {
            if (!host.includes(m[1])) throw new Error(`${r.chunk.file}: ${m[1]} is not registered in host.generated.ts`);
        }
    }
}

async function main() {
    const onlyIdx = process.argv.indexOf("--only");
    const only = onlyIdx >= 0 ? process.argv[onlyIdx + 1] : "";
    const chunks = only ? HOME_CHUNKS.filter((c) => c.name === only) : HOME_CHUNKS;
    if (!chunks.length) throw new Error(`unknown chunk: ${only}`);
    const results = [];
    const keyToSource = new Map();
    const mainModules = collectMainModules();
    for (const chunk of chunks) {
        const t0 = Date.now();
        const r = await buildChunk(chunk, keyToSource, mainModules);
        results.push({ ...r, ms: Date.now() - t0 });
    }
    const used = new Map();
    const resultByName = new Map(results.map((r) => [r.chunk.name, r]));
    for (const chunk of chunks) {
        const chunkResult = resultByName.get(chunk.name);
        for (const [key, entry] of collectChunkUsage(chunk, chunkResult.code, keyToSource, mainModules)) {
            if (!used.has(key)) used.set(key, { names: new Set(), namespace: false });
            const target = used.get(key);
            target.namespace ||= entry.namespace;
            for (const n of entry.names) target.names.add(n);
        }
    }
    generateHost(used, keyToSource);
    verifyCoverage(results);
    const revs = generateRevs(results);

    const manifest = {
        schema: 1,
        builder: "scripts/build-home-chunks.mjs",
        pluginVersion: PLUGIN_VERSION,
        chunks: results.map((r) => ({
            name: r.chunk.name,
            file: r.chunk.file,
            bytes: r.bytes,
            gzipBytes: r.gz,
            sha256: r.sha256,
            rev: revs[r.chunk.name],
            entry: r.chunk.entry,
        })),
    };
    fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");

    console.log("[home-chunks] built:");
    for (const r of results) {
        console.log(
            `  ${r.chunk.file.padEnd(26)} ${String(r.bytes).padStart(8)} B raw  ${String(r.gz).padStart(7)} B gzip  ${r.ms} ms`,
        );
    }
    console.log(`[home-chunks] host exports: ${used.size} modules, revs=${JSON.stringify(revs)}`);
    console.log(`[home-chunks] main modules: ${mainModules.size}`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});


