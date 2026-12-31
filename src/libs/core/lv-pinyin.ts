// GENERATED — do not edit. Projected from packages/lv-kit/core/lv-pinyin.ts by sync-kit --emit-lock.
/**
 * lv-pinyin — 小驴全生态共享拼音引擎（T-W2-17）
 *
 * 纯 TS 单文件：零 DOM / Node / Svelte / siyuan 运行时依赖，模块顶层无副作用（不 fetch、不读盘、不写全局）。
 * 只进插件主包，禁止打进 `kernel.js`（内核只读/MCP 子包不依赖拼音）。
 *
 * 能力：
 * - 紧凑字典加载：`setPinyinDict(compact | legacy | json string | null)`（紧凑格式见 docs/lv-pinyin.md）；
 *   兼容旧版 `{ 汉字: [全拼, 首字母] }` 字典；ü 音统一归一为 u（`lv` → `lu`），查询侧同样 `v` → `u`。
 * - 多音短语优先：内置 `PINYIN_POLYPHONE_PHRASES`（24 条高频多音词），`extractCharPinyins` /
 *   `annotatePinyin` / `pinyinIndex` / `getPinyinInitials` 均按最长短语前瞻生效。
 * - 姓氏读音表：内置 `PINYIN_SURNAME_PINYIN`（15 个常见姓氏特殊读音），按需 `{ surname: true }` 启用，
 *   或直接用 `getPersonNameInitial` / `groupPeopleByAlphabet`。
 * - 检索索引：`pinyinIndex` → `"全拼|首字母"`，`searchMatch` 直接包含 → 全拼包含 → 首字母包含。
 * - 注音与高亮：`annotatePinyin`（默认 80 字截断）、`findPinyinMatches`（汉字物理区间定位）、`toPinyinForms`。
 */

export const PINYIN_DICT_VERSION = 1;
export const PINYIN_ANNOTATE_MAX_CHARS = 80;

/** 高频场景多音词词组映射表（合并自小驴常用 R215 / ADR 0041） */
export const PINYIN_POLYPHONE_PHRASES: Readonly<Record<string, readonly string[]>> = {
    开户行: ["kai", "hu", "hang"],
    开户银行: ["kai", "hu", "yin", "hang"],
    银行: ["yin", "hang"],
    行业: ["hang", "ye"],
    行长: ["hang", "zhang"],
    重新: ["chong", "xin"],
    重试: ["chong", "shi"],
    重构: ["chong", "gou"],
    重要: ["zhong", "yao"],
    重点: ["zhong", "dian"],
    会计: ["kuai", "ji"],
    调整: ["tiao", "zheng"],
    调试: ["tiao", "shi"],
    调查: ["diao", "cha"],
    长按: ["chang", "an"],
    长度: ["chang", "du"],
    成长: ["cheng", "zhang"],
    差错: ["cha", "cuo"],
    差别: ["cha", "bie"],
    出差: ["chu", "chai"],
    处理: ["chu", "li"],
    相处: ["xiang", "chu"],
    更名: ["geng", "ming"],
    更改: ["geng", "gai"],
};

/** 常见姓氏特殊读音（全拼，首字母由全拼推出；合并自小驴人脉 SPECIAL_INITIALS） */
export const PINYIN_SURNAME_PINYIN: Readonly<Record<string, string>> = {
    阿: "a",
    艾: "ai",
    安: "an",
    敖: "ao",
    欧: "ou",
    区: "ou",
    仇: "qiu",
    单: "shan",
    解: "xie",
    查: "zha",
    朴: "piao",
    曾: "zeng",
    柏: "bai",
    缪: "miao",
    翟: "zhai",
};

/** 常见姓氏特殊首字母（与 PINYIN_SURNAME_PINYIN 首字母一致，兼容小驴人脉旧表） */
export const PINYIN_SURNAME_INITIALS: Readonly<Record<string, string>> = {
    阿: "a",
    艾: "a",
    安: "a",
    敖: "a",
    欧: "o",
    区: "o",
    仇: "q",
    单: "s",
    解: "x",
    查: "z",
    朴: "p",
    曾: "z",
    柏: "b",
    缪: "m",
    翟: "z",
};

export const ALPHABET_LETTERS: string[] = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export interface PinyinDictCompact {
    v: number;
    /** 音节表（ü 已归一为 u，按字典序排列） */
    s: string[];
    /** 与 s 一一对应的同音汉字串（每个音节一个字符串） */
    g: string[];
    /** 可选多音短语覆盖：phrase -> 逐字音节数组 */
    p?: Record<string, string[]>;
    /** 可选姓氏读音覆盖：汉字 -> 全拼 */
    n?: Record<string, string>;
}

export type PinyinLegacyEntry = readonly [string, string] | readonly string[];
export type PinyinLegacyDict = Record<string, PinyinLegacyEntry>;
export type PinyinDictInput = PinyinDictCompact | PinyinLegacyDict;

export interface PinyinCharEntry {
    full: string;
    initial: string;
}

export interface PinyinSearchOptions {
    /** 启用姓氏特殊读音表（联系人姓名 / 首字母分组场景） */
    surname?: boolean;
}

/** 字符级拼音信息（字段与常用 R215 契约对齐：char / py / initial / index） */
export interface CharPinyinInfo {
    char: string;
    py: string;
    initial: string;
    index: number;
}

export interface PinyinAnnotation {
    py: string;
    pyi: string;
}

export interface PinyinForms {
    full: string;
    initials: string;
    chars: CharPinyinInfo[];
}

export interface PinyinInitialGroup<T> {
    letter: string;
    count: number;
    items: T[];
}

export interface PinyinGroupResult<T> {
    groups: PinyinInitialGroup<T>[];
    activeLetters: Set<string>;
}

interface CompiledPinyinDict {
    chars: Map<string, PinyinCharEntry>;
    phrases: Map<string, string[]>;
    phraseMaxLen: number;
    surnames: Map<string, string>;
    indexCache: Map<string, string>;
    initialsCache: Map<string, string>;
}

const INDEX_CACHE_MAX = 5000;
const INITIALS_CACHE_MAX = 2000;
const SEPARATOR_RE = /[\s\-_·/./(（）)]/;
const HAN_RE = /\p{Script=Han}/u;
const ZH_INITIAL_BOUNDS = "啊芭擦搭蛾发噶哈击喀拉妈拿哦啪期然撒塌挖昔压匝".split("");
const ZH_INITIAL_LETTERS = "abcdefghjklmnopqrstwxyz".split("");

let activeDict: CompiledPinyinDict | null = null;
let zhCollator: Intl.Collator | null | undefined;

function normalizeSyllable(input: string): string {
    return String(input ?? "")
        .trim()
        .toLowerCase()
        .replace(/ü/g, "u")
        .replace(/v/g, "u");
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isCjkChar(ch: string): boolean {
    const code = ch.codePointAt(0) ?? 0;
    return code >= 0x4e00 && code <= 0x9fff;
}

function isAsciiAlnum(ch: string): boolean {
    return ch.length === 1 && /[a-zA-Z0-9]/.test(ch);
}

function getZhCollator(): Intl.Collator | null {
    if (zhCollator === undefined) {
        try {
            zhCollator = typeof Intl !== "undefined" && typeof Intl.Collator === "function"
                ? new Intl.Collator("zh-Hans-CN")
                : null;
        } catch {
            zhCollator = null;
        }
    }
    return zhCollator;
}

/** 字典缺字时的声母区间兜底（仅用于首字母提取，不用于全拼/检索索引）。 */
function fallbackInitial(ch: string): string {
    const collator = getZhCollator();
    if (!collator) return "";
    for (let i = ZH_INITIAL_BOUNDS.length - 1; i >= 0; i--) {
        if (collator.compare(ch, ZH_INITIAL_BOUNDS[i]) >= 0) {
            return ZH_INITIAL_LETTERS[i] ?? "";
        }
    }
    return "";
}

function buildPhraseMap(extra: Record<string, unknown> | undefined): Map<string, string[]> {
    const map = new Map<string, string[]>();
    for (const [phrase, syllables] of Object.entries(PINYIN_POLYPHONE_PHRASES)) {
        map.set(phrase, syllables.map((py) => normalizeSyllable(py)));
    }
    if (extra) {
        for (const [phrase, syllables] of Object.entries(extra)) {
            if (!phrase || !Array.isArray(syllables)) continue;
            const normalized: string[] = [];
            for (const py of syllables) {
                if (typeof py === "string" && py.trim()) normalized.push(normalizeSyllable(py));
            }
            if (normalized.length === [...phrase].length) map.set(phrase, normalized);
        }
    }
    return map;
}

function buildSurnameMap(extra: Record<string, unknown> | undefined): Map<string, string> {
    const map = new Map<string, string>();
    for (const [ch, full] of Object.entries(PINYIN_SURNAME_PINYIN)) {
        map.set(ch, normalizeSyllable(full));
    }
    if (extra) {
        for (const [ch, full] of Object.entries(extra)) {
            if (ch && typeof full === "string" && full.trim()) map.set(ch, normalizeSyllable(full));
        }
    }
    return map;
}

function compilePinyinDict(raw: unknown): CompiledPinyinDict {
    const chars = new Map<string, PinyinCharEntry>();
    let phrasesExtra: Record<string, unknown> | undefined;
    let surnamesExtra: Record<string, unknown> | undefined;
    if (isPlainObject(raw)) {
        const sArr = Array.isArray(raw.s) ? raw.s : null;
        const gArr = Array.isArray(raw.g) ? raw.g : null;
        if (raw.v === PINYIN_DICT_VERSION && sArr && gArr) {
            const count = Math.min(sArr.length, gArr.length);
            for (let i = 0; i < count; i++) {
                const syllableRaw = sArr[i];
                const charsRaw = gArr[i];
                if (typeof syllableRaw !== "string" || typeof charsRaw !== "string") continue;
                const full = normalizeSyllable(syllableRaw);
                if (!full) continue;
                const initial = full.charAt(0);
                for (const ch of charsRaw) chars.set(ch, { full, initial });
            }
            if (isPlainObject(raw.p)) phrasesExtra = raw.p;
            if (isPlainObject(raw.n)) surnamesExtra = raw.n;
        } else {
            for (const [ch, entry] of Object.entries(raw)) {
                if ([...ch].length !== 1) continue;
                if (!Array.isArray(entry) || typeof entry[0] !== "string" || !entry[0]) continue;
                const full = normalizeSyllable(entry[0]);
                if (!full) continue;
                const givenInitial = typeof entry[1] === "string" && entry[1]
                    ? normalizeSyllable(entry[1]).charAt(0)
                    : "";
                chars.set(ch, { full, initial: givenInitial || full.charAt(0) });
            }
            if (isPlainObject(raw.p)) phrasesExtra = raw.p;
            if (isPlainObject(raw.n)) surnamesExtra = raw.n;
        }
    }
    const phrases = buildPhraseMap(phrasesExtra);
    let phraseMaxLen = 0;
    for (const key of phrases.keys()) {
        const len = [...key].length;
        if (len > phraseMaxLen) phraseMaxLen = len;
    }
    return {
        chars,
        phrases,
        phraseMaxLen,
        surnames: buildSurnameMap(surnamesExtra),
        indexCache: new Map<string, string>(),
        initialsCache: new Map<string, string>(),
    };
}

function lookupSurnameFull(ch: string): string {
    if (activeDict) {
        const hit = activeDict.surnames.get(ch);
        if (hit) return hit;
    }
    const builtIn = PINYIN_SURNAME_PINYIN[ch];
    return builtIn ? normalizeSyllable(builtIn) : "";
}

function matchPhraseAt(
    text: string,
    index: number,
    dict: CompiledPinyinDict | null,
): { phrase: string; syllables: string[] } | null {
    if (!dict || dict.phraseMaxLen < 2) return null;
    const max = Math.min(dict.phraseMaxLen, text.length - index);
    for (let len = max; len >= 2; len--) {
        const candidate = text.slice(index, index + len);
        const syllables = dict.phrases.get(candidate);
        if (syllables) return { phrase: candidate, syllables };
    }
    return null;
}

function rememberCached(cache: Map<string, string>, key: string, value: string, max: number): void {
    if (cache.size >= max) {
        const oldest = cache.keys().next().value;
        if (oldest !== undefined) cache.delete(oldest);
    }
    cache.set(key, value);
}

/** 注入/切换拼音字典。传 null 清空（pinyinReady 变 false）；支持紧凑字典对象、旧版映射对象或 JSON 字符串。 */
export function setPinyinDict(input: PinyinDictInput | string | null | undefined): void {
    if (input === null || input === undefined) {
        activeDict = null;
        return;
    }
    let raw: unknown = input;
    if (typeof raw === "string") {
        try {
            raw = JSON.parse(raw);
        } catch {
            raw = {};
        }
    }
    activeDict = compilePinyinDict(raw);
}

/** 字典是否已注入（与旧版管家 pinyinReady 对齐：注入空字典也视为 ready）。 */
export function pinyinReady(): boolean {
    return activeDict !== null;
}

/** 单字读音（全拼已 ü→u 归一）；非汉字 ASCII 字母数字返回自身；未知返回 null。 */
export function getCharPinyin(ch: string, options: PinyinSearchOptions = {}): PinyinCharEntry | null {
    if (typeof ch !== "string" || !ch) return null;
    const char = [...ch][0] ?? "";
    if (!char) return null;
    if (options.surname) {
        const surnameFull = lookupSurnameFull(char);
        if (surnameFull) return { full: surnameFull, initial: surnameFull.charAt(0) };
    }
    if (activeDict) {
        const hit = activeDict.chars.get(char);
        if (hit) return hit;
    }
    if (isAsciiAlnum(char)) {
        const lower = char.toLowerCase();
        return { full: lower, initial: lower };
    }
    return null;
}

/** 单字首字母（字典缺汉字时用声母区间兜底）。 */
export function getCharInitial(ch: string, options: PinyinSearchOptions = {}): string {
    if (typeof ch !== "string" || !ch) return "";
    const char = [...ch][0] ?? "";
    if (!char) return "";
    if (options.surname) {
        const surnameFull = lookupSurnameFull(char);
        if (surnameFull) return surnameFull.charAt(0);
    }
    if (activeDict) {
        const hit = activeDict.chars.get(char);
        if (hit) return hit.initial;
    }
    if (isAsciiAlnum(char)) return char.toLowerCase();
    if (isCjkChar(char)) return fallbackInitial(char);
    return "";
}

/** 拼音检索索引："全拼|首字母"；ASCII 字母数字小写并入，分隔符跳过，字典缺汉字整串返回 ""（保守不误配）。 */
export function pinyinIndex(text: string, options: PinyinSearchOptions = {}): string {
    if (!activeDict) return "";
    const src = String(text ?? "");
    const cacheKey = `${options.surname ? "s" : "n"}\u0000${src}`;
    const cached = activeDict.indexCache.get(cacheKey);
    if (cached !== undefined) return cached;
    let full = "";
    let init = "";
    let ok = true;
    let cursor = 0;
    while (cursor < src.length) {
        const cp = src.codePointAt(cursor) ?? 0;
        const ch = String.fromCodePoint(cp);
        const advance = ch.length;
        if (options.surname && cursor === 0) {
            const surnameFull = activeDict.surnames.get(ch);
            if (surnameFull) {
                full += surnameFull;
                init += surnameFull.charAt(0);
                cursor += advance;
                continue;
            }
        }
        const phrase = matchPhraseAt(src, cursor, activeDict);
        if (phrase) {
            for (const syllable of phrase.syllables) {
                full += syllable;
                init += syllable.charAt(0);
            }
            cursor += phrase.phrase.length;
            continue;
        }
        const entry = activeDict.chars.get(ch);
        if (entry) {
            // 姓氏特殊读音只作用于姓名首字（由上面的 cursor === 0 分支处理），其余字按常规读音
            full += entry.full;
            init += entry.initial;
            cursor += advance;
            continue;
        }
        const lower = ch.toLowerCase();
        const code = lower.charCodeAt(0);
        if ((code >= 97 && code <= 122) || (code >= 48 && code <= 57)) {
            full += lower;
            init += lower;
        } else if (SEPARATOR_RE.test(ch)) {
            // 分隔符跳过
        } else if (HAN_RE.test(ch)) {
            ok = false;
            break;
        } else {
            full += lower;
            init += lower;
        }
        cursor += advance;
    }
    const out = ok ? `${full}|${init}` : "";
    rememberCached(activeDict.indexCache, cacheKey, out, INDEX_CACHE_MAX);
    return out;
}

/** 检索匹配：直接包含，或全拼/首字母包含（空查询恒真；ü 音 v/u 双拼法都试）。 */
export function searchMatch(text: string, q: string, options: PinyinSearchOptions = {}): boolean {
    const hay = String(text ?? "").toLowerCase();
    const query = String(q ?? "").toLowerCase();
    if (hay.includes(query)) return true;
    if (!query || !/[a-z]/.test(query)) return false;
    const idx = pinyinIndex(text, options);
    if (!idx) return false;
    const sep = idx.indexOf("|");
    const full = sep >= 0 ? idx.slice(0, sep) : idx;
    const init = sep >= 0 ? idx.slice(sep + 1) : "";
    const queryU = query.replace(/v/g, "u");
    if (full.includes(query) || init.includes(query)) return true;
    return queryU !== query && (full.includes(queryU) || init.includes(queryU));
}

/** 词组前瞻的字符级拼音提取（多音短语优先；cjkOnly 时仅收集汉字，索引期跳过非汉字）。 */
export function extractCharPinyins(
    text: string,
    maxChars = 0,
    options: { cjkOnly?: boolean } = {},
): CharPinyinInfo[] {
    const src = typeof text === "string" ? text : String(text ?? "");
    if (!src) return [];
    const limit = maxChars > 0 ? Math.min(src.length, maxChars) : src.length;
    const cjkOnly = options.cjkOnly === true;
    const out: CharPinyinInfo[] = [];
    let cursor = 0;
    while (cursor < limit) {
        const phrase = matchPhraseAt(src, cursor, activeDict);
        if (phrase && cursor + phrase.phrase.length <= limit) {
            for (let k = 0; k < phrase.phrase.length; k++) {
                const py = phrase.syllables[k] ?? "";
                out.push({
                    char: phrase.phrase.charAt(k),
                    py,
                    initial: py.charAt(0),
                    index: cursor + k,
                });
            }
            cursor += phrase.phrase.length;
            continue;
        }
        const char = src.charAt(cursor);
        if (isCjkChar(char)) {
            const hit = activeDict ? activeDict.chars.get(char) : undefined;
            if (hit) out.push({ char, py: hit.full, initial: hit.initial, index: cursor });
        } else if (!cjkOnly) {
            const lower = char.toLowerCase();
            out.push({ char, py: lower, initial: lower, index: cursor });
        }
        cursor++;
    }
    return out;
}

/** 字符级拼音注音（默认 80 字截断；仅汉字产出 py/pyi，无汉字返回 null）。 */
export function annotatePinyin(text: string, maxChars = PINYIN_ANNOTATE_MAX_CHARS): PinyinAnnotation | null {
    if (!text || typeof text !== "string") return null;
    const infos = extractCharPinyins(text, maxChars, { cjkOnly: true });
    if (infos.length === 0) return null;
    const py = infos.map((item) => item.py).join("");
    if (!py) return null;
    const pyi = infos.map((item) => item.initial).join("");
    return { py, pyi };
}

/** 拼音检索命中区间定位（首字母 + 连续全拼/前缀音节匹配；返回 [start, end) 字符区间）。 */
export function findPinyinMatches(text: string, rawToken: string): Array<[number, number]> {
    if (!text || !rawToken) return [];
    const token = String(rawToken).trim().toLowerCase().replace(/v/g, "u");
    if (!/^[a-z]{1,40}$/.test(token)) return [];
    if (!activeDict) return [];
    const chars = extractCharPinyins(text, 120);
    if (chars.length === 0) return [];
    const intervals: Array<[number, number]> = [];

    // 1. 首字母匹配
    const initialsStr = chars.map((c) => c.initial).join("");
    let initCursor = 0;
    while (initCursor <= initialsStr.length - token.length) {
        const at = initialsStr.indexOf(token, initCursor);
        if (at < 0) break;
        const startItem = chars[at];
        const endItem = chars[at + token.length - 1];
        if (startItem && endItem) intervals.push([startItem.index, endItem.index + 1]);
        initCursor = at + 1;
    }

    // 2. 连续汉字全拼音节匹配（含输入过程中的前缀音节平滑匹配）
    for (let i = 0; i < chars.length; i++) {
        let accumulatedTokenIndex = 0;
        for (let j = i; j < chars.length; j++) {
            const item = chars[j];
            if (!item || !item.py) break;
            const remainingToken = token.slice(accumulatedTokenIndex);
            if (!remainingToken) break;
            if (remainingToken === item.py) {
                const startItem = chars[i];
                if (startItem) intervals.push([startItem.index, item.index + 1]);
                break;
            } else if (remainingToken.startsWith(item.py)) {
                accumulatedTokenIndex += item.py.length;
            } else if (token.length >= 2 && item.py.startsWith(remainingToken)) {
                const startItem = chars[i];
                if (startItem) intervals.push([startItem.index, item.index + 1]);
                break;
            } else {
                break;
            }
        }
    }
    return intervals;
}

/** 整串首字母（短语感知；surname=true 启用姓氏特殊读音；ASCII 字母数字保留，其余跳过）。 */
export function getPinyinInitials(text: string, options: PinyinSearchOptions = {}): string {
    const src = String(text ?? "");
    if (!src) return "";
    const cacheKey = `${options.surname ? "s" : "n"}\u0000${src}`;
    const cache = activeDict ? activeDict.initialsCache : null;
    if (cache) {
        const cached = cache.get(cacheKey);
        if (cached !== undefined) return cached;
    }
    let out = "";
    let cursor = 0;
    while (cursor < src.length) {
        const cp = src.codePointAt(cursor) ?? 0;
        const ch = String.fromCodePoint(cp);
        const advance = ch.length;
        if (options.surname && cursor === 0) {
            const surnameFull = lookupSurnameFull(ch);
            if (surnameFull) {
                out += surnameFull.charAt(0);
                cursor += advance;
                continue;
            }
        }
        const phrase = matchPhraseAt(src, cursor, activeDict);
        if (phrase) {
            for (const syllable of phrase.syllables) out += syllable.charAt(0);
            cursor += phrase.phrase.length;
            continue;
        }
        const entry = activeDict ? activeDict.chars.get(ch) : undefined;
        if (entry) {
            out += entry.initial;
        } else if (isCjkChar(ch)) {
            out += fallbackInitial(ch);
        } else if (isAsciiAlnum(ch)) {
            out += ch.toLowerCase();
        }
        cursor += advance;
    }
    if (cache) rememberCached(cache, cacheKey, out, INITIALS_CACHE_MAX);
    return out;
}

/** 姓名首字母大写（A-Z，非字母开头归入 '#'；姓氏按特殊读音表）。 */
export function getPersonNameInitial(name: string): string {
    const src = String(name ?? "").trim();
    if (!src) return "#";
    const firstChar = [...src][0] ?? "";
    if (!firstChar) return "#";
    const surnameFull = lookupSurnameFull(firstChar);
    const initial = surnameFull ? surnameFull.charAt(0) : getCharInitial(firstChar);
    if (initial && /^[a-z]$/i.test(initial)) return initial.toUpperCase();
    return "#";
}

/** 按拼音首字母聚合人员列表（A-Z + #）。 */
export function groupPeopleByAlphabet<T extends { name: string }>(
    people: readonly T[],
): PinyinGroupResult<T> {
    const map = new Map<string, T[]>();
    const activeLetters = new Set<string>();
    for (const person of people) {
        const initial = getPersonNameInitial(person.name);
        let bucket = map.get(initial);
        if (!bucket) {
            bucket = [];
            map.set(initial, bucket);
            activeLetters.add(initial);
        }
        bucket.push(person);
    }
    const groups: PinyinInitialGroup<T>[] = [];
    for (const letter of ALPHABET_LETTERS) {
        const items = map.get(letter);
        if (items && items.length > 0) groups.push({ letter, count: items.length, items });
    }
    const hashItems = map.get("#");
    if (hashItems && hashItems.length > 0) groups.push({ letter: "#", count: hashItems.length, items: hashItems });
    return { groups, activeLetters };
}

/** 文本的完整/首字母形态（含非汉字字符自身；供雷切标题/路径缩写等场景使用）。 */
export function toPinyinForms(text: string, maxChars = 0): PinyinForms {
    const chars = extractCharPinyins(String(text ?? ""), maxChars, { cjkOnly: false });
    let full = "";
    let initials = "";
    for (const item of chars) {
        full += item.py;
        initials += item.initial;
    }
    return { full, initials, chars };
}
