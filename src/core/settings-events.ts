/**
 * 设置替换广播（siyuan-home:settings-replaced）的安全载荷。
 *
 * 事件会派发到 window，同页任何插件/脚本都可以监听；因此 detail 只允许携带
 * 插件实例引用与“发生变更的顶层字段名”，绝不携带 settings 全量对象或其值
 * （webhookUrl、guestPinHash、成员生日/证件关联等敏感信息）。
 * 监听方需要读取最新值时，直接读同一 plugin 实例的 plugin.settings。
 */
export const SETTINGS_REPLACED_EVENT = "siyuan-home:settings-replaced";

export interface SettingsReplacedDetail {
    /** 仅插件实例引用（监听方用于过滤本插件/读取已更新的 plugin.settings） */
    plugin: unknown;
    /** 发生变更的顶层设置字段名（仅名称，不含任何取值或敏感数据） */
    changedKeys: string[];
}

export function changedSettingsKeys(previous: unknown, next: unknown): string[] {
    if (!previous || typeof previous !== "object" || !next || typeof next !== "object") return [];
    const prev = previous as Record<string, unknown>;
    const nextRec = next as Record<string, unknown>;
    const keys = new Set([...Object.keys(prev), ...Object.keys(nextRec)]);
    const changed: string[] = [];
    for (const key of [...keys].sort()) {
        if (JSON.stringify(prev[key]) !== JSON.stringify(nextRec[key])) changed.push(key);
    }
    return changed;
}

export function buildSettingsReplacedDetail(plugin: unknown, changedKeys: readonly string[]): SettingsReplacedDetail {
    return { plugin, changedKeys: Array.from(new Set(changedKeys)) };
}

export function dispatchSettingsReplaced(plugin: unknown, changedKeys: readonly string[]): SettingsReplacedDetail {
    const detail = buildSettingsReplacedDetail(plugin, changedKeys);
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(SETTINGS_REPLACED_EVENT, { detail }));
    }
    return detail;
}
