/**
 * 各高频业务分类的一键建档模板（Presets / Templates）：
 * 覆盖证件、囤货、药箱、家务、合同等高频场景，提供开箱即用的标准名称、分类与常用位置预设，
 * 赋能大量数据录入时“一键带入骨架、只需微调存盘”的高效动线。
 * 纯函数配置，100% 可单元测试。
 */

export interface QuickRecordTemplate {
    id: string;
    label: string; // 模板展示名称，如 "居民身份证"
    icon?: string;
    values: Record<string, string | number | boolean>; // 自动填充的字段集合
}

const tpl = (id: string, label: string, icon: string, values: Record<string, string | number | boolean>): QuickRecordTemplate => ({ id, label, icon, values });

export const QUICK_TEMPLATES: Record<string, QuickRecordTemplate[]> = {
    certs: [
        tpl("id_card", "居民身份证", "🪪", { name: "居民身份证", category: "id", store_place: "主卧抽屉" }),
        tpl("passport", "中国护照", "🛂", { name: "中华人民共和国护照", category: "passport", store_place: "主卧抽屉" }),
        tpl("driver_lic", "驾驶证", "🚗", { name: "机动车驾驶证", category: "driver_license", store_place: "随身包" }),
        tpl("hkmo_permit", "港澳通行证", "🎫", { name: "往来港澳通行证", category: "hkmo_permit", store_place: "主卧抽屉" }),
        tpl("vehicle_lic", "行驶证", "🚙", { name: "机动车行驶证", category: "vehicle_lic", store_place: "车内储物盒" }),
        tpl("marriage_cert", "结婚证", "💍", { name: "结婚证", category: "other", store_place: "重要文件盒" }),
        tpl("grad_cert", "学历毕业证", "🎓", { name: "普通高等教育毕业证书", category: "graduation_cert", store_place: "书房文件柜" }),
    ],
    stock: [
        tpl("paper_tissue", "抽纸/卷纸", "🧻", { name: "抽纸", category: "paper", qty: 1, low_stock_at: 2, location: "客厅储物柜" }),
        tpl("laundry_detergent", "洗衣液/除菌液", "🧴", { name: "洗衣液", category: "daily_chem", qty: 1, low_stock_at: 1, location: "阳台柜" }),
        tpl("food_staple", "大米/食用油", "🍚", { name: "大米", category: "food_st", qty: 1, low_stock_at: 1, location: "厨房储藏柜" }),
        tpl("emergency_mask", "医用口罩/消毒", "😷", { name: "医用外科口罩", category: "emergency_st", qty: 1, low_stock_at: 2, location: "玄关柜" }),
        tpl("garbage_bags", "加厚垃圾袋", "🛍️", { name: "加厚垃圾袋", category: "daily_chem", qty: 1, low_stock_at: 2, location: "厨房抽屉" }),
    ],
    medicine: [
        tpl("cold_fever", "感冒退烧", "🌡️", { name: "布洛芬缓释胶囊", category: "otc", stock_qty: 1, low_stock_at: 1, location: "客厅药箱" }),
        tpl("first_aid", "外用创伤消炎", "🩹", { name: "碘伏棉签 / 创口贴", category: "external", stock_qty: 1, low_stock_at: 1, location: "客厅药箱" }),
        tpl("stomach_care", "肠胃消化", "💊", { name: "健胃消食片", category: "otc", stock_qty: 1, low_stock_at: 1, location: "客厅药箱" }),
        tpl("allergy_care", "抗过敏常备", "🌿", { name: "氯雷他定片", category: "otc", stock_qty: 1, low_stock_at: 1, location: "客厅药箱" }),
    ],
    chores: [
        tpl("floor_clean", "扫地拖地吸尘", "🧹", { name: "全屋扫地拖地", category: "cleaning" }),
        tpl("bedding_change", "换洗床单被罩", "🛏️", { name: "换洗全家床单被套", category: "cleaning" }),
        tpl("kitchen_deep", "厨房油烟清洁", "🧽", { name: "清洗油烟机与灶台", category: "cleaning" }),
        tpl("trash_clear", "垃圾清运回收", "🗑️", { name: "清空垃圾桶与硬纸板", category: "cleaning" }),
    ],
    contracts: [
        tpl("rent_contract", "房屋租赁合同", "🏠", { name: "房屋租赁协议", category: "rent", auto_renew: false }),
        tpl("labor_contract", "劳动工作合同", "💼", { name: "全日制劳动合同", category: "labor", auto_renew: true }),
        tpl("property_agreement", "物业服务协议", "🏢", { name: "住宅物业服务合同", category: "property_ct" }),
    ],
    shopping: [
        tpl("grocery_food", "买菜生鲜", "🥬", { name: "买菜生鲜", category: "food_sh", qty: 1 }),
        tpl("daily_need", "日用百货", "🧴", { name: "日用补货", category: "daily", qty: 1 }),
        tpl("supermarket", "超市采买", "🛒", { name: "商超采购", category: "daily", channel: "山姆/商超", qty: 1 }),
        tpl("digital_gear", "数码耗材", "🔌", { name: "数码配件", category: "digital", qty: 1 }),
    ],
    favors: [
        tpl("wedding_gift", "婚礼随礼", "🧧", { name: "婚礼随礼", category: "wedding", direction: "out" }),
        tpl("full_moon_gift", "满月/百日礼", "👶", { name: "满月礼金", category: "full_moon", direction: "out" }),
        tpl("birthday_gift", "生日礼金", "🎂", { name: "生日红包", category: "birthday_fv", direction: "out" }),
        tpl("receive_gift", "收到礼金", "🎁", { name: "收到礼金", category: "other_fv", direction: "in" }),
    ],
    insurance: [
        tpl("medical_ins", "百万医疗险", "🏥", { name: "百万医疗险", category: "health", status: "in_force", pay_cycle: "year" }),
        tpl("critical_ins", "重疾保障", "🛡️", { name: "终身重疾险", category: "critical", status: "paying", pay_cycle: "year" }),
        tpl("car_ins", "机动车商业险", "🚘", { name: "机动车车险", category: "vehicle", status: "in_force", pay_cycle: "year" }),
    ],
    memberships: [
        tpl("video_vip", "影音会员", "📺", { name: "视频网站年卡", category: "subscription", status: "active", cycle: "year", auto_renew: true }),
        tpl("cloud_drive", "云盘扩容", "☁️", { name: "网盘云存储", category: "subscription", status: "active", cycle: "year", auto_renew: true }),
        tpl("gym_card", "健身/生活卡", "🏋️", { name: "健身/商超会员卡", category: "member_card", status: "active", cycle: "year" }),
    ],
    vehicles: [
        tpl("family_suv", "家用 SUV", "🚙", { name: "家用 SUV", energy_type: "hybrid" }),
        tpl("family_ev", "纯电通勤车", "⚡", { name: "纯电代步车", energy_type: "electric" }),
        tpl("family_sedan", "燃油轿车", "🚗", { name: "家用轿车", energy_type: "gasoline" }),
    ],
};

const LAST_TPL_KEY = "lv_home_last_quick_tpl_v1";
const LAST_TPL_TTL_MS = 24 * 60 * 60 * 1000;
/** 隐私敏感模块（健康/育儿/成员生日/证件/药品/保单金额/合同）：明文绝不在 localStorage 缓存「复用上一条」 */
const PRIVATE_QUICK_MODULES = new Set(["health", "parenting", "members", "certs", "medicine", "insurance", "contracts"]);
const SENSITIVE_QUICK_VALUE_KEY_RE = /^(?:id_?card|cert_?id|id_?number|phone|mobile|email|birthday|diagnosis|note|notes|remarks?|premium|coverage|insured_amount|sum_insured)$/i;
const lastTemplateMemory = new Map<string, QuickRecordTemplate>();

interface StoredQuickTemplate extends QuickRecordTemplate {
    savedAt?: number;
}

function loadStoredTemplates(): { map: Record<string, StoredQuickTemplate>; changed: boolean } {
    if (typeof localStorage === "undefined") return { map: {}, changed: false };
    try {
        const raw = localStorage.getItem(LAST_TPL_KEY);
        if (!raw) return { map: {}, changed: false };
        let parsed: unknown;
        try {
            parsed = JSON.parse(raw);
        } catch {
            return { map: {}, changed: true };
        }
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return { map: {}, changed: true };
        const now = Date.now();
        const map: Record<string, StoredQuickTemplate> = {};
        let changed = false;
        for (const [moduleId, entry] of Object.entries(parsed as Record<string, StoredQuickTemplate>)) {
            if (PRIVATE_QUICK_MODULES.has(moduleId)) {
                changed = true;
                continue;
            }
            if (!entry || typeof entry !== "object" || !entry.values || typeof entry.values !== "object") {
                changed = true;
                continue;
            }
            if (typeof entry.savedAt !== "number" || !Number.isFinite(entry.savedAt) || now - entry.savedAt > LAST_TPL_TTL_MS || now < entry.savedAt) {
                changed = true;
                continue;
            }
            map[moduleId] = entry;
        }
        if (Object.keys(map).length !== Object.keys(parsed as object).length) changed = true;
        return { map, changed };
    } catch {
        return { map: {}, changed: false };
    }
}

function writeStoredTemplates(map: Record<string, StoredQuickTemplate>): void {
    if (typeof localStorage === "undefined") return;
    if (Object.keys(map).length === 0) localStorage.removeItem(LAST_TPL_KEY);
    else localStorage.setItem(LAST_TPL_KEY, JSON.stringify(map));
}

/** 清除全部「复用上一条」缓存（卸载/隐私清理） */
export function clearLastQuickTemplates(): void {
    lastTemplateMemory.clear();
    try {
        if (typeof localStorage !== "undefined") localStorage.removeItem(LAST_TPL_KEY);
    } catch { /* soft */ }
}

/** 记住某模块最近一次保存成功的参数，支持「复用上一条」 */
export function saveLastQuickTemplate(
    moduleId: string,
    values: Record<string, string | number | boolean | undefined>,
    options: { persist?: boolean } = {},
): void {
    if (!moduleId || PRIVATE_QUICK_MODULES.has(moduleId) || options.persist === false) return;
    const cleaned: Record<string, string | number | boolean> = {};
    for (const [k, v] of Object.entries(values ?? {})) {
        if (v === undefined || v === "" || SENSITIVE_QUICK_VALUE_KEY_RE.test(k)) continue;
        cleaned[k] = v;
    }
    if (Object.keys(cleaned).length === 0) return;
    const record: QuickRecordTemplate = {
        id: `__last_${moduleId}`,
        label: cleaned.name ? `复用：${String(cleaned.name).slice(0, 12)}` : "复用上一条",
        icon: "🔁",
        values: cleaned,
    };
    lastTemplateMemory.set(moduleId, record);
    try {
        const { map } = loadStoredTemplates();
        map[moduleId] = { ...record, savedAt: Date.now() };
        writeStoredTemplates(map);
    } catch { /* soft */ }
}

/** 读取某模块「复用上一条」模板 */
export function getLastQuickTemplate(moduleId: string): QuickRecordTemplate | undefined {
    if (!moduleId || PRIVATE_QUICK_MODULES.has(moduleId)) return undefined;
    const mem = lastTemplateMemory.get(moduleId);
    if (mem) return mem;
    try {
        const { map, changed } = loadStoredTemplates();
        if (changed) writeStoredTemplates(map);
        const entry = map[moduleId];
        if (entry?.values) {
            return { id: entry.id, label: entry.label, icon: entry.icon, values: entry.values };
        }
    } catch { /* soft */ }
    return undefined;
}

/**
 * 获取指定模块的快速录入模板列表
 */
export function getQuickTemplates(moduleId: string): QuickRecordTemplate[] {
    return QUICK_TEMPLATES[moduleId] ?? [];
}
