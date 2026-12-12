import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("12.15.2 学业 onboarding", () => {
    it("无 child 学业空态 CTA 直达成员新增并预选 child", () => {
        const study = read("src/panels/screens/study.svelte");
        const noChild = study.slice(
            study.indexOf("{:else if children.length === 0}"),
            study.indexOf("{:else if !selectedChild}"),
        );
        expect(noChild).toContain('t("study.child.addAction")');
        expect(noChild).toContain("onAction={addChildMember}");
        expect(study).toContain('session.memberEditorRequest = { role: "child", returnToStudy: true }');
        expect(study).toContain('onGoto?.("members")');
        // 旧文案仍留给「孩子未同步」场景，不再用于无孩子空态
        expect(noChild).not.toContain('t("study.child.emptyAction")');
        expect(study).toContain('actionLabel={t("study.child.emptyAction")}');
    });

    it("panel-session 提供一次性成员新增意图（角色 + 返回学业页）", () => {
        const session = read("src/panels/panel-session.ts");
        expect(session).toContain("export interface MemberEditorRequest");
        expect(session).toContain("role?: MemberRole");
        expect(session).toContain("returnToStudy?: boolean");
        expect(session).toContain("memberEditorRequest?: MemberEditorRequest");
    });

    it("成员页消费意图：预选 role=child，保存孩子后回到学业页", () => {
        const members = read("src/panels/screens/members.svelte");
        expect(members).toContain("const session = panelSession(plugin)");
        expect(members).toContain("const request = session.memberEditorRequest");
        expect(members).toContain("session.memberEditorRequest = undefined");
        expect(members).toContain('startNewMember(request.role ?? "self", Boolean(request.returnToStudy))');
        expect(members).toContain("function startNewMember(initialRole: MemberRole = \"self\"");
        expect(members).toContain("role = initialRole");
        expect(members).toContain("studyOnboarding = returnToStudy");
        expect(members).toContain("savedMember?.role === \"child\"");
        expect(members).toContain("onOpenStudy?.(savedMember.id)");
        expect(members).toContain("{studyOnboarding}");
    });

    it("成员新增/编辑表单对 role=child 有清晰引导", () => {
        const form = read("src/panels/screens/member-form-editor.svelte");
        expect(form).toContain("bind:value={role}");
        expect(form).toContain('{#if role === "child"}');
        expect(form).toContain('t("members.childStudyHint")');
        expect(form).toContain('t("members.childStudyReturnHint")');
        expect(form).toContain('class="lv-member-child-guide"');
        expect(form).toContain('role="note"');
    });

    it("成员页常驻「学业档案」入口，无 child 也能进空态", () => {
        const header = read("src/panels/screens/members-header.svelte");
        const entryStart = header.indexOf("lv-members-study-entry");
        expect(entryStart).toBeGreaterThan(-1);
        const entry = header.slice(Math.max(0, entryStart - 220), entryStart + 220);
        expect(entry).toContain("onOpenStudy");
        expect(entry).toContain('t("study.open")');
        expect(entry).not.toContain("membersCount > 0");
        expect(read("src/panels/screens/members.svelte")).toContain("onOpenStudy={() => onOpenStudy?.()}");
    });

    it("台账页头「学业总览」入口不依赖孩子", () => {
        const toolbar = read("src/panels/screens/ledger-toolbar.svelte");
        expect(toolbar).toContain('active === "study-scores"');
        expect(toolbar).toContain('active === "study-homework"');
        expect(toolbar).toContain('t("study.openOverview")');
        expect(toolbar).not.toMatch(/study-scores[\s\S]{0,160}(children|members\.length)/);
        expect(read("src/panels/screens/ledger.svelte")).toContain("onOpenStudy={onOpenStudy}");
        expect(read("src/panels/tab-panel.svelte")).toContain("onOpenStudy={openStudy}");
    });

    it("390×844、44px、深浅 token：新入口/引导不落硬编码颜色", () => {
        const css = read("src/styles/design-system.scss");
        const entry = css.slice(css.indexOf(".lv-members-study-entry"), css.indexOf(".lv-member-tools"));
        expect(entry).toContain("min-height: 44px");
        expect(entry).toContain("height: 44px");
        const guideStart = css.indexOf(".lv-member-child-guide");
        const guide = css.slice(guideStart, guideStart + 700);
        expect(guide).toContain("min-height: 44px");
        expect(guide).toContain("var(--lv-accent-soft)");
        expect(guide).toContain("var(--lv-accent-line)");
        expect(entry).not.toMatch(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/);
        expect(guide).not.toMatch(/#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(/);
        const studyCss = read("src/styles/study.scss");
        expect(studyCss).toContain("@media (max-width: 640px)");
        expect(studyCss).toContain("min-height: 44px");
    });

    it("390 触控补强：孩子表单「学业档案」与台账头「学业总览」≥44px", () => {
        const studyCss = read("src/styles/study.scss");
        const mobileStart = studyCss.indexOf("@media (max-width: 640px)");
        const mobileEnd = studyCss.indexOf("@media (prefers-contrast: more)", mobileStart);
        expect(mobileStart).toBeGreaterThan(-1);
        expect(mobileEnd).toBeGreaterThan(mobileStart);
        const mobile = studyCss.slice(mobileStart, mobileEnd);

        // 编辑孩子表单：onboarding 引导内的 b3-button--text 需压过全局 38px !important
        const form = read("src/panels/screens/member-form-editor.svelte");
        expect(form).toContain('class="lv-member-child-guide"');
        expect(form).toContain('class="b3-button b3-button--text lv-btn-text-sm"');
        expect(form).toContain("onclick={onOpenStudy}");
        expect(mobile).toMatch(
            /#lv-member-editor\s+\.lv-member-child-guide\s+\.b3-button--text\s*\{[^}]*min-height:\s*44px\s*!important/s,
        );

        // 成绩/作业台账页头：「学业总览」入口原为 b3 默认 34px
        const toolbar = read("src/panels/screens/ledger-toolbar.svelte");
        expect(toolbar).toContain("lv-ledger-study-link");
        expect(mobile).toMatch(
            /\.lv-home\s+\.lv-ledger-head\s+\.lv-ledger-study-link\s*\{[^}]*min-height:\s*44px[^}]*height:\s*44px/s,
        );
    });

    it("i18n 中英同键：onboarding 文案齐全", () => {
        const zh = JSON.parse(read("public/i18n/zh-CN.json")) as Record<string, string>;
        const en = JSON.parse(read("public/i18n/en.json")) as Record<string, string>;
        const keys = [
            "study.child.addAction",
            "study.child.emptyHint",
            "members.childStudyHint",
            "members.childStudyReturnHint",
        ];
        for (const key of keys) {
            expect(zh[key], `zh missing ${key}`).toBeTruthy();
            expect(en[key], `en missing ${key}`).toBeTruthy();
        }
        expect(zh["study.child.addAction"]).toBe("去添加孩子");
        expect(zh["study.child.emptyHint"]).toContain("孩子");
    });

    it("不新增顶层 Tab：学业仍只从二级入口进入", () => {
        const panel = read("src/panels/tab-panel.svelte");
        const nav = panel.match(/const mobileNavItems[\s\S]*?\];/)?.[0] ?? "";
        expect(nav).not.toContain('"study"');
        expect(panel).toContain('value === "study"');
        expect(read("src/panels/tab-rail-nav.svelte")).not.toContain('"study"');
    });
});
