export interface QuickDefaults {
    fuelVehicleId?: string;
    fuelKind?: "fuel" | "charging";
    fuelGrade?: string;
    fuelPrice?: number;
    fuelAmount?: number;
    fuelLiters?: number;
    fuelIsFull?: boolean;
    chargingMode?: string;
    chargePrice?: number;
    chargeAmount?: number;
    chargeLiters?: number;
    chargeIsFull?: boolean;
    vitalMemberId?: string;
    vitalMetricType?: "bp" | "glucose" | "weight" | "temp";
    choreMemberId?: string;
    choreMemberIds?: string[];
    choreRowId?: string;
    shoppingCategory?: string;
    snippetTag?: string;
}

const KEY = "siyuan_home_quick_defaults";

export function loadQuickDefaults(plugin?: any): QuickDefaults {
    try {
        const raw = typeof window !== "undefined" && window.localStorage?.getItem(KEY);
        if (raw) return JSON.parse(raw);
    } catch { /* soft */ }
    return plugin?.runtime?.quickDefaults ?? {};
}

/** HM-P0-2：只有真实提供的单价（已有保存值或用户手动输入）才写入默认值，绝不回写硬编码估价。 */
export function buildFuelingQuickDefaults(input: {
    vehicleId: string;
    kind: "fuel" | "charging";
    unitPrice?: number;
    amount?: number;
    liters?: number;
    isFull?: boolean;
    fuelGrade?: string;
    chargingMode?: string;
}): Partial<QuickDefaults> {
    const validPrice = typeof input.unitPrice === "number" && Number.isFinite(input.unitPrice) && input.unitPrice > 0
        ? input.unitPrice
        : undefined;
    const base: Partial<QuickDefaults> = { fuelVehicleId: input.vehicleId, fuelKind: input.kind };
    if (input.kind === "charging") {
        return {
            ...base,
            chargingMode: input.chargingMode,
            ...(validPrice !== undefined ? { chargePrice: validPrice } : {}),
            ...(input.amount !== undefined ? { chargeAmount: input.amount } : {}),
            ...(input.liters !== undefined ? { chargeLiters: input.liters } : {}),
            ...(input.isFull !== undefined ? { chargeIsFull: input.isFull } : {}),
        };
    }
    return {
        ...base,
        fuelGrade: input.fuelGrade,
        ...(validPrice !== undefined ? { fuelPrice: validPrice } : {}),
        ...(input.amount !== undefined ? { fuelAmount: input.amount } : {}),
        ...(input.liters !== undefined ? { fuelLiters: input.liters } : {}),
        ...(input.isFull !== undefined ? { fuelIsFull: input.isFull } : {}),
    };
}

export function saveQuickDefaults(plugin: any, patch: Partial<QuickDefaults>): void {
    const cur = loadQuickDefaults(plugin);
    const next = { ...cur, ...patch };
    try {
        if (typeof window !== "undefined" && window.localStorage) {
            window.localStorage.setItem(KEY, JSON.stringify(next));
        }
    } catch { /* soft */ }
    if (plugin) {
        if (!plugin.runtime) plugin.runtime = {};
        plugin.runtime.quickDefaults = next;
    }
}
