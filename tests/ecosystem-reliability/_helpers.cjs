// GENERATED — do not edit. Projected from packages/lv-kit/ecosystem-reliability/_helpers.cjs by sync-kit --emit-lock.
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const baseDir = path.resolve(__dirname, '..');
const repo = process.env.LV_RELIABILITY_REPO || path.resolve(baseDir, '..');
let transpile;
function resolveTool(tool) {
    const checkPaths = [
        path.join(repo, 'node_modules', tool),
        path.resolve(baseDir, '..', 'node_modules', tool),
        path.resolve(baseDir, '../..', 'node_modules', tool),
        path.resolve(baseDir, '../../小驴打卡', 'node_modules', tool),
        path.resolve(baseDir, '../../小驴闪卡', 'node_modules', tool),
    ];
    for (const c of checkPaths) {
        try { return require(c); } catch { /* next */ }
    }
    return null;
}
const ts = resolveTool('typescript');
if (ts && typeof ts.transpileModule === 'function') {
    transpile = source => ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
} else {
    const esbuild = resolveTool('esbuild');
    if (esbuild && typeof esbuild.transformSync === 'function') {
        transpile = source => esbuild.transformSync(source, { loader: 'ts', format: 'cjs', target: 'es2022' }).code;
    } else {
        throw new Error('Neither typescript nor esbuild could be resolved for transpilation');
    }
}
const candidates = basename => [
    path.join(baseDir, basename),
    path.join(baseDir, 'ui/', basename),
    path.join(repo, 'src/libs/ui/', basename),
    path.join(repo, 'src/libs/', basename),
    path.join(repo, 'src/render/ui/', basename),
    path.join(repo, 'src/render/', basename),
    path.join(repo, 'src/', basename),
    path.join(repo, 'src/api/', basename)
];
const find = basename => {
    if (process.env.LV_RELIABILITY_SOURCE) return path.join(process.env.LV_RELIABILITY_SOURCE, basename);
    const file = candidates(basename).find(p => fs.existsSync(p));
    assert.ok(file, `production source missing: ${basename}`);
    return file;
};
const hasChunkTsSources = () => {
    const noticePath = find('lv-notice-kit.ts');
    for (const chunkDir of [path.join(baseDir, 'chunks'), path.join(path.dirname(noticePath), 'chunks')]) {
        if (fs.existsSync(chunkDir) && fs.readdirSync(chunkDir).some(f => f.endsWith('.ts'))) return true;
    }
    return false;
};
const readLocalKitChunkAssets = () => {
    const noticeDir = path.dirname(find('lv-notice-kit.ts'));
    const assetDirs = [
        path.join(repo, 'public'),
        path.join(baseDir, '..', 'public'),
        path.join(noticeDir, '..', '..', 'public'),
        path.join(noticeDir, '..', 'public'),
        path.join(noticeDir, 'public'),
        path.join(repo, 'dist-chunks'),
        path.join(noticeDir, 'dist-chunks'),
    ];
    for (const assetDir of assetDirs) {
        if (!fs.existsSync(assetDir)) continue;
        const jsFiles = fs.readdirSync(assetDir).filter(f => /^lv-kit-.*\.js$/.test(f)).sort();
        if (jsFiles.length > 0) {
            return jsFiles.map(f => {
                const source = fs.readFileSync(path.join(assetDir, f), 'utf8');
                // Execute the browser chunk in a scope without CommonJS module so its
                // registration reaches window.__LV_KIT_CHUNKS__ without replacing the
                // CommonJS exports of the transpiled notice kit under test.
                return `\n(()=>{ const module = undefined; const exports = undefined; ${source}\n})();`;
            }).join('\n');
        }
    }
    return '';
};
const readAllKitSource = () => {
    const noticePath = find('lv-notice-kit.ts');
    const parts = [fs.readFileSync(noticePath, 'utf8')];
    let loadedChunks = false;
    for (const chunkDir of [path.join(baseDir, 'chunks'), path.join(path.dirname(noticePath), 'chunks')]) {
        if (fs.existsSync(chunkDir)) {
            const tsFiles = fs.readdirSync(chunkDir).filter(f => f.endsWith('.ts')).sort();
            if (tsFiles.length > 0) {
                for (const f of tsFiles) parts.push(fs.readFileSync(path.join(chunkDir, f), 'utf8'));
                loadedChunks = true;
                break;
            }
        }
    }
    if (!loadedChunks) {
        const publicDirs = [
            path.join(repo, 'public'),
            path.join(baseDir, '..', 'public'),
            path.join(path.dirname(noticePath), '..', '..', 'public'),
            path.join(path.dirname(noticePath), '..', 'public'),
            path.join(path.dirname(noticePath), 'public'),
        ];
        for (const pubDir of publicDirs) {
            if (fs.existsSync(pubDir)) {
                const jsFiles = fs.readdirSync(pubDir).filter(f => /^lv-kit-.*\.js$/.test(f)).sort();
                if (jsFiles.length > 0) {
                    for (const f of jsFiles) parts.push(fs.readFileSync(path.join(pubDir, f), 'utf8'));
                    break;
                }
            }
        }
    }
    return parts.join('\n');
};
function loadLvSecretHostStub() {
    return {
        LV_SECRET_HOST_PROTOCOL: 'lv-secret-host/v1',
        LV_SECRET_SLOTS: {},
        LV_KNOWN_SECRET_SLOTS: [],
        getLvSecretHostService: () => null,
        installLvSecretHost: () => null,
        getRecentSecretHostDiagnostics: () => [],
        clearSecretHostDiagnostics: () => {},
    };
}
function load(name, window = {}, extra = {}) {
    const file = find(name);
    const timers = new Set();
    const memStore = new Map();
    const defaultStorage = {
        getItem(k) { return memStore.has(k) ? memStore.get(k) : null; },
        setItem(k, v) { memStore.set(String(k), String(v)); },
        removeItem(k) { memStore.delete(k); },
        clear() { memStore.clear(); },
    };
    if (!window.localStorage) window.localStorage = defaultStorage;
    if (!window.Event) window.Event = class { constructor(type) { this.type = type; this.isTrusted = true; } };
    const extraRequire = typeof extra.require === 'function' ? extra.require : null;
    const { require: _ignoredRequire, ...extraRest } = extra;
    const context = {
        exports: {}, window, console: { warn() {}, error() {}, log() {} },
        fetch: typeof globalThis.fetch === 'function' ? globalThis.fetch.bind(globalThis) : undefined,
        localStorage: defaultStorage,
        __dirname: path.dirname(file),
        __filename: file,
        URL, URLSearchParams, TextEncoder, TextDecoder,
        setTimeout(fn, ms) { const timer = setTimeout(() => { timers.delete(timer); fn(); }, ms); timers.add(timer); return timer; },
        clearTimeout(timer) { timers.delete(timer); clearTimeout(timer); },
        CustomEvent: class { constructor(type, opts) { this.type = type; this.detail = opts?.detail; } },
        Event: window.Event,
        ...extraRest,
    };
    context.module = { exports: context.exports };
    context.globalThis = context;
    vm.createContext(context);
    const sandboxModuleCache = new Map();
    const loadSandboxTsModule = (filePath) => {
        let resolved = filePath;
        if (!fs.existsSync(resolved) && fs.existsSync(`${resolved}.ts`)) resolved = `${resolved}.ts`;
        if (sandboxModuleCache.has(resolved)) return sandboxModuleCache.get(resolved).exports;
        const mod = { exports: {} };
        sandboxModuleCache.set(resolved, mod);
        const fn = new Function('module', 'exports', 'require', transpile(fs.readFileSync(resolved, 'utf8')));
        fn(mod, mod.exports, (id) => {
            if (id.startsWith('.')) {
                const base = path.resolve(path.dirname(resolved), id);
                if (fs.existsSync(base) && fs.statSync(base).isFile()) return loadSandboxTsModule(base);
                if (fs.existsSync(`${base}.ts`)) return loadSandboxTsModule(`${base}.ts`);
            }
            if (id === './lv-safe-mode') return {};
            if (id === './lv-secret-host') return loadLvSecretHostStub();
            return require(id);
        });
        return mod.exports;
    };
    context.require = (id) => {
        if (id.startsWith('.') && /(?:^|\/)lv-(?:shared-slots|host-readonly|bounded-log|ai-run-guard)(?:\.ts)?$/.test(id)) {
            return loadSandboxTsModule(path.resolve(path.dirname(file), id));
        }
        if (extraRequire) return extraRequire(id);
        if (id === './lv-safe-mode') return {};
        if (id === './lv-secret-host') return loadLvSecretHostStub();
        return require(id);
    };
    const chunkAssets = (path.basename(file) === 'lv-notice-kit.ts' && !extra.skipChunkAssets) ? readLocalKitChunkAssets() : '';
    const source = fs.readFileSync(file, 'utf8') + chunkAssets + (extra.exposeBackupIssuer ? '\nglobalThis.__testIssueBackupGestureToken = issueLvBackupGestureToken;\n' : '');
    vm.runInContext(transpile(source), context, { filename: file });
    return { api: context.module.exports, window, timers, makeUserGesture() { return new window.Event("click"); }, issueBackupGestureToken: context.__testIssueBackupGestureToken, close() { for (const timer of timers) clearTimeout(timer); } };
}
const plain = value => JSON.parse(JSON.stringify(value));
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
function bindTestCaller(api, w, name = 'siyuan-exam') {
    const plugin = { name, loadData: async () => null, saveData: async () => {} };
    w.siyuan = { ws: { app: { plugins: [plugin] } } };
    return api.bindTrustedBridgeCaller(plugin);
}

module.exports = {
    test,
    assert,
    fs,
    path,
    vm,
    baseDir,
    repo,
    transpile,
    find,
    hasChunkTsSources,
    readLocalKitChunkAssets,
    readAllKitSource,
    loadLvSecretHostStub,
    load,
    plain,
    delay,
    bindTestCaller,
};
