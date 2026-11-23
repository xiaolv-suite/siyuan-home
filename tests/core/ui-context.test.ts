import { describe, it, expect, vi } from "vitest";
import type { IHomeUIContext } from "@/types/ui-context";
import { defaultSettings } from "@/core/settings";
import { defaultRuntime } from "@/core/hub/runtime-store";
import { SCHEMA_CATALOG } from "@/core/schema-catalog";

describe("S7 IHomeUIContext 窄契约接口", () => {
    it("纯 JS 对象可满足 IHomeUIContext 窄契约（无需真实 Plugin 实例）", () => {
        const mockContext: IHomeUIContext = {
            i18n: { "butler": "小驴管家" },
            name: "siyuan-home",
            settings: defaultSettings(),
            runtime: defaultRuntime(),
            scan: {
                reminders: [],
                counts: { overdue: 0, soon: 0, lead: 0 },
                scannedAt: "2026-11-23T00:00:00.000Z",
                errors: [],
                stale: false,
                derived: [],
                byModule: {},
            },
            schemaCatalog: SCHEMA_CATALOG,
            hubListeners: new Set(),
            activeLedger: "certs",
            showTab: vi.fn(),
            showTabDocs: vi.fn(),
            openSetting: vi.fn(),
            setActiveLedger: vi.fn(),
            refreshHub: vi.fn().mockResolvedValue({} as any),
            ensureCoreLedgers: vi.fn().mockResolvedValue({ issues: [] }),
            listHandled: vi.fn().mockReturnValue([]),
            finishOnboarding: vi.fn().mockResolvedValue(undefined),
            complete: vi.fn().mockResolvedValue(undefined),
            snooze: vi.fn().mockResolvedValue(undefined),
            mute: vi.fn().mockResolvedValue(undefined),
            unmute: vi.fn().mockResolvedValue(undefined),
            restore: vi.fn().mockResolvedValue(undefined),
            renew: vi.fn().mockResolvedValue(undefined),
            addMemo: vi.fn().mockResolvedValue(undefined),
            removeMemo: vi.fn().mockResolvedValue(undefined),
            updateMemo: vi.fn().mockResolvedValue(undefined),
            toggleTodaySilent: vi.fn().mockResolvedValue(undefined),
        };

        expect(mockContext.name).toBe("siyuan-home");
        expect(mockContext.settings).toBeDefined();
        expect(mockContext.runtime).toBeDefined();
        expect(typeof mockContext.showTab).toBe("function");
        expect(typeof mockContext.refreshHub).toBe("function");
    });
});
