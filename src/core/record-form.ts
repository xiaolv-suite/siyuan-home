/**
 * 台账详情抽屉动态编辑表单控件生成器（解耦抽取自 ledger.svelte，促进大文件瘦身）
 */

import { optLabel } from "./format";
import { normalizeSelectValue } from "./avcell";
import { GENERIC_FORM_COLUMN_TYPES } from "./field-capability-matrix";
import { memberChips, parseMemberIdList } from "./members";
import { buildSelectEditor, liveSelectOptions, mergeSelectOptions } from "./select-options";
import { parseTagTokens, renderTagEditor } from "./tag-editor";

export interface FormFieldInputBinding {
    keyID: string;
    colKey: string;
    type: string;
    label: string;
    get: () => any;
}

export interface RenderEditableFormFieldsOptions {
    container: HTMLElement;
    active?: string;
    schemaCols: any[];
    columns: Record<string, string>;
    rowCells: Record<string, any>;
    members?: Array<{ id: string; name: string; avItemId?: string }>;
    t: (k: string) => string;
    rawFromValueFn: (type: string, cell: any) => any;
    /** 台账真实列清单：select 选项与 schema 枚举合并，避免自定义选项不可见 / 当前值被清空 */
    avCols?: any[];
    onPickContact?: (callback: (picked: string) => void) => void;
    hasContactsBridge?: boolean;
}

function parseMSelectTokens(raw: unknown): string[] {
    return parseTagTokens(raw);
}

export function renderEditableFormFields(options: RenderEditableFormFieldsOptions): FormFieldInputBinding[] {
    if (typeof document === "undefined") return [];
    const { container, active, schemaCols, columns, rowCells, members = [], t, rawFromValueFn, avCols, onPickContact, hasContactsBridge } = options;
    const EDITABLE = GENERIC_FORM_COLUMN_TYPES;
    const inputs: FormFieldInputBinding[] = [];

    const labelSpan = (col: any) => {
        const s = document.createElement("span");
        s.className = "ft__on-surface lv-label-key";
        s.textContent = t(`field.${col.key}`) !== `field.${col.key}` ? t(`field.${col.key}`) : col.name || col.key;
        return s;
    };

    const colLabel = (col: any) => (t(`field.${col.key}`) !== `field.${col.key}` ? t(`field.${col.key}`) : col.name || col.key);

    for (const col of schemaCols) {
        const keyID = columns[col.key];
        const isMemberRelation = col.type === "relation" && col.key === "member";
        if (!keyID || (!isMemberRelation && !EDITABLE.has(col.type))) continue;

        const wrap = document.createElement("div");
        wrap.className = "fn__flex lv-detail-kv-line";
        wrap.style.alignItems = col.type === "mSelect" || isMemberRelation ? "flex-start" : "center";
        wrap.append(labelSpan(col));

        const cur = rawFromValueFn(col.key === "name" ? "block" : col.type, rowCells[keyID]);

        if (isMemberRelation) {
            const host = document.createElement("div");
            host.className = "fn__flex-1 lv-chips-wrap";
            host.setAttribute("role", "group");
            host.setAttribute("aria-label", colLabel(col));
            const rawIds = Array.isArray(cur) ? cur : rowCells[keyID]?.relation?.blockIDs;
            let draft: string[] = Array.isArray(rawIds) ? rawIds.map(String).filter(Boolean) : [];
            memberChips(host, {
                members,
                value: draft,
                useAvItemId: true,
                allText: t("members.allFamily"),
                onChange: (val) => {
                    draft = parseMemberIdList(val);
                },
            });
            wrap.appendChild(host);
            container.appendChild(wrap);
            inputs.push({
                keyID,
                colKey: col.key,
                type: col.type,
                label: colLabel(col),
                get: () => draft,
            });
            continue;
        }

        if (col.type === "mSelect") {
            const selected = new Set<string>(parseMSelectTokens(cur));
            const mSelectHost = document.createElement("div");
            mSelectHost.className = "fn__flex-1 lv-mselect-editor";
            mSelectHost.setAttribute("role", "group");
            mSelectHost.setAttribute("aria-label", colLabel(col));

            if (Array.isArray(col.options) && col.options.length > 0) {
                const chipsWrap = document.createElement("div");
                chipsWrap.className = "lv-chips-wrap";
                for (const opt of col.options) {
                    const chipLabel = document.createElement("label");
                    chipLabel.className = "lv-record-check";
                    const cb = document.createElement("input");
                    cb.type = "checkbox";
                    cb.value = String(opt);
                    cb.checked = selected.has(String(opt));
                    cb.onchange = () => {
                        if (cb.checked) selected.add(String(opt));
                        else selected.delete(String(opt));
                    };
                    chipLabel.append(cb, document.createTextNode(optLabel(t, col.key, String(opt))));
                    chipsWrap.appendChild(chipLabel);
                }
                mSelectHost.appendChild(chipsWrap);
                wrap.appendChild(mSelectHost);
                container.appendChild(wrap);
                inputs.push({
                    keyID,
                    colKey: col.key,
                    type: col.type,
                    label: colLabel(col),
                    get: () => Array.from(selected),
                });
                continue;
            }

            const tagHandle = renderTagEditor(mSelectHost, {
                colKey: col.key,
                t,
                value: cur,
                doc: document,
            });
            wrap.appendChild(mSelectHost);
            container.appendChild(wrap);
            inputs.push({
                keyID,
                colKey: col.key,
                type: col.type,
                label: colLabel(col),
                get: () => tagHandle?.get() ?? parseMSelectTokens(cur),
            });
            continue;
        }

        if (col.type === "select") {
            const rawStr = String(cur ?? "").trim();
            const liveOptions = liveSelectOptions(avCols, keyID);
            const knownOptions = mergeSelectOptions(col.options, liveOptions);
            const normalizedCur = rawStr
                ? (normalizeSelectValue(rawStr, { ...col, options: knownOptions }, {
                    // 非空未知值原样保留（再补进选项），只有显式清空才谈默认值。
                    fallbackToDefault: false,
                    preserveUnknown: true,
                    labelOf: (opt) => optLabel(t, col.key, opt),
                }) ?? rawStr)
                : "";
            const options = mergeSelectOptions(knownOptions, [], normalizedCur);
            const emptyLabel = t("capture.selectOptional");
            const editor = buildSelectEditor(document, {
                colKey: col.key,
                t,
                options,
                value: normalizedCur,
                allowCustom: Boolean(col.allowCustom),
                placeholder: emptyLabel !== "capture.selectOptional" ? emptyLabel : "请选择（可选）",
                className: "b3-select fn__flex-1",
            });
            editor.control.setAttribute("aria-label", colLabel(col));
            wrap.append(editor.element);
            container.appendChild(wrap);
            inputs.push({
                keyID,
                colKey: col.key,
                type: col.type,
                label: colLabel(col),
                get: () => editor.get(),
            });
            continue;
        }

        const input = document.createElement("input");
        input.className = "b3-text-field fn__flex-1";
        input.type = col.type === "number" ? "number" : col.type === "date" ? "date" : col.type === "url" ? "url" : "text";
        input.value = String(cur ?? "");
        if (col.type === "checkbox") {
            input.type = "checkbox";
            input.checked = !!cur;
            input.className = "b3-switch";
        }
        const control: HTMLInputElement = input;

        control.setAttribute("aria-label", colLabel(col));
        wrap.append(control);

        if ((col.key === "contact" || (active === "favors" && col.key === "person")) && String((control as any).tagName) === "INPUT" && hasContactsBridge && onPickContact) {
            const pick = document.createElement("button");
            pick.type = "button";
            pick.className = "b3-button b3-button--outline lv-btn-text-sm";
            pick.textContent = t("ledger.pickContact");
            pick.onclick = () => onPickContact((picked) => { control.value = picked; });
            wrap.append(pick);
        }

        container.appendChild(wrap);
        inputs.push({
            keyID,
            colKey: col.key,
            type: col.type,
            label: colLabel(col),
            get: () => ((control as any).type === "checkbox" ? (control as any).checked : control.value),
        });
    }

    return inputs;
}
