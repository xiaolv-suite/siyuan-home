/** @vitest-environment node */
import { describe, it, expect, vi, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { BUILT_IN_MODULES } from "@/core/modules";
import { SCHEMA_CATALOG } from "@/core/schema-catalog";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

const mocks = vi.hoisted(() => {
    let seq = 0;
    return {
        addDetachedRow: vi.fn(async () => `demo-row-${++seq}`),
        setCellResilient: vi.fn(async () => ({ keyID: "k", healed: false })),
        removeLedgerRows: vi.fn(async () => undefined),
        newSiYuanId: vi.fn(() => "demo-id"),
        addMember: vi.fn(async (_p: any, settings: any, member: any) => {
            settings.members = [...(settings.members ?? []), member];
        }),
        removeMember: vi.fn(async () => undefined),
        saveSettings: vi.fn(async () => undefined),
    };
});

vi.mock("@/core/siyuan", () => ({
    addDetachedRow: mocks.addDetachedRow,
    setCellResilient: mocks.setCellResilient,
    removeLedgerRows: mocks.removeLedgerRows,
    newSiYuanId: mocks.newSiYuanId,
    RowIdentityPendingError: class RowIdentityPendingError extends Error {},
}));
vi.mock("@/core/members", () => ({
    addMember: mocks.addMember,
    removeMember: mocks.removeMember,
}));
vi.mock("@/core/settings", () => ({ saveSettings: mocks.saveSettings }));

describe("T-P0-04 模块默认值与示例数据", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it("memberships 升为默认开启（第 6 个默认台账）且仍为 ready", () => {
        const mod = BUILT_IN_MODULES.find((m) => m.id === "memberships")!;
        expect(mod).toMatchObject({ defaultEnabled: true, devStatus: "ready" });
        const defaults = BUILT_IN_MODULES.filter((m) => m.defaultEnabled).map((m) => m.id);
        expect(defaults).toEqual(["members", "certs", "health", "assets-real", "memberships", "medicine"]);
    });

    it("示例数据补齐 certs/health/assets-real/medicine/memberships 五本默认台账", async () => {
        const { generateDemoData } = await import("@/core/demo");
        const enabled = BUILT_IN_MODULES.filter((m) => m.defaultEnabled).map((m) => m.id);
        const dbRefs: Record<string, any> = {};
        for (const id of enabled) {
            const cols = (SCHEMA_CATALOG as any)[id]?.columns ?? [];
            dbRefs[id] = {
                avId: `av-${id}`,
                columns: Object.fromEntries(cols.map((c: any) => [c.key, `k-${id}-${c.key}`])),
            };
        }
        const settings: any = { enabledModules: enabled, members: [], dbRefs, demoRows: {}, demoMemberIds: [] };
        const plugin: any = { settings };

        const res = await generateDemoData(plugin, settings, SCHEMA_CATALOG as any);
        expect(res.errors).toEqual([]);
        // 2 个示例成员 + 5 本默认台账各 1 行示例数据（stock 默认未启用，不生成）
        expect(res.created).toBe(7);
        expect(Object.keys(settings.demoRows).sort()).toEqual(
            ["assets-real", "certs", "health", "medicine", "memberships"],
        );
        for (const ids of Object.values(settings.demoRows) as string[][]) {
            expect(ids).toHaveLength(1);
        }
        // 字段按真实 schema 列写入：类别走 select 双形态，会员续费日/资产保修日走日期
        const cellCalls = mocks.setCellResilient.mock.calls.map((c: any[]) => c[0]);
        const membershipPay = cellCalls.find((o: any) => o.moduleId === "memberships" && o.colKey === "next_pay");
        expect(membershipPay?.value?.type).toBe("date");
        const membershipCategory = cellCalls.find((o: any) => o.moduleId === "memberships" && o.colKey === "category");
        expect(membershipCategory?.value?.type).toBe("select");
        expect(membershipCategory?.value?.mSelect?.[0]?.content).toBe("subscription");
        const assetWarranty = cellCalls.find((o: any) => o.moduleId === "assets-real" && o.colKey === "warranty_expiry");
        expect(assetWarranty?.value?.type).toBe("date");
        const healthCategory = cellCalls.find((o: any) => o.moduleId === "health" && o.colKey === "category");
        expect(healthCategory?.value?.type).toBe("select");
    });

    it("software 模块附演示示例：启用后生成 1 行示例软件（含多选平台/网址/评分）", async () => {
        const { generateDemoData } = await import("@/core/demo");
        const mod = BUILT_IN_MODULES.find((m) => m.id === "software")!;
        expect(mod).toMatchObject({ devStatus: "ready", group: "assets" });
        const cols = (SCHEMA_CATALOG as any).software.columns;
        const dbRefs: Record<string, any> = {};
        for (const id of ["certs", "health", "assets-real", "medicine", "memberships", "software"]) {
            dbRefs[id] = { avId: `av-${id}`, columns: Object.fromEntries(cols.map((c: any) => [c.key, `k-${id}-${c.key}`])) };
        }
        const settings: any = { enabledModules: ["software"], members: [], dbRefs, demoRows: {}, demoMemberIds: [] };
        const plugin: any = { settings };
        const res = await generateDemoData(plugin, settings, SCHEMA_CATALOG as any);
        expect(res.errors).toEqual([]);
        expect(Object.keys(settings.demoRows)).toEqual(["software"]);
        const cellCalls = mocks.setCellResilient.mock.calls.map((c: any[]) => c[0]).filter((o: any) => o.moduleId === "software");
        const platform = cellCalls.find((o: any) => o.colKey === "platform");
        expect(platform?.value).toEqual({ type: "mSelect", mSelect: [{ content: "siyuan_plugin" }, { content: "extension" }] });
        const url = cellCalls.find((o: any) => o.colKey === "url");
        expect(url?.value).toEqual({ type: "url", url: { content: "https://github.com/siyuan-note/siyuan" } });
        const rating = cellCalls.find((o: any) => o.colKey === "rating");
        expect(rating?.value).toEqual({ type: "number", number: { content: 5, isNotEmpty: true } });
        const billing = cellCalls.find((o: any) => o.colKey === "billing");
        expect(billing?.value?.mSelect?.[0]?.content).toBe("free_oss");
        const name = cellCalls.find((o: any) => o.colKey === "name");
        expect(name?.value).toEqual({ type: "text", text: { content: "【示例】小驴管家" } });
    });
});

describe("T-P0-04 首启引导（R-管家-06）", () => {
    it("推荐模块严格过滤 devStatus === ready，有娃仅推学业 ready 模块，elder 无 ready 匹配", () => {
        const src = read("src/panels/onboarding.svelte");
        expect(src).toContain("BUILT_IN_MODULES.filter");
        expect(src).toMatch(/m\.devStatus\s*!==\s*["']ready["']/);
        expect(src).not.toContain('"parenting", "schooling", "allowance"');
        expect(src).not.toContain('r === "elder" ? ["social"]');

        const childReady = BUILT_IN_MODULES
            .filter((m) => m.devStatus === "ready" && (m.suggestRoles ?? []).includes("child"))
            .map((m) => m.id);
        expect(childReady).toEqual(["study-scores", "study-homework"]);
        const elderReady = BUILT_IN_MODULES
            .filter((m) => m.devStatus === "ready" && (m.suggestRoles ?? []).includes("elder"))
            .map((m) => m.id);
        expect(elderReady).toEqual([]);
    });

    it("第 2 步提供 CSV 导入直达入口并双语文案齐全", () => {
        const src = read("src/panels/onboarding.svelte");
        expect(src).toContain("finishAndImportCsv");
        expect(src).toContain('dispatchLedgerModal("csv-import"');
        expect(src).toContain('import("@/core/ledger-modals")');
        expect(src).toContain("t(\"wiz.importCsv\")");
        expect(src).toContain("t(\"wiz.importCsvHint\")");
        for (const locale of ["zh-CN", "en"]) {
            const dict = JSON.parse(read(`public/i18n/${locale}.json`));
            for (const key of [
                "capture.memoSaved",
                "capture.triageAction",
                "wiz.importCsv",
                "wiz.importCsvHint",
                "wiz.csvNoTarget",
                "wiz.csvOpenFailed",
            ]) {
                expect(typeof dict[key]).toBe("string");
                expect(dict[key].length).toBeGreaterThan(0);
            }
        }
    });
});

describe("T-P0-04 语义控件无障碍名称补齐", () => {
    it("设置页目标笔记本 select 与弹窗模板输入/文本域均带 aria-label", () => {
        const checks: Array<[string, string]> = [
            ["src/panels/settings-data-tab.svelte", 'aria-label={t("settings.targetNotebook")}'],
            ["src/core/batch-dialog.ts", 'id="lv-batch-loc-input" aria-label='],
            ["src/core/drawer-domain-sections.ts", 'id="lv-allergy-reaction" aria-label='],
            ["src/core/location-dialog.ts", 'id="lv-loc-search" aria-label='],
            ["src/core/reminder-dialogs.ts", 'id="lv-named-view-input" aria-label='],
            ["src/core/reminder-dialogs.ts", 'id="lv-renew-date" type="date" aria-label='],
            ["src/core/spotlight-dialog.ts", 'aria-label="${t("spotlight.placeholder")'],
        ];
        for (const [rel, needle] of checks) {
            expect(read(rel)).toContain(needle);
        }
        // 多行/跨行模板单独检查
        expect(read("src/core/attachment-drawer.ts")).toMatch(/<textarea[^>]*id="lv-ocr-result-text"[^>]*aria-label=/);
        expect(read("src/core/spotlight-dialog.ts")).toMatch(/<input[^>]*aria-label=[\s\S]*?placeholder=/);
    });
});
