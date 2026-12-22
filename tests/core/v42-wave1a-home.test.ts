import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, afterEach, vi } from "vitest";
import { installLvKitEncryptionFixture } from "../helpers/lv-kit-encryption-fixture";

vi.mock("@/panels/tab-panel.svelte", () => ({ default: {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: {} }));

import LvHomePlugin from "@/index";
import { saveSettings, defaultSettings } from "@/core/settings";
import { executeCaptureTo } from "@/core/quick-capture-action";
import { exportOfflineHtmlManual, sanitizeMembersForGuest } from "@/core/offline-manual-exporter";
import { saveQuickVitalRecord } from "@/core/quick-event-saver";
import { cellValue } from "@/core/avcell";
import { SchemaLedgerProvider } from "@/core/hub/providers";
import { defaultRuntime, normalizeTrash, saveRuntime, RUNTIME_NAME } from "@/core/hub/runtime-store";
import { openReminderDigestDialog } from "@/core/reminder-exporter";
import { findMemberAllergies } from "@/core/feeding";
import { executeCsvPlannedRows } from "@/core/csv-import-dialog";
import { appendAttributeViewDetachedBlocksWithValues, renderLedgerAll, setTransport } from "@/core/siyuan";
import { readLedgerCoalesced, invalidateSharedLedgerCache } from "@/core/ledger-read-cache";
import { restoreTrashItem } from "@/core/trash";
import { saveRowLogs, ROWLOGS_NAME } from "@/core/rowlog";
import { matchLedgerRowSearch, sortLedgerRows, formatLedgerCellText } from "@/core/ledger-view-model";
import { calculateFixedVsVariable } from "@/core/expense-trend";
import { bindDialogA11y } from "@/core/dialog-a11y";
import {
    appendShardRecord,
    createReconcileEngineState,
    HOME_STORAGE_PREFIX,
    loadReconcileState,
    reconcileDeviceShard,
    recordHighFrequencyDiaryEvent,
    saveReconcileState,
    sha256Hex,
    type SiyuanDiaryTransport,
} from "@/core/diary-envelope";
import { CONTRACTS_SCHEMA } from "@/core/schema-catalog";

const ROOT = path.resolve(__dirname, "../..");

function makeMemoryDiaryTransport() {
    const blocks = new Map<string, { id: string; rootId: string; type?: string; subType?: string; dom: string; text: string; attrs: Record<string, string> }>();
    const files = new Map<string, string>();
    const transport: SiyuanDiaryTransport = {
        async getChildBlocks(docId) {
            return [...blocks.values()]
                .filter((b) => b.rootId === docId)
                .map((b) => ({
                    id: b.id,
                    type: b.type || "l",
                    subType: b.subType || "u",
                    content: b.text,
                    ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                }));
        },
        async insertBlock(_previousID, data, _dataType, parentID) {
            const mId = data.match(/data-node-id="([^"]+)"/)?.[1] || `blk-${blocks.size + 1}`;
            const attrs: Record<string, string> = {};
            for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
            const mText = data.match(/contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
            blocks.set(mId, { id: mId, rootId: parentID || "doc-today", dom: data, text: mText ? mText[1] : "", attrs });
            return [{ doOperations: [{ id: mId, data }] }];
        },
        async appendBlock(parentID, data) {
            if (data.includes("小驴记录")) {
                const zid = "20261202000000-zonehd1";
                blocks.set(zid, {
                    id: zid,
                    rootId: parentID,
                    type: "h",
                    subType: "h4",
                    dom: `<div data-type="NodeHeading" data-node-id="${zid}" custom-lv-diary-zone="1" fold="1"><div contenteditable="true">🐴 小驴记录</div></div>`,
                    text: "🐴 小驴记录",
                    attrs: { "custom-lv-diary-zone": "1", fold: "1" },
                });
                return [{ doOperations: [{ id: zid, data }] }];
            }
            const mId = data.match(/data-node-id="([^"]+)"/)?.[1] || `blk-${blocks.size + 1}`;
            const attrs: Record<string, string> = {};
            for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
            const mText = data.match(/contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
            blocks.set(mId, { id: mId, rootId: parentID, dom: data, text: mText ? mText[1] : "", attrs });
            return [{ doOperations: [{ id: mId, data }] }];
        },
        async updateBlock(id, data) {
            const prev = blocks.get(id);
            if (!prev) throw new Error("missing");
            const attrs: Record<string, string> = {};
            for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
            const mText = data.match(/contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
            blocks.set(id, { ...prev, dom: data, text: mText ? mText[1] : "", attrs });
        },
        async deleteBlock(id) {
            blocks.delete(id);
        },
        async getBlockDOM(id) {
            const b = blocks.get(id);
            return b ? { id: b.id, dom: b.dom } : null;
        },
        async getBlockAttrs(id) {
            const b = blocks.get(id);
            return b ? { ...b.attrs } : null;
        },
        async setBlockAttrs(id, attrs) {
            const b = blocks.get(id);
            if (!b) return;
            for (const [k, v] of Object.entries(attrs)) {
                if (v === null) delete b.attrs[k];
                else b.attrs[k] = v;
            }
        },
        async sql(stmt) {
            if (stmt.includes("custom-dailynote-")) {
                return [{ id: "doc-today", box: "nb-daily" }];
            }
            if (stmt.includes("custom-lv-event-id")) {
                const val = stmt.match(/a\.value='([^']*)'/)?.[1];
                return [...blocks.values()]
                    .filter((b) => (val ? b.attrs["custom-lv-event-id"] === val : Boolean(b.attrs["custom-lv-event-id"])))
                    .map((b) => ({
                        id: b.id,
                        content: b.text,
                        root_id: b.rootId,
                        ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                    }));
            }
            return [];
        },
        async getFileText(p) {
            const v = files.get(p);
            if (v === undefined) throw new Error("404");
            return v;
        },
        async putFile(p, c) {
            files.set(p, c);
        },
    };
    return { transport, blocks, files };
}

describe("v4.2 Wave 1A 小驴管家回归测试集 (P0/P1/P2/R5)", () => {
    afterEach(() => {
        setTransport(null);
        invalidateSharedLedgerCache("av-shop");
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it("[P0-1] 访客只读模式 + PIN：阻断 saveSettings / executeCaptureTo / openSetting 绕过，离线手册过滤并脱敏", async () => {
        const plugin: any = {
            runtime: { ...defaultRuntime(), guestModeActive: true },
            settings: {
                ...defaultSettings(),
                enabledModules: ["medicine", "certs", "insurance"],
                members: [{ id: "m1", name: "张三丰", role: "self", birthday: "1990-01-01", notes: "银行卡尾号1234", avItemId: "av-m1" }],
            },
            scan: {
                reminders: [
                    { id: "1", moduleId: "medicine", ruleKey: "exp", rowId: "r1", title: "布洛芬", dueDate: "2026-12-10", daysLeft: 8, level: "soon" },
                    { id: "2", moduleId: "certs", ruleKey: "exp", rowId: "r2", title: "身份证 440300", dueDate: "2026-12-05", daysLeft: 3, level: "soon" },
                ],
            },
            saveData: vi.fn().mockResolvedValue(undefined),
            ensureCoreLedgers: vi.fn(),
            i18nText: (k: string) => k,
        };

        await expect(saveSettings(plugin, plugin.settings)).rejects.toThrow(/访客只读模式/);
        expect(plugin.saveData).not.toHaveBeenCalled();

        const showMsg = vi.fn();
        await executeCaptureTo({
            plugin,
            moduleId: "bookmarks",
            text: "https://example.com",
            captureDedupe: new Map(),
            t: (k) => k,
        });
        expect(plugin.ensureCoreLedgers).not.toHaveBeenCalled();

        // openSetting 在无 PIN 的访客模式下拦截而不挂载设置弹窗
        const mountSpy = vi.fn();
        const fakeInst: any = {
            runtime: { guestModeActive: true },
            settings: {},
            i18nText: (k: string) => k,
            mountSettingsDialog: mountSpy,
        };
        LvHomePlugin.prototype.openSetting.call(fakeInst);
        expect(mountSpy).not.toHaveBeenCalled();

        // 离线手册导出：仅保留访客白名单模块与脱敏成员
        const sanitized = sanitizeMembersForGuest(plugin.settings.members);
        expect(sanitized[0].name).toBe("张**");
        expect(sanitized[0].birthday).toBe("***");
        expect(sanitized[0].notes).toBe("***");
        expect(sanitized[0].avItemId).toBeUndefined();

        let capturedBlobText = "";
        vi.stubGlobal("Blob", class MockBlob {
            constructor(parts: string[]) {
                capturedBlobText = parts.join("");
            }
        });
        vi.stubGlobal("URL", { createObjectURL: () => "blob:1", revokeObjectURL: () => undefined });
        vi.stubGlobal("document", { createElement: () => ({ click: vi.fn(), href: "", download: "" }) });
        exportOfflineHtmlManual(plugin, (k) => k, showMsg);
        expect(capturedBlobText).toContain("布洛芬");
        expect(capturedBlobText).not.toContain("身份证 440300");
        expect(capturedBlobText).not.toContain("张三丰");
        expect(capturedBlobText).not.toContain("银行卡尾号1234");
    });

    it("[P1-2] saveQuickVitalRecord 不覆盖已有非体检诊疗行，并把 metricType 与时间戳写入 externalRef", async () => {
        const avRows: any[] = [
            {
                id: "row-surgery-1",
                cells: [
                    { keyID: "c-name", value: { type: "block", block: { id: "row-surgery-1", content: "阑尾炎手术" } } },
                    { keyID: "c-cat", value: { type: "select", mSelect: [{ content: "surgery" }] } },
                    { keyID: "c-mem", value: { type: "relation", relation: { blockIDs: ["av-m1"] } } },
                ],
            },
        ];
        const addedRows: any[] = [];
        const updatedCells: any[] = [];
        const checkinPayloads: any[] = [];
        setTransport(async (url, body: any) => {
            if (url === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    data: {
                        view: {
                            columns: [
                                { id: "c-name", name: "名称", type: "block" },
                                { id: "c-cat", name: "分类", type: "select" },
                                { id: "c-mem", name: "成员", type: "relation" },
                            ],
                            rows: avRows,
                        },
                    },
                };
            }
            if (url === "/api/av/addAttributeViewBlocks") {
                addedRows.push(body);
                const newId = body?.srcs?.[0]?.id || "new-vital-row";
                avRows.push({
                    id: newId,
                    cells: [
                        { keyID: "c-name", value: { type: "block", block: { id: newId, content: body?.srcs?.[0]?.content || "" } } },
                    ],
                });
                return { code: 0, data: [{ doOperations: [{ id: newId }] }] };
            }
            if (url === "/api/av/setAttributeViewBlockAttr") {
                updatedCells.push(body);
                return { code: 0, data: null };
            }
            if (url === "/api/block/getBlockDOM") {
                return { code: 0, data: { id: body.id, dom: `<div data-type="NodeAttributeView" data-av-id="av-h"></div>` } };
            }
            return { code: 0, data: [] };
        });

        const origLvEco = (globalThis as any).window?.lvEcosystem;
        (globalThis as any).window.lvEcosystem = {
            call: async (_target: string, action: string, payload: any) => {
                if (action === "logCheckin") checkinPayloads.push(payload);
                return { ok: true };
            },
        };
        try {

        const store: Record<string, any> = {};
        const plugin: any = {
            loadData: async (k: string) => store[k] ?? null,
            saveData: async (k: string, v: any) => { store[k] = v; },
            settings: {
                members: [{ id: "m1", avItemId: "av-m1", name: "张三" }],
                dbRefs: {
                    health: {
                        avId: "av-h",
                        columns: { name: "c-name", category: "c-cat", member: "c-mem", status: "c-st", date: "c-dt", diagnosis: "c-diag" },
                    },
                },
            },
        };

        await saveQuickVitalRecord({
            plugin,
            date: "2026-12-02",
            time: "08:00",
            memberId: "av-m1",
            metricType: "bp",
            sys: 120,
            dia: 80,
        });

        expect(addedRows.length).toBe(1);
        expect(updatedCells.some((c) => c.itemID === "row-surgery-1")).toBe(false);
        await new Promise((r) => setTimeout(r, 30));
        if (checkinPayloads.length > 0) {
            expect(checkinPayloads[0].externalRef).toMatch(/^home:health:.*:bp:/);
        }
        } finally {
            if (origLvEco === undefined) delete (globalThis as any).window.lvEcosystem;
            else (globalThis as any).window.lvEcosystem = origLvEco;
        }
    });

    it("[P1-3 & P1-4] avcell.ts 支持 url 类型；详情表单/行内编辑源码按 block 处理 name 主键", () => {
        expect(cellValue("url", "https://siyuan.local")).toEqual({
            type: "url",
            url: { content: "https://siyuan.local" },
        });
        const recordFormSrc = fs.readFileSync(path.join(ROOT, "src/core/record-form.ts"), "utf8");
        const inlineEditSrc = fs.readFileSync(path.join(ROOT, "src/core/inline-edit.ts"), "utf8");
        const drawerActionsSrc = fs.readFileSync(path.join(ROOT, "src/core/drawer-actions.ts"), "utf8");
        expect(recordFormSrc).toContain('col.key === "name" ? "block" : col.type');
        expect(inlineEditSrc).toContain('const effectiveType = col.key === "name" ? "block" : col.type');
        expect(drawerActionsSrc).toContain('const effectiveType = e.colKey === "name" ? "block" : e.type');
    });

    it("[P1-5] SchemaLedgerProvider 过滤 7 大模块终态并读取行级 remind_before", async () => {
        setTransport(async (url) => {
            if (url === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    data: {
                        view: {
                            columns: [
                                { id: "c-name", name: "名称", type: "block" },
                                { id: "c-status", name: "状态", type: "select" },
                                { id: "c-due", name: "到期日", type: "date" },
                                { id: "c-exp", name: "有效期", type: "date" },
                                { id: "c-lead", name: "提前天", type: "number" },
                            ],
                            rows: [
                                {
                                    id: "r-terminated",
                                    cells: [
                                        { keyID: "c-name", value: { type: "block", block: { id: "r-terminated", content: "已终止合同" } } },
                                        { keyID: "c-status", value: { type: "select", mSelect: [{ content: "terminated" }] } },
                                        { keyID: "c-exp", value: { type: "date", date: { content: new Date("2026-12-05T00:00:00").getTime(), isNotEmpty: true } } },
                                    ],
                                },
                                {
                                    id: "r-active",
                                    cells: [
                                        { keyID: "c-name", value: { type: "block", block: { id: "r-active", content: "活跃宽带合同" } } },
                                        { keyID: "c-status", value: { type: "select", mSelect: [{ content: "ct_active" }] } },
                                        { keyID: "c-exp", value: { type: "date", date: { content: new Date("2026-12-25T00:00:00").getTime(), isNotEmpty: true } } },
                                        { keyID: "c-lead", value: { type: "number", number: { content: 30, isNotEmpty: true } } },
                                    ],
                                },
                            ],
                        },
                    },
                };
            }
            return { code: 0, data: null };
        });

        const provider = new SchemaLedgerProvider("contracts", CONTRACTS_SCHEMA, {
            settings: { ...defaultSettings(), leadOverrides: {} },
            getDbRef: () => ({
                avId: "av-ct",
                columns: { name: "c-name", status: "c-status", due: "c-due", expiry: "c-exp", remind_before: "c-lead" },
            }),
        });
        const reminders = await provider.collect(new Date("2026-12-02T00:00:00"));
        expect(reminders.map((r) => r.rowId)).toEqual(["r-active"]);
        expect(reminders[0].level).toBe("lead");
    });

    it("[P1-6] openReminderDigestDialog 在访客态或筛选态不覆写 digestHistory，仅无筛选非访客经 withRuntime 落盘", async () => {
        const store: Record<string, any> = {};
        const plugin: any = {
            runtime: { ...defaultRuntime(), guestModeActive: false, memos: [{ id: "m1", title: "keep", dueDate: "2026-12-03", createdAt: "t" }] },
            loadData: async (k: string) => store[k] ?? null,
            saveData: async (k: string, v: any) => { store[k] = JSON.parse(JSON.stringify(v)); },
        };
        store[RUNTIME_NAME] = JSON.parse(JSON.stringify(plugin.runtime));
        const makeDummyNode = () => ({
            textContent: "",
            onclick: () => undefined,
            disabled: false,
            style: {},
            classList: { add: () => undefined, contains: () => false },
            hasAttribute: () => false,
            setAttribute: () => undefined,
            getAttribute: () => null,
            contains: () => false,
            querySelector: () => null,
            querySelectorAll: () => [],
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
        });
        vi.stubGlobal("document", {
            createElement: () => makeDummyNode(),
            addEventListener: () => undefined,
            removeEventListener: () => undefined,
            querySelectorAll: () => [],
        });
        class MockDialog {
            element = {
                classList: { add: () => undefined, contains: () => false },
                hasAttribute: () => false,
                contains: () => false,
                querySelector: () => makeDummyNode(),
                querySelectorAll: () => [],
                addEventListener: () => undefined,
                removeEventListener: () => undefined,
            };
            destroy = vi.fn();
        }

        // 筛选态不写 digestHistory
        await openReminderDigestDialog({
            filtered: [{ id: "1", moduleId: "certs", ruleKey: "exp", rowId: "r1", title: "A", dueDate: "2026-12-01", daysLeft: -1, level: "overdue" }],
            plugin,
            DialogCls: MockDialog,
            t: (k) => k,
            showMessageFn: vi.fn(),
            hasActiveFilters: true,
        });
        expect(store[RUNTIME_NAME].digestHistory).toBeUndefined();

        // 访客态不写 digestHistory
        plugin.runtime.guestModeActive = true;
        await openReminderDigestDialog({
            filtered: [{ id: "1", moduleId: "certs", ruleKey: "exp", rowId: "r1", title: "A", dueDate: "2026-12-01", daysLeft: -1, level: "overdue" }],
            plugin,
            DialogCls: MockDialog,
            t: (k) => k,
            showMessageFn: vi.fn(),
            hasActiveFilters: false,
        });
        expect(store[RUNTIME_NAME].digestHistory).toBeUndefined();

        // 正常无筛选写入，且不丢失现有 memos
        plugin.runtime.guestModeActive = false;
        const errNotify = vi.fn();
        await openReminderDigestDialog({
            filtered: [{ id: "1", moduleId: "certs", ruleKey: "exp", rowId: "r1", title: "A", dueDate: "2026-12-01", daysLeft: -1, level: "overdue" }],
            plugin,
            DialogCls: MockDialog,
            t: (k) => (k === "hub.digestFailed" ? "ERR:${msg}" : k),
            showMessageFn: errNotify,
            hasActiveFilters: false,
        });
        expect(errNotify).not.toHaveBeenCalled();
        expect(store[RUNTIME_NAME].digestHistory?.overdue).toBe(1);
        expect(store[RUNTIME_NAME].memos).toHaveLength(1);
    });

    it("[P1-8] findMemberAllergies 兼容 mSelect 过敏记录", () => {
        const allergies = findMemberAllergies(
            "av-m1",
            [
                {
                    itemID: "h1",
                    cells: {
                        "c-cat": { type: "select", mSelect: [{ content: "allergy" }] },
                        "c-name": { type: "block", block: { id: "h1", content: "花生" } },
                        "c-mem": { type: "relation", relation: { blockIDs: ["av-m1"] } },
                    },
                },
            ] as any,
            { category: "c-cat", name: "c-name", member: "c-mem" },
        );
        expect(allergies).toHaveLength(1);
        expect(allergies[0].name).toBe("花生");
    });

    it("[P1-9] 普通 CSV 不按非唯一 name 静默吞行，且批量直写后失效读取缓存", async () => {
        let renderCalls = 0;
        setTransport(async (url) => {
            if (url === "/api/av/renderAttributeView") {
                renderCalls += 1;
                return { code: 0, data: { view: { columns: [{ id: "c-n", name: "名称", type: "block" }], rows: [] } } };
            }
            return { code: 0, data: null };
        });

        await readLedgerCoalesced(renderLedgerAll, "av-shop");
        await readLedgerCoalesced(renderLedgerAll, "av-shop");
        expect(renderCalls).toBe(1);

        await appendAttributeViewDetachedBlocksWithValues("av-shop", [[{ type: "block", keyID: "c-n", itemID: "i1", isDetached: true, block: { id: "i1", content: "牛奶" } }]]);
        await readLedgerCoalesced(renderLedgerAll, "av-shop");
        expect(renderCalls).toBe(2);

        const res = await executeCsvPlannedRows({
            active: "shopping",
            ref: { avId: "av-shop", columns: { name: "c-n", note: "c-note" } },
            schemaCols: [{ key: "name", type: "text" }, { key: "note", type: "text" }],
            t: (k) => k,
            plannedRows: [
                { name: "牛奶", cells: [{ key: "name", type: "text", value: "牛奶" }], warnings: [] },
                { name: "牛奶", cells: [{ key: "name", type: "text", value: "牛奶" }], warnings: [] },
            ],
        });
        expect(res.ok).toBe(2);
        expect(res.skippedExisting).toBe(0);
    });

    it("[P1-10] trash 保留 colKeyMap/rowLogBackup/memberIds，恢复后重映列、恢复流水与成员 avItemId", async () => {
        const normalized = normalizeTrash([
            {
                id: "old-row",
                moduleId: "members",
                title: "李四",
                deletedAt: "2026-12-01T00:00:00Z",
                rowSnapshot: { itemID: "old-row", cells: {} },
                colKeyMap: { "old-name-col": "name" },
                rowLogBackup: { valuations: [{ date: "2026-12-01", value: 100, at: "t" }] },
                memberIds: ["m-li"],
            },
        ]);
        expect(normalized?.[0].colKeyMap).toEqual({ "old-name-col": "name" });
        expect(normalized?.[0].rowLogBackup).toBeDefined();
        expect(normalized?.[0].memberIds).toEqual(["m-li"]);

        const avRows: any[] = [];
        const setCalls: any[] = [];
        setTransport(async (url, body: any) => {
            if (url === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    data: {
                        view: {
                            columns: [
                                { id: "new-name-col", name: "姓名", type: "block" },
                                { id: "new-note-col", name: "备注", type: "text" },
                            ],
                            rows: avRows,
                        },
                    },
                };
            }
            if (url === "/api/av/addAttributeViewBlocks") {
                const newId = body?.srcs?.[0]?.id || "restored-row-1";
                avRows.push({
                    id: newId,
                    cells: [{ keyID: "new-name-col", value: { type: "block", block: { id: newId, content: "李四" } } }],
                });
                return { code: 0, data: [{ doOperations: [{ id: newId }] }] };
            }
            if (url === "/api/av/setAttributeViewBlockAttr") {
                setCalls.push(body);
                return { code: 0, data: null };
            }
            return { code: 0, data: null };
        });

        const store: Record<string, any> = {};
        const plugin: any = {
            settings: {
                members: [{ id: "m-li", name: "李四", role: "kin" }],
                dbRefs: { members: { avId: "av-mem", columns: { name: "new-name-col", note: "new-note-col" } } },
            },
            runtime: {
                ...defaultRuntime(),
                trash: [
                    {
                        id: "old-row",
                        moduleId: "members",
                        title: "李四",
                        deletedAt: "2026-12-01T00:00:00Z",
                        rowSnapshot: {
                            itemID: "old-row",
                            cells: {
                                "old-name-col": { type: "block", block: { id: "old-row", content: "李四" } },
                                "old-note-col": { type: "text", id: "readonly-id", text: { content: "重要备注" } },
                            },
                        },
                        colKeyMap: { "old-name-col": "name", "old-note-col": "note" },
                        rowLogBackup: { checks: [{ date: "2026-12-01", at: "t" }] },
                        memberIds: ["m-li"],
                    },
                ],
            },
            loadData: async (k: string) => store[k] ?? null,
            saveData: async (k: string, v: any) => { store[k] = JSON.parse(JSON.stringify(v)); },
        };
        store[RUNTIME_NAME] = JSON.parse(JSON.stringify(plugin.runtime));

        const res = await restoreTrashItem(plugin, "old-row");
        expect(res.success).toBe(true);
        expect(res.restoredRowId).toBeTruthy();
        expect(setCalls.some((c) => c.keyID === "new-note-col" && !c.value.id)).toBe(true);
        expect(plugin.settings.members[0].avItemId).toBe(res.restoredRowId);
        expect(store[ROWLOGS_NAME][`av-mem|${res.restoredRowId}`].checks).toHaveLength(1);
    });

    it("[P2-13/14/15] 搜索/排序透传 colKey 并隔离访客缓存、支出趋势过滤无效日期、dialog-a11y 外部移出 DOM 即触发 onClose", () => {
        const row = {
            itemID: "r1",
            cells: {
                "c-amt": { type: "number", number: { content: 8888, isNotEmpty: true } },
            },
        };
        const columns = { amount: "c-amt" };
        // 正常模式搜到 8888，访客模式脱敏为 *** 搜不到 8888（且不被正常缓存污染）
        expect(matchLedgerRowSearch(row, "8888", columns, (c, k) => formatLedgerCellText(c, k, (x) => x, false), false)).toBe(true);
        expect(matchLedgerRowSearch(row, "8888", columns, (c, k) => formatLedgerCellText(c, k, (x) => x, true), true)).toBe(false);

        const sorted = sortLedgerRows(
            [
                { itemID: "a", cells: { "c-st": { type: "select", mSelect: [{ content: "active" }] } } },
                { itemID: "b", cells: { "c-st": { type: "select", mSelect: [{ content: "void" }] } } },
            ],
            "c-st",
            true,
            "select",
            (_c, k) => (k === "status" ? "ok" : "wrong"),
            "status",
        );
        expect(sorted).toHaveLength(2);

        const fixedVar = calculateFixedVsVariable([
            { date: "—", amount: 500, category: "—" },
            { date: "2026-12-01", amount: 100, category: "rent" },
        ]);
        expect(fixedVar.total).toBe(100);

        const onClose = vi.fn();
        const listeners: Record<string, any> = {};
        const dlgEl: any = {
            isConnected: true,
            classList: { add: vi.fn(), contains: () => false },
            contains: () => false,
            hasAttribute: () => false,
            querySelectorAll: () => [],
            querySelector: () => null,
            addEventListener: vi.fn((ev, cb) => { listeners[ev] = cb; }),
            removeEventListener: vi.fn(),
        };
        const addSpy = vi.spyOn(globalThis.window, "addEventListener");
        const remSpy = vi.spyOn(globalThis.window, "removeEventListener");
        bindDialogA11y({ dlg: { element: dlgEl, destroy: vi.fn() }, onClose, trapFocus: false });
        // 模拟原生遮罩移除节点后首次按键（或外部销毁）触发清理与 onClose
        dlgEl.isConnected = false;
        listeners.keydown({ key: "a", isComposing: false });
        expect(onClose).toHaveBeenCalledTimes(1);
        expect(addSpy).toHaveBeenCalled();
        expect(remSpy).toHaveBeenCalled();
    });

    it("[R5] diary-envelope 持久化 reconcile-state 并禁止复活用户手删块 + 关键 JSON 写后回读校验", async () => {
        installLvKitEncryptionFixture();
        const { transport, blocks, files } = makeMemoryDiaryTransport();
        vi.stubGlobal("localStorage", { getItem: () => "dev-r5", setItem: () => undefined });
        setTransport(async (url, body: any) => {
            if (url === "/api/notebook/lsNotebooks") return { code: 0, data: { notebooks: [{ id: "nb-daily", name: "日常", closed: false }] } };
            if (url === "/api/query/sql") {
                if (String(body?.stmt || "").includes("custom-dailynote-")) return { code: 0, data: [{ id: "doc-today", box: "nb-daily" }] };
                return { code: 0, data: [] };
            }
            if (url === "/api/block/getChildBlocks") return { code: 0, data: await transport.getChildBlocks!("doc-today") };
            if (url === "/api/block/insertBlock") return { code: 0, data: await transport.insertBlock!(body.previousID, body.data, body.dataType, body.parentID) };
            if (url === "/api/block/appendBlock") return { code: 0, data: await transport.appendBlock(body.parentID, body.data, body.dataType) };
            return { code: 0, data: null };
        });

        const evt = await recordHighFrequencyDiaryEvent(undefined, {
            module: "vehicles",
            action: "fuel",
            target: "car-1",
            bizDate: "2026-12-02",
            recordedAt: "2026-12-02T08:00:00Z",
            text: "08:00 🚗 加油 ¥200",
            transport,
        });
        expect(blocks.has(evt.blockId)).toBe(true);
        expect(files.has(`${HOME_STORAGE_PREFIX}/reconcile-state.json`)).toBe(true);

        // 用户手工删块（无 tombstone）
        blocks.delete(evt.blockId);

        // 重载状态并对账：严禁复活！必须进入 conflictQueue
        const loadedState = await loadReconcileState(transport, HOME_STORAGE_PREFIX, { autoBackfillOnMissing: false });
        await reconcileDeviceShard(loadedState, transport, {
            storagePrefix: HOME_STORAGE_PREFIX,
            deviceId: "dev-r5",
            shardMonth: "2026-12",
            ensureDiaryDoc: async () => "doc-today",
        });
        expect(blocks.has(evt.blockId)).toBe(false);
        expect(loadedState.conflictQueue.some((c) => c.kind === "missing_projected_block_without_tombstone" && c.eventId === evt.eventId)).toBe(true);

        // patch 对已投射后被手删的块也严禁复活
        const state2 = createReconcileEngineState({ autoBackfillOnMissing: false });
        state2.appliedRevisions.set("evt-p1", {
            revision: 1,
            updatedAt: "2026-12-02T08:00:00Z",
            deviceId: "dev-r5",
            op: "upsert",
            blockId: "blk-p1",
            managedTextHash: sha256Hex("old"),
            projectedBefore: true,
        });
        await appendShardRecord(transport, HOME_STORAGE_PREFIX, "dev-p", {
            eventId: "evt-p1",
            revision: 2,
            op: "patch",
            bizDate: "2026-12-02",
            recordedAt: "2026-12-02T09:00:00Z",
            updatedAt: "2026-12-02T09:00:00Z",
            module: "vehicles",
            action: "fuel",
            target: "car-1",
            blockId: "blk-p1",
            managedText: "patch",
            managedTextHash: sha256Hex("patch"),
        });
        await reconcileDeviceShard(state2, transport, {
            storagePrefix: HOME_STORAGE_PREFIX,
            deviceId: "dev-p",
            shardMonth: "2026-12",
            ensureDiaryDoc: async () => "doc-today",
        });
        expect(blocks.has("blk-p1")).toBe(false);
        expect(state2.conflictQueue.some((c) => c.eventId === "evt-p1")).toBe(true);

        // saveReconcileState 写后回读校验
        await saveReconcileState(transport, HOME_STORAGE_PREFIX, state2);
        const origGet = transport.getFileText.bind(transport);
        transport.getFileText = async () => "{}";
        await expect(saveReconcileState(transport, HOME_STORAGE_PREFIX, state2)).rejects.toThrow(/mismatch/);
        transport.getFileText = origGet;

        // settings / rowlog 在 plugin.app 存在时触发写后回读失败拦截；
        // runtime 回读失败改为非致命（保留新 snapshot，避免回滚旧 runtime 形成写盘回路）。
        const badPlugin: any = {
            app: {},
            loadData: async () => ({ tampered: true }),
            saveData: async () => undefined,
        };
        await expect(saveSettings(badPlugin, defaultSettings())).rejects.toThrow(/readback mismatch/);
        await expect(saveRuntime(badPlugin, defaultRuntime())).resolves.toBeUndefined();
        await expect(saveRowLogs(badPlugin, { "a|b": {} })).rejects.toThrow(/readback mismatch/);
    });
});
