import React, { useMemo, useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';

const INITIAL_DOCTORS = [
  {
    id: 'DOC-001',
    workerId: 'DOC-1001',
    temporaryPassword: 'doctor123',
    role: 'doctor',
    name: 'Dr. Emmanuel Fru',
    initials: 'EF',
    email: 'emmanuel.fru@omnihealth.cm',
    phone: '+237 677 120 441',
    department: 'Cardiology',
    specialty: 'Interventional Cardiology',
    status: 'online',
    shift: 'Morning',
    patientsToday: 12,
    load: 85,
    approvals: 'approved',
    colorFrom: '#1458B8',
    colorTo: '#3A8FD6',
  },
  {
    id: 'DOC-002',
    workerId: 'DOC-1002',
    temporaryPassword: 'doctor456',
    role: 'doctor',
    name: 'Dr. Grace Ngwa',
    initials: 'GN',
    email: 'grace.ngwa@omnihealth.cm',
    phone: '+237 655 300 901',
    department: 'Neurology',
    specialty: 'Stroke Management',
    status: 'online',
    shift: 'Full Day',
    patientsToday: 9,
    load: 62,
    approvals: 'approved',
    colorFrom: '#0FA89B',
    colorTo: '#00C9B8',
  },
  {
    id: 'DOC-003',
    workerId: 'DOC-1003',
    temporaryPassword: 'doctor789',
    role: 'doctor',
    name: 'Dr. Victor Che',
    initials: 'VC',
    email: 'victor.che@omnihealth.cm',
    phone: '+237 690 110 555',
    department: 'Pediatrics',
    specialty: 'Child Wellness',
    status: 'busy',
    shift: 'Morning',
    patientsToday: 14,
    load: 91,
    approvals: 'approved',
    colorFrom: '#6C3FC5',
    colorTo: '#9B6ED4',
  },
  {
    id: 'DOC-004',
    workerId: 'DOC-1004',
    temporaryPassword: 'doctor321',
    role: 'doctor',
    name: 'Dr. Beatrice Nji',
    initials: 'BN',
    email: 'beatrice.nji@omnihealth.cm',
    phone: '+237 681 220 700',
    department: 'General Medicine',
    specialty: 'Primary Care',
    status: 'online',
    shift: 'Afternoon',
    patientsToday: 8,
    load: 54,
    approvals: 'approved',
    colorFrom: '#FF6B35',
    colorTo: '#FFB547',
  },
  {
    id: 'DOC-005',
    workerId: 'DOC-1005',
    temporaryPassword: 'doctor654',
    role: 'doctor',
    name: 'Dr. Samuel Lum',
    initials: 'SL',
    email: 'samuel.lum@omnihealth.cm',
    phone: '+237 674 888 120',
    department: 'Orthopedics',
    specialty: 'Bone & Joint Care',
    status: 'offline',
    shift: 'Off Duty',
    patientsToday: 0,
    load: 18,
    approvals: 'approved',
    colorFrom: '#18A76A',
    colorTo: '#44D98A',
  },
  {
    id: 'DOC-006',
    workerId: 'DOC-1006',
    temporaryPassword: 'doctor987',
    role: 'doctor',
    name: 'Dr. Agnes Fon',
    initials: 'AF',
    email: 'agnes.fon@omnihealth.cm',
    phone: '+237 699 431 120',
    department: 'Cardiology',
    specialty: 'Cardiac Imaging',
    status: 'pending',
    shift: 'Pending Activation',
    patientsToday: 0,
    load: 0,
    approvals: 'pending',
    colorFrom: '#E53E3E',
    colorTo: '#FC8181',
  },
];

const STATUS_STYLES = {
  online: 'bg-green-50 text-green-700 border-green-200',
  busy: 'bg-amber-50 text-amber-700 border-amber-200',
  offline: 'bg-slate-50 text-slate-700 border-slate-200',
  pending: 'bg-blue-50 text-blue-700 border-blue-200',
};

const APPROVAL_STYLES = {
  approved: 'bg-teal-50 text-teal-700 border-teal-200',
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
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

function DoctorModal({ open, form, onChange, onClose, onSave }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/55 px-4">
      <div className="w-full max-w-3xl rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-xl font-bold text-navy">Add Doctor Account</h3>
            <p className="mt-1 text-sm text-textmuted">
              Create a doctor profile and login-ready hospital account.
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
            <span className="mb-1.5 block text-sm font-medium text-navy">Doctor Name</span>
            <input
              value={form.name}
              onChange={(e) => onChange('name', e.target.value)}
              placeholder="Full name"
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Email</span>
            <input
              value={form.email}
              onChange={(e) => onChange('email', e.target.value)}
              placeholder="doctor@hospital.com"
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
              <option>Orthopedics</option>
              <option>Maternity</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Specialty</span>
            <input
              value={form.specialty}
              onChange={(e) => onChange('specialty', e.target.value)}
              placeholder="e.g. Pediatric Surgery"
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Shift</span>
            <select
              value={form.shift}
              onChange={(e) => onChange('shift', e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            >
              <option>Morning</option>
              <option>Afternoon</option>
              <option>Evening</option>
              <option>Full Day</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Worker ID</span>
            <input
              value={form.workerId}
              onChange={(e) => onChange('workerId', e.target.value.toUpperCase())}
              placeholder="DOC-1007"
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm uppercase text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Temporary Password</span>
            <input
              value={form.temporaryPassword}
              onChange={(e) => onChange('temporaryPassword', e.target.value)}
              placeholder="doctor123"
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-navy">Role</span>
            <select
              value={form.role}
              onChange={(e) => onChange('role', e.target.value)}
              className="w-full rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
            >
              <option value="doctor">Doctor</option>
            </select>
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
            Save Doctor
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

export default function TenantDoctorPage() {
  const [doctors, setDoctors] = useState(INITIAL_DOCTORS);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [toast, setToast] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    department: 'Cardiology',
    specialty: '',
    shift: 'Morning',
    workerId: '',
    temporaryPassword: '',
    role: 'doctor',
  });

  const totals = useMemo(() => {
    return {
      all: doctors.length,
      online: doctors.filter((item) => item.status === 'online').length,
      busy: doctors.filter((item) => item.status === 'busy').length,
      offline: doctors.filter((item) => item.status === 'offline').length,
      pending: doctors.filter((item) => item.approvals === 'pending').length,
    };
  }, [doctors]);

  const filteredDoctors = useMemo(() => {
    const q = search.trim().toLowerCase();

    return doctors.filter((item) => {
      const matchesSearch =
        q.length === 0 ||
        item.name.toLowerCase().includes(q) ||
        item.workerId.toLowerCase().includes(q) ||
        item.department.toLowerCase().includes(q) ||
        item.specialty.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q);

      const matchesStatus = statusFilter === 'all' ? true : item.status === statusFilter;
      const matchesDepartment = departmentFilter === 'all' ? true : item.department === departmentFilter;

      return matchesSearch && matchesStatus && matchesDepartment;
    });
  }, [doctors, search, statusFilter, departmentFilter]);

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

  const exportDoctors = () => {
    downloadCSV('tenant-doctors.csv', [
      ['ID', 'Worker ID', 'Name', 'Email', 'Phone', 'Department', 'Specialty', 'Role', 'Status', 'Shift', 'Patients Today', 'Load', 'Approval', 'Temporary Password'],
      ...filteredDoctors.map((item) => [
        item.id,
        item.workerId,
        item.name,
        item.email,
        item.phone,
        item.department,
        item.specialty,
        item.role,
        item.status,
        item.shift,
        item.patientsToday,
        item.load,
        item.approvals,
        item.temporaryPassword,
      ]),
    ]);
    showToast('Doctors exported successfully.');
  };

  const updateDoctor = (id, changes, message) => {
    setDoctors((prev) => prev.map((item) => (item.id === id ? { ...item, ...changes } : item)));
    showToast(message);
  };

  const addDoctor = () => {
    if (!form.name.trim()) {
      showToast('Please enter doctor name.');
      return;
    }

    if (!form.workerId.trim()) {
      showToast('Please enter worker ID.');
      return;
    }

    if (!form.temporaryPassword.trim()) {
      showToast('Please enter temporary password.');
      return;
    }

    const workerIdExists = doctors.some(
      (item) => item.workerId.toLowerCase() === form.workerId.trim().toLowerCase()
    );

    if (workerIdExists) {
      showToast('Worker ID already exists.');
      return;
    }

    const initials = form.name
      .split(' ')
      .map((word) => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);

    const nextDoctor = {
      id: `DOC-${String(doctors.length + 1).padStart(3, '0')}`,
      workerId: form.workerId.trim().toUpperCase(),
      temporaryPassword: form.temporaryPassword.trim(),
      role: form.role,
      name: form.name.trim(),
      initials,
      email: form.email || 'N/A',
      phone: form.phone || 'N/A',
      department: form.department,
      specialty: form.specialty || 'General Practice',
      status: 'pending',
      shift: form.shift,
      patientsToday: 0,
      load: 0,
      approvals: 'pending',
      colorFrom: '#1458B8',
      colorTo: '#3A8FD6',
    };

    setDoctors((prev) => [nextDoctor, ...prev]);
    setShowModal(false);
    setForm({
      name: '',
      email: '',
      phone: '',
      department: 'Cardiology',
      specialty: '',
      shift: 'Morning',
      workerId: '',
      temporaryPassword: '',
      role: 'doctor',
    });
    showToast('New doctor account created.');
  };

  return (
    <DashboardLayout
      title="Doctors"
      subtitle="Manage hospital doctors, staffing status, workload, approvals, worker IDs, and login-ready accounts"
    >
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-5">
          <StatCard label="All Doctors" value={totals.all} note="Registered hospital doctors" accent="bg-blue-500" />
          <StatCard label="Online" value={totals.online} note="Currently available" accent="bg-green-500" />
          <StatCard label="Busy" value={totals.busy} note="Handling active workload" accent="bg-amber-500" />
          <StatCard label="Offline" value={totals.offline} note="Off duty or unavailable" accent="bg-slate-500" />
          <StatCard label="Pending Approval" value={totals.pending} note="Awaiting activation" accent="bg-teal" />
        </div>

        <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-gray-100 px-5 py-4 xl:flex-row xl:items-center xl:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-navy">Doctor Management</h3>
              <p className="mt-1 text-sm text-textmuted">
                Review staffing, assign worker IDs, onboard clinicians, manage credentials, and monitor shift capacity.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={exportDoctors}
                className="rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-textmuted transition-colors hover:bg-offwhite hover:text-navy"
              >
                Export
              </button>
              <button
                onClick={() => setShowModal(true)}
                className="rounded-xl bg-teal px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
              >
                Add Doctor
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
                placeholder="Search doctor, worker ID, specialty, department, or status..."
                className="w-full rounded-xl border border-gray-200 bg-offwhite py-3 pl-9 pr-3 text-sm text-navy outline-none transition-all focus:border-teal focus:ring-2 focus:ring-teal/20"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy outline-none transition-all focus:border-teal"
            >
              <option value="all">All Status</option>
              <option value="online">Online</option>
              <option value="busy">Busy</option>
              <option value="offline">Offline</option>
              <option value="pending">Pending</option>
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
              <option value="Orthopedics">Orthopedics</option>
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
            <table className="w-full min-w-[1500px]">
              <thead>
                <tr className="border-b border-gray-100 bg-offwhite/70">
                  {[
                    'Doctor',
                    'Worker ID',
                    'Department',
                    'Specialty',
                    'Shift',
                    'Patients Today',
                    'Load',
                    'Status',
                    'Approval',
                    'Password',
                    'Actions',
                  ].map((header) => (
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
                {filteredDoctors.map((item) => (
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
                          <div className="text-sm font-semibold text-navy">{item.name}</div>
                          <div className="text-xs text-textmuted">
                            {item.id} · {item.email}
                          </div>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <div className="text-sm font-semibold text-navy">{item.workerId}</div>
                      <div className="text-xs text-textmuted uppercase">{item.role}</div>
                    </td>

                    <td className="px-4 py-4 text-sm text-navy">{item.department}</td>
                    <td className="px-4 py-4 text-sm text-textmuted">{item.specialty}</td>
                    <td className="px-4 py-4 text-sm text-textmuted">{item.shift}</td>
                    <td className="px-4 py-4 text-sm text-navy">{item.patientsToday}</td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-28 overflow-hidden rounded-full bg-gray-100">
                          <div
                            className={`h-full rounded-full ${
                              item.load >= 75 ? 'bg-orange-500' : item.load >= 40 ? 'bg-teal' : 'bg-green-500'
                            }`}
                            style={{ width: `${item.load}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-textmuted">{item.load}%</span>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${STATUS_STYLES[item.status]}`}>
                        {item.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold capitalize ${APPROVAL_STYLES[item.approvals]}`}>
                        {item.approvals}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <span className="inline-flex rounded-lg bg-slate-100 px-3 py-1.5 font-mono text-xs text-slate-700">
                        {item.temporaryPassword}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-2">
                        {item.approvals === 'pending' && (
                          <button
                            onClick={() =>
                              updateDoctor(
                                item.id,
                                { approvals: 'approved', status: 'online', shift: 'Morning' },
                                `${item.name} approved successfully.`
                              )
                            }
                            className="rounded-lg border border-green-200 px-3 py-1.5 text-xs font-medium text-green-700 transition-colors hover:bg-green-50"
                          >
                            Approve
                          </button>
                        )}

                        <button
                          onClick={() =>
                            updateDoctor(item.id, { status: 'online' }, `${item.name} marked online.`)
                          }
                          className="rounded-lg border border-teal-200 px-3 py-1.5 text-xs font-medium text-teal-700 transition-colors hover:bg-teal-50"
                        >
                          Online
                        </button>

                        <button
                          onClick={() =>
                            updateDoctor(
                              item.id,
                              { status: 'busy', load: Math.min(item.load + 10, 100) },
                              `${item.name} marked busy.`
                            )
                          }
                          className="rounded-lg border border-amber-200 px-3 py-1.5 text-xs font-medium text-amber-700 transition-colors hover:bg-amber-50"
                        >
                          Busy
                        </button>

                        <button
                          onClick={() =>
                            updateDoctor(
                              item.id,
                              { status: 'offline', load: 0, patientsToday: 0, shift: 'Off Duty' },
                              `${item.name} marked offline.`
                            )
                          }
                          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                        >
                          Offline
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredDoctors.length === 0 && (
                  <tr>
                    <td colSpan={11} className="px-4 py-16 text-center">
                      <div className="font-display text-lg font-bold text-navy">No doctors found</div>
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

      <DoctorModal
        open={showModal}
        form={form}
        onChange={updateForm}
        onClose={() => setShowModal(false)}
        onSave={addDoctor}
      />

      <Toast message={toast} />
    </DashboardLayout>
  );
}