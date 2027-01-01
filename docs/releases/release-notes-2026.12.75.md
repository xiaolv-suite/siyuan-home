# 小驴管家 v2026.12.75 发版说明

> 状态：已发布 GitHub Release（release id `506317875`，published `2027-01-01T09:32:52Z`）。完整更新日志见 [`CHANGELOG.md`](../../CHANGELOG.md)，跨仓总览见 [`docs/v2026.12.75-change-log.md`](../v2026.12.75-change-log.md)。

## 本版亮点

### 1. B1 sync-safe 卸载前冲刷落盘（PR #153）
- `src/core/sync-safe-save.ts` 的 `disposeSyncSafeSaves(plugin)` 改为返回 `Promise<void>`：先标记 disposed、解绑 `sync-start` / `sync-end` 监听并拒绝后续写盘，再清 `syncing` 并对每个 store 调用 `disposeAsync()` 冲刷未落盘暂存（含 sync-start 暂存与待合并定时器）；无论写盘成败都释放资源，重复 dispose 复用同一 Promise。
- `src/index.ts` 的 `onunload` 改为 async 并在同步拆卸步骤末尾 `await` 冲刷，`uninstall` 等待 `onunload`；`tests/core/t-w2-12-sync-safe-save.test.ts` 增加卸载冲刷回归。

### 2. 共享 kit 投影同步
- `lv-sync-safe-persist.ts`：新增 `DEFAULT_MAX_SYNCING_MS = 60s` 看门狗（sync-end 丢失时自动恢复落盘）、`disposeAsync()` / `{ flush: true }` 卸载冲刷、`closing` 期间拒写。
- `lv-batch-write.ts`：复用 `stableHash`，支持 `labels` i18n 注入，执行前校验撤销文案、撤销失败缺省 `console.warn`。
- `lv-http.ts`：`throwOnHttpError` 错误体读取纳入同一超时/取消 signal 窗口。
- 同步 `.lv-kit.lock.json` 与对应投影文件；不改 lv-kit 托管文件、pins、sidecar、tag 与预算阈值。

## 实际发行资产（2027-01-01，GitHub Release v2026.12.75）

- Release：id `506317875`，published `2027-01-01T09:32:52Z`，tag `v2026.12.75`
- `package.zip` 2,082,629 B / SHA-256 `b85fb9ca005a78dcb64ba9fb54b6088ed1c29312be52c1aebce954622d29ba13`（已按实际资产回写 tracked `package.zip.sha256`）
- `package.zip.sha256` 78 B / asset digest `c41eff7ec9fd150541cd80b6f2add8a8478617daf5ecb8a8e4f2d1dca033450a`
- `release-provenance.json` 8,539 B / SHA-256 `3f8c462f4f610ca442aabc2efa33f4334c2024f84962bbc3d2928b8a19f9ebfa`
- `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`
- `index.js` 1,941,675 B / digest `5a08b7e4d873a65a2d3fb32db529ee2c0fd9f0b873d5b7cd6abf1a8d821fc72a`
- `plugin.json` 2,893 B / digest `18e9f690c28d5d86e81283b709f9e13c47ebc9b79f3866884da1a9903f2dc0ec`

## 本地验证快照（2027-01-01，Windows，非最终发行资产）

- `dist/index.js` 1,941,675 B（gzip 611,541 B；ratchet 上限 656,642 B / hard 700,000 B）
- `dist/index.css` 424,436 B
- `dist/kernel.js` 48,920 B
- `dist/plugin.json` 2,893 B（`version: 2026.12.75`）
- `package.zip` 2,082,265 B / SHA-256 `9328dda42c1a42466f88851a95a3c1c278cff7e259ce7cf8de9c44ab13153f45`（本地 Windows 快照，与 Release 资产字节数差 364 B、散列不同，以 Release 为准；tracked `package.zip.sha256` 已按 Release 实际资产回写）
- `scripts/home-chunks.manifest.json` / `src/core/home-chunks/chunk-revs.generated.ts` 版本前缀更新为 `2026.12.75`，5 个 `public/home-*.js` 内容与字节不变

## 验证口径

- 本地执行：`pnpm check`（metadata 2026.12.75）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability`、`node scripts/check-redlines.mjs`。
- CI：PR 检查（含 Level 1 / Level 2 Full Gates）与 `v2026.12.75` tag CI Release；结果以实际 PR 检查与 tag Release 为准。

## 兼容与边界

- 不改用户 Markdown、数据模型、桌面 1440×900 布局、预算阈值、用户配置与既有提醒数据。
- 本次发版不改 lv-kit 托管文件、根仓 pins、tag 或预算阈值；tracked `package.zip.sha256` 已按 Release 实际资产回写。
- 升级覆盖安装即可；如遇同步冲突沿用既有安全副本与回滚机制。
