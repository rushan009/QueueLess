import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-150 ${
      isActive ? 'text-ink' : 'text-muted hover:text-ink'
    }`;

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-control focus:bg-brand focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-brand-fg"
      >
        Skip to content
      </a>

      <header
        className={`sticky top-0 z-40 w-full bg-canvas border-b transition-colors duration-200 ${
          scrolled ? 'border-border' : 'border-transparent'
        }`}
      >
        <div className="ql-container flex h-20 items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[48px] items-center font-sans text-xl font-extrabold tracking-tight text-ink"
          >
            QueueLess
            <span
              className="ml-0.5 inline-block h-[10px] w-[10px] rounded-full bg-brand"
              aria-hidden="true"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Primary Navigation"
          >
            <NavLink to="/explore" className={linkClass}>
              Explore
            </NavLink>
            <NavLink to="/join" className={linkClass}>
              Join Queue
            </NavLink>
            <NavLink to="/tracker" className={linkClass}>
              Tracker
            </NavLink>
            <NavLink to="/login" className={linkClass}>
              Log In
            </NavLink>
            <Link
              to="/signup"
              className="inline-flex h-10 items-center justify-center rounded-control bg-brand px-4 text-sm font-semibold text-brand-fg transition-all duration-150 hover:bg-brand-hover hover:-translate-y-px active:translate-y-0"
            >
              Sign Up
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="inline-flex min-h-[48px] items-center justify-center px-2 text-sm font-semibold text-ink transition-colors duration-150 hover:text-brand md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu-sheet"
          >
            Menu
          </button>
        </div>
      </header>

      {/* Full-Height Mobile Sheet */}
      {menuOpen && (
        <div
          id="mobile-menu-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-canvas px-6 py-5 md:hidden"
        >
          <div className="flex h-16 items-center justify-between">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[48px] items-center font-sans text-xl font-extrabold tracking-tight text-ink"
            >
              QueueLess
              <span
                className="ml-0.5 inline-block h-[10px] w-[10px] rounded-full bg-brand"
                aria-hidden="true"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="inline-flex min-h-[48px] items-center justify-center px-2 text-sm font-semibold text-ink transition-colors duration-150 hover:text-brand"
            >
              Close
            </button>
          </div>

          <nav
            className="flex flex-col gap-2"
            aria-label="Mobile Primary Links"
          >
            <Link
              to="/explore"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[56px] items-center text-2xl font-bold tracking-tight text-ink transition-colors duration-150 hover:text-brand"
            >
              Explore
            </Link>
            <Link
              to="/join"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[56px] items-center text-2xl font-bold tracking-tight text-ink transition-colors duration-150 hover:text-brand"
            >
              Join Queue
            </Link>
            <Link
              to="/tracker"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[56px] items-center text-2xl font-bold tracking-tight text-ink transition-colors duration-150 hover:text-brand"
            >
              Tracker
            </Link>
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[56px] items-center text-2xl font-bold tracking-tight text-ink transition-colors duration-150 hover:text-brand"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              onClick={() => setMenuOpen(false)}
              className="mt-4 flex min-h-[56px] items-center justify-center rounded-control bg-brand px-6 text-lg font-semibold text-brand-fg transition-all duration-150 hover:bg-brand-hover"
            >
              Sign Up
            </Link>
          </nav>

          <p className="text-sm text-muted">© 2026 QueueLess</p>
        </div>
      )}
    </>
  );
}
