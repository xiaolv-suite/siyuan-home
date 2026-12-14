/**
 * GJ2：非成员 relation（换证链/子配件）写入前存活校验、循环/跨库拦截与影响预览。
 * 先复现旧行为：旧实现只校验 member，renewed_to 目标被删/跨库/成环仍会建行并写坏引用。
 */
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import * as siyuan from "@/core/siyuan";
import { executeLedgerRecordSave } from "@/core/ledger-record-saver";
import { executeQuickCaptureSave } from "@/core/quick-capture-saver";
import { previewRelationImpact } from "@/core/relation-guard";
import { linkRenewTarget } from "@/core/drawer-sections";

function nameCell(id: string, text: string) {
    return { type: "block", block: { id, content: text }, itemID: id, isDetached: true, rich: null };
}

function relationCell(ids: string[]) {
    return { type: "relation", relation: { blockIDs: ids, contents: null } };
}

function ledger(rows: Array<{ itemID: string; cells: Record<string, any> }>, columns: Array<{ id: string; name: string; type: string }>) {
    return { columns, rows, rowCount: rows.length, complete: true };
}

const CERT_COLUMNS = [
    { id: "c-name", name: "名称", type: "block" },
    { id: "c-renewed", name: "换证后新证", type: "relation" },
];

function plugin() {
    return {
        settings: {
            members: [],
            dbRefs: {
                certs: { avId: "av-certs", columns: { name: "c-name", renewed_to: "c-renewed" } },
                health: { avId: "av-health", columns: { name: "h-name" } },
            },
        },
        schemaCatalog: {
            certs: {
                columns: [
                    { key: "name", type: "block" },
                    { key: "renewed_to", type: "relation" },
                ],
            },
        },
        repairModule: vi.fn(),
    };
}

function saveOptions(overrides: Record<string, any> = {}) {
    return {
        plugin: plugin(),
        active: "certs",
        ref: { avId: "av-certs", columns: { name: "c-name", renewed_to: "c-renewed" } },
        form: { name: "新证", renewed_to: ["cert-b"] },
        supportableCols: [{ key: "name", type: "block" }, { key: "renewed_to", type: "relation" }],
        t: (key: string) => key,
        ...overrides,
    };
}

describe("GJ2 relation guard · 台账保存", () => {
    beforeEach(() => {
        vi.spyOn(siyuan, "addDetachedRow").mockResolvedValue("new-row-id");
        vi.spyOn(siyuan, "setCellResilient").mockResolvedValue({ keyID: "c-renewed", keyType: "relation" } as any);
    });
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("正：换证链目标存活时正常写入", async () => {
        vi.spyOn(siyuan, "renderLedgerAll").mockResolvedValue(ledger([
            { itemID: "cert-a", cells: { "c-name": nameCell("cert-a", "旧证") } },
            { itemID: "cert-b", cells: { "c-name": nameCell("cert-b", "新证") } },
        ], CERT_COLUMNS) as any);

        const result = await executeLedgerRecordSave(saveOptions() as any);
        expect(result.success).toBe(true);
        expect(siyuan.addDetachedRow).toHaveBeenCalledTimes(1);
        const relationWrite = (siyuan.setCellResilient as any).mock.calls
            .map((call: any[]) => call[0])
            .find((opts: any) => opts.colKey === "renewed_to");
        expect(relationWrite?.value).toEqual(relationCell(["cert-b"]));
    });

    it("负：目标被删除/归档后提交被整单拦截，0 建行 0 写格", async () => {
        vi.spyOn(siyuan, "renderLedgerAll").mockResolvedValue(ledger([
            { itemID: "cert-a", cells: { "c-name": nameCell("cert-a", "旧证") } },
        ], CERT_COLUMNS) as any);

        const result = await executeLedgerRecordSave(saveOptions({
            form: { name: "新证", renewed_to: ["cert-gone"] },
        }) as any);
        expect(result.success).toBe(false);
        expect(result.error).toContain("失效");
        expect(siyuan.addDetachedRow).not.toHaveBeenCalled();
        expect(siyuan.setCellResilient).not.toHaveBeenCalled();
    });

    it("负：跨库引用（目标在另一张台账）被拦截，0 写", async () => {
        vi.spyOn(siyuan, "renderLedgerAll").mockImplementation(async (avId: string) => {
            if (avId === "av-certs") {
                return ledger([{ itemID: "cert-a", cells: { "c-name": nameCell("cert-a", "旧证") } }], CERT_COLUMNS) as any;
            }
            if (avId === "av-health") {
                return ledger([{ itemID: "health-1", cells: { "h-name": nameCell("health-1", "体检") } }], [{ id: "h-name", name: "名称", type: "block" }]) as any;
            }
            return ledger([], CERT_COLUMNS) as any;
        });

        const result = await executeLedgerRecordSave(saveOptions({
            form: { name: "新证", renewed_to: ["health-1"] },
        }) as any);
        expect(result.success).toBe(false);
        expect(result.error).toContain("跨库");
        expect(siyuan.addDetachedRow).not.toHaveBeenCalled();
        expect(siyuan.setCellResilient).not.toHaveBeenCalled();
    });

    it("负：换证链成环（A→B，B→A）时编辑既有行被拦截", async () => {
        vi.spyOn(siyuan, "renderLedgerAll").mockResolvedValue(ledger([
            { itemID: "cert-a", cells: { "c-name": nameCell("cert-a", "旧证"), "c-renewed": relationCell(["cert-b"]) } },
            { itemID: "cert-b", cells: { "c-name": nameCell("cert-b", "新证"), "c-renewed": relationCell(["cert-a"]) } },
        ], CERT_COLUMNS) as any);

        const result = await executeLedgerRecordSave(saveOptions({
            form: { name: "旧证", renewed_to: ["cert-b"] },
            pendingItemID: "cert-a",
        }) as any);
        expect(result.success).toBe(false);
        expect(result.error).toContain("循环");
        expect(siyuan.addDetachedRow).not.toHaveBeenCalled();
        expect(siyuan.setCellResilient).not.toHaveBeenCalled();
    });

    it("负：快速记录的非成员 relation 指向已删目标同样 0 建行", async () => {
        vi.spyOn(siyuan, "renderLedgerAll").mockResolvedValue(ledger([
            { itemID: "cert-a", cells: { "c-name": nameCell("cert-a", "旧证") } },
        ], CERT_COLUMNS) as any);

        const result = await executeQuickCaptureSave({
            plugin: plugin(),
            moduleId: "certs",
            values: { name: "快速换证", renewed_to: "cert-gone" },
            captureFields: [{ key: "name", type: "text" }, { key: "renewed_to", type: "relation" }] as any,
            saveOperationKey: "gj2:quick",
            t: (key: string) => key,
            fieldLabel: (field: any) => field.key,
            modLabel: (mod: string) => mod,
            ensureTargetRef: async () => ({ avId: "av-certs", columns: { name: "c-name", renewed_to: "c-renewed" } }),
        });
        expect(result.success).toBe(false);
        expect(result.error).toContain("失效");
        expect(siyuan.addDetachedRow).not.toHaveBeenCalled();
        expect(siyuan.setCellResilient).not.toHaveBeenCalled();
    });

    it("预览：列出换证链与其它关联的受影响记录；取消不写", async () => {
        const rows = [
            { itemID: "cert-old", cells: { "c-name": nameCell("cert-old", "旧证"), "c-renewed": relationCell(["cert-new"]) } },
            { itemID: "cert-new", cells: { "c-name": nameCell("cert-new", "新证"), "c-renewed": relationCell(["cert-newer"]) } },
            { itemID: "cert-newer", cells: { "c-name": nameCell("cert-newer", "最新证") } },
            { itemID: "asset-1", cells: { "c-name": nameCell("asset-1", "相机"), "c-link": relationCell(["cert-new"]) } },
        ];
        const impact = previewRelationImpact({
            rows,
            keyID: "c-renewed",
            sourceRowID: "cert-old",
            targetIDs: ["cert-new"],
            titleKeyID: "c-name",
        });
        expect(impact.ok).toBe(true);
        expect(impact.forward.map((row) => row.title)).toContain("新证");
        expect(impact.forward.map((row) => row.title)).toContain("最新证");
        expect(impact.affected.some((row) => row.title === "相机")).toBe(true);
        expect(impact.affected.length).toBeGreaterThan(0);
    });

    it("预览：目标链回到当前行时 ok=false（循环）", () => {
        const impact = previewRelationImpact({
            rows: [
                { itemID: "cert-a", cells: { "c-name": nameCell("cert-a", "旧证") } },
                { itemID: "cert-b", cells: { "c-name": nameCell("cert-b", "新证"), "c-renewed": relationCell(["cert-a"]) } },
            ],
            keyID: "c-renewed",
            sourceRowID: "cert-a",
            targetIDs: ["cert-b"],
            titleKeyID: "c-name",
        });
        expect(impact.ok).toBe(false);
        expect(impact.cycle).toBe(true);
        expect(impact.error).toContain("循环");
    });

    it("预览：目标已删时返回 ok=false，不产生写入计划", () => {
        const impact = previewRelationImpact({
            rows: [{ itemID: "cert-old", cells: { "c-name": nameCell("cert-old", "旧证") } }],
            keyID: "c-renewed",
            sourceRowID: "cert-old",
            targetIDs: ["cert-gone"],
            titleKeyID: "c-name",
        });
        expect(impact.ok).toBe(false);
        expect(impact.error).toContain("失效");
    });
});

describe("GJ2 换证链 picker · 写前重新校验（并发删除/成环）", () => {
    const ref = { avId: "av-certs", columns: { name: "c-name", renewed_to: "c-renewed" } };
    const linkOptions = (overrides: Record<string, any> = {}) => ({
        rowID: "cert-d",
        targetID: "cert-e",
        ref,
        active: "certs",
        plugin: plugin(),
        t: (key: string) => key,
        confirmImpact: vi.fn().mockResolvedValue(true),
        ...overrides,
    });

    beforeEach(() => {
        vi.spyOn(siyuan, "setCellResilient").mockResolvedValue({ keyID: "c-renewed", keyType: "relation" } as any);
    });
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("负：picker 打开后目标被并发删除 → 拦截提示、0 写入、不弹影响确认", async () => {
        vi.spyOn(siyuan, "renderLedgerAll").mockImplementation(async (avId: string) => {
            if (avId === "av-certs") {
                return ledger([
                    { itemID: "cert-d", cells: { "c-name": nameCell("cert-d", "交强险") } },
                ], CERT_COLUMNS) as any;
            }
            return ledger([], [{ id: "h-name", name: "名称", type: "block" }]) as any;
        });
        const opts = linkOptions();
        const result = await linkRenewTarget(opts);
        expect(result.ok).toBe(false);
        expect(result.error).toContain("失效");
        expect(opts.confirmImpact).not.toHaveBeenCalled();
        expect(siyuan.setCellResilient).not.toHaveBeenCalled();
    });

    it("负：目标在影响确认框停留期间被删除 → 落盘前第二次门卫拦截、0 写入", async () => {
        let calls = 0;
        vi.spyOn(siyuan, "renderLedgerAll").mockImplementation(async (avId: string) => {
            if (avId !== "av-certs") return ledger([], [{ id: "h-name", name: "名称", type: "block" }]) as any;
            calls++;
            const rows = calls <= 2
                ? [
                    { itemID: "cert-a", cells: { "c-name": nameCell("cert-a", "旧证") } },
                    { itemID: "cert-b", cells: { "c-name": nameCell("cert-b", "新证"), "c-renewed": relationCell(["cert-c"]) } },
                    { itemID: "cert-c", cells: { "c-name": nameCell("cert-c", "最新证") } },
                ]
                : [
                    { itemID: "cert-a", cells: { "c-name": nameCell("cert-a", "旧证") } },
                    { itemID: "cert-c", cells: { "c-name": nameCell("cert-c", "最新证") } },
                ];
            return ledger(rows, CERT_COLUMNS) as any;
        });
        const opts = linkOptions({ rowID: "cert-a", targetID: "cert-b" });
        const result = await linkRenewTarget(opts);
        expect(opts.confirmImpact).toHaveBeenCalledTimes(1);
        expect(calls).toBe(3);
        expect(result.ok).toBe(false);
        expect(result.error).toContain("失效");
        expect(siyuan.setCellResilient).not.toHaveBeenCalled();
    });

    it("负：成环目标被门卫拦截，0 写入", async () => {
        vi.spyOn(siyuan, "renderLedgerAll").mockResolvedValue(ledger([
            { itemID: "cert-a", cells: { "c-name": nameCell("cert-a", "旧证"), "c-renewed": relationCell(["cert-b"]) } },
            { itemID: "cert-b", cells: { "c-name": nameCell("cert-b", "新证"), "c-renewed": relationCell(["cert-c"]) } },
            { itemID: "cert-c", cells: { "c-name": nameCell("cert-c", "护照") } },
        ], CERT_COLUMNS) as any);
        const result = await linkRenewTarget(linkOptions({ rowID: "cert-c", targetID: "cert-a" }));
        expect(result.ok).toBe(false);
        expect(result.error).toContain("循环");
        expect(siyuan.setCellResilient).not.toHaveBeenCalled();
    });

    it("正：影响预览可取消（0 写）；确认后最终校验通过才写关系", async () => {
        const rows = [
            { itemID: "cert-a", cells: { "c-name": nameCell("cert-a", "旧证") } },
            { itemID: "cert-b", cells: { "c-name": nameCell("cert-b", "新证"), "c-renewed": relationCell(["cert-c"]) } },
            { itemID: "cert-c", cells: { "c-name": nameCell("cert-c", "最新证") } },
        ];
        vi.spyOn(siyuan, "renderLedgerAll").mockResolvedValue(ledger(rows, CERT_COLUMNS) as any);

        const cancelConfirm = vi.fn().mockResolvedValue(false);
        const cancelled = await linkRenewTarget(linkOptions({ rowID: "cert-a", targetID: "cert-b", confirmImpact: cancelConfirm }));
        expect(cancelConfirm).toHaveBeenCalledTimes(1);
        expect(cancelled.ok).toBe(false);
        expect(cancelled.cancelled).toBe(true);
        expect(siyuan.setCellResilient).not.toHaveBeenCalled();

        const okConfirm = vi.fn().mockResolvedValue(true);
        const confirmed = await linkRenewTarget(linkOptions({ rowID: "cert-a", targetID: "cert-b", confirmImpact: okConfirm }));
        expect(confirmed.ok).toBe(true);
        expect(siyuan.setCellResilient).toHaveBeenCalledTimes(1);
        const payload = (siyuan.setCellResilient as any).mock.calls[0][0];
        expect(payload.value).toEqual(relationCell(["cert-b"]));
        expect(payload.itemID).toBe("cert-a");
    });
});
