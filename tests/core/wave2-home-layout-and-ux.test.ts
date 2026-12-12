import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as sass from "sass";
import { BUILT_IN_MODULES } from "@/core/modules";
import { READY_ENTITY_MODULES, isReadyEntityModule } from "@/core/entity-doc-binding";
import { filterCertCaptureFields, getCaptureAssetFields, getCaptureFields } from "@/core/capture";
import { CERTS_SCHEMA } from "@/core/schema-catalog";

const ROOT = path.resolve(__dirname, "../..");
const readSrc = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("Wave 2 · 路A：小驴管家竖排挤字根治、快捷键、台账一物一档与文档校准", () => {
    const dsScss = readSrc("src/styles/design-system.scss");
    const compiled = sass.compile(path.join(ROOT, "src/index.scss"), { style: "compressed" }).css;

    it("1. P0 提醒行 .lv-rem-ops 脱离正常流（0px 占位）且 .lv-rem-t 具备最小宽度保护", () => {
        expect(dsScss).toMatch(/\.lv-rem-t\s*\{\s*flex:\s*1\s+1\s+220px;\s*min-width:\s*min\(220px,\s*100%\);/);
        expect(dsScss).toMatch(/\.lv-rem-ops\s*\{[\s\S]*?position:\s*absolute;[\s\S]*?opacity:\s*0;\s*pointer-events:\s*none;/);
        expect(dsScss).toMatch(/&:hover\s+\.lv-rem-ops,\s*&:focus-within\s+\.lv-rem-ops\s*\{\s*opacity:\s*1;\s*pointer-events:\s*auto;/);
        // 触屏与窄容器复位为流内换行，不遮挡标题
        expect(dsScss).toMatch(/@media\s*\(hover:\s*none\),\s*\(pointer:\s*coarse\)\s*\{[\s\S]*?\.lv-rem\s+\.lv-rem-ops\s*\{\s*position:\s*static;/);
        expect(dsScss).toMatch(/@container\s+lv-home\s*\(max-width:\s*760px\)\s*\{[\s\S]*?\.lv-rem\s+\.lv-rem-ops\s*\{\s*position:\s*static;/);
        // 同类行容器防挤字保护
        expect(dsScss).toMatch(/\.lv-trash-item\s*\{[\s\S]*?flex-wrap:\s*wrap;/);
        expect(dsScss).toMatch(/\.lv-trash-info\s*\{[\s\S]*?flex:\s*1\s+1\s+180px;/);
        expect(dsScss).toMatch(/\.lv-expiring-item\s*\{[\s\S]*?flex-wrap:\s*wrap;/);
        expect(dsScss).toMatch(/&-item-t\s*\{\s*min-width:\s*min\(160px,\s*100%\);\s*flex:\s*1\s+1\s+160px;/);
        // 零 :has( 与零 blur>=15px
        expect(compiled).not.toContain(":has(");
        const blurs = [...compiled.matchAll(/blur\((\d+(?:\.\d+)?)px\)/g)].map((m) => Number(m[1]));
        expect(blurs.every((v) => v < 15)).toBe(true);
    });

    it("2. tab-panel 补齐 G（含 PIN 校验保护）/ 1~5 / ? 工作台快捷键与输入态/IME 守卫", () => {
        const tabPanel = readSrc("src/panels/tab-panel.svelte");
        expect(tabPanel).toContain('const SCREEN_HOTKEYS: readonly ScreenId[] = ["overview", "reminders", "ledger", "members", "library"]');
        expect(tabPanel).toContain("if (e.isComposing || e.keyCode === 229) return;");
        expect(tabPanel).toMatch(/if\s*\(e\.key === "g" \|\| e\.key === "G"\)\s*\{[\s\S]*?toggleGuestMode\(\)/);
        expect(tabPanel).toMatch(/if\s*\(e\.key >= "1" && e\.key <= "5"\)/);
        expect(tabPanel).toMatch(/if\s*\(e\.key === "\?"\)\s*\{[\s\S]*?openShortcutHelp\(\)/);
        expect(tabPanel).toContain("openGuestPinVerifyDialog");
        expect(tabPanel).toContain("openModalShell");
    });

    it("3. 台账库对 10 类核心实体透明标注「一物一档」能力，轻台账带清晰能力说明", () => {
        const readyIds = new Set(BUILT_IN_MODULES.filter((m) => m.devStatus === "ready").map((m) => m.id));
        expect(READY_ENTITY_MODULES).toHaveLength(10);
        for (const id of READY_ENTITY_MODULES) {
            expect(readyIds.has(id), id).toBe(true);
            expect(isReadyEntityModule(id), id).toBe(true);
        }
        const libSvelte = readSrc("src/panels/screens/module-library.svelte");
        expect(libSvelte).toContain("isReadyEntityModule");
        expect(libSvelte).toContain('t("lib.oneDocPerItemBadge")');
        expect(libSvelte).toContain('t("lib.lightCapabilityShort")');
        const zh = JSON.parse(readSrc("public/i18n/zh-CN.json"));
        const en = JSON.parse(readSrc("public/i18n/en.json"));
        for (const k of [
            "lib.oneDocPerItemBadge",
            "lib.oneDocPerItemHint",
            "lib.lightCapabilityShort",
            "lib.lightCapabilityHint",
            "shortcuts.helpTitle",
            "shortcuts.keyGuest",
            "shortcuts.keyTabs",
            "shortcuts.keyHelp",
        ]) {
            expect(typeof zh[k]).toBe("string");
            expect(typeof en[k]).toBe("string");
            expect(zh[k].length).toBeGreaterThan(0);
            expect(en[k].length).toBeGreaterThan(0);
        }
    });

    it("4. README.md 与 README.en.md 统一快捷键、Webhook 口径与左侧导航架构", () => {
        const readme = readSrc("README.md");
        const readmeEn = readSrc("README.en.md");
        expect(readme).not.toMatch(/(?<!Ctrl \+ )Alt \+ H/);
        expect(readme).not.toContain("企业微信");
        expect(readme).not.toContain("飞书");
        expect(readme).not.toContain("钉钉");
        expect(readme).toContain("Ctrl + Alt + H");
        expect(readme).toContain("⌥⌘H");
        expect(readme).toContain("Bark");
        expect(readme).toContain("ntfy");
        expect(readme).toContain("tab-rail-nav");
        expect(readmeEn).toContain("Ctrl+Alt+H");
        expect(readmeEn).toContain("tab-rail-nav");
        expect(readmeEn).toContain("Shortcuts Help");
    });

    it("5. 快速记录「证件管理」按选中的证件分类动态过滤 x_cert_* 上传槽与专属字段", () => {
        const rawCapture = getCaptureFields(CERTS_SCHEMA);
        const declared = new Set(rawCapture.map((c) => c.key));
        const rawAssets = getCaptureAssetFields(CERTS_SCHEMA).filter((c) => !declared.has(c.key));

        // 未选分类：0 个无关 x_cert_* 字段，仅保留通用附件
        const noneAssets = filterCertCaptureFields(rawAssets, "certs", "");
        expect(noneAssets.map((c) => c.key)).toEqual(["attachments"]);

        // 选中毕业证（graduation_cert）：仅含通用 attachments + x_cert_graduation_scan，绝不含身份证/护照/驾驶证等无关上传槽
        const gradAssets = filterCertCaptureFields(rawAssets, "certs", "graduation_cert");
        expect(gradAssets.map((c) => c.key)).toEqual(["attachments", "x_cert_graduation_scan"]);
        expect(gradAssets.some((c) => ["x_cert_id_front", "x_cert_passport_scan", "x_cert_driver_scan"].includes(c.key))).toBe(false);

        // 选中身份证（id）：仅含通用 attachments + 正反面扫描件
        const idAssets = filterCertCaptureFields(rawAssets, "certs", "id");
        expect(idAssets.map((c) => c.key)).toEqual(["attachments", "x_cert_id_front", "x_cert_id_back"]);

        // 选中护照（passport）与驾驶证（driver_license）
        expect(filterCertCaptureFields(rawAssets, "certs", "passport").map((c) => c.key)).toEqual(["attachments", "x_cert_passport_scan"]);
        expect(filterCertCaptureFields(rawAssets, "certs", "driver_license").map((c) => c.key)).toEqual(["attachments", "x_cert_driver_scan"]);

        // 草稿防丢保护：切换分类时若某 x_cert_* 字段已附带草稿值，则继续保留展示
        const draftKept = filterCertCaptureFields(rawAssets, "certs", "graduation_cert", {
            x_cert_id_front: [{ name: "front.jpg" }],
        });
        expect(draftKept.map((c) => c.key)).toEqual(["attachments", "x_cert_id_front", "x_cert_graduation_scan"]);

        // quick-capture.svelte 与 quick-capture-form.svelte 均已接入 filterCertCaptureFields
        expect(readSrc("src/panels/quick-capture.svelte")).toContain("filterCertCaptureFields");
        expect(readSrc("src/panels/quick-capture-form.svelte")).toContain("filterCertCaptureFields");
    });

    it("6. src/index.ts 与 dist/index.js 零裸模块动态 import('siyuan')", () => {
        const indexSrc = readSrc("src/index.ts");
        expect(indexSrc).not.toMatch(/import\(\s*["']siyuan["']\s*\)/);
        const distJsPath = path.join(ROOT, "dist/index.js");
        if (fs.existsSync(distJsPath)) {
            const distJs = fs.readFileSync(distJsPath, "utf8");
            expect(distJs).not.toMatch(/import\(\s*["']siyuan["']\s*\)/);
        }
    });
});
