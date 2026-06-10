import React from 'react';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
        <p className="text-teal-700 font-semibold text-sm uppercase tracking-widest mb-3">
          Contact
        </p>
        <h1 className="text-4xl font-bold text-slate-900 mb-4">Contact us</h1>
        <p className="text-slate-600 mb-8">
          Reach out to the OmniHealth team for platform support, onboarding help, or partnership inquiries.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 mb-8">
          <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Email</h2>
            <p className="text-slate-600">support@omnihealth.cm</p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-5 border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-900 mb-2">Phone</h2>
            <p className="text-slate-600">+237 690 112 334</p>
          </div>
        </div>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your full name"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
          />
          <input
            type="email"
            placeholder="Your email address"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
          />
          <textarea
            rows="5"
            placeholder="How can we help you?"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
          />
          <button className="rounded-xl bg-teal-700 text-white px-6 py-3 font-semibold hover:bg-teal-800 transition">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}