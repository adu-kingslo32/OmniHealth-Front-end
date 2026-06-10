import React from 'react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <p className="text-teal-700 font-semibold text-sm uppercase tracking-widest mb-3">
          Privacy Policy
        </p>
        <h1 className="text-4xl font-bold text-slate-900 mb-6">Privacy Policy</h1>

        <div className="space-y-8 text-slate-600 leading-8">
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Information we collect</h2>
            <p>
              OmniHealth may collect hospital registration details, user account information, contact
              details, and platform usage data required to deliver its services.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-2">How we use information</h2>
            <p>
              We use collected information to operate the platform, support hospitals, improve system
              performance, and communicate important service updates.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Data protection</h2>
            <p>
              We take reasonable administrative and technical measures to protect sensitive information
              from unauthorized access, misuse, or disclosure.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-2">Contact</h2>
            <p>
              For privacy-related questions, please contact OmniHealth support through the official
              platform communication channels.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}