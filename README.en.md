> **Production Readiness**: **v2026.12.34** is guarded by the full automated test suite and strict isolated SiYuan browser E2E verification. Community feedback and feature requests are welcome in QQ Group **871707735**.

<div align="center">

<img src="icon.png" width="88" alt="Lv Home Logo" />

# 🏠 Lv Home (小驴管家)
### 24/7 Family Life Butler & Expiry Reminder Hub in SiYuan Note

**Private Family Archive · Member-Centric Perspective · Fact-Derived Expiry Reminders · Closed-Loop Action Workflow**

[![CI](https://github.com/xiaolv-suite/siyuan-home/actions/workflows/ci.yml/badge.svg)](https://github.com/xiaolv-suite/siyuan-home/actions/workflows/ci.yml)
[![Release](https://img.shields.io/badge/version-v2026.12.34-blue)](./CHANGELOG.md)
[![Tests](https://img.shields.io/badge/tests-2%2C530%20passed-brightgreen)](./CHANGELOG.md)
[![Docs](https://img.shields.io/badge/Docs-docs.68298100.xyz-5e59cb)](https://docs.68298100.xyz/31-管家/31.1-管家-介绍篇)
[![License](https://img.shields.io/github/license/xiaolv-suite/siyuan-home)](./LICENSE)

[📖 Official Docs](https://docs.68298100.xyz/31-管家/31.1-管家-介绍篇) · [⬇️ Download](https://github.com/xiaolv-suite/siyuan-home/releases/latest) · [📖 Usage FAQ](./docs/FAQ.md) · [🌐 中文文档](./README.md)

*Local-First · Zero External Cloud Dependencies · Zero Telemetry · Data Stays Strictly in Your SiYuan Workspace*

<br/>

<img src="preview.png" alt="Lv Home Preview" width="880" />

</div>

---

## 🚀 What's New in v2026.12.34 (Mobile Delivery & Quality Wrap-up: Contrast / Reminder Reconciliation / Renewal / First-run Provisioning)

> Follows v2026.12.33. This release lands the 12.34 wrap-up fixes for Lv Home: WP2 contrast, WP4 reminder dedup/renewal rollback/lifecycle guards, and WP5 first-run provisioning reliability; user Markdown is unchanged; desktop 1440×900 and shared kit are untouched.

### Highlights in v2026.12.34

- **WP2 contrast**: normal text and placeholder contrast raised to ≥4.5:1 across 12 design-system entries; added `tests/core/topic158-contrast.test.ts` locking the 4.5:1 threshold.
- **WP4 reminder dedup & sync diagnostics**: stable dedup for high-priority overdue reminders, with `notifiedPriorityKeys` covered by runtime store, member-migration remap and renewal cleanup; added sync reconciliation failure diagnostics (`sync-reconcile-diagnostics`).
- **WP4 renewal rollback & lifecycle guards**: failed renewal rolls back real AV due dates and withdraws diary events; onload early-return, Doctor cleanup, bootstrap idempotence and unload lifecycle guards hardened.
- **WP5 first-run provisioning**: 5-attempt backoff retry for transient SiYuan 3.9 notebook `createDocWithMd` metadata/index failures; second `ensureCoreLedgers` pass after members repair backfills relation columns and uses the latest report; added `tests/core/topic158-home-first-provision.test.ts`.
- **Verification**: `pnpm check`, `pnpm test` (2530 passed / 1 skipped), `pnpm build`, budget gates and `pnpm smoke` per release record.
- **Release**: v2026.12.34 GitHub Release id `491277206`; Linux CI `package.zip` **2,064,116 B** / SHA-256 `57a6b396ddf870780d282897496ce6019e2120266df39e1a9363c301942d403e` (local Windows snapshot 2,042,963 B differs; Release artifact is authoritative).

## 🚀 What's New in v2026.12.33 (Mobile Space & Density Spec v1)

> Follows v2026.12.32. This release implements the mobile space and density specification v1 for Lv Home: mobile-only (≤640px), user Markdown unchanged, desktop 1440×900 and shared kit untouched.

### Highlights in v2026.12.33

- **Today overview compaction**: mobile tokens scoped on `.lv-home`; compact 18px title with single-line ellipsis subtitle; single-line section heads with 34px-visual/44px-hit actions; todo empty state double-padding removed (card 162→75px); empty anniversary 50→46px; metric strip 74→50px; quick-add preset chips single-line horizontal scroll (card 282→216px); pinned cards 120→108px.
- **Quick capture sheet**: header 77→53px; sub-category grid → single-line horizontal scroll 44px; field rows 57.2→44px with 84px labels and 1fr controls, 44px inputs/selects; oil/amount/mileage chips single-line horizontal scroll (34px visual); footer two rows 117px → single-row three buttons 65px with safe area preserved.
- **True 44×44 hit areas**: five 34px-visual controls with 1px borders (section-head button, quick preset, event sub-tab, pill chip, quick-value chip) use explicit 44px-high `::after` hit boxes (fixing border-box 42→44px); 390 light/dark hit matrix, 320×568, 130% font and desktop 1440×900 regressions all pass.
- **Verification**: `pnpm check`, `pnpm test` (2507 passed / 1 skipped), `pnpm build`, budget gates and `pnpm smoke` per release record.
- **Release**: v2026.12.33 GitHub Release id `490177242`; Linux CI `package.zip` **2,060,809 B** / SHA-256 `e1757e17066d9d8c678bcfea1ff1c90f9a6d12a5912a8c0ee5d6b84c367f602c` (local Windows snapshot 2,039,565 B differs; Release artifact is authoritative).

## 🚀 What's New in v2026.12.32 (KIT P1 + KIT-09~05 Security, Lifecycle, Router & Overlay Wrap-up)

> Follows v2026.12.31. This release focuses on shared-layer KIT P1 plus remaining P1 security, lifecycle, router and overlay wrap-up, along with CI closure; user Markdown is unchanged.

### Highlights in v2026.12.32

- **KIT P1 security & routing**: top-bar convergence to an exact 8-plugin allowlist with close/last-owner restore; bridge loop/re-entry protection, structured check-in outcome and lazy caller-proof retry; AI routing policy rejects degrade without interrupting with source-aware isConfigured; unified `secret-host` single write entry, gate default-deny, router/notice integration and shell default-deny, Web Locks timeout limited to lock acquisition with migration failure warning.
- **KIT-09~05 lifecycle & UX**: streaming reader try/finally release and fallback only on 404/405; explicit install lifecycle for router/gate/ui-prefs with restorable global aliases; notice listeners and import side effects follow owner lifecycle (no permanent owner on legacy path, cross-bundle restore); native snackbar shows before hiding (post receipt); external overlay collapse defaults to closed, compressed blocks only hide without proxy clicks and are recoverable.
- **CI & private items**: README test badge synced to actual full-suite count; KIT-01/07/08/10/11 rework plus error-copy and bundle gates closed; shared kit static copies and build artifacts synced.
- **Verification**: `pnpm check`, `pnpm test`, `pnpm build`, budget gates and `pnpm smoke` per release record.

## 🚀 What's New in v2026.12.31 (Data Integrity P0 Hardening, KIT-02 Lossless Snapshot/DR & P1 Quick Fixes Batch 1)

> Follows v2026.12.30. This release focuses on data integrity and cross-plugin linkage reliability; user Markdown is unchanged; KIT P1 design items are not part of this release.

### Highlights in v2026.12.31

- **P0 data integrity (HM-A-01~04)**: trash snapshots are persisted before deletion so failures never lose data; entity attribute/block queries paginate fully, eliminating silent 64-row truncation; corrupted migration journals fail closed and are quarantined without overwriting rollback manifests; diary shard reconciliation compares managed hashes before writing to preserve manual edits.
- **KIT-02 lossless snapshot/DR**: shared snapshot export/restore and DR use lossless cloning, no longer stripping key fields or rewriting ordinary text and user fields by field-name/value heuristics; settings export warning copy is updated to the new lossless wording.
- **P1 quick fixes batch 1 (HM-A-05/07/08/09/11)**: entity migration resume merges and preserves the full original backup, fails closed on incomplete ledgers and adds a concurrency lock; member migration holds a Web Lock across execute/rollback with UUID migrationId; member migration resume validates only whitelisted target files; failed entity-doc binding compensates by deleting the new doc and reuse writes in place; check-in linkage gains a persistent retry queue with correct chore timezone, all-member attribution, unique externalRefs and 5 stable idempotency keys.
- **P1 quick fixes batch 1 (HM-B-01/03)**: settings-replaced events carry only the plugin reference and changed field names (no settings leakage); contacts bridge calls go through callBridgeOutcome (timeout, capability checks, caller proof) with state-based graceful degradation.
- **Verification**: `pnpm check`, `pnpm test`, `pnpm build`, budget gates and `pnpm smoke` per release record.

## 🚀 What's New in v2026.12.30 (Second UI Walkthrough Fixes & Shared Overlay Sync)

> Follows v2026.12.29. This release focuses on second-round real-device UI walkthrough fixes and shared overlay sync; user Markdown is unchanged.

### Highlights in v2026.12.30

- **Overview & touch**: desktop member chips scroll in a single row beside utility tools; mobile/coarse-pointer 44px touch floors and sub-12px font cleanup; quick-log input raised to 44px with shortened placeholders; important-date empty state collapsed to one line.
- **Ledger & anniversaries**: 1440 ledger due column stays visible and base cells no longer override wrapping; anniversary hub text ≥12px and coarse-pointer controls 44px.
- **Pinned cards & i18n**: pinned cards become a non-button container with separate open/drill buttons (whole-card hit area and keyboard order preserved); 3 remaining hardcoded Chinese strings in the English UI moved to dictionary keys.
- **Shared overlays & data**: sync lv-kit overlay B-plan card styling and mobile/coarse-pointer 44px hotspots; remove home's global CSS overrides of the shared compass/launchpad; health ledger fields completed and vitals logs included in export/archive (redacted by default).
- **Verification**: `pnpm check`, `pnpm test`, `pnpm build`, budget gates and `pnpm smoke` per release record.

## 🚀 What's New in v2026.12.29 (Q-Wave UX Fixes: AA Contrast, 44px Touch, Layer Tokens)

> Follows v2026.12.28. This release focuses on UX fixes: compass/inbox control text raised to WCAG AA in light/dark, compass mobile dock tool buttons at 44px on coarse pointers, modal/confirm layers unified on lv-z layer tokens, mobile sub-12px fonts cleared with 44px touch floors, and Stage 1 critical defects H-01/H-02 fixed; user Markdown is unchanged.

### Highlights in v2026.12.29

- **AA contrast**: compass and inbox control text raised to WCAG AA in light/dark themes.
- **Compass dock toolbar 44px**: dock tool buttons reach a 44px minimum height on coarse pointers (desktop fine-pointer unchanged).
- **Q-01 layer tokens**: modal/confirm layers converge on lv-z tokens; high hardcoded z-index values removed.
- **Q-02 mobile**: sub-12px fonts cleared; select-all and other touch targets reach the 44px floor.
- **Stage 1 critical fixes**: H-01/H-02, precise redemption, narrowed sweep selectors and slash-pinyin fix.
- **Shared base**: lv-kit Wave1 K-03~K-06 sync.
- **Build/CI**: settings-dr chunk artifact and revs write-back; new read-only Linux zip preflight workflow.

## 🚀 What's New in v2026.12.28 (Shared Base K-01/K-02 Chunk Sync)

> Follows v2026.12.22. No new features: syncs the shared lv-kit K-01 notice-kit zero-behavior slimming and the K-02 Compass `lv-kit-capture.js` lazy chunk (backup/restore moved into `lv-kit-vault.js`); user Markdown is unchanged and Stage 1 items are deferred by the cut line. LP5 (low-frequency workbench split) stays blocked by ruling and is not part of this release.

### Highlights in v2026.12.28

- **Shared base (K-01/K-02)**: zero-behavior slimming of `lv-notice-kit`; Compass splits out `lv-kit-capture.js` with backup/restore in `lv-kit-vault.js`; `publish.resources` updated and K-01 type predicates synced.
- **Verification**: `pnpm check`, `pnpm test`, `pnpm build`, budget gates and `pnpm smoke` per release record.

### Highlights in v2026.12.22

- **HM-B1 mobile overview reorder**: at ≤760px or coarse pointer, the compact overview becomes active; member filters scroll in one row, the top three reminders plus "View all" move up front, important dates and a one-line expandable stats summary follow, and quick record stays reachable.
- **HM-B2/HM-B4 touch targets**: mobile/coarse-pointer member chips, quick chips, utility tools, mark-done, view, full entry, pin-adjust, onboarding role chips and top-bar icons are at least 44px; desktop mark-done checkbox grows from 18px to 24px.
- **HM-B3 ledger display mapping**: unknown categories/states map to "Uncategorized / Unknown" in the display layer with the raw value kept in the tooltip; filter chips and the detail drawer agree, export/edit still use raw values, and the 1440 due column is not clipped with horizontal fade/scroll hints.
- **M-16 anniversary aggregation opt-in**: fresh installs default to false, older settings.json files missing the field keep the implicit true, imports missing the field use false; anniversary toggle and migration copy are aligned with 10 new zh/en i18n keys.
- **Verification**: `pnpm check`, `pnpm test`, `pnpm build`, budget gates and `pnpm smoke` results per release record.

### Highlights in v2026.12.21

- **Safe confirm keyboard (P0)**: danger confirmations focus Cancel first; Enter on Cancel/Close/outside the dialog does not confirm and Esc cancels.
- **Honest "complete all today's tasks" copy/receipt**: the badge count (which may include make-up chances) is no longer presented as the number to complete; zero pending skips the continue confirmation; success offers a real "open check-in" action, failures give an error receipt and no batch undo is promised.
- **Notices/search/quick actions/settings/recovery**: dynamic notice source filters and clear-read (keeping unread), action button font/touch sizes; clickable search relay with query restore; renamed and routed quick actions keeping legacy aliases; 9 settings sections with deduped mobile entry; M-23 restore checksum fix, export failure list entry and restore result panel.
- **AI & block assistant & governance**: honest AI copy on key storage/clear-key, public-pool masking scope and custom-channel masking limits; contacts multi-candidate/conflict status dispatch, de-gleaned read-only AI companion and Alt+B rebind yielding to native backlinks; release-gate truth fixes, real dist-chunk smoke in check-kit, down-only artifact baselines and artifact-meta version checks.

- **Lv Home sync churn fixes**: `semanticRuntimeFingerprint` aligns with normalized cache so empty `memberCounts` / invalid `rowCount` do not affect the fingerprint; timestamp-only scans or equivalent refresh write `saveData` 0 times and `refreshHub` 0 times, stopping the ~4-second `hub-runtime.json` rewrite loop.
- **Lv Home mobile home UI fixes**: `text-wrap: balance` for metric notes at `≤380px`; anniversary cards hide the three-zero stats when empty, tighten spacing while keeping a 44px hit target and 12px small text; mobile bottom bar uses `max(safe-area-inset-bottom, 16px)` padding.

### Highlights in v2026.12.19

- **Audit P0 (M-03/M-04/M-15)**: entity rowlog write/read failures keep a `rowlogs.json` copy with visible warnings, survive restart and can retry after recovery; activity-feed rowlog projections and Launchpad search redact health/parenting data per GJ4; guest activity feed uses a whitelist and masked member names; quick-record cache no longer stores sensitive modules/fields in localStorage, purges old plaintext with TTL and a clear action.
- **Runtime writes & degradation**: `loadRuntime` preserves `leadStages`/`autoRenew` with a matching semantic fingerprint so timestamp-only background scans stop rewriting `hub-runtime.json`; superseded stale scans neither write nor broadcast; guest PIN uses session backoff (5s/10s/20s/30s cap); `runHealthCheck` stays read-only and reports closed notebooks instead of opening them; incomplete activity reads keep read rows with a degradation notice.
- **Wide asset detail drawer**: business cards use dedicated `lv-detail-card` classes instead of inheriting the 380px notice-card width; the desktop container expands to `min(920px, 94vw)` with two-column core fields/depreciation/records/hierarchy cards, flexible record inputs with aria-labels, single column at ≤760px and full-screen stacked inputs at ≤640px.
- **Base sync**: syncs lv-kit Compass D4 (quick-bar confirmation, notice-count clear confirmation, search-scope truncation notes).
- **Checks**: full tests 2,368 passed (1 skipped), types/svelte/i18n/meta, build and smoke green; main gzip 566,752 B (660,000 B warning line, 656,642 B ratchet, 89,890 B headroom).

## 🚀 Previous Release · v2026.12.18 (Audit Fixes & Data-Safety Hardening)

> Follows v2026.12.17. No new ledger pages: this release completes the housekeeping audit items (GJ1–GJ5), GH6 full fail-closed writes in encrypted notebooks, the GH3 capability-negotiation SDK, GH5 CJK font gates and lv-kit sync. LP5 (low-frequency workbench chunk split) is blocked by ruling and is not part of this release.

### Highlights in v2026.12.18

- **Ledger field round-trip (GJ1)**: copy/new prefill keeps mSelect tags as arrays and the save layer normalizes separators; "edit all" changing other fields no longer rewrites old categories/tags; CSV export→import preserves legacy tags containing commas, supports mSelect tag mapping and deduplicates by business key across repeated imports; all five entry points keep tags without loss or duplication.
- **Relation write guards & migration impact (GJ2)**: non-member relations such as renewal chains validate target existence, cross-library references and cycles before writing (invalid target means zero writes); the drawer previews affected rows before changes and re-checks the target before confirmation; member migration previews impact in S1 read-only, re-checks before S3/S4 and refuses deleted/cross-library/cyclic targets.
- **Asset hierarchy & TCO (GJ3)**: `assets-real` gains `asset_tier` / `parent_asset` / `accessory_role` (old rows read as main assets, zero migration); net worth and depreciation count main assets and standalone companions only, while accessories and warranties count only toward TCO; one hierarchy level plus one optional child under companions with pre-write cycle checks; archiving supports detach, transfer or archive-together with per-cell undo; 3.9 mSelect/block cell reading and dual-shape select writes are supported.
- **Health privacy end to end (GJ4)**: health/parenting details are masked by default across CSV/archive/ICS exports, reminder cards/todos/calendar titles and aria-labels, push/summary/family-group/external-bridge/widgets/automation events, AI prompts and copy/board/ICS output; activity-feed list, search and aria-label no longer expose raw titles (non-health modules unchanged); health export defaults to masked with an explicit opt-in for full details, and cancel writes nothing.
- **Vaccine dedupe & optional migration (GJ5)**: health/parenting records are read-deduplicated by member + vaccine + date + dose (missing dose/date or conflicts go to review); optional migration offers preview, zero-write cancel, journal snapshot rollback, fail-closed incomplete reads, partial-failure cleanup and note snapshots, keeping health originals intact.
- **Encrypted-notebook write guard (GH6)**: on 3.9 hosts (including unlocked encrypted notebooks) create/append/insert/update/set-attrs/delete/AV writes are all fail-closed before writing; 3.8 hosts show a limitation notice in Data & Help settings while 3.9 hides it and behaves unchanged; Doctor redacts full credentials.
- **Capability negotiation & base kit**: syncs the GH3 capability-negotiation SDK (`homeModule.retired` + `registerRaikiriModuleSafely`), GH5 CJK font gates (CI/release install Noto CJK and record font evidence) and lv-kit LP1–LP4/GH6; exam mock-score imports are deduplicated by exam run.
- **Checks**: full tests, tsc, svelte-check, i18n, build and smoke are green; main gzip is 564,386 B (660,000 B warning line, 656,642 B ratchet, 92,256 B headroom).

## 🚀 Earlier Release · v2026.12.17 (Stability & Migration Bedrock)

> Follows v2026.12.16. No new ledger pages: this release completes ecosystem wiring (EN-wire), mobile and i18n compatibility, and hardens the data layer — lazy home chunks, write guards, and the S0–S5 lossless migration with rollback.

### Highlights in v2026.12.17

- **Lazy home chunks (H0)**: io-tools / vehicle-anniv / study / settings-dr / quick-flow now load as deterministic IIFE chunks; the main gzip drops from 655,586 to 543,185 B, and chunk caches are bound to the host epoch so disable/re-enable or hot update invalidates them.
- **Write guards (H1a)**: single-flight schema creation, no rebinding on torn state, invalid-member marking, write validation, timeline ownership and deletion-reference blocking; review closed orphan-AV integrity, legacy-ID history/reference blocking and provisional skipping.
- **Lossless migration (H1b)**: S0–S5 engine with IdRemapTable across four touchpoints, three-generation RowLog compatibility, pre-write member validation and a 30-day rollback gate; migration and rollback are idempotent and resume from a journal checkpoint every 50 relation cells.
- **EN-wire**: write-target Doctor probes, pre-migration snapshots, encrypted-notebook library banner, and study truncation/orphan/shared-AI-channel probes.
- **Compatibility (OPT-11a/11b)**: dvh fallbacks and 44px touch targets, feature-detected camera capture; i18n build aliases plus plugin.json language keys.
- **Checks**: full tests, tsc, svelte-check, i18n, build and smoke are green; main gzip is 543,185 B, 113,457 B below the 656,642 B ratchet limit and 116,815 B below the 660,000 B warning line.

## 🚀 What's New in v2026.12.16 (Grade Scales & Parent Report)

> Follows v2026.12.15.2. This release upgrades free-form grades to scale-aware grades and adds a parent report; legacy score rows still read through the legacy path, and existing ledger/reminder data is unchanged.

### Highlights in v2026.12.16

- **Scale catalog**: nine built-in scales (A–D, Cambridge IGCSE / A Level, GCSE 9–1, IB DP / MYP, US letter, 4/3/2/1, pass/fail) plus legacy Chinese-level and percent views; A*, IB 7 and GCSE 9 are never downgraded.
- **Three score columns**: the scores ledger gains `score_kind` / `grade` / `grade_scale`; old `score` / `grade_level` rows read through legacy, and `grade_level` is mirrored only when representable.
- **Scale entry**: the score form adds "Scoring method / scale", lists only valid values for the selected scale with descriptors, allows a per-row scale override, and never invents a full score for grade-only rows.
- **Cross-scale statistics**: distributions are bucketed per scale and never merged; trends only connect the latest scale and show "scale changed, not comparable"; KPIs count percent rows only and show "— (grade scale)" without them.
- **CSV v2**: new "Scoring method / Grade (scale) / Scale" columns reuse the same validation chain; unknown values fail per row with zero writes, receipts count grade and percent rows separately, and the legacy "Grade" column is unchanged.
- **Parent report**: one-page A4 print preview plus 390 cards; aggregated by term and subject, with no teacher-comment or attendance columns; no /45 for fewer than six IB subjects; boundaries appear only when the scale has a source.
- **Mobile & checks**: no horizontal scroll at 390×844, ≥44px touch targets, light/dark tokens; full tests, tsc, svelte-check and i18n are green, with a real-device walkthrough in the isolated 6807 workspace.

## 🚀 What's New in v2026.12.15.2 (Study Onboarding)

> Follows v2026.12.15.1. This patch only adds study entry points and child-creation guidance; schema, write protocol and idempotency keys stay unchanged.

### Highlights in v2026.12.15.2

- **Direct child creation**: the no-child study empty state's "Add a child" opens the member form with the Child role preselected and returns to the Study Profile after saving.
- **Stable entry points**: Members gains a permanent "Study Profile" entry; the ledger header's "Study Overview" reaches the empty-state guide even with no children.
- **Child role guidance**: adding or editing a member with the Child role explains that it drives study scores and homework.
- **Mobile & checks**: entry points keep 44px touch targets at 390×844 and reuse light/dark tokens; no new top-level tab.

## 🚀 What's New in v2026.12.15.1 (Grade Scores Visible)

> Follows v2026.12.15. This patch only changes reads, statistics, CSV and mobile presentation; schema, write protocol and idempotency keys stay unchanged.

### Highlights in v2026.12.15.1

- **Grade scores visible**: terms with only A/B/C/D or Excellent/Good/Pass/Below pass now show the latest grade, grade distribution and an A→B→A grade band; no percent conversion and no fake line.
- **Split KPIs**: the score rate only counts percent rows and shows "Percent n / grade n"; without percent rows it shows "— (grade scale)"; combined/mock records are counted separately and never enter the overall score rate.
- **CSV grade normalization**: the `grade` column accepts A/B/C/D and Excellent/Good/Pass/Below pass; unknown values such as A* produce a row-level error with allowed values; grade-only rows do not get a default full score.
- **Tighter mobile layout**: 390 first-screen KPIs use a compact 2×2 layout so the Scores tab appears earlier; 44px targets and no horizontal overflow remain intact.

## 🚀 What's New in v2026.12.15 (Child Study Archive)

> This release adds a child study archive: two ledgers for scores and homework, a study screen, CSV long-table import, and read-only mock-score import from Lv Exam.

### Highlights in v2026.12.15

- **Child study archive**: member profiles carry child study context; scores and homework are isolated per child and parents can switch children.
- **Score/homework ledgers**: adds `study-scores` and `study-homework` Attribute View ledgers, bringing the total to 33 life ledgers; fields cover exam name/type/subject/score, homework status/duration/quality, and more.
- **Study screen**: score KPIs, subject trends, homework completion and recent homework, with term filtering; explicit empty, guest, and read-failure states.
- **CSV long-table import**: shared import pipeline for scores and homework, one subject per row; missing key columns disable import, wide tables ask users to transpose first, and receipts distinguish succeeded/partial/pending/failed/already-exists with safe retry only.
- **Read-only mock-score import**: reads mock scores from Lv Exam (protocol 1, read-only, no stems or answers) and archives them for the selected child; re-importing the same run is skipped and exam data is never written.
- **Mobile & accessibility**: 390×844 single column, 44px touch targets, light/dark tokens, safe areas, reduced motion, and keyboard focus handling.

## 🚀 What's New in v2026.12.14 (CSV Five-State Receipts, Uncertain Reminder Renewal & Lazy AI Router)

> This release closes out Wave 1: imports and renewals separate "definitely failed" from "result unknown", and the shared AI router mounts lazily in the background.

### Highlights in v2026.12.14

- **CSV import five-state receipt**: the receipt separates succeeded / partial / pending / failed / already-exists and reports original CSV row numbers; only rows confirmed as not created are safe to retry — partial and pending rows may already be on disk and need a manual check.
- **Unknown write results become "pending"**: when a batch write fails on a network/timeout error that cannot prove whether data landed, the rows are marked pending and never retried automatically; reminder renewal likewise distinguishes "save result pending" from a save failure.
- **More reliable renewal receipt**: success shows a toast before refreshing the list, and a refresh failure no longer flips into "save failed"; the renew button and dialog expose `aria-busy` to prevent double clicks.
- **Ledger rebuild error attribution**: transient errors (timeout / network / superseded request) are separated from a missing ledger, and the former shows a retryable banner instead of telling users to rebuild.
- **Lazy AI router for standalone installs**: 45 seconds after onload the plugin warms the shared AI router with a dynamic import, without blocking first paint; if mounting fails it falls back to SiYuan's native SSE, so analysis no longer silently returns nothing without sibling plugins.
- **Memo-dedupe snapshot restore attribution**: a corrupt snapshot is no longer disguised as "no backup"; corrupt / empty / other errors each get their own receipt.
- **3.9 encrypted-notebook shared guard**: the service layer delegates to the WO-01 `lv-encrypted-notebook` implementation, reports the encrypted-notebook reason and stops the write.

![Live Demo](assets/demo-siyuan-home.webp)

> 📺 Full interactive guides & HD video walkthroughs: [Lv Home Official Docs](https://docs.68298100.xyz/31-管家/31.1-管家-介绍篇) · [Ecosystem Integration Guide](https://docs.68298100.xyz/40-插件联动指南)

---

## 💡 The Problem It Solves

**Lv Home is a family and life management operating system built right into SiYuan Note. It consolidates scattered certificates, prescription medicine expiration dates, vehicle energy consumption, asset depreciation, recurring subscriptions, and family member profiles into native, local, searchable databases. More importantly, it derives multi-stage expiry alerts automatically from objective facts, preventing critical deadlines from slipping through the cracks.**

Have you ever faced these scenarios:
- Passports, driver's licenses, or IDs expired unnoticed until the exact moment you needed to travel or complete government paperwork;
- Prescription medications expired before being finished, or duplicate purchases occurred due to messy storage;
- Vehicle annual inspections or insurance policies lapsed, leading to traffic fines;
- Auto-renewing software subscriptions or credit card annual fees silently charged for months without awareness;
- Elders' lunar birthdays were forgotten, or complex children's vaccination schedules were missed;
- Stored items could not be found, wasting time turning drawers upside down.

Lv Home does not ask you to record cumbersome daily journals. Instead, it relies on an automated **"Log once as fact ➔ System derives all reminders automatically"** loop to keep your household organized effortlessly.

---

## 🌟 Core Capabilities Overview

| Domain | Key Capabilities & Features | User Value |
|---|---|---|
| **🏠 Overview Dashboard** | Graphite-Mist two-layer decluttered dashboard, weekly pulse rhythm, family milestone achievements, fast member-perspective toggle, streamlined daily flow shortcuts | Instant grasp of urgent tasks upon opening each day; eliminate core risks at a glance |
| **⏰ Expiry Reminder Hub** | Dual-date model (objective deadline vs. subjective plan-date), list & calendar grid double views, **one-click copy family notice**, **native calendar offline iCalendar (.ics) export**, multi-stage tiered warnings, saved named views, Markdown weekly digest | Total prevention of overdue tasks; one-click group notice broadcast; seamless import into iOS/Android calendar |
| **🗂️ 33 Life Ledgers & 1-to-1 `.sy` Docs** | 33 life categories; **1-to-1 `.sy` document binding across 10 core entity ledgers**, 3-step lossless migration wizard (Dry-Run / conflict queue / ledger check + 30-day SHA-256 rollback), monthly sharded ledgers, adaptive column widths & pinyin search | Structured fact repository; native SiYuan document & Attribute View bi-directional binding |
| **👥 Member Archive** | Family role tree (self, spouse, children, elders, pets), local avatar storage, **dedicated lunar birthday selector** with accurate solar/lunar conversion, **"Entire Family Together" multi-member chip**, single-member drill-down, vCard export | Drill down into all certificates, assets, vitals, and tasks per member without lunar drift |
| **🔍 Spotlight Search** | Universal `Ctrl+K` hotkey launcher, preloaded pinyin fuzzy indexing, **`#tag` and `!urgent` composite query syntax**, keyword `<mark>` highlighting, keyboard navigation | Locate any household item, certificate number, or storage location in milliseconds |
| **⚡ Quick Capture** | Global `N` key trigger, **energy smart 3-number conversion with dynamic denominations**, Quick Add syntax tags (`@tomorrow`, `!high`, `#category`, `*monthly`), natural language date parsing | Capture thoughts and events immediately with memory defaults; zero friction |
| **📍 Storage Location Index** | Cross-module item storage index with reverse search (e.g. search by "study", "master bedroom", "storage box", "garage") | Never turn drawers upside down again; locate any item instantly |
| **🐴 Shared `lv-kit` & Ecosystem** | **Lv Compass & Quick Action Dock** (20 actions / 3 scenes / no-code Custom Action Workshop), `lvNotify`, `Alt+B` Block Assistant, `lvAiGate` privacy guard, and graceful interop with Checkin, Contacts, Glean, and Speed Switch | Unified workspace launcher and cross-plugin workflow with 100% graceful degradation |
| **🛡️ Privacy & Safety** | Unified Guest Redaction (`guest-redaction.ts`), family Emergency Card (blood type, allergies, contacts), **dual-stack Trash restore**, and cross-device Vault recovery | Safe presentation in public; fast response during emergencies; lossless recovery from accidental deletions |

---

## 🚀 First 3 Minutes: Quick Start Guide

Experience Lv Home's core loop of "Record fact ➔ System derives reminders" in 3 simple steps:

### Step 1: Install & Complete Onboarding
1. In SiYuan Note, open **Settings ➔ Marketplace ➔ Plugins**, search for **siyuan-home**, install and enable it;
2. Click the topbar 🏠 icon or press `Ctrl+Alt+H` (macOS: `⌥⌘H`) to open the Lv Home panel;
3. Select your household setup in the onboarding wizard (e.g. Self, Spouse, Child). The system automatically creates your family profiles and initializes relevant modules.

### Step 2: Register Your First Certificate
1. Switch to the **Family Ledger** tab (shortcut `3`), and select **Certificates** from the module dropdown;
2. Click **＋ New Record** in the upper right corner, and select "ID Card" or "Passport";
3. Enter the certificate name, holder (choose the member created in step 1), document number, and expiry date, then click **Save**.

### Step 3: View the Auto-Generated Reminder Hub
1. Switch to the **Reminders** hub (shortcut `2`);
2. The newly added certificate is automatically placed into the reminder schedule: colored badges appear when approaching expiration;
3. Click to **Complete**, **Snooze 7 days**, or **Plan Today**. You can also click the copy button to format it as a native SiYuan task block (`* [ ] Task`) and paste it into your daily journal!

---

## 🖥️ Panel Anatomy & Structure

Desktop uses a unified flat **Left Navigation Rail (`tab-rail-nav`) + Main Workspace** layout (automatically adapting into a slim topbar + 4-tab bottom bar on narrow/mobile screens):

```text
┌──────────────────────┬────────────────────────────────────────────────────┐
│  🏠 Lv Home          │  [Active Screen Title]       [Avatar] [Status] [🛡️]│
│  [ + Quick Capture N ]├────────────────────────────────────────────────────┤
│  · Today (1)         │                                                    │
│  · Reminders (2)     │              Main Workspace Canvas                 │
│  · Pinned Ledgers    │                                                    │
│  · By Life Scenario  │                                                    │
│  · Library (5)       │                                                    │
│  · Members (4)       │                                                    │
│  · Spotlight Ctrl+K  │                                                    │
│  · Settings          │                                                    │
└──────────────────────┴────────────────────────────────────────────────────┘
```

1. **🏠 Overview**: Family morning report and situation dashboard. Features urgent todo focus, weekly pulse rhythm, pinned ledger quick cards, and inline quick capture.
2. **⏰ Expiry Reminder Hub**: Centralized schedule for all module expiration dates. Switch between list view and native calendar grid (month/week); decouple objective deadlines from today's plan dates; save custom filters as named views; export iCalendar (.ics) or Markdown digests.
3. **🗂️ Family Ledger**: Comprehensive structured data manager across 33 life categories backed by native SiYuan attribute views, with **1-to-1 `.sy` note binding on 10 core entity ledgers**, comfortable/compact table densities, batch deletion with safe trash snapshot recovery, and CSV bulk import/export.
4. **👥 Members**: Household profile center. Tracks blood types, emergency contacts, solar & lunar birthdays; click any card to inspect all certificates, insurance policies, and tasks belonging to that member.
5. **🧩 Ledger Library (`5`)**: Scenario-grouped catalog of all 33 ledgers with clear **1-to-1 Note** badges on the 10 mature core entity ledgers and lightweight ledger capability notes.
6. **⚡ Quick Capture (`N`)**: Centered fast capture sheet for logging events or records without interrupting current workflows; includes natural language date parsing and Alt+K continuous flow.
7. **🔍 Spotlight Search (`Ctrl+K`)**: Universal life spotlight search with instant pinyin matching and direct document jumping.

---

## ⚙️ Settings Reference (Defaults & Impact)

Click the gear icon (⚙) in the topbar to configure Lv Home:

| Category | Option | Path | Default | Purpose & Behavioral Impact |
|---|---|---|---|---|
| **Modules** | Module Toggles | Settings ➔ Modules | 6 Core Modules Active | Toggle activation of the 33 modules. Disabling a module **only hides its entry and never deletes existing ledger data**. Re-enabling restores all records. |
| **Members** | Member Editor | Settings ➔ Members | Empty (Wizard generated) | Add, edit, or remove household members. Removing a member prompts for confirmation and only unbinds relations while preserving ledger rows. |
| **Reminders** | Daily Digest Hour | Settings ➔ Reminders ➔ Schedule | `8` (08:00) | Hour of the day when opening SiYuan posts the daily expiration summary toast. Supports one-click reset to default. |
| **Reminders** | Silent Hours | Settings ➔ Reminders ➔ Schedule | `22 → 8` (22:00 to 08:00) | No popup notifications will disturb the user during this period. Supports one-click reset to default. |
| **Reminders** | Custom Lead Days | Settings ➔ Reminders ➔ Lead Days | Built-in per rule (e.g. 30 days) | Override advance alert days per rule (e.g. license 90 days). Leaving an input blank restores module default. Includes a one-click button to reset all overrides. |
| **Reminders** | Webhook Push | Settings ➔ Reminders ➔ Webhook | Disabled (Empty URL) | Push daily summaries and overdue counts directly to your own self-hosted Bark or ntfy server without passing through any third party. |
| **Data & Migration** | Target Notebook | Settings ➔ Data ➔ Migration | Default (Auto-creates 「🏠 小驴管家」) | Destination notebook where native attribute view documents are created. Can be switched to any personal notebook. |
| **Data & Migration** | Settings Export & Import | Settings ➔ Data ➔ Migration | — | Export settings as a JSON file for backup or cross-device migration. Automatically creates a backup snapshot before importing. |
| **Data & Migration** | Safe Trash | Settings ➔ Data ➔ Trash | Holds up to 50 snapshots | Retains full row snapshots from single and batch deletions. Losslessly restore records to their ledgers; clear trash prompts for double confirmation. |
| **Data & Migration** | Demo Data | Settings ➔ Data ➔ Demo Data | — | Generate sanitized demo data to explore capabilities; provides a one-click clean button to remove demo rows without residue. |
| **About & Diagnostic** | Health Check & Rebuild | Settings ➔ About & Diagnostics | — | Scan attribute view integrity and repair missing standard columns; reset onboarding wizard. |

---

## ⌨️ Keyboard Shortcuts Reference

| Shortcut | Trigger Context | Description |
|---|---|---|
| `Ctrl+Alt+H` (macOS: `⌥⌘H`) | Global (anywhere in SiYuan) | Open or focus the Lv Home main panel |
| `N` | While Lv Home is focused (non-input) | Open the **⚡ Quick Capture** sheet |
| `Ctrl+K` (macOS: `⌘K`) | While Lv Home is focused | Open the **🔍 Spotlight Search** dialog |
| `G` | While Lv Home is focused (non-input) | Toggle Guest Read-Only Mode (PIN verification required to exit if configured) |
| `1` ~ `5` | While Lv Home is focused (non-input) | Switch screens: `1`-Overview, `2`-Reminders, `3`-Ledger, `4`-Members, `5`-Library |
| `?` | While Lv Home is focused (non-input) | Open the Keyboard Shortcuts Help overlay |
| `Esc` | Any modal / drawer open | Dismiss the topmost modal, release background scroll lock, and restore focus |
| `Enter` | Capture form / search input | Submit record / search (does not trigger during IME composition) |
| `Alt+K` | Inside Quick Capture sheet | Keep Context: saves the record and remains open for continuous entry |

---

## ❓ Frequently Asked Questions (FAQ)

### Q1: What happens if a database column is accidentally deleted in SiYuan?
**A**: Data remains intact thanks to Lv Home's **self-healing engine**. When missing columns are detected, a yellow alert bar appears at the top of the ledger table. Clicking **"Auto-fix Columns"** (or selecting "Rebuild all ledgers" in Settings) will automatically recreate missing columns and restore bindings in SiYuan.

### Q2: How can I recover an accidentally deleted ledger record?
**A**: Open **Settings ➔ Data & Migration ➔ Trash**. Lv Home saves complete snapshots of the last 50 deleted records (including all cell data). Click **"Restore"** on the target entry to write it back to your SiYuan database losslessly.

### Q3: Why didn't I receive an expiry popup notification?
**A**: Check the following:
1. Is current system time inside your configured **Silent Hours** (default 22:00 to 08:00)?
2. Is **"Today Silent"** activated for the day?
3. Is the relevant module enabled in Settings (disabled modules do not trigger scans)?

### Q4: How does multi-device synchronization (PC & Mobile) work?
**A**: Lv Home is built on SiYuan's native storage protocol and listens to WebSocket events. When SiYuan syncs data across devices, Lv Home receives `sync` and `dataChanges` events and runs a throttled refresh. Reminders and ledgers update seamlessly without restarting the plugin.

---

## 🔒 Data Location & Privacy Statement

- **Local-First & Data Sovereignty**:
  - Settings, monthly sharded ledgers, member profiles, and 1-to-1 `.sy` entity bindings live locally under `data/storage/petal/siyuan-home/` (`settings.json`, `store.json`, `members.json`, `views.json`, `entity-bindings.json`);
  - All ledger records live inside native SiYuan documents and attribute views in your notebooks;
  - Cross-device disaster recovery (`lvSnapshotVault`) saves per-device isolated shards under `/data/storage/petal/xiaolv-suite/vault/devices/<deviceId>/` (`manifest.json` + `siyuan-home.lvsnap.gz`), automatically stripping API keys/tokens/webhooks and preventing empty-store overwrites.
- **Zero Telemetry & AI Privacy Gate**:
  - The plugin contains **no author-owned cloud servers, external APIs, analytics, or telemetry code**;
  - `lvAiGate` enforces "SiYuan Built-in AI Only" (`aiSiyuanOnly`) when enabled in Lv Compass;
  - The only external network call is the optional user-configured private Webhook URL (e.g. self-hosted Bark), which only transmits sanitized alert counts and titles directly to your endpoint.

---

## 🐴 XiaoLv Plugin Ecosystem

| Plugin | Core Purpose | Repository |
| :--- | :--- | :--- |
| **Lv Check-in** | Local-first habit tracking, countdowns, and yearly heatmaps | [`siyuan-checkin`](https://github.com/xiaolv-suite/siyuan-checkin) |
| **Lv Home** | 1-to-1 `.sy` household archive, expiry alerts, and LifeLog sync | [`siyuan-home`](https://github.com/xiaolv-suite/siyuan-home) |
| **Lv Contacts** | One-person-one-doc PRM, offline China map, and pre-meeting briefs | [`siyuan-contacts`](https://github.com/xiaolv-suite/siyuan-contacts) |
| **Lv Glean** | Deep reading library, grounded library Q&A, and 4 academic citations | [`siyuan-glean`](https://github.com/xiaolv-suite/siyuan-glean) |
| **Lv Cards** | Native FSRS flashcards, SiYuan 3.9 V2 compatibility, and authoring studio | [`siyuan-lv-cards`](https://github.com/xiaolv-suite/siyuan-lv-cards) |
| **Lv Exam** | Timed mock exams, targeted wrongbook drills, and A4 dual-column printing | [`siyuan-exam`](https://github.com/xiaolv-suite/siyuan-exam) |
| **Lv Common** | Native block snippets, dynamic variable forms, and safe clipboard history | [`xiaolv-common`](https://github.com/xiaolv-suite/xiaolv-common) |
| **Lv Speed Switch** | Instant tab switcher, sequential snippet stack, snippet lab, and FAB | [`siyuan-speed-switch`](https://github.com/xiaolv-suite/siyuan-speed-switch) |

---

## 📦 Compatibility & Installation

### Host Requirements
- **SiYuan Note**: `>= v3.8.4`
- **Supported OS**: Windows, macOS, Linux, Android, iOS, HarmonyOS, Docker Web.

### Installation Methods
> **Publishing Status**: `plugin.json` currently has `disabledInPublish: true`, so it is not yet listed on the official SiYuan Marketplace. Please install via Method 1 or Method 2 below.

- **Method 1: Offline Manual Installation (Recommended)**
  1. Download the latest `package.zip` from [GitHub Releases](https://github.com/xiaolv-suite/siyuan-home/releases/latest);
  2. Unzip and rename the folder to `siyuan-home`;
  3. Move it to your SiYuan workspace plugins directory: `data/plugins/siyuan-home/`;
  4. Restart SiYuan Note and enable it under **Settings ➔ Plugins**.
- **Method 2: Build from Source**
  1. Requires Node.js `>= 24.0.0` and pnpm `12.x`;
  2. Run `pnpm install && pnpm build`, then `pnpm make-install` (or `pnpm make-link`).

---

## 📝 Changelog

- **v0.5.205 (2026-11-30)**: v4.0 release with 7-ledger coalesced caching, mobile ledger cards (`390×844`), 9 dead component removals, folded `planned` modules, and slimmed `lv-kit` (`172.73 KiB` / Task Horizon / BA 8px hover corridor).
- **v0.5.204 (2026-11-30)**: v3.1 release fixing bill CSV same-name drop, guest Spotlight privacy bypass, `/lvhome` block-text loss, `lv-kit` Plan B Block Assistant, Android/desktop-mirror fixes, sync-lock retries, and `<=20KB` icon compliance.
- **v0.5.203 (2026-11-29)**: V3 release with finance reconciliation & budget UI, guest PIN gate, low-friction bill/AI capture, `lv-kit` v210 (`block_skill`, Block Assistant zero-occlusion/trigger anchor/wysiwyg-only scope), and R3 UI/IME/pointerdown polish.
- **v0.5.202 (2026-11-28)**: V2 release with `lv-kit` v200 5-chunk slimming, restored SiYuan `litheness` 24×24 outline compass icon, `lvSnapshotVault` disaster recovery with Bark/API key redaction, `lvAiGate` privacy checks, and Wave 2 a11y polish.
- **v0.5.201 (2026-11-27)**: Graphite-Mist 3-layer declutter redesign, unified resilient AV auto-heal across 31 ledgers, walkthrough P0/P1 polish, and `lv-kit` zero Protyle DOM residue sync.
- **v0.5.200 (2026-11-26)**: Milestone release with shared Launchpad/AI Router/Block Assistant 1–8 hubs, `#### 🐴 小驴记录` 4-level diary zone, `.lv-ai-thinking` AI/OCR waiting cards, Vehicle Ledger A+C sync, universal camera capture, `.lv-home` stacking isolation, and zero `:has()` / zero heavy-blur 60fps polish.
- **v0.5.199 (2026-11-26)**: Vehicle Ledger A+C summary sync & dynamic diary log section; universal Camera Capture + Local Upload; unified `.lv-ai-thinking` AI/OCR waiting cards; 4-level collapsible `#### 🐴 小驴记录` diary zone; zero CSS `:has()` selectors & mobile refinements.
- **v0.5.198 / v0.5.197 / v0.5.196**: WebSocket typing micro-transaction filter, SiYuan v3.8.10+ native asset picker & doc tree menu, LifeLog photo stream & atomic undo, Launchpad topbar debounce, and full-ecosystem disaster recovery.

<details>
<summary><b>View Historical Releases (v0.5.194 and earlier)</b></summary>

### v0.5.194 (2026-11-10)
- Launchpad topbar convergence debounce, full-screen mobile exit flow via `openMobileFileById`, pull-down gesture input guard, instant haptic and capsule feedback, and `xiaolv-suite` organization migration.

### v0.5.192 (2026-11-01)
- **Added (One-Click Copy Family Group Notice · CAND-24)**: Added "Copy Family Notice" in reminder card action menus, formatting tasks, deadlines, days remaining, assignees, and notes into structured group notifications ready for messaging apps;
- **Added (Native Calendar Offline iCalendar .ics Export · CAND-25)**: Added "Export Phone Calendar (.ics)" to the Reminders Calendar header, generating standard RFC 5545 `.ics` event files without external dependencies for iOS/Android calendar import;
- **Added (Spotlight Tag & Urgency Advanced Filtering · CAND-26)**: Universal Spotlight (`Ctrl+K`) supports `#tag` (e.g. `#certs`, `#daily`) and `!urgent` / `!overdue` / `!high` composite query syntax with fuzzy pinyin matching and dynamic count headers;
- **Added (Adaptive Column Resizing with Memory Persistence · CAND-27)**: Added draggable column resize handles (`.lv-col-resizer`) on all ledger table headers with a 50px minimum width guard, double-click auto-reset, and session persistence in `settings.ledgerColumnWidths`;
- **Added (XiaoLv Ecosystem Federation Cross-Plugin Synergy)**:
  - **Checkin (`siyuan-checkin`)**: Auto-logs vital records (blood pressure, glucose, weight, temp) and chore completions into daily habit streaks;
  - **Contacts (`siyuan-contacts`)**: Added "Record to Contacts" drawer action to sink gifts, medical visits, and contract events into personal contact timelines;
  - **Glean (`siyuan-glean`)**: Added "Push to Glean Reading" drawer action to ingest lengthy insurance terms and contracts into incremental reading queues;
  - **Speed Switch / Raikiri (`siyuan-speed-switch`)**: Registers home overview widgets and `lvhome.open-capture` quick actions safely with zero latency;
  - **100% Graceful Degradation**: Safe capability detection (`getBridgeSafely`) ensures clean fallback without unhandled console errors when sibling plugins are uninstalled.
- **Optimized (Testing & Quality Assurance)**: Added Step 19 to `scripts/e2e-isolated.mjs` with 20/20 browser e2e checks passing cleanly; 198 test suites and 1,237 automated unit tests all green.

<details>
<summary><b>View Historical Releases (v0.5.191 and earlier)</b></summary>

- **v0.5.191 (2026-11-01)**: Energy 3-number conversion (amount-first, unit-price quantity link, dynamic chips), multi-member selection & "Entire Family Together" chip (`use:memberChips`), user habit memory engine, phantom date `2000-01-01` visual bug elimination, and UTC midnight rollover fix.

- **v0.5.190 (2026-10-31)**: Standard LifeLog timeline format, 3-level collapsible Year/Month/Day reverse outline with SiYuan bidirectional links preserved, precise HH:mm timestamp inputs.

- **v0.5.189 (2026-10-31)**: Quick flow daily journal prioritized with Markdown document sync, streamlined Overview hero cards, universal one-click native doc navigation buttons.

- **v0.5.188 (2026-10-31)**: Aligned native document `data-av-id` seeds, sequential column append in AttributeView tables, and accurate Protyle block focus.

- **v0.5.187 (2026-10-31)**: Fixed Dark Mode button/pill contrast (`1.86:1` ➔ `9.8:1`), Vehicle Card quick Fuel/Charging dialog timing, inline `+/-` quantity steppers on `stock`/`medicine`/`shopping`, and end-to-end Guest Mode filtering & write protection.

- **v0.5.186 (2026-10-31)**: Added `scripts/e2e-isolated.mjs` cold-workspace Chrome e2e suite and fixed 8 production defects (Terser `booleans_as_integers`, Go empty-cell phantom overdue alerts, empty ledger `$effect` loop, onboarding member `avItemId` sync, certificate scalar fields, Quick Event Flow auto-close, Overview location search race, and Guest Mode reactivity).

- **v0.5.185 (2026-10-31)**: Unified cross-module ledger writes via `ledger-writer.ts`, aligned Quick Capture logs with drawers, streamlined UI shell, standardized 100% modal focus traps via `modal-shell.ts`, and inlined a zero-dependency ISO 18004 QR encoder.

- **v0.5.184 (2026-10-31)**: Fixed Terser `pure_getters` production reactivity freeze, trash runtime fingerprint persistence, adhoc memo snooze/mute handling, and completed dual recurrence anchors + Quick Add `*cycle` / priority / tag loop.

- **v0.5.183 (2026-10-30)**: Bento dark accent card, action/data dual-color separation, one-click reminder setting defaults restore, lossless batch delete snapshots, and bundle size optimization.
- **v0.5.182 (2026-10-29)**: `saveRuntime` exclusive lock against race conditions, midnight date normalization, expired medication critical alert, and mobile/ultrawide layout refinements.
- **v0.5.175 ~ v0.5.181 (2026-10-29)**: Modularized view models (`ledger-record-view-model`, `ledger-view-model`, `reminders-view-model`), `runtime-store`, and `plugin-entrypoints`.

See full history in [CHANGELOG.md](./CHANGELOG.md).

</details>

---

## 📄 License

Distributed under the **[MIT License](./LICENSE)**. Data sovereignty and control over your life archive always belong to you.
