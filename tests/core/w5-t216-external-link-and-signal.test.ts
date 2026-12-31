import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("T-W2-16 第二批：管家外链安全与极速记录 signal", () => {
    it("bookmarks 失效链接测试按钮使用 noopener,noreferrer", () => {
        const src = read("src/core/bookmarks.ts");
        expect(src).toMatch(/window\.open\(item\.url,\s*"_blank",\s*"noopener,noreferrer"\)/);
        const bare = src.split(/\r?\n/).filter((line) => /window\.open\(/.test(line) && !/noopener/.test(line));
        expect(bare).toEqual([]);
    });

    it("settings-about-tab 仓库链接使用 noopener,noreferrer", () => {
        const src = read("src/panels/settings-about-tab.svelte");
        expect(src).toMatch(/window\.open\("https:\/\/github\.com\/xiaolv-suite\/siyuan-home",\s*"_blank",\s*"noopener,noreferrer"\)/);
    });

    it("quick-capture 调用 parseQuickEntryWithAi 时传入带超时的 AbortSignal", () => {
        const src = read("src/panels/quick-capture.svelte");
        expect(src).toMatch(/new AbortController\(\)/);
        expect(src).toMatch(/parseQuickEntryWithAi\(raw,\s*controller \? \{ signal: controller\.signal \} : undefined\)/);
        expect(src).toMatch(/clearTimeout\(timeoutTimer\)/);
    });
});
