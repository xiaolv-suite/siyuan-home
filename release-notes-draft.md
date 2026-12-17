# v2026.12.22 · 小驴管家 移动端体验收口与数据口径（发版说明草稿）

> **单一事实来源说明（2026-12-17）**：本文件为 v2026.12.22 发布说明草稿，完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准；当前为本地发布候选，尚未 tag / Release / 同步 6806，live 同步以正式发布记录为准。

## 本版摘要

- **HM-B1 移动总览首屏重排**：≤760px 或粗指针切换紧凑总览，成员筛选单行横滑，最近要处理提醒前 3 条 +「查看全部」前置，重要日子与一行可展开统计摘要随后，快捷记一笔保持可达。
- **HM-B2/HM-B4 触控**：移动/粗指针成员 chip、快捷 chip、实用工具、标记已办、查看、完整录入、调整置顶、引导角色 chip 与顶栏图标 ≥44px；桌面「标记已办」勾选 18px → 24px。
- **HM-B3 台账展示映射**：未知分类/状态展示层映射为「未分类 / 未知状态」并保留原值 tooltip，筛选 chips 与详情抽屉一致，导出/编辑仍走原值不删数据；1440 到期列不裁切并补横向渐隐/滚动提示。
- **M-16 纪念日聚合 opt-in**：新装默认 false，老 settings.json 缺字段保留旧隐式 true，导入缺字段走默认 false；纪念日面板开关与迁移提示文案对齐，i18n 中英新增 10 键。
- **范围边界**：不改用户 Markdown；LP5（低频工作台拆包）按裁决 blocked，不在本版；HM-B4 仅做引导角色 chip 44px，PX02–PX05 与候补项不在本版。

## 验证口径与构建产物（本地构建待回填）

- 验证：`pnpm check`、`pnpm test`、`pnpm build`、预算门禁与 `pnpm smoke` 结果以发版记录/CI 为准。
- Release 实际构建 `package.zip` **2031046 B**，SHA-256 `b05f6d976fb6c88e5fc398e281c9d9742a26683243c61a39c3c9c867176425b2`（`v2026.12.22` tag CI Ubuntu 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2009605 B 与 Release 字节不同，发行以实际 Release 资产为准）。
- 构建实测：`dist/index.js` 1823196 B（gzip 568112 B ≤ 棘轮 656,642 B），`dist/index.css` 408869 B；`dist/plugin.json.version` = `2026.12.22`。
