/**
 * topic#100 P1-5 回归：390×844 快速记录弹层被提醒横幅遮挡、底部动作被底栏裁切。
 *
 * 现场（隔离 390×844 真实移动前端 + 真实提醒卡）：
 * - `#lv-notice-host` 由 lv-notice-kit 内联写入 z-index 1200，压在 `.lv-modal`（270）之上，
 *   完整盖住「快速记录」标题与「记日常流水 / 建立档案记录」两个主选项（elementFromPoint 命中的
 *   是 `.lv-notice-header` / `.lv-notice-actions`，不是按钮）；
 * - 移动底栏 `.lv-mobile-bottom-nav`（fixed，顶部 799px）压住底部动作区最后一行「保存并继续」。
 *
 * 修复口径（不改提醒业务）：弹层打开期间给 body 打 `lv-home-sheet-open`，
 * 通知横幅降到遮罩之下、底栏让位；关闭后自动复位。
 */
import { describe, expect, it, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import path from "node:path";
import {
    HOME_SHEET_OPEN_CLASS,
    isHomeSheetLayerOpen,
    resetHomeSheetLayer,
    setHomeSheetLayer,
} from "@/core/sheet-layer";

const ROOT = path.resolve(import.meta.dirname, "../..");
const read = (rel: string) => readFileSync(path.join(ROOT, rel), "utf8");

function installFakeBodyClassList() {
    const classes = new Set<string>();
    const classList = {
        add: (c: string) => classes.add(c),
        remove: (c: string) => classes.delete(c),
        contains: (c: string) => classes.has(c),
        toggle: (c: string, force?: boolean) => {
            const next = force === undefined ? !classes.has(c) : force;
            if (next) classes.add(c);
            else classes.delete(c);
            return next;
        },
    };
    const previousDocument = (globalThis as any).document;
    (globalThis as any).document = { body: { classList } };
    return {
        classes,
        restore: () => {
            if (previousDocument === undefined) delete (globalThis as any).document;
            else (globalThis as any).document = previousDocument;
        },
    };
}

afterEach(() => resetHomeSheetLayer());

describe("sheet-layer 标记语义", () => {
    it("弹层打开打标记、关闭撤标记", () => {
        const fake = installFakeBodyClassList();
        try {
            setHomeSheetLayer("quick-capture", true);
            expect(fake.classes.has(HOME_SHEET_OPEN_CLASS)).toBe(true);
            expect(isHomeSheetLayerOpen()).toBe(true);
            setHomeSheetLayer("quick-capture", false);
            expect(fake.classes.has(HOME_SHEET_OPEN_CLASS)).toBe(false);
            expect(isHomeSheetLayerOpen()).toBe(false);
        } finally {
            fake.restore();
        }
    });

    it("多个弹层互不误伤：后关一个，另一个仍让位", () => {
        const fake = installFakeBodyClassList();
        try {
            setHomeSheetLayer("quick-capture", true);
            setHomeSheetLayer("ledger-record", true);
            setHomeSheetLayer("quick-capture", false);
            expect(fake.classes.has(HOME_SHEET_OPEN_CLASS)).toBe(true);
            setHomeSheetLayer("ledger-record", false);
            expect(fake.classes.has(HOME_SHEET_OPEN_CLASS)).toBe(false);
        } finally {
            fake.restore();
        }
    });

    it("重复登记幂等；无 document 环境不抛错", () => {
        const fake = installFakeBodyClassList();
        try {
            setHomeSheetLayer("quick-capture", true);
            setHomeSheetLayer("quick-capture", true);
            setHomeSheetLayer("quick-capture", false);
            expect(fake.classes.has(HOME_SHEET_OPEN_CLASS)).toBe(false);
        } finally {
            fake.restore();
        }
        expect(() => setHomeSheetLayer("quick-capture", true)).not.toThrow();
        resetHomeSheetLayer();
    });
});

describe("两个弹层都接上标记（快速记录 + 台账建档）", () => {
    it("quick-capture.svelte 打开即登记、销毁即注销", () => {
        const src = read("src/panels/quick-capture.svelte");
        expect(src).toContain('import { setHomeSheetLayer } from "@/core/sheet-layer"');
        expect(src).toMatch(/setHomeSheetLayer\("quick-capture",\s*true\)/);
        expect(src).toMatch(/return \(\) => setHomeSheetLayer\("quick-capture",\s*false\)/);
    });

    it("ledger-record-modal.svelte 同口径接入", () => {
        const src = read("src/panels/screens/ledger-record-modal.svelte");
        expect(src).toContain('import { setHomeSheetLayer } from "@/core/sheet-layer"');
        expect(src).toMatch(/setHomeSheetLayer\("ledger-record",\s*true\)/);
        expect(src).toMatch(/setHomeSheetLayer\("ledger-record",\s*false\)/);
    });
});

describe("层叠与安全区（样式契约）", () => {
    it("通知横幅压到遮罩之下，底栏在弹层期间让位", () => {
        const css = read("src/index.scss");
        expect(css).toMatch(/body\.lv-home-sheet-open #lv-notice-host\s*\{\s*z-index:\s*200 !important;/);
        expect(css).toMatch(/body\.lv-home-sheet-open \.lv-mobile-bottom-nav\s*\{\s*display:\s*none !important;/);
    });

    it("390 弹层滚动区给吸底动作区 + 安全区留余量", () => {
        const css = read("src/styles/design-system.scss");
        expect(css).toMatch(/\.lv-capture-sheet \.lv-cap-body\s*\{\s*scroll-padding-bottom:\s*calc\(84px \+ env\(safe-area-inset-bottom, 0px\)\);/);
        // 底部动作区本身保留安全区内边距
        expect(css).toMatch(/\.lv-modal \.lv-capture-sheet \.lv-sheet-foot\s*\{[^}]*padding:\s*10px 12px calc\(10px \+ env\(safe-area-inset-bottom, 0px\)\)/s);
    });
});

describe("P2：块菜单三级不泄漏 i18n 键名", () => {
    const zh = JSON.parse(read("public/i18n/zh-CN.json"));
    const en = JSON.parse(read("public/i18n/en.json"));

    it("plugin-context-menus 里所有 labelKey 都有中英映射", () => {
        const src = read("src/core/plugin-context-menus.ts");
        const keys = [...src.matchAll(/labelKey\s*:\s*["']([^"'`]+)["']/g)].map((m) => m[1]);
        expect(keys).toContain("capture.toSnippets");
        for (const key of keys) {
            expect(zh[key], `zh-CN 缺 ${key}`).toBeTruthy();
            expect(en[key], `en 缺 ${key}`).toBeTruthy();
        }
    });

    it("i18n 门禁扫描 labelKey 间接键位（防再次裸显键名）", () => {
        const checker = read("scripts/check-i18n.mjs");
        expect(checker).toMatch(/labelKey\\s\*:\\s\*\["'\]/);
    });
});
