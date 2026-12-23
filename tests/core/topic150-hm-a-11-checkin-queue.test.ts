/**
 * topic#150 HM-A-11（P1）：打卡桥联动持久重试队列、家务时区/唯一 externalRef、
 * 全成员记账、体征稳定 externalRef、5 处稳定幂等 operationKey 回归。
 */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, vi, afterEach } from "vitest";
import { setTransport } from "@/core/siyuan";
import * as ecosystemBridgeKit from "@/libs/ecosystem-bridge-kit";
import {
    CHECKIN_RETRY_QUEUE_NAME,
    deliverCheckinEventSafely,
    enqueueCheckinEvent,
    flushCheckinRetryQueue,
    loadCheckinRetryQueue,
} from "@/core/checkin-retry-queue";
import {
    saveQuickChoreRecord,
    saveQuickVitalRecord,
    stableQuickOperationKey,
} from "@/core/quick-event-saver";
import { RemindersController } from "@/core/hub/reminders-controller";
import { defaultRuntime } from "@/core/hub/runtime-store";
import { localDateKey } from "@/core/hub/rule";

function makeStore() {
    const store: Record<string, any> = {};
    const plugin: any = {
        runtime: {},
        i18nText: (k: string) => k,
        loadData: async (name: string) => (store[name] !== undefined ? JSON.parse(JSON.stringify(store[name])) : null),
        saveData: async (name: string, value: any) => {
            if (value === null || value === undefined) delete store[name];
            else store[name] = JSON.parse(JSON.stringify(value));
        },
    };
    return { store, plugin };
}

function makeQuickPlugin(store: Record<string, any>) {
    const plugin: any = {
        runtime: {},
        i18nText: (k: string) => k,
        loadData: async (name: string) => (store[name] !== undefined ? JSON.parse(JSON.stringify(store[name])) : null),
        saveData: async (name: string, value: any) => {
            if (value === null || value === undefined) delete store[name];
            else store[name] = JSON.parse(JSON.stringify(value));
        },
        settings: {
            members: [
                { id: "m1", avItemId: "av-m1", name: "甲" },
                { id: "m2", avItemId: "av-m2", name: "乙" },
                { id: "m3", avItemId: "av-m3", name: "丙" },
            ],
            dbRefs: {
                chores: { avId: "av-chores", columns: { name: "c-name", date: "c-dt", member: "c-mem", note: "c-note" } },
                health: {
                    avId: "av-health",
                    columns: { name: "c-name", category: "c-cat", member: "c-mem", status: "c-st", date: "c-dt", diagnosis: "c-diag" },
                },
            },
            checkinBindings: [
                { itemId: "habit-m1", memberId: "m1", metric: "count" },
                { itemId: "habit-m2", memberId: "m2", metric: "count" },
                { itemId: "habit-weight", memberId: "av-m1", metric: "bp" },
            ],
        },
    };
    return plugin;
}

function installSimpleTransport() {
    setTransport(async (url: string, body: any) => {
        if (url === "/api/av/renderAttributeView") {
            const isHealth = body?.id === "av-health";
            const columns = [
                { id: "c-name", name: "名称", type: "block" },
                { id: "c-cat", name: "分类", type: "select" },
                { id: "c-mem", name: "成员", type: "relation" },
                { id: "c-dt", name: "日期", type: "text" },
                { id: "c-diag", name: "诊断", type: "text" },
                { id: "c-st", name: "状态", type: "text" },
            ];
            const rows = isHealth
                ? [{
                    id: "row-health-m1",
                    cells: [
                        { keyID: "c-name", value: { type: "block", block: { id: "row-health-m1", content: "甲健康档案" } } },
                        { keyID: "c-cat", value: { type: "select", mSelect: [{ content: "checkup" }] } },
                        { keyID: "c-mem", value: { type: "relation", relation: { blockIDs: ["av-m1"] } } },
                    ],
                }]
                : [];
            return { code: 0, msg: "", data: { id: body?.id, view: { columns, rows, rowCount: rows.length } } };
        }
        if (url === "/api/av/setAttributeViewBlockAttr" || url === "/api/av/batchSetAttributeViewBlockAttrs") {
            return { code: 0, msg: "", data: null };
        }
        if (url === "/api/av/addAttributeViewBlocks") {
            return { code: 0, msg: "", data: [{ doOperations: [] }] };
        }
        if (url === "/api/query/sql") return { code: 0, msg: "", data: [] };
        if (url === "/api/block/getBlockDOM") return { code: 0, msg: "", data: null };
        if (url === "/api/attr/getBlockAttrs") return { code: 0, msg: "", data: {} };
        if (url === "/api/block/appendBlock" || url === "/api/block/updateBlock" || url === "/api/block/insertBlock") {
            return { code: 0, msg: "", data: [{ doOperations: [] }] };
        }
        return { code: 0, msg: "", data: null };
    });
}

const wait = (ms = 60) => new Promise((resolve) => setTimeout(resolve, ms));

afterEach(() => {
    setTransport(null);
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
});

describe("topic#150 HM-A-11 打卡联动重试队列与幂等", () => {
    it("桥返回 false / 抛错 → 事件持久化入队；flush 重试成功后清空且重试载荷不变", async () => {
        const { store, plugin } = makeStore();
        const spy = vi.spyOn(ecosystemBridgeKit, "logCheckinEventOutcome");
        const event = {
            itemId: "habit-1",
            value: 2,
            unit: "次",
            externalRef: "home:chores:chore-1:2026-12-20:00:30:m1:evt-1",
            note: "家务打卡：拖地",
            occurredAt: "2026-12-19T16:30:00.000Z",
        };
        spy.mockResolvedValueOnce({ state: "rejected", data: false } as any);
        expect(await deliverCheckinEventSafely(plugin, event)).toBe(false);
        let queued = store[CHECKIN_RETRY_QUEUE_NAME]?.events ?? [];
        expect(queued).toHaveLength(1);
        expect(queued[0]).toMatchObject({ ...event, attempts: 0 });
        expect(await loadCheckinRetryQueue(plugin)).toHaveLength(1);

        // 抛错同样入队；同一事件重复入队按 itemId+externalRef 去重
        spy.mockRejectedValueOnce(new Error("bridge timeout"));
        expect(await deliverCheckinEventSafely(plugin, { ...event, externalRef: "ref-2" })).toBe(false);
        spy.mockResolvedValueOnce({ state: "rejected", data: false } as any);
        expect(await deliverCheckinEventSafely(plugin, event)).toBe(false);
        queued = store[CHECKIN_RETRY_QUEUE_NAME]?.events ?? [];
        expect(queued).toHaveLength(2);
        expect(queued.map((e: any) => e.externalRef)).toEqual([event.externalRef, "ref-2"]);

        spy.mockReset();
        spy.mockResolvedValue({ state: "applied", data: true } as any);
        const res = await flushCheckinRetryQueue(plugin);
        expect(res).toEqual({ attempted: 2, succeeded: 2, remaining: 0 });
        expect(store[CHECKIN_RETRY_QUEUE_NAME]?.events ?? []).toHaveLength(0);
        expect(spy).toHaveBeenCalledTimes(2);
        expect(spy.mock.calls[0][0]).toMatchObject({
            itemId: event.itemId,
            value: event.value,
            unit: event.unit,
            externalRef: event.externalRef,
            note: event.note,
            occurredAt: event.occurredAt,
        });

        // flush 仍失败时保留事件并累计 attempts / lastError
        spy.mockReset();
        spy.mockResolvedValueOnce({ state: "rejected", data: false } as any).mockResolvedValueOnce({ state: "rejected", data: false } as any).mockResolvedValueOnce({ state: "applied", data: true } as any);
        await deliverCheckinEventSafely(plugin, { ...event, externalRef: "ref-3" });
        const failRes = await flushCheckinRetryQueue(plugin);
        expect(failRes).toEqual({ attempted: 1, succeeded: 0, remaining: 1 });
        const kept = store[CHECKIN_RETRY_QUEUE_NAME].events[0];
        expect(kept.externalRef).toBe("ref-3");
        expect(kept.attempts).toBe(1);
        expect(kept.lastError).toBe("bridge-false");
        const okRes = await flushCheckinRetryQueue(plugin);
        expect(okRes).toEqual({ attempted: 1, succeeded: 1, remaining: 0 });
        expect(store[CHECKIN_RETRY_QUEUE_NAME].events).toHaveLength(0);
    });

    it("HM-A-11 返工：flush 等待 attempt 期间 enqueue 新事件 B 不丢失；成功项不复活，失败项仅累计 attempts", async () => {
        const { store, plugin } = makeStore();
        const spy = vi.spyOn(ecosystemBridgeKit, "logCheckinEventOutcome");
        const eventA = {
            itemId: "habit-a",
            value: 1,
            unit: "次",
            externalRef: "home:chores:chore-a:2026-12-20:10:00:m1:evt-a",
            note: "事件A",
            occurredAt: "2026-12-20T02:00:00.000Z",
        };
        const eventB = {
            itemId: "habit-b",
            value: 2,
            unit: "次",
            externalRef: "home:chores:chore-b:2026-12-20:10:00:m2:evt-b",
            note: "事件B",
            occurredAt: "2026-12-20T02:05:00.000Z",
        };
        const waitUntilSpyCalled = async (times: number) => {
            for (let i = 0; i < 100 && spy.mock.calls.length < times; i++) {
                await new Promise((resolve) => setTimeout(resolve, 1));
            }
        };

        // 场景 1：A 成功，attempt 等待期间并发入队 B → B 必须保留且之后可被补写成功
        expect(await enqueueCheckinEvent(plugin, eventA)).toBe(true);
        let resolveA!: (v: any) => void;
        spy.mockImplementationOnce(() => new Promise<any>((resolve) => { resolveA = resolve; }));
        const flushing = flushCheckinRetryQueue(plugin);
        await waitUntilSpyCalled(1);
        expect(await enqueueCheckinEvent(plugin, eventB)).toBe(true);
        expect(store[CHECKIN_RETRY_QUEUE_NAME].events.map((e: any) => e.externalRef)).toEqual([eventA.externalRef, eventB.externalRef]);
        resolveA({ state: "applied", data: true });
        const res = await flushing;
        expect(res).toEqual({ attempted: 1, succeeded: 1, remaining: 1 });
        const afterSuccess = store[CHECKIN_RETRY_QUEUE_NAME].events;
        expect(afterSuccess.map((e: any) => e.externalRef)).toEqual([eventB.externalRef]);
        expect(afterSuccess[0]).toMatchObject({ ...eventB, attempts: 0 });
        // 成功项 A 不复活
        expect(afterSuccess.some((e: any) => e.externalRef === eventA.externalRef)).toBe(false);

        spy.mockReset();
        spy.mockResolvedValue({ state: "applied", data: true } as any);
        const flushB = await flushCheckinRetryQueue(plugin);
        expect(flushB).toEqual({ attempted: 1, succeeded: 1, remaining: 0 });
        expect(spy).toHaveBeenCalledTimes(1);
        expect(spy.mock.calls[0][0]).toMatchObject({ itemId: eventB.itemId, externalRef: eventB.externalRef });
        expect(store[CHECKIN_RETRY_QUEUE_NAME].events).toHaveLength(0);

        // 场景 2：A 失败、attempt 等待期间并发入队 B → A 仅 attempts+1，B 原样保留（attempts=0），随后可一起重试成功
        expect(await enqueueCheckinEvent(plugin, eventA)).toBe(true);
        spy.mockReset();
        let resolveFail!: (v: any) => void;
        spy.mockImplementationOnce(() => new Promise<any>((resolve) => { resolveFail = resolve; }));
        const flushing2 = flushCheckinRetryQueue(plugin);
        await waitUntilSpyCalled(1);
        expect(await enqueueCheckinEvent(plugin, eventB)).toBe(true);
        resolveFail({ state: "rejected", data: false });
        const resFail = await flushing2;
        expect(resFail).toEqual({ attempted: 1, succeeded: 0, remaining: 2 });
        const left = store[CHECKIN_RETRY_QUEUE_NAME].events;
        expect(left.map((e: any) => e.externalRef)).toEqual([eventA.externalRef, eventB.externalRef]);
        expect(left[0]).toMatchObject({ attempts: 1, lastError: "bridge-false" });
        expect(left[1]).toMatchObject({ ...eventB, attempts: 0 });

        spy.mockReset();
        spy.mockResolvedValue({ state: "applied", data: true } as any);
        const resAll = await flushCheckinRetryQueue(plugin);
        expect(resAll).toEqual({ attempted: 2, succeeded: 2, remaining: 0 });
        expect(store[CHECKIN_RETRY_QUEUE_NAME].events).toHaveLength(0);
    });

    it("家务打卡：全部成员逐一记账、occurredAt 时区正确、同日二次完成 externalRef 不重复", async () => {
        installSimpleTransport();
        const { store, plugin } = makeStore();
        const quickPlugin = makeQuickPlugin(store);
        const spy = vi.spyOn(ecosystemBridgeKit, "logCheckinEventOutcome").mockResolvedValue({ state: "applied", data: true } as any);

        await saveQuickChoreRecord({
            plugin: quickPlugin,
            date: "2026-12-20",
            time: "00:30",
            choreRowId: "chore-1",
            memberIds: ["m1", "m2", "m3"],
            points: 5,
            note: "拖地",
        });
        await wait();
        const firstPayloads = spy.mock.calls.map((c) => c[0] as any);
        // m3 未绑定打卡项 → 跳过；m1/m2 均记账
        expect(firstPayloads.map((p) => p.itemId).sort()).toEqual(["habit-m1", "habit-m2"]);
        const expectedOccurredAt = new Date(2026, 11, 20, 0, 30, 0).toISOString();
        const expectedLocal = new Date(2026, 11, 20, 0, 30, 0);
        for (const p of firstPayloads) {
            expect(p.occurredAt.slice(0, 16)).toBe(expectedOccurredAt.slice(0, 16));
            const actualLocal = new Date(p.occurredAt);
            expect([
                actualLocal.getFullYear(), actualLocal.getMonth(), actualLocal.getDate(),
                actualLocal.getHours(), actualLocal.getMinutes(),
            ]).toEqual([
                expectedLocal.getFullYear(), expectedLocal.getMonth(), expectedLocal.getDate(),
                expectedLocal.getHours(), expectedLocal.getMinutes(),
            ]);
            expect(p.value).toBe(5);
            expect(p.unit).toBe("分");
            expect(p.note).toBe("家务打卡：拖地");
            expect(p.externalRef).toMatch(/^home:chores:chore-1:2026-12-20:00:30:m[12]:[^:]+$/);
        }
        expect(firstPayloads[0].externalRef).not.toBe(firstPayloads[1].externalRef);

        // 同日同时间第二次完成 → externalRef 必须不同，不被打卡侧去重吞掉
        spy.mockClear();
        await saveQuickChoreRecord({
            plugin: quickPlugin,
            date: "2026-12-20",
            time: "00:30",
            choreRowId: "chore-1",
            memberIds: ["m1"],
            points: 2,
            note: "拖地",
        });
        await wait();
        expect(spy).toHaveBeenCalledTimes(1);
        const second = spy.mock.calls[0][0] as any;
        expect(second.externalRef).not.toBe(firstPayloads.find((p) => p.itemId === "habit-m1").externalRef);
        expect(second.externalRef).toMatch(/^home:chores:chore-1:2026-12-20:00:30:m1:[^:]+$/);
        expect(plugin).toBeDefined();
    });

    it("体征打卡：externalRef 绑定稳定事件 ID 而非可变时间戳，失败入队重试沿用同一 externalRef", async () => {
        installSimpleTransport();
        const { store } = makeStore();
        const quickPlugin = makeQuickPlugin(store);
        const spy = vi.spyOn(ecosystemBridgeKit, "logCheckinEventOutcome").mockResolvedValueOnce({ state: "rejected", data: false } as any);

        await saveQuickVitalRecord({
            plugin: quickPlugin,
            date: "2026-12-25",
            time: "08:30",
            memberId: "av-m1",
            metricType: "bp",
            sys: 120,
            dia: 80,
            pulse: 72,
        });
        await wait();
        expect(spy).toHaveBeenCalledTimes(1);
        const first = spy.mock.calls[0][0] as any;
        expect(first.itemId).toBe("habit-weight");
        expect(first.externalRef).toMatch(/^home:health:row-health-m1:bp:[A-Za-z0-9-]+$/);
        expect(first.externalRef).not.toMatch(/\.\d{3}Z$/);
        expect(first.occurredAt.slice(0, 16)).toBe(new Date(2026, 11, 25, 8, 30, 0).toISOString().slice(0, 16));

        const queued = store[CHECKIN_RETRY_QUEUE_NAME]?.events ?? [];
        expect(queued).toHaveLength(1);
        expect(queued[0].externalRef).toBe(first.externalRef);
        expect(queued[0].occurredAt).toBe(first.occurredAt);

        // 桥恢复后重试：沿用队列中的 externalRef/occurredAt，不因重试时刻变化产生重复记录
        spy.mockReset();
        spy.mockResolvedValue({ state: "applied", data: true } as any);
        const res = await flushCheckinRetryQueue(quickPlugin);
        expect(res).toEqual({ attempted: 1, succeeded: 1, remaining: 0 });
        expect(spy).toHaveBeenCalledTimes(1);
        expect(spy.mock.calls[0][0]).toMatchObject({
            itemId: first.itemId,
            externalRef: first.externalRef,
            occurredAt: first.occurredAt,
            note: first.note,
            value: first.value,
            unit: first.unit,
        });
        expect(store[CHECKIN_RETRY_QUEUE_NAME].events).toHaveLength(0);
    });

    it("提醒完成联动打卡失败：同样持久化入队，桥恢复后 flush 补记", async () => {
        const store: Record<string, any> = {};
        const plugin: any = {
            runtime: defaultRuntime(),
            i18nText: (k: string) => k,
            settings: { members: [], checkinBindings: [{ itemId: "habit-rem", memberId: "m-1" }] },
            loadData: async (n: string) => (store[n] !== undefined ? JSON.parse(JSON.stringify(store[n])) : null),
            saveData: async (n: string, v: any) => { store[n] = JSON.parse(JSON.stringify(v)); },
            notifyHubChanged: vi.fn(async () => undefined),
        };
        const spy = vi.spyOn(ecosystemBridgeKit, "logCheckinEventOutcome").mockResolvedValueOnce({ state: "rejected", data: false } as any);
        const controller = new RemindersController(plugin);
        const reminder = {
            id: "row-rem-1::health.followup",
            rowId: "row-rem-1",
            moduleId: "health",
            memberId: "m-1",
            title: "复诊",
            dueDate: "2026-12-20",
            ruleKey: "followup",
        };
        await controller.complete(reminder);
        expect(spy).toHaveBeenCalledTimes(1);
        const queued = store[CHECKIN_RETRY_QUEUE_NAME]?.events ?? [];
        expect(queued).toHaveLength(1);
        expect(queued[0]).toMatchObject({
            itemId: "habit-rem",
            externalRef: `home:health:row-rem-1:${localDateKey(new Date())}`,
        });

        spy.mockReset();
        spy.mockResolvedValue({ state: "applied", data: true } as any);
        const res = await flushCheckinRetryQueue(plugin);
        expect(res).toEqual({ attempted: 1, succeeded: 1, remaining: 0 });
        expect(spy).toHaveBeenCalledTimes(1);
        expect(spy.mock.calls[0][0]).toMatchObject({
            itemId: "habit-rem",
            externalRef: queued[0].externalRef,
            note: queued[0].note,
        });
    });

    it("5 处 operationKey 改用稳定幂等键（源码守卫 + 载荷确定性）", () => {
        const a = stableQuickOperationKey("quick:shop", {
            name: "纯牛奶",
            time: "09:30",
            fields: { qty: 2, date: "2026-12-20", category: "food_sh" },
        });
        const b = stableQuickOperationKey("quick:shop", {
            fields: { category: "food_sh", date: "2026-12-20", qty: 2 },
            time: "09:30",
            name: "纯牛奶",
        });
        expect(a).toBe(b);
        expect(a).toMatch(/^quick:shop:[0-9a-f]{24}$/);
        expect(a).not.toBe(stableQuickOperationKey("quick:shop", {
            name: "纯牛奶",
            time: "09:30",
            fields: { qty: 3, date: "2026-12-20", category: "food_sh" },
        }));

        const src = fs.readFileSync(path.resolve(__dirname, "../../src/core/quick-event-saver.ts"), "utf8");
        expect(src.match(/operationKey:\s*stableQuickOperationKey\(/g)?.length).toBe(5);
        expect(src).not.toContain("Math.random().toString(36)");
        expect(src).not.toMatch(/operationKey:\s*`[^`]*Date\.now/);
        // 家务 occurredAt 不再把本地时间硬拼 Z
        expect(src).not.toMatch(/occurredAt:\s*`\$\{date\}T\$\{time/);
        expect(src).toContain("composeLifelogIsoAt(date, choreTimeKey)");
    });
});
