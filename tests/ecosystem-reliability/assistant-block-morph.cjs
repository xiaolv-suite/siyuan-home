// GENERATED — do not edit. Projected from packages/lv-kit/ecosystem-reliability/assistant-block-morph.cjs by sync-kit --emit-lock.
'use strict';

const {
    test, assert, load, plain,
} = require('./_helpers.cjs');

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
