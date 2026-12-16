# 当前开发状态（唯一短摘要）

> **2026-12-16 当前事实（以此为准）**：版本 `v2026.12.19`（准备中，尚未 tag/Release，候选分支 `release/2026.12.19` 基线 `origin/main` `eba897f9`）；**33 类台账**（按 `devStatus` 为 12 ready / 8 skeleton / 13 planned）。本版承接 v2026.12.18，包含审计 P0（M-03 rowlog 失败保留副本与恢复重试、M-04 活动流/罗盘健康隐私脱敏、M-15 访客活动流白名单与快速记录缓存脱敏/TTL/清理）、runtime 同步写盘回路与陈旧扫描中止、访客 PIN 会话级退避（5s/10s/20s/30s）、runHealthCheck 只读纪律、活动流读取不完整降级、资产详情抽屉宽屏/记录卡片 UI 与罗盘 D4（lv-kit）同步。验证：types/svelte（0 error/0 warning）、i18n、meta、build、smoke 与全量 vitest（320 files passed / 1 skipped，2,368 tests passed / 1 skipped）全绿；主包 gzip 566,752 B（预算 660,000 B，ratchet 656,642 B，余 89,890 B）；本地构建 `package.zip` 1,987,465 B、SHA-256 `9581d0dd7cce2a3492b1d83ce60de662948d2e546528ed21b38a16c09f14678c`（本地 Windows 快照，Linux CI/Release 平台差以实际 Release 资产为准）。LP5（低频工作台拆包）按裁决 blocked，不在本版。
>
> 历史元数据说明：`devStatus` 的 12 ready / 8 skeleton / 13 planned 为长期 schema 元数据，不代表每个业务的现场成熟度。下面 2026-11-09 段落为历史快照，不再代表当前基线。

更新2026-11-09；版本0.5.194；开发基线`7527f04`，本次待统一提交：JH-R2-01快速记录建档复用DetachedRowIdentity，未知结果只核原ID、读失败不重放新增。未提交/推送/发版，不外推远端或真实宿主。

- 已实现主线：登记原生台账→规则提醒→完成/延后/续期→回原文/恢复；33 类台账中 12 ready/8 skeleton/13 planned 的 devStatus 为历史元数据，不代表每个业务的现场成熟度。
- 上轮ledger新增modal身份恢复和库存44px仍保留；本轮补齐另一个快速记录建档入口及其会话操作身份。
- 本地验证：快速记录真实服务回归（同名候选、读失败、缺身份、原ID回写）、类型/Svelte与标准生产构建；结果/hash见`D:\思源插件配套\二轮整改\2026-11-09\人脉管家常用-结果.md`。
- 待验：Android软键盘/返回/旋转/后台通知、双物理设备冲突、目标用户首录→办理→恢复。业务表空不等于代码不可用。
- 家庭共享细粒度权限/第三方实时票务账务等仍为规划，不能从通用台账注册推断已有。

任务顺序见TODO；ROADMAP、README版本段及旧波次均为历史来源，不能覆盖本页当前基线。
