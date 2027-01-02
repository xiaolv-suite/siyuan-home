import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { renderModuleSpecificSections } from "@/core/drawer-module-sections";
import { openMediaReportDialog } from "@/core/media";
import { openSubscriptionStatsDialog } from "@/core/subscription-stats-dialog";
import { BLOCK_ID_RE } from "@/core/drawer-actions";
import { readShardFresh } from "@/core/diary-envelope";
import { ensurePinyin, pinyinIndex, setPinyinDict } from "@/core/pinyin";
import { groupByExam } from "@/core/study/study-analytics";
import type { StudyScoreRow } from "@/core/study/study-domain";

/** 极简 DOM 替身：只保留 innerHTML 字符串与必要方法，用于断言「存储型数据不会变成标签」。 */
class FakeEl {
    tagName: string;
    className = "";
    id = "";
    value = "";
    disabled = false;
    selected = false;
    style: Record<string, string> = {};
    children: FakeEl[] = [];
    innerHTML = "";
    textContent = "";
    onclick: any = null;
    onchange: any = null;
    classList = { add: () => {}, remove: () => {}, contains: () => false, toggle: () => {} };
    constructor(tag = "div") {
        this.tagName = tag.toUpperCase();
    }
    appendChild(child: any) { this.children.push(child); return child; }
    append(...items: any[]) { this.children.push(...items); }
    replaceChildren(...items: any[]) { this.children = [...items]; }
    querySelector() { return new FakeEl(); }
    querySelectorAll() { return []; }
    addEventListener() {}
    removeEventListener() {}
    focus() {}
    setAttribute() {}
    removeAttribute() {}
    get isConnected() { return true; }
    closest() { return null; }
}

let created: FakeEl[] = [];

function installFakeDom() {
    created = [];
    (globalThis as any).document = {
        activeElement: null,
        createElement: (tag: string) => {
            const el = new FakeEl(tag);
            created.push(el);
            return el;
        },
        addEventListener: () => {},
        removeEventListener: () => {},
    };
}

function allHtml(): string {
    return created.map((el) => el.innerHTML).join("\n");
}

afterEach(() => {
    delete (globalThis as any).document;
});

describe("OPT-03 存储型 XSS：AV 分类值必须转义", () => {
    beforeEach(() => installFakeDom());

    it("借出记录 format 返回纯文本，由渲染层以 textContent 输出", async () => {
        const sections: any[] = [];
        await renderModuleSpecificSections({
            body: {} as any,
            active: "media",
            row: { itemID: "row-1", cells: {} },
            ref: { avId: "av-1", columns: {} },
            plugin: { settings: { dbRefs: {} } },
            t: (key) => key,
            DialogCls: class {},
            showMessageFn: vi.fn(),
            renderLedgerAllFn: (async () => ({ complete: true, rows: [] })) as any,
            cellTextFn: () => "",
            rawFromValue: (_type, value) => value,
            addRowLogSection: (async (opts: any) => { sections.push(opts); }) as any,
        });
        expect(sections).toHaveLength(1);
        const html = sections[0].format({
            date: `<img src=x onerror=alert(1)>`,
            to: `<script>alert(2)</script>`,
            back: `<svg onload=alert(3)>`,
            returned: true,
        });
        // T-P0-12：流水行渲染改为 textContent 纯文本输出，format 不再拼接 HTML 字符串
        expect(html).toContain("<img src=x onerror=alert(1)>");
        expect(html).toContain("<script>alert(2)</script>");
        expect(html).toContain("<svg onload=alert(3)>");
        expect(html).not.toContain("&lt;");
    });

    it("书影音报告：类别名与作品名都不进标签", () => {
        const evil = `<img src=x onerror="alert(1)">`;
        openMediaReportDialog({
            rows: [{
                itemID: "row-1",
                cells: {
                    "k-name": { type: "text", text: { content: evil } },
                    "k-category": { type: "select", mSelect: [{ content: evil }] },
                    "k-status": { type: "select", mSelect: [{ content: "done" }] },
                    "k-rating": { type: "number", number: { content: 5, isNotEmpty: true } },
                    "k-date": { type: "date", date: { content: Date.now(), isNotEmpty: true } },
                },
            }],
            columns: { name: "k-name", category: "k-category", status: "k-status", rating: "k-rating", date: "k-date" },
            t: (key) => key,
            DialogCls: class {
                element = new FakeEl();
                constructor() {
                    this.element.querySelector = () => new FakeEl();
                }
                destroy() {}
            } as any,
            showMessageFn: vi.fn(),
        });
        const html = allHtml();
        expect(html).not.toContain("<img");
        expect(html).toContain("&lt;img");
    });

    it("订阅统计：类别名转义", () => {
        const evil = `<img src=x onerror="alert(1)">`;
        openSubscriptionStatsDialog({
            rows: [{
                itemID: "row-1",
                cells: {
                    "k-name": { type: "text", text: { content: "会员" } },
                    "k-amount": { type: "number", number: { content: 30, isNotEmpty: true } },
                    "k-cycle": { type: "select", mSelect: [{ content: "month" }] },
                    "k-category": { type: "select", mSelect: [{ content: evil }] },
                    "k-status": { type: "select", mSelect: [{ content: "active" }] },
                },
            }],
            columns: { name: "k-name", amount: "k-amount", cycle: "k-cycle", category: "k-category", status: "k-status" },
            t: (key) => key,
            DialogCls: class {
                element = new FakeEl();
                constructor() {
                    this.element.querySelector = () => new FakeEl();
                }
                destroy() {}
            } as any,
            showMessageFn: vi.fn(),
        });
        const html = allHtml();
        expect(html).not.toContain("<img");
        // T-P2-08：统计弹窗改走懒分包并全部用 textContent 构建，恶意类别名只作为纯文本出现
        const text = created.map((el: any) => el.textContent).join("\n");
        expect(text).toContain("<img src=x onerror=\"alert(1)\">");
    });
});

describe("OPT-03 数据读取防护", () => {
    it("坏 JSON 分片：抛 [DIARY-SHARD-CORRUPT]，不返回空分片", async () => {
        const transport = { getFileText: async () => "[{broken" } as any;
        await expect(readShardFresh(transport, "/data/storage/petal/siyuan-home", "dev-1", "2026-12"))
            .rejects.toThrow(/DIARY-SHARD-CORRUPT/);
    });

    it("非数组分片：同样按损坏处理", async () => {
        const transport = { getFileText: async () => "{\"a\":1}" } as any;
        await expect(readShardFresh(transport, "/p", "dev-1", "2026-12"))
            .rejects.toThrow(/DIARY-SHARD-CORRUPT.*not a JSON array/);
    });

    it("拼音字典 fetch 超时 → 降级为空字典，不永挂", async () => {
        vi.useFakeTimers();
        try {
            setPinyinDict(null);
            (globalThis as any).location = { origin: "http://127.0.0.1:6806" };
            vi.stubGlobal("fetch", vi.fn((_url: any, init?: any) => new Promise((_resolve, reject) => {
                init?.signal?.addEventListener("abort", () => {
                    const err = new Error("aborted");
                    err.name = "AbortError";
                    reject(err);
                });
            })));
            const pending = ensurePinyin();
            await vi.advanceTimersByTimeAsync(9000);
            await pending;
            expect(pinyinIndex("小驴")).toBe("");
        } finally {
            vi.unstubAllGlobals();
            vi.useRealTimers();
            setPinyinDict(null);
        }
    });

    it("块 ID 正则：只接受 14 位时间戳-7 位字符", () => {
        expect(BLOCK_ID_RE.test("20261213103000-abcdefg")).toBe(true);
        expect(BLOCK_ID_RE.test("20261213103000-abc1234")).toBe(true);
        expect(BLOCK_ID_RE.test("' OR 1=1 --")).toBe(false);
        expect(BLOCK_ID_RE.test("20261213103000-abc")).toBe(false);
        expect(BLOCK_ID_RE.test("row-item-1")).toBe(false);
    });
});

describe("OPT-03 学业分组混合制", () => {
    const base = {
        memberAvItemId: "row-a",
        date: "2026-11-10",
        examName: "期中",
        examType: "midterm" as const,
        term: "2026-2027-1",
        scoreStatus: "taken" as const,
    };
    const percentRow = {
        ...base,
        itemID: "r-1",
        subject: "math" as const,
        score: 90,
        fullScore: 100,
        scoreKind: "percent" as const,
        grade: null,
        gradeScale: null,
        gradeLevel: null,
    } as StudyScoreRow;
    const gradeRow = {
        ...base,
        itemID: "r-2",
        subject: "english" as const,
        score: null,
        fullScore: null,
        scoreKind: "school" as const,
        grade: "A",
        gradeScale: "school-a-d",
        gradeLevel: null,
    } as StudyScoreRow;

    it("同场考试百分制 + 等级制：总分只代表百分制，mixed 标注", () => {
        const [group] = groupByExam([percentRow, gradeRow]);
        expect(group.subjectCount).toBe(2);
        expect(group.scoredCount).toBe(1);
        expect(group.gradeCount).toBe(1);
        expect(group.mixed).toBe(true);
        expect(group.totalScore).toBe(90);
        expect(group.totalFull).toBe(100);
        expect(group.averagePercent).toBe(90);
    });

    it("纯百分制/纯等级制不标 mixed", () => {
        const [onlyPercent] = groupByExam([percentRow]);
        expect(onlyPercent.mixed).toBe(false);
        expect(onlyPercent.gradeCount).toBe(0);
        const [onlyGrade] = groupByExam([gradeRow]);
        expect(onlyGrade.mixed).toBe(false);
        expect(onlyGrade.totalScore).toBeNull();
        expect(onlyGrade.gradeCount).toBe(1);
    });
});
