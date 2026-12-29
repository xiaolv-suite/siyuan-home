import { describe, it, expect, vi, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as sass from "sass";
import { setTransport } from "@/core/siyuan";
import { setRowLogSyncHook, setRowLogSyncLoader } from "@/core/rowlog";
import {
    saveQuickFuelingRecord,
    saveQuickVitalRecord,
    saveQuickChoreRecord,
    saveQuickShoppingRecord,
    saveQuickSnippetRecord,
    dispatchBackgroundSync,
} from "@/core/quick-event-saver";
import { openLedgerDetailDrawer } from "@/core/ledger-detail-drawer";
import { beginInlineEdit } from "@/core/inline-edit";
import { discoverAndAdoptAllLedgers } from "@/core/provision-adoption";
import { installLvKitEncryptionFixture } from "../helpers/lv-kit-encryption-fixture";

vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));
vi.mock("@/index.scss", () => ({}));

import LvHomePlugin from "@/index";

describe("Batch A 独立审核 7 项 P1 缺陷全链路回归守卫", () => {
    afterEach(() => {
        setTransport(undefined);
        setRowLogSyncHook(null);
        setRowLogSyncLoader(null);
        delete (globalThis as any).fetchSyncPost;
        vi.restoreAllMocks();
    });

    it("[home-P1-1] 5类快速流水保存 + dispatchBackgroundSync 向今日日记严格只追加 1 条 LifeLog（绝不双写）", async () => {
        const dailyDocId = "20261124000000-dailyd1";
        const appendDailyCalls: Array<{ parentID: string; data: string }> = [];

        const avRows: Record<string, any[]> = {
            "av-health": [{ id: "row-health-1", cells: [{ keyID: "c-h-name", value: { type: "block", block: { content: "爸爸健康档案" } } }, { keyID: "c-h-member", value: { type: "relation", relation: { blockIDs: ["m-1"] } } }] }],
            "av-veh": [{ id: "veh-1", cells: [{ keyID: "c-v-name", value: { type: "block", block: { content: "家用SUV" } } }] }],
            "av-chores": [{ id: "chore-1", cells: [{ keyID: "c-c-name", value: { type: "block", block: { content: "拖地" } } }] }],
            "av-shop": [],
            "av-snip": [],
        };

        const dailyBlocks = new Map<string, { dom: string; attrs: Record<string, string> }>();
        const files = new Map<string, string>();
        const kernelHandler = async (url: string, body: any) => {
            if (url === "/api/file/getFile") {
                const filePath = String(body?.path ?? "");
                if (files.has(filePath)) return { code: 0, msg: "", data: files.get(filePath) };
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/file/putFile") {
                const filePath = String(body?.path ?? "");
                if (filePath) files.set(filePath, String(body?.content ?? ""));
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt ?? "");
                if (stmt.includes("type='d'") && stmt.includes("custom-dailynote")) {
                    return { code: 0, msg: "", data: [{ id: dailyDocId, hpath: "/2026/11/2026-11-24", box: "nb-main" }] };
                }
                if (stmt.includes("type='d'")) {
                    return { code: 0, msg: "", data: [{ id: dailyDocId, hpath: "/2026/11/2026-11-24", box: "nb-main" }] };
                }
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-main", name: "日常笔记", closed: false }] } };
            }
            if (url === "/api/av/renderAttributeView") {
                const avID = body?.id;
                if (avID === "av-health") {
                    return {
                        code: 0,
                        msg: "",
                        data: {
                            id: avID,
                            view: {
                                columns: [{ id: "c-h-name", name: "名称", type: "block" }, { id: "c-h-member", name: "成员", type: "relation" }],
                                rows: avRows[avID] ?? [],
                            },
                        },
                    };
                }
                return {
                    code: 0,
                    msg: "",
                    data: {
                        id: avID,
                        view: {
                            columns: [{ id: "c-name", name: "名称", type: "block" }],
                            rows: avRows[avID] ?? [],
                        },
                    },
                };
            }
            if (url === "/api/av/setAttributeViewBlockAttr") {
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/block/getBlockKramdown") {
                return { code: -1, msg: "not found", data: null };
            }
            if (url === "/api/block/getBlockDOM") {
                const hit = dailyBlocks.get(String(body?.id ?? ""));
                return hit ? { code: 0, msg: "", data: { id: body.id, dom: hit.dom } } : { code: -1, msg: "not found", data: null };
            }
            if (url === "/api/attr/getBlockAttrs") {
                const hit = dailyBlocks.get(String(body?.id ?? ""));
                return { code: 0, msg: "", data: hit?.attrs ?? {} };
            }
            if (url === "/api/block/getChildBlocks") {
                const list = [...dailyBlocks.entries()].map(([id, b]) => ({
                    id,
                    type: b.attrs["custom-lv-diary-zone"] === "1" ? "h" : "l",
                    subType: b.attrs["custom-lv-diary-zone"] === "1" ? "h4" : "u",
                    content: b.dom,
                    ial: Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" "),
                }));
                return { code: 0, msg: "", data: list };
            }
            if (url === "/api/block/insertBlock") {
                const dataStr = String(body?.data ?? "");
                const nodeIdMatch = dataStr.match(/data-node-id="([^"]+)"/);
                const blkId = nodeIdMatch?.[1] || `20261124120000-ins000${appendDailyCalls.length + 1}`;
                const attrs: Record<string, string> = {};
                for (const m of dataStr.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) {
                    attrs[m[1]] = m[2];
                }
                dailyBlocks.set(blkId, { dom: dataStr, attrs });
                if (body?.parentID === dailyDocId && attrs["custom-lv-diary-zone"] !== "1") {
                    appendDailyCalls.push({ parentID: body.parentID, data: dataStr });
                }
                return { code: 0, msg: "", data: [{ doOperations: [{ id: blkId, data: dataStr }] }] };
            }
            if (url === "/api/block/appendBlock") {
                const dataStr = String(body?.data ?? "");
                const nodeIdMatch = dataStr.match(/data-node-id="([^"]+)"/);
                const blkId = nodeIdMatch?.[1] || `20261124120000-blk000${dailyBlocks.size + 1}`;
                const attrs: Record<string, string> = {};
                for (const m of dataStr.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) {
                    attrs[m[1]] = m[2];
                }
                dailyBlocks.set(blkId, { dom: dataStr, attrs });
                if (body?.parentID === dailyDocId && attrs["custom-lv-diary-zone"] !== "1") {
                    appendDailyCalls.push({ parentID: body.parentID, data: dataStr });
                }
                return { code: 0, msg: "", data: [{ doOperations: [{ id: blkId, data: dataStr }] }] };
            }
            return { code: 0, msg: "", data: {} };
        };

        setTransport(kernelHandler as any);
        installLvKitEncryptionFixture(kernelHandler);

        // 注册真实 onload 相同的惰性同步加载器
        setRowLogSyncLoader(() => import("@/core/doc-sync"));

        const store: Record<string, any> = {};
        let newIdSeq = 0;
        const plugin: any = {
            app: {},
            i18n: {
                "module.vehicles": "车辆管理",
                "module.health": "病历与健康",
                "module.chores": "家务与周期",
                "module.shopping": "购物清单",
                "module.snippets": "随手便签",
            },
            i18nText(k: string) { return this.i18n[k] ?? k; },
            refreshHub: vi.fn().mockResolvedValue(undefined),
            loadData: async (name: string) => store[name] ?? null,
            saveData: async (name: string, val: any) => { store[name] = JSON.parse(JSON.stringify(val)); },
            settings: {
                members: [{ id: "m-1", avItemId: "m-1", name: "爸爸", role: "self" }],
                dbRefs: {
                    vehicles: { avId: "av-veh", docId: "20261124000000-docveh1", columns: { name: "c-v-name", mileage: "c-v-mile", note: "c-v-note" } },
                    health: { avId: "av-health", docId: "20261124000000-dochea1", columns: { name: "c-h-name", member: "c-h-member", category: "c-h-cat", status: "c-h-st", date: "c-h-dt", diagnosis: "c-h-diag", note: "c-h-note" } },
                    chores: { avId: "av-chores", docId: "20261124000000-doccho1", columns: { name: "c-c-name", date: "c-c-dt", member: "c-c-mem", note: "c-c-note" } },
                    shopping: { avId: "av-shop", docId: "20261124000000-docsho1", columns: { name: "c-s-name", qty: "c-s-qty", date: "c-s-dt", category: "c-s-cat", price: "c-s-pri" } },
                    snippets: { avId: "av-snip", docId: "20261124000000-docsni1", columns: { name: "c-n-name", content: "c-n-cnt", category: "c-n-cat", note: "c-n-note" } },
                },
            },
        };

        // 覆盖 shopping / snippets 建行后的回读，让 addDetachedRow 立即认领新建行 ID
        setTransport(async (url: string, body: any) => {
            if (url === "/api/av/addAttributeViewBlocks") {
                const avID = String(body?.avID ?? "");
                const src = body?.srcs?.[0] ?? {};
                const id = src.itemID || src.id || `2026112412000${++newIdSeq}-newrow${newIdSeq}`;
                const content = src.content ?? "";
                avRows[avID] = [...(avRows[avID] ?? []), { id, cells: [{ keyID: "c-name", value: { type: "block", block: { content } } }] }];
                return { code: 0, msg: "", data: [{ doOperations: [{ action: "insert", avID, id }] }] };
            }
            return kernelHandler(url, body);
        });

        const flushMicrotasks = async () => {
            for (let i = 0; i < 6; i++) await new Promise((r) => setTimeout(r, 10));
        };

        // 1. 车辆加油
        const logs1 = await saveQuickFuelingRecord({ plugin, date: "2026-11-24", time: "09:00", vehicleId: "veh-1", kind: "fuel", amount: 300, liters: 36.36, mileage: 12000 });
        dispatchBackgroundSync(plugin, "vehicles", logs1);
        await flushMicrotasks();
        expect(appendDailyCalls).toHaveLength(1);

        // 2. 健康体征
        const logs2 = await saveQuickVitalRecord({ plugin, date: "2026-11-24", time: "09:10", memberId: "m-1", metricType: "bp", sys: 120, dia: 80, pulse: 72 });
        dispatchBackgroundSync(plugin, "health", logs2);
        await flushMicrotasks();
        expect(appendDailyCalls).toHaveLength(2);

        // 3. 家务打卡
        const logs3 = await saveQuickChoreRecord({ plugin, date: "2026-11-24", time: "09:20", choreRowId: "chore-1", memberIds: ["m-1"], points: 10, note: "扫地" });
        dispatchBackgroundSync(plugin, "chores", logs3);
        await flushMicrotasks();
        expect(appendDailyCalls).toHaveLength(3);

        // 4. 快捷待买
        const logs4 = await saveQuickShoppingRecord({ plugin, date: "2026-11-24", time: "09:30", name: "纯牛奶", qty: 2, price: 68, category: "food" });
        dispatchBackgroundSync(plugin, "shopping", logs4);
        await flushMicrotasks();
        expect(appendDailyCalls).toHaveLength(4);

        // 5. 随手便签
        const logs5 = await saveQuickSnippetRecord({ plugin, date: "2026-11-24", time: "09:40", text: "记得周末续保车险", tag: "#备忘" });
        dispatchBackgroundSync(plugin, "snippets", logs5);
        await flushMicrotasks();
        expect(appendDailyCalls).toHaveLength(5);
        expect(plugin.refreshHub).toHaveBeenCalledTimes(5);
    });

    it("[home-P1-2] 证件详情抽屉换证关联链必须接收真实 rows，能显示已有新证名称、反向旧证与候选关联列表", async () => {
        const makeEl = (tag = "div") => {
            const el: any = {
                tagName: tag.toUpperCase(),
                className: "",
                id: "",
                style: {},
                dataset: {},
                children: [] as any[],
                innerHTML: "",
                textContent: "",
                hidden: false,
                type: "",
                onclick: null as any,
                appendChild(child: any) { this.children.push(child); return child; },
                append(...nodes: any[]) { this.children.push(...nodes); },
                prepend(...nodes: any[]) { this.children.unshift(...nodes); },
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                setAttribute: vi.fn(),
                getAttribute: vi.fn(),
                removeAttribute: vi.fn(),
                classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn() },
                querySelectorAll: () => [],
            };
            return el;
        };

        const originalDoc = (globalThis as any).document;
        const createdDialogs: any[] = [];
        const detailBody = makeEl("div");

        (globalThis as any).document = {
            activeElement: null,
            createElement: vi.fn((tag: string) => makeEl(tag)),
        };

        class TestDialog {
            element: any;
            destroy = vi.fn();
            constructor(opts: any) {
                const closeBtn = makeEl("button");
                const editBtn = makeEl("button");
                const moreEl = makeEl("details");
                const actionEl = makeEl("div");
                this.element = {
                    isConnected: true,
                    classList: { add: vi.fn(), toggle: vi.fn(), contains: vi.fn() },
                    addEventListener: vi.fn(),
                    removeEventListener: vi.fn(),
                    querySelectorAll: vi.fn().mockReturnValue([]),
                    querySelector: vi.fn((sel: string) => {
                        if (sel === "#lv-detail-body") return detailBody;
                        if (sel === "#lv-detail-edit") return editBtn;
                        if (sel === "#lv-detail-close") return closeBtn;
                        if (sel === ".lv-detail-more") return moreEl;
                        if (sel === ".b3-dialog__action") return actionEl;
                        if (sel === "#lv-pick-body") return makeEl("div");
                        return makeEl("div");
                    }),
                };
                createdDialogs.push({ opts, instance: this });
            }
        }

        const oldCert = {
            itemID: "cert-old",
            cells: {
                c_name: { type: "text", text: { content: "旧版护照" } },
                c_rel: { type: "relation", relation: { blockIDs: ["cert-cur"] } },
            },
        };
        const curCert = {
            itemID: "cert-cur",
            cells: {
                c_name: { type: "text", text: { content: "现用护照" } },
                c_rel: { type: "relation", relation: { blockIDs: ["cert-new"] } },
            },
        };
        const newCert = {
            itemID: "cert-new",
            cells: {
                c_name: { type: "text", text: { content: "新版电子护照" } },
                c_rel: { type: "relation", relation: { blockIDs: [] } },
            },
        };

        try {
            await openLedgerDetailDrawer({
                row: curCert,
                rows: [oldCert, curCert, newCert],
                ref: { avId: "av-certs", columns: { name: "c_name", renewed_to: "c_rel" } },
                active: "certs",
                plugin: { settings: { dbRefs: {}, members: [] }, schemaCatalog: { certs: { columns: [{ key: "name", type: "text" }] } }, runtime: {} },
                t: (k) => k,
                DialogCls: TestDialog as any,
                showMessageFn: vi.fn(),
                renderLedgerAllFn: vi.fn().mockResolvedValue({ complete: true, rows: [oldCert, curCert, newCert] }),
                cellTextFn: (cell) => cell?.text?.content ?? "",
                openNewRecordFn: vi.fn(),
                onReload: vi.fn().mockResolvedValue(undefined),
            });

            // 等待 async import("./drawer-sections") 完成
            await new Promise((r) => setTimeout(r, 30));

            const collectText = (node: any): string => {
                if (!node) return "";
                const own = [node.innerHTML || "", node.textContent || ""].join("\n");
                const sub = Array.isArray(node.children) ? node.children.map(collectText).join("\n") : "";
                return own + "\n" + sub;
            };
            const htmlText = collectText(detailBody);
            expect(htmlText).toContain("新版电子护照");
            expect(htmlText).toContain("旧版护照");
            expect(htmlText).not.toContain(">? (");
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
        }
    });

    it("[home-P1-3] 设置页 ecoImportInput 位于条件分页外部，切到生态联动页仍已挂载可点击", () => {
        const sveltePath = path.resolve(__dirname, "../../src/panels/settings-data-tab.svelte");
        const src = fs.readFileSync(sveltePath, "utf8");
        const inputIdx = src.indexOf("bind:this={ecoImportInput}");
        expect(inputIdx).toBeGreaterThan(-1);
        const migrationBlockIdx = src.indexOf('{#if dataSection === "migration"}');
        expect(migrationBlockIdx).toBeGreaterThan(-1);
        expect(inputIdx).toBeLessThan(migrationBlockIdx);
    });

    it("[home-P1-4] TabPanel 单键 N 严格限定焦点在 .lv-home 容器内且不在后台隐藏 tab 或输入元素内", () => {
        const tabPanelPath = path.resolve(__dirname, "../../src/panels/tab-panel.svelte");
        const src = fs.readFileSync(tabPanelPath, "utf8");
        // .lv-home 具备 tabindex="-1"，使面板空白处点击后也可承载焦点
        expect(src).toMatch(/<div class="lv-home lv-tab" bind:this=\{homeEl\} tabindex="-1">/);
        // N 键分支必须校验 homeEl.contains(el) 且排除 .fn__none 后台页签与输入控件
        const nBranchIdx = src.indexOf('if (e.key !== "n" && e.key !== "N") return;');
        expect(nBranchIdx).toBeGreaterThan(-1);
        const branchTail = src.slice(nBranchIdx, nBranchIdx + 500);
        expect(branchTail).toContain("!homeEl || !homeEl.contains(el)");
        expect(branchTail).toContain('homeEl.closest(".fn__none")');
        expect(branchTail).toContain('["INPUT", "TEXTAREA", "SELECT"]');
        expect(branchTail).toContain("el.isContentEditable");
    });

    it("[home-P1-5] 行内编辑触发 key not found 时向 healColumnMapping 传入 plugin（非 ref）并成功自愈重试", async () => {
        const originalDoc = (globalThis as any).document;
        const makeDomEl = (tag = "div") => {
            const el: any = {
                tagName: tag.toUpperCase(),
                className: "",
                type: "",
                value: "",
                checked: false,
                disabled: false,
                step: "",
                rows: 2,
                style: {},
                dataset: {},
                children: [] as any[],
                options: [] as any[],
                textContent: "",
                onclick: null as any,
                add(opt: any) { this.options.push(opt); },
                append(...nodes: any[]) { this.children.push(...nodes); },
                replaceChildren(...nodes: any[]) { this.children = [...nodes]; },
                setAttribute: vi.fn(),
                removeAttribute: vi.fn(),
                addEventListener: vi.fn(),
                focus: vi.fn(),
            };
            return el;
        };
        (globalThis as any).document = {
            createElement: vi.fn((tag: string) => makeDomEl(tag)),
        };
        (globalThis as any).Option = class {
            constructor(public text: string, public value: string) {}
        };
        const origHtmlInput = (globalThis as any).HTMLInputElement;
        (globalThis as any).HTMLInputElement = class {};
        const origRaf = (globalThis as any).requestAnimationFrame;
        (globalThis as any).requestAnimationFrame = (cb: any) => { cb(); return 1; };

        const setCellAttempts: Array<{ keyID: string; val: any }> = [];
        setTransport(async (url: string, body: any) => {
            if (url === "/api/av/setAttributeViewBlockAttr") {
                setCellAttempts.push({ keyID: body.keyID, val: body.value });
                if (body.keyID === "col-stale") {
                    return { code: -1, msg: "key not found", data: null };
                }
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        id: "av-certs",
                        view: {
                            columns: [
                                { id: "col-stale", name: "旧备注", type: "text" },
                                { id: "col-healed-note", name: "备注", type: "text" },
                            ],
                            rows: [{ id: "row-1", cells: [{ value: { keyID: "col-stale", type: "text", text: { content: "旧值" } } }] }],
                        },
                    },
                };
            }
            return { code: 0, msg: "", data: {} };
        });

        try {
            const ref = { avId: "av-certs", columns: { note: "col-stale" } };
            const plugin: any = {
                i18n: { "field.note": "备注" },
                settings: { dbRefs: { certs: ref } },
                schemaCatalog: { certs: { columns: [{ key: "note", type: "text" }] } },
                saveData: vi.fn().mockResolvedValue(undefined),
            };
            const line = makeDomEl("div");
            const labelEl = makeDomEl("span");
            const valueEl = makeDomEl("span");
            line.children = [labelEl, valueEl];

            const onSaveSuccess = vi.fn().mockResolvedValue(undefined);
            beginInlineEdit({
                col: { key: "note", type: "text" },
                keyID: "col-stale",
                line,
                valueEl,
                row: { itemID: "row-1", cells: { "col-stale": { type: "text", text: { content: "旧值" } } } },
                ref,
                active: "certs",
                plugin,
                t: (k) => k,
                rawFromValueFn: () => "旧值",
                showMessageFn: vi.fn(),
                onSaveSuccess,
            });

            const editor = line.children[1];
            const input = editor.children[0];
            const actions = editor.children[1];
            const saveBtn = actions.children[0];
            input.value = "新备注内容";
            await saveBtn.onclick();
            // 等待 async saveInline 完成
            await new Promise((r) => setTimeout(r, 40));

            expect(setCellAttempts.map((a) => a.keyID)).toEqual(["col-stale", "col-healed-note"]);
            expect(ref.columns.note).toBe("col-healed-note");
            expect(onSaveSuccess).toHaveBeenCalledTimes(1);
        } finally {
            if (originalDoc !== undefined) (globalThis as any).document = originalDoc;
            else delete (globalThis as any).document;
            if (origHtmlInput !== undefined) (globalThis as any).HTMLInputElement = origHtmlInput;
            else delete (globalThis as any).HTMLInputElement;
            if (origRaf !== undefined) (globalThis as any).requestAnimationFrame = origRaf;
            else delete (globalThis as any).requestAnimationFrame;
        }
    });

    it("[home-P1-6] adoptHistoryLedgers 正确按 module.<id> 解析模块名，不再错拼 field.module.<id>", async () => {
        setTransport(async (url: string, body: any) => {
            if (url === "/api/notebook/lsNotebooks") {
                return { code: 0, msg: "", data: { notebooks: [{ id: "nb-1", name: "🏠 小驴管家", closed: false }] } };
            }
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt ?? "");
                if (stmt.includes("Certificates & IDs")) {
                    return { code: 0, msg: "", data: [{ id: "20261124000000-doccert", hpath: "/台账 · Certificates & IDs", box: "nb-1" }] };
                }
                if (stmt.includes("av")) {
                    return { code: 0, msg: "", data: [{ id: "20261124000000-avcerts", root_id: "20261124000000-doccert", markdown: "" }] };
                }
                return { code: 0, msg: "", data: [] };
            }
            if (url === "/api/av/renderAttributeView") {
                return { code: 0, msg: "", data: { id: "20261124000000-avcerts", view: { columns: [{ id: "c1", name: "Name", type: "block" }], rows: [] } } };
            }
            return { code: 0, msg: "", data: {} };
        });

        const fakePlugin: any = {
            i18n: {
                "module.certs": "Certificates & IDs",
                "field.name": "Name",
            },
            i18nText(key: string) { return this.i18n[key] ?? key; },
            settings: {
                enabledModules: ["certs"],
                dbRefs: {},
            },
            schemaCatalog: {
                certs: {
                    columns: [{ key: "name", type: "text" }],
                    capture: ["name"],
                },
            },
        };

        const report = await LvHomePlugin.prototype.adoptHistoryLedgers.call(fakePlugin);
        expect(report.adoptedCount).toBe(1);
        expect(report.adoptedModules).toEqual(["Certificates & IDs"]);
        expect(report.adoptedModules[0]).not.toContain("module.");
        expect(report.adoptedModules[0]).not.toContain("field.");

        // 即使直接调用 discoverAndAdoptAllLedgers 并传入只识别 field.* 的旧式 resolver，也不得落回字面量 "module.certs"
        const legacyRes = await discoverAndAdoptAllLedgers(
            { enabledModules: ["certs"], dbRefs: {} } as any,
            fakePlugin.schemaCatalog,
            (k) => fakePlugin.i18n[`field.${k}`] ?? k,
        );
        expect(legacyRes.adoptedModules.every((m) => !m.startsWith("module."))).toBe(true);
    });

    it("[home-P1-7] 编译后 index.scss 与 design-system.scss 零 .b3-dialog:has([id^='lv-']) / [class*='lv-'] 泄露，不命中 7 个兄弟插件弹窗", () => {
        const compiledIndex = sass.compile(path.resolve(__dirname, "../../src/index.scss")).css;
        expect(compiledIndex).not.toMatch(/\.b3-dialog[^{]*\[id\^=["']?lv-["']?\]/);
        expect(compiledIndex).not.toMatch(/\.b3-dialog[^{]*\[class\*=["']?lv-["']?\]/);
        expect(compiledIndex).not.toMatch(/\.b3-dialog__container[^{]*\[id\^=["']?lv-["']?\]/);

        // 必须包含管家专属弹窗标识且彻底清零 :has()
        expect(compiledIndex).toContain(".lv-home-dialog");
        expect(compiledIndex).toContain(".lv-home-detail-dialog");
        expect(compiledIndex).toContain(".lv-home-panel-dialog");
        expect(compiledIndex).not.toContain(":has(");

        // 确保不会出现宽泛 :has([id^="lv-"]) 误伤闪卡/考试/人脉/常用/打卡/拾遗/雷切弹窗
        const siblingMarkers = [
            "lv-exam-tab",
            "lv-exam-dialog",
            "lv-cards-dialog-content",
            "lc-checkin-dialog",
            "lvct-mobile-dialog",
            "glean-dialog",
            "xlc-sheet",
            "sw-dialog",
        ];
        // 检查所有 .b3-dialog 选择器均不通过通配 lv- 属性选择器捕获兄弟插件
        const b3DialogRules = compiledIndex.match(/\.b3-dialog[^\{]*\{/g) ?? [];
        for (const selector of b3DialogRules) {
            expect(selector).not.toMatch(/\[id\^=["']?lv-["']?\]/);
            expect(selector).not.toMatch(/\[class\*=["']?lv-["']?\]/);
            for (const sib of siblingMarkers) {
                expect(selector).not.toContain(`:has(.${sib})`);
            }
        }
    });
});
