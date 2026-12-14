/**
 * GJ3：主资产 / 独立配套 / 附属配件耗材 / 延保保障 的层级与全生命周期。
 *
 * 设计口径（doc#164 v3 / doc#168 v5）：
 * - main（主资产）与 companion（独立配套，如镜头）计入家庭净值与折旧；
 * - accessory（附属配件/耗材）与 coverage（延保/维保保障）只计入主机 TCO，不虚增净值；
 * - 老资产缺 asset_tier 时按 main 处理，金额与旧口径完全一致（0 迁移）；
 * - 标准 1 层；只有 companion 可再挂 1 层（主机→镜头→UV 镜），禁止 ≥3 层与任何循环；
 * - 归档主机时可解除归属 / 转挂到独立配套 / 随主机同归档；所有变更以
 *   `AssetFieldChange` 形式返回，调用方可逐格落盘，失败时用 reverseAssetChanges 撤销。
 *
 * 本模块是纯函数，不读写插件状态；所有校验失败都返回 ok=false 且 changes=[]。
 */
import type { AvRow } from "./siyuan";

export type AssetTier = "main" | "companion" | "accessory" | "coverage";

export const ASSET_TIER_OPTIONS: string[] = ["main", "companion", "accessory", "coverage"];

export const ACCESSORY_ROLE_OPTIONS: string[] = [
    "case", "film", "lens", "battery", "bag", "cable", "consumable", "warranty", "repair", "other",
];

const NET_VALUE_TIERS: ReadonlySet<AssetTier> = new Set(["main", "companion"]);
export const MAX_ASSET_DEPTH = 2;

export interface AssetHierarchyColumns {
    name?: string;
    amount?: string;
    status?: string;
    parent?: string;
    tier?: string;
    role?: string;
    date?: string;
    location?: string;
    member?: string;
}

export interface AssetRowLike {
    itemID: string;
    cells?: Record<string, any>;
}

export interface AssetNode {
    id: string;
    name: string;
    tier: AssetTier;
    role?: string;
    status: string;
    amount: number;
    parentID?: string;
    depth: number;
    childIDs: string[];
}

export interface AssetGraphIssue {
    id: string;
    kind: "cycle" | "missing-parent" | "self-parent" | "too-deep";
    detail: string;
}

export interface AssetGraph {
    nodes: Map<string, AssetNode>;
    roots: string[];
    childrenOf: Map<string, string[]>;
    issues: AssetGraphIssue[];
}

export interface AssetAssignmentCheck {
    ok: boolean;
    error?: string;
    tier: AssetTier;
    parentID?: string;
    depth: number;
}

export type AssetArchiveMode = "detach" | "transfer" | "together";
export type AssetChangeField = "parent_asset" | "status" | "asset_tier";

export interface AssetFieldChange {
    itemID: string;
    field: AssetChangeField;
    before?: string;
    after?: string;
}

export interface AssetArchiveChild {
    id: string;
    name: string;
    tier: AssetTier;
    role?: string;
    status: string;
    amount: number;
}

export interface AssetArchivePlan {
    ok: boolean;
    error?: string;
    hostID: string;
    hostName: string;
    mode?: AssetArchiveMode;
    transferToID?: string;
    children: AssetArchiveChild[];
    changes: AssetFieldChange[];
    counts: { detached: number; transferred: number; archivedTogether: number };
}

const EMPTY_COUNTS = () => ({ detached: 0, transferred: 0, archivedTogether: 0 });

function cellText(cell: any): string | undefined {
    if (!cell || typeof cell !== "object") return undefined;
    // 思源 3.9：select 列实际返回 mSelect[{content}]，主键名称列返回 block.content；
    // 旧内核/旧测试夹具仍使用 select.content 与 text.content，需同时兼容。
    if (Array.isArray(cell.mSelect)) {
        const first = cell.mSelect
            .map((item: any) => item?.content)
            .find((content: any) => typeof content === "string" && content.trim());
        if (typeof first === "string") return first.trim();
    }
    for (const raw of [cell.block?.content, cell.select?.content, cell.text?.content]) {
        if (typeof raw === "string" && raw.trim()) return raw.trim();
    }
    return undefined;
}

function cellNumber(cell: any): number {
    const value = cell?.number?.content;
    return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

export function assetTierOf(row: AssetRowLike, columns: AssetHierarchyColumns): AssetTier {
    const raw = columns.tier ? cellText(row.cells?.[columns.tier]) : undefined;
    return raw && (ASSET_TIER_OPTIONS as readonly string[]).includes(raw) ? raw as AssetTier : "main";
}

export function assetRoleOf(row: AssetRowLike, columns: AssetHierarchyColumns): string | undefined {
    return columns.role ? cellText(row.cells?.[columns.role]) : undefined;
}

export function assetStatusOf(row: AssetRowLike, columns: AssetHierarchyColumns): string {
    return (columns.status ? cellText(row.cells?.[columns.status]) : undefined) ?? "inuse";
}

export function assetAmountOf(row: AssetRowLike, columns: AssetHierarchyColumns): number {
    return columns.amount ? cellNumber(row.cells?.[columns.amount]) : 0;
}

export function assetNameOf(row: AssetRowLike, columns: AssetHierarchyColumns): string {
    return (columns.name ? cellText(row.cells?.[columns.name]) : undefined) ?? "未命名资产";
}

export function assetParentIDOf(row: AssetRowLike, columns: AssetHierarchyColumns): string | undefined {
    if (!columns.parent) return undefined;
    const ids = row.cells?.[columns.parent]?.relation?.blockIDs;
    if (!Array.isArray(ids)) return undefined;
    const id = String(ids[0] ?? "").trim();
    return id || undefined;
}

export function isNetValueAssetTier(tier: AssetTier): boolean {
    return NET_VALUE_TIERS.has(tier);
}

export function buildAssetGraph(rows: AssetRowLike[], columns: AssetHierarchyColumns): AssetGraph {
    const nodes = new Map<string, AssetNode>();
    const childrenOf = new Map<string, string[]>();
    const issues: AssetGraphIssue[] = [];

    for (const row of rows) {
        const id = String(row.itemID);
        nodes.set(id, {
            id,
            name: assetNameOf(row, columns),
            tier: assetTierOf(row, columns),
            role: assetRoleOf(row, columns),
            status: assetStatusOf(row, columns),
            amount: assetAmountOf(row, columns),
            parentID: assetParentIDOf(row, columns),
            depth: 0,
            childIDs: [],
        });
    }

    for (const node of nodes.values()) {
        if (!node.parentID) continue;
        if (node.parentID === node.id) {
            issues.push({ id: node.id, kind: "self-parent", detail: `${node.name} 不能归属自己` });
            node.parentID = undefined;
            continue;
        }
        const parent = nodes.get(node.parentID);
        if (!parent) {
            issues.push({ id: node.id, kind: "missing-parent", detail: `${node.name} 的归属目标已失效：${node.parentID}` });
            continue;
        }
        parent.childIDs.push(node.id);
        const list = childrenOf.get(parent.id) ?? [];
        list.push(node.id);
        childrenOf.set(parent.id, list);
    }

    const roots: string[] = [];
    for (const node of nodes.values()) {
        if (!node.parentID || !nodes.has(node.parentID)) roots.push(node.id);
    }

    const visit = (id: string, path: Set<string>, depth: number): void => {
        const node = nodes.get(id);
        if (!node) return;
        if (path.has(id)) {
            issues.push({ id, kind: "cycle", detail: `资产层级成环：${[...path, id].join(" → ")}` });
            return;
        }
        node.depth = depth;
        if (depth > MAX_ASSET_DEPTH && !issues.some((issue) => issue.id === id && issue.kind === "too-deep")) {
            issues.push({ id, kind: "too-deep", detail: `${node.name} 位于第 ${depth} 层，超过 ${MAX_ASSET_DEPTH} 层上限` });
        }
        const nextPath = new Set(path).add(id);
        for (const childID of node.childIDs) visit(childID, nextPath, depth + 1);
    };
    for (const rootID of roots) visit(rootID, new Set(), 0);
    for (const id of nodes.keys()) {
        const node = nodes.get(id)!;
        if (node.depth === 0 && node.parentID && nodes.has(node.parentID) && !roots.includes(id)) {
            // 环内节点：给一个可读深度，避免 UI 把它当作根。
            node.depth = MAX_ASSET_DEPTH + 1;
        }
    }

    return { nodes, roots, childrenOf, issues };
}

/**
 * 校验一次归属/分级写入后的最终状态。rows 应包含当前全部资产行；
 * sourceRowID 为空表示新建行（此时 tier 缺省 main）。
 */
export function validateAssetAssignment(input: {
    rows: AssetRowLike[];
    columns: AssetHierarchyColumns;
    sourceRowID?: string | null;
    tier?: AssetTier;
    parentID?: string | null;
}): AssetAssignmentCheck {
    const rows = input.rows ?? [];
    const columns = input.columns ?? {};
    const byId = new Map(rows.map((row) => [String(row.itemID), row]));
    const sourceID = input.sourceRowID ? String(input.sourceRowID) : undefined;
    const source = sourceID ? byId.get(sourceID) : undefined;
    const tier = input.tier ?? (source ? assetTierOf(source, columns) : "main");
    const parentID = input.parentID !== undefined
        ? (input.parentID ? String(input.parentID).trim() || undefined : undefined)
        : (source ? assetParentIDOf(source, columns) : undefined);

    const base: AssetAssignmentCheck = { ok: false, tier, parentID, depth: 0 };

    if (sourceID && !source) {
        return { ...base, error: "资产行已失效，请刷新后重试" };
    }

    const children = sourceID
        ? rows.filter((row) => String(row.itemID) !== sourceID && assetParentIDOf(row, columns) === sourceID)
        : [];
    if (children.length > 0 && !isNetValueAssetTier(tier)) {
        return {
            ...base,
            error: `「${tier === "accessory" ? "附属配件/耗材" : "延保保障"}」不能作为父级；请先解除 ${children.length} 个子项归属`,
        };
    }
    if (tier === "companion" && children.some((row) => assetTierOf(row, columns) === "companion")) {
        return { ...base, error: "独立配套不能再挂独立配套；请改为附属配件/耗材或解除归属" };
    }

    if (!parentID) {
        return { ...base, ok: true };
    }
    if (tier === "main") {
        return { ...base, error: "主资产必须位于顶层，不能归属其他资产" };
    }
    if (sourceID && parentID === sourceID) {
        return { ...base, error: "不能把资产归属到自己" };
    }

    const parentRow = byId.get(parentID);
    if (!parentRow) {
        return { ...base, error: "归属主资产已失效或已被归档，请重新选择" };
    }
    const parentTier = assetTierOf(parentRow, columns);
    if (!isNetValueAssetTier(parentTier)) {
        return { ...base, error: "只有主资产或独立配套可以作为父级" };
    }
    if (tier === "companion" && parentTier !== "main") {
        return { ...base, error: "独立配套只能直接挂在主资产下" };
    }

    let cursor: string | undefined = parentID;
    let depth = 0;
    const seen = new Set<string>();
    const path: string[] = [sourceID ?? "(新资产)"];
    while (cursor) {
        if (cursor === sourceID) {
            return { ...base, depth, error: `资产层级会成环：${[...path, cursor].join(" → ")}` };
        }
        if (seen.has(cursor)) {
            return { ...base, depth, error: `资产层级已有环：${[...path, cursor, "…"].join(" → ")}` };
        }
        seen.add(cursor);
        path.push(cursor);
        const node = byId.get(cursor);
        if (!node) {
            return { ...base, depth, error: `资产层级中断：找不到 ${cursor}` };
        }
        depth++;
        if (depth > MAX_ASSET_DEPTH) {
            return {
                ...base,
                depth,
                error: `资产层级最多 ${MAX_ASSET_DEPTH} 层（仅独立配套可再挂一层），当前会到第 ${depth} 层`,
            };
        }
        if (depth > 1) {
            const ancestorTier = assetTierOf(node, columns);
            if (!isNetValueAssetTier(ancestorTier)) {
                return { ...base, depth, error: "资产层级中出现了配件/延保父级，请先修正历史数据" };
            }
        }
        cursor = assetParentIDOf(node, columns);
    }

    return { ...base, ok: true, depth };
}

export function planAssetArchive(input: {
    rows: AssetRowLike[];
    columns: AssetHierarchyColumns;
    hostID: string;
    mode: AssetArchiveMode;
    transferToID?: string;
}): AssetArchivePlan {
    const rows = input.rows ?? [];
    const columns = input.columns ?? {};
    const byId = new Map(rows.map((row) => [String(row.itemID), row]));
    const host = byId.get(String(input.hostID));
    const hostID = String(input.hostID);
    const empty: AssetArchivePlan = {
        ok: false,
        hostID,
        hostName: host ? assetNameOf(host, columns) : hostID,
        children: [],
        changes: [],
        counts: EMPTY_COUNTS(),
    };
    if (!host) return { ...empty, error: "主机行已失效，请刷新后重试" };
    if (assetStatusOf(host, columns) === "disposed") return { ...empty, error: "主机已归档，无需重复操作" };
    if (!["detach", "transfer", "together"].includes(input.mode)) {
        return { ...empty, error: "未知的归档分流方式" };
    }

    const children = rows
        .filter((row) => String(row.itemID) !== hostID && assetParentIDOf(row, columns) === hostID)
        .filter((row) => assetStatusOf(row, columns) !== "disposed")
        .map<AssetArchiveChild>((row) => ({
            id: String(row.itemID),
            name: assetNameOf(row, columns),
            tier: assetTierOf(row, columns),
            role: assetRoleOf(row, columns),
            status: assetStatusOf(row, columns),
            amount: assetAmountOf(row, columns),
        }));

    let transferToID: string | undefined;
    if (input.mode === "transfer") {
        transferToID = input.transferToID ? String(input.transferToID) : undefined;
        const target = transferToID ? children.find((child) => child.id === transferToID) : undefined;
        if (!target) return { ...empty, children, error: "请选择本机名下的独立配套作为转挂目标" };
        if (target.tier !== "companion") return { ...empty, children, error: "只有独立配套可以作为转挂目标" };
    }

    const changes: AssetFieldChange[] = [{
        itemID: hostID,
        field: "status",
        before: assetStatusOf(host, columns),
        after: "disposed",
    }];
    const counts = EMPTY_COUNTS();
    for (const child of children) {
        if (child.tier === "companion") {
            changes.push({ itemID: child.id, field: "parent_asset", before: hostID, after: undefined });
            counts.detached++;
            continue;
        }
        if (input.mode === "together") {
            changes.push({ itemID: child.id, field: "status", before: child.status, after: "disposed" });
            counts.archivedTogether++;
        } else if (input.mode === "transfer") {
            changes.push({ itemID: child.id, field: "parent_asset", before: hostID, after: transferToID });
            counts.transferred++;
        } else {
            changes.push({ itemID: child.id, field: "parent_asset", before: hostID, after: undefined });
            counts.detached++;
        }
    }

    return {
        ok: true,
        hostID,
        hostName: assetNameOf(host, columns),
        mode: input.mode,
        transferToID,
        children,
        changes,
        counts,
    };
}

export function reverseAssetChanges(changes: AssetFieldChange[]): AssetFieldChange[] {
    return [...changes].reverse().map((change) => ({
        ...change,
        before: change.after,
        after: change.before,
    }));
}

/** 写盘/内存预览共用的单元格载荷：select 采用双形态（select + mSelect），内核 3.9 只认 mSelect。 */
export function assetChangeCellValue(field: AssetChangeField, after: string | undefined): Record<string, any> {
    if (field === "parent_asset") {
        const ids = after ? [after] : [];
        return { type: "relation", relation: { blockIDs: ids, contents: null } };
    }
    const content = after ?? "";
    return {
        type: "select",
        select: { content },
        mSelect: content ? [{ content }] : [],
    };
}

/** 把变更应用到内存行，供预览/测试与写盘前的最终校验使用。 */
export function applyAssetChanges(rows: AssetRowLike[], columns: AssetHierarchyColumns, changes: AssetFieldChange[]): AvRow[] {
    const cloned: AvRow[] = rows.map((row) => ({ itemID: row.itemID, cells: { ...(row.cells ?? {}) } }));
    const byId = new Map(cloned.map((row) => [row.itemID, row]));
    for (const change of changes) {
        const row = byId.get(change.itemID);
        if (!row) continue;
        const key = change.field === "parent_asset" ? columns.parent : change.field === "status" ? columns.status : columns.tier;
        if (!key) continue;
        const cell = row.cells[key];
        row.cells[key] = { ...(cell ?? {}), ...assetChangeCellValue(change.field, change.after) };
    }
    return cloned;
}

/** 单台主机的净值（main+companion 在役）与 TCO（含配件/延保，已废弃耗材也保留历史支出）。 */
export function calculateAssetTco(graph: AssetGraph, hostID: string): { netValue: number; holdingCost: number } {
    const node = graph.nodes.get(String(hostID));
    if (!node) return { netValue: 0, holdingCost: 0 };
    let netValue = 0;
    let holdingCost = 0;
    const visited = new Set<string>();
    const stack = [node.id];
    while (stack.length > 0) {
        const id = stack.pop()!;
        if (visited.has(id)) continue;
        visited.add(id);
        const current = graph.nodes.get(id);
        if (!current) continue;
        if (isNetValueAssetTier(current.tier)) {
            if (current.status !== "disposed") {
                netValue += current.amount;
                holdingCost += current.amount;
            }
        } else {
            holdingCost += current.amount;
        }
        stack.push(...current.childIDs);
    }
    return { netValue: round2(netValue), holdingCost: round2(holdingCost) };
}

function round2(value: number): number {
    return Math.round(value * 100) / 100;
}
