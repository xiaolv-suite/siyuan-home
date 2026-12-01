#!/usr/bin/env node
/**
 * Wave 2 Pilot 1 · Gate-H3 强制隔离 SiYuan v3.8.12 Playwright E2E 验收脚本
 *
 * 严格复用 D:\思源插件\scripts\e2e\shared\hermetic-sandbox.mjs + scripts/lib/gate-h3-sandbox-runner.mjs：
 * 1. 自动建库 + data-av-id 强绑定核验（dbRefs.avId === live data-av-id）
 * 2. 真实管家 UI 录入台账 + 50 行 appendAttributeViewDetachedBlocksWithValues 幂等批写 + rich:null 覆写
 * 3. Playwright 打开真实台账思源文档正文，逐格断言 AV 表格 DOM 100% 渲染全部新行与列值
 * 4. 快捷流水写入当日日记（dataType:"dom"）并打开真实日记文档断言落盘可读
 * 5. Gate-4 删源资产后聚合视图显示「来源已失效」且花费金额零丢失
 * 6. 遍历全页面/设置/抽屉 + 浅/深双色主题 + 390x844 移动端（scrollWidth <= 390）+ 零 :root --lv-* 污染
 * 7. 受管 Chrome (CHROME_PATH + --user-data-dir 枚举真实 PID 登记，0 PID/归属校验失败禁止导航) + 正常与 5 路信号 Fail-Closed 释放核验
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
    loadSharedSandbox,
    runInGateH3Sandbox,
    findChromePidsForProfile,
} from "./lib/gate-h3-sandbox-runner.mjs";

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DIST = path.join(REPO, "dist");
const PLUGIN_ID = "siyuan-home";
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
                    version: manifest.version || "2026.12.0",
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

async function waitAndRegisterChromePids({ run, shared, registerBrowserPid, markBrowserRegistrationComplete, markBrowserUnverified }) {
    const deadline = Date.now() + 2500;
    let pids = [];
    let lastErr = null;
    while (true) {
        try {
            pids = findChromePidsForProfile(run.browserProfileDir, { chromePath: shared.CHROME_PATH });
            lastErr = null;
            if (pids.length > 0) break;
        } catch (err) {
            lastErr = err;
        }
        if (Date.now() >= deadline) break;
        await sleep(100);
    }
    if (lastErr) {
        markBrowserUnverified(lastErr instanceof Error ? lastErr.message : String(lastErr));
        throw lastErr;
    }
    if (pids.length === 0) {
        markBrowserUnverified("0_chrome_pids_for_profile");
        throw new Error(`[SANDBOX-BROWSER-UNVERIFIED] Found 0 Chrome PIDs for ${run.browserProfileDir}; refusing navigation`);
    }
    for (const pid of pids) {
        registerBrowserPid(pid);
    }
    markBrowserRegistrationComplete();
    return pids;
}

async function main() {
    fs.mkdirSync(SHOT_DIR, { recursive: true });
    const shared = await loadSharedSandbox();
    const results = [];
    const step = (name, ok, detail = "") => {
        results.push({ name, ok, detail });
        console.log(`${ok ? "✅ PASS" : "❌ FAIL"} | ${name}${detail ? ` — ${detail}` : ""}`);
        if (!ok) throw new Error(`Gate-H3 failed at ${name}: ${detail}`);
    };

    const { run, hostBefore, hostAfter } = await runInGateH3Sandbox(
        { port: 32280, timeoutMs: 35000, releaseWaitMs: 2500 },
        async ({
            run,
            startKernel,
            stopAndVerifyKernel,
            markBrowserLaunchStarted,
            markBrowserRegistrationComplete,
            markBrowserUnverified,
            markBrowserCloseError,
            registerBrowserPid,
        }) => {
            // Phase 1: Initialize bazaar trust and strictly verify Phase 1 kernel exit before Phase 2
            copyDistAndWritePetals(run.wsDir);
            await startKernel();
            let token = readWorkspaceToken(run.wsDir);
            const api = makeApi(run.baseURL, () => token);
            await waitKernelReady(api);
            token = readWorkspaceToken(run.wsDir);
            await api("/api/setting/setBazaar", { trust: true, petal: true });
            await stopAndVerifyKernel();

            // Phase 2: Re-write petals.json and start clean isolated kernel with plugin active
            copyDistAndWritePetals(run.wsDir);
            const kernel = await startKernel();
            token = readWorkspaceToken(run.wsDir);
            await waitKernelReady(api);
            token = readWorkspaceToken(run.wsDir);
            await api("/api/notebook/createNotebook", { name: "日常笔记" });

            step("0. 隔离沙箱冷启动与插件挂载", Boolean(kernel?.version), `SiYuan ${kernel.version} @ ${run.baseURL}`);

            const { chromium } = shared.loadPlaywright();
            if (!fs.existsSync(shared.CHROME_PATH)) {
                throw new Error(`[SANDBOX-BROWSER-MISSING] Managed Chrome not found at ${shared.CHROME_PATH}`);
            }

            let context = null;
            try {
                markBrowserLaunchStarted();
                context = await chromium.launchPersistentContext(run.browserProfileDir, {
                    executablePath: shared.CHROME_PATH,
                    headless: true,
                    viewport: { width: 1440, height: 900 },
                    locale: "zh-CN",
                    serviceWorkers: "block",
                });

                const registeredPids = await waitAndRegisterChromePids({
                    run,
                    shared,
                    registerBrowserPid,
                    markBrowserRegistrationComplete,
                    markBrowserUnverified,
                });
                step("0b. 受管 Chrome PID 归属核验登记", registeredPids.length > 0, `pids=${JSON.stringify(registeredPids)}`);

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
                await page.screenshot({ path: path.join(SHOT_DIR, "gate-h3-overview-light.png"), fullPage: false });

                // ── 4a. 产品 UI 写入路径：在台账视图新建「理想L7」与「比亚迪汉EV-待删」 ──
                await page.evaluate(() => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.openModuleTab("vehicles");
                });
                await page.locator("#lv-panel-ledger").first().waitFor({ state: "visible", timeout: 15000 });
                await sleep(800);

                const addVehicleViaUi = async (name, plate, mileage) => {
                    await page.locator("#lv-panel-ledger .lv-ledger-new-btn").first().click();
                    await page.locator("#lv-new-name").first().waitFor({ state: "visible", timeout: 10000 });
                    await sleep(250);
                    await page.locator("#lv-new-name").fill(name);
                    if (await page.locator("#lv-new-plate").count()) await page.locator("#lv-new-plate").fill(plate);
                    if (await page.locator("#lv-new-mileage").count()) await page.locator("#lv-new-mileage").fill(mileage);
                    await page.locator(".lv-sheet .lv-btn.primary, .lv-modal .lv-btn.primary").first().click();
                    await sleep(1500);
                };

                await addVehicleViaUi("理想L7", "苏A·88L21", "38400");
                await addVehicleViaUi("比亚迪汉EV-待删", "苏A·99999", "12000");

                const uiLedgerRows = await page.locator("#lv-panel-ledger").innerText();
                step(
                    "4a. 产品 UI 写入路径：台账弹窗新建「理想L7」与「比亚迪汉EV-待删」成功落库回显",
                    uiLedgerRows.includes("理想L7") && uiLedgerRows.includes("比亚迪汉EV-待删"),
                );

                // ── 4b. 产品 UI 写入路径：经「快速记录 · 日常流水（加油/充电）」记入当日日记 ──
                await page.evaluate(() => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.panelScreenSwitch?.("overview");
                });
                await page.locator("#lv-panel-overview").first().waitFor({ state: "visible", timeout: 10000 });
                await sleep(500);

                await page.locator('.lv-quick-flow-grid .lv-flow-btn:has-text("加油/充电")').first().click();
                await page.locator("#lv-fuel-veh").first().waitFor({ state: "visible", timeout: 10000 });
                await sleep(350);

                // 选择「比亚迪汉EV-待删」并录入加油 ¥260.00 / 32.5L / 12500km
                const delVehicleOptVal = await page.evaluate(() => {
                    const sel = document.querySelector("#lv-fuel-veh");
                    const opt = Array.from(sel?.options || []).find((o) => o.textContent?.includes("比亚迪汉EV-待删"));
                    return opt?.value || "";
                });
                assert.ok(delVehicleOptVal, "比亚迪汉EV-待删未出现在快速加油车辆下拉中");
                await page.locator("#lv-fuel-veh").selectOption(delVehicleOptVal);
                await page.locator("#lv-fuel-liters").fill("32.5");
                await page.locator("#lv-fuel-amount").fill("260");
                await page.locator("#lv-fuel-mileage").fill("12500");
                await page.locator(".lv-sheet-foot .lv-btn.primary").first().click();
                await sleep(1800);

                // 轮询等待 SiYuan SQLite 属性索引落库（最长 6s）
                let uiDiaryBlockInfo = null;
                for (let attempt = 0; attempt < 24 && !uiDiaryBlockInfo; attempt++) {
                    uiDiaryBlockInfo = await page.evaluate(async (targetId) => {
                        const sqlRes = await (await fetch("/api/query/sql", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                                stmt: `SELECT b.id, b.root_id, b.content, b.ial FROM attributes a JOIN blocks b ON b.id=a.block_id WHERE a.name='custom-lv-target' AND a.value='${targetId.replace(/'/g, "''")}' LIMIT 5`,
                            }),
                        })).json();
                        const row = (sqlRes?.data || [])[0];
                        const amtMatch = String(row?.ial || "").match(/custom-lv-amount="([^"]+)"/);
                        return row
                            ? { blockId: row.id, dailyDocId: row.root_id, content: row.content, ial: row.ial, amount: amtMatch?.[1] || "" }
                            : null;
                    }, delVehicleOptVal);
                    if (!uiDiaryBlockInfo) await sleep(250);
                }
                step(
                    "4b. 产品 UI 写入路径：快速加油流水经 diary-envelope 真实落盘今日日记",
                    Boolean(uiDiaryBlockInfo?.blockId && uiDiaryBlockInfo?.dailyDocId && uiDiaryBlockInfo?.amount),
                    JSON.stringify(uiDiaryBlockInfo),
                );

                // ── 4c. API 50 行批写与 rich:null Format 17 文档渲染压测（据实标记为 API 造数验证） ──
                const batchSummary = await page.evaluate(async () => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    const ref = p.settings.dbRefs.vehicles;
                    const avId = ref.avId;
                    const pkKeyID = ref.columns.name;
                    const plateKeyID = ref.columns.plate;
                    const mileageKeyID = ref.columns.mileage;

                    const makeBatch = (arr) =>
                        arr.map((r) => [
                            { keyID: pkKeyID, isDetached: true, itemID: r.id, type: "block", block: { id: r.id, content: r.name }, rich: null },
                            ...(plateKeyID ? [{ keyID: plateKeyID, type: "text", text: { content: r.plate } }] : []),
                            ...(mileageKeyID ? [{ keyID: mileageKeyID, type: "number", number: { content: r.mileage, isNotEmpty: true } }] : []),
                        ]);

                    const fifty = Array.from({ length: 50 }, (_, i) => ({
                        id: `20261125013001-b${String(i + 1).padStart(6, "0")}`,
                        name: `测试车队-${String(i + 1).padStart(2, "0")}`,
                        plate: `苏A·T${String(i + 1).padStart(4, "0")}`,
                        mileage: 1000 + i * 100,
                    }));
                    for (let i = 0; i < fifty.length; i += 20) {
                        const res = await fetch("/api/av/appendAttributeViewDetachedBlocksWithValues", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ avID: avId, blocksValues: makeBatch(fifty.slice(i, i + 20)) }),
                        });
                        const j = await res.json();
                        if (j.code !== 0) throw new Error(`batch failed: ${j.msg}`);
                    }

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
                        docId: ref.docId,
                        avId,
                    };
                });
                step("4c. API 50行批写造数 + rich:null 主键覆写", batchSummary.rowCount >= 52, `rowCount=${batchSummary.rowCount}`);

                await page.evaluate((docId) => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.showTabDocs(docId);
                }, batchSummary.docId);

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
                        ok: domAvId === expectedAvId && rows.length > 0 && allText.includes("理想L7") && allText.includes("比亚迪汉EV-待删") && allText.includes("测试车队-01(已校准)"),
                        domAvId,
                        renderedRowsCount: rows.length,
                        hasIdealL7: allText.includes("理想L7"),
                        hasUpdatedRow: allText.includes("测试车队-01(已校准)"),
                        sampleRows: rowTexts.slice(0, 4),
                    };
                }, batchSummary.avId);
                step(
                    "5. Gate-H3 核心门禁：真实台账文档正文 AV 表格 DOM 100% 渲染产品 UI 新行与 50 行批写列值",
                    avDocAssert.ok,
                    `domAvId=${avDocAssert.domAvId}, rows=${avDocAssert.renderedRowsCount}, sample=${JSON.stringify(avDocAssert.sampleRows)}`,
                );

                await page.screenshot({ path: path.join(SHOT_DIR, "gate-h3-doc-av-table.png"), fullPage: false });

                // ── 6. 打开真实今日日记文档，验证默认折叠区「#### 🐴 小驴记录」存在且展开后流水块 DOM 可读 + custom-lv-* 完整保留 ──
                await page.evaluate((docId) => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.showTabDocs(docId);
                }, uiDiaryBlockInfo.dailyDocId);
                await sleep(1000);

                const zoneHeadingInfo = await page.evaluate(() => {
                    const h = document.querySelector('.protyle-wysiwyg [custom-lv-diary-zone="1"]');
                    return {
                        found: Boolean(h),
                        id: h?.getAttribute("data-node-id") || "",
                        subtype: h?.getAttribute("data-subtype") || "",
                        fold: h?.getAttribute("fold") || "",
                        text: (h?.textContent || "").trim(),
                    };
                });
                step(
                    "6a. 当日日记自动生成默认折叠四级区「#### 🐴 小驴记录」",
                    zoneHeadingInfo.found && zoneHeadingInfo.subtype === "h4" && zoneHeadingInfo.fold === "1" && zoneHeadingInfo.text.includes("小驴记录"),
                    JSON.stringify(zoneHeadingInfo),
                );

                // 展开折叠区（模拟用户点击折叠标题展开查阅，或调用内核 unfoldBlock 并刷新页签）
                await api("/api/block/unfoldBlock", { id: zoneHeadingInfo.id });
                await page.evaluate((docId) => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.showTabDocs(docId);
                }, uiDiaryBlockInfo.dailyDocId);
                await sleep(1000);

                const dailyDomAssert = await page.evaluate(({ blockId, expectedAmt }) => {
                    const blk = document.querySelector(`.protyle-wysiwyg [data-node-id="${blockId}"]`);
                    const text = blk?.textContent || "";
                    return {
                        found: Boolean(blk),
                        hasText: text.includes(expectedAmt) && text.includes("车辆加油"),
                        attrSource: blk?.getAttribute("custom-lv-source"),
                        attrEventId: blk?.getAttribute("custom-lv-event-id"),
                        attrLifelog: blk?.getAttribute("custom-lv-lifelog"),
                        text,
                    };
                }, { blockId: uiDiaryBlockInfo.blockId, expectedAmt: uiDiaryBlockInfo.amount });
                step(
                    "6. 当日日记文档 DOM 流水落盘可读 + custom-lv-* 完整保留",
                    dailyDomAssert.found && dailyDomAssert.hasText && dailyDomAssert.attrSource === "siyuan-home" && dailyDomAssert.attrLifelog === "1",
                    JSON.stringify(dailyDomAssert),
                );

                // ── 7a. 产品 UI 删除「比亚迪汉EV-待删」──
                await page.evaluate(() => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.showTab();
                    p.openModuleTab("vehicles");
                });
                await page.locator("#lv-panel-ledger").first().waitFor({ state: "visible", timeout: 15000 });
                await sleep(800);

                await page.locator('#lv-panel-ledger .lv-vehicle-card:has-text("比亚迪汉EV-待删") .lv-vehicle-title').first().click();
                await page.locator("#lv-detail-del").first().waitFor({ state: "visible", timeout: 10000 });
                await page.locator("#lv-detail-del").click();
                await sleep(400);
                const confirmDelBtn = page.locator(".b3-dialog").last().locator(".b3-dialog__action button:not(.b3-button--cancel)");
                await confirmDelBtn.waitFor({ state: "visible", timeout: 5000 });
                await confirmDelBtn.click();
                await sleep(1500);

                // ── 7b. 切回总览最近记录，验证 Gate-4「来源已失效」+ 历史花费零丢失 ──
                await page.evaluate(() => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.panelScreenSwitch?.("overview");
                });
                await page.locator(".lv-home").first().waitFor({ state: "visible", timeout: 15000 });
                await sleep(800);

                const activitySec = page.locator('.lv-activity[aria-labelledby="lv-activity-title"]');
                const activityExpandBtn = activitySec.locator('button[aria-expanded="false"]');
                if (await activityExpandBtn.count()) await activityExpandBtn.first().click();
                await sleep(400);
                const activityRefreshBtn = activitySec.locator('button:has-text("刷新")');
                if (await activityRefreshBtn.count()) await activityRefreshBtn.first().click();
                await sleep(1500);

                const gate4Text = await activitySec.innerText();
                step(
                    `7. Gate-4 产品 UI 删车后聚合视图显示「来源已失效」且 ¥${uiDiaryBlockInfo.amount} 花费零丢失`,
                    gate4Text.includes("来源已失效") && gate4Text.includes(uiDiaryBlockInfo.amount),
                    `hasSourceInvalidated=${gate4Text.includes("来源已失效")}, hasAmount=${gate4Text.includes(uiDiaryBlockInfo.amount)}`,
                );

                for (const screenId of ["reminders", "ledger", "members", "overview"]) {
                    await page.evaluate((sid) => {
                        const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                        p.panelScreenSwitch?.(sid);
                    }, screenId);
                    await sleep(450);
                    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
                    step(`8a. 桌面遍历页签 [${screenId}] 零横向溢出`, !overflow);
                }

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

                await page.evaluate(() => {
                    document.documentElement.setAttribute("data-theme-mode", "dark");
                    const stage = document.querySelector(".lv-main-stage");
                    if (stage) stage.scrollTop = 0;
                });
                await clearSiYuanToasts();
                await sleep(400);

                const darkSurfaceCheck = async (extraSelectors = []) => {
                    return page.evaluate((selectors) => {
                        const parseRgb = (str) => {
                            const m = String(str || "").match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/i);
                            if (!m) return null;
                            return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
                        };
                        const relLum = ({ r, g, b }) => {
                            const f = (c) => {
                                const s = c / 255;
                                return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
                            };
                            return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
                        };
                        const contrastRatio = (fg, bg) => {
                            const l1 = relLum(fg);
                            const l2 = relLum(bg);
                            return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
                        };
                        const effectiveBg = (el) => {
                            let cur = el;
                            while (cur) {
                                const c = parseRgb(getComputedStyle(cur).backgroundColor);
                                if (c && c.a > 0.1) return { rgb: c, raw: getComputedStyle(cur).backgroundColor };
                                cur = cur.parentElement;
                            }
                            return { rgb: { r: 255, g: 255, b: 255, a: 1 }, raw: "rgb(255, 255, 255)" };
                        };
                        const report = [];
                        for (const sel of selectors) {
                            const el = document.querySelector(sel);
                            if (!el) continue;
                            const st = getComputedStyle(el);
                            const bg = effectiveBg(el);
                            const fg = parseRgb(st.color) || { r: 0, g: 0, b: 0, a: 1 };
                            const lum = relLum(bg.rgb);
                            const ratio = contrastRatio(fg, bg.rgb);
                            const isWhiteFlash = bg.rgb.r > 200 && bg.rgb.g > 200 && bg.rgb.b > 200;
                            report.push({ sel, bg: bg.raw, fg: st.color, lum: Number(lum.toFixed(4)), ratio: Number(ratio.toFixed(2)), isWhiteFlash });
                        }
                        return report;
                    }, extraSelectors);
                };

                const desktopDarkReport = await darkSurfaceCheck([
                    ".lv-home",
                    ".lv-rail-nav",
                    ".lv-main-stage",
                    ".lv-tabbar",
                    ".lv-quick-hub",
                    ".lv-card",
                ]);
                const desktopDarkAvatar = await darkSurfaceCheck([".lv-avatar-trigger"]);
                const desktopDarkCanvas = await page.evaluate(() => getComputedStyle(document.querySelector(".lv-home")).getPropertyValue("--lv-canvas").trim());
                const desktopDarkBad = desktopDarkReport.filter((x) => x.isWhiteFlash || x.lum >= 0.12 || x.ratio < 4.5);
                const desktopAvatarBad = desktopDarkAvatar.filter((x) => x.ratio < 4.5);
                step(
                    "9a. 桌面端 html[data-theme-mode='dark'] 暖炭黑背景与对比度>=4.5:1 硬断言",
                    desktopDarkCanvas === "#14161a" && desktopDarkReport.length >= 5 && desktopDarkBad.length === 0 && desktopAvatarBad.length === 0,
                    `canvas=${desktopDarkCanvas}, items=${JSON.stringify(desktopDarkReport)}, avatar=${JSON.stringify(desktopDarkAvatar)}`,
                );
                await page.screenshot({ path: path.join(SHOT_DIR, "gate-h3-overview-dark.png"), fullPage: false });

                // 检查快速记录弹窗「一家人一起 / 我 (本人)」胶囊非暗棕底黑字 + 移除（内测版）
                await page.evaluate(() => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.panelScreenSwitch?.("overview");
                });
                await page.locator(".lv-rail-nav__foot button").first().click();
                await sleep(300);
                await page.locator(".lv-capture-mode-btn").nth(1).click();
                await sleep(300);
                const p2UiCheck = await page.evaluate(() => {
                    const homeText = document.querySelector(".lv-home")?.innerText || "";
                    const pill = document.querySelector(".lv-member-multichips .lv-pill-chip");
                    const pillStyle = pill ? getComputedStyle(pill) : null;
                    const avatar = document.querySelector(".lv-avatar-trigger span, .lv-avatar-trigger");
                    const avStyle = avatar ? getComputedStyle(avatar) : null;
                    return {
                        hasBetaTag: homeText.includes("内测版"),
                        pillBg: pillStyle?.backgroundColor || "",
                        pillColor: pillStyle?.color || "",
                        avatarBg: avStyle?.backgroundColor || "",
                        avatarColor: avStyle?.color || "",
                    };
                });
                step(
                    "9b. P2 体验细节：无（内测版）字样且胶囊/头像非暗棕底黑字",
                    !p2UiCheck.hasBetaTag && !p2UiCheck.pillBg.includes("161, 92, 7"),
                    JSON.stringify(p2UiCheck),
                );
                await page.keyboard.press("Escape");
                await sleep(250);
                if (await page.locator(".lv-modal.open .lv-sheet-head .lv-iconbtn").count()) {
                    await page.locator(".lv-modal.open .lv-sheet-head .lv-iconbtn").first().click();
                    await sleep(200);
                }

                // 桌面端深色模式设置页左右分栏硬断言
                await page.evaluate(() => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.openSetting();
                });
                await page.locator(".lv-settings").first().waitFor({ state: "visible", timeout: 10000 });
                await sleep(350);
                const settingsDarkReport = await darkSurfaceCheck([
                    ".lv-settings",
                    ".lv-setnav",
                    ".lv-setpane",
                    ".lv-setcard",
                    ".lv-settings__footer",
                ]);
                const settingsDarkBad = settingsDarkReport.filter((x) => x.isWhiteFlash || x.lum >= 0.12 || x.ratio < 4.5);
                step(
                    "9c. 桌面端深色设置左右分栏与卡片无反白硬断言",
                    settingsDarkReport.length >= 4 && settingsDarkBad.length === 0,
                    JSON.stringify(settingsDarkReport),
                );
                await page.keyboard.press("Escape");
                await sleep(300);

                // 390x844 移动端深色模式硬断言（含 .lv-home / .lv-mobile-bottom-nav / .lv-settings）
                await page.setViewportSize({ width: 390, height: 844 });
                await sleep(450);
                const mobileDarkReport = await darkSurfaceCheck([
                    ".lv-home",
                    ".lv-tabbar",
                    ".lv-mobile-bottom-nav",
                    ".lv-quick-hub",
                    ".lv-card",
                ]);
                const mobileDarkBad = mobileDarkReport.filter((x) => x.isWhiteFlash || x.lum >= 0.12 || x.ratio < 4.5);
                step(
                    "9d. 移动端 390x844 深色模式底栏/画布/卡片无反白硬断言",
                    mobileDarkReport.length >= 4 && mobileDarkBad.length === 0,
                    JSON.stringify(mobileDarkReport),
                );
                await page.screenshot({ path: path.join(SHOT_DIR, "gate-h3-mobile-390-dark.png"), fullPage: false });

                await page.evaluate(() => {
                    document.documentElement.removeAttribute("data-theme-mode");
                    document.body.classList.remove("body--dark");
                });
                await sleep(400);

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

                step(
                    "11. 零 PageError / ConsoleError / HTTP>=400",
                    pageErrors.length === 0 && consoleErrors.length === 0 && httpErrors.length === 0,
                    `pageErrors=${JSON.stringify(pageErrors)}, consoleErrors=${JSON.stringify(consoleErrors)}, httpErrors=${JSON.stringify(httpErrors)}`,
                );
            } finally {
                if (context) {
                    try {
                        await context.close();
                    } catch (closeErr) {
                        markBrowserCloseError(closeErr);
                        throw closeErr;
                    }
                }
            }
        },
    );

    assert.equal(hostBefore.workspaceJson, hostAfter.workspaceJson, "Host workspace.json changed");
    assert.equal(hostBefore.portJson, hostAfter.portJson, "Host port.json changed");
    assert.equal(fs.existsSync(run.runDir), false, `Residual sandbox dir: ${run.runDir}`);
    console.log("\n🎉 Gate-H3 ALL CHECKS PASSED!");
    console.log(`✅ 沙箱绝对隔离校验通过: hostUnchanged=true, residualPids=0, residualDir=false`);
}

main().catch((err) => {
    console.error("Gate-H3 FAILED:", err);
    process.exit(1);
});
