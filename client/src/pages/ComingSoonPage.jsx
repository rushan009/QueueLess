import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function ComingSoonPage({ title }) {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header />

      <main
        id="main-content"
        className="flex-1 flex items-center justify-center px-4 py-20 sm:px-6"
      >
        <div className="ql-container max-w-lg space-y-4">
          <p className="type-eyebrow">{title}</p>
          <h1 className="type-h2">Coming soon</h1>
          <p className="type-body">
            This screen is part of the QueueLess navigation shell and will open
            shortly.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center text-sm font-semibold text-brand transition-colors duration-150 hover:text-brand-hover"
            >
              ← Back to home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
