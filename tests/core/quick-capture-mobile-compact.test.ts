import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");
const captureSource = readFileSync(resolve(root, "src/panels/quick-capture.svelte"), "utf8");
const designSource = readFileSync(resolve(root, "src/styles/design-system.scss"), "utf8");
const compactStart = designSource.indexOf("手机端快速记录弹窗紧凑化");
const compactBlock = designSource.slice(compactStart, designSource.indexOf("宽屏统一使用左侧单一导航", compactStart));

describe("快速记录弹窗手机端紧凑化（topic#70）", () => {
    it("弹窗根节点带 lv-capture-sheet 作用域，样式只影响快速记录", () => {
        expect(captureSource).toContain('class="lv-sheet lv-capture-sheet"');
        expect(compactBlock).toContain(".lv-capture-sheet .lv-capture-mode-bar");
        expect(compactBlock).toContain(".lv-capture-sheet .lv-event-subnav");
        expect(compactBlock).toContain(".lv-capture-sheet .lv-sheet-foot");
    });

    it("页签 44px、分组 2 列 44px、随手便签整行", () => {
        expect(compactBlock).toMatch(/\.lv-capture-sheet \.lv-capture-mode-btn\s*\{[^}]*min-height:\s*44px;[^}]*height:\s*44px;/s);
        expect(compactBlock).toMatch(/\.lv-capture-sheet \.lv-event-subnav\s*\{[^}]*grid-template-columns:\s*repeat\(2,\s*minmax\(0,\s*1fr\)\)/s);
        expect(compactBlock).toMatch(/\.lv-capture-sheet \.lv-event-subbtn\s*\{[^}]*min-height:\s*44px;[^}]*height:\s*44px;/s);
        expect(compactBlock).toMatch(/\.lv-event-subbtn:last-child:nth-child\(odd\)\s*\{[^}]*grid-column:\s*1 \/ -1/s);
    });

    it("所有可交互按钮实际热区 ≥44px（视觉紧凑不靠压高度）", () => {
        const rules = [
            /\.lv-capture-sheet \.lv-capture-mode-btn\s*\{[^}]*min-height:\s*44px;[^}]*height:\s*44px;/s,
            /\.lv-capture-sheet \.lv-event-subbtn\s*\{[^}]*min-height:\s*44px;[^}]*height:\s*44px;/s,
            /\.b3-button--cancel\s*\{[^}]*min-height:\s*44px;[^}]*height:\s*44px;/s,
            /\.lv-btn\.primary\s*\{[^}]*min-height:\s*44px;[^}]*height:\s*44px;/s,
            /\.lv-btn\.ghost\s*\{[^}]*min-height:\s*44px;[^}]*height:\s*44px;/s,
            /\.lv-btn:not\(\.primary\):not\(\.ghost\)\s*\{[^}]*min-height:\s*44px;[^}]*height:\s*44px;/s,
        ];
        for (const rule of rules) expect(compactBlock).toMatch(rule);
    });

    it("底部动作改为取消+保存并关闭同一行，保存并继续降级为第二行文本按钮", () => {
        expect(compactBlock).toMatch(/\.lv-capture-sheet \.lv-sheet-foot\s*\{[^}]*flex-wrap:\s*wrap/s);
        expect(compactBlock).toMatch(/\.b3-button--cancel\s*\{[^}]*order:\s*1;[^}]*flex:\s*1 1 34%/s);
        expect(compactBlock).toMatch(/\.lv-btn\.primary\s*\{[^}]*order:\s*2;[^}]*flex:\s*1\.2 1 50%/s);
        expect(compactBlock).toMatch(/\.lv-btn:not\(\.primary\):not\(\.ghost\)\s*\{[^}]*order:\s*3;[^}]*flex:\s*1 1 100%/s);
        expect(compactBlock).toMatch(/\.lv-btn:not\(\.primary\):not\(\.ghost\)\s*\{[^}]*background:\s*transparent/s);
    });

    it("桌面基础布局未被覆盖（紧凑规则只在 ≤640px 生效）", () => {
        const firstCompact = designSource.indexOf("手机端快速记录弹窗紧凑化");
        const mediaStart = designSource.indexOf("@media (max-width: 640px)", firstCompact);
        const mediaEnd = designSource.indexOf("\n  }", mediaStart);
        expect(mediaStart).toBeGreaterThan(-1);
        expect(mediaEnd).toBeGreaterThan(mediaStart);
        const before = designSource.slice(0, mediaStart);
        expect(before).toContain(".lv-capture-mode-btn {");
        expect(before).not.toContain("grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .lv-capture-sheet");
    });
});
