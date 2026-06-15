import React from 'react';

export default function PatientSummaryCard({ appointment }) {
  if (!appointment) return null;

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-2xl bg-teal-pale text-teal flex items-center justify-center font-display font-bold text-lg">
          {appointment.patientName[0]}
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-navy">{appointment.patientName}</h2>
          <p className="text-sm text-textmuted">
            {appointment.age} years · {appointment.gender}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-3">
        <div className="rounded-2xl bg-offwhite p-3">
          <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">Patient ID</div>
          <div className="font-medium text-navy">{appointment.patientId}</div>
        </div>

        <div className="rounded-2xl bg-offwhite p-3">
          <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">Allergies</div>
          <div className="font-medium text-navy">
            {appointment.allergies.length ? appointment.allergies.join(', ') : 'No known allergies'}
          </div>
        </div>

        <div className="rounded-2xl bg-offwhite p-3">
          <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">Conditions</div>
          <div className="font-medium text-navy">{appointment.conditions.join(', ')}</div>
        </div>

        <div className="rounded-2xl bg-offwhite p-3">
          <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">Current medications</div>
          <div className="font-medium text-navy">{appointment.medications.join(', ')}</div>
        </div>

        <div className="rounded-2xl bg-offwhite p-3">
          <div className="text-[0.68rem] uppercase tracking-wider text-textmuted mb-1">Last visit</div>
          <div className="font-medium text-navy">{appointment.lastVisit}</div>
        </div>
      </div>
    </div>
  );
}