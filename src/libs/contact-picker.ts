/**
 * 联系人选人对话框（EC13/EC14 共用）：window.LvContacts.searchPeople 实时搜索。
 * 源码契约：docs/research/2026-10-03-EC-源码契约摘录.md §1。
 * 降级：人脉未装/未初始化/搜索失败各有提示；快照格式 `名称 [docId]`。
 */
import { Dialog } from "siyuan";
import { localDateKey } from "@/core/hub/rule";
import { getBridgeSafely, type ContactsBridgeApi } from "./ecosystem-bridge-kit";

export interface ContactPickHandle {
    showMessage(msg: string, timeout: number, type: "info" | "error"): void;
    t(key: string, vars?: Record<string, string>): string;
}

export function getContactsBridge(): ContactsBridgeApi | undefined {
    return getBridgeSafely<ContactsBridgeApi>("contacts");
}

/**
 * 解析人脉联系人快照字符串格式：名称 [docId]
 */
export function parseContactSnapshot(raw?: string): { name: string; docId?: string } {
    if (!raw) return { name: "" };
    const match = raw.match(/^(.*?)\s*\[(.*?)\]$/);
    return {
        name: match ? match[1].trim() : raw.trim(),
        docId: match ? match[2].trim() : undefined,
    };
}

/**
 * 向小驴人脉沉淀互动事实 (Epoch 6 联邦规范)
 */
export async function logContactInteractionSafely(options: {
    contactSnapshot?: string;
    personDocId?: string;
    date?: string;
    note: string;
    ref?: string;
}): Promise<boolean> {
    const bridge = getContactsBridge();
    if (!bridge?.recordInteraction) return false;
    let docId = options.personDocId;
    if (!docId && options.contactSnapshot) {
        docId = parseContactSnapshot(options.contactSnapshot).docId;
    }
    if (!docId) return false;
    try {
        const res = await bridge.recordInteraction([docId], {
            date: options.date || localDateKey(),
            note: options.note,
            ref: options.ref || `home-interaction-${Date.now()}`,
        });
        return Boolean(res?.complete || (res?.recorded && res.recorded > 0));
    } catch {
        return false;
    }
}

function normalizeExchangeDate(raw?: string): string | undefined {
    const trimmed = raw?.trim() || "";
    if (!/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return undefined;
    const candidate = trimmed.slice(0, 10);
    const [y, m, d] = candidate.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d ? candidate : undefined;
}

function isExchangeResultAccepted(res: unknown): boolean {
    if (!res || typeof res !== "object") return false;
    const r = res as { ok?: boolean; recorded?: boolean; record?: unknown };
    if (r.ok === false) return false;
    if (r.ok === true) return true;
    if (r.recorded === true) return true;
    if (r.recorded === false && r.record && typeof r.record === "object") return true;
    return false;
}

/**
 * 管家 favors ↔ 人脉结构化人情账本幂等双向桥接（Wave 1）：
 * 优先调用 bridge.recordExchange（带 externalRef 幂等键），旧版人脉平滑回退 recordInteraction。
 */
export async function syncFavorExchangeSafely(options: {
    personRaw: string;
    direction: "in" | "out";
    amount?: number;
    category?: string;
    date?: string;
    note?: string;
    externalRef: string;
}): Promise<{ ok: boolean; mode: "exchange" | "interaction" | "missing" | "error"; personDocId?: string; personName?: string; error?: string }> {
    const bridge = getContactsBridge();
    if (!bridge?.ensurePerson || (!bridge.recordExchange && !bridge.recordInteraction)) {
        return { ok: false, mode: "missing" };
    }
    const externalRef = options.externalRef?.trim() || "";
    if (!externalRef) {
        return { ok: false, mode: "error", error: "externalRef missing" };
    }
    try {
        const parsed = parseContactSnapshot(options.personRaw);
        const cleanName = parsed.name || options.personRaw.trim();
        const person = await bridge.ensurePerson(cleanName, parsed.docId ? { docId: parsed.docId } : undefined);
        if (!person?.docId) {
            return { ok: false, mode: "error", error: "person docId missing" };
        }
        const occurredOn = normalizeExchangeDate(options.date);
        let exchangeError: unknown;
        if (typeof bridge.recordExchange === "function") {
            const noteText = options.note?.trim() || "";
            const categoryText = options.category?.trim() || "";
            const dirLabel = options.direction === "in" ? "收礼" : "随礼";
            const description = noteText || (categoryText ? `${dirLabel} · ${categoryText}` : dirLabel);
            const hasPositiveAmount = typeof options.amount === "number" && Number.isFinite(options.amount) && options.amount > 0;
            const noteParts = [categoryText, noteText].filter(Boolean);
            try {
                const res = await bridge.recordExchange({
                    personDocId: person.docId,
                    kind: hasPositiveAmount ? "money" : "favor",
                    direction: options.direction === "in" ? "receivable" : "payable",
                    description,
                    ...(hasPositiveAmount ? { amount: options.amount } : {}),
                    ...(occurredOn ? { occurredOn } : {}),
                    ...(noteParts.length > 0 ? { note: noteParts.join(" · ") } : {}),
                    externalRef,
                });
                if (isExchangeResultAccepted(res)) {
                    return { ok: true, mode: "exchange", personDocId: person.docId, personName: person.name };
                }
            } catch (err) {
                exchangeError = err;
            }
        }
        if (typeof bridge.recordInteraction === "function") {
            const noteParts = [
                options.direction === "in" ? "收礼" : "随礼",
                options.amount !== undefined && Number.isFinite(options.amount) ? `¥${options.amount}` : "",
                options.note ?? "",
            ].filter(Boolean);
            await bridge.recordInteraction([person.docId], {
                ref: externalRef,
                date: occurredOn || options.date || undefined,
                note: noteParts.join(" "),
            });
            return { ok: true, mode: "interaction", personDocId: person.docId, personName: person.name };
        }
        if (exchangeError) {
            return { ok: false, mode: "error", error: exchangeError instanceof Error ? exchangeError.message : String(exchangeError) };
        }
        return { ok: false, mode: "error", error: "recordExchange rejected" };
    } catch (err) {
        return { ok: false, mode: "error", error: err instanceof Error ? err.message : String(err) };
    }
}

/** 打开选人对话框；选中回调收到快照串 `名称 [docId]` */
export function openContactPicker(
    handle: ContactPickHandle,
    onPicked: (snapshot: string) => void,
): void {
    const bridge = getContactsBridge();
    if (!bridge?.searchPeople) {
        handle.showMessage(handle.t("ledger.contactsMissing"), 5000, "info");
        return;
    }
    const dlg = new Dialog({
        title: handle.t("ledger.pickContact"),
        content: `<div class="b3-dialog__content"><input class="b3-text-field fn__block" id="lv-pick-kw" placeholder="${handle.t("ledger.search")}"><div id="lv-pick-list" style="max-height:50vh;max-height:50dvh;overflow:auto;margin-top:8px"></div></div>
<div class="b3-dialog__action"><button class="b3-button b3-button--cancel" id="lv-pick-close">${handle.t("cancel")}</button></div>`,
        width: "min(460px, 92vw)",
    });
    dlg.element?.classList?.add?.("lv-home-dialog");
    const kw = dlg.element.querySelector("#lv-pick-kw") as HTMLInputElement;
    const list = dlg.element.querySelector("#lv-pick-list") as HTMLElement;
    (dlg.element.querySelector("#lv-pick-close") as HTMLButtonElement).onclick = () => dlg.destroy();
    kw.focus();
    let seq = 0;
    const runSearch = async () => {
        const keyword = kw.value.trim();
        const mine = ++seq;
        try {
            const people = await bridge.searchPeople(keyword);
            if (mine !== seq) return; // 旧请求结果丢弃（PF07 语义）
            list.innerHTML = "";
            if (people.length === 0) {
                const empty = document.createElement("div");
                empty.className = "ft__on-surface";
                empty.style.cssText = "padding:6px 0;font-size:12.5px";
                empty.textContent = handle.t("ledger.contactsEmpty");
                list.appendChild(empty);
                return;
            }
            for (const p of people) {
                const rowEl = document.createElement("div");
                rowEl.className = "lv-row-link";
                rowEl.style.cssText = "padding:6px 8px;font-size:13px;border-radius:4px";
                rowEl.setAttribute("role", "button");
                rowEl.setAttribute("tabindex", "0");
                rowEl.textContent = p.name;
                const pick = () => {
                    onPicked(`${p.name} [${p.docId}]`);
                    dlg.destroy();
                };
                rowEl.onclick = pick;
                rowEl.onkeydown = (e: KeyboardEvent) => e.key === "Enter" && pick();
                list.appendChild(rowEl);
            }
        } catch (e) {
            if (mine !== seq) return;
            list.innerHTML = "";
            const err = document.createElement("div");
            err.style.cssText = "padding:6px 0;font-size:12.5px;color:var(--lv-danger)";
            err.textContent = handle.t("ledger.contactsError").replace("${msg}", e instanceof Error ? e.message : String(e));
            list.appendChild(err);
        }
    };
    kw.oninput = () => void runSearch();
    void runSearch();
}
