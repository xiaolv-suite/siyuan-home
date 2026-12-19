# v2026.12.28 · 小驴管家 共享底座 K-01/K-02 分包同步（发版说明草稿）

> **单一事实来源说明（2026-12-18）**：本文件为 v2026.12.28 发布说明草稿，完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准；当前已发布 GitHub Release v2026.12.28（`package.zip` 2035924 B / SHA-256 `971dc08827cb6d501da6689232d9655c33f7098c426d56358c7eac7da982760e`）；live 同步以正式发布记录为准。

## 本版摘要

- **共享底座（K-01/K-02）**：同步共享 lv-kit K-01 通知套件零行为瘦身（`lv-notice-kit` minified 184,122→178,050 B）与 K-02 罗盘 `lv-kit-capture.js` 懒分包（备份/恢复族并入 `lv-kit-vault.js`）；`plugin.json publish.resources` 已登记 `lv-kit-capture.js`，K-01 类型谓词同步。
- **范围边界**：不新增功能，不改用户 Markdown；阶段 1 项按 cut line 顺延；LP5（低频工作台拆包）按裁决 blocked，不在本版。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- Release 实际构建（2026.12.29，GitHub Actions Linux）：`package.zip` **2033037 B** / SHA-256 `633f6243439769f709a05bf1bc223d110d1867f7381e60a9a941e96207f13eca`（`v2026.12.29` tag CI 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2012014 B 字节不同，发行以实际 Release 资产为准）。
- Release 实际构建 `package.zip` **2035924 B**，SHA-256 `971dc08827cb6d501da6689232d9655c33f7098c426d56358c7eac7da982760e`（`v2026.12.28` tag CI Linux 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2014741 B 与 Release 字节不同，发行以实际 Release 资产为准）。
