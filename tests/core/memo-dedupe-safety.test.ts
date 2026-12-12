/**
 * topic#101 备忘合并回滚安全网回归：
 *
 * 加载侧会合并「同标题 + 同日期 + 同周期」的历史重复备忘——这是**不可逆删除**。
 * 本组测试锁死四条底线：
 * 1) 删除前必须先写 `memo-dedupe-backup.json` 一次性快照（被删记录 + 保留项 + 迁移的运行态）；
 * 2) 快照写失败 / 写后回读校验失败 → 一条都不删（宁可不合并）；
 * 3) 「恢复上次备忘合并」把被删记录写回：数量复原、运行态写回、幂等、成功后清空快照；
 * 4) 去重语义不变：非重复备忘（异日期 / 异标题 / 已办结）不受影响，恢复后的记录不再被自动合并。
 */
import { describe, expect, it } from "vitest";
import type { AdhocMemo } from "@/core/hub/runtime-types";
import { defaultRuntime, loadRuntime, collapseMemoDuplicatesOnLoad, RUNTIME_NAME } from "@/core/hub/runtime-store";
import { planMemoDedupeCollapse } from "@/core/hub/dedupe";
import { applyRuntime } from "@/core/hub/runtime";
import { restoreMemoDedupeBackup } from "@/core/hub/actions";
import {
    MEMO_DEDUPE_BACKUP_NAME,
    MEMO_DEDUPE_BACKUP_VERSION,
    classifyMemoDedupeRestoreError,
    readMemoDedupeBackup,
    writeMemoDedupeBackup,
} from "@/core/hub/memo-dedupe-backup";

type Store = Record<string, any>;

const memo = (id: string, title: string, dueDate: string, extra: Partial<AdhocMemo> = {}): AdhocMemo => ({
    id,
    title,
    dueDate,
    createdAt: "2026-11-10T00:00:00.000Z",
    ...extra,
});

function makePlugin(seed: Store = {}): { plugin: any; store: Store } {
    const store: Store = { ...seed };
    const plugin: any = {
        runtime: undefined,
        settings: {},
        i18n: {},
        loadData: async (name: string) => (store[name] === undefined ? null : store[name]),
        saveData: async (name: string, data: any) => { store[name] = data; },
    };
    return { plugin, store };
}

describe("合并前写快照（不可逆删除的安全网）", () => {
    it("加载侧合并时把被删记录、保留项与迁移的运行态写进快照", async () => {
        const disk = defaultRuntime();
        disk.memos = [
            memo("a", "测试自动化流转待办项", "2026-11-18", { createdAt: "2026-11-10T00:00:00.000Z" }),
            memo("b", "测试自动化流转待办项", "2026-11-18", { createdAt: "2026-11-11T00:00:00.000Z" }),
            memo("c", "测试自动化流转待办项", "2026-11-18", { createdAt: "2026-11-12T00:00:00.000Z" }),
            memo("f", "测试自动化流转待办项", "2026-11-23", { createdAt: "2026-11-13T00:00:00.000Z" }),
        ];
        // b 挂了延后 + 计划日 → 它是保留项；a/c 被删并把运行态并过去
        disk.snoozed["adhoc::b"] = "2026-11-21";
        disk.planDates["adhoc::b"] = "2026-11-12";
        const { plugin, store } = makePlugin({ [RUNTIME_NAME]: disk });

        const rt = await loadRuntime(plugin);

        expect(rt.memos.map((m) => m.id).sort()).toEqual(["b", "f"]);
        const backup = store[MEMO_DEDUPE_BACKUP_NAME];
        expect(backup).toBeTruthy();
        expect(backup.version).toBe(MEMO_DEDUPE_BACKUP_VERSION);
        expect(typeof backup.createdAt).toBe("string");
        expect(backup.entries).toHaveLength(2);
        expect(backup.entries.map((e: any) => e.deleted.id).sort()).toEqual(["a", "c"]);
        for (const entry of backup.entries as any[]) {
            expect(entry.survivorId).toBe("b");
            // 被删记录是原文，不是只剩 id
            expect(entry.deleted.title).toBe("测试自动化流转待办项");
            expect(entry.deleted.dueDate).toBe("2026-11-18");
            expect(entry.deleted.createdAt).toMatch(/^2026-11-1/);
            expect(typeof entry.dedupeKey).toBe("string");
            expect(entry.migrated).toBeTruthy();
        }
        // 合并语义没变：运行态迁到保留项
        expect(rt.snoozed["adhoc::b"]).toBe("2026-11-21");
        expect(rt.planDates["adhoc::b"]).toBe("2026-11-12");
    });

    it("快照写入失败 → 一条备忘都不删（宁可不合并）", async () => {
        const { plugin, store } = makePlugin();
        plugin.saveData = async (name: string, data: any) => {
            if (name === MEMO_DEDUPE_BACKUP_NAME) throw new Error("disk full");
            store[name] = data;
        };
        const rt = defaultRuntime();
        rt.memos = [memo("a", "买菜", "2026-11-18"), memo("b", "买菜", "2026-11-18")];
        const before = JSON.stringify(rt.memos);

        const res = await collapseMemoDuplicatesOnLoad(plugin, rt);

        expect(res.backup).toBe("failed");
        expect(res.removed).toBe(0);
        expect(JSON.stringify(rt.memos)).toBe(before);
        expect(store[MEMO_DEDUPE_BACKUP_NAME]).toBeUndefined();
    });

    it("快照写后回读校验失败 → 一条备忘都不删", async () => {
        const { plugin } = makePlugin();
        // 宿主"写成功"但落盘内容被截断：entries 丢了 → 快照不可用，必须放弃合并
        plugin.saveData = async (name: string, data: any) => {
            if (name === MEMO_DEDUPE_BACKUP_NAME) return;
        };
        const rt = defaultRuntime();
        rt.memos = [memo("a", "买菜", "2026-11-18"), memo("b", "买菜", "2026-11-18")];
        const before = JSON.stringify(rt.memos);

        const res = await collapseMemoDuplicatesOnLoad(plugin, rt);

        expect(res.backup).toBe("failed");
        expect(res.removed).toBe(0);
        expect(JSON.stringify(rt.memos)).toBe(before);
    });

    it("计算计划是纯读：plan 不改运行态", () => {
        const rt = defaultRuntime();
        rt.memos = [memo("a", "买菜", "2026-11-18"), memo("b", "买菜", "2026-11-18")];
        rt.snoozed["adhoc::b"] = "2026-11-21";
        const before = JSON.stringify(rt);
        const plan = planMemoDedupeCollapse(rt);
        expect(plan.entries).toHaveLength(1);
        expect(plan.entries[0].deleted.id).toBe("a");
        expect(plan.entries[0].survivorId).toBe("b");
        expect(JSON.stringify(rt)).toBe(before);
    });
});

describe("恢复上次备忘合并", () => {
    it("写回被删记录：数量复原、运行态写回、幂等、成功后清空快照", async () => {
        const disk = defaultRuntime();
        disk.memos = [memo("a", "买菜", "2026-11-18")];
        const { plugin, store } = makePlugin({ [RUNTIME_NAME]: disk });
        plugin.runtime = disk;

        await writeMemoDedupeBackup(plugin, [{
            deleted: memo("b", "买菜", "2026-11-18", { createdAt: "2026-11-09T00:00:00.000Z" }),
            survivorId: "a",
            dedupeKey: "k",
            migrated: { snoozed: "2026-11-21", planDates: "2026-11-12", snoozeCount: 2, pinnedMemo: true },
        }]);
        const backupBeforeRestore = JSON.parse(JSON.stringify(store[MEMO_DEDUPE_BACKUP_NAME]));

        const res = await restoreMemoDedupeBackup(plugin);

        expect(res.total).toBe(1);
        expect(res.restored).toBe(1);
        expect(res.skipped).toBe(0);
        expect(res.cleared).toBe(true);
        const rt = plugin.runtime;
        expect(rt.memos.map((m: AdhocMemo) => m.id).sort()).toEqual(["a", "b"]);
        expect(rt.memos.find((m: AdhocMemo) => m.id === "b")?.title).toBe("买菜");
        // 当时的延后/计划日/推迟次数/置顶都回来了
        expect(rt.snoozed["adhoc::b"]).toBe("2026-11-21");
        expect(rt.planDates["adhoc::b"]).toBe("2026-11-12");
        expect(rt.snoozeCounts?.["adhoc::b"]).toBe(2);
        expect(rt.pinnedMemoIds).toContain("b");
        // 恢复过的记录进豁免表：加载侧不会再把它合并掉
        expect(rt.memoDedupeExemptIds).toContain("b");
        // 快照已清空
        expect(store[MEMO_DEDUPE_BACKUP_NAME]).toBeNull();
        expect(await readMemoDedupeBackup(plugin)).toBeUndefined();

        // 幂等：同一份快照再恢复一次，不重复插入
        store[MEMO_DEDUPE_BACKUP_NAME] = backupBeforeRestore;
        const again = await restoreMemoDedupeBackup(plugin);
        expect(again.restored).toBe(0);
        expect(again.skipped).toBe(1);
        expect(plugin.runtime.memos).toHaveLength(2);
    });

    it("没有快照时明确报错，不乱写运行态", async () => {
        const { plugin } = makePlugin();
        plugin.runtime = defaultRuntime();
        await expect(restoreMemoDedupeBackup(plugin)).rejects.toThrow(/没有可恢复/);
    });

    it("区分「无文件」与「JSON 损坏」：坏 JSON 抛 [MEMO-DEDUPE-BACKUP-CORRUPT] 而非当作无备份", async () => {
        const { plugin } = makePlugin({ [MEMO_DEDUPE_BACKUP_NAME]: "{ broken json" });
        await expect(readMemoDedupeBackup(plugin)).rejects.toThrow("[MEMO-DEDUPE-BACKUP-CORRUPT]");
        expect(classifyMemoDedupeRestoreError(new Error("[MEMO-DEDUPE-BACKUP-CORRUPT] 快照不是合法 JSON"))).toBe("corrupt");
        expect(classifyMemoDedupeRestoreError(new Error("[MEMO-DEDUPE-RESTORE] 没有可恢复的备忘合并快照"))).toBe("empty");
        expect(classifyMemoDedupeRestoreError(new Error("disk io error"))).toBe("failed");

        // 无文件 / 空槽位仍返回 undefined，不误报损坏
        const empty = makePlugin({ [MEMO_DEDUPE_BACKUP_NAME]: null });
        await expect(readMemoDedupeBackup(empty.plugin)).resolves.toBeUndefined();
        const literalNull = makePlugin({ [MEMO_DEDUPE_BACKUP_NAME]: "null" });
        await expect(readMemoDedupeBackup(literalNull.plugin)).resolves.toBeUndefined();
    });

    it("访客只读模式拒绝恢复", async () => {
        const { plugin } = makePlugin();
        plugin.runtime = { ...defaultRuntime(), guestModeActive: true };
        await expect(restoreMemoDedupeBackup(plugin)).rejects.toThrow(/访客只读/);
    });

    it("「合并 → 恢复 → 重新加载」后数量复原，且不会被再次合并", async () => {
        const disk = defaultRuntime();
        disk.memos = [
            memo("a", "测试自动化流转待办项", "2026-11-18", { createdAt: "2026-11-10T00:00:00.000Z" }),
            memo("b", "测试自动化流转待办项", "2026-11-18", { createdAt: "2026-11-11T00:00:00.000Z" }),
            memo("c", "测试自动化流转待办项", "2026-11-18", { createdAt: "2026-11-12T00:00:00.000Z" }),
        ];
        const { plugin, store } = makePlugin({ [RUNTIME_NAME]: disk });

        const collapsed = await loadRuntime(plugin);
        plugin.runtime = collapsed;
        expect(collapsed.memos).toHaveLength(1);
        expect(store[MEMO_DEDUPE_BACKUP_NAME].entries).toHaveLength(2);

        const restored = await restoreMemoDedupeBackup(plugin);
        expect(restored.restored).toBe(2);
        expect(plugin.runtime.memos).toHaveLength(3);

        // 再加载一次：豁免生效，不再合并、也不再覆盖出新快照
        const reloaded = await loadRuntime(plugin);
        expect(reloaded.memos).toHaveLength(3);
        expect(reloaded.memoDedupeExemptIds?.sort()).toEqual(["b", "c"]);
        expect(store[MEMO_DEDUPE_BACKUP_NAME]).toBeNull();
        // 呈现侧也不再折叠：三条记录都看得见（同键但用户已显式恢复）
        expect(applyRuntime([], reloaded, new Date(2026, 10, 12))).toHaveLength(3);
    });
});

describe("去重语义不变：非重复备忘不受影响", () => {
    it("异日期 / 异标题 / 已办结 / 无重复时都不动", async () => {
        const { plugin } = makePlugin();
        const rt = defaultRuntime();
        rt.memos = [
            memo("a", "买菜", "2026-11-18"),
            memo("b", "买菜", "2026-11-18"),
            memo("c", "买菜", "2026-11-23"), // 异日期
            memo("d", "买牛奶", "2026-11-18"), // 异标题
            memo("e", "买菜", "2026-11-18", { doneAt: "2026-11-18T09:00:00.000Z" }), // 已办结是历史
        ];

        const res = await collapseMemoDuplicatesOnLoad(plugin, rt);

        expect(res.removed).toBe(1);
        expect(rt.memos.map((m) => m.id).sort()).toEqual(["a", "c", "d", "e"]);

        // 完全没有重复时不写快照、不删任何东西
        const clean = defaultRuntime();
        clean.memos = [memo("x", "交水费", "2026-11-20"), memo("y", "交电费", "2026-11-20")];
        const { plugin: plugin2, store: store2 } = makePlugin();
        const res2 = await collapseMemoDuplicatesOnLoad(plugin2, clean);
        expect(res2).toMatchObject({ removed: 0, backup: "none" });
        expect(clean.memos).toHaveLength(2);
        expect(store2[MEMO_DEDUPE_BACKUP_NAME]).toBeUndefined();
    });

    it("周期备忘与一次性备忘不同键，各自保留", async () => {
        const { plugin } = makePlugin();
        const rt = defaultRuntime();
        rt.memos = [
            memo("a", "喂鱼", "2026-11-18"),
            memo("b", "喂鱼", "2026-11-18", { cycle: "week" }),
        ];
        const res = await collapseMemoDuplicatesOnLoad(plugin, rt);
        expect(res.removed).toBe(0);
        expect(rt.memos).toHaveLength(2);
    });
});
