import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, Eye, EyeOff, Loader2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import AccountSwitcher from '../components/AccountSwitcher';

const STAFF_ROLES = [
  'Organization Admin',
  'Department Admin',
  'Employee',
];

function getPasswordStrength(password) {
  if (!password) return 0;
  let score = 0;
  if (password.length >= 6) score += 1;
  if (password.length >= 10) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password) || /[^A-Za-z0-9]/.test(password)) score += 1;
  return Math.max(1, score);
}

const STRENGTH_COLORS = [
  'bg-border',
  'bg-danger',
  'bg-status-priority-text',
  'bg-brand',
  'bg-status-called-text',
];

export default function SignupPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawType = searchParams.get('type');
  const initialType =
    rawType === 'staff' || rawType === 'user' || rawType === 'org'
      ? 'staff'
      : 'personal';

  const [accountType, setAccountType] = useState(initialType);

  // Personal Account fields
  const [personalName, setPersonalName] = useState('');
  const [personalContact, setPersonalContact] = useState('');
  const [personalPhone, setPersonalPhone] = useState('');
  const [personalPassword, setPersonalPassword] = useState('');

  // Staff / Organization fields
  const [staffName, setStaffName] = useState('');
  const [staffEmail, setStaffEmail] = useState('');
  const [staffPassword, setStaffPassword] = useState('');
  const [staffRole, setStaffRole] = useState(STAFF_ROLES[0]);
  const [orgOrDeptName, setOrgOrDeptName] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const paramType = searchParams.get('type');
    if (paramType === 'staff' || paramType === 'user' || paramType === 'org') {
      setAccountType('staff');
    } else if (paramType === 'personal') {
      setAccountType('personal');
    }
  }, [searchParams]);

  // Switching tabs cross-fades form body and preserves nothing across types.
  const handleTypeChange = (nextType) => {
    if (nextType === accountType) return;
    setAccountType(nextType);
    setSearchParams({ type: nextType }, { replace: true });

    setPersonalName('');
    setPersonalContact('');
    setPersonalPhone('');
    setPersonalPassword('');

    setStaffName('');
    setStaffEmail('');
    setStaffPassword('');
    setStaffRole(STAFF_ROLES[0]);
    setOrgOrDeptName('');

    setShowPassword(false);
    setErrors({});
    setIsSubmitting(false);
  };

  const handlePersonalSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!personalName.trim()) {
      nextErrors.personalName = 'Please enter your full name.';
    }
    if (!personalContact.trim()) {
      nextErrors.personalContact = 'Please enter a username, ID or email.';
    }
    if (personalPassword.length < 6) {
      nextErrors.personalPassword =
        'Password must be at least 6 characters long.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
    }, 900);
  };

  const handleStaffSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};

    if (!staffName.trim()) {
      nextErrors.staffName = 'Please enter your full name.';
    }
    if (!staffEmail.trim() || !staffEmail.includes('@')) {
      nextErrors.staffEmail = 'Please enter a valid work email.';
    }
    if (staffPassword.length < 6) {
      nextErrors.staffPassword =
        'Password must be at least 6 characters long.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
    }, 900);
  };

  const strength = getPasswordStrength(personalPassword);
  const orgPlaceholder =
    staffRole === 'Organization Admin'
      ? 'Organization name'
      : 'Department or organization';

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header />

      <main
        id="main-content"
        className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 sm:py-20"
      >
        <div className="w-full max-w-[440px]">
          <div className="space-y-2">
            <h1 className="type-h2">Create your account</h1>
            <p className="text-base text-muted">
              Choose Personal Account to join queues or Staff / Organization for
              team access.
            </p>
          </div>

          <div className="mt-8 rounded-card border border-border bg-surface p-6 shadow-surface sm:p-10">
            <AccountSwitcher value={accountType} onChange={handleTypeChange} />

            {accountType === 'personal' ? (
              <form
                key="personal"
                onSubmit={handlePersonalSubmit}
                noValidate
                className="ql-crossfade mt-7 space-y-5"
              >
                {/* Full name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="personal-name"
                    className="block text-sm font-semibold text-ink"
                  >
                    Full name
                  </label>
                  <input
                    id="personal-name"
                    type="text"
                    value={personalName}
                    onChange={(e) => {
                      setPersonalName(e.target.value);
                      if (errors.personalName) {
                        setErrors((prev) => ({
                          ...prev,
                          personalName: undefined,
                        }));
                      }
                    }}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.personalName)}
                    aria-describedby={
                      errors.personalName ? 'personal-name-error' : undefined
                    }
                    placeholder="Jordan Rivera"
                    className={`h-[48px] w-full rounded-control border bg-surface px-3.5 text-base text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:outline-none ${
                      errors.personalName ? 'border-danger' : 'border-border'
                    }`}
                  />
                  <div aria-live="polite">
                    {errors.personalName && (
                      <p
                        id="personal-name-error"
                        className="flex items-center gap-1.5 pt-1 text-sm text-danger"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.personalName}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Username/ID or Email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="personal-contact"
                    className="block text-sm font-semibold text-ink"
                  >
                    Username/ID or Email
                  </label>
                  <input
                    id="personal-contact"
                    type="text"
                    value={personalContact}
                    onChange={(e) => {
                      setPersonalContact(e.target.value);
                      if (errors.personalContact) {
                        setErrors((prev) => ({
                          ...prev,
                          personalContact: undefined,
                        }));
                      }
                    }}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.personalContact)}
                    aria-describedby={
                      errors.personalContact
                        ? 'personal-contact-error'
                        : undefined
                    }
                    placeholder="jordan@example.com"
                    className={`h-[48px] w-full rounded-control border bg-surface px-3.5 text-base text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:outline-none ${
                      errors.personalContact ? 'border-danger' : 'border-border'
                    }`}
                  />
                  <div aria-live="polite">
                    {errors.personalContact && (
                      <p
                        id="personal-contact-error"
                        className="flex items-center gap-1.5 pt-1 text-sm text-danger"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.personalContact}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone (optional) */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="personal-phone"
                    className="flex items-center justify-between text-sm font-semibold text-ink"
                  >
                    <span>Phone</span>
                    <span className="font-normal text-muted">optional</span>
                  </label>
                  <input
                    id="personal-phone"
                    type="tel"
                    value={personalPhone}
                    onChange={(e) => setPersonalPhone(e.target.value)}
                    autoComplete="tel"
                    placeholder="+91 98765 43210"
                    className="h-[48px] w-full rounded-control border border-border bg-surface px-3.5 text-base text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:outline-none"
                  />
                </div>

                {/* Password + 4-segment strength meter */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="personal-password"
                    className="block text-sm font-semibold text-ink"
                  >
                    Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="personal-password"
                      type={showPassword ? 'text' : 'password'}
                      value={personalPassword}
                      onChange={(e) => {
                        setPersonalPassword(e.target.value);
                        if (errors.personalPassword) {
                          setErrors((prev) => ({
                            ...prev,
                            personalPassword: undefined,
                          }));
                        }
                      }}
                      autoComplete="new-password"
                      aria-invalid={Boolean(errors.personalPassword)}
                      aria-describedby={
                        errors.personalPassword
                          ? 'personal-password-error'
                          : undefined
                      }
                      placeholder="Create a password"
                      className={`h-[48px] w-full rounded-control border bg-surface pl-3.5 pr-12 text-base text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:outline-none ${
                        errors.personalPassword
                          ? 'border-danger'
                          : 'border-border'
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

                  {/* 4-segment strength meter, plain 4px bars, no box */}
                  <div
                    className="grid grid-cols-4 gap-1.5 pt-1.5"
                    aria-hidden="true"
                  >
                    {[1, 2, 3, 4].map((segment) => (
                      <span
                        key={segment}
                        className={`h-[4px] w-full transition-colors duration-150 ${
                          strength >= segment
                            ? STRENGTH_COLORS[strength]
                            : 'bg-border'
                        }`}
                      />
                    ))}
                  </div>

                  <div aria-live="polite">
                    {errors.personalPassword && (
                      <p
                        id="personal-password-error"
                        className="flex items-center gap-1.5 pt-1 text-sm text-danger"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.personalPassword}</span>
                      </p>
                    )}
                  </div>
                </div>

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
                  <span>Create personal account</span>
                </button>
              </form>
            ) : (
              <form
                key="staff"
                onSubmit={handleStaffSubmit}
                noValidate
                className="ql-crossfade mt-7 space-y-5"
              >
                {/* Full name */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="staff-name"
                    className="block text-sm font-semibold text-ink"
                  >
                    Full name
                  </label>
                  <input
                    id="staff-name"
                    type="text"
                    value={staffName}
                    onChange={(e) => {
                      setStaffName(e.target.value);
                      if (errors.staffName) {
                        setErrors((prev) => ({
                          ...prev,
                          staffName: undefined,
                        }));
                      }
                    }}
                    autoComplete="name"
                    aria-invalid={Boolean(errors.staffName)}
                    aria-describedby={
                      errors.staffName ? 'staff-name-error' : undefined
                    }
                    placeholder="Dr. Priya Nair"
                    className={`h-[48px] w-full rounded-control border bg-surface px-3.5 text-base text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:outline-none ${
                      errors.staffName ? 'border-danger' : 'border-border'
                    }`}
                  />
                  <div aria-live="polite">
                    {errors.staffName && (
                      <p
                        id="staff-name-error"
                        className="flex items-center gap-1.5 pt-1 text-sm text-danger"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.staffName}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Work email */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="staff-email"
                    className="block text-sm font-semibold text-ink"
                  >
                    Work email
                  </label>
                  <input
                    id="staff-email"
                    type="email"
                    value={staffEmail}
                    onChange={(e) => {
                      setStaffEmail(e.target.value);
                      if (errors.staffEmail) {
                        setErrors((prev) => ({
                          ...prev,
                          staffEmail: undefined,
                        }));
                      }
                    }}
                    autoComplete="email"
                    aria-invalid={Boolean(errors.staffEmail)}
                    aria-describedby={
                      errors.staffEmail ? 'staff-email-error' : undefined
                    }
                    placeholder="priya@apolloclinic.org"
                    className={`h-[48px] w-full rounded-control border bg-surface px-3.5 text-base text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:outline-none ${
                      errors.staffEmail ? 'border-danger' : 'border-border'
                    }`}
                  />
                  <div aria-live="polite">
                    {errors.staffEmail && (
                      <p
                        id="staff-email-error"
                        className="flex items-center gap-1.5 pt-1 text-sm text-danger"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.staffEmail}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="staff-password"
                    className="block text-sm font-semibold text-ink"
                  >
                    Password
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="staff-password"
                      type={showPassword ? 'text' : 'password'}
                      value={staffPassword}
                      onChange={(e) => {
                        setStaffPassword(e.target.value);
                        if (errors.staffPassword) {
                          setErrors((prev) => ({
                            ...prev,
                            staffPassword: undefined,
                          }));
                        }
                      }}
                      autoComplete="new-password"
                      aria-invalid={Boolean(errors.staffPassword)}
                      aria-describedby={
                        errors.staffPassword
                          ? 'staff-password-error'
                          : undefined
                      }
                      placeholder="Create a password"
                      className={`h-[48px] w-full rounded-control border bg-surface pl-3.5 pr-12 text-base text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:outline-none ${
                        errors.staffPassword ? 'border-danger' : 'border-border'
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
                    {errors.staffPassword && (
                      <p
                        id="staff-password-error"
                        className="flex items-center gap-1.5 pt-1 text-sm text-danger"
                      >
                        <AlertCircle
                          className="h-4 w-4 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{errors.staffPassword}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Role select */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="staff-role"
                    className="block text-sm font-semibold text-ink"
                  >
                    Role
                  </label>
                  <select
                    id="staff-role"
                    value={staffRole}
                    onChange={(e) => setStaffRole(e.target.value)}
                    className="h-[48px] w-full rounded-control border border-border bg-surface px-3.5 text-base text-ink transition-colors duration-150 focus:border-brand focus:outline-none"
                  >
                    {STAFF_ROLES.map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Organization / Department name (optional) */}
                <div className="space-y-1.5">
                  <label
                    htmlFor="staff-org-dept"
                    className="flex items-center justify-between text-sm font-semibold text-ink"
                  >
                    <span>Organization / Department name</span>
                    <span className="font-normal text-muted">optional</span>
                  </label>
                  <input
                    id="staff-org-dept"
                    type="text"
                    value={orgOrDeptName}
                    onChange={(e) => setOrgOrDeptName(e.target.value)}
                    placeholder={orgPlaceholder}
                    className="h-[48px] w-full rounded-control border border-border bg-surface px-3.5 text-base text-ink placeholder:text-muted/65 transition-colors duration-150 focus:border-brand focus:outline-none"
                  />
                </div>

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
                  <span>Create staff / organization account</span>
                </button>
              </form>
            )}
          </div>

          {/* Footer links below card */}
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted">
            <span>
              Already have an account?{' '}
              <Link
                to="/login"
                className="inline-flex min-h-[48px] items-center font-semibold text-ink transition-colors duration-150 hover:text-brand sm:min-h-0"
              >
                Log in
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
