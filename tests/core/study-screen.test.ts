import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { consumeStudyTarget, requestStudyScreen } from "@/core/study/study-target";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("study 二级页注册与导航", () => {
    it("panel-session 注册 study 与孩子/学期/tab 会话字段", () => {
        const src = read("src/panels/panel-session.ts");
        expect(src).toContain('"study"');
        expect(src).toContain("studyChildId?: string");
        expect(src).toContain("studyTerm?: string");
        expect(src).toContain("studyTab?: StudyTab");
        expect(src).toContain('export type StudyTab = "scores" | "homework" | "schooling"');
    });

    it("tab-panel isScreen/loader/title/移动底栏高亮，不新增底栏项/热键", () => {
        const src = read("src/panels/tab-panel.svelte");
        expect(src).toContain('value === "study"');
        expect(src).toContain('await import("./screens/study.svelte")');
        expect(src).toContain('if (screen === "study") return t("study.title")');
        expect(src).toContain('screen === "study" && item.id === "ledger"');
        expect(src).toContain('const SCREEN_HOTKEYS: readonly ScreenId[] = ["overview", "reminders", "ledger", "members", "library"]');
        const nav = src.match(/const mobileNavItems[\s\S]*?\];/)?.[0] ?? "";
        expect(nav).not.toContain('"study"');
        expect(nav).not.toContain('"members"');
        expect(nav.split("\n").filter((line) => line.trim().startsWith('{ id: "')).length).toBe(4);
    });

    it("study 不出现在左侧导轨", () => {
        const rail = read("src/panels/tab-rail-nav.svelte");
        expect(rail).not.toContain('"study"');
        expect(rail).not.toContain("study-scores");
        expect(rail).not.toContain("study-homework");
    });

    it("study.svelte 使用目标消费/返回/客态隐藏/三 tab 组件", () => {
        const src = read("src/panels/screens/study.svelte");
        expect(src).toContain("consumeStudyTarget");
        expect(src).toContain("history.back");
        expect(src).toContain('kind="guest"');
        expect(src).toContain('t("study.localOnly")');
        expect(src).toContain("StudyKpi");
        expect(src).toContain("StudyScoreTrend");
        expect(src).toContain("StudyHomeworkBoard");
        expect(src).toContain("StudyEmpty");
        expect(src).toContain("StudyReceipt");
    });
});

describe("study 入口 props 与目标", () => {
    it("成员卡仅 child 显示学业菜单，members 传孩子 id", () => {
        expect(read("src/panels/screens/member-card.svelte")).toContain('m.role === "child"');
        expect(read("src/panels/screens/member-card.svelte")).toContain('t("study.open")');
        expect(read("src/panels/screens/member-card.svelte")).toContain("onOpenStudy?.()");
        expect(read("src/panels/screens/members.svelte")).toContain("onOpenStudy?.(m.id)");
    });

    it("台账页头在成绩/作业台账显示学业总览，带当前成员过滤", () => {
        const toolbar = read("src/panels/screens/ledger-toolbar.svelte");
        expect(toolbar).toContain('active === "study-scores"');
        expect(toolbar).toContain('active === "study-homework"');
        expect(toolbar).toContain("onOpenStudy(filterMemberId");
        expect(read("src/panels/screens/ledger.svelte")).toContain("onOpenStudy={onOpenStudy}");
    });

    it("tab-panel 统一提供 openStudy/onOpenLedger", () => {
        const src = read("src/panels/tab-panel.svelte");
        expect(src).toContain("requestStudyScreen(plugin, { childId: normalizedChildId })");
        expect(src).toContain("session.studyChildId = normalizedChildId");
        expect(src).toContain("resolveStudyChild(plugin.settings, childId)");
        expect(src).toContain("onOpenStudy={openStudy}");
        expect(src).toContain("onOpenLedger={openLedger}");
        expect(src).toContain("if (normalizedChildId) session.studyChildId = normalizedChildId");
    });

    it("ledger-modals 为 study 传 CSV 选项、隐藏 name/x_* 并要求选孩子", () => {
        const src = read("src/core/ledger-modals.ts");
        expect(src).toContain('const isStudy = active === "study-scores" || active === "study-homework"');
        expect(src).toContain('c.key !== "name"');
        expect(src).toContain('String(c.key).startsWith("x_")');
        expect(src).toContain("requireMember: true");
        expect(src).toContain("studyCsvName");
        expect(src).toContain("studyCsvDecorateRows");
        expect(src).toContain("studyCsvIdempotency");
    });

    it("requestStudyScreen/consumeStudyTarget 按 plugin 隔离且一次性消费", () => {
        const pluginA = {};
        const pluginB = {};
        requestStudyScreen(pluginA, { childId: "m-a", term: "2026-2027-1", tab: "homework" });
        expect(consumeStudyTarget(pluginA)).toEqual({ childId: "m-a", term: "2026-2027-1", tab: "homework" });
        expect(consumeStudyTarget(pluginA)).toBeUndefined();
        expect(consumeStudyTarget(pluginB)).toBeUndefined();
        requestStudyScreen(pluginB, { childId: "m-b" });
        expect(consumeStudyTarget(pluginA)).toBeUndefined();
        expect(consumeStudyTarget(pluginB)).toEqual({ childId: "m-b" });
    });
});
