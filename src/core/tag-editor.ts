/**
 * 标签（mSelect）自由输入 chips 编辑器。
 * 详情抽屉 / 行内编辑 / 编辑全部 / 新建记录共用同一实现，避免各编辑面行为漂移：
 * 回车或分隔符（, ， 、 ; ；）提交、点击 chip 删除、IME 合成期 Enter 让路、去重去空。
 */

import { isImeComposing } from "@/libs/core/lv-ime";
import { optLabel } from "./format";

const TAG_SEPARATOR = /[,，、;；]+/;
const TAG_SEPARATOR_KEYS = new Set([",", "，", "、", ";", "；"]);

/** 解析标签输入：数组直接清洗；字符串按 , ， 、 ; ； 分隔；去空去重。 */
export function parseTagTokens(raw: unknown): string[] {
    const list = Array.isArray(raw)
        ? raw
        : typeof raw === "string" && raw.trim()
            ? raw.split(TAG_SEPARATOR)
            : [];
    return Array.from(new Set(list.map((v) => String(v ?? "").trim()).filter(Boolean)));
}

export interface TagEditorOptions {
    /** 字段 key，用于 `field.<key>.opt.<tag>` 标签翻译 */
    colKey: string;
    t: (k: string) => string;
    value?: unknown;
    placeholder?: string;
    disabled?: boolean;
    /** 便于测试注入；浏览器内缺省用全局 document */
    doc?: Document;
    onChange?: (tags: string[]) => void;
}

export interface TagEditorHandle {
    element: HTMLElement;
    input: HTMLInputElement;
    /** 当前标签（含尚未回车提交的输入框内容） */
    get(): string[];
    /** 立即提交输入框内容（blur / 保存前调用） */
    commit(): string[];
    remove(tag: string): void;
    /** 外部重置（草稿清空 / 表单重开） */
    set(value: unknown): void;
    /** 只读/保存中禁用 */
    setDisabled(disabled: boolean): void;
    focus(): void;
}

export function renderTagEditor(host: HTMLElement, options: TagEditorOptions): TagEditorHandle | null {
    const doc: any = options.doc ?? (typeof document !== "undefined" ? document : undefined);
    if (!doc || !host) return null;
    const { colKey, t } = options;
    let selected = parseTagTokens(options.value);
    let disabled = Boolean(options.disabled);

    const chipsWrap = doc.createElement("div");
    chipsWrap.className = "lv-chips-wrap";

    const input = doc.createElement("input");
    input.type = "text";
    input.className = "b3-text-field fn__block";
    const fallbackPlaceholder = t("ledger.tagInputPlaceholder");
    input.placeholder = options.placeholder
        ?? (fallbackPlaceholder !== "ledger.tagInputPlaceholder" ? fallbackPlaceholder : "输入标签后回车或用逗号分隔");
    input.disabled = disabled;

    const notify = () => options.onChange?.([...selected]);

    const removeTag = (tag: string) => {
        selected = selected.filter((v) => v !== tag);
        renderChips();
        notify();
    };

    const renderChips = () => {
        chipsWrap.replaceChildren();
        for (const tag of selected) {
            const chip = doc.createElement("button");
            chip.type = "button";
            chip.className = "lv-preset-tag";
            chip.textContent = `${optLabel(t, colKey, tag)} ×`;
            chip.title = tag;
            chip.disabled = disabled;
            chip.onclick = () => removeTag(tag);
            chipsWrap.appendChild(chip);
        }
    };

    const commit = (): string[] => {
        const added = parseTagTokens(input.value);
        input.value = "";
        if (added.length === 0) return [...selected];
        let changed = false;
        for (const tag of added) {
            if (!selected.includes(tag)) { selected.push(tag); changed = true; }
        }
        renderChips();
        if (changed) notify();
        return [...selected];
    };

    input.addEventListener("keydown", (event: KeyboardEvent) => {
        /* IME 合成期让路：Enter 属确认选字，误触会以拼音半成品落库。 */
        if (isImeComposing(event)) return;
        if (event.key === "Enter" || TAG_SEPARATOR_KEYS.has(event.key)) {
            event.preventDefault();
            commit();
        }
    });
    input.addEventListener("blur", () => { commit(); });

    renderChips();
    host.appendChild(chipsWrap);
    host.appendChild(input);

    return {
        element: host,
        input,
        get: () => {
            // 输入框里尚未回车的内容同样按分隔符解析（粘贴 "a, b" 后直接保存不会并成一个标签）
            const pending = parseTagTokens(input.value);
            return Array.from(new Set([...selected, ...pending]));
        },
        commit,
        remove: removeTag,
        set: (value) => {
            selected = parseTagTokens(value);
            input.value = "";
            renderChips();
        },
        setDisabled: (next: boolean) => {
            disabled = next;
            input.disabled = next;
            renderChips();
        },
        focus: () => input.focus?.(),
    };
}

/** Svelte action 形态：`<div use:tagEditor={{ ... }}>`（新建记录弹窗用）。 */
export function tagEditor(node: HTMLElement, options: TagEditorOptions) {
    const handle = renderTagEditor(node, options);
    // 外部值签名：只有父组件真的重置/回填时才重绘，避免每次刷新把未回车的输入清空。
    let externalSignature = JSON.stringify(parseTagTokens(options.value));
    return {
        update(next: TagEditorOptions) {
            const nextSignature = JSON.stringify(parseTagTokens(next.value));
            if (nextSignature !== externalSignature) {
                externalSignature = nextSignature;
                handle?.set(next.value);
            }
            handle?.setDisabled(Boolean(next.disabled));
        },
        destroy() {
            node.replaceChildren();
        },
    };
}
