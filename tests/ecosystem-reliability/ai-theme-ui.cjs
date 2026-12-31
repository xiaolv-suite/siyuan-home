// GENERATED — do not edit. Projected from packages/lv-kit/ecosystem-reliability/ai-theme-ui.cjs by sync-kit --emit-lock.
'use strict';

const {
    test, assert, path, readAllKitSource, load, plain, delay,
} = require('./_helpers.cjs');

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
