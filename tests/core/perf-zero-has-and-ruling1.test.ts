import { describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import * as sass from "sass";
import { openLedgerDetailDrawer } from "../../src/core/ledger-detail-drawer";

const ROOT = path.resolve(__dirname, "../..");

describe("P0 CSS :has() elimination & Ruling 1 cleanup", () => {
    it("compiled src/index.scss contains 0 :has() selectors", () => {
        const compiled = sass.compile(path.join(ROOT, "src/index.scss")).css;
        const matches = compiled.match(/:has\(/g) ?? [];
        expect(matches.length).toBe(0);
    });

    it("src/**/*.scss and src/**/*.svelte contain 0 :has() selectors", () => {
        const hits: string[] = [];
        const walk = (dir: string) => {
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory()) {
                    walk(full);
                } else if (/\.(scss|css|svelte)$/.test(entry.name)) {
                    const text = fs.readFileSync(full, "utf8");
                    if (/:has\(/.test(text)) hits.push(path.relative(ROOT, full));
                }
            }
        };
        walk(path.join(ROOT, "src"));
        expect(hits).toEqual([]);
    });

    it("dist/index.css contains 0 :has() selectors when built", () => {
        const distCssPath = path.join(ROOT, "dist/index.css");
        if (fs.existsSync(distCssPath)) {
            const css = fs.readFileSync(distCssPath, "utf8");
            const matches = css.match(/:has\(/g) ?? [];
            expect(matches.length).toBe(0);
        }
    });

    it("openLedgerDetailDrawer attaches explicit .lv-home-detail-dialog and .lv-home-dialog host classes", async () => {
        const originalDoc = (globalThis as any).document;
        const makeEl = (tag = "div") => {
            const classes = new Set<string>();
            const el: any = {
                tagName: tag.toUpperCase(),
                children: [],
                dataset: {},
                style: { setProperty: vi.fn() },
                className: "",
                innerHTML: "",
                textContent: "",
                isConnected: true,
                classList: {
                    add: (...names: string[]) => names.forEach((n) => classes.add(n)),
                    toggle: (n: string, force?: boolean) => {
                        if (force === undefined ? !classes.has(n) : force) classes.add(n);
                        else classes.delete(n);
                    },
                    contains: (n: string) => classes.has(n),
                },
                setAttribute: vi.fn(),
                getAttribute: vi.fn(),
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                appendChild: vi.fn((c: any) => { el.children.push(c); return c; }),
                append: vi.fn((...args: any[]) => { el.children.push(...args); }),
                replaceChildren: vi.fn((...args: any[]) => { el.children = [...args]; }),
                querySelector: vi.fn(() => null),
                querySelectorAll: vi.fn(() => []),
                focus: vi.fn(),
            };
            return el;
        };

        const detailBody = makeEl("div");
        const createdDialogs: any[] = [];
        (globalThis as any).document = {
            activeElement: null,
            createElement: vi.fn((tag: string) => makeEl(tag)),
        };

        class TestDialog {
            element: any;
            destroy = vi.fn();
            constructor() {
                this.element = makeEl("div");
                this.element.querySelector = vi.fn((sel: string) => {
                    if (sel === "#lv-detail-body") return detailBody;
                    return makeEl("div");
                });
                createdDialogs.push(this);
            }
        }

        try {
            await openLedgerDetailDrawer({
                row: { itemID: "r1", cells: { c_name: { type: "text", text: { content: "测试行" } } } },
                rows: [],
                ref: { avId: "av-1", columns: { name: "c_name" } },
                active: "certs",
                plugin: { settings: { dbRefs: {}, members: [] }, schemaCatalog: { certs: { columns: [{ key: "name", type: "text" }] } }, runtime: {} },
                t: (k) => k,
                DialogCls: TestDialog as any,
                showMessageFn: vi.fn(),
                renderLedgerAllFn: vi.fn().mockResolvedValue({ complete: true, rows: [] }),
                cellTextFn: (cell) => cell?.text?.content ?? "",
                openNewRecordFn: vi.fn(),
                onReload: vi.fn().mockResolvedValue(undefined),
            });
            expect(createdDialogs.length).toBe(1);
            expect(createdDialogs[0].element.classList.contains("lv-home-detail-dialog")).toBe(true);
            expect(createdDialogs[0].element.classList.contains("lv-home-dialog")).toBe(true);
        } finally {
            (globalThis as any).document = originalDoc;
        }
    });

    it("[Ruling 1] redundant appearance tab and mountLvUiPrefsSection are removed from settings", () => {
        const settingsSrc = fs.readFileSync(path.join(ROOT, "src/panels/settings.svelte"), "utf8");
        expect(settingsSrc).not.toContain("SettingsAppearanceTab");
        expect(settingsSrc).not.toContain("settings-appearance-tab");
        expect(settingsSrc).not.toContain("tabAppearance");
        expect(settingsSrc).not.toContain('"appearance"');
        expect(fs.existsSync(path.join(ROOT, "src/panels/settings-appearance-tab.svelte"))).toBe(false);

        const zh = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
        const en = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/en.json"), "utf8"));
        expect("tabAppearance" in zh).toBe(false);
        expect("tabAppearance" in en).toBe(false);
    });
});
