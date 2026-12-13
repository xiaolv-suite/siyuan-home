#!/usr/bin/env node
/**
 * 单文件 bundle 体积门禁（CI 与 release 共用）。
 *
 * 口径：dist/index.js 的 gzip 字节数，由 node:zlib gzipSync(level 6) 计算——
 * 不依赖外部 gzip 二进制，跨 Windows / ubuntu 结果一致（旧门禁用 `gzip -c | wc -c`，
 * 结果随 gzip 版本漂移，无法复算）。
 *
 * 三道约束（配置见 bundle-budget.json）：
 *   1. hardMaxBytes            硬失败上限；
 *   2. warnAtBytes             告警线（只告警，不失败）；
 *   3. ratchetBaselineBytes    × (1 + ratchetMaxGrowthPercent%) 相对上一发布基线的涨幅上限。
 *      基线只能在发布时手动下调（--update-baseline），脚本拒绝任何抬高基线的写入。
 *
 * 用法：
 *   node scripts/check-bundle-budget.mjs
 *   node scripts/check-bundle-budget.mjs --file dist/index.js --config bundle-budget.json
 *   node scripts/check-bundle-budget.mjs --update-baseline   # 仅在发布时、且只会下调
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function parseArgs(argv) {
    const opts = {
        file: path.join(REPO_ROOT, "dist", "index.js"),
        config: path.join(REPO_ROOT, "bundle-budget.json"),
        updateBaseline: false,
    };
    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (arg === "--file") opts.file = path.resolve(argv[++i] ?? "");
        else if (arg === "--config") opts.config = path.resolve(argv[++i] ?? "");
        else if (arg === "--update-baseline") opts.updateBaseline = true;
        else if (arg === "--help" || arg === "-h") {
            console.log("usage: node scripts/check-bundle-budget.mjs [--file <path>] [--config <path>] [--update-baseline]");
            process.exit(0);
        } else {
            console.error(`[bundle-budget] unknown argument: ${arg}`);
            process.exit(2);
        }
    }
    return opts;
}

function fail(message) {
    console.error(`[bundle-budget] ${message}`);
    process.exit(1);
}

function pct(part, whole) {
    if (!whole) return "n/a";
    return `${((part / whole) * 100).toFixed(1)}%`;
}

function headroom(bytes, limit) {
    const diff = limit - bytes;
    const sign = diff >= 0 ? "+" : "";
    return `${sign}${diff} B (${sign}${pct(diff, limit)})`;
}

function loadConfig(configPath) {
    let raw;
    try {
        raw = fs.readFileSync(configPath, "utf8");
    } catch (err) {
        fail(`cannot read config ${configPath}: ${err.message}`);
    }
    let config;
    try {
        config = JSON.parse(raw);
    } catch (err) {
        fail(`invalid JSON in ${configPath}: ${err.message}`);
    }
    const positiveInt = (value) => Number.isInteger(value) && value > 0;
    if (!positiveInt(config.hardMaxBytes)) fail("config.hardMaxBytes must be a positive integer");
    if (!positiveInt(config.warnAtBytes)) fail("config.warnAtBytes must be a positive integer");
    if (!positiveInt(config.ratchetBaselineBytes)) fail("config.ratchetBaselineBytes must be a positive integer");
    const growth = config.ratchetMaxGrowthPercent;
    if (typeof growth !== "number" || !Number.isFinite(growth) || growth < 0) {
        fail("config.ratchetMaxGrowthPercent must be a non-negative number");
    }
    if (config.warnAtBytes > config.hardMaxBytes) fail("config.warnAtBytes must be <= config.hardMaxBytes");
    return config;
}

function main() {
    const opts = parseArgs(process.argv.slice(2));
    const config = loadConfig(opts.config);

    let raw;
    try {
        raw = fs.readFileSync(opts.file);
    } catch (err) {
        fail(`cannot read ${opts.file}: ${err.message} (run \`pnpm build\` first)`);
    }
    const gzipBytes = zlib.gzipSync(raw, { level: 6 }).length;
    const ratchetLimit = Math.floor(config.ratchetBaselineBytes * (1 + config.ratchetMaxGrowthPercent / 100));
    const effectiveLimit = Math.min(config.hardMaxBytes, ratchetLimit);

    console.log(`[bundle-budget] metric: ${config.metric || "gzip(level 6)"}`);
    console.log(`[bundle-budget] file: ${path.relative(REPO_ROOT, opts.file) || opts.file}`);
    console.log(`[bundle-budget] current: ${gzipBytes} B gzip (raw ${raw.length} B)`);
    console.log(
        `[bundle-budget] hard limit: ${config.hardMaxBytes} B (headroom ${headroom(gzipBytes, config.hardMaxBytes)})`,
    );
    console.log(
        `[bundle-budget] warn at: ${config.warnAtBytes} B (headroom ${headroom(gzipBytes, config.warnAtBytes)})`,
    );
    console.log(
        `[bundle-budget] ratchet: baseline ${config.ratchetBaselineBytes} B + ${config.ratchetMaxGrowthPercent}% => ${ratchetLimit} B (headroom ${headroom(gzipBytes, ratchetLimit)})`,
    );

    if (opts.updateBaseline) {
        if (gzipBytes >= config.ratchetBaselineBytes) {
            fail(
                `refusing to raise ratchet baseline: current ${gzipBytes} B >= baseline ${config.ratchetBaselineBytes} B ` +
                    "(the baseline may only be lowered, and only during a release)",
            );
        }
        const next = {
            ...config,
            ratchetBaselineBytes: gzipBytes,
            updatedAt: new Date().toISOString().slice(0, 10),
        };
        fs.writeFileSync(opts.config, `${JSON.stringify(next, null, 2)}\n`, "utf8");
        console.log(
            `[bundle-budget] baseline lowered: ${config.ratchetBaselineBytes} B -> ${gzipBytes} B (new ratchet limit ${Math.floor(
                gzipBytes * (1 + config.ratchetMaxGrowthPercent / 100),
            )} B)`,
        );
        process.exit(0);
    }

    const breaches = [];
    if (gzipBytes > config.hardMaxBytes) breaches.push(`hard limit ${config.hardMaxBytes} B`);
    if (gzipBytes > ratchetLimit) {
        breaches.push(
            `ratchet (${config.ratchetBaselineBytes} B + ${config.ratchetMaxGrowthPercent}% = ${ratchetLimit} B)`,
        );
    }
    if (breaches.length > 0) {
        console.error(`::error::index.js gzip ${gzipBytes} B exceeds ${breaches.join(" and ")}`);
        console.error(
            "[bundle-budget] FAIL — 要么削减体积，要么按发布流程评审后手动调整 bundle-budget.json（CI 不会自动放宽）",
        );
        process.exit(1);
    }

    if (gzipBytes > config.warnAtBytes) {
        console.log(`::warning::index.js gzip ${gzipBytes} B is above the ${config.warnAtBytes} B warning threshold`);
        console.log(
            `[bundle-budget] WARN — ${gzipBytes} B > ${config.warnAtBytes} B，仍在有效上限 ${effectiveLimit} B 之内；请评估瘦身或按发布流程评审预算`,
        );
        return;
    }

    console.log(`[bundle-budget] PASS — ${gzipBytes} B <= ${effectiveLimit} B (effective = min(hard, ratchet))`);
}

main();
