import { Link } from 'react-router-dom';
import MarketingTopBar from '../components/MarketingTopBar';

const FEATURES = [
  {
    icon: 'checklist',
    title: 'Chore Swaps',
    body: 'Assign tasks, earn points, and skip duties only when the house agrees.',
  },
  {
    icon: 'payments',
    title: 'Shared Ledger',
    body: 'Track bills, split costs, and settle household debt in one brutal dashboard.',
  },
  {
    icon: 'gavel',
    title: 'House Rules',
    body: 'Vote on bylaws and keep everyone on the same page — no passive-aggressive notes.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F5F5F0] font-sans text-black selection:bg-electric-yellow">
      <MarketingTopBar />

      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-16">
        {/* Hero */}
        <section className="mb-16 border-[3px] border-black bg-white p-6 neo-shadow sm:p-10">
          <p className="mb-3 font-mono text-xs font-bold uppercase text-gray-500">
            Shared household OS
          </p>
          <h1 className="mb-4 font-mono text-3xl font-bold uppercase leading-tight sm:text-5xl">
            Run your home
            <br />
            <span className="bg-electric-yellow px-2">like a bunker.</span>
          </h1>
          <p className="mb-8 max-w-xl font-mono text-sm text-gray-600 sm:text-base">
            The Bunker is a neo-brutalist chore-swap app for roommates — points,
            consensus skips, shared bills, and house rules in one loud yellow package.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              to="/login"
              className="border-[3px] border-black bg-electric-yellow px-6 py-3 text-center font-mono text-sm font-bold uppercase neo-shadow active-press hover:bg-yellow-300"
            >
              Get started
            </Link>
            <a
              href="#features"
              className="border-[3px] border-black bg-white px-6 py-3 text-center font-mono text-sm font-bold uppercase neo-shadow active-press hover:bg-gray-50"
            >
              See features
            </a>
          </div>
        </section>

        {/* Feature grid */}
        <section id="features" className="mb-16">
          <h2 className="mb-6 inline-block border-b-[5px] border-electric-yellow font-mono text-xl font-bold uppercase sm:text-2xl">
            How it works
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="border-[3px] border-black bg-white p-6 neo-shadow"
              >
                <span className="material-symbols-outlined mb-3 text-3xl font-bold">
                  {feature.icon}
                </span>
                <h3 className="mb-2 font-mono text-lg font-bold uppercase">
                  {feature.title}
                </h3>
                <p className="font-mono text-xs text-gray-600 sm:text-sm">{feature.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA strip */}
        <section className="border-[3px] border-black bg-black p-8 text-white neo-shadow">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-mono text-xl font-bold uppercase text-electric-yellow sm:text-2xl">
                Ready to move in?
              </h2>
              <p className="mt-2 max-w-md font-mono text-xs text-white/75 sm:text-sm">
                Create an account or log in to open your household dashboard.
              </p>
            </div>
            <Link
              to="/login"
              className="shrink-0 border-[3px] border-black bg-electric-yellow px-6 py-3 font-mono text-sm font-bold uppercase text-black active-press hover:bg-yellow-300"
            >
              Register / Login
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
