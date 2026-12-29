import { describe, it, expect, afterEach } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { setTransport } from "@/core/siyuan";
import { previewNativeMemberChanges } from "@/core/member-native-preview";
import { createMemberMigrationHost } from "@/core/member-migration/production-host";

const ORIGINAL_TZ = process.env.TZ;

function restoreTz() {
    if (ORIGINAL_TZ === undefined) delete process.env.TZ;
    else process.env.TZ = ORIGINAL_TZ;
}

afterEach(() => {
    setTransport(undefined);
    restoreTz();
});

function installMemberDateAv(ms: number) {
    setTransport(async (endpoint, payload: any) => {
        if (endpoint === "/api/av/renderAttributeView") {
            if (payload.id === "av-members") {
                return {
                    code: 0,
                    msg: "",
                    data: {
                        view: {
                            columns: [
                                { id: "k-name", name: "姓名", type: "block" },
                                { id: "k-role", name: "角色", type: "select" },
                                { id: "k-bday", name: "生日", type: "date" },
                            ],
                            rows: [{
                                id: "row-1",
                                cells: [
                                    { keyID: "k-name", value: { keyID: "k-name", type: "block", block: { id: "doc-1", content: "张三" } } },
                                    { keyID: "k-role", value: { keyID: "k-role", type: "select", mSelect: [{ content: "自己" }] } },
                                    { keyID: "k-bday", value: { keyID: "k-bday", type: "date", date: { content: ms, isNotEmpty: true, isNotTime: true } } },
                                ],
                            }],
                            rowCount: 1,
                        },
                    },
                };
            }
            return { code: 0, msg: "", data: { view: { columns: [], rows: [], rowCount: 0 } } };
        }
        if (endpoint === "/api/file/readDir") return { code: 0, msg: "", data: [] };
        return { code: 0, msg: "", data: null };
    });
}

function makePlugin() {
    return {
        settings: {
            members: [{ id: "m1", name: "张三", role: "self", createdAt: "x" }],
            dbRefs: {
                members: {
                    avId: "av-members",
                    avBlockId: "blk-members",
                    docId: "doc-members",
                    columns: { name: "k-name", role: "k-role", birthday: "k-bday" },
                },
            },
        },
        loadData: async () => null,
        saveData: async () => undefined,
        data: {},
    } as any;
}

async function expectBothSitesUseLocalDate(expectedDate: string, ms: number) {
    const plugin = makePlugin();
    const preview = await previewNativeMemberChanges(plugin);
    expect(preview.error).toBeUndefined();
    expect(preview.liveRows[0]?.summary).toContain(expectedDate);

    const host = createMemberMigrationHost(plugin);
    const result = await host.readMemberAvs();
    expect(result.target.rows[0]?.summary).toContain(expectedDate);
}

describe("成员生日本地日期口径（doc#264@v11 两处 toISOString 修复）", () => {
    it("北京时间零点：本地零点写入的生日在两处读取都保持当天，不提前一天", async () => {
        process.env.TZ = "Asia/Shanghai";
        for (const [y, m, d] of [[2024, 1, 1], [2024, 2, 29], [2024, 6, 15], [2024, 12, 31]] as const) {
            const ms = new Date(y, m - 1, d).getTime();
            const expected = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
            expect(new Date(ms).getHours()).toBe(0);
            // 旧实现的错误值：UTC 前一日 16:00，正好提前一天
            expect(new Date(ms).toISOString().slice(0, 10)).not.toBe(expected);
            installMemberDateAv(ms);
            await expectBothSitesUseLocalDate(expected, ms);
        }
    });

    it("跨时区（负偏移 UTC-7）：本地零点仍按本地日历日读取，不因时区偏移漂移", async () => {
        process.env.TZ = "America/Los_Angeles";
        const ms = new Date(2024, 5, 15).getTime();
        expect(new Date(ms).getHours()).toBe(0);
        expect(new Date(ms).getTimezoneOffset()).toBe(420);
        installMemberDateAv(ms);
        await expectBothSitesUseLocalDate("2024-06-15", ms);
    });

    it("源码静态守卫：两处成员生日日期单元格读取不再使用 toISOString().slice(0,10)", () => {
        const root = path.resolve(process.cwd());
        for (const rel of ["src/core/member-native-preview.ts", "src/core/member-migration/production-host.ts"]) {
            const src = fs.readFileSync(path.join(root, rel), "utf8");
            expect(src).not.toMatch(/toISOString\(\)\.slice\(0,\s*10\)/);
            expect(src).toContain("localDateKey(new Date(ms");
        }
    });
});
