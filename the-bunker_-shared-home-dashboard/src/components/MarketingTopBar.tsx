import { Link } from 'react-router-dom';

interface MarketingTopBarProps {
  /** When true, the auth button links to /login. When false, hidden on login page optional. */
  showAuthButton?: boolean;
}

export default function MarketingTopBar({ showAuthButton = true }: MarketingTopBarProps) {
  return (
    <header className="sticky top-0 z-50 flex w-full items-center justify-between border-b-[3px] border-black bg-white px-4 py-3 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] sm:px-8">
      <Link to="/" className="flex items-center gap-3 no-underline text-black">
        <div className="flex h-10 w-10 items-center justify-center border-[3px] border-black bg-electric-yellow">
          <span
            className="material-symbols-outlined font-bold text-black"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            home
          </span>
        </div>
        <span className="font-mono text-sm font-bold uppercase tracking-wide sm:text-lg">
          The Bunker
        </span>
      </Link>

      {showAuthButton && (
        <Link
          to="/login"
          className="border-[3px] border-black bg-electric-yellow px-3 py-2 font-mono text-[10px] font-bold uppercase neo-shadow active-press hover:bg-yellow-300 sm:px-5 sm:text-xs"
        >
          Register / Login
        </Link>
      )}
    </header>
  );
}
