import React from 'react';

export default function DoctorActionPanel({
  onMarkCompleted,
  onApprove,
  onReschedule,
  onMessagePatient,
  onNotifyAdmin,
}) {
  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
      <h2 className="font-display text-xl font-bold text-navy">
        Appointment actions
      </h2>

      <div className="mt-4 grid gap-3">
        <button
          onClick={onMarkCompleted}
          className="rounded-2xl bg-teal px-4 py-3 text-sm font-semibold text-white hover:bg-teal-dark transition-colors"
        >
          Mark completed
        </button>

        <button
          onClick={onApprove}
          className="rounded-2xl border border-gray-200 px-4 py-3 text-sm font-semibold text-navy hover:bg-gray-50 transition-colors"
        >
          Approve appointment
        </button>

        <button
          onClick={onReschedule}
          className="rounded-2xl border border-gray-200 px-4 py-3 text-sm font-semibold text-navy hover:bg-gray-50 transition-colors"
        >
          Reschedule visit
        </button>

        <button
          onClick={onMessagePatient}
          className="rounded-2xl border border-gray-200 px-4 py-3 text-sm font-semibold text-navy hover:bg-gray-50 transition-colors"
        >
          Message patient
        </button>

        <button
          onClick={onNotifyAdmin}
          className="rounded-2xl border border-gray-200 px-4 py-3 text-sm font-semibold text-navy hover:bg-gray-50 transition-colors"
        >
          Notify admin
        </button>
      </div>
    </div>
  );
}