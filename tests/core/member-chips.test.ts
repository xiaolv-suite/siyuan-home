import { describe, it, expect, afterEach } from "vitest";
import { memberChips } from "@/core/members";

function makeEl(tag = "div"): any {
    const el: any = {
        tagName: tag.toUpperCase(),
        className: "",
        style: {},
        dataset: {},
        textContent: "",
        type: "",
        disabled: false,
        children: [] as any[],
        appendChild(child: any) { this.children.push(child); return child; },
        replaceChildren(...nodes: any[]) { this.children = nodes; },
        setAttribute() {},
        getAttribute() { return null; },
        addEventListener() {},
        removeEventListener() {},
        classList: { add() {}, toggle() {}, contains() { return false; } },
    };
    return el;
}

const MEMBERS = [
    { id: "m1", name: "孙堃", avItemId: "mem-1" },
    { id: "m2", name: "徐晓敏", avItemId: "mem-2" },
];

function setup(value: unknown = [], members = MEMBERS) {
    (globalThis as any).document = { createElement: (tag: string) => makeEl(tag) };
    const host = makeEl();
    const changes: unknown[] = [];
    const chips = memberChips(host, {
        members,
        value,
        useAvItemId: true,
        allText: "一家人一起",
        onChange: (val) => {
            changes.push(val);
        },
    });
    return { host, changes, chips };
}

function chip(host: any, name: string): any {
    return host.children.find((c: any) => String(c.textContent).includes(name));
}

function activeNames(host: any): string[] {
    return host.children
        .filter((c: any) => String(c.textContent).startsWith("✓ "))
        .map((c: any) => String(c.textContent).replace("✓ ", ""));
}

describe("memberChips (成员多选芯片)", () => {
    afterEach(() => {
        delete (globalThis as any).document;
    });

    it("连续点两人累积为 [A,B]，且点击立即高亮", () => {
        const { host, changes } = setup([]);
        chip(host, "孙堃").onclick();
        expect(changes.at(-1)).toEqual(["mem-1"]);
        expect(chip(host, "孙堃").textContent).toBe("✓ 孙堃");
        expect(chip(host, "孙堃").className).toContain("b3-chip--primary");

        chip(host, "徐晓敏").onclick();
        expect(changes.at(-1)).toEqual(["mem-1", "mem-2"]);
        expect(chip(host, "孙堃").textContent).toBe("✓ 孙堃");
        expect(chip(host, "徐晓敏").textContent).toBe("✓ 徐晓敏");
        expect(activeNames(host)).toEqual(["孙堃", "徐晓敏"]);
    });

    it("再点已选成员得到剩余集合，重复点击不产生重复 id", () => {
        const { host, changes } = setup(["mem-1", "mem-2"]);
        chip(host, "孙堃").onclick();
        expect(changes.at(-1)).toEqual(["mem-2"]);
        expect(chip(host, "孙堃").textContent).toBe("孙堃");
        expect(chip(host, "徐晓敏").textContent).toBe("✓ 徐晓敏");

        chip(host, "孙堃").onclick();
        chip(host, "孙堃").onclick();
        const last = changes.at(-1) as string[];
        expect(new Set(last).size).toBe(last.length);
        expect(last).toEqual(["mem-2"]);
    });

    it("一家人一起全选，再次点击取消全选", () => {
        const { host, changes } = setup([]);
        chip(host, "一家人一起").onclick();
        expect(changes.at(-1)).toEqual(["mem-1", "mem-2"]);
        expect(activeNames(host)).toEqual(["孙堃", "徐晓敏"]);

        chip(host, "一家人一起").onclick();
        expect(changes.at(-1)).toEqual([]);
        expect(activeNames(host)).toEqual([]);
    });

    it("update([]) 清空选中并取消高亮", () => {
        const { host, chips } = setup(["mem-1", "mem-2"]);
        expect(activeNames(host)).toEqual(["孙堃", "徐晓敏"]);
        chips.update({ members: MEMBERS, value: [], useAvItemId: true, allText: "一家人一起", onChange: () => {} });
        expect(activeNames(host)).toEqual([]);
        expect(host.children).toHaveLength(3);
    });
});
