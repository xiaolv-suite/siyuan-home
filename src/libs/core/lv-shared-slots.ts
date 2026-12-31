// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-shared-slots.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · canonical sharedSlots 命名注册表与旧 __LV_*__ 双写兼容层 (W5-B3 P1)
 *
 * 设计约束：
 * 1. 唯一事实源仍是 canonical `Symbol.for("xiaolv.runtime.v2")` 状态树（protocol=200 / abiMajor=2）；
 *    sharedSlots 挂在同一对象上，不新建任何全局属性/窗口键。
 * 2. slot 名必须带命名空间：`runtime.*` / `ecosystem.*` / `plugin.<pluginId>.*`，
 *    禁止裸键与旧 `__LV_*__` 形态（`assertSharedSlotName` 强制校验）。
 * 3. 支持 shared 运行时与 light-shell（外置 runtime 缺失/未加载）：
 *    light-shell 下仍可共享读写同一 canonical Symbol 状态，但不依赖 lease、不加 lease fencing。
 * 4. owner 登记/释放幂等：同 owner 可多次登记拿到独立 token；最后 owner 释放时销毁 slot；
 *    重复 release 幂等返回 alreadyReleased，不误删其它 owner/token。
 * 5. 冲突/版本策略：
 *    - version 默认 1，低于现有 version 或无匹配 expectedVersion 一律 `stale_version` 拒绝；
 *    - 不同 owner 写同一 slot：默认 `reject`（`owner_conflict`），可显式 `highest-version`（更高版本才覆盖）
 *      或 `replace`；
 *    - 拒绝写入时计入 conflictRejections 诊断，不修改 slot/legacy。
 * 6. 兼容层：`readLegacyOrSlot` 先读 canonical slot、未初始化则回退旧全局（计入 legacyFallbackReads）；
 *    `writeSharedSlot(..., { legacyKey, mirror })` 默认双写镜像旧全局（直到 P3 兼容窗关闭），
 *    旧插件继续直接读写 `__LV_*__` 不受影响；`deleteSharedSlot(..., { mirrorDelete })` 仅在显式开启且
 *    旧全局仍等于 slot 值时删除旧键，避免误删旧代码的新写入。
 */
import {
    ensureRuntimeV2State,
    peekRuntimeV2State,
    type RuntimeV2State,
} from "./lv-runtime-v2";

export const LV_SHARED_SLOT_PROTOCOL = 1;
export const LV_SHARED_SLOT_NAME_PREFIXES = ["runtime", "plugin", "ecosystem"] as const;
export const LV_SHARED_SLOT_LEGACY_MIRROR_DEFAULT = true;
export const LV_LEGACY_GLOBAL_KEY_RE = /^__LV_[A-Z0-9_]+__$/;
const SLOT_SEGMENT_RE = /^[a-z0-9][a-z0-9_-]*$/;

/**
 * 常用 canonical slot 名（避免各仓再次出现裸键；新 slot 名必须符合 isValidSharedSlotName）。
 * `plugin.<pluginId>.*` 留给插件专属 slot。
 */
export const LV_SHARED_SLOTS = Object.freeze({
    noticeHub: "runtime.notice.hub",
    ticker: "runtime.ticker",
    surfaceStack: "runtime.surface.stack",
    aiHub: "runtime.ai.hub",
    aiGate: "runtime.ai.gate",
    aiRouter: "runtime.ai.router",
    aiGateway: "runtime.ai.gateway",
    aiConfigRevision: "runtime.ai.config-revision",
    blockAssistantHub: "runtime.block-assistant.hub",
    launchpad: "runtime.launchpad",
    launchpadRegistry: "runtime.launchpad.registry",
    launchpadLeaderEpoch: "runtime.launchpad.leader-epoch",
    launchpadLeaderProxy: "runtime.launchpad.leader-proxy",
    activityStream: "runtime.activity.stream",
    omnisearch: "runtime.omnisearch",
    automation: "runtime.automation",
    snapshotVault: "runtime.vault.snapshot",
    kitVersion: "runtime.kit.version",
    kitAssetOwnerPlugin: "runtime.kit.asset-owner-plugin",
    kitAiHubSource: "runtime.kit.ai-hub-source",
    backupHub: "runtime.backup.hub",
    uiPrefsCache: "runtime.ui.prefs.cache",
    themeSingleton: "runtime.theme.singleton",
    bridgeDiagnostics: "runtime.bridge.diagnostics",
    bridgeInFlight: "runtime.bridge.inflight",
    bridgeActiveFrames: "runtime.bridge.active-frames",
    secretHostDiagnostics: "runtime.secret-host.diagnostics",
    secretHostWriteQueue: "runtime.secret-host.write-queue",
    aiRouterProtocolConflict: "runtime.ai.router-protocol-conflict",
    aiPublicFreeExpectedOrigin: "runtime.ai.public-free-expected-origin",
    safeMode: "runtime.safe-mode",
    safeModeRecovery: "runtime.safe-mode.recovery",
    focusTrapStack: "runtime.ui.focus-trap-stack",
    portalClosers: "runtime.ui.portal-closers",
    ecosystemToggles: "runtime.config.ecosystem-toggles",
    muteSyncBag: "runtime.ui.mute-sync-bag",
    topbarConvergenceTimer: "runtime.launchpad.topbar-convergence-timer",
    desktopThemeObserver: "runtime.launchpad.desktop-theme-observer",
    desktopToolbarObserver: "runtime.launchpad.desktop-toolbar-observer",
    mobileTopbarObserver: "runtime.launchpad.mobile-topbar-observer",
    mobileEntryHealTimer: "runtime.launchpad.mobile-entry-heal-timer",
    desktopEntryCreating: "runtime.launchpad.desktop-entry-creating",
    baCustomHotkeyWired: "runtime.ba.custom-hotkey-wired",
    bedlineTicker: "runtime.launchpad.bedline-ticker",
    bedlineTickerOff: "runtime.launchpad.bedline-ticker-off",
    activityTickerOff: "runtime.launchpad.activity-ticker-off",
    launchpadOnboardingDone: "runtime.launchpad.onboarding-done",
    mobileTopbarUnfit: "runtime.launchpad.mobile-topbar-unfit",
    muteUntilCache: "runtime.notice.mute-until-cache",
    snoozeUntilCache: "runtime.notice.snooze-until-cache",
    doctorChecks: "runtime.doctor.checks",
    doctorBudgets: "runtime.doctor.budgets",
    aiProgressSuppressor: "runtime.ai.progress-suppressor",
    compassDesktopOwners: "runtime.launchpad.desktop-owners",
    baNativeActive: "runtime.ba.native-active",
    baNativeHosts: "runtime.ba.native-hosts",
    kitChunkStyles: "runtime.kit.chunk-styles",
    firstRunState: "runtime.notice.first-run-state",
    firstRunStateNode: "runtime.notice.first-run-state-node",
    compassDockState: "runtime.compass.dock-state",
    compassDockNodeBag: "runtime.compass.dock-node-bag",
    docLocks: "runtime.daily.doc-locks",
    activeLockTokens: "runtime.daily.active-lock-tokens",
    launchpadCmdRegistered: "runtime.launchpad.cmd-registered",
    launchpadCmdOwner: "runtime.launchpad.cmd-owner",
    launchpadCmdCandidates: "runtime.launchpad.cmd-candidates",
    searchProviders: "runtime.omnisearch.providers",
    automationRules: "runtime.automation.rules",
    mobileEntryOwners: "runtime.launchpad.mobile-entry-owners",
    mobileEntryReconcilers: "runtime.launchpad.mobile-entry-reconcilers",
    desktopEntryOwners: "runtime.launchpad.desktop-entry-owners",
    customConfigSections: "runtime.launchpad.custom-config-sections",
} as const);

export type SharedSlotHost = Record<string | symbol, any>;
export type SharedSlotMode = "shared" | "light-shell";
export type SharedSlotConflictPolicy = "reject" | "replace" | "highest-version";

export interface SharedSlotSnapshot<T = unknown> {
    name: string;
    value: T | undefined;
    version: number;
    protocol: number;
    ownerId: string | null;
    owners: string[];
    createdAt: number;
    updatedAt: number;
    revision: number;
    mode: SharedSlotMode;
    legacyKey?: string;
}

export interface SharedSlotWriteOptions {
    ownerId?: string;
    version?: number;
    expectedVersion?: number;
    conflictPolicy?: SharedSlotConflictPolicy;
    legacyKey?: string;
    mirror?: boolean;
}

export type SharedSlotWriteReason = "ok" | "stale_version" | "owner_conflict";
export type SharedSlotMirrorSkipReason = "mirror_disabled" | "frozen_host";

export interface SharedSlotWriteResult<T = unknown> {
    ok: boolean;
    reason: SharedSlotWriteReason;
    slot?: SharedSlotSnapshot<T>;
    mirrored: boolean;
    mirrorSkippedReason?: SharedSlotMirrorSkipReason;
}

export interface SharedSlotDeleteOptions {
    ownerId?: string;
    force?: boolean;
    legacyKey?: string;
    /** 默认 false：兼容窗内保留旧全局值；仅在显式开启且旧值仍等于 slot 值时删除。 */
    mirrorDelete?: boolean;
}

export interface SharedSlotDeleteResult {
    ok: boolean;
    deleted: boolean;
    reason: "deleted" | "not_found" | "owners_remaining" | "not_owner";
    remainingOwners: number;
    legacyDeleted: boolean;
}

export interface SharedSlotOwnerOptions<T = unknown> {
    init?: T | (() => T);
    version?: number;
    expectedVersion?: number;
    conflictPolicy?: SharedSlotConflictPolicy;
    legacyKey?: string;
    mirror?: boolean;
}

export interface SharedSlotReleaseResult {
    released: boolean;
    alreadyReleased: boolean;
    disposed: boolean;
    remainingOwners: number;
}

export interface SharedSlotOwnerHandle<T = unknown> {
    readonly slotName: string;
    readonly ownerId: string;
    readonly token: string;
    isActive: () => boolean;
    get: () => T | undefined;
    set: (value: T, options?: Omit<SharedSlotWriteOptions, "ownerId">) => SharedSlotWriteResult<T>;
    release: () => SharedSlotReleaseResult;
}

export interface SharedSlotsDiagnostics {
    protocol: number;
    mode: SharedSlotMode;
    sharedSlotCount: number;
    slots: string[];
    legacyMirrorWrites: number;
    legacyFallbackReads: number;
    legacyMirrorSkips: number;
    conflictRejections: number;
}

interface InternalSharedSlotRecord<T = unknown> {
    name: string;
    value: T | undefined;
    version: number;
    protocol: number;
    ownerId: string | null;
    owners: Map<string, string>;
    createdAt: number;
    updatedAt: number;
    revision: number;
    mode: SharedSlotMode;
    legacyKey?: string;
}

let ownerTokenSeq = 0;

function nowMs(): number {
    return Date.now();
}

function normalizeOwnerId(ownerId: unknown): string | null {
    if (typeof ownerId !== "string") return null;
    const trimmed = ownerId.trim();
    return trimmed ? trimmed : null;
}

function normalizeVersion(version: unknown): number | null {
    if (version === undefined) return 1;
    if (typeof version !== "number" || !Number.isInteger(version) || version < 1) return null;
    return version;
}

export function isValidSharedSlotName(name: unknown): name is string {
    if (typeof name !== "string" || !name || name.length > 160) return false;
    if (name.startsWith("__LV_") || name.includes("__")) return false;
    const parts = name.split(".");
    if (parts.length < 2) return false;
    if (!(LV_SHARED_SLOT_NAME_PREFIXES as readonly string[]).includes(parts[0]!)) return false;
    if (parts[0] === "plugin" && parts.length < 3) return false;
    return parts.every((part) => SLOT_SEGMENT_RE.test(part));
}

export function assertSharedSlotName(name: unknown): string {
    if (!isValidSharedSlotName(name)) {
        throw new Error(
            `[lv-shared-slots] invalid shared slot name ${JSON.stringify(name)} (expected runtime.* / ecosystem.* / plugin.<pluginId>.* with lowercase segments)`
        );
    }
    return name;
}

export function isLegacyGlobalKey(key: unknown): key is string {
    return typeof key === "string" && LV_LEGACY_GLOBAL_KEY_RE.test(key);
}

export function assertLegacyGlobalKey(key: unknown): string {
    if (!isLegacyGlobalKey(key)) {
        throw new Error(`[lv-shared-slots] invalid legacy global key ${JSON.stringify(key)} (expected __LV_*__)`);
    }
    return key;
}

function getSlotMap(state: RuntimeV2State): Map<string, InternalSharedSlotRecord> {
    if (!(state.sharedSlots instanceof Map)) state.sharedSlots = new Map();
    return state.sharedSlots as Map<string, InternalSharedSlotRecord>;
}

function currentMode(state: RuntimeV2State): SharedSlotMode {
    return state.activeCore ? "shared" : "light-shell";
}

function makeSnapshot<T>(record: InternalSharedSlotRecord<T>, state: RuntimeV2State): SharedSlotSnapshot<T> {
    const snapshot: SharedSlotSnapshot<T> = {
        name: record.name,
        value: record.value,
        version: record.version,
        protocol: record.protocol,
        ownerId: record.ownerId,
        owners: [...new Set(record.owners.values())],
        createdAt: record.createdAt,
        updatedAt: record.updatedAt,
        revision: record.revision,
        mode: currentMode(state),
    };
    if (record.legacyKey) snapshot.legacyKey = record.legacyKey;
    return snapshot;
}

/** 只读检测已存在的 slot（不创建 canonical 状态）。 */
export function peekSharedSlot<T = unknown>(host: SharedSlotHost, slotName: string): T | undefined {
    const name = assertSharedSlotName(slotName);
    const state = peekRuntimeV2State(host);
    if (!state) return undefined;
    const record = getSlotMap(state).get(name);
    return record ? (record.value as T | undefined) : undefined;
}

/**
 * 读取 slot；不存在且提供 init 时幂等初始化（走 writeSharedSlot，受版本/冲突策略约束）。
 */
export function getSharedSlot<T = unknown>(
    host: SharedSlotHost,
    slotName: string,
    init?: T | (() => T),
    options: SharedSlotWriteOptions = {}
): T | undefined {
    const name = assertSharedSlotName(slotName);
    const existingState = peekRuntimeV2State(host);
    if (existingState) {
        const existing = getSlotMap(existingState).get(name);
        if (existing && existing.value !== undefined) return existing.value as T;
    }
    if (init === undefined) return undefined;
    const value = typeof init === "function" ? (init as () => T)() : init;
    const written = writeSharedSlot<T>(host, name, value, options);
    if (!written.ok) {
        throw new Error(`[lv-shared-slots] getSharedSlot(${name}) failed: ${written.reason}`);
    }
    return value;
}

/**
 * 写 slot，并（默认）镜像写旧全局键：`net code`/新代码读 slot，旧内联代码读旧全局仍生效。
 */
export function writeSharedSlot<T = unknown>(
    host: SharedSlotHost,
    slotName: string,
    value: T,
    options: SharedSlotWriteOptions = {}
): SharedSlotWriteResult<T> {
    const name = assertSharedSlotName(slotName);
    if (options.legacyKey !== undefined) assertLegacyGlobalKey(options.legacyKey);
    const version = normalizeVersion(options.version);
    if (version === null) {
        throw new RangeError("[lv-shared-slots] version must be a positive integer");
    }
    const state = ensureRuntimeV2State(host);
    const slots = getSlotMap(state);
    const existing = slots.get(name) as InternalSharedSlotRecord<T> | undefined;
    const ownerId = normalizeOwnerId(options.ownerId) ?? existing?.ownerId ?? null;
    const policy = options.conflictPolicy ?? "reject";
    const reject = (reason: SharedSlotWriteReason): SharedSlotWriteResult<T> => {
        state.sharedSlotConflictRejections += 1;
        return { ok: false, reason, mirrored: false };
    };

    if (existing) {
        if (options.expectedVersion !== undefined && existing.version !== options.expectedVersion) {
            return reject("stale_version");
        }
        if (version < existing.version) {
            return reject("stale_version");
        }
        if (existing.ownerId && ownerId && existing.ownerId !== ownerId) {
            if (policy === "reject") return reject("owner_conflict");
            if (policy === "highest-version" && version <= existing.version) {
                return reject("owner_conflict");
            }
        }
    }

    const now = nowMs();
    const record: InternalSharedSlotRecord<T> = existing || {
        name,
        value: undefined,
        version,
        protocol: LV_SHARED_SLOT_PROTOCOL,
        ownerId,
        owners: new Map(),
        createdAt: now,
        updatedAt: now,
        revision: 0,
        mode: currentMode(state),
    };
    record.value = value;
    record.version = version;
    record.protocol = LV_SHARED_SLOT_PROTOCOL;
    record.ownerId = ownerId;
    record.updatedAt = now;
    record.revision += 1;
    record.mode = currentMode(state);
    const legacyKey = options.legacyKey ?? record.legacyKey;
    if (legacyKey) record.legacyKey = legacyKey;
    slots.set(name, record);

    let mirrored = false;
    let mirrorSkippedReason: SharedSlotMirrorSkipReason | undefined;
    if (legacyKey) {
        if (options.mirror === false) {
            state.sharedSlotLegacyMirrorSkips += 1;
            mirrorSkippedReason = "mirror_disabled";
        } else {
            try {
                (host as Record<string, any>)[legacyKey] = value;
                mirrored = true;
                state.sharedSlotLegacyMirrorWrites += 1;
            } catch {
                state.sharedSlotLegacyMirrorSkips += 1;
                mirrorSkippedReason = "frozen_host";
            }
        }
    }
    const result: SharedSlotWriteResult<T> = {
        ok: true,
        reason: "ok",
        slot: makeSnapshot(record, state),
        mirrored,
    };
    if (mirrorSkippedReason) result.mirrorSkippedReason = mirrorSkippedReason;
    return result;
}

/**
 * 双读兼容：先读 canonical slot；未初始化/无值时回退旧 `__LV_*__` 全局并计数。
 */
export function readLegacyOrSlot<T = unknown>(
    host: SharedSlotHost | null | undefined,
    slotName: string,
    legacyKey: string
): T | undefined {
    const name = assertSharedSlotName(slotName);
    assertLegacyGlobalKey(legacyKey);
    if (!host) return undefined;
    const state = ensureRuntimeV2State(host);
    const record = getSlotMap(state).get(name);
    if (record && record.value !== undefined) {
        return record.value as T;
    }
    state.sharedSlotLegacyFallbackReads += 1;
    try {
        return (host as Record<string, any>)[legacyKey] as T | undefined;
    } catch {
        return undefined;
    }
}

/** 删除 slot；有权属 owner 时默认拒绝（先 release owner），force 可强制清理。 */
export function deleteSharedSlot(
    host: SharedSlotHost,
    slotName: string,
    options: SharedSlotDeleteOptions = {}
): SharedSlotDeleteResult {
    const name = assertSharedSlotName(slotName);
    if (options.legacyKey !== undefined) assertLegacyGlobalKey(options.legacyKey);
    const state = peekRuntimeV2State(host);
    if (!state) {
        return { ok: true, deleted: false, reason: "not_found", remainingOwners: 0, legacyDeleted: false };
    }
    const slots = getSlotMap(state);
    const record = slots.get(name);
    if (!record) {
        return { ok: true, deleted: false, reason: "not_found", remainingOwners: 0, legacyDeleted: false };
    }
    const remainingOwners = record.owners.size;
    if (!options.force && remainingOwners > 0) {
        const ownerId = normalizeOwnerId(options.ownerId);
        const isOwner = ownerId !== null && [...record.owners.values()].includes(ownerId);
        return {
            ok: false,
            deleted: false,
            reason: ownerId !== null && !isOwner ? "not_owner" : "owners_remaining",
            remainingOwners,
            legacyDeleted: false,
        };
    }
    slots.delete(name);
    let legacyDeleted = false;
    const legacyKey = options.legacyKey ?? record.legacyKey;
    if (legacyKey && options.mirrorDelete === true) {
        try {
            const target = host as Record<string, any>;
            if (target[legacyKey] === record.value) {
                delete target[legacyKey];
                legacyDeleted = true;
            }
        } catch {}
    }
    return { ok: true, deleted: true, reason: "deleted", remainingOwners, legacyDeleted };
}

/**
 * 登记 slot owner：同一 owner 多次登记得到独立 token（支持重入/热重载幂等），
 * 最后 owner 释放自动销毁 slot 记录（兼容窗内旧全局镜像保留，不误删旧写入）。
 */
export function registerSharedSlotOwner<T = unknown>(
    host: SharedSlotHost,
    slotName: string,
    ownerId: string,
    options: SharedSlotOwnerOptions<T> = {}
): SharedSlotOwnerHandle<T> {
    const name = assertSharedSlotName(slotName);
    const owner = normalizeOwnerId(ownerId);
    if (!owner) throw new Error("[lv-shared-slots] ownerId must be a non-empty string");
    if (options.legacyKey !== undefined) assertLegacyGlobalKey(options.legacyKey);
    const version = normalizeVersion(options.version);
    if (version === null) {
        throw new RangeError("[lv-shared-slots] version must be a positive integer");
    }
    const state = ensureRuntimeV2State(host);
    const slots = getSlotMap(state);
    let record = slots.get(name) as InternalSharedSlotRecord<T> | undefined;
    const createdHere = !record;
    if (!record) {
        const now = nowMs();
        record = {
            name,
            value: undefined,
            version,
            protocol: LV_SHARED_SLOT_PROTOCOL,
            ownerId: owner,
            owners: new Map(),
            createdAt: now,
            updatedAt: now,
            revision: 0,
            mode: currentMode(state),
        };
        if (options.legacyKey) record.legacyKey = options.legacyKey;
        slots.set(name, record);
    }
    if (options.init !== undefined) {
        const value = typeof options.init === "function" ? (options.init as () => T)() : options.init;
        const written = writeSharedSlot<T>(host, name, value, {
            ownerId: owner,
            version: options.version,
            expectedVersion: options.expectedVersion,
            conflictPolicy: options.conflictPolicy,
            legacyKey: options.legacyKey,
            mirror: options.mirror,
        });
        if (!written.ok) {
            if (createdHere) slots.delete(name);
            throw new Error(`[lv-shared-slots] registerSharedSlotOwner(${name}) init failed: ${written.reason}`);
        }
        record = slots.get(name) as InternalSharedSlotRecord<T>;
    } else if (options.legacyKey) {
        record.legacyKey = options.legacyKey;
    }
    const token = `${owner}#${++ownerTokenSeq}`;
    record.owners.set(token, owner);
    let active = true;
    const handle: SharedSlotOwnerHandle<T> = {
        slotName: name,
        ownerId: owner,
        token,
        isActive: () => {
            if (!active) return false;
            const current = getSlotMap(ensureRuntimeV2State(host)).get(name);
            return Boolean(current && current.owners.has(token));
        },
        get: () => peekSharedSlot<T>(host, name),
        set: (value, writeOptions = {}) =>
            writeSharedSlot<T>(host, name, value, { ...writeOptions, ownerId: owner }),
        release: () => {
            if (!active) {
                const remaining = getSlotMap(ensureRuntimeV2State(host)).get(name)?.owners.size ?? 0;
                return { released: false, alreadyReleased: true, disposed: false, remainingOwners: remaining };
            }
            active = false;
            const current = getSlotMap(ensureRuntimeV2State(host)).get(name);
            if (!current) {
                return { released: false, alreadyReleased: false, disposed: true, remainingOwners: 0 };
            }
            const removed = current.owners.delete(token);
            if (removed && current.owners.size === 0) {
                getSlotMap(ensureRuntimeV2State(host)).delete(name);
                return { released: true, alreadyReleased: false, disposed: true, remainingOwners: 0 };
            }
            return {
                released: removed,
                alreadyReleased: false,
                disposed: false,
                remainingOwners: current.owners.size,
            };
        },
    };
    return handle;
}

export function inspectSharedSlots(host?: SharedSlotHost): SharedSlotsDiagnostics {
    const target = host ?? (globalThis as unknown as SharedSlotHost);
    const state = peekRuntimeV2State(target);
    if (!state) {
        return {
            protocol: LV_SHARED_SLOT_PROTOCOL,
            mode: "light-shell",
            sharedSlotCount: 0,
            slots: [],
            legacyMirrorWrites: 0,
            legacyFallbackReads: 0,
            legacyMirrorSkips: 0,
            conflictRejections: 0,
        };
    }
    const slots = getSlotMap(state);
    return {
        protocol: LV_SHARED_SLOT_PROTOCOL,
        mode: currentMode(state),
        sharedSlotCount: slots.size,
        slots: [...slots.keys()].sort(),
        legacyMirrorWrites: state.sharedSlotLegacyMirrorWrites,
        legacyFallbackReads: state.sharedSlotLegacyFallbackReads,
        legacyMirrorSkips: state.sharedSlotLegacyMirrorSkips,
        conflictRejections: state.sharedSlotConflictRejections,
    };
}
