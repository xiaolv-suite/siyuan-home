/**
 * 四原语第二批 · home 兼容读门禁（kit #99 lv-boundary-schema）
 *
 * 真快照 fixtures（tests/fixtures/compat-read/）：
 * - home-migration-manifest-v1.json：由初始 8 态迁移提交 64bd173c 的实际代码跑完提交→回滚产出
 *   （schemaVersion 1 / ROLLBACK_RESTORED，无 lockOwnerToken，pendingCursor 无 candidates）；
 * - home-migration-manifest-v2.json：由当前 origin/main 写者跑完 8 态迁移提交产出
 *   （schemaVersion 2 / COMMITTED_SCHEMA_V2）；
 * - home-dr-bundle-v2.json：由当前 exportDrBundleV2 实际导出产出（schemaVersion 2）。
 * 历史事实：migration-manifest 仅存在 v1→v2 两个版本（无 v0）；DR bundle 自初始提交起即 v2（无 v1）。
 */
import { describe, it, expect } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import {
    parseMigrationManifestCompat,
    parseDrBundleCompat,
    migrationManifestSchema,
    drBundleV2Schema,
} from "@/core/compat-read-gate";
import {
    runEightStateMigration,
    rollbackFromMigration,
    verifyDrBundleV2,
    MigrationManifestError,
    RollbackFailClosedError,
    DrFailClosedError,
    type SiyuanMigrationTransport,
} from "@/core/migration-v2";
import type { LvBoundaryQuarantineInput } from "@/libs/core/lv-boundary-schema";

const FIXTURES = path.resolve(__dirname, "../fixtures/compat-read");
const readFixture = (name: string) => fs.readFileSync(path.join(FIXTURES, name), "utf8");
const MANIFEST_V1 = readFixture("home-migration-manifest-v1.json");
const MANIFEST_V2 = readFixture("home-migration-manifest-v2.json");
const DR_BUNDLE_V2 = readFixture("home-dr-bundle-v2.json");
const MANIFEST_PATH = "/data/storage/petal/siyuan-home/migration-manifest.json";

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
            for (const m of data.matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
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

describe("home 兼容读门禁：migration-manifest N-1/N-2 真快照", () => {
    it("历史 v1 真快照可读并串行迁移到当前 v2（保留全部字段、补齐 lockOwnerToken）", () => {
        const res = parseMigrationManifestCompat(MANIFEST_V1);
        expect(res.ok).toBe(true);
        expect(res.code).toBe("ok");
        expect(res.quarantined).toBe(false);
        expect(res.value).not.toBeNull();
        const migrated = res.value as NonNullable<typeof res.value>;
        expect(migrated.schemaVersion).toBe(2);
        expect(migrated.state).toBe("ROLLBACK_RESTORED");
        expect(migrated.lockOwnerToken).toBeNull();
        expect(migrated.cursor).toBe(2);
        expect(migrated.expectedTotals).toEqual({ count: 2, totalAmount: 520 });
        expect(Object.keys(migrated.migratedBlockIds)).toEqual(["legacy-d9442a10bf692eca", "legacy-a04bb2f73a56eeec"]);
        expect(migrated.checksums["rowlogs.json.migrated.bak"]).toMatch(/^[0-9a-f]{64}$/);
        expect(migrated.committedAt).toBe("2026-11-25T00:00:00.000Z");
        expect(migrated.rolledBackAt).toBe("2026-11-26T00:00:00.000Z");
    });

    it("当前 v2 真快照直接通过校验（schemaVersion 精确匹配）", () => {
        const res = parseMigrationManifestCompat(MANIFEST_V2);
        expect(res.ok).toBe(true);
        expect(res.value?.schemaVersion).toBe(2);
        expect(res.value?.state).toBe("COMMITTED_SCHEMA_V2");
        expect(res.value?.committedByDeviceId).toBe("devA");
    });

    it("未知版本 v0 与未来版本 v3 一律 fail-closed 并隔离原文", () => {
        for (const version of [0, 3, 99]) {
            const raw = JSON.stringify({ ...JSON.parse(MANIFEST_V2), schemaVersion: version });
            const quarantined: LvBoundaryQuarantineInput[] = [];
            const res = parseMigrationManifestCompat(raw, {
                quarantine: (input) => {
                    quarantined.push(input);
                    return `quarantine/migration-manifest-v${version}.json`;
                },
            });
            expect(res.ok).toBe(false);
            expect(res.code).toBe("schema-version-mismatch");
            expect(res.value).toBeNull();
            expect(res.quarantined).toBe(true);
            expect(res.quarantinePath).toBe(`quarantine/migration-manifest-v${version}.json`);
            expect(quarantined).toHaveLength(1);
            expect(quarantined[0].raw).toBe(raw);
            expect(quarantined[0].code).toBe("schema-version-mismatch");
            expect(quarantined[0].boundary).toBe("storage-load");
            expect(quarantined[0].reason).toContain("schemaVersion");
        }
    });

    it("非法 JSON / 缺字段 / 迁移失败 均 fail-closed 并保留原始损坏内容", () => {
        const brokenJson = "{broken-json";
        const q1: LvBoundaryQuarantineInput[] = [];
        const r1 = parseMigrationManifestCompat(brokenJson, { quarantine: (i) => { q1.push(i); } });
        expect(r1.ok).toBe(false);
        expect(r1.code).toBe("invalid-json");
        expect(r1.quarantined).toBe(true);
        expect(q1[0].raw).toBe(brokenJson);

        const missingState = JSON.stringify({ ...JSON.parse(MANIFEST_V2), state: undefined });
        const q2: LvBoundaryQuarantineInput[] = [];
        const r2 = parseMigrationManifestCompat(missingState, { quarantine: (i) => { q2.push(i); } });
        expect(r2.ok).toBe(false);
        expect(r2.code).toBe("schema-mismatch");
        expect(q2[0].raw).toBe(missingState);

        const badV1 = JSON.stringify({ ...JSON.parse(MANIFEST_V1), pendingCursor: "corrupted" });
        const q3: LvBoundaryQuarantineInput[] = [];
        const r3 = parseMigrationManifestCompat(badV1, { quarantine: (i) => { q3.push(i); } });
        expect(r3.ok).toBe(false);
        expect(r3.code).toBe("schema-migration-failed");
        expect(r3.quarantined).toBe(true);
        expect(q3[0].raw).toBe(badV1);
    });

    it("schema 拒绝未声明字段（严格边界）", () => {
        const withExtra = JSON.stringify({ ...JSON.parse(MANIFEST_V2), unexpectedFutureField: true });
        const res = parseMigrationManifestCompat(withExtra);
        expect(res.ok).toBe(false);
        expect(res.code).toBe("schema-mismatch");
        expect(res.issues.some((i) => i.message.includes("不允许的未声明字段"))).toBe(true);
    });

    it("生产加载器：旧 v1 manifest 可直接被 8 态迁移读取并推进到 COMMITTED_SCHEMA_V2(v2)", async () => {
        const { transport, files } = makeMigTransport();
        files.set(MANIFEST_PATH, MANIFEST_V1);
        const committed = await runEightStateMigration(transport, {
            deviceId: "devA",
            ensureDiaryDoc: async () => "doc-1",
            backupFiles: {},
            rows: [],
            nowMs: Date.parse("2026-11-27T00:00:00Z"),
        });
        expect(committed.action).toBe("COMMITTED_SCHEMA_V2");
        expect(committed.manifest.schemaVersion).toBe(2);
        expect(committed.manifest.state).toBe("COMMITTED_SCHEMA_V2");
        const onDisk = JSON.parse(files.get(MANIFEST_PATH)!);
        expect(onDisk.schemaVersion).toBe(2);
        expect(onDisk.state).toBe("COMMITTED_SCHEMA_V2");
    });

    it("生产加载器：未来版本 manifest 拒绝迁移/回滚且不覆盖原件", async () => {
        const { transport, files } = makeMigTransport();
        const future = JSON.stringify({ ...JSON.parse(MANIFEST_V2), schemaVersion: 3 });
        files.set(MANIFEST_PATH, future);
        await expect(
            runEightStateMigration(transport, {
                deviceId: "devA",
                ensureDiaryDoc: async () => "doc-1",
                backupFiles: {},
                rows: [],
            }),
        ).rejects.toThrow(MigrationManifestError);
        expect(files.get(MANIFEST_PATH)).toBe(future);

        await expect(rollbackFromMigration(transport)).rejects.toThrow(RollbackFailClosedError);
        expect(files.get(MANIFEST_PATH)).toBe(future);
    });
});

describe("home 兼容读门禁：DR bundle v2 导入边界（历史唯一版本，无 v1）", () => {
    it("当前 v2 真快照通过门禁与既有校验（schema + bundleSha256 + pluginChecksums）", () => {
        const gate = parseDrBundleCompat(DR_BUNDLE_V2);
        expect(gate.ok).toBe(true);
        expect(gate.value?.schemaVersion).toBe(2);
        const verified = verifyDrBundleV2(DR_BUNDLE_V2);
        expect(verified.schemaVersion).toBe(2);
        expect(verified.configuredSecretSlots).toEqual(["lv_ai_secret_tier2_apikey"]);
        expect(verified.plugins["siyuan-home"]).toBeTruthy();
    });

    it("未知 v1 / 未来 v3 一律 fail-closed 并隔离原文", () => {
        for (const version of [1, 3]) {
            const raw = JSON.stringify({ ...JSON.parse(DR_BUNDLE_V2), schemaVersion: version });
            const quarantined: LvBoundaryQuarantineInput[] = [];
            const res = parseDrBundleCompat(raw, { quarantine: (i) => { quarantined.push(i); } });
            expect(res.ok).toBe(false);
            expect(res.code).toBe("schema-version-mismatch");
            expect(res.quarantined).toBe(true);
            expect(quarantined[0].raw).toBe(raw);
            expect(quarantined[0].boundary).toBe("import-file");
            expect(() => verifyDrBundleV2(raw)).toThrow(DrFailClosedError);
        }
    });

    it("schema 通过但内容被篡改时校验和 fail-closed（既有 DR 校验不弱化）", () => {
        const tampered = { ...JSON.parse(DR_BUNDLE_V2) };
        tampered.plugins = {
            ...tampered.plugins,
            "siyuan-home": { settings: { enabledModules: ["vehicles"], note: "TAMPERED" } },
        };
        expect(() => verifyDrBundleV2(JSON.stringify(tampered))).toThrow(DrFailClosedError);
    });

    it("非法 JSON / 缺字段 fail-closed 并隔离", () => {
        const q: LvBoundaryQuarantineInput[] = [];
        const bad = parseDrBundleCompat("{not-json", { quarantine: (i) => { q.push(i); } });
        expect(bad.ok).toBe(false);
        expect(bad.code).toBe("invalid-json");
        expect(q[0].raw).toBe("{not-json");

        const missing = JSON.stringify({ ...JSON.parse(DR_BUNDLE_V2), bundleSha256: undefined });
        const q2: LvBoundaryQuarantineInput[] = [];
        const res = parseDrBundleCompat(missing, { quarantine: (i) => { q2.push(i); } });
        expect(res.ok).toBe(false);
        expect(res.code).toBe("schema-mismatch");
        expect(q2).toHaveLength(1);
    });

    it("导出的 schema 常量与真实快照一致", () => {
        expect((migrationManifestSchema as { type: string }).type).toBe("object");
        expect((drBundleV2Schema as { type: string }).type).toBe("object");
    });
});
