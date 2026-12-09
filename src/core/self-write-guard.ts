/**
 * 本机自写静默追踪器（Self-Write Silence Guard）
 * 用于识别 SiYuan 3.9+ 对 plugin.saveData() 的本机 dataChanges 同步回弹，
 * 防止本机写盘反过来触发 onDataChanged -> refreshHub -> saveData 的乒乓死循环。
 */

interface SelfWriteState {
    inFlight: number;
    lastWriteAt: number;
}

const selfWriteByPlugin = new WeakMap<object, SelfWriteState>();

function getState(plugin: unknown): SelfWriteState | undefined {
    if (!plugin || typeof plugin !== "object") return undefined;
    let state = selfWriteByPlugin.get(plugin);
    if (!state) {
        state = { inFlight: 0, lastWriteAt: 0 };
        selfWriteByPlugin.set(plugin, state);
    }
    return state;
}

export function beginPluginSelfWrite(plugin: unknown): void {
    const state = getState(plugin);
    if (!state) return;
    state.inFlight += 1;
    state.lastWriteAt = Date.now();
}

export function endPluginSelfWrite(plugin: unknown): void {
    const state = getState(plugin);
    if (!state) return;
    state.inFlight = Math.max(0, state.inFlight - 1);
    state.lastWriteAt = Date.now();
}

export function isWithinSelfWriteWindow(plugin: unknown, windowMs = 3000): boolean {
    if (!plugin || typeof plugin !== "object") return false;
    const state = selfWriteByPlugin.get(plugin);
    if (!state) return false;
    if (state.inFlight > 0) return true;
    return state.lastWriteAt > 0 && Date.now() - state.lastWriteAt < windowMs;
}
