// 学业二级页 UI 走查（WO-15-11）：桌面 1440 / 390×844，浅/深，成绩表单、作业表单、CSV 回执、考试导入。
// 前提：靶场已 build/同步小驴管家到 stage/build/desktop；本脚本不自动 build，也不写 6806/6807。
// 用法：pnpm run ui:study ｜ STUDY_SHOT_DIR=<dir> pnpm run ui:study
// 输出：默认 $TOWERY_MEMBER_HOME/topics/103/ui-walkthrough/
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { APP, ensureKernel, login, openPanel, gotoTab, setTheme, sleep } from "./lib.mjs";

const OUT = process.env.STUDY_SHOT_DIR
    || (process.env.TOWERY_MEMBER_HOME
        ? path.join(process.env.TOWERY_MEMBER_HOME, "topics/103/ui-walkthrough")
        : path.resolve(process.cwd(), "topics/103/ui-walkthrough"));
const TMP = path.resolve(process.cwd(), "tmp/ui-shots");
mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });

// 样例只放进 tmp，不污染截图目录；BOM 保证中文表头在 Excel/解码器中稳定。
// 1.0a：同时覆盖百分制行与量表等级行（A–D / IB 7），验证 CSV v2 与等级展示。
const CSV_SAMPLE = path.join(TMP, "study-scores-sample.csv");
writeFileSync(
    CSV_SAMPLE,
    "\uFEFF日期,考试名称,考试类型,学科,评分方式,等级（量表）,量表,分数\n"
    + "2026-11-10,UI 走查样例,midterm,math,,,," + "90\n"
    + "2026-11-10,UI 走查样例,midterm,english,letter,A,school-a-d,\n"
    + "2026-11-10,UI 走查样例,midterm,physics,ib,7,ib-dp,\n",
    "utf8",
);

// 真机端口（6806/6807）默认只截映射态，避免在用户环境里真的写一行成绩。
const APP_PORT = new URL(APP).port;
const ALLOW_CSV_WRITE = !["6806", "6807"].includes(APP_PORT) && process.env.STUDY_CSV_WRITE !== "0";

const problems = [];
const fail = (message) => {
    problems.push(message);
    console.error(`FAIL ${message}`);
};

async function shot(page, name, selector) {
    const file = path.join(OUT, `${name}.png`);
    const loc = selector ? page.locator(selector).first() : null;
    if (loc && await loc.count()) {
        await loc.waitFor({ state: "visible", timeout: 10000 });
        await loc.screenshot({ path: file });
    } else {
        await page.screenshot({ path: file, fullPage: false });
    }
    console.log(`SHOT ${name}.png`);
}

async function openStudy(page) {
    await gotoTab(page, "成员");
    const more = page.locator('.lv-person button[aria-label*="更多"]').first();
    if (await more.count()) {
        await more.click();
        await sleep(400);
        const item = page.getByText("学业档案", { exact: true }).last();
        if (await item.count()) {
            await item.click();
            await page.locator(".lv-study").first().waitFor({ state: "visible", timeout: 15000 });
            await sleep(1200);
            return;
        }
    }
    throw new Error("未找到成员卡「学业档案」入口；请先确保靶场有 role=child 成员。");
}

async function openDialogShot(page, buttonText, name, selector = ".lv-modal") {
    const btn = page.getByRole("button", { name: buttonText }).first();
    if (!(await btn.count())) {
        console.log(`SKIP ${name}: 未找到按钮 ${buttonText}`);
        return false;
    }
    await btn.click();
    await sleep(900);
    await shot(page, name, selector);
    await page.keyboard.press("Escape");
    await sleep(500);
    return true;
}

async function captureCsv(page, tag) {
    const btn = page.getByRole("button", { name: /导入成绩 CSV/ }).first();
    if (!(await btn.count()) || await btn.isDisabled()) {
        console.log(`SKIP ${tag}-csv：CSV 入口不可用（无已同步孩子？）`);
        return;
    }
    const chooserPromise = page.waitForEvent("filechooser", { timeout: 4000 }).catch(() => null);
    await btn.click();
    const chooser = await chooserPromise;
    if (!chooser) {
        console.log(`SKIP ${tag}-csv：未触发文件选择`);
        return;
    }
    await chooser.setFiles(CSV_SAMPLE);
    await sleep(1400);
    await shot(page, `${tag}-csv-map`, ".b3-dialog");

    if (ALLOW_CSV_WRITE) {
        const start = page.locator("#lv-csvimp-start").first();
        if (await start.count() && !(await start.isDisabled())) {
            await start.click();
            await page.waitForFunction(() => {
                const el = document.getElementById("lv-csvimp-stat");
                const text = el?.textContent?.trim() ?? "";
                return text.length > 0 && !text.includes("正在导入");
            }, { timeout: 20000 }).catch(() => null);
            await sleep(600);
            await shot(page, `${tag}-csv-receipt`, ".b3-dialog");
        } else {
            console.log(`SKIP ${tag}-csv-receipt：导入按钮禁用（映射/孩子未就绪）`);
        }
    } else {
        console.log(`SKIP ${tag}-csv-receipt：端口 ${APP_PORT} 默认不写数据（STUDY_CSV_WRITE=1 可开）`);
    }

    const close = page.locator("#lv-csvimp-close").first();
    if (await close.count()) await close.click();
    await sleep(500);
}

async function measure390(page) {
    const metrics = await page.evaluate(() => {
        const root = document.documentElement;
        const home = document.querySelector(".lv-home");
        const study = document.querySelector(".lv-study");
        return {
            innerWidth: window.innerWidth,
            documentScrollWidth: root.scrollWidth,
            documentClientWidth: root.clientWidth,
            homeScrollWidth: home?.scrollWidth ?? 0,
            homeClientWidth: home?.clientWidth ?? 0,
            studyScrollWidth: study?.scrollWidth ?? 0,
            studyClientWidth: study?.clientWidth ?? 0,
        };
    });
    console.log("390 metrics:", JSON.stringify(metrics));
    if (metrics.documentScrollWidth > metrics.innerWidth + 1) {
        fail(`390 横向溢出：document ${metrics.documentScrollWidth} > ${metrics.innerWidth}`);
    }
    if (metrics.homeScrollWidth > metrics.homeClientWidth + 1) {
        fail(`390 横向溢出：.lv-home ${metrics.homeScrollWidth} > ${metrics.homeClientWidth}`);
    }
    if (metrics.studyScrollWidth > metrics.studyClientWidth + 1) {
        fail(`390 横向溢出：.lv-study ${metrics.studyScrollWidth} > ${metrics.studyClientWidth}`);
    }
}

async function measureTouch(page, tag) {
    const small = await page.evaluate(() => {
        const nodes = [...document.querySelectorAll(".lv-study button, .lv-study select, .lv-study .lv-study-tab, .lv-study summary, .lv-modal button, .lv-modal select")];
        return nodes
            .filter((node) => {
                const el = node;
                const rect = el.getBoundingClientRect();
                const style = getComputedStyle(el);
                return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.height > 0 && rect.height < 43.5;
            })
            .map((el) => {
                const rect = el.getBoundingClientRect();
                return `${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]} h=${Math.round(rect.height)}`;
            })
            .slice(0, 8);
    });
    if (small.length) fail(`${tag} 触控目标 <44px：${small.join("; ")}`);
    else console.log(`PASS ${tag} 触控目标 ≥44px`);
}

async function measureGradeScales(page, tag, mobile) {
    const cards = await page.locator(".lv-study-grade-card").count();
    if (cards === 0) {
        console.log(`SKIP ${tag}-grade-scales：靶场当前没有量表等级行（先录 A–D / IB 7 再跑）`);
        return;
    }
    await shot(page, `${tag}-grade-scales`, ".lv-study-subjects");
    const toggles = page.locator(".lv-study-scale-legend__toggle");
    const count = await toggles.count();
    if (count > 0) {
        await shot(page, `${tag}-scale-legend-collapsed`, ".lv-study-scale-legend.is-collapsible");
        for (let i = 0; i < count; i++) {
            await toggles.nth(i).click().catch(() => null);
        }
        await sleep(300);
        await shot(page, `${tag}-scale-legend-expanded`, ".lv-study-subjects");
        if (mobile) await measure390(page);
        console.log(`PASS ${tag}-scale-legend 展开 ${count} 个可折叠说明`);
    }
    const scales = await page.evaluate(() =>
        [...document.querySelectorAll(".lv-study-grade-card")]
            .map((el) => el.getAttribute("data-scale") ?? "")
            .filter(Boolean),
    );
    console.log(`${tag} grade scales:`, JSON.stringify([...new Set(scales)]));
}

async function captureReport(page, tag, mobile) {
    const btn = page.getByRole("button", { name: /家长报告单/ }).first();
    if (!(await btn.count()) || await btn.isDisabled()) {
        console.log(`SKIP ${tag}-report：没有成绩行或入口不可用`);
        return;
    }
    await btn.click();
    await sleep(900);
    await shot(page, `${tag}-report`, ".lv-study-report-sheet");
    if (mobile) await measure390(page);
    const body = page.locator(".lv-study-report-body").first();
    if (await body.count()) {
        await body.evaluate((el) => { el.scrollTop = el.scrollHeight; }).catch(() => null);
        await sleep(250);
        await shot(page, `${tag}-report-bottom`, ".lv-study-report-sheet");
    }
    if (await page.locator(".lv-study-report-warn").count()) {
        fail(`${tag}-report：打印被浏览器拦截（无弹窗权限）`);
    }
    await page.keyboard.press("Escape");
    await sleep(400);
}

async function capture(pass, tag, options) {
    await setTheme(pass === "dark" ? 1 : 0);
    const ctx = await browser.newContext({
        viewport: options.viewport,
        locale: "zh-CN",
        isMobile: options.mobile,
        hasTouch: options.mobile,
    });
    await login(ctx);
    const page = await ctx.newPage();
    page.on("pageerror", (e) => console.log(`PAGEERROR(${tag}):`, String(e).slice(0, 200)));
    await page.goto(APP, { waitUntil: "domcontentloaded" });
    await sleep(11000);
    await openPanel(page);
    await openStudy(page);

    if (options.mobile) await measure390(page);
    await shot(page, `${tag}-study`);
    await measureTouch(page, tag);
    await measureGradeScales(page, tag, options.mobile);
    await captureReport(page, tag, options.mobile);

    await openDialogShot(page, "记成绩", `${tag}-score-form`);
    await openDialogShot(page, "记作业", `${tag}-homework-form`);
    await openDialogShot(page, "从小驴考试导入", `${tag}-exam-import`);
    await captureCsv(page, tag);

    await ctx.close();
}

async function captureReducedMotion() {
    await setTheme(0);
    const ctx = await browser.newContext({
        viewport: { width: 1440, height: 960 },
        locale: "zh-CN",
        reducedMotion: "reduce",
    });
    await login(ctx);
    const page = await ctx.newPage();
    await page.goto(APP, { waitUntil: "domcontentloaded" });
    await sleep(11000);
    await openPanel(page);
    await openStudy(page);
    const motion = await page.evaluate(() => {
        const study = document.querySelector(".lv-study");
        if (!study) return null;
        const style = getComputedStyle(study);
        return { transitionDuration: style.transitionDuration, animationName: style.animationName };
    });
    console.log("reduced-motion:", JSON.stringify(motion));
    if (!motion || motion.animationName !== "none" || !/^0s(, 0s)*$/.test(motion.transitionDuration)) {
        fail(`reduced-motion 未完全降级：${JSON.stringify(motion)}`);
    } else {
        console.log("PASS reduced-motion 动画已关闭");
    }
    await shot(page, "desktop-reduced-motion-study");

    const scoreBtn = page.getByRole("button", { name: "记成绩" }).first();
    if (await scoreBtn.count()) {
        await scoreBtn.click();
        await sleep(900);
        const sheet = await page.evaluate(() => {
            const el = document.querySelector(".lv-study-score-sheet");
            if (!el) return null;
            const style = getComputedStyle(el);
            return { transitionDuration: style.transitionDuration, animationName: style.animationName };
        });
        if (!sheet || sheet.animationName !== "none" || !/^0s(, 0s)*$/.test(sheet.transitionDuration)) {
            fail(`reduced-motion 弹层未完全降级：${JSON.stringify(sheet)}`);
        } else {
            console.log("PASS reduced-motion 弹层动画已关闭");
        }
        await shot(page, "desktop-reduced-motion-score-form", ".lv-study-modal");
        await page.keyboard.press("Escape");
        await sleep(400);
    }
    await ctx.close();
}

await ensureKernel();
const browser = await chromium.launch({ channel: "chrome", headless: true });

for (const [pass, viewport, mobile] of [
    ["light", { width: 1440, height: 960 }, false],
    ["dark", { width: 1440, height: 960 }, false],
    ["light", { width: 390, height: 844 }, true],
    ["dark", { width: 390, height: 844 }, true],
]) {
    const tag = `${mobile ? "390" : "desktop"}-${pass}`;
    await capture(pass, tag, { viewport, mobile });
}

await captureReducedMotion();
await setTheme(0);
await browser.close();

if (problems.length) {
    console.error(`DONE WITH ${problems.length} FAIL(S) ${OUT}`);
    process.exitCode = 1;
} else {
    console.log(`DONE ${OUT}`);
}
