/**
 * topic#100 P1-6 回归：提醒中枢同标题/同日期重复卡片。
 *
 * 现场（隔离 390×844 走查）：备忘「测试自动化流转待办项 · 2026-11-18」重复 5 条、
 * 「下午15点准备全家桶发版材料 · 2026-11-18」重复 4 条，2026-11-23 各又来一遍。
 * 期望：同标题 + 同日期 + 同类型在生成/加载/合并三层都不再出多张卡；
 * 不同日期、不同类型各自保留；完成一条只影响一条。
 */
import { describe, expect, it, vi } from "vitest";
import type { Reminder } from "@/types";
import type { AdhocMemo } from "@/core/hub/runtime-types";
import {
    collapseDuplicateMemos,
    dedupeRemindersForDisplay,
    findActiveMemoDuplicate,
    memoDedupeKey,
    normalizeReminderTitle,
    reminderDedupeKey,
} from "@/core/hub/dedupe";
import { applyRuntime } from "@/core/hub/runtime";
import { collapseMemoDuplicatesOnLoad, defaultRuntime } from "@/core/hub/runtime-store";

const memo = (id: string, title: string, dueDate: string, extra: Partial<AdhocMemo> = {}): AdhocMemo => ({
    id,
    title,
    dueDate,
    createdAt: "2026-11-10T00:00:00.000Z",
    ...extra,
});

/** 最小插件桩：加载侧收敛在删除前要落快照，所以必须能 saveData/loadData。 */
const dedupePlugin = () => {
    const store: Record<string, any> = {};
    return {
        loadData: async (name: string) => store[name] ?? null,
        saveData: async (name: string, data: any) => { store[name] = data; },
    } as any;
};

const reminderOf = (over: Partial<Reminder>): Reminder => ({    id: "row1::certs.expiry",
    moduleId: "certs",
    ruleKey: "expiry",
    rowId: "row1",
    title: "护照",
    dueDate: "2026-11-18",
    daysLeft: 3,
    level: "soon",
    ...over,
});

describe("去重键口径", () => {
    it("同标题同日期同类型 → 同键；空白/大小写归一", () => {
        expect(reminderDedupeKey(reminderOf({}))).toBe(reminderDedupeKey(reminderOf({ title: "  护照 " })));
        expect(normalizeReminderTitle("  下午15点  准备全家桶 ")).toBe("下午15点 准备全家桶");
    });

    it("不同日期 / 不同类型 → 不同键（都保留）", () => {
        const base = reminderOf({});
        expect(reminderDedupeKey(base)).not.toBe(reminderDedupeKey(reminderOf({ dueDate: "2026-11-23" })));
        expect(reminderDedupeKey(base)).not.toBe(reminderDedupeKey(reminderOf({ ruleKey: "endorsement" })));
        expect(reminderDedupeKey(base)).not.toBe(reminderDedupeKey(reminderOf({ moduleId: "insurance" })));
    });

    it("备忘与台账规则不同键；一次性与周期备忘不同键", () => {
        const oneoff = memoDedupeKey({ title: "买菜", dueDate: "2026-11-18" });
        const recurring = memoDedupeKey({ title: "买菜", dueDate: "2026-11-18", cycle: "week" });
        expect(oneoff).not.toBe(recurring);
        expect(oneoff).not.toBe(reminderDedupeKey(reminderOf({ moduleId: "shopping", title: "买菜", dueDate: "2026-11-18" })));
    });
});

describe("生成侧：重复新增不再落库", () => {
    it("命中同键未办结备忘即返回既有项", () => {
        const memos = [
            memo("m1", "测试自动化流转待办项", "2026-11-18"),
            memo("m2", "测试自动化流转待办项", "2026-11-23"),
        ];
        expect(findActiveMemoDuplicate(memos, { title: "测试自动化流转待办项", dueDate: "2026-11-18" })?.id).toBe("m1");
        // 不同日期不算重复
        expect(findActiveMemoDuplicate(memos, { title: "测试自动化流转待办项", dueDate: "2026-11-30" })).toBeUndefined();
        // 已办结的不算重复（完成后同名同日可以重新建一条）
        const done = [memo("m3", "买菜", "2026-11-18", { doneAt: "2026-11-18T09:00:00.000Z" })];
        expect(findActiveMemoDuplicate(done, { title: "买菜", dueDate: "2026-11-18" })).toBeUndefined();
    });
});

describe("加载侧：历史重复备忘收敛", () => {
    it("5 条同键备忘收敛为 1 条，不同日期保留", () => {
        const memos = [
            memo("a", "测试自动化流转待办项", "2026-11-18"),
            memo("b", "测试自动化流转待办项", "2026-11-18"),
            memo("c", "测试自动化流转待办项", "2026-11-18"),
            memo("d", "测试自动化流转待办项", "2026-11-18"),
            memo("e", "测试自动化流转待办项", "2026-11-18"),
            memo("f", "测试自动化流转待办项", "2026-11-23"),
        ];
        const { memos: collapsed, aliases } = collapseDuplicateMemos(memos);
        expect(collapsed.map((m) => m.id).sort()).toEqual(["a", "f"]);
        expect(Object.keys(aliases).sort()).toEqual(["b", "c", "d", "e"]);
    });

    it("保留已挂运行态的那条，并把延后/计划日迁移过去", async () => {
        const rt = defaultRuntime();
        rt.memos = [
            memo("old", "下午15点准备全家桶发版材料", "2026-11-18"),
            memo("late", "下午15点准备全家桶发版材料", "2026-11-18"),
            memo("pinned", "下午15点准备全家桶发版材料", "2026-11-18"),
        ];
        rt.snoozed["adhoc::late"] = "2026-11-21";
        rt.pinnedMemoIds = ["pinned"];
        rt.planDates["adhoc::late"] = "2026-11-12";

        const res = await collapseMemoDuplicatesOnLoad(dedupePlugin(), rt);
        expect(res.removed).toBe(2);
        expect(rt.memos).toHaveLength(1);
        const survivor = rt.memos[0].id;
        // 保留项必须是原本挂了运行态的那条（无状态的三条里挑一条会丢掉用户已做的延后/置顶）
        expect(["late", "pinned"]).toContain(survivor);
        // 运行态迁到保留项：延后日与计划日都还在，且都指向保留 id
        expect(rt.snoozed[`adhoc::${survivor}`]).toBe("2026-11-21");
        expect(rt.planDates[`adhoc::${survivor}`]).toBe("2026-11-12");
        if (survivor !== "late") expect(rt.snoozed["adhoc::late"]).toBeUndefined();
        expect(rt.planDates["adhoc::old"]).toBeUndefined();
        expect(rt.pinnedMemoIds).toContain(survivor);
        expect(rt.pinnedMemoIds).toHaveLength(1);
    });

    it("已办结条目作为历史保留，不与未办结合并", async () => {
        const rt = defaultRuntime();
        rt.memos = [
            memo("done", "买菜", "2026-11-18", { doneAt: "2026-11-18T10:00:00.000Z" }),
            memo("open", "买菜", "2026-11-18"),
        ];
        const res = await collapseMemoDuplicatesOnLoad(dedupePlugin(), rt);
        expect(res.removed).toBe(0);
        expect(rt.memos.map((m) => m.id).sort()).toEqual(["done", "open"]);
    });

    it("收敛幂等：再跑一次不再变化", async () => {
        const rt = defaultRuntime();
        const plugin = dedupePlugin();
        rt.memos = [memo("a", "清洗咖啡机", "2026-11-20"), memo("b", "清洗咖啡机", "2026-11-20")];
        await collapseMemoDuplicatesOnLoad(plugin, rt);
        const snapshot = JSON.stringify(rt.memos);
        expect((await collapseMemoDuplicatesOnLoad(plugin, rt)).removed).toBe(0);
        expect(JSON.stringify(rt.memos)).toBe(snapshot);
    });
});

describe("合并侧：呈现列表兜底去重", () => {
    it("同键只留首条，异日期/异类型各留一条", () => {
        const list = [
            reminderOf({ id: "1", title: "护照", dueDate: "2026-11-18" }),
            reminderOf({ id: "2", title: "护照", dueDate: "2026-11-18" }),
            reminderOf({ id: "3", title: "护照", dueDate: "2026-11-18", ruleKey: "endorsement" }),
            reminderOf({ id: "4", title: "护照", dueDate: "2026-11-23" }),
        ];
        expect(dedupeRemindersForDisplay(list).map((r) => r.id)).toEqual(["1", "3", "4"]);
    });

    it("applyRuntime 后 5 条同键备忘只剩 1 条卡片，且不影响异日期项", () => {
        const rt = defaultRuntime();
        rt.memos = [
            memo("a", "测试自动化流转待办项", "2026-11-18"),
            memo("b", "测试自动化流转待办项", "2026-11-18"),
            memo("c", "测试自动化流转待办项", "2026-11-18"),
            memo("d", "测试自动化流转待办项", "2026-11-18"),
            memo("e", "测试自动化流转待办项", "2026-11-18"),
            memo("f", "测试自动化流转待办项", "2026-11-23"),
        ];
        const visible = applyRuntime([], rt, new Date(2026, 10, 12));
        expect(visible).toHaveLength(2);
        expect(visible.map((r) => r.dueDate).sort()).toEqual(["2026-11-18", "2026-11-23"]);
    });

    it("台账同名同日不同规则不合并；同名同日同规则（重复行）只留一条", () => {
        const rt = defaultRuntime();
        const derived = [
            reminderOf({ id: "rowA::certs.expiry", rowId: "rowA" }),
            reminderOf({ id: "rowB::certs.expiry", rowId: "rowB" }),
            reminderOf({ id: "rowA::certs.endorsement", rowId: "rowA", ruleKey: "endorsement" }),
        ];
        const visible = applyRuntime(derived, rt, new Date(2026, 10, 16));
        expect(visible.map((r) => r.id)).toEqual(["rowA::certs.expiry", "rowA::certs.endorsement"]);
    });

    it("完成一条只影响一条：收敛后完成 11-18 那条，11-23 同名事项不受影响", async () => {
        const rt = defaultRuntime();
        rt.memos = [
            memo("a", "测试自动化流转待办项", "2026-11-18"),
            memo("b", "测试自动化流转待办项", "2026-11-18"),
            memo("f", "测试自动化流转待办项", "2026-11-23"),
        ];
        // 生产顺序：加载侧先收敛，再由 UI 完成其中一条
        await collapseMemoDuplicatesOnLoad(dedupePlugin(), rt);
        expect(rt.memos).toHaveLength(2);
        const before = applyRuntime([], rt, new Date(2026, 10, 12));
        expect(before).toHaveLength(2);
        const target = before.find((r) => r.dueDate === "2026-11-18")!;
        const doneId = target.id.slice("adhoc::".length);
        rt.memos = rt.memos.map((m) => (m.id === doneId ? { ...m, doneAt: "2026-11-12T09:00:00.000Z" } : m));
        const after = applyRuntime([], rt, new Date(2026, 10, 12));
        expect(after).toHaveLength(1);
        expect(after[0].dueDate).toBe("2026-11-23");
        // 只完成了一条：另一条 11-23 的记录仍是未办结状态，没有被联动完成
        expect(rt.memos.filter((m) => !m.doneAt)).toHaveLength(1);
    });
});

describe("既有行为不回退", () => {
    it("静音/已办隐藏仍先生效（去重不越过运行态）", () => {
        const rt = defaultRuntime();
        rt.memos = [memo("a", "买牛奶", "2026-11-18"), memo("b", "买牛奶", "2026-11-18")];
        rt.muted["adhoc::a"] = true;
        rt.muted["adhoc::b"] = true;
        expect(applyRuntime([], rt, new Date(2026, 10, 12))).toHaveLength(0);
    });

    it("延后未到日隐藏、到日按延后日分级（既有语义不被去重改写）", () => {
        const rt = defaultRuntime();
        rt.memos = [memo("a", "买牛奶", "2026-11-18")];
        rt.snoozed["adhoc::a"] = "2026-11-20";
        expect(applyRuntime([], rt, new Date(2026, 10, 12))).toHaveLength(0);
        const visible = applyRuntime([], rt, new Date(2026, 10, 21));
        expect(visible).toHaveLength(1);
        expect(visible[0].dueDate).toBe("2026-11-20");
    });

    it("applyRuntime 不修改运行态（纯派生）", () => {
        const rt = defaultRuntime();
        rt.memos = [memo("a", "买牛奶", "2026-11-18"), memo("b", "买牛奶", "2026-11-18")];
        const before = JSON.stringify(rt);
        applyRuntime([], rt, new Date(2026, 10, 12));
        expect(JSON.stringify(rt)).toBe(before);
    });

    it("addMemoWithMeta：同标题同日期的第二次添加不再落库", async () => {
        const { addMemoWithMeta } = await import("@/core/hub/actions");
        const plugin: any = {
            runtime: defaultRuntime(),
            loadData: vi.fn(async () => null),
            saveData: vi.fn(async () => undefined),
            i18n: {},
        };
        const first = await addMemoWithMeta(plugin, "测试自动化流转待办项", "2026-11-18");
        expect(first.inserted).toBe(true);
        expect(plugin.runtime.memos).toHaveLength(1);
        // 2s 内的重复点击由短时幂等拦截（同一批操作不重复落库、也不重复提示）
        const rapid = await addMemoWithMeta(plugin, "测试自动化流转待办项", "2026-11-18");
        expect(rapid.inserted).toBe(false);
        expect(plugin.runtime.memos).toHaveLength(1);
        // 超过短时窗口（跨会话/跨插件重复同步的真实形态）由持久去重拦截
        await new Promise((r) => setTimeout(r, 2100));
        const second = await addMemoWithMeta(plugin, "测试自动化流转待办项", "2026-11-18");
        expect(second.inserted).toBe(false);
        expect(second.duplicateOf).toBe(first.memoId);
        expect(plugin.runtime.memos).toHaveLength(1);
        // 不同日期仍可新增（保留不同日期）
        const third = await addMemoWithMeta(plugin, "测试自动化流转待办项", "2026-11-23");
        expect(third.inserted).toBe(true);
        expect(plugin.runtime.memos).toHaveLength(2);
    });
});
