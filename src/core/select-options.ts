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

export interface SelectEditor {
    /** 挂载到表单行的元素（combobox 时是包裹 input + datalist 的容器） */
    element: HTMLElement;
    /** 读值/聚焦/禁用用的原生控件 */
    control: HTMLSelectElement | HTMLInputElement;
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

/** 构造闭集下拉或 combobox；allowCustom 时输入允许任意文本，保存仍写原生 select 值。 */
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
        addOption("", "");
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
    const listId = `lv-combo-options-${colKey.replace(/[^\w-]/g, "_")}`;
    input.setAttribute("list", listId);
    const placeholderFallback = t("ledger.categoryCustomPlaceholder");
    input.placeholder = opts.placeholder
        ?? (placeholderFallback !== "ledger.categoryCustomPlaceholder" ? placeholderFallback : "选择或输入新分类");
    input.disabled = Boolean(opts.disabled);
    // 已知值显示翻译后的标签；自定义值原样显示，保存时再按标签反查回枚举键。
    input.value = current ? (options.includes(current) ? labelOf(current) : current) : "";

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
        get: () => input.value,
        set: (value: string) => { input.value = value; },
    };
}
