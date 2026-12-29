/**
 * select 选项来源合并与控件构造。
 *
 * 编辑器读取的选项 = schema 写死枚举 ∪ 表里真实列选项（用户在思源原生 AV 里新增过）
 * ∪ 当前值。这样：
 * - 自定义/原生新增的选项在插件编辑器里可见可改；
 * - 当前值永远在列表中，打开编辑器不会显示为空，保存也不会把未知值清空。
 *
 * 「分类」类字段 `allowCustom` 时构造 combobox（可下拉可输入），写入仍走内核原生 select，
 * 内核会自动为不存在的值新建选项（只增不删）。
 */

import { isImeComposing } from "@/libs/core/lv-ime";
import { optLabel } from "./format";

/** 归一化选项来源：schema 的 string[] 与内核列的 {name,color}[] 都转成去重字符串数组。 */
export function normalizeOptionList(raw: unknown): string[] {
    if (!Array.isArray(raw)) return [];
    const out: string[] = [];
    for (const entry of raw) {
        const name = typeof entry === "string"
            ? entry
            : String((entry as any)?.name ?? (entry as any)?.content ?? "");
        const trimmed = name.trim();
        if (trimmed && !out.includes(trimmed)) out.push(trimmed);
    }
    return out;
}

/** 合并 schema 选项、表内真实选项与当前值（当前值放最后，保证一定可选）。 */
export function mergeSelectOptions(schemaOptions: unknown, liveOptions: unknown, current?: unknown): string[] {
    const out = normalizeOptionList(schemaOptions);
    for (const opt of normalizeOptionList(liveOptions)) {
        if (!out.includes(opt)) out.push(opt);
    }
    const cur = typeof current === "string" ? current.trim() : "";
    if (cur && !out.includes(cur)) out.push(cur);
    return out;
}

/** 从 renderAttributeView 的列清单里取某列的活选项（列 id = 台账列 keyID）。 */
export function liveSelectOptions(avCols: any[] | undefined, keyID: string | undefined): string[] {
    if (!keyID || !Array.isArray(avCols)) return [];
    const live = avCols.find((c) => c && String(c.id ?? "") === String(keyID));
    return normalizeOptionList(live?.options);
}

/** schema 选项 → i18n 标签（缺键回退原值）。 */
export type OptionLabeler = (opt: string) => string;

/**
 * 把编辑器里可能出现的「展示标签 / 枚举键 / 大小写变体」统一映射回规范枚举键。
 * 自定义值原样返回（allowCustom 时由调用方 preserveUnknown 保留）。
 * 这是「只改备注也把 category 从 id 覆写成 身份」这类问题的唯一收口点：
 * combobox / 表单保存都必须拿规范键，而不是界面标签。
 */
export function canonicalSelectValue(raw: unknown, options: readonly string[], labelOf: OptionLabeler): string {
    const text = String(raw ?? "").trim();
    if (!text) return "";
    if (options.includes(text)) return text;
    const lower = text.toLowerCase();
    const byLabel = options.find((opt) => labelOf(opt).trim().toLowerCase() === lower);
    if (byLabel) return byLabel;
    const byKeyCase = options.find((opt) => opt.toLowerCase() === lower);
    return byKeyCase ?? text;
}

/** 规范枚举键 → 界面展示：已知值显示翻译标签，自定义值原样显示。 */
export function selectDisplayValue(value: unknown, options: readonly string[], labelOf: OptionLabeler): string {
    const text = typeof value === "string" ? value : "";
    if (!text) return "";
    return options.includes(text) ? labelOf(text) : text;
}

/**
 * combobox 的 input / compositionend 事件是否应立即写入表单：
 * - IME 合成期一律跳过（Chromium 拼音选词上屏时最后一个 input 事件 isComposing=true）；
 * - certs 分类切换要过草稿保护，延迟到 change 统一处理；
 * - 其余场景（含 compositionend 的 isComposing=false）立即写入，
 *   否则选词后不失焦直接点保存会丢值。
 */
export function shouldSyncComboboxInput(
    event: unknown,
    opts?: { deferToChange?: boolean },
): boolean {
    const composing = isImeComposing(event as any);
    if (composing) return false;
    return !opts?.deferToChange;
}

export interface SelectEditor {
    /** 挂载到表单行的元素（combobox 时是包裹 input + datalist 的容器） */
    element: HTMLElement;
    /** 读值/聚焦/禁用用的原生控件 */
    control: HTMLSelectElement | HTMLInputElement;
    /** 规范枚举键（不是界面标签） */
    get(): string;
    set(value: string): void;
}

export interface SelectEditorOptions {
    colKey: string;
    t: (k: string) => string;
    options: string[];
    value?: unknown;
    /** 分类类字段：可下拉可输入新值 */
    allowCustom?: boolean;
    className?: string;
    /** combobox 的输入提示（仅 allowCustom） */
    placeholder?: string;
    disabled?: boolean;
}

/** 构造闭集下拉或 combobox；allowCustom 时输入允许任意文本，get() 始终返回规范枚举键。 */
export function buildSelectEditor(doc: Document, opts: SelectEditorOptions): SelectEditor {
    const { colKey, t, options } = opts;
    const current = typeof opts.value === "string" ? opts.value : String(opts.value ?? "");
    const className = opts.className ?? "b3-select";
    const labelOf = (opt: string) => optLabel(t, colKey, opt);

    if (!opts.allowCustom) {
        const select = doc.createElement("select");
        select.className = className;
        const addOption = (value: string, label: string) => {
            const option = doc.createElement("option");
            option.value = value;
            option.textContent = label;
            select.appendChild(option);
        };
        addOption("", opts.placeholder ?? "");
        for (const opt of options) addOption(opt, labelOf(opt));
        select.value = current;
        select.disabled = Boolean(opts.disabled);
        return {
            element: select,
            control: select,
            get: () => select.value,
            set: (value: string) => { select.value = value; },
        };
    }

    const wrapper = doc.createElement("span");
    wrapper.className = "lv-combo-select";
    const input = doc.createElement("input");
    input.type = "text";
    input.className = "b3-text-field fn__flex-1";
    input.autocomplete = "off";
    // 同页可能出现多个浮层（新建记录 / 详情抽屉 / 快速记录），datalist id 必须唯一。
    comboSeq += 1;
    const listId = `lv-combo-options-${colKey.replace(/[^\w-]/g, "_")}-${comboSeq}`;
    input.setAttribute("list", listId);
    const placeholderFallback = t("ledger.categoryCustomPlaceholder");
    input.placeholder = opts.placeholder
        ?? (placeholderFallback !== "ledger.categoryCustomPlaceholder" ? placeholderFallback : "选择或输入新分类");
    input.disabled = Boolean(opts.disabled);
    // 已知值显示翻译后的标签；自定义值原样显示。get() 会反查回枚举键。
    const toDisplay = (value: string) => selectDisplayValue(value, options, labelOf);
    input.value = toDisplay(current);

    const datalist = doc.createElement("datalist");
    datalist.id = listId;
    for (const opt of options) {
        const option = doc.createElement("option");
        option.value = labelOf(opt);
        datalist.appendChild(option);
    }
    wrapper.appendChild(input);
    wrapper.appendChild(datalist);

    return {
        element: wrapper,
        control: input,
        get: () => canonicalSelectValue(input.value, options, labelOf),
        set: (value: string) => { input.value = toDisplay(value); },
    };
}

/** combobox 的自增序号：避免同页多个浮层复用同一 datalist id。 */
let comboSeq = 0;
