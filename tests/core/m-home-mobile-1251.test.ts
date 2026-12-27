import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { chromium } from "playwright";
import {
    bindDialogA11y,
    isLvHomeMobileViewport,
    isTextEntryElement,
} from "@/core/dialog-a11y";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("M-Home mobile focus guards and mobile CSS contracts", () => {
    const originalWindow = (globalThis as any).window;
    const originalDocument = (globalThis as any).document;

    beforeEach(() => {
        vi.useRealTimers();
    });

    afterEach(() => {
        (globalThis as any).window = originalWindow;
        (globalThis as any).document = originalDocument;
    });

    function setMobileWindow(width: number, opts: { coarse?: boolean; siyuanMobile?: boolean } = {}) {
        (globalThis as any).window = {
            innerWidth: width,
            matchMedia: (query: string) => ({ matches: Boolean(opts.coarse) && query.includes("pointer: coarse") }),
            siyuan: { config: { system: { isMobile: Boolean(opts.siyuanMobile) } } },
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        };
    }

    function makeA11yFixture() {
        let active: any = null;
        const input: any = {
            nodeType: 1,
            tagName: "INPUT",
            offsetWidth: 100,
            offsetHeight: 30,
            focus: vi.fn(() => { active = input; }),
            matches: (selector: string) => selector.includes("input"),
            hasAttribute: () => false,
            getClientRects: () => [{}],
        };
        const cancel: any = {
            nodeType: 1,
            tagName: "BUTTON",
            offsetWidth: 80,
            offsetHeight: 32,
            focus: vi.fn(() => { active = cancel; }),
            matches: () => false,
            hasAttribute: () => false,
            getClientRects: () => [{}],
        };
        const listeners: Record<string, Array<(e: any) => void>> = {};
        const element: any = {
            nodeType: 1,
            tabIndex: -1,
            addEventListener: vi.fn((name: string, fn: (e: any) => void) => { (listeners[name] ||= []).push(fn); }),
            removeEventListener: vi.fn((name: string, fn: (e: any) => void) => {
                if (listeners[name]) listeners[name] = listeners[name].filter((item) => item !== fn);
            }),
            querySelector: vi.fn((selector: string) => {
                if (selector === "#my-input") return input;
                if (selector.includes("b3-button--cancel") && selector.length < 60) return cancel;
                if (selector.includes("b3-button--cancel")) return cancel;
                return null;
            }),
            querySelectorAll: vi.fn((selector: string) => {
                if (selector.includes("b3-button--cancel")) return [cancel];
                if (selector.includes("button") || selector.includes("input")) return [input, cancel];
                return [];
            }),
            focus: vi.fn(() => { active = element; }),
            getAttribute: () => null,
            setAttribute: vi.fn(),
            hasAttribute: () => false,
            contains: vi.fn((child: any) => child === element || child === input || child === cancel),
            classList: { add: vi.fn(), contains: () => false, toggle: vi.fn() },
            querySelectorAllButtons: undefined,
        };
        (globalThis as any).document = {
            get activeElement() { return active; },
            body: { classList: { contains: () => false } },
            querySelectorAll: () => [],
        };
        return { input, cancel, element, getActive: () => active };
    }

    it("detects mobile via launchpad/mobile flag, coarse pointer or <=680px", () => {
        setMobileWindow(390);
        expect(isLvHomeMobileViewport()).toBe(true);
        setMobileWindow(1280, { coarse: true });
        expect(isLvHomeMobileViewport()).toBe(true);
        setMobileWindow(1280, { siyuanMobile: true });
        expect(isLvHomeMobileViewport()).toBe(true);
        setMobileWindow(1280);
        expect(isLvHomeMobileViewport()).toBe(false);
    });

    it("treats contenteditable variants as text-entry elements", () => {
        const editable = {
            matches: (selector: string) => selector.includes('[contenteditable]:not([contenteditable="false"])'),
        } as unknown as Element;
        expect(isTextEntryElement(editable)).toBe(true);
    });

    it("redirects defaultFocus away from text inputs on mobile dialogs (real focusTrap branch)", async () => {
        setMobileWindow(390);
        const fixture = makeA11yFixture();
        bindDialogA11y({ dlg: { element: fixture.element, destroy: vi.fn() }, defaultFocus: "#my-input" });
        await new Promise((resolve) => setTimeout(resolve, 45));
        expect(fixture.input.focus).not.toHaveBeenCalled();
        expect(fixture.cancel.focus).toHaveBeenCalledTimes(1);
        expect(fixture.getActive()).toBe(fixture.cancel);
    });

    it("falls back to the dialog container with tabindex=-1 when no cancel/close exists", async () => {
        setMobileWindow(390);
        const fixture = makeA11yFixture();
        fixture.element.querySelector.mockImplementation((selector: string) => selector === "#my-input" ? fixture.input : null);
        fixture.element.querySelectorAll.mockReturnValue([]);
        bindDialogA11y({ dlg: { element: fixture.element, destroy: vi.fn() }, defaultFocus: "#my-input" });
        await new Promise((resolve) => setTimeout(resolve, 45));
        expect(fixture.input.focus).not.toHaveBeenCalled();
        expect(fixture.element.tabIndex).toBe(-1);
        expect(fixture.element.focus).toHaveBeenCalledTimes(1);
        expect(fixture.getActive()).toBe(fixture.element);
    });

    it("keeps desktop default input focus and supports explicit touch opt-in without timer/rAF race", async () => {
        setMobileWindow(1280);
        const desktop = makeA11yFixture();
        bindDialogA11y({ dlg: { element: desktop.element, destroy: vi.fn() }, defaultFocus: "#my-input" });
        await new Promise((resolve) => setTimeout(resolve, 45));
        expect(desktop.input.focus).toHaveBeenCalledTimes(1);
        expect(desktop.cancel.focus).not.toHaveBeenCalled();
        expect(desktop.getActive()).toBe(desktop.input);

        setMobileWindow(390);
        const optIn = makeA11yFixture();
        bindDialogA11y({ dlg: { element: optIn.element, destroy: vi.fn() }, defaultFocus: "#my-input", allowTouchInputFocus: true });
        await new Promise((resolve) => setTimeout(resolve, 45));
        expect(optIn.input.focus).toHaveBeenCalledTimes(1);
        expect(optIn.cancel.focus).not.toHaveBeenCalled();
        expect(optIn.getActive()).toBe(optIn.input);
    });

    it("loops Shift+Tab back to the last focusable when focus sits on the dialog container", async () => {
        setMobileWindow(390);
        const fixture = makeA11yFixture();
        bindDialogA11y({ dlg: { element: fixture.element, destroy: vi.fn() }, defaultFocus: "#my-input" });
        await new Promise((resolve) => setTimeout(resolve, 45));
        fixture.element.focus();
        expect(fixture.getActive()).toBe(fixture.element);
        const listeners = fixture.element.addEventListener.mock.calls.filter((call: any[]) => call[0] === "keydown").map((call: any[]) => call[1]);
        const event = { key: "Tab", shiftKey: true, preventDefault: vi.fn(), stopPropagation: vi.fn() } as any;
        for (const handler of listeners) handler(event);
        expect(event.preventDefault).toHaveBeenCalled();
        expect(fixture.cancel.focus).toHaveBeenCalled();
        expect(fixture.getActive()).toBe(fixture.cancel);
    });

    it("keeps direct focus calls guarded outside dialog-a11y", () => {
        const reminder = read("src/core/reminder-dialogs.ts");
        expect(reminder).toMatch(/if \(!shouldAvoidInputAutoFocus\(input\)\) requestAnimationFrame\(\(\) => input\?\.focus\(\)\);/);
        expect(reminder).toMatch(/if \(!shouldAvoidInputAutoFocus\(dateInput\)\) dateInput\?\.focus\(\);/);
        expect(reminder).toMatch(/if \(!shouldAvoidInputAutoFocus\(titleInput\)\) requestAnimationFrame\(\(\) => titleInput\.focus\(\)\);/);
        const triage = read("src/core/triage-to-ledger.ts");
        expect(triage).toMatch(/if \(!shouldAvoidInputAutoFocus\(nameInput\)\) nameInput\.focus\(\);/);
        const guestPin = read("src/core/guest-pin-dialog.ts");
        expect(guestPin).toMatch(/if \(!shouldAvoidInputAutoFocus\(input\)\) requestAnimationFrame\(\(\) => input\?\.focus\(\)\);/);
        expect(guestPin).toMatch(/if \(!shouldAvoidInputAutoFocus\(oldEl \?\? newEl\)\) requestAnimationFrame/);
        const picker = read("src/libs/contact-picker.ts");
        expect(picker).toMatch(/if \(shouldAvoidInputAutoFocus\(kw\)\) pickCloseBtn\.focus\(\);/);
        const capture = read("src/panels/quick-capture.svelte");
        expect(capture).toMatch(/if \(isLvHomeMobileViewport\(\)\) \{\s*modalEl\?\.focus\(\);\s*return;/);
        const ledger = read("src/panels/screens/ledger-record-modal.svelte");
        expect((ledger.match(/focusRecordModalStart\(\);/g) || []).length).toBeGreaterThanOrEqual(3);
        expect(ledger).toMatch(/if \(isLvHomeMobileViewport\(\)\) \{[\s\S]{0,160}modal\?\.focus\(\);/);
        expect(ledger).not.toMatch(/requestAnimationFrame\(\(\) => nameInput\?\.focus\(\)\)/);
        const score = read("src/panels/screens/study-score-form.svelte");
        expect(score).toMatch(/if \(isLvHomeMobileViewport\(\)\) \{\s*modalEl\?\.focus\(\);\s*return;[\s\S]{0,80}examNameEl\?\.focus\(\);/);
        const examImport = read("src/panels/screens/study-exam-import.svelte");
        expect(examImport).toMatch(/if \(isLvHomeMobileViewport\(\)\) \{\s*modalEl\?\.focus\(\);\s*return;[\s\S]{0,80}select,button,input/);
        const memberEditor = read("src/panels/screens/member-form-editor.svelte");
        expect(memberEditor).toMatch(/scrollIntoView\?\.\(\{[\s\S]{0,220}if \(!isLvHomeMobileViewport\(\)\) nameInput\?\.focus\(\);/);
        expect((memberEditor.match(/if \(!isLvHomeMobileViewport\(\)\) nameInput\?\.focus\(\);/g) || []).length).toBe(2);
        const quickCapture = read("src/panels/quick-capture.svelte");
        expect(quickCapture).toMatch(/if \(refocusName\) \{\s*await tick\(\);\s*if \(isLvHomeMobileViewport\(\)\) modalEl\?\.focus\(\);\s*else nameEl\?\.focus\(\);\s*\}/);
        expect(quickCapture).toMatch(/const active = document\.activeElement as HTMLElement \| null;\s*const outsideSheet = !active \|\| !sheet\.contains\(active\);\s*if \(e\.shiftKey && \(active === modalEl \|\| outsideSheet \|\| active === first\)\)/);
        const homework = read("src/panels/screens/study-homework-form.svelte");
        expect(homework).toMatch(/import \{ isLvHomeMobileViewport \} from "@\/core\/dialog-a11y";/);
        expect(homework).toMatch(/async function focusFirstSubjectIfIdle\(\) \{\s*if \(isLvHomeMobileViewport\(\)\) return;/);
        expect(homework).toMatch(/onMount\(\(\) => \{\s*if \(isLvHomeMobileViewport\(\)\) \{\s*modalEl\?\.focus\(\);\s*return;\s*\}\s*formEl\?\.querySelector<HTMLElement>\("\[data-hw-subject\]"\)\?\.focus\(\);/);
        const toolbar = read("src/panels/screens/ledger-toolbar.svelte");
        expect(toolbar).toContain('<div class="lv-search-box" class:has-query={searchText.length > 0}>');
    });

    it("reserves mobile search right padding only with query and border-box badge geometry", () => {
        const design = read("src/styles/design-system.scss");
        expect(design).toMatch(/\.lv-search-input \{ width: min\(240px, 100%\); padding-right: 48px; \}/);
        expect(design).toMatch(/\.lv-search-badge \{[^}]*right: 24px;/);
        expect(design).toMatch(/\.lv-search-clear \{[^}]*right: 2px;/);
        expect(design).toMatch(/\.lv-search-input \{\s*width: 100%;\s*min-height: 44px !important;\s*padding: 4px 10px !important;/);
        expect(design).toMatch(/&\.has-query \.lv-search-input \{\s*padding-right: 96px !important;\s*\}/);
        expect(design).toMatch(/\.lv-search-badge \{\s*right: 48px;\s*max-width: 44px;\s*box-sizing: border-box;\s*padding: 1px 6px;\s*overflow: hidden;\s*text-overflow: ellipsis;/);
        expect(design).toMatch(/\.lv-search-clear \{\s*right: 0;\s*width: 44px;\s*height: 44px;\s*min-width: 44px;\s*min-height: 44px;\s*padding: 0;/);
        expect(design).not.toMatch(/\.lv-search-input \{[^}]*padding: 4px 96px/);
    });

    it("adds safe-area bottom padding once to sticky footers without parent stacking", () => {
        const design = read("src/styles/design-system.scss");
        const index = read("src/index.scss");
        const study = read("src/styles/study.scss");
        expect(design).toMatch(/\.lv-sheet-foot \{[^}]*padding: 14px 22px calc\(14px \+ env\(safe-area-inset-bottom, 0px\)\);/);
        expect(design).toMatch(/\.lv-member-editor-actions \{[^}]*padding-bottom: 8px;/);
        expect(design).not.toMatch(/\.lv-member-editor-actions \{[^}]*safe-area-inset-bottom/);
        expect(index).toMatch(/\.lv-main-stage \{[\s\S]{0,160}padding: 6px 4px calc\(76px \+ env\(safe-area-inset-bottom, 0px\)\) !important;/);
        expect(study).toMatch(/\.lv-study-score-foot \{[^}]*padding-bottom: calc\(14px \+ env\(safe-area-inset-bottom, 0px\)\) !important;/);
        expect(design).toMatch(/\.lv-modal \.lv-capture-sheet \.lv-sheet-foot \{[^}]*padding: 10px 12px calc\(10px \+ env\(safe-area-inset-bottom, 0px\)\);/);
        expect(design).toMatch(/\.lv-sheet-foot, \.lv-record-foot \{\s*padding-bottom: max\(var\(--lv-space-sm, 8px\), env\(safe-area-inset-bottom, 0px\)\) !important;/);
        expect(design).not.toMatch(/\.lv-member-editor\s*\{[^}]*safe-area-inset-bottom/);
        expect(study).not.toMatch(/\.lv-study-score-sheet\s*\{[^}]*safe-area-inset-bottom/);
    });

    it("390 真机几何：空态搜索框不截断占位符；1000+ 徽标零重叠；成员编辑操作栏不叠加安全区", async () => {
        const css = sass.compile(path.join(ROOT, "src/index.scss"), {style: "expanded", quietDeps: true}).css;
        const fixture = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style>
<style>html,body{margin:0;padding:0;width:100%;height:100%}*{box-sizing:border-box}</style></head>
<body class="b3-theme-light"><div class="lv-home" style="width:390px;height:844px;overflow:hidden">
  <div class="lv-toolbar lv-ledger-toolbar" id="query-bar" style="width:390px;padding:6px 8px;display:flex">
    <div class="lv-search-box has-query" style="width:100%">
      <input class="b3-text-field lv-search-input" value="周末采购清单" aria-label="search">
      <span class="lv-badge lv-search-badge blue">1000+</span>
      <button type="button" class="b3-button b3-button--text lv-search-clear" aria-label="clear">×</button>
    </div>
  </div>
  <div class="lv-toolbar lv-ledger-toolbar" id="empty-bar" style="width:300px;padding:6px 8px;display:flex">
    <div class="lv-search-box" style="width:100%">
      <input class="b3-text-field lv-search-input" placeholder="搜索标题、分类或备注" aria-label="search">
    </div>
  </div>
  <div class="b3-dialog--lvmobile" style="width:390px">
    <div class="lv-home">
      <div class="lv-main-stage" id="stage" style="padding:6px 4px calc(76px + env(safe-area-inset-bottom, 0px))">
        <div class="lv-member-editor"><div class="lv-member-editor-actions" id="member-actions"><button type="button" class="lv-btn primary">保存</button></div></div>
      </div>
    </div>
  </div>
</div></body></html>`;
        const browser = await chromium.launch({headless: true});
        try {
            const context = await browser.newContext({viewport: {width: 390, height: 844}});
            const page = await context.newPage();
            await page.setContent(fixture, {waitUntil: "load"});
            try {
                const cdp = await context.newCDPSession(page);
                await cdp.send("Emulation.setSafeAreaInsetsOverride", {insets: {top: 0, bottom: 34, left: 0, right: 0}});
                await page.waitForTimeout(100);
            } catch { /* CDP override optional; static no-double guard still asserted below */ }
            const m = await page.evaluate(() => {
                const rect = (el: Element | null) => {
                    if (!el) return null;
                    const r = el.getBoundingClientRect();
                    return {left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height};
                };
                const queryInput = document.querySelector("#query-bar .lv-search-input") as HTMLElement;
                const badge = document.querySelector("#query-bar .lv-search-badge") as HTMLElement;
                const clear = document.querySelector("#query-bar .lv-search-clear") as HTMLElement;
                const emptyInput = document.querySelector("#empty-bar .lv-search-input") as HTMLElement;
                const actions = document.querySelector("#member-actions") as HTMLElement;
                const stage = document.querySelector("#stage") as HTMLElement;
                const qcs = getComputedStyle(queryInput);
                const ecs = getComputedStyle(emptyInput);
                const bcs = getComputedStyle(badge);
                const acs = getComputedStyle(actions);
                const scs = getComputedStyle(stage);
                const br = rect(badge);
                const cr = rect(clear);
                const ir = rect(queryInput);
                return {
                    query: {input: ir, badge: br, clear: cr, paddingRight: qcs.paddingRight, paddingLeft: qcs.paddingLeft},
                    badgeStyle: {boxSizing: bcs.boxSizing, padding: bcs.padding, maxWidth: bcs.maxWidth, overflow: bcs.overflow, textOverflow: bcs.textOverflow},
                    badgeTextFits: badge.scrollWidth <= badge.clientWidth + 1,
                    empty: {
                        paddingLeft: ecs.paddingLeft,
                        paddingRight: ecs.paddingRight,
                        contentWidth: emptyInput.clientWidth - parseFloat(ecs.paddingLeft) - parseFloat(ecs.paddingRight),
                    },
                    stage: {paddingBottom: scs.paddingBottom},
                    actions: {paddingBottom: acs.paddingBottom},
                };
            });
            expect(m.query.paddingRight).toBe("96px");
            expect(m.query.paddingLeft).toBe("10px");
            expect(m.empty.paddingLeft).toBe("10px");
            expect(m.empty.paddingRight).toBe("10px");
            expect(m.empty.contentWidth).toBeGreaterThan(240);
            expect(m.badgeStyle.boxSizing).toBe("border-box");
            expect(m.badgeStyle.padding).toBe("1px 6px");
            expect(m.badgeStyle.maxWidth).toBe("44px");
            expect(m.badgeStyle.overflow).toBe("hidden");
            expect(m.badgeStyle.textOverflow).toBe("ellipsis");
            expect(m.query.badge!.width).toBeLessThanOrEqual(44.5);
            expect(m.query.badge!.right).toBeLessThanOrEqual(m.query.clear!.left - 3.5);
            const contentRight = m.query.input!.right - parseFloat(m.query.paddingRight);
            expect(m.query.badge!.left).toBeGreaterThanOrEqual(contentRight - 0.5);
            expect(m.stage.paddingBottom).toBe("110px");
            expect(m.actions.paddingBottom).toBe("8px");
            await context.close();
        } finally {
            await browser.close();
        }
    }, 60_000);
});
