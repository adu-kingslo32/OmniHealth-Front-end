import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export default function AppointmentTable({ appointments = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-offwhite border-b border-gray-100 text-left text-[0.7rem] uppercase tracking-[0.14em] text-textmuted">
            <th className="px-4 py-3">Time</th>
            <th className="px-4 py-3">Patient</th>
            <th className="px-4 py-3">Visit</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Priority</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>

        <tbody>
          {appointments.map((item) => (
            <tr key={item.id} className="border-b border-gray-100 last:border-0">
              <td className="px-4 py-4 font-semibold text-navy">{item.time}</td>
              <td className="px-4 py-4">
                <div className="font-medium text-navy">{item.patientName}</div>
                <div className="text-xs text-textmuted">{item.patientId}</div>
              </td>
              <td className="px-4 py-4 text-textmuted">
                {item.visitType} · {item.reason}
              </td>
              <td className="px-4 py-4">
                <StatusBadge value={item.status} />
              </td>
              <td className="px-4 py-4">
                <StatusBadge value={item.priority} />
              </td>
              <td className="px-4 py-4">
                <div className="flex gap-2 flex-wrap">
                  <button className="rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-navy hover:bg-gray-50">
                    Approve
                  </button>
                  <button className="rounded-xl border border-gray-200 px-3 py-2 text-xs font-semibold text-navy hover:bg-gray-50">
                    Reschedule
                  </button>
                  <Link
                    to={`/tenant/doctor/appointments/${item.id}`}
                    className="rounded-xl bg-teal px-3 py-2 text-xs font-semibold text-white no-underline hover:bg-teal-dark"
                  >
                    Open
                  </Link>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}