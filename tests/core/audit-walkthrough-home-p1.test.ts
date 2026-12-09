/**
 * 走查修复回归（2026-12-09）：
 * - 管家 P1-12 访客模式禁止成员证件/合同/押金时间轴与提醒泄漏；
 * - 管家 P1-13 台账部分字段失败后必须刷新列表，避免已建行不可见 + 重名校验失效；
 * - 管家 P1-14 常驻快速记录跨午夜前滚「今天/昨天」，手选历史日期保持不动。
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { rollCaptureDay, shiftLocalDateKey } from "@/core/hub/rule";

const readSrc = (rel: string) => fs.readFileSync(path.resolve(import.meta.dirname, "../../src", rel), "utf8");
const readI18n = (file: string) => JSON.parse(fs.readFileSync(path.resolve(import.meta.dirname, "../../public/i18n", file), "utf8"));

describe("跨日日期前滚（P1-14）", () => {
    it("默认指向旧今天时，跨日跟到今天", () => {
        expect(rollCaptureDay({ today: "2026-12-09", eventDate: "2026-12-09" }, "2026-12-10")).toEqual({
            today: "2026-12-10",
            yesterday: "2026-12-09",
            eventDate: "2026-12-10",
        });
    });

    it("用户手选的历史日期不因跨日被改写", () => {
        expect(rollCaptureDay({ today: "2026-12-09", eventDate: "2026-11-30" }, "2026-12-10")).toEqual({
            today: "2026-12-10",
            yesterday: "2026-12-09",
            eventDate: "2026-11-30",
        });
    });

    it("跨月/跨年/闰日按本地日历日计算", () => {
        expect(shiftLocalDateKey("2026-12-31", 1)).toBe("2027-01-01");
        expect(shiftLocalDateKey("2027-01-01", -1)).toBe("2026-12-31");
        expect(shiftLocalDateKey("2028-02-28", 1)).toBe("2028-02-29");
        expect(shiftLocalDateKey("2028-03-01", -1)).toBe("2028-02-29");
    });

    it("非法 today 回退原值，不产生空日期", () => {
        const state = { today: "2026-12-09", eventDate: "2026-12-09" };
        expect(rollCaptureDay(state, "not-a-date")).toEqual({
            today: "2026-12-09",
            yesterday: "2026-12-08",
            eventDate: "2026-12-09",
        });
    });

    it("常驻捕获层已接入跨日 ticker 与统一前滚函数", () => {
        const src = readSrc("panels/quick-event-flow.svelte");
        expect(src).toMatch(/rollCaptureDay/);
        expect(src).toMatch(/lvTicker\.onDateCross\("siyuan-home-capture"/);
        expect(src).toMatch(/let todayStr = \$state\(/);
        expect(src).toMatch(/onMount\(\(\) => \{[\s\S]{0,220}onDateCross/);
    });
});

describe("访客模式成员敏感资产隔离（P1-12）", () => {
    it("成员页提醒按访客白名单过滤，资产时间轴入口有访客拦截", () => {
        const src = readSrc("panels/screens/members.svelte");
        expect(src).toMatch(/filterGuestReminders\(list, createDefaultGuestConfig\(true\)\)/);
        expect(src).toMatch(/function openMemberAssetTimeline[\s\S]{0,160}runtime\?\.guestModeActive/);
        expect(src).toMatch(/guest\.assetTimelineBlocked/);
        expect(src).toMatch(/guestAllowed && !guestAllowed\.has\(mid\)/);
    });

    it("成员卡访客态隐藏时间轴、禁用菜单项，并脱敏备注与联系方式", () => {
        const src = readSrc("panels/screens/member-card.svelte");
        expect(src).toMatch(/\{#if !guestMode\}[\s\S]{0,120}lv-member-timeline-card/);
        expect(src).toMatch(/members\.assetTimeline"\), disabled: guestMode/);
        expect(src).toMatch(/redactTextForGuest\(m\.notes, true\)/);
        expect(src).toMatch(/redactTextForGuest\(contact\.split/);
    });

    it("资产时间轴流程自身也拒绝访客，防其他调用方绕过", () => {
        const src = readSrc("core/member-timeline.ts");
        expect(src).toMatch(/openMemberTimelineFlow[\s\S]{0,220}runtime\?\.guestModeActive/);
    });

    it("中英文键位同时存在", () => {
        expect(readI18n("zh-CN.json")["guest.assetTimelineBlocked"]).toBeTruthy();
        expect(readI18n("en.json")["guest.assetTimelineBlocked"]).toBeTruthy();
    });
});

describe("台账部分字段失败后的状态同步（P1-13）", () => {
    it("部分失败分支也通知父级刷新（partial），成功横幅不误报", () => {
        const modal = readSrc("panels/screens/ledger-record-modal.svelte");
        expect(modal).toMatch(/partial: true/);
        expect(modal).toMatch(/onRecordSaved[\s\S]{0,120}res\.savedName/);
        const ledger = readSrc("panels/screens/ledger.svelte");
        expect(ledger).toMatch(/!discarded && !partial/);
        expect(ledger).toMatch(/onRecordSaved=[\s\S]{0,700}await load\(\)/);
    });
});
