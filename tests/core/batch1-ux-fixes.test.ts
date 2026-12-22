import { describe, it, expect, vi, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as sass from "sass";
import { setTransport } from "@/core/siyuan";
import { setRowLogSyncHook, setRowLogSyncLoader, ROWLOGS_NAME } from "@/core/rowlog";
import { renderVehicleDetailSections } from "@/core/vehicle-drawer";
import { createVehicleActionQueue } from "@/core/vehicle";
import { saveQuickFuelingRecord } from "@/core/quick-event-saver";
import {
    applyExpiringRemindersFilter,
    applyRemindersDrillFilter,
    filterReminders,
} from "@/core/reminders-view-model";
import { openLedgerDetailDrawer } from "@/core/ledger-detail-drawer";
import type { Reminder } from "@/types";
import { installLvKitEncryptionFixture } from "../helpers/lv-kit-encryption-fixture";

function createDomEnvironment() {
    class MockElement {
        tagName: string;
        id = "";
        className = "";
        textContent = "";
        innerHTML = "";
        value = "";
        type = "";
        step = "";
        min = "";
        checked = false;
        disabled = false;
        hidden = false;
        tabIndex = 0;
        role = "";
        title = "";
        isConnected = true;
        style: Record<string, any> = {};
        dataset: Record<string, string> = {};
        attrs: Record<string, string> = {};
        children: MockElement[] = [];
        options: Array<{ text: string; value: string }> = [];
        onclick: ((ev?: any) => any) | null = null;
        classList = {
            set: new Set<string>(),
            add: (...cls: string[]) => cls.forEach((c) => this.classList.set.add(c)),
            remove: (...cls: string[]) => cls.forEach((c) => this.classList.set.delete(c)),
            toggle: (c: string, force?: boolean) => {
                if (force === true) this.classList.set.add(c);
                else if (force === false) this.classList.set.delete(c);
                else if (this.classList.set.has(c)) this.classList.set.delete(c);
                else this.classList.set.add(c);
            },
            contains: (c: string) => this.classList.set.has(c) || this.className.split(/\s+/).includes(c),
        };
        constructor(tagName: string) {
            this.tagName = tagName.toUpperCase();
        }
        appendChild(child: MockElement) {
            this.children.push(child);
            return child;
        }
        append(...nodes: Array<MockElement | string>) {
            for (const n of nodes) {
                if (typeof n === "string") this.textContent += n;
                else this.children.push(n);
            }
        }
        prepend(...nodes: MockElement[]) {
            this.children.unshift(...nodes);
        }
        replaceChildren(...nodes: MockElement[]) {
            this.children = [...nodes];
        }
        setAttribute(k: string, v: string) {
            this.attrs[k] = v;
            if (k === "id") this.id = v;
        }
        getAttribute(k: string) {
            return this.attrs[k] ?? null;
        }
        removeAttribute(k: string) {
            delete this.attrs[k];
        }
        addEventListener = vi.fn();
        removeEventListener = vi.fn();
        focus = vi.fn();
        scrollIntoView = vi.fn();
        contains(target: any): boolean {
            if (target === this) return true;
            return this.children.some((c) => typeof c?.contains === "function" && c.contains(target));
        }
        click() {
            return this.onclick?.();
        }
        querySelector(sel: string): MockElement | null {
            if (sel.startsWith("#")) {
                const targetId = sel.slice(1);
                if (this.id === targetId) return this;
                for (const c of this.children) {
                    const hit = typeof c?.querySelector === "function" ? c.querySelector(sel) : null;
                    if (hit) return hit;
                }
                return null;
            }
            if (sel.startsWith(".")) {
                const cls = sel.slice(1);
                if (this.classList.contains(cls)) return this;
                for (const c of this.children) {
                    const hit = typeof c?.querySelector === "function" ? c.querySelector(sel) : null;
                    if (hit) return hit;
                }
                return null;
            }
            return null;
        }
        querySelectorAll(sel: string): MockElement[] {
            const out: MockElement[] = [];
            const visit = (node: MockElement) => {
                if (sel.startsWith(".") && node.classList.contains(sel.slice(1))) out.push(node);
                else if (sel.startsWith("#") && node.id === sel.slice(1)) out.push(node);
                for (const c of node.children) {
                    if (c && typeof c === "object" && Array.isArray(c.children)) visit(c);
                }
            };
            visit(this);
            return out;
        }
    }

    class MockInputElement extends MockElement {}
    class MockSelectElement extends MockElement {}

    const collectText = (el: MockElement): string => {
        if (!el || typeof el !== "object") return "";
        const own = el.textContent || "";
        const nested = Array.isArray(el.children) ? el.children.map(collectText).join(" ") : "";
        return `${own} ${nested}`.trim();
    };

    const findButtonsByText = (root: MockElement, text: string): MockElement[] => {
        const out: MockElement[] = [];
        const visit = (node: MockElement) => {
            if (!node || typeof node !== "object") return;
            if (node.tagName === "BUTTON" && node.textContent === text) out.push(node);
            if (Array.isArray(node.children)) {
                for (const c of node.children) visit(c);
            }
        };
        visit(root);
        return out;
    };

    const findInputsInOrder = (root: MockElement): MockElement[] => {
        const out: MockElement[] = [];
        const visit = (node: MockElement) => {
            if (!node || typeof node !== "object") return;
            if (node.tagName === "INPUT" || node.tagName === "SELECT") out.push(node);
            if (Array.isArray(node.children)) {
                for (const c of node.children) visit(c);
            }
        };
        visit(root);
        return out;
    };

    return { MockElement, MockInputElement, MockSelectElement, collectText, findButtonsByText, findInputsInOrder };
}

describe("Batch 1 小驴管家 5 项用户体验与缺陷回归守卫", () => {
    afterEach(() => {
        setTransport(undefined);
        setRowLogSyncHook(null);
        setRowLogSyncLoader(null);
        delete (globalThis as any).fetchSyncPost;
        vi.restoreAllMocks();
    });

    it("[Batch1-1 & 4] 油电删改同步清理日记块、维保编辑不留重复僵尸日记块，且顶部全寿命费用总览实时刷新", async () => {
        installLvKitEncryptionFixture();
        const dom = createDomEnvironment();
        const originalDoc = (globalThis as any).document;
        const origInput = (globalThis as any).HTMLInputElement;
        const origSelect = (globalThis as any).HTMLSelectElement;
        const origOption = (globalThis as any).Option;
        const origRaf = (globalThis as any).requestAnimationFrame;

        (globalThis as any).HTMLInputElement = dom.MockInputElement;
        (globalThis as any).HTMLSelectElement = dom.MockSelectElement;
        (globalThis as any).Option = class {
            constructor(public text: string, public value: string) {}
        };
        (globalThis as any).requestAnimationFrame = (cb: () => void) => {
            cb();
            return 1;
        };
        (globalThis as any).document = {
            activeElement: null,
            createElement: vi.fn((tag: string) => {
                if (tag === "input") return new dom.MockInputElement("input");
                if (tag === "select") return new dom.MockSelectElement("select");
                return new dom.MockElement(tag);
            }),
            createElementNS: vi.fn((_ns: string, tag: string) => new dom.MockElement(tag)),
            querySelectorAll: vi.fn(() => []),
        };

        const dialogs: any[] = [];
        class TestDialog {
            element: any;
            destroyed = false;
            destroy = vi.fn(() => {
                this.destroyed = true;
            });
            constructor(opts: { title: string; content: string }) {
                const root = new dom.MockElement("div");
                const isEnergy = opts.content.includes("lv-energy-form-body");
                const formBody = new dom.MockElement("div");
                formBody.id = isEnergy ? "lv-energy-form-body" : "lv-maintenance-form";
                const cancelBtn = new dom.MockElement("button");
                cancelBtn.id = isEnergy ? "lv-energy-cancel" : "lv-maintenance-cancel";
                const saveBtn = new dom.MockElement("button");
                saveBtn.id = isEnergy ? "lv-energy-save" : "lv-maintenance-save";
                root.append(formBody, cancelBtn, saveBtn);
                this.element = root;
                dialogs.push({ opts, root, formBody, saveBtn, cancelBtn, instance: this });
            }
        }

        const files = new Map<string, string>();
        const deletedBlockIds: string[] = [];
        const liveBlocks = new Map<string, { rootId: string; type?: string; subType?: string; dom: string; attrs: Record<string, string> }>([
            [
                "20261125000000-blkfuel1",
                {
                    rootId: "doc-today",
                    type: "l",
                    subType: "u",
                    dom: '<div data-type="NodeListItem" data-node-id="20261125000000-blkfuel1"><div data-type="NodeParagraph"><div contenteditable="true">09:30 🚗 车辆加油：40L · ¥320.00 (12000km) #车辆 #加油</div></div></div>',
                    attrs: {
                        "custom-lv-event-id": "evt-fuel-1",
                        "custom-lv-module": "vehicles",
                        "custom-lv-action": "fuel",
                        "custom-lv-target": "veh-1",
                    },
                },
            ],
            [
                "20261125000000-blkmaint1",
                {
                    rootId: "doc-today",
                    type: "l",
                    subType: "u",
                    dom: '<div data-type="NodeListItem" data-node-id="20261125000000-blkmaint1"><div data-type="NodeParagraph"><div contenteditable="true">🔧 车辆维保：routine · 12000km · ¥500 #车辆 #维保</div></div></div>',
                    attrs: {
                        "custom-lv-event-id": "evt-maint-1",
                        "custom-lv-module": "vehicles",
                        "custom-lv-action": "maintenance",
                        "custom-lv-target": "veh-1",
                    },
                },
            ],
        ]);

        setTransport(async (url, body) => {
            if (url === "/api/notebook/lsNotebooks") return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日记", closed: false }] } };
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt ?? "");
                if (stmt.includes("custom-dailynote")) return { code: 0, msg: "", data: [{ id: "doc-today", box: "nb-1" }] };
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/block/getChildBlocks") {
                return {
                    code: 0,
                    msg: "",
                    data: [...liveBlocks.entries()]
                        .filter(([, b]) => b.rootId === body.id)
                        .map(([id, b]) => ({
                            id,
                            type: b.type || "l",
                            subType: b.subType || "u",
                            content: b.dom,
                            ial: Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" "),
                        })),
                };
            }
            if (url === "/api/block/insertBlock" || url === "/api/block/appendBlock") {
                const raw = String(body.data || "");
                const isZone = raw.includes("小驴记录");
                const id = isZone ? "blk-zone-1" : (raw.match(/data-node-id="([^"]+)"/)?.[1] || `blk-new-${liveBlocks.size + 1}`);
                const attrs: Record<string, string> = isZone ? { "custom-lv-diary-zone": "1", fold: "1" } : {};
                for (const m of raw.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                liveBlocks.set(id, { rootId: body.parentID || "doc-today", type: isZone ? "h" : "l", subType: isZone ? "h4" : "u", dom: raw, attrs });
                return { code: 0, msg: "", data: [{ doOperations: [{ id, data: raw }] }] };
            }
            if (url === "/api/block/deleteBlock") {
                deletedBlockIds.push(String(body.id));
                liveBlocks.delete(String(body.id));
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/attr/setBlockAttrs") {
                const b = liveBlocks.get(body.id);
                if (b && body?.attrs) Object.assign(b.attrs, body.attrs);
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/block/getBlockDOM") {
                const b = liveBlocks.get(body.id);
                return { code: 0, msg: "", data: b ? { id: body.id, dom: b.dom } : null };
            }
            if (url === "/api/attr/getBlockAttrs") {
                return { code: 0, msg: "", data: liveBlocks.get(body.id)?.attrs ?? {} };
            }
            if (url === "/api/file/getFile") return { code: 0, msg: "", data: files.get(body.path) ?? null };
            if (url === "/api/file/putFile") {
                files.set(body.path, body.content);
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/av/setAttributeViewBlockAttr") return { code: 0, msg: "", data: null };
            return { code: 0, msg: "", data: {} };
        });

        const store: Record<string, any> = {
            [ROWLOGS_NAME]: {
                "av-veh|veh-1": {
                    fuelings: [
                        {
                            kind: "fuel",
                            date: "2026-11-25",
                            odometer: 12000,
                            quantity: 40,
                            totalCost: 320,
                            full: true,
                            diaryEventId: "evt-fuel-1",
                            diaryBlockId: "20261125000000-blkfuel1",
                            diaryDocId: "doc-today",
                        },
                    ],
                    maintenance: [
                        {
                            category: "routine",
                            date: "2026-11-25",
                            odometer: 12000,
                            cost: 500,
                            diaryEventId: "evt-maint-1",
                            diaryBlockId: "20261125000000-blkmaint1",
                            diaryDocId: "doc-today",
                        },
                    ],
                },
            },
        };
        const plugin: any = {
            loadData: async (k: string) => store[k] ?? null,
            saveData: async (k: string, v: any) => {
                store[k] = JSON.parse(JSON.stringify(v));
            },
            settings: {
                dbRefs: {
                    vehicles: {
                        avId: "av-veh",
                        columns: {
                            name: "c_name",
                            energy_type: "c_energy",
                            mileage: "c_mileage",
                            last_fuel_date: "c_last",
                            total_fuel_cost: "c_total",
                            yearly_fuel_cost: "c_year",
                            avg_consumption: "c_avg",
                        },
                    },
                },
            },
        };

        const body = new dom.MockElement("div");
        const onLogUpdated = vi.fn().mockResolvedValue(undefined);
        const row = {
            itemID: "veh-1",
            cells: {
                c_name: { type: "text", text: { content: "家用SUV" } },
                c_energy: { type: "select", select: { content: "gasoline" } },
                c_mileage: { type: "number", number: { content: 12000 } },
            },
        };

        try {
            await renderVehicleDetailSections({
                body: body as any,
                row,
                ref: plugin.settings.dbRefs.vehicles,
                active: "vehicles",
                plugin,
                t: (k: string) => k,
                DialogCls: TestDialog as any,
                showMessageFn: vi.fn(),
                cellTextFn: (cell: any) => cell?.text?.content ?? (cell?.number?.content !== undefined ? String(cell.number.content) : ""),
                selectContentFn: (cell: any) => cell?.select?.content,
                rawFromValueFn: (_type: string, cell: any) => cell?.number?.content ?? "",
                vehicleActionQueue: createVehicleActionQueue(),
                onLogUpdated,
            });

            const summarySection = body.querySelector("#lv-vehicle-cost-summary")!;
            expect(summarySection).toBeTruthy();
            expect(dom.collectText(summarySection)).toContain("820");

            // 1) 编辑加油记录：把 320 改为 400 -> 应 tombstone 并删除旧日记块，仅保留 1 条新块，且顶部总费用实时刷新为 900
            const energySection = body.querySelector("#lv-vehicle-energy")!;
            const editEnergyBtn = dom.findButtonsByText(energySection, "members.edit")[0];
            expect(editEnergyBtn).toBeTruthy();
            editEnergyBtn.click();

            const energyDlg = dialogs[dialogs.length - 1];
            const energyInputs = dom.findInputsInOrder(energyDlg.formBody);
            // fields: 0:date, 1:odometer, 2:quantity, 3:fuelGrade, 4:unitPrice, 5:totalCost
            energyInputs[1].value = "12450";
            energyInputs[2].value = "45";
            energyInputs[5].value = "400";
            await energyDlg.saveBtn.onclick();

            expect(deletedBlockIds).toContain("20261125000000-blkfuel1");
            expect(liveBlocks.has("20261125000000-blkfuel1")).toBe(false);
            const fuelLiveBlocks = [...liveBlocks.values()].filter((b) => b.attrs["custom-lv-action"] === "fuel");
            expect(fuelLiveBlocks).toHaveLength(1);
            expect(fuelLiveBlocks[0].dom).toContain("400.00");
            expect(dom.collectText(summarySection)).toContain("900");

            // 2) 编辑维保记录：把 500 改为 650 -> 应 tombstone 并删除旧维保日记块，不留重复僵尸块，且顶部总费用实时刷新为 1050
            const maintSection = body.querySelector("#lv-vehicle-maintenance")!;
            const editMaintBtn = dom.findButtonsByText(maintSection, "members.edit")[0];
            expect(editMaintBtn).toBeTruthy();
            editMaintBtn.click();

            const maintDlg = dialogs[dialogs.length - 1];
            const maintInputs = dom.findInputsInOrder(maintDlg.formBody);
            // fields: 0:category, 1:date, 2:odometer, 3:cost, 4:nextDate
            maintInputs[3].value = "650";
            maintInputs[4].value = "2027-06-01";
            await maintDlg.saveBtn.onclick();

            expect(deletedBlockIds).toContain("20261125000000-blkmaint1");
            expect(liveBlocks.has("20261125000000-blkmaint1")).toBe(false);
            const maintLiveBlocks = [...liveBlocks.values()].filter((b) => b.attrs["custom-lv-action"] === "maintenance");
            expect(maintLiveBlocks).toHaveLength(1);
            expect(maintLiveBlocks[0].dom).toContain("¥650");
            expect(dom.collectText(summarySection)).toContain("1,050");
            expect(dom.collectText(summarySection)).toContain("2027-06-01");

            // 3) 删除加油记录 -> 应调用 deleteDiaryEventWithTombstone 删掉最新加油日记块并写墓碑，且顶部总费用实时刷新为 650
            const newFuelBlockId = store[ROWLOGS_NAME]["av-veh|veh-1"].fuelings[0].diaryBlockId;
            expect(newFuelBlockId).toBeTruthy();
            const delEnergyBtn = dom.findButtonsByText(energySection, "delete")[0];
            expect(delEnergyBtn).toBeTruthy();
            delEnergyBtn.onclick();
            await vi.waitFor(() => {
                expect(deletedBlockIds).toContain(newFuelBlockId);
            });
            expect(liveBlocks.has(newFuelBlockId)).toBe(false);
            expect(store[ROWLOGS_NAME]["av-veh|veh-1"].fuelings).toHaveLength(0);
            expect(dom.collectText(summarySection)).toContain("650");
            expect(onLogUpdated).toHaveBeenCalledTimes(3);

            // 验证分片中写入了 tombstone 记录
            const shardEntries = [...files.entries()].filter(([k]) => k.includes("/events/"));
            expect(shardEntries.length).toBeGreaterThan(0);
            const allShardRecords = shardEntries.flatMap(([, v]) => JSON.parse(v));
            const tombstones = allShardRecords.filter((r: any) => r.op === "tombstone");
            expect(tombstones.length).toBeGreaterThanOrEqual(3);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
            if (origInput !== undefined) (globalThis as any).HTMLInputElement = origInput;
            else delete (globalThis as any).HTMLInputElement;
            if (origSelect !== undefined) (globalThis as any).HTMLSelectElement = origSelect;
            else delete (globalThis as any).HTMLSelectElement;
            if (origOption !== undefined) (globalThis as any).Option = origOption;
            else delete (globalThis as any).Option;
            if (origRaf !== undefined) (globalThis as any).requestAnimationFrame = origRaf;
            else delete (globalThis as any).requestAnimationFrame;
        }
    });

    it("[Batch1-2] 首页临期聚合卡查看全部与模块下钻正确清理残留筛选并精准命中", () => {
        const runtime: any = {
            hubFilter: "handled",
            hubMemberId: "mem-2",
            hubModuleId: "vehicles",
            hubDueWithin: "0",
            activeNamedViewId: "view-legacy",
        };
        const today = new Date();
        const addDays = (d: number) => {
            const x = new Date(today.getFullYear(), today.getMonth(), today.getDate() + d);
            return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
        };
        const all: Reminder[] = [
            { id: "r-cert", moduleId: "certs", ruleKey: "expiry", rowId: "1", title: "护照", dueDate: addDays(10), daysLeft: 10, level: "soon", memberId: "mem-1" },
            { id: "r-ins", moduleId: "insurance", ruleKey: "expiry", rowId: "2", title: "车险", dueDate: addDays(20), daysLeft: 20, level: "lead" },
            { id: "r-con", moduleId: "contracts", ruleKey: "expiry", rowId: "3", title: "租房合同", dueDate: addDays(25), daysLeft: 25, level: "lead" },
            { id: "r-med", moduleId: "medicine", ruleKey: "expiry", rowId: "4", title: "布洛芬", dueDate: addDays(-2), daysLeft: -2, level: "overdue" },
            { id: "r-far", moduleId: "certs", ruleKey: "expiry", rowId: "5", title: "远期证件", dueDate: addDays(60), daysLeft: 60, level: "lead" },
            { id: "r-veh", moduleId: "vehicles", ruleKey: "inspection", rowId: "6", title: "年检", dueDate: addDays(45), daysLeft: 45, level: "lead" },
        ];

        applyExpiringRemindersFilter(runtime);
        expect(runtime).toEqual({
            hubFilter: "all",
            hubMemberId: undefined,
            hubModuleId: undefined,
            hubDueWithin: "30",
            activeNamedViewId: undefined,
        });
        const expiringVisible = filterReminders(all, runtime.hubFilter, runtime.hubMemberId, runtime.hubModuleId, runtime.hubDueWithin);
        expect(expiringVisible.map((r) => r.id)).toEqual(["r-cert", "r-ins", "r-con", "r-med"]);

        // 再次污染筛选后执行模块下钻
        runtime.hubFilter = "handled";
        runtime.hubMemberId = "mem-2";
        runtime.hubDueWithin = "7";
        runtime.activeNamedViewId = "view-legacy";
        applyRemindersDrillFilter(runtime, "vehicles");
        expect(runtime).toEqual({
            hubFilter: "all",
            hubMemberId: undefined,
            hubModuleId: "vehicles",
            hubDueWithin: "all",
            activeNamedViewId: undefined,
        });
        const drilledVisible = filterReminders(all, runtime.hubFilter, runtime.hubMemberId, runtime.hubModuleId, runtime.hubDueWithin);
        expect(drilledVisible.map((r) => r.id)).toEqual(["r-veh"]);

        const overviewSrc = fs.readFileSync(path.resolve(__dirname, "../../src/panels/screens/overview.svelte"), "utf8");
        expect(overviewSrc).toContain("applyExpiringRemindersFilter(plugin.runtime)");
        expect(overviewSrc).toContain("applyRemindersDrillFilter(plugin.runtime, mid)");
        expect(overviewSrc).not.toContain('plugin.runtime.hubModuleId = "certs"');
    });

    it("[Batch1-3] 速记切换车辆无条件同步清空旧车里程，且补记历史加油绝不倒退覆盖总里程", async () => {
        const quickFlowSrc = fs.readFileSync(path.resolve(__dirname, "../../src/panels/quick-event-flow.svelte"), "utf8");
        expect(quickFlowSrc).toContain("fuelingMileage = sel?.mileage ?? undefined;");
        expect(quickFlowSrc).not.toContain("if (sel?.mileage) fuelingMileage = sel.mileage;");

        const files = new Map<string, string>();
        const blocks = new Map<string, { rootId: string; type?: string; subType?: string; dom: string; attrs: Record<string, string> }>();
        const writtenCells: Array<{ keyID: string; value: any }> = [];
        let currentAvMileage = 50000;

        setTransport(async (url, body) => {
            if (url === "/api/notebook/lsNotebooks") return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "日记", closed: false }] } };
            if (url === "/api/query/sql") return { code: 0, msg: "", data: [{ id: "doc-today", box: "nb-1" }] };
            if (url === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        id: "av-veh",
                        view: {
                            columns: [{ id: "c-mileage", name: "当前里程", type: "number" }],
                            rows: [
                                {
                                    id: "veh-1",
                                    cells: [{ keyID: "c-mileage", value: { type: "number", number: { content: currentAvMileage, isNotEmpty: true } } }],
                                },
                            ],
                        },
                    },
                };
            }
            if (url === "/api/block/getChildBlocks") {
                return {
                    code: 0,
                    msg: "",
                    data: [...blocks.entries()].map(([id, b]) => ({
                        id,
                        type: b.type || "l",
                        subType: b.subType || "u",
                        content: b.dom,
                        ial: Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" "),
                    })),
                };
            }
            if (url === "/api/block/insertBlock" || url === "/api/block/appendBlock") {
                const raw = String(body.data || "");
                const isZone = raw.includes("小驴记录");
                const id = isZone ? "blk-zone" : (raw.match(/data-node-id="([^"]+)"/)?.[1] || `blk-${blocks.size + 1}`);
                const attrs: Record<string, string> = isZone ? { "custom-lv-diary-zone": "1", fold: "1" } : {};
                for (const m of raw.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                blocks.set(id, { rootId: body.parentID || "doc-today", type: isZone ? "h" : "l", subType: isZone ? "h4" : "u", dom: raw, attrs });
                return { code: 0, msg: "", data: [{ doOperations: [{ id, data: raw }] }] };
            }
            if (url === "/api/attr/setBlockAttrs") return { code: 0, msg: "", data: null };
            if (url === "/api/block/getBlockDOM") return { code: 0, msg: "", data: blocks.has(body.id) ? { id: body.id, dom: blocks.get(body.id)!.dom } : null };
            if (url === "/api/attr/getBlockAttrs") return { code: 0, msg: "", data: blocks.get(body.id)?.attrs ?? {} };
            if (url === "/api/file/getFile") return { code: 0, msg: "", data: files.get(body.path) ?? null };
            if (url === "/api/file/putFile") {
                files.set(body.path, body.content);
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/av/setAttributeViewBlockAttr") {
                writtenCells.push({ keyID: body.keyID, value: body.value });
                if (body.keyID === "c-mileage") currentAvMileage = body.value?.number?.content ?? currentAvMileage;
                return { code: 0, msg: "", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });

        const store: Record<string, any> = {};
        const plugin: any = {
            loadData: async (k: string) => store[k] ?? null,
            saveData: async (k: string, v: any) => { store[k] = v; },
            settings: {
                dbRefs: {
                    vehicles: {
                        avId: "av-veh",
                        columns: {
                            name: "c-name",
                            mileage: "c-mileage",
                            last_fuel_date: "c-last",
                            total_fuel_cost: "c-total",
                            yearly_fuel_cost: "c-year",
                            avg_consumption: "c-avg",
                        },
                    },
                },
            },
        };

        // 补记 42000km 历史加油：严格小于当前 50000km，绝不能倒退覆盖 c-mileage
        await saveQuickFuelingRecord({
            plugin,
            date: "2026-06-01",
            time: "10:00",
            vehicleId: "veh-1",
            kind: "fuel",
            amount: 280,
            liters: 35,
            mileage: 42000,
        });
        expect(writtenCells.some((w) => w.keyID === "c-mileage")).toBe(false);
        expect(currentAvMileage).toBe(50000);
        expect(writtenCells.some((w) => w.keyID === "c-total")).toBe(true);

        // 新记 50600km 加油：严格大于当前 50000km，允许推进回写 c-mileage
        await saveQuickFuelingRecord({
            plugin,
            date: "2026-11-26",
            time: "10:00",
            vehicleId: "veh-1",
            kind: "fuel",
            amount: 320,
            liters: 40,
            mileage: 50600,
        });
        expect(writtenCells.find((w) => w.keyID === "c-mileage")?.value).toEqual({
            type: "number",
            number: { content: 50600, isNotEmpty: true },
        });
        expect(currentAvMileage).toBe(50600);
    });

    it("[Batch1-5] 移动端台账详情抽屉底栏更多菜单采用 fixed 全宽双列居中弹层且零 CSS 红线回归", async () => {
        const compiledCss = sass.compile(path.resolve(__dirname, "../../src/index.scss")).css;
        expect(compiledCss).not.toContain(":has(");
        expect(compiledCss).not.toContain(".protyle-wysiwyg");
        expect(compiledCss).not.toMatch(/:root\s*\{/);

        // 校验不存在 blur(>=15px)
        const blurMatches = [...compiledCss.matchAll(/blur\(\s*(\d+(?:\.\d+)?)px\s*\)/g)];
        for (const m of blurMatches) {
            expect(Number(m[1])).toBeLessThan(15);
        }

        // 校验 @media (max-width: 640px) 中 .lv-detail-more-menu 使用 fixed + left/right 12px + 双列 + >=44px 触控高度
        const media640Blocks = compiledCss.match(/@media\s*\(max-width:\s*640px\)\s*\{[\s\S]*?\n\}/g) ?? [];
        const mobileMoreCss = media640Blocks.join("\n");
        expect(mobileMoreCss).toContain(".lv-detail-more-menu");
        expect(mobileMoreCss).toContain("position: fixed");
        expect(mobileMoreCss).toContain("left: 12px");
        expect(mobileMoreCss).toContain("right: 12px");
        expect(mobileMoreCss).toContain("grid-template-columns: repeat(2, minmax(0, 1fr))");
        expect(mobileMoreCss).toContain("min-height: 44px");

        // 校验 ledger-detail-drawer.ts 保持完整 10 项操作入口
        const drawerSrc = fs.readFileSync(path.resolve(__dirname, "../../src/core/ledger-detail-drawer.ts"), "utf8");
        const menuSlice = drawerSrc.slice(drawerSrc.indexOf("lv-detail-more-menu"), drawerSrc.indexOf("</details>"));
        const buttonIds = [...menuSlice.matchAll(/dBtn\("([^"]+)"/g)].map((m) => m[1]);
        expect(buttonIds).toHaveLength(10);
        expect(typeof openLedgerDetailDrawer).toBe("function");
    });
});
