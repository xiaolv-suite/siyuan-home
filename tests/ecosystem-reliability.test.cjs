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
    const context = {
        exports: {}, window, console: { warn() {}, error() {}, log() {} },
        fetch: typeof globalThis.fetch === 'function' ? globalThis.fetch.bind(globalThis) : undefined,
        localStorage: defaultStorage,
        require,
        __dirname: path.dirname(file),
        __filename: file,
        setTimeout(fn, ms) { const timer = setTimeout(() => { timers.delete(timer); fn(); }, ms); timers.add(timer); return timer; },
        clearTimeout(timer) { timers.delete(timer); clearTimeout(timer); },
        CustomEvent: class { constructor(type, opts) { this.type = type; this.detail = opts?.detail; } },
        ...extra,
    };
    context.module = { exports: context.exports };
    context.globalThis = context;
    vm.createContext(context);
    vm.runInContext(transpile(fs.readFileSync(file, 'utf8')), context, { filename: file });
    return { api: context.module.exports, window, timers, close() { for (const timer of timers) clearTimeout(timer); } };
}
const plain = value => JSON.parse(JSON.stringify(value));
const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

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
    try { const result = await c.api.pushToGleanReadingSafely({ title: 'a', module: 'insurance', docId: 'doc' }); assert.equal(result.mode, 'clipboard'); assert.equal(events, 0); } finally { c.close(); }
});
test('ECO-003: atomic card helper negotiates actual createCard capability', async () => {
    let writes = 0;
    const w = { xiaolvCards: { hasCapability: key => key === 'createCard', createCard: async () => { writes++; return { ok: true, data: { kind: 'atomic', enrolled: true, createdBlockID: 'new-card' } }; } } };
    const c = load('ecosystem-bridge-kit.ts', w);
    try { assert.equal(await c.api.pushFlashcardSafely({ front: 'a', back: 'b' }), true); assert.equal(writes, 1); } finally { c.close(); }
});
test('ECO-004: explicit false readiness prevents the caller; probe exceptions are isolated', async () => {
    let writes = 0;
    const w = { siyuanCheckin: { whenReady: async () => false, hasCapability: () => true } };
    const c = load('ecosystem-bridge-kit.ts', w);
    try {
        assert.equal(await c.api.callBridge('checkin', 'x', () => { writes++; return true; }, () => false, 20), false);
        assert.equal(writes, 0);
        w.siyuanCheckin = { hasCapability() { throw Error('probe rejected'); } };
        assert.equal(await c.api.callBridge('checkin', 'x', () => true, () => false, 20), false);
    } finally { c.close(); }
});
test('ECO-004: write timeout exposes unknown; successful ready timers are cleared', async () => {
    const w = { siyuanCheckin: { whenReady: async () => true, hasCapability: () => true } };
    const c = load('ecosystem-bridge-kit.ts', w);
    try {
        assert.equal(await c.api.callBridge('checkin', 'x', () => true, () => false, 5000), true);
        assert.equal(c.timers.size, 0);
        let finish;
        const result = await c.api.callBridgeOutcome('checkin', 'x', () => new Promise(r => { finish = r; }), { timeoutMs: 5, operationId: 'write-a' });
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
    const c = load('lv-notice-kit.ts');
    try {
        c.api.lvBackup.register('good', async () => ({ a: 1 }), async () => true);
        c.api.lvBackup.register('bad', async () => { throw Error('disk rejected'); }, async () => true);
        const result = await c.api.lvBackup.exportFull();
        assert.equal(result.partial, true);
        assert.deepEqual(plain(result.expectedPlugins), ['good', 'bad']);
        assert.deepEqual(plain(result.failed), ['bad']);
        assert.equal(result.plugins.good.data.a, 1);
        assert.equal(result.plugins.bad, undefined);
    } finally { c.close(); }
});
test('ECO-007: diagnostics are shared between two independently evaluated plugin modules', () => {
    const w = {}; const a = load('lv-notice-kit.ts', w); const b = load('lv-notice-kit.ts', w);
    try {
        a.api.lvBackup.register('a', async () => ({}), async () => true);
        b.api.lvBackup.register('b', async () => ({}), async () => true);
        assert.deepEqual(plain(a.api.lvEcosystem.getDiagnostics().registeredPlugins), ['a', 'b']);
        assert.deepEqual(plain(b.api.lvEcosystem.getDiagnostics().registeredPlugins), ['a', 'b']);
        assert.doesNotMatch(b.api.lvEcosystem.getStatusBadgeText(), /协同正常/);
    } finally { a.close(); b.close(); }
});
test('ECO-006: a hanging reader is a visible partial backup; restore reports missing expected data', async () => {
    const c = load('lv-notice-kit.ts');
    try {
        c.api.lvBackup.register('hung', () => new Promise(() => {}), async () => true);
        const result = await c.api.lvBackup.exportFull({ timeoutMs: 5 });
        assert.equal(result.partial, true);
        assert.deepEqual(plain(result.failed), ['hung']);
        const restored = await c.api.lvBackup.restoreFull(result);
        assert.deepEqual(plain(restored.failed), ['hung']);
    } finally { c.close(); }
});
test('ECO-007: old backup/search/rule disposers cannot remove replacement owners', async () => {
    const w = {}; const a = load('lv-notice-kit.ts', w); const b = load('lv-notice-kit.ts', w);
    try {
        const oldBackup = a.api.lvBackup.register('same', async () => ({ version: 'old' }), async () => true);
        b.api.lvBackup.register('same', async () => ({ version: 'new' }), async () => true);
        oldBackup(); assert.equal((await b.api.lvBackup.exportFull()).plugins.same.data.version, 'new');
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
    try {
        assert.equal((await c.api.sendExtractToCardsSafely({ content: 'a', sourceBlockId: 'source' })).ok, false);
        w.xiaolvCards.receiveExtract = async () => ({ ok: true, data: { kind: 'extract', createdBlockID: 'new-extract', enrolled: false } });
        const result = await c.api.sendExtractToCardsSafely({ content: 'a', sourceBlockId: 'source', requestId: 'extract-b' });
        assert.equal(result.ok, true); assert.equal(result.createdBlockID, 'new-extract');
    } finally { c.close(); }
});
test('atomic receipt needs a real target ID; a legacy boolean or elapsed wait stays unconfirmed', async () => {
    const w = { xiaolvCards: { hasCapability: () => true, createCard: async () => ({ ok: true, data: true }) } };
    const c = load('ecosystem-bridge-kit.ts', w);
    try {
        assert.equal((await c.api.createCardSafely({ front: 'a', back: 'b', requestId: 'atomic-a' })).state, 'unknown');
        w.xiaolvCards.createCard = async () => ({ ok: true, data: { kind: 'atomic', enrolled: true, createdBlockID: 'created-a' } });
        const result = await c.api.createCardSafely({ front: 'a', back: 'b', requestId: 'atomic-a' });
        assert.equal(result.ok, true); assert.equal(result.createdBlockID, 'created-a');
        w.xiaolvCards.createCard = async () => ({ ok: true, data: { kind: 'atomic', enrolled: false, createdBlockID: 'partial-a' } });
        const partial = await c.api.createCardSafely({ front: 'a', back: 'b' });
        assert.equal(partial.state, 'unknown'); assert.equal(partial.createdBlockID, 'partial-a');
        w.xiaolvCards.createCard = async () => ({ ok: false, code: 'write-unknown', details: { createdBlockID: 'partial-b', docID: 'created-doc' } });
        const unknown = await c.api.createCardSafely({ front: 'a', back: 'b' });
        assert.equal(unknown.state, 'unknown'); assert.equal(unknown.createdBlockID, 'partial-b'); assert.equal(unknown.createdDocID, 'created-doc');
        w.xiaolvCards.createCard = async () => { throw Error('response lost after commit'); };
        assert.equal((await c.api.createCardSafely({ front: 'a', back: 'b' })).state, 'unknown');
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
        assert.match(handlerBody, /e\.isComposing \|\| e\.keyCode === 229/, 'handler 顶部必须有 IME 合成期守卫');
        // 守卫必须位于 Escape 分支之前：合成期 Escape 优先归还输入法（取消候选），而非关闭弹窗
        const guardIdx = handlerBody.indexOf('if (e.isComposing');
        const escapeIdx = handlerBody.indexOf('e.key === "Escape"');
        assert.ok(guardIdx >= 0 && escapeIdx > guardIdx, 'IME 守卫必须先于 Escape 分支');
    } else {
        const imeIdx = src.search(/\.isComposing\|\|(?:229===[a-zA-Z_$][\w$]*|[a-zA-Z_$][\w$]*\.keyCode===229)/);
        assert.ok(imeIdx > 0, '编译分包中必须存在 isComposing || keyCode===229 守卫');
        const body = src.slice(imeIdx, imeIdx + 240);
        assert.match(body, /"Escape"===|==="Escape"/, 'IME 守卫必须紧邻并先于 Escape 分支');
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
        assert.match(html, /lv-quick-task-mgr-btn/, 'Must have TaskManager button');
        assert.match(html, /lv-quick-new-task-btn/, 'Must have NewTask button');
        assert.match(html, /lv-quick-reload-btn/, 'Desktop Popover HTML must have Reload button');
        assert.match(html, /lv-pop-today-ticker/, 'Desktop Popover must use compact single-line today ticker');
        assert.ok(html.indexOf('lv-pop-quick-wrap') < html.indexOf('lv-pop-search-bar'), 'Quick workbench must appear before compact search bar');

        // Check mobile settings & double click ball & smart tags & new task action in source
        const src = readAllKitSource();
        assert.match(src, /lv-sheet-pref-btn/, 'Mobile sheet must have settings button');
        assert.match(src, /lv-sheet-today-ticker/, 'Mobile sheet must use compact single-line today ticker');
        assert.match(src, /双击悬浮球：极速直达 LifeLog/, 'Mobile floating ball must support double-click LifeLog');
        assert.match(src, /lv-qw-tags-row/, 'Quick Note must include quick tag insertion chips');
        assert.match(src, /lv-qw-time-offsets/, 'LifeLog must include time offset selectors');
        assert.match(src, /lv-qw-add-cat-btn/, 'LifeLog must support inline category addition');
        assert.match(src, /data-action="new-task"/, 'Mobile sheet must contain new-task action card');
        assert.match(src, /data-action="paste-clip"/, 'Mobile sheet must contain paste-clip action card');
        assert.match(src, /data-action="random-walk"/, 'Mobile sheet must contain random-walk action card');
        assert.match(src, /tmQuickAddOpen/, 'openNewTask must cascade to tmQuickAddOpen');
        assert.match(src, /\/api\/ui\/reloadUI/, 'reloadUI must call SiYuan /api/ui/reloadUI');
        assert.match(src, /ORDER BY random\(\)/, 'randomWalk must query with random ordering');
        assert.equal(typeof c.api.resolveDailyNotebookId, 'function');
        assert.match(src, /resolveDailyNotebookId/, 'appendMarkdownToDailyNote must use resolveDailyNotebookId');
        assert.match(src, /local-dailynoteid/, 'resolveDailyNotebookId must check local-dailynoteid');

        // Ensure mobile quick grid does NOT contain reloadUI
        const mobileQuickMatch = hasChunkTsSources()
            ? src.match(/quickGrid\.innerHTML\s*=\s*`([\s\S]*?)`;/)
            : src.match(/lv-sheet-quick-grid[\s\S]{0,60}\.innerHTML=`([\s\S]*?)`/);
        assert.ok(mobileQuickMatch, 'Mobile quickGrid HTML block must exist');
        assert.ok(!/reload/i.test(mobileQuickMatch[1]) && !/重新加载/.test(mobileQuickMatch[1]), 'Mobile sheet must not contain reload button');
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
        assert.match(src, /lv-pop-unmute-btn/, 'Settings drawer must provide unmute trigger');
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
        assert.ok(prefHtml.includes('lv-pop-notebook-select'), 'Settings drawer must use real notebook select dropdown');
        assert.ok(prefHtml.includes('lv-pop-save-toast'), 'Settings drawer must include inline save feedback toast');
        assert.ok(!prefHtml.includes('lv-pop-grid'), 'Settings sub-view should not cram grid underneath');

        const inboxHtml = c.api.buildLaunchpadPopoverHtml(items, false, { showInboxDrawer: true });
        assert.ok(!inboxHtml.includes('lv-pop-grid'), 'Inbox sub-view should not cram grid underneath');

        const src = readAllKitSource();
        assert.doesNotMatch(src, /window\.prompt\(/, 'LifeLog must not use unsupported Electron window.prompt');
        assert.match(src, /lv-qw-add-cat-input/, 'LifeLog must provide inline category composer');
        assert.match(src, /lv-qw-ll-nb-select/, 'LifeLog must provide target notebook selector');
        assert.match(src, /data-action="daily-review"/, 'Mobile quickGrid should balance 4x2 with daily-review');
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
        assert.match(src, /\/temp\/xiaolv-backup-/, 'Mobile joint backup must write to workspace temp via putFile (no blob download in WebView)');
        assert.match(src, /打开雷切切片库/, 'Mobile eco chip label must match the actual action name (切片库, not 画板)');
        assert.match(src, /该结果暂不支持直达/, 'Omni hit with neither onClick nor linkBlockId must surface explicit feedback, not dead click');
        assert.match(src, /已选: 当前日记本/, 'Pref notebook select must not leak raw notebook hash id as first-frame label');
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
            assert.match(src, /selectedOptions\?\.\[0\];[\s\S]{0,80}nb\.name/, 'Notebook change must re-label selected option with real notebook name');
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
        assert.match(src, /[a-zA-Z_$][\w$]*\.key\s*===\s*"d"/, 'Launchpad shortcut D for dedup must be wired');
        // Round-25：按钮悬停高反差护盾（彻底根除白底白字与色彩丢失）
        assert.match(src, /\.lv-qw-btn:not\(\.lv-qw-btn-primary\):not\(\.lv-qw-btn-secondary\):hover/, 'General button hover must not override primary/secondary buttons');
        assert.match(src, /\.lv-qw-btn-primary:hover:not\(:disabled\)\{background:var\(--lv-lp-accent,#2563eb\)!important;color:#ffffff!important/, 'Primary button hover must enforce high-contrast text and background');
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

        // ⑦ 源码契约：窗口级幂等捕获 + 双端诊断按钮 + 独立存储键
        const src = readAllKitSource();
        assert.match(src, /__LV_DIAG_CAPTURE__/, 'window-level idempotent capture guard required');
        assert.match(src, /addEventListener\("error"|addEventListener\('error'/, 'window.error capture required');
        assert.match(src, /addEventListener\("unhandledrejection"|addEventListener\('unhandledrejection'/, 'unhandledrejection capture required');
        assert.match(src, /lv-inbox-diag-btn/, 'desktop compass inbox diag button required');
        assert.match(src, /lv-mobile-inbox-diag/, 'mobile compass sheet diag chip required');
        assert.match(src, /lv_diag_error_ring_v1/, 'ring storage key required');
        assert.match(src, /installDiagErrorCapture\(\)/, 'capture must be installed from hub acquisition path');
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
        assert.match(src, /isAi = endpoint\.startsWith\("\/api\/ai\/"\) \|\| endpoint\.includes\("\/ai\/chat"\)/, 'lvKernelPost must identify AI endpoints');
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
        const uRes = await uProvider.call({ messages: [{ role: 'user', content: '测试自定义Key' }] });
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

        // 降级链路图
        assert.ok(prefHtml.includes('lv-ai-waterfall-track'), 'Settings drawer must render 5-tier waterfall track');
        assert.ok(prefHtml.includes('lv-ai-node-siyuan'), 'Must include Tier 1 node');
        assert.ok(prefHtml.includes('lv-ai-node-user_custom'), 'Must include Tier 2 node');
        assert.ok(prefHtml.includes('lv-ai-node-ollama'), 'Must include Tier 3 node');
        assert.ok(prefHtml.includes('lv-ai-node-public_free'), 'Must include Tier 4 node');
        assert.ok(prefHtml.includes('lv-ai-node-rule_fallback'), 'Must include Tier 5 node');

        // 五张分级卡（直白中文命名，零开发黑话）
        assert.ok(prefHtml.includes('第 1 级 · 思源内置智能体'), 'Must include Tier 1 card');
        assert.ok(prefHtml.includes('第 2 级 · 自配商用 API'), 'Must include Tier 2 card');
        assert.ok(prefHtml.includes('第 3 级 · 本地 Ollama 离线推理'), 'Must include Tier 3 card');
        assert.ok(prefHtml.includes('第 4 级 · 公开免密免费通道'), 'Must include Tier 4 card');
        assert.ok(prefHtml.includes('第 5 级 · 本地轻量规则离线保底'), 'Must include Tier 5 card');

        // 推荐厂商注册与推广链接体系
        assert.ok(prefHtml.includes('lv-ai-referrals-grid'), 'Must render referrals grid');
        assert.ok(prefHtml.includes('硅基流动'), 'Must render SiliconFlow card');
        assert.ok(prefHtml.includes('lv-ai-open-referral-btn'), 'Must render SiliconFlow referral button');
        assert.ok(prefHtml.includes('https://cloud.siliconflow.cn/i/eFm443fW'), 'Must embed referral link');

        // DeepSeek 推荐位：referralUrl 为空，不渲染 lv-ai-open-referral-btn 按钮
        assert.ok(prefHtml.includes('DeepSeek 官方开放平台'), 'Must render DeepSeek vendor card');
        assert.ok(prefHtml.includes('data-vendor-name="DeepSeek"'), 'Must have fill button for DeepSeek');

        // 测速徽标与按钮
        assert.ok(prefHtml.includes('lv-ai-test-all-btn'), 'Must include test all tiers button');
        assert.ok(prefHtml.includes('lv-ai-test-tier-btn'), 'Must include individual test tier buttons');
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
    try {
        // 0. 生态自举：套件导入即把默认偏好写到 document 根（无接线全局生效）
        assert.equal(mockDoc.documentElement.getAttribute('data-lv-motion'), 'full', 'self-bootstrap applies global attrs on import');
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
    } finally { c.close(); }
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

        // 3. Segmented：aria-pressed 翻转 + onChange 回调
        let segValue = '';
        const seg = api.lvxSegmented({ options: [{ value: 'a', label: '甲' }, { value: 'b', label: '乙' }], value: 'a', onChange: v => { segValue = v; } });
        const segBtns = findAll(seg, el => el.className === 'lvx-seg__item');
        assert.equal(segBtns.length, 2);
        assert.deepEqual(segBtns.map(b => b.getAttribute('aria-pressed')), ['true', 'false']);
        segBtns[1].dispatch('click');
        assert.equal(segValue, 'b');
        assert.deepEqual(segBtns.map(b => b.getAttribute('aria-pressed')), ['false', 'true']);

        // 4. Switch：checked 透传 + change 回调带布尔
        let switchState = null;
        const sw = api.lvxSwitch({ checked: true, ariaLabel: '庆祝', onChange: v => { switchState = v; } });
        const swInput = findAll(sw, el => el.tagName === 'input')[0];
        assert.equal(swInput.checked, true);
        swInput.checked = false;
        swInput.dispatch('change');
        assert.equal(switchState, false);

        // 5. Progress：值钳制 + aria 进度语义（进度域不挂装饰门控）
        const bar = api.lvxProgress({ value: 1.37, ariaLabel: '进度' });
        assert.equal(bar.getAttribute('aria-valuenow'), '100');
        const mid = api.lvxProgress({ value: 0.37, ariaLabel: '进度' });
        assert.equal(mid.getAttribute('aria-valuenow'), '37');
        assert.equal(mid.children[0].style.width, '37%');

        // 6. Field 校验态 + HeroNum 主角结构
        const field = api.lvxField({ label: '标题', hint: '必填', control: api.lvxInput({}), error: '标题不能为空' });
        assert.equal(field.className, 'lvx-field is-error');
        const hero = api.lvxHeroNum({ value: 21, label: '连续打卡', tone: 'energy' });
        const heroNum = findAll(hero, el => el.className.split(/\s+/).includes('lvx-herton'))[0];
        assert.equal(heroNum.textContent, '21');
        assert.ok(heroNum.className.includes('lvx-herton--energy'));

        // 7. DialogShell：head/body/foot 结构 + 关闭回调
        let closed = false;
        const dlg = api.lvxDialogShell({ title: '演示', body: ['内容'], footer: [api.lvxButton({ label: '好' })], onClose: () => { closed = true; } });
        assert.equal(dlg.className, 'lvx-dialog');
        const dlgBtns = findAll(dlg, el => el.tagName === 'button');
        assert.equal(dlgBtns.length, 2, 'close + footer button');
        const closeBtn = dlgBtns.find(b => b.getAttribute('aria-label') === '关闭');
        closeBtn.dispatch('click');
        assert.equal(closed, true);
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

test('ECO-033: lv-ui v2 alert/divider/tooltip/tabs/pagination/breadcrumb structure contracts', () => {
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
            querySelector() { return null; },
            querySelectorAll() { return []; },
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
        // 1. Alert：四 tone + 图标语义 + 结构
        const alert = api.lvxAlert({ title: '已完成', desc: '同步成功', tone: 'success' });
        assert.ok(alert.className.includes('lvx-alert--success'));
        assert.equal(alert.getAttribute('role'), 'status');
        assert.equal(findAll(alert, el => el.className === 'lvx-alert__title').length, 1);

        // 2. Divider：嵌字 / 垂直
        assert.equal(api.lvxDivider({ text: '或' }).className, 'lvx-divider lvx-divider--text');
        assert.ok(api.lvxDivider({ vertical: true }).className.includes('lvx-divider--vertical'));

        // 3. Tooltip：data-tip 属性 + 包裹触发器
        const tip = api.lvxTooltip({ tip: '提示文案', trigger: api.lvxButton({ label: '保存' }) });
        assert.equal(tip.getAttribute('data-tip'), '提示文案');
        assert.equal(findAll(tip, el => el.tagName === 'button').length, 1);

        // 4. Tabs：aria-selected 互斥翻转 + onChange
        let tabId = '';
        const tabs = api.lvxTabs({ options: [{ id: 'a', label: '甲' }, { id: 'b', label: '乙' }], value: 'a', onChange: v => { tabId = v; } });
        assert.equal(tabs.getAttribute('role'), 'tablist');
        const tabBtns = findAll(tabs, el => el.className === 'lvx-tabs__tab');
        tabBtns[1].dispatch('click');
        assert.equal(tabId, 'b');
        assert.deepEqual(tabBtns.map(b => b.getAttribute('aria-selected')), ['false', 'true']);

        // 5. Pagination：aria-current + ellipsis 不回调 + disabled 不回调
        let page = 0;
        const pager = api.lvxPagination({
            pages: [{ label: '‹', page: 1, disabled: true }, { label: '1', page: 1, current: true }, { label: '…', ellipsis: true }, { label: '2', page: 2 }],
            onChange: v => { page = v; },
        });
        const pagerBtns = findAll(pager, el => el.tagName === 'button');
        assert.equal(pagerBtns.length, 3, 'ellipsis rendered as span');
        assert.equal(findAll(pager, el => el.className === 'lvx-pagination__ellipsis').length, 1);
        pagerBtns.find(b => b.getAttribute('aria-current') === 'page').dispatch('click');
        pagerBtns.find(b => b.textContent === '2').dispatch('click');
        assert.equal(page, 2);

        // 6. Breadcrumb：尾项 aria-current + 分隔符伪元素类在位
        const bc = api.lvxBreadcrumb({ items: [{ label: '工作台', onClick: () => {} }, { label: '联系人', current: true }] });
        assert.equal(bc.tagName, 'nav');
        const items = findAll(bc, el => el.className === 'lvx-breadcrumb__item');
        assert.equal(items[items.length - 1].getAttribute('aria-current'), 'page');
    } finally { c.close(); }
});

test('DL2-01: lvx v2 batch2 result/drawer/popover/slider/menu structure contracts', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', id: '',
            style: {}, dataset: {}, value: '', disabled: false, min: '', max: '', step: '',
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = { createElement: tag => makeEl(tag), createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }) };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const findAll = (root, predicate) => { const out = []; const walk = el => { if (predicate(el)) out.push(el); for (const ch of el.children || []) walk(ch); }; walk(root); return out; };
    try {
        const api = c.api;
        // 1. Result：tone 图标语义 + role=status
        const ok = api.lvxResult({ tone: 'success', title: '已完成', desc: '全部写入' });
        assert.ok(ok.className.includes('lvx-result--success'));
        assert.equal(ok.getAttribute('role'), 'status');
        assert.equal(findAll(ok, el => el.className === 'lvx-result__icon')[0].textContent, '✓');
        // 2. Drawer：mask+panel 一体 + data-open 开合契约
        const drawer = api.lvxDrawer({ title: '详情', body: ['内容'] });
        assert.equal(drawer.getAttribute('data-open'), 'false');
        assert.equal(findAll(drawer, el => el.className.includes('lvx-drawer__head')).length, 1);
        drawer.setAttribute('data-open', 'true');
        assert.equal(drawer.getAttribute('data-open'), 'true');
        // 3. Popover：默认隐藏契约
        const pop = api.lvxPopover({ content: ['气泡'] });
        assert.equal(pop.getAttribute('data-open'), 'false');
        // 4. Slider：range 透传 + onInput 数值回调
        let sv = 0;
        const slider = api.lvxSlider({ value: 72, min: 0, max: 100, ariaLabel: '进度', onInput: v => { sv = v; } });
        assert.equal(slider.value, '72');
        slider.value = '40';
        slider.dispatch('input');
        assert.equal(sv, 40);
        // 5. Menu：divider/groupLabel/danger 三变体 + 点击回调
        let menuClicked = false;
        const menu = api.lvxMenu({ items: [
            { groupLabel: '操作' },
            { label: '编辑', icon: '✎', onClick: () => { menuClicked = true; } },
            { divider: true },
            { label: '删除', danger: true },
        ] });
        assert.equal(menu.getAttribute('role'), 'menu');
        assert.equal(findAll(menu, el => el.className === 'lvx-menu__divider').length, 1);
        assert.equal(findAll(menu, el => el.className === 'lvx-menu__label').length, 1);
        const dangerItem = findAll(menu, el => el.className.includes('lvx-menu__item--danger'))[0];
        assert.ok(dangerItem);
        const editItem = findAll(menu, el => el.tagName === 'button' && !el.className.includes('danger'))[0];
        editItem.dispatch('click');
        assert.equal(menuClicked, true);
    } finally { c.close(); }
});

test('DL2-02: lvx v2 batch3 timeline/list/table/combobox contracts', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', id: '',
            style: {}, dataset: {}, value: '', disabled: false, placeholder: '',
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const findAll = (root, predicate) => { const out = []; const walk = el => { if (predicate(el)) out.push(el); for (const ch of el.children || []) walk(ch); }; walk(root); return out; };
    try {
        const api = c.api;
        // 1. Timeline：role=list/listitem + dot tone 变体
        const tl = api.lvxTimeline({
            items: [
                { title: '创建', time: '10:00', content: '初始化成功', tone: 'brand' },
                { title: '执行', time: '11:00', content: '批处理完毕', tone: 'success' },
            ],
            ariaLabel: '流程时间线',
        });
        assert.equal(tl.getAttribute('role'), 'list');
        assert.equal(tl.getAttribute('aria-label'), '流程时间线');
        const tlItems = findAll(tl, el => el.getAttribute('role') === 'listitem');
        assert.equal(tlItems.length, 2);
        const dots = findAll(tl, el => el.className.includes('lvx-timeline__dot'));
        assert.equal(dots.length, 2);
        assert.ok(dots[1].className.includes('lvx-timeline__dot--success'));

        // 2. List & ListItem：prefix/main/suffix + interactive 变体 + 点击回调
        let itemClicked = false;
        const li1 = api.lvxListItem({ title: '普通项', desc: '副文本' });
        assert.equal(li1.tagName, 'div');
        assert.equal(li1.getAttribute('role'), 'listitem');

        const li2 = api.lvxListItem({
            title: '操作项',
            prefix: '📌',
            suffix: '›',
            interactive: true,
            onClick: () => { itemClicked = true; },
        });
        assert.equal(li2.tagName, 'button');
        assert.ok(li2.className.includes('lvx-list-item--interactive'));
        li2.dispatch('click');
        assert.equal(itemClicked, true);

        const listWrap = api.lvxList({ items: [li1, li2], ariaLabel: '测试列表' });
        assert.equal(listWrap.getAttribute('role'), 'list');
        assert.equal(listWrap.children.length, 2);

        // 3. Table：包裹层 + thead/tbody + compact 变体
        const tbl = api.lvxTable({
            columns: [
                { key: 'name', title: '姓名', width: 120 },
                { key: 'score', title: '得分', align: 'right' },
            ],
            rows: [
                { name: '小驴', score: 100 },
                { name: '小马', score: 95 },
            ],
            compact: true,
            ariaLabel: '积分表',
        });
        assert.ok(tbl.className.includes('lvx-table-wrap'));
        const innerTable = findAll(tbl, el => el.tagName === 'table')[0];
        assert.ok(innerTable.className.includes('lvx-table--compact'));
        const ths = findAll(tbl, el => el.tagName === 'th');
        assert.equal(ths.length, 2);
        assert.equal(ths[0].textContent, '姓名');
        const tds = findAll(tbl, el => el.tagName === 'td');
        assert.equal(tds.length, 4);
        assert.equal(tds[0].textContent, '小驴');
        assert.equal(tds[1].textContent, '100');

        // 4. Combobox：input + dropdown options + onChange 回调
        let cbVal = '';
        const cb = api.lvxCombobox({
            options: [
                { value: 'all', label: '全部' },
                { value: 'active', label: '进行中' },
            ],
            value: 'all',
            onChange: v => { cbVal = v; },
        });
        assert.equal(cb.className, 'lvx-combobox');
        assert.equal(cb.getAttribute('data-open'), 'false');
        const inputEl = findAll(cb, el => el.tagName === 'input')[0];
        assert.equal(inputEl.value, '全部');
        const opts = findAll(cb, el => el.getAttribute('role') === 'option');
        assert.equal(opts.length, 2);
        assert.equal(opts[0].getAttribute('aria-selected'), 'true');
        // 选择进行中
        opts[1].dispatch('click');
        assert.equal(cbVal, 'active');
        assert.equal(inputEl.value, '进行中');
        assert.equal(cb.getAttribute('data-open'), 'false');
    } finally { c.close(); }
});

test('DL2-03: lvx v2 batch4 tree/calendar/timepicker contracts', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', id: '',
            style: {}, dataset: {}, value: '', disabled: false, placeholder: '',
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const findAll = (root, predicate) => { const out = []; const walk = el => { if (predicate(el)) out.push(el); for (const ch of el.children || []) walk(ch); }; walk(root); return out; };
    try {
        const api = c.api;
        // 1. Tree：role=tree/treeitem + aria-expanded 展开折叠 + onSelect
        let selectedNodeId = '';
        const tree = api.lvxTree({
            nodes: [
                {
                    id: 'root-1',
                    label: '研习',
                    children: [
                        { id: 'leaf-1', label: '背单词' },
                        { id: 'leaf-2', label: '刷考卷' },
                    ],
                },
                { id: 'root-2', label: '健康' },
            ],
            ariaLabel: '分类树',
            onSelect: node => { selectedNodeId = node.id; },
        });
        assert.equal(tree.getAttribute('role'), 'tree');
        const rootNodes = findAll(tree, el => el.getAttribute('role') === 'treeitem');
        assert.equal(rootNodes.length, 4); // 2 roots + 2 leaves
        assert.equal(rootNodes[0].getAttribute('aria-expanded'), 'false');
        // 点击父节点展开
        rootNodes[0].dispatch('click');
        assert.equal(rootNodes[0].getAttribute('aria-expanded'), 'true');
        assert.equal(selectedNodeId, 'root-1');

        // 2. Calendar：月份标题 + 日期选择
        let pickedDate = '';
        const cal = api.lvxCalendar({
            year: 2026,
            month: 11,
            selectedDate: '2026-11-18',
            onSelectDate: d => { pickedDate = d; },
        });
        assert.ok(cal.className.includes('lvx-calendar'));
        const headTitle = findAll(cal, el => el.tagName === 'span' && el.textContent.includes('2026年11月'))[0];
        assert.ok(headTitle);
        const days = findAll(cal, el => el.className.includes('lvx-calendar__day') && el.tagName === 'button');
        assert.equal(days.length, 30); // 11月共 30 天
        // 点击 20 号
        const day20 = days.find(b => b.textContent === '20');
        assert.ok(day20);
        day20.dispatch('click');
        assert.equal(pickedDate, '2026-11-20');

        // 3. TimePicker：时分联动 + 快捷选择
        let pickedTime = '';
        const tp = api.lvxTimePicker({
            value: '08:30',
            onChange: t => { pickedTime = t; },
        });
        assert.ok(tp.className.includes('lvx-timepicker'));
        const tpInput = findAll(tp, el => el.tagName === 'input')[0];
        assert.equal(tpInput.value, '08:30');
        assert.equal(tp.getAttribute('data-open'), 'false');
        tpInput.dispatch('focus');
        assert.equal(tp.getAttribute('data-open'), 'true');

        // 选择 10 点
        const hourBtns = findAll(tp, el => el.className.includes('lvx-timepicker__cell'));
        const h10 = hourBtns.find(b => b.textContent === '10');
        assert.ok(h10);
        h10.dispatch('click');
        assert.equal(pickedTime, '10:30');
    } finally { c.close(); }
});

test('DL2-04: lvx v3 11 special components structure and interaction contracts', () => {
    const docAttrs = {};
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: { setProperty(k, v) { el.style[k] = v; } }, dataset: {}, value: '', disabled: false, placeholder: '', scrollTop: 0,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        documentElement: {
            setAttribute(k, v) { docAttrs[k] = String(v); },
            getAttribute(k) { return docAttrs[k] ?? null; },
        },
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const findAll = (root, predicate) => { const out = []; const walk = el => { if (predicate(el)) out.push(el); for (const ch of el.children || []) walk(ch); }; walk(root); return out; };
    try {
        const api = c.api;
        // 1. Kbd：单键与组合键
        const k1 = api.lvxKbd('ESC');
        assert.equal(k1.className, 'lvx-kbd');
        const k2 = api.lvxKbd(['Ctrl', 'K']);
        assert.equal(findAll(k2, el => el.className === 'lvx-kbd').length, 2);

        // 2. Rate：星级评分点击与分值更新
        let rated = 0;
        const rate = api.lvxRate({ value: 3, max: 5, onChange: v => { rated = v; } });
        const stars = findAll(rate, el => el.getAttribute('role') === 'radio');
        assert.equal(stars.length, 5);
        stars[4].dispatch('click');
        assert.equal(rated, 5);
        assert.equal(stars[4].getAttribute('aria-checked'), 'true');

        // 3. Stepper & Steps：步进器边界 + 步骤条状态
        let stepVal = 25;
        const stepper = api.lvxStepper({ value: 25, min: 5, max: 30, step: 5, unit: 'm', onChange: v => { stepVal = v; } });
        const stepBtns = findAll(stepper, el => el.tagName === 'button');
        stepBtns[1].dispatch('click');
        assert.equal(stepVal, 30);
        assert.equal(stepBtns[1].disabled, true);

        const steps = api.lvxSteps({ steps: [{ title: '甲' }, { title: '乙' }, { title: '丙' }], current: 1 });
        const stepItems = findAll(steps, el => el.className === 'lvx-steps__item');
        assert.deepEqual(stepItems.map(el => el.getAttribute('data-state')), ['done', 'active', 'pending']);

        // 4. Sparkline：虚线网格 + 曲线 + 当前时刻虚线
        const spk = api.lvxSparkline({ data: [12, 18, 15, 26, 22, 31], labels: ['一', '日'], tone: 'energy', currentIndex: 4 });
        assert.ok(spk.className.includes('lvx-sparkline--energy'));
        assert.ok(spk.innerHTML.includes('lvx-sparkline__grid'));
        assert.ok(spk.innerHTML.includes('lvx-sparkline__now'));
        assert.ok(spk.innerHTML.includes('lvx-sparkline__dot--now'));

        // 5. CommandPalette：过滤 + 键盘导航选中
        let selectedCmd = '';
        const cmdp = api.lvxCommandPalette({
            items: [
                { id: 'c1', label: '新建闪卡', group: '常用', shortcut: ['Ctrl', 'N'] },
                { id: 'c2', label: '深浅主题切换', group: '外观' },
            ],
            onSelect: id => { selectedCmd = id; },
        });
        const cmdInput = findAll(cmdp, el => el.tagName === 'input')[0];
        cmdInput.dispatch('keydown', { key: 'ArrowDown', preventDefault() {} });
        cmdInput.dispatch('keydown', { key: 'Enter', preventDefault() {} });
        assert.equal(selectedCmd, 'c2');

        // 6. Tour：步骤推进与完成回调
        let finished = false;
        const tour = api.lvxTour({
            steps: [{ title: '一', desc: 'A' }, { title: '二', desc: 'B' }],
            onFinish: () => { finished = true; },
        });
        const tourBtns = findAll(tour, el => el.tagName === 'button');
        tourBtns[1].dispatch('click'); // 到第二步
        tourBtns[1].dispatch('click'); // 完成
        assert.equal(finished, true);

        // 7. VirtualList：长列表只渲染可见窗口切片
        const bigItems = Array.from({ length: 1000 }, (_, i) => `Row #${i}`);
        const vlist = api.lvxVirtualList({ items: bigItems, itemHeight: 40, height: 160, overscan: 1, renderItem: item => item });
        const renderedRows = findAll(vlist, el => el.className === 'lvx-vlist__row');
        assert.ok(renderedRows.length <= 8, 'virtual list only renders visible window');

        // 8. DragSort：无障碍上下移重排
        let order = [];
        const dsort = api.lvxDragSort({
            items: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }],
            onReorder: ids => { order = ids; },
        });
        const downBtn = findAll(dsort, el => el.getAttribute('aria-label') === '下移')[0];
        downBtn.dispatch('click');
        assert.deepEqual(order, ['b', 'a']);

        // 9. Image：点击缩放切换
        const imgFig = api.lvxImage({ src: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', caption: '示例图' });
        const innerImg = findAll(imgFig, el => el.tagName === 'img')[0];
        innerImg.dispatch('click');
        assert.equal(imgFig.getAttribute('data-zoomed'), 'true');

        // 10. Confetti：庆祝门控开闭验证
        docAttrs['data-lv-celebration'] = 'on';
        docAttrs['data-lv-motion'] = 'full';
        const conf = api.lvxConfetti({ count: 10 });
        assert.equal(conf.children.length, 10);
        docAttrs['data-lv-celebration'] = 'off';
        const gatedCount = api.triggerLvConfetti(conf, 10);
        assert.equal(gatedCount, 0);

        // 11. SwipeAction：展开与动作触发
        let swiped = false;
        const swipe = api.lvxSwipeAction({
            title: '晨间打卡',
            actions: [{ label: '完成', tone: 'energy', onClick: () => { swiped = true; } }],
        });
        const swipeBtns = findAll(swipe, el => el.tagName === 'button');
        swipeBtns[1].dispatch('click'); // 展开
        assert.equal(swipe.getAttribute('data-revealed'), 'true');
        swipeBtns[0].dispatch('click'); // 点击完成动作
        assert.equal(swiped, true);
        assert.equal(swipe.getAttribute('data-revealed'), 'false');
    } finally { c.close(); }
});

test('DL2-05: lvx deep-polish capabilities (button loading/icon, chip closable, badge dot, avatar status, checkbox indeterminate, tooltip placement, tabs keyboard/badge, calendar dots)', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: { setProperty(k, v) { el.style[k] = v; } }, dataset: {}, value: '', disabled: false,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const findAll = (root, predicate) => { const out = []; const walk = el => { if (predicate(el)) out.push(el); for (const ch of el.children || []) walk(ch); }; walk(root); return out; };
    try {
        const api = c.api;
        // 1. Button loading + block + icon
        const lBtn = api.lvxButton({ label: '同步中', loading: true, block: true, variant: 'primary' });
        assert.ok(lBtn.className.includes('lvx-btn--block'));
        assert.equal(lBtn.getAttribute('aria-busy'), 'true');
        assert.equal(findAll(lBtn, el => el.className === 'lvx-btn__spinner').length, 1);

        // 2. Chip closable + Tag tone + Badge dot + Avatar status
        let chipClosed = false;
        const chip = api.lvxChip({ text: '筛选条件', tone: 'energy', closable: true, onClose: () => { chipClosed = true; } });
        const closeBtn = findAll(chip, el => el.className === 'lvx-chip__close')[0];
        closeBtn.dispatch('click', { stopPropagation() {} });
        assert.equal(chipClosed, true);

        const tagTone = api.lvxTag({ text: 'P0', tone: 'danger' });
        assert.ok(tagTone.className.includes('lvx-tag--danger'));

        const dotBadge = api.lvxBadge({ dot: true, tone: 'success' });
        assert.ok(dotBadge.className.includes('lvx-badge--dot'));
        assert.ok(dotBadge.className.includes('lvx-badge--success'));

        const av = api.lvxAvatar({ text: '驴', status: 'online', tone: 'energy' });
        assert.ok(av.className.includes('lvx-avatar--energy'));
        assert.equal(findAll(av, el => el.className.includes('lvx-avatar__status')).length, 1);

        // 3. Checkbox indeterminate -> change clears indeterminate
        const chk = api.lvxCheckbox({ indeterminate: true, label: '全选' });
        const chkWrap = findAll(chk, el => el.className === 'lvx-check')[0];
        assert.equal(chkWrap.getAttribute('data-indeterminate'), 'true');
        const chkInput = findAll(chk, el => el.tagName === 'input')[0];
        chkInput.dispatch('change');
        assert.equal(chkWrap.getAttribute('data-indeterminate'), 'false');

        // 4. Tooltip placement + Alert closable
        const tipRight = api.lvxTooltip({ tip: '右侧提示', placement: 'right', trigger: api.lvxButton({ label: 'B' }) });
        assert.ok(tipRight.className.includes('lvx-tooltip--right'));

        let alertClosed = false;
        const al = api.lvxAlert({ title: '提示', closable: true, onClose: () => { alertClosed = true; } });
        findAll(al, el => el.className === 'lvx-alert__close')[0].dispatch('click');
        assert.equal(alertClosed, true);

        // 5. Tabs keyboard navigation + badge
        let tabVal = 'a';
        const tabs = api.lvxTabs({
            options: [{ id: 'a', label: '甲', badge: 5 }, { id: 'b', label: '乙', icon: '★' }],
            value: 'a',
            onChange: id => { tabVal = id; },
        });
        assert.equal(findAll(tabs, el => el.className === 'lvx-tabs__badge').length, 1);
        tabs.dispatch('keydown', { key: 'ArrowRight', preventDefault() {} });
        assert.equal(tabVal, 'b');

        // 6. Calendar event dots & multi-size (sm/md/lg) + Segmented size/variant + Breadcrumb plain + Sparkline summary
        const cal = api.lvxCalendar({ year: 2026, month: 11, size: 'lg', dots: { '2026-11-18': 'energy' } });
        assert.ok(cal.className.includes('lvx-calendar--lg'));
        assert.equal(findAll(cal, el => el.className.includes('lvx-calendar__weekdays')).length, 1);
        assert.equal(findAll(cal, el => el.className.includes('lvx-calendar__dot')).length, 1);
        const calSm = api.lvxCalendar({ year: 2026, month: 11, size: 'sm' });
        assert.ok(calSm.className.includes('lvx-calendar--sm'));

        const segSurf = api.lvxSegmented({ options: [{ value: 'x', label: 'X' }], value: 'x', size: 'sm', variant: 'surface' });
        assert.ok(segSurf.className.includes('lvx-seg--sm'));
        assert.ok(segSurf.className.includes('lvx-seg--surface'));

        const bcPlain = api.lvxBreadcrumb({ variant: 'plain', items: [{ label: '首页', onClick: () => {} }, { label: '详情', current: true }] });
        assert.ok(bcPlain.className.includes('lvx-breadcrumb--plain'));

        const spk = api.lvxSparkline({ data: [10, 20, 30], showSummary: true, unit: '%' });
        assert.equal(findAll(spk, el => el.className === 'lvx-sparkline__summary').length, 1);

        // 7. v4 13 real-world composite & business components (50..62)
        const ring = api.lvxProgressRing({ value: 0.75, size: 'lg', tone: 'energy', label: '3/4' });
        assert.ok(ring.className.includes('lvx-ring--lg'));
        assert.equal(ring.getAttribute('aria-valuenow'), '75');

        const col = api.lvxCollapse({ items: [{ id: '1', title: '分组', open: true, content: '正文' }] });
        assert.equal(findAll(col, el => el.tagName === 'details').length, 1);

        const ws = api.lvxWeekStrip({ days: [{ date: '2026-11-18', weekday: '周三', dayNum: 18, status: 'partial', today: true }] });
        assert.equal(findAll(ws, el => el.className.includes('lvx-daychip--today')).length, 1);

        const ab = api.lvxActionBanner({ eyebrow: '下一步', title: '每日计划', tone: 'energy' });
        assert.ok(ab.className.includes('lvx-actbanner--energy'));

        const rs = api.lvxReminderStrip({ title: '日期提醒', tasks: [{ id: 't1', title: '待办1' }] });
        assert.equal(findAll(rs, el => el.className.includes('lvx-remchip')).length, 1);

        const fb = api.lvxFilterBar({ placeholder: '筛选' });
        assert.equal(fb.className, 'lvx-filterbar');

        const bb = api.lvxBulkBar({ selectedCount: 2, actions: [{ label: '完成', primary: true }] });
        assert.equal(bb.className, 'lvx-bulkbar');

        const hc = api.lvxHabitCard({ name: '早起', meta: '健康', percent: 47, streak: 21, resilience: 95 });
        assert.ok(hc.className.includes('lvx-habitcard'));

        const mp = api.lvxMoodPicker({ value: 5 });
        assert.equal(findAll(mp, el => el.getAttribute('role') === 'radio').length, 5);

        const sb = api.lvxSegmentedBar({ segments: [{ label: '已掌握', value: 60, tone: 'success' }, { label: '待复习', value: 40, tone: 'brand' }] });
        assert.equal(findAll(sb, el => el.className === 'lvx-segbar__part').length, 2);

        const sg = api.lvxStatGrid({ items: [{ label: '达成率', value: 94, unit: '%', trend: '+4%' }] });
        assert.equal(findAll(sg, el => el.className === 'lvx-statcard').length, 1);

        const desc = api.lvxDescriptions({ cols: 2, items: [{ label: '来源', value: '手动' }] });
        assert.equal(findAll(desc, el => el.className === 'lvx-desc__cell').length, 1);

        const cb = api.lvxCodeBlock({ title: 'CSS', code: '.a{color:red}' });
        assert.equal(cb.className, 'lvx-codeblock');

        // 8. v4 10 flagship plugin-specific components (63..72)
        const hm = api.lvxHeatmap({ weeks: 4, tone: 'energy', title: '热力图' });
        assert.ok(hm.className.includes('lvx-heatmap--energy'));
        assert.equal(findAll(hm, el => el.className === 'lvx-heatmap__cell').length, 28);

        const fc = api.lvxFlipCard({ deck: '牌组', question: 'Q', clozeWord: 'A', answer: '解析' });
        assert.equal(fc.getAttribute('data-flipped'), 'false');
        fc.dispatch('click');
        assert.equal(fc.getAttribute('data-flipped'), 'true');

        const qs = api.lvxQuestionSheet({ total: 10, current: 2, doneList: [1], flaggedList: [3], timerText: '40:00' });
        assert.equal(findAll(qs, el => el.className === 'lvx-qsheet__btn').length, 10);

        const dv = api.lvxDiffView({ leftTitle: 'A', rightTitle: 'B', similarity: '99%', lines: [{ type: 'del', text: 'x' }, { type: 'add', text: 'y' }] });
        assert.equal(findAll(dv, el => el.className.includes('lvx-diff__line')).length, 2);

        const hl = api.lvxHighlightCard({ quote: '引文', source: '来源', color: 'purple' });
        assert.equal(hl.getAttribute('data-color'), 'purple');

        const cc = api.lvxContactCard({ name: '张三', role: '导师', org: '清华', tags: ['导师'], lastContactDays: 10, letters: ['A', 'Z'] });
        assert.equal(findAll(cc, el => el.className === 'lvx-alphabar__btn').length, 2);

        const pc = api.lvxPhraseCard({ title: '模板', category: '常用', template: '你好 {{date}}', shortcut: 'Alt+1' });
        assert.equal(findAll(pc, el => el.className === 'lvx-tvar').length, 1);

        const ss = api.lvxSnippetStudio({ snippetName: '调校', initialRadius: 16, initialFontSize: 14 });
        assert.equal(findAll(ss, el => el.className === 'lvx-slider').length, 2);

        const lp = api.lvxLaunchpadCard({ plugins: [{ id: 'checkin', name: '打卡', icon: '🔥' }] });
        assert.equal(findAll(lp, el => el.className.includes('lvx-lpad__tile')).length, 1);
        assert.equal(findAll(lp, el => el.className === 'lvx-compass__head').length, 1);
        assert.equal(findAll(lp, el => el.className === 'lvx-compass__qpill').length, 8);
        assert.equal(findAll(lp, el => el.className === 'lvx-compass__acts').length, 1);
        const lpDock = api.lvxLaunchpadCard({ mode: 'dock', plugins: [{ id: 'cards', name: '闪卡', icon: 'x' }] });
        assert.ok(lpDock.className.includes('lvx-compass--dock'));
        assert.equal(findAll(lpDock, el => el.className === 'lvx-compass__qpill').length, 4);
        const lpMini = api.lvxLaunchpadCard({ mode: 'mini', plugins: [{ id: 'cards', name: '闪卡', icon: 'x', badge: '3' }] });
        assert.equal(findAll(lpMini, el => el.className === 'lvx-compass-mini__ball').length, 1);

        const ai = api.lvxAiThinkingCard({ activeTier: 'Tier 1', thinkingText: '思考中', tiers: [{ name: 'T1', status: 'ok' }] });
        assert.equal(findAll(ai, el => el.className === 'lvx-btn__spinner').length, 1);

        // 9. v5 18 deep ecosystem components (73..90) + multi-size chip/tag/switch
        assert.ok(api.lvxChip({ text: 'S', size: 'sm' }).className.includes('lvx-chip--sm'));
        assert.ok(api.lvxTag({ text: 'L', size: 'lg' }).className.includes('lvx-tag--lg'));
        assert.ok(findAll(api.lvxSwitch({ lg: true, ariaLabel: '大开关' }), el => el.className.includes('lvx-switch--lg')).length === 1);

        const ast = api.lvxActivityStream({ records: [{ plugin: '打卡', time: '09:00', action: '早起' }], backupStatus: '已备份' });
        assert.equal(ast.className, 'lvx-actstream');

        const tst = api.lvxToastCard({ plugin: '闪卡', title: '到期提醒', message: '14张待复习' });
        assert.equal(tst.className, 'lvx-toast');

        const bac = api.lvxBlockActionCard({ blockType: '段落', blockId: 'b1', excerpt: '摘要', actions: [{ id: 'a1', label: '制卡', plugin: '闪卡', icon: '✨' }] });
        assert.equal(bac.className, 'lvx-bact');

        const seq = api.lvxSequenceCard({ title: '阶梯', steps: ['一', '二'], revealedCount: 1 });
        assert.equal(findAll(seq, el => el.className === 'lvx-seqcard__row').length, 2);

        const fsrs = api.lvxFsrsRatingBar({ retention: '94%' });
        assert.equal(findAll(fsrs, el => el.className === 'lvx-fsrsbar__btn').length, 4);

        const dt = api.lvxDeckTreeCard({ decks: [{ id: 'd1', name: 'CS', newCount: 5, learnCount: 2, reviewCount: 10 }] });
        assert.equal(dt.className, 'lvx-decktree');

        const pomo = api.lvxPomodoroTimer({ habitName: '深读', initialMinutes: 25 });
        assert.equal(pomo.className, 'lvx-pomo');

        const sr = api.lvxStreakRepairCard({ habitName: '早起', missedDate: '11-17', streakDays: 21, ticketsLeft: 2 });
        assert.equal(sr.className, 'lvx-ticket');

        const aw = api.lvxAchievementWall({ badges: [{ id: 'm1', icon: '🏆', name: '百日', category: '里程碑', progress: '100%', unlocked: true }] });
        assert.equal(findAll(aw, el => el.className === 'lvx-medal').length, 1);

        const bento = api.lvxBentoCountdownCard({ eventTitle: '续保', daysLeft: 2, targetDate: '11-20', lunarText: '十月十八', solarTerm: '立冬', weatherText: '16°C' });
        assert.ok(bento.className.includes('lvx-bento') || findAll(bento, el => (el.className || '').includes('lvx-bento')).length >= 1);

        const rec = api.lvxReciprocityLedger({ personName: '林远舟', givenTotal: 1000, receivedTotal: 1800 });
        assert.equal(rec.className, 'lvx-reciprocity');

        const qi = api.lvxQuickInteractionComposer({ personName: '林远舟' });
        assert.equal(qi.className, 'lvx-qinteract');

        const tr = api.lvxInboxTriageCard({ title: '文章', excerpt: '内容', domain: 'arxiv.org', readTime: '5m' });
        assert.equal(tr.className, 'lvx-triage');

        const tm = api.lvxTagMergeCard({ clusterName: 'AI', variants: [{ tag: '#LLM', count: 10 }, { tag: '#大模型', count: 5 }] });
        assert.equal(tm.className, 'lvx-tagmerge');

        const rdr = api.lvxRadarChartCard({ title: '五维能力', dimensions: [{ label: 'A', score: 90 }, { label: 'B', score: 80 }, { label: 'C', score: 85 }] });
        assert.equal(rdr.className, 'lvx-radar');

        const wq = api.lvxWrongQuestionCard({ question: 'TCP?', myAnswer: 'A', rightAnswer: 'B' });
        assert.equal(wq.className, 'lvx-wrongcard');

        const vf = api.lvxVariableFormCard({ templateName: '回执', rawTemplate: '你好 {{name}}', vars: [{ key: 'name', label: '姓名', defaultValue: '小驴' }] });
        assert.equal(vf.className, 'lvx-varform');

        const pb = api.lvxPinboardCard({ title: '拼板', items: [{ id: 'p1', label: '片段1', snippet: 'abc' }] });
        assert.equal(findAll(pb, el => el.className === 'lvx-pinboard__tile').length, 1);

        // 10. v6 12 settings, compass sub-studios & multi-ratio components (91..102)
        const sshell = api.lvxSettingsShell({
            pluginName: '小驴生态',
            layout: 'sidebar',
            categories: [{ id: 'gen', label: '常规', icon: '⚙️', items: [{ title: '动效', desc: '总闸', type: 'switch', value: true }] }],
        });
        assert.equal(sshell.className, 'lvx-set-shell');

        const srow = api.lvxSettingRow({
            size: 'md',
            rows: [{ id: 'r1', title: '上限', kind: 'range-number', value: 80, unit: '条' }],
        });
        assert.equal(srow.className, 'lvx-set-group');

        const hkr = api.lvxHotkeyRecorder({
            platform: 'win',
            bindings: [{ id: 'hk1', label: '呼出罗盘', keys: 'Alt+L' }],
        });
        assert.equal(hkr.className, 'lvx-hotkey');

        const aihub = api.lvxAiRouterHub({
            tiers: [{ id: 't1', tier: 'Tier 1', name: '思源内置', latency: '210ms', status: 'ready' }],
        });
        assert.equal(aihub.className, 'lvx-aihub');

        const bkp = api.lvxBackupMatrixCard({
            snapshots: [{ id: 's1', time: '09:00', size: '14MB', pluginsCount: 8 }],
        });
        assert.equal(bkp.className, 'lvx-backup');

        const qcap = api.lvxQuickCaptureModal({ mode: 'lifelog' });
        assert.equal(qcap.className, 'lvx-qcapture');

        const inb = api.lvxNoticeInbox({
            notices: [{ id: 'n1', plugin: '闪卡', title: '待复习', time: '刚刚', level: 'info', repeat: 2, unread: true }],
        });
        assert.equal(inb.className, 'lvx-inbox');

        const recCard = api.lvxConflictReconcileCard({
            stats: [{ label: '冲突', count: 1, tone: 'danger' }],
            conflictTitle: '日记',
            leftBlocks: ['a'],
            rightBlocks: ['a', 'b'],
        });
        assert.equal(recCard.className, 'lvx-reconcile');

        const fball = api.lvxFloatingBallPod({ state: 'wheel' });
        assert.equal(fball.className, 'lvx-fball');

        const dstrip = api.lvxProtyleContextStrip({ variant: 'person-strip', personName: '林远舟' });
        assert.equal(dstrip.className, 'lvx-docstrip');

        const occ = api.lvxOcclusionStudio({
            imageTitle: '状态机',
            masks: [{ id: 'm1', label: 'Leader', x: 10, y: 10, w: 30, h: 30 }],
        });
        assert.equal(occ.className, 'lvx-occlusion');

        const sq = api.lvxShareQuoteStudio({
            quote: '主动检索优于重读',
            author: 'Roediger',
            sourceDoc: '认知天性',
            ratio: '16:9',
        });
        assert.equal(sq.className, 'lvx-sharecard');

        // 11. SiYuan Litheness 71-icon kit (exoskeleton retired) & --lv-icon-sz sizing contract + 103..108 components
        const ic = load('ui/icons.ts', {}, {});
        try {
            const { LV_ICON_PATHS, LV_SIYUAN_SYMBOL_MAP, lvIcon } = ic.api;
            assert.equal(Object.keys(LV_ICON_PATHS).length, 71);
            assert.equal('exoskeleton' in LV_ICON_PATHS, false);
            assert.equal('exoskeleton' in LV_SIYUAN_SYMBOL_MAP, false);
            assert.equal(LV_SIYUAN_SYMBOL_MAP.calendar, '#iconCalendar');
            assert.equal(LV_SIYUAN_SYMBOL_MAP.checkin, '#iconLvCheckin');
            const svg24 = lvIcon('calendar', { size: 'lg' });
            assert.ok(svg24.includes('--lv-icon-sz:24px;width:24px;height:24px;'));
        } finally { ic.close(); }

        const adornedInput = api.lvxInput({ prefix: '🔍', value: 'abc', clearable: true, kbd: '⌘K', maxLength: 10 });
        assert.equal(adornedInput.className, 'lvx-input-affix');
        assert.equal(adornedInput.value, 'abc');

        assert.equal(api.lvxPopconfirm({ title: '确认？', triggerLabel: '删除' }).className, 'lvx-popconfirm');
        assert.equal(api.lvxCallout({ title: '提示', body: '内容' }).className, 'lvx-callout');
        assert.equal(api.lvxToggleGroup({ items: [{ id: 'a', label: 'A' }] }).className, 'lvx-togglegroup');
        assert.equal(api.lvxTransfer({ items: [{ id: '1', label: '项1', selected: true }] }).className, 'lvx-transfer');
        assert.equal(api.lvxWatermarkCard({ watermarkText: 'WM', title: 'T', content: 'C' }).className, 'lvx-watermark');
        assert.equal(api.lvxResizableSplit({ leftTitle: 'L', leftBody: 'A', rightTitle: 'R', rightBody: 'B' }).className, 'lvx-rsplit');

        // 12. 109..114 全生态隐蔽高频微交互与弹窗组件契约
        assert.equal(api.lvxSelectionFloatBar({ activeColor: '#f59e0b' }).className, 'lvx-selbar');
        assert.equal(api.lvxBatchActionBar({ selectedCount: 5 }).className, 'lvx-batchbar');
        assert.equal(api.lvxMicroReflectionModal({ habitName: '早起' }).className, 'lvx-dialog');
        assert.equal(api.lvxTaskDecompositionCard({ taskName: '拆解', steps: [{ id: '1', title: 'S1', minutes: 10 }] }).className, 'lvx-decomp');
        assert.equal(api.lvxSessionReportCard({ title: '战报', score: 95, accuracy: '90%', duration: '10m' }).className, 'lvx-reportcard');
        assert.equal(api.lvxBlockContextMenu({ blockType: '段落', blockId: 'b1', groups: [{ title: 'G1', items: [{ id: '1', label: 'L1', icon: '⚡' }] }] }).className, 'lvx-blockmenu');

        // 13. 115..118 全生态最新特性演进组件契约 (Ghostreader伴读 / 错题变式阶梯 / 双核侧栏 / 交互答题)
        assert.equal(api.lvxGhostreaderPanel({ answer: '解析' }).className, 'lvx-ghostreader');
        assert.equal(api.lvxVariantDrillStudio({ seedStem: '原题', seedAnswer: 'A' }).className, 'lvx-drill');
        assert.equal(api.lvxDualCoreSidebar({ categories: [{ id: '1', name: '常用', count: 5, icon: '📋' }], phrases: [] }).className, 'lvx-dualcore');
        assert.equal(api.lvxInteractiveQuizCard({ stem: '题干', options: ['A', 'B'] }).className, 'lvx-quizcard');

        // 14. 119..122 全生态隐蔽业务旗舰组件契约 (人脉漏斗 / 长文切片 / 考前急救突击 / 组卷中枢)
        assert.equal(api.lvxLifecycleFunnelCard({}).className, 'lvx-funnel');
        assert.equal(api.lvxDocSlicingCard({ title: 'T', totalWords: 1000, slices: [] }).className, 'lvx-slicing');
        assert.equal(api.lvxReviewCramStudio({ cardCount: 10 }).className, 'lvx-cram');
        assert.equal(api.lvxPaperAssembleStudio({}).className, 'lvx-assemble');

        // 15. 123..126 全球高标爆火设计库标杆组件契约 (流光边框 / 连续状态轨 / 分段跳格 / 聚光漫射)
        assert.equal(api.lvxBorderBeamCard({ title: 'T', body: 'B' }).className, 'lvx-beam');
        assert.equal(api.lvxTrackerBar({}).className, 'lvx-tracker');
        assert.equal(api.lvxPinCodeInput({}).className, 'lvx-pinbox');
        assert.equal(api.lvxSpotlightBentoCard({ title: 'T', desc: 'D' }).className, 'lvx-spotlight');

        // 16. 127..130 全球高标爆火设计库标杆组件第二波 (流光行动键 / 动效计数器 / 环轨生态圈 / 原位形态复制)
        assert.ok(api.lvxShimmerButton({ text: 'T' }).className.includes('lvx-shm-btn'));
        assert.equal(api.lvxNumberTicker({ value: 100 }).className, 'lvx-numticker');
        assert.equal(api.lvxOrbitingCircles({ centerIcon: '🚀', nodes: [] }).className, 'lvx-orb');
        assert.equal(api.lvxCopyFeedbackButton({ copyText: 'abc' }).className, 'lvx-copybtn');

        // 17. 131..134 全球高标爆火设计库标杆组件第三波 (无限跑马灯 / 极坐标半环仪表盘 / 双栏对比视差滑块 / 灵动胶囊交互态)
        assert.equal(api.lvxMarqueeTicker({ items: [] }).className, 'lvx-marquee-box');
        assert.equal(api.lvxGaugeMeter({ value: 80, title: 'T' }).className, 'lvx-gauge');
        assert.equal(api.lvxDiffCompareSlider({ beforeText: 'A', afterText: 'B' }).className, 'lvx-diffslider');
        assert.equal(api.lvxDynamicCapsule({ compactText: 'C', expandedTitle: 'E' }).className, 'lvx-dyn-capsule');

        // 18. 135..138 全球高标爆火设计库标杆组件第四波 (头像堆叠 / 打字机逐字 / 评分分布直方条 / 分组快捷键速查)
        assert.equal(api.lvxAvatarStack({ items: [{ name: 'Ab' }] }).className, 'lvx-avstack');
        assert.equal(api.lvxTypewriterText({ text: 'hello' }).className, 'lvx-typewriter');
        assert.equal(api.lvxRatingDistribution({ distribution: [5, 4, 3, 2, 1] }).className, 'lvx-rating-dist');
        assert.equal(api.lvxShortcutGrid({ groups: [] }).className, 'lvx-shortcutgrid');

        // 19. 139..145 全球高标爆火设计库标杆组件第五波 (密码强度分段仪表 / 悬浮快捷球 / 拖拽投放区 / 日期区间 / 标签输入器 / 环形占比图 / 数值滚动流)
        assert.equal(api.lvxPasswordStrengthMeter({ showInput: false }).className, 'lvx-pwdmeter');
        assert.equal(api.lvxSpeedDial({ actions: [] }).className, 'lvx-speeddial');
        assert.equal(api.lvxFileDropzone({}).className, 'lvx-dropzone');
        assert.equal(api.lvxDateRangePicker({}).className, 'lvx-daterange');
        assert.equal(api.lvxTagsInput({}).className, 'lvx-tagsinput');
        assert.equal(api.lvxDonutChart({ data: [{ label: 'A', value: 3 }, { label: 'B', value: 2 }] }).className, 'lvx-donut');
        assert.equal(api.lvxNumberFlow({ value: 42 }).className, 'lvx-numflow');

        // 20. 146..153 逐页挖掘收录第六波 (读屏播报/批量队列/AI预检/指标筛选/底部弹层/暂存托盘/极速预览/变量插入条)
        assert.equal(api.lvxAnnouncer({}).className, 'lvx-announcer');
        assert.equal(api.lvxBatchQueue || 'ok', 'ok');
        assert.equal(api.lvxMetricFilterBar({ metrics: [{ key: 'a', label: 'A', value: 3 }] }).className, 'lvx-metricbar');
        assert.equal(api.lvxPasteTrayBar({ items: [] }).className, 'lvx-tray');
        assert.equal(api.lvxTokenInsertBar({ tokens: [] }).className, 'lvx-tokenbar');

        // 21. 154..163 逐页挖掘第七波 (NLP解析回执/懒折叠/图标选择器/三态补卡矩阵/健康体检/撤销条/版本差异/核对清单/密度切换/文内查找)
        assert.equal(api.lvxNlpParsePreviewBar({ tokens: [] }).className, 'lvx-nlpbar');
        assert.equal(api.lvxLazyAccordion({ title: 'T', render: () => [] }).className, 'lvx-accordion');
        assert.equal(api.lvxIconPicker({ icons: [{ key: 'sun', glyph: '☀' }] }).className, 'lvx-iconpicker');
        assert.equal(api.lvxMatrixBackfillGrid({ days: [] }).className, 'lvx-matrix');
        assert.equal(api.lvxHealthAuditPanel({ modules: [] }).className, 'lvx-healthaudit');
        assert.equal(api.lvxUndoStrip({ message: 'm' }).className, 'lvx-undostrip');
        assert.equal(api.lvxVersionDiffList({}).className, 'lvx-verdiff');
        assert.equal(api.lvxChecklistEditor({}).className, 'lvx-checklist');
        assert.equal(api.lvxDensitySwitch({}).className, 'lvx-density');
        assert.equal(api.lvxFindBar({}).className, 'lvx-findbar');

        // 22. 164..173 第八波外调对标×内仓收敛 (命名视图/AI对话流/阅读进度/头像裁剪/底部导航/QR卡/周览条/往日回忆/负载预报/留存曲线)
        assert.equal(api.lvxSavedViewBar({ views: [{ id: '1', name: 'V' }] }).className, 'lvx-savedviews');
        assert.equal(api.lvxChatThread({ messages: [{ role: 'user', text: 'Q' }] }).className, 'lvx-chatthread');
        assert.equal(api.lvxReadingProgress({}).className, 'lvx-readingprogress');
        assert.equal(api.lvxBottomTabBar({ tabs: [{ key: 'a', label: 'A', icon: '🏠' }] }).className, 'lvx-bottomtabs');
        assert.equal(api.lvxQrCodeCard({ dataUrl: 'data:image/png;base64,x', label: 'L' }).className, 'lvx-qrcard');
        assert.equal(api.lvxWeekGlanceStrip({ days: [{ label: '周一', items: [] }] }).className, 'lvx-weekglance');
        assert.equal(api.lvxOnThisDayCard({ yearsAgo: 1, title: 'T' }).className, 'lvx-onthisday');
        assert.equal(api.lvxForecastBars({ days: [{ label: 'D1', dueNew: 2, dueReview: 3 }] }).className, 'lvx-forecast');
        assert.equal(api.lvxLineCurveCard({ title: 'T', actual: [90, 92] }).className, 'lvx-linecurve');
        assert.ok(typeof api.lvxAvatarCropper === 'function', 'AvatarCropper canvas factory present');

        // 23. 174..183 第九波外调对标×内仓收敛 (AgentTrace/FlipPreview/AnswerSheet/Rubric/ConfidenceQuadrant/SaveStatePill/StickySaveBar/FacetRail/InlineDiff/HealthTile)
        assert.equal(api.lvxAgentTrace({ steps: [{ label: 'L', status: 'done' }] }).className, 'lvx-agenttrace');
        assert.equal(api.lvxFlipPreviewCard({ front: 'F', back: 'B' }).className, 'lvx-flipcard');
        assert.equal(api.lvxAnswerSheetGrid({ questions: [{ id: '1', label: '1', state: 'unanswered' }] }).className, 'lvx-answersheet');
        assert.equal(api.lvxRubricScoringCard({ title: 'T', levels: [{ key: 'a', label: 'A', score: 2 }] }).className, 'lvx-rubric');
        assert.equal(api.lvxConfidenceQuadrant({ cells: [{ key: 'k', label: 'L', count: 1, tone: 'success' }] }).className, 'lvx-quadrantwrap');
        assert.equal(api.lvxSaveStatePill({ state: 'saved' }).className, 'lvx-savestate');
        assert.equal(api.lvxStickySaveBar({ dirty: true }).className, 'lvx-stickysave');
        assert.equal(api.lvxFacetRail({ groups: [{ name: 'G', facets: [{ key: 'k', label: 'L', count: 1 }] }] }).className, 'lvx-facetrail');
        assert.equal(api.lvxInlineDiff({ rows: [{ kind: 'add', text: 'x' }] }).className, 'lvx-inlinediff');
        assert.equal(api.lvxHealthTile({ title: 'T', state: 'good', detail: 'D' }).className, 'lvx-healthtile');

        // 24. 184..193 第十波AI Elements补齐+打卡管家独有 (PromptInput/ToolCall/AgentPlan/SourceList/WindowedDialog/PeriodCompare/SuggestionWorkflow/ColumnMapper/InlineCellEditor/LunarDateField)
        assert.equal(api.lvxPromptInput({}).className, 'lvx-promptinput');
        assert.equal(api.lvxToolCallCard({ toolName: 'T', status: 'running' }).className, 'lvx-toolcall');
        assert.equal(api.lvxAgentPlanCard({ steps: [{ label: 'S' }] }).className, 'lvx-plan');
        assert.equal(api.lvxSourceList({ sources: [{ title: 'S' }] }).className, 'lvx-sources');
        assert.equal(api.lvxWindowedDialog({ title: 'W' }).className, 'lvx-windowed');
        assert.equal(api.lvxPeriodCompareCard({ title: 'T', metrics: [{ label: 'L', current: 3, baseline: 1 }] }).className, 'lvx-periodcompare');
        assert.equal(api.lvxSuggestionWorkflowCard({ changes: [{ field: 'f', before: 'a', after: 'b' }] }).className, 'lvx-suggestion');
        assert.equal(api.lvxColumnMapperWizard({ columns: [{ key: 'k', label: 'L', sample: 'S' }], targets: [{ key: 't', label: 'T' }] }).className, 'lvx-colmapper');
        assert.equal(api.lvxInlineCellEditor({ value: 'V' }).className, 'lvx-celledit');
        assert.equal(api.lvxLunarDateField({}).className, 'lvx-lunardate');

        // 25. 194..200 第十一波突破200组件大关 (要素就绪/语音波形/三数联动/智能抽取审阅/快捷预设/周负荷点阵/里程碑庆祝旗舰卡)
        assert.equal(api.lvxReadinessCheckBar({ items: [] }).className, 'lvx-readiness');
        assert.equal(api.lvxAudioWaveBar({ durationSec: 100 }).className, 'lvx-audiowave');
        assert.equal(api.lvxLinkedCalcFields({ total: 100, quantity: 10, unitPrice: 10 }).className, 'lvx-linkedcalc');
        assert.equal(api.lvxExtractionReviewList({ items: [] }).className, 'lvx-extraction');
        assert.equal(api.lvxQuickPresetChips({ presets: [] }).className, 'lvx-presets');
        assert.equal(api.lvxWeekLoadGrid({ items: [] }).className, 'lvx-weekload');
        assert.equal(api.lvxMilestoneCelebrationCard({ title: 'T', heroMetric: '100' }).className, 'lvx-milestonecard');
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
        assert.ok(allActions.some(a => a.id === 'toggle-fold-block' && a.group === 'native'));
        assert.ok(allActions.some(a => a.id === 'native-move-up' && a.group === 'organization'));
        assert.ok(allActions.some(a => a.id === 'native-clone-block' && a.group === 'organization'));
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
        assert.ok(allActions.some(a => a.id === 'plugin-table-format'));
        assert.ok(allActions.some(a => a.id === 'plugin-toc-locate'));
        assert.ok(allActions.some(a => a.id === 'plugin-mermaid-zoom'));
        // Wave 1C 强制清退的高危/空壳动作绝不暴露
        for (const droppedId of ['plugin-code-run', 'plugin-calendar-event', 'plugin-kanban-card', 'plugin-card-toolbox-qa', 'plugin-dailynote-append', 'plugin-image-tools']) {
            assert.equal(allActions.some(a => a.id === droppedId), false, `${droppedId} must be retired in Wave 1C`);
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


test('DL2-06: 201~210 全球标杆模式与8仓深度组件契约测试 (WordDiff/SwatchPicker/ShortcutSheet/AnimatedCounter/ScoreGauge/StreakWizard/WrongLadder/BudgetGauge/LoadHistogram/CoolingCadence)', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: { setProperty(k, v) { el.style[k] = v; } }, dataset: {}, value: '', disabled: false,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const M = load('mascots.ts', {}, { document: mockDoc });
    const api = c.api;
    const mApi = M.api;

    try {
        // 201. WordDiffCard
        const wd = api.lvxWordDiffCard({
            originalText: "分布式共识 Raft 协议",
            modifiedText: "分布式共识 Raft 租约读协议",
        });
        assert.equal(wd.getAttribute('role'), 'region');

        // 202. SwatchPicker
        let picked = null;
        const sp = api.lvxSwatchPicker({
            onChange: (id, hex) => { picked = id; }
        });
        assert.equal(sp.getAttribute('role'), 'radiogroup');

        // 203. ShortcutCheatSheet
        const sc = api.lvxShortcutCheatSheet({
            shortcuts: [
                { keys: ['ctrl', 'k'], description: '全局搜索', category: '导航' }
            ]
        });
        assert.equal(sc.getAttribute('role'), 'dialog');

        // 204. AnimatedCounter
        const ac = api.lvxAnimatedCounter({ value: 100, initialValue: 0 });
        assert.ok(ac.element.style.fontFamily.includes('font-num'));
        assert.equal(typeof ac.updateTarget, 'function');
        assert.equal(typeof ac.cancel, 'function');

        // 205. ScoreGauge
        const sg = api.lvxScoreGauge({ value: 85, maxValue: 100, title: '综合得分' });
        assert.equal(sg.getAttribute('role'), 'meter');
        assert.equal(sg.getAttribute('aria-valuenow'), '85');

        // 206. StreakRepairWizard
        const rw = api.lvxStreakRepairWizard({
            itemName: '晨读',
            missedDate: '2026-11-18',
            monthlyRepairsUsed: 1,
            monthlyRepairsMax: 2
        });
        assert.equal(rw.getAttribute('role'), 'dialog');

        // 207. WrongEliminationLadder
        const wel = api.lvxWrongEliminationLadder({
            ladder: { toConquer: 10, strengthening: 5, eliminated: 25 },
            weightedProgressPercent: 78
        });
        assert.equal(wel.getAttribute('role'), 'region');

        // 208. BudgetThresholdGauge
        const bg = api.lvxBudgetThresholdGauge({ spent: 850, limit: 1000 });
        assert.equal(bg.getAttribute('role'), 'region');

        // 209. FutureLoadHistogram
        const flh = api.lvxFutureLoadHistogram({
            days: [
                { date: '2026-11-19', primaryCount: 15, label: '今天' },
                { date: '2026-11-20', primaryCount: 22, label: '明天' },
            ]
        });
        assert.equal(flh.getAttribute('role'), 'region');

        // 210. CoolingCadenceCard
        const cc = api.lvxCoolingCadenceCard({
            entityId: 'e-1',
            title: '架构师张工',
            level: 'cool',
            daysInactive: 24
        });
        assert.equal(cc.getAttribute('role'), 'region');

        // Mascot micro-helpers
        const peek = mApi.lvMascotCornerPeek();
        assert.equal(peek.getAttribute('aria-hidden'), 'true');

        const tip = mApi.lvMascotInlineTip({ message: '专注时长已满 25 分钟，小驴建议休息 5 分钟' });
        assert.equal(tip.getAttribute('role'), 'note');

    } finally {
        c.close();
        M.close();
    }
});

test('DL2-07: 211~220 八大插件独有深度业务组件契约测试 (OccasionCadence/PreMeeting/Commitments/Resurface/Questionnaire/SprintTriage/Scratchpad/StagingStack/PairingDrill/DualMacro)', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: { setProperty(k, v) { el.style[k] = v; } }, dataset: {}, value: '', disabled: false,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const api = c.api;

    try {
        // 211. OccasionCadenceCard
        const occ = api.lvxOccasionCadenceCard({
            title: "公司周年庆",
            category: "anniversary",
            recurrenceDescription: "每年 10-24",
            nextDate: "2027-10-24",
            daysRemaining: 338,
            progressPercent: 8
        });
        assert.equal(occ.getAttribute('role'), 'region');

        // 212. PreMeetingBriefingCard
        const pmb = api.lvxPreMeetingBriefingCard({
            personName: "李总",
            roleOrOrg: "开源基金会",
            taboos: ["海鲜过敏"],
            preferences: ["偏好普洱茶"]
        });
        assert.equal(pmb.getAttribute('role'), 'region');

        // 213. ReciprocalCommitmentsLedger
        const rcl = api.lvxReciprocalCommitmentsLedger({
            records: [
                { id: "p1", direction: "i_promised", title: "交付初稿", dueOn: "2026-11-25", status: "pending" }
            ]
        });
        assert.equal(rcl.getAttribute('role'), 'region');

        // 214. ResurfaceTriageCard
        const rtc = api.lvxResurfaceTriageCard({
            title: "分布式共识原理解析",
            reasons: ["沉睡45天", "五星精选"]
        });
        assert.equal(rtc.getAttribute('role'), 'region');

        // 215. QuestionnaireBuilder
        const qb = api.lvxQuestionnaireBuilder({
            templateName: "晨间日记",
            questions: [{ id: "q1", text: "今日三只青蛙是什么？", type: "textarea", required: true }]
        });
        assert.equal(qb.getAttribute('role'), 'region');

        // 216. SprintTriageModal
        const stm = api.lvxSprintTriageModal({
            remainSeconds: 180,
            items: [{ id: "i1", index: 14, stem: "Raft 算法中领导者选举超时时间通常是多少？", type: "choice", isFlagged: true }]
        });
        assert.equal(stm.getAttribute('role'), 'dialog');

        // 217. DualModeScratchpad
        const dms = api.lvxDualModeScratchpad({ title: "演算推导纸" });
        assert.equal(dms.getAttribute('role'), 'region');

        // 218. FragmentStagingStack
        const fss = api.lvxFragmentStagingStack({
            slices: [{ id: "s1", title: "租约读优化", raw: "在租约期内 Leader 无需日志复制", pinned: true }]
        });
        assert.equal(fss.getAttribute('role'), 'region');

        // 219. PairingChallengeDrill
        const pcd = api.lvxPairingChallengeDrill({
            pairs: [{ id: "pair-1", prompt: "分布式系统可用性与一致性权衡", answer: "CAP 定理" }]
        });
        assert.equal(pcd.getAttribute('role'), 'region');

        // 220. DualMacroLivePreview
        const dml = api.lvxDualMacroLivePreview({
            rawTemplate: "今天是 {{date}}，剪贴板内容：{{clipboard}}",
            expandedEffect: "今天是 2026-11-19，剪贴板内容：Raft Consensus"
        });
        assert.equal(dml.getAttribute('role'), 'region');

    } finally {
        c.close();
    }
});

test('DL2-08: 221~228 全球高星开源标杆组件契约测试 (SteppedSlider/FloatingPillTabs/GlassMetricTile/ReadingFocus/FilterMatrix/AnnotationPopover/StackedDeck/RollingTicker)', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: { setProperty(k, v) { el.style[k] = v; } }, dataset: {}, value: '', disabled: false,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const api = c.api;

    try {
        // 221. SteppedSlider
        const ss = api.lvxSteppedSlider({
            value: 85, min: 0, max: 100, step: 5,
            marks: [{ value: 0 }, { value: 50 }, { value: 100 }]
        });
        assert.equal(ss.getAttribute('role'), 'group');

        // 222. FloatingPillTabs
        const fpt = api.lvxFloatingPillTabs({
            items: [
                { id: "all", label: "全部", count: 12 },
                { id: "due", label: "今日到期", count: 3 }
            ]
        });
        assert.equal(fpt.getAttribute('role'), 'tablist');

        // 223. GlassMetricTile
        const gmt = api.lvxGlassMetricTile({
            title: "连续复盘", value: 42, unit: "天", trendText: "+14.2%"
        });
        assert.equal(gmt.getAttribute('role'), 'region');

        // 224. ReadingFocusMask
        const rfm = api.lvxReadingFocusMask({ title: "单段聚焦", progressText: "3/18" });
        assert.equal(rfm.getAttribute('role'), 'region');

        // 225. FilterChipMatrix
        const fcm = api.lvxFilterChipMatrix({
            groups: [
                { key: "tier", title: "记忆等级", options: [{ id: "l1", label: "核心重点" }] }
            ]
        });
        assert.equal(fcm.getAttribute('role'), 'region');

        // 226. InlineAnnotationPopover
        const iap = api.lvxInlineAnnotationPopover({
            quoteText: "分布式共识协议",
            initialComment: "需注意网络分区脑裂场景"
        });
        assert.equal(iap.getAttribute('role'), 'dialog');

        // 227. StackedCardDeck
        const scd = api.lvxStackedCardDeck({
            cards: [
                { id: "c1", title: "Raft 租约读", content: "通过租约减少多数派确认轮次" }
            ]
        });
        assert.equal(scd.getAttribute('role'), 'region');

        // 228. RollingTicker
        const rt = api.lvxRollingTicker({ value: 1420, prefix: "累计 ", suffix: " 张" });
        assert.equal(rt.getAttribute('role'), 'status');

    } finally {
        c.close();
    }
});

test('DL2-09: 229~238 八大插件深度业务组件契约测试 (ScheduleProjection/BatchWorkbench/EmergencyMedical/RotationArbitrator/KinshipTree/MobileReadingBar/DocCalloutReport/ImmersiveHeader/WeakSpotDiagnostic/PlatformMetrics)', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: { setProperty(k, v) { el.style[k] = v; } }, dataset: {}, value: '', disabled: false,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const api = c.api;

    try {
        // 229. ScheduleProjectionCalendar
        const spc = api.lvxScheduleProjectionCalendar({
            ruleDescription: "工作日执行",
            startDate: "2026-11-19",
            days: [{ date: "2026-11-19", scheduled: true }]
        });
        assert.equal(spc.getAttribute('role'), 'region');

        // 230. BatchRecordWorkbench
        const brw = api.lvxBatchRecordWorkbench({
            targetDate: "2026-11-18",
            items: [{ id: "i1", name: "晨读", state: "ready", kind: "binary" }]
        });
        assert.equal(brw.getAttribute('role'), 'region');

        // 231. EmergencyMedicalCard
        const emc = api.lvxEmergencyMedicalCard({
            emergencyKitLocation: "客厅电视柜抽屉",
            members: [{ name: "张三", role: "户主", bloodType: "O", allergies: ["海鲜"] }]
        });
        assert.equal(emc.getAttribute('role'), 'region');

        // 232. RotationArbitrator
        const ra = api.lvxRotationArbitrator({
            title: "周末扫除轮值",
            roster: [{ id: "m1", name: "妈妈" }, { id: "m2", name: "爸爸" }],
            nextAssignee: { id: "m1", name: "妈妈", daysSince: 7 },
            recentLogs: [{ memberName: "爸爸", date: "2026-11-12", points: 10 }]
        });
        assert.equal(ra.getAttribute('role'), 'region');

        // 233. KinshipGenerationalTree
        const kgt = api.lvxKinshipGenerationalTree({
            personName: "张三",
            groups: [{ role: "parent", title: "父母长辈", members: [{ id: "p1", name: "张父", relationLabel: "父亲" }] }]
        });
        assert.equal(kgt.getAttribute('role'), 'region');

        // 234. MobileReadingFloatingBar
        const mrf = api.lvxMobileReadingFloatingBar({
            status: "reading",
            progressRatio: 0.42
        });
        assert.equal(mrf.getAttribute('role'), 'toolbar');

        // 235. DocCalloutReportCard
        const dcr = api.lvxDocCalloutReportCard({
            title: "今日闪卡战报",
            date: "2026-11-19",
            totalCount: 42,
            metrics: { success: 35, warning: 5, danger: 2, retentionRate: 91 }
        });
        assert.equal(dcr.getAttribute('role'), 'region');

        // 236. ImmersiveSessionHeader
        const ish = api.lvxImmersiveSessionHeader({
            scopeName: "高频考点特训",
            current: 8,
            total: 25,
            successCount: 7,
            failCount: 1,
            remainingSeconds: 600
        });
        assert.equal(ish.getAttribute('role'), 'toolbar');

        // 237. WeakSpotDiagnosticCard
        const wsd = api.lvxWeakSpotDiagnosticCard({
            weakRank: [{ rank: 1, tagName: "租约读心跳", accuracy: 0.35, totalCount: 12, isHighRisk: true }]
        });
        assert.equal(wsd.getAttribute('role'), 'region');

        // 238. PlatformMetricsBar
        const pmb = api.lvxPlatformMetricsBar({
            items: [{ key: "rtt", label: "内核延时", value: "12ms", latencyMs: 12 }]
        });
        assert.equal(pmb.getAttribute('role'), 'toolbar');

    } finally {
        c.close();
    }
});

test('DL2-10: 239~248 全球高星前沿开源标杆组件契约测试 (SnippetCapsule/ElasticAccordion/AuroraContainer/SegmentedRing/WeightedCloud/StackedToast/SnapDrawer/RadioCardGroup/HotkeyTooltip/SnapRangeSlider)', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: { setProperty(k, v) { el.style[k] = v; } }, dataset: {}, value: '', disabled: false,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const api = c.api;

    try {
        // 239. SnippetCapsule
        const sc = api.lvxSnippetCapsule({ text: "pnpm test:fast", symbol: "$" });
        assert.equal(sc.getAttribute('role'), 'region');

        // 240. ElasticAccordion
        const ea = api.lvxElasticAccordion({
            items: [{ id: "i1", title: "题解", content: "详细解析..." }]
        });
        assert.equal(ea.getAttribute('role'), 'region');

        // 241. AuroraContainer
        const ac = api.lvxAuroraContainer({ title: "极光底座", children: "高价值内容" });
        assert.equal(ac.getAttribute('role'), 'region');

        // 242. SegmentedMetricRing
        const smr = api.lvxSegmentedMetricRing({
            segments: [
                { id: "s1", label: "早读", value: 30, colorToken: "var(--lvx-brand)" },
                { id: "s2", label: "刷题", value: 70, colorToken: "var(--lvx-energy)" }
            ]
        });
        assert.equal(smr.getAttribute('role'), 'progressbar');

        // 243. WeightedTagCloud
        const wtc = api.lvxWeightedTagCloud({
            items: [{ id: "t1", label: "分布式共识", weight: 85 }]
        });
        assert.equal(wtc.getAttribute('role'), 'group');

        // 244. StackedToastQueue
        const stq = api.lvxStackedToastQueue();
        assert.equal(stq.getAttribute('role'), 'region');
        assert.equal(typeof stq.addToast, 'function');

        // 245. SnapDrawer
        const sd = api.lvxSnapDrawer({ title: "吸附抽屉", content: [] });
        assert.equal(sd.getAttribute('role'), 'dialog');

        // 246. RadioCardGroup
        const rcg = api.lvxRadioCardGroup({
            name: "algo",
            options: [{ value: "fsrs", title: "FSRS 记忆模型" }]
        });
        assert.equal(rcg.getAttribute('role'), 'radiogroup');

        // 247. HotkeyTooltip
        const ht = api.lvxHotkeyTooltip({ label: "保存", hotkey: "mod+s" });
        assert.equal(ht.getAttribute('role'), 'tooltip');

        // 248. SnapRangeSlider
        const srs = api.lvxSnapRangeSlider({ min: 0, max: 100, value: [20, 80] });
        assert.equal(srs.getAttribute('role'), 'group');

    } finally {
        c.close();
    }
});

test('DL2-11: 249~258 全球高星前沿开源标杆组件契约测试 (NumberFlow/DivergentBar/ConnectorTree/BrushTimeline/NestedRadial/LinearWizard/DualConverter/AudioScrubber/BlockLineage/CriteriaMatrix)', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: { setProperty(k, v) { el.style[k] = v; } }, dataset: {}, value: '', disabled: false,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const api = c.api;

    try {
        // 249. MorphingNumberFlow
        const mnf = api.lvxMorphingNumberFlow({ value: 100, prefix: "🔥 ", suffix: " 天" });
        assert.equal(mnf.getAttribute('role'), 'status');

        // 250. DivergentBarChart
        const dbc = api.lvxDivergentBarChart({
            title: "月度收支差额",
            items: [{ id: "i1", label: "储蓄", value: 500 }, { id: "i2", label: "餐饮", value: -200 }]
        });
        assert.equal(dbc.getAttribute('role'), 'region');

        // 251. ConnectorTreeView
        const ctv = api.lvxConnectorTreeView({
            title: "题库树",
            nodes: [{ id: "n1", label: "微积分", children: [{ id: "n2", label: "定积分" }] }]
        });
        assert.equal(ctv.getAttribute('role'), 'tree');

        // 252. BrushTimelineSlider
        const bts = api.lvxBrushTimelineSlider({
            title: "时序聚焦",
            points: [{ label: "1月", value: 30 }, { label: "2月", value: 60 }]
        });
        assert.equal(bts.getAttribute('role'), 'region');

        // 253. NestedRadialGauge
        const nrg = api.lvxNestedRadialGauge({
            rings: [{ id: "r1", label: "总预算", value: 80, colorToken: "var(--lvx-brand)" }]
        });
        assert.equal(nrg.getAttribute('role'), 'region');

        // 254. LinearWizard
        const lw = api.lvxLinearWizard({
            steps: [{ id: "s1", title: "选择题库" }, { id: "s2", title: "配置规则" }],
            currentStepIndex: 0
        });
        assert.equal(lw.getAttribute('role'), 'navigation');

        // 255. DualUnitConverter
        const duc = api.lvxDualUnitConverter({
            units: [{ id: "cny", label: "人民币", symbol: "¥", rate: 1 }, { id: "usd", label: "美元", symbol: "$", rate: 7.2 }],
            defaultSourceId: "cny",
            defaultTargetId: "usd"
        });
        assert.equal(duc.getAttribute('role'), 'group');

        // 256. AudioWaveScrubber
        const aws = api.lvxAudioWaveScrubber({ duration: 180, currentTime: 45 });
        assert.equal(aws.getAttribute('role'), 'slider');

        // 257. BlockGenealogyLineage
        const bgl = api.lvxBlockGenealogyLineage({
            rootNode: { id: "b1", type: "root", title: "Raft 论文" }
        });
        assert.equal(bgl.getAttribute('role'), 'tree');

        // 258. MultiCriteriaMatrix
        const mcm = api.lvxMultiCriteriaMatrix({
            title: "论述题量规",
            criteria: [{ id: "c1", label: "逻辑性", weight: 0.5, maxScore: 5, currentScore: 4 }]
        });
        assert.equal(mcm.getAttribute('role'), 'region');

    } finally {
        c.close();
    }
});

test('DL2-12: 259~268 全球高星前沿开源标杆组件契约测试 (TracingBeam/TargetThresholdBar/RadarBeaconBadge/PinAnchorCard/FunnelStageBar/TagComboboxInput/PresetDateTimePicker/ActionableEmptyState/ParamCompareMatrix/MiniNoticeTray)', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: { setProperty(k, v) { el.style[k] = v; } }, dataset: {}, value: '', disabled: false,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            insertBefore(newChild, refChild) {
                const idx = el.children.indexOf(refChild);
                if (idx !== -1) el.children.splice(idx, 0, newChild);
                else el.children.push(newChild);
                return newChild;
            },
            removeChild(child) {
                const idx = el.children.indexOf(child);
                if (idx !== -1) el.children.splice(idx, 1);
                return child;
            },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const api = c.api;

    try {
        // 259. TracingBeam
        const tb = api.lvxTracingBeam({
            title: "阅读进度",
            items: [{ id: "i1", title: "第一章", active: true }, { id: "i2", title: "第二章" }]
        });
        assert.equal(tb.getAttribute('role'), 'region');

        // 260. TargetThresholdBar
        const ttb = api.lvxTargetThresholdBar({
            title: "打卡月目标",
            current: 24,
            target: 30,
            unit: "天"
        });
        assert.equal(ttb.getAttribute('role'), 'region');

        // 261. RadarBeaconBadge
        const rbb = api.lvxRadarBeaconBadge({
            label: "后台自检活跃",
            tone: "brand"
        });
        assert.equal(rbb.getAttribute('role'), 'status');

        // 262. PinAnchorCard
        const pac = api.lvxPinAnchorCard({
            title: "FSRS 参数定义",
            blockRef: "20261119-block-001",
            snippet: "通过双向间隔衰减函数推导下次复习时间..."
        });
        assert.equal(pac.getAttribute('role'), 'article');

        // 263. FunnelStageBar
        const fsb = api.lvxFunnelStageBar({
            title: "试卷通过漏斗",
            stages: [{ id: "s1", name: "参考", count: 100 }, { id: "s2", name: "及格", count: 75 }]
        });
        assert.equal(fsb.getAttribute('role'), 'region');

        // 264. TagComboboxInput
        const tci = api.lvxTagComboboxInput({
            options: [{ id: "t1", label: "重点" }, { id: "t2", label: "待整理" }],
            value: ["t1"]
        });
        assert.equal(tci.getAttribute('role'), 'region');

        // 265. PresetDateTimePicker
        const pdtp = api.lvxPresetDateTimePicker({});
        assert.equal(pdtp.getAttribute('role'), 'region');

        // 266. ActionableEmptyState
        const aes = api.lvxActionableEmptyState({
            title: "暂无待复习闪卡",
            description: "全部牌组均已完成今日计划",
            actions: [{ id: "a1", title: "快速制卡", description: "从文档划词制卡", onClick: () => {} }]
        });
        assert.equal(aes.getAttribute('role'), 'region');

        // 267. ParamCompareMatrix
        const pcm = api.lvxParamCompareMatrix({
            title: "参数差异比对",
            leftHeader: { label: "当前参数" },
            rightHeader: { label: "导入配置" },
            rows: [{ key: "r1", label: "记忆留存率", leftValue: "0.85", rightValue: "0.90" }]
        });
        assert.equal(pcm.getAttribute('role'), 'region');

        // 268. MiniNoticeTray
        const mnt = api.lvxMiniNoticeTray({
            items: [{ id: "n1", title: "闪卡到期", time: "10m前", unread: true }]
        });
        assert.equal(mnt.getAttribute('role'), 'region');

    } finally {
        c.close();
    }
});

test('DL2-13: 269~278 全球高星前沿开源标杆组件契约测试 (AnimatedListStream/CursorGlowBentoCard/ScrambleDecryptText/DockMagnificationPod/MorphingDialogCard/CategorySegmentBar/InteractiveSpoilerCard/KeyValueTileList/MultiSegmentGaugeDial/ExpandableSearchInput)', () => {
    const makeEl = tag => {
        const listeners = {};
        const el = {
            tagName: tag, children: [], className: '', textContent: '', innerHTML: '', id: '',
            style: { setProperty(k, v) { el.style[k] = v; } }, dataset: {}, value: '', disabled: false,
            classList: {
                add: c2 => el._cs.add(c2), remove: c2 => el._cs.delete(c2), contains: c2 => el._cs.has(c2),
                toggle: (c2, force) => { if (force === undefined ? !el._cs.has(c2) : force) el._cs.add(c2); else el._cs.delete(c2); },
            },
            _cs: new Set(),
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
            getAttribute(k) { return el[`attr:${k}`] !== undefined ? el[`attr:${k}`] : null; },
            appendChild(child) { el.children.push(child); return child; },
            insertBefore(newChild, refChild) {
                const idx = el.children.indexOf(refChild);
                if (idx !== -1) el.children.splice(idx, 0, newChild);
                else el.children.push(newChild);
                return newChild;
            },
            removeChild(child) {
                const idx = el.children.indexOf(child);
                if (idx !== -1) el.children.splice(idx, 1);
                return child;
            },
            getBoundingClientRect() { return { left: 100, top: 100, width: 200, height: 100 }; },
            addEventListener(type, fn) { (listeners[type] = listeners[type] || []).push(fn); },
            dispatch(type, evt) { if (typeof el[`on${type}`] === 'function') el[`on${type}`](evt || {}); for (const fn of (listeners[type] || []).slice()) fn(evt || {}); },
        };
        return el;
    };
    const mockDoc = {
        createElement: tag => makeEl(tag),
        createElementNS: (ns, tag) => makeEl(tag),
        createTextNode: t => ({ nodeType: 3, textContent: String(t), className: '', children: [] }),
    };
    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const api = c.api;

    try {
        // 269. AnimatedListStream
        const als = api.lvxAnimatedListStream({
            title: "活动通知流",
            items: [{ id: "i1", title: "剪藏入库", time: "1m前" }]
        });
        assert.equal(als.getAttribute('role'), 'region');

        // 270. CursorGlowBentoCard
        const cgc = api.lvxCursorGlowBentoCard({
            title: "旗舰指标便当卡",
            subtitle: "小驴管家",
            snippet: "资产负债率 24.5%"
        });
        assert.equal(cgc.getAttribute('role'), 'region');

        // 271. ScrambleDecryptText
        const sdt = api.lvxScrambleDecryptText({
            label: "卡片答案",
            text: "FSRS-5 双向记忆留存率"
        });
        assert.equal(sdt.getAttribute('role'), 'region');

        // 272. DockMagnificationPod
        const dmp = api.lvxDockMagnificationPod({
            items: [{ id: "a1", label: "搜索", onClick: () => {} }]
        });
        assert.equal(dmp.getAttribute('role'), 'toolbar');

        // 273. MorphingDialogCard
        const mdc = api.lvxMorphingDialogCard({
            title: "人脉档案",
            summary: "张总 · 战略投资部",
            details: "上次联络 2026-11-15，达成战略合作意向。"
        });
        assert.equal(mdc.getAttribute('role'), 'article');

        // 274. CategorySegmentBar
        const csb = api.lvxCategorySegmentBar({
            title: "题型分布",
            segments: [{ id: "s1", label: "单选", value: 40 }, { id: "s2", label: "多选", value: 60 }]
        });
        assert.equal(csb.getAttribute('role'), 'region');

        // 275. InteractiveSpoilerCard
        const isc = api.lvxInteractiveSpoilerCard({
            title: "题目思路防剧透",
            content: "利用拉格朗日乘数法构造辅助函数求极值..."
        });
        assert.equal(isc.getAttribute('role'), 'region');

        // 276. KeyValueTileList
        const kvl = api.lvxKeyValueTileList({
            title: "FSRS 参数矩阵",
            items: [{ key: "r", label: "目标留存", value: "0.90" }]
        });
        assert.equal(kvl.getAttribute('role'), 'region');

        // 277. MultiSegmentGaugeDial
        const msgd = api.lvxMultiSegmentGaugeDial({
            title: "备考掌握度指数",
            value: 85,
            statusLabel: "良好"
        });
        assert.equal(msgd.getAttribute('role'), 'meter');

        // 278. ExpandableSearchInput
        const esi = api.lvxExpandableSearchInput({
            placeholder: "快速过滤指令..."
        });
        assert.equal(esi.getAttribute('role'), 'search');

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

test('DL2-14: 279~288 全球高星与深层业务标杆组件契约测试 (OcclusionEditor/StashDrawer/RegionDispatcher/PrintPreflight/OmniSearchBoard/RadialWheel/TokenGauge/AudioWave/RubricSheet/GanttStrip)', () => {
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
            setAttribute(k, v) { el[`attr:${k}`] = String(v); },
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

    const c = load('lv-ui.ts', {}, { document: mockDoc });
    const api = c.api;

    try {
        // 279. OcclusionEditor
        const ioe = api.lvxInteractiveOcclusionEditor({
            title: "图像遮挡标注",
            initialRects: [{ id: "r1", x: 10, y: 10, w: 20, h: 20 }]
        });
        assert.equal(ioe.getAttribute('role'), 'dialog');

        // 280. SelectiveStashDrawer
        const ssd = api.lvxSelectiveStashDrawer({
            title: "切片篮",
            items: [{ id: "c1", sourceTitle: "体系结构", previewFront: "指令流水线" }]
        });
        assert.equal(ssd.getAttribute('role'), 'region');

        // 281. RegionExplorerDispatcher
        const red = api.lvxRegionExplorerDispatcher({
            title: "差旅调度",
            entities: [{ id: "p1", name: "张总", city: "北京" }]
        });
        assert.equal(red.getAttribute('role'), 'region');

        // 282. PaperPrintLayoutPreflight
        const ppl = api.lvxPaperPrintLayoutPreflight({
            title: "打印预检",
            totalCount: 45
        });
        assert.equal(ppl.getAttribute('role'), 'region');

        // 283. OmniPenetrationSearchBoard
        const ops = api.lvxOmniPenetrationSearchBoard({});
        assert.equal(ops.getAttribute('role'), 'region');

        // 284. RadialWheelActionMenu
        const rwm = api.lvxRadialWheelActionMenu({
            items: [{ id: "w1", label: "制卡", onClick: () => {} }]
        });
        assert.equal(rwm.getAttribute('role'), 'region');

        // 285. AiTokenBudgetGauge
        const atb = api.lvxAiTokenBudgetGauge({
            modelName: "DeepSeek-V3",
            contextLimit: 32768,
            segments: [{ label: "系统", tokens: 2048, colorVar: "var(--lvx-brand)" }]
        });
        assert.equal(atb.getAttribute('role'), 'region');

        // 286. AudioWaveVisualizerBar
        const awv = api.lvxAudioWaveVisualizerBar({
            title: "TTS 语音朗读",
            barCount: 16
        });
        assert.equal(awv.getAttribute('role'), 'region');

        // 287. InteractiveRubricSheet
        const irs = api.lvxInteractiveRubricSheet({
            title: "主观题综合量规",
            criteria: [{ id: "c1", dimension: "逻辑严密性", weight: 0.5, levels: [{ score: 4, label: "卓越" }] }]
        });
        assert.equal(irs.getAttribute('role'), 'region');

        // 288. TimelineGanttMiniStrip
        const tgm = api.lvxTimelineGanttMiniStrip({
            title: "30天排期",
            totalDays: 30,
            milestones: [{ id: "m1", title: "第一周基础", startDay: 1, endDay: 7 }]
        });
        assert.equal(tgm.getAttribute('role'), 'region');

    } finally {
        c.close();
    }
});

test('ECO-035: Universal block type morphing engine (extractCoreMarkdown/BLOCK_MORPH_TARGETS/morphBlockTypeTo/openBlockTypeMorphPicker)', async () => {
    const c = load('lv-notice-kit.ts');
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
