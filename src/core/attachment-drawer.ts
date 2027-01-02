/**
 * 台账详情抽屉附件预览、下载、思源OCR识别与文件上传引擎（解耦抽取自 ledger.svelte，促进大文件瘦身）
 */

import { safeCopyText } from "@/libs/core/lv-window-bus";
import { formatUserKernelError } from "@/core/siyuan-transport";
const esc = (v) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
import { assetHref, downloadAsset, isImageAsset, isPdfAsset, pdfPreviewHref, isEncryptedNotebookAsset, compressImageTo300KB, validateAttachmentFiles, attachmentRejectMessageKey, VEHICLE_PHOTO_MAX_BYTES } from "./assets";
import { capturePhotoFromDevice } from "./camera-capture";
import { bindDialogA11y } from "./dialog-a11y";
import { getOCRConfig, getImageOCRText, recognizeAsset, isKernelError, isRequestAborted, setCellResilient, uploadAsset, assertAssetUploadTargetAcceptsWrite } from "./siyuan";
import { isEncryptedNotebookError, encryptedNotebookBlockedMessage } from "./encrypted-notebook";
import { confirm } from "@/libs/dialog";
import { ensureLvAiThinkingReady, lvLaunchpad, mountLvAiThinkingCard } from "@/libs/lv-notice-kit";
import { uiIcon } from "@/ui/icons";

const mk = (t: string, c = "", s = "") => {
    const el = document.createElement(t);
    if (c) el.className = c;
    if (s) el.textContent = s;
    return el;
};
const errMsg = (e: unknown) => (formatUserKernelError(e));

function tr(t: ((k: string) => string) | undefined, key: string, fallback: string): string {
    try {
        const value = typeof t === "function" ? t(key) : "";
        return typeof value === "string" && value && value !== key ? value : fallback;
    } catch {
        return fallback;
    }
}

export interface AttachmentDrawerSectionOptions {
    body: HTMLElement;
    assetCols: any[];
    ref: { avId?: string; columns?: Record<string, string> };
    row: any;
    active: string;
    plugin?: any;
    t: (k: string) => string;
    DialogCls: any;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    onUploadSuccess?: () => Promise<void>;
}

export function renderAttachmentDrawerSection(options: AttachmentDrawerSectionOptions): void {
    if (typeof document === "undefined") return;
    const { body, assetCols, ref, row, active, plugin, t, DialogCls, showMessageFn, onUploadSuccess } = options;
    if (!ref.columns) return;

    const colLabel = (col: any) => (t(`field.${col.key}`) !== `field.${col.key}` ? t(`field.${col.key}`) : col.name || col.key);

    function showOCRGuide() {
        const guide = new DialogCls({
            title: t("ledger.ocrSetupTitle"),
            content: `<div class="b3-dialog__content b3-dialog__content--wrap lv-dialog-scroll-body"><p>${t("ledger.ocrSetupIntro")}</p><ol><li>${t("ledger.ocrSetupStep1")}</li><li>${t("ledger.ocrSetupStep2")}</li><li>${t("ledger.ocrSetupStep3")}</li></ol><p>${t("ledger.ocrSetupStorage")}</p><p>${t("ledger.ocrSetupAI")}</p></div><div class="b3-dialog__action"><button class="b3-button b3-button--cancel" id="lv-ocr-guide-close">${t("close")}</button></div>`,
            width: "min(460px, 94vw)",
        });
        guide.element.querySelector("#lv-ocr-guide-close")?.addEventListener("click", () => guide.destroy());
        bindDialogA11y({ dlg: guide });
    }

    function showOCRText(fileName: string, text: string, onRerun?: () => void) {
        const result = new DialogCls({
            title: t("ledger.ocrResultTitle"),
            content: `<div class="b3-dialog__content b3-dialog__content--wrap lv-dialog-col"><div class="ft__on-surface fn__break-word" id="lv-ocr-result-name"></div><textarea id="lv-ocr-result-text" aria-label="${t("ledger.ocrResultTitle")}" class="b3-text-field fn__block" readonly></textarea><div class="ft__on-surface" style="font-size:12px">${t("ledger.ocrResultStored")}</div></div><div class="b3-dialog__action"><button class="b3-button b3-button--cancel" id="lv-ocr-close">${t("close")}</button><span class="fn__flex-1"></span><button class="b3-button b3-button--outline" id="lv-ocr-rerun">${t("ledger.ocrRerun")}</button><button class="b3-button" id="lv-ocr-copy" ${text ? "" : "disabled"}>${t("ledger.ocrCopy")}</button></div>`,
            width: "min(520px, 94vw)",
        });
        const nameEl = result.element.querySelector("#lv-ocr-result-name") as HTMLElement | null;
        if (nameEl) nameEl.textContent = fileName;
        const textEl = result.element.querySelector("#lv-ocr-result-text") as HTMLTextAreaElement | null;
        if (textEl) textEl.value = text || t("ledger.ocrNoText");

        result.element.querySelector("#lv-ocr-close")?.addEventListener("click", () => result.destroy());
        bindDialogA11y({ dlg: result });
        result.element.querySelector("#lv-ocr-copy")?.addEventListener("click", async () => {
            try {
                if (!(await safeCopyText(text))) throw new Error("clipboard unavailable");
                showMessageFn(t("ledger.ocrCopyDone"), 2500, "info");
            } catch {
                showMessageFn(t("ledger.ocrCopyFailed"), 4000, "error");
            }
        });
        if (onRerun) {
            result.element.querySelector("#lv-ocr-rerun")?.addEventListener("click", () => {
                result.destroy();
                onRerun();
            });
        }
    }

    async function recognizeImage(path: string, fileName: string, button: HTMLButtonElement, ocrHost?: HTMLElement | null) {
        const previousLabel = button.textContent;
        button.disabled = true;
        try {
            const config = await getOCRConfig();
            const provider = config?.config?.provider;
            const providerState = config?.providers?.find((item) => item.id === provider);
            if (!providerState?.available) {
                showOCRGuide();
                return;
            }
            if (provider === "ai") {
                const model = config.config.aiModelId
                    ? config.aiModels?.find((item) => item.id === config.config.aiModelId)
                    : undefined;
                if (!model) {
                    showOCRGuide();
                    return;
                }
                await new Promise<void>((resolve) => {
                    confirm(
                        t("ledger.ocrAIConfirmTitle"),
                        t("ledger.ocrAIConfirmBody")
                            .replace("${provider}", provider || "AI")
                            .replace("${model}", model.name || model.id || provider || "AI")
                            .replace("${engine}", model.name || provider || "AI"),
                        async () => {
                            try {
                                await runRecognition();
                            } finally {
                                resolve();
                            }
                        },
                        () => {
                            resolve();
                        }
                    );
                });
            } else if (provider === "tesseract" || provider === "paddleocr") {
                await runRecognition();
            } else {
                showOCRGuide();
            }
        } catch (error) {
            if (isEncryptedNotebookError(error)) showMessageFn(encryptedNotebookBlockedMessage(error.notebookName, t), 6000, "error");
            else if (isKernelError(error)) showOCRGuide();
            else showMessageFn(t("ledger.ocrConfigFailed").replace("${msg}", errMsg(error)), 7000, "error");
        } finally {
            button.disabled = false;
            button.textContent = previousLabel;
        }

        async function runRecognition() {
            button.disabled = true;
            button.textContent = t("ledger.ocrRunning");
            if (ocrHost) ocrHost.style.display = "block";
            await ensureLvAiThinkingReady();
            const thinking = mountLvAiThinkingCard(ocrHost ?? body, {
                scenario: "doc-judge",
                stages: [
                    { afterSec: 0, text: "正在将图片发送至思源 OCR 识别引擎…", icon: "🔍" },
                    { afterSec: 3, text: "正在识别图片中的文字与版面结构…", icon: "🖼️" },
                    { afterSec: 8, text: "正在整理识别文本与缓存索引…", icon: "📝" },
                    { afterSec: 16, text: "图片内容较多，仍在持续识别中…", icon: "⏳" },
                ],
                title: fileName ? `OCR 识别 · ${fileName}` : "图片 OCR 识别",
                compact: true,
                cancelLabel: "⏹ 取消识别",
                replaceContent: Boolean(ocrHost),
                onCancel: () => {
                    thinking.done();
                    if (ocrHost) ocrHost.style.display = "none";
                    button.disabled = false;
                    button.textContent = previousLabel;
                },
            });
            try {
                const result = await recognizeAsset(path, { signal: thinking.signal, timeoutMs: 60_000 });
                if (thinking.aborted) return;
                thinking.done();
                if (ocrHost) ocrHost.style.display = "none";
                showOCRText(fileName, result.text, () => { void recognizeImage(path, fileName, button, ocrHost); });
            } catch (error) {
                if (thinking.aborted || isRequestAborted(error)) {
                    showMessageFn(tr(t, "ledger.ocrCancelled", "已取消图片 OCR 识别"), 2000, "info");
                    return;
                }
                if (isEncryptedNotebookError(error)) {
                    showMessageFn(encryptedNotebookBlockedMessage(error.notebookName, t), 6000, "error");
                    return;
                }
                showMessageFn(t("ledger.ocrFailed").replace("${msg}", errMsg(error)), 7000, "error");
            } finally {
                thinking.done();
                if (ocrHost) ocrHost.style.display = "none";
                button.disabled = false;
                button.textContent = previousLabel;
            }
        }
    }

    for (const attCol of assetCols) {
        const attKeyID = ref.columns[attCol.key];
        if (!attKeyID) continue;

        const isVeh = active === "vehicles";
        body.appendChild(mk("div", isVeh ? "ft__on-surface lv-dialog-sec-head lv-detail-wide" : "ft__on-surface lv-dialog-sec-head", colLabel(attCol)));

        const existing = (row.cells[attKeyID]?.mAsset ?? []) as { name?: string; content?: string }[];
        for (const f of existing) {
            const line = mk("div", isVeh ? "lv-att-row lv-detail-wide" : "lv-att-row");
            let ocrHost: HTMLElement | null = null;
            if (f.content && isImageAsset(f.content)) {
                try {
                    const thumb = document.createElement("img");
                    thumb.src = assetHref(f.content);
                    thumb.alt = f.name ?? "";
                    thumb.style.cssText = "width:36px;height:36px;object-fit:cover;border-radius:6px;flex:none;";
                    line.appendChild(thumb);
                } catch { /* soft */ }
            }
            const name = mk("span", "lv-att-name");
            name.innerHTML = `${uiIcon("paperclip", "", 13)} <span> ${esc(f.name ?? f.content ?? "?")}</span>`;
            line.appendChild(name);

            if (f.content) {
                const pdf = isPdfAsset(f.content);
                if (isImageAsset(f.content) || pdf) {
                    try {
                        const preview = mk("a", "b3-button b3-button--text lv-att-btn", t("ledger.previewAttachment")) as HTMLAnchorElement;
                        preview.href = pdf ? pdfPreviewHref(f.content) : assetHref(f.content);
                        preview.target = "_blank";
                        preview.rel = "noopener noreferrer";
                        preview.setAttribute("referrerpolicy", "no-referrer");
                        preview.dataset.xlcAttachmentPreview = pdf ? "pdf" : "image";
                        line.appendChild(preview);
                    } catch {
                        /* safe */
                    }
                }

                const download = mk("button", "b3-button b3-button--text lv-att-btn", t("ledger.downloadAttachment")) as HTMLButtonElement;
                download.onclick = async () => {
                    download.disabled = true;
                    try {
                        await downloadAsset(f);
                    } catch (e) {
                        showMessageFn(t("ledger.downloadFailed").replace("${msg}", errMsg(e)), 6000, "error");
                    } finally {
                        download.disabled = false;
                    }
                };
                line.appendChild(download);

                const w = typeof window !== "undefined" ? (window as any) : {};
                if (isImageAsset(f.content) && isEncryptedNotebookAsset(f.content, w.siyuan?.notebooks ?? [])) {
                    const encryptedHint = document.createElement("span");
                    encryptedHint.className = "ft__on-surface lv-att-btn";
                    encryptedHint.textContent = t("ledger.ocrEncrypted");
                    line.appendChild(encryptedHint);
                } else if (isImageAsset(f.content)) {
                    ocrHost = mk("div", isVeh ? "lv-att-ocr-host lv-detail-wide" : "lv-att-ocr-host");
                    ocrHost.style.display = "none";
                    const ocr = document.createElement("button");
                    ocr.type = "button";
                    ocr.className = "b3-button b3-button--text lv-att-btn";
                    ocr.textContent = t("ledger.ocrOpen");
                    ocr.onclick = async () => {
                        ocr.disabled = true;
                        try {
                            const text = await getImageOCRText(f.content!);
                            if (text) showOCRText(f.name ?? f.content!, text, () => { void recognizeImage(f.content!, f.name ?? f.content!, ocr, ocrHost); });
                            else await recognizeImage(f.content!, f.name ?? f.content!, ocr, ocrHost);
                        } catch (error) {
                            if (isKernelError(error)) showOCRGuide();
                            else showMessageFn(t("ledger.ocrConfigFailed").replace("${msg}", errMsg(error)), 7000, "error");
                        } finally {
                            ocr.disabled = false;
                        }
                    };
                    line.appendChild(ocr);
                }
            }
            body.appendChild(line);
            if (ocrHost) body.appendChild(ocrHost);
        }

        if (existing.length === 0) {
            const none = document.createElement("div");
            none.className = active === "vehicles" ? "ft__on-surface lv-att-none lv-detail-wide" : "ft__on-surface lv-att-none";
            none.textContent = t("ledger.noAttachments");
            body.appendChild(none);
        }

        const isGuest = Boolean(plugin?.runtime?.guestModeActive);
        const uploadBtn = document.createElement("button");
        uploadBtn.type = "button";
        uploadBtn.className = `b3-button b3-button--outline lv-att-upload-btn${active === "vehicles" ? " lv-detail-wide" : ""}`;
        uploadBtn.textContent = t("ledger.upload");
        if (isGuest) {
            uploadBtn.disabled = true;
            uploadBtn.title = t("guest.writeBlocked");
        }

        const fileInput = document.createElement("input");
        fileInput.type = "file";
        fileInput.accept = active === "vehicles" && attCol.key === "attachments" ? "image/*" : "image/*,.pdf";
        fileInput.multiple = attCol.key === "attachments";
        if (active === "certs" && attCol.key !== "attachments") fileInput.setAttribute("capture", "environment");
        fileInput.style.display = "none";
        uploadBtn.onclick = () => {
            if (plugin?.runtime?.guestModeActive) {
                showMessageFn(t("guest.writeBlocked"), 3500, "info");
                return;
            }
            fileInput.click();
        };

        fileInput.onchange = async () => {
            let files = Array.from(fileInput.files ?? []);
            if (files.length === 0) return;
            if (active === "vehicles" && attCol.key === "attachments") {
                const checked = validateAttachmentFiles(files, {
                    imagesOnly: true,
                    maxCount: 1,
                    maxFileBytes: VEHICLE_PHOTO_MAX_BYTES,
                });
                if (checked.rejected.length > 0) showMessageFn(t("vehicle.photoInvalid"), 4500, "error");
                files = checked.accepted;
            } else {
                const checked = validateAttachmentFiles(files, {existingCount: existing.length});
                if (checked.rejected.length > 0) {
                    showMessageFn(
                        t("ledger.uploadFailed").replace("${msg}", t(attachmentRejectMessageKey(checked.rejected[0]!.reason))),
                        5000,
                        "error",
                    );
                }
                files = checked.accepted;
            }
            if (files.length === 0) return;
            uploadBtn.disabled = true;
            const failed: string[] = [];
            try {
                await assertAssetUploadTargetAcceptsWrite(plugin, ref as {avId?: string; docId?: string});
            } catch (e) {
                uploadBtn.disabled = false;
                if (isEncryptedNotebookError(e)) showMessageFn(encryptedNotebookBlockedMessage(e.notebookName, t), 6000, "error");
                else showMessageFn(t("ledger.saveFailed").replace("${msg}", errMsg(e)), 6000, "error");
                return;
            }
            try {
                const appended = [...existing];
                for (const f of files) {
                    try {
                        const { name, path } = await uploadAsset(f, "/assets/siyuan-home/", {
                            idempotencyKey: `ledger:detail-asset:${row.itemID}:${attCol.key}:${f.name}:${f.size}`,
                            retries: 1,
                        });
                        appended.push({ name, content: path });
                    } catch (e) {
                        failed.push(`${f.name}: ${errMsg(e)}`);
                    }
                }
                if (appended.length !== existing.length) {
                    try {
                        await setCellResilient({
                            avID: ref.avId!,
                            keyID: attKeyID,
                            itemID: row.itemID,
                            value: { type: "mAsset", mAsset: appended },
                            plugin,
                            moduleId: active,
                            colKey: attCol.key,
                            ref,
                            schemaCol: attCol,
                            requestOptions: {
                                idempotencyKey: `ledger:detail-asset-cell:${row.itemID}:${attCol.key}:${appended.map((asset) => asset.content).join("|")}`,
                                retries: 1,
                            },
                        });
                        const msg = failed.length ? t("ledger.uploadFailed").replace("${msg}", failed.join("; ")) : t("ledger.uploadDone");
                        showMessageFn(msg, 5000, failed.length ? "error" : "info");
                        if (onUploadSuccess) await onUploadSuccess();
                    } catch (e) {
                        showMessageFn(t("ledger.saveFailed").replace("${msg}", errMsg(e)), 6000, "error");
                    }
                }
            } finally {
                uploadBtn.disabled = false;
            }
        };

        body.appendChild(uploadBtn);

        // 全台账模块（实物资产/囤货/药品/车辆/证件等）统一支持：直接唤起相机拍照（桌面端走 getUserMedia 取景，无摄像头自动回退本地上传）并智能压缩 ≤300KB
        const cameraBtn = document.createElement("button");
        cameraBtn.type = "button";
        cameraBtn.className = `b3-button b3-button--outline lv-att-camera-btn${active === "vehicles" ? " lv-detail-wide" : ""}`;
        const defaultCameraLabel = `📷 ${t("certs.capturePhoto") || "拍照留存"}`;
        cameraBtn.textContent = defaultCameraLabel;
        if (isGuest) {
            cameraBtn.disabled = true;
            cameraBtn.title = t("guest.writeBlocked");
        }

        const cameraInput = document.createElement("input");
        cameraInput.type = "file";
        cameraInput.accept = "image/*";
        cameraInput.setAttribute("capture", "environment");
        cameraInput.style.display = "none";

        const processCapturedFile = async (rawFile: File) => {
            const vehiclePhoto = active === "vehicles" && attCol.key === "attachments";
            const checked = validateAttachmentFiles([rawFile], {
                imagesOnly: true,
                maxCount: 1,
                maxFileBytes: vehiclePhoto ? VEHICLE_PHOTO_MAX_BYTES : undefined,
            });
            if (checked.rejected.length > 0) {
                if (vehiclePhoto) showMessageFn(t("vehicle.photoInvalid"), 4500, "error");
                else showMessageFn(t("ledger.uploadFailed").replace("${msg}", t(attachmentRejectMessageKey(checked.rejected[0]!.reason))), 5000, "error");
                return;
            }
            cameraBtn.disabled = true;
            cameraBtn.textContent = `⏳ ${t("certs.compressing") || "压缩处理中..."}`;
            try {
                try {
                    await assertAssetUploadTargetAcceptsWrite(plugin, ref as {avId?: string; docId?: string});
                } catch (e) {
                    if (isEncryptedNotebookError(e)) showMessageFn(encryptedNotebookBlockedMessage(e.notebookName, t), 6000, "error");
                    else showMessageFn(t("ledger.saveFailed").replace("${msg}", errMsg(e)), 6000, "error");
                    return;
                }
                let targetFile = rawFile;
                let isCompressed = false;
                try {
                    const compressed = await compressImageTo300KB(rawFile);
                    if (compressed) {
                        targetFile = compressed;
                        isCompressed = true;
                    }
                } catch {
                    targetFile = rawFile;
                }
                cameraBtn.textContent = `☁️ ${t("certs.uploading") || "上传保存中..."}`;
                const { name, path } = await uploadAsset(targetFile, "/assets/siyuan-home/", {
                    idempotencyKey: `ledger:detail-photo:${row.itemID}:${attCol.key}:${targetFile.name}:${targetFile.size}`,
                    retries: 1,
                });
                const appended = [...existing, { name, content: path }];
                await setCellResilient({
                    avID: ref.avId!,
                    keyID: attKeyID,
                    itemID: row.itemID,
                    value: { type: "mAsset", mAsset: appended },
                    plugin,
                    moduleId: active,
                    colKey: attCol.key,
                    ref,
                    schemaCol: attCol,
                    requestOptions: {
                        idempotencyKey: `ledger:detail-photo-cell:${row.itemID}:${attCol.key}:${appended.map((asset) => asset.content).join("|")}`,
                        retries: 1,
                    },
                });
                try {
                    lvLaunchpad.haptic(10);
                } catch {
                    /* soft */
                }
                const successTip = isCompressed && targetFile.size <= 300 * 1024
                    ? (t("certs.photoSaved") || "照片已拍照并压缩留存（≤300KB）")
                    : (t("ledger.uploadDone") || "已保存照片");
                showMessageFn(successTip, 4000, "info");
                if (onUploadSuccess) await onUploadSuccess();
            } catch (e) {
                showMessageFn(t("ledger.saveFailed").replace("${msg}", errMsg(e)), 6000, "error");
            } finally {
                cameraBtn.disabled = false;
                cameraBtn.textContent = defaultCameraLabel;
            }
        };

        cameraInput.onchange = async () => {
            const files = Array.from(cameraInput.files ?? []);
            cameraInput.value = "";
            if (files.length === 0) return;
            await processCapturedFile(files[0]);
        };

        cameraBtn.onclick = () => {
            if (plugin?.runtime?.guestModeActive) {
                showMessageFn(t("guest.writeBlocked"), 3500, "info");
                return;
            }
            void capturePhotoFromDevice({
                DialogCls,
                t,
                showMessageFn,
                fallbackFileInput: () => cameraInput.click(),
                onFileCaptured: processCapturedFile,
            });
        };

        body.appendChild(cameraBtn);
    }
}
