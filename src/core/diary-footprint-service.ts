/**
 * T-P1-10 跨仓日记聚合（管家懒分包）：只读今日已有日记，把全生态 LifeLog 条目汇总进唯一折叠原生 Callout，
 * 不创建日记、不改模板头；手改托管行由共享原语 fail-closed 保护。
 */
import { fetchSyncPost } from "siyuan";
import { findTodayDailyNoteProbe } from "@/libs/lv-notice-kit";
import { createLvDiaryCalloutPostTransport, upsertDiaryFootprint, type LvFootprintEntry } from "@/libs/core/lv-diary-callout";

const SOURCE_LABELS: Record<string, { label: string; icon: string }> = {
    "siyuan-home": { label: "\u7ba1\u5bb6", icon: "🏠" },
    "siyuan-contacts": { label: "\u4eba\u8109", icon: "🤝" },
    "siyuan-checkin": { label: "\u6253\u5361", icon: "🏃" },
    "siyuan-glean": { label: "\u62fe\u9057", icon: "📖" },
    "siyuan-exam": { label: "\u8003\u8bd5", icon: "📝" },
    "siyuan-speed-switch": { label: "\u96f7\u5207", icon: "⚡" },
    "siyuan-lv-cards": { label: "\u95ea\u5361", icon: "🃏" },
    "xiaolv-common": { label: "\u5e38\u7528", icon: "⚡" },
};

function readIalAttr(ial: unknown, name: string): string {
    if (!ial) return "";
    const raw = typeof ial === "string" ? ial : JSON.stringify(ial);
    const m = raw.match(new RegExp(`(?:^|[\\s{])${name}="([^"]*)"`));
    return m?.[1] || "";
}

export function buildFootprintEntriesFromLifeLogRows(
    rows: ReadonlyArray<Record<string, unknown>>,
    date: string,
): LvFootprintEntry[] {
    const entries: LvFootprintEntry[] = [];
    const seen = new Set<string>();
    for (const row of rows || []) {
        const id = String(row.id || "").trim();
        if (!id) continue;
        const rawText = (String(row.markdown || "").replace(/\{:[^}]*\}\s*$/g, "").trim() || String(row.content || "").replace(/\u200b/g, " ").trim()).replace(/^[-*+]\s+/, "").trim();
        if (!rawText) continue;
        const time = rawText.match(/^(\d{2}:\d{2})\b/)?.[1] || "";
        const body = rawText.replace(/^\d{2}:\d{2}\s*/, "").trim() || rawText;
        const source = readIalAttr(row.ial, "custom-lv-source") || readIalAttr(row.ial, "custom-lv-life-source") || "siyuan-glean";
        const eventId = readIalAttr(row.ial, "custom-lv-event-id") || id;
        if (seen.has(eventId)) continue;
        seen.add(eventId);
        const meta = SOURCE_LABELS[source] || { label: source || "\u5c0f\u9a74", icon: "🐾" };
        entries.push({ eventId, date, time, source, sourceLabel: meta.label, icon: meta.icon, text: body });
    }
    return entries;
}

export async function aggregateTodayDiaryFootprint(): Promise<void> {
    try {
        const postFn = async (endpoint: string, payload: Record<string, unknown>): Promise<{ code: number; msg?: string; data?: unknown }> => {
            try {
                const res = (await fetchSyncPost(endpoint, payload)) as { code?: number; msg?: string; data?: unknown } | null | undefined;
                return res && typeof res === "object" ? { code: typeof res.code === "number" ? res.code : 0, msg: res.msg, data: res.data } : { code: -1, msg: "invalid-kernel-response" };
            } catch (err) {
                return { code: -1, msg: String(err) };
            }
        };
        const now = new Date();
        const date = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
        const probe = await findTodayDailyNoteProbe(undefined, { postFn });
        if (probe.status !== "found" || !probe.docId) return;
        const docId = probe.docId;
        const stmt = `SELECT id, content, markdown, ial FROM blocks WHERE root_id = '${docId.replace(/'/g, "''")}' ` +
            `AND (ial LIKE '%custom-lv-lifelog="1"%' OR ial LIKE '%custom-lifelog-type="%') ORDER BY created ASC, id ASC LIMIT 300`;
        const res = await postFn("/api/query/sql" /* redline-ignore: naked-sql-query */, { stmt });
        const entries = buildFootprintEntriesFromLifeLogRows(Array.isArray(res.data) ? (res.data as Array<Record<string, unknown>>) : [], date);
        if (entries.length === 0) return;
        const transport = createLvDiaryCalloutPostTransport(postFn);
        await upsertDiaryFootprint(transport, { docId, date, entries, folded: true });
    } catch (err) {
        console.warn("[siyuan-home] footprint aggregate skipped:", err);
    }
}
