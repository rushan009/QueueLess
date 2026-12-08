import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="pt-24 pb-12">
      <div className="ql-container flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <Link
          to="/"
          className="inline-flex items-center font-sans text-lg font-extrabold tracking-tight text-ink"
        >
          QueueLess
          <span
            className="ml-0.5 inline-block h-[10px] w-[10px] rounded-full bg-brand"
            aria-hidden="true"
          />
        </Link>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted"
        >
          <Link
            to="/explore"
            className="inline-flex min-h-[48px] items-center transition-colors duration-150 hover:text-ink sm:min-h-0"
          >
            Explore
          </Link>
          <Link
            to="/join"
            className="inline-flex min-h-[48px] items-center transition-colors duration-150 hover:text-ink sm:min-h-0"
          >
            Join Queue
          </Link>
          <Link
            to="/tracker"
            className="inline-flex min-h-[48px] items-center transition-colors duration-150 hover:text-ink sm:min-h-0"
          >
            Tracker
          </Link>
          <Link
            to="/login"
            className="inline-flex min-h-[48px] items-center transition-colors duration-150 hover:text-ink sm:min-h-0"
          >
            Log In
          </Link>
        </nav>

        <p className="text-sm text-muted tabular-mono">© 2026 QueueLess</p>
      </div>
    </footer>
  );
}
