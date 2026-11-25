import { describe, it, expect, vi, afterEach } from "vitest";
import { renderAttachmentDrawerSection } from "@/core/attachment-drawer";
import { setTransport } from "@/core/siyuan";

describe("attachment-drawer (详情抽屉附件预览、下载与OCR)", () => {
    afterEach(() => {
        setTransport(null);
        vi.unstubAllGlobals();
    });

    it("renderAttachmentDrawerSection 边界安全容错调用", () => {
        expect(() => {
            renderAttachmentDrawerSection({
                body: {} as any,
                assetCols: [{ key: "attachments", type: "mAsset" }],
                ref: { avId: "av-1", columns: { attachments: "col-att" } },
                row: { cells: {} },
                active: "certs",
                t: (k) => k,
                DialogCls: class {} as any,
                showMessageFn: vi.fn(),
            });
        }).not.toThrow();
    });

    it("回归（P1）：OCR AI 确认弹窗必须正确替换 ${provider} 与 ${model} 占位符", async () => {
        const fakeNodes: HTMLElement[] = [];
        const makeEl = (tag: string): any => {
            const el: any = {
                tagName: tag.toUpperCase(),
                className: "",
                textContent: "",
                innerHTML: "",
                href: "",
                target: "",
                rel: "",
                disabled: false,
                style: {},
                setAttribute: vi.fn(),
                children: [] as any[],
                appendChild(c: any) {
                    el.children.push(c);
                    return c;
                },
                onclick: null,
            };
            fakeNodes.push(el);
            return el;
        };
        vi.stubGlobal("document", { createElement: makeEl });
        setTransport(async (endpoint) => {
            if (endpoint === "/api/asset/getImageOCRText") {
                return { code: 0, data: { text: "" } };
            }
            if (endpoint === "/api/asset/getOCRConfig") {
                return {
                    code: 0,
                    data: {
                        config: { provider: "ai", aiModelId: "gpt-4o-mini" },
                        providers: [{ id: "ai", available: true }],
                        aiModels: [{ id: "gpt-4o-mini", name: "GPT-4o mini" }],
                    },
                };
            }
            return { code: 0, data: {} };
        });

        const confirmMod = await import("@/libs/dialog");
        let confirmedBody = "";
        const origConfirm = confirmMod.confirm;
        vi.spyOn(confirmMod, "confirm").mockImplementation((_title, text, _ok, cancel) => {
            confirmedBody = text;
            cancel?.();
        });

        const body = makeEl("div");
        renderAttachmentDrawerSection({
            body,
            assetCols: [{ key: "attachments", type: "mAsset" }],
            ref: { avId: "av-1", columns: { attachments: "col-att" } },
            row: { cells: { "col-att": { mAsset: [{ name: "license.png", content: "assets/license.png" }] } } },
            active: "certs",
            t: (k) => k === "ledger.ocrAIConfirmBody" ? "将发送至 ${provider} / ${model}" : k,
            DialogCls: class {} as any,
            showMessageFn: vi.fn(),
        });

        const ocrBtn = fakeNodes.find((n) => n.tagName === "BUTTON" && n.textContent === "ledger.ocrOpen");
        expect(ocrBtn).toBeDefined();
        await ocrBtn!.onclick();
        expect(confirmedBody).toBe("将发送至 ai / GPT-4o mini");
        expect(confirmedBody).not.toContain("${provider}");
        expect(confirmedBody).not.toContain("${model}");
        void origConfirm;
    });
});
