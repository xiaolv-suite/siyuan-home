/**
 * T-P1-09 小驴管家 · 30 秒可逆体验沙盒（纯内存，零持久化）
 * - 5 个默认本：证件 / 健康 / 资产 / 药品 / 会员，各带示例行与提醒
 * - 不写 settings、不写思源 AV/块、不调用任何本地存储（清空即归零）
 * - 进入/选本/模拟使用/处理提醒/清空均幂等
 */

export const HOME_SANDBOX_LEDGER_COUNT = 5;
export const HOME_SANDBOX_TITLE = "30 秒体验沙盒 · 5 默认本";

export interface HomeSandboxItem {
    id: string;
    title: string;
    fields: readonly string[];
    badge?: string;
}

export interface HomeSandboxReminder {
    id: string;
    title: string;
    due: string;
    done: boolean;
}

export interface HomeSandboxLedger {
    id: string;
    name: string;
    icon: string;
    summary: string;
    items: HomeSandboxItem[];
    reminders: HomeSandboxReminder[];
}

export interface HomeSandboxState {
    active: boolean;
    ledgers: HomeSandboxLedger[];
    activeLedgerId: string | null;
    handledReminderIds: string[];
    usedItemIds: string[];
    lastUsedId: string | null;
    openedAt: number | null;
}

export const HOME_SANDBOX_LEDGERS: readonly HomeSandboxLedger[] = Object.freeze([
    {
        id: "certs",
        name: "证件",
        icon: "idCard",
        summary: "证件有效期与签注提醒",
        items: [
            { id: "certs-passport", title: "护照", fields: ["有效期至 2027-06-30", "保管人：本人"], badge: "有效" },
            { id: "certs-idcard", title: "身份证", fields: ["有效期至 2030-12-31", "复印件 2 份"], badge: "有效" },
        ],
        reminders: [
            { id: "certs-rem-passport", title: "护照到期前 6 个月续办", due: "2027-06-30", done: false },
            { id: "certs-rem-residence", title: "居住证签注", due: "2027-03-15", done: false },
        ],
    },
    {
        id: "health",
        name: "健康",
        icon: "heartPulse",
        summary: "体检、复诊与随访安排",
        items: [
            { id: "health-checkup", title: "年度体检", fields: ["2027-05-20 08:30", "社区医院 · 空腹"], badge: "已预约" },
            { id: "health-dental", title: "牙科洗牙", fields: ["2026-12-18 14:00", "口腔门诊 · 既往史无"], badge: "已完成" },
        ],
        reminders: [
            { id: "health-rem-checkup", title: "年度体检", due: "2027-05-20", done: false },
            { id: "health-rem-dental", title: "牙科复诊", due: "2027-01-12", done: false },
        ],
    },
    {
        id: "assets-real",
        name: "资产",
        icon: "box",
        summary: "耐用品与保修/保险到期",
        items: [
            { id: "assets-laptop", title: "笔记本电脑", fields: ["2026-11-02 购入 5999 元", "保修至 2028-11-02"], badge: "在保" },
            { id: "assets-car", title: "家用汽车", fields: ["保险至 2027-09-30", "年检至 2027-08-31"], badge: "正常" },
        ],
        reminders: [
            { id: "assets-rem-car", title: "车险续保", due: "2027-09-30", done: false },
            { id: "assets-rem-laptop", title: "电脑保修到期检查", due: "2028-11-02", done: false },
        ],
    },
    {
        id: "medicine",
        name: "药品",
        icon: "medicine",
        summary: "家庭常备药余量与保质期",
        items: [
            { id: "medicine-ibuprofen", title: "布洛芬", fields: ["剩余 8 粒 · 保质期至 2027-08-31", "低于 5 粒提醒补货"], badge: "充足" },
            { id: "medicine-bandage", title: "创可贴", fields: ["剩余 12 片 · 保质期至 2027-12-31", "存放于客厅药箱"], badge: "充足" },
        ],
        reminders: [
            { id: "medicine-rem-ibuprofen", title: "布洛芬补货", due: "2027-08-01", done: false },
            { id: "medicine-rem-bandage", title: "创可贴余量检查", due: "2027-06-01", done: false },
        ],
    },
    {
        id: "memberships",
        name: "会员",
        icon: "star",
        summary: "订阅续费与自动扣款",
        items: [
            { id: "memberships-video", title: "视频会员", fields: ["月付 25 元", "下次续费 2027-01-12 · 自动续费"], badge: "2 天后" },
            { id: "memberships-cloud", title: "云存储", fields: ["年付 198 元", "下次续费 2027-04-01"], badge: "正常" },
        ],
        reminders: [
            { id: "memberships-rem-video", title: "视频会员续费确认", due: "2027-01-12", done: false },
            { id: "memberships-rem-cloud", title: "云存储续费确认", due: "2027-04-01", done: false },
        ],
    },
]);

function cloneLedgers(): HomeSandboxLedger[] {
    return HOME_SANDBOX_LEDGERS.map((ledger) => ({
        ...ledger,
        items: ledger.items.map((item) => ({ ...item, fields: [...item.fields] })),
        reminders: ledger.reminders.map((reminder) => ({ ...reminder })),
    }));
}

export function createCleanHomeSandboxState(): HomeSandboxState {
    return {
        active: false,
        ledgers: [],
        activeLedgerId: null,
        handledReminderIds: [],
        usedItemIds: [],
        lastUsedId: null,
        openedAt: null,
    };
}

/** 进入沙盒：幂等——已激活且 5 本齐全时返回原对象。 */
export function enterHomeSandbox(state: HomeSandboxState | null | undefined, now: number = Date.now()): HomeSandboxState {
    if (state && state.active && state.ledgers.length === HOME_SANDBOX_LEDGER_COUNT) return state;
    return {
        active: true,
        ledgers: cloneLedgers(),
        activeLedgerId: HOME_SANDBOX_LEDGERS[0]!.id,
        handledReminderIds: [],
        usedItemIds: [],
        lastUsedId: null,
        openedAt: now,
    };
}

export function selectHomeSandboxLedger(state: HomeSandboxState, ledgerId: string): HomeSandboxState {
    if (!state.active || !state.ledgers.some((ledger) => ledger.id === ledgerId)) return state;
    if (state.activeLedgerId === ledgerId) return state;
    return { ...state, activeLedgerId: ledgerId };
}

/** 模拟使用示例行：只记录沙盒内使用痕迹，不写任何真实台账。 */
export function useHomeSandboxItem(state: HomeSandboxState, ledgerId: string, itemId: string): HomeSandboxState {
    const ledger = state.ledgers.find((item) => item.id === ledgerId);
    if (!state.active || !ledger?.items.some((item) => item.id === itemId)) return state;
    if (state.lastUsedId === itemId && state.usedItemIds.includes(itemId)) return state;
    return {
        ...state,
        usedItemIds: state.usedItemIds.includes(itemId) ? state.usedItemIds : [...state.usedItemIds, itemId],
        lastUsedId: itemId,
    };
}

/** 处理/撤销示例提醒：只改内存标记。 */
export function toggleHomeSandboxReminder(state: HomeSandboxState, reminderId: string): HomeSandboxState {
    const exists = state.ledgers.some((ledger) => ledger.reminders.some((reminder) => reminder.id === reminderId));
    if (!state.active || !exists) return state;
    const handled = state.handledReminderIds.includes(reminderId);
    return {
        ...state,
        handledReminderIds: handled
            ? state.handledReminderIds.filter((id) => id !== reminderId)
            : [...state.handledReminderIds, reminderId],
    };
}

/** 一键彻底清空：返回未激活空状态，重复调用结果一致。 */
export function clearHomeSandbox(): HomeSandboxState {
    return createCleanHomeSandboxState();
}

export function isHomeSandboxClean(state: HomeSandboxState | null | undefined): boolean {
    if (!state) return true;
    return (
        state.active === false &&
        state.ledgers.length === 0 &&
        state.activeLedgerId === null &&
        state.handledReminderIds.length === 0 &&
        state.usedItemIds.length === 0 &&
        state.lastUsedId === null &&
        state.openedAt === null
    );
}
