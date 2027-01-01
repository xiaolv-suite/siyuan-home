<div align="center">

<img src="icon.png" width="88" alt="Lv Home Logo" />

# 🏠 Lv Home (小驴管家)

### 24/7 Family Life Butler & Expiry Reminder Hub in SiYuan Note

**Private Family Archive · Member-Centric Perspective · Fact-Derived Expiry Reminders · Closed-Loop Action Workflow**

**Current version: v2027.1.0** ｜ [📖 Official Docs](https://docs.68298100.xyz/31-管家/31.1-管家-介绍篇) ｜ [简体中文](./README.md) ｜ [Changelog](./CHANGELOG.md)

**MCP Integration**: [Xiaolv SiYuan Suite — Unified 7-Plugin MCP Spec & Integration Guide](https://github.com/xiaolv-suite/xiaolv-ecosystem-workspace/blob/master/docs/MCP-GUIDE.md)

[![CI](https://github.com/xiaolv-suite/siyuan-home/actions/workflows/ci.yml/badge.svg)](https://github.com/xiaolv-suite/siyuan-home/actions/workflows/ci.yml)
[![Release](https://img.shields.io/badge/version-v2027.1.0-blue)](./CHANGELOG.md)
[![Tests](https://img.shields.io/badge/tests-2%2C622%20passed-brightgreen)](./CHANGELOG.md)
[![SiYuan](https://img.shields.io/badge/SiYuan-%3E%3D%203.8.4-blue)](https://b3log.org/siyuan)
[![Docs](https://img.shields.io/badge/Docs-docs.68298100.xyz-5e59cb)](https://docs.68298100.xyz/31-管家/31.1-管家-介绍篇)
[![License](https://img.shields.io/github/license/xiaolv-suite/siyuan-home)](./LICENSE)

[📖 Official Docs](https://docs.68298100.xyz/31-管家/31.1-管家-介绍篇) · [⬇️ Download](https://github.com/xiaolv-suite/siyuan-home/releases/latest) · [📖 Usage FAQ](./docs/FAQ.md) · [🌐 中文文档](./README.md)

*Local-First · Zero External Cloud Dependencies · Zero Telemetry · Data Stays Strictly in Your SiYuan Workspace*

<br/>

<img src="preview.png" alt="Lv Home Preview" width="880" />

</div>

---

## 🚀 What's New in v2027.1.0 (SQL no-LIMIT zeroing, host read-only guard and bounded-log adoption)

> This 2027.1.0 unified release for Lv Home zeroes out SQL queries without LIMIT (historical daily-note lookups in the diary envelope now carry `LIMIT 64`, matching O6 strict by default), syncs the 2027.1.0 shared kit projections (T-W3-13 primitive hardening, B8 boundary schema fail-closed on unknown/future versions, kit #102 host-readonly close-out), and adopts the host read-only guard `isHostReadOnly` plus `bounded-log` limits (diary quarantine index 20 entries, check-in retry queue 200 entries, sync-reconcile diagnostics 20 entries). The `!important` ratchet baseline is synced (suite-wide 6,697/138). This release-prep change touches version numbers and release docs only; lv-kit managed files, pins, sidecar, tag, budget thresholds, user Markdown and desktop 1440×900 layout remain unchanged; tracked `package.zip.sha256` stays at the v2026.12.75 official sidecar until Linux Release writeback.

- **SQL no-LIMIT zeroing (PR #157)**: the three historical daily-note attribute queries in `src/core/diary-envelope/events.ts` now append `LIMIT 64`, with regression assertions.
- **Host read-only guard (PR #159)**: `siyuan-transport.ts` adds `WRITE_ENDPOINTS`, `HostReadOnlyWriteBlockedError` (code -403) and `assertHostWritable`, blocking write endpoints before any transport call; `siyuan.ts` / `siyuan-asset-ocr.ts` write wrappers are guarded while read endpoints and `plugin.saveData` are unaffected; doc-sync / rowlog / entity-doc-binding / diary-envelope / hub propagate an explicit blocked error; `study-write-guard.ts` defaults to `isHostReadOnly()`.
- **Bounded logs (PR #159)**: `diary-quarantine.ts` index (20 entries, newest-first by `recordedAt`), `checkin-retry-queue.ts` queue (200 entries, oldest-first by `enqueuedAt`/`lastAttemptAt`, preserving `attempts`/`lastError`/`lastAttemptAt`) and `sync-reconcile-diagnostics.ts` in-memory queue (20 entries, oldest-first by `at`) all use `trimBoundedLogEntries`.
- **2027.1.0 kit projections and redline baseline (PR #156/#158)**: syncs `lv-boundary-schema.ts` / `lv-bounded-log.ts` / `lv-host-readonly.ts` / `lv-window-bus.ts` / `ecosystem-bridge-kit.ts` and kit #102 close-out; `scripts/important-baseline.json` syncs suite-wide !important 6,697 / position:fixed 138.
- **Local build (2027-01-01, Windows, v2027.1.0 release prep)**: `dist/index.js` 1,948,444 B (gzip 613,424 B; ratchet 656,642 B / hard 700,000 B), `dist/index.css` 424,436 B, `dist/kernel.js` 48,920 B, `dist/plugin.json` 2,891 B (version 2027.1.0), `package.zip` 2,084,409 B / SHA-256 `fb24e058b2841fa546d8eb4270248396f4a062c95aea1038844b7e49b9be8df9` (local Windows snapshot; tracked `package.zip.sha256` stays at the v2026.12.75 official sidecar until Linux Release writeback); `pnpm build` and `pnpm check:bundle` pass (613,424 ≤ 656,642).
- **Verification**: `pnpm check` (metadata 2027.1.0), full `pnpm test`, `pnpm build`, `pnpm check:bundle`, `pnpm verify:loader`, `pnpm smoke`, `pnpm test:ecosystem:reliability`, `node scripts/check-redlines.mjs`, `pnpm repro:audit` and PR CI; artifact sizes/digests follow the actual `v2027.1.0` tag CI Release.

<details>
<summary>📜 Historical Release Notes Summary (click to expand / collapse)</summary>

- **v2026.12.75**: B1 sync-safe unload flush and shared kit projection sync (PR #153; `disposeAsync()` / `{flush:true}`, `lv-batch-write`, `lv-http`).
- **v2026.12.74**: WP2 Stage B shared kit sync (`lv-ui` light muted contrast deepened, `lv-notice-kit` small font sizes unified to 12px) and whitelist close-out (PR #150, root PR #90/#91).
- **v2026.12.72**: T-W2-16 fetch timeout/link hardening and shared `lv-ial`/`lv-http` (PR #141/#145), T-W2-12 sync-safe (PR #143), T-W2-17 shared `lv-pinyin`/`kernel-readonly` (PR #144/#147), T-W3-03 deterministic packaging (PR #146), T-W3-11 WP2 A-class cleanup (PR #142), T-W2-13 `{#each}` keys (PR #139) and T-W4-02 Stage B (PR #140); backfilled 2026.12.72 home-chunks revs.
- **v2026.12.71**: W5-B3 P3-2a–2g sharedSlots migration (55 keys) and Stage B sync-kit (PR #136); backfilled 2026.12.71 home-chunks revs.
- **v2026.12.70**: compass-daily chunk, P2 wave-4 six keys into sharedSlots, P3-0 dead cleanup and Stage B sync-kit (PR #133); backfilled 2026.12.70 home-chunks revs.
- **v2026.12.69**: W5-B3 sharedSlots migration (P1 canonical registry + P2 three waves) and Stage B sync-kit (PR #130).
- **v2026.12.67**: microkernel version injection & runtime dedupe, settings a11y and home-chunks rev backfill (PR #122).
- **v2026.12.66**: axe-core accessibility gate, Stage B Doctor feedback loop, home-chunks rev backfill and mobile member-pill fixes (PR #118/#119).
- **v2026.12.65**: mobile member pills 32px fix, README MCP interlinks and Stage B compass dock order fix (PR #114/#115).
- **v2026.12.64**: mobile 44px member pills/pinned badge tuning, Stage B lv-kit 44px sync and 2026.12.64 home-chunks rev backfill (PR #110/#111).
- **v2026.12.62**: Wave 4 — shared microkernel shim canary (`lv-kit-shim.ts`/`wave4-canary-shim.ts` + external `lv-kit-runtime.js`), `siyuan` 1.2.9→1.3.0, Stage A0/B 42-entry lv-kit sync and 12.62 home-chunks rev backfill; user Markdown, budget JSON and sidecar unchanged.
- **v2026.12.61**: Wave 3 architecture hardening — `diary-envelope` split into five domain modules (`types`/`transport`/`outbox`/`reconcile`/`events`) with the rowlog bypass shut off; unified attachment limits (10 MB / 20 items / 5 MB vehicle photos) and same-origin PDF preview security; Wave 3 Stage B lv-kit 42 lock entries, deterministic packaging and CalVer mtime no-cross-year fix.
- **v2026.12.60**: Wave 2 unified base (Stage B lv-kit 36 lock entries / 6 new core primitives), readable `sanitizeLvUserError` redaction for user-facing errors, onboarding step progress/cancel, shared IME/lunar/concurrency primitive wiring and hardcoded color convergence.
- **v2026.12.57**: typed `DiaryCorruptError` quarantine and isolated settings export, AV `setCell` optimistic-lock conflict dialog, three XSS fixes, fail-closed import pre-backup readback, local `localDateKey` member birthdays, 13 `planned` modules collapsed by default, and Wave 1b shared lv-kit/`check-redlines.mjs`/CI alignment.
- **v2026.12.56**: ICS lone-CR escaping, lunar 2100 tail (`2101-01-01..28`) round-trips, and mobile bottom-nav `role="tablist"` / onboarding progress accessible name.
- **v2026.12.55**: 2026.12.55 Lv Home catch-up release folded in the unreleased 12.54 content (Dependabot / Svelte 5.63 runtime-init adaptation and H-01/H-02 status-table correction) and fixed the release-fixture DOM stubs / verify-loader.
- **v2026.12.54**: 2026.12.54 unified release preparation (Lv Home): Dependabot dependency upgrade and Svelte 5.63 runtime initialization adaptation, H-01/H-02 status table correction (docs-only); not released because the `v2026.12.54` tag Release failed Post-verify — content folded into `v2026.12.55` (tag neither reused nor moved).
- **v2026.12.51**: 2026.12.51 unified release for Lv Home: mobile walkthrough fixes, read-only kernel MCP lv_home, bare-Chinese zero and lv-kit hardening.
- **v2026.12.48**: Track 0 close-out batch for Lv Home — UI modernization pilot (four-metric strip, token alignment, 760px mixin), visual fixes (member filter wrapping, quick-capture date/time, settings switches) and lv-kit 2026.12.48 (`lv-notice-kit.ts` slimming + live `getDoc()` + `lv-kernel-mcp.ts` wrapper).
- **v2026.12.43**: Wave 1 core-flow polish (Lv Home): pre-upload encrypted-notebook admission, subscription default month and copy i18n, form decimal keyboards/IME/learned locations/keep-context/template defaults/certificate validation, and #22202 native tab history with module restoration.
- **v2026.12.42**: unified eight-plugin maintenance patch: version numbers and release documentation baseline bumped to 2026.12.42; no functional, interaction, styling, data-model or budget changes; user Markdown, budget JSON and shared kit unchanged.
- **v2026.12.41**: unified eight-plugin maintenance release: version numbers and release documentation baseline bumped to 2026.12.41; no functional, interaction, styling, data-model or budget changes; user Markdown, budget JSON and shared kit unchanged.
- **v2026.12.40**: UI detail polish (Lv Home P1): fixed viewport-clamped "More" menu, drawer tab ARIA/arrow-key roving, focusable ledger column-resize separator, quick-capture ARIA and mobile touch targets; user Markdown and budget JSON unchanged.
- **v2026.12.39**: experience batch 2: quick capture inherits the filtered member with attribution notice, one-step to-do "View" jump with failed-scan warning/retry, mobile reminder "More → Postpone" layering fix, and `afterAll` timeout stability; user Markdown and budget JSON unchanged.
- **v2026.12.38**: experience first batch: overdue postponement honors the member filter, quick fuel/charge capture opens the full editable dialog with explicit vehicle selection (no hard-coded estimate prefills or write-backs), per-module ledger filters, Save/Discard/Keep-editing guard on closing dirty settings, module-disable cancel rollback and shared member validation; user Markdown and budget JSON unchanged.
- **v2026.12.37**: unified eight-plugin release: four AI security fixes (P2-4–P2-7), full WP-11 legacy chunk clear-out, the B-01 capture security fix and the shared focus-trap `parentNode` dedupe fix, and the release CI switch to the org reusable template; user Markdown unchanged, desktop 1440×900 layout and budget JSON untouched.
- **v2026.12.36**: unified eight-plugin release: Batch 0 shared-base security hotfix and SiYuan notice-center intake fixes; user Markdown unchanged, desktop 1440×900 layout and budget JSON untouched.
- **v2026.12.34**: mobile delivery & quality wrap-up: ≥4.5:1 contrast, reminder dedup and sync reconciliation diagnostics, renewal rollback and lifecycle guards, SiYuan 3.9 first-run `createDocWithMd` backoff retry and second provisioning pass.
- **v2026.12.33**: mobile space & density spec v1 (≤640px only): compact overview / quick capture layout and true 44×44 hit areas; desktop 1440×900 and shared kit unchanged.
- **v2026.12.32**: shared-layer KIT P1 (top-bar allowlist, bridge safety, AI routing, secret-host) and KIT-09~05 lifecycle / streaming / overlay wrap-up; README test badge synced to the actual full-suite count.
- **v2026.12.31**: data-integrity P0 hardening (snapshot-before-delete trash, full pagination for entity queries, fail-closed migration journal, diary shard reconciliation); KIT-02 lossless snapshot/DR; P1 fixes for entity/member migration and check-in linkage.
- **v2026.12.30**: second-round UI walkthrough fixes (touch and type floors on overview / ledgers / anniversaries, separate buttons on pinned cards, remaining hardcoded Chinese removed from English UI); shared overlay sync; health vitals logs included in export/archive (masked by default).
- **v2026.12.29**: Q-wave UX fixes: Compass/inbox control text reaches WCAG AA, 44px coarse-pointer targets, modal layers unified on lv-z tokens, sub-12px fonts cleared and Stage 1 critical defects fixed; Wave1 K-03~K-06 and read-only Linux zip preflight.
- **v2026.12.28**: shared base K-01 notice-kit zero-behavior slimming and K-02 Compass `lv-kit-capture.js` lazy chunk with publish resource registration.
- **v2026.12.22**: mobile overview reflow, 44px/24px touch targets, unknown ledger categories displayed as "Uncategorized" while preserving raw values, and anniversary aggregation M-16 off by default for fresh installs.
- **v2026.12.21**: keyboard-safe confirm dialogs, honest "complete all today's tasks" receipts, notice/search/9-section settings/recovery checks and honest AI copy, block-assistant fixes; home sync-churn and mobile home UI fixes.
- **v2026.12.19**: audit P0 (M-03/M-04/M-15), runtime write convergence, health/parenting redaction, wide asset detail drawer and Compass D4 sync.
- **v2026.12.18**: GJ1–GJ5 walkthrough fixes (ledger field round-trip, relation writes and migration impact, asset tiers/TCO, end-to-end health privacy, vaccine dedupe); 3.9 encrypted-notebook fail-closed writes, GH3 capability negotiation, GH5 font gate and lv-kit sync.
- **v2026.12.17**: stability & migration bedrock: five lazy home chunks, write guards (H1a), S0–S5 lossless migration with 30-day rollback (H1b), EN-wire ecosystem probes and mobile/i18n compatibility.
- **v2026.12.16**: grade scales & parent report: 9 built-in scales, three score columns and cross-scale statistics, CSV v2, one-page A4 / 390-card reports.
- **v2026.12.15.2**: study onboarding: direct child creation from the empty state, a permanent Study Profile entry in Members, and child-role guidance.
- **v2026.12.15.1**: grade scores visible: A–D / Excellent–Good–Pass–Below pass display, split KPIs, CSV grade normalization and 2×2 mobile KPIs.
- **v2026.12.15**: child study archive: scores/homework ledgers (33 ledgers in total), study screen, CSV long-table import and read-only mock-score import from Lv Exam.
- **v2026.12.14**: CSV five-state receipts, unknown write results marked pending, renewal receipts and `aria-busy`, ledger rebuild error attribution, lazy AI router for standalone installs, and shared 3.9 encrypted-notebook guard.
- **v2026.12.13 ~ v2026.12.4**: unified CalVer and ecosystem sync; duplicate memo merge with snapshot, mobile overlay spacing, 3.9 encrypted-notebook admission, AI router recovery, block-menu consolidation, ledger column-mapping drift fix, cold-start overlay, guest export blocking and legacy diary cleanup.
- **v2026.12.3 ~ v2026.12.0**: 12.3 hotfix (empty-ledger flicker / `lv-kit` cross-version style isolation), 12.2 (monthly sharded ledgers and minimalist notices), 12.1 (security hardening / non-forgeable bridge proof / mutex), 12.0 (concurrent-write hemostasis / strict closed-notebook guard).
- **v2026.11.1**: v4.1 unified calendar milestone: serialized write locks, expiry-reminder dedupe, closed/unlocked notebook checks and exact ecosystem notebook matching.
- **v0.5.206 ~ v0.5.196**: v4.0.1 disk persistence for base switches, finance 7-table concurrent cache and mobile ledger cards, finance reconciliation / budget UI / guest PIN, ecosystem base slimming, Graphite-Mist declutter redesign, Vehicle Ledger A+C sync, LifeLog photo stream and atomic multi-block undo, mobile simplification and more.
- **v0.5.195 ~ v0.1.0**: earlier v0.5.x, v0.4.x, v0.3.x, v0.2.0 and v0.1.0 iterations; see the full changelog.

> 📌 Full version history: [CHANGELOG.md](./CHANGELOG.md).

</details>

![Live Demo](assets/demo-siyuan-home.webp)

> 📺 Full interactive guides & HD video walkthroughs: [Lv Home Official Docs](https://docs.68298100.xyz/31-管家/31.1-管家-介绍篇) · [Ecosystem Integration Guide](https://docs.68298100.xyz/40-插件联动指南)

---

## 🐴 XiaoLv Plugin Ecosystem & Community

Lv Home is one of the 8 official plugins in the XiaoLv SiYuan ecosystem (currently not yet listed on the official marketplace; see installation below). All plugins share the Lv Compass top-bar hub, universal cross-plugin search and unified backup/recovery:

| Plugin | Core Purpose | Marketplace / Repository |
| :--- | :--- | :--- |
| **Lv Check-in** | Local-first habit tracking, schedule reminders and multi-dimensional life heatmaps | [`siyuan-checkin`](https://github.com/xiaolv-suite/siyuan-checkin) |
| **Lv Home** | 1-to-1 `.sy` household archive, certificate/policy expiry alerts and LifeLog sync | [`siyuan-home`](https://github.com/xiaolv-suite/siyuan-home) |
| **Lv Contacts** | One-person-one-document relationships, offline people map and pre-meeting briefs | [`siyuan-contacts`](https://github.com/xiaolv-suite/siyuan-contacts) |
| **Lv Glean** | Clipping digestion, grounded reading-library Q&A and 4 academic citation styles | [`siyuan-glean`](https://github.com/xiaolv-suite/siyuan-glean) |
| **Lv Cards** | Native FSRS scheduling, SiYuan 3.9 V2 compatibility and all-scenario authoring | [`siyuan-lv-cards`](https://github.com/xiaolv-suite/siyuan-lv-cards) |
| **Lv Exam** | Realistic mock exams, targeted wrong-answer drills and A4 dual-column printing | [`siyuan-exam`](https://github.com/xiaolv-suite/siyuan-exam) |
| **Lv Common** | Native block snippets, dynamic variable templates, nested fragments and safe clipboard history | [`xiaolv-common`](https://github.com/xiaolv-suite/xiaolv-common) |
| **Lv Speed Switch** | Instant tab switching, sequential snippet stack, snippet lab and smart floating ball | [`siyuan-speed-switch`](https://github.com/xiaolv-suite/siyuan-speed-switch) |

💬 **Official QQ Group for feedback and feature requests**: **871707735** (developers online; reports and ideas welcome).

---

## 🎯 Why Lv Home? What Problems Does It Solve?

In a busy household, certificates, prescriptions, asset maintenance records and recurring payments are scattered across chat favorites, phone memos, physical drawers or memory. **Forgetting is easy, and manual bookkeeping is tedious to sustain.**

| Pain Point | Limitation of Traditional Tools / Manual Notes | Lv Home Solution |
| :--- | :--- | :--- |
| **Expiring certificates & qualifications** | Passports, driver's licenses or IDs silently expire until you urgently need them | **Objective rule-based derivation**: enter an expiry date once and get tiered alerts at 90/30/7 days before expiry |
| **Family health & medicine cabinet** | Prescriptions run out before you notice, or duplicate purchases pile up | **Medicine expiry alerts & stock tracking**: opened-shelf-life conversion, medication notes and allergy/contraindication details tied to member profiles |
| **Vehicle inspection & insurance renewal** | Lapsed policies or inspections cause fines; maintenance intervals are fuzzy | **Full vehicle lifecycle**: mileage/time dual-track maintenance reminders, with policies, violations and fuel/energy ledgers in one place |
| **Memberships & auto-renewals** | App subscriptions and card annual fees quietly charge for months | **Recurring spending & subscription radar**: planned fixed-cycle vs. actual charge-date roll-forward, with proactive reminders before charge day |
| **Elders' birthdays & family records** | Lunar birthdays are easy to forget; vaccination schedules are tedious to track | **Member-centric panorama**: automatic lunar/solar conversion, drilling through certificates, health and to-dos by person |
| **Searching for stored items** | Spare keys, invoices and paper contracts disappear into drawers | **Storage-location reverse index**: search "storage box" or "study" to see everything kept there |

Lv Home does not demand daily manual bookkeeping. It runs a closed loop of **"enter facts once, the system derives the entire reminder workflow automatically"**, keeping every important family record in order.

---

## 🌟 Core Capabilities

| Area | Key Capabilities & Features | Practical Value |
|---|---|---|
| **🏠 Panoramic Overview** | Graphite-Mist two-layer decluttered home dashboard, Weekly Pulse rhythm, family milestone achievements, fast member-perspective switching, daily-flow shortcuts | See every urgent family task the moment you open it; scan core risks at a glance |
| **⏰ Expiry Reminder Hub** | Dual-date model (objective deadline vs. subjective plan date), dual-cycle anchors (fixed plan-date cycle vs. roll-forward from actual completion), one-click tiered snooze, list + native calendar grid, one-click copy family notice, offline native iCalendar (.ics) export, named views and Markdown weekly digest | Eliminate overdue items; broadcast family to-dos in one click; import seamlessly into iOS/Android calendars |
| **🗂️ 33 Life Ledgers & One-Item-One-Doc** | 33 scenarios covering certificates, vehicles, health, insurance, medicine, assets, contracts and more; **1-to-1 `.sy` document binding across 10 core entity ledgers**, 3-step lossless migration wizard (Dry-Run / conflict queue / ledger check + 30-day SHA-256 rollback), monthly sharded ledgers | Structured facts with adaptive column widths and drag-resize; native SiYuan documents and Attribute Views bound bidirectionally |
| **👥 Member Archive Center** | Family role tree (self, spouse, children, elders, pets), local avatars, **dedicated lunar birthday picker** with accurate solar/lunar conversion, "Entire Family Together" multi-member selection, per-member drill-down and vCard export | Retrieve all certificates, assets, vitals and to-dos by person; lunar birthday conversion stays accurate |
| **🔍 Spotlight Search** | Global `Ctrl+K` launcher, preloaded pinyin fuzzy index, `#tag` and `!urgent` advanced query syntax, keyword `<mark>` highlighting and keyboard streaming navigation | Locate any life record, certificate number or storage location in seconds |
| **⚡ Quick Capture** | Global `N` hotkey, energy smart 3-number conversion with dynamic denominations, Quick Add syntax (`@tomorrow` / `@+3d`, `!high/!medium/!low`, `#category`, `*monthly` / `*!14d`), natural-language date parsing | Capture thoughts and transactions instantly; the memory engine reuses common parameters without interrupting your workflow |
| **📍 Storage Location Lookup** | Cross-module dynamic storage-location index; reverse search by "study", "master bedroom", "storage box", "garage" | No more rummaging through drawers; find "where did I put it" instantly |
| **🐴 Shared Lv Kit & Ecosystem** | **Lv Compass Quick Action Dock** (20 actions / 3 scenes / no-code custom workshop), minimalist unified notices, Block Assistant `Alt+B` and `lvAiGate` privacy guard; 100% graceful cooperation with Check-in, Contacts, Glean and Speed Switch | Plug into the Lv ecosystem with zero friction and one-click high-frequency actions; zero errors when sibling plugins are absent |
| **🛡️ Privacy & Safety Tools** | Unified Guest Redaction (`guest-redaction.ts`), family Emergency Card (blood type / allergies / emergency contacts), annual life review map, **dual-stack Trash restore** and cross-device snapshot vault | Hide sensitive numbers and certificates in one click; losslessly restore deleted ledger rows and bound documents |

---

## 🚀 Three-Step Quick Start (First 3 Minutes)

1. **Step 1: Create family members**
   Open Lv Home and click **Members** in the bottom navigation. A "Self" profile is created by default. Click **＋ Add Member** at the top right to add a spouse, child or parent with name and birthday. For lunar birthdays, simply tick **Lunar** and the matching Gregorian reminder date is derived automatically every year.
2. **Step 2: Register your first important certificate**
   Go to **Ledger** in the top navigation → choose **Certificates** on the left → click **＋ New** at the top right and enter the ID card or passport expiry date. After saving, an expiry rule is derived automatically and alerts appear on the reminder hub ahead of time.
3. **Step 3: Daily check-in and quick capture**
   Press `Ctrl+Alt+H` (macOS: `⌥⌘H`, or click the house icon in the top bar) to open the overview dashboard and scan upcoming reminders. To log an expense or a quick note, press `N` to open the Quick Capture sheet.

---

## 🖥️ Main Panels

On desktop, Lv Home uses a single-layer **Left Unified Flat Navigation Rail (`tab-rail-nav`) + Main Workspace** layout (on narrow/mobile screens it collapses into a slim top toolbar plus a 4-item bottom navigation):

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

| Panel | Scope | Core Purpose & Scenarios |
|---|---|---|
| **🏠 Overview (Today)** | Panoramic dashboard & today focus | Combines today's must-dos, weekly pulse, urgent expiry items and asset overview — scan once every morning |
| **⏰ Reminders (All)** | Expiry rules & schedule hub | Review every derived to-do and expiry reminder in list/calendar views; snooze or complete in one click |
| **🗂️ Ledger** | 33 structured fact databases | Category ledgers for certificates, vehicles, insurance, medicine, assets, contracts and more; column drag-resize, advanced filters and export; 10 core entity ledgers support 1-to-1 `.sy` binding |
| **👥 Members** | Member center & personal panorama | Inspect certificates, medications and to-dos per person; family role tree and vCard export |
| **🧩 Library** | Enable and pin the 33 ledgers on demand | Manage enable/pin state by life scenario; badge the 10 core one-item-one-doc ledgers and lightweight extensions |
| **⚙️ Settings** | Preferences & data safety | Configure module switches, reminder schedule, Webhook push, data backup/export and guest redaction rules |

---

## ⚙️ Settings Reference (Defaults & Impact)

Lv Home works out of the box and can be tuned to personal preference. Settings are organized into five areas: **Modules / Members / Reminders / Data & Help / About & Support**:

| Area | Option | Key / Location | Default | Impact & Recommendation |
|---|---|---|---|---|
| **Modules** | Module toggles | `settings.enabledModules` | 5 core modules enabled: Members, Certificates, Health, Assets, Medicine (Members always on) | Enable the 33 ledgers on demand; disabling only hides the entry and stops its reminders — existing ledger data is kept and can be re-enabled anytime |
| **Members** | Family member profiles | `settings.members` | Empty (onboarding creates "Self") | Maintain roles, solar/lunar birthdays and emergency contacts; removing a member only unbinds relations and keeps ledger rows |
| **Reminders** | Daily digest hour | `settings.notifyHour` | `8` (08:00) | First SiYuan launch at or after that hour pushes the daily expiry digest (0–23, one-click reset) |
| **Reminders** | Silent hours | `settings.silentFrom` / `settings.silentTo` | `22 → 8` (22:00–08:00) | No popup reminders during this period; use start > end to span midnight |
| **Reminders** | Custom lead days | `settings.leadOverrides` | Empty (per-module/rule defaults, e.g. 30 days) | Override advance days per module/rule; leaving a field empty restores the default; one-click clear all overrides |
| **Reminders** | Webhook push | `settings.webhookEnabled` / `webhookMode` / `webhookUrl` | Off / `bark` / empty | Self-hosted **Bark** (GET) or **ntfy** (POST) only; sends only counts and the first 3 titles; empty or disabled means no push; includes a test send |
| **Reminders** | Check-in integration | `settings.checkinBindings` | Empty | Bind Lv Check-in habits to members; linked members write vitals, chores and completed to-dos to the matching habit, unbound members write nothing |
| **Reminders** | Budget limits | `settings.budgetLimits` | Empty | Set monthly budget caps per expense category, including custom categories |
| **Reminders** | Contacts birthday dedupe | `settings.dedupeContactBirthdays` | Off | When enabled, members linked to Lv Contacts no longer trigger duplicate Lv Home birthday reminders |
| **Data & Help** | Default ledger notebook | `settings.targetNotebookId` | Empty (use or create 「🏠 小驴管家」) | Preferred target notebook for new module ledgers; encrypted notebooks are labelled and writes are blocked |
| **Data & Help** | Quick top-up presets | `settings.fuelPresetAmounts` / `chargePresetAmounts` | Fuel `200/300/500`; charging `30/50/100` | Quick amount chips for fuel/charging in quick bookkeeping |
| **Data & Help** | Settings import/export & backup | Settings → Data & Help | — | Export/import settings JSON (auto backup before import, restorable); cross-device snapshot vault `lvSnapshotVault`; full-ecosystem joint backup |
| **Data & Help** | Safe Trash / demo data | Settings → Data & Help | Last 50 deleted snapshots / none | Restore single or batch-deleted snapshots losslessly; generate or clear demo data in one click |
| **About & Support** | Health check & diagnostics | Settings → About & Support | — | Inspect Attribute Views, repair missing columns, rebuild ledgers, export redacted diagnostics and rollback guidance |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action | Context | Notes |
|---|---|---|---|
| `Ctrl+Alt+H` (macOS: `⌥⌘H`) | Open / collapse the Lv Home main panel | Anywhere in SiYuan | Instant toggle without interrupting the note you are editing |
| `Ctrl+K` (macOS: `⌘K`) | Open Spotlight Search | Inside Lv Home | Pinyin initials fuzzy matching and `#tag` filtering |
| `N` | Open Quick Capture sheet | Inside Lv Home (non-input) | Quickly log an expense, memo or task; press `Enter` to submit |
| `G` | Toggle Guest Redaction mode | Inside Lv Home (non-input) | Masks sensitive assets and certificate numbers; exiting requires the configured PIN |
| `1` ~ `5` | Switch primary screens | Inside Lv Home (non-input) | `1`=Overview, `2`=Reminders, `3`=Ledger, `4`=Members, `5`=Library |
| `Esc` | Dismiss the active dialog or close the panel | Any dialog / overlay | Follows the standard modal back-stack and exits layer by layer safely |
| `?` | Open the keyboard Shortcuts Help overlay | Inside Lv Home (non-input) | Shows all interactive shortcuts for the workbench |

---

## ❓ FAQ & Troubleshooting

- **Q1: Where is my data stored? How do I migrate to a new computer?**<br>
  **A:** All data stays local in your SiYuan workspace — configuration/runtime state under `data/storage/petal/siyuan-home/`, and ledger records in native SiYuan notebook documents and Attribute Views. Nothing goes to a vendor cloud. To migrate, use SiYuan's built-in sync, or export settings / cross-device snapshot vault / full-ecosystem backup under **Settings → Data & Help** and import on the new device.
- **Q2: Why didn't I receive a system popup for an expiry reminder?**<br>
  **A:** Check three things: 1) SiYuan Note is running; 2) the daily digest hour in Settings has passed and the current time is not inside silent hours; 3) the operating system allows SiYuan Note to send desktop notifications.
- **Q3: How do I embed Lv Home data in SiYuan note content?**<br>
  **A:** Every Lv Home ledger uses a data structure compatible with SiYuan's native Attribute Views. Type `/` in any note to insert the matching block reference and connect the life ledger on the left with the knowledge note on the right.
- **Q4: Can multiple people edit Lv Home data concurrently?**<br>
  **A:** Lv Home is built on SiYuan's single-user local database architecture. If family members all need access, use SiYuan's official Docker deployment or LAN serve mode so everyone visits the same SiYuan workspace through a browser.

---

## 🔒 Data Location & Privacy

Lv Home follows a strict **Local-First** architecture:

- **Truly private data**: all family member profiles, certificate details, ledger records and expiry reminders are stored in the local workspace and native SiYuan documents/Attribute Views:
  ```text
  data/storage/petal/siyuan-home/
  ├── settings.json          # module toggles, member profiles, reminder hours, Webhook config and ledger targets
  ├── hub-runtime.json       # reminder/memo runtime state, plan dates, named views and trash snapshots
  └── rowlogs.json           # operation row logs (migration backups and diary envelopes are created on demand)
  ```
- **Cross-device vault & AI privacy gate**:
  - Cross-device snapshot vault (`lvSnapshotVault`) keeps per-device isolated shards under `/data/storage/petal/xiaolv-suite/vault/devices/<deviceId>/` (`manifest.json` + `siyuan-home.lvsnap.gz`); an empty store never overwrites a non-empty snapshot; since KIT-02 the snapshot is a lossless deep copy and may contain configured settings such as the Webhook URL — keep backup files private;
  - The unified AI privacy gate (`lvAiGate`) lets you enable "SiYuan Built-in AI Only" in Lv Compass with one click and hard-blocks unauthorized external calls.
- **Zero telemetry & external network**: the plugin contains no third-party analytics, statistics or tracking SDK. Unless you explicitly enable and configure a self-hosted Bark / ntfy Webhook URL, Lv Home never sends data to external servers; pushes contain only summary counts and the first 3 titles.
- **Your data is always portable**: export settings JSON, an offline manual, cross-device snapshot vault and full-ecosystem joint backup; the 3-step lossless migration wizard and 30-day SHA-256 rollback keep migrations safe.

---

## 📦 Compatibility & Installation

- **Host requirement**: **SiYuan Note >= v3.8.4** (desktop Windows / macOS / Linux as well as Android / iOS mobile)

> **Marketplace status**: `plugin.json` currently sets `disabledInPublish: true`, so the plugin is not yet listed on the official SiYuan Marketplace. Install it via the local/release package methods below; once the listing is enabled it can be installed directly from the Marketplace.

### Method 1: Manual release package installation (recommended)
1. Download the latest `package.zip` from [GitHub Releases](https://github.com/xiaolv-suite/siyuan-home/releases/latest) (or use a local `pnpm build` package);
2. Extract it into the SiYuan workspace directory: `data/plugins/siyuan-home/`;
3. Restart SiYuan Note and enable it under **Settings → Marketplace → Installed**.

### Method 2: Build from source and install locally
1. Requirements: Node.js `>= 24.0.0`, pnpm `12.x`;
2. In the repository root run `pnpm install && pnpm build`;
3. Run `pnpm make-install` (or `pnpm make-link` to create a development symlink).

### Method 3: SiYuan Marketplace (pending listing)
`disabledInPublish: true` currently keeps the plugin out of the official Marketplace index; not finding it in search is expected. Once publishing is enabled, one-click installation from the Marketplace will be available.

---

## 📄 License

[MIT License](LICENSE) · Copyright (c) 2024-2026 xiaolv-suite
