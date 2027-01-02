/**
 * T-P2-01 / T-NC-01：小驴闪卡公开只读桥消费（考试侧）。
 * 所有调用先 hasCapability 协商；失败静默降级为 null/旧路径，绝不写闪卡或人脉。
 */
export interface CardsReadonlyBridge {
    hasCapability?: (name: string) => boolean;
    queryCards?: (options: Record<string, unknown>) => Promise<any>;
    getSessionResult?: (sessionID: string) => Promise<any>;
    subscribe?: (event: string, listener: (detail: any) => void) => () => void;
    whenReady?: () => Promise<boolean>;
}

export function getCardsReadonlyBridge(): CardsReadonlyBridge | null {
    try {
        const w = globalThis as any;
        const raw = w.xiaolvCards ?? w.lvCards ?? w.LvCards ?? w.siyuanCards;
        return raw && typeof raw === "object" ? raw as CardsReadonlyBridge : null;
    } catch {
        return null;
    }
}

export function hasCardsCapability(name: "queryCards" | "getSessionResult" | "subscribe"): boolean {
    const bridge = getCardsReadonlyBridge();
    if (!bridge) return false;
    try {
        return typeof bridge.hasCapability === "function" ? bridge.hasCapability(name) === true : typeof (bridge as any)[name] === "function";
    } catch {
        return false;
    }
}

export async function queryCardsReadonly(options: {
    docID?: string;
    tagID?: string;
    status?: "new" | "learning" | "review" | "relearning" | "suspended";
    page?: number;
    pageSize?: number;
} = {}): Promise<Array<{ id: string; front: string; state: string; due: number | null }> | null> {
    if (!hasCardsCapability("queryCards")) return null;
    const bridge = getCardsReadonlyBridge();
    if (!bridge || typeof bridge.queryCards !== "function") return null;
    try {
        const res = await bridge.queryCards({ ...options, page: options.page ?? 1, pageSize: options.pageSize ?? 20 });
        if (!res || res.ok !== true || !res.data || !Array.isArray(res.data.items)) return null;
        return res.data.items.map((item: any) => ({
            id: String(item?.id ?? ""),
            front: String(item?.front ?? ""),
            state: String(item?.state ?? "new"),
            due: item?.due === null || item?.due === undefined || !Number.isFinite(Number(item.due)) ? null : Number(item.due),
        })).filter((item: any) => item.id);
    } catch {
        return null;
    }
}

export async function getCardsSessionResultReadonly(sessionID: string): Promise<{
    sessionID: string; reviewed: number; again: number; hard: number; good: number; easy: number; durationMs: number;
} | null> {
    const id = String(sessionID ?? "").trim();
    if (!id || !hasCardsCapability("getSessionResult")) return null;
    const bridge = getCardsReadonlyBridge();
    if (!bridge || typeof bridge.getSessionResult !== "function") return null;
    try {
        const res = await bridge.getSessionResult(id);
        if (!res || res.ok !== true || !res.data) return null;
        const num = (v: unknown) => Number.isFinite(Number(v)) && Number(v) >= 0 ? Math.floor(Number(v)) : 0;
        return {
            sessionID: String(res.data.sessionID ?? id),
            reviewed: num(res.data.reviewed),
            again: num(res.data.again),
            hard: num(res.data.hard),
            good: num(res.data.good),
            easy: num(res.data.easy),
            durationMs: num(res.data.durationMs),
        };
    } catch {
        return null;
    }
}

export function subscribeCardsSessionEnded(listener: (detail: Record<string, any>) => void): () => void {
    if (typeof listener !== "function") return () => undefined;
    const safeCall = (detail: unknown) => {
        try { listener(detail && typeof detail === "object" ? detail as Record<string, any> : {}); } catch { /* 消费方异常隔离 */ }
    };
    if (hasCardsCapability("subscribe")) {
        const bridge = getCardsReadonlyBridge();
        try {
            if (bridge && typeof bridge.subscribe === "function") {
                const off = bridge.subscribe("session-ended", safeCall);
                return typeof off === "function" ? off : () => undefined;
            }
        } catch { /* 降级到窗口事件 */ }
    }
    if (typeof window === "undefined" || typeof window.addEventListener !== "function") return () => undefined;
    const handler = (evt: Event) => safeCall((evt as CustomEvent).detail);
    window.addEventListener("lv-cards:session-ended", handler);
    return () => window.removeEventListener("lv-cards:session-ended", handler);
}
