import React from 'react';
import DoctorLayout from '../components/doctor/DoctorLayout';
import StatusBadge from '../components/doctor/StatusBadge';
import { useDoctorPortal } from '../context/DoctorPortalContext';

export default function DoctorSchedule() {
  const { appointments } = useDoctorPortal();

  return (
    <DoctorLayout
      title="My Schedule"
      subtitle="Review your day, switch between upcoming visits, and keep track of rescheduled or completed sessions."
    >
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-5">
          <div className="flex gap-2 flex-wrap">
            {['Today', 'This Week', 'Pending', 'Completed'].map((item, index) => (
              <button
                key={item}
                className={`rounded-xl px-4 py-2 text-sm font-semibold ${
                  index === 0
                    ? 'bg-teal text-white'
                    : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="text-sm text-textmuted">Thursday · June 11, 2026</div>
        </div>

        <div className="space-y-4">
          {appointments.map((item) => (
            <div
              key={item.id}
              className="grid lg:grid-cols-[96px_1fr_220px] gap-4 rounded-2xl border border-gray-100 p-4"
            >
              <div className="rounded-2xl bg-offwhite p-3 text-center">
                <div className="font-display text-2xl font-bold text-navy">{item.time}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-textmuted">
                  {item.duration}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-navy">{item.patientName}</h3>
                  <StatusBadge value={item.status} />
                </div>
                <p className="mt-2 text-sm text-textmuted">
                  {item.visitType} · {item.reason}
                </p>
                <p className="mt-1 text-sm text-textmuted">
                  {item.room} · Last visit: {item.lastVisit}
                </p>
              </div>

              <div className="flex flex-col gap-2">
                <button className="rounded-xl bg-teal px-4 py-2 text-sm font-semibold text-white hover:bg-teal-dark">
                  Open consultation
                </button>
                <button className="rounded-xl border border-gray-200 px-4 py-2 text-sm font-semibold text-navy hover:bg-gray-50">
                  Reschedule
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DoctorLayout>
  );
}