import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { openSnoozeMenu } from "../../src/core/reminder-dialogs";
import { MOBILE_PANEL_SELECTOR, NATIVE_MENU_LIFT_CLASS } from "../../src/core/native-menu-layer";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("topic#174 HM-UX-07 & HM-UX-08 回归验证", () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });
    afterEach(() => {
        vi.useRealTimers();
        delete (globalThis as any).window;
        delete (globalThis as any).document;
        delete (globalThis as any).HTMLElement;
    });

    it("HM-UX-08 ③：openSnoozeMenu 在 menu.open 后调用 raiseNativeMenuAboveMobilePanel 抬层", () => {
        const classes = new Set<string>();
        const menuEl = {
            classList: {
                add: (c: string) => classes.add(c),
                contains: (c: string) => classes.has(c),
            },
            style: {
                props: new Map<string, string>(),
                setProperty(key: string, value: string) { this.props.set(key, value); },
            },
        };
        let queried: string | null = null;
        const panel = { style: { zIndex: "1200" } };
        (globalThis as any).document = {
            querySelector(selector: string) {
                queried = selector;
                return selector === MOBILE_PANEL_SELECTOR ? panel : null;
            },
        };
        (globalThis as any).window = { innerWidth: 1024, innerHeight: 768, siyuan: { zIndex: 1200 } };
        (globalThis as any).HTMLElement = class {};

        const calls: string[] = [];
        class FakeMenu {
            element = menuEl;
            items: any[] = [];
            constructor(_id: string) {}
            addItem(item: any) { this.items.push(item); }
            open(_pos: { x: number; y: number }) {
                calls.push(`open:${classes.has(NATIVE_MENU_LIFT_CLASS)}`);
            }
        }

        openSnoozeMenu({
            ev: { currentTarget: undefined, detail: 1, clientX: 120, clientY: 200 } as any,
            MenuCls: FakeMenu as any,
            t: (k) => k,
            onSnooze: async () => undefined,
        });
        vi.runAllTimers();
        expect(calls).toEqual(["open:false"]);
        expect(queried).toBe(MOBILE_PANEL_SELECTOR);
        expect(classes.has(NATIVE_MENU_LIFT_CLASS)).toBe(true);
        expect(menuEl.style.props.get("z-index")).toBe("1201");
    });

    it("HM-UX-08 ①②：overview 待办查看一步直达（moduleId+rowId）且 scanErrors 有待办时仍展示告警与重试", () => {
        const src = read("src/panels/screens/overview.svelte");
        expect(src).toMatch(/function openReminderTarget\(r: Reminder\)/);
        expect(src).toMatch(/plugin\.openActivityTarget\(\{\s*moduleId:\s*r\.moduleId,\s*rowId:\s*r\.rowId,\s*source:\s*"ledger"/);
        expect(src).toMatch(/plugin\.pendingActivityTarget\s*=\s*\{[\s\S]*?moduleId:\s*r\.moduleId,[\s\S]*?rowId:\s*r\.rowId/);
        expect(src).not.toMatch(/reminders\.length === 0 && scanErrors\.length > 0/);
        expect(src).toMatch(/\{#if !firstScanPending && scanErrors\.length > 0\}/);
        expect(src).toContain('data-testid="overview-scan-errors-banner"');
        expect(src).toContain('onclick={retryScan}');
    });

    it("HM-UX-07：成员筛选快捷记账自动归属并提示归属（未筛选不写），中英 i18n 对齐", () => {
        const overview = read("src/panels/screens/overview.svelte");
        const flow = read("src/panels/quick-event-flow.svelte");
        const saver = read("src/core/quick-event-saver.ts");
        const zh = JSON.parse(read("public/i18n/zh-CN.json"));
        const en = JSON.parse(read("public/i18n/en.json"));

        expect(overview).toMatch(/memberId:\s*memberFilter \|\| undefined/);
        expect(overview).toMatch(/memberName:\s*memberFilterName \|\| undefined/);
        expect(overview).toMatch(/\.\.\.\(memberFilter \? \{ member: memberFilter \} : \{\}\)/);
        expect(overview).toContain('t("home.autoAssignedMember")');
        expect(flow).toContain('data-testid="quick-event-member-hint"');
        expect(saver).toMatch(/\.\.\.\(memberId \? \{ member: memberId \} : \{\}\)/);
        expect(zh["home.autoAssignedMember"]).toBeTruthy();
        expect(en["home.autoAssignedMember"]).toBeTruthy();
    });
});
