/**
 * 儿童生长发育曲线与疫苗接种日程弹窗（解耦抽取自 ledger.svelte，促进大文件瘦身）
 */

import { formatUserKernelError } from "@/core/siyuan-transport";
import { collectGrowthSeries, whoBand, whoPercentile } from "./growth";
import { bindDialogA11y } from "./dialog-a11y";
import { calculateVaccineSchedule, normalizeVaccineName } from "./immunization";
import {
    applyVaccineMigration,
    buildVaccineMigrationPlan,
    collectVaccineRecords,
    countUnattributedVaccineRecords,
    isVaccineMigrationJournal,
    mergeVaccineRecords,
    rollbackVaccineMigration,
    VACCINE_MIGRATION_JOURNAL_NAME,
    vaccineSnapshotFromRow,
    writeVaccineMigrationRow,
    type VaccineMergeReport,
    type VaccineMigrationItem,
    type VaccineMigrationJournal,
    type VaccineMigrationPlan,
    type VaccineSourceRecord,
} from "./vaccine-dedupe";
import { addDetachedRow, removeLedgerRows, setCell, renderLedgerAll, type AvRow } from "./siyuan";
import { writeLedgerRow } from "./ledger-writer";
import { pointsToSmoothBezierPath } from "./chart";
import { uiIcon } from "@/ui/icons";
import type { FamilyMember } from "@/types";

const mk = (t: string, c = "", s = "") => {
    const el = document.createElement(t);
    if (c) el.className = c;
    if (s) el.textContent = s;
    return el;
};

export interface GrowthChartDialogOptions {
    t: (k: string) => string;
    rows: any[];
    columns: Record<string, string | undefined>;
    members: FamilyMember[];
    DialogCls: any;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
}

export function openGrowthChartDialog(options: GrowthChartDialogOptions): void {
    const { t, rows, columns, members, DialogCls, showMessageFn } = options;
    const series = collectGrowthSeries(rows, columns, members);
    const dlg = new DialogCls({
        title: t("ledger.growthChart"),
        content: `<div class="b3-dialog__content lv-dialog-scroll-body" id="lv-growth-body"></div>`,
        width: "min(560px, 94vw)",
    });
    bindDialogA11y({ dlg });
    const body = dlg.element.querySelector("#lv-growth-body") as HTMLElement;
    if (!body) return;

    if (series.length === 0) {
        body.innerHTML = `<div class="ft__on-surface" style="font-size:13px;padding:12px">${t("ledger.noGrowthData")}</div>`;
        return;
    }

    const COLORS = [
        "var(--lv-accent, #60a5fa)",
        "var(--lv-danger, #f87171)",
        "var(--lv-ok, #34d399)",
        "var(--b3-theme-info, #a78bfa)",
        "var(--lv-warn, #fbbf24)"
    ];
    const NS = "http://www.w3.org/2000/svg";
    const el = (tag: string, attrs: Record<string, string | number>, textContent?: string) => {
        const e = document.createElementNS(NS, tag);
        for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
        if (textContent !== undefined) e.textContent = textContent;
        return e;
    };

    let bandMode: "auto" | "male" | "female" | "off" = "auto";
    const sexById = new Map(members.map((m) => [m.id, m.sex as "male" | "female" | undefined]));
    const controls = document.createElement("div");
    controls.className = "lv-dialog-row__left lv-mb-10";
    const ctlLabel = document.createElement("span");
    ctlLabel.className = "ft__on-surface";
    ctlLabel.textContent = t("ledger.growthWhoSex");
    const sel = document.createElement("select");
    sel.className = "b3-select";
    for (const [v, key] of [["auto", "ledger.growthWhoAuto"], ["male", "members.sex.male"], ["female", "members.sex.female"], ["off", "ledger.growthWhoOff"]] as const) {
        sel.add(new Option(t(key), v));
    }
    sel.addEventListener("change", () => { bandMode = sel.value as typeof bandMode; renderPanels(); });
    controls.append(ctlLabel, sel);
    body.appendChild(controls);

    function renderPanels() {
        body.querySelectorAll(".lv-growth-panel, .lv-growth-note").forEach((n) => n.remove());
        for (const metric of ["height", "weight"] as const) {
            const ss = series.filter((s) => s.metric === metric);
            if (!ss.length) continue;
            const panel = document.createElement("div");
            panel.className = "lv-growth-panel";
            const head = document.createElement("div");
            head.className = "lv-domain-title lv-mt-10";
            head.textContent = t(metric === "height" ? "ledger.growthHeight" : "ledger.growthWeight");
            panel.appendChild(head);
            const W = 500, H = 170, PAD = 40;
            const all = ss.flatMap((s) => s.points.map((p, pi) => ({ x: p.ageMonths ?? pi, y: p.value })));
            if (!all.length) continue;
            const xs = all.map((p) => p.x), ys = all.map((p) => p.y);
            const xMin = Math.min(...xs), xMax = Math.max(...xs);
            let yMin = Math.min(...ys), yMax = Math.max(...ys);

            const knownSexes = [...new Set(ss.map((s) => sexById.get(s.memberId)).filter(Boolean))] as ("male" | "female")[];
            const bandSex: "male" | "female" | null =
                bandMode === "off" ? null : bandMode === "auto" ? (knownSexes.length === 1 ? knownSexes[0] : null) : bandMode;
            const x0b = Math.max(xMin, 0), x1b = Math.min(xMax, 60);
            const bandPts: { x: number; p3: number; p50: number; p97: number }[] = [];
            if (bandSex && x1b >= x0b) {
                const samples = new Set<number>([x0b, x1b]);
                for (let m = Math.ceil(x0b); m <= Math.floor(x1b); m++) samples.add(m);
                for (const x of [...samples].sort((a, b) => a - b)) {
                    const b = whoBand(bandSex, metric, x);
                    if (b) { bandPts.push({ x, p3: b.p3, p50: b.p50, p97: b.p97 }); yMin = Math.min(yMin, b.p3); yMax = Math.max(yMax, b.p97); }
                }
            }
            const sx = (x: number) => (xMax === xMin ? W / 2 : PAD + ((x - xMin) / (xMax - xMin)) * (W - PAD * 2));
            const sy = (y: number) => (yMax === yMin ? H / 2 : H - PAD - ((y - yMin) / (yMax - yMin)) * (H - PAD * 2));
            const fx = (x: number) => (Number.isInteger(x) ? String(x) : (Math.round(x * 10) / 10).toFixed(1));
            const svg = el("svg", {
                viewBox: `0 0 ${W} ${H}`,
                style: "width:100%;height:auto;max-width:100%;display:block;",
            });

            svg.appendChild(el("line", { x1: PAD, y1: H - PAD, x2: W - PAD / 2, y2: H - PAD, stroke: "var(--lv-line)", "stroke-opacity": "0.5" }));
            svg.appendChild(el("line", { x1: PAD, y1: PAD / 2, x2: PAD, y2: H - PAD, stroke: "var(--lv-line)", "stroke-opacity": "0.5" }));
            svg.appendChild(el("text", { x: PAD - 6, y: PAD / 2 + 4, "text-anchor": "end", "font-size": 10, fill: "var(--lv-tx-3)" }, String(Math.round(yMax * 10) / 10)));
            svg.appendChild(el("text", { x: PAD - 6, y: H - PAD + 4, "text-anchor": "end", "font-size": 10, fill: "var(--lv-tx-3)" }, String(Math.round(yMin * 10) / 10)));
            svg.appendChild(el("text", { x: PAD, y: H - PAD + 14, "font-size": 10, fill: "var(--lv-tx-3)" }, fx(xMin)));
            svg.appendChild(el("text", { x: W - PAD / 2, y: H - PAD + 14, "text-anchor": "end", "font-size": 10, fill: "var(--lv-tx-3)" }, `${fx(xMax)}${xs.some((x) => x > 0) ? "月龄" : ""}`));

            if (bandPts.length >= 2) {
                const top = bandPts.map((b) => `${sx(b.x)},${sy(b.p97)}`).join(" ");
                const bottom = [...bandPts].reverse().map((b) => `${sx(b.x)},${sy(b.p3)}`).join(" ");
                svg.appendChild(el("polygon", { points: `${top} ${bottom}`, fill: "var(--lv-accent)", opacity: 0.08 }));
                svg.appendChild(el("polyline", { points: bandPts.map((b) => `${sx(b.x)},${sy(b.p50)}`).join(" "), fill: "none", stroke: "var(--lv-accent)", opacity: 0.45, "stroke-width": 1.2, "stroke-dasharray": "4 3" }));
                const bandLabel = el("text", { x: W - PAD / 2, y: PAD / 2 - 8, "text-anchor": "end", "font-size": 10, fill: "var(--lv-accent)", opacity: 0.85 });
                bandLabel.textContent = `WHO P3–P97 · ${t(bandSex === "male" ? "members.sex.male" : "members.sex.female")}`;
                svg.appendChild(bandLabel);
            }
            ss.forEach((s, i) => {
                const color = COLORS[i % COLORS.length];
                const pts = s.points;
                const memberSex = sexById.get(s.memberId);
                const pointEl = (x: number, y: number, p: { date: string; value: number; ageMonths: number | null }) => {
                    const dot = el("circle", { cx: sx(x), cy: sy(y), r: pts.length === 1 ? 3.5 : 3, fill: color, stroke: "var(--lv-surface)", "stroke-width": 1.5 });
                    const pct = memberSex && p.ageMonths !== null ? whoPercentile(memberSex, metric, p.ageMonths, p.value) : null;
                    const label = document.createElementNS(NS, "title");
                    label.textContent = pct !== null ? `P${Math.round(pct)} · ${p.date} ${p.value}` : `${p.date} ${p.value}`;
                    dot.appendChild(label);
                    return dot;
                };
                if (pts.length === 1) {
                    svg.appendChild(pointEl(sx(pts[0].ageMonths ?? 0), sy(pts[0].value), pts[0]));
                } else {
                    const chartPts = pts.map((p) => ({ x: sx(p.ageMonths ?? 0), y: sy(p.value) }));
                    const smoothPath = pointsToSmoothBezierPath(chartPts, 0.2);
                    const pathEl = el("path", {
                        d: smoothPath,
                        fill: "none",
                        stroke: color,
                        "stroke-width": 2.5,
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                    });
                    svg.appendChild(pathEl);
                    for (const p of pts) svg.appendChild(pointEl(p.ageMonths ?? 0, p.value, p));
                }
                const legend = el("text", { x: PAD + 4, y: PAD / 2 + 16 + i * 14, "font-size": 11, fill: color });
                legend.textContent = s.memberName;
                svg.appendChild(legend);
            });
            panel.appendChild(svg);
            body.appendChild(panel);
        }
        const note = document.createElement("div");
        note.className = "lv-growth-note ft__on-surface lv-caption lv-mt-6";
        note.textContent = t("ledger.growthWhoNote");
        body.appendChild(note);
    }
    try {
        renderPanels();
    } catch (e) {
        showMessageFn(t("ledger.growthFailed").replace("${msg}", formatUserKernelError(e)), 6000, "error");
    }
}

const VACCINE_ISSUE_I18N: Record<string, string> = {
    "missing-member": "ledger.vaccineIssue.missingMember",
    "missing-dose": "ledger.vaccineIssue.missingDose",
    "missing-date": "ledger.vaccineIssue.missingDate",
    duplicate: "ledger.vaccineIssue.duplicate",
    "dose-date-conflict": "ledger.vaccineIssue.doseDateConflict",
    "field-conflict": "ledger.vaccineIssue.fieldConflict",
    "ambiguous-dose": "ledger.vaccineIssue.ambiguousDose",
};

function vaccineIssueText(t: (k: string) => string, issue: string): string {
    return t(VACCINE_ISSUE_I18N[issue] ?? issue);
}

/** 头部已经展示「缺剂次/缺日期」时，问题行不再重复同一句。 */
function visibleVaccineIssues(issues: readonly string[], values: { doseNo?: number; date?: string }): string[] {
    return issues
        .filter((i) => i !== "duplicate")
        .filter((i) => !(i === "missing-dose" && values.doseNo === undefined))
        .filter((i) => !(i === "missing-date" && !values.date));
}

function vaccineSourceText(t: (k: string) => string, source: string): string {
    return source === "health" ? t("ledger.vaccineSourceHealth") : t("ledger.vaccineSourceParenting");
}

async function loadVaccineJournal(plugin: any): Promise<VaccineMigrationJournal | null> {
    if (typeof plugin?.loadData !== "function") return null;
    try {
        const raw = await plugin.loadData(VACCINE_MIGRATION_JOURNAL_NAME);
        return isVaccineMigrationJournal(raw) ? raw : null;
    } catch {
        return null;
    }
}

async function persistVaccineJournal(plugin: any, journal: VaccineMigrationJournal | null): Promise<void> {
    if (typeof plugin?.saveData !== "function") return;
    await plugin.saveData(VACCINE_MIGRATION_JOURNAL_NAME, journal);
    // 思源 saveData 会缓存内存副本；清掉再读才能拿到刚写入的 journal。
    if (plugin?.data && typeof plugin.data === "object") delete plugin.data[VACCINE_MIGRATION_JOURNAL_NAME];
}

export interface VaccineScheduleDialogOptions {
    t: (k: string) => string;
    members: FamilyMember[];
    avId: string;
    columns: Record<string, string>;
    DialogCls: any;
    showMessageFn: (msg: string, timeout?: number, type?: string) => void;
    cellTextFn: (v: any) => string;
    onRecordSaved?: () => Promise<void>;
    /** 健康台账引用；提供时只读合并健康侧疫苗记录（category=vaccine）。 */
    health?: { avId?: string; columns?: Record<string, string> };
    /** 测试/复用注入：默认 renderLedgerAll。 */
    renderLedgerAllFn?: (avId: string) => Promise<{ complete: boolean; rows: any[] }>;
    /** 插件实例：访客模式判断、迁移 journal 持久化。 */
    plugin?: any;
    /** 测试注入：默认 removeLedgerRows。 */
    removeRowsFn?: (avId: string, rowIds: string[]) => Promise<void>;
}

/**
 * 儿童疫苗排期弹窗。
 *
 * GJ5：排期名额来自「健康 + 育儿」两侧去重后的记录（只读，默认零写入）。
 * 健康侧独有的记录可在预览后显式迁移到育儿台账；取消不写，迁移留 journal 可回滚。
 */
export async function openVaccineScheduleDialog(options: VaccineScheduleDialogOptions): Promise<void> {
    const { t, members, avId, columns, DialogCls, showMessageFn, onRecordSaved, health, renderLedgerAllFn, plugin, removeRowsFn } = options;
    const children = members.filter((m) => m.birthday && (m.role === "child" || !m.role));
    const candidate = children.length > 0 ? children : members.filter((m) => m.birthday);

    if (candidate.length === 0) {
        showMessageFn(t("ledger.vaccineNoBirthdayChild"), 4000, "info");
        return;
    }

    const readAll = renderLedgerAllFn ?? renderLedgerAll;
    const removeRows = removeRowsFn ?? removeLedgerRows;

    try {
        let all = await readAll(avId);
        if (!all.complete) {
            showMessageFn(t("ledger.loadIncomplete"), 5000, "error");
            return;
        }

        const healthCols: Record<string, string> = health?.columns ?? {};
        let healthRows: any[] = [];
        let healthState: "none" | "ok" | "incomplete" | "error" = health?.avId && health.columns ? "ok" : "none";
        if (healthState === "ok") {
            try {
                const healthAll = await readAll(health!.avId!);
                if (healthAll.complete) healthRows = healthAll.rows;
                else healthState = "incomplete";
            } catch {
                healthState = "error";
            }
        }
        let journal = await loadVaccineJournal(plugin);
        const guest = Boolean(plugin?.runtime?.guestModeActive);

        let selectedChildId = candidate[0].id;
        const dlg = new DialogCls({
            title: t("ledger.vaccineSchedule"),
            content: `<div class="b3-dialog__content lv-dialog-scroll-body" id="lv-vaccine-sched-body"></div>
<div class="b3-dialog__action"><button class="b3-button b3-button--cancel" id="lv-vaccine-sched-close">${t("close")}</button></div>`,
            width: "min(580px, 94vw)",
        });
        const body = dlg.element.querySelector("#lv-vaccine-sched-body") as HTMLElement;
        (dlg.element.querySelector("#lv-vaccine-sched-close") as HTMLButtonElement).onclick = () => dlg.destroy();
        bindDialogA11y({ dlg });

        const refreshAfterWrite = async () => {
            try {
                const next = await readAll(avId);
                if (next.complete) all = next;
            } catch { /* 保留旧行，界面仍可继续 */ }
            render();
            if (onRecordSaved) await onRecordSaved();
        };

        const renderSourceSummary = (report: VaccineMergeReport, child: FamilyMember, unattributedHealth: number) => {
            const box = mk("div", "lv-domain-box lv-mb-10");
            const top = mk("div", "lv-row-split");
            top.style.flexWrap = "wrap";
            top.append(
                mk("span", "lv-caption", `${t("ledger.vaccineSourceSummary")}：${t("ledger.vaccineSourceParenting")} ${report.stats.parentingRows} · ${t("ledger.vaccineSourceHealth")} ${report.stats.healthRows} · ${t("ledger.vaccineDeduped")} ${report.stats.counted}`),
                mk("span", "lv-caption", child.name),
            );
            box.appendChild(top);

            const badges = mk("div", "lv-dialog-row__left lv-mt-2");
            badges.style.flexWrap = "wrap";
            if (report.stats.duplicates > 0) {
                badges.appendChild(mk("span", "lv-badge green", t("ledger.vaccineDuplicateBadge").replace("${n}", String(report.stats.duplicates))));
            }
            if (report.stats.conflicts > 0) {
                badges.appendChild(mk("span", "lv-badge orange", t("ledger.vaccineConflictBadge").replace("${n}", String(report.stats.conflicts))));
            }
            if (report.stats.review > 0) {
                badges.appendChild(mk("span", "lv-badge gray", t("ledger.vaccineReviewBadge").replace("${n}", String(report.stats.review))));
            }
            if (healthState === "incomplete") badges.appendChild(mk("span", "lv-badge orange", t("ledger.vaccineHealthIncomplete")));
            if (healthState === "error") badges.appendChild(mk("span", "lv-badge red", t("ledger.vaccineHealthReadFailed")));
            if (report.unattributed > 0 || unattributedHealth > 0) {
                // P3 已知限制：成员绑定失效时 report.unattributed 与健康侧计数可能串源，取 max 避免重复计数。
                const count = Math.max(report.unattributed, unattributedHealth);
                badges.appendChild(mk("span", "lv-badge gray", t("ledger.vaccineUnattributed").replace("${n}", String(count))));
            }
            if (badges.childElementCount > 0) box.appendChild(badges);
            body.appendChild(box);
        };

        const renderReviewList = (report: VaccineMergeReport) => {
            if (report.reviewGroups.length === 0) return;
            const details = document.createElement("details");
            details.className = "lv-dialog-sec";
            const summary = document.createElement("summary");
            summary.className = "lv-caption";
            summary.textContent = t("ledger.vaccineReviewTitle").replace("${n}", String(report.reviewGroups.length));
            details.appendChild(summary);
            for (const group of report.reviewGroups) {
                const item = mk("div", "lv-domain-item");
                item.style.flexDirection = "column";
                item.style.alignItems = "flex-start";
                item.style.overflowWrap = "anywhere";
                const head = mk("div", "lv-dialog-row__left");
                head.style.flexWrap = "wrap";
                head.append(
                    mk("b", "lv-dialog-name", group.vaccineName),
                    mk("span", "lv-caption", group.doseNo ? t("ledger.vaccineDoseN").replace("${n}", String(group.doseNo)) : t("ledger.vaccineMissingDose")),
                    mk("span", `lv-badge ${group.counted ? "gray" : "orange"}`, group.counted ? t("ledger.vaccineCountedOnce") : t("ledger.vaccineNotCounted")),
                );
                const metas = [
                    group.date ?? t("ledger.vaccineMissingDate"),
                    group.sources.map((s) => vaccineSourceText(t, s.source)).join(" + "),
                ];
                if (group.site) metas.push(group.site);
                const issues = visibleVaccineIssues(group.issues, group).map((i) => vaccineIssueText(t, i));
                item.append(head, mk("span", "lv-caption", metas.join(" · ")));
                if (issues.length > 0) item.appendChild(mk("span", "lv-caption", issues.join(" / ")));
                details.appendChild(item);
            }
            body.appendChild(details);
        };

        const renderMigrationActions = (report: VaccineMergeReport, unattributedHealth: number) => {
            const row = mk("div", "lv-domain-action-row");
            row.style.flexWrap = "wrap";
            row.style.gap = "8px";
            const plan = buildVaccineMigrationPlan(report);
            const canWriteColumns = ["category", "date", "vaccine_name", "dose_no", "member"].every((key) => Boolean(columns[key]));

            if (healthState === "ok" && report.stats.healthRows > 0) {
                if (plan.items.length > 0) {
                    const btn = document.createElement("button");
                    btn.type = "button";
                    btn.className = "b3-button b3-button--outline lv-btn-text-sm";
                    btn.textContent = t("ledger.vaccineMigrateButton").replace("${n}", String(plan.items.length));
                    if (guest) {
                        btn.disabled = true;
                        btn.title = t("guest.writeBlocked");
                    } else if (!canWriteColumns) {
                        btn.disabled = true;
                        btn.title = t("ledger.vaccineMigrateMissingColumns");
                    } else {
                        btn.onclick = () => openMigrationPreview(plan);
                    }
                    row.appendChild(btn);
                }
                if (plan.skippedExisting > 0) {
                    row.appendChild(mk("span", "lv-caption", t(plan.items.length > 0 ? "ledger.vaccineMigrateSkipped" : "ledger.vaccineMigrateNothing").replace("${n}", String(plan.skippedExisting))));
                }
                if (unattributedHealth > 0) {
                    row.appendChild(mk("span", "lv-caption", t("ledger.vaccineMigrateUnattributed").replace("${n}", String(unattributedHealth))));
                }
            }

            if (journal && journal.avId === avId && journal.created.length > 0) {
                const rb = document.createElement("button");
                rb.type = "button";
                rb.className = "b3-button b3-button--text lv-btn-text-sm";
                rb.textContent = t("ledger.vaccineRollbackButton").replace("${n}", String(journal.created.length));
                if (guest) {
                    rb.disabled = true;
                    rb.title = t("guest.writeBlocked");
                } else {
                    rb.onclick = () => openRollbackDialog();
                }
                row.appendChild(rb);
            }
            if (row.childElementCount > 0) body.appendChild(row);
        };

        const openMigrationPreview = (plan: VaccineMigrationPlan) => {
            const checked = new Set(plan.items.filter((i) => i.selected).map((i) => i.key));
            const doseOverrides = new Map<string, number>();
            const mDlg = new DialogCls({
                title: t("ledger.vaccineMigrateTitle"),
                content: `<div class="b3-dialog__content lv-dialog-scroll-body" id="lv-vaccine-mig-body"></div>
<div class="b3-dialog__action">
  <button class="b3-button b3-button--cancel" id="lv-vaccine-mig-cancel">${t("cancel")}</button>
  <button class="b3-button" id="lv-vaccine-mig-confirm"></button>
</div>`,
                width: "min(560px, 94vw)",
            });
            const mBody = mDlg.element.querySelector("#lv-vaccine-mig-body") as HTMLElement;
            const confirmBtn = mDlg.element.querySelector("#lv-vaccine-mig-confirm") as HTMLButtonElement;
            const cancelBtn = mDlg.element.querySelector("#lv-vaccine-mig-cancel") as HTMLButtonElement;
            bindDialogA11y({ dlg: mDlg, defaultFocus: "#lv-vaccine-mig-confirm" });

            mBody.appendChild(mk("p", "lv-caption", t("ledger.vaccineMigrateIntro").replace("${n}", String(plan.items.length))));
            const list = mk("div", "lv-dialog-sec");
            for (const item of plan.items) {
                const labelEl = document.createElement("label");
                labelEl.className = "lv-domain-item lv-dialog-row";
                labelEl.style.alignItems = "flex-start";
                labelEl.style.gap = "8px";

                const cb = document.createElement("input");
                cb.type = "checkbox";
                cb.className = "b3-checkbox";
                cb.checked = checked.has(item.key);
                cb.style.width = "16px";
                cb.style.height = "16px";
                cb.style.flex = "0 0 auto";
                cb.style.marginTop = "3px";
                cb.onchange = () => {
                    if (cb.checked) checked.add(item.key);
                    else checked.delete(item.key);
                    updateConfirm();
                };

                const col = mk("div", "lv-dialog-col");
                col.style.flex = "1";
                col.style.minWidth = "0";
                col.style.overflowWrap = "anywhere";
                const head = mk("div", "lv-dialog-row__left");
                head.append(mk("b", "lv-dialog-name", item.vaccineName));
                head.appendChild(item.doseNo
                    ? mk("span", "lv-caption", t("ledger.vaccineDoseN").replace("${n}", String(item.doseNo)))
                    : mk("span", "lv-badge orange", t("ledger.vaccineMissingDose")));
                const metas = [
                    item.date ?? t("ledger.vaccineMissingDate"),
                    t("ledger.vaccineSourceHealth"),
                ];
                if (item.site) metas.push(item.site);
                if (item.batch) metas.push(`${t("field.vaccine_batch")}: ${item.batch}`);
                col.appendChild(head);
                col.appendChild(mk("span", "lv-caption", metas.join(" · ")));
                if (item.note) {
                    const noteLine = mk("span", "lv-caption", `${t("field.note")}: ${item.note}`);
                    noteLine.style.overflowWrap = "anywhere";
                    col.appendChild(noteLine);
                }
                if (item.issues.length > 0) {
                    const visible = visibleVaccineIssues(item.issues, item);
                    if (visible.length > 0) col.appendChild(mk("span", "lv-caption", visible.map((i) => vaccineIssueText(t, i)).join(" / ")));
                }
                if (!item.doseNo) {
                    const doseLabel = mk("label", "lv-form-group");
                    doseLabel.style.marginTop = "6px";
                    doseLabel.appendChild(mk("span", "lv-caption", t("ledger.vaccineMigDoseLabel")));
                    const doseInput = document.createElement("input");
                    doseInput.type = "number";
                    doseInput.min = "1";
                    doseInput.step = "1";
                    doseInput.className = "b3-text-field";
                    doseInput.style.width = "96px";
                    doseInput.placeholder = t("ledger.vaccineMigDosePlaceholder");
                    doseInput.oninput = () => {
                        const n = Number(doseInput.value);
                        if (Number.isFinite(n) && n > 0) doseOverrides.set(item.key, Math.floor(n));
                        else doseOverrides.delete(item.key);
                    };
                    doseLabel.appendChild(doseInput);
                    col.appendChild(doseLabel);
                }
                labelEl.append(cb, col);
                list.appendChild(labelEl);
            }
            mBody.appendChild(list);
            const foot = mk("p", "lv-caption", t("ledger.vaccineMigrateFooter"));
            mBody.appendChild(foot);

            const updateConfirm = () => {
                const n = checked.size;
                confirmBtn.textContent = `${t("ledger.vaccineMigrateConfirm")}（${n}）`;
                confirmBtn.disabled = n === 0;
            };
            updateConfirm();

            cancelBtn.onclick = () => mDlg.destroy();

            confirmBtn.onclick = async () => {
                if (confirmBtn.disabled) return;
                confirmBtn.disabled = true;
                cancelBtn.disabled = true;
                const selectedItems = plan.items
                    .filter((i) => checked.has(i.key))
                    .map((i) => ({ ...i, doseNo: doseOverrides.get(i.key) ?? i.doseNo }));
                const selectedKeys = new Set(selectedItems.map((i) => i.key));
                const effectivePlan: VaccineMigrationPlan = {
                    ...plan,
                    items: plan.items.map((i) => selectedItems.find((s) => s.key === i.key) ?? i),
                };
                try {
                    const result = await applyVaccineMigration(effectivePlan, {
                        confirmed: true,
                        avId,
                        selectedKeys: [...selectedKeys],
                        deps: {
                            writeRow: async (item: VaccineMigrationItem) => writeVaccineMigrationRow(
                                () => writeLedgerRow({
                                    moduleId: "parenting",
                                    target: { avId, columns },
                                    name: item.vaccineName,
                                    fields: {
                                        category: "vaccine_p",
                                        date: item.date,
                                        vaccine_name: item.vaccineName,
                                        dose_no: item.doseNo,
                                        vaccine_batch: item.batch,
                                        vaccine_site: item.site,
                                        member: item.memberId,
                                        note: item.note,
                                    },
                                    plugin,
                                    members: plugin?.settings?.members,
                                    addRowFn: addDetachedRow,
                                    setCellFn: setCell,
                                }),
                                (rowId) => removeRows(avId, [rowId]),
                            ),
                            removeRow: async (rowId) => removeRows(avId, [rowId]),
                            saveJournal: (j) => persistVaccineJournal(plugin, j),
                        },
                    });
                    if (result.status === "completed" || result.status === "partial") {
                        journal = result.journal;
                        mDlg.destroy();
                        showMessageFn(
                            t(result.status === "completed" ? "ledger.vaccineMigrateDone" : "ledger.vaccineMigratePartial").replace("${n}", String(result.written)),
                            result.status === "completed" ? 3500 : 6000,
                            result.status === "completed" ? "info" : "error",
                        );
                        await refreshAfterWrite();
                    } else {
                        showMessageFn(t("ledger.vaccineMigrateFailed"), 6000, "error");
                        confirmBtn.disabled = false;
                        cancelBtn.disabled = false;
                    }
                } catch (err) {
                    showMessageFn(t("ledger.saveFailed").replace("${msg}", err instanceof Error ? err.message : String(err)), 6000, "error");
                    confirmBtn.disabled = false;
                    cancelBtn.disabled = false;
                }
            };
        };

        const openRollbackDialog = () => {
            if (!journal) return;
            const current = journal;
            const rDlg = new DialogCls({
                title: t("ledger.vaccineRollbackTitle"),
                content: `<div class="b3-dialog__content lv-dialog-col">
                    <p class="lv-caption" style="margin:0">${t("ledger.vaccineRollbackIntro").replace("${n}", String(current.created.length))}</p>
                    <p class="lv-caption" style="margin:0">${t("ledger.vaccineRollbackKeep")}</p>
                </div>
                <div class="b3-dialog__action">
                    <button class="b3-button b3-button--cancel" id="lv-vaccine-rb-cancel">${t("cancel")}</button>
                    <button class="b3-button" id="lv-vaccine-rb-confirm">${t("ledger.vaccineRollbackConfirm")}</button>
                </div>`,
                width: "min(440px, 94vw)",
            });
            bindDialogA11y({ dlg: rDlg, defaultFocus: "#lv-vaccine-rb-cancel" });
            (rDlg.element.querySelector("#lv-vaccine-rb-cancel") as HTMLButtonElement).onclick = () => rDlg.destroy();
            (rDlg.element.querySelector("#lv-vaccine-rb-confirm") as HTMLButtonElement).onclick = async function (this: HTMLButtonElement) {
                this.disabled = true;
                try {
                    const rowsNow = await readAll(current.avId || avId);
                    if (!rowsNow.complete) {
                        // 读不全表时不能把所有行当作“已删除”并清空 journal；保留凭证，允许重试。
                        this.disabled = false;
                        showMessageFn(t("ledger.loadIncomplete"), 5000, "error");
                        return;
                    }
                    const snapshots = new Map<string, ReturnType<typeof vaccineSnapshotFromRow>>();
                    for (const row of rowsNow.rows) snapshots.set(row.itemID, vaccineSnapshotFromRow(row, columns));
                    const result = await rollbackVaccineMigration(current, {
                        confirmed: true,
                        readComplete: true,
                        deps: {
                            readRow: async (rowId) => snapshots.get(rowId) ?? null,
                            removeRows: (rowIds) => removeRows(current.avId || avId, rowIds),
                            saveJournal: (j) => persistVaccineJournal(plugin, j),
                        },
                    });
                    if (result.status === "incomplete") {
                        this.disabled = false;
                        showMessageFn(t("ledger.loadIncomplete"), 5000, "error");
                        return;
                    }
                    rDlg.destroy();
                    journal = null;
                    showMessageFn(
                        t("ledger.vaccineRollbackDone").replace("${n}", String(result.removed)).replace("${skipped}", String(result.skipped + result.missing)),
                        4500,
                        "info",
                    );
                    await refreshAfterWrite();
                } catch (err) {
                    this.disabled = false;
                    showMessageFn(t("ledger.saveFailed").replace("${msg}", err instanceof Error ? err.message : String(err)), 6000, "error");
                }
            };
        };

        const render = () => {
            body.replaceChildren();
            const child = members.find((m) => m.id === selectedChildId) || candidate[0];
            if (!child.birthday) return;

            const parentingRecords: VaccineSourceRecord[] = collectVaccineRecords(all.rows, columns, "parenting");
            const healthRecords: VaccineSourceRecord[] = healthState === "ok"
                ? collectVaccineRecords(healthRows, healthCols, "health")
                : [];
            const belongs = (r: VaccineSourceRecord) => child.avItemId ? r.memberId === child.avItemId : !r.memberId;
            const report = mergeVaccineRecords([...parentingRecords.filter(belongs), ...healthRecords.filter(belongs)]);
            // report 只含当前孩子的记录，未归属健康记录要在过滤前单独计数，否则提示恒为 0。
            const unattributedHealth = countUnattributedVaccineRecords(healthRecords);

            const schedule = calculateVaccineSchedule(child.birthday, report.countedShots);
            if (!schedule) return;

            const topBar = mk("div", "lv-domain-head");
            if (candidate.length > 1) {
                const sel = mk("select", "b3-select") as HTMLSelectElement;
                for (const c of candidate) sel.add(new Option(`${c.name} (${c.birthday})`, c.id, false, c.id === selectedChildId));
                sel.onchange = () => { selectedChildId = sel.value; render(); };
                topBar.appendChild(sel);
            } else {
                topBar.appendChild(mk("b", "lv-dialog-name", `${child.name} · ${child.birthday}`));
            }
            const rateSpan = mk("span", "lv-caption");
            rateSpan.innerHTML = `${t("ledger.vaccineCompletionRate")}: <b class="lv-num lv-metric-val" style="color:var(--lv-data-accent);font-size:14px">${schedule.completionRate}%</b>`;
            topBar.appendChild(rateSpan);
            body.appendChild(topBar);

            const progressTrack = mk("div", "lv-member-retire-bar lv-mb-10");
            progressTrack.innerHTML = `<div style="height:100%;background:var(--lv-data-accent);width:${schedule.completionRate}%;border-radius:3px"></div>`;
            body.appendChild(progressTrack);

            const metrics = mk("div", "lv-metric-grid-4 lv-mb-10");
            const metricBox = (label: string, count: number, color?: string) => {
                const d = mk("div", "lv-metric-item lv-diag-stat-card fn__text-center");
                d.innerHTML = `<span class="lv-caption">${label}</span><b class="lv-num lv-metric-val${color ? ` ${color}` : ""}">${count}</b>`;
                return d;
            };
            metrics.append(
                metricBox(t("ledger.vaccineGiven"), schedule.givenCount, "lv-tx-accent"),
                metricBox(t("ledger.vaccineOverdue"), schedule.overdueCount, "lv-tx-danger"),
                metricBox(t("ledger.vaccineDueSoon"), schedule.dueSoonCount, "lv-tx-warn"),
                metricBox(t("ledger.vaccineUpcoming"), schedule.upcomingCount)
            );
            body.appendChild(metrics);

            renderSourceSummary(report, child, unattributedHealth);
            renderReviewList(report);

            const groupByShot = new Map<string, (typeof report.groups)[number]>();
            for (const group of report.groups) {
                if (!group.counted) continue;
                groupByShot.set(`${normalizeVaccineName(group.vaccineName)}|${group.doseNo}`, group);
            }
            const list = mk("div", "lv-dialog-sec");
            for (const it of schedule.items) {
                const itemEl = mk("div", "lv-domain-item lv-dialog-row");

                const left = mk("div", "lv-dialog-col");
                const titleLine = mk("div", "lv-dialog-row__left");
                titleLine.style.flexWrap = "wrap";
                titleLine.append(
                    mk("b", "lv-dialog-name", `${it.vaccine}（第 ${it.dose} 剂）`),
                    mk("span", "lv-caption", it.monthAge === 0 ? "出生时" : `${it.monthAge}月龄`)
                );

                const metaParts = [`应种日: ${it.targetDate}`];
                if (it.note) metaParts.push(it.note);
                if (it.givenDate) metaParts.push(`实种日: ${it.givenDate}`);
                if (it.batch) metaParts.push(`批号: ${it.batch}`);
                const mergedSources = it.status === "given"
                    ? groupByShot.get(`${normalizeVaccineName(it.vaccine)}|${it.dose}`)?.sources ?? []
                    : [];
                if (mergedSources.length > 1) {
                    const labels = [...new Set(mergedSources.map((s) => vaccineSourceText(t, s.source)))];
                    metaParts.push(`${t("ledger.vaccineSourceSummary")}: ${labels.join(" + ")}`);
                }
                left.append(titleLine, mk("span", "lv-caption", metaParts.join(" · ")));

                const right = mk("div", "lv-dialog-row__right");
                right.style.display = "flex";
                right.style.alignItems = "center";
                right.style.gap = "6px";
                const badgeCls = it.status === "given" ? "green" : it.status === "overdue" ? "red" : it.status === "due_soon" ? "orange" : "gray";
                const badgeTxt = t(it.status === "given" ? "ledger.vaccineGiven" : it.status === "overdue" ? "ledger.vaccineOverdue" : it.status === "due_soon" ? "ledger.vaccineDueSoon" : "ledger.vaccineUpcoming");
                right.appendChild(mk("span", `lv-badge ${badgeCls}`, badgeTxt));

                if (it.status !== "given") {
                    const recordBtn = document.createElement("button");
                    recordBtn.type = "button";
                    recordBtn.className = "b3-button b3-button--outline lv-btn-text-sm";
                    recordBtn.innerHTML = `${uiIcon("add", "", 13)} ${t("ledger.recordVaccineDose")}`;
                    recordBtn.onclick = () => {
                        const rdlg = new DialogCls({
                            title: `${t("ledger.recordVaccineTitle")} · ${it.vaccine}`,
                            content: `<div class="b3-dialog__content lv-dialog-col">
                                <label class="lv-form-group">
                                    <span class="lv-caption">${t("field.date")}</span>
                                    <input class="b3-text-field" id="lv-vrec-date" type="date" value="${it.targetDate}" />
                                </label>
                                <label class="lv-form-group">
                                    <span class="lv-caption">${t("field.vaccine_batch")}</span>
                                    <input class="b3-text-field" id="lv-vrec-batch" placeholder="${t("field.vaccine_batch")}" />
                                </label>
                                <label class="lv-form-group">
                                    <span class="lv-caption">${t("field.vaccine_site")}</span>
                                    <input class="b3-text-field" id="lv-vrec-site" placeholder="${t("field.vaccine_site")}" />
                                </label>
                            </div>
                            <div class="b3-dialog__action">
                                <button class="b3-button b3-button--cancel" id="lv-vrec-cancel">${t("cancel")}</button>
                                <button class="b3-button" id="lv-vrec-save">${t("save")}</button>
                            </div>`,
                            width: "min(400px, 94vw)",
                        });
                        (rdlg.element.querySelector("#lv-vrec-cancel") as HTMLButtonElement).onclick = () => rdlg.destroy();
                        bindDialogA11y({ dlg: rdlg, defaultFocus: "#lv-vrec-date" });
                        (rdlg.element.querySelector("#lv-vrec-save") as HTMLButtonElement).onclick = async function (this: HTMLButtonElement) {
                            const dateVal = (rdlg.element.querySelector("#lv-vrec-date") as HTMLInputElement)?.value.trim() || it.targetDate;
                            const batchVal = (rdlg.element.querySelector("#lv-vrec-batch") as HTMLInputElement)?.value.trim();
                            const siteVal = (rdlg.element.querySelector("#lv-vrec-site") as HTMLInputElement)?.value.trim();
                            this.disabled = true;
                            try {
                                // 经写入网关：分类走 select 双形态、日期转时间戳（此前日期以字符串写入、分类单形态，内核落盘为空）
                                const { itemID: rowId, failed } = await writeLedgerRow({
                                    moduleId: "parenting",
                                    target: { avId, columns },
                                    name: it.vaccine,
                                    fields: {
                                        category: "vaccine_p",
                                        date: dateVal,
                                        vaccine_name: it.vaccine,
                                        dose_no: it.dose,
                                        vaccine_batch: batchVal,
                                        vaccine_site: siteVal,
                                        member: child.avItemId,
                                    },
                                    addRowFn: addDetachedRow,
                                    setCellFn: setCell,
                                });
                                rdlg.destroy();
                                if (failed.length > 0) {
                                    showMessageFn(t("ledger.writePartialFailed").replace("${fields}", failed.map((k) => t(`field.${k}`)).join("、")), 6000, "error");
                                } else {
                                    showMessageFn(t("ledger.recordVaccineSaved"), 3000, "info");
                                }
                                all.rows.push({
                                    itemID: rowId,
                                    cells: {
                                        [columns.vaccine_name]: { type: "text", text: { content: it.vaccine } },
                                        [columns.dose_no]: { type: "number", number: { content: it.dose, isNotEmpty: true } },
                                        [columns.date]: { type: "date", date: { content: new Date(`${dateVal}T00:00:00`).getTime(), isNotEmpty: true } },
                                        [columns.category]: { type: "select", select: { content: "vaccine_p" }, mSelect: [{ content: "vaccine_p" }] },
                                        ...(columns.member && child.avItemId ? { [columns.member]: { type: "relation", relation: { blockIDs: [child.avItemId] } } } : {}),
                                    },
                                } as AvRow);
                                render();
                                if (onRecordSaved) await onRecordSaved();
                            } catch (err) {
                                this.disabled = false;
                                showMessageFn(t("ledger.saveFailed").replace("${msg}", err instanceof Error ? err.message : String(err)), 6000, "error");
                            }
                        };
                    };
                    right.appendChild(recordBtn);
                }
                itemEl.append(left, right);
                list.appendChild(itemEl);
            }
            body.appendChild(list);
            renderMigrationActions(report, unattributedHealth);
        };
        render();
    } catch (e) {
        showMessageFn(t("ledger.logReadFailed") + " (" + (formatUserKernelError(e)) + ")", 6000, "error");
    }
}
