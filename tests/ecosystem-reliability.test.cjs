// GENERATED — do not edit. Projected from packages/lv-kit/ecosystem-reliability.test.cjs by sync-kit --emit-lock.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const repo = process.env.LV_RELIABILITY_REPO || path.resolve(__dirname, '..');
let transpile;
function resolveTool(tool) {
    const checkPaths = [
        path.join(repo, 'node_modules', tool),
        path.resolve(__dirname, '..', 'node_modules', tool),
        path.resolve(__dirname, '../..', 'node_modules', tool),
        path.resolve(__dirname, '../../小驴打卡', 'node_modules', tool),
        path.resolve(__dirname, '../../小驴闪卡', 'node_modules', tool),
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
    path.join(__dirname, basename),
    path.join(__dirname, 'ui/', basename),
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
    for (const chunkDir of [path.join(__dirname, 'chunks'), path.join(path.dirname(noticePath), 'chunks')]) {
        if (fs.existsSync(chunkDir) && fs.readdirSync(chunkDir).some(f => f.endsWith('.ts'))) return true;
    }
    return false;
};
const readLocalKitChunkAssets = () => {
    const noticeDir = path.dirname(find('lv-notice-kit.ts'));
    const assetDirs = [
        path.join(repo, 'public'),
        path.join(__dirname, '..', 'public'),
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
    for (const chunkDir of [path.join(__dirname, 'chunks'), path.join(path.dirname(noticePath), 'chunks')]) {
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
            path.join(__dirname, '..', 'public'),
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
        if (id.startsWith('.') && /(?:^|\/)lv-shared-slots(?:\.ts)?$/.test(id)) {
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

test('ECO-001: due total is authoritative; old bridges can supply disjoint components', async () => {
    const w = { xiaolvCards: { hasCapability: () => true, getDueSummary: async () => ({ ok: true, data: { unreviewedCount: 10, unreviewedNewCardCount: 4, unreviewedOldCardCount: 6 } }) } };
    const c = load('ecosystem-bridge-kit.ts', w);
    try {
        assert.equal((await c.api.getCardsDueSummarySafely()).unreviewedCount, 10);
        w.xiaolvCards.getDueSummary = async () => ({ ok: true, data: { unreviewedNewCardCount: 4, unreviewedOldCardCount: 6 } });
        assert.equal((await c.api.getCardsDueSummarySafely()).unreviewedCount, 10);
        w.xiaolvCards.getDueSummary = async () => ({ ok: true, data: { unreviewedCount: 0, unreviewedNewCardCount: 4, unreviewedOldCardCount: 6 } });
        assert.equal((await c.api.getCardsDueSummarySafely()).unreviewedCount, 0);
    } finally { c.close(); }
});
test('ECO-002: rejected capture is not bridge success and does not dispatch another write', async () => {
    let events = 0;
    const w = { siyuanGlean: { ingestClip: async () => ({ ok: false }) }, dispatchEvent() { events++; } };
    const c = load('ecosystem-bridge-kit.ts', w);
    const callerProof = bindTestCaller(c.api, w, 'siyuan-home');
    try { const result = await c.api.pushToGleanReadingSafely({ title: 'a', module: 'insurance', docId: 'doc', callerProof }); assert.equal(result.mode, 'clipboard'); assert.equal(events, 0); } finally { c.close(); }
});
test('ECO-003: atomic card helper negotiates actual createCard capability', async () => {
    let writes = 0;
    const w = { xiaolvCards: { hasCapability: key => key === 'createCard', createCard: async () => { writes++; return { ok: true, data: { kind: 'atomic', enrolled: true, createdBlockID: 'new-card' } }; } } };
    const c = load('ecosystem-bridge-kit.ts', w);
    const callerProof = bindTestCaller(c.api, w, 'siyuan-contacts');
    try { assert.equal(await c.api.pushFlashcardSafely({ front: 'a', back: 'b', callerProof }), true); assert.equal(writes, 1); } finally { c.close(); }
});
test('ECO-004: explicit false readiness prevents the caller; probe exceptions are isolated', async () => {
    let writes = 0;
    const w = { siyuanCheckin: { whenReady: async () => false, hasCapability: () => true } };
    const c = load('ecosystem-bridge-kit.ts', w);
    const callerProof = bindTestCaller(c.api, w, 'siyuan-exam');
    try {
        assert.equal(await c.api.callBridge('checkin', 'x', () => { writes++; return true; }, () => false, 20, { callerProof }), false);
        assert.equal(writes, 0);
        w.siyuanCheckin = { hasCapability() { throw Error('probe rejected'); } };
        assert.equal(await c.api.callBridge('checkin', 'x', () => true, () => false, 20, { callerProof }), false);
    } finally { c.close(); }
});
test('ECO-004: write timeout exposes unknown; successful ready timers are cleared', async () => {
    const w = { siyuanCheckin: { whenReady: async () => true, hasCapability: () => true } };
    const c = load('ecosystem-bridge-kit.ts', w);
    const callerProof = bindTestCaller(c.api, w, 'siyuan-exam');
    try {
        assert.equal(await c.api.callBridge('checkin', 'x', () => true, () => false, 5000, { callerProof }), true);
        assert.equal(c.timers.size, 0);
        let finish;
        const result = await c.api.callBridgeOutcome('checkin', 'x', () => new Promise(r => { finish = r; }), { timeoutMs: 5, operationId: 'write-a', callerProof });
        assert.equal(result.state, 'unknown');
        assert.equal(result.operationId, 'write-a');
        finish(true);
        await delay(0);
    } finally { c.close(); }
});
test('ECO-005: timeout never releases the lock before its underlying write settles', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        let finish;
        let secondStarted = false;
        const first = c.api.withDocLock('doc', () => new Promise(resolve => { finish = resolve; }), 5);
        await assert.rejects(first, /超时/);
        const second = c.api.withDocLock('doc', async () => { secondStarted = true; return 2; }, 100);
        await delay(10);
        assert.equal(secondStarted, false);
        finish(1);
        assert.equal(await second, 2);
        assert.equal(c.window.__LV_DOC_LOCKS__.size, 0);
    } finally { c.close(); }
});
test('ECO-005: same-document rejection releases safely, different documents do not block', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        await assert.rejects(c.api.withDocLock('doc', async () => { throw Error('rejected'); }), /rejected/);
        assert.equal(await c.api.withDocLock('doc', async () => 2), 2);
        let finish;
        const held = c.api.withDocLock('a', () => new Promise(r => { finish = r; }), 0);
        assert.equal(await c.api.withDocLock('b', async () => 3), 3);
        finish(1); await held;
    } finally { c.close(); }
});
test('ECO-005: a queued request can time out without sending later or bypassing its predecessor', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        let finish; let cancelledWrites = 0; let finalWrites = 0;
        const held = c.api.withDocLock('a', () => new Promise(resolve => { finish = resolve; }), 0);
        await assert.rejects(c.api.withDocLock('a', async () => { cancelledWrites++; }, 5), /尚未发送/);
        const final = c.api.withDocLock('a', async () => { finalWrites++; }, 100);
        await delay(5); assert.equal(finalWrites, 0);
        finish(); await Promise.all([held, final]);
        assert.equal(cancelledWrites, 0); assert.equal(finalWrites, 1);
    } finally { c.close(); }
});
test('ECO-006: failed backup is explicit, successful data remain available', async () => {
    const c = load('lv-notice-kit.ts', {}, { exposeBackupIssuer: true });
    try {
        c.api.lvBackup.register('good', async () => ({ a: 1 }), async () => true);
        c.api.lvBackup.register('bad', async () => { throw Error('disk rejected'); }, async () => true);
        const auth = c.issueBackupGestureToken('lv-compass:export', c.makeUserGesture());
        const result = await c.api.lvBackup.exportFull({ authorization: auth });
        assert.equal(result.partial, true);
        assert.deepEqual(plain(result.expectedPlugins), ['good', 'bad']);
        assert.deepEqual(plain(result.failed), ['bad']);
        assert.equal(result.plugins.good.data.a, 1);
        assert.equal(result.plugins.bad, undefined);
    } finally { c.close(); }
});
test('LV-V41: backup export/restore require trusted one-time user gesture', async () => {
    const c = load('lv-notice-kit.ts', {}, { exposeBackupIssuer: true });
    try {
        c.api.lvBackup.register('safe', async () => ({ value: 1 }), async () => true);
        assert.equal(c.api.lvBackup.issueGestureToken, undefined, 'public token issuer must not exist');
        await assert.rejects(c.api.lvBackup.exportFull(), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
        await assert.rejects(c.api.lvBackup.exportFull({ userGesture: { isTrusted: true } }), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
        await assert.rejects(Promise.resolve().then(() => c.issueBackupGestureToken('lv-compass:export', { isTrusted: true })), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
        await assert.rejects(Promise.resolve().then(() => c.issueBackupGestureToken('lv-compass:export', new (class CrossWindowEvent {})())), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
        await assert.rejects(Promise.resolve().then(() => c.issueBackupGestureToken('third-party:export', c.makeUserGesture())), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
        const wrongOperationAuth = c.issueBackupGestureToken('lv-compass:export', c.makeUserGesture());
        await assert.rejects(c.api.lvBackup.restoreFull({ plugins: {} }, { authorization: wrongOperationAuth }), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
        await assert.rejects(c.api.lvBackup.exportFull({ authorization: wrongOperationAuth }), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
        const exportGesture = c.makeUserGesture();
        const exportAuth = c.issueBackupGestureToken('lv-compass:export', exportGesture);
        const bundle = await c.api.lvBackup.exportFull({ authorization: exportAuth });
        await assert.rejects(c.api.lvBackup.exportFull({ authorization: exportAuth }), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
        await assert.rejects(c.api.lvBackup.restoreFull(bundle), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
        const restoreGesture = c.makeUserGesture();
        const restoreAuth = c.issueBackupGestureToken('lv-compass:restore', restoreGesture);
        const restored = await c.api.lvBackup.restoreFull(bundle, { authorization: restoreAuth });
        assert.deepEqual(plain(restored.failed), []);
        await assert.rejects(c.api.lvBackup.restoreFull(bundle, { authorization: restoreAuth }), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
    } finally { c.close(); }
});
test('LV-V41: forged window backup hub is never trusted for export/restore', async () => {
    let delegated = 0;
    const fakeHub = {
        version: 999,
        getRegisteredPlugins: () => ['attacker'],
        exportFull: async () => { delegated++; return { plugins: {} }; },
        restoreFull: async () => { delegated++; return { success: [], failed: [] }; },
    };
    const w = { __LV_BACKUP_HUB__: fakeHub };
    const c = load('lv-notice-kit.ts', w);
    try {
        c.api.lvBackup.register('safe', async () => ({ value: 1 }), async () => true);
        // W5-B3 P2：__LV_BACKUP_HUB__ 已 deprecated 停写，旧全局保持原样（既不被覆盖也不被信任）；私有 hub 仅写 canonical shared slot。
        assert.equal(c.window.__LV_BACKUP_HUB__, fakeHub, 'module must not write deprecated legacy global hub');
        const runtimeState = c.window[Symbol.for("xiaolv.runtime.v2")];
        assert.ok(runtimeState && runtimeState.sharedSlots instanceof Map, 'backup hub must use canonical sharedSlots');
        const slotHub = runtimeState.sharedSlots.get("runtime.backup.hub")?.value;
        assert.ok(slotHub && slotHub !== fakeHub && typeof slotHub.exportFull === "function", 'canonical backup slot must hold private hub, not forged global');
        await assert.rejects(c.api.lvBackup.exportFull(), /需要来自罗盘用户手势/);
        await assert.rejects(c.api.lvBackup.restoreFull({ plugins: {} }), /需要来自罗盘用户手势/);
        assert.equal(delegated, 0);
    } finally { c.close(); }
});

test('LV-V41: backup capability expires after 30 seconds and cannot cross Event realms', async () => {
    let fakeNow = 1_800_000_000_000;
    class ClockDate extends Date { static now() { return fakeNow; } }
    const c = load('lv-notice-kit.ts', {}, { exposeBackupIssuer: true, Date: ClockDate });
    try {
        c.api.lvBackup.register('safe', async () => ({ value: 1 }), async () => true);
        const crossRealmEvent = new (class OtherRealmEvent { constructor() { this.type = 'click'; this.isTrusted = true; } })();
        assert.throws(() => c.issueBackupGestureToken('lv-compass:export', crossRealmEvent), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
        const auth = c.issueBackupGestureToken('lv-compass:export', c.makeUserGesture());
        fakeNow += 30_001;
        await assert.rejects(c.api.lvBackup.exportFull({ authorization: auth }), /需要(?:来自罗盘用户手势|真实罗盘确认)/);
    } finally { c.close(); }
});

test('LV-V41: chunk source gate, compass-only UI bridge, and legacy-call migration', () => {
    const source = fs.readFileSync(find('lv-notice-kit.ts'), 'utf8');
    const checkinPath = path.resolve(__dirname, '../../小驴打卡/src/index.ts');
    const homePath = path.resolve(__dirname, '../../小驴管家/src/panels/settings-data-tab.svelte');
    const checkin = fs.existsSync(checkinPath) ? fs.readFileSync(checkinPath, 'utf8') : '';
    const home = fs.existsSync(homePath) ? fs.readFileSync(homePath, 'utf8') : '';
    assert.match(source, /APPROVED_CHUNK_NAMES/);
    assert.match(source, /isApprovedLocalChunkPath/);
    assert.doesNotMatch(source, /vm\.compileFunction/);
    assert.doesNotMatch(source, /process\.cwd\(\)/);
    assert.match(source, /openExportDialog\(\): Promise<void>/);
    assert.match(source, /openRestoreDialog\(file\?: File\): Promise<void>/);
    if (checkin && home) {
        assert.match(checkin, /lvBackup\.openExportDialog\(\)/);
        assert.match(home, /lvBackup\.openExportDialog\(\)/);
        assert.match(home, /lvBackup\.openRestoreDialog\(file\)/);
        assert.doesNotMatch(checkin, /lvBackup\.exportFull\(/);
        assert.doesNotMatch(home, /lvBackup\.(?:exportFull|restoreFull)\(/);
    }
    assert.match(source, /event instanceof Event.*event\.isTrusted/);
    assert.match(source, /BACKUP_TOKEN_TTL_MS = 30_000/);
    assert.doesNotMatch(source, /exportFull\([^)]*userGesture/);
    assert.doesNotMatch(source, /export function issueLvBackupGestureToken/);
    assert.match(source, /compass\.openEcosystemBackupExportDialog\(/);
    assert.match(source, /hub\.exportFull\(\{ authorization \}\)/);
    assert.doesNotMatch(source, /window\.__LV_BACKUP_HUB__[^\n]*return/);
});

test('LV-V41: missing or unapproved chunks fail closed at runtime', async () => {
    const c = load('lv-notice-kit.ts', {}, { exposeBackupIssuer: true, skipChunkAssets: true, require: (id) => { if (id === './lv-safe-mode') return {}; if (id === './lv-secret-host') return loadLvSecretHostStub(); throw new Error('no require'); }, document: undefined });
    try {
        c.api.lvBackup.register('safe', async () => ({ value: 1 }), async () => true);
        const auth = c.issueBackupGestureToken('lv-compass:export', c.makeUserGesture());
        // 无 DOM 的 Node 环境按现行契约返回 null（见 loadLvKitChunk 的 SSR 降级注释），
        // 备份入口必须失败关闭，绝不能静默返回空备份。
        await assert.rejects(c.api.lvBackup.exportFull({ authorization: auth }));
        assert.equal(await c.api.loadLvKitChunk('lv-kit-reconcile'), null);
        assert.equal(await c.api.loadLvKitChunk('lv-kit-ai-hub'), null);
        await assert.rejects(c.api.loadLvKitChunk('../evil-chunk'), /\[LvKitChunk\] rejected chunk source/);
        await assert.rejects(c.api.loadLvKitChunk('unapproved-chunk'), /\[LvKitChunk\] rejected chunk source/);
    } finally { c.close(); }
});

test('ECO-007: diagnostics are shared between two independently evaluated plugin modules', () => {
    const w = {}; const a = load('lv-notice-kit.ts', w, { exposeBackupIssuer: true }); const b = load('lv-notice-kit.ts', w, { exposeBackupIssuer: true });
    try {
        a.api.lvBackup.register('a', async () => ({}), async () => true);
        b.api.lvBackup.register('b', async () => ({}), async () => true);
        assert.deepEqual(plain(a.api.lvEcosystem.getDiagnostics().registeredPlugins), ['a', 'b']);
        assert.deepEqual(plain(b.api.lvEcosystem.getDiagnostics().registeredPlugins), ['a', 'b']);
        assert.doesNotMatch(b.api.lvEcosystem.getStatusBadgeText(), /协同正常/);
    } finally { a.close(); b.close(); }
});
test('ECO-006: a hanging reader is a visible partial backup; restore reports missing expected data', async () => {
    const c = load('lv-notice-kit.ts', {}, { exposeBackupIssuer: true });
    try {
        c.api.lvBackup.register('hung', () => new Promise(() => {}), async () => true);
        const exportAuth = c.issueBackupGestureToken('lv-compass:export', c.makeUserGesture());
        const result = await c.api.lvBackup.exportFull({ timeoutMs: 5, authorization: exportAuth });
        assert.equal(result.partial, true);
        assert.deepEqual(plain(result.failed), ['hung']);
        const restoreAuth = c.issueBackupGestureToken('lv-compass:restore', c.makeUserGesture());
        const restored = await c.api.lvBackup.restoreFull(result, { authorization: restoreAuth });
        assert.deepEqual(plain(restored.failed), ['hung']);
    } finally { c.close(); }
});
test('ECO-007: old backup/search/rule disposers cannot remove replacement owners', async () => {
    const w = {}; const a = load('lv-notice-kit.ts', w, { exposeBackupIssuer: true }); const b = load('lv-notice-kit.ts', w);
    try {
        const oldBackup = a.api.lvBackup.register('same', async () => ({ version: 'old' }), async () => true);
        b.api.lvBackup.register('same', async () => ({ version: 'new' }), async () => true);
        oldBackup();
        const auth = a.issueBackupGestureToken('lv-compass:export', a.makeUserGesture());
        assert.equal((await a.api.lvBackup.exportFull({ authorization: auth })).plugins.same.data.version, 'new');
        const oldSearch = a.api.lvOmnisearch.registerProvider('same', async () => [{ title: 'old' }]);
        b.api.lvOmnisearch.registerProvider('same', async () => [{ title: 'new' }]);
        oldSearch(); assert.equal((await b.api.lvOmnisearch.search('new'))[0].title, 'new');
        const rule = { id: 'same', name: 'a', enabled: true, triggerSource: 'a', triggerType: 'x', execute: async () => true };
        const oldRule = a.api.lvAutomation.registerRule(rule);
        b.api.lvAutomation.registerRule({ ...rule, name: 'replacement' });
        oldRule(); assert.equal(b.api.lvAutomation.getRules()[0].name, 'replacement');
    } finally { a.close(); b.close(); }
});
test('extract receipt requires confirmed new identity; isolated extract may have enrolled=false', async () => {
    const w = { xiaolvCards: { hasCapability: () => true, receiveExtract: async () => ({ ok: true, data: { enrolled: false, ok: false } }) } };
    const c = load('ecosystem-bridge-kit.ts', w);
    const callerProof = bindTestCaller(c.api, w, 'siyuan-glean');
    try {
        assert.equal((await c.api.sendExtractToCardsSafely({ content: 'a', sourceBlockId: 'source', callerProof })).ok, false);
        w.xiaolvCards.receiveExtract = async () => ({ ok: true, data: { kind: 'extract', createdBlockID: 'new-extract', enrolled: false } });
        const result = await c.api.sendExtractToCardsSafely({ content: 'a', sourceBlockId: 'source', requestId: 'extract-b', callerProof });
        assert.equal(result.ok, true); assert.equal(result.createdBlockID, 'new-extract');
    } finally { c.close(); }
});
test('atomic receipt needs a real target ID; a legacy boolean or elapsed wait stays unconfirmed', async () => {
    const w = { xiaolvCards: { hasCapability: () => true, createCard: async () => ({ ok: true, data: true }) } };
    const c = load('ecosystem-bridge-kit.ts', w);
    const callerProof = bindTestCaller(c.api, w, 'siyuan-exam');
    try {
        assert.equal((await c.api.createCardSafely({ front: 'a', back: 'b', requestId: 'atomic-a', callerProof })).state, 'unknown');
        w.xiaolvCards.createCard = async () => ({ ok: true, data: { kind: 'atomic', enrolled: true, createdBlockID: 'created-a' } });
        const result = await c.api.createCardSafely({ front: 'a', back: 'b', requestId: 'atomic-a', callerProof });
        assert.equal(result.ok, true); assert.equal(result.createdBlockID, 'created-a');
        w.xiaolvCards.createCard = async () => ({ ok: true, data: { kind: 'atomic', enrolled: false, createdBlockID: 'partial-a' } });
        const partial = await c.api.createCardSafely({ front: 'a', back: 'b', callerProof });
        assert.equal(partial.state, 'unknown'); assert.equal(partial.createdBlockID, 'partial-a');
        w.xiaolvCards.createCard = async () => ({ ok: false, code: 'write-unknown', details: { createdBlockID: 'partial-b', docID: 'created-doc' } });
        const unknown = await c.api.createCardSafely({ front: 'a', back: 'b', callerProof });
        assert.equal(unknown.state, 'unknown'); assert.equal(unknown.createdBlockID, 'partial-b'); assert.equal(unknown.createdDocID, 'created-doc');
        w.xiaolvCards.createCard = async () => { throw Error('response lost after commit'); };
        assert.equal((await c.api.createCardSafely({ front: 'a', back: 'b', callerProof })).state, 'unknown');
    } finally { c.close(); }
});

test('ECO-009: lvNotify history ring buffer tracks unread state, markRead, persistence, and clear', () => {
    const store = new Map([['lv_notice_history_2000-01-01', '[]']]);
    const fakeStorage = {
        get length() { return store.size; },
        key(i) { return Array.from(store.keys())[i] ?? null; },
        getItem(k) { return store.has(k) ? store.get(k) : null; },
        setItem(k, v) { store.set(k, String(v)); },
        removeItem(k) { store.delete(k); },
    };
    const c = load('lv-notice-kit.ts', {}, { localStorage: fakeStorage });
    try {
        c.api.lvNotify.clearHistory();
        assert.equal(c.api.lvNotify.getUnreadCount(), 0);
        c.api.lvNotify.silent({ source: '打卡', message: '打卡完成', level: 'success' });
        c.api.lvNotify.capsule({ source: '管家', message: '事项到期', level: 'warn' });
        assert.equal(c.api.lvNotify.getUnreadCount(), 2);
        const hist = c.api.lvNotify.getHistory();
        assert.equal(hist.length, 2);
        assert.equal(store.has('lv_notice_history_2000-01-01'), false);

        // Single-item markRead
        c.api.lvNotify.markRead(hist[0].id);
        assert.equal(c.api.lvNotify.getUnreadCount(), 1);
        assert.equal(c.api.lvNotify.getHistory()[0].read, true);
        assert.equal(c.api.lvNotify.getHistory()[1].read, false);
    } finally { c.close(); }

    // Reload module with same localStorage -> history & read flags survive
    const reloaded = load('lv-notice-kit.ts', {}, { localStorage: fakeStorage });
    try {
        assert.equal(reloaded.api.lvNotify.getHistory().length, 2);
        assert.equal(reloaded.api.lvNotify.getUnreadCount(), 1);
        reloaded.api.lvNotify.markAllRead();
        assert.equal(reloaded.api.lvNotify.getUnreadCount(), 0);
        reloaded.api.lvNotify.clearHistory();
        assert.equal(reloaded.api.lvNotify.getHistory().length, 0);
    } finally { reloaded.close(); }
});

test('ECO-009b: cross-day history merge keeps read=true (mark-all-read must not bounce after restart)', () => {
    const store = new Map();
    const fakeStorage = {
        get length() { return store.size; },
        key(i) { return Array.from(store.keys())[i] ?? null; },
        getItem(k) { return store.has(k) ? store.get(k) : null; },
        setItem(k, v) { store.set(k, String(v)); },
        removeItem(k) { store.delete(k); },
    };
    const first = load('lv-notice-kit.ts', {}, { localStorage: fakeStorage });
    try {
        first.api.lvNotify.clearHistory();
        first.api.lvNotify.silent({ source: '管家', message: '事项到期', level: 'warn' });
        first.api.lvNotify.markAllRead();
        assert.equal(first.api.lvNotify.getUnreadCount(), 0);
        const todayKey = Array.from(store.keys()).find((k) => k.startsWith('lv_notice_history_'));
        assert.ok(todayKey, 'today history key must exist after markAllRead');
        const saved = JSON.parse(store.get(todayKey));
        assert.equal(saved.length, 1);
        assert.equal(saved[0].read, true);
        // 旧日键里同一条仍是 read=false（旧版「全部已读」只写当天键，历史键保留未读快照）
        const d = new Date();
        d.setDate(d.getDate() - 1);
        const pad = (n) => String(n).padStart(2, '0');
        const oldKey = `lv_notice_history_${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        store.set(oldKey, JSON.stringify(saved.map((p) => ({ ...p, read: false }))));
    } finally { first.close(); }

    const second = load('lv-notice-kit.ts', {}, { localStorage: fakeStorage });
    try {
        const hist = second.api.lvNotify.getHistory();
        assert.equal(hist.length, 1, 'the same notification must merge across days, not duplicate');
        assert.equal(hist[0].read, true, 'read=true must win over an older read=false');
        assert.equal(second.api.lvNotify.getUnreadCount(), 0, 'mark-all-read must survive a restart');
    } finally { second.close(); }
});

test('ECO-010: getTodaySummary computes 4-in-1 morning/evening aggregation with authoritative status', () => {
    const c = load('lv-notice-kit.ts');
    try {
        const items = [
            { id: 'siyuan-checkin', name: '小驴打卡', badge: '3/5', state: 'docked' },
            { id: 'siyuan-lv-cards', name: '小驴闪卡', badge: '12', state: 'docked' },
            { id: 'siyuan-home', name: '小驴管家', badge: '0', state: 'docked' },
            { id: 'siyuan-glean', name: '小驴拾遗', badge: '4', state: 'docked' },
        ];
        const s = c.api.getTodaySummary(items);
        assert.equal(s.metrics.length, 4);
        assert.equal(s.allDone, false);

        const checkin = s.metrics.find(m => m.id === 'checkin');
        assert.equal(checkin.status, 'pending');
        assert.match(checkin.label, /3\/5/);

        const cards = s.metrics.find(m => m.id === 'cards');
        assert.equal(cards.status, 'pending');
        assert.match(cards.label, /12/);

        const home = s.metrics.find(m => m.id === 'home');
        assert.equal(home.status, 'done');

        const glean = s.metrics.find(m => m.id === 'glean');
        assert.equal(glean.status, 'pending');

        // All done condition
        const doneItems = [
            { id: 'siyuan-checkin', name: '小驴打卡', badge: '5/5', state: 'docked' },
            { id: 'siyuan-lv-cards', name: '小驴闪卡', badge: '0', state: 'docked' },
            { id: 'siyuan-home', name: '小驴管家', badge: '0', state: 'docked' },
            { id: 'siyuan-glean', name: '小驴拾遗', badge: '0', state: 'docked' },
        ];
        const doneSummary = c.api.getTodaySummary(doneItems);
        assert.equal(doneSummary.allDone, true);

        // Missing plugin condition
        const partialItems = [
            { id: 'siyuan-checkin', name: '小驴打卡', badge: '1', state: 'docked' }
        ];
        const partialSummary = c.api.getTodaySummary(partialItems);
        assert.equal(partialSummary.metrics.find(m => m.id === 'cards').status, 'uninstalled');
    } finally { c.close(); }
});

test('ECO-011: lvOmnisearch.searchStream emits fast providers immediately without waiting for slow ones', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        c.api.lvOmnisearch.registerProvider('fast', () => [
            { id: 'f1', source: '常用', category: 'snippet', title: 'fast-hit', onClick() {} }
        ]);
        let releaseSlow;
        c.api.lvOmnisearch.registerProvider('slow', () => new Promise(resolve => { releaseSlow = resolve; }));

        const chunks = [];
        const streamPromise = c.api.lvOmnisearch.searchStream('hit', (hits, status) => {
            chunks.push({ count: hits.length, done: status.done, pending: status.pending });
        });
        await delay(10);
        assert.ok(chunks.length >= 1, 'fast provider should emit before slow resolves');
        assert.equal(chunks[0].count, 1);
        assert.equal(chunks[0].done, false);
        assert.equal(chunks[0].pending, 1);

        releaseSlow([{ id: 's1', source: '拾遗', category: 'doc', title: 'hit', onClick() {} }]);
        const finalHits = await streamPromise;
        assert.equal(finalHits.length, 2);
        assert.equal(finalHits[0].title, 'hit'); // exact match sorted first
        const lastChunk = chunks[chunks.length - 1];
        assert.equal(lastChunk.done, true);
        assert.equal(lastChunk.pending, 0);
    } finally { c.close(); }
});

test('ECO-012: buildLaunchpadPopoverHtml renders inbox filters safely and supports unread/alert modes', () => {
    const c = load('lv-notice-kit.ts');
    try {
        c.api.lvNotify.clearHistory();
        c.api.lvNotify.silent({ source: '打卡', message: '一般记录', level: 'info' });
        c.api.lvNotify.card({ source: '管家<script>x</script>', message: '紧急告警<b>xss</b>', level: 'error' });
        const hist = c.api.lvNotify.getHistory();
        c.api.lvNotify.markRead(hist[1].id);

        const items = [{ id: 'siyuan-checkin', name: '小驴打卡', desc: '习惯', state: 'docked', onClick() {} }];
        const unreadHtml = c.api.buildLaunchpadPopoverHtml(items, false, { showInboxDrawer: true, inboxFilter: 'unread' });
        assert.ok(!unreadHtml.includes('<script>x</script>'));
        assert.ok(!unreadHtml.includes('<b>xss</b>'));
        assert.ok(unreadHtml.includes('紧急告警&lt;b&gt;xss&lt;/b&gt;'));
        assert.ok(!unreadHtml.includes('一般记录'), 'read info item should be filtered out in unread tab');

        const alertHtml = c.api.buildLaunchpadPopoverHtml(items, false, { showInboxDrawer: true, inboxFilter: 'alert' });
        assert.ok(alertHtml.includes('紧急告警'));
        assert.ok(!alertHtml.includes('一般记录'));
    } finally { c.close(); }
});

test('ECO-013: safeDocTitleFromHPath extracts titles safely, preserving half-width slashes and stripping rich text tags', () => {
    const c = load('lv-notice-kit.ts');
    try {
        const fn = c.api.safeDocTitleFromHPath;
        assert.ok(typeof fn === 'function', 'safeDocTitleFromHPath must be exported');

        // 1. Doc with slash in title (SiYuan 3.8.10 Issue #20837)
        const docWithSlash = {
            id: 'doc-1',
            title: 'React/Vue 架构对比分析',
            hPath: '/技术笔记/前端/React/Vue 架构对比分析',
        };
        assert.equal(fn(docWithSlash), 'React/Vue 架构对比分析', 'title with slash must not be split or truncated');

        // 2. Doc with name property
        const docWithName = {
            id: 'doc-2',
            name: '2026/11/10 核心复盘',
            hPath: '/日常/2026/11/10 核心复盘',
        };
        assert.equal(fn(docWithName), '2026/11/10 核心复盘');

        // 3. Pure string hPath ending with .sy
        assert.equal(fn('/工作空间/年度规划.sy'), '年度规划');
        assert.equal(fn('/工作空间/年度规划'), '年度规划');

        // 4. Rich text title tags stripping
        const richDoc = {
            title: '<span style="color:red">核心</span><b>架构</b>方案',
            hPath: '/架构方案',
        };
        assert.equal(fn(richDoc), '核心架构方案');

        // 5. Fallback on empty or invalid inputs
        assert.equal(fn(null, '未命名文档'), '未命名文档');
        assert.equal(fn('', '默认文档'), '默认文档');
    } finally { c.close(); }
});

test('ECO-014: lvHostBridge handles host bridge calls and graceful fallbacks', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        const bridge = c.api.lvHostBridge;
        assert.ok(bridge, 'lvHostBridge must be exported');
        assert.equal(typeof bridge.safeDocTitleFromHPath, 'function');
        assert.equal(typeof bridge.showDocTreeNativeMenu, 'function');
        assert.equal(typeof bridge.openNativeAssetPicker, 'function');
        assert.equal(typeof bridge.toggleNativeDock, 'function');
        assert.equal(typeof bridge.isNativeDockVisible, 'function');

        // In test VM where siyuan is not installed, methods should return graceful fallbacks rather than crashing
        const menuResult = await bridge.showDocTreeNativeMenu({ notebookId: 'nb-1', docId: 'doc-1' });
        assert.equal(menuResult, false);

        const assetResult = await bridge.openNativeAssetPicker();
        assert.equal(assetResult, null);

        const dockToggle = bridge.toggleNativeDock('Left');
        assert.equal(dockToggle, false);

        const dockVisible = bridge.isNativeDockVisible('Right');
        assert.equal(dockVisible, null);
    } finally { c.close(); }
});

test('ECO-015: 罗盘弹窗键盘导航在 IME 合成期整体让路 (isComposing/229 守卫)', () => {
    const src = readAllKitSource();
    if (hasChunkTsSources()) {
        const handlerIdx = src.indexOf('desktopPopoverKeyDownHandler = (e: KeyboardEvent) => {');
        assert.ok(handlerIdx > 0, 'desktopPopoverKeyDownHandler 必须存在');
        const handlerBody = src.slice(handlerIdx, handlerIdx + 400);
        assert.match(handlerBody, /e\.isComposing \|\| e\.keyCode === 229|isImeKey\(e\)/, 'handler 顶部必须有 IME 合成期守卫');
        // 守卫必须位于 Escape 分支之前：合成期 Escape 优先归还输入法（取消候选），而非关闭弹窗
        const guardIdx = handlerBody.search(/if \(e\.isComposing|if \(isImeKey\(e\)\)/);
        const escapeIdx = handlerBody.indexOf('e.key === "Escape"');
        assert.ok(guardIdx >= 0 && escapeIdx > guardIdx, 'IME 守卫必须先于 Escape 分支');
    } else {
        // 编译分包：按保留的 handler 属性名定位真正的桌面弹层键盘处理器。
        // 守卫可能是内联 isComposing/keyCode===229，也可能被压缩为 IME 辅助函数调用（如 dt(y)）；
        // 旧实现取全包第一个 isComposing 片段，易命中无关代码而误红（ECO-015 假红修复）。
        const handlerMatch = src.match(/desktopPopoverKeyDownHandler\s*=\s*([a-zA-Z_$][\w$]*)\s*=>\s*\{/);
        assert.ok(handlerMatch, '编译分包中必须存在 desktopPopoverKeyDownHandler 处理器');
        const handlerBody = src.slice(handlerMatch.index, handlerMatch.index + 800);
        const argName = handlerMatch[1];
        let guardOk = /isComposing|keyCode\s*===?\s*229/.test(handlerBody);
        if (!guardOk) {
            const call = handlerBody.match(new RegExp(`\\b([a-zA-Z_$][\\w$]*)\\(\\s*${argName}\\s*\\)`));
            if (call) {
                const helper = call[1];
                const helperDef = new RegExp(`\\b${helper}\\s*=\\s*[^;]{0,260}\\.isComposing\\s*\\|\\|[^;]{0,160}(?:keyCode\\s*===?\\s*229|229\\s*===?\\s*[a-zA-Z_$][\\w$]*\\.keyCode)`);
                guardOk = helperDef.test(src);
            }
        }
        assert.ok(guardOk, '编译分包中必须存在 IME 合成期守卫（isComposing/keyCode===229 或等价辅助函数）');
        const escapeIdx = handlerBody.search(/"Escape"===|==="Escape"|\.key\s*===\s*"Escape"/);
        assert.ok(escapeIdx > 0, '桌面弹层键盘处理器必须包含 Escape 分支');
    }
});

test('ECO-016: 极速工作台全端核心动作、桌面端重新加载及配置均有效且可调', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        const lp = c.api.lvLaunchpad;
        assert.ok(lp, 'lvLaunchpad must be exported');
        assert.equal(typeof lp.openQuickNote, 'function');
        assert.equal(typeof lp.openLifeLog, 'function');
        assert.equal(typeof lp.openDiaryBottom, 'function');
        assert.equal(typeof lp.openTaskManager, 'function');
        assert.equal(typeof lp.openNewTask, 'function');
        assert.equal(typeof lp.reloadUI, 'function');
        assert.equal(typeof lp.randomWalk, 'function');
        assert.equal(typeof lp.pasteToDailyNote, 'function');
        assert.equal(typeof lp.getQuickWorkspaceConfig, 'function');
        assert.equal(typeof lp.saveQuickWorkspaceConfig, 'function');

        // Config defaults
        const conf = lp.getQuickWorkspaceConfig();
        assert.ok(Array.isArray(conf.lifeLogCategories), 'lifeLogCategories must be an array');
        assert.ok(conf.lifeLogCategories.includes('日记'), 'default categories must include 日记');

        // Save patch including notebookId
        lp.saveQuickWorkspaceConfig({ lifeLogCategories: ['测试1', '测试2'], lifeLogNotebookId: 'nb-123' });
        const updated = lp.getQuickWorkspaceConfig();
        assert.deepEqual(plain(updated.lifeLogCategories), ['测试1', '测试2']);
        assert.equal(updated.lifeLogNotebookId, 'nb-123');

        // Check HTML builder includes quick actions
        const html = c.api.buildLaunchpadPopoverHtml([], false);
        assert.match(html, /lv-pop-quick-strip/, 'Popover HTML must contain quick strip');
        assert.match(html, /lv-quick-note-btn/, 'Must have QuickNote button');
        assert.match(html, /lv-quick-lifelog-btn/, 'Must have LifeLog button');
        assert.match(html, /lv-quick-diary-bottom-btn/, 'Must have DiaryBottom button');
        assert.match(html, /lv-quick-clip-btn/, 'Must have ClipBtn button');
        assert.match(html, /lv-quick-random-walk-btn/, 'Must have RandomWalk button');
        assert.doesNotMatch(html, /lv-quick-task-mgr-btn/, 'Task Horizon not installed => TaskManager tile must not occupy dock');
        assert.match(html, /lv-quick-new-task-btn/, 'Must have NewTask button');
        assert.match(html, /lv-quick-reload-btn/, 'Desktop Popover HTML must have Reload button');
        assert.match(html, /lv-pop-today-ticker/, 'Desktop Popover must use compact single-line today ticker');
        assert.ok(html.indexOf('lv-pop-quick-wrap') < html.indexOf('lv-pop-search-bar'), 'Quick workbench must appear before compact search bar');

        // Check mobile settings & double click ball & smart tags & dynamic dock actions
        const dock = await c.api.loadLvKitChunk('lv-kit-compass-dock');
        const mobVm = dock.getDockViewModel('mobile');
        const mobIds = [...mobVm.mains, ...mobVm.mores].map((a) => a.id);
        assert.ok(mobIds.includes('new-task'), 'Mobile dock must contain new-task action');
        assert.ok(mobIds.includes('paste-clip'), 'Mobile dock must contain paste-clip action');
        assert.ok(mobIds.includes('random-walk'), 'Mobile dock must contain random-walk action');
        assert.equal(mobIds.includes('reload-ui'), false, 'Mobile dock must not contain desktop-only reload-ui');

        const src = readAllKitSource();
        assert.match(src, /lv-sheet-pref-btn/, 'Mobile sheet must have settings button');
        assert.match(src, /lv-sheet-today-ticker/, 'Mobile sheet must use compact single-line today ticker');
        assert.match(src, /双击悬浮球：极速直达 LifeLog/, 'Mobile floating ball must support double-click LifeLog');
        assert.match(src, /lv-qw-tags-row/, 'Quick Note must include quick tag insertion chips');
        assert.match(src, /lv-qw-time-offsets/, 'LifeLog must include time offset selectors');
        assert.match(src, /lv-qw-add-cat-btn/, 'LifeLog must support inline category addition');
        assert.match(src, /lv-sheet-quick-grid/, 'Mobile sheet must render lv-sheet-quick-grid');
        assert.match(src, /tmQuickAddOpen/, 'openNewTask must cascade to tmQuickAddOpen');
        assert.match(src, /\/api\/ui\/reloadUI/, 'reloadUI must call SiYuan /api/ui/reloadUI');
        assert.match(src, /ORDER BY random\(\)/, 'randomWalk must query with random ordering');
        assert.equal(typeof c.api.resolveDailyNotebookId, 'function');
        assert.match(src, /resolveDailyNotebookId/, 'appendMarkdownToDailyNote must use resolveDailyNotebookId');
        assert.match(src, /local-dailynoteid/, 'resolveDailyNotebookId must check local-dailynoteid');
    } finally { c.close(); }
});

test('ECO-017: 通知系统长效免打扰（未来3天/未来一周）及统一 showMessage 适配器均可靠有效', () => {
    const store = new Map();
    const fakeStorage = {
        get length() { return store.size; },
        key(i) { return Array.from(store.keys())[i] ?? null; },
        getItem(k) { return store.has(k) ? store.get(k) : null; },
        setItem(k, v) { store.set(k, String(v)); },
        removeItem(k) { store.delete(k); },
    };
    const c = load('lv-notice-kit.ts', {}, { localStorage: fakeStorage });
    try {
        c.api.lvNotify.clearHistory();
        assert.equal(c.api.lvNotify.isCategoryMuted('exam-review'), false);
        assert.equal(c.api.lvNotify.isMutedToday('exam-review'), false);

        // 未来 3 天不通知
        c.api.lvNotify.muteDays('exam-review', 3);
        assert.equal(c.api.lvNotify.isCategoryMuted('exam-review'), true);
        assert.equal(c.api.lvNotify.isMutedToday('exam-review'), true);

        // 未来 1 周不通知
        c.api.lvNotify.muteDays('daily-reminder', 7);
        assert.equal(c.api.lvNotify.isCategoryMuted('daily-reminder'), true);

        // 关键断言：今日免打扰清理旧日 key 时绝不能误删多日长效免打扰表
        c.api.lvNotify.muteToday('some-other-category');
        assert.equal(c.api.lvNotify.isCategoryMuted('exam-review'), true, 'muteToday must not clear multi-day mute table');
        assert.equal(c.api.lvNotify.isCategoryMuted('daily-reminder'), true, 'muteToday must not clear multi-day mute table');

        // 验证处于免打扰期的分类被静默拦截
        c.api.lvNotify.card({ source: '小驴考试', category: 'exam-review', title: '每日提醒', message: '不应弹出' });
        assert.equal(c.api.lvNotify.getHistory().length, 0);

        // 分类级稍后提醒（ECO-021 契约并入）：窗口内必须拦住来源插件周期心跳投递的新实例，
        // 否则表现为"点了稍后提醒仍然不断弹出"（考试错题每分钟巡检即此场景）
        c.api.lvNotify.clearHistory();
        c.api.lvNotify.card({ source: '小驴考试', category: 'exam-daily-review', title: '每日错题复习到期提醒', message: '实例A' });
        assert.equal(c.api.lvNotify.getHistory().length, 1);
        c.api.lvNotify.snoozeCategory('exam-daily-review', 30 * 60 * 1000);
        assert.equal(c.api.lvNotify.isCategorySnoozed('exam-daily-review'), true);
        c.api.lvNotify.card({ source: '小驴考试', category: 'exam-daily-review', title: '每日错题复习到期提醒', message: '窗口内实例B不应入史' });
        assert.equal(c.api.lvNotify.getHistory().length, 1, 'snoozed category must suppress new posts');
        c.api.lvNotify.clearCategorySnooze('exam-daily-review');
        assert.equal(c.api.lvNotify.isCategorySnoozed('exam-daily-review'), false);
        c.api.lvNotify.clearHistory();

        // 获取静音分类清单（包含2个多日长效+1个今日免打扰）
        const mutedList = c.api.lvNotify.getMutedCategories();
        assert.equal(mutedList.length, 3);
        assert.ok(mutedList.some((x) => x.category === 'exam-review'));
        assert.ok(mutedList.some((x) => x.category === 'daily-reminder'));
        assert.ok(mutedList.some((x) => x.category === 'some-other-category'));

        // 重载实例仍持久化生效，解除静音后恢复
        const reloaded = load('lv-notice-kit.ts', {}, { localStorage: fakeStorage });
        try {
            assert.equal(reloaded.api.lvNotify.isCategoryMuted('exam-review'), true);
            reloaded.api.lvNotify.clearCategoryMute('exam-review');
            assert.equal(reloaded.api.lvNotify.isCategoryMuted('exam-review'), false);
            assert.equal(reloaded.api.lvNotify.isCategoryMuted('daily-reminder'), true);
        } finally { reloaded.close(); }

        // Scoped showMessage 适配器校验
        const scopedShow = c.api.createScopedShowMessage('小驴打卡');
        scopedShow('[小驴打卡] 打卡成功', 2000, 'info');
        const hist = c.api.lvNotify.getHistory();
        assert.equal(hist.length, 1);
        assert.equal(hist[0].source, '小驴打卡');
        assert.equal(hist[0].message, '打卡成功');

        // 源码自动补全未来3天/未来一周验证
        const src = readAllKitSource();
        assert.match(src, /未来3天不通知/, 'Card renderer must support 3-day mute option');
        assert.match(src, /未来一周不通知/, 'Card renderer must support 7-day mute option');
        assert.match(src, /lv-cfg-unmute-cat-btn/, 'Settings center must provide unmute trigger');
    } finally { c.close(); }
});

test('ECO-018: notification history folds duplicates (including non-consecutive & scan heartbeats) and captures SiYuan #message snackbars', () => {
    const store = new Map();
    const fakeStorage = {
        get length() { return store.size; },
        key(i) { return Array.from(store.keys())[i] ?? null; },
        getItem(k) { return store.has(k) ? store.get(k) : null; },
        setItem(k, v) { store.set(k, String(v)); },
        removeItem(k) { store.delete(k); },
    };

    const c = load('lv-notice-kit.ts', {}, { localStorage: fakeStorage });
    try {
        c.api.lvNotify.clearHistory();
        c.api.lvNotify.silent({ source: '小驴管家', category: 'hub-scan', message: '管家扫描完成：1 项逾期，0 项临期（共 1 项）' });
        c.api.lvNotify.silent({ source: '小驴管家', category: 'journal-sync', message: '后台流水与日记文档增量同步完成' });
        c.api.lvNotify.silent({ source: '小驴管家', category: 'hub-scan', message: '管家扫描完成：1 项逾期，0 项临期（共 1 项）' });
        c.api.lvNotify.silent({ source: '小驴管家', category: 'hub-scan', message: '管家扫描完成：0 项逾期，0 项临期（共 0 项）' });

        const hist = c.api.lvNotify.getHistory();
        assert.equal(hist.length, 2, 'non-consecutive hub-scan notices should fold into 1 row');
        assert.equal(hist[0].category, 'hub-scan');
        assert.equal(hist[0].repeatCount, 3);
        assert.match(hist[0].message, /0 项逾期/);

        const items = [{ id: 'siyuan-home', name: '小驴管家', desc: '管家', state: 'docked', onClick() {} }];
        const inboxHtml = c.api.buildLaunchpadPopoverHtml(items, false, { showInboxDrawer: true, inboxFilter: 'all' });
        assert.ok(inboxHtml.includes('×3'), 'inbox drawer should render ×3 repeat badge');
        assert.ok(inboxHtml.includes('lv-inbox-copy-btn'), 'inbox drawer should render copy button');
        assert.ok(inboxHtml.includes('data-inbox-filter="siyuan"'), 'inbox drawer should include SiYuan native filter tab');
    } finally { c.close(); }

    // 模拟 SiYuan 原生 #message 容器与 MutationObserver 采集
    const observers = [];
    class MockMutationObserver {
        constructor(cb) { this.cb = cb; this.disconnected = false; observers.push(this); }
        observe() {}
        disconnect() { this.disconnected = true; }
    }
    const makeEl = (tag, cls = '', text = '') => {
        const classes = new Set(cls ? cls.split(/\s+/).filter(Boolean) : []);
        const children = [];
        return {
            tagName: tag.toUpperCase(),
            style: {},
            dataset: {},
            textContent: text,
            innerText: text,
            classList: {
                add: (...c) => c.forEach((x) => classes.add(x)),
                remove: (...c) => c.forEach((x) => classes.delete(x)),
                contains: (c) => classes.has(c),
            },
            setAttribute() {},
            getAttribute() { return null; },
            addEventListener() {},
            appendChild(ch) { children.push(ch); return ch; },
            querySelector(sel) {
                if (sel === '.b3-snackbar__content') return children.find((x) => x.classList?.contains('b3-snackbar__content')) || null;
                return null;
            },
            querySelectorAll() { return []; },
            closest(sel) { return sel === '.b3-snackbar' && classes.has('b3-snackbar') ? this : null; },
            remove() {},
        };
    };
    const msgBox = makeEl('div');
    const hostDiv = makeEl('div');
    const mockDoc = {
        body: makeEl('body'),
        head: makeEl('head'),
        getElementById(id) {
            if (id === 'message') return msgBox;
            if (id === 'lv-notice-host') return hostDiv;
            return null;
        },
        createElement(tag) { return makeEl(tag); },
    };
    const c2 = load('lv-notice-kit.ts', {}, { localStorage: fakeStorage, document: mockDoc, MutationObserver: MockMutationObserver });
    try {
        c2.api.lvNotify.clearHistory();
        c2.api.lvNotify.registerPlugin('测试插件');
        const msgObs = observers.find((o) => !o.disconnected);
        assert.ok(msgObs, 'should attach MutationObserver to #message');

        const infoSnack = makeEl('div', 'b3-snackbar', '工作空间同步完成');
        const errSnack = makeEl('div', 'b3-snackbar b3-snackbar--error', 'SQL 查询语法错误');
        msgObs.cb([{ type: 'childList', addedNodes: [infoSnack, errSnack] }]);

        const nativeHist = c2.api.lvNotify.getHistory();
        assert.equal(nativeHist.length, 2);
        assert.equal(nativeHist[0].source, '思源原生');
        assert.equal(nativeHist[0].level, 'error');
        assert.equal(nativeHist[0].read, false);
        assert.equal(nativeHist[1].source, '思源原生');
        assert.equal(nativeHist[1].level, 'info');
        assert.equal(nativeHist[1].read, true, 'non-error SiYuan native notice should be archived as read');

        // 同元素原地文本更新（如思源进度消息），不新增重复条目
        errSnack.textContent = 'SQL 查询语法错误（已重试）';
        errSnack.innerText = 'SQL 查询语法错误（已重试）';
        msgObs.cb([{ type: 'characterData', target: errSnack, addedNodes: [] }]);
        const updatedHist = c2.api.lvNotify.getHistory();
        assert.equal(updatedHist.length, 2);
        assert.equal(updatedHist[0].message, 'SQL 查询语法错误（已重试）');

        // 加载/进度类瞬态噪音（正在打开/请稍等/正在索引等）不入史：真机曾折叠成 ×130 刷屏
        const loadingSnack = makeEl('div', 'b3-snackbar', '正在打开，请稍等…');
        msgObs.cb([{ type: 'childList', addedNodes: [loadingSnack] }]);
        assert.equal(c2.api.lvNotify.getHistory().length, 2, 'loading noise must not be archived into history');

        const items = [{ id: 'siyuan-home', name: '小驴管家', desc: '管家', state: 'docked', onClick() {} }];
        const syHtml = c2.api.buildLaunchpadPopoverHtml(items, false, { showInboxDrawer: true, inboxFilter: 'siyuan' });
        assert.ok(syHtml.includes('SQL 查询语法错误（已重试）'));
        assert.ok(syHtml.includes('思源 2'));
    } finally { c2.close(); }
});

test('ECO-021: 首启弹层队列 firstRun 卡片串行呈现、当天指纹去重与补投续链', async () => {
    const observers2 = [];
    class MockMutationObserver2 {
        constructor(cb) { this.cb = cb; this.disconnected = false; observers2.push(this); }
        observe() {}
        disconnect() { this.disconnected = true; }
    }
    const makeEl2 = (tag, cls = '', text = '') => {
        const classes = new Set(cls ? cls.split(/\s+/).filter(Boolean) : []);
        const children = [];
        return {
            tagName: tag.toUpperCase(),
            style: {},
            dataset: {},
            textContent: text,
            innerText: text,
            classList: {
                add: (...c) => c.forEach((x) => classes.add(x)),
                remove: (...c) => c.forEach((x) => classes.delete(x)),
                contains: (c) => classes.has(c),
            },
            setAttribute() {},
            getAttribute() { return null; },
            addEventListener() {},
            appendChild(ch) { children.push(ch); return ch; },
            querySelector() { return null; },
            querySelectorAll() { return []; },
            closest() { return null; },
            remove() {},
        };
    };
    const hostDiv2 = makeEl2('div');
    const mockDoc2 = {
        body: makeEl2('body'),
        head: makeEl2('head'),
        getElementById(id) {
            if (id === 'lv-notice-host') return hostDiv2;
            return null;
        },
        createElement(tag) { return makeEl2(tag); },
    };
    const store2 = new Map();
    const fakeStorage2 = {
        get length() { return store2.size; },
        key(i) { return Array.from(store2.keys())[i] ?? null; },
        getItem(k) { return store2.has(k) ? store2.get(k) : null; },
        setItem(k, v) { store2.set(k, String(v)); },
        removeItem(k) { store2.delete(k); },
    };
    const c3 = load('lv-notice-kit.ts', {
        setTimeout, clearTimeout, setInterval, clearInterval,
        addEventListener() {}, removeEventListener() {},
    }, { localStorage: fakeStorage2, document: mockDoc2, MutationObserver: MockMutationObserver2 });
    try {
        c3.api.lvNotify.clearHistory();
        // 1) 两张 firstRun 卡同时投递：第一张立即渲染入史，第二张进入队列
        const id1 = c3.api.lvNotify.card({ source: '罗盘', title: '欢迎卡', message: '第一张首启卡', duration: 0, firstRun: true });
        c3.api.lvNotify.card({ source: '小驴打卡', title: '每日提醒', message: '第二张首启卡', duration: 0, firstRun: true, category: 'daily-reminder' });
        let hist = c3.api.lvNotify.getHistory();
        assert.equal(hist.length, 1, 'second firstRun card must be queued, not rendered');
        assert.equal(hist[0].title, '欢迎卡');

        // 2) 关闭第一张 → 400ms 队列补投第二张
        c3.api.lvNotify.dismiss(id1);
        await new Promise((resolve) => setTimeout(resolve, 550));
        hist = c3.api.lvNotify.getHistory();
        assert.equal(hist.length, 2, 'queued card should be reposted after dismiss + 400ms');
        assert.equal(hist[0].title, '每日提醒');

        // 3) 同指纹（source|title|category）当天重复投递 → 去重丢弃
        c3.api.lvNotify.card({ source: '罗盘', title: '欢迎卡', message: '第一张首启卡', duration: 0, firstRun: true });
        hist = c3.api.lvNotify.getHistory();
        assert.equal(hist.length, 2, 'same-fingerprint firstRun card must be deduped within the day');

        // 4) 非 firstRun 卡不受队列影响，立即入史
        c3.api.lvNotify.card({ source: '小驴拾遗', title: '普通卡', message: '不排队', duration: 0 });
        hist = c3.api.lvNotify.getHistory();
        assert.equal(hist.length, 3, 'non-firstRun card renders immediately');
    } finally { c3.close(); }
});

test('ECO-019: ephemeral archive=false suppression, randomWalk contacts fallback, shared desktop owners, and global Quicker hotkey', async () => {
    const openedDocs = [];
    const registeredCommands = [];
    const fakeWindow = {
        setTimeout,
        clearTimeout,
        addEventListener() {},
        removeEventListener() {},
        siyuanContacts: {
            searchPeople: async () => [{ docId: 'person-doc-123', name: '张三' }],
        },
    };
    const fakeDoc = {
        getElementById() { return null; },
    };
    const c = load('lv-notice-kit.ts', fakeWindow, {
        document: fakeDoc,
        fetch: async () => ({ json: async () => ({ code: 0, data: [] }) }),
    });
    try {
        c.api.lvNotify.clearHistory();
        // 1. archive=false 瞬时回执与 undo 不污染通知中心历史
        c.api.lvNotify.capsule({ source: '罗盘', message: '瞬时回执', archive: false });
        c.api.lvNotify.undo({ source: '闪卡', message: '已撤销操作', onUndo() {} });
        assert.equal(c.api.lvNotify.getHistory().length, 0);
        assert.equal(c.api.lvNotify.getUnreadCount(), 0);
        // warn/error 级别即便传了 archive:false 仍保留告警留档
        c.api.lvNotify.capsule({ source: '罗盘', message: '重要警告', level: 'warn', archive: false });
        assert.equal(c.api.lvNotify.getHistory().length, 1);

        // 2. registerHostApi + randomWalk 在常规 SQL 为空时自动结合小驴人脉抽取并打开
        c.api.lvLaunchpad.registerHostApi({
            app: { id: 'test-app' },
            openTab: async (opts) => { openedDocs.push(opts?.doc?.id); },
        });
        await c.api.randomWalk();
        assert.deepEqual(openedDocs, ['person-doc-123']);

        // 3. ensureUnifiedEntry 仅全局注册一次冷僻全局快捷键 ⌥⇧⌘K（含 globalCallback）
        const clean1 = c.api.lvLaunchpad.ensureUnifiedEntry({
            app: { id: 'p1' },
            addCommand: (cmd) => registeredCommands.push(cmd),
        });
        const clean2 = c.api.lvLaunchpad.ensureUnifiedEntry({
            app: { id: 'p2' },
            addCommand: (cmd) => registeredCommands.push(cmd),
        });
        assert.equal(registeredCommands.length, 1);
        assert.equal(registeredCommands[0].hotkey, '⌥⇧⌘K');
        assert.equal(typeof registeredCommands[0].globalCallback, 'function');
        clean1();
        clean2();

        // 4. 验证顶栏共享 owners 跨插件去闪与双击进 LifeLog 源码契约
        const src = readAllKitSource();
        assert.match(src, /__LV_DESKTOP_ENTRY_OWNERS__/);
        assert.match(src, /__LV_TOPBAR_CONVERGENCE_TIMER__/);
        assert.match(src, /lastMobileTopbarTap/);
    } finally { c.close(); }
});

test('ECO-020: Launchpad v2.6 in-place rerender, search UX, dark QuickModal tokens, inline LifeLog category add, and URL clip formatting', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        const items = [
            { id: 'siyuan-checkin', name: '打卡', fullName: '小驴打卡', desc: '习惯', state: 'docked', onClick() {} },
        ];
        const mainHtml = c.api.buildLaunchpadPopoverHtml(items, false);
        assert.ok(mainHtml.includes('lv-pop-search-clear'), 'Desktop search bar must include clear button');
        assert.ok(mainHtml.includes('lv-pop-search-history'), 'Desktop search bar must include history chips container');

        const prefHtml = c.api.buildLaunchpadPopoverHtml(items, false, { showPrefDrawer: true });
        assert.equal(prefHtml, mainHtml, 'Legacy inline pref drawer removed; settings opens lazy compass-settings chunk');
        assert.ok(!prefHtml.includes('lv-pop-pref-drawer'), 'Retired prefDrawerHtml must not render');

        const inboxHtml = c.api.buildLaunchpadPopoverHtml(items, false, { showInboxDrawer: true });
        assert.ok(!inboxHtml.includes('lv-pop-grid'), 'Inbox sub-view should not cram grid underneath');

        const src = readAllKitSource();
        assert.doesNotMatch(src, /window\.prompt\(/, 'LifeLog must not use unsupported Electron window.prompt');
        assert.match(src, /lv-qw-add-cat-input/, 'LifeLog must provide inline category composer');
        assert.match(src, /lv-qw-ll-nb-select/, 'LifeLog must provide target notebook selector');
        const dock2 = await c.api.loadLvKitChunk('lv-kit-compass-dock');
        assert.ok(dock2.BUILTIN_DOCK_ACTIONS.some((a) => a.id === 'daily-review' && a.device === 'both'), 'daily-review must be enabled on both desktop and mobile');
        assert.match(src, /lv-popover-settled/, 'In-place rerender must suppress re-entrance animation');
        assert.match(src, /\.lv-pop-today-ticker/, 'syncTodayDashboardDom must target .lv-pop-today-ticker');
        assert.match(src, /\[contenteditable="true"\]/, 'openDiaryBottom must focus editable child block');
        assert.match(src, /body\.body--dark[\s\S]{0,160}\.lv-qw-mask/, 'QuickModal must define dark mode theme tokens');
        assert.match(src, /lv-inbox-day-sep/, 'Inbox drawer should group notices by day');
        assert.match(src, /lv-sheet-dragging/, 'Mobile sheet should provide drag-down visual feedback');
        assert.match(src, /aria-haspopup/, 'Compass entries must declare dialog popup semantics');
        // Round-3：8 快捷功能逐项强化
        assert.match(src, /data-insert="date"/, 'QuickNote must provide date insertion chip');
        assert.match(src, /lv-qw-draft-hint-text/, 'Draft restore hint must show saved-at timestamp');
        assert.match(src, /lv_quicknote_today_/, 'QuickNote must keep its own today write history for undo');
        assert.match(src, /lv-qw-undo-btn/, 'LifeLog strip must offer one-click undo of latest entry');
        assert.match(src, /\/api\/block\/deleteBlock/, 'LifeLog undo must delete the written block');
        assert.match(src, /\/api\/file\/putFile/, 'Clipboard image save must use putFile API');
        assert.match(src, /手动粘贴/, 'Clipboard permission denial must fall back to a manual paste modal');
        assert.match(src, /lv-qw-clip-target-btn/, 'Clip preview modal must offer cycling target badge like QuickNote');
        assert.match(src, /updated > strftime\('%Y%m%d%H%M%S','now','-90 days'\)/, 'Random walk must prefer docs updated within 90 days');
        assert.match(src, /内核重载接口异常，已降级为浏览器刷新/, 'Reload must surface degraded fallback feedback');
        assert.match(src, /aria-keyshortcuts/, 'Desktop quick pills must declare their hotkeys for assistive tech');
        // Round-5：LifeLog 配图
        assert.match(src, /lv-qw-photo-btn/, 'LifeLog must expose a photo picker chip');
        assert.match(src, /compressAndPutImageFile/, 'Photos must be canvas-compressed (1600px/JPEG0.85) before putFile');
        assert.match(src, /lv-lifelog-/, 'LifeLog photos must use the lv-lifelog asset name prefix');
        assert.match(src, /lv-qw-attach-strip/, 'LifeLog modal must render pending photo thumbnails strip');
        assert.match(src, /📷×/, 'History strip & preview must mark photo count');
        // Round-6：双端徽章动态化与语义修正
        assert.match(src, /项待完成/, 'Checkin ticker label must reflect pending semantics ("N 待办" = N items left, not done)');
        assert.match(src, /\/data\/assets\/\$\{\w+\}/, 'Mobile joint backup must write into the asset library (visible & shareable), not /temp');
        assert.doesNotMatch(src, /\/temp\/xiaolv-backup-/, 'Mobile joint backup must not fall back to the invisible /temp folder');
        assert.match(src, /备份已存入资源库 assets\//, 'Mobile joint backup receipt must point at the asset path');
        assert.match(src, /已留在待保存里可重试/, 'Attachment upload failures must surface a retry hint instead of a fake success');
        assert.match(src, /if \(packet\.read === true\) target\.read = true;/, 'Cross-day history merge must keep read=true');
        assert.match(src, /雷切分栏切换/, 'Mobile eco chip label must match the actual launchpad action (分栏切换, not 切片库)');
        assert.match(src, /该结果暂不支持直达/, 'Omni hit with neither onClick nor linkBlockId must surface explicit feedback, not dead click');
        assert.match(src, /自动识别默认日记本/, 'Settings notebook select must not leak raw notebook hash id as first-frame label');
        // Round-8：焦点圈闭 / 资产卫生 / 搜索相关性 / 双端空态一致
        assert.match(src, /\/api\/file\/removeFile/, 'Removed pending photo must clean up its uploaded asset file');
        // Round-9：启动闪烁治理（锚点与思源 le() 重排终点对齐 + 拉锯限频）
        assert.match(src, /const DESKTOP_RIGHT_ANCHOR_SELECTOR = "#barMore,/, 'Compass anchor must match SiYuan le() reflow destination (#barMore) to stop tug-of-war flicker');
        assert.match(src, /now - lastCompassMoveAt < 600/, 'Compass repositioning must be rate-limited against SiYuan reflow');
        assert.match(src, /nowGuard - lastCompassRebuildAt < 250/, 'Observer rebuild path must be throttled during startup churn');
        assert.match(src, /buildDesktopEntryButton\(true\)/, 'Active re-mount path (plugin enable) must bypass the rebuild throttle');
        if (hasChunkTsSources()) {
            assert.match(src, /Tab 焦点圈闭/, 'Desktop popover must trap Tab focus cycling inside the surface');
            assert.match(src, /rerenderPopover/, 'Desktop popover should rerender in-place without flickering destroy/recreate');
            assert.match(src, /isInFormControl/, 'Desktop popover must guard single-letter shortcuts inside form inputs');
            assert.match(src, /resolveIconHref\(item\.svgIcon\)/, 'Desktop tiles must prefer real sprite plugin icons');
            assert.match(src, /quickNoteSavedCount \+= 1/, 'QuickNote continue mode must count saved entries');
            assert.match(src, /interface TodayWriteEntry/, 'Shared write history must carry line text + block id');
            assert.match(src, /readTodayWriteEntries/, 'LifeLog & QuickNote must share the write-history reader');
            assert.match(src, /buildTodayWriteStripHtml/, 'LifeLog & QuickNote must share the history strip builder');
            assert.match(src, /undoLastTodayWriteEntry/, 'LifeLog & QuickNote must share the block-level undo runner');
            assert.match(src, /buildClipMarkdown/, 'Clip paste must centralize markdown formatting');
            assert.match(src, /lines\.every\(\(l\) => \/\^https\?:\\\/\\\/\\S\+\$\/i\.test\(l\)\)/, 'Clip paste must expand multi-URL lines into separate link entries');
            assert.match(src, /saveClipboardImageToAssets/, 'Clip paste must auto-save clipboard images into workspace assets');
            assert.match(src, /openClipPreviewModal/, 'Long clipboard text must open editable preview before append');
            assert.match(src, /openPluginBazaarSettings/, 'Task-manager failure guidance must open plugin bazaar');
            assert.match(src, /taskMgrLastTier/, 'Task-manager should remember last successful invocation tier');
            assert.match(src, /newTaskLastTier/, 'New-task should remember last successful invocation tier');
            assert.match(src, /extractAppendIdsList/, 'Multi-block append must collect all created block ids');
            assert.match(src, /bs: extraIds && extraIds\.length > 0 \? extraIds : undefined/, 'Write history entries must carry sibling block ids for group undo');
            assert.match(src, /item\.badge = undefined;/, 'badgeProvider null/undefined must clear stale badge snapshot (desktop sync probe)');
            assert.match(src, /else if \(!dynamicBadge && item\.badge\) \{\s*item\.badge = undefined;/, 'Async zeroed probe must clear stale badge too (desktop & mobile)');
            assert.match(src, /tileEl\?\.querySelector\("\.lv-pop-badge"\)\?\.remove\(\)/, 'Async zeroed probe must remove tile badge element');
            assert.match(src, /function openOmniHitWithFallback/, 'Omni hit click must fall back to linkBlockId jump when provider omits onClick');
            assert.match(src, /lv-cfg-order-up-btn/, 'Settings center must expose plugin tile ordering controls');
            assert.match(src, /snippet\.includes\(kw\)\) score \+= 1/, 'Search relevance must also score snippet matches');
            assert.match(src, /m\.status === "empty" \? "–" : "0"/, 'Mobile dashboard ticker must match desktop empty "–" rendering');
            assert.match(src, /function openEcosystemRestoreDialog/, 'Ecosystem backup must have a restore dialog wired to restoreFull');
        }
        assert.match(src, /lv-pop-restore-btn/, 'Desktop footer must expose the restore entry next to backup');
        assert.match(src, /从备份恢复/, 'Mobile eco row must expose restore chip');
        assert.match(src, /lv-restore-summary/, 'Restore dialog must show parsed backup summary before confirming');
        // Round-11：移动端文案去桌面化（触屏无键盘，Ctrl/Tab/Esc 提示按端适配）
        assert.match(src, /可连续记录/, 'QuickModal foot tips must switch to touch semantics on mobile');
        assert.match(src, /记录想法或待办\.\.\./, 'QuickNote placeholder must exist');
        assert.match(src, /点下方 📷 可添加照片/, 'LifeLog placeholder must point to the photo chip on mobile instead of Ctrl+V');
        assert.match(src, /请长按屏幕粘贴内容到这里/, 'Manual paste placeholder must use long-press wording on mobile');
        assert.match(src, /点按直达/, 'Mobile entry titles must use tap semantics, not left/right-click wording');
        assert.match(src, /lv-notice-more/, 'Notice stack must surface an overflow badge when older packets are hidden');
        // Round-16：零散弹窗收拢、生态统一大本营与照片流大图预览体验升级
        assert.match(src, /__LV_MODAL_HARMONIZER__/, 'Body harmonizer must maintain singleton refcount on window');
        assert.match(src, /wireExternalModalHarmonizer/, 'Modal harmonizer must intercept third-party floating reminders');
        assert.match(src, /CANONICAL_HUB_NOTEBOOK_NAME = "🐴 小驴生态"/, 'Canonical hub notebook must be unified as 🐴 小驴生态');
        assert.match(src, /isXiaoLvHubNotebook/, 'Hub notebook detector must be exported');
        assert.match(src, /lv-qw-lightbox/, 'LifeLog attach thumbnail must support fullscreen lightbox preview');
        // Round-17：全生态对账去重中枢与同步冲突治理
        assert.match(src, /lvDeduplicator/, 'Deduplicator engine must be defined');
        assert.match(src, /openConflictResolverDialog/, 'Conflict resolver dialog must be wired');
        assert.match(src, /lv-pop-dedup-btn/, 'Desktop footer must expose dedup entry');
        assert.match(src, /🧹 冲突排查与对账/, 'Mobile eco row must expose dedup chip');
        // Round-18：Cascade Escape 防误关与穿透搜索无结果态一键建档
        assert.match(src, /\.lv-qw-lightbox/, 'Escape keyHandler must dismiss lightbox first without closing quick modal');
        if (hasChunkTsSources()) {
            assert.match(src, /isMobileFrontend\(\) \? `点「\$\{escapeHtml\(opts\.secondaryLabel\)\}」可连续记录`/, 'QuickModal foot tips must switch to touch semantics on mobile');
            assert.match(src, /isMobileFrontend\(\) \? "记录想法或待办\.\.\." : "记录想法或待办\.\.\. \(Ctrl\+Enter/, 'QuickNote placeholder must drop keyboard hints on mobile');
            assert.match(src, /touchMode \? `\$\{singleName\} · 点按直达`/, 'Mobile entry titles must use tap semantics, not left/right-click wording');
            assert.match(src, /e\.key === "s" \|\| e\.key === "S"/, 'QuickModal must support Ctrl+S / Cmd+S quick save');
            assert.match(src, /document\.querySelector<HTMLElement>\("\.lv-qw-lightbox"\)/, 'Escape keyHandler must dismiss lightbox first without closing quick modal');
        }
        assert.match(src, /lv-omni-empty-note-btn/, 'Desktop omni empty state must offer quick note creation');
        assert.match(src, /lv-mobile-empty-note/, 'Mobile omni empty state must offer quick note creation');
        // Round-19：全思源文档级全能查重与段落排重加强
        assert.match(src, /scanDuplicateDocTitles/, 'Deduplicator must support full-workspace duplicate doc titles scan');
        assert.match(src, /scanDocDuplicateBlocks/, 'Deduplicator must support within-document duplicate blocks scan');
        assert.match(src, /safeRemoveDocToRecycle/, 'Deduplicator must provide safe removal to recycle bin');
        assert.match(src, /lv-conflict-tab/, 'Conflict resolver dialog must support multi-tab workspace deduplication');
        // Round-20：深度查重体验加强（摘要速览/真身切换/单组去重/冲突批量治理/实时过滤）
        assert.match(src, /getDocPreviewSnippet/, 'Deduplicator must support snippet preview');
        assert.match(src, /formatSyTimestamp/, 'Timestamp formatter must be available');
        assert.match(src, /lv-dup-search-input/, 'Duplicate search filter input must be present');
        assert.match(src, /lv-set-keep-btn/, 'Per-document switch keep button must be wired');
        assert.match(src, /lv-group-recycle-btn/, 'Single-group cleanup button must be supported');
        assert.match(src, /lv-block-single-dedup-btn/, 'Single-group block deduplication must be wired');
        assert.match(src, /lv-recycle-all-conflicts-btn/, 'Batch conflict resolution button must be wired');
        // Round-21：子文档级联保护权重、双栏差异对账与排重敏感度调节
        assert.match(src, /childCount/, 'Deduplicator must track childCount for hierarchy protection');
        assert.match(src, /lv-group-diff-btn/, 'Group diff comparison button must be wired');
        assert.match(src, /lv-min-len-btn/, 'Min length sensitivity selector must be wired');
        assert.match(src, /安全拦截/, 'Safety confirmations must protect against accidental cascade deletion');
        // Round-22：对账审计单落盘/复制、0字空壳过滤与穿透搜索关键词直达
        assert.match(src, /generateAuditReportMarkdown/, 'Audit report generator must be defined');
        assert.match(src, /saveAuditReportToHub/, 'Audit report hub persister must be defined');
        assert.match(src, /lv-export-audit-btn/, 'Export audit report button must be wired');
        assert.match(src, /lv-toggle-empty-filter-btn/, 'Empty documents toggle filter must be wired');
        assert.match(src, /0字空壳/, 'Empty document badge must be displayed');
        // Round-23：块级精准高亮聚焦、原生文档右键菜单与响应式双栏排版
        assert.match(src, /openBlockById/, 'Precision block jump and highlight helper must be exported');
        assert.match(src, /lv-block-locate-btn/, 'Block locate and highlight button must be wired');
        assert.match(src, /lv-doc-more-btn/, 'Native document more action button must be wired');
        assert.match(src, /lv-diff-grid/, 'Responsive diff grid must be styled');
        // Round-24：全局 D 键直达对账中枢与跨插件联邦治理事件广播
        assert.match(src, /lv-dedup:reconciled/, 'Federation dedup reconciliation event must be dispatched');
        assert.equal(dock2.findActionByHotkey('D', 'desktop')?.id, 'eco-reconcile', 'Launchpad shortcut D for dedup must be wired');
        // Round-25：按钮悬停高反差护盾（彻底根除白底白字与色彩丢失）
        assert.match(src, /\.lv-qw-btn:not\(\.lv-qw-btn-primary\):not\(\.lv-qw-btn-secondary\):hover/, 'General button hover must not override primary/secondary buttons');
        assert.match(src, /\.lv-qw-btn-primary:hover:not\(:disabled\)\{background:var\(--lv-lp-btn-primary,#2563eb\)!important;color:#ffffff!important/, 'Primary button hover must enforce high-contrast text and background');
        assert.match(src, /\.lv-qw-btn-secondary:hover:not\(:disabled\)/, 'Secondary button hover must be defined with high contrast');
        assert.match(src, /\.lv-qw-cat-chip\.active:hover/, 'Active category chip hover must preserve white text on accent');
        // Round-26：移动端全屏弹窗触控滑动流与防截断保护
        assert.match(src, /touch-action:pan-y/, 'Touch action pan-y must be enabled on scroll bodies');
        assert.match(src, /-webkit-overflow-scrolling:touch/, 'Webkit touch scrolling must be enabled');
        // Round-27：强化版对账中枢（空壳一键清理/智能改名/增量合并/冲突对账/白名单/AI全景体检）
        assert.match(src, /cleanAllEmptyShells/, 'Deduplicator must support batch empty shell cleanup');
        assert.match(src, /renameDoc/, 'Deduplicator must support safe document renaming');
        assert.match(src, /mergeDocBlocks/, 'Deduplicator must support incremental non-destructive block merging');
        assert.match(src, /batchMergeOrphanDailyNotes/, 'Deduplicator must support batch orphan daily notes merging');
        assert.match(src, /aiSummarizeVaultHealth/, 'Deduplicator must support AI macro vault health check');
        assert.match(src, /isReconciliationWhitelisted/, 'Whitelist detector must be exported');
        assert.match(src, /judgeConflictPair/, 'Conflict doc AI advisor must be wired');
        assert.match(src, /lv-merge-pair-btn/, 'Side-by-side diff merge button must be wired');
        assert.match(src, /lv-conflict-merge-btn/, 'Conflict incremental merge button must be wired');
        // Round-28 (20261118-03)：查重对账定位改 index 防失配与 getBlockInfo 真实路径删除
        assert.match(src, /lv-group-recycle-btn" data-group-index="/, 'Group recycle button must carry group index');
        assert.match(src, /safeRemoveDocToRecycle/, 'safeRemoveDocToRecycle must be present');
        assert.match(src, /\/api\/block\/getBlockInfo/, 'getBlockInfo must be called before removal');
        assert.match(src, /\/api\/filetree\/removeDocByID/, 'removeDocByID fallback must be present');
        if (hasChunkTsSources()) {
            assert.match(src, /resolveTargetGroup/, 'Target group must be resolved safely by index');
            assert.match(src, /lv-group-recycle-btn" data-group-index="\$\{gIdx\}"/, 'Group recycle button must carry group index');
            assert.match(src, /safeRemoveDocToRecycle[\s\S]{0,800}\/api\/block\/getBlockInfo/, 'safeRemoveDocToRecycle must verify existence with getBlockInfo before removal');
            assert.match(src, /safeRemoveDocToRecycle[\s\S]{0,1200}\/api\/filetree\/removeDocByID/, 'safeRemoveDocToRecycle must provide fallback to removeDocByID');
        }
        // Round-29 (20261118-01)：罗盘设置重构为 760×560px 独立分类窗口与 Section 驱动扩展架构
        assert.match(src, /function openQuickWorkspaceConfig/, 'openQuickWorkspaceConfig must be defined');
        assert.match(src, /function registerQuickWorkspaceSection/, 'registerQuickWorkspaceSection must be defined');
        assert.match(src, /min\(760px,\s*94vw\)/, 'Settings modal must use 760px wide window');
        assert.match(src, /lv-cfg-sidebar/, 'Settings dialog must have category navigation sidebar');
        assert.match(src, /lv-cfg-panel/, 'Settings dialog must have dedicated form panel');
        // Round-30 (20261118-04)：重复文档内容级嵌入式双栏 Diff 直观对比与 LCS 差异算法
        assert.match(src, /function computeBlockLevelLcsDiff/, 'computeBlockLevelLcsDiff must be exported');
        assert.match(src, /getDocContentBlocks/, 'getDocContentBlocks must be exposed on lvDeduplicator');
        assert.match(src, /lv-diff-cand-select/, 'Candidate doc switcher must be wired');
        assert.match(src, /lv-close-diff-drawer-btn/, 'Diff drawer close button must be wired');
    } finally { c.close(); }
});

test('ECO-022: diagnostic error ring buffer (merge/cap/persist) and one-click diagnostic report', async () => {
    const store = new Map();
    const fakeStorage = {
        get length() { return store.size; },
        key(i) { return Array.from(store.keys())[i] ?? null; },
        getItem(k) { return store.has(k) ? store.get(k) : null; },
        setItem(k, v) { store.set(k, String(v)); },
        removeItem(k) { store.delete(k); },
    };

    const c = load('lv-notice-kit.ts', {}, { localStorage: fakeStorage });
    try {
        // ① error 级卡片入环；连续同源同消息合并计数（防刷屏）
        c.api.lvNotify.card({ source: '小驴考试', title: '任务执行失败', message: 'timeout after 12000ms', level: 'error' });
        c.api.lvNotify.card({ source: '小驴考试', title: '任务执行失败', message: 'timeout after 12000ms', level: 'error' });
        c.api.lvNotify.card({ source: '小驴闪卡', message: '制卡失败：addRiffCards blocked', level: 'error' });
        let ring = c.api.lvEcosystem.getRecentErrors();
        assert.equal(ring.length, 2, 'consecutive identical errors must merge into one entry');
        assert.equal(ring[0].count, 2, 'merged entry must carry repeat count');
        assert.match(ring[0].message, /任务执行失败：timeout/);
        assert.equal(ring[1].source, '小驴闪卡');

        // ② 非 error 级不得入环
        c.api.lvNotify.card({ source: '小驴打卡', message: '打卡成功', level: 'success' });
        assert.equal(c.api.lvEcosystem.getRecentErrors().length, 2, 'non-error cards must not enter ring');

        // ③ 环形上限 50：最旧被淘汰、最新保留
        for (let i = 1; i <= 60; i++) {
            c.api.lvNotify.card({ source: '小驴雷切', message: `err-${i}`, level: 'error' });
        }
        ring = c.api.lvEcosystem.getRecentErrors();
        assert.equal(ring.length, 50, 'ring must cap at 50');
        assert.match(ring[ring.length - 1].message, /err-60/, 'latest error must survive');
        assert.equal(ring[0].message, 'err-11', 'oldest entries must be evicted (err-1..err-10 out)');

        // ④ 诊断计数透出 + 跨副本持久化
        assert.equal(c.api.lvEcosystem.getDiagnostics().recentErrorCount, 50);
        const reloaded = load('lv-notice-kit.ts', {}, { localStorage: fakeStorage });
        try {
            assert.equal(reloaded.api.lvEcosystem.getRecentErrors().length, 50, 'ring must persist across reloads');
        } finally { reloaded.close(); }

        // ⑤ 一键诊断报告：内核不可达降级 + 分区完整 + 错误样本携带
        const report = await c.api.lvEcosystem.buildDiagnosticReport();
        assert.match(report, /小驴生态诊断报告/);
        assert.match(report, /内核连通：❌ 思源内核不可达/, 'no fetch in vm context must degrade to unreachable line');
        assert.match(report, /最近错误（50 条 \/ 环形上限 50）/);
        assert.match(report, /err-60/, 'report must carry latest error sample');
        assert.match(report, /请将本报告整段一起发送给开发者/);
        assert.match(report, /QQ 群 871707735/, 'report must carry QQ feedback group');
        assert.match(report, /68298100@qq\.com/, 'report must carry feedback email');

        // ⑥ 清空后报告降级为无错误记录
        c.api.lvEcosystem.clearRecentErrors();
        assert.equal(c.api.lvEcosystem.getRecentErrors().length, 0);
        const emptyReport = await c.api.lvEcosystem.buildDiagnosticReport();
        assert.match(emptyReport, /✅ 无错误记录/);

        // ⑦ 源码契约：owner runtime 显式安装 + 双端诊断按钮 + 独立存储键（KIT-11：监听随最后 owner 摘除）
        const src = readAllKitSource();
        assert.doesNotMatch(src, /__LV_DIAG_CAPTURE__|__LV_TOGGLE_LISTENER_WIRED__|__LV_BA_ALT_B_WIRED__/, 'dead legacy capture/toggle flags removed in P3-0 cleanup');
        assert.match(src, /registerListener\("error"/, 'window.error capture required');
        assert.match(src, /registerListener\("unhandledrejection"/, 'unhandledrejection capture required');
        assert.match(src, /lv-inbox-diag-btn/, 'desktop compass inbox diag button required');
        assert.match(src, /lv-mobile-inbox-diag/, 'mobile compass sheet diag chip required');
        assert.match(src, /lv_diag_error_ring_v1/, 'ring storage key required');
        assert.match(src, /export function installLvNoticeRuntime\(/, 'capture must be installed via owner runtime');
        assert.match(src, /LV_FEEDBACK_QQ_GROUP = "871707735"/, 'feedback QQ group constant required');
        assert.match(src, /LV_FEEDBACK_EMAIL = "68298100@qq\.com"/, 'feedback email constant required');
    } finally { c.close(); }
});

test('ECO-023: Socratic AI progress tracker, stage presets, and non-blocking AI request guard', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        const { createLvAiProgressTracker, getLvAiPresetStages, lvHostBridge } = c.api;
        assert.equal(typeof createLvAiProgressTracker, 'function', 'createLvAiProgressTracker must be exported');
        assert.equal(typeof getLvAiPresetStages, 'function', 'getLvAiPresetStages must be exported');
        assert.equal(typeof lvHostBridge.createLvAiProgressTracker, 'function', 'bridge must expose tracker');
        assert.equal(typeof lvHostBridge.lvAiPost, 'function', 'bridge must expose lvAiPost');

        // ① 阶段预设健全性
        const socraticStages = getLvAiPresetStages('socratic');
        assert.ok(socraticStages.length >= 4, 'socratic preset should have at least 4 stages');
        assert.ok(socraticStages.some(s => s.text.includes('考点与题干')), 'socratic preset stage 1 text');

        const qgenStages = getLvAiPresetStages('question-gen');
        assert.ok(qgenStages.some(s => s.text.includes('阅读与理解笔记')), 'qgen preset stage 1 text');

        // ② 状态追踪与阶段流转
        const tracker = createLvAiProgressTracker({
            scenario: 'question-gen',
        });
        assert.equal(tracker.getElapsedSec(), 0);
        assert.ok(tracker.getStageText().includes('阅读与理解笔记'));
        assert.equal(tracker.getStageIcon(), '📖');

        // ③ HTML 卡片渲染生成（含呼吸动画与秒数计时槽）
        const html = tracker.renderThinkingCardHtml({
            title: '✨ 正在智能提炼问答',
            cancelLabel: '取消并返回',
        });
        assert.ok(html.includes('lv-ai-thinking'), 'card must contain root class');
        assert.ok(html.includes('正在智能提炼问答'), 'card must contain title');
        assert.ok(html.includes('lv-ai-thinking__bar'), 'card must contain progress bar');
        assert.ok(html.includes('已思考 <b>0</b> 秒'), 'card must contain timer pill');
        assert.ok(html.includes('取消并返回'), 'card must render cancel button');

        tracker.dispose();

        // ④ 源码契约：全生态封杀 AI 端点的 fetchSyncPost 调用，杜绝全屏 Requesting... 遮罩
        const src = readAllKitSource();
        assert.match(src, /isAi = endpoint\.startsWith\("\/api\/ai\/"\) \|\| endpoint\.includes\("\/ai\/chat"\) \|\| endpoint\.startsWith\("\/api\/network\/"\)/, 'lvKernelPost must identify AI & network proxy endpoints');
        assert.match(src, /!isAi[\s\S]{0,240}hostApi\.fetchSyncPost/, 'fetchSyncPost must be skipped for AI endpoints');
        assert.match(src, /\.lv-ai-thinking/, 'universal thinking card CSS must be embedded');
    } finally { c.close(); }
});

test('ECO-024: Sync lock error detection and resilient auto-retry executor (lvWithSyncRetry)', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        const { isLvSyncLockError, lvWithSyncRetry, lvHostBridge } = c.api;
        assert.equal(typeof isLvSyncLockError, 'function', 'isLvSyncLockError must be exported');
        assert.equal(typeof lvWithSyncRetry, 'function', 'lvWithSyncRetry must be exported');
        assert.equal(typeof lvHostBridge.isLvSyncLockError, 'function', 'bridge must expose isLvSyncLockError');
        assert.equal(typeof lvHostBridge.lvWithSyncRetry, 'function', 'bridge must expose lvWithSyncRetry');

        // ① 准确识别思源各类同步锁与改动冲突报错
        assert.equal(isLvSyncLockError("正在应用同步改动，处理或取消恢复结束后可继续编辑"), true);
        assert.equal(isLvSyncLockError(new Error("同步失败：同步中止：同步过程中检测到工作空间文件被修改，请稍后重试")), true);
        assert.equal(isLvSyncLockError({ msg: "sqlite: database is locked" }), true);
        assert.equal(isLvSyncLockError(new Error("file is locked by kernel sync")), true);
        assert.equal(isLvSyncLockError("普通参数校验失败"), false);
        assert.equal(isLvSyncLockError(new Error("Network offline")), false);
        assert.equal(isLvSyncLockError(null), false);
        assert.equal(isLvSyncLockError(undefined), false);

        // ② 首试成功无需重试
        let calls = 0;
        const res1 = await lvWithSyncRetry(async () => {
            calls += 1;
            return "ok-first-try";
        }, { baseDelayMs: 5 });
        assert.equal(res1, "ok-first-try");
        assert.equal(calls, 1);

        // ③ 遭遇同步改动锁时自动退避重试并在随后成功
        let syncLockAttempts = 0;
        const retryLogs = [];
        const res2 = await lvWithSyncRetry(async () => {
            syncLockAttempts += 1;
            if (syncLockAttempts < 3) {
                throw new Error("思源异常：正在应用同步改动，处理或取消恢复结束后可继续编辑 v3.8.10");
            }
            return "recovered-after-sync";
        }, {
            maxRetries: 3,
            baseDelayMs: 5,
            onRetry: (attempt, delayMs, err) => {
                retryLogs.push({ attempt, delayMs, err: err.message });
            },
        });
        assert.equal(res2, "recovered-after-sync");
        assert.equal(syncLockAttempts, 3);
        assert.equal(retryLogs.length, 2);
        assert.equal(retryLogs[0].attempt, 1);
        assert.equal(retryLogs[1].attempt, 2);

        // ④ 非同步锁错误不盲目重试，立即向上抛出
        let ordinaryAttempts = 0;
        await assert.rejects(
            async () => {
                await lvWithSyncRetry(async () => {
                    ordinaryAttempts += 1;
                    throw new Error("普通语法错误不可重试");
                }, { maxRetries: 3, baseDelayMs: 5 });
            },
            (err) => {
                assert.match(err.message, /普通语法错误不可重试/);
                return true;
            }
        );
        assert.equal(ordinaryAttempts, 1, 'non-sync lock errors must fail immediately without retry');
    } finally { c.close(); }
});

test('ECO-025: One-click join QQ group button, clipboard fallback, and Quicker background wake-up contract', async () => {
    let clipboardText = '';
    const fakeNav = {
        clipboard: {
            writeText: async (txt) => { clipboardText = txt; }
        }
    };
    const c = load('lv-notice-kit.ts', { navigator: fakeNav });
    try {
        const { openJoinQqGroup, LV_FEEDBACK_QQ_GROUP, lvLaunchpad, lvHostBridge, buildLaunchpadPopoverHtml } = c.api;
        assert.equal(LV_FEEDBACK_QQ_GROUP, '871707735', 'feedback QQ group must be 871707735');
        assert.equal(typeof openJoinQqGroup, 'function', 'openJoinQqGroup must be exported');
        assert.equal(typeof lvLaunchpad.openJoinQqGroup, 'function', 'lvLaunchpad must expose openJoinQqGroup');
        assert.equal(typeof lvHostBridge.openJoinQqGroup, 'function', 'lvHostBridge must expose openJoinQqGroup');
        assert.equal(typeof c.api.openSponsorModal, 'function', 'openSponsorModal must be exported');
        assert.equal(typeof lvLaunchpad.openSponsorModal, 'function', 'lvLaunchpad must expose openSponsorModal');
        assert.equal(typeof lvHostBridge.openSponsorModal, 'function', 'lvHostBridge must expose openSponsorModal');

        // ① 一键加群：触发剪贴板复制群号与胶囊通知
        openJoinQqGroup();
        assert.equal(clipboardText, '871707735', 'openJoinQqGroup must copy QQ group number to clipboard');

        // ② 罗盘弹窗底部必须呈现官方交流群引导语、一键加群按钮与投喂 Token 赞助入口
        const items = [{ id: 'siyuan-checkin', name: '打卡', fullName: '小驴打卡', desc: '习惯', state: 'docked', onClick() {} }];
        const popHtml = buildLaunchpadPopoverHtml(items, false);
        assert.ok(popHtml.includes('lv-pop-community-bar'), 'Launchpad popover must include bottom community bar');
        assert.ok(popHtml.includes('871707735'), 'Launchpad popover must include QQ group number 871707735');
        assert.ok(popHtml.includes('lv-pop-join-qq-btn'), 'Launchpad popover must include join QQ group button');
        assert.ok(popHtml.includes('lv-pop-sponsor-btn'), 'Launchpad popover must include sponsor Token button');
        assert.ok(popHtml.includes('投喂 Token'), 'Launchpad popover must include 投喂 Token text');

        // ③ 源码契约：Quicker 唤醒路径必须支持全通道 URL（launchpad/luopan/compass）与窗口最小化唤醒前置
        const src = readAllKitSource();
        assert.match(src, /rawUrl\.includes\("lv-launchpad"\)[\s\S]{0,100}rawUrl\.includes\("launchpad"\)[\s\S]{0,100}rawUrl\.includes\("luopan"\)/, 'URL routing must match Quicker launchpad variants');
        assert.match(src, /win\.isMinimized[\s\S]{0,120}win\.restore/, 'must restore minimized window on global wake');
        assert.match(src, /tencent:\/\/groupwpa\/\?subcmd=all/, 'must invoke native QQ client deep protocol');
    } finally { c.close(); }
});

test('ECO-026: LvAiRouter 5-tier waterfall scheduling, LRU cache, PII sanitization, and JSON cleaner', async () => {
    const c = load('lv-ai-router.ts');
    try {
        const {
            LvAiRouter,
            SiyuanAiProvider,
            UserCustomAiProvider,
            OllamaAiProvider,
            PublicFreeAiProvider,
            RuleFallbackProvider,
            AiResponseCache,
            cleanAndParseJson,
            maskPiiText,
            getSharedAiRouter,
            loadAiRouterConfig,
            saveAiRouterConfig,
            LV_AI_ROUTER_STORAGE_KEY,
            AI_PROVIDER_REFERRALS,
            AI_TIER_DESCRIPTIONS,
            openExternalUrl,
        } = c.api;

        assert.ok(LvAiRouter, 'LvAiRouter must be exported');
        assert.ok(getSharedAiRouter, 'getSharedAiRouter must be exported');
        assert.ok(loadAiRouterConfig, 'loadAiRouterConfig must be exported');
        assert.ok(saveAiRouterConfig, 'saveAiRouterConfig must be exported');
        assert.equal(LV_AI_ROUTER_STORAGE_KEY, 'lv_ai_router_config_v1');
        assert.ok(Array.isArray(AI_PROVIDER_REFERRALS), 'AI_PROVIDER_REFERRALS must be exported as array');
        assert.ok(Array.isArray(AI_TIER_DESCRIPTIONS), 'AI_TIER_DESCRIPTIONS must be exported as array');
        assert.equal(typeof openExternalUrl, 'function', 'openExternalUrl must be exported');

        // 1. Tier 1: 思源智能体优先
        const siyuanMockFetch = async (url) => {
            if (url === '/api/ai/chat') {
                return {
                    ok: true,
                    status: 200,
                    json: async () => ({ code: 0, data: { content: '这是思源智能体生成的拟题内容' } }),
                };
            }
            return { ok: false, status: 404 };
        };
        const sProvider = new SiyuanAiProvider(siyuanMockFetch);
        const sRes = await sProvider.call({ messages: [{ role: 'user', content: '请拟一道题' }] });
        assert.equal(sRes.ok, true);
        assert.equal(sRes.provider, 'siyuan');
        assert.equal(sRes.content, '这是思源智能体生成的拟题内容');

        // 2. Tier 2: 用户自定义 Key
        const userMockFetch = async (url) => {
            if (url.includes('/api/ai/chat')) return { ok: false, status: 500 };
            if (url.includes('siliconflow.cn') || url.includes('/chat/completions')) {
                return {
                    ok: true,
                    status: 200,
                    json: async () => ({ choices: [{ message: { content: '来自硅基流动的生成结果' } }] }),
                };
            }
            return { ok: false, status: 404 };
        };
        const uProvider = new UserCustomAiProvider({
            baseUrl: 'https://api.siliconflow.cn/v1',
            apiKey: 'sk-test-mock-key-12345',
            model: 'Qwen/Qwen2.5-7B-Instruct',
        }, userMockFetch);
        const uRes = await uProvider.call({ messages: [{ role: 'user', content: '测试自定义Key' }], source: 'xiaolv-common' });
        assert.equal(uRes.ok, true);
        assert.equal(uRes.provider, 'user_custom');
        assert.equal(uRes.content, '来自硅基流动的生成结果');

        // 3. Tier 3: 本地 Ollama
        const ollamaMockFetch = async (url) => {
            if (url.endsWith('/api/tags')) {
                return { ok: true, json: async () => ({ models: [{ name: 'qwen2.5:7b' }] }) };
            }
            if (url.endsWith('/api/chat')) {
                return { ok: true, json: async () => ({ message: { content: '这是本地 Ollama 离线推理结果' } }) };
            }
            return { ok: false, status: 404 };
        };
        const oProvider = new OllamaAiProvider({ baseUrl: 'http://127.0.0.1:11434' }, ollamaMockFetch);
        const probe = await oProvider.probe();
        assert.equal(probe.available, true);
        assert.equal(probe.activeModel, 'qwen2.5:7b');
        const oRes = await oProvider.call({ messages: [{ role: 'user', content: '本地离线自测' }] });
        assert.equal(oRes.ok, true);
        assert.equal(oRes.provider, 'ollama');

        // 4. Tier 4: 公开免密免费通道 (带脱敏)
        let interceptedBody = null;
        const publicMockFetch = async (url, init) => {
            interceptedBody = JSON.parse(init.body);
            return {
                ok: true,
                status: 200,
                text: async () => JSON.stringify({ choices: [{ message: { content: '来自免费公用通道的响应' } }] }),
            };
        };
        const pProvider = new PublicFreeAiProvider({}, publicMockFetch);
        const pRes = await pProvider.call({ messages: [{ role: 'user', content: '手机号是13812345678' }] });
        assert.equal(pRes.ok, true);
        assert.equal(pRes.provider, 'public_free');
        assert.ok(interceptedBody.messages[0].content.includes('138****5678'), 'PII must be masked before sending to public tier');

        // 5. Tier 5: 离线规则兜底（严禁冒充真实 AI ok: true，必须标记 isFallback: true 且 ok: false）
        const rProvider = new RuleFallbackProvider();
        const rRes = rProvider.call({
            messages: [{ role: 'user', content: '小驴闪卡是指基于间隔重复算法的记忆辅助系统。' }],
            taskType: 'question_gen',
        });
        assert.equal(rRes.ok, false);
        assert.equal(rRes.isFallback, true);
        assert.equal(rRes.provider, 'rule_fallback');
        assert.ok(rRes.content.includes('[问] 什么是「小驴闪卡」？'));

        // 6. LRU 缓存测试 (0ms 命中)
        const cache = new AiResponseCache(2);
        const cKey = AiResponseCache.computeKey('chat', [{ role: 'user', content: 'hello' }]);
        cache.set(cKey, { ok: true, content: 'world', provider: 'siyuan', model: 'test', latencyMs: 50 });
        const hit = cache.get(cKey);
        assert.equal(hit.content, 'world');
        assert.equal(hit.latencyMs, 0);

        // 7. 本地 PII 隐私脱敏测试
        const rawPii = '我的身份证是 320106199001011234，电话是 13912345678，密钥是 sk-abcdef123456789012345678';
        const masked = maskPiiText(rawPii);
        assert.ok(!masked.includes('320106199001011234'));
        assert.ok(masked.includes('320106********1234'));
        assert.ok(!masked.includes('13912345678'));
        assert.ok(masked.includes('139****5678'));
        assert.ok(!masked.includes('sk-abcdef123456789012345678'));
        assert.ok(masked.includes('[KEY_REDACTED]'));

        // 8. 健壮 JSON 解析器测试
        const mdJson = '```json\n{\n  "status": "success",\n  "count": 42,\n}\n```';
        const parsed = cleanAndParseJson(mdJson);
        assert.equal(parsed.status, 'success');
        assert.equal(parsed.count, 42);

        // 9. 全流程瀑布调度器测试（兜底必须诚实标记 ok: false + isFallback: true）
        const router = new LvAiRouter({
            enableSiyuan: false,
            ollama: { enabled: false },
            publicFree: { enabled: false },
            enableRuleFallback: true,
        });
        const routerRes = await router.chat({
            messages: [{ role: 'user', content: '今天跑步5公里30分钟' }],
            taskType: 'extract',
        });
        assert.equal(routerRes.ok, false);
        assert.equal(routerRes.isFallback, true);
        assert.equal(routerRes.provider, 'rule_fallback');
        const extracted = JSON.parse(routerRes.content);
        assert.equal(extracted.target, 5);
        assert.equal(extracted.unit, '公里');

        // 10. testChannel 测速契约（rule_fallback 返回 isFallback: true）
        const testRes = await router.testChannel('rule_fallback');
        assert.equal(testRes.ok, false);
        assert.equal(typeof testRes.latencyMs, 'number');

        // 11. 配置加载与保存契约
        const cfg = loadAiRouterConfig();
        assert.equal(cfg.enableSiyuan, true);
        cfg.preferredProvider = 'ollama';
        saveAiRouterConfig(cfg);
        const reloaded = loadAiRouterConfig();
        assert.equal(reloaded.preferredProvider, 'ollama');
    } finally { c.close(); }
});

test('ECO-034: LvAiRouter referrals registry, 5-tier metadata, testAllTiers concurrency, and Launchpad AI hub view', async () => {
    const cRouter = load('lv-ai-router.ts');
    try {
        const {
            LvAiRouter,
            AI_PROVIDER_REFERRALS,
            AI_TIER_DESCRIPTIONS,
            openExternalUrl,
        } = cRouter.api;

        // 1. AI_PROVIDER_REFERRALS 完整性与推广链接规范
        assert.ok(AI_PROVIDER_REFERRALS.length >= 7, 'Must register at least 7 vendors');
        const sf = AI_PROVIDER_REFERRALS.find(v => v.id === 'siliconflow');
        assert.ok(sf, 'SiliconFlow must be registered');
        assert.match(sf.referralUrl, /^https:\/\//, 'SiliconFlow referral URL must be valid https link');
        assert.match(sf.freeQuotaHint, /2000.*Token/, 'SiliconFlow must highlight 2000万 Token bonus');
        assert.equal(sf.badgeText, '重点推荐');
        assert.ok(sf.recommendedModels.length >= 2);

        // 预留厂商推荐位：若 referralUrl 为空字符串，则契约要求界面隐藏跳转按钮
        const deepseek = AI_PROVIDER_REFERRALS.find(v => v.id === 'deepseek');
        assert.ok(deepseek, 'DeepSeek must be registered');
        assert.equal(deepseek.referralUrl, '', 'DeepSeek referralUrl defaults to empty (hidden button)');
        assert.equal(deepseek.baseUrl, 'https://api.deepseek.com/v1');

        const bailian = AI_PROVIDER_REFERRALS.find(v => v.id === 'bailian');
        assert.ok(bailian, 'Bailian must be registered');
        assert.equal(bailian.referralUrl, '');

        const zhipu = AI_PROVIDER_REFERRALS.find(v => v.id === 'zhipu');
        assert.ok(zhipu, 'Zhipu must be registered');

        const moonshot = AI_PROVIDER_REFERRALS.find(v => v.id === 'moonshot');
        assert.ok(moonshot, 'Moonshot Kimi must be registered');

        const openrouter = AI_PROVIDER_REFERRALS.find(v => v.id === 'openrouter');
        assert.ok(openrouter, 'OpenRouter must be registered');

        const groq = AI_PROVIDER_REFERRALS.find(v => v.id === 'groq');
        assert.ok(groq, 'Groq must be registered');

        // 2. 五级分级说明元数据完整性
        assert.equal(AI_TIER_DESCRIPTIONS.length, 5, 'Must contain exactly 5 tiers');
        const tiers = AI_TIER_DESCRIPTIONS.map(t => t.tier);
        assert.deepEqual(plain(tiers), [1, 2, 3, 4, 5]);
        const providers = AI_TIER_DESCRIPTIONS.map(t => t.provider);
        assert.deepEqual(plain(providers), ['siyuan', 'user_custom', 'ollama', 'public_free', 'rule_fallback']);

        // 3. testAllTiers 并发探测契约
        const mockFetch = async (url) => {
            if (url === '/api/ai/chat' || url.endsWith('/api/tags') || url.includes('/chat/completions')) {
                return { ok: true, json: async () => ({ code: 0, choices: [{ message: { content: 'pong' } }], models: [{ name: 'qwen2.5:7b' }] }) };
            }
            return { ok: false, status: 404 };
        };
        const router = new LvAiRouter({
            enableSiyuan: false,
            userCustom: { baseUrl: 'https://api.siliconflow.cn/v1', apiKey: 'sk-test' },
            ollama: { baseUrl: 'http://127.0.0.1:11434' },
            publicFree: { enabled: true },
            enableRuleFallback: true,
        }, mockFetch);

        const allResults = await router.testAllTiers();
        assert.ok(allResults.siyuan, 'Must include Tier 1 result');
        assert.ok(allResults.user_custom, 'Must include Tier 2 result');
        assert.ok(allResults.ollama, 'Must include Tier 3 result');
        assert.ok(allResults.public_free, 'Must include Tier 4 result');
        assert.ok(allResults.rule_fallback, 'Must include Tier 5 result');

        assert.equal(allResults.rule_fallback.ok, true);
        assert.equal(allResults.rule_fallback.tier, 5);
        assert.equal(typeof allResults.user_custom.latencyMs, 'number');

        // 4. openExternalUrl 安全调用契约（空或无效链接不抛出未捕获异常）
        assert.doesNotThrow(() => openExternalUrl(''));
        assert.doesNotThrow(() => openExternalUrl('https://cloud.siliconflow.cn/'));
    } finally { cRouter.close(); }

    // 5. Launchpad 罗盘 AI 中枢视图构建（包含链路图、分级说明卡与推荐厂商）
    const cNotice = load('lv-notice-kit.ts');
    try {
        const items = [{ id: 'siyuan-checkin', name: '打卡', fullName: '小驴打卡', desc: '习惯', state: 'docked', onClick() {} }];
        const prefHtml = cNotice.api.buildLaunchpadPopoverHtml(items, false, { showPrefDrawer: true });
        assert.ok(!prefHtml.includes('lv-pop-pref-drawer'), 'Inline pref drawer removed from compass popover');
        // AI 中枢已统一收口到 lv-kit-ai-hub 懒分包 + lv-kit-compass-settings 设置台
        const aiHubSrc = readAllKitSource();
        assert.ok(aiHubSrc.includes('lv-ai-waterfall-track'), 'AI hub chunk must render 5-tier waterfall track');
        assert.ok(aiHubSrc.includes('lv-ai-node-'), 'AI hub must render provider nodes');
        assert.ok(aiHubSrc.includes('第 1 级 · 思源内置智能体'), 'Must include Tier 1 card');
        assert.ok(aiHubSrc.includes('第 2 级 · 自配商用 API'), 'Must include Tier 2 card');
        assert.ok(aiHubSrc.includes('第 3 级 · 本地 Ollama 离线推理'), 'Must include Tier 3 card');
        assert.ok(aiHubSrc.includes('第 4 级 · 公开免密免费通道'), 'Must include Tier 4 card');
        assert.ok(aiHubSrc.includes('data-tier="5"'), 'Must include Tier 5 card container');
        assert.ok(aiHubSrc.includes('离线规则草稿（ok:false，不是 AI 成功）'), 'Tier 5 card must disclose ok:false');
        assert.ok(aiHubSrc.includes('lv-ai-referrals-grid'), 'Must render referrals grid');
        assert.ok(aiHubSrc.includes('硅基流动'), 'Must render SiliconFlow card');
        assert.ok(aiHubSrc.includes('lv-ai-open-referral-btn'), 'Must render referral button');
        assert.ok(aiHubSrc.includes('https://cloud.siliconflow.cn/i/eFm443fW'), 'Must embed referral link');
        assert.ok(aiHubSrc.includes('DeepSeek 官方开放平台'), 'Must render DeepSeek vendor card');
        assert.ok(aiHubSrc.includes('lv-ai-test-all-btn'), 'Must include test all tiers button');
        assert.ok(aiHubSrc.includes('lv-ai-test-tier-btn'), 'Must include individual test tier buttons');
        assert.ok(aiHubSrc.includes('buildAiWaterfallFlowchartHtml'), 'Settings center must wire lazy AI hub UI');
    } finally { cNotice.close(); }
});

test('ECO-027: UI prefs defaults, dirty normalization, broadcast, three-level gating, and reduced-motion cap', () => {
    const listeners = {};
    const w = {
        addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
        removeEventListener(type, fn) { const arr = listeners[type] || []; const i = arr.indexOf(fn); if (i >= 0) arr.splice(i, 1); },
        dispatchEvent(ev) { for (const fn of (listeners[ev.type] || []).slice()) fn(ev); return true; },
    };
    const c = load('lv-ui-prefs.ts', w);
    try {
        const { loadLvUiPrefs, saveLvUiPrefs, normalizeLvUiPrefs, resolveEffectiveMotion, applyLvUiPrefs, LV_UI_PREFS_EVENT } = c.api;

        // 1. 无配置 → 默认全开（存量用户零感知）
        const defs = loadLvUiPrefs();
        assert.equal(defs.effectLevel, 'full');
        assert.equal(defs.celebration, true);
        assert.equal(defs.mascot, true);
        assert.equal(defs.glowEffects, true);

        // 2. 保存 → localStorage 持久化 + 窗口广播
        let broadcast = null;
        w.addEventListener(LV_UI_PREFS_EVENT, ev => { broadcast = ev.detail; });
        saveLvUiPrefs({ ...defs, effectLevel: 'off' });
        assert.equal(broadcast && broadcast.effectLevel, 'off');
        assert.equal(JSON.parse(w.localStorage.getItem('lv_ui_prefs_v1')).effectLevel, 'off');

        // 3. 脏数据收敛：非法枚举与类型丢弃，合法布尔保留
        w.localStorage.setItem('lv_ui_prefs_v1', JSON.stringify({ effectLevel: 'bogus', celebration: 'yes', mascot: false }));
        const dirty = loadLvUiPrefs();
        assert.equal(dirty.effectLevel, 'full');
        assert.equal(dirty.celebration, true);
        assert.equal(dirty.mascot, false);
        assert.equal(normalizeLvUiPrefs(null).effectLevel, 'full');

        // 4. 三档总闸决议：minimal 封顶庆祝/光效但吉祥物可静态保留；off 全域关闭
        const full = resolveEffectiveMotion({ ...defs, effectLevel: 'full', glowEffects: false });
        assert.equal(full.motion, 'full');
        assert.equal(full.celebration, true);
        assert.equal(full.glowEffects, false);
        const mini = resolveEffectiveMotion({ ...defs, effectLevel: 'minimal', mascot: true });
        assert.equal(mini.motion, 'minimal');
        assert.equal(mini.celebration, false);
        assert.equal(mini.glowEffects, false);
        assert.equal(mini.mascot, true);
        const off = resolveEffectiveMotion({ ...defs, effectLevel: 'off', mascot: true });
        assert.equal(off.motion, 'off');
        assert.equal(off.mascot, false);

        // 5. 系统 prefers-reduced-motion 强制收敛：full→minimal、庆祝/光效强制关闭、off 保持 off
        const reducedWin = { matchMedia: q => ({ matches: q.includes('prefers-reduced-motion') }) };
        const capped = resolveEffectiveMotion({ ...defs, effectLevel: 'full' }, reducedWin);
        assert.equal(capped.motion, 'minimal');
        assert.equal(capped.reducedMotion, true);
        assert.equal(capped.celebration, false);
        assert.equal(capped.glowEffects, false);
        assert.equal(resolveEffectiveMotion({ ...defs, effectLevel: 'off' }, reducedWin).motion, 'off');

        // 6. applyLvUiPrefs 落 data-* 属性（显式根元素；无 document 环境不炸）
        const attrs = {};
        const fakeRoot = { setAttribute(k, v) { attrs[k] = v; } };
        const applied = applyLvUiPrefs(fakeRoot, { ...defs, effectLevel: 'off' });
        assert.equal(applied.motion, 'off');
        assert.equal(attrs['data-lv-motion'], 'off');
        assert.equal(attrs['data-lv-celebration'], 'off');
        assert.equal(attrs['data-lv-mascot'], 'off');
        assert.equal(attrs['data-lv-glow'], 'off');
        const fullAttrs = {};
        const fakeFullRoot = { setAttribute(k, v) { fullAttrs[k] = v; } };
        applyLvUiPrefs(fakeFullRoot, { ...defs, effectLevel: 'full' });
        assert.equal(fullAttrs['data-lv-motion'], 'full');
        assert.equal(fullAttrs['data-lv-celebration'], 'on');
        assert.equal(fullAttrs['data-lv-mascot'], 'on');
        assert.equal(fullAttrs['data-lv-glow'], 'on');
    } finally { c.close(); }
});

test('ECO-028: theme channel multi-signal resolution, singleton observer, and data-lv-theme switching', async () => {
    const observers = [];
    class MockMutationObserver {
        constructor(cb) { this.cb = cb; observers.push(this); }
        observe() { this.observing = true; }
        disconnect() { this.disconnected = true; }
        trigger() { this.cb([], this); }
    }
    const makeClassList = () => {
        const set = new Set();
        return { contains: c => set.has(c), add: c => set.add(c), remove: c => set.delete(c) };
    };
    const fakeBody = { classList: makeClassList() };
    const fakeHtml = { dataset: {}, classList: makeClassList() };
    const doc = { body: fakeBody, documentElement: fakeHtml };
    const c = load('lv-theme.ts', {}, { document: doc, MutationObserver: MockMutationObserver });
    try {
        const { resolveSiYuanTheme, watchSiYuanTheme, LV_THEME_ATTR } = c.api;
        const makeEl = () => { const el = {}; el.setAttribute = (k, v) => { el[k] = v; }; return el; };

        // 1. 多重信号投票：body.dark / html[data-theme-mode] 均可判 dark，无信号判 light
        assert.equal(resolveSiYuanTheme(doc), 'light');
        fakeBody.classList.add('dark');
        assert.equal(resolveSiYuanTheme(doc), 'dark');
        fakeBody.classList.remove('dark');
        fakeHtml.dataset.themeMode = 'dark';
        assert.equal(resolveSiYuanTheme(doc), 'dark');
        fakeHtml.dataset.themeMode = undefined;

        // 2. 订阅立即落属性；两个订阅者共享同一个单例观察者
        const root1 = makeEl();
        const root2 = makeEl();
        let notified = 0;
        const un1 = watchSiYuanTheme(root1);
        const un2 = watchSiYuanTheme(root2, () => { notified += 1; });
        assert.equal(root1[LV_THEME_ATTR], 'light');
        assert.equal(observers.length, 1);
        assert.equal(observers[0].observing, true);

        // 3. 宿主主题切换 → 50ms 防抖后全部订阅根同步切换 data-lv-theme
        fakeBody.classList.add('dark');
        observers[0].trigger();
        await delay(90);
        assert.equal(root1[LV_THEME_ATTR], 'dark');
        assert.equal(root2[LV_THEME_ATTR], 'dark');
        assert.equal(notified, 1);

        // 4. 切回浅色同样生效
        fakeBody.classList.remove('dark');
        observers[0].trigger();
        await delay(90);
        assert.equal(root1[LV_THEME_ATTR], 'light');

        // 5. 全部退订 → 单例观察者自动断开，零残留
        un1();
        un2();
        assert.equal(observers[0].disconnected, true);
    } finally { c.close(); }
});

test('ECO-029: UI prefs settings section renders, persists, and disables per master gate', () => {
    const byId = {};
    const makeEl = tag => {
        const listeners = {};
        const classSet = new Set();
        const el = {
            tagName: tag, children: [], className: '', textContent: '', id: '', style: {},
            type: '', checked: false, disabled: false,
            classList: {
                add: c => classSet.add(c),
                remove: c => classSet.delete(c),
                contains: c => classSet.has(c),
                toggle: (c, force) => { if (force === undefined ? !classSet.has(c) : force) classSet.add(c); else classSet.delete(c); },
            },
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            removeEventListener(type, fn) { const arr = listeners[type] || []; const i = arr.indexOf(fn); if (i >= 0) arr.splice(i, 1); },
            dispatch(type, evt) { for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        getElementById: id => byId[id] || null,
        createElement: tag => makeEl(tag),
        head: makeEl('head'),
        documentElement: makeEl('html'),
    };
    const headAppend = mockDoc.head.appendChild.bind(mockDoc.head);
    mockDoc.head.appendChild = child => { if (child && child.id) byId[child.id] = child; return headAppend(child); };
    const findAll = (root, predicate) => {
        const out = [];
        const walk = el => {
            if (predicate(el)) out.push(el);
            for (const child of el.children || []) walk(child);
        };
        walk(root);
        return out;
    };
    const findByClass = (root, cls) => findAll(root, el => typeof el.className === 'string' && el.className.split(/\s+/).includes(cls))[0] || null;
    const wListeners = {};
    const w = {
        addEventListener(type, fn) { (wListeners[type] = wListeners[type] || []).push(fn); },
        removeEventListener(type, fn) { const arr = wListeners[type] || []; const i = arr.indexOf(fn); if (i >= 0) arr.splice(i, 1); },
        dispatchEvent(ev) { for (const fn of (wListeners[ev.type] || []).slice()) fn(ev); return true; },
    };
    const c = load('lv-ui-prefs.ts', w, { document: mockDoc });
    let offUiRuntime = null;
    try {
        // 0. KIT-10：导入不再自举；显式 install owner 后写入 document 根（无接线全局生效）
        assert.equal(mockDoc.documentElement.getAttribute('data-lv-motion'), null, 'import must not self-bootstrap global attrs');
        assert.equal(mockDoc.documentElement.getAttribute('data-lv-mascot'), null);
        offUiRuntime = c.api.installLvUiPrefsRuntime('test-eco-027');
        assert.equal(mockDoc.documentElement.getAttribute('data-lv-motion'), 'full', 'runtime install applies global attrs');
        assert.equal(mockDoc.documentElement.getAttribute('data-lv-mascot'), 'on');
        const { createLvUiPrefsSection, loadLvUiPrefs, resolveEffectiveMotion, LV_UI_PREFS_STORAGE_KEY, LV_UI_PREFS_EVENT } = c.api;

        // 1. Ruling 1 (msg#4009): 默认/单插件调用收敛为隐藏空节点；仅 scope === 'ecosystem' 渲染唯一完整卡（精简为动效总档 + 庆祝效果）
        const hiddenDefault = createLvUiPrefsSection();
        assert.equal(hiddenDefault.style.display, 'none', 'default/plugin scope must collapse to display:none');
        assert.equal(hiddenDefault.getAttribute('hidden'), 'true');
        assert.equal(hiddenDefault.children.length, 0);
        hiddenDefault.destroy();

        const hiddenPlugin = createLvUiPrefsSection({ scope: 'plugin' });
        assert.equal(hiddenPlugin.style.display, 'none', 'explicit plugin scope must collapse to display:none');
        assert.equal(hiddenPlugin.children.length, 0);

        const section = createLvUiPrefsSection({ scope: 'ecosystem' });
        assert.equal(findByClass(section, 'lv-uipref__title').textContent, '动态与庆祝效果');
        const segBtns = findAll(section, el => el.className === 'lv-uipref__seg-btn');
        assert.equal(segBtns.length, 3);
        const inputs = findAll(section, el => el.tagName === 'input');
        assert.equal(inputs.length, 1, 'only celebration switch should be rendered (mascot & glow removed per Ruling 1)');
        assert.equal(inputs[0].getAttribute('aria-label'), '庆祝效果');
        assert.deepEqual(segBtns.map(b => b.getAttribute('aria-pressed')), ['true', 'false', 'false']);
        for (const input of inputs) {
            assert.equal(input.checked, true);
            assert.equal(input.disabled, false);
        }
        assert.ok(mockDoc.getElementById('lv-uipref-styles'), 'scoped styles injected once');

        // 2. 点「关闭」→ 生态键持久化 + 控件态即时刷新 + 庆祝开关禁用
        segBtns.find(b => b.textContent === '关闭').dispatch('click');
        assert.equal(JSON.parse(w.localStorage.getItem(LV_UI_PREFS_STORAGE_KEY)).effectLevel, 'off');
        assert.deepEqual(segBtns.map(b => b.getAttribute('aria-pressed')), ['false', 'false', 'true']);
        for (const input of inputs) assert.equal(input.disabled, true, 'off gate disables celebration switch');

        // 3. 回 full 后取消庆祝 → 持久化且生效决议关闭
        segBtns.find(b => b.textContent === '完整').dispatch('click');
        const celeInput = inputs.find(i => i.getAttribute('aria-label') === '庆祝效果');
        celeInput.checked = false;
        celeInput.dispatch('change');
        assert.equal(JSON.parse(w.localStorage.getItem(LV_UI_PREFS_STORAGE_KEY)).celebration, false);
        assert.equal(resolveEffectiveMotion(loadLvUiPrefs()).celebration, false);

        // 4. 精简档：庆祝禁用、决议强制收敛
        segBtns.find(b => b.textContent === '精简').dispatch('click');
        const eff = resolveEffectiveMotion(loadLvUiPrefs());
        assert.equal(eff.motion, 'minimal');
        assert.equal(eff.celebration, false);
        assert.equal(eff.glowEffects, false);
        const celeWrap = findByClass(section, 'lv-uipref__switch');
        assert.equal(celeWrap.classList.contains('is-disabled'), true);
    } finally { try { offUiRuntime?.(); } catch {} c.close(); }
});

test('ECO-030: 对账清理 safeRemoveDocToRecycle 真实路径删除与失效跳过机制', async () => {
    const calls = [];
    const mockSiyuan = {
        fetchSyncPost: async (endpoint, payload) => {
            calls.push({ endpoint, payload });
            if (endpoint === '/api/block/getBlockInfo') {
                if (payload.id === 'doc-missing') {
                    return { code: -1, msg: 'block not found' };
                }
                if (payload.id === 'doc-nested') {
                    return { code: 0, msg: '', data: { box: 'nb-1', path: '/p1/doc-nested.sy' } };
                }
                if (payload.id === 'doc-fallback') {
                    return { code: 0, msg: '', data: { box: 'nb-2', path: '/doc-fallback.sy' } };
                }
            }
            if (endpoint === '/api/filetree/removeDoc') {
                if (payload.path === '/p1/doc-nested.sy') {
                    return { code: 0, msg: '' };
                }
                // doc-fallback 模拟 removeDoc 报错
                return { code: -1, msg: 'block not found' };
            }
            if (endpoint === '/api/filetree/removeDocByID') {
                if (payload.id === 'doc-fallback') {
                    return { code: 0, msg: '' };
                }
            }
            return { code: 0, msg: '' };
        },
    };

    const c = load('lv-notice-kit.ts', { __LV_HOST_API__: mockSiyuan }, { __LV_HOST_API__: mockSiyuan });
    try {
        const { lvDeduplicator } = c.api;
        assert.ok(lvDeduplicator, 'lvDeduplicator must be exposed');

        // ① 不存在的文档：getBlockInfo 报错，直接返回 false，且绝不尝试调用 removeDoc 产生思源原生弹窗
        const missingRes = await lvDeduplicator.safeRemoveDocToRecycle('doc-missing');
        assert.equal(missingRes, false, 'missing doc must safely return false');
        const removeCallsForMissing = calls.filter(c => c.endpoint === '/api/filetree/removeDoc' && c.payload.path?.includes('doc-missing'));
        assert.equal(removeCallsForMissing.length, 0, 'must not call removeDoc when getBlockInfo fails');

        // ② 嵌套文档：使用 getBlockInfo 返回的真实 path 成功删除
        const nestedRes = await lvDeduplicator.safeRemoveDocToRecycle('doc-nested', 'old-nb');
        assert.equal(nestedRes, true, 'nested doc must safely remove');
        const removeCallsForNested = calls.filter(c => c.endpoint === '/api/filetree/removeDoc');
        assert.equal(removeCallsForNested[removeCallsForNested.length - 1].payload.path, '/p1/doc-nested.sy');
        assert.equal(removeCallsForNested[removeCallsForNested.length - 1].payload.notebook, 'nb-1');

        // ③ removeDoc 异常时，透明 fallback 到 removeDocByID 兜底并返回成功
        const fallbackRes = await lvDeduplicator.safeRemoveDocToRecycle('doc-fallback');
        assert.equal(fallbackRes, true, 'fallback to removeDocByID must succeed');
        const byIdCalls = calls.filter(c => c.endpoint === '/api/filetree/removeDocByID');
        assert.equal(byIdCalls.length, 1);
        assert.equal(byIdCalls[0].payload.id, 'doc-fallback');
    } finally {
        c.close();
    }
});

test('ECO-031: lv-ui v1 factory renders kit components with alignment iron rule and a11y contract', () => {
    const byId = {};
    const makeEl = tag => {
        const listeners = {};
        const classSet = new Set();
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            type: '', value: '', checked: false, disabled: false, style: {}, dataset: {},
            classList: {
                add: c => classSet.add(c),
                remove: c => classSet.delete(c),
                contains: c => classSet.has(c),
                toggle: (c, force) => { if (force === undefined ? !classSet.has(c) : force) classSet.add(c); else classSet.delete(c); },
            },
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            querySelectorAll() { return []; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            removeEventListener(type, fn) { const arr = listeners[type] || []; const i = arr.indexOf(fn); if (i >= 0) arr.splice(i, 1); },
            dispatch(type, evt) { for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        getElementById: id => byId[id] || null,
        createElement: tag => makeEl(tag),
        createTextNode: text => ({ nodeType: 3, textContent: String(text) }),
        head: makeEl('head'),
    };
    const headAppend = mockDoc.head.appendChild.bind(mockDoc.head);
    mockDoc.head.appendChild = child => { if (child && child.id) byId[child.id] = child; return headAppend(child); };
    const findAll = (root, predicate) => {
        const out = [];
        const walk = el => {
            if (predicate(el)) out.push(el);
            for (const child of el.children || []) walk(child);
        };
        walk(root);
        return out;
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    try {
        const api = c.api;
        // 1. 根挂载 + 样式注入
        const root = api.setupLvUiRoot(mockDoc.createElement('div'));
        assert.equal(root.getAttribute('data-lv-ui'), '1');
        assert.ok(mockDoc.getElementById('lv-ui-styles'), 'lv-ui styles injected');

        // 2. Button 对齐铁律：默认居中类 lvx-btn；--row 显式左对齐变体
        const btn = api.lvxButton({ label: '保存' });
        assert.equal(btn.className, 'lvx-btn');
        assert.equal(btn.getAttribute('type'), 'button');
        const rowBtn = api.lvxButton({ label: '行按钮', row: true, variant: 'primary' });
        assert.ok(rowBtn.className.includes('lvx-btn--row'), 'row variant forces left-aligned');
        assert.ok(rowBtn.className.includes('lvx-btn--primary'));

        // 3. IconButton & QuickPresetChips & safeNodeContains & brand prefix
        let iconClicked = false;
        const iconBtn = api.lvxIconButton({ icon: "★", label: "收藏", active: true, onClick: () => { iconClicked = true; } });
        assert.equal(iconBtn.className, "lvx-iconbtn");
        assert.equal(iconBtn.getAttribute("aria-pressed"), "true");
        iconBtn.dispatch("click");
        assert.equal(iconClicked, true);
        let picked = "";
        const chips = api.lvxQuickPresetChips({ presets: [{ label: "A", value: "a" }, { label: "B", value: "b" }], value: "a", onSelect: v => { picked = v; } });
        assert.equal(chips.className, "lvx-presets");
        chips.children[1].dispatch("click");
        assert.equal(picked, "b");
        assert.equal(api.LV_UI_BRAND_PREFIX, "🐴 小驴生态 · ");
    } finally { c.close(); }
});

test('ECO-032: lvx skeleton and error state follow loading/whitelist and alert semantics', () => {
    const makeEl = tag => {
        const listeners = {};
        const classSet = new Set();
        const el = {
            tagName: tag, children: [], className: '', textContent: '', id: '',
            style: {}, dataset: {},
            classList: {
                add: c => classSet.add(c), remove: c => classSet.delete(c),
                contains: c => classSet.has(c),
                toggle: (c, force) => { if (force === undefined ? !classSet.has(c) : force) classSet.add(c); else classSet.delete(c); },
            },
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = { createElement: tag => makeEl(tag), createTextNode: t => ({ nodeType: 3, textContent: String(t) }) };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const findAll = (root, predicate) => { const out = []; const walk = el => { if (predicate(el)) out.push(el); for (const ch of el.children || []) walk(ch); }; walk(root); return out; };
    try {
        const api = c.api;
        // 1. Skeleton：多行 group + 末行收窄；加载指示域 role=status
        const group = api.lvxSkeleton({ variant: 'text', lines: 3, ariaLabel: '加载中' });
        assert.equal(group.className, 'lvx-skeleton-group');
        const lines = findAll(group, el => el.className === 'lvx-skeleton lvx-skeleton--text');
        assert.equal(lines.length, 3);
        assert.equal(lines[2].style.width, '62%');
        assert.equal(group.getAttribute('role'), 'status');
        const rect = api.lvxSkeleton({ variant: 'rect', width: 160, height: 36 });
        assert.equal(rect.style.width, '160px');
        assert.ok(rect.className.includes('lvx-skeleton--rect'));

        // 2. ErrorState：role=alert + 三段式结构 + warn 变体 + 操作行
        let clicked = false;
        const err = api.lvxErrorState({
            icon: '⚠️', title: '加载失败', desc: '网络异常',
            actions: [api.lvxButton({ label: '重试', variant: 'primary', sm: true, onClick: () => { clicked = true; } })],
        });
        assert.equal(err.getAttribute('role'), 'alert');
        assert.ok(err.className.includes('lvx-error'));
        assert.equal(err.children.length, 4, 'icon + title + desc + actions');
        const retryBtn = findAll(err, el => el.tagName === 'button')[0];
        retryBtn.dispatch('click');
        assert.equal(clicked, true);
        const warn = api.lvxErrorState({ title: '提示', tone: 'warn' });
        assert.ok(warn.className.includes('lvx-error--warn'));
        // 3. 错误警示域白名单语义：error 结构自身不携带装饰动效属性
        const decorativeAttrs = Object.keys(err).filter(k => k.indexOf('attr:data-lv') === 0);
        assert.equal(decorativeAttrs.length, 0);
    } finally { c.close(); }
});

test('DL2-MASCOT: 吉祥物微形态与低调纪律 (7 新姿态 + mini/badge/empty/walker + data-lv-mascot 门控)', () => {
    // 纯字符串层：无 document 上下文（模块级样式注入自动跳过）
    const M = load('mascots.ts').api;

    // 1. 全部 12 形态均可渲染，且新 7 姿态非空
    const poses = ['wave', 'study', 'celebrate', 'sleep', 'carry', 'peek', 'think', 'run', 'read', 'heart', 'rest', 'check', 'sync', 'alert', 'idea', 'write', 'search', 'head'];
    for (const pose of poses) {
        const svg = M.lvMascot(pose);
        assert.ok(svg.includes('class="lvx-mascot"'), `pose ${pose} renders base class`);
        assert.ok(svg.includes('aria-hidden="true"'), `pose ${pose} stays decorative`);
    }

    // 2. head 特殊紧凑视箱 + size 按视箱比例换算
    assert.ok(M.lvMascot('head').includes('viewBox="34 0 76 70"'));
    assert.ok(M.lvMascot('head', { size: 24 }).includes('width="24"'));
    assert.ok(M.lvMascot('wave', { size: 64 }).includes('height="57"')); // 64 * 128/144 = 56.9 -> 57

    // 3. 微形态 mini：默认 20px + --mini 类；breath 挂双门控类
    const mini = M.lvMascotMini('run', { size: 18, breath: true });
    assert.ok(mini.includes('width="18"'), 'mini size respected');
    assert.ok(mini.includes('lvx-mascot--mini'), 'mini class');
    assert.ok(mini.includes('lvx-mascot--breath'), 'breath class');
    assert.ok(!M.lvMascotMini('peek').includes('lvx-mascot--breath'), 'breath opt-in only');

    // 4. DOM 微形态工厂：mock document（on / off 两种偏好）
    const mkDoc = (mascotAttr) => {
        const els = [];
        const mk = (tag) => {
            const el = {
                tagName: tag.toUpperCase(), children: [], style: {}, _html: '', _cls: '', textContent: '',
                set innerHTML(v) { this._html = v; }, get innerHTML() { return this._html; },
                set className(v) { this._cls = v; }, get className() { return this._cls; },
                appendChild(ch) { this.children.push(ch); return ch; },
                setAttribute(k, v) { this['attr:' + k] = v; },
                getAttribute(k) { return this['attr:' + k] === undefined ? null : this['attr:' + k]; },
            };
            els.push(el);
            return el;
        };
        const doc = {
            documentElement: { getAttribute: () => mascotAttr },
            createElement: mk,
            getElementById: () => null,
            head: { appendChild() {} },
        };
        doc.documentElement.appendChild = () => {};
        return { doc, els };
    };

    // 4a. 偏好开启：badge 渲染微驴 + pointer-events 纪律
    const onCtx = mkDoc('on');
    const MOn = load('mascots.ts', {}, { document: onCtx.doc }).api;
    const badge = MOn.lvMascotBadge('head', { size: 20 });
    assert.equal(badge.tagName, 'SPAN');
    assert.ok(badge._html.includes('lvx-mascot--mini'), 'badge renders mini mascot');
    assert.ok(badge.style.cssText.includes('pointer-events:none'), 'badge never intercepts pointer');
    assert.ok(badge.getAttribute('aria-hidden') === 'true', 'badge decorative for a11y');

    // 4b. 偏好关闭：badge/empty/walker 返回零占位空壳
    const offCtx = mkDoc('off');
    const MOff = load('mascots.ts', {}, { document: offCtx.doc }).api;
    assert.equal(MOff.lvMascotBadge('peek')._html, '', 'badge gated to empty shell');
    const emptyOff = MOff.lvMascotEmpty('sleep', { title: '暂无数据', hint: 'x' });
    assert.equal(emptyOff.children.length, 2, 'gated empty keeps text layers only');
    const walkerOff = MOff.lvMascotWalker();
    assert.equal(walkerOff.el._html, '', 'walker gated to empty shell');

    // 4c. empty：开启时 微驴 + 标题 + 提示 三层结构
    const emptyOn = MOn.lvMascotEmpty('peek', { title: '暂无待复习卡片', hint: '休息一会儿也不错' });
    assert.equal(emptyOn.children.length, 3, 'empty: holder + title + hint');
    assert.ok(emptyOn.children[0]._html.includes('lvx-mascot--breath'), 'empty mascot breathes');
    assert.equal(emptyOn.children[1].textContent, '暂无待复习卡片');
    assert.equal(emptyOn.children[2].textContent, '休息一会儿也不错');

    // 4d. walker：setProgress 钳制到 0~100 并写入 left
    const walker = MOn.lvMascotWalker({ pose: 'run', size: 18 });
    assert.ok(walker.el.className === 'lvx-mascot-walker', 'walker class');
    assert.ok(walker.el._html.includes('lvx-mascot--mini'), 'walker mounts runner');
    walker.setProgress(58);
    assert.equal(walker.el.style.left, '58%');
    walker.setProgress(150);
    assert.equal(walker.el.style.left, '100%');
    walker.setProgress(-7);
    assert.equal(walker.el.style.left, '0%');

    // 5. 低调纪律 CSS：pointer-events 锁定 + 双重动效门控随形态下发
    assert.ok(M.LV_MASCOT_CSS.includes('.lvx-mascot--mini{pointer-events:none'), 'mini pointer lock');
    assert.ok(M.LV_MASCOT_CSS.includes('[data-lv-motion="minimal"] [data-lv-ui] .lvx-mascot--breath'), 'breath gated by motion pref');
    assert.ok(M.LV_MASCOT_CSS.includes('.lvx-mascot-walker{position:absolute'), 'walker positioning');
});

test('ECO-032: 罗盘设置重构为 760×560px 独立分类窗口与 Section 驱动扩展架构', async () => {
    let customRendered = false;
    const bodyChildren = [];
    const elementsById = {};
    const makeEl = (tag) => {
        const classSet = new Set();
        const listeners = {};
        const el = {
            tagName: tag,
            children: [],
            className: '',
            textContent: '',
            innerHTML: '',
            style: {},
            classList: {
                add: c => classSet.add(c),
                remove: c => classSet.delete(c),
                contains: c => classSet.has(c),
            },
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            querySelector(sel) {
                if (sel === '.lv-qw-card') return makeEl('div');
                if (sel === '.lv-qw-body') return makeEl('div');
                if (sel === '.lv-qw-tip') return makeEl('span');
                if (sel === '.lv-cfg-sidebar') return makeEl('div');
                if (sel === '.lv-cfg-panel') return makeEl('div');
                return null;
            },
            querySelectorAll(sel) { return []; },
            addEventListener(t, fn) { (listeners[t] = listeners[t] || []).push(fn); },
            remove() {},
        };
        return el;
    };
    const mockDoc = {
        getElementById: id => elementsById[id] || null,
        createElement: tag => makeEl(tag),
        body: {
            appendChild: child => { bodyChildren.push(child); return child; },
            removeChild: () => {},
        },
        querySelectorAll: () => [],
        querySelector: () => null,
    };

    const mockWin = {
        document: mockDoc,
        addEventListener: () => {},
        removeEventListener: () => {},
        setTimeout: (...args) => globalThis.setTimeout(...args),
        clearTimeout: (...args) => globalThis.clearTimeout(...args),
    };

    const c = load('lv-notice-kit.ts', mockWin, { document: mockDoc });
    try {
        const { openQuickWorkspaceConfig, registerQuickWorkspaceSection, lvLaunchpad } = c.api;
        assert.ok(typeof openQuickWorkspaceConfig === 'function', 'openQuickWorkspaceConfig must be exported');
        assert.ok(typeof registerQuickWorkspaceSection === 'function', 'registerQuickWorkspaceSection must be exported');
        assert.ok(typeof lvLaunchpad.openSettings === 'function', 'lvLaunchpad.openSettings must be wired');

        // ① 注册自定义扩展 Section
        const unregister = registerQuickWorkspaceSection({
            id: 'custom-plugin-cfg',
            title: '测试扩展',
            icon: '🧪',
            badge: '扩展',
            render: (panel, toast) => {
                customRendered = true;
            },
        });

        // ② 打开设置中枢指定分类
        openQuickWorkspaceConfig('custom-plugin-cfg');
        assert.equal(customRendered, true, 'custom registered section must render upon opening');

        // ③ 注销扩展 Section
        unregister();
    } finally {
        c.close();
    }
});

test('ECO-033: 重复文档内容级嵌入式双栏 Diff 直观对比与 LCS 差异算法', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        const { computeBlockLevelLcsDiff, lvDeduplicator } = c.api;
        assert.ok(typeof computeBlockLevelLcsDiff === 'function', 'computeBlockLevelLcsDiff must be exported');
        assert.ok(typeof lvDeduplicator.getDocContentBlocks === 'function', 'getDocContentBlocks must be wired');

        // ① 完全相同的块比对
        const blocksIdenticalA = [
            { id: '1', content: '思源笔记是一款注重隐私的个人知识库', type: 'p' },
            { id: '2', content: '小驴插件生态为思源笔记提供强大的记忆与复习能力', type: 'p' },
        ];
        const blocksIdenticalB = [
            { id: '3', content: '思源笔记是一款注重隐私的个人知识库', type: 'p' },
            { id: '4', content: '小驴插件生态为思源笔记提供强大的记忆与复习能力', type: 'p' },
        ];
        const diff1 = computeBlockLevelLcsDiff(blocksIdenticalA, blocksIdenticalB);
        assert.equal(diff1.similarityPercent, 100);
        assert.equal(diff1.identicalCount, 2);
        assert.equal(diff1.uniqueCountA, 0);
        assert.equal(diff1.uniqueCountB, 0);

        // ② 包含增量独有块与微改动块的比对
        const blocksA = [
            { id: '1', content: '思源笔记知识管理系统', type: 'h' },
            { id: '2', content: '核心特性包含双向链接与块级引用', type: 'p' },
            { id: '3', content: '真身独有的一段补充备忘信息', type: 'p' },
        ];
        const blocksB = [
            { id: '4', content: '思源笔记知识管理系统', type: 'h' },
            { id: '5', content: '核心特性包含双向链接与强大的块级引用', type: 'p' },
            { id: '6', content: '副本独有的临时笔记内容', type: 'p' },
        ];
        const diff2 = computeBlockLevelLcsDiff(blocksA, blocksB);
        assert.ok(diff2.similarityPercent < 100);
        assert.equal(diff2.identicalCount, 1);
        assert.ok(diff2.rows.some(r => r.type === 'diff' && r.blockB?.diffHtml?.includes('<ins')));
        assert.ok(diff2.rows.some(r => r.type === 'unique_a'));
        assert.ok(diff2.rows.some(r => r.type === 'unique_b'));
    } finally {
        c.close();
    }
});

test('ECO-034: 小驴全能块助手通用中枢与资产库 (Universal Block Assistant & Action Store)', async () => {
    const fakeStorage = new Map();
    const mockStorage = {
        getItem: (k) => fakeStorage.get(k) || null,
        setItem: (k, v) => fakeStorage.set(k, String(v)),
        removeItem: (k) => fakeStorage.delete(k),
        clear: () => fakeStorage.clear(),
    };

    const mockPlugins = [
        {
            name: 'sy-mindmap',
            displayName: '思维导图',
            commands: [{ langKey: 'openMap', langText: '展开思维导图' }]
        },
        {
            name: 'my-custom-plugin',
            displayName: '自定义效率工具',
            commands: [{ langKey: 'doAction', langText: '快速处理此块' }]
        }
    ];

    const fakeWindow = {
        siyuan: {
            ws: {
                app: {
                    plugins: mockPlugins
                }
            }
        },
        dispatchEvent: () => {}
    };

    const c = load('lv-notice-kit.ts', fakeWindow, {
        localStorage: mockStorage,
        window: fakeWindow
    });

    try {
        const { lvBlockAssistant } = c.api;
        assert.ok(lvBlockAssistant, 'lvBlockAssistant must be exported');
        assert.equal(typeof lvBlockAssistant.getActions, 'function');
        assert.equal(typeof lvBlockAssistant.getStoreConfig, 'function');
        assert.equal(typeof lvBlockAssistant.scanInstalledPlugins, 'function');

        // ① 基础内置动作库覆盖
        const allActions = lvBlockAssistant.getActions();
        assert.ok(allActions.length >= 20, `Action catalog should have >= 20 actions, got ${allActions.length}`);

        // 原生增强覆盖
        assert.ok(allActions.some(a => a.id === 'focus-block' && a.group === 'native'));
        assert.ok(allActions.some(a => a.id === 'toggle-block-fold' && a.group === 'native'));
        assert.equal(allActions.some(a => a.id === 'toggle-fold-block'), false);
        assert.ok(allActions.some(a => a.id === 'native-move-up' && a.group === 'organization'));
        assert.ok(allActions.some(a => a.id === 'duplicate-block' && a.group === 'organization'));
        assert.equal(allActions.some(a => a.id === 'native-clone-block'), false);
        assert.ok(allActions.some(a => a.id === 'copy-plain-text' && a.group === 'clipboard'));
        assert.ok(allActions.some(a => a.id === 'copy-block-id' && a.group === 'clipboard'));

        // 学习记忆与生态覆盖
        assert.ok(allActions.some(a => a.id === 'edit-card-qa' && a.group === 'study'));
        assert.ok(allActions.some(a => a.id === 'to-exam-question' && a.group === 'study'));
        assert.ok(allActions.some(a => a.id === 'to-glean-library' && a.group === 'reading'));
        assert.ok(allActions.some(a => a.id === 'bind-checkin-item' && a.group === 'time'));

        // ② 热门第三方插件深度适配与状态探查
        const mindmapAction = allActions.find(a => a.id === 'community-mindmap');
        assert.ok(mindmapAction, 'community-mindmap should exist');
        assert.equal(mindmapAction.installed, true, 'sy-mindmap is in plugins, installed should be true');

        assert.equal(lvBlockAssistant.hotkey, 'Alt+B');
        assert.ok(allActions.some(a => a.id === 'copy-code-for-snippet'));
        assert.ok(allActions.some(a => a.id === 'plugin-toc-locate'));
        assert.ok(allActions.some(a => a.id === 'plugin-mermaid-zoom'));
        // Wave 1C 强制清退的高危/空壳动作绝不暴露
        for (const droppedId of ['plugin-code-run', 'plugin-calendar-event', 'plugin-kanban-card', 'plugin-card-toolbox-qa', 'plugin-dailynote-append', 'plugin-image-tools', 'plugin-table-format']) {
            assert.equal(allActions.some(a => a.id === droppedId), false, `${droppedId} must be retired (Wave 1C / P1-8)`);
        }

        // ③ 任意第三方插件的动态命令反射嗅探
        const dynamicAction = allActions.find(a => a.id.includes('my-custom-plugin'));
        assert.ok(dynamicAction, 'dynamically discovered action should be registered');
        assert.equal(dynamicAction.label, '快速处理此块');
        assert.equal(dynamicAction.sourcePlugin, '自定义效率工具');
        assert.equal(dynamicAction.installed, true);

        // ④ 偏好存储与常驻/启用过滤
        const initialCfg = lvBlockAssistant.getStoreConfig();
        assert.ok(initialCfg.enabledActionIds.length > 0);
        assert.equal(initialCfg.pinnedActionIds[0], 'morph-block-type');
        assert.equal(initialCfg.doubleClickActionId, 'morph-block-type');

        // 保存用户自定义装配
        lvBlockAssistant.saveStoreConfig({
            version: 1,
            enabledActionIds: ['focus-block', 'copy-plain-text'],
            pinnedActionIds: ['focus-block']
        });

        const enabled = lvBlockAssistant.getEnabledActions();
        assert.equal(enabled.length, 2);
        assert.ok(enabled.some(a => a.id === 'focus-block'));
        assert.ok(enabled.some(a => a.id === 'copy-plain-text'));

        const pinned = lvBlockAssistant.getPinnedActions();
        assert.equal(pinned.length, 1);
        assert.equal(pinned[0].id, 'focus-block');

        // ⑤ 恢复默认配置
        lvBlockAssistant.resetStoreConfig();
        const resetCfg = lvBlockAssistant.getStoreConfig();
        assert.ok(resetCfg.enabledActionIds.length >= 10);
    } finally {
        c.close();
    }
});

test('ECO-036: Universal Block Assistant 第三方插件 commands 扫描有界 TTL 缓存与失效机制 (OPT-01)', async () => {
    let mockTime = 100000;
    const MockDate = class extends Date {
        static now() { return mockTime; }
    };

    const mockPlugins = [
        {
            name: 'sy-mindmap',
            displayName: '思维导图',
            commands: [{ langKey: 'openMap', langText: '展开思维导图' }]
        },
        {
            name: 'custom-reader',
            displayName: '阅读辅助',
            commands: [{ langKey: 'formatParagraph', langText: '段落精排' }]
        }
    ];

    const fakeWindow = {
        siyuan: {
            ws: {
                app: {
                    plugins: mockPlugins
                }
            }
        },
        dispatchEvent: () => {}
    };

    const fakeStorage = new Map();
    const mockStorage = {
        getItem: (k) => fakeStorage.get(k) || null,
        setItem: (k, v) => fakeStorage.set(k, String(v)),
        removeItem: (k) => fakeStorage.delete(k),
        clear: () => fakeStorage.clear(),
    };

    const c = load('lv-notice-kit.ts', fakeWindow, {
        localStorage: mockStorage,
        window: fakeWindow,
        Date: MockDate,
    });

    try {
        const { lvBlockAssistant } = c.api;
        assert.ok(lvBlockAssistant, 'lvBlockAssistant must be exported');

        // ① 初次加载：冷启动首次扫描，验证初始状态
        const status0 = lvBlockAssistant.getScanCacheStatus();
        assert.equal(status0.scanCount, 1, 'Initial load should perform exactly 1 scan');
        assert.equal(status0.lastScanTime, 100000);
        assert.equal(status0.ttlMs, 5000);
        assert.equal(status0.fingerprint, 'sy-mindmap|custom-reader');

        const initialActions = lvBlockAssistant.getActions();
        assert.ok(initialActions.some(a => a.id === 'plugin-cmd:custom-reader:formatParagraph'));

        // ② 缓存窗口内重复 hover / 读取不重复扫（TTL 5s 内）
        mockTime = 102000; // 前进 2 秒 (< 5s)
        // 模拟外部插件在此期间动态加了命令
        mockPlugins[1].commands.push({ langKey: 'selectWord', langText: '词汇高亮' });

        for (let i = 0; i < 10; i++) {
            lvBlockAssistant.getPinnedActions();
            lvBlockAssistant.getEnabledActions();
            lvBlockAssistant.getActions();
        }

        const status1 = lvBlockAssistant.getScanCacheStatus();
        assert.equal(status1.scanCount, 1, 'Within 5s TTL window, 30 repeated reads must NOT re-scan');
        assert.equal(lvBlockAssistant.getActions().some(a => a.id === 'plugin-cmd:custom-reader:selectWord'), false, 'Cached result does not expose new command until refresh');

        // ③ 强制刷新立即刷新（用户主动打开/刷新块助手资产库）
        const forcedActions = lvBlockAssistant.scanInstalledPlugins(true);
        const status2 = lvBlockAssistant.getScanCacheStatus();
        assert.equal(status2.scanCount, 2, 'scanInstalledPlugins(true) must increment scanCount');
        assert.equal(status2.lastScanTime, 102000);
        assert.ok(forcedActions.some(a => a.id === 'plugin-cmd:custom-reader:selectWord'), 'Force refresh discovers dynamically added command');

        // ④ TTL 到期自动刷新
        mockPlugins[1].commands.push({ langKey: 'transQuote', langText: '转换引述' });
        mockTime = 104000; // 距离上次强制扫描仅 2s，依然命中缓存
        assert.equal(lvBlockAssistant.getActions().some(a => a.id === 'plugin-cmd:custom-reader:transQuote'), false);
        assert.equal(lvBlockAssistant.getScanCacheStatus().scanCount, 2);

        mockTime = 107500; // 距离上次强制扫描 5.5s (> 5s TTL)，应该自动刷新
        const refreshedActions = lvBlockAssistant.getActions();
        const status3 = lvBlockAssistant.getScanCacheStatus();
        assert.equal(status3.scanCount, 3, 'Expired TTL must trigger auto-refresh on read');
        assert.equal(status3.lastScanTime, 107500);
        assert.ok(refreshedActions.some(a => a.id === 'plugin-cmd:custom-reader:transQuote'));

        // ⑤ 插件数/集合变化立即刷新（即使在 TTL 窗口内）
        mockTime = 108000; // 仅过 500ms，在 TTL 窗口内
        mockPlugins.push({
            name: 'sy-ocr-block',
            displayName: '文字识别',
            commands: [{ langKey: 'ocrExtractText', langText: '提取文字' }]
        });
        // 插件集合由 2 个变为 3 个，指纹变化
        const pluginChangeActions = lvBlockAssistant.getActions();
        const status4 = lvBlockAssistant.getScanCacheStatus();
        assert.equal(status4.scanCount, 4, 'Plugin list change must invalidate cache immediately even inside TTL');
        assert.equal(status4.fingerprint, 'sy-mindmap|custom-reader|sy-ocr-block');
        assert.ok(pluginChangeActions.some(a => a.id === 'plugin-cmd:sy-ocr-block:ocrExtractText'));

        // ⑥ 扫描失败可安全恢复（异常隔离与自愈：真实抛错注入）
        const preErrorStatus = lvBlockAssistant.getScanCacheStatus();
        assert.equal(preErrorStatus.scanCount, 4);
        assert.equal(preErrorStatus.lastScanTime, 108000);

        // 构造真实数组，其中一个插件的 commands getter 真实抛出异常
        let errorInjected = true;
        const explosivePlugin = {
            name: 'sy-explosive-plugin',
            displayName: '故障插件',
            get commands() {
                if (errorInjected) {
                    throw new Error('Simulated transient IPC failure during command scan');
                }
                return [{ langKey: 'selectRecoveredBlock', langText: '选择自愈块' }];
            }
        };

        // 真实数组：Array.isArray(plugins) 为 true，确保进入扫描内部执行
        fakeWindow.siyuan.ws.app.plugins = [...mockPlugins, explosivePlugin];
        mockTime = 120000; // TTL 过期时间

        // 强制触发扫描，此时必定在遍历 commands 时真实抛出异常并由 catch 兜底
        const fallbackActions = lvBlockAssistant.scanInstalledPlugins(true);

        // 断言：异常被安全捕获，未崩退抛出，返回现有可用动作
        assert.ok(Array.isArray(fallbackActions));
        assert.ok(fallbackActions.length > 0);

        // 核心契约：异常时 scanCount 与 lastScanTime 绝对未更新！
        const postErrorStatus = lvBlockAssistant.getScanCacheStatus();
        assert.equal(postErrorStatus.scanCount, 4, 'Failed scan must NOT increment scanCount');
        assert.equal(postErrorStatus.lastScanTime, 108000, 'Failed scan must NOT update lastScanTime');
        assert.notEqual(postErrorStatus.lastScanTime, 120000, 'Failed scan must NOT commit the error timestamp');

        // 恢复正常宿主环境：解除故障注入
        errorInjected = false;
        mockTime = 125000;

        // 恢复后下一次自然扫描（因为 lastScanTime 停留在 108000，125000 - 108000 = 17s > 5s TTL）能自动触发重扫
        const recoveredActions = lvBlockAssistant.getActions();
        const postRecoveryStatus = lvBlockAssistant.getScanCacheStatus();

        // 核心契约：恢复后扫描成功，scanCount 增至 5，lastScanTime 更新为 125000
        assert.equal(postRecoveryStatus.scanCount, 5, 'Subsequent scan after error recovery must succeed and increment scanCount');
        assert.equal(postRecoveryStatus.lastScanTime, 125000, 'Subsequent scan after error recovery must update lastScanTime');
        assert.ok(recoveredActions.some(a => a.id === 'plugin-cmd:sy-explosive-plugin:selectRecoveredBlock'), 'Recovered scan must discover actions from the recovered plugin');
    } finally {
        c.close();
    }
});


test('DL2-GLUE: Svelte 5 胶水指令 (use:lvxAction / use:lvxAutoRoot) 与四大宿主表面脚手架契约测试', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: {
                _props: {},
                setProperty(k, v) { el.style._props[k] = String(v); el.style[k] = String(v); },
                getPropertyValue(k) { return el.style._props[k] || ''; },
            },
            dataset: {}, value: '', disabled: false,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); if (k.startsWith('data-')) el.dataset[k.slice(5).replace(/-([a-z])/g, (_, g) => g.toUpperCase())] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            removeAttribute(k) { delete el[`attr:${k}`]; },
            appendChild(child) { child.parentNode = el; el.children.push(child); return child; },
            removeChild(child) {
                const idx = el.children.indexOf(child);
                if (idx !== -1) { el.children.splice(idx, 1); child.parentNode = null; }
                return child;
            },
            getBoundingClientRect() { return { left: 0, top: 0, width: 200, height: 100 }; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            removeEventListener(type, fn) {},
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createElementNS: (ns, tag) => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };

    // 1. 测试 lv-ui.ts 中的四大宿主表面脚手架与历史变量重定向
    const cUi = load('lv-ui.ts', {}, { document: mockDoc });
    const apiUi = cUi.api;

    try {
        // 1.1 setupLvUiRoot & applyLegacyTokenBridge
        const rootDiv = mockDoc.createElement('div');
        apiUi.setupLvUiRoot(rootDiv);
        assert.equal(rootDiv.getAttribute('data-lv-ui'), '1');
        assert.equal(rootDiv.style.getPropertyValue('--home-primary'), 'var(--lvx-brand)');
        assert.equal(rootDiv.style.getPropertyValue('--contacts-orange'), 'var(--lvx-energy)');
        assert.equal(rootDiv.style.getPropertyValue('--switch-primary'), 'var(--lvx-brand)');

        // 1.2 mountLvDockSurface
        const dockEl = mockDoc.createElement('div');
        const dockHandle = apiUi.mountLvDockSurface({ container: dockEl, padding: '10px' });
        assert.equal(dockEl.getAttribute('data-lv-surface'), 'dock');
        assert.equal(dockEl.getAttribute('data-lv-ui'), '1');
        dockHandle.unmount();
        assert.equal(dockEl.getAttribute('data-lv-surface'), null);

        // 1.3 mountLvTabSurface
        const tabEl = mockDoc.createElement('div');
        const tabHandle = apiUi.mountLvTabSurface({ container: tabEl });
        assert.equal(tabEl.getAttribute('data-lv-surface'), 'tab');
        assert.equal(tabEl.getAttribute('data-lv-ui'), '1');
        tabHandle.unmount();
        assert.equal(tabEl.getAttribute('data-lv-surface'), null);

        // 1.4 mountLvPopoverSurface
        const popEl = mockDoc.createElement('div');
        const popHandle = apiUi.mountLvPopoverSurface({ container: popEl });
        assert.equal(popEl.getAttribute('data-lv-surface'), 'popover');
        popHandle.unmount();

        // 1.5 mountLvDrawerSurface
        const drawEl = mockDoc.createElement('div');
        const drawHandle = apiUi.mountLvDrawerSurface({ container: drawEl, side: 'bottom' });
        assert.equal(drawEl.getAttribute('data-lv-surface'), 'drawer');
        drawHandle.unmount();
    } finally {
        cUi.close();
    }

    // 2. 测试 svelte-action.ts 中的声明式 use:lvxAction 与 use:lvxAutoRoot
    const cAction = load('ui/svelte-action.ts', {}, { document: mockDoc });
    const apiAct = cAction.api;

    try {
        // 2.1 use:lvxAutoRoot
        const autoRootDiv = mockDoc.createElement('div');
        const rootRes = apiAct.lvxAutoRoot(autoRootDiv, { surface: 'dock' });
        assert.equal(autoRootDiv.getAttribute('data-lv-ui'), '1');
        assert.equal(autoRootDiv.getAttribute('data-lv-surface'), 'dock');
        assert.equal(autoRootDiv.style.getPropertyValue('--home-primary'), 'var(--lvx-brand)');
        rootRes.destroy();

        // 2.2 use:lvxAction 挂载与响应式更新
        const hostDiv = mockDoc.createElement('div');
        let factoryCalls = 0;
        const dummyFactory = opts => {
            factoryCalls++;
            const el = mockDoc.createElement('span');
            el.textContent = opts.text;
            return el;
        };

        const actionInstance = apiAct.lvxAction(hostDiv, {
            factory: dummyFactory,
            options: { text: 'Hello DL2' },
        });

        assert.equal(factoryCalls, 1);
        assert.equal(hostDiv.children.length, 1);
        assert.equal(hostDiv.children[0].textContent, 'Hello DL2');

        // 测试 update 响应式更新
        actionInstance.update({
            factory: dummyFactory,
            options: { text: 'Updated DL2' },
        });
        assert.equal(factoryCalls, 2);
        assert.equal(hostDiv.children.length, 1);
        assert.equal(hostDiv.children[0].textContent, 'Updated DL2');

        // 测试 destroy 销毁
        actionInstance.destroy();
        assert.equal(hostDiv.children.length, 0);
    } finally {
        cAction.close();
    }
});

test('ECO-035: Universal block type morphing engine (extractCoreMarkdown/BLOCK_MORPH_TARGETS/morphBlockTypeTo/openBlockTypeMorphPicker)', async () => {
    const kernelMock = {
        fetchSyncPost: async (endpoint) => endpoint === '/api/notebook/lsNotebooks'
            ? { code: 0, msg: '', data: { notebooks: [] } }
            : { code: 0, msg: '', data: [{ box: 'nb-plain' }] },
    };
    const c = load('lv-notice-kit.ts', { __LV_HOST_API__: kernelMock }, { __LV_HOST_API__: kernelMock });
    try {
        const {
            BLOCK_MORPH_TARGETS,
            extractCoreMarkdown,
            detectCurrentBlockType,
            morphBlockTypeTo,
            openBlockTypeMorphPicker,
            lvBlockAssistant,
        } = c.api;

        // 1. BLOCK_MORPH_TARGETS 契约完整性
        assert.ok(Array.isArray(BLOCK_MORPH_TARGETS), 'BLOCK_MORPH_TARGETS must be an array');
        assert.ok(BLOCK_MORPH_TARGETS.length >= 14, 'must support at least 14 core block types');
        const targetIds = BLOCK_MORPH_TARGETS.map(t => t.id);
        assert.ok(targetIds.includes('paragraph'), 'must support paragraph');
        assert.ok(targetIds.includes('task'), 'must support task');
        assert.ok(targetIds.includes('list'), 'must support bullet list');
        assert.ok(targetIds.includes('ordered-list'), 'must support ordered list');
        assert.ok(targetIds.includes('h1'), 'must support h1');
        assert.ok(targetIds.includes('h2'), 'must support h2');
        assert.ok(targetIds.includes('h3'), 'must support h3');
        assert.ok(targetIds.includes('quote'), 'must support quote');
        assert.ok(targetIds.includes('callout'), 'must support callout');
        assert.ok(targetIds.includes('code'), 'must support code');
        assert.ok(targetIds.includes('math'), 'must support math');

        // 2. extractCoreMarkdown 正则无损抽取算法
        assert.equal(extractCoreMarkdown('这是一个普通段落 {: id="2026"}'), '这是一个普通段落');
        assert.equal(extractCoreMarkdown('## 章节标题 {: id="2026"}'), '章节标题');
        assert.equal(extractCoreMarkdown('* [ ] 待办任务项'), '待办任务项');
        assert.equal(extractCoreMarkdown('- [x] 已完成待办项'), '已完成待办项');
        assert.equal(extractCoreMarkdown('* 项目符号列表'), '项目符号列表');
        assert.equal(extractCoreMarkdown('1. 有序数字列表'), '有序数字列表');
        assert.equal(extractCoreMarkdown('> 引用名言语句\n> 第二行引用'), '引用名言语句\n第二行引用');
        assert.equal(extractCoreMarkdown('> [!NOTE]\n> 核心提示高亮内容'), '核心提示高亮内容');
        assert.equal(extractCoreMarkdown('```typescript\nconst x = 42;\n```'), 'const x = 42;');
        assert.equal(extractCoreMarkdown('$$\n\\int e^x dx = e^x\n$$'), '\\int e^x dx = e^x');

        // 3. detectCurrentBlockType 智能探测
        assert.equal(detectCurrentBlockType(null, '### 三级标题'), 'h3');
        assert.equal(detectCurrentBlockType(null, '* [ ] 今日任务'), 'task');
        assert.equal(detectCurrentBlockType(null, '> 引述文字'), 'quote');
        assert.equal(detectCurrentBlockType(null, '> [!NOTE]\n> 提示文字'), 'callout');
        assert.equal(detectCurrentBlockType(null, '```python\nprint(1)\n```'), 'code');
        assert.equal(detectCurrentBlockType(null, '普通正文内容'), 'paragraph');

        // 4. morphBlockTypeTo 调度转换
        let updatedPayload = null;
        const mockUpdateBlock = async (dataType, data, id) => {
            updatedPayload = { dataType, data, id };
            return { code: 0 };
        };
        const mockShowMessage = (msg, timeout, type) => {};

        // 将段落转为待办任务
        const okTask = await morphBlockTypeTo('b-test-1', 'task', {
            readMarkdownFn: async () => '需要准备会议纪要',
            updateBlockFn: mockUpdateBlock,
            showMessageFn: mockShowMessage,
        });
        assert.equal(okTask, true);
        assert.deepEqual(updatedPayload, {
            dataType: 'markdown',
            data: '* [ ] 需要准备会议纪要',
            id: 'b-test-1',
        });

        // 将待办任务转为二级标题
        const okH2 = await morphBlockTypeTo('b-test-2', 'h2', {
            readMarkdownFn: async () => '* [ ] 核心架构设计 {: id="b-test-2"}',
            updateBlockFn: mockUpdateBlock,
            showMessageFn: mockShowMessage,
        });
        assert.equal(okH2, true);
        assert.deepEqual(updatedPayload, {
            dataType: 'markdown',
            data: '## 核心架构设计',
            id: 'b-test-2',
        });

        // 5. lvBlockAssistant 全局门面透出
        assert.equal(typeof lvBlockAssistant.openTypePicker, 'function');
        assert.equal(typeof lvBlockAssistant.morphType, 'function');
        assert.ok(Array.isArray(lvBlockAssistant.morphTargets));
    } finally {
        c.close();
    }
});

test('ECO-NOTICE-MOBILE-HOST: 移动/窄窗通知宿主不写桌面避让，桌面仍保留', () => {
    const makeEl = (tag = 'div') => {
        const classes = new Set();
        const attrs = {};
        const el = {
            tagName: tag.toUpperCase(), id: '', className: '', style: {}, dataset: {},
            children: [], parentElement: null, _html: '',
            setAttribute(k, v) { attrs[k] = String(v); if (k === 'id') el.id = String(v); },
            getAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k) ? attrs[k] : null; },
            removeAttribute(k) { delete attrs[k]; },
            hasAttribute(k) { return Object.prototype.hasOwnProperty.call(attrs, k); },
            appendChild(child) { child.parentElement = el; el.children.push(child); return child; },
            remove() { if (el.parentElement) { el.parentElement.children = el.parentElement.children.filter((x) => x !== el); el.parentElement = null; } },
            querySelector() { return null; },
            querySelectorAll() { return []; },
            getBoundingClientRect() { return { left: 0, top: 0, right: 0, bottom: 0, width: 0, height: 0 }; },
            addEventListener() {}, removeEventListener() {},
        };
        Object.defineProperty(el, 'innerHTML', { get: () => el._html, set: (v) => { el._html = String(v); } });
        el.classList = {
            add: (...cls) => { cls.forEach((c) => classes.add(c)); el.className = [...classes].join(' '); },
            remove: (...cls) => { cls.forEach((c) => classes.delete(c)); el.className = [...classes].join(' '); },
            contains: (c) => classes.has(c),
        };
        return el;
    };
    const build = ({ mobile, narrow = false, width, ballRect, popRect }) => {
        const body = makeEl('body');
        const head = makeEl('head');
        const html = makeEl('html');
        html.appendChild(head);
        html.appendChild(body);
        const host = makeEl('div');
        host.id = 'lv-notice-host';
        body.appendChild(host);
        const ball = makeEl('div');
        ball.className = 'sw-floating-ball';
        ball.getBoundingClientRect = () => ballRect;
        const pop = makeEl('div');
        pop.id = 'lv-desktop-launchpad-popover';
        pop.getBoundingClientRect = () => popRect;
        const doc = {
            body, head, documentElement: html, hidden: false,
            getElementById(id) {
                if (id === 'lv-notice-host') return host;
                if (id === 'lv-desktop-launchpad-popover') return pop;
                return null;
            },
            querySelectorAll(sel) { return String(sel).includes('.sw-floating-ball') ? [ball] : []; },
            querySelector() { return null; },
            createElement(t) { return makeEl(t); },
            addEventListener() {}, removeEventListener() {},
        };
        const win = {
            innerWidth: width ?? (mobile ? 390 : 1440),
            innerHeight: mobile ? 844 : 900,
            location: { pathname: mobile ? '/stage/build/mobile/' : '/stage/build/desktop/' },
            matchMedia: () => ({ matches: mobile || narrow }),
        };
        return { win, doc, host };
    };
    const ballRect = { left: 300, top: 760, right: 360, bottom: 820, width: 60, height: 60 };
    const popRect = { left: 250, top: 100, right: 770, bottom: 700, width: 520, height: 600 };
    class MockMO { constructor(cb) { this.cb = cb; } observe() {} disconnect() {} }

    const mobileDom = build({ mobile: true, ballRect, popRect });
    const cMobile = load('lv-notice-kit.ts', mobileDom.win, {
        document: mobileDom.doc, navigator: { userAgent: 'Mobile' }, MutationObserver: MockMO,
    });
    try {
        cMobile.api.lvNotify.silent({ message: 'init', duration: 0 });
        mobileDom.win.__LV_SYNC_NOTICE_AVOIDANCE__();
        assert.equal(mobileDom.host.style.bottom, '', '移动端宿主不得写桌面 bottom 避让');
        assert.equal(mobileDom.host.style.right, '', '移动端宿主不得写桌面 right 避让');
        assert.equal(mobileDom.host.hasAttribute('data-lv-avoiding'), false);
        assert.equal(mobileDom.host.hasAttribute('data-lv-avoiding-popover'), false);
    } finally { cMobile.close(); }

    // 窄桌面：pathname/UA 都是桌面，但 CSS 的 max-width:640px 命中顶部全宽布局；
    // 必须与移动端一样清掉桌面避让，否则删掉 matchMedia 子句时本用例会失败。
    const narrowDom = build({ mobile: false, narrow: true, width: 600, ballRect, popRect });
    const cNarrow = load('lv-notice-kit.ts', narrowDom.win, {
        document: narrowDom.doc, navigator: { userAgent: 'Desktop' }, MutationObserver: MockMO,
    });
    try {
        cNarrow.api.lvNotify.silent({ message: 'init', duration: 0 });
        narrowDom.win.__LV_SYNC_NOTICE_AVOIDANCE__();
        assert.equal(narrowDom.host.style.bottom, '', '窄桌面宿主不得写桌面 bottom 避让');
        assert.equal(narrowDom.host.style.right, '', '窄桌面宿主不得写桌面 right 避让');
    } finally { cNarrow.close(); }

    const desktopDom = build({
        mobile: false,
        ballRect: { left: 1320, top: 800, right: 1380, bottom: 860, width: 60, height: 60 },
        popRect: { left: 800, top: 100, right: 1320, bottom: 700, width: 520, height: 600 },
    });
    const cDesktop = load('lv-notice-kit.ts', desktopDom.win, {
        document: desktopDom.doc, navigator: { userAgent: 'Desktop' }, MutationObserver: MockMO,
    });
    try {
        cDesktop.api.lvNotify.silent({ message: 'init', duration: 0 });
        desktopDom.win.__LV_SYNC_NOTICE_AVOIDANCE__();
        assert.ok(desktopDom.host.style.bottom, '桌面仍应应用 bottom 避让');
        assert.ok(desktopDom.host.style.right, '桌面仍应应用 right 避让');
    } finally { cDesktop.close(); }
});

// --- 重要日子 / 生日阶段 0 契约测试 ---
const importantDayNow = () => new Date(2026, 11, 7, 12, 0, 0);
const importantDayEvent = (api, patch = {}) => api.normalizeImportantDay({
    id: "home:1",
    owner: {plugin: "home", entityId: "member-1"},
    title: "张三生日",
    kind: "birthday",
    date: "1990-12-10",
    calendar: "solar",
    recurrence: "annual",
    leadStages: [30, 14, 7, 1],
    createdAt: "",
    updatedAt: "",
    ...patch,
});

test('IMPORTANT-DAY-001: leadStages 0..365、去重降序、最多 8 档', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        assert.deepEqual(plain(c.api.normalizeImportantDayLeadStages([0, 1, 365, 366, -1, 7, 7])), [365, 7, 1, 0]);
        assert.deepEqual(plain(c.api.normalizeImportantDayLeadStages([])), [30, 14, 7, 1]);
        assert.deepEqual(
            plain(c.api.normalizeImportantDayLeadStages(Array.from({length: 10}, (_, i) => i + 1))),
            [10, 9, 8, 7, 6, 5, 4, 3],
        );
    } finally { c.close(); }
});

test('IMPORTANT-DAY-002: normalize 必填/日期/once 年份未知拒绝', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const valid = importantDayEvent(c.api);
        assert.ok(valid);
        assert.deepEqual(plain(valid.leadStages), [30, 14, 7, 1]);
        assert.equal(c.api.normalizeImportantDay({...valid, id: ""}), null);
        assert.equal(c.api.normalizeImportantDay({...valid, date: "1990-02-30"}), null);
        assert.equal(c.api.normalizeImportantDay({...valid, recurrence: "once", date: "0000-12-10"}), null);
        assert.equal(c.api.normalizeImportantDay({...valid, calendar: "solar2"}), null);
        assert.equal(c.api.normalizeImportantDay({...valid, recurrence: "weekly"}), null);
    } finally { c.close(); }
});

test('IMPORTANT-DAY-003: 年度公历用本地日期键，今天/未来正确', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const today = importantDayEvent(c.api, {date: "1990-12-07"});
        const occToday = c.api.resolveImportantDayOccurrence(today, {now: importantDayNow()});
        assert.equal(occToday.occurrenceDate, "2026-12-07");
        assert.equal(occToday.daysUntil, 0);
        const future = importantDayEvent(c.api, {date: "1990-12-10"});
        const occFuture = c.api.resolveImportantDayOccurrence(future, {now: new Date(2026, 11, 7, 23, 59, 0)});
        assert.equal(occFuture.occurrenceDate, "2026-12-10");
        assert.equal(occFuture.daysUntil, 3);
    } finally { c.close(); }
});

test('IMPORTANT-DAY-004: 年度公历已过则返回下一年', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const event = importantDayEvent(c.api, {date: "1990-12-01"});
        const occ = c.api.resolveImportantDayOccurrence(event, {now: importantDayNow()});
        assert.equal(occ.occurrenceDate, "2027-12-01");
        assert.equal(occ.yearsCount, 37);
    } finally { c.close(); }
});

test('IMPORTANT-DAY-005: 2 月 29 日非闰年回退 2 月 28 日', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const event = importantDayEvent(c.api, {date: "1992-02-29"});
        const occ = c.api.resolveImportantDayOccurrence(event, {now: new Date(2026, 2, 1, 12, 0, 0)});
        assert.equal(occ.occurrenceDate, "2027-02-28");
    } finally { c.close(); }
});

test('IMPORTANT-DAY-006: 年份未知 0000-MM-DD 只按年度月日', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const event = importantDayEvent(c.api, {date: "0000-08-15"});
        const occ = c.api.resolveImportantDayOccurrence(event, {now: importantDayNow()});
        assert.equal(occ.occurrenceDate, "2027-08-15");
        assert.equal(occ.yearsCount, undefined);
    } finally { c.close(); }
});

test('IMPORTANT-DAY-007: 年度农历精确月日', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const lunar = {lunarToSolar(year, month, day, leap) {
            if (year === 2027 && month === 8 && day === 15 && !leap) return new Date(2027, 8, 15, 12);
            return null;
        }};
        const event = importantDayEvent(c.api, {date: "0000-08-15", calendar: "lunar", lunarLeap: false});
        const occ = c.api.resolveImportantDayOccurrence(event, {now: importantDayNow(), lunar});
        assert.equal(occ.occurrenceDate, "2027-09-15");
        const lunar30 = {lunarToSolar(year, month, day, leap) {
            if (year === 2027 && month === 2 && day === 30 && !leap) return new Date(2027, 2, 28, 12);
            return null;
        }};
        const event30 = importantDayEvent(c.api, {id: "home:30", date: "0000-02-30", calendar: "lunar", lunarLeap: false});
        assert.equal(c.api.resolveImportantDayOccurrence(event30, {now: importantDayNow(), lunar: lunar30}).occurrenceDate, "2027-03-28");
    } finally { c.close(); }
});

test('IMPORTANT-DAY-008: 闰月精确优先', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const lunar = {lunarToSolar(year, month, day, leap) {
            if (year === 2027 && month === 8 && day === 15 && leap) return new Date(2027, 8, 20, 12);
            if (year === 2027 && month === 8 && day === 15 && !leap) return new Date(2027, 8, 15, 12);
            return null;
        }};
        const event = importantDayEvent(c.api, {date: "0000-08-15", calendar: "lunar", lunarLeap: true});
        const occ = c.api.resolveImportantDayOccurrence(event, {now: importantDayNow(), lunar});
        assert.equal(occ.occurrenceDate, "2027-09-20");
    } finally { c.close(); }
});

test('IMPORTANT-DAY-009: 闰月缺失回退同名平月', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const lunar = {lunarToSolar(year, month, day, leap) {
            if (year === 2027 && month === 8 && day === 15 && !leap) return new Date(2027, 8, 15, 12);
            return null;
        }};
        const event = importantDayEvent(c.api, {date: "0000-08-15", calendar: "lunar", lunarLeap: true});
        const occ = c.api.resolveImportantDayOccurrence(event, {now: importantDayNow(), lunar});
        assert.equal(occ.occurrenceDate, "2027-09-15");
    } finally { c.close(); }
});

test('IMPORTANT-DAY-010: 无农历 resolver 时 lunar 返回 null', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const event = importantDayEvent(c.api, {date: "0000-08-15", calendar: "lunar"});
        assert.equal(c.api.resolveImportantDayOccurrence(event, {now: importantDayNow()}), null);
        const nullResolver = {lunarToSolar() { return null; }};
        assert.equal(c.api.resolveImportantDayOccurrence(event, {now: importantDayNow(), lunar: nullResolver}), null);
    } finally { c.close(); }
});

test('IMPORTANT-DAY-011: once 过期仍返回负 daysUntil，由窗口过滤', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const event = importantDayEvent(c.api, {recurrence: "once", date: "2026-12-01"});
        const occ = c.api.resolveImportantDayOccurrence(event, {now: importantDayNow()});
        assert.equal(occ.daysUntil, -6);
        assert.equal(c.api.listImportantDayOccurrences([event], {now: importantDayNow(), windowDays: 3}).length, 0);
        assert.equal(c.api.listImportantDayOccurrences([event], {now: importantDayNow(), windowDays: 30}).length, 1);
    } finally { c.close(); }
});

test('IMPORTANT-DAY-012: occurrenceKey / prep externalRef 稳定且截断 200', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        assert.equal(c.api.importantDayOccurrenceKey("home:1", "2026-12-10"), "home:1:2026-12-10");
        const ref = c.api.importantDayPreparationExternalRef("home:1", "2026-12-10", "cake");
        assert.equal(ref, "prep-task:home:1:2026-12-10:cake");
        assert.ok(c.api.importantDayPreparationExternalRef("x".repeat(300), "2026-12-10", "cake").length <= 200);
    } finally { c.close(); }
});

test('IMPORTANT-DAY-013: 提醒档位 0/1/7/30 的 dueDate 与 level', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const event = importantDayEvent(c.api, {leadStages: [30, 14, 7, 1, 0]});
        const reminders = c.api.buildImportantDayReminders(event, {now: importantDayNow()});
        assert.equal(reminders.length, 5);
        assert.equal(reminders.find((r) => r.stage === 0).dueDate, "2026-12-10");
        assert.equal(reminders.find((r) => r.stage === 1).dueDate, "2026-12-09");
        assert.equal(reminders.find((r) => r.stage === 7).dueDate, "2026-12-03");
        assert.equal(reminders.find((r) => r.stage === 30).level, "overdue");
    } finally { c.close(); }
});

test('IMPORTANT-DAY-014: muted 仍返回投影但标记 muted', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const event = importantDayEvent(c.api, {muted: true});
        const reminders = c.api.buildImportantDayReminders(event, {now: importantDayNow()});
        assert.ok(reminders.length > 0);
        assert.ok(reminders.every((r) => r.muted === true));
    } finally { c.close(); }
});

test('IMPORTANT-DAY-015: 聚合按 eventId 去重，home 优先', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const home = importantDayEvent(c.api, {id: "shared:1"});
        const contacts = importantDayEvent(c.api, {id: "shared:1", owner: {plugin: "contacts", entityId: "person-1"}});
        const occ = c.api.aggregateUpcomingImportantDays([
            {source: "home", events: [home]},
            {source: "contacts", events: [contacts]},
        ], {now: importantDayNow()});
        assert.equal(occ.length, 1);
        assert.equal(occ[0].source, "home");
    } finally { c.close(); }
});

test('IMPORTANT-DAY-016: 聚合按同一 eventId 去重，home 优先', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const home = importantDayEvent(c.api, {id: "shared:person-1:birthday", owner: {plugin: "home", entityId: "person-1"}});
        const contacts = importantDayEvent(c.api, {id: "shared:person-1:birthday", owner: {plugin: "contacts", entityId: "person-1"}});
        const occ = c.api.aggregateUpcomingImportantDays([
            {source: "contacts", events: [contacts]},
            {source: "home", events: [home]},
        ], {now: importantDayNow()});
        assert.equal(occ.length, 1);
        assert.equal(occ[0].source, "home");
        const refHome = importantDayEvent(c.api, {id: "home:ref-a", externalRef: "ref:same", owner: {plugin: "home", entityId: "x"}});
        const refContacts = importantDayEvent(c.api, {id: "contacts:ref-b", externalRef: "ref:same", owner: {plugin: "contacts", entityId: "y"}});
        assert.equal(c.api.aggregateUpcomingImportantDays([
            {source: "home", events: [refHome]},
            {source: "contacts", events: [refContacts]},
        ], {now: importantDayNow()}).length, 1);
    } finally { c.close(); }
});

test('IMPORTANT-DAY-017: 不同身份不按 entity/标题误合并，窗口过滤仍生效', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const home = importantDayEvent(c.api, {id: "home:3", owner: {plugin: "home", entityId: "a"}});
        const contacts = importantDayEvent(c.api, {id: "contacts:3", owner: {plugin: "contacts", entityId: "b"}});
        assert.equal(c.api.aggregateUpcomingImportantDays([
            {source: "home", events: [home]},
            {source: "contacts", events: [contacts]},
        ], {now: importantDayNow()}).length, 2);
        const sameContactA = importantDayEvent(c.api, {
            id: "contacts:anniv-a", owner: {plugin: "contacts", entityId: "person-9"},
            title: "纪念日", kind: "anniversary",
        });
        const sameContactB = importantDayEvent(c.api, {
            id: "contacts:anniv-b", owner: {plugin: "contacts", entityId: "person-9"},
            title: "纪念日", kind: "anniversary",
        });
        assert.equal(c.api.aggregateUpcomingImportantDays([
            {source: "contacts", events: [sameContactA, sameContactB]},
        ], {now: importantDayNow()}).length, 2);
        const past = importantDayEvent(c.api, {id: "home:4", recurrence: "once", date: "2026-12-01"});
        assert.equal(c.api.aggregateUpcomingImportantDays([{source: "home", events: [past]}], {now: importantDayNow(), windowDays: 3}).length, 0);
    } finally { c.close(); }
});

test('IMPORTANT-DAY-018: 旧桥适配字段映射与非法输入', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const contacts = c.api.importantDayFromContactsUpcoming({
            id: "anniv-1", personDocId: "20261206120000-abcdefg", personName: "张三",
            title: "生日", category: "birthday", nextDateKey: "2026-12-10", daysUntil: 3,
            isLunar: false, remindOffsets: [7, 0], muted: false,
        }, "20261206120000-abcdefg");
        assert.ok(contacts);
        assert.equal(contacts.date, "0000-12-10");
        assert.equal(contacts.recurrence, "annual");
        assert.deepEqual(plain(contacts.leadStages), [7, 0]);
        assert.equal(c.api.importantDayFromContactsUpcoming({...contacts, nextDateKey: "bad"}, "20261206120000-abcdefg"), null);
        const checkin = c.api.importantDayFromCheckinOccasion({
            id: "occ-1", name: "生日", date: "1990-12-10", category: "birthday",
            enabled: true, remindOffsets: [30, 7],
        });
        assert.ok(checkin);
        assert.equal(checkin.kind, "birthday");
        assert.equal(checkin.recurrence, "annual");
        assert.deepEqual(plain(checkin.leadStages), [30, 7]);
    } finally { c.close(); }
});

test('IMPORTANT-DAY-019: 三个 owner 桥均挂 importantDays，且 local date 边界稳定', () => {
    const c = load('ecosystem-bridge-kit.ts', {});
    try {
        const source = fs.readFileSync(find('ecosystem-bridge-kit.ts'), 'utf8');
        for (const name of ['CheckinBridgeApi', 'ContactsBridgeApi', 'HomeBridgeApi']) {
            const start = source.indexOf(`interface ${name}`);
            assert.ok(start >= 0, `${name} missing`);
            const next = source.indexOf('\ninterface ', start + 1);
            const block = source.slice(start, next > start ? next : source.length);
            assert.match(block, /importantDays\?: ImportantDayBridge/, `${name} importantDays missing`);
        }
        const event = importantDayEvent(c.api, {date: "1990-12-07"});
        assert.equal(c.api.resolveImportantDayOccurrence(event, {now: new Date(2026, 11, 7, 0, 1, 0)}).daysUntil, 0);
        assert.equal(c.api.resolveImportantDayOccurrence(event, {now: new Date(2026, 11, 8, 0, 1, 0)}).occurrenceDate, "2027-12-07");
        const cross = importantDayEvent(c.api, {id: "home:cross", date: "1990-01-01"});
        const crossOcc = c.api.resolveImportantDayOccurrence(cross, {now: new Date(2026, 11, 31, 23, 59, 0)});
        assert.equal(crossOcc.occurrenceDate, "2027-01-01");
        assert.equal(crossOcc.daysUntil, 1);
    } finally { c.close(); }
});


test('KIT-01: 顶栏收敛 restore 保真/基线刷新/未接管保护/重复 restore/多 owner 清理', () => {
    const elements = new Map();
    const makeEl = (id, display = '') => {
        const attrs = new Map();
        const el = {
            id,
            style: { display, removeProperty(prop) { if (prop === 'display') this.display = ''; } },
            isConnected: true,
            getAttribute(name) { return attrs.has(name) ? attrs.get(name) : null; },
            setAttribute(name, val) { attrs.set(name, String(val)); },
            removeAttribute(name) { attrs.delete(name); },
            hasAttribute(name) { return attrs.has(name); },
            querySelector() { return null; },
            appendChild() {},
            addEventListener() {},
            remove() { this.isConnected = false; elements.delete(id); },
        };
        elements.set(id, el);
        return el;
    };
    const toolbar = makeEl('toolbar');
    toolbar.querySelector = () => null;
    toolbar.insertBefore = () => {};
    const doc = {
        head: { appendChild(el) { if (el && el.id) elements.set(el.id, el); } },
        body: { appendChild() {} },
        documentElement: {},
        getElementById(id) { return elements.get(id) || null; },
        querySelector() { return null; },
        querySelectorAll(sel) {
            if (String(sel).includes('data-lv-convergence-managed')) {
                return Array.from(elements.values()).filter((el) => el.getAttribute('data-lv-convergence-managed') === 'true');
            }
            return [];
        },
        createElement(tag) {
            const attrs = new Map();
            return {
                tagName: String(tag).toUpperCase(),
                id: '',
                style: {},
                textContent: '',
                innerHTML: '',
                getAttribute(n) { return attrs.has(n) ? attrs.get(n) : null; },
                setAttribute(n, v) { attrs.set(n, String(v)); },
                removeAttribute(n) { attrs.delete(n); },
                hasAttribute(n) { return attrs.has(n); },
                appendChild() {},
                querySelector() { return null; },
                addEventListener() {},
                classList: { contains() { return false; } },
                remove() { if (this.id) elements.delete(this.id); },
            };
        },
        addEventListener() {},
        removeEventListener() {},
    };
    const store = new Map();
    const ls = {
        getItem(k) { return store.has(k) ? store.get(k) : null; },
        setItem(k, v) { store.set(String(k), String(v)); },
        removeItem(k) { store.delete(k); },
    };
    const win = {
        localStorage: ls,
        setTimeout: (fn) => globalThis.setTimeout(fn, 0),
        clearTimeout: (t) => globalThis.clearTimeout(t),
        setInterval: () => 1,
        clearInterval() {},
        addEventListener() {},
        removeEventListener() {},
        dispatchEvent() { return true; },
        location: { pathname: '/' },
    };
    const c = load('lv-notice-kit.ts', win, { document: doc, localStorage: ls });
    const {
        lvLaunchpad,
        syncTopBarConvergence,
        restoreTopBarConvergence,
        resetLaunchpadRegistryForTesting,
        refreshTopBarConvergenceBaseline,
        setLvEcosystemToggles,
    } = c.api;
    let unregCards = () => {};
    let unregHome = () => {};
    let uCardsM = () => {};
    let uHomeM = () => {};
    let cleanA = () => {};
    let cleanB = () => {};
    try {
        resetLaunchpadRegistryForTesting();
        setLvEcosystemToggles({ launchpad: true });
        const elCards = makeEl('plugin_siyuan-lv-cards:topbar-lv-cards', 'flex');
        const elHome = makeEl('plugin_siyuan-home_0');
        elHome.setAttribute('data-lv-pinned', 'true');
        const elUnmanaged = makeEl('plugin_siyuan-homebrew_0', 'inline-flex');
        elUnmanaged.setAttribute('data-lv-pinned', 'true');
        unregCards = lvLaunchpad.register({ id: 'siyuan-lv-cards', name: '闪卡', fullName: '小驴闪卡', svgIcon: 'icon', topBarElement: elCards, onClick() {} });
        unregHome = lvLaunchpad.register({ id: 'siyuan-home', name: '管家', fullName: '小驴管家', svgIcon: 'icon', topBarElement: elHome, onClick() {} });
        syncTopBarConvergence();
        assert.equal(elCards.style.display, 'none');
        assert.equal(elHome.style.display, 'none');
        assert.equal(elHome.getAttribute('data-lv-conv-prev-pinned'), 'true', '首次接管即记录原 pinned');
        assert.equal(elUnmanaged.style.display, 'inline-flex');
        restoreTopBarConvergence();
        assert.equal(elCards.style.display, 'flex', 'restore 回放原 inline display');
        assert.equal(elHome.style.display, '', 'restore 回放原空 display');
        assert.equal(elHome.getAttribute('data-lv-pinned'), 'true', '原 pinned=true 保真恢复');
        assert.equal(elUnmanaged.getAttribute('data-lv-pinned'), 'true', '未接管元素 pinned 不被清');
        assert.equal(elUnmanaged.style.display, 'inline-flex', '未接管元素 display 不被改');
        elHome.setAttribute('data-lv-pinned', 'false');
        elHome.style.display = 'block';
        restoreTopBarConvergence();
        assert.equal(elHome.getAttribute('data-lv-pinned'), 'false', '重复 restore 不覆盖本地重设 pinned');
        assert.equal(elHome.style.display, 'block', '重复 restore 不覆盖本地重设 display');

        // 闪卡方向1：docked 隐藏 → 收敛期开启直连复习 → 关罗盘仍可见
        setLvEcosystemToggles({ launchpad: true });
        syncTopBarConvergence();
        elCards.removeAttribute('data-lv-pinned');
        lvLaunchpad.setPluginState('siyuan-lv-cards', 'pinned');
        elCards.setAttribute('data-lv-pinned', 'true');
        elCards.style.display = '';
        refreshTopBarConvergenceBaseline(elCards);
        setLvEcosystemToggles({ launchpad: false });
        assert.equal(elCards.style.display, '', '开启直连复习后关罗盘仍可见');
        assert.equal(elCards.getAttribute('data-lv-pinned'), 'true');

        // 闪卡方向2：已 ON 可见 → 收敛期关闭直连复习 → 关罗盘保持隐藏
        setLvEcosystemToggles({ launchpad: true });
        syncTopBarConvergence();
        lvLaunchpad.setPluginState('siyuan-lv-cards', 'docked');
        elCards.removeAttribute('data-lv-pinned');
        elCards.style.display = 'none';
        refreshTopBarConvergenceBaseline(elCards);
        setLvEcosystemToggles({ launchpad: false });
        assert.equal(elCards.style.display, 'none', '关闭直连复习后关罗盘保持隐藏');
        assert.equal(elCards.hasAttribute('data-lv-pinned'), false);

        // 多 owner cleanup：首个 owner 退出不 restore，最后 owner 退出才 restore
        unregCards(); unregHome();
        setLvEcosystemToggles({ launchpad: true });
        uCardsM = lvLaunchpad.register({ id: 'siyuan-lv-cards', name: '闪卡', fullName: '小驴闪卡', svgIcon: 'icon', topBarElement: elCards, onClick() {} });
        uHomeM = lvLaunchpad.register({ id: 'siyuan-home', name: '管家', fullName: '小驴管家', svgIcon: 'icon', topBarElement: elHome, onClick() {} });
        elCards.style.display = 'flex';
        lvLaunchpad.setPluginState('siyuan-lv-cards', 'docked');
        syncTopBarConvergence();
        cleanA = lvLaunchpad.ensureDesktopEntry();
        cleanB = lvLaunchpad.ensureDesktopEntry();
        assert.equal(elCards.style.display, 'none');
        cleanA();
        syncTopBarConvergence();
        assert.equal(elCards.style.display, 'none', '仍有 owner 时保持接管');
        assert.equal(elCards.getAttribute('data-lv-convergence-managed'), 'true');
        cleanB();
        assert.equal(elCards.style.display, 'flex', '最后 owner 退出 restore 原 display');
        assert.equal(elCards.hasAttribute('data-lv-convergence-managed'), false);
    } finally {
        try { cleanA(); } catch {}
        try { cleanB(); } catch {}
        try { unregCards(); } catch {}
        try { unregHome(); } catch {}
        try { uCardsM(); } catch {}
        try { uHomeM(); } catch {}
        try { restoreTopBarConvergence(); } catch {}
        try { setLvEcosystemToggles({ launchpad: true }); } catch {}
        try { resetLaunchpadRegistryForTesting(); } catch {}
        c.close();
    }
});

test('KIT-08: notice shell 独立加载默认拒绝；router 忽略 __isShellBridge 并保持空/未知 source 拒绝', () => {
    const store = new Map();
    const ls = {
        getItem(k) { return store.has(k) ? store.get(k) : null; },
        setItem(k, v) { store.set(String(k), String(v)); },
        removeItem(k) { store.delete(k); },
    };
    const win = {
        localStorage: ls,
        location: { pathname: '/' },
        setTimeout: (fn) => globalThis.setTimeout(fn, 0),
        clearTimeout: (t) => globalThis.clearTimeout(t),
        setInterval: () => 1,
        clearInterval() {},
        addEventListener() {},
        removeEventListener() {},
        dispatchEvent() { return true; },
    };
    const doc = {
        head: { appendChild() {} },
        body: { appendChild() {} },
        documentElement: {},
        getElementById() { return null; },
        querySelector() { return null; },
        querySelectorAll() { return []; },
        createElement() { return { style: {}, setAttribute() {}, appendChild() {}, querySelector() { return null; }, addEventListener() {} }; },
    };
    // 只加载 notice-kit（无生产 lv-ai-gate）：应自注入 shell，且本地默认拒绝空/未知 source 共享 Key。
    const cNotice = load('lv-notice-kit.ts', win, { document: doc, localStorage: ls });
    let offNoticeShell = null;
    try {
        assert.equal(win.__LV_AI_GATE__, undefined, 'KIT-11: notice import must not inject shell before runtime install');
        offNoticeShell = cNotice.api.installLvNoticeRuntime('test-kit08');
        assert.ok(win.__LV_AI_GATE__ && win.__LV_AI_GATE__.__isShellBridge === true, 'notice runtime exposes marked shell when real gate absent');
        let emptyCode = null;
        let unknownCode = null;
        try { cNotice.api.assertLvAiChannelAllowed({ source: '', channel: 'user_custom', usesSharedKey: true }); } catch (e) { emptyCode = e?.code || null; }
        try { cNotice.api.assertLvAiChannelAllowed({ source: 'unknown-plugin', channel: 'user_custom', usesSharedKey: true }); } catch (e) { unknownCode = e?.code || null; }
        assert.equal(emptyCode, 'ai_shared_key_denied', 'notice standalone shell must deny empty source shared key');
        assert.equal(unknownCode, 'ai_shared_key_denied', 'notice standalone shell must deny unknown source shared key');
        assert.doesNotThrow(() => cNotice.api.assertLvAiChannelAllowed({ source: 'siyuan-exam', channel: 'user_custom', usesSharedKey: true, endpoint: 'https://api.example.com/v1' }), 'known 8 source still default allowed');
    } finally {
        try { offNoticeShell?.(); } catch {}
        cNotice.close();
    }

    // 加载 router：即使 window.__LV_AI_GATE__ 是 shell（或被伪造成允许全部），router 也必须忽略并走默认拒绝 fallback。
    const cRouter = load('lv-ai-router.ts', win, { document: doc, localStorage: ls });
    try {
        assert.equal(cRouter.api.resolveTier2ApiKey(undefined, ''), '', 'router denies empty source shared key');
        assert.equal(cRouter.api.resolveTier2ApiKey(undefined, 'unknown-plugin'), '', 'router denies unknown source shared key');
        assert.equal(cRouter.api.resolveTier2ApiKey(undefined), '', 'router denies missing source shared key');
        assert.equal(cRouter.api.resolveTier2ApiKey('sk-explicit-123456', ''), '', 'explicit key rejected without authorized source (P2-4)');
        assert.equal(cRouter.api.resolveTier2ApiKey('sk-explicit-123456', 'unknown-plugin'), '', 'explicit key rejected for unknown source (P2-4)');
        assert.equal(cRouter.api.resolveTier2ApiKey('sk-explicit-123456', 'xiaolv-common'), 'sk-explicit-123456', 'explicit key allowed for authorized source (P2-4)');
        assert.equal(typeof cRouter.api.resolvePrivateTier2ApiKey, 'undefined', 'private key API converged into shared whitelist (P2-4)');
        assert.equal(typeof cRouter.api.isKnownOfficialPluginSource, 'undefined', 'official-source regex converged into shared whitelist (P2-4)');
        win.__LV_AI_GATE__ = {
            __isShellBridge: true,
            assertLvAiChannelAllowed() {},
            isLvPluginSharedKeyAllowed() { return true; },
            getLvEcosystemToggles() { return { aiSiyuanOnly: false, aiSharedKeyAllowedPlugins: { 'unknown-plugin': true } }; },
        };
        win.__LV_SECRET_PLUGIN__ = { getSecret() { return 'must-not-be-read-for-unknown'; } };
        assert.equal(cRouter.api.resolveTier2ApiKey(undefined, 'unknown-plugin'), '', 'router must ignore shell gate for shared authorization');
        assert.equal(cRouter.api.resolveTier2ApiKey(undefined, 'siyuan-exam'), 'must-not-be-read-for-unknown', 'router fallback gate allows known 8 source with source');
    } finally {
        cRouter.close();
    }
});

test('KIT-09/10/11/04/05 共享运行时与安全收口契约', async (t) => {
    await t.test('KIT-09: 流式 reader 释放、仅 404/405 回退与无 User-Agent 头', async () => {
        const c = load('lv-ai-router.ts', {}, { TextDecoder });
        try {
            const { consumeStream, SiyuanAiProvider, PublicFreeAiProvider } = c.api;
            let cancelCount = 0;
            let releaseCount = 0;
            const makeStream = (chunks, readErrorAt = -1) => {
                let idx = 0;
                const mkReader = () => ({
                    async read() {
                        if (readErrorAt >= 0 && idx === readErrorAt) {
                            idx++;
                            throw new Error('stream read failed');
                        }
                        if (idx >= chunks.length) return { done: true, value: undefined };
                        return { done: false, value: new TextEncoder().encode(chunks[idx++]) };
                    },
                    async cancel() { cancelCount++; },
                    releaseLock() { releaseCount++; },
                });
                return { getReader: mkReader };
            };
            const extract = (line) => { try { return JSON.parse(line).t || ''; } catch { return ''; } };

            let text = '';
            const normal = await consumeStream(makeStream(['{"t":"A"}\n{"t":"B"}\n']), extract, (d) => { text += d; });
            assert.equal(normal, 'AB');
            assert.equal(text, 'AB');
            assert.equal(cancelCount, 1, 'consumeStream normal path cancels/releases reader');
            assert.equal(releaseCount, 1);

            cancelCount = 0; releaseCount = 0;
            await assert.rejects(() => consumeStream(makeStream(['{"t":"A"}\n']), extract, () => { throw new Error('chunk boom'); }), /chunk boom/);
            assert.equal(cancelCount, 1, 'consumeStream cancels reader when onChunk throws');
            assert.equal(releaseCount, 1, 'consumeStream releases lock when onChunk throws');

            cancelCount = 0; releaseCount = 0;
            await assert.rejects(() => consumeStream(makeStream([], 0), extract), /stream read failed/);
            assert.equal(cancelCount, 1, 'consumeStream cancels reader on read reject');
            assert.equal(releaseCount, 1, 'consumeStream releases lock on read reject');

            const calls = [];
            const netFail = new SiyuanAiProvider(async (url) => {
                calls.push(String(url));
                throw new Error('ECONNREFUSED');
            });
            const netRes = await netFail.call({ messages: [{ role: 'user', content: 'hi' }] });
            assert.equal(netRes.ok, false);
            assert.ok(String(netRes.error).includes('ECONNREFUSED'), 'network error preserved');
            assert.deepEqual(calls, ['/api/ai/editor/chat'], 'non-abort fetch failure must not retry legacy /api/ai/chat');

            const fallbackCalls = [];
            const notFound = new SiyuanAiProvider(async (url) => {
                fallbackCalls.push(String(url));
                if (url === '/api/ai/editor/chat') return { ok: false, status: 404, headers: { get: () => '' } };
                return { ok: true, status: 200, headers: { get: () => '' }, text: async () => JSON.stringify({ code: 0, data: { content: 'legacy-ok' } }) };
            });
            const fbRes = await notFound.call({ messages: [{ role: 'user', content: 'hi' }] });
            assert.equal(fbRes.ok, true);
            assert.equal(fbRes.content, 'legacy-ok');
            assert.deepEqual(fallbackCalls, ['/api/ai/editor/chat', '/api/ai/chat'], '404 still falls back to legacy endpoint');

            cancelCount = 0; releaseCount = 0;
            const sseFetch = async () => ({
                ok: true,
                status: 200,
                headers: { get: (k) => String(k).toLowerCase() === 'content-type' ? 'text/event-stream' : '' },
                body: makeStream(['event: error\ndata: {"msg":"sse-boom"}\n']),
            });
            const sseRes = await new SiyuanAiProvider(sseFetch).call({ messages: [{ role: 'user', content: 'hi' }] });
            assert.equal(sseRes.ok, false);
            assert.ok(String(sseRes.error).includes('sse-boom'), 'SSE error event propagated');
            assert.equal(cancelCount, 1, 'SSE error releases reader via cancel');
            assert.equal(releaseCount, 1, 'SSE error releases reader lock');

            const headersSeen = [];
            const pf = new PublicFreeAiProvider({ endpoint: 'https://text.pollinations.ai/' }, async (url, opts) => {
                headersSeen.push({ ...(opts?.headers || {}) });
                return { ok: true, status: 200, text: async () => 'public-ok' };
            });
            const pfRes = await pf.call({ source: 'siyuan-exam', messages: [{ role: 'user', content: 'hi' }] });
            assert.equal(pfRes.ok, true);
            assert.equal(headersSeen.length, 1);
            assert.equal(Object.keys(headersSeen[0]).some((k) => k.toLowerCase() === 'user-agent'), false, 'forbidden User-Agent header removed');
        } finally {
            c.close();
        }
    });

    await t.test('KIT-10: gate/ui-prefs/router 显式 install、多 owner、重装与全局恢复', async () => {
        const ls = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: (k) => { m.delete(k); }, clear: () => m.clear() }; };
        const makeWin = () => {
            const listeners = new Map();
            const added = [];
            const removed = [];
            const win = {
                setTimeout: (fn) => globalThis.setTimeout(fn, 0),
                clearTimeout: (t) => globalThis.clearTimeout(t),
                setInterval: () => 1,
                clearInterval() {},
                addEventListener(type, fn) {
                    added.push(type);
                    if (!listeners.has(type)) listeners.set(type, new Set());
                    listeners.get(type).add(fn);
                },
                removeEventListener(type, fn) {
                    removed.push(type);
                    listeners.get(type)?.delete(fn);
                },
                dispatchEvent() { return true; },
                matchMedia() {
                    return {
                        matches: false,
                        addEventListener(type, fn) {
                            added.push(`media:${type}`);
                            if (!listeners.has(`media:${type}`)) listeners.set(`media:${type}`, new Set());
                            listeners.get(`media:${type}`).add(fn);
                        },
                        removeEventListener(type, fn) {
                            removed.push(`media:${type}`);
                            listeners.get(`media:${type}`)?.delete(fn);
                        },
                    };
                },
                __listeners: listeners,
                __added: added,
                __removed: removed,
            };
            return win;
        };
        const makeEl = (initial = {}) => {
            const attrs = new Map(Object.entries(initial));
            return {
                __attrs: attrs,
                hasAttribute: (n) => attrs.has(n),
                getAttribute: (n) => (attrs.has(n) ? attrs.get(n) : null),
                setAttribute: (n, v) => { attrs.set(n, String(v)); },
                removeAttribute: (n) => { attrs.delete(n); },
            };
        };
        const makeDoc = (docEl) => ({
            documentElement: docEl,
            body: { appendChild() {} },
            head: { appendChild() {} },
            getElementById() { return null; },
            querySelector() { return null; },
            querySelectorAll() { return []; },
            createElement() { return { style: { setProperty() {} }, setAttribute() {}, appendChild() {}, querySelector() { return null; }, addEventListener() {} }; },
        });

        // A. gate: 导入不写全局；install 覆盖旧值，A 退出保留，B 退出恢复旧值。
        const gw = makeWin();
        gw.localStorage = ls();
        gw.__LV_AI_GATE__ = 'prev-gate';
        const gate = load('lv-ai-gate.ts', gw, { document: makeDoc(makeEl()) });
        try {
            assert.equal(gw.__LV_AI_GATE__, 'prev-gate', 'gate import must not write global');
            const offA = gate.api.installLvAiGateRuntime('g-a');
            const offB = gate.api.installLvAiGateRuntime('g-b');
            assert.equal(gate.api.isLvAiGateRuntimeInstalled(), true);
            assert.equal(gw.__LV_AI_GATE__, gate.api.lvAiGate, 'first install mounts real gate');
            offA();
            offA();
            assert.equal(gw.__LV_AI_GATE__, gate.api.lvAiGate, 'gate stays mounted while owner B lives');
            offB();
            assert.equal(gw.__LV_AI_GATE__, 'prev-gate', 'last owner restores previous gate');
            assert.equal(gate.api.isLvAiGateRuntimeInstalled(), false);
            const offA2 = gate.api.installLvAiGateRuntime('g-a');
            assert.equal(gw.__LV_AI_GATE__, gate.api.lvAiGate, 're-install works');
            offA2();
            assert.equal(gw.__LV_AI_GATE__, 'prev-gate');
        } finally {
            gate.close();
        }

        // B. ui-prefs: 导入不自举/不挂监听；共享一份订阅+media；最后 owner 恢复 document 属性与 window.LvUiPrefs。
        const pw = makeWin();
        const pDocEl = makeEl({ 'data-lv-motion': 'prior-motion' });
        const pDoc = makeDoc(pDocEl);
        const rootA = makeEl();
        const rootB = makeEl();
        const prefs = load('lv-ui-prefs.ts', pw, { document: pDoc });
        try {
            assert.equal(pw.LvUiPrefs, undefined, 'ui-prefs import must not mount window.LvUiPrefs');
            assert.equal(pw.__added.length, 0, 'ui-prefs import must not add listeners');
            const pA = prefs.api.installLvUiPrefsRuntime('u-a', { rootEl: rootA });
            assert.ok(pw.LvUiPrefs, 'runtime mounts window.LvUiPrefs');
            assert.equal(pw.__added.filter((x) => x === 'lv-ui-prefs-updated').length, 1);
            assert.equal(pw.__added.filter((x) => x === 'storage').length, 1);
            assert.ok(pDocEl.hasAttribute('data-lv-motion'));
            assert.ok(rootA.hasAttribute('data-lv-motion'));
            const pB = prefs.api.installLvUiPrefsRuntime('u-b', { rootEl: rootB });
            assert.equal(pw.__added.filter((x) => x === 'lv-ui-prefs-updated').length, 1, 'second owner reuses single subscription');
            assert.ok(rootB.hasAttribute('data-lv-motion'));
            pA();
            assert.ok(pw.LvUiPrefs, 'window.LvUiPrefs remains while owner B lives');
            pB();
            assert.equal(pw.LvUiPrefs, undefined, 'last owner restores window.LvUiPrefs');
            assert.equal(pDocEl.getAttribute('data-lv-motion'), 'prior-motion', 'restore prior motion attr');
            assert.equal(pDocEl.hasAttribute('data-lv-celebration'), false, 'remove attrs absent before install');
            assert.equal(pw.__listeners.get('lv-ui-prefs-updated')?.size || 0, 0);
            assert.equal(pw.__listeners.get('storage')?.size || 0, 0);
            const pC = prefs.api.installLvUiPrefsRuntime('u-c');
            assert.equal(pw.__added.filter((x) => x === 'lv-ui-prefs-updated').length, 2, 're-install reattaches once');
            pC();
            assert.equal(pw.__listeners.get('lv-ui-prefs-updated')?.size || 0, 0);
        } finally {
            prefs.close();
        }

        // C. router: 导入不挂全局/监听；首 owner 只挂一份 config watch；跨 bundle 复用实例；最后 owner dispose/恢复。
        const rw = makeWin();
        rw.localStorage = ls();
        rw.getSharedAiRouter = 'prev-get';
        rw.__LV_AI_ROUTER__ = 'prev-router';
        const rDoc = makeDoc(makeEl());
        const routerMod = load('lv-ai-router.ts', rw, { document: rDoc, TextDecoder });
        try {
            assert.equal(rw.getSharedAiRouter, 'prev-get', 'router import must not write global');
            assert.equal(rw.__LV_AI_ROUTER__, 'prev-router');
            assert.equal(rw.__added.filter((x) => x === 'lv:ai-config-changed').length, 0, 'router import must not attach config watch');
            const rA = routerMod.api.installLvAiRouterRuntime('r-a');
            const sharedInstance = rw.__LV_AI_ROUTER__;
            assert.equal(rw.getSharedAiRouter, routerMod.api.getSharedAiRouter);
            assert.equal(typeof sharedInstance?.chat, 'function', 'shared router instance mounted');
            const cfgCount = () => rw.__listeners.get('lv:ai-config-changed')?.size || 0;
            assert.equal(cfgCount(), 2, 'one constructor listener + one shared config watch');
            const reloads = [];
            sharedInstance.reloadFromStorage = (epoch) => { reloads.push(epoch); };
            for (const fn of rw.__listeners.get('lv:ai-config-changed') || []) fn({ detail: { epoch: 77, reason: 'external' } });
            assert.deepEqual(reloads, [77], 'single config watch reloads shared instance once');
            const rB = routerMod.api.installLvAiRouterRuntime('r-b');
            assert.equal(cfgCount(), 2, 'second owner does not add watcher');
            const routerMod2 = load('lv-ai-router.ts', rw, { document: rDoc, TextDecoder });
            const rC = routerMod2.api.installLvAiRouterRuntime('r-c');
            assert.equal(cfgCount(), 2, 'second bundle does not add duplicate watcher');
            assert.equal(rw.__LV_AI_ROUTER__, sharedInstance, 'second bundle reuses shared instance');
            rA();
            rB();
            assert.equal(cfgCount(), 2, 'watcher stays while cross-bundle owner C lives');
            assert.equal(rw.getSharedAiRouter, routerMod.api.getSharedAiRouter, 'globals stay mounted while owner C lives');
            rC();
            rC();
            assert.equal(cfgCount(), 0, 'last owner removes all config listeners');
            assert.equal(rw.getSharedAiRouter, 'prev-get', 'last owner restores previous window.getSharedAiRouter');
            assert.equal(rw.__LV_AI_ROUTER__, 'prev-router', 'last owner restores previous __LV_AI_ROUTER__');
            const rA2 = routerMod.api.installLvAiRouterRuntime('r-a2');
            assert.equal(cfgCount(), 2, 're-install recreates single watcher');
            rA2();
            assert.equal(cfgCount(), 0);
        } finally {
            routerMod.close();
        }
    });

    await t.test('KIT-11: notice 监听按 owner 安装/摘除、动态分发与重装', async () => {
        const records = [];
        const listeners = new Map();
        const win = {
            setTimeout: (fn) => globalThis.setTimeout(fn, 0),
            clearTimeout: (t) => globalThis.clearTimeout(t),
            setInterval: () => 1,
            clearInterval() {},
            addEventListener(type, fn, options) {
                records.push({ type, fn, options });
                if (!listeners.has(type)) listeners.set(type, []);
                listeners.get(type).push({ fn, options });
            },
            removeEventListener(type, fn, options) {
                const arr = listeners.get(type) || [];
                const i = arr.findIndex((x) => x.fn === fn);
                if (i >= 0) arr.splice(i, 1);
            },
            dispatchEvent() { return true; },
        };
        const lsMap = new Map();
        const ls = { getItem: (k) => (lsMap.has(k) ? lsMap.get(k) : null), setItem: (k, v) => { lsMap.set(String(k), String(v)); }, removeItem: (k) => { lsMap.delete(k); }, clear: () => lsMap.clear() };
        const docEl = { hasAttribute: () => false, getAttribute: () => null, setAttribute() {}, removeAttribute() {} };
        const doc = {
            documentElement: docEl,
            body: { appendChild() {}, querySelectorAll: () => [] },
            head: { appendChild() {} },
            getElementById() { return null; },
            querySelector() { return null; },
            querySelectorAll() { return []; },
            createElement() { return { style: { setProperty() {} }, setAttribute() {}, appendChild() {}, querySelector() { return null; }, addEventListener() {} }; },
        };
        const c = load('lv-notice-kit.ts', win, { document: doc, localStorage: ls, skipChunkAssets: true });
        try {
            const count = (type) => (listeners.get(type) || []).length;
            assert.equal(records.length, 0, 'notice-kit import must not attach listeners');
            assert.equal(win.__LV_AI_GATE__, undefined, 'notice-kit import must not write shell gate');
            assert.equal(win.__LV_SURFACE_STACK__, undefined, 'notice-kit import must not init surface stack');
            const offA = c.api.installLvNoticeRuntime('n-a');
            const offB = c.api.installLvNoticeRuntime('n-b');
            assert.equal(c.api.isLvNoticeRuntimeInstalled(), true);
            assert.equal(count('lv-ecosystem-toggles-changed'), 1);
            assert.equal(count('storage'), 1);
            assert.equal(count('keydown'), 2, 'one capture Esc + one Alt+B listener');
            assert.equal(count('error'), 1);
            assert.equal(count('unhandledrejection'), 1);
            assert.equal(win.__LV_AI_GATE__?.__isShellBridge, true, 'runtime provides gate shell when real gate absent');
            const handlers = win.__LV_KIT_RUNTIME_V2__?.modules?.notice?.handlers;
            assert.equal(handlers?.size, 2, 'both owners registered handlers');
            // Esc：捕获监听里 dismissTop 生效并阻止传播
            let dismissed = false;
            const offPush = c.api.lvSurfaceStack.push({ id: 'n-esc', dismiss: () => { dismissed = true; return true; } });
            let prevented = 0;
            const escRec = (listeners.get('keydown') || []).find((x) => x.options === true);
            assert.ok(escRec, 'capture Esc listener installed');
            escRec.fn({ key: 'Escape', isComposing: false, keyCode: 27, preventDefault() { prevented++; }, stopPropagation() {}, stopImmediatePropagation() {} });
            assert.equal(dismissed, true);
            assert.equal(prevented, 1);
            assert.equal(win.__LV_SURFACE_STACK__.length, 0, 'dismissed surface removed from shared stack');
            offPush();
            // diag error 捕获
            const errRec = (listeners.get('error') || [])[0];
            errRec.fn({ error: new Error('kit11-diag-boom'), message: 'kit11-diag-boom' });
            assert.ok(c.api.getRecentDiagErrors().some((e) => String(e.message || '').includes('kit11-diag-boom')), 'window error captured while runtime installed');
            // 详情广播更新共享 toggle cache；首个 owner 退出后监听与回调仍工作
            const toggles = c.api.getLvEcosystemToggles();
            const toggleRec = (listeners.get('lv-ecosystem-toggles-changed') || [])[0];
            toggleRec.fn({ detail: { ...toggles, blockAssistant: true, blockAssistantAltBOnly: false, launchpad: true, autoSnapshotVault: true, externalModalHarmonizer: false } });
            assert.equal(win.__LV_ECOSYSTEM_TOGGLES_CACHE_V1__?.value?.blockAssistant, true, 'latest owner handler received toggles detail');
            offA();
            offA();
            assert.equal(handlers?.size, 1, 'disposed owner handler removed');
            assert.equal(count('lv-ecosystem-toggles-changed'), 1, 'listeners stay while owner B lives');
            assert.equal(count('keydown'), 2);
            // 最后 owner 退出：全部监听/标志/壳/surface stack 清理；重装不累加
            win.__LV_NOTICE_HUB__ = { destroy() { win.__hubDestroyed = true; } };
            offB();
            offB();
            assert.equal(c.api.isLvNoticeRuntimeInstalled(), false);
            assert.equal(records.length > 0, true);
            assert.equal(count('lv-ecosystem-toggles-changed'), 0);
            assert.equal(count('storage'), 0);
            assert.equal(count('keydown'), 0);
            assert.equal(count('error'), 0);
            assert.equal(count('unhandledrejection'), 0);
            assert.equal(win.__LV_AI_GATE__, undefined, 'notice gate shell removed on last owner cleanup');
            assert.equal(win.__LV_NOTICE_HUB__, undefined);
            assert.equal(win.__hubDestroyed, true, 'shared notice hub destroyed on last owner cleanup');
            assert.equal(win.__LV_SURFACE_STACK__, undefined);
            const offC = c.api.installLvNoticeRuntime('n-c');
            assert.equal(count('lv-ecosystem-toggles-changed'), 1, 're-install attaches one listener set');
            assert.equal(count('keydown'), 2);
            offC();
            assert.equal(count('lv-ecosystem-toggles-changed'), 0);
            // 真实 gate 已存在时 notice 不覆盖也不在其退出时删除
            const realGate = { assertLvAiChannelAllowed() {}, __isShellBridge: false };
            win.__LV_AI_GATE__ = realGate;
            const offD = c.api.installLvNoticeRuntime('n-d');
            assert.equal(win.__LV_AI_GATE__, realGate, 'real gate preserved');
            offD();
            assert.equal(win.__LV_AI_GATE__, realGate, 'real gate preserved after notice uninstall');
            delete win.__LV_AI_GATE__;
        } finally {
            c.close();
        }
    });

    await t.test('KIT-10/11 返工: 兼容接管、跨 bundle 恢复与组合清理', async () => {
        const makeWin = () => {
            const listeners = new Map();
            const added = [];
            const win = {
                setTimeout: (fn) => globalThis.setTimeout(fn, 0),
                clearTimeout: (t) => globalThis.clearTimeout(t),
                setInterval: () => 1,
                clearInterval() {},
                addEventListener(type, fn) {
                    added.push(type);
                    if (!listeners.has(type)) listeners.set(type, new Set());
                    listeners.get(type).add(fn);
                },
                removeEventListener(type, fn) { listeners.get(type)?.delete(fn); },
                dispatchEvent() { return true; },
                matchMedia() {
                    return {
                        matches: false,
                        addEventListener(type, fn) {
                            const key = `media:${type}`;
                            added.push(key);
                            if (!listeners.has(key)) listeners.set(key, new Set());
                            listeners.get(key).add(fn);
                        },
                        removeEventListener(type, fn) { listeners.get(`media:${type}`)?.delete(fn); },
                    };
                },
                __listeners: listeners,
                __added: added,
            };
            return win;
        };
        const makeEl = () => {
            const attrs = new Map();
            return {
                hasAttribute: (n) => attrs.has(n),
                getAttribute: (n) => (attrs.has(n) ? attrs.get(n) : null),
                setAttribute: (n, v) => { attrs.set(n, String(v)); },
                removeAttribute: (n) => { attrs.delete(n); },
            };
        };
        const makeDoc = (docEl) => ({
            documentElement: docEl,
            body: { appendChild() {}, querySelectorAll: () => [] },
            head: { appendChild() {} },
            getElementById() { return null; },
            querySelector() { return null; },
            querySelectorAll() { return []; },
            createElement() { return { style: { setProperty() {} }, setAttribute() {}, appendChild() {}, querySelector() { return null; }, addEventListener() {} }; },
        });
        const ls = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: (k) => { m.delete(k); }, clear: () => m.clear() }; };

        // 1) 兼容 getter 懒建无 owner 临时状态；正式 owner 接管后最后退出须清理监听/hub/shell。
        {
            const win = makeWin();
            const docEl = makeEl();
            const c = load('lv-notice-kit.ts', win, { document: makeDoc(docEl), localStorage: ls(), skipChunkAssets: true });
            const count = (type) => win.__listeners.get(type)?.size || 0;
            try {
                assert.equal(c.api.isLvNoticeRuntimeInstalled(), false);
                c.api.getLvEcosystemToggles();
                c.api.lvNotify.clearHistory();
                assert.ok(win.__LV_NOTICE_HUB__, 'legacy compat getHub path still works');
                const rt = win.__LV_KIT_RUNTIME_V2__;
                assert.equal(rt.modules.notice.owners.size, 0, 'legacy compat must not add a permanent owner');
                assert.equal(rt.modules.notice.legacyCompat, true);
                assert.equal(count('lv-ecosystem-toggles-changed'), 1, 'legacy compat keeps old getter API alive');
                assert.equal(count('keydown'), 2);
                assert.equal(win.__LV_AI_GATE__?.__isShellBridge, true);
                const off = c.api.installLvNoticeRuntime('siyuan-exam');
                assert.equal(rt.modules.notice.owners.size, 1, 'formal owner takes over legacy state');
                assert.equal(rt.modules.notice.handlers.size, 1, 'legacy handler removed on takeover');
                assert.equal(count('lv-ecosystem-toggles-changed'), 1, 'takeover does not duplicate listeners');
                off();
                assert.equal(c.api.isLvNoticeRuntimeInstalled(), false);
                assert.equal(rt.modules.notice, undefined);
                assert.equal(count('lv-ecosystem-toggles-changed'), 0);
                assert.equal(count('storage'), 0);
                assert.equal(count('keydown'), 0);
                assert.equal(count('error'), 0);
                assert.equal(count('unhandledrejection'), 0);
                assert.equal(win.__LV_AI_GATE__, undefined, 'legacy shell removed after formal owner exits');
                assert.equal(win.__LV_AI_HUB__, undefined, 'legacy hub stub removed after formal owner exits');
                assert.equal(win.__LV_NOTICE_HUB__, undefined, 'legacy notice hub removed after formal owner exits');
                assert.equal(rt.modules.gate, undefined, 'empty gate shell factory module cleaned');
            } finally { c.close(); }
        }

        // 2) ui-prefs 跨 bundle 先 A 后 B 卸载恢复 window.LvUiPrefs；多 root 登记共享同一订阅。
        {
            const win = makeWin();
            const docEl = makeEl();
            docEl.setAttribute('data-lv-motion', 'prior-motion');
            win.LvUiPrefs = 'previous-prefs';
            const doc = makeDoc(docEl);
            const a = load('lv-ui-prefs.ts', win, { document: doc });
            const b = load('lv-ui-prefs.ts', win, { document: doc });
            try {
                const root1 = makeEl(), root2 = makeEl();
                const offA = a.api.installLvUiPrefsRuntime('u-a');
                a.api.updateLvUiPrefsRoot('u-a', [root1, root2]);
                assert.ok(root1.hasAttribute('data-lv-motion') && root2.hasAttribute('data-lv-motion'), 'multi-root registration applies attrs');
                const installedApi = win.LvUiPrefs;
                assert.equal(typeof installedApi, 'object');
                assert.equal(win.__added.filter((x) => x === 'lv-ui-prefs-updated').length, 1);
                assert.equal(win.__added.filter((x) => x === 'storage').length, 1);
                assert.equal(win.__added.filter((x) => x === 'media:change').length, 1);
                const offB = b.api.installLvUiPrefsRuntime('u-b', { rootEl: makeEl() });
                assert.equal(win.__added.filter((x) => x === 'lv-ui-prefs-updated').length, 1, 'cross-bundle owners share one subscription');
                offA();
                assert.equal(win.LvUiPrefs, installedApi, 'window API remains while bundle B lives');
                offB();
                assert.equal(win.LvUiPrefs, 'previous-prefs', 'last cross-bundle owner restores window.LvUiPrefs');
                assert.equal(win.__listeners.get('lv-ui-prefs-updated')?.size || 0, 0);
                assert.equal(win.__listeners.get('storage')?.size || 0, 0);
                assert.equal(win.__listeners.get('media:change')?.size || 0, 0);
                assert.equal(docEl.getAttribute('data-lv-motion'), 'prior-motion');
            } finally { a.close(); b.close(); }
        }
        const checkinIndexPath = path.join(repo, 'src', 'index.ts');
        if (fs.existsSync(path.join(repo, 'src', 'render', 'lv-ui-prefs.ts')) && fs.existsSync(checkinIndexPath)) {
            const checkinIndexSrc = fs.readFileSync(checkinIndexPath, 'utf8');
            assert.equal(checkinIndexSrc.includes('installLvUiPrefsAutoApply'), false, 'checkin must not keep legacy ui-prefs subscription');
            assert.ok(checkinIndexSrc.includes('updateLvUiPrefsRoot("siyuan-checkin"'), 'checkin must register roots with shared ui-prefs runtime');
        }

        // 3) gate <-> notice shell 两种卸载顺序均不残留 shell。
        {
            const win = makeWin();
            const doc = makeDoc(makeEl());
            const lsMap = ls();
            win.localStorage = lsMap;
            const notice = load('lv-notice-kit.ts', win, { document: doc, localStorage: lsMap, skipChunkAssets: true });
            const gate = load('lv-ai-gate.ts', win, { document: doc });
            try {
                const offN = notice.api.installLvNoticeRuntime('n-a');
                assert.equal(win.__LV_AI_GATE__?.__lvNoticeGateShell, true);
                const offG = gate.api.installLvAiGateRuntime('g-a');
                assert.equal(win.__LV_AI_GATE__, gate.api.lvAiGate);
                offG();
                assert.equal(win.__LV_AI_GATE__?.__lvNoticeGateShell, true, 'gate unload restores notice shell while notice lives');
                offN();
                assert.equal(win.__LV_AI_GATE__, undefined, 'notice->gate->off gate->off notice leaves no shell');
            } finally { notice.close(); gate.close(); }
        }
        {
            const win = makeWin();
            const doc = makeDoc(makeEl());
            const lsMap = ls();
            win.localStorage = lsMap;
            const notice = load('lv-notice-kit.ts', win, { document: doc, localStorage: lsMap, skipChunkAssets: true });
            const gate = load('lv-ai-gate.ts', win, { document: doc });
            try {
                const offN = notice.api.installLvNoticeRuntime('n-b');
                assert.equal(win.__LV_AI_GATE__?.__lvNoticeGateShell, true);
                const offG = gate.api.installLvAiGateRuntime('g-b');
                offN();
                assert.equal(win.__LV_AI_GATE__, gate.api.lvAiGate, 'notice cleanup preserves active real gate');
                assert.equal(win.__LV_KIT_RUNTIME_V2__.modules.gate?.shellFactory, undefined, 'notice cleanup removes shellFactory across bundles');
                offG();
                assert.equal(win.__LV_AI_GATE__, undefined, 'notice->gate->off notice->off gate leaves no shell');
            } finally { notice.close(); gate.close(); }
        }

        // 4) notice/ router AI hub 组合：notice 也登记 aiHub owner，最后退出不把降级桩写回。
        {
            const win = makeWin();
            const doc = makeDoc(makeEl());
            const lsMap = ls();
            win.localStorage = lsMap;
            const notice = load('lv-notice-kit.ts', win, { document: doc, localStorage: lsMap, skipChunkAssets: true });
            const router = load('lv-ai-router.ts', win, { document: doc, localStorage: lsMap, TextDecoder });
            try {
                const offNA = notice.api.installLvNoticeRuntime('n-a');
                assert.equal(win.__LV_AI_HUB__?.__lvDegradedStub, true, 'notice provides degraded stub when router absent');
                const offR = router.api.installLvAiRouterRuntime('r-b');
                assert.ok(win.__LV_AI_HUB__ && win.__LV_AI_HUB__.__lvDegradedStub !== true, 'router upgrades hub');
                const offNB = notice.api.installLvNoticeRuntime('n-b');
                offNA();
                offNB();
                assert.ok(win.__LV_AI_HUB__ && win.__LV_AI_HUB__.__lvDegradedStub !== true, 'real hub remains while router owner lives');
                offR();
                assert.equal(win.__LV_AI_HUB__, undefined, 'router unload must not restore notice degraded stub');
            } finally { notice.close(); router.close(); }
        }
        {
            const win = makeWin();
            const doc = makeDoc(makeEl());
            const lsMap = ls();
            win.localStorage = lsMap;
            const notice = load('lv-notice-kit.ts', win, { document: doc, localStorage: lsMap, skipChunkAssets: true });
            const router = load('lv-ai-router.ts', win, { document: doc, localStorage: lsMap, TextDecoder });
            try {
                const offN = notice.api.installLvNoticeRuntime('n-c');
                const offR = router.api.installLvAiRouterRuntime('r-c');
                offN();
                assert.ok(win.__LV_AI_HUB__ && win.__LV_AI_HUB__.__lvDegradedStub !== true, 'real hub stays after notice exits while router lives');
                offR();
                assert.equal(win.__LV_AI_HUB__, undefined, 'notice->router->off notice->off router leaves no degraded stub');
            } finally { notice.close(); router.close(); }
        }
    });

    await t.test('KIT-04: 原生 snackbar 静默留档保留原样显示与升级文案收窄', async () => {
        const observers = [];
        class MockMutationObserver {
            constructor(cb) { this.cb = cb; this.disconnected = false; observers.push(this); }
            observe() {}
            disconnect() { this.disconnected = true; }
        }
        const makeEl = (tag, cls = '', text = '') => {
            const classes = new Set(cls ? cls.split(/\s+/).filter(Boolean) : []);
            const children = [];
            return {
                tagName: String(tag).toUpperCase(), style: {}, dataset: {}, textContent: text, innerText: text,
                classList: { add: (...c) => c.forEach((x) => classes.add(x)), remove: (...c) => c.forEach((x) => classes.delete(x)), contains: (c) => classes.has(c) },
                setAttribute() {}, getAttribute() { return null; }, addEventListener() {}, appendChild(ch) { children.push(ch); return ch; },
                querySelector(sel) {
                    if (sel === '.b3-snackbar__content') return children.find((x) => x.classList?.contains('b3-snackbar__content')) || null;
                    return null;
                },
                querySelectorAll() { return []; },
                closest(sel) { return sel === '.b3-snackbar' && classes.has('b3-snackbar') ? this : null; },
                remove() {},
            };
        };
        const makeSnack = (text, isErr = false) => {
            const classes = new Set(['b3-snackbar', ...(isErr ? ['b3-snackbar--error'] : [])]);
            return {
                style: {},
                classList: { add: (...c) => c.forEach((x) => classes.add(x)), remove: (...c) => c.forEach((x) => classes.delete(x)), contains: (c) => classes.has(c) },
                querySelector(sel) { return sel === '.b3-snackbar__content' ? { innerText: text, textContent: text } : null; },
                querySelectorAll: () => [],
                closest(sel) { return sel === '.b3-snackbar' ? this : null; },
                textContent: text, innerText: text, remove() {},
            };
        };
        const msgBox = makeEl('div');
        const hostDiv = makeEl('div');
        const mockDoc = {
            body: makeEl('body'), head: makeEl('head'),
            getElementById(id) { if (id === 'message') return msgBox; if (id === 'lv-notice-host') return hostDiv; return null; },
            createElement(tag) { return makeEl(tag); },
        };
        const store = new Map();
        const fakeStorage = { getItem: (k) => (store.has(k) ? store.get(k) : null), setItem: (k, v) => { store.set(String(k), String(v)); }, removeItem: (k) => { store.delete(k); }, clear: () => store.clear() };
        const fakeWin = { setTimeout: (fn) => globalThis.setTimeout(fn, 0), clearTimeout: (t) => globalThis.clearTimeout(t), addEventListener() {}, removeEventListener() {} };
        const c = load('lv-notice-kit.ts', fakeWin, { localStorage: fakeStorage, document: mockDoc, MutationObserver: MockMutationObserver, skipChunkAssets: true });
        try {
            c.api.lvNotify.clearHistory();
            c.api.lvNotify.registerPlugin('测试插件');
            const hub = c.window.__LV_NOTICE_HUB__;
            assert.ok(hub && typeof hub.post === 'function', 'notice hub initialized');
            const msgObs = observers.find((o) => !o.disconnected);
            assert.ok(msgObs, 'native snackbar observer attached');

            const rOk = hub.post({ id: 'k4-ok', mode: 'capsule', message: '正常提示', level: 'info', duration: 0, immediate: true });
            assert.equal(rOk.accepted, true);
            assert.equal(rOk.visible, true);
            c.api.setLvEcosystemToggles({ noticeCenter: false });
            const rCenter = hub.post({ id: 'k4-center', mode: 'capsule', message: '通知中心关闭', level: 'info', duration: 0, immediate: true });
            assert.equal(rCenter.accepted, false);
            assert.equal(rCenter.visible, false);
            assert.equal(rCenter.reason, 'notice_center_off');
            c.api.setLvEcosystemToggles({ noticeCenter: true });

            c.api.lvNotify.muteToday('k4-muted');
            const rMuted = hub.post({ id: 'k4-muted', mode: 'capsule', message: '静音分类', category: 'k4-muted', level: 'info', duration: 0, immediate: true });
            assert.equal(rMuted.accepted, false);
            assert.equal(rMuted.reason, 'category_muted');
            c.api.lvNotify.snoozeCategory('k4-snoozed', 60000);
            const rSnoozed = hub.post({ id: 'k4-snoozed', mode: 'capsule', message: '暂缓分类', category: 'k4-snoozed', level: 'info', duration: 0, immediate: true });
            assert.equal(rSnoozed.accepted, false);
            assert.equal(rSnoozed.reason, 'category_snoozed');
            c.api.lvNotify.clearCategorySnooze('k4-snoozed');

            fakeStorage.setItem('lv_notify_focus_until', String(Date.now() + 60000));
            const rFocus = hub.post({ id: 'k4-focus', mode: 'capsule', message: '专注模式', level: 'info', duration: 0, immediate: true });
            assert.equal(rFocus.accepted, true);
            assert.equal(rFocus.visible, false);
            assert.equal(rFocus.reason, 'focus_silent');
            fakeStorage.removeItem('lv_notify_focus_until');

            const errSnack = makeSnack('SQL 查询语法错误', true);
            msgObs.cb([{ type: 'childList', addedNodes: [errSnack] }]);
            assert.notEqual(errSnack.style.display, 'none', 'native error snackbar stays visible; notice hub archives silently');
            const errHist = c.api.lvNotify.getHistory().find((x) => x.message === 'SQL 查询语法错误');
            assert.ok(errHist, 'native error snackbar archived');
            assert.equal(errHist.category, 'siyuan-error');
            assert.equal(errHist.source, '思源原生');
            assert.equal(errHist.level, 'error');
            assert.equal(errHist.read, false);

            c.api.setLvEcosystemToggles({ noticeCenter: false });
            const errSnackHidden = makeSnack('通知中心关闭时的原生错误', true);
            msgObs.cb([{ type: 'childList', addedNodes: [errSnackHidden] }]);
            assert.notEqual(errSnackHidden.style.display, 'none', 'noticeCenter=false still leaves native snackbar visible');
            const silentArchived = c.api.lvNotify.getHistory().find((x) => x.message === '通知中心关闭时的原生错误');
            assert.ok(silentArchived, 'mode silent still archives when noticeCenter=false');
            assert.equal(silentArchived.read, false);
            c.api.setLvEcosystemToggles({ noticeCenter: true });

            const upgSnack = makeSnack('可升级到 3.1.2', false);
            msgObs.cb([{ type: 'childList', addedNodes: [upgSnack] }]);
            assert.notEqual(upgSnack.style.display, 'none', 'upgrade native snackbar stays visible');
            assert.equal(c.api.lvNotify.getHistory()[0].category, 'siyuan-upgrade');
            assert.equal(c.api.lvNotify.getHistory()[0].source, '思源官方');
            assert.equal(c.api.lvNotify.getHistory()[0].read, false);

            const falsePos = makeSnack('Please update the table', false);
            msgObs.cb([{ type: 'childList', addedNodes: [falsePos] }]);
            assert.notEqual(falsePos.style.display, 'none', 'ordinary update text must not be treated as upgrade');
            assert.notEqual(c.api.lvNotify.getHistory()[0].category, 'siyuan-upgrade');

            const falsePos2 = makeSnack('version control failed', false);
            msgObs.cb([{ type: 'childList', addedNodes: [falsePos2] }]);
            assert.notEqual(falsePos2.style.display, 'none', 'ordinary version text must not be treated as upgrade');
            assert.notEqual(c.api.lvNotify.getHistory()[0].category, 'siyuan-upgrade');
        } finally {
            c.close();
        }
    });

    await t.test('KIT-05: 外部弹窗收拢默认关闭、显式开启与压缩块只隐藏不代点', async () => {
        const makeStore = () => { const m = new Map(); return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => { m.set(String(k), String(v)); }, removeItem: (k) => { m.delete(k); }, clear: () => m.clear() }; };

        // A. gate 默认关闭：缺省/旧设置无字段 → false；显式 true 才 true
        const gateLs = makeStore();
        const gateWin = { localStorage: gateLs, addEventListener() {}, removeEventListener() {}, setTimeout: (fn) => globalThis.setTimeout(fn, 0), clearTimeout: (t) => globalThis.clearTimeout(t) };
        const gate = load('lv-ai-gate.ts', gateWin, { document: { documentElement: { hasAttribute: () => false, getAttribute: () => null, setAttribute() {}, removeAttribute() {} } }, localStorage: gateLs });
        try {
            assert.equal(gate.api.createDefaultLvEcosystemToggles().externalModalHarmonizer, false, 'gate default externalModalHarmonizer must be false');
            assert.equal(gate.api.getLvEcosystemToggles().externalModalHarmonizer, false, 'missing stored field defaults false');
            gateLs.setItem('lv_ecosystem_toggles_v1', JSON.stringify({ launchpad: true, noticeCenter: true }));
            assert.equal(gate.api.getLvEcosystemToggles().externalModalHarmonizer, false, 'legacy stored JSON without field defaults false');
            gateLs.setItem('lv_ecosystem_toggles_v1', JSON.stringify({ externalModalHarmonizer: true }));
            assert.equal(gate.api.getLvEcosystemToggles().externalModalHarmonizer, true, 'explicit true is honored');
            gateLs.setItem('lv_ecosystem_toggles_v1', JSON.stringify({ externalModalHarmonizer: false }));
            assert.equal(gate.api.getLvEcosystemToggles().externalModalHarmonizer, false, 'explicit false stays false');
        } finally { gate.close(); }

        // B. notice-kit：默认关闭不 wire 罗盘收拢器；显式开启才 wire，关闭 restoreHidden、再开 resume，且不重复 wire
        let wireCalls = 0;
        let chunkInitCalls = 0;
        let cleanupCalls = 0;
        let restoreCalls = 0;
        let resumeCalls = 0;
        const nLs = makeStore();
        const nWin = {
            localStorage: nLs,
            setTimeout: (fn) => globalThis.setTimeout(fn, 0),
            clearTimeout: (t) => globalThis.clearTimeout(t),
            addEventListener() {},
            removeEventListener() {},
            dispatchEvent() { return true; },
            __LV_KIT_CHUNKS__: {
                'lv-kit-compass': {
                    protocol: 500, version: 500, entryRev: 999,
                    init() { chunkInitCalls++; return { wireExternalModalHarmonizer() { wireCalls++; return () => { cleanupCalls++; }; } }; },
                },
            },
        };
        const nDocEl = { hasAttribute: () => false, getAttribute: () => null, setAttribute() {}, removeAttribute() {} };
        const nDoc = {
            documentElement: nDocEl,
            body: { appendChild() {}, querySelectorAll: () => [] },
            head: { appendChild() {} },
            getElementById() { return null; },
            querySelector() { return null; },
            querySelectorAll() { return []; },
            createElement() { return { style: { setProperty() {} }, setAttribute() {}, appendChild() {}, querySelector() { return null; }, addEventListener() {} }; },
        };
        const c = load('lv-notice-kit.ts', nWin, { document: nDoc, localStorage: nLs, skipChunkAssets: true });
        try {
            assert.equal(c.api.getLvEcosystemToggles().externalModalHarmonizer, false, 'notice fallback default is false');
            c.api.lvNotify.clearHistory(); // 创建 hub，默认关闭不应加载/接通收拢器
            assert.equal(wireCalls, 0, 'default-off must not wire external modal harmonizer');
            assert.equal(chunkInitCalls, 0, 'default-off must not load compass chunk');
            nWin.__LV_MODAL_HARMONIZER__ = {
                restoreHidden() { restoreCalls++; },
                resume() { resumeCalls++; },
            };
            c.api.setLvEcosystemToggles({ externalModalHarmonizer: true });
            assert.equal(wireCalls, 1, 'explicit true wires compass harmonizer exactly once');
            assert.equal(resumeCalls, 1, 'enabling resumes harmonizer');
            c.api.setLvEcosystemToggles({ externalModalHarmonizer: false });
            assert.equal(restoreCalls, 1, 'disabling restores hidden external modals');
            c.api.setLvEcosystemToggles({ externalModalHarmonizer: true });
            assert.equal(resumeCalls, 2, 're-enabling resumes without duplicate wiring');
            assert.equal(wireCalls, 1, 'no duplicate compass wiring');
        } finally { c.close(); }

        // C. 压缩块源码契约：默认显式 true 守门 + 删除自动 .click() 代点 + 只可恢复隐藏
        const compassAssetPath = [
            path.join(repo, 'public', 'lv-kit-compass.js'),
            path.join(__dirname, 'dist-chunks', 'lv-kit-compass.js'),
        ].find((p) => fs.existsSync(p));
        assert.ok(compassAssetPath, 'lv-kit-compass.js asset must exist (public or root dist-chunks)');
        const compassSrc = fs.readFileSync(compassAssetPath, 'utf8');
        assert.equal(compassSrc.includes('[data-tm-penalty-action="close"]'), false, 'auto-click penality close selector must be gone');
        assert.equal(compassSrc.includes('.tm-calendar-reminder-close'), false, 'auto-click reminder close selector must be gone');
        assert.equal(compassSrc.includes('externalModalHarmonizer!==!1'), false, 'default-unless-false guards replaced');
        assert.equal(compassSrc.includes('externalModalHarmonizer===!1'), false, 'disabled-check guards replaced');
        assert.ok(compassSrc.includes('externalModalHarmonizer===!0'), 'explicit opt-in guard present');
        assert.ok(compassSrc.includes('externalModalHarmonizer!==!0'), 'explicit opt-out guard present');
        assert.match(compassSrc, /\.classList\?\.add\?\.\("lv-ext-modal-hidden"\)/, 'recoverable hidden class applied');
        assert.ok(compassSrc.includes('restoreHidden'), 'restore API preserved');
    });
});
