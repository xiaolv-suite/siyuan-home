import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { SCHEMA_CATALOG } from "@/core/schema";
import { getFieldCapability } from "@/core/field-capability-matrix";

const read = (rel: string) => readFileSync(fileURLToPath(new URL(`../../${rel}`, import.meta.url)), "utf8");

describe("字段编辑面收口（标签可编辑 / 分类自定义 / 防清空）", () => {
    it("抽屉与行内编辑白名单都放行 mSelect（标签不再只读）", () => {
        const drawer = read("src/core/ledger-detail-drawer.ts");
        const inline = read("src/core/inline-edit.ts");
        expect(drawer).toMatch(/const EDITABLE = new Set\(\[[^\]]*"mSelect"/);
        expect(inline).toMatch(/const EDITABLE = new Set\(\[[^\]]*"mSelect"/);
        // 两处编辑器共享同一标签实现，避免行为漂移
        expect(drawer).toContain("renderTagChips");
        expect(inline).toContain("renderTagEditor");
    });

    it("分类字段标记 allowCustom，封闭字段（status/cycle/direction）不标记", () => {
        for (const [moduleId, schema] of Object.entries(SCHEMA_CATALOG)) {
            for (const col of schema.columns) {
                if (col.key === "category") expect(col.allowCustom, `${moduleId}.category`).toBe(true);
            }
            for (const col of schema.columns) {
                if (["status", "cycle", "direction"].includes(col.key)) {
                    expect(col.allowCustom, `${moduleId}.${col.key}`).toBeFalsy();
                }
            }
        }
        const category = SCHEMA_CATALOG["assets-real"].columns.find((c) => c.key === "category")!;
        const status = SCHEMA_CATALOG["assets-real"].columns.find((c) => c.key === "status")!;
        expect(getFieldCapability("assets-real", category).supportsCustomOption).toBe(true);
        expect(getFieldCapability("assets-real", status).supportsCustomOption).toBe(false);
    });

    it("能力矩阵：mSelect 在行内编辑与 CSV 导入均受支持（消灭漏报）", () => {
        const tags = { key: "tags", type: "mSelect" as const };
        const cap = getFieldCapability("assets-real", tags);
        expect(cap.supportsInlineEdit).toBe(true);
        expect(cap.supportsCsvImport).toBe(true);
        expect(cap.editSurface).toBe("generic-form");
    });

    it("新建记录「更多字段」提供标签编辑器与分类 combobox", () => {
        const more = read("src/panels/screens/ledger-record-more.svelte");
        expect(more).toContain("use:tagEditor");
        expect(more).toContain("e.allowCustom");
        expect(more).toContain("datalist");
        const modal = read("src/panels/screens/ledger-record-modal.svelte");
        expect(modal).toContain("e.allowCustom");
        expect(modal).toContain("datalist");
    });

    it("快速记录分类与新建/详情一致：allowCustom 走 combobox，封闭字段保持 select", () => {
        const quick = read("src/panels/quick-capture-form.svelte");
        expect(quick).toContain("f.allowCustom");
        expect(quick).toContain("lv-cap-choices");
        expect(quick).toContain("canonicalSelectValue");
        expect(quick).toContain("shouldSyncComboboxInput");
        // 新建记录/更多字段的 combobox 也走同源反映射与 IME 让路
        const modal = read("src/panels/screens/ledger-record-modal.svelte");
        expect(modal).toContain("canonicalSelectValue");
        expect(modal).toContain("shouldSyncComboboxInput");
        const more = read("src/panels/screens/ledger-record-more.svelte");
        expect(more).toContain("canonicalSelectValue");
        expect(more).toContain("shouldSyncComboboxInput");
    });

    it("三处 combobox 都有 compositionend 同步，模态 onchange 不再早退（24 模块中文输入）", () => {
        const modal = read("src/panels/screens/ledger-record-modal.svelte");
        const more = read("src/panels/screens/ledger-record-more.svelte");
        const quick = read("src/panels/quick-capture-form.svelte");
        for (const src of [modal, more, quick]) {
            expect(src).toContain("oncompositionend");
            expect(src).toContain("shouldSyncComboboxInput");
        }
        // 旧早退会把非 certs 模块的 oninput/onchange 全跳过，导致 form.category 一直为空
        expect(modal).not.toContain('if (active !== "certs" || e.key !== "category") return;');
        // change 始终写值；仅 certs 分类额外触发草稿保护
        expect(modal).toMatch(/onchange=\{\(event\) => \{[\s\S]{0,300}?applyFieldInput\(e,[\s\S]{0,300}?if \(active === "certs" && e\.key === "category"\) handleCertificateCategoryChange/);
        // certs 分类的 input/compositionend 让路到 change
        expect(modal).toMatch(/oninput=\{\(event\) => \{[\s\S]{0,200}?deferToChange: active === "certs" && e\.key === "category"/);
    });

    it("移动端 390/触屏：标签 chips 触达高度 ≥ 44px", () => {
        const scss = read("src/styles/design-system.scss");
        expect(scss).toMatch(/\.lv-inline-mselect \.lv-preset-tag[\s\S]{0,120}min-height:\s*44px/);
        expect(scss).toContain(".lv-combo-select");
    });
});
