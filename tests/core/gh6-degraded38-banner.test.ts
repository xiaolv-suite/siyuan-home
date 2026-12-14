/**
 * GH6：3.8 宿主降级提示守门（数据与帮助 · 写入目标横幅）。
 * 1) 3.8.x → 显示 degraded_3_8 横幅，文案取调用方 i18n；
 * 2) 3.9.0 → 不显示，行为与旧版本一致；
 * 3) 相邻版本（3.80 / 4.0）不误命中。
 */
import { afterEach, describe, expect, it } from "vitest";
import { isKernel38Host, kernel38WriteBanner } from "@/core/encrypted-notebook";

const LOCALIZED = "本仓 i18n 的 3.8 提示文案";

function withKernel(version: string): void {
    (globalThis as unknown as {siyuan?: unknown}).siyuan = { config: { system: { kernelVersion: version } } };
}

describe("GH6 3.8 宿主降级提示", () => {
    afterEach(() => {
        delete (globalThis as unknown as {siyuan?: unknown}).siyuan;
    });

    it("3.8.5 显示 degraded_3_8 横幅，文案走 i18n", () => {
        withKernel("3.8.5");
        expect(isKernel38Host()).toBe(true);
        const banner = kernel38WriteBanner({ action: "管家写入" }, LOCALIZED);
        expect(banner.show).toBe(true);
        expect(banner.reasons).toEqual(["degraded_3_8"]);
        expect(banner.text).toBe(LOCALIZED);
    });

    it("3.9.0 不显示横幅，行为不变", () => {
        withKernel("3.9.0");
        expect(isKernel38Host()).toBe(false);
        const banner = kernel38WriteBanner({ action: "管家写入" }, LOCALIZED);
        expect(banner.show).toBe(false);
        expect(banner.text).toBe("");
        expect(banner.reasons).toEqual([]);
    });

    it("相邻版本不误命中", () => {
        for (const version of ["3.80.1", "4.0.0", "", "12.8.0"]) {
            withKernel(version);
            expect(isKernel38Host()).toBe(false);
        }
    });
});
