/**
 * 轻量假 DOM：只为标签编辑器 / select 组合框的纯 DOM 逻辑提供 createElement / 事件派发，
 * 项目未安装 jsdom，既有测试同样用最小桩（见 record-form.test.ts）。
 */

export interface FakeElement {
    tagName: string;
    className: string;
    textContent: string;
    value: string;
    type: string;
    placeholder: string;
    title: string;
    id: string;
    disabled: boolean;
    checked: boolean;
    autocomplete: string;
    style: Record<string, any>;
    dataset: Record<string, string>;
    attributes: Record<string, string>;
    children: FakeElement[];
    listeners: Record<string, Array<(event: any) => void>>;
    focused: boolean;
    onclick?: () => void;
    classList: { add(...names: string[]): void; remove(...names: string[]): void; toggle(): void; contains(name: string): boolean; list: string[] };
    appendChild(child: any): any;
    append(...nodes: any[]): void;
    replaceChildren(...nodes: any[]): void;
    setAttribute(name: string, value: string): void;
    removeAttribute(name: string): void;
    addEventListener(type: string, fn: (event: any) => void): void;
    removeEventListener(type: string, fn: (event: any) => void): void;
    dispatch(type: string, event?: any): any;
    focus(): void;
}

export function makeElement(tag: string): FakeElement {
    const el: FakeElement = {
        tagName: String(tag).toUpperCase(),
        className: "",
        textContent: "",
        value: "",
        type: "",
        placeholder: "",
        title: "",
        id: "",
        disabled: false,
        checked: false,
        autocomplete: "",
        style: {},
        dataset: {},
        attributes: {},
        children: [],
        listeners: {},
        focused: false,
        classList: {
            list: [],
            add(...names: string[]) { for (const n of names) if (!this.list.includes(n)) this.list.push(n); },
            remove(...names: string[]) { this.list = this.list.filter((n) => !names.includes(n)); },
            toggle() { /* noop */ },
            contains(name: string) { return this.list.includes(name); },
        },
        appendChild(child: any) {
            this.children.push(child);
            return child;
        },
        append(...nodes: any[]) {
            for (const node of nodes) this.children.push(node);
        },
        replaceChildren(...nodes: any[]) {
            this.children = [...nodes];
        },
        setAttribute(name: string, value: string) {
            this.attributes[name] = String(value);
            if (name === "id") this.id = String(value);
        },
        removeAttribute(name: string) {
            delete this.attributes[name];
        },
        addEventListener(type: string, fn: (event: any) => void) {
            (this.listeners[type] ??= []).push(fn);
        },
        removeEventListener(type: string, fn: (event: any) => void) {
            this.listeners[type] = (this.listeners[type] ?? []).filter((item) => item !== fn);
        },
        dispatch(type: string, event: any = {}) {
            const payload = {
                type,
                defaultPrevented: false,
                isComposing: false,
                keyCode: 0,
                ...event,
                preventDefault() { payload.defaultPrevented = true; },
            };
            for (const fn of this.listeners[type] ?? []) fn(payload);
            return payload;
        },
        focus() { this.focused = true; },
    };
    return el;
}

export function makeFakeDocument() {
    const created: FakeElement[] = [];
    const doc = {
        created,
        createElement: (tag: string) => {
            const el = makeElement(tag);
            created.push(el);
            return el;
        },
        createTextNode: (text: string) => ({ textContent: text }),
    };
    return doc as any;
}

/** 收集树里所有匹配 tagName 的元素（用于断言控件类型）。 */
export function findAll(root: any, tagName: string, out: FakeElement[] = []): FakeElement[] {
    if (!root) return out;
    if (root.tagName === tagName.toUpperCase()) out.push(root);
    for (const child of root.children ?? []) findAll(child, tagName, out);
    return out;
}
