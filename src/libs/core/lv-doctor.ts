// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-doctor.ts by sync-kit --emit-lock.
/**
 * EN-01 · 全生态只读 Doctor 体检核心（纯 DI，零写入、零内核依赖）
 *
 * 设计口径（doc#161 v3）：
 * - **严格只读**：本模块只读取调用方传入的快照，不调任何写接口；
 *   快照由设置台按需采集（`collectDoctorSnapshot`），主包 0 增量。
 * - **脱敏导出**：`buildDoctorExport` 只透出白名单字段，且逐字符串清洗
 *   Key / Token / Cookie / 长正文；导出的 JSON 恒为 0 Key / 0 正文。
 * - **可注册**：8 仓后续 Wave 1b 只需 `registerDoctorChecks([...])` 追加只读探针，
 *   无需改本文件；未注册的检查项显式显示「未接入」，绝不假绿。
 *
 * 本文件同时被 `lv-kit-compass-settings` 懒分包与 Node 单测加载。
 */

import { LV_SHARED_SLOTS, peekSharedSlot, readLegacyOrSlot, writeSharedSlot } from "./lv-shared-slots";

export type LvDoctorStatus = "ok" | "warn" | "fail" | "skipped";

export interface LvDoctorCheckResult {
    id: string;
    title: string;
    status: LvDoctorStatus;
    /** 一行结论（可含数字 / ID，不含用户正文）。 */
    summary: string;
    /** 可选的短明细（逐条仍会经过脱敏）。 */
    details?: string[];
    /**
     * 注册探针显式声明「summary/details 仅含计数与命令名，无正文」。
     * 未声明时，导出 JSON 只保留状态，自由文本一律省略（0 正文策略）。
     */
    safeForExport?: boolean;
}

export interface LvDoctorVersionsSnapshot {
    /** 当前 lv-kit 协议版本（应为 210）。 */
    kitProtocol?: number;
    /** 已加载分包的实际入口协议。 */
    chunkProtocols?: Array<{ name?: string; protocol?: number }>;
    /** 思源内核版本（/api/system/version 返回值）。 */
    siyuanVersion?: string;
    /** 插件自身版本（可选）。 */
    pluginVersion?: string;
}

export interface LvDoctorGleanSnapshot {
    /** 拾遗数据库里的剪藏文档总数。 */
    avItems?: number;
    /** 读取时使用的单页行数；`-1` 是 3.9 默认 50 行截断的根因。 */
    pageSize?: number;
    /** 当前实际绑定行数（用于判断 50 行截断重绑）。 */
    boundRows?: number;
    /** 采集方已确认发生过截断。 */
    knownTruncated?: boolean;
}

export interface LvDoctorLifeLogSnapshot {
    /** LifeLog 条目总数。 */
    entries?: number;
    /** 已确认的孤儿条目数（父文档已不存在 / 无 root_id）。 */
    orphans?: number;
    /** 引用了已删除文档的条目数（只报数量，不导出正文）。 */
    missingRefDocs?: number;
}

export interface LvDoctorNotebookSnapshot {
    /** 当前配置的写入目标笔记本（打卡 / 日记 / LifeLog 等）。 */
    selectedIDs?: string[];
    list?: Array<{
        id?: string;
        name?: string;
        encrypted?: boolean;
        unlocked?: boolean;
        state?: string;
    }>;
}

export interface LvDoctorHotkeySnapshot {
    /** 实际生效的快捷键绑定。owner=native 表示思源原生命令。 */
    bindings?: Array<{
        command?: string;
        hotkey?: string;
        owner?: string;
        native?: boolean;
    }>;
    /** 已知会被插件注册、但当前没有出现在绑定表里的快捷键（用于提示“未注册成功”）。 */
    expected?: Array<{ command?: string; hotkey?: string; owner?: string }>;
}

export interface LvDoctorAiSnapshot {
    channels?: Array<{
        id?: string;
        label?: string;
        kind?: string;
        enabled?: boolean;
        /** 只允许布尔值；任何密钥原文都不会进入快照。 */
        hasKey?: boolean;
        /** `siyuan-slot` / `localStorage` / `none`。 */
        keyStorage?: string;
    }>;
    activeChannelId?: string;
    siyuanOnly?: boolean;
}

export interface LvDoctorBudgetSnapshot {
    name?: string;
    /** 当前 gzip 体积（字节）。 */
    gzipBytes?: number;
    /** 硬上限（字节）。 */
    hardMaxBytes?: number;
    /** 棘轮上限（字节）；超过即预警。 */
    ratchetBytes?: number;
}

export interface LvDoctorSafetySnapshot {
    /** EN-02 熔断器当前停用的模块（只报模块名与原因摘要）。 */
    disabledModules?: Array<{ module?: string; reason?: string }>;
}

export interface LvDoctorSnapshot {
    generatedAt?: number;
    versions?: LvDoctorVersionsSnapshot;
    glean?: LvDoctorGleanSnapshot;
    lifelog?: LvDoctorLifeLogSnapshot;
    notebooks?: LvDoctorNotebookSnapshot;
    hotkeys?: LvDoctorHotkeySnapshot;
    ai?: LvDoctorAiSnapshot;
    budgets?: LvDoctorBudgetSnapshot[];
    safety?: LvDoctorSafetySnapshot;
    /** 8 仓注册的额外探针结果（只读、同步）。 */
    extraChecks?: LvDoctorCheckResult[];
}

export interface LvDoctorReport {
    schema: 1;
    generatedAt: number;
    checks: LvDoctorCheckResult[];
    summary: {
        ok: number;
        warn: number;
        fail: number;
        skipped: number;
        total: number;
        verdict: "healthy" | "attention" | "critical";
    };
}

export interface LvDoctorCheckSpec {
    id: string;
    title: string;
    /** 只读探针：可返回检查结果，也可只返回 undefined 表示本次无法判定。 */
    run: (snapshot: LvDoctorSnapshot) => LvDoctorCheckResult | undefined | null;
}

const DOCTOR_CHECKS_LEGACY = "__LV_DOCTOR_CHECKS__";
const DOCTOR_BUDGETS_LEGACY = "__LV_DOCTOR_BUDGETS__";

function winSlot<T>(slot: string, legacyKey: string, init: () => T): T {
    const g = globalThis as any;
    const existing = readLegacyOrSlot<T>(g, slot, legacyKey);
    const value = existing !== undefined ? existing : init();
    if (peekSharedSlot(g, slot) === undefined) writeSharedSlot(g, slot, value, { ownerId: "lv-doctor", version: 1, legacyKey, mirror: true });
    return value;
}

/** 8 仓 Wave 1b 注册入口：重复注册按 id 覆盖，保持只读、同步、可测。 */
export function registerDoctorChecks(specs: LvDoctorCheckSpec[] | null | undefined): void {
    if (!Array.isArray(specs)) return;
    const registry = winSlot<LvDoctorCheckSpec[]>(LV_SHARED_SLOTS.doctorChecks, DOCTOR_CHECKS_LEGACY, () => []);
    for (const spec of specs) {
        if (!spec || typeof spec.id !== "string" || !spec.id.trim() || typeof spec.run !== "function") continue;
        const id = spec.id.trim();
        const idx = registry.findIndex((item) => item.id === id);
        const normalized: LvDoctorCheckSpec = { id, title: String(spec.title || id), run: spec.run };
        if (idx >= 0) registry[idx] = normalized;
        else registry.push(normalized);
    }
}

export function listRegisteredDoctorChecks(): LvDoctorCheckSpec[] {
    const registry = winSlot<LvDoctorCheckSpec[]>(LV_SHARED_SLOTS.doctorChecks, DOCTOR_CHECKS_LEGACY, () => []);
    return [...registry];
}

/** 8 仓注册预算事实（单位字节）；同名后注册覆盖先注册。 */
export function registerDoctorBudgetFacts(facts: LvDoctorBudgetSnapshot[] | null | undefined): void {
    if (!Array.isArray(facts)) return;
    const registry = winSlot<LvDoctorBudgetSnapshot[]>(LV_SHARED_SLOTS.doctorBudgets, DOCTOR_BUDGETS_LEGACY, () => []);
    for (const fact of facts) {
        const name = String(fact?.name || "").trim();
        if (!name) continue;
        const idx = registry.findIndex((item) => String(item?.name || "").trim() === name);
        const normalized: LvDoctorBudgetSnapshot = {
            name,
            gzipBytes: Number.isFinite(Number(fact?.gzipBytes)) ? Math.max(0, Number(fact?.gzipBytes)) : undefined,
            hardMaxBytes: Number.isFinite(Number(fact?.hardMaxBytes)) ? Math.max(0, Number(fact?.hardMaxBytes)) : undefined,
            ratchetBytes: Number.isFinite(Number(fact?.ratchetBytes)) ? Math.max(0, Number(fact?.ratchetBytes)) : undefined,
        };
        if (idx >= 0) registry[idx] = normalized;
        else registry.push(normalized);
    }
}

export function listRegisteredDoctorBudgets(): LvDoctorBudgetSnapshot[] {
    return [...winSlot<LvDoctorBudgetSnapshot[]>(LV_SHARED_SLOTS.doctorBudgets, DOCTOR_BUDGETS_LEGACY, () => [])];
}

/* ---------------- 快捷键归一化与冲突检测 ---------------- */

const MOD_ORDER = ["ctrl", "alt", "shift", "meta"] as const;

/** 把 `⌥⇧⌘P` / `Ctrl+Alt+Shift+K` / `alt+ctrl+k` 归一为 `ctrl+alt+k`。 */
export function normalizeHotkey(raw: unknown): string {
    let text = String(raw ?? "").trim().toLowerCase();
    if (!text) return "";
    text = text
        .replace(/[⌘]/g, "meta+")
        .replace(/[⌥]/g, "alt+")
        .replace(/[⇧]/g, "shift+")
        .replace(/[⌃]/g, "ctrl+")
        .replace(/[＋]/g, "+")
        .replace(/\s+/g, "");
    const parts = text.split("+").filter(Boolean);
    if (parts.length === 0) return "";
    const mods = new Set<string>();
    let key = "";
    for (const part of parts) {
        if (part === "ctrl" || part === "control" || part === "cmdorctrl") mods.add("ctrl");
        else if (part === "alt" || part === "option" || part === "opt") mods.add("alt");
        else if (part === "shift") mods.add("shift");
        // SiYuan 在 Win/Linux 把 `⌘` 当作 Ctrl 写入 keymap；冲突检测按同一口径归一，
        // 否则 `⌥⌘P` 与插件写出的 `Ctrl+Alt+P` 会被误判为两个不同组合。
        else if (part === "meta" || part === "cmd" || part === "command" || part === "win" || part === "super") mods.add("ctrl");
        else key = part;
    }
    if (!key) return "";
    const ordered = MOD_ORDER.filter((m) => mods.has(m));
    return [...ordered, key].join("+");
}

export interface LvDoctorHotkeyConflict {
    hotkey: string;
    commands: string[];
    native: boolean;
}

/** 找出重复绑定；同一个 command 的多条记录不算冲突。 */
export function findHotkeyConflicts(snapshot: LvDoctorHotkeySnapshot | null | undefined): LvDoctorHotkeyConflict[] {
    const map = new Map<string, { commands: string[]; native: boolean }>();
    for (const binding of snapshot?.bindings ?? []) {
        const hotkey = normalizeHotkey(binding?.hotkey);
        if (!hotkey) continue;
        const command = String(binding?.command || "").trim() || "未命名命令";
        const native = binding?.native === true || String(binding?.owner || "").toLowerCase() === "native";
        const cur = map.get(hotkey) ?? { commands: [], native: false };
        if (!cur.commands.includes(command)) cur.commands.push(command);
        cur.native = cur.native || native;
        map.set(hotkey, cur);
    }
    const conflicts: LvDoctorHotkeyConflict[] = [];
    for (const [hotkey, value] of map.entries()) {
        if (value.commands.length > 1) conflicts.push({ hotkey, commands: value.commands, native: value.native });
    }
    return conflicts;
}

/* ---------------- 各检查项 ---------------- */

function result(id: string, title: string, status: LvDoctorStatus, summary: string, details?: string[]): LvDoctorCheckResult {
    // 仅限内置检查：只输出计数 / 命令名 / 模块名，天然不含用户正文，可安全导出。
    return details && details.length > 0
        ? { id, title, status, summary, details, safeForExport: true }
        : { id, title, status, summary, safeForExport: true };
}

/**
 * 外部注册探针的异常兜底：默认 **不可导出**（safeForExport:false），
 * 异常消息统一脱敏 + 截断后只用于本地面板展示，导出投影只会看到状态占位符。
 */
function probeFailure(id: string, title: string, err: unknown): LvDoctorCheckResult {
    const raw = err instanceof Error ? err.message : String(err ?? "");
    const cleaned = redactDoctorText(raw, 80) || "执行失败（详情已省略）";
    return {
        id,
        title,
        status: "warn",
        summary: `探针异常（自由文本已省略）：${cleaned}`,
        safeForExport: false,
    };
}

function checkVersions(snapshot: LvDoctorSnapshot): LvDoctorCheckResult {
    const versions = snapshot.versions;
    if (!versions) return result("version", "版本 / 协议", "skipped", "未采集版本信息", ["等待设置台或插件注册版本探针"]);
    const expected = Number(versions.kitProtocol);
    const chunks = Array.isArray(versions.chunkProtocols) ? versions.chunkProtocols : [];
    const stale = chunks
        .filter((c) => Number.isFinite(Number(c?.protocol)))
        .filter((c) => Number(c?.protocol) < expected)
        .map((c) => `${String(c.name || "chunk")}=${String(c.protocol)}`);
    const details = [
        `lv-kit 协议：${Number.isFinite(expected) ? expected : "未知"}`,
        `内核版本：${versions.siyuanVersion || "未知"}`,
        `插件版本：${versions.pluginVersion || "未知"}`,
        `已加载分包：${chunks.length} 个`,
    ];
    if (!Number.isFinite(expected) || expected <= 0) return result("version", "版本 / 协议", "warn", "lv-kit 协议版本缺失", details);
    if (stale.length > 0) return result("version", "版本 / 协议", "fail", `检测到 ${stale.length} 个过期分包`, [...details, `过期：${stale.join("、")}`]);
    return result("version", "版本 / 协议", "ok", `协议一致（v${expected}），已加载 ${chunks.length} 个分包`, details);
}

function checkGlean(snapshot: LvDoctorSnapshot): LvDoctorCheckResult {
    const glean = snapshot.glean;
    if (!glean) return result("glean-av", "拾遗 50 行截断", "skipped", "拾遗未接入体检探针", ["Wave 1b 注册 registerDoctorChecks 后自动检测"]);
    const items = Number.isFinite(Number(glean.avItems)) ? Math.max(0, Number(glean.avItems)) : null;
    const pageSize = Number.isFinite(Number(glean.pageSize)) ? Number(glean.pageSize) : null;
    const bound = Number.isFinite(Number(glean.boundRows)) ? Math.max(0, Number(glean.boundRows)) : null;
    const details: string[] = [];
    if (items !== null) details.push(`剪藏文档：${items} 篇`);
    if (pageSize !== null) details.push(`读取单页：${pageSize === -1 ? "-1（3.9 会按 50 行截断）" : `${pageSize} 行`}`);
    if (bound !== null) details.push(`已绑定行：${bound} 行`);
    if (glean.knownTruncated === true) return result("glean-av", "拾遗 50 行截断", "fail", "已确认存在 50 行截断", details);
    if (pageSize === -1) return result("glean-av", "拾遗 50 行截断", "fail", "读取仍使用 pageSize:-1，3.9 内核会静默截断到 50 行", details);
    if (items !== null && bound !== null && items > 50 && bound <= 50 && items > bound) {
        return result("glean-av", "拾遗 50 行截断", "fail", `${items} 篇剪藏只绑定 ${bound} 行，疑似 50 行截断`, details);
    }
    if (items !== null && items > 50 && bound === null) {
        return result("glean-av", "拾遗 50 行截断", "warn", `${items} 篇剪藏超过 50 行，绑定行数未采集`, details);
    }
    if (items !== null && pageSize !== null && pageSize > 0 && pageSize < 200 && items > pageSize) {
        return result("glean-av", "拾遗 50 行截断", "warn", `读取单页 ${pageSize} 行不足 200 行建议值`, details);
    }
    return result("glean-av", "拾遗 50 行截断", "ok", `单页 ${pageSize ?? "未知"} 行，未见截断`, details);
}

function checkLifeLog(snapshot: LvDoctorSnapshot): LvDoctorCheckResult {
    const lifelog = snapshot.lifelog;
    if (!lifelog) return result("lifelog-orphan", "孤儿 LifeLog", "skipped", "LifeLog 未采集", ["等待设置台 SQL 只读采集"]);
    const entries = Number.isFinite(Number(lifelog.entries)) ? Math.max(0, Number(lifelog.entries)) : null;
    const orphans = Number.isFinite(Number(lifelog.orphans)) ? Math.max(0, Number(lifelog.orphans)) : 0;
    const missingRefs = Number.isFinite(Number(lifelog.missingRefDocs)) ? Math.max(0, Number(lifelog.missingRefDocs)) : 0;
    const details = [
        `LifeLog 条目：${entries === null ? "未知" : `${entries} 条`}`,
        `孤儿条目：${orphans} 条`,
        `引用已删除文档：${missingRefs} 条`,
    ];
    if (orphans > 0) return result("lifelog-orphan", "孤儿 LifeLog", "warn", `发现 ${orphans} 条孤儿 LifeLog`, details);
    if (missingRefs > 0) return result("lifelog-orphan", "孤儿 LifeLog", "warn", `${missingRefs} 条 LifeLog 引用了已删除文档`, details);
    return result("lifelog-orphan", "孤儿 LifeLog", "ok", "未发现孤儿 LifeLog", details);
}

function isEncryptedNotebook(nb: NonNullable<LvDoctorNotebookSnapshot["list"]>[number] | undefined): boolean {
    if (!nb) return false;
    if (nb.encrypted === true || nb.unlocked === true) return true;
    return ["Locked", "Unlocked", "Unlocking", "Locking"].includes(String(nb.state || "").trim());
}

function checkNotebooks(snapshot: LvDoctorSnapshot): LvDoctorCheckResult {
    const nb = snapshot.notebooks;
    if (!nb) return result("notebook-encrypted", "加密本配置", "skipped", "未采集笔记本配置");
    const list = Array.isArray(nb.list) ? nb.list : [];
    const encrypted = list.filter((item) => isEncryptedNotebook(item));
    const selected = Array.isArray(nb.selectedIDs) ? nb.selectedIDs.map((id) => String(id || "").trim()).filter(Boolean) : [];
    const selectedEncrypted = selected.filter((id) => encrypted.some((item) => String(item?.id || "") === id));
    const details = [
        `笔记本：${list.length} 个`,
        `加密本：${encrypted.length} 个`,
        `写入目标：${selected.length} 个`,
    ];
    if (selectedEncrypted.length > 0) {
        return result("notebook-encrypted", "加密本配置", "fail", `${selectedEncrypted.length} 个写入目标指向加密本`, details);
    }
    if (encrypted.length === 0) return result("notebook-encrypted", "加密本配置", "ok", "未发现加密本", details);
    return result("notebook-encrypted", "加密本配置", "ok", `已识别 ${encrypted.length} 个加密本，写入目标均为普通本`, details);
}

function checkHotkeys(snapshot: LvDoctorSnapshot): LvDoctorCheckResult {
    const hotkeys = snapshot.hotkeys;
    if (!hotkeys) return result("hotkey-conflict", "快捷键冲突", "skipped", "未采集快捷键表");
    const bindings = Array.isArray(hotkeys.bindings) ? hotkeys.bindings : [];
    const expected = Array.isArray(hotkeys.expected) ? hotkeys.expected : [];
    const conflicts = findHotkeyConflicts(hotkeys);
    const normalizedPresent = new Set(bindings.map((b) => normalizeHotkey(b?.hotkey)).filter(Boolean));
    const missing = expected
        .map((item) => ({
            command: String(item?.command || "").trim(),
            hotkey: normalizeHotkey(item?.hotkey),
        }))
        .filter((item) => item.hotkey && !normalizedPresent.has(item.hotkey));
    const details = [
        `绑定：${bindings.length} 条`,
        `重复组合：${conflicts.length} 组`,
        `未生效的已知快捷键：${missing.length} 条`,
    ];
    if (conflicts.length > 0) {
        const nativeHit = conflicts.some((c) => c.native);
        const assistantConflicts = conflicts.filter((c) =>
            c.hotkey === "alt+b"
            || c.commands.some((cmd) => /blockActionCenter|blockAssistant|block-assistant|lv-kit/i.test(cmd))
        );
        const assistantDetails = assistantConflicts.map((c) => {
            const nativeCmd = c.commands.find((cmd) => /backlinks/i.test(cmd));
            return nativeCmd
                ? `块助手键位 ${c.hotkey} 与思源原生 ${nativeCmd} 冲突（${c.commands.join(" / ")}）`
                : `块助手键位 ${c.hotkey} 与其他命令冲突（${c.commands.join(" / ")}）`;
        });
        return result(
            "hotkey-conflict",
            "快捷键冲突",
            nativeHit ? "fail" : "warn",
            `${conflicts.length} 组快捷键重复（含原生冲突：${nativeHit ? "是" : "否"}）`,
            [...details, ...assistantDetails, ...conflicts.slice(0, 6).map((c) => `${c.hotkey} ← ${c.commands.join(" / ")}`)],
        );
    }
    if (missing.length > 0) {
        return result("hotkey-conflict", "快捷键冲突", "warn", `${missing.length} 条已知快捷键未注册`, [...details, ...missing.slice(0, 6).map((m) => `${m.command || "未命名"} = ${m.hotkey}`)]);
    }
    return result("hotkey-conflict", "快捷键冲突", "ok", "未发现重复或原生冲突", details);
}

function checkAi(snapshot: LvDoctorSnapshot): LvDoctorCheckResult {
    const ai = snapshot.ai;
    if (!ai) return result("ai-channel", "AI 通道", "skipped", "未采集 AI 通道配置");
    const channels = Array.isArray(ai.channels) ? ai.channels : [];
    const enabled = channels.filter((c) => c?.enabled !== false);
    const active = String(ai.activeChannelId || "").trim();
    const details = [
        `通道：${channels.length} 个（启用 ${enabled.length} 个）`,
        `当前首选：${active || "自动降级"}`,
        `仅思源本体：${ai.siyuanOnly === true ? "是" : "否"}`,
    ];
    if (active && !channels.some((c) => String(c?.id || "") === active)) {
        return result("ai-channel", "AI 通道", "fail", `首选通道 ${active} 不在通道表中`, details);
    }
    const plaintext = channels.filter((c) => String(c?.keyStorage || "").toLowerCase() === "localstorage");
    if (plaintext.length > 0) {
        return result("ai-channel", "AI 通道", "warn", `${plaintext.length} 个通道的 Key 存在 localStorage（建议迁移到思源密钥槽）`, details);
    }
    const needsKey = enabled.filter((c) => {
        const kind = String(c?.kind || "").toLowerCase();
        if (kind === "siyuan" || kind === "ollama" || kind === "public_free" || kind === "rule_fallback") return false;
        return c?.hasKey !== true;
    });
    if (needsKey.length > 0) {
        return result("ai-channel", "AI 通道", "warn", `${needsKey.length} 个启用通道缺少 Key`, [...details, ...needsKey.slice(0, 5).map((c) => `${String(c?.label || c?.id || "通道")}`)]);
    }
    if (ai.siyuanOnly === true && enabled.some((c) => String(c?.kind || "").toLowerCase() !== "siyuan" && String(c?.kind || "").toLowerCase() !== "rule_fallback")) {
        return result("ai-channel", "AI 通道", "warn", "已开启「仅思源本体 AI」但仍存在外部通道（外发会被硬阻断）", details);
    }
    return result("ai-channel", "AI 通道", "ok", "通道表与首选通道一致，未发现明文 Key", details);
}

function checkBudgets(snapshot: LvDoctorSnapshot): LvDoctorCheckResult {
    const budgets = Array.isArray(snapshot.budgets) ? snapshot.budgets.filter((b) => String(b?.name || "").trim()) : [];
    if (budgets.length === 0) return result("budget", "预算余量", "skipped", "未注册预算事实", ["设置台会采集已加载分包的体积；8 仓可注册 bundle-budget 事实"]);
    const details: string[] = [];
    let worst: { name: string; status: LvDoctorStatus; summary: string } | null = null;
    for (const b of budgets) {
        const name = String(b.name).trim();
        const size = Number(b.gzipBytes);
        const hard = Number(b.hardMaxBytes);
        const ratchet = Number(b.ratchetBytes);
        if (!Number.isFinite(size) || size < 0) continue;
        const hardOk = !Number.isFinite(hard) || hard <= 0 || size <= hard;
        const ratchetOk = !Number.isFinite(ratchet) || ratchet <= 0 || size <= ratchet;
        const headroom = Number.isFinite(hard) && hard > 0 ? Math.max(0, hard - size) : null;
        details.push(`${name}：${size} B${headroom === null ? "" : ` / 余 ${headroom} B`}`);
        if (!hardOk) {
            worst = { name, status: "fail", summary: `${name} 超出硬上限 ${size - hard} B` };
        } else if (!ratchetOk && worst?.status !== "fail") {
            worst = { name, status: "warn", summary: `${name} 超出棘轮 ${size - ratchet} B` };
        }
    }
    if (!worst) return result("budget", "预算余量", "ok", `${budgets.length} 项预算均在棘轮内`, details);
    return result("budget", "预算余量", worst.status, worst.summary, details);
}

function checkSafety(snapshot: LvDoctorSnapshot): LvDoctorCheckResult {
    const safety = snapshot.safety;
    if (!safety) return result("safety-mode", "安全模式", "skipped", "未采集熔断状态");
    const disabled = Array.isArray(safety.disabledModules) ? safety.disabledModules : [];
    if (disabled.length === 0) return result("safety-mode", "安全模式", "ok", "无模块被熔断", ["EN-02 限边界熔断器：0 个停用模块"]);
    // 熔断原因来自 lastError（自由文本，可能夹带用户正文/短 Key），默认不可导出；本地面板仅展示脱敏摘要。
    const details = disabled.slice(0, 8).map((d) => `${String(d?.module || "未知模块")}${d?.reason ? `：${redactDoctorText(d.reason, 80)}` : ""}`);
    return {
        id: "safety-mode",
        title: "安全模式",
        status: "warn",
        summary: `${disabled.length} 个模块已安全停用（可一键恢复）`,
        details,
        safeForExport: false,
    };
}

function checkExtra(snapshot: LvDoctorSnapshot): LvDoctorCheckResult[] {
    const inline = Array.isArray(snapshot.extraChecks) ? snapshot.extraChecks : [];
    const registered: LvDoctorCheckResult[] = [];
    for (const spec of listRegisteredDoctorChecks()) {
        try {
            const out = spec.run(snapshot);
            if (!out) continue;
            registered.push({
                id: String(out.id || spec.id),
                title: String(out.title || spec.title),
                status: out.status,
                summary: String(out.summary || ""),
                details: Array.isArray(out.details) ? out.details.map((d) => String(d)) : undefined,
                safeForExport: out.safeForExport === true,
            });
        } catch (err) {
            registered.push(probeFailure(spec.id, spec.title, err));
        }
    }
    return [...inline, ...registered];
}

/* ---------------- 运行与汇总 ---------------- */

export function evaluateDoctor(snapshot: LvDoctorSnapshot | null | undefined): LvDoctorReport {
    const s = snapshot && typeof snapshot === "object" ? snapshot : {};
    const checks: LvDoctorCheckResult[] = [
        checkVersions(s),
        checkGlean(s),
        checkLifeLog(s),
        checkNotebooks(s),
        checkHotkeys(s),
        checkAi(s),
        checkBudgets(s),
        checkSafety(s),
        ...checkExtra(s),
    ];
    const summary: LvDoctorReport["summary"] = {
        ok: checks.filter((c) => c.status === "ok").length,
        warn: checks.filter((c) => c.status === "warn").length,
        fail: checks.filter((c) => c.status === "fail").length,
        skipped: checks.filter((c) => c.status === "skipped").length,
        total: checks.length,
        verdict: "healthy",
    };
    summary.verdict = summary.fail > 0 ? "critical" : summary.warn > 0 ? "attention" : "healthy";
    return {
        schema: 1,
        generatedAt: Number.isFinite(Number(s.generatedAt)) ? Number(s.generatedAt) : Date.now(),
        checks,
        summary,
    };
}

/* ---------------- 脱敏导出 ---------------- */

const KEY_PATTERN = /sk-[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|xox[abposr]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}|(?:authorization\s*[:=]\s*)?(?:bearer|basic)\s+[A-Za-z0-9._~+/=-]{8,}|(?:api[_-]?key|access[_-]?token|token|secret|password|cookie)\s*[:=]\s*[^\s,;]{4,}|authorization\s*[:=]\s*[^\s,;]{4,}|[?&](?:access_token|token|api_key|apikey|key)=[^&\s]{4,}/gi;
const LONG_TOKEN_PATTERN = /\b[A-Za-z0-9_-]{48,}\b/g;

/** 单行脱敏：移除 Key / Token / Cookie 形态与超长串，最多保留 160 字。 */
export function redactDoctorText(raw: unknown, maxLen = 160): string {
    let text = String(raw ?? "").replace(/\s+/g, " ").trim();
    if (!text) return "";
    text = text.replace(KEY_PATTERN, "[已脱敏]").replace(LONG_TOKEN_PATTERN, "[已脱敏]");
    if (text.length > Math.max(24, maxLen)) text = `${text.slice(0, Math.max(24, maxLen))}…`;
    return text;
}

export interface LvDoctorExport {
    schema: 1;
    kind: "lv-doctor-export";
    generatedAt: string;
    product: {
        kitProtocol: number | null;
        siyuanVersion: string;
        pluginVersion: string;
    };
    summary: LvDoctorReport["summary"];
    checks: Array<{
        id: string;
        title: string;
        status: LvDoctorStatus;
        summary: string;
        details: string[];
        /** true 表示该条自由文本来自可信来源（内置检查 / 显式声明的探针）。 */
        textSafe: boolean;
    }>;
    redaction: {
        policy: string;
        keysIncluded: 0;
        bodyTextIncluded: 0;
    };
}

/**
 * 导出专用投影：只接受白名单字段，所有字符串经过 `redactDoctorText`。
 * 无论输入报告里混入什么，导出对象都不会带 Key / 正文。
 */
export function buildDoctorExport(report: LvDoctorReport, versions?: LvDoctorVersionsSnapshot): LvDoctorExport {
    const safeVersions = versions && typeof versions === "object" ? versions : {};
    return {
        schema: 1,
        kind: "lv-doctor-export",
        generatedAt: new Date(Number(report.generatedAt) || Date.now()).toISOString(),
        product: {
            kitProtocol: Number.isFinite(Number(safeVersions.kitProtocol)) ? Number(safeVersions.kitProtocol) : null,
            siyuanVersion: redactDoctorText(safeVersions.siyuanVersion || "未知", 40),
            pluginVersion: redactDoctorText(safeVersions.pluginVersion || "未知", 40),
        },
        summary: { ...report.summary },
        checks: report.checks.map((c) => {
            // 0 正文策略：只有内置检查或显式声明 safeForExport 的注册探针才导出自由文本；
            // 其余只给状态，避免第三方探针把用户正文/密钥带进诊断文件。
            const textSafe = c.safeForExport === true;
            return {
                id: redactDoctorText(c.id, 64),
                title: redactDoctorText(c.title, 80),
                status: c.status,
                summary: textSafe ? redactDoctorText(c.summary) : doctorExportPlaceholder(c.status),
                details: textSafe && Array.isArray(c.details)
                    ? c.details.slice(0, 12).map((d) => redactDoctorText(d)).filter(Boolean)
                    : [],
                textSafe,
            };
        }),
        redaction: {
            policy: "0 Key / 0 用户正文：仅白名单字段 + 逐串清洗 + 160 字截断",
            keysIncluded: 0,
            bodyTextIncluded: 0,
        },
    };
}

/** 导出占位符：不可导出条目的自由文本一律替换成这一行。 */
export function doctorExportPlaceholder(status: LvDoctorStatus): string {
    return `状态：${String(status || "skipped")}（自由文本已省略）`;
}

export function doctorExportJson(report: LvDoctorReport, versions?: LvDoctorVersionsSnapshot): string {
    return JSON.stringify(buildDoctorExport(report, versions), null, 2);
}

const KEY_PATTERN_EXPORT = /sk-[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,}|xox[abposr]-[A-Za-z0-9-]{10,}|AKIA[0-9A-Z]{16}|(?:authorization\s*[:=]\s*)?(?:bearer|basic)\s+[A-Za-z0-9._~+/=-]{8,}/i;
const PROSE_PUNCT = /[，。！？；]/g;

/** 长正文启发式：一句真实用户文本通常含 ≥2 个句读符号，内置检查都是短句/计数。 */
function looksLikeProse(text: string): boolean {
    const hits = text.match(PROSE_PUNCT);
    return (hits ? hits.length : 0) >= 2;
}

/**
 * 负向自检：导出 JSON 中出现 Key / 异常文本 / 正文形态即返回违例。
 *
 * 除 Key 形态外，还覆盖两类会击穿“0 正文”的回归：
 * 1. 探针异常文本（`探针异常` / `Error:` / 堆栈行）被原样导出；
 * 2. 未标记 `textSafe:true` 的条目带自由文本，或文本呈现长正文句式。
 */
export function assertDoctorExportSafe(json: string): { ok: boolean; violations: string[] } {
    const violations: string[] = [];
    const raw = String(json ?? "");
    if (/sk-[A-Za-z0-9_-]{8,}/.test(raw)) violations.push("api-key");
    if (/(?:authorization\s*[:=]\s*)?(?:bearer|basic)\s+[A-Za-z0-9._~+/=-]{8,}/i.test(raw)) violations.push("bearer-token");
    if (/(?:api[_-]?key|access[_-]?token|token|secret|password|authorization|cookie)\s*[:=]\s*[^\s,;"]{4,}/i.test(raw)) violations.push("secret-field");
    if (/[?&](?:access_token|token|api_key|apikey|key)=[^&\s"]{4,}/i.test(raw)) violations.push("query-token");
    if (/"body"\s*:/.test(raw) || /"content"\s*:/.test(raw) || /"markdown"\s*:/.test(raw)) violations.push("body-field");
    if (/探针异常/.test(raw)) violations.push("probe-exception-text");
    if (/\b(?:Type|Reference|Syntax|Range|Eval)Error:|\bat\s+[A-Za-z_$][\w$.]*\s*\(/.test(raw)) violations.push("exception-text");

    let parsed: any = null;
    try { parsed = JSON.parse(raw); } catch { violations.push("unparsable-json"); }
    const checks = Array.isArray(parsed?.checks) ? parsed.checks : [];
    for (const check of checks) {
        const summary = String(check?.summary ?? "");
        const id = String(check?.id ?? "?");
        if (check?.textSafe !== true && !/^状态：(ok|warn|fail|skipped)（自由文本已省略）$/.test(summary)) {
            violations.push(`unmarked-text:${id}`);
        }
        if (summary.length > 160) violations.push(`overlong-summary:${id}`);
        if (looksLikeProse(summary)) violations.push(`prose-summary:${id}`);
        const details = Array.isArray(check?.details) ? check.details : [];
        for (const detail of details) {
            const text = String(detail ?? "");
            if (text.length > 160) violations.push(`overlong-detail:${id}`);
            if (looksLikeProse(text)) violations.push(`prose-detail:${id}`);
        }
    }
    if (KEY_PATTERN_EXPORT.test(raw)) {
        if (!violations.includes("api-key") && !violations.includes("bearer-token")) violations.push("key-shape");
    }
    return { ok: violations.length === 0, violations: [...new Set(violations)] };
}

/** 便于设置台按状态排序/着色。 */
export function doctorStatusRank(status: LvDoctorStatus): number {
    if (status === "fail") return 0;
    if (status === "warn") return 1;
    if (status === "ok") return 2;
    return 3;
}

// 兼容默认导入（esbuild / CJS 单测都可取到）。
export default {
    evaluateDoctor,
    buildDoctorExport,
    doctorExportJson,
    assertDoctorExportSafe,
    registerDoctorChecks,
    registerDoctorBudgetFacts,
    listRegisteredDoctorChecks,
    listRegisteredDoctorBudgets,
    normalizeHotkey,
    findHotkeyConflicts,
    redactDoctorText,
    doctorStatusRank,
};
