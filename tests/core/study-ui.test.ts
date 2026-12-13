import { describe, it, expect, vi } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { handleStudyDialogKeydown, studyFocusables } from "@/core/study/study-a11y";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const STUDY_FILES = [
    "src/panels/screens/study.svelte",
    "src/panels/screens/study-kpi.svelte",
    "src/panels/screens/study-score-trend.svelte",
    "src/panels/screens/study-homework-board.svelte",
    "src/panels/screens/study-empty.svelte",
    "src/panels/screens/study-receipt.svelte",
    "src/panels/screens/study-score-form.svelte",
    "src/panels/screens/study-homework-form.svelte",
    "src/panels/screens/study-exam-import.svelte",
    "src/panels/screens/study-scale-legend.svelte",
    "src/panels/screens/study-report.svelte",
];
const STUDY_SOURCE = STUDY_FILES.map(read).join("\n");
const STUDY_SCSS = read("src/styles/study.scss");

describe("study UI 390/触控/令牌门禁", () => {
    it("390×844：640 断点、单列、无横向溢出、底部 safe-area", () => {
        expect(STUDY_SCSS).toContain("@media (max-width: 640px)");
        expect(STUDY_SCSS).toContain("overflow-x: hidden");
        expect(STUDY_SCSS).toContain("safe-area-inset-bottom");
        expect(STUDY_SCSS).toContain("grid-template-columns: 1fr");
    });

    it("触控目标 ≥44px；移动端按钮 48px；输入 16px 防 iOS 缩放", () => {
        expect(STUDY_SCSS).toContain("min-height: 44px");
        expect(STUDY_SCSS).toContain("min-height: 48px");
        expect(STUDY_SCSS).toContain("font-size: 16px");
    });

    it("390 触控：study 页/弹层控件用更高特异性覆盖 32/36/38/40 规格", () => {
        const mobile = STUDY_SCSS.slice(STUDY_SCSS.indexOf("@media (max-width: 640px)"));
        expect(mobile).toContain("#lv-study-root :is(button, select, textarea, input:not([type=\"checkbox\"])");
        expect(mobile).toContain(":is(#lv-study-score-modal, #lv-study-homework-modal, #lv-study-exam-modal, #lv-study-report-modal)");
        expect(mobile).toContain("#lv-study-root :is(.lv-btn, .b3-button)");
        expect(mobile).toContain("#lv-study-root .lv-iconbtn");
        expect(mobile).toContain("min-height: 44px !important");
        expect(mobile).toContain("width: 44px");
        expect(mobile).toContain("min-width: 44px");
        expect(read("src/panels/screens/study.svelte")).toContain('id="lv-study-root"');
    });

    it("390 成绩/作业表单：两列用 minmax(0,1fr)，不再用 1fr 1fr 撑宽", () => {
        expect(STUDY_SCSS).not.toContain("grid-template-columns: 1fr 1fr");
        expect(STUDY_SCSS).toContain("grid-template-columns: repeat(2, minmax(0, 1fr));");
        const mobile = STUDY_SCSS.slice(STUDY_SCSS.indexOf("@media (max-width: 640px)"));
        const rowStart = mobile.indexOf(".lv-study-score-row {");
        const rowEnd = mobile.indexOf(".lv-study-score-row__subject", rowStart);
        expect(rowStart).toBeGreaterThan(-1);
        expect(rowEnd).toBeGreaterThan(rowStart);
        expect(mobile.slice(rowStart, rowEnd)).toContain("grid-template-columns: repeat(2, minmax(0, 1fr));");
        const headStart = mobile.indexOf(".lv-study-score-head {");
        const headEnd = mobile.indexOf(".lv-study-hw-head {", headStart);
        expect(headStart).toBeGreaterThan(-1);
        expect(headEnd).toBeGreaterThan(headStart);
        expect(mobile.slice(headStart, headEnd)).toContain("grid-template-columns: repeat(2, minmax(0, 1fr));");
        expect(mobile).toContain(".lv-study-score-row__more-grid");
        expect(STUDY_SCSS).toContain("min-width: 0;");
        expect(STUDY_SCSS).toContain("max-width: 100%;");
        expect(STUDY_SCSS).toContain("box-sizing: border-box;");
    });

    it("无 :has(；无硬编码颜色；全部用 --lv-* 令牌", () => {
        expect(STUDY_SOURCE).not.toContain(":has(");
        expect(STUDY_SCSS).not.toContain(":has(");
        const colorLiteral = /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/;
        expect(STUDY_SOURCE.match(colorLiteral)).toBeNull();
        expect(STUDY_SCSS.match(colorLiteral)).toBeNull();
        expect(STUDY_SCSS).toContain("var(--lv-");
        expect(STUDY_SCSS).toContain("var(--lv-tx)");
        expect(STUDY_SCSS).toContain("var(--lv-surface)");
    });

    it("点线复用 chart.ts，不引新图表库；样本不足不画线", () => {
        expect(read("src/panels/screens/study-score-trend.svelte")).toContain("pointsToSmoothBezierPath");
        expect(read("src/panels/screens/study-score-trend.svelte")).toContain("points.length < 2");
        expect(STUDY_SOURCE).not.toContain("chart.js");
        expect(STUDY_SOURCE).not.toContain("echarts");
        expect(STUDY_SOURCE).not.toContain("d3");
    });

    it("等级可见：学科集合含等级行，等级卡用档位条，不显示假百分比", () => {
        const trend = read("src/panels/screens/study-score-trend.svelte");
        expect(trend).toContain("isGradeRow");
        expect(trend).toContain("gradeTrend");
        expect(trend).toContain("gradeDistribution");
        expect(trend).toContain("lv-study-grade-band");
        expect(trend).toContain("data-kind={group.kind}");
        expect(trend).toContain("lv-study-grade-card");
        expect(trend).toContain("lv-study-trend__other-only");
        expect(trend).toContain('t("study.empty.grades")');
        expect(trend).toContain("otherCount");
        expect(trend).toContain('t("study.trend.other")');
        expect(read("src/panels/screens/study-empty.svelte")).toContain('case "grades"');
    });

    it("1.0a 量表展示：同学科多量表分卡、legend 组件、跨量表标不可比", () => {
        const trend = read("src/panels/screens/study-score-trend.svelte");
        expect(trend).toContain('from "./study-scale-legend.svelte"');
        expect(trend).toContain("gradeScalesOf");
        expect(trend).toContain("data-scale={gradeScale.scale}");
        expect(trend).toContain("lv-study-grade-chips");
        expect(trend).toContain("lv-study-grade-chip");
        expect(trend).toContain("<StudyScaleLegend scale={gradeScale.scale} {t} dense />");
        expect(trend).toContain("incomparable");
        expect(trend).toContain('t("study.trend.incomparable")');
        // 不再用一串不可换行的文本拼分布
        expect(trend).not.toContain("distributionText");
        expect(trend).not.toContain("joined");
    });

    it("legend 组件：代码→描述词、legacy 走旧 i18n、过长折叠且触控 44px", () => {
        const legend = read("src/panels/screens/study-scale-legend.svelte");
        expect(legend).toContain("export function studyGradeText");
        expect(legend).toContain("export function studyScaleText");
        expect(legend).toContain("export const LEGEND_COLLAPSE_AT");
        expect(legend).toContain("studyScaleDescriptor");
        expect(legend).toContain("field.grade_level.opt.");
        expect(legend).toContain("canCollapse");
        expect(legend).toContain("<details");
        expect(legend).toContain("<summary");
        expect(STUDY_SCSS).toContain(".lv-study-scale-legend__toggle");
        const toggle = STUDY_SCSS.slice(STUDY_SCSS.indexOf(".lv-study-scale-legend__toggle"));
        expect(toggle.slice(0, 200)).toContain("min-height: 44px;");
    });

    it("移动端不横向滚动：等级卡/chip/legend 换行，390 下自动单列", () => {
        expect(STUDY_SCSS).toContain(".lv-study-grade-groups");
        expect(STUDY_SCSS).toContain("repeat(auto-fit, minmax(220px, 1fr))");
        expect(STUDY_SCSS).toContain(".lv-study-grade-chip");
        expect(STUDY_SCSS).toContain("overflow-wrap: anywhere;");
        expect(STUDY_SCSS).toContain(".lv-study-scale-legend__list");
        const head = STUDY_SCSS.slice(STUDY_SCSS.indexOf(".lv-study-subject__head"), STUDY_SCSS.indexOf(".lv-study-subject__score"));
        expect(head).toContain("flex-wrap: wrap;");
        expect(head).toContain("min-width: 0;");
    });

    it("KPI：无百分制时显示「—（等级制）」并只提示等级条数", () => {
        const kpi = read("src/panels/screens/study-kpi.svelte");
        expect(kpi).toContain('t("study.kpi.gradeOnly")');
        expect(kpi).toContain('t("study.kpi.scoreHintGradeOnly")');
        expect(kpi).toContain('t("study.kpi.scoreHintSplit")');
        expect(kpi).toContain('t("study.kpi.scoreHint")');
        expect(kpi).toContain('t("study.kpi.noData")');
    });

    it("报告单：A4 打印走 ledger-export 模式，屏幕卡片复用 legend，无教师评语/出勤占位", () => {
        const report = read("src/panels/screens/study-report.svelte");
        expect(report).toContain("studyReportHtml");
        expect(report).toContain("window.open");
        expect(report).toContain("win.document.write(html)");
        expect(report).toContain("study.report.disclaimer");
        expect(report).toContain("studyReportDescriptorText");
        expect(report).toContain("ibSummaryNote");
        expect(report).toContain("StudyScaleLegend");
        expect(report).toContain("data-scale={group.scale}");
        expect(report).toContain("data-legacy={group.legacy}");
        expect(report).not.toContain("teacher_comment");
        expect(report).not.toContain("attendance");
        expect(report).not.toContain("effort");
        const study = read("src/panels/screens/study.svelte");
        expect(study).toContain("StudyReport");
        expect(study).toContain('t("study.action.report")');
        expect(study).toContain("reportOpen = true");
    });

    it("报告单 CSS：390 单列 + 字段名常显 + 桌面表头", () => {
        const head = STUDY_SCSS.slice(
            STUDY_SCSS.indexOf(".lv-study-report-grid__head"),
            STUDY_SCSS.indexOf(".lv-study-report-cell {"),
        );
        expect(head).toContain("grid-template-columns");
        const label = STUDY_SCSS.slice(STUDY_SCSS.indexOf(".lv-study-report-cell__label"));
        expect(label.slice(0, 120)).toContain("display: none;");
        const mobile = STUDY_SCSS.slice(STUDY_SCSS.indexOf("@media (max-width: 640px)"));
        expect(mobile).toContain(".lv-study-report-grid__row");
        expect(mobile).toContain(".lv-study-report-cell__label");
        expect(mobile).toContain("display: inline;");
    });

    it("弹层层级/恢复：三个 study 弹层登记 sheet-layer 与 surface stack", () => {
        for (const file of [
            "src/panels/screens/study-score-form.svelte",
            "src/panels/screens/study-homework-form.svelte",
            "src/panels/screens/study-exam-import.svelte",
        ]) {
            const source = read(file);
            expect(source).toContain("setHomeSheetLayer(");
            expect(source).toContain("lvSurfaceStack.push");
        }
        const score = read("src/panels/screens/study-score-form.svelte");
        const homework = read("src/panels/screens/study-homework-form.svelte");
        expect(score).toContain("const target = event.target as HTMLElement");
        expect(homework).toContain("const target = event.target as HTMLElement");
        expect(score).not.toContain("event.currentTarget as HTMLElement");
        expect(homework).not.toContain("event.currentTarget as HTMLElement");
    });

    it("KPI：百分制/等级样本分列，无百分制显示等级制", () => {
        const kpi = read("src/panels/screens/study-kpi.svelte");
        expect(kpi).toContain("gradeSample");
        expect(kpi).toContain("study.kpi.scoreHintSplit");
        expect(kpi).toContain("study.kpi.gradeOnly");
    });

    it("390 首屏 KPI 2×2 紧凑，成绩 tab 更早露出", () => {
        const mobile = STUDY_SCSS.slice(STUDY_SCSS.indexOf("@media (max-width: 640px)"));
        expect(mobile).toContain(".lv-study-kpis");
        expect(mobile).toContain("grid-template-columns: repeat(2, minmax(0, 1fr));");
        expect(mobile).toContain(".lv-study-kpi__value");
        expect(mobile).toContain("font-size: var(--lv-font-title);");
    });

    it("空态/客态/错误态存在；客态不渲染数据区", () => {
        const study = read("src/panels/screens/study.svelte");
        expect(study).toContain("isGuest");
        expect(study).toContain('kind="guest"');
        expect(study).toContain('kind="no-child"');
        expect(study).toContain('kind="not-provisioned"');
        expect(study).toContain('kind="error"');
        expect(study).toContain('kind="unsynced"');
        // guest 分支在 controls/KPI/tabs 之前，模板条件渲染，不泄漏数据。
        expect(study.indexOf("isGuest")).toBeLessThan(study.indexOf("lv-study-controls"));
        expect(read("src/panels/screens/study-homework-board.svelte")).toContain('day.percent === null ? "—"');
        expect(read("src/panels/screens/study-receipt.svelte")).toContain('role="status"');
        expect(read("src/panels/screens/study-receipt.svelte")).toContain('aria-live="polite"');
    });

    it("prefers-reduced-motion 下降级动画", () => {
        expect(STUDY_SCSS).toContain("@media (prefers-reduced-motion: reduce)");
        expect(STUDY_SCSS).toContain("transition: none");
        expect(STUDY_SCSS).toContain("animation: none");
    });

    it("prefers-contrast 下加深描边与弱文本对比", () => {
        expect(STUDY_SCSS).toContain("@media (prefers-contrast: more)");
        expect(STUDY_SCSS).toContain("var(--lv-line-strong)");
    });

    it("键盘/焦点：tablist 方向键、弹层 Esc/Tab 焦点环、关闭后焦点归还", () => {
        const study = read("src/panels/screens/study.svelte");
        expect(study).toContain("onTabKeydown");
        expect(study).toContain('role="tab"');
        expect(study).toContain("tabindex={activeTab === tab ? 0 : -1}");
        expect(study).toContain('aria-controls="study-panel"');
        expect(study).toContain('role="tabpanel" id="study-panel"');
        expect(study).toContain("restoreStudyFocus");
        for (const file of [
            "src/panels/screens/study-score-form.svelte",
            "src/panels/screens/study-homework-form.svelte",
            "src/panels/screens/study-exam-import.svelte",
        ]) {
            const source = read(file);
            expect(source).toContain("handleStudyDialogKeydown");
            expect(source).toContain("lv-study-modal");
            expect(source).toContain("lv-study-mask");
            expect(source).toContain('id="lv-study-');
        }
        expect(STUDY_SCSS).toContain(":focus-visible");
        expect(STUDY_SCSS).toContain(".lv-study-modal");
    });

    it("英文不截断：长文案可换行，无 ellipsis 截断关键文本", () => {
        expect(STUDY_SCSS).toContain("overflow-wrap: anywhere");
        expect(STUDY_SCSS).toContain("white-space: normal");
        expect(read("src/panels/screens/study-exam-import.svelte")).not.toContain("text-overflow: ellipsis");
    });

    it("i18n：study.* zh/en 同键集，Svelte 静态 t() 键全部存在", () => {
        const zh = JSON.parse(read("public/i18n/zh-CN.json")) as Record<string, string>;
        const en = JSON.parse(read("public/i18n/en.json")) as Record<string, string>;
        const zhStudy = Object.keys(zh).filter((key) => key.startsWith("study.")).sort();
        const enStudy = Object.keys(en).filter((key) => key.startsWith("study.")).sort();
        expect(zhStudy).toEqual(enStudy);
        expect(zhStudy.length).toBeGreaterThan(40);

        const used = [...STUDY_SOURCE.matchAll(/\bt\("([^"]+)"\)/g)].map((match) => match[1]);
        const missing = [...new Set(used)].filter((key) => !zh[key] || !en[key]);
        expect(missing).toEqual([]);
        for (const prefix of ["field.category.opt.", "field.status.opt.", "field.hw_status.opt."]) {
            expect(Object.keys(zh).some((key) => key.startsWith(prefix))).toBe(true);
        }
    });
});

describe("study-score-form 成绩快录", () => {
    const form = read("src/panels/screens/study-score-form.svelte");
    const study = read("src/panels/screens/study.svelte");

    it("默认今天/已考/单元测试/满分 100，初始 3 科", () => {
        expect(form).toContain("scoreDefaults()");
        expect(form).toContain("let date = $state(defaults.date)");
        expect(form).toContain('batchStatus = $state<StudyScoreStatus>(defaults.scoreStatus)');
        expect(form).toContain('examType = $state<StudyExamType>(defaults.examType)');
        expect(form).toContain("fullScore: String(defaults.fullScore)");
        expect(form).toContain("[blankRow(), blankRow(), blankRow()]");
        expect(form).toContain("addRow");
    });

    it("孩子隔离：每行保存用当前孩子 avItemId，切换孩子不串", () => {
        expect(form).toContain("listStudyChildren(plugin.settings)");
        expect(form).toContain("memberAvItemId: selectedChild!.avItemId!");
        expect(form).toContain("bind:value={selectedChildId}");
        expect(form).toContain("resolveStudyChild");
    });

    it("planned/absent 不存分：非 taken 时禁用分数且保存置 null", () => {
        expect(form).toContain('const canScore = $derived(batchStatus === "taken")');
        expect(form).toContain("score: canScore ? numberOrNull(row.score) : null");
        // 只填等级的行不写满分（OPT-03：不产生「等级行 + full_score:100」混合态）
        expect(form).toContain("fullScore: hasScore ? numberOrNull(row.fullScore) : null");
        expect(form).toContain('const hasScore = canScore && row.score.trim() !== ""');
        expect(form).toContain("scoreKind: canScore ? rowKind(row) : null");
        expect(form).toContain("grade: canScore ? (row.grade || null) : null");
        expect(form).toContain("gradeScale: canScore ? (scale?.id ?? null) : null");
        expect(form).toContain('validateScoreInput(draftFor(row))');
    });

    it("1.0a 录入：考试头选评分方式/量表，行内可覆盖，等级只列量表合法值", () => {
        expect(form).toContain("let batchKind = $state<StudyScoreKind>");
        expect(form).toContain("onBatchKindChange");
        expect(form).toContain("batchScaleOptions");
        expect(form).toContain("findStudyScaleWithLegacy");
        expect(form).toContain("{#each rowGradeOptions(row) as grade (grade)}");
        expect(form).toContain("rowScaleOptions(row)");
        expect(form).toContain("studyScaleDescriptor");
        expect(form).toContain("lv-study-score-legend");
        // 不再写 legacy grade_level 枚举
        expect(form).not.toContain("STUDY_GRADE_LEVELS");
    });

    it("逐科独立：保存结果写回行状态/错误，失败行保留并可重试", () => {
        expect(form).toContain("const result = await saveScoreBatch(plugin, inputs)");
        expect(form).toContain("row.status = item.status");
        expect(form).toContain("row.errorCodes = item.fields ? [...item.fields] : []");
        expect(form).toContain("receipt.failed > 0");
        expect(form).toContain("save(true)");
        expect(form).toContain("receiptVisible = true");
        expect(form).toContain("StudyReceipt");
    });

    it("study 底部记成绩打开专用表单，不再走通用 capture", () => {
        expect(study).toContain('import StudyScoreForm from "./study-score-form.svelte"');
        expect(study).toContain("scoreFormOpen = true");
        expect(study).toContain("<StudyScoreForm");
        expect(study).not.toContain('onCapture?.("study-scores")');
    });

    it("表单有日期/考试名/类型/状态/学期与更多字段", () => {
        for (const key of [
            "study.form.date", "study.form.examName", "study.form.examType", "study.form.status",
            "study.form.term", "study.form.classAvg", "study.form.classRank", "study.form.gradeRank",
        ]) {
            expect(form).toContain(`t("${key}")`);
        }
        expect(form).toContain("data-score-cell");
        expect(form).toContain("onCellKeydown");
    });
});

describe("study-homework-form 作业快录", () => {
    const form = read("src/panels/screens/study-homework-form.svelte");
    const study = read("src/panels/screens/study.svelte");

    it("默认今天/已完成/书面，初始 3 科", () => {
        expect(form).toContain("homeworkDefaults()");
        expect(form).toContain("let date = $state(defaults.date)");
        expect(form).toContain("hwType: defaults.hwType");
        expect(form).toContain("hwStatus: defaults.hwStatus");
        expect(form).toContain("[blankRow(), blankRow(), blankRow()]");
        expect(form).toContain("addRow");
    });

    it("昨天同科模板：读昨天行、按学科带出科目与类型", () => {
        expect(form).toContain("homeworkTemplateFromRows");
        expect(form).toContain("readStudyHomeworkAll");
        expect(form).toContain("templateApplied");
        expect(form).toContain("template.subject");
        expect(form).toContain("template.hwType");
        expect(form).toContain('term: "all"');
    });

    it("10 秒录入：3 行、数字键盘、Enter 下一格、状态默认完成", () => {
        expect(form).toContain("data-hw-cell");
        expect(form).toContain('inputmode="numeric"');
        expect(form).toContain("onCellKeydown");
        expect(form).toContain("STUDY_HW_STATUSES");
        expect(form).toContain("addRow");
    });

    it("同日同科 upsert：交给 saveHomeworkBatch，不在表单写死新增", () => {
        expect(form).toContain("saveHomeworkBatch(plugin, inputs)");
        expect(form).not.toContain("extId:");
        expect(form).toContain("source: \"manual\"");
    });

    it("A/B 与失败保留：用当前孩子 avItemId；失败行保留可重试", () => {
        expect(form).toContain("memberAvItemId: selectedChild!.avItemId!");
        expect(form).toContain("bind:value={selectedChildId}");
        expect(form).toContain("row.status = item.status");
        expect(form).toContain("row.errorCodes = item.fields ? [...item.fields] : []");
        expect(form).toContain("receipt.failed > 0");
        expect(form).toContain("save(true)");
        expect(form).toContain("StudyReceipt");
    });

    it("study 底部记作业打开专用表单，不再走通用 capture", () => {
        expect(study).toContain('import StudyHomeworkForm from "./study-homework-form.svelte"');
        expect(study).toContain("homeworkFormOpen = true");
        expect(study).toContain("<StudyHomeworkForm");
        expect(study).not.toContain('onCapture?.("study-homework")');
    });

    it("学业页 CSV 入口：成绩/作业 tab 打开同一导入对话框并传当前孩子", () => {
        expect(study).toContain("openCsvImportModal");
        expect(study).toContain('study.action.importScores');
        expect(study).toContain('study.action.importHomework');
        expect(study).toContain("filterMemberId: selectedChild?.avItemId");
    });
});

describe("study-exam-import 模考导入 UI", () => {
    const study = read("src/panels/screens/study.svelte");
    const form = read("src/panels/screens/study-exam-import.svelte");

    it("入口在成绩 tab，使用只读桥与幂等 store", () => {
        expect(study).toContain('import StudyExamImport from "./study-exam-import.svelte"');
        expect(study).toContain('t("study.exam.open")');
        expect(study).toContain("<StudyExamImport");
        expect(form).toContain("readStudyExamMockScores");
        expect(form).toContain("importExamMockScores");
        expect(form).toContain("examMockScoreExtKey");
        expect(form).toContain("StudyReceipt");
    });

    it("旧版/未装/未就绪/超时显示可读状态，不弹裸错", () => {
        expect(form).toContain("bridgeState");
        expect(form).toContain("bridgeMessage");
        expect(form).toContain('role="status"');
        expect(form).not.toContain("alert(");
        expect(form).toContain('t("study.exam.noChild")');
    });

    it("孩子/学科选择与已导入标记", () => {
        expect(form).toContain("selectedChildId");
        expect(form).toContain("bind:value={subject}");
        expect(form).toContain("item.imported");
        expect(form).toContain("selected.size");
    });
});

describe("study-a11y 弹层键盘", () => {
    it("Esc 被消费并关闭；Tab 在无容器时不拦截", () => {
        const close = vi.fn();
        const event = {
            key: "Escape",
            preventDefault: vi.fn(),
            stopPropagation: vi.fn(),
        } as unknown as KeyboardEvent;
        expect(handleStudyDialogKeydown(event, null, close)).toBe(true);
        expect(close).toHaveBeenCalledTimes(1);
        expect(event.preventDefault).toHaveBeenCalled();
        expect(event.stopPropagation).toHaveBeenCalled();

        const tab = { key: "Tab", shiftKey: false } as unknown as KeyboardEvent;
        expect(handleStudyDialogKeydown(tab, null, close)).toBe(false);
        expect(close).toHaveBeenCalledTimes(1);
    });

    it("无可聚焦控件时 Tab 留在弹层容器内", () => {
        const container = {
            querySelectorAll: () => [],
            focus: vi.fn(),
        } as unknown as HTMLElement;
        const event = {
            key: "Tab",
            shiftKey: false,
            preventDefault: vi.fn(),
        } as unknown as KeyboardEvent;
        expect(handleStudyDialogKeydown(event, container, vi.fn())).toBe(true);
        expect(event.preventDefault).toHaveBeenCalled();
        expect(container.focus).toHaveBeenCalledTimes(1);
    });

    it("无 DOM 时焦点列表为空，不抛错", () => {
        expect(studyFocusables(null)).toEqual([]);
    });
});

describe("shoot-study 走查脚本", () => {
    const script = read("scripts/ui-walkthrough/shoot-study.mjs");
    const pkg = JSON.parse(read("package.json")) as { scripts: Record<string, string> };

    it("覆盖桌面/390、浅/深、成绩/作业/CSV/考试导入", () => {
        expect(script).toContain("width: 1440");
        expect(script).toContain("width: 390");
        expect(script).toContain("setTheme");
        expect(script).toContain("score-form");
        expect(script).toContain("homework-form");
        expect(script).toContain("csv-map");
        expect(script).toContain("csv-receipt");
        expect(script).toContain("exam-import");
        expect(script).toContain("topics/103/ui-walkthrough");
        expect(pkg.scripts["ui:study"]).toBe("node scripts/ui-walkthrough/shoot-study.mjs");
    });

    it("脚本内自带 390 overflow / 44px / reduced-motion 断言", () => {
        expect(script).toContain("scrollWidth");
        expect(script).toContain("43.5");
        expect(script).toContain("reducedMotion");
        expect(script).toContain("process.exitCode = 1");
    });

    it("不自动 build；6806/6807 默认不写 CSV 数据", () => {
        expect(script).not.toContain("pnpm run build");
        expect(script).toContain('["6806", "6807"]');
        expect(script).toContain("STUDY_CSV_WRITE");
    });
});
