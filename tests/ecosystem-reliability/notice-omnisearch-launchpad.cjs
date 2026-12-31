// GENERATED — do not edit. Projected from packages/lv-kit/ecosystem-reliability/notice-omnisearch-launchpad.cjs by sync-kit --emit-lock.
'use strict';

const {
    test, assert, path, vm, hasChunkTsSources, readAllKitSource, load, plain, delay,
} = require('./_helpers.cjs');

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
