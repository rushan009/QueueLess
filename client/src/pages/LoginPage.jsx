import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';

export default function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [forgotMessage, setForgotMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!identifier.trim()) {
      nextErrors.identifier = 'Please enter your email, username or ID.';
    }
    if (!password) {
      nextErrors.password = 'Please enter your password.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
    }, 900);
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header />

      <main
        id="main-content"
        className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 sm:py-20"
      >
        <div className="w-full max-w-[440px]">
          {/* Heading outside the surface card */}
          <div className="space-y-2">
            <h1 className="type-h2">Welcome back</h1>
            <p className="text-base text-muted">
              Sign in with your QueueLess account.
            </p>
          </div>

          {/* Unified single login surface card */}
          <div className="mt-8 rounded-card border border-border bg-surface p-6 shadow-surface sm:p-10">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Email, username or ID */}
              <div className="space-y-1.5">
                <label
                  htmlFor="login-identifier"
                  className="block text-sm font-semibold text-ink"
                >
                  Email, username or ID
                </label>
                <input
                  id="login-identifier"
                  type="text"
                  value={identifier}
                  onChange={(e) => {
                    setIdentifier(e.target.value);
                    if (errors.identifier) {
                      setErrors((prev) => ({ ...prev, identifier: undefined }));
                    }
                  }}
                  autoComplete="username"
                  aria-invalid={Boolean(errors.identifier)}
                  aria-describedby={
                    errors.identifier ? 'login-identifier-error' : undefined
                  }
                  placeholder="name@example.com"
                  className={`h-[48px] w-full rounded-control border bg-surface px-3.5 text-base text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:outline-none ${
                    errors.identifier ? 'border-danger' : 'border-border'
                  }`}
                />
                <div aria-live="polite">
                  {errors.identifier && (
                    <p
                      id="login-identifier-error"
                      className="flex items-center gap-1.5 pt-1 text-sm text-danger"
                    >
                      <AlertCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.identifier}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-sm font-semibold text-ink"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) {
                        setErrors((prev) => ({ ...prev, password: undefined }));
                      }
                    }}
                    autoComplete="current-password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? 'login-password-error' : undefined
                    }
                    placeholder="Enter your password"
                    className={`h-[48px] w-full rounded-control border bg-surface pl-3.5 pr-12 text-base text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:outline-none ${
                      errors.password ? 'border-danger' : 'border-border'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? 'Hide password' : 'Show password'
                    }
                    aria-pressed={showPassword}
                    className="absolute right-0 inline-flex h-[48px] w-[48px] items-center justify-center rounded-control text-muted transition-colors duration-150 hover:text-ink"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
                <div aria-live="polite">
                  {errors.password && (
                    <p
                      id="login-password-error"
                      className="flex items-center gap-1.5 pt-1 text-sm text-danger"
                    >
                      <AlertCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{errors.password}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Forgot password row */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    setForgotMessage(
                      'Password recovery links will be sent once connected.'
                    )
                  }
                  className="inline-flex min-h-[48px] items-center text-sm font-medium text-muted transition-colors duration-150 hover:text-ink sm:min-h-0"
                >
                  Forgot password?
                </button>
              </div>

              {forgotMessage && (
                <p className="text-xs text-muted" aria-live="polite">
                  {forgotMessage}
                </p>
              )}

              {/* Primary submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-[52px] w-full items-center justify-center gap-2 rounded-control bg-brand px-5 text-base font-semibold text-brand-fg transition-all duration-150 hover:bg-brand-hover hover:-translate-y-px active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting && (
                  <Loader2
                    className="h-5 w-5 animate-spin"
                    aria-hidden="true"
                  />
                )}
                <span>Sign in</span>
              </button>
            </form>
          </div>

          {/* Below-card links */}
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted">
            <span>
              No account?{' '}
              <Link
                to="/signup"
                className="inline-flex min-h-[48px] items-center font-semibold text-ink transition-colors duration-150 hover:text-brand sm:min-h-0"
              >
                Sign up
              </Link>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              In a hurry?{' '}
              <Link
                to="/join"
                className="inline-flex min-h-[48px] items-center font-semibold text-ink transition-colors duration-150 hover:text-brand sm:min-h-0"
              >
                Join a queue as guest
              </Link>
            </span>
            <span aria-hidden="true">·</span>
            <Link
              to="/"
              className="inline-flex min-h-[48px] items-center font-semibold text-ink transition-colors duration-150 hover:text-brand sm:min-h-0"
            >
              ← Back to home
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
