import React from 'react';

export default function ReportComposer({ appointment }) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
      <div className="grid gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
            Reason for visit
          </label>
          <div className="rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy">
            {appointment?.reason}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
            Consultation notes
          </label>
          <textarea
            rows="5"
            defaultValue={appointment?.notes}
            className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
              Diagnosis
            </label>
            <textarea
              rows="4"
              placeholder="Primary assessment and working diagnosis"
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
              Prescription
            </label>
            <textarea
              rows="4"
              placeholder="Drug, dose, route, duration"
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
              Investigations / tests
            </label>
            <textarea
              rows="4"
              placeholder="ECG, CBC, lipid panel, imaging…"
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy mb-2">
              Follow-up recommendation
            </label>
            <textarea
              rows="4"
              placeholder="Review in 2 weeks, emergency warning signs, lifestyle guidance…"
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/20 focus:border-teal"
            />
          </div>
        </div>
      </div>
    </div>
  );
}