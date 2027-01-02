import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { canOcrAutofill, mergeOcrAutofillValues, parseOcrAutofill } from "@/core/ocr-autofill";

const ROOT = path.resolve(__dirname, "../..");

describe("T-P2-08 · 拍发票 / 药盒 OCR 自动填表（纯解析 + 安全合并）", () => {
    it("发票 OCR：提取商品名、价税合计金额、开票日期与分类", () => {
        const text = [
            "增值税电子普通发票",
            "发票号码：1234567890",
            "开票日期：2026年12月18日",
            "货物或应税劳务、服务名称",
            "*电子设备*笔记本电脑 台 1 4999.00 4999.00",
            "价税合计（小写） ¥4,999.00",
        ].join("\n");
        const res = parseOcrAutofill("assets-real", text);
        expect(res.fields).toMatchObject({
            name: "笔记本电脑",
            amount: 4999,
            date: "2026-12-18",
            category: "digital",
        });
        expect(res.matchedKeys.sort()).toEqual(["amount", "category", "date", "name"]);
    });

    it("发票 OCR：兼容横线日期、货币符号与无标签项目行", () => {
        const text = [
            "电子发票（普通发票）",
            "开票日期: 2026-11-02",
            "销售方名称: 某某商贸有限公司",
            "购买方名称: 张三",
            "Apple 手机 15 128G",
            "合计金额: ￥5,988.00",
        ].join("\n");
        const res = parseOcrAutofill("assets-real", text);
        expect(res.fields.amount).toBe(5988);
        expect(res.fields.date).toBe("2026-11-02");
        expect(String(res.fields.name)).toContain("手机");
    });

    it("药盒 OCR：通用名 + 有效期至（年月取当月最后一天）+ OTC 分类", () => {
        const text = [
            "【药品名称】布洛芬缓释胶囊",
            "【批准文号】国药准字H20240001",
            "【有效期至】2027年08月",
            "OTC 甲类非处方药",
        ].join("\n");
        const res = parseOcrAutofill("medicine", text);
        expect(res.fields).toMatchObject({
            name: "布洛芬缓释胶囊",
            expiry: "2027-08-31",
            category: "otc",
        });
    });

    it("药盒 OCR：生产日期 + 有效期月数推算失效日；明确数量才填库存；识别保健食品", () => {
        const text = [
            "维生素C片",
            "生产日期 2025-03-01",
            "有效期 24个月",
            "数量：2盒",
        ].join("\n");
        const res = parseOcrAutofill("medicine", text);
        expect(res.fields).toMatchObject({
            expiry: "2027-03-31",
            stock_qty: 2,
            category: "supplement",
        });
    });

    it("未知模块 / 空文本不产出字段；合并只填空、不覆盖用户已有值且遵守允许列", () => {
        expect(canOcrAutofill("medicine")).toBe(true);
        expect(canOcrAutofill("shopping")).toBe(false);
        expect(parseOcrAutofill("shopping", "开票日期 2026-12-18 价税合计 ¥10.00").matchedKeys).toEqual([]);
        expect(parseOcrAutofill("assets-real", "   ").matchedKeys).toEqual([]);

        const current = { name: "用户手填的资产名", amount: "", category: undefined, note: "保留" };
        const merged = mergeOcrAutofillValues(
            current,
            { name: "OCR 名称", amount: 4999, category: "digital", date: "2026-12-18", note: "OCR 覆盖" },
            ["name", "amount", "category", "date"],
        );
        expect(merged.applied).toEqual({ amount: 4999, category: "digital", date: "2026-12-18" });
        expect(merged.skippedKeys).toEqual(["name"]);
    });

    it("接线：快捕表单在发票附件拍照/上传后自动 OCR，并为药盒提供 OCR 拍照入口", () => {
        const src = fs.readFileSync(path.join(ROOT, "src/panels/quick-capture-form.svelte"), "utf8");
        expect(src).toContain('from "@/core/ocr-autofill"');
        expect(src).toContain("runOcrAutofill");
        expect(src).toContain("moduleId === \"assets-real\" && key === \"attachments\"");
        expect(src).toContain("moduleId === \"medicine\"");
        expect(src).toContain("capture.ocrMedicineBtn");
        expect(src).toContain("data-testid=\"quick-capture-ocr-status\"");
        // 取消/失败时清理 OCR 临时上传孤儿资产；发票成功才回填已上传对象；药盒识别后即清理临时资产
        expect(src).toContain('post("/api/asset/deleteAsset"');
        expect(src).toContain("keepUploadedAsset = replaced");
        expect(src).toContain("ocrUploaded: true");
        expect(src).toContain("if (uploadedPath && !keepUploadedAsset) await cleanupOcrAsset(uploadedPath)");
        const cfg = fs.readFileSync(path.join(ROOT, "scripts/home-chunks.config.mjs"), "utf8");
        expect(cfg).toContain('"src/panels/quick-capture.svelte"');
    });
});
