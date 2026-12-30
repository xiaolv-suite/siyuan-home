/**
 * 小驴全生态 · ≤25 KB 微核 Shim (T-W4-01 Stage A，子仓金丝雀 vendored copy @ root 794fb398)
 *
 * 职责：
 * 1. 不内联重型 lv-notice-kit / ai-router / bridge；只通过唯一协议
 *    Symbol.for("xiaolv.runtime.v2")（ABI_MAJOR=2）向外置 lv-kit-runtime.js 申请租约；
 * 2. 外置运行时缺失/加载失败时 0 报错降级为只读轻壳（不写共享状态、不抛错）；
 * 3. 提供旧 __LV_*__ 全局“只读穿透桥”：读取实时旧全局值，写入/删除被安全忽略，
 *    绝不新增、不覆盖旧内联仓的 __LV_*__ 键；
 * 4. 共享写由 Leader 单写者闸门裁决：只有当前 Leader 且租约仍有效的 Shim 能提交，
 *    其余调用以 fenced_stale_epoch_or_lease 正常降级；Leader 热卸载后旧 epoch 代理立即失效。
 */
/**
 * 本地类型声明：vendored 自根仓 packages/lv-kit/shim/lv-kit-shim.ts @ 794fb398，
 * 避免子仓依赖根仓 core 文件；运行时零额外依赖，协议与根仓完全一致。
 */
export type GuardedResult<T> = {
    accepted: boolean;
    value?: T;
    reason?: "ok" | "fenced_stale_epoch_or_lease" | "aborted_before_start" | "aborted_during_async";
};
export type RetireResult = {
    retired: boolean;
    reason: "retired" | "epoch_mismatch" | "already_retired";
    epoch: number;
};
export type LeaseReleaseResult = {
    released: boolean;
    elapsedMs: number;
    remainingLeases: number;
    hostUnmounted: boolean;
};
export type RuntimeDiagnostics = {
    leaseCount: number;
    protocol: number;
    abiMajor: number;
    coreSemver: string | null;
    epoch: number;
    [key: string]: unknown;
};
export interface LvMicrokernelRank {
    abiVersion?: number;
    kitVersion?: string;
    pluginVersion?: string;
}
export interface LvLeaseHandle {
    protocol: number;
    abiMajor: number;
    mode: "shared" | "light-shell";
    fallbackReason: string | null;
    pluginId: string;
    leaseToken: string;
    epoch: number;
    coreSemver: string;
    settingsWindow: boolean;
    openInWindow: boolean;
    mountSkipped: boolean;
    windowScope: "single-window-only" | "isolated-window";
    crossWindowCoordination: false;
    capabilities: readonly string[];
    abortSignal: AbortSignal;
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
export interface LvMicrokernelRuntimeFacade {
    protocol: number;
    abiMajor: number;
    runtimeVersion: string;
    symbolKey: string;
    acquireLease: (options: {
        pluginId: string;
        semver?: string;
        capabilities?: string[];
        requiredCapabilities?: string[];
        settingsWindow?: boolean;
        openInWindow?: boolean;
        onHostMount?: () => void;
        onHostUnmount?: () => void;
    }) => LvLeaseHandle;
    registerLeaderCandidate: (id: string, impl: object, rank?: LvMicrokernelRank) => () => void;
    getLeaderId: () => string;
    inspect: () => RuntimeDiagnostics;
}

export const LV_KIT_SHIM_VERSION = "1.0.0";
export const LV_KIT_SHIM_MAX_RAW_BYTES = 25 * 1024;
export const LV_RUNTIME_SYMBOL_KEY = "xiaolv.runtime.v2";
export const LV_RUNTIME_ABI_MAJOR = 2;
export const LV_LEGACY_GLOBAL_KEY_RE = /^__LV_[A-Z0-9_]+__$/;
/** 非 __LV_*__ 全局键：通过 Symbol.for 共享真实插件/kit 版本，供旧 runtime / 轻壳降级时 Doctor 与关于页读取。 */
export const LV_KIT_VERSION_SYMBOL_KEY = "xiaolv.kit.version";

type Host = Record<string | symbol, unknown>;

export interface LvLegacyReadonlyBridge {
    readonly readOnly: true;
    read(name: string): unknown;
    has(name: string): boolean;
    keys(): string[];
    readonly [key: string]: unknown;
}

export interface LvKitShimOptions {
    pluginId: string;
    /** 运行时 ABI 兼容版本；默认 2.0.0（ABI_MAJOR=2）。 */
    semver?: string;
    pluginVersion?: string;
    kitVersion?: string;
    capabilities?: string[];
    requiredCapabilities?: string[];
    settingsWindow?: boolean;
    openInWindow?: boolean;
    onHostMount?: () => void;
    onHostUnmount?: () => void;
    host?: Host;
    leaderRank?: LvMicrokernelRank;
    /** 可选：外置运行时加载回调（Stage B 接 public/lv-kit-runtime.js）。 */
    loadRuntime?: (host: Host) => Promise<void> | void;
    fallbackReason?: string;
}

export interface LvKitShimSession {
    readonly protocol: 200;
    readonly abiMajor: 2;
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
    readonly runtimeAttached: boolean;
    readonly legacy: LvLegacyReadonlyBridge;
    readonly shimVersion: string;
    isActive: () => boolean;
    allowSharedPetalWrite: () => boolean;
    registerProvider: <T>(key: string, provider: T) => () => void;
    getProvider: <T = unknown>(pluginId: string, key: string) => T | undefined;
    runGuarded: <T>(
        task: (ctx: { epoch: number; leaseToken: string; signal: AbortSignal }) => Promise<T> | T
    ) => Promise<GuardedResult<T>>;
    writeWithFencing: <T>(commitFn: () => T) => GuardedResult<T>;
    retireCurrentCore: (expectedEpoch: number) => RetireResult;
    isLeader: () => boolean;
    commitSharedWrite: <T>(commitFn: () => T) => GuardedResult<T>;
    diagnostics: () => RuntimeDiagnostics | null;
    dispose: () => LeaseReleaseResult;
}

function resolveHost(options: LvKitShimOptions): Host {
    return options.host || (globalThis as unknown as Host);
}

interface PublishedKitVersion {
    pluginVersion: string;
    kitVersion: string;
}

function parseVersionTuple(raw: string): [number, number, number] {
    const m = String(raw ?? "").trim().match(/^v?(\d+)\.(\d+)\.(\d+)/i);
    return m ? [Number(m[1]) || 0, Number(m[2]) || 0, Number(m[3]) || 0] : [0, 0, 0];
}

function compareVersionTuple(a: string, b: string): number {
    const left = parseVersionTuple(a);
    const right = parseVersionTuple(b);
    for (let i = 0; i < 3; i += 1) {
        if (left[i] !== right[i]) return left[i] > right[i] ? 1 : -1;
    }
    return 0;
}

/** 发布当前会话的真实版本到共享 Symbol 状态（多插件时保留最高版本；绝不写 __LV_*__ 全局）。 */
function publishKitVersion(host: Host, options: LvKitShimOptions): void {
    const pluginVersion = String(options.pluginVersion ?? "").trim();
    const kitVersion = String(options.kitVersion ?? "").trim();
    if (!pluginVersion && !kitVersion) return;
    try {
        const key = Symbol.for(LV_KIT_VERSION_SYMBOL_KEY);
        const prev = host[key] as PublishedKitVersion | undefined;
        const next: PublishedKitVersion = {
            pluginVersion: pluginVersion || prev?.pluginVersion || "",
            kitVersion: kitVersion || prev?.kitVersion || "",
        };
        const nextDisplay = next.pluginVersion && next.pluginVersion !== "0.0.0" ? next.pluginVersion : next.kitVersion;
        const prevDisplay = prev
            ? (prev.pluginVersion && prev.pluginVersion !== "0.0.0" ? prev.pluginVersion : prev.kitVersion)
            : "";
        if (!prev || compareVersionTuple(nextDisplay, prevDisplay) >= 0) {
            host[key] = next;
        }
    } catch {
        /* ignore */
    }
}

/** 读取旧全局的只读穿透桥：动态读 host 当前值，忽略写入/删除，不新增任何 __LV_*__ 键。 */
export function createLegacyReadonlyBridge(host: Host): LvLegacyReadonlyBridge {
    const isLegacyKey = (name: string): boolean => LV_LEGACY_GLOBAL_KEY_RE.test(name);
    const read = (name: string): unknown => {
        if (!isLegacyKey(name)) return undefined;
        try {
            return host[name];
        } catch {
            return undefined;
        }
    };
    const has = (name: string): boolean => {
        if (!isLegacyKey(name)) return false;
        try {
            return name in host;
        } catch {
            return false;
        }
    };
    const keys = (): string[] => {
        try {
            return Object.keys(host).filter(isLegacyKey);
        } catch {
            return [];
        }
    };
    return new Proxy(Object.create(null) as Record<string, unknown>, {
        get(_target, prop) {
            if (prop === "readOnly") return true;
            if (prop === Symbol.toStringTag) return "LvLegacyReadonlyBridge";
            if (prop === "read") return read;
            if (prop === "has") return has;
            if (prop === "keys") return keys;
            return typeof prop === "string" && isLegacyKey(prop) ? read(prop) : undefined;
        },
        set() {
            // 只读穿透：忽略写入并返回 true，旧调用方在 strict/sloppy 模式下都不抛错。
            return true;
        },
        deleteProperty() {
            return true;
        },
        defineProperty() {
            return true;
        },
        has(_target, prop) {
            return (
                prop === "readOnly" ||
                prop === "read" ||
                prop === "has" ||
                prop === "keys" ||
                (typeof prop === "string" && has(prop))
            );
        },
        ownKeys() {
            return keys();
        },
        getOwnPropertyDescriptor(_target, prop) {
            if (typeof prop === "string" && has(prop)) {
                return { configurable: true, enumerable: true, writable: false, value: read(prop) };
            }
            return undefined;
        },
    }) as unknown as LvLegacyReadonlyBridge;
}

function getRuntimeFacade(host: Host): LvMicrokernelRuntimeFacade | null {
    try {
        const state = host[Symbol.for(LV_RUNTIME_SYMBOL_KEY)] as Record<PropertyKey, unknown> | undefined;
        if (!state || state.protocol !== 200 || state.abiMajor !== LV_RUNTIME_ABI_MAJOR) return null;
        const facade = state.microkernel as Partial<LvMicrokernelRuntimeFacade> | undefined;
        if (
            !facade ||
            facade.protocol !== 200 ||
            facade.abiMajor !== LV_RUNTIME_ABI_MAJOR ||
            typeof facade.acquireLease !== "function" ||
            typeof facade.registerLeaderCandidate !== "function"
        ) {
            return null;
        }
        return facade as LvMicrokernelRuntimeFacade;
    } catch {
        return null;
    }
}

function createFallbackSession(options: LvKitShimOptions, legacy: LvLegacyReadonlyBridge): LvKitShimSession {
    const pluginId = options.pluginId.trim();
    const semver = options.semver || "2.0.0";
    const settingsWindow = Boolean(options.settingsWindow);
    const openInWindow = Boolean(options.openInWindow);
    const mountSkipped = settingsWindow || openInWindow;
    const controller = new AbortController();
    const providers = new Map<string, unknown>();
    const capabilities = Object.freeze([...(options.capabilities || [])]);
    const leaseToken = `${pluginId}:lite:1:${Math.random().toString(36).slice(2, 10)}`;
    let active = true;
    const session: LvKitShimSession = {
        protocol: 200,
        abiMajor: 2,
        mode: "light-shell",
        fallbackReason: options.fallbackReason || "runtime_not_attached",
        pluginId,
        leaseToken,
        epoch: 1,
        coreSemver: semver,
        settingsWindow,
        openInWindow,
        mountSkipped,
        windowScope: "isolated-window",
        crossWindowCoordination: false,
        capabilities,
        abortSignal: controller.signal,
        runtimeAttached: false,
        legacy,
        shimVersion: LV_KIT_SHIM_VERSION,
        isActive: () => active,
        allowSharedPetalWrite: () => false,
        registerProvider<T>(key: string, provider: T): () => void {
            if (!active) return () => undefined;
            const fullKey = `${pluginId}:${key}`;
            providers.set(fullKey, provider);
            return () => {
                if (providers.get(fullKey) === provider) providers.delete(fullKey);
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
            controller.abort(new Error("lv-kit-shim light-shell retired"));
            return { retired: true, reason: "retired", epoch: 1 };
        },
        isLeader: () => false,
        commitSharedWrite: () => ({ accepted: false, reason: "fenced_stale_epoch_or_lease" }),
        diagnostics: () => null,
        dispose(): LeaseReleaseResult {
            if (!active) {
                return { released: false, elapsedMs: 0, remainingLeases: 0, hostUnmounted: false };
            }
            active = false;
            controller.abort(new Error("lv-kit-shim light-shell released"));
            providers.clear();
            return { released: true, elapsedMs: 0, remainingLeases: 0, hostUnmounted: false };
        },
    };
    return session;
}

interface AttachedBinding {
    lease: LvLeaseHandle;
    facade: LvMicrokernelRuntimeFacade;
    offLeader: () => void;
    legacy: LvLegacyReadonlyBridge;
}

function createAttachedSession(
    options: LvKitShimOptions,
    binding: AttachedBinding
): LvKitShimSession {
    const { lease, facade, legacy } = binding;
    const pluginId = options.pluginId.trim();
    let disposed = false;
    const isCurrent = (): boolean => !disposed && lease.isActive() && lease.mode === "shared";
    const rejectFenced = <T>(): GuardedResult<T> => ({
        accepted: false,
        reason: "fenced_stale_epoch_or_lease",
    });
    const commitSharedWrite = <T>(commitFn: () => T): GuardedResult<T> => {
        if (!isCurrent() || facade.getLeaderId() !== pluginId) return rejectFenced<T>();
        return lease.writeWithFencing(commitFn);
    };
    const session: LvKitShimSession = {
        protocol: 200,
        abiMajor: 2,
        mode: lease.mode,
        fallbackReason: lease.fallbackReason,
        pluginId,
        leaseToken: lease.leaseToken,
        epoch: lease.epoch,
        coreSemver: lease.coreSemver,
        settingsWindow: lease.settingsWindow,
        openInWindow: lease.openInWindow,
        mountSkipped: lease.mountSkipped,
        windowScope: lease.windowScope,
        crossWindowCoordination: false,
        capabilities: lease.capabilities,
        abortSignal: lease.abortSignal,
        runtimeAttached: true,
        legacy,
        shimVersion: LV_KIT_SHIM_VERSION,
        isActive: isCurrent,
        allowSharedPetalWrite: () => isCurrent() && facade.getLeaderId() === pluginId && lease.allowSharedPetalWrite(),
        registerProvider: (key, provider) => (isCurrent() ? lease.registerProvider(key, provider) : () => undefined),
        getProvider: (targetPluginId, key) => (isCurrent() ? lease.getProvider(targetPluginId, key) : undefined),
        runGuarded: (task) => lease.runGuarded(task),
        writeWithFencing: commitSharedWrite,
        retireCurrentCore: (expectedEpoch) => lease.retireCurrentCore(expectedEpoch),
        isLeader: () => isCurrent() && facade.getLeaderId() === pluginId,
        commitSharedWrite,
        diagnostics: () => (isCurrent() ? facade.inspect() : null),
        dispose(): LeaseReleaseResult {
            if (disposed) {
                return {
                    released: false,
                    elapsedMs: 0,
                    remainingLeases: facade.inspect().leaseCount,
                    hostUnmounted: false,
                };
            }
            disposed = true;
            binding.offLeader();
            return lease.release();
        },
    };
    return session;
}

/**
 * 创建微核 Shim 会话（同步）：如宿主已加载外置 lv-kit-runtime.js 则接入唯一协议；
 * 否则 0 报错降级为独立轻壳（不改写旧 __LV_*__ 全局）。
 */
export function createLvKitShim(options: LvKitShimOptions): LvKitShimSession {
    if (!options || typeof options.pluginId !== "string" || !options.pluginId.trim()) {
        throw new Error("[lv-kit-shim] pluginId must be a non-empty string");
    }
    const host = resolveHost(options);
    const legacy = createLegacyReadonlyBridge(host);
    publishKitVersion(host, options);
    const facade = getRuntimeFacade(host);
    if (!facade) {
        return createFallbackSession(options, legacy);
    }

    const pluginId = options.pluginId.trim();
    const semver = options.semver || "2.0.0";
    const lease = facade.acquireLease({
        pluginId,
        semver,
        capabilities: options.capabilities,
        requiredCapabilities: options.requiredCapabilities,
        settingsWindow: Boolean(options.settingsWindow),
        openInWindow: Boolean(options.openInWindow),
        onHostMount: options.onHostMount,
        onHostUnmount: options.onHostUnmount,
    });
    if (lease.mode !== "shared") {
        return createFallbackSession(
            {
                ...options,
                fallbackReason: lease.fallbackReason || options.fallbackReason || "runtime_light_shell",
            },
            legacy
        );
    }
    const rank: LvMicrokernelRank = {
        abiVersion: options.leaderRank?.abiVersion ?? LV_RUNTIME_ABI_MAJOR,
        kitVersion: options.leaderRank?.kitVersion ?? options.kitVersion ?? LV_KIT_SHIM_VERSION,
        pluginVersion: options.leaderRank?.pluginVersion ?? options.pluginVersion ?? "0.0.0",
    };
    const leaderImpl: Record<string, unknown> = {
        pluginId,
        shimVersion: LV_KIT_SHIM_VERSION,
        getPluginId: () => pluginId,
        legacy,
    };
    const offLeader = facade.registerLeaderCandidate(pluginId, leaderImpl, rank);
    return createAttachedSession(options, { lease, facade, offLeader, legacy });
}

/**
 * 异步引导：外置运行时未安装时先调用 loadRuntime（注入的脚本加载器），再创建会话。
 * 加载失败不抛错，按 runtime_load_failed 降级为只读轻壳。
 */
export async function bootstrapLvKitShim(options: LvKitShimOptions): Promise<LvKitShimSession> {
    const host = resolveHost(options);
    if (!getRuntimeFacade(host) && typeof options.loadRuntime === "function") {
        try {
            await options.loadRuntime(host);
        } catch {
            return createLvKitShim({ ...options, fallbackReason: "runtime_load_failed" });
        }
    }
    return createLvKitShim(options);
}
