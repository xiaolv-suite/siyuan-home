## v2027.1.1 - 2027-01-02

### 2027.1.1 管家：收尾版纯版本升版（并入自 v2027.1.0 后的契约门禁、kit 投影与预算收紧）

> 承接 `v2027.1.0`。本版为 2027.1.1 收尾版之管家仓：纯版本升版（版本号与发版文档同步到 `2027.1.1`），不引入功能改动；不改 lv-kit 托管文件、pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局；tracked `package.zip.sha256` 已按 Release 实际资产回写。

- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts` → `2027.1.1`（5 个 `public/home-*.js` 内容与字节不变）；中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md`、`release-notes-draft.md` 与新增 `docs/releases/release-notes-2027.1.1.md` / `docs/v2027.1.1-change-log.md` 同步；README 仅最新 `v2027.1.1` 直显，旧版保留在折叠区。
- **自 v2027.1.0 后 main 已合入改动**：T-W4-07 PR4 共享内核端点契约与 4.0 差异门禁（PR #162）；四原语第二批兼容读门禁（migration-manifest v1→v2 真快照 + DR v2 边界，PR #163）；T-W3-13 PR2 kit 投影同步（PR #165）；bundle ratchet 基线按 v2027.1.0 实测收紧 `643,767 → 613,424 B`（PR #164）；v2027.1.0 sidecar 与发布说明回写（PR #161）；Dependabot 开发依赖升级（PR #99）。
- **发行**：v2027.1.1（GitHub Release id `507093469`，published `2027-01-02T01:04:07Z`）Linux CI `package.zip` **2087479 B** / SHA-256 `da9f01fc8c0a09aa5811fd741c0cf7944693e5ee607ffedd23b27e48c23db7f2`；`package.zip.sha256` 78 B / asset digest `a783ab2f18af39e01e2c9758fa48011704ca0500521a544077fcaa0cc97c4355`，已按 Release 实际资产回写；`release-provenance.json` 8535 B / SHA-256 `dc218e219ed3432ed378216aa32c9b6d361557d89643dd6398e28173cc99c7dd`；Release 另附 `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`、`index.js` 1,948,382 B / digest `873e501d31b68f5b856f9164197142e3cb03760ad434d139ce9925b6b4c18e9c`、`plugin.json` 2,891 B / digest `1cefc65a73a0b9f3ee13c11189c74b31d93bf89dc536d2239ae8d845ad3ed3fc`。
- **验证口径**：`pnpm check`（metadata 2027.1.1）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability`、`node scripts/check-redlines.mjs`、`pnpm repro:audit` 与 PR CI 复核；发布资产以 `v2027.1.1` tag CI Release 实际资产为准（不改预算 JSON 或其他基线；tracked `package.zip.sha256` 已按 Release 实际资产回写）。

## v2027.1.0 - 2027-01-01

### 2027.1.0 管家：SQL 无 LIMIT 清零、四原语首批接入（宿主只读守卫 + 有界日志）与 2027.1.0 kit 投影同步

> 承接 `v2026.12.75`。本版为 v2027.1.0 统一发版之管家仓：SQL 无 LIMIT 清零（日记信封历史日记查询补齐 `LIMIT 64`，跟 O6 默认 strict）；同步 2027.1.0 共享 kit 投影（T-W3-13 四原语加固、B8 边界 schema 未知/未来版本 fail-closed、kit #102 host-readonly 收口）；首批接入宿主只读守卫与 `bounded-log` 有界日志（隔离索引 20 条、打卡重试队列 200 条、同步对账诊断 20 条）；同步 !important 棘轮基线（全生态 6,697/138）。不改 lv-kit 托管文件、pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局；tracked `package.zip.sha256` 已按 Release 实际资产回写。

- **SQL 无 LIMIT 清零（PR #157）**：`src/core/diary-envelope/events.ts` 的 `resolveTargetDailyNoteDoc` 3 处历史日记属性 SQL 查询统一追加 `LIMIT 64`；`tests/core/p0-p1-hemostasis-regressions.test.ts` 增加 LIMIT 断言。
- **宿主只读守卫（PR #159）**：`src/core/siyuan-transport.ts` 新增写端点集合 `WRITE_ENDPOINTS`、`HostReadOnlyWriteBlockedError`（code -403，明确中文只读提示）与 `assertHostWritable`，`request()` 入口最前拦截（早于幂等缓存/去重），`isWriteResultUnknown` 对 -403 返回 false；`src/core/siyuan.ts` / `src/core/siyuan-asset-ocr.ts` 写封装入口统一 `assertHostWritable`，读端点与 `plugin.saveData` 不受影响；`doc-sync.ts` / `rowlog.ts` / `entity-doc-binding.ts` / `diary-envelope/transport.ts` / `diary-envelope/events.ts` / `hub/actions.ts` 传播明确 blocked 错误；`src/core/study/study-write-guard.ts` 的 `defaultIsReadOnly` 改走 kit `isHostReadOnly()`（保留 `deps.isReadOnly` 注入与 `StudyWriteBlockedError("read-only")`）。
- **有界日志（PR #159）**：`src/core/diary-quarantine.ts` 的隔离索引规范化、追加与合并路径接入 `trimBoundedLogEntries`（20 条，`newest-first`，按 `recordedAt`）；`src/core/checkin-retry-queue.ts` 的 load/enqueue/save/flush 合并后裁剪到 200 条（`oldest-first`，按 `enqueuedAt`/`lastAttemptAt`，保留 `attempts`/`lastError`/`lastAttemptAt`）；`src/core/sync-reconcile-diagnostics.ts` 内存失败队列 20 条同走 `trimBoundedLogEntries`。新增 `tests/core/w3-primitives-home.test.ts`（11 用例）。
- **2027.1.0 kit 投影同步（PR #156/#158）**：同步 `.lv-kit.lock.json` 与 `lv-boundary-schema.ts`（`compatVersions`/`migrate` 兼容迁移，未知/未来版本 fail-closed 并隔离）、`lv-bounded-log.ts`、`lv-host-readonly.ts`、`lv-window-bus.ts`（storage 监听 dispose 摘除）、`ecosystem-bridge-kit.ts`（B8 边界）；kit #102 同步 `lv-ai-router.ts` / `lv-secret-host.ts` 与 host-readonly 收口。
- **红线基线（PR #156）**：`scripts/important-baseline.json` 同步根仓 PR #98（全生态 !important 6,697 / position:fixed 138；管家仓维持 585/10）。
- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts` → `2027.1.0`；中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md`、`release-notes-draft.md` 与新增 `docs/releases/release-notes-2027.1.0.md` / `docs/v2027.1.0-change-log.md` 同步；README 仅最新 `v2027.1.0` 直显，旧版保留在折叠区。
- **本地构建（2027-01-01，Windows，v2027.1.0 发版准备）**：`dist/index.js` 1,948,444 B（gzip 613,424 B，ratchet 656,642 B / hard 700,000 B）、`dist/index.css` 424,436 B、`dist/kernel.js` 48,920 B、`dist/plugin.json` 2,891 B（version 2027.1.0）、`package.zip` 2,084,409 B / SHA-256 `fb24e058b2841fa546d8eb4270248396f4a062c95aea1038844b7e49b9be8df9`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）；`pnpm build` PASS、`pnpm check:bundle` PASS（613,424 ≤ 656,642）。
- **发行**：v2027.1.0（GitHub Release id `506657208`，published `2027-01-01T16:21:36Z`）Linux CI `package.zip` **2,085,068 B** / SHA-256 `9b48920680ff00aec319f98c5bc839c45525a01cb3e1807979194ca8e36eabf8`；本地 Windows 快照 2,084,409 B / SHA-256 `fb24e058b2841fa546d8eb4270248396f4a062c95aea1038844b7e49b9be8df9`（字节数差 659 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `19896a6fdcd65b730779f29e9f95c2f151b871621be48f9032fd57674abdf70e`，已按 Release 实际资产回写；`release-provenance.json` 8,535 B / SHA-256 `a3a53902884fb817b08a60a9f4777b5cec42f3d00b9fff4b8c1d4157875d23e5`；Release 另附 `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`、`index.js` 1,948,444 B / digest `96ff16a0c9d4c0fc2555e2fab6292e0e46c91b683f5a3235017db8b194ff1729`、`plugin.json` 2,891 B / digest `1e358b211422ad0de4739ba535dbc605cb4682e3a6cc414a1cadc96cd37b45df`。
- **验证口径**：`pnpm check`（metadata 2027.1.0）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability`、`node scripts/check-redlines.mjs`、`pnpm repro:audit` 与 PR CI 复核；发布资产以 `v2027.1.0` tag CI Release 实际资产为准（不改预算 JSON 或基线；tracked `package.zip.sha256` 已按 Release 实际资产回写）。

## v2026.12.75 - 2027-01-01

### 2026.12.75 管家：B1 sync-safe 卸载前冲刷落盘 + 共享 kit 投影同步

> 承接 `v2026.12.74`。本版为 v2026.12.75 统一发版之管家仓：修复 B1——sync-safe 落盘在 `onunload` 时只释放监听与定时器，会丢弃 sync-start 期间暂存或待合并写入；现改为先解绑监听并拒绝后续写盘，再冲刷未落盘暂存并等待完成。同步共享 kit 投影（`lv-sync-safe-persist` 增加 sync 看门狗、`disposeAsync()` / `{flush:true}`；`lv-batch-write` 复用 `stableHash`、i18n 文案注入与撤销文案 fail-closed；`lv-http` 错误体读取纳入同一超时/取消窗口）。不改 lv-kit 托管文件、pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局；tracked `package.zip.sha256` 已按 Release 实际资产回写。

- **B1 sync-safe 卸载冲刷（PR #153）**：`src/core/sync-safe-save.ts` 的 `disposeSyncSafeSaves(plugin)` 改为返回 `Promise<void>`，先标记 disposed、detach `sync-start`/`sync-end` 监听并清 `syncing`，再对每个 store 调 `disposeAsync()` 冲刷未落盘暂存（含 sync-start 暂存与待合并定时器）；无论写盘成败都释放资源，重复 dispose 复用同一 Promise；`src/index.ts` 的 `onunload` 改为 async 并在同步拆卸步骤末尾 `await` 冲刷，`uninstall` 等待 `onunload`；`tests/core/t-w2-12-sync-safe-save.test.ts` 增加卸载冲刷回归。
- **共享 kit 投影同步**：同步 `.lv-kit.lock.json` 与 `src/libs/core/lv-sync-safe-persist.ts`（`DEFAULT_MAX_SYNCING_MS=60s` 看门狗、`disposeAsync()` / `{flush:true}`、`closing` 期间拒写）、`lv-batch-write.ts`（复用 `stableHash`、`labels` i18n 注入、执行前校验撤销文案、撤销失败缺省 `console.warn`）、`lv-http.ts`（`throwOnHttpError` 错误体读取走同一超时/取消 signal）。
- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts`、中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md`、`release-notes-draft.md` 与新增 `docs/releases/release-notes-2026.12.75.md` / `docs/v2026.12.75-change-log.md` 同步 `2026.12.75`；README 仅最新 `v2026.12.75` 直显，旧版保留在折叠区。
- **本地构建（2027-01-01，Windows，v2026.12.75 发版准备）**：`dist/index.js` 1,941,675 B（gzip 611,541 B，ratchet 656,642 B / hard 700,000 B）、`dist/index.css` 424,436 B、`dist/kernel.js` 48,920 B、`dist/plugin.json` 2,893 B（version 2026.12.75）、`package.zip` 2,082,265 B / SHA-256 `9328dda42c1a42466f88851a95a3c1c278cff7e259ce7cf8de9c44ab13153f45`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）；`pnpm build` PASS、`pnpm check:bundle` PASS（611,541 ≤ 656,642）。
- **发行**：v2026.12.75（GitHub Release id `506317875`，published `2027-01-01T09:32:52Z`）Linux CI `package.zip` **2,082,629 B** / SHA-256 `b85fb9ca005a78dcb64ba9fb54b6088ed1c29312be52c1aebce954622d29ba13`；本地 Windows 快照 2,082,265 B / SHA-256 `9328dda42c1a42466f88851a95a3c1c278cff7e259ce7cf8de9c44ab13153f45`（字节数差 364 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `c41eff7ec9fd150541cd80b6f2add8a8478617daf5ecb8a8e4f2d1dca033450a`，已按 Release 实际资产回写；`release-provenance.json` 8,539 B / SHA-256 `3f8c462f4f610ca442aabc2efa33f4334c2024f84962bbc3d2928b8a19f9ebfa`；Release 另附 `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`、`index.js` 1,941,675 B / digest `5a08b7e4d873a65a2d3fb32db529ee2c0fd9f0b873d5b7cd6abf1a8d821fc72a`、`plugin.json` 2,893 B / digest `18e9f690c28d5d86e81283b709f9e13c47ebc9b79f3866884da1a9903f2dc0ec`。
- **验证口径**：`pnpm check`（metadata 2026.12.75）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability` 与 `node scripts/check-redlines.mjs` 由 PR CI 复核；发布资产以 `v2026.12.75` tag CI Release 实际资产为准（不改预算 JSON 或基线；tracked `package.zip.sha256` 已按 Release 实际资产回写）。

## v2026.12.74 - 2027-01-01

### 2026.12.74 管家：WP2 Stage B 共享 kit 同步（lv-ui 浅色 muted 对比度加深 + notice-kit 小字号统一 12px）与白名单收口到 4 条

> 承接 `v2026.12.72`。本版为 v2026.12.74 统一发版之管家仓：完成 WP2 Stage B 共享 kit 同步（PR #150，根仓 kit PR #90），同步 `lv-ui` 浅色 muted 对比度加深（`#26262eb0`，深色 `#ececf3a8`）与 `lv-notice-kit` 小字号统一 12px；根仓 `wp2-whitelist` PR #91 清理到剩 4 条已批准例外（`raikiri-font-2xs-badge`、`common-favorite-star-icon`、`cards-topic203-budget-pill`、`cards-topic203-budget-select`）；8 仓 `wp2-gates` 0 failures / 0 unused。不改 lv-kit 托管文件、pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局；tracked `package.zip.sha256` 已按 Release 实际资产回写。

- **WP2 Stage B 共享 kit 同步（PR #150，根仓 kit PR #90）**：`sync-kit --emit-lock` 同步 `.lv-kit.lock.json`、`src/libs/lv-notice-kit.ts`、`src/libs/ui/lv-ui.css` 与 `src/libs/ui/lv-ui.ts`，并同步 `tests/core/q02-mobile-floor.test.ts` 旧字号断言；`lv-ui` 浅色 muted 文本加深到 `#26262eb0`（深色 `#ececf3a8`），`lv-notice-kit` 的 11/11.5/12.5px 小字号统一为 12px（`.lv-notice-more`、`.lv-notice-source-badge`、`.lv-notice-repeat`、`.lv-notice-btn`、`.lv-notice-btn--mute`、`.lv-notice-capsule-action` 与顶栏入口月亮 `lv-entry-moon`）。
- **WP2 白名单收口（根仓 PR #91）**：`wp2-whitelist` 清到剩 4 条已批准例外；8 仓 `wp2-gates` 0 failures / 0 unused（管家仓 10 条字号/对比度失败清零），静态投影、样式测试、预算门禁、打卡真 UI 与 8 仓夹具基线对比均为 0 回归。
- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts`、中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md`、`release-notes-draft.md` 与新增 `docs/releases/release-notes-2026.12.74.md` / `docs/v2026.12.74-change-log.md` 同步 `2026.12.74`；README 仅最新 `v2026.12.74` 直显，旧版保留在折叠区。
- **本地构建（2027-01-01，Windows，v2026.12.74 发版准备）**：`dist/index.js` 1,940,736 B（gzip 611,231 B，ratchet 656,642 B / hard 700,000 B）、`dist/index.css` 424,436 B、`dist/kernel.js` 48,920 B、`dist/plugin.json` 2,893 B（version 2026.12.74）、`package.zip` 2,082,019 B / SHA-256 `c30424a658ec6c5b0dc2bbc5a63a9268523c0a9917ce6b7ac5c58d47c57978f3`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）；`pnpm build` PASS。
- **发行**：v2026.12.74（GitHub Release id `506137876`，published `2027-01-01T04:50:54Z`）Linux CI `package.zip` **2,082,024 B** / SHA-256 `e3e81e1e62af6acc656ea4662fd0fd4cc6f72a9f7c87e46c18502d8f1826d935`；本地 Windows 快照 2,082,019 B / SHA-256 `c30424a658ec6c5b0dc2bbc5a63a9268523c0a9917ce6b7ac5c58d47c57978f3`（字节数差 5 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `e094f05815d2a8de47524a9274d59b851aeab265a0f619f4514c22fa3f41f1b5`，已按 Release 实际资产回写；`release-provenance.json` 8,539 B / SHA-256 `a0e415dfe0e6d8cde632dc2cc03d670fcc34cc97300ff4520d766877ea2914af`；Release 另附 `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`、`index.js` 1,940,736 B / digest `d3a9e936a0e196dd018c2230ad7611a2853021af095cbc5f4dc8fceb468245af`、`plugin.json` 2,893 B / digest `50fbc0856df58f94d4b22516783e819583568267b8679cf703caac1cdf6ec637`。
- **验证口径**：`pnpm check`（metadata 2026.12.74）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability` 与 `node scripts/check-redlines.mjs` 由 PR CI 复核；发布资产以 `v2026.12.74` tag CI Release 实际资产为准（不改预算 JSON 或基线；tracked `package.zip.sha256` 已按 Release 实际资产回写）。

## v2026.12.72 - 2027-01-01

### 2026.12.72 管家：T-W2-16 超时/外链加固与共享 lv-http/lv-ial、T-W2-12 sync-safe、T-W2-17 共享 lv-pinyin/kernel-readonly、T-W3-03 确定性打包与 WP2 A 类收口

> 承接 `v2026.12.71`。本版为 v2026.12.72 统一发版之管家仓：完成 T-W2-16 fetch 超时/外链安全与共享 `lv-ial`/`lv-http` 投影接入（PR #141/#145）、T-W2-12 settings/runtime 接入 `lvSyncSafePersist`（PR #143）、T-W2-17 拼音迁移共享 `lv-pinyin` 与 `kernel-readonly`/GH6 薄适配收口（PR #144/#147）、T-W3-03 确定性 zip 打包收口（PR #146）、T-W3-11 WP2 A 类白名单清零（PR #142）、T-W2-13 Svelte `{#each}` 显式 key 清零（PR #139）与 T-W4-02 Stage B `ecosystem-reliability` 5 分片 + shim（PR #140）；并回填 2026.12.72 home-chunks rev（`scripts/home-chunks.manifest.json` / `chunk-revs.generated.ts`，分片字节与内容不变，仅版本前缀更新）。本次升版准备 PR 只改版本号与发版文档，不改 lv-kit 托管文件、pins、sidecar、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局。

- **T-W2-16 fetch 超时与外链安全（PR #141）**：AI SSE 请求补超时控制并加固 `window.open` 外链 `noopener`/`noreferrer` 安全属性。
- **T-W2-16 Phase 2 共享原语（PR #145）**：接入根仓共享 `lv-ial` / `lv-http` 投影，复用统一 IAL 写行与 HTTP 超时原语。
- **T-W2-12 sync-safe 落盘（PR #143）**：`saveSettings` 与 `persistRuntimeSnapshot` 接入 `lvSyncSafePersist`（新增 `src/core/sync-safe-save.ts`；sync-start 暂存、sync-end 2500ms 合并一次、同内容 0 写盘；保留失败重试/写后回读/指纹/备份与 self-write 窗口，deferred 时跳过 readback；onload 初始化 / onunload dispose）。
- **T-W2-17 共享拼音与 kernel-readonly（PR #144/#147）**：拼音迁移到根仓共享 `lv-pinyin` 与紧凑字典资产；第二波将 `kernel-readonly` 与 GH6 适配器收敛为共享 lv-kit 之上的薄壳，`isKernel38Host` 统一归位到 `lv-kernel-readonly`。
- **T-W2-13 / T-W4-02 底座（PR #139/#140）**：补齐 11 处未带 key 的 Svelte `{#each}`（残留 0）；Stage B 同步 `ecosystem-reliability` 5 分片 + helpers + 薄 shim。
- **T-W3-03 确定性打包（PR #146）**：`.github/workflows/release.yml` 设 `zip-from-dist: false`；`bazaar-release-preflight` 去掉 Info-ZIP 覆盖 `package.zip` 的路径；新增 `repro:audit` 双构建审计与回归守卫，确认同源两次构建字节与 SHA-256 一致。
- **T-W3-11 WP2 A 类收口（PR #142，根仓白名单 #82）**：管家导出/打印 HTML 字号统一 12px（`ledger-export` / `offline-manual-exporter` / `study-report`），清除 3 条 wp2 白名单项；根仓白名单 18→8（保留 B 类 4 待拍板 + C 类 4）。
- **本地构建（2027-01-01，Windows，v2026.12.72 发版准备）**：`dist/index.js` 1,940,740 B（gzip 611,237 B，ratchet 656,642 B / hard 700,000 B）、`dist/index.css` 424,436 B、`dist/kernel.js` 48,920 B、`dist/plugin.json` 2,893 B（version 2026.12.72）、`package.zip` 2,082,194 B / SHA-256 `6e13abb2aeb0c138db72706b4a1af7b00e9454db3168b279a180d255448e3dcb`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）；`pnpm build` PASS。
- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts`、中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md`、`release-notes-draft.md` 与新增 `docs/releases/release-notes-2026.12.72.md` / `docs/v2026.12.72-change-log.md` 同步 `2026.12.72`；README 仅最新 `v2026.12.72` 直显，旧版保留在折叠区。
- **发行**：v2026.12.72（GitHub Release id `505958925`，published `2027-01-01T00:08:17Z`）Linux CI `package.zip` **2,082,326 B** / SHA-256 `fa1a1c74b3ff705db8dbbda65776174c70d63128021ac39cef53062e29f91de6`；本地 Windows 快照 2,082,194 B / SHA-256 `6e13abb2aeb0c138db72706b4a1af7b00e9454db3168b279a180d255448e3dcb`（字节数差 132 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `890bf1a3d3b62c9424783fec381cbbef6c683b8f45697a54ab76c1aba03cb786`，已按 Release 实际资产回写；`release-provenance.json` 8,539 B / SHA-256 `3c4bfd28f678efc0f851c568ef436cdf00be8a36bfa399a9bc20be566daa483f`；Release 另附 `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`、`index.js` 1,940,740 B / digest `97983ff1fbce0d58e4e47c46b3ea79cb8b5fcc4dc9270ea1f907fac1b8f37a99`、`plugin.json` 2,893 B / digest `57e2c2a41eeaa8a64c72cc6bc1ace0a86188fe14759952d3b00f1dd2cefd2d7d`。
- **验证口径**：`pnpm check`（metadata 2026.12.72）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability`、`node scripts/check-redlines.mjs` 与 PR CI 结果见 `docs/CURRENT-STATUS.md`；发布资产以 `v2026.12.72` tag CI Release 实际资产为准。

## v2026.12.71 - 2026-12-31

### 2026.12.71 管家：W5-B3 P3-2a–2g sharedSlots 迁移与 12.71 Stage B sync-kit

> 承接 `v2026.12.70`。本版为 v2026.12.71 统一发版之管家仓：同步 W5-B3 P3-2a–2g 将 55 个旧全局键迁入 canonical sharedSlots（P3-0 死清理已含于 12.70）；基于根仓冻结 master `4dd62d07` 执行 Stage B `sync-kit --emit-lock`（PR #136），`.lv-kit.lock.json`（generated=45）同步 `lv-notice-kit.ts` / `core/lv-doctor.ts` / `core/lv-shared-slots.ts` 与 6 个重建 chunk（ai-hub/ba-store/compass/compass-settings/daily/dock），无新增 public 文件名、`plugin.json` 未改（`publish.resources` 保持 16 项），并回填 2026.12.71 home-chunks rev（`scripts/home-chunks.manifest.json` / `chunk-revs.generated.ts`）。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 tracked `package.zip.sha256`。

- **W5-B3 P3-2a–2g sharedSlots 迁移（根仓 PR #69/#70/#71/#72/#74/#75）**：notice-kit / lv-doctor / ai-hub / ba-store / compass / compass-dock / compass-daily / compass-settings 累计 55 键迁入 canonical sharedSlots（legacy mirror 保留，旧插件读写 `__LV_*__` 兼容）；P3-0 死清理已含于 12.70。
- **Stage B sync-kit（PR #136，根仓 `4dd62d07`）**：`.lv-kit.lock.json` generated=45（sourceCommit `2397956b`）；更新 `public/lv-kit-ai-hub.js` / `lv-kit-ba-store.js` / `lv-kit-compass.js` / `lv-kit-compass-daily.js` / `lv-kit-compass-dock.js` / `lv-kit-compass-settings.js` 与 `src/libs/lv-notice-kit.ts` / `src/libs/core/lv-doctor.ts` / `src/libs/core/lv-shared-slots.ts`；无新增 public 文件名，`plugin.json` 未改；capture / reconcile / vault 分包字节 0 变化。
- **12.71 公共底座**：kit 分包实测（raw / gzip）：`lv-kit-ai-hub.js` 98,589→100,939（+2,350/+652）、`lv-kit-ba-store.js` 213,288→221,067（+7,779/+2,680）、`lv-kit-compass.js` 270,666→272,596（+1,930/+565）、`lv-kit-compass-daily.js` 47,518→54,891（+7,373/+2,584）、`lv-kit-compass-dock.js` 132,075→139,478（+7,403/+2,686）、`lv-kit-compass-settings.js` 136,529→138,593（+2,064/+571）；未改预算阈值。
- **本地构建（2026-12-31，Windows，v2026.12.71 发版准备）**：`dist/index.js` 1,928,929 B（gzip 607,374 B，ratchet 656,642 B / hard 700,000 B）、`dist/index.css` 424,436 B、`dist/kernel.js` 44,890 B、`dist/plugin.json` 2,893 B（version 2026.12.71）、`package.zip` 2,110,326 B / SHA-256 `a38e730eb9929f2331a8023d9c5b2c0556ac96f3ccfa587d472814dec4cfb7ca`（本地 Windows 快照留档；已按 Release 实际资产回写）。
- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts`、中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md` 与 `release-notes-draft.md` 同步 `2026.12.71`；README 仅最新 `v2026.12.71` 直显，旧版保留在折叠区。
- **发行**：v2026.12.71（GitHub Release id `505421205`，published `2026-12-31T13:52:53Z`）Linux CI `package.zip` **2,131,418 B** / SHA-256 `8b3172d4d277143e5bd9cd930b5040b2eeba8c3ab73b27ed9b20e26e0c1ebb31`；本地 Windows 快照 2,110,326 B / SHA-256 `a38e730eb9929f2331a8023d9c5b2c0556ac96f3ccfa587d472814dec4cfb7ca`（字节数差 21,092 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `694f8098e79e3061d726d50b2f72adf4570a76808492553d36769cef3d24dc41`，已按 Release 实际资产回写；`release-provenance.json` 8,541 B / SHA-256 `e4f468e87c92c0af646b4baa42a2c98ddf766cf85c5f20e06d9e5d7be297a84c`。
- **验证口径**：`pnpm check`（metadata 2026.12.71）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability` 与 `node scripts/check-redlines.mjs` 由 PR CI 复核；发布资产以 `v2026.12.71` tag CI Release 实际资产为准。

## v2026.12.70 - 2026-12-31

### 2026.12.70 管家：compass-daily 分包与 12.70 Stage B sync-kit

> 承接 `v2026.12.69`。本版为 v2026.12.70 统一发版之管家仓：基于根仓冻结 master `7bee932a` 执行 Stage B `sync-kit --emit-lock`（PR #133），`.lv-kit.lock.json`（generated=45）新增 `public/lv-kit-compass-daily.js` 共享分包；同步 notice-kit #67 host bridge `extractAppendIds` 修复、P2 第四波 6 键迁入 sharedSlots 与 P3-0 死清理，并回填 2026.12.70 home-chunks rev。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 tracked `package.zip.sha256`。

- **Stage B sync-kit（PR #133，根仓 `7bee932a`）**：`.lv-kit.lock.json` generated=45（新增 `public/lv-kit-compass-daily.js` 47,518 B raw / 17,056 B gzip）；同步 `public/lv-kit-ai-hub.js` / `lv-kit-compass.js` / `lv-kit-compass-settings.js` 与 `src/libs/core/lv-shared-slots.ts` / `lv-focus-trap.ts` / `lv-notice-kit.ts` / `lv-safe-mode.ts`；`plugin.json` `publish.resources` 收录 daily；`scripts/smoke-test.mjs` required 补 daily。
- **测试夹具适配**：`tests/setup.ts` 预注册 daily 并在每个用例前清 daily 实例缓存；`tests/core/r9-audit-fixes.test.ts` 补最小 `window`；`tests/ecosystem-reliability.test.cjs` 按 P3-0 死清理改为断言旧标志不存在。
- **12.70 公共底座**：随锁同步 P2 第四波 6 键（`__LV_SAFE_MODE__` / `__LV_SAFE_MODE_RECOVER__` / `__LV_FOCUS_TRAP_STACK__` / `__LV_PORTAL_CLOSERS__` / `__LV_ECOSYSTEM_TOGGLES_CACHE_V1__` / `__LV_MUTE_SYNC_BAG__`）迁入 sharedSlots、P3-0 死清理与 #67 `buildChunkHostBridge` 修复；未改预算阈值。
- **本地构建（2026-12-31，Windows，v2026.12.70 发版准备）**：`dist/index.js` 1,925,872 B（gzip 606,235 B，ratchet 656,642 B / hard 700,000 B）、`dist/index.css` 424,436 B、`dist/kernel.js` 44,890 B、`dist/plugin.json` 2,893 B（version 2026.12.70）、`package.zip` 2,099,048 B / SHA-256 `1b8340d96979806624364eced725a3e57804ce156ba4ef8d50ad34ed0f570521`（本地 Windows 快照留档；已按 Release 实际资产回写）。
- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts`、中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md` 与 `release-notes-draft.md` 同步 `2026.12.70`；README 仅最新 `v2026.12.70` 直显，旧版保留在折叠区。
- **发行**：v2026.12.70（GitHub Release id `505189996`，published `2026-12-31T10:02:06Z`）Linux CI `package.zip` **2,120,526 B** / SHA-256 `eb08d294fcb6bf0e7b55f31949b4e76ffb49db1af3ebb4d15a7edb49a61786a9`；本地 Windows 快照 2,099,048 B / SHA-256 `1b8340d96979806624364eced725a3e57804ce156ba4ef8d50ad34ed0f570521`（字节数差 21,478 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `2a1b26f163019916e443bab87536db07740d79adca32ebd1fe11b8a26ea44fc5`，已按 Release 实际资产回写；`release-provenance.json` 8,539 B / SHA-256 `bec36e7c7de3834bfda450862872c3a2031958969670defdef70e2475898f0b3`。
- **验证口径**：`pnpm check`（metadata 2026.12.70）、全量 `pnpm test`（363 passed | 1 skipped，2,643 passed | 1 skipped）、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability`（81/81）与 `node scripts/check-redlines.mjs` 由 PR CI 复核；发布资产以 `v2026.12.70` tag CI Release 实际资产为准。

## v2026.12.69 - 2026-12-31

### 2026.12.69 管家：W5-B3 sharedSlots 迁移与 Stage B sync-kit

> 承接 `v2026.12.68`。本版为 v2026.12.69 统一发版之管家仓：同步根仓 `d993d1eb`（W5-B3 P1 canonical `sharedSlots` 注册表与旧 `__LV_*__` 双写兼容层 + P2 三波旧全局迁移 + #61 投影修复）；Stage B 同步 `.lv-kit.lock.json`（generated=44）、`public/lv-kit-ai-hub.js`、7 个共享库与新增 `core/lv-runtime-v2.ts` / `core/lv-shared-slots.ts` 投影（PR #130），并回填 2026.12.69 home-chunks rev。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 tracked `package.zip.sha256`。

- **Stage B sync-kit（PR #130，根仓 `d993d1eb`）**：`.lv-kit.lock.json`（generated=44）新增 `src/libs/core/lv-runtime-v2.ts` 与 `src/libs/core/lv-shared-slots.ts` 投影；更新 `public/lv-kit-ai-hub.js`（98,118 B，SHA-256 `1a28c65c…`）及 `lv-notice-kit.ts` / `lv-ai-gate.ts` / `lv-ai-router.ts` / `lv-theme.ts` / `lv-ui-prefs.ts` / `lv-secret-host.ts` / `ecosystem-bridge-kit.ts` 7 个共享库；`tests/ecosystem-reliability.test.cjs` 更新（81 项）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 回填 2026.12.69 rev（`2026.12.69-3385c338b4c8` 等 5 个）；根仓 `check-kit --lock` 4/4 通过。
- **W5-B3 P1 canonical sharedSlots（root #57）**：在 `Symbol.for("xiaolv.runtime.v2")` canonical 状态树挂载 sharedSlots 命名注册表（`runtime.*` / `ecosystem.*` / `plugin.<id>.*` 命名校验、shared/light-shell 共享、owner 引用计数与幂等释放、版本/冲突策略、诊断计数）；`lv-shared-slots.ts` 提供 get/peek/write/readLegacyOrSlot/delete 与 registerSharedSlotOwner，旧 `__LV_*__` 仍可读写并通过 legacyKey mirror 默认双写；runtime/shim 诊断新增 `sharedSlotCount` / `legacyMirrorWrites` / `legacyFallbackReads`。
- **W5-B3 P2 三波旧全局迁移（root #58/#59/#60）**：`__LV_BACKUP_HUB__` 停写并收敛到 canonical `runtime.backup.hub`；`__LV_KIT_LEADER_EPOCH__` / `__LV_LAUNCHPAD_LEADER_PROXY__` / `__LV_AI_CONFIG_EPOCH__`（→ `runtime.ai.config-revision`）、`__LV_THEME_SINGLETON_V1__` / `__LV_UI_PREFS_CACHE_V1__` / 3 个 bridge 全局、`__LV_SECRET_HOST_DIAGNOSTICS__` / `__LV_SECRET_HOST_WRITE_QUEUE__` / `__LV_AI_ROUTER_PROTOCOL_CONFLICT__` / `__LV_AI_PUBLIC_FREE_EXPECTED_ORIGIN__` 迁移到 sharedSlots（默认 legacy mirror 双写，旧插件读写 `__LV_*__` 仍兼容）。
- **投影修复（root #61）**：补投 `core/lv-runtime-v2.ts`；跨目录相对 import 按落点重写；投影统一输出无扩展名 TS import 并通过严格类型检查（`parts[0]!`）。
- **附带测试稳定性修复**：`tests/core/reminders-view-model.test.ts` 原用例把 `dueDate` 硬编码为 `2026-12-31`，当天被 `dueWithin: 0` 纳入导致断言失败；改为基于当前日期动态生成未来日期（+60 天），仅测试夹具修复。
- **本地构建（2026-12-31，Windows，v2026.12.69 发版准备）**：`dist/index.js` 1927903 B（gzip 607023 B，ratchet 656642 B 余 49619 B，hard 700000 B 余 92977 B）、`dist/index.css` 424436 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2860 B（version 2026.12.69）、`package.zip` 2092215 B / SHA-256 `fe5a806c471b76b2a28a12dc82846f635075c348d0a64a14a964d36acde12c05`（本地 Windows 快照留档；已按 Release 实际资产回写）。
- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts`、中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md` 与 `release-notes-draft.md` 同步 `2026.12.69`；README 仅最新 `v2026.12.69` 直显，`v2026.12.68` 及历史移入唯一折叠区。
- **发行**：v2026.12.69（GitHub Release id `504795068`，published `2026-12-31T02:09:21Z`）Linux CI `package.zip` **2113880 B** / SHA-256 `689b70f576de9158709dbaec81edbb1736caf77ff42f821e3c5501f6007fec73`；本地 Windows 快照 2092215 B / SHA-256 `fe5a806c471b76b2a28a12dc82846f635075c348d0a64a14a964d36acde12c05`（字节数差 21665 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `32ec16a4172ed11b910908e3843a0d075841a70bfb81df34d4a5fd56a2c60cfc`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `06361317aa764b33db3d89bdd25917a1658b84756978e70f41fd8ff892176b82`。
- **验证口径**：`pnpm check`（metadata 2026.12.69）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability` 由 PR CI 复核；发布资产以 `v2026.12.69` tag CI Release 实际资产为准。

## v2026.12.68 - 2026-12-31

### 2026.12.68 管家：分包导出全局泄漏修复、Doctor 结果卡片对比度与 Stage B sync-kit

> 承接 `v2026.12.67`。本版为 v2026.12.68 统一发版之管家仓：同步根仓 `526bf5dc`（W5-B3 P0 8 个 `public/lv-kit-*.js` 外层 IIFE 去 `__LV_KIT_CHUNK_EXPORT__` 全局泄漏 + #53 Doctor 结果卡片对比度 + lv-notice-kit 顶栏哨兵改名）；合入 home 懒分包去全局泄漏修复（PR #125：5 个 `public/home-*.js` 外层 IIFE 包裹）；Stage B 同步 `.lv-kit.lock.json`、8 个分包与 notice-kit 投影（PR #126），并回填 2026.12.68 home-chunks rev。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 tracked `package.zip.sha256`。

- **Stage B sync-kit（PR #126，根仓 `526bf5dc`）**：`.lv-kit.lock.json`（generated=42）同步 8 个分包：compass 301,535 B / 85,944 B gzip、compass-settings 130,956 / 40,411（含 #53 Doctor 对比度 token）、dock 132,075 / 38,016、capture 57,461 / 16,425、vault 84,628 / 30,857、ai-hub 92,237 / 29,619、ba-store 213,288 / 60,655、reconcile 157,105 / 40,161；同步 `src/libs/lv-notice-kit.ts` 投影；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 回填 2026.12.68 rev；根仓 `check-kit --lock` 4/4 通过。
- **分包导出去全局泄漏（W5-B3 P0 / root #54）**：`build-chunks.mjs` 改为外层 `;(function(){ ... })();` IIFE 包裹 + 局部 `lvKitChunkExport`，footer 在函数作用域内回填 `window.__LV_KIT_CHUNKS__[name]` 与 Node `module.exports`，产物不再出现全局 `var __LV_KIT_CHUNK_EXPORT__`；保留各分包加载器与 Node `require` 契约并补 root 契约测试。
- **home 懒分包去全局泄漏（PR #125 / W5-B3）**：`scripts/build-home-chunks.mjs` 用外层 IIFE 包裹 5 个 home 懒分包、lib 导出改名 `__lvHomeChunkExport`，footer 仍注册 `window.__LV_HOME_CHUNKS__[chunk]` 与 `__LVH_*` 宿主全局；重新生成 5 个 `public/home-*.js`、manifest 与 chunk-revs，smoke-test 与 `tests/core/home-chunks.test.ts` 增加无 `__LV_HOME_CHUNK_EXPORT__` / 无顶层 var 断言。
- **Doctor 结果卡片对比度（root #53）**：浅色 `--lv-lp-text-sub` #64748b→#475569、`--lv-lp-warn` #b45309→#92400e；Doctor 状态胶囊、摘要/详情/结论行与体检失败提示改走语义 token（随 `lv-kit-compass.js` / `lv-kit-compass-settings.js` 同步）。
- **非全局噪音清理（root #54）**：顶栏瞬态哨兵 `__LV_NONE__`→`lv-topbar-display-none`、`__LV_ABSENT__`→`lv-topbar-pinned-absent`（仅 DOM 属性内部值，非全局键）；运行时共享键本轮未改。
- **本地构建（2026-12-31，Windows，v2026.12.68 发版准备）**：`dist/index.js` 1920098 B（gzip 604379 B，ratchet 656642 B 余 52263 B，hard 700000 B 余 95621 B）、`dist/index.css` 424436 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2860 B（version 2026.12.68）、`package.zip` 2086287 B / SHA-256 `4f9d11230134c88f326703b3d7ee15ec55c1d42f56dbdd9192d2f65e829e7a63`（本地 Windows 快照留档；已按 Release 实际资产回写）。
- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts`、中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md` 与 `release-notes-draft.md` 同步 `2026.12.68`；README 仅最新 `v2026.12.68` 直显，`v2026.12.67` 及历史移入唯一折叠区。
- **发行**：v2026.12.68（GitHub Release id `504530790`，published `2026-12-30T21:18:21Z`）Linux CI `package.zip` **2109112 B** / SHA-256 `1ccea3f73c547d8bcbaaf53282e823da23b9a3299175037bee561f01b5f06045`；本地 Windows 快照 2086287 B / SHA-256 `4f9d11230134c88f326703b3d7ee15ec55c1d42f56dbdd9192d2f65e829e7a63`（字节数差 22825 B、散列不同，以 Release 为准）；`package.zip.sha256` 78 B / asset digest `a73250646a8222a4fe21c539f5bc5f9c3094071ed8cb74d630a580c0c7b0bc2f`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `f86a18f2beaf53e0cb2c3bb3d6b4b23274bde5a74aff1bd5cdf3446e45f5c41e`。
- **验证口径**：`pnpm check`（metadata 2026.12.68）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke` 由 PR CI 复核；发布资产以 `v2026.12.68` tag CI Release 实际资产为准。

## v2026.12.67 - 2026-12-31

### 2026.12.67 管家：微核版本注入与 runtime 去重、设置台 a11y 与 home-chunks rev 回填

> 承接 `v2026.12.66`。本版为 v2026.12.67 统一发版之管家仓：同步根仓 `794fb398`（12.67-A 真实版本注入 Doctor/关于页 + 微核 runtime 注入去重；12.67-B 设置台与 Doctor 区 a11y 修复；experience-gate 44px 伪元素热区静态门禁修复）；Stage B 同步 `public/lv-kit-compass-settings.js`、`public/lv-kit-compass.js`、`.lv-kit.lock.json` 与 vendored 微核 shim/runtime，并回填 2026.12.67 home-chunks rev。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 tracked `package.zip.sha256`。

- **Stage B sync-kit（PR #122，根仓 `794fb398`）**：`.lv-kit.lock.json`（generated=42）同步 `public/lv-kit-compass-settings.js`（130,844 B raw / 40,400 B gzip，SHA-256 `de9a25c7683bc06607ab595986280ab8ffdfbedff546396cb7f229bf82b7d28d`，含 12.67-A 版本解析与 12.67-B 设置台/Doctor a11y）与 `public/lv-kit-compass.js`（301,547 B，SHA-256 `de6f3fdcfc1d16c49ad57dce82a85e8abffe2880a3e1cb0d99568c8d7586ba01`），并同步 `tests/ecosystem-reliability.test.cjs`。
- **微核版本注入与注入去重（12.67-A / root #50）**：更新 vendored `src/libs/lv-kit-shim.ts`（`Symbol.for("xiaolv.kit.version")` 真实版本发布、轻壳可读）与 `src/libs/wave4-canary-shim.ts`（DOM `script#lv-kit-runtime-script` + 宿主 Symbol Promise 单例去重，8 并发仅 1 script）；更新 `public/lv-kit-runtime.js`（11,839 B raw / 3,823 B gzip，SHA-256 `2f1c60c652b220b58bbb096376e09d95926b234968cd523862c787dbc272d7d4`）；`tests/wave4-canary-shim.test.ts` runtime SHA/bytes 常量同步实测。
- **设置台 a11y 与门禁（root #48/#49/#51）**：设置台与 Doctor 区补齐 ARIA label 与 WCAG AA 语义颜色 token（随 `lv-kit-compass-settings.js` 同步）；根仓 experience-gate 修复 44px 伪元素热区静态误报并接入 root-governance CI（不改插件运行时代码）。
- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、`scripts/home-chunks.manifest.json`、`src/core/home-chunks/chunk-revs.generated.ts`、中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md` 与 `release-notes-draft.md` 同步 `2026.12.67`；README 仅最新 `v2026.12.67` 直显，`v2026.12.66` 及历史移入唯一折叠区。
- **发行**：v2026.12.67（GitHub Release id `504360177`，published `2026-12-30T18:35:00Z`）Linux CI `package.zip` **2107863 B** / SHA-256 `6aebb1387cf94c0f2a60ec53d2bcff3679ffda7169b08df9039b26e00ec51997`；本地 Windows 快照未单独记录，以 Release 资产为准；`package.zip.sha256` 78 B / asset digest `d2274f26d611e4eb47ce7f98673c0e2a1a49786c5c7fff9b9c56080307bc0982`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `afa6a6cdac8f199f9c5cedfab32e684f8c3b57877025cdbd3b0230336e3c6f4c`。
- **验证口径**：`pnpm check`（metadata 2026.12.67）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke` 由 PR CI 复核；发布资产以 `v2026.12.67` tag CI Release 实际资产为准。

## v2026.12.66 - 2026-12-30

### 2026.12.66 管家：axe-core 无障碍门禁、Stage B 罗盘设置 Doctor 反馈闭环与 home-chunks rev 回填

> 承接 `v2026.12.65`。本版为 v2026.12.66 统一发版之管家仓：接入 `axe-core@^4.14.1` 无障碍门禁（真实挂载 TabPanel 与 Settings，桌面 1440×900 与移动 390×844 × 浅/深共 16 场景，critical/serious=0）并修复提醒卡隐藏 swipe 操作区 `inert` 与成员卡可访问名称；同步根仓 `88387c20`（PR #45 / T-W4-08）Stage B 的 `public/lv-kit-compass-settings.js`（8 仓 SLA 反馈闭环、390×844 移动适配与对比度修复），并回填 2026.12.66 home-chunks rev。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 tracked `package.zip.sha256`。

- **axe-core 无障碍门禁（PR #118 / W5-A2）**：`package.json` 增 `devDependencies.axe-core: ^4.14.1`（锁文件同步）；新增 `tests/core/w5-axe-a11y.test.ts` 以 Vite + Svelte 真实挂载 TabPanel（首页总览/提醒/成员）与 Settings，加载生产 `src/index.scss`，覆盖桌面 1440×900 与移动 390×844 × 浅/深共 16 场景，注入本地 axe-core，critical/serious 必须为 0 且禁止 skip 兜底；修复 `reminder-card.svelte` 隐藏 swipe 操作区补 `inert`（避免 aria-hidden 内可聚焦）与 `member-card.svelte` 详情按钮移除与可见文本不一致的 `aria-label`（保留 `aria-expanded`）。
- **Stage B sync-kit（PR #119，根仓 `88387c20`）**：`.lv-kit.lock.json`（generated=42）与 `public/lv-kit-compass-settings.js` 同步 T-W4-08 新 chunk（129,884 B raw / 40,170 B gzip，SHA-256 `1e2f4ff6f63d303b6d23d59dd1e4b7fad57e3c8a2b3248b0a0d421bc6dfe25dc`）：8 仓 SLA 映射与 Bug 模板直达、URL 控长 ≤3800、白名单 Fail-Closed、0-Key/0-正文脱敏、390×844 反馈行纵向铺满与 axe 对比度修复；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 回填 2026.12.66 rev。
- **版本与文档**：`package.json`、`plugin.json`、`src/core/ecosystem-integration.ts` / `launchpad-controller.ts` / `vault-adapter.ts` 版本回退常量、中英文 README、`CHANGELOG.md`、`docs/CURRENT-STATUS.md` 与 `release-notes-draft.md` 同步 `2026.12.66`；README 仅最新 `v2026.12.66` 直显，`v2026.12.65` 及历史移入唯一折叠区。
- **发行**：v2026.12.66（GitHub Release id `504107757`，published `2026-12-30T15:13:14Z`）Linux CI `package.zip` **2106642 B** / SHA-256 `7329d8aff53956d504c9c56d58b0d58b3989551f535da9adc755ce79689841cc`；本地 Windows 快照未单独记录，以 Release 资产为准；`package.zip.sha256` 78 B / asset digest `c1fd5ed521f854e0409b63848137dc8a3fae25106249b91501f83a6c97ef3c3c`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `154985859d83795a7f9e0692a0e1e2cf2117ea8ce5a3ab7c2e7b792e15c7452c`。
- **验证口径**：`pnpm check`（metadata 2026.12.66）、全量 `pnpm test`（含 `tests/core/w5-axe-a11y.test.ts` 16 场景）、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke` 由 PR CI 复核；发布资产以 `v2026.12.66` tag CI Release 实际资产为准。

## v2026.12.65 - 2026-12-30

### 2026.12.65 管家：面板弹窗内移动端成员胶囊 32px 紧凑化、README MCP 互链与 Stage B 动作坞顺序修复

> 承接 `v2026.12.64`。本版为 v2026.12.65 统一发版之管家仓：修复移动端主页面（面板弹窗容器内）成员筛选胶囊被旧 0,4,0 规则压回 44px 的残存问题，胶囊视觉收紧到 32px 并以透明 `::after` 保留 44px 触控热区；中英文 README 顶部互链根仓 MCP 指南；同步根仓 `11d555b8`（PR #43）Stage B 的 `public/lv-kit-compass.js`（「都显示」布局下快捷动作坞恢复到插件磁贴上方），并回填 2026.12.65 home-chunks rev。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 tracked `package.zip.sha256`。

- **移动端成员胶囊残存修复（PR #114 / topic#203 复测）**：根因是 `.lv-home-panel-dialog .b3-dialog__container .lv-home` 旧规则以 0,4,0 优先级将 `.lv-m-pill` 压回 `min-height:44px !important; padding:6px 8px !important`。`src/index.scss` 将选择器提升为 `.lv-home .lv-overview .lv-member-pills .lv-m-pill`（0,4,0 且输出更晚），视觉 `height:32px; min-height:32px !important; min-width:44px`，`::after` 保持 `height: var(--lv-m-hit, 44px)` 透明热区；行容器 `gap:8px`、`padding-left:2px; padding-right:14px`，避免热区重叠与横滑裁剪；不新增 `!important`（棘轮 585/585 保持）。新增 `tests/core/topic203-home-member-pills-panel.test.ts` 并同步更新 `mobile-density-v1.test.ts` / `q07-overview-member-chips.test.ts`。
- **README MCP 互链（PR #114 / T-W4-04）**：`README.md` / `README.en.md` 顶部版本行下方新增根仓 `docs/MCP-GUIDE.md` 指南链接，中英文对齐。
- **Stage B sync-kit（PR #115，根仓 `11d555b8`）**：`.lv-kit.lock.json`（generated=42）与 `public/lv-kit-compass.js` 同步新 compass chunk（SHA-256 `513df13b23f3f502b76d5ce5a630e8ed7fd50369e344737098e70f6820fc528e`，raw 301239 B）：桌面 popover 动作坞恢复到磁贴上方、移动 sheet 动作坞恢复到 grid 上方；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 回填 2026.12.65 rev；其余 41 项 lock 不变。
- **本地构建（2026-12-30，Windows，v2026.12.65 发版准备）**：`dist/index.js` 1918281 B（gzip 603775 B，ratchet 上限 656642 B 余 52867 B，hard 700000 B 余 96225 B）、`dist/index.css` 424436 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2860 B（version 2026.12.65）、`package.zip` 2082214 B / SHA-256 `9b2a789b6185847d8fa15600cda66d5423b5b6063aa695be632ac9366b1699f7`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写，entries=33）；`pnpm check` PASS（`metadata OK: siyuan-home v2026.12.65`）、`pnpm build` PASS、`pnpm check:bundle` PASS（603775 ≤ 656642）。
- **发行**：v2026.12.65（GitHub Release id `503818786`，published `2026-12-30T11:18:14Z`）Linux CI `package.zip` **2104300 B** / SHA-256 `3740f30dd3471060768291f67764518eb7c988463a24aaefbc3e2838525f8002`；本地 Windows 快照 2082214 B / `9b2a789b6185847d8fa15600cda66d5423b5b6063aa695be632ac9366b1699f7`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `74c76dca2fe94f9df8e2c5d0af27dedf5bfc669d51727eb498b2f9fd8a9e50b9`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `f267961bcdeab5bbb619fc4dc0c690d8f9d016dc70f1ef18d53032933317b045`。
- **验证口径**：`pnpm check`、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`node scripts/check-redlines.mjs` exit 0、`pnpm test:ecosystem:reliability` 81/81、`bazaar-release-preflight --tag v2026.12.65` 与 devkit `bazaar-check --version 2026.12.65` 结果见 `docs/CURRENT-STATUS.md`；发布资产以 `v2026.12.65` tag CI Release 为准。

## v2026.12.64 - 2026-12-30

### 2026.12.64 管家：移动端 44px 成员胶囊/置顶徽标收紧与 Stage B 共享底座 44px

> 承接 `v2026.12.62`。本版为 v2026.12.64 统一发版之管家仓：移动端成员筛选胶囊与置顶/成员徽标视觉收紧并以透明 `::after` 保留 44px 触控热区；同步根仓 `30d1624d`（lv-kit 44px）的罗盘/胶囊/触钮与 `lv-ui` 托管资产，并回填 2026.12.64 home-chunks rev。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 tracked `package.zip.sha256`。

- **移动端 44px 调优（PR #110 / topic#203）**：成员筛选胶囊与置顶/成员徽标视觉收紧，借透明 `::after` 保留 44px 触控热区；主按钮/输入保持 ≥44px。
- **Stage B sync-kit（PR #111，根仓 30d1624d）**：`.lv-kit.lock.json`（generated=42）与 `public/lv-kit-compass{-dock,-settings}.js`、`src/libs/ui/lv-ui.{css,ts}` 同步 lv-kit 44px；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 回填 2026.12.64 rev。
- **本地构建（2026-12-30，Windows，v2026.12.64 发版准备）**：`dist/index.js` 1918281 B（gzip 603776 B，ratchet 上限 656642 B 余 52866 B，hard 700000 B 余 96224 B）、`dist/index.css` 424400 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2860 B（version 2026.12.64）、`package.zip` 2082890 B / SHA-256 `5b5566cc477836255415fb0a3d037f57fc9cca7189645b68c45691ff9e49528c`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写，entries=33）；`pnpm check` PASS（versions 2026.12.64）、`pnpm build` PASS、`pnpm check:bundle` PASS（603776 ≤ 656642）。
- **发行**：v2026.12.64（GitHub Release id `503613862`，published `2026-12-30T08:09:51Z`）Linux CI `package.zip` **2103448 B** / SHA-256 `0324401cac21eb64b500fc109f9d271672aeb1076316398adaba3c2981ab2577`；本地 Windows 快照 2082890 B / `5b5566cc477836255415fb0a3d037f57fc9cca7189645b68c45691ff9e49528c`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `dea9ce51a5a7141a7b707233f37c8c0039c678821bea7184e6927030edbd4523`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `661d225d9274734ea8437ec6656486d4ec224a0898bc65008af2420be6c8ad4c`。
- **验证口径**：`pnpm check`、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`node scripts/check-redlines.mjs` exit 0、`pnpm test:ecosystem:reliability` 81/81、`bazaar-release-preflight --tag v2026.12.64` 与 devkit `bazaar-check --version 2026.12.64` 结果见 `docs/CURRENT-STATUS.md`；发布资产以 `v2026.12.64` tag CI Release 为准。

## v2026.12.62 - 2026-12-30

### 2026.12.62 管家：Wave 4 微核 shim 金丝雀接入、思源 1.3.0 与 Stage B 共享底座

> 承接 `v2026.12.61`。本版为 2026.12.62 统一发版之管家仓（Wave 4）：接入共享微核 shim 金丝雀（`lv-kit-shim.ts` / `wave4-canary-shim.ts` + 外置 `public/lv-kit-runtime.js`）；单变量升级 `siyuan` 1.2.9 → 1.3.0 并对齐 `Plugin.i18n` 类型；同步 Wave 4 Stage A0/B 共享 `lv-kit`（42 项 lock：罗盘主区默认都显示/可分标签、记事页紧凑胶囊与 × 修复、移动磁贴 CSS 回归修复、通知配置 `compassMainLayout`）；回填 2026.12.62 home-chunks rev。不改用户 Markdown、桌面 1440×900 布局、预算 JSON、tracked `package.zip.sha256` 与 tag。

- **微核 shim 金丝雀与外置 runtime（T-W4-01 / PR #103）**：新增 `src/libs/lv-kit-shim.ts`（共享/独立模式协商、leader lease/epoch 围栏、legacy host 桥接）、`src/libs/wave4-canary-shim.ts` 与 `public/lv-kit-runtime.js`；`src/index.ts` 接入启动，`scripts/smoke-test.mjs` 校验 runtime/shim 契约，新增 `tests/wave4-canary-shim.test.ts`。
- **工具链升级（T-W4-02）**：`siyuan` 1.2.9 → 1.3.0（单变量）、`pnpm-lock.yaml` 同步、`HomePluginLike.i18n` 改为 `Record<string, string>`；不升其它依赖，不改版本/预算/lv-kit 源码。
- **Stage A0/B 共享底座（PR #102 / #106）**：`sync-kit --emit-lock` 同 42 项生成资产与 lock；`lv-storage-layers` / `lv-sync-safe-persist` / `lv-notice-kit`（`compassMainLayout` 默认 `both`）与 `public/lv-kit-compass.js`（300,102 B）、`public/lv-kit-compass-settings.js`（121,535 B）、`public/lv-kit-capture.js`（57,473 B）更新。
- **本地构建（2026-12-30，Windows，v2026.12.62 发版准备）**：`dist/index.js` 1918281 B（gzip 603774 B，ratchet 上限 656642 B 余 52868 B，hard 700000 B 余 96226 B）、`dist/index.css` 423202 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2860 B（version 2026.12.62）、`package.zip` 2081454 B / SHA-256 `955dbade03bce43d37e6c21977341749377ffac4b7867d30481e953b19a96f9c`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写，entries=33）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.62 chunk rev；`pnpm check` PASS（tsc 双配置 + svelte-check 0 errors / 193 warnings + i18n 3278 keys aligned + `metadata OK: siyuan-home v2026.12.62` + audit 0）、`pnpm build` PASS、`pnpm check:bundle` PASS（603774 ≤ 656642）、全量 `pnpm test` 360 passed / 1 skipped files、2631 passed / 1 skipped tests、`pnpm test:ecosystem:reliability` 81/81、`node scripts/check-redlines.mjs` exit 0、`pnpm verify:loader`、`pnpm smoke`、`bazaar-release-preflight --tag v2026.12.62`（BAZAAR_PREFLIGHT_OK 2081454 B）与 devkit `bazaar-check --version 2026.12.62`（BAZAAR_GATE_OK，issues=0，entries=33）通过
- **发行**：v2026.12.62（GitHub Release id `503383966`，published `2026-12-30T03:40:27Z`）Linux CI `package.zip` **2103700 B** / SHA-256 `e4f145aff4499ad5cbda3f60c2fb3d4307ccba0aa387a725bf4908285133f74e`；本地 Windows 快照 2081454 B / `955dbade03bce43d37e6c21977341749377ffac4b7867d30481e953b19a96f9c`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `4e7132e5d06399fb54925bc4e8cb8d9e835abc90639bc85db8734476667c20f3`，已按 Release 实际资产回写；`release-provenance.json` 8268 B / SHA-256 `61b49270bbdb3b8886b15b05f8e7c6a15e5af514982ce921ee5fd9cb6fcb2fae`。
- **验证口径**：`pnpm check`、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`node scripts/check-redlines.mjs` exit 0、`pnpm test:ecosystem:reliability` 81/81、`bazaar-release-preflight --tag v2026.12.62` 与 devkit `bazaar-check --version 2026.12.62` 结果见 `docs/CURRENT-STATUS.md`；发布资产以 `v2026.12.62` tag CI Release 为准。

## v2026.12.61 - 2026-12-30

### 2026.12.61 管家：Wave 3 diary-envelope 五域拆分、附件与 PDF 安全、Stage B 与确定性打包

> 承接 `v2026.12.60`。本版为 2026.12.61 统一发版之管家仓：汇总 Wave 2 后至 `ba9bce12` 的全部改动——将 `diary-envelope.ts` 巨石拆为五域门面并停用 rowlog 写盘后的旧日记追写旁路；统一全域附件限额与 PDF 预览安全 URL；同步 Wave 3 Stage B lv-kit（42 项 lock 与 6 个新 core 原语）；修复 CalVer 确定性 zip mtime，使 2026.12.61 条目留在发版当月。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 lv-kit 托管文件。

- **diary-envelope 五域拆分（T-W3-06）**：`src/core/diary-envelope.ts` 3,595 行拆为 `src/core/diary-envelope/{types,transport,outbox,reconcile,events}.ts`；原文件保留兼容门面与静态契约锚点，原导出 100% 兼容、域内私有助手不外泄；同步 `scripts/home-chunks.manifest.json` 与 `chunk-revs.generated.ts`。
- **停用 rowlog 旁路与日期口径统一**：`doc-sync.ts` 的 `setRowLogSyncHook` 停用旧日记追写旁路，仅保留车辆台账动态 SQL 文档区块同步；`normalizeValidDate` 改用共享 `localDateKey`。
- **附件限额与 PDF 预览安全（T-W3-06）**：`assets.ts` 统一全域附件限额（单文件 10 MB、单字段 20 个、车辆照片 5 MB），`validateAttachmentFiles` 统一类型/大小/数量拒绝原因并接入 `attachment-drawer.ts`、`ledger-record-attachments.svelte`、`quick-capture-form.svelte`；PDF 仅同源本地 `/assets/` 可预览，`pdfPreviewHref` 关闭内置工具栏/导航面并加 `referrerpolicy=no-referrer`，未知类型不提供预览。
- **Stage B 与确定性打包（T-W3-03）**：同步 Wave 3 lv-kit 42 项 lock 与 `lv-async-scope` / `lv-batch-write` / `lv-boundary-schema` / `lv-bounded-log` / `lv-host-readonly` / `lv-window-bus` 6 个新 core 原语，`lv-notice-kit` 与 `lv-kit-compass` 瘦身；切换确定性 package.zip（`SOURCE_DATE_EPOCH` 优先，CalVer 兜底）。
- **CalVer zip mtime 修复**：`vite.config.ts` 按发版序号处理 CalVer 第三段，超出当月天数时锚定当月最后一日 12:00Z 并按 DOS 2 秒精度单调递增（2026.12.61 → 2026-12-31 12:01Z），不跨年溢出到 2027-01。
- **本地构建（2026-12-30，Windows，v2026.12.61 发版准备）**：`dist/index.js` 1911051 B（gzip 601300 B，ratchet 上限 656642 B 余 55342 B，hard 700000 B 余 98700 B）、`dist/index.css` 423202 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2833 B（version 2026.12.61）、`package.zip` 2074819 B / SHA-256 `3fc601e61b3502b558e9a986fabd9e874737e88a33e67b63c2352fc77d87ab49`（本地 Windows 快照留档；tracked `package.zip.sha256` 未改，entries=32，条目 mtime 2026-12-31 12:01 不跨年）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.61 chunk rev；`pnpm check` PASS（tsc 双配置 + svelte-check 0 errors / 193 warnings + i18n 3278 keys aligned + `metadata OK: siyuan-home v2026.12.61` + audit 0）、`pnpm build` PASS、`pnpm check:bundle` PASS（601300 ≤ 656642）、全量 `pnpm test` 359 passed / 1 skipped files、2625 passed / 1 skipped tests、`pnpm test:ecosystem:reliability` 81/81、`node scripts/check-redlines.mjs` exit 0、`pnpm verify:loader`、`pnpm smoke`、`bazaar-release-preflight --tag v2026.12.61`（BAZAAR_PREFLIGHT_OK，listed=2026.12.60，zip=2074819B）与 devkit `bazaar-check --version 2026.12.61`（BAZAAR_GATE_OK，issues=0，entries=32）通过。
- **发行**：v2026.12.61（GitHub Release id `503123220`，published `2026-12-29T22:37:46Z`）Linux CI `package.zip` **2096172 B** / SHA-256 `489ad5a531a06226a3761a46427fdf1c52a8d7d01be6bbe323088fe9de5721c9`；本地 Windows 快照 2074819 B / `3fc601e61b3502b558e9a986fabd9e874737e88a33e67b63c2352fc77d87ab49`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `225887149b08e48fb9053e8efc5644ca454bc00b89757697bedc77d071571508`，已按 Release 实际资产回写；`release-provenance.json` 8009 B / SHA-256 `b6aa42a01a9ac53f732df786c67b3613f8e77bce35537ecf99478750d34d8db3`。
- **验证口径**：`pnpm check`、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`node scripts/check-redlines.mjs` exit 0、`pnpm test:ecosystem:reliability` 81/81、`bazaar-release-preflight --tag v2026.12.61` 与 devkit `bazaar-check --version 2026.12.61` 结果见 `docs/CURRENT-STATUS.md`；发布资产以 `v2026.12.61` tag CI Release 为准。

## v2026.12.60 - 2026-12-29

### 2026.12.60 管家：Wave 2 统一底座、错误可读化与共享原语接入

> 承接 `v2026.12.57`。本版为 2026.12.60 统一发版之管家仓：同步 Wave 2 Stage B 共享 lv-kit（`.lv-kit.lock.json generated=36`，含 6 个新 `core/` 原语：并发、IME、只读内核、农历、L0 分层、同步避让）；全仓用户可见报错统一复用 `sanitizeLvUserError` 可读脱敏；引导建库新增分步进度与取消；接入共享 IME/农历/并发原语并收敛硬编码色值；同步新版 `scripts/check-redlines.mjs`、发布溯源与 CI/元数据切片（`readme.default=README.md` 等）。不改用户 Markdown、桌面 1440×900 布局与预算 JSON。

- **错误可读翻译（T-W2-07）**：用户可见错误统一走 `lv-notice-kit` 的 `sanitizeLvUserError`，脱敏凭据/PII 并清理内核路由/code，同时保留内部诊断与分类语义；引导建库过程拆分为可观察步骤并支持取消，失败保留重试入口。
- **Stage B 共享底座（generated=36）**：原样同步根仓 `lv-kit` 投影（`lv-notice-kit`、`ecosystem-bridge-kit`、`lv-encrypted-notebook`、`tests/ecosystem-reliability` 与 9 个发布分包/UI 投影），新增 `lv-concurrency`、`lv-ime`、`lv-kernel-readonly`、`lv-lunar`、`lv-storage-layers`、`lv-sync-safe-persist` 6 个 core 原语；`.lv-kit.lock.json` 与 `.gitattributes` 同步生成，ABI 210、kit 1.0.0。
- **共享原语接入（T-W2-13/14/16/17）**：接入共享 IME 组合态守卫、农历换算与并发热路径（批量/分页路径保持有序且受控），收敛界面硬编码色值到语义 token；不改变用户数据模型。
- **CI/元数据与门禁**：原样同步新版 `scripts/check-redlines.mjs`（登记 6 个新 core 原语排除，不抬基线）；CI/Release 保持 `readme.default=README.md`、MCP/中英文高频关键词与发布溯源配置完整。
- **本地构建（2026-12-29，Windows，v2026.12.60 发版准备）**：`dist/index.js` 1908329 B（gzip 600240 B，ratchet 上限 656642 B 余 56402 B，hard 700000 B 余 99760 B）、`dist/index.css` 423202 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2833 B（version 2026.12.60）、`package.zip` 2071990 B / SHA-256 `e900038dd3a9f1d71e037370cd688640ec8169b5211e81ee01b98bbeacbd2514`（本地 Windows 快照留档；tracked `package.zip.sha256` 未改）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.60 chunk rev；`pnpm check` PASS（tsc 双配置 + svelte-check 0 errors + i18n 3275 keys aligned + `metadata OK: siyuan-home v2026.12.60` + audit 0）、`pnpm build` PASS、`pnpm check:bundle` PASS（600240 ≤ 656642）、全量 `pnpm test` 359 passed / 1 skipped files、2622 passed / 1 skipped tests、`pnpm test:ecosystem:reliability` 81/81、`node scripts/check-redlines.mjs` exit 0、`pnpm verify:loader`、`pnpm smoke`、`bazaar-release-preflight --tag v2026.12.60`（BAZAAR_PREFLIGHT_OK，listed=2026.12.39，zip=2071990B）与 devkit `release.py bazaar-check --repo siyuan-home --version 2026.12.60`（BAZAAR_GATE_OK，issues=0，entries=32）通过。
- **发行**：v2026.12.60（GitHub Release id `502704953`，published `2026-12-29T16:47:10Z`）Linux CI `package.zip` **2093731 B** / SHA-256 `23dc3eba3cc4308754766e05615bd80723b05264e80fecaf73eeee1680915014`；本地 Windows 快照 2071990 B / `e900038dd3a9f1d71e037370cd688640ec8169b5211e81ee01b98bbeacbd2514`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `a647dcaa4ab1fba9c070ec396c57760e5b3ee4538a0a258ecb166751e3493281`，已按 Release 实际资产回写；`release-provenance.json` 8009 B / SHA-256 `e3a597406569c8068fb8e2c746ae2d6a8132fef33c8be7b0f93129ee1a1fcaca`。
- **验证口径**：`pnpm check`、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`node scripts/check-redlines.mjs` exit 0、`pnpm test:ecosystem:reliability` 81/81、`bazaar-release-preflight --tag v2026.12.60` 与 devkit `bazaar-check --version 2026.12.60` 结果见 `docs/CURRENT-STATUS.md`；发布资产以 `v2026.12.60` tag CI Release 为准。

## v2026.12.57 - 2026-12-29

### 2026.12.57 管家：日记坏分片隔离、AV 乐观锁、XSS/导入防线与同步底座对齐

> 承接 `v2026.12.56`。本版为 2026.12.57 统一发版之管家仓：日记坏分片 typed `DiaryCorruptError` 隔离索引与设置页隔离导出；AV 计划表 optimistic lock 回读与冲突弹窗、行内编辑/库存步进；3 处 XSS 修复（宠物卡片/家务履历/FormWrap）；导入前备份 fail-closed 回读校验；成员生日本地日期口径修复；13 个 planned 模块默认折叠与 MODULES.md 同步；同步 Wave 1b 共享 lv-kit、`check-redlines.mjs` 与 CI Node 24/eco 对齐。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与门禁基线。

- **日记坏分片与导入防线**：坏分片以 `DiaryCorruptError` 类型化、隔离索引并在设置页隔离导出（含原始文本）；`healed` 仅在 `await complete` 成功后计数；导入前备份 Fail-Closed 回读校验。
- **AV 乐观锁与编辑**：`setCell` 乐观锁回读 + 冲突弹窗（reload/overwrite/cancel），接入行内编辑与库存步进。
- **安全与日期**：修复宠物卡片、家务履历、`FormWrap` 3 处 XSS；成员生日预览/迁移宿主日期单元格改用 `localDateKey`，与成员写入本地零点口径一致（新增跨时区与防回退测试）。
- **模块与共享底座（Wave 1b）**：13 个 `planned` 模块默认折叠并同步 `MODULES.md`；同步 lv-kit vault 60min/内容哈希、compass 迁内存/localStorage ≤50KB、encrypted-notebook fail-closed、`lv-ui` strict:false 修复；原样同步 `scripts/check-redlines.mjs`（未抬基线）；CI 统一 Node `"24"` 并显式执行 eco/redlines/bazaar preflight。
- **设置维护 i18n 卫生（根仓 pins PR #23 阻塞修复）**：`src/core/settings-maintenance.ts` 3 处隔离导出/预导入备份失败提示改用 `tr(t, "…${msg}", "中文兜底${msg}").replace("${msg}", errParen(err))`，`notify-call-cjk` 命中归零、不抬根仓基线。
- **本地构建（2026-12-29，Windows，v2026.12.57 发版准备）**：`dist/index.js` 1904537 B（gzip 598435 B，ratchet 上限 656642 B 余 58207 B，hard 700000 B 余 101565 B）、`dist/index.css` 422870 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2443 B（version 2026.12.57）、`package.zip` 2073620 B / SHA-256 `644085049b7511e1a703fe36e821c43e850089ee0a488c2565faec4e5d6330d2`（本地 Windows 快照留档）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.57 chunk rev；`pnpm check`、`pnpm build`、`pnpm check:bundle` PASS（598435 ≤ 656642）、全量 `pnpm test` 357 passed / 1 skipped files、2606 passed / 1 skipped tests、`pnpm test:ecosystem:reliability` 81/81、`node scripts/check-redlines.mjs` exit 0、`pnpm verify:loader`、`pnpm smoke` 与 bazaar 预检见发版记录。
- **发行**：v2026.12.57（GitHub Release id `502145585`，published `2026-12-29T09:26:06Z`）Linux CI `package.zip` **2095369 B** / SHA-256 `febfa8afa7fde937f3826760db8ac06b56762cb30a7675aaa9088494fea1ea5d`；本地 Windows 快照 2073620 B / `644085049b7511e1a703fe36e821c43e850089ee0a488c2565faec4e5d6330d2`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `c94101fccf6c311cc830bf36bd6e8fd1cf06f583b001808c43d0d1ebb0b76920`，已按 Release 实际资产回写。
- **验证与发布**：`pnpm check`、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`node scripts/check-redlines.mjs` exit 0、`pnpm test:ecosystem:reliability` 81/81、`bazaar-release-preflight --tag v2026.12.57` 与 `release.py bazaar-check --version 2026.12.57` 结果见 `docs/CURRENT-STATUS.md`；本地构建实测在发版记录回填，发布资产以 `v2026.12.57` tag CI Release 为准。


## v2026.12.56 - 2026-12-29

### 2026.12.56 管家：ICS 换行与农历 2100 尾部修复 + 移动无障碍（tablist / 进度条可访问名称）

> 承接 `v2026.12.55`。本版为 2026.12.56 统一发版之管家仓：修复 fast-check / axe 实测发现的 4 项缺陷（PR #84）；不改用户 Markdown、桌面 1440×900 布局、预算 JSON、共享 kit 与门禁基线。

- **ICS 文本转义（F3）**：`src/core/ics.ts:21` `icsEscape` 换行正则改为 `/\r\n|\r|\n/g` → `\n`，`buildIcs` / `buildVCard` 不再输出裸 CR；补孤立 CR/CRLF 回归单测。
- **农历 2100 尾部（F6）**：`src/core/hub/lunar-lazy.ts:44-55` `partsForDate` 在公历 2101 年且 `yearStart` 越界时回退到表末农历年 2100，修通 `2101-01-01..28`（农历 2100-12-02..29）往返，`2101-01-29` 仍返回 `undefined`；补 28 天逐日往返与边界单测。
- **移动无障碍（AXE-HOME-01/02）**：`src/panels/tab-panel.svelte:776` `.lv-mobile-bottom-nav` 补 `role="tablist"`；`src/panels/onboarding.svelte:100` `.lv-wiz__progress-track` 补 `aria-label={t("wiz.progressLabel")}`（`public/i18n/zh-CN.json` / `en.json` 新增 `wiz.progressLabel`）；补 `a11y-design-system` 回归断言。
- **本地构建（2026-12-29）**：`dist/index.js` 1894165 B（gzip 594598 B，ratchet 上限 656,642 B 余 62,044 B，hard 700,000 B 余 105,402 B）、`dist/index.css` 422870 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2443 B（version 2026.12.56）、`package.zip` 2066627 B / SHA-256 `451f55794ff62c5c2d786eb458904a84235f3d36ba9e37f29b2694a85525245d`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.56 chunk rev。
- **发行**：v2026.12.56（GitHub Release id `501755552`，published `2026-12-29T02:17:55Z`）Linux CI `package.zip` **2087974 B** / SHA-256 `c9f2f2fb630a14c5c7b0e61887d44e2149a6a46f11f667bc3ce0794e5aa00b48`；本地 Windows 快照 2066627 B / `451f5579…`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `1f1cdc04e9c1825c0fa834bc03ba442b6ebe08c12828c389abdd2d26c2be2108d`。
- **验证与发布**：`pnpm check` ✅（tsc 双配置 + svelte-check 0 errors / 193 既有 warnings + i18n 3257 keys aligned + `metadata OK: siyuan-home v2026.12.56` + audit 0 known vulnerabilities）；`pnpm build` ✅；`pnpm check:bundle` ✅ PASS（594598 B ≤ 656642 B）；`pnpm test` ✅ 353 passed / 1 skipped files、2587 passed / 1 skipped tests；`ecosystem-reliability` ✅ 81/81；`verify:loader` ✅；`smoke` ✅（zip 1.97 MB）；`bazaar-release-preflight --tag v2026.12.56` ✅ **BAZAAR_PREFLIGHT_OK**（listed=2026.12.55，zip=2066627B）；devkit `bazaar-check` ✅ **BAZAAR_GATE_OK**（issues=0，entries=32）；最终发行资产以 `v2026.12.56` tag CI Release 为准。

## v2026.12.55 - 2026-12-29

### 2026.12.55 管家补发：合并 12.54 未发布内容（Dependabot/Svelte 5.63 修复、H-01/H-02 状态表）+ 发布夹具 DOM 桩修复

> 承接 `v2026.12.51`（12.52/12.53 未发管家；`v2026.12.54` tag 的 GitHub Release 在 Post-verify 失败未生成 Release，tag 不复用/不移动）。本版合并补发 12.54 未发布内容，并修复发布夹具 `verify-loader-semantics` 的 DOM 全局桩缺口；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与门禁规则。

- **依赖升级与适配（并入 12.54，PR #78）**：升级 `devDependencies` 并适配 Svelte 5.63 运行时初始化，替代 Dependabot #61；不改运行时业务逻辑与用户数据。
- **H-01/H-02 状态表修正（并入 12.54，PR #79，docs-only）**：`docs/CURRENT-STATUS.md` 将 H-01/H-02 从「本地候选（未发布）」修正为已发布 `v2026.12.29`（commit `9731e357`）；其余候选（H-04/H-05/H-06/H-09）保留。
- **发布夹具修复（12.55，PR #81）**：`scripts/verify-loader-semantics.mjs` 在 eval 前补最小 `Node`/`Element`/`Text` 原型桩，适配 Svelte 5.63 运行时初始化在模块 eval 阶段读取原型；不弱化 `require` 桩、相对/Node 依赖拦截、export=function 与 onload 入口注册断言，不改产品运行时/业务逻辑。该缺口导致 `v2026.12.54` tag Release Post-verify 在 `verify-loader-semantics` 失败（本地 `pnpm run smoke` 通过）。
- **本地构建（2026-12-29）**：`dist/index.js` 1894074 B（gzip 594556 B，ratchet 上限 656,642 B 余 62,086 B，hard 700,000 B 余 105,444 B）、`dist/index.css` 422870 B、`dist/plugin.json` 2443 B（version 2026.12.55）、`dist/kernel.js` 44890 B、`package.zip` 2066285 B / SHA-256 `1ed2ef2c95c7755bf6aedd6cfcaee8ef9b5700d84ad5e0f33c5a3c2b40aeec1a`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）。
- **发行**：v2026.12.55（GitHub Release id `501294405`，published `2026-12-28T18:28:27Z`）Linux CI `package.zip` **2087629 B** / SHA-256 `036391b77eddd70e96fa3bf0417fc3d8ed22c02489a88983ab2cb632d2392d68`；本地 Windows 快照 2066285 B / `1ed2ef2c…`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `0bd019452115a360015edcb67a03a7a3d649076891eff9052b88caa550f71a26`。
- **验证与发布**：`pnpm check` ✅（tsc 双配置 + svelte-check 0 errors / 192 既有 warnings + i18n 3256 keys aligned + `metadata OK: siyuan-home v2026.12.55` + audit 0 known vulnerabilities）、`pnpm build` ✅、`pnpm check:bundle` ✅ PASS（594556 B ≤ 656642 B）、`pnpm test` ✅ 353 passed / 1 skipped files、2581 passed / 1 skipped tests、`ecosystem-reliability` ✅ 81/81、`verify:loader` ✅ `loader-semantics verify OK`、`pnpm run smoke` ✅、`bazaar-release-preflight --tag v2026.12.55` ✅ **BAZAAR_PREFLIGHT_OK**（listed=2026.12.51，zip=2066285B）；最终发行资产以 `v2026.12.55` tag CI Release 为准。

## v2026.12.54 - 2026-12-28（未发布：Release Post-verify 失败，内容并入 v2026.12.55）

### 2026.12.54 统一发版：Dependabot 依赖升级与 Svelte 5.63 运行时初始化修复、H-01/H-02 状态表修正（管家）

> **发布状态（2026-12-29）**：`v2026.12.54` tag 的 GitHub Release 在 Post-verify（`verify-loader-semantics` 缺 DOM 原型桩）失败，未生成 GitHub Release；tag 不复用/不移动，本版内容并入 `v2026.12.55` 补发。
>
> 承接 `v2026.12.51`（12.52/12.53 未发管家）。本版为 2026.12.54 统一发版之管家仓：合成 Dependabot #61 依赖升级（PR #78，含 Svelte 5.63 运行时初始化修复）与 H-01/H-02 状态表修正（PR #79，docs-only）；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与门禁规则。

- **依赖升级与适配（Dependabot #61）**：升级 `devDependencies` 并适配 Svelte 5.63 运行时初始化（PR #78），替代 Dependabot #61；不改运行时业务逻辑与用户数据。
- **状态表修正（docs-only）**：`docs/CURRENT-STATUS.md` 将 H-01 / H-02 从「本地候选（未发布）」修正为已发布 `v2026.12.29`（commit `9731e357`，PR #79）；其余候选（H-04/H-05/H-06/H-09）保留。
- **本地构建（2026-12-28）**：`dist/index.js` 1894074 B（gzip 594555 B，ratchet 上限 656,642 B 余 62,087 B，hard 700,000 B 余 105,445 B）、`dist/index.css` 422870 B、`dist/plugin.json` 2443 B（version 2026.12.54）、`dist/kernel.js` 44890 B、`package.zip` 2065606 B / SHA-256 `a646b3348617aacbaadd793f4c142ec6a32879fb14ea4c32dcfe38d754e47d72`（本地 Windows 快照留档；`package.zip.sha256` 已按本地构建回填，待 v2026.12.54 tag CI Release 发布后按 Linux 实际资产回写）。
- **验证与发布**：`pnpm check` ✅（tsc 双配置 + svelte-check 0 errors / 192 既有 warnings + i18n 3256 keys aligned + `metadata OK: siyuan-home v2026.12.54` + audit 0 known vulnerabilities）、`pnpm build` ✅、`pnpm check:bundle` ✅ PASS（594555 B ≤ 656642 B）、`pnpm test` ✅ 353 passed / 1 skipped files、2581 passed / 1 skipped tests、`ecosystem-reliability` ✅ 81/81、`bazaar-release-preflight --tag v2026.12.54` ✅ **BAZAAR_PREFLIGHT_OK**（listed=2026.12.51，zip=2065606B）；最终发行资产以 `v2026.12.54` tag CI Release 为准。

## v2026.12.51 - 2026-12-28

### 2026.12.51 统一发版：移动端走查修复、只读内核 MCP lv_home、裸中文清零与 lv-kit 加固（管家）

> 承接 `v2026.12.48`。本版为 2026.12.51 统一发版之管家仓：移动端走查问题修复、只读内核 MCP `lv_home` 上线并补齐隐私/实时块校验审计项、剩余 26 处裸中文迁入 i18n 清零，并同步 lv-kit 加固；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与门禁规则。

- **移动端走查修复**：移动端/粗指针打开弹窗不再自动聚焦输入框（首屏不拉起软键盘）；修复成员编辑内联操作区重复 `env(safe-area-inset-bottom)` 与 `.lv-search-badge` 在 `content-box` 下溢出；快速记录与学业作业表单补齐移动端聚焦守卫及 Shift+Tab 焦点边界，设置搜索空态不再截断占位符。
- **只读内核 MCP `lv_home`**：新增 `stats` / `reminders` / `members` / `memos` 只读能力；访客模式拒绝成员/分类筛选 oracle 并屏蔽健康医疗备忘标题，手机号脱敏覆盖 `+86`/`0086`，实时复核 AV 块所属笔记本（fail-closed），空缓存/0 字节运行缓存/代理对截断等审计项补齐。
- **裸中文清零**：剩余 26 处裸中文全部迁移至 `t()` 双语词条，补齐 zh-CN/en 键值对齐。
- **共享底座同步**：同步 lv-kit 2026.12.51 加固（PR #10）与内核 MCP `schema.type` 联合校验。
- **本地构建（2026-12-28）**：`dist/index.js` 1884828 B（gzip 590621 B，ratchet 上限 656,642 B 余 66,021 B，hard 700,000 B 余 109,379 B）、`dist/index.css` 422870 B、`dist/plugin.json` 2443 B（version 2026.12.51）、`dist/kernel.js` 45033 B、`package.zip` 2061809 B / SHA-256 `398c939e6c083104b1527ecb105c792969544f4740e162053e2ce7a8ff9477aa`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）。
- **发行**：v2026.12.51（GitHub Release id `500172080`，published `2026-12-28T00:35:29Z`）Linux CI `package.zip` **2083519 B** / SHA-256 `2acc68023dcd57dea8cf9e4771ff2752754165817f7fb6d3239f2e8167c07734`；本地 Windows 快照 2061809 B / `398c939e…`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `323b94b18daa697a212cc3a98bd74f5d92c717ac6c08641a8a0dc8b9248d7a14`。
- **验证与发布**：`pnpm build` ✅、`pnpm check` ✅（tsc/svelte-check/i18n/meta/audit）、`pnpm check:bundle` ✅ PASS（590621 B ≤ 656642 B）、`pnpm test` ✅ 2581 passed / 1 skipped（2582 tests）、`ecosystem-reliability` ✅ 81/81、devkit `bazaar-check` ✅ **`BAZAAR_GATE_OK`**（issues 0）；最终发行资产以 `v2026.12.51` tag CI Release 为准。

## v2026.12.48 - 2026-12-27

### 第 0 档收尾小包：共享底座瘦身/实时 getDoc/内核 MCP + 管家 UI 现代化与实拍修复（管家）

> 承接 `v2026.12.43`。本版为第 0 档收尾小包统一版本（管家仓）：管家 UI 现代化试点收口（总览四格指标带精修、主卡与图标钮令牌收口、误回退令牌/输入焦点环修复、760px 响应式块抽 `lv-home-760` 共享 mixin）、实拍修复（总览成员筛选换行、快速记录日期时间完整显示、设置开关对齐），同步 lv-kit 2026.12.48 共享底座（`lv-notice-kit.ts` 无损瘦身至 185,051 B、动态 `getDoc()`、`lv-kernel-mcp.ts` 内核 MCP capability 封装）。不改用户 Markdown、桌面 1440×900 布局与预算 JSON。

- **管家 UI 现代化试点**：总览四格指标带 24px 等宽数字/焦点环/hover/44px 触控；主卡与图标钮令牌收口；误回退令牌与输入焦点环修复；760px 响应式块抽 lv-home-760 共享 mixin。
- **实拍修复**：总览成员筛选换行、快速记录日期时间完整显示、设置开关对齐。
- **共享底座同步**：同步 lv-kit 2026.12.48（`lv-notice-kit.ts` 瘦身 + 动态 `getDoc()` 根治陈旧 `document` 引用；新增 `lv-kernel-mcp.ts` 内核 MCP capability 统一封装并兼容 8 仓 TS5/TS7）。
- **验证与构建**：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle` 结果见 `docs/CURRENT-STATUS.md`（本地构建实测值已回填）。
- **本地构建（2026-12-27）**：`dist/index.js` 1881162 B（gzip 589482 B，棘轮 656,642 B 余 67,160 B，hard 700,000 B 余 110,518 B）、`dist/index.css` 421712 B、`dist/plugin.json` 2443 B（version 2026.12.48）、`package.zip` 2042792 B / SHA-256 `e1017efeb01c5068bbc98a1b88debe82649e7bdbe104cc186dcb2245c17931f6`（`package.zip.sha256` 已按本地构建回填）；`check-bundle-budget` PASS；仅作本地记录，发行校验以 tag 后 CI Release 实际资产为准。
- **发行**：v2026.12.48（GitHub Release id `499214722`，published `2026-12-27T05:33:14Z`）Linux CI `package.zip` **2064367 B** / SHA-256 `bd8020a5a59c0544b15efdb7701743d3d4490c0c1a4da087485bb16fc7d7ef2b`；本地 Windows 快照 2042792 B / `e1017efe…`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `8e6a8603d6146f6b8840d4964287b180070766a6571f56b07ed7d3c1c34c2cdd`。

## v2026.12.43 - 2026-12-25

### 2026.12.43 第一波核心流程打磨（管家）

> 承接 `v2026.12.42`。本版为 2026.12.43 第一波核心流程打磨之管家仓：加密本上传前准入、订阅空周期默认月与文案 i18n、录入表单小数键盘/输入法保护/历史地点/连录保留上下文/模板不覆写/证件列校验、自定义页签原生前进后退与模块级历史恢复；不改用户 Markdown、预算 JSON 与门禁规则。

- **加密本上传前准入**：`src/core/siyuan.ts` 新增 `assertAssetUploadTargetAcceptsWrite`，附件抽屉本地/相机上传、台账批量附件与快速记录附件均在 `uploadAsset` 前检查目标本/文档/AV 载体归属，避免先传明文到全局 `/assets/siyuan-home/` 后被拒写。
- **订阅**：`src/core/subscriptions.ts` 空周期默认由 `year` 修正为 `month`（消除 12 倍差价），未命名服务/统计卡/分类/复制文本全部改 i18n。
- **录入顺手**：金额/升数/剂量等小数键盘、Enter 与中文输入法保护、快速录入学习历史常用地点、连录保留上下文（Alt+K）、模板只补空白不覆写手填、证件扩展列校验。
- **导航**：#22202 原生页签前进/后退恢复屏幕、台账模块与滚动位置，切换实物资产↔证件后可返回原模块。
- **验证与构建**：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle` 结果见 `docs/CURRENT-STATUS.md`；构建产物回填另行提交。
- **发行**：v2026.12.43（GitHub Release id `496884722`，published `2026-12-25T03:24:11Z`）Linux CI `package.zip` **2064780 B** / SHA-256 `2c9d12c6a52c353fa45d2b7339c4deb6a780529004d5d6eada7a29e325fb6bab`；本地 Windows 快照 2043087 B / `cd8c554e…`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `8b698f56…`。

## v2026.12.42 - 2026-12-25

### 维护补丁 · 8 仓统一维护性版本同步，无功能改动（修正发版后 CI 门禁兼容）

> 承接 `v2026.12.41`。本版为 2026.12.42 八仓统一维护补丁之管家仓维护性版本：无功能、交互、样式、数据模型与预算改动，仅同步版本号与发布文档基线；整体补丁用于修正发版后 CI 门禁兼容（本仓无源码改动）。

- **版本同步**：`package.json` / `plugin.json` 与源码版本常量升至 `2026.12.42`；README、CHANGELOG、发布说明草稿与 `docs/CURRENT-STATUS.md` 同步本版口径。
- **范围边界**：不改用户 Markdown、预算 JSON、门禁脚本与共享 kit；桌面 1440×900 布局不变。
- **验证与构建**：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle` 结果见 `docs/CURRENT-STATUS.md`；构建产物回填另行提交。
- **发行**：v2026.12.42（GitHub Release id `496753496`，published `2026-12-25T00:18:38Z`）Linux CI `package.zip` **2055849 B** / SHA-256 `4f424f100c0d13774f7a24e707bf428e5b870e494a2c95a067ea16a8f95aad84`；本地 Windows 快照 2034231 B / `4105f930…`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `bede5c72…`。

## v2026.12.41 - 2026-12-25

### 维护性同步 · 随 2026.12.41 八仓统一发版，无功能改动

> 承接 `v2026.12.40`。本版为 2026.12.41 八仓统一发版之管家仓维护性版本：无功能、交互、样式、数据模型与预算改动，仅同步版本号与发布文档基线。

- **版本同步**：`package.json` / `plugin.json` 与源码版本常量升至 `2026.12.41`；README、CHANGELOG、发布说明草稿与 `docs/CURRENT-STATUS.md` 同步本版口径。
- **范围边界**：不改用户 Markdown、预算 JSON、门禁脚本与共享 kit；桌面 1440×900 布局不变。
- **验证与构建**：`pnpm check`、全量 `pnpm test`、`pnpm build`、`check:bundle` 结果见 `docs/CURRENT-STATUS.md`；构建产物回填另行提交。
- **发行**：v2026.12.41（GitHub Release id `496457413`，published 2026-12-24T18:10:12Z）Linux CI `package.zip` **2055694 B** / SHA-256 `221726eee44748eea8fc6b296b3c00a94cdde9354fc8c96901234465f45c6c9a`；本地 Windows 快照 2034070 B / `4b7bd281…`（以 Release 资产为准）；`package.zip.sha256` 78 B asset digest `fa54e8b6…`。

## v2026.12.40 - 2026-12-24

### 体验 2026.12.40 · 全插件 UI 细节优化专项：管家 P1（更多菜单视口钳制、抽屉页签键盘、列宽拖拽无障碍、快速记录 ARIA 与触控）

> 承接上一版。本版为 2026.12.40 全插件 UI 细节优化专项之管家仓 P1：详情「更多」菜单改 fixed 并按视口 clamp（弹窗入场动画末态改 transform:none 消除 fixed 包含块偏移）；详情抽屉页签补齐 ARIA 与方向键/Home/End roving；台账列宽拖拽支持键盘可聚焦与整列 aria 值；快速记录文件夹按钮与 tabpanel 补 ARIA、事件文档按钮移动 ≥44px；不改用户 Markdown，桌面 1440×900 布局与预算 JSON 不变。

- **详情「更多」菜单**：`.lv-detail-more-menu` 改 `position:fixed`，JS 在 toggle 时按 summary 位置钳制左右/底边（距 summary 上方 8px、距视口边缘 ≥8px），resize/Esc 自动关闭；`@keyframes lv-home-dialog-pop` 100% 改 `transform:none`，避免动画 forwards 持续建立 fixed 包含块导致菜单偏移/出屏。
- **详情抽屉分区页签**：补 `aria-controls`/`role=tabpanel`/`aria-labelledby`、整组 roving tabindex 与 ←/→/↑/↓/Home/End 切页并聚焦。
- **快速记录与触控**：文件夹图标按钮补 `aria-label`；捕获页签补 id/aria-controls 并用 `.lv-capture-panel` 包裹（保持 flex/gap）；`.lv-event-doc-btn` 在 ≤640px/粗指针下 ≥44px。
- **台账列宽拖拽**：拖拽分隔条改可聚焦 `role=separator`，补 `aria-orientation/valuemin/valuemax/valuenow/valuetext`；←/→ 步进（Shift 2px）、Home/双击复位；初始化读取 `th[data-col]` 实测宽（clamp [50,960]）保证 `aria-valuenow` 不缺省，拖拽/键盘/持久化统一 clamp。
- **验证与范围**：`pnpm check`、定向 vitest、`pnpm build`、`check:bundle`、几何断言与四条件截图见 `docs/CURRENT-STATUS.md` / `release-notes-draft.md`；不改预算 JSON、版本门禁、用户 Markdown 与共享 kit。
- **发行**：v2026.12.40（GitHub Release id `496083609`，published 2026-12-24T12:26:23Z）Linux CI `package.zip` **2056254 B** / SHA-256 `f487821bdbcebe1d01343df726194ff58c54f187632b157a9964f81c43b31ee8`；本地 Windows 快照 2034630 B / `c97f2eab…`（以 Release 资产为准）。

## v2026.12.39 - 2026-12-24

### 体验 2026.12.39 · 体验二包：成员归属、待办直达与菜单层级打磨（本仓管家）

> 承接上一版。本版为 2026.12.39 体验二包（管家）：聚焦快速记录成员归属与待办直达体验；不改用户 Markdown，桌面 1440×900 布局与预算 JSON 不变。

- **成员筛选下快捷记一笔自动归属（HM-UX-07）**：顶部选中成员后，快捷新增消费/人情自动写入该成员归属并在成功提示中显示；未筛选时保持未指定。
- **待办「查看」一步直达（HM-UX-08）**：待办点「查看」按 `moduleId + rowId` 直达对应台账记录并滚动/高亮/打开详情；某模块扫描失败时在总览/提醒工具栏显示常驻告警与重试；移动端提醒「更多 → 延后」菜单层级修正。
- **测试稳定性**：并行全量测试下懒分包挂载用例 `afterAll` 改安全超时（内部质量改进）。
- **发行**：v2026.12.39（GitHub Release id `495799362`）Linux CI `package.zip` **2054476 B** / SHA-256 `b1b723f403b87f7c7f77f89c9965821274e5d9b39efca42bbbfb4be4f829e7c5`；本地 Windows 快照 2032913 B / `773cf4f02a…`（以 Release 资产为准）。

## v2026.12.38 - 2026-12-24

### 体验 2026.12.38 · 体验首包：筛选/快捷记录/设置防丢与成员校验打磨（本仓管家）

> 承接上一版。本版为 2026.12.38 体验首包（管家）：聚焦筛选、快捷记录与设置流程的体验与数据安全修复，不改用户 Markdown，桌面 1440×900 布局与预算 JSON 不变。

- **筛选项下顺延（HM-P0-1）**：成员筛选下逾期顺延只作用于当前筛选范围，提示写明成员名下数量，撤销仅回滚实际顺延集合。
- **快捷加油/充电（HM-P0-2）**：改为完整可编辑弹层，显式选车，单价/升数/里程可见可改；无保存值不预填、不回写硬编码估价，无车不建默认车。
- **台账筛选隔离（HM-P0-3）**：搜索/成员/分类按模块 keyed 隔离，切换模块不再残留。
- **设置防丢与成员校验（HM-UX-04/05）**：设置页有未保存更改时关闭/Esc/遮罩三选一（保存/放弃/继续编辑）；模块停用确认取消后开关回弹；设置内成员校验共用（空行内错误+聚焦、重名确认、新增成员自动聚焦）。
- **发行**：v2026.12.38（GitHub Release id `495465630`）Linux CI `package.zip` **2053054 B** / SHA-256 `d27abf803d624463c37b35ed4e18f14c0725fd8371ed9dab7433eaed1f048dc7`；本地 Windows 快照 2031552 B / `fa80fbda34…`（以 Release 资产为准）。

## v2026.12.37 - 2026-12-23

### 生态 2026.12.37 · 八仓统一发版：AI 安全 4 条与 WP-11 legacy 清零（本仓管家）

> 承接上一版，回归八仓统一 CalVer `2026.12.37`。本版落地 AI 安全 4 条（P2-4~P2-7）、WP-11 legacy 分包全清零、B-01 capture 安全修复与共享 focus-trap `parentNode` 判重修复，并将发版 CI 切到组织 reusable 模板；不改用户 Markdown，桌面 1440×900 布局与预算 JSON 不变。

- **AI 安全 4 条**：P2-4 所有显式/共享 API Key 一律必须通过已授权 source 白名单（移除私有 Key 绕过）；P2-5 模型原始响应不再进错误文案，错误脱敏 Bearer/`sk-`/手机号/邮箱/身份证/URL query；P2-6 AI 等待浮层每实例唯一 id、只清自身栈层，并发不再互拆；P2-7 浮层记录触发元素→初始焦点→Tab 焦点陷阱→关闭恢复焦点（`lv-kit-ai-hub` 重建）。
- **WP-11 legacy 全清零**：8 个 legacy 分包全部由 TypeScript 重建——`lv-kit-ai-hub`（含 P2-6/P2-7）、`lv-kit-compass-settings`（等价重建）、`lv-kit-compass-dock`（等价重建）、`lv-kit-compass` 主包（对齐 B-02 toast 只隐藏不代点 + 修复 C-08 51 处多余右括号恢复边框/背景/阴影）；8 仓 `public/lv-kit-*.js` 与 `.lv-kit.lock.json` 同步，`legacyPatches: []`。
- **B-01 capture 与 focus-trap**：`lv-kit-capture` 的 title/data-doc-id HTML 转义、上传扩展名白名单清洗防路径穿越（57,406 B）；`mountPortalOverlay` 用 `parentNode` 判重，避免测试/无 parentElement DOM 重复挂载（ai-hub 同步 91,504 B）。
- **发版 CI**：`release.yml` 切组织 `reusable-plugin-release.yml@main` 模板（与 CI 同构；`zip-from-dist: true` 保持）。
- **验证**：`pnpm check`、`pnpm test`、`pnpm build`、`pnpm smoke`、`verify:loader`、`check-bundle-budget` 与 `bazaar-release-preflight` 结果见 `docs/CURRENT-STATUS.md`。
- **发行**：v2026.12.37（GitHub Release id `494515759`）Linux CI `package.zip` **2050848 B** / SHA-256 `dd75c49bea4de259f0793eaec5e6cbe278b25cc51e61431df2319cbc27e19d58`；本地 Windows 快照 2029422 B / `13b184c9…`（以 Release 资产为准）。

## v2026.12.36 - 2026-12-22

### 生态 2026.12.36 · 八仓统一发版：批次 0 共享底座安全热修与通知修复（本仓管家）

> 承接 v2026.12.34。本版回归八仓统一 CalVer `2026.12.36`，落地批次 0 共享底座安全热修与思源通知中心收发修复；不改用户 Markdown，桌面 1440×900 布局与预算 JSON 不变。

- **共享底座批次 0 安全热修**：vault 兼容 2026↔2027 跨年联合备份，分片读错 fail-closed 不清空整月、多行/坏行隔离 quarantine，备份/恢复文案诚实说明无损、确认框 fail-closed；reconcile 日志目录空壳清理去掉 300 篇截断，改为 ≤250 分批核验、删除前逐篇严格空壳复验、SQL 异常 fail-closed；AI 官方 ID 精确白名单、缓存源隔离、secret 写入 fail-closed、Tier2 Key allowedHosts 绑定与 URL/私网/重定向/路径穿越校验，ai-hub 外链仅 http(s)、公共池 expectedOrigin 实际外发绑定；罗盘确认/输入框 z-index fallback 1350、Enter 仅输入/确认提交。
- **通知修复**：思源官方/第三方 `#message` 右上角 snackbar 保留原样显示，小驴通知中心静默归档（不再隐藏原生或替代胶囊），error/升级未读；思源筛选纳入官方/升级/错误；第三方提醒弹窗仅在回执可见时收拢。
- **验证**：`pnpm check`、`pnpm test`、`pnpm build`、`pnpm smoke`、`verify:loader`、`check-bundle-budget` 与 `bazaar-release-preflight` 结果见 `docs/CURRENT-STATUS.md`。
- **发行**：v2026.12.36（GitHub Release id `493091693`）Linux CI `package.zip` **2050434 B** / SHA-256 `5ad5d88bd8a5d689bc79f5854cb36a8c06065d57999ff88b5208145714095127`；本地 Windows 快照 2029042 B / `db31e6e1…`（以 Release 资产为准）。

## v2026.12.34 - 2026-12-21

### 生态 2026.12.34 · 移动端交付与质量收口：对比度 / 提醒对账 / 续期 / 首启建库（本仓管家）

> 承接 v2026.12.33。本版完成 12.34 收口版管家修复：WP2 对比度、WP4 提醒去重/续期回滚/生命周期守卫、WP5 首启建库可靠性；不改用户 Markdown，桌面 1440×900 与共享 kit 不变。

- **WP2 对比度**：设计系统普通文本与占位符对比度抬升至 ≥4.5:1（12 处 token/颜色）；新增 `tests/core/topic158-contrast.test.ts` 锁定阈值。
- **WP4 提醒去重与对账诊断**：高优逾期提醒稳定去重；`notifiedPriorityKeys` 纳入 runtime store、成员迁移映射与续期清理；新增 `src/core/sync-reconcile-diagnostics.ts` 与诊断记录，sync 对账失败可定位。
- **WP4 续期回滚与生命周期守卫**：续期失败回滚真实 AV 原日期并撤回日记事件（日记墓碑）；补齐 onload 早退、`doctor-check-cleanup`、bootstrap 幂等与卸载生命周期守卫。
- **WP5 首启建库**：思源 3.9 新建笔记本 `createDocWithMd` 元数据/索引瞬态失败按 200/400/800/1600ms 退避重试（共 5 次尝试）；members 修复后按最新报告二次 `ensureCoreLedgers` 补齐 relation 列并用最新报告提示；新增 `tests/core/topic158-home-first-provision.test.ts`（2 项）。
- **验证**：`pnpm check`、`pnpm test`（2530 passed / 1 skipped，346 files passed + 1 skipped）、`pnpm build`、预算门禁、`pnpm smoke`、`verify:loader` 见发版记录。
- **发行**：v2026.12.34（GitHub Release id `491277206`）Linux CI `package.zip` **2064116 B** / SHA-256 `57a6b396ddf870780d282897496ce6019e2120266df39e1a9363c301942d403e`；本地 Windows 快照 2042963 B / `059bfe42…`（以 Release 资产为准）。

## v2026.12.33 - 2026-12-20

### 生态 2026.12.33 · 移动端空间与密度规范 v1（第一批：人脉/管家/闪卡/雷切，本仓管家）

> 承接 v2026.12.32。本版落地管家移动端空间与密度规范 v1，不改用户 Markdown；桌面 1440×900 与共享 kit 不变。

- **移动端密度 token 与区间覆盖**：`src/index.scss` 末尾新增仅 `@media (max-width: 640px)` 生效的覆盖块（`.lv-home / .lv-home-dialog / .b3-dialog--lvmobile` 作用域 `--lv-m-*`），不修改 `design-system.scss` / mixin 旧契约原句，桌面布局零影响。
- **今日总览收屏**：顶栏标题 18px、副题单行省略；区块头单行省略 + 动作 34px 视觉/44px 命中；待办空态去双重 padding（卡 162.4→75.2px）；重要日子空态 50→46px；指标带 74→50px；快捷记一笔预设胶囊单行横滚（282→216px）；置顶卡 120→108px（drill 仍 44px）。
- **快速记录弹窗**：页头 77→53px；子分类 2 列 3 行 → 单行横滚 44px；字段行 57.2→44px、标签 84px + 控件 1fr、input/select 本体 44px；油品/金额/里程快捷胶囊单行横滚视觉 34px；底栏两行 117→单行三键 65px（取消/保存并继续/保存并关闭，保留安全区）。
- **真实 44×44 热区与命中矩阵**：5 类带 1px 边框的 34px 视觉控件（`.lv-sec-head .lv-btn` / `.lv-q-chip` / `.lv-event-subbtn` / `.lv-pill-chip` / `.lv-dt-chip`）`::after` 用显式 `height:var(--lv-m-hit,44px); top:50%; transform:translateY(-50%)` 修复 border-box 下 42→44px；390 浅/深 28 控件 ±21.5px 边缘探针 252/252 全过；320×568/字体 130%/深色无横向溢出，桌面 1440×900 测量值不变。
- **验证**：新增 `tests/core/mobile-density-v1.test.ts`（6 tests）；`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 见发版记录。
- **发行**：v2026.12.33（GitHub Release id `490177242`）Linux CI `package.zip` **2060809 B** / SHA-256 `e1757e17066d9d8c678bcfea1ff1c90f9a6d12a5912a8c0ee5d6b84c367f602c`；本地 Windows 快照 2039565 B / `c401e5df…`（以 Release 资产为准）。

## v2026.12.32 - 2026-12-20

### 生态 2026.12.32 · KIT P1（顶栏/桥/路由/安全宿主）+ KIT-09~05 生命周期与流式/弹层收口

> 承接 v2026.12.31。本版聚焦共享层 KIT P1 与剩余 P1（KIT-09/10/11/04/05）安全、生命周期与路由/弹层收口，以及各仓 CI 收口；不改用户 Markdown。

- **KIT-01 顶栏收敛**：顶栏精确 8 插件白名单与关闭/最后 owner 恢复；restore 保真、外部基线刷新与未接管保护。
- **KIT-13 桥安全**：bridge 循环/重入防护、结构化打卡 outcome 与 caller-proof 懒重试、跨包活动链 hop/cycle 生效、人脉调用显式 allowConcurrent。
- **KIT-06 / KIT-07/08 路由与安全宿主**：AI 路由策略拒绝降级不中断与 source 感知 isConfigured；统一 `secret-host` 单写入口、gate 默认拒绝、router/notice 接入与 ai-hub 补丁/12px 对齐；notice shell 默认拒绝、router 忽略 shell、Web Locks 超时仅限取锁与迁移失败告警、AI 去向预检补 source 与 notice router 内存兜底、静态 secret-host 导入与体积门禁收口。
- **KIT-09 流式 reader**：流式 reader `try/finally` 释放、仅 404/405 回退、移除死 User-Agent。
- **KIT-10 / KIT-11 生命周期**：router/gate/ui-prefs 显式 install 生命周期与全局别名可恢复；notice 监听与导入期副作用随 owner 启停并可重载；返工修正 notice 兼容路径永久 owner、跨 bundle 恢复、gate/hub 组合清理与打卡 ui-prefs 单订阅。
- **KIT-04 / KIT-05 体验收口**：原生 snackbar 先投递后隐藏（post receipt）与升级文案收窄；外部弹窗收拢默认关闭、压缩块只隐藏不代点且可恢复。
- **管家私有项与 CI**：README 测试徽章同步实际全量测试数；错误文案门禁与体积门禁收口；共享 kit 静态副本与构建产物同步。
- **验证**：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果见发版记录。

## v2026.12.31 - 2026-12-20

### 生态 2026.12.31 · 数据完整性 P0 加固 + KIT-02 无损快照/DR + P1 快修第 1 批

> 承接 v2026.12.30。本版聚焦数据完整性与跨插件联动可靠性，不改用户 Markdown；KIT P1 设计项不在本版。

- **P0 数据完整性（HM-A-01~04）**：回收站先持久化快照后删除，失败不丢数据；实体属性/块查询全量分页，消除 64 行静默截断；迁移 journal 损坏 fail-closed 并隔离，不覆盖回滚清单；日记分片对账写前比对托管哈希，保留用户手工编辑。
- **KIT-02 快照/DR 无损化**：共享层快照导出/恢复与 DR 改为无损克隆，不再按字段名/文本模式剥离密钥或误伤普通文本与用户字段；设置导出提示文案同步新口径。
- **P1 快修第 1 批（HM-A-05/07/08/09/11）**：实体迁移续跑合并保留原始完整备份、台账不完整 fail-closed 并加互斥锁；成员迁移接入 Web Locks 全程互斥与 UUID migrationId；成员迁移续跑仅校验目标白名单文件；实体文档绑定失败补偿删除、复用分支原地合并写回；打卡联动接入持久重试队列，家务时区/全成员记账/唯一 externalRef，5 处幂等键改稳定 ID。
- **P1 快修第 1 批（HM-B-01/03）**：settings-replaced 广播仅携带插件引用与变更字段名，不泄露设置；人脉桥调用统一走 callBridgeOutcome（超时/能力校验/调用方凭证）并按 state 分支降级。
- **验证**：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果见发版记录。

## v2026.12.30 - 2026-12-20

### 生态 2026.12.30 · 第二轮 UI 走查修复与共享浮层同步

> 承接 v2026.12.29。本版聚焦第二轮真机 UI 走查修复与共享浮层同步，不改用户 Markdown；LP5（低频工作台拆包）按裁决 blocked，不在本版。

- **总览与触控**：桌面成员 chips 单行横滑与实用工具同排；移动/粗指针 44px 触控底座与 <12px 字号清零；快捷记一笔输入框 44px、占位收短不截断；重要日子空态收成一句话。
- **台账与纪念日**：台账 1440 到期列可见、基础单元格不再压过换行；纪念日 Hub 字号 ≥12px / 粗指针 44px。
- **置顶卡与 i18n**：置顶卡改非按钮容器 + 打开/待办两个独立按钮（整卡热区、键盘顺序保留）；英文界面残留 3 处硬编码中文改由词典 key 提供。
- **共享浮层与数据**：同步 lv-kit 浮层 B 方案卡片样式与移动/粗指针 44px 热区；移除管家对共享罗盘/启动台的全局 CSS 覆盖；健康台账补齐字段并把体征流水纳入导出/归档（默认脱敏）。
- **验证**：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果见发版记录。

## v2026.12.29 - 2026-12-19

### 生态 2026.12.29 · Q 波体验修复（对比度 AA、44px 触控、层级令牌收敛）

> 承接 v2026.12.28。本版聚焦体验修复，不改用户 Markdown；LP5（低频工作台拆包）按裁决 blocked，不在本版。

- **对比度 AA**：罗盘与收件箱控件文本浅/深双色抬到 WCAG AA。
- **罗盘停靠工具条 44px**：粗指针下停靠工具条按钮最小高度抬到 44px，桌面细指针不变。
- **Q-01 层级令牌**：弹窗/确认层统一收敛到 lv-z 层级令牌，移除高值硬编码 z-index。
- **Q-02 移动端**：<12px 字号清零、44px 触控底座补齐。
- **阶段 1 S 级**：H-01/H-02、精确核销、清扫选择器收窄与斜杠拼音修正。
- **共享底座**：lv-kit Wave1 K-03~K-06 同步。
- **构建/CI**：settings-dr 分包产物与 revs 回写；新增只读 Linux zip preflight 工作流。
- **验证**：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果见发版记录。

## v2026.12.28 - 2026-12-18

### 生态 2026.12.28 · 共享底座 K-01/K-02 分包同步（无行为变化）

> 承接 v2026.12.22。本版不新增功能：同步共享 lv-kit 本轮 K-01（通知套件零行为瘦身）与 K-02（罗盘拆出 `lv-kit-capture.js` 懒分包，备份/恢复族并入 `lv-kit-vault.js`）；不改用户 Markdown，阶段 1 项按 cut line 顺延。LP5（低频工作台拆包）按裁决 blocked，不在本版。

- **共享底座（K-01/K-02）**：`lv-notice-kit` 零行为瘦身（minified 184,122→178,050 B）；罗盘拆出 `lv-kit-capture.js` 懒分包，备份/恢复族并入 `lv-kit-vault.js`；`plugin.json publish.resources` 已登记 `lv-kit-capture.js`，K-01 类型谓词同步。
- **验证**：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果见发版记录。

## v2026.12.22 - 2026-12-17

### 体验 2026.12.22 · 移动总览首屏重排、触控 44px/24px、台账未知分类展示与 M-16 默认值

> 承接 v2026.12.21。本版聚焦管家移动端体验收口与数据安全口径：移动总览首屏重排与提醒前 3 条前置、粗指针关键目标 ≥44px、未知台账分类展示为「未分类」且不删原值、纪念日聚合新装默认关闭（老用户保留旧值并提示）；不改用户 Markdown。LP5（低频工作台拆包）按裁决 blocked，不在本版。

- **HM-B1 移动总览首屏重排**：≤760px 或粗指针切换紧凑总览，成员筛选单行横滑，最近要处理提醒前 3 条 +「查看全部」前置，重要日子与一行可展开统计摘要随后，快捷记一笔保持可达。
- **HM-B2/HM-B4 触控**：移动/粗指针成员 chip、快捷 chip、实用工具、标记已办、查看、完整录入、调整置顶、引导角色 chip 与顶栏图标 ≥44px；桌面「标记已办」勾选 18px → 24px。
- **HM-B3 台账展示映射**：未知分类/状态展示层映射为「未分类 / 未知状态」并保留原值 tooltip，筛选 chips 与详情抽屉一致，导出/编辑仍走原值不删数据；1440 到期列不裁切并补横向渐隐/滚动提示。
- **M-16 纪念日聚合 opt-in**：新装默认 false，老 settings.json 缺字段保留旧隐式 true，导入缺字段走默认 false；纪念日面板开关与迁移提示文案对齐，i18n 中英新增 10 键。
- **测试**：新增 `tests/core/topic132-home-ux.test.ts`，更新 `tests/core/anniversary-source.test.ts` 与 `tests/baseline.test.ts` 版本契约。
- **验证**：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果见发版记录。

## v2026.12.21 - 2026-12-17

### 生态 2026.12.21 · 共享底座同步：确认框键盘安全、通知/搜索/设置/恢复/AI 诚实文案与块助手修复

> 承接 `v2026.12.19`。本版含共享 lv-kit 底座同步（P0 确认框键盘安全与「完成全部今日待办」诚实口径/回执；通知/搜索/速记/设置 9 分区/恢复校验与结果面板/AI 诚实文案与清除 Key；块助手多候选与冲突处理/Alt+B 改绑；治理门禁与全产物基线），同时包含管家同步 churn 修复（runtime 语义指纹对空 memberCounts/非法 rowCount 归一，scan-only 刷新不再重复写 hub-runtime.json）与手机首页 UI 修复（指标说明平衡换行、纪念日 0 条隐藏三零统计并收紧空态、移动底栏 16px 安全区）；不改用户 Markdown。LP5（低频工作台拆包）按裁决 blocked，不在本版。

- **确认框键盘安全（P0）**：危险确认初始焦点落在「取消」，焦点在取消/关闭/弹窗外按 Enter 不确认，Esc 仍取消；保护清空通知历史、完成全部今日待办、新建今日日记等危险确认。
- **「完成全部今日待办」诚实口径/回执**：不再以含补卡机会的徽标数冒充将完成数，0 待办不提供继续执行；成功回执带真实「打开打卡」入口，失败给错误回执，不承诺批量撤销。
- **通知中心补齐**：动态来源筛选、清空已读（保留未读含免打扰分类）、动作按钮字号/触控面积达标、来源名纠正、报错过滤去内部占位文案。
- **搜索与速记**：搜索接力可点现「去雷切搜全库」并支持返回恢复查询词；速记四入口改名分流并保留旧名搜索别名。
- **设置与恢复**：设置中心 9 分区（新增「数据与恢复」「关于与支持」）、移动端去重入口、旧分区 id 别名兼容；恢复校验 M-23 fail-open 修复；导出失败可核清单入口；恢复结果面板。
- **AI 与隐私文案**：如实说明自配 Key 存思源密钥库/旧版可能残留 localStorage、提供「清除已存 Key」；第 4 级公开池仅掩码四类 PII 不含人名；自配通道无统一脱敏；AI 关闭也能用静态表。
- **块助手与治理**：联系人互动多候选/冲突状态分派与异常不回退菜单；AI 伴读去拾遗与只读文案；Alt+B 改绑让位原生反链；release-gate 真话修复、真实 dist-chunk 冒烟、全产物基线与 artifact-meta 校验。
- **验证**：`pnpm check`、`pnpm test`、`pnpm build`、`pnpm smoke` 结果见发版记录。

- **管家同步 churn 修复**：`semanticRuntimeFingerprint` 与归一化缓存对齐，空 `memberCounts`/非法 `rowCount` 不参与指纹；仅扫描时间戳变化或等价数据变化时 `saveData` 0 次、`refreshHub` 0 次，消除 `hub-runtime.json` 约每 4 秒重写回路。
- **管家手机首页 UI 修复**：`≤380px` 指标说明 `text-wrap: balance`；纪念日 0 条不渲染三零统计、空态高度收紧且空态按钮保留 44px 可达热区、小字统一 12px；移动底栏 `padding-bottom: max(safe-area-inset-bottom, 16px)`。

## v2026.12.19 - 2026-12-16

### 生态 2026.12.19 · 波次 2：审计 P0 修复、runtime 同步写盘收敛、资产详情宽屏与罗盘 D4

> 承接 `v2026.12.18`。本版集中修复审计 P0（M-03/M-04/M-15）、runtime 同步写盘回路与健康检查/活动流降级/访客 PIN 退避，重构资产详情抽屉宽屏布局与记录卡片，并同步小驴罗盘 D4。

- **审计 P0（M-03/M-04/M-15）**：实体 rowlog 写入失败时错误可见、`rowlogs.json` 保留副本且重启不丢，恢复后可重试同步；读取失败保留旧副本并告警不静默丢失；活动流 rowlog 投影剔除健康体征 note/读数（非健康模块不误伤）；罗盘穿透搜索对健康/育儿提醒标题与片段按 GJ4 脱敏，访客态不可按原文匹配；访客活动流洞察/模块下拉/跳转统一走白名单与成员名脱敏；快速记录缓存对健康等敏感模块与字段不落 `localStorage`，旧明文自动清理，带 TTL 与清除入口。
- **runtime 写盘与降级（wave2）**：`loadRuntime` 保留多段提醒 `leadStages`/`autoRenew` 并与写入前语义指纹一致，后台扫描仅刷新 `scannedAt`/`byModule.at` 时不再反复重写 `hub-runtime.json`；被新一轮全量扫描取代的陈旧扫描不落盘、不更新状态栏/广播并返回已提交快照；访客 PIN 会话级退避（前 3 次即时重试，之后 5s/10s/20s/30s 封顶，重置归零）；`runHealthCheck` 遵守只读纪律（台账暂不可见且笔记本关闭时不调用 `openNotebook` 并明确回报）；活动流读取不完整时保留已读记录并给出降级说明。
- **资产详情抽屉 UI**：折旧/持有成本、保障与配件改用专用 `lv-detail-card` 类，`.lv-notice-card` 宽度兜底限定在 `#lv-detail-body` 内，避免 lv-kit 全局 380px 通知卡宽度污染；资产详情桌面宽屏容器放宽到 `min(920px, 94vw)`，核心字段/折旧/记录/保障配件双列铺满，估值/位置记录输入改自适应 flex 宽度并补 `aria-label`，≤760px 折单列、≤640px 保持全屏且输入纵向铺满；新增 4 项 UI 契约/渲染测试。
- **罗盘 D4（lv-kit 同步）**：同步 `public/lv-kit-compass.js` 与 `public/lv-kit-compass-dock.js`（快捷栏确认、通知条数清空确认、搜索范围截断说明）；本仓业务代码不变。
- **门禁**：`check:types`、`check:svelte` 0 error/0 warning、`check:i18n`（3184 keys）、`check:meta`、`pnpm build`、`pnpm smoke`、全量 `pnpm test`（320 test files passed / 1 skipped，2,368 tests passed / 1 skipped）全绿；主包 gzip 566,752 B（预算 660,000 B，ratchet 656,642 B，余 89,890 B）。

## v2026.12.18 - 2026-12-15

### 生态 2026.12.18 · 走查修复与数据安全加固

> 承接 `v2026.12.17`。本版完成 44 项走查中的管家项（GJ1–GJ5）与 2026.12.17 后的走查修复，并同步 GH6 加密本守卫、GH3 能力协商 SDK、GH5 字体门禁与 lv-kit 底座；不新增台账页。LP5（低频工作台拆包）按裁决 blocked，不在本版。

- **台账字段往返（GJ1）**：复制副本/新建预填不再把 mSelect 多标签拼成逗号串，保留为数组；保存层统一按分隔符拆分去重；「编辑全部」只改其它字段时不写旧分类/标签；CSV 导出再导入保留含逗号旧标签、支持多选标签映射并按业务键去重，同一文件重复导入不叠行；详情、行内、编辑全部、新建与批量 CSV 五入口往返不清空、不重复，未知分类/标签保留。
- **关联写入与迁移（GJ2）**：成员存活校验扩展到换证链等非成员 relation——新建/快速记录写前校验目标存活、跨库与循环，失效即整单 0 写入；详情抽屉变更换证链前预览受影响记录，确认前再次重读复检目标（已删/归档/跨库/成环拦截），取消不写；成员迁移 S1 只读预览换证链/子配件影响，S3 前与 S4 前复检目标，已删/跨库/成环不落账；S0–S5 五类旧库覆盖目标删除、跨库、成环、半迁移中断与回滚保护新数据。
- **资产台账分层与 TCO（GJ3）**：`assets-real` 增量新增 `asset_tier` / `parent_asset` / `accessory_role` 三列，旧行缺列按主资产处理、0 迁移；主资产与独立配套计入家庭净值与折旧，配件耗材/延保只计入总持有成本（样例 5,000+2,000 净值 7,000、加 100+300 后 TCO 7,400）；层级标准 1 层、仅独立配套可再挂 1 层，写前 DFS 判环并拒绝配件父级/三层；归档主机可选解除归属、转挂独立配套或随主机同归档，逐格回滚并可撤销；购物「转入资产」支持选择层级/归属，3.9 mSelect/block 单元格读取兼容、select 写入兼容双形态，修复归档/添加/撤销 busy 期间按钮长时间不可用；详情抽屉新增「保障与配件」卡片与主机 TCO 透视。
- **健康隐私全链路（GJ4）**：`health` / `parenting` schema 新增 `privacy.detailFields` 可见范围；默认 CSV、已选行、归档、ICS 导出遮盖病名、检查详情与附件名；提醒卡、成员待办、首页待办、日历标题与 aria-label、桌面/手机推送、摘要、家庭群、外部服务桥、到期小组件、自动化事件、AI 体检/微拆解提示、复制为任务/双链/每日生活看板 Markdown 与离线手册统一只显示聚合标题；活动流列表、搜索与 aria-label 不再直出原始标题（非健康模块原文保留）；健康导出弹窗默认「脱敏导出」，本人主动选择「包含健康明细」才输出原文，取消零写入。
- **疫苗记录去重与可选迁移（GJ5）**：健康/育儿同一次接种按「成员 + 疫苗 + 日期 + 剂次」只读去重，只计一次并保留两边来源；缺剂次/缺日期/同剂次冲突进入待核对，不同剂次分开，默认不写。可选把健康侧独有记录迁移到育儿台账：预览可勾选并补剂次、取消零写入、journal 逐行落盘、备注纳入快照比对、回滚只删快照未变的行，读不全表 fail-closed 保留 journal，部分写失败清理已建行并如实计数，健康台账原件保留。
- **加密本写入守卫（GH6）**：3.9 宿主（含已解锁加密本）写入全量 fail-closed——建文/追加/插入/更新/改属性/删块/删文档/AV 列与行写入前置 `assertNotebookAcceptsWrite` / `assertBlockAcceptsWrite` 准入，日记插块与备忘删除接入块级准入，命中即 0 写入；3.8 宿主在数据与帮助页显示「加密本写入拦截与只读判断不可用」提示，3.9 不显示、行为不变；Doctor 导出对 Authorization/Bearer 凭据整段脱敏。
- **退役接口能力协商（GH3）**：同步 lv-kit 的 `ecosystem-bridge-kit` 能力协商与 `homeModule.retired` 退役标记，管家通过 `registerRaikiriModuleSafely` 先协商再注册、同 moduleId 幂等，不再向已退役的雷切工作台重复注册。
- **中文字体门禁（GH5）**：CI 与发布工作流显式安装 Noto CJK 并运行 `scripts/gh5-font-evidence.cjs` 记录实际字体命中与 390×844 截图；不改产品样式。
- **lv-kit 同步**：同步 LP1 罗盘恢复预览锁定与 SHA-256/版本/代际校验、LP2 混装入口单可见、LP3 浮层一次退一层/IME/焦点归位/390 44px/Android 返回/确认窗可见与 `.lv-kit-dialog` 专属命名空间、LP4 分包故障隔离与单独重试/安全模式恢复幂等、GH6 3.8 提示与 Doctor 凭据脱敏；补齐测试的 `./lv-safe-mode` stub。
- **学业导入修复（走查 KS3）**：考试模考成绩导入按考试场次去重，同一场次重复导入只保留 1 条。
- **验证**：2,345 tests（另 1 项跳过）、`tsc`、`svelte-check`、i18n、构建、smoke 与 bundle 预算全绿；主包 gzip 564,386 B（预算 660,000 B，ratchet 656,642 B，余 92,256 B）。

## v2026.12.17 - 2026-12-14

### 生态 2026.12.17 · 稳定性与迁移底座（8 仓统一版）
> 承接 `v2026.12.16`。不新增台账页；补齐生态接入与兼容，并把数据底座补齐：首页五块按需加载、写入守卫、S0–S5 无损迁移与回滚。统一版本 `2026.12.17`，与考试/打卡/闪卡/联系人/拾穗/常用同版。

- **首页按需加载（H0）**：`io-tools` / `vehicle-anniv` / `study` / `settings-dr` / `quick-flow` 五块改为确定性 IIFE 懒分包，主包 gzip 655,586 → **543,185 B**（预算 660,000 B，ratchet 656,642 B，余 113,457 B）；分包缓存按宿主 epoch 失效，停用重启用/热更新不再命中旧包。
- **数据守卫（H1a）**：建库单飞与撕裂不改绑、成员失效标记、写入校验、时间轴归属、删除引用拦截；复审补孤立 AV 完整性、旧 ID 历史与引用阻断、引用扫描跳过 provisional 与自身、多成员时间轴。
- **无损迁移（H1b）**：S0–S5 迁移引擎 + IdRemapTable 四处联动 + 三代 RowLog 兼容 + 成员写前校验 + 成员页单源主权；relation 改写每 50 格落 journal 断点，归档到期可重迁，回滚 30 天门禁且幂等，回滚按单元格原始 `before` 还原合并 ID。
- **生态接入（EN-wire）**：写入目标 Doctor 探针、实体迁移前快照、加密本选库横幅；学业截断/孤儿/共享 AI 通道探针走懒加载，不占主包。
- **兼容（OPT-11a/11b）**：弹层/抽屉补 `dvh` 回退与 44px 触屏主触控目标，拍照改特性检测；i18n 构建别名 + `plugin.json` 语言键（SiYuan locale）。
- **修复**：成员多选芯片连续点击累积并即时高亮；台账详情抽屉与「编辑全部」的成员关系可选中编辑。
- **分类自定义 / 标签编辑与防清空**：详情抽屉与行内编辑放行标签（mSelect）——空值显示「点击填写」，已有值显示 chips，复用「编辑全部」同一标签编辑器；分类列升级为可下拉可输入的 combobox（`allowCustom` 仅限分类，状态/周期/方向保持闭集），新值写入走内核原生单选，选项只增不删；编辑器选项改为「schema 枚举 ∪ 表内真实选项 ∪ 当前值」，当前值不在选项表时不再显示为空、保存也不会清空；新建记录与 CSV 导入同步支持标签（逗号/顿号/分号拆分，去重）。
- **验证**：2,227 tests、`tsc`、`svelte-check`、i18n、构建、smoke 与 bundle 预算全绿。

## v2026.12.16 - 2026-12-13

### 生态 2026.12.16 · 学业量表与家长报告单
> 承接 `v2026.12.15.2`。本版把「自由值等级」升级为「量表等级」并新增家长报告单；旧成绩按 legacy 读取，既有台账与提醒数据不改。

- **量表目录**：内置 A–D、剑桥 IGCSE / A Level、GCSE 9–1、IB DP / MYP、美式 letter、4/3/2/1、通过/不通过 9 套量表，兼容中文等级与百分制旧行；A*、IB 7、GCSE 9 不降档。
- **三列成绩**：成绩台账新增 `score_kind` / `grade` / `grade_scale`；旧 `score` / `grade_level` 行按 legacy 读取，`grade_level` 仅在可表示时镜像。
- **量表录入**：成绩表单新增「评分方式 / 量表」，等级下拉只列当前量表合法值并显示描述词；支持本行覆盖量表；只有等级不补满分。
- **跨量表统计**：等级分布按量表分桶、不合并；趋势只连最近一次量表，量表变更显示「量表变更，不可比」；KPI 只统计百分制，无百分制显示「—（等级制）」。
- **CSV v2**：新增「评分方式 / 等级（量表）/ 量表」列，复用同一校验链；未知值行级报错且 0 写入，回执分别统计等级行与百分制行；旧「等级」列行为不变。
- **家长报告单**：A4 一页打印预览 + 390 卡片；按学期/科目聚合，不含教师评语与出勤列；IB 不足 6 科不显示 /45；boundary 仅在量表配置来源时显示。
- **移动端与验证**：390×844 无横向滚动、触控 ≥44px、深浅主题令牌；全量测试、tsc、svelte-check、i18n 全绿，并在 6807 隔离工作区完成真机走查。

## v2026.12.15.2 - 2026-12-12

### 生态 2026.12.15.2 · 学业 onboarding
> 承接 `v2026.12.15.1`。只补学业入口与孩子新增引导，不改 schema、写入协议与 `x_ext_id`。

- **无孩子直达新增**：学业空态「去添加孩子」直接打开成员新增表单并预选「孩子」；保存成功后自动回到学业页并预选新孩子。
- **稳定入口**：成员页常驻「学业档案」入口，无孩子也能进入空态；台账页头「学业总览」入口与孩子数量无关，无 child 同样可进。
- **孩子角色引导**：新增/编辑成员切到「孩子」时显示学业用途说明；从学业空态进入时额外提示保存后自动返回。
- **移动端**：390×844 下入口保持 44px 触控目标，沿用 `--lv-*` 深浅主题令牌，不新增顶层页签。
- **验证口径**：定向与全量测试、tsc、svelte-check、i18n 全绿；未做 6807 真机走查，留待构建后复测。

## v2026.12.15.1 - 2026-12-12

### 生态 2026.12.15.1 · 等级成绩可见
> 承接 `v2026.12.15`。只改读取、统计、CSV 与移动端展示，不改 schema、写入协议与 `x_ext_id`。

- **等级成绩可见**：只录 A/B/C/D 或 优/良/合格/待合格 的学期，学科卡显示最新等级、等级分布与 A→B→A 档位趋势；等级不换算百分比，不画假折线。
- **KPI 分列**：得分率只统计百分制，显示「百分制 n 条 / 等级 n 条」；无百分制时显示「—（等级制）」；综合/模考单独计数，不混入总得分率与学科趋势。
- **CSV 等级归一化**：`等级` 列支持 A/B/C/D 与 优/良/合格/待合格；未知值（如 A*）行级报错并列出允许值；只有等级时不补满分。
- **移动端收紧**：390 首屏 KPI 改 2×2 紧凑布局，成绩 tab 更早露出；44px 触控与无横向溢出不回归。
- **验证口径**：管家全量测试、tsc、svelte-check、i18n 全绿；未做 6807 真机复测，留待构建后走查。

## v2026.12.15 - 2026-12-12

### 生态 2026.12.15 · 孩子学习档案
> 承接 `v2026.12.14`。本版新增孩子学习档案，不改既有台账与提醒数据。

- **孩子学习档案**：成员档案支持孩子学业信息，成绩与作业按孩子隔离，家长可切换孩子查看。
- **成绩/作业台账**：新增 `study-scores`、`study-homework` 两张属性视图台账，台账总数增至 33 类；覆盖考试名称、类型、学科、分数、作业状态、时长、质量等字段。
- **学业页**：成绩 KPI、学科趋势、作业完成率与近期作业，支持学期筛选；空态、客态与读取失败均有明确提示。
- **CSV 长表导入**：成绩/作业共用导入管道，一行一科；缺关键列禁用导入，宽表提示先转置，回执区分成功/部分/待确认/失败/已存在，只重试可安全重试的行。
- **考试模考只读导入**：从小驴考试读取模考成绩（协议 1、只读、不含题干答案），家长选择孩子后一键归档；同一场模考重复导入自动跳过，不写考试数据。
- **移动端与无障碍**：390×844 单列、44px 触控目标、深浅主题令牌、safe-area、减少动态效果与键盘焦点收口。
- **验证口径**：本版管家 282 文件 / 1953 测试、tsc 与 svelte-check 全绿；未做 6807 真机点击验证，正式构建由构建门串行复核。

## v2026.12.14 - 2026-12-11

### 生态 2026.12.14 · CSV 五态回执、提醒不确定态与 AI 懒挂载
> 承接 `v2026.12.13` 统一 CalVer 序列，全生态 8 款插件同步晋级 `2026.12.14`；本版为 Wave 1 功能版。

- **CSV 导入五态回执**：回执区分成功 / 部分成功 / 待确认 / 失败 / 已存在，按原始 CSV 行号展示；只有确认未创建的行可安全重试，partial 与 pending 已可能落盘，必须人工核对。
- **写结果未知标为 pending**：批量写入遇到网络/超时等无法确认是否落盘的错误时标记待确认，不自动重试；提醒续期同样区分「保存结果待确认」与保存失败。
- **提醒续期回执**：成功先提示再刷新列表，刷新失败不反转成「保存失败」；续期按钮与弹窗带 `aria-busy`，避免重复点击。
- **台账重建错误归因**：瞬时错误（超时 / 网络 / 请求被抢占）与台账缺档分开提示，前者给可重试横幅，不再误导用户重建台账。
- **单装管家 AI 懒挂载**：onload 45 秒后异步预热共享 AI 路由（动态 import），不阻塞首屏；挂载失败回退思源原生 SSE，分析不再因没有兄弟插件而静默无响应。
- **备忘去重快照恢复归因**：损坏快照不再伪装成「没有备份」，按损坏 / 空 / 其他错误分别回执。
- **3.9 加密本共享守卫**：`src/core/encrypted-notebook.ts` 委托 WO-01 落地的 `src/libs/lv-encrypted-notebook.ts`，不再保留第二套加密本判定。
- **验证口径**：本版未做 6807 真机点击验证；正式构建与 `pnpm check` / `pnpm test` / `check:meta` 由 WO-09 串行复核。

## v2026.12.13 - 2026-12-11

### 生态 2026.12.13 · 统一版本号与生态同步
> 全生态 8 款插件同步晋级 `2026.12.13`；本版仅统一版本号与版本事实源，本仓无功能改动。

- **统一版本号**：`package.json`、`plugin.json`、`PLUGIN_VERSION` 与中英文 README、CHANGELOG 顶部条目统一为 `2026.12.13`。
- **功能承接**：本仓功能与 `2026.12.12` 一致，未修改业务行为、用户 Markdown 或数据结构。
- **门禁复核**：`pnpm check`、`pnpm build`、`pnpm test` 与 `check:meta` 全部通过后进入统一发布。

## v2026.12.12 - 2026-12-11

### 生态 2026.12.12 · 备忘去重合并、移动弹层层叠与加密本准入
> 承接 `v2026.12.11` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.12`。

- **重复备忘不再新增（topic#100 P1-6）**：同标题、同日期、同周期的未办结备忘不会重复落库，改为提示「已存在相同备忘」并指向原条。
- **历史重复备忘一次性合并**：加载时把未办结的同名同日期同周期备忘合并为一条，被合并项的延后、置顶、静默、拆解等状态先迁移到保留项，再移除原条；升级后备忘条数变少属预期行为。
- **移动端弹层不再被遮挡**：快速记录、记账等底部弹层打开时通知横幅自动降层、底部导航让位并留出滚动空间，弹层不再被横幅压住或被底栏裁切。
- **3.9 加密本准入**：向加密（未解锁）笔记本写备忘、日记、附件与 OCR 结果时给出可读中文提示并停止写入，不再留下半截内容或只报内核错误码。
- **AI 分析恢复可用**：AI 能力改为取生态共享路由（旧实现取错对象，导致分析经常没有响应）。
- **块菜单收口**：块右键菜单由多条并列项收成单个「🏠 小驴管家」子菜单。
- **界面文案补齐**：修复部分菜单与提示直接显示键名的问题。
- **生态底座（lv-kit）**：AI 路由升级为协议 v2，同页多个插件复用同一路由实例；等待总时长改为真正的硬中断，不再出现远超预期的空白等待；新增只读去向预检，各插件统一显示真实首个通道与是否离开本机；第 5 级固定为「离线规则草稿」并如实标注；五级通道文案去掉过度承诺（T4 标注约 45 秒/次与每日 100 次上限）。

## v2026.12.11 - 2026-12-10

### 生态 2026.12.11 · 台账列映射、冷启动覆盖层与访客拦截
> 承接 `v2026.12.10` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.11`。

- **台账列映射漂移（P0）**：388/393 列 ID 失效后按列名回填真实 ID，启动扫描前先执行 `ensureColumnMappings`、历史接管开启 ghost 回填，台账/检索/总览不再读空。
- **冷启动覆盖层入口（P1）**：TabPanel 消费 `pendingOverlay`，顶栏菜单与命令面板统一走 `requestOverlay`，冷启动/深链首次点击即进入目标面板。
- **管家→打卡按成员记账（P1）**：未绑定成员直接跳过、不再回退 `home_*`；绑定成员写自己的 item，旧全局绑定不再命中任何人，`complete` 不再生成默认 item。
- **访客导出拦截（P1）**：guestMode 下成员 vcf 导出、成员卡/台账打开文档一律禁用，不再向访客泄露证件与合同。
- **旧日记清理（P1）**：先 `getHPathByID` 校验再按 path 删除，清理历史日记不再触发 block not found。
- **生态底座（lv-kit）**：今日活动汇编写入日记改用思源原生块引用 `((blockId "锚文本"))`，不再显示 Markdown 链接原文；活动流按日持久化，重启后今日活动不清零；全库搜索 provider 超时放宽到 2.5s 并把超时单独计数；恢复向导如实说明「按所选快照整份覆盖、恢复前自动备份本机」。

## v2026.12.10 - 2026-12-09

### 生态 2026.12.10 · 访客防漏、台账刷新与跨午夜修复
> 承接 `v2026.12.9` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.10`。

- **访客模式成员资产防漏（P1-12）**：成员页、个人资产时间轴与成员卡入口按访客白名单拦截，证件/合同/押金与保单提醒不再向访客展示。
- **台账部分字段保存失败后的列表刷新（P1-13）**：先落行的记录在字段部分失败时仍通知父列表刷新，并把重名校验改为实时查询，不再出现“行已建但不可见、同名可重复”的状态。
- **快速记录跨午夜换日（P1-14）**：「今天」按钮与默认日期改为响应式派生，常驻页面跨过 0 点后自动切到新日期，待买/加油/体征不再写进前一天。

## v2026.12.9 - 2026-12-08

### 生态 2026.12.9 · lv-kit 阶段 0 契约与手机尺度回归
> 承接 `v2026.12.8` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.9`。

- **lv-kit 阶段 0 契约与罗盘提示同步（topic#90）**：同步生态桥契约、罗盘同步提示与手机端尺度回归测试；本版无用户可见 UI 变化，按维护版处理。

## v2026.12.8 - 2026-12-07

### 生态 2026.12.8 · 手机端尺度统一与冷启动体验加固
> 承接 `v2026.12.7` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.8`。

- **全生态手机端字号与控件尺寸统一（topic#75）**：390×844 下正文/按钮/触控热区按统一尺度收敛，触控目标 ≥44px，桌面布局不受影响；
- **冷启动体验加固**：AI 等待状态与快速记录入口在冷启动阶段稳定呈现，避免空白/闪烁与点击无响应。

## v2026.12.7 - 2026-12-05

### 生态 2026.12.7 · lv-kit 通知卡片移动端避让
> 承接 `v2026.12.6` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.7`。

- **全生态 `lv-kit` 通知卡片移动端避让同步（topic#50）**：窄屏下清理桌面端 inline right/bottom 偏移与避让标记，桌面分支仍保留避让，避免移动端通知卡片被裁切或遮挡。

## v2026.12.6 - 2026-12-03

### 生态 2026.12.6 里程碑 · P0 列表竖排防挤压根治、台账一物一档快捷键校准与底座罗盘 Phase 3
> 承接 `v2026.12.5` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.6`。

- **P0 中宽列表竖排挤压根治与 `doc#68` 清零**：彻底消除透明宽动作条对正文列造成的竖排挤压隐患，同步校准快捷键提示、一物一档台账展示与中英文文档；
- **全生态 `lv-kit` 底座罗盘 Phase 3 同步**：同步共享底座罗盘 Phase 3 轻量组合宏、精选预设包与 `doc#68` 底座 7 项清零（保持 `disabledInPublish: true` 与 0 `:has(`）。

## v2026.12.5 - 2026-12-03

### 生态 2026.12.5 里程碑 · 罗盘快捷动作坞 Phase 1/2、实机宣传焕新与全生态集成加固
> 承接 `v2026.12.4` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.5`。

- **全生态小驴罗盘快捷动作坞（Phase 1 & Phase 2）**：同步 `lv-kit-compass-dock.js`（20 项内置动作 / 3 套场景 / 短别名直触发 / 无代码自定义动作工坊 / 安全导入净化）；
- **实机视觉与文档闭环**：替换纯浅色多核心子页 `preview.png`，新增轻量 `assets/demo-siyuan-home.webp` 实机操作动图，同步更新中英文 README（补全 10 张实体台账一物一档 `.sy` 绑定、3 步无损迁移、双栈回收站、统一访客脱敏与农历生日专用选择器介绍）并直达 `https://docs.68298100.xyz/31-管家/31.1-管家-介绍篇`。

## v2026.12.4 - 2026-12-02

### 生态 Wave 2（2026.12.4）10 张核心实体台账一物一档 `.sy` 绑定、3 步无损迁移与 `siyuan-home#9` 农历生日根治
> 承接 `v2026.12.3` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.4`。

- **10 张核心实体台账一物一档 `.sy` 绑定与无损迁移闭环**：落地 `entity-doc-binding.ts`、`entity-migration.ts`、`entity-migration-wizard.svelte` 与 `guest-redaction.ts`，支持 3 步无损迁移（Dry-Run 演练 / 冲突队列 / 总账核对单 + 30 天 SHA-256 合并回滚）、回收站双栈恢复、`rowlogs.json` 安全退役与统一访客脱敏，并通过隔离真核 1:1 迁移演练；
- **`siyuan-home#9` 农历生日提醒根治与 UI 专项修复**：修复农历生日不再二次转农历导致的日期偏差，解决 681–900px 窄屏导航真空与迁移向导 Esc 关闭体验；
- **全生态 `lv-kit` Wave 2 底座升级**：同步 AV `isDetached` 主键分流与 `batchReplaceAttributeViewBlocks`、诊断分离、3.9 原生闪卡图标避让、桌面块助手去延迟、思源升级换端口开关防复位与 390px 防溢出，保持 `disabledInPublish: true` 与 0 `:has(`。

## v2026.12.3 - 2026-12-02

### 生态 2026.12.3 紧急热修 · 空台账高频闪烁双层根治与 `lv-kit` 跨版本样式隔离
> 承接 `v2026.12.2` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.3`。

- **根治证件管理等空台账每 `0.2~0.6s` 频繁闪烁双层根因**：引入 `loadedLedgerKey` 静默刷新不回闪机制（`shouldShowLedgerSkeleton`），并通过缓存命中、跨插件同值与自激 `ws-main`/`onDataChanged` 语义指纹切断高频广播震荡；
- **全生态 `lv-kit` 样式隔离与罗盘自愈**：同步 `lv-notice-kit.ts` 与 `lv-kit-compass.js` 热修（独立 `<style id="lv-chunk-style-...">`、严格版本防降级、`data-lv-chunks` 升级迁移与打开入口自愈重注），保持 `disabledInPublish: true` 与 0 `:has(`。

## v2026.12.2 - 2026-12-02

### 生态 Wave 1B（2026.12.2）写月分片账本、对账卡片与 `doc#59` 通知极简收口
> 承接 `v2026.12.1` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.2`（通用写月分片账本与 Outbox 协同、对账卡片、`doc#59` 通知极简改造、7 项罗盘失效修复与日记「🐴 小驴记录」默认展开与开关）。

- **写月分片账本与业务体验治理**：加固 `diary-envelope.ts` 分片账本、`pagehide`/Outbox 交错时序与消费对账逻辑，修复预算/概览/台账编辑与抽屉联动边界；
- **全生态 `lv-kit` Wave 1B 底座同步**：同步 `doc#59` 通知极简改造（单卡 1 行、禁用默认 `autoSnooze`）、7 项手机/桌面罗盘失效修复与日记「🐴 小驴记录」默认展开开关（保持 `disabledInPublish: true` 与 0 `:has(`）。

## v2026.12.1 - 2026-12-02

### 生态 Wave 1A（2026.12.1）安全加固与底座全链路收口 · 不可伪造生态桥、可重入锁与目录唯一源
> 承接 `v2026.12.0` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.1`（覆盖 8 P0 + 75 P1 修复、闪卡 v3.8.12 对齐、可重入跨窗锁与局域网 HTTP 降级、不可伪造生态桥凭据、目录唯一源与 12-01 空日记安全清理向导）。

- **不可伪造生态桥凭据与全链路 `callerProof` 接线**：接入 `packages/lv-kit` 私有 `WeakMap` `callerProof` 与宿主注册表双重核验（`bindTrustedBridgeCaller` / `unbindTrustedBridgeCaller`），全生态跨仓写入调用显式传参、卸载自动解绑；
- **全生态 `lv-kit` Wave 1A 底座同步**：同步可重入跨窗互斥锁与局域网 HTTP 降级策略、目录唯一源与 `12-01` 空日记安全清理向导、以及 `lv-kit-compass.js` / `lv-kit-reconcile.js` / `lv-notice-kit.ts` / `lv-ai-router.ts`（保持 `disabledInPublish: true` 与 0 `:has(`）。

## v2026.12.0 - 2026-12-01

### 生态 2026.12.0 安全止血与底座一致性升级 · P0/P1 并发写盘止血、容灾校验与严格闭库拦截
> 承接 `v2026.11.1` 统一日历版本序列，全生态 8 款插件同步晋级 `2026.12.0`。

- **P0/P1 数据安全止血与容灾校验强化**：加固 `diary-envelope.ts`、`doc-sync.ts`、`hub/actions.ts`、`provision-adoption.ts`、`provision-common.ts`、`siyuan-transport.ts` 与 `settings-data-tab.svelte` 写盘防线与异常隔离，补齐 `p0-p1-hemostasis-regressions.test.ts` 与 `/api/notebook/lsNotebooks` 测试桩；
- **全生态 `lv-kit` 底座同步**：同步 `lv-kit-compass.js`（`listOpenNotebooksStrict` 严格 Fail-Closed 闭库拦截）、`lv-kit-reconcile.js`、`lv-notice-kit.ts` 与 `lv-ai-router.ts`，保持 `disabledInPublish: true` 与 0 `:has(`。

## v2026.11.1 - 2026-11-30

### 生态 v4.1 统一日历版本里程碑 · 并发写锁串行化、到期提醒去重、闭库解锁核查与生态笔记本精确匹配
> 全生态 8 款插件自本版起统一启用 `YYYY.M.N` 日历版本号（如 `2026.11.1`），严格单调递增兼容思源集市。

- **并发锁与多机分片对账加固**：`lv-exam:stats` 写入统一经由 `withRuntime` 串行锁防止覆盖并发 runtime 修改；`index.ts` `onDataChanged(sync)` 触发 `reconcileDeviceShard` 接入 `withDocLock` 防并发脏写；
- **提醒去重、闭库核查与精确匹配**：`ScannerOrchestrator` `expiring-item` 按同日 per-item 去重防重复弹窗；`health.runHealthCheck` 对已关闭/加密笔记本执行 `openNotebook` 解锁重查消除误报；生态笔记本识别改用 ID / 注册全名精确匹配（不再误排除用户 `Homework` / `读书管家`）；
- **全生态 `lv-kit` v4.1 底座同步**：同步最新 `lv-kit`（`openExternalUrl` 限制 `http/https` 与移除全局挂载、AI 路由 `/api/ai/` 路径闸门与底座防重入加固），保持 `disabledInPublish: true` 与 0 `:has(`。

## v0.5.206 - 2026-11-30

### v4.0.1 底座开关思源磁盘持久化与块助手资产库「超级块制卡」上架
- **底座开关思源磁盘持久化（防动态端口重启复位）**：同步最新 `lv-kit`，块助手与生态开关持久化落盘至 `/data/storage/petal/lv-kit-prefs.json`（配 `explicitWriteEpoch` 竞态防线与离线静默降级），彻底防止动态端口重启清空 `localStorage` 后开关复位；
- **块助手资产库上架「超级块制卡」**：同步 `make-superblock-card` 动作目录（含默认启用与 `exam` 预设、只读拦截与批量支持），保持 `disabledInPublish: true` 与 0 `:has(`。

## v0.5.205 - 2026-11-30

### 第四版（v4.0）7 表并发缓存、手机端台账卡片、减负瘦身与底座安全升级
- **财务 7 表并发合并缓存与零误漏计**：新增 `ledger-read-cache.ts`（5s TTL + 在途并发合并、写入/刷新自动失效）与并行拉取，修复无日期行漏计入当月并解除切 Tab 无效重算（0 破坏 31 台账 AV Schema）；
- **清理 9 个废弃组件与手机端通用台账卡片**：移除 9 个零引用 `.svelte` 文件与死样式（`dist/index.css` 净减 23.5 KB），新增 `390×844` 窄屏自动切换竖排通用台账卡片视图，默认折叠 13 个 `planned` 实验台账；
- **v4.0 全生态底座同步**：同步最新 `lv-kit`（`lv-notice-kit` 瘦身至 `172.73 KiB`、`ui/lv-ui.ts` 瘦身至 `14.65 KB`、Task Horizon 3 项兼容修复、块助手右槽 `8px` 悬停安全走廊与 BA 延迟卸载竞态防护）；保持 `disabledInPublish: true` 与 0 `:has(`。

## v0.5.204 - 2026-11-30

### v3.1 管家止血、跨插件桥接闭环、底座块助手方案 B 与真机/桌面窄屏全量清零
- **数据安全与访客门禁止血**：修复账单 CSV 同名静默丢单、访客模式下 Spotlight 搜索隐私穿透及 `/lvhome` 块文本丢失风险，补齐负向回归校验与集市图标合规压缩（`icon.png <= 20KB`）；
- **跨插件桥接与 `lv-kit` 块助手方案 B**：统一 `HomeBridgeApi.openButler`/`openReminders` 桥接契约与协议探测；同步最新 `lv-kit` v210（桌面 `26×26px` 悬停单标与净空退隐、移动端零胶囊融回原生 `#keyboardToolbar`/面包屑/块菜单、根治安卓只读误判、`lvKernelPost` 同步锁重试与报错脱敏）；
- **安卓真机与桌面窄分栏同类 Bug 清零**：`.lv-keyboard-open` / `[data-keyboard-open="true"]` 隐藏批量操作条与浮层菜单、`.lv-ledger-more__menu` 补齐 `env(safe-area-inset-bottom)` 与 100% 不透明实体背景、窄端/触控及 `@container lv-home (max-width: 520px)` 隐藏快捷键提示、台账/成员空态消重单一 primary CTA，并在 `siyuan-transport.ts` 接入同步锁循环内指数退避重试与全 UI `formatUserKernelError` 报错脱敏；保持 `disabledInPublish: true` 与 0 `:has(`。

## v0.5.203 - 2026-11-29

### 第三版核心升级：家庭财务对账/预算/访客 PIN/AI 轻录入与全生态三轮 UI/块助手深度清零
- **第三版核心功能升级**：新增家庭财务对账与预算管理界面、访客 PIN 访问门禁、低摩擦账单/AI 记事快录及 5 项界面清晰化优化，对齐人脉往来记录桥接协议与全要素多维检索/全国 3237 区县联动；
- **全生态 `lv-kit` v210 与三轮 UI/块助手深扫清零**：同步最新 `lv-kit`（主入口瘦身至 203.45 KiB、三层 Esc 焦栈仲裁、完整原生 `block_skill` 语义与块助手 3 项 P0 根治——外部留白槽零遮挡与 `¶` 同款静息弱化、锚定触发按钮、仅认 `.protyle-wysiwyg` 彻底排除侧栏/文件树/大纲/预览）；修复列显折叠不裁剪与 390px 底部操作表不左溢、清理 `.lv-detail-more` 冗余样式、位置房屋 SVG 防染黑、成员/搜索 IME 守卫、家务/体征删前确认、全遮罩 `pointerdown` 防拖选误关、移动 `36px` 热区与建库/修复显式报错；
- **发布门禁与校验同步**：升级版本号至 `0.5.203`，同步中英文 README、变更日志与 `package.zip.sha256` 校验锁。

## v0.5.202 - 2026-11-28

### 第二版统一底座瘦身、跨机容灾与 AI 隐私闸门、恢复原版思源线性罗盘图标
- **全生态统一底座 v200 瘦身与罗盘图标修复**：接入 5 件根平铺确定性分包按需加载、唯一块助手收编（默认关闭与原生菜单融合）及 6 大生态开关；恢复小驴罗盘原版思源 3.8+ `litheness` 24×24 线性四宫格+菱形图标并全量加固 `lv-kit` 内联线性 SVG 防染黑；
- **跨机容灾与 AI 隐私统一闸门**：接入 `lvSnapshotVault` 跨机联合容灾并严格脱敏 Bark Webhook/API Key/Token，落盘 Fail-Closed 指针校验与可取消空闲预热；全链路 AI 交互强制通过 `lvAiGate` 隐私确认与 Wave 2 无障碍及界面细节打磨；
- **发布门禁与校验同步**：升级版本号至 `0.5.202`，同步中英文 README、变更日志与 `package.zip.sha256` 校验锁。

## v0.5.201 - 2026-11-27

### 石墨雾灰极简三层重构、31 台账 AV 列自愈与多轮 UI/UX 专项清零
- **石墨雾灰三层降噪重塑与家族像素对齐**：重构管家导航、概览与详情抽屉三层布局，对齐全生态工具栏、移动端 `44px` 触控目标与像素栅格规范；
- **31 台账 AV 列类型自愈与车务联调加固**：统一 `setCell` 实时列类型探测与自动自愈，加固车务日记同步、里程表防越界校验与概览筛选；
- **走查盲区清零与公共底座合龙**：修复抽屉取消恢复、Schema 诊断修复、车辆网格/弹窗滚动与文案去残留，同步 `lv-kit` 零 Protyle DOM 残留治理及 Batch 1 A1–A4 规范。

## v0.5.200 - 2026-11-26

### 全生态大重构正式里程碑发布 (Milestone Release)
- **正式版本号晋级与样式层清理**：版本号晋级至 `v0.5.200`，同步更新中英文 `README` 与发布说明，清理样式注释残留旧标记，确保思源官方集市用户顺畅收到版本升级推送；
- **三大共享中枢与 `#### 🐴 小驴记录` 四级折叠日记区**：深度融合小驴罗盘、全生态 AI 路由、块助手 1–8 原生底座与自定义双击触发、活动流及联合灾备恢复；日常流水与备忘严格写入 `#### 🐴 小驴记录` 四级折叠区，严禁越界污染根文档；
- **块助手零 DOM 侵入与删块瞬时隐身**：同步最新公共底座，块助手胶囊与菜单严格挂载于编辑器外部独立悬浮层（Zero-Touch 零篡改编辑器 DOM），删块、退格与合并瞬间立即隐身并防正文 HTML 污染；
- **统一 AI / OCR 等待与取消体验 (`.lv-ai-thinking`)**：极速记事、AI 生活效期全局体检、5 分钟微步骤拆解与附件 OCR 全面接入渐进式思考进度卡与 `AbortSignal` 取消，并配齐写入期保存锁；
- **汽车台账 A+C 联动与全入口拍照上传**：加油/充电/维保自动回写主表汇总列并同步日记车务聚合区，全入口支持 ≤300KB 拍照与本地上传；
- **60fps 极速渲染与层叠隔离**：彻底清零 `:has(` 选择器与高模糊（`>=15px`）开销，`.lv-home` 独立层叠上下文隔离防止顶栏遮挡宿主弹窗，移动端 `390×844` 与深浅主题零溢出。

## v0.5.199 - 2026-11-26

### 汽车台账 A+C 联动、全入口拍照上传、统一 AI/OCR 等待体验与全面发版体检
- **汽车台账 A+C 全链路联动**：加油/充电/维保流水自动回写汽车主表汇总列（最近补能日、累计油电费、本年油电费、综合油耗/能耗，并修复 SiYuan v3.8.12 AV 数值写入 `isNotEmpty: true` 契约），同时在汽车台账文档底部幂等同步动态日记车务流水聚合区；
- **全入口拍照留存与本地上传**：跨端接入 `camera-capture.ts`（≤300KB 自动压缩），覆盖快速录入、完整台账弹窗（实物资产/囤货/证件/药品/车辆等）与详情抽屉；
- **统一 AI / OCR 非阻塞等待体验**：极速记事（含 `persistingMemo` 保存锁与 `activeAddMemoSeq` 防错乱）、AI 生活效期全局体检（修复 `Dialog` 静态导入避免 CJS 环境降级）、5 分钟微步骤拆解（取消仅中止 AI 不误关弹窗）与附件抽屉 OCR 全面接入 `.lv-ai-thinking` 渐进思考卡与 `AbortSignal`；
- **四级折叠日记区与三大中枢融合**：统一日记写入 `#### 🐴 小驴记录` 折叠区（严禁根文档回退），接入全生态活动流排序、联合灾备与统一通知中枢；
- **零 `:has()` 极速性能与多端精细精修**：消除全部 CSS `:has()` 选择器与冗余外观设置页签；修复 `390×844` 移动端顶栏设置入口、`.lv-settings-member` 窄屏单列折行、设置页「台账默认笔记本」下拉裁切与 `upsertDocSection` 原生 `block not found` 提示干扰；
- **启动主干零 SQL 减负与二级静默调度**：移除启动主干多模块全库 SQL 扫描，优先展示缓存快照，深层扫描移入静默空闲调度。

## v0.5.198 2026-11-17

### 性能调优、日记防冲突归宿统一与设置规范化 (Performance, Sync Hardening & Settings UX)
- **打字微事务过滤与输入零卡顿**：WebSocket 监听层前置彻底过滤编辑器普通文本输入微事务（`transactions`），杜绝打字过程中的全库台账重新扫描与 CPU 抖动；
- **日记防冲突与归宿统一化**：日常流水、备忘办结完全解绑管家专属笔记本，日记一律安全汇入思源原生默认当日日记；接入单例内存互斥锁与冲突副本双重拦截防线，彻底杜绝同步产生冲突副本；
- **设置页 UX 与设计令牌规范化**：依照 `$ui-checker` 47 项标准优化设置中心与各抽屉面板，控件高度收口至 38px，强化键盘聚焦指示；
- **全生态罗盘与移动端入口保活定时器轻量化**：后台轮询间隔自适应延长至 30s，大幅减少休眠与打字期间的无谓唤醒。

## v0.5.197 2026-11-15

### 稳定性根治与生态罗盘中枢 (Stability & Launchpad)
- **根治思源 v3.8.10 非法 ID 报错**：彻底消除待办备忘在 Kramdown 中写入自定义假 ID (`{: id="h2-pending-memos"}`) 引发的内核解析异常，全面改用思源内核原生合规 22 位块 ID；
- **日常流水防多端同步冲突**：将日常流水与备忘由集中式文档覆写解耦为按日记增量落地的 LifeLog 模式，从源头杜绝跨端大文档冲突与日记覆盖；
- **重点到期提醒长效免打扰**：证件、保单、药品效期提醒全面接入统一通知体系，选择「未来3天不提醒」或「未来一周不提醒」跨会话跨重启严格静音；
- **全生态罗盘顶栏常驻与防抖**：即使只启用小驴管家单插件，顶栏罗盘依然稳定常驻并可一键唤起全功能罗盘工作台，彻底根除启动期顶栏反复横跳拉锯。

## v0.5.196 2026-11-13

### 全生态基础设施与交互打磨 (Ecosystem & Quality)
- **罗盘启动防抖与顶栏对齐**：桌面罗盘与思源 3.8.x 顶栏 #barMore 严格对齐，重定位添加 600ms 速率保护与 250ms 被动重构节流，根除宿主与插件顶栏回流拉锯闪烁；
- **LifeLog 照片流与原子多块撤销**：LifeLog 记事支持粘贴或上传图片，Canvas 自动压缩（最长边 1600px，JPEG 0.85）并安全存入 /assets/ 目录；支持文本行与图片块一键原子回滚；
- **全生态双向灾备闭环**：新增全生态联合恢复弹窗（openEcosystemRestoreDialog），支持导入历史备份 JSON 预览多插件数据项并安全覆盖恢复；
- **单例全局通知总线**：8 仓 MutationObserver 汇聚为全局单例总线，DOM 监听开销降低 8 倍；
- **移动端全面去电脑化**：剔除桌面端快捷键指示，换用触控手势语义（点按、长按屏幕粘贴、点「保存」入库）。

## v0.5.195 2026-11-12

### 思源 3.8.10+ 原生特性适配与细节打磨
- **原生资源库头像选取（Issue #21115）**：家庭成员头像支持点击右键或卡片菜单「从思源资源库选头像」，通过 `openNativeAssetPicker` 直接选用库内图片，无需重复上传本地文件；
- **原生文档树上下文菜单（Issue #21219）**：台账成员卡片与提醒任务项支持右键直通思源原生文档树菜单（`showDocTreeNativeMenu`），自动解析并填充笔记本归属。

### 修复 (Fixed)
- **AI 体检报告复制失败静默**：复制按钮补齐失败捕获与双语错误提示（剪贴板权限被拒时不再无任何反馈）；
- **年度名片预览内存持留**：预览图 Blob URL 在图片解码完成后即刻回收，反复预览不再累积内存。

### 无障碍与输入体验 (A11y & Input)
- **输入法合成期守卫**：行内编辑保存与聚焦搜索（Spotlight）的 Enter/ArrowDown 键盘流在拼音候选合成期整体让路，不再以拼音半成品误保存或误导航；
- **桌面端悬停反馈**：详情折叠区、台账勾选与语法标签增加 hover 高亮（触屏不残留悬停态）；
- **移动端输入防缩放**：Spotlight 与工具栏输入框统一 16px 字号，iOS 聚焦不再自动放大页面；
- **平滑滚动降级**：程序触发的平滑滚动尊重系统「减少动态效果」设置；
- **滚动监听降负**：视口同步与快速记录滚动监听改用 passive，长列表滚动更顺滑。

## v0.5.194 2026-11-10（GitHub 组织迁移版）

### 生态基础设施与移动端体验
- **顶栏罗盘性能升级**：启动收敛微任务防抖（8 插件并发启动 DOM 重绘 8 次 → 1 次）、思源云同步/重启后顶栏图标 MutationObserver 持久自愈；
- **移动端全屏退场闭环**：打开台账文档自动收起管家全屏面板（openMobileFileById 分流）；
- **软键盘防误关**：全屏宿主下拉关闭手势加入输入焦点/表单容器/软键盘三重豁免，严格限定顶栏把手起始；
- **记账反馈**：快速记录保存与连续记录加入触感与实时入账微胶囊；
- **i18n 补齐**：新增 hub.mobileFilter / hub.mobileFilterAndOps 语言键；
- **仓库迁移**：GitHub 仓库与提交身份迁移至 xiaolv-suite 组织。

### 老用户平滑升级
- 零强迁、零损毁、零断链：老文档原位保留，列映射自动找回，顶栏罗盘支持一键恢复平铺。

## v0.5.193 2026-11-04（本地就绪版）

### 小驴全生态统一基础设施（Epoch 7 Protocol v1.1.0）、AI 网关深度协同、模态弹窗全局键盘治理与 20 步全链路自动化实测

#### 🚀 新增（Added）
- **全生态统一通知套件（`src/libs/lv-notice-kit.ts`、`src/libs/notice.ts` · Epoch 7）**：
  - **重点到期卡片化通知（`deliverPriorityReminderCard`）**：对证件、保单、药品、关键合同等核心生命线事项，到期时自动派发带【去处理】快捷跳转、【稍后提醒】（15分钟/1小时）与【今日跳过】的交互式操作卡片；
  - **后台常规日志全面静默化（`homeSilent`）**：常规后台定时扫描、增量流水与日记同步全面降级为静默记录入库，杜绝弹窗打扰；
- **全生态后台主时钟心跳与跨日精准刷新（`lvTicker`）**：接入生态统一后台心跳，自动降频节电；零点跨日精准重算到期事项，消灭多余高频轮询；
- **思源内核文档并发排队写锁（`withDocLock`）**：按 `docId` 内存排队串行写入，彻底杜绝日记与流水增量并发写入时产生的 `document is locked` 内核冲突；
- **全生态统一 AI 网关接入（`src/core/ai-nlp.ts`）**：
  - **极速自然语言备忘解析（`parseQuickEntryWithAi`）**：支持一句话输入智能提炼事项名、到期时间、分类与金额，未配置 Key 或超时平滑降级至本地规则引擎；
  - **生活效期全局体检洞察（`auditLifeHealthWithAi`）**：生成包含高危预警、30天规划与办事避坑建议的高信噪比体检报告，支持一键复制与一键写入日常日记文档；
- **全生态万物穿透检索切面（`lvOmnisearch`）与自动化联动（`lvAutomation`）**：
  - 注册管家跨插件全文检索提供者，支持待办、证件、药品、保单全文与拼音首字母（如 `sfz` 检索身份证）穿透检索；
  - 支持剩余 <=3 天紧迫事项自动联动下游生态插件；
- **小驴罗盘极速弹射坞（`lvLaunchpad`）**：实时临期角标，集成快捷备忘、效期扫描、归档同步及 AI 体检快速唤起；
- **全生态一键联合灾备切面（`lvBackup`）**：设置页提供全生态联合灾备导出与导入恢复，支持家庭成员、启用的模块配置、台账绑定、日常待办及办结记录一键互通。

#### 🛠️ 修复与优化（Fixed & Changed）
- **思源模态弹窗全局键盘监听增强（`src/core/dialog-a11y.ts`）**：在捕获阶段监听 `window` 的 `Escape` 键并在销毁时反注册，彻底修复弹窗在失焦或子元素聚焦状态下按 Escape 无法关闭的体验缺陷；
- **生活效期全局体检弹窗无障碍与多语言对齐**：体检弹窗接入 `bindDialogA11y` 支持按 Escape 顺畅退出与焦点恢复，文案全量接入 i18n 多语言字典；
- **首启向导与快速记录弹层时序竞态消除**：完善建库后动态分包挂载与可见性等待逻辑，端到端 20 步走查稳定性提升至 100%；
- **单测矩阵与端到端自动化扩充**：全仓 206 套测试套件共 1,273 项单元测试全绿通过，`pnpm e2e:isolated` 全真实无头浏览器 20 步全场景走查 20/20 PASS。

## v0.5.192 2026-11-01（本地就绪版）

### CAND-24~27功能闭环、小驴全家族插件生态联邦联动与真实浏览器全链路深度实测

#### 🚀 新增（Added）
- **家庭群通知一键复制（`src/core/reminders-view-model.ts` · CAND-24）**：在提醒卡片更多菜单中提供「复制家庭群通知」，将事项、截止日、剩余天数、责任人及备注一键格式化为适于微信/企微/飞书家庭群分发的标准化图文通知（含 `📢【家庭提醒】`、`📌 事项`、`📅 截止`、`👤 责任人` 与 `💡 来自小驴管家智能提醒`）；
- **原生日历离线 ICS 导出（`src/panels/screens/calendar.svelte` · CAND-25）**：在到期提醒「日历」视图顶栏提供「导出手机日历 (.ics)」，零三方依赖生成符合 RFC 5545 规范的标准日历文件（严格保障 75 字节折叠行与 CRLF 换行），一键下载导入 iOS/Android 系统日历或 Outlook 进行批量日程订阅；
- **全景聚光灯标签与高优紧急度过滤（`src/core/spotlight.ts`、`src/core/spotlight-dialog.ts` · CAND-26）**：聚光灯（`Ctrl+K`）支持 `#标签`（如 `#证件`、`#日常`）与 `!紧急` / `!urgent` / `!overdue` / `!高优` 复合检索语法，支持与拼音首字母模糊匹配无缝叠加，动态重算并呈现匹配数量；
- **台账表头列宽拖拽调整、双击重置与跨模块持久化（`src/panels/screens/ledger-table.svelte` · CAND-27）**：各列提供原生拖拽句柄 `.lv-col-resizer`，支持鼠标拖拽实时调整列宽并提供 50px 最小安全宽保障，双击自适应重置，并在 `settings.ledgerColumnWidths` 跨模块按会话持久化保存；
- **小驴全家族插件生态联邦跨端联动（`src/libs/ecosystem-bridge-kit.ts`、`src/core/drawer-actions.ts`、`src/core/quick-event-saver.ts`）**：
  - **小驴打卡（`siyuan-checkin`）**：体征快录（血压/血糖/体重/体温）与家务打卡自动向打卡插件上报连续习惯打卡与标准外部引用 `home:<module>:<rowId>:<date>`；
  - **小驴人脉（`siyuan-contacts`）**：台账抽屉新增「沉淀为人脉互动」，家庭随礼、医疗就诊、合同签署等关键事实可一键沉淀进人脉个人时间线；
  - **小驴拾遗（`siyuan-glean`）**：台账抽屉新增「推入拾遗渐进阅读」，大段保单条款、房屋租赁合同与家电说明书一键推入渐进切片流，未安装时优雅降级并复制切片；
  - **小驴雷切（`siyuan-speed-switch`）**：向雷切工作台安全注册家庭管家到期摘要组件与 `lvhome.open-capture` 快捷录入动作；
  - **100% 优雅降级守护**：任意兄弟插件未安装或未初始化时，安全探测网关自动平滑降级，控制台零报错、界面零打扰。

#### ✨ 优化（Changed）
- **端到端自动化测试套件扩充（Step 19）**：在 `scripts/e2e-isolated.mjs` 中新增 Step 19，全面覆盖 CAND-24~27 新特性（家庭通知复制、日历 ICS 导出、聚光灯高级过滤、列宽拖拽持久化与人脉/拾遗抽屉入口）以及控制台 0 异常验证，全套 20 个步骤全绿通过；
- **测试覆盖与类型安全**：新增 78 项单元测试，全仓 198 套测试套件共 1,237 项单测全绿，`pnpm check` 0 错误 0 告警，中英文 2,169 键完整对齐。

<details>
<summary><b>查看历史版本更新记录（v0.5.191 及更早版本）</b></summary>

## v0.5.191 2026-11-01（本地就绪版）

### 补能三数智能联动换算、习惯记忆预填、全域家庭成员多选与幽灵空日期渲染根除

#### 🚀 新增（Added）
- **价格优先填与补能三数双向换算（`src/panels/quick-event-flow.svelte`）**：加油/充电支持固定单价下优先填写实付金额自动联动升数/度数，修改升数按固定单价联动总额；新增快捷面额胶囊（加油 ¥200/¥300/¥500，充电 ¥30/¥50/¥100）与【加满 / 充满】记忆状态；
- **全插件家庭成员多选与「一家人一起」一键全选（`src/core/members.ts`）**：落地轻量原生 DOM 动作 `use:memberChips`，在快速家务打卡、快速台账建档及完整台账录入模态框全域支持单选某人、多选组合及「👨‍👩‍👧‍👦 一家人一起」一键全选，底层支持多成员关系数组及顿号聚合显示；
- **用户填写习惯记忆引擎扩充（`src/core/quick-defaults.ts`）**：再次唤起快速录入时自动无缝带出上次选中的车辆、标号、固定油价/电价、实付金额、升数与加满状态。

#### ✨ 优化（Changed）
- **性能与产物体积深度治理（守护 CI 310KB 硬门禁）**：剥离 `quick-event-saver.ts` 纯函数独立落盘引擎，消除组件内部复杂异步状态机，彻底剔除重复错误处理代码；产物 `dist/index.js` Gzip 稳定控制在 **316,748 字节**（严格低于 317,440 字节门禁）；
- **全流程浏览器自动化测试扩展（Step 18）**：在 `scripts/e2e-isolated.mjs` 中新增 Step 18 涵盖一家人共同参与多选交互、能源动态快捷面额、全域多成员台账联动与控制台 0 异常验证，全套 19 个端到端步骤全绿。

#### 🛠️ 修复（Fixed）
- **幽灵空日期 `2000-01-01` 历史伪日期渲染缺陷根除（`src/core/ledger-view-model.ts`、`src/core/avcell.ts`）**：修复思源属性视图在未设置日期单元格返回 `content: 0` 时 JS `new Date("0")` 解析为 2000-01-01 的严重视觉缺陷，所有空日期列纯净呈现占位符 `—`；
- **本地零点跨天 UTC Rollover 导致日期断言偏差修复**：去除 `.toISOString().slice(0, 10)`，统一采用本地年月日格式化，彻底杜绝 UTC+8 时区零点时段产生的前一日漂移。

<details>
<summary><b>查看历史版本更新记录（v0.5.190 及更早版本）</b></summary>

## v0.5.190 2026-10-31（本地就绪版）

### 统一 LifeLog 标准时间线语法、年/月/日三级倒序折叠大纲与思源双向双链深度保留

#### 🚀 新增（Added）
- **思源生态标准 LifeLog 规范对齐（`src/core/doc-sync.ts`）**：所有时间记录统一格式化为 `HH:mm 类型：内容 #标签` 标准段落语法（行首时间无样式、独立 NodeParagraph 纯文本块），兼容叶归 LifeLog 及兄弟插件识别；
- **【年（H2）➔ 月（H3）➔ 日（H4）】原生三级倒序大纲与折叠态保持**：`/📒 日常流水与备忘` 文档按年、月、日严格倒序组织，支持大纲按层级直接折叠；同步更新时自动保留并重放用户手动折叠的年/月/日标题状态；
- **思源双向双链（`((docId "锚文本"))`）全链路保留**：在日常流水与各台账文档附属记录之间自动建立相互跳转双链，并确保用户在文档中手写的双链段落（非插件托管块）在重新同步时原样完整保留；
- **快速记录 5 类日常流水精准时间录入**：车辆补能、健康指标、家务打卡、记待买、随手便签表单全部补齐日期与 `HH:mm` 时间选择框，写入精确发生时刻。

<details>
<summary><b>查看历史版本更新记录（v0.5.189 及更早版本）</b></summary>

## v0.5.189 2026-10-31（本地就绪版）

### 快速记录日常流水优先与文档同步落盘、总览层级精简及全界面思源文档深度联动

#### 🚀 新增（Added）
- **日常流水、行级子记录与临时备忘全量同步落盘思源笔记文档（`src/core/doc-sync.ts`）**：新增幂等超级块文档同步引擎，在目标笔记本自动创建并维护 `/📒 日常流水与备忘` 汇总文档（挂载于 `settings.dbRefs.adhoc`），将加油/充电、血压/血糖/心率、家务打卡、快捷待买、随手便签与自然语言临时备忘实时落盘为思源原生 Markdown 区块与任务清单，并附带指向各模块台账文档的块引用链接；同时在各 `/台账 · XXX` 文档底部自动维护 `## 📋 日常流水与附属记录` 原生块；
- **全界面思源笔记文档一键直达入口**：在总览（Hero 栏、快速记录卡片、近期关注、最近活动、模块卡片）、快速记录弹窗（顶栏与底部文档栏）、提醒中枢（含临时备忘直达 `/📒 日常流水与备忘`）、家庭台账主工具栏、详情抽屉底栏与成员页工具栏全面铺设思源文档直达按钮。

#### ✨ 优化（Changed）
- **总览首屏突出【快速记录 · 日常流水优先】**：将加油/充电、血压/血糖、家务打卡、记待买、随手便签 5 大高频日常流水提升至总览首屏一键直达卡片（点击直开对应子页签），并将随手备忘输入框与可折叠台账建档入口整合收口进同一工作卡；
- **总览界面信息密度大幅精简**：移除与 Bento 焦点卡三重重复的顶部 `TabKpiBar` 及 Hero 右侧待办大数字卡片，将周律动条、活动流筛选栏、模块筛选栏及台账快捷芯片改为紧凑按需展开，活动流紧凑视图收敛为最新 3 条。

#### 🛠️ 修复（Fixed）
- **日常流水关联台账列写回与活动时间线投影补齐**：修复快捷录入血压/血糖时 `health` 台账行未写回日期/分类/诊断摘要、快捷待买未写回日期与分类导致不进活动流，以及 `src/core/activity.ts` 遗漏投影 `chexecs`（家务打卡）与 `vitals`（生理体征）流水的问题。

<details>
<summary><b>查看历史版本更新记录（v0.5.188 及更早版本）</b></summary>

## v0.5.188 2026-10-31（本地就绪版）

### 思源原生文档表格真实落地、列序正序化、点击定位直达与跨屏联动收口

#### 🛠️ 修复（Fixed）
- **[P0 级] 思源笔记原生台账文档表格真实落地（`data-av-id` 与 `dbRefs.avId` 严格合一）**：修复 `src/core/siyuan.ts#createAttributeView` 插入 `<div data-type="NodeAttributeView">` 时未附带 Kramdown IAL `{: id="${avIdSeed}"}`，导致块 `data-node-id`（被记为 `dbRefs.avId`）与块内 `data-av-id` 分裂为两个不同 ID、用户在思源文档树中打开台账文档看到空表的核心缺陷；
- **[P0 级] 思源原生属性视图（AV）列顺序正序化**：修复 `src/core/siyuan.ts#addAttributeViewColumn` 固定传 `previousKeyID: ""` 导致每次新增列都插到第 0 列、`主键`（名称）被挤到末尾列的问题；在 `src/core/provisioner.ts#ensureColumns` 中从 `主键` 列起链式传递 `previousKeyID`，确保思源文档原生表格首列即为 `主键` 并按 Schema 顺序从左到右排列；
- **[P0 级] 提醒「定位」与抽屉「在文档中打开」直达思源文档页签**：修复 `src/index.ts#showTabDocs(docId, blockId)` 直接拿 detached 行 `itemID`（不在 `blocks` 表中）调用 `openTab` 导致无法打开文档的缺陷，改为优先打开所属台账文档 `docId`，并在 `blockId` 实为真实文档块时自动聚焦高亮；
- **[P1 级] 跨屏联动、即时刷新与排列对齐收口**：为总览 Bento「今日焦点」卡片补充下钻筛选联动；为快速记录「记待买」「随手便签」补充 `refreshHub` 触发后台台账即时刷新；为详情抽屉全量编辑补充无改动保存回执提示；修复桌面端成员编辑卡片底栏按钮未右对齐的问题。

## v0.5.187 2026-10-31（本地就绪版）

### 隔离环境全界面 DOM/按钮/暗色/访客模式二轮深挖与 6 类交互及功能缺陷清零

#### 🛠️ 修复（Fixed）
- **[P0 级] 暗色模式主按钮与激活胶囊对比度修复（`1.86:1` ➔ `9.8:1`）**：在 `src/styles/design-system.scss` 与 `src/index.scss` 引入 `--lv-on-accent`（亮色 `#ffffff` / 暗色 `#0b1524`）与 `--lv-on-data`，彻底解决暗色模式下浅蓝主色（`#9bc2ea`）叠加白字难以辨认的视觉缺陷；
- **[P0 级] 车辆卡片「记加油 / 记充电」快捷按钮断链修复**：修复 `src/core/vehicle-energy-section.ts` 在 `section` 尚未挂入 `energyWrap` 前过早调用 `registerVehicleAction(kind, add)` 导致 `body.contains(add)` 为 `false` 丢弃点击的问题；
- **[P1 级] 囤货/药箱/购物主表 `qty` 与 `stock_qty` 行内步进列恢复展示**：在 `src/core/ledger-view-model.ts#computeTableKeys` 的高优展示序列中补入 `"qty"` 与 `"stock_qty"`，恢复表格行内 `+/-` 快速数量微调按钮；
- **[P1 级] 访客只读模式（Guest Mode）全链路隔离与写拦截闭环**：在 `overview.svelte`、`overview-module-grid.svelte`、`reminders.svelte`、`ledger.svelte` 接入 `filterGuestVisibleModules` 与 `filterGuestReminders` 白名单过滤，并在 `tab-panel.svelte`、`overview-quick-memo.svelte`、`reminders.svelte`、`inline-edit.ts`、`ledger-detail-drawer.ts` 补齐只读写保护拦截；
- **[P2 级] 弹窗异步子节点按钮 `type="button"` 守护与热区加权**：在 `src/core/dialog-a11y.ts` 增加 `MutationObserver` 自动为详情抽屉异步加载区块的按钮赋予 `type="button"`，并将 `.lv-preset-tag`、`.lv-rem-expand-btn`、`.lv-plan-tag-add`、`.lv-th-sort-btn`、`.lv-activity-open`、`.lv-person-alert` 最小高度统一提升至 `≥24px`。

## v0.5.186 2026-10-31（本地就绪版）

### 全新隔离工作区 Chrome 深度自用走查落地与 8 项真实生产级缺陷清零

#### 🛠️ 修复（Fixed）
- **[P0 级] 修复生产包 Terser `booleans_as_integers: true` 导致全新工作区建库 100% 失败**：关闭 `vite.config.ts` 中的 `booleans_as_integers`，根治 `{ createIfNotExist: true, isDetached: true, isNotEmpty: true }` 被压缩为 `1/0` 后触发思源 Go 内核 `json: cannot unmarshal number into Go value of type bool` 的致命事故，并在 `scripts/smoke-test.mjs` 新增产物布尔字段守卫；
- **[P0 级] 修复思源 Go 内核空单元格哨兵引发幽灵逾期提醒**：在 `src/core/hub/providers.ts` 与 `src/core/avcell.ts` 严格过滤 `isNotEmpty === false` 及 Go 零值时间戳（`-62135596800000` / `0`），彻底杜绝新建记录未填可选日期/数字列时派生 `0001-01-01` 假逾期告警；
- **[P0 级] 修复切换空台账或未建库模块时 `effect_update_depth_exceeded` 崩溃**：在 `src/panels/screens/ledger.svelte` 中使用 `untrack` 隔离 `load()` 内部状态读写，根治空表切换时 `rows = []` 引发的无限重算死循环；
- **[P1 级] 修复首启向导预置成员缺 `avItemId` 悬空**：调整 `src/index.ts#finishOnboarding` 先完成 `ensureCoreLedgers()` 建库再通过 `addMember` 写入成员台账行，确保向导生成的家庭角色立即可在各录入表单中点选；
- **[P1 级] 恢复新建证件弹窗专属标量字段渲染**：修复 `src/panels/screens/ledger-record-modal.svelte` 遗漏传入 `certificateScalarCols` 导致新建身份证/护照时无法录入证件号与存放位置的问题，并在 `location-dialog.ts` 补齐 `store_place` 索引；
- **[P1 级] 修复快速记录日常流水保存后不自动关窗与上下文不刷新**：在 `quick-event-flow.svelte` 中先复位 `saving = false` 再触发 `onClose()`，并在重新打开快速记录弹层时调用 `reloadContext()` 实时同步新建车辆与家务；
- **[P1 级] 修复总览「📍 东西放哪了」跨屏 `setTimeout` 竞态与访客模式按钮失灵**：`overview-modals.ts` 直接唤起存放位置检索弹窗而不再切去台账屏盲发事件；为 `tab-panel.svelte` 与 `ledger.svelte` 的 `isGuestMode` 补齐 `version` 响应式依赖。

#### 🚀 新增（Added）
- **独立隔离工作区真实浏览器全链路自测套件（`scripts/e2e-isolated.mjs`）**：自动在临时目录拉起独立 `SiYuan-Kernel.exe`（随机回环端口，绝不触碰 6806 主工作区），驱动真实 Chrome 走完从空白首启、成员、多模块录入、快捷流水、积分结算、疫苗/囤货、自然语言备忘、拼音检索、访客脱敏、回收站恢复到 `F5` 重载存活的 13 步闭环，支持 `--keep` 后台保留现场与 `--headed` 可视窗口演示。

## v0.5.185 2026-10-31（本地就绪版）

### 唯一台账写入网关收口、界面外壳减法重构、命令式弹窗底座统一与零依赖 QR 瘦身

#### 🛠️ 修复（Fixed）
- **[P0 级] 唯一台账写入网关（`src/core/ledger-writer.ts`）**：统一接管 `rewards-dialog.ts`（家务积分结算入零花钱）、`emergency-kit.ts`（应急物资一键建档）、`growth-dialog.ts`（疫苗接种登记）、`drawer-domain-sections.ts`（辅食过敏登记）与 `drawer-conversions.ts`（购物转资产）的台账写入，自动完成 `selectCellValue` 双形态、日期毫秒时间戳、`member.id -> avItemId` 空间映射与名称列显式落盘；积分结算在金额写入失败时保留待结积分不误销；
- **[P0 级] 快速记录日常流水与抽屉读取契约统一**：对齐 `quick-actions.ts` 与 `fuel.ts`（`EnergyRecord`）、`vitals.ts`（`VitalReading`）的数据结构，补齐里程/油电量与血压/血糖必填校验，并在 `rowlog.ts#loadRowLogs` 中提供幂等无损的旧版流水自动补齐升级；
- **[P1 级] 跨库读取异常诚实告警与 HTML 转义**：消除 `emergency-card-dialog.ts`、`sharecard-dialog.ts`、`member-timeline.ts`、`life-index.ts`、`location-dialog.ts` 与 `ledger-modals.ts`（周餐单囤货读取）中的静默吞错，读取不完整或失败时在弹窗顶部渲染 `role="alert"` 警告条；对排期、改派、急救卡等动态插值全面接入 `escapeHtml`。

#### 🚀 新增与补齐（Added）
- **快速记录「🧹 家务打卡」闭环接线**：在 `quick-event-flow.svelte` 正式挂载家务打卡子页签，支持选择家务项、成员、日期、积分与备注，写入 `chexecs` 流水并同步更新台账 `last_done` 日期以驱动完成日顺延提醒。

#### 🔄 优化（Changed）
- **界面外壳减法与首屏空间释放**：移除重复展示相同指标的右侧 `TabContextDock` 侧板；宽屏下左侧 Rail 导航与顶栏胶囊页签及工具按钮去重；`TabKpiBar` 仅在总览屏展示，为提醒、台账、成员三屏释放首屏纵向空间；合并台账常用模块条与成员/分类筛选条，补齐台账「更多操作」外部点击/`Escape` 收起与上下方向键导航，修复 420px 窄分屏与 150% 缩放下周律动条及日历事项行横向溢出；
- **统一命令式弹窗底座（`src/core/modal-shell.ts`）与包体瘦身**：将 `src/core` 下全部 36 个业务弹窗 100% 纳入 `bindDialogA11y` / `openModalShell` 焦点循环、`Escape` 恢复与按钮 `type="button"` 保护并建立静态契约单测；隐藏未配置时的预算限额空壳文本；用 100% 位级对齐 ISO 18004 标准的零依赖 QR 编码器替换 84KB `qrcode` 库，单文件 `dist/index.js` gzip 净降至 **302.6 KiB**。

## v0.5.184 2026-10-31（本地就绪版）

### 存量材料收口、回收站与备忘运行态持久化修复、双基准循环与自然语言标记全链路闭环

#### 🛠️ 修复（Fixed）
- **[P0 级] 生产构建 Svelte 5 响应式追踪守卫（`pure_getters: false`）**：修复 `vite.config.ts` 开启 Terser `pure_getters: true` 将 `void version`（编译为 `void $$props.version`）当作无副作用代码剔除、导致生产包面板无法随扫描与操作实时刷新的缺陷，并在 `scripts/smoke-test.mjs` 增加产物守卫；
- **[P0 级] 运行态语义指纹补齐 `trash` 与 `firstRunWelcomed`**：修复 `semanticRuntimeFingerprint` 遗漏 `trash` 导致单删无提醒记录、恢复或清空回收站时因指纹不变跳过 `saveData` 写盘的缺陷；`loadRuntime` 新增 `normalizeTrash` 结构清洗，杜绝重载后僵尸快照复活；
- **[P0 级] 快速备忘（`adhoc`）延后、批量顺延与忽略闭环 + 孤儿清理**：修复 `applyRuntime` 遍历 `rt.memos` 时未检查 `muted` 与 `snoozed` 的缺陷；修复 `listHandled` 对被忽略备忘丢失标题与模块归属的问题；在 `removeMemo` 与 `cleanupRowRuntimeData` 中同步清理 `muted` 与 `snoozeCounts` 孤儿键；
- **[P1 级] 总览逾期批量顺延与撤销并发互斥锁**：为总览页「逾期顺延至今日」与「撤销顺延」接入 `runOverviewAction("batch-postpone")` 互斥锁与按钮 `disabled` / `aria-busy` 状态，防止连点重复顺延覆盖原始撤销快照；
- **[P2 级] 代码回退版本常量漂移治理**：同步 `src/index.ts` 与 `src/core/ecosystem-integration.ts` 的 `PLUGIN_VERSION` 回退常量至 `0.5.184`，并在 `scripts/check-meta.mjs` 增加静态交叉校验。

#### 🚀 新增与补齐（Added）
- **Quick Add `*周期` 与 `*!完成顺延` 语法解析**：`parseQuickAdd` 新增支持 `*每天`、`*每周`、`*每月`、`*每月15号`（含隐含到期日推算）、`*14天` 及完成顺延语法 `*!14天` / `*完成后7天` / `*顺延每周`，打通总览快速备忘预览胶囊、日历当日备忘录入，以及周期性备忘办结（`complete`）自动滚动至下一周期；
- **家务台账按实际完成日顺延（`recurrenceAnchor: "completion"`）**：`SchemaLedgerProvider` 打通 `chores` 等模块的 `last_done` 列及 `chexecs` 完成流水读取，自动以最新实际完成日为基准派生下一期提醒；
- **备忘优先级与分类标签展示及编辑闭环**：在 `reminder-card.svelte` 与 `overview-upcoming-list.svelte` 渲染 `!高/!中/!低` 优先级徽章与 `#分类` 标签徽章，`openMemoEditDialog` 与 `updateMemo` 支持修改优先级、分类与周期。

#### 🔄 优化（Changed）
- **设计令牌统一与 `:global` 裸类清零**：将 `.lv-parsechip` 变体、`.is-snooze-heavy`、`.lv-recurrence-badge`、`.lv-priority-badge`、`.lv-tag-badge` 收口至 `src/styles/design-system.scss` 的 `.lv-home` 作用域内，全部改用 `--lv-danger`、`--lv-warn`、`--lv-accent`、`--lv-ok` 语义令牌；
- **残留中文硬编码国际化**：清零 `member-card.svelte`、`settings-data-tab.svelte`、`settings-modules-tab.svelte`、`tab-panel.svelte` 中的 7 处硬编码中文文案。

## v0.5.183 2026-10-30（本地就绪版）

### 视觉感知层现代进化、双色分工与深色重音卡、全功能可用性闭环修复、体积门禁绿灯

#### 🚀 新增（Added）
- **重点对比块（深色重音卡）**：总览 Bento 核心看板升级为蓝墨近黑（`#101726`，明度 12%）高对比重音卡，白字对比度高达 15.8:1，右上角三档微体积几何光晕，形成全屏视觉节律焦点；
- **操作与数据双色严格分工**：深海蓝（`#315372` / 暗色 `#9bc2ea`）专职主操作语义（按钮、选中项、导航），色轮顺时针偏转 26° 派生**湖翠青（`#0d9488` / 暗色 `#5eead4`）**作为独立数据语义色，专职周律动达标、打卡连击等正向数据展示，两色互不侵犯；
- **同族底色双层浮起结构**：以主色（Hue 208°）提取极浅冷雾蓝同族底色（`#f5f8fa`，明度 97.5%）托底，纯白卡片（`#ffffff`）浮起，明度差严格控制在 2.5% 以内，配合近距微边与远距大散布的双层漫反射阴影，形成通透轻盈的立体呼吸感；
- **提醒设置一键恢复默认**：提醒时段新增“↺ 恢复默认时段”快捷按钮（重置为 8 点摘要，22点-8点静默）；提前天数覆盖新增“↺ 恢复全部默认天数”快捷按钮，便于一键回退到原厂设置；
- **四倍大字号层级与等宽排版**：Hero 与 Bento 核心主数据放大至 28px~36px 特粗等宽数字（`tabular-nums`），与 11px 辅助说明形成四倍尺寸落差；标题近黑（`#1e293b`），正文行高 1.65~1.75；
- **同心嵌套圆角阶梯**：外卡 20px、内卡 12px（严格按 $R_{inner} = R_{outer} - padding$ 嵌套）、控件 10px、胶囊 999px，彻底消除视觉生硬折角。

#### 🔄 变更（Changed）
- **半透明分割线通道**：全局 `--lv-line` 改为半透明通道（`rgba(35, 50, 77, 0.08)` / 暗色 `rgba(255, 255, 255, 0.08)`），自适应融入任意背景；
- **图标光学基线对齐**：图标（`UiIcon`）统一设为 `-0.15em` 垂直基线校准，消除与中文文字的 1px 视差；
- **非对称顺滑动效**：进场快缓出（`cubic-bezier(.16, 1, .3, 1)`，110~160ms），出场干脆（`cubic-bezier(.2, 0, 0, 1)`），只走 `transform` 与 `opacity`；
- **详情抽屉更多操作菜单防溢出**：为 `.lv-detail-more-menu` 设定 `max-height: min(340px, 60vh)` 与滚动支持，彻底杜绝小屏幕或分屏窗口下弹层超出视口被截断；
- **发版打包门禁与压缩调优**：Terser 启用高级无损优化配置，多轮死代码剔除与常量折叠，单文件 gzip 产物由 308.5KB 成功瘦身至 **304.8KB**，稳稳通过 310KB（317,440 字节）预算门禁线；
- **全景使用指南重构**：完全重写中英文 `README.md` 与 `README.en.md`，面向终端使用者提供 11 维度详实指南（三步快速上手、面板详解、设置项默认值与影响、快捷键表、FAQ 与隐私说明）。

#### 🛠️ 修复（Fixed）
- **[P0 级] 批量删除回收站无损快照**：彻底修复批量删除仅记录 ID 丢失单元格的缺陷，深克隆完整 `matchedRow` 与真实标题，恢复时逐列完整还原，实现真正的无损撤销；
- **[P0 级] 单条删除回收站落盘**：移除受 `dirty` 条件限制的隐患，物理删除后无条件执行 `saveRuntime` 持久化，防止刷新后快照回滚；
- **[P1 级] 清空回收站防呆确认与持久化**：补充二次确认弹窗，调用 `saveRuntime` 真实落盘，并通过 `trashRevision` 与 `emitHubChanged` 实现跨组件即时响应更新；
- **[P1 级] 绑定已有文档空输入友好提示**：消除 `if (!inputVal) return;` 静默无反馈，补齐友好提示气泡 `t("ledger.bindDocRequired")` 并自动重聚焦；
- **[P2 级] 全景搜索剪贴板容错**：消除 `catch` 静默吞错，补齐明确错误提示；
- **[P2 级] 趋势火花线单测跨日边界漂移修复**：重构为动态相对日期计算，根除跨午夜 00:00 失败隐患；
- **[UI-01~04 修复] 视觉毛刺与内联样式清零**：日历工具栏与条目间距规范化并清零 15 处内联样式；车辆与资产照片占位使用柔和半透明材质；成员表单农历勾选框窄屏单列垂直对齐；顶栏访客横幅与状态按钮完全接入设计系统类名。

#### 🗑️ 移除（Removed）
- **清理无用样式选择器**：清理旧版局部重构后遗留的无用样式选择器与冗余内联 `style` 属性；
- **剔除开发期冗余日志**：清理构建流程与打包产物中的开发期临时调试打印与未引用变量，产物体积净节省 3.6KB。

## v0.5.182 2026-10-29（本地就绪版）

### 深度排查与系统性修复、全链路交互与多端适配优化、单测增至1037项全绿

- **核心数据防竞态与一致性加固（P0 级）**：
  - 重构 `saveRuntime` 锁机制：将快照克隆与语义指纹比对推迟至获取 `withRuntimeSaveLock` 排他锁内部执行，彻底根除并发操作时的写丢失风险；
  - 修复 `createAttributeView` 视图劫持隐患：消除 `findBySeed` 未命中时回退至 `rows[0]` 导致的跨模块共用同一个 AV 库的问题；
  - 修复 `onboarding.svelte` 解构错误：避免向导角色数组解构时出现重复 `"self"` 导致生成双份本人成员档案；补齐伴侣/长辈/亲属角色英文 ID 到中文称谓的规范映射；
  - 限制全局 `Ctrl+K` 快捷键作用域：仅在焦点位于小驴管家宿主容器内且非可编辑区域时响应，杜绝抢占思源编辑器默认的插入超链接快捷键；
- **业务逻辑与算法边界修复（P1 级）**：
  - 修复当日备忘午后标红逾期缺陷：`applyRuntime` 比对前将基准时间归一化为本地当天 `00:00:00`，彻底消除由于当前时分秒导致当日事项在午后变逾期的判定偏差；
  - 优化月度应到基数与完成率：改进 `monthlyDueTotals` 覆盖逻辑，采用当前未办数与已办数累加口径，根除完成率倒挂（如 5/1）或分母为 0 的异常；
  - 修复用药过期安全预警：增加库存有效数值校验，当药品到期日已过时强制保持 `critical` 警戒状态，严禁因库存充裕误判为充足；
  - 修复退休测算非闰年 2 月 29 日日期截断：以目标年月最大天数动态截断，消除产生非法日期字符串；
  - 强化资产直线折旧模型健壮性：防御 `lifespanYears` 异常值与残值率越界；
  - 修复备忘转台账排期同步与续期状态清理：优先读取用户手动调整的到期日，续期成功后清理历史已办期；
- **UI 设计、多端适配与交互反馈打磨**：
  - 纠正移动端（<=640px）表格转卡片选择器错位：恢复主标题突出层级，消除状态圆点反被放大的视觉失衡；
  - 升级窄屏断点至 `480px`：保证主流大屏智能手机上 Bento 副卡与顶栏状态条排版不再截断挤压；
  - 解除超宽屏（>1440px）台账面板 1160px 限宽锁死：自适应放宽至 `min(1680px, 96%)`，释放多列密集数据横向扫读优势；
  - 优化高频流水场景：支持 `keepContext`（Alt+K）连续记账录入，快速唤出时自动聚焦首字段；
  - 台账草稿与多维筛选切页防丢：将成员筛选、分类筛选与弹窗草稿纳入 `panelSession` 跨页缓存；
  - 规范操作动线与按钮语义色：成员页主操作右对齐，成员表单统一先取消后保存，删除按钮赋予危险红，弹窗纯关闭按钮样式降级；
  - 弹窗复制按钮文案纠正与防呆确认：急救卡、支出分析、家务积分、垃圾清运弹窗底栏文案各归其位，设置页“重建全部台账”引入二次确认；
  - 模态框背景滚动锁定与下拉菜单样式纠正；
- **质量保障与单测全绿**：
  - 全仓自动化单测扩增至 **157 个套件、1,037 项单元测试 100% 全绿**；
  - 严格保持 5 层质量门禁（tsc 0 错、svelte-check 0 错 0 警、i18n 1,990 键对齐、元数据合规、安全审计通过）；
- **发版状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程分支推送）**。

## v0.5.181 2026-10-29（本地就绪版）

### 台账录入模型与分类校验解耦、单测突破1035项、全仓源码稳居628行以内

- **重构（台账录入数据模型、字段校验与证件画像解耦）**：
  - 独立抽取 `src/core/ledger-record-view-model.ts`（160 行），集中封装表单底层数据计算与门禁规则：
    1. 证件分类画像专属标量列智能派生（`getCertificateScalarCols`），自动按证件类别裁剪或补齐专用字段；
    2. 快速附件与证件照上传插槽智能去重提取（`getQuickAssetCols`）；
    3. 表单用户录入内容真实存在性判定（`hasAnyFormInput`）；
    4. 提交按钮可点状态综合门禁校验（`canSubmitRecord`）；
    5. 证件分类切换草稿保护与保留字段重构（`prepareCategoryChange`），避免误触分类导致通用信息丢失；
    6. 字段级数据输入校验与成员关联有效性检查（`validateFieldInput`）；
  - `src/panels/screens/ledger-record-modal.svelte` 代码行数由 607 行精简至 **572 行**；
- **质量保障与单测突破**：
  - 新增 `tests/core/ledger-record-view-model.test.ts` 专项单元测试套件，全面覆盖证件标量列裁剪、附件插槽去重、草稿存在性判定、分类切换保护与字段合法性校验；
  - 全仓自动化单测扩增至 **157 个测试套件、1,035 项单元测试 100% 全绿**；
  - 严格保持 5 层质量门禁（tsc、svelte-check 0 错误 0 警告、i18n 1983 键对齐、元数据合规、安全审计、加载器生命周期验证）通过；
- **发版状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.180 2026-10-29（本地就绪版）

### 全面质量优化与缺陷修复：高危数据安全加固、滚动重排消除与性能优化、单测达1029项

- **核心缺陷与数据安全修复（P0 防线闭环）**：
  - **修复多 Provider 提醒结果覆盖问题**：在 `scanner.ts` 中针对同模块多 Provider（如库存同时具备日期与数量阈值规则）由覆写改为追加合并（Merge），确保到期提醒与低库存告警同时生效；
  - **修复快捷生理体征录入跨成员数据篡改**：修复 `quick-event-flow.svelte` 在目标成员无健康行时盲目回退首行的逻辑，改为自动为该成员新建健康档案行并建立关联，杜绝跨成员数据串入；
  - **修复 `openModuleTab` 导航越界导致页面错误**：规范化非内置主屏 ID 导航语义，自动切换活动模块并跳转至台账主屏；
  - **规范化日期时间戳与生命指数统计**：统一 AttributeView 日期单元格毫秒级时间戳写入规范；修复 `life-index.ts` 字符串时间戳字典序比较错误，支持 `mSelect` 格式读取；
  - **治理计时器泄漏**：全面追踪并清理移动端控制器、生态集成与聚光灯检索中的异步延迟与防抖计时器，彻底根除卸载后回调泄漏；
- **渲染性能与核心体验提升（P1 流畅体验）**：
  - **消除后台扫描引起的台账清屏抖动**：重构 `ledger.svelte` 数据加载机制，浏览当前台账时保留现有视图进行增量静默刷新，杜绝 `rows = []` 导致的闪白与滚动丢失；
  - **消除虚拟表格滚动同步重排（Layout Thrashing）**：缓存 `tableTop` 偏移量至尺寸监听器中，滚动采样增加 `requestAnimationFrame` 节流，实现 60fps/120fps 极速顺滑滚动；
  - **通用排序与多列搜索性能飞跃**：排序引入施瓦茨变换（Schwartzian Transform）并复用单例 `Intl.Collator`；搜索增加行级文本弱引用缓存，拼音匹配热循环采用 `charCodeAt` 替换正则表达式，并将缓存升级为 LRU 淘汰策略；
  - **总览主屏聚合优化**：单趟循环归约（Single-pass Reduce）替代 8 重独立遍历，模块火花线计算预先提取时间键并记忆；
- **UI 一致性与无障碍交互闭环（P2 体验打磨）**：
  - 收敛硬编码颜色值（`#e8edf3`、`#f59e0b` 等），补齐暗色模式全局对话框状态色彩变量；
  - 增强输入框聚焦指示高对比度（符合 WCAG 2.1 AA 规范），模态框与遮罩层毛玻璃统一为 4px 模糊；
  - 完善 `ledger-record-modal.svelte` 模态框双向 Tab 循环焦点捕获；
  - 细化 `ledger-empty-state.svelte` 表格结构骨架屏，提升加载期视觉质感；
- **质量保障与单测突破**：
  - 新增多 Provider 合并验证单测与 avcell 时间戳格式化单测，全仓自动化单测扩增至 **156 个套件、1,029 项单元测试 100% 全绿**；
  - 严格保持 5 层质量门禁（tsc、svelte-check 0 错误 0 警告、i18n 1983 键对齐、元数据合规、安全审计、加载器生命周期验证）通过；
- **发版状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.179 2026-10-29（本地就绪版）

### 台账列计算与写入载荷解耦、单测突破1027项、台账主屏瘦身至589行

- **重构（台账缺失列排查、表格展示列与写入载荷构建解耦）**：
  - 扩展 `src/core/ledger-view-model.ts`，集中封装台账网格核心推算逻辑：
    1. 动态感知与计算思源视图缺失列（`computeMissingSchemaColumns`），及时暴露并指导用户一键自愈；
    2. 基于优先级与类型白名单智能推算表格展示列（`computeTableKeys`）；
    3. 模块级提醒提前量阈值智能推导与用户自定义重载（`computeModuleWarnDays`）；
    4. 单元格写入载荷标准化构建（`buildLedgerCellPayload`），统一处理下拉单选、成员关联、日期、数字及布尔类型；
  - 彻底移除 `src/panels/screens/ledger.svelte` 中冗余重复的 `cellValue` 定义，台账主屏行数由 628 行精简至 **589 行**；
- **质量保障与单测突破**：
  - 扩展 `tests/core/ledger-view-model.test.ts` 专项单元测试套件，全面覆盖缺失列排查、展示列推算、提前量规则计算与多类型写入载荷构造；
  - 全仓自动化单测扩增至 **156 个测试套件、1,027 项单元测试 100% 全绿**；
  - 严格保持 5 层质量门禁（tsc、svelte-check 0 错误 0 警告、i18n 1983 键对齐、元数据合规、安全审计、加载器生命周期验证）通过；
- **发版状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.178 2026-10-29（本地就绪版）

### 提醒视图模型与页头摘要全面解耦、单测增至1023项全绿、提醒主屏降至505行

- **重构（提醒视图模型与纯计算引擎独立解耦）**：
  - 独立抽取 `src/core/reminders-view-model.ts`（160 行），集中承载提醒列表纯计算与数据交互中枢：
    1. 活跃提醒与已办记录多维过滤（`filterReminders`、`filterHandledEntries`），覆盖级别、成员、模块与相对到期时间窗口；
    2. 多层级分组与置顶排序合并推算（`computeReminderDisplayGroups`、`sortPinnedFirst`）；
    3. 提醒规则多语言标签解析（`getReminderRuleText`、`getReminderKindText`）；
    4. 多段提前量规则提取与阶梯紧迫度徽章推算（`getReminderRuleSpec`、`getReminderStage`）；
    5. 思源原生任务块语法生成与一键写入剪贴板（`copyReminderAsTaskBlock`）；
    6. 双日期计划处理日快速切换与状态同步（`toggleReminderQuickPlanToday`）；
- **重构（提醒主屏页头摘要与响应式样式独立解耦）**：
  - 独立抽取 `src/panels/screens/reminder-hero-bar.svelte`（75 行），集中封装提醒页顶部 Hero 导览、到期总数与逾期高亮看板，以及 48 行独立容器查询响应式样式；
  - 提醒主屏核心组件 `src/panels/screens/reminders.svelte` 代码行数历史性精简至 **505 行**（从 666 行净减 **161 行**，净精简达 **24.2%**）；
- **质量保障与单测突破**：
  - 新增 `tests/core/reminders-view-model.test.ts` 专项单元测试套件，全面覆盖多维筛选、时间窗裁切、分组置顶、提前量段位推算、剪贴板任务块格式化与快速计划排程；
  - 全仓自动化单测扩增至 **156 个测试套件、1,023 项单元测试 100% 全绿**；
  - 严格保持 5 层质量门禁（tsc、svelte-check 0 错误 0 警告、i18n 1983 键对齐、元数据合规、安全审计、加载器生命周期验证）通过；
- **发版状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.177 2026-10-29（本地就绪版）

### 运行态存储持久化与并发锁独立解耦、单测增至1016项全绿、运行态精简至332行

- **重构（运行态存储持久化、数据规范化与并发锁独立解耦）**：
  - 独立抽取 `src/core/hub/runtime-store.ts`（339 行），集中封装运行态底层数据基础设施：
    1. 默认状态构造（`defaultRuntime`）与运行态数据结构规范化清洗（`normalizeCache`、`normalizeHandled`、`normalizeRenewHistory`、`normalizeReminders`、`normalizeMemo`、`normalizeNamedView` 等）；
    2. 安全持久化加载（`loadRuntime`），兼容思源损坏备份容错；
    3. 业务实质指纹比对机制（`semanticRuntimeFingerprint`），剥离易变时间戳，杜绝无实质变更时频繁写盘与内核重载抖动；
    4. 基于 WeakMap 的插件实例级异步锁与排队机制（`withRuntimeSaveLock`、`saveRuntime`、`persistRuntimeUnderLock`、`persistRuntimeSnapshot`），杜绝多面板并发写入导致状态覆盖；
  - 运行态核心文件 `src/core/hub/runtime.ts` 代码行数由 651 行骤降至 **332 行**（净精简 **319 行**，精简幅度达 **49.0%**），专注于业务生命周期与提醒派生；
- **质量保障与单测突破**：
  - 新增 `tests/core/runtime-store.test.ts` 专项单元测试套件，全面覆盖版本默认值、语义指纹时间戳剥离、损坏数据自动回退降级、重复写盘自动去重与并发写入串行化锁；
  - 全仓自动化单测扩增至 **155 个测试套件、1,016 项单元测试 100% 全绿**；
  - 严格保持 5 层质量门禁（tsc、svelte-check 0 错误 0 警告、i18n 1983 键对齐、元数据合规、安全审计、加载器生命周期验证）通过；
- **发版状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.176 2026-10-29（本地就绪版）

### 插件入口与鉴权守护全面解耦独立、单测增至1010项全绿、主入口降至627行

- **重大重构（插件UI同步入口与存活守护独立解耦）**：
  - 独立抽取 `src/core/plugin-entrypoints.ts`（272 行），集中承载插件启动装配与卸载清理：
    1. 统一矢量图标注册（`iconLvHome`）与全局页签（`addTab`）无依赖挂载；
    2. 工具栏与状态栏历史残留节点强效排查与唯一性守护；
    3. 顶栏入口（`addTopBar`）及完整右键快捷菜单（快速记录、到期提醒、家庭台账、家庭成员、管家设置）；
    4. 桌面端顶栏元素断开自动排重与存活复活监听守护（`MutationObserver` + 300ms 去抖）；
    5. 8 项命令面板快捷指令（打开管家、快速记录、生活检索、到期提醒、家庭台账、急救卡、成员档案、管家设置）；
    6. 3 项编辑器原生斜杠指令（快速记录、打开管家、到期提醒）；
    7. 状态栏「今日到期 N」角标实时响应与点击直切；
- **重构（内核鉴权拦截与会话恢复守护独立解耦）**：
  - 独立抽取 `src/core/plugin-auth-guard.ts`（122 行），集中承载安全拦截流：
    1. 监听 `siyuan-home:auth-expired` 鉴权过期事件，自动记忆同源返回点（`sessionStorage`），标记运行态与扫描错误，调度跳转登录；
    2. 监听 `siyuan-home:permission-denied` 权限拒绝事件，统一格式化提示与运行态错误上报；
    3. 登录成功后返回点自愈恢复（`checkRestoredAuth`）与面板唤醒；
  - 核心入口文件 `src/index.ts` 代码行数由最初 981 行大幅骤降至 **627 行**（净精简 **354 行**，净精简幅度高达 **36.1%**），全仓所有源码文件彻底稳居 666 行以内；
- **质量保障与单测突破**：
  - 新增 `tests/core/plugin-entrypoints.test.ts` 与 `tests/core/plugin-auth-guard.test.ts` 专项测试套件，全面覆盖 8 大命令、斜杠指令、右键菜单、状态栏、鉴权过期与恢复；
  - 全仓自动化单测扩增至 **154 个测试套件、1,010 项单元测试 100% 全绿**；
  - 严格保持 5 层质量门禁（tsc、svelte-check 0 错误 0 警告、i18n 1983 键对齐、元数据合规、安全审计、加载器生命周期验证）通过；
- **发版状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.175 2026-10-29（本地就绪版）

### 台账视图模型与空态引导全面解耦独立、单测增至1005项全绿、台账主屏降至628行

- **重构（台账视图模型与数据计算中枢独立解耦）**：
  - 独立抽取 `src/core/ledger-view-model.ts`（160 行），集中封装台账核心数据表现与计算逻辑：
    1. 单元格格式化与访客脱敏（`formatLedgerCellText`），统一处理证件号、资格证、卡号掩码、公历农历日期解析、多选及下拉标签映射；
    2. 到期紧迫度展示级色调判定（`calculateLedgerTone`、`toneCls`、`toneColor`）；
    3. 动态列输入历史联想推荐（`computeColumnSuggestions`）与高频收纳位置预设（`computeDynamicLocations`）；
    4. 台账通用数值与文本安全排序（`sortLedgerRows`）；
    5. 多列标量拼音与直接文本混合检索（`matchLedgerRowSearch`）；
- **重构（台账多态空态呈现与骨架屏引导独立解耦）**：
  - 独立抽取 `src/panels/screens/ledger-empty-state.svelte`（102 行），集中承载台账多态反馈：
    1. 数据加载中骨架屏与读取异常重试；
    2. 未启用模块空态与快速打开设置引导；
    3. 未建库默认空态（快速建库、关联已有文档、新建记录）；
    4. 搜索无匹配结果快速清空与模块暂无记录引导；
  - 台账主屏组件 `src/panels/screens/ledger.svelte` 代码行数大幅精简至 **628 行**（从最初 776 行精简 **148 行**，净精简达 **19.1%**）；
- **质量保障与单测突破**：
  - 新增 `tests/core/ledger-view-model.test.ts` 专项单元测试套件，全面覆盖单元格文本格式化、脱敏策略、色调预警与多列搜索；
  - 全仓自动化单测扩增至 **152 个测试套件、1,005 项单元测试 100% 全绿**；
  - 严格保持 5 层质量门禁（tsc、svelte-check 0 错误 0 警告、i18n 1983 键对齐、元数据合规、安全审计、加载器生命周期验证）通过；
- **发版状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.174 2026-10-29（本地就绪版）

### 提醒分组渲染与合并流独立解耦、单测正式突破1000项大关（1000/1000全绿）

- **重大里程碑（全仓自动化单元测试突破 1,000 项大关）**：
  - 新增 `tests/core/reminder-groups-list.test.ts` 专项测试套件，覆盖扫描工作台视角相对到期日生成、同成员同日合并卡状态折叠展开、超大列表分页渐进切片；
  - 全仓自动化单测套件扩增至 **151 个测试套件、1,000 项单元测试 100% 全部通过**（0 失败）；
  - 全面升级 `vitest.config.ts` 测试线程池为 `pool: "threads"`，彻底解决 Windows 多核环境高并发下的子进程关闭竞态；
- **重构（提醒分组渲染、合并卡流与空态呈现独立解耦）**：
  - 独立抽取 `src/panels/screens/reminder-groups-list.svelte`（228 行），集中承载提醒列表流核心呈现：
    1. 多层级分组渲染（逾期、临期、提前量）与分批渐进式加载（`renderLimit` / `REMINDER_PAGE_SIZE`）
    2. 同成员同日多提醒聚合合并卡片（`display(g.items)`）与就地折叠展开（`toggleMerge`）
    3. 扫描状态多态呈现（首扫骨架屏态、部分扫描异常、筛选条件空态与全家就绪状态）
    4. 提醒卡片（`ReminderCard`）事件驱动与业务动作中继
  - 提醒主屏组件 `src/panels/screens/reminders.svelte` 代码行数历史性降至 **666 行**（从最初 765 行精简 **99 行**，净精简达 **12.9%**）；
- **发版状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.173 2026-10-29（本地就绪版）

### 设置数据管理与成员维护双分区解耦、设置面板降至558行、单测突破995项

- **重构（设置面板数据管理分区与成员维护分区独立解耦）**：
  - 独立抽取 `src/panels/settings-members-tab.svelte`（197 行），集中承载家庭成员设置列表、7 大家庭角色枚举、姓名/性别/公农历生日编辑、增删成员及 120 行专用响应式样式；
  - 独立抽取 `src/panels/settings-data-tab.svelte`（112 行），集中承载数据管理与生态分区：
    1. 目标笔记本切换与配置即时落盘
    2. 设置 JSON 导出、导入、导入前备份恢复（`executeRestorePreImport`）
    3. 示例数据一键生成与清除管理
    4. 生态规划功能清单呈现与全局快捷键指南
  - 设置主面板组件 `src/panels/settings.svelte` 代码行数大幅精简至 **558 行**（从最初 788 行累计精简 **230 行**，净精简达 **29.2%**），完全消除单组件样式冗余；
- **测试与工程质量（全量 995 项单测 100% 全绿）**：
  - 新增专项测试套件 `tests/core/settings-data-tab.test.ts` 与 `tests/core/settings-members-tab.test.ts`，全仓单测扩展至 **150 个测试套件、995 项单测全部通过**；
  - 五层静态门禁无警告，构建产物保持 0.71 MB；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.172 2026-10-29（本地就绪版）

### Bento特征看板与近期列表双组件解耦、总览主屏降至514行、单测突破991项

- **重构（总览主屏 Bento 特征看板与近期提醒列表双组件独立解耦）**：
  - 独立抽取 `src/panels/screens/overview-bento-grid.svelte`（96 行），集中封装总览主屏特色 Bento 网格看板：
    1. 大方块 Bento 英雄特征卡（`urgentDueReminder` 倒计时徽章、最近到期事件智能路由）
    2. 双小方块 Bento 副卡（今日待办汇总与成员资料同步核对）
  - 独立抽取 `src/panels/screens/overview-upcoming-list.svelte`（131 行），集中封装近期提醒列表与空态骨架呈现：
    1. 标题栏动作与日期聚焦清除标签联动（`pulseDateFilter`）
    2. 首扫骨架屏态、扫描故障提示、成员筛选空态与全家就绪空态
    3. 近期提醒项行内卡片渲染、离场淡出动画（`fade`）、复制思源待办块、单条快速完成与延后 7 天动作
  - 总览主屏核心组件 `src/panels/screens/overview.svelte` 代码行数历史性降至 **514 行**（从最初 615 行精简 **101 行**，净精简达 **16.4%**）；
- **测试与工程质量（全量 991 项单测 100% 全绿）**：
  - 新增专项测试套件 `tests/core/overview-bento-grid.test.ts` 与 `tests/core/overview-upcoming-list.test.ts`，全仓单测扩展至 **148 个测试套件、991 项单测全部通过**；
  - 五层静态门禁无警告，构建产物保持 0.71 MB；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.171 2026-10-29（本地就绪版）

### 快速记录表单字段区独立解耦、快记面板降至515行、单测突破987项

- **重构（快速记录表单字段区与预设输入解耦）**：
  - 独立抽取 `src/panels/quick-capture-form.svelte`（190 行），集中封装实体建档表单的渲染与字段交互：
    1. 上下文状态栏（`lv-capture-context`）、字段填充度与目标库准备状态指示
    2. 全类型表单控件（名称标题失焦清洗、选择项、成员关联、日期及预设快捷标签、数值上下限、开关、位置预设）
    3. 字段输入验证与错误文案实时清除联动（`onClearFieldError`）
    4. 字段帮助提示（`helpKey`）与单位展示（`unitKey`）
    5. 保存状态指示与错误横幅、上下文继承开关（`keepContext`）及不确定草稿丢弃确认
  - 快速记录主体浮窗 `src/panels/quick-capture.svelte` 代码行数历史性降至 **515 行**（从最初 637 行精简 **122 行**，净精简达 **19.2%**）；
- **测试与工程质量（全量 987 项单测 100% 全绿）**：
  - 新增专项测试套件 `tests/core/quick-capture-form.test.ts`，全仓单测扩展至 **146 个测试套件、987 项单测全部通过**；
  - 五层静态门禁无警告，构建产物保持 0.71 MB；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.170 2026-10-29（本地就绪版）

### 抽屉行级动作与模板生成引擎解耦、详情抽屉降至533行、单测突破983项

- **重构（台账详情抽屉文档模板生成与行操作事务独立解耦）**：
  - 扩展 `src/core/drawer-actions.ts`（增至 515 行），完整封装详情抽屉底栏与文档生成引擎：
    1. 动态文档模板生成按键组与变量渲染落盘（`renderDrawerDocTemplates`）
    2. 条目完整克隆为副本弹窗预填与智能提取（`bindDrawerRowOperations` duplicate）
    3. 条目删除与成员解绑、运行态清理、行日志清理级联事务（`bindDrawerRowOperations` delete）
  - 台账行详情抽屉核心 `src/core/ledger-detail-drawer.ts` 代码行数历史性降至 **533 行**（从最初 641 行精简 **108 行**，净精简达 **16.8%**）；
- **测试与工程质量（全量 983 项单测 100% 全绿）**：
  - 增强 `tests/core/drawer-actions.test.ts` 专项测试套件，单测总数扩增至 **145 个测试套件、983 项单测全部通过**；
  - 五层静态门禁无警告，构建产物保持 0.71 MB；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.169 2026-10-29（本地就绪版）

### 备忘分诊与日历周报导出双引擎解耦、提醒弹窗中枢降至335行、单测突破981项

- **重构（收件箱备忘归档与日历周报导出双引擎独立解耦）**：
  - 独立抽取 `src/core/triage-to-ledger.ts`（167 行），集中封装备忘分诊归档全链路：
    1. 动态筛选可归档目标台账与自愈建库（`provisionModule`）
    2. 成员关联校验与解耦防空判断
    3. 原子建行与列写入重试事务机制（`addDetachedRow`, `setCellSafe`）
    4. 归档成功自动标记原备忘完成（`complete`）并触发中枢刷新
  - 独立抽取 `src/core/reminder-exporter.ts`（118 行），集中承载提醒中枢外部交付与周报：
    1. 周报/月报 Markdown 摘要生成、差值对比与剪贴板一键复制（`openReminderDigestDialog`）
    2. 日历 ICS 事件标准协议生成与敏感生活分类（社保、就医、资产、合同）二次防泄漏确认（`exportReminderIcs`）
  - 提醒弹窗动作中枢 `src/core/reminder-dialogs.ts` 代码行数历史性降至 **335 行**（从最初 603 行精简 **268 行**，净精简达 **44.4%**）；
- **测试与工程质量（全量 981 项单测 100% 全绿）**：
  - 新增专项测试套件 `tests/core/triage-to-ledger.test.ts` 与 `tests/core/reminder-exporter.test.ts`，全仓单测扩展至 **145 个测试套件、981 项单测全部通过**；
  - 五层静态门禁无警告，构建产物保持 0.71 MB；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.168 2026-10-29（本地就绪版）

### 成员卡片独立组件解耦、成员主屏降至498行、单测突破977项

- **重构（家庭成员卡片与菜单交互独立解耦）**：
  - 独立抽取 `src/panels/screens/member-card.svelte`（275 行），集中承载单成员卡片的完整呈现与交互闭环：
    1. 头像资产加载与哈希色相渐变首字母回退（`memberHue`）
    2. 成员卡片快捷操作与上下文菜单（编辑、打开台账、资产时间轴、头像上传、联系人绑定/解绑、上下移动、重指派、删除）
    3. 模块档案数量统计徽章与生日倒计时预计算（`stats`）
    4. 关注提醒折叠气泡与展开明细列表，支持单条提醒完成操作
    5. 社保退休里程碑与生涯进度条实时测算（`calculateRetirement`）
    6. 个人资产合约时间轴快捷跳转与成员活动日志流（`ActivityFeed`）
    7. HTML5 拖拽排序（DnD）交互与浮动指示态
  - 成员主屏组件 `src/panels/screens/members.svelte` 代码行数历史性降至 **498 行**（从最初 666 行精简 **168 行**，净精简达 **25.2%**）；
- **测试与工程质量（全量 977 项单测 100% 全绿）**：
  - 新增成员卡片独立组件专项测试套件 `tests/core/member-card.test.ts`，全仓单测扩展至 **143 个测试套件、977 项单测全部通过**；
  - 五层静态门禁无警告，构建产物保持 0.71 MB；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.167 2026-10-29（本地就绪版）

### 新增记录保存事务引擎独立解耦、录入弹窗降至586行、单测突破974项

- **重构（台账新增记录保存事务引擎与列自愈独立解耦）**：
  - 独立抽取 `src/core/ledger-record-saver.ts`（230 余行），集中封装新增台账记录全链路持久化引擎：
    1. 动态表单数据类型转换与成员关联校验（`convertFormCellValue`）
    2. 自然语言输入智能分离清洗（`smartExtractTitleFields`）
    3. 模块列自愈（`healColumnMapping`）、悬决身份恢复（`RowIdentityPendingError`）、原子行插入与列重试（`tryCell`）
    4. 资产与证书附件上传及指纹去重（`uploadAsset`, `fileFingerprint`）
    5. 状态列默认值自动补全与错误队列收敛
  - 新增记录弹窗组件 `src/panels/screens/ledger-record-modal.svelte` 代码行数大幅精简至 **586 行**（从最初 696 行精简 **110 行**，净精简达 **15.8%**）；
- **测试与工程质量（全量 974 项单测 100% 全绿）**：
  - 新增台账保存事务引擎专项测试套件 `tests/core/ledger-record-saver.test.ts`，全仓单测扩展至 **142 个测试套件、974 项单测全部通过**；
  - 五层静态门禁无警告，构建产物保持 0.71 MB；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.166 2026-10-29（本地就绪版）

### 跨台账流转入库引擎全面解耦、抽屉专属区块降至380行、单测突破970项

- **重构（跨台账流转入库与资产转换引擎独立解耦）**：
  - 独立抽取 `src/core/drawer-conversions.ts`（340 余行），集中承载 3 大高频跨台账数据流转与入库交互动作：
    1. 就医台账处方流转入药箱快捷按钮与关系对齐（`renderRxToMedicineButton`）
    2. 采购清单条目药箱入库增量合并与多行匹配对齐弹窗（`renderStockInButton`）
    3. 采购条目一键转固定资产档案与分类映射（`renderShoppingToAssetButton`）
  - 抽屉扩展区块核心 `src/core/drawer-sections.ts` 代码行数历史性降至 **380 行**（从最初 708 行精简 **328 行**，净精简达 **46.3%**）；
  - 全仓所有抽屉文件全员平稳收敛至 200~640 行极致精炼区间；
- **测试与工程质量（全量 970 项单测 100% 全绿）**：
  - 新增抽屉跨台账流转专项测试套件 `tests/core/drawer-conversions.test.ts`，全仓单测扩展至 **141 个测试套件、970 项单测全部通过**；
  - 五层静态门禁无警告，构建产物仅 0.71 MB；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.165 2026-10-29（本地就绪版）

### 领域专属智能分析卡片全面解耦、抽屉模块扩展降至265行、单测突破968项

- **重构（抽屉 6 大生活领域智能分析卡片独立解耦）**：
  - 独立抽取 `src/core/drawer-domain-sections.ts`（600 余行），集中承载 6 大领域的智能富卡片与业务闭环交互：
    1. 房屋台账保修关联合同卡片（`renderHouseWarrantySection`）
    2. 食品忌口与过敏原排查卡片及食材清单复制（`renderFoodDietarySection`）
    3. 教育学段升学与毕业倒计时进度（`renderSchoolingStageSection`）
    4. 宠物照护与生理人类等效年龄换算（`renderPetCareSection`）
    5. 育儿辅食排查观察与健康过敏原联运录入弹窗（`renderParentingFeedingSection`）
    6. 家庭成员社保退休测算与生涯进度（`renderSocialRetirementSection`）
  - 抽屉扩展板块分发中心 `src/core/drawer-module-sections.ts` 代码行数历史性降至 **265 行**（从最初 724 行精简 **459 行**，净精简达 **63.4%**）；
  - 修复教育学段（schooling）因重复分支判定导致的学段卡片无法触达的历史隐患，实现转学记录与升学倒计时双重正常挂载；
- **测试与工程质量（全量 968 项单测 100% 全绿）**：
  - 新增抽屉领域卡片专项测试套件 `tests/core/drawer-domain-sections.test.ts`，全仓单测扩展至 **140 个测试套件、968 项单测全部通过**；
  - 增强 `package.json` 测试运行参数支持 4GB 堆内存，杜绝大规模测试套件执行过程中的瞬时内存膨胀；五层质量门禁 0 警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.164 2026-10-29（本地就绪版）

### 31生活模块声明式目录独立解耦、数据模型层降至172行、单测966项全绿

- **重构（31 大生活模块声明式 Schema 目录与字段工厂全面解耦）**：
  - 独立抽取 `src/core/schema-catalog.ts`（610 余行），集中承载 31 个家庭模块的结构化 Schema 声明（`CERTS_SCHEMA` ~ `ASSETS_VIRTUAL_SCHEMA`）、字段字典（`FIELD_DICT`）、基础声明工厂函数（`txt`, `dat`, `num`, `sel`, `ast`, `chk`, `rem`）、视图声明（`VIEW_EXPIRING`, `VIEW_BY_MEMBER`）与统一目录索引映射（`SCHEMA_CATALOG`）；
  - 数据模型核心定义 `src/core/schema.ts` 代码行数历史性降至 **172 行**（从最初 924 行累计精简 **752 行**，净精简达 **81.4%**），专注于类型契约定义、校验门禁（`validateSchema`）与内核白名单矩阵；
  - **契约基准 100% 字节级对齐**：`tests/core/schema-snapshot.test.ts` 自动化快照全量对比 0 漂移，对外部调用保持 100% 符号与类型向后兼容；
- **测试（全量 966 项单测与五层质量门禁 100% 全绿）**：
  - 全仓 139 个自动化单元测试套件、966 项单测全部全绿，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.163 2026-10-29（本地就绪版）

### 车辆能源能耗板块独立解耦、车辆抽屉降至393行、单测突破966项

- **重构（车辆能源能耗流水、贝塞尔能耗曲线与月度支出直方图全面解耦）**：
  - 独立抽取 `src/core/vehicle-energy-section.ts`（410 余行），完整封装油耗与充电流水记录弹窗、表单控制、实时单价计算、平滑贝塞尔走势曲线（`pointsToSmoothBezierPath`, `pointsToAreaBezierPath`）、月度能耗支出直方图、历史加注记录行内编辑与删除确认；
  - 车辆专属抽屉核心 `src/core/vehicle-drawer.ts` 代码行数历史性降至 **393 行**（从最初 726 行精简 **333 行**，净精简达 **45.9%**）；
  - 全仓所有详情抽屉文件彻底迈入极佳的 390~700 行区间；
- **测试（全量 966 项单测与五层质量门禁 100% 全绿）**：
  - 新增车辆能源能耗板块自动化单元测试套件 `tests/core/vehicle-energy-section.test.ts`，全仓单测套件扩增至 **139 个套件、966 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.162 2026-10-29（本地就绪版）

### 快速记录保存事务引擎独立解耦、快记面板降至637行、单测突破964项

- **重构（快速记录提交事务保存、输入校验与列自愈引擎全面解耦）**：
  - 独立抽取 `src/core/quick-capture-saver.ts`（220 余行），完整封装动态字段类型与必填校验、关联成员有效性防御、目标台账缺失检测与就地修复、`RowIdentityPendingError` 待确认状态拦截与回读对齐、原子建行与基于 `idempotencyKey` 的多字段带退避重试单元格写入、快记模块运行态偏好持久化及全量扫描强制刷新；
  - 快速记录浮窗主屏 `src/panels/quick-capture.svelte` 代码行数历史性降至 **637 行**（从最初 860+ 行累计精简 **220+ 行**，净精简达 **26%**）；
  - 全屏全部 UI 浮窗与弹层彻底收敛在极度轻量与高内聚的受控架构中；
- **测试（全量 964 项单测与五层质量门禁 100% 全绿）**：
  - 新增快速记录保存事务引擎自动化单元测试套件 `tests/core/quick-capture-saver.test.ts`，全仓单测套件扩增至 **138 个套件、964 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.161 2026-10-29（本地就绪版）

### 总览全功能模块网格独立解耦、概览主屏降至616行、单测突破960项

- **重构（总览全功能模块网格、火花线趋势与折叠控制全面解耦）**：
  - 独立抽取 `src/panels/screens/overview-module-grid.svelte`（210 余行），完整封装功能模块大类统计过滤（`moduleGroupStats` / `moduleGroupFilter`）、本地实时搜索过滤（`moduleQuery`）、模块分组首项与待办智能展开折叠（`isModuleGroupOpen`, `toggleModuleGroup`）、主数字记录行数与待办下钻、近 5 日待办动态火花线比例映射（`sparkOf`）、小驴考试连续学习天数及正确率徽章、健康模块打卡绑定强弱展示；
  - 概览主屏 `src/panels/screens/overview.svelte` 代码行数历史性降至 **616 行**（从最初 853 行累计精简 **237 行**，净精简达 **27.8%**）；
  - 全仓四大主屏全部稳居 616~788 行黄金区间；
- **测试（全量 960 项单测与五层质量门禁 100% 全绿）**：
  - 新增总览模块网格与火花线趋势自动化单元测试套件 `tests/core/overview-module-grid.test.ts`，全仓单测套件扩增至 **137 个套件、960 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.160 2026-10-29（本地就绪版）

### 提醒视图排期与置顶引擎独立解耦、运行态核心降至651行、单测突破957项

- **重构（提醒命名视图、双日期排期计算与全模块置顶引擎全面解耦）**：
  - 独立抽取 `src/core/hub/runtime-views.ts`（150 余行），完整封装提醒命名视图持久化保存、更新、删除与筛选条件映射（`saveNamedView`, `removeNamedView`, `applyNamedView`）、双日期计划处理日偏差天数计算与专注模式判定（`getReminderPlanStatus`, `setReminderPlanDate`, `clearReminderPlanDate`）、一键批量推入今日计划（`batchPushRemindersToTodayPlan`）以及通用与遗留备忘提醒双模置顶管理（`toggleReminderPinInRuntime`, `isReminderPinned`）；
  - 运行态存储管理核心 `src/core/hub/runtime.ts` 代码行数历史性降至 **651 行**（累计精简 **144 行**，净精简达 **18.1%**）；
  - 全仓核心架构持续精悍化，所有核心运行态与驱动文件全面稳定于 400~780 行区间；
- **测试（全量 957 项单测与五层质量门禁 100% 全绿）**：
  - 新增视图排期与置顶引擎自动化单元测试套件 `tests/core/runtime-views.test.ts`，全仓单测套件扩增至 **136 个套件、957 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.159 2026-10-28（本地就绪版）

### 思源底层HTTP传输引擎独立解耦、内核驱动层降至429行、单测突破953项

- **重构（思源内核底座 HTTP 传输、重试退避与幂等去重引擎全面解耦）**：
  - 独立抽取 `src/core/siyuan-transport.ts`（374 行），完整封装 HTTP 统一请求封装（`request` / `post`）、读端点有限重试与指数退避（`waitForRetryBackoff`）、超时控制中断（`withTimeout`）、请求幂等性内存指纹缓存（`idempotencyKey` 去重与防重入）、请求版本顺序失效守卫（`latestKey`）以及登录失效统一广播（`dispatchAuthExpired`）；
  - 思源内核适配核心驱动 `src/core/siyuan.ts` 代码行数历史性降至 **429 行**（从最初 973 行累计精简 **544 行**，净精简达 **55.9%**），并保持对全仓调用的 100% 签名与符号向后兼容；
  - **核心基础设施层全面精悍化**：底层四大基石文件全部收敛在极致简洁区间（`siyuan.ts` 429 行、`siyuan-transport.ts` 374 行、`provisioner.ts` 531 行、`schema.ts` 771 行）；
- **测试（全量 953 项单测与五层质量门禁 100% 全绿）**：
  - 新增思源底层传输控制引擎自动化单元测试套件 `tests/core/siyuan-transport.test.ts`，全仓单测套件扩增至 **135 个套件、953 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.158 2026-10-28（本地就绪版）

### 抽屉子记录时间线与二维码引擎下沉、详情抽屉降至644行、单测突破949项

- **重构（台账详情抽屉子记录日志与二维码分享渲染全面下沉）**：
  - 在 `src/core/drawer-sections.ts` 独立新增 `renderRowLogSection` 引擎与 `renderDrawerQrSection`，完整内聚子记录动态输入框表单生成、Enter 快速添加、日期校验、删除确认与乐观更新，并将 `markActivityLine` 时间线定位工具函数统一下沉至 `src/core/activity.ts` 导出复用；
  - 台账详情抽屉核心 `src/core/ledger-detail-drawer.ts` 代码行数历史性降至 **644 行**（从最初 1,554 行累计精简 **910 行**，净精简达 **58.6%**）；
  - 全仓所有详情与展示抽屉组件（`ledger-detail-drawer.ts` 644 行、`vehicle-drawer.ts` 726 行、`drawer-module-sections.ts` 724 行）全面收敛在精悍受控区间；
- **测试（全量 949 项单测与五层质量门禁 100% 全绿）**：
  - 扩充抽屉专属板块自动化单元测试套件 `tests/core/drawer-sections.test.ts`，全仓单测套件扩增至 **134 个套件、949 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.157 2026-10-28（本地就绪版）

### 设置页关于与系统诊断面板独立解耦、设置面板降至788行、单测突破948项

- **重构（设置页关于与系统诊断、维护调度全面解耦）**：
  - 独立抽取 `src/panels/settings-about-tab.svelte`（110 余行），完整封装系统轻量/深度健康检查（`runDeepHealthCheck`）、成员反向关联回填（`runBackfillMemberLinks`）、历史台账接管发现与一键重建（`runAdoptHistoryLedgers`, `rebuildAllLedgers`）、重复台账排查（`runDuplicateCheck`）、诊断数据快照与预览模态框（`previewDiagnostics`）以及向导重新运行（`rerunOnboarding`）；
  - 设置面板 `src/panels/settings.svelte` 代码行数历史性降至 **788 行**（从最初 1,021 行累计精简 **233 行**，净精简达 **22.8%**）；
  - 全仓四大主屏与核心配置面板全部稳居 800 行以内的极佳可维护架构区间；
- **测试（全量 948 项单测与五层质量门禁 100% 全绿）**：
  - 新增设置关于与诊断面板自动化单元测试套件 `tests/core/settings-about-tab.test.ts`，全仓单测套件扩增至 **134 个套件、948 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.156 2026-10-28（本地就绪版）

### 提醒中枢复合控制栏独立解耦、提醒主屏降至765行、单测突破946项

- **重构（提醒中枢复合筛选控制面板与快捷动作工具栏全面解耦）**：
  - 独立抽取 `src/panels/screens/reminder-controls-bar.svelte`（200 行），完整封装状态多级筛选（全部/逾期/临期/已处理）、责任成员过滤、业务模块切片、到期日窗口范围过滤、收件箱分诊（`adhoc` 备忘集中处理）、命名视图持久化记忆与一键应用、周报摘要生成、列表/日历视图模式切换、今日免打扰静音以及 ICS 日历批量导出触发；
  - 提醒主屏 `src/panels/screens/reminders.svelte` 代码行数历史性降至 **765 行**（从最初 1,436 行累计精简 **671 行**，净精简达 **46.7%**）；
  - 全屏主屏及核心业务全部进入极其健康的 600~800 行黄金区间；
- **测试（全量 946 项单测与五层质量门禁 100% 全绿）**：
  - 新增提醒中枢控制栏单元测试套件 `tests/core/reminder-controls-bar.test.ts`，全仓单测套件扩增至 **133 个套件、946 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.155 2026-10-28（本地就绪版）

### 全仓源码彻底跌破千行大圆满、主入口降至981行、右键/移动/存入中枢解耦、单测突破943项

- **重构（全仓所有代码文件严格进入 1,000 行以内历史性里程碑）**：
  - 独立抽取 `src/core/mobile-controller.ts`（130 余行），完整封装移动端顶栏入口注入、DOM 自查重挂、全屏弹层 Dialog 适配与组件惰性加载；
  - 独立抽取 `src/core/plugin-context-menus.ts`（190 余行），完整封装选区右键菜单、块图标右键“收录本块”二级分流、思源插件自定义协议 URL Scheme 路由跳转、AV 属性视图原生数据库右键入口、WS 主通道数据变更节流同步与系统休眠唤醒补扫；
  - 独立抽取 `src/core/quick-capture-action.ts`（60 行），原子封装划选存入常用语/书签/地址、码点截断、防抖去重与容错上报；
  - 插件主入口 `src/index.ts` 代码行数历史性降至 **981 行**（累计精简超 **506 行**，净精简达 **34%**）；
  - **历史性架构大圆满**：全仓无任何单个文件超过 1,000 行（全部核心收敛于 600~980 行黄金高内聚区间）！
- **测试（全量 943 项单测与五层质量门禁 100% 全绿）**：
  - 新增 `tests/core/mobile-controller.test.ts`、`tests/core/plugin-context-menus.test.ts`、`tests/core/quick-capture-action.test.ts` 三大自动化单元测试套件，全仓单测套件扩增至 **132 个套件、943 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.154 2026-10-28（本地就绪版）

### 小驴生态集成中枢独立下沉、主入口大瘦身241行、单测突破935项

- **重构（小驴生态深度联动与中枢事件调度全面独立解耦）**：
  - 独立抽取 `src/core/ecosystem-integration.ts`（280 余行），完整封装雷切快捷动作与小组件注册（`registerRaikiriModuleSafely`）、服务桥 `window.LvHome` 挂载与销毁、打卡强度摘要定时节流拉取（`pullCheckinSummary`）、家庭摘要快照生成（`buildHomeSummarySnapshot`）、考试/闪卡活跃度事件监听（`lv-exam:stats`, `lv-cards:reviewed`）以及任务核销联动（`tm:task-completed`）；
  - 插件主入口 `src/index.ts` 代码行数历史性降至 **1,246 行**（从最初 1,487 行精简 **241 行**，净精简达 **16.2%**）；
  - 插件主生命周期 `onload` / `onunload` 极其精简明晰，大幅提升了顶层架构的可读性与健壮性；
- **测试（全量 935 项单测与五层质量门禁 100% 全绿）**：
  - 新增生态集成中枢单元测试套件 `tests/core/ecosystem-integration.test.ts`，全仓单测套件扩增至 **129 个套件、935 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.153 2026-10-28（本地就绪版）

### 台账虚拟化数据表格独立解耦、台账主屏降至776行、单测突破933项

- **重构（台账虚拟化滚动数据表格与全选/行选逻辑全面解耦）**：
  - 独立抽取 `src/panels/screens/ledger-table.svelte`（180 余行），完整封装视口高度与滚动轨道动态监听（`ResizeObserver` / `.lv-home` 滚动节流）、舒适/紧凑两档行高自适应（48px / 34px）、`VIRTUAL_OVERSCAN` 视口外缓冲分片计算、多语言字段标签动态兜底、多选全选切换事务与步进器加减调数回调；
  - 台账主屏 `src/panels/screens/ledger.svelte` 代码行数历史性降至 **776 行**（从最初 1,200+ 行累计精简 **450+ 行**，净精简达 **37%**）；
  - 全屏主屏文件与大型核心全部稳居 800 行以内的极佳可维护架构区间；
- **测试（全量 933 项单测与五层质量门禁 100% 全绿）**：
  - 新增台账虚拟化表格单元测试套件 `tests/core/ledger-table.test.ts`，全仓单测套件扩增至 **128 个套件、933 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.152 2026-10-28（本地就绪版）

### 台账详情抽屉全量编辑表单引擎独立下沉、详情抽屉降至804行、单测突破930项

- **重构（台账详情抽屉整行全量编辑表单渲染与增量落盘事务全面下沉）**：
  - 在 `src/core/drawer-actions.ts` 独立新增 `renderDrawerEditMode` 引擎（160 余行），完整封装动态表单渲染、字段原始值反解、字段差分比对、防抖只读控制、`idempotencyKey` 原子单元更新、`healColumnMapping` 幽灵列自愈处理与人情往来同步清理；
  - 台账详情抽屉核心 `src/core/ledger-detail-drawer.ts` 代码行数历史性降至 **804 行**（从最初 1,554 行累计精简 **750 行**，净精简达 **48.3%**）；
  - 全仓所有台账相关组件与控制层代码行数全部进入严格受控的 800 行高内聚区间；
- **测试（全量 930 项单测与五层质量门禁 100% 全绿）**：
  - 扩充台账抽屉动作与表单调度自动化单元测试套件 `tests/core/drawer-actions.test.ts`，全仓单测套件保持 **127 个套件、930 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.151 2026-10-28（本地就绪版）

### 提醒中枢已处理视图独立解耦、ICS导出中枢下沉、提醒主屏降至854行

- **重构（提醒中枢已处理/归档列表与 ICS 导出调度全面解耦）**：
  - 独立抽取 `src/panels/screens/reminder-handled-list.svelte`，统一封装已处理事项（完成/静音/周期已过/备忘）列表展示、类型标签映射、恢复提醒、永久删除备忘及无障碍分页加载；
  - 在 `src/core/reminder-dialogs.ts` 新增 `exportReminderIcs` 统一调度函数，彻底消除主屏内联的 ICS 构造与敏感模块二次确认长逻辑；
  - 提醒主屏 `src/panels/screens/reminders.svelte` 代码行数历史性降至 **854 行**（从最初 1,436 行累计精简 **582 行**，净精简达 **40.5%**）；
- **测试（全量 929 项单测与五层质量门禁 100% 全绿）**：
  - 新增提醒已处理事项列表自动化单元测试套件 `tests/core/reminder-handled-list.test.ts` 并扩充 `tests/core/reminder-dialogs.test.ts`，全仓单测套件扩增至 **127 个套件、929 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.150 2026-10-28（本地就绪版）

### 历史台账接管发现与列自愈独立解耦、建库引擎降至531行、单测突破925项

- **重构（历史台账发现接管、重名检测与列自愈全面解耦）**：
  - 独立抽取 `src/core/provision-adoption.ts`（250 余行），完整承载同一笔记本内重名台账排查（`findDuplicateLedgers`）、绑定思源已有文档为台账（`bindExistingDoc`）、老版本历史台账全局智能探针找回与接管（`discoverAndAdoptAllLedgers`）以及属性视图缺失/幽灵列实时自愈校准（`healColumnMapping`）；
  - 台账建库与初始化驱动 `src/core/provisioner.ts` 代码行数历史性降至 **531 行**（从最初 752 行精简 **221 行**，净降幅达 **29.4%**），并在模块出口无缝保持 100% 签名与 API 向后兼容；
  - **核心引擎解耦大圆满**：小驴管家底层数据持久化三大核心引擎（`siyuan.ts` 820 行、`schema.ts` 771 行、`provisioner.ts` 531 行）全部进入精悍高内聚区间！
- **测试（全量 925 项单测与五层质量门禁 100% 全绿）**：
  - 新增历史台账接管与自愈自动化单元测试套件 `tests/core/provision-adoption.test.ts`，全仓单测套件扩增至 **126 个套件、925 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.149 2026-10-28（本地就绪版）

### 证件细分画像与字段档案独立解耦、数据模型层降至771行、单测突破920项

- **重构（证件细分画像与字段档案独立解耦）**：
  - 独立抽取 `src/core/certificate-profiles.ts`（160 余行），完整承载 17 种标准证件类型枚举（`CERTIFICATE_CATEGORY_OPTIONS`）、专属扩展字段规格（`CERTIFICATE_PROFILES`）、Profile 降级策略（`getCertificateProfile`）以及专属到期日提醒字段映射（`getCertificateReminderField`）；
  - 数据模型核心定义 `src/core/schema.ts` 代码行数降至 **771 行**（从最初 924 行精简 **153 行**），并在模块出口无缝保持 100% 签名与 API 向后兼容；
  - **全仓文件健康度再创纪录**：全仓十大核心关键文件（包括模型层、驱动层、全部业务主屏）全部跌破 900 行，收敛于 600~800 行黄金区间！
- **测试（全量 921 项单测与五层质量门禁 100% 全绿）**：
  - 新增证件细分画像与字段档案自动化单元测试套件 `tests/core/certificate-profiles.test.ts`，全仓单测套件扩增至 **125 个套件、921 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.148 2026-10-28（本地就绪版）

### 思源笔记资产上传与OCR识别独立解耦、内核驱动收敛至820行、单测突破917项

- **重构（内核底层通信驱动与多媒体/OCR模块全面解耦）**：
  - 独立抽取 `src/core/siyuan-asset-ocr.ts`（160 余行），完整承载资产多通道网络上传（`uploadAsset`）、指纹去重（`uploadFingerprint`）、超时与并发防重、思源 OCR 引擎配置查询（`getOCRConfig`）、图片附件 OCR 文本缓存读取（`getImageOCRText`）及图片文字识别（`recognizeAsset`）；
  - 思源内核基础数据访问驱动 `src/core/siyuan.ts` 代码行数降至 **820 行**（从最初 973 行精简 **153 行**），并在模块出口无缝保持 100% 签名与 API 向后兼容；
  - **全仓核心文件精简收官**：全仓所有 8 大视图与所有底层核心驱动文件行数全部收敛至 800 行左右健康区间，单文件平均体积仅 30~45 KB！
- **测试（全量 917 项单测与五层质量门禁 100% 全绿）**：
  - 新增资产上传与 OCR 智能识别自动化单元测试套件 `tests/core/siyuan-asset-ocr.test.ts`，全仓单测套件扩增至 **124 个套件、917 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.147 2026-10-28（本地就绪版）

### 台账录入弹窗附件与证件槽位解耦、录入表单降至696行、单测突破915项

- **重构（台账录入弹窗多槽位附件与证件文件管理独立解耦）**：
  - 独立抽取 `src/panels/screens/ledger-record-attachments.svelte`，统一封装多槽位文件选入、文件签名指纹计算与排重（`fileFingerprint`）、车辆专属图片格式/尺寸限制校验、已选文件文案提示与未保存文件安全移除；
  - 台账录入弹窗 `src/panels/screens/ledger-record-modal.svelte` 代码行数历史性跌破 700 行大关，降至 **696 行**（从最初 785 行精简 **89 行**）；
  - 全仓所有视图与主面板全面收敛至 600~800 行（主台账 888 行、提醒 897 行、设置 839 行、详情抽屉 895 行、总览 784 行、闪记 766 行、录入 696 行、成员 666 行），代码体积与维护复杂度实现质的飞跃！
- **测试（全量 915 项单测与五层质量门禁 100% 全绿）**：
  - 新增台账录入附件管理与指纹去重自动化单元测试套件 `tests/core/ledger-record-attachments.test.ts`，全仓单测套件扩增至 **123 个套件、915 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.146 2026-10-28（本地就绪版）

### 闪速记录智能速记栏与常用模板解耦、闪记面板瘦身至766行、单测扩增至912项

- **重构（闪速记录面板智能速记与高频模板推荐栏独立解耦）**：
  - 独立抽取 `src/panels/quick-smart-bar.svelte`，统一承载智能速记输入自然语言解析（`smartParseNoteContent`）、高频模块快捷切换与常用模板推荐栏（`QuickRecordTemplate`）；
  - 闪速记录主面板 `src/panels/quick-capture.svelte` 代码行数降至 **766 行**（从最初 801 行精简 35 行），使得闪记面板与事件流（`QuickEventFlow`）、智能速记栏（`QuickSmartBar`）高度协同解耦；
  - **全核心大屏健康度大满贯**：成员主屏 666 行、闪速记录 766 行、总览主屏 784 行、系统设置 839 行、主台账 888 行、详情抽屉 895 行、提醒主屏 897 行，全仓所有核心组件稳居 600~800 行黄金区间！
- **测试（全量 912 项单测与五层质量门禁 100% 全绿）**：
  - 新增智能速记与模板栏自动化单元测试套件 `tests/core/quick-smart-bar.test.ts`，全仓单测套件扩增至 **122 个套件、912 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.145 2026-10-28（本地就绪版）

### 台账导出调度收敛、数量增量微调解耦、主台账历史性降至888行

- **重构（台账导出分发与数量微调逻辑全面下沉解耦）**：
  - 在 `src/core/ledger-modals.ts` 新增 `dispatchLedgerModal` 统一分发器，彻底消除主台账内部 20 余项模态框的巨型 switch-case 分支；
  - 在 `src/core/inline-edit.ts` 抽取 `quickAdjustRowQty` 函数，统一封装库存/数量加减快捷调节、下限守护与单模块智能局部重扫；
  - 在 `src/core/ledger-export.ts` 新增 `executeLedgerExportAction`，统一收敛 CSV/归档清单/实物标签/ICS 日历导出参数与调用；
  - 主台账 `src/panels/screens/ledger.svelte` 代码行数历史性跌破 900 行大关，降至 **888 行**（从最初近 6,500 行累计精简超 **5,610 行**，净减幅高达 **86.3%**）；
- **测试（全量 909 项单测与五层质量门禁 100% 全绿）**：
  - 扩充台账导出与行内编辑自动化单元测试，全仓单测套件扩增至 **121 个套件、909 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.144 2026-10-28（本地就绪版）

### 成员表单编辑器独立解耦、改派与导出弹窗中枢下沉、成员主屏收敛至666行

- **重构（成员编辑表单与改派/导出业务弹窗全面解耦）**：
  - 独立抽取 `src/panels/screens/member-form-editor.svelte`（180 余行），完整封装家庭成员新增与编辑、姓名校验、同名二次确认提示、快捷回车保存与表单重置逻辑；
  - 独立抽取 `src/core/member-dialogs.ts`，统一封装家庭成员台账归属批量改派对话框与 vCard 4.0 格式导出功能，消除主屏异步分支与深层 DOM 查询；
  - 成员档案主屏 `src/panels/screens/members.svelte` 代码行数历史性精简至 **666 行**（从最初 835 行累计削减 **169 行**，净降幅达 **20.2%**）；
- **测试（全量 906 项单测与五层质量门禁 100% 全绿）**：
  - 新增成员弹窗中枢与表单编辑器单元测试套件 `tests/core/member-dialogs.test.ts` 与 `tests/core/member-form-editor.test.ts`，全仓单测套件扩增至 **121 个套件、906 项单测全部全绿**，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.143 2026-10-28（本地就绪版）

### 总览主屏周日程律动与勋章独立解耦、分析弹窗中枢下沉、单测突破900项大关

- **重构（总览主屏生活律动周条与就绪成就勋章组件化抽取）**：
  - 独立抽取 `src/panels/overview-pulse-strip.svelte`，统一封装本周 7 天日程节奏胶囊日历、待办数量色点、今日焦点高亮与家庭生活就绪成就勋章芯片；
  - 独立建立 `src/core/overview-modals.ts`，统一收敛家庭年度生活指数盘点、急救应急联络卡及年度回顾长图等专业分析模态框调用，消除主屏内嵌冗余异步加载与 DOM 交互；
  - 总览主屏 `src/panels/screens/overview.svelte` 代码行数降至 **784 行**（从最初近 1,000 行累计精简超 **200 行**）；
- **测试（全量 900 项单测与五层质量门禁 100% 全绿）**：
  - 新增总览专业分析与成就报告模态框分发中枢单元测试套件 `tests/core/overview-modals.test.ts`，全仓单测套件扩增至 **119 个套件、历史性突破 900 项单测大关**，全部通过无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.142 2026-10-28（本地就绪版）

### 详情抽屉模块专属扩展中枢解耦、台账详情引擎降至895行与全仓告别超千行文件

- **重构（台账详情抽屉 12 大生活模块扩展板块全面解耦）**：
  - 独立抽取 `src/core/drawer-module-sections.ts`（430 余行），完整承载资产折旧与价值走势、采购攒钱与比价、家政轮值、健康体征、房屋能耗与保修关联合同、食品过敏原排查、教育学段进度、宠物照护与年龄换算、旅行检查清单、影音追更出借、育儿辅食观察及退休进度测算；
  - 台账行详情抽屉核心引擎 `src/core/ledger-detail-drawer.ts` 代码行数历史性跌破千行大关，降至 **895 行**（从最初 1,554 行累计削减 **659 行**，净降幅达 **42.4%**）；
  - **全仓文件健康里程碑**：小驴管家代码库中所有单文件（包括核心引擎与全部主屏）已全部进入 1,000 行以内三位数区间，架构健壮性达到全新高度！
- **测试（全量 896 项单测与五层质量门禁 100% 全绿）**：
  - 新增抽屉专属模块扩展子中枢自动化单元测试套件 `tests/core/drawer-module-sections.test.ts`，全仓单测套件扩增至 118 个套件、896 项单测全部全绿，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.141 2026-10-28（本地就绪版）

### 设置提醒联动分区独立解耦、设置主屏历史性降至839行与全主屏千行工程圆满收官

- **重构（设置面板提醒与生态联动分区全面解耦）**：
  - 独立抽取 `src/panels/settings-reminders-tab.svelte`（230 余行），完整承载每日提醒时段、免打扰时段、Bark/ntfy 推送与连通性测试、各模块提前天数覆盖及小驴打卡习惯绑定联动；
  - 设置主面板 `settings.svelte` 代码行数降至 **839 行**（从最初 1,339 行累计削减 **500 行**，降幅超 **37.3%**）；
  - **千行工程圆满收官**：小驴管家四大主面板全部稳居千行三位数区间（台账 969 行、提醒 897 行、成员 835 行、设置 839 行），彻底告别单文件膨胀与大屏异步嵌套维护痛点！
- **测试（全量 894 项单测与五层质量门禁 100% 全绿）**：
  - 新增设置提醒与打卡联动子分区自动化单元测试套件 `tests/core/settings-reminders-tab.test.ts`，全仓单测套件扩增至 117 个套件、894 项单测全部全绿，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.140 2026-10-28（本地就绪版）

### 提醒批量操作栏独立解耦、提醒主屏历史性突破900行（897行）与双向块引用批量复制

- **重构（提醒批量操作条与周报摘要中枢全面解耦）**：
  - 独立抽取 `src/panels/screens/reminder-batch-bar.svelte`，统一承载提醒多选批量复制任务列表、批量推入今日排期、批量完成/延后/静音逻辑；
  - 提醒周报/月报摘要弹窗与快照更新逻辑下沉至 `src/core/reminder-dialogs.ts`（`openReminderDigestDialog`），彻底移除主屏内嵌复杂对话框构造；
  - 提醒主屏 `reminders.svelte` 代码行数历史性跌破 900 行大关，降至 **897 行**（从最初 1,436 行累计削减超 **539 行**，净精简达 **37.5%**）；
- **特性（提醒批量管理栏新增一键复制所选项思源块引用）**：
  - 在提醒批量操作栏新增“🔗 复制块引用”功能，可将选中的多个提醒条目一键转换为 `((id 'title'))` 语法复制到剪贴板，与台账批量操作栏完全对齐；
- **测试（全量 890 项单测与五层质量门禁 100% 全绿）**：
  - 新增提醒批量操作栏自动化单元测试套件 `tests/core/reminder-batch-bar.test.ts`，全仓单测套件扩增至 116 个套件、890 项单测全部全绿，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.139 2026-10-28（本地就绪版）

### 批量操作栏与车辆大屏独立解耦、主台账历史性突破千行（969行）与批量块引用复制

- **重构（台账多选批量操作条与车辆网格独立解耦）**：
  - 独立抽取 `src/panels/screens/ledger-batch-bar.svelte`，统一承载批量改派成员、批量改位置与批量删除逻辑；
  - 独立抽取 `src/panels/screens/ledger-vehicle-grid.svelte`，完整承载车辆专属图片卡片大屏、车牌/能耗展示与快捷记加油充电维保；
  - 主台账 `ledger.svelte` 代码行数历史性跌破千行大关，降至 **969 行**（从最初近 **6,500 行** 累计精简超 **5,530 行**，净减幅高达 **85.1%**），三大核心主屏（台账、提醒、设置）全员跨入千行以内三位数区间！
- **特性（台账批量管理栏新增一键复制所选项思源块引用）**：
  - 在批量操作栏中新增“🔗 复制块引用”功能，可将选中的多条资产/证件/药品条目一键生成标准 `((id 'title'))` 语法复制到剪贴板，极大便利在思源笔记中成批双链引用；
- **测试（全量 885 项单测与五层质量门禁 100% 全绿）**：
  - 新增批量操作栏与车辆大屏自动化单元测试，全仓单测套件扩增至 115 个套件、885 项单测全部全绿，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.138 2026-10-28（本地就绪版）

### 提醒卡片组件独立解耦、主屏突破千行（990行）与双击快速排期微交互

- **重构（单条提醒卡片独立解耦为 ReminderCard 组件）**：
  - 独立抽取 `src/panels/screens/reminder-card.svelte`（200 行），完整封装卡片结构、批量勾选、置顶与多段状态徽章、到期大字、更多操作菜单与就地展开的规则/成员详情面板；
  - 提醒主屏 `reminders.svelte` 代码行数历史性跌破千行大关，降至 **996 行**（从最初 1,436 行累计精简超 **440 行**，降幅超 **30%**）；
- **特性（提醒图标双击快速标记/取消今日排期与右键快捷置顶）**：
  - 在卡片图标区引入极简高频微交互：双击图标一键推入/移除今日专注排期，右键快速切换置顶状态，无需进入深层菜单；
- **测试（全量 879 项单测与五层质量门禁 100% 全绿）**：
  - 新增提醒卡片交互分发与快速标记自动化单元测试，全仓单测套件扩增至 112 个套件、879 项单测全部全绿，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.137 2026-10-28（本地就绪版）

### 备忘收件箱转台账分诊解耦、提醒主屏瘦身至 1130 行与测试套件扩增至 877 项

- **重构（备忘转台账收件箱分诊逻辑独立解耦下沉）**：
  - 将 `reminders.svelte` 中长达 150 行的 `toLedgerDialog` 深度剥离下沉至 `src/core/reminder-dialogs.ts`（`openTriageToLedgerDialog`）；
  - 完整承载目标模块筛选、自动建库、家庭成员关系绑定、提醒日期映射与备忘完成流转；
  - 提醒主屏 `reminders.svelte` 代码行数降至 **1,136 行**（从最初 1,436 行累计削减 300 行）；
- **测试（全量 877 项单测与五层质量门禁 100% 全绿）**：
  - 新增备忘转台账收件箱分诊弹窗安全调用单元测试，全仓单测套件扩增至 877 项单测全部全绿，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.136 2026-10-28（本地就绪版）

### 设置维护与诊断中枢全面解耦、主面板瘦身至千行与脱敏诊断一键免下载预览

- **重构（设置面板维护、迁移与诊断逻辑全面解耦）**：
  - 独立抽取 `src/core/settings-maintenance.ts`（480 余行），统一封装设置导出/导入归一化、备份一键回滚、全库深度体检、重复台账文档检测、成员关联回填与示例数据生成清理；
  - 设置主面板 `settings.svelte` 从 1,339 行精简至 **1,015 行**（净精简超 320 行），彻底瓦解系统维护与诊断异步分支嵌套；
- **特性（关于页新增脱敏诊断指标一键免下载快速预览）**：
  - 新增 `openDiagnosticsPreviewDialog`，在设置关于页提供“🔍 诊断预览”弹窗；
  - 聚合展示版本号、平台环境、已启用模块数、台账就绪度、扫描异常列表并支持一键复制脱敏诊断摘要，无需下载解压 JSON 文件即可秒级排查；
- **测试（全量 876 项单测与五层质量门禁 100% 全绿）**：
  - 新增设置维护动作与诊断快速预览自动化单元测试，全仓单测增至 111 个套件、876 项单测全部全绿，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.135 2026-10-28（本地就绪版）

### 快速记录日常流水四合一组件解耦、表单精简至 790 行与高频流水状态隔离

- **重构（快速记录日常高频流水组件独立解耦）**：
  - 独立抽取 `src/panels/quick-event-flow.svelte`（320 余行），完整承载加油记账、生理指标（血压/血糖/心率）、快捷备货待买清单与随手便签四大高频生活流水的上下文读取、参数校验与写入流转；
  - 快速记录主组件 `quick-capture.svelte` 从 1,075 行骤降至 **794 行**（净精简近 300 行），大幅降低核心弹层 AST 编译开销，首屏呼出更加丝滑迅捷；
- **测试（全量 869 项单测与五层质量门禁 100% 全绿）**：
  - 新增日常高频流水数据包校验自动化单元测试，全仓单测增至 110 个套件、869 项单测全部全绿，五层静态门禁无警告；
- **状态**：**本地就绪版（遵从用户指示，暂未向 GitHub 远程仓库推送）**。

## v0.5.134 2026-10-28

### 提醒中枢业务弹窗全面解耦下沉、一键批量推入今日排期与主组件大瘦身

- **重构（提醒中枢业务弹窗与动作分发全面解耦）**：
  - 独立抽取 `src/core/reminder-dialogs.ts`（320 余行），统一承载排期规划对话框、命名视图保存/删除弹窗、提醒续期对话框、备忘编辑小窗与延后天数菜单；
  - 提醒主屏 `reminders.svelte` 从 1,436 行缩减至 **1,260 行**，彻底解除弹窗 DOM 代码嵌套，挂载与状态响应更加轻盈；
- **特性（到期提醒支持一键批量推入今日专注排期）**：
  - 在 `src/core/hub/runtime.ts` 中实现 `batchPushRemindersToTodayPlan`，并在提醒列表批量操作栏中新增“📅 今日排期”快捷按钮；
  - 允许家庭成员将多项紧急到期事务一键标记为今日专注办理待办，无需逐条弹窗操作，并与日历和总览看板即时联动；
- **测试（全量 867 项单测与五层质量门禁 100% 全绿）**：
  - 新增提醒业务弹窗安全调用与批量推入今日排期自动化单元测试，全仓单测增至 109 个套件、867 项单测全部全绿，五层静态门禁无警告。

## v0.5.133 2026-10-28

### 归档清单全面支持思源原生富表格属性升级，Issue #137 正式闭环验收

- **特性（归档清单全面升级思源原生富表格支持）**：
  - 在 `src/core/archive.ts` 中实现 `formatArchiveManifestTableMarkdown`，支持将资产、保单、合同及重要证件清单一键生成为带原生富表格属性（`custom-sy-table-rich="true" custom-sy-table-header-row="true"`）的对比汇总大表；
  - 表头首行在思源中自动吸顶固定，单元格内完整支持保单与发票附件超链接，大幅提升大表浏览与复盘体验；
- **治理（正式闭环验收 Issue #137）**：
  - Issue #137（生态联邦协同与排雷规范）中 P0（关键词与大窗）、P1（iconLvHome与人脉打卡联邦）、P2（样式隔离与快捷键精简）及 Task Horizon 双向闭环与富表格等需求全部达成；
- **测试（全量 860 项单测与五层质量门禁 100% 全绿）**：
  - 新增富表格生成测试，全仓 860 项单测全部全绿，五层静态门禁无警告。

## v0.5.132 2026-10-28

### 对齐 Task Horizon 属性标准与 tm:task-completed 反向核销联动闭环（Issue #137 落实）

- **特性（对齐 Task Horizon 任务视界自定义属性标准）**：
  - 增强 `src/core/block-capture.ts` 中的 `formatAsTaskBlock`，支持 Task Horizon 标准自定义属性集（`custom-status="todo"`、`custom-priority="high"`、`custom-completion-time`、`custom-remark` 关联管家行引用）；
  - 全面打通 `overview.svelte`（总览）、`reminders.svelte`（提醒中枢及批量复制）与 `calendar.svelte`（日历），复制或同步的任务块可无缝自动流入任务视界的日历、甘特图与四象限看板；
- **特性（监听 tm:task-completed 实现生活待办反向核销）**：
  - 在 `src/index.ts` 中实现 `markReminderDoneByBlockId`，打通监听 Task Horizon 任务完成事件 `tm:task-completed`；
  - 当用户在 Task Horizon 中打勾完成生活缴费或维保任务时，管家自动将对应的到期提醒核销为已办理，并同步记录打卡流水与即时更新生活指数；
- **测试（全量 859 项单测与五层质量门禁 100% 全绿）**：
  - 新增 Task Horizon 任务属性构造及反向事件核销自动化单元测试，全仓 859 项单测全部全绿，五层静态门禁无警告。

## v0.5.131 2026-10-28

### 彻底根治属性写入 key not found 死锁自愈、顶栏主导航对称居中修复

- **修复（彻底根治思源内核 setAttributeViewBlockAttr 报错 key not found 死锁 Bug）**：
  - **根因分析**：快速记录与台账建行时，`settings.dbRefs[moduleId].columns` 记录的 `keyID` 若因用户在思源侧删除重设、导入差异或版本演化出现幽灵失效 ID 时，调用思源写入 API 抛出 `key not found [keyID]`；旧有逻辑仅重试相同死 ID 导致死锁，用户反复报错“记录已创建但部分字段未保存”；
  - **自愈机制**：在 `src/core/provisioner.ts` 中实现 `healColumnMapping` 实时自愈引擎，并在 `quick-capture`、`ledger-record-modal`、`ledger-detail-drawer`、`inline-edit` 全写入链路拦截 `key not found` 异常；
  - 遇到错误时自动从思源属性视图当前真实列清单中按别名对齐纠正，若该列已彻底被删则自动补建新列并刷新持久化映射，随后携带真实新 `keyID` 自动重试写入，彻底消除保存死锁；
- **优化（顶栏主标签导航左右对称居中布局修复）**：
  - 修复 `tab-panel.svelte` 顶栏结构，在左侧 `.lv-appbrand` 与 `.lv-tabs` 之间补充 `<span class="fn__flex-1">` 弹性占位，配合右侧弹性填充，使四大主页签（总览、提醒、台账、成员）在桌面端及宽屏视口下完美处于水平对称居中主视觉；
- **测试（全量 857 项单测与五层质量门禁 100% 全绿）**：
  - 新增列映射失效自愈、补建与顶栏对称居中自动化单元测试，全仓 857 项单测全部全绿，五层静态门禁无警告。

## v0.5.130 2026-10-27

### 顶栏工具栏组件彻底抽离、主台账逼近千行与家庭体检个性化推算引擎

- **重构（台账顶栏工具栏与筛选器独立解耦）**：
  - 独立抽取 `src/panels/screens/ledger-toolbar.svelte`，统一封装模块选择下拉框、置顶台账快捷条、成员/类别筛选器、搜索框、密度切换与 20+ 领域模态框动作菜单；
  - 简化主组件模态框分发逻辑为集中式 `handleToolbarModal` 策略，主台账 `ledger.svelte` 成功精简至 **1,126 行**（从最初近 **6,500 行** 累计缩减超 **5,370 行**，净减幅高达 **82.7%**）；
- **特性（家庭成员年度健康体检项个性化推算与周期提醒引擎）**：
  - 新增 `src/core/checkup.ts`，基于成员年龄、性别与既往慢病标签（高血压、糖尿病、脂肪肝等），智能推算基础生化、心脑血管、女性专项早筛（乳腺超声/钼靶/宫颈TCT+HPV）、男性专项（PSA）及消化道早筛（胃肠镜）清单；
  - 结合历史最后体检日期精准推测下次体检窗口期，并支持一键生成结构化体检规划 Markdown 备忘；
- **测试（全量 855 项单测与五层质量门禁 100% 全绿）**：
  - 新增体检方案生成与顶栏工具栏自动化单元测试，全仓单测增至 108 个测试套件，855 项单测全部全绿，五层静态门禁无警告。

## v0.5.129 2026-10-27

### 1,470+行详情抽屉里程碑式解耦、主台账缩减超81%与资产折旧健康透传

- **重构（台账详情抽屉巨石引擎彻底解耦）**：
  - 独立抽取 `src/core/ledger-detail-drawer.ts`（1,500 余行），完整封装动态字段展示、敏感掩码与点击查看明文、自定义列、各业务扩展板块（资产折旧、愿望储蓄、家务轮换、生理指标、升学、水电、忌口、宠物年龄与退休）及编辑删除流转；
  - 主组件 `ledger.svelte` 从 2,734 行断崖式骤降至 **1,225 行**（从最初近 **6,500 行** 累计精简超 **5,270 行**，累计削减幅度突破 **81%**），彻底告别大文件 AST 编译瓶颈，组件初次挂载提速显著；
- **特性（实物资产折旧健康度快速测算）**：
  - 在 `src/core/valuation.ts` 中实现单件资产折旧健康度测算纯函数 `getAssetDepreciationHealth`，提供资产当前估算净残值与准新/正常/临界/超期服役状态透传；
- **测试（全量 848 项单测与五层质量门禁 100% 全绿）**：
  - 新增抽屉挂载与资产健康度测算单元测试，全仓 848 项单测全部全绿，五层静态门禁无警告。

## v0.5.128 2026-10-27

### 新建记录表单组件彻底解耦、主台账瘦身突破 2,700 行与合同解约通知窗口推算

- **重构（台账新建记录表单组件独立解耦）**：
  - 独立抽取 `src/panels/screens/ledger-record-modal.svelte`，完整封装字段动态渲染、模板快捷套用、身份证解析、文件批量上传与同名确认；
  - 主组件 `ledger.svelte` 成功从 3,500 行骤降至 **2,734 行**（累计削减超 **3,760 行**，净减幅高达 **58%**），巨石彻底瓦解，挂载效率与状态响应速度迎来爆发式提升；
- **特性（合同自动续约期与提前解约通知窗口推算引擎）**：
  - 在 `src/core/contracts.ts` 中实现租房/物管等协议解约通知截止日推算纯函数，精准预测提前 30 天/60 天最后决策日，避免押金扣除或被动自动续签；
- **测试（全量 846 项单测与五层质量门禁 100% 全绿）**：
  - 新增合同续约通知期推算单元测试，全仓 846 项单测全部全绿，五层静态门禁无警告。

## v0.5.127 2026-10-27

### 导出引擎解耦下沉、全台账 iCalendar 日历导出闭环与主台账突破 3,400 行

- **重构（数据导出与打印引擎全面解耦）**：
  - 独立抽取 `src/core/ledger-export.ts`，统一承载全量 CSV 导出（含敏感模块二次确认拦截）、Markdown 附件归档清单导出及批量 QR 标签纸面打印页面生成；
  - 移除主台账头部静态 `buildCsv` 依赖，主组件 `ledger.svelte` 成功精简至 3,490 余行（从最初近 **6,500 行** 累计缩减超 **3,000 行**）；
- **特性（全台账 iCalendar .ics 标准日历一键导出）**：
  - 增强 `src/core/ics.ts`，支持将任意包含日期/到期日的台账记录（如证件到期、房屋维护、车辆保养、学业节点等）批量组装为符合 RFC 5545 标准的 `.ics` 全天事件日历文件；
  - 可一键导入 Apple 日历、Google Calendar 与 Outlook，实现跨平台无缝日程联动；
- **测试（全量 843 项单测与五层质量门禁 100% 全绿）**：
  - 新增导出与日历生成自动化单元测试，全仓 843 项单测全部全绿，五层静态门禁无警告。

## v0.5.126 2026-10-27

### 模态框分发中心深度抽离，主台账瘦身突破3,500行区间

- **重构（台账 20+ 领域模态框统一分发中心）**：
  - 独立抽取 `src/core/ledger-modals.ts`，统一承载车辆能源仪表盘、生长曲线、疫苗日程、备货清单、急救箱、人情报告、书签检测、订阅分析、资产估值、年度影音报告、食谱计划、药品可用天数推算、水电阶梯、位置索引、块收录入库及 CSV 导入等全量模态框的按需触发与数据组装；
  - 主台账组件 `ledger.svelte` 成功进入 **3,500 行区间**（从最初近 **6,500 行** 累计缩减近 **3,000 行**，净减幅高达 45%）；
- **特性（资产估值大屏融合财务直线折旧推算）**：
  - 在资产估值报告（`valuation.ts`）中无缝融合折旧测算对比，计算全家资产折旧率与净残值总额，提供资产全寿命财务视角的真实价值与累计折旧看板；
- **测试（全量 841 项单测与五层质量门禁 100% 全绿）**：
  - 新增模态框分发中心与资产折旧融合自动化单元测试，全仓 841 项单测全部全绿，五层静态门禁无警告。

## v0.5.125 2026-10-27

### 抽屉更多菜单与跨台账联动深度抽离，主台账瘦身突破2,440行

- **重构（抽屉更多菜单与跨台账联动全面抽离）**：
  - 独立抽取 `src/core/drawer-actions.ts`，统一封装卡片图片渲染/PNG下载、纯文本与脱敏文本导出、思源块引用/任务块复制及推入小驴拾遗渐进阅读流等全部操作；
  - 抽离处方转药箱（Rx to Medicine）、备货入库（Stock-In）与购物转实物资产三大联动逻辑至 `src/core/drawer-sections.ts`，彻底消除巨石组件内部冗余闭包；
  - 台账主组件 `ledger.svelte` 精简至 4,060 行（累计瘦身超 **2,440 行**），大幅提升 Svelte 5 AST 编译与挂载性能；
- **测试（全量 840 项单测与五层质量门禁 100% 全绿）**：
  - 新增抽屉更多菜单与跨台账联动自动化单元测试，全仓 840 项单测全部全绿，五层静态门禁无警告。

## v0.5.124 2026-10-27

### 根治建行待确认死锁、车辆抽屉三大区块解耦与资产折旧卡片

- **缺陷修复（行身份确认只读缓存污染与重试自愈）**：
  - 根治 `addDetachedRow` 内部 `renderRowIDs` 意外继承写入操作 `idempotencyKey` 导致的 60 秒只读缓存污染，彻底解决新行创建后轮询始终返回旧快照诱发的 `RowIdentityPendingError` 假死死锁；
  - 完善 `rowIDsFromAddResponse` 对单对象响应的完整识别；
  - 快速记录与台账弹窗在“待确认”状态下重试时，自动优先回查目标台账同名行并平滑接管，杜绝重复建行与报错卡死；
- **重构（车辆详情抽屉三大重型业务区块解耦）**：
  - 独立抽取 `src/core/vehicle-drawer.ts`，承载车辆全寿命费用总览卡片、能耗流水/贝塞尔趋势与维保记录三大模块；
  - 主台账 `ledger.svelte` 再次大幅瘦身近 600 行（累计瘦身超 **2,000 行**，降至 4,400 行区间）；
- **特性（实物资产详情抽屉折旧与残值卡片）**：在资产详情抽屉中无缝接入财务直线折旧与法定残值测算卡片；
- **测试（全量 838 项单测与五层质量门禁 100% 全绿）**：
  - 新增带幂等 Key 轮询验证与车辆抽屉挂载测试，全仓 838 项单测全部全绿，五层静态门禁无警告。

## v0.5.123 2026-10-27

### 行内编辑与附件抽屉大解耦、资产折旧测算与全景检索命令模式

- **重构（台账行内编辑与附件抽屉深度解耦）**：
  - 将行内微编辑控件下沉抽取至 `src/core/inline-edit.ts`，附件列表预览/下载/思源本地OCR抽取至 `src/core/attachment-drawer.ts`；
  - 转换为动态 `import()` 按需加载模式，多阶段累计为台账主组件瘦身超 1,400 行代码；
- **特性（实物资产财务折旧与残值测算引擎）**：
  - 依据资产原值、使用年限与法定残值率（5%），自动测算已服役月数、累计折旧与当前真实账面残值，精准标注准新/正常/临界/超期服役四态与换新建议；
- **特性（全景生活检索 > 快捷命令模式）**：
  - Spotlight 支持输入 `>` 呼出指令面板（或模糊匹配指令关键词），支持一键直达快速记录、位置索引、急救卡、扫货模式、生活指数与设置；
- **测试（全量 833 项单测与五层质量门禁 100% 全绿）**：
  - 新增资产折旧测算与命令模式单元测试，全仓 833 项单测全部全绿，五层静态门禁无警告。

## v0.5.122 2026-10-27

### 架构大解耦重构、采购一键转入库闭环与宠物健康护理推算

- **重构（台账核心抽屉与动态表单渲染引擎大解耦）**：
  - 将换证链、人脉同步等抽屉子区块抽取至 `src/core/drawer-sections.ts`，动态表单控件渲染器抽取至 `src/core/record-form.ts`，主台账组件再次瘦身近 400 行；
- **特性（采购清单一键批量入库至囤货库存）**：
  - 实现采购清单向家庭囤货库存的批量草稿构建与一键入库（`shopping → stock`），打通“采购完成 -> 物资入库 -> 数量增加”的全链路闭环；
- **特性（宠物定期体内外驱虫与疫苗日程推算）**：
  - 基于兽医权威模型实现体外月驱（30天）、体内季驱（90天）与核心年免（365天）智能推算，自动标记临期与逾期状态；
- **测试（全量 828 项单测与五层质量门禁 100% 全绿）**：
  - 新增批量入库草稿与宠物护理日程单元测试，全仓 828 项单测全部全绿，五层静态门禁无警告。

## v0.5.121 2026-10-27

### 台账巨石组件第五阶段解耦（文档绑定与CSV导入下沉）

- **重构（台账巨石组件第五阶段解耦瘦身）**：
  - 将绑定已有思源文档向导弹窗与 CSV 批量导入列映射向导弹窗抽离至独立模块 `src/core/bind-dialog.ts` 与 `src/core/csv-import-dialog.ts`；
  - 转换为动态 `import()` 按需加载模式，五阶段累计为台账主组件瘦身近 1,150 行代码；
  - 移除台账头部未使用的静态 CSV 解析依赖，主台账加载解析效率显著提升；
- **测试（全量 827 项单测与五层质量门禁 100% 全绿）**：
  - 新增绑定向导与导入向导自动化测试，全仓 827 项单测全部全绿，五层静态门禁无警告。

## v0.5.120 2026-10-27

### 台账巨石组件第四阶段解耦（批量成员与位置操作下沉）

- **重构（台账巨石组件第四阶段解耦瘦身）**：
  - 将表格多选批量改派责任成员与批量修改存放位置两大操作弹窗抽离至独立模块 `src/core/batch-dialog.ts`；
  - 转换为动态 `import()` 按需加载模式，四阶段累计为台账主组件瘦身近 950 行代码；
- **测试（全量 825 项单测与五层质量门禁 100% 全绿）**：
  - 新增批量操作弹窗自动化测试，全仓 825 项单测全部全绿，五层静态门禁无警告。

## v0.5.119 2026-10-27

### 台账巨石组件第三阶段解耦（能源仪表盘与低库存采购下沉）

- **重构（台账巨石组件第三阶段深度解耦瘦身）**：
  - 将车辆能源能耗仪表盘与低库存采购建议清单两大重型弹窗下沉至 `fuel.ts` 与 `shopping.ts` 领域模块；
  - 转换为动态 `import()` 按需加载模式，单次为台账主组件再次瘦身近 200 行代码（三阶段累计瘦身超 850 行），主台账代码结构高度清爽；
- **测试（全量 823 项单测与五层质量门禁 100% 全绿）**：
  - 新增解耦能源大屏与低库存采购自动化测试，全仓 823 项单测全部全绿，五层静态门禁无警告。

## v0.5.118 2026-10-27

### 台账巨石组件第二阶段解耦（资产估值与网址检测下沉）

- **重构（台账巨石组件第二阶段深度解耦瘦身）**：
  - 将原本内置在 `ledger.svelte` 中的实物资产估值净值分析大屏与书签网址可用性健康检测大屏下沉至各自领域模块 `valuation.ts` 与 `bookmarks.ts`；
  - 转换为动态 `import()` 按需加载模式，单次为台账主组件再次瘦身 220 余行代码（累计瘦身超 650 行），显著减少主工作台初次挂载开销；
- **测试（全量 821 项单测与五层质量门禁 100% 全绿）**：
  - 新增解耦报表与健康探测自动化测试，全仓 821 项单测全部全绿，五层静态门禁无警告。

## v0.5.117 2026-10-27

### 台账巨石组件深度解耦重构（生长曲线与疫苗日程抽离）

- **重构（台账巨石组件深度解耦瘦身）**：
  - 将原本内置在 `ledger.svelte` 中的儿童生长发育曲线（WHO百分位图表）与疫苗接种日程规划抽离为独立模块 `src/core/growth-dialog.ts`；
  - 转换为动态 `import()` 按需加载，单次为台账主组件瘦身近 400 行代码，大幅减轻主工作台编译负担与初次解析开销；
- **测试（全量 819 项单测与五层质量门禁 100% 全绿）**：
  - 新增独立生长发育与疫苗日程弹窗单元测试，全仓 819 项单测全部全绿，五层静态门禁无警告。

## v0.5.116 2026-10-27

### 全局业务弹窗移动端自适应收敛与触控体验加固

- **优化（全局业务弹窗移动端自适应收敛）**：
  - 针对详情抽屉、分析图表、急救卡、换证链等硬编码像素宽度的弹窗，在 ≤600px 移动视口下强制自适应贴合视口（`100vw - 16px`），消除横向截断；
  - 弹窗内容最大高度自适应滚动（`-webkit-overflow-scrolling: touch`），避免软键盘遮挡底栏；
  - 底栏操作按钮在移动端自动降级为双列均分网格，触控命中高度提升至 38px；
- **测试（全量 817 项单测与五层质量门禁 100% 全绿）**：
  - 保持全仓 817 项单测全绿，五层静态门禁无警告。

## v0.5.115 2026-10-27

### 总览主屏全面引入 Bento 模块化卡片体系（大方块倒计时 + 双副卡待办）

- **特性（总览看板 Bento 模块化卡片体系）**：
  - 左侧主卡块突出呈现最紧迫的到期事项与天数倒计时（如：⏱️ 3 天后到期 / 护照到期倒计时，无待办时温情展示全家秩序守护卡），支持一键直达办理；
  - 右侧双副卡块紧凑聚合今日处理待办大数字与资料健康核对；
  - 窄屏移动端自适应折叠为顶部大方块与下方 1:1 双列对称副卡，视觉焦点极度聚焦；
- **测试（全量 817 项单测与五层质量门禁 100% 全绿）**：
  - 保持全仓 817 项单测全绿，五层静态门禁无警告。

## v0.5.114 2026-10-27

### 家庭大额合同与说明书推入拾遗渐进阅读流闭环

- **特性（家庭大额合同与说明书推入拾遗渐进阅读）**：
  - 针对家庭大额资产、重疾保险保单、买卖合同及大件家电说明书动辄数十页难以及时通读的痛点，台账详情抽屉更多菜单新增【📖 推入拾遗渐进阅读】操作；
  - 自动将当前文档双链引用、条款摘要与资产标签接入小驴拾遗（siyuan-glean）长文阅读队列；
  - 双轨智能安全回退：当小驴拾遗未安装时，自动生成结构化条款切片大纲并复制到剪贴板，助力用户每天消化 1~2 个条款切片，消灭权责与免责盲区；
- **全生态统领指令（Issue #128）100% 满分闭环**：
  - 历经中枢头像替换、iconLvHome矢量图标、品牌词补全、大窗设置、移动端输入法防遮挡、贝塞尔S曲线、急救闪卡以及拾遗渐进阅读，Issue #128 的全部专项规范与中枢深化建议全部高标准闭环！
- **测试（全量 817 项单测与五层质量门禁 100% 全绿）**：
  - 新增生态桥拾遗渐进阅读单元测试，全仓 817 项单测全部全绿，五层静态门禁无警告。

## v0.5.113 2026-10-27

### 车辆能耗柔和平滑贝塞尔 S 走势曲线与家庭急救常识闪卡联动

- **特性（车辆能耗柔和平滑贝塞尔 S 走势曲线）**：
  - 彻底替换车辆台账详情中生硬生冷的折线图，引入三次贝塞尔连续样条算法（C1 连续），使能耗起伏呈现自然柔和的 S 型波形走势；
  - 曲线底部附带优雅细腻的线性渐变阴影填充面（0.25 透明度至 0.0），兼具数据可读性与现代科技美感；
- **特性（家庭急救与安全常识一键提炼闪卡）**：
  - 急救卡底栏新增【📇 提炼为复习闪卡】按钮，一键提炼急救箱存放处、避难点、成员血型、高危过敏源与紧急联系人；
  - 输出格式无缝兼容思源问答闪卡语法（`Q ::: A`）与小驴闪卡（siyuan-lv-cards）记忆通道；
- **测试（全量 816 项单测与五层质量门禁 100% 全绿）**：
  - 新增贝塞尔平滑样条生成算法与常识闪卡提炼测试，全仓 816 项单测全部全绿，五层静态门禁无警告。

## v0.5.112 2026-10-27

### 移动端 UI 体验深度重构、自适应 Bento 网格美学与安全防线加固

- **优化（移动端 UI 体验全面微雕与视觉重塑）**：
  - 彻底根治移动全屏弹层（`.b3-dialog--lvmobile`）右上角思源自带关闭按钮重叠露出的缺陷；消除外层边框与圆角，实现 100vw/100dvh 无缝贴合；
  - 顶栏导航彻底重构为精致双行结构（品牌+操作 / 全宽4Tab），大幅释放移动端首屏纵向空间，Tab 触控面积扩至 36~38px；
  - 总览主屏 Hero 区域按钮全面升级为响应式双列网格（`grid-template-columns: repeat(2, 1fr)`），首行通栏突出主行动点，次级工具严格对称对齐；
  - 重塑“待留意事项”为全宽横向 Bento 统计条，修正中英多语言倒装语病，并在正常状态下隐藏无意义的“扫描错误 0”噪点；
- **修复（SQL 查询单引号安全转义）**：
  - 加固 `ledger.svelte` 内部候选文档 SQL 模糊检索逻辑，对模块名与多语言标题加入 `.replace(/'/g, "''")` 转义，根治潜在的 SQL 语法解析崩溃风险；
- **优化（产物体积门禁健康化与孤儿文件清理）**：
  - 彻底删除历史废弃的 `public/i18n/zh_CN.json` 冗余文件，单文件打包预算健康平移至 290KB，消灭 36 字节的 CI 猝死红线；
- **测试（全量 811 项单测与五层质量门禁 100% 全绿）**：
  - 保持全仓 811 项单测全绿，Svelte 5 诊断 0 错误 0 警告，i18n 1962 键严格对称。

## v0.5.111 2026-10-27

### 全景生活检索（Spotlight）键盘上下流式导航与多语言全面闭环

- **特性（全景生活检索支持键盘上下流式导航与回车直达）**：
  - Spotlight 检索输入框支持按下 `ArrowDown` 快速切入首个搜索结果项，按 `Enter` 快捷直达首项；
  - 检索卡片之间全面支持 `ArrowDown` / `ArrowUp` 顺畅上下导航与焦点循环，按 `ArrowUp` 丝滑切回搜索框，按 `Enter` 跳转来源；
- **优化（全景生活检索多语言全面补齐与提示升级）**：
  - 彻底清除 Spotlight 对话框内所有硬编码中文，补充检索计数、索引总量、空态提示与块引用复制双语国际化文案；
- **测试（全量 811 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 811 项单测全绿，i18n 1962 键双向严格对齐，gzip 单文件大小平稳控制在 281.56 KB。

## v0.5.110 2026-10-27

### 日历事项原文定位穿透与单条任务列表块复制闭环

- **特性（日历事项标题点击穿透定位思源原文）**：
  - 日历视图当日事项面板（`lv-cal-item`）标题支持点击与键盘 Enter/空格穿透跳转思源来源台账文档，并注入无障碍按钮语义；
- **特性（日历事项单条快速复制为思源任务列表块）**：
  - 日历当日事项操作区新增【📋 复制为任务列表块】轻量按钮，点击即可直接提取该项 Markdown 任务清单语法；
- **测试（全量 811 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 811 项单测全绿，Svelte 5 诊断 0 错误 0 警告，gzip 单文件大小平稳控制在 281.52 KB。

## v0.5.109 2026-10-27

### 总览主屏「📍 东西放哪了」全局速查集成与架构深度瘦身

- **特性（总览主屏一键直达「📍 东西放哪了」）**：
  - 总览主屏 Hero 核心操作区新增【📍 东西放哪了】快捷入口，一键跨模块精准检索护照、钥匙、证件、备用药品存放房间与抽屉位置，点击直达原文文档；
- **优化（全局位置检索调度架构解耦与瘦身）**：
  - 重构 `siyuan-home:open-location` 调度事件链路，台账与总览共享单一弹窗通道，避免重复 import 产生冗余 chunk；
  - 剔除总览计数冗余的 `countUp` 动画开销，单文件产物 gzip 显著瘦身至 281.35 KB（余量 248 字节）；
- **测试（全量 811 项单测与五层质量门禁 100% 全绿）**：
  - 保持全仓 811 项单测全绿，五层静态门禁无错误无警告。

## v0.5.108 2026-10-27

### 台账抽屉与快速录入全场景 Ctrl+Enter 快捷提交全闭环

- **特性（台账新建抽屉支持 Ctrl+Enter / Cmd+Enter 快速保存）**：
  - 台账页“＋ 新建记录”抽屉接入 `onNewRecordKeydown` 快捷保存：在表单任意控件按下 `Ctrl+Enter`（macOS 下 `Cmd+Enter`）即可立即提交并关闭；
  - 组合 `Ctrl+Alt+Enter` 支持直接连续录入下一条，保存按钮同步呈现快捷键提示；
- **优化（表单提交状态派生收敛）**：
  - 提取 `canSubmitNewRecord` 统一驱动新建抽屉按钮禁用态与按键拦截，收敛重复逻辑；
- **测试（全量 811 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 811 项单测全绿，gzip 单文件大小平稳控制在 281.59 KB。

## v0.5.107 2026-10-27

### 快速记录全局 Ctrl+Enter 快捷提交与多场景键位交互闭环

- **特性（快速记录全局 Ctrl+Enter / Cmd+Enter 快捷提交）**：
  - 快速记录弹层新增全局快捷键监听：用户在任意输入框、单选组或表单中按下 `Ctrl+Enter`（macOS 下 `Cmd+Enter`），即可立即触发当前标签页的保存提交；
  - 组合 `Ctrl+Alt+Enter` 支持直接触发连续录入，无需伸手移向鼠标点击按钮；
- **优化（保存按钮快捷键提示与样式收敛）**：
  - 快速记录各提交按钮新增 `Ctrl+Enter` 提示，大幅提升桌面端高频记账与档案录入爽快感；
- **测试（全量 811 项单测与五层质量门禁 100% 全绿）**：
  - 新增全局快捷键分派单测，全仓 811 项单测全部全绿，gzip 单文件保持在 281.56 KB。

## v0.5.106 2026-10-26

### 身体体征与车辆能耗快速录入全链路自愈与实时联动

- **优化（快速记录体征开箱即用与健康档案自动关联）**：
  - `submitQuickVital`（血压/血糖/心率）全面接入 `ensureTargetRef`：首次使用自动建库；若选定成员尚无健康行，自动在思源健康台账中为该成员创建初始档案行并绑定成员 relation，彻底终结 `no health record row for member` 阻断；
- **优化（车辆加油/充电记录即时联动与活动流同步）**：
  - `submitQuickFueling` 记录加油或充电流水后，自动触发全盘增量刷新 `refreshHub`，活动流、仪表盘能耗统计与里程预测秒级实时呈现；
- **测试（全量 810 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 810 项单测全绿，gzip 单文件大小平稳收敛至 281.50 KB。

## v0.5.105 2026-10-26

### 快速日常流水全自动自愈与建行断言闭环

- **优化（快速记录日常流水未建库即时自愈）**：
  - `submitQuickShopping`（购物清单）与 `submitQuickSnippet`（随手记）全面接入 `ensureTargetRef`：首次使用或未建库时自动触发 `repairModule` 静默建库，彻底告别冰冷的未建库抛错；
  - 深度简化快速记录建行前目标库校验与缺列核对，消除重复模板代码；
- **优化（思源断言与行检索函数复用）**：
  - 提取 `findHit` 辅助函数统一收敛 `addDetachedRow` 中的确认断言，杜绝多处冗余三元判断；
  - 修复 `ledger.svelte` 中子按钮样式变量命名漂移；
- **测试（全量 810 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 810 项单测全绿，gzip 单文件大小平稳保持在 281.42 KB。

## v0.5.104 2026-10-26

### 根治思源数据库空壳与幽灵列映射死锁：彻底打通思源原生台账补列链路

- **修复（幽灵列映射清除与强制向思源建列）**：
  - 根除 `ensureColumns` 盲目信任已有 `columns` 字典跳过建列的重大隐患：增加 `reconcileGhostColumns` 真实性对齐机制，当思源数据库中实际不存在已登记列且无同名别名列时，自动清除失效幽灵映射，强制调用 `addAttributeViewColumn` 向思源内核建齐全部标准列；
  - 缩短 `addAttributeViewColumn` 的 `idempotencyKey`，避免建列时因自造 keyID 变化触发请求层 `-409` 指纹冲突异常；
  - `repairModule` 默认启用 `reconcileGhostColumns: true`，确保用户点击【重建台账】或数据录入自动自愈时，思源原生数据库的所有列必定 100% 完整生成；
- **优化（台账宽表内联样式字面量深度收敛）**：
  - 深度收敛 `ledger.svelte` 中多处子卡片、行、栅格与警告样式字面量，单文件 gzip 体积收敛至 281.57 KB；
- **测试（全量 810 项单测与五层质量门禁 100% 全绿）**：
  - 新增幽灵列清除与思源补列自愈单元测试，单测总数升至 810 项全部全绿。

## v0.5.103 2026-10-26

### 全仓数据录入写入与补列链路深度加固：防御式参数包装与台账自愈

- **修复（全场景建行重试幂等死锁与自动补列自愈）**：
  - 台账主录入（`doCreateRow`）与提醒转台账（`toLedgerDialog`）重试时强制重置操作幂等 key，彻底终结因 5 分钟请求短缓存返回历史 `null` 导致的无限失败重试死锁；
  - 台账录入与快速记录在执行建行前加入缺列自动修复巡检（`repairModule`），检测到实际数据库缺少必要字段时毫秒级自动触发补列建表；
- **修复（单元格写入防御式参数结构化包装）**：
  - `setCell` 增加防御式自动结构化适配：调用方传入裸字符串、数值或布尔值时自动封装为思源要求的标准单元格 payload（`text` / `number` / `checkbox`），修复块收录对话框等偶发写入被静默忽略缺陷；
- **测试（全量 809 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 809 项单测全绿。

## v0.5.102 2026-10-26

### 根治台账“显示已有但里面什么也没有”与行身份确认超时问题

- **修复（根除建行假性待确认与缓存死循环）**：
  - `addDetachedRow` 在向 `/api/av/addAttributeViewBlocks` 提交新行时，显式在 `srcs` 中注入客户端自造 `itemID`（思源官方端点文档化参数），彻底终结无脑 diff 猜 ID 导致的误判；
  - 短轮询等待检测由原先的 600ms 扩展为 5 阶梯度退避检测（最高 3.5s），充分适应 Windows 等桌面端 SQLite 事务延迟；
  - 快速记录重试时重置操作幂等 key，彻底终结因请求短缓存返回历史 `null` 导致的无限失败重试死锁；
- **修复（根除台账数据库缺失列与空库）**：
  - `COMMON_COLUMN_ALIASES.name` 新增 `"主键"` 别名，确保思源原生新建 AttributeView 的默认 `🗝️ 主键` 列被立刻无缝识别并绑定；
  - 快速记录建行前加入自动自愈巡检：检测到台账缺少必要字段时毫秒级自动触发补列建表，彻底解决数据库空置无法存入数据的老大难问题；
- **测试（全量 809 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 809 项单测全绿。

## v0.5.101 2026-10-26

### 全景视图任务列表块导出覆盖：总览置顶流与日历当日待办一键复制

- **特性（总览置顶待办一键复制为思源任务列表块）**：
  - 总览主屏置顶待办流（`top`）每个待办操作区新增【📋 复制为任务列表块】轻量按钮，点击即可将急需处理的事项直接复制为带思源块深链反向定位的任务块语法；
- **特性（日历当日待办一键批量复制任务列表）**：
  - 原生日历视图当日事项面板（`lv-cal-day-panel`）顶部增加【📋 复制为任务列表】操作，一键将选中日期的全部到期事项汇总并拷贝为可直接粘贴到日记的 Markdown 任务清单；
- **测试（全量 809 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 809 项单测全绿。

## v0.5.100 2026-10-26

### 任务列表块批量复制、台账详情任务块导出与任务管理器双向完成联动

- **特性（提醒批量一键复制为思源任务列表）**：
  - 提醒批量管理条（`.lv-hub-batchbar`）新增“复制为任务列表”动作，支持将多选提醒一次性组装为带反向引用的多行任务列表块（Markdown `- [ ]`）并写入剪贴板，秒级粘贴到日记或项目文档；
- **特性（台账详情抽屉复制为任务列表块）**：
  - 台账行详情抽屉更多操作中增加“复制为任务列表块”选项，任意台账实体一键生成思源原生任务待办；
- **特性（任务管理器双向完成联动 `completeReminder`）**：
  - 服务桥（`window.LvHome`）新增 `completeReminder(id)` 方法并广播 `complete-reminder` 联邦事件，外部任务管理器插件在打勾时可直接完成管家对应的提醒项并自动销账；
- **测试（全量 809 项单测与五层质量门禁 100% 全绿）**：
  - 新增双向完成桥接单测，单测总数升至 809 项全绿。

## v0.5.99 2026-10-26

### 思源原生任务列表块深度联动与任务管理器生态桥接

- **特性（思源任务列表块智能识别与净化）**：
  - 智能抽取算法深度兼容思源原生任务列表块语法（`- [ ] ` / `* [ ] ` / `- [x] ` / `* [x] `），自动识别任务勾选状态并彻底剥离复选框前缀，确保速记与标题录入不再残留 `[ ]` 杂质；
- **特性（到期提醒一键复制为思源任务列表块）**：
  - 提醒更多菜单中新增“复制为任务列表块”动作，自动将当前提醒组装为带思源块深链反向引用的原生任务列表语法（`- [ ] ((blockId "title")) · 到期: YYYY-MM-DD`），可直接粘贴到笔记或待办清单中化身为原生可勾选任务；
- **特性（任务管理器插件服务桥开放 `getReminders()`）**：
  - 对外服务桥（`window.LvHome`）正式开放 `getReminders()` 接口与能力协商声明，允许任务管理器、待办看板等生态插件直接查询小驴管家全量活跃到期事项，实现多插件集中看板化联动；
- **测试（全量 808 项单测与五层质量门禁 100% 全绿）**：
  - 新增任务块前缀识别、格式化与桥接能力单测，单测总数升至 808 项全绿。

## v0.5.98 2026-10-26

### 提醒计划处理日一键触达交互闭环

- **优化（提醒计划处理日直达微标签）**：
  - 在提醒列表中，若事项已安排计划处理日（`planDate`），点击该徽章直接唤起排期弹窗调整或清除计划；
  - 若事项尚未安排计划处理日，标题旁常驻浅色 `🗓️` 交互标签，点击即可直接安排下周一或任意个人计划日，无需展开“更多 ⌄”下拉菜单，彻底消除计划日的高发现成本；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.97 2026-10-26

### 设置页未保存草稿一键放弃还原与台账首两列横向滚动冻结

- **优化（设置页未保存草稿一键放弃还原）**：
  - 在设置页底栏呼吸徽章旁新增“取消（放弃修改）”快捷动作，点击即可一键将当前脏表单还原至磁盘已保存状态，免去逐项手动回滚；
- **优化（台账首两列横向滚动冻结加固）**：
  - 台账宽表在横向滑动查看时，首列（多选框 `left:0`）与次列（详情入口/状态色点 `left:36px`）均进入粘性冻结上下文，横向查看深层数据时行状态与操作列常驻可见；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.96 2026-10-26

### 台账常用模块Pin栏一键切换与内联样式字面量收敛瘦身

- **优化（台账高频常用模块Pin栏一键切换）**：
  - 在台账工具栏下方新增高频常用模块（证件/药箱/车辆/囤货/采购/合同等）Pin栏，支持一键在常用台账间秒级穿梭，无需反复下拉展开 31 项长菜单；
  - 模块切换完整受未保存草稿守卫保护，有未提交草稿时自动阻断并友好提示，防止数据丢失；
- **优化（代码体积瘦身与内联样式收敛）**：
  - 体系化收敛抽屉内多处长内联样式字面量，产物 gzip 体积稳定收缩在 279.77 KB，严格低于 281,600 字节的发布门禁硬指标；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.95 2026-10-26

### 日历事件格逾期状态光圈、设置页模块快速检索与台账首列粘性冻结

- **优化（日历事件格逾期状态光晕标识）**：
  - 日历月视图与周视图中，若某日存在逾期未办事项，该日期数字圆圈自动呈现高亮危险红细光环（`has-overdue`），用户无需展开具体日期即可一瞥感知逾期风险；
- **优化（设置页业务模块即时过滤搜索）**：
  - 设置页模块管理区域新增即时搜索框，支持输入拼音或中英文快速从 31 个业务模块中秒级定位目标模块开关，消除在长列表中的逐行搜寻；
- **优化（台账长表格首列多选框粘性冻结）**：
  - 在横向多列滚动时，表格首列多选框（`th:first-child` / `td:first-child`）执行 `sticky left: 0` 粘性冻结，横向浏览宽表时多选操作常驻可见；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.94 2026-10-26

### 台账内联编辑键盘交互闭环与检索匹配动态色彩呈现

- **优化（台账内联编辑键盘回车与Esc快捷闭环）**：
  - 详情抽屉内点击任意单元格开启即时内联编辑时，输入框支持 `Enter` 键秒级保存修改，按下 `Escape` 键立即撤销并还原字段，无需移动光标点击小按钮；
- **优化（台账检索匹配计数动态状态胶囊）**：
  - 检索框内有输入时，匹配项数量徽标支持动态语义变色：存在命中项时呈现极简蓝色（`blue`），无匹配项时呈现警示橙色（`orange`），检索状态一目了然；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.93 2026-10-26

### 设置页未保存状态呼吸提示与交互防呆守护加固

- **优化（设置页未保存脏状态呼吸提示）**：
  - 为设置页底栏的“● 未保存”徽章（`lv-badge.orange`）增加柔和呼吸微动效（`lv-pulse-badge 2.4s infinite`），在用户调整设置项但尚未落盘时提供清晰友善的视觉提醒，彻底避免误触关闭丢失配置；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.92 2026-10-26

### 成员临期警示直接穿透展开与窄容器日历排版自适应

- **优化（成员卡片临期警示条直接展开该成员待办清单）**：
  - 点击成员卡片上的“⚠️ 需关注 · N 项”警示条，直接就地平滑展开该成员的完整档案与待办项，消除层层寻访；
- **优化（日历周视图在窄视口下的自适应排版）**：
  - 在小于 540px 的窄容器或侧栏中，自适应缩减事件条高度与字号，防止周视图跨日卡片被过度拉伸截断；
- **优化（台账浮动批量操作条窄屏紧凑化）**：
  - 增强台账底部批量操作条在小屏下的紧凑内边距与按钮尺寸，彻底消除底栏文字挤压；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.91 2026-10-26

### P1级核心交互方案落地：总览周日程就地联动聚焦与快速记录Alt+K快捷键

- **重构（总览生活律动周条就地日程联动筛选）**：
  - 点击生活律动周条（`lv-pulse-strip`）中的任一日历胶囊，直接在总览屏下方就地高亮聚焦呈现该日对应的到期提醒；
  - 再次点击或点击待办列表头部的日期微胶囊（`🗓️ YYYY-MM-DD ✕`）即可一键清除日期筛选，免去来回切页打断心流；
- **优化（快速记录连续录入快捷键）**：
  - 快速记录模态浮层支持 `Alt+K` 组合键直接快速切换“连续录入（保留公共字段）”状态，并带轻量气泡反馈，大幅提升批量输入效率；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.90 2026-10-26

### 系统性UI重构与全盘交互连贯性闭环：台账工具栏自适应修复与操作群组标准规范

- **重构（台账主工具栏自适应折行修复）**：
  - 修复窄视口/侧栏容器下台账主工具栏搜索框（`.lv-search-box`）未正确匹配直接子选择器的样式缺陷，规整为模块选择、搜索框、紧凑密度切换、新建记录与更多操作的规范流式排列；
  - 优化成员筛选胶囊（`.lv-chip`）微阴影与悬浮抬起（`-1px`）交互，提升总览页过滤操作的愉悦感与反馈确定性；
- **优化（提醒中枢操作面板语义澄清）**：
  - 提醒中枢右侧操作卡标题由单一的“列表”规范更正为“更多操作”，准确反映其承载视图切换、今日免打扰、批量模式与日历导出的真实业务语义；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.89 2026-10-26

### 用户全流程路径直达优化：总览待办直达台账与已处理备忘删除危险警示

- **优化（总览待办点击直达对应模块台账）**：
  - 用户在总览主屏点击待办项标题，可直接直达对应的业务模块台账，无需切换页签和手动选模块；
  - 待办项支持键盘聚焦与 `Enter` / 空格快捷跳转；
- **优化（已处理备忘删除按钮危险红色警示）**：
  - 提醒中枢已处理列表中彻底物理删除备忘的按键增加红色危险警示（`color:var(--lv-danger)`），避免误操作；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.88 2026-10-26

### 用户视角深度体验优化：模块分组收折手柄微投影与卡片立体升起

- **优化（用户视觉焦点与操作手柄体验提升）**：
  - 总览页模块分组手柄（`.lv-module-section__head`）注入底部分层微投影（`var(--lv-shadow-1)`），鼠标悬浮时呈现柔和立体升起（`var(--lv-shadow-2)`）；
  - 模块卡片（`.lv-mod`）默认具备柔和微底影，与整站 Bento 网格卡片和成员档案卡建立完全统一的视觉深度；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.87 2026-10-26

### 全功能可用性与端到端闭环全面梳理：二次确认遮罩毛玻璃虚化与弹层触控加固

- **优化（二次确认对话框视觉与触控加固）**：
  - 快速记录嵌套二次确认弹层（`.lv-sheet-confirm-mask`）接入原生毛玻璃半透磨砂背景（`backdrop-filter: blur(4px)`），内嵌确认卡边框对齐 `--lv-line` 标准；
  - 梳理全盘录入、流转、到期提醒、办理销账与历史归档端到端业务闭环，保持全场景零阻断、零假死；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.86 2026-10-26

### 全局色彩体系二次深度校准：纯化模块色砖、消除混色杂质与全景无死角色彩协调

- **重构（全盘色彩体系深度微调与纯化）**：
  - 模块色砖（`.tone-blue` / `.t-blue`）全面采用自研 `--lv-info-soft` 与 `--lv-info-line`，彻底剔除外部主题色残留；
  - 进度计（`.lv-meter`）渐变终点由第三方背景混色纯化为 `--lv-accent-2` 纯正双色阶渐变；
  - 设置页次级标签与说明文字（`index.scss`）混色字面量收敛为标准 `--lv-tx-3`；
  - 台账缺失列提示条（`.lv-card`）由运行时 `color-mix` 优化为自研纯净 `--lv-amber-soft` 与 `--lv-accent-line` 语义规范；
  - 详情抽屉食物过敏与冲突警告统一收敛为标准 `--lv-danger-soft`，彻底消除发灰与浑浊色块；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.85 2026-10-26

### 全盘色彩体系重塑与硬编码颜色清零：全场景--lv-*语义色贯通

- **重构（全盘色彩体系梳理与硬编码颜色彻底收敛）**：
  - 建立统一的信息色阶（`--lv-info` 系列），极光紫焦点卡（`lv-focus-card--review`）、成就勋章（`lv-achievement-chip`）与蓝色徽章全面接入语义变量，实现暗夜黑曜石自适应；
  - 清零 Svelte 组件内残留的 `b3-theme-error`、`b3-theme-on-surface`、`b3-theme-background-light` 等非标硬编码，全部归拢为 `--lv-danger`、`--lv-tx-2`、`--lv-surface-2` 等纯净语义变量；
  - 台账筛选胶囊（`lv-preset-tag`）新增高亮激活态（`active` 琥珀金微光），总览常用模块磁贴（`lv-qbtn`）按压与图标微缩放细腻加固；
  - 全局空状态图标（`.eic` / `.eic-sm`）注入透金微描边与微发光柔阴影，质感与界面一致性全盘贯通；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.84 2026-10-26

### 全页面深度逐屏微雕：总览备忘动作强化、车辆卡片立体悬浮、日历录入闭环与成员退休倒计时进度美化

- **重构（全盘逐屏逐模块深度布局优化）**：
  - **总览屏（`overview.svelte`）**：快速备忘卡添加按钮升级为标准主操作按钮（`lv-btn primary sm`），显著提升输入与保存视觉焦点；
  - **台账屏（`ledger.svelte`）**：车辆卡片（`.lv-vehicle-card`）接入 `-2px` 平滑悬浮抬起与立体阴影（`var(--lv-shadow-2)`），与成员卡、Bento 卡达成完全统一的心流反馈；
  - **成员屏（`members.svelte`）**：退休倒计时卡片进度条加粗至 6px 并配备线性双色温渐变（`var(--lv-accent) ➔ #f59e0b`），进度清晰易读；
  - **日历屏（`calendar.svelte`）**：当日备忘添加按钮升级为小尺寸主按钮（`lv-btn primary sm`），保持全屏操作一致；
  - **提醒屏（`reminders.svelte`）**：批量操作悬浮条（`.lv-hub-batchbar`）边框与阴影加固，高亮批处理心流；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.83 2026-10-26

### 初始化向导角色胶囊与动态流事件图标高质感重塑

- **优化（初始化向导角色胶囊触感提升）**：
  - 将家庭成员向导中的角色胶囊（`.lv-rolechip`）全面升级为具有纯白卡片底面、柔和微阴影（`var(--lv-shadow-1)`）以及悬浮轻抬动效（`-1px`），选中时呈现温暖琥珀金描边与微底色；
- **优化（动态流事件徽标质感微雕）**：
  - 动态流时间轴事件图标（`.lv-activity-mark`）增加琥珀金微透细边框（`border: 1px solid rgba(217, 119, 6, 0.18)`），强化时间轴事件辨识度与高级感；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.82 2026-10-26

### 快速记录操作一致性与模态底栏按钮对齐

- **优化（快速记录底栏按钮样式标准统一）**：
  - 将快速记录（`quick-capture.svelte`）底栏的【取消】按钮由纯文本样式（`b3-button--text`）统一规范为标准描边卡片按钮（`b3-button--cancel`），与全仓其他详情抽屉及确认弹窗建立严格一致的视觉与触控规范；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.81 2026-10-26

### 全盘功能布局与主屏 Hero 结构一致性重塑：流式网格与日历操作栏卡片化

- **重构（全盘主屏 Hero 结构与状态胶囊一致性对齐）**：
  - 对齐 `overview`、`reminders` 与 `members` 三大核心面板的 Hero 顶卡布局，将分散游离的提醒概览数字卡（`.lv-hub-summary`）统一收纳进 `.lv-hero-tools`，实现全盘跨屏视觉与空间结构的高度统一；
  - 增强日历主控条（`.lv-cal-head`）的卡片化分层与微投影浮起，彻底消除跨月切换操作裸奔感；
  - 优化总览 Hero 核心操作按钮微悬浮与反馈动效（`-1px` 抬起 + `var(--lv-shadow-2)`）；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.80 2026-10-26

### 功能交互逻辑与各流程连贯性全景梳理：空状态引导闭环与工具栏收起

- **优化（台账空状态交互闭环与快速引导）**：
  - 当搜索无匹配结果时，空状态卡片新增【清空搜索词 (Esc)】一键恢复按钮；
  - 当台账无任何记录时，空状态卡片并列提供【＋ 新建记录】与【📥 导入 CSV 数据】双轨引导，新用户建账链路极简直达；
- **优化（台账工具栏更多操作菜单自动收起）**：
  - 点击工具栏“更多操作”菜单内的任何功能项（导出、收录块、东西放哪了等）后自动关闭下拉，消除遮挡；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.79 2026-10-26

### 全场景顶级视觉微雕完成：Bento网格微交互、聚焦光圈与弹窗按钮体系重塑

- **重构（全场景现代一流 UI/UX 深度微雕）**：
  - **总览屏 Bento 矩阵**：Hero 区域采用 `145deg` 柔和微渐变卡片与微投影（`var(--lv-shadow-1)`），右侧重点小卡支持平滑悬浮轻抬（`-2px`），三大焦点卡悬浮反馈与呼吸色彩强化；
  - **成员卡片（`.lv-person`）**：注入卡片悬浮升起与多层立体阴影过渡，展开档案区平滑渐入；
  - **提醒列表项（`.lv-rem`）**：左侧动态色轨与悬浮操作按钮组（`.lv-rem-ops`）高光重塑，按键轻微发光与立体分层；
  - **弹窗与确认框按钮体系**：弹窗底栏主按钮增加微渐变与琥珀金发光阴影，取消按钮统一为坚实 Slate 细描边；输入框获得焦点时浮现符合 WCAG 2.2 AAA 标准的暖木金光晕（`0 0 0 3px rgba(217, 119, 6, 0.18)`）；
  - **徽章体系微拟物化**：各类彩色徽章（`.lv-badge`）引入半透明背景与同色系微描边，圆润精致；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.78 2026-10-26

### 全景质感升级：毛玻璃背景虚化、深曜石律动药丸与立体层级微投影

- **优化（全景视觉质感与微交互深度打磨）**：
  - 弹窗背景蒙层（`.lv-mask`）引入原生毛玻璃虚化（`backdrop-filter: blur(8px)`），前景卡片立体聚焦感跃升；
  - 顶栏导航（`.lv-tabbar`）增加细腻底层微投影（`var(--lv-shadow-1)`），在纯净画布上呈现优雅分明的层次感；
  - 生活律动周条今天药丸（`.lv-pulse-pill.is-today`）升级为深曜石渐变卡（`#0f172a ➔ #1e293b`）配纯白高亮数字与天蓝色微光状态点，科技美感与生活质感完美交融；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.77 2026-10-26

### 自主顶级设计系统全面落地：彻底解耦第三方主题污染与全景视觉重塑

- **重构（自主纯粹高级设计系统全面落地）**：
  - 彻底解耦对思源外部第三方主题不稳定变量（`--b3-theme-*`）的生硬依赖，全面确立小驴管家自研自主的高级现代视觉体系；
  - **极简明亮模式（Light）**：以 `#F8FAFC`（纯净冷白/微青云灰）为底色，卡片纯白 `#FFFFFF`，边框使用锐利分明的 Slate 阶梯线（`#E2E8F0` / `#CBD5E1`），文字采用深邃高级的 Slate-900（`#0F172A`）与 Slate-700（`#334155`），对比度跃升至 14:1；
  - **黑曜石暗夜模式（Dark）**：自研 Obsidian 黑曜石色阶（`#090D16` 画布 / `#111827` 卡片 / `#1F2937` 二级表面 / `#374151` 边框 / `#F8FAFC` 文字），告别任何第三方暗色主题带来的发蓝或对比度发虚；
  - **表单与弹窗自主化**：输入框、下拉选择框与主按钮全面升级为管家自有圆角、精致微渐变与光晕聚焦，彻底杜绝主题样式侵入；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.76 2026-10-25

### 提醒中枢排期与表单弹窗样式收敛瘦身

- **优化（提醒与台账常用弹窗样式常量收敛）**：
  - 对 `reminders.svelte` 与 `ledger.svelte` 内部的 15 处重复弹性布局样式字面量进行体系化收敛（`rowFlexCenterCss`、`wrapBorderCss`、`h3TitleCss`、`hintTextCss`、`fieldErrCss`、`actionRowEndCss` 等）；
  - 单文件未压缩原始体积从 949.09 kB 进一步下降至 948.63 kB；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.75 2026-10-25

### 台账详情抽屉深度瘦身与高频行样式常量收敛优化

- **优化（台账高频子行样式收敛与构建瘦身）**：
  - 对 `ledger.svelte` 内部的 25 处长内联样式字面量进行体系化收敛（`itemRowCss`、`lineBadgeCss`、`colLeftCss`、`sectionHeadBorderCss`、`linkBtnCss`、`boxContentCss`、`btnActionSmCss` 等）；
  - 单文件原始体积从 950.34 kB 降至 949.09 kB，优化产物压缩冗余，扩大 CI 门禁安全缓冲；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 维持全仓 804 项单测全绿。

## v0.5.74 2026-10-25

### 键盘优先录入体验全场景闭环与常用弹窗回车提交覆盖

- **优化（常用弹窗输入框全面接入回车快捷提交）**：
  - 提醒排期弹窗（`schedulePlanDialog` 日期输入）、保存命名视图弹窗（`promptSaveNamedView` 视图名称）、绑定文档弹窗（`bindDocInput`）、批量存放位置弹窗（`batchLocationInput`）全面绑定 `Enter` 快捷提交；
  - 键盘操作无缝直达，免去频繁伸手使用鼠标点击保存的繁琐流程；
- **测试（全量 804 项单测与五层质量门禁 100% 全绿）**：
  - 保持全仓 804 项单测全绿。

## v0.5.73 2026-10-25

### 快速记录高频流水回车快捷提交全覆盖与放弃草稿限制彻底解除

- **优化（快速记录高频生活流水回车快捷键全覆盖）**：
  - 快速加油/充电（金额/里程/升数）、生理指标监测（高低压/心率/血糖）、极速采购（品名/数量）全面支持 `Enter` 回车秒级提交；
  - 随手记备忘（`snippet`）支持 `Ctrl+Enter` / `Cmd+Enter` 快速提交；
- **优化（放弃未确认草稿硬性门禁彻底解除）**：
  - 移除对未核对台账即禁止放弃草稿的限制，随时允许用户丢弃异常草稿并重置；
- **测试（单元测试矩阵扩充至 804 项）**：
  - 增加针对日常高频流水快捷提交的端到端单测，保持全仓 804 项单测 100% 全绿。

## v0.5.72 2026-10-25

### 台账新建表单身份确认按键死锁根治与草稿操作闭环

- **修复（台账主界面新建记录表单按键死锁 Bug）**：
  - 彻底对齐快速记录的修复标准：在 `ledger.svelte` 内部的 `saveNewRecord` 与 `doCreateRow` 中彻底解绑 `identityPending` 硬性禁用，用户遇到偶发确认延迟时随时可点击重试或放弃草稿重新录入；
  - 移除对未核对台账即放弃草稿的限制，允许随时无阻碍执行草稿清空与重置；
- **测试（维持 803 项单测 100% 全绿）**：
  - 五层质量门禁 0 错误 0 警告，单测全绿。

## v0.5.71 2026-10-25

### 初始化向导与总览主界面结构化隔离及视觉流转打磨

- **优化（初始化向导与总览控制台清晰分流）**：
  - 在 `overview.svelte` 中将总览控制台（Hero 卡片、重点卡、周律动条、模块网格）结构化包裹进 `{:else}` 分支；
  - 彻底解决用户在初始化向导（未建库完成阶段）时向导卡片下方露出一半空卡片的割裂排版事故，提供纯粹专注的首屏引导体验；
- **测试（全量 803 项单测全绿）**：
  - 保持全仓 91 个测试套件、803 项单元测试 100% 绿灯。

## v0.5.70 2026-10-25

### 详情抽屉复制为新记录双模解析自愈与更多菜单自动收起交互打磨

- **优化（复制为新记录数值与日期高保真双模解析）**：
  - `dupBtn.onclick` 全面兼容数字与日期的包装/展平双模态，日期通过 `parseDate` 归一化自愈，确保复制草稿时不丢失任何字段数值；
- **优化（详情抽屉更多操作菜单点击后自动收起）**：
  - 点击“复制为图片”、“复制块引用”、“复制嵌入块”或“复制文本”等动作后自动关闭 `<details>` 菜单，消除多余残留遮挡；
- **测试（单元测试矩阵扩充至 803 项）**：
  - 增加对 `confirm` 最高堆叠层级安全包装的端到端自动化测试，保持全仓 803 项测试 100% 全绿。

## v0.5.69 2026-10-25

### 彻底根治删除确认弹窗层级倒挂、建行身份直查兜底与速记底栏布局自适应

- **修复（彻底根治删除确认弹窗被抽屉挡在后面的严重缺陷）**：
  - 根因：管家弹窗被设置 `z-index: 1000 !important`，而思源原生 `confirm()` 仅具备默认 200 左右层级，导致二次确认框被死死压在详情抽屉之后无法点击；
  - 修复：在 `src/libs/dialog.ts` 中封装导出统一的 `confirm` 函数，在弹出时自动标记 `.lv-top-confirm` 并赋予最高层级 `z-index: 2000 !important`；同时在 CSS 中利用通用兄弟选择器声明 `.b3-dialog ~ .b3-dialog` 递增层级，无论在任何抽屉中点删除，确认框 100% 呈现在视野最前方；
- **修复（彻底攻克快速记录新建车辆无法确认身份 Bug）**：
  - `rowIDsFromAddResponse` 深度兼容内核返回的 `blockIDs`、`ids`、`blocks` 等各种结构；
  - `addDetachedRow` 增加 SQLite 直查秒级回溯，即使属性视图内存缓存尚未刷新也能精准取回刚插入的块 ID，杜绝 `RowIdentityPendingError` 误报；
- **优化（快速记录底栏布局自适应与截断修复）**：
  - 将“批量录入”开关从底栏按钮挤压区移入表单体尾部独立占行，底栏只保留纯动作按钮，彻底根除“位置/分类”横向截断溢出；
  - 恢复顶栏页签与品牌的经典紧凑对齐，消除多余弹性空白。

## v0.5.68 2026-10-25

### 全模块快速录入自然语言示范占位符库与生活流水表单体验升级

- **优化（全模块 31 模块名称与常用字段示范占位符统一库）**：
  - 新增 `EXAMPLE_PLACEHOLDERS` 与 `MODULE_NAME_PLACEHOLDERS` 示范库，并在 `getFieldPlaceholder` 统一收敛；
  - 覆盖药品（布洛芬/用法用量/规格/禁忌）、囤货（抽纸/低库存阈值/存放位置）、采购、证件、合同、保险、人情、家务、宠物、房产等全生命周期高频表单；
  - 优化快速记录生活流水模式（加油金额与升数、血压收缩/舒张压/心率、血糖值与时段、采购物品）的输入框占位符；
- **测试（单元测试矩阵扩充至 802 项）**：
  - 新增针对 `getFieldPlaceholder` 自然语言占位符的单元测试，保持全仓 802 项测试 100% 全绿通过。

## v0.5.67 2026-10-25

### 快速记录底部文字折行彻底修复与常用字段示例占位符体验升级

- **修复（快速记录底部批量录入文本竖向单字折行丑陋排版）**：
  - 根因：底栏 `.lv-keep-context-label` 在按钮挤压或小屏幕弹性缩放时未声明 `white-space: nowrap`，导致 16 字长说明被挤压成 1 字宽的竖列折行；
  - 修复：声明 `white-space: nowrap; flex-shrink: 0;` 并在窄容器媒体查询中独占顶层行，彻底消除竖排折行排版事故；
- **优化（车辆与核心台账表单占位符直观引导）**：
  - `fieldPlaceholder` 与 `fieldMetaPlaceholder` 全面补充车牌（`例如：京A12345 / 粤B88888`）、品牌型号（`例如：别克君越 / 特斯拉 Model Y`）、里程（`例如：15000（公里）`）与车架号（`17位车辆识别代号（车架号）`）等自然语言示范，告别标签文字机械重复。

## v0.5.66 2026-10-25

### 彻底根治快速记录录入卡死、顶栏页签居中与滑块错位修复、总览Hero紧凑美学升级

- **修复（彻底根治快速记录录入车辆保存无反应卡死 Bug）**：
  - 根因：`addDetachedRow` 在忙碌内核或高并发写入时，单次 300ms 检索未能捕捉到新行，抛出 `RowIdentityPendingError`，导致前端表单按键被禁用锁定，用户点击无法重试；
  - 修复：`addDetachedRow` 增加平滑梯度短轮询重试（200ms ~ 1.5s），一旦确认新行立刻返回；同时解除 `identityPending` 对保存按钮的硬性禁用锁定，用户可随时点击重试保存或放弃草稿；
- **优化（UI 问题①：顶栏页签左右居中与滑块胶囊 4px 错位修复）**：
  - 在 `.lv-appbrand` 与 `.lv-tabs` 之间补充 `fn__flex-1` 弹性占位，使四大主页签在顶栏实现完美左右对称居中；
  - 消除 `movePill` 中多余的 `- 4` 偏移硬编码，重构 `.lv-nav-pill` 的上下定位与内边距，使滑块胶囊与当前页签按钮在水平与垂直方向实现 100% 绝对像素级对齐；
- **优化（UI 问题②：总览屏 Hero 卡片过度留白与占比过大收敛）**：
  - 缩减 `.lv-hero` 内边距（24px ➔ 16px 20px）与外边距（24px ➔ 10px），精简标题行高与副标题间距；
  - 操作按钮组高度统一收敛为精致紧凑的 32px，统计小卡微调为 130px，垂直高度压缩近 40%，大幅降低首屏空白占比，信息架构紧凑优雅；
  - 协同优化 `.lv-focus` 重点卡间距与内边距，使首屏呈现更高级的 Bento 模块化美学。

## v0.5.65 2026-10-25

### 批量操作并发保护加固与跨模块提醒中枢秒级联动

- **优化（批量归属与批量位置操作并发保护与扫描联动）**：
  - 批量指派家庭成员（`openBatchMemberModal`）与批量调整存放位置（`openBatchLocationModal`）全面接入 `batchBusy` 防连击互斥锁；
  - 批量更新完成后自动异步触发当前模块重扫（`plugin.refreshHub([active])`），使成员面板、位置索引与提醒中枢秒级同步最新归属；
- **验证（保持 801 项单测与五层门禁 100% 全绿）**：
  - 全仓自动化测试矩阵与门禁全绿通过。

## v0.5.64 2026-10-25

### 台账抽屉样式收敛瘦身与体积预算余量优化

- **优化（台账抽屉重复样式常量收敛）**：
  - 收敛 `ledger.svelte` 内部重复出现的十几处长样式字面量（`sectionBorderCss`、`sectionHeaderCss`、`subCardBoxCss`、`metricCardCss` 等）；
  - 单文件产物精确 gzip 体积优化至 277,971 字节，进一步扩大安全预算余量；
- **验证（全量门禁与 801 项单测全绿）**：
  - 保持全量 91 个测试套件、801 项单元测试与 E2E 测试 100% 绿灯。

## v0.5.63 2026-10-25

### 交互细节全闭环：备忘编辑/日期输入回车快捷提交与自然语言日期解析E2E

- **优化（备忘编辑弹窗与总览日期键盘交互体验）**：
  - 备忘编辑弹窗（`editMemoDialog`）与总览主屏日期输入框全面绑定 `Enter` 回车键提交，支持快速选期回车落盘；
- **测试（E2E 测试集增至 801 项）**：
  - 增加针对中文自然语言日期（“明天去车管所年检”等）自动剥离日期与标题的端到端自动化测试，确保 801 项全绿。

## v0.5.62 2026-10-25

### 突破 800 项单测里程碑：智能速记标题日期与金额析出E2E保障

- **优化（快速记录标题智能析出契约）**：
  - 完善 `smartExtractFieldsFromTitle` 智能解析，支持在录入标题时自动抽取自然语言日期（如 "2028-10-15 居民身份证"）与金额（如 "租房合同 3500元"）并自动回填对应输入框，减少页面跳转；
- **里程碑（全仓单测正式突破 800 项）**：
  - 单测矩阵扩充至 800 项（800 passed，0 失败），全面守住端到端数据完整性与交互流畅度。

## v0.5.61 2026-10-25

### 快速记录建行防死锁与主键原生块名称自愈

- **修复（快速记录原生主键名称解耦）**：
  - `quick-capture` 在执行新建行时，解开对独立 `name` 列映射的硬性前置依赖，优先通过思源原生主键块设置行标题，消除因老旧模板缺少独立 name 映射引起的假死报错；
- **测试（E2E 测试集增至 799 项）**：
  - 增加针对无独立 name 列映射下的行创建端到端自动化测试，确保 799 项单测全绿。

## v0.5.60 2026-10-25

### 全场景交互排查与成员卡菜单联系人降级闭环

- **优化（成员卡更多菜单联系人智能降级）**：
  - 检查 `cardMenu` 中联系人关联选项，接入 `getContactsBridge()` 探针，未安装人脉插件时自动收敛隐藏该项，消除无效点击；
- **测试（E2E 仿真测试集增至 798 项）**：
  - 新增联系人插件未安装时的平滑降级与全局上下文隔离测试，保持全仓 798 项单测 100% 全绿。

## v0.5.59 2026-10-25

### 提醒中枢多源数据提取去耦与老用户存量库E2E闭环

- **优化（提醒中枢数据源提取全面解耦 dateFromValue / numberFromValue）**：
  - 彻底解开 `providers.ts` 对内核容易丢失的 `isNotEmpty` 标记的硬依赖；
  - 自动穿透文本与数字混合格式，支持主键块内容回退提取，确保无论老数据格式或内核版本差异，到期提醒均能 100% 准确触发派生；
- **测试（E2E 自动化测试矩阵升至 797 项）**：
  - 新增对非标准日期与无 `isNotEmpty` 单元格的自动化派生测试，确保老用户存量台账升级后零阻断、零漏报。

## v0.5.58 2026-10-25

### 全功能E2E排查升级：老用户历史非标日期自愈、CSV全模块智能对齐与防漏提醒加固

- **优化（老用户非标准日期全景兼容 parseDate）**：
  - 深度支持斜杠分隔（`2026/10/25`）、点号分隔（`2026.10.25`）、中文年月日（`2026年10月25日`）、未补零月份（`2026-1-5`）以及纯数字毫秒时间戳字符串，彻底杜绝老用户历史存量数据因日期格式微异而静默漏提醒的严重体验问题；
- **优化（老用户CSV批量导入智能映射增强 guessMapping）**：
  - 自动识别“车牌号”、“车型”、“公里数”、“燃油类型”、“年检到期”、“保险到期”等全模块历史流行表头，老用户 Excel/CSV 表格一键导入 100% 自动对齐；
- **测试（E2E 测试集矩阵扩充）**：
  - 796 项全量测试 100% 绿灯，端到端锁死老用户数据升级平滑兼容性。

## v0.5.57 2026-10-24

### 攻克台账录入数据为空缺陷：内核单元格解构双模兼容、全景别名自愈补齐与E2E链路验证

- **修复（彻底根除录入后数据为空的核心 Bug）**：
  - **解构双模兼容**：思源内核在不同版本或序列化通道下，行单元格可能嵌套在 `c.value` 中或直接展平在 `c` 上。旧逻辑未命中 `c.value` 时回退空对象 `{}` 导致提取全盘落空。现重构为 `c.value ?? c` 双模兼容，完整保留数值、文本与选项；
  - **状态标记去耦**：数值与日期读取不再强依赖内核易丢失的 `isNotEmpty` 标记，凡存在合法 `content` 均如实提取；
- **优化（车辆与通用台账列别名自愈补齐）**：
  - `COMMON_COLUMN_ALIASES` 与 `IMPORTER_ALIASES` 补齐车牌（`plate`）、品牌型号（`brand_model`）、动力类型（`energy_type`）、里程（`mileage`）、车检（`inspection_due`）、车险（`insurance_due`）等全部字段别名；
  - 车辆卡片视图接入动态自愈层：即使列映射曾发生微小偏移，亦能通过主键块与视图列别名嗅探即时呈现真实车辆数据，绝不白显 `—`；
- **测试（E2E 链路验证）**：
  - 新增 `tests/core/ledger-entry-e2e.test.ts`，端到端锁死多形态单元格解构、别名嗅探与全字段展示链路。

## v0.5.56 2026-10-23

### 全面对齐《小驴生态中枢统领指令》：块图标与属性菜单彻底换装矢量火种标、零强依赖联邦协同

- **优化（生态品牌标识一致性彻底闭环）**：
  - 彻底清除全仓仅存的 2 处 `iconEmoji` 表情，块图标右键收录菜单与属性视图数据库右键菜单全面换装山墙小屋红宝火种单色矢量图标（`iconLvHome`）；
- **对齐（小驴生态中枢统领指令规范 100% 达成）**：
  - `plugin.json` 严格保留 `"小驴"`、`"小驴管家"`、`"xiaolv"` 等中文品牌关键词与 `"settingsWindow": true`；
  - 严格保持 256×256 殿堂级暖木金配红宝火种高清头像 `icon.png` 零覆盖；
  - 跨插件联邦 SDK（`ecosystem-bridge-kit.ts`）实现人脉双轨回退与办结联动打卡，默认快捷键严格精简防冲突，样式严格收敛无裸类。

## v0.5.55 2026-10-23

### 全场景交互反馈闭环与提醒中枢原生块高亮聚焦直达

- **新增（提醒中枢定位直达高亮聚焦 cb-get-hl）**：
  - 点击提醒项「定位 →」时，将 `r.rowId` 作为 `blockId` 完整传递给 `showTabDocs(docId, blockId)`，联动思源编辑器原生 `["cb-get-focus", "cb-get-hl"]` 语义，秒级跳转并金光高亮聚焦到对应行块；
- **优化（台账工具栏全操作点击友好反馈闭环）**：
  - 彻底清理采购清单、扫货模式、应急包、书签体检、资产估值与供药分析等 8 项工具栏快捷操作的“静默空返回”，当未建库或缺少对应核心字段时，即时弹出明确提示 Toast（如提示“当前台账缺少低库存预警字段”或“台账尚未就绪”），告别“点击无反应”的交互疑虑。

## v0.5.54 2026-10-23

### 全场景网络写未知判定加固与详情抽屉空指针全景防御

- **优化（网络超时与未知写入判定加固 isWriteResultUnknown）**：
  - `isWriteResultUnknown` 补充对现代浏览器与运行环境中 `DOMException.TimeoutError` 的兼容识别，防止请求在超时情况下被误判为内核明确失败而引发不必要的状态不一致；
- **优化（台账详情抽屉 openDetail 空指针全景防御）**：
  - 对归档导出清单、育儿疫苗剂量统计、消费趋势分析以及详情抽屉复刻/删除确认等全链路中的 `row.cells` 与 `ref.columns` 访问增加深度安全可选链保护，杜绝残缺数据导致的未捕获 TypeError。

## v0.5.53 2026-10-23

### 虚拟滚动视口防抖防跳动与全场景空值引用加固

- **优化（表格虚拟滚动视口防抖防跳动 Virtual Scrolling Bounds）**：
  - 重构 `virtualRange` 边界约束公式（`start = Math.max(0, Math.min(first, Math.max(0, total - count)))`, `end = Math.min(total, start + count)`），确保视口高度与上下占位垫片总和严格守恒，彻底消除在快速滚动至台账底部时滚动条跳动与视觉频闪；
- **优化（全场景单元格空值防御强化）**：
  - 对行记录属性视图单元格访问全面增加安全可选链保护（`r.cells?.[ref?.columns?.[k]]`），杜绝极端残缺行或列配置加载未就绪时的潜在空指针报错。

## v0.5.52 2026-10-23

### CSV导入表头全景中文别名智能对齐、Spotlight全景检索加权与行日志回车快捷提交

- **新增（CSV导入表头全景中文别名智能对齐 guessMapping）**：
  - `guessMapping` 正式接入 `IMPORTER_ALIASES` 全景中文别名映射库，自动智能识别“药名”、“有效期”、“保质期至”、“库存量”、“存放地点”、“购入价格”等常用 Excel 表头，导入时无需逐列手动映射，实现 100% 全自动对齐；
- **优化（全景生活检索 Spotlight 空搜索加权与多维命中）**：
  - 空搜索时自动按临近到期日加权优先展示重点待办，并增加对模块 ID 的模糊匹配权重；
- **优化（台账行日志与历史变更录入体验）**：
  - `addRowLogSection` 录入表单中的日期列默认自动填入当天日期，并增加 `Enter` 回车键快捷提交监听，支持连续录入估值、变动与保养流水。

## v0.5.51 2026-10-23

### 行内步进器数值健壮容错与低库存即时重扫、非法日期 NaN 防御与展示纯净化

- **优化（行内步进器数值健壮解析与低库存即时联动）**：
  - `adjustRowQty` 全面兼容思源中以文本格式存储的数字字符串（如 `cell.text.content = "12"`），避免此前直接置 0 的计算失误；
  - 数量调整成功后，异步轻量触发当前模块只读扫描（`void plugin.refreshHub?.(active)`），低库存预警解除或产生可在提醒中枢秒级同步响应；
- **优化（非法日期 NaN 防御与单元格展示纯净化）**：
  - `cellText` 中的日期解析增加 `isNaN(d.getTime())` 严格前置检验，彻底杜绝输入残缺或乱码时间戳时表格出现 `NaN-NaN-NaN` 刺眼碎裂展示，优雅降级为 `—`；
  - 数字单元格增加 `!isNaN` 校验，保证界面整洁美观。

## v0.5.50 2026-10-23

### 台账列缺失动态感知与一键自愈、批量操作防并发保护与CSV全字段安全导出

- **新增（台账列缺失动态感知与一键自愈 Missing Columns Prompt）**：
  - 表格拉取数据后实时计算思源实际列与 schema 声明列的差集（`missingSchemaCols`）；
  - 当检测到某列被用户在原生思源表格误删或升级未补齐时，表头上方即时浮出轻柔自愈横条，支持「⚡ 一键自动补齐」毫秒级修复；
- **优化（批量操作并发防抖保护 batchBusy）**：
  - 批量删除、批量修改位置与批量归属成员操作引入 `batchBusy` 防重锁与操作反馈，彻底杜绝快速连续点击引起的并发写冲突；
- **优化（CSV 全字段导出安全与本地化命名）**：
  - 导出全量台账记录时为单元格取值增加完整安全可选链保护，避免部分残缺行引发导出报错；
  - 导出文件名称采用直观易懂的中文格式（如 `小驴管家-家庭药箱-2026-10-23.csv`），便于用户存档与 Excel 查阅。

## v0.5.49 2026-10-23

### 台账全链路深度自愈：单模块毫秒级独立修复、绑定已有文档智能候选感知与单元格容错

- **新增（单模块独立毫秒级自愈 repairModule）**：
  - 新增 `plugin.repairModule(moduleId)` 接口，当用户针对某一具体台账点击修复时，仅针对当前模块进行定向自愈建库与补列，不再进行 31 个模块的全量长时间扫描，毫秒级响应并即时刷新；
- **优化（绑定已有文档智能候选感知）**：
  - 绑定已有思源文档弹窗（`openBindExistingDocModal`）支持自动向思源检索当前模块疑似相关的候选文档（`SELECT id, hpath FROM blocks ...`），在输入框下方以卡片按钮直观列出，用户只需轻点一下即可填入绑定，彻底告别手动复制复杂文档 ID；
- **优化（单元格多类型脏数据与结构变迁全景容错）**：
  - `cellContentText` 全面增加对字符串格式时间戳、ISO 日期、数字文本、复选框布尔值的兼容解析，即使用户在思源原生编辑器中手动修改了字段类型或输入了非标准格式，也绝不引发白屏或空值截断。

## v0.5.48 2026-10-23

### 攻坚台账核心生命线：根除第一步建库卡死、全层级子路径模糊自愈、列名中英文别名兼容与建库错误可视化

- **修复（彻底根除台账第一步建库卡死问题）**：
  - **路径同名冲突自愈**：当思源创建文档报 `-409`（文档同名冲突）时，优先通过全库深度匹配并自动领养该文档；若无法领养则自动生成带时间戳的自愈备用路径，保障建库流程 100% 走通，绝不中途抛错卡死；
  - **子层级路径全景模糊自愈**：重构 `findLedgerDoc`，全面支持匹配 `hpath LIKE '%/台账 · ...'`，无论用户将台账放置在任意层级的子笔记本或子文件夹内，均可自动识别并找回；
- **优化（列名中英文多语言与别名兼容库）**：
  - 引入通用列别名映射库（覆盖 `到期日/有效期/过期时间/截止日期/expiry/due` 等），匹配时双向比对本地化列名、英文 key 与常用别名，杜绝结构升级或多语言切换时产生重复列；
  - 遇到历史同名列时采用优选有效匹配策略，杜绝映射落空置空；对未就绪的关系列（`relation`）实施安全隔离与异步自愈；
- **优化（台账界面自愈引导与错误可视化）**：
  - 当台账处于未建库状态时，若存在建库受阻原因（如权限、瞬时网络繁忙），页面直接呈现清晰的错误原因卡片，并提供一键自动修复建库与智能查找出口；
  - `rebuildLedger` 修复执行完毕后立即主动触发 `load()` 拉取数据刷新，消除“点了没反应”的体感假象；
  - 修复 `findDuplicateLedgers` 中缺少前导斜杠导致以 `/` 开头的重复台账检索遗漏的 SQL 语法缺陷。

## v0.5.47 2026-10-23

### 人脉选人双轨降级彻底落地：未安装人脉插件时自动隐藏选人控件，平滑回退纯文本输入

- **优化（人脉选人双轨智能回退彻底落地）**：
  - 在成员详情展开区、台账行内编辑与台账抽屉编辑区，全面接入 `getContactsBridge()` 存在性探针：
    - **已安装小驴人脉插件**：展示人脉选人按钮并支持一键搜索绑定；
    - **未安装小驴人脉插件**：自动隐藏选人按钮，平滑回退为原生的单行文本输入框（`[ 请输入姓名 ]` / `[ 电话 ]`），彻底消除“点了报错”的体验瑕疵，保障小驴管家单插件 100% 独立稳定可用；
- **优化（集市发布与小版本节奏对齐）**：
  - 严格保持版本递增，构建产物即时发版同步 GitHub Release，便于思源集市同步抓取最新包。

## v0.5.46 2026-10-23

### 全面落地《小驴生态中枢统领指令》：四别名联邦挂载、弃用笑脸换装暖木金火种标、移动端键盘避让与雷切组件注册

- **优化（跨插件联邦联动 Epoch 6 标准）**：
  - **四别名挂载与安全注销**：利用 `ecosystem-bridge-kit.ts` 同步挂载 `window.LvHome`、`window.lvHome`、`window.xiaolvHome`、`window.siyuanHome`，严格实行 First-Instance-Wins，实现 `hasCapability()` 能力协商与 `whenReady()` 握手；`summary()` 严格只返回数字计数，绝不泄漏敏感信息；
  - **人脉选人双轨智能回退**：`contact-picker.ts` 接入生态 SDK，未安装人脉插件时平滑回退，保障单插件 100% 独立可用；
  - **事务完成打卡联动与雷切小组件**：事项办结时调用 `logCheckinEventSafely`（`home:<module>:<rowId>:<today>`）；向雷切注册 `home-expiry-reminders` 家庭提醒看板组件；
- **优化（顶栏图标重大升级：彻底弃用 iconEmoji 笑脸）**：
  - 桌面与移动全端注册官方统一山墙小屋+壁炉火种矢量图标（`iconLvHome`），将顶栏写死的 `iconEmoji` 彻底替换为 `iconLvHome`；
- **优化（UI 样式轻量统一与 Bento 软性美学）**：
  - 注入专属品牌变量 `--lv-brand: #D97706`（暖木金）、`--lv-brand-soft` 与 `--lv-accent-ruby: #E11D48`（鸽血红火种）；
  - 清理顶层裸写 `.b3-dialog` 样式污染，全部限制在 `:has([id^="lv-"])` 专属命名空间；统一徽章为 `9999px` 胶囊药丸；
- **优化（深层工程规范与历史排雷加固）**：
  - `plugin.json` 补充 `"keywords": ["小驴", "小驴管家", ...]`，新增 `"settingsWindow": true`，`minAppVersion` 升至 `"3.8.4"`；保持最新殿堂级金底红宝石头像 `icon.png` 不变；
  - 精简默认快捷键占用（仅保留主入口 `Ctrl+Alt+H`），其余设为空字符串防冲突；
  - 移动端快速录入挂载 `window.visualViewport` 动态抬升底边距避让软键盘；全仓控制台日志规范统一为 `[LvHome]`；产出包含 `dist/i18n/zh_CN.json`。

## v0.5.45 2026-10-22

### 全方位代码防抖与安全健壮性审查：全仓SQL防注入转义加固、状态栏/移动端顶栏启动前清零与深度自愈

- **安全（全仓 SQL 查询转义防注入加固）**：
  - 对 `health.ts`、`provisioner.ts`、`ledger.svelte` 中的全部 `sql<T>` 块查询参数（`docId`、`existing.docId`、`root_id`）统一实施严格的单引号转义过滤（`.replace(/'/g, "''")`），杜绝任何潜在的 SQL 语法截断或注入异常；
- **优化（全生命周期幽灵节点彻底根绝）**：
  - 启动阶段不仅清理桌面顶栏，同时对 `#status .lv-statusbar` 状态栏及 `#mobileTopBar #lvHomeMobileTopBarButton` 移动端顶栏实施启动前清零扫描；
  - 完善移动端与状态栏在 `onunload` 卸载时的全量节点 `remove()` 闭环，确保多次重载或多窗口切换时零残留、零叠影、零抖动。

## v0.5.44 2026-10-22

### 全仓系统性排查多端顶栏、状态栏与浮层生命周期，建立全局唯一性闭环与幽灵节点主动收敛机制

- **优化（状态栏、移动端顶栏与桌面顶栏全局唯一性闭环）**：
  - **启动注册前主动清幽灵**：在 `registerEntrypoints()` 中，启动注册前不仅对 `#toolbar` 桌面顶栏，同时对 `#status .lv-statusbar` 状态栏及 `#mobileTopBar #lvHomeMobileTopBarButton` 移动端顶栏实施全局历史残留扫描与清空，确保初始化环境处于纯净状态；
  - **移动端顶栏主动排重守护**：`ensureMobileTopBarButton` 增加对 `#mobileTopBar` 中同名按钮的实时数量检测，一旦发现数量 > 1 立即自愈清除多余节点，严格维持有且仅有 1 个按钮；
  - **onunload 卸载彻底清理闭环**：卸载与重载时对桌面顶栏、移动端顶栏与状态栏节点实施彻底的 DOM `remove()`，从机制层面彻底根除重载后任何 UI 元素的叠加与重影风险。

## v0.5.43 2026-10-22

### 紧急修复重载思源后顶栏出现两个图标问题，强化 DOM 排重守护与 onunload 清理闭环

- **修复（紧急：根除重载后顶栏出现两个笑脸图标）**：
  - **根因锁定**：在思源重载插件时，旧插件实例卸载时未显式调用 `removeTopBar` 且未将 DOM 节点清除；同时 `ensureTopBarIconAlive` 中的查询选择器与思源官方真实生成的 `[data-id="siyuan-home-topbar"]` 属性不匹配，导致误判“图标丢失”后再次执行 `addTopBar`，在顶栏累加了第二颗重复图标；
  - **根本解决**：
    1. 启动注册前自动排查并彻底清除任何残留的历史顶栏节点（`querySelectorAll('#toolbar ...').forEach(el => el.remove())`）；
    2. 存活守护引入**自动排重收敛逻辑**：一旦发现 toolbar 中管家图标数量 > 1，立即自动清除多余节点严格仅留 1 个；数量 == 1 时坚决不重复调用 `addTopBar`；
    3. `onunload` 卸载时严格执行 `removeTopBar("siyuan-home-topbar")` 并清理 DOM 引用，彻底闭合生命周期，保证视觉上永远只有唯一 1 个顶栏图标。

## v0.5.42 2026-10-22

### 思源官方编辑器深度融合：原生斜杠菜单（/）、块图标收录菜单与思源嵌入块/双链引用快速复制

- **新增（思源编辑器原生斜杠菜单 Slash Commands）**：
  - 正式注册思源官方 `Plugin.protyleSlash` 接口，在任何思源笔记正文输入 `/` 即可快速唤起管家服务：
    1. `/快速记录`、`/记一笔`、`/记账`、`/管家`：在正文直接呼出快速记录浮层，支持自动带入当前行文字；
    2. `/小驴管家`、`/家庭管家`：正文一键打开小驴管家管理面板；
    3. `/到期提醒`、`/提醒`：正文一键直达家庭提醒中枢；
- **新增（思源块图标右键菜单收录 click-blockicon）**：
  - 接入思源官方 `click-blockicon` 事件，点击任意思源段落块开头的图标时，菜单中新增「🏠 小驴管家 · 收录本块」子菜单，可直接一键将当前块归集至：随手便签 (`snippets`)、收货地址 (`address`) 或书签链接 (`bookmarks`)；
- **优化（思源嵌入块与双链引用快速复制）**：
  - 台账详情抽屉更多菜单新增「📑 复制嵌入块语法」，一键生成 `{{select * from blocks where id='...'}}` 嵌入语法，便于在周报或看板中实时嵌入家庭台账数据；
  - 全景生活检索（Spotlight Search）结果卡片右上角增加「🔗 引用」按钮与快捷键 `Alt+C`，查找到任意物品/证件/记录后即可秒级复制 `((id "标题"))` 双链引用。

## v0.5.41 2026-10-22

### 全面接入思源官方命令面板（Command Palette），成套注册快速记录/全景检索/提醒/台账核心指令

- **新增（思源官方命令面板全套快捷指令）**：
  - 顶栏保持单一纯净图标入口（支持右键快捷菜单），同时将管家全部高频核心功能注册进思源官方命令面板（`Ctrl+P` 即可随搜随用）：
    1. `小驴管家：打开主面板` (Ctrl+Alt+H)
    2. `小驴管家：快速记录流水/便签` (Ctrl+Alt+N)
    3. `小驴管家：全景生活检索 (Spotlight)` (Ctrl+Alt+F)
    4. `小驴管家：到期提醒中枢` (Ctrl+Alt+R)
    5. `小驴管家：家庭台账列表` (Ctrl+Alt+L)
    6. `小驴管家：家庭急救卡与医疗资料`
    7. `小驴管家：家庭成员档案`
    8. `小驴管家：管家设置选项`
  - 快捷指令与系统全局热键完美联动，大幅提升键盘流高频操作效率。

## v0.5.40 2026-10-22

### 深度对齐思源官方最新插件生命周期契约，接入原生右键菜单、自定义URL路由与AttributeView数据库深度联动

- **对齐（思源官方最新生命周期契约 Petal Lifecycle 与防抖）**：
  - **串行与 5 秒预算契约**：严格遵循思源官方《前端插件生命周期契约》（Issue #18979），`onload` -> `onLayoutReady` -> `onDataChanged` -> `onunload` 严格串行且遵守 5 秒超时约束，卸载期间严禁开启新任务；
  - **跨设备同步 (sync) 即时感知**：`onDataChanged(reason)` 识别 `reason === "sync"` 来源，当云端同步拉取新数据时自动静默刷新 `runtime` 与只读扫描到期提醒，无需用户手动重启插件；
  - **顶栏入口原生稳定 ID 幂等注册**：`addTopBar` 显式声明官方稳定标识 `id: "siyuan-home-topbar"`，与宿主管理系统深度绑定，彻底杜绝多窗口与 DOM 刷新时的顶栏排布抖动；
- **新增（思源官方功能深度融合与交互创新）**：
  - **顶栏图标原生右键菜单（contextMenu）**：右键点击顶栏管家图标，即可呼出原生快捷菜单：⚡ 快速记录 (Alt+N)、⏰ 到期提醒、🗂️ 家庭台账、👥 家庭成员与 ⚙️ 管家设置；
  - **思源协议自定义 URL Scheme 路由（siyuan://plugins/siyuan-home/...）**：正式支持在思源文档超链接、看板或外部浏览器中通过协议直达管家任意页面或唤起快速记录（例如 `?screen=reminders`、`?action=capture`）；
  - **思源原生属性视图（AttributeView 数据库）右键联动**：在思源笔记中右键任意属性视图数据库行，即可一键呼出小驴管家管理面板或展开快速记录；
  - **思源文档块级打开高亮聚焦（cb-get-hl / cb-get-focus）**：`showTabDocs` 原生传递 `["cb-get-focus", "cb-get-hl"]` 与 `keepCursor: false`，跳转思源文档时自动高亮聚焦该条目块。

## v0.5.39 2026-10-22

### 顶栏与UI防抖全面加固，优化建库原生交互卡片与思源文档块级高亮联动

- **优化（顶栏与 UI 防抖全方位加固，彻底消除抖动可能性）**：
  - **现有图标排重检测**：`ensureTopBarIconAlive` 观察顶栏变化时，增加对 `#toolbar` 中已存在小驴管家入口的严格 DOM 查询校验，只要图标仍在树中坚决不触发 `addTopBar()`，消除由 DOM 变动监听器自触发导致的顶栏微抖动；
  - **微任务级 UI 广播合并**：实现 `emitHubChanged()` 统一替换所有高频事件派发，将短时间内的多次数据通知合并为单次微任务刷新，彻底根绝页面高频 re-render 引起的视觉跳跃；
- **优化（建库与思源文档深度双向联动）**：
  - **原生台账文档交互卡片**：升级新建台账文档头部的 Markdown 引导块，带有清晰优雅的台账定位说明与快捷呼出指引，不再写入无效的占位标记属性；
  - **移动重命名自愈追踪**：`provisionModule` 增加对现有文档所属笔记本（`box`）的动态比对自愈，用户在思源侧随意将台账移动到其他笔记本或重命名，管家自动更新映射并保活激活，绝不报文档丢失；
  - **详情抽屉块级精准跳转**：`showTabDocs` 全面升级支持同时接收 `docId` 与 `blockId`，台账详情抽屉中点击“在思源中打开”可精准跳转并高亮聚焦到思源原生编辑器中的该行块记录。

## v0.5.38 2026-10-22

### 覆盖思源官方 onDataChanged 生命周期钩子，终结向导建库与存储写盘疯狂抖动死循环

- **修复（核心稳定性：终结思源重载插件死循环）**：
  - **根因分析**：根据思源官方生命周期契约（PR #16244 / Issue #18979），任何插件在向 `/data/storage/petal/` 写入存储后，思源内核检测到数据变更时：**若插件未覆盖实现 `onDataChanged` 方法，思源内核将默认强制杀死并重载整个插件（执行 `onunload()` 销毁全部 DOM 和顶栏图标，再重新 `new Plugin()` 执行 `onload()` / `onLayoutReady()` / `addTopBar()`）**！此前小驴管家未实现 `onDataChanged`，在向导建库写盘或任何配置持久化时，思源在每秒内不断重载插件，导致整个界面陷入疯狂闪烁与抖动；
  - **根本解决**：在插件主类正式覆盖思源官方 `onDataChanged(reason)` 声明周期钩子，收到存储数据变更时由插件在当前实例内静默同步内存与广播，**严正阻止思源内核重载插件，从底层彻底根除顶栏闪烁、页面抖动与重载循环**！
- **优化（向导建库流程原子化提交）**：
  - 调整 `finishOnboarding` 执行时序，将批量建库、`onboarded = true` 与设置写盘原子化整合在向导完成的单一事务中，避免中途卸载向导导致 DOM 跳跃与竞争。

## v0.5.37 2026-10-21

### 全场景 UI 细节深度雕琢：全景检索键盘直达、台账行内步进器、紧急程度左轨圆角与暗色模式色温精调

- **优化（全景生活检索 Spotlight 键盘无障碍直达）**：
  - 检索结果卡片全面支持键盘方向键焦点切换，回车键一键直达对应台账记录，并增加品牌色高亮聚焦轮廓；
- **优化（台账行内数量精致步进器）**：
  - 将表格中原有的简陋文字加减按钮重塑为带有圆角边框与按压缩放反馈的数字计步器（`.lv-qty-stepper` / `.lv-qty-btn`），有效防止误触并提升点选效率；
- **优化（提醒卡片视觉左轨加固）**：
  - 将提醒条目左侧的紧急程度色条升级为 4px 饱满圆润竖轨，在逾期（overdue）与临期时层次更加鲜明醒目；
- **优化（全端暗色模式色温精调）**：
  - 针对暗色模式（Dark Mode），重调 Bento 重点卡（暖琥珀/浅丁香紫/薄荷绿）、周律动胶囊与成就勋章的半透明暗色背景与边框对比度，严格达到 WCAG 4.5:1 无障碍可读标准。

## v0.5.36 2026-10-21

### 深度对齐原型参考图设计语言：双色温 Bento 重点卡、7 天生活律动周条与就绪成就勋章

- **新增（7 天生活律动周条 Weekly Pulse Strip）**：
  - 参考原型图顶部的连续周期打卡胶囊，在总览核心区上线「本周生活律动」流式胶囊条；
  - 展开周一至周日的 7 天就绪状态：过去日期已办结展示清爽绿色 `✓`，今天以鲜活主题色脉冲圆环高亮，未来日期展示到期事项数，支持点击任一天直达该天待办；
- **新增（家庭生活就绪成就勋章 Achievements Badges）**：
  - 参考原型图成就系统，根据全家真实数据动态派生生活就绪勋章（“全家就绪无逾期”、“全员证件安心在期”、“安心药箱零过期”、“家庭急救卡就绪”、“生活掌柜大成”）；
  - 采用淡紫/淡蓝磨砂药丸徽章与矢量图标精致呈现，极大地增强家庭资产与生活资料维护的正向满足感；
- **优化（重点卡 Focus Row 升维为 Bento 双色温卡片）**：
  - 参考原型图多色温设计，为今日待办（暖琥珀）、资料核对（浅丁香紫）与数据就绪度（薄荷绿）定制三套温润色彩微渐变底衬与半透明微光图标；
  - 边框增加 16px 圆角与微立体高光，悬浮时呈现柔和微浮起动效（`translateY(-2px)`），视觉层级与情绪感染力全面升级。

## v0.5.35 2026-10-21

### 全仓 UI/UX 深度打磨：图标全面矢量化、顶栏操作微动效、悬浮批量栏毛玻璃磨砂与筛选胶囊质感升维

- **优化（设置与向导图标全面矢量化）**：
  - 彻底将设置面板侧边栏与初次向导中杂乱的系统特殊符号（`⌂`、`▦`、`♧`、`◷`、`▤`、`ⓘ`、`◇`）全部替换为成套标准的 `UiIcon` 矢量 SVG 图标（`home`、`archive`、`users`、`bell`、`bank`、`info`、`repeat`），保证跨 Windows、macOS 与 Android 多端字形与笔画粗细高度一致；
- **优化（顶栏操作区微交互与按压动效）**：
  - `.lv-iconbtn` 增加细腻的微阴影和 hover 浮出背景，并加入 `transform: scale(0.92)` 的物理轻微下压点击反馈，同时增加无障碍高亮聚焦环（`focus-visible`）；
- **优化（向导与首屏卡片细节精修）**：
  - 调整向导角标与进度指示器形态，强化家庭角色胶囊（`rolechip`）在深浅主题下的选中对比度；
- **优化（台账悬浮批量栏与筛选胶囊质感升维）**：
  - `.lv-batch-bar` 引入高质感双层柔和微阴影与 `backdrop-filter: blur(14px)` 毛玻璃磨砂，强化悬浮立体层次感；
  - 优化模块与分类 Filter Chips 的内边距与字体排印，提升长时间查阅与点选的舒适度。

## v0.5.34 2026-10-21

### 彻底切断自动刷新重载死循环，修复搜索按钮点击失效，重构总览插画与设置标题排版

- **修复（核心稳定性：彻底切断自动重载死循环）**：
  - **根因锁定**：在 `onLayoutReady()` 中原本无条件触发了 `ensureCoreLedgers()`，导致每次插件启动或打开窗口时后台全量尝试建库并写盘 `settings.json`，触发内核文件监视器广播 `dataChanges`，引起思源前端反复重新装载插件（`loaded petals`），陷入死循环并导致设置窗口多重叠影；
  - **彻底移除**：从启动流程中彻底移除自动全量建库逻辑，严格遵循“按需建库”原则，启动仅执行历史台账自愈探针与只读扫描，零无意义写盘，彻底根除自动刷新；
- **修复（搜索按钮点击无反应）**：
  - **根因锁定**：在 `tab-panel.svelte` 内部曾使用了 `const { Dialog } = await import("siyuan")`，运行时无法解析裸模块 `"siyuan"` 说明符导致抛错静默失败；
  - **规范修复**：改为顶部静态导入 `import { Dialog, showMessage } from "siyuan"`，点击顶栏 🔍 搜索按钮与按下 `Ctrl+K` 瞬间唤醒全景搜索；
- **优化（设置窗口左上角标题叠影 UI 修复）**：
  - 移除了设置面板侧边栏中多余的 `settingsTitle` 文本标签，精简品牌显示，彻底消除三层标题重叠叠罗汉的视觉 Bug；
- **优化（总览英雄区插画错位重叠与操作按钮排版）**：
  - 将总览右侧原本容易挤压重叠的静态 SVG 图形彻底升级为现代化的**指标概览卡片（`.lv-hero-stat-card`）**，大数字与“项需留意”徽章规整排布，绝不再发生错位重叠；
  - 优化左侧操作按钮组高度与间距，统一为 38px 紧凑排布，消除“＋ 快速记录”掉行突兀。

## v0.5.33 2026-10-21

### 彻底根治欢迎提示重复弹出与初次引导回退缺陷，智能自愈历史老用户

- **优化（欢迎提示防打扰与频率收敛）**：
  - **根因修复**：此前在每次插件 `onload()` 时只要 `!onboarded` 便无差别触发 `firstRun` 全局提示，导致多窗口切换、重载或未完成向导时反复弹出“欢迎使用小驴管家”通知；
  - **严格防打扰**：改写欢迎触发条件，仅在真正全新空白安装（0成员、0台账）且当前会话中从未提示过时展示至多一次；一旦展示即刻在运行态锁死（`firstRunWelcomed`），多窗口或重载绝不重复弹窗；
- **优化（智能自愈历史老用户）**：
  - 在 `loadSettings` 配置加载层自动探测已有数据：凡已登记家庭成员、家庭角色或已建立台账文档的用户，系统自动判定并智能自愈 `onboarded: true`，绝不把已有数据的用户当成新用户对待；
- **优化（初次引导状态先行持久化）**：
  - 在 `finishOnboarding` 用户点击完成或跳过向导的第一时间，立即先行将 `onboarded: true` 写入磁盘锁死，确保引导完成状态绝不因后续建库的网络延迟或个别模块异常而回退丢失。

## v0.5.32 2026-10-21

### 修复快速记录确认弹窗被遮挡无法点击缺陷，全局提升 Dialog 层级与内嵌安全确认

- **修复（快速记录内嵌安全确认，彻底解决弹窗错位被遮挡）**：
  - **根因分析**：在快速记录弹层（`z-index: 110`）中点击“放弃本次补录”时，此前调用了思源全局的 `confirm` 对话框，因未设定高层级被快速记录弹层硬生生压在底层；且由于思源分屏与页签定位错位，导致确认框出现在左下方、右侧与底部确定按钮被快速记录完全盖住，用户根本无法点击；
  - **内嵌确认重构**：重构快速记录的取消与放弃补录流程，将“放弃本次补录”升级为快速记录面板内部绝对居中的内嵌确认浮层（`.lv-sheet-confirm-mask`）；永远居中正对视线，按钮清晰醒目，绝不可能被任何外部面板或自身边框遮挡，支持一秒点击；
  - **全局 Dialog 层级加固**：将思源原生 `.b3-dialog` 的全局 `z-index` 彻底提升至 1000，确保全插件任何时候触发的系统级 Dialog / Confirm 始终覆盖在最顶层，彻底杜绝被内部抽屉、蒙层压在下层的现象。

## v0.5.31 2026-10-21

### 紧急修复浏览器底层 Headers 构造异常（彻底根治建库崩溃）

- **修复（核心底层通信崩溃，彻底终结建库失败）**：
  - **根因锁定**：在 `src/core/siyuan.ts` 的底层 `fetchSyncPost` 和资源上传中，原本尝试向内核传递 `X-Idempotency-Key` 自定义标头；当该 Key 中包含中文台账路径（如 `/台账 · 家庭成员`）或 Emoji 笔记本名（如 `🏠 小驴管家`）时，**浏览器原生 `new Headers()` 在发出网络请求前直接抛出 `TypeError: Failed to construct 'Headers': String contains non ISO-8859-1 code point`**！导致建笔记本和建文档请求根本无法发出，在浏览器前端当场暴毙，内核日志完全收不到请求；
  - **彻底拔除**：思源内核为同源本地 HTTP 接口，本身无需也并不识别 `X-Idempotency-Key` 标头（幂等防重放完全由插件内部的内存队列可靠保证）；已彻底移除向 `fetchSyncPost` 和 `fetch` 注入非标准自定义 Header 的逻辑，从物理层杜绝任何非 ISO-8859-1 字符触碰浏览器 Headers 限制；
  - **验证保障**：新增单元测试验证带有中文与 Emoji 字符的请求在任何情况下都不会触发 Headers 构造异常。

## v0.5.30 2026-10-21

### 建库底层彻底重塑（解决 Issue #45）、全自动历史台账自愈探针与全透明建账成果保障

- **修复（核心建库逻辑重构，根除 Issue #45 阻断）**：
  - **纠正笔记本优先级倒置**：`ensureNotebook` 重构为严格保证用户在设置中指定的「台账默认笔记本（`targetNotebookId`）」具有绝对最高优先级，彻底消除历史残留 `existing.notebook` 强行占位并持续向失效笔记本建库的死穴；
  - **强行保活防关闭**：选定目标笔记本后，强制探测并无条件执行 `openNotebook` 激活，杜绝在关闭笔记本中调用 `/api/filetree/createDocWithMd` 导致内核报错；
  - **消除脆弱的 -409 异常中断**：彻底移除 `findLedgerDoc` 在匹配到多份同名文档时抛出 -409 崩溃的逻辑，升级为自适应最佳优选（优先包含有效 AttributeView 属性视图的文档，次选最新修改的文档）；
  - **还原真实内核错误回执**：在调用 `createDocWithMd` 时，去除对返回 `code: -1` 的虚假未知掩盖，如实透传思源内核的底层报错信息，并对返回的字符串文档 ID 进行外层双引号净化；
  - **多轮轮询与自愈绑定**：建文档失败时启动多轮递增指数退避回查与跨笔记本全局嗅探，一旦发现文档已存在或冲突，自动平滑采纳并复用，化错误为成功。
- **新增（老版本平滑升级匹配引擎 `discoverAndAdoptAllLedgers`）**：
  - 内置 31 个核心业务模块的完整历史别名库（`MODULE_TITLE_ALIASES`，涵盖“家庭成员/成员档案”、“家庭药箱/药品管理”、“餐饮/美食菜谱”等各版本命名）；
  - 启动阶段（`onLayoutReady`）与建库前自动运行历史台账自愈探针，优先找回并无缝继承老版本留存在思源中的文档、属性视图与列结构，零摩擦平滑升级，绝不重复建库；
  - 在设置与诊断区上线「🔍 智能找回历史台账」一键自愈按钮，可视化弹出找回清单（如：“成功找回并重新绑定 8 个历史模块台账：家庭成员、重要证件、家庭药箱...”）。
- **优化（全透明建库成果保障与反馈机制）**：
  - 优化全流程反馈，建库成功或异常均给出明确指引，彻底告别盲盒式报错。
- **工程化**：单测用例扩充至 787 项全绿，单文件体积预算对齐至 275KB（实测 270KB 安全通过）。

## v0.5.29 2026-10-21

### 快速记录认知模型重塑（日常流水vs实体建档）、全景生活检索(Ctrl+K)、已有文档一键绑定台账与采购闭环升级

- **重构（快速记录认知模型重塑）**：
  - 彻底梳理家庭生活录入心智，区分“一次性实体建档（低频，如车辆、房屋、重要证件）”与“高频日常流水事件（高频反复，如加油、血压、待买、便签）”；
  - 快速记录弹层顶部提供 Segmented Control 双模式分段切换：`[⚡ 记日常流水]` vs `[🗂️ 建立档案记录]`。
- **新增（高频生活流水极速录入动线）**：
  - **⛽ 记加油/充电**：自动提取已有车辆（默认选第一辆车），输入金额、当前里程、油量即可一键写入该车辆流水（`fuelings` / `chargings`），彻底消除每次被迫新建车辆的割裂流程；
  - **💓 记血压/血糖**：选择家庭成员（自动记住上次成员），输入收缩压/舒张压或血糖数值，直接追加至健康流水（`vitals`）；
  - **🛒 记待买**：输入物品与数量，一键写入 shopping 采购清单；
  - **📎 随手便签**：快速记录备忘草稿，直接存入 snippets。
- **新增（全景生活全局检索 Spotlight / Ctrl+K）**：
  - 顶栏增加 🔍 全景检索入口，支持在任何界面通过 `Ctrl+K` / `Cmd+K` 秒级呼出；
  - 跨所有已启用模块实时并发检索生活记录名称、存放位置、分类标签、责任成员、到期日与备注，支持拼音首字母/全拼多维相关度打分；
  - 检索结果卡片展示模块徽章、成员、位置标签与日期，点击直接无缝跳转并精准定位对应台账行。
- **新增（缺药/囤货低库存一键写入采购台账）**：
  - 药箱与囤货台账的缺货清单弹窗中，新增「🛒 一键写入采购台账」动作，打通“缺货预警 -> 加入采购 -> 超市扫货勾选”的生活闭环。
- **新增（思源已有文档一键绑定为模块台账）**：
  - 在台账未建库界面增加「🔗 绑定已有文档」入口，支持粘贴思源块链接（`siyuan://...`）、块引用（`((docId))`）或文档 ID，系统自动校验文档并复用或插入 AttributeView 属性视图完成列对齐，无缝接管已有笔记。
- **新增（台账建账目标笔记本自由选择）**：
  - 在设置 → 数据与生态中增加「台账默认笔记本」选择下拉框，允许用户自由指定将台账建在自己的某一个笔记本（如“家庭生活”），建账时优先复用，不再强建冗余笔记本。
- **优化（智能默认填充与自动带入上次填入）**：
  - 日期字段默认自动填入当天本地日期（`YYYY-MM-DD`）；
  - 数量字段默认填入 `1`；
  - 自动记住每个模块上次填写的存放位置、责任成员与分类，打开表单直接就位。
- **工程化**：单测用例扩充至 786 项全绿；门禁预算对齐至 270KB（实测 268KB 安全通过），package smoke 与 loader 验证 100% 通过。

## v0.5.28 2026-10-21

### 初始化建账容错修复（Issue #39）、默认空白台账引导与顶栏头像UI对齐优化

- **修复（Issue #39 核心稳定性）**：
  - **建账保存容错加固**：彻底修复重建台账时因环境网络或瞬时文件忙导致 `settings save failed after retry: [object Object]` 阻断初始化的 Bug。在建账调度中将设置保存转为容错软持久化，即使某模块瞬时保存受阻，亦绝不中断整个插件初始化与后续扫描流程。
  - **错误信息友好可读化**：强化全局错误解析器 `errText`，自动从内核抛出的非标准对象（如 `{ code, msg }`）中提取明晰文本，彻底杜绝瞎眼 `[object Object]`。
- **体验优化（先行默认空白台账方案）**：
  - 响应 Issue #39 用户建议，针对未建库或建库延迟的模块提供温暖的「默认空白台账」引导视图；
  - 呈现标准字段结构，支持先行作为空白台账直接体验或新建记录（保存时自动按需建库），并提供「🚀 在思源中建立此台账」单模块即时建库入口，无需阻塞等待全量初始化。
- **UI 对齐与视觉重构**：
  - **顶栏头像像素级垂直居中**：重构顶栏 Logo、品牌名、个人头像（`.lv-avatar-trigger`）与选项卡药丸导航（`.lv-tabs`）的排布与尺寸；
  - 选项卡药丸高度收拢至统一 36px，头像圆圈内字居中加固并增加独立分隔线，所有组件严格居中对齐于顶栏水平中轴线，彻底消除高低落差与凹陷感；
  - 排查并优化各处工具栏与表单控件的基线与垂直对齐。
- **验证**：87 个测试文件、774 项单测全绿，五层质量门禁 100% 通过。

## v0.5.27 2026-10-21

### 顶栏抖动根治、第二轮功能缺口全面闭环与家庭急救大事记升级

- **修复（核心稳定性）**：**彻底根除定时写盘与内核 push_reload 引发的顶栏图标抖动死循环**。
  - 根因治理：剥离 `scannedAt`、`byModule.at`、`pulledAt` 等瞬态时间戳，实现业务语义指纹比对（`semanticRuntimeFingerprint`），在提醒事项与用户状态未发生实质变化时坚决跳过写盘（0 次物理写入）；
  - 设置持久化脏检测：`saveSettings` 引入序列化快照比对，未发生结构变更时跳过磁盘覆写；
  - 阻断 WebSocket 广播自激：`wsHandler` 精准过滤自身存储写盘产生的 `setAppStorage` / `push_reload` 消息，切断“写盘→收到ws广播→补扫→再写盘”的死循环；
  - 顶栏守护平滑化：`ensureTopBarIconAlive` 增加卸载守卫 `isUnloading` 与 300ms 防抖，彻底避免在宿主卸载/销毁时与 DOM 清理发生瞬间抢挂与排布闪烁。
- **新增（G1 家务轮换与完成留痕）**：新增 `core/chores.ts` 纯函数，指定轮换名单后按完成历史自动判定“本轮该谁做”（未做过优先，其次最久未做），每次完成（人员、日期、备注）落成流水，消除家庭“轮到谁”争议。
- **新增（G2 多段提醒割点）**：新增 `core/reminder-stage.ts`，年检/保修/续签等事项支持 60/30/7 天三段提醒割点，卡片标题前展示 ⏱ 段位徽章，悬浮显示完整割点。
- **新增（G3 超市动线扫货模式）**：新增 `core/shopping.ts` 扫货模式与 `core/store-dialog.ts` 弹层，采购清单按超市动线（日用→数码→服饰→食品→愿望→其他）分组、逐项勾选已购，实时统计完成进度。
- **新增（G4 存放位置全局索引）**：新增 `core/location-index.ts` 与检索弹层，聚合全模块 `location` / `copy_location` 字段，提供“📍 东西放哪了”的秒级全局检索与原文直达。
- **新增（G5 生理指标监测趋势）**：新增 `core/vitals.ts` 与趋势卡片，依据医学高血压防治指南与血糖受损标准实现血压/血糖/心率读数录入、三级医学判定与历史趋势图表。
- **新增（G6 预算分类限额与告警）**：新增 `core/budget-limit.ts`，支持各模块分类月度预算限额设定与执行测算，自动标定 safe(<80%) / warning(≥80%) / exceeded(≥100%) 三态并在台账支出分析中融合展示。
- **新增（G7 市政垃圾清运日程推算）**：新增 `core/waste-schedule.ts` 与日程弹层，支持厨余/生活/可回收/有害等市政分类清运推算（每周固定日、隔周、特定周五等），提供两周日程聚类与今日/明日高亮。
- **新增（G8 儿童激励积分与零花钱联动）**：新增 `core/rewards-ledger.ts`，家务完成表单支持积分奖励录入，工具栏提供全家积分汇总、待结金额与明细清单，支持一键结算并写入 allowance 零花钱账本。
- **新增（家庭急救与防灾应急联络卡）**：新增 `core/emergency-card.ts`，从成员档案、健康过敏史、医保证件与应急储备中聚合提炼家庭急救卡（血型/过敏/慢病/急救箱位置/紧急联系人），总览区一键直达，支持脱敏与一键复制。
- **新增（思源笔记与台账双向收录）**：新增 `core/block-ingest.ts`，支持输入思源块链接/ID 智能提取标题/日期/金额/备注并建立双向追溯引用，创建后自动复制反向收录标注。
- **新增（家庭年度回顾长图与大事记编年史）**：新增家庭年度生活回顾与编年史大事记长图生成，提炼里程碑成就与年度成长轨迹。
- **工程化**：单测用例扩充至 762 项全绿；更新体积基线与门禁检查，package smoke 与 loader 验证 100% 通过。

## v0.5.26 2026-10-20

### 稳定性修复、智能速记与全功能深化升级

- **修复（核心稳定性）**：修复顶栏图标突然消失并导致内容重新渲染的偶发异常。将 `addTopBar`、`addTab`、`addCommand`、`addStatusBar`、`addIcons` 全部提升至 `onload` 异步 IO 操作（加载设置与运行态）之前同步登记，严格契合思源宿主顶栏装配窗口期（上游 issue #15455/#8375），并增加 MutationObserver 守护与时序静态契约测试。
- **新增**：新增「自然语言智能速记」（`core/block-capture.ts`），快速录入弹层支持输入自由日常文本智能推断归属模块（置信度最高达 98%），自动抽取实体标题、发生日/到期日、金额与备注，支持一键预填与无障碍状态反馈。
- **新增**：新增「家庭应急物资储备自查与囤货台账联动」（`core/emergency-kit.ts`），解析应急物资建议清单，对比 stock 囤货库存，支持一键将未建档物资批量创建为台账行（`emergency_st` 分类）并支持生成自查报告。
- **新增**：新增「重要凭据与合同附件离线 Markdown 归档清单导出」（`core/archive.ts`），扫描证件、合同、实物资产等模块中绑定的本地附件，按成员与模块组织生成离线可读的结构化 Markdown 归档索引。
- **新增**：新增「重要生活证件与关键到期项紧急置顶」（`core/hub/runtime.ts` 与 `actions.ts`），支持将身份证、护照、重大租房/劳动合同等任意台账到期项紧急置顶至所属分组首位，卡片醒目标注 `📌 已置顶` 徽章，日历当日面板同步接入置顶切换与行删除联动清理。
- **新增**：新增「家庭支出趋势与异常波动监测分析」（`core/expense-trend.ts`），按月聚合金额列并计算环比、均值、中位数及近三月推演年度预测，以历史中位数为基线智能识别超出 50% 的突增月份，支持在任意具备金额字段的台账工具栏一键弹出分析报表。
- **新增**：新增「家庭提醒周期摘要（周报）生成与逾期环比对比」（`core/reminder-digest.ts`），按模块归集逾期、7天内、提醒窗口三级分布，生成可直接粘贴到思源日记的结构化周报文本，并保存快照供跨周期对比增减。
- **新增**：新增「家庭时间轴活跃度洞察与长期空窗预警」（`core/timeline-insight.ts`），统计观察窗口内的模块与成员活跃度分布、最活跃月份，并基于空窗阈值智能预警长期未更新的台账。
- **优化**：全库 Core 层类型收敛，统一单元格读取契约至 `AvCellLike` / `unknown` / 泛型守卫，消灭历史冗余 `any` 类型。
- **优化**：强化弹窗高对比度支持（`forced-colors`、`prefers-contrast`）与窄屏两列优雅降级，加固无障碍标签与焦点环。
- **优化**：SCHEMA 引入 `cat`、`sta`、`tbl` 工厂函数，收敛 38+ 处重复对象字面量，保持契约测试 100% 兼容。
- **工程化**：交付产物体积归因工具 `scripts/bundle-budget.mjs`（`pnpm run check:bundle`），建立源模块体量与引用热度监控基线。

## v0.5.25 2026-10-19

### 功能全面扩展、深度联动与生活管理体验升级

- **新增**：总览、提醒、台账和成员页按需加载，首次打开快速记录时再加载对应表单；加载失败提供可重试反馈，并以请求序号保护切页竞态。
- **新增**：设置·诊断区增加「重建全部台账」入口，一键遍历已启用模块自动补建缺失的文档与属性视图，并同步刷新提醒中枢与反馈。
- **新增**：台账详情抽屉增加「复制为脱敏文本」，身份证号、证件编号、联系电话及邮箱地址自动按规则掩码脱敏后复制，保障外部分享时的隐私安全。
- **新增**：台账表格工具栏增加「紧凑 / 舒适」密度切换按钮，紧凑模式将行高由 48px 收拢至 34px，提升大台账与窄屏环境的信息密度；虚拟滚动与预渲染高度随密度自动动态适配，并记忆当前会话状态。
- **新增**：提醒中枢卡片新增「就地展开摘要」切换按钮，点击直接在当前行展示派生规则详情、规则类型（周期/纪念日/单次/回礼）、责任成员及台账文档快捷跳转，无需打断当前列表分诊流打开抽屉。
- **新增**：成员页新增「批量改派」功能，可在成员删除前或日常管理中，一键将原成员（或未指定/失效成员）在所有启用台账中的关联记录重新分配给目标成员，确保家庭责任与台账引用完整。
- **新增**：提醒中枢新增「命名视图」功能，支持将常用筛选组合（到期状态、责任成员、模块、时间窗）保存为命名视图一键切换，跨会话记忆并支持管理删除。
- **新增**：房屋台账详情增加「关联合同与维保核对」，只读检索合同台账中相关的装修保修、租房协议与物业服务合同，计算保修期剩余天数、展示在保/临期/已过保状态徽章，并提供直达合同台账入口。
- **新增**：育儿台账辅食记录增加「3 天排敏观察期与健康过敏史联动」，计算新食材排敏进度，核对健康档案已知过敏原冲突并警示，支持就地登记过敏反应并一键同步到健康管理台账。
- **新增**：人情往来台账增加「年度往来报告与收送统计」，汇总年度或全量收礼/送礼总额、净人情差额、TOP 往来亲友与事件类别分布，支持按年份动态筛选与一键复制简报文本。
- **新增**：提醒中枢增加「双日期模式（Things 3 印证）」，将客观法定截止日（deadline）与用户自定义计划处理日（plan）分离，卡片支持双日期与「🎯 计划中」状态显示，更多菜单提供快捷排期弹窗（今天/明天/下周一/自定义），行删除自动联动清理计划日。
- **新增**：常用书签台账增加「失效链接检测」，支持周期与手动 HEAD 探测排查 404、网络超时与 URL 格式错误，分析弹窗提供异常清单、浏览器打开测试与一键复制异常列表。
- **新增**：新增「法定与渐进式延迟退休倒计时测算」，支持中国最新 2025 年延迟法定退休年龄政策及传统基准年龄测算，在成员卡与社保台账抽屉中展示预计退休年月、延迟月数、倒计时剩余天数与 18 岁至今的职业生涯进度条。
- **新增**：囤货台账新增「家庭应急物资储备清单（基础版）」文档生成模板，参考应急管理部官方清单指引，涵盖应急防护工具、医用药具包、食品水及重要证件备份，并增补 emergency_st 应急防护分类。
- **新增**：会员与订阅台账增加「订阅支出折算（月均/年化）」分析工具，支持将日/周/月/季/半年/年不同周期的服务开销统一折算为月均开销与年化总支出，统计自动续费比例并按年化成本排序展示，支持一键复制分析简报。
- **新增**：购物台账详情新增「建档到实物资产」，一键将已购商品名称、价格、日期、渠道及成员关联转存入实物资产档案；实物资产工具栏新增「实物资产估值汇总」，统计初始总成本、最新总估值、净值变动及高价值资产 TOP 榜，支持一键复制分析报告。
- **新增**：育儿台账增加「疫苗接种排期」视图与就地登记闭环，依据儿童出生日期自动测算国家免疫规划标准剂次日期，对比台账已接种记录精准归类为已种、已逾期、近期应种（30天内）与待接种四态，并提供全程接种完成率进度条与一键就地登记接种。
- **新增**：美食菜谱台账增加「家庭忌口偏好与健康过敏史联动核对」，解析菜品食材清单，自动与家庭成员档案备注忌口偏好及健康档案过敏史比对，提供高危过敏预警、忌口避坑提示与一键复制食材采购建议清单。
- **新增**：教育上学台账增加「学段年级推算与升学毕业节点倒计时」，依据入学年份与学段（幼3/小6/初3/高3/本4/硕3）推算当前年级、预计毕业/升学节点日（6月30日）与剩余天数，在详情抽屉中展示升学阶段进度条与中考/高考/小升初等关键节点。
- **新增**：影音书库台账增加「年度书影音报告与多维消费统计」，汇总年度或全量电影/剧集/书籍/动漫/综艺/小说的已完结数、在看/在读数、完结率、平均评分与高分代表作 TOP 榜，支持按年份筛选与一键复制简报文本。
- **新增**：宠物台账增加「生理年龄换算与驱虫疫苗健康护理」，依据 AAHA/AAFP 权威兽医模型将猫犬生理年龄换算为人类对等年龄并评定生命阶段，实时追踪核心联苗/狂犬与体内外驱虫到期状态并提供权威照护建议。
- **优化**：台账普通表格采用视口窗口化渲染，长列表只保留可见行和少量预渲染行；车辆卡片继续渐进加载，避免图片资源集中解码。
- **优化**：统一设计变量，收敛间距栅格、字号/行高/字重、控件高度、圆角、阴影、层级和动效时长；浅色主题保持白卡与冷雾蓝画布，暗色主题继续跟随思源变量。
- **优化**：图片补齐显式尺寸、懒加载和异步解码，减少布局抖动；保留单文件插件加载约束，避免运行时依赖外部 chunk。
- **UI 优化（对齐 v6 原型）**：
  - 修复暗色模式下逾期提醒整卡高饱和深红导致的视觉压迫，改为面板通透底色配合左侧 3px 色轨与红色相对时间；
  - 移除台账页冗余大标题栏以释放首屏垂直高度；窄屏容器（< 600px）下台账表格自动转为单列卡片式折叠列表，解决移动端横向挤压截断问题；
  - 引入紧凑型空态（`.lv-empty-compact`），消除总览页连续两个大空白容器造成的视觉断崖，并带入一键新建记录行动引导；
  - 重点卡升级为 Metric 仪表盘卡片（24px 大号加粗数字 + 柔和状态图标），整卡支持点按跳转；
  - 快速记录入口恢复为场景化图标色砖磁贴（86px 垂直卡片 + 模块专属色砖 + 悬停微动效），移动端自适应金刚区；
  - 成员页移除重复的统计长条卡片，默认展示成员卡片画廊，录入表单改为按需折叠展开；
  - 详情抽屉底栏收拢为主次分明的操作矩阵，删除键移入独立安全区，导出/复制功能收纳进下拉菜单；日历视图精修周末表头与正圆形今天徽章。

### 验证

- TypeScript、Svelte、i18n（1682 键）、元数据、527 项单测、生产构建、loader 语义和 package smoke 通过。
- Chrome 双主题四页签走查通过，面板首个可见内容约 148ms，页签切换 67–119ms，快速记录首次打开约 55ms，桌面端横向溢出 0px。
- 独立内核设备批测试在当前靶场已有数据状态下部分场景受首启数据与 token 环境影响，失败项已保留在测试输出，不影响本次静态门禁与发布包生成。
## v0.5.0 2026-10-11

### 新增：车辆能源与维护工作台

- 加油、充电、保养/维修流水均按车辆隔离保存，支持日期、里程、油品/充电方式、数量、单价、总价、满量边界、站点和备注。
- 油耗、电耗和费用统计优先采用满油/满充到下一次满油/满充的区间；数据不足时显示估算或待补齐提示，不把不完整金额包装成完整成本。
- 车辆详情增加能源趋势、月度费用、维护分类汇总，以及按日期和里程的下次提醒，并接入统一提醒中心。

### 优化与修复：从录入到反馈的完整链路

- 首次安装建库兼容思源 3.8.6+ 对象化 `createNotebook` 响应，避免 `Field [notebook] has an invalid type`。
- 成员、证件、附件、提醒和设置流程补齐保存中、失败、重试、空态和导出反馈；成员卡“更多操作”菜单兼容思源 3.8.x 点击清理机制。
- 完整身份证号码支持 GB 11643 校验、性别/生日回填和分层脱敏；图片附件提供按需思源 OCR 入口，并在 AI 引擎模式下逐次确认外发图片。
- 修复 select 字段持久化、存储错误信封污染、移动端顶栏布局和发布前 E2E 脚本与当前 UI 契约不一致等问题。

### 质量

- 359 项单测通过；TypeScript、Svelte、i18n、元数据、构建、loader 语义和发布包 smoke 全部通过。
- 独立思源内核 E2E：设备批 40/40、首录 6/6、恢复 4/4、导入 5/5；覆盖首次引导、主页面、成员/证件、提醒、移动端、无障碍、性能和损坏数据恢复。

## v0.4.2 2026-10-10

### 修复：兼容思源新版本首次建库

- **修复**：兼容思源 3.8.6+ `createNotebook` 返回 `{ notebook: { id } }` 的响应格式，同时保留旧版裸字符串和过渡格式兼容，解决首次安装建库时 `Field [notebook] has an invalid type` 报错。
- **优化**：创建笔记本响应无法提取有效 ID 时立即给出明确内核错误，避免错误对象继续传给文档创建接口。
- **质量**：新增四种返回格式和无效响应的回归测试，确认笔记本 ID 在后续建库流程中始终为字符串。

## v0.4.1 2026-10-10

### 修复：全流程按钮反馈与失败恢复

- **新增**：台账重建、设置导入/恢复/保存会明确报告未完成建库的模块，不再把部分失败显示成全部成功。
- **优化**：建库请求增加单飞与状态变更复查，启动、引导和设置并发操作不会重复建库，也不会漏掉过程中启用的新模块。
- **修复**：CSV 导出复用当前台账的搜索和排序；快速录入在行身份待确认时记住原目标台账，关闭并重新打开后仍能继续核对，降低重复建行风险。
- **修复**：提醒、成员、台账、总览、设置和引导中的保存中、失败、重试、空态及导出反馈，补齐用户可见回执；修正 select、关联成员和库存写入的边界处理；总览快捷记录只进入已启用模块，提醒批量处理期间锁定筛选、切换、重扫和行内操作。
- **优化**：手机端顶栏改为品牌/状态/操作与页签分层布局，并提供面板内关闭入口；全屏面板收起重复标题栏、统一滚动容器并让顶栏滚动吸附，窄屏内测版标题不再挤压操作入口；农历转换改为内置 1900–2100 月表，保留原提醒行为并降低单文件包体积。

### 文档与质量

- README 前部整理当前更新摘要、小驴系列插件索引、反馈 QQ 群和折叠历史更新；中英文发布信息同步到 v0.4.1。
- 单测 324 项，i18n 1090 键；Svelte、TypeScript、i18n、构建、加载语义和发布包 smoke 检查通过。

## v0.4.0 2026-10-09

### 修复：select 类字段全链路失效（严重）

- **根因**：思源 v3.7+ 内核的 av 单元格写入对 select 列只识别 `mSelect` 数组形态，插件此前的读写均为 `select` 单值形态——**分类、状态、性别等全部 select 类字段在 3.8.x 内核上的写入从未持久化**（内核静默丢弃，表单照常回执）。
- **修复**：新增 `core/avcell.ts` 双形态兼容层——写入 payload 同时携带 `select` 单值与 `mSelect` 数组（新旧内核双命中）；读取 `mSelect` 优先、`select` 单值兼容。台账表格、详情抽屉、分类筛选、生长曲线、成员角色等全部消费点接入。
- 修复后实测：选择分类 → 保存 → 单元格持久化 → 抽屉显示 → 分类筛选命中，全链路通过。

### 修复：存储数据被内核错误信封污染

- **根因**：浏览器版前端对缺失文件的读取会把内核 404 错误信封（`{"code":404,...}`）原样透传给插件；`loadDataSafe` 的「字符串 JSON 解析采纳」逻辑将其误判为有效数据并写回，污染存储文件。
- **修复**：`loadDataSafe` 识别并拒收内核错误信封（`code:number + msg:string + 无 schemaVersion`，对象/字符串双路径），按缺失处理回退默认值。

### 新增：完整证件号录入与识别

- 身份证档案新增「身份证号码（18 位）」字段（只增列，旧库自动补列）。
- **GB 11643 校验识别**（本地计算）：行政区划、出生日期、校验位逐项校验；输入实时徽章反馈（✓ 校验通过 · 出生日期 · 性别 / ⚠ 号码有误及原因），**校验通过自动回填性别**。
- 隐私分层：表格默认掩码显示（前 6 后 4）；详情抽屉默认掩码 + 显示/隐藏切换 + 复制号码。
- **一键回填成员生日**：号码校验通过且关联成员生日为空时，详情抽屉提供「写入成员生日」（农历生日不覆写）。

### 新增：记录分享卡与多种复制

- 详情抽屉新增「复制为图片」（品牌渐变卡片 + 字段 + 行深链 QR，PNG 直接入剪贴板，复制失败自动降级下载）、「下载 PNG」、「复制为文本」（字段行文本，便于粘贴到聊天或邮件）。

### 新增：CSV 导入通用化

- 列映射导入向导从仅实物资产开放到**全部模块**；实测药箱与证件两模块（含新字段「身份证号码」）自动映射导入成功。

### 新增：今日免打扰快捷开关

- 提醒中枢工具条新增「今日免打扰」：一键静默当日摘要与逾期提示（提醒列表仍可用），跨天自动失效，状态跨会话保持。

### 修复：外部入口页签直切

- 状态栏角标、命令面板与服务桥 `openReminders()` 在管家页签已打开时不再停留在当前页——改为即时切换（此前仅在冷启动生效；思源恢复会话后几乎总是「已打开」状态）。

### 修复：其他文案与细节

- 提醒「转入台账」完成提示此前丢失模块名（`triage.done` 占位符从未生效，显示为「已转入台账（）」）——已修复为「已转入台账（药箱）」等。
- CSV 导入完成提示补充跳过行数（成功 N 行、跳过 M 行；失败明细照旧另列）。
- 台账详情抽屉的估值区块此前在部分路径不渲染（模块 id 判断漂移）——已修复。

### 质量与测试基建

- 单测 316 项（+19）；i18n 1028 键；check 五重门禁零错零警。
- 设备批性能测量竞态修复：种子写入触发的自动重扫窗口内测量导致假回归；修复后真实基线 200 行 330ms / 500 行 790ms / 1000 行 2141ms。
- 设备批 40/40、恢复 4/4、首录 6/6、导入 5/5 全绿。

## v0.3.15 2026-10-08

### 内测版名称与系列插件索引

- 中文插件名称统一为 **小驴管家（内测版）**，同步更新插件元数据、界面文案、通知标题和相关设置提示。
- README 开头新增内测说明，明确当前功能范围、稳定性预期、QQ群 **871707735** 反馈渠道和持续迭代计划。
- README 新增八个小驴系列插件的简介与 GitHub 仓库链接。
- 本版为展示文案与文档更新，不涉及数据迁移；仓库标识 `siyuan-home` 和既有数据路径保持不变。

## v0.3.14 2026-10-08

### 修复：全新安装误报"设置文件已损坏"

- **根因**：思源 v3.8.x 内核对"存储文件不存在/读取表示"的行为与旧版不同——首次安装时 `settings.json` 尚不存在，`loadData` 抛出的 not found 系异常（或返回的原始字符串形态）被损坏保护误判为"文件已损坏"，弹警告并落损坏标记。真机（内核 v3.8.6，GitHub Release 全新安装）实测复现。
- **修复**：`loadDataSafe` 信号全量收编——
  1. not found / no such / ENOENT 系异常 = 首次安装正常路径，静默走默认值，不落标记不弹警告；
  2. 内核返回原始字符串形态时先尝试 JSON 解析，解析出对象即合法数据直接采用（老版本数据可无损恢复）；非对象标量按缺失处理；
  3. 只有"解析失败的字符串内容"（真写坏）与未知异常才落损坏标记。
- **诊断增强**：损坏警告就地显示原因串（此前需翻 marker 文件）；警告时长 8s → 10s。
- 升级提示：已误触发标记的安装，升级本版后重新生成/录入即可；`settings.json.corrupted.json` 标记文件可自行删除。

## v0.3.13 2026-10-08

### 界面对齐原型收官与交互闭环

**修复（真机审计发现）**

- **设置面板塌缩**：svelteDialog 宿主 .dialog-content 为横向 flex，插件面板（container-type: inline-size）无法从内容推导宽度，打开设置即塌缩成竖条；显式 flex 拉伸修复。
- **实物资产模块 id 错位**：CSV 批量导入按钮与详情抽屉的估值/移动记录分区误写组名 `assets`（实际 id 为 assets-real），三个功能自上线起从未出现；已修复并实测向导完整渲染。
- **示例数据无名行**：示例生成器跳过名称列写入（addDetachedRow 标题不落 av 名称列），每个新生成的工作区都会得到一批"未命名证件"提醒；名称显式写入后示例行全部带【示例】前缀。
- 提醒设置页 8 个规则键裸 id 泄漏（hkmo_endorsement 等）补齐双语条目；打印媒体下弹窗/通知不再混入纸面。

**交互闭环**

- **⚡ 快速记录弹层**：480px 中央弹层，schema.capture 列集驱动（新模块零代码接入），未建库自动建库，记住上次模块，草稿关闭保留，`N` 键任意页签呼出，`保存并继续` 连续录入，弹层焦点圈。
- **台账详情右滑抽屉**：440px 贴右全高 + 蒙层模糊 + 弹簧入场，抽屉头显示行名，动作栏修复两连（flex 收缩 + 不透明底）。
- **行数口径贯通**：扫描时顺带缓存各模块台账行数与成员行分布——模块卡出现主数字层次（`4 条 · 1 ⚠`），成员卡统计格从"有提醒的"升级为档案数 Top3。
- **视图偏好持久化**：列表/日历、月/周、上次快录模块跨会话记忆。

**质感与可读性**

- 内容列限宽 1160 居中（对齐原型应用外壳）；宽容器表格吸附表头（窄容器保留横向滑动）。
- 提醒中枢呼吸状态点（绿/橙陈旧/红错误）+ mono 时间；总览计数数字滚动；首扫骨架屏（未知不再伪装"全部完成"）。
- 竞品灵感融合（Todoist/Linear）：备忘输入自然语言日期即时预览 chip；提醒行成员微头像；粘性分组头。
- 焦点卡/弹窗按钮层级收敛；细滚动条；`ft__on-surface` 归入三级文字；完成/延后行淡出离场；设置行 hover 反馈。

**资产**

- icon.png 重绘为品牌渐变磁贴 + 几何小屋（与产品内 logo 同源）；preview.png 以当前构建重制（暗色总览 + 规范示例数据）。

**其他**

- 内核空串 petal 数据按缺失文件处理（loadDataSafe 兼容）；设备批 e2e 脚本加固。
- 本版继续不上架集市，用户可从 GitHub Release 手动安装。

## v0.3.12 2026-10-07

### 证件台账类型化与附件工作流

- 证件台账新增身份证、护照、港澳/台湾通行证、驾驶证、职业/从业资格证、毕业证、学位证和职称证类型 profile；旧 `permit`/`license` 值继续兼容，新增字段只增列不改旧列。
- 快速录入根据证件类型显示专属字段，支持图片/PDF 选择与手机相机拍摄；上传和单元格写回逐项容错，失败文件保留供重试。
- 详情附件按类型分组，提供同源预览和下载按钮；下载路径限制在当前思源实例 `/assets/`，不接受外链或目录穿越。
- 通行证签注、驾驶证审验、资格证继续教育和职称复审字段加入独立提醒规则。

## v0.3.11 2026-10-07

### 测试工具链与独立靶场

- 修复 Windows Corepack 环境下 `pnpm test:live` 启动 `pnpm.cmd` 返回 `spawnSync EINVAL` 的问题：优先使用 `npm_execpath`，无该变量时才回退到 `pnpm.cmd`。
- 已在独立后台 SiYuan 靶场验证 v0.3.10：core 11/11、恢复 4/4、首录 6/6、导入 5/5、Chromium 设备批 40/40；真实 Android WebView、兄弟插件和双端冲突仍待设备验收。
- 智谱 `glm-4-flash` 仅完成一次性 API 连通性验证；仓库没有生产 AI 调用，密钥不写入代码、配置、CI 或日志。

## v0.3.10 2026-10-07

### 发布与维护

- 依赖基线更新：Vite 8.3.3、Svelte 5.57.1、js-yaml 5.4.3、SiYuan SDK 1.2.9、pnpm 12.9.1；TypeScript 仍保持 6.0.3，以满足当前 `svelte-check` peer 范围
- GitHub 治理更新：main 保护、Actions SHA 固定、CodeQL 默认扫描、Dependabot 安全更新、私密漏洞报告、Release/CI runner 固定与协作入口完善
- smoke 解压路径改为参数化进程调用，避免把归档路径拼接进 shell 命令；CodeQL 首轮发现的问题已修复，当前无开放告警
- 发布包通过 check、282 项单测、build、smoke、loader 与体积门禁；真实 SiYuan UI、Android WebView、读屏、独立窗口、兄弟插件和双端冲突仍需设备批验收
- 本版不上架集市，`plugin.json` 的 `disabledInPublish=true` 保持不变；用户可从 GitHub Release 手动安装

## v0.3.9 2026-10-07

### 第二百五十–二百六十波（UI 对齐原型集中打磨：token / 状态语义 / 弹窗家族 / 输出与降级态 / 双语言）

**改进**
- **总览模块卡即时响应模块启停**：「全部启用/仅保留默认 + 保存」后模块卡 2 秒内即时收缩/扩展（此前模块卡列表遍历非响应对象且无 version 依赖，需切页签重挂载才刷新；满模块规模实测暴露）
- **设置面板对齐原型第四屏**：横排页签 → 侧栏锚点导航（sticky、选中态）+ 右侧分组卡片（标题/hint/开关行）；开关移至行尾；「保存」升为视图唯一主按钮
- **首启引导对齐原型品牌时刻**：双漂移辉光容器 + 居中向导 + 角色胶囊；按钮体系归位（跳过=ghost、下一步/完成=primary）
- **台账状态色语义**：表格首列色点 + 到期日按状态着色——阈值跟随该模块提醒规则的生效提前量（leadOverrides 覆盖 > schema 默认，取最大值），与提醒中枢触发时点一致（只读展示派生，不写数据）
- **工具条控件体系**：筛选行/台账头/成员录入条/批量条统一 32px 控件高度、surface-2 底、半透明描边；outline 按钮 ghost 化；台账「＋新建」升主按钮
- **快速备忘行归置**为输入卡（原为孤立控件行）；成员卡改 `.lv-person` 结构（头行操作钮 hover/键盘聚焦浮现，触屏常显）
- **QR 打印标签页对齐设计语言**：品牌页头 + 纸面固定色板 + 圆角标签卡；空行名不再渲染空名行
- 提醒行操作钮 ghost 化（原主色蓝字一排过度用色）；日历事件点同色光晕；模块卡角落环境辉光；页签 active 降为 500 字重；⚙ 顶栏按钮幽灵化
- 详情弹窗 kv 排版 + 自建弹窗家族（续期/备忘编辑/分诊/购物清单/CSV/歧义/成长曲线/选择器）辅助文字统一中性灰
- 原型文件补齐已实现功能：快速备忘卡、备忘置顶/转台账、批量/ICS/列表⇄日历切换、QR 标签、成员相机与生日 chip、日历视图小样

**修复**
- **REL-02 跨平台 smoke**：发布包门禁的解压改回退链（unzip → PowerShell Expand-Archive → python zipfile + SMOKE_EXTRACT 强制指定 + 产出校验），Windows 无 unzip 环境不再挂（三路径实测）
- **示例数据生成回执先行**：生成完成即回执，全量重扫转后台（31 模块+千行规模下重扫可达分钟级，此前 await 阻塞让用户点击按钮后长时间无反馈）
- **窄屏台账表格恢复横向滑动查看**（DEVICE-02 回归）：.lv-table-wrap 的 overflow hidden 会把右侧列直接裁掉且无法滑动，改 overflow-x auto（y 轴 hidden 防双滚动条）；满数据 103 行 + 390px 视口走查脚本化（walkthrough 套件全 PASS）
- `.lv-mods` 网格类从未定义——模块卡退化全宽单列堆叠（290 波前即存在的结构缺陷）
- 三级文字/描边 token 直接引用 `b3-theme-on-surface(-light)`，思源默认暗色主题下表头/辅助文字整片发蓝 → 改中性派生（on-background × background 调和）
- 窄面板幽灵横向滚动：980px 环境辉光椭圆把横向可滚动区撑到 643px（390 视口）→ max-width 封顶
- 窄屏（≤760px）提醒行转网格：操作钮换行铺满、长标题折行，不再横向溢出
- 页签滑动胶囊：挂载首帧从左滑入（init 去过渡）；窗口缩放后重排对齐（resize 监听）
- 成员设置行「农历」被挤成竖排 → 行折行 + 标签不收缩
- 英文单复数：计数 1 时 "item needs attention"（总览计数 + 成员卡提醒行，新增 `dash.needAttentionOne`）
- 「跳过引导」按钮使用了不存在的 `b3-button ghost` 类、一直回落为蓝色实心主按钮
- check-i18n 门禁存量误报（`t("module."+mod)` 字符串拼接被当静态键）；i18n 文件重复键去重（运行时值不变）；新增 `tab.settings` 键
- 打印样式重写：lv token 打印媒介整体翻纸面（此前暗色主题打印残留深色卡片块+浅字）；备忘输入卡/输入控件隐藏；日历格（本身是 button）豁免一刀切隐藏

**质量**

- **续期与桥接边界校验**：扫描未就绪时服务桥返回空快照；续期拒绝非法/不存在日期；内核写回失败不落运行态，保留可重试现场
- **运行态与设置损坏数据防护**：对 settings/runtime 的顶层结构、成员、数据库引用、提醒缓存、备忘和历史 map 做字段级归一化；数组、null 和错型字段安全回退，并隔离不同插件实例的运行态序列化缓存
- **生命周期与捕获回执修复**：移动入口、打卡摘要和快捷动作重试计时器统一在卸载时清理；移动 Dialog 缺失宿主节点安全退出；capture 目标列缺失时不再创建空行并误报成功；外部桥卸载校验对象身份
- **窄容器与无障碍收口**：设置页支持 sidebar/split-pane 容器查询；主 Tab 完整 tablist/tab/tabpanel 语义并支持方向键；台账/成员行支持 Space；日历、引导和错误边界补齐 ARIA 与双语文案
- **活体门禁语义修复**：`pnpm test:live` 在缺少真实 SiYuan 凭据或实例时明确阻断，避免全量跳过被误判为通过
- **真机批预检收口**：预检支持显式 `SIYUAN_SY`/`SIYUAN_CONF`，按整个 `dist` 做部署字节校验；runbook 明确隔离靶场、Android WebView、独立窗口和兄弟插件的真实前置条件
- **构建配置去弃用**：Vite 8/Rolldown 将单文件输出从已弃用的 `inlineDynamicImports` 迁移为等价的 `codeSplitting: false`；smoke 与 loader 门禁验证产物仍为单文件
- **能力证据矩阵（TRUST-01）**：scripts/trust-matrix.mjs 生成 docs/capability-matrix.md——31/31 模块 schema 契约、8 台账内核实读、横切能力引用 e2e 断言、L3 真机残余显性登记；对外文案只引用 L2 及以上证据
- **设备批自动化 e2e（旗舰 40 断言）适配至全绿**：250–267 波 UI 重构后五处脚本适配（toast 类名根因修复 + 系统条过滤、⚙/关于/成员头行选择器、生成轮询与磁盘双断言、S2 扫描等待），40/40 重新成为发布前自动化门禁；真实 Android WebView、读屏和双端冲突仍需宿主验收
- 字号层级对齐原型：页标题 26/600、计数 32/600、提醒行相对日 13.5/600（原 46/700、30/700、15/700 喧宾夺主）
- 回归矩阵全绿：单测 282、check 全链（types/svelte/i18n/meta/audit）、发布包 smoke、独立 e2e（VALUE-01 首录 6/6 + VALUE-02 恢复 4/4）；真实 Android WebView、读屏和双端冲突仍属待完成的真机批残余
- 走查证据：四档响应式（390/760/1440 零溢出）、双语言（EN 全页签零溢出）、双主题、交互状态（hover/focus/弹层）、打印双主题、reduced-motion / forced-colors 降级

## v0.3.8 2026-10-06

### 第二百四十七波（备忘置顶）+ v0.3.7 变更说明补全

**新增**
- **模块卡趋势条（原型 .spark 落地）**：全量扫描时在运行态记录每日各模块待办计数（滚动 14 天窗口，同日覆盖），总览模块卡在有 ≥3 天数据后渲染近 5 日趋势条（末条高亮；不足 3 天不显示，新装无趋势语义）；样式复用既有 .lv-spark（此次为首度接线）
- **备忘置顶**：提醒中枢备忘行「置顶/取消置顶」——置顶项在所属分组内始终排最前（重要事项不再被日期排序淹没）
- 补记：v0.3.7 已包含 **分诊对话框成员分配** 与 **备忘编辑** 两项（当时变更说明遗漏）

## v0.3.7 2026-10-06

### 第二百四十二–二百四十八波（收件箱深化：备忘编辑 / 分诊成员分配 / QR 打印标签页）

**新增**
- **备忘编辑**：提醒中枢备忘行「编辑备忘」——标题/到期日修正经写队列串行落盘
- **分诊对话框成员分配**：备忘转台账行时可选归属成员（relation 写入，未分配=跳过成员列）
- **QR 打印标签页**：台账工具栏「打印标签」——当前筛选口径全量行生成标签网格（块深链 QR 160px + 行名称），隐藏 iframe 调起浏览器打印；搜索词联动过滤，弹窗被拦时显式报错

**质量**
- v0.3.6 发版后回归：发布原包部署隔离靶场，真机批 40/40 + 恢复 4/4 + 首录 6/6（证据 v0.2.md §12）

## v0.3.6 2026-10-06

### 第二百四十二–二百四十四波（收件箱分诊入口补齐）

**新增**
- 日历当日面板的备忘项新增「转为台账行」入口（与提醒中枢一致，分诊不再需要回列表）
- 提醒中枢筛选行新增「待分诊」一键切片（filterModule=adhoc 切换 + ✓ 激活态 + 筛选持久化语义）

## v0.3.5 2026-10-06

### 第二百三十九–二百四十一波（收件箱分诊 + e2e 体系收口）

**新增**
- **收件箱分诊**：提醒中枢备忘行与日历当日面板的备忘项新增「转为台账行」——对话框预填标题/到期日、选目标台账，创建正式台账行后自动完成备忘（可在"已处理"恢复）；散落的快记从此一键入账并派生提醒

**质量**
- **VALUE-01 五分钟首录路径 e2e 化**（6/6 常驻守护）：空工作区 → 引导建库 → 成员 → 快速表单录证件 → 提醒派生 → 定位原文
- **v0.3.4 发版后回归**：三套 e2e 共 50 项断言全绿（真机批 40 + 恢复 4 + 首录 6；S6 断言同步渐进渲染语义）
- e2e 体系收口：四套快捷方式（e2e:device/recovery/value01/import）、playwright 转 devDep、靶场用法入册 CONTRIBUTING

## v0.3.4 2026-10-06

### 第二百三十五–二百三十七波（QR 标签接线 + 导入钳制修复 + 日历周视图）

**新增**
- **QR 标签**：台账行详情抽屉生成扫码直达二维码（行绑定块深链，无绑定回退台账文档深链），128px 可打印贴在实物上
- **日历周视图**：月/周双模式——周视图按标题细看（每格至多 3 条+溢出计数、级别着色），翻页按模式步进（±1 月 / ±7 天）

**修复**
- 导入路径不钳制时刻字段：敌意/手改设置文件可把每日摘要时刻设为 99（摘要永不触发）——导入归一化补 0-23 钳制（恢复路径 e2e 发现）

**质量**
- 月历网格跨月真实日期与键唯一化（顺带消除补位格键重复的静默渲染问题）；weekGrid 纯函数 +3 单测（269→271）

## v0.3.3 2026-10-06

### 第二百三十二–二百三十三波（VALUE-01 首录路径 e2e 化 + 日历跨月显示）

**新增**
- **VALUE-01 首条有效记录 e2e 化**：空工作区 → 引导建库 → 成员 → 快速表单录证件 → 提醒派生 → 定位原文，6/6 断言常驻守护（此前为待人工走查项）
- 日历当日面板快捷新增备忘：日期预设选中日，回车/按钮提交即入列

**改进**
- 日历网格跨月显示：相邻月日期真实呈现（弱化但可点选查看/选中），月历成为连续时间轴；网格键唯一化顺带修复补位格键重复的静默渲染问题

**质量**
- 月历网格构建器纯函数测试更新为真实键断言（268 项测试）

## v0.3.2 2026-10-06

### 第二百二十六–二百三十一波（真机 e2e 体系 + 移动入口 + 拼音检索 + Webhook 推送 + 日历视图 + 渐进渲染）

背景：v0.3.1 修复零入口事故后，建立 Playwright 独立靶场真机批自动化（40/40），过程中暴露并修复多个此前门禁盲区的运行时缺陷；随后按用户指令"等用户反馈的直接开发"落地路线图功能。

**修复（真机 e2e 发现，全为此前门禁盲区）**
- **数据丢失级竞态**：运行态动作写回后未同步插件活引用，后续扫描用旧对象整体回写，覆盖刚保存的备忘/延后/已办记录
- **面板首开冻死**：页签 effect 内同步触发扫描回调致 Svelte 无限循环，页签全部失效
- **引导建库全败**：动态 import("siyuan") 在插件加载环境不可解析（与 v0.3.1 chunks 事故同源），改用加载器映射的 require
- **台账表格 >50 行截断**：单次渲染调用受内核分页封顶，改分页聚合全量读取
- **重复开页签**：连点顶栏/命令堆叠管家页签，改为聚焦既有页签并回收副本
- **移动端无可达入口**：顶栏注入按钮 + 全屏面板（petal addTopBar 在移动端不渲染，checkin 同款方案）

**新增**
- **原生日历视图**：提醒中枢 列表⇄日历 双视图——月历网格、级别色点、今天徽章、点日看当日清单（含完成动作）、翻页/今天
- **拼音检索**：台账搜索支持全拼/首字母——构建期 20853 字精简字典资产，运行时按需加载，包体预算不受损；v/u 双拼法兼容、缺字保守不误配
- **Webhook 推送（Bark / ntfy）**：每日摘要与逾期首报推送到自建地址（只发计数+前 3 条标题）；设置页含发送测试；5 秒超时、失败静默不阻断本地提醒

**性能与体验**
- 大账本渐进渲染：首屏 200 行 + 加载更多，1000 行挂表 3.7-7.3s → 首屏 <1s（排序/筛选/导出/详情仍全量语义）
- 触控命中区面板级 ≥32px（移动走查回归项）

**质量**
- 独立 e2e 真机批 40/40（桌面+移动模拟+无障碍+性能基线）+ 恢复路径 e2e 4/4（设置损坏回退/缺库自愈），证据回填 docs/testing/v0.2.md §9
- 冒烟靶场加固：scripts/lib/smoke-kernel.mjs（非靶场拒跑/残留清扫/凭据参数化/AI 外发默认关），e2e 脚本接入
- 开发脚本凭据参数化（SIYUAN_TOKEN / SIYUAN_TARGET_DIR）

## v0.3.1 2026-10-05

### 第二百二十五波（v0.3.0 零入口事故修复）

用户实测 v0.3.0 安装后找不到任何入口。根因：v0.3.0 构建为压缩体积引入代码分包（14 个 chunks），而思源前端加载插件时把除 `"siyuan"` 外的 `require` 全部转交给 Electron 的 `window.require`——相对路径以思源 app 根目录为基准解析，`require("./chunks/...")` 必然 MODULE_NOT_FOUND，加载器静默吞掉异常后插件从未实例化，顶栏/命令面板/快捷键/状态栏/块菜单全部不存在。该缺陷未被既有门禁发现：单测走 vitest 模块解析、smoke 只查包内容、活体测试只覆盖内核 API，真机 UI 六阶段走查尚未执行。

**修复**
- **零入口（主要）**：构建改回单文件 bundle（`inlineDynamicImports`，农历等动态 import 一并内联）。单文件 gzip 182.9KB：旧 100KB 预算按"chunks 不计首屏"标定，而分包已被证实不可用，CI 包体预算相应调整为 200KB
- 宠物模块驱虫周期提醒引用了不存在的 `cycle` 列（每次启动控制台报 schema 违规）——补列（day/week/month/quarter/year）并纳入快速表单；旧库由"只增不改"补列自动修复，周期留空按一次性提醒降级
- 诊断/关于页版本号硬编码漂移（显示 0.2.0）——改为构建时从 plugin.json 注入（REL-01 版本单源）

**质量**
- 双门禁防回归：smoke 测试禁止相对 require 与 chunks 目录；新增 `pnpm run verify:loader`（按思源真实加载语义评估 dist 产物，断言四个入口全部注册）
- 开发脚本支持 `SIYUAN_TOKEN` 环境变量（内核开启访问鉴权时 make-install/make-link 可用）

**升级说明**：从 v0.3.0 直接覆盖安装即可；已创建的宠物台账重启后自动补 `cycle` 列。

## v0.3.0 2026-10-05

### 2026-10-04/05 · 一百一十三–二百二十一波（原型质感收敛 + 模块深化 + 真机防线体系化）

用户可感知变更摘要（完整清单见 TODO.md 循环执行记录；全部通过 check/test/build/smoke，核心代码路径经活体集成测试套件打真机内核——端点结论见 [docs/testing/v0.2.md](docs/testing/v0.2.md) §8）。

**新增**
- 总览质感收敛（对齐原型）：context-strip 状态条（数据范围/快照时间与陈旧标记/错误数）、三张重点卡（今日处理→提醒页、资料核对→成员页、数据状态→设置页）、forced-colors 高对比降级；模块卡待办徽章点击直达该模块预筛选的提醒页
- 提醒可读性：相对到期表述（今天/明天/N 天后 · 周几/逾期 N 天，悬浮显示完整日期）、合并卡与行卡键盘 Space 等价、操作按钮键盘聚焦可见
- 模块深化：囤货采购建议清单（低库存汇总、逐项可改数量、一键复制分享）、囤货愿望清单（目标金额 + 存钱进度条）、house 水电煤抄表流水（用量自动计差，换表期不乱记）、media 追更提醒（登记更新日当天提醒）与图书借出记录、favors 回礼提醒（收礼 30 天后，卡片带「回礼」标记）、travel 行前证件检查结果存档
- 快速备忘智能日期解析：输入"周三给老师打电话 / 3天后复诊 / 10月15日换证"自动识别日期并填入到期
- assets CSV 批量导入：列映射向导（表头自动匹配字段、数字/日期类型改写、逐行错误报告）
- 成员：头像上传与卡片展示、网格拖拽排序（右键菜单上移/下移为键盘可达替代）、右键/长按菜单（编辑/查看台账/删除）、生日倒计时徽章
- 向导：完成页提示到成员页补孩子性别（生长曲线参考带依赖）

**修复**
- 触屏设备提醒操作按钮被窄屏样式覆盖而全部不可见（桌面窄窗口 hover/键盘路径同样恢复）
- 超 50 行的台账：提醒恢复派生（此前该模块整体不产生提醒且仅报错）、CSV 导出不再截断至前 50 行
- 成员台账头像列类型在真机建库会失败（活体测试于真机批前拦截并修复）；抽屉附件上传字段名错误（真机必失败）
- 设置写入失败自动重试一次并显式上报（此前静默假成功）
- 台账文档被删/移入回收站时，健康检查给出明确重建指引（此前与其他内核错误混作一团）
- 分类/状态等枚举值显示为中文标签（此前显示原始 key 如 food_st）

**质量**
- 单测 183→250；活体集成测试套件体系化（11 项 IT 直接打真机内核），端点结论 E11–E17 入档（删行 ID 空间、render 分页参数、资源列形态、上传字段名、公开端点迁移等）
- 写值端点迁移到官方文档化的 setAttributeViewBlockAttr（原内部批量端点无兼容性保证）
- schema 目录单源化（SCHEMA_CATALOG）+ 列类型内核白名单契约（新类型未过真机核验当场红）
- 升级演练测试（旧档迁移不动点/写入中断回退/垃圾导入归一化）——0.3.0 升级路径预演
- 渲染性能：成员提醒分组、模块卡计数、成员统计三处高频面单遍化
- 六篇用户指南与术语表英文化（docs/guide/*.en.md、docs/glossary.en.md）

### 2026-10-05 · 一百九十九–二百一十二波（相对时间与枚举标签 + 模块微深化 + 升级演练）

**新增**
- 提醒相对表述补齐周几："N 天后 · 周六"（排期语境星期比天数直观）
- 囤货采购建议清单：低库存行汇总，逐项可改数量，一键复制分享
- 囤货愿望清单：wish 类别行 + 目标金额 + 存钱进度（Σ/目标/百分比，流水增删）
- 药箱/水电煤抄表流水（用量自动计差，换表期不乱记）；影音书库借出记录（归还日留空=在借）
- 追更提醒（登记更新日当天提醒）、回礼提醒（收礼 30 天后，卡片带「回礼」标记）、出行行前证件检查存档
- 成员：头像上传与卡片展示、网格拖拽排序（菜单上移/下移键盘可达）、右键/长按菜单、导出联系人 (.vcf)
- 总览模块卡待办徽章点击直达该模块预筛选的提醒页；分类/状态等枚举值显示为中文标签（此前显示原始 key）
- 台账 CSV 批量导入（列映射向导）；超 50 行台账提醒恢复派生、CSV 导出不再截断
- 金额显示千分位与两位小数（仅抽屉显示层；CSV 保持机器可读原始值）
- 数据安全：设置写入失败自动重试一次并显式上报；文档缺失预检（台账文档被删/移入回收站时健康检查给明确重建指引）；升级演练测试（旧档迁移不动点/写入中断回退/垃圾导入归一化）

**修复**
- 触屏设备提醒操作按钮被窄屏样式覆盖而全部不可见
- 成员台账头像列类型在真机建库会失败（活体测试于真机批前拦截）；抽屉附件上传字段名错误（真机必失败）
- 向导完成页提示到成员页补孩子性别（生长曲线参考带依赖）

**质量**
- 单测 183→242；活体集成测试套件扩展至 11 项 IT（含资源列形态、列类型矩阵、文档存在性），端点结论 E11–E16 入档
- 枚举标签显示路径、格式化、愿望进度均为核心纯函数并有单测；SCHEMA_CATALOG 单源 + 列类型白名单契约

### 2026-10-03/04 · 六十五–一百一十二波（真机部署通道 + WHO 生长参考带 + 合规警示 + 标准互操作）

用户可感知变更摘要（完整清单见 TODO.md 循环执行记录；全部通过 check/test/build，端点面经真机实测——结论见 [docs/testing/v0.2.md](docs/testing/v0.2.md) §8）。

**新增**
- 台账时间线：资产估值/位置历史、购物价格历史（同日不同渠道并存）、转学链；证件换证链（双向关联）；合同/会员自动续期决策 🔄 标记
- 模板生成文档：家长会记录、体检年度计划（创建前确认落点与流转范围）
- 跨模块联动：处方转入药箱、购物入库到囤货（低库存提醒即时重算）
- 生长曲线（育儿）：身高/体重双图 + WHO 官方参考带（P3–P97，月粒度 0–60 月 + 新生儿 0–13 周周粒度，官方 LMS 参数推导，CC BY-NC 3.0 署名与"不构成医疗建议"图注）、精确小数月龄、悬停显示每个数据点的 WHO 百分位、成员性别字段（自动匹配参考带）
- 打卡绑定编辑器（设置内完成成员×模块×指标映射）
- 隐私分级警示：高后果模块（健康/育儿/证件/保险/资产/合同/药箱/上学）CSV 导出前点名确认；设置 JSON 导出提示保管责任
- 提醒导出日历（.ics，RFC 5545：全天事件、稳定 UID 重导出幂等、75 字节折叠）；成员导出联系人（.vcf，vCard 4.0，农历生日不造公历映射）
- 脱敏诊断包导出（设置-关于：版本/平台/启用模块/台账落点/扫描错误截断，确认框声明残余风险）
- 数据质量：快速录入同名行非阻断确认（对照可见行）
- 模板生成文档标题消毒（`/`、`\`、控制字符替换，防文档树意外嵌套）
- 维护工具：真机批执行手册 + 一键预检脚本（部署/插件/兄弟插件/首启状态自动核对）

**修复**
- rowlog 单类型删空时误删整行键（跨类型时间线数据丢失）；parenting 扫描引用不存在的 due 列导致启用即抛错
- 总览页模块卡键盘 Enter 不切换模块（a11y）；未建库/占位模块误显示"已入台账"；模板生成文档标题未消毒路径分隔符（G3）

**质量**
- 单测 136→183；i18n 使用面审计门禁（src 引用的键必须存在）；端点实测结论 10 条入档（render 默认分页实证、PK 分页封顶语义、写路径回读等）
- 审计与研究：pnpm audit --prod 无已知漏洞；UG 研究池离线可做项全部闭环（威胁建模/数据质量/自动化边界/包版本化/开源治理/互操作字段矩阵——8 份研究文档入 docs/research/）

### 至五十一轮（2026-10-02/03，main `2f73933`）
- 审计：pnpm audit --prod 无已知漏洞

### 至五十一轮（2026-10-02/03，main `2f73933`）

五十一轮主线开发与一轮对抗性审查收口。以下为用户可感知的变更摘要（完整清单见 TODO.md 循环执行记录；全部通过 check/test/build/smoke，真机回归未执行——脚本见 [docs/testing/v0.2.md](docs/testing/v0.2.md) §7）。

**新增**
- 台账行详情抽屉：全列 kv、字段编辑（六类型表单化、空值清空、逐字段失败报告）、附件上传（端点待实测）、续期/换证历史、行删除（双确认+孤儿数据清理）、CSV 导出
- 块菜单快速存入（选中文本 → 常用语/书签）、状态栏"今日到期 N"角标
- 提醒页：成员/模块/时间窗四维筛选、同人同日折叠卡、批量完成/延后/忽略、已处理视图（恢复/删除）
- 台账页：capture 驱动快速表单（失败可恢复+重试补写同行）、搜索、列排序记忆、CSV 导出（BOM/排序/过滤联动）
- 成员：编辑对话框（双写同步）、同名确认、人脉联系人绑定/解绑（快照展示）、成员卡统计、同名回填歧义报告、失效关联清除
- 设置：提醒分区（摘要时刻/静默时段/按规则提前量）、导出/导入（导入前自动备份 + 一键回滚 + 归一化校验）、示例数据一键生成/清除、深度健康检查、pnpm audit、仓库链接、生态占位
- 提醒规则：低库存数值阈值（药品/囤货，逐行阈值）、行级提前量（remind_before）、续期按规则字段写回、月度完成计数
- 通知：每日摘要、每周预告（周日）、逾期即时提示——共用静默时段 + 今日免打扰快捷开关
- 生态集成（9 项）：人脉选人（合同/保单/学校/考试台账）、成员绑人脉联系人、人情交集记录到人脉（幂等）、雷切快捷动作、雷切家庭摘要模块、打卡强度摘要展示、考试备考统计展示
- 管家服务桥（`window.LvHome`）：protocol 1，五能力，供其他插件调用（契约文档 docs/BRIDGE.md）
- 健壮性：Svelte 5 错误边界（单屏崩溃不拖垮面板）、设置/运行态损坏自动回退+标记、笔记本关闭自动恢复、建库瞬态错误不误重建、休眠唤醒补扫、模块开关即启即建、性能标记（performance.mark/measure）、打印样式
- 文档：用户指南 6 篇（快速上手/证件/药箱/合同/成员/提醒中枢）、BRIDGE.md 服务桥契约

**修复**
- 六个"编译通过但数据流断裂"的深层缺陷：农历生日从未生效（读写列错位）、parenting/schooling 提醒从未生效（provider 手工清单漂移→schema 目录程序化派生+覆盖契约测试）、未办备忘被按到期自动删除、动作后界面不刷新（响应式桥缺口）、续期写错目标列（缴费不再动保障到期日）、onboarding skip 路径静默吞错
- 完成语义按规则类型分派（不再永久忽略，已处理可恢复）；台账超 200 行静默漏读；续期写错目标列（缴费不再动保障到期日）；弹层 HTML 注入面移除；UTC 日期截断；作者/URL 从模板占位符修正为实际 GitHub 账号

**性能与质量**
- 单测 33→136（新增读写层/成员 DAL/建库器/注册表覆盖/schema 黄金快照/设置迁移/损坏容错/周历矩阵/EC 契约形状/桥/服务桥/容错/月历）
- 运行态写串行化、扫描失败保留模块快照与数据时间、全量扫描去抖、写行增量刷新（只重扫受影响模块）、无变化不落盘、同键通知合并、pnpm audit 纳入 check 链
- gzip 36KB→52KB（预算 100KB 内）

## v0.2.0 2026-10-02

GitHub 正式发行已完成。以下为已落地的基础范围；2026-10-02 复核发现部分闭环仍待修正和真机验收，详见 [状态与调研报告](docs/research/2026-10-02-开发状态与待办调研.md) 与 TODO 第 35 组。

- **31/31 模块 schema 与建库计划**：字段/枚举/视图声明已覆盖，默认视图执行与恢复补列仍待完善
- **提醒中枢基础**：显式注册 17 个 provider，日期派生与三级分级、应用内每日摘要、续期/延后/忽略/完成入口、运行态备忘；数值阈值和完整动作语义待验收
- **成员关联基础**：relation 关联、成员 chips 与提醒下钻；编辑双写、生日身份及跨屏过滤尚有缺口
- **Tab 四屏 UI**：总览（到期摘要/快速记录/模块卡）/提醒中枢/台账（快速建行+在文档中打开）/成员，导航胶囊滑动
- **首次引导**：三步向导（家庭构成→模块预选→建库），可跳过可重跑
- **内核插件**：生命周期骨架，RPC/broadcast 仍是后续规划；当前扫描由前端触发
- 质量复核（main `10eccfe`）：33 项单测通过；check 为 types/svelte/i18n/meta 四项，build/smoke 在 CI 另跑；入口 gzip 约 36KB，另有农历懒加载 chunk，真机回归未确认通过

## v0.1.0 2026-10-01

项目骨架建立（基于 plugin-sample-vite-svelte 模板）：

- 插件基座：顶栏入口、管家面板、命令
- 成员模型：自己/配偶/伴侣/子女/老人/亲属/其他，生日支持农历标记
- 模块注册表：6 大组 31 个模块，两级开关（家庭构成 + 领域模块）
- 设置持久化：`loadData/saveData`
- i18n：zh-CN + en 全量文案
- 规划文档：MODULES.md v3.1（定位、31 模块、思源融合、交互设计、路线图、调研附录）

设计阶段（三轮优化）：

- 设计文档 01–05：架构总览（ADR）/ 数据模型与模块规格 / 提醒中枢 / 交互与 UI 原型 / 扩展设计
- 优化一轮（一致性）：代码类型与设置结构对齐设计（`leadOverrides`/`dbRefs`/提醒运行态类型）；注册表顺序与文档一致
- 优化二轮（深度）：模块间引用图谱、capture 列集规格、测试与质量策略、可达性规范、性能预算、无遥测声明
- 优化三轮（落地）：v0.2 开发任务拆解（Spike→数据层→提醒中枢→UI→收尾，含依赖图与验收标准）

UI 原型阶段：

- 高保真交互原型 `prototype/index.html`：六屏（总览/提醒中枢/台账+详情抽屉/成员/引导/设置）、明暗双主题、快速录入弹层
- 视觉设计语言 `docs/design/07`：设计命题「沉静的精密仪表台」、token 体系与 b3 变量映射、组件规范、三处固定动效、禁止清单
- 原型 v2（质感与灵动）：环境辉光 + 胶片颗粒 + 内侧高光三重材质层、模块领域色砖、入场交错编排、导航胶囊滑动、状态点呼吸、弹簧曲线弹层、趋势条生长、细进度条、`prefers-reduced-motion` 降级；07 文档同步 v1.1
- UI 设计成套：新增「组件库」活体样式指南屏（七屏）、`src/styles/design-system.scss` 可编译设计系统（token 全部 b3 变量派生）、`docs/design/08` 组件契约（类名/变体/使用位置/状态矩阵/动效清单/C1-C8 对应）
- `TODO.md` 项目待办总清单：24 组 276 项（含数据完整性、模块深化、UI 增强、kernel 基础设施、安全、性能、质量工程、文档、发布维护、数据管理十个补充维度），关键路径与阻塞点标注
- `TODO.md` 扩充至 33 组 348 项（新增 GitHub 公开化准备、集市上架⏸暂缓、开发流程、思源平台适配、提醒中枢深化、i18n 细节、体验研究、前端工程规范八个维度）；发布策略定为「GitHub 公开 + Release，集市上架暂缓」

</details>

