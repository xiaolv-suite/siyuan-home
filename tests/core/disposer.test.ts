import { describe, it, expect, vi } from "vitest";
import { CompositeDisposer } from "@/core/disposer";

vi.mock("@/panels/tab-panel.svelte", () => ({ default: class MockTabPanel {} }));
vi.mock("@/panels/settings.svelte", () => ({ default: class MockSettingsPanel {} }));
vi.mock("@/index.scss", () => ({}));

describe("S1 CompositeDisposer 树状幂等资源治理", () => {
    it("1. 遵循 LIFO 逆序销毁契约", () => {
        const disposer = new CompositeDisposer();
        const callOrder: number[] = [];

        disposer.add(() => callOrder.push(1));
        disposer.add(() => callOrder.push(2));
        disposer.add({ dispose: () => callOrder.push(3) });

        disposer.dispose();

        expect(callOrder).toEqual([3, 2, 1]);
    });

    it("2. 多次卸载幂等性 (20次连续 dispose 仅触发一次真实清理)", () => {
        const disposer = new CompositeDisposer();
        let cleanedCount = 0;

        disposer.add(() => {
            cleanedCount++;
        });

        for (let i = 0; i < 20; i++) {
            disposer.dispose();
        }

        expect(cleanedCount).toBe(1);
        expect(disposer.isDisposed).toBe(true);
        expect(disposer.size).toBe(0);
    });

    it("3. 异常隔离性：单个清理项抛错绝不影响其他项正常执行", () => {
        const disposer = new CompositeDisposer();
        const executed: string[] = [];
        const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

        disposer.add(() => executed.push("first"));
        disposer.add(() => {
            throw new Error("Simulated cleanup crash");
        });
        disposer.add(() => executed.push("third"));

        expect(() => disposer.dispose()).not.toThrow();

        // 逆序执行：third 先执行，然后中间抛错被捕获，first 依然正常执行
        expect(executed).toEqual(["third", "first"]);
        expect(warnSpy).toHaveBeenCalled();
        warnSpy.mockRestore();
    });

    it("4. 作用域嵌套 (createChildScope)：父作用域销毁级联销毁子作用域", () => {
        const parent = new CompositeDisposer();
        const child1 = parent.createChildScope();
        const child2 = child1.createChildScope();

        const cleaned: string[] = [];
        parent.add(() => cleaned.push("parent"));
        child1.add(() => cleaned.push("child1"));
        child2.add(() => cleaned.push("child2"));

        parent.dispose();

        expect(parent.isDisposed).toBe(true);
        expect(child1.isDisposed).toBe(true);
        expect(child2.isDisposed).toBe(true);
        expect(cleaned).toContain("parent");
        expect(cleaned).toContain("child1");
        expect(cleaned).toContain("child2");
    });

    it("5. 子作用域主动销毁时从父作用域解绑", () => {
        const parent = new CompositeDisposer();
        const child = parent.createChildScope();
        expect(parent.size).toBe(1);

        child.dispose();
        expect(child.isDisposed).toBe(true);
        expect(parent.size).toBe(0);

        parent.dispose();
    });

    it("6. 支持动态撤销未销毁的清理项", () => {
        const disposer = new CompositeDisposer();
        let called = false;
        const unbind = disposer.add(() => {
            called = true;
        });

        expect(disposer.size).toBe(1);
        unbind();
        expect(disposer.size).toBe(0);

        disposer.dispose();
        expect(called).toBe(false);
    });

    it("7. 已销毁状态下调用 add 即时执行清理", () => {
        const disposer = new CompositeDisposer();
        disposer.dispose();

        let executed = false;
        disposer.add(() => {
            executed = true;
        });

        expect(executed).toBe(true);
    });

    it("8. LvHomePlugin onunload 多次调用幂等且不抛错", async () => {
        // 动态测试插件 unload 幂等
        const LvHomePlugin = (await import("@/index")).default;
        const plugin = new LvHomePlugin({} as any);
        expect(() => {
            for (let i = 0; i < 5; i++) {
                plugin.onunload();
            }
        }).not.toThrow();
    });

    it("9. 重复注册相同函数引用天然由 Set 幂等去重", () => {
        const disposer = new CompositeDisposer();
        let count = 0;
        const fn = () => {
            count++;
        };
        disposer.add(fn);
        disposer.add(fn);
        expect(disposer.size).toBe(1);
        disposer.dispose();
        expect(count).toBe(1);
    });
});
