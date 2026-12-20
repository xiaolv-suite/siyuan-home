import { describe, it, expect, vi, afterEach } from "vitest";
import { initHomeBridgeCallerProof, clearHomeBridgeCallerProof } from "@/core/bridge-caller-proof";
import { syncFavorExchangeSafely } from "@/libs/contact-picker";

let proofPlugin: any;
function bindHomeCallerProof() {
    (globalThis as any).window = globalThis;
    proofPlugin = { name: "siyuan-home", loadData: async () => null, saveData: async () => undefined };
    (globalThis as any).siyuan = { ws: { app: { plugins: [proofPlugin] } } };
    initHomeBridgeCallerProof(proofPlugin);
}
function clearHomeCallerProof() {
    if (proofPlugin) {
        clearHomeBridgeCallerProof(proofPlugin);
        proofPlugin = undefined;
    }
    delete (globalThis as any).siyuan;
}

describe("contacts-interop (成员页面与小驴人脉生态互通与优雅降级)", () => {
    it("当装有小驴人脉时，保存成员自动双向触发 ensurePerson 关联", async () => {
        const mockEnsurePerson = vi.fn().mockResolvedValue({ docId: "doc-person-123", name: "妈妈", created: false });
        const mockBridge = { ensurePerson: mockEnsurePerson };

        let contactSnapshot: string | undefined;

        async function syncMemberToContacts(name: string, bridge: typeof mockBridge | undefined) {
            if (!bridge?.ensurePerson || !name.trim()) return;
            const person = await bridge.ensurePerson(name.trim());
            if (person?.docId) {
                contactSnapshot = `${person.name} [${person.docId}]`;
            }
        }

        await syncMemberToContacts("妈妈", mockBridge);
        expect(mockEnsurePerson).toHaveBeenCalledWith("妈妈");
        expect(contactSnapshot).toBe("妈妈 [doc-person-123]");
    });

    it("当未装小驴人脉时，完全优雅降级，零报错零打扰自洽运行", async () => {
        const noBridge = undefined;
        let contactSnapshot: string | undefined;

        async function syncMemberToContacts(name: string, bridge: any) {
            if (!bridge?.ensurePerson || !name.trim()) return;
            const person = await bridge.ensurePerson(name.trim());
            if (person?.docId) {
                contactSnapshot = `${person.name} [${person.docId}]`;
            }
        }

        // 不抛出任何异常，静默跳过
        await expect(syncMemberToContacts("爸爸", noBridge)).resolves.not.toThrow();
        expect(contactSnapshot).toBeUndefined();
    });

    it("正确解析人脉联系人快照字符串格式 名称 [docId]", () => {
        function parseSnapshot(raw: string) {
            const match = raw.match(/^(.*?)\s*\[(.*?)\]$/);
            return {
                name: match ? match[1].trim() : raw.trim(),
                docId: match ? match[2].trim() : undefined,
            };
        }

        expect(parseSnapshot("爷爷 [20261101-doc001]")).toEqual({ name: "爷爷", docId: "20261101-doc001" });
        expect(parseSnapshot("普通姓名")).toEqual({ name: "普通姓名", docId: undefined });
    });

    it("logContactInteractionSafely 正确调用人脉桥沉淀互动记录，未安装时优雅返回 false", async () => {
        const { logContactInteractionSafely } = await import("@/libs/contact-picker");

        // 1. 无桥对象时静默返回 false，零报错
        const resNoBridge = await logContactInteractionSafely({
            contactSnapshot: "大姑 [doc-uncle-1]",
            note: "中秋随礼 500元",
        });
        expect(resNoBridge).toBe(false);

        // 2. 模拟宿主有桥对象时的互动写入（写入需可信调用方凭证）
        bindHomeCallerProof();
        const mockRecordInteraction = vi.fn().mockResolvedValue({ recorded: 1, complete: true });
        (globalThis as any).siyuanContacts = {
            recordInteraction: mockRecordInteraction,
        };

        const resWithBridge = await logContactInteractionSafely({
            contactSnapshot: "大姑 [doc-uncle-1]",
            note: "中秋随礼 500元",
            date: "2026-09-15",
            ref: "home:ledger:row-1",
        });
        expect(resWithBridge).toBe(true);
        expect(mockRecordInteraction).toHaveBeenCalledWith(["doc-uncle-1"], {
            date: "2026-09-15",
            note: "中秋随礼 500元",
            ref: "home:ledger:row-1",
        });

        clearHomeCallerProof();
        delete (globalThis as any).siyuanContacts;
        delete (globalThis as any).window;
    });
});

describe("syncFavorExchangeSafely 与小驴人脉 recordExchange 运行时契约适配", () => {
    afterEach(() => {
        clearHomeCallerProof();
        vi.restoreAllMocks();
        delete (globalThis as any).LvContacts;
        delete (globalThis as any).siyuanContacts;
        delete (globalThis as any).window;
    });

    /**
     * 镜像小驴人脉 src/services/external-bridge.ts + src/bridge/external-bridge.ts + src/domain/exchanges.ts 的真实校验与幂等实现，
     * 用于验证管家发出的 payload 能直接被小驴人脉接受并落盘，且返回 { recorded, record }。
     */
    function createContactsCompatibleMockBridge(personDocId = "20261128120000-docp001", personName = "陈敏") {
        const ID_PATTERN = /^\d{14}-[0-9a-z]{7}$/;
        const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
        const isValidDate = (v: string) => {
            if (!DATE_PATTERN.test(v)) return false;
            const [y, m, d] = v.split("-").map(Number);
            const dt = new Date(y, m - 1, d);
            return dt.getFullYear() === y && dt.getMonth() === m - 1 && dt.getDate() === d;
        };
        const records: any[] = [];
        const recordInteraction = vi.fn().mockResolvedValue({ recorded: 1, complete: true });
        const recordExchange = vi.fn(async (input: any) => {
            if (!input || typeof input.personDocId !== "string" || !ID_PATTERN.test(input.personDocId)
                || typeof input.description !== "string" || !input.description.trim()
                || typeof input.externalRef !== "string" || !input.externalRef.trim()) {
                throw new Error("BridgeError: invalid_input");
            }
            const existing = records.find((r) => r.externalRef === input.externalRef.trim());
            if (existing) {
                return { recorded: false, record: existing };
            }
            const kind = input.kind ?? (typeof input.amount === "number" && input.amount > 0 ? "money" : "favor");
            const direction = input.direction ?? "payable";
            if (kind !== "money" && kind !== "item" && kind !== "favor") throw new Error("invalid kind");
            if (direction !== "receivable" && direction !== "payable") throw new Error("invalid direction");
            const occurredOn = input.occurredOn ?? "2026-11-29";
            if (!isValidDate(occurredOn)) throw new Error("发生日期无效");
            if (kind === "money" && (typeof input.amount !== "number" || !Number.isFinite(input.amount) || input.amount <= 0)) {
                throw new Error("金钱往来金额必须为正数");
            }
            if (kind !== "money" && input.amount !== undefined) {
                throw new Error("物品或人情往来不应填写金额");
            }
            const created = {
                id: `2026112900000${records.length}-ex00001`,
                personDocId: input.personDocId,
                kind,
                direction,
                description: input.description.trim(),
                ...(kind === "money" ? { amount: input.amount } : {}),
                currency: input.currency ?? "CNY",
                occurredOn,
                dueOn: input.dueOn ?? "",
                status: input.status ?? "open",
                settledOn: "",
                note: input.note ?? "",
                externalRef: input.externalRef.trim(),
                createdAt: 1,
                updatedAt: 1,
            };
            records.push(created);
            return { recorded: true, record: created };
        });

        return {
            records,
            recordExchange,
            recordInteraction,
            bridge: {
                ensurePerson: vi.fn().mockResolvedValue({ docId: personDocId, itemId: "20261128120000-item001", name: personName, created: false }),
                recordExchange,
                recordInteraction,
            },
        };
    }

    it("payload 可直接被小驴人脉实现接受：in/out -> receivable/payable，补齐 description 与 occurredOn，并归一处理 recorded/record 幂等返回", async () => {
        bindHomeCallerProof();
        const mock = createContactsCompatibleMockBridge("20261128120000-docp001", "陈敏");
        (globalThis as any).LvContacts = mock.bridge;

        // 1. 首次写入（out + 金额 -> payable + money）
        const first = await syncFavorExchangeSafely({
            personRaw: "陈敏 [20261128120000-docp001]",
            direction: "out",
            amount: 800,
            category: "婚嫁",
            date: "2026-11-28",
            note: "新婚随礼",
            externalRef: "favor:row-1",
        });
        expect(first).toEqual({
            ok: true,
            mode: "exchange",
            personDocId: "20261128120000-docp001",
            personName: "陈敏",
        });
        expect(mock.records).toHaveLength(1);
        expect(mock.records[0]).toMatchObject({
            personDocId: "20261128120000-docp001",
            kind: "money",
            direction: "payable",
            description: "新婚随礼",
            amount: 800,
            occurredOn: "2026-11-28",
            externalRef: "favor:row-1",
        });

        // 2. 同一 externalRef 重复同步：人脉返回 { recorded: false, record } 幂等命中，不得误回退 recordInteraction
        const second = await syncFavorExchangeSafely({
            personRaw: "陈敏 [20261128120000-docp001]",
            direction: "out",
            amount: 800,
            category: "婚嫁",
            date: "2026-11-28",
            note: "新婚随礼",
            externalRef: "favor:row-1",
        });
        expect(second).toEqual({
            ok: true,
            mode: "exchange",
            personDocId: "20261128120000-docp001",
            personName: "陈敏",
        });
        expect(mock.records).toHaveLength(1);
        expect(mock.recordInteraction).not.toHaveBeenCalled();

        // 3. in + 无金额 + 缺 note/date 时：direction=receivable，kind=favor 且不传 amount，description 自动兜底非空
        const third = await syncFavorExchangeSafely({
            personRaw: "陈敏 [20261128120000-docp001]",
            direction: "in",
            externalRef: "favor:row-2",
        });
        expect(third).toEqual({
            ok: true,
            mode: "exchange",
            personDocId: "20261128120000-docp001",
            personName: "陈敏",
        });
        expect(mock.records).toHaveLength(2);
        expect(mock.records[1]).toMatchObject({
            kind: "favor",
            direction: "receivable",
            description: "收礼",
            externalRef: "favor:row-2",
        });
        expect(mock.records[1].amount).toBeUndefined();
    });

    it("兼容 legacy { ok: true, id } 返回与 { ok: false }/无 record 失败回退", async () => {
        bindHomeCallerProof();
        const recordInteraction = vi.fn().mockResolvedValue({ recorded: 1, complete: true });

        // legacy { ok: true }
        const okBridge = {
            ensurePerson: vi.fn().mockResolvedValue({ docId: "doc-1", name: "李雷", created: false }),
            recordExchange: vi.fn().mockResolvedValue({ ok: true, id: "ex-legacy-1" }),
            recordInteraction,
        };
        (globalThis as any).LvContacts = okBridge;
        const resOk = await syncFavorExchangeSafely({
            personRaw: "李雷 [doc-1]",
            direction: "in",
            amount: 200,
            externalRef: "favor:legacy-1",
        });
        expect(resOk).toEqual({ ok: true, mode: "exchange", personDocId: "doc-1", personName: "李雷" });
        expect(recordInteraction).not.toHaveBeenCalled();

        // { ok: false } 时平滑回退 recordInteraction（保留 externalRef）
        const rejectBridge = {
            ensurePerson: vi.fn().mockResolvedValue({ docId: "doc-1", name: "李雷", created: false }),
            recordExchange: vi.fn().mockResolvedValue({ ok: false }),
            recordInteraction,
        };
        (globalThis as any).LvContacts = rejectBridge;
        const resFallback = await syncFavorExchangeSafely({
            personRaw: "李雷 [doc-1]",
            direction: "out",
            amount: 300,
            date: "2026-11-28",
            note: "回礼",
            externalRef: "favor:legacy-2",
        });
        expect(resFallback).toEqual({ ok: true, mode: "interaction", personDocId: "doc-1", personName: "李雷" });
        expect(recordInteraction).toHaveBeenCalledWith(["doc-1"], {
            ref: "favor:legacy-2",
            date: "2026-11-28",
            note: "随礼 ¥300 回礼",
        });

        // recordExchange 抛出异常时也应平滑回退到 recordInteraction
        const throwingBridge = {
            ensurePerson: vi.fn().mockResolvedValue({ docId: "doc-2", name: "张伟", created: false }),
            recordExchange: vi.fn().mockRejectedValue(new Error("BridgeError: invalid_input")),
            recordInteraction: vi.fn().mockResolvedValue({ recorded: 1, complete: true }),
        };
        (globalThis as any).LvContacts = throwingBridge;
        const resThrowFallback = await syncFavorExchangeSafely({
            personRaw: "张伟 [doc-2]",
            direction: "in",
            amount: 188,
            date: "2026-11-29",
            note: "回礼",
            externalRef: "favor:throw-1",
        });
        expect(resThrowFallback).toEqual({ ok: true, mode: "interaction", personDocId: "doc-2", personName: "张伟" });
        expect(throwingBridge.recordInteraction).toHaveBeenCalledWith(["doc-2"], {
            ref: "favor:throw-1",
            date: "2026-11-29",
            note: "收礼 ¥188 回礼",
        });
    });

    it("旧版人脉仅提供 recordInteraction 时保持平滑回退与 externalRef 幂等语义", async () => {
        bindHomeCallerProof();
        const recordInteraction = vi.fn().mockResolvedValue({ recorded: 1, complete: true });
        (globalThis as any).LvContacts = {
            ensurePerson: vi.fn().mockResolvedValue({ docId: "doc-old-1", name: "韩梅梅", created: false }),
            recordInteraction,
        };

        const res = await syncFavorExchangeSafely({
            personRaw: "韩梅梅 [doc-old-1]",
            direction: "in",
            amount: 500,
            date: "2026-11-20",
            note: "乔迁红包",
            externalRef: "favor:old-1",
        });
        expect(res).toEqual({ ok: true, mode: "interaction", personDocId: "doc-old-1", personName: "韩梅梅" });
        expect(recordInteraction).toHaveBeenCalledWith(["doc-old-1"], {
            ref: "favor:old-1",
            date: "2026-11-20",
            note: "收礼 ¥500 乔迁红包",
        });
    });
});
