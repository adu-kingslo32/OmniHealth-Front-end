import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '../components/Logo';

const PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 'XAF 25,000 / mo',
    features: [
      'Up to 10 doctors',
      'Appointment booking',
      'SMS notifications',
      'Basic reports',
    ],
    accent: '#7b1fa2',
    bg: '#f3e5f5',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 'XAF 65,000 / mo',
    features: [
      'Up to 50 doctors',
      'All Basic features',
      'Advanced analytics',
      'Priority support',
      'Custom subdomain',
    ],
    accent: '#0a9396',
    bg: '#e9f5f5',
    recommended: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'XAF 150,000 / mo',
    features: [
      'Unlimited doctors',
      'All Pro features',
      'Dedicated account manager',
      'API access',
      'SLA guarantee',
    ],
    accent: '#ee9b00',
    bg: '#fff8e1',
  },
];

function PlanCard({ plan }) {
  return (
    <div
      className="relative text-left p-5 rounded-2xl border-2 border-gray-200 bg-white shadow-sm hover:shadow-md hover:border-teal-light transition-all duration-200"
      style={{ backgroundColor: '#ffffff' }}
    >
      {plan.recommended && (
        <span className="absolute -top-2.5 left-4 text-[0.6rem] font-bold uppercase tracking-wider bg-teal text-white px-2 py-0.5 rounded-full">
          Recommended
        </span>
      )}

      <div
        className="w-11 h-11 rounded-xl mb-4 flex items-center justify-center"
        style={{ backgroundColor: plan.bg }}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke={plan.accent}
          strokeWidth="2"
          className="w-5 h-5"
        >
          <path d="M12 3l7 4v10l-7 4-7-4V7l7-4z" />
          <path d="M12 8v8" />
          <path d="M8.5 10.5h7" />
        </svg>
      </div>

      <div className="font-display font-bold text-navy text-lg mb-1">{plan.name}</div>
      <div className="text-sm font-semibold mb-4" style={{ color: plan.accent }}>
        {plan.price}
      </div>

      <ul className="space-y-2 mb-6">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-xs text-textsec">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke={plan.accent}
              strokeWidth="2.5"
              className="w-3.5 h-3.5 flex-shrink-0 mt-0.5"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/create-hospital"
        className="inline-flex items-center justify-center w-full px-4 py-3 rounded-xl bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-all duration-200 no-underline"
      >
        Get Started
      </Link>
    </div>
  );
}

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-offwhite font-body">
      {/* Top nav */}
      <div className="bg-white border-b border-gray-100 px-4 sm:px-6 h-16 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <Link to="/" className="flex items-center gap-2.5 no-underline">
          <Logo size={32} />
          <span className="font-display text-lg font-bold text-teal-dark">
            Omni<span className="text-accent">Health</span>
          </span>
        </Link>

        <Link
          to="/create-hospital"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-all duration-200 no-underline"
        >
          Register Hospital
        </Link>
      </div>

      {/* Header */}
      <div className="text-center pt-12 pb-6 px-4">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest text-teal bg-teal-pale px-4 py-1.5 rounded-full mb-3">
          Pricing Plans
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-navy tracking-tight">
          Choose the Right Plan for Your Hospital
        </h1>
        <p className="text-sm text-textmuted mt-2 max-w-2xl mx-auto leading-relaxed">
          Flexible subscription plans designed for hospitals and clinics of every size.
          Start small, scale confidently, and manage your operations with OmniHealth.
        </p>
      </div>

      {/* Pricing card container styled like CreateHospital main card */}
      <div className="max-w-6xl mx-auto px-4 pb-16 pt-4">
        <div className="bg-white rounded-3xl shadow-card-lg p-6 sm:p-10">
          <div className="mb-8 text-center">
            <h2 className="font-display text-xl font-bold text-navy">Available Plans</h2>
            <p className="text-sm text-textmuted mt-1">
              Select the package that best matches your hospital’s current needs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PLANS.map((plan) => (
              <PlanCard key={plan.id} plan={plan} />
            ))}
          </div>

          <div className="mt-10 p-5 rounded-2xl bg-teal-pale border border-teal-light/40">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-navy mb-1">
                  Need a custom setup?
                </h3>
                <p className="text-sm text-textsec max-w-2xl">
                  We can help large hospitals, specialist centers, and multi-branch healthcare
                  organizations with a tailored onboarding and deployment plan.
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white text-teal text-sm font-semibold border border-teal-light hover:bg-teal hover:text-white transition-all duration-200 no-underline"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}