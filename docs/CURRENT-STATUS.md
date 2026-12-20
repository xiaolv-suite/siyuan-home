# 当前开发状态（唯一短摘要）

> **发布状态口径（2026-12-21）**：已发布的是 `v2026.12.33`（GitHub Release id `490177242`；Linux CI `package.zip` 2060809 B / SHA-256 `e1757e17066d9d8c678bcfea1ff1c90f9a6d12a5912a8c0ee5d6b84c367f602c`；本地 Windows 快照 2039565 B / `c401e5df…` 不同，以 Release 为准）。当前本地 HEAD 与 `v2026.12.33` Release 提交一致（无下一版本候选提交）；`package.json` / `plugin.json` 与 src 版本常量均为 `2026.12.33`。下面「2026-12-18 当前事实」及历史段落描述的是 `v2026.12.28` 及更早基线，本版增量见文末。

> **2026-12-18 当前事实（以此为准，指已发布的 v2026.12.28）**：版本 `v2026.12.28`（已发布 GitHub Release；`package.zip` 2035924 B / SHA-256 `971dc08827cb6d501da6689232d9655c33f7098c426d56358c7eac7da982760e`）；**33 类台账**（按 `devStatus` 为 12 ready / 8 skeleton / 13 planned）。本版承接 v2026.12.22，不新增功能：同步共享 lv-kit K-01 通知套件零行为瘦身与 K-02 罗盘 `lv-kit-capture.js` 懒分包（备份/恢复族并入 `lv-kit-vault.js`）；不改用户 Markdown，阶段 1 项按 cut line 顺延。验证与构建产物以发版记录/CI 为准（本地 Windows 快照与 Linux CI/Release 平台字节可能不同，以实际 Release 资产为准）。LP5（低频工作台拆包）按裁决 blocked，不在本版。
>
> 历史元数据说明：`devStatus` 的 12 ready / 8 skeleton / 13 planned 为长期 schema 元数据，不代表每个业务的现场成熟度。下面 2026-11-09 段落为历史快照，不再代表当前基线。

更新2026-11-09；版本0.5.194；开发基线`7527f04`，本次待统一提交：JH-R2-01快速记录建档复用DetachedRowIdentity，未知结果只核原ID、读失败不重放新增。未提交/推送/发版，不外推远端或真实宿主。

- 已实现主线：登记原生台账→规则提醒→完成/延后/续期→回原文/恢复；33 类台账中 12 ready/8 skeleton/13 planned 的 devStatus 为历史元数据，不代表每个业务的现场成熟度。
- 上轮ledger新增modal身份恢复和库存44px仍保留；本轮补齐另一个快速记录建档入口及其会话操作身份。
- 本地验证：快速记录真实服务回归（同名候选、读失败、缺身份、原ID回写）、类型/Svelte与标准生产构建；结果/hash见`D:\思源插件配套\二轮整改\2026-11-09\人脉管家常用-结果.md`。
- 待验：Android软键盘/返回/旋转/后台通知、双物理设备冲突、目标用户首录→办理→恢复。业务表空不等于代码不可用。
- 家庭共享细粒度权限/第三方实时票务账务等仍为规划，不能从通用台账注册推断已有。

任务顺序见TODO；ROADMAP、README版本段及旧波次均为历史来源，不能覆盖本页当前基线。

## 开放待办与历史归档（G0-3，2026-12-17）

- 当前开放待办只在本文件维护；历史 TODO/ROADMAP/backlog 池已移至 [docs/archive/README.md](archive/README.md)，原路径（除特殊说明外）保留短指针。
- 归档注记：旧 TODO 池（原 966 未勾）与 ROADMAP 历史快照仅作追溯，不重复排期；开放待办只在 docs/CURRENT-STATUS.md 维护。

## 当前发布版本（2026.12.33，已发布 GitHub Release id `490177242`）

- tag `v2026.12.32` 之后的本地提交：移动端空间与密度规范 v1（第一批，管家）——`src/index.scss` 末尾仅 `@media (max-width:640px)` 覆盖块（移动 token；顶栏副题省略、区块头单行 + 动作 34px 视觉/44px 命中、待办空态去双重 padding 162→75px、重要日子空态 50→46px、指标带 74→50px、快捷预设单行横滚 282→216px、置顶卡 120→108px；快速记录页头 77→53px、子分类 148→44px 单行横滚、字段 57.2→44px + 34px 快捷胶囊单行横滚、底栏两行 117→单行三键 65px；5 类带 1px 边框 34px 视觉控件 `::after` 显式 44px 高修复 border-box 42→44px，390/320/字体 130%/深色无溢出、桌面 1440×900 不变）；新增 `tests/core/mobile-density-v1.test.ts`；README 测试徽章同步 2507 passed。
- Release 实际构建（2026.12.33，GitHub Actions Linux，release id `490177242`）：`package.zip` **2060809 B** / SHA-256 `e1757e17066d9d8c678bcfea1ff1c90f9a6d12a5912a8c0ee5d6b84c367f602c`（tag CI 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2039565 B / `c401e5df…` 字节不同，以实际 Release 资产为准）。
- 本地验证记录：`pnpm check`、`pnpm build`、`check:bundle`、`smoke` 通过；全量 `pnpm test` 342 passed / 1 skipped（343 files）、2507 passed / 1 skipped（2508 tests）。

## 遗留编号速查（本仓相关）

- 已发布 `v2026.12.28`：`K-01` 通知套件零行为瘦身、`K-02` 罗盘拆 `lv-kit-capture.js` 懒分包（备份/恢复归 `lv-kit-vault.js`）。
- 本地候选（未发布）：`H-01` 滑动操作 chip 36→44px；`H-02` 卸载清 `lv_home_pending_shard_outbox_v1::*`；`Q-01` 层级令牌统一。
- 后移/属其他仓：`H-04`/`H-05`/`H-06`/`H-09` 本仓后移项；`P-08`（人脉）、`F-07`（闪卡）、`X-04`（常用）、`E-06`（考试）为其他仓后移项；完整清单见根仓方案 §六《12.22 遗留与验证债（逐项验收清单）》。

## 12.22 NOT_TESTED 与已知验证边界

以下均为验证债，**不得写成 PASS**：
- 12.22 走查 NOT_TESTED：管家引导 `.lv-start-guide` 横滑（种子未渲染）；桌面「新装默认 false 的已有用户种子态」动态子项。
- 真机/Android 模拟器：软键盘、返回键、旋转/安全区、`(hover:none)`、后台通知与真实触摸惯性未验收（AVD `coolapk` 可用，Chrome 访问评审内核待试）。
- 真实服务与多端：真实 AI provider/额度、跨设备同步冲突、双物理设备验证未验收；12.22 本轮未运行真机走查，不改用户 Markdown。
- 上列未测项不得用 12.22 自动化/无头走查结果替代。
