/**
 * sync 对账 / 冲突副本回放 / 月度压实失败诊断记录（HM-A-13 / HM-B-08）。
 *
 * 生产构建开启 terser drop_console，单纯 console.warn 在发行包里不可见；因此这里同时：
 * 1. 保留 console.warn 便于开发/测试定位；
 * 2. 写入有界内存环形队列，由 LvHomePlugin.getDiagnostics() 与脱敏诊断包（diagnostics.ts）回读。
 *
 * 不抛出异常，调用方保持原有「软降级不阻断主流程」兜底。
 */
import { trimBoundedLogEntries } from "@/libs/core/lv-bounded-log";

export interface SyncReconcileFailure {
    stage: string;
    at: string;
    message: string;
    context?: Record<string, string | number>;
}

const MAX_SYNC_RECONCILE_FAILURES = 20;
const syncReconcileFailures: SyncReconcileFailure[] = [];

function formatError(err: unknown): string {
    if (err instanceof Error) {
        const head = `${err.name || "Error"}: ${err.message || ""}`.trim();
        return head || "unknown error";
    }
    if (typeof err === "string") return err || "unknown error";
    try {
        return JSON.stringify(err);
    } catch {
        return String(err);
    }
}

export function recordSyncReconcileFailure(
    stage: string,
    err: unknown,
    context?: Record<string, string | number>,
): SyncReconcileFailure {
    const cleanStage = String(stage || "sync").slice(0, 120);
    const cleanContext: Record<string, string | number> = {};
    if (context) {
        for (const [key, value] of Object.entries(context)) {
            if (value === undefined || value === null) continue;
            const k = String(key).slice(0, 64);
            if (typeof value === "string") cleanContext[k] = value.slice(0, 200);
            else if (typeof value === "number" && Number.isFinite(value)) cleanContext[k] = value;
        }
    }
    if (err && typeof err === "object") {
        const code = (err as { code?: unknown }).code;
        const path = (err as { path?: unknown }).path;
        if (typeof code === "string" && code.startsWith("DIARY_") && !cleanContext.code) {
            cleanContext.code = code.slice(0, 64);
        }
        if (typeof path === "string" && path && !cleanContext.path) {
            cleanContext.path = path.slice(0, 200);
        }
    }
    const record: SyncReconcileFailure = {
        stage: cleanStage,
        at: new Date().toISOString(),
        message: formatError(err).slice(0, 500),
        ...(Object.keys(cleanContext).length ? { context: cleanContext } : {}),
    };
    syncReconcileFailures.push(record);
    const trimmed = trimBoundedLogEntries(syncReconcileFailures, {
        maxEntries: MAX_SYNC_RECONCILE_FAILURES,
        order: "oldest-first",
        timestampKeys: ["at"],
    });
    if (trimmed.length !== syncReconcileFailures.length) {
        syncReconcileFailures.splice(0, syncReconcileFailures.length, ...trimmed);
    }
    try {
        const ctx = Object.keys(cleanContext).length ? ` ${JSON.stringify(cleanContext)}` : "";
        console.warn(`[LvHome] sync reconcile failed [${cleanStage}]${ctx}: ${record.message}`);
    } catch {
        /* ignore logging failure */
    }
    return {
        ...record,
        ...(record.context ? { context: { ...record.context } } : {}),
    };
}

export function getSyncReconcileFailures(): SyncReconcileFailure[] {
    return syncReconcileFailures.map((entry) => ({
        ...entry,
        ...(entry.context ? { context: { ...entry.context } } : {}),
    }));
}

export function clearSyncReconcileFailures(): void {
    syncReconcileFailures.length = 0;
}
