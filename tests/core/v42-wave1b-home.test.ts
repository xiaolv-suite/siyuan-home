import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { installLvKitEncryptionFixture } from "../helpers/lv-kit-encryption-fixture";
import {
    appendShardRecord,
    clearPendingShardQueues,
    compactOwnDeviceShard,
    createReconcileEngineState,
    DiaryShardWriteError,
    drainPendingShardOutbox,
    enqueueShardRecord,
    flushAllShardQueues,
    getOrCreateDeviceId,
    getPendingShardQueueCount,
    getPendingShardRetryCount,
    HOME_STORAGE_PREFIX,
    loadReconcileState,
    readPendingShardOutboxEntries,
    reconcileDeviceShard,
    recordHighFrequencyDiaryEvent,
    scanAndReplayShardConflictCopies,
    setShardOutboxAdapter,
    sha256Hex,
    snapshotPendingShardQueuesToOutboxSync,
    type SiyuanDiaryTransport,
} from "@/core/diary-envelope";
import {
    collectHouseholdFinanceReport,
    normalizeShoppingBudgetCategory,
} from "@/core/household-finance";
import { evaluateBudgetUsage } from "@/core/budget-limit";
import { computeOverviewFinancialSummary } from "@/core/overview-view-model";
import {
    hasCertExclusiveDraft,
    prepareCategoryChange,
} from "@/core/ledger-record-view-model";
import {
    renderShoppingToAssetButton,
    renderStockInButton,
} from "@/core/drawer-conversions";
import { renderParentingFeedingSection } from "@/core/drawer-domain-sections";
import { openLedgerDetailDrawer } from "@/core/ledger-detail-drawer";
import { selectCellValue } from "@/core/avcell";
import { setTransport } from "@/core/siyuan";

function makeMemoryShardTransport() {
    const files = new Map<string, string>();
    const blocks = new Map<string, { id: string; rootId: string; dom: string; text: string; attrs: Record<string, string> }>();
    const removedFiles: string[] = [];
    let putCount = 0;

    const transport: SiyuanDiaryTransport = {
        appendBlock: async (parentID, data) => {
            const idMatch = data.match(/data-node-id="([^"]+)"[^>]*data-type="(?:NodeParagraph|NodeListItem)"/i) || data.match(/data-node-id="([^"]+)"/i);
            const id = idMatch?.[1] || `blk-${blocks.size + 1}`;
            const attrs: Record<string, string> = {};
            for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
            const txtMatch = data.match(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
            blocks.set(id, { id, rootId: parentID, dom: data, text: txtMatch?.[1] || "", attrs });
            return [{ doOperations: [{ id, data }] }];
        },
        updateBlock: async (id, data) => {
            const cur = blocks.get(id);
            if (!cur) return;
            const attrs: Record<string, string> = {};
            for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
            const txtMatch = data.match(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
            blocks.set(id, { ...cur, dom: data, text: txtMatch?.[1] || "", attrs: { ...cur.attrs, ...attrs } });
        },
        deleteBlock: async (id) => { blocks.delete(id); },
        getBlockDOM: async (id) => {
            const b = blocks.get(id);
            return b ? { id: b.id, dom: b.dom } : null;
        },
        getBlockAttrs: async (id) => blocks.get(id)?.attrs ?? {},
        setBlockAttrs: async (id, attrs) => {
            const b = blocks.get(id);
            if (!b) return;
            for (const [k, v] of Object.entries(attrs)) {
                if (v === null) delete b.attrs[k];
                else b.attrs[k] = v;
            }
        },
        sql: async (stmt) => {
            const m = stmt.match(/a\.value='([^']+)'/);
            if (!m) return [];
            const val = m[1];
            const out: any[] = [];
            for (const b of blocks.values()) {
                if (b.attrs["custom-lv-event-id"] === val) {
                    const ial = Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ");
                    out.push({ id: b.id, content: b.text, root_id: b.rootId, ial });
                }
            }
            return out;
        },
        getFileText: async (filePath) => {
            if (!files.has(filePath)) throw new Error("404");
            return files.get(filePath)!;
        },
        putFile: async (filePath, contentString) => {
            putCount++;
            files.set(filePath, contentString);
        },
        readDir: async (dirPath) => {
            const prefix = `${dirPath.replace(/\/+$/, "")}/`;
            const entries: Array<{ name: string; isDir?: boolean }> = [];
            for (const key of files.keys()) {
                if (key.startsWith(prefix)) {
                    const rest = key.slice(prefix.length);
                    if (!rest.includes("/")) entries.push({ name: rest, isDir: false });
                }
            }
            return entries;
        },
        removeFile: async (filePath) => {
            removedFiles.push(filePath);
            files.delete(filePath);
        },
    };

    return {
        transport,
        files,
        blocks,
        removedFiles,
        getPutCount: () => putCount,
    };
}

describe("Wave 1B · 小驴管家写月分片升级与高 ROI 体验", () => {
    beforeEach(() => {
        clearPendingShardQueues();
        setShardOutboxAdapter(null);
        setTransport(null);
        try {
            if (typeof localStorage !== "undefined") localStorage.clear();
        } catch { /* ignore */ }
    });

    it("1. 写月分片：2s/10条合并防抖 + 高危/卸载即时 flush", async () => {
        vi.useFakeTimers();
        try {
            const { transport, files, getPutCount } = makeMemoryShardTransport();
            const shardPath = `${HOME_STORAGE_PREFIX}/events/dev-buf-2026-12.json`;

            // 1) 连续入队 3 条普通事件：未达 10 条且未满 2s，不应落盘
            const p1 = enqueueShardRecord(transport, HOME_STORAGE_PREFIX, "dev-buf", {
                eventId: "e-1", revision: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T08:00:00Z", updatedAt: "2026-12-02T08:00:00Z",
                module: "vehicles", action: "fuel", target: "c1", blockId: "b1", managedTextHash: sha256Hex("t1"),
            });
            const p2 = enqueueShardRecord(transport, HOME_STORAGE_PREFIX, "dev-buf", {
                eventId: "e-2", revision: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T08:01:00Z", updatedAt: "2026-12-02T08:01:00Z",
                module: "vehicles", action: "fuel", target: "c1", blockId: "b2", managedTextHash: sha256Hex("t2"),
            });
            const p3 = enqueueShardRecord(transport, HOME_STORAGE_PREFIX, "dev-buf", {
                eventId: "e-3", revision: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T08:02:00Z", updatedAt: "2026-12-02T08:02:00Z",
                module: "vehicles", action: "fuel", target: "c1", blockId: "b3", managedTextHash: sha256Hex("t3"),
            });
            expect(getPendingShardQueueCount(shardPath)).toBe(3);
            expect(getPutCount()).toBe(0);

            // 推进 2s 触发合并防抖：3 条合并为 1 次 putFile
            await vi.advanceTimersByTimeAsync(2050);
            const [r1, r2, r3] = await Promise.all([p1, p2, p3]);
            expect(getPutCount()).toBe(1);
            expect(r1.seq).toBe(1);
            expect(r2.seq).toBe(2);
            expect(r3.seq).toBe(3);
            expect(JSON.parse(files.get(shardPath)!)).toHaveLength(3);

            // 2) 入队满 10 条：第 10 条立即触发批量 flush（无需等 2s）
            const putsBefore10 = getPutCount();
            const batch10 = Array.from({ length: 10 }, (_, idx) =>
                enqueueShardRecord(transport, HOME_STORAGE_PREFIX, "dev-buf", {
                    eventId: `e-batch-${idx}`, revision: 1, op: "upsert", bizDate: "2026-12-02",
                    recordedAt: "2026-12-02T09:00:00Z", updatedAt: "2026-12-02T09:00:00Z",
                    module: "vehicles", action: "charge", target: "c1", blockId: `bb-${idx}`, managedTextHash: sha256Hex(`tb-${idx}`),
                }),
            );
            await Promise.all(batch10);
            expect(getPutCount()).toBe(putsBefore10 + 1);
            expect(getPendingShardQueueCount(shardPath)).toBe(0);
            expect(JSON.parse(files.get(shardPath)!)).toHaveLength(13);

            // 3) 高危 tombstone：立即 flush
            const putsBeforeTomb = getPutCount();
            await enqueueShardRecord(transport, HOME_STORAGE_PREFIX, "dev-buf", {
                eventId: "e-1", revision: 2, op: "tombstone", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T10:00:00Z", deletedAt: "2026-12-02T10:00:00Z", updatedAt: "2026-12-02T10:00:00Z",
                module: "vehicles", action: "fuel", target: "c1", blockId: "b1", managedTextHash: sha256Hex("t1"),
            });
            expect(getPutCount()).toBe(putsBeforeTomb + 1);

            // 4) 卸载即时 flush（flushAllShardQueues）
            const pPending = enqueueShardRecord(transport, HOME_STORAGE_PREFIX, "dev-buf", {
                eventId: "e-unload", revision: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T11:00:00Z", updatedAt: "2026-12-02T11:00:00Z",
                module: "vehicles", action: "fuel", target: "c1", blockId: "bu", managedTextHash: sha256Hex("tu"),
            });
            expect(getPendingShardQueueCount(shardPath)).toBe(1);
            await flushAllShardQueues();
            await pPending;
            expect(getPendingShardQueueCount(shardPath)).toBe(0);
        } finally {
            vi.useRealTimers();
        }
    });

    it("2. 仅压缩本设备自身分片（保留 30 天 .bak + 对账无假缺口）+ 拒绝压缩他端分片", async () => {
        const { transport, files } = makeMemoryShardTransport();
        await appendShardRecord(transport, HOME_STORAGE_PREFIX, "dev-own", {
            eventId: "ev-a", revision: 1, op: "upsert", bizDate: "2026-12-01",
            recordedAt: "2026-12-01T08:00:00Z", updatedAt: "2026-12-01T08:00:00Z",
            module: "vehicles", action: "fuel", target: "c1", blockId: "blk-a", managedText: "v1", managedTextHash: sha256Hex("v1"),
        });
        await appendShardRecord(transport, HOME_STORAGE_PREFIX, "dev-own", {
            eventId: "ev-b", revision: 1, op: "upsert", bizDate: "2026-12-01",
            recordedAt: "2026-12-01T08:10:00Z", updatedAt: "2026-12-01T08:10:00Z",
            module: "vehicles", action: "fuel", target: "c1", blockId: "blk-b", managedText: "b1", managedTextHash: sha256Hex("b1"),
        });
        await appendShardRecord(transport, HOME_STORAGE_PREFIX, "dev-own", {
            eventId: "ev-a", revision: 2, op: "patch", bizDate: "2026-12-01",
            recordedAt: "2026-12-01T08:20:00Z", updatedAt: "2026-12-01T08:20:00Z",
            module: "vehicles", action: "fuel", target: "c1", blockId: "blk-a", managedText: "v2", managedTextHash: sha256Hex("v2"),
        });

        // 严禁压缩他端分片
        await expect(compactOwnDeviceShard(transport, {
            storagePrefix: HOME_STORAGE_PREFIX,
            ownDeviceId: "dev-own",
            targetDeviceId: "dev-other",
            shardMonth: "2026-12",
        })).rejects.toThrow(/DIARY-SHARD-COMPACT-FORBIDDEN/);

        const cmp = await compactOwnDeviceShard(transport, {
            storagePrefix: HOME_STORAGE_PREFIX,
            ownDeviceId: "dev-own",
            targetDeviceId: "dev-own",
            shardMonth: "2026-12",
            now: 1700000000000,
        });
        expect(cmp.skippedUnchanged).toBe(false);
        expect(cmp.beforeCount).toBe(3);
        expect(cmp.afterCount).toBe(2);
        expect(cmp.removedRevisions).toBe(1);
        expect(cmp.backupPath).toBe(`${HOME_STORAGE_PREFIX}/events/dev-own-2026-12.compact.bak`);
        expect(cmp.backupExpiresAt).toBe(1700000000000 + 30 * 86400 * 1000);
        expect(files.has(cmp.backupPath!)).toBe(true);

        // 全新对账端消费压缩后分片，ackedSeq 应平滑到 3 且无假缺口
        const state = createReconcileEngineState();
        const rec = await reconcileDeviceShard(state, transport, {
            storagePrefix: HOME_STORAGE_PREFIX,
            deviceId: "dev-own",
            shardMonth: "2026-12",
            ensureDiaryDoc: async () => "doc-today",
        });
        expect(rec.cursor.ackedSeq).toBe(3);
        expect(rec.cursor.gaps).toEqual([]);
    });

    it("3. 扫描并幂等重放残留同步冲突副本 (*(冲突* / *conflicted*) 并清理副本", async () => {
        const { transport, files, blocks, removedFiles } = makeMemoryShardTransport();
        const conflictPath1 = `${HOME_STORAGE_PREFIX}/events/dev-mac-2026-12 (冲突副本 2026-12-02).json`;
        const conflictPath2 = `${HOME_STORAGE_PREFIX}/events/dev-ios-2026-12.conflicted.json`;

        files.set(conflictPath1, JSON.stringify([
            {
                eventId: "ev-conf-1", revision: 1, seq: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T09:00:00Z", updatedAt: "2026-12-02T09:00:00Z",
                module: "vehicles", action: "fuel", target: "car-1", blockId: "blk-conf-1",
                managedText: "加油 ¥300", managedTextHash: sha256Hex("加油 ¥300"),
            },
        ]));
        files.set(conflictPath2, JSON.stringify([
            {
                eventId: "ev-conf-1", revision: 1, seq: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T09:00:00Z", updatedAt: "2026-12-02T09:00:00Z",
                module: "vehicles", action: "fuel", target: "car-1", blockId: "blk-conf-1",
                managedText: "加油 ¥300", managedTextHash: sha256Hex("加油 ¥300"),
            },
            {
                eventId: "ev-conf-2", revision: 1, seq: 2, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T09:10:00Z", updatedAt: "2026-12-02T09:10:00Z",
                module: "vehicles", action: "charge", target: "car-1", blockId: "blk-conf-2",
                managedText: "充电 ¥50", managedTextHash: sha256Hex("充电 ¥50"),
            },
        ]));

        const state = createReconcileEngineState();
        const res = await scanAndReplayShardConflictCopies(state, transport, {
            storagePrefix: HOME_STORAGE_PREFIX,
            ownDeviceId: "dev-win",
            ensureDiaryDoc: async () => "doc-today",
        });

        expect(res.conflictFilesFound).toBe(2);
        expect(res.replayedFiles).toBe(2);
        expect(res.replayedEvents).toBe(2);
        expect(res.skippedDuplicates).toBe(1);
        expect(res.errors).toEqual([]);
        expect(blocks.has("blk-conf-1")).toBe(true);
        expect(blocks.has("blk-conf-2")).toBe(true);
        expect(removedFiles).toContain(conflictPath1);
        expect(removedFiles).toContain(conflictPath2);
        expect(files.has(`${conflictPath1}.replayed.bak`)).toBe(true);
        expect(files.has(`${conflictPath2}.replayed.bak`)).toBe(true);
    });

    it("4. shopping.other_sh 归并映射到标准预算分类 other（全口径对账 + 首页汇总一致）", async () => {
        expect(normalizeShoppingBudgetCategory("other_sh")).toBe("other");
        expect(normalizeShoppingBudgetCategory("food_sh")).toBe("food_sh");
        expect(normalizeShoppingBudgetCategory("")).toBe("daily");

        const plugin: any = {
            settings: {
                budgetLimits: { other: 500 },
                dbRefs: {
                    shopping: {
                        avId: "av-shop",
                        columns: { name: "c_name", amount: "c_amt", date: "c_date", category: "c_cat", note: "c_note" },
                    },
                },
            },
        };
        const rows = [
            {
                itemID: "row-other-1",
                cells: {
                    c_name: { type: "block", block: { id: "row-other-1", content: "临时杂费" } },
                    c_amt: { type: "number", number: { isNotEmpty: true, content: 300 } },
                    c_date: { type: "date", date: { isNotEmpty: true, content: "2026-12-02" } },
                    c_cat: selectCellValue("other_sh"),
                    c_note: { type: "text", text: { content: "" } },
                },
            },
        ];

        const report = await collectHouseholdFinanceReport(plugin, {
            targetMonth: "2026-12",
            renderLedgerFn: async () => ({ complete: true, rows }),
            loadRowLogsFn: async () => ({}),
        });
        expect(report.entries[0]?.category).toBe("other");
        const budgetRes = evaluateBudgetUsage(report.entries, plugin.settings.budgetLimits, "2026-12");
        const otherUsage = budgetRes.categories.find((c) => c.category === "other");
        expect(otherUsage?.spent).toBe(300);
        expect(otherUsage?.limit).toBe(500);

        const overviewSummary = await computeOverviewFinancialSummary(plugin, {
            now: new Date(2026, 11, 2),
            renderLedgerFn: async () => ({ complete: true, rows }),
            loadRowLogsFn: async () => ({}),
        });
        expect(overviewSummary.budgetEvaluation.categories.find((c) => c.category === "other")?.spent).toBe(300);
    });

    it("5. certs 证件类型切换收窄拦截：先填名称/通用字段不阻塞，仅私有字段或专属附件触发拦截", () => {
        expect(hasCertExclusiveDraft({ name: "护照", note: "常备", member: "m1" }, { attachments: [{} as File] }, {})).toBe(false);
        const allowRes = prepareCategoryChange("passport", "id", false, { name: "护照" }, {}, {});
        expect(allowRes.blocked).toBe(false);
        expect(allowRes.newForm?.name).toBe("护照");
        expect(allowRes.newForm?.category).toBe("passport");

        expect(hasCertExclusiveDraft({ name: "身份证", x_cert_id_number: "110101199001011234" }, {}, {})).toBe(true);
        expect(hasCertExclusiveDraft({ name: "身份证" }, { x_cert_id_front: [{} as File] }, {})).toBe(true);
        expect(hasCertExclusiveDraft({ name: "身份证" }, {}, {}, "pending-row-1")).toBe(true);
    });

    it("6. 跨台账流转直达闭环：购物转资产/入库药箱/辅食过敏入健康均提供「查看目标行」直达回调", async () => {
        const avRows = new Map<string, any[]>();
        setTransport(async (url, body: any) => {
            if (url === "/api/av/getAttributeViewPrimaryKeyValues") {
                const list = avRows.get(body.id) ?? [];
                return { code: 0, data: { rows: { values: list.map((r) => ({ id: r.itemID })) } } };
            }
            if (url === "/api/av/renderAttributeView") {
                const list = avRows.get(body.id) ?? [];
                return {
                    code: 0,
                    data: {
                        view: {
                            columns: [{ id: "k_name", name: "名称", type: "block" }, { id: "k_stock", name: "库存", type: "number" }],
                            rows: list.map((r) => ({ id: r.itemID, cells: [{ value: { keyID: "k_name", type: "block", block: { id: r.itemID, content: r.content } } }] })),
                        },
                    },
                };
            }
            if (url === "/api/av/addAttributeViewBlocks") {
                const itemID = body?.srcs?.[0]?.itemID || `row-${Date.now()}`;
                const list = avRows.get(body.avID) ?? [];
                list.push({ itemID, content: body?.srcs?.[0]?.content || "" });
                avRows.set(body.avID, list);
                return { code: 0, data: { itemID } };
            }
            if (url === "/api/av/setAttributeViewBlockAttr") return { code: 0, data: { value: body.value } };
            if (url === "/api/block/getBlockDOM") return { code: 0, data: { id: body.id, dom: `<div data-av-id="av-x" data-node-id="${body.id}"></div>` } };
            return { code: 0, data: null };
        });

        const openedTargets: Array<{ moduleId: string; rowId: string }> = [];
        let destroyedCount = 0;
        const fakeParentDlg = { destroy: () => { destroyedCount++; } };
        const plugin: any = {
            openActivityTarget: (t: any) => openedTargets.push({ moduleId: t.moduleId, rowId: t.rowId }),
            settings: {
                dbRefs: {
                    "assets-real": { avId: "av-ar", columns: { name: "k_name", category: "k_cat", amount: "k_amt", note: "k_note" } },
                    medicine: { avId: "av-med", columns: { name: "k_name", stock: "k_stock" } },
                    health: { avId: "av-hl", columns: { name: "k_name", category: "k_cat", note: "k_note" } },
                },
            },
        };

        // 模拟极简 DOM
        const createdButtons: any[] = [];
        const origDoc = globalThis.document;
        const makeEl = (tag: string): any => {
            const el: any = {
                tagName: tag.toUpperCase(),
                children: [],
                style: {},
                classList: { add: () => {}, toggle: () => {}, contains: () => false },
                setAttribute: () => {},
                appendChild: (c: any) => { el.children.push(c); return c; },
                append: (...cs: any[]) => el.children.push(...cs),
                replaceChildren: () => { el.children = []; },
                querySelector: (sel: string) => {
                    const hit = { disabled: false, value: "", onclick: null as any };
                    if (sel === "#lv-s2a-name") hit.value = "MacBook";
                    if (sel === "#lv-s2a-cat") hit.value = "digital";
                    if (sel === "#lv-s2a-amount") hit.value = "9999";
                    if (sel === "#lv-allergy-reaction") hit.value = "皮疹";
                    if (sel === "#lv-stockin-ok" || sel === "#lv-s2a-save" || sel === "#lv-allergy-save") {
                        createdButtons.push({ sel, hit });
                    }
                    return hit;
                },
            };
            return el;
        };
        (globalThis as any).document = { createElement: makeEl };

        try {
            const notices: Array<{ msg: string; opts?: any }> = [];
            const showMessageFn = (msg: string, _t?: number, _type?: string, opts?: any) => {
                notices.push({ msg, opts });
            };
            class FakeDialog {
                element = makeEl("div");
                destroy() {}
            }

            // 1) 购物转资产
            const body1 = makeEl("div");
            renderShoppingToAssetButton({
                body: body1,
                row: { itemID: "s1", cells: { c_name: { type: "block", block: { content: "MacBook" } }, c_amt: { type: "number", number: { isNotEmpty: true, content: 9999 } } } },
                ref: { avId: "av-shop", columns: { name: "c_name", amount: "c_amt" } },
                active: "shopping",
                plugin,
                t: (k) => k,
                DialogCls: FakeDialog,
                dlg: fakeParentDlg,
                showMessageFn,
                cellTextFn: (c) => c?.block?.content ?? "",
            });
            await body1.children[0].onclick();
            const s2aSave = createdButtons.find((b) => b.sel === "#lv-s2a-save")?.hit;
            await s2aSave.onclick.call(s2aSave);
            expect(notices[0]?.opts?.action?.label).toBe("查看目标行");
            notices[0].opts.action.onClick();
            expect(openedTargets[0]?.moduleId).toBe("assets-real");
            expect(destroyedCount).toBe(1);

            // 2) 辅食过敏入健康
            const body2 = makeEl("div");
            await renderParentingFeedingSection({
                body: body2,
                row: { itemID: "p1", cells: { c_name: { type: "block", block: { content: "鸡蛋" } }, c_cat: selectCellValue("feeding"), c_date: { type: "date", date: { isNotEmpty: true, content: "2026-12-01" } } } },
                ref: { columns: { name: "c_name", category: "c_cat", date: "c_date" } },
                plugin,
                t: (k) => k,
                DialogCls: FakeDialog,
                dlg: fakeParentDlg,
                showMessageFn,
                renderLedgerAllFn: async () => ({ complete: true, rows: [] }),
                cellTextFn: (c) => c?.block?.content ?? c?.mSelect?.[0]?.content ?? c?.date?.content ?? "",
            });
            // find addAllergyBtn
            const findBtns = (node: any): any[] => {
                const res: any[] = [];
                if (node.tagName === "BUTTON") res.push(node);
                for (const ch of node.children || []) res.push(...findBtns(ch));
                return res;
            };
            const allergyBtn = findBtns(body2).pop()!;
            allergyBtn.onclick();
            const allergySave = createdButtons.find((b) => b.sel === "#lv-allergy-save")?.hit;
            await allergySave.onclick.call(allergySave);
            expect(notices[1]?.opts?.action?.label).toBe("查看目标行");
            notices[1].opts.action.onClick();
            expect(openedTargets[1]?.moduleId).toBe("health");
            expect(destroyedCount).toBe(2);

            // 3) 入库药箱
            const body3 = makeEl("div");
            renderStockInButton({
                body: body3,
                row: { itemID: "s2", cells: { c_name: { type: "block", block: { content: "布洛芬" } } } },
                ref: { avId: "av-shop", columns: { name: "c_name", qty: "c_qty" } },
                active: "shopping",
                plugin,
                t: (k) => k,
                DialogCls: FakeDialog,
                dlg: fakeParentDlg,
                showMessageFn,
                cellTextFn: (c) => c?.block?.content ?? "",
            });
            await body3.children[0].onclick();
            const stockOk = createdButtons.find((b) => b.sel === "#lv-stockin-ok")?.hit;
            await stockOk.onclick();
            expect(notices[2]?.opts?.action?.label).toBe("查看目标行");
            notices[2].opts.action.onClick();
            expect(openedTargets[2]?.moduleId).toBe("medicine");
            expect(destroyedCount).toBe(3);
        } finally {
            (globalThis as any).document = origDoc;
        }
    });

    it("7. 抽屉首屏 summaryHead 轻量胶囊透出折旧净值与愿望存钱百分比", async () => {
        const origDoc = globalThis.document;
        const makeEl = (tag: string): any => {
            const el: any = {
                tagName: tag.toUpperCase(),
                className: "",
                textContent: "",
                innerHTML: "",
                title: "",
                isConnected: true,
                dataset: {},
                children: [],
                style: {},
                classList: {
                    add: (...cls: string[]) => { el.className += " " + cls.join(" "); },
                    toggle: () => {},
                    contains: () => false,
                },
                setAttribute: () => {},
                addEventListener: () => {},
                appendChild: (c: any) => { el.children.push(c); return c; },
                append: (...cs: any[]) => el.children.push(...cs),
                querySelector: (sel: string) => {
                    if (sel === "#lv-detail-body") return el._body || (el._body = makeEl("div"));
                    if (sel === ".lv-detail-more") return makeEl("details");
                    return makeEl("button");
                },
            };
            return el;
        };
        (globalThis as any).document = { createElement: makeEl };

        try {
            const dialogs: any[] = [];
            class CapturingDialog {
                element = makeEl("div");
                constructor() { dialogs.push(this); }
                destroy() {}
            }
            const plugin: any = {
                settings: { dbRefs: {}, members: [] },
                runtime: {},
                loadData: async () => ({
                    "av-shop|wish-1": {
                        deposits: [{ date: "2026-12-01", amount: 2500 }],
                    },
                }),
                schemaCatalog: { "assets-real": { columns: [] }, shopping: { columns: [] } },
            };

            await openLedgerDetailDrawer({
                row: {
                    itemID: "ar-1",
                    cells: {
                        k_name: { type: "block", block: { content: "笔记本电脑" } },
                        k_amt: { type: "number", number: { isNotEmpty: true, content: 10000 } },
                        k_date: { type: "date", date: { isNotEmpty: true, content: "2024-01-01" } },
                    },
                },
                ref: { avId: "av-ar", columns: { name: "k_name", amount: "k_amt", date: "k_date" } },
                active: "assets-real",
                plugin,
                t: (k) => k,
                DialogCls: CapturingDialog,
                showMessageFn: () => {},
                renderLedgerAllFn: async () => ({ complete: true, rows: [] }),
                cellTextFn: (c) => c?.block?.content ?? "",
                openNewRecordFn: () => {},
                onReload: async () => {},
            });

            await openLedgerDetailDrawer({
                row: {
                    itemID: "wish-1",
                    cells: {
                        k_name: { type: "block", block: { content: "相机" } },
                        k_target: { type: "number", number: { isNotEmpty: true, content: 5000 } },
                    },
                },
                ref: { avId: "av-shop", columns: { name: "k_name", target_amount: "k_target" } },
                active: "shopping",
                plugin,
                t: (k) => k,
                DialogCls: CapturingDialog,
                showMessageFn: () => {},
                renderLedgerAllFn: async () => ({ complete: true, rows: [] }),
                cellTextFn: (c) => c?.block?.content ?? "",
                openNewRecordFn: () => {},
                onReload: async () => {},
            });

            // 等待异步动态 import 填充 summarySub
            await new Promise((r) => setTimeout(r, 50));

            const collectTexts = (node: any): string[] => {
                const list: string[] = [];
                if (node.textContent) list.push(node.textContent);
                for (const ch of node.children || []) list.push(...collectTexts(ch));
                return list;
            };
            const arTexts = collectTexts(dialogs[0].element._body);
            expect(arTexts.some((txt) => /折旧净值\s*¥/.test(txt))).toBe(true);

            const wishTexts = collectTexts(dialogs[1].element._body);
            expect(wishTexts.some((txt) => /愿望存钱\s*50%/.test(txt))).toBe(true);
        } finally {
            (globalThis as any).document = origDoc;
        }
    });

    it("8. 写月分片 flush 失败防丢：保留队列头部 + 有限退避重排(最多5次, 2s→30s) + 恢复后落盘 + 卸载不清空", async () => {
        vi.useFakeTimers();
        try {
            const base = makeMemoryShardTransport();
            let failPutCount = 2;
            const flakyTransport: SiyuanDiaryTransport = {
                ...base.transport,
                putFile: async (p, c) => {
                    if (failPutCount > 0 && !p.includes(".pending-outbox.json")) {
                        failPutCount--;
                        throw new Error("transient network error");
                    }
                    return base.transport.putFile!(p, c);
                },
            };

            const shardPath = `${HOME_STORAGE_PREFIX}/events/dev-retry-2026-12.json`;
            const p1 = enqueueShardRecord(flakyTransport, HOME_STORAGE_PREFIX, "dev-retry", {
                eventId: "e-retry-1", revision: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T08:00:00Z", updatedAt: "2026-12-02T08:00:00Z",
                module: "vehicles", action: "fuel", target: "c1", blockId: "b-r1", managedTextHash: sha256Hex("r1"),
            });
            const p2 = enqueueShardRecord(flakyTransport, HOME_STORAGE_PREFIX, "dev-retry", {
                eventId: "e-retry-2", revision: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T08:01:00Z", updatedAt: "2026-12-02T08:01:00Z",
                module: "vehicles", action: "fuel", target: "c1", blockId: "b-r2", managedTextHash: sha256Hex("r2"),
            });

            // 初次 2s 防抖落盘失败：items 必须放回队列头部，retryCount = 1
            await vi.advanceTimersByTimeAsync(2050);
            expect(getPendingShardQueueCount(shardPath)).toBe(2);
            expect(getPendingShardRetryCount(shardPath)).toBe(1);

            // 第一次退避 2s 重试仍失败：items 仍保留，retryCount = 2
            await vi.advanceTimersByTimeAsync(2050);
            expect(getPendingShardQueueCount(shardPath)).toBe(2);
            expect(getPendingShardRetryCount(shardPath)).toBe(2);

            // 新到达的 e-retry-3 应排在原头部 e-retry-1/2 之后，并在第二次退避 4s 时一起落盘
            const p3 = enqueueShardRecord(flakyTransport, HOME_STORAGE_PREFIX, "dev-retry", {
                eventId: "e-retry-3", revision: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T08:02:00Z", updatedAt: "2026-12-02T08:02:00Z",
                module: "vehicles", action: "fuel", target: "c1", blockId: "b-r3", managedTextHash: sha256Hex("r3"),
            });
            await vi.advanceTimersByTimeAsync(4050);
            const [r1, r2, r3] = await Promise.all([p1, p2, p3]);
            expect([r1.seq, r2.seq, r3.seq]).toEqual([1, 2, 3]);
            expect(getPendingShardQueueCount(shardPath)).toBe(0);
            expect(getPendingShardRetryCount(shardPath)).toBe(0);

            // 模拟卸载时写失败（scheduleRetryOnFail: false）：保留队列不清空且不丢失
            const alwaysFailTransport: SiyuanDiaryTransport = {
                ...base.transport,
                putFile: async () => { throw new Error("offline on unload"); },
            };
            const pUnload = enqueueShardRecord(alwaysFailTransport, HOME_STORAGE_PREFIX, "dev-unload", {
                eventId: "e-un-1", revision: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T09:00:00Z", updatedAt: "2026-12-02T09:00:00Z",
                module: "vehicles", action: "fuel", target: "c1", blockId: "b-u1", managedTextHash: sha256Hex("u1"),
            });
            const unloadShardPath = `${HOME_STORAGE_PREFIX}/events/dev-unload-2026-12.json`;
            await flushAllShardQueues({ scheduleRetryOnFail: false });
            expect(getPendingShardQueueCount(unloadShardPath)).toBe(1);

            // 下次恢复为正常 transport 时，再 flush 可成功落盘
            clearPendingShardQueues();
            void pUnload.catch(() => undefined);

            // 连续失败超过 5 次上限后应停止自动重试，并在内存+Outbox保留事件（绝不静默丢弃）
            let failAttempts = 0;
            let outboxSnapshot: string | null = null;
            setShardOutboxAdapter({
                readRaw: async () => outboxSnapshot,
                writeRaw: async (_p, s) => { outboxSnapshot = s; },
            });
            const permFailTransport: SiyuanDiaryTransport = {
                ...base.transport,
                putFile: async (p) => {
                    if (!p.includes(".pending-outbox.json")) failAttempts++;
                    throw new Error("permanent write error");
                },
            };
            const pPerm = enqueueShardRecord(permFailTransport, HOME_STORAGE_PREFIX, "dev-perm", {
                eventId: "e-perm-1", revision: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T10:00:00Z", updatedAt: "2026-12-02T10:00:00Z",
                module: "vehicles", action: "fuel", target: "c1", blockId: "b-p1", managedTextHash: sha256Hex("p1"),
            });
            const permExpect = expect(pPerm).rejects.toThrow("permanent write error");
            // 2s(初始) + 2s + 4s + 8s + 16s + 30s = 62s
            await vi.advanceTimersByTimeAsync(63_000);
            await permExpect;
            expect(failAttempts).toBe(6); // 初次 + 最多 5 次重试
            expect(getPendingShardQueueCount()).toBe(1); // 内存暂停保留，不丢弃
            await vi.advanceTimersByTimeAsync(60_000);
            expect(failAttempts).toBe(6); // 暂停后不再无限自动重排
            const savedOutbox = await readPendingShardOutboxEntries(permFailTransport, HOME_STORAGE_PREFIX);
            expect(savedOutbox.some((e) => e.record.eventId === "e-perm-1")).toBe(true);
        } finally {
            setShardOutboxAdapter(null);
            clearPendingShardQueues();
            vi.useRealTimers();
        }
    });

    it("9. 冲突副本严格先持久化对账 checkpoint 再删除原件（中断不删原文件，恢复重入可续放）", async () => {
        const base = makeMemoryShardTransport();
        const conflictPath = `${HOME_STORAGE_PREFIX}/events/dev-mac-2026-12 (冲突副本 2026-12-02).json`;
        base.files.set(conflictPath, JSON.stringify([
            {
                eventId: "ev-chk-1", revision: 1, seq: 1, op: "upsert", bizDate: "2026-12-02",
                recordedAt: "2026-12-02T09:00:00Z", updatedAt: "2026-12-02T09:00:00Z",
                module: "vehicles", action: "fuel", target: "car-1", blockId: "blk-chk-1",
                managedText: "洗车 ¥50", managedTextHash: sha256Hex("洗车 ¥50"),
            },
        ]));

        // 1) 模拟 checkpoint 持久化中断
        const state1 = createReconcileEngineState();
        const res1 = await scanAndReplayShardConflictCopies(state1, base.transport, {
            storagePrefix: HOME_STORAGE_PREFIX,
            ownDeviceId: "dev-win",
            ensureDiaryDoc: async () => "doc-today",
            persistCheckpoint: async () => {
                throw new Error("checkpoint disk interrupted");
            },
        });
        expect(res1.errors.length).toBeGreaterThan(0);
        expect(res1.removedFiles).toEqual([]);
        expect(base.files.has(conflictPath)).toBe(true); // 严禁删原件

        // 2) 恢复后重入：成功持久化 reconcile-state.json 后再删原件，且幂等不重复写块
        const state2 = createReconcileEngineState();
        const res2 = await scanAndReplayShardConflictCopies(state2, base.transport, {
            storagePrefix: HOME_STORAGE_PREFIX,
            ownDeviceId: "dev-win",
            ensureDiaryDoc: async () => "doc-today",
        });
        expect(res2.errors).toEqual([]);
        expect(res2.removedFiles).toEqual([conflictPath]);
        expect(base.files.has(conflictPath)).toBe(false);
        expect(base.files.has(`${HOME_STORAGE_PREFIX}/reconcile-state.json`)).toBe(true);
    });

    it("10. doc#59 通知清理：重点卡静音后严禁穿透回落摘要/逾期/周报卡，且同周期最多 1 张提醒卡", async () => {
        const { ScannerOrchestrator } = await import("@/core/hub/scanner-orchestrator");
        const { lvNotify } = await import("@/libs/lv-notice-kit");
        const { defaultSettings } = await import("@/core/settings");
        const { defaultRuntime } = await import("@/core/hub/runtime");
        const { SCHEMA_CATALOG } = await import("@/core/schema-catalog");

        const cardSpy = vi.spyOn(lvNotify, "card").mockReturnValue("c1");
        const capsuleSpy = vi.spyOn(lvNotify, "capsule").mockReturnValue("cap1");
        const silentSpy = vi.spyOn(lvNotify, "silent").mockReturnValue("sil1");
        vi.spyOn(lvNotify, "isMutedToday").mockReturnValue(true);

        try {
            const rt = defaultRuntime();
            rt.memos = [
                { id: "m-over-1", title: "过期备忘", dueDate: "2020-01-01", createdAt: "2020-01-01T00:00:00.000Z" },
            ];
            const plugin: any = {
                settings: { ...defaultSettings(), enabledModules: ["adhoc"], silentFrom: 23, silentTo: 1 },
                runtime: rt,
                schemaCatalog: SCHEMA_CATALOG,
                i18nText: (k: string) => k,
                loadData: vi.fn(async () => rt),
                saveData: vi.fn(async () => undefined),
                emitHubChanged: vi.fn(),
                updateStatusbar: vi.fn(),
                openRemindersScreen: vi.fn(),
                openModuleTab: vi.fn(),
            };
            const orch = new ScannerOrchestrator(plugin);
            await orch.refreshHub(undefined, true);

            // 重点卡静音后，摘要卡/逾期卡/周报卡严禁穿透回落弹出
            expect(cardSpy).not.toHaveBeenCalled();
            expect(capsuleSpy).not.toHaveBeenCalled();

            // 未静音但无重点模块数据时，同扫描周期内最多 1 张提醒卡
            vi.spyOn(lvNotify, "isMutedToday").mockReturnValue(false);
            rt.lastNotifiedDate = "";
            rt.lastOverdueAlertDate = "";
            rt.lastWeeklyNotifiedWeek = "";
            await orch.refreshHub(undefined, true);
            expect(cardSpy.mock.calls.length + capsuleSpy.mock.calls.length).toBeLessThanOrEqual(1);
        } finally {
            silentSpy.mockRestore();
            capsuleSpy.mockRestore();
            cardSpy.mockRestore();
            vi.restoreAllMocks();
        }
    });

    it("11. doc#59 通知清理：消除 14 处 homeInline + showMessage 双弹", () => {
        const root = path.resolve(__dirname, "../..");
        const filesToCheck = [
            "src/panels/activity-feed.svelte",
            "src/panels/screens/calendar.svelte",
            "src/panels/screens/ledger-batch-bar.svelte",
            "src/panels/screens/overview.svelte",
            "src/panels/screens/reminder-batch-bar.svelte",
            "src/core/drawer-actions.ts",
            "src/core/life-index.ts",
            "src/core/reminders-view-model.ts",
        ];
        for (const rel of filesToCheck) {
            const content = fs.readFileSync(path.join(root, rel), "utf8");
            expect(content, `${rel} 不得保留 homeInline 后紧跟 showMessage 双弹`).not.toMatch(/homeInline\([^)]*\);\s*\r?\n\s*showMessage(?:Fn)?\(/);
        }
    });

    it("12. Durable Outbox 跨重启恢复 + 延迟提交 appliedRevisions（未落盘绝不提前标已应用）", async () => {
        installLvKitEncryptionFixture();
        vi.useFakeTimers();
        try {
            const base = makeMemoryShardTransport();
            let shardWriteShouldFail = true;
            let outboxRaw: string | null = null;
            setShardOutboxAdapter({
                readRaw: async () => outboxRaw,
                writeRaw: async (_p, s) => { outboxRaw = s; },
            });

            const todayYmd = (() => {
                const d = new Date();
                return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
            })();
            const todayCompact = todayYmd.replace(/-/g, "");

            const transport: SiyuanDiaryTransport = {
                ...base.transport,
                getChildBlocks: async (docId) =>
                    [...base.blocks.values()]
                        .filter((b) => b.rootId === docId)
                        .map((b) => ({
                            id: b.id,
                            type: "l",
                            subType: "u",
                            content: b.text,
                            ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                        })),
                insertBlock: async (_prev, data, _dt, parentID) => {
                    const idMatch = data.match(/data-node-id="([^"]+)"/) || [];
                    const id = idMatch[1] || `blk-${base.blocks.size + 1}`;
                    const attrs: Record<string, string> = {};
                    for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                    const txtMatch = data.match(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
                    base.blocks.set(id, { id, rootId: parentID || "doc-today", dom: data, text: txtMatch?.[1] || "", attrs });
                    return [{ doOperations: [{ id, data }] }];
                },
                sql: async (stmt) => {
                    if (stmt.includes(`custom-dailynote-${todayCompact}`) || stmt.includes("id = 'doc-today'")) {
                        return [{ id: "doc-today", box: "nb-daily" }];
                    }
                    return base.transport.sql(stmt);
                },
                putFile: async (p, c) => {
                    if (shardWriteShouldFail && p.includes("/events/") && !p.includes(".pending-outbox.json")) {
                        throw new Error("shard storage offline");
                    }
                    return base.transport.putFile!(p, c);
                },
            };

            setTransport(async (url, body: any) => {
                if (url === "/api/notebook/lsNotebooks") return { code: 0, data: { notebooks: [{ id: "nb-daily", name: "日常", closed: false }] } };
                if (url === "/api/query/sql") {
                    const stmt = String(body?.stmt || "");
                    if (stmt.includes(`custom-dailynote-${todayCompact}`) || stmt.includes("id = 'doc-today'")) {
                        return { code: 0, data: [{ id: "doc-today", box: "nb-daily" }] };
                    }
                    return { code: 0, data: [] };
                }
                if (url === "/api/block/getChildBlocks") return { code: 0, data: await transport.getChildBlocks!("doc-today") };
                if (url === "/api/block/insertBlock") return { code: 0, data: await transport.insertBlock!(body.previousID, body.data, body.dataType, body.parentID) };
                if (url === "/api/block/appendBlock") return { code: 0, data: await transport.appendBlock(body.parentID, body.data, body.dataType) };
                return { code: 0, data: null };
            });

            const res = await recordHighFrequencyDiaryEvent({}, {
                eventId: "ev-outbox-1",
                blockId: "20261202103000-blk0001",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                bizDate: todayYmd,
                text: "高速加油 ¥400",
                coalesce: true,
                transport,
            });
            expect(res.eventId).toBe("ev-outbox-1");

            // 1) 推进 63s 让 5 次重试全部耗尽：
            //    - appliedRevisions 绝不可提前提交
            //    - Durable Outbox 必须持有该未落盘事件（且写入了受控 .pending-outbox.json / adapter）
            await vi.advanceTimersByTimeAsync(63_000);
            const stateBefore = await loadReconcileState(transport, HOME_STORAGE_PREFIX);
            expect(stateBefore.appliedRevisions.has("ev-outbox-1")).toBe(false);

            const outboxBefore = await readPendingShardOutboxEntries(transport, HOME_STORAGE_PREFIX);
            expect(outboxBefore.length).toBe(1);
            expect(outboxBefore[0].record.eventId).toBe("ev-outbox-1");
            expect(base.files.has(`${HOME_STORAGE_PREFIX}/events/.pending-outbox.json`)).toBe(true);

            // 2) 模拟插件卸载 / 进程重启：清空全部内存队列并恢复 transport 可写
            clearPendingShardQueues();
            expect(getPendingShardQueueCount()).toBe(0);
            shardWriteShouldFail = false;

            const drain = await drainPendingShardOutbox(transport, { storagePrefix: HOME_STORAGE_PREFIX });
            expect(drain.entriesFound).toBe(1);
            expect(drain.drainedEvents).toBe(1);
            expect(drain.remainingEvents).toBe(0);
            expect(drain.errors).toEqual([]);

            // 3) 验证分片补写完成、Outbox 已清空、appliedRevisions 已补提交
            const deviceId = getOrCreateDeviceId();
            const expectedShard = `${HOME_STORAGE_PREFIX}/events/${deviceId}-${todayYmd.slice(0, 7)}.json`;
            const shardRecords = JSON.parse(base.files.get(expectedShard)!);
            expect(shardRecords.some((r: any) => r.eventId === "ev-outbox-1")).toBe(true);

            const outboxAfter = await readPendingShardOutboxEntries(transport, HOME_STORAGE_PREFIX);
            expect(outboxAfter).toEqual([]);

            const stateAfter = await loadReconcileState(transport, HOME_STORAGE_PREFIX);
            expect(stateAfter.appliedRevisions.has("ev-outbox-1")).toBe(true);
            expect(stateAfter.appliedRevisions.get("ev-outbox-1")?.blockId).toBe("20261202103000-blk0001");

            // 4) 额外验证：即使 transport 对 .pending-outbox.json 也完全不可写且无注入 adapter，
            //    localStorage 命名空间兜底仍可跨重启恢复（uninstall 写失败 -> drainPendingShardOutbox）
            setShardOutboxAdapter(null);
            vi.stubGlobal("localStorage", (() => {
                const kv = new Map<string, string>();
                return {
                    getItem: (k: string) => kv.get(k) ?? null,
                    setItem: (k: string, v: string) => { kv.set(k, v); },
                    removeItem: (k: string) => { kv.delete(k); },
                    clear: () => { kv.clear(); },
                };
            })());
            const totalFailTransport: SiyuanDiaryTransport = {
                ...transport,
                putFile: async () => { throw new Error("all transport writes offline"); },
            };
            const pFallback = enqueueShardRecord(totalFailTransport, HOME_STORAGE_PREFIX, deviceId, {
                eventId: "ev-ls-fallback-1",
                revision: 1,
                op: "upsert",
                bizDate: todayYmd,
                recordedAt: `${todayYmd}T11:00:00Z`,
                updatedAt: `${todayYmd}T11:00:00Z`,
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261202110000-blk0002",
                managedTextHash: sha256Hex("ls fallback"),
            });
            await flushAllShardQueues({ scheduleRetryOnFail: false });
            clearPendingShardQueues();
            void pFallback.catch(() => undefined);

            const drainLs = await drainPendingShardOutbox(transport, { storagePrefix: HOME_STORAGE_PREFIX });
            expect(drainLs.drainedEvents).toBe(1);
            expect(drainLs.remainingEvents).toBe(0);
            const shardAfterLs = JSON.parse(base.files.get(expectedShard)!);
            expect(shardAfterLs.some((r: any) => r.eventId === "ev-ls-fallback-1")).toBe(true);
        } finally {
            vi.unstubAllGlobals();
            setTransport(null);
            setShardOutboxAdapter(null);
            clearPendingShardQueues();
            vi.useRealTimers();
        }
    });

    it("13. pagehide 恰逢 flush 在途（inFlightItems）→ 写失败并进程退出 → 恢复后 drainPendingShardOutbox 不丢事件", async () => {
        const base = makeMemoryShardTransport();
        vi.stubGlobal("localStorage", (() => {
            const kv = new Map<string, string>();
            return {
                getItem: (k: string) => kv.get(k) ?? null,
                setItem: (k: string, v: string) => { kv.set(k, v); },
                removeItem: (k: string) => { kv.delete(k); },
                clear: () => { kv.clear(); },
            };
        })());

        const todayYmd = (() => {
            const d = new Date();
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        })();
        const deviceId = getOrCreateDeviceId();

        let rejectInFlightPut!: (err: Error) => void;
        let inFlightPutStartedResolve!: () => void;
        const inFlightPutStarted = new Promise<void>((r) => { inFlightPutStartedResolve = r; });

        const hangingTransport: SiyuanDiaryTransport = {
            ...base.transport,
            putFile: (p, c) => {
                if (p.includes("/events/") && !p.includes(".pending-outbox.json")) {
                    inFlightPutStartedResolve();
                    return new Promise<void>((_res, rej) => { rejectInFlightPut = rej; });
                }
                return base.transport.putFile!(p, c);
            },
        };

        try {
            const pQueued = enqueueShardRecord(hangingTransport, HOME_STORAGE_PREFIX, deviceId, {
                eventId: "ev-inflight-1",
                revision: 1,
                op: "upsert",
                bizDate: todayYmd,
                recordedAt: `${todayYmd}T12:00:00Z`,
                updatedAt: `${todayYmd}T12:00:00Z`,
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261202120000-blk0003",
                managedTextHash: sha256Hex("inflight"),
            }, { debounceMs: 5 });

            // 等待 flush 进入在途状态（items 已从 bucket.items splice 出，正挂起于 putFile）
            await inFlightPutStarted;

            // 模拟 pagehide 同步快照：必须捕获在途批次 inFlightItems！
            const snapped = snapshotPendingShardQueuesToOutboxSync();
            expect(snapped).toBe(1);

            // 随后在途写入失败，并立刻模拟进程退出（清空全部内存队列与定时器）
            rejectInFlightPut(new Error("aborted during pagehide"));
            await new Promise((r) => setTimeout(r, 20));
            clearPendingShardQueues();
            void pQueued.catch(() => undefined);

            // 重启恢复 transport 后，drainPendingShardOutbox 完整恢复在途记录并推进 appliedRevisions
            const drain = await drainPendingShardOutbox(base.transport, { storagePrefix: HOME_STORAGE_PREFIX });
            expect(drain.entriesFound).toBe(1);
            expect(drain.drainedEvents).toBe(1);
            expect(drain.remainingEvents).toBe(0);

            const expectedShard = `${HOME_STORAGE_PREFIX}/events/${deviceId}-${todayYmd.slice(0, 7)}.json`;
            const shardRecords = JSON.parse(base.files.get(expectedShard)!);
            expect(shardRecords.some((r: any) => r.eventId === "ev-inflight-1")).toBe(true);

            const stateAfter = await loadReconcileState(base.transport, HOME_STORAGE_PREFIX);
            expect(stateAfter.appliedRevisions.has("ev-inflight-1")).toBe(true);
        } finally {
            vi.unstubAllGlobals();
            clearPendingShardQueues();
        }
    });

    it("14. immediate: true 写失败同样落入 Durable Outbox 且不提交 appliedRevisions，重启后可恢复", async () => {
        installLvKitEncryptionFixture();
        const base = makeMemoryShardTransport();
        let outboxRaw: string | null = null;
        setShardOutboxAdapter({
            readRaw: async () => outboxRaw,
            writeRaw: async (_p, s) => { outboxRaw = s; },
        });

        const todayYmd = (() => {
            const d = new Date();
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        })();
        const todayCompact = todayYmd.replace(/-/g, "");
        let shardShouldFail = true;

        const transport: SiyuanDiaryTransport = {
            ...base.transport,
            getChildBlocks: async (docId) =>
                [...base.blocks.values()]
                    .filter((b) => b.rootId === docId)
                    .map((b) => ({
                        id: b.id,
                        type: (b as any).type || "l",
                        subType: (b as any).subType || "u",
                        content: b.text,
                        ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                    })),
            appendBlock: async (parentID, data) => {
                const isZoneHeading = data.includes("小驴记录");
                const id = data.match(/data-node-id="([^"]+)"[^>]*data-type="(?:NodeParagraph|NodeListItem)"/i)?.[1]
                    || data.match(/data-node-id="([^"]+)"/i)?.[1]
                    || `blk-${base.blocks.size + 1}`;
                const attrs: Record<string, string> = {};
                for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                if (isZoneHeading) attrs["custom-xiaolv-diary-zone"] = "1";
                const txtMatch = data.match(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
                base.blocks.set(id, {
                    id,
                    rootId: parentID,
                    dom: data,
                    text: isZoneHeading ? "小驴记录" : (txtMatch?.[1] || ""),
                    attrs,
                    ...(isZoneHeading ? { type: "h", subType: "h4" } : {}),
                } as any);
                return [{ doOperations: [{ id, data }] }];
            },
            insertBlock: async (_prev, data, _dt, parentID) => {
                const idMatch = data.match(/data-node-id="([^"]+)"/) || [];
                const id = idMatch[1] || "blk-imm-1";
                const attrs: Record<string, string> = {};
                for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                base.blocks.set(id, { id, rootId: parentID || "doc-today", dom: data, text: "立即写入事件", attrs, type: "l", subType: "u" } as any);
                return [{ doOperations: [{ id, data }] }];
            },
            sql: async (stmt) => {
                if (stmt.includes(`custom-dailynote-${todayCompact}`) || stmt.includes("id = 'doc-today'")) {
                    return [{ id: "doc-today", box: "nb-daily" }];
                }
                return base.transport.sql(stmt);
            },
            putFile: async (p, c) => {
                if (shardShouldFail && p.includes("/events/") && !p.includes(".pending-outbox.json")) {
                    throw new Error("immediate shard disk error");
                }
                return base.transport.putFile!(p, c);
            },
        };

        setTransport(async (url, body: any) => {
            if (url === "/api/notebook/lsNotebooks") return { code: 0, data: { notebooks: [{ id: "nb-daily", name: "日常", closed: false }] } };
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt || "");
                if (stmt.includes(`custom-dailynote-${todayCompact}`) || stmt.includes("id = 'doc-today'")) {
                    return { code: 0, data: [{ id: "doc-today", box: "nb-daily" }] };
                }
                return { code: 0, data: [] };
            }
            if (url === "/api/block/getChildBlocks") return { code: 0, data: await transport.getChildBlocks!("doc-today") };
            if (url === "/api/block/insertBlock") return { code: 0, data: await transport.insertBlock!(body.previousID, body.data, body.dataType, body.parentID) };
            if (url === "/api/block/appendBlock") return { code: 0, data: await transport.appendBlock(body.parentID, body.data, body.dataType) };
            return { code: 0, data: null };
        });

        try {
            await expect(
                recordHighFrequencyDiaryEvent({}, {
                    eventId: "ev-imm-fail-1",
                    blockId: "20261202130000-blk0004",
                    module: "vehicles",
                    action: "fuel",
                    target: "car-1",
                    bizDate: todayYmd,
                    text: "立即写入故障事件",
                    immediate: true,
                    transport,
                }),
            ).rejects.toThrow(DiaryShardWriteError);

            // Outbox 已持久化该失败的 immediate 事件，且 appliedRevisions 未提前提交
            const outboxEntries = await readPendingShardOutboxEntries(transport, HOME_STORAGE_PREFIX);
            expect(outboxEntries.some((e) => e.record.eventId === "ev-imm-fail-1")).toBe(true);
            const stateBefore = await loadReconcileState(transport, HOME_STORAGE_PREFIX);
            expect(stateBefore.appliedRevisions.has("ev-imm-fail-1")).toBe(false);

            // 清空内存重启并恢复 transport 后，drainPendingShardOutbox 补写分片并提交 appliedRevisions
            clearPendingShardQueues();
            shardShouldFail = false;

            const drain = await drainPendingShardOutbox(transport, { storagePrefix: HOME_STORAGE_PREFIX });
            expect(drain.drainedEvents).toBe(1);
            expect(drain.remainingEvents).toBe(0);

            const deviceId = getOrCreateDeviceId();
            const expectedShard = `${HOME_STORAGE_PREFIX}/events/${deviceId}-${todayYmd.slice(0, 7)}.json`;
            const shardRecords = JSON.parse(base.files.get(expectedShard)!);
            expect(shardRecords.some((r: any) => r.eventId === "ev-imm-fail-1")).toBe(true);

            const stateAfter = await loadReconcileState(transport, HOME_STORAGE_PREFIX);
            expect(stateAfter.appliedRevisions.has("ev-imm-fail-1")).toBe(true);
        } finally {
            setTransport(null);
            setShardOutboxAdapter(null);
            clearPendingShardQueues();
        }
    });

    it("15. immediate:true 写失败且 Outbox readRaw 挂起期间触发 pagehide 快照，不漏事件且重启完整恢复", async () => {
        installLvKitEncryptionFixture();
        const base = makeMemoryShardTransport();
        vi.stubGlobal("localStorage", (() => {
            const kv = new Map<string, string>();
            return {
                getItem: (k: string) => kv.get(k) ?? null,
                setItem: (k: string, v: string) => { kv.set(k, v); },
                removeItem: (k: string) => { kv.delete(k); },
                clear: () => { kv.clear(); },
            };
        })());

        let outboxRaw: string | null = null;
        let outboxReadCount = 0;
        let outboxReadStartedResolve!: () => void;
        const outboxReadStarted = new Promise<void>((r) => { outboxReadStartedResolve = r; });
        let releaseOutboxRead!: (val: string | null) => void;

        setShardOutboxAdapter({
            readRaw: () => {
                outboxReadCount++;
                if (outboxReadCount === 1) {
                    outboxReadStartedResolve();
                    return new Promise<string | null>((res) => { releaseOutboxRead = res; });
                }
                return Promise.resolve(outboxRaw);
            },
            writeRaw: async (_p, s) => { outboxRaw = s; },
        });

        const todayYmd = (() => {
            const d = new Date();
            return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        })();
        const todayCompact = todayYmd.replace(/-/g, "");
        let shardShouldFail = true;

        const transport: SiyuanDiaryTransport = {
            ...base.transport,
            getChildBlocks: async (docId) =>
                [...base.blocks.values()]
                    .filter((b) => b.rootId === docId)
                    .map((b) => ({
                        id: b.id,
                        type: (b as any).type || "l",
                        subType: (b as any).subType || "u",
                        content: b.text,
                        ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                    })),
            appendBlock: async (parentID, data) => {
                const isZoneHeading = data.includes("小驴记录");
                const id = data.match(/data-node-id="([^"]+)"[^>]*data-type="(?:NodeParagraph|NodeListItem)"/i)?.[1]
                    || data.match(/data-node-id="([^"]+)"/i)?.[1]
                    || `blk-${base.blocks.size + 1}`;
                const attrs: Record<string, string> = {};
                for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                if (isZoneHeading) attrs["custom-xiaolv-diary-zone"] = "1";
                const txtMatch = data.match(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
                base.blocks.set(id, {
                    id,
                    rootId: parentID,
                    dom: data,
                    text: isZoneHeading ? "小驴记录" : (txtMatch?.[1] || ""),
                    attrs,
                    ...(isZoneHeading ? { type: "h", subType: "h4" } : {}),
                } as any);
                return [{ doOperations: [{ id, data }] }];
            },
            insertBlock: async (_prev, data, _dt, parentID) => {
                const idMatch = data.match(/data-node-id="([^"]+)"/) || [];
                const id = idMatch[1] || "blk-imm-hang-1";
                const attrs: Record<string, string> = {};
                for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                base.blocks.set(id, { id, rootId: parentID || "doc-today", dom: data, text: "挂起交错测试", attrs, type: "l", subType: "u" } as any);
                return [{ doOperations: [{ id, data }] }];
            },
            sql: async (stmt) => {
                if (stmt.includes(`custom-dailynote-${todayCompact}`) || stmt.includes("id = 'doc-today'")) {
                    return [{ id: "doc-today", box: "nb-daily" }];
                }
                return base.transport.sql(stmt);
            },
            putFile: async (p, c) => {
                if (shardShouldFail && p.includes("/events/") && !p.includes(".pending-outbox.json")) {
                    throw new Error("immediate shard write failed");
                }
                return base.transport.putFile!(p, c);
            },
        };

        setTransport(async (url, body: any) => {
            if (url === "/api/notebook/lsNotebooks") return { code: 0, data: { notebooks: [{ id: "nb-daily", name: "日常", closed: false }] } };
            if (url === "/api/query/sql") {
                const stmt = String(body?.stmt || "");
                if (stmt.includes(`custom-dailynote-${todayCompact}`) || stmt.includes("id = 'doc-today'")) {
                    return { code: 0, data: [{ id: "doc-today", box: "nb-daily" }] };
                }
                return { code: 0, data: [] };
            }
            if (url === "/api/block/getChildBlocks") return { code: 0, data: await transport.getChildBlocks!("doc-today") };
            if (url === "/api/block/insertBlock") return { code: 0, data: await transport.insertBlock!(body.previousID, body.data, body.dataType, body.parentID) };
            if (url === "/api/block/appendBlock") return { code: 0, data: await transport.appendBlock(body.parentID, body.data, body.dataType) };
            return { code: 0, data: null };
        });

        try {
            const pRec = recordHighFrequencyDiaryEvent({}, {
                eventId: "ev-imm-window-1",
                blockId: "20261202140000-blk0005",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                bizDate: todayYmd,
                text: "挂起交错事件",
                immediate: true,
                transport,
            });
            const expectedReject = expect(pRec).rejects.toThrow(DiaryShardWriteError);

            // 等待 catch 进入 appendPendingShardOutboxEntries 且挂起在 readRaw
            await outboxReadStarted;

            // 在 Outbox 异步写入仍挂起的窗口内触发 pagehide 同步快照：
            // 1) bucket.inFlightItems 必须仍然持有该项，snapshotPendingShardQueuesToOutboxSync 返回 >= 1
            // 2) localStorage 此时必须已持有 ev-imm-window-1
            const snappedCount = snapshotPendingShardQueuesToOutboxSync();
            expect(snappedCount).toBe(1);

            // 模拟进程直接退出（清内存），并放行挂起的读完成
            clearPendingShardQueues();
            releaseOutboxRead(null);
            await expectedReject;

            // 恢复 transport 后 drainPendingShardOutbox 完整补写分片并提交 appliedRevisions
            shardShouldFail = false;
            const drain = await drainPendingShardOutbox(transport, { storagePrefix: HOME_STORAGE_PREFIX });
            expect(drain.drainedEvents).toBe(1);
            expect(drain.remainingEvents).toBe(0);

            const deviceId = getOrCreateDeviceId();
            const expectedShard = `${HOME_STORAGE_PREFIX}/events/${deviceId}-${todayYmd.slice(0, 7)}.json`;
            const shardRecords = JSON.parse(base.files.get(expectedShard)!);
            expect(shardRecords.some((r: any) => r.eventId === "ev-imm-window-1")).toBe(true);

            const stateAfter = await loadReconcileState(transport, HOME_STORAGE_PREFIX);
            expect(stateAfter.appliedRevisions.has("ev-imm-window-1")).toBe(true);
        } finally {
            vi.unstubAllGlobals();
            setTransport(null);
            setShardOutboxAdapter(null);
            clearPendingShardQueues();
        }
    });
});
