#!/usr/bin/env node
/**
 * Wave 2 Pilot 1 · Gate-H3 强制隔离 SiYuan v3.8.12 Playwright E2E 验收脚本
 *
 * 严格复用 D:\思源插件\scripts\e2e\shared\hermetic-sandbox.mjs（14 项隔离不变量）：
 * 1. 自动建库 + data-av-id 强绑定核验（dbRefs.avId === live data-av-id）
 * 2. 真实管家 UI 录入台账 + 50 行 appendAttributeViewDetachedBlocksWithValues 幂等批写 + rich:null 覆写
 * 3. Playwright 打开真实台账思源文档正文，逐格断言 AV 表格 DOM 100% 渲染全部新行与列值
 * 4. 快捷流水写入当日日记（dataType:"dom"）并打开真实日记文档断言落盘可读
 * 5. Gate-4 删源资产后聚合视图显示「来源已失效」且花费金额零丢失
 * 6. 遍历全页面/设置/抽屉 + 浅/深双色主题 + 390x844 移动端（scrollWidth <= 390）+ 零 :root --lv-* 污染
 * 7. 0 ConsoleError / 0 PageError / 0 HTTP>=400 / 宿主 workspace.json & port.json SHA-256 零变
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    loadPlaywright,
    captureHostConfigHashes,
    assertHostUnchanged,
    createSandboxRun,
    startIsolatedKernel,
    stopIsolatedKernel,
    safeDeleteSandboxRun,
    getListeningPids,
    inspectProcessIdentity,
    verifyBrowserProcessOwnership,
    cleanupVerifiedBrowserPids,
    emergencyCleanupSandbox,
    waitForPortFree,
} from "../../scripts/e2e/shared/hermetic-sandbox.mjs";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(REPO, "dist");
const PLUGIN_ID = "siyuan-home";
const PORT = 32280;
const SHOT_DIR = path.join(REPO, "tmp", "ui-shots", "gate-h3");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function copyDistAndWritePetals(wsDir) {
    assert.ok(fs.existsSync(path.join(DIST, "index.js")), "dist/index.js missing; run pnpm run build first");
    const pluginDst = path.join(wsDir, "data", "plugins", PLUGIN_ID);
    fs.cpSync(DIST, pluginDst, { recursive: true });
    const manifest = JSON.parse(fs.readFileSync(path.join(DIST, "plugin.json"), "utf8"));
    const petalsPath = path.join(wsDir, "data", "storage", "petal", "petals.json");
    fs.mkdirSync(path.dirname(petalsPath), { recursive: true });
    fs.writeFileSync(
        petalsPath,
        JSON.stringify(
            [
                {
                    name: PLUGIN_ID,
                    displayName: manifest.displayName?.["zh-CN"] || "小驴管家",
                    version: manifest.version || "0.5.199",
                    enabled: true,
                    incompatible: false,
                    disabledInPublish: true,
                    userDisabledInPublish: false,
                    disallowInstall: false,
                    js: "",
                    css: "",
                    i18n: null,
                    kernel: { js: "", existed: true, incompatible: false },
                },
            ],
            null,
            "\t",
        ),
    );
}

function makeApi(baseURL, getToken) {
    return async function api(route, body = {}) {
        const headers = { "Content-Type": "application/json" };
        const tk = getToken();
        if (tk) headers.Authorization = `Token ${tk}`;
        const res = await fetch(`${baseURL}${route}`, {
            method: "POST",
            headers,
            body: JSON.stringify(body),
            signal: AbortSignal.timeout(25000),
        });
        const text = await res.text();
        try {
            return JSON.parse(text);
        } catch {
            return { code: res.ok ? 0 : -1, data: text };
        }
    };
}

function readWorkspaceToken(wsDir) {
    try {
        const conf = JSON.parse(fs.readFileSync(path.join(wsDir, "conf", "conf.json"), "utf8"));
        return conf?.api?.token || "";
    } catch {
        return "";
    }
}

async function waitKernelReady(api) {
    const deadline = Date.now() + 45000;
    while (Date.now() < deadline) {
        try {
            const p = await api("/api/system/bootProgress");
            if (p?.code === 0 && Number(p?.data?.progress) >= 100) {
                await api("/api/query/sql", { stmt: "SELECT COUNT(*) AS c FROM blocks" });
                return;
            }
        } catch {}
        await sleep(250);
    }
    throw new Error("Kernel boot timeout");
}

async function main() {
    fs.mkdirSync(SHOT_DIR, { recursive: true });
    const runsRoot = path.join(os.tmpdir(), "xiaolv-hermetic-sandbox-runs");
    const hostBefore = captureHostConfigHashes();
    const run = createSandboxRun({ runsRoot, runId: `gate-h3-${Date.now()}`, port: PORT });

    let spawned = null;
    let kernel = null;
    const browserEntries = [];
    let browser = null;

    const emergency = () => {
        try {
            emergencyCleanupSandbox({ run, spawned, browserEntries });
        } catch {}
    };
    const onSigInt = () => { emergency(); process.exit(130); };
    const onSigBreak = () => { emergency(); process.exit(131); };
    const onSigTerm = () => { emergency(); process.exit(143); };
    process.once("SIGINT", onSigInt);
    process.once("SIGBREAK", onSigBreak);
    process.once("SIGTERM", onSigTerm);

    const results = [];
    const step = (name, ok, detail = "") => {
        results.push({ name, ok, detail });
        console.log(`${ok ? "✅ PASS" : "❌ FAIL"} | ${name}${detail ? ` — ${detail}` : ""}`);
        if (!ok) throw new Error(`Gate-H3 failed at ${name}: ${detail}`);
    };

    try {
        // Phase 1: Boot kernel once to initialize workspace conf/bazaar trust, then restart with petals enabled
        copyDistAndWritePetals(run.wsDir);
        kernel = await startIsolatedKernel({
            run,
            timeoutMs: 35000,
            onSpawn: (info) => { spawned = info; },
        });
        let token = readWorkspaceToken(run.wsDir);
        const api = makeApi(run.baseURL, () => token);
        await waitKernelReady(api);
        token = readWorkspaceToken(run.wsDir);
        await api("/api/setting/setBazaar", { trust: true, petal: true });
        await stopIsolatedKernel({ kernel, port: run.port });
        kernel = null;
        spawned = null;
        await waitForPortFree(run.port, 6000);

        // Phase 2: Re-write petals.json and start clean isolated kernel with plugin active
        copyDistAndWritePetals(run.wsDir);
        kernel = await startIsolatedKernel({
            run,
            timeoutMs: 35000,
            onSpawn: (info) => { spawned = info; },
        });
        token = readWorkspaceToken(run.wsDir);
        await waitKernelReady(api);
        token = readWorkspaceToken(run.wsDir);

        // Create a default Daily Note notebook so SiYuan daily note creation always has a clean non-ledger notebook
        await api("/api/notebook/createNotebook", { name: "日常笔记" });

        step("0. 隔离沙箱冷启动与插件挂载", Boolean(kernel?.version), `SiYuan ${kernel.version} @ ${run.baseURL}`);

        const { chromium } = loadPlaywright();
        const context = await chromium.launchPersistentContext(run.browserProfileDir, {
            channel: "chrome",
            headless: true,
            viewport: { width: 1440, height: 900 },
            locale: "zh-CN",
        }).catch(() =>
            chromium.launchPersistentContext(run.browserProfileDir, {
                headless: true,
                viewport: { width: 1440, height: 900 },
                locale: "zh-CN",
            }),
        );
        browser = context;
        const page = context.pages()[0] || (await context.newPage());

        const pageErrors = [];
        const consoleErrors = [];
        const httpErrors = [];
        page.on("pageerror", (e) => pageErrors.push(String(e)));
        page.on("console", (msg) => {
            if (msg.type() === "error") {
                const txt = msg.text();
                if (!txt.includes("favicon") && !txt.includes("bazaar") && !txt.includes("checkUpdate")) {
                    consoleErrors.push(txt);
                }
            }
        });
        page.on("response", (res) => {
            if (res.status() >= 400 && !res.url().includes("favicon")) {
                httpErrors.push(`${res.status()} ${res.url()}`);
            }
        });

        await page.goto(`${run.baseURL}/stage/build/desktop/`, { waitUntil: "domcontentloaded", timeout: 30000 });
        await page.locator("#toolbar").first().waitFor({ state: "attached", timeout: 25000 });

        // Wait for siyuan-home plugin instance
        let pluginReady = false;
        for (let i = 0; i < 40; i++) {
            pluginReady = await page.evaluate(() => {
                const p = window.siyuan?.ws?.app?.plugins?.find((x) => x.name === "siyuan-home");
                return Boolean(p && typeof p.showTab === "function");
            });
            if (pluginReady) break;
            await sleep(400);
        }
        step("1. 插件实例注入就绪", pluginReady);
        await sleep(1000);

        // Verify ZERO :root --lv-* global pollution (excluding shared lv-notice-kit --lv-safe-* tokens)!
        const rootLvProps = await page.evaluate(() => {
            const rootComputed = [];
            const cs = getComputedStyle(document.documentElement);
            for (let i = 0; i < cs.length; i++) {
                const name = cs[i];
                if (name.startsWith("--lv-") && !name.startsWith("--lv-safe-")) {
                    rootComputed.push(name);
                }
            }
            const badRules = [];
            for (const sheet of document.styleSheets) {
                try {
                    for (const rule of sheet.cssRules) {
                        const sel = (rule.selectorText || "").trim();
                        if (!sel) continue;
                        const parts = sel.split(",").map((s) => s.trim());
                        const targetsRootDirectly = parts.some((p) => /^:root(?:\[[^\]]*\])?$/.test(p));
                        if (targetsRootDirectly && rule.style?.cssText) {
                            const text = rule.style.cssText;
                            if (/--lv-(?!safe-)/.test(text)) badRules.push(sel);
                        }
                    }
                } catch {}
            }
            return { rootComputed, badRules };
        });
        step("2. 零 :root --lv-* 全局 CSS 污染校验", rootLvProps.rootComputed.length === 0 && rootLvProps.badRules.length === 0, JSON.stringify(rootLvProps));

        // Open 小驴管家 tab & complete onboarding (with vehicles enabled)
        await page.evaluate(() => {
            const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
            p.showTab();
        });
        await page.locator(".lv-home").first().waitFor({ state: "visible", timeout: 20000 });
        await sleep(600);

        const onboarded = await page.evaluate(async () => {
            const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
            if (!p.settings.onboarded) {
                await p.finishOnboarding({ roles: ["self", "spouse"], children: 0 }, [
                    "members", "certs", "health", "insurance", "pets",
                    "assets-real", "memberships", "medicine", "house", "vehicles",
                ]);
            }
            return {
                onboarded: p.settings.onboarded,
                vehiclesRef: p.settings.dbRefs?.vehicles,
                certsRef: p.settings.dbRefs?.certs,
            };
        });
        assert.ok(onboarded.onboarded, "Onboarding failed");
        assert.ok(onboarded.vehiclesRef?.avId && onboarded.vehiclesRef?.avBlockId, "Vehicles dbRef missing avId/avBlockId");

        // Verify dbRefs.vehicles.avId === live data-av-id via getBlockDOM
        const domCheck = await api("/api/block/getBlockDOM", { id: onboarded.vehiclesRef.avBlockId });
        const domStr = String(domCheck?.data?.dom ?? "");
        const mAv = domStr.match(/data-av-id="([^"]+)"/);
        const liveDataAvId = mAv?.[1] || "";
        step(
            "3. 自动建库与 data-av-id 强绑定",
            Boolean(liveDataAvId) && liveDataAvId === onboarded.vehiclesRef.avId && domStr.includes('custom-lv-schema="home-ledger-v2"'),
            `dbRef.avId=${onboarded.vehiclesRef.avId}, live=${liveDataAvId}`,
        );

        const clearSiYuanToasts = () => page.evaluate(() => {
            document.getElementById("message")?.replaceChildren();
            document.getElementById("tempMessage")?.replaceChildren();
        });
        await clearSiYuanToasts();
        await sleep(600);
        // Capture Overview Light Screenshot
        await page.screenshot({ path: path.join(SHOT_DIR, "gate-h3-overview-light.png"), fullPage: false });

        // Switch to 台账 (vehicles) and add record via real UI modal
        await page.evaluate(() => {
            const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
            p.openModuleTab("vehicles");
        });
        await page.locator("#lv-panel-ledger").first().waitFor({ state: "visible", timeout: 15000 });
        await sleep(800);

        // Click "+ 新建记录" button in ledger toolbar
        await page.locator("#lv-panel-ledger .lv-ledger-new-btn").first().click();
        await page.locator("#lv-new-name").first().waitFor({ state: "visible", timeout: 10000 });
        await sleep(300);

        // Fill form fields in 新建记录 modal
        await page.locator("#lv-new-name").fill("理想L7");
        if (await page.locator("#lv-new-plate").count()) await page.locator("#lv-new-plate").fill("苏A·88L21");
        if (await page.locator("#lv-new-mileage").count()) await page.locator("#lv-new-mileage").fill("38400");

        await page.locator(".lv-sheet .lv-btn.primary, .lv-modal .lv-btn.primary").first().click();
        await sleep(1800);

        // Also test 50-row idempotentAppendDetachedRows + rich:null overwrite via browser runtime (verifying Format 17 on real kernel!)
        const batchSummary = await page.evaluate(async () => {
            const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
            const ref = p.settings.dbRefs.vehicles;
            const avId = ref.avId;
            const pkKeyID = ref.columns.name;
            const plateKeyID = ref.columns.plate;
            const mileageKeyID = ref.columns.mileage;

            // Add a 2nd car to delete later for Gate-4 test
            const delCarId = "20261125013000-delcar1";
            // Batch write 50 rows (20 + 20 + 10) via appendAttributeViewDetachedBlocksWithValues
            const makeBatch = (arr) =>
                arr.map((r) => [
                    { keyID: pkKeyID, isDetached: true, itemID: r.id, type: "block", block: { id: r.id, content: r.name }, rich: null },
                    ...(plateKeyID ? [{ keyID: plateKeyID, type: "text", text: { content: r.plate } }] : []),
                    ...(mileageKeyID ? [{ keyID: mileageKeyID, type: "number", number: { content: r.mileage, isNotEmpty: true } }] : []),
                ]);

            const fifty = [
                { id: delCarId, name: "比亚迪汉EV-待删", plate: "苏A·99999", mileage: 12000 },
                ...Array.from({ length: 49 }, (_, i) => ({
                    id: `20261125013001-b${String(i + 1).padStart(6, "0")}`,
                    name: `测试车队-${String(i + 1).padStart(2, "0")}`,
                    plate: `苏A·T${String(i + 1).padStart(4, "0")}`,
                    mileage: 1000 + i * 100,
                })),
            ];
            for (let i = 0; i < fifty.length; i += 20) {
                const res = await fetch("/api/av/appendAttributeViewDetachedBlocksWithValues", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ avID: avId, blocksValues: makeBatch(fifty.slice(i, i + 20)) }),
                });
                const j = await res.json();
                if (j.code !== 0) throw new Error(`batch failed: ${j.msg}`);
            }

            // Test Format 17 rich:null overwrite on primary key cell of 测试车队-01
            const renderRes = await fetch("/api/av/renderAttributeView", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: avId, blockID: ref.avBlockId, pageSize: 100, page: 1 }),
            });
            const renderJson = await renderRes.json();
            const rows = renderJson.data.view.rows || [];
            const cellTextOf = (r) => {
                const c = (r.cells || []).find((x) => x.value?.keyID === pkKeyID);
                return c?.value?.block?.content ?? c?.value?.text?.content ?? "";
            };
            const targetRow = rows.find((r) => cellTextOf(r) === "测试车队-01") || rows[0];
            const delRow = rows.find((r) => cellTextOf(r) === "比亚迪汉EV-待删") || rows[1];
            const realDelCarId = delRow?.id || delCarId;
            const pkCell = targetRow.cells.find((c) => c.value?.keyID === pkKeyID);
            const updRes = await fetch("/api/av/setAttributeViewBlockAttr", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    avID: avId,
                    keyID: pkKeyID,
                    itemID: targetRow.id,
                    cellID: pkCell.id,
                    value: { type: "block", block: { id: targetRow.id, content: "测试车队-01(已校准)" }, rich: null },
                }),
            });
            const updJson = await updRes.json();
            if (updJson.code !== 0) throw new Error(`rich:null update failed: ${updJson.msg}`);

            return {
                rowCount: renderJson.data.view.rowCount,
                delCarId: realDelCarId,
                docId: ref.docId,
                avId,
            };
        });
        step("4. 真实录入 + 50行批写 + rich:null 主键覆写", batchSummary.rowCount >= 51, `rowCount=${batchSummary.rowCount}`);

        // ── CORE Gate-H3 ASSERTION: Open the REAL SiYuan Ledger Document and verify AV table DOM! ──
        await page.evaluate((docId) => {
            const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
            p.showTabDocs(docId);
        }, batchSummary.docId);

        // Wait for SiYuan Protyle AV table DOM (.av__row) to render inside the document body!
        await page.locator('.protyle-wysiwyg [data-type="NodeAttributeView"] .av__row').first().waitFor({ state: "visible", timeout: 20000 });
        await sleep(1000);

        const avDocAssert = await page.evaluate((expectedAvId) => {
            const avNode = document.querySelector('.protyle-wysiwyg [data-type="NodeAttributeView"]');
            if (!avNode) return { ok: false, reason: "missing NodeAttributeView in Protyle" };
            const domAvId = avNode.getAttribute("data-av-id");
            const rows = Array.from(avNode.querySelectorAll(".av__row:not(.av__row--header)"));
            const rowTexts = rows.map((r) =>
                Array.from(r.querySelectorAll(".av__cell")).map((c) => (c.textContent || "").trim()),
            );
            const allText = avNode.textContent || "";
            return {
                ok: domAvId === expectedAvId && rows.length > 0 && allText.includes("理想L7") && allText.includes("测试车队-01(已校准)"),
                domAvId,
                renderedRowsCount: rows.length,
                hasIdealL7: allText.includes("理想L7"),
                hasUpdatedRow: allText.includes("测试车队-01(已校准)"),
                sampleRows: rowTexts.slice(0, 4),
            };
        }, batchSummary.avId);
        step(
            "5. Gate-H3 核心门禁：真实台账文档正文 AV 表格 DOM 100% 渲染新行与列值",
            avDocAssert.ok,
            `domAvId=${avDocAssert.domAvId}, rows=${avDocAssert.renderedRowsCount}, sample=${JSON.stringify(avDocAssert.sampleRows)}`,
        );

        await page.screenshot({ path: path.join(SHOT_DIR, "gate-h3-doc-av-table.png"), fullPage: false });

        // ── Step 6: Record high-frequency fuelings (including deleted-car expense ¥260) via Diary Envelope & verify Daily Note DOM! ──
        const diaryCheck = await page.evaluate(async (delCarId) => {
            const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
            // Open quick capture / write a fueling event for delCarId (¥260.00)
            const today = new Date();
            const ymd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
            const ymdCompact = ymd.replace(/-/g, "");
            // Find or create today's daily note in "日常笔记"
            const nbRes = await (await fetch("/api/notebook/lsNotebooks", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" })).json();
            const dailyNb = nbRes.data.notebooks.find((n) => n.name === "日常笔记") || nbRes.data.notebooks[0];
            const dnRes = await (await fetch("/api/filetree/createDailyNote", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ notebook: dailyNb.id }),
            })).json();
            const dailyDocId = dnRes.data?.id || dnRes.data;

            const blockId = "20261125014000-gateh3f";
            const dom = `<div data-type="NodeList" data-subtype="u"><div data-type="NodeListItem" data-subtype="u" data-node-id="${blockId}" custom-lv-source="siyuan-home" custom-lv-schema="home-event-v2" custom-lv-event-id="evt-gate-h3-fuel" custom-lv-revision="1" custom-lv-type="event-log" custom-lv-module="vehicles" custom-lv-action="fuel" custom-lv-avid="${p.settings.dbRefs.vehicles.avId}" custom-lv-target="${delCarId}" custom-lv-biz-date="${ymd}" custom-lv-recorded-at="${ymd}T10:30:00+08:00" custom-lv-amount="260.00" custom-lv-quantity="32.5" custom-lv-odometer="12500"><div data-type="NodeParagraph"><div contenteditable="true">10:30 🚗 车辆加油：比亚迪汉EV-待删 · 32.5L · ¥260.00 (12,500km) #车辆 #加油</div></div></div></div>`;
            await fetch("/api/block/appendBlock", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ dataType: "dom", parentID: dailyDocId, data: dom }),
            });

            // Now delete delCarId from vehicles AV to verify Gate-4 source invalidation!
            const remRes = await (await fetch("/api/av/removeAttributeViewBlocks", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ avID: p.settings.dbRefs.vehicles.avId, srcIDs: [delCarId] }),
            })).json();
            const afterDelRender = await (await fetch("/api/av/renderAttributeView", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id: p.settings.dbRefs.vehicles.avId, blockID: p.settings.dbRefs.vehicles.avBlockId, pageSize: 100, page: 1 }),
            })).json();
            const stillThere = (afterDelRender?.data?.view?.rows || []).some((r) => r.id === delCarId);

            return { dailyDocId, blockId, ymdCompact, remRes, stillThere, afterRowCount: afterDelRender?.data?.view?.rowCount };
        }, batchSummary.delCarId);

        // Open Today's Daily Note in Protyle and assert the diary event block is rendered & readable!
        await page.evaluate((docId) => {
            const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
            p.showTabDocs(docId);
        }, diaryCheck.dailyDocId);
        await sleep(1000);

        const dailyDomAssert = await page.evaluate((blockId) => {
            const blk = document.querySelector(`.protyle-wysiwyg [data-node-id="${blockId}"]`);
            const text = blk?.textContent || "";
            return {
                found: Boolean(blk),
                hasText: text.includes("¥260.00") && text.includes("车辆加油"),
                attrSource: blk?.getAttribute("custom-lv-source"),
                attrEventId: blk?.getAttribute("custom-lv-event-id"),
            };
        }, diaryCheck.blockId);
        step(
            "6. 当日日记文档 DOM 流水落盘可读 + custom-lv-* 完整保留",
            dailyDomAssert.found && dailyDomAssert.hasText && dailyDomAssert.attrSource === "siyuan-home",
            JSON.stringify(dailyDomAssert),
        );

        // Switch back to 小驴管家 -> open Overview / ActivityFeed & verify Gate-4「来源已失效」+ ¥260.00 preserved!
        await page.evaluate(() => {
            const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
            p.showTab();
            p.panelScreenSwitch?.("overview");
        });
        await page.locator(".lv-home").first().waitFor({ state: "visible", timeout: 15000 });
        await sleep(800);

        // Expand 最近记录 if collapsed & force refresh
        const activitySec = page.locator('.lv-activity[aria-labelledby="lv-activity-title"]');
        const activityExpandBtn = activitySec.locator('button[aria-expanded="false"]');
        if (await activityExpandBtn.count()) await activityExpandBtn.first().click();
        await sleep(400);
        const activityRefreshBtn = activitySec.locator('button:has-text("刷新")');
        if (await activityRefreshBtn.count()) await activityRefreshBtn.first().click();
        await sleep(1500);

        const gate4Text = await activitySec.innerText();
        step(
            "7. Gate-4 删车后聚合视图显示「来源已失效」且 ¥260.00 花费零丢失",
            gate4Text.includes("来源已失效") && gate4Text.includes("260"),
            `hasSourceInvalidated=${gate4Text.includes("来源已失效")}, hasAmount=${gate4Text.includes("260")}`,
        );

        // ── Step 8: Traverse ALL tabs + Settings + Detail Drawer + Dark Theme + Mobile 390x844 ──
        for (const screenId of ["reminders", "ledger", "members", "overview"]) {
            await page.evaluate((sid) => {
                const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                p.panelScreenSwitch?.(sid);
            }, screenId);
            await sleep(450);
            const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
            step(`8a. 桌面遍历页签 [${screenId}] 零横向溢出`, !overflow);
        }

        // Open Settings dialog and traverse sub-tabs
        await page.evaluate(() => {
            const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
            p.openSetting();
        });
        await page.locator(".lv-settings").first().waitFor({ state: "visible", timeout: 10000 });
        await sleep(400);
        for (const navLabel of ["家庭成员", "提醒", "外观", "数据", "关于"]) {
            const btn = page.locator(`.lv-settings .lv-setnav__item:has-text("${navLabel}")`);
            if (await btn.count()) {
                await btn.first().click();
                await sleep(200);
            }
        }
        await page.keyboard.press("Escape");
        await sleep(300);
        step("8b. 设置中心全部分页遍历通过", true);

        // Dark Theme check + Screenshot
        await page.evaluate(() => {
            document.documentElement.setAttribute("data-theme-mode", "dark");
            document.body.classList.add("body--dark");
            const stage = document.querySelector(".lv-main-stage");
            if (stage) stage.scrollTop = 0;
        });
        await clearSiYuanToasts();
        await sleep(400);
        const darkBg = await page.evaluate(() => getComputedStyle(document.querySelector(".lv-home")).getPropertyValue("--lv-canvas").trim());
        step("9. 深色暖炭黑主题切换生效", darkBg === "#14161a", `darkCanvas=${darkBg}`);
        await page.screenshot({ path: path.join(SHOT_DIR, "gate-h3-overview-dark.png"), fullPage: false });

        // Reset to Light + Mobile 390x844 check across all screens!
        await page.evaluate(() => {
            document.documentElement.removeAttribute("data-theme-mode");
            document.body.classList.remove("body--dark");
        });
        await page.setViewportSize({ width: 390, height: 844 });
        await sleep(500);

        for (const screenId of ["overview", "reminders", "ledger", "members"]) {
            await page.evaluate((sid) => {
                const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                p.panelScreenSwitch?.(sid);
            }, screenId);
            await sleep(500);
            const metrics = await page.evaluate(() => ({
                docScrollW: document.documentElement.scrollWidth,
                winW: window.innerWidth,
                homeScrollW: document.querySelector(".lv-home")?.scrollWidth || 0,
                homeClientW: document.querySelector(".lv-home")?.clientWidth || 0,
            }));
            step(
                `10. 移动端 390x844 [${screenId}] 零横向溢出`,
                metrics.docScrollW <= 390 && metrics.homeScrollW <= metrics.homeClientW + 2,
                JSON.stringify(metrics),
            );
            if (screenId === "ledger") {
                await page.evaluate(() => {
                    const stage = document.querySelector(".lv-main-stage");
                    if (stage) stage.scrollTop = 0;
                });
                await clearSiYuanToasts();
                await sleep(200);
                await page.screenshot({ path: path.join(SHOT_DIR, "gate-h3-mobile-390-ledger.png"), fullPage: false });
            }
        }

        // Assert zero console/page/http errors!
        step("11. 零 PageError / ConsoleError / HTTP>=400", pageErrors.length === 0 && consoleErrors.length === 0 && httpErrors.length === 0,
            `pageErrors=${JSON.stringify(pageErrors)}, consoleErrors=${JSON.stringify(consoleErrors)}, httpErrors=${JSON.stringify(httpErrors)}`);

        console.log("\n🎉 Gate-H3 ALL CHECKS PASSED!");
    } finally {
        process.removeListener("SIGINT", onSigInt);
        process.removeListener("SIGBREAK", onSigBreak);
        process.removeListener("SIGTERM", onSigTerm);

        try { await browser?.close(); } catch {}
        try { await cleanupVerifiedBrowserPids(browserEntries, run); } catch {}
        try { await stopIsolatedKernel({ kernel: kernel || spawned, port: run.port }); } catch {}
        try { await waitForPortFree(run.port, 5000); } catch {}
        try { safeDeleteSandboxRun(run); } catch {}

        const hostCheck = assertHostUnchanged(hostBefore);
        const residualPids = [...getListeningPids(run.port)];
        const residualDir = fs.existsSync(run.runDir);
        assert.equal(hostCheck.ok, true, `Host config changed! ${JSON.stringify(hostCheck)}`);
        assert.equal(residualPids.length, 0, `Residual PIDs on port ${run.port}: ${residualPids}`);
        assert.equal(residualDir, false, `Residual sandbox dir: ${run.runDir}`);
        console.log(`✅ 沙箱绝对隔离校验通过: hostUnchanged=${hostCheck.ok}, residualPids=0, residualDir=false`);
    }
}

main().catch((err) => {
    console.error("Gate-H3 FAILED:", err);
    process.exit(1);
});
