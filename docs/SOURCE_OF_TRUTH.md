# Source of truth

## React app owns product behavior

**Canonical app:** `the-bunker_-shared-home-dashboard/`

| Layer | Source file | Consumers |
| --- | --- | --- |
| Types / domain | `src/types.ts` | `backend/DATA_MODEL.md`, Flutter models |
| Demo data | `src/data.ts` | `backend/supabase/seed.sql`, Flutter mock |
| Business rules | `src/App.tsx` | Supabase RPC/triggers, Flutter repos |
| UI / screens | `src/components/*.tsx` | Flutter `lib/features/*` |
| Design tokens | `src/index.css` | `lib/app/theme/`, `docs/DESIGN_SYSTEM.md` |

## Change order

1. Update **React** (types, data, handlers, UI).
2. Update **`backend/DATA_MODEL.md`** and migrations if persistence changes.
3. Update **Flutter** to match React.
4. Update **docs** (`ARCHITECTURE.md`, `PAGES.md`) if routes or screens change.

## Do not

- Add Flutter-only fields or flows without React equivalent.
- Design Supabase tables without checking `src/types.ts` first.
- Treat Stitch HTML exports as live spec (historical reference only).

## Backend

Supabase scaffold: [`backend/README.md`](../backend/README.md).
