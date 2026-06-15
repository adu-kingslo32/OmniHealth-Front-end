import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../components/DashboardLayout';

const KPI_CARDS = [
  {
    id: 'appointments',
    label: 'Total Appointments',
    value: 248,
    note: '12.5% more than last month',
    tone: 'blue',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: 'patients',
    label: 'Patients Today',
    value: 34,
    note: '8 more than yesterday',
    tone: 'teal',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
      </svg>
    ),
  },
  {
    id: 'doctors',
    label: 'Doctors On Duty',
    value: 12,
    note: '3 currently on break',
    tone: 'green',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    id: 'approvals',
    label: 'Pending Approvals',
    value: 7,
    note: '2 marked urgent today',
    tone: 'orange',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
        <path d="M9 12l2 2 4-4" />
        <path d="M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9z" />
      </svg>
    ),
  },
];

const APPOINTMENTS = [
  {
    id: 'A001',
    patient: 'Samuel Bah',
    initials: 'SB',
    doctor: 'Dr. Emmanuel Fru',
    department: 'Cardiology',
    datetime: 'Today, 09:00 AM',
    status: 'confirmed',
    colorFrom: '#1458B8',
    colorTo: '#3A8FD6',
  },
  {
    id: 'A002',
    patient: 'Fadimatou Musa',
    initials: 'FM',
    doctor: 'Dr. Grace Ngwa',
    department: 'Neurology',
    datetime: 'Today, 10:30 AM',
    status: 'pending',
    colorFrom: '#0FA89B',
    colorTo: '#00C9B8',
  },
  {
    id: 'A003',
    patient: 'Peter Tanyi',
    initials: 'PT',
    doctor: 'Dr. Victor Che',
    department: 'Pediatrics',
    datetime: 'Today, 11:00 AM',
    status: 'confirmed',
    colorFrom: '#6C3FC5',
    colorTo: '#9B6ED4',
  },
  {
    id: 'A004',
    patient: 'Alice Nkemdi',
    initials: 'AN',
    doctor: 'Dr. Beatrice Nji',
    department: 'General Medicine',
    datetime: 'Today, 01:30 PM',
    status: 'completed',
    colorFrom: '#FF6B35',
    colorTo: '#FFB547',
  },
  {
    id: 'A005',
    patient: 'John Mbah',
    initials: 'JM',
    doctor: 'Dr. Emmanuel Fru',
    department: 'Cardiology',
    datetime: 'Today, 02:00 PM',
    status: 'cancelled',
    colorFrom: '#18A76A',
    colorTo: '#44D98A',
  },
  {
    id: 'A006',
    patient: 'Mary Tah',
    initials: 'MT',
    doctor: 'Dr. Grace Ngwa',
    department: 'Neurology',
    datetime: 'Today, 03:00 PM',
    status: 'pending',
    colorFrom: '#E53E3E',
    colorTo: '#FC8181',
  },
  {
    id: 'A007',
    patient: 'Charles Nfor',
    initials: 'CN',
    doctor: 'Dr. Victor Che',
    department: 'Pediatrics',
    datetime: 'Tomorrow, 09:00 AM',
    status: 'confirmed',
    colorFrom: '#1458B8',
    colorTo: '#3A8FD6',
  },
  {
    id: 'A008',
    patient: 'Esther Waindu',
    initials: 'EW',
    doctor: 'Dr. Beatrice Nji',
    department: 'General Medicine',
    datetime: 'Tomorrow, 11:00 AM',
    status: 'pending',
    colorFrom: '#0FA89B',
    colorTo: '#00C9B8',
  },
];

const TODAY_SCHEDULE = [
  {
    id: 1,
    time: '09:00',
    period: 'AM',
    patient: 'Samuel Bah',
    details: 'Cardiology checkup · Room 204',
    doctor: 'Dr. Emmanuel Fru',
    color: 'bg-teal',
  },
  {
    id: 2,
    time: '10:30',
    period: 'AM',
    patient: 'Fadimatou Musa',
    details: 'MRI follow-up · Neurology ward',
    doctor: 'Dr. Grace Ngwa',
    color: 'bg-sky-500',
  },
  {
    id: 3,
    time: '01:30',
    period: 'PM',
    patient: 'Alice Nkemdi',
    details: 'General consultation · OPD 3',
    doctor: 'Dr. Beatrice Nji',
    color: 'bg-orange-500',
  },
];

const DOCTORS = [
  {
    id: 1,
    name: 'Dr. Emmanuel Fru',
    department: 'Cardiology',
    initials: 'EF',
    load: 85,
    status: 'online',
    colorFrom: '#1458B8',
    colorTo: '#3A8FD6',
  },
  {
    id: 2,
    name: 'Dr. Grace Ngwa',
    department: 'Neurology',
    initials: 'GN',
    load: 60,
    status: 'online',
    colorFrom: '#0FA89B',
    colorTo: '#00C9B8',
  },
  {
    id: 3,
    name: 'Dr. Victor Che',
    department: 'Pediatrics',
    initials: 'VC',
    load: 40,
    status: 'busy',
    colorFrom: '#6C3FC5',
    colorTo: '#9B6ED4',
  },
  {
    id: 4,
    name: 'Dr. Beatrice Nji',
    department: 'General Medicine',
    initials: 'BN',
    load: 92,
    status: 'online',
    colorFrom: '#FF6B35',
    colorTo: '#FFB547',
  },
  {
    id: 5,
    name: 'Dr. Samuel Lum',
    department: 'Orthopedics',
    initials: 'SL',
    load: 20,
    status: 'offline',
    colorFrom: '#18A76A',
    colorTo: '#44D98A',
  },
  {
    id: 6,
    name: 'Dr. Agnes Fon',
    department: 'Cardiology',
    initials: 'AF',
    load: 55,
    status: 'online',
    colorFrom: '#E53E3E',
    colorTo: '#FC8181',
  },
];

const INITIAL_MESSAGES = [
  {
    id: 1,
    sender: 'Dr. Emmanuel Fru · 9:14 AM',
    text: 'The patient in Room 204 needs a bed reassignment. Can you handle it?',
    type: 'incoming',
    tab: 'doctors',
  },
  {
    id: 2,
    sender: '',
    text: 'Sure, I will reassign right away. Anything else needed?',
    type: 'outgoing',
    tab: 'doctors',
  },
  {
    id: 3,
    sender: 'Dr. Grace Ngwa · 10:01 AM',
    text: 'Please reschedule Mr. Bah from 2 PM to 4 PM because of an equipment issue.',
    type: 'incoming',
    tab: 'doctors',
  },
  {
    id: 4,
    sender: '',
    text: 'Done. Mr. Bah has been notified at the front desk.',
    type: 'outgoing',
    tab: 'doctors',
  },
  {
    id: 5,
    sender: 'Patient Desk · 11:10 AM',
    text: 'Two walk-in patients arrived for maternity review and need triage direction.',
    type: 'incoming',
    tab: 'patients',
  },
];

const STATUS_META = {
  confirmed: {
    label: 'Confirmed',
    className: 'bg-green-50 text-green-700 border-green-200',
  },
  pending: {
    label: 'Pending',
    className: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  cancelled: {
    label: 'Cancelled',
    className: 'bg-rose-50 text-rose-700 border-rose-200',
  },
  completed: {
    label: 'Completed',
    className: 'bg-teal-50 text-teal-700 border-teal-200',
  },
};

function toneStyles(tone) {
  const styles = {
    blue: {
      strip: 'from-blue-600 to-sky-500',
      iconBg: 'bg-blue-50 text-blue-700',
    },
    teal: {
      strip: 'from-teal to-cyan-400',
      iconBg: 'bg-teal-50 text-teal-700',
    },
    green: {
      strip: 'from-green-600 to-emerald-400',
      iconBg: 'bg-green-50 text-green-700',
    },
    orange: {
      strip: 'from-orange-500 to-amber-400',
      iconBg: 'bg-orange-50 text-orange-700',
    },
  };

  return styles[tone] || styles.blue;
}

function formatNumber(value) {
  return new Intl.NumberFormat().format(value);
}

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

function getCardRoute(id) {
  const routes = {
    appointments: '/tenant/admin/appointments',
    patients: '/tenant/admin/patients',
    doctors: '/tenant/admin/doctors',
    approvals: '/tenant/admin/reports',
  };

  return routes[id] || '/tenant/admin/dashboard';
}

function KpiCard({ item, onClick }) {
  const tone = toneStyles(item.tone);

  return (
    <button
      type="button"
      onClick={onClick}
      className="relative w-full overflow-hidden rounded-2xl border border-[#E2ECF8] bg-white p-5 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-teal/30"
    >
      <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tone.strip}`} />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[0.78rem] font-medium text-textmuted">{item.label}</p>
          <h3 className="mt-2 font-display text-3xl font-bold text-navy">{formatNumber(item.value)}</h3>
          <p className="mt-2 text-xs text-textmuted">{item.note}</p>
          <p className="mt-3 text-[0.72rem] font-semibold uppercase tracking-[0.08em] text-teal">
            Open section
          </p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone.iconBg}`}>{item.icon}</div>
      </div>
    </button>
  );
}

function PanelCard({ title, subtitle, action, children, className = '' }) {
  return (
    <section className={`overflow-hidden rounded-3xl border border-[#E2ECF8] bg-white shadow-sm ${className}`}>
      <div className="flex items-center justify-between gap-3 border-b border-[#E2ECF8] px-5 py-4">
        <div>
          <h3 className="font-display text-[1rem] font-bold text-navy">{title}</h3>
          {subtitle && <p className="mt-1 text-xs text-textmuted">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function AppointmentModal({ open, form, onClose, onChange, onSave }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/55 px-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-navy">New Appointment</h3>
            <p className="mt-1 text-sm text-textmuted">Schedule a new patient visit for this hospital portal.</p>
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
              className="w-full rounded-xl border border-[#D9E5F4] bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Phone</span>
            <input
              value={form.phone}
              onChange={(e) => onChange('phone', e.target.value)}
              placeholder="+237 6XX XXX XXX"
              className="w-full rounded-xl border border-[#D9E5F4] bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Department</span>
            <select
              value={form.department}
              onChange={(e) => onChange('department', e.target.value)}
              className="w-full rounded-xl border border-[#D9E5F4] bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            >
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Pediatrics</option>
              <option>General Medicine</option>
              <option>Orthopedics</option>
              <option>Maternity</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Doctor</span>
            <select
              value={form.doctor}
              onChange={(e) => onChange('doctor', e.target.value)}
              className="w-full rounded-xl border border-[#D9E5F4] bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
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
              className="w-full rounded-xl border border-[#D9E5F4] bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Time</span>
            <input
              type="time"
              value={form.time}
              onChange={(e) => onChange('time', e.target.value)}
              className="w-full rounded-xl border border-[#D9E5F4] bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>
        </div>

        <label className="mt-4 block">
          <span className="mb-1.5 block text-sm font-medium text-navy">Notes</span>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => onChange('notes', e.target.value)}
            placeholder="Any additional note for reception or triage..."
            className="w-full rounded-xl border border-[#D9E5F4] bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
          />
        </label>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-xl border border-[#D9E5F4] px-4 py-2.5 text-sm font-medium text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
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

export default function TenantAdminDashboard() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState(APPOINTMENTS);
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [activeChatTab, setActiveChatTab] = useState('doctors');
  const [chatInput, setChatInput] = useState('');
  const [toast, setToast] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    patient: '',
    phone: '',
    department: 'Cardiology',
    doctor: 'Dr. Emmanuel Fru',
    date: '2026-06-11',
    time: '09:00',
    notes: '',
  });

  const filteredAppointments = useMemo(() => {
    const q = search.trim().toLowerCase();

    return appointments.filter((item) => {
      const matchesStatus = statusFilter === 'all' ? true : item.status === statusFilter;
      const matchesDepartment = departmentFilter === 'all' ? true : item.department === departmentFilter;
      const matchesSearch =
        q.length === 0 ||
        item.patient.toLowerCase().includes(q) ||
        item.doctor.toLowerCase().includes(q);

      return matchesStatus && matchesDepartment && matchesSearch;
    });
  }, [appointments, statusFilter, departmentFilter, search]);

  const statusCounts = useMemo(() => {
    return appointments.reduce(
      (acc, item) => {
        acc[item.status] += 1;
        return acc;
      },
      { confirmed: 0, pending: 0, cancelled: 0, completed: 0 }
    );
  }, [appointments]);

  const chatMessages = useMemo(() => {
    return messages.filter((item) => item.tab === activeChatTab);
  }, [messages, activeChatTab]);

  const showToast = (message) => {
    setToast(message);
    window.clearTimeout(showToast.timer);
    showToast.timer = window.setTimeout(() => {
      setToast('');
    }, 2800);
  };

  const updateForm = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const exportAppointments = () => {
    downloadCSV('tenant-appointments.csv', [
      ['ID', 'Patient', 'Doctor', 'Department', 'Date Time', 'Status'],
      ...filteredAppointments.map((item) => [
        item.id,
        item.patient,
        item.doctor,
        item.department,
        item.datetime,
        item.status,
      ]),
    ]);
    showToast('Appointment data exported successfully.');
  };

  const approveAppointment = (id) => {
    setAppointments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: 'confirmed' } : item))
    );
    showToast(`Appointment ${id} approved.`);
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

    const newAppointment = {
      id: `A${Math.floor(100 + Math.random() * 900)}`,
      patient: form.patient.trim(),
      initials,
      doctor: form.doctor,
      department: form.department,
      datetime: `${form.date}, ${form.time}`,
      status: 'pending',
      colorFrom: '#1458B8',
      colorTo: '#3A8FD6',
    };

    setAppointments((prev) => [newAppointment, ...prev]);
    setShowModal(false);
    setForm({
      patient: '',
      phone: '',
      department: 'Cardiology',
      doctor: 'Dr. Emmanuel Fru',
      date: '2026-06-11',
      time: '09:00',
      notes: '',
    });
    showToast('Appointment scheduled successfully.');
  };

  const sendMessage = () => {
    const value = chatInput.trim();
    if (!value) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: '',
        text: value,
        type: 'outgoing',
        tab: activeChatTab,
      },
    ]);
    setChatInput('');
  };

  return (
    <DashboardLayout
      title="Good morning, Admin"
      subtitle="Hospital tenant operations dashboard for appointments, doctors, patients, and daily workflow"
    >
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-4">
          {KPI_CARDS.map((item) => (
            <KpiCard key={item.id} item={item} onClick={() => navigate(getCardRoute(item.id))} />
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="space-y-6">
            <PanelCard
              title="Appointment Management"
              subtitle="All scheduled appointments for today and upcoming visits"
              action={
                <div className="flex items-center gap-2">
                  <button
                    onClick={exportAppointments}
                    className="rounded-xl border border-[#D9E5F4] px-4 py-2 text-xs font-semibold text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
                  >
                    Export
                  </button>
                  <button
                    onClick={() => setShowModal(true)}
                    className="rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-dark"
                  >
                    New
                  </button>
                </div>
              }
            >
              <div className="flex flex-col gap-3 border-b border-[#E2ECF8] px-5 py-4 lg:flex-row lg:items-center">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-[#D9E5F4] bg-offwhite px-3 py-2.5 text-sm text-navy outline-none transition-all focus:border-teal"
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
                  className="rounded-xl border border-[#D9E5F4] bg-offwhite px-3 py-2.5 text-sm text-navy outline-none transition-all focus:border-teal"
                >
                  <option value="all">All Departments</option>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="General Medicine">General Medicine</option>
                </select>

                <div className="relative flex-1">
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
                    placeholder="Search by patient or doctor..."
                    className="w-full rounded-xl border border-[#D9E5F4] bg-offwhite py-2.5 pl-9 pr-3 text-sm text-navy outline-none transition-all focus:border-teal"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px]">
                  <thead>
                    <tr className="bg-[#F5F8FC]">
                      {['Patient', 'Doctor', 'Department', 'Date & Time', 'Status', 'Actions'].map((header) => (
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
                      <tr key={item.id} className="border-t border-[#EEF3FA] transition-colors hover:bg-[#F7FAFD]">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
                              style={{
                                background: `linear-gradient(135deg, ${item.colorFrom}, ${item.colorTo})`,
                              }}
                            >
                              {item.initials}
                            </div>
                            <div>
                              <div className="text-sm font-semibold text-navy">{item.patient}</div>
                              <div className="text-xs text-textmuted">{item.id}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-sm text-textmuted">{item.doctor}</td>
                        <td className="px-4 py-4 text-sm text-navy">{item.department}</td>
                        <td className="px-4 py-4 text-sm text-textmuted">{item.datetime}</td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${STATUS_META[item.status].className}`}
                          >
                            {STATUS_META[item.status].label}
                          </span>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex gap-2">
                            {item.status === 'pending' && (
                              <button
                                onClick={() => approveAppointment(item.id)}
                                className="rounded-lg border border-green-200 px-3 py-1.5 text-xs font-medium text-green-700 transition-colors hover:bg-green-50"
                              >
                                Approve
                              </button>
                            )}
                            <button
                              onClick={() => navigate('/tenant/admin/appointments')}
                              className="rounded-lg border border-[#D9E5F4] px-3 py-1.5 text-xs font-medium text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
                            >
                              View
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredAppointments.length === 0 && (
                      <tr>
                        <td colSpan={6} className="px-4 py-14 text-center">
                          <div className="mx-auto max-w-sm">
                            <div className="text-lg font-display font-bold text-navy">No appointments found</div>
                            <p className="mt-2 text-sm text-textmuted">
                              Adjust the filters or search term to view scheduled patient visits.
                            </p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-col gap-3 border-t border-[#E2ECF8] px-5 py-4 text-sm text-textmuted sm:flex-row sm:items-center sm:justify-between">
                <p>
                  Showing <span className="font-semibold text-navy">{filteredAppointments.length}</span> of{' '}
                  <span className="font-semibold text-navy">{appointments.length}</span> appointments
                </p>
                <div className="flex items-center gap-2">
                  {['‹', '1', '2', '3', '›'].map((item, index) => (
                    <button
                      key={`${item}-${index}`}
                      className={`flex h-8 w-8 items-center justify-center rounded-lg border text-xs font-medium transition-colors ${
                        item === '1'
                          ? 'border-teal bg-teal text-white'
                          : 'border-[#D9E5F4] text-textmuted hover:bg-offwhite hover:text-navy'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </PanelCard>

            <PanelCard
              title="Doctor Overview"
              subtitle="Status and patient load across active doctors in the hospital"
              action={
                <button
                  onClick={() => navigate('/tenant/admin/doctors', { state: { openCreateDoctor: true } })}
                  className="rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-dark"
                >
                  Add Doctor
                </button>
              }
            >
              <div className="divide-y divide-[#EEF3FA]">
                {DOCTORS.map((doctor) => {
                  const loadColor =
                    doctor.load >= 75 ? 'bg-orange-500' : doctor.load >= 45 ? 'bg-teal' : 'bg-green-500';
                  const statusDot =
                    doctor.status === 'online'
                      ? 'bg-green-500'
                      : doctor.status === 'busy'
                      ? 'bg-orange-500'
                      : 'bg-slate-400';

                  return (
                    <button
                      key={doctor.id}
                      type="button"
                      onClick={() => navigate('/tenant/admin/doctors')}
                      className="flex w-full flex-col gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F7FAFD] lg:flex-row lg:items-center"
                    >
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold text-white"
                          style={{
                            background: `linear-gradient(135deg, ${doctor.colorFrom}, ${doctor.colorTo})`,
                          }}
                        >
                          {doctor.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-navy">{doctor.name}</div>
                          <div className="text-xs text-textmuted">{doctor.department}</div>
                        </div>
                      </div>

                      <div className="flex flex-1 items-center gap-3">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E2ECF8]">
                          <div className={`h-full rounded-full ${loadColor}`} style={{ width: `${doctor.load}%` }} />
                        </div>
                        <div className="min-w-[34px] text-right text-xs text-textmuted">{doctor.load}%</div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className={`h-2.5 w-2.5 rounded-full ${statusDot}`} />
                        <span className="text-xs capitalize text-textmuted">{doctor.status}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </PanelCard>
          </div>

          <div className="space-y-6">
            <PanelCard title="Appointment Status" subtitle="Today’s breakdown">
              <div className="flex items-center gap-6 px-5 py-5">
                <div className="relative flex h-28 w-28 items-center justify-center">
                  <div
                    className="h-28 w-28 rounded-full"
                    style={{
                      background: `conic-gradient(
                        #18A76A 0deg 145deg,
                        #F5A623 145deg 215deg,
                        #0FA89B 215deg 300deg,
                        #E53E3E 300deg 360deg
                      )`,
                    }}
                  />
                  <div className="absolute flex h-16 w-16 flex-col items-center justify-center rounded-full bg-white">
                    <span className="font-display text-lg font-bold text-navy">{appointments.length}</span>
                    <span className="text-[0.65rem] text-textmuted">Today</span>
                  </div>
                </div>

                <div className="flex-1 space-y-3">
                  {[
                    ['Confirmed', statusCounts.confirmed, 'bg-green-500'],
                    ['Pending', statusCounts.pending, 'bg-amber-400'],
                    ['Completed', statusCounts.completed, 'bg-teal'],
                    ['Cancelled', statusCounts.cancelled, 'bg-rose-500'],
                  ].map(([label, value, dot]) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => navigate('/tenant/admin/appointments')}
                      className="flex w-full items-center gap-3 text-left text-sm"
                    >
                      <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
                      <span className="flex-1 text-textmuted">{label}</span>
                      <span className="font-semibold text-navy">{value}</span>
                    </button>
                  ))}
                </div>
              </div>
            </PanelCard>

            <PanelCard
              title="Today’s Schedule"
              subtitle="Upcoming in the next few hours"
              action={
                <button
                  onClick={() => navigate('/tenant/admin/appointments')}
                  className="rounded-xl border border-[#D9E5F4] px-4 py-2 text-xs font-semibold text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
                >
                  View all
                </button>
              }
            >
              <div className="space-y-3 px-4 py-4">
                {TODAY_SCHEDULE.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate('/tenant/admin/appointments')}
                    className="flex w-full items-start gap-3 rounded-2xl border border-[#E2ECF8] px-4 py-3 text-left transition-all hover:border-teal hover:shadow-sm"
                  >
                    <div className="min-w-[48px] text-center">
                      <div className="text-xs font-bold text-navy">{item.time}</div>
                      <div className="text-[0.65rem] text-textmuted">{item.period}</div>
                    </div>
                    <div className={`mt-1 h-10 w-[3px] rounded-full ${item.color}`} />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-navy">{item.patient}</div>
                      <div className="mt-1 text-xs text-textmuted">{item.details}</div>
                      <div className="mt-2 text-[0.72rem] font-medium text-teal">{item.doctor}</div>
                    </div>
                  </button>
                ))}
              </div>
            </PanelCard>

            <PanelCard
              title="Messages"
              subtitle="Doctor and patient coordination"
              action={
                <button
                  onClick={() => navigate('/tenant/support')}
                  className="rounded-full bg-rose-50 px-3 py-1 text-[0.68rem] font-semibold text-rose-600 transition-colors hover:bg-rose-100"
                >
                  Open Support
                </button>
              }
            >
              <div className="flex border-b border-[#E2ECF8]">
                {[
                  { key: 'doctors', label: 'Doctors' },
                  { key: 'patients', label: 'Patients' },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveChatTab(tab.key)}
                    className={`flex-1 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
                      activeChatTab === tab.key
                        ? 'border-teal text-teal'
                        : 'border-transparent text-textmuted hover:text-navy'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-[#E2ECF8] px-4 py-3">
                <p className="text-xs text-textmuted">In-app chat is active here. For full support workflow, open Support.</p>
                <button
                  onClick={() => navigate('/tenant/support')}
                  className="rounded-xl border border-[#D9E5F4] px-3 py-2 text-xs font-semibold text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
                >
                  Go to Support
                </button>
              </div>

              <div className="max-h-[280px] space-y-3 overflow-y-auto px-4 py-4">
                {chatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.type === 'outgoing' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] ${message.type === 'outgoing' ? 'text-right' : ''}`}>
                      {message.sender && (
                        <div className="mb-1 text-[0.68rem] text-textmuted">{message.sender}</div>
                      )}
                      <div
                        className={`rounded-2xl px-4 py-3 text-sm leading-6 ${
                          message.type === 'outgoing'
                            ? 'rounded-tr-md bg-teal text-white'
                            : 'rounded-tl-md border border-[#E2ECF8] bg-offwhite text-navy'
                        }`}
                      >
                        {message.text}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 border-t border-[#E2ECF8] px-4 py-4">
                <input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') sendMessage();
                  }}
                  placeholder="Type a message..."
                  className="flex-1 rounded-xl border border-[#D9E5F4] bg-offwhite px-4 py-2.5 text-sm text-navy outline-none transition-all focus:border-teal"
                />
                <button
                  onClick={sendMessage}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal text-white transition-transform hover:scale-105 hover:bg-teal-dark"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                    <line x1="22" y1="2" x2="11" y2="13" />
                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                  </svg>
                </button>
              </div>
            </PanelCard>
          </div>
        </div>
      </div>

      <AppointmentModal
        open={showModal}
        form={form}
        onClose={() => setShowModal(false)}
        onChange={updateForm}
        onSave={addAppointment}
      />

      <Toast message={toast} />
    </DashboardLayout>
  );
}