import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as sass from "sass";

vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));
vi.mock("@/index.scss", () => ({}));

import LvHomePlugin from "@/index";
import { RemindersController } from "@/core/hub/reminders-controller";
import {
    HOME_STORAGE_PREFIX,
    SHARD_OUTBOX_LOCAL_STORAGE_PREFIX,
    clearPendingShardOutboxLocalStorage,
    clearPendingShardOutboxOnUninstall,
    drainPendingShardOutbox,
    enqueueShardRecord,
    flushAllShardQueues,
    readPendingShardOutboxEntries,
    resumeShardOutboxPersistence,
    type SiyuanDiaryTransport,
} from "@/core/diary-envelope";
import { registerPluginEntrypoints } from "@/core/plugin-entrypoints";

const ROOT = path.resolve(__dirname, "../..");

function makeMapLocalStorage(entries: Array<[string, string]> = []) {
    const kv = new Map<string, string>(entries);
    const ls: any = {
        get length() { return kv.size; },
        key: (index: number) => [...kv.keys()][index] ?? null,
        getItem: (k: string) => kv.get(k) ?? null,
        setItem: (k: string, v: string) => { kv.set(k, String(v)); },
        removeItem: (k: string) => { kv.delete(k); },
        clear: () => { kv.clear(); },
        _kv: kv,
    };
    return ls;
}

describe("阶段 1 小驴管家 S 级缺陷（H-01 / H-02 / 清扫选择器 / 拼写）", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    describe("H-01 滑动操作 chip 移动/粗指针 ≥44px", () => {
        it("桌面基础尺寸保持紧凑，≤780px/粗指针下 .lv-swipe-chip 有效热区抬到 44px", () => {
            const scss = fs.readFileSync(path.join(ROOT, "src/styles/design-system.scss"), "utf8");
            // 静态源码断言：基础 min-height 36px，移动/粗指针覆盖为 44px（限定在 .lv-home 作用域内）
            expect(scss).toMatch(/\.lv-swipe-chip\s*\{[\s\S]*?min-height:\s*36px;/);
            expect(scss).toMatch(
                /\.lv-swipe-chip\s*\{[\s\S]*?@media\s*\(max-width:\s*780px\),\s*\(pointer:\s*coarse\)\s*\{[\s\S]*?min-height:\s*44px;/,
            );
            expect(scss).not.toMatch(/:has\(/);

            const compiled = sass.compile(path.join(ROOT, "src/index.scss")).css;
            const mediaMatch = compiled.match(
                /@media \(max-width: 780px\), \(pointer: coarse\)\s*\{([\s\S]*?)\n\}/,
            );
            const allSwipeMedia = [...compiled.matchAll(/@media \(max-width: 780px\), \(pointer: coarse\)\s*\{([\s\S]*?)\n\}/g)]
                .map((m) => m[1])
                .filter((block) => block.includes(".lv-swipe-chip"));
            expect(mediaMatch || allSwipeMedia.length > 0).toBeTruthy();
            const mobileBlocks = allSwipeMedia.join("\n");
            expect(mobileBlocks).toMatch(/\.lv-home\s+\.lv-swipe-chip\s*\{[^}]*min-height:\s*44px/);
            // 桌面不膨胀：基础规则仍为 36px，而非全局改成 44px
            const baseRules = [...compiled.matchAll(/\.lv-home\s+\.lv-swipe-chip\s*\{([^}]*)\}/g)]
                .map((m) => m[1])
                .filter((body) => !/min-height:\s*44px/.test(body));
            expect(baseRules.some((body) => /min-height:\s*36px/.test(body))).toBe(true);
            // 不污染全局基础类：移动规则限定在 .lv-home 内，且全仓无 :has(
            expect(compiled).not.toMatch(/:has\(/);
        });
    });

    describe("markReminderDoneByBlockId 精确匹配", () => {
        function makeController(reminders: any[]) {
            const plugin: any = { scan: { reminders }, notifyHubChanged: vi.fn(async () => undefined) };
            const controller = new RemindersController(plugin);
            const completeSpy = vi.spyOn(controller, "complete").mockResolvedValue(undefined);
            return { controller, completeSpy };
        }

        it("rowId / id 精确命中时仍可完成，保持既有调用方数据结构兼容", async () => {
            const r1 = { id: "row-task-10::vehicles.due", rowId: "row-task-10", moduleId: "vehicles" };
            const r2 = { id: "adhoc::memo-1", rowId: "memo-1", moduleId: "adhoc" };
            const { controller, completeSpy } = makeController([r1, r2]);

            await expect(controller.markReminderDoneByBlockId("row-task-10")).resolves.toBe(true);
            expect(completeSpy).toHaveBeenNthCalledWith(1, r1);

            await expect(controller.markReminderDoneByBlockId("row-task-10::vehicles.due")).resolves.toBe(true);
            expect(completeSpy).toHaveBeenNthCalledWith(2, r1);

            await expect(controller.markReminderDoneByBlockId("  adhoc::memo-1  ")).resolves.toBe(true);
            expect(completeSpy).toHaveBeenNthCalledWith(3, r2);
        });

        it("不再用 includes 做 id 子串匹配：短 id 前缀/片段不得误核销其他块或记录", async () => {
            const r1 = { id: "row-task-10::vehicles.due", rowId: "row-task-10", moduleId: "vehicles" };
            const r2 = { id: "20261201093000-abcdefg::certs.expiry", rowId: "20261201093000-abcdefg", moduleId: "certs" };
            const { controller, completeSpy } = makeController([r1, r2]);

            await expect(controller.markReminderDoneByBlockId("row-task-1")).resolves.toBe(false);
            await expect(controller.markReminderDoneByBlockId("row-task")).resolves.toBe(false);
            await expect(controller.markReminderDoneByBlockId("20261201093000")).resolves.toBe(false);
            await expect(controller.markReminderDoneByBlockId("abcdefg")).resolves.toBe(false);
            expect(completeSpy).not.toHaveBeenCalled();
        });
    });

    describe("H-02 卸载清分片 outbox 与重装隔离", () => {
        const oldEventRecord = {
            eventId: "ev-old-shard",
            revision: 1,
            op: "upsert",
            bizDate: "2026-12-18",
            recordedAt: "2026-12-18T10:00:00Z",
            updatedAt: "2026-12-18T10:00:00Z",
            module: "vehicles",
            action: "fuel",
            target: "car-1",
            blockId: "20261218100000-oldblk1",
            managedTextHash: "hash-old",
        };
        const outboxPayload = JSON.stringify({
            schemaVersion: 1,
            updatedAt: 1,
            entries: [
                {
                    storagePrefix: HOME_STORAGE_PREFIX,
                    deviceId: "dev-old",
                    shardMonth: "2026-12",
                    shardPath: `${HOME_STORAGE_PREFIX}/events/dev-old-2026-12.json`,
                    record: oldEventRecord,
                    queuedAt: 1,
                    retryCount: 5,
                },
            ],
        });

        beforeEach(() => {
            resumeShardOutboxPersistence();
        });

        it("清掉所有分片前缀 localStorage 键，不影响其他 storage key/用户数据", () => {
            const ls = makeMapLocalStorage([
                [`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}${HOME_STORAGE_PREFIX}`, outboxPayload],
                [`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}another-prefix`, outboxPayload],
                [`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}::triple`, "{}"],
                ["lv_home_device_id_v1", "dev-keep-until-uninstall"],
                ["siyuan_home_quick_defaults", "{}"],
                ["other_plugin_key", "user-data"],
                ["lv_home_prefix_near_miss", "not-outbox"],
            ]);
            vi.stubGlobal("localStorage", ls);

            const removed = clearPendingShardOutboxLocalStorage();
            expect(removed).toBe(3);
            expect(ls.getItem(`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}${HOME_STORAGE_PREFIX}`)).toBeNull();
            expect(ls.getItem(`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}another-prefix`)).toBeNull();
            expect(ls.getItem(`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}::triple`)).toBeNull();
            expect(ls.getItem("other_plugin_key")).toBe("user-data");
            expect(ls.getItem("lv_home_prefix_near_miss")).toBe("not-outbox");
            expect(ls.getItem("lv_home_device_id_v1")).toBe("dev-keep-until-uninstall");
        });

        it("兼容只有 getItem/setItem/removeItem 的轻量 localStorage mock（无 length/key）", async () => {
            const kv = new Map<string, string>([["other_plugin_key", "keep"]]);
            const ls: any = {
                getItem: (k: string) => kv.get(k) ?? null,
                setItem: (k: string, v: string) => { kv.set(k, v); },
                removeItem: (k: string) => { kv.delete(k); },
            };
            vi.stubGlobal("localStorage", ls);
            const failingTransport: SiyuanDiaryTransport = {
                sql: async () => [],
                getFileText: async () => { throw new Error("404"); },
                putFile: async () => { throw new Error("offline"); },
            };
            const pending = enqueueShardRecord(failingTransport, HOME_STORAGE_PREFIX, "dev-min", {
                eventId: "ev-min-1",
                revision: 1,
                op: "upsert",
                bizDate: "2026-12-18",
                recordedAt: "2026-12-18T10:00:00Z",
                updatedAt: "2026-12-18T10:00:00Z",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261218100000-minblk",
                managedTextHash: "hash-min",
            }, { immediate: true, retryOnFail: false });
            await pending.catch(() => undefined);
            const outboxKey = `${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}${HOME_STORAGE_PREFIX}`;
            expect(kv.has(outboxKey)).toBe(true);

            expect(clearPendingShardOutboxLocalStorage()).toBe(1);
            expect(kv.has(outboxKey)).toBe(false);
            expect(kv.get("other_plugin_key")).toBe("keep");
            expect(ls.getItem("other_plugin_key")).toBe("keep");
        });

        it("LvHomePlugin.uninstall() 清除所有分片 outbox 键，保留无关用户数据", async () => {
            const ls = makeMapLocalStorage([
                [`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}${HOME_STORAGE_PREFIX}`, outboxPayload],
                [`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}shard-b`, outboxPayload],
                ["lv_home_device_id_v1", "dev-1"],
                ["siyuan_home_quick_defaults", "{}"],
                ["other_plugin_key", "keep-me"],
            ]);
            vi.stubGlobal("localStorage", ls);
            const onunload = vi.fn();
            const fakePlugin: any = { onunload };

            await (LvHomePlugin.prototype as any).uninstall.call(fakePlugin);

            expect(onunload).toHaveBeenCalledTimes(1);
            expect(ls.getItem(`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}${HOME_STORAGE_PREFIX}`)).toBeNull();
            expect(ls.getItem(`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}shard-b`)).toBeNull();
            expect(ls.getItem("lv_home_device_id_v1")).toBeNull();
            expect(ls.getItem("siyuan_home_quick_defaults")).toBeNull();
            expect(ls.getItem("other_plugin_key")).toBe("keep-me");
        });

        it("卸载重装无旧分片回放：重装后 drain 找不到旧 outbox，不向分片写入旧事件", async () => {
            const ls = makeMapLocalStorage([
                [`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}${HOME_STORAGE_PREFIX}`, outboxPayload],
            ]);
            vi.stubGlobal("localStorage", ls);

            // 卸载前可见旧分片条目
            expect((await readPendingShardOutboxEntries(null, HOME_STORAGE_PREFIX)).length).toBe(1);

            await (LvHomePlugin.prototype as any).uninstall.call({ onunload: vi.fn() });
            // 模拟重新安装/重新加载插件（恢复持久化开关）
            resumeShardOutboxPersistence();

            expect(await readPendingShardOutboxEntries(null, HOME_STORAGE_PREFIX)).toEqual([]);
            const writes: Array<{ path: string; content: string }> = [];
            const transport: SiyuanDiaryTransport = {
                sql: async () => [],
                getFileText: async () => "",
                putFile: async (p, c) => { writes.push({ path: p, content: c }); },
                insertBlock: async () => "blk-new",
                appendBlock: async () => "blk-new",
            };
            const drain = await drainPendingShardOutbox(transport, { storagePrefix: HOME_STORAGE_PREFIX });
            expect(drain.entriesFound).toBe(0);
            expect(drain.drainedEvents).toBe(0);
            expect(writes).toEqual([]);
        });

        it("卸载时仍有在途失败请求：在途失败回写不会把旧分片重新写进 localStorage", async () => {
            const ls = makeMapLocalStorage();
            vi.stubGlobal("localStorage", ls);
            let rejectPut: ((err: Error) => void) | undefined;
            const failingTransport: SiyuanDiaryTransport = {
                sql: async () => [],
                getFileText: async () => { throw new Error("404"); },
                putFile: (p: string) => {
                    if (p.includes(".pending-outbox.json")) return Promise.reject(new Error("outbox offline"));
                    return new Promise<string>((_resolve, reject) => { rejectPut = reject; });
                },
            };
            const pending = enqueueShardRecord(failingTransport, HOME_STORAGE_PREFIX, "dev-race", {
                eventId: "ev-race-1",
                revision: 1,
                op: "upsert",
                bizDate: "2026-12-18",
                recordedAt: "2026-12-18T10:00:00Z",
                updatedAt: "2026-12-18T10:00:00Z",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261218100000-raceblk",
                managedTextHash: "hash-race",
            }, { immediate: true, retryOnFail: false });
            void pending.catch(() => undefined);
            // 等到 flush 真正进入 putFile 在途状态
            for (let i = 0; i < 100 && !rejectPut; i++) await Promise.resolve();
            expect(rejectPut).toBeDefined();
            clearPendingShardOutboxOnUninstall();
            rejectPut!(new Error("offline"));
            await pending.catch(() => undefined);
            await flushAllShardQueues({ scheduleRetryOnFail: false });
            await Promise.resolve();
            expect(ls.getItem(`${SHARD_OUTBOX_LOCAL_STORAGE_PREFIX}${HOME_STORAGE_PREFIX}`)).toBeNull();
            expect(await readPendingShardOutboxEntries(null, HOME_STORAGE_PREFIX)).toEqual([]);
        });
    });

    describe("清扫选择器收窄（DOM 归属校验）", () => {
        class FakeElement {
            tagName: string;
            id = "";
            className = "";
            style: Record<string, string> = {};
            innerHTML = "";
            textContent = "";
            title = "";
            onclick: (() => void) | null = null;
            isConnected = true;
            removed = false;
            dataset: Record<string, string> = {};
            attributes = new Map<string, string>();
            classList: { contains: (c: string) => boolean };
            constructor(tag = "div") {
                this.tagName = tag.toUpperCase();
                this.classList = { contains: (c: string) => this.className.split(/\s+/).includes(c) };
            }
            setAttribute(key: string, val: string) {
                this.attributes.set(key, val);
                if (key === "aria-label") this.attributes.set(key, val);
            }
            getAttribute(key: string) {
                if (key === "aria-label") return this.attributes.get(key) ?? null;
                return this.attributes.get(key) ?? null;
            }
            remove() {
                this.removed = true;
                this.isConnected = false;
            }
        }

        function matchSimple(el: FakeElement, selector: string): boolean {
            const s = selector.trim();
            if (!s) return false;
            const attr = s.match(/^\[([a-z-]+)(\^?)=["']([^"']*)["']\]$/i);
            if (attr) {
                const [, name, op, value] = attr;
                let actual = "";
                if (name === "data-id") actual = el.dataset.id ?? "";
                else if (name === "id") actual = el.id;
                else actual = el.getAttribute(name) ?? "";
                return op === "^" ? actual.startsWith(value) : actual === value;
            }
            if (s.startsWith(".")) return el.classList.contains(s.slice(1));
            if (s.startsWith("#")) return el.id === s.slice(1);
            return false;
        }

        let observers: Array<{ cb: () => void; trigger: () => void }> = [];

        function setupDom() {
            observers = [];
            const toolbar = new FakeElement("div");
            const status = new FakeElement("div");
            const body: FakeElement[] = [];
            let toolbarChildren: FakeElement[] = [];
            let statusChildren: FakeElement[] = [];

            const queryList = (list: FakeElement[], selector: string) => {
                const out = new Set<FakeElement>();
                for (const raw of selector.split(",")) {
                    const token = raw.trim().replace(/^#toolbar\s+/, "").replace(/^#status\s+/, "");
                    for (const el of list) {
                        if (matchSimple(el, token)) out.add(el);
                    }
                }
                return [...out];
            };
            (toolbar as any).querySelectorAll = vi.fn((selector: string) => queryList(toolbarChildren, selector));
            (toolbar as any).setChildren = (list: FakeElement[]) => { toolbarChildren = list; };
            (status as any).setChildren = (list: FakeElement[]) => { statusChildren = list; };
            (status as any).querySelectorAll = vi.fn((selector: string) => queryList(statusChildren, selector));

            const documentMock: any = {
                getElementById: vi.fn((id: string) => {
                    if (id === "toolbar") return toolbar;
                    if (id === "status") return status;
                    return null;
                }),
                querySelectorAll: vi.fn((selector: string) => {
                    const out = new Set<FakeElement>();
                    for (const raw of selector.split(",")) {
                        const token = raw.trim();
                        if (token.startsWith("#toolbar ")) {
                            for (const el of queryList(toolbarChildren, token.slice("#toolbar ".length))) out.add(el);
                        } else if (token.startsWith("#status ")) {
                            for (const el of queryList(statusChildren, token.slice("#status ".length))) out.add(el);
                        } else {
                            for (const el of [...toolbarChildren, ...statusChildren, ...body]) {
                                if (matchSimple(el, token)) out.add(el);
                            }
                        }
                    }
                    return [...out];
                }),
                createElement: vi.fn((tag: string) => new FakeElement(tag)),
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
            };

            class CapturingObserver {
                cb: () => void;
                constructor(cb: () => void) {
                    this.cb = cb;
                    observers.push({ cb, trigger: () => cb() });
                }
                observe() {}
                disconnect() {}
            }

            vi.stubGlobal("document", documentMock);
            vi.stubGlobal("window", {
                dispatchEvent: vi.fn(),
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                setTimeout: vi.fn(() => 1),
                clearTimeout: vi.fn(),
            });
            vi.stubGlobal("MutationObserver", CapturingObserver);
            return { toolbar, status, body, documentMock };
        }

        function makePlugin() {
            const plugin: any = {
                addIcons: vi.fn(),
                addTab: vi.fn(),
                addTopBar: vi.fn(() => new FakeElement("button")),
                removeTopBar: vi.fn(),
                addCommand: vi.fn(),
                addStatusBar: vi.fn(),
                protyleSlash: [],
            };
            return plugin;
        }

        function register(plugin: any) {
            const i18n = {
                butler: "小驴管家",
                tabReminders: "到期提醒",
                tabLedger: "家庭台账",
                tabMembers: "家庭成员",
                settingsTitle: "管家设置",
                openButler: "打开管家",
                "faq.quickCapture": "快速记录",
                "spotlight.title": "生活检索",
                "overview.emergencyCard": "急救卡",
                "statusbar.tip": "今日到期 ${n} 项",
            };
            return registerPluginEntrypoints({
                plugin,
                t: (k) => (i18n as any)[k] ?? k,
                i18n,
                showTab: vi.fn(),
                openRemindersScreen: vi.fn(),
                openModuleTab: vi.fn(),
                openSetting: vi.fn(),
                getActiveLedger: () => "certs",
                setPendingScreen: vi.fn(),
                getPanelScreenSwitch: () => undefined,
                scheduleTimeout: vi.fn(() => 1),
            });
        }

        it("启动清扫只移除 #status 内的 .lv-statusbar 与本插件顶栏标识，不误伤 aria-label 同名/全文档同名节点", () => {
            const { toolbar, status, body } = setupDom();
            const staleOwnIcon = new FakeElement("button");
            staleOwnIcon.dataset.id = "siyuan-home-topbar";
            const foreignTopIcon = new FakeElement("button");
            foreignTopIcon.setAttribute("aria-label", "小驴管家");
            toolbar.setChildren([staleOwnIcon, foreignTopIcon]);
            const staleOwnStatus = new FakeElement("div");
            staleOwnStatus.className = "lv-statusbar";
            status.setChildren([staleOwnStatus]);
            const foreignStatus = new FakeElement("div");
            foreignStatus.className = "lv-statusbar";
            body.push(foreignStatus);

            register(makePlugin());

            expect(staleOwnIcon.removed).toBe(true);
            expect(foreignTopIcon.removed).toBe(false);
            expect(staleOwnStatus.removed).toBe(true);
            expect(foreignStatus.removed).toBe(false);
        });

        it("顶栏守护排重仅处理本插件标识节点，不 remove 仅 aria-label 命中的外部按钮", () => {
            const { toolbar } = setupDom();
            const own1 = new FakeElement("button");
            own1.dataset.id = "siyuan-home-topbar";
            const own2 = new FakeElement("button");
            own2.id = "plugin_siyuan-home-dup";
            const foreignTopIcon = new FakeElement("button");
            foreignTopIcon.setAttribute("aria-label", "小驴管家");
            const plugin = makePlugin();
            plugin.addTopBar = vi.fn(() => own1);
            register(plugin);
            toolbar.setChildren([own1, own2, foreignTopIcon]);

            expect(observers.length).toBeGreaterThan(0);
            observers[0].trigger();

            expect(own2.removed).toBe(true);
            expect(own1.removed).toBe(false);
            expect(foreignTopIcon.removed).toBe(false);
        });

        it("dispose 仅清理 #status 作用域内状态栏与本插件顶栏节点", () => {
            const { toolbar, status, body } = setupDom();
            const plugin = makePlugin();
            const controller = register(plugin);

            const staleStatus = new FakeElement("div");
            staleStatus.className = "lv-statusbar";
            status.setChildren([staleStatus]);
            const foreignStatus = new FakeElement("div");
            foreignStatus.className = "lv-statusbar";
            body.push(foreignStatus);
            const foreignTopIcon = new FakeElement("button");
            foreignTopIcon.setAttribute("aria-label", "小驴管家");
            toolbar.setChildren([foreignTopIcon]);

            controller.dispose();

            expect(staleStatus.removed).toBe(true);
            expect(foreignStatus.removed).toBe(false);
            expect(foreignTopIcon.removed).toBe(false);
        });

        it("斜杠过滤词修正 guanjiia → guanjia，且源码无 guanjiia 残留", () => {
            setupDom();
            const plugin = makePlugin();
            register(plugin);
            const quick = plugin.protyleSlash.find((s: any) => s.id === "lvHomeSlashQuickCapture");
            const open = plugin.protyleSlash.find((s: any) => s.id === "lvHomeSlashOpen");
            expect(quick.filter).toContain("guanjia");
            expect(quick.filter).not.toContain("guanjiia");
            expect(open.filter).toContain("guanjia");
            expect(open.filter).not.toContain("guanjiia");

            const entrySrc = fs.readFileSync(path.join(ROOT, "src/core/plugin-entrypoints.ts"), "utf8");
            expect(entrySrc).not.toMatch(/guanjiia/);
            const srcFiles = fs.readdirSync(path.join(ROOT, "src"), { recursive: true }) as string[];
            for (const rel of srcFiles) {
                if (!/\.(ts|svelte|scss|css|json)$/.test(rel)) continue;
                const text = fs.readFileSync(path.join(ROOT, "src", rel), "utf8");
                expect(text, `residual guanjiia in src/${rel}`).not.toMatch(/guanjiia/);
            }
        });
    });
});
