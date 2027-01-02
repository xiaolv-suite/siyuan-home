import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "../..");
const indexSource = readFileSync(resolve(root, "src/index.scss"), "utf8");
const designSource = readFileSync(resolve(root, "src/styles/design-system.scss"), "utf8");

describe("topic#75 第一批：管家手机端尺度", () => {
    it("移动宿主定义第一批 token，不污染桌面", () => {
        expect(indexSource).toMatch(/\.lv-mobile-host,\s*\.b3-dialog--lvmobile\s*\{[^}]*--lv-m-text-body:\s*calc\(var\(--lvf\)\s*\*\s*\.90625\);[^}]*--lv-m-text-title:\s*calc\(var\(--lvf\)\s*\*\s*1\.0625\);[^}]*--lv-m-control:\s*44px;/s);
    });

    it("底栏单项 49→44，容器去掉上下多余内边距但保留 safe-area", () => {
        expect(indexSource).toMatch(/\.lv-mobile-bottom-nav\s*\{[^}]*padding:\s*0 12px max\(env\(safe-area-inset-bottom, 0px\), 16px\);/s);
        expect(indexSource).toMatch(/\.lv-mob-nav-item\s*\{[^}]*min-height:\s*var\(--lv-m-control, 44px\);[^}]*height:\s*var\(--lv-m-control, 44px\);[^}]*padding:\s*0;/s);
    });

    it("向导欢迎标题 18→17，快速记录仍保持 44 热区", () => {
        expect(designSource).toMatch(/\.b3-dialog--lvmobile \.lv-wiz__welcome,[\s\S]*?font-size:\s*17px;/);
        expect(designSource).toMatch(/\.lv-capture-sheet \.lv-capture-mode-btn\s*\{[^}]*min-height:\s*44px;[^}]*height:\s*44px;/s);
    });
});
