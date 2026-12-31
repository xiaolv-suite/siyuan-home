/**
 * 拼音检索（T-W2-17：引擎迁至共享 lv-kit `core/lv-pinyin`，管家仅保留字典按需加载薄壳）：
 * 字典由 kit sync-kit 投射到 `public/asset/pinyin-dict.json`（紧凑格式），构建时复制为
 * `asset/pinyin-dict.json`，运行时首次检索按需 fetch 一次并缓存——不打入 bundle。
 * 匹配语义：直接包含 → 全拼包含 → 首字母串包含；字典缺失的汉字保守不匹配（宁缺勿误）。
 */
import {
    pinyinIndex as kitPinyinIndex,
    pinyinReady as kitPinyinReady,
    searchMatch as kitSearchMatch,
    setPinyinDict as setKitPinyinDict,
    type PinyinDictInput,
    type PinyinSearchOptions,
} from "@/libs/core/lv-pinyin";

/** 拼音字典可等待上限：超时直接降级为「仅直接匹配」，不让检索挂在一条慢请求上。 */
export const PINYIN_FETCH_TIMEOUT_MS = 8000;

let pending: Promise<void> | null = null;

/** 测试注入点（避免测试环境发起 fetch）；支持紧凑字典、旧版映射或 JSON 字符串，null 清空。 */
export function setPinyinDict(d: PinyinDictInput | string | null | undefined): void {
    setKitPinyinDict(d);
    pending = d === null || d === undefined ? null : Promise.resolve();
}

export function pinyinReady(): boolean {
    return kitPinyinReady();
}

export function ensurePinyin(): Promise<void> {
    if (kitPinyinReady()) return Promise.resolve();
    if (pending) return pending;
    pending = (async () => {
        // 字典是可选增强：网络/内核卡住时必须自己超时降级，不能把首屏检索一直挂住。
        const controller = typeof AbortController === "function" ? new AbortController() : null;
        const timer = controller ? setTimeout(() => controller.abort(), PINYIN_FETCH_TIMEOUT_MS) : undefined;
        try {
            const base = `${location.origin}/plugins/siyuan-home/`;
            const r = await fetch(new URL("asset/pinyin-dict.json", base), controller ? { signal: controller.signal } : undefined);
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            setKitPinyinDict((await r.json()) as PinyinDictInput);
        } catch {
            setKitPinyinDict({}); // 拉取失败/超时：拼音检索静默降级为直接匹配
        } finally {
            if (timer !== undefined) clearTimeout(timer);
        }
    })();
    return pending;
}

/** 文本的拼音检索索引："全拼|首字母"（ü 音统一记 u；非汉字原样小写并入；缺字典的汉字 → 空串） */
export function pinyinIndex(text: string, options?: PinyinSearchOptions): string {
    return kitPinyinIndex(text, options);
}

/** 检索匹配：直接包含，或全拼/首字母包含（空串恒真；ü 音 v/u 双拼法都试） */
export function searchMatch(text: string, q: string, options?: PinyinSearchOptions): boolean {
    return kitSearchMatch(text, q, options);
}
