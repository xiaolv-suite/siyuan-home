/**
 * 提醒与备忘动作控制器 (RemindersController)
 * 从 index.ts 上帝类中剥离的待办核销、延后、静音、续期与快速备忘业务流转逻辑。
 */

import {
    complete,
    snooze,
    mute,
    unmute,
    renew,
    restore,
    addMemoWithMeta,
    removeMemo,
    updateMemo,
    withRuntime,
} from "./actions";
import { lvLaunchpad, lvActivity } from "@/libs/lv-notice-kit";
import { homeNotify } from "@/libs/notice";
import { localDateKey } from "./rule";
import { logCheckinEventSafely } from "@/libs/ecosystem-bridge-kit";
import { getHomeBridgeCallerProof } from "@/core/bridge-caller-proof";
import { listHandled } from "./runtime";
import { privacySafeReminderTitle } from "../health-privacy";
import type { CheckinBinding } from "@/types";

/**
 * 只按成员精确匹配打卡绑定。
 * 无 memberId 的旧绑定不再作为“全局绑定”命中，避免成员 A 的绑定被成员 B 的事项乱记；
 * 未绑定成员返回 undefined，由调用方跳过打卡联动（不再伪造 `home_*` item）。
 */
export function resolveCheckinBinding(
    bindings: readonly CheckinBinding[] | undefined,
    memberId: string | undefined,
): CheckinBinding | undefined {
    if (!memberId) return undefined;
    return (bindings ?? []).find((binding) => Boolean(binding?.itemId) && binding.memberId === memberId);
}

export class RemindersController {
    private readonly plugin: any;

    constructor(plugin: any) {
        this.plugin = plugin;
    }

    async markReminderDoneByBlockId(blockId: string): Promise<boolean> {
        if (!blockId) return false;
        const bid = String(blockId).trim();
        // 精确匹配 rowId 或完整提醒 id，禁止 includes 子串匹配导致短 blockId 误命中其他块/记录
        const target = (this.plugin.scan?.reminders ?? []).find(
            (r: any) => r?.rowId === bid || r?.id === bid,
        );
        if (target) {
            await this.complete(target);
            return true;
        }
        return false;
    }

    async complete(r: any): Promise<void> {
        await complete(this.plugin, r);

        // 手机端触感反馈
        try {
            lvLaunchpad.haptic(10);
        } catch {
            /* 优雅降级 */
        }

        // 待办完成活动广播 (lvActivity)
        const privacyT = (k: string) => this.plugin?.i18nText?.(k) ?? k;
        try {
            const safeTaskTitle = r ? privacySafeReminderTitle(r, privacyT) : "";
            const taskTitle = safeTaskTitle || (r?.moduleId ? `事项（${r.moduleId}）` : "家庭事项");
            lvActivity.record({
                source: "管家",
                category: "task",
                title: `完成待办: ${taskTitle}`,
                detail: r?.dueDate ? `到期日: ${r.dueDate}` : undefined,
                linkBlockId: r?.rowId || r?.id,
            });
        } catch {
            /* 优雅降级 */
        }

        // 事务完成联动打卡：只记录用户显式绑定到该成员的盘点 item。
        // 未绑定不回退 `home_*`（打卡侧必然 missing-item），也不拿其他成员的绑定顶替。
        try {
            const binding = resolveCheckinBinding(this.plugin.settings.checkinBindings, r?.memberId);
            if (binding?.itemId) {
                const today = localDateKey(new Date());
                const rowId = r.rowId || r.id || "item";
                const modId = r.moduleId || "general";
                await logCheckinEventSafely({
                    itemId: binding.itemId,
                    externalRef: `home:${modId}:${rowId}:${today}`,
                    note: r.title ? `办结家庭事项：${privacySafeReminderTitle(r, privacyT)}` : `办结家庭事项（${modId}）`,
                    callerProof: getHomeBridgeCallerProof(),
                });
            }
        } catch {
            /* 优雅降级 */
        }

        await this.plugin.notifyHubChanged();

        if (r?.moduleId === "adhoc") {
            try {
                const { markMemoDoneInDailyNote } = await import("@/core/doc-sync");
                await markMemoDoneInDailyNote(this.plugin, r);
            } catch {
                /* soft */
            }
        }
    }

    async snooze(id: string, days: number): Promise<void> {
        await snooze(this.plugin, id, days);
        await this.plugin.notifyHubChanged();
    }

    async snoozeToDate(id: string, targetDate: string): Promise<void> {
        const { snoozeToDate } = await import("@/core/hub/actions");
        await snoozeToDate(this.plugin, id, targetDate);
        await this.plugin.notifyHubChanged();
    }

    async batchSnooze(ids: string[], targetDate: string): Promise<Record<string, string | undefined>> {
        const { batchSnooze } = await import("@/core/hub/actions");
        const prev = await batchSnooze(this.plugin, ids, targetDate);
        try {
            lvLaunchpad.haptic(10);
        } catch {
            /* soft */
        }
        await this.plugin.notifyHubChanged();
        return prev;
    }

    async undoBatchSnooze(previousMap: Record<string, string | undefined>): Promise<void> {
        const { undoBatchSnooze } = await import("@/core/hub/actions");
        await undoBatchSnooze(this.plugin, previousMap);
        await this.plugin.notifyHubChanged();
    }

    async mute(id: string): Promise<void> {
        await mute(this.plugin, id);
        await this.plugin.notifyHubChanged();
    }

    async unmute(id: string): Promise<void> {
        await unmute(this.plugin, id);
        await this.plugin.notifyHubChanged();
    }

    async restore(id: string): Promise<void> {
        await restore(this.plugin, id);
        await this.plugin.notifyHubChanged();
    }

    renew(r: any, iso: string): Promise<unknown> {
        const rule = (this.plugin.schemaCatalog[r.moduleId]?.reminders ?? []).find(
            (x: any) => x.key === r.ruleKey,
        );
        return renew(
            this.plugin,
            r,
            iso,
            this.plugin.settings.dbRefs[r.moduleId] ?? {},
            rule?.field ?? "expiry",
        ).then(async () => {
            if (this.plugin.app && r?.moduleId) {
                try {
                    const { syncModuleDocSection } = await import("@/core/doc-sync");
                    await syncModuleDocSection(this.plugin, r.moduleId);
                } catch {
                    /* soft */
                }
            }
            return this.plugin.refreshHub(r.moduleId);
        });
    }

    async addMemo(title: string, due: string, options?: any): Promise<void> {
        const res = await addMemoWithMeta(this.plugin, title, due, options);
        await this.plugin.notifyHubChanged();
        if (!res.inserted) {
            // topic#100 P1-6：同标题 + 同日期 + 同周期语义未办结的备忘已存在——不重复落库/追加日记，
            // 但要让用户知道这次没有新增，否则像是点了没反应。
            if (res.duplicateOf) homeNotify(this.plugin.i18nText("hub.memoDuplicate"), 2400, "info");
            return;
        }
        try {
            const { appendMemoToDailyNote } = await import("@/core/doc-sync");
            await appendMemoToDailyNote(this.plugin, {
                title,
                dueDate: due,
                id: res.memoId,
                ...options,
            });
        } catch {
            /* soft */
        }
    }

    async updateMemo(
        id: string,
        patch: { title?: string; dueDate?: string; priority?: "high" | "low" | "medium"; category?: string },
    ): Promise<void> {
        await updateMemo(this.plugin, id, patch);
        await this.plugin.notifyHubChanged();
        try {
            const { updateMemoInDailyNote } = await import("@/core/doc-sync");
            await updateMemoInDailyNote(this.plugin, id, patch);
        } catch {
            /* soft */
        }
    }

    async removeMemo(id: string): Promise<void> {
        await removeMemo(this.plugin, id);
        await this.plugin.notifyHubChanged();
        try {
            const { deleteMemoFromDailyNote } = await import("@/core/doc-sync");
            await deleteMemoFromDailyNote(this.plugin, id);
        } catch {
            /* soft */
        }
    }

    async toggleTodaySilent(): Promise<void> {
        const today = localDateKey(new Date());
        const nextRt = await withRuntime(this.plugin, (rt) => {
            rt.todaySilent = rt.todaySilent === today ? "" : today;
        });
        homeNotify(
            this.plugin.i18nText(
                nextRt.todaySilent ? "hub.todaySilentOn" : "hub.todaySilentOff",
            ),
            3000,
            "info",
        );
        await this.plugin.notifyHubChanged();
    }

    listHandled(): any[] {
        return listHandled(this.plugin.runtime, this.plugin.runtime.cache?.derived ?? []);
    }
}
