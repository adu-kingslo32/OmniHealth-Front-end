import React, { useMemo, useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';

const STATUS_STYLES = {
  healthy: 'bg-green-50 text-green-700 border-green-200',
  watch: 'bg-amber-50 text-amber-700 border-amber-200',
  risk: 'bg-rose-50 text-rose-700 border-rose-200',
};

const INITIAL_DEPARTMENTS = [
  {
    id: 'DEP-001',
    name: 'Outpatient',
    head: 'Dr. Mireille Akoa',
    doctors: 18,
    nurses: 26,
    patientsToday: 134,
    appointments: 92,
    status: 'healthy',
    note: 'Stable outpatient flow with strong booking completion.',
    rooms: 11,
  },
  {
    id: 'DEP-002',
    name: 'Laboratory',
    head: 'Dr. Pascal Ndzi',
    doctors: 9,
    nurses: 11,
    patientsToday: 57,
    appointments: 18,
    status: 'watch',
    note: 'High activity but report turnaround needs review.',
    rooms: 6,
  },
  {
    id: 'DEP-003',
    name: 'Pharmacy',
    head: 'Mrs. Clarisse Neba',
    doctors: 6,
    nurses: 14,
    patientsToday: 76,
    appointments: 0,
    status: 'healthy',
    note: 'Prescription fulfillment is performing well.',
    rooms: 4,
  },
  {
    id: 'DEP-004',
    name: 'Radiology',
    head: 'Dr. Kenneth Muna',
    doctors: 5,
    nurses: 8,
    patientsToday: 28,
    appointments: 11,
    status: 'watch',
    note: 'Throughput is good, but equipment allocation is tight.',
    rooms: 3,
  },
  {
    id: 'DEP-005',
    name: 'Maternity',
    head: 'Dr. Esther Ngalim',
    doctors: 11,
    nurses: 21,
    patientsToday: 41,
    appointments: 16,
    status: 'risk',
    note: 'Staff scheduling gaps are affecting response time.',
    rooms: 8,
  },
  {
    id: 'DEP-006',
    name: 'Emergency',
    head: 'Dr. Paul Teke',
    doctors: 13,
    nurses: 19,
    patientsToday: 63,
    appointments: 9,
    status: 'watch',
    note: 'Emergency intake is rising and bed turnover is slower than target.',
    rooms: 9,
  },
];

function downloadCSV(filename, rows) {
  const escape = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
  const csv = rows.map((row) => row.map(escape).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function StatCard({ label, value, note, accent }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className={`absolute inset-x-0 top-0 h-1 ${accent}`} />
      <div className="text-[0.78rem] font-medium text-textmuted">{label}</div>
      <div className="mt-2 font-display text-3xl font-bold text-navy">{value}</div>
      <div className="mt-2 text-xs text-textmuted">{note}</div>
    </div>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-offwhite p-4">
      <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted">{label}</div>
      <div className="mt-1.5 text-sm font-semibold text-navy">{value}</div>
    </div>
  );
}

function DepartmentModal({
  open,
  department,
  note,
  onNoteChange,
  onClose,
  onSaveNote,
  onMarkHealthy,
  onMarkWatch,
  onMarkRisk,
  onApproveDoctors,
  onOpenAppointments,
  onOpenFrontDesk,
}) {
  if (!open || !department) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-2xl overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-gray-100 bg-white/95 px-6 py-5 backdrop-blur">
          <div>
            <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal">
              Department Overview
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">{department.name}</h2>
            <p className="mt-1 text-sm text-textmuted">{department.head}</p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="flex flex-wrap gap-3">
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[department.status]}`}>
              {department.status}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <InfoBlock label="Doctors" value={department.doctors} />
            <InfoBlock label="Nurses" value={department.nurses} />
            <InfoBlock label="Rooms" value={department.rooms} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <InfoBlock label="Patients Today" value={department.patientsToday} />
            <InfoBlock label="Appointments" value={department.appointments} />
          </div>

          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-5 py-4">
              <h3 className="font-display text-lg font-bold text-navy">Department Note</h3>
            </div>
            <div className="p-5">
              <textarea
                value={note}
                onChange={(e) => onNoteChange(e.target.value)}
                rows={5}
                className="w-full resize-none rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
                placeholder="Add or update an admin note..."
              />
              <button
                onClick={onSaveNote}
                className="mt-3 rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                Save Note
              </button>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <button
              onClick={onMarkHealthy}
              className="rounded-2xl bg-green-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              Mark Healthy
            </button>
            <button
              onClick={onMarkWatch}
              className="rounded-2xl bg-amber-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
            >
              Mark Watch
            </button>
            <button
              onClick={onMarkRisk}
              className="rounded-2xl bg-rose-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-rose-600"
            >
              Mark Risk
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <button
              onClick={onApproveDoctors}
              className="rounded-2xl border border-gray-200 py-3 text-sm font-semibold text-navy transition-colors hover:bg-offwhite"
            >
              Approve Doctors
            </button>
            <button
              onClick={onOpenAppointments}
              className="rounded-2xl border border-gray-200 py-3 text-sm font-semibold text-navy transition-colors hover:bg-offwhite"
            >
              Open Appointments
            </button>
            <button
              onClick={onOpenFrontDesk}
              className="rounded-2xl border border-gray-200 py-3 text-sm font-semibold text-navy transition-colors hover:bg-offwhite"
            >
              Front Desk Payments
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Toast({ message }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl bg-navy px-4 py-3 text-sm text-white shadow-2xl">
      <span className="h-2 w-2 rounded-full bg-teal" />
      <span>{message}</span>
    </div>
  );
}

export default function TenantDepartmentsPage() {
  const [departments, setDepartments] = useState(INITIAL_DEPARTMENTS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [note, setNote] = useState('');
  const [toast, setToast] = useState('');

  const totals = useMemo(() => {
    return {
      all: departments.length,
      healthy: departments.filter((item) => item.status === 'healthy').length,
      watch: departments.filter((item) => item.status === 'watch').length,
      risk: departments.filter((item) => item.status === 'risk').length,
      patients: departments.reduce((sum, item) => sum + item.patientsToday, 0),
      appointments: departments.reduce((sum, item) => sum + item.appointments, 0),
    };
  }, [departments]);

  const filteredDepartments = useMemo(() => {
    const q = search.trim().toLowerCase();

    return departments.filter((item) => {
      const matchesSearch =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.head.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q) ||
        item.note.toLowerCase().includes(q);

      const matchesStatus = statusFilter === 'all' ? true : item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [departments, search, statusFilter]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      setToast('');
    }, 2500);
  };

  const openDepartment = (department) => {
    setSelectedDepartment(department);
    setNote(department.note || '');
  };

  const updateDepartment = (id, updater) => {
    setDepartments((prev) => {
      const updated = prev.map((item) => (item.id === id ? updater(item) : item));
      const nextSelected = updated.find((item) => item.id === selectedDepartment?.id);
      if (nextSelected) {
        setSelectedDepartment(nextSelected);
        setNote(nextSelected.note || '');
      }
      return updated;
    });
  };

  const exportDepartments = () => {
    downloadCSV('tenant-departments.csv', [
      ['ID', 'Department', 'Head', 'Doctors', 'Nurses', 'Rooms', 'Patients Today', 'Appointments', 'Status', 'Note'],
      ...filteredDepartments.map((item) => [
        item.id,
        item.name,
        item.head,
        item.doctors,
        item.nurses,
        item.rooms,
        item.patientsToday,
        item.appointments,
        item.status,
        item.note,
      ]),
    ]);
    showToast('Departments exported successfully.');
  };

  return (
    <DashboardLayout
      title="Departments"
      subtitle="Monitor department performance, staffing pressure, patient flow, and hospital operations"
    >
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-6">
          <StatCard label="Departments" value={totals.all} note="Total operational units" accent="bg-blue-500" />
          <StatCard label="Healthy" value={totals.healthy} note="Stable departments" accent="bg-green-500" />
          <StatCard label="Watch" value={totals.watch} note="Need closer monitoring" accent="bg-amber-500" />
          <StatCard label="Risk" value={totals.risk} note="Require immediate review" accent="bg-rose-500" />
          <StatCard label="Patients Today" value={totals.patients} note="Combined department load" accent="bg-cyan-500" />
          <StatCard label="Appointments" value={totals.appointments} note="Scheduled department visits" accent="bg-teal" />
        </div>

        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-navy">Department Performance</h3>
              <p className="mt-1 text-sm text-textmuted">
                Review department workload, open a detail panel, export data, and update operational notes.
              </p>
            </div>

            <button
              onClick={exportDepartments}
              className="rounded-xl bg-navy px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
            >
              Export Departments
            </button>
          </div>

          <div className="grid gap-3 border-b border-gray-100 px-5 py-4 lg:grid-cols-[1fr_auto_auto]">
            <div className="relative">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-textmuted"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search department, head, note, or status..."
                className="w-full rounded-xl border border-gray-200 bg-offwhite py-3 pl-9 pr-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal"
            >
              <option value="all">All Status</option>
              <option value="healthy">Healthy</option>
              <option value="watch">Watch</option>
              <option value="risk">Risk</option>
            </select>

            <button
              onClick={() => {
                setSearch('');
                setStatusFilter('all');
              }}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-offwhite"
            >
              Reset
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px]">
              <thead>
                <tr className="border-b border-gray-100 bg-offwhite/70">
                  {['Department', 'Head', 'Doctors', 'Nurses', 'Patients Today', 'Appointments', 'Status', ''].map((header) => (
                    <th
                      key={header}
                      className="px-4 py-3 text-left text-[0.72rem] font-semibold uppercase tracking-[0.05em] text-textmuted"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredDepartments.map((item) => (
                  <tr
                    key={item.id}
                    className="cursor-pointer border-b border-gray-50 transition-colors hover:bg-teal-pale/30"
                    onClick={() => openDepartment(item)}
                  >
                    <td className="px-4 py-4">
                      <div className="text-sm font-semibold text-navy">{item.name}</div>
                      <div className="mt-1 truncate text-xs text-textmuted">{item.note}</div>
                    </td>
                    <td className="px-4 py-4 text-sm text-textmuted">{item.head}</td>
                    <td className="px-4 py-4 text-sm text-navy">{item.doctors}</td>
                    <td className="px-4 py-4 text-sm text-navy">{item.nurses}</td>
                    <td className="px-4 py-4 text-sm text-textmuted">{item.patientsToday}</td>
                    <td className="px-4 py-4 text-sm text-textmuted">{item.appointments}</td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[item.status]}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openDepartment(item);
                        }}
                        className="rounded-lg p-1 transition-colors hover:bg-white"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="h-4 w-4 text-textmuted"
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredDepartments.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-16 text-center">
                      <div className="font-display text-lg font-bold text-navy">No departments found</div>
                      <p className="mt-2 text-sm text-textmuted">
                        Try adjusting the search term or status filter.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <DepartmentModal
        open={!!selectedDepartment}
        department={selectedDepartment}
        note={note}
        onNoteChange={setNote}
        onClose={() => setSelectedDepartment(null)}
        onSaveNote={() => {
          if (!selectedDepartment) return;
          updateDepartment(selectedDepartment.id, (department) => ({
            ...department,
            note: note.trim() || department.note,
          }));
          showToast(`${selectedDepartment.name} note updated.`);
        }}
        onMarkHealthy={() => {
          if (!selectedDepartment) return;
          updateDepartment(selectedDepartment.id, (department) => ({
            ...department,
            status: 'healthy',
          }));
          showToast(`${selectedDepartment.name} marked healthy.`);
        }}
        onMarkWatch={() => {
          if (!selectedDepartment) return;
          updateDepartment(selectedDepartment.id, (department) => ({
            ...department,
            status: 'watch',
          }));
          showToast(`${selectedDepartment.name} marked watch.`);
        }}
        onMarkRisk={() => {
          if (!selectedDepartment) return;
          updateDepartment(selectedDepartment.id, (department) => ({
            ...department,
            status: 'risk',
          }));
          showToast(`${selectedDepartment.name} marked risk.`);
        }}
        onApproveDoctors={() => {
          if (!selectedDepartment) return;
          showToast(`Doctor approvals opened for ${selectedDepartment.name}.`);
        }}
        onOpenAppointments={() => {
          if (!selectedDepartment) return;
          showToast(`Appointments opened for ${selectedDepartment.name}.`);
        }}
        onOpenFrontDesk={() => {
          if (!selectedDepartment) return;
          showToast(`Front desk payments opened for ${selectedDepartment.name}.`);
        }}
      />

      <Toast message={toast} />
    </DashboardLayout>
  );
}