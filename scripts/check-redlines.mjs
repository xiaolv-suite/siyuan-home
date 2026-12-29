#!/usr/bin/env node
/**
 * 小驴生态静态防回潮单文件校验引擎（零依赖，可离线单仓运行，也可被 scripts/suite.mjs check-redlines 复用）。
 *
 * 扫描范围：单仓 `src/` 业务源码（排除测试、dist、node_modules 与 sync-kit 托管的 lv-* / kit 文件）。
 * 硬性禁令（超出基线上限即违规，支持 `// redline-ok: <rule>` / `// redline-ok` 行级白名单）：
 *   1. naked-native-dialog: 裸全局 confirm/prompt/alert 及 window/globalThis/self 形式
 *   2. naked-sql-query: 裸 `/api/query/sql` 字面量（必须走共享 sqlAll / sqlChunked 封装）
 *   3. naked-innerhtml: 裸非空 `.innerHTML =` / `.innerHTML +=` 赋值（空串清屏允许）
 *   4. empty-catch-risky: 空 `catch {}`（含仅注释）但 try 内含写/持久化/删除等高风险调用
 *   5. naked-node-id-query: 裸 document.querySelector('[data-node-id=...')（未限定 .protyle-wysiwyg）
 * 审计提示（只提示不拦截）：
 *   - setBlockAttrs-empty-custom / setBlockAttrs-non-string-value
 *
 * 用法（单仓离线）：
 *   node scripts/check-redlines.mjs [--root <repoDir>] [--json]
 *   默认扫描当前目录；按 package.json name（或目录名）自动匹配基线；目录可含 package.json。
 * 退出码：0 = 通过（仅基线内命中/白名单/审计提示），1 = 超出基线或裸违规。
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/* 精确基线（按仓 id + 规则 + 文件计数，超出即违规；只降不升）。
 * 既有历史命中以 2026.12.56 writeback 后 8 仓主分支快照实测登记；新代码请走共享封装或带 // redline-ok: <rule> 说明。 */
export const REDLINE_BASELINE = {
    "siyuan-checkin": {
        "naked-sql-query": {
            "src/api/kernel-readonly.ts": 1,
            "src/api/kernel.ts": 1,
            "src/features/encrypted-notebook.ts": 1,
            "src/features/occasion-siyuan-sync.ts": 12,
            "src/index.ts": 30
        },
        "naked-innerhtml": {
            "src/index.ts": 12,
            "src/render/avatar-editor.ts": 1,
            "src/render/bind-editor.ts": 12,
            "src/render/bind-occasions.ts": 3,
            "src/render/bind-page-navigation.ts": 1,
            "src/render/block-renderer.ts": 4,
            "src/render/journal-dialog.ts": 1,
            "src/render/patcher/card-patcher.ts": 1,
            "src/render/today-bindings.ts": 1,
            "src/render/yeguif-mappings.ts": 2,
            "src/ui/responsive-charts.ts": 1
        },
        "empty-catch-risky": {
            "src/index.ts": 10,
            "src/render/bind-occasions.ts": 1,
            "src/storage/event-shards.ts": 2
        }
    },
    "siyuan-home": {
        "naked-sql-query": {
            "src/api/kernel-readonly.ts": 1,
            "src/core/diary-envelope.ts": 2,
            "src/core/siyuan-transport.ts": 1,
            "src/core/siyuan.ts": 1
        },
        "naked-innerhtml": {
            "src/core/asset-hierarchy-section.ts": 3,
            "src/core/attachment-drawer.ts": 1,
            "src/core/bind-dialog.ts": 2,
            "src/core/block-ingest-dialog.ts": 1,
            "src/core/bookmarks.ts": 5,
            "src/core/chore-dialog.ts": 1,
            "src/core/dialog-a11y.ts": 2,
            "src/core/drawer-conversions.ts": 1,
            "src/core/drawer-domain-sections.ts": 12,
            "src/core/drawer-module-sections.ts": 2,
            "src/core/drawer-sections.ts": 5,
            "src/core/emergency-card-dialog.ts": 3,
            "src/core/emergency-kit.ts": 1,
            "src/core/expense-dialog.ts": 1,
            "src/core/favors-dialog.ts": 6,
            "src/core/fuel.ts": 3,
            "src/core/growth-dialog.ts": 5,
            "src/core/ledger-detail-drawer.ts": 3,
            "src/core/life-index.ts": 3,
            "src/core/location-dialog.ts": 3,
            "src/core/meal-plan.ts": 2,
            "src/core/media.ts": 5,
            "src/core/medicine-dosing.ts": 2,
            "src/core/member-timeline.ts": 2,
            "src/core/rewards-dialog.ts": 2,
            "src/core/spotlight-dialog.ts": 5,
            "src/core/subscriptions.ts": 5,
            "src/core/utility-tiers.ts": 3,
            "src/core/valuation.ts": 7,
            "src/core/vehicle-energy-section.ts": 1,
            "src/core/vitals-dialog.ts": 1,
            "src/core/waste-dialog.ts": 1,
            "src/libs/dialog.ts": 1
        },
        "empty-catch-risky": {
            "src/core/asset-hierarchy-section.ts": 1,
            "src/core/checkin-retry-queue.ts": 1,
            "src/core/diary-envelope.ts": 2,
            "src/core/doc-sync.ts": 2,
            "src/core/drawer-domain-sections.ts": 2,
            "src/core/entity-doc-binding.ts": 1,
            "src/core/hub/plugin-bootstrap.ts": 1,
            "src/core/member-migration/engine.ts": 1,
            "src/core/members.ts": 1,
            "src/core/provision-adoption.ts": 4,
            "src/core/quick-event-saver.ts": 1,
            "src/core/quick-templates.ts": 2,
            "src/core/rowlog.ts": 1,
            "src/core/settings-maintenance.ts": 1,
            "src/core/settings.ts": 1,
            "src/core/trash.ts": 1,
            "src/core/triage-to-ledger.ts": 1,
            "src/panels/screens/ledger-table.svelte": 2
        }
    },
    "siyuan-contacts": {
        "naked-native-dialog": {
            "src/libs/confirm-dialog.ts": 3
        },
        "naked-sql-query": {
            "src/api/av.ts": 3,
            "src/api/blocks.ts": 60,
            "src/api/client.ts": 9,
            "src/api/followup-tasks.ts": 11,
            "src/api/graph.ts": 1,
            "src/api/kernel-readonly.ts": 2,
            "src/api/organization.ts": 4,
            "src/api/person-fields.ts": 9,
            "src/services/contact-facade-methods.ts": 1,
            "src/services/contacts.ts": 1,
            "src/services/data-sovereignty-backfill.ts": 1
        },
        "naked-innerhtml": {
            "src/components/close-guard.ts": 1,
            "src/libs/dialog.ts": 1,
            "src/panels/ui-coordinator.ts": 1
        },
        "empty-catch-risky": {
            "src/components/graph/RelationGraph.svelte": 4,
            "src/data/registry.ts": 1,
            "src/services/briefing-doc.ts": 1,
            "src/services/contact-facade-methods.ts": 1,
            "src/services/milestones-doc.ts": 1,
            "src/services/org-projections.ts": 1
        }
    },
    "siyuan-glean": {
        "naked-sql-query": {
            "src/api/client.ts": 3,
            "src/api/kernel-readonly.ts": 1
        },
        "naked-innerhtml": {
            "src/libs/dialog.ts": 2
        },
        "empty-catch-risky": {
            "src/libs/read-point-save-scheduler.ts": 1,
            "src/services/clip-store.ts": 2,
            "src/services/clip-sync-queue.ts": 1,
            "src/services/diagnostic-ring.ts": 1,
            "src/services/enrich-service.ts": 1,
            "src/services/flashcard-service.ts": 2,
            "src/services/highlights.ts": 1,
            "src/services/resurface-service.ts": 1,
            "src/services/wechat-service.ts": 1,
            "src/ui/DockPanel.svelte": 1,
            "src/ui/MobileReadingBar.svelte": 2
        }
    },
    "siyuan-lv-cards": {
        "naked-sql-query": {
            "src/api/siyuan.ts": 1
        },
        "naked-innerhtml": {
            "src/core/card-face.ts": 10,
            "src/core/choice-options.ts": 1,
            "src/core/cloze-stepper.ts": 1,
            "src/core/delimited-qa.ts": 5,
            "src/core/inert-html.ts": 1,
            "src/core/quiz-interactive.ts": 1,
            "src/core/sequence-card.ts": 1,
            "src/core/superblock-qa.ts": 2,
            "src/libs/dialog.ts": 1,
            "src/libs/mermaid-render.ts": 1,
            "src/ui/kit/lvPrompt.ts": 1,
            "src/ui/occlusion-editor.svelte": 1,
            "src/ui/review.svelte": 3,
            "src/ui/settings.svelte": 1
        },
        "empty-catch-risky": {
            "src/api/due-shared.ts": 2,
            "src/bootstrap/dialog-actions.ts": 3,
            "src/bootstrap/ecosystem-setup.ts": 5,
            "src/bootstrap/editor-qa-init.ts": 13,
            "src/bootstrap/legacy-exam-manual-host.ts": 1,
            "src/bootstrap/maintenance-fallback.ts": 1,
            "src/bootstrap/session-lifecycle.ts": 1,
            "src/bootstrap/storage-loader.ts": 1,
            "src/core/card-operations.ts": 1,
            "src/core/incremental-learning.ts": 1,
            "src/core/workspace-samples.ts": 4,
            "src/index.ts": 2,
            "src/kernel/lv-cards-capability.ts": 3,
            "src/ui/review.svelte": 1
        },
        "naked-node-id-query": {
            "src/core/block-dom-utils.ts": 1
        }
    },
    "siyuan-exam": {
        "naked-sql-query": {
            "src/domain/diaryZoneWriter.ts": 1,
            "src/kernel.ts": 1,
            "src/kernel/client.ts": 2
        },
        "naked-innerhtml": {
            "src/libs/dialog.ts": 1
        },
        "empty-catch-risky": {
            "src/app-runtime.ts": 1,
            "src/bootstrap/blockMenuHandler.ts": 1,
            "src/bootstrap/editorMenuListeners.ts": 1,
            "src/chunks/zipMediaHelper.ts": 1,
            "src/domain/appLifecycleService.ts": 1,
            "src/domain/dataTransferService.ts": 1,
            "src/domain/importCommitService.ts": 1,
            "src/domain/materialService.ts": 1,
            "src/domain/mockService.ts": 1,
            "src/domain/wrongbookService.ts": 1,
            "src/kernel/client.ts": 1,
            "src/ui/practice/MarketplaceStudioView.svelte": 1,
            "src/ui/practice/QuestionPeekDrawer.svelte": 1,
            "src/ui/practice/ScratchpadDrawer.svelte": 1,
            "src/ui/practice/services/aiAuditLogService.ts": 1,
            "src/ui/practice/services/bankGovernanceService.ts": 1,
            "src/ui/practice/services/bankStatsService.ts": 4,
            "src/ui/practice/services/checkinBridgeService.ts": 1,
            "src/ui/practice/services/manualStudioService.ts": 2,
            "src/ui/practice/services/marketplaceService.ts": 1,
            "src/ui/practice/services/materialManagementService.ts": 1,
            "src/ui/practice/services/pdfOcrService.ts": 1
        }
    },
    "xiaolv-common": {
        "naked-sql-query": {
            "src/api/kernel-readonly.ts": 1
        },
        "naked-innerhtml": {
            "src/model/clipboard.ts": 1,
            "src/service/search-modal.ts": 1,
            "src/ui/dialog.ts": 2,
            "src/ui/dock-view.ts": 3,
            "src/ui/export-sanitizer-modal.ts": 2,
            "src/ui/guide-dialog.ts": 4,
            "src/ui/lexicon-entry-dialog.ts": 1,
            "src/ui/settings-dialog.ts": 3,
            "src/ui/sync-diff-modal.ts": 3,
            "src/ui/variable-form.ts": 3
        },
        "empty-catch-risky": {
            "src/index.ts": 2,
            "src/libs/ecosystem-migration-kit.ts": 1,
            "src/model/clipboard.ts": 2,
            "src/service/dock-and-slash.ts": 4,
            "src/service/ecosystem-setup.ts": 2,
            "src/ui/desktop-float-window.ts": 4,
            "src/ui/settings-dialog.ts": 1
        }
    },
    "siyuan-speed-switch": {
        "naked-sql-query": {
            "src/doc-search-ui.ts": 4,
            "src/journal-actions.js": 4,
            "src/penetration-search-orchestration.js": 2,
            "src/runtime/agent-host.ts": 1,
            "src/runtime/capture-journal-host.ts": 3,
            "src/runtime/doc-search-host.ts": 1,
            "src/runtime/favorites-host.ts": 2,
            "src/runtime/history-host.ts": 1,
            "src/runtime/kernel-host.ts": 6,
            "src/runtime/lifecycle-commands.ts": 2,
            "src/runtime/mobile-switcher-host.ts": 1,
            "src/runtime/palette-host.ts": 1
        },
        "naked-innerhtml": {
            "src/action-palette-ui.js": 1,
            "src/doc-search-ui.ts": 7,
            "src/floating-ball-ui.ts": 1,
            "src/mobile-snippet-toggles.ts": 1,
            "src/mobile-switcher-ui.ts": 14,
            "src/platform-dom.js": 3,
            "src/runtime/capture-journal-host.ts": 1,
            "src/runtime/doc-search-host.ts": 4,
            "src/runtime/doc-tree-host.ts": 8,
            "src/runtime/favorites-host.ts": 5,
            "src/runtime/history-host.ts": 2,
            "src/runtime/mobile-switcher-host.ts": 3,
            "src/runtime/platform-chrome.ts": 3,
            "src/runtime/protyle-sidebar-host.ts": 3,
            "src/runtime/quick-actions-host.ts": 4,
            "src/runtime/switcher-cards.ts": 9,
            "src/runtime/switcher-dialog.ts": 1,
            "src/settings-sections.ts": 8
        },
        "empty-catch-risky": {
            "src/snippet-studio-ui.js": 3
        }
    }
};

export const REDLINE_HARD_RULES = [
    "naked-native-dialog",
    "naked-sql-query",
    "naked-innerhtml",
    "empty-catch-risky",
    "naked-node-id-query",
];

export const REDLINE_WHITELIST_RE = /(?:\/\/|\/\*|<!--)\s*(?:suite-)?redline-(?:ok|ignore)(?:\s*:\s*([\w,-]+))?/i;
/* ========================================================================= */
/* T-W3-11：!important / position:fixed 只降不升棘轮（独立基线 JSON）          */
/* ========================================================================= */

export const IMPORTANT_BASELINE_REL = path.join("scripts", "important-baseline.json");
export const IMPORTANT_SCAN_EXTS = /\.(ts|tsx|js|jsx|mjs|cjs|svelte|css|scss|less|sass|styl|html|vue)$/i;
const IMPORTANT_STYLE_EXTS = /\.(css|scss|less|sass|styl)$/i;
const POPUP_FIXED_CONTEXT_RE = /(?:dialog|modal|popup|popover|sheet|mask|overlay|弹窗|浮层|弹框|toast|抽屉|面板)/i;

export function importantBaselinePath(rootDir = process.cwd()) {
    return path.join(rootDir, IMPORTANT_BASELINE_REL);
}

export function loadImportantBaseline(baselinePath = path.join(path.dirname(fileURLToPath(import.meta.url)), "important-baseline.json")) {
    const raw = fs.readFileSync(baselinePath, "utf8");
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || !data.repos || typeof data.repos !== "object") {
        throw new Error(`invalid important baseline: ${baselinePath}`);
    }
    return data;
}

/** 扫描单仓 src/** 的 !important 与 position:fixed（排除共享 lv-notice-kit.ts 副本）。 */
export function scanImportantRepo(repoPath, options = {}) {
    const srcDir = path.join(repoPath, "src");
    const excluded = new Set((options.excludedFiles || ["src/render/lv-notice-kit.ts", "src/libs/lv-notice-kit.ts"]).map((x) => String(x).replace(/\\/g, "/")));
    const excludedBaseNames = new Set((options.excludedBaseNames || ["lv-notice-kit.ts"]).map(String));
    let important = 0, positionFixed = 0, importantStyle = 0, importantScript = 0, fixedStyle = 0, fixedScript = 0;
    let sharedKitImportant = 0, sharedKitFixed = 0, scannedFiles = 0;
    const byFile = {};
    const popupFixedWarnings = [];
    const walk = (dir) => {
        if (!fs.existsSync(dir)) return;
        for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
            const full = path.join(dir, entry.name);
            const rel = path.relative(repoPath, full).split(path.sep).join("/");
            if (entry.isDirectory()) {
                if (["node_modules", "dist", "tests", "__tests__", ".git"].includes(entry.name)) continue;
                walk(full);
                continue;
            }
            if (!IMPORTANT_SCAN_EXTS.test(entry.name)) continue;
            if (/\.(?:test|spec)\.[^.]+$/i.test(entry.name)) continue;
            const content = fs.readFileSync(full, "utf8");
            const impMatches = content.match(/!important/gi) || [];
            const fixedMatches = content.match(/position\s*:\s*fixed/gi) || [];
            if (excluded.has(rel) || excludedBaseNames.has(entry.name)) {
                sharedKitImportant += impMatches.length;
                sharedKitFixed += fixedMatches.length;
                continue;
            }
            scannedFiles += 1;
            const isStyle = IMPORTANT_STYLE_EXTS.test(entry.name);
            important += impMatches.length;
            positionFixed += fixedMatches.length;
            if (isStyle) { importantStyle += impMatches.length; fixedStyle += fixedMatches.length; }
            else { importantScript += impMatches.length; fixedScript += fixedMatches.length; }
            if (impMatches.length || fixedMatches.length) {
                byFile[rel] = { important: impMatches.length, positionFixed: fixedMatches.length };
            }
            if (fixedMatches.length) {
                const lines = content.split(/\r?\n/);
                lines.forEach((line, idx) => {
                    const count = (line.match(/position\s*:\s*fixed/gi) || []).length;
                    if (!count) return;
                    const context = `${lines[idx - 1] || ""} ${line} ${lines[idx + 1] || ""}`;
                    if (!POPUP_FIXED_CONTEXT_RE.test(context)) return;
                    popupFixedWarnings.push({
                        file: rel,
                        line: idx + 1,
                        count,
                        snippet: line.trim().slice(0, 160),
                        reason: "弹窗/浮层内 position:fixed 需收敛到统一浮层栈或令牌",
                    });
                });
            }
        }
    };
    walk(srcDir);
    return {
        important,
        positionFixed,
        importantStyle,
        importantScript,
        fixedStyle,
        fixedScript,
        sharedKitImportant,
        sharedKitFixed,
        scannedFiles,
        byFile,
        popupFixedWarnings,
    };
}

/** 对比基线（只降不升）：超额即违规；下降记录为 improvement。 */
export function evaluateImportantRatchet(targets = [], rootDir = process.cwd(), options = {}) {
    const baselinePath = options.baselinePath || (fs.existsSync(importantBaselinePath(rootDir))
        ? importantBaselinePath(rootDir)
        : path.join(path.dirname(fileURLToPath(import.meta.url)), "important-baseline.json"));
    const baseline = options.baseline || loadImportantBaseline(baselinePath);
    const reps = [];
    const violations = [];
    const improvements = [];
    const popupFixedWarnings = [];
    for (const target of targets) {
        const id = typeof target === "string" ? target : target.id;
        const dir = typeof target === "string" ? target : (target.dir || target.id);
        const repoPath = path.isAbsolute(String(dir)) ? String(dir) : path.join(rootDir, String(dir));
        if (!fs.existsSync(repoPath)) continue;
        const metrics = scanImportantRepo(repoPath, { excludedFiles: baseline.excludedFiles, ...(options.scan || {}) });
        const base = baseline.repos?.[id] || { important: 0, positionFixed: 0 };
        const importantDelta = metrics.important - (Number(base.important) || 0);
        const fixedDelta = metrics.positionFixed - (Number(base.positionFixed) || 0);
        const repoViolations = [];
        if (importantDelta > 0) repoViolations.push({ rule: "important-ratchet", id, metric: "important", count: metrics.important, allowed: Number(base.important) || 0, delta: importantDelta });
        if (fixedDelta > 0) repoViolations.push({ rule: "position-fixed-ratchet", id, metric: "positionFixed", count: metrics.positionFixed, allowed: Number(base.positionFixed) || 0, delta: fixedDelta });
        if (importantDelta < 0) improvements.push({ id, metric: "important", count: metrics.important, allowed: Number(base.important) || 0, saved: -importantDelta });
        if (fixedDelta < 0) improvements.push({ id, metric: "positionFixed", count: metrics.positionFixed, allowed: Number(base.positionFixed) || 0, saved: -fixedDelta });
        violations.push(...repoViolations);
        popupFixedWarnings.push(...metrics.popupFixedWarnings.map((w) => ({ id, ...w })));
        reps.push({
            id,
            dir,
            important: metrics.important,
            importantAllowed: Number(base.important) || 0,
            importantDelta,
            importantStyle: metrics.importantStyle,
            importantScript: metrics.importantScript,
            positionFixed: metrics.positionFixed,
            positionFixedAllowed: Number(base.positionFixed) || 0,
            positionFixedDelta: fixedDelta,
            fixedStyle: metrics.fixedStyle,
            fixedScript: metrics.fixedScript,
            sharedKitImportant: metrics.sharedKitImportant,
            sharedKitFixed: metrics.sharedKitFixed,
            scannedFiles: metrics.scannedFiles,
            byFile: metrics.byFile,
            popupFixedWarnings: metrics.popupFixedWarnings,
            violations: repoViolations,
            ok: repoViolations.length === 0,
        });
    }
    return {
        checkedAt: new Date().toISOString(),
        ok: violations.length === 0,
        baselinePath,
        totalViolations: violations.length,
        totalPopupFixedWarnings: popupFixedWarnings.length,
        violations,
        improvements,
        popupFixedWarnings,
        repos: reps,
        totals: reps.reduce((acc, r) => {
            acc.important += r.important; acc.importantAllowed += r.importantAllowed;
            acc.positionFixed += r.positionFixed; acc.positionFixedAllowed += r.positionFixedAllowed;
            return acc;
        }, { important: 0, importantAllowed: 0, positionFixed: 0, positionFixedAllowed: 0 }),
    };
}

function parseWhitelistSpec(line) {
    const m = String(line || "").match(REDLINE_WHITELIST_RE);
    if (!m) return null;
    if (!m[1]) return { all: true, rules: [] };
    return { all: false, rules: m[1].split(",").map((s) => s.trim()) };
}

function lineAllowsRule(line, ruleId) {
    const spec = parseWhitelistSpec(line);
    if (!spec) return false;
    return spec.all || spec.rules.includes(ruleId);
}

/** 行级白名单：命中行或上一行的注释（原始文本，注释未被屏蔽）放行。 */
export function isRedlineWhitelisted(rawLines, idx, ruleId) {
    const cur = rawLines[idx] || "";
    const prev = idx > 0 ? (rawLines[idx - 1] || "") : "";
    return lineAllowsRule(cur, ruleId) || lineAllowsRule(prev, ruleId);
}

/* ---------- 词法辅助：屏蔽注释 / 屏蔽注释+字符串（均保持字符偏移与换行不变） ---------- */

const REGEX_PREV_CHARS = new Set("([{,;:=!?&|+-*%^~<>".split(""));
const REGEX_PREV_WORDS = new Set(["return", "typeof", "instanceof", "in", "of", "new", "delete", "void", "throw", "case", "do", "else", "yield", "await", "default", "extends"]);

/** 判断当前位置的 `/` 是否开启正则字面量（启发式：上一有效 token 为运算符/开括号/关键字，而非标识符/右括号/字面量）。 */
function regexLiteralAllowedAfter(out) {
    let j = out.length - 1;
    while (j >= 0 && /\s/.test(out[j])) j--;
    if (j < 0) return true;
    const ch = out[j];
    if (REGEX_PREV_CHARS.has(ch)) return true;
    if (/[\w$]/.test(ch)) {
        let s = j;
        while (s >= 0 && /[\w$]/.test(out[s])) s--;
        return REGEX_PREV_WORDS.has(out.slice(s + 1, j + 1));
    }
    return false;
}

/** 从 `/` 位置向后扫描正则字面量，返回闭合 `/` 后一位；跨行或未闭合返回 -1（按除号处理）。 */
function scanRegexLiteral(text, slashIndex) {
    let i = slashIndex + 1;
    let inClass = false;
    while (i < text.length) {
        const c = text[i];
        if (c === "\n" || c === "\r") return -1;
        if (c === "\\") { i += 2; continue; }
        if (inClass) { if (c === "]") inClass = false; i++; continue; }
        if (c === "[") { inClass = true; i++; continue; }
        if (c === "/") return i + 1;
        i++;
    }
    return -1;
}

/** 屏蔽注释（//、/* *\/、<!-- -->），字符串原样保留（供属性对象解析 / SQL 端点字面量识别）。 */
function maskCommentsPreserveLayout(text) {
    let out = "";
    let i = 0;
    let state = "code";
    while (i < text.length) {
        const ch = text[i];
        const next = text[i + 1];
        if (state === "code") {
            if (ch === "/" && next === "/") { state = "line"; out += "  "; i += 2; continue; }
            if (ch === "/" && next === "*") { state = "block"; out += "  "; i += 2; continue; }
            if (ch === "<" && text.startsWith("<!--", i)) { state = "html"; out += "    "; i += 4; continue; }
            if (ch === "/" && regexLiteralAllowedAfter(out)) {
                const regexEnd = scanRegexLiteral(text, i);
                if (regexEnd > 0) { out += text.slice(i, regexEnd); i = regexEnd; continue; }
            }
            if (ch === "'") { state = "single"; out += ch; i++; continue; }
            if (ch === '"') { state = "double"; out += ch; i++; continue; }
            if (ch === "`") { state = "template"; out += ch; i++; continue; }
            out += ch; i++; continue;
        }
        if (state === "line") {
            if (ch === "\n" || ch === "\r") { state = "code"; out += ch; i++; continue; }
            out += " "; i++; continue;
        }
        if (state === "block") {
            if (ch === "*" && next === "/") { state = "code"; out += "  "; i += 2; continue; }
            out += ch === "\n" || ch === "\r" ? ch : " ";
            i++; continue;
        }
        if (state === "html") {
            if (text.startsWith("-->", i)) { state = "code"; out += "   "; i += 3; continue; }
            out += ch === "\n" || ch === "\r" ? ch : " ";
            i++; continue;
        }
        if (ch === "\\" && i + 1 < text.length) { out += ch + next; i += 2; continue; }
        if ((state === "single" && ch === "'") || (state === "double" && ch === '"') || (state === "template" && ch === "`")) {
            state = "code";
        }
        out += ch; i++;
    }
    return out;
}

/** 屏蔽注释与字符串内容（保留引号与布局与长度），供弹窗/绑定/结构识别避免字符串内误报。 */
function maskCommentsAndStrings(text) {
    let out = "";
    let i = 0;
    let state = "code";
    while (i < text.length) {
        const ch = text[i];
        const next = text[i + 1];
        if (state === "code") {
            if (ch === "/" && next === "/") { state = "line"; out += "  "; i += 2; continue; }
            if (ch === "/" && next === "*") { state = "block"; out += "  "; i += 2; continue; }
            if (ch === "<" && text.startsWith("<!--", i)) { state = "html"; out += "    "; i += 4; continue; }
            if (ch === "/" && regexLiteralAllowedAfter(out)) {
                const regexEnd = scanRegexLiteral(text, i);
                if (regexEnd > 0) { out += " ".repeat(regexEnd - i); i = regexEnd; continue; }
            }
            if (ch === "'") { state = "single"; out += "'"; i++; continue; }
            if (ch === '"') { state = "double"; out += '"'; i++; continue; }
            if (ch === "`") { state = "template"; out += "`"; i++; continue; }
            out += ch; i++; continue;
        }
        if (state === "line") {
            if (ch === "\n" || ch === "\r") { state = "code"; out += ch; i++; continue; }
            out += " "; i++; continue;
        }
        if (state === "block") {
            if (ch === "*" && next === "/") { state = "code"; out += "  "; i += 2; continue; }
            out += ch === "\n" || ch === "\r" ? ch : " ";
            i++; continue;
        }
        if (state === "html") {
            if (text.startsWith("-->", i)) { state = "code"; out += "   "; i += 3; continue; }
            out += ch === "\n" || ch === "\r" ? ch : " ";
            i++; continue;
        }
        if (ch === "\\" && i + 1 < text.length) {
            out += " " + (next === "\n" || next === "\r" ? next : " ");
            i += 2; continue;
        }
        if ((state === "single" && ch === "'") || (state === "double" && ch === '"') || (state === "template" && ch === "`")) {
            state = "code"; out += ch; i++; continue;
        }
        out += ch === "\n" || ch === "\r" ? ch : " ";
        i++;
    }
    return out;
}

/* ---------- K-07：原生弹窗与属性写审计辅助 ---------- */

const REDLINE_DIALOG_NAMES = ["confirm", "prompt", "alert"];
const REDLINE_ATTR_API_NAMES = ["setBlockAttrs", "setAttrs", "setAttrsFn"];
const REDLINE_NATIVE_DIALOG_EXPLICIT_RE = /\b(?:window|globalThis|self)\s*\.\s*(?:confirm|prompt|alert)\s*\(/;
const REDLINE_NATIVE_DIALOG_BARE_RE = /(?<![\w$.])(confirm|prompt|alert)\s*\(/g;
const REDLINE_METHOD_DECL_RE = /(?:^|[{,;])\s*(?:(?:public|private|protected|static|readonly|override|async|get|set|export|default)\s+)*\b(?:confirm|prompt|alert)\s*\([^)]*\)\s*(?::[^{]+)?\{/;

/** 跳过字符串字面量（从引号位置开始，返回闭合引号后一位）。 */
function skipQuotedLiteral(text, start) {
    const quote = text[start];
    let i = start + 1;
    while (i < text.length) {
        if (text[i] === "\\") { i += 2; continue; }
        if (text[i] === quote) return i + 1;
        i++;
    }
    return i;
}

/** 从 openIndex 处的定界符找到配对的闭合定界符下标（忽略字符串内符号）。 */
function findMatchingDelimiter(text, openIndex, openChar, closeChar) {
    let depth = 0;
    let i = openIndex;
    while (i < text.length) {
        const ch = text[i];
        if (ch === "'" || ch === '"' || ch === "`") { i = skipQuotedLiteral(text, i); continue; }
        if (ch === openChar) depth++;
        else if (ch === closeChar) {
            depth--;
            if (depth === 0) return i;
        }
        i++;
    }
    return -1;
}

/** 按顶层逗号拆分参数/属性，并带绝对偏移。 */
function splitTopLevelPartsWithOffsets(inner, baseOffset) {
    const parts = [];
    let start = 0;
    let depthParen = 0;
    let depthBrace = 0;
    let depthBracket = 0;
    let i = 0;
    while (i < inner.length) {
        const ch = inner[i];
        if (ch === "'" || ch === '"' || ch === "`") { i = skipQuotedLiteral(inner, i); continue; }
        if (ch === "(") depthParen++;
        else if (ch === ")") depthParen--;
        else if (ch === "{") depthBrace++;
        else if (ch === "}") depthBrace--;
        else if (ch === "[") depthBracket++;
        else if (ch === "]") depthBracket--;
        else if (ch === "," && depthParen === 0 && depthBrace === 0 && depthBracket === 0) {
            parts.push([start, i]);
            start = i + 1;
        }
        i++;
    }
    parts.push([start, inner.length]);
    const out = [];
    for (const [s, e] of parts) {
        const raw = inner.slice(s, e);
        const trimmed = raw.trim();
        if (!trimmed) continue;
        const leading = raw.length - raw.trimStart().length;
        out.push({ text: trimmed, start: baseOffset + s + leading, end: baseOffset + s + leading + trimmed.length });
    }
    return out;
}

/** 取对象/表达式文本内顶层第一个冒号下标。 */
function findTopLevelColon(raw) {
    let depthParen = 0;
    let depthBrace = 0;
    let depthBracket = 0;
    let i = 0;
    while (i < raw.length) {
        const ch = raw[i];
        if (ch === "'" || ch === '"' || ch === "`") { i = skipQuotedLiteral(raw, i); continue; }
        if (ch === "(") depthParen++;
        else if (ch === ")") depthParen--;
        else if (ch === "{") depthBrace++;
        else if (ch === "}") depthBrace--;
        else if (ch === "[") depthBracket++;
        else if (ch === "]") depthBracket--;
        else if (ch === ":" && depthParen === 0 && depthBrace === 0 && depthBracket === 0) return i;
        i++;
    }
    return -1;
}

/** 递归收集 spread 分支中的嵌套对象属性（如 ...(cond ? {} : { "custom-x": "" })）。 */
function collectNestedObjectProperties(text, start, end) {
    const props = [];
    let i = start;
    while (i < end) {
        const ch = text[i];
        if (ch === "'" || ch === '"' || ch === "`") { i = skipQuotedLiteral(text, i); continue; }
        if (ch === "{") {
            const close = findMatchingDelimiter(text, i, "{", "}");
            if (close === -1 || close > end) break;
            props.push(...collectObjectLiteralProperties(text, i));
            i = close + 1;
            continue;
        }
        i++;
    }
    return props;
}

/** 收集对象字面量的属性（key/value 文本及绝对偏移）；spread 分支内的对象属性也递归收集。 */
function collectObjectLiteralProperties(text, openBraceIndex) {
    const close = findMatchingDelimiter(text, openBraceIndex, "{", "}");
    if (close === -1) return [];
    const innerStart = openBraceIndex + 1;
    const inner = text.slice(innerStart, close);
    const entries = splitTopLevelPartsWithOffsets(inner, innerStart);
    const props = [];
    for (const entry of entries) {
        const raw = entry.text;
        if (!raw) continue;
        if (raw.startsWith("...")) {
            props.push(...collectNestedObjectProperties(text, entry.start + 3, entry.end));
            continue;
        }
        const colon = findTopLevelColon(raw);
        if (colon === -1) continue;
        const key = raw.slice(0, colon).trim();
        const valueRaw = raw.slice(colon + 1);
        const value = valueRaw.trim();
        if (!key || !value) continue;
        props.push({ key, value, start: entry.start });
    }
    return props;
}

/** 在对象字面量顶层查找指定属性（用于 fetchSyncPost/request 的 attrs 字段）。 */
function findTopLevelObjectProperty(text, openBraceIndex, keyName) {
    const close = findMatchingDelimiter(text, openBraceIndex, "{", "}");
    if (close === -1) return null;
    const inner = text.slice(openBraceIndex + 1, close);
    const entries = splitTopLevelPartsWithOffsets(inner, openBraceIndex + 1);
    for (const entry of entries) {
        if (entry.text.startsWith("...")) continue;
        const colon = findTopLevelColon(entry.text);
        if (colon === -1) continue;
        const key = entry.text.slice(0, colon).trim();
        if (key === keyName || key === `"${keyName}"` || key === `'${keyName}'`) {
            const valueRaw = entry.text.slice(colon + 1);
            const leading = valueRaw.length - valueRaw.trimStart().length;
            const value = valueRaw.trim();
            if (!value) return null;
            return { value, offset: entry.start + colon + 1 + leading };
        }
    }
    return null;
}

/** 查找同文件内 `const/let/var <name> ... = {` 的对象字面量左花括号偏移。 */
function findVariableObjectLiteralBrace(text, name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`\\b(?:const|let|var)\\s+${escaped}\\b`, "g");
    let m;
    while ((m = re.exec(text))) {
        let i = m.index + m[0].length;
        let depthAngle = 0;
        const limit = Math.min(text.length, i + 500);
        while (i < limit) {
            const ch = text[i];
            if (ch === "<") depthAngle++;
            else if (ch === ">" && depthAngle > 0) depthAngle--;
            if (ch === "=" && text[i + 1] !== "=" && text[i + 1] !== ">" && text[i - 1] !== "=" && text[i - 1] !== "!" && text[i - 1] !== "<" && text[i - 1] !== ">") {
                let j = i + 1;
                while (j < limit && /\s/.test(text[j])) j++;
                if (text[j] === "{") return j;
                break;
            }
            i++;
        }
    }
    return -1;
}

function offsetToLineIndex(lineStarts, offset) {
    let lo = 0;
    let hi = lineStarts.length - 1;
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (lineStarts[mid] <= offset) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

function buildLineStarts(text) {
    const starts = [0];
    for (let i = 0; i < text.length; i++) if (text[i] === "\n") starts.push(i + 1);
    return starts;
}

/** 判断值表达式是否为空串清除（直接 "" / '' / `` / 三元或兜底分支为 ""）。 */
function isEmptyStringValueExpr(value) {
    const v = String(value || "").trim();
    if (/^(?:""|''|``)$/.test(v)) return true;
    if (/(?:\?|:|\|\||\?\?)\s*(?:""|''|``)\s*$/.test(v)) return true;
    if (/\?\s*(?:""|''|``)\s*:/.test(v)) return true;
    return false;
}

/** 明显非 string/null 的字面量值（保守模式：仅 number / boolean / undefined 裸字面量）。 */
function isClearlyNonStringLiteralValue(value) {
    return /^(?:-?\d+(?:\.\d+)?|true|false|undefined)$/.test(String(value || "").trim());
}

/** 收集文件内同名局部绑定（import / 声明 / 解构 / 参数），用于避免把本地 confirm 帮助函数误报为原生弹窗。 */
function collectShadowedDialogBindings(noStringsCode) {
    const shadowed = new Set();
    const addIfDialogName = (name) => { if (REDLINE_DIALOG_NAMES.includes(name)) shadowed.add(name); };
    let m;
    const importRe = /\bimport\s+(?:type\s+)?\{([\s\S]*?)\}\s*from\b/g;
    while ((m = importRe.exec(noStringsCode))) {
        for (const spec of m[1].split(",")) {
            const part = spec.trim().replace(/^type\s+/, "");
            if (!part) continue;
            const asMatch = part.match(/^([A-Za-z_$][\w$]*)\s+as\s+([A-Za-z_$][\w$]*)$/);
            addIfDialogName(asMatch ? asMatch[2] : part);
        }
    }
    const fnRe = /\b(?:async\s+)?function\s+(confirm|prompt|alert)\b/g;
    while ((m = fnRe.exec(noStringsCode))) addIfDialogName(m[1]);
    const classRe = /\bclass\s+(confirm|prompt|alert)\b/g;
    while ((m = classRe.exec(noStringsCode))) addIfDialogName(m[1]);
    const varRe = /\b(?:const|let|var)\s+(confirm|prompt|alert)\b\s*(?::[^=;\n]+)?=/g;
    while ((m = varRe.exec(noStringsCode))) addIfDialogName(m[1]);
    const destrRe = /\b(?:const|let|var)\s*\{([^{}]*?)\}\s*(?::[^=;\n]+)?=/g;
    while ((m = destrRe.exec(noStringsCode))) {
        for (const spec of m[1].split(",")) {
            const part = spec.trim().replace(/^\.\.\.\s*/, "");
            if (!part) continue;
            const colon = part.indexOf(":");
            const local = (colon >= 0 ? part.slice(colon + 1) : part).trim().match(/^[A-Za-z_$][\w$]*/)?.[0];
            if (local) addIfDialogName(local);
        }
    }
    const addParams = (paramText) => {
        for (const spec of paramText.split(",")) {
            const part = spec.trim();
            if (!part) continue;
            if (part.startsWith("{")) {
                const end = part.lastIndexOf("}");
                if (end > 0) {
                    for (const sub of part.slice(1, end).split(",")) {
                        const s = sub.trim().replace(/^\.\.\.\s*/, "");
                        if (!s) continue;
                        const colon = s.indexOf(":");
                        const local = (colon >= 0 ? s.slice(colon + 1) : s).trim().match(/^[A-Za-z_$][\w$]*/)?.[0];
                        if (local) addIfDialogName(local);
                    }
                }
            } else {
                const local = part.match(/^([A-Za-z_$][\w$]*)/)?.[1];
                if (local) addIfDialogName(local);
            }
        }
    };
    const fnParamRe = /\bfunction\s*[A-Za-z_$]*\s*\(([^)]*)\)/g;
    while ((m = fnParamRe.exec(noStringsCode))) addParams(m[1]);
    const arrowParamRe = /\(([^()]*)\)\s*=>/g;
    while ((m = arrowParamRe.exec(noStringsCode))) addParams(m[1]);
    return shadowed;
}

/** 仓库级预扫描：找出「函数体内直接把某参数传给 setBlockAttrs/setAttrs」的属性写 helper 及其参数下标。 */
function discoverAttrWriterHelpers(fileEntries) {
    const helpers = new Map();
    const directCallRe = /\b(?:setBlockAttrs|setAttrs|setAttrsFn)\s*\(/;
    const apiPathRe = /["'`]\/api\/attr\/setBlockAttrs["'`]/;
    for (const { content } of fileEntries) {
        const text = maskCommentsPreserveLayout(content);
        const fnRe = /\b(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(/g;
        let m;
        while ((m = fnRe.exec(text))) {
            const name = m[1];
            if (REDLINE_ATTR_API_NAMES.includes(name)) continue;
            const openParen = fnRe.lastIndex - 1;
            const closeParen = findMatchingDelimiter(text, openParen, "(", ")");
            if (closeParen === -1) continue;
            const paramsText = text.slice(openParen + 1, closeParen);
            let brace = closeParen + 1;
            while (brace < text.length && text[brace] !== "{") brace++;
            if (brace >= text.length) continue;
            const bodyEnd = findMatchingDelimiter(text, brace, "{", "}");
            if (bodyEnd === -1) continue;
            const body = text.slice(brace, bodyEnd + 1);
            if (!directCallRe.test(body) && !apiPathRe.test(body)) continue;
            const params = splitTopLevelPartsWithOffsets(paramsText, openParen + 1).map((p) => p.text.match(/^([A-Za-z_$][\w$]*)/)?.[1] || "");
            let paramIndex = -1;
            const bodyCallRe = /\b(?:setBlockAttrs|setAttrs|setAttrsFn)\s*\(/g;
            let cm;
            while ((cm = bodyCallRe.exec(body))) {
                const open = cm.index + cm[0].length - 1;
                const close = findMatchingDelimiter(body, open, "(", ")");
                if (close === -1) continue;
                const args = splitTopLevelPartsWithOffsets(body.slice(open + 1, close), open + 1);
                if (args.length < 2) continue;
                const arg2 = args[1].text.trim();
                const idx = params.findIndex((p) => p && p === arg2);
                if (idx >= 0) { paramIndex = idx; break; }
            }
            if (paramIndex >= 0) helpers.set(name, paramIndex);
        }
    }
    return helpers;
}

/* ---------- 新禁令规则：裸 SQL / 裸 innerHTML / 高危空 catch ---------- */

const REDLINE_SQL_ENDPOINT = "/api/query/sql";
const REDLINE_INNERHTML_ASSIGN_RE = /\.innerHTML\s*(\+?=)(?!=)/g;
const REDLINE_WRITE_CALL_RE = /\b(?:setBlockAttrs|setAttrs|setAttrsFn|updateBlock|appendBlock|insertBlock|deleteBlock|removeBlock|removeDoc|removeDocByID|removeFile|removeFileByID|putFile|uploadFile|writeFile|writePost|saveData|saveSettings\w*|persist\w*|rollback\w*|restore\w*|flush\w*|enroll\w*|manageFlash\w*|transaction\w*|moveDocs|createDoc\w*|renameDoc|deleteDoc\w*|removeAsset\w*|writeChange|writeLedger\w*|write\w*|save\w*)\s*\(/;
const REDLINE_API_WRITE_RE = /["'`]\/api\/(?:attr\/(?:setBlockAttrs|setAttrs)|block\/(?:updateBlock|appendBlock|insertBlock|deleteBlock|moveBlock|transactions)|file\/(?:putFile|writeFile|removeFile|removeFileByID)|filetree\/(?:createDocWithMd|createDoc|renameDoc|removeDoc|removeDocByID|moveDocs|move|changeSort)|notebook\/(?:create|rename|open|close|remove|setConf)|snippet\/(?:setSnippet|removeSnippet)|av\/|transactions|importStdMd|exportMdContent)[/"'`]/;

/** 判断 `.innerHTML =` 右侧是否为空字符串清除（空串/空模板清屏允许，非空赋值视为裸 innerHTML）。 */
function isEmptyInnerHtmlAssignment(raw, eqEnd) {
    let i = eqEnd;
    while (i < raw.length && /\s/.test(raw[i])) i++;
    const quote = raw[i];
    if (quote !== "'" && quote !== '"' && quote !== "`") return false;
    let j = i + 1;
    while (j < raw.length) {
        if (raw[j] === "\\") { j += 2; continue; }
        if (raw[j] === quote) break;
        j++;
    }
    if (j >= raw.length) return false;
    if (raw.slice(i + 1, j).trim() !== "") return false;
    let k = j + 1;
    while (k < raw.length && /[ \t]/.test(raw[k])) k++;
    return k >= raw.length || raw[k] === ";" || raw[k] === "," || raw[k] === ")" || raw[k] === "}" || raw[k] === "\n" || raw[k] === "\r";
}

function findMatchingOpenBrace(text, closeIdx) {
    let depth = 0;
    for (let i = closeIdx; i >= 0; i--) {
        if (text[i] === "}") depth++;
        else if (text[i] === "{") {
            depth--;
            if (depth === 0) return i;
        }
    }
    return -1;
}

/** 收集「try 内含写/持久化/删除/内核写 API 调用但 catch 体为空（仅空白/注释）」的高危吞错位置。 */
function collectRiskyEmptyCatches(raw, preserved, noStrings, lineStarts, rawLines, rel) {
    const hits = [];
    const catchRe = /\bcatch\b/g;
    let m;
    while ((m = catchRe.exec(noStrings))) {
        const start = m.index;
        const prev = start > 0 ? noStrings[start - 1] : "";
        if (prev === "." || prev === "$" || /[\w]/.test(prev)) continue;
        let i = catchRe.lastIndex;
        while (i < noStrings.length && /\s/.test(noStrings[i])) i++;
        if (noStrings[i] === "(") {
            const closeParen = findMatchingDelimiter(noStrings, i, "(", ")");
            if (closeParen < 0) continue;
            i = closeParen + 1;
            while (i < noStrings.length && /\s/.test(noStrings[i])) i++;
        }
        if (noStrings[i] !== "{") continue;
        const open = i;
        const close = findMatchingDelimiter(noStrings, open, "{", "}");
        if (close < 0) continue;
        if (noStrings.slice(open + 1, close).trim() !== "") continue;

        // 空 catch：向前寻找紧邻的 try { ... }（允许 } finally {} 等? 仅紧邻 try 块）
        let j = start - 1;
        while (j >= 0 && /\s/.test(noStrings[j])) j--;
        let tryOpen = -1;
        if (noStrings[j] === "}") {
            const tryClose = j;
            const maybeOpen = findMatchingOpenBrace(noStrings, tryClose);
            if (maybeOpen >= 0) {
                let k = maybeOpen - 1;
                while (k >= 0 && /\s/.test(noStrings[k])) k--;
                if (k >= 2 && noStrings.slice(k - 2, k + 1) === "try") {
                    const beforeTry = k - 3 >= 0 ? noStrings[k - 3] : "";
                    if (!(beforeTry === "." || beforeTry === "$" || /[\w]/.test(beforeTry))) {
                        tryOpen = maybeOpen;
                    }
                }
            }
        }
        if (tryOpen < 0) continue;
        // 找 try 的闭合花括号：从 tryOpen 向后配对（noStrings 已屏蔽字符串/注释）
        let depth = 0;
        let tryClose = -1;
        for (let k = tryOpen; k < start; k++) {
            if (noStrings[k] === "{") depth++;
            else if (noStrings[k] === "}") { depth--; if (depth === 0) { tryClose = k; break; } }
        }
        if (tryClose < 0) continue;
        const pBody = preserved.slice(tryOpen + 1, tryClose);
        const nBody = noStrings.slice(tryOpen + 1, tryClose);
        const risky = REDLINE_API_WRITE_RE.test(pBody) || REDLINE_WRITE_CALL_RE.test(nBody);
        if (!risky) continue;

        const catchLineIdx = offsetToLineIndex(lineStarts, start);
        const tryLineIdx = offsetToLineIndex(lineStarts, tryOpen);
        const endLineIdx = offsetToLineIndex(lineStarts, close);
        let whitelisted = false;
        for (let li = Math.max(0, tryLineIdx - 1); li <= Math.min(rawLines.length - 1, endLineIdx); li++) {
            if (lineAllowsRule(rawLines[li], "empty-catch-risky")) { whitelisted = true; break; }
        }
        if (whitelisted) continue;
        hits.push({
            rule: "empty-catch-risky",
            file: rel,
            line: catchLineIdx + 1,
            snippet: String(rawLines[catchLineIdx] || "").trim().slice(0, 120),
        });
    }
    return hits;
}

/* ---------- 文件枚举 ---------- */

function listRedlineSourceFiles(repoPath, srcDir, excludedRelPaths) {
    const files = [];
    const walk = (dir) => {
        if (!fs.existsSync(dir)) return;
        for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
            const full = path.join(dir, entry.name);
            const rel = path.relative(repoPath, full).split(path.sep).join("/");
            if (entry.isDirectory()) {
                if (entry.name === "node_modules" || entry.name === "dist" || entry.name === "tests" || entry.name === "__tests__") continue;
                if (rel.startsWith("src/libs/lv-") || rel === "src/libs/ui" || rel.startsWith("src/render/lv-") || rel === "src/render/ui") continue;
                walk(full);
                continue;
            }
            if (!/\.(ts|js|svelte|mjs|cjs)$/i.test(entry.name)) continue;
            if (/\.(?:test|spec)\.[^.]+$/i.test(entry.name)) continue;
            if (rel.startsWith("src/libs/lv-") || rel.startsWith("src/render/lv-") || excludedRelPaths.has(rel)) continue;
            files.push({ full, rel });
        }
    };
    walk(srcDir);
    return files;
}

function scanRepoContents({ id, name, repoPath, fileEntries }) {
    const attrHelpers = discoverAttrWriterHelpers(fileEntries);
    const hits = {
        "naked-native-dialog": [],
        "naked-sql-query": [],
        "naked-innerhtml": [],
        "empty-catch-risky": [],
        "naked-node-id-query": [],
        "setBlockAttrs-empty-custom": [],
        "setBlockAttrs-non-string-value": [],
    };
    const auditKeys = new Set();
    const addAudit = (rule, file, lineZeroBased, snippet) => {
        const key = `${rule}|${file}|${lineZeroBased}`;
        if (auditKeys.has(key)) return;
        auditKeys.add(key);
        hits[rule].push({ rule, file, line: lineZeroBased + 1, snippet: String(snippet || "").trim().slice(0, 120) });
    };

    for (const { rel, content } of fileEntries) {
        const masked = maskCommentsPreserveLayout(content);
        const noStrings = maskCommentsAndStrings(content);
        const rawLines = content.split(/\r?\n/);
        const maskedLines = masked.split(/\r?\n/);
        const noStringLines = noStrings.split(/\r?\n/);
        const lineStarts = buildLineStarts(masked);
        const shadowedDialogs = collectShadowedDialogBindings(noStrings);

        // 1. 原生弹窗：window/globalThis/self + 裸全局 confirm/prompt/alert（排除本地同名绑定与方法声明）
        for (let idx = 0; idx < noStringLines.length; idx++) {
            const line = noStringLines[idx];
            if (!line.trim()) continue;
            if (isRedlineWhitelisted(rawLines, idx, "naked-native-dialog")) continue;
            let hit = REDLINE_NATIVE_DIALOG_EXPLICIT_RE.test(line);
            if (!hit && !REDLINE_METHOD_DECL_RE.test(line)) {
                REDLINE_NATIVE_DIALOG_BARE_RE.lastIndex = 0;
                let m;
                while ((m = REDLINE_NATIVE_DIALOG_BARE_RE.exec(line))) {
                    const name = m[1];
                    if (shadowedDialogs.has(name)) continue;
                    const before = line.slice(0, m.index);
                    if (/(?:^|[^\w$])function\s*$/.test(before)) continue;
                    hit = true;
                    break;
                }
            }
            if (hit) {
                hits["naked-native-dialog"].push({ file: rel, line: idx + 1, snippet: String(rawLines[idx] || "").trim().slice(0, 120) });
            }
        }

        // 2. 裸 /api/query/sql 字面量（屏蔽注释后仍存在的业务代码字符串）
        for (let idx = 0; idx < maskedLines.length; idx++) {
            const line = maskedLines[idx];
            if (!line.includes(REDLINE_SQL_ENDPOINT)) continue;
            if (isRedlineWhitelisted(rawLines, idx, "naked-sql-query")) continue;
            hits["naked-sql-query"].push({ rule: "naked-sql-query", file: rel, line: idx + 1, snippet: String(rawLines[idx] || "").trim().slice(0, 120) });
        }

        // 3. 裸非空 .innerHTML = / +=（字符串内容屏蔽后定位赋值，空串清屏允许）
        REDLINE_INNERHTML_ASSIGN_RE.lastIndex = 0;
        let im;
        while ((im = REDLINE_INNERHTML_ASSIGN_RE.exec(noStrings))) {
            const eqEnd = im.index + im[0].length;
            if (isEmptyInnerHtmlAssignment(content, eqEnd)) continue;
            const lineIdx = offsetToLineIndex(lineStarts, im.index);
            if (isRedlineWhitelisted(rawLines, lineIdx, "naked-innerhtml")) continue;
            hits["naked-innerhtml"].push({ rule: "naked-innerhtml", file: rel, line: lineIdx + 1, snippet: String(rawLines[lineIdx] || "").trim().slice(0, 120) });
        }

        // 4. 高危空 catch（try 内含写/删除/持久化调用、catch 体仅空白/注释）
        hits["empty-catch-risky"].push(...collectRiskyEmptyCatches(content, masked, noStrings, lineStarts, rawLines, rel));

        // 5. 裸 document.querySelector('[data-node-id=...')（未限定 .protyle-wysiwyg）
        for (let idx = 0; idx < maskedLines.length; idx++) {
            const codeLine = maskedLines[idx];
            if (!codeLine.trim()) continue;
            if (
                /\bdocument\.querySelector(?:All)?\s*\([^)]*\[data-node-id\b/.test(codeLine) &&
                !codeLine.includes(".protyle-wysiwyg") &&
                !isRedlineWhitelisted(rawLines, idx, "naked-node-id-query")
            ) {
                hits["naked-node-id-query"].push({ rule: "naked-node-id-query", file: rel, line: idx + 1, snippet: codeLine.trim().slice(0, 120) });
            }
        }

        // 6. 空串清属性 / 属性值类型审计：解析 setBlockAttrs/setAttrs 及其属性写 helper 的 attrs 对象
        const auditAttrExpression = (exprText, exprOffset) => {
            const text = String(exprText || "").trim();
            if (!text) return;
            let openBrace = -1;
            if (text.startsWith("{")) {
                const leading = exprText.length - exprText.trimStart().length;
                openBrace = exprOffset + leading;
            } else if (/^[A-Za-z_$][\w$]*$/.test(text)) {
                openBrace = findVariableObjectLiteralBrace(masked, text);
            }
            if (openBrace === -1) return;
            const props = collectObjectLiteralProperties(masked, openBrace);
            for (const prop of props) {
                const lineIdx = offsetToLineIndex(lineStarts, prop.start);
                const snippet = maskedLines[lineIdx] || "";
                const isComputedKey = prop.key.startsWith("[") && prop.key.endsWith("]");
                const isLiteralCustomKey = /^["']custom-[a-z0-9_-]+["']$/i.test(prop.key);
                if ((isLiteralCustomKey || isComputedKey) && isEmptyStringValueExpr(prop.value)) {
                    addAudit("setBlockAttrs-empty-custom", rel, lineIdx, snippet);
                }
                if (isClearlyNonStringLiteralValue(prop.value)) {
                    addAudit("setBlockAttrs-non-string-value", rel, lineIdx, snippet);
                }
            }
        };

        // 6a. 直接 setBlockAttrs/setAttrs/setAttrsFn 调用
        const directRe = /\b(setBlockAttrs|setAttrs|setAttrsFn)\s*\(/g;
        let dm;
        while ((dm = directRe.exec(masked))) {
            const lineStart = masked.lastIndexOf("\n", dm.index) + 1;
            const before = masked.slice(lineStart, dm.index);
            if (/(?:^|[^\w$])function\s*$/.test(before)) continue;
            const open = dm.index + dm[0].length - 1;
            const close = findMatchingDelimiter(masked, open, "(", ")");
            if (close === -1) continue;
            const args = splitTopLevelPartsWithOffsets(masked.slice(open + 1, close), open + 1);
            if (args.length >= 2) auditAttrExpression(args[1].text, args[1].start);
        }

        // 6b. API 字符串路径：fetchSyncPost("/api/attr/setBlockAttrs", { id, attrs: {...} }) / request("setBlockAttrs", {...})
        const apiStringRe = /(["'`])(?:\/api\/attr\/setBlockAttrs|setBlockAttrs)\1/g;
        let am;
        while ((am = apiStringRe.exec(masked))) {
            let j = apiStringRe.lastIndex;
            while (j < masked.length && /\s/.test(masked[j])) j++;
            if (masked[j] !== ",") continue;
            j++;
            while (j < masked.length && /\s/.test(masked[j])) j++;
            if (masked[j] !== "{") continue;
            const attrsProp = findTopLevelObjectProperty(masked, j, "attrs");
            if (attrsProp) auditAttrExpression(attrsProp.value, attrsProp.offset);
        }

        // 6c. 属性写 helper 调用（如 writeAnnotationAttrs(targetId, { ... })）
        for (const [helperName, paramIndex] of attrHelpers.entries()) {
            const escaped = helperName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
            const helperRe = new RegExp(`\\b${escaped}\\s*\\(`, "g");
            let hm;
            while ((hm = helperRe.exec(masked))) {
                const lineStart = masked.lastIndexOf("\n", hm.index) + 1;
                const before = masked.slice(lineStart, hm.index);
                if (/(?:^|[^\w$])function\s*$/.test(before)) continue;
                const open = hm.index + hm[0].length - 1;
                const close = findMatchingDelimiter(masked, open, "(", ")");
                if (close === -1) continue;
                const args = splitTopLevelPartsWithOffsets(masked.slice(open + 1, close), open + 1);
                if (args.length > paramIndex) auditAttrExpression(args[paramIndex].text, args[paramIndex].start);
            }
        }
    }

    const repoBaseline = REDLINE_BASELINE[id] || {};
    const violations = [];
    const baselines = [];
    const audits = [
        ...hits["setBlockAttrs-empty-custom"],
        ...hits["setBlockAttrs-non-string-value"],
    ].sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);

    for (const ruleId of REDLINE_HARD_RULES) {
        const byFile = new Map();
        for (const h of hits[ruleId]) {
            if (!byFile.has(h.file)) byFile.set(h.file, []);
            byFile.get(h.file).push(h);
        }
        for (const [file, fileHits] of byFile.entries()) {
            const allowed = repoBaseline[ruleId]?.[file] ?? 0;
            if (fileHits.length > allowed) {
                violations.push({ rule: ruleId, file, count: fileHits.length, allowed, hits: fileHits });
            } else {
                baselines.push({ rule: ruleId, file, count: fileHits.length, allowed, hits: fileHits });
            }
        }
    }

    return {
        name,
        id,
        scannedFiles: fileEntries.length,
        violations,
        baselines,
        audits,
    };
}

/** 根仓多仓扫描（与 suite.mjs check-redlines 兼容）。targets 需含 id/name/dir/kitRelPath/bridgeRelPath/aiRouterRelPath。 */
export function scanRedlines(targets = [], rootDir = process.cwd()) {
    const repos = [];
    let totalViolations = 0;
    let totalBaselines = 0;
    let totalAudits = 0;

    for (const p of targets) {
        const repoPath = path.join(rootDir, p.dir);
        const srcDir = path.join(repoPath, "src");
        const excludedRelPaths = new Set(
            [p.kitRelPath, p.bridgeRelPath, p.aiRouterRelPath]
                .concat([
                    path.join(path.dirname(p.kitRelPath || ""), "lv-notice-kit.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "lv-ai-router.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "lv-ui-prefs.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "lv-theme.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "lv-ai-gate.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "lv-focus-trap.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "lv-encrypted-notebook.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "lv-safe-mode.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "lv-en-wire.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "lv-secret-host.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "lv-kernel-mcp.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "core", "lv-doctor.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "core", "lv-migration-dr.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "core", "lv-host-readonly.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "core", "lv-window-bus.ts"),
                    path.join(path.dirname(p.kitRelPath || ""), "core", "lv-bounded-log.ts"),
                ])
                .filter(Boolean)
                .map((x) => String(x).split(path.sep).join("/"))
        );
        // 兼容 targets 直接传入完整 kit 文件目标（kitFileTargets 产出）
        if (Array.isArray(p._kitTargets)) {
            for (const t of p._kitTargets) {
                if (t?.dest) excludedRelPaths.add(String(t.dest).split(path.sep).join("/"));
            }
        }
        const fileEntries = listRedlineSourceFiles(repoPath, srcDir, excludedRelPaths).map(({ full, rel }) => ({
            rel,
            content: fs.readFileSync(full, "utf8"),
        }));
        const repo = scanRepoContents({ id: p.id, name: p.name, repoPath, fileEntries });
        totalViolations += repo.violations.length;
        totalBaselines += repo.baselines.length;
        totalAudits += repo.audits.length;
        repos.push(repo);
    }

    const importantReport = evaluateImportantRatchet(targets, rootDir);
    for (const r of repos) r.important = importantReport.repos.find((x) => x.id === r.id) || null;
    return {
        checkedAt: new Date().toISOString(),
        ok: totalViolations === 0 && importantReport.ok,
        totalViolations: totalViolations + importantReport.totalViolations,
        totalBaselines,
        totalAudits,
        totalImportantViolations: importantReport.totalViolations,
        totalPopupFixedWarnings: importantReport.totalPopupFixedWarnings,
        important: importantReport,
        repos,
    };
}

/* ---------- 单仓离线模式 ---------- */

const STANDALONE_ID_BY_DIR = {
    "小驴打卡": "siyuan-checkin",
    "小驴管家": "siyuan-home",
    "小驴人脉": "siyuan-contacts",
    "siyuan-contacts": "siyuan-contacts",
    "小驴拾遗": "siyuan-glean",
    "小驴闪卡": "siyuan-lv-cards",
    "小驴考试": "siyuan-exam",
    "小驴常用": "xiaolv-common",
    "小驴雷切": "siyuan-speed-switch",
};

function standaloneExcludedRelPaths(repoPath) {
    const excluded = new Set();
    const candidates = [
        "src/ecosystem-bridge-kit.ts", "src/ecosystem-bridge-kit.js",
        "src/libs/ecosystem-bridge-kit.ts", "src/libs/ecosystem-bridge-kit.js",
        "src/api/ecosystem-bridge-kit.ts", "src/api/ecosystem-bridge-kit.js",
        "src/render/ecosystem-bridge-kit.ts", "src/render/ecosystem-bridge-kit.js",
        "src/libs/core/lv-doctor.ts", "src/libs/core/lv-migration-dr.ts",
        "src/libs/core/lv-sync-safe-persist.ts", "src/libs/core/lv-concurrency.ts",
        "src/libs/core/lv-storage-layers.ts", "src/libs/core/lv-ime.ts",
        "src/libs/core/lv-lunar.ts", "src/libs/core/lv-kernel-readonly.ts",
        "src/libs/core/lv-boundary-schema.ts", "src/libs/core/lv-async-scope.ts", "src/libs/core/lv-batch-write.ts",
        "src/libs/core/lv-host-readonly.ts", "src/libs/core/lv-window-bus.ts", "src/libs/core/lv-bounded-log.ts",
        "src/render/core/lv-doctor.ts", "src/render/core/lv-migration-dr.ts",
        "src/render/core/lv-sync-safe-persist.ts", "src/render/core/lv-concurrency.ts",
        "src/render/core/lv-storage-layers.ts", "src/render/core/lv-ime.ts",
        "src/render/core/lv-lunar.ts", "src/render/core/lv-kernel-readonly.ts",
        "src/render/core/lv-boundary-schema.ts", "src/render/core/lv-async-scope.ts", "src/render/core/lv-batch-write.ts",
        "src/render/core/lv-host-readonly.ts", "src/render/core/lv-window-bus.ts", "src/render/core/lv-bounded-log.ts",
    ];
    for (const rel of candidates) {
        if (fs.existsSync(path.join(repoPath, rel))) excluded.add(rel);
    }
    return excluded;
}

/** 单仓扫描：自动识别仓 id（package.json name / 目录名），基线按 id 自动匹配。 */
export function scanStandaloneRepo(repoDir, options = {}) {
    const repoPath = path.resolve(repoDir);
    let pkg = {};
    try {
        pkg = JSON.parse(fs.readFileSync(path.join(repoPath, "package.json"), "utf8"));
    } catch {}
    const dirName = path.basename(repoPath);
    const id = options.id || (typeof pkg.name === "string" && REDLINE_BASELINE[pkg.name] ? pkg.name : "") ||
        STANDALONE_ID_BY_DIR[dirName] || (typeof pkg.name === "string" ? pkg.name : dirName);
    const name = options.name || (typeof pkg.name === "string" ? pkg.name : dirName);
    const srcDir = path.join(repoPath, "src");
    const excludedRelPaths = standaloneExcludedRelPaths(repoPath);
    const fileEntries = listRedlineSourceFiles(repoPath, srcDir, excludedRelPaths).map(({ full, rel }) => ({
        rel,
        content: fs.readFileSync(full, "utf8"),
    }));
    const repo = scanRepoContents({ id, name, repoPath, fileEntries });
    let important = null;
    try {
        const baseline = loadImportantBaseline(fs.existsSync(importantBaselinePath(repoPath))
            ? importantBaselinePath(repoPath)
            : path.join(path.dirname(fileURLToPath(import.meta.url)), "important-baseline.json"));
        if (baseline.repos && baseline.repos[id]) {
            const ratchet = evaluateImportantRatchet([{ id, dir: repoPath }], repoPath, { baseline });
            important = ratchet.repos[0] || null;
        }
    } catch { /* 基线缺失时单仓静态规则仍独立生效 */ }
    repo.important = important;
    const importantViolations = important ? important.violations.length : 0;
    const report = {
        checkedAt: new Date().toISOString(),
        ok: repo.violations.length === 0 && importantViolations === 0,
        totalViolations: repo.violations.length + importantViolations,
        totalBaselines: repo.baselines.length,
        totalAudits: repo.audits.length,
        totalImportantViolations: importantViolations,
        totalPopupFixedWarnings: important ? important.popupFixedWarnings.length : 0,
        important,
        repos: [repo],
    };
    return report;
}

function formatReport(report) {
    const lines = [];
    lines.push(`小驴生态静态防回潮单仓守卫 (check-redlines standalone) @ ${report.checkedAt}`);
    for (const r of report.repos) {
        const icon = r.violations.length > 0 ? "✗" : "✓";
        lines.push(`${icon} [${r.name || r.id}] id=${r.id} scanned=${r.scannedFiles}, violations=${r.violations.length}, baseline=${r.baselines.length}, audit=${r.audits.length}`);
        for (const v of r.violations) {
            lines.push(`    ❌ [${v.rule}] ${v.file}: 命中 ${v.count} 处（基线上限=${v.allowed}）`);
            for (const h of v.hits) lines.push(`       L${h.line}: ${h.snippet}`);
        }
        for (const b of r.baselines) {
            lines.push(`    ℹ [基线留档/${b.rule}] ${b.file}: ${b.count}/${b.allowed} 处 (L${b.hits.map((x) => x.line).join(",")})`);
        }
        for (const a of r.audits) {
            const rule = a.rule || "setBlockAttrs-empty-custom";
            lines.push(`    ⚠ [审计提示/${rule}] ${a.file}:L${a.line} -> ${a.snippet}`);
        }
        if (r.important) {
            const imp = r.important;
            lines.push(`    ℹ [T-W3-11 棘轮] !important ${imp.important}/${imp.importantAllowed}（样式 ${imp.importantStyle}/脚本 ${imp.importantScript}，共享 kit 已排除 ${imp.sharedKitImportant}） · position:fixed ${imp.positionFixed}/${imp.positionFixedAllowed}`);
            for (const v of imp.violations) lines.push(`    ❌ [${v.rule}] ${v.metric} 命中 ${v.count} 超过基线 ${v.allowed}（+${v.delta}）`);
            for (const w of imp.popupFixedWarnings || []) lines.push(`    ⚠ [弹窗 position:fixed 告警] ${w.file}:L${w.line} -> ${w.snippet}`);
        }
    }
    lines.push(report.ok ? "✅ check-redlines 全绿（0 新增违规）" : "❌ check-redlines 拦截：发现新增/超基线高危回潮");
    return lines.join("\n");
}

function parseStandaloneArgs(argv) {
    const opts = { root: "", json: false, id: "", help: false };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === "--json") opts.json = true;
        else if (a === "--help" || a === "-h") opts.help = true;
        else if (a === "--root" || a === "--repo") { opts.root = argv[++i] || ""; }
        else if (a === "--id") { opts.id = argv[++i] || ""; }
        else if (a.startsWith("--root=")) opts.root = a.slice(7);
        else if (a.startsWith("--id=")) opts.id = a.slice(5);
        else if (!a.startsWith("-") && !opts.root) opts.root = a;
    }
    return opts;
}

function runStandaloneCli() {
    const opts = parseStandaloneArgs(process.argv.slice(2));
    if (opts.help) {
        console.log("用法: node scripts/check-redlines.mjs [repoDir] [--root <dir>] [--json] [--id <repoId>]");
        console.log("扫描单仓 src/ 业务源码（排除测试/dist/node_modules 与 sync-kit 托管 lv-* 文件），零依赖可离线运行。");
        console.log(`硬性规则: ${REDLINE_HARD_RULES.join(", ")}`);
        return 0;
    }
    const repoDir = path.resolve(opts.root || process.cwd());
    if (!fs.existsSync(repoDir)) {
        console.error(`❌ 仓目录不存在: ${repoDir}`);
        return 2;
    }
    const report = scanStandaloneRepo(repoDir, opts.id ? { id: opts.id } : {});
    if (opts.json) console.log(JSON.stringify(report, null, 2));
    else console.log(formatReport(report));
    return report.ok ? 0 : 1;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    process.exit(runStandaloneCli());
}

export { maskCommentsPreserveLayout, maskCommentsAndStrings };
