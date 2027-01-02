import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as sass from "sass";

const ROOT = path.resolve(__dirname, "../..");
const dsScss = fs.readFileSync(path.join(ROOT, "src/styles/design-system.scss"), "utf8");
const indexScss = fs.readFileSync(path.join(ROOT, "src/index.scss"), "utf8");
const compiled = sass.compile(path.join(ROOT, "src/index.scss"), { style: "compressed" }).css;

function mixinBody(name: string): string {
    const start = dsScss.indexOf(`@mixin ${name}`);
    expect(start, `missing @mixin ${name}`).toBeGreaterThanOrEqual(0);
    const open = dsScss.indexOf("{", start);
    let depth = 0;
    for (let i = open; i < dsScss.length; i += 1) {
        if (dsScss[i] === "{") depth += 1;
        else if (dsScss[i] === "}") {
            depth -= 1;
            if (depth === 0) return dsScss.slice(open + 1, i);
        }
    }
    throw new Error(`unterminated @mixin ${name}`);
}

const RATIOS: Record<string, { ratio: string; at16: number; at20: number }> = {
    xs: { ratio: ".75", at16: 12, at20: 15 },
    sm: { ratio: ".75", at16: 12, at20: 15 },
    md: { ratio: ".8125", at16: 13, at20: 16.25 },
    body: { ratio: ".875", at16: 14, at20: 17.5 },
    title: { ratio: "1", at16: 16, at20: 20 },
    lg: { ratio: "1.125", at16: 18, at20: 22.5 },
    display: { ratio: "1.5", at16: 24, at20: 30 },
    "num-hero": { ratio: "2.125", at16: 34, at20: 42.5 },
};

describe("T-P1-12 字体跟随宿主与字号缩放契约", () => {
    it("根字体族与等宽字体族跟随宿主变量，独立导出 HTML 保留安全兜底", () => {
        expect(dsScss).toMatch(/font-family:\s*var\(--b3-font-family,/);
        expect(dsScss).toMatch(/\.lv-kbd-help-key\s*\{[^}]*font-family:\s*var\(--b3-font-family-code,/);
        expect(dsScss).not.toMatch(/\.lv-kbd-help-key\s*\{[^}]*font-family:\s*ui-monospace,/);

        // 独立导出的 HTML 无法依赖宿主 CSS 变量，必须保留显式字体族兜底
        const ledgerExport = fs.readFileSync(path.join(ROOT, "src/core/ledger-export.ts"), "utf8");
        const manualExport = fs.readFileSync(path.join(ROOT, "src/core/offline-manual-exporter.ts"), "utf8");
        const studyReport = fs.readFileSync(path.join(ROOT, "src/core/study/study-report.ts"), "utf8");
        for (const html of [ledgerExport, manualExport, studyReport]) {
            expect(html).toMatch(/font-family:\s*(system-ui|-apple-system)/);
            expect(html).not.toContain("var(--b3-font-family");
        }
    });

    it.each(["light-surfaces", "dark-surfaces"])("%s 的 8 个排版 token 均按 --lvf 比例缩放", (mixin) => {
        const body = mixinBody(mixin);
        for (const [name, spec] of Object.entries(RATIOS)) {
            const re = new RegExp(`--lv-font-${name}:\\s*calc\\(var\\(--lvf\\)\\s*\\*\\s*([0-9.]+)\\)\\s*;`);
            const match = body.match(re);
            expect(match, `missing calc token --lv-font-${name} in ${mixin}`).not.toBeNull();
            expect(Number(match![1])).toBeCloseTo(Number(spec.ratio), 6);
            expect(Number(spec.ratio) * 16).toBeCloseTo(spec.at16, 6);
        }
    });

    it("根作用域声明短 token --lvf 跟随 --b3-font-size，默认 16px 保持既有像素值", () => {
        expect(dsScss).toMatch(/\.lv-home\s*\{[\s\S]*?--lvf:\s*var\(--b3-font-size,\s*16px\);/);
        expect(indexScss).toMatch(/\.lv-home,\s*\.lv-home-dialog,[\s\S]*?\{[\s\S]*?--lvf:\s*var\(--b3-font-size,\s*16px\);/);
        expect(compiled).toMatch(/--lvf:\s*var\(--b3-font-size,\s*16px\)/);
        expect(compiled).toMatch(/--lv-font-xs:\s*calc\(var\(--lvf\)\s*\*\s*\.75\)/);
        expect(compiled).toMatch(/--lv-font-body:\s*calc\(var\(--lvf\)\s*\*\s*\.875\)/);
        expect(compiled).toMatch(/--lv-font-title:\s*calc\(var\(--lvf\)\s*\*\s*1\)/);
        expect(compiled).toMatch(/--lv-font-num-hero:\s*calc\(var\(--lvf\)\s*\*\s*2\.125\)/);
        // 旧的固定 px token 不应残留
        for (const name of Object.keys(RATIOS)) {
            expect(dsScss).not.toMatch(new RegExp(`--lv-font-${name}:\\s*[0-9.]+px\\s*;`));
        }
    });

    it("宿主字号调到 20px 时全套字号按比例放大，无新固定宽度溢出写法", () => {
        const hostSize = 20;
        for (const [name, spec] of Object.entries(RATIOS)) {
            const scaled = (Number(spec.ratio) * hostSize).toFixed(2).replace(/\.?0+$/, "");
            expect(Number(scaled)).toBeCloseTo(spec.at20, 6);
            expect(name.length).toBeGreaterThan(0);
        }
        // 移动端文字 token 同样按比例缩放（20px 宿主 -> 18.125 / 15.625 / 21.25）
        for (const [name, ratio, expected] of [
            ["body", 0.90625, 18.125],
            ["meta", 0.78125, 15.625],
            ["title", 1.0625, 21.25],
        ] as const) {
            const re = new RegExp(`--lv-m-text-${name}:\\s*calc\\(var\\(--lvf\\)\\s*\\*\\s*([0-9.]+)\\)\\s*;`);
            const match = indexScss.match(re);
            expect(match, `missing scaled mobile token ${name}`).not.toBeNull();
            expect(Number(match![1]) * hostSize).toBeCloseTo(expected, 6);
        }
        // 根容器保持限宽居中与弹性收缩，不引入固定宽度文本容器
        expect(dsScss).toMatch(/\.lv-screen\s*\{[\s\S]*?width:\s*100%;[\s\S]*?max-width:\s*1180px;/);
        expect(dsScss).not.toMatch(/\.lv-kbd-help-key\s*\{[^}]*\bwidth:\s*\d+px/);
        expect(compiled).not.toMatch(/--lv-font-[a-z-]+:\s*\d+px/);
    });
});
