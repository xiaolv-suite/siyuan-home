/**
 * 成员 AV 无损迁移 · S1 只读盘点与 Dry-Run 计划（H1b）。
 *
 * 只做纯计算：输入目标 AV / 孤儿 AV / relation 单元格 / 重复列，
 * 输出可预览的迁移计划、IdRemapTable 与阻断项；不读写任何真实数据。
 */
import type { IdRemapEntry } from "./remap";

export interface MemberRowRef {
    itemID: string;
    name: string;
    /** 可选：角色/生日等用于同名行辨认的摘要（只读展示） */
    summary?: string;
}

export interface MemberAvRef {
    avId: string;
    avBlockId?: string;
    docId?: string;
    label?: string;
    rows: MemberRowRef[];
}

export interface MemberRelationSite {
    moduleId: string;
    avId: string;
    avBlockId?: string;
    rowItemID: string;
    keyID: string;
    blockIDs: string[];
}

export interface DuplicateMemberColumnRef {
    moduleId: string;
    avId: string;
    avBlockId?: string;
    /** dbRef.columns.member 指向的主列 */
    primaryKeyId: string;
    /** 未被 dbRef 使用、但与主列同义的历史重复列 */
    duplicateKeyId: string;
    duplicateName: string;
    primaryName?: string;
    /** 该重复列中有非空成员引用的行数（宿主盘点时提供） */
    rowsWithData?: number;
}

export interface MemberMigrationPreviewItem {
    oldAvId: string;
    oldItemID: string;
    name: string;
    /** merge=同名行合并（直接改用目标行 ID）；copy=复制为新的成员行；blocked=同名多候选需先处理 */
    action: "merge" | "copy" | "blocked";
    targetItemID?: string;
    /** 默认是否勾选导入（blocked 默认不勾选） */
    selected: boolean;
    reason?: string;
}

export interface DuplicateColumnPreview {
    moduleId: string;
    duplicateKeyId: string;
    duplicateName: string;
    /** 该重复列中有非空成员引用的行数（0 表示空列，可直接归档） */
    rowsWithData: number;
}

export interface MemberMigrationPlan {
    schemaVersion: 1;
    target: MemberAvRef;
    orphans: MemberAvRef[];
    preview: MemberMigrationPreviewItem[];
    /** 已能确定的旧→新映射（同名合并/设置指针）；复制行的映射在 S3 回读后补入 journal */
    remaps: IdRemapEntry[];
    relationSites: MemberRelationSite[];
    duplicateColumns: DuplicateColumnPreview[];
    selectedOrphanIds: string[];
    blockers: string[];
    warnings: string[];
    /** 无阻断项且确有可执行项 */
    executable: boolean;
    /** 无需任何改写的干净状态 */
    clean: boolean;
}

export interface BuildMemberMigrationPlanInput {
    target: MemberAvRef;
    orphans: MemberAvRef[];
    /** settings.members：用于辨认同名候选与失效指针 */
    members: Array<{
        name: string;
        avItemId?: string;
        staleAvItemId?: string;
        previousAvItemIds?: string[];
    }>;
    relationSites?: MemberRelationSite[];
    duplicateColumns?: DuplicateMemberColumnRef[];
    /** 用户在 Dry-Run 中取消勾选的旧行（默认全部勾选） */
    excludedOrphanIds?: string[];
    /** 用户取消勾选的重复列（默认有数据的也勾选合并） */
    excludedDuplicateKeys?: string[];
}

export function normalizeMemberName(name: string | undefined | null): string {
    return String(name ?? "").trim().replace(/\s+/g, " ");
}

function nameIndex(rows: MemberRowRef[]): Map<string, MemberRowRef[]> {
    const index = new Map<string, MemberRowRef[]>();
    for (const row of rows) {
        const key = normalizeMemberName(row.name);
        if (!key) continue;
        index.set(key, [...(index.get(key) ?? []), row]);
    }
    return index;
}

/** S1：构建无损迁移计划（纯函数，幂等）。 */
export function buildMemberMigrationPlan(input: BuildMemberMigrationPlanInput): MemberMigrationPlan {
    const target: MemberAvRef = { ...input.target, rows: [...(input.target.rows ?? [])] };
    const orphans = (input.orphans ?? [])
        .map((av) => ({ ...av, rows: [...(av.rows ?? [])] }))
        .filter((av) => av.avId !== target.avId);
    const excluded = new Set(input.excludedOrphanIds ?? []);
    const excludedDuplicates = new Set(input.excludedDuplicateKeys ?? []);
    const blockers: string[] = [];
    const warnings: string[] = [];
    const preview: MemberMigrationPreviewItem[] = [];
    const remaps: IdRemapEntry[] = [];
    const seenRemap = new Set<string>();

    if (!target.avId) blockers.push("未找到成员台账（settings.dbRefs.members.avId 为空），无法执行迁移");

    const targetByName = nameIndex(target.rows);
    const targetById = new Map(target.rows.map((row) => [row.itemID, row]));
    const settingsByName = new Map<string, BuildMemberMigrationPlanInput["members"]>();
    for (const member of input.members ?? []) {
        const key = normalizeMemberName(member.name);
        if (!key) continue;
        settingsByName.set(key, [...(settingsByName.get(key) ?? []), member]);
    }

    const addRemap = (entry: IdRemapEntry) => {
        if (!entry.oldId || !entry.newId || entry.oldId === entry.newId) return;
        const key = `${entry.oldId}->${entry.newId}`;
        if (seenRemap.has(key)) return;
        seenRemap.add(key);
        remaps.push(entry);
    };

    for (const orphan of orphans) {
        for (const row of orphan.rows) {
            if (!row.itemID) continue;
            if (excluded.has(row.itemID)) continue;
            if (targetById.has(row.itemID)) {
                preview.push({
                    oldAvId: orphan.avId,
                    oldItemID: row.itemID,
                    name: row.name,
                    action: "merge",
                    targetItemID: row.itemID,
                    selected: true,
                });
                continue;
            }
            const key = normalizeMemberName(row.name);
            const candidates = key ? (targetByName.get(key) ?? []) : [];
            if (candidates.length === 1) {
                preview.push({
                    oldAvId: orphan.avId,
                    oldItemID: row.itemID,
                    name: row.name,
                    action: "merge",
                    targetItemID: candidates[0].itemID,
                    selected: true,
                });
                addRemap({
                    oldId: row.itemID,
                    newId: candidates[0].itemID,
                    oldAvId: orphan.avId,
                    newAvId: target.avId,
                    memberName: row.name,
                    reason: "merge_by_name",
                });
                continue;
            }
            if (candidates.length > 1) {
                // 同名多候选：尝试用 settings 成员的当前 avItemId 消歧
                const settingsCandidates = settingsByName.get(key) ?? [];
                const pointed = settingsCandidates
                    .map((m) => m.avItemId)
                    .filter((id): id is string => Boolean(id) && candidates.some((c) => c.itemID === id));
                if (pointed.length === 1) {
                    preview.push({
                        oldAvId: orphan.avId,
                        oldItemID: row.itemID,
                        name: row.name,
                        action: "merge",
                        targetItemID: pointed[0],
                        selected: true,
                    });
                    addRemap({
                        oldId: row.itemID,
                        newId: pointed[0],
                        oldAvId: orphan.avId,
                        newAvId: target.avId,
                        memberName: row.name,
                        reason: "merge_by_name",
                    });
                } else {
                    preview.push({
                        oldAvId: orphan.avId,
                        oldItemID: row.itemID,
                        name: row.name,
                        action: "blocked",
                        selected: false,
                        reason: `目标成员表有 ${candidates.length} 个同名行，需先在成员页消歧`,
                    });
                }
                continue;
            }
            preview.push({
                oldAvId: orphan.avId,
                oldItemID: row.itemID,
                name: row.name,
                action: "copy",
                selected: true,
            });
        }
    }

    for (const item of preview) {
        if (item.action === "blocked") blockers.push(`成员「${item.name || item.oldItemID}」：${item.reason}`);
    }
    if (orphans.some((av) => av.rows.some((row) => !String(row.name ?? "").trim()))) {
        warnings.push("部分历史成员行没有姓名，会按 itemID 原样迁移，无法参与同名合并");
    }

    // 设置里已失效/历史 ID 的指针：按成员姓名唯一解析到目标行（仅补映射，不复制行）
    const orphanAvByRow = new Map<string, string>();
    for (const orphan of orphans) for (const row of orphan.rows) orphanAvByRow.set(row.itemID, orphan.avId);
    for (const member of input.members ?? []) {
        const pointers = [member.staleAvItemId, ...(member.previousAvItemIds ?? [])].filter(Boolean) as string[];
        if (pointers.length === 0) continue;
        const targetRows = target.rows.filter((row) => normalizeMemberName(row.name) === normalizeMemberName(member.name));
        const preferred = member.avItemId && targetById.has(member.avItemId) ? member.avItemId : targetRows.length === 1 ? targetRows[0].itemID : undefined;
        if (!preferred) continue;
        for (const oldId of pointers) {
            if (oldId === preferred) continue;
            addRemap({
                oldId,
                newId: preferred,
                oldAvId: orphanAvByRow.get(oldId) ?? "",
                newAvId: target.avId,
                memberName: member.name,
                reason: "settings_pointer",
            });
        }
    }

    // 计划中的 relation 站点包含所有被选中历史行（含尚未复制、S3 才能确定新 ID 的 copy 行），
    // 具体 after 在 S3 按 journal.remaps 计算；这里只负责把影响面完整呈现给用户。
    const candidateOldIds = new Set<string>([
        ...remaps.map((entry) => entry.oldId),
        ...preview.filter((item) => item.selected && item.action !== "blocked").map((item) => item.oldItemID),
    ]);
    const relationSites: MemberRelationSite[] = [];
    for (const site of input.relationSites ?? []) {
        if (!Array.isArray(site.blockIDs) || site.blockIDs.length === 0) continue;
        if (!site.blockIDs.some((id) => candidateOldIds.has(id))) continue;
        relationSites.push({ ...site, blockIDs: [...site.blockIDs] });
    }

    const duplicateColumns: DuplicateColumnPreview[] = [];
    for (const dup of input.duplicateColumns ?? []) {
        if (!dup.duplicateKeyId || dup.duplicateKeyId === dup.primaryKeyId) continue;
        if (excludedDuplicates.has(`${dup.moduleId}:${dup.duplicateKeyId}`)) continue;
        const rowsWithData = dup.rowsWithData ?? (input.relationSites ?? [])
            .filter((site) => site.moduleId === dup.moduleId && site.keyID === dup.duplicateKeyId && Array.isArray(site.blockIDs) && site.blockIDs.length > 0)
            .length;
        duplicateColumns.push({
            moduleId: dup.moduleId,
            duplicateKeyId: dup.duplicateKeyId,
            duplicateName: dup.duplicateName,
            rowsWithData,
        });
    }

    const selectedOrphanIds = preview.filter((item) => item.selected).map((item) => item.oldItemID);
    const executable = blockers.length === 0 && (preview.some((item) => item.selected) || relationSites.length > 0 || duplicateColumns.length > 0
        || remaps.length > 0);
    const clean = orphans.every((av) => av.rows.length === 0) && (input.duplicateColumns ?? []).length === 0
        && (input.relationSites ?? []).every((site) => !site.blockIDs.some((id) => (input.members ?? []).some((m) => m.staleAvItemId === id)));

    return {
        schemaVersion: 1,
        target,
        orphans,
        preview,
        remaps,
        relationSites,
        duplicateColumns,
        selectedOrphanIds,
        blockers,
        warnings,
        executable,
        clean,
    };
}

/**
 * 按用户在 Dry-Run 中的勾选过滤计划（幂等；不修改原计划）。
 */
export function filterMemberMigrationPlan(
    plan: MemberMigrationPlan,
    selection: { orphanIds?: string[]; duplicateColumnKeys?: string[] },
): MemberMigrationPlan {
    const orphanSel = selection.orphanIds ? new Set(selection.orphanIds) : null;
    const duplicateSel = selection.duplicateColumnKeys ? new Set(selection.duplicateColumnKeys) : null;
    if (!orphanSel && !duplicateSel) return plan;

    const preview = orphanSel
        ? plan.preview.map((item) => item.action === "blocked" ? item : { ...item, selected: orphanSel.has(item.oldItemID) })
        : plan.preview;
    const selectedOrphanIds = preview.filter((item) => item.selected && item.action !== "blocked").map((item) => item.oldItemID);
    const selectedSet = new Set(selectedOrphanIds);
    const remaps = plan.remaps.filter((entry) => {
        const source = plan.orphans.some((av) => av.avId === entry.oldAvId && av.rows.some((row) => row.itemID === entry.oldId));
        // 设置指针映射不依赖孤儿行勾选；其余映射仅在来源行被勾选时保留
        return entry.reason === "settings_pointer" || !source || selectedSet.has(entry.oldId);
    });
    const candidateIds = new Set<string>([
        ...remaps.map((entry) => entry.oldId),
        ...selectedOrphanIds,
    ]);
    const relationSites = plan.relationSites.filter((site) => site.blockIDs.some((id) => candidateIds.has(id)));
    const duplicateColumns = duplicateSel
        ? plan.duplicateColumns.filter((dup) => duplicateSel.has(`${dup.moduleId}:${dup.duplicateKeyId}`))
        : plan.duplicateColumns;
    return {
        ...plan,
        preview,
        remaps,
        relationSites,
        duplicateColumns,
        selectedOrphanIds,
        executable: plan.blockers.length === 0 && (selectedOrphanIds.length > 0 || relationSites.length > 0 || duplicateColumns.length > 0),
        clean: plan.clean && selectedOrphanIds.length === 0 && duplicateColumns.length === 0,
    };
}
