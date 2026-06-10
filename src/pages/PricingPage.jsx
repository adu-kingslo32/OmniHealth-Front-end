import React from 'react';

export default function PricingPage() {
  const plans = [
    {
      name: 'Basic',
      price: '15,000 XAF / month',
      features: [
        'Up to 10 doctors',
        'Appointment management',
        'Patient records',
        'Email support',
      ],
    },
    {
      name: 'Pro',
      price: '45,000 XAF / month',
      features: [
        'Up to 50 doctors',
        'Advanced analytics',
        'SMS notifications',
        'Priority support',
      ],
      featured: true,
    },
    {
      name: 'Enterprise',
      price: '120,000 XAF / month',
      features: [
        'Unlimited doctors',
        'Custom integrations',
        'Dedicated support',
        'Advanced reporting',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-teal-700 font-semibold text-sm uppercase tracking-widest mb-3">
            Pricing
          </p>
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Simple plans for every hospital</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Choose a plan that fits your hospital size, workflow, and digital health goals.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-3xl border p-8 shadow-sm ${
                plan.featured
                  ? 'bg-teal-700 text-white border-teal-700'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="mb-6">
                <h2 className={`text-2xl font-bold ${plan.featured ? 'text-white' : 'text-slate-900'}`}>
                  {plan.name}
                </h2>
                <p className={`mt-2 text-lg font-semibold ${plan.featured ? 'text-teal-100' : 'text-slate-700'}`}>
                  {plan.price}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={`${plan.featured ? 'text-white/90' : 'text-slate-600'}`}
                  >
                    • {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full rounded-xl px-4 py-3 font-semibold transition ${
                  plan.featured
                    ? 'bg-white text-teal-700 hover:bg-slate-100'
                    : 'bg-slate-900 text-white hover:bg-slate-800'
                }`}
              >
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}