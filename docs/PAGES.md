# Pages & Screens

Single source of truth for every screen in The Bunker app.

**Design tokens:** `docs/DESIGN_SYSTEM.md`  
**Stitch reference:** `stitch_chore_swap_neo_brutalist_app/`  
**Alignment plan:** `docs/REFERENCE_ALIGNMENT_PLAN.md`

---

## Screen Inventory

| # | Screen | Route | Stitch reference | Flutter | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | House Dashboard | `/` | `house_dashboard/` | `HouseDashboardScreen` | Done |
| 2 | Skip Request Modal | overlay | `skip_request_modal/` | `showSkipRequestModal()` | Done |
| 3 | Ledger | `/ledger` | — | `LedgerScreen` (placeholder) | Stub |
| 4 | Settings | `/settings` | — | `SettingsScreen` (placeholder) | Stub |

**App shell:** `MainShell` in `lib/app/router.dart` — header, bottom nav, FAB on dashboard.

---

## 1. House Dashboard

**Stitch:** `house_dashboard/code.html`  
**Flutter body:** `lib/features/dashboard/presentation/screens/house_dashboard_screen.dart`  
**Chrome:** `MainShell` + `MobileLayoutShell`

### Sections

#### ROOMIES

| Element | Widget |
| --- | --- |
| Header | "ROOMIES" + 6px yellow underline (full text width) |
| Action | "VIEW ALL >" |
| Content | Horizontal `ListView` — `HousemateCard` + dashed `InviteHousemateCard` |
| Card size | 160 × 192 |

#### TODAY'S CHORES

| Element | Widget |
| --- | --- |
| Header | Title + ink divider + "N ACTIVE" badge |
| Cards | `ChoreCard` list |

**Chore card layout (Stitch HTML):**

1. Row: meta (left column with title below) · avatar thumbnail (top-right)
2. Assignment line
3. `PrimaryBrutalButton(compact: true)` — 4px shadow, 8px press offset

**Chore 1:** Clean the Bathroom — Jordan avatar (Stitch), Alex assignee text, PRIORITY badge, opens skip modal.

**Chore 2:** Buy Groceries — Jordan assignee.

#### Stats bento

| Layout | Widget |
| --- | --- |
| Narrow (<360px) | Stacked `HouseDebtCard` + `RulesCard` |
| Wide (≥360px) | `StatsBentoSection` row 2:1 |

---

## 2. Skip Request Modal

**Trigger:** SKIP TASK on bathroom chore.

**Shell:** `MobileLayoutShell(maxWidth: 400)` inside overlay.

| Section | Notes |
| --- | --- |
| Header | Close button — error tint on hover |
| Consensus | 3 cards, 16px padding; row when ≥320px wide |
| Actions | Approve (8px shadow) · Deny (error hover) |

---

## 3. Ledger (`/ledger`)

Placeholder `ComingSoonScreen` — brutalist card, awaiting Stitch export.

---

## 4. Settings (`/settings`)

Placeholder `ComingSoonScreen` — brutalist card, awaiting Stitch export.

---

## Navigation

| Tab | Route | Icon |
| --- | --- | --- |
| Dashboard | `/` | filled/outlined dashboard |
| Ledger | `/ledger` | payments |
| Settings | `/settings` | settings |

FAB (+) visible on dashboard only → add-chore dialog placeholder.
