/**
 * 深度健康检查（D12 最小版）：登记存在 ≠ 健康。
 * 对每个启用模块实际发起读取，报告行数、读取完整性、schema 声明但台账缺失的列，
 * 以及建库/读取错误。结果带检查时间；只读，不修复（修复动作属 F07 局部修复，另行）。
 * §15/201 波：读取前先查文档存在性——被移入回收站/删除的台账给出明确的重建指引，
 * 不与其他内核错误混作一团。
 */
import { formatUserKernelError } from "@/core/siyuan-transport";
import type { HomeSettings } from "@/types";
import { listNotebooks, renderLedgerAll, sql } from "./siyuan";
import { registerDoctorChecks, type LvDoctorCheckResult, type LvDoctorSnapshot } from "@/libs/lv-en-wire";
import { unregisterDoctorCheck } from "./doctor-check-cleanup";
import { lastStudyReadStatus } from "./study/study-read";
import {
    reconcileLiveColumns,
    type ColumnTypeDriftIssue,
    type SelectEnumCoverageIssue,
} from "./provision-common";
import { summarizeModuleFieldCapabilities } from "./field-capability-matrix";
import type { ColumnDef } from "./schema-types";

export interface ModuleHealth {
    moduleId: string;
    ok: boolean;
    /** 台账行数（render 视图行数） */
    rows?: number;
    /** 读取是否完整（false = 返回行数 < rowCount，扫描可能遗漏） */
    complete?: boolean;
    /** schema 声明但 dbRef.columns 或真实 AV 缺失的列 key */
    missingColumns?: string[];
    /** dbRef.columns 有登记但真实 AV 已不存在的幽灵列 key */
    ghostColumns?: string[];
    /** 真实 AV 列类型与 schema 期望不一致的漂移告警（绝不自动覆盖/删除用户原列） */
    typeDrifts?: ColumnTypeDriftIssue[];
    /** 与 typeDrifts 等价的结构化 schema 问题清单 */
    schemaIssues?: ColumnTypeDriftIssue[];
    /** select / mSelect 列枚举覆盖状态（标明是否仅应用层约束还是已同步至 AV 原生选项） */
    selectEnumCoverage?: {
        totalSelectCols: number;
        syncedCols: number;
        appLayerOnlyCols: number;
        issues: SelectEnumCoverageIssue[];
    };
    /** 通用表单 / 专用面板 / 仅原生 AV 的字段能力摘要 */
    fieldCapabilitySummary?: {
        totalFields: number;
        genericFormCount: number;
        specializedCount: number;
        nativeOnlyCount: number;
        nativeOnlyFields: string[];
    };
    /** 台账所在笔记本当前处于关闭状态（健康检查只读，不会替用户解锁/打开笔记本） */
    notebookClosed?: boolean;
    error?: string;
}

export interface HealthReport {
    at: string;
    modules: ModuleHealth[];
}

export async function runHealthCheck(
    settings: HomeSettings,
    schemaCatalog: Record<string, { columns?: Array<{ key: string; type?: string; options?: string[]; default?: string }> }>,
): Promise<HealthReport> {
    const checkModule = async (moduleId: string): Promise<ModuleHealth> => {
        const ref = settings.dbRefs[moduleId];
        const schema = schemaCatalog[moduleId];
        if (!ref?.avId || !ref.columns) {
            return { moduleId, ok: false, error: "not provisioned" };
        }
        try {
            if (ref.docId) {
                // 文档根块 id 即 docId；回收站/删除的文档已退出 blocks 索引。
                // 索引延迟（E5）可致瞬时查空——判缺失前延迟复检一次，避免误报。
                const exists = async () =>
                    (await sql<{ id: string }>(`SELECT id FROM blocks WHERE id='${ref.docId!.replace(/'/g, "''")}' LIMIT 1`)).length > 0;
                if (!(await exists())) {
                    // L-02：健康检查声明只读，绝不替用户 openNotebook 解锁关闭的笔记本；
                    // 只报告“笔记本关闭/台账不可读”，由用户主动打开后重试。
                    let closedTarget = false;
                    const candidateNotebookId = ref.notebook || settings.targetNotebookId;
                    try {
                        const notebooks = await listNotebooks();
                        if (Array.isArray(notebooks) && notebooks.length > 0) {
                            const closedTargets = candidateNotebookId
                                ? notebooks.filter((nb) => nb.id === candidateNotebookId && nb.closed)
                                : notebooks.filter((nb) => nb.closed);
                            closedTarget = closedTargets.length > 0;
                        }
                    } catch {
                        // 列表读取失败时按“未关闭”继续只读复检，不产生任何写/解锁副作用
                    }
                    if (closedTarget) {
                        return {
                            moduleId,
                            ok: false,
                            notebookClosed: true,
                            error: "ledger notebook is closed — open the notebook in SiYuan and retry",
                        };
                    }
                    await new Promise((r) => setTimeout(r, 600));
                    if (!(await exists())) {
                        return {
                            moduleId,
                            ok: false,
                            error: "ledger document missing (deleted or in trash?) — rebuild from the ledger page",
                        };
                    }
                }
            }
            const read = await renderLedgerAll(ref.avId);
            const reconciled = reconcileLiveColumns({
                moduleId,
                schema: { columns: (schema?.columns ?? []) as any },
                existing: ref.columns,
                knownColumns: read.columns ?? [],
                reconcileGhostColumns: false,
            });
            const missing = reconciled.missingColumns;
            const ghostColumns = reconciled.ghostColumns;
            const typeDrifts = reconciled.typeDrifts;
            const syncedCols = reconciled.selectCoverage.filter((s) => s.kernelOptionsAvailable && s.missingOptions.length === 0).length;
            const selectEnumCoverage = reconciled.selectCoverage.length > 0
                ? {
                    totalSelectCols: reconciled.selectCoverage.length,
                    syncedCols,
                    appLayerOnlyCols: reconciled.selectCoverage.length - syncedCols,
                    issues: reconciled.selectCoverage.filter((s) => !s.kernelOptionsAvailable || s.missingOptions.length > 0),
                }
                : undefined;
            const typedCols = (schema?.columns ?? []).filter((c): c is ColumnDef => Boolean(c.type));
            const fieldCapabilitySummary = typedCols.length > 0 && typedCols.length === (schema?.columns ?? []).length
                ? (() => {
                    const summary = summarizeModuleFieldCapabilities(moduleId, { columns: typedCols });
                    return {
                        totalFields: summary.totalFields,
                        genericFormCount: summary.genericFormCount,
                        specializedCount: summary.specializedCount,
                        nativeOnlyCount: summary.nativeOnlyCount,
                        nativeOnlyFields: summary.nativeOnlyFields,
                    };
                })()
                : undefined;

            const errors: string[] = [];
            if (!read.complete) errors.push(`incomplete read (${read.rows.length}/${read.rowCount})`);
            if (missing.length > 0) errors.push(`missing schema columns: ${missing.join(", ")}`);
            if (typeDrifts.length > 0) {
                errors.push(
                    `column type drift (user column preserved): ${typeDrifts.map((d) => `${d.colKey}(expected ${d.expectedType}, actual ${d.actualType})`).join(", ")}`,
                );
            }
            return {
                moduleId,
                // A complete read is necessary but not sufficient: the provisioned
                // attribute view must also contain every schema-declared column with compatible types.
                ok: read.complete && missing.length === 0 && typeDrifts.length === 0,
                rows: read.rows.length,
                complete: read.complete,
                missingColumns: missing,
                ...(ghostColumns.length > 0 ? { ghostColumns } : {}),
                ...(typeDrifts.length > 0 ? { typeDrifts, schemaIssues: typeDrifts } : {}),
                ...(selectEnumCoverage ? { selectEnumCoverage } : {}),
                ...(fieldCapabilitySummary ? { fieldCapabilitySummary } : {}),
                error: errors.length > 0 ? errors.join("; ") : undefined,
            };
        } catch (e) {
            return { moduleId, ok: false, error: formatUserKernelError(e) };
        }
    };

    // 有界并发读取：大库多模块时避免 30 个台账完全串行阻塞，同时控制内核瞬时压力。
    const ids = settings.enabledModules;
    const modules = new Array<ModuleHealth>(ids.length);
    let cursor = 0;
    const worker = async () => {
        while (true) {
            const index = cursor++;
            if (index >= ids.length) return;
            modules[index] = await checkModule(ids[index]);
        }
    };
    await Promise.all(Array.from({ length: Math.min(4, ids.length) }, worker));
    return { at: new Date().toISOString(), modules };
}

/* ---------------- EN-01 Wave 1b：管家数据质量只读 Doctor 探针 ---------------- */

/** 同步读取共享 AI 路由配置（由已加载的 lv-ai-router 挂到 window；未加载时返回 null）。 */
function doctorAiConfig(): any {
    const loader = (globalThis as any)?.loadAiRouterConfig;
    if (typeof loader !== "function") return null;
    try {
        return loader();
    } catch {
        return null;
    }
}

/**
 * 注册学业截断 / 孤儿行 / AI 通道探针（写入目标探针见 encrypted-notebook.registerHomeEnwire）。
 * 只读最近一次学业读取摘要与共享 AI 配置，零写入；无事实时返回 undefined，由设置台显示「未接入」。
 */
/** HM-A-12：注册探针并返回幂等清理函数；isActive=false/卸载后运行返回 undefined（不再输出旧闭包数据）。 */
export function registerHomeDoctorChecks(isActive?: () => boolean): () => void {
    let active = true;
    const isLive = () => active && (!isActive || isActive());
    const registered: Array<{ id: string; run: (snapshot: LvDoctorSnapshot) => LvDoctorCheckResult | undefined }> = [];
    const register = (
        id: string,
        title: string,
        run: () => Omit<LvDoctorCheckResult, "id" | "title"> | undefined,
    ): void => {
        const checkRun = (_snapshot: LvDoctorSnapshot): LvDoctorCheckResult | undefined => {
            if (!isLive()) return undefined;
            const result = run();
            return result ? { id, title, ...result } : undefined;
        };
        registerDoctorChecks([{
            id,
            title,
            run: checkRun,
        }]);
        registered.push({ id, run: checkRun });
    };

    register("home.study-truncated", "学业台账截断", () => {
        if (!lastStudyReadStatus.at) return undefined;
        const bad = lastStudyReadStatus.complete === false;
        return {
            status: bad ? "fail" : "ok",
            summary: bad
                ? `${lastStudyReadStatus.moduleId} 读取不完整（${lastStudyReadStatus.rows} 行，疑似分页截断）`
                : `${lastStudyReadStatus.moduleId} 最近一次读取完整（${lastStudyReadStatus.rows} 行）`,
            details: lastStudyReadStatus.warning ? [`warning=${lastStudyReadStatus.warning}`] : undefined,
            safeForExport: true,
        };
    });

    register("home.study-orphans", "学业孤儿行", () => {
        if (!lastStudyReadStatus.at) return undefined;
        const skipped = lastStudyReadStatus.skipped;
        return {
            status: skipped > 0 ? "warn" : "ok",
            summary: skipped > 0
                ? `${skipped} 行缺少成员/日期/科目关联，已被读取跳过`
                : "最近一次读取未发现无法归属的孤儿行",
            safeForExport: true,
        };
    });

    register("home.ai-channel", "AI 通道", () => {
        const config = doctorAiConfig();
        if (!config) return undefined;
        const channels: string[] = [];
        if (config.userCustom?.enabled) {
            channels.push(config.userCustom?.hasSecret === true ? "自填通道（密钥已入思源密钥库）" : "自填通道（缺少密钥）");
        }
        if (config.ollama?.enabled) channels.push("本机 Ollama");
        if (config.publicFree?.enabled) channels.push("公开免费通道（内容会离开本机）");
        if (config.enableSiyuan !== false) channels.push("思源内置智能体");
        if (config.userCustom?.enabled && config.userCustom?.hasSecret !== true) {
            return { status: "warn", summary: "自填 AI 通道已启用但未检测到已保存的密钥", details: channels, safeForExport: true };
        }
        if (config.publicFree?.enabled) {
            return { status: "warn", summary: "公开免费 AI 通道已启用，内容可能离开本机", details: channels, safeForExport: true };
        }
        return { status: "ok", summary: `${channels.length} 个 AI 通道已启用，未发现缺密钥`, details: channels, safeForExport: true };
    });

    let disposed = false;
    return () => {
        if (disposed) return;
        disposed = true;
        active = false;
        for (const entry of registered) unregisterDoctorCheck(entry.id, entry.run);
        registered.length = 0;
    };
}
