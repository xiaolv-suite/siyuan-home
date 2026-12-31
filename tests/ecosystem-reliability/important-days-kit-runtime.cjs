// GENERATED — do not edit. Projected from packages/lv-kit/ecosystem-reliability/important-days-kit-runtime.cjs by sync-kit --emit-lock.
'use strict';

const {
    test, assert, fs, path, baseDir, repo, find, load, plain,
} = require('./_helpers.cjs');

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
            path.join(baseDir, 'dist-chunks', 'lv-kit-compass.js'),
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
