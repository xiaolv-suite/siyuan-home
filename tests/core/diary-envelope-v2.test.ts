import { describe, it, expect, afterEach, vi } from "vitest";
import {
    DiaryAttributeValidationError,
    DiaryReadbackVerificationError,
    writeDiaryEnvelopeDom,
    recoverTwoStepIntent,
    appendShardRecord,
    createReconcileEngineState,
    reconcileDeviceShard,
    getWriteShardMonth,
    sha256Hex,
    resolveTargetDailyNoteDoc,
    queryDiaryEventsFromSql,
    type SiyuanDiaryTransport,
} from "@/core/diary-envelope";
import { projectDiaryActivities, computeNetExpenseTotal } from "@/core/activity";
import { setTransport } from "@/core/siyuan";
import { installLvKitEncryptionFixture } from "../helpers/lv-kit-encryption-fixture";

function makeMemoryDiaryTransport() {
    const blocks = new Map<string, { id: string; rootId: string; dom: string; text: string; attrs: Record<string, string> }>();
    const files = new Map<string, string>();

    const transport: SiyuanDiaryTransport = {
        async appendBlock(parentID, data) {
            const mId = data.match(/data-node-id="([^"]+)"[^>]*data-type="(?:NodeParagraph|NodeListItem)"/i) ||
                data.match(/data-type="(?:NodeParagraph|NodeListItem)"[^>]*data-node-id="([^"]+)"/i) ||
                data.match(/data-node-id="([^"]+)"/i);
            const blockId = mId ? mId[1] : `blk-${blocks.size + 1}`;
            const attrs: Record<string, string> = {};
            for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) {
                attrs[m[1]] = m[2];
            }
            const mText = data.match(/contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
            blocks.set(blockId, {
                id: blockId,
                rootId: parentID,
                dom: data,
                text: mText ? mText[1] : "",
                attrs,
            });
            return [{ doOperations: [{ id: blockId, data }] }];
        },
        async updateBlock(id, data) {
            const prev = blocks.get(id);
            if (!prev) throw new Error("block missing");
            const attrs: Record<string, string> = {};
            for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) {
                attrs[m[1]] = m[2];
            }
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
            if (stmt.includes("custom-lv-source")) {
                return [...blocks.values()]
                    .filter((b) => b.attrs["custom-lv-source"] === "siyuan-home")
                    .map((b) => ({
                        id: b.id,
                        content: b.text,
                        root_id: b.rootId,
                        ial: `{: ${Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                    }));
            }
            return [];
        },
        async getFileText(path) {
            const v = files.get(path);
            if (v === undefined) throw new Error("404");
            return v;
        },
        async putFile(path, content) {
            files.set(path, content);
        },
    };

    return { transport, blocks, files };
}

describe("diary-envelope v2：DOM 原子写、Fail-Closed、分片 Tombstone 自愈与 Gate-4 (Wave 2 Pilot 1)", () => {
    afterEach(() => {
        setTransport(null);
        vi.unstubAllGlobals();
        vi.resetModules();
    });

    it("1. dataType:'dom' 单次原子写 + 全小写连字符 IAL 校验 + 违法大写/下划线拦截", async () => {
        const { transport, blocks } = makeMemoryDiaryTransport();
        await expect(
            writeDiaryEnvelopeDom(transport, {
                docId: "doc-today",
                blockId: "20261125011000-blkbad1",
                text: "非法属性",
                attrs: { "custom-lv_badAttr": "1" },
            }),
        ).rejects.toThrow(DiaryAttributeValidationError);

        const ok = await writeDiaryEnvelopeDom(transport, {
            docId: "doc-today",
            blockId: "20261125011000-blkok01",
            text: "09:15 🚗 加油 40L ¥320.00",
            attrs: {
                "custom-lv-source": "siyuan-home",
                "custom-lv-schema": "home-event-v2",
                "custom-lv-event-id": "evt-1",
                "custom-lv-revision": "1",
                "custom-lv-type": "event-log",
                "custom-lv-module": "vehicles",
                "custom-lv-action": "fuel",
                "custom-lv-target": "car-1",
                "custom-lv-biz-date": "2026-11-25",
                "custom-lv-recorded-at": "2026-11-25T09:15:00+08:00",
            },
        });
        expect(ok.verifiedAttrs["custom-lv-source"]).toBe("siyuan-home");
        expect(ok.verifiedAttrs["custom-lv-event-id"]).toBe("evt-1");
        const emittedDom = blocks.get(ok.blockId)?.dom || "";
        expect(emittedDom).toContain('data-type="NodeParagraph"');
        expect(emittedDom).not.toContain("NodeList");
        expect(emittedDom).not.toContain("NodeListItem");
    });

    it("2. 两步降级缺失持久 committedBlockId 严格 Fail-Closed：绝不认领手写同文块", async () => {
        const { transport, blocks } = makeMemoryDiaryTransport();
        blocks.set("20261125011100-hand001", {
            id: "20261125011100-hand001",
            rootId: "doc-today",
            dom: '<div data-type="NodeListItem" data-node-id="20261125011100-hand001"><div contenteditable="true">手写加油 300元</div></div>',
            text: "手写加油 300元",
            attrs: {},
        });

        const queue: any[] = [];
        const res = await recoverTwoStepIntent(
            transport,
            {
                op: "intent",
                eventId: "evt-orphan-1",
                expectedDocId: "doc-today",
                text: "手写加油 300元",
                attrs: { "custom-lv-event-id": "evt-orphan-1" },
                committedBlockId: null,
                settled: false,
            },
            queue,
        );
        expect(res.status).toBe("fail_closed_queued");
        expect(queue).toHaveLength(1);
        expect(blocks.get("20261125011100-hand001")?.attrs).toEqual({});
        expect(blocks.size).toBe(1);
    });

    it("3. 补记双日期写月分片（按 recordedAt 分片）+ 晚到旧分片对账 + Tombstone 防复活保护用户编辑", async () => {
        const { transport, blocks } = makeMemoryDiaryTransport();
        // 补记上月 bizDate=2026-10-15，但 recordedAt 在 2026-11-25
        expect(getWriteShardMonth("2026-11-25T08:00:00+08:00")).toBe("2026-11");

        const sh1 = await appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devA", {
            eventId: "evt-backdate-1",
            revision: 1,
            op: "upsert",
            bizDate: "2026-10-15",
            recordedAt: "2026-11-25T08:00:00+08:00",
            updatedAt: "2026-11-25T08:00:00+08:00",
            module: "vehicles",
            action: "fuel",
            target: "car-1",
            amount: "200.00",
            blockId: "20261125080000-bk00001",
            managedText: "[补记 2026-10-15] 加油 ¥200.00",
            managedTextHash: sha256Hex("[补记 2026-10-15] 加油 ¥200.00"),
        });
        expect(sh1.shardMonth).toBe("2026-11");

        const state = createReconcileEngineState({ autoBackfillOnMissing: false });
        const rec1 = await reconcileDeviceShard(state, transport, {
            storagePrefix: "/data/storage/petal/siyuan-home",
            deviceId: "devA",
            shardMonth: "2026-11",
            ensureDiaryDoc: async () => "doc-today",
        });
        expect(rec1.cursor.ackedSeq).toBe(1);
        expect(blocks.has("20261125080000-bk00001")).toBe(true);

        // 用户手工编辑该日记块正文，然后收到 tombstone：保护不删并进入冲突审查队列
        const blk = blocks.get("20261125080000-bk00001")!;
        blk.text = "[补记 2026-10-15] 加油 ¥200.00（我手改了备注）";
        blk.dom = `<div data-type="NodeListItem" data-node-id="20261125080000-bk00001"><div contenteditable="true">${blk.text}</div></div>`;

        await appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devA", {
            eventId: "evt-backdate-1",
            revision: 2,
            op: "tombstone",
            bizDate: "2026-10-15",
            recordedAt: "2026-11-25T09:00:00+08:00",
            deletedAt: "2026-11-25T09:00:00+08:00",
            updatedAt: "2026-11-25T09:00:00+08:00",
            module: "vehicles",
            action: "fuel",
            target: "car-1",
            blockId: "20261125080000-bk00001",
            managedTextHash: sha256Hex("[补记 2026-10-15] 加油 ¥200.00"),
        });
        const rec2 = await reconcileDeviceShard(state, transport, {
            storagePrefix: "/data/storage/petal/siyuan-home",
            deviceId: "devA",
            shardMonth: "2026-11",
            ensureDiaryDoc: async () => "doc-today",
        });
        expect(rec2.cursor.ackedSeq).toBe(2);
        expect(blocks.has("20261125080000-bk00001")).toBe(true);
        expect(state.conflictQueue.some((c) => c.kind === "tombstone_user_edited_block_protected")).toBe(true);
    });

    it("4. 补记策略 resolveTargetDailyNoteDoc & 跨层聚合 Gate-4 删源资产后显示「来源已失效」且花费零丢失（含退款/互转过滤）", async () => {
        setTransport(async (endpoint, payload: any) => {
            if (endpoint === "/api/query/sql") {
                const stmt = String(payload?.stmt ?? "");
                if (stmt.includes("custom-dailynote-20261001")) {
                    return { code: 0, msg: "", data: [] };
                }
                return { code: 0, msg: "", data: [{ id: "doc-today-live" }] };
            }
            return { code: 0, msg: "", data: {} };
        });

        const resolved = await resolveTargetDailyNoteDoc("2026-10-01");
        expect(resolved.docId).toBe("doc-today-live");
        expect(resolved.isBackdateToToday).toBe(true);

        const { transport } = makeMemoryDiaryTransport();
        await writeDiaryEnvelopeDom(transport, {
            docId: "doc-today-live",
            blockId: "20261125012000-ev00001",
            text: "🚗 加油 ¥350.00",
            attrs: {
                "custom-lv-source": "siyuan-home",
                "custom-lv-event-id": "evt-f1",
                "custom-lv-revision": "1",
                "custom-lv-type": "event-log",
                "custom-lv-module": "vehicles",
                "custom-lv-action": "fuel",
                "custom-lv-target": "deleted-car-1",
                "custom-lv-biz-date": "2026-11-25",
                "custom-lv-recorded-at": "2026-11-25T10:00:00+08:00",
                "custom-lv-amount": "350.00",
            },
        });
        await writeDiaryEnvelopeDom(transport, {
            docId: "doc-today-live",
            blockId: "20261125012000-ev00002",
            text: "↩️ 油卡退款 ¥50.00",
            attrs: {
                "custom-lv-source": "siyuan-home",
                "custom-lv-event-id": "evt-f2",
                "custom-lv-revision": "1",
                "custom-lv-type": "event-log",
                "custom-lv-module": "vehicles",
                "custom-lv-action": "refund",
                "custom-lv-target": "deleted-car-1",
                "custom-lv-biz-date": "2026-11-25",
                "custom-lv-recorded-at": "2026-11-25T11:00:00+08:00",
                "custom-lv-amount": "50.00",
                "custom-lv-sign": "-1",
            },
        });
        await writeDiaryEnvelopeDom(transport, {
            docId: "doc-today-live",
            blockId: "20261125012000-ev00003",
            text: "🔁 储蓄卡互转 ¥1000.00",
            attrs: {
                "custom-lv-source": "siyuan-home",
                "custom-lv-event-id": "evt-f3",
                "custom-lv-revision": "1",
                "custom-lv-type": "event-log",
                "custom-lv-module": "assets-real",
                "custom-lv-action": "transfer",
                "custom-lv-target": "acc-1",
                "custom-lv-biz-date": "2026-11-25",
                "custom-lv-recorded-at": "2026-11-25T12:00:00+08:00",
                "custom-lv-amount": "1000.00",
                "custom-lv-flow-scope": "neutral",
            },
        });

        const queried = await queryDiaryEventsFromSql(transport, { verifyLiveDom: true });
        expect(queried).toHaveLength(3);

        // vehicles AV 中 deleted-car-1 已删（liveRowIdsByModule.get("vehicles") 为空 Set）
        const liveMap = new Map<string, Set<string>>([
            ["vehicles", new Set()],
            ["assets-real", new Set(["acc-1"])],
        ]);
        const records = projectDiaryActivities({ events: queried, liveRowIdsByModule: liveMap });
        const vehRecords = records.filter((r) => r.moduleId === "vehicles");
        expect(vehRecords).toHaveLength(2);
        expect(vehRecords.every((r) => r.sourceInvalidated === true)).toBe(true);
        // 350 - 50 退款 = 300.00（1000 账户互转 flowScope='neutral' 严格过滤不虚增收支！）
        expect(computeNetExpenseTotal(records)).toBe(300);
    });

    it("5. 回归（P1）：分片瞬时 I/O 或 JSON 损坏一律 Fail-Closed 抛错保留原分片，绝不以 [] 覆盖旧事件", async () => {
        const { transport, files } = makeMemoryDiaryTransport();
        const shardPath = "/data/storage/petal/siyuan-home/events/devA-2026-11.json";
        const original = JSON.stringify([{ eventId: "evt-old-1", seq: 1, op: "upsert" }], null, 2);
        files.set(shardPath, original);

        // 5a. 模拟瞬时 I/O / 权限错误
        const origGet = transport.getFileText.bind(transport);
        transport.getFileText = async () => {
            throw new Error("EACCES: permission denied");
        };
        await expect(
            appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devA", {
                eventId: "evt-new-2",
                revision: 1,
                op: "upsert",
                bizDate: "2026-11-25",
                recordedAt: "2026-11-25T10:00:00+08:00",
                updatedAt: "2026-11-25T10:00:00+08:00",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261125100000-bk00002",
                managedTextHash: sha256Hex("new"),
            }),
        ).rejects.toThrow("EACCES");
        expect(files.get(shardPath)).toBe(original);

        // 5b. 模拟 JSON 损坏
        transport.getFileText = async () => "{corrupt-json";
        await expect(
            appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devA", {
                eventId: "evt-new-3",
                revision: 1,
                op: "upsert",
                bizDate: "2026-11-25",
                recordedAt: "2026-11-25T10:01:00+08:00",
                updatedAt: "2026-11-25T10:01:00+08:00",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261125100100-bk00003",
                managedTextHash: sha256Hex("new3"),
            }),
        ).rejects.toThrow();
        expect(files.get(shardPath)).toBe(original);

        // 5c. 写后读回校验失败抛出 DiaryReadbackVerificationError
        transport.getFileText = origGet;
        let reads = 0;
        transport.getFileText = async (p) => {
            reads++;
            if (reads === 2) return "[]"; // 读回陈旧/被篡改内容
            return origGet(p);
        };
        await expect(
            appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devA", {
                eventId: "evt-new-4",
                revision: 1,
                op: "upsert",
                bizDate: "2026-11-25",
                recordedAt: "2026-11-25T10:02:00+08:00",
                updatedAt: "2026-11-25T10:02:00+08:00",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261125100200-bk00004",
                managedTextHash: sha256Hex("new4"),
            }),
        ).rejects.toThrow(DiaryReadbackVerificationError);
    });

    it("6. 回归（P1）：同分片 5 路并发 appendShardRecord 串行互斥锁不丢失、seq 严格递增", async () => {
        const { transport, files } = makeMemoryDiaryTransport();
        const origGet = transport.getFileText.bind(transport);
        const origPut = transport.putFile.bind(transport);
        // 人为放大异步 I/O 窗口，无锁必丢写
        transport.getFileText = async (p) => {
            await new Promise((r) => setTimeout(r, 5));
            return origGet(p);
        };
        transport.putFile = async (p, c) => {
            await new Promise((r) => setTimeout(r, 5));
            return origPut(p, c);
        };

        const results = await Promise.all(
            Array.from({ length: 5 }, (_, idx) =>
                appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devConcurrent", {
                    eventId: `evt-c-${idx + 1}`,
                    revision: 1,
                    op: "upsert",
                    bizDate: "2026-11-25",
                    recordedAt: `2026-11-25T11:0${idx}:00+08:00`,
                    updatedAt: `2026-11-25T11:0${idx}:00+08:00`,
                    module: "vehicles",
                    action: "fuel",
                    target: "car-1",
                    blockId: `2026112511000${idx}-bk0000${idx}`,
                    managedTextHash: sha256Hex(`c-${idx + 1}`),
                }),
            ),
        );

        expect(results.map((r) => r.seq)).toEqual([1, 2, 3, 4, 5]);
        const saved = JSON.parse(files.get("/data/storage/petal/siyuan-home/events/devConcurrent-2026-11.json")!);
        expect(saved).toHaveLength(5);
        expect(saved.map((x: any) => x.eventId)).toEqual(["evt-c-1", "evt-c-2", "evt-c-3", "evt-c-4", "evt-c-5"]);
    });

    it("7a. 回归（终审HOLD-2）：无 Web Locks 时双独立 JS realm 共享同一分片 barrier 竞争，写后冲突重读合并重试使两条事件 100% 落盘", async () => {
        vi.stubGlobal("navigator", {});
        const { transport, files } = makeMemoryDiaryTransport();
        const shardPath = "/data/storage/petal/siyuan-home/events/devDual-2026-11.json";

        vi.resetModules();
        const realm1 = await import("@/core/diary-envelope");
        vi.resetModules();
        const realm2 = await import("@/core/diary-envelope");

        const origGet = transport.getFileText.bind(transport);
        const origPut = transport.putFile.bind(transport);
        let initialReads = 0;
        let releaseInitialReads!: () => void;
        const initialReadBarrier = new Promise<void>((res) => {
            releaseInitialReads = res;
        });
        let putCount = 0;
        let releaseFirstPut!: () => void;
        const secondPutGate = new Promise<void>((res) => {
            releaseFirstPut = res;
        });

        transport.getFileText = async (p) => {
            if (p === shardPath && initialReads < 2) {
                initialReads++;
                if (initialReads === 2) releaseInitialReads();
                else await initialReadBarrier;
            }
            return origGet(p);
        };
        transport.putFile = async (p, c) => {
            putCount++;
            if (putCount === 1) {
                await origPut(p, c);
                // 在 realm1 完成 putFile 后、readback 前，先放行 realm2 覆写同一分片以制造真实跨 realm 写冲突
                await secondPutGate;
                return;
            }
            await origPut(p, c);
            if (putCount === 2) releaseFirstPut();
        };

        const [r1, r2] = await Promise.all([
            realm1.appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devDual", {
                eventId: "evt-realm-1",
                revision: 1,
                op: "upsert",
                bizDate: "2026-11-25",
                recordedAt: "2026-11-25T11:10:00+08:00",
                updatedAt: "2026-11-25T11:10:00+08:00",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261125111000-bk00001",
                managedTextHash: sha256Hex("r1"),
            }),
            realm2.appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devDual", {
                eventId: "evt-realm-2",
                revision: 1,
                op: "upsert",
                bizDate: "2026-11-25",
                recordedAt: "2026-11-25T11:11:00+08:00",
                updatedAt: "2026-11-25T11:11:00+08:00",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261125111100-bk00002",
                managedTextHash: sha256Hex("r2"),
            }),
        ]);

        expect(r1.count).toBeGreaterThanOrEqual(1);
        expect(r2.count).toBeGreaterThanOrEqual(1);
        const finalRecords = JSON.parse(files.get(shardPath)!);
        expect(finalRecords).toHaveLength(2);
        const finalEventIds = finalRecords.map((x: any) => x.eventId).sort();
        expect(finalEventIds).toEqual(["evt-realm-1", "evt-realm-2"]);
    });

    it("7b. 回归（终审HOLD-2）：同源 Web Locks 排队串行，双独立 realm 零冲突落盘且 seq 严格递增", async () => {
        vi.resetModules();
        const realm1 = await import("@/core/diary-envelope");
        vi.resetModules();
        const realm2 = await import("@/core/diary-envelope");

        const envLocks = makeMemoryDiaryTransport();
        const lockShardPath = "/data/storage/petal/siyuan-home/events/devWebLock-2026-11.json";
        await Promise.all([
            realm1.appendShardRecord(envLocks.transport, "/data/storage/petal/siyuan-home", "devWebLock", {
                eventId: "evt-wl-1",
                revision: 1,
                op: "upsert",
                bizDate: "2026-11-25",
                recordedAt: "2026-11-25T11:12:00+08:00",
                updatedAt: "2026-11-25T11:12:00+08:00",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261125111200-bk00001",
                managedTextHash: sha256Hex("wl1"),
            }),
            realm2.appendShardRecord(envLocks.transport, "/data/storage/petal/siyuan-home", "devWebLock", {
                eventId: "evt-wl-2",
                revision: 1,
                op: "upsert",
                bizDate: "2026-11-25",
                recordedAt: "2026-11-25T11:13:00+08:00",
                updatedAt: "2026-11-25T11:13:00+08:00",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261125111300-bk00002",
                managedTextHash: sha256Hex("wl2"),
            }),
        ]);
        const wlFinal = JSON.parse(envLocks.files.get(lockShardPath)!);
        expect(wlFinal).toHaveLength(2);
        expect(wlFinal.map((x: any) => x.seq)).toEqual([1, 2]);
    });

    it("7c. 回归（终审HOLD-2）：写后冲突重读合并重试超过 3 次上限严格 Fail-Closed 抛 DiaryReadbackVerificationError", async () => {
        vi.stubGlobal("navigator", {});
        const { transport, files } = makeMemoryDiaryTransport();
        const shardPath = "/data/storage/petal/siyuan-home/events/devRetryCap-2026-11.json";
        let n = 0;
        const origPut = transport.putFile.bind(transport);
        transport.putFile = async (p, c) => {
            await origPut(p, c);
            n++;
            // 每次写入后都被持续的并发外来事件覆写
            files.set(
                shardPath,
                JSON.stringify([{ eventId: `evt-interfering-${n}`, revision: 1, seq: n, op: "upsert" }], null, 2),
            );
        };

        await expect(
            appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devRetryCap", {
                eventId: "evt-target-cap",
                revision: 1,
                op: "upsert",
                bizDate: "2026-11-25",
                recordedAt: "2026-11-25T11:14:00+08:00",
                updatedAt: "2026-11-25T11:14:00+08:00",
                module: "vehicles",
                action: "fuel",
                target: "car-1",
                blockId: "20261125111400-bk00003",
                managedTextHash: sha256Hex("cap"),
            }),
        ).rejects.toThrow(DiaryReadbackVerificationError);
        expect(n).toBe(3);
    });

    it("8. 回归（R10-B）：reconcileDeviceShard upsert 与 patch 补写分支均先走 ensureXiaolvDiaryZone 落入折叠区，不裸调根末尾 appendBlock", async () => {
        installLvKitEncryptionFixture();
        const blocks = new Map<string, { id: string; rootId: string; type?: string; subType?: string; dom: string; text: string; attrs: Record<string, string>; afterId?: string }>();
        const files = new Map<string, string>();
        const insertedAfterIds: Array<{ previousID: string; blockId: string; op: string }> = [];
        const rootAppendedIds: string[] = [];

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
            async insertBlock(previousID, data, _dataType, parentID) {
                const mId = data.match(/data-node-id="([^"]+)"/)?.[1] || `blk-${blocks.size + 1}`;
                const attrs: Record<string, string> = {};
                for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
                const mText = data.match(/contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
                blocks.set(mId, {
                    id: mId,
                    rootId: parentID || "doc-today",
                    dom: data,
                    text: mText ? mText[1] : "",
                    attrs,
                    afterId: previousID,
                });
                insertedAfterIds.push({ previousID, blockId: mId, op: "insert" });
                return [{ doOperations: [{ id: mId, data }] }];
            },
            async appendBlock(parentID, data) {
                if (data.includes("小驴记录")) {
                    const zid = "20261126000000-zonehd1";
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
                const mId = data.match(/data-node-id="([^"]+)"/)?.[1] || `blk-root-${blocks.size + 1}`;
                rootAppendedIds.push(mId);
                return [{ doOperations: [{ id: mId, data }] }];
            },
            async updateBlock() {},
            async deleteBlock() {},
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
            async sql() { return []; },
            async getFileText(path) {
                const v = files.get(path);
                if (v === undefined) throw new Error("404");
                return v;
            },
            async putFile(path, content) { files.set(path, content); },
        };

        await appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devZone", {
            eventId: "evt-zone-upsert",
            revision: 1,
            op: "upsert",
            bizDate: "2026-11-26",
            recordedAt: "2026-11-26T08:00:00+08:00",
            updatedAt: "2026-11-26T08:00:00+08:00",
            module: "vehicles",
            action: "fuel",
            target: "car-1",
            blockId: "20261126080000-zup0001",
            managedText: "08:00 🚗 加油 ¥300",
            managedTextHash: sha256Hex("08:00 🚗 加油 ¥300"),
        });
        await appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devZone", {
            eventId: "evt-zone-patch",
            revision: 2,
            op: "patch",
            bizDate: "2026-11-26",
            recordedAt: "2026-11-26T08:05:00+08:00",
            updatedAt: "2026-11-26T08:05:00+08:00",
            module: "vehicles",
            action: "fuel",
            target: "car-1",
            blockId: "20261126080500-zpa0002",
            managedText: "08:05 🚗 补记加油 ¥280",
            managedTextHash: sha256Hex("08:05 🚗 补记加油 ¥280"),
        });

        const state = createReconcileEngineState({ autoBackfillOnMissing: false });
        const rec = await reconcileDeviceShard(state, transport, {
            storagePrefix: "/data/storage/petal/siyuan-home",
            deviceId: "devZone",
            shardMonth: "2026-11",
            ensureDiaryDoc: async () => "doc-today",
        });

        expect(rec.processed).toBe(2);
        expect(rootAppendedIds).toEqual([]);
        expect(blocks.get("20261126000000-zonehd1")?.attrs["custom-lv-diary-zone"]).toBe("1");
        expect(insertedAfterIds.map((x) => x.blockId)).toEqual(["20261126080000-zup0001", "20261126080500-zpa0002"]);
        expect(insertedAfterIds[0].previousID).toBe("20261126000000-zonehd1");
    });

    it("9a. 回归（msg#4208 HOLD）：折叠区 insertBlock 拒绝时严禁降级根末尾 appendBlock，且不推进 processed/appliedRevisions/syncCursors", async () => {
        installLvKitEncryptionFixture();
        const blocks = new Map<string, { id: string; rootId: string; type?: string; subType?: string; dom: string; text: string; attrs: Record<string, string> }>();
        const files = new Map<string, string>();
        const rejectedInserts: Array<{ previousID: string; data: string }> = [];
        const rootAppendedIds: string[] = [];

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
            async insertBlock(previousID, data) {
                rejectedInserts.push({ previousID, data });
                throw new Error("synthetic insert rejection");
            },
            async appendBlock(parentID, data) {
                if (data.includes("小驴记录")) {
                    const zid = "20261126000000-zonehd9a";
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
                const mId = data.match(/data-node-id="([^"]+)"/)?.[1] || `blk-root-${blocks.size + 1}`;
                const attrs = Object.fromEntries([...data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
                blocks.set(mId, { id: mId, rootId: parentID, dom: data, text: "", attrs });
                rootAppendedIds.push(mId);
                return [{ doOperations: [{ id: mId, data }] }];
            },
            async updateBlock() {},
            async deleteBlock() {},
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
            async sql() { return []; },
            async getFileText(path) {
                const v = files.get(path);
                if (v === undefined) throw new Error("404");
                return v;
            },
            async putFile(path, content) { files.set(path, content); },
        };

        await appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devZoneReject", {
            eventId: "evt-zone-reject-upsert",
            revision: 1,
            op: "upsert",
            bizDate: "2026-11-26",
            recordedAt: "2026-11-26T08:10:00+08:00",
            updatedAt: "2026-11-26T08:10:00+08:00",
            module: "vehicles",
            action: "fuel",
            target: "car-1",
            blockId: "20261126081000-zrj0001",
            managedText: "08:10 🚗 拒绝测试 ¥100",
            managedTextHash: sha256Hex("08:10 🚗 拒绝测试 ¥100"),
        });

        const state = createReconcileEngineState({ autoBackfillOnMissing: false });
        await expect(
            reconcileDeviceShard(state, transport, {
                storagePrefix: "/data/storage/petal/siyuan-home",
                deviceId: "devZoneReject",
                shardMonth: "2026-11",
                ensureDiaryDoc: async () => "doc-today",
            }),
        ).rejects.toThrow(DiaryReadbackVerificationError);

        expect(rejectedInserts).toHaveLength(1);
        expect(rootAppendedIds).toEqual([]);
        expect(state.appliedRevisions.size).toBe(0);
        expect(state.syncCursors["devZoneReject"]?.["2026-11"]).toBeUndefined();
        expect(blocks.has("20261126081000-zrj0001")).toBe(false);

        // patch 缺块补写分支同样在 insertBlock 返回非零码时禁止落根
        transport.insertBlock = async (previousID, data) => {
            rejectedInserts.push({ previousID, data });
            return { code: -1, msg: "kernel rejected" };
        };
        await appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devZoneRejectPatch", {
            eventId: "evt-zone-reject-patch",
            revision: 2,
            op: "patch",
            bizDate: "2026-11-26",
            recordedAt: "2026-11-26T08:12:00+08:00",
            updatedAt: "2026-11-26T08:12:00+08:00",
            module: "vehicles",
            action: "fuel",
            target: "car-1",
            blockId: "20261126081200-zrj0002",
            managedText: "08:12 🚗 补写拒绝 ¥120",
            managedTextHash: sha256Hex("08:12 🚗 补写拒绝 ¥120"),
        });
        await expect(
            reconcileDeviceShard(state, transport, {
                storagePrefix: "/data/storage/petal/siyuan-home",
                deviceId: "devZoneRejectPatch",
                shardMonth: "2026-11",
                ensureDiaryDoc: async () => "doc-today",
            }),
        ).rejects.toThrow(DiaryReadbackVerificationError);
        expect(rootAppendedIds).toEqual([]);
        expect(state.appliedRevisions.size).toBe(0);
        expect(state.syncCursors["devZoneRejectPatch"]?.["2026-11"]).toBeUndefined();
    });

    it("9b. 回归（msg#4208 HOLD）：回执缺 ID 且区内无块时显式失败不落根；区内已成块时按事件核对复用不双写，且保留 useDiaryZone=false 传统路径", async () => {
        installLvKitEncryptionFixture();
        const blocks = new Map<string, { id: string; rootId: string; type?: string; subType?: string; dom: string; text: string; attrs: Record<string, string> }>();
        const files = new Map<string, string>();
        const rootAppendedIds: string[] = [];
        let insertAttempts = 0;
        let commitEvenWithoutReceipt = false;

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
                insertAttempts++;
                if (commitEvenWithoutReceipt) {
                    const mId = data.match(/data-node-id="([^"]+)"/)?.[1] || `blk-${blocks.size + 1}`;
                    const attrs = Object.fromEntries([...data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
                    const mText = data.match(/contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
                    blocks.set(mId, {
                        id: mId,
                        rootId: parentID || "doc-today",
                        dom: data,
                        text: mText ? mText[1] : "",
                        attrs,
                    });
                }
                // 模拟内核回执缺失 ID（空数组）
                return [];
            },
            async appendBlock(parentID, data) {
                if (data.includes("小驴记录")) {
                    const zid = "20261126000000-zonehd9b";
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
                const mId = data.match(/data-node-id="([^"]+)"/)?.[1] || `blk-root-${blocks.size + 1}`;
                const attrs = Object.fromEntries([...data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
                blocks.set(mId, { id: mId, rootId: parentID, dom: data, text: "", attrs });
                rootAppendedIds.push(mId);
                return [{ doOperations: [{ id: mId, data }] }];
            },
            async updateBlock() {},
            async deleteBlock() {},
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
            async sql() { return []; },
            async getFileText(path) {
                const v = files.get(path);
                if (v === undefined) throw new Error("404");
                return v;
            },
            async putFile(path, content) { files.set(path, content); },
        };

        await appendShardRecord(transport, "/data/storage/petal/siyuan-home", "devReceipt", {
            eventId: "evt-receipt-missing",
            revision: 1,
            op: "upsert",
            bizDate: "2026-11-26",
            recordedAt: "2026-11-26T08:20:00+08:00",
            updatedAt: "2026-11-26T08:20:00+08:00",
            module: "vehicles",
            action: "fuel",
            target: "car-1",
            blockId: "20261126082000-zrc0001",
            managedText: "08:20 🚗 回执不明 ¥180",
            managedTextHash: sha256Hex("08:20 🚗 回执不明 ¥180"),
        });

        // 情形 1：回执缺 ID 且区内无块 → 抛错且绝不落根、不提交进度
        const state = createReconcileEngineState({ autoBackfillOnMissing: false });
        await expect(
            reconcileDeviceShard(state, transport, {
                storagePrefix: "/data/storage/petal/siyuan-home",
                deviceId: "devReceipt",
                shardMonth: "2026-11",
                ensureDiaryDoc: async () => "doc-today",
            }),
        ).rejects.toThrow(DiaryReadbackVerificationError);
        expect(rootAppendedIds).toEqual([]);
        expect(state.appliedRevisions.size).toBe(0);
        expect(state.syncCursors["devReceipt"]?.["2026-11"]).toBeUndefined();

        // 情形 2：回执缺 ID 但块已实际落入折叠区 → 按事件核对确认复用，不双写不落根，正常推进进度
        commitEvenWithoutReceipt = true;
        const recOk = await reconcileDeviceShard(state, transport, {
            storagePrefix: "/data/storage/petal/siyuan-home",
            deviceId: "devReceipt",
            shardMonth: "2026-11",
            ensureDiaryDoc: async () => "doc-today",
        });
        expect(recOk.processed).toBe(1);
        expect(rootAppendedIds).toEqual([]);
        expect(state.appliedRevisions.get("evt-receipt-missing")?.blockId).toBe("20261126082000-zrc0001");
        expect(state.syncCursors["devReceipt"]?.["2026-11"]?.ackedSeq).toBe(1);

        // 情形 3：显式 useDiaryZone: false 保留传统 appendBlock 路径，不触碰 insertBlock
        const beforeInserts = insertAttempts;
        const legacyRes = await writeDiaryEnvelopeDom(transport, {
            docId: "doc-today",
            blockId: "20261126082500-zlg0001",
            text: "08:25 🚗 传统路径 ¥90",
            attrs: {
                "custom-lv-source": "siyuan-home",
                "custom-lv-schema": "home-event-v2",
                "custom-lv-event-id": "evt-legacy-path",
                "custom-lv-revision": "1",
                "custom-lv-type": "event-log",
                "custom-lv-module": "vehicles",
                "custom-lv-action": "fuel",
                "custom-lv-target": "car-1",
                "custom-lv-biz-date": "2026-11-26",
                "custom-lv-recorded-at": "2026-11-26T08:25:00+08:00",
            },
            useDiaryZone: false,
        });
        expect(insertAttempts).toBe(beforeInserts);
        expect(legacyRes.zoneHeadingId).toBeUndefined();
        expect(rootAppendedIds).toContain("20261126082500-zlg0001");
    });
});
