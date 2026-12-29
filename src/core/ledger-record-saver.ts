/**
 * 台账新增记录保存事务引擎
 * 封装列自愈、跨列字段转换、附件上传、身份悬决恢复与幂等创建
 * 解耦自 ledger-record-modal.svelte，实现表现层与事务持久化彻底分离
 */

import { formatUserKernelError } from "@/core/siyuan-transport";
import { addDetachedRow, setCellResilient, buildPrimaryBlockCell, RowIdentityPendingError, assertAssetUploadTargetAcceptsWrite, type DetachedRowIdentity } from "./siyuan";
import { isEncryptedNotebookError, encryptedNotebookBlockedMessage } from "./encrypted-notebook";
import { verifyAvRefBound } from "./provision-common";
import { validateMemberAvLinks } from "./members";
import { parseRelationFormIDs, validateSelfRelationTargets } from "./relation-guard";
import { selectCellValue, normalizeSelectValue } from "./avcell";
import { smartExtractFieldsFromTitle } from "./block-capture";
import { validateAttachmentFiles, attachmentRejectMessageKey } from "./assets";

export function fileFingerprint(file: { name: string; size: number; lastModified?: number }): string {
    return `${file.name}:${file.size}:${file.lastModified ?? 0}`;
}

export function convertFormCellValue(type: string, v: any, members?: any[], ctx?: { itemID?: string; keyID?: string }): unknown | null {
    switch (type) {
        case "block": {
            if (!ctx?.itemID) return { type: "text", text: { content: String(v ?? "") } };
            return buildPrimaryBlockCell({
                keyID: ctx.keyID,
                itemID: ctx.itemID,
                content: String(v ?? ""),
                includeRichNull: true,
            });
        }
        case "select": return selectCellValue(v);
        case "mSelect": {
            // 表单/模板/草稿可能给数组，也可能是 , ， 、 ; ； 分隔的字符串：统一拆分去重。
            const rawList = Array.isArray(v) ? v : typeof v === "string" ? v.split(/[,，、;；]+/) : [];
            const list = Array.from(new Set(rawList.map((item) => String(item ?? "").trim()).filter(Boolean)));
            return list.length ? { type: "mSelect", mSelect: list.map((content) => ({ content })) } : null;
        }
        case "relation": {
            const rawList: string[] = Array.isArray(v)
                ? v.map(String)
                : typeof v === "string" && v.includes(",")
                    ? v.split(",")
                    : typeof v === "string" && v.trim()
                        ? [v.trim()]
                        : [];
            const linkedIds = rawList
                .map((s) => s.trim())
                .filter((id) => id && (members ?? []).some((m) => m.avItemId === id || m.id === id))
                .map((id) => {
                    const m = (members ?? []).find((mem) => mem.avItemId === id || mem.id === id);
                    return m?.avItemId || id;
                });
            return linkedIds.length > 0 ? { type: "relation", relation: { blockIDs: linkedIds, contents: null } } : null;
        }
        case "date": {
            if (!v || v === "") return { type: "date", date: { isNotEmpty: false } };
            const num = Number(v);
            const time = !isNaN(num) && num > 100000000 ? num : new Date(String(v).includes("T") ? String(v) : `${v}T00:00:00`).getTime();
            return isNaN(time) ? { type: "date", date: { isNotEmpty: false } } : { type: "date", date: { content: time, isNotEmpty: true, isNotTime: true } };
        }
        case "number": return v === "" || v === null ? { type: "number", number: { isNotEmpty: false } } : { type: "number", number: { content: Number(v), isNotEmpty: true } };
        case "url": return { type: "url", url: { content: v } };
        case "checkbox": return { type: "checkbox", checkbox: { checked: !!v } };
        default: return { type: "text", text: { content: String(v) } };
    }
}

export function smartExtractTitleFields(title: string, schemaCols: any[]): {
    cleanTitle: string;
    extractedDate?: string;
    extractedAmount?: number;
    dateColKey?: string;
    numColKey?: string;
} {
    if (!title || typeof title !== "string") return { cleanTitle: title };
    const res = smartExtractFieldsFromTitle(title);
    if (res.cleanTitle === title) return { cleanTitle: title };
    const dateCol = schemaCols.find((c) => c.type === "date" && ["expiry", "due", "date"].includes(c.key));
    const numCol = schemaCols.find((c) => c.type === "number" && ["amount", "price", "deposit"].includes(c.key));
    return {
        cleanTitle: res.cleanTitle,
        extractedDate: res.extractedDate,
        extractedAmount: res.extractedAmount,
        dateColKey: dateCol?.key,
        numColKey: numCol?.key,
    };
}

export interface SaveLedgerRecordOptions {
    plugin: any;
    active: string;
    ref: { avId: string; docId?: string; avBlockId?: string; notebook?: string; columns?: Record<string, string> };
    form: Record<string, any>;
    supportableCols: { key: string; type: string }[];
    certificateScalarCols?: { key: string; type: string }[];
    quickAssetCols?: { key: string; type: string; labelKey?: string }[];
    certificateFiles?: Record<string, File[]>;
    uploadedCertificateFiles?: Record<string, { name: string; content: string }[]>;
    missingSchemaCols?: any[];
    pendingItemID?: string | null;
    hadIdentityPending?: boolean;
    recordOperationKey?: string | null;
    rowIdentity?: DetachedRowIdentity;
    t: (k: string) => string;
}

export interface SaveLedgerRecordResult {
    success: boolean;
    itemID?: string;
    entityDocId?: string;
    savedName: string;
    failedFields: string[];
    recordOperationKey: string;
    /** H1b：写入前校验失败的明确原因（成员关联失效/台账不可读等） */
    error?: string;
    remainingFiles?: Record<string, File[]>;
    uploadedFiles?: Record<string, { name: string; content: string }[]>;
}

export async function executeLedgerRecordSave(options: SaveLedgerRecordOptions): Promise<SaveLedgerRecordResult> {
    const {
        plugin,
        active,
        ref,
        form,
        supportableCols,
        certificateScalarCols = [],
        quickAssetCols = [],
        certificateFiles = {},
        uploadedCertificateFiles = {},
        missingSchemaCols = [],
        pendingItemID: initialPendingID = null,
        hadIdentityPending = false,
        recordOperationKey: initialOpKey = null,
        rowIdentity,
        t,
    } = options;

    if (missingSchemaCols.length > 0 && ref.avId) {
        try { await plugin.repairModule?.(active); } catch { /* soft heal */ }
    }
    await verifyAvRefBound(ref as any);

    let recordOperationKey = initialOpKey;
    if (!recordOperationKey) {
        try { recordOperationKey = `ledger:${crypto.randomUUID()}`; }
        catch { recordOperationKey = `ledger:${Date.now().toString(36)}:${Math.random().toString(36).slice(2)}`; }
    }

    // H1b：成员 relation 写入前校验目标行存活；失效 ID 只按姓名唯一解析，否则阻止整单写入。
    // 必须在 addDetachedRow 之前完成，避免“先建行再失败”留下半截记录。
    const cols = plugin.settings?.dbRefs?.[active]?.columns ?? ref.columns ?? {};
    const memberRelationPlan = new Map<string, string[]>();
    const selfRelationPlan = new Map<string, string[]>();
    const memberIdToAvItemId = new Map<string, string>(
        (plugin?.settings?.members ?? [])
            .filter((member: any) => member?.id && member?.avItemId)
            .map((member: any) => [String(member.id), String(member.avItemId)]),
    );
    // 只校验成员列；certs.renewed_to 等其它 relation（证件换证链）不应被成员校验误拦
    const relationFields = [...supportableCols, ...certificateScalarCols].filter((field) => field.type === "relation" && field.key === "member");
    for (const field of relationFields) {
        const raw = form[field.key];
        const ids = (Array.isArray(raw) ? raw.map(String) : raw ? [String(raw)] : [])
            .map((id) => id.trim())
            .filter(Boolean)
            .map((id) => memberIdToAvItemId.get(id) ?? id);
        if (ids.length === 0) continue;
        const check = await validateMemberAvLinks(plugin, ids);
        if (!check.ok) {
            return {
                success: false,
                savedName: String(form.name ?? "").trim(),
                failedFields: [t(`field.${field.key}`)],
                recordOperationKey: recordOperationKey ?? "",
                error: check.error || t("members.notLinked"),
            };
        }
        memberRelationPlan.set(field.key, check.validIds);
    }

    // GJ2：非成员 relation（certs.renewed_to 等）同样在 addDetachedRow 之前校验目标存活、
    // 跨库与循环；任何一项失败都整单拒绝，避免先建行再留下缺关联的半截记录。
    const selfRelationFields = [...supportableCols, ...certificateScalarCols]
        .filter((field) => field.type === "relation" && field.key !== "member");
    for (const field of selfRelationFields) {
        const ids = parseRelationFormIDs(form[field.key]);
        if (ids.length === 0) continue;
        const check = await validateSelfRelationTargets({
            plugin,
            moduleId: active,
            ref: ref as any,
            columnKey: field.key,
            keyID: cols[field.key],
            ids,
            sourceRowID: initialPendingID,
        });
        if (!check.ok) {
            return {
                success: false,
                savedName: String(form.name ?? "").trim(),
                failedFields: [t(`field.${field.key}`)],
                recordOperationKey: recordOperationKey ?? "",
                error: check.error || t("ledger.relationInvalid"),
            };
        }
        selfRelationPlan.set(field.key, check.validIds);
    }

    let itemID = initialPendingID;
    // Legacy drafts without an operation witness cannot safely be adopted.
    if (!itemID && hadIdentityPending && !rowIdentity?.submitted) throw new RowIdentityPendingError([]);

    if (!itemID) {
        itemID = await addDetachedRow(ref.avId, String(form.name ?? "").trim() || t("ledger.unnamed"), {
            idempotencyKey: `${recordOperationKey}:row`,
            ...(rowIdentity ? { rowIdentity } : {}),
        });
    }

    const failed: string[] = [];
    const members = plugin.settings?.members ?? [];

    const tryCell = async (label: string, colKey: string, keyId: string | undefined, value: unknown) => {
        if (value === null) {
            const orig = form[colKey];
            if (orig === undefined || orig === null || orig === "" || (Array.isArray(orig) && orig.length === 0)) return;
            failed.push(label);
            return;
        }
        try {
            await setCellResilient({
                avID: ref.avId,
                keyID: keyId,
                itemID: itemID!,
                value,
                plugin,
                moduleId: active,
                colKey,
                ref: ref as any,
                requestOptions: {
                    idempotencyKey: `${recordOperationKey}:cell:${colKey}`,
                },
            });
        } catch {
            failed.push(label);
        }
    };

    const schemaColsAll = plugin?.schemaCatalog?.[active]?.columns ?? [];
    const schemaColByKey = new Map<string, any>(schemaColsAll.map((c: any) => [c.key, c]));

    const buildCell = (field: { key: string; type: string }, effectiveType: string, value: unknown) => {
        if (field.type === "relation") {
            const planned = field.key === "member" ? memberRelationPlan.get(field.key) : selfRelationPlan.get(field.key);
            if (planned) {
                // 使用写前校验后的有效 ID（成员失效 ID 已按姓名唯一解析）
                return { type: "relation", relation: { blockIDs: planned, contents: null } };
            }
        }
        return convertFormCellValue(effectiveType, value, members, {
            itemID: itemID!,
            keyID: cols[field.key],
        });
    };

    for (const e of supportableCols) {
        const schemaCol = schemaColByKey.get(e.key) ?? e;
        let v = form[e.key];
        if (e.type === "select") {
            const normalized = normalizeSelectValue(v, schemaCol, {
                fallbackToDefault: String(v ?? "").trim() === "" && schemaCol?.default !== undefined,
                preserveUnknown: Boolean(schemaCol?.allowCustom),
            });
            if (normalized !== undefined) v = normalized;
        }
        if (e.key !== "name" && (v === undefined || v === "" || v === false || (Array.isArray(v) && v.length === 0))) continue;
        if (e.key === "name" && !(v && String(v).trim()) && initialPendingID) continue;
        if (e.type === "number" && (v === undefined || isNaN(Number(v)))) continue;
        const effectiveType = e.key === "name" ? "block" : e.type;
        await tryCell(
            t(`field.${e.key}`),
            e.key,
            cols[e.key],
            buildCell(e, effectiveType, e.key === "name" ? String(v ?? "").trim() : v),
        );
    }

    for (const e of certificateScalarCols) {
        const schemaCol = schemaColByKey.get(e.key) ?? e;
        let v = form[e.key];
        if (e.type === "select") {
            const normalized = normalizeSelectValue(v, schemaCol, {
                fallbackToDefault: String(v ?? "").trim() === "" && schemaCol?.default !== undefined,
                preserveUnknown: Boolean(schemaCol?.allowCustom),
            });
            if (normalized !== undefined) v = normalized;
        }
        if (v === undefined || v === "" || v === false || (Array.isArray(v) && v.length === 0)) continue;
        if (e.type === "number" && isNaN(Number(v))) continue;
        await tryCell(t(`field.${e.key}`), e.key, cols[e.key], buildCell(e, e.type, v));
    }

    const nextCertificateFiles = { ...certificateFiles };
    const nextUploadedFiles = { ...uploadedCertificateFiles };

    if (quickAssetCols.length > 0) {
        const hasPendingUpload = quickAssetCols.some((target) => (nextCertificateFiles[target.key] ?? []).length > 0);
        if (hasPendingUpload) {
            try {
                await assertAssetUploadTargetAcceptsWrite(plugin, ref as {avId?: string; docId?: string});
            } catch (e) {
                const error = isEncryptedNotebookError(e) ? encryptedNotebookBlockedMessage(e.notebookName, t) : (formatUserKernelError(e));
                return {
                    success: false,
                    savedName: String(form.name ?? "").trim(),
                    failedFields: quickAssetCols.filter((target) => (nextCertificateFiles[target.key] ?? []).length > 0).map((target) => t(`field.${target.key}`)),
                    recordOperationKey,
                    error,
                    remainingFiles: nextCertificateFiles,
                    uploadedFiles: nextUploadedFiles,
                };
            }
        }
        for (const target of quickAssetCols) {
            const previous = nextUploadedFiles[target.key] ?? [];
            const uploaded = [...previous];
            if (!cols[target.key]) {
                const checked = validateAttachmentFiles(nextCertificateFiles[target.key] ?? [], {existingCount: previous.length});
                failed.push(t(`field.${target.key}`));
                nextCertificateFiles[target.key] = checked.rejected.map((r) => r.file);
                continue;
            }
            const checked = validateAttachmentFiles(nextCertificateFiles[target.key] ?? [], {existingCount: previous.length});
            const failedFiles: File[] = checked.rejected.map((r) => r.file);
            if (checked.rejected.length > 0) {
                const reason = t(attachmentRejectMessageKey(checked.rejected[0]!.reason));
                failed.push(`${t(`field.${target.key}`)}: ${reason}`);
            }
            for (const file of checked.accepted) {
                try {
                    const { uploadAsset } = await import("./siyuan");
                    const { name, path } = await uploadAsset(file, "/assets/siyuan-home/", {
                        idempotencyKey: `${recordOperationKey}:asset:${target.key}:${fileFingerprint(file)}`,
                    });
                    uploaded.push({ name, content: path });
                } catch (e) {
                    failed.push(`${t(`field.${target.key}`)}: ${file.name} (${formatUserKernelError(e)})`);
                    failedFiles.push(file);
                }
            }
            nextCertificateFiles[target.key] = failedFiles;
            if (uploaded.length === 0) continue;
            nextUploadedFiles[target.key] = uploaded;
            await tryCell(t(`field.${target.key}`), target.key, cols[target.key], {
                type: "mAsset",
                mAsset: uploaded.map(({ name, content }) => ({ name, content })),
            });
        }
    }

    const statusCol = (plugin.schemaCatalog?.[active]?.columns ?? []).find((c: any) => c.key === "status");
    if (statusCol?.options?.length && (form.status === undefined || form.status === "")) {
        await tryCell(t("field.status"), "status", cols.status, selectCellValue(statusCol.default ?? statusCol.options[0]));
    }

    const savedName = String(form.name ?? "").trim();
    let entityDocId: string | undefined;
    if (failed.length === 0 && itemID) {
        const { maybeBindNewEntityRow } = await import("./entity-doc-binding");
        const bindRes = await maybeBindNewEntityRow({
            plugin,
            moduleId: active,
            ref: plugin.settings?.dbRefs?.[active] ?? ref,
            itemID,
            title: savedName || t("ledger.unnamed"),
            fields: form,
            t,
        });
        if (bindRes.bound && bindRes.docId) {
            entityDocId = bindRes.docId;
        }
    }

    return {
        success: failed.length === 0,
        itemID,
        ...(entityDocId ? { entityDocId } : {}),
        savedName,
        failedFields: failed,
        recordOperationKey,
        remainingFiles: nextCertificateFiles,
        uploadedFiles: nextUploadedFiles,
    };
}

