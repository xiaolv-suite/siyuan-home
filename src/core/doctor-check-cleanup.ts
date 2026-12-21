/**
 * 本地 Doctor 探针精确注销（HM-A-12）。
 *
 * 共享 lv-en-wire 只暴露 registerDoctorChecks（按 id 覆盖），没有 unregister；
 * 这里按共享注册表实存的全局槽位（`__LV_DOCTOR_CHECKS__`）移除「同 id 且同 run 引用」
 * 的本仓探针，绝不误删其他插件/后续重新注册的同 id 项；清理失败静默容错。
 */
export function unregisterDoctorCheck(id: string, run: unknown): void {
    try {
        const registry = (globalThis as any)?.__LV_DOCTOR_CHECKS__;
        if (!Array.isArray(registry)) return;
        for (let i = registry.length - 1; i >= 0; i--) {
            const item = registry[i];
            if (item && item.id === id && item.run === run) {
                registry.splice(i, 1);
            }
        }
    } catch {
        /* soft: 探针清理失败不得影响卸载 */
    }
}
