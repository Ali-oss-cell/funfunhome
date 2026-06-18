import { FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MarketingTopBar from '../components/MarketingTopBar';
import {
  DEMO_PASSWORD,
  login,
  loginAsDemo,
  MOCK_AUTH_USERS,
  register,
} from '../lib/auth';

type AuthMode = 'login' | 'register';

export default function LoginPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>('login');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result =
      mode === 'login'
        ? login(email, password)
        : register(displayName, email, password);

    setLoading(false);

    if (!result.ok) {
      setError('error' in result ? result.error : 'Something went wrong.');
      return;
    }

    navigate('/app', { replace: true });
  };

  const handleDemoLogin = (email: string) => {
    const mockUser = MOCK_AUTH_USERS.find((u) => u.email === email);
    if (!mockUser) return;
    setError(null);
    loginAsDemo(mockUser);
    navigate('/app', { replace: true });
  };

  const fillDemoForm = (email: string) => {
    setMode('login');
    setEmail(email);
    setPassword(DEMO_PASSWORD);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] font-sans text-black">
      <MarketingTopBar showAuthButton={false} />

      <main className="mx-auto flex max-w-md flex-col px-4 py-10 sm:py-16">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1 font-mono text-xs font-bold uppercase text-gray-500 hover:text-black"
          >
            <span className="material-symbols-outlined text-sm">arrow_back</span>
            Back to home
          </Link>
        </div>

        <div className="border-[3px] border-black bg-white p-6 neo-shadow sm:p-8">
          <h1 className="mb-2 font-mono text-2xl font-bold uppercase">
            {mode === 'login' ? 'Welcome back' : 'Create account'}
          </h1>
          <p className="mb-6 font-mono text-xs text-gray-500">
            {mode === 'login'
              ? 'Log in to open your household dashboard.'
              : 'Register to start or join a bunker.'}
          </p>

          {/* Mode toggle */}
          <div className="mb-6 flex border-[3px] border-black">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`flex-1 py-2 font-mono text-xs font-bold uppercase active-press ${
                mode === 'login'
                  ? 'bg-electric-yellow text-black'
                  : 'bg-white text-gray-500 hover:text-black'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`flex-1 border-l-[3px] border-black py-2 font-mono text-xs font-bold uppercase active-press ${
                mode === 'register'
                  ? 'bg-electric-yellow text-black'
                  : 'bg-white text-gray-500 hover:text-black'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <div>
                <label className="mb-1 block font-mono text-xs font-bold uppercase">
                  Display name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="Alex"
                  className="w-full border-[3px] border-black bg-white p-3 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-none"
                  autoComplete="name"
                />
              </div>
            )}

            <div>
              <label className="mb-1 block font-mono text-xs font-bold uppercase">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@house.com"
                required
                className="w-full border-[3px] border-black bg-white p-3 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-none"
                autoComplete="email"
              />
            </div>

            <div>
              <label className="mb-1 block font-mono text-xs font-bold uppercase">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={mode === 'register' ? 6 : 1}
                className="w-full border-[3px] border-black bg-white p-3 font-mono text-sm focus:bg-electric-yellow/10 focus:outline-none"
                autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              />
            </div>

            {error && (
              <div className="border-[3px] border-black bg-red-100 p-3 font-mono text-xs font-bold uppercase text-red-800">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full border-[3px] border-black bg-electric-yellow py-3 font-mono text-sm font-bold uppercase neo-shadow active-press hover:bg-yellow-300 disabled:opacity-60"
            >
              {loading
                ? 'Please wait…'
                : mode === 'login'
                  ? 'Enter the bunker'
                  : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center font-mono text-[10px] text-gray-400">
            Demo auth — stored locally until Supabase is connected.
          </p>
        </div>

        {/* Demo accounts */}
        {mode === 'login' && (
          <div className="mt-8 border-[3px] border-black bg-white p-6 neo-shadow">
            <h2 className="mb-1 font-mono text-sm font-bold uppercase">Demo housemates</h2>
            <p className="mb-4 font-mono text-[10px] text-gray-500">
              Shared password: <span className="font-bold text-black">{DEMO_PASSWORD}</span>
            </p>
            <div className="space-y-3">
              {MOCK_AUTH_USERS.map((user) => (
                <div
                  key={user.id}
                  className="flex flex-col gap-3 border-[3px] border-black p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="font-mono text-sm font-bold uppercase">{user.displayName}</p>
                    <p className="truncate font-mono text-[10px] text-gray-500">{user.email}</p>
                    {user.hint && (
                      <p className="font-mono text-[10px] text-gray-400">{user.hint}</p>
                    )}
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => fillDemoForm(user.email)}
                      className="border-[3px] border-black bg-white px-3 py-2 font-mono text-[10px] font-bold uppercase active-press hover:bg-gray-50"
                    >
                      Fill
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDemoLogin(user.email)}
                      className="border-[3px] border-black bg-electric-yellow px-3 py-2 font-mono text-[10px] font-bold uppercase neo-shadow active-press hover:bg-yellow-300"
                    >
                      Enter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
