/**
 * 成员 AV 无损迁移引擎（H1b / doc#164 第 2 节 S0–S5）。
 *
 * S0 升级即冻结：本模块从不在启动/空闲时自动执行，只有用户在设置页
 *   看过 Dry-Run 预览并显式确认后才进入 S2。
 * S1 只读盘点 + Dry-Run：inspectMemberMigration 不写任何数据。
 * S2 EN-03 双备份：createMigrationSnapshot 全量 petal/siyuan-home + 涉及 AV 原件 + SHA-256；
 *   任一失败直接抛错，0 修改。
 * S3 单飞 + Journal 幂等 + IdRemapTable 四处联动（分批、可续跑）。
 * S4 逐行回读验真后才提交 settings 指针。
 * S5 旧 AV/重复列保留 30 天；回滚只按 journal 精确 before/after 恢复并保护升级后新数据。
 */
import type { HomeSettings } from "@/types";
import type { HubRuntime } from "@/core/hub/runtime-types";
import type { RowLogs } from "@/core/rowlog";
import {
    acquireJournalLock,
    archiveExpiry,
    isMemberMigrationJournalCorruptedError,
    isTerminalPhase,
    newMigrationId,
    pruneArchiveEntries,
    withJournalLock,
    type MemberMigrationJournal,
    type MemberMigrationPhase,
    type MemberMoveRecord,
    type RelationRewriteRecord,
} from "./journal";
import { withMemberMigrationLock } from "./lock";
import {
    buildMemberMigrationPlan,
    filterMemberMigrationPlan,
    normalizeMemberName,
    type MemberMigrationPlan,
    type MemberRelationSite,
} from "./plan";
import {
    remapRowLogs,
    remapRuntime,
    remapSettingsPointers,
    restoreRowLogsFromChanges,
    restoreRuntimeFromChanges,
    restoreSettingsPointers,
    type IdRemapEntry,
    type SettingsPointerChange,
} from "./remap";
import {
    assertLiveFilesUnchanged,
    createMigrationSnapshot,
    loadAndVerifyMigrationSnapshot,
} from "./snapshot";
import type { AvLedgerRaw, MemberMigrationHost } from "./host";

export interface MemberMigrationSummary {
    target: { avId: string; rows: number };
    orphans: Array<{ avId: string; label?: string; rows: number }>;
    affectedTables: number;
    affectedRows: number;
    affectedCells: number;
    duplicateColumns: number;
    rowlog: Awaited<ReturnType<MemberMigrationHost["rowLogSummary"]>>;
    runtimeReminderKeys: number;
}

export interface MemberRelationImpactSample {
    rowItemID: string;
    title: string;
    targetIDs: string[];
}

export interface MemberRelationImpact {
    moduleId: string;
    keyID: string;
    columnKey: string;
    columnName?: string;
    kind: "member" | "self" | "unknown";
    cells: number;
    rows: number;
    samples: MemberRelationImpactSample[];
    problems: string[];
}

export interface MemberMigrationInventory {
    plan: MemberMigrationPlan;
    summary: MemberMigrationSummary;
    warnings: string[];
    readErrors: string[];
    journal: MemberMigrationJournal | null;
    /** GJ2：按台账/列汇总的关联影响（换证链、子配件等），供 Dry-Run 预览 */
    relationImpacts: MemberRelationImpact[];
    /** GJ2：失效/跨库/成环等必须阻断的关联问题（0 写入） */
    relationProblems: string[];
    /** S1 只读；有读错误/阻断项时不可执行 */
    executable: boolean;
}

function cellBlockIds(cell: any): string[] {
    const ids = cell?.relation?.blockIDs;
    return Array.isArray(ids) ? ids.map(String).filter(Boolean) : [];
}

function primaryColumn(columns: Array<{ id: string; name?: string; type?: string }>): { id: string; name?: string; type?: string } | undefined {
    return columns.find((column) => column.type === "block") ?? columns[0];
}

function rowName(row: { cells: Record<string, any> }, columns: Array<{ id: string; name?: string; type?: string }>): string {
    const column = primaryColumn(columns);
    if (!column) return "";
    const cell = row.cells?.[column.id];
    return String(cell?.block?.content ?? cell?.text?.content ?? "").trim();
}

function uniqueStrings(values: string[]): string[] {
    return [...new Set(values.filter(Boolean))];
}

function sameSet(a: string[], b: string[]): boolean {
    if (a.length !== b.length) return false;
    const left = [...a].sort();
    const right = [...b].sort();
    return left.every((value, index) => value === right[index]);
}

function remapIds(ids: string[], remaps: IdRemapEntry[]): string[] {
    const map = new Map(remaps.map((entry) => [entry.oldId, entry.newId]));
    return uniqueStrings(ids.map((id) => map.get(id) ?? id));
}

function isArchiveExpired(journal: MemberMigrationJournal, now: number): boolean {
    const expires = Date.parse(journal.archive?.expiresAt ?? "");
    return Number.isFinite(expires) && expires <= now;
}

function collectOldIds(plan: MemberMigrationPlan, settings: HomeSettings): string[] {
    const ids = new Set<string>();
    for (const item of plan.preview) ids.add(item.oldItemID);
    for (const entry of plan.remaps) ids.add(entry.oldId);
    for (const member of settings.members ?? []) {
        if (member.staleAvItemId) ids.add(member.staleAvItemId);
        for (const id of member.previousAvItemIds ?? []) ids.add(id);
    }
    return [...ids].filter(Boolean);
}

function groupSites(sites: RelationRewriteRecord[]): Map<string, RelationRewriteRecord[]> {
    const groups = new Map<string, RelationRewriteRecord[]>();
    for (const site of sites) {
        const key = `${site.site.avId}|${site.site.avBlockId ?? ""}`;
        groups.set(key, [...(groups.get(key) ?? []), site]);
    }
    return groups;
}

function findMemberByName(
    raw: AvLedgerRaw,
    name: string,
    claimed: Set<string>,
): Array<{ itemID: string }> {
    const target = normalizeMemberName(name);
    if (!target) return [];
    return raw.rows
        .filter((row) => !claimed.has(row.itemID) && normalizeMemberName(rowName(row, raw.columns)) === target)
        .map((row) => ({ itemID: row.itemID }));
}

interface RelationPolicy {
    columnKey: string;
    columnName?: string;
    isMember: boolean;
    targetAvId: string;
    targetAvBlockId?: string;
    kind: "member" | "self";
}

function memberKeyIdMap(settings: HomeSettings, duplicates: Array<{ moduleId: string; duplicateKeyId: string }> = []): Map<string, Set<string>> {
    const out = new Map<string, Set<string>>();
    for (const [moduleId, ref] of Object.entries(settings.dbRefs ?? {})) {
        const keyId = ref?.columns?.member;
        if (keyId) out.set(moduleId, new Set([String(keyId)]));
    }
    for (const dup of duplicates) {
        out.set(dup.moduleId, new Set([...(out.get(dup.moduleId) ?? []), dup.duplicateKeyId]));
    }
    return out;
}

function relationPolicy(
    settings: HomeSettings,
    site: { moduleId: string; avId: string; avBlockId?: string; keyID: string },
    memberKeys: Map<string, Set<string>>,
): RelationPolicy {
    const ref = settings.dbRefs?.[site.moduleId];
    const mapped = Object.entries(ref?.columns ?? {}).find(([, id]) => String(id) === String(site.keyID));
    const isMember = memberKeys.get(site.moduleId)?.has(String(site.keyID)) ?? false;
    const columnKey = isMember ? "member" : (mapped?.[0] ?? String(site.keyID));
    const memberRef = settings.dbRefs?.members;
    return {
        columnKey,
        columnName: mapped?.[0] ?? columnKey,
        isMember,
        targetAvId: isMember ? String(memberRef?.avId ?? "") : site.avId,
        targetAvBlockId: isMember ? memberRef?.avBlockId : site.avBlockId,
        kind: isMember ? "member" : "self",
    };
}

async function readRelationAv(
    host: MemberMigrationHost,
    cache: Map<string, AvLedgerRaw | null>,
    avId: string,
    avBlockId?: string,
): Promise<AvLedgerRaw | null> {
    const key = `${avId}|${avBlockId ?? ""}`;
    if (cache.has(key)) return cache.get(key) ?? null;
    if (!avId) { cache.set(key, null); return null; }
    try {
        const raw = await host.readAv(avId, avBlockId);
        const value = raw.complete ? raw : null;
        cache.set(key, value);
        return value;
    } catch {
        cache.set(key, null);
        return null;
    }
}

async function classifyMissingRelationIds(
    host: MemberMigrationHost,
    settings: HomeSettings,
    missing: string[],
    excludeAvIds: Set<string>,
    cache: Map<string, AvLedgerRaw | null>,
): Promise<Map<string, string>> {
    const found = new Map<string, string>();
    if (missing.length === 0) return found;
    const wanted = new Set(missing);
    for (const [moduleId, ref] of Object.entries(settings.dbRefs ?? {})) {
        if (!ref?.avId || ref?.provisional || excludeAvIds.has(String(ref.avId))) continue;
        const raw = await readRelationAv(host, cache, String(ref.avId), ref.avBlockId);
        if (!raw) continue;
        for (const row of raw.rows) {
            if (!wanted.has(row.itemID) || found.has(row.itemID)) continue;
            found.set(row.itemID, moduleId);
        }
        if (found.size === wanted.size) break;
    }
    return found;
}

function findRelationCycle(edges: Map<string, string[]>): string[] {
    const state = new Map<string, 0 | 1 | 2>();
    const stack: string[] = [];
    const visit = (id: string): string[] => {
        state.set(id, 1);
        stack.push(id);
        for (const next of edges.get(id) ?? []) {
            if (next === id) return [...stack, next];
            const status = state.get(next) ?? 0;
            if (status === 1) {
                const at = stack.indexOf(next);
                return [...stack.slice(at >= 0 ? at : 0), next];
            }
            if (status === 0) {
                const cycle = visit(next);
                if (cycle.length > 0) return cycle;
            }
        }
        stack.pop();
        state.set(id, 2);
        return [];
    };
    for (const id of edges.keys()) {
        if ((state.get(id) ?? 0) !== 0) continue;
        const cycle = visit(id);
        if (cycle.length > 0) return cycle;
    }
    return [];
}

async function buildRelationImpacts(
    host: MemberMigrationHost,
    settings: HomeSettings,
    sites: MemberRelationSite[],
    plan: MemberMigrationPlan,
): Promise<{ impacts: MemberRelationImpact[]; problems: string[]; readErrors: string[] }> {
    const impacts: MemberRelationImpact[] = [];
    const problems: string[] = [];
    const readErrors: string[] = [];
    const memberKeys = memberKeyIdMap(settings, plan.duplicateColumns);
    const knownOldIds = new Set(collectOldIds(plan, settings));
    const cache = new Map<string, AvLedgerRaw | null>();
    const groups = new Map<string, MemberRelationSite[]>();
    for (const site of sites) {
        const key = `${site.moduleId}|${site.keyID}`;
        groups.set(key, [...(groups.get(key) ?? []), site]);
    }
    for (const group of groups.values()) {
        if (group.length === 0) continue;
        const first = group[0];
        const policy = relationPolicy(settings, first, memberKeys);
        if (!policy.targetAvId) {
            const problem = `关联 ${first.moduleId}.${policy.columnKey} 的目标台账未初始化，已阻断迁移`;
            problems.push(problem);
            impacts.push({
                moduleId: first.moduleId,
                keyID: first.keyID,
                columnKey: policy.columnKey,
                columnName: policy.columnName,
                kind: policy.kind,
                cells: group.length,
                rows: new Set(group.map((site) => site.rowItemID)).size,
                samples: [],
                problems: [problem],
            });
            continue;
        }
        const target = await readRelationAv(host, cache, policy.targetAvId, policy.targetAvBlockId);
        if (!target) {
            const problem = `关联 ${first.moduleId}.${policy.columnKey} 的目标台账未完整读取，已阻断迁移`;
            problems.push(problem);
            readErrors.push(`${first.moduleId}.${policy.columnKey} 目标台账读取失败`);
            impacts.push({
                moduleId: first.moduleId,
                keyID: first.keyID,
                columnKey: policy.columnKey,
                columnName: policy.columnName,
                kind: policy.kind,
                cells: group.length,
                rows: new Set(group.map((site) => site.rowItemID)).size,
                samples: [],
                problems: [problem],
            });
            continue;
        }
        const live = new Set(target.rows.map((row) => row.itemID));
        const groupMissing: string[] = [];
        for (const site of group) {
            for (const id of site.blockIDs) {
                if (live.has(id)) continue;
                if (policy.isMember && knownOldIds.has(id)) continue;
                groupMissing.push(id);
            }
        }
        const uniqueMissing = uniqueStrings(groupMissing);
        const crossMap = uniqueMissing.length > 0
            ? await classifyMissingRelationIds(host, settings, uniqueMissing, new Set([policy.targetAvId]), cache)
            : new Map<string, string>();
        const cross = uniqueMissing.filter((id) => crossMap.has(id));
        const invalid = uniqueMissing.filter((id) => !crossMap.has(id));
        const groupProblems: string[] = [];
        if (cross.length > 0) {
            const detail = cross.slice(0, 6).map((id) => `${id}（${crossMap.get(id)}）`).join("、");
            groupProblems.push(`关联 ${first.moduleId}.${policy.columnKey} 存在跨库引用：${detail}${cross.length > 6 ? " 等" : ""}；已阻断迁移，避免把坏引用继续写入`);
        }
        if (invalid.length > 0) {
            groupProblems.push(`关联 ${first.moduleId}.${policy.columnKey} 存在失效/已归档目标：${invalid.slice(0, 6).join("、")}${invalid.length > 6 ? " 等" : ""}；已阻断迁移，避免把坏引用继续写入`);
        }
        if (policy.kind === "self") {
            const edges = new Map<string, string[]>();
            for (const site of group) edges.set(site.rowItemID, [...site.blockIDs]);
            const cycle = findRelationCycle(edges);
            if (cycle.length > 0) {
                groupProblems.push(`关联 ${first.moduleId}.${policy.columnKey} 存在循环：${cycle.slice(0, 8).join(" → ")}；已阻断迁移，禁止把成环的换证链落账`);
            }
        }
        problems.push(...groupProblems);
        const source = await readRelationAv(host, cache, first.avId, first.avBlockId);
        const sourceRows = new Map((source?.rows ?? []).map((row) => [row.itemID, row]));
        const samples: MemberRelationImpactSample[] = uniqueStrings(group.map((site) => site.rowItemID)).slice(0, 5).map((rowItemID) => {
            const row = sourceRows.get(rowItemID);
            const site = group.find((entry) => entry.rowItemID === rowItemID);
            return {
                rowItemID,
                title: row && source ? rowName(row, source.columns) || rowItemID : rowItemID,
                targetIDs: site ? [...site.blockIDs] : [],
            };
        });
        impacts.push({
            moduleId: first.moduleId,
            keyID: first.keyID,
            columnKey: policy.columnKey,
            columnName: policy.columnName,
            kind: policy.kind,
            cells: group.length,
            rows: new Set(group.map((site) => site.rowItemID)).size,
            samples,
            problems: groupProblems,
        });
    }
    return { impacts, problems, readErrors };
}

/**
 * GJ2：迁移执行/验真阶段的关联目标复检。
 * pre：S3a 之前只复检非成员自关联，防止预览后目标被删/跨库/成环仍继续复制行；
 * apply：S3b 写 relation 之前复检全部目标（成员新 ID 必须已在目标成员表）；
 * verify：S4 提交 settings 之前再复检一次，失败则不提交。
 */
async function checkJournalRelations(
    host: MemberMigrationHost,
    settings: HomeSettings,
    journal: MemberMigrationJournal,
    stage: "pre" | "apply" | "verify",
): Promise<{ problems: string[]; readErrors: string[] }> {
    const problems: string[] = [];
    const readErrors: string[] = [];
    const memberKeys = memberKeyIdMap(settings, journal.duplicateColumns);
    const cache = new Map<string, AvLedgerRaw | null>();
    const groups = new Map<string, RelationRewriteRecord[]>();
    for (const rewrite of journal.relationRewrites) {
        const key = `${rewrite.site.avId}|${rewrite.site.avBlockId ?? ""}|${rewrite.site.keyID}`;
        groups.set(key, [...(groups.get(key) ?? []), rewrite]);
    }
    for (const group of groups.values()) {
        if (group.length === 0) continue;
        const first = group[0].site;
        const policy = relationPolicy(settings, first, memberKeys);
        if (stage === "pre" && policy.isMember) continue;
        if (!policy.targetAvId) {
            problems.push(`关联 ${first.moduleId}.${policy.columnKey} 的目标台账未初始化，已阻断迁移`);
            continue;
        }
        const target = await readRelationAv(host, cache, policy.targetAvId, policy.targetAvBlockId);
        if (!target) {
            problems.push(`关联 ${first.moduleId}.${policy.columnKey} 的目标台账未完整读取，已阻断迁移`);
            readErrors.push(`${first.moduleId}.${policy.columnKey}`);
            continue;
        }
        const live = new Set(target.rows.map((row) => row.itemID));
        const missing = uniqueStrings(group.flatMap((rewrite) => rewrite.after.filter((id) => !live.has(id))));
        if (missing.length > 0) {
            const cross = await classifyMissingRelationIds(host, settings, missing, new Set([policy.targetAvId]), cache);
            const crossIds = missing.filter((id) => cross.has(id));
            const invalid = missing.filter((id) => !cross.has(id));
            if (crossIds.length > 0) {
                problems.push(`关联 ${first.moduleId}.${policy.columnKey} 存在跨库目标：${crossIds.slice(0, 6).join("、")}；已停止，未继续写 relation`);
            }
            if (invalid.length > 0) {
                problems.push(`关联 ${first.moduleId}.${policy.columnKey} 的目标已删除或归档：${invalid.slice(0, 6).join("、")}；已停止，未继续写 relation`);
            }
        }
        if (policy.kind === "self") {
            const source = await readRelationAv(host, cache, first.avId, first.avBlockId);
            const edges = new Map<string, string[]>();
            for (const row of source?.rows ?? []) edges.set(row.itemID, cellBlockIds(row.cells?.[first.keyID]));
            for (const rewrite of group) edges.set(rewrite.site.rowItemID, [...rewrite.after]);
            const cycle = findRelationCycle(edges);
            if (cycle.length > 0) {
                problems.push(`关联 ${first.moduleId}.${policy.columnKey} 会形成循环：${cycle.slice(0, 8).join(" → ")}；已停止，未继续写 relation`);
            }
        }
    }
    return { problems: uniqueStrings(problems), readErrors: uniqueStrings(readErrors) };
}

/**
 * S3 之前复检“当前库里所有非空 relation”，不依赖 journal 只记录成员站点的局限。
 * 预览后目标被删、跨库或成环时在这里 0 写入拦截；续跑时也使用当前 journal 的旧 ID 白名单。
 */
async function validateLiveRelations(
    host: MemberMigrationHost,
    settings: HomeSettings,
    journal: MemberMigrationJournal,
): Promise<{ problems: string[]; readErrors: string[] }> {
    if (!host.scanRelationCells) return { problems: [], readErrors: [] };
    let scan: { sites: MemberRelationSite[]; readErrors: string[] };
    try {
        scan = await host.scanRelationCells();
    } catch (error) {
        return {
            problems: [`关联只读盘点失败，已阻断迁移：${error instanceof Error ? error.message : String(error)}`],
            readErrors: [],
        };
    }
    const preview = journal.moves.map((move) => ({ oldAvId: move.oldAvId, oldItemID: move.oldItemID, name: move.name }));
    const seenOldIds = new Set(preview.map((item) => item.oldItemID));
    // 未勾选的历史行仍是合法的旧引用：把来源 AV 的全部旧行纳入白名单，避免误判失效。
    for (const avId of uniqueStrings(journal.sourceAvIds)) {
        try {
            const raw = await host.readAv(avId);
            if (!raw.complete) continue;
            for (const row of raw.rows) {
                if (!row.itemID || seenOldIds.has(row.itemID)) continue;
                seenOldIds.add(row.itemID);
                preview.push({ oldAvId: avId, oldItemID: row.itemID, name: rowName(row, raw.columns) });
            }
        } catch {
            // 读不到旧 AV 时由后续关联校验决定是否阻断
        }
    }
    const pseudoPlan = {
        preview,
        remaps: journal.remaps,
        duplicateColumns: journal.duplicateColumns.map((dup) => ({
            moduleId: dup.moduleId,
            duplicateKeyId: dup.duplicateKeyId,
        })),
    } as MemberMigrationPlan;
    const result = await buildRelationImpacts(host, settings, scan.sites, pseudoPlan);
    return {
        problems: uniqueStrings(result.problems),
        readErrors: uniqueStrings([...scan.readErrors, ...result.readErrors]),
    };
}

async function saveJournal(host: MemberMigrationHost, journal: MemberMigrationJournal, patch: Partial<MemberMigrationJournal> = {}): Promise<MemberMigrationJournal> {
    const next: MemberMigrationJournal = {
        ...journal,
        ...patch,
        updatedAt: new Date(host.now()).toISOString(),
    };
    await host.journalStore.save(next);
    return next;
}

/** S1：只读盘点 + Dry-Run 计划（0 写入）。 */
export async function inspectMemberMigration(
    host: MemberMigrationHost,
    options: { excludedOrphanIds?: string[]; excludedDuplicateKeys?: string[]; ignoreJournal?: boolean } = {},
): Promise<MemberMigrationInventory> {
    const settings = host.loadSettings();
    const { target, orphans, warnings: readWarnings } = await host.readMemberAvs();
    const warnings = [...readWarnings];
    const prelim = buildMemberMigrationPlan({
        target,
        orphans,
        members: settings.members ?? [],
        excludedOrphanIds: options.excludedOrphanIds,
    });
    const oldIds = collectOldIds(prelim, settings);
    const scan = await host.scanRelationSites(oldIds);
    const duplicateColumns = await host.scanDuplicateMemberColumns();
    const plan = buildMemberMigrationPlan({
        target,
        orphans,
        members: settings.members ?? [],
        relationSites: scan.sites,
        duplicateColumns,
        excludedOrphanIds: options.excludedOrphanIds,
        excludedDuplicateKeys: options.excludedDuplicateKeys,
    });
    if (scan.readErrors.length > 0) {
        plan.blockers.push(`以下台账无法完整读取，迁移会漏改引用：${scan.readErrors.join("；")}`);
        plan.executable = false;
    }
    // GJ2：S1 同时只读盘点非成员关联（换证链/子配件），让用户在变更主项前看到影响面；
    // 失效、跨库、成环等任一问题直接阻断，绝不带着坏引用进入 S2/S3。
    const allScan = host.scanRelationCells
        ? await host.scanRelationCells()
        : { sites: scan.sites, readErrors: [] };
    const relation = await buildRelationImpacts(host, settings, allScan.sites, plan);
    const relationReadErrors = uniqueStrings([...scan.readErrors, ...allScan.readErrors, ...relation.readErrors]);
    for (const error of uniqueStrings([...allScan.readErrors, ...relation.readErrors])) {
        if (!scan.readErrors.includes(error)) plan.blockers.push(`关联只读盘点失败：${error}`);
    }
    if (relation.problems.length > 0) {
        plan.blockers.push(...uniqueStrings(relation.problems));
        plan.executable = false;
    }

    const rowlog = await host.rowLogSummary();
    const runtime = await host.loadRuntime();
    const summary: MemberMigrationSummary = {
        target: { avId: target.avId, rows: target.rows.length },
        orphans: orphans.map((av) => ({ avId: av.avId, label: av.label, rows: av.rows.length })),
        affectedTables: new Set(scan.sites.map((site) => site.moduleId)).size,
        affectedRows: new Set(scan.sites.map((site) => `${site.avId}|${site.rowItemID}`)).size,
        affectedCells: scan.sites.length,
        duplicateColumns: duplicateColumns.length,
        rowlog,
        runtimeReminderKeys: host.countRuntimeReminderKeys(runtime),
    };
    let journal: MemberMigrationJournal | null = null;
    if (!options.ignoreJournal) {
        try {
            journal = await host.journalStore.load();
        } catch (err) {
            if (isMemberMigrationJournalCorruptedError(err)) throw err;
            journal = null;
        }
    }
    const journalBlocksNewRun = Boolean(
        journal
        && journal.phase !== "rolled_back"
        && !(journal.phase === "committed" && isArchiveExpired(journal, host.now())),
    );
    return {
        plan,
        summary,
        warnings: [...warnings, ...plan.warnings],
        readErrors: relationReadErrors,
        journal,
        relationImpacts: relation.impacts,
        relationProblems: uniqueStrings(relation.problems),
        executable: plan.executable && relation.problems.length === 0 && relationReadErrors.length === 0 && !journalBlocksNewRun,
    };
}

export interface ExecuteMemberMigrationOptions {
    /** 必须在用户看过 Dry-Run 预览并确认后传 true（S1→S2 的唯一闸门） */
    confirmed: boolean;
    /** 用户勾选的孤儿行；缺省沿用计划默认（全部可合并/复制行） */
    orphanIds?: string[];
    /** 用户勾选的重复列（moduleId:keyID）；缺省合并全部有数据的重复列 */
    duplicateColumnKeys?: string[];
    /** 测试/U4：模拟在指定阶段后中断（不做任何额外写入，仅抛错） */
    abortAfterPhase?: MemberMigrationPhase;
}

export interface ExecuteMemberMigrationResult {
    migrationId: string;
    phase: MemberMigrationPhase;
    copiedRows: number;
    rewrittenCells: number;
    remappedRuntimeKeys: number;
    remappedRowlogKeys: number;
    mergedDuplicateCells: number;
    verification: MemberMigrationJournal["verification"];
}

let executeChain: Promise<unknown> = Promise.resolve();

function runExclusive<T>(task: () => Promise<T>): Promise<T> {
    const run = executeChain.then(task, task);
    executeChain = run.catch(() => undefined);
    return run;
}

/** S2–S4：备份 → 迁移 → 回读验真 → 提交 settings。可重复调用续跑。 */
export async function executeMemberMigration(
    host: MemberMigrationHost,
    options: ExecuteMemberMigrationOptions,
): Promise<ExecuteMemberMigrationResult> {
    if (!options.confirmed) {
        throw new Error("成员迁移需要先看 Dry-Run 预览并显式确认（S1 → S2 闸门），已 0 修改");
    }
    return runExclusive(() => withMemberMigrationLock(async () => {
        let journal = await host.journalStore.load();
        if (journal?.phase === "committed" && !isArchiveExpired(journal, host.now())) {
            throw new Error("本次迁移已完成；如需重做，请先在设置页回滚");
        }
        if (journal?.phase === "rolled_back" || (journal?.phase === "committed" && isArchiveExpired(journal, host.now()))) {
            // 回滚已完成 / 30 天归档已到期：旧 journal 只作历史，允许重新 Dry-Run
            journal = null;
        }

        if (!journal) {
            // 旧 journal 已处理为历史（rolled_back/归档到期），本次按全新 Dry-Run 计算
            const inventory = await inspectMemberMigration(host, { ignoreJournal: true });
            if (inventory.journal) throw new Error("已存在未完成的迁移日志，请先继续或回滚该迁移");
            const plan = filterMemberMigrationPlan(inventory.plan, {
                orphanIds: options.orphanIds,
                duplicateColumnKeys: options.duplicateColumnKeys,
            });
            if (plan.blockers.length > 0) {
                throw new Error(`迁移被阻断，0 修改：${plan.blockers.join("；")}`);
            }
            if (!plan.executable) {
                throw new Error("没有需要迁移的成员数据（Dry-Run 计划为空），0 修改");
            }
            const migrationId = newMigrationId(host.now());
            const { snapshot, backupPath, warnings } = await createMigrationSnapshot({
                migrationId,
                avIds: [plan.target.avId, ...plan.orphans.map((av) => av.avId)],
                storageRoot: host.storageRoot,
                io: host.snapshotIo,
                // journal 本身在 storageRoot 内；不能收进 S2 快照，否则续跑时
                // assertLiveFilesUnchanged 会把自己刚写的 journal 当成“用户改动”永久失败。
                excludePaths: [`${host.storageRoot}/member-migration-journal.json`],
            });
            if (warnings.length > 0) {
                console.warn("[member-migration]", warnings.join("；"));
            }
            const moves: MemberMoveRecord[] = plan.preview
                .filter((item) => item.selected && item.action !== "blocked")
                .map((item) => ({
                    oldAvId: item.oldAvId,
                    oldItemID: item.oldItemID,
                    name: item.name,
                    action: item.action === "merge" ? "merge" : "copy",
                    newItemID: item.action === "merge" ? item.targetItemID : undefined,
                    done: item.action === "merge",
                }));
            journal = {
                schemaVersion: 1,
                migrationId,
                createdAt: new Date(host.now()).toISOString(),
                updatedAt: new Date(host.now()).toISOString(),
                phase: "backed_up",
                backupPath,
                backupSha256: snapshot.manifestSha256,
                target: { avId: plan.target.avId, avBlockId: plan.target.avBlockId, docId: plan.target.docId },
                sourceAvIds: plan.orphans.map((av) => av.avId),
                remaps: plan.remaps,
                moves,
                relationRewrites: plan.relationSites.map((site) => ({
                    site,
                    before: [...site.blockIDs],
                    after: remapIds(site.blockIDs, plan.remaps),
                    done: false,
                    verified: false,
                })),
                runtimeChanges: [],
                runtimePointerChanges: [],
                rowlogChanges: [],
                settingsChanges: [],
                duplicateColumns: [],
                archive: undefined,
            };
            // 记录重复列对应的 avId / 主列（计划里只带 moduleId/keyID，宿主负责定位）
            const dupRefs = await host.scanDuplicateMemberColumns();
            journal.duplicateColumns = plan.duplicateColumns.map((dup) => {
                const ref = dupRefs.find((item) => item.moduleId === dup.moduleId && item.duplicateKeyId === dup.duplicateKeyId);
                return {
                    moduleId: dup.moduleId,
                    avId: ref?.avId ?? "",
                    avBlockId: ref?.avBlockId,
                    primaryKeyId: ref?.primaryKeyId ?? "",
                    duplicateKeyId: dup.duplicateKeyId,
                    duplicateName: dup.duplicateName,
                    rows: [],
                    archived: false,
                };
            });
            await saveJournal(host, journal);
            if (journal.backupSha256 !== snapshot.manifestSha256) {
                throw new Error("[MIGRATION-SNAPSHOT-FAILED] 备份指纹写入日志后不一致，已 Fail-Closed");
            }
            if (options.abortAfterPhase === "backed_up") throw new Error("[SIMULATED-ABORT] backed_up");
        } else {
            await loadAndVerifyMigrationSnapshot(host.snapshotIo, journal.backupPath, journal.migrationId);
            if (journal.phase === "backed_up") {
                // 备份与执行之间 live 文件必须完全一致；一旦用户改过数据，重开预览
                await assertLiveFilesUnchanged(host.snapshotIo, await loadAndVerifyMigrationSnapshot(host.snapshotIo, journal.backupPath, journal.migrationId));
            }
        }

        const owner = host.deviceId() || "local";
        const lockError = acquireJournalLock(journal, owner, host.now());
        if (lockError) throw new Error(lockError);
        journal = await saveJournal(host, journal, withJournalLock(journal, owner, host.now()));

        try {
        const remapById = () => new Map(journal!.remaps.map((entry) => [entry.oldId, entry.newId]));
        let copiedRows = 0;
        let rewrittenCells = 0;
        let mergedDuplicateCells = 0;

        // GJ2：S3a 之前先复检当前库的全部非成员关联（换证链等），预览后目标被删/跨库/成环时 0 写入。
        const settingsNow = host.loadSettings();
        const preRelation = await checkJournalRelations(host, settingsNow, journal, "pre");
        const liveRelation = await validateLiveRelations(host, settingsNow, journal);
        const preProblems = uniqueStrings([
            ...preRelation.problems,
            ...preRelation.readErrors,
            ...liveRelation.problems,
            ...liveRelation.readErrors,
        ]);
        if (preProblems.length > 0) {
            journal = await saveJournal(host, journal, { error: preProblems.join("；") });
            throw new Error(`关联预检失败，0 写入：${preProblems.join("；")}`);
        }

        // ── S3a：把历史成员行复制进目标 AV（保留 itemID 优先；换 ID 立即进 IdRemapTable） ──
        if (journal.phase === "backed_up" || journal.phase === "applying_rows") {
            journal = await saveJournal(host, journal, { phase: "applying_rows" });
            const claimed = new Set(journal.remaps.map((entry) => entry.newId));
            for (const move of journal.moves) {
                if (move.done) {
                    if (move.newItemID) claimed.add(move.newItemID);
                    continue;
                }
                if (move.action === "merge") continue;
                try {
                    let targetRaw = await host.readAv(journal.target.avId, journal.target.avBlockId);
                    if (!targetRaw.complete) throw new Error("目标成员表未完整读取");
                    let candidates = findMemberByName(targetRaw, move.name, claimed);
                    if (candidates.length === 0) {
                        await host.copyMemberRows({
                            target: { avId: journal.target.avId, avBlockId: journal.target.avBlockId, docId: journal.target.docId, columns: targetRaw.columns },
                            source: { avId: move.oldAvId },
                            rowItemIDs: [move.oldItemID],
                        });
                        copiedRows += 1;
                        targetRaw = await host.readAv(journal.target.avId, journal.target.avBlockId);
                        if (!targetRaw.complete) throw new Error("复制成员行后目标成员表未完整读取");
                        candidates = findMemberByName(targetRaw, move.name, claimed);
                    }
                    if (candidates.length !== 1) {
                        throw new Error(
                            `复制成员「${move.name || move.oldItemID}」后回读命中 ${candidates.length} 行，无法唯一确认新 ID（已保留旧行，不继续）`,
                        );
                    }
                    move.newItemID = candidates[0].itemID;
                    move.resolvedBy = "name";
                    move.done = true;
                    claimed.add(move.newItemID);
                    journal.remaps = [
                        ...journal.remaps.filter((entry) => entry.oldId !== move.oldItemID),
                        {
                            oldId: move.oldItemID,
                            newId: move.newItemID,
                            oldAvId: move.oldAvId,
                            newAvId: journal.target.avId,
                            memberName: move.name,
                            reason: "moved_row",
                        },
                    ];
                    // 复制行映射变化后，同步重算尚未执行的 relation 站点目标
                    for (const rewrite of journal.relationRewrites) {
                        rewrite.after = remapIds(rewrite.before, journal.remaps);
                    }
                    journal = await saveJournal(host, journal);
                } catch (error) {
                    journal = await saveJournal(host, journal, { error: String(error instanceof Error ? error.message : error) });
                    throw error;
                }
            }
            journal = await saveJournal(host, journal, { phase: "applying_relations", error: undefined });
            if (options.abortAfterPhase === "applying_rows") throw new Error("[SIMULATED-ABORT] applying_rows");
        }

        // ── S3b：26 张台账 relation 单元格逐格改写（按表批量 + 回读） ──
        if (journal.phase === "applying_relations") {
            const map = remapById();
            // 预览之后新增的引用也要纳入（不依赖 S1 快照）；已记录的站点以 journal 为准
            try {
                const rescan = await host.scanRelationSites(journal.remaps.map((entry) => entry.oldId));
                const known = new Set(journal.relationRewrites.map((rewrite) => `${rewrite.site.avId}|${rewrite.site.rowItemID}|${rewrite.site.keyID}`));
                let added = 0;
                for (const site of rescan.sites) {
                    const key = `${site.avId}|${site.rowItemID}|${site.keyID}`;
                    if (known.has(key)) continue;
                    known.add(key);
                    journal.relationRewrites.push({
                        site,
                        before: [...site.blockIDs],
                        after: remapIds(site.blockIDs, journal.remaps),
                        done: false,
                        verified: false,
                    });
                    added += 1;
                }
                if (rescan.readErrors.length > 0) {
                    journal = await saveJournal(host, journal, { error: `relation 复查有台账读取失败：${rescan.readErrors.join("；")}` });
                    throw new Error(`relation 复查未完整，已停止（0 提交 settings）：${rescan.readErrors.join("；")}`);
                }
                if (added > 0) journal = await saveJournal(host, journal);
            } catch (error) {
                if (error instanceof Error && error.message.includes("relation 复查未完整")) throw error;
                // 单表读取失败属于安全风险，不允许带着未知引用继续
                journal = await saveJournal(host, journal, { error: String(error instanceof Error ? error.message : error) });
                throw new Error(`relation 复查失败，已停止：${error instanceof Error ? error.message : String(error)}`);
            }
            // GJ2：写 relation 之前复检全部目标（含成员新 ID），任何失效/跨库/成环都不落账。
            const applyRelation = await checkJournalRelations(host, host.loadSettings(), journal, "apply");
            if (applyRelation.problems.length > 0 || applyRelation.readErrors.length > 0) {
                journal = await saveJournal(host, journal, {
                    error: [...applyRelation.problems, ...applyRelation.readErrors].join("；"),
                });
                throw new Error(`S3 relation 目标复检失败，未继续写入：${[...applyRelation.problems, ...applyRelation.readErrors].join("；")}`);
            }
            for (const group of groupSites(journal.relationRewrites).values()) {
                const pending = group.filter((rewrite) => !rewrite.done);
                if (pending.length === 0) continue;
                const { avId, avBlockId } = pending[0].site;
                let raw: AvLedgerRaw;
                try {
                    raw = await host.readAv(avId, avBlockId);
                    if (!raw.complete) throw new Error("台账未完整读取");
                } catch (error) {
                    journal = await saveJournal(host, journal, { error: String(error instanceof Error ? error.message : error) });
                    throw error;
                }
                const rows = new Map(raw.rows.map((row) => [row.itemID, row]));
                let sinceCheckpoint = 0;
                for (const rewrite of pending) {
                    const row = rows.get(rewrite.site.rowItemID);
                    const current = row ? cellBlockIds(row.cells?.[rewrite.site.keyID]) : [];
                    const after = uniqueStrings(rewrite.before.map((id) => map.get(id) ?? id));
                    rewrite.after = after;
                    if (row && sameSet(current, after)) {
                        rewrite.done = true;
                        rewrite.verified = true;
                        continue;
                    }
                    if (!row) {
                        // 行已被用户删除：跳过并保留记录（不重建行、不误改别的行）
                        rewrite.done = true;
                        rewrite.verified = true;
                        rewrite.error = "目标行已不存在，已跳过（不重建）";
                        continue;
                    }
                    await host.writeRelation({
                        avId,
                        avBlockId,
                        rowItemID: rewrite.site.rowItemID,
                        keyID: rewrite.site.keyID,
                        blockIDs: after,
                        direction: "apply",
                    });
                    rewrittenCells += 1;
                    rewrite.done = true;
                    // 每 50 格落一次 journal（doc#164 S3：分批可续传）
                    if (++sinceCheckpoint >= 50) {
                        journal = await saveJournal(host, journal);
                        sinceCheckpoint = 0;
                    }
                }
                // 逐表回读验真
                const afterRaw = await host.readAv(avId, avBlockId);
                if (!afterRaw.complete) throw new Error(`台账 ${avId} 改写后回读不完整`);
                const afterRows = new Map(afterRaw.rows.map((row) => [row.itemID, row]));
                for (const rewrite of group) {
                    const row = afterRows.get(rewrite.site.rowItemID);
                    if (!row) {
                        rewrite.verified = true;
                        continue;
                    }
                    const current = cellBlockIds(row.cells?.[rewrite.site.keyID]);
                    rewrite.verified = rewrite.after.every((id) => current.includes(id));
                    if (!rewrite.verified) {
                        rewrite.error = `回读未包含目标引用（${rewrite.after.join(",") || "空"}）`;
                    }
                }
                journal = await saveJournal(host, journal);
            }
            const failed = journal.relationRewrites.filter((rewrite) => !rewrite.verified && !rewrite.error?.includes("已不存在"));
            if (failed.length > 0) {
                journal = await saveJournal(host, journal, { error: `${failed.length} 个 relation 单元格回读验真失败` });
                throw new Error(`S3 relation 回读验真失败（${failed.length} 处），已保留日志可续跑/回滚`);
            }
            journal = await saveJournal(host, journal, { phase: "applying_runtime" });
            if (options.abortAfterPhase === "applying_relations") throw new Error("[SIMULATED-ABORT] applying_relations");
        }

        // ── S3c：hub-runtime 提醒键/筛选/缓存成员 ID ──
        if (journal.phase === "applying_runtime") {
            const current = await host.loadRuntime();
            const result = remapRuntime(current, journal.remaps);
            if (result.keyChanges.length > 0 || result.pointerChanges.length > 0) {
                if (journal.runtimeChanges.length === 0) {
                    journal = await saveJournal(host, journal, {
                        runtimeChanges: result.keyChanges,
                        runtimePointerChanges: result.pointerChanges,
                    });
                }
                await host.saveRuntime(result.runtime);
            }
            journal = await saveJournal(host, journal, { phase: "applying_rowlogs" });
            if (options.abortAfterPhase === "applying_runtime") throw new Error("[SIMULATED-ABORT] applying_runtime");
        }

        // ── S3d：rowlogs 键（JSON / .sy 属性统一由宿主读写） ──
        if (journal.phase === "applying_rowlogs") {
            const current = await host.loadRowLogs();
            const result = remapRowLogs(current, journal.remaps);
            if (result.changes.length > 0) {
                if (journal.rowlogChanges.length === 0) {
                    journal = await saveJournal(host, journal, { rowlogChanges: result.changes });
                }
                await host.saveRowLogs(result.logs);
            }
            journal = await saveJournal(host, journal, { phase: "applying_duplicates" });
            if (options.abortAfterPhase === "applying_rowlogs") throw new Error("[SIMULATED-ABORT] applying_rowlogs");
        }

        // ── S3e：重复列先合并去重进主列，再登记归档（列本身保留 30 天） ──
        if (journal.phase === "applying_duplicates") {
            for (const dup of journal.duplicateColumns) {
                if (dup.archived || !dup.avId) {
                    dup.archived = true;
                    continue;
                }
                const raw = await host.readAv(dup.avId, dup.avBlockId);
                if (!raw.complete) throw new Error(`重复列所在台账 ${dup.moduleId} 未完整读取`);
                for (const row of raw.rows) {
                    const primary = cellBlockIds(row.cells?.[dup.primaryKeyId]);
                    const duplicate = cellBlockIds(row.cells?.[dup.duplicateKeyId]);
                    if (duplicate.length === 0) continue;
                    const after = uniqueStrings([...primary, ...duplicate]);
                    const record = {
                        rowItemID: row.itemID,
                        beforePrimary: primary,
                        beforeDuplicate: duplicate,
                        afterPrimary: after,
                        done: false,
                    };
                    dup.rows.push(record);
                    // 先落日志再写：写后崩溃时仍能用原始 before 精确回滚
                    journal = await saveJournal(host, journal);
                    if (!sameSet(primary, after)) {
                        await host.writeCellRelation({
                            avId: dup.avId,
                            avBlockId: dup.avBlockId,
                            rowItemID: row.itemID,
                            keyID: dup.primaryKeyId,
                            blockIDs: after,
                            direction: "duplicate-apply",
                        });
                        mergedDuplicateCells += 1;
                    }
                    record.done = true;
                }
                dup.archived = true;
                journal = await saveJournal(host, journal);
            }
            journal = await saveJournal(host, journal, { phase: "verifying" });
            if (options.abortAfterPhase === "applying_duplicates") throw new Error("[SIMULATED-ABORT] applying_duplicates");
        }

        // ── S4：全量回读验真（relation / runtime / rowlogs / members） ──
        if (journal.phase === "verifying") {
            const verification = await verifyMemberMigration(host, journal);
            journal = await saveJournal(host, journal, { verification });
            if (!verification.relationOk || !verification.runtimeOk || !verification.rowlogsOk || !verification.membersOk) {
                throw new Error(`S4 回读验真未通过，未提交 settings 指针：${verification.errors.join("；") || "未知错误"}`);
            }
            if (options.abortAfterPhase === "verifying") throw new Error("[SIMULATED-ABORT] verifying");

            // 提交 settings 指针（最后一步）；先落 journal 的 before/after 再写 settings
            const currentSettings = host.loadSettings();
            if (journal.settingsChanges.length === 0) {
                const pending = remapSettingsPointers(currentSettings, journal.remaps, journal.target);
                if (pending.changes.length > 0) {
                    journal = await saveJournal(host, journal, { settingsChanges: pending.changes });
                }
            }
            const applied = remapSettingsPointers(host.loadSettings(), journal.remaps, journal.target);
            if (applied.changes.length > 0) await host.saveSettings(applied.settings);
            const settingsAfter = host.loadSettings();
            const pointerBad = journal.settingsChanges.filter((change) => !settingsPointerMatches(settingsAfter, change));
            if (pointerBad.length > 0) {
                journal = await saveJournal(host, journal, {
                    verification: { ...verification, settingsPointersOk: false },
                    error: `settings 指针提交后回读失败：${pointerBad.map((change) => change.path).join("、")}`,
                });
                throw new Error("settings 指针提交后回读失败，请使用一键回滚");
            }
            if (journal.verification) {
                journal = await saveJournal(host, journal, { verification: { ...journal.verification, settingsPointersOk: true } });
            }

            // S5：旧 AV / 重复列登记归档（不删数据，30 天内可回滚）
            const archiveEntries = buildArchiveEntries(journal, host.now());
            const settingsNow = host.loadSettings();
            const mergedArchive = mergeArchive(settingsNow, archiveEntries, host.now());
            if (mergedArchive !== settingsNow) await host.saveSettings(mergedArchive);
            journal = await saveJournal(host, journal, {
                phase: "committed",
                archive: { entries: archiveEntries, expiresAt: archiveExpiry(host.now()) },
                lock: undefined,
                error: undefined,
            });
        }

        const verification = journal.verification ?? (await verifyMemberMigration(host, journal));
        return {
            migrationId: journal.migrationId,
            phase: journal.phase,
            copiedRows,
            rewrittenCells,
            remappedRuntimeKeys: journal.runtimeChanges.length,
            remappedRowlogKeys: journal.rowlogChanges.length,
            mergedDuplicateCells,
            verification,
        };
        } catch (err) {
            // 执行失败时尽力释放持久化 journal 锁（Web Lock 由 API 在回调 reject 后自动释放）
            try {
                if (journal && !isTerminalPhase(journal.phase)) {
                    await saveJournal(host, journal, { lock: undefined });
                }
            } catch { /* 保留原始错误 */ }
            throw err;
        }
    }));
}

async function verifyMemberMigration(
    host: MemberMigrationHost,
    journal: MemberMigrationJournal,
): Promise<NonNullable<MemberMigrationJournal["verification"]>> {
    const errors: string[] = [];
    let relationOk = true;
    let runtimeOk = true;
    let rowlogsOk = true;
    let membersOk = true;
    let settingsPointersOk = true;

    // relation：逐表回读，after 必须全部存在；old（!= new）不得残留
    const map = new Map(journal.remaps.map((entry) => [entry.oldId, entry.newId]));
    const staleIds = new Set(journal.remaps.filter((entry) => entry.oldId !== entry.newId).map((entry) => entry.oldId));
    for (const group of groupSites(journal.relationRewrites).values()) {
        const { avId, avBlockId } = group[0].site;
        const raw = await host.readAv(avId, avBlockId);
        if (!raw.complete) {
            relationOk = false;
            errors.push(`台账 ${avId} 验真时未完整读取`);
            continue;
        }
        const rows = new Map(raw.rows.map((row) => [row.itemID, row]));
        for (const rewrite of group) {
            const row = rows.get(rewrite.site.rowItemID);
            if (!row) continue;
            const current = cellBlockIds(row.cells?.[rewrite.site.keyID]);
            const expected = uniqueStrings(rewrite.before.map((id) => map.get(id) ?? id));
            if (!expected.every((id) => current.includes(id))) {
                relationOk = false;
                errors.push(`relation ${rewrite.site.moduleId}.${rewrite.site.keyID}@${rewrite.site.rowItemID} 缺少目标引用`);
            }
            const leftover = current.filter((id) => staleIds.has(id) && map.get(id) !== id);
            if (leftover.length > 0) {
                relationOk = false;
                errors.push(`relation ${rewrite.site.moduleId}.${rewrite.site.keyID}@${rewrite.site.rowItemID} 仍残留旧 ID`);
            }
        }
    }

    // GJ2：回读验真同时确认每个 relation 目标仍真实存在；目标在迁移中被删/跨库/成环则
    // relationOk=false，绝不提交 settings 指针。
    const relationTargets = await checkJournalRelations(host, host.loadSettings(), journal, "verify");
    if (relationTargets.problems.length > 0 || relationTargets.readErrors.length > 0) {
        relationOk = false;
        errors.push(...relationTargets.problems, ...relationTargets.readErrors.map((item) => `关联目标台账读取失败：${item}`));
    }

    const runtime = await host.loadRuntime();
    const staleRuntimeKeys = countRuntimeStaleKeys(runtime, journal.remaps);
    if (staleRuntimeKeys > 0) {
        runtimeOk = false;
        errors.push(`hub-runtime 仍有 ${staleRuntimeKeys} 个旧提醒键/旧成员筛选`);
    }
    const rowlogs = await host.loadRowLogs();
    const staleRowlogKeys = countRowlogStaleKeys(rowlogs, journal.remaps);
    if (staleRowlogKeys > 0) {
        rowlogsOk = false;
        errors.push(`rowlogs 仍有 ${staleRowlogKeys} 个旧键`);
    }

    const target = await host.readAv(journal.target.avId, journal.target.avBlockId);
    if (!target.complete) {
        membersOk = false;
        errors.push("目标成员表验真时未完整读取");
    }
    const targetIds = new Set(target.rows.map((row) => row.itemID));
    const missingMembers: string[] = [];
    for (const move of journal.moves) {
        if (move.action === "copy" && move.newItemID && !targetIds.has(move.newItemID)) {
            missingMembers.push(`${move.name || move.oldItemID}（复制行 ${move.newItemID} 不存在）`);
        }
    }
    for (const entry of journal.remaps) {
        if (entry.newId && !targetIds.has(entry.newId)) missingMembers.push(`${entry.memberName}（目标行 ${entry.newId} 不存在）`);
    }
    if (missingMembers.length > 0) {
        membersOk = false;
        errors.push(`目标成员表缺少迁移行：${uniqueStrings(missingMembers).slice(0, 8).join("、")}`);
    }

    // 重复列合并验真：主列必须已包含并集
    for (const dup of journal.duplicateColumns) {
        if (!dup.avId || dup.rows.length === 0) continue;
        try {
            const raw = await host.readAv(dup.avId, dup.avBlockId);
            if (!raw.complete) {
                relationOk = false;
                errors.push(`重复列 ${dup.moduleId} 验真时未完整读取`);
                continue;
            }
            const rows = new Map(raw.rows.map((row) => [row.itemID, row]));
            for (const record of dup.rows) {
                const row = rows.get(record.rowItemID);
                if (!row) continue;
                const current = cellBlockIds(row.cells?.[dup.primaryKeyId]);
                if (!record.afterPrimary.every((id) => current.includes(id))) {
                    relationOk = false;
                    errors.push(`重复列 ${dup.moduleId}.${dup.duplicateName}@${record.rowItemID} 合并后主列缺少成员引用`);
                }
            }
        } catch (error) {
            relationOk = false;
            errors.push(`重复列 ${dup.moduleId} 验真失败：${error instanceof Error ? error.message : String(error)}`);
        }
    }

    if (journal.settingsChanges.length > 0) {
        const settings = host.loadSettings();
        for (const change of journal.settingsChanges) {
            if (!settingsPointerMatches(settings, change)) {
                settingsPointersOk = false;
                errors.push(`settings 指针 ${change.path} 未达到迁移后的值`);
            }
        }
    }

    return {
        verifiedAt: new Date(host.now()).toISOString(),
        relationOk,
        relationChecked: journal.relationRewrites.length,
        runtimeOk,
        runtimeStaleKeys: staleRuntimeKeys,
        rowlogsOk,
        rowlogsStaleKeys: staleRowlogKeys,
        membersOk,
        missingMembers: uniqueStrings(missingMembers),
        settingsPointersOk,
        errors,
    };
}

function countRuntimeStaleKeys(runtime: HubRuntime, remaps: IdRemapEntry[]): number {
    let count = 0;
    const stale = remaps.filter((entry) => entry.oldId !== entry.newId).map((entry) => entry.oldId);
    const maps: Array<Record<string, unknown>> = [
        runtime.snoozed,
        runtime.snoozeCounts ?? {},
        runtime.decomposedReminders ?? {},
        runtime.planDates,
        runtime.muted,
        runtime.handledYear,
        runtime.handledUntil,
        runtime.handled,
        runtime.notifiedStages ?? {},
        runtime.notifiedPriorityKeys ?? {},
        runtime.expiringAlertDates ?? {},
        runtime.renewHistory,
        runtime.favorSyncs ?? {},
    ];
    for (const map of maps) {
        for (const key of Object.keys(map ?? {})) {
            if (stale.some((id) => key === id || key.startsWith(`${id}::`) || key.includes(`::${id}::`))) count += 1;
        }
    }
    if (runtime.filterMemberId && stale.includes(runtime.filterMemberId)) count += 1;
    if (runtime.hubMemberId && stale.includes(runtime.hubMemberId)) count += 1;
    for (const id of runtime.pinnedReminderIds ?? []) {
        if (stale.some((old) => id === old || id.startsWith(`${old}::`) || id.includes(`::${old}::`))) count += 1;
    }
    for (const id of runtime.nonExpenseRowIds ?? []) if (stale.includes(id)) count += 1;
    return count;
}

function countRowlogStaleKeys(logs: RowLogs, remaps: IdRemapEntry[]): number {
    let count = 0;
    for (const entry of remaps) {
        if (entry.oldId === entry.newId) continue;
        if (entry.oldAvId && logs[`${entry.oldAvId}|${entry.oldId}`]) count += 1;
    }
    return count;
}

function settingsPointerMatches(settings: HomeSettings, change: SettingsPointerChange): boolean {
    const byId = change.path.match(/^members\[id=(.+?)\]\.(.+)$/);
    const byIndex = change.path.match(/^members\[(\d+)\]\.(.+)$/);
    let current: unknown;
    if (byId || byIndex) {
        const member = byId
            ? settings.members?.find((entry) => entry.id === byId[1])
            : settings.members?.[Number(byIndex![1])];
        if (!member) return false;
        const rest = (byId ?? byIndex)![2];
        current = rest === "avRowCreatePending.candidateItemIds"
            ? member.avRowCreatePending?.candidateItemIds
            : (member as any)[rest];
    } else if (change.path === "dbRefs.members.avId") {
        current = settings.dbRefs?.members?.avId;
    } else if (change.path === "dbRefs.members.avBlockId") {
        current = settings.dbRefs?.members?.avBlockId;
    } else {
        return true;
    }
    return JSON.stringify(current ?? null) === JSON.stringify(change.after);
}

function buildArchiveEntries(journal: MemberMigrationJournal, now: number): NonNullable<MemberMigrationJournal["archive"]>["entries"] {
    const expiresAt = archiveExpiry(now);
    const archivedAt = new Date(now).toISOString();
    const entries: NonNullable<MemberMigrationJournal["archive"]>["entries"] = [];
    for (const avId of uniqueStrings(journal.sourceAvIds)) {
        entries.push({
            kind: "member_av",
            migrationId: journal.migrationId,
            archivedAt,
            expiresAt,
            avId,
            label: "历史成员 AV（只读保留 30 天）",
        });
    }
    for (const dup of journal.duplicateColumns) {
        entries.push({
            kind: "relation_column",
            migrationId: journal.migrationId,
            archivedAt,
            expiresAt,
            moduleId: dup.moduleId,
            columnId: dup.duplicateKeyId,
            label: dup.duplicateName,
        });
    }
    return entries;
}

function mergeArchive(settings: HomeSettings, entries: NonNullable<MemberMigrationJournal["archive"]>["entries"], now: number): HomeSettings {
    const existing = pruneArchiveEntries(settings.memberAvArchive, now);
    const keyOf = (entry: { kind: string; avId?: string; moduleId?: string; columnId?: string }) =>
        `${entry.kind}|${entry.avId ?? ""}|${entry.moduleId ?? ""}|${entry.columnId ?? ""}`;
    const seen = new Set(existing.map(keyOf));
    const merged = [...existing];
    let changed = false;
    for (const entry of entries) {
        const key = keyOf(entry);
        if (seen.has(key)) continue;
        seen.add(key);
        merged.push(entry);
        changed = true;
    }
    if (!changed) return settings;
    return { ...settings, memberAvArchive: merged };
}

export interface RollbackMemberMigrationResult {
    migrationId: string;
    phase: MemberMigrationPhase;
    restoredRelations: number;
    restoredRuntime: number;
    restoredRowlogs: number;
    restoredSettings: number;
    protectedCount: number;
    errors: string[];
}

/** S5：一键回滚到升级前，同时保护迁移后新录入的行/关系/手腕笔记（不覆盖）。 */
export async function rollbackMemberMigration(
    host: MemberMigrationHost,
): Promise<RollbackMemberMigrationResult> {
    return runExclusive(() => withMemberMigrationLock(async () => {
        const journal = await host.journalStore.load();
        if (!journal) throw new Error("没有可回滚的成员迁移日志");
        if (journal.phase === "rolled_back") throw new Error("该迁移已经回滚过");
        if (isTerminalPhase(journal.phase) && journal.phase !== "committed") {
            throw new Error(`迁移处于 ${journal.phase}，无法回滚`);
        }
        if (journal.phase === "committed" && isArchiveExpired(journal, host.now())) {
            throw new Error("该迁移已超过 30 天归档期，旧 AV/重复列已转为长期只读保留，无法再一键回滚");
        }
        await loadAndVerifyMigrationSnapshot(host.snapshotIo, journal.backupPath, journal.migrationId);
        const owner = host.deviceId() || "local";
        const lockError = acquireJournalLock(journal, owner, host.now());
        if (lockError) throw new Error(lockError);
        // HM-A-07：滚动期间保持 journal lock（含 rolling_back 写入与各恢复阶段），直到最终 rolled_back 才清空
        let current = await saveJournal(host, journal, {
            phase: "rolling_back",
            lock: withJournalLock(journal, owner, host.now()).lock,
        });
        const errors: string[] = [];
        let restoredRelations = 0;
        let restoredRuntime = 0;
        let restoredRowlogs = 0;
        let restoredSettings = 0;
        let protectedCount = 0;

        // 0) 重复列（LIFO）：正向是 relation 改写后再把重复列并入主列，
        //    回滚必须先还原重复列合并，再还原 relation；否则重复列永远回不到 before。
        for (const dup of current.duplicateColumns) {
            if (!dup.avId) continue;
            try {
                const raw = await host.readAv(dup.avId, dup.avBlockId);
                if (!raw.complete) {
                    errors.push(`重复列 ${dup.moduleId} 回滚时未完整读取`);
                    continue;
                }
                const rows = new Map(raw.rows.map((row) => [row.itemID, row]));
                for (const record of dup.rows) {
                    const row = rows.get(record.rowItemID);
                    if (!row) continue;
                    const currentIds = cellBlockIds(row.cells?.[dup.primaryKeyId]);
                    if (!sameSet(currentIds, record.afterPrimary)) {
                        if (currentIds.some((id) => record.afterPrimary.includes(id))) protectedCount += 1;
                        continue;
                    }
                    await host.writeCellRelation({
                        avId: dup.avId,
                        avBlockId: dup.avBlockId,
                        rowItemID: record.rowItemID,
                        keyID: dup.primaryKeyId,
                        blockIDs: record.beforePrimary,
                        direction: "duplicate-rollback",
                    });
                    restoredRelations += 1;
                }
            } catch (error) {
                errors.push(`重复列 ${dup.moduleId} 回滚失败：${error instanceof Error ? error.message : String(error)}`);
            }
        }

        // 1) relation：仅把仍在 after 集合中的新 ID 还原为旧 ID；用户新增的引用保留
        //    同一新 ID 可能由多个旧 ID 合并而来（同名多行），按单元格原始 before 选择最匹配的旧 ID。
        const backwards = new Map<string, string[]>();
        for (const entry of current.remaps) {
            if (!entry.newId || !entry.oldId) continue;
            backwards.set(entry.newId, [...(backwards.get(entry.newId) ?? []), entry.oldId]);
        }
        for (const group of groupSites(current.relationRewrites).values()) {
            const { avId, avBlockId } = group[0].site;
            try {
                const raw = await host.readAv(avId, avBlockId);
                if (!raw.complete) {
                    errors.push(`台账 ${avId} 回滚时未完整读取，已跳过该表`);
                    continue;
                }
                const rows = new Map(raw.rows.map((row) => [row.itemID, row]));
                for (const rewrite of group) {
                    const row = rows.get(rewrite.site.rowItemID);
                    if (!row) continue;
                    const cell = row.cells?.[rewrite.site.keyID];
                    const currentIds = cellBlockIds(cell);
                    if (currentIds.length === 0) continue;
                    const hasNew = rewrite.after.some((id) => currentIds.includes(id) && backwards.has(id));
                    if (!hasNew) {
                        if (!sameSet(currentIds, rewrite.before)) protectedCount += 1;
                        continue;
                    }
                    const restoredIds = uniqueStrings(currentIds.map((id) => {
                        const candidates = backwards.get(id);
                        if (!candidates || candidates.length === 0) return id;
                        return candidates.find((oldId) => rewrite.before.includes(oldId)) ?? candidates[0];
                    }));
                    await host.writeRelation({
                        avId,
                        avBlockId,
                        rowItemID: rewrite.site.rowItemID,
                        keyID: rewrite.site.keyID,
                        blockIDs: restoredIds,
                        direction: "rollback",
                    });
                    restoredRelations += 1;
                    if (!sameSet(restoredIds, rewrite.before)) protectedCount += 1;
                }
            } catch (error) {
                errors.push(`台账 ${avId} 回滚失败：${error instanceof Error ? error.message : String(error)}`);
            }
        }

        // 2) runtime
        try {
            const runtime = await host.loadRuntime();
            const result = restoreRuntimeFromChanges(runtime, [...current.runtimeChanges, ...current.runtimePointerChanges]);
            await host.saveRuntime(result.runtime);
            restoredRuntime = result.restored;
            protectedCount += result.protectedCount;
        } catch (error) {
            errors.push(`hub-runtime 回滚失败：${error instanceof Error ? error.message : String(error)}`);
        }

        // 3) rowlogs：并回旧键，保留迁移后新增条目
        try {
            const logs = await host.loadRowLogs();
            const result = restoreRowLogsFromChanges(logs, current.rowlogChanges);
            await host.saveRowLogs(result.logs);
            restoredRowlogs = result.restored;
            protectedCount += result.protectedCount;
        } catch (error) {
            errors.push(`rowlogs 回滚失败：${error instanceof Error ? error.message : String(error)}`);
        }

        // 4) settings：精确还原；迁移后新编辑/新成员保留
        try {
            const settings = host.loadSettings();
            const result = restoreSettingsPointers(settings, current.settingsChanges);
            restoredSettings = result.restored;
            protectedCount += result.protectedCount;
            const remainingArchive = (result.settings.memberAvArchive ?? []).filter((entry) => entry.migrationId !== current.migrationId);
            const nextSettings = { ...result.settings, memberAvArchive: remainingArchive.length > 0 ? remainingArchive : undefined };
            await host.saveSettings(nextSettings);
        } catch (error) {
            errors.push(`settings 回滚失败：${error instanceof Error ? error.message : String(error)}`);
        }

        current = await saveJournal(host, current, {
            phase: "rolled_back",
            rolledBackAt: new Date(host.now()).toISOString(),
            lock: undefined,
            rollbackProtected: { relations: protectedCount, runtime: 0, rowlogs: 0, settings: 0, duplicates: 0 },
        });
        return {
            migrationId: current.migrationId,
            phase: current.phase,
            restoredRelations,
            restoredRuntime,
            restoredRowlogs,
            restoredSettings,
            protectedCount,
            errors,
        };
    }));
}

/** 30 天后清理归档清单（只清 settings 清单，不删任何 AV/列/行数据）。 */
export async function pruneMemberMigrationArchive(host: MemberMigrationHost): Promise<number> {
    const settings = host.loadSettings();
    const before = settings.memberAvArchive ?? [];
    const after = pruneArchiveEntries(before, host.now());
    if (after.length === before.length) return 0;
    await host.saveSettings({ ...settings, memberAvArchive: after.length > 0 ? after : undefined });
    return before.length - after.length;
}
