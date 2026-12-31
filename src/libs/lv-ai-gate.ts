// GENERATED — do not edit. Projected from packages/lv-kit/lv-ai-gate.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · 单一真相 AI 隐私闸门与共用生态开关契约 (lv-ai-gate.ts)
 * Protocol v200
 *
 * 职责：
 * 1. 统一读写 lv_ecosystem_toggles_v1（5+1 共用生态能力总开关）；
 * 2. 8 大插件中英文简称 -> 标准插件 ID 严格归一化表 (normalizeLvPluginId)；
 * 3. 单一真相闸门 assertLvAiChannelAllowed(ctx)：
 *    - aiSiyuanOnly === true 时硬拦截一切非思源 /api/ai/* 外发（含 user_custom、ollama、public_free 及显式 endpoint+apiKey 直连），抛出 LvAiPolicyBlockedError("ai_siyuan_only")；
 *    - 读取生态共享 Key 时校验 aiSharedKeyAllowedPlugins[pluginId] !== false；
 *    - 绑定 expectedOrigin 防止外发预检确认后临时漂移切换；
 * 4. resolveLvAiDestinationLabel(ctx) 输出人类可读的真实目标去向标签。
 */

import { LV_SHARED_SLOTS, readLegacyOrSlot, writeSharedSlot } from "./core/lv-shared-slots";

export const LV_ECOSYSTEM_TOGGLES_KEY = "lv_ecosystem_toggles_v1";
export const LV_BLOCK_ASSISTANT_MASTER_KEY = "lv_block_assistant_enabled_v1";
export const LV_AI_CONFIG_CHANGED_EVENT = "lv:ai-config-changed";

export function getLvAiConfigEpoch(): number {
    try {
        const w = typeof window !== "undefined" ? (window as any) : null;
        const g: any = typeof globalThis !== "undefined" ? globalThis : null;
        const rawW = w ? readLegacyOrSlot<number>(w, LV_SHARED_SLOTS.aiConfigRevision, "__LV_AI_CONFIG_EPOCH__") : undefined;
        const rawG = g && g !== w ? readLegacyOrSlot<number>(g, LV_SHARED_SLOTS.aiConfigRevision, "__LV_AI_CONFIG_EPOCH__") : undefined;
        const raw = rawW ?? rawG;
        return typeof raw === "number" && Number.isFinite(raw) ? raw : 0;
    } catch { return 0; }
}

export function bumpLvAiConfigEpoch(reason = "config_changed", detail?: Record<string, unknown>): number {
    const next = getLvAiConfigEpoch() + 1;
    try {
        const w = typeof window !== "undefined" ? (window as any) : null;
        const g: any = typeof globalThis !== "undefined" ? globalThis : null;
        const hosts: any[] = [];
        if (w) hosts.push(w);
        if (g && g !== w) hosts.push(g);
        for (const host of hosts) {
            writeSharedSlot(host, LV_SHARED_SLOTS.aiConfigRevision, next, {
                ownerId: "lv-ai",
                version: next,
                legacyKey: "__LV_AI_CONFIG_EPOCH__",
                mirror: true,
            });
        }
        if (w && typeof w.dispatchEvent === "function") {
            const d = { epoch: next, reason, ...(detail || {}) };
            w.dispatchEvent(typeof CustomEvent === "function" ? new CustomEvent(LV_AI_CONFIG_CHANGED_EVENT, { detail: d }) : { type: LV_AI_CONFIG_CHANGED_EVENT, detail: d });
        }
    } catch { /* ignore */ }
    return next;
}

export const LV_ECOSYSTEM_PLUGIN_IDS = [
    "siyuan-checkin",
    "siyuan-home",
    "siyuan-contacts",
    "siyuan-glean",
    "siyuan-lv-cards",
    "siyuan-exam",
    "xiaolv-common",
    "siyuan-speed-switch",
] as const;

export type LvEcosystemPluginId = (typeof LV_ECOSYSTEM_PLUGIN_IDS)[number];

export interface LvEcosystemToggles {
    /** ① 块助手（联动 lv_block_assistant_enabled_v1，默认 false） */
    blockAssistant: boolean;
    /** 块助手仅快捷键 Alt+B 唤醒（隐藏悬浮入口，默认 false） */
    blockAssistantAltBOnly: boolean;
    /** ② 小驴罗盘总入口（顶栏磁贴/移动球/弹出坞，默认 true） */
    launchpad: boolean;
    /** ③ 统一通知中心（默认 true） */
    noticeCenter: boolean;
    /** ③-a 第三方弹窗收拢哨兵（默认 false，仅显式开启生效） */
    externalModalHarmonizer: boolean;
    /** ③-b 原生 #message 接管（默认 true） */
    nativeMessageBridge: boolean;
    /** ④ 仅允许思源本体 AI 总开关（默认 false） */
    aiSiyuanOnly: boolean;
    /** ④-a 共享 AI Key 按插件授权勾选（默认 8 插件全允许） */
    aiSharedKeyAllowedPlugins: Record<string, boolean>;
    /** ⑤ 活动流与日记联动（默认 true） */
    activityLog: boolean;
    /** ⑥ 8 仓共用跨机自动快照容灾（默认 true） */
    autoSnapshotVault: boolean;
}

export interface LvGateStorageLike {
    getItem(key: string): string | null;
    setItem(key: string, value: string): void;
}

export const SOURCE_ALIAS_TO_PLUGIN_ID: Record<string, string> = {};
for (const [i, id] of LV_ECOSYSTEM_PLUGIN_IDS.entries()) {
    const short = id === "siyuan-lv-cards" ? "cards" : id.replace(/^(?:siyuan|xiaolv)-/, "");
    const zh = "打卡 管家 人脉 拾遗 闪卡 考试 常用 雷切".split(" ")[i]!;
    const list = [id, short, zh, "小驴" + zh];
    if (id !== "siyuan-speed-switch") list.push("lv-" + short, "xiaolv-" + short);
    if (id === "xiaolv-common") list.push("siyuan-common");
    for (const a of list) SOURCE_ALIAS_TO_PLUGIN_ID[a!] = id;
}
for (const [id, ...list] of [["lv-launchpad", "罗盘", "小驴罗盘", "launchpad"], ["lv-block-assistant", "块助手", "block-assistant"], ["siyuan-speed-switch", "raikiri", "leiqie"]]) {
    SOURCE_ALIAS_TO_PLUGIN_ID[id!] = id!;
    for (const a of list) SOURCE_ALIAS_TO_PLUGIN_ID[a!] = id!;
}

export type LvAiPolicyBlockCode =
    | "ai_siyuan_only"
    | "ai_shared_key_denied"
    | "ai_origin_mismatch"
    | "ai_endpoint_blocked";

class LvAiPolicyBlockedErrorImpl extends Error {
    readonly code: LvAiPolicyBlockCode;
    readonly pluginId: string;
    readonly channel: string;

    constructor(
        code: LvAiPolicyBlockCode,
        pluginId = "",
        channel = "",
        message?: string
    ) {
        const defaultMsg =
            code === "ai_siyuan_only"
                ? "仅允许思源本体 AI"
                : code === "ai_shared_key_denied"
                ? "未授权共享 AI Key"
                : "目标域名不一致";
        super(message || defaultMsg);
        this.name = "LvAiPolicyBlockedError";
        this.code = code;
        this.pluginId = pluginId;
        this.channel = channel;
    }
}

/**
 * 与 lv-notice-kit 共用同一个错误构造器（同 window 共享槽位）。
 * gate 覆盖 `window.__LV_AI_GATE__` 后仍抛出该构造器实例，
 * 使 `instanceof LvAiPolicyBlockedError` 在委托路径与多实例共载下均成立。
 */
const lvAiErrHost: any = typeof window !== "undefined" ? window : globalThis;
export const LvAiPolicyBlockedError: typeof LvAiPolicyBlockedErrorImpl =
    lvAiErrHost.__LV_AI_BLOCKED_ERR__ || (lvAiErrHost.__LV_AI_BLOCKED_ERR__ = LvAiPolicyBlockedErrorImpl);
/** 与同名 const 合并到类型空间：插件侧可继续把 `LvAiPolicyBlockedError` 当类型标注（TS2749 修复）。 */
export type LvAiPolicyBlockedError = LvAiPolicyBlockedErrorImpl;

export function normalizeLvPluginId(source?: string | null): string {
    const raw = String(source || "").trim();
    if (!raw) return "";
    const lower = raw.toLowerCase();
    return Object.prototype.hasOwnProperty.call(SOURCE_ALIAS_TO_PLUGIN_ID, lower) ? SOURCE_ALIAS_TO_PLUGIN_ID[lower]! : lower;
}

function mergeAllowedAiPlugins(base: Record<string, boolean>, src: any): Record<string, boolean> {
    if (src && typeof src === "object") {
        for (const [k, v] of Object.entries(src)) {
            if (typeof v === "boolean") base[normalizeLvPluginId(k) || k] = v;
        }
    }
    return base;
}

function resolveStorage(explicit?: LvGateStorageLike | null): LvGateStorageLike | null {
    if (explicit) return explicit;
    try {
        if (typeof localStorage !== "undefined") return localStorage;
    } catch { /* ignore */ }
    try {
        const w = typeof window !== "undefined" ? (window as unknown as { localStorage?: LvGateStorageLike }) : null;
        if (w?.localStorage) return w.localStorage;
    } catch { /* ignore */ }
    return null;
}

export function createDefaultAllowedAiPlugins(): Record<string, boolean> {
    const out: Record<string, boolean> = {};
    for (const id of LV_ECOSYSTEM_PLUGIN_IDS) {
        out[id] = true;
    }
    return out;
}

export function createDefaultLvEcosystemToggles(): LvEcosystemToggles {
    return {
        blockAssistant: false,
        blockAssistantAltBOnly: false,
        launchpad: true,
        noticeCenter: true,
        externalModalHarmonizer: false,
        nativeMessageBridge: true,
        aiSiyuanOnly: false,
        aiSharedKeyAllowedPlugins: createDefaultAllowedAiPlugins(),
        activityLog: true,
        autoSnapshotVault: true,
    };
}

export function getLvEcosystemToggles(storage?: LvGateStorageLike | null): LvEcosystemToggles {
    const defaults = createDefaultLvEcosystemToggles();
    const ls = resolveStorage(storage);
    if (!ls) return defaults;
    try {
        const raw = ls.getItem(LV_ECOSYSTEM_TOGGLES_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        const baRaw = ls.getItem(LV_BLOCK_ASSISTANT_MASTER_KEY);
        const blockAssistant = baRaw === "true" || (baRaw !== "false" && parsed?.blockAssistant === true);
        const allowedMap = mergeAllowedAiPlugins(createDefaultAllowedAiPlugins(), parsed?.aiSharedKeyAllowedPlugins);

        return {
            blockAssistant,
            blockAssistantAltBOnly: parsed?.blockAssistantAltBOnly === true,
            launchpad: parsed?.launchpad !== false,
            noticeCenter: parsed?.noticeCenter !== false,
            externalModalHarmonizer: parsed?.externalModalHarmonizer === true,
            nativeMessageBridge: parsed?.nativeMessageBridge !== false,
            aiSiyuanOnly: parsed?.aiSiyuanOnly === true,
            aiSharedKeyAllowedPlugins: allowedMap,
            activityLog: parsed?.activityLog !== false,
            autoSnapshotVault: parsed?.autoSnapshotVault !== false,
        };
    } catch {
        return defaults;
    }
}

export function setLvEcosystemToggles(
    patch: Partial<LvEcosystemToggles>,
    storage?: LvGateStorageLike | null
): LvEcosystemToggles {
    const ls = resolveStorage(storage);
    const current = getLvEcosystemToggles(ls);
    const nextAllowed = mergeAllowedAiPlugins({ ...current.aiSharedKeyAllowedPlugins }, patch.aiSharedKeyAllowedPlugins);
    const next: LvEcosystemToggles = {
        ...current,
        ...patch,
        aiSharedKeyAllowedPlugins: nextAllowed,
    };
    if (ls) {
        try {
            ls.setItem(LV_ECOSYSTEM_TOGGLES_KEY, JSON.stringify(next));
            if (typeof patch.blockAssistant === "boolean") {
                ls.setItem(LV_BLOCK_ASSISTANT_MASTER_KEY, patch.blockAssistant ? "true" : "false");
            }
        } catch { /* ignore */ }
    }
    try {
        if (typeof window !== "undefined" && typeof window.dispatchEvent === "function" && typeof CustomEvent === "function") {
            window.dispatchEvent(new CustomEvent("lv-ecosystem-toggles-changed", { detail: next }));
        }
    } catch { /* ignore */ }
    if (patch.aiSiyuanOnly !== undefined || patch.aiSharedKeyAllowedPlugins !== undefined) {
        bumpLvAiConfigEpoch("ai_privacy_toggle", {
            aiSiyuanOnly: next.aiSiyuanOnly,
            changedKeys: Object.keys(patch),
        });
    }
    return next;
}

export function isLvPluginSharedKeyAllowed(
    source?: string | null,
    storage?: LvGateStorageLike | null
): boolean {
    const toggles = getLvEcosystemToggles(storage);
    const pid = normalizeLvPluginId(source);
    // KIT-08：共享 Key 授权默认拒绝；空/未知/非白名单来源必须显式 true 才允许。
    // 8 个已知插件在 createDefaultAllowedAiPlugins() 中默认 true，用户取消勾选即 false。
    if (!pid) return false;
    return (LV_ECOSYSTEM_PLUGIN_IDS as readonly string[]).includes(pid) && toggles.aiSharedKeyAllowedPlugins[pid] === true;
}

export interface LvAiDestinationInfo {
    kind: "siyuan" | "user_custom" | "ollama" | "public_free" | "rule_fallback";
    label: string;
    hostname: string;
    origin: string;
}

function isSafeRelPath(raw: string, aiOnly: boolean): boolean {
    let s: string;
    try { s = decodeURIComponent(raw); } catch { return false; }
    return s.startsWith(aiOnly ? "/api/ai/" : "/api/") && !/[\\?#]|\.\.|%(?:2e|5c)/i.test(s);
}

function parseUrlSafe(raw?: string | null, loopback = false): { origin: string; hostname: string; pathname: string } | null {
    const text = String(raw || "").trim();
    if (!text) return null;
    if (text.startsWith("/") && !text.startsWith("//")) {
        return isSafeRelPath(text, true) ? { origin: "", hostname: "", pathname: text } : null;
    }
    if (!text.includes("://") || /[@?#]/.test(text)) return null;
    try {
        const u = new URL(text);
        const h = u.hostname.replace(/^\[|\]$/g, "");
        if (loopback ? !/^https?:$/.test(u.protocol) || !/^(localhost|127\.0\.0\.1|::1)$/.test(h)
            : u.protocol !== "https:" || /^(localhost|0\.|10\.|127\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|192\.168\.|::1?$|::ffff:|f[cd]|fe[89ab]|ff)/.test(h)) return null;
        return { origin: u.origin, hostname: u.hostname, pathname: u.pathname };
    } catch { return null; }
}

export function resolveLvAiDestinationLabel(ctx: {
    channel?: string;
    endpoint?: string;
    url?: string;
}): LvAiDestinationInfo {
    const ch = String(ctx?.channel || "").trim().toLowerCase();
    const rawUrl = String(ctx?.url || ctx?.endpoint || "").trim();
    const parsed = parseUrlSafe(rawUrl, ch === "ollama");

    if (ch === "rule_fallback") {
        return { kind: "rule_fallback", label: "本地离线规则", hostname: "local", origin: "" };
    }
    const localSiyuan = Boolean(parsed && !parsed.origin && parsed.pathname.startsWith("/api/ai/"));
    if ((/^siyuan(_editor|_legacy)?$/.test(ch) && (!rawUrl || localSiyuan)) || (!ch && localSiyuan)) {
        return { kind: "siyuan", label: "思源内置 AI", hostname: "siyuan-kernel", origin: "" };
    }
    if (ch === "public_free") {
        return {
            kind: "public_free",
            label: "免密公用池",
            hostname: parsed?.hostname || "text.pollinations.ai",
            origin: parsed?.origin || "https://text.pollinations.ai",
        };
    }
    if (ch === "ollama") {
        return {
            kind: "ollama",
            label: "本地 Ollama",
            hostname: parsed?.hostname || "127.0.0.1",
            origin: parsed?.origin || "http://127.0.0.1:11434",
        };
    }
    const host = parsed?.hostname || "";
    return {
        kind: "user_custom",
        label: host ? `用户自配 ${host}` : "用户自配外部接口",
        hostname: host,
        origin: parsed?.origin || "",
    };
}

export interface LvAiGateContext {
    source?: string;
    pluginId?: string;
    channel?: string;
    endpoint?: string;
    url?: string;
    usesSharedKey?: boolean;
    expectedOrigin?: string;
    storage?: LvGateStorageLike | null;
}

export function assertLvAiChannelAllowed(
    ctx: LvAiGateContext
): LvAiDestinationInfo & { pluginId: string } {
    const pluginId = normalizeLvPluginId(ctx?.pluginId || ctx?.source);
    const toggles = getLvEcosystemToggles(ctx?.storage);
    const dest = resolveLvAiDestinationLabel(ctx || {});

    if (toggles.aiSiyuanOnly === true) {
        const isSiyuanPath = dest.kind === "siyuan" || dest.kind === "rule_fallback";
        if (!isSiyuanPath) {
            throw new LvAiPolicyBlockedError("ai_siyuan_only", pluginId, dest.kind);
        }
    }

    if (ctx?.usesSharedKey === true && !isLvPluginSharedKeyAllowed(pluginId, ctx?.storage)) {
        throw new LvAiPolicyBlockedError("ai_shared_key_denied", pluginId, dest.kind);
    }

    const expectedOrigin = String(ctx?.expectedOrigin || "").trim();
    if (expectedOrigin && dest.kind !== "siyuan" && dest.kind !== "rule_fallback") {
        if (!dest.origin || dest.origin !== expectedOrigin) {
            throw new LvAiPolicyBlockedError("ai_origin_mismatch", pluginId, dest.kind);
        }
    }

    if (dest.kind !== "rule_fallback") {
        const ch = String(ctx?.channel || "").trim().toLowerCase();
        const raw = String(ctx?.url || ctx?.endpoint || "").trim();
        const bad = () => { throw new LvAiPolicyBlockedError("ai_endpoint_blocked", pluginId, dest.kind, "AI 端点不安全"); };
        if (/^siyuan(_editor|_legacy)?$/.test(ch)) {
            if (raw && !isSafeRelPath(raw, true)) bad();
        } else if (!ch && raw.startsWith("/") && !raw.startsWith("//")) {
            if (!isSafeRelPath(raw, false)) bad();
        } else if (raw && (raw.startsWith("/") || raw.startsWith("\\") || !parseUrlSafe(raw, dest.kind === "ollama"))) {
            bad();
        }
    }

    return {
        ...dest,
        pluginId,
    };
}

export const lvAiGate = {
    LV_ECOSYSTEM_TOGGLES_KEY,
    LV_BLOCK_ASSISTANT_MASTER_KEY,
    LV_AI_CONFIG_CHANGED_EVENT,
    LV_ECOSYSTEM_PLUGIN_IDS,
    SOURCE_ALIAS_TO_PLUGIN_ID,
    LvAiPolicyBlockedError,
    normalizeLvPluginId,
    getLvEcosystemToggles,
    setLvEcosystemToggles,
    isLvPluginSharedKeyAllowed,
    resolveLvAiDestinationLabel,
    assertLvAiChannelAllowed,
    getLvAiConfigEpoch,
    bumpLvAiConfigEpoch,
};

/* ========================================================================= */
/* 9. Owner 生命周期（KIT-10）：显式 install/uninstall，禁止 import 期写全局   */
/* ========================================================================= */

const LV_KIT_RUNTIME_KEY = "__LV_KIT_RUNTIME_V2__";

function getKitRuntimeHost(): any {
    try {
        if (typeof window !== "undefined") return window;
        if (typeof globalThis !== "undefined") return globalThis;
    } catch { /* ignore */ }
    return null;
}

function getKitRuntimeModule(name: string): { rt: any; mod: any } | null {
    const w = getKitRuntimeHost();
    if (!w) return null;
    try {
        let rt = w[LV_KIT_RUNTIME_KEY];
        if (!rt || rt.version !== 2 || !rt.modules || typeof rt.modules !== "object") {
            rt = { version: 2, modules: {}, aiHub: { owners: new Set<string>() } };
            w[LV_KIT_RUNTIME_KEY] = rt;
        }
        if (!rt.aiHub || !rt.aiHub.owners || typeof rt.aiHub.owners.add !== "function") rt.aiHub = { owners: new Set<string>() };
        let mod = rt.modules[name];
        if (!mod || typeof mod !== "object") {
            mod = { owners: new Set<string>() };
            rt.modules[name] = mod;
        }
        if (!mod.owners || typeof mod.owners.add !== "function" || typeof mod.owners.has !== "function") {
            mod.owners = new Set<string>(Array.isArray(mod.owners) ? mod.owners : []);
        }
        return { rt, mod };
    } catch { return null; }
}

function patchRuntimeGlobal(target: any, key: string, nextValue: any, saved: Array<{ target: any; key: string; had: boolean; value: any; written: any }>): void {
    if (!target) return;
    let had = false, value: any;
    try { had = Object.prototype.hasOwnProperty.call(target, key); value = target[key]; } catch { /* ignore */ }
    try { target[key] = nextValue; } catch { return; }
    saved.push({ target, key, had, value, written: nextValue });
}

function isNoticeGateShell(value: any): boolean {
    return Boolean(value && typeof value === "object" && (value as any).__lvNoticeGateShell === true);
}

function restoreRuntimeGlobals(saved: Array<{ target: any; key: string; had: boolean; value: any; written: any }>): void {
    for (let i = saved.length - 1; i >= 0; i--) {
        const rec = saved[i]!;
        try {
            if (rec.target[rec.key] !== rec.written) continue;
            if (rec.had && !(rec.key === "__LV_AI_GATE__" && isNoticeGateShell(rec.value))) rec.target[rec.key] = rec.value;
            else delete rec.target[rec.key];
        } catch { /* ignore */ }
    }
}

const gateRuntimeGlobalTargets = (): any[] => {
    const out: any[] = [];
    try { if (typeof window !== "undefined") out.push(window); } catch { /* ignore */ }
    try { if (typeof globalThis !== "undefined" && !out.includes(globalThis as any)) out.push(globalThis); } catch { /* ignore */ }
    return out;
};

export function isLvAiGateRuntimeInstalled(): boolean {
    const slot = getKitRuntimeModule("gate");
    return Boolean(slot && slot.mod.owners && slot.mod.owners.size > 0);
}

export function installLvAiGateRuntime(owner: string): () => void {
    const ownerId = String(owner || "").trim();
    const slot = ownerId ? getKitRuntimeModule("gate") : null;
    if (!slot) return () => { /* noop */ };
    const { rt, mod } = slot;
    if (mod.owners.has(ownerId)) return () => { /* idempotent existing owner */ };
    let disposed = false;
    const uninstall = (): void => {
        if (disposed) return;
        disposed = true;
        try { mod.owners.delete(ownerId); } catch { /* ignore */ }
        if (!mod.owners || mod.owners.size > 0) return;
        try {
            const noticeActive = Boolean(rt?.modules?.notice?.owners && rt.modules.notice.owners.size > 0);
            const shellFactory = typeof mod.shellFactory === "function" ? mod.shellFactory : null;
            if (noticeActive) {
                if (shellFactory) {
                    const shell = shellFactory();
                    try { (shell as any).__lvNoticeGateShell = true; } catch { /* ignore */ }
                    for (const target of gateRuntimeGlobalTargets()) {
                        try { target.__LV_AI_GATE__ = shell; } catch { /* ignore */ }
                    }
                } else {
                    for (const target of gateRuntimeGlobalTargets()) {
                        try { if (target.__LV_AI_GATE__ === lvAiGate) delete target.__LV_AI_GATE__; } catch { /* ignore */ }
                    }
                }
            } else {
                restoreRuntimeGlobals(Array.isArray(mod.savedGlobals) ? mod.savedGlobals : []);
            }
            if (rt?.modules?.gate === mod) delete rt.modules.gate;
        } catch { /* ignore */ }
    };
    mod.owners.add(ownerId);
    if (mod.owners.size === 1) {
        const saved: Array<{ target: any; key: string; had: boolean; value: any; written: any }> = [];
        for (const target of gateRuntimeGlobalTargets()) patchRuntimeGlobal(target, "__LV_AI_GATE__", lvAiGate, saved);
        mod.savedGlobals = saved;
    }
    return uninstall;
}
