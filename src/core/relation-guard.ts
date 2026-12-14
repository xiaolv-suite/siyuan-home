/**
 * GJ2：非成员 relation 写入前存活校验与影响预览。
 *
 * H1b 只保护 member relation。换证链（certs.renewed_to）等自关联列同样需要在
 * 写入前确认目标行仍存活、没有跨库、不会成环；变更主项前先把受影响记录列给用户。
 * 本模块只读，不写任何数据；调用方拿到 ok=false 必须 0 写入。
 */
import { renderLedgerAll } from "./siyuan";

export interface RelationLedgerRow {
    itemID: string;
    cells: Record<string, any>;
}

export interface RelationLedgerRead {
    columns: Array<{ id: string; name?: string; type?: string }>;
    rows: RelationLedgerRow[];
    complete: boolean;
}

export interface RelationTargetCheck {
    ok: boolean;
    ids: string[];
    validIds: string[];
    missing: string[];
    crossLibrary: string[];
    cycle: string[];
    error?: string;
}

export interface RelationImpactRow {
    id: string;
    title: string;
    direction: "forward" | "backward" | "reference";
}

export interface RelationImpactPreview {
    ok: boolean;
    cycle: boolean;
    forward: RelationImpactRow[];
    backward: RelationImpactRow[];
    affected: RelationImpactRow[];
    error?: string;
}

export interface RelationTargetOptions {
    plugin: any;
    /** 当前台账模块（certs / assets …） */
    moduleId: string;
    ref: { avId: string; avBlockId?: string; columns?: Record<string, string> };
    /** 表单字段 key（用于取列映射） */
    columnKey: string;
    /** 显式列 ID；缺省从 ref.columns[columnKey] 读取 */
    keyID?: string;
    ids: string[];
    /** 编辑既有行时传行 ID，用于判环；新行不传 */
    sourceRowID?: string | null;
    /** 已确认可写入的目标 ID（例如迁移中允许的旧成员 ID），默认空 */
    allowMissing?: Iterable<string>;
}

const MAX_CHAIN = 512;

function cellText(cell: any): string {
    if (!cell || typeof cell !== "object") return "";
    if (typeof cell.block?.content === "string") return cell.block.content.trim();
    if (typeof cell.text?.content === "string") return cell.text.content.trim();
    if (typeof cell.select?.content === "string") return cell.select.content.trim();
    if (Array.isArray(cell.mSelect)) return cell.mSelect.map((item: any) => String(item?.content ?? "")).filter(Boolean).join(", ");
    return "";
}

export function relationIDs(cell: any): string[] {
    const ids = cell?.relation?.blockIDs;
    return Array.isArray(ids) ? ids.map(String).map((id) => id.trim()).filter(Boolean) : [];
}

/** 解析表单里的 relation 原始值：数组或逗号分隔字符串。 */
export function parseRelationFormIDs(value: unknown): string[] {
    const list = Array.isArray(value)
        ? value.map(String)
        : typeof value === "string" && value.includes(",")
            ? value.split(",")
            : typeof value === "string" && value.trim()
                ? [value.trim()]
                : [];
    return [...new Set(list.map((id) => id.trim()).filter(Boolean))];
}

export function rowTitle(row: RelationLedgerRow, columns: Array<{ id: string; type?: string }>): string {
    const primary = columns.find((column) => column.type === "block") ?? columns[0];
    const text = primary ? cellText(row.cells?.[primary.id]) : "";
    return text || row.itemID;
}

async function readLedger(avId: string, avBlockId?: string): Promise<RelationLedgerRead> {
    const read = await renderLedgerAll(avId, 200, avBlockId ? { blockID: avBlockId } : undefined);
    return {
        columns: (read.columns ?? []).map((column: any) => ({ id: String(column.id ?? ""), name: column.name, type: column.type })),
        rows: (read.rows ?? []).map((row: any) => ({ itemID: String(row.itemID ?? ""), cells: row.cells ?? {} })),
        complete: Boolean(read.complete),
    };
}

function dbRefs(plugin: any): Record<string, any> {
    return plugin?.settings?.dbRefs && typeof plugin.settings.dbRefs === "object" ? plugin.settings.dbRefs : {};
}

/** 仅在目标 ID 缺失时调用：确认它是否被写进了另一张台账（跨库引用）。 */
async function findInOtherLedgers(
    plugin: any,
    missing: string[],
    excludeAvIds: Set<string>,
): Promise<Map<string, string>> {
    const found = new Map<string, string>();
    if (missing.length === 0) return found;
    const wanted = new Set(missing);
    for (const [moduleId, ref] of Object.entries(dbRefs(plugin))) {
        if (!ref?.avId || ref?.provisional || excludeAvIds.has(String(ref.avId))) continue;
        let read: RelationLedgerRead;
        try {
            read = await readLedger(String(ref.avId), ref.avBlockId);
        } catch {
            continue;
        }
        if (!read.complete) continue;
        for (const row of read.rows) {
            if (!wanted.has(row.itemID) || found.has(row.itemID)) continue;
            found.set(row.itemID, moduleId);
            if (found.size === wanted.size) return found;
        }
    }
    return found;
}

/** 从 start 沿自关联边找 goal；返回路径（含 start，不含 goal 前的重复），无路径返回空数组。 */
function findPath(edges: Map<string, string[]>, start: string, goal: string): string[] {
    const stack: Array<{ id: string; path: string[] }> = [{ id: start, path: [start] }];
    const seen = new Set<string>();
    while (stack.length > 0) {
        const current = stack.pop()!;
        if (current.id === goal) return current.path;
        if (seen.has(current.id)) continue;
        seen.add(current.id);
        if (current.path.length > MAX_CHAIN) continue;
        for (const next of edges.get(current.id) ?? []) {
            stack.push({ id: next, path: [...current.path, next] });
        }
    }
    return [];
}

function buildEdges(
    rows: RelationLedgerRow[],
    keyID: string,
    sourceRowID?: string | null,
    nextIDs?: string[],
): Map<string, string[]> {
    const edges = new Map<string, string[]>();
    for (const row of rows) {
        const ids = sourceRowID && row.itemID === sourceRowID && nextIDs
            ? nextIDs
            : relationIDs(row.cells?.[keyID]);
        edges.set(row.itemID, ids);
    }
    if (sourceRowID && nextIDs && !edges.has(sourceRowID)) edges.set(sourceRowID, nextIDs);
    return edges;
}

export async function validateSelfRelationTargets(options: RelationTargetOptions): Promise<RelationTargetCheck> {
    const ids = [...new Set((options.ids ?? []).map(String).map((id) => id.trim()).filter(Boolean))];
    const base: RelationTargetCheck = { ok: true, ids, validIds: ids, missing: [], crossLibrary: [], cycle: [] };
    if (ids.length === 0) return base;
    if (!options.ref?.avId) {
        return { ...base, ok: false, validIds: [], error: "台账尚未初始化，已阻止写入关联（请先完成建库）" };
    }
    const keyID = options.keyID ?? options.ref.columns?.[options.columnKey];

    let read: RelationLedgerRead;
    try {
        read = await readLedger(options.ref.avId, options.ref.avBlockId);
    } catch (error) {
        return {
            ...base,
            ok: false,
            validIds: [],
            error: `台账读取失败，已阻止写入关联：${error instanceof Error ? error.message : String(error)}`,
        };
    }
    if (!read.complete) {
        return { ...base, ok: false, validIds: [], error: "台账未完整读取，已阻止写入关联（避免漏检失效目标）" };
    }

    const live = new Set(read.rows.map((row) => row.itemID));
    const allow = new Set(options.allowMissing ?? []);
    const missing = ids.filter((id) => !live.has(id) && !allow.has(id));
    const crossMap = missing.length > 0
        ? await findInOtherLedgers(options.plugin, missing, new Set([String(options.ref.avId)]))
        : new Map<string, string>();
    const crossLibrary = missing.filter((id) => crossMap.has(id));
    const invalid = missing.filter((id) => !crossMap.has(id));

    let cycle: string[] = [];
    if (options.sourceRowID && keyID) {
        const edges = buildEdges(read.rows, keyID, options.sourceRowID, ids);
        // 只拦截本次写入形成的环；台账别处已存在的历史环不应阻止编辑无关行。
        for (const target of ids) {
            if (target === options.sourceRowID) {
                cycle = [options.sourceRowID, target];
                break;
            }
            const path = findPath(edges, target, options.sourceRowID);
            if (path.length > 0) {
                cycle = [options.sourceRowID, ...path];
                break;
            }
        }
    }

    if (cycle.length > 0) {
        return {
            ...base,
            ok: false,
            validIds: ids,
            missing: invalid,
            crossLibrary,
            cycle,
            error: `关联会形成循环（${cycle.join(" → ")}）；已阻止写入，请调整换证链后再保存`,
        };
    }
    if (crossLibrary.length > 0) {
        const detail = crossLibrary.map((id) => `${id}（${crossMap.get(id)} 台账）`).join("、");
        return {
            ...base,
            ok: false,
            validIds: ids,
            missing: invalid,
            crossLibrary,
            error: `关联目标不在当前台账（跨库引用）：${detail}；已阻止写入，请重新选择本台账目标`,
        };
    }
    if (invalid.length > 0) {
        return {
            ...base,
            ok: false,
            validIds: ids,
            missing: invalid,
            crossLibrary,
            error: `关联目标已失效或已被归档：${invalid.join("、")}；已阻止写入，请重新选择目标后再保存`,
        };
    }
    return base;
}

/**
 * 变更换证链（或任意自关联）前的只读影响预览：
 * - forward：目标行已有的后续链；
 * - backward：仍指向当前行的旧证/上游记录；
 * - reference：其它 relation 列引用当前行或目标的记录（子配件等）。
 */
export function previewRelationImpact(input: {
    rows: RelationLedgerRow[];
    keyID: string;
    sourceRowID?: string;
    targetIDs: string[];
    titleKeyID?: string;
    columns?: Array<{ id: string; type?: string }>;
}): RelationImpactPreview {
    const columns = input.columns ?? (input.titleKeyID ? [{ id: input.titleKeyID, type: "block" }] : []);
    const titleOf = (row: RelationLedgerRow) => rowTitle(row, columns);
    const byId = new Map(input.rows.map((row) => [row.itemID, row]));
    const targets = [...new Set((input.targetIDs ?? []).map(String).filter(Boolean))];
    const source = input.sourceRowID ? byId.get(input.sourceRowID) : undefined;
    const forward: RelationImpactRow[] = [];
    const backward: RelationImpactRow[] = [];
    const references: RelationImpactRow[] = [];
    const seenForward = new Set<string>();
    let cycle = false;

    for (const targetID of targets) {
        if (input.sourceRowID && targetID === input.sourceRowID) cycle = true;
        const queue = [targetID];
        let guard = 0;
        while (queue.length > 0 && guard++ < MAX_CHAIN) {
            const cursor = queue.shift()!;
            if (cursor === input.sourceRowID) {
                cycle = true;
                break;
            }
            if (seenForward.has(cursor)) continue;
            seenForward.add(cursor);
            const row = byId.get(cursor);
            if (!row) continue;
            forward.push({ id: row.itemID, title: titleOf(row), direction: "forward" });
            for (const next of relationIDs(row.cells?.[input.keyID])) {
                if (next !== cursor) queue.push(next);
            }
        }
    }

    const targetSet = new Set(targets);
    const sourceIDs = new Set([...(source ? [source.itemID] : []), ...targets]);
    for (const row of input.rows) {
        if (row.itemID === input.sourceRowID) continue;
        const direct = relationIDs(row.cells?.[input.keyID]);
        if ((input.sourceRowID && direct.includes(input.sourceRowID)) || direct.some((id) => targetSet.has(id))) {
            backward.push({ id: row.itemID, title: titleOf(row), direction: "backward" });
        }
        for (const [key, cell] of Object.entries(row.cells ?? {})) {
            if (key === input.keyID) continue;
            const ids = relationIDs(cell);
            if (ids.some((id) => sourceIDs.has(id))) {
                references.push({ id: row.itemID, title: titleOf(row), direction: "reference" });
                break;
            }
        }
    }

    const affected = new Map<string, RelationImpactRow>();
    for (const entry of [...forward, ...backward, ...references]) {
        // 直接目标由用户刚选择；这里只列“还会被牵动”的记录，避免每次关联都弹确认。
        if (entry.id === input.sourceRowID || targetSet.has(entry.id)) continue;
        if (!affected.has(entry.id)) affected.set(entry.id, entry);
    }
    if (cycle) {
        return {
            ok: false,
            cycle: true,
            forward,
            backward,
            affected: [...affected.values()],
            error: "该换证链会形成循环（旧证 → 新证 → 旧证），已阻止写入",
        };
    }
    const missing = targets.filter((id) => !byId.has(id));
    if (missing.length > 0) {
        return {
            ok: false,
            cycle: false,
            forward,
            backward,
            affected: [...affected.values()],
            error: `关联目标已失效或已被归档：${missing.join("、")}；已阻止写入`,
        };
    }
    return { ok: true, cycle: false, forward, backward, affected: [...affected.values()] };
}
