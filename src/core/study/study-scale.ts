/**
 * 学业成绩量表目录（1.0a / WO-16-01）：
 * - 只回答「这个 A / 7 / 9 属于哪套规则」，不做百分比换算、不内置 boundary、不做 GPA。
 * - 等级是 ordinal：同量表内可排序、可画档位条；跨量表不可比，等级不求平均。
 * - 内置量表只读；自定义量表由设置层用 createCustomStudyScale 构造（1.0a 只留代码空壳，
 *   持久化/编辑器放 1.0b）。
 * - 内置量表一律不预置 boundaries / gpaPoints：没有学校手册或当季 threshold 就不换算，
 *   避免把「A = 90」「A = 4.0」写成事实（调研 §4.4 / §5.3）。
 * 纯模型层，不依赖思源 API、网络或存储。
 */
import { STUDY_SCORE_KIND_OPTIONS, type StudyScoreKind } from "@/core/schema-catalog";

export type { StudyScoreKind };

/** 校本 A–D：默认量表；只给等级集合与默认描述词，boundary/百分比由用户按学校手册填。 */
export const DEFAULT_STUDY_SCALE_ID = "school-a-d";
/** 旧行读时回退：只有 score/full_score 的行。不是内置量表，不进量表选择器。 */
export const LEGACY_PERCENT_SCALE_ID = "legacy-percent";
/** 旧行读时回退：只有 grade_level 的行。不是内置量表，不进量表选择器。 */
export const LEGACY_CN_LEVEL_SCALE_ID = "legacy-cn-level";
/** 自定义量表 key 前缀；设置层自建量表必须落在 custom: 命名空间。 */
export const CUSTOM_STUDY_SCALE_PREFIX = "custom:";

export interface StudyScaleValue {
    /** 原样写入 study-scores.grade 的代码：A*、B+、7、9、优、Proficient、P。 */
    code: string;
    /** 同量表档位顺序（大 = 高）；ordinal=false 的量表不填，避免把状态码排序。 */
    order?: number;
}

export interface StudyScaleDescriptor {
    /** 内置量表：描述词 i18n 键（check-i18n 会收集 labelKey）。 */
    labelKey?: string;
    /** 自定义量表：用户输入文本。 */
    text?: string;
}

export interface StudyScaleBoundaryEntry {
    grade: string;
    /** 百分制下界（含）。 */
    min: number;
    /** 百分制上界（含）。 */
    max: number;
}

export interface StudyScaleBoundaries {
    /** 依据来源（学校手册名/考试局 threshold 页），报告单必须原样标注。 */
    source: string;
    /** 生效日 YYYY-MM-DD；无明确日期可省略。 */
    effectiveFrom?: string;
    /** 仅对该科目有效时填写；null/缺省 = 全校/通用。 */
    subject?: string | null;
    /** 仅对某考季有效时填写（如 2026-june）；null/缺省 = 通用。 */
    session?: string | null;
    /** 只描述「有明确依据」的等级区间；没有依据就不要填。 */
    entries: StudyScaleBoundaryEntry[];
}

export interface StudyScale {
    /** 量表 key：school-a-d / cambridge-igcse / custom:<id>。 */
    id: string;
    kind: StudyScoreKind;
    /** 内置量表 i18n 键；自定义量表留空，用 label。 */
    labelKey?: string;
    /** 人类可读名；自定义量表必填，内置量表作 i18n 回退。 */
    label: string;
    /** 等级集合；grade 的合法值只来自这里。 */
    values: StudyScaleValue[];
    /** 是否可排序/画档位趋势；pass-fail 等状态码量表为 false。 */
    ordinal: boolean;
    /** grade code -> 描述词；缺省时报告单显示「未配置描述」，不猜。 */
    descriptors?: Record<string, StudyScaleDescriptor>;
    /** 可选：只作区间展示，不写回行、不进得分率。 */
    boundaries?: StudyScaleBoundaries;
    /** 可选：仅 GPA 制；1.0a 内置量表一律不填，避免把等级直接当 4.0。 */
    gpaPoints?: Record<string, number>;
    /** true = 内置只读；false = 设置层自定义。 */
    builtIn: boolean;
}

const v = (code: string, order?: number): StudyScaleValue => (order === undefined ? { code } : { code, order });

/** 内置量表：顺序即选择器顺序；第一项 school-a-d 为默认。 */
export const STUDY_SCALES: readonly StudyScale[] = [
    {
        id: "school-a-d",
        kind: "letter",
        labelKey: "study.scale.school-a-d",
        label: "校本 A–D",
        ordinal: true,
        values: [v("A", 4), v("B", 3), v("C", 2), v("D", 1)],
        // 默认描述词：部分双语学校的常见口径，可被自定义量表覆盖；不是跨校统一映射。
        descriptors: {
            A: { labelKey: "study.scale.school-a-d.desc.a" },
            B: { labelKey: "study.scale.school-a-d.desc.b" },
            C: { labelKey: "study.scale.school-a-d.desc.c" },
            D: { labelKey: "study.scale.school-a-d.desc.d" },
        },
        builtIn: true,
    },
    {
        id: "cambridge-igcse",
        kind: "letter",
        labelKey: "study.scale.cambridge-igcse",
        label: "剑桥 IGCSE",
        ordinal: true,
        values: [
            v("A*", 8), v("A", 7), v("B", 6), v("C", 5), v("D", 4),
            v("E", 3), v("F", 2), v("G", 1), v("U", 0),
        ],
        builtIn: true,
    },
    {
        id: "cambridge-al",
        kind: "letter",
        labelKey: "study.scale.cambridge-al",
        label: "剑桥 A-Level",
        ordinal: true,
        values: [v("A*", 6), v("A", 5), v("B", 4), v("C", 3), v("D", 2), v("E", 1), v("U", 0)],
        builtIn: true,
    },
    {
        id: "gcse-9-1",
        kind: "letter",
        labelKey: "study.scale.gcse-9-1",
        label: "GCSE 9–1",
        ordinal: true,
        values: [
            v("9", 9), v("8", 8), v("7", 7), v("6", 6), v("5", 5),
            v("4", 4), v("3", 3), v("2", 2), v("1", 1), v("U", 0),
        ],
        builtIn: true,
    },
    {
        id: "ib-dp",
        kind: "ib",
        labelKey: "study.scale.ib-dp",
        label: "IB DP",
        ordinal: true,
        values: [v("7", 7), v("6", 6), v("5", 5), v("4", 4), v("3", 3), v("2", 2), v("1", 1)],
        builtIn: true,
    },
    {
        id: "ib-myp",
        kind: "ib",
        labelKey: "study.scale.ib-myp",
        label: "IB MYP",
        ordinal: true,
        values: [v("7", 7), v("6", 6), v("5", 5), v("4", 4), v("3", 3), v("2", 2), v("1", 1)],
        builtIn: true,
    },
    {
        id: "us-letter",
        kind: "letter",
        labelKey: "study.scale.us-letter",
        label: "美式字母等级",
        ordinal: true,
        values: [
            v("A+", 12), v("A", 11), v("A-", 10),
            v("B+", 9), v("B", 8), v("B-", 7),
            v("C+", 6), v("C", 5), v("C-", 4),
            v("D+", 3), v("D", 2), v("D-", 1), v("F", 0),
        ],
        builtIn: true,
    },
    {
        id: "sb-4",
        kind: "descriptor",
        labelKey: "study.scale.sb-4",
        label: "标准参照 4–1",
        ordinal: true,
        values: [v("4", 4), v("3", 3), v("2", 2), v("1", 1), v("NE", 0)],
        descriptors: {
            "4": { labelKey: "study.scale.sb-4.desc.4" },
            "3": { labelKey: "study.scale.sb-4.desc.3" },
            "2": { labelKey: "study.scale.sb-4.desc.2" },
            "1": { labelKey: "study.scale.sb-4.desc.1" },
            NE: { labelKey: "study.scale.sb-4.desc.ne" },
        },
        builtIn: true,
    },
    {
        id: "pass-fail",
        kind: "pass_fail",
        labelKey: "study.scale.pass-fail",
        label: "通过/不通过",
        // 状态码不是档位：P/F/I/W 不可排序，不参与趋势与均分。
        ordinal: false,
        values: [v("P"), v("F"), v("I"), v("W")],
        descriptors: {
            P: { labelKey: "study.scale.pass-fail.desc.p" },
            F: { labelKey: "study.scale.pass-fail.desc.f" },
            I: { labelKey: "study.scale.pass-fail.desc.i" },
            W: { labelKey: "study.scale.pass-fail.desc.w" },
        },
        builtIn: true,
    },
];

export const STUDY_SCALE_BY_ID: ReadonlyMap<string, StudyScale> = new Map(
    STUDY_SCALES.map((scale) => [scale.id, scale]),
);

/** 大小写/首尾空白归一，只看代码本身；中文/符号原样保留。 */
export function normalizeStudyGradeCode(code: string): string {
    return String(code ?? "").trim().replace(/[a-z]/g, (letter) => letter.toUpperCase());
}

export function findStudyScale(scaleId: string | null | undefined): StudyScale | undefined {
    const key = String(scaleId ?? "").trim();
    return key ? STUDY_SCALE_BY_ID.get(key) : undefined;
}

/** 在指定量表里找合法等级；返回内置定义（保留原 code/order）。 */
export function findStudyScaleValue(scale: StudyScale, code: string | null | undefined): StudyScaleValue | undefined {
    const target = normalizeStudyGradeCode(code ?? "");
    if (!target) return undefined;
    return scale.values.find((value) => normalizeStudyGradeCode(value.code) === target);
}

export function isStudyScaleGrade(scaleId: string | null | undefined, code: string | null | undefined): boolean {
    const scale = findStudyScale(scaleId);
    return !!scale && findStudyScaleValue(scale, code) !== undefined;
}

/**
 * 同量表档位顺序；量表未知、非 ordinal 或等级非法时返回 null。
 * 只用于排序/档位条，跨量表不比较、不换算百分比。
 */
export function studyGradeOrder(scaleId: string | null | undefined, code: string | null | undefined): number | null {
    const scale = findStudyScale(scaleId);
    if (!scale || !scale.ordinal) return null;
    const value = findStudyScaleValue(scale, code);
    return value?.order ?? null;
}

/**
 * 取描述词：内置量表走 i18n，自定义量表用 text。
 * 未配置返回 null（报告单显示「未配置描述」，不猜）。
 */
export function studyScaleDescriptor(
    scale: StudyScale,
    code: string | null | undefined,
    translate?: (key: string) => string,
): string | null {
    const value = findStudyScaleValue(scale, code);
    if (!value) return null;
    const descriptor = scale.descriptors?.[value.code];
    if (!descriptor) return null;
    if (descriptor.labelKey) return translate ? translate(descriptor.labelKey) : descriptor.labelKey;
    const text = descriptor.text?.trim();
    return text ? text : null;
}

export interface CustomStudyScaleInput {
    /** 本地 id（可带或不带 custom: 前缀）。 */
    id: string;
    kind: StudyScoreKind;
    label: string;
    values: StudyScaleValue[];
    ordinal?: boolean;
    descriptors?: Record<string, StudyScaleDescriptor>;
    boundaries?: StudyScaleBoundaries;
    gpaPoints?: Record<string, number>;
}

function assertKnownCodes(values: StudyScaleValue[], codes: string[], where: string): void {
    const known = new Set(values.map((value) => normalizeStudyGradeCode(value.code)));
    for (const code of codes) {
        if (!known.has(normalizeStudyGradeCode(code))) {
            throw new Error(`study-scale: ${where} 引用了未知等级 ${code}`);
        }
    }
}

/**
 * 自定义量表空壳：只做构造/校验，不落盘、不读设置。
 * 1.0a 用于测试与未来设置层复用；key 固定落在 custom: 命名空间。
 */
export function createCustomStudyScale(input: CustomStudyScaleInput): StudyScale {
    const rawId = String(input.id ?? "").trim();
    if (!rawId) throw new Error("study-scale: 自定义量表 id 不能为空");
    if (!STUDY_SCORE_KIND_OPTIONS.includes(input.kind)) {
        throw new Error(`study-scale: 未知评分方式 ${String(input.kind)}`);
    }
    const label = String(input.label ?? "").trim();
    if (!label) throw new Error("study-scale: 自定义量表名称不能为空");
    if (!Array.isArray(input.values) || input.values.length === 0) {
        throw new Error("study-scale: 自定义量表至少需要一个等级");
    }

    const ordinal = input.ordinal !== false;
    const codes = new Set<string>();
    const orders = new Set<number>();
    const values: StudyScaleValue[] = input.values.map((value) => {
        const code = String(value.code ?? "").trim();
        if (!code) throw new Error("study-scale: 等级代码不能为空");
        const normalized = normalizeStudyGradeCode(code);
        if (codes.has(normalized)) throw new Error(`study-scale: 等级代码重复 ${code}`);
        codes.add(normalized);
        const order = value.order;
        if (order === undefined || order === null) {
            if (ordinal) throw new Error(`study-scale: ordinal 量表缺少档位顺序 ${code}`);
            return { code };
        }
        if (!Number.isInteger(order)) throw new Error(`study-scale: 档位顺序必须是整数 ${code}`);
        if (orders.has(order)) throw new Error(`study-scale: 档位顺序重复 ${order}`);
        orders.add(order);
        return { code, order };
    });

    if (input.descriptors) assertKnownCodes(values, Object.keys(input.descriptors), "descriptors");
    if (input.boundaries) {
        assertKnownCodes(values, input.boundaries.entries.map((entry) => entry.grade), "boundaries");
        for (const entry of input.boundaries.entries) {
            if (!(entry.min >= 0 && entry.max <= 100 && entry.min <= entry.max)) {
                throw new Error(`study-scale: boundary 区间非法 ${entry.grade} ${entry.min}-${entry.max}`);
            }
        }
    }
    if (input.gpaPoints) assertKnownCodes(values, Object.keys(input.gpaPoints), "gpaPoints");

    const id = rawId.startsWith(CUSTOM_STUDY_SCALE_PREFIX)
        ? rawId
        : `${CUSTOM_STUDY_SCALE_PREFIX}${rawId}`;
    return {
        id,
        kind: input.kind,
        label,
        values,
        ordinal,
        ...(input.descriptors ? { descriptors: input.descriptors } : {}),
        ...(input.boundaries ? { boundaries: input.boundaries } : {}),
        ...(input.gpaPoints ? { gpaPoints: input.gpaPoints } : {}),
        builtIn: false,
    };
}
