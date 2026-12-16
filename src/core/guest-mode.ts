/**
 * 多设备家庭协作的只读访客模式（§16/§17 297波）：
 * 当设备放置在客厅平板、智能大屏或临时借给访客/孩子/老人时，
 * 仅开放药箱、日程日历、应急地址与生活服务卡，安全遮蔽财务账目、合同押金与敏感证件，
 * 并在操作层面强制只读保护，禁止删改台账与配置。
 * 纯逻辑函数，100% 可单元测试。
 */
import type { Reminder } from "@/types";

export interface GuestModeConfig {
    /** 是否激活访客模式 */
    active: boolean;
    /** 允许访客查看的模块白名单 */
    allowedModules: string[];
    /** 是否遮蔽金额数值（显示为 ***） */
    maskFinancials: boolean;
    /** 是否遮蔽敏感证件号码 */
    maskIdNumbers: boolean;
    /** 是否强制只读禁用写操作 */
    readOnly: boolean;
}

/** 默认访客模式允许查看的安全生活模块 */
export const DEFAULT_GUEST_ALLOWED_MODULES: readonly string[] = [
    "medicine",   // 家庭应急药箱与用药指南
    "address",    // 常用生活地址与物业维修联系
    "food",       // 美食菜谱与家庭忌口
    "stock",      // 生活日用与应急物资储备
    "chores",     // 家务分工与定期清洁保洁
    "pets",       // 宠物疫苗与护理档案
];

/** 金额与敏感数字字段名白名单 */
export const FINANCIAL_FIELD_KEYS: readonly string[] = [
    "amount",
    "price",
    "deposit",
    "target_amount",
    "refund_amount",
    "rawAmount",
    "monthlyCost",
    "annualCost",
    "premium",
    "coverage",
    "purchase_price",
    "current_value",
    "balance_snapshot",
    "total_fuel_cost",
    "yearly_fuel_cost",
    "claim_amount",
];

export const SENSITIVE_ID_FIELD_KEYS: readonly string[] = [
    "holder_no",
    "account_note",
    "tracking_no",
    "pickup_code",
    "policy_no",
    "vin",
    "plate",
    "credentials_note",
    "account_no",
    "x_cert_id_number",
    "card_no",
];

export function createDefaultGuestConfig(active = false): GuestModeConfig {
    return {
        active,
        allowedModules: [...DEFAULT_GUEST_ALLOWED_MODULES],
        maskFinancials: true,
        maskIdNumbers: true,
        readOnly: true,
    };
}

/**
 * 判定指定模块在当前访客模式配置下是否允许查看
 */
export function isModuleAllowedForGuest(moduleId: string, config: GuestModeConfig): boolean {
    if (!config.active) return true;
    if (!moduleId) return false;
    return config.allowedModules.includes(moduleId);
}

/**
 * 依据访客模式白名单过滤可见模块列表
 */
export function filterGuestVisibleModules(allModuleIds: string[], config: GuestModeConfig): string[] {
    if (!config.active) return [...allModuleIds];
    return allModuleIds.filter((id) => config.allowedModules.includes(id));
}

/**
 * 依据访客模式过滤提醒事项列表（遮蔽敏感模块提醒）
 */
export function filterGuestReminders(reminders: Reminder[], config: GuestModeConfig): Reminder[] {
    if (!config.active) return [...reminders];
    return reminders.filter((r) => {
        // 允许无明确模块归属的通用备忘（如日程待办）
        if (!r.moduleId || r.moduleId === "adhoc") return true;
        return config.allowedModules.includes(r.moduleId);
    });
}

/**
 * 遮蔽敏感字段值（金额显示为 ***，身份证号脱敏）
 */
export function maskValueForGuest<T>(value: T, fieldKey: string, config: GuestModeConfig): T | string {
    if (!config.active) return value;
    if (value === null || value === undefined || (value as unknown) === "") return value;

    // 1. 金额脱敏
    if (config.maskFinancials && FINANCIAL_FIELD_KEYS.includes(fieldKey)) {
        return "***";
    }

    // 2. 证件号脱敏
    if (config.maskIdNumbers && SENSITIVE_ID_FIELD_KEYS.includes(fieldKey)) {
        const str = String(value).trim();
        if (str.length <= 4) return "****";
        if (str.length <= 8) return str.slice(0, 2) + "****" + str.slice(-2);
        return str.slice(0, 3) + "******" + str.slice(-3);
    }

    return value;
}

/**
 * 检查当前动作是否被只读访客模式拦截
 */
export function checkGuestWritePermission(
    actionName: string,
    config: GuestModeConfig,
): { allowed: boolean; reason?: string } {
    if (!config.active || !config.readOnly) {
        return { allowed: true };
    }
    return {
        allowed: false,
        reason: `访客只读模式运行中，已拦截写入操作 [${actionName}]`,
    };
}

/**
 * 获取访客模式顶部安全横幅文本
 */
export function getGuestModeBannerInfo(config: GuestModeConfig): {
    isActive: boolean;
    badgeText: string;
    description: string;
} {
    if (!config.active) {
        return {
            isActive: false,
            badgeText: "正常模式",
            description: "完整权限与全量数据访问",
        };
    }
    return {
        isActive: true,
        badgeText: "🔒 访客模式",
        description: "仅展示生活安全公开模块，财务金额与私密证件已受控遮蔽，禁止修改数据",
    };
}

/** 校验访客退出 PIN 码格式（4~6 位纯数字） */
export function isValidGuestPin(pin: string): boolean {
    return /^\d{4,6}$/.test((pin ?? "").trim());
}

/**
 * 访客 PIN 会话级失败退避（L-01）：
 * 共享屏幕防误看场景下的会话级节流，不是账号/强安全体系；
 * 前 3 次失败即时可重试，之后每次失败按 5s/10s/20s/30s 封顶递增。
 */
export const GUEST_PIN_FREE_ATTEMPTS = 3;

export interface GuestPinThrottleState {
    failures: number;
    lockedUntil: number;
}

export function createGuestPinThrottleState(): GuestPinThrottleState {
    return { failures: 0, lockedUntil: 0 };
}

export function guestPinBackoffMs(failures: number): number {
    const count = Math.max(0, Math.floor(Number(failures) || 0));
    if (count <= GUEST_PIN_FREE_ATTEMPTS) return 0;
    return Math.min(30_000, 5_000 * 2 ** (count - GUEST_PIN_FREE_ATTEMPTS - 1));
}

export function guestPinRetryRemainingMs(state: GuestPinThrottleState, now = Date.now()): number {
    return Math.max(0, state.lockedUntil - now);
}

export function registerGuestPinFailure(state: GuestPinThrottleState, now = Date.now()): number {
    state.failures += 1;
    const waitMs = guestPinBackoffMs(state.failures);
    state.lockedUntil = waitMs > 0 ? now + waitMs : 0;
    return waitMs;
}

export function resetGuestPinThrottle(state: GuestPinThrottleState): void {
    state.failures = 0;
    state.lockedUntil = 0;
}

/** 轻量纯 JS SHA-256（无外部依赖，在无 crypto.subtle 的 WebView/Node 环境稳定可用） */
function sha256HexFallback(input: string): string {
    const bytes = new TextEncoder().encode(input);
    const K = new Uint32Array([
        0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
        0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
        0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
        0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
        0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
        0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
        0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
        0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ]);
    const H = new Uint32Array([
        0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ]);
    const bitLen = bytes.length * 8;
    const padLen = Math.ceil((bytes.length + 9) / 64) * 64;
    const padded = new Uint8Array(padLen);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(padLen - 4, bitLen >>> 0, false);

    const w = new Uint32Array(64);
    const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
    for (let offset = 0; offset < padLen; offset += 64) {
        for (let i = 0; i < 16; i++) w[i] = view.getUint32(offset + i * 4, false);
        for (let i = 16; i < 64; i++) {
            const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
            const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }
        let [a, b, c, d, e, f, g, h] = H;
        for (let i = 0; i < 64; i++) {
            const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
            const ch = (e & f) ^ (~e & g);
            const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
            const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
            const maj = (a & b) ^ (a & c) ^ (b & c);
            const temp2 = (S0 + maj) >>> 0;
            h = g; g = f; f = e; e = (d + temp1) >>> 0;
            d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
        }
        H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
        H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return Array.from(H).map((n) => n.toString(16).padStart(8, "0")).join("");
}

async function sha256Hex(input: string): Promise<string> {
    if (typeof globalThis.crypto?.subtle?.digest === "function") {
        try {
            const data = new TextEncoder().encode(input);
            const buf = await globalThis.crypto.subtle.digest("SHA-256", data);
            return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
        } catch {
            /* fallback to pure JS */
        }
    }
    return sha256HexFallback(input);
}

/** 计算本地访客 PIN 的加盐 SHA-256 哈希串 */
export async function hashGuestPin(pin: string, salt?: string): Promise<string> {
    const clean = (pin ?? "").trim();
    if (!isValidGuestPin(clean)) throw new Error("PIN 必须为 4~6 位数字");
    const effectiveSalt = salt ?? (() => {
        try {
            const arr = new Uint8Array(8);
            globalThis.crypto.getRandomValues(arr);
            return Array.from(arr).map((b) => b.toString(16).padStart(2, "0")).join("");
        } catch {
            return Math.random().toString(36).slice(2, 10).padEnd(8, "0");
        }
    })();
    const digest = await sha256Hex(`lv-home-guest:${effectiveSalt}:${clean}`);
    return `sha256:${effectiveSalt}:${digest}`;
}

/** 校验用户输入的 PIN 是否与本地保存哈希匹配 */
export async function verifyGuestPin(pin: string, storedHash?: string): Promise<boolean> {
    if (!storedHash || !storedHash.trim()) return true;
    const clean = (pin ?? "").trim();
    if (!isValidGuestPin(clean)) return false;
    const parts = storedHash.trim().split(":");
    if (parts.length === 3 && parts[0] === "sha256") {
        const [, salt, expectedHex] = parts;
        const actualHex = await sha256Hex(`lv-home-guest:${salt}:${clean}`);
        return actualHex === expectedHex;
    }
    return false;
}
