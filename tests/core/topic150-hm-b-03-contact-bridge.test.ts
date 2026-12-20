/**
 * topic#150 HM-B-03（P1）：人脉桥调用统一走 callBridgeOutcome——
 * 超时断路、能力校验、调用方凭证，以及按 state 分支优雅降级。
 */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect, vi, afterEach } from "vitest";
import { initHomeBridgeCallerProof, clearHomeBridgeCallerProof } from "@/core/bridge-caller-proof";
import {
    ensureContactPersonSafely,
    logContactInteractionSafely,
    searchContactsSafely,
    syncFavorExchangeSafely,
} from "@/libs/contact-picker";

let proofPlugin: any;

function setBridge(bridge: any) {
    (globalThis as any).window = globalThis;
    (globalThis as any).LvContacts = bridge;
}

function bindProof() {
    (globalThis as any).window = globalThis;
    proofPlugin = { name: "siyuan-home", loadData: async () => null, saveData: async () => undefined };
    (globalThis as any).siyuan = { ws: { app: { plugins: [proofPlugin] } } };
    return initHomeBridgeCallerProof(proofPlugin);
}

afterEach(() => {
    vi.useRealTimers();
    if (proofPlugin) {
        clearHomeBridgeCallerProof(proofPlugin);
        proofPlugin = undefined;
    }
    delete (globalThis as any).LvContacts;
    delete (globalThis as any).siyuan;
});

describe("topic#150 HM-B-03 人脉桥统一 callBridgeOutcome", () => {
    it("searchContactsSafely：未安装/能力不支持/正常三态分支，且悬挂调用按超时返回不永久卡住", async () => {
        // 未安装
        (globalThis as any).window = globalThis;
        delete (globalThis as any).LvContacts;
        const missing = await searchContactsSafely("张");
        expect(missing.state).toBe("unavailable");
        expect(missing.people).toEqual([]);

        // 能力校验：hasCapability 说没有 searchPeople → unsupported，且不调用原始方法
        const unsupportedSpy = vi.fn().mockResolvedValue([{ docId: "d1", name: "张三" }]);
        setBridge({ searchPeople: unsupportedSpy, hasCapability: (cap: string) => cap !== "searchPeople" });
        const unsupported = await searchContactsSafely("张");
        expect(unsupported.state).toBe("unsupported");
        expect(unsupported.people).toEqual([]);
        expect(unsupportedSpy).not.toHaveBeenCalled();

        // 正常：过滤非法条目
        const okSpy = vi.fn().mockResolvedValue([{ docId: "d1", name: "张三" }, { docId: "", name: "坏数据" }]);
        setBridge({ searchPeople: okSpy });
        const ok = await searchContactsSafely("张");
        expect(ok.state).toBe("applied");
        expect(ok.people).toEqual([{ docId: "d1", name: "张三" }]);
        expect(okSpy).toHaveBeenCalledWith("张");

        // 悬挂 Promise：2500ms 超时返回 unknown（operation-timeout），不永久挂起
        vi.useFakeTimers();
        const hangSpy = vi.fn(() => new Promise(() => undefined));
        setBridge({ searchPeople: hangSpy });
        const pending = searchContactsSafely("悬挂");
        await vi.advanceTimersByTimeAsync(2600);
        const timedOut = await pending;
        expect(timedOut.state).toBe("unknown");
        expect(timedOut.message).toBe("operation-timeout");
        expect(timedOut.people).toEqual([]);
        expect(hangSpy).toHaveBeenCalledTimes(1);
    });

    it("ensureContactPersonSafely：写入需可信调用方凭证；有凭证正常调用；悬挂按超时降级", async () => {
        // 无调用方凭证 → rejected，不触碰原始桥方法
        const noProofSpy = vi.fn().mockResolvedValue({ docId: "d1", name: "甲", created: true });
        setBridge({ ensurePerson: noProofSpy });
        const noProof = await ensureContactPersonSafely("甲");
        expect(noProof.ok).toBe(false);
        expect(noProof.state).toBe("rejected");
        expect(noProofSpy).not.toHaveBeenCalled();

        // 有凭证（真实插件 onload 绑定）→ applied
        bindProof();
        const okSpy = vi.fn().mockResolvedValue({ docId: "d1", name: "甲", created: true });
        setBridge({ ensurePerson: okSpy });
        const ok = await ensureContactPersonSafely("甲", { docId: "old-doc" });
        expect(ok.state).toBe("applied");
        expect(ok.ok).toBe(true);
        expect(ok.created).toBe(true);
        expect(ok.person?.docId).toBe("d1");
        expect(okSpy).toHaveBeenCalledWith("甲", { docId: "old-doc" });

        // 悬挂 → 超时返回 unknown，调用方不被卡死
        vi.useFakeTimers();
        setBridge({ ensurePerson: vi.fn(() => new Promise(() => undefined)) });
        const pending = ensureContactPersonSafely("乙");
        await vi.advanceTimersByTimeAsync(2600);
        const timedOut = await pending;
        expect(timedOut.ok).toBe(false);
        expect(timedOut.state).toBe("unknown");
        expect(timedOut.message).toBe("operation-timeout");
    });

    it("logContactInteractionSafely：走 callBridgeOutcome（凭证/超时），成功 true、拒绝 false、悬挂超时 false", async () => {
        // 无凭证 → false，不调用桥
        const noProofSpy = vi.fn().mockResolvedValue({ recorded: 1, complete: true });
        setBridge({ recordInteraction: noProofSpy });
        const denied = await logContactInteractionSafely({
            contactSnapshot: "大姑 [doc-uncle-1]",
            note: "中秋随礼",
            ref: "home:ledger:row-1",
            date: "2026-12-20",
        });
        expect(denied).toBe(false);
        expect(noProofSpy).not.toHaveBeenCalled();

        // 有凭证 → true
        bindProof();
        const okSpy = vi.fn().mockResolvedValue({ recorded: 1, complete: true });
        setBridge({ recordInteraction: okSpy });
        const ok = await logContactInteractionSafely({
            contactSnapshot: "大姑 [doc-uncle-1]",
            note: "中秋随礼",
            ref: "home:ledger:row-1",
            date: "2026-12-20",
        });
        expect(ok).toBe(true);
        expect(okSpy).toHaveBeenCalledWith(["doc-uncle-1"], {
            date: "2026-12-20",
            note: "中秋随礼",
            ref: "home:ledger:row-1",
        });

        // 悬挂 → 超时 false，不永久等待
        vi.useFakeTimers();
        setBridge({ recordInteraction: vi.fn(() => new Promise(() => undefined)) });
        const pending = logContactInteractionSafely({ personDocId: "doc-uncle-1", note: "超时测试", ref: "r-timeout" });
        await vi.advanceTimersByTimeAsync(2600);
        await expect(pending).resolves.toBe(false);
    });

    it("syncFavorExchangeSafely：能力不支持/超时按 state 降级；recordExchange 超时后回退 recordInteraction", async () => {
        bindProof();
        // ensurePerson 能力不支持 → 不触碰 ensurePerson，按 missing 优雅降级
        const ensureSpy = vi.fn().mockResolvedValue({ docId: "doc-p1", name: "陈敏", created: false });
        setBridge({ ensurePerson: ensureSpy, recordExchange: vi.fn(), hasCapability: (cap: string) => cap !== "ensurePerson" });
        const unsupported = await syncFavorExchangeSafely({
            personRaw: "陈敏 [doc-p1]",
            direction: "out",
            amount: 100,
            externalRef: "favor:unsupported-1",
        });
        expect(unsupported.ok).toBe(false);
        expect(unsupported.mode).toBe("missing");
        expect(ensureSpy).not.toHaveBeenCalled();

        // recordExchange 悬挂超时（unknown）→ 按 state 回退 recordInteraction 成功，不永久卡住
        vi.useFakeTimers();
        const recordExchange = vi.fn(() => new Promise(() => undefined));
        const recordInteraction = vi.fn().mockResolvedValue({ recorded: 1, complete: true });
        setBridge({
            ensurePerson: vi.fn().mockResolvedValue({ docId: "doc-p2", name: "李雷", created: false }),
            recordExchange,
            recordInteraction,
        });
        const pending = syncFavorExchangeSafely({
            personRaw: "李雷 [doc-p2]",
            direction: "in",
            amount: 200,
            date: "2026-12-20",
            note: "回礼",
            externalRef: "favor:timeout-1",
        });
        await vi.advanceTimersByTimeAsync(2600);
        const res = await pending;
        expect(res).toEqual({ ok: true, mode: "interaction", personDocId: "doc-p2", personName: "李雷" });
        expect(recordExchange).toHaveBeenCalledTimes(1);
        expect(recordInteraction).toHaveBeenCalledWith(["doc-p2"], {
            ref: "favor:timeout-1",
            date: "2026-12-20",
            note: "收礼 ¥200 回礼",
        });
    });

    it("KIT-13 返工：联系选择框重叠搜索与连续保存人脉成员不再被单飞误拒", async () => {
        setBridge({ searchPeople: vi.fn() });
        const pendingSearchResolvers: Array<(v: any) => void> = [];
        const searchSpy = vi.fn((keyword: string) => new Promise((resolve) => { pendingSearchResolvers.push(() => resolve([{ docId: `doc-${keyword}`, name: keyword }])); }));
        setBridge({ searchPeople: searchSpy });
        const p1 = searchContactsSafely("张");
        const p2 = searchContactsSafely("张三");
        await Promise.resolve(); await Promise.resolve();
        expect(searchSpy).toHaveBeenCalledTimes(2);
        pendingSearchResolvers.forEach((resolve) => resolve(undefined));
        const [r1, r2] = await Promise.all([p1, p2]);
        expect(r1.state).toBe("applied");
        expect(r2.state).toBe("applied");
        expect(r1.people).toEqual([{ docId: "doc-张", name: "张" }]);
        expect(r2.people).toEqual([{ docId: "doc-张三", name: "张三" }]);

        bindProof();
        const saveResolvers: Array<() => void> = [];
        const ensureSpy = vi.fn((name: string) => new Promise((resolve) => { saveResolvers.push(() => resolve({ docId: `doc-${name}`, name, created: true })); }));
        setBridge({ ensurePerson: ensureSpy });
        const s1 = ensureContactPersonSafely("甲");
        const s2 = ensureContactPersonSafely("乙");
        await Promise.resolve(); await Promise.resolve();
        expect(ensureSpy).toHaveBeenCalledTimes(2);
        saveResolvers.forEach((resolve) => resolve());
        const [e1, e2] = await Promise.all([s1, s2]);
        expect(e1.ok).toBe(true);
        expect(e2.ok).toBe(true);
        expect(e1.state).toBe("applied");
        expect(e2.state).toBe("applied");
    });

    it("源码守卫：人脉调用统一直走 callBridgeOutcome；member 保存不再直调 bridge.ensurePerson", () => {
        const contactSrc = fs.readFileSync(path.resolve(__dirname, "../../src/libs/contact-picker.ts"), "utf8");
        expect((contactSrc.match(/callBridgeOutcome</g) || []).length).toBeGreaterThanOrEqual(5);
        expect(contactSrc).toContain("getHomeBridgeCallerProof()");
        expect((contactSrc.match(/callerProof/g) || []).length).toBeGreaterThanOrEqual(6);
        expect((contactSrc.match(/timeoutMs: /g) || []).length).toBeGreaterThanOrEqual(5);
        expect(contactSrc).toContain("state === \"unavailable\"");
        expect(contactSrc).toContain("state === \"unsupported\"");
        expect((contactSrc.match(/allowConcurrent:\s*true/g) || []).length).toBeGreaterThanOrEqual(5);

        const membersSrc = fs.readFileSync(path.resolve(__dirname, "../../src/panels/screens/members.svelte"), "utf8");
        expect(membersSrc).toContain("ensureContactPersonSafely(targetName)");
        expect(membersSrc).not.toContain("bridge?.ensurePerson");
        expect(membersSrc).not.toMatch(/bridge\.ensurePerson\s*\(/);
        expect(membersSrc).toContain('linked.state === "applied"');
    });
});
