/**
 * 走查修复回归（2026-12-10）：
 * - P0 台账列映射漂移按真实 AV 列名回填，并在扫描前持久化；
 * - P1 冷启动快速记录/检索/急救卡入口不丢事件；
 * - P1 访客模式不导出成员 VCF、不打开原始成员文档；
 * - P1 旧日记清理先校验文档存在，避免 block not found。
 */
import { describe, it, expect, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { reconcileLiveColumns } from "@/core/provision-common";
import { exportMemberVcf } from "@/core/member-dialogs";
import { resolveCheckinBinding } from "@/core/hub/reminders-controller";
import { resolveQuickCheckinBinding } from "@/core/quick-event-saver";

const readSrc = (rel: string) => fs.readFileSync(path.resolve(import.meta.dirname, "../../src", rel), "utf8");

describe("P0 列 ID 漂移按名回填", () => {
    it("同名列存在 → 回填真实列 ID，不报缺失", () => {
        const result = reconcileLiveColumns({
            moduleId: "shopping",
            schema: {
                columns: [
                    { key: "name", type: "text" },
                    { key: "amount", type: "number" },
                ],
            } as any,
            existing: { name: "stale-name", amount: "stale-amount" },
            knownColumns: [
                { id: "live-name", name: "名称", type: "block" },
                { id: "live-amount", name: "金额", type: "number" },
            ],
            resolveName: (key) => (key === "name" ? "名称" : "金额"),
            reconcileGhostColumns: true,
        });
        expect(result.columns.name).toBe("live-name");
        expect(result.columns.amount).toBe("live-amount");
        expect(result.missingColumns).toEqual([]);
    });

    it("启动扫描前先执行 ensureColumnMappings；provision 也开启 ghost 回填", () => {
        const src = readSrc("core/hub/scanner-orchestrator.ts");
        expect(src).toMatch(/async ensureColumnMappings\(\)/);
        expect(src).toMatch(/await this\.ensureColumnMappings\(\)/);
        expect(src).toMatch(/reconcileGhostColumns: true/);
    });

    it("历史接管也传入 reconcileGhostColumns", () => {
        const src = readSrc("core/provision-adoption.ts");
        expect(src).toMatch(/ensureColumns\([\s\S]{0,160}reconcileGhostColumns: true/);
    });
});

describe("P1 冷启动覆盖层入口", () => {
    it("TabPanel 注册 overlayRequestHandler 并消费 pendingOverlay", () => {
        const src = readSrc("panels/tab-panel.svelte");
        expect(src).toMatch(/overlayRequestHandler = overlayHandler/);
        expect(src).toMatch(/pendingOverlay/);
    });

    it("顶栏菜单/命令面板使用 requestOverlay", () => {
        const src = readSrc("core/plugin-entrypoints.ts");
        expect(src).toMatch(/function requestCapture/);
        expect(src).toMatch(/function requestSpotlight/);
        expect(src).toMatch(/function requestEmergency/);
        expect(src).toMatch(/requestCapture\(/);
    });
});

describe("P1 管家→打卡绑定", () => {
    const bindings = [
        { itemId: "checkin-a", itemName: "A 的习惯", memberId: "m-a", metric: "count" as const },
        { itemId: "checkin-b", itemName: "B 的习惯", memberId: "m-b", metric: "count" as const },
    ];

    it("未绑定成员不再回退 home_*，直接跳过", () => {
        expect(resolveCheckinBinding(bindings, "m-c")).toBeUndefined();
        expect(resolveCheckinBinding(bindings, undefined)).toBeUndefined();
    });

    it("绑定成员按自己的 item 记录，不串到其他成员", () => {
        expect(resolveCheckinBinding(bindings, "m-a")?.itemId).toBe("checkin-a");
        expect(resolveCheckinBinding(bindings, "m-b")?.itemId).toBe("checkin-b");
    });

    it("旧的无 memberId 全局绑定不再命中任何人", () => {
        expect(resolveCheckinBinding([{ itemId: "legacy", itemName: "旧", metric: "count" } as any], "m-a")).toBeUndefined();
    });

    it("complete 不再生成 home_${modId} 默认 item", () => {
        const src = readSrc("core/hub/reminders-controller.ts");
        expect(src).not.toMatch(/`home_\$\{modId\}`/);
        expect(src).toMatch(/resolveCheckinBinding\(/);
    });
});

describe("P1 快捷体征/家务→打卡绑定", () => {
    const bindings = [
        { itemId: "habit-weight", itemName: "称重", memberId: "m-a", metric: "weight" },
        { itemId: "habit-glucose", itemName: "血糖", memberId: "m-a", metric: "glucose" },
        { itemId: "habit-chore", itemName: "家务", memberId: "m-b", metric: "count" },
    ];

    it("按成员精确匹配，体征优先命中同指标", () => {
        expect(resolveQuickCheckinBinding(bindings, "m-a", "weight")?.itemId).toBe("habit-weight");
        expect(resolveQuickCheckinBinding(bindings, "m-a", "glucose")?.itemId).toBe("habit-glucose");
        expect(resolveQuickCheckinBinding(bindings, "m-b")?.itemId).toBe("habit-chore");
    });

    it("未绑定成员/无 memberId 的旧绑定直接跳过，绝不回退 home_*", () => {
        expect(resolveQuickCheckinBinding(bindings, "m-c", "weight")).toBeUndefined();
        expect(resolveQuickCheckinBinding(bindings, undefined, "weight")).toBeUndefined();
        expect(resolveQuickCheckinBinding([{ itemId: "legacy", metric: "weight" }], "m-a", "weight")).toBeUndefined();
    });

    it("quick-event-saver 源码不再拼接 home_health_/home_chores_ 默认 item", () => {
        const src = readSrc("core/quick-event-saver.ts");
        expect(src).not.toMatch(/home_health_\$\{/);
        expect(src).not.toMatch(/home_chores_\$\{/);
        expect(src.match(/resolveQuickCheckinBinding\(/g)?.length ?? 0).toBeGreaterThanOrEqual(3);
    });
});

describe("P1 访客导出/原始文档拦截", () => {
    it("exportMemberVcf 在 guestMode 下不弹确认、不生成", () => {
        const show = vi.fn();
        const confirm = vi.fn();
        exportMemberVcf({
            members: [{ id: "m1", name: "甲", role: "self", birthday: "1990-01-01", notes: "私密" } as any],
            t: (key) => key,
            showMessageFn: show,
            confirmFn: confirm,
            guestMode: true,
        });
        expect(show).toHaveBeenCalledWith("guest.writeBlocked", 3500, "info");
        expect(confirm).not.toHaveBeenCalled();
    });

    it("成员导出按钮、成员卡/台账打开文档按访客禁用", () => {
        expect(readSrc("panels/screens/members-header.svelte")).toMatch(/exportingVcf \|\| guestMode/);
        expect(readSrc("panels/screens/member-card.svelte")).toMatch(/members\.openLedger"\), disabled: guestMode/);
        expect(readSrc("panels/screens/ledger-toolbar.svelte")).toMatch(/guestModeActive/);
    });
});

describe("P1 旧日记清理不触发 block not found", () => {
    it("先 getHPathByID 校验，再按 path 删除", () => {
        const src = readSrc("core/doc-sync.ts");
        expect(src).toMatch(/getHPathByID\(docId, \{ retries: 0 \}\)/);
        expect(src).toMatch(/path FROM blocks/);
        expect(src).toMatch(/const docPath = String\(row\.path/);
    });
});
