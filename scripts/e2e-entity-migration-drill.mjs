#!/usr/bin/env node
/**
 * Wave 2 · 隔离无头真核 1:1 端到端一物一档迁移演练脚本 (e2e-entity-migration-drill.mjs)
 *
 * 严格复用 hermetic-sandbox.mjs（5 维隔离 + 32000-32999 专池 + 宿主 workspace.json/port.json SHA-256 零变断言）：
 * 1. 真实游离行 + rowlogs + 非空 skeleton 保底台账 + 同名手写冲突文档
 * 2. 真实 UI 向导第 1 步 Dry-Run 演练预览（零写入）
 * 3. 真实 UI 向导第 2 步 冲突人工选择 reuse + 30 天 SHA-256 备份 + batchReplaceAttributeViewBlocks 原子绑定
 * 4. 真实 SiYuan 3.8.12 内核直读校验 itemID 与全列完好 + custom-lv-* 属性 + SQL 64 条上限 + skeleton 零破坏
 * 5. 真实回收站删/还原（含手写笔记 + rowlogs 双栈还原 + 无残影行）
 * 6. 真实 UI 向导第 3 步 30 天一键回滚校验（还原游离行 + 保护用户手写文档 + 还原 rowlogs.json）
 * 7. 390×844 移动端 & 深色主题无横向溢出校验，跑完强杀临时内核并销毁临时沙箱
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
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function copyDistAndWritePetals(wsDir) {
    assert.ok(fs.existsSync(path.join(DIST, "index.js")), "dist/index.js missing; run build first");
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
                    version: manifest.version || "2026.12.4",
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
        throw new Error(`[SANDBOX-BROWSER-UNVERIFIED] Found 0 Chrome PIDs for ${run.browserProfileDir}`);
    }
    for (const pid of pids) registerBrowserPid(pid);
    markBrowserRegistrationComplete();
    return pids;
}

async function main() {
    const shared = await loadSharedSandbox();
    const step = (name, ok, detail = "") => {
        console.log(`${ok ? "✅ PASS" : "❌ FAIL"} | ${name}${detail ? ` — ${detail}` : ""}`);
        if (!ok) throw new Error(`Drill failed at ${name}: ${detail}`);
    };

    const { hostBefore, hostAfter } = await runInGateH3Sandbox(
        { timeoutMs: 35000, releaseWaitMs: 2500 },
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
            copyDistAndWritePetals(run.wsDir);
            await startKernel();
            let token = readWorkspaceToken(run.wsDir);
            const api = makeApi(run.baseURL, () => token);
            await waitKernelReady(api);
            token = readWorkspaceToken(run.wsDir);
            await api("/api/setting/setBazaar", { trust: true, petal: true });
            await stopAndVerifyKernel();

            copyDistAndWritePetals(run.wsDir);
            const kernel = await startKernel();
            token = readWorkspaceToken(run.wsDir);
            await waitKernelReady(api);
            token = readWorkspaceToken(run.wsDir);
            await api("/api/notebook/createNotebook", { name: "日常笔记" });
            step("0. 隔离真核启动", Boolean(kernel?.version), `SiYuan ${kernel.version} @ ${run.baseURL}`);

            const { chromium } = shared.loadPlaywright();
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
                await waitAndRegisterChromePids({
                    run,
                    shared,
                    registerBrowserPid,
                    markBrowserRegistrationComplete,
                    markBrowserUnverified,
                });

                const page = context.pages()[0] || (await context.newPage());
                const pageErrors = [];
                page.on("pageerror", (e) => pageErrors.push(String(e)));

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
                step("1. 插件在隔离真核加载就绪", pluginReady);
                await sleep(800);

                // 初始化 2 个 ready 模块（certs, medicine）与 1 个 skeleton 模块（shopping），并写入真实游离行 + rowlogs + 冲突手写文档
                const seeded = await page.evaluate(async () => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    await p.finishOnboarding({ roles: ["self"], children: 0 }, ["members", "certs", "medicine", "shopping"]);
                    await p.ensureCoreLedgers();

                    const certsRef = p.settings.dbRefs.certs;
                    const medRef = p.settings.dbRefs.medicine;
                    const shopRef = p.settings.dbRefs.shopping;

                    const certsHPathRes = await (await fetch("/api/filetree/getHPathByID", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id: certsRef.docId }),
                    })).json();
                    const certsHPath = certsHPathRes.data;

                    // 预创建同名手写文档，验证冲突人工确认与不覆盖手写正文
                    const existingDocRes = await (await fetch("/api/filetree/createDocWithMd", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({
                            notebook: certsRef.notebook,
                            path: `${certsHPath}/身份证`,
                            markdown: "# 身份证\n\n用户原始手写备注：2026年补办回执号 888999",
                        }),
                    })).json();
                    const existingConflictDocId = existingDocRes.data;

                    const certRowId = "20261202180001-cert001";
                    const medRowId = "20261202180002-med0001";
                    const shopRowId = "20261202180003-shop001";

                    const addDetached = async (ref, rowId, title, extraCells) => {
                        const cells = [
                            { keyID: ref.columns.name, isDetached: true, itemID: rowId, type: "block", block: { id: rowId, content: title }, rich: null },
                            ...extraCells,
                        ];
                        const r = await fetch("/api/av/appendAttributeViewDetachedBlocksWithValues", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ avID: ref.avId, blocksValues: [cells] }),
                        });
                        const j = await r.json();
                        if (j.code !== 0) throw new Error(`seed detached failed: ${j.msg}`);
                    };

                    await addDetached(certsRef, certRowId, "身份证", [
                        ...(certsRef.columns.note ? [{ keyID: certsRef.columns.note, type: "text", text: { content: "长期有效" } }] : []),
                    ]);
                    await addDetached(medRef, medRowId, "布洛芬缓释胶囊", [
                        ...(medRef.columns.stock_qty ? [{ keyID: medRef.columns.stock_qty, type: "number", number: { content: 12, isNotEmpty: true } }] : []),
                        ...(medRef.columns.note ? [{ keyID: medRef.columns.note, type: "text", text: { content: "退烧止痛常备" } }] : []),
                    ]);
                    await addDetached(shopRef, shopRowId, "婴儿湿巾", [
                        ...(shopRef.columns.note ? [{ keyID: shopRef.columns.note, type: "text", text: { content: "skeleton保底测试" } }] : []),
                    ]);

                    // 等待 SiYuan SQLite 事务落盘索引完成，确保 Dry-Run 能查到同名手写文档
                    for (let attempt = 0; attempt < 20; attempt++) {
                        const q = await (await fetch("/api/query/sql", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ stmt: `SELECT id, hpath FROM blocks WHERE id='${existingConflictDocId}' LIMIT 1` }),
                        })).json();
                        if (Array.isArray(q?.data) && q.data.length > 0) break;
                        await new Promise((r) => setTimeout(r, 150));
                    }

                    const inspectAv = async (ref) => {
                        const r = await fetch("/api/av/renderAttributeView", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: ref.avId, blockID: ref.avBlockId, pageSize: 50, page: 1 }),
                        });
                        return (await r.json()).data?.view?.rows || [];
                    };
                    const cRows = await inspectAv(certsRef);
                    const mRows = await inspectAv(medRef);
                    const sRows = await inspectAv(shopRef);
                    const actualCertId = cRows[0]?.id || certRowId;
                    const actualMedId = mRows[0]?.id || medRowId;
                    const actualShopId = sRows[0]?.id || shopRowId;

                    // 写入真实 rowlogs.json（含 ready 与 skeleton）
                    await p.saveData("rowlogs.json", {
                        [`${certsRef.avId}|${actualCertId}`]: { checks: [{ date: "2026-11-15", result: "原件在主卧保险箱", at: "2026-11-15T10:00:00Z" }] },
                        [`${medRef.avId}|${actualMedId}`]: { checks: [{ date: "2026-11-20", result: "余量12粒", at: "2026-11-20T08:00:00Z" }] },
                        [`${shopRef.avId}|${actualShopId}`]: { prices: [{ date: "2026-11-25", price: 39.9, channel: "超市", at: "2026-11-25T12:00:00Z" }] },
                    });

                    return { certsRef, medRef, shopRef, certRowId: actualCertId, medRowId: actualMedId, shopRowId: actualShopId, existingConflictDocId, seedRowDebug: { cRows: cRows.map(x => x.id), mRows: mRows.map(x => x.id) } };
                });
                step("2. 真实游离行 + rowlogs + 同名手写文档 + skeleton 造数就绪", Boolean(seeded.existingConflictDocId), JSON.stringify(seeded.seedRowDebug));

                // 打开设置面板 -> 数据与帮助 -> 一物一档升级向导
                await page.evaluate(() => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.openSetting();
                });
                await page.locator('.lv-settings .lv-setnav__item:has-text("数据与帮助")').first().click();
                await sleep(300);
                await page.locator('button:has-text("打开一物一档升级向导")').first().click();
                await page.locator(".lv-entity-mig-dialog").first().waitFor({ state: "visible", timeout: 10000 });
                await sleep(1200);

                // 第 1 步 Dry-Run 校验
                const step1Text = await page.locator(".lv-entity-mig-dialog").innerText();
                const hasConflictNotice = step1Text.includes("需确认 1 条") && step1Text.includes("其余轻量或规划中的台账数据将保持原样");
                step("3. UI 第1步 Dry-Run 演练预览（含冲突识别与 skeleton 保底提示）", hasConflictNotice, step1Text.slice(0, 320));

                // 390×844 移动端布局与深色主题校验
                await page.setViewportSize({ width: 390, height: 844 });
                await page.evaluate(() => document.documentElement.setAttribute("data-theme-mode", "dark"));
                await sleep(300);
                const mobileOverflow = await page.evaluate(() => {
                    const dlg = document.querySelector(".lv-entity-mig-dialog");
                    return dlg ? dlg.scrollWidth > dlg.clientWidth + 1 : true;
                });
                step("4. 390×844 移动端 + 深色主题无横向溢出", !mobileOverflow);
                await page.setViewportSize({ width: 1440, height: 900 });
                await page.evaluate(() => document.documentElement.setAttribute("data-theme-mode", "light"));
                await sleep(200);

                // 第 2 步：进入冲突确认与升级
                await page.locator('.lv-entity-mig-foot button:has-text("下一步")').first().click();
                await sleep(300);
                await page.locator('.lv-entity-mig-choices button:has-text("关联已有笔记")').first().click();
                await sleep(200);
                await page.locator('.lv-entity-mig-foot button:has-text("生成 30 天备份并开始升级")').first().click();
                await page.locator('.lv-entity-mig-step.on:has-text("核对单与撤销")').waitFor({ state: "visible", timeout: 20000 });
                await sleep(1000);

                // 核验真实 SiYuan 3.8.12 内核状态：itemID 保留、全列完好、custom-lv-* 属性完整、手写正文保留、skeleton 零变动
                const postMigrate = await page.evaluate(async (s) => {
                    const renderAv = async (ref) => {
                        const r = await fetch("/api/av/renderAttributeView", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ id: ref.avId, blockID: ref.avBlockId, pageSize: 50, page: 1 }),
                        });
                        return (await r.json()).data.view;
                    };
                    const certsView = await renderAv(s.certsRef);
                    const medView = await renderAv(s.medRef);
                    const shopView = await renderAv(s.shopRef);

                    const findRow = (view, id) => (view.rows || []).find((r) => r.id === id);
                    const certRow = findRow(certsView, s.certRowId);
                    const medRow = findRow(medView, s.medRowId);
                    const shopRow = findRow(shopView, s.shopRowId);

                    const cellVal = (row, keyId) => row?.cells?.find((c) => c.value?.keyID === keyId)?.value;
                    const certPk = cellVal(certRow, s.certsRef.columns.name);
                    const certNote = cellVal(certRow, s.certsRef.columns.note);
                    const medPk = cellVal(medRow, s.medRef.columns.name);
                    const medQty = cellVal(medRow, s.medRef.columns.stock_qty);
                    const shopPk = cellVal(shopRow, s.shopRef.columns.name);

                    const getKd = async (docId) => (await (await fetch("/api/block/getBlockKramdown", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id: docId }),
                    })).json()).data?.kramdown || "";
                    const getAttrs = async (docId) => (await (await fetch("/api/attr/getBlockAttrs", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id: docId }),
                    })).json()).data || {};

                    const certKd = await getKd(s.existingConflictDocId);
                    const medDocId = medPk?.block?.id;
                    const medKd = medDocId ? await getKd(medDocId) : "";
                    const medAttrs = medDocId ? await getAttrs(medDocId) : {};

                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    const rawRowlogs = await p.loadData("rowlogs.json");
                    const journal = await p.loadData("entity-migration-journal.json");

                    return {
                        certPreservedId: Boolean(certRow),
                        certBoundDocId: certPk?.block?.id,
                        certIsBound: certPk?.isDetached !== true && certPk?.block?.id === s.existingConflictDocId,
                        certNoteText: certNote?.text?.content,
                        certHasHandwritten: certKd.includes("用户原始手写备注：2026年补办回执号 888999"),
                        medPreservedId: Boolean(medRow),
                        medDocId,
                        medIsBound: medPk?.isDetached !== true && Boolean(medDocId) && medDocId !== s.medRowId,
                        medQty: medQty?.number?.content,
                        medAttrs,
                        medHasSqlDesc: medKd.includes("ORDER BY created DESC LIMIT 64}}"),
                        medHas64Hint: medKd.includes("64"),
                        shopIsDetached: shopPk?.isDetached === true,
                        shopRowlogIntact: Boolean(rawRowlogs?.[`${s.shopRef.avId}|${s.shopRowId}`]?.prices?.length),
                        certsRowlogRetired: !rawRowlogs?.[`${s.certsRef.avId}|${s.certRowId}`],
                    };
                }, seeded);

                step(
                    "5. 真核校验：itemID 保留 + 绑定成功 + 非主列完好 + 手写保留 + SQL64上限 + skeleton 保底",
                    postMigrate.certPreservedId &&
                        postMigrate.certBoundDocId === seeded.existingConflictDocId &&
                        postMigrate.certIsBound &&
                        postMigrate.certNoteText === "长期有效" &&
                        postMigrate.certHasHandwritten &&
                        postMigrate.medPreservedId &&
                        postMigrate.medIsBound &&
                        postMigrate.medQty === 12 &&
                        postMigrate.medAttrs["custom-lv-source"] === "siyuan-home" &&
                        postMigrate.medAttrs["custom-lv-entity-id"] === seeded.medRowId &&
                        Boolean(postMigrate.medAttrs["custom-lv-rowlogs"]) &&
                        postMigrate.medHasSqlDesc &&
                        postMigrate.medHas64Hint &&
                        postMigrate.shopIsDetached &&
                        postMigrate.shopRowlogIntact &&
                        postMigrate.certsRowlogRetired,
                    JSON.stringify(postMigrate),
                );

                // 关闭向导与设置，测试真实 UI 删除到回收站 + 回收站还原双栈（含手写笔记）
                await page.locator('.lv-entity-mig-foot button:has-text("关闭")').first().click();
                await sleep(250);
                await page.locator('.lv-dialog-mobile-close-btn').first().click();
                await sleep(300);

                // 在布洛芬实体文档中追加一条手写笔记
                await page.evaluate(async (medDocId) => {
                    await fetch("/api/block/appendBlock", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ dataType: "markdown", parentID: medDocId, data: "真核用户手写笔记：饭后半小时温水送服。" }),
                    });
                }, postMigrate.medDocId);
                await sleep(400);

                // 打开管家主面板 -> 家庭药箱 -> 点击「布洛芬缓释胶囊」打开详情抽屉 -> 更多 -> 删除
                await page.evaluate(() => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.showTab();
                });
                await page.locator(".lv-home").first().waitFor({ state: "visible", timeout: 15000 });
                await sleep(500);
                await page.evaluate(() => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.openModuleTab("medicine");
                });
                await page.locator("#lv-panel-ledger").first().waitFor({ state: "visible", timeout: 15000 });
                await sleep(1000);
                await page.locator('#lv-panel-ledger tr.lv-row-link:has-text("布洛芬缓释胶囊") td').nth(2).click();
                await page.locator("#lv-detail-body").first().waitFor({ state: "visible", timeout: 10000 });
                await sleep(300);
                await page.locator(".lv-detail-more summary").first().click();
                await sleep(200);
                await page.locator("#lv-detail-del").first().click();
                await sleep(300);
                await page.locator('.lv-top-confirm .b3-dialog__action button:not(.b3-button--cancel)').first().click();
                await sleep(1400);

                const afterDelete = await page.evaluate(async (s) => {
                    const r = await fetch("/api/av/renderAttributeView", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id: s.medRef.avId, blockID: s.medRef.avBlockId, pageSize: 50, page: 1 }),
                    });
                    const view = (await r.json()).data.view;
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    return {
                        avRowsCount: (view.rows || []).length,
                        trashCount: (p.runtime?.trash || []).length,
                        trashHasDoc: Boolean(p.runtime?.trash?.[0]?.entityDocBackup?.kramdown?.includes("饭后半小时温水送服")),
                    };
                }, seeded);
                step(
                    "6. 真实 UI 删除绑定实体：AV 无残影行 + 回收站完整打包 .sy 手写正文与 rowlogs",
                    afterDelete.avRowsCount === 0 && afterDelete.trashCount >= 1 && afterDelete.trashHasDoc,
                    JSON.stringify(afterDelete),
                );

                // 打开设置 -> 数据与帮助 -> 台账回收站 -> 点击恢复
                await page.evaluate(() => {
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    p.openSetting();
                });
                await page.locator('.lv-settings .lv-setnav__item:has-text("数据与帮助")').first().click();
                await sleep(300);
                await page.locator('.lv-settings__subnav button:has-text("台账回收站")').first().click();
                await sleep(300);
                await page.locator('.lv-trash-item:has-text("布洛芬缓释胶囊") button:has-text("恢复")').first().click();
                await sleep(1800);

                const afterRestore = await page.evaluate(async (s) => {
                    const r = await fetch("/api/av/renderAttributeView", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id: s.medRef.avId, blockID: s.medRef.avBlockId, pageSize: 50, page: 1 }),
                    });
                    const view = (await r.json()).data.view;
                    const row = (view.rows || [])[0];
                    const pk = row?.cells?.find((c) => c.value?.keyID === s.medRef.columns.name)?.value;
                    const qty = row?.cells?.find((c) => c.value?.keyID === s.medRef.columns.stock_qty)?.value;
                    const restoredDocId = pk?.block?.id;
                    const kd = restoredDocId ? (await (await fetch("/api/block/getBlockKramdown", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id: restoredDocId }),
                    })).json()).data?.kramdown || "" : "";
                    const attrs = restoredDocId ? (await (await fetch("/api/attr/getBlockAttrs", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id: restoredDocId }),
                    })).json()).data || {} : {};
                    return {
                        rowsCount: (view.rows || []).length,
                        isBound: pk?.isDetached !== true && Boolean(restoredDocId) && restoredDocId !== row?.id,
                        restoredDocId,
                        qty: qty?.number?.content,
                        hasHandwrittenNote: kd.includes("饭后半小时温水送服"),
                        hasRowlogsAttr: Boolean(attrs["custom-lv-rowlogs"]),
                    };
                }, seeded);
                step(
                    "7. 真实 UI 回收站双栈恢复：重建 .sy 含手写正文 + isDetached=false 绑定 + 数值列与 rowlogs 完好",
                    afterRestore.rowsCount === 1 &&
                        afterRestore.isBound &&
                        afterRestore.qty === 12 &&
                        afterRestore.hasHandwrittenNote &&
                        afterRestore.hasRowlogsAttr,
                    JSON.stringify(afterRestore),
                );

                // 第 3 步：回滚演练（进入向导第 3 步点击「30 天内一键撤销升级」）
                await page.locator('.lv-settings__subnav button').first().click();
                await sleep(250);
                await page.locator('button:has-text("打开一物一档升级向导")').first().click();
                await page.locator(".lv-entity-mig-dialog").first().waitFor({ state: "visible", timeout: 10000 });
                await sleep(500);
                await page.locator('.lv-entity-mig-foot button:has-text("查看上次核对单")').first().click();
                await sleep(300);
                await page.locator('button:has-text("30 天内一键撤销升级")').first().click();
                await sleep(300);
                await page.locator('.lv-top-confirm .b3-dialog__action button:not(.b3-button--cancel)').first().click();
                await sleep(1800);

                const afterRollback = await page.evaluate(async (s) => {
                    const r = await fetch("/api/av/renderAttributeView", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id: s.certsRef.avId, blockID: s.certsRef.avBlockId, pageSize: 50, page: 1 }),
                    });
                    const view = (await r.json()).data.view;
                    const certRow = (view.rows || []).find((x) => x.id === s.certRowId);
                    const pk = certRow?.cells?.find((c) => c.value?.keyID === s.certsRef.columns.name)?.value;
                    const existingKd = (await (await fetch("/api/block/getBlockKramdown", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ id: s.existingConflictDocId }),
                    })).json()).data?.kramdown || "";
                    const p = window.siyuan.ws.app.plugins.find((x) => x.name === "siyuan-home");
                    const restoredLogs = await p.loadData("rowlogs.json");
                    return {
                        certIsDetached: pk?.isDetached,
                        certProtected: existingKd.includes("用户原始手写备注：2026年补办回执号 888999"),
                        certsLogRestored: Boolean(restoredLogs?.[`${s.certsRef.avId}|${s.certRowId}`]?.checks?.length),
                        shopLogIntact: Boolean(restoredLogs?.[`${s.shopRef.avId}|${s.shopRowId}`]?.prices?.length),
                    };
                }, seeded);
                step(
                    "8. 真实 UI 第3步 30天一键回滚：还原游离行 + 保护手写/复用文档 + 还原 rowlogs.json",
                    afterRollback.certIsDetached === true &&
                        afterRollback.certProtected &&
                        afterRollback.certsLogRestored &&
                        afterRollback.shopLogIntact &&
                        pageErrors.length === 0,
                    JSON.stringify({ ...afterRollback, pageErrors }),
                );
            } finally {
                if (context) {
                    try {
                        await context.close();
                    } catch (err) {
                        markBrowserCloseError(err instanceof Error ? err.message : String(err));
                    }
                }
            }
        },
    );

    assert.equal(hostBefore.workspaceJson, hostAfter.workspaceJson, "宿主 workspace.json SHA-256 必须零变更");
    assert.equal(hostBefore.portJson, hostAfter.portJson, "宿主 port.json SHA-256 必须零变更");
    console.log("🎉 隔离无头真核 1:1 端到端迁移演练全项通过，宿主配置零变更，临时沙箱已销毁。");
}

main().catch((err) => {
    console.error("❌ E2E Drill Failed:", err);
    process.exit(1);
});
