/**
 * 重要日子读模型：管家本地数据（成员生日 + 家庭纪念日）同步生成，
 * 人脉纪念日只通过公开只读桥异步补充；未安装/未开放时静默降级。
 */
import type { HomePluginLike } from "@/types/plugin";
import { getBridgeSafely, type ContactsBridgeApi } from "@/libs/ecosystem-bridge-kit";
import {
    buildContactEntries,
    buildContactPersonBirthdayEntries,
    buildFamilyEntries,
    buildMemberEntries,
    dedupeAnniversaryEntries,
    type AnniversaryEntry,
} from "./anniversary-hub";

export type ContactsAnniversaryStatus = "off" | "unsupported" | "ready" | "error";

export interface AnniversaryLoadResult {
    entries: AnniversaryEntry[];
    contactsStatus: ContactsAnniversaryStatus;
}

export function localAnniversaryEntries(plugin: HomePluginLike): AnniversaryEntry[] {
    const settings = plugin.settings;
    const reminders = plugin.scan?.reminders ?? [];
    const today = new Date();
    return dedupeAnniversaryEntries([
        ...buildMemberEntries(settings.members ?? [], reminders, today),
        ...buildFamilyEntries(settings.familyAnniversaries, reminders, today),
    ]);
}

export async function loadAnniversaryEntries(plugin: HomePluginLike): Promise<AnniversaryLoadResult> {
    const local = localAnniversaryEntries(plugin);
    // M-16（与人脉 D6 同口径）：显式 opt-in；新装默认 false，老用户设置读取时保留 true。
    if (plugin.settings.aggregateContactAnniversaries !== true) {
        return {entries: local, contactsStatus: "off"};
    }
    const bridge = getBridgeSafely<ContactsBridgeApi>("contacts");
    const hasAnniversaries = typeof bridge?.getUpcomingAnniversaries === "function";
    const hasPeople = typeof bridge?.searchPeople === "function";
    if (!bridge || (!hasAnniversaries && !hasPeople)) {
        return {entries: local, contactsStatus: "unsupported"};
    }
    try {
        const settings = plugin.settings;
        // 人脉 searchPeople 空关键词即只读枚举名册；B 侧再截断 500，避免一次拉全库。
        const peoplePromise = typeof bridge.searchPeople === "function"
            ? bridge.searchPeople("").catch(() => [])
            : Promise.resolve([]);
        const items = typeof bridge.getUpcomingAnniversaries === "function"
            ? await bridge.getUpcomingAnniversaries(365)
            : [];
        const people = await peoplePromise;
        const today = new Date();
        return {
            entries: dedupeAnniversaryEntries([
                ...local,
                ...buildContactEntries(items, settings),
                ...buildContactPersonBirthdayEntries(people, settings, today),
            ]),
            contactsStatus: "ready",
        };
    } catch {
        return {entries: local, contactsStatus: "error"};
    }
}
