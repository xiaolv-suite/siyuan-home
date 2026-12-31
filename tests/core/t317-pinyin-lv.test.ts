import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import compactDict from "../../public/asset/pinyin-dict.json";
import {
    PINYIN_FETCH_TIMEOUT_MS,
    ensurePinyin,
    pinyinIndex,
    pinyinReady,
    searchMatch,
    setPinyinDict,
} from "@/core/pinyin";

const DICT_PATH = fileURLToPath(new URL("../../public/asset/pinyin-dict.json", import.meta.url));
const ROOT = fileURLToPath(new URL("../..", import.meta.url));

describe("T-W2-17 管家拼音薄壳 + kit 紧凑字典", () => {
    beforeEach(() => setPinyinDict(compactDict as any));
    afterEach(() => {
        setPinyinDict(null);
        vi.unstubAllGlobals();
    });

    it("字典资产为 kit 紧凑格式（v=1，s/g 对齐）且与 lock 哈希一致", () => {
        const raw = JSON.parse(readFileSync(DICT_PATH, "utf8"));
        expect(raw.v).toBe(1);
        expect(Array.isArray(raw.s)).toBe(true);
        expect(Array.isArray(raw.g)).toBe(true);
        expect(raw.s.length).toBe(raw.g.length);
        expect(raw.s.length).toBeGreaterThan(300);
        const lock = JSON.parse(readFileSync(`${ROOT}/.lv-kit.lock.json`, "utf8"));
        const hash = createHash("sha256").update(readFileSync(DICT_PATH)).digest("hex");
        expect(lock.generated["public/asset/pinyin-dict.json"]).toBe(`sha256:${hash}`);
        expect(lock.generated["src/libs/core/lv-pinyin.ts"]).toBeTruthy();
    });

    it("真实紧凑字典 golden：全拼/首字母/ü→u/多音短语", () => {
        expect(pinyinReady()).toBe(true);
        expect(pinyinIndex("小驴管家")).toBe("xiaoluguanjia|xlgj");
        expect(searchMatch("小驴管家", "xiaolu")).toBe(true);
        expect(searchMatch("小驴管家", "lv")).toBe(true);
        expect(searchMatch("小驴管家", "xlgj")).toBe(true);
        expect(pinyinIndex("银行")).toBe("yinhang|yh");
        expect(searchMatch("银行卡", "yhk")).toBe(true);
        expect(pinyinIndex("重新")).toBe("chongxin|cx");
        expect(pinyinIndex("重要")).toBe("zhongyao|zy");
        expect(pinyinIndex("身份证 id123")).toBe("shenfenzhengid123|sfzid123");
    });

    it("旧版 {汉字:[全拼,首字母]} 字典仍兼容注入", () => {
        setPinyinDict({
            小: ["xiao", "x"],
            驴: ["lv", "l"],
            管: ["guan", "g"],
            家: ["jia", "j"],
        });
        expect(pinyinIndex("小驴管家")).toBe("xiaoluguanjia|xlgj");
        expect(searchMatch("小驴", "lv")).toBe(true);
        expect(searchMatch("小浩", "xh")).toBe(false);
    });

    it("ensurePinyin 成功拉取紧凑字典后立即可用且只 fetch 一次", async () => {
        setPinyinDict(null);
        (globalThis as any).location = { origin: "http://127.0.0.1:6806" };
        const fetchMock = vi.fn(async () => ({ ok: true, json: async () => compactDict }));
        vi.stubGlobal("fetch", fetchMock);
        await ensurePinyin();
        expect(fetchMock).toHaveBeenCalledTimes(1);
        expect(String(fetchMock.mock.calls[0]?.[0])).toBe(
            "http://127.0.0.1:6806/plugins/siyuan-home/asset/pinyin-dict.json",
        );
        expect(pinyinIndex("小驴管家")).toBe("xiaoluguanjia|xlgj");
        await ensurePinyin();
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it("ensurePinyin 超时 8s 后静默降级为空字典并保持 ready，不永挂", async () => {
        vi.useFakeTimers();
        try {
            setPinyinDict(null);
            (globalThis as any).location = { origin: "http://127.0.0.1:6806" };
            const fetchMock = vi.fn((_url: any, init?: any) => new Promise((_resolve, reject) => {
                init?.signal?.addEventListener("abort", () => {
                    const err = new Error("aborted");
                    err.name = "AbortError";
                    reject(err);
                });
            }));
            vi.stubGlobal("fetch", fetchMock);
            const p1 = ensurePinyin();
            const p2 = ensurePinyin();
            expect(fetchMock).toHaveBeenCalledTimes(1);
            expect(PINYIN_FETCH_TIMEOUT_MS).toBe(8000);
            await vi.advanceTimersByTimeAsync(8000);
            await p1;
            await p2;
            expect(pinyinIndex("小驴")).toBe("");
            expect(pinyinReady()).toBe(true);
        } finally {
            vi.useRealTimers();
        }
    });

    it("迁移守卫：引擎来自共享 kit，pinyin-pro 与本地字典生成脚本已移除", () => {
        const pkg = JSON.parse(readFileSync(`${ROOT}/package.json`, "utf8"));
        expect(pkg.devDependencies?.["pinyin-pro"]).toBeUndefined();
        expect(pkg.dependencies?.["pinyin-pro"]).toBeUndefined();
        expect(existsSync(`${ROOT}/scripts/gen-pinyin-dict.mjs`)).toBe(false);
        const src = readFileSync(`${ROOT}/src/core/pinyin.ts`, "utf8");
        expect(src).toContain("@/libs/core/lv-pinyin");
        expect(src).not.toContain("indexCache");
        expect(src).not.toContain("dict[ch]");
    });
});
