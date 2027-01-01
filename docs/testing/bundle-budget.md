# 单文件 bundle 体积预算（2026-12-13 制定 / 2027-01-02 基线收紧）

> 决策记录：把 `index.js` gzip 门禁从 **430,080 B（420 KiB）** 调整为
> **700,000 B 硬失败 / 660,000 B 告警 / 相对发布基线 +2% ratchet**。
> 执行器：`scripts/check-bundle-budget.mjs`；配置：`bundle-budget.json`。
> CI（`.github/workflows/ci.yml`）与 release（`.github/workflows/release.yml`）共用同一脚本。
> 2027-01-02：按 v2027.1.0 实测（613,424 B）将基线由 643,767 B 只降收紧为 613,424 B（2% 有效上限 625,692 B），hard/warn 阈值不变。

## 1. 为什么改

- 420 KiB 来自 Launchpad 5.5 时期的口径（420 KiB 预算 + R8–R28 加固留量），之后没有随版本维护。
- `v2026.12.15.2` 实际发布包 `index.js` raw 2,084,252 B / gzip 约 640 KB，
  超旧门禁约 49%。而该门禁在 12.14 / 12.15.1 / 12.15.2 三次 tag 上都是 `skipped`
  （前一步 Unit tests 已经失败），等于从未执行。
- 旧门禁用 `gzip -c dist/index.js | wc -c`，输出随 gzip 实现/版本漂移
  （同一份 `12.15.2` 产物本机复算：Git gzip 1.13 `-6` = 635,456 B、`-9` = 634,375 B；
  Node 24 `zlib.gzipSync` level 6 = 639,148 B；记录中的 643,767 B 无法用本机任一实现复现）。
  **因此新门禁固定口径为 `node:zlib gzipSync(file, { level: 6 }).length`**，
  Windows 与 ubuntu-24.04 结果一致、可复算。

## 2. 三道约束

| 约束 | 值 | 行为 |
|---|---|---|
| 硬失败 `hardMaxBytes` | 700,000 B | 超即 `exit 1` |
| 告警 `warnAtBytes` | 660,000 B | 打印 `::warning::`，不失败 |
| ratchet | 基线 613,424 B × 1.02 = 625,692 B | 超即 `exit 1` |

有效上限 = `min(hardMaxBytes, ratchetLimit)`。当前产物（613,455 B）PASS，距 ratchet 上限余 12,237 B。

## 3. baseline 规则

- **只降不升**：`node scripts/check-bundle-budget.mjs --update-baseline`
  仅在当前值 **小于** 基线时写入，否则拒绝（防止 CI 或脚本把门禁往上抬）。
- 只在**发布时**由维护者手动执行；CI 只读取，不带 `--update-baseline`。
- 调高硬上限 / 告警线属于预算评审，必须改 `bundle-budget.json` 并留记录，不允许 CI 自动改。

## 4. 后续（未完成，另立任务）

- 单文件是当前加载器硬约束，动态 chunk 需单独评审（见 CI 门禁名 `single-file mandatory`）。
- 结构性瘦身路径：伴随插件拆分（`package.zip` 已有 `lv-kit-compass.js` / `lv-kit-ba-store.js` 先例）、
  `lv-notice-kit` / `lv-ai-router` / `diary-envelope` 的按需初始化与去重。
- 建议在两个 minor 内交出 metafile 体积归因（`pnpm check:bundle` 可先给源文件排行）。
