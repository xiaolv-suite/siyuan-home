import { afterEach, describe, expect, it, vi } from "vitest";
import {
    getCardsSessionResultReadonly,
    hasCardsCapability,
    queryCardsReadonly,
    subscribeCardsSessionEnded,
} from "../src/core/cardsReadonlyBridge";

describe("T-P2-01 exam cards read-only bridge", () => {
    afterEach(() => {
        delete (globalThis as any).xiaolvCards;
        delete (globalThis as any).lvCards;
    });

    it("hasCapability 缺失时全部降级为 null/空取消函数", async () => {
        expect(hasCardsCapability("queryCards")).toBe(false);
        expect(await queryCardsReadonly({ docID: "doc-1" })).toBeNull();
        expect(await getCardsSessionResultReadonly("s-1")).toBeNull();
        const off = subscribeCardsSessionEnded(() => {});
        expect(typeof off).toBe("function");
        off();
    });

    it("queryCards/getSessionResult 走 hasCapability 协商并只返回只读最小字段", async () => {
        const queryCards = vi.fn(async () => ({ ok: true, data: { items: [{ id: "c-1", front: "题干", state: "new", due: null }, { id: "" }] } }));
        const getSessionResult = vi.fn(async (id: string) => ({ ok: true, data: { sessionID: id, reviewed: 3, again: 1, hard: 0, good: 2, easy: 0, durationMs: 900 } }));
        (globalThis as any).xiaolvCards = {
            hasCapability: (name: string) => ["queryCards", "getSessionResult", "subscribe"].includes(name),
            queryCards,
            getSessionResult,
        };
        expect(await queryCardsReadonly({ docID: "doc-1", pageSize: 5 })).toEqual([{ id: "c-1", front: "题干", state: "new", due: null }]);
        expect(queryCards).toHaveBeenCalledWith({ docID: "doc-1", pageSize: 5, page: 1 });
        expect(await getCardsSessionResultReadonly("s-1")).toMatchObject({ sessionID: "s-1", reviewed: 3, good: 2 });
        expect(await getCardsSessionResultReadonly("  ")).toBeNull();
    });

    it("subscribe 优先使用 bridgesubscribe，异常监听隔离并支持取消", () => {
        const offBridge = vi.fn();
        const subscribe = vi.fn(() => offBridge);
        (globalThis as any).xiaolvCards = {
            hasCapability: (name: string) => name === "subscribe",
            subscribe,
        };
        const seen: any[] = [];
        const off = subscribeCardsSessionEnded((d) => seen.push(d));
        expect(subscribe).toHaveBeenCalledWith("session-ended", expect.any(Function));
        const listener = subscribe.mock.calls[0][1] as (d: any) => void;
        listener({ sessionID: "s-1", reviewed: 2 });
        expect(seen).toEqual([{ sessionID: "s-1", reviewed: 2 }]);
        off();
        expect(offBridge).toHaveBeenCalled();
        subscribeCardsSessionEnded(() => { throw new Error("boom"); })({});
    });
});
