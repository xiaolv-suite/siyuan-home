/**
 * 小驴考试模考成绩只读桥（12.15）：
 * - 复用 ecosystem-bridge-kit 的 readExamMockScores（只读、协议 1、2.5s 超时、能力协商）；
 * - 60s 内存缓存；lv-exam:session-ended（mode=mock）失效；
 * - unavailable/unsupported/not_ready/rejected/unknown 给中文降级；
 * - unknown 时显示上次成功缓存并标截至时间；
 * - 本模块不写考试数据，导入由 study-store 写入管家自己的成绩台账。
 */
import {
    readExamMockScores,
    type ExamMockScoreDto,
    type ExamMockScoresOptions,
    type ExamMockScoresResult,
} from "@/libs/ecosystem-bridge-kit";
import { examKey } from "./study-key";

export type StudyExamBridgeState =
    | "ok" | "unavailable" | "unsupported" | "not_ready" | "rejected" | "unknown";

export interface StudyExamMockScoresResult {
    state: StudyExamBridgeState;
    items: ExamMockScoreDto[];
    generatedAt?: number;
    /** 失败时展示的上次成功缓存时间（ms） */
    cachedAt?: number;
    fromCache?: boolean;
    message: string;
}

export interface StudyExamMockScoresOptions extends ExamMockScoresOptions {
    force?: boolean;
    now?: () => number;
}

export const STUDY_EXAM_CACHE_TTL_MS = 60_000;

interface CacheEntry {
    key: string;
    at: number;
    result: StudyExamMockScoresResult;
}

let cache: CacheEntry | null = null;
let lastSuccess: CacheEntry | null = null;
let listenerInstalled = false;
let sessionListener: ((event: Event) => void) | null = null;

const STATE_MESSAGES: Record<StudyExamBridgeState, string> = {
    ok: "",
    unavailable: "未安装小驴考试。",
    unsupported: "小驴考试版本过旧，请升级到 2026.12.15+。",
    not_ready: "小驴考试正在启动，请稍后重试。",
    rejected: "读取被拒绝，请检查生态桥权限。",
    unknown: "读取超时，请稍后重试。",
};

function cacheKey(options: StudyExamMockScoresOptions): string {
    return `${options.since ?? ""}|${options.limit ?? ""}`;
}

function formatFallback(cachedAt: number | undefined): string {
    if (!cachedAt) return "";
    const date = new Date(cachedAt);
    const hh = String(date.getHours()).padStart(2, "0");
    const mm = String(date.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
}

/** 事件 detail 可能是 bus 信封 `{ payload }` 或裸 payload；只处理 mock 会话结束。 */
export function handleStudyExamSessionEnded(detail: unknown): boolean {
    const payload = (detail as { payload?: { mode?: string }; mode?: string } | null)?.payload
        ?? (detail as { mode?: string } | null);
    if (String(payload?.mode ?? "") !== "mock") return false;
    invalidateStudyExamBridgeCache();
    return true;
}

export function invalidateStudyExamBridgeCache(): void {
    cache = null;
    lastSuccess = null;
}

/**
 * 卸载清理：移除 window 监听并清空缓存。
 * 不清理会在插件重载/HMR 后叠加多个监听（旧模块闭包指向旧缓存），属慢泄漏。
 */
export function disposeStudyExamBridge(): void {
    invalidateStudyExamBridgeCache();
    if (sessionListener && typeof window !== "undefined" && typeof window.removeEventListener === "function") {
        window.removeEventListener("lv-exam:session-ended", sessionListener);
    }
    sessionListener = null;
    listenerInstalled = false;
}

function ensureSessionListener(): void {
    if (listenerInstalled || typeof window === "undefined" || typeof window.addEventListener !== "function") return;
    listenerInstalled = true;
    sessionListener = (event: Event) => {
        handleStudyExamSessionEnded((event as CustomEvent).detail);
    };
    window.addEventListener("lv-exam:session-ended", sessionListener);
}

function failure(state: StudyExamBridgeState): StudyExamMockScoresResult {
    const fallback = lastSuccess;
    const cachedAt = fallback?.at;
    const base = STATE_MESSAGES[state];
    if (state === "unknown" && fallback) {
        return {
            state,
            items: fallback.result.items,
            generatedAt: fallback.result.generatedAt,
            cachedAt,
            fromCache: true,
            message: `${base} 显示上次结果（截至 ${formatFallback(cachedAt)}）。`,
        };
    }
    return { state, items: [], cachedAt, message: base };
}

/** 读取模考成绩；60s 内命中缓存（force 可绕过）。 */
export async function readStudyExamMockScores(
    options: StudyExamMockScoresOptions = {},
): Promise<StudyExamMockScoresResult> {
    ensureSessionListener();
    const now = options.now?.() ?? Date.now();
    const key = cacheKey(options);
    if (!options.force && cache && cache.key === key && now - cache.at < STUDY_EXAM_CACHE_TTL_MS) {
        return { ...cache.result, fromCache: true };
    }
    const outcome = await readExamMockScores({ since: options.since, limit: options.limit });
    if (outcome.state !== "applied" || !outcome.data) {
        const state: StudyExamBridgeState = outcome.state === "applied" ? "unknown" : outcome.state;
        const result = failure(state);
        cache = null;
        return result;
    }
    const data = outcome.data as ExamMockScoresResult;
    const result: StudyExamMockScoresResult = {
        state: "ok",
        items: dedupeStudyExamMockScores(data.items),
        generatedAt: data.generatedAt,
        message: "",
    };
    const entry: CacheEntry = { key, at: now, result };
    cache = entry;
    lastSuccess = entry;
    return result;
}

/** 导入前判断某条模考是否已存在于该孩子成绩中。 */
function isRealRunId(runId: unknown): boolean {
    const value = String(runId ?? "").trim();
    return value !== "" && !value.startsWith("legacy-");
}

/** 同一场考试 = 蓝图 id + 开考时刻；兼容旧记录无 runId 与新记录有 runId 并存。 */
function examItemIdentity(item: ExamMockScoreDto): string {
    const id = String(item?.id ?? "").trim();
    const startedAt = Number(item?.startedAt);
    if (id && Number.isFinite(startedAt)) return `${id}::${startedAt}`;
    const runId = String(item?.runId ?? "").trim();
    return runId ? `run:${runId}` : `item:${id}`;
}

/**
 * 考试端旧版本可能把同一场考试存成两条（一条无 runId、一条已有 runId）。
 * 导入前按「蓝图 + 开考时刻」合成一条，并优先保留带真实 runId 的记录，
 * 保证连续导入只落一份、升级后仍能追到原考试运行。
 */
export function dedupeStudyExamMockScores(items: readonly ExamMockScoreDto[]): ExamMockScoreDto[] {
    const out: ExamMockScoreDto[] = [];
    const index = new Map<string, number>();
    for (const item of items) {
        if (!item || typeof item !== "object") continue;
        const key = examItemIdentity(item);
        const at = index.get(key);
        if (at === undefined) {
            index.set(key, out.length);
            out.push(item);
            continue;
        }
        if (!isRealRunId(out[at].runId) && isRealRunId(item.runId)) out[at] = item;
    }
    return out;
}

/** 由当前记录判断某场模考是否已存在于该孩子成绩中。 */
export function examMockScoreExtKey(
    memberAvItemId: string,
    item: ExamMockScoreDto,
): string {
    return examKey({ memberAvItemId, runId: item.runId, id: item.id });
}
