/**
 * 主包轻量文本/SQL 参数守卫（T-P0-12，对齐思源 v3.9.2-beta.1 安全公告）。
 * 完整版（围栏代码保留、深度/大小限制、流水行 HTML 白名单）见 `import-sanitize.ts`。
 */
/** 单行文本：打断双花括号嵌入，转义内联 HTML 起始（单花括号由调用方转义）。 */
export function guardText(raw: unknown): string {
    return String(raw ?? "")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/\{\{|\}\}/g, (m) => `${m[0]}\u200B${m[1]}`)
        .replace(/<(?!\/?br\b)/gi, "&lt;");
}

/** 多行 Markdown 文本：打断嵌入 / 围栏与属性块，并转义内联 HTML。 */
export function guardMarkdown(raw: unknown): string {
    return String(raw ?? "")
        .replace(/[{}]/g, "$&\u200B")
        .replace(/<(?!\/?br\b)/gi, "&lt;");
}

/** 业务 SQL 嵌入参数白名单：去控制字符 / 空白 / 花括号，单引号双写，并截断长度。 */
export function sanitizeEmbedSqlParam(value: unknown, maxLen = 128): string {
    return String(value ?? "").replace(/[{}\s]/g, "").replace(/'/g, "''").slice(0, maxLen);
}
