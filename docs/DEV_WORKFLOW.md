# Development Workflow

How to work on FunFunHome with Stitch as the design source.

---

## Source of Truth Hierarchy

1. **Stitch PNG** (`screen.png`) — visual layout authority
2. **Stitch HTML** (`code.html`) — spacing, typography classes, component structure
3. **`graphic_narrative_system/DESIGN.md`** — tokens and brand rules
4. **`docs/DESIGN_SYSTEM.md`** — Flutter token mapping
5. **`lib/app/theme/`** — implemented constants

If HTML and PNG disagree, prefer the PNG for layout; prefer DESIGN.md for tokens.

---

## Adding a New Stitch Screen

### 1. Import reference

```
stitch_chore_swap_neo_brutalist_app/
  my_new_screen/
    code.html
    screen.png
```

### 2. Scaffold feature

```
lib/features/my_new_screen/
  data/mock_my_screen_data.dart
  presentation/
    screens/my_screen.dart
    widgets/
```

### 3. Extract widgets before composing

Build smallest reusable pieces first:

- Section headers
- Cards
- Buttons (reuse core widgets)
- Badges / overlays

### 4. Wire assets

- Place files in `assets/images/...`
- Add path to `pubspec.yaml`
- Define constants in a feature `*_assets.dart` or shared `DashboardAssets`

### 5. Document

- Add row to `docs/PAGES.md`
- Run `flutter analyze`

---

## Cursor Rules

AI context lives in `.cursor/rules/`:

| Rule | Scope |
| --- | --- |
| `project-overview.mdc` | Always apply — product context |
| `design-system.mdc` | `lib/**/*.dart` — tokens & components |
| `flutter-mobile.mdc` | `lib/**/*.dart` — architecture |
| `stitch-ui-translation.mdc` | Stitch + lib — HTML → Flutter |

---

## Code Review Checklist

### Neo-Brutalism

- [ ] 3px `AppColors.ink` borders on containers
- [ ] Hard shadows only (`blurRadius: 0`)
- [ ] No `Card`, `ElevatedButton`, default Material theming
- [ ] Headlines uppercase Space Mono; body DM Sans

### Layout

- [ ] `MobileLayoutShell` on full-screen views
- [ ] 16px horizontal padding on scroll content
- [ ] Bottom padding clears FAB + nav

### Modularity

- [ ] Screen file < ~120 lines where possible
- [ ] No duplicated `BoxDecoration` — use `BrutalDecoration`
- [ ] Mock data separated from widgets

### Assets

- [ ] No Stitch CDN URLs in Dart code
- [ ] SVGs via `HousemateAvatar` or `SvgPicture.asset`

---

## Git Conventions

- Branch: `feature/<screen-name>` or `fix/<issue>`
- Commit messages: imperative, describe why ("Add skip request modal from Stitch export")

---

## Commands

```bash
flutter pub get
flutter analyze
flutter run -d chrome    # web preview with mobile shell
flutter run              # default device
```

---

## Known Pitfalls

| Issue | Fix |
| --- | --- |
| UI stretches on web | Wrap body in `MobileLayoutShell` |
| SliverGeometry error | Don't use fixed-height `SliverPersistentHeader` with `SafeArea` header; use `Column` |
| Buttons too tall | `PrimaryBrutalButton(compact: true)` |
| Shadows clipped in lists | `clipBehavior: Clip.none` on horizontal ListView / Stack |
