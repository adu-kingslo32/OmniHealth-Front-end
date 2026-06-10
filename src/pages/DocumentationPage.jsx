import React from 'react';

export default function DocumentationPage() {
  const sections = [
    {
      title: 'Getting Started',
      text: 'Learn how to create your hospital account, complete onboarding, and access the dashboard.',
    },
    {
      title: 'Patient Management',
      text: 'Manage patient records, appointments, history, and treatment workflows efficiently.',
    },
    {
      title: 'Billing & Subscriptions',
      text: 'Understand plans, payment cycles, renewals, and account upgrade options.',
    },
    {
      title: 'Security & Compliance',
      text: 'Review access control, privacy expectations, and safe handling of patient data.',
    },
  ];

  return (
    <div className="min-h-screen bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <p className="text-teal-700 font-semibold text-sm uppercase tracking-widest mb-3">
          Documentation
        </p>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Platform documentation</h1>
        <p className="text-slate-600 max-w-2xl mb-10">
          Everything hospitals need to understand and use OmniHealth effectively.
        </p>

        <div className="grid gap-6 md:grid-cols-2">
          {sections.map((section) => (
            <div key={section.title} className="rounded-2xl border border-slate-200 p-6 bg-slate-50">
              <h2 className="text-xl font-bold text-slate-900 mb-3">{section.title}</h2>
              <p className="text-slate-600 leading-7">{section.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}