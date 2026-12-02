import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const readSrc = (rel: string) => readFileSync(join(ROOT, rel), "utf8");

describe("UI Batch 1 专项修复静态契约（小驴管家）", () => {
    it("1. 681px~900px 导航断点一致且窄屏顶栏保持单行 flex 不掉头像", () => {
        const indexScss = readSrc("src/index.scss");
        const dsScss = readSrc("src/styles/design-system.scss");
        expect(indexScss).toContain("@container lv-home (max-width: 900px)");
        expect(indexScss).toContain("@media (max-width: 900px)");
        expect(indexScss).not.toContain("@container lv-home (max-width: 680px)");
        expect(dsScss).not.toContain('"brand status actions" "tabs tabs tabs"');
    });

    it("2. Wave 2 一物一档迁移向导具备 Esc 拦截、父容器高度钳制与加载/空态", () => {
        const wiz = readSrc("src/panels/entity-migration-wizard.svelte");
        expect(wiz).toContain("onkeydowncapture={handleWizardKeydown}");
        expect(wiz).toContain('e.key === "Escape"');
        expect(wiz).toContain("min(100%, calc(100dvh - 32px))");
        expect(wiz).toContain("busy && !preview");
        expect(wiz).toContain("preview.modules.length === 0");
    });

    it("3. 设置页生日去重与 Webhook 启用开关行采用 2 子元素结构（兼容 row-reverse）", () => {
        const tab = readSrc("src/panels/settings-reminders-tab.svelte");
        // Both toggle rows must put input.b3-switch before .fn__flex-column instead of 3 direct children
        expect(tab).toMatch(/lv-settings__row--toggle"[^>]*>\s*<input type="checkbox" class="b3-switch" aria-label=\{t\("members\.dedupeContactsBirthdayGlobal"\)\}/);
        expect(tab).toMatch(/lv-settings__row--toggle"[^>]*>\s*<input type="checkbox" class="b3-switch" aria-label=\{t\("settings\.webhookEnable"\)\}/);
    });

    it("4. P1 高感知细节：提醒标题收缩防压扁徽标、左栏更多菜单向右展开、访客横幅可换行", () => {
        const card = readSrc("src/panels/screens/reminder-card.svelte");
        const dsScss = readSrc("src/styles/design-system.scss");
        expect(card).toContain('class="lv-rem-title-text"');
        expect(dsScss).toContain(".lv-rem-title-text { min-width: 0; flex: 0 1 auto;");
        expect(dsScss).toContain(".lv-hub-more[open] > .lv-ledger-more__menu { left: 0; right: auto; }");
        expect(dsScss).toMatch(/\.lv-guest-banner\s*\{[^}]*flex-wrap:\s*wrap;/);
    });
});
