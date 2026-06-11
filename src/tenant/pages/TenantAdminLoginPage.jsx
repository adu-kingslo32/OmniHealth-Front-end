import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

function EyeIcon({ open }) {
  if (open) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19C5 19 1 12 1 12a21.8 21.8 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A10.94 10.94 0 0 1 12 5c7 0 11 7 11 7a21.72 21.72 0 0 1-4.24 5.28" />
      <path d="M1 1l22 22" />
      <path d="M10.58 10.58A2 2 0 0 0 13.42 13.42" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <path d="M7 11V8a5 5 0 0 1 10 0v3" />
    </svg>
  );
}

function WorkerIdIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M8 10h8" />
      <path d="M8 14h5" />
      <circle cx="8" cy="8" r="1" />
    </svg>
  );
}

export default function TenantAdminLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/tenant/admin/dashboard';

  const [form, setForm] = useState({
    workerId: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const nextErrors = {};

    if (!form.workerId.trim()) {
      nextErrors.workerId = 'Worker ID is required.';
    }

    if (!form.password.trim()) {
      nextErrors.password = 'Password is required.';
    } else if (form.password.trim().length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.';
    }

    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));

    setServerError('');
  };

  const handleDemoFill = () => {
    setForm({
      workerId: 'ADM-1001',
      password: 'tenant123',
    });

    setErrors({});
    setServerError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    setServerError('');

    try {
      await new Promise((resolve) => setTimeout(resolve, 900));

      const normalizedWorkerId = form.workerId.trim().toUpperCase();
      const normalizedPassword = form.password.trim();

      const allowedUsers = [
        {
          name: 'Tenant Admin',
          workerId: 'ADM-1001',
          password: 'tenant123',
          role: 'tenant-admin',
          tenantId: 'tenant-001',
          hospitalName: 'OmniHealth Demo Hospital',
          email: 'admin@omnihealth-tenant.com',
        },
        {
          name: 'Hospital Administrator',
          workerId: 'ADM-2001',
          password: 'admin123',
          role: 'tenant-admin',
          tenantId: 'tenant-002',
          hospitalName: 'Regional Hospital Tenant',
          email: 'hospitaladmin@omnihealth.com',
        },
      ];

      const matchedUser = allowedUsers.find(
        (user) =>
          user.workerId === normalizedWorkerId &&
          user.password === normalizedPassword
      );

      if (!matchedUser) {
        setServerError('Invalid worker ID or password. Try the demo credentials.');
        setLoading(false);
        return;
      }

      login(
        {
          name: matchedUser.name,
          email: matchedUser.email,
          workerId: matchedUser.workerId,
          role: matchedUser.role,
          tenantId: matchedUser.tenantId,
          hospitalName: matchedUser.hospitalName,
        },
        'tenant-demo-token-xyz'
      );

      navigate(from, { replace: true });
    } catch (error) {
      setServerError('Something went wrong while signing in. Please try again.');
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-offwhite px-4 py-8 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-teal-DEFAULT/10 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)] lg:grid-cols-2">
          <div className="relative bg-navy px-6 py-10 text-white sm:px-10 lg:px-12 lg:py-14">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.24),transparent_38%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_32%)]" />

            <div className="relative z-10">
              <Link
                to="/tenant"
                className="inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <line x1="19" y1="12" x2="5" y2="12" />
                  <polyline points="12 19 5 12 12 5" />
                </svg>
                Back to hospital portal
              </Link>

              <div className="mt-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-teal text-white">
                  <ShieldIcon />
                </span>
                Tenant Admin Access
              </div>

              <h1 className="mt-8 font-display text-3xl font-bold leading-tight sm:text-4xl">
                Securely manage your hospital operations from one place
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Sign in as a hospital tenant administrator using your worker ID and password
                to manage doctors, appointments, patients, and department performance.
              </p>

              <div className="mt-10 grid gap-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <div className="text-sm font-semibold">What you can manage</div>
                  <div className="mt-3 grid gap-3 text-sm text-white/75">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-teal" />
                      Create doctor accounts and issue hospital worker IDs.
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-teal" />
                      Monitor appointments, patient flow, and department readiness.
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="mt-1 inline-block h-2 w-2 rounded-full bg-teal" />
                      Manage a secure hospital-specific admin workspace.
                    </div>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                  <div className="mb-2 text-xs uppercase tracking-[0.24em] text-white/50">
                    Demo Access
                  </div>
                  <div className="text-sm leading-7 text-white/80">
                    Worker ID: <span className="font-semibold text-white">ADM-1001</span>
                    <br />
                    Password: <span className="font-semibold text-white">tenant123</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
            <div className="mx-auto w-full max-w-md">
              <div className="mb-8">
                <span className="mb-4 inline-block rounded-full bg-teal-pale px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal">
                  Tenant Admin Login
                </span>
                <h2 className="font-display text-2xl font-bold leading-tight text-navy sm:text-3xl">
                  Welcome back
                </h2>
                <p className="mt-3 text-sm leading-7 text-textmuted">
                  Enter your worker ID and password to continue to the tenant dashboard.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label htmlFor="workerId" className="mb-2 block text-sm font-semibold text-navy">
                    Worker ID
                  </label>
                  <div
                    className={`flex items-center gap-3 rounded-2xl border bg-offwhite px-4 py-3 transition-all ${
                      errors.workerId
                        ? 'border-rose-300 ring-2 ring-rose-100'
                        : 'border-gray-200 focus-within:border-teal focus-within:ring-2 focus-within:ring-teal/20'
                    }`}
                  >
                    <span className="text-textmuted">
                      <WorkerIdIcon />
                    </span>
                    <input
                      id="workerId"
                      name="workerId"
                      type="text"
                      value={form.workerId}
                      onChange={handleChange}
                      placeholder="ADM-1001"
                      className="w-full bg-transparent text-sm text-navy placeholder-textmuted outline-none"
                    />
                  </div>
                  {errors.workerId && (
                    <p className="mt-2 text-xs text-rose-600">{errors.workerId}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="password" className="mb-2 block text-sm font-semibold text-navy">
                    Password
                  </label>
                  <div
                    className={`flex items-center gap-3 rounded-2xl border bg-offwhite px-4 py-3 transition-all ${
                      errors.password
                        ? 'border-rose-300 ring-2 ring-rose-100'
                        : 'border-gray-200 focus-within:border-teal focus-within:ring-2 focus-within:ring-teal/20'
                    }`}
                  >
                    <span className="text-textmuted">
                      <LockIcon />
                    </span>
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      className="w-full bg-transparent text-sm text-navy placeholder-textmuted outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="text-textmuted transition-colors hover:text-navy"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      <EyeIcon open={showPassword} />
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-2 text-xs text-rose-600">{errors.password}</p>
                  )}
                </div>

                {serverError && (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {serverError}
                  </div>
                )}

                <div className="grid gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-2xl bg-teal py-3.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {loading ? 'Signing in...' : 'Sign in to dashboard'}
                  </button>

                  <button
                    type="button"
                    onClick={handleDemoFill}
                    className="w-full rounded-2xl border border-gray-200 bg-white py-3.5 text-sm font-semibold text-navy transition-colors hover:bg-offwhite"
                  >
                    Use demo credentials
                  </button>
                </div>
              </form>

              <div className="mt-8 rounded-2xl border border-teal-DEFAULT/10 bg-teal-pale px-4 py-4">
                <div className="mb-1 text-sm font-semibold text-navy">Need hospital onboarding access?</div>
                <p className="text-sm leading-6 text-textmuted">
                  If your hospital has not been configured yet, complete tenant setup first before using
                  the admin portal.
                </p>
                <Link
                  to="/create-hospital"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-teal transition-colors hover:text-teal-dark"
                >
                  Create hospital tenant
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}