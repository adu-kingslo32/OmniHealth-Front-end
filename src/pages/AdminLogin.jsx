import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Logo from '../components/Logo';

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/admin/dashboard';

  const [form, setForm]       = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]  = useState(false);
  const [error, setError]      = useState('');

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Please fill in both fields.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      /* ── Replace this block with your real API call ────────────────
         Example:
           import api from '../api/api';
           const { data } = await api.post('/auth/admin/login', form);
           login(data.admin, data.token);
      ────────────────────────────────────────────────────────────── */

      // DEMO login (remove when backend is connected)
      await new Promise((r) => setTimeout(r, 1000));
      if (form.email === 'admin@omnihealth.cm' && form.password === 'admin123') {
        login({ name: 'Super Admin', email: form.email, role: 'superadmin' }, 'demo-token-xyz');
        navigate(from, { replace: true });
      } else {
        setError('Invalid email or password.');
      }
    } catch (err) {
      setError(err?.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex font-body" style={{ background: 'linear-gradient(135deg,#001219 0%,#005f73 60%,#0a9396 100%)' }}>

      {/* ── Left panel — branding ── */}
      <div className="hidden lg:flex flex-col justify-between w-[480px] flex-shrink-0 p-12 relative overflow-hidden">
        {/* decorative circles */}
        <div className="absolute -top-20 -left-20 w-80 h-80 rounded-full bg-white/[0.04] pointer-events-none" />
        <div className="absolute bottom-10 -right-10 w-60 h-60 rounded-full bg-white/[0.06] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-teal/[0.08] pointer-events-none" />

        {/* logo */}
        <div className="relative z-10 flex items-center gap-3">
          <Logo size={44} />
          <span className="font-display text-2xl font-bold text-white tracking-tight">
            Omni<span className="text-teal-light">Health</span>
          </span>
        </div>

        {/* centre copy */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white/80 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-widest">
            Super Admin Portal
          </div>
          <h2 className="font-display text-4xl font-bold text-white leading-tight mb-4">
            Manage the entire<br />
            <span className="text-teal-light">OmniHealth</span><br />
            ecosystem
          </h2>
          <p className="text-white/60 text-base leading-relaxed max-w-sm">
            Approve hospitals, oversee subscriptions, monitor system health, and keep the network running smoothly — all from one place.
          </p>
        </div>

        {/* stats strip */}
        <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
          {[['200+','Hospitals'],['1,400+','Doctors'],['50k+','Patients']].map(([n,l]) => (
            <div key={l}>
              <div className="font-display text-2xl font-bold text-white">{n}</div>
              <div className="text-white/45 text-xs mt-0.5">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right panel — form ── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          {/* card */}
          <div className="bg-white rounded-3xl shadow-card-lg p-8 sm:p-10">

            {/* mobile logo */}
            <div className="lg:hidden flex items-center gap-2.5 mb-8">
              <Logo size={36} />
              <span className="font-display text-xl font-bold text-teal-dark">
                Omni<span className="text-accent">Health</span>
              </span>
            </div>

            <div className="mb-8">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy tracking-tight mb-1">
                Welcome back
              </h1>
              <p className="text-sm text-textmuted">Sign in to your super admin account</p>
            </div>

            {/* demo hint */}
            <div className="mb-6 p-3.5 bg-teal-pale border border-teal-light/40 rounded-xl text-xs text-teal-dark leading-relaxed">
              <span className="font-semibold">Demo credentials —</span>{' '}
              Email: <code className="bg-white px-1 py-0.5 rounded">admin@omnihealth.cm</code>{' '}
              Password: <code className="bg-white px-1 py-0.5 rounded">admin123</code>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* error banner */}
              {error && (
                <div className="mb-5 flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 flex-shrink-0">
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {error}
                </div>
              )}

              {/* email */}
              <div className="mb-5">
                <label className="block text-xs font-semibold text-navy mb-1.5 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textmuted">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="admin@omnihealth.cm"
                    autoComplete="email"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-textmuted focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  />
                </div>
              </div>

              {/* password */}
              <div className="mb-7">
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-navy uppercase tracking-wider">
                    Password
                  </label>
                  <button type="button" className="text-xs text-teal hover:text-teal-dark transition-colors font-medium">
                    Forgot password?
                  </button>
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textmuted">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                      <path d="M7 11V7a5 5 0 0110 0v4"/>
                    </svg>
                  </span>
                  <input
                    type={showPass ? 'text' : 'password'}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    className="w-full pl-10 pr-11 py-3 rounded-xl border border-gray-200 text-sm text-navy placeholder-textmuted focus:outline-none focus:ring-2 focus:ring-teal focus:border-transparent transition-all duration-200 bg-gray-50 hover:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((v) => !v)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-textmuted hover:text-navy transition-colors"
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                        <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-teal text-white font-semibold py-3.5 rounded-xl text-sm transition-all duration-200 hover:bg-teal-dark hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                    </svg>
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign In
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </>
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-xs text-textmuted">
              Protected portal — authorised personnel only.<br />
              <a href="/" className="text-teal hover:underline font-medium">← Back to public site</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
