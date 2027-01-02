import { afterEach, describe, expect, it, vi } from "vitest";
import { cardsCap, onCardsSessionEnded, readCards } from "../src/core/cardsReadonlyBridge";

describe("T-P2-01 home cards read-only bridge", () => {
    afterEach(() => { delete (globalThis as any).xiaolvCards; });

    it("hasCapability 缺失时全部降级为 null/空取消函数", async () => {
        expect(cardsCap("queryCards")).toBe(false);
        expect(await readCards("queryCards", { docID: "doc-1" })).toBeNull();
        expect(await readCards("getSessionResult", "s-1")).toBeNull();
        const off = onCardsSessionEnded(() => {});
        expect(typeof off).toBe("function");
        off();
    });

    it("queryCards/getSessionResult 走 hasCapability 协商并只读", async () => {
        const queryCards = vi.fn(async () => ({ ok: true, data: { items: [{ id: "c-1", front: "题干", state: "new", due: null }] } }));
        const getSessionResult = vi.fn(async (id: string) => ({ ok: true, data: { sessionID: id, reviewed: 3, again: 1, hard: 0, good: 2, easy: 0, durationMs: 900 } }));
        (globalThis as any).xiaolvCards = {
            hasCapability: (name: string) => ["queryCards", "getSessionResult", "subscribe"].includes(name),
            queryCards,
            getSessionResult,
        };
        expect(await readCards("queryCards", { docID: "doc-1", pageSize: 5 })).toEqual({ items: [{ id: "c-1", front: "题干", state: "new", due: null }] });
        expect(queryCards).toHaveBeenCalledWith({ docID: "doc-1", pageSize: 5 });
        expect(await readCards("getSessionResult", "s-1")).toMatchObject({ sessionID: "s-1", reviewed: 3, good: 2 });
    });

    it("subscribe 优先使用 bridge subscribe，异常监听隔离并支持取消", () => {
        const offBridge = vi.fn();
        const subscribe = vi.fn(() => offBridge);
        (globalThis as any).xiaolvCards = {
            hasCapability: (name: string) => name === "subscribe",
            subscribe,
        };
        const seen: any[] = [];
        const off = onCardsSessionEnded((d) => seen.push(d));
        expect(subscribe).toHaveBeenCalledWith("session-ended", expect.any(Function));
        const listener = subscribe.mock.calls[0][1] as (d: any) => void;
        listener({ sessionID: "s-1", reviewed: 2 });
        expect(seen).toEqual([{ sessionID: "s-1", reviewed: 2 }]);
        off();
        expect(offBridge).toHaveBeenCalled();
        onCardsSessionEnded(() => { throw new Error("boom"); })({});
    });
});
