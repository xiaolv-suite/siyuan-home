import { describe, it, expect, vi } from "vitest";
import {
    applyVaccineMigration,
    buildVaccineMigrationPlan,
    collectVaccineRecords,
    countUnattributedVaccineRecords,
    isVaccineMigrationJournal,
    mergeVaccineRecords,
    normalizeVaccineDate,
    rollbackVaccineMigration,
    vaccineMigrationSnapshotMatches,
    vaccineSnapshotFromRow,
    VaccineMigrationWriteError,
    writeVaccineMigrationRow,
    type VaccineMigrationItem,
    type VaccineMigrationJournal,
    type VaccineSourceRecord,
} from "@/core/vaccine-dedupe";
import { calculateVaccineSchedule, normalizeVaccineName } from "@/core/immunization";

const PARENTING_COLUMNS = {
    name: "p_name",
    member: "p_member",
    category: "p_category",
    date: "p_date",
    vaccine_name: "p_vaccine",
    dose_no: "p_dose",
    vaccine_batch: "p_batch",
    vaccine_site: "p_site",
    note: "p_note",
};

const HEALTH_COLUMNS = {
    name: "h_name",
    member: "h_member",
    category: "h_category",
    date: "h_date",
    hospital: "h_hospital",
    note: "h_note",
};

const text = (content: string) => ({ type: "text", text: { content } });
const num = (content: number) => ({ type: "number", number: { content, isNotEmpty: true } });
const date = (ymd: string) => ({ type: "date", date: { content: new Date(`${ymd}T00:00:00`).getTime(), isNotEmpty: true } });
const select = (content: string) => ({ type: "select", select: { content }, mSelect: [{ content }] });
const rel = (id: string) => ({ type: "relation", relation: { blockIDs: [id] } });
const row = (itemID: string, cells: Record<string, unknown>) => ({ itemID, cells });

function parentingRow(
    id: string,
    opts: { member?: string; name?: string; vaccine?: string; dose?: number; date?: string; batch?: string; site?: string; note?: string; category?: string },
) {
    const cells: Record<string, unknown> = {
        [PARENTING_COLUMNS.name]: text(opts.name ?? opts.vaccine ?? ""),
        [PARENTING_COLUMNS.category]: select(opts.category ?? "vaccine_p"),
        [PARENTING_COLUMNS.vaccine_name]: text(opts.vaccine ?? ""),
        [PARENTING_COLUMNS.dose_no]: num(opts.dose ?? 1),
    };
    if (opts.member) cells[PARENTING_COLUMNS.member] = rel(opts.member);
    if (opts.date) cells[PARENTING_COLUMNS.date] = date(opts.date);
    if (opts.batch) cells[PARENTING_COLUMNS.vaccine_batch] = text(opts.batch);
    if (opts.site) cells[PARENTING_COLUMNS.vaccine_site] = text(opts.site);
    if (opts.note) cells[PARENTING_COLUMNS.note] = text(opts.note);
    return row(id, cells);
}

function healthRow(id: string, opts: { member?: string; vaccine?: string; date?: string; hospital?: string; category?: string }) {
    const cells: Record<string, unknown> = {
        [HEALTH_COLUMNS.name]: text(opts.vaccine ?? ""),
        [HEALTH_COLUMNS.category]: select(opts.category ?? "vaccine"),
    };
    if (opts.member) cells[HEALTH_COLUMNS.member] = rel(opts.member);
    if (opts.date) cells[HEALTH_COLUMNS.date] = date(opts.date);
    if (opts.hospital) cells[HEALTH_COLUMNS.hospital] = text(opts.hospital);
    return row(id, cells);
}

const rec = (partial: Partial<VaccineSourceRecord> & Pick<VaccineSourceRecord, "source" | "rowId">): VaccineSourceRecord => ({
    vaccineName: "乙肝疫苗",
    memberId: "m-child",
    doseNo: 1,
    date: "2026-06-01",
    ...partial,
});

describe("vaccine-dedupe.collectVaccineRecords（只读收集）", () => {
    it("健康只收 category=vaccine，育儿 growth 行不会被当成接种", () => {
        const health = collectVaccineRecords(
            [healthRow("h1", { member: "m-child", vaccine: "乙肝疫苗", date: "2026-06-01" }), healthRow("h2", { vaccine: "身高", category: "checkup" })],
            HEALTH_COLUMNS,
            "health",
        );
        expect(health.map((r) => r.rowId)).toEqual(["h1"]);
        expect(health[0].site).toBeUndefined();

        const parenting = collectVaccineRecords(
            [
                row("p1", {
                    [PARENTING_COLUMNS.name]: text("宝宝身高"),
                    [PARENTING_COLUMNS.category]: select("growth"),
                    [PARENTING_COLUMNS.vaccine_name]: text(""),
                    [PARENTING_COLUMNS.member]: rel("m-child"),
                }),
                parentingRow("p2", { member: "m-child", vaccine: "乙肝疫苗", dose: 1, date: "2026-06-01" }),
            ],
            PARENTING_COLUMNS,
            "parenting",
        );
        expect(parenting.map((r) => r.rowId)).toEqual(["p2"]);
    });

    it("日期支持毫秒时间戳与 yyyy-MM-dd 文本，非法日期为空", () => {
        expect(normalizeVaccineDate(new Date(2026, 5, 1).getTime())).toBe("2026-06-01");
        expect(normalizeVaccineDate("2026/6/1")).toBe("2026-06-01");
        expect(normalizeVaccineDate("2026-02-30")).toBeUndefined();
        expect(normalizeVaccineDate("")).toBeUndefined();
    });
});

describe("vaccine-dedupe.mergeVaccineRecords（只读去重）", () => {
    it("相同成员/疫苗/日期/剂次：健康+育儿各一条只计一次，两边来源都保留", () => {
        const records = [
            ...collectVaccineRecords(
                [parentingRow("p1", { member: "m-child", vaccine: "乙肝疫苗", dose: 1, date: "2026-06-01", batch: "P-B1", site: "社区医院" })],
                PARENTING_COLUMNS,
                "parenting",
            ),
            ...collectVaccineRecords(
                [healthRow("h1", { member: "m-child", vaccine: "乙肝疫苗", date: "2026-06-01", hospital: "社区医院" })],
                HEALTH_COLUMNS,
                "health",
            ),
        ];
        const report = mergeVaccineRecords(records);
        expect(report.stats.parentingRows).toBe(1);
        expect(report.stats.healthRows).toBe(1);
        expect(report.stats.counted).toBe(1);
        expect(report.stats.duplicates).toBe(1);
        expect(report.groups).toHaveLength(1);
        expect(report.groups[0].sources.map((s) => `${s.source}:${s.rowId}`).sort()).toEqual(["health:h1", "parenting:p1"]);
        expect(report.groups[0].issues).toContain("duplicate");
        expect(report.groups[0].primarySource).toBe("parenting");
        expect(report.countedShots).toEqual([
            { id: report.groups[0].key, vaccineName: "乙肝疫苗", doseNo: 1, date: "2026-06-01", batch: "P-B1", site: "社区医院" },
        ]);
        // 重复项不进入待核对清单（自动去重已确定）
        expect(report.reviewGroups).toHaveLength(0);
    });

    it("不同剂次分开：同日同疫苗第 1、2 剂仍是两次接种", () => {
        const report = mergeVaccineRecords([
            rec({ source: "parenting", rowId: "p1", doseNo: 1 }),
            rec({ source: "parenting", rowId: "p2", doseNo: 2, batch: "B2" }),
        ]);
        expect(report.stats.counted).toBe(2);
        expect(report.groups.map((g) => g.doseNo).sort()).toEqual([1, 2]);
        expect(report.groups.every((g) => g.issues.length === 0)).toBe(true);
    });

    it("缺剂次的健康记录恰好命中同日唯一一剂时并组，不重复计数", () => {
        const records = [
            ...collectVaccineRecords(
                [parentingRow("p1", { member: "m-child", vaccine: "乙肝疫苗", dose: 1, date: "2026-06-01" })],
                PARENTING_COLUMNS,
                "parenting",
            ),
            ...collectVaccineRecords(
                [healthRow("h1", { member: "m-child", vaccine: "乙肝疫苗", date: "2026-06-01" })],
                HEALTH_COLUMNS,
                "health",
            ),
        ];
        const report = mergeVaccineRecords(records);
        expect(report.stats.counted).toBe(1);
        expect(report.countedShots[0].doseNo).toBe(1);
        expect(report.groups[0].sources).toHaveLength(2);
        // 健康侧缺剂次但已并入唯一一剂：组本身字段齐全，不进入待核对
        expect(report.reviewGroups).toHaveLength(0);
    });

    it("缺剂次的健康记录同日命中多剂时标记歧义，不猜、不计数", () => {
        const records = [
            ...collectVaccineRecords(
                [
                    parentingRow("p1", { member: "m-child", vaccine: "乙肝疫苗", dose: 1, date: "2026-06-01" }),
                    parentingRow("p2", { member: "m-child", vaccine: "乙肝疫苗", dose: 2, date: "2026-06-01" }),
                ],
                PARENTING_COLUMNS,
                "parenting",
            ),
            ...collectVaccineRecords(
                [healthRow("h1", { member: "m-child", vaccine: "乙肝疫苗", date: "2026-06-01" })],
                HEALTH_COLUMNS,
                "health",
            ),
        ];
        const report = mergeVaccineRecords(records);
        expect(report.stats.counted).toBe(2);
        const ambiguous = report.reviewGroups.find((g) => g.issues.includes("ambiguous-dose"));
        expect(ambiguous).toBeTruthy();
        expect(ambiguous!.counted).toBe(false);
        expect(ambiguous!.sources).toEqual([expect.objectContaining({ source: "health", rowId: "h1" })]);
    });

    it("同剂次不同日期标冲突但只计一次，日期取育儿来源", () => {
        const report = mergeVaccineRecords([
            rec({ source: "parenting", rowId: "p1", date: "2026-06-01" }),
            rec({ source: "health", rowId: "h1", date: "2026-06-02" }),
        ]);
        expect(report.stats.counted).toBe(1);
        expect(report.stats.conflicts).toBe(1);
        expect(report.groups[0].issues).toContain("dose-date-conflict");
        expect(report.groups[0].date).toBe("2026-06-01");
    });

    it("同剂次同日期但批号/接种点不同：标冲突，计数一次并优先保留育儿字段", () => {
        const report = mergeVaccineRecords([
            rec({ source: "parenting", rowId: "p1", batch: "B1", site: "社区医院" }),
            rec({ source: "health", rowId: "h1", batch: "B2", site: "妇幼保健院" }),
        ]);
        expect(report.stats.counted).toBe(1);
        expect(report.groups[0].issues).toContain("field-conflict");
        expect(report.groups[0].batch).toBe("B1");
        expect(report.groups[0].site).toBe("社区医院");
    });

    it("缺成员不计数、进入待核对；缺日期的已知剂次仍计数", () => {
        const report = mergeVaccineRecords([
            rec({ source: "health", rowId: "h1", memberId: undefined }),
            rec({ source: "parenting", rowId: "p1", date: undefined }),
        ]);
        expect(report.unattributed).toBe(1);
        const orphan = report.groups.find((g) => g.sources.some((s) => s.rowId === "h1"));
        expect(orphan?.counted).toBe(false);
        expect(orphan?.issues).toContain("missing-member");
        const noDate = report.groups.find((g) => g.sources.some((s) => s.rowId === "p1"));
        expect(noDate?.counted).toBe(true);
        expect(noDate?.issues).toContain("missing-date");
        expect(report.stats.counted).toBe(1);
    });

    it("疫苗名全角/空白归一后视为同一种疫苗", () => {
        expect(normalizeVaccineName("乙肝疫苗 ")).toBe(normalizeVaccineName("乙肝疫苗"));
        const report = mergeVaccineRecords([
            rec({ source: "parenting", rowId: "p1", vaccineName: "乙肝疫苗" }),
            rec({ source: "health", rowId: "h1", vaccineName: " 乙肝疫苗　" }),
        ]);
        expect(report.stats.counted).toBe(1);
    });
});

describe("immunization 严格剂次匹配（GJ5 回归）", () => {
    it("重复的第 1 剂不会顶替第 2 剂；去重后只计一次", () => {
        const duplicates = [
            { id: "p1", vaccineName: "乙肝疫苗", doseNo: 1, date: "2026-06-01" },
            { id: "h1", vaccineName: "乙肝疫苗", doseNo: 1, date: "2026-06-01" },
        ];
        const report = calculateVaccineSchedule("2026-06-01", duplicates, "2026-06-10")!;
        expect(report.givenCount).toBe(1);
        expect(report.items.find((i) => i.vaccine === "乙肝疫苗" && i.dose === 2)?.status).not.toBe("given");
        expect(report.items.find((i) => i.vaccine === "乙肝疫苗" && i.dose === 2)?.status).toBe("due_soon");
        expect(report.unmatchedGiven).toHaveLength(1);

        const merged = mergeVaccineRecords([
            rec({ source: "parenting", rowId: "p1" }),
            rec({ source: "health", rowId: "h1" }),
        ]);
        const mergedReport = calculateVaccineSchedule("2026-06-01", merged.countedShots, "2026-06-10")!;
        expect(mergedReport.givenCount).toBe(1);
        expect(mergedReport.unmatchedGiven).toHaveLength(0);
    });

    it("缺剂次记录不匹配任何剂次，列入 unmatchedGiven 供核对", () => {
        const report = calculateVaccineSchedule("2026-06-01", [
            { id: "h1", vaccineName: "乙肝疫苗" },
        ], "2026-06-10")!;
        expect(report.givenCount).toBe(0);
        expect(report.unmatchedGiven).toHaveLength(1);
    });
});

function planFor(records: VaccineSourceRecord[]) {
    return buildVaccineMigrationPlan(mergeVaccineRecords(records));
}

describe("vaccine-dedupe 迁移计划（纯预览、默认不写）", () => {
    const records = [
        rec({ source: "parenting", rowId: "p1", vaccineName: "乙肝疫苗", doseNo: 1, date: "2026-06-01" }),
        rec({ source: "health", rowId: "h1", vaccineName: "乙肝疫苗", doseNo: undefined, date: "2026-06-01" }), // 已在育儿
        rec({ source: "health", rowId: "h2", vaccineName: "卡介苗", doseNo: undefined, date: "2026-06-02" }), // 只有健康
        rec({ source: "health", rowId: "h3", vaccineName: "流感疫苗", doseNo: undefined, date: "2026-10-01", memberId: undefined }), // 缺成员
    ];

    it("只列健康侧独有且可归属的组；已在育儿/缺成员的跳过", () => {
        const plan = planFor(records);
        expect(plan.items.map((i) => i.sourceRowId)).toEqual(["h2"]);
        expect(plan.skippedExisting).toBe(1);
        expect(plan.skippedUnattributed).toBe(1);
        // 缺剂次 → 不默认勾选，但可在预览中手动勾选并补剂次
        expect(plan.items[0].ready).toBe(false);
        expect(plan.items[0].selected).toBe(false);
        expect(plan.items[0].issues).toContain("missing-dose");
        expect(plan.reviewCount).toBe(1);
    });

    it("字段齐全的健康独有记录默认勾选", () => {
        const plan = planFor([
            rec({ source: "parenting", rowId: "p1", vaccineName: "乙肝疫苗" }),
            rec({ source: "health", rowId: "h2", vaccineName: "麻腮风疫苗", doseNo: 1, date: "2027-03-01" }),
        ]);
        expect(plan.items).toHaveLength(1);
        expect(plan.items[0].sourceRowId).toBe("h2");
        expect(plan.items[0].ready).toBe(true);
        expect(plan.items[0].selected).toBe(true);
        expect(plan.readyCount).toBe(1);
    });
});

function migrationDeps(overrides: Partial<Parameters<typeof applyVaccineMigration>[1]["deps"]> = {}) {
    let seq = 0;
    const deps = {
        writeRow: vi.fn(async (item: VaccineMigrationItem) => `row-${++seq}-${item.sourceRowId}`),
        removeRow: vi.fn(async () => undefined),
        saveJournal: vi.fn(async () => undefined),
        now: () => 1_766_000_000_000,
        journalId: "j-test",
        ...overrides,
    };
    return deps;
}

describe("vaccine-dedupe 可选迁移（确认才写、可取消、可回滚）", () => {
    const plan = planFor([
        rec({ source: "parenting", rowId: "p1", vaccineName: "乙肝疫苗" }),
        rec({ source: "health", rowId: "h2", vaccineName: "麻腮风疫苗", doseNo: 1, date: "2027-03-01", site: "妇幼保健院" }),
        rec({ source: "health", rowId: "h3", vaccineName: "甲肝疫苗", doseNo: 1, date: "2027-04-01" }),
    ]);

    it("取消（confirmed=false）零写入：旧式先写后确认原型会写 2 行，新 API 0 行", async () => {
        // 旧式原型的错误：先写后确认 / 没检查确认标志
        const naiveWriteRow = vi.fn(async (item: VaccineMigrationItem) => `row-${item.sourceRowId}`);
        const naiveMigrate = async (items: VaccineMigrationItem[], _confirmed: boolean) => {
            for (const item of items) await naiveWriteRow(item);
        };
        await naiveMigrate(plan.items.slice(0, 2), false);
        expect(naiveWriteRow).toHaveBeenCalledTimes(2);

        const deps = migrationDeps();
        const result = await applyVaccineMigration(plan, { confirmed: false, deps });
        expect(result).toEqual({ status: "cancelled", written: 0, journal: null });
        expect(deps.writeRow).not.toHaveBeenCalled();
        expect(deps.saveJournal).not.toHaveBeenCalled();
    });

    it("访客模式拒绝写入且不调用任何依赖", async () => {
        const deps = migrationDeps();
        const result = await applyVaccineMigration(plan, { confirmed: true, guest: true, deps });
        expect(result.status).toBe("blocked");
        expect(deps.writeRow).not.toHaveBeenCalled();
    });

    it("确认后只写选中的行，journal 记录行 ID 与字段快照；健康原件不被改动", async () => {
        const before = JSON.stringify(plan.items);
        const deps = migrationDeps();
        const result = await applyVaccineMigration(plan, {
            confirmed: true,
            selectedKeys: [plan.items[0].key],
            deps,
        });
        expect(result.status).toBe("completed");
        expect(result.written).toBe(1);
        expect(deps.writeRow).toHaveBeenCalledTimes(1);
        expect(deps.writeRow.mock.calls[0][0].sourceRowId).toBe(plan.items[0].sourceRowId);
        expect(deps.saveJournal).toHaveBeenCalled();
        const journal = result.journal!;
        expect(journal.status).toBe("completed");
        expect(journal.created).toHaveLength(1);
        expect(journal.created[0]).toMatchObject({
            rowId: expect.any(String),
            sourceRowId: plan.items[0].sourceRowId,
            key: plan.items[0].key,
            snapshot: {
                vaccineName: plan.items[0].vaccineName,
                doseNo: plan.items[0].doseNo,
                date: plan.items[0].date,
                memberId: plan.items[0].memberId,
                batch: plan.items[0].batch,
                site: plan.items[0].site,
            },
        });
        // 迁移计划/来源记录逐字节未变（健康原件保留）
        expect(JSON.stringify(plan.items)).toBe(before);
    });

    it("journal 持久化失败时删除刚建的行并记 failed，不留下无法回滚的孤儿", async () => {
        const saveJournal = vi.fn(async (j: VaccineMigrationJournal | null) => {
            if (j && j.created.length > 0) throw new Error("disk full");
        });
        const deps = migrationDeps({ saveJournal });
        const result = await applyVaccineMigration(plan, { confirmed: true, deps });
        expect(result.status).toBe("failed");
        expect(result.written).toBe(0);
        expect(deps.removeRow).toHaveBeenCalledTimes(2);
        expect(result.journal).toBeNull();
        expect(deps.saveJournal).toHaveBeenLastCalledWith(null);
    });

    it("回滚只删除「行 ID 在 journal 且字段快照未变」的行；改动/已删除/未确认都不删", async () => {
        const snapshot = { vaccineName: "麻腮风疫苗", doseNo: 1, date: "2027-03-01", memberId: "m-child" };
        const journal: VaccineMigrationJournal = {
            id: "j-1",
            startedAt: 1,
            status: "completed",
            created: [
                { rowId: "row-a", sourceRowId: "h2", key: "k1", snapshot },
                { rowId: "row-b", sourceRowId: "h3", key: "k2", snapshot: { ...snapshot, vaccineName: "甲肝疫苗" } },
                { rowId: "row-c", sourceRowId: "h4", key: "k3", snapshot },
            ],
            failed: [],
        };
        const deps = {
            readRow: vi.fn(async (rowId: string) => {
                if (rowId === "row-a") return { ...snapshot, batch: undefined, site: undefined };
                if (rowId === "row-b") return { ...snapshot, vaccineName: "甲肝疫苗", doseNo: 2 }; // 用户改过剂次
                return null; // row-c 已被用户删除
            }),
            removeRows: vi.fn(async () => undefined),
            saveJournal: vi.fn(async () => undefined),
        };
        const cancelled = await rollbackVaccineMigration(journal, { confirmed: false, deps });
        expect(cancelled).toEqual({ status: "cancelled", removed: 0, skipped: 0, missing: 0 });
        expect(deps.readRow).not.toHaveBeenCalled();
        expect(deps.removeRows).not.toHaveBeenCalled();

        const result = await rollbackVaccineMigration(journal, { confirmed: true, deps });
        expect(result).toEqual({ status: "removed", removed: 1, skipped: 1, missing: 1 });
        expect(deps.removeRows).toHaveBeenCalledWith(["row-a"]);
        expect(deps.saveJournal).toHaveBeenCalledWith(null);
        expect(isVaccineMigrationJournal(journal)).toBe(true);
        expect(isVaccineMigrationJournal({ id: "x" })).toBe(false);
    });

    it("快照比对：疫苗名空白归一、日期毫秒/文本等价；剂次或备注变化即不匹配", () => {
        const base = { vaccineName: "乙肝疫苗", doseNo: 1, date: "2024-01-01", memberId: "m-child", note: "接种后无异常" };
        expect(vaccineMigrationSnapshotMatches(base, { ...base, vaccineName: " 乙肝疫苗 " })).toBe(true);
        expect(vaccineMigrationSnapshotMatches(base, { ...base, date: normalizeVaccineDate(new Date(2024, 0, 1).getTime()) })).toBe(true);
        expect(vaccineMigrationSnapshotMatches(base, { ...base, doseNo: 2 })).toBe(false);
        expect(vaccineMigrationSnapshotMatches(base, { ...base, note: "用户补充：低烧" })).toBe(false);
        expect(vaccineMigrationSnapshotMatches(base, null)).toBe(false);
    });

    it("从育儿台账行读取回滚快照（成员/剂次/日期/批号/接种点/备注）", () => {
        const snap = vaccineSnapshotFromRow(
            parentingRow("p1", { member: "m-child", vaccine: "乙肝疫苗", dose: 1, date: "2026-06-01", batch: "B1", site: "社区医院", note: "无异常" }),
            PARENTING_COLUMNS,
        );
        expect(snap).toEqual({
            vaccineName: "乙肝疫苗",
            doseNo: 1,
            date: "2026-06-01",
            memberId: "m-child",
            batch: "B1",
            site: "社区医院",
            note: "无异常",
        });
    });

    it("用户改过迁移备注：回滚保留该行不删除", async () => {
        const snapshot = { vaccineName: "卡介苗", doseNo: 1, date: "2024-01-02", memberId: "m-child", note: "迁移时备注" };
        const journal: VaccineMigrationJournal = {
            id: "j-note",
            startedAt: 1,
            status: "completed",
            created: [{ rowId: "row-note", sourceRowId: "h1", key: "k1", snapshot }],
            failed: [],
        };
        const deps = {
            readRow: vi.fn(async () => ({ ...snapshot, note: "用户后来补充：低烧" })),
            removeRows: vi.fn(async () => undefined),
            saveJournal: vi.fn(async () => undefined),
        };
        const result = await rollbackVaccineMigration(journal, { confirmed: true, deps });
        expect(result).toEqual({ status: "none", removed: 0, skipped: 1, missing: 0 });
        expect(deps.removeRows).not.toHaveBeenCalled();
        expect(deps.saveJournal).toHaveBeenCalledWith(null);
    });

    it("回滚读到不全表：fail-closed 保留 journal，不查行、不删行", async () => {
        const journal: VaccineMigrationJournal = {
            id: "j-inc",
            startedAt: 1,
            status: "completed",
            created: [{ rowId: "row-a", sourceRowId: "h2", key: "k1", snapshot: { vaccineName: "卡介苗", doseNo: 1 } }],
            failed: [],
        };
        const deps = {
            readRow: vi.fn(async () => null),
            removeRows: vi.fn(async () => undefined),
            saveJournal: vi.fn(async () => undefined),
        };
        const result = await rollbackVaccineMigration(journal, { confirmed: true, readComplete: false, deps });
        expect(result).toEqual({ status: "incomplete", removed: 0, skipped: 0, missing: 0 });
        expect(deps.readRow).not.toHaveBeenCalled();
        expect(deps.removeRows).not.toHaveBeenCalled();
        expect(deps.saveJournal).not.toHaveBeenCalled();
    });

    it("迁移写行部分单元格失败：先删掉已建行再抛错，不留孤儿", async () => {
        const removeRow = vi.fn(async () => undefined);
        const write = vi.fn(async () => ({ itemID: "row-x", failed: ["vaccine_batch", "member"] }));
        await expect(writeVaccineMigrationRow(write, removeRow)).rejects.toThrow(/partial/);
        expect(removeRow).toHaveBeenCalledWith("row-x");

        removeRow.mockClear();
        const ok = await writeVaccineMigrationRow(async () => ({ itemID: "row-y", failed: [] }), removeRow);
        expect(ok).toBe("row-y");
        expect(removeRow).not.toHaveBeenCalled();

        const err = await writeVaccineMigrationRow(
            async () => ({ itemID: "row-z", failed: ["vaccine_batch"] }),
            async () => { throw new Error("remove failed"); },
        ).catch((e) => e);
        expect(err).toBeInstanceOf(VaccineMigrationWriteError);
        expect(err.rowId).toBe("row-z");
        expect(err.cleanupFailed).toBe(true);
        expect(String(err.message)).toMatch(/cleanup failed: row-z/);
    });

    it("写行抛错带 rowId：apply 重试清理成功后无孤儿，状态 failed / 0 行", async () => {
        const deps = migrationDeps({
            writeRow: vi.fn(async () => {
                throw new VaccineMigrationWriteError("partial", { rowId: "row-x", failed: ["note"], cleanupFailed: true });
            }),
            removeRow: vi.fn(async () => undefined),
        });
        const result = await applyVaccineMigration(plan, { confirmed: true, selectedKeys: [plan.items[0].key], deps });
        expect(result).toEqual({ status: "failed", written: 0, journal: null });
        expect(deps.removeRow).toHaveBeenCalledWith("row-x");
        expect(deps.saveJournal).toHaveBeenLastCalledWith(null);
    });

    it("写行抛错且清理仍失败：该行进 journal、状态 partial / 1 行，不谎报未写入", async () => {
        const deps = migrationDeps({
            writeRow: vi.fn(async () => {
                throw new VaccineMigrationWriteError("partial", { rowId: "row-x", failed: ["note"], cleanupFailed: true });
            }),
            removeRow: vi.fn(async () => { throw new Error("still locked"); }),
        });
        const result = await applyVaccineMigration(plan, { confirmed: true, selectedKeys: [plan.items[0].key], deps });
        expect(result.status).toBe("partial");
        expect(result.written).toBe(1);
        expect(result.journal).not.toBeNull();
        expect(result.journal!.created[0]).toMatchObject({ rowId: "row-x", key: plan.items[0].key });
        expect(deps.saveJournal).toHaveBeenLastCalledWith(expect.objectContaining({ status: "partial" }));
    });

    it("未归属健康记录在按孩子过滤前单独计数", () => {
        const records = [
            rec({ source: "health", rowId: "h1", memberId: undefined }),
            rec({ source: "health", rowId: "h2" }),
            rec({ source: "parenting", rowId: "p1" }),
        ];
        expect(countUnattributedVaccineRecords(records)).toBe(1);
    });
});
