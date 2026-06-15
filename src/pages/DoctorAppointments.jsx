import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import DoctorLayout from '../components/doctor/DoctorLayout';
import StatusBadge from '../components/doctor/StatusBadge';
import { useDoctorPortal } from '../context/DoctorPortalContext';

export default function DoctorAppointments() {
  const { appointments } = useDoctorPortal();
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    return appointments.filter((item) => {
      const byFilter = filter === 'all' || item.status === filter;
      const q = search.toLowerCase();
      const bySearch =
        item.patientName.toLowerCase().includes(q) ||
        item.reason.toLowerCase().includes(q) ||
        item.visitType.toLowerCase().includes(q);

      return byFilter && bySearch;
    });
  }, [appointments, filter, search]);

  return (
    <DoctorLayout
      title="Appointments"
      subtitle="Approve, reschedule, review, and complete visits from one operational queue."
    >
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-5">
        <div className="flex flex-col xl:flex-row xl:items-center gap-3 mb-5">
          <div className="flex-1 relative">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textmuted"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>

            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search patient, complaint, or visit type…"
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            {['all', 'pending', 'approved', 'rescheduled', 'completed'].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wide ${
                  filter === item
                    ? 'bg-teal text-white'
                    : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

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
              {filtered.map((item) => (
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
                        to={`/doctor/appointments/${item.id}`}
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
      </div>
    </DoctorLayout>
  );
}