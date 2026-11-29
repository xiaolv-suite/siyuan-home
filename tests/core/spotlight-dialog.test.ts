import { describe, it, expect, vi, afterEach } from "vitest";
import {
    filterSpotlightCommandsForGuest,
    openSpotlightDialog,
    resolveSpotlightEnabledModules,
} from "@/core/spotlight-dialog";
import { searchSpotlightCommands } from "@/core/spotlight";

function makeFakeElement(tag = "div") {
    const el: any = {
        tagName: tag.toUpperCase(),
        className: "",
        style: {},
        children: [] as any[],
        listeners: new Map<string, Function[]>(),
        tabIndex: -1,
        value: "",
        textContent: "",
        innerHTML: "",
        attributes: {} as Record<string, string>,
        append(...nodes: any[]) {
            this.children.push(...nodes);
        },
        appendChild(node: any) {
            this.children.push(node);
            return node;
        },
        setAttribute(k: string, v: string) {
            this.attributes[k] = v;
        },
        getAttribute(k: string) {
            return this.attributes[k] ?? null;
        },
        addEventListener(type: string, fn: Function) {
            if (!this.listeners.has(type)) this.listeners.set(type, []);
            this.listeners.get(type).push(fn);
        },
        removeEventListener() {},
        focus() {},
        click() {
            this.onclick?.();
        },
        querySelector(sel: string) {
            if (sel === "#lv-spotlight-input") return el._input;
            if (sel === "#lv-spotlight-status") return el._status;
            if (sel === "#lv-spotlight-list") return el._list;
            if (sel === "#lv-spotlight-close") return el._close;
            return null;
        },
        querySelectorAll() {
            return [];
        },
        contains() {
            return false;
        },
    };
    return el;
}

describe("spotlight-dialog 访客模式严格隐私隔离", () => {
    const origDocument = (globalThis as any).document;

    afterEach(() => {
        (globalThis as any).document = origDocument;
    });

    it("resolveSpotlightEnabledModules 与命令过滤在访客模式下严格屏蔽敏感模块与高危入口", () => {
        const allModules = [
            "medicine",
            "stock",
            "insurance",
            "assets-real",
            "assets-virtual",
            "certs",
            "contracts",
            "adhoc",
        ];

        const guestVisible = resolveSpotlightEnabledModules(allModules, true);
        expect(guestVisible).toEqual(["medicine", "stock"]);
        expect(guestVisible).not.toContain("insurance");
        expect(guestVisible).not.toContain("assets-real");
        expect(guestVisible).not.toContain("assets-virtual");
        expect(guestVisible).not.toContain("certs");
        expect(guestVisible).not.toContain("contracts");

        const hostVisible = resolveSpotlightEnabledModules(allModules, false);
        expect(hostVisible).toContain("insurance");
        expect(hostVisible).toContain("assets-real");

        const allCmds = searchSpotlightCommands(">");
        const guestCmds = filterSpotlightCommandsForGuest(allCmds, true);
        expect(guestCmds.some((c) => c.action === "open-capture")).toBe(false);
        expect(guestCmds.some((c) => c.action === "open-settings")).toBe(false);
        expect(guestCmds.some((c) => c.action === "open-life-index")).toBe(false);
        expect(guestCmds.some((c) => c.action === "open-emergency")).toBe(true);
    });

    it("负向回归：guestModeActive=true 时 openSpotlightDialog 绝不索引或泄露保单/房产/资产数据", async () => {
        const rootEl = makeFakeElement("div");
        rootEl._input = makeFakeElement("input");
        rootEl._status = makeFakeElement("div");
        rootEl._list = makeFakeElement("div");
        rootEl._close = makeFakeElement("button");

        (globalThis as any).document = {
            activeElement: null,
            body: makeFakeElement("body"),
            querySelector: () => null,
            createElement: (tag: string) => makeFakeElement(tag),
        };

        class MockDialog {
            element = rootEl;
            destroy = vi.fn();
            constructor() {}
        }

        const fetchedAvIds: string[] = [];
        const renderLedgerAllFn = vi.fn(async (avId: string) => {
            fetchedAvIds.push(avId);
            if (avId === "av-insurance") {
                return {
                    complete: true,
                    rows: [{
                        itemID: "row-ins-1",
                        cells: {
                            col_name: { block: { content: "家庭百万重疾保单" } },
                            col_amount: { number: { content: 18800 } },
                        },
                    }],
                };
            }
            if (avId === "av-assets") {
                return {
                    complete: true,
                    rows: [{
                        itemID: "row-ast-1",
                        cells: {
                            col_name: { block: { content: "学区房产证" } },
                            col_amount: { number: { content: 4500000 } },
                        },
                    }],
                };
            }
            if (avId === "av-medicine") {
                return {
                    complete: true,
                    rows: [{
                        itemID: "row-med-1",
                        cells: {
                            col_name: { block: { content: "布洛芬缓释胶囊" } },
                            col_amount: { number: { content: 38 } },
                        },
                    }],
                };
            }
            return { complete: true, rows: [] };
        });

        await openSpotlightDialog({
            t: (k) => k,
            plugin: {
                runtime: { guestModeActive: true },
                settings: {
                    enabledModules: ["medicine", "insurance", "assets-real", "assets-virtual", "certs"],
                    dbRefs: {
                        medicine: { avId: "av-medicine", columns: { name: "col_name", amount: "col_amount" } },
                        insurance: { avId: "av-insurance", columns: { name: "col_name", amount: "col_amount" } },
                        "assets-real": { avId: "av-assets", columns: { name: "col_name", amount: "col_amount" } },
                        "assets-virtual": { avId: "av-assets-v", columns: { name: "col_name", amount: "col_amount" } },
                        certs: { avId: "av-certs", columns: { name: "col_name" } },
                    },
                },
            },
            DialogCls: MockDialog as any,
            renderLedgerAllFn,
            cellTextFn: (cell) => cell?.block?.content ?? cell?.text?.content ?? "",
            onNavigateToTarget: vi.fn(),
        });

        // 绝不能查询保单/资产/证件库
        expect(fetchedAvIds).toEqual(["av-medicine"]);
        expect(fetchedAvIds).not.toContain("av-insurance");
        expect(fetchedAvIds).not.toContain("av-assets");
        expect(fetchedAvIds).not.toContain("av-assets-v");
        expect(fetchedAvIds).not.toContain("av-certs");

        // 渲染列表绝不含保单/房产字样且金额不裸露
        const renderedHtml = JSON.stringify(rootEl._list.children);
        expect(renderedHtml).toContain("布洛芬缓释胶囊");
        expect(renderedHtml).not.toContain("家庭百万重疾保单");
        expect(renderedHtml).not.toContain("学区房产证");
        expect(renderedHtml).not.toContain("¥38");
        expect(renderedHtml).not.toContain("18800");
        expect(renderedHtml).not.toContain("4500000");
    });
});
