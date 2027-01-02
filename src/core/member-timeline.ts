/**
 * 重要证件与合同的个人资产全景时间轴（§16/§17 296波）：
 * 聚合指定成员名下绑定的全部证件（certs）与合同协议（contracts），
 * 判定各证件与合同的效期、履约状态与剩余天数，构建统一的时间轴节点与资产档案。
 * 纯函数，无思源/DOM 强依赖，100% 可单元测试。
 */
import { safeCopyText } from "@/libs/core/lv-window-bus";
import { createReadTracker, escapeHtml, modalWarningHtml } from "./modal-shell";
import type { AvRow } from "./siyuan";
import type { AvCellLike } from "./avcell";
import { formatAmount } from "./format";
import { bindDialogA11y } from "./dialog-a11y";

export type AssetModuleType = "certs" | "contracts";
export type AssetNodeStatus = "valid" | "expiring_soon" | "expired" | "terminated";

/**
 * 「未指定成员」时间轴范围（H1a）：无成员 relation 的行归入此桶，
 * 不再泄漏进每个成员的个人视图。空字符串按未指定处理，保持纯函数调用兼容。
 */
export const UNASSIGNED_MEMBER_SCOPE = "__unassigned__";

export function isUnassignedMemberScope(memberAvItemId: string | undefined | null): boolean {
    return !memberAvItemId || memberAvItemId === UNASSIGNED_MEMBER_SCOPE;
}

export interface MemberTimelineNode {
    id: string;
    module: AssetModuleType;
    title: string;
    category?: string;
    date: string;
    dateType: "expiry" | "endorsement" | "contract_end" | "contract_start";
    status: AssetNodeStatus;
    daysRemaining: number;
    extra?: {
        holderNo?: string;
        party?: string;
        deposit?: number;
        autoRenew?: boolean;
    };
}

export interface MemberTimelineReport {
    memberAvItemId: string;
    memberName?: string;
    totalCertsCount: number;
    validCertsCount: number;
    expiringCertsCount: number;
    expiredCertsCount: number;
    totalContractsCount: number;
    activeContractsCount: number;
    totalDepositAmount: number;
    /** 未指定成员、未计入本视图的证件数（H1a：归属到「未指定」桶） */
    unassignedCertsCount: number;
    /** 未指定成员、未计入本视图的合同数 */
    unassignedContractsCount: number;
    timeline: MemberTimelineNode[];
}

function cellText(v: AvCellLike | null | undefined): string {
    return String(v?.text?.content ?? v?.block?.content ?? "").trim();
}

function cellNumber(v: AvCellLike | null | undefined): number | undefined {
    return v?.number?.isNotEmpty && typeof v.number.content === "number" ? v.number.content : undefined;
}

function cellCheckbox(v: AvCellLike | null | undefined): boolean {
    return !!v?.checkbox?.checked;
}

function cellDate(v: AvCellLike | null | undefined): string {
    if (v?.date?.isNotEmpty && v.date.content) {
        const d = new Date(v.date.content);
        if (!isNaN(d.getTime())) {
            const year = d.getFullYear();
            const month = String(d.getMonth() + 1).padStart(2, "0");
            const day = String(d.getDate()).padStart(2, "0");
            return `${year}-${month}-${day}`;
        }
    }
    return String(v?.text?.content ?? "").trim();
}

function cellRelationBlockIds(v: AvCellLike | null | undefined): string[] {
    const blockIDs = v?.relation?.blockIDs;
    return Array.isArray(blockIDs)
        ? blockIDs.filter((id): id is string => typeof id === "string" && Boolean(id))
        : [];
}

/**
 * 计算两个 YYYY-MM-DD 日期的相隔天数 (target - base)
 */
export function diffCalendarDays(targetDateStr: string, baseDateStr: string): number {
    const p1 = targetDateStr.split("-").map(Number);
    const p2 = baseDateStr.split("-").map(Number);
    if (p1.length < 3 || p2.length < 3) return 0;
    const d1 = new Date(p1[0], p1[1] - 1, p1[2]);
    const d2 = new Date(p2[0], p2[1] - 1, p2[2]);
    return Math.round((d1.getTime() - d2.getTime()) / (24 * 3600 * 1000));
}

function getTodayStr(): string {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
}

/**
 * 聚合成员证件与合同资产全景时间轴
 */
export function buildMemberAssetTimeline(
    memberAvItemId: string,
    certRows: AvRow[],
    certCols: Record<string, string>,
    contractRows: AvRow[],
    contractCols: Record<string, string>,
    options?: {
        today?: string;
        memberName?: string;
        expiringDaysThreshold?: number; // 默认 90 天
    },
): MemberTimelineReport {
    const today = options?.today || getTodayStr();
    const warnDays = options?.expiringDaysThreshold ?? 90;
    const timeline: MemberTimelineNode[] = [];
    const unassignedScope = isUnassignedMemberScope(memberAvItemId);

    let totalCerts = 0;
    let validCerts = 0;
    let expiringCerts = 0;
    let expiredCerts = 0;
    let unassignedCerts = 0;

    let totalContracts = 0;
    let activeContracts = 0;
    let totalDeposit = 0;
    let unassignedContracts = 0;

    // 1. 处理该成员的证件行 (certs)
    if (Array.isArray(certRows) && certCols) {
        for (const row of certRows) {
            const title = (certCols.name && cellText(row.cells[certCols.name])) || "";
            if (!title || title === "—") continue;

            // 校验是否归属该成员：一行可关联多个成员，未关联任何成员才进「未指定」桶
            const relBlocks = certCols.member ? cellRelationBlockIds(row.cells[certCols.member]) : [];
            if (relBlocks.length === 0) {
                unassignedCerts++;
                if (!unassignedScope) continue;
            } else if (unassignedScope) {
                continue;
            } else if (!relBlocks.includes(memberAvItemId)) {
                continue;
            }

            totalCerts++;
            const category = certCols.category ? cellText(row.cells[certCols.category]) : undefined;
            const holderNo = certCols.holder_no ? cellText(row.cells[certCols.holder_no]) : undefined;
            const expiryStr = certCols.expiry ? cellDate(row.cells[certCols.expiry]) : "";
            const dueStr = certCols.due ? cellDate(row.cells[certCols.due]) : "";

            // 优先以 expiry 为主效期节点
            if (expiryStr && expiryStr !== "—") {
                const days = diffCalendarDays(expiryStr, today);
                let status: AssetNodeStatus;
                if (days < 0) {
                    status = "expired";
                    expiredCerts++;
                } else if (days <= warnDays) {
                    status = "expiring_soon";
                    expiringCerts++;
                    validCerts++;
                } else {
                    status = "valid";
                    validCerts++;
                }

                timeline.push({
                    id: `${row.itemID}_expiry`,
                    module: "certs",
                    title,
                    category,
                    date: expiryStr,
                    dateType: "expiry",
                    status,
                    daysRemaining: days,
                    extra: {
                        holderNo: holderNo && holderNo !== "—" ? holderNo : undefined,
                    },
                });
            } else {
                validCerts++;
            }

            // 若有审验日/签注日 due，另作为时间轴单独里程碑节点
            if (dueStr && dueStr !== "—" && dueStr !== expiryStr) {
                const days = diffCalendarDays(dueStr, today);
                const status: AssetNodeStatus = days < 0 ? "expired" : days <= warnDays ? "expiring_soon" : "valid";
                timeline.push({
                    id: `${row.itemID}_due`,
                    module: "certs",
                    title: `${title}（签注/审验）`,
                    category,
                    date: dueStr,
                    dateType: "endorsement",
                    status,
                    daysRemaining: days,
                });
            }
        }
    }

    // 2. 处理该成员的合同协议行 (contracts)
    if (Array.isArray(contractRows) && contractCols) {
        for (const row of contractRows) {
            const title = (contractCols.name && cellText(row.cells[contractCols.name])) || "";
            if (!title || title === "—") continue;

            const relBlocks = contractCols.member ? cellRelationBlockIds(row.cells[contractCols.member]) : [];
            if (relBlocks.length === 0) {
                unassignedContracts++;
                if (!unassignedScope) continue;
            } else if (unassignedScope) {
                continue;
            } else if (!relBlocks.includes(memberAvItemId)) {
                continue;
            }

            totalContracts++;
            const category = contractCols.category ? cellText(row.cells[contractCols.category]) : undefined;
            const party = contractCols.party ? cellText(row.cells[contractCols.party]) : undefined;
            const depositVal = contractCols.deposit ? cellNumber(row.cells[contractCols.deposit]) : undefined;
            const autoRenew = contractCols.auto_renew ? cellCheckbox(row.cells[contractCols.auto_renew]) : false;
            const expiryStr = contractCols.expiry ? cellDate(row.cells[contractCols.expiry]) : "";
            const dateStr = contractCols.date ? cellDate(row.cells[contractCols.date]) : "";

            if (depositVal !== undefined && depositVal > 0) {
                totalDeposit += depositVal;
            }

            if (expiryStr && expiryStr !== "—") {
                const days = diffCalendarDays(expiryStr, today);
                let status: AssetNodeStatus;
                if (days < 0) {
                    status = "expired";
                } else if (days <= warnDays) {
                    status = "expiring_soon";
                    activeContracts++;
                } else {
                    status = "valid";
                    activeContracts++;
                }

                timeline.push({
                    id: `${row.itemID}_contract_expiry`,
                    module: "contracts",
                    title,
                    category,
                    date: expiryStr,
                    dateType: "contract_end",
                    status,
                    daysRemaining: days,
                    extra: {
                        party: party && party !== "—" ? party : undefined,
                        deposit: depositVal,
                        autoRenew,
                    },
                });
            } else {
                activeContracts++;
                if (dateStr && dateStr !== "—") {
                    timeline.push({
                        id: `${row.itemID}_contract_start`,
                        module: "contracts",
                        title,
                        category,
                        date: dateStr,
                        dateType: "contract_start",
                        status: "valid",
                        daysRemaining: diffCalendarDays(dateStr, today),
                        extra: {
                            party: party && party !== "—" ? party : undefined,
                            deposit: depositVal,
                            autoRenew,
                        },
                    });
                }
            }
        }
    }

    // 3. 时间轴排序：临期优先（即将到期 > 远期 > 已过期），日期升序
    timeline.sort((a, b) => {
        // 未到期的按到期先后排，已逾期的排在后部
        const aOverdue = a.daysRemaining < 0;
        const bOverdue = b.daysRemaining < 0;
        if (aOverdue !== bOverdue) {
            return aOverdue ? 1 : -1;
        }
        return a.date.localeCompare(b.date);
    });

    return {
        memberAvItemId,
        memberName: options?.memberName,
        totalCertsCount: totalCerts,
        validCertsCount: validCerts,
        expiringCertsCount: expiringCerts,
        expiredCertsCount: expiredCerts,
        totalContractsCount: totalContracts,
        activeContractsCount: activeContracts,
        totalDepositAmount: Math.round(totalDeposit * 100) / 100,
        unassignedCertsCount: unassignedCerts,
        unassignedContractsCount: unassignedContracts,
        timeline,
    };
}

/**
 * 格式化成员资产时间轴简报文本
 */
export function formatMemberTimelineReportText(report: MemberTimelineReport): string {
    const title = report.memberName ? `【${report.memberName} · 个人资产与合约时间轴】` : `【个人资产与合约时间轴】`;
    const lines: string[] = [title];

    lines.push(`📄 证件概览：共 ${report.totalCertsCount} 件（${report.validCertsCount} 件有效在保，${report.expiringCertsCount} 件临期，${report.expiredCertsCount} 件已到期）`);
    lines.push(`📑 合约概览：共 ${report.totalContractsCount} 份（${report.activeContractsCount} 份履约中，累计押金 ¥${formatAmount(report.totalDepositAmount)}）`);
    lines.push("──────────────────");

    if (report.timeline.length === 0) {
        lines.push("（该成员名下暂无关联的到期时间轴节点）");
        return lines.join("\n");
    }

    lines.push("【效期与履约时间轴】");
    for (const node of report.timeline) {
        let tag = "✔";
        const validDays = Number.isFinite(node.daysRemaining) ? node.daysRemaining : 0;
        let daysDesc = `剩 ${validDays} 天`;
        if (node.status === "expired") {
            tag = "❌";
            daysDesc = `已逾期 ${Math.abs(validDays)} 天`;
        } else if (node.status === "expiring_soon") {
            tag = "⚠️";
            daysDesc = `临期 · 剩 ${validDays} 天`;
        }

        const typeLabel = node.module === "certs" ? "证件" : "合同";
        const extraParts: string[] = [];
        if (node.extra?.holderNo) extraParts.push(`号：${node.extra.holderNo}`);
        if (node.extra?.party) extraParts.push(`相对方：${node.extra.party}`);
        if (node.extra?.deposit) extraParts.push(`押金 ¥${formatAmount(node.extra.deposit)}`);
        if (node.extra?.autoRenew) extraParts.push("🔄 自动续约");

        const extraText = extraParts.length > 0 ? ` (${extraParts.join(" · ")})` : "";
        lines.push(`${tag} ${node.date} [${typeLabel}] ${node.title} · ${daysDesc}${extraText}`);
    }

    return lines.join("\n");
}

/**
 * 成员个人资产与合约时间轴异步弹窗流
 */
export async function openMemberTimelineFlow(
    m: any,
    plugin: any,
    t: (k: string) => string,
    DialogCls: any,
    showMessageFn: any,
): Promise<void> {
    // 防御纵深：访客只读模式不得查看成员证件/合同/押金明细（入口已隐藏，仍防其他调用方）
    if (plugin?.runtime?.guestModeActive) {
        showMessageFn?.(t("guest.assetTimelineBlocked"));
        return;
    }
    const certRef = plugin.settings.dbRefs?.certs;
    const contractRef = plugin.settings.dbRefs?.contracts;
    const scope = String(m?.avItemId ?? "");
    const unassignedScope = scope === UNASSIGNED_MEMBER_SCOPE;
    if (!scope) {
        // 成员没有 AV 行时不得退化成「全部行」，否则会把别人的记录显示在该成员名下
        showMessageFn?.(t("members.timelineNoRow"), 4000, "info");
        return;
    }

    let certRows: AvRow[] = [];
    let contractRows: AvRow[] = [];

    const { renderLedgerAll } = await import("./siyuan");

    // 读取失败或不完整时如实提示，不把“读不到”显示成“0 份证件/合同”
    const reads = createReadTracker();
    if (certRef?.avId) certRows = (await reads.read("certs", () => renderLedgerAll(certRef.avId)))?.rows ?? [];
    if (contractRef?.avId) contractRows = (await reads.read("contracts", () => renderLedgerAll(contractRef.avId)))?.rows ?? [];

    const report = buildMemberAssetTimeline(
        scope,
        certRows,
        certRef?.columns ?? {},
        contractRows,
        contractRef?.columns ?? {},
        { memberName: unassignedScope ? t("members.unassigned") : m.name },
    );

    const dialogTitle = unassignedScope
        ? t("members.timelineUnassignedTitle")
        : t("members.timelineTitle").replace("${name}", m.name);
    const unassignedTotal = report.unassignedCertsCount + report.unassignedContractsCount;
    const unassignedButton = !unassignedScope && unassignedTotal > 0
        ? `<button class="b3-button b3-button--outline" id="lv-member-timeline-unassigned">${escapeHtml(t("members.timelineUnassigned").replace("${n}", String(unassignedTotal)))}</button>`
        : "";
    const dlg = new DialogCls({
        title: escapeHtml(dialogTitle),
        content: `<div class="b3-dialog__content lv-dialog-scroll-body" id="lv-member-timeline-body">${modalWarningHtml(reads.failed.length ? [t("modal.readIncomplete").replace("${modules}", reads.failed.map((id) => t(`module.${id}`)).join("、"))] : [])}</div>
<div class="b3-dialog__action"><button class="b3-button b3-button--cancel" id="lv-member-timeline-close">${t("close")}</button>${unassignedButton}<button class="b3-button" id="lv-member-timeline-copy">${t("members.timelineCopy")}</button></div>`,
        width: "min(600px, 94vw)",
    });

    const body = dlg.element.querySelector("#lv-member-timeline-body") as HTMLElement;
    const copyBtn = dlg.element.querySelector("#lv-member-timeline-copy") as HTMLButtonElement;
    (dlg.element.querySelector("#lv-member-timeline-close") as HTMLButtonElement).onclick = () => dlg.destroy();
    const unassignedBtn = dlg.element.querySelector("#lv-member-timeline-unassigned") as HTMLButtonElement | null;
    if (unassignedBtn) {
        unassignedBtn.onclick = () => {
            dlg.destroy();
            void openMemberTimelineFlow(
                { name: t("members.unassigned"), avItemId: UNASSIGNED_MEMBER_SCOPE },
                plugin,
                t,
                DialogCls,
                showMessageFn,
            );
        };
    }
    bindDialogA11y({ dlg });

    const metrics = document.createElement("div");
    metrics.className = "lv-metric-grid-3";

    const makeBox = (cap: string, numVal: string | number, sub: string, colorClass?: string) => {
        const d = document.createElement("div");
        d.className = "lv-metric-item";
        d.innerHTML = `<span class="lv-caption">${cap}</span><b class="lv-num lv-metric-val${colorClass ? ` ${colorClass}` : ""}">${numVal}</b><span class="lv-caption">${sub}</span>`;
        return d;
    };

    metrics.append(
        makeBox(t("members.timelineCertsCount"), report.totalCertsCount, `${report.validCertsCount} 有效 · ${report.expiringCertsCount} 临期`, "lv-tx-accent"),
        makeBox(t("members.timelineContractsCount"), report.totalContractsCount, `${report.activeContractsCount} 份履约中`, "lv-tx-warn"),
        makeBox(t("members.timelineDeposits"), `¥${formatAmount(report.totalDepositAmount)}`, "累计押金"),
    );
    body.appendChild(metrics);

    const timelineSec = document.createElement("div");
    timelineSec.className = "lv-dialog-list";

    if (report.timeline.length === 0) {
        const empty = document.createElement("div");
        empty.className = "lv-caption lv-dialog-empty";
        empty.textContent = t("members.timelineEmpty");
        timelineSec.appendChild(empty);
    } else {
        for (const node of report.timeline) {
            const rowEl = document.createElement("div");
            rowEl.className = "lv-metric-item lv-dialog-row";

            const left = document.createElement("div");
            left.className = "lv-dialog-row__left";

            const badge = document.createElement("span");
            const badgeClass = node.status === "expired" ? "red" : node.status === "expiring_soon" ? "orange" : "green";
            badge.className = `lv-badge ${badgeClass}`;
            badge.textContent = node.status === "expired" ? t("members.timelineNodeExpired") : node.status === "expiring_soon" ? t("members.timelineNodeExpiring") : t("members.timelineNodeValid");

            const typeTag = document.createElement("span");
            typeTag.className = "lv-badge gray";
            typeTag.textContent = node.module === "certs" ? "证件" : "合同";

            const nameSpan = document.createElement("b");
            nameSpan.className = "lv-dialog-name";
            nameSpan.textContent = node.title;

            const extraInfo: string[] = [];
            if (node.extra?.holderNo) extraInfo.push(node.extra.holderNo);
            if (node.extra?.party) extraInfo.push(node.extra.party);
            if (node.extra?.deposit) extraInfo.push(`押金 ¥${formatAmount(node.extra.deposit)}`);
            if (node.extra?.autoRenew) extraInfo.push("自动续约");

            const infoSpan = document.createElement("span");
            infoSpan.className = "lv-caption lv-dialog-ellipsis-sm";
            infoSpan.textContent = extraInfo.join(" · ");

            left.append(badge, typeTag, nameSpan, infoSpan);

            const right = document.createElement("div");
            right.className = "lv-dialog-row__right";
            const validDays = Number.isFinite(node.daysRemaining) ? node.daysRemaining : 0;
            const daysDesc = validDays < 0
                ? `<b class="lv-tx-warn">${t("members.timelineDaysOverdue").replace("${n}", String(Math.abs(validDays)))}</b>`
                : validDays <= 90
                    ? `<b class="lv-tx-warn">${t("members.timelineDaysLeft").replace("${n}", String(validDays))}</b>`
                    : `<span class="lv-caption">${t("members.timelineDaysLeft").replace("${n}", String(validDays))}</span>`;

            right.innerHTML = `<div>${daysDesc}</div><span class="lv-caption">${node.date}</span>`;

            rowEl.append(left, right);
            timelineSec.appendChild(rowEl);
        }
    }

    body.appendChild(timelineSec);

    copyBtn.onclick = async () => {
        const text = formatMemberTimelineReportText(report);
        try {
            if (!(await safeCopyText(text))) throw new Error("clipboard unavailable");
            showMessageFn(t("members.timelineCopied"), 2500, "info");
        } catch {
            showMessageFn(t("ledger.copyAsImageFail"), 4000, "error");
        }
    };
}
