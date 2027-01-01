# 小驴管家 v2026.12.72 发版说明

> 状态：已发布 GitHub Release（release id `505958925`，published `2027-01-01T00:08:17Z`）。完整更新日志见 [`CHANGELOG.md`](../../CHANGELOG.md)，跨仓总览见 [`docs/v2026.12.72-change-log.md`](../v2026.12.72-change-log.md)。

## 本版亮点

### 1. 网络与内容交互安全（T-W2-16）
- AI SSE 请求补齐超时控制，避免网络挂起长期占用请求。
- `window.open` 外链统一加固 `noopener` / `noreferrer`，防止新窗口反向操纵宿主。
- Phase 2 接入根仓共享 `core/lv-http.ts` / `core/lv-ial.ts` 投影：统一 HTTP 超时与 IAL 行写入口，减少各仓重复实现。

### 2. 同步安全落盘（T-W2-12）
- `saveSettings` / `persistRuntimeSnapshot` 接入 `lvSyncSafePersist`（`src/core/sync-safe-save.ts`）：同步中（sync-start）暂存不写盘，sync-end 2500ms 合并一次，同内容 0 写盘。
- 保留既有失败重试、写后回读、指纹、备份与 self-write 窗口；deferred 时跳过 readback；onload 初始化、onunload dispose。

### 3. 共享底座收口（T-W2-17 / T-W4-02 / T-W2-13）
- 拼音迁移至共享 `lv-pinyin` 与紧凑字典资产。
- 第二波 `kernel-readonly` 与 GH6 适配器收敛为共享 lv-kit 之上的薄壳，`isKernel38Host` 统一归位到 `lv-kernel-readonly`。
- Stage B 同步 `ecosystem-reliability` 5 分片 + helpers + 薄 shim（PR #140）。
- 补齐 11 处未带 key 的 Svelte `{#each}`（残留 0，PR #139）。

### 4. 发布工程与质量门禁（T-W3-03 / T-W3-11）
- 确定性 zip：`.github/workflows/release.yml` 设 `zip-from-dist: false`；`bazaar-release-preflight` 不再让 Info-ZIP 覆盖 `package.zip`；新增 `repro:audit` 双构建审计与回归守卫。
- WP2 A 类白名单清零：管家导出/打印 HTML 字号统一 12px（`ledger-export` / `offline-manual-exporter` / `study-report`），清 3 条白名单；根仓白名单 18→8（B 类 4 待拍板 + C 类 4 保留）。

## 实际发行资产（2027-01-01，GitHub Release v2026.12.72）

- Release：id `505958925`，published `2027-01-01T00:08:17Z`，tag `v2026.12.72`
- `package.zip` 2,082,326 B / SHA-256 `fa1a1c74b3ff705db8dbbda65776174c70d63128021ac39cef53062e29f91de6`（已按实际资产回写 tracked `package.zip.sha256`）
- `package.zip.sha256` 78 B / asset digest `890bf1a3d3b62c9424783fec381cbbef6c683b8f45697a54ab76c1aba03cb786`
- `release-provenance.json` 8,539 B / SHA-256 `3c4bfd28f678efc0f851c568ef436cdf00be8a36bfa399a9bc20be566daa483f`
- `index.css` 424,436 B / digest `0ec9013f1819744e31cff65a4309d06ff186b8b5043047ab12fe3535593da3c5`
- `index.js` 1,940,740 B / digest `97983ff1fbce0d58e4e47c46b3ea79cb8b5fcc4dc9270ea1f907fac1b8f37a99`
- `plugin.json` 2,893 B / digest `57e2c2a41eeaa8a64c72cc6bc1ace0a86188fe14759952d3b00f1dd2cefd2d7d`

## 本地验证快照（2027-01-01，Windows，非最终发行资产）

- `dist/index.js` 1,940,740 B（gzip 611,237 B；ratchet 上限 656,642 B / hard 700,000 B）
- `dist/index.css` 424,436 B
- `dist/kernel.js` 48,920 B
- `dist/plugin.json` 2,893 B（`version: 2026.12.72`）
- `package.zip` 2,082,194 B / SHA-256 `6e13abb2aeb0c138db72706b4a1af7b00e9454db3168b279a180d255448e3dcb`（本地 Windows 快照，与 Release 资产字节数差 132 B、散列不同，以 Release 为准；tracked `package.zip.sha256` 已按 Release 实际资产回写）
- home-chunks manifest / `chunk-revs.generated.ts` 版本前缀更新为 `2026.12.72`，5 个 `public/home-*.js` 内容与字节不变

## 验证口径

- 本地执行：`pnpm check`（metadata 2026.12.72）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability`、`node scripts/check-redlines.mjs`。
- CI：PR Level 1 / Level 2 Full Gates / UI Regression；结果以 PR 检查与 `v2026.12.72` tag CI Release 为准。

## 兼容与边界

- 不改用户 Markdown、数据模型、桌面 1440×900 布局、预算阈值、用户配置与既有提醒数据。
- 本次发版不改 lv-kit 托管文件、根仓 pins、tag 或预算阈值。
- 升级覆盖安装即可；如遇同步冲突沿用既有安全副本与回滚机制。
