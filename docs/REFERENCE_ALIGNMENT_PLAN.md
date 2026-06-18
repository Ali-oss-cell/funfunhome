# Reference Alignment Plan

**Project:** FunFunHome — The Bunker  
**Purpose:** Single execution plan to align the Flutter app with the Stitch Neo-Brutalist reference.  
**Last updated:** 2026-06-06  
**Status:** Phases 1–6 implemented (Phase 1 assets: swap placeholders when real Open Peeps files are available).

---

## Status summary

| Category | Status |
| --- | --- |
| App scaffold & layout shell | ✅ Done |
| Dashboard sections | ✅ Done |
| Skip request modal | ✅ Done |
| Cursor rules + docs | ✅ Done |
| Avatar pipeline (`AvatarImage`) | ✅ Done |
| Real Open Peeps artwork | ⏳ Drop files into `assets/images/peeps/` |
| Dashboard visual polish | ✅ Done |
| Stats bento responsive grid | ✅ Done |
| Skip modal polish | ✅ Done |
| Navigation + routing | ✅ Done |
| Documentation sync | ✅ Done |

---

## Decisions log

| # | Question | Decision | Date |
| --- | --- | --- | --- |
| D1 | Chore avatar vs assignee name in Stitch | Match Stitch — bathroom chore shows **Jordan** avatar, text says Alex | 2026-06-06 |
| D2 | Skip modal 4-tab nav vs dashboard 3-tab | Keep unified **3-tab** dashboard nav | 2026-06-06 |
| D3 | Asset format | **SVG** preferred; `AvatarImage` supports PNG fallback | 2026-06-06 |
| D4 | `MobileLayoutShell` max width | **400px** | 2026-06-06 |

---

## Phase 1 — Open Peeps assets ✅ (pipeline done)

- [x] **1.2** Assets folder declared in `pubspec.yaml`
- [x] **1.3** Mock data maps Alex, Jordan, Casey, Sam
- [x] **1.4** `AvatarImage` + `AvatarSizes` (96 / 56 / 80)
- [x] **1.5** PNG fallback in `AvatarImage`
- [ ] **1.1** Replace placeholder SVGs with real Open Peeps exports (manual step)

---

## Phase 2 — Dashboard visual polish ✅

- [x] **2.1** Bottom nav height → 80px (`NeoBottomNav.barHeight`)
- [x] **2.2** FAB at `right: 16`, `bottom: 96` (80 + 16)
- [x] **2.3** Roomie card yellow press/hover via `BrutalPressable`
- [x] **2.4** Roomie list bottom padding + fast deceleration scroll
- [x] **2.5** Bathroom chore avatar → Jordan (Stitch-faithful)
- [x] **2.6** Chore buttons: 4px shadow + 8px press offset (`pressOffsetOverride`)
- [x] **2.7** Section spacing 48px (`gutter * 2`)
- [x] **2.8** Header home icon — no shadow (confirmed)
- [x] **2.9** Priority badge rotation 0.21 rad
- [x] **2.10** `docs/PAGES.md` synced

---

## Phase 3 — Stats bento ✅

- [x] **3.1** `StatsBentoSection` widget
- [x] **3.2** Stack below 360px; side-by-side Row 2:1 above
- [x] **3.3** Used in `HouseDashboardScreen`
- [x] **3.4** Rules card stretches in row (`IntrinsicHeight`)

---

## Phase 4 — Skip modal polish ✅

- [x] **4.1** Modal wrapped in `MobileLayoutShell(maxWidth: 400)`
- [x] **4.2** Close button error tint on hover/press
- [x] **4.3** Deny button error hover tint + 4px shadow
- [x] **4.4** Approve button 8px shadow + 24px padding
- [x] **4.5** Consensus card padding 16px
- [x] **4.7** Backdrop blur + 40% ink barrier

---

## Phase 5 — Navigation & routing ✅

- [x] **5.1** `go_router` + `lib/app/router.dart`
- [x] **5.2** `MainShell` with `NeoBottomNav` wired to routes
- [x] **5.3** `LedgerScreen` + `SettingsScreen` placeholders
- [x] **5.4** FAB opens add-chore dialog placeholder
- [ ] **5.5** Full Ledger/Settings when Stitch exports arrive

---

## Phase 6 — Documentation sync ✅

- [x] `docs/PAGES.md`
- [x] `docs/DESIGN_SYSTEM.md`
- [x] `docs/ARCHITECTURE.md`
- [x] `docs/MOBILE_APP.md`
- [x] This plan updated

---

## Verification

```bash
cd funfunhome
flutter pub get
flutter analyze   # ✅ passes
flutter run
```

### Manual checks

- [ ] Dashboard ~400px vs `house_dashboard/screen.png`
- [ ] Skip modal vs `skip_request_modal/screen.png`
- [ ] Tab navigation: `/` · `/ledger` · `/settings`
- [ ] FAB dialog on dashboard only
- [ ] Skip modal from bathroom chore

---

## Remaining manual step

Replace files in `assets/images/peeps/` with your real Open Peeps exports (same filenames). No code changes required — `AvatarImage` picks them up automatically.

---

*Plan execution complete. See `docs/PAGES.md` for screen specs.*
