import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { makeFakeDocument, findAll } from "../helpers/fake-dom";

const ROOT = path.resolve(process.cwd());
const dialogMocks = vi.hoisted(() => ({
    confirm: vi.fn((_title: string, _body: string, cb?: () => any) => cb?.()),
}));
vi.mock("@/libs/dialog", () => ({
    confirm: (...args: any[]) => dialogMocks.confirm(...args),
}));

describe("v2026.12.57 Wave 1 · home 回归守卫", () => {
    beforeEach(() => {
        dialogMocks.confirm.mockClear();
    });
    afterEach(() => {
        vi.restoreAllMocks();
        delete (globalThis as any).document;
    });

    it("XSS 漏转义：宠物照护卡片不再 innerHTML，家务履历逐节点装配，FormWrap 不用 {@html}", async () => {
        // 1) 宠物照护卡片：恶意备注/日期只作为文本节点进入 DOM
        const { renderPetCareSection } = await import("@/core/drawer-domain-sections");
        const document = makeFakeDocument();
        (globalThis as any).document = document;
        const body = document.createElement("div");
        await renderPetCareSection({
            body,
            row: { itemID: "pet-1", cells: {} },
            ref: { columns: {} },
            t: (k: string) => k,
            cellTextFn: () => "<img src=x onerror=alert(1)>",
        });
        const created = document.created as any[];
        expect(created.length).toBeGreaterThan(0);
        for (const node of created) expect(node.innerHTML).toBeUndefined();

        const drawerSrc = fs.readFileSync(path.join(ROOT, "src/core/drawer-domain-sections.ts"), "utf8");
        const petFn = drawerSrc.slice(
            drawerSrc.indexOf("export async function renderPetCareSection"),
            drawerSrc.indexOf("export interface RenderParentingFeedingSectionOptions"),
        );
        expect(petFn).not.toContain("innerHTML");

        // 2) chore-dialog 历史行不再 innerHTML 拼接
        const choreSrc = fs.readFileSync(path.join(ROOT, "src/core/chore-dialog.ts"), "utf8");
        expect(choreSrc).not.toContain("txt.innerHTML");
        expect(choreSrc).not.toContain("safeNote");
        expect(choreSrc).toContain('txt.append(`${e.date} · ${String(e.memberName ?? "")}`)');
        expect(choreSrc).toContain("txt.append(` —— ${String(e.note)}`)");

        // 3) FormWrap 描述按纯文本渲染
        const formSrc = fs.readFileSync(path.join(ROOT, "src/libs/components/Form/form-wrap.svelte"), "utf8");
        expect(formSrc).not.toContain("{@html description}");
        expect(formSrc.match(/\{description\}/g)?.length).toBe(2);
    });

    it("设置导入前备份 Fail-Closed：备份失败/回读不一致时取消导入且零写入", async () => {
        const { executeImportSettings } = await import("@/core/settings-maintenance");
        const importData = JSON.stringify({ schemaVersion: 1, enabledModules: [], members: [], dbRefs: {} });
        const makeFile = () => ({ name: "settings.json", text: async () => importData } as any);
        const t = (k: string) => k;
        const showMessage = vi.fn();
        const persistReplacement = vi.fn().mockResolvedValue(undefined);

        // a) 备份写入失败
        const backupFailPlugin = {
            settings: { enabledModules: ["members"], members: [], dbRefs: {} },
            saveData: vi.fn().mockRejectedValue(new Error("disk full")),
            loadData: vi.fn(),
        };
        await executeImportSettings(makeFile(), backupFailPlugin as any, t, showMessage, persistReplacement);
        await new Promise((r) => setTimeout(r, 20));
        expect(persistReplacement).not.toHaveBeenCalled();
        expect(showMessage).toHaveBeenCalledWith(expect.stringContaining("预导入备份失败"), 6000, "error");
        expect(backupFailPlugin.saveData).toHaveBeenCalledWith("settings.pre-import.json", backupFailPlugin.settings);

        // b) 备份回读不一致
        const memory = new Map<string, unknown>();
        const mismatchPlugin = {
            settings: { enabledModules: ["members"], members: [], dbRefs: {} },
            saveData: async (key: string, value: unknown) => { memory.set(key, value); },
            loadData: async (key: string) => (key === "settings.pre-import.json" ? { tampered: true } : null),
        };
        showMessage.mockClear();
        await executeImportSettings(makeFile(), mismatchPlugin as any, t, showMessage, persistReplacement);
        await new Promise((r) => setTimeout(r, 20));
        expect(persistReplacement).not.toHaveBeenCalled();
        expect(showMessage).toHaveBeenCalledWith(expect.stringContaining("回读不一致"), 6000, "error");

        // c) 备份成功才允许导入
        const okPlugin = {
            settings: { enabledModules: ["members"], members: [], dbRefs: {} },
            saveData: vi.fn(async (key: string, value: unknown) => { memory.set(key, structuredClone(value)); }),
            loadData: vi.fn(async (key: string) => structuredClone(memory.get(key) ?? null)),
        };
        showMessage.mockClear();
        await executeImportSettings(makeFile(), okPlugin as any, t, showMessage, persistReplacement);
        await new Promise((r) => setTimeout(r, 30));
        expect(persistReplacement).toHaveBeenCalledTimes(1);
        expect(okPlugin.saveData).toHaveBeenCalledWith("settings.pre-import.json", okPlugin.settings);
    });

    it("autoHealMemosFromDailyNote：await complete 成功才计数，失败/缺失不虚增", async () => {
        const { setTransport } = await import("@/core/siyuan");
        const { autoHealMemosFromDailyNote } = await import("@/core/doc-sync");
        setTransport(async (url: string) => {
            if (url === "/api/query/sql") {
                return {
                    code: 0,
                    msg: "",
                    data: [{ id: "blk-memo-1", ial: '{: custom-lvhome-memo="memo-1"}', markdown: "- [x] 已勾选" }],
                };
            }
            return { code: 0, msg: "", data: null };
        });
        try {
            const okPlugin: any = {
                runtime: { memos: [{ id: "memo-1" }] },
                complete: vi.fn().mockResolvedValue(undefined),
            };
            expect(await autoHealMemosFromDailyNote(okPlugin)).toBe(1);
            expect(okPlugin.complete).toHaveBeenCalledWith({ id: "adhoc::memo-1", moduleId: "adhoc" });

            const failPlugin: any = {
                runtime: { memos: [{ id: "memo-1" }] },
                complete: vi.fn().mockRejectedValue(new Error("complete failed")),
            };
            expect(await autoHealMemosFromDailyNote(failPlugin)).toBe(0);
            expect(failPlugin.complete).toHaveBeenCalledTimes(1);

            const missingComplete: any = { runtime: { memos: [{ id: "memo-1" }] } };
            expect(await autoHealMemosFromDailyNote(missingComplete)).toBe(0);

            const alreadyDone: any = {
                runtime: { memos: [{ id: "memo-1", doneAt: "2026-12-29T00:00:00Z" }] },
                complete: vi.fn(),
            };
            expect(await autoHealMemosFromDailyNote(alreadyDone)).toBe(0);
            expect(alreadyDone.complete).not.toHaveBeenCalled();
        } finally {
            setTransport(undefined);
        }
    });

    it("13 个 planned 模块冻结且默认折叠：模块库默认 showExperimental=false，MODULES.md 同步冻结口径", async () => {
        const { BUILT_IN_MODULES } = await import("@/core/modules");
        const { isExperimentalModule } = await import("@/core/navigation-prefs");
        const planned = BUILT_IN_MODULES.filter((m) => isExperimentalModule(m));
        expect(planned).toHaveLength(13);
        expect(planned.every((m) => m.defaultEnabled === false)).toBe(true);
        expect(planned.map((m) => m.id).sort()).toEqual([
            "address", "allowance", "assets-virtual", "bookmarks", "exams", "media", "snippets",
            "social", "transit", "travel-booking", "travel-log", "travel-packing", "travel-plan",
        ]);
        const libSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/module-library.svelte"), "utf8");
        expect(libSrc).toContain("let showExperimental = $state(false);");
        expect(libSrc).toContain('data-planned-frozen="true"');
        expect(libSrc).toContain('data-planned-count={experimentalModules.length}');
        const modulesMd = fs.readFileSync(path.join(ROOT, "MODULES.md"), "utf8");
        expect(modulesMd).toContain("2026-12-29");
        expect(modulesMd).toContain("msg#22728");
        expect(modulesMd).toContain("冻结");
        expect(modulesMd).toContain("travel-packing");
        const zh = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
        expect(zh["lib.experimentalHint"]).toContain("冻结");
    });

    it("FormWrap 与模块库未引入额外裸中文警告；新增 i18n 键中英对齐", () => {
        const zh = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
        const en = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/en.json"), "utf8"));
        const zhKeys = Object.keys(zh).sort();
        const enKeys = Object.keys(en).sort();
        expect(zhKeys).toEqual(enKeys);
        expect(zh["av.conflictTitle"]).toBeTruthy();
        expect(en["av.conflictTitle"]).toBeTruthy();
        expect(zh["settings.quarantineExportBtn"]).toBeTruthy();
        expect(en["settings.quarantineExportBtn"]).toBeTruthy();
        expect(zh["settings.preImportBackupFailed"]).toBeTruthy();
        expect(en["settings.preImportBackupFailed"]).toBeTruthy();
    });
});
