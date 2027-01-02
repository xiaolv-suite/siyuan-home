/** T-P2-01：小驴闪卡公开只读桥消费（hasCapability 协商，失败静默降级，不写闪卡/人脉）。 */
export interface CardsReadonlyBridge {
  hasCapability?: (name: string) => boolean;
  queryCards?: (options: Record<string, unknown>) => Promise<any>;
  getSessionResult?: (sessionID: string) => Promise<any>;
  subscribe?: (event: string, listener: (detail: any) => void) => () => void;
}
export function cardsBridge(): CardsReadonlyBridge | null {
  try {
    const raw = (globalThis as any).xiaolvCards;
    return raw && typeof raw === "object" ? raw : null;
  } catch { return null; }
}
export function cardsCap(name: string): boolean {
  try { return cardsBridge()?.hasCapability?.(name) === true; } catch { return false; }
}
export async function readCards(name: "queryCards" | "getSessionResult", arg: unknown): Promise<any> {
  if (!cardsCap(name)) return null;
  try {
    const r = await (cardsBridge() as any)?.[name]?.(arg);
    return r?.ok ? r.data : null;
  } catch { return null; }
}
export function mountCardsReadonlyBridge(): () => void {
  return onCardsSessionEnded((detail) => {
    const id = String(detail?.sessionID ?? "").trim();
    if (id) void readCards("getSessionResult", id);
    void readCards("queryCards", { status: "new", pageSize: 1 });
  });
}
export function onCardsSessionEnded(listener: (detail: Record<string, any>) => void): () => void {
  const cb = (d: unknown) => { try { listener(d as Record<string, any>); } catch { /* 隔离 */ } };
  if (cardsCap("subscribe")) {
    try {
      const off = cardsBridge()?.subscribe?.("session-ended", cb);
      if (off) return off;
    } catch { /* 降级 */ }
  }
  if (typeof window === "undefined") return () => {};
  const h = (e: Event) => cb((e as CustomEvent).detail);
  window.addEventListener("lv-cards:session-ended", h);
  return () => window.removeEventListener("lv-cards:session-ended", h);
}
