import { describe, it, expect, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
    SOFTWARE_EXPORT_FILENAME,
    buildSoftwareDetailMarkdown,
    buildSoftwareListMarkdown,
    fetchGithubRepoInfo,
    findSoftwareDuplicates,
    normalizeSoftwareUrl,
    parseGithubRepo,
    querySoftwareLibrary,
    softwareItemFromFields,
    softwareItemFromRow,
    softwareItemFromRowWithFallback,
} from "@/core/software";

describe("software 领域纯函数", () => {
    it("parseGithubRepo 解析多种 GitHub 地址形态并拒绝非白名单主机", () => {
        expect(parseGithubRepo("https://github.com/Owner/Repo")).toEqual({
            owner: "Owner", repo: "Repo", fullName: "Owner/Repo", htmlUrl: "https://github.com/Owner/Repo",
        });
        expect(parseGithubRepo("https://www.github.com/owner/repo.git")).toMatchObject({ fullName: "owner/repo" });
        expect(parseGithubRepo("https://github.com/owner/repo/releases/tag/v1.0")).toMatchObject({ fullName: "owner/repo" });
        expect(parseGithubRepo("git@github.com:owner/repo.git")).toMatchObject({ fullName: "owner/repo" });
        expect(parseGithubRepo("github.com/owner/repo?tab=readme")).toMatchObject({ fullName: "owner/repo" });
        expect(parseGithubRepo("owner/repo")).toMatchObject({ fullName: "owner/repo" });
        expect(parseGithubRepo("https://gitlab.com/owner/repo")).toBeNull();
        expect(parseGithubRepo("https://evil.com/owner/repo")).toBeNull();
        expect(parseGithubRepo("https://github.com/onlyowner")).toBeNull();
        expect(parseGithubRepo("javascript:alert(1)")).toBeNull();
        expect(parseGithubRepo("../../etc/passwd")).toBeNull();
        expect(parseGithubRepo("")).toBeNull();
    });

    it("normalizeSoftwareUrl 归一同站协议/大小写/www/尾斜杠/.git 并保留查询", () => {
        expect(normalizeSoftwareUrl("https://GitHub.com/Owner/Repo.git")).toBe("github:owner/repo");
        expect(normalizeSoftwareUrl("http://www.github.com/owner/repo/")).toBe("github:owner/repo");
        expect(normalizeSoftwareUrl("github.com/owner/repo")).toBe("github:owner/repo");
        expect(normalizeSoftwareUrl("https://www.Example.com/App/")).toBe("example.com/app");
        expect(normalizeSoftwareUrl("http://example.com/App?id=1")).toBe("example.com/app?id=1");
        expect(normalizeSoftwareUrl("  ")).toBe("");
    });

    it("findSoftwareDuplicates 按规范化 URL 与 owner/repo 命中", () => {
        const existing = [
            { name: "A", url: "https://github.com/acme/shot" },
            { name: "B", url: "https://www.example.com/app/" },
        ];
        expect(findSoftwareDuplicates(existing, "https://github.com/Acme/Shot.git").map((x) => x.name)).toEqual(["A"]);
        expect(findSoftwareDuplicates(existing, "acme/shot").map((x) => x.name)).toEqual(["A"]);
        expect(findSoftwareDuplicates(existing, "http://example.com/app").map((x) => x.name)).toEqual(["B"]);
        expect(findSoftwareDuplicates(existing, "https://example.com/other")).toEqual([]);
        expect(findSoftwareDuplicates(existing, "")).toEqual([]);
    });

    it("fetchGithubRepoInfo 只请求 api.github.com 公开仓库接口，永不触网到其他主机", async () => {
        const fetchImpl = vi.fn(async () => ({
            ok: true, status: 200,
            json: async () => ({
                full_name: "owner/repo",
                html_url: "https://github.com/owner/repo",
                description: "  Fast  screenshot\ntool  ",
                license: { spdx_id: "MIT", name: "MIT License" },
                stargazers_count: 123,
            }),
        })) as any;
        const ok = await fetchGithubRepoInfo("https://github.com/owner/repo", { fetchImpl });
        expect(ok.ok).toBe(true);
        if (ok.ok) {
            expect(ok.data.summary).toBe("Fast screenshot tool");
            expect(ok.data.license).toBe("MIT");
            expect(ok.data.spdxId).toBe("MIT");
            expect(ok.data.stars).toBe(123);
            expect(ok.data.fullName).toBe("owner/repo");
        }
        expect(fetchImpl).toHaveBeenCalledTimes(1);
        expect(fetchImpl.mock.calls[0][0]).toBe("https://api.github.com/repos/owner/repo");

        // 非 GitHub 地址：不发任何请求
        const blocked = vi.fn() as any;
        expect(await fetchGithubRepoInfo("https://evil.com/owner/repo", { fetchImpl: blocked })).toEqual({ ok: false, error: "invalid" });
        expect(blocked).not.toHaveBeenCalled();

        // 404 / 403 / 500 / 网络异常分型
        const mk = (status: number, ok = false) => vi.fn(async () => ({ ok, status, json: async () => ({}) })) as any;
        expect(await fetchGithubRepoInfo("owner/repo", { fetchImpl: mk(404) })).toEqual({ ok: false, error: "notfound" });
        expect(await fetchGithubRepoInfo("owner/repo", { fetchImpl: mk(403) })).toEqual({ ok: false, error: "ratelimit" });
        expect(await fetchGithubRepoInfo("owner/repo", { fetchImpl: mk(429) })).toEqual({ ok: false, error: "ratelimit" });
        expect(await fetchGithubRepoInfo("owner/repo", { fetchImpl: mk(500) })).toEqual({ ok: false, error: "http" });
        const netErr = vi.fn(async () => { throw new Error("offline"); }) as any;
        expect(await fetchGithubRepoInfo("owner/repo", { fetchImpl: netErr })).toEqual({ ok: false, error: "network" });
        const abortErr = vi.fn(async () => { const e: any = new Error("aborted"); e.name = "AbortError"; throw e; }) as any;
        expect(await fetchGithubRepoInfo("owner/repo", { fetchImpl: abortErr })).toEqual({ ok: false, error: "timeout" });

        // NOASSERTION 回退许可证全名；异常 html_url 回退到规范仓库地址
        const fallback = vi.fn(async () => ({
            ok: true, status: 200,
            json: async () => ({
                full_name: "owner/repo",
                html_url: "javascript:alert(1)",
                description: "desc",
                license: { spdx_id: "NOASSERTION", name: "Custom License" },
            }),
        })) as any;
        const res2 = await fetchGithubRepoInfo("owner/repo", { fetchImpl: fallback });
        expect(res2.ok).toBe(true);
        if (res2.ok) {
            expect(res2.data.license).toBe("Custom License");
            expect(res2.data.htmlUrl).toBe("https://github.com/owner/repo");
        }
    });

    it("softwareItemFromRow / FromFields / FromRowWithFallback 兼容 AV 值形态", () => {
        const columns = { name: "k-name", platform: "k-plat", category: "k-cat", url: "k-url", rating: "k-rating", tags: "k-tags", usage_status: "k-use" };
        const row = {
            itemID: "row-1",
            cells: {
                "k-name": { value: { text: { content: "截图工具" } } },
                "k-plat": { value: { mSelect: [{ content: "win" }, { content: "macos" }, { content: "win" }] } },
                "k-cat": { value: { select: { content: "efficiency" } } },
                "k-url": { value: { url: { content: "https://github.com/acme/shot" } } },
                "k-rating": { value: { number: { content: 4, isNotEmpty: true } } },
                "k-tags": { value: { mSelect: [{ content: "截图" }, { content: "OCR" }] } },
                "k-use": { value: { select: { content: "primary" } } },
            },
        };
        const item = softwareItemFromRow(row, columns);
        expect(item).toMatchObject({
            itemID: "row-1",
            name: "截图工具",
            platform: ["win", "macos"],
            category: "efficiency",
            url: "https://github.com/acme/shot",
            rating: 4,
            tags: ["截图", "OCR"],
            usageStatus: "primary",
        });

        const fromFields = softwareItemFromFields({ name: "A", platform: "win, macos", rating: 9, tags: ["x", "y"] });
        expect(fromFields.platform).toEqual(["win", "macos"]);
        expect(fromFields.rating).toBe(5);
        expect(fromFields.tags).toEqual(["x", "y"]);

        const fallback = softwareItemFromRowWithFallback(
            { cells: { "k-url": { url: { content: "https://example.com/a" } } } },
            { url: "k-url", name: "k-name" },
            (cell) => (cell?.url?.content ? String(cell.url.content).toUpperCase() : ""),
        );
        expect(fallback.url).toBe("https://example.com/a");
        expect(fallback.name).toBe("");
    });

    it("querySoftwareLibrary 稳定只读检索：关键词/分类/平台/状态过滤、评分降序、分页", async () => {
        const columns = { name: "k-name", platform: "k-plat", category: "k-cat", summary: "k-sum", rating: "k-rate", usage_status: "k-use", tags: "k-tags" };
        const rows = [1, 2, 3].map((n) => ({
            itemID: `row-${n}`,
            cells: {
                "k-name": { value: { text: { content: n === 1 ? "截图工具" : n === 2 ? "笔记软件" : "音乐播放器" } } },
                "k-plat": { value: { mSelect: [{ content: n === 3 ? "web" : "win" }] } },
                "k-cat": { value: { select: { content: n === 2 ? "efficiency" : "media" } } },
                "k-sum": { value: { text: { content: n === 1 ? "快速 OCR 截图" : "听歌" } } },
                "k-rate": { value: { number: { content: n === 1 ? 5 : n === 2 ? 4 : 2, isNotEmpty: true } } },
                "k-use": { value: { select: { content: n === 3 ? "backup" : "primary" } } },
                "k-tags": { value: { mSelect: [{ content: "工具" }] } },
            },
        }));
        const all = await querySoftwareLibrary({ rows, columns });
        expect(all.total).toBe(3);
        expect(all.items.map((x) => x.name)).toEqual(["截图工具", "笔记软件", "音乐播放器"]);
        const paged = await querySoftwareLibrary({ rows, columns, limit: 1, offset: 1 });
        expect(paged.total).toBe(3);
        expect(paged.items.map((x) => x.name)).toEqual(["笔记软件"]);
        expect((await querySoftwareLibrary({ rows, columns, query: "ocr" })).items.map((x) => x.name)).toEqual(["截图工具"]);
        expect((await querySoftwareLibrary({ rows, columns, platform: "web" })).items.map((x) => x.name)).toEqual(["音乐播放器"]);
        expect((await querySoftwareLibrary({ rows, columns, category: "efficiency" })).items.map((x) => x.name)).toEqual(["笔记软件"]);
        expect((await querySoftwareLibrary({ rows, columns, usageStatus: "backup" })).items.map((x) => x.name)).toEqual(["音乐播放器"]);
        // 未配置 dbRef 时返回空结果（不触网、不抛错）
        expect(await querySoftwareLibrary({ plugin: { settings: { dbRefs: {} } } })).toEqual({ items: [], total: 0 });
    });

    it("buildSoftwareListMarkdown 输出排版精美、纯 Markdown 的《我的装机必备软件清单》", () => {
        const items = [
            softwareItemFromFields({
                name: "截图工具", platform: ["win", "macos"], category: "efficiency", url: "https://github.com/acme/shot",
                summary: "快速截图与 OCR", description: "第一行\n第二行", usage_status: "primary", billing: "free_oss",
                rating: 5, alternatives: "Snipaste", tags: ["截图", "OCR"], license: "MIT", github_repo: "acme/shot",
                detail_doc: "20261201000000-abcdefg", membership_ref: "mem-1",
            }),
            softwareItemFromFields({ name: "音乐播放器", platform: ["web"], category: "media", summary: "听歌", usage_status: "backup", billing: "subscription", rating: 3 }),
        ];
        const dict = JSON.parse(fs.readFileSync(path.resolve(__dirname, "../../public/i18n/zh-CN.json"), "utf8"));
        const t = (k: string) => dict[k] ?? k;
        const md = buildSoftwareListMarkdown(items, { generatedAt: "2027-01-02", t });
        expect(md.startsWith("# 我的装机必备软件清单")).toBe(true);
        expect(md).toContain("生成日期：2027-01-02");
        expect(md).toContain("共 2 款软件");
        expect(md).toContain("## 效率（1）");
        expect(md).toContain("## 影音（1）");
        expect(md.indexOf("截图工具")).toBeLessThan(md.indexOf("音乐播放器"));
        expect(md).toContain("### 截图工具 · ★★★★★");
        expect(md).toContain("- **适用平台**：Win、macOS");
        expect(md).toContain("- **分类**：效率");
        expect(md).toContain("- **使用状态**：主力在用");
        expect(md).toContain("- **收费与授权**：免费开源（MIT）");
        expect(md).toContain("- **官网**：<https://github.com/acme/shot>");
        expect(md).toContain("- **GitHub**：[acme/shot](https://github.com/acme/shot)");
        expect(md).toContain("- **标签**：截图、OCR");
        expect(md).toContain("[20261201000000-abcdefg](siyuan://blocks/20261201000000-abcdefg)");
        expect(md).toContain("第一行  \n第二行");
        expect(md).toContain("替代竞品");
        expect(buildSoftwareListMarkdown([])).toContain("（暂无软件记录）");
        expect(SOFTWARE_EXPORT_FILENAME).toBe("我的装机必备软件清单.md");
    });

    it("buildSoftwareDetailMarkdown 生成单款软件详情文档正文", () => {
        const md = buildSoftwareDetailMarkdown(
            { name: "截图工具", platform: ["win"], category: "efficiency", summary: "快速截图", rating: 4 },
            { generatedAt: "2027-01-02" },
        );
        expect(md).toContain("# 截图工具");
        expect(md).toContain("2027-01-02");
        expect(md).toContain("快速截图");
        expect(md).not.toContain("我的装机必备软件清单");
        expect(buildSoftwareDetailMarkdown({ name: "" }, { title: "兜底标题" })).toContain("# 兜底标题");
    });
});
