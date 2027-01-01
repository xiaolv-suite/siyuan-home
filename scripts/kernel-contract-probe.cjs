/* global __dirname, process */
// T-W4-07 PR4：共享内核端点契约校验与 4.0 schema 字段级 diff。
// 根仓 xiaolv-ecosystem-workspace/rules/kernel-endpoint-contract.json 为共享事实源；
// 本仓 tests/fixtures/siyuan-api-contract.json 是带 subsetSha256 封条的本地快照。
// 独立 CI 无根仓 checkout 时由本地快照完成校验；monorepo/发布验证可通过
// XIAOLV_KERNEL_CONTRACT_FILE 指向根仓 pinned checkout，或走兄弟仓相对路径。
// 纯函数口径与根仓 scripts/api-contract-probe.mjs 保持一致（零网络，T-W4-07 PR4）。
// 当共享契约来自根仓 checkout 时，tests/kernel-endpoint-contract.test.cjs 会优先直接 import
// 根仓 scripts/api-contract-probe.mjs；本文件仅作为独立 CI/无根仓 checkout 时的同口径回退。
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const ROOT = path.resolve(__dirname, "..");
const KERNEL_ENDPOINT_CONTRACT_SCHEMA = "xiaolv-kernel-endpoint-contract/v1";
const KERNEL_CONTRACT_ENV = "XIAOLV_KERNEL_CONTRACT_FILE";
const LOCAL_KERNEL_CONTRACT_PATH = path.join(ROOT, "tests", "fixtures", "siyuan-api-contract.json");

/** 复算共享内核端点契约 fixture 的 subsetSha256（只覆盖 endpoints，不含 metadata）。 */
function computeKernelContractSubsetSha256(endpoints) {
    return crypto.createHash("sha256").update(JSON.stringify(endpoints, null, 1)).digest("hex");
}

/** 解析共享契约位置：环境变量 > 兄弟根仓相对路径 > 仓内封条快照。 */
function resolveKernelContractPath(options = {}) {
    const root = path.resolve(options.root || ROOT);
    const env = options.env || process.env;
    const configured = env[KERNEL_CONTRACT_ENV];
    if (typeof configured === "string" && configured.trim()) {
        const resolved = path.resolve(configured.trim());
        if (!fs.existsSync(resolved)) {
            throw new Error(`${KERNEL_CONTRACT_ENV} 指向的文件不存在：${resolved}`);
        }
        return resolved;
    }
    const candidates = options.candidates || [
        path.resolve(root, "..", "rules", "kernel-endpoint-contract.json"),
        path.resolve(root, "..", "..", "rules", "kernel-endpoint-contract.json"),
        path.join(root, "rules", "kernel-endpoint-contract.json"),
        path.join(root, "tests", "fixtures", "siyuan-api-contract.json"),
    ];
    for (const candidate of candidates) {
        if (fs.existsSync(candidate)) return candidate;
    }
    throw new Error(
        `找不到共享内核端点契约：请设置 ${KERNEL_CONTRACT_ENV} 指向根仓 rules/kernel-endpoint-contract.json，`
        + `或保留本地快照 tests/fixtures/siyuan-api-contract.json`);
}

/** 校验共享内核端点契约 fixture 自身完整性与防手改封条。 */
function verifyKernelEndpointContract(doc) {
    const issues = [];
    if (!doc || typeof doc !== "object" || Array.isArray(doc)) {
        return { ok: false, issues: ["kernel endpoint contract 必须为 JSON 对象"] };
    }
    if (doc.schema !== KERNEL_ENDPOINT_CONTRACT_SCHEMA) {
        issues.push(`schema 必须为 ${KERNEL_ENDPOINT_CONTRACT_SCHEMA}（实际 ${JSON.stringify(doc.schema)}）`);
    }
    if (!doc.source || typeof doc.source !== "object") {
        issues.push("source 缺失");
    } else {
        if (!doc.source.kernelVersion) issues.push("source.kernelVersion 缺失");
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(doc.source.retrievedAt || ""))) issues.push("source.retrievedAt 必须为 YYYY-MM-DD");
        if (!/^[0-9a-f]{64}$/.test(String(doc.source.subsetSha256 || ""))) issues.push("source.subsetSha256 必须为 64 位小写十六进制");
    }
    const endpoints = Array.isArray(doc.endpoints) ? doc.endpoints : [];
    if (endpoints.length === 0) issues.push("endpoints 不能为空");
    const seen = new Set();
    for (const entry of endpoints) {
        if (!entry || typeof entry !== "object" || typeof entry.path !== "string" || !entry.path.startsWith("/api/")) {
            issues.push(`非法 endpoint 条目: ${JSON.stringify(entry?.path)}`);
            continue;
        }
        if (seen.has(entry.path)) issues.push(`endpoint 重复: ${entry.path}`);
        seen.add(entry.path);
        if (typeof entry.method !== "string" || !entry.method) issues.push(`${entry.path}: method 缺失`);
        if (!entry.request || typeof entry.request !== "object") issues.push(`${entry.path}: request 缺失`);
        if (!entry.response || typeof entry.response !== "object") issues.push(`${entry.path}: response 缺失`);
    }
    if (!Array.isArray(doc.nonKernel)) {
        issues.push("nonKernel 必须为数组");
    } else {
        for (const item of doc.nonKernel) {
            if (!item || typeof item.path !== "string" || typeof item.reason !== "string" || !item.reason.trim()) {
                issues.push(`非法 nonKernel 条目: ${JSON.stringify(item?.path)}`);
            }
        }
    }
    if (issues.length === 0) {
        const expected = computeKernelContractSubsetSha256(endpoints);
        if (expected !== doc.source.subsetSha256) {
            issues.push(`fixture 被手改过：subsetSha256=${doc.source.subsetSha256.slice(0, 12)}… 期望=${expected.slice(0, 12)}…`);
        }
    }
    return { ok: issues.length === 0, issues };
}

function loadKernelEndpointContract(contractPath = resolveKernelContractPath()) {
    const resolved = path.resolve(contractPath);
    const doc = JSON.parse(fs.readFileSync(resolved, "utf8"));
    const check = verifyKernelEndpointContract(doc);
    if (!check.ok) throw new Error(`invalid kernel endpoint contract (${contractPath}): ${check.issues.join("; ")}`);
    return doc;
}

function resolveSchemaNode(defs, node, depth = 6) {
    if (!node || typeof node !== "object" || depth <= 0) return node || {};
    if (node.$ref) {
        const name = String(node.$ref).split("/").pop();
        return resolveSchemaNode(defs, defs[name], depth - 1);
    }
    if (Array.isArray(node.anyOf)) {
        const withProps = node.anyOf.find((branch) => branch && (branch.properties || branch.$ref));
        if (withProps) return resolveSchemaNode(defs, withProps, depth - 1);
        const structural = node.anyOf.find((branch) => branch && (branch.type === "array" || branch.type === "object"));
        if (structural) return resolveSchemaNode(defs, structural, depth - 1);
    }
    return node;
}

function schemaShape(defs, node, depth = 2) {
    const target = resolveSchemaNode(defs, node);
    if (!target || typeof target !== "object") return { kind: "unknown" };
    if (target.type === "array" || target.items) {
        if (depth <= 0) return { kind: "array", itemFields: [] };
        const item = schemaShape(defs, target.items, depth - 1);
        return { kind: "array", itemKind: item.kind || "unknown", itemFields: item.kind === "object" ? [...(item.fields || [])] : [] };
    }
    if (target.type === "object" || target.properties) {
        return { kind: "object", fields: Object.keys(target.properties || {}).sort() };
    }
    if (Array.isArray(target.enum)) return { kind: target.type || "enum", enum: target.enum };
    return { kind: target.type || "unknown" };
}

function extractUpstreamSchemaFacts(schema) {
    const defs = { ...(schema?.$defs || {}), ...(schema?.definitions || {}) };
    const list = Array.isArray(schema?.endpoints) ? schema.endpoints : [];
    const map = new Map();
    for (const entry of list) {
        if (!entry || typeof entry.path !== "string" || !entry.path) continue;
        const req = resolveSchemaNode(defs, entry.request) || {};
        const required = Array.isArray(req.required) ? [...new Set(req.required.map(String))].sort() : [];
        const properties = Object.keys(req.properties || {}).sort();
        const branches = Array.isArray(entry.response?.anyOf) ? entry.response.anyOf : (entry.response ? [entry.response] : []);
        let success = null;
        for (const branch of branches) {
            const resolved = resolveSchemaNode(defs, branch);
            const codeSchema = resolved?.properties?.code;
            if (!codeSchema) continue;
            const codeValue = codeSchema.enum ?? codeSchema.const;
            const hasZero = Array.isArray(codeValue) ? codeValue.includes(0) : codeValue === 0;
            if (hasZero) {
                success = resolved;
                break;
            }
        }
        const dataNode = success?.properties?.data;
        const data = dataNode ? schemaShape(defs, dataNode, 2) : { kind: "unknown" };
        map.set(entry.path, {
            path: entry.path,
            method: String(entry.method || ""),
            body: String(entry.body || ""),
            request: { required, properties },
            successTopFields: Object.keys(success?.properties || {}).sort(),
            data,
        });
    }
    return map;
}

/**
 * 共享内核端点契约 fixture ↔ 上游 kernel/apicontract/schema.json（思源 4.0）字段级 diff。
 * 覆盖：missing-endpoint / method / body / required / request-field / response-kind / response-field(top|data|data[])。
 */
function compareKernelContractWithSchema(contractDoc, upstreamSchema) {
    const contract = contractDoc && typeof contractDoc === "object" ? contractDoc : {};
    const endpoints = Array.isArray(contract.endpoints) ? contract.endpoints : [];
    const upstream = extractUpstreamSchemaFacts(upstreamSchema);
    const diffs = [];
    const contractPaths = new Set();
    let comparedEndpoints = 0;
    for (const endpoint of endpoints) {
        const p = String(endpoint?.path || "");
        if (!p || contractPaths.has(p)) continue;
        contractPaths.add(p);
        const up = upstream.get(p);
        if (!up) {
            diffs.push({ path: p, kind: "missing-endpoint", field: "endpoint", expected: "present", actual: "missing" });
            continue;
        }
        comparedEndpoints += 1;
        const contractMethod = String(endpoint.method || "");
        const upstreamMethod = String(up.method || "");
        if (contractMethod && contractMethod.toUpperCase() !== upstreamMethod.toUpperCase()) {
            diffs.push({ path: p, kind: "method", field: "method", expected: contractMethod, actual: upstreamMethod });
        }
        if (endpoint.body !== undefined && String(endpoint.body) !== String(up.body ?? "")) {
            diffs.push({ path: p, kind: "body", field: "body", expected: endpoint.body, actual: up.body ?? "" });
        }
        const contractRequired = new Set(Array.isArray(endpoint.request?.required) ? endpoint.request.required.map(String) : []);
        const upstreamRequired = new Set(Array.isArray(up.request?.required) ? up.request.required : []);
        for (const field of [...new Set([...contractRequired, ...upstreamRequired])].sort()) {
            if (contractRequired.has(field) !== upstreamRequired.has(field)) {
                diffs.push({
                    path: p,
                    kind: "required",
                    field,
                    expected: contractRequired.has(field) ? "required" : "optional",
                    actual: upstreamRequired.has(field) ? "required" : "optional",
                });
            }
        }
        const contractProps = Object.keys(endpoint.request?.properties || {}).sort();
        const upstreamProps = new Set(Array.isArray(up.request?.properties) ? up.request.properties : []);
        for (const field of contractProps) {
            if (!upstreamProps.has(field)) {
                diffs.push({ path: p, kind: "request-field", field, expected: "present", actual: "missing" });
            }
        }
        const contractTopFields = Array.isArray(endpoint.response?.successTopFields) ? endpoint.response.successTopFields.map(String) : [];
        const upstreamTopFields = new Set(Array.isArray(up.successTopFields) ? up.successTopFields : []);
        for (const field of [...new Set(contractTopFields)].sort()) {
            if (!upstreamTopFields.has(field)) {
                diffs.push({ path: p, kind: "response-field", field, scope: "top", expected: "present", actual: "missing" });
            }
        }
        const contractData = endpoint.response?.data;
        if (contractData && typeof contractData === "object" && typeof contractData.kind === "string") {
            const upstreamKind = up.data?.kind;
            if (contractData.kind !== "unknown" && upstreamKind && upstreamKind !== "unknown" && contractData.kind !== upstreamKind) {
                diffs.push({ path: p, kind: "response-kind", field: "data", expected: contractData.kind, actual: upstreamKind });
            } else if (contractData.kind === "object") {
                const contractFields = Array.isArray(contractData.fields)
                    ? contractData.fields.map(String).sort()
                    : Object.keys(contractData.props || {}).sort();
                const upstreamFields = new Set(Array.isArray(up.data?.fields) ? up.data.fields : []);
                for (const field of [...new Set(contractFields)]) {
                    if (!upstreamFields.has(field)) {
                        diffs.push({ path: p, kind: "response-field", field, scope: "data", expected: "present", actual: "missing" });
                    }
                }
            } else if (contractData.kind === "array") {
                const contractItem = contractData.item && typeof contractData.item === "object" ? contractData.item : {};
                const upstreamItemKind = up.data?.itemKind;
                if (contractItem.kind && upstreamItemKind && upstreamItemKind !== "unknown" && contractItem.kind !== upstreamItemKind) {
                    diffs.push({ path: p, kind: "response-kind", field: "data[]", expected: contractItem.kind, actual: upstreamItemKind });
                } else if (contractItem.kind === "object") {
                    const contractItemFields = Array.isArray(contractItem.fields)
                        ? contractItem.fields.map(String).sort()
                        : Object.keys(contractItem.props || {}).sort();
                    const upstreamItemFields = new Set(Array.isArray(up.data?.itemFields) ? up.data.itemFields : []);
                    for (const field of [...new Set(contractItemFields)]) {
                        if (!upstreamItemFields.has(field)) {
                            diffs.push({ path: p, kind: "response-field", field, scope: "data[]", expected: "present", actual: "missing" });
                        }
                    }
                }
            }
        }
    }
    const upstreamOnly = [...upstream.keys()].filter((p) => !contractPaths.has(p)).sort();
    const byKind = {};
    for (const diff of diffs) byKind[diff.kind] = (byKind[diff.kind] || 0) + 1;
    return {
        ok: diffs.length === 0,
        schema: "xiaolv-kernel-contract-schema-diff/v1",
        mode: "kernel-contract-schema-diff",
        contract: {
            schema: contract.schema || null,
            kernelVersion: contract.source?.kernelVersion || null,
            retrievedAt: contract.source?.retrievedAt || null,
            subsetSha256: contract.source?.subsetSha256 || null,
            endpoints: endpoints.length,
        },
        upstream: { endpointCount: upstream.size },
        summary: {
            contractEndpoints: endpoints.length,
            comparedEndpoints,
            diffCount: diffs.length,
            byKind,
            upstreamOnlyEndpoints: upstreamOnly.length,
        },
        diffs,
        upstreamOnly,
    };
}

module.exports = {
    KERNEL_ENDPOINT_CONTRACT_SCHEMA,
    KERNEL_CONTRACT_ENV,
    LOCAL_KERNEL_CONTRACT_PATH,
    computeKernelContractSubsetSha256,
    resolveKernelContractPath,
    verifyKernelEndpointContract,
    loadKernelEndpointContract,
    extractUpstreamSchemaFacts,
    compareKernelContractWithSchema,
};
