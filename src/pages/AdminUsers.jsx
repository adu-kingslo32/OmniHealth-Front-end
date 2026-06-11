import React, { useMemo, useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const ROLE_COLORS = {
  SuperAdmin: 'bg-rose-50 text-rose-700 border-rose-200',
  Admin: 'bg-blue-50 text-blue-700 border-blue-200',
  Doctor: 'bg-teal-pale text-teal border-teal-light/40',
  Staff: 'bg-amber-50 text-amber-700 border-amber-200',
  PatientManager: 'bg-purple-50 text-purple-700 border-purple-200',
};

const STATUS_COLORS = {
  active: 'bg-green-50 text-green-700 border-green-200',
  suspended: 'bg-rose-50 text-rose-700 border-rose-200',
  pending: 'bg-amber-50 text-amber-700 border-amber-200',
};

const INITIAL_USERS = [
  {
    id: 1,
    name: 'Raphael Admin',
    email: 'superadmin@omnihealth.cm',
    role: 'SuperAdmin',
    hospital: 'OmniHealth HQ',
    region: 'National',
    status: 'active',
    phone: '+237 670 000 101',
    joinedAt: 'Jan 10, 2026',
    lastActive: 'Jun 11, 2026 · 12:40',
    notes: 'Primary platform super admin account.',
  },
  {
    id: 2,
    name: 'Dr. Alain Mvondo',
    email: 'admin@centralgeneral.cm',
    role: 'Admin',
    hospital: 'Central General Hospital',
    region: 'Centre',
    status: 'active',
    phone: '+237 677 103 220',
    joinedAt: 'Feb 03, 2026',
    lastActive: 'Jun 11, 2026 · 09:15',
    notes: 'Hospital admin for tenant onboarding and operations.',
  },
  {
    id: 3,
    name: 'Clarisse Etame',
    email: 'ceo@doualaspecialist.cm',
    role: 'Admin',
    hospital: 'Douala Specialist Clinic',
    region: 'Littoral',
    status: 'active',
    phone: '+237 690 455 880',
    joinedAt: 'Feb 18, 2026',
    lastActive: 'Jun 11, 2026 · 10:42',
    notes: 'Enterprise hospital account owner.',
  },
  {
    id: 4,
    name: 'Dr. Grace Nfor',
    email: 'grace.nfor@bamendachildren.cm',
    role: 'Doctor',
    hospital: 'Bamenda Children Hospital',
    region: 'North-West',
    status: 'active',
    phone: '+237 681 945 002',
    joinedAt: 'Mar 12, 2026',
    lastActive: 'Jun 10, 2026 · 16:05',
    notes: 'Senior pediatric doctor account.',
  },
  {
    id: 5,
    name: 'Judith Ewane',
    email: 'ops@bueamedical.cm',
    role: 'Staff',
    hospital: 'Buea Medical Centre',
    region: 'South-West',
    status: 'pending',
    phone: '+237 670 554 210',
    joinedAt: 'Jun 06, 2026',
    lastActive: 'Never',
    notes: 'Awaiting activation after onboarding approval.',
  },
  {
    id: 6,
    name: 'Moussa Abdou',
    email: 'director@garouaregional.cm',
    role: 'Admin',
    hospital: 'Garoua Regional Clinic',
    region: 'North',
    status: 'suspended',
    phone: '+237 694 203 174',
    joinedAt: 'Apr 05, 2026',
    lastActive: 'Jun 03, 2026 · 11:20',
    notes: 'Suspended pending subscription review.',
  },
  {
    id: 7,
    name: 'Sister Linda Besong',
    email: 'clinic@mile4community.cm',
    role: 'PatientManager',
    hospital: 'Mile 4 Community Clinic',
    region: 'South-West',
    status: 'pending',
    phone: '+237 678 009 145',
    joinedAt: 'Jun 09, 2026',
    lastActive: 'Never',
    notes: 'Assigned for patient onboarding coordination.',
  },
];

const DEFAULT_NEW_USER = {
  name: '',
  email: '',
  role: 'Admin',
  hospital: '',
  region: 'National',
  phone: '',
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

function Field({ label, children }) {
  return (
    <div>
      <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-2">
        {label}
      </div>
      {children}
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div className="bg-offwhite rounded-2xl p-4 border border-gray-100">
      <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1.5">
        {label}
      </div>
      <div className="font-display font-bold text-navy text-base">{value}</div>
    </div>
  );
}

function InfoBlock({ label, value }) {
  return (
    <div className="bg-offwhite rounded-xl p-4 border border-gray-100">
      <div className="text-[0.68rem] text-textmuted font-semibold uppercase tracking-wider mb-1.5">
        {label}
      </div>
      <div className="text-sm font-semibold text-navy break-words">{value}</div>
    </div>
  );
}

function CreateUserModal({ open, form, onChange, onClose, onCreate }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/35 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-100 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal mb-2">
              Create User
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">New Platform User</h2>
          </div>

          <button
            onClick={onClose}
            className="text-textmuted hover:text-navy transition-colors p-2 rounded-xl hover:bg-offwhite"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Full Name">
              <input
                value={form.name}
                onChange={(e) => onChange('name', e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="Enter full name"
              />
            </Field>

            <Field label="Email">
              <input
                value={form.email}
                onChange={(e) => onChange('email', e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="Enter email address"
              />
            </Field>

            <Field label="Role">
              <select
                value={form.role}
                onChange={(e) => onChange('role', e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
              >
                <option>SuperAdmin</option>
                <option>Admin</option>
                <option>Doctor</option>
                <option>Staff</option>
                <option>PatientManager</option>
              </select>
            </Field>

            <Field label="Phone">
              <input
                value={form.phone}
                onChange={(e) => onChange('phone', e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="+237 ..."
              />
            </Field>

            <Field label="Hospital">
              <input
                value={form.hospital}
                onChange={(e) => onChange('hospital', e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="Hospital or department"
              />
            </Field>

            <Field label="Region">
              <input
                value={form.region}
                onChange={(e) => onChange('region', e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal"
                placeholder="Region"
              />
            </Field>
          </div>

          <div className="grid sm:grid-cols-2 gap-3 pt-2">
            <button
              onClick={onCreate}
              className="bg-teal text-white py-3 rounded-2xl text-sm font-semibold hover:bg-teal-dark transition-colors shadow-sm"
            >
              Create User
            </button>
            <button
              onClick={onClose}
              className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function UserPanel({
  user,
  note,
  onClose,
  onNoteChange,
  onSaveNote,
  onSuspend,
  onActivate,
  onPromote,
  onResetPassword,
}) {
  if (!user) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-navy/35 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-2xl bg-white shadow-2xl overflow-y-auto">
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-gray-100 px-6 py-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-teal mb-2">
              User Profile
            </p>
            <h2 className="font-display text-2xl font-bold text-navy">{user.name}</h2>
            <p className="text-sm text-textmuted mt-1">
              {user.hospital} · {user.region}
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-textmuted hover:text-navy transition-colors p-2 rounded-xl hover:bg-offwhite"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <MiniStat label="Role" value={user.role} />
            <MiniStat label="Status" value={user.status} />
            <MiniStat label="Region" value={user.region} />
            <MiniStat label="Joined" value={user.joinedAt} />
          </div>

          <div className="flex flex-wrap gap-3">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${ROLE_COLORS[user.role]}`}>
              {user.role}
            </span>
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${STATUS_COLORS[user.status]}`}>
              {user.status}
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">User Details</h3>
            </div>
            <div className="p-5 grid sm:grid-cols-2 gap-4">
              <InfoBlock label="Email" value={user.email} />
              <InfoBlock label="Phone" value={user.phone} />
              <InfoBlock label="Hospital" value={user.hospital} />
              <InfoBlock label="Last Active" value={user.lastActive} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100">
              <h3 className="font-display text-lg font-bold text-navy">Admin Note</h3>
            </div>
            <div className="p-5">
              <textarea
                value={note}
                onChange={(e) => onNoteChange(e.target.value)}
                rows={5}
                className="w-full rounded-2xl border border-gray-200 bg-offwhite px-4 py-3 text-sm text-navy placeholder-textmuted focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal resize-none transition-all"
                placeholder="Add a note for this user..."
              />
              <button
                onClick={onSaveNote}
                className="mt-3 px-4 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Save Note
              </button>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            {user.status === 'suspended' ? (
              <button
                onClick={onActivate}
                className="bg-green-600 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-green-700 transition-colors shadow-sm"
              >
                Reactivate User
              </button>
            ) : (
              <button
                onClick={onSuspend}
                className="bg-rose-500 text-white py-3 rounded-2xl text-sm font-semibold hover:bg-rose-600 transition-colors shadow-sm"
              >
                Suspend User
              </button>
            )}

            <button
              onClick={onPromote}
              className="border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              Promote Role
            </button>

            <button
              onClick={onResetPassword}
              className="sm:col-span-2 border border-gray-200 text-navy py-3 rounded-2xl text-sm font-semibold hover:bg-offwhite transition-colors"
            >
              Send Password Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickActionCard({ title, description, buttonLabel, onClick }) {
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all">
      <div className="font-display text-lg font-bold text-navy">{title}</div>
      <p className="text-sm text-textmuted mt-2 leading-6">{description}</p>
      <button
        onClick={onClick}
        className="mt-4 w-full bg-teal text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-teal-dark transition-colors"
      >
        {buttonLabel}
      </button>
    </div>
  );
}

export default function AdminUsers() {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [note, setNote] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newUser, setNewUser] = useState(DEFAULT_NEW_USER);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const q = search.toLowerCase();
      const matchQ =
        user.name.toLowerCase().includes(q) ||
        user.email.toLowerCase().includes(q) ||
        user.hospital.toLowerCase().includes(q) ||
        user.region.toLowerCase().includes(q);

      const matchRole = filterRole === 'all' || user.role === filterRole;
      const matchStatus = filterStatus === 'all' || user.status === filterStatus;

      return matchQ && matchRole && matchStatus;
    });
  }, [users, search, filterRole, filterStatus]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      active: users.filter((u) => u.status === 'active').length,
      pending: users.filter((u) => u.status === 'pending').length,
      suspended: users.filter((u) => u.status === 'suspended').length,
      admins: users.filter((u) => u.role === 'Admin' || u.role === 'SuperAdmin').length,
      doctors: users.filter((u) => u.role === 'Doctor').length,
    };
  }, [users]);

  const openUser = (user) => {
    setSelectedUser(user);
    setNote(user.notes || '');
  };

  const updateUser = (id, updater) => {
    setUsers((prev) => {
      const updated = prev.map((user) => (user.id === id ? updater(user) : user));
      const nextSelected = updated.find((user) => user.id === selectedUser?.id);
      if (nextSelected) {
        setSelectedUser(nextSelected);
        setNote(nextSelected.notes || '');
      }
      return updated;
    });
  };

  const handleCreateUser = () => {
    if (!newUser.name.trim() || !newUser.email.trim()) return;

    const created = {
      id: Date.now(),
      name: newUser.name.trim(),
      email: newUser.email.trim(),
      role: newUser.role,
      hospital: newUser.hospital.trim() || 'OmniHealth HQ',
      region: newUser.region.trim() || 'National',
      status: 'pending',
      phone: newUser.phone.trim() || '—',
      joinedAt: 'Jun 11, 2026',
      lastActive: 'Never',
      notes: 'Newly created user account awaiting activation.',
    };

    setUsers((prev) => [created, ...prev]);
    setNewUser(DEFAULT_NEW_USER);
    setShowCreateModal(false);
    setSelectedUser(created);
    setNote(created.notes);
  };

  const handleSaveNote = () => {
    if (!selectedUser) return;

    updateUser(selectedUser.id, (user) => ({
      ...user,
      notes: note.trim() || user.notes,
    }));
  };

  const handleSuspend = () => {
    if (!selectedUser) return;

    updateUser(selectedUser.id, (user) => ({
      ...user,
      status: 'suspended',
      lastActive: 'Jun 11, 2026 · 12:57',
    }));
  };

  const handleActivate = () => {
    if (!selectedUser) return;

    updateUser(selectedUser.id, (user) => ({
      ...user,
      status: 'active',
      lastActive: 'Jun 11, 2026 · 12:57',
    }));
  };

  const handlePromote = () => {
    if (!selectedUser) return;

    const nextRole =
      selectedUser.role === 'Staff'
        ? 'Admin'
        : selectedUser.role === 'Doctor'
        ? 'Admin'
        : selectedUser.role === 'PatientManager'
        ? 'Admin'
        : selectedUser.role === 'Admin'
        ? 'SuperAdmin'
        : 'SuperAdmin';

    updateUser(selectedUser.id, (user) => ({
      ...user,
      role: nextRole,
      lastActive: 'Jun 11, 2026 · 12:57',
    }));
  };

  const handleResetPassword = () => {
    if (!selectedUser) return;

    updateUser(selectedUser.id, (user) => ({
      ...user,
      notes: `${user.notes} Password reset link sent.`,
      lastActive: 'Jun 11, 2026 · 12:57',
    }));
  };

  const handleExport = () => {
    downloadCSV('omnihealth-users.csv', [
      ['Name', 'Email', 'Role', 'Hospital', 'Region', 'Status', 'Phone', 'Joined At', 'Last Active'],
      ...filteredUsers.map((user) => [
        user.name,
        user.email,
        user.role,
        user.hospital,
        user.region,
        user.status,
        user.phone,
        user.joinedAt,
        user.lastActive,
      ]),
    ]);
  };

  const statCards = [
    {
      label: 'All Users',
      value: stats.total,
      color: '#0a9396',
      bg: 'bg-teal-pale',
      onClick: () => {
        setFilterRole('all');
        setFilterStatus('all');
      },
    },
    {
      label: 'Active',
      value: stats.active,
      color: '#16a34a',
      bg: 'bg-green-50',
      onClick: () => setFilterStatus('active'),
    },
    {
      label: 'Pending',
      value: stats.pending,
      color: '#d97706',
      bg: 'bg-amber-50',
      onClick: () => setFilterStatus('pending'),
    },
    {
      label: 'Suspended',
      value: stats.suspended,
      color: '#e11d48',
      bg: 'bg-rose-50',
      onClick: () => setFilterStatus('suspended'),
    },
    {
      label: 'Admins',
      value: stats.admins,
      color: '#2563eb',
      bg: 'bg-blue-50',
      onClick: () => setFilterRole('Admin'),
    },
    {
      label: 'Doctors',
      value: stats.doctors,
      color: '#0f766e',
      bg: 'bg-teal-pale',
      onClick: () => setFilterRole('Doctor'),
    },
  ];

  return (
    <DashboardLayout
      title="User Management"
      subtitle="Manage platform users, hospital admins, doctors, and staff accounts across OmniHealth"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 xl:grid-cols-6 gap-4">
          {statCards.map((item) => (
            <button
              key={item.label}
              onClick={item.onClick}
              className={`text-left bg-white rounded-2xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all ${item.bg}`}
            >
              <div className="font-display text-2xl font-bold mb-1" style={{ color: item.color }}>
                {item.value}
              </div>
              <div className="text-xs text-textmuted font-medium">{item.label}</div>
            </button>
          ))}
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h3 className="font-display text-lg font-bold text-navy">Quick Actions</h3>
              <p className="text-sm text-textmuted mt-1">
                Jump into common user-management views or create a new account.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleExport}
                className="px-4 py-2.5 rounded-2xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Export Users
              </button>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2.5 rounded-2xl bg-teal text-white text-sm font-semibold hover:bg-teal-dark transition-colors"
              >
                Create User
              </button>
            </div>
          </div>

          <div className="p-5 grid grid-cols-1 xl:grid-cols-3 gap-5">
            <QuickActionCard
              title="Pending User Approvals"
              description="Show newly created or invited accounts waiting for activation."
              buttonLabel="View Pending Users"
              onClick={() => {
                setFilterStatus('pending');
                setFilterRole('all');
              }}
            />
            <QuickActionCard
              title="Hospital Admin Accounts"
              description="Focus only on hospital-level admin users across tenant portals."
              buttonLabel="View Admins"
              onClick={() => {
                setFilterRole('Admin');
                setFilterStatus('all');
              }}
            />
            <QuickActionCard
              title="Suspended Accounts"
              description="Review suspended users and reactivate them when appropriate."
              buttonLabel="View Suspended"
              onClick={() => {
                setFilterStatus('suspended');
                setFilterRole('all');
              }}
            />
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-gray-100 space-y-4">
            <div className="flex flex-col xl:flex-row xl:items-center gap-4">
              <div className="relative flex-1">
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
                  className="w-full pl-9 pr-4 py-3 rounded-2xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all bg-offwhite"
                  placeholder="Search by name, email, hospital, or region…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <button
                onClick={handleExport}
                className="px-4 py-3 rounded-2xl bg-navy text-white text-sm font-semibold hover:opacity-95 transition-opacity"
              >
                Export Current View
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {['all', 'SuperAdmin', 'Admin', 'Doctor', 'Staff', 'PatientManager'].map((role) => (
                <button
                  key={role}
                  onClick={() => setFilterRole(role)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                    filterRole === role
                      ? 'bg-navy text-white'
                      : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                  }`}
                >
                  {role === 'all' ? 'All Roles' : role}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {['all', 'active', 'pending', 'suspended'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-colors ${
                    filterStatus === status
                      ? 'bg-navy text-white'
                      : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'
                  }`}
                >
                  {status === 'all' ? 'All Status' : status}
                </button>
              ))}
            </div>
          </div>

          <div className="px-4 sm:px-5 py-4 border-b border-gray-100 bg-offwhite/70">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h3 className="font-display text-lg font-bold text-navy">Platform Users</h3>
                <p className="text-sm text-textmuted mt-1">
                  Open a user row to manage account status, role, notes, and reset actions.
                </p>
              </div>
              <div className="text-xs text-textmuted">
                Showing {filteredUsers.length} of {users.length} users
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1120px]">
              <thead>
                <tr className="border-b border-gray-100 bg-white">
                  {[
                    'Name',
                    'Role',
                    'Hospital',
                    'Region',
                    'Email',
                    'Status',
                    'Last Active',
                    '',
                  ].map((header) => (
                    <th
                      key={header}
                      className="text-left text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted px-4 py-3 whitespace-nowrap"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-gray-50 hover:bg-teal-pale/40 cursor-pointer transition-colors group"
                    onClick={() => openUser(user)}
                  >
                    <td className="px-4 py-4">
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-navy group-hover:text-teal transition-colors truncate">
                          {user.name}
                        </div>
                        <div className="text-xs text-textmuted truncate">{user.phone}</div>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${ROLE_COLORS[user.role]}`}>
                        {user.role}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{user.hospital}</td>
                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{user.region}</td>
                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{user.email}</td>

                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[user.status]}`}>
                        {user.status}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-sm text-textmuted whitespace-nowrap">{user.lastActive}</td>

                    <td className="px-4 py-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openUser(user);
                        }}
                        className="p-1 rounded-lg hover:bg-white/70"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="w-4 h-4 text-textmuted group-hover:text-teal transition-colors"
                        >
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredUsers.length === 0 && (
              <div className="text-center py-20">
                <div className="w-14 h-14 rounded-2xl bg-offwhite border border-gray-100 mx-auto flex items-center justify-center mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#7a9ea5" strokeWidth="2" className="w-6 h-6">
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </div>
                <div className="font-display text-lg font-bold text-navy mb-1">No users found</div>
                <p className="text-sm text-textmuted">
                  Try changing your filters or create a new user.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <CreateUserModal
        open={showCreateModal}
        form={newUser}
        onChange={(field, value) => setNewUser((prev) => ({ ...prev, [field]: value }))}
        onClose={() => setShowCreateModal(false)}
        onCreate={handleCreateUser}
      />

      <UserPanel
        user={selectedUser}
        note={note}
        onClose={() => setSelectedUser(null)}
        onNoteChange={setNote}
        onSaveNote={handleSaveNote}
        onSuspend={handleSuspend}
        onActivate={handleActivate}
        onPromote={handlePromote}
        onResetPassword={handleResetPassword}
      />
    </DashboardLayout>
  );
}