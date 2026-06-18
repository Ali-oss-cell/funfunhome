# FunFunHome — The Bunker

Neo-Brutalist household chore-swap app built with Flutter. UI translated from Google Stitch exports.

## Quick Start

```bash
flutter pub get
flutter run
```

Tap **SKIP TASK** on the bathroom chore to open the consensus modal.

## Documentation

| Doc | Description |
| --- | --- |
| [Architecture](docs/ARCHITECTURE.md) | Project structure and features |
| [Design System](docs/DESIGN_SYSTEM.md) | Neo-Brutalist tokens and components |
| [Pages](docs/PAGES.md) | Screen inventory and specs |
| [Mobile App](docs/MOBILE_APP.md) | Flutter conventions |
| [Dev Workflow](docs/DEV_WORKFLOW.md) | Stitch → Flutter process |
| [**Reference Alignment Plan**](docs/REFERENCE_ALIGNMENT_PLAN.md) | **Master plan: all changes, status, and phases** |

## Stitch Reference

Design exports live in `stitch_chore_swap_neo_brutalist_app/`:

- `house_dashboard/` — main dashboard
- `skip_request_modal/` — skip consensus overlay
- `graphic_narrative_system/DESIGN.md` — brand tokens

## Project Structure

```
lib/
  app/theme/           # AppColors, AppSpacing, AppTextStyles
  core/widgets/        # BrutalContainer, buttons, MobileLayoutShell
  features/
    dashboard/         # House Dashboard
    skip_request/      # Skip modal
```

## Cursor Rules

AI guidance in `.cursor/rules/` — project overview, design system, Flutter standards, and Stitch translation.
