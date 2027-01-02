import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("T-P1-12 顶栏 ≥4 图标自动提示收拢到小驴罗盘", () => {
    it("管家通过 lvLaunchpad.register 注册自己的入口", () => {
        const controller = read("src/core/hub/launchpad-controller.ts");
        expect(controller).toMatch(/lvLaunchpad\.register\(\{[\s\S]*?id:\s*"siyuan-home"/);
        expect(controller).toContain("registerLaunchpadEntry");
    });

    it("共享 lv-kit 注册入口时触发 onboarding 与顶栏收敛引导", () => {
        const kit = read("src/libs/lv-notice-kit.ts");
        expect(kit).toMatch(/register\(item: LvLaunchpadItem\)[\s\S]*?maybeShowOnboardingCard\(\)[\s\S]*?scheduleTopBarConvergence\(/);
        expect(kit).toMatch(/if \(items\.length < 3\) return;[\s\S]*?maybeShowOnboardingCard\?\.\(\)/);
        expect(kit).toMatch(/function maybeShowDesktopConvergenceOnboarding\([\s\S]*?maybeShowDesktopConvergenceOnboarding\?\.\(/);
        expect(kit).toMatch(/activeItems\.length >= 2[\s\S]{0,220}maybeShowDesktopConvergenceOnboarding\(activeItems\.length\)/);
    });

    it("罗盘分包导出自动提示函数并内置 ≥3 项门槛", () => {
        const compassChunk = read("public/lv-kit-compass.js");
        expect(compassChunk).toMatch(/maybeShowOnboardingCard\s*:/);
        expect(compassChunk).toMatch(/maybeShowDesktopConvergenceOnboarding\s*:/);
        expect(compassChunk).toMatch(/\.length<3\|\|/);
        expect(compassChunk).toContain("launchpad-onboarding");
        expect(compassChunk).toContain("launchpad-convergence");
    });
});
