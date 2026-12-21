/**
 * H1b：IdRemapTable 纯函数与 S2 快照单测（含负向：冲突合并/保护新数据/备份损坏）。
 */
import { describe, it, expect } from "vitest";
import type { HomeSettings } from "@/types";
import type { HubRuntime } from "@/core/hub/runtime-types";
import type { RowLogs } from "@/core/rowlog";
import {
    remapRowLogs,
    remapRuntime,
    remapSettingsPointers,
    restoreRowLogsFromChanges,
    restoreRuntimeFromChanges,
    restoreSettingsPointers,
    type IdRemapEntry,
} from "@/core/member-migration/remap";
import { buildMemberMigrationPlan, filterMemberMigrationPlan } from "@/core/member-migration/plan";
import { createMigrationSnapshot, loadAndVerifyMigrationSnapshot } from "@/core/member-migration/snapshot";

const REMAP: IdRemapEntry[] = [{
    oldId: "old-1",
    newId: "new-1",
    oldAvId: "av-old",
    newAvId: "av-new",
    memberName: "孙堃",
    reason: "moved_row",
}];

function runtime(): HubRuntime {
    return {
        schemaVersion: 1,
        snoozed: { "old-1::certs.expiry": "2026-12-20" },
        snoozeCounts: { "old-1::certs.expiry": 1 },
        planDates: {},
        muted: {},
        handledYear: {},
        handledUntil: {},
        handled: {},
        notifiedPriorityKeys: { "old-1::certs.expiry": "2026-12-01|soon|active" },
        renewHistory: { "old-1": [{ from: "a", to: "b", at: "x" }] },
        memos: [],
        pinnedReminderIds: ["old-1::certs.expiry", "adhoc::memo"],
        filterMemberId: "old-1",
        hubMemberId: "old-1",
        nonExpenseRowIds: ["old-1", "keep"],
    };
}

describe("IdRemapTable · hub-runtime", () => {
    it("正：提醒键/置顶/筛选/续期历史/不计消费全部改写；幂等", () => {
        const first = remapRuntime(runtime(), REMAP);
        expect(first.runtime.snoozed["new-1::certs.expiry"]).toBe("2026-12-20");
        expect(first.runtime.snoozed["old-1::certs.expiry"]).toBeUndefined();
        expect(first.runtime.notifiedPriorityKeys?.["new-1::certs.expiry"]).toBe("2026-12-01|soon|active");
        expect(first.runtime.notifiedPriorityKeys?.["old-1::certs.expiry"]).toBeUndefined();
        expect(first.runtime.pinnedReminderIds).toEqual(["new-1::certs.expiry", "adhoc::memo"]);
        expect(first.runtime.filterMemberId).toBe("new-1");
        expect(first.runtime.hubMemberId).toBe("new-1");
        expect(first.runtime.nonExpenseRowIds).toEqual(["new-1", "keep"]);
        expect(first.runtime.renewHistory["new-1"]).toHaveLength(1);
        const second = remapRuntime(first.runtime, REMAP);
        expect(second.keyChanges).toHaveLength(0);
        expect(second.runtime).toEqual(first.runtime);
    });

    it("负：新键已有不同值时保留新值、迁走旧键并计数冲突", () => {
        const rt = runtime();
        rt.snoozed["new-1::certs.expiry"] = "2026-12-31";
        const result = remapRuntime(rt, REMAP);
        expect(result.runtime.snoozed["new-1::certs.expiry"]).toBe("2026-12-31");
        expect(result.runtime.snoozed["old-1::certs.expiry"]).toBeUndefined();
        expect(result.mergedConflicts).toBe(1);
    });

    it("负：回滚时新键已被用户改动 → 保护新值、不恢复旧键", () => {
        const applied = remapRuntime(runtime(), REMAP);
        const changed = { ...applied.runtime, snoozed: { ...applied.runtime.snoozed, "new-1::certs.expiry": "2027-01-01" } };
        const restored = restoreRuntimeFromChanges(changed, applied.keyChanges);
        expect(restored.runtime.snoozed["new-1::certs.expiry"]).toBe("2027-01-01");
        expect(restored.runtime.snoozed["old-1::certs.expiry"]).toBeUndefined();
        expect(restored.protectedCount).toBeGreaterThan(0);
    });
});

describe("IdRemapTable · rowlogs", () => {
    const logs: RowLogs = {
        "av-old|old-1": { vitals: [{ date: "2026-01-01", type: "bp", val1: 120, at: "x" }] },
        "av-new|new-1": { vitals: [{ date: "2026-02-01", type: "bp", val1: 118, at: "y" }] },
    };

    it("正：旧键并入新键（指纹去重），回滚并回旧键且保留迁移后新增条目", () => {
        const applied = remapRowLogs(logs, REMAP);
        expect(applied.logs["av-old|old-1"]).toBeUndefined();
        expect(applied.logs["av-new|new-1"].vitals).toHaveLength(2);
        const withNew = {
            ...applied.logs,
            "av-new|new-1": {
                vitals: [
                    ...(applied.logs["av-new|new-1"].vitals ?? []),
                    { date: "2026-03-01", type: "bp", val1: 115, at: "new" },
                ],
            },
        };
        const restored = restoreRowLogsFromChanges(withNew, applied.changes);
        expect(restored.logs["av-old|old-1"].vitals).toHaveLength(3);
        expect(restored.logs["av-new|new-1"]).toBeUndefined();
    });

    it("负：旧键不存在时安静跳过（幂等）", () => {
        const result = remapRowLogs({ "av-new|new-1": { vitals: [] } }, REMAP);
        expect(result.changes).toHaveLength(0);
    });
});

describe("IdRemapTable · settings", () => {
    function settings(): HomeSettings {
        return {
            enabledModules: [],
            members: [
                { id: "m1", name: "孙堃", role: "self", avItemId: "old-1", previousAvItemIds: ["ancient"], createdAt: "x" },
                { id: "m2", name: "白晓华", role: "spouse", createdAt: "x" },
            ],
            leadOverrides: {},
            notifyHour: 8,
            silentFrom: 22,
            silentTo: 8,
            dbRefs: { members: { avId: "av-old", avBlockId: "b-old" } },
        };
    }

    it("正：改指针并保留旧 ID；回滚只在当前值未被新编辑时恢复", () => {
        const applied = remapSettingsPointers(settings(), REMAP, { avId: "av-new", avBlockId: "b-new" });
        expect(applied.settings.members[0].avItemId).toBe("new-1");
        expect(applied.settings.members[0].previousAvItemIds).toEqual(["ancient", "old-1"]);
        expect(applied.settings.dbRefs.members?.avId).toBe("av-new");
        const restored = restoreSettingsPointers(applied.settings, applied.changes);
        expect(restored.settings.members[0].avItemId).toBe("old-1");
        expect(restored.settings.dbRefs.members?.avId).toBe("av-old");
    });

    it("负：迁移后用户手动改过 avItemId → 回滚保护新值", () => {
        const applied = remapSettingsPointers(settings(), REMAP, { avId: "av-new", avBlockId: "b-new" });
        applied.settings.members[0].avItemId = "user-chosen";
        const restored = restoreSettingsPointers(applied.settings, applied.changes);
        expect(restored.settings.members[0].avItemId).toBe("user-chosen");
        expect(restored.protectedCount).toBeGreaterThan(0);
    });

    it("正：成员被删除/重排后仍按 member.id 稳定回滚，不写错人", () => {
        const applied = remapSettingsPointers(settings(), REMAP, { avId: "av-new", avBlockId: "b-new" });
        // 迁移后用户重排并删除前一位成员
        applied.settings.members = [applied.settings.members[1]];
        const restored = restoreSettingsPointers(applied.settings, applied.changes);
        // 只剩 m2（未被本次映射），不应凭空恢复 m1 的旧 ID 到 m2
        expect(restored.settings.members).toHaveLength(1);
        expect(restored.settings.members[0].id).toBe("m2");
        expect(restored.settings.members[0].avItemId).toBeUndefined();
        expect(restored.protectedCount).toBeGreaterThanOrEqual(0);

        // 重排（m2 在前、m1 在后）后仍能按 id 找回 m1 并正确恢复
        const applied2 = remapSettingsPointers(settings(), REMAP, { avId: "av-new", avBlockId: "b-new" });
        applied2.settings.members = [applied2.settings.members[1], applied2.settings.members[0]];
        const restored2 = restoreSettingsPointers(applied2.settings, applied2.changes);
        expect(restored2.settings.members.find((member) => member.id === "m1")!.avItemId).toBe("old-1");
        expect(restored2.settings.members.find((member) => member.id === "m2")!.avItemId).toBeUndefined();
    });
});

describe("S1 计划", () => {
    it("正：同名合并/复制/阻断，重复列与勾选过滤", () => {
        const plan = buildMemberMigrationPlan({
            target: { avId: "av-new", rows: [{ itemID: "t1", name: "孙堃" }, { itemID: "t2", name: "重复" }, { itemID: "t3", name: "重复" }] },
            orphans: [{ avId: "av-old", rows: [
                { itemID: "o1", name: "孙堃" },
                { itemID: "o2", name: "新成员" },
                { itemID: "o3", name: "重复" },
            ] }],
            members: [{ name: "孙堃", avItemId: "t1" }],
            relationSites: [{ moduleId: "certs", avId: "av-certs", rowItemID: "r1", keyID: "k", blockIDs: ["o1", "o2"] }],
            duplicateColumns: [{ moduleId: "health", avId: "av-health", primaryKeyId: "p", duplicateKeyId: "d", duplicateName: "成员", rowsWithData: 2 }],
        });
        expect(plan.preview.map((item) => item.action)).toEqual(["merge", "copy", "blocked"]);
        expect(plan.remaps).toHaveLength(1);
        expect(plan.relationSites).toHaveLength(1);
        expect(plan.duplicateColumns[0].rowsWithData).toBe(2);
        expect(plan.blockers.length).toBe(1);

        const filtered = filterMemberMigrationPlan(plan, { orphanIds: ["o2"], duplicateColumnKeys: [] });
        expect(filtered.selectedOrphanIds).toEqual(["o2"]);
        expect(filtered.duplicateColumns).toHaveLength(0);
        expect(filtered.relationSites).toHaveLength(1);
    });

    it("负：空目标成员表给出阻断而不是“可执行”", () => {
        const plan = buildMemberMigrationPlan({ target: { avId: "", rows: [] }, orphans: [], members: [] });
        expect(plan.executable).toBe(false);
        expect(plan.blockers[0]).toContain("成员台账");
    });
});

describe("S2 快照", () => {
    function io() {
        const files = new Map<string, string>([
            ["/data/storage/petal/siyuan-home/settings.json", "{\"a\":1}"],
            ["/data/storage/petal/siyuan-home/events/dev-1.json", "[]"],
            ["/data/storage/av/av-1.json", "{\"id\":\"av-1\"}"],
        ]);
        return {
            files,
            listDir: async (dir: string) => {
                const prefix = dir.replace(/\/+$/, "") + "/";
                const entries = new Map<string, { name: string; isDir?: boolean }>();
                for (const path of files.keys()) {
                    if (!path.startsWith(prefix)) continue;
                    const [head, ...rest] = path.slice(prefix.length).split("/");
                    if (!head) continue;
                    entries.set(head, { name: head, isDir: rest.length > 0 });
                }
                return [...entries.values()];
            },
            readFile: async (path: string) => {
                const value = files.get(path);
                if (value === undefined) throw new Error("not found");
                return value;
            },
            writeFile: async (path: string, content: string) => { files.set(path, content); },
        };
    }

    it("正：备份全量数据 + AV 原件，SHA-256 回读通过", async () => {
        const fake = io();
        const { snapshot, backupPath } = await createMigrationSnapshot({
            migrationId: "mm-1",
            avIds: ["av-1"],
            storageRoot: "/data/storage/petal/siyuan-home",
            io: fake,
        });
        expect(snapshot.files.map((file) => file.path)).toContain("/data/storage/petal/siyuan-home/events/dev-1.json");
        expect(snapshot.avFiles).toHaveLength(1);
        const loaded = await loadAndVerifyMigrationSnapshot(fake, backupPath, "mm-1");
        expect(loaded.manifestSha256).toBe(snapshot.manifestSha256);
    });

    it("负：AV 原件缺失时 Fail-Closed，不写备份", async () => {
        const fake = io();
        await expect(createMigrationSnapshot({
            migrationId: "mm-2",
            avIds: ["missing-av"],
            storageRoot: "/data/storage/petal/siyuan-home",
            io: fake,
        })).rejects.toThrow(/MIGRATION-SNAPSHOT-FAILED/);
        expect(fake.files.has("/data/storage/petal/siyuan-home-migrations/mm-2.json")).toBe(false);
    });
});
