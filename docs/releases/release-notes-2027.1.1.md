# 小驴管家 v2027.1.1 发版说明

> 状态：发版准备（PR 待复核合并 / STOP-BEFORE-MERGE，尚未打 tag 发布）。完整更新日志见 [`CHANGELOG.md`](../../CHANGELOG.md)，跨仓总览见 [`docs/v2027.1.1-change-log.md`](../v2027.1.1-change-log.md)。

## 本版定位

2027.1.1 为收尾版。本仓本次升版准备 PR 为**纯版本升版**：只把版本号与门禁要求的版本文本事实同步到 `2027.1.1`，不引入功能改动，不改 lv-kit 托管文件、根仓 pins、tag、预算阈值、用户 Markdown 与桌面 1440×900 布局。

## 版本与契约同步

- `package.json` / `plugin.json` → `2027.1.1`
- `src/core/ecosystem-integration.ts` / `src/core/hub/launchpad-controller.ts` / `src/core/vault-adapter.ts` 的 `PLUGIN_VERSION` 回退常量 → `2027.1.1`
- `scripts/home-chunks.manifest.json`（`pluginVersion` 与 5 个 `rev` 前缀）与 `src/core/home-chunks/chunk-revs.generated.ts` → `2027.1.1`；5 个 `public/home-*.js` 内容与字节不变
- 中英文 README（`README.md` / `README.en.md`）、`CHANGELOG.md`、`docs/CURRENT-STATUS.md`、`release-notes-draft.md` 与新增 `docs/releases/release-notes-2027.1.1.md` / `docs/v2027.1.1-change-log.md` 同步；README 仅最新 `v2027.1.1` 直显，旧版保留在折叠区
- tracked `package.zip.sha256` 保持 v2027.1.0 官方 sidecar，待 `v2027.1.1` Release 后回写

## 并入本版的自 v2027.1.0 tag 后 main 改动

以下改动在 v2027.1.0 tag 后已合入 main，随 `v2027.1.1` 一并发布（非本升版 PR 引入）：

- **T-W4-07 PR4（PR #162）**：接入共享内核端点契约与 4.0 差异门禁。
- **四原语第二批兼容读门禁（PR #163）**：migration-manifest v1→v2 真快照与 DR v2 边界。
- **T-W3-13 PR2 kit 投影同步（PR #165）**：同步 host-readonly + bounded-log 投影。
- **bundle ratchet 基线收紧（PR #164）**：按 v2027.1.0 实测 `643,767 → 613,424 B`。
- **v2027.1.0 sidecar 与发布说明回写（PR #161）**；**Dependabot 开发依赖升级（PR #99）**。

## 验证口径

- 本地执行：`pnpm check`（metadata 2027.1.1）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability`、`node scripts/check-redlines.mjs`、`pnpm repro:audit`。
- CI：PR 检查（Level 1 Fast Gates / Level 2 Full Gates）；结果以实际 PR 检查与 `v2027.1.1` tag CI Release 为准。

## 兼容与边界

- 不改用户 Markdown、数据模型、桌面 1440×900 布局、预算阈值、用户配置与既有提醒数据。
- 本次发版不改 lv-kit 托管文件、根仓 pins、tag 或预算阈值；tracked `package.zip.sha256` 保持 v2027.1.0 官方 sidecar，待 Release 后回写。
- 升级覆盖安装即可；如遇同步冲突沿用既有安全副本与回滚机制。
