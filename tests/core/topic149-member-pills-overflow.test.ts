/**
 * 管家-1（topic#149 P3）：总览成员 chips 右缘渐隐仅在真实横向溢出时显示。
 *
 * 交付口径：
 * - 3/8 人不足滚动（1440×900）时末个 pill 不发灰、无 mask；15 人溢出时右缘保留渐隐提示、+ 可滚达；
 * - 390×844 移动端同样按真实溢出结果切换 mask，不溢出时无 mask；
 * - 浅/深两套外观都不带无条件 mask；
 * - 组件用 ResizeObserver + MutationObserver + scrollWidth - clientWidth 实时判定，CSS 只对 `.is-overflowing` 挂 mask。
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";
import type { Browser } from "playwright";

const ROOT = path.resolve(__dirname, "../..");
const SCSS = fs.readFileSync(path.join(ROOT, "src/styles/design-system.scss"), "utf8");
const OVERVIEW = fs.readFileSync(path.join(ROOT, "src/panels/screens/overview.svelte"), "utf8");
const CSS = sass.compile(path.join(ROOT, "src/index.scss"), { style: "expanded", quietDeps: true }).css;

const NAMES = ["爸爸", "妈妈", "小明", "小红", "外公", "外婆", "爷爷", "奶奶", "哥哥", "姐姐", "弟弟", "妹妹", "舅舅", "姑姑", "叔叔"];

function findBundledHeadlessShell(): string | null {
    const base = path.join(process.env.LOCALAPPDATA ?? "", "ms-playwright");
    if (!base || !fs.existsSync(base)) return null;
    const dirs = fs.readdirSync(base).filter((d) => d.startsWith("chromium_headless_shell-")).sort().reverse();
    for (const dir of dirs) {
        const exe = path.join(base, dir, "chrome-headless-shell-win64", "chrome-headless-shell.exe");
        if (fs.existsSync(exe)) return exe;
    }
    return null;
}

async function launchHeadlessShell(): Promise<Browser> {
    try {
        return await chromium.launch({ headless: true });
    } catch (error) {
        const fallback = findBundledHeadlessShell();
        if (!fallback) throw error;
        return await chromium.launch({ headless: true, executablePath: fallback });
    }
}

function fixture(memberCount: number, appearance: "light" | "dark"): string {
    const names = ["全部", ...NAMES.slice(0, memberCount)];
    const pills = names
        .map((name, i) => `<button type="button" class="lv-m-pill${i === 0 ? " on" : ""}" aria-pressed="${i === 0}">${name}</button>`)
        .join("")
        + `<button type="button" class="lv-m-pill" aria-label="添加" title="成员"><svg width="13" height="13" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor"/></svg></button>`;
    const bg = appearance === "dark" ? "#1c1d22" : "#f7f3eb";
    return `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${CSS}</style>
    <style>html,body{margin:0;height:100%}body{background:${bg}}</style></head>
    <body><div class="lv-home" data-appearance="${appearance}" style="width:100%;height:100%;box-sizing:border-box;overflow:auto">
      <div class="lv-screen"><div class="lv-overview">
        <div class="lv-home-top">
          <div><h1>周四管家</h1><p>2026 年 12 月 19 日 · 未来 30 天有 3 件临期</p></div>
          <div class="lv-home-top__right">
            <div class="lv-member-pills" role="group" aria-label="成员">${pills}</div>
            <div class="lv-tools-popover">
              <button type="button" class="lv-btn ghost sm lv-hero-tools-toggle" aria-haspopup="menu" aria-expanded="false"><svg width="13" height="13" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor"/></svg><span>实用工具</span><svg width="11" height="11" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor"/></svg></button>
            </div>
          </div>
        </div>
      </div></div>
    </div></body></html>`;
}

function readPills() {
    const list = document.querySelector(".lv-member-pills") as HTMLElement;
    const pills = Array.from(list.querySelectorAll(".lv-m-pill")) as HTMLElement[];
    const add = pills[pills.length - 1];
    const r = list.getBoundingClientRect();
    const ar = add.getBoundingClientRect();
    const cs = getComputedStyle(list);
    const overflow = list.scrollWidth > list.clientWidth + 1;
    return {
        overflow,
        scrollWidth: list.scrollWidth,
        clientWidth: list.clientWidth,
        maskImage: cs.maskImage || (cs as any).webkitMaskImage || "none",
        webkitMaskImage: (cs as any).webkitMaskImage || "none",
        paddingRight: cs.paddingRight,
        addInside: ar.left >= r.left - 1 && ar.right <= r.right + 1,
        pillCount: pills.length,
        lastPillRight: ar.right,
        listRight: r.right,
        docOverflow: document.documentElement.scrollWidth - window.innerWidth,
    };
}

describe("管家-1 成员 chips 渐隐仅溢出显示 · 静态契约", () => {
    it("桌面与移动规则只在 .lv-member-pills.is-overflowing 挂 mask，基础横滑规则不再无条件渐隐", () => {
        const start = SCSS.indexOf("@container lv-home (min-width: 761px)");
        const end = SCSS.indexOf("@mixin overview-mobile-layout", start);
        expect(start).toBeGreaterThan(-1);
        expect(end).toBeGreaterThan(start);
        const desktop = SCSS.slice(start, end);
        expect(desktop).toMatch(/\.lv-home \.lv-overview \.lv-member-pills\s*\{[^}]*overflow-x:\s*auto;/);
        expect(desktop).not.toMatch(/\.lv-home \.lv-overview \.lv-member-pills\s*\{[^}]*mask-image/);
        expect(desktop).toMatch(/\.lv-home \.lv-overview \.lv-member-pills\.is-overflowing\s*\{[^}]*mask-image:\s*linear-gradient\(to right/);

        const mobile = SCSS.slice(end, SCSS.indexOf("@mixin overview-touch-targets-44", end));
        expect(mobile).toMatch(/\.lv-home \.lv-overview \.lv-member-pills\s*\{[^}]*overflow-x:\s*auto;/);
        expect(mobile).not.toMatch(/\.lv-home \.lv-overview \.lv-member-pills\s*\{[^}]*mask-image/);
        expect(mobile).toMatch(/\.lv-home \.lv-overview \.lv-member-pills\.is-overflowing\s*\{[^}]*mask-image:\s*linear-gradient\(to right/);
        expect(CSS).toContain(".lv-member-pills.is-overflowing");
    });

    it("组件绑定 is-overflowing，并用 scrollWidth > clientWidth + 1 与 ResizeObserver/MutationObserver 实时判定", () => {
        expect(OVERVIEW).toContain('class="lv-member-pills" class:is-overflowing={memberPillsOverflow}');
        expect(OVERVIEW).toContain("bind:this={memberPillsEl}");
        expect(OVERVIEW).toContain("memberPillsOverflow = el.scrollWidth > el.clientWidth + 1");
        expect(OVERVIEW).toContain("new ResizeObserver(schedule)");
        expect(OVERVIEW).toContain("new MutationObserver(schedule)");
        expect(OVERVIEW).toContain('window.addEventListener("resize", schedule)');
    });
});

describe("管家-1 真实 headless shell 计算（1440×900 / 390×844 × 浅/深 × 3/8/15 成员）", () => {
    it("1440×900：3/8 人无溢出无 mask、末 pill 完整；15 人溢出有 mask、+ 可滚达；浅/深一致", { timeout: 90_000 }, async () => {
        const browser = await launchHeadlessShell();
        try {
            const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, hasTouch: false, isMobile: false });
            const page = await context.newPage();
            for (const appearance of ["light", "dark"] as const) {
                for (const count of [3, 8, 15]) {
                    await page.setContent(fixture(count, appearance), { waitUntil: "load" });
                    await page.waitForTimeout(100);
                    const before = await page.evaluate(readPills);
                    expect(before.pillCount, `${appearance} ${count} 成员 pill 数`).toBe(count + 2);
                    expect(before.maskImage, `${appearance} ${count} 人未挂 is-overflowing 时默认应无 mask`).toBe("none");

                    // 模拟组件 $effect 的同步判定（class:is-overflowing）
                    await page.evaluate(() => {
                        const list = document.querySelector(".lv-member-pills") as HTMLElement;
                        list.classList.toggle("is-overflowing", list.scrollWidth > list.clientWidth + 1);
                    });
                    const m = await page.evaluate(readPills);
                    expect(m.paddingRight).toBe("14px");
                    expect(m.docOverflow).toBe(0);
                    expect(m.overflow).toBe(count === 15);
                    if (count === 15) {
                        expect(m.maskImage, `${appearance} 15 人溢出应显示右缘渐隐`).toContain("linear-gradient");
                        expect(m.webkitMaskImage).toContain("linear-gradient");
                        await page.evaluate(() => {
                            const list = document.querySelector(".lv-member-pills") as HTMLElement;
                            list.scrollLeft = list.scrollWidth;
                        });
                        await page.waitForTimeout(60);
                        const end = await page.evaluate(readPills);
                        expect(end.addInside, `${appearance} 15 人滚动到底后 + 应可见可达`).toBe(true);
                    } else {
                        expect(m.maskImage, `${appearance} ${count} 人未溢出不应有渐隐`).toBe("none");
                        expect(m.addInside, `${appearance} ${count} 人末个 pill 应完整可见`).toBe(true);
                    }
                }
            }
        } finally {
            await browser.close();
        }
    });

    it("390×844 移动/粗指针：3/8/15 人 mask 与真实溢出严格一致；15 人渐隐且 + 可滚达；浅/深一致", { timeout: 90_000 }, async () => {
        const browser = await launchHeadlessShell();
        try {
            const context = await browser.newContext({
                viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 3,
            });
            const page = await context.newPage();
            for (const appearance of ["light", "dark"] as const) {
                for (const count of [3, 8, 15]) {
                    await page.setContent(fixture(count, appearance), { waitUntil: "load" });
                    await page.evaluate(() => {
                        // 模拟组件 $effect：依据真实 scrollWidth/clientWidth 切换 is-overflowing
                        const list = document.querySelector(".lv-member-pills") as HTMLElement;
                        list.classList.toggle("is-overflowing", list.scrollWidth > list.clientWidth + 1);
                    });
                    await page.waitForTimeout(100);
                    const m = await page.evaluate(readPills);
                    expect(m.pillCount).toBe(count + 2);
                    expect(m.paddingRight).toBe("14px");
                    expect(m.docOverflow).toBe(0);
                    if (m.overflow) {
                        expect(m.maskImage, `${appearance} 移动 ${count} 人溢出应有渐隐`).toContain("linear-gradient");
                    } else {
                        expect(m.maskImage, `${appearance} 移动 ${count} 人未溢出应无 mask`).toBe("none");
                        expect(m.addInside, `${appearance} 移动 ${count} 人末 pill 完整可见`).toBe(true);
                    }
                    if (count === 15) {
                        expect(m.overflow, "15 人在 390 必须溢出").toBe(true);
                        await page.evaluate(() => {
                            const list = document.querySelector(".lv-member-pills") as HTMLElement;
                            list.scrollLeft = list.scrollWidth;
                        });
                        await page.waitForTimeout(60);
                        const end = await page.evaluate(readPills);
                        expect(end.addInside, `${appearance} 移动 15 人滚动到底后 + 应可见可达`).toBe(true);
                    }
                }
            }
        } finally {
            await browser.close();
        }
    });
});
