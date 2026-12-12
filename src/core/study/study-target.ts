/**
 * 学业二级页跳转意图（12.15）：
 * 入口（成员卡 / 台账页头）先写目标，再切到 study；study 挂载或 version 变化时消费。
 * WeakMap 按 plugin 实例隔离，避免多面板/多工作区串目标。
 */
export interface StudyScreenTarget {
    childId?: string;
    term?: string;
    tab?: "scores" | "homework" | "schooling";
}

const targets = new WeakMap<object, StudyScreenTarget>();

/** 记录一次学业页跳转意图；后写覆盖先写（同一次点击只保留最终意图）。 */
export function requestStudyScreen(plugin: object, target: StudyScreenTarget = {}): void {
    targets.set(plugin, { ...target });
}

/** 取出并清空意图；无意图返回 undefined。 */
export function consumeStudyTarget(plugin: object): StudyScreenTarget | undefined {
    const target = targets.get(plugin);
    if (!target) return undefined;
    targets.delete(plugin);
    return target;
}
