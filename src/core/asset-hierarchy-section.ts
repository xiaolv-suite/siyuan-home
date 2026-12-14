/**
 * GJ3：资产详情抽屉「保障与配件」卡片。
 * - 主资产/独立配套展示净值与 TCO；
 * - 列出直属配件/耗材/延保，支持添加、解除归属；
 * - 归档主机时可选解除归属 / 转挂到独立配套 / 随主机同归档，并可撤销本次分流。
 * 所有写前校验走 asset-hierarchy 纯函数；任一步失败回滚已写入的单元格。
 */
import { formatAmount, optLabel } from "./format";
import { setCellResilient, type AvRow } from "./siyuan";
import {
    ACCESSORY_ROLE_OPTIONS,
    assetChangeCellValue,
    assetTierOf,
    buildAssetGraph,
    calculateAssetTco,
    isNetValueAssetTier,
    planAssetArchive,
    reverseAssetChanges,
    validateAssetAssignment,
    type AssetArchiveMode,
    type AssetFieldChange,
    type AssetHierarchyColumns,
    type AssetNode,
    type AssetTier,
} from "./asset-hierarchy";
import { writeLedgerRow } from "./ledger-writer";

export interface RenderAssetHierarchySectionOptions {
    body: HTMLElement;
    row: any;
    ref: { avId?: string; avBlockId?: string; docId?: string; notebook?: string; columns?: Record<string, string> };
    plugin: any;
    t: (k: string) => string;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    renderLedgerAllFn: (avId: string) => Promise<{ complete: boolean; rows: any[]; columns?: Array<{ id?: string; name?: string; type?: string }> }>;
    cellTextFn: (cell: any, key?: string) => string;
}

function el(tag: string, className?: string, text?: string): HTMLElement {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function button(label: string, className = "b3-button b3-button--outline lv-btn-text-sm"): HTMLButtonElement {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = className;
    btn.textContent = label;
    return btn;
}

function todayKey(): string {
    const now = new Date();
    const pad = (n: number) => String(n).padStart(2, "0");
    return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export async function renderAssetHierarchySection(options: RenderAssetHierarchySectionOptions): Promise<void> {
    if (typeof document === "undefined") return;
    const { body, row, ref, plugin, t, showMessageFn, renderLedgerAllFn } = options;
    const rowID = String(row?.itemID ?? "");
    const avId = ref.avId;
    if (!rowID || !avId) return;

    const card = el("section", "lv-card lv-notice-card");
    if (card.dataset) card.dataset.role = "asset-hierarchy";
    card.style.textAlign = "left";
    body.appendChild(card);

    let adding = false;
    let archiving = false;
    let busy = false;
    let undoChanges: AssetFieldChange[] | null = null;

    const resolveColumn = (liveColumns: Array<{ id?: string; name?: string }>, key: string): string | undefined => {
        const mapped = ref.columns?.[key];
        if (mapped) return mapped;
        const label = t(`field.${key}`);
        const hit = liveColumns.find((column) => column?.name === label || column?.name === key);
        return hit?.id ? String(hit.id) : undefined;
    };

    const tierLabel = (tier: AssetTier): string => t(`ledger.assetLevel${tier.charAt(0).toUpperCase()}${tier.slice(1)}`);
    const roleLabel = (role?: string): string => {
        if (!role) return "";
        const key = `ledger.assetRole${role.charAt(0).toUpperCase()}${role.slice(1)}`;
        const label = t(key);
        return label === key ? role : label;
    };
    const statusLabel = (status: string): string => optLabel(t, "status", status);

    const read = async (): Promise<{ rows: AvRow[]; complete: boolean; columns: Array<{ id?: string; name?: string }> }> => {
        const result = await renderLedgerAllFn(avId);
        return {
            rows: (result.rows ?? []) as AvRow[],
            complete: Boolean(result.complete),
            columns: (result.columns ?? []) as Array<{ id?: string; name?: string }>,
        };
    };

    const deriveColumns = (liveColumns: Array<{ id?: string; name?: string }>): AssetHierarchyColumns => ({
        name: resolveColumn(liveColumns, "name"),
        amount: resolveColumn(liveColumns, "amount"),
        status: resolveColumn(liveColumns, "status"),
        parent: resolveColumn(liveColumns, "parent_asset"),
        tier: resolveColumn(liveColumns, "asset_tier"),
        role: resolveColumn(liveColumns, "accessory_role"),
        date: resolveColumn(liveColumns, "date"),
        location: resolveColumn(liveColumns, "location"),
        member: resolveColumn(liveColumns, "member"),
    });

    const writeChange = async (columns: AssetHierarchyColumns, change: AssetFieldChange): Promise<void> => {
        const keyID = change.field === "parent_asset"
            ? columns.parent
            : change.field === "status"
                ? columns.status
                : columns.tier;
        const value = assetChangeCellValue(change.field, change.after);
        const result = await setCellResilient({
            avID: avId,
            keyID,
            itemID: change.itemID,
            value,
            plugin,
            moduleId: "assets-real",
            colKey: change.field,
            ref: ref as any,
            schemaCol: { key: change.field, type: change.field === "parent_asset" ? "relation" : "select" },
        });
        if (ref.columns) ref.columns[change.field] = result.keyID;
    };

    const writeChanges = async (columns: AssetHierarchyColumns, changes: AssetFieldChange[]): Promise<boolean> => {
        const applied: AssetFieldChange[] = [];
        try {
            for (const change of changes) {
                await writeChange(columns, change);
                applied.push(change);
            }
            return true;
        } catch (error) {
            for (const change of reverseAssetChanges(applied)) {
                try { await writeChange(columns, change); } catch { /* 回滚失败保留显式错误 */ }
            }
            showMessageFn(
                t("ledger.saveFailed").replace("${msg}", error instanceof Error ? error.message : String(error)),
                6000,
                "error",
            );
            return false;
        }
    };

    const render = async (): Promise<void> => {
        const { rows, complete, columns: liveColumns } = await read();
        const columns = deriveColumns(liveColumns);
        const graph = buildAssetGraph(rows, columns);
        const self = graph.nodes.get(rowID);
        const parent = self?.parentID ? graph.nodes.get(self.parentID) : undefined;
        const childIDs = graph.childrenOf.get(rowID) ?? [];
        const children = childIDs.map((id) => graph.nodes.get(id)).filter((node): node is AssetNode => Boolean(node));
        const activeChildren = children.filter((child) => child.status !== "disposed");
        const companionChildren = activeChildren.filter((child) => child.tier === "companion");
        const attachedChildren = activeChildren.filter((child) => child.tier !== "companion");
        const tco = calculateAssetTco(graph, rowID);
        const guest = Boolean(plugin?.runtime?.guestModeActive);

        card.replaceChildren();
        const head = el("div", "lv-row-split");
        head.style.alignItems = "flex-start";
        const headText = el("div");
        headText.appendChild(el("b", "", `🧩 ${t("ledger.assetHierarchy")}`));
        headText.appendChild(el("div", "lv-caption lv-tx-muted", t("ledger.assetHierarchyHint")));
        head.appendChild(headText);
        card.appendChild(head);

        if (!complete) {
            const warn = el("div", "lv-caption lv-tx-danger", t("ledger.assetLedgerIncomplete"));
            warn.dataset.role = "asset-hierarchy-incomplete";
            card.appendChild(warn);
        }

        const metrics = el("div", "lv-diag-grid");
        metrics.style.margin = "8px 0";
        const net = el("div");
        net.innerHTML = `${t("ledger.assetNetValue")}: <b class="lv-tx-accent">¥${formatAmount(tco.netValue)}</b>`;
        const cost = el("div");
        cost.innerHTML = `${t("ledger.assetTco")}: <b class="lv-tx-data-accent">¥${formatAmount(tco.holdingCost)}</b>`;
        metrics.append(net, cost);
        card.appendChild(metrics);

        if (parent) {
            const parentLine = el("div", "fn__flex lv-row-split");
            const parentLabel = t("ledger.assetParentLabel").replace("${name}", parent.name);
            parentLine.appendChild(el("span", "lv-caption", parentLabel));
            const detach = button(t("ledger.assetDetach"));
            detach.disabled = guest || busy || !complete;
            detach.onclick = async () => {
                if (busy) return;
                const check = validateAssetAssignment({
                    rows,
                    columns,
                    sourceRowID: rowID,
                    tier: self?.tier ?? assetTierOf(row, columns),
                    parentID: null,
                });
                if (!check.ok) { showMessageFn(check.error ?? t("ledger.relationInvalid"), 5000, "error"); return; }
                busy = true;
                let ok = false;
                try {
                    ok = await writeChanges(columns, [{ itemID: rowID, field: "parent_asset", before: parent.id, after: undefined }]);
                    if (ok) showMessageFn(t("ledger.assetDetached"), 2500, "info");
                } finally {
                    busy = false;
                }
                if (ok) await render();
            };
            parentLine.appendChild(detach);
            card.appendChild(parentLine);
        }

        if (children.length > 0) {
            const list = el("div");
            list.dataset.role = "asset-hierarchy-children";
            for (const child of children) {
                const line = el("div", "fn__flex lv-row-split");
                line.style.padding = "4px 0";
                line.dataset.itemId = child.id;
                const left = el("div");
                left.appendChild(el("b", "", child.name));
                const meta = [tierLabel(child.tier), roleLabel(child.role), statusLabel(child.status)].filter(Boolean).join(" · ");
                left.appendChild(el("div", "lv-caption lv-tx-muted", meta));
                const right = el("div", "fn__flex");
                right.style.alignItems = "center";
                right.style.gap = "6px";
                right.appendChild(el("span", "lv-caption", `¥${formatAmount(child.amount)}`));
                if (child.status !== "disposed") {
                    const detach = button(t("ledger.assetDetach"));
                    detach.disabled = guest || busy || !complete;
                    detach.onclick = async () => {
                        if (busy) return;
                        busy = true;
                        let ok = false;
                        try {
                            ok = await writeChanges(columns, [{ itemID: child.id, field: "parent_asset", before: rowID, after: undefined }]);
                        } finally {
                            busy = false;
                        }
                        if (ok) await render();
                    };
                    right.appendChild(detach);
                }
                line.append(left, right);
                list.appendChild(line);
            }
            card.appendChild(list);
        } else if (isNetValueAssetTier(self?.tier ?? "main")) {
            card.appendChild(el("div", "lv-caption lv-tx-muted", t("ledger.assetNoChildren")));
        }

        if (undoChanges) {
            const undoLine = el("div", "fn__flex");
            undoLine.style.gap = "8px";
            undoLine.style.marginTop = "8px";
            const undo = button(t("ledger.assetUndoArchive"), "b3-button b3-button--text lv-btn-text-sm lv-tx-accent");
            undo.disabled = guest || busy || !complete;
            undo.onclick = async () => {
                if (busy || !undoChanges) return;
                const changes = undoChanges;
                undoChanges = null;
                busy = true;
                let ok = false;
                try {
                    ok = await writeChanges(columns, reverseAssetChanges(changes));
                    if (ok) showMessageFn(t("ledger.assetUndone"), 3000, "info");
                } finally {
                    busy = false;
                }
                if (!ok) undoChanges = changes;
                await render();
            };
            undoLine.appendChild(undo);
            card.appendChild(undoLine);
        }

        const actions = el("div", "fn__flex");
        actions.style.gap = "8px";
        actions.style.flexWrap = "wrap";
        actions.style.marginTop = "8px";

        if (isNetValueAssetTier(self?.tier ?? "main")) {
            const add = button(`+ ${t("ledger.assetAddChild")}`, "b3-button b3-button--outline lv-btn-text-sm");
            add.disabled = guest || busy || !complete;
            add.onclick = () => { adding = !adding; archiving = false; void render(); };
            actions.appendChild(add);
        }
        if (children.some((child) => child.status !== "disposed")) {
            const archive = button(t("ledger.assetArchiveHost"), "b3-button b3-button--outline lv-btn-text-sm");
            archive.disabled = guest || busy || !complete;
            archive.onclick = () => { archiving = !archiving; adding = false; void render(); };
            actions.appendChild(archive);
        }
        card.appendChild(actions);

        if (adding) card.appendChild(buildAddForm({ rows, columns, complete, guest }));
        if (archiving) card.appendChild(buildArchiveForm({ rows, columns, complete, guest, companionChildren, attachedChildren }));

        function buildAddForm(ctx: {
            rows: AvRow[];
            columns: AssetHierarchyColumns;
            complete: boolean;
            guest: boolean;
        }): HTMLElement {
            const form = el("div", "lv-card");
            form.dataset.role = "asset-add-form";
            form.style.marginTop = "8px";
            form.appendChild(el("div", "lv-caption lv-section-title", t("ledger.assetAddChildTitle")));

            const selfTier = self?.tier ?? assetTierOf(row, ctx.columns);
            const tierOptions: AssetTier[] = selfTier === "companion"
                ? ["accessory", "coverage"]
                : ["companion", "accessory", "coverage"];

            const name = document.createElement("input");
            name.className = "b3-text-field fn__flex-1";
            name.placeholder = t("ledger.assetChildName");
            name.setAttribute("aria-label", t("ledger.assetChildName"));

            const amount = document.createElement("input");
            amount.className = "b3-text-field";
            amount.type = "number";
            amount.step = "0.01";
            amount.placeholder = t("ledger.assetChildAmount");
            amount.setAttribute("aria-label", t("ledger.assetChildAmount"));

            const tier = document.createElement("select");
            tier.className = "b3-select";
            tier.setAttribute("aria-label", t("ledger.assetChildTier"));
            for (const option of tierOptions) {
                const opt = document.createElement("option");
                opt.value = option;
                opt.textContent = tierLabel(option);
                tier.appendChild(opt);
            }

            const role = document.createElement("select");
            role.className = "b3-select";
            role.setAttribute("aria-label", t("ledger.assetChildRole"));
            for (const option of ACCESSORY_ROLE_OPTIONS) {
                const opt = document.createElement("option");
                opt.value = option;
                opt.textContent = roleLabel(option);
                role.appendChild(opt);
            }
            const syncRole = () => { role.style.display = tier.value === "accessory" ? "" : "none"; };
            tier.onchange = syncRole;
            syncRole();

            const row1 = el("div", "fn__flex");
            row1.style.gap = "6px";
            row1.append(name, amount);
            const row2 = el("div", "fn__flex");
            row2.style.gap = "6px";
            row2.style.marginTop = "6px";
            row2.append(tier, role);
            const row3 = el("div", "fn__flex");
            row3.style.gap = "6px";
            row3.style.marginTop = "6px";
            const save = button(t("save"), "b3-button");
            save.dataset.role = "asset-add-save";
            const cancel = button(t("cancel"), "b3-button b3-button--cancel");
            cancel.onclick = () => { adding = false; void render(); };
            row3.append(save, cancel);
            form.append(row1, row2, row3);

            save.disabled = ctx.guest || !ctx.complete;
            save.onclick = async () => {
                if (busy) return;
                const nextName = name.value.trim();
                const nextAmount = Number(amount.value);
                if (!nextName) { name.focus(); return; }
                if (!Number.isFinite(nextAmount) || nextAmount < 0) { amount.focus(); return; }
                const nextTier = tier.value as AssetTier;
                const check = validateAssetAssignment({
                    rows: ctx.rows,
                    columns: ctx.columns,
                    sourceRowID: null,
                    tier: nextTier,
                    parentID: rowID,
                });
                if (!check.ok) { showMessageFn(check.error ?? t("ledger.relationInvalid"), 5000, "error"); return; }

                busy = true;
                save.disabled = true;
                cancel.disabled = true;
                let saved = false;
                try {
                    const memberIDs = ctx.columns.member ? row.cells?.[ctx.columns.member]?.relation?.blockIDs : undefined;
                    const location = ctx.columns.location ? options.cellTextFn(row.cells?.[ctx.columns.location], "location") : "";
                    const fields: Record<string, unknown> = {
                        parent_asset: [rowID],
                        asset_tier: nextTier,
                        status: "inuse",
                        date: todayKey(),
                        amount: nextAmount,
                    };
                    if (nextTier === "accessory") fields.accessory_role = role.value;
                    if (Array.isArray(memberIDs) && memberIDs.length > 0) fields.member = memberIDs;
                    if (location && location !== "—") fields.location = location;
                    const result = await writeLedgerRow({
                        moduleId: "assets-real",
                        target: ref as any,
                        name: nextName,
                        fields,
                        plugin,
                    });
                    if (result.failed.length > 0) {
                        showMessageFn(
                            t("ledger.writePartialFailed").replace("${fields}", result.failed.map((key) => t(`field.${key}`)).join("、")),
                            6000,
                            "error",
                        );
                    } else {
                        showMessageFn(t("ledger.assetChildAdded").replace("${name}", nextName), 2500, "info");
                    }
                    adding = false;
                    saved = true;
                } catch (error) {
                    showMessageFn(
                        t("ledger.saveFailed").replace("${msg}", error instanceof Error ? error.message : String(error)),
                        6000,
                        "error",
                    );
                    save.disabled = false;
                    cancel.disabled = false;
                } finally {
                    busy = false;
                }
                if (saved) {
                    await render();
                    void plugin?.refreshHub?.(["assets-real"]);
                }
            };
            return form;
        }

        function buildArchiveForm(ctx: {
            rows: AvRow[];
            columns: AssetHierarchyColumns;
            complete: boolean;
            guest: boolean;
            companionChildren: AssetNode[];
            attachedChildren: AssetNode[];
        }): HTMLElement {
            const form = el("div", "lv-card");
            form.dataset.role = "asset-archive-form";
            form.style.marginTop = "8px";
            form.appendChild(el("div", "lv-caption lv-section-title", t("ledger.assetArchiveTitle")));

            const radioName = `lv-gj3-archive-${rowID}`;
            const detachRadio = document.createElement("input");
            detachRadio.type = "radio";
            detachRadio.name = radioName;
            detachRadio.value = "detach";
            detachRadio.checked = true;
            const detachLabel = document.createElement("label");
            detachLabel.className = "lv-record-check";
            detachLabel.append(detachRadio, document.createTextNode(t("ledger.assetArchiveDetach")));
            form.appendChild(detachLabel);

            let transferRadio: HTMLInputElement | null = null;
            let transferSelect: HTMLSelectElement | null = null;
            if (ctx.companionChildren.length > 0) {
                transferRadio = document.createElement("input");
                transferRadio.type = "radio";
                transferRadio.name = radioName;
                transferRadio.value = "transfer";
                const line = document.createElement("label");
                line.className = "lv-record-check";
                line.append(transferRadio, document.createTextNode(t("ledger.assetArchiveTransfer")));
                transferSelect = document.createElement("select");
                transferSelect.className = "b3-select";
                transferSelect.setAttribute("aria-label", t("ledger.assetTransferTarget"));
                transferSelect.onchange = () => { if (transferRadio) transferRadio.checked = true; };
                for (const child of ctx.companionChildren) {
                    const opt = document.createElement("option");
                    opt.value = child.id;
                    opt.textContent = child.name;
                    transferSelect.appendChild(opt);
                }
                line.appendChild(transferSelect);
                form.appendChild(line);
            }

            let togetherRadio: HTMLInputElement | null = null;
            if (ctx.attachedChildren.length > 0) {
                togetherRadio = document.createElement("input");
                togetherRadio.type = "radio";
                togetherRadio.name = radioName;
                togetherRadio.value = "together";
                const line = document.createElement("label");
                line.className = "lv-record-check";
                line.append(togetherRadio, document.createTextNode(t("ledger.assetArchiveTogether")));
                form.appendChild(line);
            }

            const actions = el("div", "fn__flex");
            actions.style.gap = "6px";
            actions.style.marginTop = "8px";
            const confirm = button(t("ledger.assetArchiveConfirm"), "b3-button");
            confirm.dataset.role = "asset-archive-confirm";
            const cancel = button(t("cancel"), "b3-button b3-button--cancel");
            cancel.onclick = () => { archiving = false; void render(); };
            actions.append(confirm, cancel);
            form.appendChild(actions);

            confirm.disabled = ctx.guest || !ctx.complete;
            confirm.onclick = async () => {
                if (busy) return;
                const mode: AssetArchiveMode = transferRadio?.checked
                    ? "transfer"
                    : togetherRadio?.checked
                        ? "together"
                        : "detach";
                if (mode === "transfer" && !transferSelect) {
                    showMessageFn(t("ledger.assetArchiveNeedTarget"), 4000, "error");
                    return;
                }
                const plan = planAssetArchive({
                    rows: ctx.rows,
                    columns: ctx.columns,
                    hostID: rowID,
                    mode,
                    transferToID: transferSelect?.value,
                });
                if (!plan.ok) { showMessageFn(plan.error ?? t("ledger.saveFailed").replace("${msg}", ""), 5000, "error"); return; }

                busy = true;
                confirm.disabled = true;
                cancel.disabled = true;
                let ok = false;
                try {
                    ok = await writeChanges(ctx.columns, plan.changes);
                    if (ok) {
                        undoChanges = plan.changes;
                        archiving = false;
                        showMessageFn(t("ledger.assetArchiveDone"), 3500, "info");
                    } else {
                        confirm.disabled = false;
                        cancel.disabled = false;
                    }
                } finally {
                    busy = false;
                }
                if (ok) {
                    await render();
                    void plugin?.refreshHub?.(["assets-real"]);
                }
            };
            return form;
        }
    };

    try {
        await render();
    } catch (error) {
        card.replaceChildren();
        card.appendChild(el(
            "div",
            "lv-caption lv-tx-danger",
            t("ledger.logReadFailed").replace("${msg}", error instanceof Error ? error.message : String(error)),
        ));
    }
}