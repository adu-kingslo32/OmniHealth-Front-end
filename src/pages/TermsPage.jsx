import React from 'react';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-slate-200 p-8">
        <p className="text-teal-700 font-semibold text-sm uppercase tracking-widest mb-3">
          Terms of Service
        </p>
        <h1 className="text-4xl font-bold text-slate-900 mb-6">Terms of Service</h1>

        <div className="space-y-8 text-slate-600 leading-8">
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Acceptance of terms</h2>
            <p>
              By using OmniHealth, hospitals and users agree to comply with the platform’s rules,
              service conditions, and operational policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Use of the platform</h2>
            <p>
              Users must provide accurate information, maintain account security, and use the platform
              only for lawful healthcare and administrative purposes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Account responsibility</h2>
            <p>
              Each hospital is responsible for the activity carried out under its account, including
              actions performed by staff members and administrators.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Changes to services</h2>
            <p>
              OmniHealth may update features, pricing, or platform policies as the service evolves.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}