import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { CAPTURE_INPUT_TYPES, captureCellValue, getCaptureFields, getFormFields, validateCaptureInput, getFieldPlaceholder } from "@/core/capture";
import { SCHEMA_CATALOG, validateSchema } from "@/core/schema";

describe("快速记录字段契约", () => {
    const zh = JSON.parse(readFileSync(fileURLToPath(new URL("../../public/i18n/zh-CN.json", import.meta.url)), "utf8")) as Record<string, string>;
    const en = JSON.parse(readFileSync(fileURLToPath(new URL("../../public/i18n/en.json", import.meta.url)), "utf8")) as Record<string, string>;

    it("全部模块显式配置快速录入字段并以名称开头", () => {
        for (const [id, schema] of Object.entries(SCHEMA_CATALOG)) {
            expect(validateSchema(id, schema), id).toEqual([]);
            expect(schema.capture[0], id).toBe("name");
        }
    });

    it("每个 schema 字段和字段选项均有中文标签", () => {
        const missing: string[] = [];
        for (const [id, schema] of Object.entries(SCHEMA_CATALOG)) {
            for (const field of schema.columns) {
                const labelKey = field.labelKey ?? `field.${field.key}`;
                if (!zh[labelKey] || !en[labelKey]) missing.push(`${id}.${labelKey}`);
                if (field.placeholderKey && (!zh[field.placeholderKey] || !en[field.placeholderKey])) missing.push(`${id}.${field.placeholderKey}`);
                if (field.helpKey && (!zh[field.helpKey] || !en[field.helpKey])) missing.push(`${id}.${field.helpKey}`);
                if (field.unitKey && (!zh[field.unitKey] || !en[field.unitKey])) missing.push(`${id}.${field.unitKey}`);
                for (const option of field.options ?? []) {
                    const optionKey = `field.${field.key}.opt.${option}`;
                    if (!zh[optionKey] || !en[optionKey]) missing.push(`${id}.${optionKey}`);
                }
            }
        }
        expect(missing).toEqual([]);
    });

    it("新字段只允许快速表单已实现的真实控件类型", () => {
        expect([...CAPTURE_INPUT_TYPES]).toEqual([
            "text", "number", "date", "select", "mSelect", "relation", "url", "checkbox",
        ]);
    });

    it("完整新建表单覆盖快速字段之外的实际 schema 字段", () => {
        for (const [id, schema] of Object.entries(SCHEMA_CATALOG)) {
            const fullKeys = new Set(getFormFields(schema).map((field) => field.key));
            for (const field of getCaptureFields(schema)) expect(fullKeys.has(field.key), `${id}.${field.key}`).toBe(true);
        }
        const vehicleKeys = new Set(getFormFields(SCHEMA_CATALOG.vehicles).map((field) => field.key));
        for (const key of ["vin", "purchase_date", "purchase_price", "current_value", "inspection_due", "insurance_company", "insurance_due", "vehicle_tax_due", "battery_capacity", "battery_due", "violations"]) {
            expect(vehicleKeys.has(key), `vehicles.${key}`).toBe(true);
        }
        expect(vehicleKeys.has("attachments")).toBe(false);
    });

    it("按字段声明校验必填、数值范围、精度、日期、网址和选项", () => {
        expect(validateCaptureInput({ key: "name", type: "text", required: true }, "  ")).toBe("required");
        expect(validateCaptureInput({ key: "amount", type: "number", min: 0, step: 0.01 }, "-1")).toBe("min");
        expect(validateCaptureInput({ key: "amount", type: "number", min: 0, step: 0.01 }, "2.001")).toBe("step");
        expect(validateCaptureInput({ key: "date", type: "date" }, "2026-02-30")).toBe("date");
        expect(validateCaptureInput({ key: "url", type: "url" }, "javascript:alert(1)")).toBe("url");
        expect(validateCaptureInput({ key: "category", type: "select", options: ["food"] }, "other")).toBe("option");
        expect(validateCaptureInput({ key: "date", type: "date" }, "2026-02-28")).toBeUndefined();
    });

    it("分类 allowCustom 允许枚举外新值；封闭字段仍按枚举拦截", () => {
        const categoryCustom = { key: "category", type: "select" as const, options: ["digital"], allowCustom: true };
        expect(validateCaptureInput(categoryCustom, "电子产品")).toBeUndefined();
        expect(validateCaptureInput(categoryCustom, "digital")).toBeUndefined();
        // 负向：周期/状态等封闭字段不因分类放开而失守
        expect(validateCaptureInput({ key: "cycle", type: "select", options: ["month", "year"] }, "两周")).toBe("option");
    });

    it("完整新建表单支持标签列，快速记录仍不暴露标签控件", () => {
        const tagsSchema = {
            columns: [
                { key: "name", type: "text" as const },
                { key: "tags", type: "mSelect" as const },
            ],
            capture: ["name"],
        };
        expect(getFormFields(tagsSchema).map((f) => f.key)).toEqual(["name", "tags"]);
        expect(getCaptureFields(tagsSchema).map((f) => f.key)).toEqual(["name"]);
        expect(captureCellValue({ key: "tags", type: "mSelect" }, "出差,礼物")).toEqual({
            type: "mSelect",
            mSelect: [{ content: "出差" }, { content: "礼物" }],
        });
    });

    it("按思源列类型编码，不把复选框和关系误存成文本", () => {
        expect(captureCellValue({ key: "lunar", type: "checkbox" }, true)).toEqual({ type: "checkbox", checkbox: { checked: true } });
        expect(captureCellValue({ key: "member", type: "relation" }, "member-row")).toEqual({
            type: "relation", relation: { blockIDs: ["member-row"], contents: null },
        });
        expect(captureCellValue({ key: "amount", type: "number" }, "12.5")).toEqual({
            type: "number", number: { content: 12.5, isNotEmpty: true },
        });
    });

    it("getFieldPlaceholder 返回贴近生活的自然语言示范占位符", () => {
        const dummyT = (k: string) => k === "ledger.newName" ? "新记录名称" : k;
        // 模块定制名称
        expect(getFieldPlaceholder({ key: "name", type: "text" }, "vehicles", dummyT)).toContain("别克君越");
        expect(getFieldPlaceholder({ key: "name", type: "text" }, "medicine", dummyT)).toContain("布洛芬");
        expect(getFieldPlaceholder({ key: "name", type: "text" }, "certs", dummyT)).toContain("居民身份证");
        // 通用字段示范
        expect(getFieldPlaceholder({ key: "plate", type: "text" }, undefined, dummyT)).toContain("京A12345");
        expect(getFieldPlaceholder({ key: "location", type: "text" }, undefined, dummyT)).toContain("主卧衣柜");
        expect(getFieldPlaceholder({ key: "dosage", type: "text" }, undefined, dummyT)).toContain("一次1粒");
    });
});
