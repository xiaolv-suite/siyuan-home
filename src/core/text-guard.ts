/**
 * 主包轻量文本/SQL 参数守卫（T-P0-12，对齐思源 v3.9.2-beta.1 安全公告）。
 * 仅保留主包同步链路需要的最小实现；完整版（围栏代码保留、深度/大小限制、流水行 HTML 白名单）见 `import-sanitize.ts`。
 */
const ZW = "\u200B";

/** 单行文本净化：JS 查询嵌入惰性化、双花括号/超级块围栏打断、内联 HTML 与 callout 转义。 */
export function guardText(raw: unknown): string {
    let s = String(raw ?? "").replace(/\s+/g, " ");
    s = s.replace(/\{\{\s*\/\/!js\b(.*?)\}\}/gis, (_m, body: string) => "`//!js " + body.trim() + "`");
    return s
        .replace(/\{(?=\{)/g, "{" + ZW)
        .replace(/<(?=[A-Za-z/!?])/g, "&lt;")
        .replace(/\}\}\}/g, "}" + ZW + "}}");
}

/** 业务 SQL 嵌入参数白名单：去控制字符 / 花括号，单引号双写，并截断长度。 */
export function sanitizeEmbedSqlParam(value: unknown, maxLen = 128): string {
    return String(value ?? "")
        // eslint-disable-next-line no-control-regex
        .replace(/[\u0000-\u001f\u007f{}]/g, "")
        .replace(/'/g, "''")
        .slice(0, maxLen);
}
