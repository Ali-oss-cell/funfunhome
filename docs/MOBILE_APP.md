# Mobile App

Flutter implementation standards for **The Bunker** (FunFunHome).

---

## Running the App

```bash
cd funfunhome
flutter pub get
flutter run
```

Routes: `/` · `/chores` · `/ledger` · `/rules` · `/settings`

---

## App Shell

Chrome lives in `MainShell` (`lib/app/router.dart`), not in individual screens.

| Layer | Responsibility |
| --- | --- |
| `MainShell` | `MobileLayoutShell`, header, bottom nav, dashboard FAB |
| Feature screen | Scrollable body content only |
| `showSkipRequestModal()` | Full-screen overlay dialog |

Dashboard body example — `HouseDashboardScreen` is a `CustomScrollView` with sections only.

---

## Dependencies

| Package | Purpose |
| --- | --- |
| `google_fonts` | Space Mono + DM Sans |
| `flutter_svg` | Open Peeps SVG avatars |
| `go_router` | `/`, `/ledger`, `/settings` |

---

## Building from Stitch

1. Export to `stitch_chore_swap_neo_brutalist_app/<name>/`
2. Reuse `Brutal*` widgets + `MobileLayoutShell`
3. Add route in `lib/app/router.dart`
4. Update `docs/PAGES.md`

See `docs/REFERENCE_ALIGNMENT_PLAN.md` and `.cursor/rules/stitch-ui-translation.mdc`.

---

## Testing Checklist

- [ ] 400px max width, no horizontal stretch
- [ ] Matches Stitch `screen.png` hierarchy
- [ ] 3px borders, hard shadows (4px / 8px)
- [ ] Tab navigation works
- [ ] Skip modal opens from bathroom chore
- [ ] `flutter analyze` passes

---

## Related Docs

- `docs/REFERENCE_ALIGNMENT_PLAN.md` — alignment status
- `docs/ARCHITECTURE.md` — module map
- `docs/DESIGN_SYSTEM.md` — tokens
- `docs/PAGES.md` — screen specs
