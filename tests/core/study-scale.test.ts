/**
 * 1.0a / WO-16-01：量表目录契约测试。
 * 固定 9 个内置量表的 id/kind/等级集合/档位顺序，并锁死两条底线：
 * 不内置 boundary（不默认 A=90）、不内置 gpaPoints（不默认 A=4.0）。
 */
import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { STUDY_SCORE_KIND_OPTIONS } from "@/core/schema-catalog";
import {
    CUSTOM_STUDY_SCALE_PREFIX,
    DEFAULT_STUDY_SCALE_ID,
    LEGACY_CN_LEVEL_SCALE_ID,
    LEGACY_PERCENT_SCALE_ID,
    STUDY_SCALES,
    STUDY_SCALE_BY_ID,
    createCustomStudyScale,
    findStudyScale,
    findStudyScaleValue,
    isStudyScaleGrade,
    normalizeStudyGradeCode,
    studyGradeOrder,
    studyScaleDescriptor,
    type StudyScale,
} from "@/core/study/study-scale";

const zh = JSON.parse(readFileSync(fileURLToPath(new URL("../../public/i18n/zh-CN.json", import.meta.url)), "utf8")) as Record<string, string>;
const en = JSON.parse(readFileSync(fileURLToPath(new URL("../../public/i18n/en.json", import.meta.url)), "utf8")) as Record<string, string>;

const BUILT_IN_IDS = [
    "school-a-d", "cambridge-igcse", "cambridge-al", "gcse-9-1",
    "ib-dp", "ib-myp", "us-letter", "sb-4", "pass-fail",
];

function codes(scale: StudyScale): string[] {
    return scale.values.map((value) => value.code);
}

describe("1.0a 内置量表目录", () => {
    it("恰好 9 个内置量表，id 唯一，默认 school-a-d 且排第一", () => {
        expect(STUDY_SCALES).toHaveLength(9);
        expect(STUDY_SCALES.map((scale) => scale.id)).toEqual(BUILT_IN_IDS);
        expect(new Set(STUDY_SCALES.map((scale) => scale.id)).size).toBe(9);
        expect(DEFAULT_STUDY_SCALE_ID).toBe("school-a-d");
        expect(STUDY_SCALES[0].id).toBe(DEFAULT_STUDY_SCALE_ID);
        expect(STUDY_SCALE_BY_ID.size).toBe(9);
        for (const scale of STUDY_SCALES) {
            expect(scale.builtIn, scale.id).toBe(true);
            expect(STUDY_SCALE_BY_ID.get(scale.id), scale.id).toBe(scale);
            expect(scale.label.length, scale.id).toBeGreaterThan(0);
            expect(scale.labelKey, scale.id).toBeTruthy();
        }
    });

    it("kind 只能取 score_kind 枚举；1.0a 不含 gpa", () => {
        expect(STUDY_SCORE_KIND_OPTIONS).toEqual(["percent", "letter", "ib", "descriptor", "pass_fail", "pum"]);
        for (const scale of STUDY_SCALES) {
            expect(STUDY_SCORE_KIND_OPTIONS, scale.id).toContain(scale.kind);
            expect(scale.kind, scale.id).not.toBe("gpa");
        }
    });

    it("每个量表的等级代码唯一（大小写归一后）；ordinal 量表档位顺序唯一且为整数", () => {
        for (const scale of STUDY_SCALES) {
            const normalized = scale.values.map((value) => normalizeStudyGradeCode(value.code));
            expect(new Set(normalized).size, scale.id).toBe(scale.values.length);
            if (!scale.ordinal) {
                expect(scale.values.every((value) => value.order === undefined), scale.id).toBe(true);
                continue;
            }
            const orders = scale.values.map((value) => value.order);
            expect(orders.every((order) => Number.isInteger(order)), scale.id).toBe(true);
            expect(new Set(orders).size, scale.id).toBe(orders.length);
        }
    });

    it("等级集合与调研口径一致（A*–G / A*–E / 9–1 / IB 1–7 / 美式 +– / 4–1 / P-F-I-W）", () => {
        const byId = (id: string) => findStudyScale(id)!;
        expect(codes(byId("school-a-d"))).toEqual(["A", "B", "C", "D"]);
        expect(codes(byId("cambridge-igcse"))).toEqual(["A*", "A", "B", "C", "D", "E", "F", "G", "U"]);
        expect(codes(byId("cambridge-al"))).toEqual(["A*", "A", "B", "C", "D", "E", "U"]);
        expect(codes(byId("gcse-9-1"))).toEqual(["9", "8", "7", "6", "5", "4", "3", "2", "1", "U"]);
        expect(codes(byId("ib-dp"))).toEqual(["7", "6", "5", "4", "3", "2", "1"]);
        expect(codes(byId("ib-myp"))).toEqual(["7", "6", "5", "4", "3", "2", "1"]);
        expect(codes(byId("us-letter"))).toEqual([
            "A+", "A", "A-", "B+", "B", "B-", "C+", "C", "C-", "D+", "D", "D-", "F",
        ]);
        expect(codes(byId("sb-4"))).toEqual(["4", "3", "2", "1", "NE"]);
        expect(codes(byId("pass-fail"))).toEqual(["P", "F", "I", "W"]);
        expect(byId("pass-fail").ordinal).toBe(false);
    });

    it("不内置 boundary / 不内置 gpaPoints：没有依据就不换算百分比、不推 GPA", () => {
        for (const scale of STUDY_SCALES) {
            expect(scale.boundaries, scale.id).toBeUndefined();
            expect(scale.gpaPoints, scale.id).toBeUndefined();
        }
    });

    it("school-a-d 的默认描述词只解释档位，不携带百分比区间", () => {
        const scale = findStudyScale("school-a-d")!;
        expect(Object.keys(scale.descriptors ?? {}).sort()).toEqual(["A", "B", "C", "D"]);
        for (const value of scale.values) {
            expect(studyScaleDescriptor(scale, value.code)).toBe(`study.scale.school-a-d.desc.${value.code.toLowerCase()}`);
        }
        const translated = studyScaleDescriptor(scale, "a", (key) => zh[key] ?? key);
        expect(translated).toBe("优秀");
        expect(JSON.stringify(scale)).not.toMatch(/min|max|percent/i);
    });
});

describe("1.0a 量表查找与档位", () => {
    it("等级代码大小写/空白归一，返回内置定义", () => {
        expect(normalizeStudyGradeCode("  a* ")).toBe("A*");
        expect(normalizeStudyGradeCode("ne")).toBe("NE");
        expect(normalizeStudyGradeCode("优")).toBe("优");
        const scale = findStudyScale("school-a-d")!;
        expect(findStudyScaleValue(scale, "a")?.code).toBe("A");
        expect(findStudyScaleValue(scale, "A")?.order).toBe(4);
        expect(findStudyScaleValue(scale, "")).toBeUndefined();
        expect(findStudyScaleValue(scale, "A*")).toBeUndefined();
    });

    it("isStudyScaleGrade 只认该量表自己的合法值", () => {
        expect(isStudyScaleGrade("school-a-d", "b")).toBe(true);
        expect(isStudyScaleGrade("school-a-d", "A*")).toBe(false);
        expect(isStudyScaleGrade("cambridge-igcse", "A*")).toBe(true);
        expect(isStudyScaleGrade("ib-dp", "7")).toBe(true);
        expect(isStudyScaleGrade("ib-dp", "8")).toBe(false);
        expect(isStudyScaleGrade("unknown-scale", "A")).toBe(false);
    });

    it("同量表档位顺序可比较；非 ordinal / 未知量表返回 null", () => {
        expect(studyGradeOrder("school-a-d", "A")).toBe(4);
        expect(studyGradeOrder("gcse-9-1", "9")).toBe(9);
        expect(studyGradeOrder("us-letter", "A+")).toBe(12);
        expect(studyGradeOrder("us-letter", "F")).toBe(0);
        expect(studyGradeOrder("school-a-d", "A*")).toBeNull();
        expect(studyGradeOrder("pass-fail", "P")).toBeNull();
        expect(studyGradeOrder("legacy-percent", "90")).toBeNull();
    });

    it("旧行回退 id 是保留串，不得与内置量表撞名", () => {
        expect(LEGACY_PERCENT_SCALE_ID).toBe("legacy-percent");
        expect(LEGACY_CN_LEVEL_SCALE_ID).toBe("legacy-cn-level");
        for (const id of [LEGACY_PERCENT_SCALE_ID, LEGACY_CN_LEVEL_SCALE_ID]) {
            expect(findStudyScale(id), id).toBeUndefined();
        }
    });
});

describe("1.0a 自定义量表空壳", () => {
    const input = {
        id: "my-school",
        kind: "letter" as const,
        label: "本校等级",
        values: [{ code: "A", order: 3 }, { code: "B", order: 2 }, { code: "C", order: 1 }],
        descriptors: { A: { text: "优秀" }, B: { text: "良好" }, C: { text: "合格" } },
        boundaries: {
            source: "本校 2026 手册",
            effectiveFrom: "2026-09-01",
            entries: [{ grade: "A", min: 85, max: 100 }, { grade: "B", min: 70, max: 84 }],
        },
    };

    it("构造 custom:<id>，不置 builtIn，描述词与 boundary 原样保留", () => {
        const scale = createCustomStudyScale(input);
        expect(scale.id).toBe(`${CUSTOM_STUDY_SCALE_PREFIX}my-school`);
        expect(scale.builtIn).toBe(false);
        expect(scale.label).toBe("本校等级");
        expect(scale.values.map((value) => value.code)).toEqual(["A", "B", "C"]);
        expect(scale.boundaries?.entries).toHaveLength(2);
        expect(studyScaleDescriptor(scale, "A")).toBe("优秀");
        expect(studyScaleDescriptor(scale, "Z")).toBeNull();
    });

    it("已带 custom: 前缀不重复叠加", () => {
        const scale = createCustomStudyScale({ ...input, id: `${CUSTOM_STUDY_SCALE_PREFIX}x` });
        expect(scale.id).toBe(`${CUSTOM_STUDY_SCALE_PREFIX}x`);
    });

    it("拒绝空 id / 空名称 / 空等级 / 重复等级 / 重复档位 / 缺档位", () => {
        expect(() => createCustomStudyScale({ ...input, id: "  " })).toThrow(/id/);
        expect(() => createCustomStudyScale({ ...input, label: " " })).toThrow(/名称/);
        expect(() => createCustomStudyScale({ ...input, values: [] })).toThrow(/至少/);
        expect(() => createCustomStudyScale({ ...input, values: [{ code: "A", order: 1 }, { code: "a", order: 2 }] })).toThrow(/重复/);
        expect(() => createCustomStudyScale({ ...input, values: [{ code: "A", order: 1 }, { code: "B", order: 1 }] })).toThrow(/重复/);
        expect(() => createCustomStudyScale({ ...input, values: [{ code: "A" }] })).toThrow(/顺序/);
        expect(() => createCustomStudyScale({ ...input, values: [{ code: "A" }], descriptors: undefined, boundaries: undefined, ordinal: false })).not.toThrow();
    });

    it("描述词 / boundary / gpaPoints 引用未知等级即报错；boundary 区间必须合法", () => {
        expect(() => createCustomStudyScale({ ...input, descriptors: { Z: { text: "?" } } })).toThrow(/未知等级/);
        expect(() => createCustomStudyScale({
            ...input,
            boundaries: { source: "x", entries: [{ grade: "Z", min: 0, max: 100 }] },
        })).toThrow(/未知等级/);
        expect(() => createCustomStudyScale({
            ...input,
            boundaries: { source: "x", entries: [{ grade: "A", min: 90, max: 80 }] },
        })).toThrow(/区间/);
        expect(() => createCustomStudyScale({ ...input, gpaPoints: { Z: 4 } })).toThrow(/未知等级/);
    });
});

describe("1.0a 量表 i18n", () => {
    it("所有内置量表的 labelKey 与描述词 key 在 zh/en 都存在", () => {
        const missing: string[] = [];
        for (const scale of STUDY_SCALES) {
            if (!scale.labelKey) missing.push(`${scale.id}.labelKey`);
            else {
                if (!zh[scale.labelKey]) missing.push(`zh:${scale.labelKey}`);
                if (!en[scale.labelKey]) missing.push(`en:${scale.labelKey}`);
            }
            for (const descriptor of Object.values(scale.descriptors ?? {})) {
                if (!descriptor.labelKey) continue;
                if (!zh[descriptor.labelKey]) missing.push(`zh:${descriptor.labelKey}`);
                if (!en[descriptor.labelKey]) missing.push(`en:${descriptor.labelKey}`);
            }
        }
        expect(missing).toEqual([]);
    });
});
