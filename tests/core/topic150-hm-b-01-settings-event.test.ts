/**
 * topic#150 HM-B-01（P1）：settings-replaced 广播隐私回归。
 * - window 事件 detail 只带 plugin 引用与变更字段名，不含 settings 全量对象/敏感值；
 * - 监听方（头像设置）改从已更新的 plugin.settings 读取，变更仍生效；
 * - 静态确认 settings.svelte / budget-dialog.ts / avatar-settings.svelte 均走安全载荷。
 */
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import {
    SETTINGS_REPLACED_EVENT,
    buildSettingsReplacedDetail,
    changedSettingsKeys,
    dispatchSettingsReplaced,
    type SettingsReplacedDetail,
} from "@/core/settings-events";

const ROOT = path.resolve(__dirname, "../..");
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");

describe("topic#150 HM-B-01 settings-replaced 安全载荷", () => {
    it("changedSettingsKeys 只返回变更字段名；detail 不含 settings 与任何敏感值", () => {
        const previous = {
            avatar: "🐴",
            avatarImage: "",
            webhookUrl: "https://bark.example/OLD_SECRET",
            guestPinHash: "sha256:salt:oldhash",
            members: [{ id: "m1", name: "张三", birthday: "2010-01-02" }],
            budgetLimits: { food: 100 },
        };
        const next = {
            ...previous,
            avatar: "★",
            webhookUrl: "https://bark.example/NEW_SECRET_TOKEN",
            guestPinHash: "sha256:salt:newhash",
            members: [{ id: "m1", name: "李四", birthday: "2011-03-04" }],
            budgetLimits: { food: 200 },
        };
        const changed = changedSettingsKeys(previous, next);
        expect(changed).toEqual(["avatar", "budgetLimits", "guestPinHash", "members", "webhookUrl"]);

        // plugin 实例的 settings 常驻内存可由同引用读取，但事件 detail 自身不得携带 settings 对象/值
        const plugin: any = {};
        Object.defineProperty(plugin, "settings", { value: next, enumerable: false, writable: true, configurable: true });
        plugin.avatar = "★";
        const detail = buildSettingsReplacedDetail(plugin, changed);
        expect(Object.keys(detail).sort()).toEqual(["changedKeys", "plugin"]);
        expect(detail.plugin).toBe(plugin);
        expect(detail).not.toHaveProperty("settings");
        expect(detail.changedKeys).toEqual(changed);
        const serialized = JSON.stringify(detail);
        for (const secret of ["NEW_SECRET_TOKEN", "OLD_SECRET", "newhash", "oldhash", "李四", "2011-03-04", "bark.example"]) {
            expect(serialized).not.toContain(secret);
        }
        expect(serialized).not.toContain("{\"food\":200}");
    });

    it("dispatchSettingsReplaced 广播同一安全 detail；设置变更后监听方直接读 plugin.settings 仍生效", () => {
        const previous = { avatar: "🐴", avatarImage: "", webhookUrl: "https://bark.example/SECRET" };
        const next = { ...previous, avatar: "★", avatarImage: "assets/avatar-new.png", webhookUrl: "https://bark.example/NEW_SECRET" };
        const plugin: any = {};
        Object.defineProperty(plugin, "settings", { value: next, enumerable: false, writable: true, configurable: true });
        const changed = changedSettingsKeys(previous, next);
        const received: SettingsReplacedDetail[] = [];
        let observedAvatar = "";
        const listener = (event: Event) => {
            const detail = (event as CustomEvent<SettingsReplacedDetail>).detail;
            received.push(detail);
            if (detail.plugin === plugin) {
                observedAvatar = String(plugin.settings.avatar ?? "");
            }
        };
        window.addEventListener(SETTINGS_REPLACED_EVENT, listener);
        try {
            const returned = dispatchSettingsReplaced(plugin, changed);
            expect(returned).toEqual({ plugin, changedKeys: ["avatar", "avatarImage", "webhookUrl"] });
        } finally {
            window.removeEventListener(SETTINGS_REPLACED_EVENT, listener);
        }
        expect(received).toHaveLength(1);
        expect(received[0]).toEqual({ plugin, changedKeys: ["avatar", "avatarImage", "webhookUrl"] });
        expect(received[0]).not.toHaveProperty("settings");
        expect(JSON.stringify(received[0])).not.toContain("NEW_SECRET");
        expect(JSON.stringify(received[0])).not.toContain("SECRET");
        // 头像设置监听方从 plugin.settings（已更新值）重读，不依赖事件携带 settings
        expect(observedAvatar).toBe("★");
    });

    it("源码守卫：事件派发只走安全 helper；头像监听读取 plugin.settings 而非 detail.settings", () => {
        const settings = read("src/panels/settings.svelte");
        const budget = read("src/core/budget-dialog.ts");
        const avatar = read("src/panels/avatar-settings.svelte");
        expect(settings).toContain("dispatchSettingsReplaced(plugin, changedSettingsKeys(previous, next))");
        expect(settings).not.toMatch(/detail\s*:\s*\{[^}]*\bsettings\b/);
        expect(budget).toContain('dispatchSettingsReplaced(plugin, ["budgetLimits"])');
        expect(budget).not.toMatch(/detail\s*:\s*\{[^}]*\bsettings\b/);
        expect(avatar).toContain("plugin.settings.avatar");
        expect(avatar).toContain("plugin.settings.avatarImage");
        expect(avatar).not.toContain("detail.settings");
        expect(avatar).not.toContain("detail?.settings");
        // 事件里不应再出现带 settings 值的 old dispatch
        expect(settings + budget).not.toContain('"siyuan-home:settings-replaced", { detail: { plugin, settings');
    });
});
