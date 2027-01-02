import { lvNotify } from "@/libs/notice";

export interface UndoNotifyOptions {
    message: string;
    undoLabel?: string;
    source?: string;
    duration?: number;
    onUndo: () => void | Promise<void>;
    onError?: (err: unknown) => void;
    t?: (key: string) => string;
}

function tr(t: ((key: string) => string) | undefined, key: string, fallback: string): string {
    if (!t) return fallback;
    try {
        const value = t(key);
        return value && value !== key ? value : fallback;
    } catch {
        return fallback;
    }
}

/** 统一 5 秒撤销胶囊：直做后可原子回滚；onUndo 异常时兜底提示且不影响主流程。 */
export function notifyUndo(opts: UndoNotifyOptions): string {
    const source = opts.source ?? "撤销";
    const undoLabel = opts.undoLabel ?? tr(opts.t, "undo", "撤销");
    try {
        return lvNotify.undo({
            source,
            message: opts.message,
            undoLabel,
            duration: opts.duration ?? 5000,
            onUndo: async () => {
                try {
                    await opts.onUndo();
                } catch (err) {
                    try {
                        opts.onError?.(err);
                    } catch {
                        /* ignore */
                    }
                    try {
                        lvNotify.capsule({
                            source,
                            message: tr(opts.t, "undoFailed", "撤销失败"),
                            level: "error",
                            duration: 3500,
                        });
                    } catch {
                        /* ignore */
                    }
                }
            },
        });
    } catch {
        return "";
    }
}
