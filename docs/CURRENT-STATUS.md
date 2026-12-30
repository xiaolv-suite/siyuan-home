# 当前开发状态（唯一短摘要）

> **2026-12-31 发布口径（v2026.12.67，已发布 GitHub Release id `504360177`）**：12.67 管家仓——同步根仓 `794fb398`（12.67-A 真实版本注入 + 微核 runtime 注入去重、12.67-B 设置台/Doctor a11y 修复、experience-gate 44px 伪元素热区门禁修复；Stage B PR #122）；home-chunks rev 回填 2026.12.67。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 tracked `package.zip.sha256`（已按 Release 实际资产回写）。
- Release 实际构建（2026-12-31，GitHub Actions Linux，Release id `504360177`，published `2026-12-30T18:35:00Z`）：`package.zip` **2107863 B** / SHA-256 `6aebb1387cf94c0f2a60ec53d2bcff3679ffda7169b08df9039b26e00ec51997`（`v2026.12.67` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `d2274f26d611e4eb47ce7f98673c0e2a1a49786c5c7fff9b9c56080307bc0982`；本地 Windows 快照未单独记录，以实际 Release 资产为准）；`release-provenance.json` 8268 B / SHA-256 `afa6a6cdac8f199f9c5cedfab32e684f8c3b57877025cdbd3b0230336e3c6f4c`。
- 版本与验证：`package.json` / `plugin.json` / 源码版本回退常量 / home-chunks manifest+rev / 中英文 README / `release-notes-draft.md` 同步 `2026.12.67`；`pnpm check`（metadata 2026.12.67）、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke` 由 PR CI 复核；发布资产以 `v2026.12.67` tag CI Release 实际资产为准。

> **2026-12-30 发布口径（v2026.12.66，已发布 GitHub Release id `504107757`）**：12.66 管家仓——axe-core 无障碍门禁（PR #118：16 场景 1440×900/390×844 浅深，critical/serious=0，修 reminder-card 隐藏 swipe 区 `inert` 与 member-card 可访问名称）；同步根仓 `88387c20`（PR #45 / T-W4-08）Stage B 的 `public/lv-kit-compass-settings.js` 与 lock（PR #119）；home-chunks rev 回填 2026.12.66。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 tracked `package.zip.sha256`（已按 Release 实际资产回写）。
- Release 实际构建（2026-12-30，GitHub Actions Linux，Release id `504107757`，published `2026-12-30T15:13:14Z`）：`package.zip` **2106642 B** / SHA-256 `7329d8aff53956d504c9c56d58b0d58b3989551f535da9adc755ce79689841cc`（`v2026.12.66` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `c1fd5ed521f854e0409b63848137dc8a3fae25106249b91501f83a6c97ef3c3c`；本地 Windows 快照未单独记录，以实际 Release 资产为准）；`release-provenance.json` 8268 B / SHA-256 `154985859d83795a7f9e0692a0e1e2cf2117ea8ce5a3ab7c2e7b792e15c7452c`。
- 版本与验证：`package.json` / `plugin.json` / 源码版本回退常量同步 `2026.12.66`；`pnpm check`、全量 `pnpm test`、`pnpm build`、`pnpm check:bundle`、`pnpm verify:loader`、`pnpm smoke` 由 PR CI 复核；发布资产以 `v2026.12.66` tag CI Release 实际资产为准。

> **2026-12-30 发布口径（v2026.12.65，已发布 GitHub Release id `503818786`）**：12.65 管家仓——面板弹窗内移动端成员胶囊残存修复（PR #114：视觉 32px + 透明 44px 热区、gap 8 / padding 2+14、无新增 !important 585/585）+ README 中英文 MCP 互链；同步根仓 `11d555b8`（PR #43）Stage B 的 `public/lv-kit-compass.js` 与 lock（PR #115，动作坞恢复到磁贴上方）；home-chunks rev 回填 2026.12.65。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 `package.zip.sha256`（已按 Release 实际资产回写）。本地验证/构建实测见 `CHANGELOG.md` 顶部与下文。

- Release 实际构建（2026-12-30，GitHub Actions Linux，Release id `503818786`，published `2026-12-30T11:18:14Z`）：`package.zip` **2104300 B** / SHA-256 `3740f30dd3471060768291f67764518eb7c988463a24aaefbc3e2838525f8002`（`v2026.12.65` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `74c76dca2fe94f9df8e2c5d0af27dedf5bfc669d51727eb498b2f9fd8a9e50b9`；本地 Windows 2026.12.65 快照 2082214 B，字节不同，以实际 Release 资产为准）；`release-provenance.json` 8268 B / SHA-256 `f267961bcdeab5bbb619fc4dc0c690d8f9d016dc70f1ef18d53032933317b045`。
- 本地构建（2026-12-30，Windows，v2026.12.65 发版准备）：`dist/index.js` 1918281 B（gzip 603775 B，ratchet 上限 656642 B 余 52867 B，hard 700000 B 余 96225 B）、`dist/index.css` 424436 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2860 B（version 2026.12.65）、`package.zip` 2082214 B / SHA-256 `9b2a789b6185847d8fa15600cda66d5423b5b6063aa695be632ac9366b1699f7`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写，entries=33）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.65 chunk rev；`pnpm check` PASS（metadata OK: siyuan-home v2026.12.65）、`pnpm build` PASS、`pnpm check:bundle` PASS（603775 ≤ 656642）。


> **2026-12-30 发布口径（v2026.12.64，已发布 GitHub Release id `503613862`）**：Wave 4/44px 收口管家仓——移动端成员筛选胶囊与置顶/成员徽标视觉收紧 + 透明 44px 热区（PR #110）；同步根仓 `30d1624d` lv-kit 44px 罗盘/胶囊/触钮与 `lv-ui`（PR #111）；home-chunks rev 回填 2026.12.64。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 `package.zip.sha256`（已按 Release 实际资产回写）。本地验证/构建实测见 `CHANGELOG.md` 顶部与下文。

- Release 实际构建（2026-12-30，GitHub Actions Linux，Release id `503613862`，published `2026-12-30T08:09:51Z`）：`package.zip` **2103448 B** / SHA-256 `0324401cac21eb64b500fc109f9d271672aeb1076316398adaba3c2981ab2577`（`v2026.12.64` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `dea9ce51a5a7141a7b707233f37c8c0039c678821bea7184e6927030edbd4523`；本地 Windows 2026.12.64 快照 2082890 B，字节不同，以实际 Release 资产为准）；`release-provenance.json` 8268 B / SHA-256 `661d225d9274734ea8437ec6656486d4ec224a0898bc65008af2420be6c8ad4c`。
- 本地构建（2026-12-30，Windows，v2026.12.64 发版准备）：`dist/index.js` 1918281 B（gzip 603776 B，ratchet 上限 656642 B 余 52866 B，hard 700000 B 余 96224 B）、`dist/index.css` 424400 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2860 B（version 2026.12.64）、`package.zip` 2082890 B / SHA-256 `5b5566cc477836255415fb0a3d037f57fc9cca7189645b68c45691ff9e49528c`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写，entries=33）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.64 chunk rev；`pnpm check` PASS（versions 2026.12.64）、`pnpm build` PASS、`pnpm check:bundle` PASS（603776 ≤ 656642）。

> **2026-12-30 发布口径（v2026.12.62，已发布 GitHub Release id `503383966`）**：Wave 4 管家仓——接入共享微核 shim 金丝雀（`lv-kit-shim.ts` / `wave4-canary-shim.ts` + 外置 `public/lv-kit-runtime.js`）；单变量升级 `siyuan` 1.2.9 → 1.3.0 并对齐 `Plugin.i18n` 类型；同步 Wave 4 Stage A0/B 共享 `lv-kit`（42 项 lock，罗盘主区默认都显示/可分标签、记事页紧凑胶囊与 × 修复、移动磁贴 CSS 回归修复、`lv-notice-kit` 新增 `compassMainLayout` 默认 both）；回填 2026.12.62 home-chunks rev。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 lv-kit 托管文件；`package.zip.sha256` 已按 Release 实际资产回写。本地验证/构建实测见 `CHANGELOG.md` 顶部与下文。

- Release 实际构建（2026-12-30，GitHub Actions Linux，Release id `503383966`，published `2026-12-30T03:40:27Z`）：`package.zip` **2103700 B** / SHA-256 `e4f145aff4499ad5cbda3f60c2fb3d4307ccba0aa387a725bf4908285133f74e`（`v2026.12.62` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `4e7132e5d06399fb54925bc4e8cb8d9e835abc90639bc85db8734476667c20f3`；本地 Windows 2026.12.62 快照 2081454 B，字节不同，以实际 Release 资产为准）；`release-provenance.json` 8268 B / SHA-256 `61b49270bbdb3b8886b15b05f8e7c6a15e5af514982ce921ee5fd9cb6fcb2fae`。
- 本地构建（2026-12-30，Windows，v2026.12.62 发版准备）：`dist/index.js` 1918281 B（gzip 603774 B，ratchet 上限 656642 B 余 52868 B，hard 700000 B 余 96226 B）、`dist/index.css` 423202 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2860 B（version 2026.12.62）、`package.zip` 2081454 B / SHA-256 `955dbade03bce43d37e6c21977341749377ffac4b7867d30481e953b19a96f9c`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写，entries=33）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.62 chunk rev；`pnpm check` PASS（tsc 双配置 + svelte-check 0 errors / 193 warnings + i18n 3278 keys aligned + `metadata OK: siyuan-home v2026.12.62` + audit 0）、`pnpm build` PASS、`pnpm check:bundle` PASS（603774 ≤ 656642）、全量 `pnpm test` 360 passed / 1 skipped files、2631 passed / 1 skipped tests、`pnpm test:ecosystem:reliability` 81/81、`node scripts/check-redlines.mjs` exit 0、`pnpm verify:loader`、`pnpm smoke`、`bazaar-release-preflight --tag v2026.12.62`（BAZAAR_PREFLIGHT_OK 2081454 B）与 devkit `bazaar-check --version 2026.12.62`（BAZAAR_GATE_OK，issues=0，entries=33）通过

> **2026-12-30 发布口径（v2026.12.61，已发布 GitHub Release id `503123220`）**：Wave 3 架构治本：`diary-envelope.ts` 拆为 `types` / `transport` / `outbox` / `reconcile` / `events` 五域兼容门面；停用 rowlog 写盘后旧日记追写旁路（仅保留车辆台账 SQL 文档区块同步）；统一全域附件限额（单文件 10 MB / 单字段 20 个 / 车辆照片 5 MB）与 PDF 预览安全（同源 `/assets/`、关闭工具栏与导航面、`no-referrer`）；同步 Wave 3 Stage B lv-kit（42 项 lock、6 个新 core 原语、notice-kit/compass 瘦身）；修复 CalVer 确定性 zip mtime 不跨年。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与 lv-kit 托管文件。本地验证/构建实测见 `CHANGELOG.md` 顶部与下文。

- Release 实际构建（2026-12-29，GitHub Actions Linux，Release id `503123220`，published `2026-12-29T22:37:46Z`）：`package.zip` **2096172 B** / SHA-256 `489ad5a531a06226a3761a46427fdf1c52a8d7d01be6bbe323088fe9de5721c9`（`v2026.12.61` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `225887149b08e48fb9053e8efc5644ca454bc00b89757697bedc77d071571508`；本地 Windows 2026.12.61 快照 2074819 B 字节不同，以实际 Release 资产为准）；`release-provenance.json` 8009 B / SHA-256 `b6aa42a01a9ac53f732df786c67b3613f8e77bce35537ecf99478750d34d8db3`。
- 本地构建（2026-12-30，Windows，v2026.12.61 发版准备）：`dist/index.js` 1911051 B（gzip 601300 B，ratchet 上限 656642 B 余 55342 B，hard 700000 B 余 98700 B）、`dist/index.css` 423202 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2833 B（version 2026.12.61）、`package.zip` 2074819 B / SHA-256 `3fc601e61b3502b558e9a986fabd9e874737e88a33e67b63c2352fc77d87ab49`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写，entries=32，条目 mtime 2026-12-31 12:01 不跨年）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.61 chunk rev；`pnpm check` PASS、`pnpm build` PASS、`pnpm check:bundle` PASS（601300 ≤ 656642）、全量 `pnpm test` 359 passed / 1 skipped files、2625 passed / 1 skipped tests、`pnpm test:ecosystem:reliability` 81/81、`node scripts/check-redlines.mjs` exit 0、`pnpm verify:loader`、`pnpm smoke`、`bazaar-release-preflight --tag v2026.12.61`（BAZAAR_PREFLIGHT_OK）与 devkit `bazaar-check --version 2026.12.61`（BAZAAR_GATE_OK，issues=0，entries=32）通过。

> **2026-12-29 发布口径（v2026.12.60，已发布 GitHub Release id `502704953`）**：Wave 2 统一底座同步（Stage B lv-kit 36 项 lock，含 6 个新 core 原语）；用户可见报错统一 `sanitizeLvUserError` 可读脱敏；引导建库分步进度与取消；接入共享 IME/农历/并发原语并收敛硬编码色值；原样同步新版 `check-redlines.mjs` 与 CI/元数据切片。不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与门禁基线。本地验证/构建实测见 `CHANGELOG.md` 顶部与下文。
- Release 实际构建（2026-12-29，GitHub Actions Linux，Release id `502704953`，published `2026-12-29T16:47:10Z`）：`package.zip` **2093731 B** / SHA-256 `23dc3eba3cc4308754766e05615bd80723b05264e80fecaf73eeee1680915014`（`v2026.12.60` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `a647dcaa4ab1fba9c070ec396c57760e5b3ee4538a0a258ecb166751e3493281`；本地 Windows 2026.12.60 快照 2071990 B 字节不同，以实际 Release 资产为准）；`release-provenance.json` 8009 B / SHA-256 `e3a597406569c8068fb8e2c746ae2d6a8132fef33c8be7b0f93129ee1a1fcaca`。
- 本地构建（2026-12-29，Windows，v2026.12.60 发版准备）：`dist/index.js` 1908329 B（gzip 600240 B，ratchet 上限 656642 B 余 56402 B，hard 700000 B 余 99760 B）、`dist/index.css` 423202 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2833 B（version 2026.12.60）、`package.zip` 2071990 B / SHA-256 `e900038dd3a9f1d71e037370cd688640ec8169b5211e81ee01b98bbeacbd2514`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.60 chunk rev；`pnpm check` PASS（tsc 双配置 + svelte-check 0 errors + i18n 3275 keys aligned + `metadata OK: siyuan-home v2026.12.60` + audit 0）、`pnpm build` PASS、`pnpm check:bundle` PASS（600240 ≤ 656642）、全量 `pnpm test` 359 passed / 1 skipped files、2622 passed / 1 skipped tests、`pnpm test:ecosystem:reliability` 81/81、`node scripts/check-redlines.mjs` exit 0、`pnpm verify:loader`、`pnpm smoke`、`bazaar-release-preflight --tag v2026.12.60`（BAZAAR_PREFLIGHT_OK）与 devkit `bazaar-check --version 2026.12.60`（BAZAAR_GATE_OK，issues=0，entries=32）通过。

> **2026-12-29 发布口径（v2026.12.57，已发布 GitHub Release id `502145585`）**：日记坏分片 `DiaryCorruptError` 隔离索引/设置页隔离导出；AV `setCell` 乐观锁冲突弹窗 + 行内编辑/库存步进；3 处 XSS 修复（宠物卡片/家务履历/FormWrap）；导入前备份 fail-closed 回读；成员生日本地 `localDateKey` 修复；13 个 `planned` 模块默认折叠 + `MODULES.md`；Wave 1b 共享 lv-kit/`check-redlines.mjs`/CI 对齐；`settings-maintenance.ts` 3 处 notify-call-cjk 改具名占位替换归零（根仓 pins PR #23 阻塞修复）。不改用户 Markdown、桌面 1440×900 布局、预算 JSON、共享 kit 与门禁基线。本地验证/构建实测见 `CHANGELOG.md` 顶部与下文。

- 本地构建（2026-12-29，Windows，v2026.12.57 发版准备）：`dist/index.js` 1904537 B（gzip 598435 B，ratchet 上限 656642 B 余 58207 B，hard 700000 B 余 101565 B）、`dist/index.css` 422870 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2443 B（version 2026.12.57）、`package.zip` 2073620 B / SHA-256 `644085049b7511e1a703fe36e821c43e850089ee0a488c2565faec4e5d6330d2`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.57 chunk rev；`pnpm check` PASS（tsc 双配置 + svelte-check 0 errors + i18n 3271 keys aligned + `metadata OK: siyuan-home v2026.12.57` + audit 0）、`pnpm build` PASS、`pnpm check:bundle` PASS（598435 ≤ 656642）、全量 `pnpm test` 357 passed / 1 skipped files、2606 passed / 1 skipped tests、`pnpm test:ecosystem:reliability` 81/81、`node scripts/check-redlines.mjs` exit 0、`pnpm verify:loader`、`pnpm smoke` 与 bazaar preflight/bazaar-check 见发版记录。
- Release 实际构建（2026-12-29，GitHub Actions Linux，Release id `502145585`，published `2026-12-29T09:26:06Z`）：`package.zip` **2095369 B** / SHA-256 `febfa8afa7fde937f3826760db8ac06b56762cb30a7675aaa9088494fea1ea5d`（`v2026.12.57` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `c94101fccf6c311cc830bf36bd6e8fd1cf06f583b001808c43d0d1ebb0b76920`；本地 Windows 2026.12.57 快照 2073620 B 字节不同，以实际 Release 资产为准）。

> **发布状态口径（2026-12-29）**：已发布的是 `v2026.12.34`（GitHub Release id `491277206`；Linux CI `package.zip` 2064116 B / SHA-256 `57a6b396ddf870780d282897496ce6019e2120266df39e1a9363c301942d403e`；本地 Windows 快照 2042963 B / `059bfe42…` 不同，以 Release 为准）、`v2026.12.36`（GitHub Release id `493091693`；Linux CI `package.zip` 2050434 B / SHA-256 `5ad5d88bd8a5d689bc79f5854cb36a8c06065d57999ff88b5208145714095127`；本地 Windows 快照 2029042 B / `db31e6e1…` 不同，以 Release 为准）与 `v2026.12.37`（GitHub Release id `494515759`；Linux CI `package.zip` 2050848 B / SHA-256 `dd75c49bea4de259f0793eaec5e6cbe278b25cc51e61431df2319cbc27e19d58`；本地 Windows 快照 2029422 B / `13b184c9…` 不同，以 Release 为准）、`v2026.12.38`（GitHub Release id `495465630`；Linux CI `package.zip` 2053054 B / SHA-256 `d27abf803d624463c37b35ed4e18f14c0725fd8371ed9dab7433eaed1f048dc7`；本地 Windows 快照 2031552 B / `fa80fbda…` 不同，以 Release 为准）、`v2026.12.39`（GitHub Release id `495799362`；Linux CI `package.zip` 2054476 B / SHA-256 `b1b723f403b87f7c7f77f89c9965821274e5d9b39efca42bbbfb4be4f829e7c5`；本地 Windows 快照 2032913 B / `773cf4f0…` 不同，以 Release 为准）、`v2026.12.40`（GitHub Release id `496083609`；Linux CI `package.zip` 2056254 B / SHA-256 `f487821bdbcebe1d01343df726194ff58c54f187632b157a9964f81c43b31ee8`；本地 Windows 快照 2034630 B / `c97f2eab…` 不同，以 Release 为准）、`v2026.12.41`（GitHub Release id `496457413`；Linux CI `package.zip` 2055694 B / SHA-256 `221726eee44748eea8fc6b296b3c00a94cdde9354fc8c96901234465f45c6c9a`；本地 Windows 快照 2034070 B / `4b7bd281…` 不同，以 Release 为准）、`v2026.12.42`（GitHub Release id `496753496`，published `2026-12-25T00:18:38Z`；Linux CI `package.zip` 2055849 B / SHA-256 `4f424f100c0d13774f7a24e707bf428e5b870e494a2c95a067ea16a8f95aad84`；`package.zip.sha256` 78 B asset digest `bede5c728e7c7b1b5081410c4dc2beea6070fbe0bfa24544a59783f8820ecb78`；本地 Windows 快照 2034231 B / `4105f930…` 不同，以 Release 为准）、`v2026.12.43`（GitHub Release id `496884722`，published `2026-12-25T03:24:11Z`；Linux CI `package.zip` 2064780 B / SHA-256 `2c9d12c6a52c353fa45d2b7339c4deb6a780529004d5d6eada7a29e325fb6bab`；`package.zip.sha256` 78 B asset digest `8b698f56143e4dada4d59a31ae43f4ef7ec082a87e70a10ec9b40249a22c927e`；本地 Windows 快照 2043087 B / `cd8c554e…` 不同，以 Release 为准）。`v2026.12.48` 已发布 GitHub Release（release id `499214722`，published `2026-12-27T05:33:14Z`，CI 实测资产与 sidecar 已回写；未同步 live）；`v2026.12.51` 已发布 GitHub Release（release id `500172080`，published `2026-12-28T00:35:29Z`，CI 实测资产与 sidecar 已回写；未同步 live）；`v2026.12.54`（2026-12-28 tag，commit `bb311258`）的 GitHub Release 在 Post-verify（`verify-loader-semantics`）失败、未生成 Release，tag 不复用/不移动，内容并入 `v2026.12.55`；`v2026.12.55` 已发布 GitHub Release（release id `501294405`，published `2026-12-28T18:28:27Z`；Linux CI `package.zip` **2087629 B** / SHA-256 `036391b77eddd70e96fa3bf0417fc3d8ed22c02489a88983ab2cb632d2392d68`；`package.zip.sha256` 78 B asset digest `0bd019452115a360015edcb67a03a7a3d649076891eff9052b88caa550f71a26`；本地 Windows 快照 2066285 B 不同，以 Release 为准；已按 Release 实际值回写）；`v2026.12.56` 已发布 GitHub Release（release id `501755552`，published `2026-12-29T02:17:55Z`；Linux CI `package.zip` **2087974 B** / SHA-256 `c9f2f2fb630a14c5c7b0e61887d44e2149a6a46f11f667bc3ce0794e5aa00b48`；`package.zip.sha256` 78 B asset digest `1f1cdc04e9c1825c0fa834bc03ba442b6ebe08c12828c389abdd2d26c2be2108d`；本地 Windows 快照 2066627 B 不同，以 Release 为准；已按 Release 实际值回写），`package.json` / `plugin.json` 与 src 版本常量均为 `2026.12.56`，见下方发布记录。下面「2026-12-18 当前事实」及历史段落描述的是 `v2026.12.28` 及更早基线，本版增量见文末。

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

## 当前发布版本（2026.12.67，已发布 GitHub Release id `504360177`）

- 2026.12.67 管家：同步根仓 `794fb398`（12.67-A 真实版本注入 + 微核 runtime 注入去重、12.67-B 设置台/Doctor a11y、experience-gate 44px 伪元素热区门禁修复；Stage B PR #122）与 home-chunks rev 回填 2026.12.67。
- Release 实际构建（2026-12-31，GitHub Actions Linux，Release id `504360177`，published `2026-12-30T18:35:00Z`）：`package.zip` **2107863 B** / SHA-256 `6aebb1387cf94c0f2a60ec53d2bcff3679ffda7169b08df9039b26e00ec51997`（`v2026.12.67` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `d2274f26d611e4eb47ce7f98673c0e2a1a49786c5c7fff9b9c56080307bc0982`；本地 Windows 快照未单独记录，以实际 Release 资产为准）；`release-provenance.json` 8268 B / SHA-256 `afa6a6cdac8f199f9c5cedfab32e684f8c3b57877025cdbd3b0230336e3c6f4c`。
- 本地验证（2026-12-31）：`pnpm check`、`pnpm build`、`pnpm check:bundle`、全量 `pnpm test`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability` 由 PR CI 复核；最终发行资产以 `v2026.12.67` tag CI Release 为准。

## 当前发布版本（2026.12.66，已发布 GitHub Release id `504107757`）

- 2026.12.66 管家：axe-core 无障碍门禁（PR #118：16 场景 1440×900/390×844 浅深，critical/serious=0；修 reminder-card 隐藏 swipe 区 `inert` 与 member-card 可访问名称）、Stage B sync-kit 同步 `public/lv-kit-compass-settings.js` 与 lock（PR #119，根仓 `88387c20`，T-W4-08 Doctor 反馈闭环）与 home-chunks rev 回填 2026.12.66。
- Release 实际构建（2026-12-30，GitHub Actions Linux，Release id `504107757`，published `2026-12-30T15:13:14Z`）：`package.zip` **2106642 B** / SHA-256 `7329d8aff53956d504c9c56d58b0d58b3989551f535da9adc755ce79689841cc`（`v2026.12.66` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `c1fd5ed521f854e0409b63848137dc8a3fae25106249b91501f83a6c97ef3c3c`；本地 Windows 快照未单独记录，以实际 Release 资产为准）；`release-provenance.json` 8268 B / SHA-256 `154985859d83795a7f9e0692a0e1e2cf2117ea8ce5a3ab7c2e7b792e15c7452c`。
- 本地验证（2026-12-30）：`pnpm check`、`pnpm build`、`pnpm check:bundle`、全量 `pnpm test`、`pnpm verify:loader`、`pnpm smoke`、`pnpm test:ecosystem:reliability` 由 PR CI 复核；最终发行资产以 `v2026.12.66` tag CI Release 为准。

## 当前发布版本（2026.12.65，已发布 GitHub Release id `503818786`）

- 2026.12.65 管家：面板弹窗内移动端成员胶囊残存修复（PR #114：视觉 32px + 透明 44px 热区、gap 8 / padding 2+14、不新增 !important 585/585）+ README 中英文 MCP 互链、Stage B sync-kit 同步 `public/lv-kit-compass.js` 与 lock（PR #115，根仓 `11d555b8`，动作坞恢复到磁贴上方）与 home-chunks rev 回填 2026.12.65。
- Release 实际构建（2026-12-30，GitHub Actions Linux，Release id `503818786`，published `2026-12-30T11:18:14Z`）：`package.zip` **2104300 B** / SHA-256 `3740f30dd3471060768291f67764518eb7c988463a24aaefbc3e2838525f8002`（`v2026.12.65` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `74c76dca2fe94f9df8e2c5d0af27dedf5bfc669d51727eb498b2f9fd8a9e50b9`；本地 Windows 2026.12.65 快照 2082214 B，字节不同，以实际 Release 资产为准）；`release-provenance.json` 8268 B / SHA-256 `f267961bcdeab5bbb619fc4dc0c690d8f9d016dc70f1ef18d53032933317b045`。
- 本地验证（2026-12-30）：`pnpm check` PASS（metadata OK: siyuan-home v2026.12.65）、`pnpm build` PASS、`pnpm check:bundle` PASS（603775 ≤ 656642）、全量 `pnpm test`、`pnpm verify:loader`、`pnpm smoke`、`node scripts/check-redlines.mjs` exit 0、`pnpm test:ecosystem:reliability` 81/81、`bazaar-release-preflight --tag v2026.12.65` 与 devkit `bazaar-check --version 2026.12.65` 见实际执行结果；最终发行资产以 `v2026.12.65` tag CI Release 为准。

## 当前发布版本（2026.12.64，已发布 GitHub Release id `503613862`）

- 2026.12.64 管家：移动端成员筛选胶囊与置顶/成员徽标视觉收紧 + 透明 44px 热区（PR #110）、Stage B sync-kit 同步 lv-kit 44px 罗盘/胶囊/触钮与 `lv-ui`（PR #111，根仓 `30d1624d`）与 home-chunks rev 回填。
- Release 实际构建（2026-12-30，GitHub Actions Linux，Release id `503613862`，published `2026-12-30T08:09:51Z`）：`package.zip` **2103448 B** / SHA-256 `0324401cac21eb64b500fc109f9d271672aeb1076316398adaba3c2981ab2577`（`v2026.12.64` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `dea9ce51a5a7141a7b707233f37c8c0039c678821bea7184e6927030edbd4523`；本地 Windows 2026.12.64 快照 2082890 B，字节不同，以实际 Release 资产为准）；`release-provenance.json` 8268 B / SHA-256 `661d225d9274734ea8437ec6656486d4ec224a0898bc65008af2420be6c8ad4c`。
- 本地验证（2026-12-30）：`pnpm check` PASS、`pnpm build` PASS、`pnpm check:bundle` PASS（603776 ≤ 656642）、`verify:loader` PASS、`smoke` PASS、`node scripts/check-redlines.mjs` exit 0、`bazaar-release-preflight --tag v2026.12.64` 与 devkit `bazaar-check --version 2026.12.64` 均通过；最终发行资产以 `v2026.12.64` tag CI Release 为准。

## 当前发布版本（2026.12.62，已发布 GitHub Release id `503383966`）

- 2026.12.62 管家：Wave 4 微核 shim 金丝雀接入（`lv-kit-shim.ts` / `wave4-canary-shim.ts` + 外置 `public/lv-kit-runtime.js`）、`siyuan` 1.2.9 → 1.3.0 单变量升级、Stage A0/B 共享 lv-kit 42 项 lock（罗盘主区默认都显示/可分标签、记事页紧凑胶囊与 × 修复、移动磁贴 CSS 回归修复、通知配置 `compassMainLayout`）与 home-chunks rev 回填。
- Release 实际构建（2026-12-30，GitHub Actions Linux，Release id `503383966`，published `2026-12-30T03:40:27Z`）：`package.zip` **2103700 B** / SHA-256 `e4f145aff4499ad5cbda3f60c2fb3d4307ccba0aa387a725bf4908285133f74e`（`v2026.12.62` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `4e7132e5d06399fb54925bc4e8cb8d9e835abc90639bc85db8734476667c20f3`；本地 Windows 2026.12.62 快照 2081454 B，字节不同，以实际 Release 资产为准）；`release-provenance.json` 8268 B / SHA-256 `61b49270bbdb3b8886b15b05f8e7c6a15e5af514982ce921ee5fd9cb6fcb2fae`。
- 本地验证（2026-12-30）：`pnpm check` PASS、`pnpm build` PASS、`pnpm check:bundle` PASS（603774 ≤ 656642）、全量 `pnpm test` 360 passed + 1 skipped files / 2631 passed + 1 skipped tests、`ecosystem-reliability` 81/81、`verify:loader` PASS、`smoke` PASS、`node scripts/check-redlines.mjs` exit 0、bazaar preflight/bazaar-check 均通过；最终发行资产以 `v2026.12.62` tag CI Release 为准。

## 当前发布版本（2026.12.61，已发布 GitHub Release id `503123220`）

- 2026.12.61 管家：Wave 3 diary-envelope 五域拆分与兼容门面、停用 rowlog 旧日记追写旁路、全域附件限额与 PDF 预览安全、Stage B lv-kit 42 项 lock、确定性 package.zip 与 CalVer mtime 修复。
- Release 实际构建（2026-12-29，GitHub Actions Linux，Release id `503123220`，published `2026-12-29T22:37:46Z`）：`package.zip` **2096172 B** / SHA-256 `489ad5a531a06226a3761a46427fdf1c52a8d7d01be6bbe323088fe9de5721c9`（`v2026.12.61` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `225887149b08e48fb9053e8efc5644ca454bc00b89757697bedc77d071571508`；本地 Windows 2026.12.61 快照 2074819 B 字节不同，以实际 Release 资产为准）；`release-provenance.json` 8009 B / SHA-256 `b6aa42a01a9ac53f732df786c67b3613f8e77bce35537ecf99478750d34d8db3`。
- 本地验证（2026-12-30）：`pnpm check` PASS、`pnpm build` PASS、`pnpm check:bundle` PASS（601300 ≤ 656642）、全量 `pnpm test` 359 passed + 1 skipped files / 2625 passed + 1 skipped tests、`ecosystem-reliability` 81/81、`verify:loader` PASS、`smoke` PASS、`node scripts/check-redlines.mjs` exit 0、bazaar preflight/bazaar-check 均通过；最终发行资产以 `v2026.12.61` tag CI Release 为准。

## 当前发布版本（2026.12.60，已发布 GitHub Release id `502704953`）

- 2026.12.60 管家：Wave 2 统一底座同步（Stage B lv-kit 36 项 lock，含 6 个新 core 原语）；用户可见报错统一 `sanitizeLvUserError` 可读脱敏；引导建库分步进度与取消；接入共享 IME/农历/并发原语并收敛硬编码色值；原样同步新版 `check-redlines.mjs` 与 CI/元数据切片。
- Release 实际构建（2026-12-29，GitHub Actions Linux，Release id `502704953`，published `2026-12-29T16:47:10Z`）：`package.zip` **2093731 B** / SHA-256 `23dc3eba3cc4308754766e05615bd80723b05264e80fecaf73eeee1680915014`（`v2026.12.60` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `a647dcaa4ab1fba9c070ec396c57760e5b3ee4538a0a258ecb166751e3493281`；本地 Windows 2026.12.60 快照 2071990 B 字节不同，以实际 Release 资产为准）；`release-provenance.json` 8009 B / SHA-256 `e3a597406569c8068fb8e2c746ae2d6a8132fef33c8be7b0f93129ee1a1fcaca`。
- 本地验证（2026-12-29）：`pnpm check` PASS、`pnpm build` PASS、`pnpm check:bundle` PASS（600240 ≤ 656642）、全量 `pnpm test` 359 passed + 1 skipped files / 2622 passed + 1 skipped tests、`ecosystem-reliability` 81/81、`verify:loader` PASS、`smoke` PASS、`node scripts/check-redlines.mjs` exit 0、bazaar preflight/bazaar-check 均通过；最终发行资产以 `v2026.12.60` tag CI Release 为准。

## 当前发布版本（2026.12.57，已发布 GitHub Release id `502145585`）

- 2026.12.57 管家：日记坏分片 `DiaryCorruptError` 隔离索引/设置页隔离导出；AV `setCell` 乐观锁冲突弹窗 + 行内编辑/库存步进；宠物卡片/家务履历/FormWrap 3 处 XSS 修复；导入前备份 fail-closed 回读；成员生日本地 `localDateKey` 修复；13 个 `planned` 模块默认折叠 + `MODULES.md`；Wave 1b 共享 lv-kit/`check-redlines.mjs`/CI 对齐；`settings-maintenance.ts` 3 处 notify-call-cjk 改具名占位替换归零（不抬根仓基线）。
- 版本与文档已升版 `2026.12.57`（`package.json` / `plugin.json` / 3 处 `PLUGIN_VERSION` 回退常量 / `tests/baseline.test.ts` / README 双语 / CHANGELOG / 本文件 / `release-notes-draft.md`）。
- Release 实际构建（2026-12-29，GitHub Actions Linux，Release id `502145585`，published `2026-12-29T09:26:06Z`）：`package.zip` **2095369 B** / SHA-256 `febfa8afa7fde937f3826760db8ac06b56762cb30a7675aaa9088494fea1ea5d`（`v2026.12.57` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `c94101fccf6c311cc830bf36bd6e8fd1cf06f583b001808c43d0d1ebb0b76920`；本地 Windows 2026.12.57 快照 2073620 B 字节不同，以实际 Release 资产为准）。
- 本地验证（2026-12-29）：`pnpm check` PASS、`pnpm build` PASS、`pnpm check:bundle` PASS（598435 ≤ 656642）、全量 `pnpm test` 357 passed + 1 skipped files / 2606 passed + 1 skipped tests、`ecosystem-reliability` 81/81、`verify:loader` PASS、`smoke` PASS、`node scripts/check-redlines.mjs` exit 0、bazaar preflight/bazaar-check 均通过；最终发行资产以 `v2026.12.57` tag CI Release 为准。
- 以上为发布记录与本地验证记录；本机 live 同步由后续发布流程执行，公开 Release 与已安装版本须分别实查。

## 当前发布版本（2026.12.56，已发布 GitHub Release id `501755552`）

- 2026.12.56 管家：修复 fast-check / axe 实测 4 项缺陷（PR #84）——ICS 转义遗漏孤立 CR（F3）、农历 2100 年末尾跨公历 2101-01-01..28 往返（F6）、移动端底部导航补 `role="tablist"`（AXE-HOME-01）、引导进度条补本地化 `aria-label`（AXE-HOME-02，`wiz.progressLabel` 中英双语）；不改用户 Markdown、桌面 1440×900 布局、预算 JSON、共享 kit 与门禁基线。
- 版本与文档已升版 `2026.12.56`（`package.json` / `plugin.json` / 3 处 `PLUGIN_VERSION` 回退常量 / `tests/baseline.test.ts` / README 双语 / CHANGELOG / 本文件 / `release-notes-draft.md`）。
- 本地构建（2026-12-29）：`dist/index.js` 1894165 B（gzip 594598 B，ratchet 上限 656,642 B 余 62,044 B，hard 700,000 B 余 105,402 B）、`dist/index.css` 422870 B、`dist/kernel.js` 44890 B、`dist/plugin.json` 2443 B（version 2026.12.56）、`package.zip` 2066627 B / SHA-256 `451f55794ff62c5c2d786eb458904a84235f3d36ba9e37f29b2694a85525245d`（本地 Windows 快照留档；`package.zip.sha256` 已按 Release 实际资产回写）；`scripts/home-chunks.manifest.json` 与 `src/core/home-chunks/chunk-revs.generated.ts` 已回填 2026.12.56 chunk rev。
- Release 实际构建（2026-12-29，GitHub Actions Linux，Release id `501755552`，published `2026-12-29T02:17:55Z`）：`package.zip` **2087974 B** / SHA-256 `c9f2f2fb630a14c5c7b0e61887d44e2149a6a46f11f667bc3ce0794e5aa00b48`（`v2026.12.56` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `1f1cdc04e9c1825c0fa834bc03ba442b6ebe08c12828c389abdd2d26c2be2108d`；本地 Windows 2026.12.56 快照 2066627 B 字节不同，以实际 Release 资产为准）。
- 本地验证（2026-12-29）：`pnpm check` ✅（tsc 双配置 + svelte-check 0 errors / 193 既有 warnings + i18n 3257 keys aligned + `metadata OK: siyuan-home v2026.12.56` + audit 0 known vulnerabilities）；`pnpm build` ✅；`pnpm check:bundle` ✅ PASS（594598 B ≤ 656642 B）；`pnpm test` ✅ 353 passed / 1 skipped files、2587 passed / 1 skipped tests；`ecosystem-reliability` ✅ 81/81；`verify:loader` ✅；`smoke` ✅（zip 1.97 MB）；`bazaar-release-preflight --tag v2026.12.56` ✅ **BAZAAR_PREFLIGHT_OK**（listed=2026.12.55，zip=2066627B）；devkit `bazaar-check` ✅ **BAZAAR_GATE_OK**（issues=0，entries=32）；最终发行资产以 `v2026.12.56` tag CI Release 为准。
- 以上为发布记录与本地验证记录；本机 live 同步由后续发布流程执行，公开 Release 与已安装版本须分别实查。

## 当前发布版本（2026.12.55，已发布 GitHub Release id `501294405`）

- 2026.12.55 管家补发：合并 12.54 未发布内容——Dependabot #61 依赖升级适配（PR #78，含 Svelte 5.63 运行时初始化修复）+ H-01/H-02 状态表修正（PR #79，docs-only：将 H-01/H-02 标为已发布 v2026.12.29，commit 9731e357）——并补入发布夹具修复（PR #81：`scripts/verify-loader-semantics.mjs` eval 前补最小 Node/Element/Text 原型桩，不弱化加载器语义断言，不改产品运行时）；12.52/12.53 未发管家，上一已发布版本仍 12.51；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与门禁规则。
- 版本与文档已升版 `2026.12.55`（`package.json` / `plugin.json` / 3 处 `PLUGIN_VERSION` 回退常量 / `tests/baseline.test.ts` / README 双语 / CHANGELOG / 本文件 / `release-notes-draft.md`）。
- 本地 Windows 构建（2026-12-29）：`dist/index.js` **1894074 B**（gzip **594556 B**，ratchet 上限 656,642 B 余 62,086 B，hard 700,000 B 余 105,444 B）、`dist/index.css` **422870 B**、`dist/kernel.js` **44890 B**、`dist/plugin.json` 2443 B（version 2026.12.55）、`package.zip` **2066285 B** / SHA-256 `1ed2ef2c95c7755bf6aedd6cfcaee8ef9b5700d84ad5e0f33c5a3c2b40aeec1a`（本地快照留档；`package.zip.sha256` 已按 Release 实际资产回写）。
- Release 实际构建（2026-12-29，GitHub Actions Linux，Release id `501294405`，published `2026-12-28T18:28:27Z`）：`package.zip` **2087629 B** / SHA-256 `036391b77eddd70e96fa3bf0417fc3d8ed22c02489a88983ab2cb632d2392d68`（`v2026.12.55` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `0bd019452115a360015edcb67a03a7a3d649076891eff9052b88caa550f71a26`；本地 Windows 2026.12.55 快照 2066285 B 字节不同，以实际 Release 资产为准）。
- 本地验证（2026-12-29）：`pnpm check` ✅ EXIT=0（tsc 双配置 + svelte-check 0 errors / 192 既有 warnings + i18n 3256 keys aligned + `metadata OK: siyuan-home v2026.12.55` + audit 0 known vulnerabilities）；`pnpm build` ✅ EXIT=0；`pnpm check:bundle` ✅ PASS（594556 B ≤ 656642 B）；`pnpm test` ✅ 353 passed / 1 skipped files、2581 passed / 1 skipped tests；`ecosystem-reliability` ✅ 81/81；`verify:loader` ✅ `[1] eval OK ... export = function` / `[2] onload OK` / `loader-semantics verify OK`；`pnpm run smoke` ✅；`bazaar-release-preflight --tag v2026.12.55` ✅ **BAZAAR_PREFLIGHT_OK**（listed=2026.12.51，zip=2066285B）。
- 以上为发布记录与本地验证记录；本机 live 同步由后续发布流程执行，公开 Release 与已安装版本须分别实查。

## 未发布记录（2026.12.54，2026-12-28 tag，Release Post-verify 失败）

- `v2026.12.54`（commit `bb311258`）tag 推送触发的 Release workflow run `52339378156` 在 Post-verify 失败：`node scripts/verify-loader-semantics.mjs` 报 `[1] EVAL FAILED under SiYuan loader semantics: ReferenceError: Element is not defined`；同工作流 `pnpm run smoke` 尚未执行，本地复跑通过（`smoke test OK: zip 1.97 MB, all required files present, no leaks`）。未生成 GitHub Release，tag 不复用/不移动。
- 根因：PR #78 升级 Svelte 5.63 后，`dist/index.js` 在模块 eval 阶段（Svelte runtime init）读取 `Element.prototype` / `Node.prototype` / `Text.prototype`（真实浏览器/思源前端均存在）；`verify-loader-semantics.mjs` 仅桩了 `window`/`document`，属发布夹具缺口，不是产品运行时故障（与此前 contacts/lv-cards IIFE 测试缺 Element 同源）。
- 修复：PR #81 已合入 home main `1ab9e917`（`scripts/verify-loader-semantics.mjs` +13 行：eval 前补 Node/Element/Text 最小原型桩，保留全部加载器语义断言）；随 2026.12.55 补发。

## 当前发布版本（2026.12.51，已发布 GitHub Release id `500172080`）

- 2026.12.51 统一发版之管家仓：移动端走查修复（弹窗禁自动聚焦/安全区去重/搜索徽标溢出/表单聚焦守卫）、只读内核 MCP `lv_home`（stats/reminders/members/memos，隐私脱敏与实时块校验审计项补齐）、剩余 26 处裸中文迁入 i18n 清零、同步 lv-kit 2026.12.51 加固；不改用户 Markdown、桌面 1440×900 布局、预算 JSON 与门禁规则。
- 版本与文档已升版 `2026.12.51`（`package.json` / `plugin.json` / 3 处 `PLUGIN_VERSION` 回退常量 / `tests/baseline.test.ts` / README 双语 / CHANGELOG / 本文件 / `release-notes-draft.md`）。
- 本地 Windows 构建（2026-12-28）：`dist/index.js` **1884828 B**（gzip **590621 B**，ratchet 上限 656,642 B 余 66,021 B）、`dist/index.css` **422870 B**、`dist/kernel.js` **45033 B**、`dist/plugin.json` 2443 B（version 2026.12.51）、`package.zip` **2061809 B** / SHA-256 `398c939e6c083104b1527ecb105c792969544f4740e162053e2ce7a8ff9477aa`（本地快照留档；`package.zip.sha256` 已按 Release 实际资产回写）。
- Release 实际构建（2026-12-28，GitHub Actions Linux，Release id `500172080`，published `2026-12-28T00:35:29Z`）：`package.zip` **2083519 B** / SHA-256 `2acc68023dcd57dea8cf9e4771ff2752754165817f7fb6d3239f2e8167c07734`（`v2026.12.51` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `323b94b18daa697a212cc3a98bd74f5d92c717ac6c08641a8a0dc8b9248d7a14`；本地 Windows 2026.12.51 快照 2061809 B 字节不同，以实际 Release 资产为准）。
- 本地验证（2026-12-28）：`pnpm build` ✅ EXIT=0；`pnpm check` ✅（tsc 双配置 + svelte-check 0 errors/0 warnings + i18n 3256 keys aligned + `metadata OK: siyuan-home v2026.12.51` + audit 0）；`pnpm check:bundle` ✅ PASS（590621 B ≤ 656642 B）；`pnpm test` ✅ 353 passed / 1 skipped files、2581 passed / 1 skipped tests；`ecosystem-reliability` ✅ 81/81；devkit `bazaar-check` ✅ **`BAZAAR_GATE_OK`**（issues 0，package.zip 32 entries）。
- 以上为发布记录与本地验证记录；本机 live 同步由后续发布流程执行，公开 Release 与已安装版本须分别实查。

## 当前发布版本（2026.12.48，已发布 GitHub Release id `499214722`）

- 第一波第 0 档收尾小包（管家）：共享底座 lv-kit 瘦身/实时 getDoc/内核 MCP 封装；管家 UI 现代化试点（四格指标带/令牌收口/760px mixin）；实拍修复（总览成员筛选换行、快速记录日期时间完整显示、设置开关对齐）；不改用户 Markdown、桌面 1440×900 布局与预算 JSON。
- 版本与文档已升版 `2026.12.48`；本地 Windows 构建（2026-12-27）：`package.zip` **2042792 B** / SHA-256 `e1017efeb01c5068bbc98a1b88debe82649e7bdbe104cc186dcb2245c17931f6`（本地快照留档）；`package.zip.sha256` 已按 Release 实际资产回写；`dist/index.js` 1881162 B（gzip 589482 B）、`dist/index.css` 421712 B、`dist/plugin.json` 2443 B（version 2026.12.48）；`check-bundle-budget` PASS（589482 ≤ 656642，棘轮余 67160 B，硬限 700000）。
- Release 实际构建（2026-12-27，GitHub Actions Linux，Release id `499214722`，published `2026-12-27T05:33:14Z`）：`package.zip` **2064367 B** / SHA-256 `bd8020a5a59c0544b15efdb7701743d3d4490c0c1a4da087485bb16fc7d7ef2b`（`v2026.12.48` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `8e6a8603d6146f6b8840d4964287b180070766a6571f56b07ed7d3c1c34c2cdd`；本地 Windows 2026.12.48 快照 2042792 B 字节不同，以实际 Release 资产为准）。

## 当前发布版本（2026.12.43，已发布 GitHub Release id `496884722`）

- 第一波核心流程打磨（管家）：加密本上传前准入、订阅空周期默认月与 i18n、录入表单小数键盘/IME/历史地点/连录保留上下文/模板不覆写/证件列校验、#22202 原生页签前进后退与模块级历史恢复。
- 本地 Windows 构建（2026-12-25）：`package.zip` **2043087 B** / SHA-256 `cd8c554e9ff10b2151feba053882e9ccc4cae0c0577082e497e9e97edc084ff7`（本地快照留档）；`package.zip.sha256` 已按 Release 实际资产回写；`dist/index.js` 1883970 B（gzip 589539 B）、`dist/index.css` 421381 B、`dist/plugin.json` 2443 B（version 2026.12.43）；`check-bundle-budget` PASS（589539 ≤ 656642，棘轮余 67103 B，硬限 700000）。
- Release 实际构建（2026.12.43，GitHub Actions Linux，Release id `496884722`，published `2026-12-25T03:24:11Z`）：`package.zip` **2064780 B** / SHA-256 `2c9d12c6a52c353fa45d2b7339c4deb6a780529004d5d6eada7a29e325fb6bab`（`v2026.12.43` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `8b698f56143e4dada4d59a31ae43f4ef7ec082a87e70a10ec9b40249a22c927e`；本地 Windows 2026.12.43 快照 2043087 B 字节不同，以实际 Release 资产为准）。
- 版本与文档已升版 `2026.12.43`；构建产物与本地门禁回填完成。

## 当前发布版本（2026.12.42，已发布 GitHub Release id `496753496`）

- tag `v2026.12.41` 之后无功能改动：随 2026.12.42 八仓统一维护补丁做维护性版本同步，仅同步版本号与发布文档基线（无功能、交互、样式、数据模型与预算改动）；整体补丁用于修正发版后 CI 门禁兼容（本仓无源码改动）。
- 版本与文档已升版 `2026.12.42`；本地 Windows 构建（2026-12-25）：`package.zip` **2034231 B** / SHA-256 `4105f930915406614ec68f2bc7c893c25f1feef504f2b62c8a60c5aaa26c8be0`（本地快照留档）；`package.zip.sha256` 已按 Release 实际资产回写；`dist/index.js` 1877480 B（gzip 587572 B）、`dist/index.css` 421381 B、`dist/plugin.json` 2443 B（version 2026.12.42）；`check-bundle-budget` PASS（587572 ≤ 656642，硬限 700000）。
- Release 实际构建（2026.12.42，GitHub Actions Linux，Release id `496753496`，published `2026-12-25T00:18:38Z`）：`package.zip` **2055849 B** / SHA-256 `4f424f100c0d13774f7a24e707bf428e5b870e494a2c95a067ea16a8f95aad84`（`v2026.12.42` tag CI 实测，已回写 `package.zip.sha256`；Release 资产 `package.zip.sha256` 78 B / digest `bede5c728e7c7b1b5081410c4dc2beea6070fbe0bfa24544a59783f8820ecb78`；本地 Windows 快照 2034231 B 字节不同，以实际 Release 资产为准）。
- 本地验证记录：`pnpm check`（tsc/svelte-check/i18n/meta/audit）通过；全量 `pnpm test` 2546 passed / 1 skipped（2547 tests）；`verify:loader`、`smoke` 与 `check:meta` 通过。

## 当前发布版本（2026.12.41，已发布 GitHub Release id `496457413`）

- tag `v2026.12.40` 之后无功能改动：随 2026.12.41 八仓统一发版做维护性同步，仅同步版本号与发布文档基线（无功能、交互、样式、数据模型与预算改动）。
- 版本与文档已升版 `2026.12.41`；本地 Windows 构建（2026-12-25）：`package.zip` **2034070 B** / SHA-256 `4b7bd281692b5922817bec0ceacea8e669d97c2ded6a8589edb94cc2652bea3f`；`package.zip.sha256` 已回填本地真值；`dist/index.js` 1877480 B（gzip 587572 B）、`dist/index.css` 421381 B、`dist/plugin.json` 2443 B（version 2026.12.41）；`check-bundle-budget` PASS（587572 ≤ 656642，硬限 700000）。Linux CI Release 资产字节可能不同，以实际 Release 资产为准。
- Release 实际构建（2026.12.41，GitHub Actions Linux，release id `496457413`，published 2026-12-24T18:10:12Z）：`package.zip` **2055694 B** / SHA-256 `221726eee44748eea8fc6b296b3c00a94cdde9354fc8c96901234465f45c6c9a`（tag CI 实测，已回写 `package.zip.sha256`，Release 资产 `package.zip.sha256` 78 B / digest `fa54e8b62438949ca234f0a36f128f925df1d11358ccdc8ce2d98bb085925c6d`；本地 Windows 快照 2034070 B / `4b7bd281…` 字节不同，以实际 Release 资产为准）。
- 本地验证记录：`pnpm check`（tsc/svelte-check/i18n/meta/audit）通过；全量 `pnpm test` 2546 passed / 1 skipped（2547 tests）；`verify:loader`、`smoke` 与 `check:meta` 通过。

## 上一发布版本（2026.12.40，已发布 GitHub Release id `496083609`）

- tag `v2026.12.39` 之后的本地提交：全插件 UI 细节优化专项（管家 P1）——详情「更多」菜单 fixed + 视口 clamp（弹窗入场动画末态改 transform:none 消除 fixed 包含块偏移）、详情抽屉 tabs 补 ARIA 与方向键/Home/End roving、快速记录文件夹按钮与 tabpanel ARIA + 事件文档按钮移动 ≥44px、台账列宽拖拽可聚焦 separator/键盘步进/Home+双击复位、重新读取 th 实测宽并统一 clamp [50,960] 保证 aria-valuenow 不缺省。
- 版本与文档已升版 `2026.12.40`；本地 Windows 构建（2026-12-24）：`package.zip` **2034630 B** / SHA-256 `c97f2eab8812eec148b4ed1f1963ac996eb63a83c493d3f38f637ff4f74117fe`；`package.zip.sha256` 已回填本地真值；`dist/index.js` 1877480 B（gzip 587572 B）、`dist/index.css` 421381 B、`dist/plugin.json` 2443 B（version 2026.12.40）；`check-bundle-budget` PASS（587572 ≤ 656642，硬限 700000）。Linux CI Release 资产字节可能不同，以实际 Release 资产为准。
- Release 实际构建（2026.12.40，GitHub Actions Linux，release id `496083609`，published 2026-12-24T12:26:23Z）：`package.zip` **2056254 B** / SHA-256 `f487821bdbcebe1d01343df726194ff58c54f187632b157a9964f81c43b31ee8`（tag CI 实测，已回写 `package.zip.sha256`，Release 资产 `package.zip.sha256` 78 B / digest `0dd949f0ca5e854c13c06ffbd60a1b63464a350a98cc29d9b08f8d28d99d5293`；本地 Windows 快照 2034630 B / `c97f2eab…` 字节不同，以实际 Release 资产为准）。
- 本地验证记录：`pnpm check`（tsc/svelte-check/i18n/meta/audit）通过；全量 `pnpm test` 2546 passed / 1 skipped（2547 tests）；`verify:loader` 与 `check:meta` 通过；`bazaar-release-preflight --tag v2026.12.40` BAZAAR_PREFLIGHT_OK。

## 上一发布版本（2026.12.39，已发布 GitHub Release id `495799362`）

- tag `v2026.12.38` 之后的本地提交：体验二包（管家）——成员筛选下快捷记一笔自动归属当前成员并提示、待办「查看」按 moduleId+rowId 一步直达、扫描失败常驻告警与重试、移动端延后菜单抬层；另含并行全量测试 afterAll 安全超时稳定性修复（内部测试稳定性）。
- Release 实际构建（2026.12.39，GitHub Actions Linux，release id `495799362`）：`package.zip` **2054476 B** / SHA-256 `b1b723f403b87f7c7f77f89c9965821274e5d9b39efca42bbbfb4be4f829e7c5`（tag CI 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2032913 B / `773cf4f0…` 字节不同，以实际 Release 资产为准）。
- 本地验证记录：`pnpm check`（tsc/svelte-check/i18n/meta/audit）通过；全量 `pnpm test` 349 passed / 1 skipped（350 files）、2544 passed / 1 skipped（2545 tests）；`verify:loader` 与 `smoke` 通过；`bazaar-release-preflight --tag v2026.12.39` BAZAAR_PREFLIGHT_OK。

## 上一发布版本（2026.12.38，已发布 GitHub Release id `495465630`）

- tag `v2026.12.37` 之后的本地提交：体验首包（管家）——成员筛选下逾期顺延只作用于筛选范围、快捷加油/充电改完整可编辑弹层与显式选车（无保存值不预填/不回写硬编码估价）、台账搜索筛选按模块 keyed 隔离、设置未保存关闭三选一守卫、模块停用确认取消回弹与设置内成员校验共用；不改用户 Markdown 与预算 JSON。
- Release 实际构建（2026.12.38，GitHub Actions Linux，release id `495465630`）：`package.zip` **2053054 B** / SHA-256 `d27abf803d624463c37b35ed4e18f14c0725fd8371ed9dab7433eaed1f048dc7`（tag CI 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2031552 B / `fa80fbda…` 字节不同，以实际 Release 资产为准）。
- 本地验证记录：`pnpm check`、`pnpm build`、`check-bundle-budget`、`smoke`、`verify:loader` 通过；全量 `pnpm test` 348 passed / 1 skipped（349 files）、2541 passed / 1 skipped（2542 tests）。

## 上一发布版本（2026.12.37，已发布 GitHub Release id `494515759`）

- tag `v2026.12.36` 之后的本地提交：AI 安全 4 条（P2-4~P2-7）、WP-11 legacy 分包清零同步（`public/lv-kit-*.js` 与 `.lv-kit.lock.json`，`legacyPatches: []`）、B-01 capture 安全修复与共享 focus-trap `parentNode` 判重；`release.yml` 已切组织 reusable 模板；不改用户 Markdown 与预算 JSON。
- Release 实际构建（2026.12.37，GitHub Actions Linux，release id `494515759`）：`package.zip` **2050848 B** / SHA-256 `dd75c49bea4de259f0793eaec5e6cbe278b25cc51e61431df2319cbc27e19d58`（tag CI 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2029422 B / `13b184c9…` 字节不同，以实际 Release 资产为准）。
- 本地验证记录：`pnpm check`、`pnpm build`、`check-bundle-budget`、`smoke`、`verify:loader` 通过；全量 `pnpm test` 346 passed / 1 skipped（347 files）、2530 passed / 1 skipped（2531 tests）。

## 上一发布版本（2026.12.36，已发布 GitHub Release id `493091693`）

- tag `v2026.12.34` 之后的本地提交：批次 0 共享底座安全热修与通知修复（topic#165）——同步 `public/lv-kit-*.js`、`src/libs/lv-*.ts` 与 `tests/ecosystem-reliability.test.cjs`；vault 跨年联合备份兼容、分片读错 fail-closed 与 quarantine；reconcile 空壳清理 ≤250 分批核验与删除前逐篇严格复验；AI 官方 ID 精确白名单、secret 写入 fail-closed、Tier2 allowedHosts 绑定与 URL/路径校验；通知中心保留思源原生 snackbar 并静默归档、error/升级未读；不改用户 Markdown 与预算 JSON。
- Release 实际构建（2026.12.36，GitHub Actions Linux，release id `493091693`）：`package.zip` **2050434 B** / SHA-256 `5ad5d88bd8a5d689bc79f5854cb36a8c06065d57999ff88b5208145714095127`（tag CI 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2029042 B / `db31e6e1…` 字节不同，以实际 Release 资产为准）。
- 本地验证记录：`pnpm check`、`pnpm build`、`check-bundle-budget`、`smoke` 通过；全量 `pnpm test` 346 passed / 1 skipped（347 files）、2530 passed / 1 skipped（2531 tests）。

## 上一发布版本（2026.12.34，已发布 GitHub Release id `491277206`）

- tag `v2026.12.33` 之后的本地提交：12.34 收口版（管家）——WP2 文本与占位符对比度抬升至 ≥4.5:1；WP4 高优逾期提醒稳定去重与 sync 对账失败可诊断（`notifiedPriorityKeys` 纳入运行时/迁移映射/续期清理）；续期失败回滚真实 AV 原日期并撤回日记事件、卸载生命周期守卫与 Doctor 清理；WP5 首启新建笔记本元数据就绪重试与修复后二次建库收口；新增 `tests/core/topic158-contrast.test.ts`、`tests/core/topic158-home-sync-observability.test.ts`、`tests/core/topic158-home-lifecycle-renewal.test.ts`、`tests/core/topic158-home-first-provision.test.ts`、`tests/core/priority-reminder-delivery.test.ts`；README 测试徽章同步 2530 passed。
- Release 实际构建（2026.12.34，GitHub Actions Linux，release id `491277206`）：`package.zip` **2064116 B** / SHA-256 `57a6b396ddf870780d282897496ce6019e2120266df39e1a9363c301942d403e`（tag CI 实测，已回写 `package.zip.sha256`；本地 Windows 快照 2042963 B / `059bfe42…` 字节不同，以实际 Release 资产为准）。
- 本地验证记录：`pnpm check`、`pnpm build`、`check:bundle`、`smoke` 通过；全量 `pnpm test` 346 passed / 1 skipped（347 files）、2530 passed / 1 skipped（2531 tests）。

## 遗留编号速查（本仓相关）

- 已发布 `v2026.12.28`：`K-01` 通知套件零行为瘦身、`K-02` 罗盘拆 `lv-kit-capture.js` 懒分包（备份/恢复归 `lv-kit-vault.js`）。
- 已发布 `v2026.12.29`（commit `9731e357`）：`H-01` 滑动操作 chip 36→44px（`src/styles/design-system.scss:2666-2670`，测试 `tests/core/phase1-home-s-defects.test.ts:48-77`）；`H-02` 卸载清 `lv_home_pending_shard_outbox_v1::*`（`src/index.ts:778-793` 调 `src/core/diary-envelope.ts:1306` `clearPendingShardOutboxOnUninstall()`，测试 `tests/core/phase1-home-s-defects.test.ts:114-293`）。
- 本地候选（未发布）：`Q-01` 层级令牌统一。
- 后移/属其他仓：`H-04`/`H-05`/`H-06`/`H-09` 本仓后移项；`P-08`（人脉）、`F-07`（闪卡）、`X-04`（常用）、`E-06`（考试）为其他仓后移项；完整清单见根仓方案 §六《12.22 遗留与验证债（逐项验收清单）》。

## 12.22 NOT_TESTED 与已知验证边界

以下均为验证债，**不得写成 PASS**：
- 12.22 走查 NOT_TESTED：管家引导 `.lv-start-guide` 横滑（种子未渲染）；桌面「新装默认 false 的已有用户种子态」动态子项。
- 真机/Android 模拟器：软键盘、返回键、旋转/安全区、`(hover:none)`、后台通知与真实触摸惯性未验收（AVD `coolapk` 可用，Chrome 访问评审内核待试）。
- 真实服务与多端：真实 AI provider/额度、跨设备同步冲突、双物理设备验证未验收；12.22 本轮未运行真机走查，不改用户 Markdown。
- 上列未测项不得用 12.22 自动化/无头走查结果替代。
