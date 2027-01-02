/** @vitest-environment node */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { BUILT_IN_MODULES, getModule, isModuleRetired } from "@/core/modules";
import { computeExperimentalModules, computeLibraryGroups, toggleModuleEnabled } from "@/core/navigation-prefs";
import { defaultSettings, normalizeImportedSettings } from "@/core/settings";

const ROOT = path.resolve(__dirname, "../..");
const t = (k: string) => k;

describe("T-P2-05 · 管家关闭 snippets 模块（保留只读轻入口/数据不丢）", () => {
    it("snippets 标记 retired 且默认不启用；不再出现在可开启/实验台账列表", () => {
        const snippets = getModule("snippets");
        expect(snippets?.retired).toBe(true);
        expect(snippets?.defaultEnabled).toBe(false);
        expect(isModuleRetired("snippets")).toBe(true);
        expect(isModuleRetired("bookmarks")).toBe(false);
        expect(defaultSettings().enabledModules).not.toContain("snippets");

        const groups = computeLibraryGroups({ enabledModules: ["members", "certs"], excludeDisabledPlanned: false, t });
        expect(groups.flatMap((g) => g.modules.map((m) => m.id))).not.toContain("snippets");
        expect(computeExperimentalModules({ enabledModules: ["members", "certs"], t }).map((m) => m.id)).not.toContain("snippets");
        expect(BUILT_IN_MODULES.some((m) => m.id === "snippets")).toBe(true);
    });

    it("老配置自动停用启用位与置顶位，但 dbRefs/schema 数据原样保留（数据零污染）", () => {
        const ref = {
            avId: "20261201000000-snipav1",
            docId: "20261201000000-snipdoc",
            columns: { name: "c-name", content: "c-content", category: "c-cat", tags: "c-tags" },
        };
        const normalized = normalizeImportedSettings({
            enabledModules: ["members", "snippets", "bookmarks"],
            pinnedLedgers: ["snippets", "bookmarks"],
            dbRefs: { snippets: ref },
        });
        expect(normalized.settings.enabledModules).toEqual(["members", "bookmarks"]);
        expect(normalized.settings.dbRefs?.snippets).toEqual(ref);
        expect(normalized.droppedModules).toEqual([]);
    });

    it("退场后 toggleModuleEnabled 不可再开启；历史脏启用位仅清理启用位，不触碰 dbRefs", () => {
        const settings: any = {
            enabledModules: ["certs"],
            pinnedLedgers: ["certs"],
            dbRefs: { snippets: { avId: "av-legacy", columns: { content: "c" } } },
        };
        const off = toggleModuleEnabled(settings, "snippets");
        expect(off).toEqual({ enabled: false, changed: false });
        expect(settings.enabledModules).toEqual(["certs"]);
        expect(settings.dbRefs.snippets.avId).toBe("av-legacy");


    });

    it("写入入口关闭：设置页不列 snippets、快速事件流不再提供便签子动作", () => {
        const settingsSrc = fs.readFileSync(path.join(ROOT, "src/panels/settings-modules-tab.svelte"), "utf8");
        expect(settingsSrc).toContain("!m.retired");
        const flowSrc = fs.readFileSync(path.join(ROOT, "src/panels/quick-event-flow.svelte"), "utf8");
        const line = flowSrc.split("\n").find((l) => l.includes("const subActions: EventSubAction[] ="));
        expect(line).toBeTruthy();
        expect(line).not.toContain('"snippet"');
    });

    it("台账库保留只读轻入口：只读 renderLedgerAll 展示历史数据，无写入调用", () => {
        const libSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/module-library.svelte"), "utf8");
        expect(libSrc).toContain('data-legacy-snippets="readonly"');
        expect(libSrc).toContain("/api/av/renderAttributeView");
        expect(libSrc).toContain("legacySnippetRef?.avId");
        expect(libSrc).not.toContain("saveQuickSnippetRecord");
        expect(libSrc).not.toContain("setCell");
    });

    it("i18n 中英键值对齐，包含只读归档文案", () => {
        const zh = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
        const en = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/en.json"), "utf8"));
        expect(Object.keys(zh).sort()).toEqual(Object.keys(en).sort());
        expect(zh["lib.legacySnippetsTitle"]).toBeTruthy();
        expect(en["lib.legacySnippetsTitle"]).toBeTruthy();
        expect(zh["lib.legacySnippetsHint"]).toContain("小驴常用");
    });
});
