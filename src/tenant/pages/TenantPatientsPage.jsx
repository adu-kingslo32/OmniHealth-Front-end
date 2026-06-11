import React, { useMemo, useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';

const STATUS_STYLES = {
  active: 'bg-green-50 text-green-700 border-green-200',
  waiting: 'bg-amber-50 text-amber-700 border-amber-200',
  discharged: 'bg-slate-50 text-slate-700 border-slate-200',
  followup: 'bg-blue-50 text-blue-700 border-blue-200',
};

const PAYMENT_STYLES = {
  paid: 'bg-green-50 text-green-700 border-green-200',
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
  waived: 'bg-blue-50 text-blue-700 border-blue-200',
};

const INITIAL_PATIENTS = [
  {
    id: 'PAT-001',
    name: 'Samuel Bah',
    initials: 'SB',
    age: 42,
    gender: 'Male',
    phone: '+237 677 120 441',
    department: 'Cardiology',
    doctor: 'Dr. Emmanuel Fru',
    lastVisit: '2026-06-11',
    nextVisit: '2026-06-18',
    status: 'active',
    payment: 'pending',
    note: 'Chest pain follow-up. ECG requested at front desk.',
    colorFrom: '#1458B8',
    colorTo: '#3A8FD6',
  },
  {
    id: 'PAT-002',
    name: 'Fadimatou Musa',
    initials: 'FM',
    age: 35,
    gender: 'Female',
    phone: '+237 655 300 901',
    department: 'Neurology',
    doctor: 'Dr. Grace Ngwa',
    lastVisit: '2026-06-11',
    nextVisit: '2026-06-20',
    status: 'waiting',
    payment: 'pending',
    note: 'Awaiting MRI review and queue confirmation.',
    colorFrom: '#0FA89B',
    colorTo: '#00C9B8',
  },
  {
    id: 'PAT-003',
    name: 'Peter Tanyi',
    initials: 'PT',
    age: 8,
    gender: 'Male',
    phone: '+237 690 110 555',
    department: 'Pediatrics',
    doctor: 'Dr. Victor Che',
    lastVisit: '2026-06-11',
    nextVisit: '2026-06-25',
    status: 'followup',
    payment: 'paid',
    note: 'Routine pediatric review after fever treatment.',
    colorFrom: '#6C3FC5',
    colorTo: '#9B6ED4',
  },
  {
    id: 'PAT-004',
    name: 'Alice Nkemdi',
    initials: 'AN',
    age: 29,
    gender: 'Female',
    phone: '+237 681 220 700',
    department: 'General Medicine',
    doctor: 'Dr. Beatrice Nji',
    lastVisit: '2026-06-10',
    nextVisit: '2026-06-30',
    status: 'discharged',
    payment: 'paid',
    note: 'Completed consultation and discharged with prescription.',
    colorFrom: '#FF6B35',
    colorTo: '#FFB547',
  },
  {
    id: 'PAT-005',
    name: 'John Mbah',
    initials: 'JM',
    age: 57,
    gender: 'Male',
    phone: '+237 674 888 120',
    department: 'Cardiology',
    doctor: 'Dr. Emmanuel Fru',
    lastVisit: '2026-06-09',
    nextVisit: '2026-06-16',
    status: 'followup',
    payment: 'paid',
    note: 'Follow-up after medication adjustment.',
    colorFrom: '#18A76A',
    colorTo: '#44D98A',
  },
  {
    id: 'PAT-006',
    name: 'Mary Tah',
    initials: 'MT',
    age: 31,
    gender: 'Female',
    phone: '+237 699 431 120',
    department: 'Maternity',
    doctor: 'Dr. Esther Ngalim',
    lastVisit: '2026-06-11',
    nextVisit: '2026-06-17',
    status: 'waiting',
    payment: 'waived',
    note: 'Maternal review waiting for nurse intake.',
    colorFrom: '#E53E3E',
    colorTo: '#FC8181',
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

function PatientModal({ open, form, onChange, onClose, onSave }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/55 px-4">
      <div className="w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-navy">Register Patient</h3>
            <p className="mt-1 text-sm text-textmuted">
              Create a patient profile for this hospital tenant portal.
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
              value={form.name}
              onChange={(e) => onChange('name', e.target.value)}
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
            <span className="mb-1.5 block text-sm font-medium text-navy">Age</span>
            <input
              type="number"
              value={form.age}
              onChange={(e) => onChange('age', e.target.value)}
              placeholder="Age"
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Gender</span>
            <select
              value={form.gender}
              onChange={(e) => onChange('gender', e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            >
              <option>Male</option>
              <option>Female</option>
            </select>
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
              <option>Dr. Esther Ngalim</option>
            </select>
          </label>
        </div>

        <label className="mt-4 block">
          <span className="mb-1.5 block text-sm font-medium text-navy">Note</span>
          <textarea
            rows={3}
            value={form.note}
            onChange={(e) => onChange('note', e.target.value)}
            placeholder="Short patient note..."
            className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
          />
        </label>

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
            Save Patient
          </button>
        </div>
      </div>
    </div>
  );
}

function PatientDrawer({
  patient,
  open,
  onClose,
  onMarkActive,
  onMarkWaiting,
  onMarkFollowup,
  onMarkDischarged,
  onMarkPaid,
  onMarkPending,
  onMarkWaived,
}) {
  if (!open || !patient) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-2xl overflow-y-auto bg-white shadow-2xl">
        <div className="sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-gray-100 bg-white/95 px-6 py-5 backdrop-blur">
          <div>
            <p className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal">
              Patient Overview
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">{patient.name}</h2>
            <p className="mt-1 text-sm text-textmuted">
              {patient.id} · {patient.phone}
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

        <div className="space-y-6 p-6">
          <div className="flex flex-wrap gap-3">
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[patient.status]}`}>
              {patient.status}
            </span>
            <span className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${PAYMENT_STYLES[patient.payment]}`}>
              {patient.payment}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <InfoBlock label="Age" value={patient.age} />
            <InfoBlock label="Gender" value={patient.gender} />
            <InfoBlock label="Department" value={patient.department} />
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <InfoBlock label="Doctor" value={patient.doctor} />
            <InfoBlock label="Last Visit" value={patient.lastVisit} />
            <InfoBlock label="Next Visit" value={patient.nextVisit} />
          </div>

          <div className="rounded-2xl border border-gray-100 bg-offwhite p-4">
            <div className="text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted">Note</div>
            <div className="mt-2 text-sm leading-6 text-navy">{patient.note}</div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <button
              onClick={onMarkActive}
              className="rounded-2xl bg-green-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700"
            >
              Mark Active
            </button>
            <button
              onClick={onMarkWaiting}
              className="rounded-2xl bg-amber-500 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600"
            >
              Mark Waiting
            </button>
            <button
              onClick={onMarkFollowup}
              className="rounded-2xl bg-blue-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Mark Follow-up
            </button>
            <button
              onClick={onMarkDischarged}
              className="rounded-2xl bg-slate-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-700"
            >
              Discharge Patient
            </button>
          </div>

          <div>
            <h3 className="mb-3 font-display text-lg font-bold text-navy">Front Desk Payment</h3>
            <div className="grid gap-3 sm:grid-cols-3">
              <button
                onClick={onMarkPaid}
                className="rounded-2xl border border-green-200 py-3 text-sm font-semibold text-green-700 transition-colors hover:bg-green-50"
              >
                Mark Paid
              </button>
              <button
                onClick={onMarkPending}
                className="rounded-2xl border border-amber-200 py-3 text-sm font-semibold text-amber-700 transition-colors hover:bg-amber-50"
              >
                Mark Pending
              </button>
              <button
                onClick={onMarkWaived}
                className="rounded-2xl border border-blue-200 py-3 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
              >
                Waive Payment
              </button>
            </div>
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

export default function TenantPatientsPage() {
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({
    name: '',
    phone: '',
    age: '',
    gender: 'Male',
    department: 'Cardiology',
    doctor: 'Dr. Emmanuel Fru',
    note: '',
  });

  const totals = useMemo(() => {
    return {
      all: patients.length,
      active: patients.filter((item) => item.status === 'active').length,
      waiting: patients.filter((item) => item.status === 'waiting').length,
      followup: patients.filter((item) => item.status === 'followup').length,
      paid: patients.filter((item) => item.payment === 'paid').length,
    };
  }, [patients]);

  const filteredPatients = useMemo(() => {
    const q = search.trim().toLowerCase();

    return patients.filter((item) => {
      const matchesSearch =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q) ||
        item.doctor.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q);

      const matchesStatus = statusFilter === 'all' ? true : item.status === statusFilter;
      const matchesDepartment = departmentFilter === 'all' ? true : item.department === departmentFilter;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [patients, search, statusFilter, departmentFilter]);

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

  const exportPatients = () => {
    downloadCSV('tenant-patients.csv', [
      ['ID', 'Name', 'Age', 'Gender', 'Phone', 'Department', 'Doctor', 'Last Visit', 'Next Visit', 'Status', 'Payment', 'Note'],
      ...filteredPatients.map((item) => [
        item.id,
        item.name,
        item.age,
        item.gender,
        item.phone,
        item.department,
        item.doctor,
        item.lastVisit,
        item.nextVisit,
        item.status,
        item.payment,
        item.note,
      ]),
    ]);
    showToast('Patients exported successfully.');
  };

  const addPatient = () => {
    if (!form.name.trim()) {
      showToast('Please enter patient name.');
      return;
    }

    const initials = form.name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const newPatient = {
      id: `PAT-${String(patients.length + 1).padStart(3, '0')}`,
      name: form.name.trim(),
      initials,
      age: Number(form.age) || 0,
      gender: form.gender,
      phone: form.phone || 'N/A',
      department: form.department,
      doctor: form.doctor,
      lastVisit: '2026-06-11',
      nextVisit: '2026-06-18',
      status: 'waiting',
      payment: 'pending',
      note: form.note || 'Newly registered patient.',
      colorFrom: '#1458B8',
      colorTo: '#3A8FD6',
    };

    setPatients((prev) => [newPatient, ...prev]);
    setShowModal(false);
    setForm({
      name: '',
      phone: '',
      age: '',
      gender: 'Male',
      department: 'Cardiology',
      doctor: 'Dr. Emmanuel Fru',
      note: '',
    });
    showToast('New patient registered successfully.');
  };

  const updatePatient = (id, changes, message) => {
    setPatients((prev) => {
      const updated = prev.map((item) => (item.id === id ? { ...item, ...changes } : item));
      const nextSelected = updated.find((item) => item.id === selectedPatient?.id);
      if (nextSelected) {
        setSelectedPatient(nextSelected);
      }
      return updated;
    });
    showToast(message);
  };

  return (
    <DashboardLayout
      title="Patients"
      subtitle="Manage patient records, visit flow, front desk updates, and manual checkup payment tracking"
    >
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-5">
          <StatCard label="All Patients" value={totals.all} note="Registered patient records" accent="bg-blue-500" />
          <StatCard label="Active" value={totals.active} note="Currently under care" accent="bg-green-500" />
          <StatCard label="Waiting" value={totals.waiting} note="Awaiting doctor review" accent="bg-amber-500" />
          <StatCard label="Follow-up" value={totals.followup} note="Scheduled return visits" accent="bg-cyan-500" />
          <StatCard label="Paid" value={totals.paid} note="Front desk payment received" accent="bg-teal" />
        </div>

        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-navy">Patient Management</h3>
              <p className="mt-1 text-sm text-textmuted">
                Search patients, register new records, monitor status, and handle front desk payment state.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={exportPatients}
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
              >
                Export
              </button>
              <button
                onClick={() => setShowModal(true)}
                className="rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
              >
                Register Patient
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
              <option value="active">Active</option>
              <option value="waiting">Waiting</option>
              <option value="followup">Follow-up</option>
              <option value="discharged">Discharged</option>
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
              <option value="Maternity">Maternity</option>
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
            <table className="w-full min-w-[1200px]">
              <thead>
                <tr className="border-b border-gray-100 bg-offwhite/70">
                  {['Patient', 'Department', 'Doctor', 'Last Visit', 'Next Visit', 'Status', 'Payment', ''].map((header) => (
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
                {filteredPatients.map((item) => (
                  <tr
                    key={item.id}
                    className="cursor-pointer border-b border-gray-50 transition-colors hover:bg-teal-pale/30"
                    onClick={() => setSelectedPatient(item)}
                  >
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
                          <div className="text-sm font-semibold text-navy">{item.name}</div>
                          <div className="text-xs text-textmuted">
                            {item.id} · {item.age} yrs · {item.gender}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-sm text-navy">{item.department}</td>
                    <td className="px-4 py-4 text-sm text-textmuted">{item.doctor}</td>
                    <td className="px-4 py-4 text-sm text-textmuted">{item.lastVisit}</td>
                    <td className="px-4 py-4 text-sm text-textmuted">{item.nextVisit}</td>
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
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPatient(item);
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

                {filteredPatients.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-16 text-center">
                      <div className="font-display text-lg font-bold text-navy">No patients found</div>
                      <p className="mt-2 text-sm text-textmuted">
                        Try changing the filters or search term.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <PatientModal
        open={showModal}
        form={form}
        onChange={updateForm}
        onClose={() => setShowModal(false)}
        onSave={addPatient}
      />

      <PatientDrawer
        patient={selectedPatient}
        open={!!selectedPatient}
        onClose={() => setSelectedPatient(null)}
        onMarkActive={() => {
          if (!selectedPatient) return;
          updatePatient(selectedPatient.id, { status: 'active' }, `${selectedPatient.name} marked active.`);
        }}
        onMarkWaiting={() => {
          if (!selectedPatient) return;
          updatePatient(selectedPatient.id, { status: 'waiting' }, `${selectedPatient.name} marked waiting.`);
        }}
        onMarkFollowup={() => {
          if (!selectedPatient) return;
          updatePatient(selectedPatient.id, { status: 'followup' }, `${selectedPatient.name} marked follow-up.`);
        }}
        onMarkDischarged={() => {
          if (!selectedPatient) return;
          updatePatient(selectedPatient.id, { status: 'discharged' }, `${selectedPatient.name} discharged.`);
        }}
        onMarkPaid={() => {
          if (!selectedPatient) return;
          updatePatient(selectedPatient.id, { payment: 'paid' }, `${selectedPatient.name} payment marked paid.`);
        }}
        onMarkPending={() => {
          if (!selectedPatient) return;
          updatePatient(selectedPatient.id, { payment: 'pending' }, `${selectedPatient.name} payment marked pending.`);
        }}
        onMarkWaived={() => {
          if (!selectedPatient) return;
          updatePatient(selectedPatient.id, { payment: 'waived' }, `${selectedPatient.name} payment waived.`);
        }}
      />

      <Toast message={toast} />
    </DashboardLayout>
  );
}