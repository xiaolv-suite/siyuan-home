// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-batch-write.ts by sync-kit --emit-lock.
/**
 * 批量写前预览 + 撤销通知统一原语（T-W3-02）
 *
 * 适合「完成全部今日待办」「批量归档 / 批量删除 / 批量改属性」等高频批写：
 * 1. `createLvBatchWritePreview` 在真正写入前生成稳定预览（项数、摘要、稳定摘要值），调用方先展示确认；
 * 2. `runLvBatchWrite` 执行批写，成功后统一通过 `notify.undo`（即 `lvNotify.undo`）投递撤销回执；
 * 3. 执行失败直接抛出、不注册撤销；撤销失败走 `onUndoError`，不产生未处理拒绝。
 *
 * 纯 TS、零 Node / DOM 依赖，`notify` 以结构化接口注入，避免 core 反向依赖 lv-notice-kit。
 * 稳定摘要复用 `lv-sync-safe-persist` 的 `stableHash`，不再维护重复算法。
 */

import { stableHash } from "./lv-sync-safe-persist";

export interface LvBatchWriteItem {
    id: string;
    label: string;
    description?: string;
}

export interface LvBatchWritePreviewItem {
    id: string;
    label: string;
    description?: string;
}

export interface LvBatchWritePreview {
    title: string;
    actionLabel: string;
    count: number;
    summary: string;
    digest: string;
    items: readonly LvBatchWritePreviewItem[];
}

export interface LvBatchUndoNotifier {
    undo(options: {
        source?: string;
        message: string;
        undoLabel?: string;
        duration?: number;
        onUndo: () => void | Promise<void>;
    }): string;
}

export interface LvBatchWriteContext {
    preview: LvBatchWritePreview;
    items: readonly LvBatchWritePreviewItem[];
}

export interface LvBatchWriteExecution<TResult> extends LvBatchWriteContext {
    result: TResult;
}

export interface LvBatchWriteLabels {
    /** 未显式传 actionLabel 时注入的动作文案（由调用方按 i18n 提供；不再硬编码中文默认值）。 */
    actionLabel?: string;
    /** 未显式传 undoLabel 时注入的撤销按钮文案（由调用方按 i18n 提供；不再硬编码中文默认值）。 */
    undoLabel?: string;
}

export interface LvRunBatchWriteOptions<TResult = void> {
    title: string;
    /** 动作文案；缺省时取 labels.actionLabel，两者都缺则 fail-closed 抛 TypeError。 */
    actionLabel?: string;
    /** 可注入的默认文案（i18n）；已显式传入 actionLabel/undoLabel 时以显式值为准。 */
    labels?: LvBatchWriteLabels;
    items: readonly LvBatchWriteItem[];
    execute: (context: LvBatchWriteContext) => TResult | Promise<TResult>;
    undo?: (context: LvBatchWriteExecution<TResult>) => void | Promise<void>;
    notify?: LvBatchUndoNotifier;
    source?: string;
    undoLabel?: string;
    undoMessage?: string;
    undoDurationMs?: number;
    onUndoError?: (error: unknown) => void;
}

export interface LvRunBatchWriteResult<TResult = void> {
    preview: LvBatchWritePreview;
    result: TResult;
    undoNoticeId: string;
    canUndo: boolean;
}

function normalizeText(value: unknown, field: string): string {
    if (typeof value !== "string" || !value.trim()) {
        throw new TypeError(`lv-batch-write: ${field} must be a non-empty string`);
    }
    return value.trim();
}

function normalizeItems(items: readonly LvBatchWriteItem[]): LvBatchWritePreviewItem[] {
    if (!Array.isArray(items)) throw new TypeError("lv-batch-write: items must be an array");
    const seen = new Set<string>();
    return items.map((item, index) => {
        if (!item || typeof item !== "object") {
            throw new TypeError(`lv-batch-write: items[${index}] must be an object`);
        }
        const id = normalizeText(item.id, `items[${index}].id`);
        const label = normalizeText(item.label, `items[${index}].label`);
        if (seen.has(id)) throw new TypeError(`lv-batch-write: duplicate item id ${id}`);
        seen.add(id);
        const description = typeof item.description === "string" && item.description.trim()
            ? item.description.trim()
            : undefined;
        return description ? { id, label, description } : { id, label };
    });
}

function stableDigest(input: unknown): string {
    return stableHash(input);
}

export function createLvBatchWritePreview(input: {
    title: string;
    actionLabel?: string;
    labels?: Pick<LvBatchWriteLabels, "actionLabel">;
    items: readonly LvBatchWriteItem[];
}): LvBatchWritePreview {
    if (!input || typeof input !== "object") throw new TypeError("lv-batch-write: preview input is required");
    const title = normalizeText(input.title, "title");
    const actionLabel = normalizeText(input.actionLabel ?? input.labels?.actionLabel, "actionLabel");
    const items = normalizeItems(input.items);
    const head = items.slice(0, 3).map((item) => item.label).join("、");
    const more = items.length > 3 ? ` 等 ${items.length} 项` : "";
    const summary = items.length === 0
        ? `${actionLabel}「${title}」：共 0 项`
        : `${actionLabel}「${title}」：共 ${items.length} 项${head ? `（${head}${more}）` : ""}`;
    const digest = stableDigest({
        title,
        actionLabel,
        items: items.map((item) => [item.id, item.label, item.description || ""]),
    });
    return { title, actionLabel, count: items.length, summary, digest, items };
}

export async function runLvBatchWrite<TResult = void>(
    options: LvRunBatchWriteOptions<TResult>,
): Promise<LvRunBatchWriteResult<TResult>> {
    if (!options || typeof options !== "object") throw new TypeError("lv-batch-write: options is required");
    if (typeof options.execute !== "function") {
        throw new TypeError("lv-batch-write: options.execute must be a function");
    }
    const preview = createLvBatchWritePreview({
        title: options.title,
        actionLabel: options.actionLabel,
        labels: options.labels,
        items: options.items,
    });
    const items = preview.items;
    const undo = options.undo;
    const notify = options.notify;
    const willRegisterUndo = typeof undo === "function" && Boolean(notify) && typeof notify?.undo === "function";
    // 在 execute 之前完成撤销文案校验，避免批写已生效后才因缺少文案失败。
    const undoLabel = willRegisterUndo
        ? normalizeText(options.undoLabel ?? options.labels?.undoLabel, "undoLabel")
        : undefined;
    const result = await options.execute({ preview, items });

    let undoNoticeId = "";
    let canUndo = false;
    if (willRegisterUndo && undoLabel) {
        const reportUndoError = (error: unknown) => {
            if (typeof options.onUndoError === "function") {
                options.onUndoError(error);
                return;
            }
            try {
                // 缺省 at least console.warn，不再静默吞掉撤销/通知失败。
                console.warn("[lv-batch-write] undo failed:", error);
            } catch { /* ignore */ }
        };
        const message = options.undoMessage
            ? normalizeText(options.undoMessage, "undoMessage")
            : `${preview.actionLabel}「${preview.title}」已完成 ${preview.count} 项`;
        const duration = Number.isFinite(options.undoDurationMs) && (options.undoDurationMs as number) > 0
            ? Math.floor(options.undoDurationMs as number)
            : 6000;
        try {
            undoNoticeId = notify!.undo({
                ...(options.source ? { source: options.source } : {}),
                message,
                undoLabel,
                duration,
                onUndo: async () => {
                    try {
                        await undo({ preview, items, result });
                    } catch (error) {
                        reportUndoError(error);
                    }
                },
            });
            canUndo = typeof undoNoticeId === "string" && undoNoticeId.length > 0;
        } catch (error) {
            reportUndoError(error);
        }
    }
    return { preview, result, undoNoticeId, canUndo };
}

export default runLvBatchWrite;
