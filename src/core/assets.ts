/**
 * Helpers for assets referenced by SiYuan mAsset cells.
 *
 * The kernel returns asset paths such as `assets/siyuan-home/file.png`.
 * Keep URL construction in one place so a path stored in a ledger cannot
 * accidentally turn into an external navigation target.
 */

export interface AssetRef {
    name?: string;
    content?: string;
}

const ASSET_PREFIX = "/assets/";
const DEFAULT_ORIGIN = "http://localhost";

function runtimeOrigin(): string {
    const location = (globalThis as { location?: Location }).location;
    return location?.origin || DEFAULT_ORIGIN;
}

function decodePathFully(path: string): string {
    let decoded = path;
    for (let i = 0; i < 4; i += 1) {
        const next = decodeURIComponent(decoded);
        if (next === decoded) return decoded;
        decoded = next;
    }
    return decoded;
}

/**
 * Resolve a kernel asset path to an URL on the current SiYuan origin.
 *
 * Only `/assets/...` paths and absolute URLs on the supplied origin are
 * accepted. This prevents an mAsset value from becoming an external link or
 * escaping the assets directory through `..` segments.
 */
export function assetHref(path: string, origin = runtimeOrigin()): string {
    if (typeof path !== "string" || path.trim() === "") {
        throw new TypeError("asset path is required");
    }
    if (path.includes("\\")) {
        throw new TypeError("asset path must use URL separators");
    }

    let base: URL;
    try {
        base = new URL(origin);
    } catch {
        throw new TypeError("invalid asset origin");
    }
    const trimmed = path.trim();
    let decodedInput: string;
    try {
        decodedInput = decodePathFully(trimmed);
    } catch {
        throw new TypeError("invalid encoded asset path");
    }
    const inputPath = decodedInput.replace(/^[a-z][a-z\d+.-]*:\/\/[^/]+/i, "").split(/[?#]/, 1)[0];
    if (inputPath.includes("\\") || inputPath.split("/").includes("..")) {
        throw new TypeError("asset path must not traverse parent directories");
    }
    let url: URL;
    try {
        // A kernel path is usually relative (`assets/...`); a leading slash
        // is also accepted for callers that already normalized it.
        url = new URL(trimmed, base);
    } catch {
        throw new TypeError("invalid asset path");
    }

    let decodedPath: string;
    try {
        decodedPath = decodePathFully(url.pathname);
    } catch {
        throw new TypeError("invalid encoded asset path");
    }
    if (url.origin !== base.origin || !url.pathname.startsWith(ASSET_PREFIX) || decodedPath.split("/").includes("..")) {
        throw new TypeError("asset path must be a same-origin /assets/ URL");
    }
    return url.href;
}

/** OCR is offered only for local image attachments, never PDFs or external URLs. */
export function isImageAsset(path: string): boolean {
    try {
        const url = new URL(assetHref(path));
        const filename = decodeURIComponent(url.pathname.split("/").pop() ?? "");
        return /\.(?:png|jpe?g|gif|webp|bmp|tiff?|heic|heif)$/i.test(filename);
    } catch {
        return false;
    }
}

/** The kernel identifies notebook-scoped asset references with the `box` query. */
export function isEncryptedNotebookAsset(path: string, notebooks: readonly { id: string; encrypted?: boolean }[]): boolean {
    try {
        const boxID = new URL(assetHref(path)).searchParams.get("box")?.trim();
        return !!boxID && notebooks.some((notebook) => notebook.id === boxID && notebook.encrypted === true);
    } catch {
        return false;
    }
}

/** Return a safe leaf filename for the browser download attribute. */
export function safeDownloadName(name?: string, fallback = "attachment"): string {
    const leaf = String(name ?? "").split(/[\\/]/).pop() ?? "";
    const clean = leaf
        .replace(/[\u0000-\u001f\u007f]/g, "_")
        .replace(/[<>:"|?*]/g, "_")
        .replace(/\s+/g, " ")
        .trim();
    if (clean && clean !== "." && clean !== "..") return clean.slice(0, 180);

    const fallbackLeaf = String(fallback).split(/[\\/]/).pop() ?? "attachment";
    const safeFallback = fallbackLeaf
        .replace(/[\u0000-\u001f\u007f]/g, "_")
        .replace(/[<>:"|?*]/g, "_")
        .trim();
    return (safeFallback && safeFallback !== "." && safeFallback !== ".." ? safeFallback : "attachment").slice(0, 180);
}

export interface DownloadAssetOptions {
    origin?: string;
    fetchImpl?: typeof fetch;
    documentRef?: Document;
    /** 外部取消信号；下载超时默认 15 秒，避免附件请求永久占用界面状态。 */
    signal?: AbortSignal;
    timeoutMs?: number;
}

/** Fetch an asset and trigger a browser download using its original name. */
export async function downloadAsset(asset: AssetRef, options: DownloadAssetOptions = {}): Promise<void> {
    const href = assetHref(asset?.content ?? "", options.origin);
    const fetchImpl = options.fetchImpl ?? globalThis.fetch;
    if (typeof fetchImpl !== "function") throw new Error("asset download requires fetch");

    const controller = new AbortController();
    let abortListener: (() => void) | undefined;
    if (options.signal) {
        abortListener = () => controller.abort();
        if (options.signal.aborted) controller.abort();
        else options.signal.addEventListener("abort", abortListener, { once: true });
    }
    const timer = setTimeout(() => controller.abort(), Math.max(1, options.timeoutMs ?? 15_000));
    let response: Response;
    try {
        response = await fetchImpl(href, { credentials: "same-origin", signal: controller.signal });
    } finally {
        clearTimeout(timer);
        if (options.signal && abortListener) options.signal.removeEventListener("abort", abortListener);
    }
    if (response.status === 401 || response.status === 403) throw new Error("登录状态已失效，请重新登录后重试");
    if (!response.ok) throw new Error(`asset download failed: HTTP ${response.status}`);
    const blob = await response.blob();
    const documentRef = options.documentRef ?? (globalThis as { document?: Document }).document;
    if (!documentRef) throw new Error("asset download requires a browser document");

    const objectUrl = URL.createObjectURL(blob);
    try {
        const anchor = documentRef.createElement("a");
        anchor.href = objectUrl;
        anchor.download = safeDownloadName(asset.name);
        anchor.style.display = "none";
        (documentRef.body ?? documentRef.documentElement).appendChild(anchor);
        anchor.click();
        anchor.remove();
    } finally {
        setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
    }
}

/** 全域附件限额：单文件 10 MB、单字段最多 20 个；车辆专属照片维持 5 MB 更严限制。 */
export const ATTACHMENT_MAX_FILE_BYTES = 10 * 1024 * 1024;
export const ATTACHMENT_MAX_COUNT = 20;
export const ATTACHMENT_MAX_FILE_COUNT = ATTACHMENT_MAX_COUNT;
export const VEHICLE_PHOTO_MAX_BYTES = 5 * 1024 * 1024;
export const AVATAR_MAX_FILE_BYTES = 10 * 1024 * 1024;

export type AttachmentRejectReason = "type" | "size" | "count";

export interface AttachmentValidationResult<T> {
    accepted: T[];
    rejected: Array<{file: T; reason: AttachmentRejectReason}>;
}

function filenameOf(path: string): string {
    try {
        const url = new URL(assetHref(path));
        return decodeURIComponent(url.pathname.split("/").pop() ?? "");
    } catch {
        return String(path ?? "").split(/[?#]/, 1)[0]?.split(/[\\/]/).pop() ?? "";
    }
}

/** 仅本地 /assets/ PDF 资源可作为 PDF 预览目标；未知类型不提供预览。 */
export function isPdfAsset(path: string): boolean {
    if (typeof path !== "string" || !path.trim()) return false;
    try {
        assetHref(path);
    } catch {
        return false;
    }
    return /\.pdf$/i.test(filenameOf(path));
}

export function isPreviewableAttachment(path: string): boolean {
    return isImageAsset(path) || isPdfAsset(path);
}

/** PDF 预览安全 URL：同源 /assets/ + 关闭内置工具栏（避免嵌入脚本/外链导航面） */
export function pdfPreviewHref(path: string, origin = runtimeOrigin()): string {
    if (!isPdfAsset(path)) throw new TypeError("pdf asset path is required");
    return `${assetHref(path, origin)}#toolbar=0&navpanes=0&view=FitH`;
}

function fileLooksImage(file: {name?: string; type?: string}): boolean {
    const type = String(file?.type ?? "").toLowerCase();
    const name = String(file?.name ?? "");
    return type.startsWith("image/") || /\.(?:png|jpe?g|gif|webp|bmp|tiff?|heic|heif)$/i.test(name);
}

function fileLooksPdf(file: {name?: string; type?: string}): boolean {
    const type = String(file?.type ?? "").toLowerCase();
    const name = String(file?.name ?? "");
    return type === "application/pdf" || /\.pdf$/i.test(name);
}

export function isAllowedAttachmentFile(
    file: {name?: string; type?: string},
    options: {imagesOnly?: boolean} = {},
): boolean {
    if (fileLooksImage(file)) return true;
    return options.imagesOnly ? false : fileLooksPdf(file);
}

/**
 * 全域附件选择校验：类型（仅图片/PDF；车辆照片仅图片）、单文件大小、单字段数量上限。
 * 违规文件进入 rejected 并保留原因，调用点据此显示统一提示；不会静默吞掉超限文件。
 */
export function validateAttachmentFiles<T extends {name?: string; type?: string; size?: number}>(
    files: readonly T[],
    options: {existingCount?: number; maxCount?: number; maxFileBytes?: number; imagesOnly?: boolean} = {},
): AttachmentValidationResult<T> {
    const maxCount = options.maxCount ?? ATTACHMENT_MAX_COUNT;
    const maxFileBytes = options.maxFileBytes ?? ATTACHMENT_MAX_FILE_BYTES;
    const existingCount = Math.max(0, Number(options.existingCount) || 0);
    const accepted: T[] = [];
    const rejected: Array<{file: T; reason: AttachmentRejectReason}> = [];
    let total = existingCount;
    for (const file of files) {
        if (!isAllowedAttachmentFile(file, {imagesOnly: options.imagesOnly})) {
            rejected.push({file, reason: "type"});
            continue;
        }
        const size = Number(file?.size);
        if (!Number.isFinite(size) || size <= 0 || size > maxFileBytes) {
            rejected.push({file, reason: "size"});
            continue;
        }
        if (total >= maxCount) {
            rejected.push({file, reason: "count"});
            continue;
        }
        total += 1;
        accepted.push(file);
    }
    return {accepted, rejected};
}

export function attachmentRejectMessageKey(reason: AttachmentRejectReason): string {
    if (reason === "type") return "attachment.rejectedType";
    if (reason === "size") return "attachment.rejectedSize";
    return "attachment.rejectedCount";
}

/**
 * 将拍摄或选取的图片压缩至 ≤300KB（Mobile Spec v1 证件拍照留存轻量规范）
 */
export async function compressImageTo300KB(file: File): Promise<File> {
    if (file.size <= 300 * 1024) return file;
    if (typeof document === "undefined" || !file.type.startsWith("image/")) return file;

    return new Promise((resolve) => {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
            URL.revokeObjectURL(url);
            let width = img.width;
            let height = img.height;
            const maxDim = 1600;
            if (width > maxDim || height > maxDim) {
                if (width > height) {
                    height = Math.round((height * maxDim) / width);
                    width = maxDim;
                } else {
                    width = Math.round((width * maxDim) / height);
                    height = maxDim;
                }
            }

            const canvas = document.createElement("canvas");
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext("2d");
            if (!ctx) {
                resolve(file);
                return;
            }
            ctx.drawImage(img, 0, 0, width, height);

            let quality = 0.82;
            const tryCompress = (q: number) => {
                canvas.toBlob((blob) => {
                    if (!blob) {
                        resolve(file);
                        return;
                    }
                    if (blob.size <= 300 * 1024 || q <= 0.4) {
                        const newName = file.name.replace(/\.[^.]+$/, "") + ".jpg";
                        const compressedFile = new File([blob], newName, { type: "image/jpeg" });
                        resolve(compressedFile);
                    } else {
                        tryCompress(q - 0.15);
                    }
                }, "image/jpeg", q);
            };

            tryCompress(quality);
        };
        img.onerror = () => {
            URL.revokeObjectURL(url);
            resolve(file);
        };
        img.src = url;
    });
}
