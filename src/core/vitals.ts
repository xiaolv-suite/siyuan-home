/**
 * 家庭健康生理指标趋势（314 波，G5）：
 * 血压（收缩压/舒张压）、空腹/餐后血糖、心率等健康读数的时间序列汇总与异常分级。
 * 纯函数，无网络，100% 可单元测试。
 */

export type VitalType = "bp" | "bg" | "hr" | "weight" | "temp";

export interface VitalReading {
    date: string;
    type: VitalType;
    /** 血压：收缩压（高压）；血糖/心率/体重/体温：具体数值 */
    val1: number;
    /** 血压：舒张压（低压）；血糖：餐前/餐后标记（0=空腹/1=餐后2h）；心率不填 */
    val2?: number;
    /** 血压读数可同时附带心率（快速体征一次录入） */
    pulse?: number;
    at?: string;
    time?: string;
    note?: string;
}

export interface VitalAssessment {
    level: "normal" | "elevated" | "high" | "low";
    label: string;
    isAbnormal: boolean;
}

export interface VitalSummary {
    type: VitalType;
    total: number;
    latest?: VitalReading;
    latestAssessment?: VitalAssessment;
    avg1: number;
    avg2?: number;
    min1: number;
    max1: number;
    abnormalCount: number;
}

/** 血压判定（依据中国高血压防治指南标准：收缩压 <120 且 舒张压 <80 正常；≥140 或 ≥90 高血压） */
export function assessBloodPressure(systolic: number, diastolic: number): VitalAssessment {
    if (!Number.isFinite(systolic) || !Number.isFinite(diastolic)) {
        return { level: "normal", label: "未知", isAbnormal: false };
    }
    if (systolic >= 140 || diastolic >= 90) {
        return { level: "high", label: "高血压（≥140/90）", isAbnormal: true };
    }
    if (systolic >= 120 || diastolic >= 80) {
        return { level: "elevated", label: "正常高值（120-139/80-89）", isAbnormal: false };
    }
    if (systolic < 90 || diastolic < 60) {
        return { level: "low", label: "偏低（<90/60）", isAbnormal: true };
    }
    return { level: "normal", label: "正常（<120/80）", isAbnormal: false };
}

/** 血糖判定（空腹 3.9-6.1 正常，≥7.0 偏高；餐后 3.9-7.8 正常，≥11.1 偏高） */
export function assessBloodGlucose(value: number, isPostMeal = false): VitalAssessment {
    if (!Number.isFinite(value)) return { level: "normal", label: "未知", isAbnormal: false };
    if (value < 3.9) return { level: "low", label: "偏低（<3.9）", isAbnormal: true };
    if (!isPostMeal) {
        if (value >= 7.0) return { level: "high", label: "空腹偏高（≥7.0）", isAbnormal: true };
        if (value > 6.1) return { level: "elevated", label: "空腹受损（6.1-6.9）", isAbnormal: false };
        return { level: "normal", label: "空腹正常（3.9-6.1）", isAbnormal: false };
    }
    if (value >= 11.1) return { level: "high", label: "餐后偏高（≥11.1）", isAbnormal: true };
    if (value > 7.8) return { level: "elevated", label: "糖耐量受损（7.8-11.0）", isAbnormal: false };
    return { level: "normal", label: "餐后正常（3.9-7.8）", isAbnormal: false };
}

/** 体温判定（腋温 36.0-37.2 正常，37.3-38.0 低热，38.1-39.0 中度发热，>39.0 高热） */
export function assessTemperature(value: number): VitalAssessment {
    if (!Number.isFinite(value)) return { level: "normal", label: "未知", isAbnormal: false };
    if (value < 36.0) return { level: "low", label: "体温偏低（<36.0°C）", isAbnormal: true };
    if (value > 39.0) return { level: "high", label: "高热（>39.0°C）", isAbnormal: true };
    if (value >= 38.1) return { level: "high", label: "发热（38.1-39.0°C）", isAbnormal: true };
    if (value >= 37.3) return { level: "elevated", label: "低热（37.3-38.0°C）", isAbnormal: true };
    return { level: "normal", label: "正常（36.0-37.2°C）", isAbnormal: false };
}

/** 单次读数评定 */
export function assessReading(r: VitalReading): VitalAssessment {
    if (r.type === "bp") return assessBloodPressure(r.val1, r.val2 ?? 80);
    if (r.type === "bg") return assessBloodGlucose(r.val1, r.val2 === 1);
    if (r.type === "temp") return assessTemperature(r.val1);
    // 心率（60-100 次/分正常）
    if (r.val1 < 60) return { level: "low", label: "心动过缓（<60）", isAbnormal: true };
    if (r.val1 > 100) return { level: "high", label: "心动过速（>100）", isAbnormal: true };
    return { level: "normal", label: "正常（60-100）", isAbnormal: false };
}

/** 汇总某类型的历史趋势（按日期升序） */
export function summarizeVitals(readings: VitalReading[], type: VitalType): VitalSummary {
    const list = (readings ?? [])
        .filter((r) => r && r.type === type && Number.isFinite(r.val1) && r.val1 > 0)
        .sort((a, b) => a.date.localeCompare(b.date) || (a.at ?? "").localeCompare(b.at ?? ""));

    if (list.length === 0) {
        return { type, total: 0, avg1: 0, min1: 0, max1: 0, abnormalCount: 0 };
    }

    const val1s = list.map((r) => r.val1);
    const sum1 = val1s.reduce((s, v) => s + v, 0);
    const avg1 = Math.round((sum1 / list.length) * 10) / 10;
    const min1 = Math.min(...val1s);
    const max1 = Math.max(...val1s);

    let avg2: number | undefined;
    if (type === "bp") {
        const val2s = list.map((r) => r.val2 ?? 0).filter((v) => v > 0);
        if (val2s.length > 0) {
            avg2 = Math.round((val2s.reduce((s, v) => s + v, 0) / val2s.length) * 10) / 10;
        }
    }

    let abnormalCount = 0;
    for (const r of list) {
        if (assessReading(r).isAbnormal) abnormalCount++;
    }

    const latest = list[list.length - 1];
    return {
        type,
        total: list.length,
        latest,
        latestAssessment: latest ? assessReading(latest) : undefined,
        avg1,
        avg2,
        min1,
        max1,
        abnormalCount,
    };
}

/** 格式化指标简报为文本 */
export function formatVitalsReportText(summary: VitalSummary): string {
    const typeLabel = summary.type === "bp" ? "血压" : summary.type === "bg" ? "血糖" : "心率";
    const unit = summary.type === "bp" ? "mmHg" : summary.type === "bg" ? "mmol/L" : "bpm";

    if (summary.total === 0) return `暂无${typeLabel}记录。`;

    const lines: string[] = [
        `💓 家庭${typeLabel}监测趋势简报（${summary.total} 次读数）`,
    ];
    if (summary.latest) {
        const valStr = summary.avg2 !== undefined ? `${summary.latest.val1}/${summary.latest.val2}` : String(summary.latest.val1);
        lines.push(`最新读数：${summary.latest.date} · ${valStr} ${unit}（${summary.latestAssessment?.label ?? "—"}）`);
    }
    const avgStr = summary.avg2 !== undefined ? `${summary.avg1}/${summary.avg2}` : String(summary.avg1);
    lines.push(`平均水平：${avgStr} ${unit}`);
    lines.push(`读数区间：${summary.min1} ~ ${summary.max1} ${unit}`);
    if (summary.abnormalCount > 0) {
        lines.push(`⚠️ 异常读数：${summary.abnormalCount} 次，请持续关注`);
    } else {
        lines.push("🟢 所有读数均处于平稳范围");
    }
    return lines.join("\n");
}

/** 所有体征类型（导出/归档五类全含） */
export const VITAL_TYPES: readonly VitalType[] = ["bp", "bg", "hr", "weight", "temp"];
const VITAL_TYPE_SET = new Set<string>(VITAL_TYPES);

const VITAL_TYPE_LABEL_KEYS: Record<VitalType, string> = {
    bp: "ledger.vitalBp",
    bg: "ledger.vitalBg",
    hr: "ledger.vitalHr",
    weight: "ledger.vitalWeight",
    temp: "ledger.vitalTemp",
};
const VITAL_TYPE_UNITS: Record<VitalType, string> = {
    bp: "mmHg",
    bg: "mmol/L",
    hr: "bpm",
    weight: "kg",
    temp: "°C",
};

function finiteNumber(value: unknown): number | undefined {
    const n = typeof value === "string" && value.trim() !== "" ? Number(value) : value;
    return typeof n === "number" && Number.isFinite(n) ? n : undefined;
}

/**
 * 读取 rowlog 里的体征条目并归一（不修改入参）：
 * 兼容新格式 { date, type, val1, val2, pulse, note } 与旧 v0.5.184 的
 * { cost/liters, systolic/diastolic, glucose/glucoseTiming } 旧键，坏条目返回 null（不炸导出）。
 */
export function normalizeVitalReading(raw: unknown): VitalReading | null {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    const entry = raw as Record<string, unknown>;
    const date = typeof entry.date === "string" ? entry.date.trim() : "";
    if (!date) return null;
    let type = typeof entry.type === "string" ? entry.type : "";
    let val1 = finiteNumber(entry.val1);
    let val2 = finiteNumber(entry.val2);
    if (!type) {
        const systolic = finiteNumber(entry.systolic);
        const diastolic = finiteNumber(entry.diastolic);
        const glucose = finiteNumber(entry.glucose);
        if (systolic !== undefined) {
            type = "bp";
            val1 = systolic;
            if (diastolic !== undefined) val2 = diastolic;
        } else if (glucose !== undefined) {
            type = "bg";
            val1 = glucose;
            val2 = entry.glucoseTiming === "postprandial" ? 1 : 0;
        } else if (finiteNumber(entry.weight) !== undefined) {
            type = "weight";
            val1 = finiteNumber(entry.weight);
        } else if (finiteNumber(entry.temperature) !== undefined) {
            type = "temp";
            val1 = finiteNumber(entry.temperature);
        }
    }
    if (!VITAL_TYPE_SET.has(type) || val1 === undefined || val1 <= 0) return null;
    const pulse = finiteNumber(entry.pulse);
    return {
        date,
        type: type as VitalType,
        val1,
        ...(val2 !== undefined ? { val2 } : {}),
        ...(pulse !== undefined && pulse > 0 ? { pulse } : {}),
        ...(typeof entry.at === "string" ? { at: entry.at } : {}),
        ...(typeof entry.time === "string" ? { time: entry.time } : {}),
        ...(typeof entry.note === "string" ? { note: entry.note } : {}),
    };
}

export interface VitalFormatOptions {
    t?: (key: string) => string;
    /** 默认脱敏：只保留日期/类型，读数、心率、备注一律遮盖；true 才按原值输出 */
    includeDetails?: boolean;
}

/**
 * 把一条体征读数格式化为单行文本（CSV/归档/摘要共用）；脱敏由调用方以 includeDetails 控制。
 * 例：2026-12-01 血压 130/85 mmHg；2026-12-02 体温 36.5 °C。
 */
export function formatVitalReadingText(reading: VitalReading, options: VitalFormatOptions = {}): string {
    const { t, includeDetails = false } = options;
    const tr = (key: string, fallback: string) => {
        const val = t?.(key);
        return val && val !== key ? val : fallback;
    };
    const typeLabel = tr(VITAL_TYPE_LABEL_KEYS[reading.type], reading.type);
    const head = `${reading.date} ${typeLabel}`;
    if (!includeDetails) {
        const masked = tr("privacy.exportMasked", "Hidden");
        return `${head} ${masked}`;
    }
    const unit = VITAL_TYPE_UNITS[reading.type];
    let value = "";
    if (reading.type === "bp") {
        value = reading.val2 !== undefined && reading.val2 > 0 ? `${reading.val1}/${reading.val2}` : String(reading.val1);
    } else if (reading.type === "bg") {
        value = String(reading.val1);
    } else {
        value = String(reading.val1);
    }
    let line = `${head} ${value} ${unit}`;
    if (reading.type === "bg" && reading.val2 !== undefined) {
        const timing = reading.val2 === 1 ? tr("vitals.postMeal", "post-meal") : tr("vitals.fasting", "fasting");
        line += ` (${timing})`;
    }
    if (reading.pulse !== undefined && reading.pulse > 0) {
        line += ` (${tr("vitals.pulse", "pulse")} ${reading.pulse} bpm)`;
    }
    if (reading.note && reading.note.trim()) line += ` - ${reading.note.trim()}`;
    return line;
}

/** 时间感知智能解析默认健康测量成员（晨起长辈、晚间孩子、日常本人） */
export function resolveDefaultVitalMember(members: any[], hour = new Date().getHours()): string {
    if (!members || members.length === 0) return "";
    const linked = members.filter((m) => !!m.avItemId);
    const pool = linked.length > 0 ? linked : members;

    // 1. 晨起时段（06:00 - 10:59）：长辈晨间测血压/空腹血糖最为普遍
    if (hour >= 6 && hour < 11) {
        const elder = pool.find((m) => m.role === "elder" || m.role === "partner");
        if (elder) return elder.avItemId || elder.id;
    }
    // 2. 晚间时段（19:00 - 23:00）：少儿测体温或睡前打卡
    if (hour >= 19 && hour <= 23) {
        const child = pool.find((m) => m.role === "child");
        if (child) return child.avItemId || child.id;
    }
    // 3. 默认优先本人或首个有效成员
    const self = pool.find((m) => m.role === "self");
    return self?.avItemId || self?.id || pool[0]?.avItemId || pool[0]?.id || "";
}
