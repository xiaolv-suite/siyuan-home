import { describe, it, expect, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
    liftNativeMenuAboveMobilePanel,
    NATIVE_MENU_LIFT_CLASS,
    nativeMenuZIndex,
} from "@/core/native-menu-layer";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

const docWithPanel = {
    querySelector: (selector: string) => selector === ".b3-dialog--lvmobile" ? ({} as Element) : null,
};
const docWithoutPanel = {
    querySelector: () => null,
};

function fakeMenu() {
    const setProperty = vi.fn();
    const add = vi.fn();
    const element = {
        classList: { add },
        style: { setProperty },
    } as unknown as HTMLElement;
    return { menu: { element }, setProperty, add };
}

describe("native-menu-layer 移动端原生菜单层级", () => {
    it("宿主 z-index 13 / 0 / 1500 时都高于移动面板 1000", () => {
        expect(nativeMenuZIndex(13)).toBe(1001);
        expect(nativeMenuZIndex(0)).toBe(1001);
        expect(nativeMenuZIndex(undefined)).toBe(1001);
        expect(nativeMenuZIndex(1500)).toBe(1501);
        expect(nativeMenuZIndex(13, 1200)).toBe(1201);
    });

    it("移动面板存在时才抬层，写 inline important 并加标记类", () => {
        const { menu, setProperty, add } = fakeMenu();
        expect(liftNativeMenuAboveMobilePanel(menu, { doc: docWithPanel, hostZ: 13 })).toBe(true);
        expect(setProperty).toHaveBeenCalledWith("z-index", "1001", "important");
        expect(add).toHaveBeenCalledWith(NATIVE_MENU_LIFT_CLASS);
    });

    it("桌面/无移动面板不处理；无元素安全返回", () => {
        const { menu, setProperty } = fakeMenu();
        expect(liftNativeMenuAboveMobilePanel(menu, { doc: docWithoutPanel })).toBe(false);
        expect(setProperty).not.toHaveBeenCalled();
        expect(liftNativeMenuAboveMobilePanel(null, { doc: docWithPanel, hostZ: 13 })).toBe(false);
    });

    it("成员卡/台账行菜单打开后都调用抬层助手", () => {
        expect(read("src/panels/screens/member-card.svelte")).toContain("raiseNativeMenuAboveMobilePanel(menu)");
        expect(read("src/panels/screens/ledger-table.svelte")).toContain("raiseNativeMenuAboveMobilePanel(menu)");
        expect(read("src/core/native-menu-layer.ts")).toContain('setProperty("z-index"');
    });
});
