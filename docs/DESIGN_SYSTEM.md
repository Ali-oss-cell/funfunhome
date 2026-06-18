# Design System — Graphic Narrative System

Neo-Brutalist Comic aesthetic for **The Bunker**. Source: `stitch_chore_swap_neo_brutalist_app/graphic_narrative_system/DESIGN.md`.

Flutter tokens live in `lib/app/theme/`. Widget patterns live in `lib/core/widgets/`.

---

## Visual Principles

1. **Inky structure** — every container has a visible 3px black border.
2. **Flat depth** — hard offset shadows only; no blur, no transparency.
3. **Narrative flourish** — Open Peeps grayscale avatars for human warmth.
4. **Loud hierarchy** — large Space Mono headlines vs. calm DM Sans body.

---

## Color Tokens

| Token | Hex | Flutter constant | Usage |
| --- | --- | --- | --- |
| Paper | `#F5F5F0` | `AppColors.paper` | Canvas, scaffold |
| Ink | `#000000` | `AppColors.ink` | Borders, shadows, text |
| Electric Yellow | `#FFFF00` | `AppColors.electricYellow` | CTAs, active nav, accents |
| Pure White | `#FFFFFF` | `AppColors.pureWhite` | Card fill, inverse badges |
| Secondary | `#5E5E5E` | `AppColors.secondary` | Meta text, inactive nav |
| Primary Container | `#FFFF00` | `AppColors.primaryContainer` | Rules card |
| On Primary Container | `#757500` | `AppColors.onPrimaryContainer` | Subtitle on yellow |
| Error | `#BA1A1A` | `AppColors.error` | Denied consensus |
| Approved | `#008000` | `AppColors.approved` | Approved consensus |
| Pending | `#B8860B` | `AppColors.pending` | Pending consensus |
| Tertiary Fixed | `#C0EAEB` | `AppColors.tertiaryFixed` | Avatar background tint |
| Secondary Fixed | `#E2E2E2` | `AppColors.secondaryFixed` | Avatar background tint |
| Error Container | `#FFDAD6` | `AppColors.errorContainer` | Avatar background tint |

---

## Typography

| Token | Font | Size | Weight | Flutter |
| --- | --- | --- | --- | --- |
| display-lg | Space Mono | 48 | 700 | `AppTextStyles.displayLg` |
| display-lg-mobile | Space Mono | 32 | 700 | `AppTextStyles.displayLgMobile` |
| headline-lg | Space Mono | 32 | 700 | `AppTextStyles.headlineLg` |
| headline-md | Space Mono | 24 | 700 | `AppTextStyles.headlineMd` |
| body-md | DM Sans | 16 | 400 | `AppTextStyles.bodyMd` |
| label-bold | Space Mono | 14 | 700 | `AppTextStyles.labelBold` |
| label-sm | Space Mono | 12 | 400 | `AppTextStyles.labelSm` |

**Rules:**
- Headlines, labels, and buttons: UPPERCASE.
- Body copy: sentence case.
- Display headlines: tight letter-spacing (`-0.02em` on 48px).

---

## Spacing Scale

| Token | Value | Flutter | Usage |
| --- | --- | --- | --- |
| base | 8px | `AppSpacing.base` | Tight gaps |
| gutter | 24px | `AppSpacing.gutter` | Card padding, section gaps |
| margin-mobile | 16px | `AppSpacing.marginMobile` | Screen horizontal inset |
| margin-desktop | 40px | `AppSpacing.marginDesktop` | Wide layouts (future) |
| border-width | 3px | `AppSpacing.borderWidth` | All structural borders |
| shadow-offset | 4px | `AppSpacing.shadowOffset` | Card elevation |
| shadow-offset-lg | 8px | `AppSpacing.shadowOffsetLg` | Primary buttons, modals |

---

## Elevation

### Standard (cards, nav badges)

```dart
boxShadow: [
  BoxShadow(
    color: AppColors.ink,
    offset: Offset(4, 4),
    blurRadius: 0,
  ),
]
```

### High (primary buttons, modals)

```dart
offset: Offset(8, 8), blurRadius: 0
```

### Press state

Translate element by shadow offset; set shadow to empty list. Implemented in `BrutalPressable`.

---

## Shapes

| Element | Radius |
| --- | --- |
| Cards, buttons, inputs, badges | 0px |
| FAB | circle (`BorderRadius.circular(999)`) |
| Active nav tab | 8px (Stitch `rounded-lg`) |
| Avatars | circle inside square thumbnail |

---

## Component Catalog

### Buttons

| Variant | Background | Shadow | Widget |
| --- | --- | --- | --- |
| Primary | Electric yellow | 8px | `PrimaryBrutalButton`, `StackedPrimaryBrutalButton` |
| Primary compact | Electric yellow | 4px | `PrimaryBrutalButton(compact: true)` |
| Secondary | White | 4px | `SecondaryBrutalButton`, `IconSecondaryBrutalButton` |

### Cards

| Component | File | Notes |
| --- | --- | --- |
| Housemate card | `housemate_card.dart` | 160×192, horizontal scroll |
| Chore card | `chore_card.dart` | Priority badge via Stack |
| House debt | `stats_cards.dart` | Ink background, yellow header |
| Rules | `stats_cards.dart` | Yellow background, centered |
| Consensus vote | `consensus_housemate_card.dart` | Circular avatar + status row |
| Stats bento | `stats_bento_section.dart` | Responsive 2:1 debt + rules |
| Placeholder screen | `coming_soon_screen.dart` | Ledger / Settings stubs |

### Chrome

| Component | File |
| --- | --- |
| App shell | `lib/app/router.dart` → `MainShell` |
| App header | `dashboard_header.dart` |
| Bottom nav | `neo_bottom_nav.dart` (80px bar) |
| FAB | `NeoFab` in `neo_bottom_nav.dart` |
| Mobile shell | `mobile_layout_shell.dart` |

### Modals

| Component | File |
| --- | --- |
| Skip request | `skip_request_modal.dart` |
| Close button | `BrutalCloseButton` |

---

## Mobile Layout

- Max content width: **400px** (`MobileLayoutShell`).
- Horizontal padding: **16px** on scroll content.
- Bottom scroll padding: **~152px** to clear FAB + nav.

---

## Imagery

- Path: `assets/images/peeps/*.svg` (PNG supported via `AvatarImage`)
- Widget: `AvatarImage` → `HousemateAvatar` / thumbnails
- Sizes: `AvatarSizes.roomieCard` 96 · `choreThumbnail` 56 · `consensus` 80
- Default: grayscale matrix filter

---

## Anti-Patterns

- Material `Card`, `ElevatedButton`, soft `BoxShadow`
- Rounded corners on structural containers
- Hardcoded hex in widget trees
- Full-bleed dashboard on desktop without `MobileLayoutShell`
- Remote Stitch CDN URLs in production widgets
