import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "../..");
const scss = fs.readFileSync(path.join(ROOT, "src/styles/design-system.scss"), "utf8");

function mixinBody(name: string): string {
    const start = scss.indexOf(`@mixin ${name}`);
    expect(start, `missing @mixin ${name}`).toBeGreaterThanOrEqual(0);
    const open = scss.indexOf("{", start);
    let depth = 0;
    for (let i = open; i < scss.length; i += 1) {
        if (scss[i] === "{") depth += 1;
        else if (scss[i] === "}") {
            depth -= 1;
            if (depth === 0) return scss.slice(open + 1, i);
        }
    }
    throw new Error(`unterminated @mixin ${name}`);
}

function hexToken(body: string, name: string): string {
    const match = body.match(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})\\s*;`));
    expect(match, `missing hex token --${name}`).not.toBeNull();
    return match![1].toLowerCase();
}

function luminance(hex: string): number {
    const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
    const [r, g, b] = channels.map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

const TEXT_TOKENS = ["lv-faint", "lv-accent", "lv-warn", "lv-amber", "lv-info"];

describe("topic#158 管家 WP2 文本/占位符对比度 ≥4.5:1", () => {
    const themes = [
        {
            name: "light",
            body: mixinBody("light-surfaces"),
            backgrounds: ["lv-canvas", "lv-surface", "lv-surface-2", "lv-accent-soft", "lv-warn-soft", "lv-amber-soft"],
        },
        {
            name: "dark",
            body: mixinBody("dark-surfaces"),
            backgrounds: ["lv-canvas", "lv-surface", "lv-surface-2", "lv-surface-hover"],
        },
    ];

    for (const theme of themes) {
        it(`${theme.name}：faint/accent/warn/amber/info 在主底与常用 soft/hover 底均 ≥ 4.5:1`, () => {
            const failures: string[] = [];
            for (const token of TEXT_TOKENS) {
                const fg = hexToken(theme.body, token);
                for (const bgName of theme.backgrounds) {
                    const bg = hexToken(theme.body, bgName);
                    const ratio = contrast(fg, bg);
                    if (ratio < 4.5) failures.push(`${token} ${fg} on ${bgName} ${bg}: ${ratio.toFixed(2)}`);
                }
            }
            expect(failures, failures.join("\n")).toEqual([]);
        });
    }

    it("三处文本/占位符仍统一消费 --lv-faint", () => {
        expect(scss).toMatch(/&::placeholder\s*\{\s*color:\s*var\(--lv-faint\);\s*\}/);
        expect(scss).toMatch(/input::placeholder\s*\{\s*color:\s*var\(--lv-faint\);\s*\}/);
        const indexScss = fs.readFileSync(path.join(ROOT, "src/index.scss"), "utf8");
        expect(indexScss).toContain(".lv-detail-value.is-empty { color: var(--lv-faint, var(--lv-tx-3));");
    });
});
