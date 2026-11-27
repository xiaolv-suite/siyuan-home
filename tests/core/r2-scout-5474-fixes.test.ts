import { describe, it, expect, vi, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { setTransport } from "@/core/siyuan";
import { relationCellBlockIDs, selectCellContent } from "@/core/avcell";
import { buildDuplicateRowValues } from "@/core/ledger-view-model";
import { validateFieldInput, shouldResetDraftForModule } from "@/core/ledger-record-view-model";
import { convertFormCellValue } from "@/core/ledger-record-saver";
import { calculateEnergyStats, normalizeEnergyRecords, type EnergyRecord } from "@/core/fuel";
import { calculateVehicleCostSummary } from "@/core/vehicle";
import { computeVehicleAvSummaryPatch } from "@/core/vehicle-summary-sync";
import { validateShoppingInput } from "@/core/quick-actions";
import { saveQuickShoppingRecord } from "@/core/quick-event-saver";
import { openMealPlanDialog } from "@/core/meal-plan";
import { addChoreRotationSectionImpl } from "@/core/chore-dialog";
import { addVitalsSectionImpl } from "@/core/vitals-dialog";
import { renderRenewChainSection, renderFavorsSyncSection, renderRowLogSection } from "@/core/drawer-sections";
import { renderDrawerDocTemplates, bindDrawerRowOperations } from "@/core/drawer-actions";
import { openRewardsDialog } from "@/core/rewards-dialog";
import { openBlockIngestDialog } from "@/core/block-ingest-dialog";
import { renderVehicleDetailSections } from "@/core/vehicle-drawer";
import { updateRowLogs } from "@/core/rowlog";
import { writeLedgerRow } from "@/core/ledger-writer";

const ROOT = path.resolve(__dirname, "../..");

function createMockDomEnv() {
    const byId = new Map<string, any>();

    function registerIds(node: any) {
        if (node?.id) byId.set(node.id, node);
    }

    function querySelectorAll(root: any, sel: string): any[] {
        const out: any[] = [];
        const walk = (n: any) => {
            if (!n || typeof n !== "object") return;
            for (const c of n.children ?? []) {
                if (sel.startsWith("#") && c.id === sel.slice(1)) out.push(c);
                else if (sel.startsWith(".") && String(c.className ?? "").split(/\s+/).includes(sel.slice(1))) out.push(c);
                else if (!sel.startsWith("#") && !sel.startsWith(".") && c.tagName === sel.toUpperCase()) out.push(c);
                walk(c);
            }
        };
        walk(root);
        return out;
    }

    function createEl(tag: string) {
        const el: any = {
            tagName: tag.toUpperCase(),
            _id: "",
            get id() { return this._id; },
            set id(v: string) { this._id = v; if (v) byId.set(v, this); },
            className: "",
            textContent: "",
            _innerHTML: "",
            get innerHTML() { return this._innerHTML; },
            set innerHTML(v: string) { this._innerHTML = v; },
            value: "",
            checked: false,
            disabled: false,
            title: "",
            style: {},
            dataset: {},
            children: [] as any[],
            isConnected: true,
            classList: {
                add: vi.fn(),
                remove: vi.fn(),
                toggle: vi.fn(),
                contains: vi.fn(() => false),
            },
            setAttribute: vi.fn(),
            getAttribute: vi.fn(() => null),
            hasAttribute: vi.fn(() => false),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            focus: vi.fn(),
            scrollIntoView: vi.fn(),
            click() {
                if (this.disabled) return;
                return this.onclick?.();
            },
            append(...nodes: any[]) {
                for (const n of nodes) {
                    if (n && typeof n === "object") {
                        this.children.push(n);
                        registerIds(n);
                    }
                }
                if (this.tagName === "SELECT" && !this.value && nodes[0]?.value !== undefined) {
                    this.value = nodes[0].value;
                }
            },
            appendChild(n: any) {
                this.append(n);
                return n;
            },
            replaceChildren(...nodes: any[]) {
                this.children = [];
                this.append(...nodes);
            },
            contains(target: any): boolean {
                if (target === this) return true;
                return this.children.some((c: any) => typeof c?.contains === "function" && c.contains(target));
            },
            querySelector(sel: string) {
                if (sel.startsWith("#")) return byId.get(sel.slice(1)) ?? null;
                return querySelectorAll(this, sel)[0] ?? null;
            },
            querySelectorAll(sel: string) {
                return querySelectorAll(this, sel);
            },
        };
        return el;
    }

    (globalThis as any).document = {
        createElement: (tag: string) => createEl(tag),
        createElementNS: (_ns: string, tag: string) => createEl(tag),
        querySelector: (sel: string) => (sel.startsWith("#") ? byId.get(sel.slice(1)) ?? null : null),
        querySelectorAll: () => [],
        activeElement: null,
    };

    class MockDialog {
        element: any;
        destroy = vi.fn();
        constructor(opts: { title: string; content: string }) {
            this.element = createEl("div");
            // Parse id="..." attributes from content template into mock elements
            const idMatches = [...opts.content.matchAll(/id="([^"]+)"/g)].map((m) => m[1]);
            for (const id of idMatches) {
                const tag = id.includes("body") || id.includes("list") || id.includes("preview") ? "div" : "button";
                const child = createEl(tag);
                child.id = id;
                if (opts.content.includes(`id="${id}" disabled`)) child.disabled = true;
                this.element.appendChild(child);
            }
            const cancelBtn = createEl("button");
            cancelBtn.className = "b3-button--cancel";
            this.element.appendChild(cancelBtn);
            this.element.querySelector = (sel: string) => {
                if (sel.startsWith("#")) return byId.get(sel.slice(1)) ?? null;
                if (sel === ".b3-button--cancel") return cancelBtn;
                return null;
            };
        }
    }

    return { createEl, byId, MockDialog };
}

describe("msg#5474 / msg#5482 小驴管家二轮 P1/P2 修复回归测试", () => {
    const origDoc = (globalThis as any).document;

    afterEach(() => {
        setTransport(null);
        vi.restoreAllMocks();
        (globalThis as any).document = origDoc;
    });

    describe("1. [P1] 顶部下拉框切换台账不再被旧 propActiveLedger 拽回", () => {
        it("tab-panel 与 ledger 双向同步 activeLedger 且 $effect 仅响应外部 prop/plugin 变化", () => {
            const tabPanelSrc = fs.readFileSync(path.join(ROOT, "src/panels/tab-panel.svelte"), "utf8");
            const ledgerSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger.svelte"), "utf8");

            expect(tabPanelSrc).toContain("onActiveLedgerChange?: (moduleId: string) => void;");
            expect(tabPanelSrc).toContain("onActiveLedgerChange={handleActiveLedgerChange}");

            expect(ledgerSrc).toContain("onActiveLedgerChange?: (moduleId: string) => void;");
            expect(ledgerSrc).toContain("let lastPropActiveLedger = propActiveLedger;");
            expect(ledgerSrc).toContain("let lastPluginActiveLedger = plugin.activeLedger;");
            expect(ledgerSrc).toContain("onActiveLedgerChange?.(active);");
            // 绝不再无条件读 propActiveLedger 覆盖用户下拉选择
            expect(ledgerSrc).not.toContain("const externalTarget = propActiveLedger || plugin.activeLedger;");
        });
    });

    describe("2. [P1] 台账「复制此行」正确拷贝 relation 成员 blockIDs 而非展示名或「—」", () => {
        const members = [
            { id: "m-1", name: "张三", avItemId: "av-mem-1" },
            { id: "m-2", name: "李四", avItemId: "av-mem-2" },
        ];
        const schemaCols = [
            { key: "name", type: "text", required: true },
            { key: "category", type: "select" },
            { key: "member", type: "relation" },
            { key: "note", type: "text" },
            { key: "amount", type: "number" },
            { key: "date", type: "date" },
        ];
        const columns = {
            name: "c-name",
            category: "c-cat",
            member: "c-mem",
            note: "c-note",
            amount: "c-amt",
            date: "c-date",
        };
        const t = (k: string) => k;

        it("relationCellBlockIDs 提取直接或嵌套的 blockIDs", () => {
            expect(relationCellBlockIDs({ type: "relation", relation: { blockIDs: ["av-mem-1"] } })).toEqual(["av-mem-1"]);
            expect(relationCellBlockIDs({ type: "relation", relation: { blockIDs: ["av-mem-1", "av-mem-2"] } })).toEqual(["av-mem-1", "av-mem-2"]);
            expect(relationCellBlockIDs({ type: "relation", relation: { blockIDs: [] } })).toEqual([]);
            expect(relationCellBlockIDs(undefined)).toEqual([]);
        });

        it("复制含单个成员的行时拷贝 avItemId，校验通过且不报「尚未关联台账行」", () => {
            const row = {
                itemID: "row-1",
                cells: {
                    "c-name": { type: "block", block: { content: "感冒灵" } },
                    "c-cat": { type: "select", mSelect: [{ content: "otc" }] },
                    "c-mem": { type: "relation", relation: { blockIDs: ["av-mem-1"], contents: [{ block: { content: "张三" } }] } },
                    "c-note": { type: "text", text: { content: "" } },
                    "c-amt": { type: "number", number: { isNotEmpty: false, content: 0 } },
                    "c-date": { type: "date", date: { isNotEmpty: false, content: 0 } },
                },
            };
            const copied = buildDuplicateRowValues({
                row,
                columns,
                schemaCols,
                cellTextFn: (cell) => {
                    if (!cell) return "—";
                    if (cell.type === "block") return cell.block?.content || "—";
                    if (cell.type === "relation") return "张三";
                    if (cell.type === "text") return cell.text?.content || "—";
                    return selectCellContent(cell) ?? "—";
                },
            });

            expect(copied.name).toBe("感冒灵 (副本)");
            expect(copied.member).toBe("av-mem-1");
            expect(copied.note).toBe("");
            expect(copied.amount).toBeUndefined();
            expect(copied.date).toBeUndefined();

            const memberField = schemaCols.find((c) => c.key === "member") as any;
            expect(validateFieldInput(memberField, copied.member, members, t)).toBe("");

            const payload = convertFormCellValue("relation", copied.member, members) as any;
            expect(payload).toEqual({ type: "relation", relation: { blockIDs: ["av-mem-1"], contents: null } });
        });

        it("复制多成员行保留全部 blockIDs；复制空成员行传空字符串而非「—」", () => {
            const multiRow = {
                itemID: "row-2",
                cells: {
                    "c-name": { type: "block", block: { content: "家庭体检" } },
                    "c-mem": { type: "relation", relation: { blockIDs: ["av-mem-1", "av-mem-2"] } },
                },
            };
            const copiedMulti = buildDuplicateRowValues({
                row: multiRow,
                columns,
                schemaCols,
                cellTextFn: (cell) => cell?.block?.content || "张三、李四",
            });
            expect(copiedMulti.member).toEqual(["av-mem-1", "av-mem-2"]);
            expect(validateFieldInput(schemaCols[2] as any, copiedMulti.member, members, t)).toBe("");

            const emptyMemRow = {
                itemID: "row-3",
                cells: {
                    "c-name": { type: "block", block: { content: "公共备品" } },
                    "c-mem": { type: "relation", relation: { blockIDs: [] } },
                },
            };
            const copiedEmpty = buildDuplicateRowValues({
                row: emptyMemRow,
                columns,
                schemaCols,
                cellTextFn: (cell) => (cell?.type === "relation" ? "—" : cell?.block?.content || "—"),
            });
            expect(copiedEmpty.member).toBe("");
            expect(validateFieldInput(schemaCols[2] as any, copiedEmpty.member, members, t)).toBe("");
        });

        it("bindDrawerRowOperations 复制行同样传递 blockIDs", () => {
            createMockDomEnv();
            const dupBtn = { disabled: false, title: "", onclick: null as any };
            const delBtn = { disabled: false, title: "", onclick: null as any };
            const mockDlg = {
                element: {
                    querySelector: (sel: string) => (sel === "#lv-detail-duplicate" ? dupBtn : sel === "#lv-detail-del" ? delBtn : null),
                },
                destroy: vi.fn(),
            };
            const openNewRecordFn = vi.fn();
            bindDrawerRowOperations({
                dlg: mockDlg,
                row: {
                    itemID: "r-9",
                    cells: {
                        "c-name": { type: "block", block: { content: "病历" } },
                        "c-mem": { type: "relation", relation: { blockIDs: ["av-mem-2"] } },
                    },
                },
                ref: { avId: "av-1", columns },
                active: "health",
                schemaCols,
                plugin: { runtime: { guestModeActive: false }, settings: { dbRefs: {} } },
                t,
                cellTextFn: (cell) => (cell?.type === "relation" ? "李四" : cell?.block?.content || "—"),
                showMessageFn: vi.fn(),
                openNewRecordFn,
                onReload: vi.fn().mockResolvedValue(undefined),
            });

            dupBtn.onclick();
            expect(openNewRecordFn).toHaveBeenCalledWith(expect.objectContaining({
                name: "病历 (副本)",
                member: "av-mem-2",
            }));
        });
    });

    describe("3. [P1] 访客只读模式在周餐单与详情抽屉扩展子区全路径拦截", () => {
        it("meal-plan / chore-dialog / vitals-dialog / drawer-sections / rewards / block-ingest / doc-templates / vehicle-drawer 在 guestModeActive 下禁用按钮并拦截写入", async () => {
            const { createEl, byId, MockDialog } = createMockDomEnv();
            const showMessageFn = vi.fn();
            const addRowFn = vi.fn().mockResolvedValue("new-row");
            const setCellFn = vi.fn().mockResolvedValue(undefined);
            const saveData = vi.fn().mockResolvedValue(undefined);
            const guestPlugin: any = {
                runtime: { guestModeActive: true },
                settings: {
                    enabledModules: ["food", "chores", "shopping", "vehicles"],
                    members: [{ id: "m1", name: "张三", avItemId: "av-m1" }],
                    dbRefs: {
                        food: { avId: "av-food", columns: { name: "c-n", ingredients: "c-ing" } },
                        shopping: { avId: "av-shop", columns: { name: "c-n", qty: "c-q", category: "c-c", note: "c-note" } },
                        chores: { avId: "av-chores", columns: { name: "c-n" } },
                        allowance: { avId: "av-allow", columns: { name: "c-n", amount: "c-amt" } },
                        vehicles: { avId: "av-veh", columns: { name: "c-n", mileage: "c-m", energy_type: "c-et" } },
                    },
                },
                schemaCatalog: {
                    certs: { templates: [{ key: "tpl1", nameKey: "tpl.cert", file: "cert.md" }] },
                },
                loadData: vi.fn(async () => ({
                    "av-chores|row-c": { chexecs: [{ date: "2026-11-20", memberId: "m1", points: 10, at: "2026-11-20T00:00:00Z" }] },
                    "av-veh|row-v": {
                        fuelings: [{ kind: "fuel", date: "2026-11-20", odometer: 1000, quantity: 30, totalCost: 240, at: "t1" }],
                        maintenance: [{ category: "routine", date: "2026-11-20", odometer: 1000, cost: 500, at: "t2" }],
                    },
                })),
                saveData,
            };

            // 3.1 meal-plan
            openMealPlanDialog({
                allFoodRows: [{ itemID: "f1", cells: { "c-n": { text: { content: "番茄炒蛋" } }, "c-ing": { text: { content: "番茄 2个\n鸡蛋 3个" } } } }],
                stockItems: [],
                ref: { avId: "av-food", columns: { name: "c-n", ingredients: "c-ing" } },
                plugin: guestPlugin,
                t: (k) => k,
                DialogCls: MockDialog as any,
                showMessageFn,
                cellTextFn: (c) => c?.text?.content || "",
                addDetachedRowFn: addRowFn,
                setCellFn,
            });
            const mealAddBtn = byId.get("lv-mealplan-add");
            expect(mealAddBtn.disabled).toBe(true);
            await mealAddBtn.onclick();
            expect(addRowFn).not.toHaveBeenCalled();

            // 3.2 chore-dialog
            const choreBody = createEl("div");
            await addChoreRotationSectionImpl({
                t: (k) => k,
                plugin: guestPlugin,
                avId: "av-chores",
                rowId: "row-c",
                body: choreBody,
                showMessageFn,
            });
            const choreBtns = choreBody.querySelectorAll("button");
            expect(choreBtns.length).toBeGreaterThanOrEqual(2);
            for (const b of choreBtns) {
                expect(b.disabled).toBe(true);
                await b.onclick();
            }
            expect(saveData).not.toHaveBeenCalled();

            // 3.3 vitals-dialog
            const vitalsBody = createEl("div");
            await addVitalsSectionImpl({
                t: (k) => k,
                plugin: guestPlugin,
                avId: "av-health",
                rowId: "row-h",
                body: vitalsBody,
                showMessageFn,
            });
            for (const b of vitalsBody.querySelectorAll("button")) {
                expect(b.disabled).toBe(true);
                await b.onclick();
            }
            expect(saveData).not.toHaveBeenCalled();

            // 3.4 drawer-sections: renderRowLogSection / renderRenewChainSection / renderFavorsSyncSection
            const logBody = createEl("div");
            const addLogSpy = vi.fn().mockResolvedValue(true);
            const removeLogSpy = vi.fn().mockResolvedValue(undefined);
            await renderRowLogSection({
                body: logBody,
                row: { itemID: "r1", cells: {} },
                active: "assets-real",
                plugin: guestPlugin,
                t: (k) => k,
                showMessageFn,
                title: "估值",
                emptyText: "空",
                addLabel: "添加",
                fields: [{ key: "date", type: "date", placeholder: "", width: 100 }],
                load: async () => [{ date: "2026-11-01", value: 100 }],
                add: addLogSpy,
                remove: removeLogSpy,
                format: (e) => e.date,
            });
            for (const b of logBody.querySelectorAll("button")) {
                expect(b.disabled).toBe(true);
                await b.onclick();
            }
            expect(addLogSpy).not.toHaveBeenCalled();
            expect(removeLogSpy).not.toHaveBeenCalled();

            const renewBody = createEl("div");
            renderRenewChainSection({
                body: renewBody,
                row: { itemID: "c1", cells: {} },
                rows: [{ itemID: "c2", cells: { "c-n": { text: { content: "新证" } } } }],
                ref: { avId: "av-certs", columns: { name: "c-n", renewed_to: "c-rel" } },
                active: "certs",
                plugin: guestPlugin,
                t: (k) => k,
                DialogCls: MockDialog,
                showMessageFn,
                cellTextFn: () => "旧证",
            });
            expect(renewBody.children[0].disabled).toBe(true);
            renewBody.children[0].onclick();

            const favorsBody = createEl("div");
            renderFavorsSyncSection({
                body: favorsBody,
                row: { itemID: "fv1", cells: { "c-p": { text: { content: "王五" } } } },
                ref: { avId: "av-favors", columns: { person: "c-p" } },
                active: "favors",
                plugin: guestPlugin,
                t: (k) => k,
                showMessageFn,
                selectContentFn: () => undefined,
                rawDateFn: () => "",
            });
            const favorBtn = favorsBody.children.find((c: any) => c.tagName === "BUTTON");
            expect(favorBtn.disabled).toBe(true);
            await favorBtn.onclick();

            // 3.5 rewards-dialog
            await openRewardsDialog({
                t: (k) => k,
                plugin: guestPlugin,
                DialogCls: MockDialog as any,
                showMessageFn,
                renderLedgerAllFn: async () => ({
                    complete: true,
                    rows: [{ itemID: "row-c", cells: { "c-n": { text: { content: "扫地" } } } }],
                }),
                cellTextFn: (c) => c?.text?.content || "",
                addDetachedRowFn: addRowFn,
                setCellFn,
            });
            const settleBtn = byId.get("lv-rewards-settle");
            expect(settleBtn.disabled).toBe(true);
            await settleBtn.onclick();
            expect(addRowFn).not.toHaveBeenCalled();

            // 3.6 block-ingest-dialog
            openBlockIngestDialog({
                t: (k) => k,
                currentModule: "shopping",
                plugin: guestPlugin,
                DialogCls: MockDialog as any,
                showMessageFn,
                addDetachedRowFn: addRowFn,
                setCellFn,
            });
            const ingestBtn = byId.get("lv-ingest-submit");
            expect(ingestBtn.disabled).toBe(true);
            await ingestBtn.onclick();
            expect(addRowFn).not.toHaveBeenCalled();

            // 3.7 drawer-actions: renderDrawerDocTemplates
            const tplBody = createEl("div");
            renderDrawerDocTemplates({
                body: tplBody,
                dlg: new MockDialog({ title: "", content: "" }),
                row: { itemID: "c1", cells: {} },
                ref: { avId: "av-certs", docId: "doc-1", columns: { name: "c-n" } },
                active: "certs",
                schemaCols: [],
                plugin: guestPlugin,
                t: (k) => k,
                cellTextFn: () => "身份证",
                showMessageFn,
            });
            expect(tplBody.children[0].disabled).toBe(true);
            await tplBody.children[0].onclick();

            // 3.8 vehicle-drawer (fuel/charging/maintenance)
            const vehBody = createEl("div");
            await renderVehicleDetailSections({
                body: vehBody,
                row: { itemID: "row-v", cells: { "c-m": { number: { content: 1000, isNotEmpty: true } }, "c-et": { mSelect: [{ content: "gasoline" }] } } },
                ref: { avId: "av-veh", columns: { name: "c-n", mileage: "c-m", energy_type: "c-et" } },
                active: "vehicles",
                plugin: guestPlugin,
                t: (k) => k,
                DialogCls: MockDialog,
                showMessageFn,
                cellTextFn: (c) => String(c?.number?.content ?? ""),
                selectContentFn: (c) => c?.mSelect?.[0]?.content,
                rawFromValueFn: (_type, c) => c?.number?.content ?? "",
                vehicleActionQueue: { register: vi.fn(() => false), fail: vi.fn(() => false), request: vi.fn(() => ({ status: "ready" })) },
            });
            const vehButtons = vehBody.querySelectorAll("button");
            expect(vehButtons.length).toBeGreaterThanOrEqual(3);
            for (const b of vehButtons) {
                expect(b.disabled).toBe(true);
                await b.onclick?.();
            }

            // 3.9 底层写入口防线：updateRowLogs / writeLedgerRow
            await expect(updateRowLogs(guestPlugin, (cur) => cur)).rejects.toThrow("Guest mode is read-only");
            await expect(writeLedgerRow({
                moduleId: "shopping",
                target: { avId: "av-shop", columns: { name: "c-n" } },
                name: "牛奶",
                plugin: guestPlugin,
                addRowFn,
                setCellFn,
            })).rejects.toThrow("Guest mode is read-only");

            expect(showMessageFn).toHaveBeenCalledWith("guest.writeBlocked", 3500, "info");
            expect(saveData).not.toHaveBeenCalled();
            expect(addRowFn).not.toHaveBeenCalled();
        });

        it("ledger-detail-drawer 生日回填报错不再复用 copyAsImageFail", () => {
            const drawerSrc = fs.readFileSync(path.join(ROOT, "src/core/ledger-detail-drawer.ts"), "utf8");
            expect(drawerSrc).not.toContain('copyAsImageFail").replace(": Downloaded instead"');
            expect(drawerSrc).toContain('t("ledger.saveFailed").replace("${msg}"');
        });
    });

    describe("4. [P1] 无里程加油/充电记录计入统计卡与 AV 汇总费用", () => {
        it("仅有无里程充电记录（odometer=0, quantity=40, totalCost=300）时准确计入总花费与总量且不误算百公里电耗", () => {
            const records: EnergyRecord[] = [
                { kind: "charging", date: "2026-11-27", odometer: 0, quantity: 40, totalCost: 300 },
            ];
            const stats = calculateEnergyStats(records, "charging");
            expect(stats.recordCount).toBe(1);
            expect(stats.costRecordCount).toBe(1);
            expect(stats.costComplete).toBe(true);
            expect(stats.totalCost).toBe(300);
            expect(stats.totalQuantity).toBe(40);
            expect(stats.averageUnitPrice).toBe(7.5);
            expect(stats.totalDistance).toBe(0);
            expect(stats.consumptionPer100Km).toBeUndefined();
            expect(stats.costPer100Km).toBeUndefined();
            expect(stats.warnings).toContain("insufficient_records");
            expect(stats.warnings).not.toContain("non_increasing_odometer");

            const summary = calculateVehicleCostSummary([], records, [], "2026-11-27");
            expect(summary.chargingCost).toBe(300);
            expect(summary.totalCost).toBe(300);
            expect(summary.eventCount).toBe(1);
            expect(summary.latestDate).toBe("2026-11-27");

            const patch = computeVehicleAvSummaryPatch([], records, [], { currentYear: 2026, energyType: "electric" });
            expect(patch).toEqual({
                lastFuelDate: "2026-11-27",
                totalFuelCost: 300,
                yearlyFuelCost: 300,
                avgConsumption: undefined,
            });
        });

        it("有里程记录与无里程记录混存时：费用总量全计入，仅里程>0记录参与区间油耗计算", () => {
            const records: EnergyRecord[] = [
                { kind: "fuel", date: "2026-11-01", odometer: 10000, quantity: 40, totalCost: 320, full: true },
                { kind: "fuel", date: "2026-11-10", odometer: 0, quantity: 20, totalCost: 160, full: false },
                { kind: "fuel", date: "2026-11-20", odometer: 10500, quantity: 30, totalCost: 240, full: true },
            ];
            const stats = calculateEnergyStats(records, "fuel");
            expect(stats.recordCount).toBe(3);
            expect(stats.costRecordCount).toBe(3);
            expect(stats.totalQuantity).toBe(90);
            expect(stats.totalCost).toBe(720);
            expect(stats.totalDistance).toBe(500);
            expect(stats.consumptionPer100Km).toBe(6); // 30 / 500 * 100
            expect(stats.warnings).not.toContain("non_increasing_odometer");
        });

        it("仅填费用（quantity=0, totalCost=200, odometer=0）也计入费用统计，但全零记录仍过滤", () => {
            const records: EnergyRecord[] = [
                { kind: "fuel", date: "2026-11-27", odometer: 0, quantity: 0, totalCost: 200 },
                { kind: "fuel", date: "2026-11-28", odometer: 1100, quantity: 0, totalCost: 0 },
            ];
            expect(normalizeEnergyRecords(records, "fuel")).toHaveLength(1);
            const stats = calculateEnergyStats(records, "fuel");
            expect(stats.recordCount).toBe(1);
            expect(stats.totalCost).toBe(200);
            expect(stats.averageUnitPrice).toBeUndefined();
        });
    });

    describe("5. [P2] 跨模块切换后自动重置新建弹窗残留草稿", () => {
        it("shouldResetDraftForModule 在跨模块或带 initialForm 时返回 true，同模块续填保留草稿", () => {
            expect(shouldResetDraftForModule("", "certs", false)).toBe(false);
            expect(shouldResetDraftForModule("certs", "certs", false)).toBe(false);
            expect(shouldResetDraftForModule("certs", "shopping", false)).toBe(true);
            expect(shouldResetDraftForModule("certs", "certs", true)).toBe(true);

            const modalSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger-record-modal.svelte"), "utf8");
            expect(modalSrc).toContain("shouldResetDraftForModule(draftModuleId, active, Boolean(initialForm))");
        });
    });

    describe("6. [P2] 快捷待买拦截 qty<=0 / price<0 & 周餐单批量加购走 writeLedgerRow", () => {
        it("validateShoppingInput 与 saveQuickShoppingRecord 拦截非法数量或负单价", async () => {
            expect(validateShoppingInput({ name: "牛奶", qty: 0, price: 10 })).toEqual(["qty"]);
            expect(validateShoppingInput({ name: "牛奶", qty: -2, price: 10 })).toEqual(["qty"]);
            expect(validateShoppingInput({ name: "牛奶", qty: null, price: 10 })).toEqual(["qty"]);
            expect(validateShoppingInput({ name: "牛奶", qty: 1, price: -5 })).toEqual(["price"]);
            expect(validateShoppingInput({ name: "牛奶", qty: 1, price: 0 })).toEqual([]);
            expect(validateShoppingInput({ name: "牛奶", qty: 2, price: undefined })).toEqual([]);

            await expect(saveQuickShoppingRecord({
                plugin: { settings: { dbRefs: {} } },
                date: "2026-11-27",
                time: "10:00",
                name: "牛奶",
                qty: 0,
                category: "daily",
            })).rejects.toThrow("数量必须大于 0");

            await expect(saveQuickShoppingRecord({
                plugin: { settings: { dbRefs: {} } },
                date: "2026-11-27",
                time: "10:00",
                name: "牛奶",
                qty: 2,
                price: -1,
                category: "daily",
            })).rejects.toThrow("单价不能小于 0");
        });

        it("meal-plan 批量加购通过 writeLedgerRow 写入完整 Format 17 name 块与双形态 select", async () => {
            const { byId, MockDialog } = createMockDomEnv();
            const showMessageFn = vi.fn();
            const addRowFn = vi.fn().mockResolvedValue("shop-row-1");
            const setCellFn = vi.fn().mockResolvedValue(undefined);
            setTransport(async (endpoint) => {
                if (endpoint === "/api/av/getAttributeViewPrimaryKeyValues") return { code: 0, data: { rows: { values: [] } } };
                return { code: 0, data: null };
            });

            const plugin: any = {
                runtime: { guestModeActive: false },
                settings: {
                    members: [],
                    dbRefs: {
                        food: { avId: "av-food", columns: { name: "c-n", ingredients: "c-ing" } },
                        shopping: {
                            avId: "av-shop",
                            columns: { name: "k-name", qty: "k-qty", category: "k-cat", note: "k-note" },
                        },
                    },
                },
            };

            openMealPlanDialog({
                allFoodRows: [{ itemID: "f1", cells: { "c-n": { text: { content: "番茄炒蛋" } }, "c-ing": { text: { content: "鸡蛋 3个" } } } }],
                stockItems: [],
                ref: { avId: "av-food", columns: { name: "c-n", ingredients: "c-ing" } },
                plugin,
                t: (k) => k,
                DialogCls: MockDialog as any,
                showMessageFn,
                cellTextFn: (c) => c?.text?.content || "",
                addDetachedRowFn: addRowFn,
                setCellFn,
            });

            const addBtn = byId.get("lv-mealplan-add");
            expect(addBtn.disabled).toBe(false);
            await addBtn.onclick();

            expect(addRowFn).toHaveBeenCalledTimes(1);
            // writeLedgerRow 会显式写入 name 列（Format 17 block）及双形态 select category
            const nameCall = setCellFn.mock.calls.find((c) => c[1] === "k-name");
            expect(nameCall?.[3]?.type).toBe("block");
            expect(nameCall?.[3]?.block?.id).toBe("shop-row-1");

            const catCall = setCellFn.mock.calls.find((c) => c[1] === "k-cat");
            expect(catCall?.[3]).toMatchObject({
                type: "select",
                select: { content: "food_sh" },
                mSelect: [{ content: "food_sh" }],
            });
        });
    });
});
