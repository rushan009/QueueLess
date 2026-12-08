import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Search } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrambleHeading from '../components/ScrambleHeading';
import LiveQueuePreview from '../components/LiveQueuePreview';

const FILTER_CATEGORIES = [
  'All',
  'Hospitals',
  'Banks',
  'Colleges',
  'Government',
];

const FEATURED_ORGANIZATIONS = [
  {
    name: 'Apollo City Clinic',
    category: 'Hospital',
    filterGroup: 'Hospitals',
    city: 'Pune',
    waitMins: 12,
  },
  {
    name: 'Metro Savings Bank',
    category: 'Bank',
    filterGroup: 'Banks',
    city: 'Mumbai',
    waitMins: 7,
  },
  {
    name: "St. Xavier's College",
    category: 'College',
    filterGroup: 'Colleges',
    city: 'Kolkata',
    waitMins: 18,
  },
  {
    name: 'Civic Services Center',
    category: 'Government',
    filterGroup: 'Government',
    city: 'Delhi',
    waitMins: 25,
  },
  {
    name: 'Lakeside Dental',
    category: 'Hospital',
    filterGroup: 'Hospitals',
    city: 'Bengaluru',
    waitMins: 5,
  },
  {
    name: 'Union Trust Bank',
    category: 'Bank',
    filterGroup: 'Banks',
    city: 'Chennai',
    waitMins: 9,
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Find your place',
    description:
      'Search by organization, city or category, or scan the QR code at the entrance to see current wait times.',
  },
  {
    number: '02',
    title: 'Join with a tap',
    description:
      'Take a digital token from your phone with no app download, no paperwork, and no standing in a crowded lobby.',
  },
  {
    number: '03',
    title: 'Arrive when called',
    description:
      'Watch your queue position move in real time and walk straight to the counter the moment your token is called.',
  },
];

export default function LandingPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return undefined;

    const reduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.setAttribute('data-reveal', 'visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const query = searchTerm.trim().toLowerCase();
  const visibleOrganizations = FEATURED_ORGANIZATIONS.filter((org) => {
    const matchesFilter =
      activeFilter === 'All' || org.filterGroup === activeFilter;
    const matchesSearch =
      !query ||
      org.name.toLowerCase().includes(query) ||
      org.city.toLowerCase().includes(query) ||
      org.category.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const orgSection = document.getElementById('organizations-section');
    if (orgSection) {
      orgSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header />

      <main id="main-content" className="flex-1">
        {/* Hero — 7/5 asymmetric split at >=1024px */}
        <section className="py-[80px] lg:py-[128px]">
          <div className="ql-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* Left column (7/12) */}
            <div className="lg:col-span-7 space-y-6">
              <p className="type-eyebrow">LIVE VIRTUAL QUEUES</p>

              <ScrambleHeading />

              <p className="type-body">
                Join a virtual queue at hospitals, banks, colleges and offices
                from your phone. Watch your token move in real time and arrive
                only when it&apos;s your turn.
              </p>

              {/* Search Row */}
              <div className="max-w-[640px] pt-2">
                <form
                  onSubmit={handleSearchSubmit}
                  className="relative flex items-center"
                >
                  <label htmlFor="org-search" className="sr-only">
                    Search by organization, city or category
                  </label>
                  <Search
                    className="pointer-events-none absolute left-4 h-5 w-5 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="org-search"
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by organization, city or category"
                    className="h-[56px] w-full rounded-control border border-border bg-surface pl-12 pr-[108px] text-base text-ink placeholder:text-muted/75 transition-colors duration-150 focus:border-brand focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 inline-flex h-[48px] items-center justify-center rounded-control bg-brand px-5 text-sm font-semibold text-brand-fg transition-all duration-150 hover:bg-brand-hover hover:-translate-y-px active:translate-y-0"
                  >
                    Search
                  </button>
                </form>

                {/* Inline filter links */}
                <div
                  className="mt-4 flex flex-wrap items-center gap-x-[24px] gap-y-1"
                  role="group"
                  aria-label="Filter organizations by category"
                >
                  {FILTER_CATEGORIES.map((category) => {
                    const isActive = activeFilter === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveFilter(category)}
                        className={`inline-flex min-h-[48px] items-center text-sm font-medium transition-colors duration-150 ${
                          isActive
                            ? 'text-ink font-semibold underline decoration-2 decoration-brand underline-offset-[6px]'
                            : 'text-muted hover:text-ink'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>

                {/* Guest & Token quick links */}
                <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-1 text-sm text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span>Have a QR code?</span>
                    <Link
                      to="/join"
                      className="group inline-flex min-h-[48px] items-center gap-1 font-semibold text-ink transition-colors duration-150 hover:text-brand"
                    >
                      <span>Join as guest</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <span>Already in line?</span>
                    <Link
                      to="/tracker"
                      className="group inline-flex min-h-[48px] items-center gap-1 font-semibold text-ink transition-colors duration-150 hover:text-brand"
                    >
                      <span>Track your token</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </span>
                </div>
              </div>
            </div>

            {/* Right column (5/12) — The single white surface card on Landing */}
            <div className="lg:col-span-5">
              <LiveQueuePreview />
            </div>
          </div>
        </section>

        {/* Featured Organizations — Open grid, not cards */}
        <section
          id="organizations-section"
          className="py-[80px] lg:py-[128px]"
        >
          <div className="ql-container">
            <div data-reveal="" style={{ '--i': 0 }}>
              <h2 className="type-h2">Organizations near you</h2>
              <p className="type-body mt-3">
                Check live estimated waits and claim your place before leaving
                home.
              </p>
            </div>

            {visibleOrganizations.length > 0 ? (
              <div className="mt-12 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
                {visibleOrganizations.map((org, idx) => (
                  <article
                    key={org.name}
                    data-reveal=""
                    style={{ '--i': idx + 1 }}
                    className="group flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-1.5">
                      <h3 className="text-[1.125rem] font-semibold tracking-tight text-ink transition-colors duration-150 group-hover:underline group-hover:decoration-brand group-hover:decoration-2 group-hover:underline-offset-4">
                        {org.name}
                      </h3>
                      <p className="text-sm text-muted">
                        {org.category} · {org.city}
                      </p>
                    </div>

                    <div className="space-y-2 pt-1">
                      <p className="inline-flex items-center gap-1.5 text-sm text-ink tabular-mono">
                        <Clock
                          className="h-4 w-4 shrink-0 text-muted"
                          aria-hidden="true"
                        />
                        <span>~{org.waitMins} min wait</span>
                      </p>

                      <div>
                        <Link
                          to="/join"
                          className="inline-flex min-h-[48px] items-center gap-1.5 text-sm font-semibold text-brand transition-colors duration-150 hover:text-brand-hover"
                        >
                          <span>Join queue</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-12 space-y-3">
                <p className="type-body">
                  No organizations match &ldquo;{searchTerm}&rdquo; under{' '}
                  {activeFilter}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    setActiveFilter('All');
                  }}
                  className="inline-flex min-h-[48px] items-center text-sm font-semibold text-brand transition-colors duration-150 hover:text-brand-hover"
                >
                  Reset search and filters
                </button>
              </div>
            )}

            <div className="mt-12" data-reveal="" style={{ '--i': 2 }}>
              <Link
                to="/explore"
                className="group inline-flex min-h-[48px] items-center gap-1.5 text-base font-semibold text-ink transition-colors duration-150 hover:text-brand"
              >
                <span>Explore all organizations</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </section>

        {/* How it works — Editorial numbered list */}
        <section className="py-[80px] lg:py-[128px]">
          <div className="ql-container">
            <h2 className="type-h2" data-reveal="" style={{ '--i': 0 }}>
              How it works
            </h2>

            <ol className="mt-12 space-y-12">
              {HOW_IT_WORKS_STEPS.map((step, idx) => (
                <li
                  key={step.number}
                  data-reveal=""
                  style={{ '--i': idx + 1 }}
                  className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-10"
                >
                  <span className="tabular-mono shrink-0 text-[56px] font-semibold leading-none text-[#CBD5E1]">
                    {step.number}
                  </span>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="type-body">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
