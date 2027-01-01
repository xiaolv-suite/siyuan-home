// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-boundary-schema.ts by sync-kit --emit-lock.
/**
 * 轻量边界 Schema Validator（T-W3-02）
 *
 * 面向四类高风险 JSON 边界：跨插件配置（cross-plugin-config）、AI 返回（ai-response）、
 * 本地存储加载（storage-load）与导入文件（import-file）。能力刻意保持轻量：
 * - 声明式 schema 校验（string/number/boolean/array/object/enum/literal/union/unknown）；
 * - 可选顶层 `schemaVersion` 精确匹配；提供 `compatVersions` + `migrate(fromVersion, value)`
 *   时按版本号逐级串行升级到 `expectedSchemaVersion`（未知/未来/无法迁移的版本一律 fail-closed）；
 * - 解析/校验/迁移失败时可调用隔离回调，由调用方把原文转存 quarantine 备份（原件不丢、fail-closed）；
 * - 纯 TS、零 Node / DOM 依赖，可在插件前端、内核与单测中复用。
 */

export type LvBoundaryKind = "cross-plugin-config" | "ai-response" | "storage-load" | "import-file";

export const LV_BOUNDARY_KINDS: readonly LvBoundaryKind[] = [
    "cross-plugin-config",
    "ai-response",
    "storage-load",
    "import-file",
];

interface LvSchemaBase {
    optional?: boolean;
    nullable?: boolean;
}

export interface LvSchemaString extends LvSchemaBase {
    type: "string";
    minLength?: number;
    maxLength?: number;
    pattern?: RegExp;
}

export interface LvSchemaNumber extends LvSchemaBase {
    type: "number";
    integer?: boolean;
    min?: number;
    max?: number;
}

export interface LvSchemaBoolean extends LvSchemaBase {
    type: "boolean";
}

export interface LvSchemaUnknown extends LvSchemaBase {
    type: "unknown";
}

export interface LvSchemaArray extends LvSchemaBase {
    type: "array";
    items?: LvSchema;
    minItems?: number;
    maxItems?: number;
}

export interface LvSchemaObject extends LvSchemaBase {
    type: "object";
    properties?: Readonly<Record<string, LvSchema>>;
    required?: readonly string[];
    /** 默认 false：声明 properties 后拒绝未声明字段；设为 true 或子 schema 可显式放开。 */
    additionalProperties?: boolean | LvSchema;
}

export interface LvSchemaEnum extends LvSchemaBase {
    type: "enum";
    values: readonly (string | number | boolean | null)[];
}

export interface LvSchemaLiteral extends LvSchemaBase {
    type: "literal";
    value: string | number | boolean | null;
}

export interface LvSchemaUnion extends LvSchemaBase {
    type: "union";
    anyOf: readonly LvSchema[];
}

export type LvSchema =
    | LvSchemaString
    | LvSchemaNumber
    | LvSchemaBoolean
    | LvSchemaUnknown
    | LvSchemaArray
    | LvSchemaObject
    | LvSchemaEnum
    | LvSchemaLiteral
    | LvSchemaUnion;

export interface LvSchemaIssue {
    path: string;
    message: string;
}

export interface LvSchemaValidationOptions {
    maxDepth?: number;
}

export interface LvSchemaValidationResult<T = unknown> {
    ok: boolean;
    value: T | null;
    issues: LvSchemaIssue[];
}

export type LvBoundaryFailureCode =
    | "invalid-json"
    | "schema-mismatch"
    | "schema-version-mismatch"
    | "schema-migration-failed";
export type LvBoundaryResultCode = "ok" | "empty" | LvBoundaryFailureCode;

/**
 * 兼容读迁移函数：把 `fromVersion` 的已解析值升级为 `fromVersion + 1` 并返回新值（必须返回 object）。
 * 解析器按版本号逐级调用，直到 `expectedSchemaVersion`。
 */
export type LvBoundaryMigrator = (fromVersion: number, value: unknown) => unknown;

export interface LvBoundaryQuarantineInput {
    boundary: LvBoundaryKind;
    source: string;
    raw: string;
    code: LvBoundaryFailureCode;
    reason: string;
    issues: readonly LvSchemaIssue[];
}

/** 返回隔离备份落盘路径（可选）；抛错会被记录在 `quarantineError`，不覆盖原始失败结果。 */
export type LvBoundaryQuarantine = (input: LvBoundaryQuarantineInput) => string | null | void;

export interface LvBoundaryParseOptions {
    boundary: LvBoundaryKind;
    schema: LvSchema;
    source?: string;
    expectedSchemaVersion?: number;
    schemaVersionField?: string;
    /**
     * 可兼容读取并迁移到 `expectedSchemaVersion` 的旧版本列表（整数）。
     * 实际版本低于期望版本且命中列表时，要求提供 `migrate` 并逐级串行升级；
     * 未命中（未知版本）或高于期望（未来版本）一律 fail-closed 并隔离。
     */
    compatVersions?: readonly number[];
    /** 将 `fromVersion` 的值升级为 `fromVersion + 1`；必须返回 object，否则 fail-closed。 */
    migrate?: LvBoundaryMigrator;
    quarantine?: LvBoundaryQuarantine;
    maxDepth?: number;
}

export interface LvBoundaryParseResult<T = unknown> {
    ok: boolean;
    code: LvBoundaryResultCode;
    value: T | null;
    issues: LvSchemaIssue[];
    error: string;
    quarantined: boolean;
    quarantinePath: string;
    quarantineError: string;
}

export type LvBoundaryWrapperOptions = Omit<LvBoundaryParseOptions, "boundary" | "schema">;

const DEFAULT_MAX_DEPTH = 64;

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function errorMessage(error: unknown): string {
    return error instanceof Error ? error.message : String(error);
}

function issuePath(path: string, key?: string | number): string {
    const root = path || "$";
    if (key === undefined) return root;
    return typeof key === "number" ? `${root}[${key}]` : `${root}.${key}`;
}

function pushIssue(issues: LvSchemaIssue[], path: string, message: string): void {
    issues.push({ path: path || "$", message });
}

function validateValue(
    value: unknown,
    schema: LvSchema,
    path: string,
    issues: LvSchemaIssue[],
    depth: number,
    maxDepth: number,
): void {
    if (depth > maxDepth) {
        pushIssue(issues, path, `嵌套深度超过上限 ${maxDepth}`);
        return;
    }
    if (value === null) {
        if (!schema.nullable) pushIssue(issues, path, "不允许为 null");
        return;
    }
    if (value === undefined) {
        pushIssue(issues, path, "值缺失（JSON 不允许 undefined）");
        return;
    }

    switch (schema.type) {
        case "unknown":
            return;
        case "string": {
            if (typeof value !== "string") {
                pushIssue(issues, path, "应为 string");
                return;
            }
            if (schema.minLength !== undefined && value.length < schema.minLength) {
                pushIssue(issues, path, `字符串长度应 ≥ ${schema.minLength}`);
            }
            if (schema.maxLength !== undefined && value.length > schema.maxLength) {
                pushIssue(issues, path, `字符串长度应 ≤ ${schema.maxLength}`);
            }
            if (schema.pattern) {
                if (schema.pattern.global || schema.pattern.sticky) schema.pattern.lastIndex = 0;
                if (!schema.pattern.test(value)) pushIssue(issues, path, "字符串不匹配 pattern");
            }
            return;
        }
        case "number": {
            if (typeof value !== "number" || !Number.isFinite(value)) {
                pushIssue(issues, path, "应为有限 number");
                return;
            }
            if (schema.integer && !Number.isInteger(value)) pushIssue(issues, path, "应为整数");
            if (schema.min !== undefined && value < schema.min) pushIssue(issues, path, `数值应 ≥ ${schema.min}`);
            if (schema.max !== undefined && value > schema.max) pushIssue(issues, path, `数值应 ≤ ${schema.max}`);
            return;
        }
        case "boolean": {
            if (typeof value !== "boolean") pushIssue(issues, path, "应为 boolean");
            return;
        }
        case "array": {
            if (!Array.isArray(value)) {
                pushIssue(issues, path, "应为 array");
                return;
            }
            if (schema.minItems !== undefined && value.length < schema.minItems) {
                pushIssue(issues, path, `数组长度应 ≥ ${schema.minItems}`);
            }
            if (schema.maxItems !== undefined && value.length > schema.maxItems) {
                pushIssue(issues, path, `数组长度应 ≤ ${schema.maxItems}`);
            }
            if (schema.items) {
                for (let i = 0; i < value.length; i += 1) {
                    validateValue(value[i], schema.items, issuePath(path, i), issues, depth + 1, maxDepth);
                }
            }
            return;
        }
        case "object": {
            if (!isPlainObject(value)) {
                pushIssue(issues, path, "应为 object");
                return;
            }
            const hasDeclaredProperties = schema.properties !== undefined;
            const properties = schema.properties || {};
            const required = new Set(schema.required || []);
            for (const key of required) {
                if (!Object.prototype.hasOwnProperty.call(value, key) || value[key] === undefined) {
                    pushIssue(issues, issuePath(path, key), "缺少必填字段");
                }
            }
            for (const [key, propValue] of Object.entries(value)) {
                const declared = Object.prototype.hasOwnProperty.call(properties, key) ? properties[key] : undefined;
                if (declared) {
                    if (propValue === undefined) {
                        if (required.has(key)) pushIssue(issues, issuePath(path, key), "字段值缺失");
                    } else {
                        validateValue(propValue, declared, issuePath(path, key), issues, depth + 1, maxDepth);
                    }
                    continue;
                }
                const additional = schema.additionalProperties;
                if (additional === false || (additional === undefined && hasDeclaredProperties)) {
                    pushIssue(issues, issuePath(path, key), "不允许的未声明字段");
                } else if (typeof additional === "object") {
                    validateValue(propValue, additional, issuePath(path, key), issues, depth + 1, maxDepth);
                }
            }
            return;
        }
        case "enum": {
            if (!schema.values.some((candidate) => Object.is(candidate, value))) {
                pushIssue(issues, path, `值不在枚举范围 ${JSON.stringify(schema.values)}`);
            }
            return;
        }
        case "literal": {
            if (!Object.is(schema.value, value)) {
                pushIssue(issues, path, `应等于 ${JSON.stringify(schema.value)}`);
            }
            return;
        }
        case "union": {
            const matched = schema.anyOf.some((candidate) => {
                const probe: LvSchemaIssue[] = [];
                validateValue(value, candidate, path, probe, depth, maxDepth);
                return probe.length === 0;
            });
            if (!matched) pushIssue(issues, path, "不匹配任一联合类型");
            return;
        }
        default: {
            const neverSchema: never = schema;
            void neverSchema;
            pushIssue(issues, path, "未知 schema 类型");
        }
    }
}

export function validateLvSchema<T = unknown>(
    value: unknown,
    schema: LvSchema,
    options: LvSchemaValidationOptions = {},
): LvSchemaValidationResult<T> {
    const maxDepth = Number.isFinite(options.maxDepth) && (options.maxDepth as number) > 0
        ? Math.floor(options.maxDepth as number)
        : DEFAULT_MAX_DEPTH;
    const issues: LvSchemaIssue[] = [];
    validateValue(value, schema, "$", issues, 0, maxDepth);
    return {
        ok: issues.length === 0,
        value: issues.length === 0 ? (value as T) : null,
        issues,
    };
}

export function parseLvBoundaryJson<T = unknown>(
    raw: unknown,
    options: LvBoundaryParseOptions,
): LvBoundaryParseResult<T> {
    if (!options || typeof options !== "object" || !options.schema) {
        throw new TypeError("parseLvBoundaryJson: options.schema is required");
    }
    if (!LV_BOUNDARY_KINDS.includes(options.boundary)) {
        throw new TypeError(`parseLvBoundaryJson: unknown boundary ${String((options as { boundary?: unknown }).boundary)}`);
    }
    const boundary = options.boundary;
    const source = String(options.source || boundary);

    const emptyResult = (): LvBoundaryParseResult<T> => ({
        ok: false,
        code: "empty",
        value: null,
        issues: [],
        error: "empty input",
        quarantined: false,
        quarantinePath: "",
        quarantineError: "",
    });
    if (raw === undefined || raw === null || (typeof raw === "string" && raw.trim() === "")) {
        return emptyResult();
    }
    const rawText = typeof raw === "string" ? raw : String(raw);
    if (typeof raw !== "string") {
        return failure<T>(
            "invalid-json",
            "raw input must be a JSON string",
            [{ path: "$", message: "raw input must be a JSON string" }],
            rawText,
            boundary,
            source,
            options.quarantine,
        );
    }

    let parsed: unknown;
    try {
        parsed = JSON.parse(rawText);
    } catch (error) {
        return failure<T>(
            "invalid-json",
            `JSON 解析失败：${errorMessage(error)}`,
            [{ path: "$", message: "invalid JSON" }],
            rawText,
            boundary,
            source,
            options.quarantine,
        );
    }

    if (options.expectedSchemaVersion !== undefined) {
        const field = options.schemaVersionField || "schemaVersion";
        const expectedVersion = options.expectedSchemaVersion;
        if (!isPlainObject(parsed)) {
            const versionIssue: LvSchemaIssue[] = [];
            pushIssue(versionIssue, "$", `顶层应为 object 以读取 ${field}=${expectedVersion}`);
            return failure<T>(
                "schema-version-mismatch",
                versionIssue.map((item) => `${item.path} ${item.message}`).join("; "),
                versionIssue,
                rawText,
                boundary,
                source,
                options.quarantine,
            );
        }
        let parsedRecord: Record<string, unknown> = parsed;
        const actual = parsedRecord[field];
        if (actual !== expectedVersion) {
            const mismatchIssue = (message: string): LvBoundaryParseResult<T> => {
                const versionIssue: LvSchemaIssue[] = [];
                pushIssue(versionIssue, issuePath("$", field), message);
                return failure<T>(
                    "schema-version-mismatch",
                    versionIssue.map((item) => `${item.path} ${item.message}`).join("; "),
                    versionIssue,
                    rawText,
                    boundary,
                    source,
                    options.quarantine,
                );
            };
            const migrationFailure = (message: string): LvBoundaryParseResult<T> => {
                const migrationIssues: LvSchemaIssue[] = [];
                pushIssue(migrationIssues, issuePath("$", field), message);
                return failure<T>(
                    "schema-migration-failed",
                    migrationIssues.map((item) => `${item.path} ${item.message}`).join("; "),
                    migrationIssues,
                    rawText,
                    boundary,
                    source,
                    options.quarantine,
                );
            };
            if (typeof actual !== "number" || !Number.isInteger(actual)) {
                return mismatchIssue(`schemaVersion 不合法：期望整数 ${expectedVersion}，实际 ${JSON.stringify(actual)}`);
            }
            if (actual > expectedVersion) {
                return mismatchIssue(
                    `schemaVersion 高于当前支持版本（未来版本 fail-closed）：期望 ${expectedVersion}，实际 ${JSON.stringify(actual)}`,
                );
            }
            const compatVersions = new Set<number>(
                Array.isArray(options.compatVersions)
                    ? options.compatVersions.filter((v): v is number => typeof v === "number" && Number.isInteger(v))
                    : [],
            );
            if (!compatVersions.has(actual)) {
                return mismatchIssue(
                    `schemaVersion 不匹配且不在兼容版本列表：期望 ${expectedVersion}，实际 ${JSON.stringify(actual)}`,
                );
            }
            if (typeof options.migrate !== "function") {
                return migrationFailure(
                    `schemaVersion ${actual} 在 compatVersions 中，但未提供 migrate(fromVersion, value)，拒绝读取`,
                );
            }
            let currentVersion = actual;
            let currentValue: unknown = parsedRecord;
            while (currentVersion < expectedVersion) {
                if (!compatVersions.has(currentVersion)) {
                    return mismatchIssue(
                        `schemaVersion 兼容链在 v${currentVersion} 中断（compatVersions 未覆盖该版本），拒绝读取`,
                    );
                }
                let migrated: unknown;
                try {
                    migrated = options.migrate(currentVersion, currentValue);
                } catch (error) {
                    return migrationFailure(`schemaVersion v${currentVersion} 迁移失败：${errorMessage(error)}`);
                }
                if (!isPlainObject(migrated)) {
                    return migrationFailure(`schemaVersion v${currentVersion} 迁移结果必须为 object`);
                }
                const nextVersion = currentVersion + 1;
                try {
                    migrated[field] = nextVersion;
                } catch (error) {
                    return migrationFailure(`schemaVersion v${currentVersion} 迁移结果无法写入版本号：${errorMessage(error)}`);
                }
                currentValue = migrated;
                currentVersion = nextVersion;
            }
            parsedRecord = currentValue as Record<string, unknown>;
        }
        parsed = parsedRecord;
    }

    const validation = validateLvSchema<T>(parsed, options.schema, { maxDepth: options.maxDepth });
    if (!validation.ok) {
        return failure<T>(
            "schema-mismatch",
            validation.issues.map((item) => `${item.path} ${item.message}`).join("; "),
            validation.issues,
            rawText,
            boundary,
            source,
            options.quarantine,
        );
    }
    return {
        ok: true,
        code: "ok",
        value: validation.value,
        issues: [],
        error: "",
        quarantined: false,
        quarantinePath: "",
        quarantineError: "",
    };
}

function failure<T = unknown>(
    code: LvBoundaryFailureCode,
    reason: string,
    issues: LvSchemaIssue[],
    raw: string,
    boundary: LvBoundaryKind,
    source: string,
    quarantine?: LvBoundaryQuarantine,
): LvBoundaryParseResult<T> {
    let quarantined = false;
    let quarantinePath = "";
    let quarantineError = "";
    if (typeof quarantine === "function") {
        try {
            const result = quarantine({ boundary, source, raw, code, reason, issues });
            quarantined = true;
            if (typeof result === "string") quarantinePath = result;
        } catch (error) {
            quarantineError = errorMessage(error);
        }
    }
    return {
        ok: false,
        code,
        value: null,
        issues,
        error: reason,
        quarantined,
        quarantinePath,
        quarantineError,
    };
}

export function parseLvConfigBoundary<T = unknown>(
    raw: unknown,
    schema: LvSchema,
    options: LvBoundaryWrapperOptions = {},
): LvBoundaryParseResult<T> {
    return parseLvBoundaryJson<T>(raw, { ...options, boundary: "cross-plugin-config", schema });
}

export function parseLvAiBoundary<T = unknown>(
    raw: unknown,
    schema: LvSchema,
    options: LvBoundaryWrapperOptions = {},
): LvBoundaryParseResult<T> {
    return parseLvBoundaryJson<T>(raw, { ...options, boundary: "ai-response", schema });
}

export function parseLvStorageBoundary<T = unknown>(
    raw: unknown,
    schema: LvSchema,
    options: LvBoundaryWrapperOptions = {},
): LvBoundaryParseResult<T> {
    return parseLvBoundaryJson<T>(raw, { ...options, boundary: "storage-load", schema });
}

export function parseLvImportBoundary<T = unknown>(
    raw: unknown,
    schema: LvSchema,
    options: LvBoundaryWrapperOptions = {},
): LvBoundaryParseResult<T> {
    return parseLvBoundaryJson<T>(raw, { ...options, boundary: "import-file", schema });
}

export default parseLvBoundaryJson;
