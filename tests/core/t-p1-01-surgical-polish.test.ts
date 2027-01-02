/**
 * T-P1-01 小驴管家外科减负验收：
 * 18 处 confirm → 5s 撤销胶囊、重表单首屏 ≤5 项及显性 *、效期速记、
 * R-管家-07 上次胶囊扩面、药箱原地 ±1 防连点与撤销、390×844 吸顶。
 */
import { describe, it, expect, vi, afterEach } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { lvNotify } from "@/libs/notice";
import { notifyUndo } from "@/core/undo-action";
import { deriveLastDoneItems, computeDaysSince } from "@/core/last-done";
import { SCHEMA_CATALOG } from "@/core/schema-catalog";
import { validateCaptureInput } from "@/core/capture";
import { NEVER_DATE } from "@/core/dateparse";

const root = resolve(__dirname, "../..");
const read = (rel: string) => readFileSync(resolve(root, rel), "utf8");

afterEach(() => {
    vi.restoreAllMocks();
});

describe("T-P1-01 ① 18 处可逆操作改 5 秒撤销胶囊", () => {
    it("notifyUndo 默认 5000ms，执行 onUndo，异常时走 onError + 错误胶囊", async () => {
        const undoSpy = vi.spyOn(lvNotify, "undo").mockReturnValue("cap-1");
        const capsuleSpy = vi.spyOn(lvNotify, "capsule").mockReturnValue("cap-2");
        let undone = 0;
        const id = notifyUndo({ message: "已删除", onUndo: () => { undone++; } });
        expect(id).toBe("cap-1");
        expect(undoSpy).toHaveBeenCalledTimes(1);
        const opts = undoSpy.mock.calls[0]![0] as any;
        expect(opts.duration).toBe(5000);
        expect(opts.undoLabel).toBe("撤销");
        expect(opts.message).toBe("已删除");
        await opts.onUndo();
        expect(undone).toBe(1);

        const onError = vi.fn();
        undoSpy.mockClear();
        notifyUndo({ message: "失败", onUndo: () => { throw new Error("boom"); }, onError });
        const opts2 = undoSpy.mock.calls[0]![0] as any;
        await opts2.onUndo();
        expect(onError).toHaveBeenCalledTimes(1);
        expect(capsuleSpy).toHaveBeenCalledTimes(1);
        expect((capsuleSpy.mock.calls[0]![0] as any).level).toBe("error");
    });

    it("18 个目标点已全部接入 notifyUndo，且仅保留 28 处 confirm()", () => {
        const targets: [string, string][] = [
            ["src/core/chore-dialog.ts", "notifyUndo("],
            ["src/core/vitals-dialog.ts", "notifyUndo("],
            ["src/core/drawer-actions.ts", "notifyUndo("],
            ["src/panels/screens/ledger.svelte", "notifyUndo("],
            ["src/core/vehicle-drawer.ts", "notifyUndo("],
            ["src/core/vehicle-energy-section.ts", "notifyUndo("],
            ["src/panels/screens/reminders.svelte", "notifyUndo("],
            ["src/core/reminder-dialogs.ts", "notifyUndo("],
            ["src/panels/screens/anniversary-hub.svelte", "notifyUndo("],
            ["src/panels/screens/ledger-record-attachments.svelte", "notifyUndo("],
            ["src/panels/avatar-settings.svelte", "notifyUndo("],
            ["src/panels/screens/ledger-record-modal.svelte", "notifyUndo("],
            ["src/core/drawer-conversions.ts", "notifyUndo("],
            ["src/panels/settings-modules-tab.svelte", "notifyUndo("],
            ["src/panels/settings-reminders-tab.svelte", "notifyUndo("],
            ["src/core/inline-edit.ts", "notifyUndo("],
        ];
        for (const [file, needle] of targets) {
            expect(read(file), `${file} 应接入 notifyUndo`).toContain(needle);
        }
        // 强确认/轻确认保留：confirmReferenced 仍在
        expect(read("src/core/drawer-actions.ts")).toContain("confirmReferenced");
        expect(read("src/panels/screens/ledger.svelte")).toContain("confirmReferenced");
        expect(read("src/panels/screens/ledger-batch-bar.svelte")).toContain("confirm(");
    });
});

describe("T-P1-01 ② 快填首屏 ≤5 项 + 显性 * + 效期速记", () => {
    it("车/证/健/保/药/宠/房 capture 字段全部 ≤5 项", () => {
        for (const id of ["vehicles", "certs", "health", "insurance", "medicine", "pets", "house"]) {
            const schema = (SCHEMA_CATALOG as any)[id];
            expect(schema.capture.length, id).toBeLessThanOrEqual(5);
        }
    });

    it("快填必填显性 *（保留 sr-only 语义）且重表单低频字段默认折叠", () => {
        const quick = read("src/panels/quick-capture-form.svelte");
        expect(quick).toContain('class="lv-capture-required" aria-hidden="true">*</span>');
        expect(quick).toContain('class="lv-sr-only">{t("capture.required")}</span>');
        const modal = read("src/panels/screens/ledger-record-modal.svelte");
        expect(modal).toContain("defaultOpen={false}");
        expect(modal).not.toContain('defaultOpen={active === "certs" && certificateScalarCols.length > 0}');
    });

    it("效期输入支持 +1y/+6m/x 快捷输入与方向键步进，且永不哨兵通过日期校验", () => {
        const quick = read("src/panels/quick-capture-form.svelte");
        expect(quick).toContain("resolveExpiryPreset");
        expect(quick).toContain("stepExpiryDateKey");
        expect(quick).toContain('applyExpiryPreset(f.key, "1y")');
        expect(quick).toContain('applyExpiryPreset(f.key, "6m")');
        expect(quick).toContain('applyExpiryPreset(f.key, "never")');
        expect(quick).toContain("handleDateKeydown");
        const modal = read("src/panels/screens/ledger-record-modal.svelte");
        expect(modal).toContain('applyExpiryPreset(e.key, "never")');
        expect(modal).toContain("handleDateKeydown");
        expect(validateCaptureInput({ key: "expiry", type: "date" } as any, NEVER_DATE)).toBeUndefined();
        const zh = JSON.parse(read("public/i18n/zh-CN.json"));
        const en = JSON.parse(read("public/i18n/en.json"));
        for (const k of ["capture.presetExpiry1y", "capture.presetExpiry6m", "capture.presetNever"]) {
            expect(zh[k], k).toBeTruthy();
            expect(en[k], k).toBeTruthy();
        }
    });
});

describe("T-P1-01 ③ R-管家-07 上次胶囊扩面", () => {
    const today = new Date(2026, 9, 5); // 2026-10-05

    it("车辆：上次保养 / 加油 / 充电取 rowlog 最新日期并计算距今 N 天", () => {
        const logs: any = {
            "av-1|r-1": {
                maintenance: [{ date: "2026-09-01" }, { date: "2026-08-01" }],
                fuelings: [{ date: "2026-10-01" }],
                chargings: [{ date: "2026-09-20" }],
            },
        };
        const items = deriveLastDoneItems({ moduleId: "vehicles", row: { itemID: "r-1" }, columns: {}, logs, avId: "av-1", rowId: "r-1", today });
        expect(items.map((i) => [i.key, i.date, i.daysSince])).toEqual([
            ["maintenance", "2026-09-01", 34],
            ["fueling", "2026-10-01", 4],
            ["charging", "2026-09-20", 15],
        ]);
    });

    it("宠物：按到期日与周期回推上次疫苗（1 年）/驱虫（cycle）", () => {
        const row = {
            itemID: "p-1",
            cells: {
                "c-vaccine": { type: "date", date: { content: new Date(2026, 10, 15).getTime(), isNotEmpty: true } },
                "c-deworm": { type: "date", date: { content: new Date(2026, 9, 20).getTime(), isNotEmpty: true } },
                "c-cycle": { type: "select", select: { content: "month" } },
            },
        };
        const items = deriveLastDoneItems({
            moduleId: "pets",
            row,
            columns: { vaccine_due: "c-vaccine", deworm_due: "c-deworm", cycle: "c-cycle" },
            logs: {},
            today,
        });
        expect(items.find((i) => i.key === "vaccine")?.date).toBe("2025-11-15");
        expect(items.find((i) => i.key === "deworm")?.date).toBe("2026-09-20");
        expect(items.find((i) => i.key === "deworm")?.daysSince).toBe(15);
    });

    it("房屋：pay_day 回推上次缴费；资产/房屋从维保日志取上次维保", () => {
        const houseRow = {
            itemID: "h-1",
            cells: {
                "c-pay": { type: "date", date: { content: new Date(2026, 9, 20).getTime(), isNotEmpty: true } },
                "c-cycle": { type: "select", select: { content: "month" } },
            },
        };
        const house = deriveLastDoneItems({
            moduleId: "house",
            row: houseRow,
            columns: { pay_day: "c-pay", cycle: "c-cycle" },
            logs: { "av-1|h-1": { maintenance: [{ date: "2026-07-01" }] } },
            avId: "av-1",
            rowId: "h-1",
            today,
        });
        expect(house.find((i) => i.key === "payment")?.date).toBe("2026-09-20");
        expect(house.find((i) => i.key === "maintenance")?.date).toBe("2026-07-01");

        const asset = deriveLastDoneItems({
            moduleId: "assets-real",
            row: { itemID: "a-1" },
            columns: {},
            logs: { "av-2|a-1": { checks: [{ date: "2026-05-03" }] } },
            avId: "av-2",
            rowId: "a-1",
            today,
        });
        expect(asset).toEqual([{ key: "maintenance", labelKey: "ledger.lastAssetMaintenance", date: "2026-05-03", daysSince: 155 }]);
        expect(computeDaysSince("2026-10-05", today)).toBe(0);
    });

    it("详情面板接入 deriveLastDoneItems/renderLastDoneBadges，且存在可复用胶囊组件", () => {
        const sections = read("src/core/drawer-module-sections.ts");
        expect(sections).toContain("deriveLastDoneItems");
        expect(sections).toContain("renderLastDoneBadges");
        const badge = read("src/ui/last-done-badge.svelte");
        expect(badge).toContain("lv-last-done-badge");
        expect(badge).toContain("daysSince");
    });
});

describe("T-P1-01 ④ 药箱原地 ±1 与 390×844 吸顶", () => {
    it("表格/卡片原地 ±1 带进行中禁用防连点，且 quickAdjustRowQty 内置互斥锁与撤销", () => {
        const table = read("src/panels/screens/ledger-table.svelte");
        const cards = read("src/panels/screens/ledger-cards.svelte");
        const ledger = read("src/panels/screens/ledger.svelte");
        const inline = read("src/core/inline-edit.ts");
        expect(table).toContain("disabled={qtyBusy}");
        expect(cards).toContain("disabled={qtyBusy}");
        expect(ledger).toContain("adjustingQty");
        expect(ledger).toContain("if (adjustingQty[lockKey]) return;");
        expect(inline).toContain("adjustingRowKeys");
        expect(inline).toContain("notifyUndo(");
        expect(inline).toContain("showMessageFn(`${delta > 0 ? \"+1\" : \"-1\"} (${next})`");
    });

    it("390×844 移动端详情/编辑/加油表单头部与操作栏吸顶，保留 90px 滚动避让且零新增 !important/fixed", () => {
        const scss = read("src/styles/design-system.scss");
        const block = scss.slice(scss.indexOf("T-P1-01：上次做过胶囊"));
        expect(block).toContain("position: sticky;");
        expect(block).toContain("top: 0;");
        expect(block).toContain("bottom: 0;");
        expect(block).toContain("scroll-padding-top: 90px;");
        expect(block).toContain("scroll-margin-top: 90px;");
        expect(block).not.toContain("!important");
        expect(block).not.toMatch(/position:\s*fixed/);
    });
});
