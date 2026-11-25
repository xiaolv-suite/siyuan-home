import { describe, it, expect, vi } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as sass from "sass";
import { LaunchpadController } from "@/core/hub/launchpad-controller";
import { lvNotify } from "@/libs/notice";

const ROOT = path.resolve(__dirname, "../..");

describe("P1/P2 回归：深色模式根治、e2e-isolated 沙箱改造与体验细节清零", () => {
    it("1. 严禁挂载跨仓 [data-lv-ui='v2'] 被 lv-ui.css !important 劫持为 #f4f5fb/#ffffff", () => {
        const filesToCheck = [
            "src/panels/tab-panel.svelte",
            "src/panels/settings.svelte",
            "src/libs/dialog.ts",
            "src/core/mobile-controller.ts",
            "src/core/dialog-a11y.ts",
            "src/index.scss",
        ];
        for (const rel of filesToCheck) {
            const content = fs.readFileSync(path.join(ROOT, rel), "utf8");
            expect(content, `${rel} must not use data-lv-ui`).not.toContain('data-lv-ui="v2"');
            expect(content, `${rel} must not scope [data-lv-ui="v2"]`).not.toContain('[data-lv-ui="v2"]');
        }
    });

    it("2. 编译后 index.scss 在 midnight(html[data-theme-mode='dark']) 下覆盖桌面/设置/移动底栏且对齐 doc#22 v2 暖炭黑", () => {
        const compiled = sass.compile(path.join(ROOT, "src/index.scss")).css;
        expect(compiled).toContain("--lv-canvas: #14161a");
        expect(compiled).toContain("--lv-surface: #1c1f25");
        expect(compiled).toContain("--lv-surface-2: #23272f");
        expect(compiled).toContain("--lv-tx: #eceff4");
        expect(compiled).toContain("--b3-theme-secondary: var(--lv-surface-2)");
        expect(compiled).not.toContain("--b3-theme-secondary: var(--lv-amber)");
        // 确保 .b3-dialog--lvmobile 暗色规则在源码顺序上位于普通 .b3-dialog 之后（不被 light-surfaces 反向覆盖）
        const lastLightIdx = compiled.lastIndexOf("--lv-canvas: #f6f7f9");
        const lastDarkIdx = compiled.lastIndexOf("--lv-canvas: #14161a");
        expect(lastDarkIdx).toBeGreaterThan(lastLightIdx);
    });

    it("3. scripts/e2e-isolated.mjs 已彻底移除 Stop-Process/旧沙箱并接入 gate-h3-sandbox-runner 与 Wave 2 Step 14", () => {
        const src = fs.readFileSync(path.join(ROOT, "scripts/e2e-isolated.mjs"), "utf8");
        expect(src).not.toMatch(/Stop-Process/i);
        expect(src).not.toContain("stopPreviousIsolatedKernel");
        expect(src).not.toContain("dbRefs?.adhoc?.docId");
        expect(src).toContain("gate-h3-sandbox-runner.mjs");
        expect(src).toContain("runInGateH3Sandbox");
        expect(src).toContain('serviceWorkers: "block"');
        expect(src).toContain("custom-lv-source");
        expect(src).toContain("home-event-v2");
    });

    it("4. P2：移除（内测版）多余后缀，且未勾选模块引导收敛「正在为 0 个模块创建台账」提示", async () => {
        const zh = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
        const en = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/en.json"), "utf8"));
        const pluginJson = JSON.parse(fs.readFileSync(path.join(ROOT, "plugin.json"), "utf8"));
        const webhookSrc = fs.readFileSync(path.join(ROOT, "src/core/webhook.ts"), "utf8");

        expect(pluginJson.displayName["zh-CN"]).toBe("小驴管家");
        expect(JSON.stringify(zh)).not.toContain("内测版");
        expect(webhookSrc).not.toContain("内测版");
        expect(Object.keys(zh).sort()).toEqual(Object.keys(en).sort());

        const notices: string[] = [];
        const spy = vi.spyOn(lvNotify, "capsule").mockImplementation((opts: any) => {
            notices.push(String(opts?.message ?? ""));
            return "";
        });

        try {
            const fakePlugin: any = {
                settings: {
                    enabledModules: ["members"],
                    members: [{ id: "m1", name: "我", role: "self" }],
                    dbRefs: { members: { avId: "av-m" } },
                    onboarded: false,
                },
                i18nText: (k: string) => zh[k] ?? k,
                ensureCoreLedgers: async () => ({ issues: [] }),
                saveData: async () => undefined,
                loadData: async () => null,
                emitHubChanged: () => undefined,
                refreshHub: async () => undefined,
            };
            const ctrl = new LaunchpadController(fakePlugin);
            await ctrl.finishOnboarding({ roles: ["self"], children: 0 }, []);
            expect(notices.some((m) => m.includes("0 个模块"))).toBe(false);
            expect(notices.some((m) => m.includes("初始化基础家庭配置"))).toBe(true);
            expect(notices.some((m) => m.includes("基础家庭配置已就绪"))).toBe(true);
        } finally {
            spy.mockRestore();
        }
    });
});
