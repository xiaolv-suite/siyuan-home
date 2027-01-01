/**
 * W3 四原语接入 home（小驴管家）回归：
 * 1. 宿主只读态写守卫（kit isHostReadOnly / bounded-log）；
 * 2. 日记隔离索引有界裁剪（20 条，newest-first，按 recordedAt）；
 * 3. 打卡重试队列有界裁剪（200 条，oldest-first，按 enqueuedAt/lastAttemptAt）；
 * 4. 同步对账诊断内存队列有界裁剪（20 条，oldest-first，按 at）。
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
    setTransport,
    request,
    post,
    HostReadOnlyWriteBlockedError,
    isHostReadOnlyWriteBlocked,
    isKernelError,
    isWriteResultUnknown,
    formatUserKernelError,
} from "@/core/siyuan-transport";
import {
    createNotebook,
    createDocWithMd,
    removeDoc,
    setBlockAttrs,
    batchSetBlockAttrs,
    deleteBlock,
    insertBlock,
    appendBlock,
    appendBlockDom,
    updateBlock,
    updateBlockDom,
    foldBlock,
    putFileText,
    syncAttributeViewColumnOptions,
    createAndBindAttributeView,
} from "@/core/siyuan";
import { uploadAsset } from "@/core/siyuan-asset-ocr";
import { assertStudyWriteAllowed, StudyWriteBlockedError } from "@/core/study/study-write-guard";
import { writeRowLogToEntityDoc } from "@/core/rowlog";
import { syncEntityDocSummary } from "@/core/entity-doc-binding";
import { appendDoneMemoToDailyNote } from "@/core/doc-sync";
import { recordHighFrequencyDiaryEvent } from "@/core/diary-envelope";
import {
    DIARY_QUARANTINE_LIMIT,
    normalizeDiaryQuarantineStore,
    quarantineEntriesFromSyncFailures,
    persistDiaryQuarantineFromFailures,
    listDiaryQuarantineEntries,
} from "@/core/diary-quarantine";
import {
    CHECKIN_RETRY_QUEUE_NAME,
    loadCheckinRetryQueue,
    enqueueCheckinEvent,
    flushCheckinRetryQueue,
} from "@/core/checkin-retry-queue";
import * as ecosystemBridgeKit from "@/libs/ecosystem-bridge-kit";
import {
    clearSyncReconcileFailures,
    getSyncReconcileFailures,
    recordSyncReconcileFailure,
} from "@/core/sync-reconcile-diagnostics";

const g = globalThis as any;
const ORIGINAL_SIYUAN = g.siyuan;
const ORIGINAL_IS_READONLY = g.isReadOnly;
const ORIGINAL_IS_PUBLISH = g.isPublish;
const ORIGINAL_IS_ADMIN = g.isAdmin;

function restoreHostGlobals() {
    if (ORIGINAL_SIYUAN === undefined) delete g.siyuan;
    else g.siyuan = ORIGINAL_SIYUAN;
    if (ORIGINAL_IS_READONLY === undefined) delete g.isReadOnly;
    else g.isReadOnly = ORIGINAL_IS_READONLY;
    if (ORIGINAL_IS_PUBLISH === undefined) delete g.isPublish;
    else g.isPublish = ORIGINAL_IS_PUBLISH;
    if (ORIGINAL_IS_ADMIN === undefined) delete g.isAdmin;
    else g.isAdmin = ORIGINAL_IS_ADMIN;
}

function installReadOnlyHost(signal: Record<string, unknown>) {
    restoreHostGlobals();
    for (const [k, v] of Object.entries(signal)) {
        if (k === "siyuan") g.siyuan = v;
        else g[k] = v;
    }
}

function expectBlockedError(err: unknown): HostReadOnlyWriteBlockedError {
    expect(err).toBeInstanceOf(HostReadOnlyWriteBlockedError);
    const e = err as HostReadOnlyWriteBlockedError;
    expect(e.name).toBe("HostReadOnlyWriteBlockedError");
    expect(e.code).toBe(-403);
    expect(e.kernelMsg).toContain("只读");
    expect(isHostReadOnlyWriteBlocked(e)).toBe(true);
    expect(isKernelError(e)).toBe(true);
    expect(isWriteResultUnknown(e)).toBe(false);
    return e;
}

beforeEach(() => {
    setTransport(null);
});

afterEach(() => {
    setTransport(null);
    restoreHostGlobals();
    vi.useRealTimers();
    vi.restoreAllMocks();
});

describe("T-W3-13 宿主只读写入守卫（isHostReadOnly）", () => {
    it("只读信号矩阵：isReadOnly / isPublish / 非管理员 / config.readonly 全部拦截写端点", async () => {
        const signals: Array<Record<string, unknown>> = [
            { siyuan: { isReadOnly: true } },
            { siyuan: { isPublish: true } },
            { isAdmin: false },
            { siyuan: { isAdmin: false } },
            { siyuan: { config: { readonly: true } } },
            { siyuan: { config: { isAdmin: false } } },
        ];
        for (const signal of signals) {
            installReadOnlyHost(signal);
            const transportMock = vi.fn();
            setTransport(transportMock);
            let error: unknown;
            try {
                await post("/api/block/appendBlock", { parentID: "doc-1", data: "x" });
            } catch (err) {
                error = err;
            }
            expectBlockedError(error);
            expect(transportMock).not.toHaveBeenCalled();
        }
    });

    it("写封装入口全部 blocked，且不触达底层 transport；读端点放行", async () => {
        installReadOnlyHost({ siyuan: { isReadOnly: true } });
        const transportMock = vi.fn(async () => ({ code: 0, msg: "", data: { ok: true } }));
        setTransport(transportMock);

        const writes: Array<[string, () => Promise<unknown>]> = [
            ["createNotebook", () => createNotebook("nb")],
            ["createDocWithMd", () => createDocWithMd("nb", "/p", "# hi")],
            ["removeDoc", () => removeDoc("nb", "/p.sy")],
            ["setBlockAttrs", () => setBlockAttrs("blk", { a: "1" })],
            ["batchSetBlockAttrs", () => batchSetBlockAttrs([{ id: "blk", attrs: { a: "1" } }])],
            ["deleteBlock", () => deleteBlock("blk")],
            ["insertBlock", () => insertBlock("blk", "x")],
            ["appendBlock", () => appendBlock("blk", "x")],
            ["appendBlockDom", () => appendBlockDom("blk", "<p>x</p>")],
            ["updateBlock", () => updateBlock("blk", "x")],
            ["updateBlockDom", () => updateBlockDom("blk", "<p>x</p>")],
            ["foldBlock", () => foldBlock("blk")],
            ["putFileText", () => putFileText("/data/storage/petal/siyuan-home/a.json", "{}")],
            ["syncAttributeViewColumnOptions", () => syncAttributeViewColumnOptions("av", "key", ["a", "b"])],
            ["createAndBindAttributeView", () => createAndBindAttributeView("doc-1", "seed")],
            ["uploadAsset", () => uploadAsset({} as any)],
            ["request-write", () => request("/api/filetree/createDocWithMd", { notebook: "nb", path: "/p", markdown: "" })],
        ];
        for (const [name, run] of writes) {
            let error: unknown;
            try {
                await run();
            } catch (err) {
                error = err;
            }
            expect(error, `${name} should be blocked`).toBeInstanceOf(HostReadOnlyWriteBlockedError);
            expectBlockedError(error);
        }
        expect(transportMock).not.toHaveBeenCalled();

        // 读端点与 allowlist 非写端点不被拦截
        const sqlRes = await request("/api/query/sql", { stmt: "SELECT 1" });
        expect(sqlRes).toEqual({ ok: true });
        await post("/api/asset/ocr", { path: "/assets/a.png" });
        expect(transportMock).toHaveBeenCalledWith(
            "/api/query/sql",
            { stmt: "SELECT 1" },
            expect.anything(),
        );
        expect(transportMock).toHaveBeenCalledWith(
            "/api/asset/ocr",
            { path: "/assets/a.png" },
            expect.anything(),
        );
    });

    it("只读解除后请求正常放行，且错误提示为明确中文 blocked", async () => {
        restoreHostGlobals();
        const transportMock = vi.fn(async () => ({ code: 0, msg: "", data: { inserted: true } }));
        setTransport(transportMock);
        const data = await request("/api/block/insertBlock", { parentID: "doc-1", data: "x" });
        expect(data).toEqual({ inserted: true });
        expect(transportMock).toHaveBeenCalledTimes(1);

        installReadOnlyHost({ siyuan: { isPublish: true } });
        let error: unknown;
        try {
            await post("/api/block/insertBlock", { parentID: "doc-1", data: "x" });
        } catch (err) {
            error = err;
        }
        const blocked = expectBlockedError(error);
        expect(formatUserKernelError(blocked)).toContain("只读");
    });

    it("study-write-guard 默认走 isHostReadOnly()（含发布/配置只读），保留 deps.isReadOnly 注入", async () => {
        const REF = {
            avId: "av-scores",
            avBlockId: "blk-scores",
            docId: "doc-scores",
            notebook: "nb-1",
            columns: { name: "k-name", member: "k-member", date: "k-date", subject: "k-subject" },
        };
        const plugin = {
            settings: { dbRefs: { "study-scores": REF } },
            runtime: {},
        };
        const noIoDeps = {
            listNotebooks: (async () => { throw new Error("should not IO"); }) as any,
            sql: (async () => { throw new Error("should not IO"); }) as any,
            assertAvRefBound: (async () => { throw new Error("should not IO"); }) as any,
            assertSameEncryptionBoundary: (async () => { throw new Error("should not IO"); }) as any,
        };

        for (const signal of [
            { siyuan: { isReadOnly: true } },
            { siyuan: { isPublish: true } },
            { siyuan: { isAdmin: false } },
            { siyuan: { config: { readonly: true } } },
        ]) {
            installReadOnlyHost(signal);
            let error: unknown;
            try {
                await assertStudyWriteAllowed({
                    plugin,
                    moduleId: "study-scores",
                    dbRef: REF,
                    memberAvItemId: "row-a",
                    deps: noIoDeps,
                });
            } catch (err) {
                error = err;
            }
            expect(error).toBeInstanceOf(StudyWriteBlockedError);
            expect((error as StudyWriteBlockedError).code).toBe("read-only");
        }

        // deps.isReadOnly 注入仍然优先于宿主默认探测
        installReadOnlyHost({ siyuan: { isReadOnly: true } });
        const target = await assertStudyWriteAllowed({
            plugin,
            moduleId: "study-scores",
            dbRef: REF,
            memberAvItemId: "row-a",
            deps: {
                isReadOnly: () => false,
                sql: (async () => [{ box: "nb-1" }]) as any,
                assertAvRefBound: (async () => ({ avId: "av-scores", avBlockId: "blk-scores", dom: "" })) as any,
                assertSameEncryptionBoundary: (async () => ({ notebookId: "nb-1", encrypted: false })) as any,
                listNotebooks: (async () => [{ id: "nb-1", name: "普通本", closed: false, encrypted: false }]) as any,
            },
        });
        expect(target.box).toBe("nb-1");
    });

    it("doc-sync / rowlog / entity-doc-binding / diary-envelope 只读均返回明确 blocked 而非静默失败", async () => {
        installReadOnlyHost({ siyuan: { isReadOnly: true } });
        const transportMock = vi.fn(async () => ({ code: 0, msg: "", data: {} }));
        setTransport(transportMock);

        // doc-sync：明确返回错误信息而不是空 ok:false
        const memoRes = await appendDoneMemoToDailyNote(undefined, { title: "测试备忘" });
        expect(memoRes.ok).toBe(false);
        expect(memoRes.error).toContain("只读");

        // rowlog：写实体文档属性直接抛出 blocked
        let rowlogErr: unknown;
        try {
            await writeRowLogToEntityDoc("doc-1", { at: "2026-12-30T00:00:00.000Z", action: "add" } as any);
        } catch (err) {
            rowlogErr = err;
        }
        expectBlockedError(rowlogErr);

        // entity-doc-binding：读取子块后更新受控摘要区抛 blocked（不吞成 false）
        setTransport(async (url: string) => {
            if (url === "/api/block/getChildBlocks") {
                return {
                    code: 0,
                    msg: "",
                    data: [{ id: "summary-1", type: "p", ial: 'custom-lv-zone="summary"' }],
                };
            }
            return { code: 0, msg: "", data: {} };
        });
        let bindingErr: unknown;
        try {
            await syncEntityDocSummary({
                moduleId: "medicine",
                docId: "doc-1",
                title: "拖地",
                row: { id: "row-1", cells: {} } as any,
                columns: {},
            });
        } catch (err) {
            bindingErr = err;
        }
        expectBlockedError(bindingErr);

        // diary-envelope：高频事件入口直接 blocked
        let diaryErr: unknown;
        try {
            await recordHighFrequencyDiaryEvent({ loadData: async () => null, saveData: async () => {} } as any, {
                module: "chores",
                action: "done",
                target: "row-1",
                text: "拖地",
            });
        } catch (err) {
            diaryErr = err;
        }
        expectBlockedError(diaryErr);
    });

    it("只读不影响 plugin.saveData（隔离索引持久化照常落盘）", async () => {
        installReadOnlyHost({ siyuan: { isReadOnly: true } });
        const memory = new Map<string, unknown>();
        const plugin = {
            loadData: vi.fn(async (key: string) => structuredClone(memory.get(key) ?? null)),
            saveData: vi.fn(async (key: string, value: unknown) => {
                memory.set(key, structuredClone(value));
            }),
        };
        const entries = await persistDiaryQuarantineFromFailures(plugin, [{
            stage: "sync.reconcile-shard",
            at: "2026-12-30T01:00:00.000Z",
            message: "[DIARY-SHARD-CORRUPT] Shard /data/events/dev-1.json is not valid JSON",
        }]);
        expect(entries).toHaveLength(1);
        expect(plugin.saveData).toHaveBeenCalledTimes(1);
        expect(await listDiaryQuarantineEntries(plugin)).toHaveLength(1);
    });
});

describe("T-W3-13 bounded-log：隔离索引 / 打卡重试队列 / 同步诊断", () => {
    it("normalizeDiaryQuarantineStore：去重后按 recordedAt newest-first 裁剪到 20 条", () => {
        const rawEntries = Array.from({ length: 30 }, (_, i) => ({
            path: `/data/events/dev-${i}.json`,
            code: "DIARY_SHARD_CORRUPT",
            reason: `bad-${i}`,
            stage: "sync.reconcile-shard",
            recordedAt: new Date(Date.UTC(2026, 11, 1, 0, 0, i)).toISOString(),
        }));
        // 重复项与倒序输入验证去重 + 按时间排序
        const store = normalizeDiaryQuarantineStore({
            schemaVersion: 1,
            entries: [...rawEntries].reverse().concat(rawEntries[0]),
        });
        expect(store.entries).toHaveLength(DIARY_QUARANTINE_LIMIT);
        expect(store.entries[0].path).toBe("/data/events/dev-29.json");
        expect(store.entries[0].recordedAt).toBe("2026-12-01T00:00:29.000Z");
        expect(store.entries[19].path).toBe("/data/events/dev-10.json");
        const paths = new Set(store.entries.map((e) => e.path));
        expect(paths.size).toBe(20);
    });

    it("quarantineEntriesFromSyncFailures：追加/合并路径统一裁剪到 20 条且保留最新", async () => {
        const failures = Array.from({ length: 25 }, (_, i) => ({
            stage: "sync.reconcile-shard",
            at: new Date(Date.UTC(2026, 11, 1, 0, 0, i)).toISOString(),
            message: `[DIARY-SHARD-CORRUPT] Shard /tmp/events/d-${i}.json is not a JSON array`,
        }));
        const trimmed = quarantineEntriesFromSyncFailures(failures as any);
        expect(trimmed).toHaveLength(DIARY_QUARANTINE_LIMIT);
        expect(trimmed[0].path).toBe("/tmp/events/d-24.json");
        expect(trimmed[19].path).toBe("/tmp/events/d-5.json");

        // 合并路径：已有 20 条旧记录 + 1 条新记录 → 仍为 20 条，最旧被裁掉，新记录排最前
        const memory = new Map<string, unknown>();
        const plugin = {
            loadData: vi.fn(async (key: string) => structuredClone(memory.get(key) ?? null)),
            saveData: vi.fn(async (key: string, value: unknown) => {
                memory.set(key, structuredClone(value));
            }),
        };
        await persistDiaryQuarantineFromFailures(plugin, failures.slice(0, 20) as any);
        const merged = await persistDiaryQuarantineFromFailures(plugin, [{
            stage: "sync.reconcile-shard",
            at: "2026-12-02T00:00:00.000Z",
            message: "[DIARY-SHARD-CORRUPT] Shard /tmp/events/d-new.json is not a JSON array",
        }] as any);
        expect(merged).toHaveLength(DIARY_QUARANTINE_LIMIT);
        expect(merged[0].path).toBe("/tmp/events/d-new.json");
        expect(merged.some((e) => e.path === "/tmp/events/d-0.json")).toBe(false);
        expect(merged.some((e) => e.path === "/tmp/events/d-19.json")).toBe(true);
        expect((memory.get("diary-quarantine-index.json") as any).entries).toHaveLength(20);
    });

    it("checkin-retry-queue：load/enqueue 按 enqueuedAt oldest-first 保留最新 200 条并保留重试字段", async () => {
        const makeEvent = (i: number) => ({
            itemId: `item-${i}`,
            externalRef: `ref-${i}`,
            enqueuedAt: new Date(Date.UTC(2020, 0, 1, 0, 0, 0) + i * 1000).toISOString(),
            attempts: i,
            lastAttemptAt: new Date(Date.UTC(2020, 0, 2, 0, 0, 0) + i * 1000).toISOString(),
            lastError: `err-${i}`,
            value: i,
            unit: "次",
            note: `note-${i}`,
        });
        const stored = { version: 1, events: Array.from({ length: 250 }, (_, i) => makeEvent(i)) };

        // load 路径
        const plugin: any = {
            loadData: vi.fn(async () => structuredClone(stored)),
            saveData: vi.fn(async () => {}),
        };
        const loaded = await loadCheckinRetryQueue(plugin);
        expect(loaded).toHaveLength(200);
        expect(loaded[0].externalRef).toBe("ref-50");
        expect(loaded[199].externalRef).toBe("ref-249");
        expect(loaded[0]).toMatchObject({ attempts: 50, lastError: "err-50", value: 50, unit: "次", note: "note-50" });
        expect(loaded[0].lastAttemptAt).toBe(makeEvent(50).lastAttemptAt);

        // enqueue 路径：已有 200 条旧事件 + 新事件 → 仍为 200 条，淘汰最旧，新事件在尾部
        const memory = new Map<string, unknown>();
        memory.set(CHECKIN_RETRY_QUEUE_NAME, {
            version: 1,
            events: Array.from({ length: 200 }, (_, i) => makeEvent(i)),
        });
        const enqueuePlugin: any = {
            loadData: vi.fn(async (key: string) => structuredClone(memory.get(key) ?? null)),
            saveData: vi.fn(async (key: string, value: unknown) => {
                memory.set(key, structuredClone(value));
            }),
        };
        const ok = await enqueueCheckinEvent(enqueuePlugin, {
            itemId: "item-new",
            externalRef: "ref-new",
            value: 9,
            unit: "次",
            note: "新事件",
        });
        expect(ok).toBe(true);
        const saved = (memory.get(CHECKIN_RETRY_QUEUE_NAME) as any).events;
        expect(saved).toHaveLength(200);
        expect(saved[0].externalRef).toBe("ref-1");
        expect(saved[199]).toMatchObject({ externalRef: "ref-new", attempts: 0, value: 9, unit: "次", note: "新事件" });
        expect(saved.some((e: any) => e.externalRef === "ref-0")).toBe(false);

        // 去重语义保持：同 itemId+externalRef 不重复入队
        const dup = await enqueueCheckinEvent(enqueuePlugin, {
            itemId: "item-new",
            externalRef: "ref-new",
            value: 9,
            unit: "次",
            note: "新事件",
        });
        expect(dup).toBe(true);
        expect((memory.get(CHECKIN_RETRY_QUEUE_NAME) as any).events).toHaveLength(200);
    });

    it("checkin-retry-queue：flush 锁内合并裁剪保持 200 上限并保留 attempts/lastError/lastAttemptAt", async () => {
        const events = Array.from({ length: 200 }, (_, i) => ({
            itemId: `item-${i}`,
            externalRef: `ref-${i}`,
            enqueuedAt: new Date(Date.UTC(2020, 0, 1, 0, 0, 0) + i * 1000).toISOString(),
            attempts: 2,
            lastError: "old-err",
            value: i,
            unit: "次",
        }));
        const memory = new Map<string, unknown>([[CHECKIN_RETRY_QUEUE_NAME, { version: 1, events }]]);
        const plugin: any = {
            loadData: vi.fn(async (key: string) => structuredClone(memory.get(key) ?? null)),
            saveData: vi.fn(async (key: string, value: unknown) => {
                memory.set(key, structuredClone(value));
            }),
        };
        const spy = vi.spyOn(ecosystemBridgeKit, "logCheckinEventOutcome");
        spy.mockImplementation(async (arg: any) => {
            if (arg?.externalRef === "ref-0") return { state: "applied", data: true } as any;
            if (arg?.externalRef === "ref-1") return { state: "unknown", message: "bridge-timeout" } as any;
            return { state: "applied", data: true } as any;
        });
        const res = await flushCheckinRetryQueue(plugin);
        expect(res).toEqual({ attempted: 200, succeeded: 199, remaining: 1 });
        const saved = (memory.get(CHECKIN_RETRY_QUEUE_NAME) as any).events;
        expect(saved).toHaveLength(1);
        expect(saved[0]).toMatchObject({
            externalRef: "ref-1",
            attempts: 3,
            lastError: "bridge-timeout",
            value: 1,
            unit: "次",
        });
        expect(typeof saved[0].lastAttemptAt).toBe("string");

        // 下一轮成功清空并取消重试定时器
        spy.mockResolvedValue({ state: "applied", data: true } as any);
        const okRes = await flushCheckinRetryQueue(plugin);
        expect(okRes).toEqual({ attempted: 1, succeeded: 1, remaining: 0 });
        expect((memory.get(CHECKIN_RETRY_QUEUE_NAME) as any).events).toHaveLength(0);
    });

    it("sync-reconcile-diagnostics：内存失败队列按 at oldest-first 保留最近 20 条", () => {
        vi.useFakeTimers({ toFake: ["Date"] });
        vi.spyOn(console, "warn").mockImplementation(() => {});
        clearSyncReconcileFailures();
        const base = Date.UTC(2026, 11, 1, 0, 0, 0);
        for (let i = 0; i < 25; i++) {
            vi.setSystemTime(new Date(base + i * 1000));
            recordSyncReconcileFailure(`stage.${i}`, new Error(`err-${i}`));
        }
        const all = getSyncReconcileFailures();
        expect(all).toHaveLength(20);
        expect(all[0].stage).toBe("stage.5");
        expect(all[19].stage).toBe("stage.24");
        expect(all.map((e) => e.at)).toEqual(
            Array.from({ length: 20 }, (_, idx) => new Date(base + (idx + 5) * 1000).toISOString()),
        );
        clearSyncReconcileFailures();
    });
});
