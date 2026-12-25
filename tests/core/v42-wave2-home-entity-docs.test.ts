import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, afterEach, vi } from "vitest";
import {
    AvEncryptionBoundaryError,
    AvValidationError,
    batchReplaceAttributeViewBlocks,
    buildPrimaryBlockCell,
    setCell,
    setTransport,
    validateAvRowCells,
} from "@/core/siyuan";
import { blockCellValue, cellValue, extractPrimaryBlockBinding, selectCellValue } from "@/core/avcell";
import { BUILT_IN_MODULES } from "@/core/modules";
import {
    assertSameEncryptionBoundary,
    buildEntityDocMarkdown,
    createAndBindEntityDocForRow,
    deleteBoundEntityRowAndCleanup,
    ENTITY_DOC_ATTR_AV_ID,
    ENTITY_DOC_ATTR_ENTITY_ID,
    ENTITY_DOC_ATTR_MODULE,
    ENTITY_DOC_ATTR_ROWLOGS,
    ENTITY_DOC_ATTR_SOURCE,
    ENTITY_DOC_SOURCE_VALUE,
    formatSqlEmbedLimitNotice,
    inspectRowEntityBinding,
    isReadyEntityModule,
    READY_ENTITY_MODULES,
    SQL_EMBED_DISPLAY_LIMIT,
} from "@/core/entity-doc-binding";
import {
    ENTITY_MIGRATION_BACKUP_NAME,
    ENTITY_MIGRATION_JOURNAL_NAME,
    EntityMigrationBackupError,
    EntityMigrationConflictError,
    EntityMigrationLedgerIncompleteError,
    EntityMigrationRollbackError,
    executeEntityMigration,
    previewEntityMigrationDryRun,
    rollbackEntityMigration,
} from "@/core/entity-migration";
import { EntityMigrationBusyError, withEntityMigrationLock } from "@/core/entity-migration-lock";
import {
    loadRowLogs,
    logKey,
    retireLegacyRowLogs,
    ROWLOGS_NAME,
    ROWLOGS_RETIRED_BACKUP_NAME,
    saveRowLogs,
    updateRowLogs,
} from "@/core/rowlog";
import { restoreTrashItem, snapshotAndDeleteLedgerRows } from "@/core/trash";
import { defaultRuntime } from "@/core/hub/runtime-store";
import {
    redactFieldForGuest,
    redactSpotlightItemForGuest,
    redactSummaryFieldsForGuest,
    redactTextForGuest,
} from "@/core/guest-redaction";
import { exportLedgerCsv } from "@/core/ledger-export";
import { LaunchpadController } from "@/core/hub/launchpad-controller";
import { bindDrawerMoreActions } from "@/core/drawer-actions";
import { __registerHomeChunkForTests, __resetHomeChunksForTests } from "@/core/home-chunks/loader";
import { loadEntityMigrationJournal } from "@/core/entity-migration";
import { appendEntry } from "@/core/rowlog";

const ROOT = path.resolve(__dirname, "../..");

interface FakeDoc {
    id: string;
    box: string;
    hpath: string;
    parentId?: string;
    markdown: string;
    attrs: Record<string, string>;
}

function createFakeWorkspaceHarness() {
    const notebooks: Array<{ id: string; name: string; closed: boolean; encrypted: boolean }> = [
        { id: "nb-home", name: "🏠 小驴管家", closed: false, encrypted: false },
        { id: "nb-secret", name: "🔐 加密私密本", closed: false, encrypted: true },
        { id: "nb-other", name: "📓 其他开放本", closed: false, encrypted: false },
    ];
    const docs = new Map<string, FakeDoc>();
    const avs = new Map<string, {
        avId: string;
        avBlockId: string;
        docId: string;
        columns: Array<{ id: string; name: string; type: string }>;
        rows: Map<string, {
            itemID: string;
            isDetached: boolean;
            boundDocId?: string;
            cells: Record<string, any>;
        }>;
    }>();
    const apiLog: Array<{ endpoint: string; body: any }> = [];
    let docSeq = 1;
    let rowSeq = 1;

    const addDoc = (doc: FakeDoc) => {
        docs.set(doc.id, { ...doc, attrs: { ...doc.attrs } });
    };

    const seedAv = (params: {
        avId: string;
        avBlockId: string;
        docId: string;
        notebookId: string;
        hpath: string;
        columns: Array<{ id: string; name: string; type: string }>;
    }) => {
        addDoc({
            id: params.docId,
            box: params.notebookId,
            hpath: params.hpath,
            markdown: `# ${params.hpath.split("/").pop()}`,
            attrs: {},
        });
        avs.set(params.avId, {
            avId: params.avId,
            avBlockId: params.avBlockId,
            docId: params.docId,
            columns: params.columns,
            rows: new Map(),
        });
    };

    const transport = async (endpoint: string, body: any) => {
        apiLog.push({ endpoint, body });

        if (endpoint === "/api/notebook/lsNotebooks") {
            return { code: 0, data: { notebooks } };
        }
        if (endpoint === "/api/filetree/getHPathByID") {
            const doc = docs.get(body.id);
            if (!doc) return { code: -1, msg: "doc not found" };
            return { code: 0, data: doc.hpath };
        }
        if (endpoint === "/api/filetree/createDocWithMd") {
            const id = `2026120217000${String(docSeq++).padStart(1, "0")}-entdoc${docSeq}`;
            addDoc({
                id,
                box: body.notebook,
                hpath: body.path,
                markdown: body.markdown,
                attrs: {},
            });
            return { code: 0, data: id };
        }
        if (endpoint === "/api/filetree/removeDoc") {
            for (const [id, d] of docs) {
                if (d.box === body.notebook && (body.path === `/${id}.sy` || body.path === `/${d.parentId}/${id}.sy` || body.path === d.hpath)) {
                    docs.delete(id);
                    // Simulate kernel RemoveDoc cleaning bound AV rows
                    for (const av of avs.values()) {
                        for (const [rowId, r] of av.rows) {
                            if (r.boundDocId === id) av.rows.delete(rowId);
                        }
                    }
                    return { code: 0, data: null };
                }
            }
            return { code: -1, msg: "not found" };
        }
        if (endpoint === "/api/block/getBlockKramdown") {
            const d = docs.get(body.id);
            if (!d) return { code: -1, msg: "block not found" };
            const ialEntries = Object.entries(d.attrs).map(([k, v]) => `${k}="${v}"`).join(" ");
            const ial = `{: id="${d.id}"${ialEntries ? ` ${ialEntries}` : ""} }`;
            return { code: 0, data: { id: d.id, kramdown: `${d.markdown}\n${ial}` } };
        }
        if (endpoint === "/api/block/getBlockDOM") {
            const av = [...avs.values()].find((a) => a.avBlockId === body.id);
            if (av) {
                return { code: 0, data: { id: body.id, dom: `<div data-type="NodeAttributeView" data-av-id="${av.avId}" data-node-id="${av.avBlockId}"></div>` } };
            }
            const d = docs.get(body.id);
            if (d) {
                return { code: 0, data: { id: d.id, dom: `<div data-node-id="${d.id}">${d.markdown}</div>` } };
            }
            return { code: 0, data: null };
        }
        if (endpoint === "/api/block/getChildBlocks") {
            const d = docs.get(body.id);
            if (!d) return { code: 0, data: [] };
            return {
                code: 0,
                data: [
                    { id: `${d.id}-c1`, type: "p", content: d.markdown, markdown: d.markdown },
                ],
            };
        }
        if (endpoint === "/api/block/appendBlock") {
            const d = docs.get(body.parentID);
            if (d) d.markdown = `${d.markdown}\n\n${body.data}`;
            return { code: 0, data: [{ doOperations: [{ id: `${body.parentID}-app` }] }] };
        }
        if (endpoint === "/api/block/updateBlock") {
            for (const d of docs.values()) {
                if (body.id === `${d.id}-c1` || body.id === d.id) {
                    d.markdown = body.data;
                    return { code: 0, data: null };
                }
            }
            return { code: 0, data: null };
        }
        if (endpoint === "/api/attr/getBlockAttrs") {
            const d = docs.get(body.id);
            return { code: 0, data: d ? { ...d.attrs } : null };
        }
        if (endpoint === "/api/attr/setBlockAttrs") {
            const d = docs.get(body.id);
            if (d) {
                for (const [k, v] of Object.entries(body.attrs ?? {})) {
                    if (v === null) delete d.attrs[k];
                    else d.attrs[k] = String(v);
                }
            }
            return { code: 0, data: null };
        }
        if (endpoint === "/api/query/sql") {
            const stmt = String(body.stmt ?? "");
            if (stmt.includes("FROM blocks WHERE id IN (")) {
                // 2026.12.43 共享底座加密本 gate：批量查块归属，mock 按真实 blocks 索引返回。
                const ids = [...stmt.matchAll(/'((?:[^']|'')+)'/g)].map((m) => m[1].replace(/''/g, "'"));
                const rows = ids.map((id) => docs.get(id)).filter((d): d is FakeDoc => Boolean(d)).map((d) => ({ id: d.id, box: d.box }));
                return { code: 0, data: rows };
            }
            if (stmt.includes("WHERE id='")) {
                const m = stmt.match(/WHERE id='([^']+)'/);
                const id = m?.[1];
                const d = id ? docs.get(id) : undefined;
                if (d) {
                    const ial = `{: id="${d.id}" ${Object.entries(d.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`;
                    return { code: 0, data: [{ id: d.id, box: d.box, hpath: d.hpath, path: `/${d.id}.sy`, parent_id: d.parentId || d.id, ial }] };
                }
                return { code: 0, data: [] };
            }
            if (stmt.includes("custom-lv-entity-id=\"") && stmt.includes("instr(ial")) {
                const m = stmt.match(/custom-lv-entity-id="([^"]+)"/);
                const eid = m?.[1];
                const hits = [...docs.values()]
                    .filter((d) => d.attrs[ENTITY_DOC_ATTR_ENTITY_ID] === eid)
                    .map((d) => ({
                        id: d.id,
                        box: d.box,
                        hpath: d.hpath,
                        ial: `{: ${Object.entries(d.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                    }));
                return { code: 0, data: hits };
            }
            if (stmt.includes("custom-lv-source=\"siyuan-home\"")) {
                const wantRowlogs = stmt.includes("custom-lv-rowlogs=");
                const hits = [...docs.values()]
                    .filter((d) => d.attrs[ENTITY_DOC_ATTR_SOURCE] === ENTITY_DOC_SOURCE_VALUE && (!wantRowlogs || Boolean(d.attrs[ENTITY_DOC_ATTR_ROWLOGS])))
                    .map((d) => ({
                        id: d.id,
                        box: d.box,
                        hpath: d.hpath,
                        ial: `{: ${Object.entries(d.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                    }));
                return { code: 0, data: hits };
            }
            if (stmt.includes("hpath LIKE '")) {
                const boxM = stmt.match(/box='([^']+)'/);
                const hpM = stmt.match(/hpath LIKE '([^']+)%'/);
                const limitM = stmt.match(/LIMIT\s+(\d+)/i);
                const offsetM = stmt.match(/OFFSET\s+(\d+)/i);
                const box = boxM?.[1];
                const prefix = (hpM?.[1] ?? "").replace(/\/$/, "");
                const allHits = [...docs.values()]
                    .filter((d) => (!box || d.box === box) && d.hpath.startsWith(prefix))
                    .sort((a, b) => a.id.localeCompare(b.id))
                    .map((d) => ({
                        id: d.id,
                        box: d.box,
                        hpath: d.hpath,
                        ial: `{: ${Object.entries(d.attrs).map(([k, v]) => `${k}="${v}"`).join(" ")} }`,
                    }));
                const offset = offsetM ? Number(offsetM[1]) : 0;
                const limit = limitM ? Number(limitM[1]) : allHits.length;
                return { code: 0, data: allHits.slice(offset, offset + limit) };
            }
            if (stmt.includes("hpath='")) {
                const boxM = stmt.match(/box='([^']+)'/);
                const hpM = stmt.match(/hpath='([^']+)'/);
                const hits = [...docs.values()]
                    .filter((d) => (!boxM || d.box === boxM[1]) && d.hpath === hpM?.[1])
                    .map((d) => ({ id: d.id, box: d.box, hpath: d.hpath }));
                return { code: 0, data: hits };
            }
            return { code: 0, data: [] };
        }
        if (endpoint === "/api/av/renderAttributeView") {
            const av = avs.get(body.id);
            if (!av) return { code: -1, msg: "av not found" };
            const rows = [...av.rows.values()].map((r) => ({
                id: r.itemID,
                cells: av.columns.map((col) => {
                    const cell = r.cells[col.id] ?? {};
                    return {
                        id: `${r.itemID}-${col.id}`,
                        value: {
                            keyID: col.id,
                            ...cell,
                        },
                    };
                }),
            }));
            return {
                code: 0,
                data: {
                    id: av.avId,
                    view: {
                        columns: av.columns,
                        rows,
                        rowCount: rows.length,
                    },
                },
            };
        }
        if (endpoint === "/api/av/addAttributeViewBlocks") {
            const av = avs.get(body.avID);
            if (!av) return { code: -1, msg: "av not found" };
            const pkCol = av.columns[0];
            const ops: any[] = [];
            for (const src of body.srcs ?? []) {
                const itemID = src.itemID || `2026120217100${rowSeq++}-row${rowSeq}`;
                const isDetached = src.isDetached !== false;
                const boundDocId = isDetached ? undefined : (src.blockID || src.id);
                const pkCell = {
                    type: "block",
                    isDetached,
                    itemID,
                    block: { id: isDetached ? itemID : boundDocId, content: src.content ?? "" },
                };
                av.rows.set(itemID, {
                    itemID,
                    isDetached,
                    boundDocId,
                    cells: pkCol ? { [pkCol.id]: pkCell } : {},
                });
                ops.push({ action: "insertAttrViewBlock", id: itemID });
            }
            return { code: 0, data: { doOperations: ops } };
        }
        if (endpoint === "/api/av/setAttributeViewBlockAttr") {
            const av = avs.get(body.avID);
            if (!av) return { code: -1, msg: "av not found" };
            const row = av.rows.get(body.itemID);
            if (!row) return { code: -1, msg: "row not found" };
            row.cells[body.keyID] = body.value;
            return { code: 0, data: { value: body.value } };
        }
        if (endpoint === "/api/av/batchReplaceAttributeViewBlocks") {
            const av = avs.get(body.avID);
            if (!av) return { code: -1, msg: "av not found" };
            const isDetached = body.isDetached ?? false;
            for (const pair of body.oldNew ?? []) {
                for (const [oldId, newId] of Object.entries(pair as Record<string, string>)) {
                    const row = av.rows.get(oldId);
                    if (!row) continue;
                    const pkCol = av.columns[0];
                    const existingContent = pkCol ? (row.cells[pkCol.id]?.block?.content ?? "") : "";
                    row.isDetached = isDetached;
                    row.boundDocId = isDetached ? undefined : newId;
                    if (pkCol) {
                        row.cells[pkCol.id] = {
                            type: "block",
                            isDetached,
                            itemID: row.itemID,
                            block: {
                                id: isDetached ? row.itemID : newId,
                                content: existingContent,
                            },
                        };
                    }
                }
            }
            return { code: 0, data: null };
        }
        if (endpoint === "/api/av/removeAttributeViewBlocks") {
            const av = avs.get(body.avID);
            if (!av) return { code: -1, msg: "av not found" };
            for (const id of body.srcIDs ?? []) {
                av.rows.delete(id);
            }
            return { code: 0, data: null };
        }
        return { code: 0, data: null };
    };

    const store: Record<string, any> = {};
    const createPlugin = (over: Record<string, any> = {}) => ({
        app: { mock: true },
        runtime: { ...defaultRuntime(), ...(over.runtime ?? {}) },
        settings: {
            enabledModules: ["certs", "medicine", "shopping"],
            rootPath: "/02-小驴管家",
            members: [{ id: "m1", name: "张大海", role: "self", birthday: "1988-03-15", notes: "手机号13812345678", avItemId: "av-m1" }],
            dbRefs: {},
            ...(over.settings ?? {}),
        },
        loadData: vi.fn(async (name: string) => (store[name] ? JSON.parse(JSON.stringify(store[name])) : null)),
        saveData: vi.fn(async (name: string, val: any) => {
            if (val === null || val === undefined) delete store[name];
            else store[name] = JSON.parse(JSON.stringify(val));
        }),
        i18nText: (k: string) => k,
        refreshHub: vi.fn().mockResolvedValue(undefined),
        emitHubChanged: vi.fn(),
        ...over,
    });

    return { notebooks, docs, avs, apiLog, store, transport, seedAv, addDoc, createPlugin };
}

describe("v4.2 Wave 2 小驴管家一物一档 .sy + 3步无损迁移 + 双栈回收站 + 访客脱敏", () => {
    afterEach(() => {
        setTransport(null);
        __resetHomeChunksForTests();
        vi.restoreAllMocks();
        vi.unstubAllGlobals();
    });

    it("1. 10 张核心实体台账均为 ready；新增 ready 台账不自动成为实体文档", () => {
        const readyFromModules = new Set(BUILT_IN_MODULES.filter((m) => m.devStatus === "ready").map((m) => m.id));
        expect(READY_ENTITY_MODULES).toHaveLength(10);
        for (const id of READY_ENTITY_MODULES) {
            expect(readyFromModules.has(id), id).toBe(true);
            expect(isReadyEntityModule(id), id).toBe(true);
        }
        expect(isReadyEntityModule("study-scores")).toBe(false);
        expect(isReadyEntityModule("study-homework")).toBe(false);
        expect(isReadyEntityModule("members")).toBe(true);
        expect(isReadyEntityModule("health")).toBe(true);
        expect(isReadyEntityModule("medicine")).toBe(true);
        expect(isReadyEntityModule("pets")).toBe(true);
        expect(isReadyEntityModule("shopping")).toBe(false);
        expect(isReadyEntityModule("contracts")).toBe(false);
        expect(isReadyEntityModule("social")).toBe(false);
    });

    it("2. 主键校验按 isDetached 分流：绑定行允许 block.id !== itemID，游离行强制匹配 itemID", async () => {
        // 游离行：匹配通过，不匹配抛错
        const detachedValid = [
            buildPrimaryBlockCell({ keyID: "k-name", itemID: "row-1", content: "护照", isDetached: true }),
        ];
        expect(() => validateAvRowCells(detachedValid, "k-name")).not.toThrow();
        expect(() =>
            validateAvRowCells(
                [{ type: "block", keyID: "k-name", isDetached: true, itemID: "row-1", block: { id: "doc-x", content: "护照" } }],
                "k-name",
            ),
        ).toThrow(AvValidationError);

        // 绑定行：block.id === boundDocId (!== itemID) 必须通过
        const boundValid = [
            buildPrimaryBlockCell({ keyID: "k-name", itemID: "row-1", blockId: "doc-bound-1", content: "护照", isDetached: false }),
        ];
        expect(() => validateAvRowCells(boundValid, "k-name", { expectedBoundDocId: "doc-bound-1" })).not.toThrow();
        expect(() => validateAvRowCells(boundValid, "k-name", { expectedBoundDocId: "doc-other" })).toThrow(AvValidationError);

        // cellValue & blockCellValue & extractPrimaryBlockBinding 对绑定行透传 isDetached=false + blockId
        const boundCell = blockCellValue("row-1", "身份证", { keyID: "k-name", isDetached: false, blockId: "doc-id-1" });
        expect(extractPrimaryBlockBinding(boundCell, "row-1")).toEqual({ isDetached: false, blockId: "doc-id-1" });
        expect(cellValue("block", "身份证新名", { itemID: "row-1", keyID: "k-name", isDetached: false, blockId: "doc-id-1" })).toEqual({
            type: "block",
            keyID: "k-name",
            isDetached: false,
            itemID: "row-1",
            block: { id: "doc-id-1", content: "身份证新名" },
            rich: null,
        });

        // setCell 更新绑定行主键时绝不把 block.id 覆写成 itemID
        const sentPayloads: any[] = [];
        setTransport(async (_url, body) => {
            sentPayloads.push(body);
            return { code: 0, data: null };
        });
        await setCell("av-1", "k-name", "row-1", {
            type: "block",
            isDetached: false,
            block: { id: "doc-id-1", content: "身份证更新" },
        });
        expect(sentPayloads[0].value.isDetached).toBe(false);
        expect(sentPayloads[0].value.block.id).toBe("doc-id-1");
        expect(sentPayloads[0].value.rich).toBeNull();
    });

    it("3. 同加密边界校验：跨笔记本或跨加密状态严格 fail-closed 拒绝", async () => {
        const harness = createFakeWorkspaceHarness();
        harness.addDoc({ id: "doc-open", box: "nb-home", hpath: "/台账 · 证件", markdown: "# 证件", attrs: {} });
        harness.addDoc({ id: "doc-secret", box: "nb-secret", hpath: "/私密证件", markdown: "# 私密", attrs: {} });
        harness.addDoc({ id: "doc-other-open", box: "nb-other", hpath: "/他本证件", markdown: "# 他本", attrs: {} });
        setTransport(harness.transport);

        // 同笔记本同加密边界 -> 放行
        await expect(
            assertSameEncryptionBoundary({
                dbRef: { avId: "av-c", docId: "doc-open", notebook: "nb-home" },
                targetDocId: "doc-open",
            }),
        ).resolves.toEqual({ notebookId: "nb-home", encrypted: false });

        // 开放本 AV 绑定加密本实体文档 -> 严格拒绝
        await expect(
            assertSameEncryptionBoundary({
                dbRef: { avId: "av-c", docId: "doc-open", notebook: "nb-home" },
                targetDocId: "doc-secret",
            }),
        ).rejects.toThrow(AvEncryptionBoundaryError);

        // 跨不同开放笔记本 -> 严格拒绝
        await expect(
            assertSameEncryptionBoundary({
                dbRef: { avId: "av-c", docId: "doc-open", notebook: "nb-home" },
                targetDocId: "doc-other-open",
            }),
        ).rejects.toThrow(AvEncryptionBoundaryError);
    });

    it("4. 原子绑定替换保留原 itemID 与全列 + SQL 64 条上限提示 + 删实体清理孤儿细胞", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [
                { id: "c-name", name: "名称", type: "block" },
                { id: "c-cat", name: "分类", type: "select" },
                { id: "c-note", name: "备注", type: "text" },
            ],
        });
        const av = harness.avs.get("av-certs")!;
        av.rows.set("row-c1", {
            itemID: "row-c1",
            isDetached: true,
            cells: {
                "c-name": { type: "block", isDetached: true, itemID: "row-c1", block: { id: "row-c1", content: "中国护照" } },
                "c-cat": selectCellValue("passport"),
                "c-note": { type: "text", text: { content: "2030年换发" } },
            },
        });

        const boundRes = await createAndBindEntityDocForRow({
            moduleId: "certs",
            dbRef: {
                avId: "av-certs",
                avBlockId: "blk-av-certs",
                docId: "doc-ledger-certs",
                notebook: "nb-home",
                columns: { name: "c-name", category: "c-cat", note: "c-note" },
            },
            itemID: "row-c1",
            title: "中国护照",
            row: { itemID: "row-c1", cells: av.rows.get("row-c1")!.cells },
            rowLog: { checks: [{ date: "2026-12-01", result: "有效期正常", at: "2026-12-01T10:00:00Z" }] } as any,
        });

        expect(boundRes.notebookId).toBe("nb-home");
        expect(boundRes.hpath).toBe("/02-小驴管家/01-家庭与健康/台账 · 证件管理/中国护照");
        const createdDoc = harness.docs.get(boundRes.docId)!;
        expect(createdDoc.attrs[ENTITY_DOC_ATTR_SOURCE]).toBe(ENTITY_DOC_SOURCE_VALUE);
        expect(createdDoc.attrs[ENTITY_DOC_ATTR_MODULE]).toBe("certs");
        expect(createdDoc.attrs[ENTITY_DOC_ATTR_ENTITY_ID]).toBe("row-c1");
        expect(createdDoc.attrs[ENTITY_DOC_ATTR_AV_ID]).toBe("av-certs");
        expect(createdDoc.attrs[ENTITY_DOC_ATTR_ROWLOGS]).toContain("v1:");
        expect(createdDoc.markdown).toContain("ORDER BY created DESC LIMIT 64}}");
        expect(createdDoc.markdown).toContain(String(SQL_EMBED_DISPLAY_LIMIT));
        expect(formatSqlEmbedLimitNotice(128)).toContain("64");

        // 校验 batchReplaceAttributeViewBlocks 后原 itemID 与非主列全数完好保留
        const liveRow = av.rows.get("row-c1")!;
        expect(liveRow.isDetached).toBe(false);
        expect(liveRow.boundDocId).toBe(boundRes.docId);
        expect(liveRow.cells["c-note"]).toEqual({ type: "text", text: { content: "2030年换发" } });
        expect(inspectRowEntityBinding({ itemID: "row-c1", cells: liveRow.cells }, "c-name")).toEqual({
            bound: true,
            isDetached: false,
            docId: boundRes.docId,
            title: "中国护照",
        });

        // 删实体文档同步调 /api/av/removeAttributeViewBlocks 清理 AV 绑定与孤儿细胞，不留残影行
        const delRes = await deleteBoundEntityRowAndCleanup({
            avId: "av-certs",
            itemID: "row-c1",
            row: { itemID: "row-c1", cells: liveRow.cells },
            primaryKeyID: "c-name",
            fallbackNotebook: "nb-home",
        });
        expect(delRes.removedAvRow).toBe(true);
        expect(delRes.removedEntityDoc).toBe(true);
        expect(av.rows.has("row-c1")).toBe(false);
        expect(harness.docs.has(boundRes.docId)).toBe(false);
        expect(harness.apiLog.some((x) => x.endpoint === "/api/av/removeAttributeViewBlocks" && x.body.srcIDs.includes("row-c1"))).toBe(true);
    });

    it("5. 3步无损迁移向导：Dry-Run 零写入 + 冲突人工确认 + 30天SHA-256备份防篡改 + 回滚保护手写笔记 + 保底skeleton", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);

        // 准备 2 张 ready 台账（certs, medicine）+ 1 张非空 skeleton 台账（shopping，必须严格保底不删不破坏）
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [
                { id: "c-name", name: "名称", type: "block" },
                { id: "c-note", name: "备注", type: "text" },
            ],
        });
        harness.seedAv({
            avId: "av-med",
            avBlockId: "blk-av-med",
            docId: "doc-ledger-med",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 家庭药箱",
            columns: [
                { id: "m-name", name: "名称", type: "block" },
                { id: "m-qty", name: "库存", type: "number" },
            ],
        });
        harness.seedAv({
            avId: "av-shop",
            avBlockId: "blk-av-shop",
            docId: "doc-ledger-shop",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/02-财务与保障/台账 · 购物记录",
            columns: [{ id: "s-name", name: "名称", type: "block" }],
        });

        // 预先存在的同名文档（触发冲突队列，且内含用户手写内容）
        harness.addDoc({
            id: "doc-existing-idcard",
            box: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理/身份证",
            markdown: "# 身份证\n\n用户手写的珍贵办理回执信息",
            attrs: {},
        });

        harness.avs.get("av-certs")!.rows.set("row-idcard", {
            itemID: "row-idcard",
            isDetached: true,
            cells: {
                "c-name": { type: "block", isDetached: true, itemID: "row-idcard", block: { id: "row-idcard", content: "身份证" } },
                "c-note": { type: "text", text: { content: "2036年到期" } },
            },
        });
        harness.avs.get("av-med")!.rows.set("row-med-1", {
            itemID: "row-med-1",
            isDetached: true,
            cells: {
                "m-name": { type: "block", isDetached: true, itemID: "row-med-1", block: { id: "row-med-1", content: "布洛芬缓释胶囊" } },
                "m-qty": { type: "number", number: { content: 2, isNotEmpty: true } },
            },
        });
        harness.avs.get("av-shop")!.rows.set("row-shop-1", {
            itemID: "row-shop-1",
            isDetached: true,
            cells: {
                "s-name": { type: "block", isDetached: true, itemID: "row-shop-1", block: { id: "row-shop-1", content: "婴儿纸尿裤" } },
            },
        });

        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["certs", "medicine", "shopping"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    certs: { avId: "av-certs", avBlockId: "blk-av-certs", docId: "doc-ledger-certs", notebook: "nb-home", columns: { name: "c-name", note: "c-note" } },
                    medicine: { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name", stock_qty: "m-qty" } },
                    shopping: { avId: "av-shop", avBlockId: "blk-av-shop", docId: "doc-ledger-shop", notebook: "nb-home", columns: { name: "s-name" } },
                },
            },
        });

        // 写入 ready (av-certs) 与 skeleton (av-shop) 的历史 rowlogs
        await saveRowLogs(plugin as any, {
            [logKey("av-certs", "row-idcard")]: { checks: [{ date: "2026-10-01", result: "已核验", at: "2026-10-01T08:00:00Z" }] } as any,
            [logKey("av-shop", "row-shop-1")]: { prices: [{ date: "2026-11-01", price: 89, channel: "京东", at: "2026-11-01T09:00:00Z" }] },
        });

        const writeApiCountBeforeDryRun = harness.apiLog.filter((a) =>
            ["/api/filetree/createDocWithMd", "/api/av/batchReplaceAttributeViewBlocks", "/api/attr/setBlockAttrs", "/api/filetree/removeDoc"].includes(a.endpoint),
        ).length;
        const saveCountBeforeDryRun = plugin.saveData.mock.calls.length;

        // Step 1 · Dry-Run 预览：严格 0 写入
        const preview = await previewEntityMigrationDryRun(plugin);
        expect(plugin.saveData.mock.calls.length).toBe(saveCountBeforeDryRun);
        const writeApiCountAfterDryRun = harness.apiLog.filter((a) =>
            ["/api/filetree/createDocWithMd", "/api/av/batchReplaceAttributeViewBlocks", "/api/attr/setBlockAttrs", "/api/filetree/removeDoc"].includes(a.endpoint),
        ).length;
        expect(writeApiCountAfterDryRun).toBe(writeApiCountBeforeDryRun);
        expect(preview.pendingCount).toBe(2);
        expect(preview.conflictCount).toBe(1);
        expect(preview.preservedNonReadyModules).toEqual(["shopping"]);
        expect(preview.modules.find((m) => m.moduleId === "shopping")).toBeUndefined();

        // Step 2a · 未确认冲突直接迁移 -> 严格拒绝
        await expect(executeEntityMigration(plugin, { resolutions: {} })).rejects.toThrow(EntityMigrationConflictError);

        // Step 2b · 备份写后回读校验失败 -> 严格中止且 0 AV 修改
        const origLoad = plugin.loadData;
        plugin.loadData = vi.fn(async (name: string) => {
            const val = await origLoad(name);
            if (name === ENTITY_MIGRATION_BACKUP_NAME && val) {
                return { ...val, sha256: "tampered-mismatch" };
            }
            return val;
        });
        await expect(
            executeEntityMigration(plugin, { resolutions: { "certs:row-idcard": "reuse" } }),
        ).rejects.toThrow(EntityMigrationBackupError);
        expect(harness.avs.get("av-certs")!.rows.get("row-idcard")!.isDetached).toBe(true);
        plugin.loadData = origLoad;

        // Step 2c · 人工选择 reuse 复用已有身份证文档 + 正常迁移 medicine
        const journal = await executeEntityMigration(plugin, {
            resolutions: { "certs:row-idcard": "reuse" },
            retireRowLogs: true,
        });
        expect(journal.migratedCount).toBe(2);
        expect(journal.skippedCount).toBe(0);
        expect(journal.failedCount).toBe(0);
        expect(journal.rowLogsRetired).toBe(true);

        // 验证已有文档用户手写内容 100% 保留，未覆盖
        const reusedDoc = harness.docs.get("doc-existing-idcard")!;
        expect(reusedDoc.markdown).toContain("用户手写的珍贵办理回执信息");
        expect(harness.avs.get("av-certs")!.rows.get("row-idcard")!.boundDocId).toBe("doc-existing-idcard");
        expect(harness.avs.get("av-certs")!.rows.get("row-idcard")!.cells["c-note"]).toEqual({ type: "text", text: { content: "2036年到期" } });

        // 验证 skeleton shopping 台账与 rowlogs 严格保底不删不破坏！
        expect(harness.avs.get("av-shop")!.rows.get("row-shop-1")!.isDetached).toBe(true);
        const rawFileAfterRetire = harness.store[ROWLOGS_NAME];
        expect(rawFileAfterRetire[logKey("av-certs", "row-idcard")]).toBeUndefined();
        expect(rawFileAfterRetire[logKey("av-shop", "row-shop-1")]).toBeDefined();
        expect(harness.store[ROWLOGS_RETIRED_BACKUP_NAME]).toBeDefined();

        // 验证从双读接口仍能完整读到全部日志
        const dualLogs = await loadRowLogs(plugin as any);
        expect(dualLogs[logKey("av-certs", "row-idcard")]).toBeDefined();
        expect(dualLogs[logKey("av-shop", "row-shop-1")]).toBeDefined();

        // Step 3a · 篡改备份 SHA-256 -> 回滚严格 Fail-Closed
        const savedBackup = JSON.parse(JSON.stringify(harness.store[ENTITY_MIGRATION_BACKUP_NAME]));
        harness.store[ENTITY_MIGRATION_BACKUP_NAME].payload.rows[0].title = "篡改标题";
        await expect(rollbackEntityMigration(plugin)).rejects.toThrow(EntityMigrationRollbackError);
        harness.store[ENTITY_MIGRATION_BACKUP_NAME] = savedBackup;

        // Step 3b · 超过 30 天过期 -> 回滚严格 Fail-Closed
        await expect(
            rollbackEntityMigration(plugin, { now: Date.now() + 31 * 86400 * 1000 }),
        ).rejects.toThrow(EntityMigrationRollbackError);

        // 模拟用户在新建的布洛芬实体文档里新增了手写笔记，验证回滚绝对不删用户手写修改过的文档！
        const medDocRec = journal.createdDocs.find((d) => d.moduleId === "medicine")!;
        harness.docs.get(medDocRec.docId)!.markdown += "\n\n用户追加的手写用药感受：饭后服用更佳。";

        // Step 3c · 30 天内正常一键回滚
        const rb = await rollbackEntityMigration(plugin);
        expect(rb.restoredRowsCount).toBe(2);
        expect(rb.protectedModifiedDocs).toContain("doc-existing-idcard");
        expect(rb.protectedModifiedDocs).toContain(medDocRec.docId);
        expect(harness.docs.has("doc-existing-idcard")).toBe(true);
        expect(harness.docs.has(medDocRec.docId)).toBe(true);
        expect(harness.avs.get("av-certs")!.rows.get("row-idcard")!.isDetached).toBe(true);
        expect(harness.avs.get("av-med")!.rows.get("row-med-1")!.isDetached).toBe(true);
        const logsRestored = await loadRowLogs(plugin as any);
        expect(logsRestored[logKey("av-certs", "row-idcard")]).toBeDefined();
        expect(logsRestored[logKey("av-shop", "row-shop-1")]).toBeDefined();
    });

    it("6. 回收站打包联动 .sy（含手写笔记）+ rowlogs 双栈删改恢复", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-med",
            avBlockId: "blk-av-med",
            docId: "doc-ledger-med",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 家庭药箱",
            columns: [
                { id: "m-name", name: "名称", type: "block" },
                { id: "m-qty", name: "库存", type: "number" },
            ],
        });
        harness.avs.get("av-med")!.rows.set("row-m1", {
            itemID: "row-m1",
            isDetached: true,
            cells: {
                "m-name": { type: "block", isDetached: true, itemID: "row-m1", block: { id: "row-m1", content: "阿莫西林" } },
                "m-qty": { type: "number", number: { content: 3, isNotEmpty: true } },
            },
        });
        const bound = await createAndBindEntityDocForRow({
            moduleId: "medicine",
            dbRef: { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name", stock_qty: "m-qty" } },
            itemID: "row-m1",
            title: "阿莫西林",
            row: { itemID: "row-m1", cells: harness.avs.get("av-med")!.rows.get("row-m1")!.cells },
        });
        // 用户手写一段内容到实体文档
        harness.docs.get(bound.docId)!.markdown += "\n\n手写用药备注：需做青霉素皮试。";

        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["medicine"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    medicine: { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name", stock_qty: "m-qty" } },
                },
            },
        });
        await updateRowLogs(plugin as any, (cur) => ({
            ...cur,
            [logKey("av-med", "row-m1")]: { checks: [{ date: "2026-12-02", result: "余量充足", at: "2026-12-02T08:00:00Z" }] } as any,
        }));

        // 删除到回收站（应打包 .sy 正文与 rowlogs，并清理 AV 与托管 .sy）
        const liveCells = harness.avs.get("av-med")!.rows.get("row-m1")!.cells;
        const del = await snapshotAndDeleteLedgerRows({
            plugin,
            moduleId: "medicine",
            ref: plugin.settings.dbRefs.medicine,
            entries: [{ row: { itemID: "row-m1", cells: liveCells }, title: "阿莫西林" }],
        });
        expect(del.deletedCount).toBe(1);
        expect(del.snapshots[0].entityDocBackup?.kramdown).toContain("手写用药备注：需做青霉素皮试");
        expect(del.snapshots[0].rowLogBackup).toBeDefined();
        expect(harness.avs.get("av-med")!.rows.has("row-m1")).toBe(false);
        expect(harness.docs.has(bound.docId)).toBe(false);

        // 从回收站一键双栈还原
        const restoreRes = await restoreTrashItem(plugin as any, "row-m1");
        expect(restoreRes.success).toBe(true);
        expect(restoreRes.restoredRowId).toBe("row-m1"); // H1a：恢复复用原行 ID，避免跨表 relation 断链
        expect(restoreRes.restoredDocId).toBeTruthy();
        const restoredDoc = harness.docs.get(restoreRes.restoredDocId!)!;
        expect(restoredDoc.markdown).toContain("手写用药备注：需做青霉素皮试");
        const restoredRow = harness.avs.get("av-med")!.rows.get(restoreRes.restoredRowId!)!;
        expect(restoredRow.isDetached).toBe(false);
        expect(restoredRow.boundDocId).toBe(restoreRes.restoredDocId);
        expect(restoredRow.cells["m-qty"]).toEqual({ type: "number", number: { content: 3, isNotEmpty: true } });
        const logsAfterRestore = await loadRowLogs(plugin as any);
        expect((logsAfterRestore[logKey("av-med", restoreRes.restoredRowId!)] as any)?.checks?.[0]?.result).toBe("余量充足");
    });

    it("7. 统一访客脱敏中间层：实体文档摘要、导出、Spotlight 与 Omnisearch 全口径脱敏且零泄密", async () => {
        expect(redactFieldForGuest("amount", 8800, true)).toBe("***");
        expect(redactFieldForGuest("x_cert_id_number", "110101199001011234", true)).toBe("110101********1234");
        expect(redactTextForGuest("联系 13812345678 / test@example.com 身份证 440300199202021234", true)).not.toContain("13812345678");
        expect(redactTextForGuest("联系 13812345678 / test@example.com", true)).not.toContain("test@example.com");

        // 实体文档摘要访客态生成脱敏
        const guestDocMd = buildEntityDocMarkdown({
            moduleId: "insurance",
            itemID: "row-ins-1",
            title: "重疾险 13812345678",
            row: {
                itemID: "row-ins-1",
                cells: {
                    "c-name": { type: "block", block: { id: "row-ins-1", content: "重疾险" } },
                    "c-amt": { type: "number", number: { content: 12000, isNotEmpty: true } },
                    "c-pol": { type: "text", text: { content: "POL99887766" } },
                },
            },
            columns: { name: "c-name", premium: "c-amt", policy_no: "c-pol" },
            guestModeActive: true,
        });
        expect(guestDocMd).not.toContain("12,000");
        expect(guestDocMd).not.toContain("13812345678");
        expect(guestDocMd).not.toContain("POL99887766");
        expect(guestDocMd).toContain("***");

        const redactedSummary = redactSummaryFieldsForGuest([
            { key: "amount", label: "金额", value: "5000" },
            { key: "member", label: "成员", value: "张三丰" },
        ], true);
        expect(redactedSummary[0].value).toBe("***");
        expect(redactedSummary[1].value).toBe("张**");

        const spotRedacted = redactSpotlightItemForGuest({
            rowId: "r1",
            moduleId: "medicine",
            title: "药箱 13900001111",
            memberName: "李小花",
            amount: 320,
            note: "邮箱 abc@mail.com",
        }, true);
        expect(spotRedacted.amount).toBeUndefined();
        expect(spotRedacted.memberName).toBe("李**");
        expect(spotRedacted.title).not.toContain("13900001111");
        expect(spotRedacted.note).not.toContain("abc@mail.com");

        // Omnisearch searchHomeItems 访客过滤隐藏模块与脱敏成员
        const ctrl = new LaunchpadController({
            runtime: { guestModeActive: true, memos: [{ id: "m1", title: "电话 13800138000", dueDate: "2026-12-05" }] },
            scan: {
                reminders: [
                    { id: "r1", moduleId: "certs", ruleKey: "exp", rowId: "x1", title: "护照4403", dueDate: "2026-12-10", daysLeft: 8, level: "lead" },
                    { id: "r2", moduleId: "medicine", ruleKey: "exp", rowId: "x2", title: "维生素", dueDate: "2026-12-10", daysLeft: 8, level: "lead" },
                ],
            },
            settings: { members: [{ id: "mem1", name: "王小明", role: "child", birthday: "2020-01-01" }] },
        });
        const omniHits = ctrl.searchHomeItems("护照");
        expect(omniHits).toEqual([]);
        // 访客态不泄漏真实全名、生日与角色，且不可用全名探针反向撞库
        expect(ctrl.searchHomeItems("王小明")).toEqual([]);
        const omniMember = ctrl.searchHomeItems("王");
        expect(omniMember[0].title).toBe("王**");
        expect(omniMember[0].snippet).not.toContain("2020-01-01");
        expect(omniMember[0].snippet).not.toContain("child");
        const omniMemo = ctrl.searchHomeItems("电话");
        expect(omniMemo[0].title).not.toContain("13800138000");
        expect(omniMemo[0].snippet).not.toContain("13800138000");

        // CSV 导出在访客态拦截非白名单模块
        const showMsg = vi.fn();
        vi.stubGlobal("document", { createElement: () => ({ click: vi.fn(), href: "", download: "" }) });
        await exportLedgerCsv({
            sourceRef: { avId: "av-certs", columns: { name: "c-name" } },
            moduleId: "certs",
            searchText: "",
            sortAsc: true,
            guestModeActive: true,
            t: (k) => k,
            showMessageFn: showMsg,
            renderLedgerAllFn: vi.fn(),
            cellTextFn: () => "",
            rowMatchesSearchFn: () => true,
            sortRowsFn: (r) => r,
        });
        expect(showMsg).toHaveBeenCalledWith("guest.writeBlocked", 3500, "info");
    });

    it("8. 3步迁移向导 UI 与文案严禁出现开发黑话", () => {
        const wizardSrc = fs.readFileSync(path.join(ROOT, "src/panels/entity-migration-wizard.svelte"), "utf8");
        const zhMap = JSON.parse(fs.readFileSync(path.join(ROOT, "public/i18n/zh-CN.json"), "utf8"));
        const entityKeys = Object.entries(zhMap).filter(([k]) => k.startsWith("entityMig.") || k.startsWith("entityDoc."));
        const bannedJargon = /\b(isDetached|itemID|avId|rowlogs\.json|batchReplaceAttributeViewBlocks|removeAttributeViewBlocks|data-av-id)\b/;
        for (const [k, v] of entityKeys) {
            expect(v, `i18n key ${k} contains dev jargon`).not.toMatch(bannedJargon);
        }
        expect(wizardSrc).toContain("entityMig.step1Short");
        expect(wizardSrc).toContain("entityMig.step2Short");
        expect(wizardSrc).toContain("entityMig.step3Short");
    });

    it("9. [HOLD-1] 回滚按条目合并 rowlogs：迁移后同行及其他行新增流水零丢失", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-med",
            avBlockId: "blk-av-med",
            docId: "doc-ledger-med",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 家庭药箱",
            columns: [{ id: "m-name", name: "名称", type: "block" }],
        });
        harness.avs.get("av-med")!.rows.set("row-m1", {
            itemID: "row-m1",
            isDetached: true,
            cells: { "m-name": { type: "block", isDetached: true, itemID: "row-m1", block: { id: "row-m1", content: "阿司匹林" } } },
        });
        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["medicine"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    medicine: { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name" } },
                },
            },
        });
        await saveRowLogs(plugin as any, {
            [logKey("av-med", "row-m1")]: { checks: [{ date: "2026-11-01", result: "迁移前记录", at: "t1" }] } as any,
        });

        await executeEntityMigration(plugin, { retireRowLogs: true });

        // 迁移后：给同实体 row-m1 新增一条日志，同时给另一未迁移/其它台账 row-other 新增一条日志
        await updateRowLogs(plugin as any, (cur) => {
            let next = appendEntry(cur, "av-med", "row-m1", "checks", { date: "2026-12-02", result: "迁移后新记录", at: "t2" });
            next = appendEntry(next, "av-other", "row-other", "prices", { date: "2026-12-02", price: 55, channel: "药店", at: "t3" });
            return next;
        });

        await rollbackEntityMigration(plugin);
        const after = await loadRowLogs(plugin as any);
        const m1Checks = ((after[logKey("av-med", "row-m1")] as any)?.checks ?? []).map((x: any) => x.result);
        expect(m1Checks).toContain("迁移前记录");
        expect(m1Checks).toContain("迁移后新记录");
        expect((after[logKey("av-other", "row-other")] as any)?.prices?.[0]?.price).toBe(55);
    });

    it("10. [HOLD-2] retireLegacyRowLogs 零键边界 Fail-Closed：缺失或空 onlyKeys 绝不按 avId 清库", async () => {
        const harness = createFakeWorkspaceHarness();
        const plugin = harness.createPlugin();
        await saveRowLogs(plugin as any, {
            [logKey("av-certs", "row-1")]: { checks: [{ date: "2026-11-01", result: "必须保留", at: "t1" }] } as any,
            [logKey("av-shop", "row-s1")]: { prices: [{ date: "2026-11-02", price: 18, channel: "网购", at: "t2" }] },
        });

        const resNoKeys = await retireLegacyRowLogs(plugin as any, {
            retiredModules: ["certs"],
            retiredAvIds: ["av-certs"],
        });
        expect(resNoKeys.skippedZeroKeys).toBe(true);
        expect(harness.store[ROWLOGS_NAME][logKey("av-certs", "row-1")]).toBeDefined();

        const resEmptySet = await retireLegacyRowLogs(plugin as any, {
            retiredModules: ["certs"],
            retiredAvIds: ["av-certs"],
            onlyKeys: new Set(),
        });
        expect(resEmptySet.skippedZeroKeys).toBe(true);
        expect(harness.store[ROWLOGS_NAME][logKey("av-certs", "row-1")]).toBeDefined();
    });

    it("11. [HOLD-3] 冲突查询分页突破 500 上限 + 中途失败增量检查点持久化保障安全回滚", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [{ id: "c-name", name: "名称", type: "block" }],
        });
        // 写入 520 篇目录子文档，其中第 515 篇命中冲突标题「第515号档案」
        for (let i = 1; i <= 520; i++) {
            const title = i === 515 ? "第515号档案" : `常规档案-${String(i).padStart(4, "0")}`;
            harness.addDoc({
                id: `20261202100${String(i).padStart(3, "0")}-d${String(i).padStart(4, "0")}`,
                box: "nb-home",
                hpath: `/02-小驴管家/01-家庭与健康/台账 · 证件管理/${title}`,
                markdown: `# ${title}`,
                attrs: {},
            });
        }
        harness.avs.get("av-certs")!.rows.set("row-515", {
            itemID: "row-515",
            isDetached: true,
            cells: { "c-name": { type: "block", isDetached: true, itemID: "row-515", block: { id: "row-515", content: "第515号档案" } } },
        });
        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["certs", "medicine"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    certs: { avId: "av-certs", avBlockId: "blk-av-certs", docId: "doc-ledger-certs", notebook: "nb-home", columns: { name: "c-name" } },
                },
            },
        });

        const dry = await previewEntityMigrationDryRun(plugin);
        expect(dry.conflictCount).toBe(1);
        expect(dry.modules[0].pendingItems[0].conflictType).toBe("duplicate_title");

        // 增量检查点测试：第 1 条成功，第 2 条失败时，journal 已记录第 1 条新建 docId，可完整回滚清理
        harness.seedAv({
            avId: "av-med",
            avBlockId: "blk-av-med",
            docId: "doc-ledger-med",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 家庭药箱",
            columns: [{ id: "m-name", name: "名称", type: "block" }],
        });
        harness.avs.get("av-med")!.rows.set("row-m-fail", {
            itemID: "row-m-fail",
            isDetached: true,
            cells: { "m-name": { type: "block", isDetached: true, itemID: "row-m-fail", block: { id: "row-m-fail", content: "故障药" } } },
        });
        plugin.settings.dbRefs.medicine = { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name" } };

        const origTransport = harness.transport;
        let createCall = 0;
        setTransport(async (endpoint, body) => {
            if (endpoint === "/api/filetree/createDocWithMd") {
                createCall++;
                if (createCall === 2) return { code: -1, msg: "disk full mid-migration" };
            }
            return origTransport(endpoint, body);
        });

        const partialJournal = await executeEntityMigration(plugin, {
            resolutions: { "certs:row-515": "create_new" },
        });
        expect(partialJournal.migratedCount).toBe(1);
        expect(partialJournal.failedCount).toBe(1);
        const persisted = await loadEntityMigrationJournal(plugin);
        expect(persisted?.createdDocs).toHaveLength(1);

        setTransport(origTransport);
        const rb = await rollbackEntityMigration(plugin);
        expect(rb.deletedUnmodifiedDocs).toHaveLength(1);
        expect(harness.avs.get("av-certs")!.rows.get("row-515")!.isDetached).toBe(true);
    });

    it("12. [HOLD-4] 回收站删前快照 Fail-Closed + 恢复失败绝不删快照 + 文档清理失败显式告警", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-med",
            avBlockId: "blk-av-med",
            docId: "doc-ledger-med",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 家庭药箱",
            columns: [{ id: "m-name", name: "名称", type: "block" }],
        });
        harness.avs.get("av-med")!.rows.set("row-m1", {
            itemID: "row-m1",
            isDetached: true,
            cells: { "m-name": { type: "block", isDetached: true, itemID: "row-m1", block: { id: "row-m1", content: "护胃药" } } },
        });
        const bound = await createAndBindEntityDocForRow({
            moduleId: "medicine",
            dbRef: { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name" } },
            itemID: "row-m1",
            title: "护胃药",
        });
        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["medicine"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: { medicine: { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name" } } },
            },
        });
        await saveRowLogs(plugin as any, {
            [logKey("av-med", "row-m1")]: { checks: [{ date: "2026-12-01", result: "正常", at: "t1" }] } as any,
        });

        // 12a. 删前快照读取失败 -> Fail-Closed 中止，AV 与文档零删改
        const origTransport = harness.transport;
        setTransport(async (endpoint, body) => {
            if (endpoint === "/api/block/getBlockKramdown") {
                return { code: -1, msg: "io error" };
            }
            if (endpoint === "/api/attr/getBlockAttrs") return { code: -1, msg: "io error" };
            if (endpoint === "/api/filetree/getHPathByID") return { code: -1, msg: "io error" };
            if (endpoint === "/api/query/sql" && String(body.stmt).includes(`WHERE id='${bound.docId}'`)) {
                return { code: 0, data: [] };
            }
            return origTransport(endpoint, body);
        });
        const liveCells = harness.avs.get("av-med")!.rows.get("row-m1")!.cells;
        await expect(
            snapshotAndDeleteLedgerRows({
                plugin,
                moduleId: "medicine",
                ref: plugin.settings.dbRefs.medicine,
                entries: [{ row: { itemID: "row-m1", cells: liveCells }, title: "护胃药" }],
            }),
        ).rejects.toThrow(/TRASH-SNAPSHOT-FAILED/);
        expect(harness.avs.get("av-med")!.rows.has("row-m1")).toBe(true);
        expect(harness.docs.has(bound.docId)).toBe(true);

        // 12b. 删行成功但 removeDoc 失败 -> 显式告警记入 followupErrors
        setTransport(async (endpoint, body) => {
            if (endpoint === "/api/filetree/removeDoc") return { code: -1, msg: "locked file" };
            return origTransport(endpoint, body);
        });
        const delRes = await snapshotAndDeleteLedgerRows({
            plugin,
            moduleId: "medicine",
            ref: plugin.settings.dbRefs.medicine,
            entries: [{ row: { itemID: "row-m1", cells: liveCells }, title: "护胃药" }],
        });
        expect(delRes.followupErrors.some((e) => e.includes("实体文档清理失败"))).toBe(true);
        expect(plugin.runtime.trash).toHaveLength(1);

        // 12c. 恢复时 rowlogs 双栈写入失败 -> 抛错/失败返回且绝不删除回收站快照
        setTransport(async (endpoint, body) => {
            if (endpoint === "/api/attr/setBlockAttrs" && body?.attrs?.[ENTITY_DOC_ATTR_ROWLOGS]) {
                return { code: -1, msg: "rowlogs attr write failed" };
            }
            return origTransport(endpoint, body);
        });
        const failRestore = await restoreTrashItem(plugin as any, "row-m1");
        expect(failRestore.success).toBe(false);
        expect(plugin.runtime.trash).toHaveLength(1);
    });

    it("13. [HOLD-5] 抽屉 PNG 卡片生成与下载在访客态强制脱敏", async () => {
        const pngSpy = vi.fn(async () => new Blob(["png"]));
        const downloadSpy = vi.fn();
        __registerHomeChunkForTests("io-tools", {
            renderRecordCardPng: pngSpy,
            copyPngToClipboard: vi.fn(async () => false),
            downloadPng: downloadSpy,
        });
        const btnMap = new Map<string, any>();
        const mkBtn = (id: string) => {
            const b: any = { id, disabled: false, onclick: null };
            btnMap.set(`#${id}`, b);
            return b;
        };
        mkBtn("lv-detail-card-copy");
        mkBtn("lv-detail-card-png");
        const dlg: any = {
            element: {
                querySelector: (sel: string) => (sel === ".lv-detail-more" ? { open: false } : (btnMap.get(sel) ?? null)),
            },
        };
        vi.stubGlobal("document", { createElement: () => ({}) });

        bindDrawerMoreActions({
            dlg,
            row: { itemID: "r1", cells: {} },
            cardTitle: "身份证 13812345678",
            cardDeepLink: "siyuan://blocks/r1",
            cardRows: [
                { key: "amount", label: "金额", value: "9999" },
                { key: "x_cert_id_number", label: "身份证号", value: "110101199001011234" },
                { key: "member", label: "成员", value: "张三丰" },
            ],
            active: "certs",
            ref: { avId: "av-c", docId: "doc-c", columns: {} },
            plugin: { runtime: { guestModeActive: true } },
            t: (k) => k,
            showMessageFn: vi.fn(),
            cellTextFn: () => "",
        });

        await btnMap.get("#lv-detail-card-png").onclick();
        expect(pngSpy).toHaveBeenCalledTimes(1);
        const callArgs = pngSpy.mock.calls[0][0];
        expect(callArgs.title).not.toContain("13812345678");
        expect(callArgs.rows[0].value).toBe("***");
        expect(callArgs.rows[1].value).toBe("110101********1234");
        expect(callArgs.rows[2].value).toBe("张**");
    });

    it("14. [HOLD-6] 复用已有文档受控区写入失败严格 Fail-Closed 中止绑定", async () => {
        const harness = createFakeWorkspaceHarness();
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [{ id: "c-name", name: "名称", type: "block" }],
        });
        harness.addDoc({
            id: "doc-reuse-1",
            box: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理/护照",
            markdown: "# 护照\n\n用户正文",
            attrs: {},
        });
        harness.avs.get("av-certs")!.rows.set("row-c1", {
            itemID: "row-c1",
            isDetached: true,
            cells: { "c-name": { type: "block", isDetached: true, itemID: "row-c1", block: { id: "row-c1", content: "护照" } } },
        });
        const origTransport = harness.transport;
        setTransport(async (endpoint, body) => {
            if (endpoint === "/api/block/appendBlock") {
                return { code: -1, msg: "append controlled zone failed" };
            }
            return origTransport(endpoint, body);
        });

        await expect(
            createAndBindEntityDocForRow({
                moduleId: "certs",
                dbRef: { avId: "av-certs", avBlockId: "blk-av-certs", docId: "doc-ledger-certs", notebook: "nb-home", columns: { name: "c-name" } },
                itemID: "row-c1",
                title: "护照",
                existingDocIdToReuse: "doc-reuse-1",
            }),
        ).rejects.toThrow();

        // 绝不能调用 batchReplaceAttributeViewBlocks 绑定未初始化完成的文档
        expect(harness.apiLog.some((x) => x.endpoint === "/api/av/batchReplaceAttributeViewBlocks")).toBe(false);
        expect(harness.avs.get("av-certs")!.rows.get("row-c1")!.isDetached).toBe(true);
    });

    it("15. [FINAL-1] retireLegacyRowLogs 回读载荷被篡改但保留原 sha256 字段 → Fail-Closed 中止退役，原 rowlogs 零剥离", async () => {
        const harness = createFakeWorkspaceHarness();
        const plugin = harness.createPlugin();
        await saveRowLogs(plugin as any, {
            [logKey("av-certs", "row-1")]: { checks: [{ date: "2026-11-01", result: "原始记录", at: "t1" }] } as any,
        });

        const origLoad = plugin.loadData;
        plugin.loadData = vi.fn(async (name: string) => {
            const val = await origLoad(name);
            if (name === ROWLOGS_RETIRED_BACKUP_NAME && val) {
                // 保留原 sha256 字段，但篡改 rowlogs 载荷
                return { ...val, rowlogs: {} };
            }
            return val;
        });

        await expect(
            retireLegacyRowLogs(plugin as any, {
                retiredModules: ["certs"],
                retiredAvIds: ["av-certs"],
                onlyKeys: new Set([logKey("av-certs", "row-1")]),
            }),
        ).rejects.toThrow(/ROWLOG-RETIRE-BACKUP-FAILED/);

        expect(harness.store[ROWLOGS_NAME][logKey("av-certs", "row-1")]).toBeDefined();
    });

    it("16. [FINAL-2] rollbackEntityMigration 读取当前最新日志失败 → 严格 Fail-Closed 中止回滚", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-med",
            avBlockId: "blk-av-med",
            docId: "doc-ledger-med",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 家庭药箱",
            columns: [{ id: "m-name", name: "名称", type: "block" }],
        });
        harness.avs.get("av-med")!.rows.set("row-m1", {
            itemID: "row-m1",
            isDetached: true,
            cells: { "m-name": { type: "block", isDetached: true, itemID: "row-m1", block: { id: "row-m1", content: "维C" } } },
        });
        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["medicine"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    medicine: { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name" } },
                },
            },
        });
        await saveRowLogs(plugin as any, {
            [logKey("av-med", "row-m1")]: { checks: [{ date: "2026-11-01", result: "初始", at: "t1" }] } as any,
        });
        await executeEntityMigration(plugin, { retireRowLogs: true });

        // 注入读取最新 rowlogs 失败（SQL 查询或 rowlogs.json 损坏）
        const origLoad = plugin.loadData;
        plugin.loadData = vi.fn(async (name: string) => {
            if (name === ROWLOGS_NAME) throw new Error("disk read timeout");
            return origLoad(name);
        });

        await expect(rollbackEntityMigration(plugin)).rejects.toThrow(EntityMigrationRollbackError);
        // 确认未将空对象写入并保持迁移绑定原样
        expect(harness.avs.get("av-med")!.rows.get("row-m1")!.isDetached).toBe(false);
    });

    it("17. [FINAL-3] restoreTrashItem 任一非主列写入失败 → 严禁返回成功且完整保留回收站快照", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-med",
            avBlockId: "blk-av-med",
            docId: "doc-ledger-med",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 家庭药箱",
            columns: [
                { id: "m-name", name: "名称", type: "block" },
                { id: "m-qty", name: "库存", type: "number" },
            ],
        });
        harness.avs.get("av-med")!.rows.set("row-m1", {
            itemID: "row-m1",
            isDetached: true,
            cells: {
                "m-name": { type: "block", isDetached: true, itemID: "row-m1", block: { id: "row-m1", content: "创可贴" } },
                "m-qty": { type: "number", number: { content: 20, isNotEmpty: true } },
            },
        });
        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["medicine"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    medicine: { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name", stock_qty: "m-qty" } },
                },
            },
        });
        const liveCells = harness.avs.get("av-med")!.rows.get("row-m1")!.cells;
        await snapshotAndDeleteLedgerRows({
            plugin,
            moduleId: "medicine",
            ref: plugin.settings.dbRefs.medicine,
            entries: [{ row: { itemID: "row-m1", cells: liveCells }, title: "创可贴" }],
        });
        expect(plugin.runtime.trash).toHaveLength(1);

        // 注入非主列 m-qty 写失败
        const origTransport = harness.transport;
        setTransport(async (endpoint, body) => {
            if (endpoint === "/api/av/setAttributeViewBlockAttr" && body?.keyID === "m-qty") {
                return { code: -1, msg: "cell write rejected" };
            }
            return origTransport(endpoint, body);
        });

        const res = await restoreTrashItem(plugin as any, "row-m1");
        expect(res.success).toBe(false);
        expect(res.error).toContain("部分字段还原失败");
        // 关键：回收站快照必须完整保留供重试
        expect(plugin.runtime.trash).toHaveLength(1);
    });

    it("18. [FINAL-4] restoreTrashItem 持久化 pendingRestore 实现失败后重试幂等（零重复建行、零重复建档）", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-med",
            avBlockId: "blk-av-med",
            docId: "doc-ledger-med",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 家庭药箱",
            columns: [
                { id: "m-name", name: "名称", type: "block" },
                { id: "m-qty", name: "库存", type: "number" },
            ],
        });
        harness.avs.get("av-med")!.rows.set("row-m1", {
            itemID: "row-m1",
            isDetached: true,
            cells: {
                "m-name": { type: "block", isDetached: true, itemID: "row-m1", block: { id: "row-m1", content: "维生素D3" } },
                "m-qty": { type: "number", number: { content: 30, isNotEmpty: true } },
            },
        });
        const bound = await createAndBindEntityDocForRow({
            moduleId: "medicine",
            dbRef: { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name", stock_qty: "m-qty" } },
            itemID: "row-m1",
            title: "维生素D3",
        });
        harness.docs.get(bound.docId)!.markdown += "\n\n手写嘱咐：每日随餐 1 粒。";

        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["medicine"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    medicine: { avId: "av-med", avBlockId: "blk-av-med", docId: "doc-ledger-med", notebook: "nb-home", columns: { name: "m-name", stock_qty: "m-qty" } },
                },
            },
        });
        await saveRowLogs(plugin as any, {
            [logKey("av-med", "row-m1")]: { checks: [{ date: "2026-12-01", result: "现货30粒", at: "t1" }] } as any,
        });

        const liveCells = harness.avs.get("av-med")!.rows.get("row-m1")!.cells;
        await snapshotAndDeleteLedgerRows({
            plugin,
            moduleId: "medicine",
            ref: plugin.settings.dbRefs.medicine,
            entries: [{ row: { itemID: "row-m1", cells: liveCells }, title: "维生素D3" }],
        });
        expect(plugin.runtime.trash).toHaveLength(1);
        expect(harness.avs.get("av-med")!.rows.size).toBe(0);

        // 第 1 次恢复：注入非主列 m-qty 写失败
        const origTransport = harness.transport;
        let failQty = true;
        setTransport(async (endpoint, body) => {
            if (failQty && endpoint === "/api/av/setAttributeViewBlockAttr" && body?.keyID === "m-qty") {
                return { code: -1, msg: "transient cell write failure" };
            }
            return origTransport(endpoint, body);
        });

        const firstTry = await restoreTrashItem(plugin as any, "row-m1");
        expect(firstTry.success).toBe(false);
        expect(plugin.runtime.trash).toHaveLength(1);
        const pending = plugin.runtime.trash[0].pendingRestore;
        expect(pending).toBeDefined();
        expect(pending.itemID).toBe(firstTry.restoredRowId);
        expect(pending.docId).toBe(firstTry.restoredDocId);

        const docsCountAfterFirstTry = [...harness.docs.values()].filter((d) => d.hpath.includes("维生素D3")).length;
        expect(docsCountAfterFirstTry).toBe(1);
        expect(harness.avs.get("av-med")!.rows.size).toBe(1);

        // 放行后第 2 次重试恢复：严格复用已有行与实体 .sy 文档，零重复建行/建档
        failQty = false;
        const secondTry = await restoreTrashItem(plugin as any, "row-m1");
        expect(secondTry.success).toBe(true);
        expect(secondTry.restoredRowId).toBe(firstTry.restoredRowId);
        expect(secondTry.restoredDocId).toBe(firstTry.restoredDocId);
        expect(harness.avs.get("av-med")!.rows.size).toBe(1);
        expect([...harness.docs.values()].filter((d) => d.hpath.includes("维生素D3"))).toHaveLength(1);

        const finalRow = harness.avs.get("av-med")!.rows.get(secondTry.restoredRowId!)!;
        expect(finalRow.isDetached).toBe(false);
        expect(finalRow.boundDocId).toBe(secondTry.restoredDocId);
        expect(finalRow.cells["m-qty"]).toEqual({ type: "number", number: { content: 30, isNotEmpty: true } });
        expect(harness.docs.get(secondTry.restoredDocId!)!.markdown).toContain("手写嘱咐：每日随餐 1 粒");
        const finalLogs = await loadRowLogs(plugin as any);
        expect((finalLogs[logKey("av-med", secondTry.restoredRowId!)] as any)?.checks?.[0]?.result).toBe("现货30粒");
        expect(plugin.runtime.trash).toHaveLength(0);
    });

    it("17. HM-A-09 新建文档后绑定失败：补偿删除新建文档，不留孤儿、不绑定", async () => {
        const harness = createFakeWorkspaceHarness();
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [{ id: "c-name", name: "名称", type: "block" }],
        });
        const av = harness.avs.get("av-certs")!;
        av.rows.set("row-c1", {
            itemID: "row-c1",
            isDetached: true,
            cells: { "c-name": { type: "block", isDetached: true, itemID: "row-c1", block: { id: "row-c1", content: "中国护照" } } },
        });
        const orig = harness.transport;
        setTransport(async (endpoint, body) => {
            if (endpoint === "/api/av/batchReplaceAttributeViewBlocks") {
                return { code: -1, msg: "simulated bind failure" };
            }
            return orig(endpoint, body);
        });

        await expect(createAndBindEntityDocForRow({
            moduleId: "certs",
            dbRef: { avId: "av-certs", avBlockId: "blk-av-certs", docId: "doc-ledger-certs", notebook: "nb-home", columns: { name: "c-name" } },
            itemID: "row-c1",
            title: "中国护照",
            row: { itemID: "row-c1", cells: av.rows.get("row-c1")!.cells },
        })).rejects.toThrow();

        // 新建文档已被补偿删除，不再残留孤儿；AV 行仍为游离态未绑定
        expect([...harness.docs.values()].filter((d) => d.attrs?.[ENTITY_DOC_ATTR_ENTITY_ID] === "row-c1")).toHaveLength(0);
        expect([...harness.docs.values()].filter((d) => d.hpath.includes("中国护照"))).toHaveLength(0);
        expect(av.rows.get("row-c1")!.isDetached).toBe(true);
        expect(harness.apiLog.some((x) => x.endpoint === "/api/filetree/removeDoc")).toBe(true);
    });

    it("18. HM-A-09 复用已有文档受控区原地合并写回：多次绑定不重复追加摘要/流水/SQL 嵌入块", async () => {
        const harness = createFakeWorkspaceHarness();
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [{ id: "c-name", name: "名称", type: "block" }],
        });
        harness.addDoc({
            id: "doc-reuse-2",
            box: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理/港澳通行证",
            markdown: "# 港澳通行证\n\n用户手写笔记甲\n",
            attrs: {},
        });
        const av = harness.avs.get("av-certs")!;
        av.rows.set("row-c2", {
            itemID: "row-c2",
            isDetached: true,
            cells: { "c-name": { type: "block", isDetached: true, itemID: "row-c2", block: { id: "row-c2", content: "港澳通行证" } } },
        });
        setTransport(harness.transport);
        const row = { itemID: "row-c2", cells: av.rows.get("row-c2")!.cells };
        const dbRef = { avId: "av-certs", avBlockId: "blk-av-certs", docId: "doc-ledger-certs", notebook: "nb-home", columns: { name: "c-name" } };
        const count = (source: string, needle: string) => source.split(needle).length - 1;

        await createAndBindEntityDocForRow({
            moduleId: "certs", dbRef, itemID: "row-c2", title: "港澳通行证", row,
            rowLog: { checks: [{ date: "2026-12-01", result: "首次", at: "2026-12-01T10:00:00Z" }] } as any,
            existingDocIdToReuse: "doc-reuse-2",
        });
        for (const resultText of ["第二次", "第三次"]) {
            await createAndBindEntityDocForRow({
                moduleId: "certs", dbRef, itemID: "row-c2", title: "港澳通行证", row,
                rowLog: { checks: [{ date: "2026-12-01", result: resultText, at: "2026-12-01T10:00:00Z" }] } as any,
                existingDocIdToReuse: "doc-reuse-2",
            });
        }
        const finalMd = harness.docs.get("doc-reuse-2")!.markdown;
        expect(finalMd).toContain("用户手写笔记甲");
        expect(count(finalMd, "<!-- lv-home:summary:start -->")).toBe(1);
        expect(count(finalMd, "<!-- lv-home:rowlogs:start -->")).toBe(1);
        expect(count(finalMd, "<!-- lv-home:sql-embed:start -->")).toBe(1);
        expect(finalMd).toContain("第三次");
        expect(finalMd).not.toContain("第二次");
        // 仅首次缺受控区时 append 一次；后续复用都走 updateBlock 原地合并
        expect(harness.apiLog.filter((x) => x.endpoint === "/api/block/appendBlock")).toHaveLength(1);
        expect(harness.apiLog.filter((x) => x.endpoint === "/api/block/updateBlock").length).toBeGreaterThanOrEqual(2);
    });

    it("19. HM-A-05 台账读取不完整/异常 → dry-run 与 execute 均 Fail-Closed 中止且零写入", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [{ id: "c-name", name: "名称", type: "block" }],
        });
        const av = harness.avs.get("av-certs")!;
        av.rows.set("row-a", {
            itemID: "row-a",
            isDetached: true,
            cells: { "c-name": { type: "block", isDetached: true, itemID: "row-a", block: { id: "row-a", content: "身份证" } } },
        });
        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["certs"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    certs: { avId: "av-certs", avBlockId: "blk-av-certs", docId: "doc-ledger-certs", notebook: "nb-home", columns: { name: "c-name" } },
                },
            },
        });
        const orig = harness.transport;
        // 分页截断：首页只有 1 行但 rowCount=5，第二页空 → ledger.complete=false
        setTransport(async (endpoint, body) => {
            const res: any = await (orig as any)(endpoint, body);
            if (endpoint === "/api/av/renderAttributeView" && res?.data?.view) {
                if (body.page && body.page > 1) res.data.view.rows = [];
                else res.data.view.rowCount = 5;
            }
            return res;
        });
        await expect(previewEntityMigrationDryRun(plugin)).rejects.toThrow(EntityMigrationLedgerIncompleteError);
        await expect(executeEntityMigration(plugin, { retireRowLogs: false })).rejects.toThrow(/ENTITY-MIGRATION-LEDGER-INCOMPLETE/);
        expect(plugin.saveData).not.toHaveBeenCalled();
        expect(av.rows.get("row-a")!.isDetached).toBe(true);

        // 读取异常（内核错误）同样不得继续
        setTransport(async (endpoint, body) => {
            if (endpoint === "/api/av/renderAttributeView") return { code: -1, msg: "kernel busy" };
            return (orig as any)(endpoint, body);
        });
        await expect(previewEntityMigrationDryRun(plugin)).rejects.toThrow(EntityMigrationLedgerIncompleteError);
        await expect(executeEntityMigration(plugin, { retireRowLogs: false })).rejects.toThrow(EntityMigrationLedgerIncompleteError);
        expect(plugin.saveData).not.toHaveBeenCalled();
        expect(av.rows.get("row-a")!.isDetached).toBe(true);
    });

    it("20. HM-A-05 IN_PROGRESS 续跑保留并合并原始完整备份（行与 rowlogs 不被剩余快照覆盖）且可完整回滚", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [
                { id: "c-name", name: "名称", type: "block" },
                { id: "c-note", name: "备注", type: "text" },
            ],
        });
        const av = harness.avs.get("av-certs")!;
        av.rows.set("row-a", {
            itemID: "row-a",
            isDetached: true,
            cells: {
                "c-name": { type: "block", isDetached: true, itemID: "row-a", block: { id: "row-a", content: "甲证件" } },
                "c-note": { type: "text", text: { content: "原始备注A" } },
            },
        });
        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["certs"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    certs: { avId: "av-certs", avBlockId: "blk-av-certs", docId: "doc-ledger-certs", notebook: "nb-home", columns: { name: "c-name", note: "c-note" } },
                },
            },
        });
        await saveRowLogs(plugin as any, {
            [logKey("av-certs", "row-a")]: { checks: [{ date: "2026-12-01", result: "原始A", at: "t-a" }] } as any,
        });
        const first = await executeEntityMigration(plugin, { retireRowLogs: false });
        expect(first.migratedCount).toBe(1);
        const backupBefore = JSON.parse(JSON.stringify(harness.store[ENTITY_MIGRATION_BACKUP_NAME]));
        expect(backupBefore.payload.rows).toHaveLength(1);
        expect(backupBefore.payload.rows[0].itemID).toBe("row-a");
        expect(backupBefore.payload.rows[0].row.cells["c-note"].text).toEqual({ content: "原始备注A" });

        // 模拟中途崩溃：journal 停留 IN_PROGRESS（已建 doc 在检查点 createdDocs 中），新增待迁移行 row-b 尚未处理
        harness.store[ENTITY_MIGRATION_JOURNAL_NAME].status = "IN_PROGRESS";
        av.rows.set("row-b", {
            itemID: "row-b",
            isDetached: true,
            cells: {
                "c-name": { type: "block", isDetached: true, itemID: "row-b", block: { id: "row-b", content: "乙证件" } },
                "c-note": { type: "text", text: { content: "原始备注B" } },
            },
        });
        const logs = await loadRowLogs(plugin as any);
        logs[logKey("av-certs", "row-b")] = { checks: [{ date: "2026-12-02", result: "原始B", at: "t-b" }] } as any;
        await saveRowLogs(plugin as any, logs);

        const resumed = await executeEntityMigration(plugin, { retireRowLogs: false });
        expect(resumed.status).toBe("COMMITTED");
        expect(resumed.migratedCount).toBe(1);
        expect(resumed.migrationId).toBe(backupBefore.migrationId);
        const backupAfter = harness.store[ENTITY_MIGRATION_BACKUP_NAME];
        // 原始备份 SHA 未沿用旧值（已合并追加），但首行原始数据与迁移前 rowlogs 完整保留
        expect(backupAfter.migrationId).toBe(backupBefore.migrationId);
        expect(backupAfter.sha256).not.toBe(backupBefore.sha256);
        expect(backupAfter.payload.rows.map((r: any) => r.itemID)).toEqual(["row-a", "row-b"]);
        expect(backupAfter.payload.rows[0].row.cells["c-note"].text).toEqual({ content: "原始备注A" });
        expect(backupAfter.payload.rows[0].title).toBe("甲证件");
        expect(backupAfter.payload.rowlogsSnapshot[logKey("av-certs", "row-a")].checks[0].result).toBe("原始A");
        expect(backupAfter.payload.rowlogsSnapshot[logKey("av-certs", "row-b")].checks[0].result).toBe("原始B");
        expect(resumed.backupSha256).toBe(backupAfter.sha256);
        expect(resumed.createdDocs.map((d) => d.itemID).sort()).toEqual(["row-a", "row-b"]);

        // 回滚必须覆盖两批行与两批日志
        const rb = await rollbackEntityMigration(plugin);
        expect(rb.restoredRowsCount).toBe(2);
        expect(av.rows.get("row-a")!.isDetached).toBe(true);
        expect(av.rows.get("row-b")!.isDetached).toBe(true);
        expect(av.rows.get("row-a")!.cells["c-note"].text).toEqual({ content: "原始备注A" });
        expect(av.rows.get("row-b")!.cells["c-note"].text).toEqual({ content: "原始备注B" });
        const restoredLogs = await loadRowLogs(plugin as any);
        expect(restoredLogs[logKey("av-certs", "row-a")].checks[0].result).toBe("原始A");
        expect(restoredLogs[logKey("av-certs", "row-b")].checks[0].result).toBe("原始B");
    });

    it("21. HM-A-05 续跑时原始备份缺失/被篡改 → Fail-Closed 拒绝覆盖并保持 0 写入", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [{ id: "c-name", name: "名称", type: "block" }],
        });
        const av = harness.avs.get("av-certs")!;
        av.rows.set("row-a", {
            itemID: "row-a",
            isDetached: true,
            cells: { "c-name": { type: "block", isDetached: true, itemID: "row-a", block: { id: "row-a", content: "甲证件" } } },
        });
        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["certs"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    certs: { avId: "av-certs", avBlockId: "blk-av-certs", docId: "doc-ledger-certs", notebook: "nb-home", columns: { name: "c-name" } },
                },
            },
        });
        await executeEntityMigration(plugin, { retireRowLogs: false });
        harness.store[ENTITY_MIGRATION_JOURNAL_NAME].status = "IN_PROGRESS";
        av.rows.set("row-b", {
            itemID: "row-b",
            isDetached: true,
            cells: { "c-name": { type: "block", isDetached: true, itemID: "row-b", block: { id: "row-b", content: "乙证件" } } },
        });
        const docsBefore = harness.docs.size;
        const backupRaw = JSON.parse(JSON.stringify(harness.store[ENTITY_MIGRATION_BACKUP_NAME]));

        // 备份被篡改
        harness.store[ENTITY_MIGRATION_BACKUP_NAME].payload.rows[0].title = "篡改";
        await expect(executeEntityMigration(plugin, { retireRowLogs: false })).rejects.toThrow(EntityMigrationBackupError);
        expect(av.rows.get("row-b")!.isDetached).toBe(true);
        expect(harness.docs.size).toBe(docsBefore);

        // 备份缺失
        harness.store[ENTITY_MIGRATION_BACKUP_NAME] = backupRaw;
        delete harness.store[ENTITY_MIGRATION_BACKUP_NAME];
        await expect(executeEntityMigration(plugin, { retireRowLogs: false })).rejects.toThrow(EntityMigrationBackupError);
        expect(av.rows.get("row-b")!.isDetached).toBe(true);
        expect(harness.docs.size).toBe(docsBefore);
    });

    it("22. HM-A-05 回滚读取当前台账异常/不完整 → Fail-Closed 中止，不假定全部 itemID 有效", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [{ id: "c-name", name: "名称", type: "block" }],
        });
        const av = harness.avs.get("av-certs")!;
        av.rows.set("row-a", {
            itemID: "row-a",
            isDetached: true,
            cells: { "c-name": { type: "block", isDetached: true, itemID: "row-a", block: { id: "row-a", content: "甲证件" } } },
        });
        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["certs"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    certs: { avId: "av-certs", avBlockId: "blk-av-certs", docId: "doc-ledger-certs", notebook: "nb-home", columns: { name: "c-name" } },
                },
            },
        });
        await saveRowLogs(plugin as any, {
            [logKey("av-certs", "row-a")]: { checks: [{ date: "2026-12-01", result: "原始A", at: "t-a" }] } as any,
        });
        await executeEntityMigration(plugin, { retireRowLogs: false });
        const detachReqsBefore = harness.apiLog.filter(
            (x) => x.endpoint === "/api/av/batchReplaceAttributeViewBlocks" && x.body?.isDetached === true,
        ).length;

        const orig = harness.transport;
        setTransport(async (endpoint, body) => {
            if (endpoint === "/api/av/renderAttributeView") return { code: -1, msg: "kernel busy" };
            return (orig as any)(endpoint, body);
        });
        await expect(rollbackEntityMigration(plugin)).rejects.toThrow(EntityMigrationRollbackError);
        expect(av.rows.get("row-a")!.isDetached).toBe(false);

        setTransport(async (endpoint, body) => {
            const res: any = await (orig as any)(endpoint, body);
            if (endpoint === "/api/av/renderAttributeView" && res?.data?.view) {
                if (body.page && body.page > 1) res.data.view.rows = [];
                else res.data.view.rowCount = 9;
            }
            return res;
        });
        await expect(rollbackEntityMigration(plugin)).rejects.toThrow(/读取不完整/);
        expect(av.rows.get("row-a")!.isDetached).toBe(false);
        expect(
            harness.apiLog.filter((x) => x.endpoint === "/api/av/batchReplaceAttributeViewBlocks" && x.body?.isDetached === true).length,
        ).toBe(detachReqsBefore);
        // 未覆盖/破坏备份，台账恢复后仍可正常回滚
        setTransport(harness.transport);
        const rb = await rollbackEntityMigration(plugin);
        expect(rb.restoredRowsCount).toBe(1);
        expect(av.rows.get("row-a")!.isDetached).toBe(true);
    });

    it("23. HM-A-05 execute/rollback 全程互斥：并发第二入口被拒且零写入，释放后可继续", async () => {
        const harness = createFakeWorkspaceHarness();
        setTransport(harness.transport);
        harness.seedAv({
            avId: "av-certs",
            avBlockId: "blk-av-certs",
            docId: "doc-ledger-certs",
            notebookId: "nb-home",
            hpath: "/02-小驴管家/01-家庭与健康/台账 · 证件管理",
            columns: [{ id: "c-name", name: "名称", type: "block" }],
        });
        const av = harness.avs.get("av-certs")!;
        av.rows.set("row-a", {
            itemID: "row-a",
            isDetached: true,
            cells: { "c-name": { type: "block", isDetached: true, itemID: "row-a", block: { id: "row-a", content: "甲证件" } } },
        });
        const plugin = harness.createPlugin({
            settings: {
                enabledModules: ["certs"],
                rootPath: "/02-小驴管家",
                members: [],
                dbRefs: {
                    certs: { avId: "av-certs", avBlockId: "blk-av-certs", docId: "doc-ledger-certs", notebook: "nb-home", columns: { name: "c-name" } },
                },
            },
        });

        // Web Locks 被另一窗口占用
        const held = new Set<string>();
        const fakeLocks = {
            request: async (name: string, _options: any, cb: (lock: { name: string } | null) => Promise<unknown>) => {
                if (held.has(name)) return cb(null);
                held.add(name);
                try {
                    return await cb({ name });
                } finally {
                    held.delete(name);
                }
            },
        };
        vi.stubGlobal("navigator", { locks: fakeLocks });
        let release!: () => void;
        const gate = new Promise<void>((resolve) => { release = resolve; });
        const blocker = withEntityMigrationLock(async () => { await gate; });
        try {
            await expect(executeEntityMigration(plugin, { retireRowLogs: false })).rejects.toBeInstanceOf(EntityMigrationBusyError);
            await expect(rollbackEntityMigration(plugin)).rejects.toBeInstanceOf(EntityMigrationBusyError);
            expect(plugin.saveData).not.toHaveBeenCalled();
            expect(harness.store[ENTITY_MIGRATION_JOURNAL_NAME]).toBeUndefined();
            expect(harness.store[ENTITY_MIGRATION_BACKUP_NAME]).toBeUndefined();
            expect(av.rows.get("row-a")!.isDetached).toBe(true);
        } finally {
            release();
            await blocker.catch(() => undefined);
            vi.unstubAllGlobals();
        }

        // 无 Web Locks 回退进程内互斥
        vi.stubGlobal("navigator", {});
        let release2!: () => void;
        const gate2 = new Promise<void>((resolve) => { release2 = resolve; });
        const blocker2 = withEntityMigrationLock(async () => { await gate2; });
        try {
            await expect(executeEntityMigration(plugin, { retireRowLogs: false })).rejects.toBeInstanceOf(EntityMigrationBusyError);
            expect(plugin.saveData).not.toHaveBeenCalled();
        } finally {
            release2();
            await blocker2.catch(() => undefined);
            vi.unstubAllGlobals();
        }

        // 锁释放后正常执行并完成
        const journal = await executeEntityMigration(plugin, { retireRowLogs: false });
        expect(journal.status).toBe("COMMITTED");
        expect(journal.migratedCount).toBe(1);
    });
});
