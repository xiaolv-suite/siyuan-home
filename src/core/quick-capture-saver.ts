import { formatUserKernelError } from "@/core/siyuan-transport";
import { showMessage } from "@/libs/notice";
import { addDetachedRow, setCellResilient, buildPrimaryBlockCell, RowIdentityPendingError, uploadAsset, assertAssetUploadTargetAcceptsWrite, type DetachedRowIdentity } from "@/core/siyuan";
import { isEncryptedNotebookError, encryptedNotebookBlockedMessage } from "@/core/encrypted-notebook";
import { verifyAvRefBound } from "@/core/provision-common";
import { saveRuntime } from "@/core/hub/runtime";
import { captureCellValue, getCaptureAssetFields, validateCaptureInput } from "@/core/capture";
import { validateMemberAvLinks } from "@/core/members";
import { parseRelationFormIDs, validateSelfRelationTargets } from "@/core/relation-guard";
import { preparePhotoFile } from "@/core/camera-capture";
import { validateAttachmentFiles, attachmentRejectMessageKey, ATTACHMENT_MAX_COUNT } from "@/core/assets";
import { SCHEMA_CATALOG } from "@/core/schema-catalog";
import type { ColumnDef } from "@/core/schema";

export interface ExecuteQuickCaptureSaveOptions {
    plugin: any;
    moduleId: string;
    values: Record<string, any>;
    captureFields: ColumnDef[];
    pendingRowId?: string;
    pendingModuleId?: string;
    hadIdentityPending?: boolean;
    saveOperationKey: string;
    rowIdentity?: DetachedRowIdentity;
    t: (k: string) => string;
    fieldLabel: (field: ColumnDef) => string;
    modLabel: (mod: string) => string;
    ensureTargetRef: (mod: string) => Promise<any>;
}

export interface QuickCaptureSaveResult {
    success: boolean;
    pendingRowId?: string;
    pendingModuleId?: string;
    identityPending?: boolean;
    fieldErrors?: Record<string, string>;
    error?: string;
    focusFieldKey?: string;
}

function validationMessage(field: ColumnDef, issue: string, t: (k: string) => string, fieldLabel: (f: ColumnDef) => string): string {
    const key = `capture.validation.${issue}`;
    return t(key)
        .replace("${field}", fieldLabel(field))
        .replace("${min}", String(field.min ?? ""))
        .replace("${max}", String(field.max ?? ""));
}

/**
 * 快速记录提交事务保存引擎
 * 封装字段校验、属性视图建行、幽灵列自愈、重试落盘与运行态刷新
 */
export async function executeQuickCaptureSave(options: ExecuteQuickCaptureSaveOptions): Promise<QuickCaptureSaveResult> {
    const {
        plugin,
        moduleId,
        values,
        captureFields,
        pendingRowId,
        pendingModuleId,
        hadIdentityPending,
        saveOperationKey,
        rowIdentity,
        t,
        fieldLabel,
        modLabel,
        ensureTargetRef,
    } = options;

    const title = String(values.name ?? "").trim();

    // 字段格式与必填校验
    for (const field of captureFields) {
        const issue = validateCaptureInput(field, values[field.key]);
        if (!issue) continue;
        const message = validationMessage(field, issue, t, fieldLabel);
        return {
            success: false,
            fieldErrors: { [field.key]: message },
            error: message,
            focusFieldKey: field.key,
        };
    }

    // H1b：成员 relation 写入前校验目标行在当前成员 AV 中存活；
    // 失效 ID 只按姓名唯一解析，无法解析则明确阻止写入（绝不把坏 ID 写进台账）。
    const memberRelationPlan = new Map<string, string[]>();
    const selfRelationPlan = new Map<string, string[]>();
    const memberIdToAvItemId = new Map<string, string>(
        (plugin?.settings?.members ?? [])
            .filter((member: any) => member?.id && member?.avItemId)
            .map((member: any) => [String(member.id), String(member.avItemId)]),
    );
    for (const field of captureFields) {
        // 仅成员列；certs.renewed_to 等其它 relation 不能套用成员校验
        if (field.type !== "relation" || field.key !== "member") continue;
        const rawRel = values[field.key];
        const relationIDs: string[] = Array.isArray(rawRel)
            ? rawRel.map(String)
            : typeof rawRel === "string" && rawRel
                ? (rawRel.includes(",") ? rawRel.split(",") : [rawRel])
                : [];
        const ids = relationIDs.map((id) => id.trim()).filter(Boolean).map((id) => memberIdToAvItemId.get(id) ?? id);
        if (ids.length === 0) continue;
        const check = await validateMemberAvLinks(plugin, ids);
        if (!check.ok) {
            // 成员库尚未初始化时沿用旧文案（不把“未建库”误报成“关联失效”）
            const message = check.error?.includes("尚未初始化") ? t("members.notLinked") : (check.error || t("members.notLinked"));
            return {
                success: false,
                fieldErrors: { [field.key]: message },
                error: message,
                focusFieldKey: field.key,
            };
        }
        memberRelationPlan.set(field.key, check.validIds);
    }

    if (pendingRowId && pendingModuleId !== moduleId) {
        return {
            success: false,
            error: t("capture.pendingTarget"),
        };
    }

    let r = await ensureTargetRef(moduleId);
    await verifyAvRefBound(r);

    // GJ2：快速记录里的非成员 relation 同样先校验目标存活/跨库/循环，失败 0 建行。
    for (const field of captureFields) {
        if (field.type !== "relation" || field.key === "member") continue;
        const ids = parseRelationFormIDs(values[field.key]);
        if (ids.length === 0) continue;
        const check = await validateSelfRelationTargets({
            plugin,
            moduleId,
            ref: r as any,
            columnKey: field.key,
            keyID: r.columns?.[field.key],
            ids,
            sourceRowID: pendingRowId,
        });
        if (!check.ok) {
            const message = check.error || t("ledger.relationInvalid");
            return {
                success: false,
                fieldErrors: { [field.key]: message },
                error: message,
                focusFieldKey: field.key,
            };
        }
        selfRelationPlan.set(field.key, check.validIds);
    }

    let missingColumn = captureFields.find((field) => {
        const value = values[field.key];
        const hasValue = field.key === "name" || (value !== undefined && value !== null && value !== "" && value !== false);
        return field.key !== "name" && hasValue && !r.columns?.[field.key];
    });

    if (missingColumn) {
        try {
            await plugin.repairModule?.(moduleId);
            r = plugin.settings?.dbRefs?.[moduleId] ?? r;
        } catch { /* soft heal */ }
        missingColumn = captureFields.find((field) => {
            const value = values[field.key];
            const hasValue = field.key === "name" || (value !== undefined && value !== null && value !== "" && value !== false);
            return field.key !== "name" && hasValue && !r.columns?.[field.key];
        });
        if (missingColumn) {
            return {
                success: false,
                error: t("capture.missingColumn").replace("${field}", fieldLabel(missingColumn)),
            };
        }
    }

    let itemID = pendingRowId;
    if (!itemID) {
        try {
            if (hadIdentityPending && !rowIdentity?.submitted) throw new RowIdentityPendingError([]);
            itemID = await addDetachedRow(r.avId, title, {
                idempotencyKey: `${saveOperationKey}:row`,
                ...(rowIdentity ? { rowIdentity } : {}),
            });
        } catch (e) {
            if (e instanceof RowIdentityPendingError) {
                return {
                    success: false,
                    identityPending: true,
                    pendingModuleId: moduleId,
                    error: t("capture.identityPending").replace("${module}", modLabel(moduleId)),
                };
            }
            throw e;
        }
    }

    const setCellSafe = async (key: string, value: unknown) => {
        for (let attempt = 0; ; attempt++) {
            try {
                await setCellResilient({
                    avID: r.avId,
                    keyID: r.columns?.[key],
                    itemID: itemID!,
                    value,
                    plugin,
                    moduleId,
                    colKey: key,
                    ref: r as any,
                    requestOptions: { idempotencyKey: `${saveOperationKey}:cell:${key}` },
                });
                return;
            } catch (err) {
                const msg = err instanceof Error ? err.message : String(err);
                if (/missing column mapping/i.test(msg)) {
                    throw new Error(t("capture.missingColumn").replace("${field}", fieldLabel(captureFields.find((field) => field.key === key) ?? { key, type: "text" })));
                }
                if (attempt >= 2) throw err;
                await new Promise((res) => setTimeout(res, 400));
            }
        }
    };

    try {
        if (r.columns?.["name"]) {
            await setCellSafe("name", buildPrimaryBlockCell({
                keyID: r.columns["name"],
                itemID: itemID!,
                content: title,
                includeRichNull: true,
            }));
        }
        for (const f of captureFields) {
            if (f.key === "name" || f.type === "mAsset") continue;
            const v = values[f.key];
            if (v === undefined || v === null || (v === "" && f.type !== "checkbox")) continue;
            const planned = memberRelationPlan.get(f.key) ?? selfRelationPlan.get(f.key);
            const cell = planned
                ? { type: "relation", relation: { blockIDs: planned, contents: null } }
                : captureCellValue(f, v);
            if (cell !== undefined) await setCellSafe(f.key, cell);
        }

        // 处理拍照/本地上传附件列（覆盖 captureFields 中与 schema mAsset 列）
        const schema = plugin?.schemaCatalog?.[moduleId] ?? SCHEMA_CATALOG[moduleId];
        const assetCols = [
            ...captureFields.filter((f) => f.type === "mAsset"),
            ...getCaptureAssetFields(schema).filter((af) => !captureFields.some((cf) => cf.key === af.key)),
        ];
        const hasPendingFileUpload = assetCols.some((af) => Array.isArray(values[af.key])
            && values[af.key].some((item: any) => typeof File !== "undefined" && item instanceof File));
        if (hasPendingFileUpload) {
            try {
                await assertAssetUploadTargetAcceptsWrite(plugin, r as {avId?: string; docId?: string});
            } catch (e) {
                return {
                    success: false,
                    pendingRowId: itemID,
                    pendingModuleId: moduleId,
                    error: isEncryptedNotebookError(e) ? encryptedNotebookBlockedMessage(e.notebookName, t) : (formatUserKernelError(e)),
                };
            }
        }
        for (const af of assetCols) {
            const rawList = values[af.key];
            if (!Array.isArray(rawList) || rawList.length === 0) continue;
            if (rawList.length > ATTACHMENT_MAX_COUNT) {
                throw new Error(t("ledger.uploadFailed").replace("${msg}", t("attachment.rejectedCount")));
            }
            const mAsset: Array<{ name: string; content: string }> = [];
            for (const item of rawList) {
                if (typeof File !== "undefined" && item instanceof File) {
                    const checked = validateAttachmentFiles([item], {maxCount: 1});
                    if (checked.rejected.length > 0) {
                        throw new Error(t("ledger.uploadFailed").replace("${msg}", t(attachmentRejectMessageKey(checked.rejected[0]!.reason))));
                    }
                    const prepared = await preparePhotoFile(item);
                    const uploaded = await uploadAsset(prepared, "/assets/siyuan-home/", {
                        idempotencyKey: `${saveOperationKey}:asset:${af.key}:${prepared.name}:${prepared.size}`,
                        retries: 1,
                    });
                    mAsset.push({ name: uploaded.name, content: uploaded.path });
                } else if (item && typeof item === "object" && typeof item.content === "string" && item.content) {
                    mAsset.push({ name: String(item.name || "asset"), content: item.content });
                }
            }
            if (mAsset.length > 0) {
                await setCellSafe(af.key, { type: "mAsset", mAsset });
            }
        }
    } catch (err) {
        return {
            success: false,
            pendingRowId: itemID,
            pendingModuleId: moduleId,
            error: t("capture.partialFailed").replace("${msg}", err instanceof Error ? err.message : String(err)),
        };
    }

    try {
        const { maybeBindNewEntityRow } = await import("@/core/entity-doc-binding");
        await maybeBindNewEntityRow({
            plugin,
            moduleId,
            ref: plugin.settings?.dbRefs?.[moduleId] ?? r,
            itemID: itemID!,
            title: title || t("ledger.unnamed"),
            fields: values,
            t,
        });
    } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (/AV-ENCRYPTION-BOUNDARY/i.test(msg)) {
            return {
                success: false,
                pendingRowId: itemID,
                pendingModuleId: moduleId,
                error: msg,
            };
        }
    }

    // 运行态偏好保存
    const previousQuickModule = plugin.runtime?.hubQuickModule;
    try {
        if (plugin.runtime) {
            plugin.runtime.hubQuickModule = moduleId;
            await saveRuntime(plugin, plugin.runtime);
        }
    } catch (e) {
        if (plugin.runtime) plugin.runtime.hubQuickModule = previousQuickModule;
        showMessage(t("capture.preferenceSaveFailed").replace("${msg}", formatUserKernelError(e)), 5000, "error");
    }

    let refreshFailed = false;
    try {
        await plugin.refreshHub?.(undefined, true);
    } catch (e) {
        refreshFailed = true;
        console.warn("[LvHome] quick capture saved but refresh failed:", e);
        showMessage(t("capture.savedRefreshFailed").replace("${module}", modLabel(moduleId)), 5000, "error");
    }

    if (!refreshFailed) {
        showMessage(t("capture.saved").replace("${module}", modLabel(moduleId)), 3000, "info");
    }

    return {
        success: true,
        pendingRowId: itemID,
    };
}

