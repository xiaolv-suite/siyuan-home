# v2026.12.19 · 小驴管家 波次 2 修复与资产详情宽屏（发版说明草稿）

> **单一事实来源说明（2026-12-16）**：本文件为 v2026.12.19 发布说明草稿，完整更新日志以 [`CHANGELOG.md`](./CHANGELOG.md) 与 [`README.md`](./README.md) 为准；本版尚未 tag / Release / 同步 6806。

## 变更摘要

- **审计 P0（M-03/M-04/M-15）**：实体 rowlog 写入/读取失败均保留 `rowlogs.json` 副本并可见告警，重启不丢、恢复后可重试同步；活动流 rowlog 投影与罗盘穿透搜索对健康/育儿信息按 GJ4 脱敏，访客态不可按原文匹配；访客活动流洞察/模块下拉/跳转统一走白名单与成员名脱敏；快速记录缓存敏感模块/字段不落 localStorage、旧明文自动清理、带 TTL 与清除入口。
- **runtime 写盘与降级（wave2）**：`loadRuntime` 保留多段提醒 `leadStages`/`autoRenew` 并与语义指纹一致，后台扫描仅刷新时间戳时不再反复重写 `hub-runtime.json`；被新一轮全量扫描取代的陈旧扫描不落盘、不更新状态栏/广播；访客 PIN 会话级退避（前 3 次即时，之后 5s/10s/20s/30s 封顶，重置归零）；`runHealthCheck` 只读纪律，笔记本关闭时不唤起并明确回报；活动流读取不完整时保留已读记录并给降级说明。
- **资产详情抽屉 UI**：业务卡片改用专用 `lv-detail-card` 类，`.lv-notice-card` 宽度兜底限定在 `#lv-detail-body`；桌面宽屏容器放宽到 `min(920px, 94vw)`，核心字段/折旧/记录/保障配件双列铺满，记录输入自适应并补 `aria-label`，≤760px 单列、≤640px 全屏纵向铺满。
- **罗盘 D4（lv-kit 同步）**：同步 `public/lv-kit-compass.js` 与 `public/lv-kit-compass-dock.js`；本仓业务代码不变。
- **未包含**：LP5（低频工作台拆包）按裁决 blocked，不在本版。

## 验证口径与构建产物（2026-12-16 本地工作树实测）

- `check:types` 通过；`check:svelte` 0 errors / 0 warnings；`check:i18n` 3184 keys aligned / 2141 static keys verified；`check:meta` 通过；`pnpm build`、`pnpm smoke` 通过；全量 `pnpm test` **320 files passed / 1 skipped**，**2,368 tests passed / 1 skipped**。
- 主包 gzip **566,752 B**（警告线 660,000 B，ratchet 656,642 B，余量 89,890 B）；`dist/index.js` 1,818,475 B；`dist/index.css` 396,033 B。
- 本地构建 `package.zip` **1,987,465 B**，SHA-256 `9581d0dd7cce2a3492b1d83ce60de662948d2e546528ed21b38a16c09f14678c`（见 `package.zip.sha256`；Windows 本地快照，管家 tag Release 在 Ubuntu 上生成 zip，字节/散列以实际 Release 资产为准，发版时按 Release 实际 zip 回写 sidecar）。

## 已知边界

- 本版不改数据协议；rowlog/缓存变化仅增强失败保留与隐私清理，不迁移旧台账行。
- 资产详情宽屏布局以 CSS 静态页面与契约/渲染测试复核，未在真实 3848 实例点测；真机走查留待终走查。
- `pnpm check` 含 `pnpm audit --prod` 需外网审计源，本轮以 `check:types/check:svelte/check:i18n/check:meta` 分项实测代替。
