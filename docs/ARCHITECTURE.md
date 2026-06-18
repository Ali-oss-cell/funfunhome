# Architecture

## Product Goal

**The Bunker** (FunFunHome) — Neo-Brutalist household chore-swap app.

| Layer | Source of truth |
| --- | --- |
| **Product / UI / data** | `the-bunker_-shared-home-dashboard/` (React) |
| **Backend** | `backend/` (Supabase — scaffold) |
| **Mobile** | `lib/` (Flutter — follows React) |

See [`docs/SOURCE_OF_TRUTH.md`](./SOURCE_OF_TRUTH.md).

Legacy Stitch exports: `stitch_chore_swap_neo_brutalist_app/`.

---

## Tech Stack

| Layer | Choice |
| --- | --- |
| Framework | Flutter 3.x |
| Routing | `go_router` |
| Fonts | Space Mono + DM Sans (`google_fonts`) |
| Vectors | `flutter_svg` + `AvatarImage` (SVG/PNG/network) |
| State | `BunkerMockData`; Riverpod planned |

---

## Repository Layout

```
backend/                     # Supabase scaffold (see backend/README.md)
the-bunker_-shared-home-dashboard/   # React — SOURCE OF TRUTH
lib/                         # Flutter mobile (mirrors React)
```

---

## Navigation

`MainShell` wraps all routes (matches reference 5-tab bar):

| Route | Screen | Nav label |
| --- | --- | --- |
| `/` | `HouseDashboardScreen` | DASHBOARD |
| `/chores` | `ChoresScreen` | CHORES |
| `/ledger` | `LedgerScreen` | WALLETS |
| `/rules` | `RulesScreen` | RULES |
| `/settings` | `SettingsScreen` | SETTINGS |

Shared chrome: `DashboardHeader` (home + wallet badge), `NeoBottomNav`, `NeoFab` (→ `/chores`).

---

## Feature Modules

### dashboard

| Layer | Key files |
| --- | --- |
| Screen | `house_dashboard_screen.dart` |
| Widgets | `RoomiesList`, `ChoresSection`, `ChoreCard`, `StatsBentoSection` |
| Data | `mock_dashboard_data.dart` → `bunker_mock_data.dart` |

### chores / ledger / rules / settings

Read-only screens mirroring reference views (`ChoresView`, `LedgerView`, `RulesView`, `SettingsView`).

### skip_request

| Layer | Key files |
| --- | --- |
| Entry | `showSkipRequestModal()` |
| Widgets | `SkipRequestModal`, `ConsensusHousemateCard` |

---

## Reference Mapping

| Reference | Flutter |
| --- | --- |
| `the-bunker_-shared-home-dashboard/src/App.tsx` | `lib/app/router.dart` |
| `src/components/DashboardView.tsx` | `features/dashboard/` |
| `src/components/ChoresView.tsx` | `features/chores/` |
| `src/components/LedgerView.tsx` | `features/ledger/` |
| `src/components/RulesView.tsx` | `features/rules/` |
| `src/components/SettingsView.tsx` | `features/settings/` |
| `src/components/SkipRequestModal.tsx` | `features/skip_request/` |
| `src/data.ts` | `lib/data/bunker_mock_data.dart` |

---

## Planned Expansion

- `backend/supabase/migrations/` — schema from React types
- React → Supabase client (replace localStorage)
- Flutter → Supabase client (replace mock data)
- Real Open Peeps assets in `assets/images/peeps/`
