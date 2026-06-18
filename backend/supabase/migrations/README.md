# Migrations

SQL migrations run in order via Supabase CLI:

```bash
cd backend
supabase db push
```

**Phase 2:** Add `001_initial.sql` here using [`../DATA_MODEL.md`](../DATA_MODEL.md).

Rules:

- Match React `types.ts` field names (snake_case in SQL).
- Seed data must match `the-bunker_-shared-home-dashboard/src/data.ts`.
- Enable RLS on all public tables before connecting clients.
