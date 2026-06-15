import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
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

function StethoscopeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
      <path d="M6 3v6a4 4 0 0 0 8 0V3" />
      <path d="M10 3v6" />
      <path d="M14 15a4 4 0 1 0 8 0a2 2 0 1 0-4 0" />
      <path d="M14 15v1a6 6 0 0 1-12 0v-1" />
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

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
      <rect x="3" y="11" width="18" height="10" rx="2" />
      <path d="M7 11V8a5 5 0 0 1 10 0v3" />
    </svg>
  );
}

export default function DoctorLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/tenant/doctor/dashboard';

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
      workerId: 'DOC-1001',
      password: 'doctor123',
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

      const allowedDoctors = [
        {
          name: 'Dr. Emmanuel Fru',
          workerId: 'DOC-1001',
          password: 'doctor123',
          role: 'doctor',
          tenantId: 'tenant-001',
          hospitalName: 'OmniHealth Demo Hospital',
          department: 'Cardiology',
        },
        {
          name: 'Dr. Grace Ngwa',
          workerId: 'DOC-1002',
          password: 'doctor456',
          role: 'doctor',
          tenantId: 'tenant-001',
          hospitalName: 'OmniHealth Demo Hospital',
          department: 'Neurology',
        },
      ];

      const matchedDoctor = allowedDoctors.find(
        (doctor) =>
          doctor.workerId === normalizedWorkerId &&
          doctor.password === normalizedPassword
      );

      if (!matchedDoctor) {
        setServerError('Invalid worker ID or password.');
        setLoading(false);
        return;
      }

      login(
        {
          name: matchedDoctor.name,
          workerId: matchedDoctor.workerId,
          role: matchedDoctor.role,
          tenantId: matchedDoctor.tenantId,
          hospitalName: matchedDoctor.hospitalName,
          department: matchedDoctor.department,
        },
        'doctor-demo-token-xyz'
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
                  <StethoscopeIcon />
                </span>
                Doctor Access
              </div>

              <h1 className="mt-8 font-display text-3xl font-bold leading-tight sm:text-4xl">
                Access your hospital workspace with your worker credentials
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Doctors sign in with worker ID and password to continue into their hospital portal.
              </p>

              <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
                <div className="mb-2 text-xs uppercase tracking-[0.24em] text-white/50">
                  Demo Access
                </div>
                <div className="text-sm leading-7 text-white/80">
                  Worker ID: <span className="font-semibold text-white">DOC-1001</span>
                  <br />
                  Password: <span className="font-semibold text-white">doctor123</span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
            <div className="mx-auto w-full max-w-md">
              <div className="mb-8">
                <span className="mb-4 inline-block rounded-full bg-teal-pale px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-teal">
                  Doctor Login
                </span>
                <h2 className="font-display text-2xl font-bold leading-tight text-navy sm:text-3xl">
                  Welcome back doctor
                </h2>
                <p className="mt-3 text-sm leading-7 text-textmuted">
                  Enter your worker ID and password to continue.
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
                      placeholder="DOC-1001"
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
                    {loading ? 'Signing in...' : 'Sign in'}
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
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}