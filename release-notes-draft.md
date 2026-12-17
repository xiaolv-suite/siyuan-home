# v2026.12.21 · 小驴管家 共享底座同步（发版说明草稿）

> **单一事实来源说明（2026-12-17）**：本文件为 v2026.12.21 发布说明草稿，完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准；本版已发布 GitHub Release `v2026.12.21`；live 6806 同步以发布记录为准。

## 本版摘要

- **确认框键盘安全（P0）**：危险确认初始焦点落在「取消」，焦点在取消/关闭/弹窗外按 Enter 不确认，Esc 仍取消；保护清空通知历史、完成全部今日待办、新建今日日记等确认。
- **「完成全部今日待办」诚实口径/回执**：不拿含补卡机会的徽标数冒充将完成数，0 待办不提供继续执行；成功带真实打开打卡入口，失败给错误回执，不承诺批量撤销。
- **通知/搜索/速记/设置/恢复**：通知来源筛选与清空已读（保留未读）、动作按钮字号/触控达标；搜索接力可点并恢复查询词；速记入口改名分流保留旧别名；设置中心 9 分区与移动端去重；恢复校验 M-23 修复、导出失败清单入口与恢复结果面板。
- **AI 与块助手**：AI 诚实说明 Key 存储/清除 Key、公开池掩码范围与自配通道脱敏边界；块助手联系人多候选/冲突状态分派、AI 伴读去拾遗与 Alt+B 改绑让位原生反链。
- **治理门禁**：release-gate 真话修复、check-kit 真实 dist-chunk 冒烟、全产物基线与 artifact-meta 校验。
- **范围边界**：本版含共享 lv-kit 底座同步（P0 确认框键盘安全与「完成全部今日待办」诚实口径/回执；通知/搜索/速记/设置 9 分区/恢复校验与结果面板/AI 诚实文案与清除 Key；块助手多候选与冲突处理/Alt+B 改绑；治理门禁与全产物基线），同时包含管家同步 churn 修复（runtime 语义指纹对空 memberCounts/非法 rowCount 归一，scan-only 刷新不再重复写 hub-runtime.json）与手机首页 UI 修复（指标说明平衡换行、纪念日 0 条隐藏三零统计并收紧空态、移动底栏 16px 安全区）；不改用户 Markdown。LP5（低频工作台拆包）按裁决 blocked，不在本版。

- **管家同步 churn 修复**：`semanticRuntimeFingerprint` 与归一化缓存对齐，空 `memberCounts`/非法 `rowCount` 不参与指纹；仅扫描时间戳变化或等价数据变化时 `saveData` 0 次、`refreshHub` 0 次，消除 `hub-runtime.json` 约每 4 秒重写回路。
- **管家手机首页 UI 修复**：`≤380px` 指标说明 `text-wrap: balance`；纪念日 0 条不渲染三零统计、空态高度收紧且空态按钮保留 44px 可达热区、小字统一 12px；移动底栏 `padding-bottom: max(safe-area-inset-bottom, 16px)`。

## 验证口径与构建产物（本地构建实测）

- 验证：`pnpm check`（types/svelte/i18n/meta/audit）、`pnpm test`、`pnpm build`、`pnpm smoke` 结果以发版记录/CI 为准。
- Release 实际构建 `package.zip` **2026320 B**，SHA-256 `fba4113bf232258ef4a477e31a878cf153d2059a7a2c04798e69fd1ee1cb29ac`（`v2026.12.21` tag CI Ubuntu `zip -r` 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2004856 B 与 Release 字节不同，发行以实际 Release 资产为准）。
