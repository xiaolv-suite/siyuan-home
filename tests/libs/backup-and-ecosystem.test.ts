import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { lvBackup, lvEcosystem } from "@/libs/notice";

describe("lvBackup & lvEcosystem (Epoch 7 Phase 4: 全生态联合灾备与自省闭环测试)", () => {
    const origDocument = (globalThis as any).document;
    const origEvent = (globalThis as any).Event;
    const origChunks = (globalThis as any).__LV_KIT_CHUNKS__;
    const origInstances = (globalThis as any).__LV_CHUNK_INSTANCES__;
    const origPromises = (globalThis as any).__LV_KIT_CHUNK_PROMISES__;

    beforeEach(() => {
        vi.restoreAllMocks();
    });

    afterEach(() => {
        (globalThis as any).document = origDocument;
        (globalThis as any).Event = origEvent;
        (globalThis as any).__LV_KIT_CHUNKS__ = origChunks;
        (globalThis as any).__LV_CHUNK_INSTANCES__ = origInstances;
        (globalThis as any).__LV_KIT_CHUNK_PROMISES__ = origPromises;
    });

    it("lvBackup 支持插件注册备份与恢复切面并支持注销", async () => {
        const mockBackup = vi.fn().mockResolvedValue({ hello: "world" });
        const mockRestore = vi.fn().mockResolvedValue(true);

        const unregister = lvBackup.register("test-plugin", mockBackup, mockRestore);
        expect(typeof unregister).toBe("function");

        const diag = lvEcosystem.getDiagnostics();
        expect(diag.registeredPlugins).toContain("test-plugin");

        unregister();
        const afterDiag = lvEcosystem.getDiagnostics();
        expect(afterDiag.registeredPlugins).not.toContain("test-plugin");
    });

    it("lvBackup 拒绝无授权或伪造授权裸调，并经公开 openExportDialog/openRestoreDialog 完成联合导出与恢复闭环", async () => {
        class TestEvent {
            readonly isTrusted = true;
        }
        (globalThis as any).Event = TestEvent;
        (globalThis as any).document = {
            createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }),
            body: { appendChild() {} },
            head: { appendChild() {} },
            getElementById: () => null,
            querySelector: () => null,
        };

        let exportAuth: any = null;
        let restoreAuth: any = null;
        let exportedBundle: any = null;
        let restoreResult: any = null;
        let receivedFile: any = null;

        const w = globalThis as any;
        w.__LV_CHUNK_INSTANCES__ = new Map();
        w.__LV_KIT_CHUNK_PROMISES__ = {};
        w.__LV_KIT_CHUNKS__ = {
            "lv-kit-compass": {
                protocol: 999,
                init: () => ({
                    exportBackupFull: async (registry: Map<string, any>) => {
                        const plugins: Record<string, any> = {};
                        for (const [id, entry] of registry.entries()) {
                            plugins[id] = {
                                plugin: id,
                                version: "latest",
                                exportedAt: new Date().toISOString(),
                                data: await entry.backup(),
                            };
                        }
                        return { v: 1, ecosystem: "xiaolv", exportedAt: new Date().toISOString(), plugins };
                    },
                    restoreBackupFull: async (registry: Map<string, any>, bundle: any) => {
                        const success: string[] = [];
                        const failed: string[] = [];
                        for (const [id, entry] of registry.entries()) {
                            const data = bundle?.plugins?.[id]?.data;
                            if (!data) continue;
                            try {
                                (await entry.restore(data)) ? success.push(id) : failed.push(id);
                            } catch {
                                failed.push(id);
                            }
                        }
                        for (const id of Object.keys(bundle?.plugins || {})) {
                            if (!registry.has(id)) failed.push(`${id} (未注册)`);
                        }
                        return { success, failed };
                    },
                    openEcosystemBackupExportDialog: async (
                        issueToken: (event: Event) => any,
                        exportWithAuthorization: (auth: any) => Promise<any>,
                    ) => {
                        exportAuth = issueToken(new TestEvent() as unknown as Event);
                        exportedBundle = await exportWithAuthorization(exportAuth);
                    },
                    openEcosystemRestoreDialog: async (
                        issueToken: (event: Event) => any,
                        restoreWithAuthorization: (bundle: any, auth: any) => Promise<any>,
                        file?: File,
                    ) => {
                        receivedFile = file;
                        const text = file ? await file.text() : JSON.stringify(exportedBundle);
                        const parsed = JSON.parse(text);
                        restoreAuth = issueToken(new TestEvent() as unknown as Event);
                        restoreResult = await restoreWithAuthorization(parsed, restoreAuth);
                    },
                }),
            },
        };

        let restoredData: any = null;
        const unregA = lvBackup.register("plugin-a", async () => ({ keyA: "valA" }), async () => true);
        const unregB = lvBackup.register("plugin-b", async () => ({ keyB: 123 }), async () => true);
        const unregSuccess = lvBackup.register(
            "plugin-success",
            async () => ({ ok: true }),
            async (data) => {
                restoredData = data;
                return true;
            },
        );

        try {
            // 1. 负向断言：未授权、伪造 token、伪造 userGesture 裸调均必须被拒绝
            await expect(lvBackup.exportFull()).rejects.toThrow(/需要来自罗盘用户手势/);
            await expect(lvBackup.exportFull({ authorization: { token: "forged-token" } })).rejects.toThrow(/需要来自罗盘用户手势/);
            await expect(lvBackup.exportFull({ authorization: { userGesture: true } } as any)).rejects.toThrow(/需要来自罗盘用户手势/);

            // 2. 经公开 openExportDialog() 走罗盘授权链导出
            await lvBackup.openExportDialog();
            await new Promise((resolve) => setTimeout(resolve, 0));

            expect(exportedBundle).toBeTruthy();
            expect(exportedBundle.v).toBe(1);
            expect(exportedBundle.ecosystem).toBe("xiaolv");
            expect(exportedBundle.exportedAt).toBeDefined();
            expect(exportedBundle.plugins["plugin-a"]?.data).toEqual({ keyA: "valA" });
            expect(exportedBundle.plugins["plugin-b"]?.data).toEqual({ keyB: 123 });

            // 授权 token 为一次性且限定操作类型
            await expect(lvBackup.exportFull({ authorization: exportAuth })).rejects.toThrow(/需要来自罗盘用户手势/);

            const bundleForRestore: any = {
                v: 1,
                ecosystem: "xiaolv",
                exportedAt: new Date().toISOString(),
                plugins: {
                    "plugin-success": {
                        plugin: "plugin-success",
                        version: "latest",
                        exportedAt: new Date().toISOString(),
                        data: { restoredKey: "restoredVal" },
                    },
                    "plugin-unregistered": {
                        plugin: "plugin-unregistered",
                        version: "latest",
                        exportedAt: new Date().toISOString(),
                        data: {},
                    },
                },
            };

            // 3. 负向断言：无授权裸调 restoreFull 必须被拒绝
            await expect(lvBackup.restoreFull(bundleForRestore)).rejects.toThrow(/需要来自罗盘用户手势/);
            await expect(lvBackup.restoreFull(bundleForRestore, { authorization: { token: "forged-token" } })).rejects.toThrow(/需要来自罗盘用户手势/);

            // 4. 经公开 openRestoreDialog(file) 走罗盘授权链恢复
            const fakeFile = { text: async () => JSON.stringify(bundleForRestore) } as unknown as File;
            await lvBackup.openRestoreDialog(fakeFile);
            await new Promise((resolve) => setTimeout(resolve, 0));

            expect(receivedFile).toBe(fakeFile);
            expect(restoreResult.success).toContain("plugin-success");
            expect(restoreResult.failed.some((f: string) => f.includes("plugin-unregistered"))).toBe(true);
            expect(restoredData).toEqual({ restoredKey: "restoredVal" });

            // 恢复授权同样一次性失效
            await expect(lvBackup.restoreFull(bundleForRestore, { authorization: restoreAuth })).rejects.toThrow(/需要来自罗盘用户手势/);
        } finally {
            unregA();
            unregB();
            unregSuccess();
        }
    });

    it("lvEcosystem.getStatusBadgeText 输出符合规范的协同胶囊文字", () => {
        const text = lvEcosystem.getStatusBadgeText();
        expect(typeof text).toBe("string");
        expect(text).toContain("🐴 小驴全家桶");
        expect(text).toContain("今日活动");
    });
});
