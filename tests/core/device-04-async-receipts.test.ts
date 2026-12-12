/**
 * DEVICE-04 异步回执闭环回归（小驴管家 Wave 1 / WO-07a）：
 * 1) CSV 导入保留列映射上下文直至执行结束，五态回执 + 仅 failed 可重试；
 * 2) 提醒续期 aria-busy / 成功 toast / 超时或网络不确定态提示；
 * 3) 台账重建区分瞬时错误与缺档，并给出可重试状态；
 * 4) 备份损坏误报修复：settings-data-tab 按损坏 / 无备份 / 其他真实错误分流。
 */
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("DEVICE-04 异步回执闭环（源码契约）", () => {
    it("CSV 导入：不提前销毁映射弹窗，完整五态回执且仅 failed 行可重试", () => {
        const src = read("src/core/csv-import-dialog.ts");
        expect(src).toContain("formatCsvImportReceipt");
        expect(src).toContain("csvImportRetryRows");
        expect(src).toContain("csvImportReceiptNeedsReview");
        expect(src).toContain("aria-busy");
        expect(src).toContain("正在导入…");
        // 执行结束后才允许关闭：destroy 只保留在 closeBtn 的主动关闭分支
        expect(src).toMatch(/closeBtn\.onclick = \(\) => \{\s*if \(!importBusy\) dlg\.destroy\(\);/);
        expect(src).not.toMatch(/startBtn\.disabled = true;\s*dlg\.destroy\(\);/);
    });

    it("提醒续期：aria-busy、成功 toast 与不确定态提示齐备", () => {
        const src = read("src/core/reminder-dialogs.ts");
        expect(src).toContain('okBtn.setAttribute("aria-busy", "true")');
        expect(src).toContain("showMessageFn(t(\"saved\"), 2500, \"info\")");
        expect(src).toContain("formatReminderRenewFailure");
        expect(src).toContain("isWriteResultUnknown");
        expect(src).toContain('t("ledger.savePending")');
    });

    it("台账重建：瞬时错误与缺档分流，并提供 aria-busy 重试按钮", () => {
        const src = read("src/panels/screens/ledger.svelte");
        expect(src).toContain("isTransientRebuildError");
        expect(src).toContain('kind: "transient"');
        expect(src).toContain('kind: "missing"');
        expect(src).toContain('t("ledger.loadIncomplete")');
        expect(src).toContain('t("ledger.notProvisioned")');
        expect(src).toMatch(/aria-busy=\{rebuilding\}/);
        expect(src).toContain('t("error.retry")');
    });

    it("备份损坏误报：设置面板按 corrupt / empty / failed 分流，不再统一报“无备份”", () => {
        const src = read("src/panels/settings-data-tab.svelte");
        expect(src).toContain("classifyMemoDedupeRestoreError");
        expect(src).toContain('kind === "empty"');
        expect(src).toContain('"error"');
        expect(src).not.toMatch(/catch \{\s*memoDedupeStatus = t\("settings\.memoDedupeRestoreEmpty"\);/);
    });

    it("加密本准入委托共享实现：core 只保留默认 gate 绑定与写入口卫兵", () => {
        const src = read("src/core/encrypted-notebook.ts");
        expect(src).toContain('from "@/libs/lv-encrypted-notebook"');
        expect(src).toContain("bindEncryptedNotebookGate");
        expect(src).toContain("assertAssetPathAcceptsWrite");
        // 旧分叉实现不应再留在适配器里
        expect(src).not.toContain("const ENCRYPTED_STATES");
        expect(src).not.toContain("new Map<string, string>()");
    });
});
