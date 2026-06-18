import {
  DEMO_PASSWORD,
  findMockUser,
  MOCK_AUTH_USERS,
  type MockAuthUser,
} from './mockAuthUsers';

const SESSION_KEY = 'bunker_auth_session';
const USERS_KEY = 'bunker_auth_users';

export interface AuthSession {
  email: string;
  displayName: string;
  memberId?: string;
  isDemo?: boolean;
}

export interface StoredUser {
  email: string;
  displayName: string;
  password: string;
}

export { DEMO_PASSWORD, MOCK_AUTH_USERS };
export type { MockAuthUser };

function readCustomUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function writeCustomUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function findUser(email: string): (StoredUser & { memberId?: string; isDemo?: boolean }) | null {
  const normalized = email.trim().toLowerCase();
  const mock = findMockUser(normalized);
  if (mock) {
    return {
      email: mock.email,
      displayName: mock.displayName,
      password: mock.password,
      memberId: mock.id,
      isDemo: true,
    };
  }
  const custom = readCustomUsers().find((u) => u.email === normalized);
  return custom ?? null;
}

function createSession(user: StoredUser & { memberId?: string; isDemo?: boolean }): AuthSession {
  return {
    email: user.email,
    displayName: user.displayName,
    memberId: user.memberId,
    isDemo: user.isDemo,
  };
}

export function getSession(): AuthSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export function isLoggedIn(): boolean {
  return getSession() !== null;
}

export function login(email: string, password: string): { ok: true } | { ok: false; error: string } {
  const user = findUser(email);

  if (!user || user.password !== password) {
    return { ok: false, error: 'Invalid email or password.' };
  }

  localStorage.setItem(SESSION_KEY, JSON.stringify(createSession(user)));
  return { ok: true };
}

/** One-tap demo login from mock account cards. */
export function loginAsDemo(mockUser: MockAuthUser): { ok: true } {
  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      email: mockUser.email,
      displayName: mockUser.displayName,
      memberId: mockUser.id,
      isDemo: true,
    } satisfies AuthSession),
  );
  return { ok: true };
}

export function register(
  displayName: string,
  email: string,
  password: string,
): { ok: true } | { ok: false; error: string } {
  const normalized = email.trim().toLowerCase();
  const name = displayName.trim().toUpperCase();

  if (!name || !normalized || !password) {
    return { ok: false, error: 'All fields are required.' };
  }

  if (password.length < 6) {
    return { ok: false, error: 'Password must be at least 6 characters.' };
  }

  if (findMockUser(normalized)) {
    return { ok: false, error: 'This email is reserved for a demo account. Use Login instead.' };
  }

  const users = readCustomUsers();
  if (users.some((u) => u.email === normalized)) {
    return { ok: false, error: 'An account with this email already exists.' };
  }

  users.push({ email: normalized, displayName: name, password });
  writeCustomUsers(users);

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({ email: normalized, displayName: name, isDemo: false }),
  );
  return { ok: true };
}

export function logout() {
  localStorage.removeItem(SESSION_KEY);
}

/** Fill login form with first demo user (handy for dev). */
export function getDefaultDemoCredentials() {
  const user = MOCK_AUTH_USERS[0];
  return { email: user.email, password: DEMO_PASSWORD };
}
