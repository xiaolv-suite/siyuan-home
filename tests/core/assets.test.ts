import { describe, expect, it, vi } from "vitest";
import {
    assetHref,
    downloadAsset,
    isEncryptedNotebookAsset,
    isImageAsset,
    safeDownloadName,
    compressImageTo300KB,
    isPdfAsset,
    isPreviewableAttachment,
    pdfPreviewHref,
    isAllowedAttachmentFile,
    validateAttachmentFiles,
    attachmentRejectMessageKey,
    ATTACHMENT_MAX_FILE_BYTES,
    ATTACHMENT_MAX_COUNT,
    VEHICLE_PHOTO_MAX_BYTES,
} from "@/core/assets";

describe("assetHref", () => {
    it("resolves kernel relative paths on the supplied origin", () => {
        expect(assetHref("assets/siyuan-home/id-front.png", "https://notes.example/"))
            .toBe("https://notes.example/assets/siyuan-home/id-front.png");
        expect(assetHref("/assets/siyuan-home/护照.pdf", "https://notes.example/"))
            .toBe("https://notes.example/assets/siyuan-home/%E6%8A%A4%E7%85%A7.pdf");
    });

    it("rejects external, non-assets, and traversal paths", () => {
        expect(() => assetHref("https://evil.example/file.png", "https://notes.example/")).toThrow(/same-origin/);
        expect(() => assetHref("/api/file/get", "https://notes.example/")).toThrow(/same-origin/);
        expect(() => assetHref("assets/../secret.txt", "https://notes.example/")).toThrow(/traverse/);
        expect(() => assetHref("assets/siyuan-home/%2e%2e/secret.txt", "https://notes.example/")).toThrow(/traverse/);
        expect(() => assetHref("assets/siyuan-home/%252e%252e/secret.txt", "https://notes.example/")).toThrow(/traverse/);
        expect(() => assetHref("assets/siyuan-home/%5csecret.txt", "https://notes.example/")).toThrow(/traverse/);
        expect(() => assetHref("assets\\siyuan-home\\file.png", "https://notes.example/")).toThrow(/separators/);
    });
});

describe("safeDownloadName", () => {
    it("keeps a filename leaf and removes unsafe characters", () => {
        expect(safeDownloadName("/assets/siyuan-home/身份证:正面?.png")).toBe("身份证_正面_.png");
        expect(safeDownloadName("../")).toBe("attachment");
        expect(safeDownloadName("", "证件副本.pdf")).toBe("证件副本.pdf");
    });
});

describe("isImageAsset", () => {
    it("accepts local image formats and rejects PDFs, traversal, and external URLs", () => {
        expect(isImageAsset("assets/siyuan-home/id-front.png")).toBe(true);
        expect(isImageAsset("/assets/siyuan-home/护照.HEIC?box=nb-1")).toBe(true);
        expect(isImageAsset("assets/siyuan-home/scan.pdf")).toBe(false);
        expect(isImageAsset("assets/../outside.png")).toBe(false);
        expect(isImageAsset("https://outside.example/photo.png")).toBe(false);
    });
});

describe("attachment limits and PDF preview safety", () => {
    it("recognizes only same-origin /assets/ PDFs and builds a toolbar-free preview URL", () => {
        expect(isPdfAsset("assets/siyuan-home/护照.pdf?box=nb-1")).toBe(true);
        expect(isPdfAsset("assets/siyuan-home/scan.PDF")).toBe(true);
        expect(isPdfAsset("assets/siyuan-home/photo.png")).toBe(false);
        expect(isPdfAsset("https://evil.example/a.pdf")).toBe(false);
        expect(isPdfAsset("assets/../escape.pdf")).toBe(false);
        expect(isPreviewableAttachment("assets/siyuan-home/photo.png")).toBe(true);
        expect(isPreviewableAttachment("assets/siyuan-home/notes.md")).toBe(false);
        expect(pdfPreviewHref("assets/siyuan-home/a.pdf", "https://notes.example/"))
            .toBe("https://notes.example/assets/siyuan-home/a.pdf#toolbar=0&navpanes=0&view=FitH");
        expect(() => pdfPreviewHref("assets/siyuan-home/a.png", "https://notes.example/")).toThrow(/pdf asset/);
    });

    it("accepts only image/PDF files, honoring the vehicle photo images-only rule", () => {
        expect(isAllowedAttachmentFile({ name: "id.png", type: "image/png" })).toBe(true);
        expect(isAllowedAttachmentFile({ name: "scan.pdf", type: "application/pdf" })).toBe(true);
        expect(isAllowedAttachmentFile({ name: "notes.txt", type: "text/plain" })).toBe(false);
        expect(isAllowedAttachmentFile({ name: "scan.pdf", type: "application/pdf" }, { imagesOnly: true })).toBe(false);
        expect(isAllowedAttachmentFile({ name: "car.jpg", type: "image/jpeg" }, { imagesOnly: true })).toBe(true);
    });

    it("enforces per-file size, count ceiling, and keeps rejected reasons", () => {
        const ok = { name: "a.png", type: "image/png", size: 1024 };
        const huge = { name: "b.png", type: "image/png", size: ATTACHMENT_MAX_FILE_BYTES + 1 };
        const zero = { name: "c.png", type: "image/png", size: 0 };
        const badType = { name: "d.exe", type: "application/octet-stream", size: 10 };
        const result = validateAttachmentFiles([ok, huge, zero, badType]);
        expect(result.accepted).toEqual([ok]);
        expect(result.rejected.map((r) => r.reason)).toEqual(["size", "size", "type"]);
        expect(result.rejected.map((r) => attachmentRejectMessageKey(r.reason)))
            .toEqual(["attachment.rejectedSize", "attachment.rejectedSize", "attachment.rejectedType"]);

        const capped = validateAttachmentFiles([ok, ok, ok], { existingCount: ATTACHMENT_MAX_COUNT - 1 });
        expect(capped.accepted).toHaveLength(1);
        expect(capped.rejected.map((r) => r.reason)).toEqual(["count", "count"]);
        expect(attachmentRejectMessageKey("count")).toBe("attachment.rejectedCount");

        const vehicle = validateAttachmentFiles(
            [{ name: "car.jpg", type: "image/jpeg", size: VEHICLE_PHOTO_MAX_BYTES + 1 }],
            { maxFileBytes: VEHICLE_PHOTO_MAX_BYTES, imagesOnly: true },
        );
        expect(vehicle.accepted).toHaveLength(0);
        expect(vehicle.rejected[0].reason).toBe("size");
    });
});

describe("isEncryptedNotebookAsset", () => {
    it("recognizes encrypted notebook asset references", () => {
        const notebooks = [{ id: "private-box", encrypted: true }, { id: "open-box", encrypted: false }];
        expect(isEncryptedNotebookAsset("assets/private.png?box=private-box", notebooks)).toBe(true);
        expect(isEncryptedNotebookAsset("assets/open.png?box=open-box", notebooks)).toBe(false);
        expect(isEncryptedNotebookAsset("assets/plain.png", notebooks)).toBe(false);
    });
});

describe("downloadAsset", () => {
    it("fetches a same-origin asset and clicks a named download link", async () => {
        const click = vi.fn();
        const remove = vi.fn();
        const anchor = { href: "", download: "", style: {}, click, remove } as unknown as HTMLAnchorElement;
        const appendChild = vi.fn();
        const documentRef = {
            body: { appendChild },
            createElement: vi.fn(() => anchor),
        } as unknown as Document;
        const fetchImpl = vi.fn(async () => new Response("pdf", { status: 200 })) as unknown as typeof fetch;
        const createObjectURL = vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:asset");
        const revokeObjectURL = vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => undefined);

        await downloadAsset(
            { name: "护照.pdf", content: "assets/siyuan-home/passport.pdf" },
            { origin: "https://notes.example/", fetchImpl, documentRef },
        );
        await new Promise((r) => setTimeout(r, 0));

        expect(fetchImpl).toHaveBeenCalledWith("https://notes.example/assets/siyuan-home/passport.pdf", {
            credentials: "same-origin", signal: expect.any(AbortSignal),
        });
        expect(anchor.href).toBe("blob:asset");
        expect(anchor.download).toBe("护照.pdf");
        expect(appendChild).toHaveBeenCalledWith(anchor);
        expect(click).toHaveBeenCalledOnce();
        expect(remove).toHaveBeenCalledOnce();
        expect(revokeObjectURL).toHaveBeenCalledWith("blob:asset");
        createObjectURL.mockRestore();
        revokeObjectURL.mockRestore();
    });

    it("reports a failed HTTP response", async () => {
        const fetchImpl = vi.fn(async () => new Response("missing", { status: 404 })) as unknown as typeof fetch;
        await expect(downloadAsset(
            { name: "missing.pdf", content: "assets/siyuan-home/missing.pdf" },
            { origin: "https://notes.example/", fetchImpl },
        )).rejects.toThrow("HTTP 404");
    });

    it("超时后中止底层 fetch 并抛出 LvFetchTimeoutError", async () => {
        const fetchImpl = vi.fn((_url: RequestInfo | URL, init?: RequestInit) => new Promise<Response>((_resolve, reject) => {
            init?.signal?.addEventListener("abort", () => {
                const err = new Error("aborted");
                err.name = "AbortError";
                reject(err);
            });
        })) as unknown as typeof fetch;
        await expect(downloadAsset(
            { name: "slow.pdf", content: "assets/siyuan-home/slow.pdf" },
            { origin: "https://notes.example/", fetchImpl, timeoutMs: 5 },
        )).rejects.toMatchObject({ name: "LvFetchTimeoutError" });
    });

    it("compressImageTo300KB 在文件小于等于 300KB 时原样返回", async () => {
        const smallFile = new File(["dummy content"], "cert.png", { type: "image/png" });
        const res = await compressImageTo300KB(smallFile);
        expect(res).toBe(smallFile);
    });
});
