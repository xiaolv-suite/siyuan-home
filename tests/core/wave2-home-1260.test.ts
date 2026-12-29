/** Wave 2 / T-W2-07：错误翻译、引导分步进度/取消、版本基线动态化与 CI/元数据切片。 */
import { describe, expect, it, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { defaultSettings } from "@/core/settings";
import { formatUserKernelError } from "@/core/siyuan-transport";
import { LaunchpadController } from "@/core/hub/launchpad-controller";
import { formatCsvImportReceipt } from "@/core/csv-import-dialog";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8").replace(/\r\n/g, "\n");

function makePlugin(ensureCoreLedgers: any) {
    const settings: any = {
        ...defaultSettings(),
        enabledModules: ["certs", "medicine"],
    };
    const saveData = vi.fn(async () => undefined);
    const loadData = vi.fn(async () => null);
    const plugin: any = {
        settings,
        schemaCatalog: {},
        i18n: {},
        i18nText: (key: string) => key,
        saveData,
        loadData,
        ensureCoreLedgers,
        repairModule: vi.fn(async () => undefined),
        refreshHub: vi.fn(async () => undefined),
        emitHubChanged: vi.fn(),
    };
    return { plugin, settings, saveData };
}

describe("T-W2-07 错误翻译", () => {
    it("src 中不再存在裸 String(e)；统一走可读错误翻译", () => {
        const files: string[] = [];
        const walk = (dir: string) => {
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                const full = path.join(dir, entry.name);
                if (entry.isDirectory()) walk(full);
                else if (/\.(ts|svelte)$/.test(entry.name)) files.push(full);
            }
        };
        walk(path.join(ROOT, "src"));
        const offenders = files.filter((file) => read(path.relative(ROOT, file)).includes("String(e)"));
        expect(offenders).toEqual([]);
    });

    it("formatUserKernelError 支持 Error / 内核错误 / 普通对象 / 空值兜底", () => {
        expect(formatUserKernelError(new Error("自定义失败"))).toBe("自定义失败");
        expect(formatUserKernelError({ msg: "对象 msg 错误" })).toBe("对象 msg 错误");
        expect(formatUserKernelError({ message: "对象 message 错误" })).toBe("对象 message 错误");
        expect(formatUserKernelError({ error: "对象 error 错误" })).toBe("对象 error 错误");
        expect(formatUserKernelError(null)).toBe("操作未完成，请稍后重试");
    });
});

describe("T-W2-07 引导 onProgress + 可取消", () => {
    it("finishOnboarding 发出分步进度并最终到达 total", async () => {
        const progress: Array<{ done: number; total: number; label?: string }> = [];
        const { plugin } = makePlugin(async (options: any) => {
            options?.onProgress?.(0, 2, "certs");
            options?.onProgress?.(1, 2, "medicine");
            options?.onProgress?.(2, 2, "provision-done");
            return { issues: [] };
        });
        const ctrl = new LaunchpadController(plugin);
        await ctrl.finishOnboarding({ roles: ["self"], children: 0 }, ["certs"], {
            onProgress: (done, total, label) => progress.push({ done, total, label }),
        });
        expect(progress.length).toBeGreaterThanOrEqual(4);
        expect(progress[0]?.done).toBe(0);
        expect(progress.at(-1)).toEqual({ done: progress[0]!.total, total: progress[0]!.total, label: "done" });
        expect(progress.map((item) => item.done)).toEqual([...progress.map((item) => item.done)].sort((a, b) => a - b));
        expect(progress.map((item) => item.label)).toContain("members-done");
        expect(progress.map((item) => item.label)).toContain("save");
        expect(progress.map((item) => item.label)).toContain("refresh");
        expect(plugin.settings.onboarded).toBe(true);
    });

    it("取消信号在阶段边界中止：拒绝 AbortError，不写 onboarded 也不刷新", async () => {
        const bySignal = new AbortController();
        const { plugin, settings, saveData } = makePlugin(async (options: any) => {
            options?.onProgress?.(1, 2, "certs");
            bySignal.abort();
            return { issues: [] };
        });
        const ctrl = new LaunchpadController(plugin);
        await expect(ctrl.finishOnboarding({ roles: ["self"], children: 0 }, ["certs"], {
            signal: bySignal.signal,
            onProgress: () => {},
        })).rejects.toMatchObject({ name: "AbortError" });
        expect(settings.onboarded).toBeFalsy();
        expect(saveData).not.toHaveBeenCalled();
        expect(plugin.refreshHub).not.toHaveBeenCalled();
    });

    it("已取消信号立即拒绝，不进入建库", async () => {
        const pre = new AbortController();
        pre.abort();
        const ensure = vi.fn(async () => ({ issues: [] }));
        const { plugin, saveData } = makePlugin(ensure);
        const ctrl = new LaunchpadController(plugin);
        await expect(ctrl.finishOnboarding({ roles: ["self"], children: 0 }, [], { signal: pre.signal }))
            .rejects.toMatchObject({ name: "AbortError" });
        expect(ensure).not.toHaveBeenCalled();
        expect(saveData).not.toHaveBeenCalled();
    });

    it("onboarding.svelte 使用 onProgress/AbortController/取消按钮，不再靠 120s 固定超时", () => {
        const onboarding = read("src/panels/onboarding.svelte");
        expect(onboarding).toContain("onProgress");
        expect(onboarding).toContain("AbortController");
        expect(onboarding).toContain("cancelProvisioning");
        expect(onboarding).toContain("wiz.provisionCancel");
        expect(onboarding).not.toContain("120_000");
        expect(onboarding).not.toContain("provisionStillRunning");
    });
});

describe("T-W2-07 基线动态化、批量导入部分成功汇总与 CI/元数据切片", () => {
    it("baseline.test.ts 动态对照 package.json 与 plugin.json 版本，不硬编码版本号", () => {
        const baseline = read("tests/baseline.test.ts");
        expect(baseline).not.toMatch(/toBe\("2026\.12\.\d+"\)/);
        expect(baseline).toContain('package.json');
        expect(baseline).toContain('plugin.json');
    });

    it("批量导入保留部分成功汇总：成功/部分成功/待确认/失败/已存在均能回执", () => {
        const templates: Record<string, string> = {
            "ledger.importDone": "导入完成：成功 ${ok} 行，跳过 ${skip} 行",
            "ledger.importPartial": "${n} 行部分成功",
            "ledger.importPending": "${n} 行待确认",
            "ledger.importRowFail": "${n} 行失败",
            "ledger.importPartialSummary": "批量导入部分成功：完全成功 ${ok} 行，部分成功 ${partial} 行，待确认 ${pending} 行，失败 ${failed} 行，跳过 ${skip} 行",
        };
        const t = (key: string) => templates[key] ?? key;
        const msg = formatCsvImportReceipt({
            ok: 5,
            partial: [2, 4],
            pending: [7],
            failed: [9],
            skippedExisting: 1,
        }, t);
        expect(msg).toContain("导入完成：成功 5 行，跳过 1 行");
        expect(msg).toContain("2、4 行部分成功");
        expect(msg).toContain("7 行待确认");
        expect(msg).toContain("9 行失败");
        expect(msg).toContain("批量导入部分成功：完全成功 5 行，部分成功 2 行，待确认 1 行，失败 1 行，跳过 1 行");
    });

    it("CI 补跑 loader 语义、发布元数据切片与 provenance 原样一致", () => {
        expect(read(".github/workflows/ci.yml")).toContain("verify-loader-semantics.mjs");
        const preflight = read(".github/workflows/linux-zip-preflight.yml");
        expect(preflight).toContain("actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9");
        expect(preflight).not.toMatch(/actions\/upload-artifact@v\d/);
        const release = read(".github/workflows/release.yml");
        expect(release).toContain("run-provenance: true");
        expect(release).toContain("extra-release-assets: dist/index.js,dist/index.css,plugin.json");
        const provenance = fs.readFileSync(path.join(ROOT, "scripts/release-provenance.mjs"));
        expect(crypto.createHash("sha256").update(provenance).digest("hex"))
            .toBe("1ccb50812ec4c68374760fa13d6fc12d56ed7f025547ce9e79cda2c75bf875e3");
        const plugin = JSON.parse(read("plugin.json"));
        expect(plugin.disabledInPublish).toBe(true);
        expect(plugin.readme.default).toBe("README.md");
        for (const kw of ["life", "health", "inventory", "reminder", "MCP"]) {
            expect(plugin.keywords).toContain(kw);
        }
        expect(plugin.keywords.length).toBeGreaterThanOrEqual(20);
    });
});
