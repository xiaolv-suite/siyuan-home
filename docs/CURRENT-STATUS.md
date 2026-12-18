# 当前开发状态（唯一短摘要）

> **2026-12-18 当前事实（以此为准）**：版本 `v2026.12.28`（已发布 GitHub Release；`package.zip` 2035924 B / SHA-256 `971dc08827cb6d501da6689232d9655c33f7098c426d56358c7eac7da982760e`）；**33 类台账**（按 `devStatus` 为 12 ready / 8 skeleton / 13 planned）。本版承接 v2026.12.22，不新增功能：同步共享 lv-kit K-01 通知套件零行为瘦身与 K-02 罗盘 `lv-kit-capture.js` 懒分包（备份/恢复族并入 `lv-kit-vault.js`）；不改用户 Markdown，阶段 1 项按 cut line 顺延。验证与构建产物以发版记录/CI 为准（本地 Windows 快照与 Linux CI/Release 平台字节可能不同，以实际 Release 资产为准）。LP5（低频工作台拆包）按裁决 blocked，不在本版。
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
