import { describe, it, expect, vi, afterEach } from "vitest";
import * as fs from "node:fs";
import * as path from "node:path";
import { STOCK_SCHEMA, ASSETS_REAL_SCHEMA } from "@/core/schema";
import { getCaptureAssetFields } from "@/core/capture";
import { capturePhotoFromDevice } from "@/core/camera-capture";
import { renderAttachmentDrawerSection } from "@/core/attachment-drawer";
import { executeQuickCaptureSave } from "@/core/quick-capture-saver";
import { setTransport } from "@/core/siyuan";
import { setUploadTransport } from "@/core/siyuan-asset-ocr";

const ROOT = path.resolve(__dirname, "../..");

function makeDomNode(tag = "div") {
    const el: any = {
        tagName: tag.toUpperCase(),
        className: "",
        id: "",
        type: "",
        accept: "",
        multiple: false,
        disabled: false,
        textContent: "",
        innerHTML: "",
        href: "",
        target: "",
        rel: "",
        src: "",
        alt: "",
        style: {} as Record<string, string>,
        attributes: new Map<string, string>(),
        children: [] as any[],
        onclick: null as any,
        onchange: null as any,
        files: [] as any[],
        width: 0,
        height: 0,
        append(...nodes: any[]) { this.children.push(...nodes); },
        appendChild(node: any) { this.children.push(node); return node; },
        setAttribute(k: string, v: string) { this.attributes.set(k, v); },
        getAttribute(k: string) { return this.attributes.get(k) ?? null; },
        addEventListener(evt: string, fn: any) {
            if (evt === "click") this.onclick = fn;
            if (evt === "change") this.onchange = fn;
        },
        removeEventListener: vi.fn(),
        click() { return this.onclick?.(); },
        querySelector: () => null,
        querySelectorAll: () => [],
    };
    return el;
}

describe("老板 msg#3896：实物资产/物品存放/快速录入直接拍照与本地上传照片", () => {
    afterEach(() => {
        setTransport(undefined);
        setUploadTransport(null);
        vi.restoreAllMocks();
        delete (globalThis as any).document;
        delete (globalThis as any).window;
        delete (globalThis as any).navigator;
    });

    it("1. STOCK_SCHEMA 具备 attachments(mAsset) 列，且 getCaptureAssetFields 覆盖实物资产与囤货收纳", () => {
        expect(STOCK_SCHEMA.columns.some((c) => c.key === "attachments" && c.type === "mAsset")).toBe(true);
        expect(getCaptureAssetFields(STOCK_SCHEMA).map((c) => c.key)).toContain("attachments");
        expect(getCaptureAssetFields(ASSETS_REAL_SCHEMA).map((c) => c.key)).toContain("attachments");
    });

    it("2. capturePhotoFromDevice 在桌面端调用 getUserMedia 拍照并在无摄像头时平滑回退本地上传", async () => {
        const trackStop = vi.fn();
        const createdNodes: Record<string, any> = {};
        const mockDoc = {
            body: { classList: { contains: () => false } },
            createElement: vi.fn((tag: string) => {
                const n = makeDomNode(tag);
                if (tag === "canvas") {
                    n.getContext = () => ({ drawImage: vi.fn() });
                    n.toBlob = (cb: (b: Blob) => void) => cb(new Blob(["jpeg"], { type: "image/jpeg" }));
                }
                createdNodes[tag] = n;
                return n;
            }),
        };
        (globalThis as any).document = mockDoc;
        (globalThis as any).window = { innerWidth: 1280, addEventListener: vi.fn(), removeEventListener: vi.fn() };
        (globalThis as any).navigator = {
            userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
            mediaDevices: {
                getUserMedia: vi.fn().mockResolvedValue({ getTracks: () => [{ stop: trackStop }] }),
            },
        };

        const videoEl = makeDomNode("video");
        videoEl.videoWidth = 640;
        videoEl.videoHeight = 480;
        videoEl.play = vi.fn().mockResolvedValue(undefined);
        const snapBtn = makeDomNode("button");
        const cancelBtn = makeDomNode("button");
        const uploadBtn = makeDomNode("button");

        class FakeDialog {
            element: any = {
                classList: { add: vi.fn() },
                addEventListener: vi.fn(),
                removeEventListener: vi.fn(),
                querySelectorAll: () => [],
                querySelector: (sel: string) => {
                    if (sel === "#lv-camera-video") return videoEl;
                    if (sel === "#lv-camera-snap") return snapBtn;
                    if (sel === "#lv-camera-cancel") return cancelBtn;
                    if (sel === "#lv-camera-upload") return uploadBtn;
                    return null;
                },
            };
            destroy = vi.fn();
        }

        const captured: File[] = [];
        const mode = await capturePhotoFromDevice({
            DialogCls: FakeDialog as any,
            t: (k) => k,
            showMessageFn: vi.fn(),
            fallbackFileInput: vi.fn(),
            onFileCaptured: (f) => { captured.push(f); },
        });
        expect(mode).toBe("camera_dialog");
        await snapBtn.onclick();
        expect(captured).toHaveLength(1);
        expect(captured[0].type).toBe("image/jpeg");
        expect(trackStop).toHaveBeenCalledTimes(1);

        // 摄像头不可用/拒授权时平滑回退本地上传，不抛错
        (globalThis as any).navigator.mediaDevices.getUserMedia = vi.fn().mockRejectedValue(new Error("NotFoundError"));
        const fallbackSpy = vi.fn();
        const notifySpy = vi.fn();
        const fbMode = await capturePhotoFromDevice({
            DialogCls: FakeDialog as any,
            t: (k) => k,
            showMessageFn: notifySpy,
            fallbackFileInput: fallbackSpy,
            onFileCaptured: vi.fn(),
        });
        expect(fbMode).toBe("fallback_input");
        expect(fallbackSpy).toHaveBeenCalledTimes(1);
        expect(notifySpy).toHaveBeenCalled();
    });

    it("3. attachment-drawer 对 assets-real 与 stock 均开放「📷 拍照留存 + ⬆️ 上传附件」并走 uploadAsset + setCell 落盘", async () => {
        const root = makeDomNode("div");
        const createdInputs: any[] = [];
        (globalThis as any).document = {
            body: { classList: { contains: () => false } },
            createElement: vi.fn((tag: string) => {
                const n = makeDomNode(tag);
                if (tag === "input") createdInputs.push(n);
                return n;
            }),
        };
        (globalThis as any).window = { innerWidth: 390, siyuan: { config: { system: { isMobile: true } } } };

        const uploadedCalls: any[] = [];
        const setCellCalls: any[] = [];
        setUploadTransport(async (formData) => {
            uploadedCalls.push(formData);
            return { code: 0, msg: "", data: { succMap: { "item.jpg": "assets/siyuan-home/item-123.jpg" } } };
        });
        setTransport(async (url, body) => {
            if (url === "/api/av/setAttributeViewBlockAttr") {
                setCellCalls.push(body);
                return { code: 0, msg: "", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });

        for (const mod of ["assets-real", "stock"] as const) {
            root.children = [];
            createdInputs.length = 0;
            renderAttachmentDrawerSection({
                body: root,
                assetCols: [{ key: "attachments", name: "附件", type: "mAsset" }],
                ref: { avId: `av-${mod}`, columns: { attachments: "col-att" } },
                row: { itemID: `row-${mod}`, cells: {} },
                active: mod,
                t: (k) => k === "ledger.upload" ? "上传附件" : k === "certs.capturePhoto" ? "拍照留存" : k,
                DialogCls: class { element = makeDomNode("div"); destroy = vi.fn(); },
                showMessageFn: vi.fn(),
            });

            const buttons = root.children.filter((c: any) => c.tagName === "BUTTON");
            expect(buttons.some((b: any) => String(b.textContent).includes("上传附件"))).toBe(true);
            expect(buttons.some((b: any) => String(b.textContent).includes("拍照留存"))).toBe(true);

            // 模拟通过 cameraInput 拍照上传
            const camInput = createdInputs.find((inp) => inp.getAttribute("capture") === "environment");
            expect(camInput).toBeDefined();
            camInput.files = [new File(["photo"], "item.jpg", { type: "image/jpeg" })];
            await camInput.onchange();
        }

        expect(uploadedCalls).toHaveLength(2);
        expect(setCellCalls).toHaveLength(2);
        expect(setCellCalls[0].value).toEqual({
            type: "mAsset",
            mAsset: [{ name: "item.jpg", content: "assets/siyuan-home/item-123.jpg" }],
        });
    });

    it("4. executeQuickCaptureSave 在 stock / assets-real 快速录入携带图片 File[] 时自动上传并补齐列落盘", async () => {
        const uploadedCalls: any[] = [];
        const setCellCalls: any[] = [];
        const addedCols: any[] = [];
        const avRows: any[] = [];

        setUploadTransport(async (formData) => {
            uploadedCalls.push(formData);
            return { code: 0, msg: "", data: { succMap: { "battery.jpg": "assets/siyuan-home/battery-1.jpg" } } };
        });
        setTransport(async (url, body) => {
            if (url === "/api/av/addAttributeViewBlocks") {
                const rowId = body?.srcs?.[0]?.itemID || "row-stock-1";
                avRows.push({ id: rowId, cells: [{ keyID: "c-name", value: { type: "block", block: { id: rowId, content: "备用电池" } } }] });
                return { code: 0, msg: "", data: [{ doOperations: [{ id: rowId, rowID: rowId, action: "insert" }] }] };
            }
            if (url === "/api/av/renderAttributeView") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        id: "av-stock",
                        view: {
                            columns: [{ id: "c-name", name: "名称", type: "block" }],
                            rows: avRows,
                        },
                    },
                };
            }
            if (url === "/api/av/addAttributeViewKey") {
                addedCols.push({ keyName: body.keyName, keyType: body.keyType });
                return { code: 0, msg: "", data: null };
            }
            if (url === "/api/av/setAttributeViewBlockAttr") {
                setCellCalls.push(body);
                return { code: 0, msg: "", data: null };
            }
            return { code: 0, msg: "", data: {} };
        });

        const photo = new File(["img"], "battery.jpg", { type: "image/jpeg" });
        const plugin: any = {
            i18n: { "field.attachments": "附件" },
            loadData: async () => null,
            saveData: async () => undefined,
            refreshHub: vi.fn().mockResolvedValue(undefined),
            settings: {
                members: [],
                dbRefs: { stock: { avId: "av-stock", columns: { name: "c-name" } } },
            },
        };

        const res = await executeQuickCaptureSave({
            plugin,
            moduleId: "stock",
            values: { name: "备用电池", attachments: [photo] },
            captureFields: [{ key: "name", type: "text", required: true }],
            saveOperationKey: "op-stock-photo",
            t: (k) => k,
            fieldLabel: (f) => f.key,
            modLabel: (m) => m,
            ensureTargetRef: async () => plugin.settings.dbRefs.stock,
        });

        expect(res.success).toBe(true);
        expect(uploadedCalls).toHaveLength(1);
        expect(addedCols.some((c) => c.keyType === "mAsset")).toBe(true);
        const attSet = setCellCalls.find((c) => c.value?.type === "mAsset");
        expect(attSet).toBeDefined();
        expect(attSet.value.mAsset).toEqual([{ name: "battery.jpg", content: "assets/siyuan-home/battery-1.jpg" }]);
    });

    it("5. ledger-record-attachments 与 quick-capture-form 渲染三段拍照/本地上传/选资源与 mAsset 控件分支", () => {
        const lraSrc = fs.readFileSync(path.join(ROOT, "src/panels/screens/ledger-record-attachments.svelte"), "utf8");
        expect(lraSrc).toContain("ledger.takePhoto");
        expect(lraSrc).toContain("ledger.uploadLocal");
        expect(lraSrc).toContain("ledger.pickExistingAsset");
        expect(lraSrc).toContain("capturePhotoFromDevice");
        expect(lraSrc).toContain("previewThumb");

        const qcfSrc = fs.readFileSync(path.join(ROOT, "src/panels/quick-capture-form.svelte"), "utf8");
        expect(qcfSrc).toContain('f.type === "mAsset"');
        expect(qcfSrc).toContain("getCaptureAssetFields");
        expect(qcfSrc).toContain("ledger.takePhoto");
        expect(qcfSrc).toContain("ledger.uploadLocal");
        expect(qcfSrc).toContain("capturePhotoFromDevice");
    });
});
