/**
 * 学业写入网关（12.15，唯一写入口）：
 * - 所有写入先过 study-write-guard 严格 fail-closed 守卫；失败零行创建。
 * - 新行：一次 appendAttributeViewDetachedBlocksWithValues 写整行（不逐格 setCell）。
 * - 已有行（x_ext_id 命中）：writeLedgerRow 更新，允许改 name；单格失败返回 partial。
 * - 新行写入结果未知 → pending（可能已落盘，必须核对后再试）；确定失败 → failed。
 * - 写后失效共享台账读取缓存。
 */
import { SCHEMA_CATALOG } from "@/core/schema-catalog";
import {
    appendAttributeViewDetachedBlocksWithValues,
    buildPrimaryBlockCell,
    isWriteResultUnknown,
    newSiYuanId,
    validateAvRowCells,
} from "@/core/siyuan";
import { toLedgerCell, writeLedgerRow } from "@/core/ledger-writer";
import type {
    StudyExamType,
    StudyGradeLevel,
    StudyHwSource,
    StudyHwStatus,
    StudyHwType,
    StudyIndependence,
    StudyQuality,
    StudyScoreKind,
    StudyScoreStatus,
    StudySource,
    StudySubject,
} from "./study-domain";
import { resolveStudyGrade, studyGradeLevelMirror } from "./study-domain";
import { scoreKey, homeworkKey } from "./study-key";
import { deriveTerm, toLocalDateKey } from "./study-term";
import type { ExamMockScoreDto } from "@/libs/ecosystem-bridge-kit";
import { examMockScoreExtKey } from "./study-exam-bridge";
import {
    homeworkName,
    scoreName,
    validateHomeworkInput,
    validateScoreInput,
    type StudyHomeworkDraft,
    type StudyScoreDraft,
} from "./study-input";
import {
    invalidateStudyReadCache,
    readStudyHomeworkAll,
    readStudyScoresAll,
    type StudyReadConfig,
    type StudyRenderLedgerFn,
} from "./study-read";
import {
    assertStudyWriteAllowed,
    StudyWriteBlockedError,
    type StudyWriteGuardDeps,
    type StudyWriteTarget,
} from "./study-write-guard";

export interface StudyScoreSaveInput {
    memberAvItemId: string;
    date: string;
    examName: string;
    examType?: StudyExamType;
    subject: StudySubject;
    scoreStatus?: StudyScoreStatus;
    score?: number | null;
    fullScore?: number | null;
    gradeLevel?: StudyGradeLevel | null;
    /** 1.0a：显式评分方式；留空 = 未显式记录（读取层派生，不回写） */
    scoreKind?: StudyScoreKind | null;
    /** 1.0a：原样等级代码（A、A*、7、9、优、Proficient、P），合法性由 gradeScale 校验 */
    grade?: string | null;
    /** 1.0a：量表 key（school-a-d / igcse / custom:<id>）；留空按默认量表推导 */
    gradeScale?: string | null;
    classAvg?: number | null;
    classRank?: number | null;
    gradeRank?: number | null;
    term?: string;
    source?: StudySource;
    /** 考试回传必填；手工/CSV 留空则按 scoreKey 计算 */
    extId?: string;
    note?: string;
    tags?: string[];
}

export interface StudyHomeworkSaveInput {
    memberAvItemId: string;
    date: string;
    subject: StudySubject;
    hwType?: StudyHwType;
    hwStatus?: StudyHwStatus;
    durationMin?: number | null;
    independence?: StudyIndependence | null;
    quality?: StudyQuality | null;
    term?: string;
    source?: StudyHwSource;
    extId?: string;
    note?: string;
    tags?: string[];
}

export type StudySaveStatus = "ok" | "failed" | "partial" | "pending";

export interface StudySaveIssue {
    index: number;
    extId?: string;
    itemID?: string;
    code?: string;
    message?: string;
    fields?: string[];
}

export interface StudySaveItemResult extends StudySaveIssue {
    status: StudySaveStatus;
}

export interface StudySaveBatchResult {
    ok: number;
    failed: StudySaveIssue[];
    partial: StudySaveIssue[];
    pending: StudySaveIssue[];
    /** 现存台账中同一 x_ext_id 命中多行；取第一行更新并在此列出 */
    duplicates: string[];
    items: StudySaveItemResult[];
}

export interface StudyStoreOptions {
    renderLedgerAllFn?: StudyRenderLedgerFn;
    ttlMs?: number;
    guardDeps?: StudyWriteGuardDeps;
    guardFn?: typeof assertStudyWriteAllowed;
    appendRowsFn?: typeof appendAttributeViewDetachedBlocksWithValues;
    writeRowFn?: typeof writeLedgerRow;
    newIdFn?: () => string;
}

interface CreateRowResult {
    status: "ok" | "failed" | "pending";
    itemID?: string;
    code?: string;
    message?: string;
    fields?: string[];
}

interface UpdateRowResult {
    status: "ok" | "failed" | "partial" | "pending";
    code?: string;
    message?: string;
    fields?: string[];
}

function emptyResult(): StudySaveBatchResult {
    return { ok: 0, failed: [], partial: [], pending: [], duplicates: [], items: [] };
}

function pushItem(
    result: StudySaveBatchResult,
    item: StudySaveItemResult,
): void {
    result.items.push(item);
    if (item.status === "ok") {
        result.ok++;
    } else {
        result[item.status].push(item);
    }
}

function guardFailure(err: unknown): { code: string; message: string } {
    if (err instanceof StudyWriteBlockedError) return { code: err.code, message: err.message };
    return { code: "guard-failed", message: err instanceof Error ? err.message : String(err) };
}

function readConfig(plugin: any, options: StudyStoreOptions): StudyReadConfig {
    return {
        settings: plugin?.settings,
        renderLedgerAllFn: options.renderLedgerAllFn,
        ttlMs: options.ttlMs,
    };
}

function memberOfRows(rows: Array<{ memberAvItemId?: string }>): string {
    for (const row of rows) {
        const member = String(row?.memberAvItemId ?? "").trim();
        if (member) return member;
    }
    return "";
}

function existingIndex(rows: Array<{ itemID?: string; extId?: string }>): Map<string, string[]> {
    const map = new Map<string, string[]>();
    for (const row of rows) {
        const ext = String(row.extId ?? "").trim();
        if (!ext) continue;
        const list = map.get(ext) ?? [];
        const itemID = String(row.itemID ?? "").trim();
        if (itemID) list.push(itemID);
        map.set(ext, list);
    }
    return map;
}

function duplicateExtIds(map: Map<string, string[]>): string[] {
    return [...map.entries()]
        .filter(([, ids]) => new Set(ids).size > 1)
        .map(([ext]) => ext);
}

function scoreFields(input: StudyScoreSaveInput, extId: string): Record<string, unknown> {
    const score = input.score ?? null;
    const fullScore = score === null ? null : (input.fullScore ?? 100);
    const scoreKind = input.scoreKind ?? null;
    const gradeScale = String(input.gradeScale ?? "").trim() || null;
    const rawGrade = String(input.grade ?? "").trim() || null;
    // 1.0a：只有显式 grade 才写 `grade` 列；写前按量表规范化（`a`→`A`），量表未知时保留原值。
    const resolved = rawGrade
        ? resolveStudyGrade({ scoreKind, grade: rawGrade, gradeScale, score: null, fullScore: null })
        : null;
    const grade = resolved?.grade ?? null;
    // `grade_level` 只做「可表示」镜像：A* / 7 / 9 / P 不降档；显式旧值优先。
    const mirrored = grade ? studyGradeLevelMirror(resolved?.gradeScale, grade) : null;
    const fields: Record<string, unknown> = {
        member: input.memberAvItemId,
        date: input.date,
        term: String(input.term ?? "").trim() || deriveTerm(input.date) || "",
        exam_name: input.examName,
        exam_type: input.examType ?? "unit",
        subject: input.subject,
        score_status: input.scoreStatus ?? "taken",
        score,
        full_score: fullScore,
        score_kind: scoreKind,
        grade,
        grade_scale: gradeScale,
        grade_level: input.gradeLevel ?? mirrored,
        class_avg: input.classAvg ?? null,
        class_rank: input.classRank ?? null,
        grade_rank: input.gradeRank ?? null,
        x_source: input.source ?? "manual",
        x_ext_id: extId,
        note: input.note ?? null,
    };
    if (input.tags?.length) fields.tags = input.tags;
    return fields;
}

function homeworkFields(input: StudyHomeworkSaveInput, extId: string): Record<string, unknown> {
    const fields: Record<string, unknown> = {
        member: input.memberAvItemId,
        date: input.date,
        term: String(input.term ?? "").trim() || deriveTerm(input.date) || "",
        subject: input.subject,
        hw_type: input.hwType ?? "written",
        hw_status: input.hwStatus ?? "done",
        duration_min: input.durationMin ?? null,
        independence: input.independence ?? null,
        quality: input.quality ?? null,
        x_source: input.source ?? "manual",
        x_ext_id: extId,
        note: input.note ?? null,
    };
    if (input.tags?.length) fields.tags = input.tags;
    return fields;
}

/** 1.0a 新增的可选列：台账还没补列时跳过该字段，不让整行写入失败（plan §2.5 回退路径）。 */
const OPTIONAL_UNPROVISIONED_COLUMNS = new Set(["score_kind", "grade", "grade_scale"]);

function buildCells(
    moduleId: "study-scores" | "study-homework",
    target: StudyWriteTarget,
    itemID: string,
    name: string,
    fields: Record<string, unknown>,
    plugin: any,
): { cells?: Array<Record<string, any>>; failed: string[] } {
    const nameKeyID = target.ref.columns?.name;
    if (!nameKeyID) return { failed: ["name"] };
    const schema = SCHEMA_CATALOG[moduleId];
    const members = plugin?.settings?.members;
    const cells: Array<Record<string, any>> = [
        buildPrimaryBlockCell({ keyID: nameKeyID, itemID, content: name, includeRichNull: true }) as Record<string, any>,
    ];
    const failed: string[] = [];
    for (const [key, value] of Object.entries(fields)) {
        if (value === undefined || value === null || value === "") continue;
        const keyID = target.ref.columns?.[key];
        const col = schema?.columns?.find((candidate) => candidate.key === key);
        if (!col) {
            failed.push(key);
            continue;
        }
        if (!keyID) {
            // 台账由旧版本开通、尚未补这几列：降级为只写旧列，不阻断保存。
            if (OPTIONAL_UNPROVISIONED_COLUMNS.has(key)) continue;
            failed.push(key);
            continue;
        }
        const cell = toLedgerCell(col.type, value, members, { itemID, keyID }) as Record<string, any> | null;
        if (!cell) {
            failed.push(key);
            continue;
        }
        cells.push({ ...cell, keyID, itemID });
    }
    if (failed.length > 0) return { failed };
    try {
        validateAvRowCells(cells, nameKeyID);
    } catch {
        return { failed: ["cells"] };
    }
    return { cells, failed: [] };
}

async function createRow(
    moduleId: "study-scores" | "study-homework",
    target: StudyWriteTarget,
    itemID: string,
    name: string,
    fields: Record<string, unknown>,
    plugin: any,
    options: StudyStoreOptions,
): Promise<CreateRowResult> {
    const built = buildCells(moduleId, target, itemID, name, fields, plugin);
    if (!built.cells) return { status: "failed", code: "invalid-cells", fields: built.failed };
    try {
        await (options.appendRowsFn ?? appendAttributeViewDetachedBlocksWithValues)(target.ref.avId!, [built.cells]);
        return { status: "ok", itemID };
    } catch (err) {
        if (isWriteResultUnknown(err)) return { status: "pending", code: "write-result-unknown", itemID };
        return { status: "failed", code: "write-failed", message: err instanceof Error ? err.message : String(err) };
    }
}

async function updateRow(
    moduleId: "study-scores" | "study-homework",
    target: StudyWriteTarget,
    itemID: string,
    name: string,
    fields: Record<string, unknown>,
    plugin: any,
    options: StudyStoreOptions,
): Promise<UpdateRowResult> {
    try {
        // 旧台账还没补的可选列：没有列就既不能写也不能清，直接跳过，避免每次保存都尝试补列。
        const columns = target.ref.columns ?? {};
        const fieldsForUpdate: Record<string, unknown> = {};
        for (const [key, value] of Object.entries(fields)) {
            if (!columns[key] && OPTIONAL_UNPROVISIONED_COLUMNS.has(key) && (value === undefined || value === null || value === "")) continue;
            fieldsForUpdate[key] = value;
        }
        const res = await (options.writeRowFn ?? writeLedgerRow)({
            moduleId,
            target: target.ref,
            name,
            fields: fieldsForUpdate,
            itemId: itemID,
            updateName: true,
            members: plugin?.settings?.members,
            plugin,
            // 表单是整行覆盖式编辑：显式 null/"" 表示「清空」，必须写回空单元格，
            // 否则旧分数/满分/排位会永远留在这行里（12.15 真机问题）。
            clearNulls: true,
        });
        // 结果未知优先：可能已落盘，必须先核对，不能按确定失败重试。
        if (res.pending?.length) return { status: "pending", fields: res.pending, code: "field-write-unknown" };
        if (res.failed.length > 0) return { status: "partial", fields: res.failed, code: "field-write-failed" };
        return { status: "ok" };
    } catch (err) {
        if (isWriteResultUnknown(err)) return { status: "pending", code: "write-result-unknown" };
        return { status: "failed", code: "write-failed", message: err instanceof Error ? err.message : String(err) };
    }
}

/** 成绩批量保存：守卫一次、预读一次，逐科独立；返回 ok/failed/partial/pending。 */
export async function saveScoreBatch(
    plugin: any,
    inputs: StudyScoreSaveInput[],
    options: StudyStoreOptions = {},
): Promise<StudySaveBatchResult> {
    const result = emptyResult();
    if (!inputs?.length) return result;
    const memberAvItemId = memberOfRows(inputs);
    let target: StudyWriteTarget;
    try {
        target = await (options.guardFn ?? assertStudyWriteAllowed)({
            plugin,
            moduleId: "study-scores",
            memberAvItemId,
            deps: options.guardDeps,
        });
    } catch (err) {
        const failure = guardFailure(err);
        inputs.forEach((input, index) => pushItem(result, {
            status: "failed", index, extId: input.extId, ...failure,
        }));
        return result;
    }

    const existingRead = await readStudyScoresAll(readConfig(plugin, options), {
        memberAvItemId,
        term: "all",
    });
    if (!existingRead.complete || existingRead.warning === "read-failed" || existingRead.warning === "missing-columns" || existingRead.warning === "not-provisioned") {
        const code = existingRead.complete ? "existing-read-failed" : "existing-read-incomplete";
        inputs.forEach((input, index) => pushItem(result, {
            status: "failed", index, extId: input.extId, code,
            message: "无法读取现有成绩台账，已停止写入以避免重复。请刷新后重试。",
        }));
        return result;
    }

    const existing = existingIndex(existingRead.rows);
    result.duplicates.push(...duplicateExtIds(existing));
    const pendingExtIds = new Set<string>();

    for (let index = 0; index < inputs.length; index++) {
        const input = inputs[index];
        const rowMember = String(input.memberAvItemId ?? "").trim();
        if (rowMember !== memberAvItemId) {
            pushItem(result, { status: "failed", index, extId: input.extId, code: "member-mismatch", message: "同一批次只能保存一个孩子的成绩。" });
            continue;
        }
        const validation = validateScoreInput(input as StudyScoreDraft);
        if (validation.length > 0) {
            pushItem(result, {
                status: "failed", index, extId: input.extId, code: "validation",
                fields: validation.map((issue) => issue.code),
                message: "表单校验未通过。",
            });
            continue;
        }
        const explicitExtId = String(input.extId ?? "").trim();
        if (input.source === "exam" && !explicitExtId) {
            pushItem(result, { status: "failed", index, code: "ext-id-required", message: "考试回传缺少幂等键。" });
            continue;
        }
        const extId = explicitExtId || scoreKey({
            memberAvItemId,
            date: input.date,
            examType: input.examType ?? "unit",
            examName: input.examName,
            subject: input.subject,
        });
        if (pendingExtIds.has(extId)) {
            pushItem(result, { status: "failed", index, extId, code: "pending-duplicate", message: "同一幂等键的上一条结果未知，请先核对。" });
            continue;
        }

        const fields = scoreFields(input, extId);
        const itemID = existing.get(extId)?.[0];
        if (itemID) {
            const update = await updateRow("study-scores", target, itemID, scoreName(input), fields, plugin, options);
            if (update.status === "pending") pendingExtIds.add(extId);
            pushItem(result, { index, extId, itemID, ...update });
        } else {
            const newItemID = (options.newIdFn ?? newSiYuanId)();
            const created = await createRow("study-scores", target, newItemID, scoreName(input), fields, plugin, options);
            if (created.status === "ok") existing.set(extId, [newItemID]);
            if (created.status === "pending") pendingExtIds.add(extId);
            pushItem(result, { index, extId, itemID: created.itemID, ...created });
        }
        if (createdOrUpdated(result.items[result.items.length - 1])) {
            invalidateStudyReadCache(target.ref.avId);
        }
    }
    return result;
}

/** 单科成绩保存：saveScoreBatch([input]) 的单项结果。 */
export async function upsertScore(
    plugin: any,
    input: StudyScoreSaveInput,
    options: StudyStoreOptions = {},
): Promise<StudySaveItemResult> {
    const result = await saveScoreBatch(plugin, [input], options);
    return result.items[0] ?? { status: "failed", index: 0, code: "empty-input" };
}

/** 作业批量保存：守卫一次、预读一次；同 member+date+subject 的 x_ext_id 更新不新增。 */
export async function saveHomeworkBatch(
    plugin: any,
    inputs: StudyHomeworkSaveInput[],
    options: StudyStoreOptions = {},
): Promise<StudySaveBatchResult> {
    const result = emptyResult();
    if (!inputs?.length) return result;
    const memberAvItemId = memberOfRows(inputs);
    let target: StudyWriteTarget;
    try {
        target = await (options.guardFn ?? assertStudyWriteAllowed)({
            plugin,
            moduleId: "study-homework",
            memberAvItemId,
            deps: options.guardDeps,
        });
    } catch (err) {
        const failure = guardFailure(err);
        inputs.forEach((input, index) => pushItem(result, {
            status: "failed", index, extId: input.extId, ...failure,
        }));
        return result;
    }

    const existingRead = await readStudyHomeworkAll(readConfig(plugin, options), {
        memberAvItemId,
        term: "all",
    });
    if (!existingRead.complete || existingRead.warning === "read-failed" || existingRead.warning === "missing-columns" || existingRead.warning === "not-provisioned") {
        const code = existingRead.complete ? "existing-read-failed" : "existing-read-incomplete";
        inputs.forEach((input, index) => pushItem(result, {
            status: "failed", index, extId: input.extId, code,
            message: "无法读取现有作业台账，已停止写入以避免重复。请刷新后重试。",
        }));
        return result;
    }

    const existing = existingIndex(existingRead.rows);
    result.duplicates.push(...duplicateExtIds(existing));
    const pendingExtIds = new Set<string>();

    for (let index = 0; index < inputs.length; index++) {
        const input = inputs[index];
        const rowMember = String(input.memberAvItemId ?? "").trim();
        if (rowMember !== memberAvItemId) {
            pushItem(result, { status: "failed", index, extId: input.extId, code: "member-mismatch", message: "同一批次只能保存一个孩子的作业。" });
            continue;
        }
        const validation = validateHomeworkInput(input as StudyHomeworkDraft);
        if (validation.length > 0) {
            pushItem(result, {
                status: "failed", index, extId: input.extId, code: "validation",
                fields: validation.map((issue) => issue.code),
                message: "表单校验未通过。",
            });
            continue;
        }
        const extId = String(input.extId ?? "").trim() || homeworkKey({
            memberAvItemId,
            date: input.date,
            subject: input.subject,
        });
        if (pendingExtIds.has(extId)) {
            pushItem(result, { status: "failed", index, extId, code: "pending-duplicate", message: "同一幂等键的上一条结果未知，请先核对。" });
            continue;
        }

        const fields = homeworkFields(input, extId);
        const itemID = existing.get(extId)?.[0];
        if (itemID) {
            const update = await updateRow("study-homework", target, itemID, homeworkName(input), fields, plugin, options);
            if (update.status === "pending") pendingExtIds.add(extId);
            pushItem(result, { index, extId, itemID, ...update });
        } else {
            const newItemID = (options.newIdFn ?? newSiYuanId)();
            const created = await createRow("study-homework", target, newItemID, homeworkName(input), fields, plugin, options);
            if (created.status === "ok") existing.set(extId, [newItemID]);
            if (created.status === "pending") pendingExtIds.add(extId);
            pushItem(result, { index, extId, itemID: created.itemID, ...created });
        }
        if (createdOrUpdated(result.items[result.items.length - 1])) {
            invalidateStudyReadCache(target.ref.avId);
        }
    }
    return result;
}

/** 单科作业保存：saveHomeworkBatch([input]) 的单项结果。 */
export async function upsertHomework(
    plugin: any,
    input: StudyHomeworkSaveInput,
    options: StudyStoreOptions = {},
): Promise<StudySaveItemResult> {
    const result = await saveHomeworkBatch(plugin, [input], options);
    return result.items[0] ?? { status: "failed", index: 0, code: "empty-input" };
}

function createdOrUpdated(item: StudySaveItemResult | undefined): boolean {
    return item?.status === "ok" || item?.status === "partial" || item?.status === "pending";
}

export interface StudyExamImportOptions extends StudyStoreOptions {
    /** 导入学科，默认「其他」 */
    subject?: StudySubject;
}

export interface StudyExamImportResult extends StudySaveBatchResult {
    skippedExisting: number;
}

/**
 * 小驴考试模考成绩导入：复用 saveScoreBatch，写入管家自己的 study-scores。
 * 已存在 x_ext_id 的记录直接 skippedExisting，不重复新增；不写考试数据。
 */
export async function importExamMockScores(
    plugin: any,
    memberAvItemId: string,
    items: ExamMockScoreDto[],
    options: StudyExamImportOptions = {},
): Promise<StudyExamImportResult> {
    const member = String(memberAvItemId ?? "").trim();
    if (!member || !items?.length) {
        return { ...emptyResult(), skippedExisting: 0 };
    }
    const read = await readStudyScoresAll(readConfig(plugin, options), { memberAvItemId: member, term: "all" });
    const existingExtIds = new Set(
        read.rows.map((row) => String(row.extId ?? "").trim()).filter(Boolean),
    );
    const seen = new Set<string>();
    const candidates: ExamMockScoreDto[] = [];
    let skippedExisting = 0;
    for (const item of items) {
        const extId = examMockScoreExtKey(member, item);
        if (existingExtIds.has(extId) || seen.has(extId)) {
            skippedExisting++;
            continue;
        }
        seen.add(extId);
        candidates.push(item);
    }
    if (candidates.length === 0) {
        return { ...emptyResult(), skippedExisting };
    }
    const inputs: StudyScoreSaveInput[] = candidates.map((item) => {
        const at = item.submittedAt ?? item.startedAt;
        const date = toLocalDateKey(new Date(at));
        return {
            memberAvItemId: member,
            date,
            examName: String(item.name ?? "").trim() || "模考",
            examType: "mock",
            subject: options.subject ?? "other",
            scoreStatus: "taken",
            score: Number(item.total),
            fullScore: Number(item.full),
            source: "exam",
            extId: examMockScoreExtKey(member, item),
        };
    });
    const result = await saveScoreBatch(plugin, inputs, options);
    return { ...result, skippedExisting };
}
