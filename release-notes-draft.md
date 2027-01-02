# v2027.1.1 · 小驴管家：收尾版纯版本升版与发版文档同步（发版说明草稿）

> **说明（2027-01-02）**：本节为 v2027.1.1 发布记录（已发布 GitHub Release，release id `507093469`，published `2027-01-02T01:04:07Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2027.1.0 及更早发布记录保留在下文。

## 本版摘要

- **纯版本升版**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts` → `2027.1.1`（5 个 `public/home-*.js` 内容与字节不变）；中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md`、`release-notes-draft.md` 与新增 `docs/releases/release-notes-2027.1.1.md` / `docs/v2027.1.1-change-log.md` 同步。本 PR 不引入功能改动。
- **自 v2027.1.0 后 main 已合入改动**：T-W4-07 PR4 共享内核端点契约与 4.0 差异门禁（PR #162）；四原语第二批兼容读门禁（migration-manifest v1→v2 真快照 + DR v2 边界，PR #163）；T-W3-13 PR2 kit 投影同步（PR #165）；bundle ratchet 基线按 v2027.1.0 实测收紧 `643,767 → 613,424 B`（PR #164）；v2027.1.0 sidecar 与发布说明回写（PR #161）；Dependabot 开发依赖升级（PR #99）。
- **边界**：不改 lv-kit 托管文件、pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局；tracked `package.zip.sha256` 已按 Release 实际资产回写；发布资产与验证以 PR CI 及 `v2027.1.1` tag CI Release 为准。
- **发布资产**：GitHub Release `v2027.1.1`（release id `507093469`，published `2027-01-02T01:04:07Z`）Linux CI `package.zip` **2,087,479 B** / SHA-256 `da9f01fc8c0a09aa5811fd741c0cf7944693e5ee607ffedd23b27e48c23db7f2`；`package.zip.sha256` 78 B / asset digest `a783ab2f18af39e01e2c9758fa48011704ca0500521a544077fcaa0cc97c4355`，已按 Release 实际资产回写；`release-provenance.json` 8,535 B / SHA-256 `dc218e219ed3432ed378216aa32c9b6d361557d89643dd6398e28173cc99c7dd`；Release 另附 `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`、`index.js` 1,948,382 B / digest `873e501d31b68f5b856f9164197142e3cb03760ad434d139ce9925b6b4c18e9c`、`plugin.json` 2,891 B / digest `1cefc65a73a0b9f3ee13c11189c74b31d93bf89dc536d2239ae8d845ad3ed3fc`。

# v2027.1.0 · 小驴管家：SQL 无 LIMIT 清零、四原语只读守卫与有界日志接入（发版说明草稿）

> **说明（2027-01-01）**：本节为 v2027.1.0 发布记录（已发布 GitHub Release，release id `506657208`，published `2027-01-01T16:21:36Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.75 及更早发布记录保留在下文。

## 本版摘要

- **SQL 无 LIMIT 清零（PR #157）**：`src/core/diary-envelope/events.ts` 的 `resolveTargetDailyNoteDoc` 3 处历史日记属性查询追加 `LIMIT 64`；`tests/core/p0-p1-hemostasis-regressions.test.ts` 增加 LIMIT 断言。
- **宿主只读守卫（PR #159）**：`siyuan-transport.ts` 新增 `WRITE_ENDPOINTS` / `HostReadOnlyWriteBlockedError`（code -403）/ `assertHostWritable`，`request()` 入口最前拦截；`siyuan.ts` / `siyuan-asset-ocr.ts` 写封装统一拦截，读端点与 `plugin.saveData` 不受影响；doc-sync / rowlog / entity-doc-binding / diary-envelope / hub 传播明确 blocked；`study-write-guard.ts` 默认走 `isHostReadOnly()`。
- **有界日志（PR #159）**：日记隔离索引 20 条（newest-first，`recordedAt`）、打卡重试队列 200 条（oldest-first，`enqueuedAt`/`lastAttemptAt`，保留 `attempts`/`lastError`/`lastAttemptAt`）、同步对账诊断 20 条（oldest-first，`at`）统一接入 `trimBoundedLogEntries`；新增 `tests/core/w3-primitives-home.test.ts`。
- **2027.1.0 kit 投影与红线基线（PR #156/#158）**：同步 `lv-boundary-schema.ts`（B8 unknown/未来版本 fail-closed）、`lv-bounded-log.ts`、`lv-host-readonly.ts`、`lv-window-bus.ts`、`ecosystem-bridge-kit.ts` 与 kit #102 收口；`scripts/important-baseline.json` 同步全生态 !important 6,697 / position:fixed 138。
- **实测体积（本地 Windows 快照，2027-01-01）**：`dist/index.js` 1,948,444 B raw / 613,424 B gzip（ratchet 656,642 B / hard 700,000 B）；`dist/index.css` 424,436 B；`dist/kernel.js` 48,920 B；`dist/plugin.json` 2,891 B（version 2027.1.0）；`package.zip` 2,084,409 B / SHA-256 `fb24e058b2841fa546d8eb4270248396f4a062c95aea1038844b7e49b9be8df9`（本地快照留档，`package.zip.sha256` 已按 Release 实际资产回写）。
- **发布资产**：GitHub Release `v2027.1.0`（release id `506657208`，published `2027-01-01T16:21:36Z`）Linux CI `package.zip` **2,085,068 B** / SHA-256 `9b48920680ff00aec319f98c5bc839c45525a01cb3e1807979194ca8e36eabf8`（本地 Windows 快照 2,084,409 B / SHA-256 `fb24e058b2841fa546d8eb4270248396f4a062c95aea1038844b7e49b9be8df9`，字节数差 659 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `19896a6fdcd65b730779f29e9f95c2f151b871621be48f9032fd57674abdf70e`，已按 Release 实际资产回写；`release-provenance.json` 8,535 B / SHA-256 `a3a53902884fb817b08a60a9f4777b5cec42f3d00b9fff4b8c1d4157875d23e5`；Release 另附 `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`、`index.js` 1,948,444 B / digest `96ff16a0c9d4c0fc2555e2fab6292e0e46c91b683f5a3235017db8b194ff1729`、`plugin.json` 2,891 B / digest `1e358b211422ad0de4739ba535dbc605cb4682e3a6cc414a1cadc96cd37b45df`。
- **边界**：不改 lv-kit 托管文件、pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局；发布资产与验证以 PR CI 及 `v2027.1.0` tag CI Release 为准。

# v2026.12.75 · 小驴管家：B1 sync-safe 卸载前冲刷落盘与共享 kit 投影同步（发版说明草稿）

> **说明（2027-01-01）**：本节为 v2026.12.75 发布记录（已发布 GitHub Release，release id `506317875`，published `2027-01-01T09:32:52Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.74 及更早发布记录保留在下文。

## 本版摘要

- **B1 sync-safe 卸载冲刷（PR #153）**：`disposeSyncSafeSaves(plugin)` 先解绑 `sync-start`/`sync-end` 监听并拒绝后续写盘，再清 `syncing` 并调用各 store `disposeAsync()` 冲刷未落盘暂存（含 sync-start 暂存与待合并定时器），返回 `Promise<void>`；`onunload` 改为 async 并在同步拆卸末尾 `await` 冲刷，`uninstall` 等待 `onunload`；失败也释放资源。
- **共享 kit 投影同步**：同步 `.lv-kit.lock.json` 与 `lv-sync-safe-persist.ts`（60s sync 看门狗、`disposeAsync()` / `{flush:true}`）、`lv-batch-write.ts`（复用 `stableHash`、i18n `labels`、撤销文案 fail-closed 与失败告警）、`lv-http.ts`（错误体读取走同一超时/取消 signal）。
- **实测体积（本地 Windows 快照，2027-01-01）**：`dist/index.js` 1,941,675 B raw / 611,541 B gzip（ratchet 656,642 B / hard 700,000 B）；`dist/index.css` 424,436 B；`dist/kernel.js` 48,920 B；`dist/plugin.json` 2,893 B（version 2026.12.75）；`package.zip` 2,082,265 B / SHA-256 `9328dda42c1a42466f88851a95a3c1c278cff7e259ce7cf8de9c44ab13153f45`（本地快照留档，`package.zip.sha256` 已按 Release 实际资产回写）。
- **发布资产**：GitHub Release `v2026.12.75`（release id `506317875`，published `2027-01-01T09:32:52Z`）Linux CI `package.zip` **2,082,629 B** / SHA-256 `b85fb9ca005a78dcb64ba9fb54b6088ed1c29312be52c1aebce954622d29ba13`（本地 Windows 快照 2,082,265 B / SHA-256 `9328dda42c1a42466f88851a95a3c1c278cff7e259ce7cf8de9c44ab13153f45`，字节数差 364 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `c41eff7ec9fd150541cd80b6f2add8a8478617daf5ecb8a8e4f2d1dca033450a`，已按 Release 实际资产回写；`release-provenance.json` 8,539 B / SHA-256 `3f8c462f4f610ca442aabc2efa33f4334c2024f84962bbc3d2928b8a19f9ebfa`；Release 另附 `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`、`index.js` 1,941,675 B / digest `5a08b7e4d873a65a2d3fb32db529ee2c0fd9f0b873d5b7cd6abf1a8d821fc72a`、`plugin.json` 2,893 B / digest `18e9f690c28d5d86e81283b709f9e13c47ebc9b79f3866884da1a9903f2dc0ec`。
- **边界**：不改 lv-kit 托管文件、pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局；发布资产与验证以 PR CI 及 `v2026.12.75` tag CI Release 为准。

# v2026.12.74 · 小驴管家：WP2 共享 kit lv-ui 浅色 muted 对比度加深与 notice-kit 小字号统一 12px（发版说明草稿）

> **说明（2027-01-01）**：本节为 v2026.12.74 发布记录（已发布 GitHub Release，release id `506137876`，published `2027-01-01T04:50:54Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.72 及更早发布记录保留在下文。

## 本版摘要

- **WP2 Stage B 共享 kit 同步（PR #150，根仓 kit PR #90）**：`sync-kit --emit-lock` 同步 `.lv-kit.lock.json`、`lv-notice-kit.ts`、`ui/lv-ui.css` / `ui/lv-ui.ts`；`lv-ui` 浅色 muted 文本加深到 `#26262eb0`（深色 `#ececf3a8`），`lv-notice-kit` 小字号统一 12px（含顶栏入口月亮 `lv-entry-moon` 与移动字号断言适配）。
- **WP2 白名单收口（根仓 PR #91）**：`wp2-whitelist` 清到剩 4 条已批准例外（`raikiri-font-2xs-badge`、`common-favorite-star-icon`、`cards-topic203-budget-pill`、`cards-topic203-budget-select`）；8 仓 `wp2-gates` 0 failures / 0 unused；静态投影、样式测试、预算门禁与 8 仓夹具/真 UI 基线对比 0 回归。
- **实测体积（本地 Windows 快照，2027-01-01）**：`dist/index.js` 1,940,736 B raw / 611,231 B gzip（ratchet 656,642 B / hard 700,000 B）；`dist/index.css` 424,436 B；`dist/kernel.js` 48,920 B；`dist/plugin.json` 2,893 B（version 2026.12.74）；`package.zip` 2,082,019 B / SHA-256 `c30424a658ec6c5b0dc2bbc5a63a9268523c0a9917ce6b7ac5c58d47c57978f3`（本地快照留档，`package.zip.sha256` 已按 Release 实际资产回写）。
- **发布资产**：GitHub Release `v2026.12.74`（release id `506137876`，published `2027-01-01T04:50:54Z`）Linux CI `package.zip` **2,082,024 B** / SHA-256 `e3e81e1e62af6acc656ea4662fd0fd4cc6f72a9f7c87e46c18502d8f1826d935`（本地 Windows 快照 2,082,019 B / SHA-256 `c30424a658ec6c5b0dc2bbc5a63a9268523c0a9917ce6b7ac5c58d47c57978f3`，字节数差 5 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `e094f05815d2a8de47524a9274d59b851aeab265a0f619f4514c22fa3f41f1b5`，已按 Release 实际资产回写；`release-provenance.json` 8,539 B / SHA-256 `a0e415dfe0e6d8cde632dc2cc03d670fcc34cc97300ff4520d766877ea2914af`；Release 另附 `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`、`index.js` 1,940,736 B / digest `d3a9e936a0e196dd018c2230ad7611a2853021af095cbc5f4dc8fceb468245af`、`plugin.json` 2,893 B / digest `50fbc0856df58f94d4b22516783e819583568267b8679cf703caac1cdf6ec637`。
- **边界**：不改 lv-kit 托管文件、pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局；发布资产与验证以 PR CI 及 `v2026.12.74` tag CI Release 为准。

# v2026.12.72 · 小驴管家：超时/外链与共享原语、sync-safe、确定性打包与 WP2 A 类收口（发版说明草稿）

> **说明（2027-01-01）**：本节为 v2026.12.72 发布记录（已发布 GitHub Release，release id `505958925`，published `2027-01-01T00:08:17Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.71 及更早发布记录保留在下文。

## 本版摘要

- **T-W2-16 超时与外链安全（PR #141/#145）**：AI SSE 请求补超时控制、`window.open` 加 `noopener`/`noreferrer`；Phase 2 接入共享 `lv-ial` / `lv-http` 投影（统一 IAL 写行与 HTTP 超时原语）。
- **T-W2-12 sync-safe（PR #143）**：`saveSettings` / `persistRuntimeSnapshot` 接入 `lvSyncSafePersist`（sync-start 暂存、sync-end 2500ms 合并一次、同内容 0 写盘，保留重试/回读/指纹/备份与 self-write 窗口）。
- **T-W2-17 共享原语（PR #144/#147）**：拼音迁移共享 `lv-pinyin` 与紧凑字典；第二波 `kernel-readonly` 与 GH6 适配器收敛为共享 lv-kit 薄壳，`isKernel38Host` 统一归位。
- **T-W3-03 确定性打包（PR #146）**：`release.yml` 设 `zip-from-dist: false`，preflight 去 Info-ZIP 覆盖，`repro:audit` 双构建审计验证同源两次构建字节+SHA 一致。
- **T-W3-11 WP2 A 类（PR #142）**：管家导出/打印 HTML 字号统一 12px，清 3 条 wp2 白名单（根仓白名单 18→8）。
- **其他底座**：T-W2-13 补齐 11 处 `{#each}` key（残留 0，PR #139）；T-W4-02 Stage B `ecosystem-reliability` 5 分片 + shim（PR #140）。
- **实测体积（本地 Windows 快照，2027-01-01）**：`dist/index.js` 1,940,740 B raw / 611,237 B gzip（ratchet 656,642 B / hard 700,000 B）；`dist/index.css` 424,436 B；`dist/kernel.js` 48,920 B；`dist/plugin.json` 2,893 B（version 2026.12.72）；`package.zip` 2,082,194 B / SHA-256 `6e13abb2aeb0c138db72706b4a1af7b00e9454db3168b279a180d255448e3dcb`（本地快照留档，`package.zip.sha256` 已按 Release 实际资产回写）。
- **发布资产**：GitHub Release `v2026.12.72`（release id `505958925`，published `2027-01-01T00:08:17Z`）Linux CI `package.zip` **2,082,326 B** / SHA-256 `fa1a1c74b3ff705db8dbbda65776174c70d63128021ac39cef53062e29f91de6`（本地 Windows 快照 2,082,194 B / SHA-256 `6e13abb2aeb0c138db72706b4a1af7b00e9454db3168b279a180d255448e3dcb`，字节数差 132 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `890bf1a3d3b62c9424783fec381cbbef6c683b8f45697a54ab76c1aba03cb786`，已按 Release 实际资产回写；`release-provenance.json` 8,539 B / SHA-256 `3c4bfd28f678efc0f851c568ef436cdf00be8a36bfa399a9bc20be566daa483f`；Release 另附 `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`、`index.js` 1,940,740 B / digest `97983ff1fbce0d58e4e47c46b3ea79cb8b5fcc4dc9270ea1f907fac1b8f37a99`、`plugin.json` 2,893 B / digest `57e2c2a41eeaa8a64c72cc6bc1ace0a86188fe14759952d3b00f1dd2cefd2d7d`。
- **边界**：不改 lv-kit 托管文件、pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局；发布资产与验证以 PR CI 及 `v2026.12.72` tag CI Release 为准。

# v2026.12.71 · 小驴管家：W5-B3 P3-2a–2g sharedSlots 迁移与 12.71 Stage B sync-kit（发版说明草稿）

> **说明（2026-12-31）**：本节为 v2026.12.71 发布记录（已发布 GitHub Release，release id `505421205`，published `2026-12-31T13:52:53Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.70 及更早发布记录保留在下文。

## 本版摘要

- **共享底座同步（PR #136，根仓 `4dd62d07`）**：`sync-kit --emit-lock` 同步 `.lv-kit.lock.json`（generated=45 / sourceCommit `2397956b`）、`lv-notice-kit.ts` / `core/lv-doctor.ts` / `core/lv-shared-slots.ts` 与 6 个重建 chunk（ai-hub/ba-store/compass/compass-settings/daily/dock）；无新增 public 文件名，`plugin.json` 未改；回填 2026.12.71 home-chunks rev。
- **12.71 公共底座（root #69/#70/#71/#72/#74/#75）**：W5-B3 P3-2a–2g 累计 55 键迁入 canonical sharedSlots（legacy mirror 保留；P3-0 死清理已含于 12.70）；未改预算阈值。
- **实测体积**：`dist/index.js` 1,928,929 B raw / 607,374 B gzip；`dist/index.css` 424,436 B；`dist/kernel.js` 44,890 B；`package.zip` 2,110,326 B（本地 Windows 快照；`package.zip.sha256` 已按 Release 实际资产回写）。
- 发布资产：GitHub Release `v2026.12.71` Linux CI `package.zip` 2,131,418 B / SHA-256 `8b3172d4d277143e5bd9cd930b5040b2eeba8c3ab73b27ed9b20e26e0c1ebb31`（本地 Windows 快照 2,110,326 B / SHA-256 `a38e730eb9929f2331a8023d9c5b2c0556ac96f3ccfa587d472814dec4cfb7ca`，字节数差 21,092 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B asset digest `694f8098e79e3061d726d50b2f72adf4570a76808492553d36769cef3d24dc41`，已按 Release 实际资产回写；`release-provenance.json` 8,541 B / SHA-256 `e4f468e87c92c0af646b4baa42a2c98ddf766cf85c5f20e06d9e5d7be297a84c`。
- 本地验证与构建由 PR CI 复核，发布资产以 `v2026.12.71` tag CI Release 为准。

# v2026.12.70 · 小驴管家：compass-daily 分包与 12.70 Stage B sync-kit（发版说明草稿）

> **说明（2026-12-31）**：本节为 v2026.12.70 发布记录（已发布 GitHub Release，release id `505189996`，published `2026-12-31T10:02:06Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.69 及更早发布记录保留在下文。

## 本版摘要

- **Stage B 共享底座（PR #133，根仓 `7bee932a`）**：`sync-kit --emit-lock` 同步 `.lv-kit.lock.json`（generated=45）、新增 `public/lv-kit-compass-daily.js` 共享分包（47,518 B raw / 17,056 B gzip），同步 kit 源（含 notice-kit #67 host bridge 修复）并回填 2026.12.70 home-chunks rev。
- **12.70 公共底座（root #65/#66/#67）**：P2 第四波 6 键迁入 sharedSlots、P3-0 死清理与 host bridge `extractAppendIds` 修复；不改预算阈值。
- **测试夹具适配**：`tests/setup.ts` 预注册 daily 并逐用例清实例缓存、`r9-audit-fixes` 补最小 window、`scripts/smoke-test.mjs` required 补 daily。
- **实测体积**：`dist/index.js` 1,925,872 B raw / 606,235 B gzip；`dist/index.css` 424,436 B；`dist/kernel.js` 44,890 B；`package.zip` 2,099,048 B（本地 Windows 快照；`package.zip.sha256` 已按 Release 实际资产回写）。
- 发布资产：GitHub Release `v2026.12.70` Linux CI `package.zip` 2,120,526 B / SHA-256 `eb08d294fcb6bf0e7b55f31949b4e76ffb49db1af3ebb4d15a7edb49a61786a9`（本地 Windows 快照 2,099,048 B / SHA-256 `1b8340d96979806624364eced725a3e57804ce156ba4ef8d50ad34ed0f570521`，字节数差 21,478 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B asset digest `2a1b26f163019916e443bab87536db07740d79adca32ebd1fe11b8a26ea44fc5`，已按 Release 实际资产回写；`release-provenance.json` 8,539 B / SHA-256 `bec36e7c7de3834bfda450862872c3a2031958969670defdef70e2475898f0b3`。
- 本地验证与构建由 PR CI 复核，发布资产以 `v2026.12.70` tag CI Release 为准。

# v2026.12.69 · 小驴管家：W5-B3 sharedSlots 迁移与 Stage B sync-kit（发版说明草稿）

> **说明（2026-12-31）**：本节为 v2026.12.69 发布记录（已发布 GitHub Release，release id `504795068`，published `2026-12-31T02:09:21Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.68 及更早发布记录保留在下文。

## 本版摘要

- **Stage B 共享底座（PR #130，根仓 `d993d1eb`）**：`sync-kit --emit-lock` 同步 `.lv-kit.lock.json`（generated=44）、新增 `core/lv-runtime-v2.ts` / `core/lv-shared-slots.ts` 投影、更新 `public/lv-kit-ai-hub.js`（98,118 B）与 7 个共享库，并回填 2026.12.69 home-chunks rev。
- **W5-B3 sharedSlots 迁移（root #57/#58/#59/#60）**：canonical `Symbol.for("xiaolv.runtime.v2")` 状态树新增 sharedSlots 命名注册表与 legacy mirror 双写兼容层，旧 `__LV_*__` 全局分三波迁移，旧插件读写保持兼容。
- **投影修复（root #61）**：补投 `core/lv-runtime-v2.ts`、跨目录相对 import 按落点重写（checkin bridge 落点）、无扩展名 TS import 与严格类型检查。
- **测试稳定性**：`tests/core/reminders-view-model.test.ts` 改用动态未来日期，消除 2026-12-31 当天日期边界假红。
- 发布资产：GitHub Release `v2026.12.69` Linux CI `package.zip` 2113880 B / SHA-256 `689b70f576de9158709dbaec81edbb1736caf77ff42f821e3c5501f6007fec73`（本地 Windows 快照 2092215 B / SHA-256 `fe5a806c471b76b2a28a12dc82846f635075c348d0a64a14a964d36acde12c05`，字节数差 21665 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B asset digest `32ec16a4172ed11b910908e3843a0d075841a70bfb81df34d4a5fd56a2c60cfc`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `06361317aa764b33db3d89bdd25917a1658b84756978e70f41fd8ff892176b82`。
- 本地验证与构建由 PR CI 复核，发布资产以 `v2026.12.69` tag CI Release 为准。

# v2026.12.68 · 小驴管家：分包导出全局泄漏修复、Doctor 结果卡片对比度与 Stage B sync-kit（发版说明草稿）

> **说明（2026-12-31）**：本节为 v2026.12.68 发布记录（已发布 GitHub Release，release id `504530790`，published `2026-12-30T21:18:21Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.67 及更早发布记录保留在下文。

## 本版摘要

- **Stage B 共享底座（PR #126，根仓 `526bf5dc`）**：`sync-kit --emit-lock` 同步 `.lv-kit.lock.json`（generated=42）与 8 个 `public/lv-kit-*.js`（外层 IIFE 去 `__LV_KIT_CHUNK_EXPORT__` 全局泄漏；含 #53 Doctor 结果卡片对比度 token）与 `src/libs/lv-notice-kit.ts` 投影，并回填 2026.12.68 home-chunks rev。
- **home 懒分包去全局泄漏（PR #125 / W5-B3）**：`scripts/build-home-chunks.mjs` 外层 IIFE 包裹 5 个 home 懒分包，删除导出变量全局泄漏；重生成 `public/home-*.js` 与 manifest/revs。
- **Doctor 结果卡片对比度（root #53）**：浅色 `--lv-lp-text-sub` #475569、`--lv-lp-warn` #92400e，状态胶囊与摘要/详情/结论行走语义 token。
- **非全局噪音清理（root #54）**：lv-notice-kit 顶栏哨兵 `__LV_NONE__` → `lv-topbar-display-none`、`__LV_ABSENT__` → `lv-topbar-pinned-absent`。
- 发布资产：GitHub Release `v2026.12.68` Linux CI `package.zip` 2109112 B / SHA-256 `1ccea3f73c547d8bcbaaf53282e823da23b9a3299175037bee561f01b5f06045`（本地 Windows 快照 2086287 B / SHA-256 `4f9d11230134c88f326703b3d7ee15ec55c1d42f56dbdd9192d2f65e829e7a63`，字节数差 22825 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B asset digest `a73250646a8222a4fe21c539f5bc5f9c3094071ed8cb74d630a580c0c7b0bc2f`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `f86a18f2beaf53e0cb2c3bb3d6b4b23274bde5a74aff1bd5cdf3446e45f5c41e`。
- 本地验证与构建由 PR CI 复核，发布资产以 `v2026.12.68` tag CI Release 为准。

# v2026.12.67 · 小驴管家：微核版本注入与 runtime 去重、设置台 a11y 与 home-chunks rev 回填（发版说明草稿）

> **说明（2026-12-31）**：本节为 v2026.12.67 发布记录（已发布 GitHub Release，release id `504360177`，published `2026-12-30T18:35:00Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.66 及更早发布记录保留在下文。

## 本版摘要

- **Stage B 共享底座（PR #122，根仓 `794fb398`）**：`sync-kit --emit-lock` 同步 `.lv-kit.lock.json`（generated=42）、`public/lv-kit-compass-settings.js`（130,844 B raw / 40,400 B gzip，SHA-256 `de9a25c7…`，含 12.67-A 版本解析与 12.67-B 设置台/Doctor a11y）、`public/lv-kit-compass.js`（301,547 B，SHA-256 `de6f3fdc…`）与 `tests/ecosystem-reliability.test.cjs`。
- **微核版本注入与 runtime 去重（12.67-A / root #50）**：更新 vendored `src/libs/lv-kit-shim.ts` / `src/libs/wave4-canary-shim.ts` 与 `public/lv-kit-runtime.js`（11,839 B raw / 3,823 B gzip，SHA-256 `2f1c60c6…`）；金丝雀测试常量同步实测；home-chunks rev 回填 2026.12.67。
- **生态门禁（root #48/#49/#51）**：设置台/Doctor a11y 随 compass-settings 同步；experience-gate 44px 伪元素热区静态误报修复（仅根仓门禁）。
- 保持 `readme.default=README.md`、单 `<details>` 折叠历史；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 lv-kit 托管文件。
- 发布资产：GitHub Release `v2026.12.67` Linux CI `package.zip` 2107863 B / SHA-256 `6aebb1387cf94c0f2a60ec53d2bcff3679ffda7169b08df9039b26e00ec51997`（本地 Windows 快照未单独记录，以 Release 为准）；`package.zip.sha256` 78 B asset digest `d2274f26d611e4eb47ce7f98673c0e2a1a49786c5c7fff9b9c56080307bc0982`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `afa6a6cdac8f199f9c5cedfab32e684f8c3b57877025cdbd3b0230336e3c6f4c`。
- 本地验证与构建由 PR CI 复核，发布资产以 `v2026.12.67` tag CI Release 为准。

# v2026.12.66 · 小驴管家：axe-core 无障碍门禁、Stage B 罗盘设置 Doctor 反馈闭环与 home-chunks rev 回填（发版说明草稿）

> **说明（2026-12-30）**：本节为 v2026.12.66 发布记录（已发布 GitHub Release，release id `504107757`，published `2026-12-30T15:13:14Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.65 及更早发布记录保留在下文。

## 本版摘要

- **axe-core 无障碍门禁（PR #118 / W5-A2）**：新增 `devDependencies.axe-core: ^4.14.1` 与 `tests/core/w5-axe-a11y.test.ts`，真实挂载 TabPanel（首页总览/提醒/成员）与 Settings，加载生产 `src/index.scss`，桌面 1440×900 与移动 390×844 × 浅/深共 16 场景，critical/serious 必须为 0 且禁止 skip；修复 `reminder-card.svelte` 隐藏 swipe 操作区 `inert` 与 `member-card.svelte` 详情按钮可访问名称。
- **Stage B 共享底座（PR #119，根仓 `88387c20`）**：`sync-kit --emit-lock` 同步 `public/lv-kit-compass-settings.js`（T-W4-08：8 仓 SLA 反馈闭环、4 类 Bug 模板直达、390×844 适配与对比度修复；raw 129,884 B / gzip 40,170 B / SHA-256 `1e2f4ff6…`）与 `.lv-kit.lock.json`（generated=42，其余 41 项不变）；home-chunks rev 回填 2026.12.66。
- 保持 `readme.default=README.md`、单 `<details>` 折叠历史；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 lv-kit 托管文件。
- 发布资产：GitHub Release `v2026.12.66` Linux CI `package.zip` 2106642 B / SHA-256 `7329d8aff53956d504c9c56d58b0d58b3989551f535da9adc755ce79689841cc`（本地 Windows 快照未单独记录，以 Release 为准）；`package.zip.sha256` 78 B asset digest `c1fd5ed521f854e0409b63848137dc8a3fae25106249b91501f83a6c97ef3c3c`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `154985859d83795a7f9e0692a0e1e2cf2117ea8ce5a3ab7c2e7b792e15c7452c`。
- 本地验证与构建由 PR CI 复核，发布资产以 `v2026.12.66` tag CI Release 为准。

# v2026.12.65 · 小驴管家：移动端成员胶囊 32px 紧凑化、README MCP 互链与 Stage B 动作坞顺序修复（发版说明草稿）

> **说明（2026-12-30）**：本节为 v2026.12.65 发布记录（已发布 GitHub Release，release id `503818786`，published `2026-12-30T11:18:14Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.64 及更早发布记录保留在下文。

## 本版摘要

- **移动端成员胶囊残存修复（PR #114 / topic#203 复测）**：面板弹窗容器内 `.lv-m-pill` 旧 0,4,0 规则压回 44px；提升选择器至 `.lv-home .lv-overview .lv-member-pills .lv-m-pill` 后视觉收至 32px，透明 `::after` 保留 44px 热区；行 `gap:8px`、`padding-left:2px` / `padding-right:14px`，不新增 `!important`（585/585）；新增 `tests/core/topic203-home-member-pills-panel.test.ts`。README 中英文顶部互链根仓 `docs/MCP-GUIDE.md`。
- **Stage B 共享底座（PR #115，根仓 `11d555b8`）**：`sync-kit --emit-lock` 同步 `public/lv-kit-compass.js`（raw 301239 B / SHA-256 `513df13b…`，动作坞恢复到磁贴上方）与 `.lv-kit.lock.json`（generated 条目更新，其余 41 项不变）；home-chunks rev 回填 2026.12.65。
- 保持 `readme.default=README.md`、单 `<details>` 折叠历史；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 lv-kit 托管文件。
- 发布资产：GitHub Release `v2026.12.65` Linux CI `package.zip` 2104300 B / SHA-256 `3740f30dd3471060768291f67764518eb7c988463a24aaefbc3e2838525f8002`（本地 Windows 快照 2082214 B / `9b2a789b…`，以 Release 为准）；`package.zip.sha256` 78 B asset digest `74c76dca2fe94f9df8e2c5d0af27dedf5bfc669d51727eb498b2f9fd8a9e50b9`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `f267961bcdeab5bbb619fc4dc0c690d8f9d016dc70f1ef18d53032933317b045`。
- 本地验证与构建实测见 `docs/CURRENT-STATUS.md` 与 `CHANGELOG.md` 顶部。

# v2026.12.64 · 小驴管家：移动端 44px 成员胶囊/置顶徽标收紧与 Stage B 共享底座 44px（发版说明草稿）

> **说明（2026-12-30）**：本节为 v2026.12.64 发布记录（已发布 GitHub Release，release id `503613862`，published `2026-12-30T08:09:51Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.62 及更早发布记录保留在下文。

## 本版摘要

- **移动端 44px 调优（PR #110 / topic#203）**：成员筛选胶囊与置顶/成员徽标视觉收紧，透明 `::after` 保留 44px 热区；主按钮/输入保持 ≥44px。
- **Stage B 共享底座（PR #111，根仓 30d1624d）**：`sync-kit --emit-lock` 同步 `.lv-kit.lock.json`（generated=42）、`public/lv-kit-compass{-dock,-settings}.js` 与 `src/libs/ui/lv-ui.{css,ts}` 的 lv-kit 44px 改动；home-chunks rev 回填 2026.12.64。
- 保持 `readme.default=README.md`、单 `<details>` 折叠历史；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 lv-kit 托管文件。
- 发布资产：GitHub Release `v2026.12.64` Linux CI `package.zip` 2103448 B / SHA-256 `0324401cac21eb64b500fc109f9d271672aeb1076316398adaba3c2981ab2577`（本地 Windows 快照 2082890 B / `5b5566cc…`，以 Release 为准）；`package.zip.sha256` 78 B asset digest `dea9ce51a5a7141a7b707233f37c8c0039c678821bea7184e6927030edbd4523`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `661d225d9274734ea8437ec6656486d4ec224a0898bc65008af2420be6c8ad4c`。
- 本地验证与构建实测见 `docs/CURRENT-STATUS.md` 与 `CHANGELOG.md` 顶部。

# v2026.12.62 · 小驴管家：Wave 4 微核 shim 金丝雀接入、思源 1.3.0 与 Stage B 共享底座（发版说明草稿）

> **说明（2026-12-30）**：本节为 v2026.12.62 发布记录（已发布 GitHub Release，release id `503383966`，published `2026-12-30T03:40:27Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.61 及更早发布记录保留在下文。

## 本版摘要

- **T-W4-01 微核 shim 金丝雀**：新增 `lv-kit-shim.ts`（共享/独立协商、leader lease/epoch 围栏、legacy host 桥接）、`wave4-canary-shim.ts` 与 `public/lv-kit-runtime.js` 外置运行时静态资产，并接入启动与 smoke 契约。
- **T-W4-02 工具链升级**：`siyuan` 1.2.9 → 1.3.0 单变量升级、锁文件同步、`HomePluginLike.i18n` 对齐 `Record<string, string>`。
- **Stage A0/B 共享底座**：`sync-kit --emit-lock` 42 项 lock 同步，罗盘主区默认都显示/可分标签、记事页紧凑胶囊与 × 修复、移动磁贴 CSS 回归修复、通知底座 `compassMainLayout`。
- 保持 `readme.default=README.md`、单 `<details>` 折叠历史；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 lv-kit 托管文件。
- 发布资产：GitHub Release `v2026.12.62` Linux CI `package.zip` 2103700 B / SHA-256 `e4f145aff4499ad5cbda3f60c2fb3d4307ccba0aa387a725bf4908285133f74e`（本地 Windows 快照 2081454 B / `955dbade…`，以 Release 为准）；`package.zip.sha256` 78 B asset digest `4e7132e5d06399fb54925bc4e8cb8d9e835abc90639bc85db8734476667c20f3`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `61b49270bbdb3b8886b15b05f8e7c6a15e5af514982ce921ee5fd9cb6fcb2fae`。
- 本地验证与构建实测见 `docs/CURRENT-STATUS.md` 与 `CHANGELOG.md` 顶部。

# v2026.12.61 · 小驴管家：Wave 3 diary-envelope 五域拆分、附件与 PDF 安全、Stage B 与确定性打包（发版说明草稿）

> **说明（2026-12-30）**：本节为 v2026.12.61 发布记录（已发布 GitHub Release，release id `503123220`，published `2026-12-29T22:37:46Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.60 及更早发布记录保留在下文。

## 本版摘要

- **T-W3-06 diary-envelope 五域拆解**：3,595 行巨石拆为 `types` / `transport` / `outbox` / `reconcile` / `events` 五域模块，原导出 100% 兼容并保留静态契约锚点。
- **停用 rowlog 旧日记追写旁路**：`setRowLogSyncHook` 仅保留车辆台账动态 SQL 文档区块同步，消除与日记信封双写/漂移；`normalizeValidDate` 统一 `localDateKey`。
- **附件限额与 PDF 预览安全**：全域限额单文件 10 MB / 单字段 20 个 / 车辆照片 5 MB；PDF 仅同源本地 `/assets/` 可预览并关闭工具栏/导航面 + `no-referrer`。
- **T-W3-03 Stage B 与确定性打包**：同步 Wave 3 lv-kit 42 项 lock、6 个新 core 原语与 `check-redlines`/`important-baseline` 基线；切换确定性 package.zip，修复 CalVer mtime 不跨年（2026.12.61 → 2026-12-31 12:01Z）。
- 保持 `readme.default=README.md`、单 `<details>` 折叠历史；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 lv-kit 托管文件。
- 发布资产：GitHub Release `v2026.12.61` Linux CI `package.zip` 2096172 B / SHA-256 `489ad5a531a06226a3761a46427fdf1c52a8d7d01be6bbe323088fe9de5721c9`（本地 Windows 快照 2074819 B / `3fc601e6…`，以 Release 为准）；`package.zip.sha256` 78 B asset digest `225887149b08e48fb9053e8efc5644ca454bc00b89757697bedc77d071571508`，已按 Release 实际资产回写；`release-provenance.json` 8009 B / SHA-256 `b6aa42a01a9ac53f732df786c67b3613f8e77bce35537ecf99478750d34d8db3`。
- 本地验证与构建实测见 `docs/CURRENT-STATUS.md` 与 `CHANGELOG.md` 顶部。

# v2026.12.60 · 小驴管家：Wave 2 统一底座、错误可读化与共享原语接入（发版说明草稿）

> **说明（2026-12-29）**：本节为 v2026.12.60 发布记录（已发布 GitHub Release，release id `502704953`，published `2026-12-29T16:47:10Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.57 及更早发布记录保留在下文。

## 本版摘要

- Wave 2 Stage B 共享 lv-kit 同步（`.lv-kit.lock.json generated=36`，含 6 个新 `core/` 原语），ABI 210、kit 1.0.0。
- 用户可见错误统一 `sanitizeLvUserError` 可读脱敏；引导建库新增分步进度与取消。
- 接入共享 IME/农历/并发原语，收敛界面硬编码色值到语义 token。
- 原样同步新版 `check-redlines.mjs`；保持 `readme.default=README.md`、MCP/中英文关键词与发布溯源配置。
- 发布资产：GitHub Release `v2026.12.60` Linux CI `package.zip` 2093731 B / SHA-256 `23dc3eba3cc4308754766e05615bd80723b05264e80fecaf73eeee1680915014`（本地 Windows 快照 2071990 B / `e900038d…`，以 Release 为准）；`package.zip.sha256` 78 B asset digest `a647dcaa4ab1fba9c070ec396c57760e5b3ee4538a0a258ecb166751e3493281`，已按 Release 实际资产回写。
- 本地验证与构建实测见 `docs/CURRENT-STATUS.md` 与 `CHANGELOG.md` 顶部。

---

# v2026.12.57 · 小驴管家：日记坏分片隔离、AV 乐观锁、XSS/导入防线与同步底座对齐（发版说明草稿）

> **说明（2026-12-29）**：本节为 v2026.12.57 发布记录（已发布 GitHub Release，release id `502145585`，published `2026-12-29T09:26:06Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.56 及更早发布记录保留在下文。

## 本版摘要

- 日记坏分片 `DiaryCorruptError` 隔离索引与设置页隔离导出；导入前备份 fail-closed 回读校验。
- AV 计划表 `setCell` 乐观锁回读 + 冲突弹窗（reload/overwrite/cancel），接入行内编辑与库存步进。
- 修复宠物卡片、家务履历、`FormWrap` 3 处 XSS；成员生日日期单元格统一本地 `localDateKey` 口径。
- 13 个 `planned` 模块默认折叠并同步 `MODULES.md`；同步 Wave 1b lv-kit、`check-redlines.mjs`、CI Node 24/eco。
- 设置维护 3 处 notify-call-cjk 改具名占位替换归零（不抬根仓基线）。
- 发布资产：GitHub Release `v2026.12.57` Linux CI `package.zip` 2095369 B / SHA-256 `febfa8afa7fde937f3826760db8ac06b56762cb30a7675aaa9088494fea1ea5d`（本地 Windows 快照 2073620 B / `64408504…`，以 Release 为准）；`package.zip.sha256` 78 B asset digest `c94101fccf6c311cc830bf36bd6e8fd1cf06f583b001808c43d0d1ebb0b76920`，已按 Release 实际资产回写。
- 本地验证与构建实测见 `docs/CURRENT-STATUS.md` 与 `CHANGELOG.md` 顶部。

---

# v2026.12.56 · 小驴管家：ICS 换行与农历 2100 尾部修复 + 移动无障碍（发版说明草稿）

> **说明（2026-12-29）**：本节为 v2026.12.56 发布记录（已发布 GitHub Release，release id `501755552`，published `2026-12-29T02:17:55Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.55 及更早发布记录保留在下文。

## 本版摘要

- **ICS 文本转义（F3，PR #84）**：`src/core/ics.ts` 的 `icsEscape` 统一将孤立 CR、LF、CRLF 转义为 `\n`，`buildIcs` / `buildVCard` 不再输出裸 CR；补孤立 CR/CRLF 回归单测。
- **农历 2100 尾部（F6，PR #84）**：`src/core/hub/lunar-lazy.ts` 在公历 2101 年且农历表越界时回退到表末农历年 2100，修通 `2101-01-01..28`（农历 2100 十二月初二至廿九）往返；`2101-01-29` 仍返回 `undefined`。
- **移动无障碍（AXE-HOME-01/02，PR #84）**：移动端底部主导航补 `role="tablist"`（保留本地化 `aria-label`）；引导进度条补本地化 `aria-label`（`wiz.progressLabel`，中英双语）。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局、预算 JSON、共享 kit 与门禁基线不变。

## 验证口径与构建产物

- 验证：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle`、`ecosystem-reliability`、`verify:loader`、`smoke` 与 devkit `bazaar-check` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-29，v2026.12.56 发版准备）：`dist/index.js` 1894165 B（gzip 594598 B，ratchet 上限 656,642 B 余 62,044 B，hard 700,000 B 余 105,402 B）、`dist/index.css` 422870 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2443 B（version 2026.12.56）、`package.zip` 2066627 B / SHA-256 `451f55794ff62c5c2d786eb458904a84235f3d36ba9e37f29b2694a85525245d`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.56 chunk rev；验证：`pnpm check` ✅（tsc 双配置 + svelte-check 0 errors / 193 既有 warnings + i18n 3257 keys aligned + `metadata OK: siyuan-home v2026.12.56` + audit 0 known vulnerabilities）；`pnpm build` ✅；`pnpm check:bundle` ✅ PASS（594598 B ≤ 656642 B）；`pnpm test` ✅ 353 passed / 1 skipped files、2587 passed / 1 skipped tests；`ecosystem-reliability` ✅ 81/81；`verify:loader` ✅；`smoke` ✅（zip 1.97 MB）；`bazaar-release-preflight --tag v2026.12.56` ✅ **BAZAAR_PREFLIGHT_OK**（listed=2026.12.55，zip=2066627B）；devkit `bazaar-check` ✅ **BAZAAR_GATE_OK**（issues=0，entries=32）；最终发行资产以 `v2026.12.56` tag CI Release 为准。
- Release 实际构建（2026-12-29，GitHub Actions Linux，Release id `501755552`，published `2026-12-29T02:17:55Z`）：`package.zip` **2087974 B** / SHA-256 `c9f2f2fb630a14c5c7b0e61887d44e2149a6a46f11f667bc3ce0794e5aa00b48`（`v2026.12.56` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `1f1cdc04e9c1825c0fa834bc03ba442b6ebe08c12828c389abdd2d26c2be2108d`；本地 Windows 2026.12.56 快照 2066627 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.55 · 小驴管家补发：合并 12.54 未发布内容（Dependabot/Svelte 5.63 修复、H-01/H-02 状态表）+ 发布夹具 DOM 桩修复（发版说明草稿）

> **说明（2026-12-29）**：本文件顶部为 v2026.12.55 发布记录（已发布 GitHub Release，release id `501294405`，published `2026-12-28T18:28:27Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.51 及更早发布记录保留在下文（v2026.12.54 tag Release Post-verify 失败未发布，内容并入本版，tag 不复用/不移动）。

## 本版摘要

- **依赖升级与适配（并入 12.54，PR #78）**：升级 `devDependencies` 并适配 Svelte 5.63 运行时初始化（替代 Dependabot #61）；不改运行时业务逻辑与用户数据。
- **H-01/H-02 状态表修正（并入 12.54，PR #79，docs-only）**：`docs/CURRENT-STATUS.md` 将 H-01/H-02 修正为已发布 `v2026.12.29`（commit `9731e357`）；其余候选保留。
- **发布夹具修复（12.55，PR #81）**：`scripts/verify-loader-semantics.mjs` eval 前补最小 `Node`/`Element`/`Text` 原型桩，适配 Svelte 5.63 运行时初始化；不弱化加载器语义断言，不改产品运行时/业务逻辑。该缺口导致 `v2026.12.54` tag Release Post-verify 失败（未生成 Release），本版一并修复。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局、预算 JSON、门禁脚本与共享 kit 不变；12.52/12.53 未发管家，上一已发布版本仍 v2026.12.51。

## 验证口径与构建产物

- 验证：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle`、`ecosystem-reliability`、`verify-loader-semantics`、`smoke` 与 devkit `bazaar-check` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-29，v2026.12.55 发版准备）：`dist/index.js` 1894074 B（gzip 594556 B，ratchet 上限 656,642 B 余 62,086 B，hard 700,000 B 余 105,444 B）、`dist/index.css` 422870 B、`dist/plugin.json` 2443 B（version 2026.12.55）、`dist/kernel.js` 44890 B、`package.zip` 2066285 B / SHA-256 `1ed2ef2c95c7755bf6aedd6cfcaee8ef9b5700d84ad5e0f33c5a3c2b40aeec1a`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）；`pnpm check` ✅、`pnpm build` ✅、`check:bundle` ✅ PASS（594556 ≤ 656642）、`pnpm test` ✅ 353 files / 2581 tests passed（1 skipped）、`ecosystem-reliability` ✅ 81/81、`verify:loader` ✅、`smoke` ✅、`bazaar-release-preflight --tag v2026.12.55` ✅ **BAZAAR_PREFLIGHT_OK**（listed=2026.12.51，zip=2066285B）。
- Release 实际构建（2026.12.55，GitHub Actions Linux，Release id `501294405`，published `2026-12-28T18:28:27Z`）：`package.zip` **2087629 B** / SHA-256 `036391b77eddd70e96fa3bf0417fc3d8ed22c02489a88983ab2cb632d2392d68`（`v2026.12.55` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B asset digest `0bd019452115a360015edcb67a03a7a3d649076891eff9052b88caa550f71a26`；与本地 Windows 快照 2066285 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.51 · 小驴管家 统一发版：移动端走查修复、只读内核 MCP lv_home、裸中文清零与 lv-kit 加固（发版说明草稿）

> **说明（2026-12-28）**：本节为 v2026.12.51 发布记录（已发布 GitHub Release，release id `500172080`，published `2026-12-28T00:35:29Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.48 及更早发布记录保留在下文。

## 本版摘要

- **移动端走查修复**：移动端/粗指针弹窗禁自动聚焦；修复成员编辑内联操作区重复安全区与搜索徽标溢出；快速记录/学业作业表单补移动端聚焦守卫与 Shift+Tab 焦点边界。
- **只读内核 MCP `lv_home`**：新增 `stats` / `reminders` / `members` / `memos` 只读能力，补齐访客筛选 oracle、健康备忘标题屏蔽、`+86`/`0086` 脱敏、实时块所属本复核等审计项。
- **裸中文清零**：剩余 26 处裸中文迁移至 `t()` 双语词条。
- **共享底座同步**：同步 lv-kit 2026.12.51 加固（PR #10）与内核 MCP `schema.type` 联合校验。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局、预算 JSON、门禁脚本不变。

## 验证口径与构建产物

- 验证：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle`、`ecosystem-reliability` 与 devkit `bazaar-check` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-28，v2026.12.51 发版准备）：`dist/index.js` 1884828 B（gzip 590621 B）、`dist/index.css` 422870 B、`dist/kernel.js` 45033 B、`package.zip` **2061809 B** / SHA-256 `398c939e6c083104b1527ecb105c792969544f4740e162053e2ce7a8ff9477aa`（本地快照留档）；`package.zip.sha256` 已按 Release 实际资产回写。
- Release 实际构建（2026.12.51，GitHub Actions Linux，Release id `500172080`，published `2026-12-28T00:35:29Z`）：`package.zip` **2083519 B** / SHA-256 `2acc68023dcd57dea8cf9e4771ff2752754165817f7fb6d3239f2e8167c07734`（`v2026.12.51` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B asset digest `323b94b18daa697a212cc3a98bd74f5d92c717ac6c08641a8a0dc8b9248d7a14`；与本地 Windows 快照 2061809 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.48 · 小驴管家 第 0 档收尾小包：共享底座瘦身/实时 getDoc/内核 MCP + 管家 UI 现代化与实拍修复（发版说明草稿）

> **说明（2026-12-27）**：本节为 v2026.12.48 发布记录（已发布 GitHub Release，release id `499214722`，published `2026-12-27T05:33:14Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.43 及更早发布记录保留在下文。

## 本版摘要

- **管家 UI 现代化试点**：总览四格指标带 24px 等宽数字/焦点环/hover/44px 触控；主卡与图标钮令牌收口；误回退令牌与输入焦点环修复；760px 响应式块抽 `lv-home-760` 共享 mixin。
- **实拍修复**：总览成员筛选换行、快速记录日期时间完整显示、设置开关对齐。
- **共享底座同步**：同步 lv-kit 2026.12.48（`lv-notice-kit.ts` 瘦身 + 动态 `getDoc()` + `lv-kernel-mcp.ts` 内核 MCP capability 封装）。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局、预算 JSON、门禁脚本不变。

## 验证口径与构建产物

- 验证：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-27，v2026.12.48 发版准备）：`package.zip` **2042792 B** / SHA-256 `e1017efeb01c5068bbc98a1b88debe82649e7bdbe104cc186dcb2245c17931f6`（本地快照留档）；`package.zip.sha256` 已按 Release 实际资产回写；`dist/index.js` 1881162 B（gzip 589482 B）、`dist/index.css` 421712 B、`dist/plugin.json` 2443 B（version 2026.12.48）；`check-bundle-budget` PASS（589482 ≤ 656642，ratchet 余 67160 B，硬限 700000）。
- Release 实际构建（2026.12.48，GitHub Actions Linux，Release id `499214722`，published `2026-12-27T05:33:14Z`）：`package.zip` **2064367 B** / SHA-256 `bd8020a5a59c0544b15efdb7701743d3d4490c0c1a4da087485bb16fc7d7ef2b`（`v2026.12.48` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B asset digest `8e6a8603d6146f6b8840d4964287b180070766a6571f56b07ed7d3c1c34c2cdd`；与本地 Windows 快照 2042792 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.43 · 小驴管家 第一波核心流程打磨：上传前加密本准入、订阅口径修正、录入顺手与原生页签历史（发版说明草稿）

> **说明（2026-12-25）**：本文件顶部为 v2026.12.43 发布记录（已发布 GitHub Release，release id `496884722`，published `2026-12-25T03:24:11Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.42 及更早发布记录保留在下文。

## 本版摘要

- **加密本上传前准入**：附件抽屉本地/相机、台账批量附件、快速记录附件均在 `uploadAsset` 前校验目标本/文档/AV 归属，阻断先传明文到全局 `/assets/siyuan-home/` 的泄漏/孤儿文件路径。
- **订阅口径**：空周期默认 `year`→`month`（消除 12 倍差价），订阅统计与复制文本全部改 i18n。
- **录入顺手**：金额/升数/剂量小数键盘；Enter 与中文输入法保护；快速录入学习历史常用地点；连录“保留上下文”（Alt+K）；模板不覆写手填；校验证件扩展列。
- **导航**：#22202 原生页签前进/后退恢复屏幕、台账模块与滚动位置，切换实物资产↔证件后可返回原模块。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局、预算 JSON、门禁脚本不变。

## 验证口径与构建产物

- 验证：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-25，v2026.12.43 发版准备）：`package.zip` **2043087 B** / SHA-256 `cd8c554e9ff10b2151feba053882e9ccc4cae0c0577082e497e9e97edc084ff7`（本地快照留档）；`package.zip.sha256` 已按 Release 实际资产回写；`dist/index.js` 1883970 B（gzip 589539 B）、`dist/index.css` 421381 B、`dist/plugin.json` 2443 B（version 2026.12.43）；`check-bundle-budget` PASS（589539 ≤ 656642，ratchet 余 67103 B，硬限 700000）。
- Release 实际构建（2026.12.43，GitHub Actions Linux，Release id `496884722`，published `2026-12-25T03:24:11Z`）：`package.zip` **2064780 B** / SHA-256 `2c9d12c6a52c353fa45d2b7339c4deb6a780529004d5d6eada7a29e325fb6bab`（`v2026.12.43` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B asset digest `8b698f56143e4dada4d59a31ae43f4ef7ec082a87e70a10ec9b40249a22c927e`；与本地 Windows 快照 2043087 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.42 · 小驴管家 维护补丁：8 仓统一维护性版本同步，无功能改动（发版说明草稿）

> **说明（2026-12-25）**：本文件顶部为 v2026.12.42 发布记录（已发布 GitHub Release，release id `496753496`，published `2026-12-25T00:18:38Z`）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.41 及更早发布记录保留在下文。

## 本版摘要

- **维护性同步**：本版随 2026.12.42 八仓统一维护补丁发布，无功能、交互、样式、数据模型与预算改动；仅将 `package.json` / `plugin.json` 与源码版本常量同步至 `2026.12.42`，并更新 README、CHANGELOG 与当前状态文档。
- **补丁背景**：整体补丁用于修正发版后 CI 门禁兼容（本仓无源码改动）。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局、预算 JSON、门禁脚本与共享 kit 不变。

## 验证口径与构建产物

- 验证：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-25，v2026.12.42 发版准备）：`package.zip` **2034231 B** / SHA-256 `4105f930915406614ec68f2bc7c893c25f1feef504f2b62c8a60c5aaa26c8be0`（本地快照留档）；`package.zip.sha256` 已按 Release 实际资产回写；`dist/index.js` 1877480 B（gzip 587572 B）、`dist/index.css` 421381 B、`dist/plugin.json` 2443 B（version 2026.12.42）；`check-bundle-budget` PASS（587572 ≤ 656642，硬限 700000）。
- Release 实际构建（2026.12.42，GitHub Actions Linux，Release id `496753496`，published `2026-12-25T00:18:38Z`）：`package.zip` **2055849 B** / SHA-256 `4f424f100c0d13774f7a24e707bf428e5b870e494a2c95a067ea16a8f95aad84`（`v2026.12.42` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B asset digest `bede5c728e7c7b1b5081410c4dc2beea6070fbe0bfa24544a59783f8820ecb78`；与本地 Windows 快照 2034231 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.41 · 小驴管家 维护性同步：随 2026.12.41 八仓统一发版，无功能改动（发版说明草稿）

> **草稿说明（2026-12-25）**：本文件顶部为 v2026.12.41 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.40 及更早发布记录保留在下文。

## 本版摘要

- **维护性同步**：本版随 2026.12.41 八仓统一发版，无功能、交互、样式、数据模型与预算改动；仅将 `package.json` / `plugin.json` 与源码版本常量同步至 `2026.12.41`，并更新 README、CHANGELOG 与当前状态文档。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局、预算 JSON、门禁脚本与共享 kit 不变。

## 验证口径与构建产物

- 验证：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-25，v2026.12.41 发版准备）：`package.zip` **2034070 B** / SHA-256 `4b7bd281692b5922817bec0ceacea8e669d97c2ded6a8589edb94cc2652bea3f`（本地快照留档）；`package.zip.sha256` 已按 Release 实际资产回写；`dist/index.js` 1877480 B（gzip 587572 B）、`dist/index.css` 421381 B、`dist/plugin.json` 2443 B（version 2026.12.41）；`check-bundle-budget` PASS（587572 ≤ 656642，硬限 700000）。
- Release 实际构建（2026.12.41，GitHub Actions Linux，Release id `496457413`，published 2026-12-24T18:10:12Z）：`package.zip` **2055694 B** / SHA-256 `221726eee44748eea8fc6b296b3c00a94cdde9354fc8c96901234465f45c6c9a`（`v2026.12.41` tag CI 实测，已回写 `package.zip.sha256`；与本地 Windows 快照 2034070 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.40 · 小驴管家 UI 细节优化专项：更多菜单视口钳制、抽屉页签键盘、列宽拖拽无障碍、快速记录 ARIA 与触控（发版说明草稿）

> **草稿说明（2026-12-24）**：本文件顶部为 v2026.12.40 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.39 及更早发布记录保留在下文。

## 本版摘要

- **详情「更多」菜单**：改 fixed + 按 summary 位置做视口 clamp（距 summary 上方 8px、左右/上下距视口 ≥8px），resize/Esc 自动关闭；弹窗入场动画 `lv-home-dialog-pop` 末态改 `transform:none`，消除动画 forwards 持续建立 fixed 包含块的偏移/出屏问题。
- **详情抽屉页签**：补 `aria-controls`/`role=tabpanel`/`aria-labelledby`、整组 roving tabindex 与 ←/→/↑/↓/Home/End 切页并聚焦。
- **快速记录与触控**：文件夹图标按钮补 `aria-label`；页签补 id/aria-controls 与 tabpanel 包裹；事件文档按钮 ≤640px/粗指针下 ≥44px。
- **台账列宽拖拽**：可聚焦 `role=separator` + aria 值；←/→ 步进（Shift 2px）、Home/双击复位；初始化读取 th 实测宽并统一 clamp [50,960]。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局与预算 JSON 不变。

## 验证口径与构建产物

- 验证：`pnpm check`、相关 vitest、`pnpm build`、`check-bundle-budget`、几何断言与四条件截图结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-24）：`package.zip` **2034630 B** / SHA-256 `c97f2eab8812eec148b4ed1f1963ac996eb63a83c493d3f38f637ff4f74117fe`；`package.zip.sha256` 已回填本地真值；`dist/index.js` 1877480 B（gzip 587572 B）、`dist/index.css` 421381 B、`dist/plugin.json` 2443 B（version 2026.12.40）；`check-bundle-budget` PASS（587572 ≤ 656642，硬限 700000）；Linux CI Release 资产字节可能不同，以实际 Release 资产为准。
- Release 实际构建（2026.12.40，GitHub Actions Linux，Release id `496083609`，published 2026-12-24T12:26:23Z）：`package.zip` **2056254 B** / SHA-256 `f487821bdbcebe1d01343df726194ff58c54f187632b157a9964f81c43b31ee8`（`v2026.12.40` tag CI 实测，已回写 `package.zip.sha256`；与本地 Windows 快照 2034630 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.39 · 小驴管家 体验二包：成员归属、待办直达与菜单层级打磨（发版说明草稿）

> **草稿说明（2026-12-24）**：本文件顶部为 v2026.12.39 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.38 及更早发布记录保留在下文。

## 本版摘要

- **成员筛选下快捷记一笔自动归属（HM-UX-07）**：顶部选中成员后，快捷新增消费/人情自动写入该成员归属并在成功提示中显示；未筛选时保持未指定。
- **待办「查看」一步直达（HM-UX-08）**：待办点「查看」按 `moduleId + rowId` 直达对应台账记录并滚动/高亮/打开详情；某模块扫描失败时在总览/提醒工具栏显示常驻告警与重试；移动端提醒「更多 → 延后」菜单层级修正。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局与预算 JSON 不变。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-24）：`package.zip` **2032913 B** / SHA-256 `773cf4f02a46469adcc3b8cce6a4a226eed3d15da64d6d1e462605f1ec24b168`；`package.zip.sha256` 已回填本地真值；`dist/index.js` 1874353 B（gzip 586677 B）、`dist/index.css` 420852 B、`dist/plugin.json` 2443 B（version 2026.12.39）；`check-bundle-budget` PASS（586677 ≤ 656642，硬限 700000）；Linux CI Release 资产字节可能不同，以实际 Release 资产为准。
- Release 实际构建（2026.12.39，GitHub Actions Linux，Release id `495799362`）：`package.zip` **2054476 B** / SHA-256 `b1b723f403b87f7c7f77f89c9965821274e5d9b39efca42bbbfb4be4f829e7c5`（`v2026.12.39` tag CI 实测，已回写 `package.zip.sha256`；与本地 Windows 快照 2032913 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.38 · 小驴管家 体验首包：筛选/快捷记录/设置防丢与成员校验打磨（发版说明草稿）

> **草稿说明（2026-12-24）**：本文件顶部为 v2026.12.38 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.37 及更早发布记录保留在下文。

## 本版摘要

- **筛选项下顺延（HM-P0-1）**：成员筛选下逾期顺延只作用于当前筛选范围，提示写明成员名下数量，撤销仅回滚实际顺延集合。
- **快捷加油/充电（HM-P0-2）**：改为完整可编辑弹层，显式选车，单价/升数/里程可见可改；无保存值不预填、不回写硬编码估价，无车不建默认车。
- **台账筛选隔离（HM-P0-3）**：搜索/成员/分类按模块 keyed 隔离，切换模块不再残留。
- **设置防丢与成员校验（HM-UX-04/05）**：设置页有未保存更改时关闭/Esc/遮罩三选一（保存/放弃/继续编辑）；模块停用确认取消后开关回弹；设置内成员校验共用（空名行内错误+聚焦、重名确认、新增成员自动聚焦）。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局与预算 JSON 不变。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-24）：`package.zip` **2031552 B** / SHA-256 `fa80fbda34d9321f0dcda8360586e4bdc31bd7e045e33d8522d76b35129fb22f`；`package.zip.sha256` 已回填本地真值；`dist/index.js` 1872531 B（gzip 586064 B）、`dist/index.css` 420852 B、`dist/plugin.json` 2443 B（version 2026.12.38）；`check-bundle-budget` PASS（586064 ≤ 656642，硬限 700000）；Linux CI Release 资产字节可能不同，以实际 Release 资产为准。
- Release 实际构建（2026.12.38，GitHub Actions Linux，Release id `495465630`）：`package.zip` **2053054 B** / SHA-256 `d27abf803d624463c37b35ed4e18f14c0725fd8371ed9dab7433eaed1f048dc7`（`v2026.12.38` tag CI 实测，已回写 `package.zip.sha256`；与本地 Windows 快照 2031552 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.37 · 小驴管家 八仓统一发版：AI 安全 4 条与 WP-11 legacy 清零（发版说明草稿）

> **草稿说明（2026-12-23）**：本文件顶部为 v2026.12.37 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.36 及更早发布记录保留在下文。

## 本版摘要

- **AI 安全 4 条**：P2-4 所有显式/共享 API Key 一律必须通过已授权 source 白名单（移除私有 Key 绕过）；P2-5 模型原始响应不再进错误文案，错误脱敏 Bearer/`sk-`/手机号/邮箱/身份证/URL query；P2-6 AI 等待浮层每实例唯一 id、只清自身栈层，并发不再互拆；P2-7 浮层记录触发元素→初始焦点→Tab 焦点陷阱→关闭恢复焦点（`lv-kit-ai-hub` 重建）；`lv-notice-kit`/`lv-secret-host` 同步接入。
- **WP-11 legacy 全清零**：`lv-kit-ai-hub`、`lv-kit-compass-settings`、`lv-kit-compass-dock`、`lv-kit-compass` 主包全部由 TypeScript 重建并同步 `public/lv-kit-*.js` 与 `.lv-kit.lock.json`（`legacyPatches: []`）；`lv-kit-capture` 完成 B-01 HTML 转义与上传扩展名白名单清洗；`mountPortalOverlay` 用 `parentNode` 判重。
- **发版 CI**：`release.yml` 已切组织 `reusable-plugin-release.yml@main` 模板（与 CI 同构，保持 `zip-from-dist: true`）。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局与预算 JSON 不变。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-23）：`package.zip` **2029422 B** / SHA-256 `13b184c97307fdc99be3cfc1a6270204536de6b0a9f0353433bf1f14bf828be0`；`package.zip.sha256` 已回填本地真值；`dist/index.js` 1871031 B（gzip 585617 B）、`dist/index.css` 420852 B、`dist/plugin.json` 2443 B（version 2026.12.37）；`check-bundle-budget` PASS（585617 ≤ 656642，硬限 700000）；Linux CI Release 资产字节可能不同，以实际 Release 资产为准。
- Release 实际构建（2026.12.37，GitHub Actions Linux，Release id `494515759`）：`package.zip` **2050848 B** / SHA-256 `dd75c49bea4de259f0793eaec5e6cbe278b25cc51e61431df2319cbc27e19d58`（`v2026.12.37` tag CI 实测，已回写 `package.zip.sha256`；与本地 Windows 快照 2029422 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.36 · 小驴管家 八仓统一发版：批次 0 共享底座安全热修与通知修复（发版说明草稿）

> **草稿说明（2026-12-22）**：本文件顶部为 v2026.12.36 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.34 及更早发布记录保留在下文。

## 本版摘要

- **共享底座批次 0 安全热修**：vault 兼容 2026↔2027 跨年联合备份，分片读错 fail-closed 不清空整月、多行/坏行隔离 quarantine，备份/恢复文案诚实说明无损、确认框 fail-closed；reconcile 日志目录空壳清理去掉 300 篇截断、≤250 分批核验、删除前逐篇严格空壳复验、SQL 异常 fail-closed；AI 官方 ID 精确白名单、缓存源隔离、secret 写入 fail-closed、Tier2 Key allowedHosts 绑定与 URL/私网/重定向/路径穿越校验，ai-hub 外链仅 http(s)、公共池 expectedOrigin 实际外发绑定；罗盘确认/输入框 z-index fallback 1350、Enter 仅输入/确认提交。
- **通知修复**：思源官方/第三方 `#message` 右上角 snackbar 保留原样显示，小驴通知中心静默归档，error/升级未读；思源筛选纳入官方/升级/错误；第三方提醒弹窗仅在回执可见时收拢。
- **范围边界**：不改用户 Markdown；桌面 1440×900 布局与预算 JSON 不变。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-22）：`package.zip` **2029042 B** / SHA-256 `db31e6e1dccbbca543bb87cb540c00536c76ac00b73011664078080097636da9`；`package.zip.sha256` 已回填本地真值；`dist/index.js` 1872443 B（gzip 585707 B）、`dist/index.css` 420852 B、`dist/plugin.json` 2443 B（version 2026.12.36）；`check-bundle-budget` PASS（585707 ≤ 656642，硬限 700000）；Linux CI Release 资产字节可能不同，以实际 Release 为准。
- Release 实际构建（2026.12.36，GitHub Actions Linux，Release id `493091693`）：`package.zip` **2050434 B** / SHA-256 `5ad5d88bd8a5d689bc79f5854cb36a8c06065d57999ff88b5208145714095127`（`v2026.12.36` tag CI 实测，已回写 `package.zip.sha256`；与本地 Windows 快照 2029042 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.34 · 小驴管家 移动端交付与质量收口：对比度 / 提醒对账 / 续期 / 首启建库（发版说明草稿）

> **草稿说明（2026-12-21）**：本文件顶部为 v2026.12.34 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.33 及更早发布记录保留在下文。

## 本版摘要

- **对比度**：设计系统普通文本与占位符对比度抬升至 ≥4.5:1（12 处），新增 `tests/core/topic158-contrast.test.ts`。
- **提醒去重与对账诊断**：高优逾期提醒稳定去重；`notifiedPriorityKeys` 纳入 runtime store / 成员迁移映射 / 续期清理；新增 sync 对账失败诊断。
- **续期回滚与生命周期守卫**：续期失败回滚真实 AV 原日期并撤回日记事件；补齐 onload 早退、Doctor 清理、bootstrap 幂等与卸载守卫。
- **首启建库**：思源 3.9 首启新建笔记本元数据/索引瞬态失败退避重试；members 修复后二次建库补齐 relation 列并用最新报告提示。
- **范围边界**：不改用户 Markdown；桌面 1440×900 与共享 kit 不变。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-21）：`package.zip` **2042963 B** / SHA-256 `059bfe42518394da52842c99dc584b5db5eecdb6d3cd8cbfe6c3c55c62e94946`；`package.zip.sha256` 已回填本地 Windows 真实值（Linux CI Release 资产字节可能不同，以实际 Release 资产为准）。
- Release 实际构建（2026.12.34，GitHub Actions Linux，Release id `491277206`）：`package.zip` **2064116 B** / SHA-256 `57a6b396ddf870780d282897496ce6019e2120266df39e1a9363c301942d403e`（`v2026.12.34` tag CI 实测，已回写 `package.zip.sha256`；与本地 Windows 快照 2042963 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.33 · 小驴管家 移动端空间与密度规范 v1（发版说明草稿）

> **草稿说明（2026-12-20）**：本文件顶部为 v2026.12.33 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.32 及更早发布记录保留在下文。

## 本版摘要

- **今日总览收屏**：移动端 token 挂 `.lv-home` 作用域；顶栏标题 18px + 副题单行省略；区块头单行 + 动作 34px 视觉/44px 命中；待办空态去双重 padding（卡 162→75px）；重要日子空态 50→46px；指标带 74→50px；快捷记一笔预设胶囊单行横滚（卡 282→216px）；置顶卡 120→108px（drill 保持 44px）。
- **快速记录弹窗**：页头 77→53px；子分类 2 列 3 行 → 单行横滚 44px；字段行 57.2→44px（标签 84px + 控件 1fr），input/select 本体 44px；油品/金额/里程快捷胶囊单行横滚（视觉 34px）；底栏两行 117px → 单行三键 65px（取消/保存并继续/保存并关闭，保留安全区）。
- **真实 44×44 热区**：5 类带 1px 边框的 34px 视觉控件 `::after` 改为显式 `height: var(--lv-m-hit, 44px)` 垂直居中（修复 border-box 下 42→44px）；390 浅/深命中矩阵 ±21.5px 边缘探针 252/252 全过；320×568、字体 130%、深色无横向溢出；桌面 1440×900 测量值不变。
- **范围边界**：改用户 Markdown 为 0；仅 `@media (max-width: 640px)` 手机端生效，共享 kit/预算基线/桌面布局不变。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-20）：`package.zip` **2039565 B** / SHA-256 `c401e5df759b71a154ef3a81efcdabc8d968db94ece8f4d4812cd7048f3281e7`；`package.zip.sha256` 已回填本地 Windows 真实值（Linux CI Release 资产字节可能不同，以实际 Release 资产为准）。
- Release 实际构建（2026.12.33，GitHub Actions Linux，Release id `490177242`）：`package.zip` **2060809 B** / SHA-256 `e1757e17066d9d8c678bcfea1ff1c90f9a6d12a5912a8c0ee5d6b84c367f602c`（`v2026.12.33` tag CI 实测，已回写 `package.zip.sha256`；与本地 Windows 快照 2039565 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.32 · 小驴管家 KIT P1 + KIT-09~05 安全/生命周期/路由与弹层收口（发版说明草稿）

> **草稿说明（2026-12-20）**：本文件顶部为 v2026.12.32 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.31 及更早发布记录保留在下文。

## 本版摘要

- **KIT P1（KIT-01/13/06/07/08）**：顶栏收敛精确 8 插件白名单与关闭/最后 owner 恢复、restore 保真/外部基线刷新/未接管保护；bridge 循环/重入防护、结构化打卡 outcome 与 caller-proof 懒重试、跨包活动链 hop/cycle、人脉调用显式 allowConcurrent；AI 路由策略拒绝降级不中断与 source 感知 isConfigured；统一 secret-host 单写入口、gate 默认拒绝、router/notice 接入与 shell 默认拒绝、Web Locks 超时仅限取锁与迁移失败告警、AI 去向预检补 source 与 notice router 内存兜底、静态 secret-host 导入与错误文案/体积门禁收口。
- **KIT-09/10/11/04/05**：流式 reader try/finally 释放与仅 404/405 回退、移除死 User-Agent；router/gate/ui-prefs 显式 install 生命周期与全局别名可恢复；notice 监听与导入期副作用随 owner 启停并可重载；原生 snackbar 先投递后隐藏（post receipt）与升级文案收窄；外部弹窗收拢默认关闭、压缩块只隐藏不代点且可恢复；KIT-10/11 生命周期返工（notice 兼容路径无永久 owner、跨 bundle 恢复、gate/hub 组合清理、打卡 ui-prefs 单订阅）。
- **私有项与 CI**：管家 README 测试徽章同步实际全量测试数；共享 kit 静态副本与构建产物同步。
- **范围边界**：不改用户 Markdown；不改共享 kit 内容与 chunk/bundle 预算基线数值。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-20）：`package.zip` **2036985 B** / SHA-256 `5314ae968999a6e25a3d7e2bf3c649cf2d647f95c6af0ca44e53e45197636f2c`；`package.zip.sha256` 已回填本地 Windows 真实值（Linux CI Release 资产字节可能不同，以实际 Release 资产为准）。
- Release 实际构建（2026.12.32，GitHub Actions Linux）：`package.zip` **2058206 B** / SHA-256 `d7128c6310b64fbb1346205944b903f118fee80e2f678d1f5960ef51a67dd26d`（`v2026.12.32` tag CI 实测，已回写 `package.zip.sha256`；与本地 Windows 快照 2036985 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.31 · 小驴管家 数据完整性 P0 加固 + KIT-02 无损快照/DR + P1 快修第 1 批（发版说明草稿）

> **草稿说明（2026-12-20）**：本文件顶部为 v2026.12.31 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.30 及更早发布记录保留在下文。

## 本版摘要

- **P0 数据完整性（HM-A-01~04）**：回收站先持久化快照后删除，失败不丢数据；实体属性/块查询全量分页，消除 64 行静默截断；迁移 journal 损坏 fail-closed 并隔离，不覆盖回滚清单；日记分片对账写前比对托管哈希，保留用户手工编辑。
- **KIT-02 快照/DR 无损化**：共享层快照导出/恢复与 DR 改为无损克隆，不再按字段名/文本模式剥离密钥或误伤普通文本与用户字段；设置导出提示文案同步新口径。
- **P1 快修第 1 批（HM-A-05/07/08/09/11）**：实体迁移续跑合并保留原始完整备份、台账不完整 fail-closed 并加互斥锁；成员迁移接入 Web Locks 全程互斥与 UUID migrationId；成员迁移续跑仅校验目标白名单文件；实体文档绑定失败补偿删除、复用分支原地合并写回；打卡联动接入持久重试队列，家务时区/全成员记账/唯一 externalRef，5 处幂等键改稳定 ID。
- **P1 快修第 1 批（HM-B-01/03）**：settings-replaced 广播仅携带插件引用与变更字段名，不泄露设置；人脉桥调用统一走 callBridgeOutcome（超时/能力校验/调用方凭证）并按 state 分支降级。
- **范围边界**：不改用户 Markdown；KIT P1 设计项不在本版。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-20）：`package.zip` **2025450 B** / SHA-256 `7cfdd0ce94bcf5f9161aa7ed9a1b3d0df33604d2ef78732fd53e141a3694e7f7`；`package.zip.sha256` 已回填本地 Windows 真实值（Linux CI Release 资产字节可能不同，以实际 Release 资产为准）。
- Release 实际构建（2026.12.31，GitHub Actions Linux）：`package.zip` **2046627 B** / SHA-256 `5dd3e71673542fb5b06a258fd36aee3689c004b20f468334887a1b4fcc717519`（`v2026.12.31` tag CI 实测，已回写 `package.zip.sha256`；与本地 Windows 快照 2025450 B 字节不同，以实际 Release 资产为准）。

---

# v2026.12.30 · 小驴管家 第二轮 UI 走查修复与共享浮层同步（发版说明草稿）

> **草稿说明（2026-12-20）**：本文件顶部为 v2026.12.30 发布说明草稿（本地候选，未发布、未 push、未打 tag）；完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准。v2026.12.29 及更早发布记录保留在下文。

## 本版摘要

- **总览与触控**：桌面成员 chips 单行横滑与实用工具同排；重要日子空态收成一句话；快捷记一笔占位收短不截断；移动/粗指针 44px 触控底座与 <12px 字号清零。
- **台账与纪念日**：台账 1440 到期列可见、基础单元格不再压过换行；纪念日 Hub 字号 ≥12px / 粗指针 44px。
- **置顶卡与 i18n**：置顶卡改非按钮容器 + 打开/待办两个独立按钮（整卡热区、键盘顺序保留）；英文界面 3 处残留硬编码中文改由词典 key 提供；快捷记一笔输入框 44px。
- **共享浮层与数据**：同步 lv-kit 浮层 B 方案卡片样式与移动/粗指针 44px 热区；移除管家对共享罗盘/启动台的全局 CSS 覆盖；健康台账补齐字段并把体征流水纳入导出/归档（默认脱敏）。
- **范围边界**：不改用户 Markdown；LP5（低频工作台拆包）按裁决 blocked，不在本版。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- 本地 Windows 构建（2026-12-20）：`package.zip` **2020013 B** / SHA-256 `dc7cbb1a0fcf4193891a513574b816101901a614a1f7e5fe78812a350d2e69c3`（`package.zip.sha256` 已回填本地 Windows 真实值；Linux CI Release 资产字节可能不同，发行以实际 Release 资产为准）。
- Release 实际构建（2026.12.30，GitHub Actions Linux）：`package.zip` **2041173 B** / SHA-256 `5d497199a64c5f0fe3339795fedd375871e8ba3c6f413c30f6beaedb0a5efdda`（`v2026.12.30` tag CI 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2020013 B 字节不同，发行以实际 Release 资产为准）。

---

# v2026.12.28 · 小驴管家 共享底座 K-01/K-02 分包同步（发版说明草稿）

> **单一事实来源说明（2026-12-18）**：本文件为 v2026.12.28 发布说明草稿，完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准；当前已发布 GitHub Release v2026.12.28（`package.zip` 2035924 B / SHA-256 `971dc08827cb6d501da6689232d9655c33f7098c426d56358c7eac7da982760e`）；live 同步以正式发布记录为准。

## 本版摘要

- **共享底座（K-01/K-02）**：同步共享 lv-kit K-01 通知套件零行为瘦身（`lv-notice-kit` minified 184,122→178,050 B）与 K-02 罗盘 `lv-kit-capture.js` 懒分包（备份/恢复族并入 `lv-kit-vault.js`）；`plugin.json publish.resources` 已登记 `lv-kit-capture.js`，K-01 类型谓词同步。
- **范围边界**：不新增功能，不改用户 Markdown；阶段 1 项按 cut line 顺延；LP5（低频工作台拆包）按裁决 blocked，不在本版。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- Release 实际构建（2026.12.29，GitHub Actions Linux）：`package.zip` **2033037 B** / SHA-256 `633f6243439769f709a05bf1bc223d110d1867f7381e60a9a941e96207f13eca`（`v2026.12.29` tag CI 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2012014 B 字节不同，发行以实际 Release 资产为准）。
- Release 实际构建 `package.zip` **2035924 B**，SHA-256 `971dc08827cb6d501da6689232d9655c33f7098c426d56358c7eac7da982760e`（`v2026.12.28` tag CI Linux 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2014741 B 与 Release 字节不同，发行以实际 Release 资产为准）。
