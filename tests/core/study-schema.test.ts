/**
 * 12.15 孩子学习档案：study-scores / study-homework schema 契约测试。
 * 字段 key、枚举、capture/activity、无 reminders、内核列类型、模块注册与 i18n 一次冻结。
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
    KERNEL_COLUMN_TYPES,
    SCHEMA_CATALOG,
    STUDY_HOMEWORK_SCHEMA,
    STUDY_SCORES_SCHEMA,
    validateSchema,
} from "@/core/schema";
import { BUILT_IN_MODULES, moduleIcon } from "@/core/modules";

const zh = JSON.parse(readFileSync(fileURLToPath(new URL("../../public/i18n/zh-CN.json", import.meta.url)), "utf8")) as Record<string, string>;
const en = JSON.parse(readFileSync(fileURLToPath(new URL("../../public/i18n/en.json", import.meta.url)), "utf8")) as Record<string, string>;

const SCORE_COLUMNS = [
    "name", "member", "date", "term", "exam_name", "exam_type", "subject", "score_status",
    "score", "full_score", "score_kind", "grade", "grade_scale", "grade_level",
    "class_avg", "class_rank", "grade_rank",
    "x_source", "x_ext_id", "attachments", "tags", "note",
];
const HOMEWORK_COLUMNS = [
    "name", "member", "date", "term", "subject", "hw_type", "hw_status", "duration_min",
    "independence", "quality", "x_source", "x_ext_id", "attachments", "tags", "note",
];

const SUBJECTS = [
    "chinese", "math", "english", "physics", "chemistry", "biology", "politics", "history",
    "geography", "science", "it", "pe", "music", "art", "labor", "other",
];
const EXAM_TYPES = ["unit", "month", "midterm", "final", "mock", "zhongkao", "gaokao", "other"];
const SCORE_STATUSES = ["planned", "taken", "absent", "exempt"];
const HW_TYPES = ["written", "recite", "reading", "practice", "project", "other"];
const HW_STATUSES = ["done", "partial", "missing", "exempt"];
const GRADE_LEVELS = ["a", "b", "c", "d", "excellent", "good", "pass", "fail"];
const SCORE_KINDS = ["percent", "letter", "ib", "descriptor", "pass_fail", "pum"];
const INDEPENDENCE = ["independent", "guided", "corrected"];
const QUALITIES = ["good", "ok", "needs_work"];
const SCORE_SOURCES = ["manual", "csv", "exam"];
const HW_SOURCES = ["manual", "csv"];

function columnKeys(schema: { columns: Array<{ key: string }> }): string[] {
    return schema.columns.map((c) => c.key);
}

function column(schema: typeof STUDY_SCORES_SCHEMA | typeof STUDY_HOMEWORK_SCHEMA, key: string) {
    const found = schema.columns.find((c) => c.key === key);
    if (!found) throw new Error(`missing column ${key}`);
    return found;
}

describe("12.15 study schema 冻结契约", () => {
    it("两张表 validateSchema 无错，字段 key 与冻结清单完全一致", () => {
        expect(validateSchema("study-scores", STUDY_SCORES_SCHEMA)).toEqual([]);
        expect(validateSchema("study-homework", STUDY_HOMEWORK_SCHEMA)).toEqual([]);
        expect(columnKeys(STUDY_SCORES_SCHEMA)).toEqual(SCORE_COLUMNS);
        expect(columnKeys(STUDY_HOMEWORK_SCHEMA)).toEqual(HOMEWORK_COLUMNS);
        // 1.0a 只增 3 列：19 + 3；作业表保持 15 列不动
        expect(STUDY_SCORES_SCHEMA.columns).toHaveLength(22);
        expect(STUDY_HOMEWORK_SCHEMA.columns).toHaveLength(15);
    });

    it("capture 首字段为 name、不超过 5 项；不声明 reminders", () => {
        expect(STUDY_SCORES_SCHEMA.capture).toEqual(["name", "member", "subject", "score", "date"]);
        expect(STUDY_HOMEWORK_SCHEMA.capture).toEqual(["name", "member", "subject", "hw_status", "date"]);
        for (const schema of [STUDY_SCORES_SCHEMA, STUDY_HOMEWORK_SCHEMA]) {
            expect(schema.capture?.[0]).toBe("name");
            expect(schema.capture!.length).toBeLessThanOrEqual(5);
            expect(schema.reminders).toBeUndefined();
        }
    });

    it("activity 日期列与明细字段冻结", () => {
        expect(STUDY_SCORES_SCHEMA.activity).toEqual({
            dateField: "date",
            detailFields: ["subject", "exam_type", "score"],
        });
        expect(STUDY_HOMEWORK_SCHEMA.activity).toEqual({
            dateField: "date",
            detailFields: ["subject", "hw_status", "duration_min"],
        });
    });

    it("所有列类型都在内核白名单内", () => {
        for (const [id, schema] of [["study-scores", STUDY_SCORES_SCHEMA], ["study-homework", STUDY_HOMEWORK_SCHEMA]] as const) {
            for (const col of schema.columns) {
                expect(KERNEL_COLUMN_TYPES.has(col.type), `${id}.${col.key} (${col.type})`).toBe(true);
            }
        }
    });

    it("枚举与默认值冻结", () => {
        expect(column(STUDY_SCORES_SCHEMA, "subject").options).toEqual(SUBJECTS);
        expect(column(STUDY_SCORES_SCHEMA, "exam_type").options).toEqual(EXAM_TYPES);
        expect(column(STUDY_SCORES_SCHEMA, "exam_type").default).toBe("unit");
        expect(column(STUDY_SCORES_SCHEMA, "score_status").options).toEqual(SCORE_STATUSES);
        expect(column(STUDY_SCORES_SCHEMA, "score_status").default).toBe("taken");
        expect(column(STUDY_SCORES_SCHEMA, "grade_level").options).toEqual(GRADE_LEVELS);
        expect(column(STUDY_SCORES_SCHEMA, "score_kind").options).toEqual(SCORE_KINDS);
        // 1.0a：score_kind 缺省为空 = 本次未显式记录（读取层派生有效 kind，不回写），不能默认 percent 把等级行写成百分制
        expect(column(STUDY_SCORES_SCHEMA, "score_kind").default).toBeUndefined();
        expect(column(STUDY_SCORES_SCHEMA, "grade").type).toBe("text");
        // grade 复用的是成绩语义；labelKey 不能落到 schooling 的 field.grade（年级）
        expect(column(STUDY_SCORES_SCHEMA, "grade").labelKey).toBe("field.score_grade");
        expect(column(STUDY_SCORES_SCHEMA, "grade_scale").type).toBe("text");
        expect(column(STUDY_SCORES_SCHEMA, "x_source").options).toEqual(SCORE_SOURCES);
        expect(column(STUDY_SCORES_SCHEMA, "x_source").default).toBe("manual");

        expect(column(STUDY_HOMEWORK_SCHEMA, "subject").options).toEqual(SUBJECTS);
        expect(column(STUDY_HOMEWORK_SCHEMA, "hw_type").options).toEqual(HW_TYPES);
        expect(column(STUDY_HOMEWORK_SCHEMA, "hw_type").default).toBe("written");
        expect(column(STUDY_HOMEWORK_SCHEMA, "hw_status").options).toEqual(HW_STATUSES);
        expect(column(STUDY_HOMEWORK_SCHEMA, "hw_status").default).toBe("done");
        expect(column(STUDY_HOMEWORK_SCHEMA, "independence").options).toEqual(INDEPENDENCE);
        expect(column(STUDY_HOMEWORK_SCHEMA, "quality").options).toEqual(QUALITIES);
        expect(column(STUDY_HOMEWORK_SCHEMA, "x_source").options).toEqual(HW_SOURCES);
        expect(column(STUDY_HOMEWORK_SCHEMA, "x_source").default).toBe("manual");

        expect(column(STUDY_SCORES_SCHEMA, "score").min).toBe(0);
        expect(column(STUDY_SCORES_SCHEMA, "score").step).toBe(0.1);
        expect(column(STUDY_SCORES_SCHEMA, "full_score").min).toBe(1);
        expect(column(STUDY_SCORES_SCHEMA, "class_rank").min).toBe(1);
        expect(column(STUDY_SCORES_SCHEMA, "grade_rank").min).toBe(1);
        expect(column(STUDY_HOMEWORK_SCHEMA, "duration_min").min).toBe(0);
    });

    it("name/member/date 必填语义冻结", () => {
        for (const schema of [STUDY_SCORES_SCHEMA, STUDY_HOMEWORK_SCHEMA]) {
            expect(column(schema, "name").required).toBe(true);
            expect(column(schema, "member").required).toBe(true);
            expect(column(schema, "date").required).toBe(true);
        }
    });

    it("成绩表 AV 辅助视图冻结；作业表不自行补视图", () => {
        expect(STUDY_SCORES_SCHEMA.views?.map((v) => v.key)).toEqual(["by_member", "by_subject", "by_term", "recent"]);
        expect(STUDY_SCORES_SCHEMA.views?.find((v) => v.key === "recent")?.sortBy).toEqual({ key: "date", asc: false });
        expect(STUDY_HOMEWORK_SCHEMA.views).toBeUndefined();
    });
});

describe("12.15 study 模块注册与 i18n 契约", () => {
    it("SCHEMA_CATALOG 与 BUILT_IN_MODULES 均为 33，且 id 集一致", () => {
        expect(Object.keys(SCHEMA_CATALOG)).toHaveLength(33);
        expect(BUILT_IN_MODULES).toHaveLength(33);
        expect(Object.keys(SCHEMA_CATALOG).sort()).toEqual(BUILT_IN_MODULES.map((m) => m.id).sort());
    });

    it("两张表进入 kids 组、默认关闭、建议 child、devStatus=ready", () => {
        for (const id of ["study-scores", "study-homework"]) {
            const mod = BUILT_IN_MODULES.find((m) => m.id === id);
            expect(mod, id).toBeDefined();
            expect(mod).toMatchObject({ group: "kids", defaultEnabled: false, suggestRoles: ["child"], devStatus: "ready" });
        }
    });

    it("module-icons 不落 🗂", () => {
        expect(moduleIcon("study-scores")).toBe("📊");
        expect(moduleIcon("study-homework")).toBe("📚");
        for (const id of ["study-scores", "study-homework"]) expect(moduleIcon(id)).not.toBe("🗂");
    });

    it("i18n zh/en 键集完全一致，字段与选项标签无缺失", () => {
        expect(Object.keys(en).sort()).toEqual(Object.keys(zh).sort());
        const missing: string[] = [];
        for (const [id, schema] of [["study-scores", STUDY_SCORES_SCHEMA], ["study-homework", STUDY_HOMEWORK_SCHEMA]] as const) {
            for (const field of schema.columns) {
                const labelKey = field.labelKey ?? `field.${field.key}`;
                if (!zh[labelKey] || !en[labelKey]) missing.push(`${id}.${labelKey}`);
                for (const option of field.options ?? []) {
                    const optionKey = `field.${field.key}.opt.${option}`;
                    if (!zh[optionKey] || !en[optionKey]) missing.push(`${id}.${optionKey}`);
                }
            }
        }
        expect(missing).toEqual([]);
    });
});
