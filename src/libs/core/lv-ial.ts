// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-ial.ts by sync-kit --emit-lock.
/**
 * 小驴全生态 · IAL 属性行纯函数原语 (core/lv-ial.ts)
 *
 * T-W2-16 Phase 2 共享原语（种子来自 core/lv-diary-envelope.ts 的 parseIalAttrMap /
 * escapeIalValue / `{: key="value" }` 序列化）：
 * 1. escapeIalValue / decodeIalEntities / parseIalAttrMap / serializeIalAttrs；
 * 2. formatIalLine / parseIalLine / isIalLine：单行 IAL `{: key="value" }` 格式化与解析；
 * 3. 两行连续 IAL 防护：hasConsecutiveIalLines / coalesceConsecutiveIalLines / appendIalLine
 *    （值内换行、引号、&、<、> 全部转义；末尾已有 IAL 时合并而不是再追加一行）。
 * 零 DOM/Node/siyuan import，无顶层副作用。
 */

/** 合法 IAL 属性名：字母开头，仅字母/数字/连字符（如 id、custom-lv-event-id）。 */
export const IAL_ATTR_NAME_REGEX = /^[a-zA-Z][a-zA-Z0-9-]*$/;

/** 单行 IAL 行（整行匹配 `{: ... }`，不允许跨行）。 */
export const IAL_LINE_REGEX = /^\{:[^\r\n]*\}$/;
const IAL_LINE_PARTS_REGEX = /^\{:([^\r\n]*)\}$/;

export type IalAttrs = Record<string, unknown>;

/** 反转义 IAL 属性值中的 4 类实体（与 escapeIalValue 对称，&amp; 必须最后解码）。 */
export function decodeIalEntities(raw: string): string {
    return String(raw ?? "")
        .replace(/&quot;/g, '"')
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
}

/**
 * 转义 IAL 属性值：换行（CR/LF/U+2028/U+2029）折叠为空格，防止值内换行注入第二行 IAL；
 * &、"、<、> 转实体，保证双引号属性与 HTML 属性语义一致且可无损往返。
 */
export function escapeIalValue(value: unknown): string {
    return String(value ?? "")
        .replace(/[\r\n\u2028\u2029]+/g, " ")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

/**
 * 解析 IAL 属性映射（种子保持 lv-diary-envelope.parseIalAttrMap 语义）：
 * - 对象输入：跳过 null/undefined，其余 String()；
 * - 字符串输入：提取 `key="value"` 并反转义 4 类实体；也接受完整 `{: ... }` 行。
 */
export function parseIalAttrMap(ial: unknown): Record<string, string> {
    if (!ial) return {};
    if (typeof ial === "object" && !Array.isArray(ial)) {
        const out: Record<string, string> = {};
        for (const [k, v] of Object.entries(ial as Record<string, unknown>)) {
            if (v !== undefined && v !== null) out[k] = String(v);
        }
        return out;
    }
    const raw = String(ial);
    const out: Record<string, string> = {};
    for (const m of raw.matchAll(/([a-zA-Z][a-zA-Z0-9-]*)="([^"]*)"/g)) {
        out[m[1]] = decodeIalEntities(m[2]);
    }
    return out;
}

function assertIalAttrName(key: string): void {
    if (!IAL_ATTR_NAME_REGEX.test(key)) {
        throw new Error(`[LV-IAL] 非法属性名 "${key}"：必须匹配 ${IAL_ATTR_NAME_REGEX.source}`);
    }
}

/** 序列化属性对（不含 `{: ... }` 外壳）：`key="escaped" ...`；跳过 null/undefined，空对象返回 ""。 */
export function serializeIalAttrs(attrs: Record<string, unknown> | null | undefined): string {
    if (!attrs || typeof attrs !== "object") return "";
    const pairs: string[] = [];
    for (const [key, value] of Object.entries(attrs)) {
        if (value === undefined || value === null) continue;
        assertIalAttrName(key);
        pairs.push(`${key}="${escapeIalValue(value)}"`);
    }
    return pairs.join(" ");
}

export interface FormatIalLineOptions {
    /** 无有效属性时返回的文本；默认 ""（不生成空 IAL 行）。 */
    emptyValue?: string;
}

/** 格式化单行 IAL：`{: key="value" ... }`；无有效属性时默认返回 ""。 */
export function formatIalLine(
    attrs: Record<string, unknown> | null | undefined,
    options: FormatIalLineOptions = {}
): string {
    const inner = serializeIalAttrs(attrs);
    if (!inner) return options.emptyValue ?? "";
    return `{: ${inner} }`;
}

/** 判断单行文本是否为 IAL 行。 */
export function isIalLine(line: unknown): boolean {
    return typeof line === "string" && IAL_LINE_REGEX.test(line.trim());
}

/** 解析单行 IAL 文本（必须整行匹配 `{: ... }`）；非 IAL 行返回 {}。 */
export function parseIalLine(line: unknown): Record<string, string> {
    if (typeof line !== "string") return {};
    const trimmed = line.trim();
    const m = trimmed.match(IAL_LINE_PARTS_REGEX);
    if (!m) return {};
    return parseIalAttrMap(m[1]);
}

/** 检测文本中是否存在两行连续 IAL（Markdown 中第二行 IAL 会脱钩/污染块属性）。 */
export function hasConsecutiveIalLines(text: unknown): boolean {
    if (typeof text !== "string" || !text) return false;
    const lines = text.split(/\r?\n/);
    for (let i = 1; i < lines.length; i++) {
        if (isIalLine(lines[i - 1]) && isIalLine(lines[i])) return true;
    }
    return false;
}

/** 把任意连续 IAL 行折叠为一行（后行同名属性覆盖前行），保留其余行与换行风格。 */
export function coalesceConsecutiveIalLines(text: string): string {
    if (typeof text !== "string" || !text || !hasConsecutiveIalLines(text)) return text;
    const eol = text.includes("\r\n") ? "\r\n" : "\n";
    const trailingEol = /\r?\n$/.test(text);
    const lines = text.split(/\r?\n/);
    if (trailingEol) lines.pop();
    const out: string[] = [];
    let i = 0;
    while (i < lines.length) {
        if (!isIalLine(lines[i])) {
            out.push(lines[i]);
            i++;
            continue;
        }
        let merged: Record<string, string> = {};
        while (i < lines.length && isIalLine(lines[i])) {
            merged = { ...merged, ...parseIalLine(lines[i]) };
            i++;
        }
        out.push(formatIalLine(merged) || "{: }");
    }
    return out.join(eol) + (trailingEol ? eol : "");
}

export interface AppendIalOptions {
    /** 同名属性是否覆盖已有值；默认 true。false 时保留已有值。 */
    overwriteExisting?: boolean;
    /** 输出行尾；缺省沿用输入中的 CRLF 或 "\n"。 */
    eol?: "\n" | "\r\n";
}

/**
 * 在块 Markdown 末尾追加 IAL 行（两行连续 IAL 防护）：
 * - 若末尾已有 IAL 行（含已有连续多行 IAL），合并到一行并保留既有属性，不产生第二行；
 * - 否则追加一行 `{: ... }`；
 * - 新属性值经 escapeIalValue，值内换行不会注入额外 IAL 行。
 */
export function appendIalLine(
    markdown: string,
    attrs: IalAttrs | string | null | undefined,
    options: AppendIalOptions = {}
): string {
    const base = typeof markdown === "string" ? markdown : "";
    const incomingRaw = typeof attrs === "string" ? parseIalAttrMap(attrs) : (attrs || {});
    const incoming: Record<string, string> = {};
    for (const [key, value] of Object.entries(incomingRaw)) {
        if (value === undefined || value === null) continue;
        assertIalAttrName(key);
        incoming[key] = String(value);
    }
    if (Object.keys(incoming).length === 0) return base;

    const eol = options.eol ?? (base.includes("\r\n") ? "\r\n" : "\n");
    const lines = base.split(/\r?\n/);
    let trailingEols = 0;
    while (lines.length > 1 && lines[lines.length - 1] === "") {
        lines.pop();
        trailingEols++;
    }

    let start = lines.length;
    while (start > 0 && isIalLine(lines[start - 1])) start--;
    const merged: Record<string, string> = {};
    if (start < lines.length) {
        for (let i = start; i < lines.length; i++) {
            Object.assign(merged, parseIalLine(lines[i]));
        }
    }
    for (const [key, value] of Object.entries(incoming)) {
        if (options.overwriteExisting === false && Object.prototype.hasOwnProperty.call(merged, key)) continue;
        merged[key] = value;
    }
    const formatted = formatIalLine(merged) || "{: }";

    if (start < lines.length) {
        lines.splice(start, lines.length - start, formatted);
    } else if (lines.length === 1 && lines[0] === "") {
        lines[0] = formatted;
        trailingEols = 0;
    } else {
        lines.push(formatted);
    }
    return lines.join(eol) + eol.repeat(trailingEols);
}
