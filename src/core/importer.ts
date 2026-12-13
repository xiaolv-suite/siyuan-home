/**
 * CSV 批量导入映射（16 组/191 波：assets 列映射向导）。
 * 纯逻辑：CSV 行 × 列映射 → 逐行单元格值与错误报告；类型改写交由 UI 层既有 cellValue。
 * 语义：无名称的行跳过（UI05 同款）；非法数字/日期记入该行错误并剔除该单元格（不整行废弃）。
 */

import { normalizeSelectValue } from "./avcell";

export interface ImportCell {
    key: string;
    type: string;
    /** 交由 UI cellValue(type, value) 构造内核写值 */
    value: string | boolean;
}

export interface PlannedRow {
    name: string;
    cells: ImportCell[];
    /** 该行被剔除的单元格原因（行仍导入，缺列诚实缺失） */
    warnings: { key: string; message: string }[];
    /** 原始 CSV 行号（1 基，表头为第 1 行）；用于错误定位，可不填。 */
    line?: number;
}

export interface ImportPlan {
    rows: PlannedRow[];
    /** 整行跳过数（名称为空） */
    skipped: number;
}

export interface PlanImportOptions {
    /** 本地化选项标签函数：用于将 CSV 中的展示名（如“有效”）归一化为 schema 枚举键（如“valid”） */
    labelOf?: (colKey: string, opt: string) => string;
    /** 为带 schema.default 的空/未映射 select 列自动补齐默认值 */
    fillDefaults?: boolean;
    /** 无 name 列（或 name 为空）时由业务层合成行名；返回空串则按无名称跳过 */
    getName?: (row: string[], mapping: Record<number, string | undefined>) => string;
}

const DATE_RE = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/;

function normalizeDate(raw: string): string | undefined {
    const match = DATE_RE.exec(raw.trim());
    if (!match) return undefined;
    const [, yearText, monthText, dayText] = match;
    const year = Number(yearText);
    const month = Number(monthText);
    const day = Number(dayText);
    const daysInMonth = [31, year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (year < 1 || month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1]) return undefined;
    return `${yearText}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function coerce(
    type: string,
    raw: string,
    options?: string[],
    defaultOpt?: string,
    labelOfOpt?: (opt: string) => string,
    allowCustom?: boolean,
): { value?: string | boolean; error?: string } {
    const v = raw.trim();
    if (v === "—" && type !== "text") return { value: "" };
    switch (type) {
        case "number": {
            if (v === "" || v === "—") return { value: "" };
            const n = Number(v.replace(/,/g, "")); // 容忍千分位
            return Number.isFinite(n) ? { value: String(n) } : { error: `「${raw}」不是数字` };
        }
        case "date": {
            if (v === "" || v === "—") return { value: "" };
            const normalized = normalizeDate(v);
            return normalized ? { value: normalized } : { error: `「${raw}」不是有效日期` };
        }
        case "checkbox":
            if (/^(true|1|yes|y|✓|是)$/i.test(v)) return { value: true };
            if (/^(false|0|no|n|✗|否|—)$/i.test(v)) return { value: false };
            return { error: `「${raw}」不是有效的是/否值` };
        case "select": {
            if (v === "" || v === "—") return { value: defaultOpt ?? "" };
            if (!options || options.length === 0) return { value: v };
            const normalized = normalizeSelectValue(v, { options, default: defaultOpt }, {
                fallbackToDefault: false,
                // 分类类字段允许枚举外新值（内核会自动新建选项）；封闭字段仍严格。
                preserveUnknown: Boolean(allowCustom),
                labelOf: labelOfOpt,
            });
            return normalized ? { value: normalized } : { error: `「${raw}」不是该字段的有效选项` };
        }
        case "mSelect": {
            if (v === "" || v === "—") return { value: "" };
            // 多标签：中英文逗号/顿号/分号拆分，逐值归一化后去重，最后回写逗号串（写入层再拆分）。
            const tokens = Array.from(new Set(v.split(/[,，、;；]+/).map((tok) => tok.trim()).filter(Boolean)));
            if (!options || options.length === 0) return { value: tokens.join(",") };
            const out: string[] = [];
            for (const tok of tokens) {
                const normalized = normalizeSelectValue(tok, { options }, { fallbackToDefault: false, labelOf: labelOfOpt });
                if (!normalized) return { error: `「${tok}」不是该字段的有效选项` };
                if (!out.includes(normalized)) out.push(normalized);
            }
            return { value: out.join(",") };
        }
        default:
            return { value: v === "—" ? "" : raw };
    }
}

export function planImport(
    csv: string[][],
    /** CSV 列索引 → schema 列 key（undefined = 跳过该列） */
    mapping: Record<number, string | undefined>,
    schemaColumns: { key: string; type: string; options?: string[]; default?: string; allowCustom?: boolean }[],
    nameKey: string,
    opts?: PlanImportOptions,
): ImportPlan {
    const columnOf = new Map(schemaColumns.map((c) => [c.key, c]));
    const supported = new Set(["text", "number", "date", "checkbox", "select", "mSelect"]);
    const plan: ImportPlan = { rows: [], skipped: 0 };
    const dataRows = csv.slice(1);
    for (let rowIndex = 0; rowIndex < dataRows.length; rowIndex++) {
        const row = dataRows[rowIndex];
        const line = rowIndex + 2;
        const nameCell = Object.entries(mapping).find(([, key]) => key === nameKey);
        let name = nameCell ? (row[Number(nameCell[0])] ?? "").trim() : "";
        if (!name && opts?.getName) name = String(opts.getName(row, mapping) ?? "").trim();
        if (!name) { plan.skipped++; continue; }
        const cells: ImportCell[] = [];
        const warnings: { key: string; message: string }[] = [];
        const seenKeys = new Set<string>();
        const invalidSelectKeys = new Set<string>();
        for (const [idx, key] of Object.entries(mapping)) {
            if (!key || key === nameKey) continue;
            if (seenKeys.has(key)) {
                warnings.push({ key, message: "多个 CSV 列映射到同一字段，已忽略后续列" });
                continue;
            }
            seenKeys.add(key);
            const column = columnOf.get(key);
            if (!column) continue; // 映射目标不在 schema（防御：UI 只列 schema 列）
            const { type } = column;
            const raw = row[Number(idx)] ?? "";
            if (raw.trim() === "") continue;
            if (!supported.has(type)) {
                warnings.push({ key, message: "该字段类型暂不支持 CSV 导入" });
                continue;
            }
            const res = coerce(
                type,
                raw,
                column.options,
                opts?.fillDefaults ? column.default : undefined,
                opts?.labelOf ? (opt) => opts.labelOf!(column.key, opt) : undefined,
                column.allowCustom,
            );
            if (res.error) {
                if (type === "select") invalidSelectKeys.add(key);
                warnings.push({ key, message: res.error });
                continue;
            }
            if (res.value === "" && type === "select") continue;
            cells.push({ key, type, value: res.value as string | boolean });
        }
        if (opts?.fillDefaults) {
            for (const column of schemaColumns) {
                if (column.key === nameKey || column.type !== "select" || column.default === undefined) continue;
                if (invalidSelectKeys.has(column.key)) continue;
                if (!cells.some((c) => c.key === column.key)) {
                    cells.push({ key: column.key, type: "select", value: column.default });
                }
            }
        }
        plan.rows.push({ name, cells, warnings, line });
    }
    return plan;
}

const IMPORTER_ALIASES: Record<string, string[]> = {
    name: ["名称", "姓名", "标题", "物品名称", "证件名称", "合同名称", "药名", "药品名称", "书名", "车辆名称", "车名", "name", "title"],
    qty: ["数量", "库存", "库存量", "现存数量", "件数", "qty", "stock_qty"],
    stock_qty: ["数量", "库存", "库存量", "现存数量", "qty", "stock_qty"],
    expiry: ["到期日", "有效期", "过期时间", "到期时间", "截止日期", "保质期至", "有效期至", "expiry", "due"],
    due: ["到期日", "有效期", "过期时间", "到期时间", "截止日期", "expiry", "due"],
    amount: ["金额", "价格", "花费", "费用", "额度", "单价", "总价", "amount", "price", "cost"],
    note: ["备注", "说明", "详情", "notes", "note", "remark"],
    category: ["分类", "类型", "类别", "分组", "category", "type"],
    date: ["日期", "记录日期", "发生日期", "业务日期", "购买日期", "date"],
    term: ["学期", "term"],
    subject: ["学科", "科目", "subject"],
    exam_name: ["考试名称", "考试名", "场次", "卷子名称", "试卷名称", "exam_name", "exam"],
    exam_type: ["考试类型", "考试类别", "类型", "exam_type"],
    score: ["分数", "成绩", "得分", "score"],
    full_score: ["满分", "总分", "full_score", "full"],
    grade_level: ["等级", "成绩等级", "grade_level", "grade"],
    class_avg: ["班均", "班级平均", "班级均分", "class_avg"],
    class_rank: ["班排", "班级排名", "class_rank"],
    grade_rank: ["校排", "校排名", "年级排名", "grade_rank"],
    score_status: ["考试状态", "成绩状态", "状态", "score_status"],
    hw_type: ["作业类型", "类型", "hw_type"],
    hw_status: ["作业状态", "作业完成状态", "状态", "hw_status"],
    duration_min: ["用时", "用时（分钟）", "时长", "duration_min", "duration"],
    independence: ["独立性", "independence"],
    quality: ["质量", "quality"],
    location: ["存放位置", "存放地点", "位置", "地点", "存放地", "location", "store_place"],
    store_place: ["存放位置", "存放地点", "位置", "地点", "location", "store_place"],
    member: ["家庭成员", "成员", "归属人", "所属人", "联系人", "member", "owner"],
    person: ["联系人", "姓名", "往来对象", "对象", "person"],
    status: ["状态", "当前状态", "status"],
    plate: ["车牌", "车牌号", "号牌", "车牌号码", "plate", "license_plate"],
    brand_model: ["品牌型号", "品牌", "车型", "车辆型号", "车辆品牌", "型号", "brand_model", "model"],
    energy_type: ["能源类型", "能源", "动力类型", "燃油类型", "动力", "energy_type"],
    mileage: ["里程", "当前里程", "公里数", "总里程", "行驶里程", "mileage"],
    inspection_due: ["车检到期", "年检到期", "年审到期", "车检", "年检", "inspection_due"],
    insurance_due: ["车险到期", "保险到期", "车险", "insurance_due"],
    vehicle_tax_due: ["车船税到期", "车船税", "vehicle_tax_due"],
    battery_due: ["电池更换", "电池到期", "下次更换", "battery_due"],
    battery_capacity: ["电池容量", "容量", "battery_capacity"],
    purchase_date: ["购买日期", "购车日期", "购入日期", "买入日期", "purchase_date"],
    purchase_price: ["购买价格", "购车价格", "车价", "买入价", "purchase_price"],
    current_value: ["当前估值", "估值", "残值", "当前价值", "current_value"],
    insurance_company: ["保险公司", "承保公司", "投保公司", "insurance_company"],
    violations: ["违章记录", "违章", "违章处罚", "violations"],
    vin: ["车架号", "车辆识别代码", "vin"],
    color: ["颜色", "车身颜色", "外观颜色", "color"],
};

/** 从 CSV 首列表头猜测映射：支持精确列键、本地化标签以及全景常用中文别名模糊对齐 */
export function guessMapping(
    headers: string[],
    schemaColumns: { key: string; type: string; options?: string[] }[],
    labelOf: (key: string) => string,
): Record<number, string | undefined> {
    const map: Record<number, string | undefined> = {};
    for (let i = 0; i < headers.length; i++) {
        const h = headers[i].trim().toLowerCase();
        let bestKey: string | undefined;
        let bestRank = 0;
        let bestLength = 0;
        for (const column of schemaColumns) {
            const keyLower = column.key.toLowerCase();
            const labelLower = labelOf(column.key).toLowerCase();
            const aliases = (IMPORTER_ALIASES[column.key] ?? []).map((alias) => alias.toLowerCase());
            let rank = 0;
            let matchedLength = 0;
            if (keyLower === h || labelLower === h) {
                rank = 3;
                matchedLength = h.length;
            } else if (aliases.includes(h)) {
                rank = 2;
                matchedLength = h.length;
            } else {
                const contained = aliases
                    .filter((alias) => alias.length > 0 && h.includes(alias))
                    .sort((a, b) => b.length - a.length)[0];
                if (contained) {
                    rank = 1;
                    matchedLength = contained.length;
                }
            }
            if (rank > bestRank || (rank === bestRank && matchedLength > bestLength)) {
                bestKey = column.key;
                bestRank = rank;
                bestLength = matchedLength;
            }
        }
        map[i] = bestKey;
    }
    return map;
}
