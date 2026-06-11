import React, { useMemo, useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';

const INITIAL_APPOINTMENTS = [
  {
    id: 'APT-001',
    patient: 'Samuel Bah',
    initials: 'SB',
    phone: '+237 677 120 441',
    doctor: 'Dr. Emmanuel Fru',
    department: 'Cardiology',
    datetime: '2026-06-11 09:00',
    status: 'confirmed',
    payment: 'pending',
    colorFrom: '#1458B8',
    colorTo: '#3A8FD6',
  },
  {
    id: 'APT-002',
    patient: 'Fadimatou Musa',
    initials: 'FM',
    phone: '+237 655 300 901',
    doctor: 'Dr. Grace Ngwa',
    department: 'Neurology',
    datetime: '2026-06-11 10:30',
    status: 'pending',
    payment: 'unpaid',
    colorFrom: '#0FA89B',
    colorTo: '#00C9B8',
  },
  {
    id: 'APT-003',
    patient: 'Peter Tanyi',
    initials: 'PT',
    phone: '+237 690 110 555',
    doctor: 'Dr. Victor Che',
    department: 'Pediatrics',
    datetime: '2026-06-11 11:00',
    status: 'confirmed',
    payment: 'paid',
    colorFrom: '#6C3FC5',
    colorTo: '#9B6ED4',
  },
  {
    id: 'APT-004',
    patient: 'Alice Nkemdi',
    initials: 'AN',
    phone: '+237 681 220 700',
    doctor: 'Dr. Beatrice Nji',
    department: 'General Medicine',
    datetime: '2026-06-11 13:30',
    status: 'completed',
    payment: 'paid',
    colorFrom: '#FF6B35',
    colorTo: '#FFB547',
  },
  {
    id: 'APT-005',
    patient: 'John Mbah',
    initials: 'JM',
    phone: '+237 674 888 120',
    doctor: 'Dr. Emmanuel Fru',
    department: 'Cardiology',
    datetime: '2026-06-11 14:00',
    status: 'cancelled',
    payment: 'refunded',
    colorFrom: '#18A76A',
    colorTo: '#44D98A',
  },
  {
    id: 'APT-006',
    patient: 'Mary Tah',
    initials: 'MT',
    phone: '+237 699 431 120',
    doctor: 'Dr. Grace Ngwa',
    department: 'Neurology',
    datetime: '2026-06-11 15:00',
    status: 'pending',
    payment: 'unpaid',
    colorFrom: '#E53E3E',
    colorTo: '#FC8181',
  },
  {
    id: 'APT-007',
    patient: 'Charles Nfor',
    initials: 'CN',
    phone: '+237 652 001 318',
    doctor: 'Dr. Victor Che',
    department: 'Pediatrics',
    datetime: '2026-06-12 09:00',
    status: 'confirmed',
    payment: 'paid',
    colorFrom: '#1458B8',
    colorTo: '#3A8FD6',
  },
  {
    id: 'APT-008',
    patient: 'Esther Waindu',
    initials: 'EW',
    phone: '+237 682 412 732',
    doctor: 'Dr. Beatrice Nji',
    department: 'General Medicine',
    datetime: '2026-06-12 11:00',
    status: 'pending',
    payment: 'pending',
    colorFrom: '#0FA89B',
    colorTo: '#00C9B8',
  },
];

const STATUS_STYLES = {
  confirmed: 'bg-green-50 text-green-700 border-green-200',
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  completed: 'bg-teal-50 text-teal-700 border-teal-200',
  cancelled: 'bg-rose-50 text-rose-700 border-rose-200',
};

const PAYMENT_STYLES = {
  paid: 'bg-green-50 text-green-700 border-green-200',
  pending: 'bg-blue-50 text-blue-700 border-blue-200',
  unpaid: 'bg-amber-50 text-amber-700 border-amber-200',
  refunded: 'bg-rose-50 text-rose-700 border-rose-200',
};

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

function formatDateTime(value) {
  const [date, time] = value.split(' ');
  return `${date} · ${time}`;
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

function AppointmentModal({ open, form, onChange, onClose, onSave }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/55 px-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-navy">New Appointment</h3>
            <p className="mt-1 text-sm text-textmuted">
              Schedule a patient visit for this hospital tenant portal.
            </p>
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

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Patient Name</span>
            <input
              value={form.patient}
              onChange={(e) => onChange('patient', e.target.value)}
              placeholder="Full name"
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Phone</span>
            <input
              value={form.phone}
              onChange={(e) => onChange('phone', e.target.value)}
              placeholder="+237 6XX XXX XXX"
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Department</span>
            <select
              value={form.department}
              onChange={(e) => onChange('department', e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            >
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Pediatrics</option>
              <option>General Medicine</option>
              <option>Maternity</option>
              <option>Orthopedics</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Doctor</span>
            <select
              value={form.doctor}
              onChange={(e) => onChange('doctor', e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            >
              <option>Dr. Emmanuel Fru</option>
              <option>Dr. Grace Ngwa</option>
              <option>Dr. Victor Che</option>
              <option>Dr. Beatrice Nji</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Date</span>
            <input
              type="date"
              value={form.date}
              onChange={(e) => onChange('date', e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Time</span>
            <input
              type="time"
              value={form.time}
              onChange={(e) => onChange('time', e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-medium text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
          >
            Save Appointment
          </button>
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

export default function TenantAppointmentsPage() {
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [toast, setToast] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    patient: '',
    phone: '',
    department: 'Cardiology',
    doctor: 'Dr. Emmanuel Fru',
    date: '2026-06-11',
    time: '09:00',
  });

  const totals = useMemo(() => {
    return {
      all: appointments.length,
      confirmed: appointments.filter((item) => item.status === 'confirmed').length,
      pending: appointments.filter((item) => item.status === 'pending').length,
      completed: appointments.filter((item) => item.status === 'completed').length,
      cancelled: appointments.filter((item) => item.status === 'cancelled').length,
    };
  }, [appointments]);

  const filteredAppointments = useMemo(() => {
    const q = search.trim().toLowerCase();

    return appointments.filter((item) => {
      const matchesSearch =
        q.length === 0 ||
        item.patient.toLowerCase().includes(q) ||
        item.doctor.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q);

      const matchesStatus = statusFilter === 'all' ? true : item.status === statusFilter;
      const matchesDepartment = departmentFilter === 'all' ? true : item.department === departmentFilter;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [appointments, search, statusFilter, departmentFilter]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      setToast('');
    }, 2500);
  };

  const updateForm = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const exportAppointments = () => {
    downloadCSV('tenant-appointments.csv', [
      ['ID', 'Patient', 'Phone', 'Doctor', 'Department', 'Date Time', 'Status', 'Payment'],
      ...filteredAppointments.map((item) => [
        item.id,
        item.patient,
        item.phone,
        item.doctor,
        item.department,
        item.datetime,
        item.status,
        item.payment,
      ]),
    ]);
    showToast('Appointments exported successfully.');
  };

  const markStatus = (id, status) => {
    setAppointments((prev) => prev.map((item) => (item.id === id ? { ...item, status } : item)));
    showToast(`Appointment ${id} updated to ${status}.`);
  };

  const addAppointment = () => {
    if (!form.patient.trim()) {
      showToast('Please enter patient name.');
      return;
    }

    const initials = form.patient
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const nextItem = {
      id: `APT-${String(appointments.length + 1).padStart(3, '0')}`,
      patient: form.patient.trim(),
      initials,
      phone: form.phone || 'N/A',
      doctor: form.doctor,
      department: form.department,
      datetime: `${form.date} ${form.time}`,
      status: 'pending',
      payment: 'pending',
      colorFrom: '#1458B8',
      colorTo: '#3A8FD6',
    };

    setAppointments((prev) => [nextItem, ...prev]);
    setShowModal(false);
    setForm({
      patient: '',
      phone: '',
      department: 'Cardiology',
      doctor: 'Dr. Emmanuel Fru',
      date: '2026-06-11',
      time: '09:00',
    });
    showToast('New appointment created successfully.');
  };

  return (
    <DashboardLayout
      title="Appointments"
      subtitle="Manage hospital bookings, visit status, patient scheduling, and front desk appointment flow"
    >
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-5">
          <StatCard label="All Appointments" value={totals.all} note="Total tenant bookings" accent="bg-blue-500" />
          <StatCard label="Confirmed" value={totals.confirmed} note="Ready for consultation" accent="bg-green-500" />
          <StatCard label="Pending" value={totals.pending} note="Waiting for review" accent="bg-amber-500" />
          <StatCard label="Completed" value={totals.completed} note="Visits already handled" accent="bg-teal" />
          <StatCard label="Cancelled" value={totals.cancelled} note="Closed or removed" accent="bg-rose-500" />
        </div>

        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-navy">Appointment Management</h3>
              <p className="mt-1 text-sm text-textmuted">
                Filter bookings, review statuses, export data, and create new appointments.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={exportAppointments}
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
              >
                Export
              </button>
              <button
                onClick={() => setShowModal(true)}
                className="rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
              >
                New Appointment
              </button>
            </div>
          </div>

          <div className="grid gap-3 border-b border-gray-100 px-5 py-4 lg:grid-cols-[1fr_auto_auto_auto]">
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
                placeholder="Search patient, doctor, department, or status..."
                className="w-full rounded-xl border border-gray-200 bg-offwhite py-3 pl-9 pr-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal"
            >
              <option value="all">All Status</option>
              <option value="confirmed">Confirmed</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>

            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal"
            >
              <option value="all">All Departments</option>
              <option value="Cardiology">Cardiology</option>
              <option value="Neurology">Neurology</option>
              <option value="Pediatrics">Pediatrics</option>
              <option value="General Medicine">General Medicine</option>
            </select>

            <button
              onClick={() => {
                setSearch('');
                setStatusFilter('all');
                setDepartmentFilter('all');
              }}
              className="rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-navy transition-colors hover:bg-offwhite"
            >
              Reset
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px]">
              <thead>
                <tr className="bg-offwhite/70 border-b border-gray-100">
                  {['Patient', 'Doctor', 'Department', 'Date & Time', 'Status', 'Payment', 'Actions'].map((header) => (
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
                {filteredAppointments.map((item) => (
                  <tr key={item.id} className="border-b border-gray-50 transition-colors hover:bg-teal-pale/30">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white"
                          style={{
                            background: `linear-gradient(135deg, ${item.colorFrom}, ${item.colorTo})`,
                          }}
                        >
                          {item.initials}
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-navy">{item.patient}</div>
                          <div className="text-xs text-textmuted">
                            {item.id} · {item.phone}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-textmuted">{item.doctor}</td>
                    <td className="px-4 py-4 text-sm text-navy">{item.department}</td>
                    <td className="px-4 py-4 text-sm text-textmuted">{formatDateTime(item.datetime)}</td>

                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[item.status]}`}>
                        {item.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${PAYMENT_STYLES[item.payment]}`}>
                        {item.payment}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-2">
                        {item.status === 'pending' && (
                          <button
                            onClick={() => markStatus(item.id, 'confirmed')}
                            className="rounded-lg border border-green-200 px-3 py-1.5 text-xs font-medium text-green-700 transition-colors hover:bg-green-50"
                          >
                            Confirm
                          </button>
                        )}
                        {item.status !== 'completed' && item.status !== 'cancelled' && (
                          <button
                            onClick={() => markStatus(item.id, 'completed')}
                            className="rounded-lg border border-teal-200 px-3 py-1.5 text-xs font-medium text-teal-700 transition-colors hover:bg-teal-50"
                          >
                            Complete
                          </button>
                        )}
                        {item.status !== 'cancelled' && (
                          <button
                            onClick={() => markStatus(item.id, 'cancelled')}
                            className="rounded-lg border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-50"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredAppointments.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-16 text-center">
                      <div className="font-display text-lg font-bold text-navy">No appointments found</div>
                      <p className="mt-2 text-sm text-textmuted">
                        Try changing the filters or search input.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AppointmentModal
        open={showModal}
        form={form}
        onChange={updateForm}
        onClose={() => setShowModal(false)}
        onSave={addAppointment}
      />

      <Toast message={toast} />
    </DashboardLayout>
  );
}