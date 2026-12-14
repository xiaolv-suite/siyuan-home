/**
 * 疫苗记录只读去重与可选迁移（GJ5）。
 *
 * 背景：同一次接种可能分别记在健康台账（health，category=vaccine）和育儿台账
 * （parenting，category=vaccine_p）里。健康台账没有剂次列，育儿台账有；两边都读时
 * 直接相加会把一次接种算两次，旧版排期匹配还会用「同疫苗任意剂次」兜底，把重复的
 * 第 1 剂顶替成第 2 剂。
 *
 * 本模块只做两件事，且默认零写入：
 * 1. `mergeVaccineRecords`：按「成员 + 疫苗名 + 日期 + 剂次」只读去重。完全相同的
 *    记录只计一次并保留两边来源；缺剂次/缺日期/同剂次不同日期/批次冲突分开标记，
 *    交给界面核对，不猜测、不合并不同剂次。
 * 2. `buildVaccineMigrationPlan` / `applyVaccineMigration` / `rollbackVaccineMigration`：
 *    用户显式选择后才把健康台账里的疫苗记录复制到育儿台账。取消（未确认）不调用
 *    任何写入依赖；每次迁移留 journal，回滚只删除带本次 journal 标记的行，健康台账
 *    原件始终不改不删。
 */
import { relationCellBlockIDs, selectCellContent } from "./avcell";
import { normalizeVaccineName, type GivenDoseRecord } from "./immunization";

export type VaccineSource = "parenting" | "health";

/** 迁移 journal 在 plugin.saveData 里的键名。 */
export const VACCINE_MIGRATION_JOURNAL_NAME = "gj5-vaccine-migration-journal";

export type VaccineIssue =
    | "missing-member"
    | "missing-dose"
    | "missing-date"
    | "duplicate"
    | "dose-date-conflict"
    | "field-conflict"
    | "ambiguous-dose";

export interface VaccineSourceRecord {
    source: VaccineSource;
    rowId: string;
    memberId?: string;
    vaccineName?: string;
    doseNo?: number;
    date?: string;
    batch?: string;
    site?: string;
    note?: string;
}

export interface VaccineGroupSource {
    source: VaccineSource;
    rowId: string;
    date?: string;
    batch?: string;
    site?: string;
}

export interface VaccineShotGroup {
    /** 去重键：成员 + 归一化疫苗名 + 剂次（无剂次时为成员 + 疫苗 + 日期）。 */
    key: string;
    memberId?: string;
    vaccineName: string;
    doseNo?: number;
    date?: string;
    batch?: string;
    site?: string;
    note?: string;
    sources: VaccineGroupSource[];
    issues: VaccineIssue[];
    /** 只有「成员 + 剂次」都确定的记录才计入排期，避免缺剂次被猜成其它剂次。 */
    counted: boolean;
    /** 展示/迁移时优先取育儿记录（字段更全），其次健康记录。 */
    primarySource: VaccineSource;
}

export interface VaccineMergeReport {
    groups: VaccineShotGroup[];
    /** 可直接喂给 calculateVaccineSchedule 的去重后记录。 */
    countedShots: GivenDoseRecord[];
    /** 需要用户核对的组（缺字段、冲突、歧义；纯重复不算）。 */
    reviewGroups: VaccineShotGroup[];
    /** 未关联成员、无法归属到任何孩子的健康记录数。 */
    unattributed: number;
    stats: {
        parentingRows: number;
        healthRows: number;
        groups: number;
        counted: number;
        duplicates: number;
        conflicts: number;
        review: number;
    };
}

interface WorkingGroup {
    key: string;
    memberId?: string;
    vaccineKey: string;
    vaccineName: string;
    doseNo?: number;
    dates: Set<string>;
    batches: Set<string>;
    sites: Set<string>;
    note?: string;
    sources: VaccineGroupSource[];
    issues: Set<VaccineIssue>;
}

function readCellText(cell: any): string | undefined {
    if (!cell) return undefined;
    if (typeof cell === "string") return cell.trim() || undefined;
    const value = cell.text?.content ?? cell.block?.content ?? cell.url?.content ?? cell.mSelect?.[0]?.content ?? cell.select?.content;
    if (typeof value !== "string") return undefined;
    const trimmed = value.trim();
    return trimmed && trimmed !== "—" ? trimmed : undefined;
}

function readCellNumber(cell: any): number | undefined {
    if (!cell) return undefined;
    const raw = cell.number?.content;
    const n = typeof raw === "number" ? raw : Number(String(raw ?? "").trim());
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : undefined;
}

/** 日期单元格（毫秒）或 yyyy-MM-dd 文本 → 本地 yyyy-MM-dd；非法返回空。 */
export function normalizeVaccineDate(raw: unknown): string | undefined {
    if (typeof raw === "number" && Number.isFinite(raw)) {
        const d = new Date(raw);
        if (Number.isNaN(d.getTime())) return undefined;
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        return `${y}-${m}-${day}`;
    }
    if (typeof raw !== "string") return undefined;
    const m = raw.trim().match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/);
    if (!m) return undefined;
    const y = Number(m[1]), mo = Number(m[2]), d = Number(m[3]);
    const probe = new Date(y, mo - 1, d);
    if (probe.getFullYear() !== y || probe.getMonth() !== mo - 1 || probe.getDate() !== d) return undefined;
    return `${y}-${String(mo).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function readCellDate(cell: any): string | undefined {
    if (!cell) return undefined;
    if (cell.date && typeof cell.date.content === "number") return normalizeVaccineDate(cell.date.content);
    return normalizeVaccineDate(readCellText(cell));
}

/**
 * 从 AV 行收集疫苗来源记录。
 * - parenting：以 vaccine_name 为准（旧表缺列时回退 name），growth/feeding 行不会被当成接种。
 * - health：只收 category=vaccine 的行，name 即疫苗名，hospital 记为接种点。
 */
export function collectVaccineRecords(
    rows: readonly any[],
    columns: Record<string, string | undefined>,
    source: VaccineSource,
): VaccineSourceRecord[] {
    const out: VaccineSourceRecord[] = [];
    if (!columns) return out;
    for (const row of rows) {
        const rowId = String(row?.itemID ?? "").trim();
        if (!rowId) continue;
        const cells = row?.cells ?? {};
        if (source === "health") {
            const category = selectCellContent(cells[columns.category]);
            if (category !== "vaccine") continue;
        }
        const nameCell = columns.vaccine_name ? cells[columns.vaccine_name] : cells[columns.name];
        const vaccineName = readCellText(nameCell) ?? (source === "health" ? readCellText(cells[columns.name]) : undefined);
        if (!vaccineName) continue;
        const memberId = columns.member ? relationCellBlockIDs(cells[columns.member])[0] : undefined;
        out.push({
            source,
            rowId,
            memberId,
            vaccineName,
            doseNo: columns.dose_no ? readCellNumber(cells[columns.dose_no]) : undefined,
            date: columns.date ? readCellDate(cells[columns.date]) : undefined,
            batch: columns.vaccine_batch ? readCellText(cells[columns.vaccine_batch]) : undefined,
            site: source === "parenting"
                ? (columns.vaccine_site ? readCellText(cells[columns.vaccine_site]) : undefined)
                : (columns.hospital ? readCellText(cells[columns.hospital]) : undefined),
            note: columns.note ? readCellText(cells[columns.note]) : undefined,
        });
    }
    return out;
}

/**
 * 已知限制（P3）：有剂次时键不含日期，同一剂次跨年会被合并并标
 * `dose-date-conflict`（只计一次）；不同剂次仍分开。
 */
function groupKey(memberId: string | undefined, vaccineKey: string, doseNo: number | undefined): string {
    return `${memberId ?? ""}\u0001${vaccineKey}\u0001${doseNo ?? ""}`;
}

function preferSource(source: VaccineSource): number {
    return source === "parenting" ? 0 : 1;
}

function primaryValue(group: WorkingGroup, field: "date" | "batch" | "site"): string | undefined {
    const ordered = [...group.sources].sort((a, b) => preferSource(a.source) - preferSource(b.source));
    for (const s of ordered) {
        const value = s[field];
        if (value) return value;
    }
    return undefined;
}

/**
 * 只读去重。相同成员、疫苗、日期、剂次的重复项只计一次（保留两边来源）；
 * 不同剂次分开；缺字段或冲突进入 reviewGroups，不自动覆盖。
 */
export function mergeVaccineRecords(records: readonly VaccineSourceRecord[]): VaccineMergeReport {
    const cleaned = records
        .filter((r) => r && r.rowId && normalizeVaccineName(r.vaccineName ?? ""))
        .map((r) => ({
            ...r,
            vaccineName: String(r.vaccineName).trim(),
            vaccineKey: normalizeVaccineName(r.vaccineName ?? ""),
            date: normalizeVaccineDate(r.date),
            doseNo: typeof r.doseNo === "number" && Number.isFinite(r.doseNo) && r.doseNo > 0 ? Math.floor(r.doseNo) : undefined,
        }));

    const parentingRows = cleaned.filter((r) => r.source === "parenting").length;
    const healthRows = cleaned.filter((r) => r.source === "health").length;
    const groups = new Map<string, WorkingGroup>();
    const doseLess: typeof cleaned = [];

    for (const r of cleaned) {
        if (r.doseNo === undefined) { doseLess.push(r); continue; }
        const key = groupKey(r.memberId, r.vaccineKey, r.doseNo);
        let g = groups.get(key);
        if (!g) {
            g = {
                key,
                memberId: r.memberId,
                vaccineKey: r.vaccineKey,
                vaccineName: r.vaccineName,
                doseNo: r.doseNo,
                dates: new Set(),
                batches: new Set(),
                sites: new Set(),
                note: r.note,
                sources: [],
                issues: new Set(),
            };
            groups.set(key, g);
        }
        if (!g.note && r.note) g.note = r.note;
        if (r.date) g.dates.add(r.date);
        if (r.batch) g.batches.add(r.batch);
        if (r.site) g.sites.add(r.site);
        g.sources.push({ source: r.source, rowId: r.rowId, date: r.date, batch: r.batch, site: r.site });
    }

    // 同剂次已出现多条：重复计数 / 同剂次不同日期 / 批次接种点冲突。
    for (const g of groups.values()) {
        if (!g.memberId) g.issues.add("missing-member");
        if (g.sources.length > 1) g.issues.add("duplicate");
        if (g.dates.size > 1) g.issues.add("dose-date-conflict");
        if (!g.dates.size) g.issues.add("missing-date");
        if (g.batches.size > 1 || g.sites.size > 1) g.issues.add("field-conflict");
    }

    // 缺剂次的记录：只有「成员 + 疫苗 + 日期」恰好命中唯一一个已确定剂次组时，
    // 才视为同一次接种并入（仍标 missing-dose 供核对）；命中多个 → 歧义，不计数。
    const reviewOnly: WorkingGroup[] = [];
    for (const r of doseLess) {
        const candidates = [...groups.values()].filter((g) =>
            g.memberId === r.memberId && g.vaccineKey === r.vaccineKey && (r.date ? g.dates.has(r.date) : false),
        );
        if (candidates.length === 1 && r.memberId) {
            const g = candidates[0];
            g.sources.push({ source: r.source, rowId: r.rowId, date: r.date, batch: r.batch, site: r.site });
            // 已并入唯一一剂：剂次/日期由该组确定，不再标缺字段，也不进入待核对。
            if (r.batch) g.batches.add(r.batch);
            if (r.site) g.sites.add(r.site);
            if (!g.note && r.note) g.note = r.note;
            if (g.batches.size > 1 || g.sites.size > 1) g.issues.add("field-conflict");
            if (g.sources.length > 1) g.issues.add("duplicate");
            continue;
        }
        const key = `review\u0001${r.memberId ?? ""}\u0001${r.vaccineKey}\u0001${r.date ?? ""}\u0001${r.rowId}`;
        const g: WorkingGroup = {
            key,
            memberId: r.memberId,
            vaccineKey: r.vaccineKey,
            vaccineName: r.vaccineName,
            doseNo: undefined,
            dates: new Set(r.date ? [r.date] : []),
            batches: new Set(r.batch ? [r.batch] : []),
            sites: new Set(r.site ? [r.site] : []),
            note: r.note,
            sources: [{ source: r.source, rowId: r.rowId, date: r.date, batch: r.batch, site: r.site }],
            issues: new Set(["missing-dose"]),
        };
        if (!r.memberId) g.issues.add("missing-member");
        if (!r.date) g.issues.add("missing-date");
        if (candidates.length > 1) g.issues.add("ambiguous-dose");
        reviewOnly.push(g);
    }

    const toPublic = (g: WorkingGroup): VaccineShotGroup => {
        const issues = [...g.issues];
        const counted = Boolean(g.memberId) && g.doseNo !== undefined;
        return {
            key: g.key,
            memberId: g.memberId,
            vaccineName: g.vaccineName,
            doseNo: g.doseNo,
            date: primaryValue(g, "date"),
            batch: primaryValue(g, "batch"),
            site: primaryValue(g, "site"),
            note: g.note,
            sources: g.sources,
            issues,
            counted,
            primarySource: g.sources.some((s) => s.source === "parenting") ? "parenting" : "health",
        };
    };

    const allGroups = [...[...groups.values()].map(toPublic), ...reviewOnly.map(toPublic)];
    const countedShots: GivenDoseRecord[] = allGroups
        .filter((g) => g.counted)
        .map((g) => ({
            id: g.key,
            vaccineName: g.vaccineName,
            doseNo: g.doseNo,
            date: g.date,
            batch: g.batch,
            site: g.site,
        }));
    const reviewGroups = allGroups.filter((g) => g.issues.some((i) => i !== "duplicate"));
    const duplicates = allGroups.filter((g) => g.issues.includes("duplicate")).length;
    const conflicts = allGroups.filter((g) => g.issues.some((i) => i === "dose-date-conflict" || i === "field-conflict" || i === "ambiguous-dose")).length;

    return {
        groups: allGroups,
        countedShots,
        reviewGroups,
        unattributed: cleaned.filter((r) => !r.memberId).length,
        stats: {
            parentingRows,
            healthRows,
            groups: allGroups.length,
            counted: countedShots.length,
            duplicates,
            conflicts,
            review: reviewGroups.length,
        },
    };
}

// ── 可选迁移（默认不写）────────────────────────────────────────────

export interface VaccineMigrationItem {
    key: string;
    sourceRowId: string;
    memberId: string;
    vaccineName: string;
    doseNo?: number;
    date?: string;
    batch?: string;
    site?: string;
    note?: string;
    issues: VaccineIssue[];
    /** 字段齐全、无冲突，可在预览里默认勾选。 */
    ready: boolean;
    selected: boolean;
}

export interface VaccineMigrationPlan {
    items: VaccineMigrationItem[];
    readyCount: number;
    reviewCount: number;
    /** 已在育儿台账出现过、无需迁移的健康记录组数。 */
    skippedExisting: number;
    /** 缺少成员、无法归属的健康记录组数。 */
    skippedUnattributed: number;
}

/**
 * 从去重报告生成迁移计划（纯函数，不写盘）。
 * 只选健康台账里有、育儿台账里没有的组；同组多条健康记录只迁移一条。
 */
export function buildVaccineMigrationPlan(report: VaccineMergeReport): VaccineMigrationPlan {
    const items: VaccineMigrationItem[] = [];
    let skippedExisting = 0;
    let skippedUnattributed = 0;
    for (const group of report.groups) {
        const healthSources = group.sources.filter((s) => s.source === "health");
        if (healthSources.length === 0) continue;
        if (group.sources.some((s) => s.source === "parenting")) { skippedExisting++; continue; }
        if (!group.memberId) { skippedUnattributed++; continue; }
        const source = healthSources[0];
        const issues = group.issues.filter((i) => i !== "duplicate");
        const ready = group.counted && !issues.some((i) => i === "dose-date-conflict" || i === "field-conflict" || i === "ambiguous-dose");
        items.push({
            key: `${group.key}\u0001${source.rowId}`,
            sourceRowId: source.rowId,
            memberId: group.memberId,
            vaccineName: group.vaccineName,
            doseNo: group.doseNo,
            date: group.date,
            batch: group.batch,
            site: group.site,
            note: group.note,
            issues,
            ready,
            selected: ready,
        });
    }
    items.sort((a, b) => `${a.date ?? ""}${a.vaccineName}${a.doseNo ?? 0}`.localeCompare(`${b.date ?? ""}${b.vaccineName}${b.doseNo ?? 0}`));
    return {
        items,
        readyCount: items.filter((i) => i.ready).length,
        reviewCount: items.filter((i) => !i.ready).length,
        skippedExisting,
        skippedUnattributed,
    };
}

/**
 * 迁移 row 的字段快照：拆离行（detached row）不支持块属性，
 * 回滚时用「行 ID + 迁移时字段快照」自证，用户改过的行不删。
 */
export interface VaccineMigrationSnapshot {
    vaccineName: string;
    doseNo?: number;
    date?: string;
    memberId?: string;
    batch?: string;
    site?: string;
    /** 迁移写入的备注也要自证：用户改过备注时回滚必须保留该行。 */
    note?: string;
}

export interface VaccineMigrationJournalCreated {
    rowId: string;
    sourceRowId: string;
    key: string;
    snapshot: VaccineMigrationSnapshot;
}

export interface VaccineMigrationJournal {
    id: string;
    avId?: string;
    startedAt: number;
    completedAt?: number;
    status: "in_progress" | "completed" | "partial" | "failed" | "empty";
    created: VaccineMigrationJournalCreated[];
    failed: string[];
}

export interface VaccineMigrationDeps {
    /** 在育儿台账新建一行，返回行 ID；由调用方经 writeLedgerRow 实现。 */
    writeRow: (item: VaccineMigrationItem) => Promise<string>;
    /** 写行失败时清理刚建的行（可选）。 */
    removeRow?: (rowId: string) => Promise<void>;
    /** 持久化 journal（plugin.saveData）；取消路径不会调用。 */
    saveJournal?: (journal: VaccineMigrationJournal | null) => Promise<void>;
    now?: () => number;
    journalId?: string;
}

export interface ApplyVaccineMigrationOptions {
    /** 必须显式为 true 才写；缺省 / false = 用户取消，零写入。 */
    confirmed: boolean;
    guest?: boolean;
    /** 目标台账 avId，写入 journal 供下次启动回滚。 */
    avId?: string;
    /** 预览里实际勾选的 item.key；缺省用 item.selected。 */
    selectedKeys?: readonly string[];
    deps: VaccineMigrationDeps;
}

export interface ApplyVaccineMigrationResult {
    status: "cancelled" | "blocked" | "empty" | "completed" | "partial" | "failed";
    written: number;
    journal: VaccineMigrationJournal | null;
}

/** 迁移写行失败（部分字段/清理失败）时携带 rowId，apply 可重试清理或记入 journal。 */
export class VaccineMigrationWriteError extends Error {
    readonly rowId?: string;
    readonly failed: string[];
    readonly cleanupFailed: boolean;
    constructor(message: string, options: { rowId?: string; failed?: string[]; cleanupFailed?: boolean } = {}) {
        super(message);
        this.name = "VaccineMigrationWriteError";
        this.rowId = options.rowId;
        this.failed = options.failed ?? [];
        this.cleanupFailed = options.cleanupFailed === true;
    }
}

export async function applyVaccineMigration(
    plan: VaccineMigrationPlan,
    options: ApplyVaccineMigrationOptions,
): Promise<ApplyVaccineMigrationResult> {
    if (!options.confirmed) return { status: "cancelled", written: 0, journal: null };
    if (options.guest) return { status: "blocked", written: 0, journal: null };
    const selected = new Set(options.selectedKeys ?? plan.items.filter((i) => i.selected).map((i) => i.key));
    const items = plan.items.filter((i) => selected.has(i.key));
    if (items.length === 0) return { status: "empty", written: 0, journal: null };

    const now = options.deps.now ?? (() => Date.now());
    const journal: VaccineMigrationJournal = {
        id: options.deps.journalId ?? `vaccine-${now()}-${Math.random().toString(36).slice(2, 8)}`,
        avId: options.avId,
        startedAt: now(),
        status: "in_progress",
        created: [],
        failed: [],
    };
    const save = options.deps.saveJournal ?? (async () => undefined);
    await save(journal);

    const snapshotOf = (item: VaccineMigrationItem): VaccineMigrationSnapshot => ({
        vaccineName: item.vaccineName,
        doseNo: item.doseNo,
        date: item.date,
        memberId: item.memberId,
        batch: item.batch,
        site: item.site,
        note: item.note,
    });

    for (const item of items) {
        let rowId: string | undefined;
        try {
            rowId = await options.deps.writeRow(item);
            if (!rowId) throw new VaccineMigrationWriteError("vaccine migration: empty row id", { failed: [] });
            journal.created.push({
                rowId,
                sourceRowId: item.sourceRowId,
                key: item.key,
                snapshot: snapshotOf(item),
            });
            await save(journal);
        } catch (err) {
            journal.failed.push(item.key);
            // writeRow 抛错时可能已建行（部分单元格/清理失败），错误上会带 rowId。
            const failedRowId = (err as Partial<VaccineMigrationWriteError>)?.rowId ?? rowId;
            if (!failedRowId) continue;
            const wasPushed = journal.created.some((entry) => entry.rowId === failedRowId);
            let cleaned = false;
            try { await options.deps.removeRow?.(failedRowId); cleaned = true; } catch { cleaned = false; }
            if (cleaned) {
                if (wasPushed) journal.created = journal.created.filter((entry) => entry.rowId !== failedRowId);
                await save(journal).catch(() => undefined);
            } else if (!wasPushed) {
                // 清理失败：行还在，必须进 journal 才能回滚/核对，不能谎报“未写入”。
                journal.created.push({
                    rowId: failedRowId,
                    sourceRowId: item.sourceRowId,
                    key: item.key,
                    snapshot: snapshotOf(item),
                });
                await save(journal).catch(() => undefined);
            }
        }
    }
    journal.completedAt = now();
    journal.status = journal.failed.length === 0 ? "completed" : (journal.created.length > 0 ? "partial" : "failed");
    await save(journal.status === "failed" ? null : journal);
    return {
        status: journal.status === "completed" ? "completed" : (journal.status === "partial" ? "partial" : "failed"),
        written: journal.created.length,
        journal: journal.status === "failed" ? null : journal,
    };
}

export interface RollbackVaccineMigrationDeps {
    /** 读取当前行快照；行已删除返回 null。 */
    readRow: (rowId: string) => Promise<VaccineMigrationSnapshot | null>;
    removeRows: (rowIds: string[]) => Promise<void>;
    saveJournal?: (journal: VaccineMigrationJournal | null) => Promise<void>;
}

export interface RollbackVaccineMigrationResult {
    status: "cancelled" | "incomplete" | "removed" | "none";
    removed: number;
    /** 行还在但字段已被用户改动，未删除。 */
    skipped: number;
    /** 行已不存在（可能用户已手动删除）。 */
    missing: number;
}

function sameOptional(a: string | undefined, b: string | undefined): boolean {
    return (a ?? "") === (b ?? "");
}

/** 迁移快照与当前行是否逐字段一致（用户改过任何迁移字段就不自动删）。 */
export function vaccineMigrationSnapshotMatches(expected: VaccineMigrationSnapshot, current: VaccineMigrationSnapshot | null): boolean {
    if (!expected || !current) return false;
    return normalizeVaccineName(expected.vaccineName) === normalizeVaccineName(current.vaccineName)
        && expected.doseNo === current.doseNo
        && sameOptional(expected.date, current.date)
        && sameOptional(expected.memberId, current.memberId)
        && sameOptional(expected.batch, current.batch)
        && sameOptional(expected.site, current.site)
        && sameOptional(expected.note, current.note);
}

/** 从育儿台账行读取迁移快照（回滚自证用，只读）。 */
export function vaccineSnapshotFromRow(row: any, columns: Record<string, string | undefined>): VaccineMigrationSnapshot | null {
    const cells = row?.cells ?? {};
    const vaccineName = readCellText(columns.vaccine_name ? cells[columns.vaccine_name] : undefined)
        ?? readCellText(columns.name ? cells[columns.name] : undefined);
    if (!vaccineName) return null;
    return {
        vaccineName,
        doseNo: columns.dose_no ? readCellNumber(cells[columns.dose_no]) : undefined,
        date: columns.date ? readCellDate(cells[columns.date]) : undefined,
        memberId: columns.member ? relationCellBlockIDs(cells[columns.member])[0] : undefined,
        batch: columns.vaccine_batch ? readCellText(cells[columns.vaccine_batch]) : undefined,
        site: columns.vaccine_site ? readCellText(cells[columns.vaccine_site]) : undefined,
        note: columns.note ? readCellText(cells[columns.note]) : undefined,
    };
}

/** 回滚只删除「行 ID 在 journal 里、且字段与迁移快照一致」的行；健康台账原件不经过这里，永不删除。 */
export async function rollbackVaccineMigration(
    journal: VaccineMigrationJournal | null,
    options: { confirmed: boolean; readComplete?: boolean; deps: RollbackVaccineMigrationDeps },
): Promise<RollbackVaccineMigrationResult> {
    if (!options.confirmed) return { status: "cancelled", removed: 0, skipped: 0, missing: 0 };
    // 读不全表时所有行都会“查无此行动”，绝不能据此清空 journal；fail-closed 保留凭证。
    if (options.readComplete === false) return { status: "incomplete", removed: 0, skipped: 0, missing: 0 };
    if (!journal || journal.created.length === 0) return { status: "none", removed: 0, skipped: 0, missing: 0 };
    const owned: string[] = [];
    let skipped = 0;
    let missing = 0;
    for (const entry of journal.created) {
        if (!entry.snapshot) { skipped++; continue; }
        let current: VaccineMigrationSnapshot | null = null;
        // P3 已知限制：单行 readRow 异常按 missing（不删）；UI 仅在 readComplete 全表
        // 读取后调用，正常不可达。若所有行都读异常，仍可能清空 journal，契约由 UI 保证。
        try { current = await options.deps.readRow(entry.rowId); } catch { current = null; }
        if (!current) { missing++; continue; }
        if (vaccineMigrationSnapshotMatches(entry.snapshot, current)) owned.push(entry.rowId);
        else skipped++;
    }
    if (owned.length > 0) await options.deps.removeRows(owned);
    await options.deps.saveJournal?.(null);
    return { status: owned.length > 0 ? "removed" : "none", removed: owned.length, skipped, missing };
}

export function isVaccineMigrationJournal(value: unknown): value is VaccineMigrationJournal {
    if (!value || typeof value !== "object") return false;
    const v = value as Partial<VaccineMigrationJournal>;
    return typeof v.id === "string" && Array.isArray(v.created) && typeof v.startedAt === "number";
}

/** 未关联成员的健康疫苗记录数（不能归属到任何孩子，需在健康台账补成员）。 */
export function countUnattributedVaccineRecords(records: readonly VaccineSourceRecord[]): number {
    return records.reduce((count, record) => count + (record.memberId ? 0 : 1), 0);
}

/**
 * 迁移写行包装：`writeLedgerRow` 先建行再逐格写，部分单元格失败时 itemID 已存在。
 * 这里在抛错前删掉刚建的行，避免 `applyVaccineMigration` 拿不到 rowId 而留下孤儿。
 * 清理失败也按失败返回（`catch` 吞掉清理异常），由调用方提示核对。
 */
export async function writeVaccineMigrationRow(
    write: () => Promise<{ itemID: string; failed: string[] }>,
    removeRow: (rowId: string) => Promise<void>,
): Promise<string> {
    const { itemID, failed } = await write();
    if (!itemID) throw new VaccineMigrationWriteError("vaccine migration: empty row id", { failed });
    if (failed.length > 0) {
        let cleanupFailed = false;
        try { await removeRow(itemID); } catch { cleanupFailed = true; }
        throw new VaccineMigrationWriteError(
            `vaccine migration partial: ${failed.join(",")}${cleanupFailed ? ` (cleanup failed: ${itemID})` : ""}`,
            { rowId: itemID, failed, cleanupFailed },
        );
    }
    return itemID;
}
