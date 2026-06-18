# Backend — The Bunker

Shared backend for **React** (web) and **Flutter** (mobile).

| Item | Choice |
| --- | --- |
| Provider | [Supabase](https://supabase.com) (free tier) |
| Status | **Scaffold only** — schema and client wiring come next |
| Source of truth | React app → `the-bunker_-shared-home-dashboard/` |

---

## Source of truth (React)

Before changing the database or Flutter data layer, read the React app:

| What | Path |
| --- | --- |
| Domain types | `the-bunker_-shared-home-dashboard/src/types.ts` |
| Seed / demo data | `the-bunker_-shared-home-dashboard/src/data.ts` |
| Business logic | `the-bunker_-shared-home-dashboard/src/App.tsx` |
| Screens | `the-bunker_-shared-home-dashboard/src/components/*.tsx` |

Flutter (`lib/`) follows React — it does **not** define new fields, flows, or copy.

Planned data model mapping: [`DATA_MODEL.md`](./DATA_MODEL.md).

---

## Folder layout

```
backend/
├── README.md              ← you are here
├── DATA_MODEL.md          ← entities + React → SQL mapping
├── .env.example           ← keys for local dev (copy to .env)
└── supabase/
    ├── config.toml        ← Supabase CLI project config
    ├── migrations/        ← SQL migrations (empty until Phase 2)
    └── seed.sql           ← demo household seed (stub)
```

---

## Phase plan

### Phase 1 — Scaffold ✅ (current)

- [x] `backend/` folder and docs
- [x] React declared source of truth
- [ ] Supabase project created on supabase.com (manual)

### Phase 2 — Schema

- [ ] `supabase/migrations/001_initial.sql` from `DATA_MODEL.md`
- [ ] `seed.sql` mirroring `src/data.ts`
- [ ] RLS policies for household-scoped access

### Phase 3 — React client

- [ ] `@supabase/supabase-js` in React app
- [ ] Replace `localStorage` in `App.tsx` with Supabase reads/writes
- [ ] `.env.local` with `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`

### Phase 4 — Flutter client

- [ ] `supabase_flutter` package
- [ ] Replace `lib/data/bunker_mock_data.dart` with Supabase repository
- [ ] Same env keys via `--dart-define` or `.env`

---

## Quick start (when ready for Phase 2)

1. Create a project at [supabase.com/dashboard](https://supabase.com/dashboard).
2. Copy `backend/.env.example` → `backend/.env` and fill in URL + keys.
3. Install [Supabase CLI](https://supabase.com/docs/guides/cli).
4. From repo root:

```bash
cd backend
supabase link --project-ref <your-project-ref>
supabase db push
```

5. Run React with Supabase env in `the-bunker_-shared-home-dashboard/.env.local`.

---

## Clients

| Client | Path | Backend status |
| --- | --- | --- |
| React (source of truth) | `the-bunker_-shared-home-dashboard/` | localStorage today |
| Flutter (mobile) | `lib/` | mock data today |

Both will talk to the same Supabase project once Phases 3–4 are done.
