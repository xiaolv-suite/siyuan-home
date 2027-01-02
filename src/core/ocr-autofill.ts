/**
 * T-P2-08：拍发票 / 药盒 OCR 自动填表（纯解析与安全合并，无 DOM / 无网络）。
 *
 * - 只产出表单可确认的候选值；不写入思源、不覆盖用户已填内容；
 * - 发票：名称 / 金额 / 日期（+ 可推断的分类）；
 * - 药盒：名称 / 有效期 / 分类（+ 明确数量）。
 * 所有日期统一为 YYYY-MM-DD；只有年月的有效期取该月最后一天（说明文字“有效期至 2027-08”含当月）。
 */

export type OcrAutofillModuleId = "assets-real" | "medicine";

export interface OcrAutofillResult {
    moduleId: string;
    fields: Record<string, string | number>;
    matchedKeys: string[];
}

export interface OcrAutofillMergeResult {
    applied: Record<string, string | number>;
    skippedKeys: string[];
}

function cleanText(raw: string): string {
    return String(raw ?? "")
        .replace(/\r\n?/g, "\n")
        .replace(/[\uFF10-\uFF19]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
        .replace(/：/g, ":")
        .replace(/[ \t\u3000]+/g, " ")
        .replace(/【([^】]{1,24})】/g, "$1:")
        .replace(/\n{3,}/g, "\n\n")
        .trim();
}

function pad2(n: number): string {
    return String(n).padStart(2, "0");
}

function validDate(year: number, month: number, day: number): boolean {
    if (year < 1980 || year > 2100 || month < 1 || month > 12 || day < 1 || day > 31) return false;
    const dt = new Date(year, month - 1, day);
    return dt.getFullYear() === year && dt.getMonth() === month - 1 && dt.getDate() === day;
}

function ymd(year: number, month: number, day: number): string {
    return `${year}-${pad2(month)}-${pad2(day)}`;
}

function monthEnd(year: number, month: number): string {
    return ymd(year, month, new Date(year, month, 0).getDate());
}

function addMonthsMonthEnd(baseYear: number, baseMonth: number, months: number): string | undefined {
    if (!Number.isFinite(months) || months <= 0) return undefined;
    const total = baseYear * 12 + (baseMonth - 1) + months;
    const y = Math.floor(total / 12);
    const m = (total % 12) + 1;
    if (m < 1 || m > 12) return undefined;
    return monthEnd(y, m);
}

function extractDateParts(text: string, labelPattern: string): { y: number; m: number; d?: number } | undefined {
    const full = new RegExp(`(?:${labelPattern})[^\\n0-9]{0,12}(\\d{4})\\s*(?:年|[-/.])\\s*(\\d{1,2})(?:\\s*(?:月|[-/.])\\s*(\\d{1,2}))?`, "i").exec(text);
    if (!full) return undefined;
    const y = Number(full[1]);
    const m = Number(full[2]);
    const d = full[3] !== undefined ? Number(full[3]) : undefined;
    if (m < 1 || m > 12) return undefined;
    if (d !== undefined && !validDate(y, m, d)) return undefined;
    return { y, m, d };
}

function dateFromParts(parts: { y: number; m: number; d?: number }): string {
    return parts.d !== undefined ? ymd(parts.y, parts.m, parts.d) : monthEnd(parts.y, parts.m);
}

function extractAnyDate(text: string, requireDay = false): string | undefined {
    const re = /(\d{4})\s*(?:年|[-/.])\s*(\d{1,2})(?:\s*(?:月|[-/.])\s*(\d{1,2}))?/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
        const y = Number(m[1]);
        const mo = Number(m[2]);
        const d = m[3] !== undefined ? Number(m[3]) : undefined;
        if (mo < 1 || mo > 12) continue;
        if (requireDay && d === undefined) continue;
        if (d !== undefined && !validDate(y, mo, d)) continue;
        if (y < 1980 || y > 2100) continue;
        return d !== undefined ? ymd(y, mo, d) : monthEnd(y, mo);
    }
    return undefined;
}

function normalizeMoney(raw: string): number | undefined {
    const cleaned = raw.replace(/[,，\s]/g, "");
    const n = Number(cleaned);
    if (!Number.isFinite(n) || n <= 0 || n >= 1e10) return undefined;
    return Math.round(n * 100) / 100;
}

function extractInvoiceAmount(text: string): number | undefined {
    const strong = [
        /(?:价税合计|含税合计|合计金额|实付金额|应付金额|小写金额|小写|总计|Total)[^\n\d]{0,14}[¥￥]?\s*(\d[\d,]*(?:\.\d{1,2})?)/i,
        /(?:金额合计|合计)[^\n\d]{0,12}[¥￥]\s*(\d[\d,]*(?:\.\d{1,2})?)/i,
        /[¥￥]\s*(\d[\d,]*(?:\.\d{1,2})?)/,
        /(?:金额|amount)[^\n\d]{0,8}(\d[\d,]*(?:\.\d{1,2})?)/i,
    ];
    for (const re of strong) {
        const m = re.exec(text);
        const val = m ? normalizeMoney(m[1]) : undefined;
        if (val !== undefined) return val;
    }
    // 行项目兜底：优先含小数两位的数字（如 "笔记本电脑 1 4999.00 4999.00" 取最后一项）
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    for (const line of lines) {
        if (/(发票|税额|税率|单价|数量|规格|号码|代码|日期)/.test(line)) continue;
        const nums = Array.from(line.matchAll(/(\d{1,8}\.\d{2})\b/g)).map((m) => normalizeMoney(m[1])).filter((v): v is number => v !== undefined);
        if (nums.length) return nums[nums.length - 1];
    }
    return undefined;
}

function labeledValue(text: string, labels: string): string | undefined {
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    const re = new RegExp(`^(?:${labels})\\s*[:：]?\\s*(.*)$`, "i");
    for (let i = 0; i < lines.length; i++) {
        const m = re.exec(lines[i]);
        if (!m) continue;
        const inline = m[1].trim();
        if (inline) return inline;
        for (let j = i + 1; j < lines.length && j <= i + 2; j++) {
            if (lines[j] && !/^(?:规格|型号|单位|数量|单价|金额|税率|税额|备注|地址|电话)/.test(lines[j])) return lines[j];
        }
    }
    return undefined;
}

function cleanItemName(raw: string | undefined): string | undefined {
    if (!raw) return undefined;
    let s = raw.replace(/^[·•\-\s]+/, "").replace(/\s+/g, " ").trim();
    // 发票项目常见 "*电子设备*笔记本电脑"：保留易读的商品名，去掉税分类前缀
    s = s.replace(/^\*[^*]{1,20}\*\s*/, "");
    // 去掉行尾的数量、单价、金额与单位（"笔记本电脑 台 1 4999.00 4999.00"）
    s = s.replace(/\s+(?:台|个|件|套|只|支|盒|瓶|袋|包|册|本)?\s*\d+(?:\.\d+)?(?:\s+\d+(?:\.\d+)?)*\s*$/, "").trim();
    if (s.length < 2 || s.length > 80) return undefined;
    if (/^(?:增值税|电子发票|普通发票|专用发票|发票|购买方|销售方|项目名称|货物或应税劳务|名称)$/.test(s)) return undefined;
    return s;
}

function extractInvoiceName(text: string): string | undefined {
    const labeled = cleanItemName(labeledValue(text, "货物或应税劳务、服务名称|货物或应税劳务|项目名称|商品名称|品名|货物名称|服务名称"));
    if (labeled) return labeled;
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    const excluded = /^(?:增值税|电子发票|普通发票|专用发票|发票|购买方|销售方|纳税人|统一社会信用代码|地址|电话|开户行|账号|备注|开票人|收款人|复核|价税合计|合计|金额|税率|税额|机器编号|校验码|发票号码|发票代码|开票日期)/;
    for (const line of lines) {
        if (excluded.test(line) || /^[*·\s]+$/.test(line)) continue;
        const withStar = /^\*[^*]{1,20}\*\s*(.+)$/.exec(line);
        if (withStar) {
            const cleaned = cleanItemName(line);
            if (cleaned) return cleaned;
        }
        if (/[\u4e00-\u9fff]{2,}/.test(line) && /(?:电脑|手机|相机|耳机|音箱|键盘|鼠标|显示器|电器|空调|冰箱|洗衣机|家具|桌|椅|柜|床|玩具|衣|鞋|包|首饰|运动|器材|设备|耗材|办公)/.test(line)) {
            const cleaned = cleanItemName(line);
            if (cleaned) return cleaned;
        }
    }
    for (const line of lines) {
        if (excluded.test(line) || /[:：]/.test(line)) continue;
        if (/[\u4e00-\u9fff]{2,}/.test(line)) {
            const cleaned = cleanItemName(line);
            if (cleaned) return cleaned;
        }
    }
    return undefined;
}

function inferAssetCategory(text: string): string | undefined {
    if (/(?:笔记本电脑|台式机|电脑|手机|平板|相机|镜头|耳机|音箱|键盘|鼠标|显示器|硬盘|路由器|数码)/.test(text)) return "digital";
    if (/(?:冰箱|洗衣机|空调|电视|微波炉|烤箱|空调|净化器|吸尘器|家电|电器|电饭煲)/.test(text)) return "appliance";
    if (/(?:家具|书桌|桌|椅|沙发|床|衣柜|柜子|橱柜|茶几)/.test(text)) return "furniture";
    if (/(?:衣服|外套|裤|裙|衬衫|T恤|鞋|靴|帽|包的?|服饰)/.test(text)) return "apparel";
    if (/(?:玩具|乐高|积木|模型|手办)/.test(text)) return "toy";
    if (/(?:黄金|金饰|项链|戒指|手镯|珠宝|翡翠|钻石)/.test(text)) return "jewelry";
    if (/(?:球拍|哑铃|跑鞋|瑜伽|健身|运动|骑行|户外)/.test(text)) return "sports";
    if (/(?:收藏|邮票|纪念币|字画|古董)/.test(text)) return "collection";
    return undefined;
}

function extractMedicineName(text: string): string | undefined {
    const labeled = labeledValue(text, "通用名称|药品名称|商品名称|品名|中文名称");
    if (labeled) {
        const name = labeled.replace(/[（(].*?[)）]\s*(?:OTC|甲类|乙类)?/i, "").replace(/\s+/g, " ").trim();
        if (name.length >= 2 && name.length <= 80 && !/^(?:说明书|请仔细阅读)/.test(name)) return name;
    }
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    const form = /(?:片|胶囊|颗粒|口服液|软膏|乳膏|滴眼液|滴鼻液|喷雾剂|注射液|糖浆|散剂|丸|贴剂|凝胶|洗剂|含片|泡腾片|混悬液)/;
    for (const line of lines) {
        if (/^(?:药品说明书|请仔细阅读|OTC|甲类|乙类|国药准字|批准文号|生产企业|有效期|生产日期|规格|成份|成分|性状|功能主治|适应症|用法用量|不良反应|禁忌|注意事项|贮藏|包装)/.test(line)) continue;
        if (form.test(line) && /[\u4e00-\u9fff]{2,}/.test(line)) {
            const name = line.replace(/[:：].*$/, "").replace(/\s+/g, " ").trim();
            if (name.length >= 2 && name.length <= 80) return name;
        }
    }
    return undefined;
}

function inferMedicineCategory(text: string): string | undefined {
    if (/(?:医疗器械|医用口罩|口罩|创可贴|体温计|血压计|血糖仪|检测试纸|医用敷料)/.test(text)) return "device";
    if (/(?:保健食品|食品安全|维生素|钙片|鱼油|益生菌|叶酸|膳食补充|营养补充)/.test(text)) return "supplement";
    if (/(?:外用|软膏|乳膏|涂抹|滴眼液|滴鼻液|喷雾剂|贴剂|洗剂|凝胶)/.test(text)) return "external";
    if (/(?:OTC|非处方药|甲类非处方|乙类非处方)/i.test(text)) return "otc";
    if (/(?:^|[^非])处方药|Rx/i.test(text)) return "rx";
    return undefined;
}

function extractMedicineExpiry(text: string): string | undefined {
    const labeled = extractDateParts(text, "有效期至|失效日期|有效期限至|有效日期|EXP(?:iry)?|Exp");
    if (labeled) return dateFromParts(labeled);
    // “有效期 24 个月” + “生产日期 2025-01-01”
    const prod = extractDateParts(text, "生产日期|制造日期|MFG|MFD");
    const period = /(?:有效期|有效期限|保质期)[^\n\d]{0,8}(\d{1,3})\s*(个月|月|年)/.exec(text);
    if (prod && period) {
        const n = Number(period[1]);
        const months = period[2] === "年" ? n * 12 : n;
        const end = addMonthsMonthEnd(prod.y, prod.m, months);
        if (end) return end;
    }
    if (prod) {
        const yearAfter = /有效期[^\n\d]{0,8}(\d{1,2})\s*年/.exec(text);
        if (yearAfter) {
            const end = addMonthsMonthEnd(prod.y, prod.m, Number(yearAfter[1]) * 12);
            if (end) return end;
        }
    }
    // 药盒通用：有效期至 2027.08 / 2027/08 / 2027-08 / 2027年8月
    const loose = /(?:有效期至|失效日期|有效日期|有效期)[^\n\d]{0,8}(\d{4})\s*(?:年|[-/.])\s*(\d{1,2})(?:\s*(?:月|[-/.])\s*(\d{1,2}))?/.exec(text);
    if (loose) {
        const y = Number(loose[1]);
        const m = Number(loose[2]);
        const d = loose[3] !== undefined ? Number(loose[3]) : undefined;
        if (m >= 1 && m <= 12 && (d === undefined || validDate(y, m, d))) {
            return d !== undefined ? ymd(y, m, d) : monthEnd(y, m);
        }
    }
    // 没有标签时：若含“有效期”/“失效”关键词，取全文第一个可信日期；否则不猜
    if (/(?:有效期|失效|EXP)/i.test(text)) return extractAnyDate(text);
    return undefined;
}

function extractMedicineStock(text: string): number | undefined {
    const m = /(?:数量|库存量|库存|余量|购数量)[^\n\d]{0,6}(\d{1,4})\s*(?:盒|瓶|袋|支|片|粒|丸|贴)?/.exec(text);
    if (!m) return undefined;
    const n = Number(m[1]);
    return Number.isFinite(n) && n > 0 && n <= 9999 ? n : undefined;
}

export function canOcrAutofill(moduleId: string): moduleId is OcrAutofillModuleId {
    return moduleId === "assets-real" || moduleId === "medicine";
}

export function parseOcrAutofill(moduleId: string, rawText: string): OcrAutofillResult {
    const text = cleanText(rawText);
    const fields: Record<string, string | number> = {};
    if (!text || !canOcrAutofill(moduleId)) {
        return { moduleId, fields, matchedKeys: [] };
    }
    if (moduleId === "assets-real") {
        const name = extractInvoiceName(text);
        if (name) fields.name = name;
        const amount = extractInvoiceAmount(text);
        if (amount !== undefined) fields.amount = amount;
        const date = extractDateParts(text, "开票日期|发票日期|消费日期|支付日期|日期") ?? undefined;
        const dateValue = date ? dateFromParts(date) : extractAnyDate(text, true);
        if (dateValue) fields.date = dateValue;
        const category = inferAssetCategory(text);
        if (category) fields.category = category;
    } else {
        const name = extractMedicineName(text);
        if (name) fields.name = name;
        const expiry = extractMedicineExpiry(text);
        if (expiry) fields.expiry = expiry;
        const category = inferMedicineCategory(text);
        if (category) fields.category = category;
        const stock = extractMedicineStock(text);
        if (stock !== undefined) fields.stock_qty = stock;
    }
    return { moduleId, fields, matchedKeys: Object.keys(fields) };
}

/**
 * 仅填补空字段，不覆盖用户已输入 / 已选择的内容；allowedKeys 用于限定当前表单实际可写列。
 */
export function mergeOcrAutofillValues(
    current: Record<string, any>,
    patch: Record<string, any>,
    allowedKeys?: Iterable<string>,
): OcrAutofillMergeResult {
    const allowed = allowedKeys ? new Set(allowedKeys) : null;
    const applied: Record<string, string | number> = {};
    const skippedKeys: string[] = [];
    for (const [key, rawValue] of Object.entries(patch ?? {})) {
        if (allowed && !allowed.has(key)) continue;
        if (rawValue === undefined || rawValue === null || rawValue === "") continue;
        const existing = current?.[key];
        const isEmpty = existing === undefined || existing === null || existing === "" || existing === false
            || (Array.isArray(existing) && existing.length === 0);
        if (!isEmpty) {
            skippedKeys.push(key);
            continue;
        }
        applied[key] = rawValue;
    }
    return { applied, skippedKeys };
}
