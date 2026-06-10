import React from 'react';

export default function FaqPage() {
  const faqs = [
    {
      question: 'How do hospitals register on OmniHealth?',
      answer: 'Hospitals can register through the hospital registration page and submit their details for approval.',
    },
    {
      question: 'Can I upgrade my hospital plan later?',
      answer: 'Yes. Hospitals can start with a lower plan and upgrade as their needs grow.',
    },
    {
      question: 'Is patient data secure on the platform?',
      answer: 'OmniHealth is designed with secure access control and careful data handling practices.',
    },
    {
      question: 'Do you provide support after onboarding?',
      answer: 'Yes. We provide ongoing support for setup, usage questions, and subscription-related issues.',
    },
  ];

  return (
    <div className="min-h-screen bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <p className="text-teal-700 font-semibold text-sm uppercase tracking-widest mb-3">
          FAQ
        </p>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Frequently asked questions</h1>
        <p className="text-slate-600 mb-10">
          Answers to common questions about registration, subscriptions, and support.
        </p>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.question} className="rounded-2xl border border-slate-200 p-6 bg-slate-50">
              <h2 className="text-lg font-bold text-slate-900 mb-2">{faq.question}</h2>
              <p className="text-slate-600 leading-7">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}