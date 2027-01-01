/**
 * 小驴管家 · 持久化边界兼容读门禁（四原语第二批 · kit #99）
 *
 * 把仓内带 schemaVersion 的高危 JSON 边界统一交给 `@/libs/core/lv-boundary-schema`：
 * - migration-manifest.json：v1 → v2 串行迁移（compatVersions=[1] + migrate），当前写 v2；
 *   未知版本、未来版本、迁移失败与畸形结构一律 fail-closed（隔离/报错），不覆盖原件。
 * - xiaolv-dr-bundle-v2.json / DR 导入：v2 是仓内全部历史中唯一存在的 DR 导出格式
 *   （git 历史无 v1）；v1 视为未知版本 fail-closed，未来 v3 同样 fail-closed。
 *
 * 历史版本事实来源：
 * - manifest v1：初始 8 态迁移（commit 64bd173c）默认 IDLE / 回滚 ROLLBACK_RESTORED 写
 *   schemaVersion: 1，字段无 lockOwnerToken，pendingCursor 无 candidates；
 * - manifest v2：提交态 COMMITTED_SCHEMA_V2 写 schemaVersion: 2（当前版本）；
 * - DR bundle：自初始提交起即为 DrBundleV2(schemaVersion: 2)，无历史 v1。
 */
import {
    parseLvBoundaryJson,
    type LvBoundaryParseResult,
    type LvBoundaryQuarantine,
    type LvSchema,
} from "@/libs/core/lv-boundary-schema";
import type { DrBundleV2, MigrationManifest, MigrationState } from "./migration-v2";

export const MIGRATION_MANIFEST_EXPECTED_SCHEMA_VERSION = 2;
export const MIGRATION_MANIFEST_COMPAT_VERSIONS = [1] as const;
export const DR_BUNDLE_EXPECTED_SCHEMA_VERSION = 2;
export const DR_BUNDLE_COMPAT_VERSIONS = [] as const;

const MIGRATION_STATES: readonly MigrationState[] = [
    "IDLE",
    "PREFLIGHT_LOCK_CHECK",
    "BACKUP_CREATED",
    "DRY_RUN_PREVIEWED",
    "MIGRATING_CHUNK",
    "VERIFIED",
    "COMMITTED_SCHEMA_V2",
    "ROLLBACK_RESTORED",
];

const stringRecordSchema: LvSchema = {
    type: "object",
    additionalProperties: { type: "string" },
};

const pendingCursorSchema: LvSchema = {
    type: "object",
    nullable: true,
    required: ["start", "end", "deterministicIds"],
    properties: {
        start: { type: "number", integer: true, min: 0 },
        end: { type: "number", integer: true, min: 0 },
        deterministicIds: { type: "array", items: { type: "string" } },
        candidates: {
            type: "array",
            items: {
                type: "object",
                required: ["eventId", "blockId", "textHash"],
                properties: {
                    eventId: { type: "string" },
                    blockId: { type: "string" },
                    textHash: { type: "string" },
                },
                additionalProperties: false,
            },
        },
    },
    additionalProperties: false,
};

export const migrationManifestSchema: LvSchema = {
    type: "object",
    required: [
        "schemaVersion",
        "state",
        "lockOwnerDeviceId",
        "lockLeaseExpiresAt",
        "cursor",
        "migratedBlockIds",
        "migratedBlockHashes",
        "checksums",
        "expectedTotals",
    ],
    properties: {
        schemaVersion: { type: "literal", value: MIGRATION_MANIFEST_EXPECTED_SCHEMA_VERSION },
        state: { type: "enum", values: MIGRATION_STATES },
        lockOwnerDeviceId: { type: "string", nullable: true },
        lockOwnerToken: { type: "string", nullable: true },
        lockLeaseExpiresAt: { type: "number" },
        cursor: { type: "number", integer: true, min: 0 },
        pendingCursor: pendingCursorSchema,
        migratedBlockIds: stringRecordSchema,
        migratedBlockHashes: stringRecordSchema,
        checksums: stringRecordSchema,
        expectedTotals: {
            type: "object",
            required: ["count", "totalAmount"],
            properties: {
                count: { type: "number", integer: true, min: 0 },
                totalAmount: { type: "number" },
            },
            additionalProperties: false,
        },
        committedByDeviceId: { type: "string" },
        committedAt: { type: "string" },
        rolledBackAt: { type: "string" },
    },
    additionalProperties: false,
};

/**
 * manifest v1 → v2 串行迁移：
 * v1 历史结构无 lockOwnerToken，且 pendingCursor 无 candidates；其余字段原样保留，
 * 版本号由 parseLvBoundaryJson 在逐级迁移后写入 v2。
 */
export function migrateMigrationManifestV1ToV2(fromVersion: number, value: unknown): Record<string, unknown> {
    if (fromVersion !== 1) {
        throw new Error(`unsupported migration-manifest source version v${fromVersion}`);
    }
    if (!value || typeof value !== "object" || Array.isArray(value)) {
        throw new TypeError("migration-manifest v1 value must be an object");
    }
    const source = value as Record<string, unknown>;
    if (source.pendingCursor != null && (typeof source.pendingCursor !== "object" || Array.isArray(source.pendingCursor))) {
        throw new TypeError("migration-manifest v1 pendingCursor must be an object or null");
    }
    return {
        ...source,
        schemaVersion: 2,
        lockOwnerToken: source.lockOwnerToken ?? null,
    };
}

export interface CompatGateOptions {
    source?: string;
    quarantine?: LvBoundaryQuarantine;
}

/** migration-manifest.json 兼容读门禁；v1 串行迁移到 v2，未知/未来版本 fail-closed */
export function parseMigrationManifestCompat(
    rawJson: string,
    options: CompatGateOptions = {},
): LvBoundaryParseResult<MigrationManifest> {
    return parseLvBoundaryJson<MigrationManifest>(rawJson, {
        boundary: "storage-load",
        source: options.source ?? "migration-manifest.json",
        schema: migrationManifestSchema,
        expectedSchemaVersion: MIGRATION_MANIFEST_EXPECTED_SCHEMA_VERSION,
        compatVersions: MIGRATION_MANIFEST_COMPAT_VERSIONS,
        migrate: migrateMigrationManifestV1ToV2,
        quarantine: options.quarantine,
    });
}

export const drBundleV2Schema: LvSchema = {
    type: "object",
    required: [
        "schemaVersion",
        "exportedAt",
        "configuredSecretSlots",
        "pluginChecksums",
        "refMapDigest",
        "plugins",
        "bundleSha256",
    ],
    properties: {
        schemaVersion: { type: "literal", value: DR_BUNDLE_EXPECTED_SCHEMA_VERSION },
        exportedAt: { type: "string", minLength: 1 },
        configuredSecretSlots: { type: "array", items: { type: "string" } },
        pluginChecksums: { type: "object", additionalProperties: { type: "string" } },
        refMapDigest: { type: "string" },
        plugins: { type: "object", additionalProperties: true },
        bundleSha256: { type: "string", pattern: /^[0-9a-f]{64}$/ },
    },
    additionalProperties: false,
};

/** DR 导入兼容读门禁；history 中仅存在 v2，v1/未来版本一律 fail-closed */
export function parseDrBundleCompat(
    rawJson: string,
    options: CompatGateOptions = {},
): LvBoundaryParseResult<DrBundleV2> {
    return parseLvBoundaryJson<DrBundleV2>(rawJson, {
        boundary: "import-file",
        source: options.source ?? "xiaolv-dr-bundle-v2.json",
        schema: drBundleV2Schema,
        expectedSchemaVersion: DR_BUNDLE_EXPECTED_SCHEMA_VERSION,
        compatVersions: DR_BUNDLE_COMPAT_VERSIONS,
        quarantine: options.quarantine,
    });
}
