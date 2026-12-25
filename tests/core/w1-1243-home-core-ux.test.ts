import { afterEach, beforeEach, describe, expect, it } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import {
    applyTemplateDefaults,
    numberInputMode,
    pickContinueContext,
} from "@/core/ledger-record-view-model";
import {
    createPanelHistoryState,
    normalizePanelHistoryState,
    pushPanelHistory,
    registerPanelHistoryRestorer,
    replacePanelHistory,
    restorePanelHistory,
} from "@/core/panel-history";
import { calculateSubscriptionStats } from "@/core/subscriptions";
import { assertAssetUploadTargetAcceptsWrite, setTransport } from "@/core/siyuan";
import { boundEncryptedNotebookGate, EncryptedNotebookError } from "@/core/encrypted-notebook";

const root = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(root, rel), "utf8");
const ENC = "20261101000000-box0001";

describe("W1 home record UX helpers", () => {
    it("numberInputMode uses decimal for money / liters / dose fields and numeric for integers", () => {
        expect(numberInputMode({key: "amount", step: 0.01})).toBe("decimal");
        expect(numberInputMode({key: "avg_consumption", step: 0.01})).toBe("decimal");
        expect(numberInputMode({key: "metric_value"})).toBe("decimal");
        expect(numberInputMode({key: "qty", step: 1})).toBe("numeric");
        expect(numberInputMode({key: "mileage", step: 1})).toBe("numeric");
        expect(numberInputMode({key: "custom", step: "0.5"})).toBe("decimal");
    });

    it("applyTemplateDefaults never overwrites manually entered fields", () => {
        const next = applyTemplateDefaults(
            {name: "我手填的药", amount: 0, location: "  ", category: "rx"},
            {name: "模板名", amount: 99, location: "客厅药箱", expiry: "2027-01-01"},
        );
        expect(next.name).toBe("我手填的药");
        expect(next.amount).toBe(0);
        expect(next.location).toBe("客厅药箱");
        expect(next.category).toBe("rx");
        expect(next.expiry).toBe("2027-01-01");
    });

    it("pickContinueContext keeps only shared context fields", () => {
        const retained = pickContinueContext({
            name: "上一笔",
            amount: 20,
            member: "m1",
            date: "2026-12-25",
            location: "玄关",
            category: "otc",
            note: "不要带",
        });
        expect(retained).toEqual({member: "m1", date: "2026-12-25", location: "玄关", category: "otc"});
    });
});

describe("W1 encrypted upload precheck", () => {
    const calls: string[] = [];
    beforeEach(() => {
        calls.length = 0;
        boundEncryptedNotebookGate()?.invalidate();
        setTransport(async (endpoint, payload: any) => {
            calls.push(endpoint);
            if (endpoint === "/api/notebook/lsNotebooks") {
                return {code: 0, msg: "", data: {notebooks: [
                    {id: ENC, name: "私密本", closed: false, encrypted: true},
                    {id: "box-plain", name: "工作", closed: false, encrypted: false},
                ]}};
            }
            if (endpoint === "/api/query/sql") {
                const stmt = String(payload?.stmt ?? "");
                if (stmt.includes("type = 'av'")) {
                    return {code: 0, msg: "", data: stmt.includes("20261101000000-avenc01") ? [{id: "avblk-enc", box: ENC}] : [{id: "avblk-plain", box: "box-plain"}]};
                }
                if (stmt.includes("doc-enc")) return {code: 0, msg: "", data: [{id: "doc-enc", box: ENC}]};
                if (stmt.includes("doc-plain")) return {code: 0, msg: "", data: [{id: "doc-plain", box: "box-plain"}]};
                return {code: 0, msg: "", data: []};
            }
            return {code: 0, msg: "", data: null};
        });
    });
    afterEach(() => {
        setTransport(null);
        boundEncryptedNotebookGate()?.invalidate();
    });

    it("blocks encrypted target notebook / doc / AV before upload and allows plain targets", async () => {
        await expect(assertAssetUploadTargetAcceptsWrite({settings: {targetNotebookId: ENC}}, {avId: "20261101000000-avplain1"}))
            .rejects.toBeInstanceOf(EncryptedNotebookError);
        await expect(assertAssetUploadTargetAcceptsWrite({settings: {}}, {docId: "doc-enc"}))
            .rejects.toBeInstanceOf(EncryptedNotebookError);
        await expect(assertAssetUploadTargetAcceptsWrite({settings: {}}, {avId: "20261101000000-avenc01"}))
            .rejects.toBeInstanceOf(EncryptedNotebookError);
        await expect(assertAssetUploadTargetAcceptsWrite({settings: {targetNotebookId: "box-plain"}}, {avId: "20261101000000-avplain1"}))
            .resolves.toBeUndefined();
        expect(calls).not.toContain("/api/asset/upload");
    });

    it("upload callers guard before uploadAsset", () => {
        const drawer = read("src/core/attachment-drawer.ts");
        const ledgerSaver = read("src/core/ledger-record-saver.ts");
        const captureSaver = read("src/core/quick-capture-saver.ts");
        for (const [name, src] of [["drawer", drawer], ["ledgerSaver", ledgerSaver], ["captureSaver", captureSaver]] as const) {
            expect(src, `${name} must call precheck`).toContain("assertAssetUploadTargetAcceptsWrite");
            const guardIndex = src.indexOf("assertAssetUploadTargetAcceptsWrite(");
            const uploadIndex = src.indexOf("uploadAsset(");
            expect(guardIndex, `${name} guard exists`).toBeGreaterThanOrEqual(0);
            expect(uploadIndex, `${name} upload exists`).toBeGreaterThanOrEqual(0);
            expect(guardIndex, `${name} guard must precede uploadAsset`).toBeLessThan(uploadIndex);
        }
    });
});

describe("W1 subscriptions cycle default + i18n", () => {
    it("missing cycle defaults to month (12x fix) and empty name uses i18n", () => {
        const cols = {name: "c-name", amount: "c-amount", cycle: "c-cycle", status: "c-status"};
        const row = {
            itemID: "r1",
            cells: {
                "c-amount": {type: "number", number: {content: 30, isNotEmpty: true}},
            },
        } as any;
        const stats = calculateSubscriptionStats([row], cols, (k) => k === "ledger.subscriptionUnnamed" ? "未命名服务" : k);
        expect(stats.items[0].cycle).toBe("month");
        expect(stats.totalMonthlyCost).toBe(30);
        expect(stats.totalAnnualCost).toBe(360);
        expect(stats.items[0].name).toBe("未命名服务");
    });

    it("subscription dialog has no hardcoded Chinese UI literals and keys exist in zh/en", () => {
        const src = read("src/core/subscriptions.ts");
        for (const literal of ["项在保/在用", "项自动续费", "年化折算</span>", "在用项:", "-> 月均", "【订阅与会员支出统计】"]) {
            expect(src.includes(literal), `hardcoded literal removed: ${literal}`).toBe(false);
        }
        const zh = JSON.parse(read("public/i18n/zh-CN.json"));
        const en = JSON.parse(read("public/i18n/en.json"));
        for (const key of ["ledger.subscriptionActiveCount", "ledger.subscriptionAnnualNote", "ledger.subscriptionAutoRenewCount",
            "ledger.subscriptionItemUnit", "ledger.subscriptionPerMonthShort", "ledger.subscriptionAnnualInline",
            "ledger.subscriptionUnnamed", "ledger.subscriptionCopyTitle", "ledger.subscriptionCopySummary",
            "ledger.subscriptionCopyCounts", "ledger.subscriptionCopyItem"]) {
            expect(zh[key], `zh ${key}`).toBeTruthy();
            expect(en[key], `en ${key}`).toBeTruthy();
        }
    });
});

describe("W1 native tab history bridge (#22202)", () => {
    it("panel-history builds JSON state and pushes/replaces via plugin navigation APIs", () => {
        const pushed: any[] = [];
        const replaced: any[] = [];
        const plugin = {
            pushNavigationHistory: (input: any) => { pushed.push(input); return true; },
            replaceNavigationHistory: (input: any) => { replaced.push(input); return true; },
        };
        expect(pushPanelHistory(plugin, "tab-1", createPanelHistoryState("ledger", "certs", 120.4))).toBe(true);
        expect(replacePanelHistory(plugin, "tab-1", createPanelHistoryState("overview"))).toBe(true);
        expect(pushed[0]).toEqual({tabId: "tab-1", state: {screen: "ledger", moduleId: "certs", scrollTop: 120}});
        expect(replaced[0]).toEqual({tabId: "tab-1", state: {screen: "overview"}});
        expect(pushPanelHistory(plugin, undefined, createPanelHistoryState("overview"))).toBe(false);
        expect(pushPanelHistory({}, "tab-1", createPanelHistoryState("overview"))).toBe(false);
    });

    it("restorer only restores states that belong to a mounted element", async () => {
        const element = {} as Element;
        const seen: any[] = [];
        const unregister = registerPanelHistoryRestorer(element, (state, direction) => { seen.push([state, direction]); });
        restorePanelHistory(element, {screen: "ledger", moduleId: "certs", scrollTop: 50}, "back", (v) => v === "ledger" || v === "overview");
        expect(seen).toEqual([[{screen: "ledger", moduleId: "certs", scrollTop: 50}, "back"]]);
        restorePanelHistory(element, {screen: "bogus"}, "back", (v) => v === "ledger");
        expect(seen).toHaveLength(1);
        unregister();
        restorePanelHistory(element, {screen: "overview"}, "back");
        expect(seen).toHaveLength(1);
        expect(normalizePanelHistoryState({screen: "overview", scrollTop: -2}, (v) => v === "overview")).toEqual({screen: "overview", scrollTop: 0});
    });

    it("entrypoints and tab-panel wire native restore and module-aware navigation", () => {
        const entry = read("src/core/plugin-entrypoints.ts");
        expect(entry).toContain("onHistoryRestore");
        expect(entry).toContain("restorePanelHistory(this.element, state, direction)");
        expect(entry).toContain("mountTab(this.element, {tabId})");
        const tab = read("src/panels/tab-panel.svelte");
        expect(tab).toContain("registerPanelHistoryRestorer(homeEl");
        expect(tab).toContain("pushPanelHistory(plugin, tabId, state)");
        expect(tab).toContain("replacePanelHistory(plugin, tabId, state)");
        expect(tab).toContain("if (!isNativeTab) window.addEventListener(\"popstate\", onPopState)");
        expect(tab).toContain("writeScreenHistory(\"ledger\", \"push\", moduleId)");
        expect(tab).toContain("const allowed = Boolean(plugin.settings?.dbRefs?.[state.moduleId])");
    });
});

describe("W1 record forms UX wiring", () => {
    it("forms use decimal keyboard, IME-safe Enter, learned locations, keep-context, template defaults and certificate validation", () => {
        const modal = read("src/panels/screens/ledger-record-modal.svelte");
        const more = read("src/panels/screens/ledger-record-more.svelte");
        const quickForm = read("src/panels/quick-capture-form.svelte");
        const quick = read("src/panels/quick-capture.svelte");
        const flow = read("src/panels/quick-event-flow.svelte");

        expect(modal).toContain("numberInputMode(e)");
        expect(more).toContain("numberInputMode(e)");
        expect(quickForm).toContain("numberInputMode(f)");
        for (const id of ["lv-fuel-liters", "lv-fuel-amount", "lv-shop-price", "lv-vital-glu"]) {
            const at = flow.indexOf(`id="${id}"`);
            expect(at, id).toBeGreaterThanOrEqual(0);
            expect(flow.slice(at, at + 220), `${id} decimal`).toContain('inputMode="decimal"');
        }
        expect(modal).toContain("event.isComposing || event.keyCode === 229");
        expect(quickForm).toContain("e.isComposing || e.keyCode === 229");
        expect(quickForm).toContain("dynamicLocations");
        expect(quickForm).toContain("locationPresets");
        expect(quick).toContain("computeDynamicLocations");
        expect(quick).toContain("fetchLedgerDataset");
        expect(modal).toContain("keepContext");
        expect(modal).toContain("event.altKey && (event.key === \"k\" || event.key === \"K\")");
        expect(modal).toContain("pickContinueContext(form)");
        expect(modal).toContain("applyTemplateDefaults(form, defaults)");
        expect(quick).toContain("applyTemplateDefaults(values, template.values)");
        expect(modal).toContain("certificateScalarCols as ColumnDef[]");
        expect(modal).toContain("certificateProfile?.category === \"id\"");
    });
});
