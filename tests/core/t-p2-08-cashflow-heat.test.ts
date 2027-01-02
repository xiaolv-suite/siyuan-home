import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { projectSubscriptionCashflow } from "@/core/subscription-cashflow";

const ROOT = path.resolve(__dirname, "../..");

const cols = {
    name: "c-name",
    amount: "c-amount",
    cycle: "c-cycle",
    status: "c-status",
    next_pay: "c-next_pay",
    category: "c-category",
};

function row(id: string, name: string, amount: number, cycle: string, nextPay?: string, status = "active"): any {
    const cells: Record<string, any> = {
        "c-name": { type: "text", text: { content: name } },
        "c-amount": { type: "number", number: { content: amount } },
        "c-cycle": { type: "select", mSelect: [{ content: cycle }] },
        "c-status": { type: "select", mSelect: [{ content: status }] },
    };
    if (nextPay) cells["c-next_pay"] = { type: "date", date: { content: nextPay } };
    return { itemID: id, cells };
}

describe("T-P2-08 · 未来 12 个月订阅现金流热力条（纯投影）", () => {
    it("按 next_pay 展开月付/年付/季付；只统计有效订阅，输出 12 个自然月桶与强度", () => {
        const rows = [
            row("1", "iCloud 月付", 30, "month", "2027-01-20"),
            row("2", "宽带年付", 1200, "year", "2027-05-01"),
            row("3", "健身季付", 60, "quarter", "2027-01-31"),
            row("4", "已到期", 999, "month", "2027-02-01", "m_expired"),
            row("5", "已退款", 888, "month", "2027-02-01", "refunded"),
        ];
        const heat = projectSubscriptionCashflow(rows, cols, { now: "2027-01-15", months: 12 });
        expect(heat.cells).toHaveLength(12);
        expect(heat.cells.map((c) => c.month)).toEqual([
            "2027-01", "2027-02", "2027-03", "2027-04", "2027-05", "2027-06",
            "2027-07", "2027-08", "2027-09", "2027-10", "2027-11", "2027-12",
        ]);
        expect(heat.activeCount).toBe(3);
        const byMonth = Object.fromEntries(heat.cells.map((c) => [c.month, c.amount]));
        expect(byMonth).toEqual({
            "2027-01": 90, "2027-02": 30, "2027-03": 30, "2027-04": 90,
            "2027-05": 1230, "2027-06": 30, "2027-07": 90, "2027-08": 30,
            "2027-09": 30, "2027-10": 90, "2027-11": 30, "2027-12": 30,
        });
        expect(heat.total).toBe(1800);
        expect(heat.max).toBe(1230);
        expect(heat.cells[4].intensity).toBe(4);
        expect(heat.cells[0].intensity).toBe(1);
        expect(heat.cells[4].items).toHaveLength(2);
        expect(heat.cells[4].items.map((it) => it.name)).toContain("宽带年付");
    });

    it("next_pay 已过期顺延到未来首个续费日；缺失 next_pay 以今天为锚；不补记历史扣款", () => {
        const rows = [
            row("1", "过期月付", 10, "month", "2026-12-01"),
            row("2", "无扣款日", 20, "month"),
            row("3", "零金额", 0, "month", "2027-01-16"),
        ];
        const heat = projectSubscriptionCashflow(rows, cols, { now: "2027-01-15", months: 12 });
        expect(heat.activeCount).toBe(2);
        expect(heat.cells[0].amount).toBe(20); // 1 号已过期，Jan 无扣款；无扣款日从 Jan 15 开始
        expect(heat.cells[1].amount).toBe(30); // Feb：10 + 20
        expect(heat.total).toBe(20 * 12 + 10 * 11);
    });

    it("月末锚点不漂移：1/31 月付依次落到 2/28、3/31、4/30 …，12 个月合计 12 期", () => {
        const heat = projectSubscriptionCashflow([row("1", "月末会员", 5, "month", "2027-01-31")], cols, { now: "2027-01-01", months: 12 });
        expect(heat.cells.map((c) => c.amount)).toEqual(Array(12).fill(5));
        expect(heat.cells[1].items[0].dueDate).toBe("2027-02-28");
        expect(heat.cells[2].items[0].dueDate).toBe("2027-03-31");
        expect(heat.cells[3].items[0].dueDate).toBe("2027-04-30");
        expect(heat.cells[11].items[0].dueDate).toBe("2027-12-31");
        expect(heat.total).toBe(60);
    });

    it("热力强度按最大值分为 0/1/2/3/4 档；周付、日付、半年付也按周期展开", () => {
        const rows = [
            row("1", "A", 100, "year", "2027-01-01"),
            row("2", "B", 50, "year", "2027-02-01"),
            row("3", "C", 25, "year", "2027-03-01"),
            row("4", "D", 80, "year", "2027-04-01"),
            row("5", "周付", 7, "week", "2027-06-03"),
            row("6", "半年", 60, "half_year", "2027-07-01"),
        ];
        const heat = projectSubscriptionCashflow(rows, cols, { now: "2027-01-01", months: 12 });
        expect(heat.cells.slice(0, 4).map((c) => c.intensity)).toEqual([4, 2, 1, 4]);
        expect(heat.cells[4].intensity).toBe(0); // 5 月无扣款
        expect(heat.cells.every((c) => c.intensity >= 0 && c.intensity <= 4)).toBe(true);
        expect(heat.cells[4].amount).toBe(0);
        // 周付从 2027-06-03 起：6 月 4 次（3/10/17/24），7 月 5 次（1/8/15/22/29），且 7 月还有半年付 60
        expect(heat.cells[5].items.filter((it) => it.name === "周付")).toHaveLength(4);
        expect(heat.cells[6].items.filter((it) => it.name === "周付")).toHaveLength(5);
        expect(heat.cells[6].amount).toBe(5 * 7 + 60);
    });

    it("接线：统计弹窗走懒分包 settings-dr，包含热力条与复制行；主包 subscriptions 不再含弹窗渲染", () => {
        const dialogSrc = fs.readFileSync(path.join(ROOT, "src/core/subscription-stats-dialog.ts"), "utf8");
        expect(dialogSrc).toContain('data-testid", "subscription-cashflow-heat"');
        expect(dialogSrc).toContain("projectSubscriptionCashflow");
        expect(dialogSrc).toContain("ledger.subscriptionCopyHeat");
        const subsSrc = fs.readFileSync(path.join(ROOT, "src/core/subscriptions.ts"), "utf8");
        expect(subsSrc).not.toContain("openSubscriptionStatsDialog");
        const modalsSrc = fs.readFileSync(path.join(ROOT, "src/core/ledger-modals.ts"), "utf8");
        expect(modalsSrc).toContain('loadHomeChunk("settings-dr")');
        expect(modalsSrc).not.toContain('import("@/core/subscriptions")');
        const entrySrc = fs.readFileSync(path.join(ROOT, "src/core/home-chunks/entries/settings-dr.ts"), "utf8");
        expect(entrySrc).toContain('export { openSubscriptionStatsDialog } from "@/core/subscription-stats-dialog"');
        const cfg = fs.readFileSync(path.join(ROOT, "scripts/home-chunks.config.mjs"), "utf8");
        expect(cfg).toContain('"src/core/subscription-cashflow.ts"');
        expect(cfg).toContain('"src/core/subscription-stats-dialog.ts"');
    });
});
