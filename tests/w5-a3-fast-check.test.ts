import { describe, expect, it } from "vitest";
import * as fc from "fast-check";
import { buildIcs, icsEscape, foldLine } from "@/core/ics";
import { buildVCard } from "@/core/vcard";
import { parseNaturalDate } from "@/core/dateparse";
import { safeDate } from "@/core/date-display";

/**
 * W5-A3b fast-check 属性回归（固定 seed，可复现）：
 * - 自然语言日期解析：ISO 透传往返稳定、N 天后平移正确、任意字符串不抛异常
 * - ICS 生成：折叠往返守恒/75 字节上限/VEVENT 计数与转义不变式
 * - VCard 生成：卡片计数/字段转义/生日（农历不导出）/REV 格式
 * - safeDate：任意输入不抛异常且只返回合法 Date 或 undefined
 */
const FC_SEED = 20261231;
const FC_RUNS = 150;
const FC_OPTS = { seed: FC_SEED, numRuns: FC_RUNS };
const MS_PER_DAY = 86400000;
const enc = new TextEncoder();

const pad2 = (n: number) => String(n).padStart(2, "0");
const keyFromDayNumber = (dayNumber: number) => new Date(dayNumber * MS_PER_DAY).toISOString().slice(0, 10);
const localKey = (date: Date) => `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
const addDaysUtcKey = (ymd: string, n: number) => {
    const [y, m, d] = ymd.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + n));
    return `${dt.getUTCFullYear()}-${pad2(dt.getUTCMonth() + 1)}-${pad2(dt.getUTCDate())}`;
};
const unescapeRfc = (value: string) => value.replace(/\\(.)/g, (_, ch: string) => (ch === "n" || ch === "N" ? "\n" : ch));
const unfold = (text: string) => text.replace(/\r\n[ \t]/g, "");

describe("W5-A3b fast-check home 属性回归（seed=20261231）", () => {
    it("parseNaturalDate：ISO 日期透传往返稳定，N 天后平移与剥离标题正确", () => {
        fc.assert(
            fc.property(fc.integer({ min: 365, max: 46000 }), (dayNumber) => {
                const key = keyFromDayNumber(dayNumber);
                const parsed = parseNaturalDate(`复习 ${key} 重点`, new Date(2026, 11, 31, 12));
                expect(parsed).not.toBeNull();
                expect(parsed!.date).toBe(key);
                expect(parsed!.rest).toBe("复习 重点");
            }),
            FC_OPTS,
        );

        const today = new Date(2026, 11, 31, 12, 30, 0);
        fc.assert(
            fc.property(fc.integer({ min: 1, max: 999 }), (n) => {
                const expected = localKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() + n));
                const parsed = parseNaturalDate(`${n}天后 复盘`, today);
                expect(parsed).not.toBeNull();
                expect(parsed!.date).toBe(expected);
                expect(parsed!.rest).toBe("复盘");
            }),
            FC_OPTS,
        );
    });

    it("parseNaturalDate：任意字符串不抛异常，命中日期恒为合法 YYYY-MM-DD", () => {
        fc.assert(
            fc.property(fc.string({ maxLength: 80 }), (text) => {
                const parsed = parseNaturalDate(text, new Date(2026, 11, 31, 8));
                if (parsed !== null) {
                    expect(parsed.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
                    expect(typeof parsed.rest).toBe("string");
                    const [y, m, d] = parsed.date.split("-").map(Number);
                    const probe = new Date(y, m - 1, d);
                    expect(probe.getFullYear()).toBe(y);
                    expect(probe.getMonth()).toBe(m - 1);
                    expect(probe.getDate()).toBe(d);
                }
            }),
            FC_OPTS,
        );
    });

    it("foldLine：展开往返守恒、每行 UTF-8 字节 <=75、行内无裸 CR/LF", () => {
        fc.assert(
            fc.property(fc.string({ maxLength: 220 }), (line) => {
                const folded = foldLine(line);
                expect(folded.replace(/\r\n /g, "")).toBe(line);
                const physical = folded.split("\r\n");
                for (const part of physical) {
                    expect(part).not.toContain("\r");
                    expect(part).not.toContain("\n");
                    expect(enc.encode(part).length).toBeLessThanOrEqual(75);
                }
                for (const cont of physical.slice(1)) expect(cont.startsWith(" ")).toBe(true);
            }),
            FC_OPTS,
        );
    });

    it("icsEscape：转义后无裸换行，反转义归一化往返一致", () => {
        fc.assert(
            fc.property(fc.string({ maxLength: 120 }), (value) => {
                const escaped = icsEscape(value);
                expect(escaped).not.toMatch(/[\r\n]/);
                expect(unescapeRfc(escaped)).toBe(value.replace(/\r\n|\r/g, "\n"));
            }),
            FC_OPTS,
        );
    });

    it("buildIcs：VEVENT 计数守恒、CRLF 行折叠与事件日期/转义不变式", () => {
        const dateArb = fc.oneof(
            fc.integer({ min: 365, max: 46000 }).map(keyFromDayNumber),
            fc.string({ maxLength: 16 }),
        );
        const eventArb = fc.record({
            uid: fc.string({ maxLength: 24 }),
            date: dateArb,
            summary: fc.string({ maxLength: 80 }),
            description: fc.option(fc.string({ maxLength: 80 }), { nil: undefined }),
        });
        fc.assert(
            fc.property(
                fc.string({ maxLength: 40 }),
                fc.array(eventArb, { maxLength: 4 }),
                (calName, events) => {
                    const now = new Date("2026-12-31T12:00:00Z");
                    const out = buildIcs(calName, events, now);
                    expect(out.endsWith("\r\n")).toBe(true);
                    const stripped = out.slice(0, -2);
                    const physical = stripped.split("\r\n");
                    for (const part of physical) {
                        expect(part).not.toContain("\r");
                        expect(part).not.toContain("\n");
                        expect(enc.encode(part).length).toBeLessThanOrEqual(75);
                    }
                    const logical = unfold(out).trimEnd().split("\r\n");
                    expect(logical[0]).toBe("BEGIN:VCALENDAR");
                    expect(logical[logical.length - 1]).toBe("END:VCALENDAR");
                    const validEvents = events.filter((ev) => ev.uid && /^\d{4}-\d{2}-\d{2}/.test(ev.date));
                    expect(logical.filter((l) => l === "BEGIN:VEVENT")).toHaveLength(validEvents.length);
                    expect(logical.filter((l) => l === "END:VEVENT")).toHaveLength(validEvents.length);
                    for (const ev of validEvents) {
                        expect(logical).toContain(`UID:${icsEscape(ev.uid)}`);
                        expect(logical).toContain(`SUMMARY:${icsEscape(ev.summary)}`);
                        const start = ev.date.slice(0, 10).replace(/-/g, "");
                        const end = addDaysUtcKey(ev.date.slice(0, 10), 1).replace(/-/g, "");
                        expect(logical).toContain(`DTSTART;VALUE=DATE:${start}`);
                        expect(logical).toContain(`DTEND;VALUE=DATE:${end}`);
                    }
                },
            ),
            FC_OPTS,
        );
    });

    it("buildVCard：卡片计数/行折叠/字段转义/农历生日不导出/REV 格式", () => {
        const memberArb = fc.record({
            uid: fc.string({ maxLength: 20 }),
            name: fc.string({ maxLength: 30 }),
            birthday: fc.option(fc.integer({ min: 365, max: 46000 }).map(keyFromDayNumber), { nil: undefined }),
            lunarBirthday: fc.boolean(),
            note: fc.option(fc.string({ maxLength: 60 }), { nil: undefined }),
            category: fc.option(fc.string({ maxLength: 20 }), { nil: undefined }),
        });
        fc.assert(
            fc.property(fc.array(memberArb, { maxLength: 4 }), (members) => {
                const now = new Date("2026-12-31T12:00:00Z");
                const out = buildVCard(members, now);
                const valid = members.filter((m) => m.uid && m.name);
                if (valid.length === 0) {
                    expect(out).toBe("");
                    return;
                }
                expect(out.endsWith("\r\n")).toBe(true);
                const physical = out.slice(0, -2).split("\r\n");
                for (const part of physical) {
                    expect(part).not.toContain("\r");
                    expect(part).not.toContain("\n");
                    expect(enc.encode(part).length).toBeLessThanOrEqual(75);
                }
                const logical = unfold(out).trimEnd().split("\r\n");
                expect(logical.filter((l) => l === "BEGIN:VCARD")).toHaveLength(valid.length);
                expect(logical.filter((l) => l === "END:VCARD")).toHaveLength(valid.length);
                expect(logical.filter((l) => l === "VERSION:4.0")).toHaveLength(valid.length);
                for (const cardLine of logical.filter((l) => l.startsWith("REV:"))) {
                    expect(cardLine).toMatch(/^REV:\d{8}T\d{6}Z$/);
                }
                for (const m of valid) {
                    expect(logical).toContain(`FN:${icsEscape(m.name)}`);
                    expect(logical).toContain(`UID:${icsEscape(m.uid)}@lvhome.local`);
                    const bday = logical.filter((l) => l.startsWith("BDAY:") && l === `BDAY:${m.birthday}`);
                    if (m.lunarBirthday || !m.birthday) expect(bday).toHaveLength(0);
                    else expect(bday).toHaveLength(1);
                    if (m.note) expect(logical).toContain(`NOTE:${icsEscape(m.note)}`);
                    if (m.category) expect(logical).toContain(`CATEGORIES:${icsEscape(m.category)}`);
                }
            }),
            FC_OPTS,
        );
    });

    it("safeDate：任意输入不抛异常，返回 undefined 或合法 Date", () => {
        fc.assert(
            fc.property(fc.anything(), (value) => {
                const result = safeDate(value);
                if (result !== undefined) {
                    expect(result instanceof Date).toBe(true);
                    expect(Number.isFinite(result.getTime())).toBe(true);
                }
            }),
            FC_OPTS,
        );
        expect(safeDate(new Date("invalid"))).toBeUndefined();
        expect(safeDate(null)).toBeUndefined();
        expect(safeDate("2026-12-31") instanceof Date).toBe(true);
    });
});
