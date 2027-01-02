// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-privacy-shield.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · 全局投屏隐私盾原语（T-P2-02 A 阶段，根仓独立文件）
 *
 * 目标：8 仓共用同一个「投屏隐私盾」开关，一处热键/按钮切换后，
 * 所有订阅插件在同一帧内获得统一状态，并通过 DOM 属性与 CSS 遮罩敏感节点。
 *
 * 契约：
 * 1. 热键 `⌥⇧⌘P`（兼容非 macOS 的 `Alt+Shift+Ctrl+P`）：按下后切换全局隐私盾状态；
 * 2. 状态跨插件单例共享（canonical shared slot + 旧全局镜像兼容），不落盘、不跨刷新；
 * 3. DOM 契约：`<html data-lv-privacy-shield="on|off">`；
 *    需要被遮罩的节点标注 `data-lv-private`（或 `.lv-private`），
 *    `LV_PRIVACY_SHIELD_CSS` 只做视觉模糊/防选择/禁指针，不改任何正文数据；
 * 4. `installLvPrivacyShield` 幂等、多插件引用计数，最后一个持有者释放才移除热键监听；
 * 5. 隐私盾只影响展示，不写闪卡/人脉/正文，不发起任何网络请求。
 *
 * 本文件为 T-P2-02 A 阶段原语，仅落根仓；B 阶段再投影 8 仓逐仓接入。
 */

import {
    peekSharedSlot,
    readLegacyOrSlot,
    writeSharedSlot,
} from "./lv-shared-slots";
import { isImeComposing } from "./lv-ime";

export const LV_PRIVACY_SHIELD_ATTR = "data-lv-privacy-shield";
export const LV_PRIVACY_PRIVATE_ATTR = "data-lv-private";
export const LV_PRIVACY_SHIELD_EVENT = "lv-privacy-shield-change";
export const LV_PRIVACY_SHIELD_STYLE_ID = "lv-privacy-shield-style";
export const LV_PRIVACY_SHIELD_SHORTCUT_LABEL = "⌥⇧⌘P";
export const LV_PRIVACY_SHIELD_SHORTCUT_ARIA = "Alt+Shift+Meta+P";
export const LV_PRIVACY_SHIELD_SLOT = "runtime.ui.privacy-shield";
const LEGACY_SHIELD_KEY = "__LV_PRIVACY_SHIELD_V1__";

export interface LvPrivacyShieldSnapshot {
    on: boolean;
    revision: number;
    updatedAt: number;
}

interface LvPrivacyShieldState extends LvPrivacyShieldSnapshot {
    protocol: 1;
    subscribers: Set<(snapshot: LvPrivacyShieldSnapshot) => void>;
    installTokens: Set<object>;
    hotkeyTarget: any;
    hotkeyHandler: ((event: any) => void) | null;
}

export interface LvPrivacyShieldOptions {
    source?: string;
    doc?: any;
    now?: number;
}

export interface LvPrivacyShieldInstallOptions {
    win?: any;
    doc?: any;
    captureHotkey?: boolean;
    injectStyle?: boolean;
    source?: string;
}

export const LV_PRIVACY_SHIELD_CSS = [
    `html[${LV_PRIVACY_SHIELD_ATTR}="on"] [${LV_PRIVACY_PRIVATE_ATTR}],`,
    `html[${LV_PRIVACY_SHIELD_ATTR}="on"] .lv-private{`,
    "filter:blur(9px);-webkit-filter:blur(9px);user-select:none;pointer-events:none;",
    "}",
    `html[${LV_PRIVACY_SHIELD_ATTR}="on"] [${LV_PRIVACY_PRIVATE_ATTR}]::selection,`,
    `html[${LV_PRIVACY_SHIELD_ATTR}="on"] .lv-private::selection{background:transparent;}`,
].join("");

function getHost(): any {
    try {
        if (typeof window !== "undefined" && window) return window;
        if (typeof globalThis !== "undefined") return globalThis;
    } catch {
        /* ignore */
    }
    return {};
}

function normalizeState(raw: any): LvPrivacyShieldState | null {
    if (!raw || typeof raw !== "object") return null;
    if (!(raw.subscribers instanceof Set)) raw.subscribers = new Set();
    if (!(raw.installTokens instanceof Set)) raw.installTokens = new Set();
    raw.protocol = 1;
    raw.on = raw.on === true;
    raw.revision = Number.isFinite(Number(raw.revision)) && Number(raw.revision) >= 0 ? Math.floor(Number(raw.revision)) : 0;
    raw.updatedAt = Number.isFinite(Number(raw.updatedAt)) && Number(raw.updatedAt) >= 0 ? Number(raw.updatedAt) : 0;
    if (!("hotkeyHandler" in raw)) raw.hotkeyHandler = null;
    if (!("hotkeyTarget" in raw)) raw.hotkeyTarget = null;
    return raw as LvPrivacyShieldState;
}

function getState(): LvPrivacyShieldState {
    const host = getHost();
    const existing = normalizeState(readLegacyOrSlot<any>(host, LV_PRIVACY_SHIELD_SLOT, LEGACY_SHIELD_KEY));
    if (existing) {
        if (peekSharedSlot(host, LV_PRIVACY_SHIELD_SLOT) === undefined) {
            writeSharedSlot(host, LV_PRIVACY_SHIELD_SLOT, existing, {
                ownerId: "lv-privacy-shield",
                version: 1,
                legacyKey: LEGACY_SHIELD_KEY,
                mirror: true,
            });
        }
        return existing;
    }
    const state: LvPrivacyShieldState = {
        protocol: 1,
        on: false,
        revision: 0,
        updatedAt: 0,
        subscribers: new Set(),
        installTokens: new Set(),
        hotkeyTarget: null,
        hotkeyHandler: null,
    };
    try {
        writeSharedSlot(host, LV_PRIVACY_SHIELD_SLOT, state, {
            ownerId: "lv-privacy-shield",
            version: 1,
            legacyKey: LEGACY_SHIELD_KEY,
            mirror: true,
        });
    } catch {
        /* 极端宿主降级：仍返回本次内存状态 */
        return state;
    }
    return state;
}

function snapshotOf(state: LvPrivacyShieldState): LvPrivacyShieldSnapshot {
    return { on: state.on === true, revision: state.revision, updatedAt: state.updatedAt };
}

function getDocument(explicit?: any): any {
    if (explicit) return explicit;
    try {
        const host = getHost();
        if (host && host.document) return host.document;
        if (typeof document !== "undefined") return document;
    } catch {
        /* ignore */
    }
    return null;
}

/** 把隐私盾状态写到文档根节点：`<html data-lv-privacy-shield="on|off">`。 */
export function applyLvPrivacyShieldDocument(on: boolean, explicitDoc?: any): boolean {
    const doc = getDocument(explicitDoc);
    const root = doc?.documentElement ?? doc?.body;
    if (!root || typeof root.setAttribute !== "function") return false;
    try {
        root.setAttribute(LV_PRIVACY_SHIELD_ATTR, on ? "on" : "off");
        return true;
    } catch {
        return false;
    }
}

/** 注入一次性遮罩样式（同一文档幂等）。返回 style 元素或 null。 */
export function ensureLvPrivacyShieldStyle(explicitDoc?: any): any {
    const doc = getDocument(explicitDoc);
    if (!doc || typeof doc.createElement !== "function") return null;
    try {
        const existing = typeof doc.getElementById === "function" ? doc.getElementById(LV_PRIVACY_SHIELD_STYLE_ID) : null;
        if (existing) return existing;
        const style = doc.createElement("style");
        style.id = LV_PRIVACY_SHIELD_STYLE_ID;
        style.setAttribute?.("data-lv-privacy-shield-style", "1");
        style.textContent = LV_PRIVACY_SHIELD_CSS;
        const parent = doc.head ?? doc.documentElement ?? doc.body;
        if (parent && typeof parent.appendChild === "function") parent.appendChild(style);
        return style;
    } catch {
        return null;
    }
}

function notify(state: LvPrivacyShieldState, source?: string): void {
    const snapshot = snapshotOf(state);
    for (const listener of Array.from(state.subscribers)) {
        try {
            listener(snapshot);
        } catch {
            /* 单个订阅方异常隔离 */
        }
    }
    try {
        const host = getHost();
        if (typeof host.dispatchEvent === "function" && typeof CustomEvent === "function") {
            host.dispatchEvent(new CustomEvent(LV_PRIVACY_SHIELD_EVENT, {
                detail: { ...snapshot, source: source || "" },
            }));
        }
    } catch {
        /* ignore */
    }
}

export function isLvPrivacyShieldOn(): boolean {
    return getState().on === true;
}

export function getLvPrivacyShieldSnapshot(): LvPrivacyShieldSnapshot {
    return snapshotOf(getState());
}

export function setLvPrivacyShield(on: boolean, options: LvPrivacyShieldOptions = {}): LvPrivacyShieldSnapshot {
    const state = getState();
    const next = on === true;
    const doc = getDocument(options.doc);
    if (state.on === next) {
        applyLvPrivacyShieldDocument(next, doc);
        return snapshotOf(state);
    }
    state.on = next;
    state.revision += 1;
    state.updatedAt = Number.isFinite(Number(options.now)) ? Number(options.now) : Date.now();
    applyLvPrivacyShieldDocument(next, doc);
    notify(state, options.source);
    return snapshotOf(state);
}

export function toggleLvPrivacyShield(options: LvPrivacyShieldOptions = {}): LvPrivacyShieldSnapshot {
    return setLvPrivacyShield(!isLvPrivacyShieldOn(), options);
}

export function subscribeLvPrivacyShield(listener: (snapshot: LvPrivacyShieldSnapshot) => void): () => void {
    if (typeof listener !== "function") return () => {};
    const state = getState();
    state.subscribers.add(listener);
    return () => {
        state.subscribers.delete(listener);
    };
}

export interface LvHotkeyLike {
    code?: string;
    key?: string;
    altKey?: boolean;
    shiftKey?: boolean;
    metaKey?: boolean;
    ctrlKey?: boolean;
    isComposing?: boolean;
    keyCode?: number;
    which?: number;
    repeat?: boolean;
}

/** 判定键盘事件是否命中全局隐私盾热键：⌥⇧⌘P / Alt+Shift+Ctrl+P。 */
export function isLvPrivacyShieldHotkey(event: LvHotkeyLike | null | undefined): boolean {
    if (!event || typeof event !== "object") return false;
    if (isImeComposing(event)) return false;
    if (event.altKey !== true || event.shiftKey !== true) return false;
    if (event.metaKey !== true && event.ctrlKey !== true) return false;
    const code = String(event.code ?? "").trim().toLowerCase();
    const key = String(event.key ?? "").trim().toLowerCase();
    return code === "keyp" || key === "p";
}

/**
 * 安装全局隐私盾热键与样式（多插件引用计数，幂等）。
 * 返回释放函数：只释放本次 install 的持有 token；最后一个持有者释放时移除热键。
 */
export function installLvPrivacyShield(options: LvPrivacyShieldInstallOptions = {}): () => void {
    const host = options.win ?? getHost();
    const doc = getDocument(options.doc);
    const state = getState();
    const token = {};
    state.installTokens.add(token);
    if (options.injectStyle !== false) ensureLvPrivacyShieldStyle(doc);
    applyLvPrivacyShieldDocument(state.on, doc);
    if (options.captureHotkey !== false && state.installTokens.size === 1 && !state.hotkeyHandler) {
        if (host && typeof host.addEventListener === "function") {
            const handler = (event: any) => {
                if (!isLvPrivacyShieldHotkey(event)) return;
                try {
                    event.preventDefault?.();
                    event.stopPropagation?.();
                } catch {
                    /* ignore */
                }
                toggleLvPrivacyShield({ source: options.source, doc });
            };
            try {
                host.addEventListener("keydown", handler, true);
                state.hotkeyTarget = host;
                state.hotkeyHandler = handler;
            } catch {
                /* ignore */
            }
        }
    }
    let disposed = false;
    return () => {
        if (disposed) return;
        disposed = true;
        state.installTokens.delete(token);
        if (state.installTokens.size === 0 && state.hotkeyHandler) {
            try {
                state.hotkeyTarget?.removeEventListener?.("keydown", state.hotkeyHandler, true);
            } catch {
                /* ignore */
            }
            state.hotkeyHandler = null;
            state.hotkeyTarget = null;
        }
    };
}

/** 测试与宿主重置用：仅清理当前窗口隐私盾内存状态（不写盘）。 */
export function resetLvPrivacyShieldForTests(): void {
    const host = getHost();
    const state = getState();
    if (state.hotkeyHandler) {
        try {
            state.hotkeyTarget?.removeEventListener?.("keydown", state.hotkeyHandler, true);
        } catch {
            /* ignore */
        }
    }
    state.on = false;
    state.revision = 0;
    state.updatedAt = 0;
    state.subscribers.clear();
    state.installTokens.clear();
    state.hotkeyTarget = null;
    state.hotkeyHandler = null;
    try {
        writeSharedSlot(host, LV_PRIVACY_SHIELD_SLOT, state, {
            ownerId: "lv-privacy-shield",
            version: 1,
            legacyKey: LEGACY_SHIELD_KEY,
            mirror: true,
            conflictPolicy: "replace",
        });
    } catch {
        /* ignore */
        return;
    }
}
