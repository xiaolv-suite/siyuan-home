/**
 * 微信支付 / 支付宝账单 CSV 智能识别与去重导入引擎（Wave 1 · 任务 2）：
 * - 自动剥离微信/支付宝导出文件前导说明行，精准定位真实表头；
 * - 支持 UTF-8 / GB18030 / GBK 编码解码；
 * - 自动过滤「不计收支 / 中性交易 / 交易关闭 / 已全额退款」等非实际消费流水；
 * - 基于「金额 + 时间 + 商户」确定性哈希防重复导入，映射写入既有台账（0 破坏 31 台账 Schema）。
 */
import { parseCsv } from "./csv";
import type { ImportCell, PlannedRow } from "./importer";

export type BillPlatform = "wechat" | "alipay";

export interface BillDetectionResult {
    platform: BillPlatform | null;
    headerIndex: number;
    headers: string[];
}

export interface ParsedBillEntry {
    platform: BillPlatform;
    time: string;
    date: string;
    direction: "expense" | "income" | "neutral";
    merchant: string;
    product: string;
    billCategory: string;
    mappedCategory: string;
    amount: number;
    payMethod: string;
    status: string;
    tradeNo: string;
    note: string;
    hash: string;
}

export interface BillImportPlan {
    platform: BillPlatform;
    totalDataRows: number;
    rows: Array<PlannedRow & { hash: string; entry: ParsedBillEntry }>;
    skippedNonExpense: number;
    skippedClosed: number;
    skippedDuplicates: number;
    skippedInvalid: number;
}

export interface ExistingBillRef {
    date?: string;
    amount?: number;
    name?: string;
    note?: string;
    hash?: string;
}

/** 解码 CSV 字节流（优先 UTF-8 strict，失败自动回退 GB18030/GBK 兼容支付宝导出） */
export function decodeCsvBytes(bytes: ArrayBuffer | Uint8Array): string {
    const view = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
    try {
        return new TextDecoder("utf-8", { fatal: true }).decode(view).replace(/^\uFEFF/, "");
    } catch {
        for (const enc of ["gb18030", "gbk"] as const) {
            try {
                return new TextDecoder(enc).decode(view).replace(/^\uFEFF/, "");
            } catch {
                /* try next */
            }
        }
        return new TextDecoder("utf-8").decode(view).replace(/^\uFEFF/, "");
    }
}

/** 计算「金额 + 时间 + 商户」确定性 64-bit FNV-1a 十六进制哈希（16 字符） */
export function computeBillHash(input: { amount: number; time: string; merchant: string }): string {
    const amtNorm = Number(input.amount).toFixed(2);
    const timeNorm = String(input.time ?? "").trim().replace(/\s+/g, " ");
    const merchantNorm = String(input.merchant ?? "").trim().toLowerCase();
    const raw = `${amtNorm}|${timeNorm}|${merchantNorm}`;

    let h1 = 0x811c9dc5;
    let h2 = 0x811c9dc5 ^ 0x9e3779b9;
    for (let i = 0; i < raw.length; i++) {
        const c = raw.charCodeAt(i);
        h1 ^= c;
        h1 = Math.imul(h1, 0x01000193) >>> 0;
        h2 ^= (c + i) & 0xff;
        h2 = Math.imul(h2, 0x01000193) >>> 0;
    }
    return h1.toString(16).padStart(8, "0") + h2.toString(16).padStart(8, "0");
}

function normCell(v: unknown): string {
    return String(v ?? "").replace(/\u00A0/g, " ").trim();
}

/** 自动识别微信/支付宝账单 CSV 及真实表头行索引 */
export function detectBillCsv(table: string[][]): BillDetectionResult {
    const limit = Math.min(table.length, 45);
    const fullPrefix = table.slice(0, limit).map((r) => r.join(",")).join("\n");
    const hintedAlipay = /支付宝|alipay/i.test(fullPrefix);
    const hintedWechat = /微信支付|wechat/i.test(fullPrefix);

    for (let i = 0; i < limit; i++) {
        const cols = table[i].map(normCell);
        const joined = cols.join("|");
        const hasTime = cols.some((c) => /交易时间|付款时间|交易创建时间/.test(c));
        const hasMerchant = cols.some((c) => /交易对方|对方名称|商户名称/.test(c));
        const hasAmount = cols.some((c) => /^金额(\(元\)|（元）)?$|^订单金额/.test(c));
        if (!hasTime || !hasMerchant || !hasAmount) continue;

        if (hintedWechat || joined.includes("交易单号") || joined.includes("商户单号") || joined.includes("金额(元)")) {
            return { platform: "wechat", headerIndex: i, headers: cols };
        }
        if (hintedAlipay || joined.includes("交易分类") || joined.includes("交易订单号") || joined.includes("收/付款方式") || joined.includes("交易号")) {
            return { platform: "alipay", headerIndex: i, headers: cols };
        }
        // Generic Chinese bill fallback
        if (cols.some((c) => /收\/支|收支/.test(c))) {
            return { platform: "wechat", headerIndex: i, headers: cols };
        }
    }
    return { platform: null, headerIndex: -1, headers: [] };
}

function mapBillCategory(billCategory: string, product: string, merchant: string): string {
    const text = `${billCategory} ${product} ${merchant}`;
    if (/餐饮|美食|外卖|咖啡|奶茶|生鲜|买菜|食品|超市|零食|水果|牛奶|鸡蛋|肉|蔬菜|烘焙|面包|山姆|盒马|开市客|美团|饿了么|麦当劳|肯德基|星巴克|瑞幸/.test(text)) {
        return "food_sh";
    }
    if (/数码|电器|电子|手机|电脑|配件|话费|充值|苹果|小米|华为|京东自营/.test(text)) {
        return "digital";
    }
    if (/服饰|衣服|鞋|包|箱包|美妆|护肤|优衣库|ZARA|耐克/.test(text)) {
        return "apparel";
    }
    if (/日用|百货|家居|家庭|清洁|纸巾|药|医疗|交通|出行|加油|停车/.test(text)) {
        return "daily";
    }
    return "daily";
}

function normalizeDateFromTime(rawTime: string): string {
    const m = /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/.exec(normCell(rawTime));
    if (!m) return "";
    return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
}

/**
 * 解析微信/支付宝账单 CSV 并生成带防重哈希的导入计划
 */
export function planBillCsvImport(
    csvText: string,
    existingRows: ExistingBillRef[] = [],
    options: { includeIncome?: boolean; targetModule?: string } = {},
): BillImportPlan | null {
    const table = parseCsv(csvText);
    const detection = detectBillCsv(table);
    if (!detection.platform || detection.headerIndex < 0) return null;

    const platform = detection.platform;
    const headers = detection.headers;
    const findIdx = (...patterns: RegExp[]) => {
        for (const p of patterns) {
            const idx = headers.findIndex((h) => p.test(h));
            if (idx >= 0) return idx;
        }
        return -1;
    };

    const idxTime = findIdx(/^交易时间$/, /交易创建时间|付款时间|时间/);
    const idxCat = findIdx(/^交易分类$/, /^交易类型$/);
    const idxMerchant = findIdx(/^交易对方$/, /对方名称|商户/);
    const idxProduct = findIdx(/^商品$/, /^商品说明$/, /^商品名称$/);
    const idxDir = findIdx(/^收\/支$/, /^收支$/);
    const idxAmt = findIdx(/^金额(\(元\)|（元）)?$/, /订单金额|金额/);
    const idxPay = findIdx(/^支付方式$/, /^收\/付款方式$/);
    const idxStatus = findIdx(/^当前状态$/, /^交易状态$/, /^状态$/);
    const idxTradeNo = findIdx(/^交易单号$/, /^交易订单号$/, /^交易号$/);
    const idxNote = findIdx(/^备注$/);

    const existingHashSet = new Set<string>();
    const existingTupleSet = new Set<string>();
    for (const ex of existingRows) {
        if (ex.hash) existingHashSet.add(ex.hash);
        const m = String(ex.note ?? "").match(/\[bill:#([0-9a-f]{8,16})\]/i);
        if (m) existingHashSet.add(m[1].toLowerCase());
        // 仅当既有行无明确 [bill:#hash] 指纹时，才退化使用 (date|amount|name) 兜底去重，
        // 避免同日同价同商户的两笔消费（如两杯瑞幸咖啡）在分次导入时互相误杀
        if (!ex.hash && !m && ex.date && typeof ex.amount === "number" && Number.isFinite(ex.amount) && ex.name) {
            existingTupleSet.add(`${ex.date}|${ex.amount.toFixed(2)}|${ex.name.trim().toLowerCase()}`);
        }
    }

    const seenInBatch = new Set<string>();
    const rows: BillImportPlan["rows"] = [];
    let totalDataRows = 0;
    let skippedNonExpense = 0;
    let skippedClosed = 0;
    let skippedDuplicates = 0;
    let skippedInvalid = 0;

    for (const rawRow of table.slice(detection.headerIndex + 1)) {
        if (!rawRow || rawRow.every((c) => !normCell(c))) continue;
        const time = idxTime >= 0 ? normCell(rawRow[idxTime]) : "";
        const date = normalizeDateFromTime(time);
        if (!date) {
            // 跳过尾部汇总行（如“共 XX 笔交易”）
            if (/共|合计|总计|笔/.test(rawRow.join(""))) continue;
            skippedInvalid++;
            continue;
        }
        totalDataRows++;

        const dirRaw = idxDir >= 0 ? normCell(rawRow[idxDir]) : "支出";
        const status = idxStatus >= 0 ? normCell(rawRow[idxStatus]) : "";
        const amtRaw = idxAmt >= 0 ? normCell(rawRow[idxAmt]).replace(/[¥￥,\s元]/g, "") : "";
        const amount = Number(amtRaw);

        if (!Number.isFinite(amount) || amount <= 0) {
            skippedInvalid++;
            continue;
        }

        if (/交易关闭|已关闭|失败|已全额退款/.test(status)) {
            skippedClosed++;
            continue;
        }

        const direction: ParsedBillEntry["direction"] =
            /不计收支|中性|\/|^-$/.test(dirRaw) ? "neutral"
                : /^收|收入/.test(dirRaw) ? "income"
                    : "expense";

        if (direction === "neutral") {
            skippedNonExpense++;
            continue;
        }
        if (direction === "income" && !options.includeIncome) {
            skippedNonExpense++;
            continue;
        }

        const merchant = idxMerchant >= 0 ? normCell(rawRow[idxMerchant]) : "";
        const product = idxProduct >= 0 ? normCell(rawRow[idxProduct]) : "";
        const billCategory = idxCat >= 0 ? normCell(rawRow[idxCat]) : "";
        const payMethod = idxPay >= 0 ? normCell(rawRow[idxPay]) : "";
        const tradeNo = idxTradeNo >= 0 ? normCell(rawRow[idxTradeNo]) : "";
        const rawNote = idxNote >= 0 ? normCell(rawRow[idxNote]) : "";

        const cleanProduct = product && product !== "/" ? product : "";
        const cleanMerchant = merchant && merchant !== "/" ? merchant : "";
        const displayName = cleanProduct && cleanMerchant && !cleanProduct.includes(cleanMerchant)
            ? `${cleanMerchant} · ${cleanProduct}`
            : (cleanProduct || cleanMerchant || billCategory || "账单消费");

        const hash = computeBillHash({
            amount,
            time: time || date,
            merchant: cleanMerchant || displayName,
        });
        const tupleKey = `${date}|${amount.toFixed(2)}|${displayName.trim().toLowerCase()}`;

        if (existingHashSet.has(hash) || existingTupleSet.has(tupleKey) || seenInBatch.has(hash)) {
            skippedDuplicates++;
            continue;
        }
        seenInBatch.add(hash);

        const mappedCategory = mapBillCategory(billCategory, cleanProduct, cleanMerchant);
        const channelName = platform === "wechat" ? "微信支付" : "支付宝";
        const noteParts = [
            rawNote && rawNote !== "/" ? rawNote : "",
            payMethod && payMethod !== "/" ? `支付:${payMethod}` : "",
            tradeNo && tradeNo !== "/" ? `单号:${tradeNo}` : "",
            `[bill:#${hash}]`,
        ].filter(Boolean);
        const note = noteParts.join(" · ");

        const cells: ImportCell[] = options.targetModule === "favors"
            ? [
                { key: "direction", type: "select", value: direction === "income" ? "in" : "out" },
                { key: "person", type: "text", value: cleanMerchant || displayName },
                { key: "amount", type: "number", value: String(amount) },
                { key: "date", type: "date", value: date },
                { key: "note", type: "text", value: note },
            ]
            : [
                { key: "category", type: "select", value: mappedCategory },
                { key: "date", type: "date", value: date },
                { key: "amount", type: "number", value: String(amount) },
                { key: "channel", type: "text", value: channelName },
                { key: "note", type: "text", value: note },
            ];

        rows.push({
            name: displayName.slice(0, 80),
            cells,
            warnings: [],
            hash,
            entry: {
                platform,
                time,
                date,
                direction,
                merchant: cleanMerchant,
                product: cleanProduct,
                billCategory,
                mappedCategory,
                amount,
                payMethod,
                status,
                tradeNo,
                note,
                hash,
            },
        });
    }

    return {
        platform,
        totalDataRows,
        rows,
        skippedNonExpense,
        skippedClosed,
        skippedDuplicates,
        skippedInvalid,
    };
}
