# 小驴管家 v2027.1.0 发版说明

> 状态：发版准备（PR 待合并 / STOP-BEFORE-MERGE，尚未打 tag 发布）。完整更新日志见 [`CHANGELOG.md`](../../CHANGELOG.md)，跨仓总览见 [`docs/v2027.1.0-change-log.md`](../v2027.1.0-change-log.md)。

## 本版亮点

### 1. SQL 无 LIMIT 清零（PR #157，跟 O6 默认 strict）
- `src/core/diary-envelope/events.ts` 的 `resolveTargetDailyNoteDoc` 3 处历史日记属性 SQL 查询统一追加 `LIMIT 64`，避免无 LIMIT SELECT 触发内核默认 64 行截断策略与 O6 静态门禁。
- `tests/core/p0-p1-hemostasis-regressions.test.ts` 增加历史日记查询带 `LIMIT 64` 的回归断言。

### 2. 宿主只读守卫 `isHostReadOnly`（PR #159）
- `src/core/siyuan-transport.ts`：新增写端点集合 `WRITE_ENDPOINTS`、`HostReadOnlyWriteBlockedError`（code `-403`，提示「当前宿主处于只读模式，写入操作已拦截」）、`isHostReadOnlyWriteBlocked` 与 `assertHostWritable`；`request()` 入口最前拦截（早于幂等缓存/去重），`isWriteResultUnknown` 对 -403 返回 false。
- `src/core/siyuan.ts` / `src/core/siyuan-asset-ocr.ts`：notebook / doc / attr / block / putFile / 属性视图写操作与 `uploadAsset` 入口统一 `assertHostWritable`；读端点与 `/api/asset/ocr` 放行；**不拦 `plugin.saveData`**。
- `doc-sync.ts`、`rowlog.ts`、`entity-doc-binding.ts`、`diary-envelope/transport.ts`、`diary-envelope/events.ts`、`hub/actions.ts`：只读时返回明确 blocked 错误（`{ ok:false, error }` 或抛出）而非静默失败。
- `src/core/study/study-write-guard.ts`：`defaultIsReadOnly` 改为 kit `isHostReadOnly()`（覆盖只读/发布/非管理员/配置只读），保留 `deps.isReadOnly` 注入与 `StudyWriteBlockedError("read-only")`。

### 3. 有界日志 `bounded-log`（PR #159）
- `src/core/diary-quarantine.ts`：`normalizeDiaryQuarantineStore` 与 `quarantineEntriesFromSyncFailures` 使用 `trimBoundedLogEntries`（20 条，`newest-first`，按 `recordedAt`），覆盖去重、追加与合并路径。
- `src/core/checkin-retry-queue.ts`：实际时间键为 `enqueuedAt` / `lastAttemptAt`；load / enqueue / save / flush 合并后统一裁剪（200 条，`oldest-first`），保留 `attempts` / `lastError` / `lastAttemptAt`。
- `src/core/sync-reconcile-diagnostics.ts`：内存失败队列 20 条改用 `trimBoundedLogEntries`（`oldest-first`，按 `at`）。
- 新增 `tests/core/w3-primitives-home.test.ts`（11 用例）：只读信号矩阵、写封装全 blocked 且 transport 零调用、读端点放行、study guard 默认与注入、各模块 blocked 传播、`plugin.saveData` 不受影响、三处有界裁剪顺序与恢复字段保留。

### 4. 2027.1.0 共享 kit 投影与红线基线（PR #156/#158）
- 同步 `.lv-kit.lock.json` 与 `lv-boundary-schema.ts`（`compatVersions` / `migrate` 兼容迁移，未知/未来版本 fail-closed 并隔离）、`lv-bounded-log.ts`、`lv-host-readonly.ts`、`lv-window-bus.ts`（storage 监听 dispose 摘除）、`ecosystem-bridge-kit.ts`（B8 边界）；kit #102 同步 `lv-ai-router.ts` / `lv-secret-host.ts` 与 host-readonly 收口。
- `scripts/important-baseline.json` 同步根仓 PR #98（全生态 !important 6,697 / position:fixed 138；管家仓维持 585/10）。
- 本次升版准备 PR 只改版本号与发版文档，不改 lv-kit 托管文件、pins、sidecar、tag 与预算阈值。

## 本地验证快照（2027-01-01，Windows，非最终发行资产）

- `dist/index.js` 1,948,444 B（gzip 613,424 B；ratchet 上限 656,642 B / hard 700,000 B）
- `dist/index.css` 424,436 B
- `dist/kernel.js` 48,920 B
- `dist/plugin.json` 2,891 B（`version: 2027.1.0`）
- `package.zip` 2,084,409 B / SHA-256 `fb24e058b2841fa546d8eb4270248396f4a062c95aea1038844b7e49b9be8df9`（本地 Windows 快照，tracked `package.zip.sha256` 保持 v2026.12.75 官方 sidecar 等 Linux Release 回写；实际发行资产以 `v2027.1.0` tag CI Release 为准）
- `scripts/home-chunks.manifest.json` / `src/core/home-chunks/chunk-revs.generated.ts` 版本前缀更新为 `2027.1.0`，5 个 `public/home-*.js` 内容与字节不变

## 验证口径

- 本地执行：`pnpm check`（metadata 2027.1.0）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability`、`node scripts/check-redlines.mjs`、`pnpm repro:audit`。
- CI：PR 检查（Level 1 Fast Gates / Level 2 Full Gates）；结果以实际 PR 检查与 `v2027.1.0` tag Release 为准。

## 兼容与边界

- 不改用户 Markdown、数据模型、桌面 1440×900 布局、预算阈值、用户配置与既有提醒数据。
- 本次发版不改 lv-kit 托管文件、根仓 pins、tag 或预算阈值；tracked `package.zip.sha256` 保持 v2026.12.75 官方 sidecar，待 Release 后回写。
- 升级覆盖安装即可；如遇同步冲突沿用既有安全副本与回滚机制。
