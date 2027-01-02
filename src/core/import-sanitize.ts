/**
 * 小驴管家导入 / 迁移 / 渲染链路安全净化与上限守卫（T-P0-12，对齐思源 v3.9.2-beta.1 安全公告）：
 * - 导入/迁移文本中的 JS 查询嵌入 `{{//!js ...}}` 惰性化，其余 `{{` 打断，原始内联 HTML、callout、超级块围栏转义；
 * - 导入文本 / JSON 备份大小（8 MiB）与嵌套深度（64 层）上限；
 * - SQL 嵌入参数白名单（去控制符 / 花括号、单引号双写、长度截断），仅供业务受控嵌入使用；
 * - 台账流水行 HTML 片段白名单净化（仅保留 uiIcon 等受控标记与安全属性）。
 */

export const IMPORT_SECURITY_LIMITS = {
    maxInputChars: 8 * 1024 * 1024,
    maxNestingDepth: 64,
    maxSqlParamChars: 128,
} as const;

const VOID_TAGS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"]);

export function escapeHtml(value: unknown): string {
    return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function toInertInlineCode(text: string): string {
    const n = text.replace(/\s*\r?\n\s*/g, " ").trim();
    let f = "`";
    while (n.includes(f)) f += "`";
    const p = n.startsWith("`") || n.endsWith("`") ? " " : "";
    return `${f}${p}${n}${p}${f}`;
}

/** JS 查询嵌入 `{{//!js ...}}` → 惰性行内代码。 */
export function neutralizeJsQueryEmbeds(text: string): string {
    return !text || !text.includes("{{")
        ? text
        : text.replace(/\{\{\s*\/\/!js\b([\s\S]*?)\}\}/gi, (_m, body: string) => toInertInlineCode(`//!js${body}`));
}

/** 打断剩余双花括号（含普通查询嵌入），插零宽空格后 Lute 不再识别为嵌入。 */
export function defuseBraceEmbeds(text: string): string {
    let guard = 0;
    while (text && text.includes("{{") && guard++ < 8) text = text.replace(/\{\{/g, "{\u200B{");
    return text;
}

/** 转义原始 HTML 标签起始（`<tag`/`</tag`/`<!--` 等），保留行内代码。 */
export function escapeImportedInlineHtml(text: string): string {
    if (!text || !text.includes("<")) return text;
    return text.replace(/(`+)([\s\S]*?)\1|<(?=[A-Za-z/!?])/g, (m, fence) => (fence ? m : "&lt;"));
}

/** 引用块 callout 头标记 `> [!NOTE]` → `> \[!NOTE]`。 */
export function neutralizeCalloutSyntax(text: string): string {
    return !text || !text.includes("[!") ? text : text.replace(/^([ \t]*(?:>[ \t]*)+)\[!/gm, "$1\\[!");
}

/** 打断超级块围栏：`}}}` 插零宽空格，防止内容破坏外层超级块。 */
export function neutralizeSuperblockFences(text: string): string {
    return text ? text.replace(/\}\}\}/g, "}\u200B}}") : text;
}

/** 围栏代码块（``` / ~~~）内原样保留，仅对块外文本执行净化。 */
function mapOutsideFencedCode(text: string, fn: (chunk: string) => string): string {
    const out: string[] = [];
    let buf: string[] = [];
    let fence = "";
    let len = 0;
    const flush = () => {
        if (!buf.length) return;
        out.push(fence ? buf.join("\n") : fn(buf.join("\n")));
        buf = [];
    };
    for (const line of text.split("\n")) {
        if (!fence) {
            const m = line.match(/^ {0,3}(`{3,}|~{3,})/);
            if (m) {
                flush();
                fence = m[1]![0]!;
                len = m[1]!.length;
            }
            buf.push(line);
        } else {
            buf.push(line);
            if (new RegExp(`^ {0,3}${fence === "`" ? "`" : "~"}{${len},}\\s*$`).test(line)) {
                flush();
                fence = "";
                len = 0;
            }
        }
    }
    flush();
    return out.join("\n");
}

/** 导入 / 迁移 Markdown 统一净化。 */
export function sanitizeImportedMarkdown(text: string): string {
    return mapOutsideFencedCode(String(text ?? ""), (chunk) => {
        let o = neutralizeJsQueryEmbeds(chunk);
        o = defuseBraceEmbeds(o);
        o = escapeImportedInlineHtml(o);
        o = neutralizeCalloutSyntax(o);
        return neutralizeSuperblockFences(o);
    });
}

/** 单行短文本净化：折叠空白后走同一净化。 */
export function sanitizeImportedText(text: string): string {
    return sanitizeImportedMarkdown(String(text ?? "").replace(/\s+/g, " ").trim());
}

/** 扫描 Markdown 的括号 / HTML 标签 / 引用块嵌套深度是否超限。 */
export function exceedsMarkdownNestingDepth(text: string, maxDepth: number = IMPORT_SECURITY_LIMITS.maxNestingDepth): boolean {
    const s = String(text ?? "");
    let d = 0;
    for (const ch of s) {
        if ("([{".includes(ch)) {
            if (++d > maxDepth) return true;
        } else if (")]}".includes(ch) && d > 0) d--;
    }
    d = 0;
    for (const m of s.matchAll(/<(\/?)([A-Za-z][\w:-]*)([^<>]*)>/g)) {
        if (m[1] === "/") {
            if (d > 0) d--;
        } else if (!/\/\s*$/.test(m[3] ?? "") && !VOID_TAGS.has(m[2]!.toLowerCase())) {
            if (++d > maxDepth) return true;
        }
    }
    for (const line of s.split(/\r?\n/)) {
        const q = line.match(/^[ \t]*(?:>[ \t]*)+/);
        if (q && (q[0].match(/>/g)?.length ?? 0) > maxDepth) return true;
    }
    return false;
}

export function assertImportSizeWithinLimit(
    text: string,
    label = "导入内容",
    limits: { maxChars?: number } = {},
): void {
    const maxChars = limits.maxChars ?? IMPORT_SECURITY_LIMITS.maxInputChars;
    if (String(text ?? "").length > maxChars) {
        throw new Error(`${label}超过大小上限（最多 ${maxChars} 字符），已中止导入`);
    }
}

/** 校验导入文本大小与嵌套深度；超限直接抛错。 */
export function assertImportTextWithinLimits(
    text: string,
    label = "导入内容",
    limits: { maxChars?: number; maxDepth?: number } = {},
): void {
    const maxChars = limits.maxChars ?? IMPORT_SECURITY_LIMITS.maxInputChars;
    const maxDepth = limits.maxDepth ?? IMPORT_SECURITY_LIMITS.maxNestingDepth;
    const input = String(text ?? "");
    if (input.length > maxChars) throw new Error(`${label}超过大小上限（最多 ${maxChars} 字符），已中止导入`);
    if (exceedsMarkdownNestingDepth(input, maxDepth)) throw new Error(`${label}嵌套层级超过上限（最多 ${maxDepth} 层），已中止导入`);
}

/** 扫描 JSON 文本的对象 / 数组嵌套深度是否超限（字符串字面量内括号不计）。 */
export function exceedsJsonTextNestingDepth(raw: string, maxDepth: number = IMPORT_SECURITY_LIMITS.maxNestingDepth): boolean {
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (const ch of String(raw ?? "")) {
        if (inString) {
            if (escaped) escaped = false;
            else if (ch === "\\") escaped = true;
            else if (ch === '"') inString = false;
            continue;
        }
        if (ch === '"') inString = true;
        else if (ch === "{" || ch === "[") {
            if (++depth > maxDepth) return true;
        } else if ((ch === "}" || ch === "]") && depth > 0) depth--;
    }
    return false;
}

/** 校验导入 JSON 备份大小与嵌套深度；超限直接抛错。 */
export function assertImportJsonWithinLimits(
    raw: string,
    label = "导入数据",
    limits: { maxChars?: number; maxDepth?: number } = {},
): void {
    const maxChars = limits.maxChars ?? IMPORT_SECURITY_LIMITS.maxInputChars;
    const maxDepth = limits.maxDepth ?? IMPORT_SECURITY_LIMITS.maxNestingDepth;
    const input = String(raw ?? "");
    if (input.length > maxChars) throw new Error(`${label}超过大小上限（最多 ${maxChars} 字符），已中止导入`);
    if (exceedsJsonTextNestingDepth(input, maxDepth)) throw new Error(`${label}嵌套层级超过上限（最多 ${maxDepth} 层），已中止导入`);
}

/** 业务 SQL 嵌入参数白名单：去控制字符 / 花括号，单引号双写，并截断长度。 */
export function sanitizeEmbedSqlParam(value: unknown, maxLen: number = IMPORT_SECURITY_LIMITS.maxSqlParamChars): string {
    return String(value ?? "")
        // eslint-disable-next-line no-control-regex
        .replace(/[\u0000-\u001f\u007f{}]/g, "")
        .replace(/'/g, "''")
        .slice(0, maxLen);
}

const ROWLOG_ALLOWED_TAGS = new Set([
    "span", "b", "strong", "i", "em", "small", "code", "br",
    "svg", "path", "circle", "rect", "line", "polyline", "polygon", "g",
]);
const ROWLOG_ALLOWED_ATTRS = new Set([
    "class", "style", "viewbox", "width", "height", "fill", "stroke", "stroke-width",
    "stroke-linecap", "stroke-linejoin", "d", "cx", "cy", "r", "x", "y", "x1", "y1",
    "x2", "y2", "points", "xmlns", "aria-hidden",
]);

/**
 * 台账流水行 HTML 片段白名单净化：仅允许受控文本/排版标签与 uiIcon SVG 路径属性，
 * 移除脚本、事件处理器、链接、样式外链及一切未知标签（未知标签按纯文本转义输出）。
 */
export function sanitizeRowLogHtml(html: string): string {
    const src = String(html ?? "");
    if (!src) return "";
    const tagRe = /<\s*(\/?)\s*([A-Za-z][\w:-]*)([^<>]*?)(\/?)\s*>/g;
    let out = "";
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = tagRe.exec(src)) !== null) {
        out += escapeHtml(src.slice(last, m.index));
        last = tagRe.lastIndex;
        const closing = m[1] === "/";
        const name = m[2]!.toLowerCase();
        const rawAttrs = m[3] ?? "";
        const selfClose = m[4] === "/";
        if (!ROWLOG_ALLOWED_TAGS.has(name)) {
            out += escapeHtml(m[0]);
            continue;
        }
        if (closing) {
            out += name === "br" ? "" : `</${name}>`;
            continue;
        }
        let attrs = "";
        const attrRe = /([A-Za-z_:][-A-Za-z0-9_:.]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
        let am: RegExpExecArray | null;
        while ((am = attrRe.exec(rawAttrs)) !== null) {
            const attrName = am[1]!.toLowerCase();
            if (!ROWLOG_ALLOWED_ATTRS.has(attrName)) continue;
            const rawVal = am[2] ?? am[3] ?? am[4] ?? "";
            if (attrName === "style") {
                if (/url\s*\(|expression\s*\(|javascript:|@import|behavior\s*:/i.test(rawVal)) continue;
                if (!/^[\s\w#(),.%+\-/*:;]*$/.test(rawVal)) continue;
            }
            attrs += ` ${attrName}="${escapeHtml(rawVal)}"`;
        }
        out += `<${name}${attrs}${selfClose || name === "br" ? " /" : ""}>`;
    }
    const tail = src.slice(last);
    // 未闭合的标签起始（如 `<img src=x onerror=...` 不完整片段）同样按文本转义
    out += escapeHtml(tail);
    return out;
}
