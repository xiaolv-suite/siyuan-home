---
name: lv-home
description: 小驴管家（siyuan-home）只读 MCP 能力 lv_home：查询家庭模块统计、提醒、成员、备忘与软件库元数据；全部只读，不修改思源数据。
---

# 小驴管家 · lv_home 只读 MCP Skill

## 何时使用
- 用户询问家庭提醒/待办/到期事项、成员概况、快速备忘或软件库（软件清单）时。
- 需要按模块、紧急级别、成员、平台、分类、使用状态或收费模式筛选只读摘要时。
- 不要用于写入或修改家庭台账；本能力不提供写 action。

## MCP 能力
- 内核插件入口：`kernel.js`（`src/kernel.ts`）
- Capability：`lv_home`
- 工具名由思源内核拼装：`plugin__siyuan_home__lv_home__<hash>`
- 统一信封：成功 `{"ok":true,"action":"...","data":{...}}`；失败 `{"ok":false,"action":"...","error":{"code":"...","message":"..."}}`

### Actions（全部 `[read]`）
| action | 用途 | 主要参数 |
|---|---|---|
| `stats` | 启用模块、成员/提醒/备忘/台账/rowlog 聚合计数；`dataPartial` 表示读取失败或校验不完整 | 无 |
| `list_reminders` | 读取 hub 缓存提醒，按回收站/访客/健康隐私/可访问笔记本过滤 | `moduleId`、`level`(`overdue\|soon\|lead\|later`)、`memberId`、`includeMuted`、`limit`、`offset`/`cursor` |
| `list_members` | 家庭成员摘要；访客模式遮蔽姓名并隐藏生日/备注 | `role`(`self\|spouse\|partner\|child\|elder\|kin\|other`)、`limit`、`offset`/`cursor` |
| `list_memos` | 快速备忘摘要；默认过滤已完成项 | `includeDone`、`category`、`limit`、`offset`/`cursor` |
| `list_software` | 软件库只读分页检索（唯一真源在管家） | `query`、`category`、`platform`、`usageStatus`、`billing`、`limit`、`offset`/`cursor` |

分页上限：`limit` 1–50（默认 20）；`offset` 支持 0–100000，或使用上一页 `nextCursor`。

### 示例
```json
{"action":"stats"}
{"action":"list_reminders","level":"overdue","limit":20}
{"action":"list_software","query":"截图","platform":"win","usageStatus":"primary"}
```

## 安全与数据边界
- 全部 action 只读：不写任何存储、不改 Markdown、不写块属性。
- 尊重 `trash[]` 回收站、`guestModeActive` 访客模式与健康/育儿隐私占位；提醒行必须通过 `dbRef.notebook` 与实时 `blocks.box` 可访问校验，失败 fail-closed 隐藏。
- 不返回推送地址、头像图片、令牌/凭据、原始 base64、医疗明细或原始正文；自由文本脱敏并截断至 200 字。
- 无配置/读取失败时返回结构化结果或 `dataPartial:true`，不要把未知当作 0。

## 参考
- 内核定义：`src/kernel.ts`（`lv_home`）
- 软件库只读检索：`src/core/software.ts`
- 共享 MCP 封装：`src/libs/lv-kernel-mcp.ts`
