# 小驴管家 v2026.12.74 发版说明

> 状态：已发布 GitHub Release（release id `506137876`，published `2027-01-01T04:50:54Z`）。完整更新日志见 [`CHANGELOG.md`](../../CHANGELOG.md)，跨仓总览见 [`docs/v2026.12.74-change-log.md`](../v2026.12.74-change-log.md)。

## 本版亮点

### 1. WP2 Stage B 共享 kit 同步（PR #150，根仓 kit PR #90）
- `lv-ui` 浅色主题 muted 文本对比度加深：`#26262eb0`（深色 `#ececf3a8`），改善卡片/说明/次级文本的可读性。
- `lv-notice-kit` 小字号统一 12px：`.lv-notice-more`、`.lv-notice-source-badge`、`.lv-notice-repeat`、`.lv-notice-btn`、`.lv-notice-btn--mute`、`.lv-notice-capsule-action` 等统一到 12px 字号底线。
- 顶栏入口月亮标记 `lv-entry-moon` 字号 11px→12px；`tests/core/q02-mobile-floor.test.ts` 旧字号断言随 kit 同步。
- 不改 lv-kit 托管文件、pins、sidecar、tag 与预算阈值；仅同步 Stage B 投影及对应断言。

### 2. WP2 白名单收口（根仓 PR #91）
- 根仓 `wp2-whitelist` 清理到剩 4 条已批准例外：`raikiri-font-2xs-badge`、`common-favorite-star-icon`、`cards-topic203-budget-pill`、`cards-topic203-budget-select`。
- 8 仓 `wp2-gates` 0 failures / 0 unused；管家仓原 10 条字号/对比度失败清零。
- 静态投影、样式测试、预算门禁、打卡真实浏览器 UI 与 8 仓夹具基线对比均为 0 回归。

## 实际发行资产（2027-01-01，GitHub Release v2026.12.74）

- Release：id `506137876`，published `2027-01-01T04:50:54Z`，tag `v2026.12.74`
- `package.zip` 2,082,024 B / SHA-256 `e3e81e1e62af6acc656ea4662fd0fd4cc6f72a9f7c87e46c18502d8f1826d935`（已按实际资产回写 tracked `package.zip.sha256`）
- `package.zip.sha256` 78 B / asset digest `e094f05815d2a8de47524a9274d59b851aeab265a0f619f4514c22fa3f41f1b5`
- `release-provenance.json` 8,539 B / SHA-256 `a0e415dfe0e6d8cde632dc2cc03d670fcc34cc97300ff4520d766877ea2914af`
- `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`
- `index.js` 1,940,736 B / digest `d3a9e936a0e196dd018c2230ad7611a2853021af095cbc5f4dc8fceb468245af`
- `plugin.json` 2,893 B / digest `50fbc0856df58f94d4b22516783e819583568267b8679cf703caac1cdf6ec637`

## 本地验证快照（2027-01-01，Windows，非最终发行资产）

- `dist/index.js` 1,940,736 B（gzip 611,231 B；ratchet 上限 656,642 B / hard 700,000 B）
- `dist/index.css` 424,436 B
- `dist/kernel.js` 48,920 B
- `dist/plugin.json` 2,893 B（`version: 2026.12.74`）
- `package.zip` 2,082,019 B / SHA-256 `c30424a658ec6c5b0dc2bbc5a63a9268523c0a9917ce6b7ac5c58d47c57978f3`（本地 Windows 快照，与 Release 资产字节数差 5 B、散列不同，以 Release 为准；tracked `package.zip.sha256` 已按 Release 实际资产回写）
- home-chunks manifest / `chunk-revs.generated.ts` 版本前缀更新为 `2026.12.74`，5 个 `public/home-*.js` 内容与字节不变

## 验证口径

- 本地执行：`pnpm check`（metadata 2026.12.74）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability`、`node scripts/check-redlines.mjs`。
- CI：PR Level 1 / Level 2 Full Gates / UI Regression；结果以 PR 检查与 `v2026.12.74` tag CI Release 为准。

## 兼容与边界

- 不改用户 Markdown、数据模型、桌面 1440×900 布局、预算阈值、用户配置与既有提醒数据。
- 本次发版不改 lv-kit 托管文件、根仓 pins、tag 或预算阈值；tracked `package.zip.sha256` 已按 Release 实际资产回写。
- 升级覆盖安装即可；如遇同步冲突沿用既有安全副本与回滚机制。
