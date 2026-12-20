/**
 * topic#150 HM-A-04（P0）：日记分片 patch 对账/冲突回放写前保护回归。
 * - 目标块正文已被用户手工润色 → 不覆盖原块，入 conflictQueue（带实际正文与本次托管新文本），结果记录 skipped/conflict；
 * - 目标块正文仍等于上次托管文本 → 照常原地更新并回读校验；重复对账幂等（光标命中后不再写入）；
 * - 冲突副本回放路径同样保护用户编辑。
 */
import { describe, it, expect } from "vitest";
import {
    createReconcileEngineState,
    reconcileDeviceShard,
    scanAndReplayShardConflictCopies,
    sha256Hex,
    type SiyuanDiaryTransport,
} from "@/core/diary-envelope";

const PREFIX = "/data/storage/petal/siyuan-home";

function domOf(id: string, text: string): string {
    return `<div data-node-id="${id}" data-type="NodeListItem"><div contenteditable="true">${text}</div></div>`;
}

function makeTransport() {
    const blocks = new Map<string, { id: string; rootId: string; dom: string; text: string; attrs: Record<string, string> }>();
    const files = new Map<string, string>();
    const removedFiles: string[] = [];
    let updateBlockCalls = 0;
    let deleteBlockCalls = 0;

    const transport: SiyuanDiaryTransport = {
        appendBlock: async () => [],
        updateBlock: async (id, data) => {
            updateBlockCalls++;
            const cur = blocks.get(id);
            if (!cur) return;
            const attrs: Record<string, string> = {};
            for (const m of String(data).matchAll(/(custom-[a-z0-9-]+)="([^"]*)"/g)) attrs[m[1]] = m[2];
            const txtMatch = String(data).match(/<div[^>]*contenteditable="true"[^>]*>([\s\S]*?)<\/div>/i);
            blocks.set(id, { ...cur, dom: String(data), text: txtMatch?.[1] || "", attrs: { ...cur.attrs, ...attrs } });
        },
        deleteBlock: async (id) => { deleteBlockCalls++; blocks.delete(id); },
        getBlockDOM: async (id) => {
            const b = blocks.get(id);
            return b ? { id: b.id, dom: b.dom } : null;
        },
        getBlockAttrs: async (id) => blocks.get(id)?.attrs ?? {},
        setBlockAttrs: async (id, attrs) => {
            const b = blocks.get(id);
            if (!b) return;
            for (const [k, v] of Object.entries(attrs)) {
                if (v === null) delete b.attrs[k];
                else b.attrs[k] = v;
            }
        },
        sql: async (stmt) => {
            const m = stmt.match(/a\.value='([^']+)'/);
            if (!m) return [];
            const val = m[1];
            const out: Array<Record<string, unknown>> = [];
            for (const b of blocks.values()) {
                if (b.attrs["custom-lv-event-id"] === val) {
                    const ial = Object.entries(b.attrs).map(([k, v]) => `${k}="${v}"`).join(" ");
                    out.push({ id: b.id, content: b.text, root_id: b.rootId, ial });
                }
            }
            return out;
        },
        getFileText: async (filePath) => {
            if (!files.has(filePath)) throw new Error("404 not found");
            return files.get(filePath)!;
        },
        putFile: async (filePath, contentString) => { files.set(filePath, contentString); },
        readDir: async (dirPath) => {
            const prefix = `${dirPath.replace(/\/+$/, "")}/`;
            const entries: Array<{ name: string; isDir?: boolean }> = [];
            for (const key of files.keys()) {
                if (key.startsWith(prefix)) {
                    const rest = key.slice(prefix.length);
                    if (!rest.includes("/")) entries.push({ name: rest, isDir: false });
                }
            }
            return entries;
        },
        removeFile: async (filePath) => { removedFiles.push(filePath); files.delete(filePath); },
    };

    return {
        transport, files, blocks, removedFiles,
        getUpdateBlockCalls: () => updateBlockCalls,
        getDeleteBlockCalls: () => deleteBlockCalls,
    };
}

function seedBlock(m: ReturnType<typeof makeTransport>, id: string, text: string, eventId: string, revision = 1) {
    m.blocks.set(id, {
        id, rootId: "doc-1", dom: domOf(id, text), text,
        attrs: { "custom-lv-event-id": eventId, "custom-lv-revision": String(revision) },
    });
}

function patchRecord(eventId: string, blockId: string, managedText: string, revision = 2) {
    return {
        eventId, revision, seq: 1, op: "patch", bizDate: "2026-12-01",
        recordedAt: "2026-12-01T09:00:00Z", updatedAt: "2026-12-01T09:00:00Z",
        module: "vehicles", action: "fuel", target: "car-1", blockId,
        managedText, managedTextHash: sha256Hex(managedText),
    };
}

describe("topic#150 HM-A-04 日记对账写前比对托管哈希，保留用户手工编辑", () => {
    it("reconcileDeviceShard：用户改过的块不被覆盖，原块保留、新文本入 conflictQueue，重复对账幂等", async () => {
        const m = makeTransport();
        const userText = "用户手工润色后的正文";
        seedBlock(m, "blk-1", userText, "evt-1");
        m.files.set(`${PREFIX}/events/dev-a-2026-12.json`, JSON.stringify([
            patchRecord("evt-1", "blk-1", "服务端新正文"),
        ]));
        const state = createReconcileEngineState({ autoBackfillOnMissing: false });
        state.appliedRevisions.set("evt-1", {
            revision: 1, updatedAt: "2026-12-01T08:00:00Z", deviceId: "dev-a",
            op: "upsert", blockId: "blk-1", managedTextHash: sha256Hex("原始托管正文"), projectedBefore: true,
        });

        const res = await reconcileDeviceShard(state, m.transport, {
            storagePrefix: PREFIX, deviceId: "dev-a", shardMonth: "2026-12", ensureDiaryDoc: async () => "doc-1",
        });
        expect(res.processed).toBe(1);
        expect(res.skippedUserEdited).toBe(1);
        expect(res.conflicts).toBe(1);
        expect(m.getUpdateBlockCalls()).toBe(0);
        expect(m.blocks.get("blk-1")?.text).toBe(userText);
        expect(m.blocks.get("blk-1")?.attrs["custom-lv-revision"]).toBe("1");
        const conflict = state.conflictQueue.find((c) => c.kind === "patch_user_edited_block_protected");
        expect(conflict).toMatchObject({
            eventId: "evt-1",
            deviceId: "dev-a",
            shardMonth: "2026-12",
            blockId: "blk-1",
            actualContent: userText,
            actualHash: sha256Hex(userText),
            expectedHash: sha256Hex("原始托管正文"),
            incomingManagedText: "服务端新正文",
            incomingManagedTextHash: sha256Hex("服务端新正文"),
        });

        // 幂等：再次对账光标文件哈希命中，不重复写也不重复入队
        const again = await reconcileDeviceShard(state, m.transport, {
            storagePrefix: PREFIX, deviceId: "dev-a", shardMonth: "2026-12", ensureDiaryDoc: async () => "doc-1",
        });
        expect(again.skippedUnchanged).toBe(true);
        expect(again.skippedUserEdited).toBe(0);
        expect(state.conflictQueue).toHaveLength(1);
        expect(m.getUpdateBlockCalls()).toBe(0);
        expect(m.blocks.get("blk-1")?.text).toBe(userText);
    });

    it("reconcileDeviceShard：未改块照常原地更新并回读，重复对账幂等不再写", async () => {
        const m = makeTransport();
        seedBlock(m, "blk-2", "原始托管正文", "evt-2");
        m.files.set(`${PREFIX}/events/dev-b-2026-12.json`, JSON.stringify([
            patchRecord("evt-2", "blk-2", "新托管正文"),
        ]));
        const state = createReconcileEngineState({ autoBackfillOnMissing: false });
        state.appliedRevisions.set("evt-2", {
            revision: 1, updatedAt: "2026-12-01T08:00:00Z", deviceId: "dev-b",
            op: "upsert", blockId: "blk-2", managedTextHash: sha256Hex("原始托管正文"), projectedBefore: true,
        });

        const res = await reconcileDeviceShard(state, m.transport, {
            storagePrefix: PREFIX, deviceId: "dev-b", shardMonth: "2026-12", ensureDiaryDoc: async () => "doc-1",
        });
        expect(res.skippedUserEdited).toBe(0);
        expect(res.conflicts).toBe(0);
        expect(res.processed).toBe(1);
        expect(m.getUpdateBlockCalls()).toBe(1);
        expect(m.blocks.get("blk-2")?.text).toBe("新托管正文");
        expect(m.blocks.get("blk-2")?.attrs["custom-lv-revision"]).toBe("2");
        expect(state.conflictQueue).toEqual([]);
        expect(state.appliedRevisions.get("evt-2")).toMatchObject({
            revision: 2,
            managedTextHash: sha256Hex("新托管正文"),
            projectedBefore: true,
        });

        const again = await reconcileDeviceShard(state, m.transport, {
            storagePrefix: PREFIX, deviceId: "dev-b", shardMonth: "2026-12", ensureDiaryDoc: async () => "doc-1",
        });
        expect(again.skippedUnchanged).toBe(true);
        expect(m.getUpdateBlockCalls()).toBe(1);
        expect(m.blocks.get("blk-2")?.text).toBe("新托管正文");
    });

    it("scanAndReplayShardConflictCopies：冲突副本 patch 遇用户编辑同样保留原块并入 conflictQueue", async () => {
        const m = makeTransport();
        const userText = "用户改过的冲突块";
        seedBlock(m, "blk-c", userText, "evt-c");
        const conflictPath = `${PREFIX}/events/dev-other-2026-12 (冲突副本 2026-12-02).json`;
        m.files.set(conflictPath, JSON.stringify([
            patchRecord("evt-c", "blk-c", "冲突副本新文本"),
        ]));
        const state = createReconcileEngineState({ autoBackfillOnMissing: false });
        state.appliedRevisions.set("evt-c", {
            revision: 1, updatedAt: "2026-12-01T08:00:00Z", deviceId: "dev-other",
            op: "upsert", blockId: "blk-c", managedTextHash: sha256Hex("冲突前托管文本"), projectedBefore: true,
        });

        const summary = await scanAndReplayShardConflictCopies(state, m.transport, {
            storagePrefix: PREFIX, ownDeviceId: "dev-own", ensureDiaryDoc: async () => "doc-1",
        });
        expect(summary.skippedUserEdited).toBe(1);
        expect(summary.conflictsQueued).toBe(1);
        expect(summary.replayedEvents).toBe(0);
        expect(m.getUpdateBlockCalls()).toBe(0);
        expect(m.blocks.get("blk-c")?.text).toBe(userText);
        const conflict = state.conflictQueue.find((c) => c.kind === "patch_user_edited_block_protected");
        expect(conflict).toMatchObject({
            eventId: "evt-c",
            blockId: "blk-c",
            actualContent: userText,
            incomingManagedText: "冲突副本新文本",
            incomingManagedTextHash: sha256Hex("冲突副本新文本"),
        });
        // 冲突副本仍按既有语义备份后移出待处理队列
        expect(m.files.has(`${conflictPath}.replayed.bak`)).toBe(true);
        expect(m.removedFiles).toContain(conflictPath);
    });
});
