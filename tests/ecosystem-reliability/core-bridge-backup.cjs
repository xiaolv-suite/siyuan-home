// GENERATED — do not edit. Projected from packages/lv-kit/ecosystem-reliability/core-bridge-backup.cjs by sync-kit --emit-lock.
'use strict';

const {
    test, assert, fs, path, vm, baseDir, find, loadLvSecretHostStub, load, plain, delay, bindTestCaller,
} = require('./_helpers.cjs');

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
    const checkinPath = path.resolve(baseDir, '../../小驴打卡/src/index.ts');
    const homePath = path.resolve(baseDir, '../../小驴管家/src/panels/settings-data-tab.svelte');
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
