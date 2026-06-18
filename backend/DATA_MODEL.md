# Data model — React → Supabase

Derived from `the-bunker_-shared-home-dashboard/src/types.ts` and `App.tsx` behavior.  
**Do not add fields here without updating React types first.**

---

## Household

| React (App state) | Future SQL | Notes |
| --- | --- | --- |
| `householdName` | `households.name` | Default: `THE BUNKER` |
| — | `households.id` | UUID PK |
| — | `households.invite_code` | Optional join code |

---

## Roomie (`Roomie`)

| React field | SQL column | Type |
| --- | --- | --- |
| `id` | `members.id` | UUID |
| `name` | `members.name` | text (uppercase in UI) |
| `points` | `members.points` | integer, default 0 |
| `avatarUrl` | `members.avatar_url` | text |
| `isCurrentUser` | *client only* | Stored in local session / `members.user_id` when auth exists |
| — | `members.household_id` | FK → households |

**React handlers:** `handleSetCurrentUser`, `handleAddRoomie`, points change on chore complete / skip approve.

---

## Chore (`Chore`)

| React field | SQL column | Type |
| --- | --- | --- |
| `id` | `chores.id` | UUID |
| `title` | `chores.title` | text |
| `dueText` | `chores.due_text` | text |
| `assignedToId` | `chores.assigned_to_id` | FK → members |
| `reward` | `chores.reward` | integer |
| `icon` | `chores.icon` | text (Material icon name) |
| `category` | `chores.category` | text |
| `isPriority` | `chores.is_priority` | boolean |
| `isCompleted` | `chores.is_completed` | boolean |
| `skipRequestId` | `chores.skip_request_id` | FK → skip_requests, nullable |
| — | `chores.household_id` | FK → households |

**React handlers:** `handleAddChore`, `handleToggleCompleteChore`, `handleDeleteChore`.

---

## Skip request (`SkipRequest`)

| React field | SQL column | Type |
| --- | --- | --- |
| `id` | `skip_requests.id` | UUID |
| `choreId` | `skip_requests.chore_id` | FK → chores |
| `choreTitle` | `skip_requests.chore_title` | text (denormalized for modal) |
| `cost` | `skip_requests.cost` | integer (e.g. 500) |
| `consensus` | `skip_consensus_votes` | separate rows per member |
| — | `skip_consensus_votes.member_id` | FK → members |
| — | `skip_consensus_votes.status` | enum: `APPROVED`, `PENDING`, `DENIED` |

**React handlers:** `handleOpenSkipRequestModal`, `handleToggleConsensus`, `handleApproveSkipConsensus`, `handleDenySkipConsensus`.

**Approve logic (from App.tsx):** Deduct `cost` from current user; split `floor(cost / (n-1))` to other members; remove chore on approve.

---

## Ledger (`LedgerEntry`)

| React field | SQL column | Type |
| --- | --- | --- |
| `id` | `ledger_bills.id` | UUID |
| `title` | `ledger_bills.title` | text |
| `amount` | `ledger_bills.amount` | numeric(10,2) |
| `payerId` | `ledger_bills.payer_id` | FK → members |
| `date` | `ledger_bills.bill_date` | date |
| `isPaid` | `ledger_bills.is_paid` | boolean |
| — | `ledger_bills.household_id` | FK → households |

**React handlers:** `handleAddBill`, `handlePayBill`, `handlePayAllDebt`.

**Derived:** `houseDebt` = sum of unpaid `amount` (dashboard bento).

---

## Bylaw (`Bylaw`)

| React field | SQL column | Type |
| --- | --- | --- |
| `id` | `bylaws.id` | UUID |
| `title` | `bylaws.title` | text |
| `description` | `bylaws.description` | text |
| `votes` | `bylaws.votes` | integer |
| `addedById` | `bylaws.added_by_id` | FK → members |
| `date` | `bylaws.proposed_date` | date |
| `isActive` | `bylaws.is_active` | boolean |
| — | `bylaws.household_id` | FK → households |

**React handlers:** `handleAddBylaw`, `handleVoteBylaw`, `handleToggleActiveBylaw`.

---

## Local storage keys (React today)

Until Supabase is wired, React persists:

| Key | Content |
| --- | --- |
| `bunker_household_name` | string |
| `bunker_roomies` | `Roomie[]` |
| `bunker_chores` | `Chore[]` |
| `bunker_skips` | `SkipRequest[]` |
| `bunker_ledger` | `LedgerEntry[]` |
| `bunker_bylaws` | `Bylaw[]` |

These map 1:1 to Supabase tables once the client is connected.

---

## Seed reference

Demo data lives in `the-bunker_-shared-home-dashboard/src/data.ts`:

- 4 roomies (Alex, Jordan, Casey, Sam)
- 4 chores (bathroom has active skip `skip-1`)
- 4 ledger bills ($1,240 unpaid total)
- 4 active bylaws

Future `supabase/seed.sql` must match that file.
