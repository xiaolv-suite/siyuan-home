import { describe, it, expect, vi, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import * as sass from "sass";
import {
    runEightStateMigration,
    rollbackFromMigration,
    exportDrBundleV2,
    verifyDrBundleV2,
    extractLegacyMigrationRows,
    RollbackFailClosedError,
    MigrationLockError,
    MigrationManifestError,
    type SiyuanMigrationTransport,
} from "@/core/migration-v2";

function makeMigTransport() {
    const files = new Map<string, string>();
    const blocks = new Map<string, { id: string; dom: string; text: string; attrs: Record<string, string> }>();

    const transport: SiyuanMigrationTransport = {
        async getFileText(filePath) {
            const v = files.get(filePath);
            if (v === undefined) throw new Error("404");
            return v;
        },
        async putFile(filePath, contentString) {
            files.set(filePath, contentString);
        },
        async sql(stmt) {
            if (stmt.includes("custom-lv-idempotency") && stmt.includes("custom-lv-amount")) {
                return [...blocks.values()]
                    .filter((b) => Boolean(b.attrs["custom-lv-idempotency"]))
                    .sort((a, b) => a.id.localeCompare(b.id))
                    .map((b) => ({
                        id: b.id,
                        eventId: b.attrs["custom-lv-idempotency"],
                        amount: b.attrs["custom-lv-amount"] || "0",
                    }));
            }
            if (stmt.includes("custom-lv-idempotency")) {
                const val = stmt.match(/a\.value='([^']*)'/)?.[1];
                return [...blocks.values()]
                    .filter((b) => b.attrs["custom-lv-idempotency"] === val)
                    .map((b) => ({ id: b.id }));
            }
            return [];
        },
        async appendBlock(_parentID, data) {
            const mId = data.match(/data-node-id="([^"]+)"[^>]*data-type="NodeListItem"/i) ||
                data.match(/data-type="NodeListItem"[^>]*data-node-id="([^"]+)"/i);
            const id = mId ? mId[1] : `blk-${blocks.size + 1}`;
            const attrs: Record<string, string> = {};
            for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) {
                attrs[m[1]] = m[2];
            }
            const mText = data.match(/contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
            blocks.set(id, { id, dom: data, text: mText ? mText[1] : "", attrs });
            return [{ doOperations: [{ id, data }] }];
        },
        async deleteBlock(id) {
            blocks.delete(id);
        },
        async getBlockDOM(id) {
            const b = blocks.get(id);
            return b ? { id: b.id, dom: b.dom } : null;
        },
        async batchSetBlockAttrs(blockAttrs) {
            for (const item of blockAttrs) {
                const b = blocks.get(item.id);
                if (!b) continue;
                for (const [k, v] of Object.entries(item.attrs)) {
                    if (v === null) delete b.attrs[k];
                    else b.attrs[k] = v;
                }
            }
        },
    };
    return { transport, files, blocks };
}

describe("migration-v2：8态无损迁移、断点续传、30天回滚与零全局CSS污染 (Wave 2 Pilot 1)", () => {
    afterEach(() => {
        vi.unstubAllGlobals();
        vi.resetModules();
    });
    it("1. 8态全流程迁移 + 断点崩溃续跑（0重复0漏数）+ 异端 SKIP_ALREADY_V2 + 保护用户手工编辑块回滚", async () => {
        const { transport, files, blocks } = makeMigTransport();
        const rowlogs = {
            "av-veh|car-1": {
                fuelings: [
                    { date: "2026-10-01", totalCost: 300, note: "95#加油", at: "2026-10-01T08:00:00Z" },
                    { date: "2026-10-15", totalCost: 220, note: "95#补油", at: "2026-10-15T09:00:00Z" },
                ],
            },
        };
        const rows = extractLegacyMigrationRows({
            rowlogs: rowlogs as any,
            settings: { dbRefs: { vehicles: { avId: "av-veh" } } } as any,
        });
        expect(rows).toHaveLength(2);

        // 模拟写块后在更新 cursor 前崩溃
        await expect(
            runEightStateMigration(transport, {
                deviceId: "devA",
                ensureDiaryDoc: async () => "doc-1",
                backupFiles: { "rowlogs.json": rowlogs },
                rows,
                onBeforeCursorPersist: () => {
                    throw new Error("simulated crash before cursor persist");
                },
            }),
        ).rejects.toThrow("simulated crash");

        // 重跑：应通过 custom-lv-idempotency 跳过已写块，0 重复、0 漏数
        const committed = await runEightStateMigration(transport, {
            deviceId: "devA",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": rowlogs },
            rows,
            nowMs: Date.parse("2026-11-25T00:00:00Z"),
        });
        expect(committed.action).toBe("COMMITTED_SCHEMA_V2");
        expect(committed.skippedExistingCount).toBe(2);
        expect(committed.reconcile?.actualCount).toBe(2);
        expect(committed.reconcile?.actualTotalAmount).toBe(520);

        // B 端见到 COMMITTED_SCHEMA_V2 直接 SKIP_ALREADY_V2
        const devB = await runEightStateMigration(transport, {
            deviceId: "devB",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": rowlogs },
            rows,
        });
        expect(devB.action).toBe("SKIP_ALREADY_V2");

        // 提交后用户手工修改第 1 块正文
        const allBlockIds = [...blocks.keys()];
        const editedId = allBlockIds[0];
        const editedBlk = blocks.get(editedId)!;
        editedBlk.dom = `<div data-type="NodeListItem" data-node-id="${editedId}"><div contenteditable="true">用户手工修改后的加油备注</div></div>`;

        // 30 天内回滚：未改块删除，手改块100%保留且仅剥离 custom-lv-idempotency
        const rb = await rollbackFromMigration(transport, {
            nowMs: Date.parse("2026-11-26T00:00:00Z"),
        });
        expect(rb.state).toBe("ROLLBACK_RESTORED");
        expect(rb.deletedUnmodifiedCount).toBe(1);
        expect(rb.preservedUserEdited).toHaveLength(1);
        expect(rb.preservedUserEdited[0].content).toBe("用户手工修改后的加油备注");
        expect(blocks.get(editedId)?.attrs["custom-lv-idempotency"]).toBeUndefined();
        expect(JSON.parse(files.get("/data/storage/petal/siyuan-home/rowlogs.json")!)).toEqual(rowlogs);
    });

    it("2. 备份校验损坏或缺失时 Fail-Closed 阻断回滚", async () => {
        const { transport, files } = makeMigTransport();
        const rows = extractLegacyMigrationRows({
            rowlogs: { "av-1|r-1": { fuelings: [{ date: "2026-11-01", totalCost: 100 }] } } as any,
        });
        await runEightStateMigration(transport, {
            deviceId: "devA",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": { ok: true } },
            rows,
        });
        files.set("/data/storage/petal/siyuan-home/rowlogs.json.migrated.bak", '{"tampered":true}');
        await expect(rollbackFromMigration(transport)).rejects.toThrow(RollbackFailClosedError);
    });

    it("3. DR v2 无损导出保留普通文本与字段并校验 bundleSha256", async () => {
        const { transport } = makeMigTransport();
        const pluginPayload = {
            settings: {
                apiKey: "sk-SECRET-1234567890",
                enabledModules: ["vehicles"],
                note: "task-list-template / risk-assessment-2025",
                nested: { token: "user-token", secret: "user-secret" },
            },
        };
        const { bundle, bundleJson } = await exportDrBundleV2(transport, {
            configuredSecretSlots: ["lv_ai_secret_tier2_apikey"],
            plugins: {
                "siyuan-home": pluginPayload,
            },
        });
        expect(JSON.parse(bundleJson).plugins["siyuan-home"]).toEqual(pluginPayload);
        expect(bundle.configuredSecretSlots).toEqual(["lv_ai_secret_tier2_apikey"]);
        expect(bundleJson).toContain("sk-SECRET-1234567890");
        expect(bundleJson).toContain("task-list-template");
        expect(bundleJson).toContain("risk-assessment-2025");
        expect(verifyDrBundleV2(bundleJson).schemaVersion).toBe(2);
    });

    it("4. S0 样式隔离门禁：编译后 index.scss 零全局 :root { --lv-* } 污染", () => {
        const compiled = sass.compile(path.resolve(__dirname, "../../src/index.scss")).css;
        expect(compiled).not.toMatch(/(?:^|\}|\s):root(?:\[[^\]]*\])?\s*\{[^}]*--lv-/);
    });

    it("5. 负例（msg#3534-1）：appendBlock 已写入但返回错误（仅存 pendingCursor）时回滚必须清掉未完成批次残留块，remaining === 0", async () => {
        const { transport, blocks } = makeMigTransport();
        const origAppend = transport.appendBlock.bind(transport);
        transport.appendBlock = async (parentID, data, dataType) => {
            await origAppend(parentID, data, dataType);
            throw new Error("response lost after append committed");
        };
        const rows = extractLegacyMigrationRows({
            rowlogs: { "av-1|r-1": { fuelings: [{ date: "2026-11-01", totalCost: 100, note: "残留块" }] } } as any,
        });
        await expect(
            runEightStateMigration(transport, {
                deviceId: "devA",
                ensureDiaryDoc: async () => "doc-1",
                backupFiles: { "rowlogs.json": { ok: true } },
                rows,
            }),
        ).rejects.toThrow("response lost");
        expect(blocks.size).toBe(1);

        const rb = await rollbackFromMigration(transport);
        expect(rb.state).toBe("ROLLBACK_RESTORED");
        expect(rb.deletedUnmodifiedCount).toBe(1);
        expect(blocks.size).toBe(0);
    });

    it("6. 负例（msg#3534-2）：已完成迁移的块遇暂时 getBlockDOM 抛错必须 Fail-Closed 拒绝回滚完成且保留原块", async () => {
        const { transport, blocks, files } = makeMigTransport();
        const rows = extractLegacyMigrationRows({
            rowlogs: { "av-1|r-1": { fuelings: [{ date: "2026-11-01", totalCost: 100, note: "正常块" }] } } as any,
        });
        await runEightStateMigration(transport, {
            deviceId: "devA",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": { ok: true } },
            rows,
        });
        expect(blocks.size).toBe(1);

        transport.getBlockDOM = async () => {
            throw new Error("transient DOM read error");
        };
        await expect(rollbackFromMigration(transport)).rejects.toThrow(RollbackFailClosedError);
        expect(blocks.size).toBe(1);
        const manifest = JSON.parse(files.get("/data/storage/petal/siyuan-home/migration-manifest.json")!);
        expect(manifest.state).toBe("COMMITTED_SCHEMA_V2");
    });

    it("7. 负例（msg#3546-1）：可见文本不变但嵌入 <strong> 格式编辑时必须保护保留，绝不删除", async () => {
        const { transport, blocks } = makeMigTransport();
        const rows = extractLegacyMigrationRows({
            rowlogs: { "av-1|r-1": { fuelings: [{ date: "2026-11-01", totalCost: 100, note: "95#加油" }] } } as any,
        });
        await runEightStateMigration(transport, {
            deviceId: "devA",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": { ok: true } },
            rows,
        });
        const [blkId, blk] = [...blocks.entries()][0];
        // 可见文本依然完全是 "2026-11-01 [fuelings] 95#加油 ¥100.00"，仅加粗 "95#加油"
        blk.dom = `<div data-type="NodeListItem" data-node-id="${blkId}"><div data-type="NodeParagraph"><div contenteditable="true">2026-11-01 [fuelings] <strong>95#加油</strong> ¥100.00</div></div></div>`;

        const rb = await rollbackFromMigration(transport);
        expect(rb.state).toBe("ROLLBACK_RESTORED");
        expect(rb.deletedUnmodifiedCount).toBe(0);
        expect(rb.preservedUserEdited).toHaveLength(1);
        expect(blocks.has(blkId)).toBe(true);
        expect(blocks.get(blkId)?.attrs["custom-lv-idempotency"]).toBeUndefined();
    });

    it("8. 负例（msg#3546-2）：getBlockDOM 返回错误 block id 时必须 Fail-Closed 拒宣 ROLLBACK_RESTORED", async () => {
        const { transport, blocks, files } = makeMigTransport();
        const rows = extractLegacyMigrationRows({
            rowlogs: { "av-1|r-1": { fuelings: [{ date: "2026-11-01", totalCost: 100, note: "错ID测试" }] } } as any,
        });
        await runEightStateMigration(transport, {
            deviceId: "devA",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": { ok: true } },
            rows,
        });
        expect(blocks.size).toBe(1);

        const origGetDom = transport.getBlockDOM.bind(transport);
        transport.getBlockDOM = async (id) => {
            const real = await origGetDom(id);
            return real ? { id: "wrong-other-block-id", dom: real.dom } : null;
        };

        await expect(rollbackFromMigration(transport)).rejects.toThrow(RollbackFailClosedError);
        expect(blocks.size).toBe(1);
        const manifest = JSON.parse(files.get("/data/storage/petal/siyuan-home/migration-manifest.json")!);
        expect(manifest.state).toBe("COMMITTED_SCHEMA_V2");
    });

    it("9. 回归（P1）：manifest 损坏/非404读取异常 Fail-Closed + 锁抢占中断 + 活跃迁移租约拒绝交错回滚", async () => {
        const { transport, files } = makeMigTransport();
        const rows = extractLegacyMigrationRows({
            rowlogs: { "av-1|r-1": { fuelings: [{ date: "2026-11-01", totalCost: 100 }] } } as any,
        });

        // 9a. manifest JSON 损坏必须 Fail-Closed 抛 MigrationManifestError，绝不当作 IDLE 覆盖
        files.set("/data/storage/petal/siyuan-home/migration-manifest.json", "{broken-json");
        await expect(
            runEightStateMigration(transport, {
                deviceId: "devA",
                ensureDiaryDoc: async () => "doc-1",
                backupFiles: { "rowlogs.json": { ok: true } },
                rows,
            }),
        ).rejects.toThrow(MigrationManifestError);
        expect(files.get("/data/storage/petal/siyuan-home/migration-manifest.json")).toBe("{broken-json");

        // 9b. 活跃迁移租约（PREFLIGHT_LOCK_CHECK / MIGRATING_CHUNK）期间拒绝另一端迁移与交错回滚
        files.delete("/data/storage/petal/siyuan-home/migration-manifest.json");
        let sawLockRejectionDuringChunk = false;
        let sawRollbackRejectionDuringChunk = false;
        await runEightStateMigration(transport, {
            deviceId: "devA",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": { ok: true } },
            rows,
            onBeforeChunkRow: async () => {
                await expect(
                    runEightStateMigration(transport, {
                        deviceId: "devB",
                        ensureDiaryDoc: async () => "doc-1",
                        backupFiles: { "rowlogs.json": { ok: true } },
                        rows,
                    }),
                ).rejects.toThrow(MigrationLockError);
                sawLockRejectionDuringChunk = true;
                await expect(rollbackFromMigration(transport)).rejects.toThrow(RollbackFailClosedError);
                sawRollbackRejectionDuringChunk = true;
            },
        });
        expect(sawLockRejectionDuringChunk).toBe(true);
        expect(sawRollbackRejectionDuringChunk).toBe(true);

        // 9c. 批次内租约被另一端篡夺时，cursor 落盘前复验必须 Fail-Closed 抛 MigrationLockError
        files.delete("/data/storage/petal/siyuan-home/migration-manifest.json");
        await expect(
            runEightStateMigration(transport, {
                deviceId: "devA",
                ensureDiaryDoc: async () => "doc-1",
                backupFiles: { "rowlogs.json": { ok: true } },
                rows,
                onBeforeCursorPersist: async () => {
                    const m = JSON.parse(files.get("/data/storage/petal/siyuan-home/migration-manifest.json")!);
                    m.lockOwnerDeviceId = "devRogue";
                    files.set("/data/storage/petal/siyuan-home/migration-manifest.json", JSON.stringify(m));
                },
            }),
        ).rejects.toThrow(MigrationLockError);
    });

    it("10a. 回归（终审HOLD-1a）：相同 deviceId 双独立实例经同源 Web Locks 竞争仅一方放行、另一方稳定拒入", async () => {
        const { transport, blocks } = makeMigTransport();
        const rows = extractLegacyMigrationRows({
            rowlogs: { "av-1|r-1": { fuelings: [{ date: "2026-11-01", totalCost: 100, note: "同设备并发" }] } } as any,
        });

        vi.resetModules();
        const mod1 = await import("@/core/migration-v2");
        vi.resetModules();
        const mod2 = await import("@/core/migration-v2");

        let releaseBarrier!: () => void;
        const enteredBarrier = new Promise<void>((resolve) => {
            releaseBarrier = resolve;
        });
        let notifyEntered!: () => void;
        const waitEntered = new Promise<void>((resolve) => {
            notifyEntered = resolve;
        });

        const p1 = mod1.runEightStateMigration(transport, {
            deviceId: "devSame",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": { ok: true } },
            rows,
            onBeforeChunkRow: async () => {
                notifyEntered();
                await enteredBarrier;
            },
        });

        await Promise.race([waitEntered, p1]);
        await expect(
            mod2.runEightStateMigration(transport, {
                deviceId: "devSame",
                ensureDiaryDoc: async () => "doc-1",
                backupFiles: { "rowlogs.json": { ok: true } },
                rows,
            }),
        ).rejects.toThrow(mod2.MigrationLockError);

        releaseBarrier();
        const res1 = await p1;
        expect(res1.action).toBe("COMMITTED_SCHEMA_V2");
        expect(blocks.size).toBe(1);
    });

    it("10b. 回归（终审HOLD-1a）：无 Web Locks 降级下，相同 deviceId 双独立实例 barrier 控制读后写竞争绝不双认领", async () => {
        vi.stubGlobal("navigator", {});
        const envB = makeMigTransport();
        const rows = extractLegacyMigrationRows({
            rowlogs: { "av-1|r-1": { fuelings: [{ date: "2026-11-01", totalCost: 100, note: "同设备无锁竞争" }] } } as any,
        });
        vi.resetModules();
        const r1 = await import("@/core/migration-v2");
        vi.resetModules();
        const r2 = await import("@/core/migration-v2");

        const origGet = envB.transport.getFileText.bind(envB.transport);
        let initialReads = 0;
        let releaseInitialRead!: () => void;
        const initialBarrier = new Promise<void>((res) => {
            releaseInitialRead = res;
        });
        envB.transport.getFileText = async (filePath) => {
            if (filePath.endsWith("migration-manifest.json") && initialReads < 2) {
                initialReads++;
                if (initialReads === 2) releaseInitialRead();
                else await initialBarrier;
            }
            return origGet(filePath);
        };

        const outcomes = await Promise.allSettled([
            r1.runEightStateMigration(envB.transport, {
                deviceId: "devSame",
                ensureDiaryDoc: async () => "doc-1",
                backupFiles: { "rowlogs.json": { ok: true } },
                rows,
            }),
            r2.runEightStateMigration(envB.transport, {
                deviceId: "devSame",
                ensureDiaryDoc: async () => "doc-1",
                backupFiles: { "rowlogs.json": { ok: true } },
                rows,
            }),
        ]);
        const fulfilled = outcomes.filter((o) => o.status === "fulfilled");
        const rejected = outcomes.filter((o) => o.status === "rejected");
        expect(fulfilled).toHaveLength(1);
        expect(rejected).toHaveLength(1);
        expect((rejected[0] as PromiseRejectedResult).reason).toBeInstanceOf(
            outcomes[0].status === "rejected" ? r1.MigrationLockError : r2.MigrationLockError,
        );
        expect(envB.blocks.size).toBe(1);
    });

    it("11. 回归（终审HOLD-1b）：回滚自身认领互斥 lockToken，回滚进行中拒绝并发迁移与二次交错回滚", async () => {
        vi.stubGlobal("navigator", {});
        const { transport, files } = makeMigTransport();
        const rows = extractLegacyMigrationRows({
            rowlogs: { "av-1|r-1": { fuelings: [{ date: "2026-11-01", totalCost: 100, note: "回滚互斥" }] } } as any,
        });

        await runEightStateMigration(transport, {
            deviceId: "devA",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: { "rowlogs.json": { ok: true } },
            rows,
        });

        vi.resetModules();
        const modMigrate = await import("@/core/migration-v2");
        vi.resetModules();
        const modRollback2 = await import("@/core/migration-v2");

        let releaseRollback!: () => void;
        const rollbackBarrier = new Promise<void>((res) => {
            releaseRollback = res;
        });
        let notifyRollbackLocked!: () => void;
        const waitRollbackLocked = new Promise<void>((res) => {
            notifyRollbackLocked = res;
        });

        const rbPromise = rollbackFromMigration(transport, {
            onBeforeDestructiveRollback: async () => {
                notifyRollbackLocked();
                await rollbackBarrier;
            },
        });

        await waitRollbackLocked;
        const midManifest = JSON.parse(files.get("/data/storage/petal/siyuan-home/migration-manifest.json")!);
        expect(midManifest.lockOwnerDeviceId).toBe("rollback");
        expect(typeof midManifest.lockOwnerToken).toBe("string");
        expect(midManifest.lockOwnerToken.startsWith("rollback:")).toBe(true);

        // 回滚进行中，独立实例发起迁移或二次回滚都必须被拒
        await expect(
            modMigrate.runEightStateMigration(transport, {
                deviceId: "devA",
                ensureDiaryDoc: async () => "doc-1",
                backupFiles: { "rowlogs.json": { ok: true } },
                rows,
            }),
        ).rejects.toThrow(modMigrate.MigrationLockError);

        await expect(modRollback2.rollbackFromMigration(transport)).rejects.toThrow(
            modRollback2.RollbackFailClosedError,
        );

        releaseRollback();
        const rbRes = await rbPromise;
        expect(rbRes.state).toBe("ROLLBACK_RESTORED");
        const finalManifest = JSON.parse(files.get("/data/storage/petal/siyuan-home/migration-manifest.json")!);
        expect(finalManifest.lockOwnerToken).toBeNull();
    });
});
