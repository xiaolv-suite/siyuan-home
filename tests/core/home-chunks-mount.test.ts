/**
 * 真实浏览器回归：懒分包 IIFE 能在页面里执行、注册，并与主包共用同一套 Svelte 运行时。
 * 覆盖：冷启动不加载 → 按需加载 → 组件真正 mount。
 */
import { describe, it, expect, afterAll } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { createServer, type ViteDevServer } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import { chromium, type Browser } from "playwright";

const ROOT = path.resolve(import.meta.dirname, "../..");

describe("Wave H0 懒分包真实浏览器回归", () => {
    let server: ViteDevServer | undefined;
    let browser: Browser | undefined;

    afterAll(async () => {
        const closeWithin = (start: () => Promise<unknown> | undefined, ms = 5000) => {
            let p: Promise<unknown> | undefined;
            try { p = start(); } catch { return Promise.resolve(); }
            if (!p) return Promise.resolve();
            return Promise.race([
                p.catch(() => undefined),
                new Promise((resolve) => setTimeout(resolve, ms)),
            ]);
        };
        await closeWithin(() => browser?.close());
        await closeWithin(() => server?.close());
    }, 30_000);

    it("冷启动不加载分包；点学业时才下载 home-study.js 并成功 mount StudyEmpty", async () => {
        expect(fs.existsSync(path.join(ROOT, "public/home-study.js"))).toBe(true);
        const entryId = "/__h0_probe.js";
        const html = `<!doctype html><html><body><script type="module" src="${entryId}"></script></body></html>`;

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
                    name: "h0-probe",
                    enforce: "pre",
                    resolveId(id) {
                        if (id === entryId) return id;
                        return null;
                    },
                    load(id) {
                        if (id !== entryId) return null;
                        return `
                            // Svelte 5.61+ 把 DOM operations 初始化改为由编译产物注入的
                            // side-effect import；真实主包由 Svelte 组件编译产物触发，
                            // 这里的合成探针没有编译后的组件，需显式引入以对齐生产运行时初始化。
                            import "svelte/internal/init-operations";
                            import { mount } from "svelte";
                            import { configureHomeChunks, loadHomeChunk, isHomeChunkLoaded } from "/src/core/home-chunks/loader.ts";
                            configureHomeChunks({ base: "/" });
                            const coldStart = isHomeChunkLoaded("study");
                            await new Promise((r) => setTimeout(r, 200));
                            const preRequests = performance.getEntriesByType("resource").filter((e) => /home-.*\.js/.test(e.name)).length;
                            const chunk = await loadHomeChunk("study");
                            const quick = await loadHomeChunk("quick-flow");
                            const target = document.createElement("div");
                            document.body.appendChild(target);
                            mount(chunk.StudyEmpty, {
                                target,
                                props: { kind: "loading", t: (k) => k },
                            });
                            window.__h0 = {
                                coldStart,
                                preRequests,
                                mounted: target.innerHTML.length > 0,
                                html: target.innerHTML.slice(0, 200),
                                hasScreen: typeof chunk.StudyScreen === "function",
                                hasDefault: typeof chunk.default === "function",
                                hasQuick: typeof quick.QuickCapture === "function" && typeof quick.QuickEventFlow === "function",
                            };
                        `;
                    },
                },
                svelte(),
            ],
        });
        (server.middlewares as any).stack.unshift({
            route: "",
            handle: (req: any, res: any, next: any) => {
                if (req.url === "/" || req.url === "/index.html") {
                    res.setHeader("Content-Type", "text/html; charset=utf-8");
                    res.end(html);
                    return;
                }
                next();
            },
        });
        await server.listen();
        const port = (server.httpServer?.address() as any)?.port;
        expect(port).toBeTruthy();

        browser = await chromium.launch();
        const page = await browser.newPage();
        const errors: string[] = [];
        page.on("pageerror", (err) => {
            errors.push(String(err));
            console.error("[home-chunks-mount] pageerror:", String(err));
        });
        page.on("console", (msg) => {
            if (msg.type() === "error") {
                errors.push(msg.text());
                console.error("[home-chunks-mount] console.error:", msg.text());
            }
        });
        const requested: string[] = [];
        page.on("request", (req) => {
            if (/home-.*\.js/.test(req.url())) requested.push(req.url());
        });
        page.on("requestfailed", (req) => {
            console.error("[home-chunks-mount] requestfailed:", req.url(), req.failure()?.errorText);
        });
        await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "domcontentloaded" });
        await page.waitForFunction(() => Boolean((window as any).__h0), null, { timeout: 20_000 })
            .catch((error) => {
                console.error("[home-chunks-mount] timeout diagnostics:", JSON.stringify({ errors, requested }));
                throw error;
            });
        const result = await page.evaluate(() => (window as any).__h0);
        expect(errors).toEqual([]);
        expect(result.coldStart).toBe(false);
        expect(result.preRequests).toBe(0);
        expect(result.mounted).toBe(true);
        expect(result.html).toContain("lv-");
        expect(result.hasScreen).toBe(true);
        expect(result.hasDefault).toBe(true);
        expect(result.hasQuick).toBe(true);
        expect(requested.some((u) => u.includes("home-study.js"))).toBe(true);
        expect(requested.some((u) => u.includes("home-quick-flow.js"))).toBe(true);
    }, 60_000);
});
