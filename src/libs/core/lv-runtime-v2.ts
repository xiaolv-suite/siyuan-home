// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-runtime-v2.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · 单窗单主运行时租约与能力协商内核 (lv-runtime-v2.ts)
 *
 * Wave 0-B 纯无界面底座（Headless Core）：
 * 1. Opaque leaseToken + epoch / generation fencing（废除 Set<pluginName>）；
 * 2. SemVer 能力协商（abiMajor === 2 内高版本无缝接管，跨 abiMajor 不强覆盖）；
 * 3. retire(expectedEpoch) 原子交棒（取消/阻断旧 Promise 迟到写，不自动写共享 petal）；
 * 4. settingsWindow: true / openInWindow: true 跳过宿主挂载（只读/非协调）；
 * 5. 单插件无共享运行时 / 能力缺失 / 跨主版本时的 <= 8 KB 本地轻壳回退（0 报错、零外网拉包）；
 * 6. 严禁包含任何 UI / CSS / 样式注入逻辑，仅通过纯无界面生命周期回调协作。
 */

export const LV_RUNTIME_PROTOCOL_VERSION = 200;
export const LV_RUNTIME_ABI_MAJOR = 2;
export const LV_RUNTIME_SYMBOL_KEY = "xiaolv.runtime.v2";
export const LOCAL_LIGHT_SHELL_MAX_BYTES = 8192;

export interface ParsedSemver {
    raw: string;
    major: number;
    minor: number;
    patch: number;
    valid: boolean;
}

export interface RuntimeCoreInstance {
    readonly semver: string;
    readonly epoch: number;
    readonly capabilities: ReadonlySet<string>;
    readonly abortSignal: AbortSignal;
    isRetired: () => boolean;
    retire: (expectedEpoch: number) => RetireResult;
    onRetire: (listener: () => void) => () => void;
    writeWithFencing: <T>(
        capturedEpoch: number,
        capturedLeaseToken: string,
        commitFn: () => T
    ) => GuardedResult<T>;
}

export interface RetireResult {
    retired: boolean;
    reason: "retired" | "epoch_mismatch" | "already_retired";
    epoch: number;
}

export interface GuardedResult<T> {
    accepted: boolean;
    value?: T;
    reason?: "ok" | "fenced_stale_epoch_or_lease" | "aborted_before_start" | "aborted_during_async";
}

export interface LeaseAcquisitionOptions {
    pluginId: string;
    semver?: string;
    capabilities?: string[];
    requiredCapabilities?: string[];
    settingsWindow?: boolean;
    openInWindow?: boolean;
    runtimeAvailable?: boolean;
    preferLightShell?: boolean;
    /** 仅单窗互斥，绝不声称跨窗原子锁 */
    hasCrossWindowExclusiveWriteAuthority?: boolean;
    onHostMount?: () => void;
    onHostUnmount?: () => void;
    host?: Record<string | symbol, unknown>;
}

export interface LeaseReleaseResult {
    released: boolean;
    elapsedMs: number;
    remainingLeases: number;
    hostUnmounted: boolean;
}

export interface LvLeaseHandle {
    readonly protocol: number;
    readonly abiMajor: number;
    readonly mode: "shared" | "light-shell";
    readonly fallbackReason: string | null;
    readonly pluginId: string;
    readonly leaseToken: string;
    readonly epoch: number;
    readonly coreSemver: string;
    readonly settingsWindow: boolean;
    readonly openInWindow: boolean;
    readonly mountSkipped: boolean;
    readonly windowScope: "single-window-only" | "isolated-window";
    readonly crossWindowCoordination: false;
    readonly capabilities: readonly string[];
    readonly abortSignal: AbortSignal;
    isActive: () => boolean;
    allowSharedPetalWrite: () => boolean;
    registerProvider: <T>(key: string, provider: T) => () => void;
    getProvider: <T = unknown>(pluginId: string, key: string) => T | undefined;
    runGuarded: <T>(
        task: (ctx: { epoch: number; leaseToken: string; signal: AbortSignal }) => Promise<T> | T
    ) => Promise<GuardedResult<T>>;
    writeWithFencing: <T>(commitFn: () => T) => GuardedResult<T>;
    retireCurrentCore: (expectedEpoch: number) => RetireResult;
    release: () => LeaseReleaseResult;
}

export interface RuntimeDiagnostics {
    protocol: number;
    abiMajor: number;
    coreSemver: string | null;
    epoch: number;
    leaseCount: number;
    leases: string[];
    providerCount: number;
    providers: string[];
    /** W5-B3 P1 canonical shared slot registry（挂在同一 Symbol.for("xiaolv.runtime.v2") 状态树上）。 */
    sharedSlotCount: number;
    sharedSlots: string[];
    legacyMirrorWrites: number;
    legacyFallbackReads: number;
    legacyMirrorSkips: number;
    slotConflictRejections: number;
    hostMounted: boolean;
    lateWriteRejectedCount: number;
    retireCount: number;
    lightShellFallbackCount: number;
    windowScope: "single-window-only";
    crossWindowCoordination: false;
}

interface LeaseRecord {
    leaseToken: string;
    pluginId: string;
    semver: string;
    epoch: number;
    settingsWindow: boolean;
    openInWindow: boolean;
    hasCrossWindowExclusiveWriteAuthority: boolean;
    abortController: AbortController;
}

interface ProviderRecord {
    leaseToken: string;
    pluginId: string;
    key: string;
    provider: unknown;
}

export interface RuntimeV2State {
    protocol: number;
    abiMajor: number;
    coreSemver: string | null;
    epoch: number;
    seq: number;
    hostMounted: boolean;
    hostUnmountHook: (() => void) | null;
    leases: Map<string, LeaseRecord>;
    providers: Map<string, ProviderRecord>;
    /** W5-B3 P1：canonical sharedSlots 命名注册表（Map<slotName, SharedSlotRecord>，由 core/lv-shared-slots.ts 管理）。 */
    sharedSlots: Map<string, unknown>;
    sharedSlotLegacyMirrorWrites: number;
    sharedSlotLegacyMirrorSkips: number;
    sharedSlotLegacyFallbackReads: number;
    sharedSlotConflictRejections: number;
    lateWriteRejectedCount: number;
    retireCount: number;
    lightShellFallbackCount: number;
    activeCore: RuntimeCoreInstance | null;
}

export function parseSemver(version: string): ParsedSemver {
    const raw = String(version ?? "").trim();
    const m = raw.match(/^v?(\d+)\.(\d+)\.(\d+)(?:[-+].*)?$/i);
    if (!m) {
        return { raw, major: 0, minor: 0, patch: 0, valid: false };
    }
    return {
        raw,
        major: Number(m[1]),
        minor: Number(m[2]),
        patch: Number(m[3]),
        valid: true,
    };
}

export function compareSemver(a: string, b: string): number {
    const pa = parseSemver(a);
    const pb = parseSemver(b);
    if (pa.major !== pb.major) return pa.major - pb.major;
    if (pa.minor !== pb.minor) return pa.minor - pb.minor;
    return pa.patch - pb.patch;
}

export function isCompatibleAbi(semver: string, expectedMajor = LV_RUNTIME_ABI_MAJOR): boolean {
    const parsed = parseSemver(semver);
    return parsed.valid && parsed.major === expectedMajor;
}

export function negotiateCapabilities(
    available: Iterable<string>,
    required: Iterable<string> = []
): { compatible: boolean; missing: string[] } {
    const availSet = new Set(available);
    const missing: string[] = [];
    for (const cap of required) {
        if (cap && !availSet.has(cap)) {
            missing.push(cap);
        }
    }
    return { compatible: missing.length === 0, missing };
}

function nowMs(): number {
    if (typeof performance !== "undefined" && typeof performance.now === "function") {
        return performance.now();
    }
    return Date.now();
}

function makeOpaqueLeaseToken(pluginId: string, seq: number): string {
    const rand = Math.random().toString(36).slice(2, 10);
    return `${pluginId}:${seq}:${rand}`;
}

function normalizeRuntimeStateFields(state: RuntimeV2State): RuntimeV2State {
    if (!(state.sharedSlots instanceof Map)) state.sharedSlots = new Map();
    if (typeof state.sharedSlotLegacyMirrorWrites !== "number") state.sharedSlotLegacyMirrorWrites = 0;
    if (typeof state.sharedSlotLegacyMirrorSkips !== "number") state.sharedSlotLegacyMirrorSkips = 0;
    if (typeof state.sharedSlotLegacyFallbackReads !== "number") state.sharedSlotLegacyFallbackReads = 0;
    if (typeof state.sharedSlotConflictRejections !== "number") state.sharedSlotConflictRejections = 0;
    return state;
}

/** 读取已有 canonical 状态（不创建）；不兼容/缺失返回 undefined。 */
export function peekRuntimeV2State(host: Record<string | symbol, unknown>): RuntimeV2State | undefined {
    try {
        const existing = host[Symbol.for(LV_RUNTIME_SYMBOL_KEY)] as RuntimeV2State | undefined;
        if (
            existing &&
            existing.protocol === LV_RUNTIME_PROTOCOL_VERSION &&
            existing.abiMajor === LV_RUNTIME_ABI_MAJOR
        ) {
            return normalizeRuntimeStateFields(existing);
        }
    } catch {}
    return undefined;
}

/** 获取或创建 canonical 状态树（W5-B3 P1 sharedSlots 与 runtime/shim 共用同一 Symbol 状态对象）。 */
export function ensureRuntimeV2State(host: Record<string | symbol, unknown>): RuntimeV2State {
    return getOrCreateRuntimeState(host);
}

function getOrCreateRuntimeState(host: Record<string | symbol, unknown>): RuntimeV2State {
    const existing = peekRuntimeV2State(host);
    if (existing) return existing;
    const sym = Symbol.for(LV_RUNTIME_SYMBOL_KEY);
    const created: RuntimeV2State = {
        protocol: LV_RUNTIME_PROTOCOL_VERSION,
        abiMajor: LV_RUNTIME_ABI_MAJOR,
        coreSemver: null,
        epoch: 0,
        seq: 0,
        hostMounted: false,
        hostUnmountHook: null,
        leases: new Map(),
        providers: new Map(),
        sharedSlots: new Map(),
        sharedSlotLegacyMirrorWrites: 0,
        sharedSlotLegacyMirrorSkips: 0,
        sharedSlotLegacyFallbackReads: 0,
        sharedSlotConflictRejections: 0,
        lateWriteRejectedCount: 0,
        retireCount: 0,
        lightShellFallbackCount: 0,
        activeCore: null,
    };
    host[sym] = created;
    return created;
}

function createCoreInstance(
    state: RuntimeV2State,
    semver: string,
    epoch: number,
    capabilities: string[]
): RuntimeCoreInstance {
    let retired = false;
    const capSet = new Set(capabilities);
    const controller = new AbortController();
    const retireListeners = new Set<() => void>();

    return {
        semver,
        epoch,
        capabilities: capSet,
        abortSignal: controller.signal,
        isRetired: () => retired,
        retire(expectedEpoch: number): RetireResult {
            if (retired) {
                return { retired: false, reason: "already_retired", epoch };
            }
            if (expectedEpoch !== epoch) {
                return { retired: false, reason: "epoch_mismatch", epoch };
            }
            retired = true;
            state.retireCount += 1;
            controller.abort(new Error(`lv-runtime-v2 retired at epoch ${epoch}`));
            for (const fn of retireListeners) {
                try {
                    fn();
                } catch {
                    // retire listener errors must never break handoff
                }
            }
            retireListeners.clear();
            return { retired: true, reason: "retired", epoch };
        },
        onRetire(listener: () => void): () => void {
            if (retired) {
                try {
                    listener();
                } catch {}
                return () => {};
            }
            retireListeners.add(listener);
            return () => {
                retireListeners.delete(listener);
            };
        },
        writeWithFencing<T>(
            capturedEpoch: number,
            capturedLeaseToken: string,
            commitFn: () => T
        ): GuardedResult<T> {
            if (
                retired ||
                controller.signal.aborted ||
                capturedEpoch !== state.epoch ||
                !state.leases.has(capturedLeaseToken)
            ) {
                state.lateWriteRejectedCount += 1;
                return { accepted: false, reason: "fenced_stale_epoch_or_lease" };
            }
            const value = commitFn();
            return { accepted: true, value, reason: "ok" };
        },
    };
}

/**
 * 独立 <= 8 KB 本地轻壳源码模板（纯无界面、零外网拉包、0 报错），
 * 用于单插件孤立运行或共享运行时加载失败/版本不兼容时的自足降级。
 */
export const LOCAL_LIGHT_SHELL_RUNTIME_SOURCE = `(function(g){
  function createLvLightShell(pluginId, semver){
    var seq = 0;
    var active = true;
    var token = pluginId + ":lite:" + (++seq) + ":" + Math.random().toString(36).slice(2,8);
    var providers = Object.create(null);
    return {
      protocol: 200,
      abiMajor: 2,
      mode: "light-shell",
      pluginId: pluginId,
      leaseToken: token,
      epoch: 1,
      coreSemver: semver || "2.0.0",
      windowScope: "isolated-window",
      crossWindowCoordination: false,
      allowSharedPetalWrite: function(){ return false; },
      registerProvider: function(k, p){
        if(!active) return function(){};
        providers[k] = p;
        return function(){ if(providers[k] === p) delete providers[k]; };
      },
      getProvider: function(_pid, k){ return active ? providers[k] : undefined; },
      writeWithFencing: function(fn){
        if(!active) return { accepted: false, reason: "fenced_stale_epoch_or_lease" };
        return { accepted: true, value: fn(), reason: "ok" };
      },
      release: function(){
        active = false;
        providers = Object.create(null);
        return { released: true, elapsedMs: 0.1, remainingLeases: 0, hostUnmounted: false };
      }
    };
  }
  g.createLvLocalLightShell = createLvLightShell;
})(typeof globalThis !== "undefined" ? globalThis : window);`;

export function getLightShellSourceBytes(): number {
    if (typeof TextEncoder !== "undefined") {
        return new TextEncoder().encode(LOCAL_LIGHT_SHELL_RUNTIME_SOURCE).byteLength;
    }
    return LOCAL_LIGHT_SHELL_RUNTIME_SOURCE.length;
}

/**
 * 纯无界面本地轻壳（<= 8 KB 预算、0 报错、零网络拉取）。
 * 在单插件无共享运行时、ABI 不兼容、或所需能力缺失时自动降级返回。
 */
export function createLocalLightShell(options: {
    pluginId: string;
    semver?: string;
    capabilities?: string[];
    settingsWindow?: boolean;
    openInWindow?: boolean;
    fallbackReason?: string;
}): LvLeaseHandle {
    const pluginId = String(options.pluginId || "unknown-plugin");
    const semver = options.semver || "2.0.0";
    const settingsWindow = Boolean(options.settingsWindow);
    const openInWindow = Boolean(options.openInWindow);
    const fallbackReason = options.fallbackReason || "no_shared_runtime";
    const leaseToken = makeOpaqueLeaseToken(`${pluginId}:lite`, 1);
    const controller = new AbortController();
    const providers = new Map<string, unknown>();
    let active = true;
    const caps = Object.freeze([...(options.capabilities || [])]);

    return {
        protocol: LV_RUNTIME_PROTOCOL_VERSION,
        abiMajor: LV_RUNTIME_ABI_MAJOR,
        mode: "light-shell",
        fallbackReason,
        pluginId,
        leaseToken,
        epoch: 1,
        coreSemver: semver,
        settingsWindow,
        openInWindow,
        mountSkipped: settingsWindow || openInWindow,
        windowScope: "isolated-window",
        crossWindowCoordination: false,
        capabilities: caps,
        abortSignal: controller.signal,
        isActive: () => active,
        allowSharedPetalWrite: () => false,
        registerProvider<T>(key: string, provider: T): () => void {
            if (!active) return () => {};
            const fullKey = `${pluginId}:${key}`;
            providers.set(fullKey, provider);
            return () => {
                if (providers.get(fullKey) === provider) {
                    providers.delete(fullKey);
                }
            };
        },
        getProvider<T = unknown>(targetPluginId: string, key: string): T | undefined {
            if (!active) return undefined;
            return providers.get(`${targetPluginId}:${key}`) as T | undefined;
        },
        async runGuarded<T>(
            task: (ctx: { epoch: number; leaseToken: string; signal: AbortSignal }) => Promise<T> | T
        ): Promise<GuardedResult<T>> {
            if (!active || controller.signal.aborted) {
                return { accepted: false, reason: "aborted_before_start" };
            }
            const value = await task({ epoch: 1, leaseToken, signal: controller.signal });
            if (!active || controller.signal.aborted) {
                return { accepted: false, reason: "aborted_during_async" };
            }
            return { accepted: true, value, reason: "ok" };
        },
        writeWithFencing<T>(commitFn: () => T): GuardedResult<T> {
            if (!active || controller.signal.aborted) {
                return { accepted: false, reason: "fenced_stale_epoch_or_lease" };
            }
            return { accepted: true, value: commitFn(), reason: "ok" };
        },
        retireCurrentCore(expectedEpoch: number): RetireResult {
            if (!active) return { retired: false, reason: "already_retired", epoch: 1 };
            if (expectedEpoch !== 1) return { retired: false, reason: "epoch_mismatch", epoch: 1 };
            active = false;
            controller.abort(new Error("light-shell retired"));
            return { retired: true, reason: "retired", epoch: 1 };
        },
        release(): LeaseReleaseResult {
            const t0 = nowMs();
            if (!active) {
                return { released: false, elapsedMs: nowMs() - t0, remainingLeases: 0, hostUnmounted: false };
            }
            active = false;
            controller.abort(new Error("light-shell released"));
            providers.clear();
            return { released: true, elapsedMs: nowMs() - t0, remainingLeases: 0, hostUnmounted: false };
        },
    };
}

/**
 * 在当前单窗口内获取运行时租约：
 * - 支持 Opaque leaseToken、epoch/generation fencing、SemVer 能力协商与 retire(expectedEpoch) 原子交棒；
 * - settingsWindow: true / openInWindow: true 自动跳过宿主挂载；
 * - 运行时不可用、abiMajor 不兼容或能力不满足时自动 0 报错退化为 <=8 KB 本地轻壳。
 */
export function acquireRuntimeLease(options: LeaseAcquisitionOptions): LvLeaseHandle {
    if (!options || typeof options.pluginId !== "string" || !options.pluginId.trim()) {
        throw new Error("[lv-runtime-v2] pluginId must be a non-empty string");
    }
    const pluginId = options.pluginId.trim();
    const semver = options.semver || "2.0.0";
    const settingsWindow = Boolean(options.settingsWindow);
    const openInWindow = Boolean(options.openInWindow);
    const host = options.host || (globalThis as unknown as Record<string | symbol, unknown>);
    const state = getOrCreateRuntimeState(host);

    if (options.runtimeAvailable === false || options.preferLightShell === true) {
        state.lightShellFallbackCount += 1;
        return createLocalLightShell({
            pluginId,
            semver,
            capabilities: options.capabilities,
            settingsWindow,
            openInWindow,
            fallbackReason: options.runtimeAvailable === false ? "runtime_unavailable" : "prefer_light_shell",
        });
    }

    if (!isCompatibleAbi(semver, LV_RUNTIME_ABI_MAJOR)) {
        state.lightShellFallbackCount += 1;
        return createLocalLightShell({
            pluginId,
            semver,
            capabilities: options.capabilities,
            settingsWindow,
            openInWindow,
            fallbackReason: `incompatible_abi_major:${parseSemver(semver).major}`,
        });
    }

    const incomingCaps = options.capabilities || [];
    const requiredCaps = options.requiredCapabilities || [];

    // 仅在 abiMajor === 2 内进行高版本交棒与能力合并升级
    const shouldUpgradeCore = !state.activeCore || compareSemver(semver, state.coreSemver || "0.0.0") > 0;
    if (shouldUpgradeCore) {
        const mergedCaps = new Set<string>(state.activeCore ? state.activeCore.capabilities : []);
        for (const c of incomingCaps) {
            if (c) mergedCaps.add(c);
        }
        const neg = negotiateCapabilities(mergedCaps, requiredCaps);
        if (!neg.compatible) {
            state.lightShellFallbackCount += 1;
            return createLocalLightShell({
                pluginId,
                semver,
                capabilities: incomingCaps,
                settingsWindow,
                openInWindow,
                fallbackReason: `missing_required_capabilities:${neg.missing.join(",")}`,
            });
        }
        if (state.activeCore) {
            state.activeCore.retire(state.epoch);
        }
        state.epoch += 1;
        state.coreSemver = semver;
        state.activeCore = createCoreInstance(state, semver, state.epoch, [...mergedCaps]);
    } else if (state.activeCore) {
        const neg = negotiateCapabilities(state.activeCore.capabilities, requiredCaps);
        if (!neg.compatible) {
            state.lightShellFallbackCount += 1;
            return createLocalLightShell({
                pluginId,
                semver,
                capabilities: incomingCaps,
                settingsWindow,
                openInWindow,
                fallbackReason: `missing_required_capabilities:${neg.missing.join(",")}`,
            });
        }
    }

    const activeCore = state.activeCore!;
    const boundEpoch = state.epoch;
    const leaseToken = makeOpaqueLeaseToken(pluginId, ++state.seq);
    const leaseController = new AbortController();
    const unregisterRetireAbort = activeCore.onRetire(() => {
        leaseController.abort(new Error(`lease fenced by retire at epoch ${boundEpoch}`));
    });

    const mountSkipped = settingsWindow || openInWindow;
    if (!mountSkipped && !state.hostMounted) {
        state.hostMounted = true;
        if (typeof options.onHostUnmount === "function") {
            state.hostUnmountHook = options.onHostUnmount;
        }
        if (typeof options.onHostMount === "function") {
            options.onHostMount();
        }
    }

    const leaseRec: LeaseRecord = {
        leaseToken,
        pluginId,
        semver,
        epoch: boundEpoch,
        settingsWindow,
        openInWindow,
        hasCrossWindowExclusiveWriteAuthority: Boolean(options.hasCrossWindowExclusiveWriteAuthority),
        abortController: leaseController,
    };
    state.leases.set(leaseToken, leaseRec);

    const isLeaseCurrent = (): boolean =>
        state.leases.has(leaseToken) &&
        boundEpoch === state.epoch &&
        !activeCore.isRetired() &&
        !leaseController.signal.aborted;

    return {
        protocol: LV_RUNTIME_PROTOCOL_VERSION,
        abiMajor: LV_RUNTIME_ABI_MAJOR,
        mode: "shared",
        fallbackReason: null,
        pluginId,
        leaseToken,
        epoch: boundEpoch,
        coreSemver: state.coreSemver || semver,
        settingsWindow,
        openInWindow,
        mountSkipped,
        windowScope: mountSkipped ? "isolated-window" : "single-window-only",
        crossWindowCoordination: false,
        capabilities: Object.freeze([...activeCore.capabilities]),
        abortSignal: leaseController.signal,
        isActive: () => isLeaseCurrent(),
        allowSharedPetalWrite: () =>
            !mountSkipped &&
            isLeaseCurrent() &&
            leaseRec.hasCrossWindowExclusiveWriteAuthority === true,
        registerProvider<T>(key: string, provider: T): () => void {
            if (!state.leases.has(leaseToken)) return () => {};
            const fullKey = `${pluginId}:${key}`;
            state.providers.set(fullKey, { leaseToken, pluginId, key, provider });
            return () => {
                const cur = state.providers.get(fullKey);
                if (cur && cur.leaseToken === leaseToken) {
                    state.providers.delete(fullKey);
                }
            };
        },
        getProvider<T = unknown>(targetPluginId: string, key: string): T | undefined {
            const rec = state.providers.get(`${targetPluginId}:${key}`);
            if (!rec || !state.leases.has(rec.leaseToken)) return undefined;
            return rec.provider as T;
        },
        async runGuarded<T>(
            task: (ctx: { epoch: number; leaseToken: string; signal: AbortSignal }) => Promise<T> | T
        ): Promise<GuardedResult<T>> {
            if (!isLeaseCurrent()) {
                state.lateWriteRejectedCount += 1;
                return { accepted: false, reason: "aborted_before_start" };
            }
            const value = await task({
                epoch: boundEpoch,
                leaseToken,
                signal: leaseController.signal,
            });
            if (!isLeaseCurrent()) {
                state.lateWriteRejectedCount += 1;
                return { accepted: false, reason: "aborted_during_async" };
            }
            return { accepted: true, value, reason: "ok" };
        },
        writeWithFencing<T>(commitFn: () => T): GuardedResult<T> {
            return activeCore.writeWithFencing(boundEpoch, leaseToken, commitFn);
        },
        retireCurrentCore(expectedEpoch: number): RetireResult {
            if (!state.activeCore) {
                return { retired: false, reason: "already_retired", epoch: state.epoch };
            }
            return state.activeCore.retire(expectedEpoch);
        },
        release(): LeaseReleaseResult {
            const t0 = nowMs();
            if (!state.leases.has(leaseToken)) {
                return {
                    released: false,
                    elapsedMs: nowMs() - t0,
                    remainingLeases: state.leases.size,
                    hostUnmounted: false,
                };
            }
            unregisterRetireAbort();
            state.leases.delete(leaseToken);
            leaseController.abort(new Error(`lease ${leaseToken} released`));

            // 仅注销与当前 leaseToken 精确绑定的 provider，绝不误伤同插件新租约！
            for (const [k, v] of state.providers.entries()) {
                if (v.leaseToken === leaseToken) {
                    state.providers.delete(k);
                }
            }

            let hostUnmounted = false;
            if (state.leases.size === 0) {
                if (state.activeCore) {
                    state.activeCore.retire(state.epoch);
                    state.activeCore = null;
                }
                state.coreSemver = null;
                if (state.hostMounted) {
                    state.hostMounted = false;
                    hostUnmounted = true;
                    const unmountHook = state.hostUnmountHook;
                    state.hostUnmountHook = null;
                    if (typeof unmountHook === "function") {
                        try {
                            unmountHook();
                        } catch {}
                    }
                }
            }

            return {
                released: true,
                elapsedMs: nowMs() - t0,
                remainingLeases: state.leases.size,
                hostUnmounted,
            };
        },
    };
}

export function inspectRuntimeV2(host?: Record<string | symbol, unknown>): RuntimeDiagnostics {
    const target = host || (globalThis as unknown as Record<string | symbol, unknown>);
    const state = getOrCreateRuntimeState(target);
    return {
        protocol: state.protocol,
        abiMajor: state.abiMajor,
        coreSemver: state.coreSemver,
        epoch: state.epoch,
        leaseCount: state.leases.size,
        leases: [...state.leases.keys()],
        providerCount: state.providers.size,
        providers: [...state.providers.keys()],
        sharedSlotCount: state.sharedSlots.size,
        sharedSlots: [...state.sharedSlots.keys()],
        legacyMirrorWrites: state.sharedSlotLegacyMirrorWrites,
        legacyFallbackReads: state.sharedSlotLegacyFallbackReads,
        legacyMirrorSkips: state.sharedSlotLegacyMirrorSkips,
        slotConflictRejections: state.sharedSlotConflictRejections,
        hostMounted: state.hostMounted,
        lateWriteRejectedCount: state.lateWriteRejectedCount,
        retireCount: state.retireCount,
        lightShellFallbackCount: state.lightShellFallbackCount,
        windowScope: "single-window-only",
        crossWindowCoordination: false,
    };
}
