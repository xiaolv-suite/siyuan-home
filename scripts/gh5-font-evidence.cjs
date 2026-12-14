"use strict";
// GH5：在 CI 与发版任务里记录中文字体的实际命中（fc-list/fc-match + 浏览器 platform font）
// 和 390×844 截图。没有可用 CJK 字体时直接失败，禁止用“跳过”掩盖环境缺口。
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const {execFileSync} = require("node:child_process");
const {chromium} = require("playwright");

const OUT = process.env.GH5_FONT_EVIDENCE_DIR
    || path.join(process.env.RUNNER_TEMP || os.tmpdir(), "gh5-font-evidence");
const CJK_FONT_RE = /(Noto (Sans|Serif) (CJK|SC|TC|JP|KR)|Source Han|WenQuanYi|YaHei|PingFang|SimSun|SimHei|Heiti|Droid Sans Fallback|Hiragino Sans GB)/i;

function readFontconfigEvidence() {
    if (process.platform !== "linux") return {available: false, reason: `platform=${process.platform}`};
    try {
        const families = execFileSync("fc-list", [":lang=zh-cn", "family"], {encoding: "utf8"})
            .split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
        const match = execFileSync("fc-match", ["-f", "%{family}\n%{file}\n", "sans-serif:lang=zh-cn"], {encoding: "utf8"})
            .split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
        return {
            available: true,
            families: [...new Set(families)],
            matchFamily: match[0] || "",
            matchFile: match[1] || "",
        };
    } catch (error) {
        return {available: false, reason: String(error && error.message || error)};
    }
}

const fixture = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
html,body{margin:0;height:100%;background:#f8fafc;color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif}
.sheet{box-sizing:border-box;width:390px;min-height:844px;padding:20px 16px;background:#fff}
h1{margin:0 0 6px;font-size:17px;line-height:1.35}
p{margin:0 0 14px;font-size:12px;line-height:1.6;color:#475569}
.card{display:flex;align-items:flex-start;gap:8px;margin:0 0 10px;padding:10px 12px;border:1px solid #e2e8f0;border-radius:12px}
.dot{flex:0 0 19px;width:19px;height:19px;border-radius:999px;background:#2563eb;color:#fff;font-size:11px;line-height:19px;text-align:center}
.title{font-size:13px;line-height:1.4}
.desc{font-size:12px;line-height:1.5;color:#64748b}
button{width:100%;height:44px;border:0;border-radius:10px;background:#2563eb;color:#fff;font-size:14px}
</style></head><body><main class="sheet">
<h1>配置完成后这样开始</h1>
<p id="zh-probe">中文命中测试：常用、人脉、管家、雷切。字体必须真实渲染，不能用跳过掩盖。</p>
<div class="card"><span class="dot">1</span><div><div class="title">第 1 步标题</div><div class="desc">这里是两行说明文字，用于验证手机端快捷行仍能完整显示且高度压到 56 像素。</div></div></div>
<div class="card"><span class="dot">2</span><div><div class="title">第 2 步标题</div><div class="desc">这里是两行说明文字，用于验证手机端快捷行仍能完整显示且高度压到 56 像素。</div></div></div>
<div class="card"><span class="dot">3</span><div><div class="title">第 3 步标题</div><div class="desc">这里是两行说明文字，用于验证手机端快捷行仍能完整显示且高度压到 56 像素。</div></div></div>
<button type="button">一键创建并开始使用（全自动）</button>
</main></body></html>`;

async function readPlatformFonts(page, selector) {
    const client = await page.context().newCDPSession(page);
    await client.send("DOM.enable");
    await client.send("CSS.enable");
    const {root} = await client.send("DOM.getDocument");
    const {nodeId} = await client.send("DOM.querySelector", {nodeId: root.nodeId, selector});
    if (!nodeId) throw new Error(`未找到字体探针节点：${selector}`);
    const {fonts} = await client.send("CSS.getPlatformFontsForNode", {nodeId});
    return fonts || [];
}

(async () => {
    fs.mkdirSync(OUT, {recursive: true});
    const fontconfig = readFontconfigEvidence();

    // 与 tests/core/lunar-birthday-ui-mount.test.ts 一致：使用 Playwright Chromium。
    const browser = await chromium.launch({headless: true});
    const launchedWith = "playwright-chromium";

    try {
        const context = await browser.newContext({
            viewport: {width: 390, height: 844},
            isMobile: true,
            hasTouch: true,
            deviceScaleFactor: 2,
        });
        const page = await context.newPage();
        await page.setContent(fixture, {waitUntil: "load"});
        await page.waitForTimeout(150);

        const platformFonts = await readPlatformFonts(page, "#zh-probe");
        const metrics = await page.evaluate(() => {
            const height = (selector) => {
                const el = document.querySelector(selector);
                return el ? Math.round(el.getBoundingClientRect().height) : null;
            };
            const probe = document.querySelector("#zh-probe");
            return {
                quickstartItemHeights: [...document.querySelectorAll(".card")].map((el) => Math.round(el.getBoundingClientRect().height)),
                buttonHeight: height("button"),
                horizontalOverflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
                computedFontFamily: probe ? getComputedStyle(probe).fontFamily : null,
            };
        });

        const screenshot = path.join(OUT, "zh-cn-390x844.png");
        await page.screenshot({path: screenshot, fullPage: true});

        const cjkHits = platformFonts.filter((font) => font.glyphCount > 0 && CJK_FONT_RE.test(font.familyName));
        const fontconfigOk = process.platform !== "linux" || (fontconfig.available && fontconfig.families.length > 0);
        const ok = cjkHits.length > 0 && fontconfigOk;
        const evidence = {
            generatedAt: new Date().toISOString(),
            platform: process.platform,
            arch: process.arch,
            launchedWith,
            browserVersion: browser.version(),
            fontconfig,
            computedFontFamily: metrics.computedFontFamily,
            platformFonts,
            cjkHits,
            quickstartItemHeights: metrics.quickstartItemHeights,
            buttonHeight: metrics.buttonHeight,
            horizontalOverflow: metrics.horizontalOverflow,
            screenshot,
            ok,
            failure: ok ? null : "未检测到真实 CJK 字体命中（platform font 或 fc-list 为空）",
        };
        fs.writeFileSync(path.join(OUT, "font-evidence.json"), JSON.stringify(evidence, null, 2));
        console.log(JSON.stringify(evidence, null, 2));
        if (!ok) process.exitCode = 1;
    } finally {
        await browser.close();
    }
})().catch((error) => {
    console.error(error);
    process.exit(1);
});
