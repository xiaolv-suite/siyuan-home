/**
 * T-W4-07 PR4：把插件对内核端点的假设钉在共享契约快照上。
 * 契约来源：根仓 xiaolv-ecosystem-workspace/rules/kernel-endpoint-contract.json
 * （schema xiaolv-kernel-endpoint-contract/v1，siyuan kernel 3.9.0 / tag v3.9.0）。
 * 本仓 tests/fixtures/siyuan-api-contract.json 是该共享契约的封条快照（逐字节一致）。
 * 读取优先级：XIAOLV_KERNEL_CONTRACT_FILE > monorepo/兄弟仓根仓相对路径 > 仓内快照。
 * 找到根仓 scripts/api-contract-probe.mjs 时直接复用根仓导出函数；独立 CI 无根仓
 * checkout 时回退到 scripts/kernel-contract-probe.cjs 的同口径纯函数副本。
 * 边界声明：本门禁只保证"与上游契约快照一致"，不保证与用户运行时内核一致。
 */
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { describe, it, expect } from "vitest";

const require = createRequire(import.meta.url);
const ROOT = path.resolve(__dirname, "..");
const FIXTURE_PATH = path.join(ROOT, "tests/fixtures/siyuan-api-contract.json");
const localProbe = require("../scripts/kernel-contract-probe.cjs");

type ContractEndpoint = {
    path: string;
    method: string;
    body: string;
    request: { required: string[]; properties: Record<string, { required?: boolean }> };
    response: {
        successTopFields: string[];
        data: {
            kind?: string;
            fields?: string[];
            item?: { fields?: string[] };
        };
        errorCodes?: number[];
    };
};

type ContractDoc = {
    schema: string;
    source: {
        repo: string;
        kernelVersion: string;
        retrievedAt: string;
        subsetSha256: string;
    };
    promotedFrom: { repo: string; path: string };
    endpoints: ContractEndpoint[];
    nonKernel: Array<{ path: string; reason: string }>;
};

const fixture: ContractDoc = localProbe.loadKernelEndpointContract(FIXTURE_PATH);
const byPath = new Map(fixture.endpoints.map((e) => [e.path, e]));

async function importRootProbeIfAvailable(contractPath: string) {
    // 标准布局：<root>/rules/kernel-endpoint-contract.json 与 <root>/scripts/api-contract-probe.mjs。
    if (path.basename(contractPath) !== "kernel-endpoint-contract.json") return null;
    const repoRoot = path.dirname(path.dirname(contractPath));
    const probePath = path.join(repoRoot, "scripts", "api-contract-probe.mjs");
    if (!fs.existsSync(probePath)) return null;
    try {
        const mod = await import(pathToFileURL(probePath).href);
        const required = [
            "loadKernelEndpointContract",
            "verifyKernelEndpointContract",
            "computeKernelContractSubsetSha256",
            "compareKernelContractWithSchema",
        ];
        if (required.every((name) => typeof mod[name] === "function")) {
            return { ...mod, sourcePath: probePath };
        }
    } catch {
        // 根仓探针不可用（例如依赖缺失）时回退到本地同口径副本，不阻断独立 CI。
    }
    return null;
}

const ready = (async () => {
    const sharedPath = localProbe.resolveKernelContractPath({ root: ROOT });
    const rootProbe = await importRootProbeIfAvailable(sharedPath);
    const probe = rootProbe || { ...localProbe, sourcePath: path.join(ROOT, "scripts/kernel-contract-probe.cjs") };
    const sharedContract = probe.loadKernelEndpointContract(sharedPath);
    return { sharedPath, probe, sharedContract };
})();

// ── 0. 共享契约快照与根仓规则一致（CI 可无根仓，用仓内快照 + 封条复算） ──
describe("shared kernel endpoint contract fixture", () => {
    it("conforms to root schema and subsetSha256 seal", async () => {
        const { probe, sharedContract, sharedPath } = await ready;

        expect(probe.verifyKernelEndpointContract(fixture).ok).toBe(true);
        expect(fixture.schema).toBe(localProbe.KERNEL_ENDPOINT_CONTRACT_SCHEMA);
        expect(fixture.schema).toBe("xiaolv-kernel-endpoint-contract/v1");
        expect(fixture.source.repo).toBe("siyuan-note/siyuan");
        expect(fixture.source.kernelVersion).toBe("3.9.0");
        expect(fixture.source.retrievedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(fixture.promotedFrom.repo).toBe("siyuan-speed-switch");
        expect(fixture.promotedFrom.path).toBe("tests/fixtures/siyuan-api-contract.json");
        expect(fixture.endpoints.length).toBe(39);
        expect(fixture.nonKernel.length).toBe(4);
        expect(localProbe.computeKernelContractSubsetSha256(fixture.endpoints)).toBe(
            fixture.source.subsetSha256,
        );
        expect(fixture.source.subsetSha256).toBe(
            "b022f6171f4b67cb0440d1e5a64f7b05912bb1c697b320d222cbd2e6910fd285",
        );

        // 根仓覆盖或相对路径读取到的共享契约必须与本地封条快照一致。
        expect(sharedPath).toBeTruthy();
        expect(sharedContract.schema).toBe(localProbe.KERNEL_ENDPOINT_CONTRACT_SCHEMA);
        expect(probe.computeKernelContractSubsetSha256(sharedContract.endpoints)).toBe(
            sharedContract.source.subsetSha256,
        );
        expect(sharedContract.source.subsetSha256).toBe(fixture.source.subsetSha256);
        expect(sharedContract.endpoints).toEqual(fixture.endpoints);
        expect(sharedContract.nonKernel).toEqual(fixture.nonKernel);

        // 防手改负向：篡改 endpoint 字段后封条校验失败。
        const tampered = structuredClone(fixture);
        tampered.endpoints[0].method = "GET";
        const verdict = probe.verifyKernelEndpointContract(tampered);
        expect(verdict.ok).toBe(false);
        expect(verdict.issues.some((issue: string) => /fixture 被手改过/.test(issue))).toBe(true);
        expect(() => probe.loadKernelEndpointContract(path.join(ROOT, "does-not-exist.json"))).toThrow();
    });

    it("XIAOLV_KERNEL_CONTRACT_FILE override and local relative fallback resolve reproducibly", () => {
        const configured = localProbe.resolveKernelContractPath({
            root: ROOT,
            env: { XIAOLV_KERNEL_CONTRACT_FILE: FIXTURE_PATH },
        });
        expect(configured).toBe(FIXTURE_PATH);

        expect(() =>
            localProbe.resolveKernelContractPath({
                root: ROOT,
                env: { XIAOLV_KERNEL_CONTRACT_FILE: path.join(ROOT, "missing-kernel-contract.json") },
            }),
        ).toThrow(/XIAOLV_KERNEL_CONTRACT_FILE/);

        const fallback = localProbe.resolveKernelContractPath({ root: ROOT, env: {} });
        expect(fs.existsSync(fallback)).toBe(true);
        expect(localProbe.loadKernelEndpointContract(fallback).source.subsetSha256).toBe(
            fixture.source.subsetSha256,
        );
    });
});

// ── 1. src/ 里命中共享契约的 /api/ 字面量必须与登记的端点清单一一对应 ──
const REPO_CONTRACT_ENDPOINTS = [
    "/api/ai/editor/chat",
    "/api/av/renderAttributeView",
    "/api/block/appendBlock",
    "/api/block/getBlockKramdown",
    "/api/block/insertBlock",
    "/api/block/updateBlock",
    "/api/filetree/createDailyNote",
    "/api/filetree/createDocWithMd",
    "/api/notebook/lsNotebooks",
    "/api/query/sql",
];

const REPO_NON_KERNEL_LITERALS = [
    "/api/file/getFile",
    "/api/file/putFile",
];

describe("source literal coverage against shared kernel contract", () => {
    it("classifies every contract-shaped /api/ literal in src and pins repo-owned endpoints", () => {
        const literals = new Set<string>();
        const walk = (dir: string) => {
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory()) {
                    if (entry.name === "libs") continue;
                    walk(full);
                    continue;
                }
                if (!/\.(ts|js)$/.test(entry.name)) continue;
                for (const m of fs.readFileSync(full, "utf8").matchAll(/"(\/api\/[A-Za-z0-9\-/]+)"/g)) {
                    literals.add(m[1]);
                }
            }
        };
        walk(path.join(ROOT, "src"));
        expect(literals.size).toBeGreaterThanOrEqual(25);

        const endpointPaths = new Set(fixture.endpoints.map((e) => e.path));
        const nonKernelPaths = fixture.nonKernel.map((e) => e.path);
        const usedEndpoints: string[] = [];
        const usedNonKernel: string[] = [];
        for (const literal of literals) {
            if (endpointPaths.has(literal)) {
                usedEndpoints.push(literal);
                continue;
            }
            if (nonKernelPaths.includes(literal)) {
                usedNonKernel.push(literal);
                continue;
            }
            if (nonKernelPaths.some((p) => p.endsWith("/") && literal.startsWith(p))) {
                usedNonKernel.push(literal);
            }
        }

        expect([...usedEndpoints].sort()).toEqual(REPO_CONTRACT_ENDPOINTS);
        expect([...usedNonKernel].sort()).toEqual(REPO_NON_KERNEL_LITERALS);
        for (const endpoint of REPO_CONTRACT_ENDPOINTS) {
            expect(byPath.has(endpoint), `${endpoint} 不在共享契约中（可能已改名或删除）`).toBe(true);
        }
    });
});

// ── 2. 本仓命中的共享契约端点逐项事实 ──
const CONTRACT_FACTS: Array<{
    path: string;
    note: string;
    body: string;
    requestRequired?: string[];
    requestOptional?: string[];
    dataKind?: string;
    dataFieldsInclude?: string[];
    itemFieldsInclude?: string[];
    successFieldsInclude?: string[];
    successTopFields?: string[];
    errorCodesNonEmpty?: boolean;
}> = [
    {
        path: "/api/query/sql",
        note: "请求字段是 stmt，不是 query；结果受 limit/truncated 约束。",
        body: "json",
        requestRequired: ["stmt"],
        requestOptional: ["mode"],
        dataKind: "array",
        successFieldsInclude: ["limit", "truncated"],
        errorCodesNonEmpty: true,
    },
    {
        path: "/api/av/renderAttributeView",
        note: "库 ID 与块 ID 语义不同；行级投影依赖 id/viewID/pageSize。",
        body: "json",
        requestRequired: ["id"],
        requestOptional: ["blockID", "pageSize", "page", "viewID", "query"],
        dataKind: "object",
        dataFieldsInclude: ["id", "viewID", "views", "viewType"],
        errorCodesNonEmpty: true,
    },
    {
        path: "/api/block/insertBlock",
        note: "写入块必须携带 data/dataType；定位走 previousID/nextID/parentID。",
        body: "json",
        requestRequired: ["data", "dataType"],
        requestOptional: ["parentID", "previousID", "nextID"],
        dataKind: "array",
        itemFieldsInclude: ["doOperations", "timestamp", "undoOperations"],
    },
    {
        path: "/api/block/appendBlock",
        note: "追加到父块必须携带 parentID。",
        body: "json",
        requestRequired: ["data", "dataType", "parentID"],
        dataKind: "array",
        itemFieldsInclude: ["doOperations", "timestamp", "undoOperations"],
    },
    {
        path: "/api/block/updateBlock",
        note: "更新块必须携带 id。",
        body: "json",
        requestRequired: ["data", "dataType", "id"],
        requestOptional: ["lockType"],
        dataKind: "array",
        itemFieldsInclude: ["doOperations", "timestamp", "undoOperations"],
    },
    {
        path: "/api/block/getBlockKramdown",
        note: "日记信封回读依赖 data.kramdown。",
        body: "json",
        requestRequired: ["id"],
        requestOptional: ["ids", "mode", "notebook"],
        dataKind: "object",
        dataFieldsInclude: ["id", "kramdown"],
    },
    {
        path: "/api/filetree/createDocWithMd",
        note: "创建文档必须携带 notebook/path/markdown。",
        body: "json",
        requestRequired: ["markdown", "notebook", "path"],
        requestOptional: ["parentID", "id", "titleEmpty"],
        dataKind: "object",
        dataFieldsInclude: ["cleanIDs", "reason", "unsupportedIDs"],
    },
    {
        path: "/api/filetree/createDailyNote",
        note: "日记写入至少需要 notebook，可选 date/app。",
        body: "json",
        requestRequired: ["notebook"],
        requestOptional: ["app", "date", "selection"],
        dataKind: "object",
        dataFieldsInclude: ["id"],
        errorCodesNonEmpty: true,
    },
    {
        path: "/api/notebook/lsNotebooks",
        note: "笔记本列表是 legacyOptional 请求体，响应 data.notebooks。",
        body: "legacyOptional",
        requestOptional: ["flashcard"],
        dataKind: "object",
        dataFieldsInclude: ["boxDocEnabled", "notebooks"],
    },
    {
        path: "/api/ai/editor/chat",
        note: "编辑器 AI 走 structJSON + SSE 增量流，无标准 JSON data 字段。",
        body: "structJSON",
        requestOptional: [
            "action",
            "builtinRequestKey",
            "history",
            "ids",
            "input",
            "modelId",
            "reasoningEffort",
            "taskID",
        ],
        successTopFields: [],
        errorCodesNonEmpty: true,
    },
];

describe("repo-facing contract facts", () => {
    for (const fact of CONTRACT_FACTS) {
        it(`contract facts hold for ${fact.path}`, () => {
            const entry = byPath.get(fact.path);
            expect(entry, `${fact.path} 未进入契约 fixture`).toBeTruthy();
            expect(entry!.method).toBe("POST");
            expect(entry!.body).toBe(fact.body);
            for (const name of fact.requestRequired || []) {
                expect(entry!.request.required).toContain(name);
            }
            for (const name of fact.requestOptional || []) {
                const prop = entry!.request.properties[name];
                expect(prop, `${fact.path} 契约不再接受 ${name}：${fact.note}`).toBeTruthy();
                expect(prop.required).toBe(false);
            }
            if (fact.dataKind) {
                expect(entry!.response.data.kind, `${fact.path} data 顶层类型变化：${fact.note}`).toBe(
                    fact.dataKind,
                );
            }
            const itemFields =
                fact.dataKind === "array" ? entry!.response.data.item?.fields || [] : [];
            for (const name of fact.itemFieldsInclude || []) {
                expect(itemFields).toContain(name);
            }
            for (const name of fact.dataFieldsInclude || []) {
                expect(entry!.response.data.fields || []).toContain(name);
            }
            for (const name of fact.successFieldsInclude || []) {
                expect(entry!.response.successTopFields).toContain(name);
            }
            if (fact.successTopFields) {
                expect(entry!.response.successTopFields).toEqual(fact.successTopFields);
            }
            if (fact.errorCodesNonEmpty) {
                expect(entry!.response.errorCodes?.length || 0).toBeGreaterThan(0);
            }
        });
    }
});

// ── 3. 共享契约 ↔ 3.9/4.0 上游 schema 字段级 diff ──
function shapeToSchema(shape: any): any {
    if (!shape || typeof shape !== "object") return { type: "string" };
    if (shape.kind === "array") {
        return { type: "array", items: shapeToSchema(shape.item || { kind: "object" }) };
    }
    if (shape.kind === "object") {
        const props: Record<string, any> = {};
        const fields =
            Array.isArray(shape.fields) && shape.fields.length > 0
                ? shape.fields
                : Object.keys(shape.props || {}).sort();
        for (const field of fields) {
            props[field] =
                shape.props && shape.props[field]
                    ? shapeToSchema(shape.props[field])
                    : { type: "string" };
        }
        if (shape.itemKind === "freeformMap") {
            return { type: "object", properties: props, additionalProperties: true };
        }
        return { type: "object", properties: props };
    }
    if (shape.enum) return { type: "string", enum: shape.enum };
    if (["string", "integer", "boolean", "null", "number"].includes(shape.kind)) {
        return { type: shape.kind };
    }
    return { type: "string" };
}

/** 由共享契约 fixture 合成"与 3.9 契约一致的"上游 kernel/apicontract/schema.json 形状。 */
function buildUpstreamSchemaFromContract(contract: any) {
    const endpoints = contract.endpoints.map((entry: any) => {
        const requestProps: Record<string, any> = {};
        for (const [name, meta] of Object.entries(entry.request?.properties || {})) {
            requestProps[name] = {
                type: String((meta as any)?.type || "string").split("|")[0] || "string",
            };
        }
        const successProps: Record<string, any> = { code: { enum: [0] }, msg: { type: "string" } };
        for (const field of entry.response?.successTopFields || []) {
            if (field === "code" || field === "msg") continue;
            if (field === "data") {
                if (entry.response?.data) successProps.data = shapeToSchema(entry.response.data);
                continue;
            }
            const topShape = entry.response?.[`top:${field}`];
            successProps[field] = topShape ? shapeToSchema(topShape) : { type: "string" };
        }
        if (entry.response?.data && !successProps.data) {
            successProps.data = shapeToSchema(entry.response.data);
        }
        const anyOf = [
            {
                type: "object",
                required: Array.isArray(entry.response?.successRequired)
                    ? entry.response.successRequired
                    : [],
                properties: successProps,
            },
            { type: "object", properties: { code: { enum: [-1] }, msg: { type: "string" } } },
        ];
        return {
            path: entry.path,
            method: entry.method,
            body: entry.body,
            request: {
                type: "object",
                required: Array.isArray(entry.request?.required) ? entry.request.required : [],
                properties: requestProps,
            },
            response: { anyOf },
        };
    });
    return { $defs: {}, endpoints };
}

function successBranch(schema: any, endpointPath: string) {
    const endpoint = schema.endpoints.find((entry: any) => entry.path === endpointPath);
    expect(endpoint, `missing endpoint ${endpointPath}`).toBeTruthy();
    const branch = endpoint.response.anyOf.find((item: any) =>
        (item?.properties?.code?.enum || []).includes(0),
    );
    expect(branch, `missing success branch ${endpointPath}`).toBeTruthy();
    return branch;
}

function baselineSchema() {
    return buildUpstreamSchemaFromContract(fixture);
}

describe("kernel contract schema diff", () => {
    it("shared contract matches synthetic 3.9 upstream schema on all 39 endpoints", async () => {
        const { probe, sharedContract } = await ready;
        const schema = buildUpstreamSchemaFromContract(sharedContract);
        const report = probe.compareKernelContractWithSchema(sharedContract, schema);
        expect(report.diffs.slice(0, 10)).toEqual([]);
        expect(report.ok).toBe(true);
        expect(report.schema).toBe("xiaolv-kernel-contract-schema-diff/v1");
        expect(report.mode).toBe("kernel-contract-schema-diff");
        expect(report.contract.endpoints).toBe(39);
        expect(report.contract.kernelVersion).toBe("3.9.0");
        expect(report.contract.subsetSha256).toBe(sharedContract.source.subsetSha256);
        expect(report.upstream.endpointCount).toBe(39);
        expect(report.summary.contractEndpoints).toBe(39);
        expect(report.summary.comparedEndpoints).toBe(39);
        expect(report.summary.diffCount).toBe(0);
        expect(report.summary.byKind).toEqual({});
        expect(report.summary.upstreamOnlyEndpoints).toBe(0);
        expect(report.diffs).toEqual([]);
        expect(report.upstreamOnly).toEqual([]);
    });

    it("detects missing-endpoint", async () => {
        const { probe, sharedContract } = await ready;
        const schema = baselineSchema();
        schema.endpoints = schema.endpoints.filter(
            (entry: any) => entry.path !== "/api/system/getConf",
        );
        const report = probe.compareKernelContractWithSchema(sharedContract, schema);
        expect(report.ok).toBe(false);
        expect(
            report.diffs.some(
                (diff: any) => diff.kind === "missing-endpoint" && diff.path === "/api/system/getConf",
            ),
        ).toBe(true);
        expect(report.summary.comparedEndpoints).toBe(38);
        expect(report.summary.byKind["missing-endpoint"]).toBe(1);
    });

    it("detects method and body drift", async () => {
        const { probe, sharedContract } = await ready;
        const schema = baselineSchema();
        schema.endpoints.find((entry: any) => entry.path === "/api/notebook/lsNotebooks").method = "GET";
        schema.endpoints.find((entry: any) => entry.path === "/api/filetree/listDocsByPath").body =
            "none";
        const report = probe.compareKernelContractWithSchema(sharedContract, schema);
        expect(report.ok).toBe(false);
        expect(
            report.diffs.some(
                (diff: any) =>
                    diff.kind === "method" &&
                    diff.path === "/api/notebook/lsNotebooks" &&
                    diff.field === "method",
            ),
        ).toBe(true);
        expect(
            report.diffs.some(
                (diff: any) =>
                    diff.kind === "body" &&
                    diff.path === "/api/filetree/listDocsByPath" &&
                    diff.field === "body",
            ),
        ).toBe(true);
        expect(report.summary.byKind.method).toBeGreaterThanOrEqual(1);
        expect(report.summary.byKind.body).toBeGreaterThanOrEqual(1);
    });

    it("detects required and request-field drift", async () => {
        const { probe, sharedContract } = await ready;
        const schema = baselineSchema();
        const sqlEndpoint = schema.endpoints.find((entry: any) => entry.path === "/api/query/sql");
        sqlEndpoint.request.required = ["mode"];
        delete sqlEndpoint.request.properties.mode;
        delete sqlEndpoint.request.properties.stmt;
        const report = probe.compareKernelContractWithSchema(sharedContract, schema);
        expect(report.ok).toBe(false);
        const hasDiff = (kind: string, endpointPath: string, field: string, extra: any = {}) =>
            report.diffs.some(
                (diff: any) =>
                    diff.kind === kind &&
                    diff.path === endpointPath &&
                    diff.field === field &&
                    Object.entries(extra).every(([key, value]) => diff[key] === value),
            );
        expect(
            hasDiff("required", "/api/query/sql", "mode", {
                expected: "optional",
                actual: "required",
            }),
        ).toBe(true);
        expect(
            hasDiff("required", "/api/query/sql", "stmt", {
                expected: "required",
                actual: "optional",
            }),
        ).toBe(true);
        expect(hasDiff("request-field", "/api/query/sql", "mode")).toBe(true);
        expect(hasDiff("request-field", "/api/query/sql", "stmt")).toBe(true);
        expect(report.summary.byKind.required).toBeGreaterThanOrEqual(2);
        expect(report.summary.byKind["request-field"]).toBeGreaterThanOrEqual(2);
    });

    it("detects response-kind drift (object → string)", async () => {
        const { probe, sharedContract } = await ready;
        const schema = baselineSchema();
        successBranch(schema, "/api/filetree/getDoc").properties.data = { type: "string" };
        const report = probe.compareKernelContractWithSchema(sharedContract, schema);
        expect(report.ok).toBe(false);
        expect(
            report.diffs.some(
                (diff: any) =>
                    diff.kind === "response-kind" &&
                    diff.path === "/api/filetree/getDoc" &&
                    diff.field === "data" &&
                    diff.expected === "object" &&
                    diff.actual === "string",
            ),
        ).toBe(true);
        expect(report.summary.byKind["response-kind"]).toBeGreaterThanOrEqual(1);
    });

    it("detects response-field drift on top / data / data[] scopes", async () => {
        const { probe, sharedContract } = await ready;
        const schema = baselineSchema();
        delete successBranch(schema, "/api/query/sql").properties.truncated;
        delete successBranch(schema, "/api/filetree/listDocsByPath").properties.data.properties.files;
        delete successBranch(schema, "/api/storage/getRecentDocs").properties.data.items.properties.title;
        const report = probe.compareKernelContractWithSchema(sharedContract, schema);
        expect(report.ok).toBe(false);
        const hasDiff = (endpointPath: string, field: string, scope: string) =>
            report.diffs.some(
                (diff: any) =>
                    diff.kind === "response-field" &&
                    diff.path === endpointPath &&
                    diff.field === field &&
                    diff.scope === scope,
            );
        expect(hasDiff("/api/query/sql", "truncated", "top")).toBe(true);
        expect(hasDiff("/api/filetree/listDocsByPath", "files", "data")).toBe(true);
        expect(hasDiff("/api/storage/getRecentDocs", "title", "data[]")).toBe(true);
        expect(report.summary.byKind["response-field"]).toBeGreaterThanOrEqual(3);
    });

    it("treats 4.0 upstream-only endpoints as upstreamOnly without false diffs", async () => {
        const { probe, sharedContract } = await ready;
        const schema = baselineSchema();
        schema.endpoints.push({
            path: "/api/siyuan40/newEndpoint",
            method: "POST",
            body: "json",
            request: { type: "object", required: [], properties: {} },
            response: {
                anyOf: [
                    {
                        type: "object",
                        properties: {
                            code: { enum: [0] },
                            msg: { type: "string" },
                            data: { type: "object" },
                        },
                    },
                ],
            },
        });
        const report = probe.compareKernelContractWithSchema(sharedContract, schema);
        expect(report.diffs).toEqual([]);
        expect(report.ok).toBe(true);
        expect(report.upstreamOnly).toEqual(["/api/siyuan40/newEndpoint"]);
        expect(report.summary.upstreamOnlyEndpoints).toBe(1);
        expect(report.summary.diffCount).toBe(0);
        expect(report.summary.comparedEndpoints).toBe(39);
    });

    it("reports a drifted 4.0 schema with all seven diff kinds and upstreamOnly separately", async () => {
        const { probe, sharedContract } = await ready;
        const schema = baselineSchema();
        // 1) missing-endpoint
        schema.endpoints = schema.endpoints.filter(
            (entry: any) => entry.path !== "/api/system/getConf",
        );
        // 2) method / body
        schema.endpoints.find((entry: any) => entry.path === "/api/notebook/lsNotebooks").method = "GET";
        schema.endpoints.find((entry: any) => entry.path === "/api/filetree/listDocsByPath").body =
            "none";
        // 3) required + request-field
        const sqlEndpoint = schema.endpoints.find((entry: any) => entry.path === "/api/query/sql");
        sqlEndpoint.request.required = ["mode"];
        delete sqlEndpoint.request.properties.mode;
        delete sqlEndpoint.request.properties.stmt;
        // 4) response top field
        delete successBranch(schema, "/api/query/sql").properties.truncated;
        // 5) response-kind (object → string)
        successBranch(schema, "/api/filetree/getDoc").properties.data = { type: "string" };
        // 6) response-field scope=data
        delete successBranch(schema, "/api/filetree/listDocsByPath").properties.data.properties.files;
        // 7) response-field scope=data[]
        delete successBranch(schema, "/api/storage/getRecentDocs").properties.data.items.properties.title;
        // 8) 4.0 新增未使用端点只计入 upstreamOnly，不算 diff
        schema.endpoints.push({
            path: "/api/siyuan40/newEndpoint",
            method: "POST",
            body: "json",
            request: { type: "object", required: [], properties: {} },
            response: {
                anyOf: [
                    {
                        type: "object",
                        properties: {
                            code: { enum: [0] },
                            msg: { type: "string" },
                            data: { type: "object" },
                        },
                    },
                ],
            },
        });

        const bad = probe.compareKernelContractWithSchema(sharedContract, schema);
        expect(bad.ok).toBe(false);
        const hasDiff = (kind: string, pathValue: string, field: string, extra: any = {}) =>
            bad.diffs.some(
                (diff: any) =>
                    diff.kind === kind &&
                    diff.path === pathValue &&
                    (!field || diff.field === field) &&
                    Object.entries(extra).every(([key, value]) => diff[key] === value),
            );
        expect(hasDiff("missing-endpoint", "/api/system/getConf", "endpoint")).toBe(true);
        expect(hasDiff("method", "/api/notebook/lsNotebooks", "method")).toBe(true);
        expect(hasDiff("body", "/api/filetree/listDocsByPath", "body")).toBe(true);
        expect(hasDiff("required", "/api/query/sql", "mode")).toBe(true);
        expect(hasDiff("required", "/api/query/sql", "stmt")).toBe(true);
        expect(hasDiff("request-field", "/api/query/sql", "mode")).toBe(true);
        expect(hasDiff("request-field", "/api/query/sql", "stmt")).toBe(true);
        expect(hasDiff("response-field", "/api/query/sql", "truncated")).toBe(true);
        expect(hasDiff("response-kind", "/api/filetree/getDoc", "data")).toBe(true);
        expect(hasDiff("response-field", "/api/filetree/listDocsByPath", "files")).toBe(true);
        expect(hasDiff("response-field", "/api/storage/getRecentDocs", "title")).toBe(true);
        expect(bad.upstreamOnly).toEqual(["/api/siyuan40/newEndpoint"]);
        expect(bad.summary.upstreamOnlyEndpoints).toBe(1);
        expect(bad.summary.byKind).toMatchObject({
            "missing-endpoint": 1,
            method: 1,
            body: 1,
            required: 2,
            "request-field": 2,
            "response-kind": 1,
            "response-field": 3,
        });
    });
});
