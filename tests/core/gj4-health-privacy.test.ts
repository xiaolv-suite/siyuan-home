/**
 * GJ4 · 提醒及导出默认遮盖健康明细（正负测试）
 * 可见范围：health/parenting schema 的 privacy.detailFields（病名/检查详情/附件等）。
 * 正：默认导出/通知/活动流/手动只给聚合或脱敏信息；负：普通模块与「主动包含明细」不被误伤。
 */
import { describe, it, expect, vi, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
    HEALTH_PRIVACY_MODULES,
    healthPrivacyPolicy,
    isHealthDetailField,
    isHealthPrivacyModule,
    maskHealthExportCell,
    privacySafeReminderTitle,
    redactHealthActivityDetails,
} from "@/core/health-privacy";
import { buildLedgerCsv, exportLedgerCsv, exportLedgerIcsFile, openHealthExportChoice } from "@/core/ledger-export";
import { exportReminderIcs } from "@/core/reminder-exporter";
import { buildReminderDigest, formatDigestMarkdown } from "@/core/reminder-digest";
import { formatFamilyNotice } from "@/core/reminders-view-model";
import { formatPriorityItemLine } from "@/core/hub/priority-reminder-delivery";
import { buildDigestBody } from "@/core/webhook";
import { projectLedgerActivity } from "@/core/activity";
import { generateOfflineHtmlManual } from "@/core/offline-manual-exporter";
import { HEALTH_SCHEMA, PARENTING_SCHEMA, SHOPPING_SCHEMA } from "@/core/schema-catalog";
import type { Reminder } from "@/types";

const columns = {
    name: "av-name",
    member: "av-member",
    category: "av-category",
    status: "av-status",
    date: "av-date",
    hospital: "av-hospital",
    department: "av-department",
    diagnosis: "av-diagnosis",
    note: "av-note",
    attachments: "av-attachments",
    followup_date: "av-followup",
};

const rows = [
    {
        itemID: "row-1",
        cells: {
            "av-name": { text: { content: "复查" } },
            "av-category": { select: { content: "checkup" } },
            "av-date": { date: { content: new Date("2026-12-01T00:00:00Z").getTime(), isNotEmpty: true } },
            "av-diagnosis": { text: { content: "2型糖尿病" } },
            "av-note": { text: { content: "CT示右肺下叶结节 8mm" } },
            "av-attachments": { mAsset: [{ name: "CT报告-肺结节.pdf", content: "/assets/x.pdf" }] },
        },
    },
    {
        itemID: "row-2",
        cells: {
            "av-name": { text: { content: "体检" } },
            "av-category": { select: { content: "checkup" } },
            "av-date": { date: { content: new Date("2026-12-02T00:00:00Z").getTime(), isNotEmpty: true } },
            "av-diagnosis": { text: { content: "高血压3级" } },
            "av-note": { text: { content: "心电图 ST 段改变，建议复查" } },
            "av-attachments": { mAsset: [{ name: "心电图.png", content: "/assets/y.png" }] },
        },
    },
];

const cellText = (cell: any) => {
    if (!cell) return "";
    if (cell.text) return String(cell.text.content ?? "");
    if (cell.select) return String(cell.select.content ?? "");
    if (cell.date) return cell.date.isNotEmpty ? new Date(cell.date.content).toISOString().slice(0, 10) : "";
    if (cell.mAsset) return cell.mAsset.map((a: any) => a.name).join("、");
    return "";
};

const t = (k: string) => {
    const dict: Record<string, string> = {
        "module.health": "病历与健康",
        "module.parenting": "育儿",
        "module.shopping": "采购",
        "privacy.healthTitleMasked": "健康提醒（明细已隐藏）",
        "privacy.parentingTitleMasked": "育儿记录提醒（明细已隐藏）",
        "privacy.exportMasked": "已隐藏",
        "privacy.exportAttachmentsMasked": "已隐藏（${n} 个附件）",
        "privacy.exportTitle": "导出健康台账",
        "privacy.exportBody": "默认脱敏",
        "privacy.exportHint": "取消不改原记录",
        "privacy.exportMaskedBtn": "脱敏导出",
        "privacy.exportFullBtn": "包含健康明细",
        "ledger.exportSensitiveTitle": "导出敏感台账",
        "ledger.exportSensitiveBody": "确认导出",
        "ledger.loadIncomplete": "读取不完整",
        "ledger.exportCsvDone": "导出完成",
        "cancel": "取消",
    };
    return dict[k] ?? k;
};

const healthReminder: Reminder = {
    id: "health::row-1::followup",
    moduleId: "health",
    ruleKey: "followup",
    rowId: "row-1",
    title: "复查：CT示右肺下叶结节 8mm",
    dueDate: "2026-12-20",
    daysLeft: 3,
    level: "soon",
};

const shoppingReminder: Reminder = {
    id: "shopping::row-9::restock",
    moduleId: "shopping",
    ruleKey: "restock",
    rowId: "row-9",
    title: "补货洗发水",
    dueDate: "2026-12-18",
    daysLeft: 1,
    level: "soon",
};

function captureDownload<T>(fn: () => Promise<T>): { read: () => string; run: Promise<T> } {
    let captured = "";
    const documentStub = {
        createElement: () => ({ href: "", download: "", click: vi.fn() }),
    };
    class BlobStub {
        constructor(parts: any[]) {
            captured = parts.join("");
        }
    }
    vi.stubGlobal("document", documentStub);
    vi.stubGlobal("Blob", BlobStub);
    vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:test");
    vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {});
    return { read: () => captured, run: fn() };
}

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

describe("GJ4 健康隐私可见范围（schema 单一事实源）", () => {
    it("health/parenting 声明健康明细字段；普通模块不受影响", () => {
        expect(HEALTH_PRIVACY_MODULES).toEqual(["health", "parenting"]);
        expect(healthPrivacyPolicy("health")?.detailFields).toEqual(["diagnosis", "note", "attachments", "doctor", "cost", "checkup_item", "medication", "dosage", "frequency", "vaccine_batch"]);
        expect(healthPrivacyPolicy("parenting")?.detailFields).toEqual(["note", "attachments", "vaccine_batch", "vaccine_site", "metric_value"]);
        expect(healthPrivacyPolicy("shopping")).toBeUndefined();
        expect(isHealthPrivacyModule("health")).toBe(true);
        expect(isHealthPrivacyModule("parenting")).toBe(true);
        expect(isHealthPrivacyModule("shopping")).toBe(false);
        expect(isHealthDetailField("health", "diagnosis")).toBe(true);
        expect(isHealthDetailField("health", "category")).toBe(false);
        expect(isHealthDetailField("shopping", "note")).toBe(false);
    });

    it("明细字段默认遮盖，附件只给聚合数量；主动包含明细时原样返回", () => {
        expect(maskHealthExportCell("health", "diagnosis", "2型糖尿病", { t })).toBe("已隐藏");
        expect(maskHealthExportCell("health", "note", "CT示结节", { t })).toBe("已隐藏");
        expect(maskHealthExportCell("health", "attachments", "CT报告.pdf", { t, attachmentCount: 2 })).toBe("已隐藏（2 个附件）");
        expect(maskHealthExportCell("health", "diagnosis", "2型糖尿病", { t, includeDetails: true })).toBe("2型糖尿病");
        expect(maskHealthExportCell("health", "category", "checkup", { t })).toBe("checkup");
        expect(maskHealthExportCell("shopping", "note", "买牛奶", { t })).toBe("买牛奶");
    });
});

describe("GJ4 默认导出遮盖健康明细", () => {
    it("默认 CSV 不含病名/检查详情/附件名，仍保留分类与日期等聚合信息", () => {
        const csv = buildLedgerCsv({
            moduleId: "health",
            columns,
            rows,
            schemaCatalog: { health: HEALTH_SCHEMA },
            t,
            cellTextFn: cellText,
        });
        expect(csv).not.toContain("2型糖尿病");
        expect(csv).not.toContain("高血压3级");
        expect(csv).not.toContain("CT示右肺下叶结节");
        expect(csv).not.toContain("心电图 ST 段改变");
        expect(csv).not.toContain("CT报告-肺结节.pdf");
        expect(csv).not.toContain("心电图.png");
        expect(csv).toContain("checkup");
        expect(csv).toContain("2026-12-01");
        // 负向：普通模块导出不被误遮盖
        const shoppingCsv = buildLedgerCsv({
            moduleId: "shopping",
            columns,
            rows,
            schemaCatalog: { shopping: SHOPPING_SCHEMA },
            t,
            cellTextFn: cellText,
        });
        expect(shoppingCsv).not.toContain("已隐藏");
        expect(shoppingCsv).toContain("CT示右肺下叶结节 8mm");
        expect(shoppingCsv).toContain("心电图 ST 段改变");
    });

    it("本人主动选择「包含健康明细」后才输出原文", () => {
        const csv = buildLedgerCsv({
            moduleId: "health",
            columns,
            rows,
            schemaCatalog: { health: HEALTH_SCHEMA },
            includeHealthDetails: true,
            t,
            cellTextFn: cellText,
        });
        expect(csv).toContain("2型糖尿病");
        expect(csv).toContain("CT示右肺下叶结节");
        expect(csv).toContain("CT报告-肺结节.pdf");
    });

    it("取消/脱敏导出不改原记录：两条记录逐字节不变", () => {
        const before = JSON.stringify(rows);
        buildLedgerCsv({
            moduleId: "health",
            columns,
            rows,
            schemaCatalog: { health: HEALTH_SCHEMA },
            t,
            cellTextFn: cellText,
        });
        expect(JSON.stringify(rows)).toBe(before);
    });

    it("取消导出选择不落任何写入，也不触发脱敏/明细导出", () => {
        vi.stubGlobal("document", {});
        const calls: string[] = [];
        const buttons: Record<string, any> = {
            "#lv-health-export-cancel": { onclick: null },
            "#lv-health-export-masked": { onclick: null },
            "#lv-health-export-full": { onclick: null },
        };
        class ChoiceDialog {
            element = { querySelector: (sel: string) => buttons[sel] ?? null };
            destroy = vi.fn();
        }
        openHealthExportChoice({
            t,
            DialogCls: ChoiceDialog as any,
            onMasked: () => calls.push("masked"),
            onFull: () => calls.push("full"),
            onCancel: () => calls.push("cancel"),
        });
        const before = JSON.stringify(rows);
        buttons["#lv-health-export-cancel"].onclick();
        expect(calls).toEqual(["cancel"]);
        expect(JSON.stringify(rows)).toBe(before);
        expect(rows).toHaveLength(2);
    });

    it("exportLedgerCsv 无弹窗宿主时宁可脱敏导出，也不静默输出明细", async () => {
        const { read, run } = captureDownload(() => exportLedgerCsv({
            sourceRef: { avId: "av-1", columns },
            moduleId: "health",
            searchText: "",
            sortAsc: true,
            schemaCatalog: { health: HEALTH_SCHEMA },
            t,
            showMessageFn: vi.fn(),
            renderLedgerAllFn: async () => ({ complete: true, rows }),
            cellTextFn: cellText,
            rowMatchesSearchFn: () => true,
            sortRowsFn: (r) => r,
        }));
        await run;
        await new Promise((r) => setTimeout(r, 0));
        expect(read()).not.toContain("2型糖尿病");
        expect(read()).toContain("已隐藏");
    });

    it("导出 ICS 不写检查详情；普通模块保持原样", async () => {
        const health = captureDownload(() => exportLedgerIcsFile({
            sourceRef: { avId: "av-1", columns },
            moduleId: "health",
            t,
            showMessageFn: vi.fn(),
            renderLedgerAllFn: async () => ({ complete: true, rows }),
            cellTextFn: cellText,
        }));
        await health.run;
        await new Promise((r) => setTimeout(r, 0));
        expect(health.read()).not.toContain("CT示右肺下叶结节");
        expect(health.read()).not.toContain("心电图 ST 段改变");

        const shopping = captureDownload(() => exportLedgerIcsFile({
            sourceRef: { avId: "av-1", columns },
            moduleId: "shopping",
            t,
            showMessageFn: vi.fn(),
            renderLedgerAllFn: async () => ({ complete: true, rows }),
            cellTextFn: cellText,
        }));
        await shopping.run;
        await new Promise((r) => setTimeout(r, 0));
        expect(shopping.read()).toContain("CT示右肺下叶结节");
    });
});

describe("GJ4 通知/摘要/活动流默认遮盖健康明细", () => {
    it("健康/育儿提醒标题聚合化，普通模块保持原题", () => {
        expect(privacySafeReminderTitle(healthReminder, t)).toBe("健康提醒（明细已隐藏）");
        expect(privacySafeReminderTitle({ moduleId: "parenting", title: "疫苗：麻腮风第2剂" }, t)).toBe("育儿记录提醒（明细已隐藏）");
        expect(privacySafeReminderTitle(shoppingReminder, t)).toBe("补货洗发水");
    });

    it("重点提醒卡片与手机推送正文不带检查详情", () => {
        const line = formatPriorityItemLine(healthReminder, t);
        expect(line).not.toContain("右肺下叶结节");
        expect(line).toContain("健康提醒（明细已隐藏）");
        const normalLine = formatPriorityItemLine(shoppingReminder, t);
        expect(normalLine).toContain("补货洗发水");

        const body = buildDigestBody({ overdue: 0, soon: 1 }, [privacySafeReminderTitle(healthReminder, t)]);
        expect(body.body).not.toContain("右肺下叶结节");
        expect(body.body).toContain("健康提醒（明细已隐藏）");
    });

    it("家庭群通知与周报摘要不带健康明细", () => {
        const notice = formatFamilyNotice(healthReminder, { memberName: "孩子", moduleName: "病历与健康", note: "CT示结节", t });
        expect(notice).not.toContain("右肺下叶结节");
        expect(notice).not.toContain("CT示结节");
        expect(notice).toContain("健康提醒（明细已隐藏）");
        const normal = formatFamilyNotice(shoppingReminder, { note: "买大瓶", t });
        expect(normal).toContain("补货洗发水");
        expect(normal).toContain("买大瓶");

        const digest = buildReminderDigest([
            { id: healthReminder.id, moduleId: "health", title: healthReminder.title, dueDate: healthReminder.dueDate, daysLeft: 3, level: "soon" },
            { id: shoppingReminder.id, moduleId: "shopping", title: shoppingReminder.title, dueDate: shoppingReminder.dueDate, daysLeft: 1, level: "soon" },
        ], { topN: 2 });
        const markdown = formatDigestMarkdown(digest, (id) => t(`module.${id}`));
        expect(markdown).not.toContain("右肺下叶结节");
        expect(markdown).toContain("健康提醒（明细已隐藏）");
        expect(markdown).toContain("补货洗发水");
    });

    it("提醒 ICS 导出不把健康标题写进日历事件", async () => {
        const captured = captureDownload(() => exportReminderIcs({
            list: [healthReminder, shoppingReminder],
            t,
            showMessageFn: vi.fn(),
            confirmFn: (_title, _body, cb) => cb(),
        }));
        await captured.run;
        await new Promise((r) => setTimeout(r, 0));
        expect(captured.read()).not.toContain("右肺下叶结节");
        expect(captured.read()).toContain("健康提醒");
        expect(captured.read()).toContain("补货洗发水");
    });

    it("桌面通知用的离线手册只显示聚合标题", () => {
        const html = generateOfflineHtmlManual({
            title: "手册",
            generatedAt: "2026-12-14",
            version: "1",
            members: [],
            reminders: [healthReminder, shoppingReminder],
            enabledModules: ["health", "shopping"],
            t,
        });
        expect(html).not.toContain("右肺下叶结节");
        expect(html).toContain("健康提醒（明细已隐藏）");
        expect(html).toContain("补货洗发水");
    });

    it("首页活动流剔除健康明细，普通模块活动明细保留", () => {
        const activity = projectLedgerActivity({
            moduleId: "health",
            avId: "av-1",
            row: rows[0] as any,
            schema: HEALTH_SCHEMA,
            columns,
        });
        expect(JSON.stringify(activity)).not.toContain("2型糖尿病");
        expect(activity?.details.some((d) => d.key === "diagnosis")).toBe(false);

        const normal = projectLedgerActivity({
            moduleId: "shopping",
            avId: "av-1",
            row: rows[0] as any,
            schema: SHOPPING_SCHEMA,
            columns,
        });
        expect(normal?.details.some((d) => d.key === "category")).toBe(true);

        expect(redactHealthActivityDetails("health", [{ key: "diagnosis" }, { key: "category" }])).toEqual([{ key: "category" }]);
        expect(redactHealthActivityDetails("shopping", [{ key: "diagnosis" }])).toEqual([{ key: "diagnosis" }]);
    });

    it("提醒卡片/成员待办/首页待办/日历标题与 aria-label 统一走 privacySafeReminderTitle", () => {
        const read = (rel: string) => fs.readFileSync(path.resolve(import.meta.dirname, "../..", rel), "utf8");

        const card = read("src/panels/screens/reminder-card.svelte");
        expect(card).toContain('import { privacySafeReminderTitle } from "@/core/health-privacy"');
        expect(card).toContain("const safeTitle = $derived(privacySafeReminderTitle(r, t))");
        expect(card).toContain('aria-label={`${t("hub.select")}: ${safeTitle}`}');
        expect(card).toContain('<span class="lv-rem-title-text">{safeTitle}');
        expect(card).not.toContain("${r.title}");

        const member = read("src/panels/screens/member-card.svelte");
        expect(member).toContain('import { privacySafeReminderTitle } from "@/core/health-privacy"');
        expect(member).toContain("<span>{privacySafeReminderTitle(r, t)}</span>");
        expect(member).not.toContain("<span>{r.title}</span>");

        const overview = read("src/panels/screens/overview.svelte");
        expect(overview).toContain('import { privacySafeReminderTitle } from "@/core/health-privacy"');
        expect(overview).toContain("{@const safeTitle = privacySafeReminderTitle(r, t)}");
        expect(overview).toContain('aria-label={`${t("home.markDone")}：${safeTitle}`}');
        expect(overview).toContain('<div class="lv-todo-title">{safeTitle}</div>');
        expect(overview).not.toContain('<div class="lv-todo-title">{r.title}</div>');
        expect(overview).not.toContain("：${r.title}");

        const calendar = read("src/panels/screens/calendar.svelte");
        expect(calendar).toContain('import { privacySafeReminderTitle } from "@/core/health-privacy"');
        expect(calendar).not.toContain("{r.title}");
        expect(calendar).not.toContain("title={r.title}");
    });

    it("未传翻译函数时健康/育儿标题仍有安全兜底，非隐私模块保持原标题", () => {
        expect(privacySafeReminderTitle({ moduleId: "health", title: "复查：CT示结节" })).toBe("健康提醒（明细已隐藏）");
        expect(privacySafeReminderTitle({ moduleId: "parenting", title: "疫苗：麻腮风第2剂" })).toBe("育儿记录提醒（明细已隐藏）");
        expect(privacySafeReminderTitle({ moduleId: "certs", title: "护照到期" })).toBe("护照到期");
    });
});
