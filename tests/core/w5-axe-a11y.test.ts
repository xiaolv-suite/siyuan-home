/**
 * W5-A2：小驴管家真实 Svelte 挂载 axe-core 门禁。
 *
 * 复用 home-chunks-mount / lunar-birthday-ui-mount 的 Vite + Playwright 真浏览器挂载方式：
 * - 通过 Vite 虚拟入口真实挂载 TabPanel（首页总览/提醒/成员）与 Settings 设置页；
 * - 加载真实生产样式 src/index.scss；
 * - 桌面 1440×900 与移动 390×844 × 浅/深主题，共 16 个场景；
 * - 注入本地 axe-core/axe.min.js，只把 critical/serious 判红（必须为 0），禁止 skip 兜底。
 */
import { describe, it, expect, afterAll } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { createServer, type ViteDevServer } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { chromium, type Browser } from "playwright";

const ROOT = path.resolve(import.meta.dirname, "../..");
const require = createRequire(import.meta.url);
const AXE_PATH = require.resolve("axe-core/axe.min.js");
const BLOCKING_IMPACTS = new Set(["critical", "serious"]);
const zhMap = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
const SCENARIOS = ["overview", "reminders", "members", "settings"] as const;
const VIEWPORTS = [
    { name: "desktop", width: 1440, height: 900, isMobile: false },
    { name: "mobile", width: 390, height: 844, isMobile: true },
] as const;
const THEMES = ["light", "dark"] as const;

interface AxeNode {
    target: string;
    html: string;
    failureSummary: string;
}
interface AxeViolation {
    id: string;
    impact: string;
    help: string;
    nodes: AxeNode[];
}
interface ScenarioReport {
    scenario: string;
    viewport: string;
    theme: string;
    violations: AxeViolation[];
}

describe("W5-A2 真实 Svelte 挂载 axe-core 无障碍门禁", () => {
    let server: ViteDevServer | undefined;
    let browser: Browser | undefined;

    afterAll(async () => {
        const closeWithin = (start: () => Promise<unknown> | undefined, ms = 5000) => {
            let pending: Promise<unknown> | undefined;
            try { pending = start(); } catch { return Promise.resolve(); }
            if (!pending) return Promise.resolve();
            return Promise.race([
                pending.catch(() => undefined),
                new Promise((resolve) => setTimeout(resolve, ms)),
            ]);
        };
        await closeWithin(() => browser?.close());
        await closeWithin(() => server?.close());
    }, 30_000);

    it("静态契约：axe-core 仅作 devDependency、critical/serious=0 门禁不得弱化且禁止 skip", () => {
        const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));
        expect(pkg.devDependencies?.["axe-core"]).toBe("^4.14.1");
        expect(pkg.dependencies?.["axe-core"]).toBeUndefined();
        expect(pkg.scripts?.test).toContain("vitest run");
        const self = fs.readFileSync(path.join(ROOT, "tests/core/w5-axe-a11y.test.ts"), "utf8");
        expect(self).toMatch(/const BLOCKING_IMPACTS = new Set\(\["critical", "serious"\]\)/);
        expect(self).toMatch(/page\.addScriptTag\(\{ path: AXE_PATH \}\)/);
        expect(self).toMatch(/critical\/serious/);
        expect(self).not.toMatch(/\b(?:it|test|describe)\.skip\b/);
        expect(self).not.toMatch(/process\.env\.[A-Z0-9_]*\s*\?\s*it\s*:\s*it\.skip/);
        expect(fs.existsSync(AXE_PATH)).toBe(true);
    });

    it("桌面 1440×900 与移动 390×844 × 浅/深主题：真实组件 16 场景 critical/serious=0", { timeout: 180_000 }, async () => {
        const entryId = "/__w5_axe_entry.js";
        // 与真实思源宿主对齐的最小基线样式：插件样式不自带 .b3-button 全局底色，
        // 缺失时 Chromium 原生深色按钮 #6b6b6b 会伪造出对比度假红；--text 按钮在宿主为透明底。
        const hostBaseline = `
            html, body { margin: 0; padding: 0; height: 100%; }
            #app-root { width: 100%; height: 100%; }
            .b3-button { box-sizing: border-box; border: 1px solid var(--b3-border-color, #d0d7de); background-color: var(--b3-theme-surface, #f5f5f5); color: var(--b3-theme-on-surface, #444); }
            .b3-button--text { border-color: transparent; background-color: transparent; }
        `;
        const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>小驴管家 · W5-A2 axe</title><style>${hostBaseline}</style></head><body><div id="app-root"></div><script type="module" src="${entryId}"></script></body></html>`;

        server = await createServer({
            root: ROOT,
            configFile: false,
            logLevel: "error",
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
                    name: "w5-axe-harness",
                    enforce: "pre",
                    resolveId(id) {
                        if (id === entryId) return id;
                        return null;
                    },
                    load(id) {
                        if (id !== entryId) return null;
                        return `
                            import { mount, unmount } from "svelte";
                            import "/src/index.scss";
                            import TabPanel from "/src/panels/tab-panel.svelte";
                            import Settings from "/src/panels/settings.svelte";
                            import { defaultSettings } from "/src/core/settings.ts";
                            import { defaultRuntime } from "/src/core/hub/runtime-store.ts";
                            import { setTransport } from "/src/core/siyuan.ts";

                            const zh = ${JSON.stringify(zhMap)};
                            setTransport(async (endpoint) => {
                                if (endpoint === "/api/notebook/lsNotebooks") {
                                    return { code: 0, msg: "", data: { notebooks: [
                                        { id: "20261230000000-nbhome", name: "家庭生活", icon: "", sort: 0, closed: false },
                                    ] } };
                                }
                                if (endpoint === "/api/query/sql") return { code: 0, msg: "", data: [] };
                                if (endpoint === "/api/sqlite/flushTransaction") return { code: 0, msg: "", data: null };
                                return { code: 0, msg: "", data: null };
                            });

                            function buildSettings() {
                                const base = defaultSettings();
                                return {
                                    ...base,
                                    onboarded: true,
                                    members: [
                                        { id: "m1", name: "妈妈", role: "elder", birthday: "1962-05-12", lunarBirthday: false, createdAt: "2026-01-01T00:00:00Z" },
                                        { id: "m2", name: "爸爸", role: "elder", birthday: "1960-09-08", lunarBirthday: false, createdAt: "2026-01-01T00:00:00Z" },
                                        { id: "m3", name: "小明", role: "child", birthday: "2018-03-01", lunarBirthday: false, createdAt: "2026-01-01T00:00:00Z" },
                                    ],
                                    familyAnniversaries: [],
                                    dbRefs: {},
                                };
                            }

                            function buildRuntime() {
                                return {
                                    ...defaultRuntime(),
                                    cache: undefined,
                                };
                            }

                            function buildScan() {
                                return {
                                    reminders: [
                                        {
                                            id: "r1::members.birthday", moduleId: "members", ruleKey: "birthday", rowId: "r1",
                                            memberId: "m1", title: "妈妈生日", dueDate: "2026-12-31", daysLeft: 1,
                                            level: "soon", kind: "anniversary",
                                        },
                                        {
                                            id: "r2::certs.expiry", moduleId: "certs", ruleKey: "expiry", rowId: "r2",
                                            title: "身份证到期", dueDate: "2026-12-20", daysLeft: -10,
                                            level: "overdue", kind: "oneoff",
                                        },
                                    ],
                                    counts: { overdue: 1, soon: 1, lead: 0 },
                                    scannedAt: "2026-12-30T10:00:00Z",
                                    errors: [],
                                    stale: false,
                                    derived: [],
                                    byModule: {},
                                };
                            }

                            function buildPlugin(initialScreen) {
                                const settings = buildSettings();
                                const runtime = buildRuntime();
                                const scan = buildScan();
                                const plugin = {
                                    i18n: zh,
                                    name: "siyuan-home",
                                    settings,
                                    runtime,
                                    scan,
                                    schemaCatalog: {},
                                    hubListeners: new Set(),
                                    activeLedger: "certs",
                                    pendingScreen: initialScreen,
                                    ledgerEpoch: 0,
                                    data: {},
                                    async loadData() { return null; },
                                    async saveData() {},
                                    emitHubChanged() { for (const fn of this.hubListeners) fn(); },
                                    async notifyHubChanged() { this.emitHubChanged(); },
                                    async refreshHub() { return scan; },
                                    async ensureCoreLedgers() { return { created: [], repaired: [], failed: [], skipped: [] }; },
                                    async adoptHistoryLedgers() { return null; },
                                    showTab() {},
                                    showTabDocs() {},
                                    openSetting() {},
                                    setActiveLedger(id) { plugin.activeLedger = id; },
                                    listHandled() { return []; },
                                    async finishOnboarding() {},
                                    async complete() {},
                                    async snooze() {},
                                    async snoozeToDate() {},
                                    async batchSnooze() { return {}; },
                                    async undoBatchSnooze() {},
                                    async mute() {},
                                    async unmute() {},
                                    async restore() {},
                                    async renew() { return null; },
                                    async addMemo() {},
                                    async removeMemo() {},
                                    async updateMemo() {},
                                    async toggleTodaySilent() {},
                                    getDiagnostics() { return {}; },
                                };
                                return plugin;
                            }

                            const root = document.getElementById("app-root");
                            let mounted = null;
                            window.__w5Mount = async (scenario) => {
                                if (mounted) {
                                    try { await unmount(mounted); } catch { /* ignore */ }
                                    mounted = null;
                                }
                                root.replaceChildren();
                                const plugin = buildPlugin(scenario === "settings" ? undefined : scenario);
                                if (scenario === "settings") {
                                    const dialog = document.createElement("div");
                                    dialog.className = "b3-dialog lv-home-panel-dialog";
                                    const container = document.createElement("div");
                                    container.className = "b3-dialog__container";
                                    const content = document.createElement("div");
                                    content.className = "dialog-content";
                                    const target = document.createElement("div");
                                    content.appendChild(target);
                                    container.appendChild(content);
                                    dialog.appendChild(container);
                                    root.appendChild(dialog);
                                    mounted = mount(Settings, { target, props: { plugin, settings: plugin.settings, onClose() {} } });
                                } else {
                                    const target = document.createElement("div");
                                    target.style.width = "100%";
                                    target.style.height = "100%";
                                    root.appendChild(target);
                                    mounted = mount(TabPanel, { target, props: { plugin } });
                                }
                                return true;
                            };
                            window.__w5Unmount = async () => {
                                if (mounted) {
                                    try { await unmount(mounted); } catch { /* ignore */ }
                                    mounted = null;
                                }
                                root.replaceChildren();
                            };
                        `;
                    },
                    configureServer(devServer) {
                        devServer.middlewares.use("/__w5_axe_test.html", (_req, res) => {
                            res.statusCode = 200;
                            res.setHeader("Content-Type", "text/html; charset=utf-8");
                            res.end(html);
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
        const reports: ScenarioReport[] = [];
        const pageErrors: string[] = [];

        const setTheme = async (page: import("playwright").Page, theme: string) => {
            await page.evaluate((nextTheme) => {
                const dark = nextTheme === "dark";
                document.documentElement.setAttribute("data-theme-mode", nextTheme);
                document.documentElement.classList.toggle("dark", dark);
                document.body.setAttribute("data-theme-mode", nextTheme);
                document.body.classList.toggle("b3-theme-dark", dark);
                document.body.classList.toggle("b3-theme-light", !dark);
                document.body.classList.toggle("body--dark", dark);
                document.body.classList.toggle("theme--dark", dark);
                document.documentElement.style.colorScheme = nextTheme;
            }, theme);
        };

        try {
            for (const viewport of VIEWPORTS) {
                const context = await browser.newContext({
                    viewport: { width: viewport.width, height: viewport.height },
                    isMobile: viewport.isMobile,
                    hasTouch: viewport.isMobile,
                    deviceScaleFactor: viewport.isMobile ? 2 : 1,
                });
                const page = await context.newPage();
                page.on("pageerror", (error) => pageErrors.push(`[${viewport.name}] ${String(error)}`));
                await page.goto(`http://127.0.0.1:${port}/__w5_axe_test.html`, { waitUntil: "domcontentloaded" });
                await page.waitForFunction(() => typeof (window as any).__w5Mount === "function", null, { timeout: 30_000 });
                await page.addScriptTag({ path: AXE_PATH });

                for (const theme of THEMES) {
                    for (const scenario of SCENARIOS) {
                        await setTheme(page, theme);
                        await page.evaluate(async (name) => {
                            document.querySelectorAll(".lv-home").forEach((el) => el.setAttribute("data-appearance", document.documentElement.getAttribute("data-theme-mode") || "light"));
                            await (window as any).__w5Mount(name);
                        }, scenario);
                        if (scenario === "settings") {
                            await page.locator(".lv-settings").waitFor({ state: "visible", timeout: 15_000 });
                        } else {
                            await page.locator(".lv-home .lv-tabbar, .lv-home .lv-mobile-bottom-nav").first().waitFor({ state: "visible", timeout: 15_000 });
                            await page.locator(".lv-main-stage > *, .lv-screen").first().waitFor({ state: "visible", timeout: 15_000 });
                        }
                        await page.waitForTimeout(350);
                        const result = await page.evaluate(async () => {
                            const stage = document.querySelector(".lv-home") || document.body;
                            const outcome = await (window as any).axe.run(stage, {
                                resultTypes: ["violations"],
                                rules: { "color-contrast": { enabled: true } },
                            });
                            return outcome.violations.map((violation: any) => ({
                                id: violation.id,
                                impact: violation.impact || "unknown",
                                help: violation.help,
                                nodes: violation.nodes.map((node: any) => ({
                                    target: Array.isArray(node.target) ? node.target.join(" ") : String(node.target || ""),
                                    html: String(node.html || "").slice(0, 240),
                                    failureSummary: String(node.failureSummary || "").slice(0, 400),
                                })),
                            }));
                        });
                        reports.push({ scenario, viewport: viewport.name, theme, violations: result });
                        await page.evaluate(async () => { await (window as any).__w5Unmount?.(); });
                    }
                }
                await context.close();
            }
        } finally {
            await browser?.close().catch(() => {});
            browser = undefined;
        }

        expect(pageErrors).toEqual([]);
        expect(reports).toHaveLength(SCENARIOS.length * VIEWPORTS.length * THEMES.length);

        const blocked: string[] = [];
        for (const report of reports) {
            const blocking = report.violations.filter((violation) => BLOCKING_IMPACTS.has(violation.impact));
            const nonBlocking = report.violations.filter((violation) => !BLOCKING_IMPACTS.has(violation.impact));
            const label = `${report.viewport}/${report.theme}/${report.scenario}`;
            console.log(`${blocking.length === 0 ? "PASS" : "FAIL"} ${label}: critical/serious=${blocking.length} (non-blocking ${nonBlocking.length})`);
            if (blocking.length > 0) {
                const details = blocking.map((violation) =>
                    `  [axe:${violation.impact}] ${violation.id}: ${violation.help} (${violation.nodes.length} node(s))\n` +
                    violation.nodes.slice(0, 4).map((node) => `    target: ${node.target}\n    html: ${node.html}\n    ${node.failureSummary}`).join("\n"),
                ).join("\n");
                blocked.push(`${label}\n${details}`);
            }
        }
        expect(blocked, `axe 发现 critical/serious 违规（必须为 0）：\n${blocked.join("\n")}`).toEqual([]);
    });
});
