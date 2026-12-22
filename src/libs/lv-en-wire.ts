// GENERATED — do not edit. Projected from packages/lv-kit/lv-en-wire.ts by sync-kit --emit-lock.
/**
 * EN-wire 导出壳（Wave 1b 8 仓统一入口）
 *
 * `core/lv-doctor.ts`（EN-01）与 `core/lv-migration-dr.ts`（EN-03）是纯 DI、零外部依赖的
 * 事实源；本文件只做命名重导出，随 `KIT_EXTRA_FILES` 投放到各仓 lv-kit 目录，供 8 仓以
 * `import { registerDoctorChecks, withPreMigrationSnapshot } from "./lv-en-wire"` 使用。
 *
 * 不要在 8 仓直接 import `./core/lv-doctor`：core 子目录属于事实源内部布局，跨仓只依赖本壳。
 */

export {
    registerDoctorChecks,
    registerDoctorBudgetFacts,
    listRegisteredDoctorChecks,
    listRegisteredDoctorBudgets,
    evaluateDoctor,
    buildDoctorExport,
    doctorExportJson,
    assertDoctorExportSafe,
    redactDoctorText,
    type LvDoctorCheckResult,
    type LvDoctorCheckSpec,
    type LvDoctorBudgetSnapshot,
    type LvDoctorSnapshot,
    type LvDoctorReport,
} from "./core/lv-doctor";

export {
    withPreMigrationSnapshot,
    quarantineCorruptFile,
    type PreMigrationSnapshotHost,
    type PreMigrationSnapshotOptions,
    type QuarantineCorruptFileHost,
    type QuarantineResult,
} from "./core/lv-migration-dr";
