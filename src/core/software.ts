/**
 * 软件清单（software）领域纯函数：URL / GitHub owner-repo 规范化查重、显式 GitHub 简介与协议拉取（白名单）、
 * 只读检索（供 lv_home MCP 与常用轻入口免双录复用）、《我的装机必备软件清单.md》导出与详情思源文档生成。
 * 纪律：GitHub 请求只在用户显式触发时发生（默认零自动请求）；仅允许 github.com 仓库地址。
 */
import { cellContentText, selectCellContent } from "./avcell";
import { optLabel } from "./format";

export const SOFTWARE_PLATFORMS = ["win", "macos", "linux", "android", "ios", "web", "siyuan_plugin", "extension"] as const;
export const SOFTWARE_CATEGORIES = ["efficiency", "dev", "media", "reading", "security", "system", "ai", "other"] as const;
export const SOFTWARE_EXPORT_FILENAME = "我的装机必备软件清单.md";

export interface GithubRepoRef {
    owner: string;
    repo: string;
    fullName: string;
    htmlUrl: string;
}

const GITHUB_HOSTS = new Set(["github.com", "www.github.com"]);
const OWNER_RE = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;
const REPO_RE = /^[A-Za-z0-9_.-]{1,100}$/;

/** 解析 github.com 仓库 URL（或裸 owner/repo）为规范引用；非 GitHub 返回 null。 */
export function parseGithubRepo(input: string): GithubRepoRef | null {
    const raw = String(input ?? "").trim();
    if (!raw) return null;
    let path = "";
    if (/^(?:https?:\/\/|git@github\.com:|github\.com\/)/i.test(raw)) {
        let normalized = raw;
        if (/^git@github\.com:/i.test(normalized)) normalized = `https://github.com/${normalized.replace(/^git@github\.com:/i, "")}`;
        else if (/^github\.com\//i.test(normalized)) normalized = `https://${normalized}`;
        try {
            const url = new URL(normalized);
            if (url.protocol !== "http:" && url.protocol !== "https:") return null;
            if (!GITHUB_HOSTS.has(url.hostname.toLowerCase())) return null;
            path = url.pathname.replace(/^\/+/, "");
        } catch {
            return null;
        }
    } else {
        path = raw.replace(/^\/+/, "");
    }
    const segments = path.split(/[?#]/)[0].split("/").filter(Boolean);
    if (segments.length < 2) return null;
    const owner = segments[0];
    const repo = segments[1].replace(/\.git$/i, "");
    if (!OWNER_RE.test(owner) || !REPO_RE.test(repo) || repo === "." || repo === "..") return null;
    const fullName = `${owner}/${repo}`;
    return { owner, repo, fullName, htmlUrl: `https://github.com/${fullName}` };
}

/** 规范化软件地址用于查重：GitHub 归一到 `github:owner/repo`（小写），其余归一到 host+path（忽略协议、www 与尾斜杠）。 */
export function normalizeSoftwareUrl(input: string): string {
    const raw = String(input ?? "").trim();
    if (!raw) return "";
    const repo = parseGithubRepo(raw);
    if (repo) return `github:${repo.fullName.toLowerCase()}`;
    let candidate = raw;
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(candidate)) {
        if (/^[a-z0-9-]+(?:\.[a-z0-9-]+)+(?::\d+)?(?:[/?#]|$)/i.test(candidate)) candidate = `https://${candidate}`;
        else return raw.toLowerCase();
    }
    try {
        const url = new URL(candidate);
        if (url.protocol !== "http:" && url.protocol !== "https:") return raw.toLowerCase();
        const host = url.hostname.toLowerCase().replace(/^www\./, "");
        const path = url.pathname.replace(/\/+$/, "");
        const port = url.port ? `:${url.port}` : "";
        return `${host}${port}${path}${url.search}`.toLowerCase();
    } catch {
        return raw.toLowerCase();
    }
}

/** 按规范化 URL / owner/repo 找出现有重复项（大小写、协议、www、尾斜杠、.git 均视为同一软件）。 */
export function findSoftwareDuplicates<T extends { name?: string; url?: string }>(existing: readonly T[], candidateUrl: string): T[] {
    const key = normalizeSoftwareUrl(candidateUrl);
    if (!key) return [];
    return existing.filter((item) => normalizeSoftwareUrl(item.url ?? "") === key);
}

export type GithubFetchError = "invalid" | "notfound" | "ratelimit" | "network" | "timeout" | "http";

export interface GithubRepoInfo {
    fullName: string;
    htmlUrl: string;
    summary: string;
    license: string;
    spdxId: string;
    stars?: number;
}

/** 显式点击后拉取 GitHub 公开简介与协议；仅允许 github.com 仓库，不携带凭据。 */
export async function fetchGithubRepoInfo(
    input: string,
    options: { fetchImpl?: typeof fetch; timeoutMs?: number } = {},
): Promise<{ ok: true; data: GithubRepoInfo } | { ok: false; error: GithubFetchError }> {
    const repo = parseGithubRepo(input);
    if (!repo) return { ok: false, error: "invalid" };
    const fetchImpl = options.fetchImpl ?? (typeof fetch === "function" ? fetch : undefined);
    if (!fetchImpl) return { ok: false, error: "network" };
    const url = `https://api.github.com/repos/${encodeURIComponent(repo.owner)}/${encodeURIComponent(repo.repo)}`;
    const timeoutMs = Math.max(1000, Math.min(options.timeoutMs ?? 8000, 20000));
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
    try {
        const res = await fetchImpl(url, {
            method: "GET",
            headers: { Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" },
            signal: controller?.signal,
        });
        if (res.status === 404) return { ok: false, error: "notfound" };
        if (res.status === 403 || res.status === 429) return { ok: false, error: "ratelimit" };
        if (!res.ok) return { ok: false, error: "http" };
        const data: any = await res.json();
        const fullName = String(data?.full_name || repo.fullName);
        const lic = data?.license;
        const spdxId = String(lic?.spdx_id ?? "").trim();
        const license = String(
            spdxId && spdxId !== "NOASSERTION" ? spdxId : (lic?.name || ""),
        ).trim();
        const htmlUrl = String(data?.html_url || repo.htmlUrl);
        const safeHtml = /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/i.test(htmlUrl) ? htmlUrl : repo.htmlUrl;
        return {
            ok: true,
            data: {
                fullName: /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(fullName) ? fullName : repo.fullName,
                htmlUrl: safeHtml,
                summary: String(data?.description ?? "").replace(/\s+/g, " ").trim().slice(0, 300),
                license: license.slice(0, 120),
                spdxId: spdxId.slice(0, 60),
                ...(typeof data?.stargazers_count === "number" ? { stars: data.stargazers_count } : {}),
            },
        };
    } catch (e) {
        return { ok: false, error: (e as any)?.name === "AbortError" ? "timeout" : "network" };
    } finally {
        if (timer) clearTimeout(timer);
    }
}

/* ============================ 软件条目模型 ============================ */

export interface SoftwareItem {
    itemID?: string;
    name: string;
    platform: string[];
    category: string;
    url: string;
    summary: string;
    description: string;
    usageStatus: string;
    billing: string;
    rating?: number;
    alternatives: string;
    tags: string[];
    license: string;
    githubRepo: string;
    githubSummary: string;
    detailDoc: string;
    membershipRef: string;
}

function splitList(raw: unknown): string[] {
    const list = Array.isArray(raw) ? raw : typeof raw === "string" && raw.trim() ? raw.split(/[,，、;；]+/) : [];
    return Array.from(new Set(list.map((v) => String(v ?? "").trim()).filter(Boolean)));
}

function textOf(raw: unknown): string {
    return typeof raw === "string" ? raw.trim() : raw === undefined || raw === null ? "" : String(raw).trim();
}

function avCellBody(cell: any): any {
    return cell && typeof cell === "object" && cell.value && typeof cell.value === "object" ? cell.value : cell;
}

function avCellText(cell: any): string {
    const body = avCellBody(cell);
    if (!body) return "";
    const text = cellContentText(body);
    return text && text !== "—" ? text.trim() : "";
}

function avCellList(cell: any): string[] {
    const body = avCellBody(cell);
    if (!body) return [];
    if (Array.isArray(body.mSelect) && body.mSelect.length > 0) {
        return splitList(body.mSelect.map((o: any) => o?.content).filter(Boolean));
    }
    const single = selectCellContent(body);
    if (single) return [single];
    return splitList(avCellText(cell));
}

function avCellNumber(cell: any): number | undefined {
    const body = avCellBody(cell);
    if (!body) return undefined;
    const raw = body.number?.content;
    if (raw === undefined || raw === null || body.number?.isNotEmpty === false) return undefined;
    const num = Number(raw);
    return Number.isFinite(num) ? num : undefined;
}

export function softwareItemFromFields(fields: Record<string, unknown>): SoftwareItem {
    const ratingRaw = fields.rating;
    const rating = ratingRaw === undefined || ratingRaw === null || ratingRaw === "" ? undefined : Number(ratingRaw);
    return {
        name: textOf(fields.name),
        platform: splitList(fields.platform),
        category: textOf(fields.category),
        url: textOf(fields.url),
        summary: textOf(fields.summary),
        description: textOf(fields.description),
        usageStatus: textOf(fields.usage_status),
        billing: textOf(fields.billing),
        ...(rating !== undefined && Number.isFinite(rating) ? { rating: Math.min(5, Math.max(1, rating)) } : {}),
        alternatives: textOf(fields.alternatives),
        tags: splitList(fields.tags),
        license: textOf(fields.license),
        githubRepo: textOf(fields.github_repo),
        githubSummary: textOf(fields.github_summary),
        detailDoc: textOf(fields.detail_doc),
        membershipRef: textOf(fields.membership_ref),
    };
}

/** 从 AV 行（cells 以 keyID 为键）提取软件条目；兼容单元格外层 `{value}` 与裸值。 */
export function softwareItemFromRow(row: any, columns?: Record<string, string>): SoftwareItem {
    const cells = row?.cells ?? {};
    const cell = (key: string) => (columns?.[key] ? cells[columns[key]] : undefined);
    const rating = avCellNumber(cell("rating"));
    return {
        itemID: typeof row?.itemID === "string" ? row.itemID : typeof row?.id === "string" ? row.id : undefined,
        name: avCellText(cell("name")),
        platform: avCellList(cell("platform")),
        category: avCellText(cell("category")),
        url: avCellText(cell("url")),
        summary: avCellText(cell("summary")),
        description: avCellText(cell("description")),
        usageStatus: avCellText(cell("usage_status")),
        billing: avCellText(cell("billing")),
        ...(rating !== undefined ? { rating } : {}),
        alternatives: avCellText(cell("alternatives")),
        tags: avCellList(cell("tags")),
        license: avCellText(cell("license")),
        githubRepo: avCellText(cell("github_repo")),
        githubSummary: avCellText(cell("github_summary")),
        detailDoc: avCellText(cell("detail_doc")),
        membershipRef: avCellText(cell("membership_ref")),
    };
}

export interface SoftwareQueryParams {
    plugin?: any;
    rows?: any[];
    columns?: Record<string, string>;
    query?: string;
    category?: string;
    platform?: string;
    usageStatus?: string;
    limit?: number;
    offset?: number;
}

export interface SoftwareQueryResult {
    items: SoftwareItem[];
    total: number;
}

/**
 * 稳定只读检索入口（常用轻入口 / lv_home MCP 共用语义）：按关键词、分类、平台、使用状态过滤，
 * 不写入任何数据；可按 plugin.settings.dbRefs.software 现读 AV 或直接传入已读行。
 */
export async function querySoftwareLibrary(params: SoftwareQueryParams): Promise<SoftwareQueryResult> {
    let rows = params.rows;
    let columns = params.columns;
    if (!rows) {
        const ref = params.plugin?.settings?.dbRefs?.software;
        if (!ref?.avId) return { items: [], total: 0 };
        const { renderLedger } = await import("./siyuan");
        const res = await renderLedger(ref.avId);
        rows = res.rows ?? [];
        columns = columns ?? ref.columns;
    }
    const q = String(params.query ?? "").trim().toLowerCase();
    const category = String(params.category ?? "").trim();
    const platform = String(params.platform ?? "").trim();
    const usageStatus = String(params.usageStatus ?? "").trim();
    const all = rows
        .map((row) => softwareItemFromRow(row, columns))
        .filter((item) => {
            if (category && item.category !== category) return false;
            if (platform && !item.platform.includes(platform)) return false;
            if (usageStatus && item.usageStatus !== usageStatus) return false;
            if (!q) return true;
            const hay = [
                item.name, item.summary, item.description, item.alternatives,
                item.tags.join(" "), item.githubRepo, item.license,
                item.platform.join(" "),
            ].join("\n").toLowerCase();
            return hay.includes(q);
        })
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || a.name.localeCompare(b.name));
    const offset = Math.max(0, Math.floor(Number(params.offset) || 0));
    const limit = Math.max(1, Math.min(50, Math.floor(Number(params.limit) || 20)));
    return { items: all.slice(offset, offset + limit), total: all.length };
}

/* ============================ Markdown 导出与详情文档 ============================ */

type Tr = (key: string, fallback: string) => string;

function makeTr(t?: (k: string) => string): Tr {
    return (key, fallback) => {
        if (!t) return fallback;
        try {
            const value = t(key);
            return typeof value === "string" && value && value !== key ? value : fallback;
        } catch {
            return fallback;
        }
    };
}

function mdEscapeLine(text: string): string {
    return String(text ?? "").replace(/\s+/g, " ").replace(/([\\`*_{}[\]()#+\-!|>])/g, "\\$1").trim();
}

function mdParagraph(text: string): string {
    return String(text ?? "").replace(/\r\n?/g, "\n").split("\n").map((line) => line.trim()).filter(Boolean).join("  \n");
}

function renderSoftwareEntry(item: SoftwareItem, tr: Tr, t?: (k: string) => string): string[] {
    const lines: string[] = [];
    const stars = item.rating ? ` · ${"★".repeat(Math.round(item.rating))}` : "";
    lines.push(`### ${mdEscapeLine(item.name || "—")}${stars}`, "");
    const label = (key: string, fallback: string) => tr(key, fallback);
    const opt = (key: string, value: string) => (t ? optLabel(t, key, value) : value);
    const optText = (key: string, values: string[]) => (t ? values.map((v) => optLabel(t, key, v)).join("、") : values.join("、"));
    if (item.platform.length) lines.push(`- **${label("software.mdSectionPlatforms", "适用平台")}**：${optText("platform", item.platform)}`);
    if (item.category) lines.push(`- **${label("software.mdSectionCategory", "分类")}**：${opt("category", item.category)}`);
    if (item.usageStatus) lines.push(`- **${label("software.mdSectionUsage", "使用状态")}**：${opt("usage_status", item.usageStatus)}`);
    if (item.billing) {
        const lic = item.license ? `（${item.license}）` : "";
        lines.push(`- **${label("software.mdSectionBilling", "收费与授权")}**：${opt("billing", item.billing)}${lic}`);
    } else if (item.license) {
        lines.push(`- **${label("software.mdSectionLicense", "开源协议")}**：${item.license}`);
    }
    if (item.url) lines.push(`- **${label("software.mdSectionUrl", "官网")}**：<${item.url.replace(/[<>]/g, "")}>`);
    if (item.githubRepo) {
        const repoUrl = `https://github.com/${item.githubRepo.replace(/[^A-Za-z0-9_./-]/g, "")}`;
        lines.push(`- **${label("software.mdSectionGithub", "GitHub")}**：[${item.githubRepo}](${repoUrl})`);
    }
    if (item.tags.length) lines.push(`- **${label("software.mdSectionTags", "标签")}**：${item.tags.map((tag) => mdEscapeLine(tag)).join("、")}`);
    if (item.detailDoc) lines.push(`- **${label("software.mdSectionDetailDoc", "详情文档")}**：[${item.detailDoc}](siyuan://blocks/${item.detailDoc})`);
    if (item.membershipRef) lines.push(`- **${label("software.mdSectionSubscription", "订阅续费")}**：${mdEscapeLine(item.membershipRef)}`);
    lines.push("");
    const summary = item.summary || item.githubSummary;
    if (summary) lines.push(`**${label("software.mdSectionSummary", "核心功能")}**：${mdParagraph(summary)}`, "");
    if (item.description) lines.push(`**${label("software.mdSectionDescription", "详细介绍")}**：`, "", mdParagraph(item.description), "");
    if (item.alternatives) lines.push(`**${label("software.mdSectionAlternatives", "替代竞品")}**：${mdParagraph(item.alternatives)}`, "");
    lines.push("---", "");
    return lines;
}

/** 生成排版精美的纯 Markdown《我的装机必备软件清单》（按分类分组、评分降序）。 */
export function buildSoftwareListMarkdown(
    items: readonly SoftwareItem[],
    options: { title?: string; generatedAt?: string; t?: (k: string) => string } = {},
): string {
    const tr = makeTr(options.t);
    const title = options.title || tr("software.mdTitle", "我的装机必备软件清单");
    const generatedAt = options.generatedAt || "";
    const lines: string[] = [`# ${title}`, ""];
    const meta = [
        generatedAt ? `${tr("software.mdGeneratedAt", "生成日期")}：${generatedAt}` : "",
        tr("software.mdCount", `共 ${items.length} 款软件`).replace("${n}", String(items.length)),
    ].filter(Boolean).join(" · ");
    lines.push(`> ${meta}`, "");
    if (items.length === 0) {
        lines.push(tr("software.mdEmpty", "（暂无软件记录）"), "");
        return lines.join("\n").trimEnd() + "\n";
    }
    const categoryOrder = [...SOFTWARE_CATEGORIES] as string[];
    const groups = new Map<string, SoftwareItem[]>();
    for (const item of items) {
        const cat = item.category || "other";
        if (!groups.has(cat)) groups.set(cat, []);
        groups.get(cat)!.push(item);
    }
    const ordered = [...groups.keys()].sort((a, b) => {
        const ia = categoryOrder.indexOf(a);
        const ib = categoryOrder.indexOf(b);
        return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || a.localeCompare(b);
    });
    for (const cat of ordered) {
        const list = (groups.get(cat) ?? []).slice().sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0) || a.name.localeCompare(b.name));
        const catLabel = options.t ? optLabel(options.t, "category", cat) : cat;
        lines.push(`## ${catLabel}（${list.length}）`, "");
        for (const item of list) {
            lines.push(...renderSoftwareEntry(item, tr, options.t));
        }
    }
    return lines.join("\n").trimEnd() + "\n";
}

/** 单款软件详情思源文档正文。 */
export function buildSoftwareDetailMarkdown(
    fields: Record<string, unknown>,
    options: { title?: string; t?: (k: string) => string; generatedAt?: string } = {},
): string {
    const tr = makeTr(options.t);
    const item = softwareItemFromFields(fields);
    const heading = options.title || item.name || tr("software.mdTitle", "我的装机必备软件清单");
    const lines = [`# ${heading}`, ""];
    if (options.generatedAt) lines.push(`> ${tr("software.mdGeneratedAt", "生成日期")}：${options.generatedAt}`, "");
    lines.push(...renderSoftwareEntry({ ...item, name: item.name || heading }, tr, options.t));
    return lines.join("\n").trimEnd() + "\n";
}

/** 按当前表单生成详情思源文档并返回 docId（调用方回写 detail_doc 列）。 */
export async function createSoftwareDetailDoc(options: {
    plugin: any;
    ref?: { notebook?: string; docId?: string; columns?: Record<string, string> };
    fields: Record<string, unknown>;
    t: (k: string) => string;
    generatedAt?: string;
}): Promise<{ docId: string; hpath: string; title: string }> {
    const { plugin, fields, t } = options;
    if (plugin?.runtime?.guestModeActive) throw new Error(t("guest.writeBlocked"));
    const name = String(fields.name ?? "").trim();
    if (!name) throw new Error(t("software.createDetailDocNameRequired"));
    const ref = options.ref ?? plugin?.settings?.dbRefs?.software;
    let notebook = String(ref?.notebook ?? "").trim();
    if (!notebook && ref?.docId) {
        const { queryDocBox } = await import("./sql-coalescer");
        notebook = (await queryDocBox(ref.docId)) || "";
    }
    if (!notebook) throw new Error("software detail doc: notebook not found");
    const { createDocWithMd } = await import("./siyuan");
    const { sanitizeDocTitle } = await import("./templates");
    const title = sanitizeDocTitle(`${name} · 软件详情`);
    const root = String(plugin?.settings?.rootPath || "/02-小驴管家").trim().replace(/\/+$/, "");
    const hpath = `${root}/02-财务与保障/软件详情/${title}`;
    const markdown = buildSoftwareDetailMarkdown(fields, { title: name, t, generatedAt: options.generatedAt });
    const docId = String(await createDocWithMd(notebook, hpath, markdown));
    return { docId, hpath, title };
}

/** 订阅型软件一键创建 memberships 续费行并返回行 ID（写入 software.membership_ref）。 */
export async function linkSoftwareToMembership(options: {
    plugin: any;
    fields: Record<string, unknown>;
    t: (k: string) => string;
}): Promise<{ ok: true; membershipId: string; name: string } | { ok: false; error: string }> {
    const { plugin, fields, t } = options;
    if (plugin?.runtime?.guestModeActive) return { ok: false, error: t("guest.writeBlocked") };
    const memRef = plugin?.settings?.dbRefs?.memberships;
    if (!memRef?.avId || !memRef.columns) return { ok: false, error: t("software.linkMembershipNoModule") };
    const name = String(fields.name ?? "").trim();
    if (!name) return { ok: false, error: t("software.createDetailDocNameRequired") };
    const cols = memRef.columns as Record<string, string>;
    const { addDetachedRow, setCellResilient } = await import("./siyuan");
    const { selectCellValue } = await import("./avcell");
    const title = `${name} ${t("software.linkMembershipTitleSuffix")}`.trim();
    const itemID = await addDetachedRow(memRef.avId, title);
    const write = async (key: string, value: unknown) => {
        if (!cols[key]) return;
        await setCellResilient({
            avID: memRef.avId,
            keyID: cols[key],
            itemID,
            value,
            plugin,
            moduleId: "memberships",
            colKey: key,
            ref: memRef,
            requestOptions: { idempotencyKey: `software-membership:${itemID}:${key}` },
        });
    };
    await write("name", { type: "text", text: { content: title } });
    await write("category", selectCellValue("subscription"));
    const noteParts = [String(fields.summary ?? "").trim(), String(fields.url ?? "").trim()].filter(Boolean);
    if (noteParts.length) await write("note", { type: "text", text: { content: `软件清单联动：${noteParts.join(" · ")}` } });
    await write("auto_renew", { type: "checkbox", checkbox: { checked: true } });
    return { ok: true, membershipId: itemID, name: title };
}

/** 导出用：把 ctx.cellTextFn 渲染的行转成软件条目，保留 mSelect/URL 原值便于链接与标签。 */
export function softwareItemFromRowWithFallback(row: any, columns: Record<string, string> | undefined, cellText: (cell: any, key?: string, raw?: boolean) => string): SoftwareItem {
    const item = softwareItemFromRow(row, columns);
    if (!columns) return item;
    const cell = (key: string) => (columns[key] ? row?.cells?.[columns[key]] : undefined);
    const text = (key: string, current: string) => current || (cell(key) ? cellText(cell(key), key, true) : "");
    return {
        ...item,
        name: text("name", item.name),
        category: text("category", item.category),
        url: item.url || (cell("url")?.url?.content ?? ""),
        summary: text("summary", item.summary),
        description: text("description", item.description),
        usageStatus: text("usage_status", item.usageStatus),
        billing: text("billing", item.billing),
        alternatives: text("alternatives", item.alternatives),
        license: text("license", item.license),
        githubRepo: text("github_repo", item.githubRepo),
        githubSummary: text("github_summary", item.githubSummary),
        detailDoc: text("detail_doc", item.detailDoc),
        membershipRef: text("membership_ref", item.membershipRef),
    };
}
