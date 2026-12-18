# v2026.12.28 · 小驴管家 共享底座 K-01/K-02 分包同步（发版说明草稿）

> **单一事实来源说明（2026-12-18）**：本文件为 v2026.12.28 发布说明草稿，完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准；当前为本地发布候选，尚未 tag / Release / 同步 6806，live 同步以正式发布记录为准。

## 本版摘要

- **共享底座（K-01/K-02）**：同步共享 lv-kit K-01 通知套件零行为瘦身（`lv-notice-kit` minified 184,122→178,050 B）与 K-02 罗盘 `lv-kit-capture.js` 懒分包（备份/恢复族并入 `lv-kit-vault.js`）；`plugin.json publish.resources` 已登记 `lv-kit-capture.js`，K-01 类型谓词同步。
- **范围边界**：不新增功能，不改用户 Markdown；阶段 1 项按 cut line 顺延；LP5（低频工作台拆包）按裁决 blocked，不在本版。

## 验证口径与构建产物

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- 本地构建 `package.zip` 尺寸与 SHA-256 见仓库根 `package.zip.sha256` 及根仓发版记录（本地 Windows 构建字节与 Linux CI/Release 不同，Release 后以 Release 实际资产回填）。
