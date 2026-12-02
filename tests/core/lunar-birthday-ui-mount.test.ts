/**
 * 真实 Svelte 组件挂载回归测试（Vite + Chromium）：
 * 验证 MemberFormEditor / Members / SettingsMembersTab 在真实浏览器 DOM 中的：
 * 1. 勾选「农历」后切换为专用农历年/月/日选择器（不再渲染 type="date"）
 * 2. 1990-02-29 / 1990-02-30 录入、保存、重新编辑无损回显
 * 3. 旧版公历锚点 2025-10-06（birthdayInputMode=undefined）打开编辑自动按农历八月十五预填并提示确认，保存后升级为 birthdayInputMode="lunar"
 */
import { describe, it, expect, afterAll } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createServer, type ViteDevServer } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { chromium, type Browser } from "playwright";

const ROOT = path.resolve(import.meta.dirname, "../..");
const zhMap = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));

describe("Issue #9 真实组件挂载 UI 回归（MemberFormEditor / Members / SettingsMembersTab）", () => {
    let server: ViteDevServer | undefined;
    let browser: Browser | undefined;

    afterAll(async () => {
        await browser?.close().catch(() => {});
        await server?.close().catch(() => {});
    });

    it("真实挂载 Members 与 SettingsMembersTab：支持 1990-02-30 录入回显与旧版 2025-10-06 预填升级", async () => {
        const virtualEntry = "/__issue9_harness.js";
        const virtualRootSvelte = "/__issue9_root.svelte";

        server = await createServer({
            root: ROOT,
            configFile: false,
            server: { host: "127.0.0.1", port: 0, strictPort: false, hmr: false },
            optimizeDeps: { noDiscovery: true },
            resolve: {
                alias: {
                    "@": path.resolve(ROOT, "src"),
                    siyuan: path.resolve(ROOT, "tests/stub/siyuan.ts"),
                },
            },
            plugins: [
                {
                    name: "issue9-harness",
                    enforce: "pre",
                    resolveId(id) {
                        if (id === virtualEntry || id === virtualRootSvelte) return id;
                        return null;
                    },
                    load(id) {
                        if (id === virtualEntry) {
                            return `
                                import { mount } from "svelte";
                                import Root from "${virtualRootSvelte}";
                                mount(Root, { target: document.getElementById("app-root") });
                            `;
                        }
                        if (id === virtualRootSvelte) {
                            return `<script>
                                import Members from "/src/panels/screens/members.svelte";
                                import SettingsMembersTab from "/src/panels/settings-members-tab.svelte";
                                import { setTransport } from "/src/core/siyuan.ts";

                                const zh = ${JSON.stringify(zhMap)};
                                const t = (k) => zh[k] ?? k;
                                const avRows = new Map();
                                let seq = 0;
                                const COLS = { name: "k-name", role: "k-role", birthday: "k-bday", lunar: "k-lunar" };
                                setTransport(async (endpoint, payload) => {
                                    if (endpoint === "/api/av/getAttributeViewPrimaryKeyValues") {
                                        return { code: 0, msg: "", data: { rows: { values: [...avRows.keys()].map((id) => ({ id })) } } };
                                    }
                                    if (endpoint === "/api/av/addAttributeViewBlocks") {
                                        const id = "row-" + (++seq);
                                        avRows.set(id, {});
                                        return { code: 0, msg: "", data: { doOperations: [{ action: "insertAttrViewBlock", id }] } };
                                    }
                                    if (endpoint === "/api/av/setAttributeViewBlockAttr") {
                                        avRows.get(payload.itemID)[payload.keyID] = payload.value;
                                        return { code: 0, msg: "", data: null };
                                    }
                                    if (endpoint === "/api/av/renderAttributeView") {
                                        return {
                                            code: 0, msg: "",
                                            data: {
                                                view: {
                                                    columns: Object.entries(COLS).map(([k, id]) => ({ id, type: "text", name: k })),
                                                    rowCount: avRows.size,
                                                    rows: [...avRows.entries()].map(([id, cells]) => ({
                                                        id,
                                                        cells: Object.entries(cells).map(([keyID, value]) => ({ value: { keyID, ...value } })),
                                                    })),
                                                },
                                            },
                                        };
                                    }
                                    return { code: 0, msg: "", data: null };
                                });

                                let version = $state(1);
                                const plugin = {
                                    settings: {
                                        enabledModules: ["members"],
                                        members: [{
                                            id: "m-legacy",
                                            name: "旧版外婆",
                                            role: "elder",
                                            birthday: "2025-10-06",
                                            lunarBirthday: true,
                                            createdAt: "2025-10-06T00:00:00Z",
                                        }],
                                        leadOverrides: {},
                                        notifyHour: 8,
                                        silentFrom: 22,
                                        silentTo: 8,
                                        dbRefs: { members: { avId: "av-members", columns: COLS } },
                                    },
                                    runtime: { guestModeActive: false, cache: { byModule: {} } },
                                    scan: { reminders: [] },
                                    async loadData() { return this.settings; },
                                    async saveData(_n, v) { this.settings = v; },
                                    async refreshHub() { version += 1; },
                                };
                                window.__issue9Plugin = plugin;

                                let draftMembers = $state([{
                                    id: "m1",
                                    name: "二月廿九成员",
                                    role: "kin",
                                    birthday: "1990-02-29",
                                    lunarBirthday: true,
                                    birthdayInputMode: "lunar",
                                    createdAt: "2026-01-01T00:00:00Z",
                                }]);
                            </script>
                            <div id="members-root">
                                <Members {plugin} {t} {version} />
                            </div>
                            <div id="settings-root">
                                <SettingsMembersTab bind:draftMembers {t} onAddMember={() => {}} onRemoveMember={() => {}} />
                            </div>`;
                        }
                        return null;
                    },
                    configureServer(devServer) {
                        devServer.middlewares.use("/__issue9_test.html", (_req, res) => {
                            res.statusCode = 200;
                            res.setHeader("Content-Type", "text/html; charset=utf-8");
                            res.end(`<!doctype html><html><body>
                                <div id="app-root"></div>
                                <script type="module" src="/__issue9_harness.js"></script>
                            </body></html>`);
                        });
                    },
                },
                svelte(),
            ],
        });

        await server.listen();
        const address = server.httpServer?.address();
        const port = typeof address === "object" && address ? address.port : 0;
        expect(port).toBeGreaterThan(0);

        browser = await chromium.launch();
        const page = await browser.newPage();
        const pageErrors: string[] = [];
        page.on("pageerror", (err) => pageErrors.push(err.message));

        await page.goto(`http://127.0.0.1:${port}/__issue9_test.html`, { waitUntil: "networkidle" });
        await page.locator("#lv-settings-lunar-m1-year").waitFor({ state: "visible", timeout: 5000 });

        // 1. SettingsMembersTab 回显 1990-02-29 时：不得渲染 input[type="date"]，必须回显 1990 / 二月 / 廿九
        expect(await page.locator("#settings-root input[type='date']").count()).toBe(0);
        expect(await page.locator("#lv-settings-lunar-m1-year").inputValue()).toBe("1990");
        expect(await page.locator("#lv-settings-lunar-m1-month").inputValue()).toBe("2");
        expect(await page.locator("#lv-settings-lunar-m1-day").inputValue()).toBe("29");

        // 2. Members 页打开新建成员 -> 勾选农历 -> type="date" 消失，改为专用农历年/月/日选择器
        await page.locator("#members-root .lv-member-tools .lv-btn.primary").click();
        await page.locator("#lv-member-name-input").fill("二月三十叔叔");
        expect(await page.locator("#lv-member-birthday-input").count()).toBe(1);
        await page.locator("#lv-member-lunar-checkbox").click();
        expect(await page.locator("#lv-member-birthday-input").count()).toBe(0);

        // 录入 1990-02-30 并保存
        await page.locator("#lv-member-lunar-year").fill("1990");
        await page.locator("#lv-member-lunar-month").selectOption("2");
        await page.locator("#lv-member-lunar-day").selectOption("30");
        await page.locator(".lv-member-editor-actions .lv-btn.primary").click();
        await page.locator(".lv-person", { hasText: "二月三十叔叔" }).waitFor({ state: "visible", timeout: 5000 });

        const created = await page.evaluate(() => (window as any).__issue9Plugin.settings.members.find((m: any) => m.name === "二月三十叔叔"));
        expect(created.birthday).toBe("1990-02-30");
        expect(created.lunarBirthday).toBe(true);
        expect(created.birthdayInputMode).toBe("lunar");

        // 3. 重新编辑「二月三十叔叔」-> 无损回显 1990 / 2 / 30
        await page.locator(".lv-person", { hasText: "二月三十叔叔" }).locator(".lv-member-edit").click();
        expect(await page.locator("#lv-member-lunar-year").inputValue()).toBe("1990");
        expect(await page.locator("#lv-member-lunar-month").inputValue()).toBe("2");
        expect(await page.locator("#lv-member-lunar-day").inputValue()).toBe("30");
        await page.locator(".lv-member-editor-close").click();

        // 4. 编辑旧版公历锚点「旧版外婆」(2025-10-06, birthdayInputMode=undefined) -> 自动预填农历八月十五 2025-08-15 并提示确认
        await page.locator(".lv-person", { hasText: "旧版外婆" }).locator(".lv-member-edit").click();
        expect(await page.locator("#lv-member-lunar-year").inputValue()).toBe("2025");
        expect(await page.locator("#lv-member-lunar-month").inputValue()).toBe("8");
        expect(await page.locator("#lv-member-lunar-day").inputValue()).toBe("15");
        expect(await page.locator("#lv-member-editor").textContent()).toContain("2025-10-06");
        await page.locator(".lv-member-editor-actions .lv-btn.primary").click();
        await page.waitForFunction(() => {
            const m = (window as any).__issue9Plugin.settings.members.find((x: any) => x.id === "m-legacy");
            return m?.birthdayInputMode === "lunar";
        });
        const upgraded = await page.evaluate(() => (window as any).__issue9Plugin.settings.members.find((x: any) => x.id === "m-legacy"));
        expect(upgraded.birthday).toBe("2025-08-15");
        expect(upgraded.birthdayInputMode).toBe("lunar");
        expect(pageErrors).toEqual([]);
    }, 30000);
});
