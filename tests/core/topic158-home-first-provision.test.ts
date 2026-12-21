/**
 * topic#158 管家首启建库（SiYuan 3.9）回归：
 * - 新建笔记本后首次 createDocWithMd 返回 metadata is not ready 时短退避重试，5 个默认模块建库齐全；
 * - members 首次 AV 失败导致其余模块 relation 列 deferred 后，finishOnboarding 完成 members 修复并重跑一轮，
 *   补齐关系列、使用最新报告 toast，不再误报「有 5 个模块建库未成功」。
 */
import { describe, it, expect, vi, afterEach } from "vitest";
import { setTransport } from "@/core/siyuan";
import { provisionModule, getProvisioningReport } from "@/core/provisioner";
import { defaultSettings } from "@/core/settings";
import { SCHEMA_CATALOG } from "@/core/schema";
import { LaunchpadController } from "@/core/hub/launchpad-controller";
import { lvNotify } from "@/libs/lv-notice-kit";
import type { HomeSettings } from "@/types";

const enabledFive = ["members", "certs", "health", "assets-real", "medicine"];

function makeFakeKernel(options: { metadataFailures?: number; failFirstAvInsert?: boolean } = {}) {
    let counter = 0;
    let metadataFailuresRemaining = options.metadataFailures ?? 0;
    let failFirstAvInsert = options.failFirstAvInsert === true;
    const nextId = (prefix: string): string => {
        const n = counter++;
        return `2026122116${String(n).padStart(4, "0")}-${(prefix + String(n).padStart(6, "0")).slice(0, 7)}`;
    };
    const notebooks: Array<{ id: string; name: string; closed: boolean }> = [];
    const docs: Array<{ id: string; box: string; hpath: string }> = [];
    const avBlocks: Array<{ id: string; root_id: string; seed: string; dom: string }> = [];
    const avColumns = new Map<string, Array<{ id: string; name: string; type: string }>>();
    const docCreates: Array<{ path: string; ok: boolean }> = [];
    const avSecretSeed = (dom: string) => dom.match(/data-av-id="([^"]+)"/)?.[1] ?? "";

    setTransport(async (endpoint: string, payload: any) => {
        switch (endpoint) {
            case "/api/notebook/lsNotebooks":
                return { code: 0, msg: "", data: { notebooks: notebooks.map((nb) => ({ ...nb })) } };
            case "/api/notebook/createNotebook": {
                const id = nextId("n");
                notebooks.push({ id, name: String(payload?.name ?? ""), closed: false });
                return { code: 0, msg: "", data: { notebook: { id, name: payload?.name } } };
            }
            case "/api/notebook/openNotebook":
                return { code: 0, msg: "", data: null };
            case "/api/filetree/getHPathByID": {
                const doc = docs.find((item) => item.id === payload?.id);
                return doc ? { code: 0, msg: "", data: doc.hpath } : { code: -1, msg: "block not found", data: null };
            }
            case "/api/filetree/createDocWithMd": {
                if (metadataFailuresRemaining > 0) {
                    metadataFailuresRemaining -= 1;
                    docCreates.push({ path: String(payload?.path ?? ""), ok: false });
                    return { code: -1, msg: "document metadata is not ready", data: { reason: "indexUnavailable" } };
                }
                const id = nextId("d");
                docs.push({ id, box: String(payload?.notebook ?? ""), hpath: String(payload?.path ?? "") });
                docCreates.push({ path: String(payload?.path ?? ""), ok: true });
                return { code: 0, msg: "", data: id };
            }
            case "/api/query/sql": {
                const stmt = String(payload?.stmt ?? "");
                if (stmt.includes("SELECT box FROM blocks WHERE id='")) {
                    const id = stmt.match(/SELECT box FROM blocks WHERE id='([^']+)'/)?.[1] ?? "";
                    const doc = docs.find((item) => item.id === id);
                    return { code: 0, msg: "", data: doc ? [{ box: doc.box }] : [] };
                }
                if (stmt.includes("AND root_id='") && stmt.includes("type='av'")) {
                    const rootId = stmt.match(/AND root_id='([^']+)'/)?.[1] ?? "";
                    return {
                        code: 0,
                        msg: "",
                        data: avBlocks
                            .filter((block) => block.root_id === rootId)
                            .map((block) => ({ id: block.id, markdown: `<div data-type="NodeAttributeView" data-av-id="${block.seed}"></div>` })),
                    };
                }
                if (stmt.includes("type='av'") && stmt.includes("data-av-id=")) {
                    const seed = stmt.match(/data-av-id="([^"]+)"/)?.[1] ?? "";
                    const block = avBlocks.find((item) => item.seed === seed);
                    const doc = block ? docs.find((item) => item.id === block.root_id) : undefined;
                    return { code: 0, msg: "", data: doc ? [{ box: doc.box }] : [] };
                }
                if (stmt.includes("type='d'")) {
                    const box = stmt.match(/box='([^']*)'/)?.[1];
                    return {
                        code: 0,
                        msg: "",
                        data: docs
                            .filter((doc) => !box || doc.box === box)
                            .map((doc) => ({ id: doc.id, box: doc.box, updated: "2026-12-21", hpath: doc.hpath, content: "" })),
                    };
                }
                return { code: 0, msg: "", data: [] };
            }
            case "/api/block/appendBlock": {
                if (failFirstAvInsert) {
                    failFirstAvInsert = false;
                    return { code: -1, msg: "av insert transport failed", data: null };
                }
                const dom = String(payload?.data ?? "");
                const seed = avSecretSeed(dom);
                if (!seed) return { code: -1, msg: "missing data-av-id", data: null };
                avBlocks.push({ id: seed, root_id: String(payload?.parentID ?? ""), seed, dom });
                avColumns.set(seed, []);
                return { code: 0, msg: "", data: [{ doOperations: [{ id: seed, data: dom }] }] };
            }
            case "/api/block/getBlockDOM": {
                const block = avBlocks.find((item) => item.id === payload?.id);
                return block
                    ? { code: 0, msg: "", data: { id: block.id, dom: block.dom } }
                    : { code: -1, msg: "block not found", data: null };
            }
            case "/api/av/renderAttributeView": {
                const avId = String(payload?.id ?? payload?.avID ?? "");
                return {
                    code: 0,
                    msg: "",
                    data: { view: { columns: avColumns.get(avId) ?? [], rows: [], rowCount: 0 } },
                };
            }
            case "/api/av/addAttributeViewKey": {
                const list = avColumns.get(String(payload?.avID ?? "")) ?? [];
                list.push({ id: String(payload?.keyID ?? ""), name: String(payload?.keyName ?? ""), type: String(payload?.keyType ?? "") });
                avColumns.set(String(payload?.avID ?? ""), list);
                return { code: 0, msg: "", data: null };
            }
            case "/api/transactions":
            case "/api/attr/setBlockAttrs":
                return { code: 0, msg: "", data: null };
            default:
                throw new Error(`unexpected endpoint in first-provision fake kernel: ${endpoint}`);
        }
    });
    return {
        state: { notebooks, docs, avBlocks, avColumns, docCreates },
    };
}

const resolveName = (key: string) => key;

async function provisionEnabled(settings: HomeSettings): Promise<void> {
    const enabled = new Set(settings.enabledModules);
    for (const [id, schema] of Object.entries(SCHEMA_CATALOG)) {
        if (!enabled.has(id)) continue;
        await provisionModule(settings, id, schema as any, `模块-${id}`, { resolveName, reconcileGhostColumns: true });
    }
}

afterEach(() => {
    setTransport(null);
    vi.restoreAllMocks();
});

describe("topic#158 管家首启建库（3.9 metadata not ready）", () => {
    it("新建笔记本后首次 createDocWithMd metadata not ready 会自动重试，5 模块与全部关系列齐全", async () => {
        const fake = makeFakeKernel({ metadataFailures: 1 });
        const settings = { ...defaultSettings(), enabledModules: [...enabledFive] };

        await provisionEnabled(settings);

        expect(fake.state.notebooks.map((nb) => nb.name)).toContain("🏠 小驴管家");
        expect(fake.state.docCreates[0]).toMatchObject({ ok: false });
        expect(fake.state.docCreates[1]).toMatchObject({ ok: true });
        expect(fake.state.docCreates.filter((item) => item.ok)).toHaveLength(5);
        for (const moduleId of enabledFive) {
            const ref = settings.dbRefs[moduleId];
            expect(ref?.docId, moduleId).toBeTruthy();
            expect(ref?.avId, moduleId).toBeTruthy();
            expect(ref?.provisional, moduleId).toBe(false);
            expect(ref?.provisionError, moduleId).toBeUndefined();
        }
        for (const moduleId of ["certs", "health", "assets-real", "medicine"]) {
            expect(settings.dbRefs[moduleId]?.columns?.member, `${moduleId}.member`).toBeTruthy();
        }
        expect(settings.dbRefs.certs?.columns?.renewed_to).toBeTruthy();
        expect(settings.dbRefs["assets-real"]?.columns?.parent_asset).toBeTruthy();
        expect(getProvisioningReport(settings).issues).toEqual([]);
    });

    it("members 首轮失败致其余模块关系列 deferred 时，修复 members 后补跑一轮并改用最新报告 toast", async () => {
        makeFakeKernel({ failFirstAvInsert: true });
        const settings: HomeSettings = {
            ...defaultSettings(),
            members: [{ id: "m1", name: "我", role: "self" }],
            enabledModules: [...enabledFive],
        };
        const calls = { ensure: 0, repair: [] as string[] };
        const plugin: any = {
            settings,
            schemaCatalog: SCHEMA_CATALOG,
            i18n: {},
            i18nText: (key: string) => key,
            saveData: vi.fn(async () => undefined),
            loadData: vi.fn(async () => null),
            ensureCoreLedgers: async () => {
                calls.ensure += 1;
                await provisionEnabled(settings);
                return getProvisioningReport(settings);
            },
            repairModule: async (moduleId: string) => {
                calls.repair.push(moduleId);
                await provisionModule(settings, moduleId, SCHEMA_CATALOG[moduleId] as any, `模块-${moduleId}`, { resolveName, reconcileGhostColumns: true });
            },
            refreshHub: vi.fn(async () => undefined),
            emitHubChanged: vi.fn(),
        };

        const notices: string[] = [];
        vi.spyOn(lvNotify, "capsule").mockImplementation((opts: any) => {
            notices.push(String(opts?.message ?? ""));
            return "";
        });

        const ctrl = new LaunchpadController(plugin);
        await ctrl.finishOnboarding({ roles: ["self"], children: 0 }, []);

        expect(calls.repair).toContain("members");
        expect(calls.ensure).toBe(2);
        for (const moduleId of enabledFive) {
            const ref = settings.dbRefs[moduleId];
            expect(ref?.avId, moduleId).toBeTruthy();
            expect(ref?.provisionError, moduleId).toBeUndefined();
        }
        for (const moduleId of ["certs", "health", "assets-real", "medicine"]) {
            expect(settings.dbRefs[moduleId]?.columns?.member, `${moduleId}.member`).toBeTruthy();
        }
        expect(settings.dbRefs.certs?.columns?.renewed_to).toBeTruthy();
        expect(settings.dbRefs["assets-real"]?.columns?.parent_asset).toBeTruthy();
        expect(getProvisioningReport(settings).issues).toEqual([]);
        expect(settings.onboarded).toBe(true);
        expect(notices.some((message) => message.includes("建库未成功"))).toBe(false);
        const diagnostics = ctrl.getDiagnostics();
        expect(diagnostics.ledgers.every((ledger: any) => !ledger.error)).toBe(true);
    });
});
