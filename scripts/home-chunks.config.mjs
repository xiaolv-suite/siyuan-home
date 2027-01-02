/**
 * Wave H0 / OPT-13 懒分包清单。
 *
 * 每个分包是一个独立的 IIFE 文件（public/home-*.js）：
 * - own* 命中的源文件会被打进分包；
 * - 其余 src/ 模块作为“宿主模块”外置，由主包在 window 上注册同一份模块实例，
 *   因此不会出现两份 settings / rowlog / transport 之类的状态副本；
 * - svelte / siyuan 同样外置，分包组件与主包共用同一套运行时。
 *
 * own 集合刻意排除仍被主包静态引用的模块（如 study-target、study-context、fuel），
 * 避免“主包还引用 → 拆不干净”或“跨包状态不一致”。
 */
export const HOME_CHUNKS = [
    {
        name: "io-tools",
        file: "home-io-tools.js",
        entry: "src/core/home-chunks/entries/io-tools.ts",
        ownFiles: [
            "src/core/csv-import-dialog.ts",
            "src/core/bill-csv.ts",
            "src/core/importer.ts",
            "src/core/offline-manual-exporter.ts",
            "src/core/sharecard.ts",
            "src/core/sharecard-dialog.ts",
            "src/core/demo.ts",
            // CSV 导入的学习台账装饰逻辑只被 CSV 弹层使用，随 io-tools 一起懒加载。
            "src/core/study/study-csv.ts",
            "src/core/home-chunks/entries/io-tools.ts",
        ],
    },
    {
        name: "vehicle-anniv",
        file: "home-vehicle-anniv.js",
        entry: "src/core/home-chunks/entries/vehicle-anniv.ts",
        ownFiles: [
            "src/core/vehicle-drawer.ts",
            "src/core/vehicle-energy-section.ts",
            "src/panels/screens/anniversary-hub.svelte",
            "src/core/home-chunks/entries/vehicle-anniv.ts",
        ],
    },
    {
        name: "study",
        file: "home-study.js",
        entry: "src/core/home-chunks/entries/study.ts",
        ownPrefixes: ["src/core/study/"],
        ownExcludes: ["src/core/study/study-target.ts", "src/core/study/study-context.ts"],
        ownPrefixIncludes: ["src/panels/screens/study"],
        ownFiles: ["src/core/home-chunks/entries/study.ts"],
    },
    {
        name: "settings-dr",
        file: "home-settings-dr.js",
        entry: "src/core/home-chunks/entries/settings-dr.ts",
        ownFiles: [
            "src/core/settings-maintenance.ts",
            "src/core/migration-v2.ts",
            "src/core/entity-migration.ts",
            "src/core/subscription-cashflow.ts",
            "src/core/subscription-stats-dialog.ts",
            "src/panels/entity-migration-wizard.svelte",
            "src/core/home-chunks/entries/settings-dr.ts",
        ],
        ownPrefixIncludes: ["src/panels/settings"],
    },
    {
        name: "quick-flow",
        file: "home-quick-flow.js",
        entry: "src/core/home-chunks/entries/quick-flow.ts",
        ownFiles: [
            "src/panels/quick-capture.svelte",
            "src/core/home-chunks/entries/quick-flow.ts",
        ],
    },
    {
        name: "sandbox",
        file: "home-sandbox.js",
        entry: "src/core/home-chunks/entries/sandbox.ts",
        ownFiles: [
            "src/panels/SandboxExperience.svelte",
            "src/panels/SandboxLauncher.svelte",
            "src/core/sandbox-mode.ts",
            "src/core/home-chunks/entries/sandbox.ts",
        ],
    },
    {
        name: "diary-footprint",
        file: "home-diary-footprint.js",
        entry: "src/core/home-chunks/entries/diary-footprint.ts",
        ownFiles: [
            "src/core/diary-footprint-service.ts",
            "src/core/cardsReadonlyBridge.ts",
            "src/libs/core/lv-diary-callout.ts",
            "src/core/home-chunks/entries/diary-footprint.ts",
        ],
    },
];

export const HOME_CHUNK_NAMES = HOME_CHUNKS.map((c) => c.name);
