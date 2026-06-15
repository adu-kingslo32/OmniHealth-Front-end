import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function DoctorLogin() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    identifier: 'DOC-2048',
    password: 'doctor123',
    remember: true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      id: 1,
      name: 'Dr. Melissa Ndzi',
      email: 'melissa.ndzi@centralgeneral.cm',
      workerId: form.identifier,
      role: 'doctor',
      tenantId: 'tenant-central-general',
      hospitalName: 'Central General Hospital',
      department: 'Internal Medicine',
      specialty: 'Cardiology',
      permissions: [
        'appointments.read',
        'appointments.write',
        'messages.read',
        'reports.write',
      ],
    };

    console.log('before login payload:', payload);

    login(payload, 'demo-doctor-token');

    console.log('saved omni_admin:', localStorage.getItem('omni_admin'));
    console.log('saved omni_token:', localStorage.getItem('omni_token'));

    navigate('/tenant/doctor/dashboard');
  };

  return (
    <div className="min-h-screen bg-offwhite font-body flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl grid lg:grid-cols-[1.1fr_0.9fr] rounded-[28px] overflow-hidden shadow-2xl border border-gray-100 bg-white">
        <div className="hidden lg:flex flex-col justify-between bg-navy text-white p-10">
          <div>
            <div className="inline-flex rounded-full bg-white/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-teal-light">
              Doctor Portal
            </div>
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight">
              Central General Hospital
            </h1>
            <p className="mt-4 max-w-md text-white/70 text-sm leading-relaxed">
              Sign in to review your consultations, manage today’s schedule, complete reports,
              and communicate with patients and hospital admin.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
            <div className="text-xs uppercase tracking-[0.18em] text-white/40">
              Included in your workspace
            </div>
            <ul className="mt-4 space-y-3 text-sm text-white/75">
              <li>Personal schedule and daily queue</li>
              <li>Clinical notes, diagnosis, and prescriptions</li>
              <li>Doctor-patient and doctor-admin secure messaging</li>
            </ul>
          </div>
        </div>

        <div className="p-6 sm:p-10">
          <div className="max-w-md mx-auto">
            <div className="lg:hidden mb-8 text-center">
              <div className="text-xs uppercase tracking-[0.18em] text-teal font-semibold">
                Doctor Portal
              </div>
              <h1 className="mt-2 font-display text-3xl font-bold text-navy">
                Central General Hospital
              </h1>
            </div>

            <h2 className="font-display text-2xl font-bold text-navy">Welcome back</h2>
            <p className="mt-1 text-sm text-textmuted">
              Use your worker ID or professional email to sign in.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                  Worker ID or Email
                </label>
                <input
                  value={form.identifier}
                  onChange={(e) => setForm((prev) => ({ ...prev, identifier: e.target.value }))}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
                  Password
                </label>
                <input
                  type="password"
                  value={form.password}
                  onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-textmuted">
                  <input
                    type="checkbox"
                    className="rounded"
                    checked={form.remember}
                    onChange={(e) => setForm((prev) => ({ ...prev, remember: e.target.checked }))}
                  />
                  Remember device
                </label>
                <button type="button" className="text-teal font-semibold">
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center rounded-2xl bg-teal px-4 py-3 text-sm font-semibold text-white hover:bg-teal-dark transition-colors"
              >
                Sign in
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}