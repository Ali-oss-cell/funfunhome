import type { StoredUser } from './auth';

/** Demo logins — matches household roomies in `src/data.ts`. */
export const DEMO_PASSWORD = 'bunker123';

export interface MockAuthUser extends StoredUser {
  id: string;
  hint?: string;
}

export const MOCK_AUTH_USERS: MockAuthUser[] = [
  {
    id: 'roomie-alex',
    email: 'alex@thebunker.house',
    displayName: 'ALEX',
    password: DEMO_PASSWORD,
    hint: '850 PTS · current house admin',
  },
  {
    id: 'roomie-jordan',
    email: 'jordan@thebunker.house',
    displayName: 'JORDAN',
    password: DEMO_PASSWORD,
    hint: '1.2K PTS · ledger lead',
  },
  {
    id: 'roomie-casey',
    email: 'casey@thebunker.house',
    displayName: 'CASEY',
    password: DEMO_PASSWORD,
    hint: '420 PTS · recycling duty',
  },
  {
    id: 'roomie-sam',
    email: 'sam@thebunker.house',
    displayName: 'SAM',
    password: DEMO_PASSWORD,
    hint: '680 PTS · rules committee',
  },
];

export function findMockUser(email: string): MockAuthUser | undefined {
  const normalized = email.trim().toLowerCase();
  return MOCK_AUTH_USERS.find((u) => u.email === normalized);
}

export function getMockUserById(id: string): MockAuthUser | undefined {
  return MOCK_AUTH_USERS.find((u) => u.id === id);
}
