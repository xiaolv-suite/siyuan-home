# 小驴管家 v2027.1.1 发版说明

> 状态：已发布 GitHub Release（release id `507093469`，published `2027-01-02T01:04:07Z`）。完整更新日志见 [`CHANGELOG.md`](../../CHANGELOG.md)，跨仓总览见 [`docs/v2027.1.1-change-log.md`](../v2027.1.1-change-log.md)。

## 本版定位

2027.1.1 为收尾版。本仓本次升版准备 PR 为**纯版本升版**：只把版本号与门禁要求的版本文本事实同步到 `2027.1.1`，不引入功能改动，不改 lv-kit 托管文件、根仓 pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局。

## 版本与契约同步

- `package.json` / `plugin.json` → `2027.1.1`
- `src/core/ecosystem-integration.ts` / `src/core/hub/launchpad-controller.ts` / `src/core/vault-adapter.ts` 的 `PLUGIN_VERSION` 回退常量 → `2027.1.1`
- `scripts/home-chunks.manifest.json`（`pluginVersion` 与 5 个 `rev` 前缀）与 `src/core/home-chunks/chunk-revs.generated.ts` → `2027.1.1`；5 个 `public/home-*.js` 内容与字节不变
- 中英文 README（`README.md` / `README.en.md`）、`CHANGELOG.md`、`docs/CURRENT-STATUS.md`、`release-notes-draft.md` 与新增 `docs/releases/release-notes-2027.1.1.md` / `docs/v2027.1.1-change-log.md` 同步；README 仅最新 `v2027.1.1` 直显，旧版保留在折叠区
- tracked `package.zip.sha256` 已按 Release 实际资产回写

## 并入本版的自 v2027.1.0 tag 后 main 改动

以下改动在 v2027.1.0 tag 后已合入 main，随 `v2027.1.1` 一并发布（非本升版 PR 引入）：

- **T-W4-07 PR4（PR #162）**：接入共享内核端点契约与 4.0 差异门禁。
- **四原语第二批兼容读门禁（PR #163）**：migration-manifest v1→v2 真快照与 DR v2 边界。
- **T-W3-13 PR2 kit 投影同步（PR #165）**：同步 host-readonly + bounded-log 投影。
- **bundle ratchet 基线收紧（PR #164）**：按 v2027.1.0 实测 `643,767 → 613,424 B`。
- **v2027.1.0 sidecar 与发布说明回写（PR #161）**；**Dependabot 开发依赖升级（PR #99）**。

## 实际发行资产（2027-01-02，GitHub Release v2027.1.1）

- Release：id `507093469`，published `2027-01-02T01:04:07Z`，tag `v2027.1.1`
- `package.zip` 2,087,479 B / SHA-256 `da9f01fc8c0a09aa5811fd741c0cf7944693e5ee607ffedd23b27e48c23db7f2`（已按实际资产回写 tracked `package.zip.sha256`）
- `package.zip.sha256` 78 B / asset digest `a783ab2f18af39e01e2c9758fa48011704ca0500521a544077fcaa0cc97c4355`
- `release-provenance.json` 8,535 B / SHA-256 `dc218e219ed3432ed378216aa32c9b6d361557d89643dd6398e28173cc99c7dd`
- `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`
- `index.js` 1,948,382 B / digest `873e501d31b68f5b856f9164197142e3cb03760ad434d139ce9925b6b4c18e9c`
- `plugin.json` 2,891 B / digest `1cefc65a73a0b9f3ee13c11189c74b31d93bf89dc536d2239ae8d845ad3ed3fc`

## 验证口径

- 本地执行：`pnpm check`（metadata 2027.1.1）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability`、`node scripts/check-redlines.mjs`、`pnpm repro:audit`。
- CI：PR 检查（Level 1 Fast Gates / Level 2 Full Gates）；结果以实际 PR 检查与 `v2027.1.1` tag CI Release 为准。

## 兼容与边界

- 不改用户 Markdown、数据模型、桌面 1440×900 布局、预算阈值、用户配置与既有提醒数据。
- 本次发版不改 lv-kit 托管文件、根仓 pins、tag 或预算阈值；tracked `package.zip.sha256` 已按 Release 实际资产回写。
- 升级覆盖安装即可；如遇同步冲突沿用既有安全副本与回滚机制。
