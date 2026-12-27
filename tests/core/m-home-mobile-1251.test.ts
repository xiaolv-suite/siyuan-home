import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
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
            tagName: "INPUT",
            focus: vi.fn(() => { active = input; }),
            matches: (selector: string) => selector.includes("input"),
            hasAttribute: () => false,
            getClientRects: () => [{}],
        };
        const cancel: any = {
            tagName: "BUTTON",
            focus: vi.fn(() => { active = cancel; }),
            matches: () => false,
            hasAttribute: () => false,
            getClientRects: () => [{}],
        };
        const listeners: Record<string, Array<(e: any) => void>> = {};
        const element: any = {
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
                return [];
            }),
            focus: vi.fn(() => { active = element; }),
            getAttribute: () => null,
            setAttribute: vi.fn(),
            hasAttribute: () => false,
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

    it("redirects defaultFocus away from text inputs on mobile dialogs", async () => {
        setMobileWindow(390);
        const fixture = makeA11yFixture();
        bindDialogA11y({ dlg: { element: fixture.element, destroy: vi.fn() }, defaultFocus: "#my-input" });
        await new Promise((resolve) => setTimeout(resolve, 30));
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
        await new Promise((resolve) => setTimeout(resolve, 30));
        expect(fixture.input.focus).not.toHaveBeenCalled();
        expect(fixture.element.tabIndex).toBe(-1);
        expect(fixture.element.focus).toHaveBeenCalledTimes(1);
        expect(fixture.getActive()).toBe(fixture.element);
    });

    it("keeps desktop default input focus and supports explicit touch opt-in", async () => {
        setMobileWindow(1280);
        const desktop = makeA11yFixture();
        bindDialogA11y({ dlg: { element: desktop.element, destroy: vi.fn() }, defaultFocus: "#my-input" });
        await new Promise((resolve) => setTimeout(resolve, 30));
        expect(desktop.input.focus).toHaveBeenCalledTimes(1);
        expect(desktop.cancel.focus).not.toHaveBeenCalled();

        setMobileWindow(390);
        const optIn = makeA11yFixture();
        bindDialogA11y({ dlg: { element: optIn.element, destroy: vi.fn() }, defaultFocus: "#my-input", allowTouchInputFocus: true });
        await new Promise((resolve) => setTimeout(resolve, 30));
        expect(optIn.input.focus).toHaveBeenCalledTimes(1);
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
    });

    it("reserves enough mobile search right padding for badge and 44px clear button", () => {
        const design = read("src/styles/design-system.scss");
        expect(design).toMatch(/\.lv-search-input \{ width: min\(240px, 100%\); padding-right: 48px; \}/);
        expect(design).toMatch(/\.lv-search-badge \{[^}]*right: 24px;/);
        expect(design).toMatch(/\.lv-search-clear \{[^}]*right: 2px;/);
        expect(design).toMatch(/\.lv-search-input \{\s*width: 100%;\s*min-height: 44px !important;\s*padding: 4px 96px 4px 10px !important;/);
        expect(design).toMatch(/\.lv-search-badge \{\s*right: 48px;\s*max-width: 44px;\s*overflow: hidden;\s*text-overflow: ellipsis;/);
        expect(design).toMatch(/\.lv-search-clear \{\s*right: 0;\s*width: 44px;\s*height: 44px;\s*min-width: 44px;\s*min-height: 44px;\s*padding: 0;/);
    });

    it("adds safe-area bottom padding once to sticky footers without parent stacking", () => {
        const design = read("src/styles/design-system.scss");
        const study = read("src/styles/study.scss");
        expect(design).toMatch(/\.lv-sheet-foot \{[^}]*padding: 14px 22px calc\(14px \+ env\(safe-area-inset-bottom, 0px\)\);/);
        expect(design).toMatch(/\.lv-member-editor-actions \{[^}]*padding-bottom: calc\(8px \+ env\(safe-area-inset-bottom, 0px\)\);/);
        expect(study).toMatch(/\.lv-study-score-foot \{[^}]*padding-bottom: calc\(14px \+ env\(safe-area-inset-bottom, 0px\)\) !important;/);
        expect(design).toMatch(/\.lv-modal \.lv-capture-sheet \.lv-sheet-foot \{[^}]*padding: 10px 12px calc\(10px \+ env\(safe-area-inset-bottom, 0px\)\);/);
        expect(design).toMatch(/\.lv-sheet-foot, \.lv-record-foot \{\s*padding-bottom: max\(var\(--lv-space-sm, 8px\), env\(safe-area-inset-bottom, 0px\)\) !important;/);
        expect(design).not.toMatch(/\.lv-member-editor\s*\{[^}]*safe-area-inset-bottom/);
        expect(study).not.toMatch(/\.lv-study-score-sheet\s*\{[^}]*safe-area-inset-bottom/);
    });
});
