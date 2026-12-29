/**
 * 联系人选人对话框（EC13/EC14 共用）：小驴人脉桥安全调用。
 * 源码契约：docs/research/2026-10-03-EC-源码契约摘录.md §1。
 * HM-B-03：所有实际桥调用统一走 callBridgeOutcome（协议/能力校验 + 超时断路 + 调用方凭证），
 * 按 state 分支降级（unavailable/not_ready/unsupported → 联系人不可用；rejected/unknown → 友好失败提示）。
 * 降级：人脉未装/未初始化/搜索失败各有提示；快照格式 `名称 [docId]`。
 */
import { isImeComposing } from "@/libs/core/lv-ime";
import { formatUserKernelError } from "@/core/siyuan-transport";
import { Dialog } from "siyuan";
import { localDateKey } from "@/core/hub/rule";
import { getHomeBridgeCallerProof } from "@/core/bridge-caller-proof";
import { shouldAvoidInputAutoFocus } from "@/core/dialog-a11y";
import {
    callBridgeOutcome,
    getBridgeSafely,
    type BridgeCallOutcome,
    type ContactsBridgeApi,
    type ContactsPerson,
} from "./ecosystem-bridge-kit";

/** 与共享层 callBridgeOutcome 默认超时保持一致（2500ms），避免调用方悬挂 */
const CONTACTS_BRIDGE_TIMEOUT_MS = 2500;

export interface ContactPickHandle {
    showMessage(msg: string, timeout: number, type: "info" | "error"): void;
    t(key: string, vars?: Record<string, string>): string;
}

/**
 * 仅用于同步探测人脉桥是否已挂载（UI 显示入口/按钮）；
 * 实际读写调用一律走下方 callBridgeOutcome 封装，不直接调用该原始对象的方法。
 */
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

export interface ContactSearchResult {
    state: BridgeCallOutcome<ContactsPerson[]>["state"];
    people: ContactsPerson[];
    message?: string;
}

/**
 * 安全检索联系人（callBridgeOutcome：能力校验 searchPeople + 超时 + 状态分支）。
 */
export async function searchContactsSafely(keyword: string): Promise<ContactSearchResult> {
    const outcome = await callBridgeOutcome<ContactsBridgeApi, ContactsPerson[]>(
        "contacts",
        "searchPeople",
        async (bridge) => {
            if (typeof bridge.searchPeople !== "function") throw new Error("searchPeople unavailable");
            const list = await bridge.searchPeople(keyword);
            if (!Array.isArray(list)) return [];
            return list.filter((p) => Boolean(p?.docId) && typeof p?.name === "string");
        },
        {
            callerProof: getHomeBridgeCallerProof(),
            timeoutMs: CONTACTS_BRIDGE_TIMEOUT_MS,
            operationId: `home:contact-search:${keyword || "*"}`,
            // 联系人选择框每次按键合法重叠，结果由调用方 seq 丢弃旧值；显式允许并发。
            allowConcurrent: true,
        },
    );
    return {
        state: outcome.state,
        people: outcome.state === "applied" ? (outcome.data ?? []) : [],
        message: outcome.message,
    };
}

export interface EnsureContactPersonResult {
    ok: boolean;
    person?: ContactsPerson & { created?: boolean };
    created?: boolean;
    state: BridgeCallOutcome<ContactsPerson | null>["state"];
    message?: string;
}

/**
 * 安全确保联系人存在（创建或查找）：走 callBridgeOutcome（ensurePerson 写入能力 + 调用方凭证 + 超时）。
 */
export async function ensureContactPersonSafely(
    name: string,
    options?: { docId?: string },
): Promise<EnsureContactPersonResult> {
    const cleanName = (name || "").trim();
    if (!cleanName) return { ok: false, state: "unavailable", message: "name-missing" };
    const outcome = await callBridgeOutcome<ContactsBridgeApi, (ContactsPerson & { created?: boolean }) | null>(
        "contacts",
        "ensurePerson",
        async (bridge) => {
            if (typeof bridge.ensurePerson !== "function") return null;
            const person = await bridge.ensurePerson(cleanName, options?.docId !== undefined ? { docId: options.docId } : undefined);
            return person ?? null;
        },
        {
            callerProof: getHomeBridgeCallerProof(),
            timeoutMs: CONTACTS_BRIDGE_TIMEOUT_MS,
            operationId: `home:ensure-person:${cleanName}`,
            allowConcurrent: true,
        },
    );
    if (outcome.state === "applied" && outcome.data?.docId) {
        return {
            ok: true,
            person: outcome.data,
            created: Boolean(outcome.data.created),
            state: outcome.state,
        };
    }
    return { ok: false, state: outcome.state, message: outcome.message };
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
    let docId = options.personDocId;
    if (!docId && options.contactSnapshot) {
        docId = parseContactSnapshot(options.contactSnapshot).docId;
    }
    if (!docId) return false;
    const ref = options.ref || `home-interaction-${Date.now()}`;
    const outcome = await callBridgeOutcome<ContactsBridgeApi, boolean>(
        "contacts",
        "recordInteraction",
        async (bridge) => {
            if (typeof bridge.recordInteraction !== "function") return false;
            const res = await bridge.recordInteraction([docId!], {
                date: options.date || localDateKey(),
                note: options.note,
                ref,
            });
            return Boolean(res?.complete || (res?.recorded && res.recorded > 0));
        },
        {
            callerProof: getHomeBridgeCallerProof(),
            timeoutMs: CONTACTS_BRIDGE_TIMEOUT_MS,
            operationId: ref,
            allowConcurrent: true,
        },
    );
    return outcome.state === "applied" && outcome.data === true;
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
 * 两个写入能力均走 callBridgeOutcome（调用方凭证 + 超时 + 按 state 降级）。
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
    const callerProof = getHomeBridgeCallerProof();
    try {
        const parsed = parseContactSnapshot(options.personRaw);
        const cleanName = parsed.name || options.personRaw.trim();
        const ensured = await ensureContactPersonSafely(cleanName, parsed.docId ? { docId: parsed.docId } : undefined);
        if (!ensured.ok || !ensured.person?.docId) {
            const missingStates = ensured.state === "unavailable" || ensured.state === "not_ready" || ensured.state === "unsupported";
            return { ok: false, mode: missingStates ? "missing" : "error", error: ensured.message || ensured.state || "person docId missing" };
        }
        const person = ensured.person;
        const occurredOn = normalizeExchangeDate(options.date);
        let exchangeError: string | undefined;
        if (typeof bridge.recordExchange === "function") {
            const noteText = options.note?.trim() || "";
            const categoryText = options.category?.trim() || "";
            const dirLabel = options.direction === "in" ? "收礼" : "随礼";
            const description = noteText || (categoryText ? `${dirLabel} · ${categoryText}` : dirLabel);
            const hasPositiveAmount = typeof options.amount === "number" && Number.isFinite(options.amount) && options.amount > 0;
            const noteParts = [categoryText, noteText].filter(Boolean);
            const outcome = await callBridgeOutcome<ContactsBridgeApi, { accepted: boolean; skipped?: boolean }>(
                "contacts",
                "recordExchange",
                async (b) => {
                    if (typeof b.recordExchange !== "function") return { accepted: false, skipped: true };
                    const res = await b.recordExchange({
                        personDocId: person.docId,
                        kind: hasPositiveAmount ? "money" : "favor",
                        direction: options.direction === "in" ? "receivable" : "payable",
                        description,
                        ...(hasPositiveAmount ? { amount: options.amount } : {}),
                        ...(occurredOn ? { occurredOn } : {}),
                        ...(noteParts.length > 0 ? { note: noteParts.join(" · ") } : {}),
                        externalRef,
                    });
                    return { accepted: isExchangeResultAccepted(res) };
                },
                {
                    callerProof,
                    timeoutMs: CONTACTS_BRIDGE_TIMEOUT_MS,
                    operationId: `${externalRef}:exchange`,
                    allowConcurrent: true,
                },
            );
            if (outcome.state === "applied" && outcome.data?.accepted) {
                return { ok: true, mode: "exchange", personDocId: person.docId, personName: person.name };
            }
            if (outcome.state === "applied" && !outcome.data?.skipped) {
                exchangeError = "recordExchange rejected";
            } else if (outcome.state !== "applied" && outcome.state !== "unavailable" && outcome.state !== "not_ready" && outcome.state !== "unsupported") {
                exchangeError = outcome.message || outcome.state;
            }
        }
        if (typeof bridge.recordInteraction === "function") {
            const noteParts = [
                options.direction === "in" ? "收礼" : "随礼",
                options.amount !== undefined && Number.isFinite(options.amount) ? `¥${options.amount}` : "",
                options.note ?? "",
            ].filter(Boolean);
            const inter = await callBridgeOutcome<ContactsBridgeApi, boolean>(
                "contacts",
                "recordInteraction",
                async (b) => {
                    if (typeof b.recordInteraction !== "function") return false;
                    await b.recordInteraction([person.docId], {
                        ref: externalRef,
                        date: occurredOn || options.date || undefined,
                        note: noteParts.join(" "),
                    });
                    return true;
                },
                {
                    callerProof,
                    timeoutMs: CONTACTS_BRIDGE_TIMEOUT_MS,
                    operationId: `${externalRef}:interaction`,
                    allowConcurrent: true,
                },
            );
            if (inter.state === "applied" && inter.data === true) {
                return { ok: true, mode: "interaction", personDocId: person.docId, personName: person.name };
            }
            if (inter.state === "rejected" || inter.state === "unknown") {
                return { ok: false, mode: "error", error: inter.message || exchangeError || inter.state };
            }
        }
        if (exchangeError) {
            return { ok: false, mode: "error", error: exchangeError };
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
    if (!bridge || typeof bridge.searchPeople !== "function") {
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
    const pickCloseBtn = dlg.element.querySelector("#lv-pick-close") as HTMLButtonElement;
    pickCloseBtn.onclick = () => dlg.destroy();
    if (shouldAvoidInputAutoFocus(kw)) pickCloseBtn.focus();
    else kw.focus();
    let seq = 0;
    const renderSearchFailure = (state: string, message?: string) => {
        const err = document.createElement("div");
        err.style.cssText = "padding:6px 0;font-size:12.5px;color:var(--lv-danger)";
        const missing = state === "unavailable" || state === "not_ready" || state === "unsupported";
        err.textContent = missing
            ? handle.t("ledger.contactsMissing")
            : handle.t("ledger.contactsError").replace("${msg}", message || state);
        list.appendChild(err);
    };
    const runSearch = async () => {
        const keyword = kw.value.trim();
        const mine = ++seq;
        let result: ContactSearchResult;
        try {
            result = await searchContactsSafely(keyword);
        } catch (e) {
            result = { state: "unknown", people: [], message: formatUserKernelError(e) };
        }
        if (mine !== seq) return; // 旧请求结果丢弃（PF07 语义）
        list.innerHTML = "";
        if (result.state !== "applied") {
            renderSearchFailure(result.state, result.message);
            return;
        }
        const people = result.people;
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
            rowEl.onkeydown = (e: KeyboardEvent) => e.key === "Enter" && !isImeComposing(e) && pick();
            list.appendChild(rowEl);
        }
    };
    kw.oninput = () => void runSearch();
    void runSearch();
}
