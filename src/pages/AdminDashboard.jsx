import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

/* ── Stat card ──────────────────────────────────────────────────── */
function StatCard({ label, value, change, changeType, icon, accent }) {
  const isUp = changeType === 'up';
  return (
    <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-card transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: accent + '22' }}
        >
          <span style={{ color: accent }}>{icon}</span>
        </div>
        <span
          className={`text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1 ${
            isUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'
          }`}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3">
            {isUp
              ? <><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></>
              : <><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></>
            }
          </svg>
          {change}
        </span>
      </div>
      <div className="font-display text-3xl font-bold text-navy tracking-tight mb-0.5">{value}</div>
      <div className="text-xs text-textmuted font-medium">{label}</div>
    </div>
  );
}

/* ── Mini bar chart (pure CSS) ─────────────────────────────────── */
function MiniBar({ data, color }) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="flex items-end gap-1 h-16">
      {data.map((d, i) => (
        <div key={i} className="flex-1 flex flex-col items-center gap-1">
          <div
            className="w-full rounded-t-sm transition-all duration-500"
            style={{
              height: `${(d.value / max) * 52}px`,
              background: color,
              opacity: i === data.length - 1 ? 1 : 0.45 + i * 0.08,
            }}
          />
        </div>
      ))}
    </div>
  );
}

/* ── Status badge ───────────────────────────────────────────────── */
function StatusBadge({ status }) {
  const map = {
    active:   'bg-green-50 text-green-700 border-green-200',
    pending:  'bg-amber-50 text-amber-700 border-amber-200',
    rejected: 'bg-red-50 text-red-600 border-red-200',
    expired:  'bg-gray-100 text-gray-500 border-gray-200',
  };
  return (
    <span className={`text-[0.68rem] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${map[status] ?? map.active}`}>
      {status}
    </span>
  );
}

/* ── Main dashboard ─────────────────────────────────────────────── */
const MONTHLY_DATA = [
  { label: 'Jan', value: 18 }, { label: 'Feb', value: 24 },
  { label: 'Mar', value: 31 }, { label: 'Apr', value: 28 },
  { label: 'May', value: 42 }, { label: 'Jun', value: 55 },
];

const HOSPITALS = [
  { id: 1, name: 'Central General Hospital',  location: 'Yaoundé',  doctors: 42, status: 'active',   plan: 'Pro',   joined: 'Jan 12, 2025' },
  { id: 2, name: 'Douala Specialist Clinic',  location: 'Douala',   doctors: 67, status: 'active',   plan: 'Enterprise', joined: 'Feb 3, 2025' },
  { id: 3, name: 'Bamenda Children Hospital', location: 'Bamenda',  doctors: 28, status: 'active',   plan: 'Basic', joined: 'Mar 18, 2025' },
  { id: 4, name: 'Garoua Regional Clinic',    location: 'Garoua',   doctors: 19, status: 'pending',  plan: 'Pro',   joined: 'Apr 5, 2025' },
  { id: 5, name: 'Ebolowa District Hospital', location: 'Ebolowa',  doctors: 11, status: 'pending',  plan: 'Basic', joined: 'Apr 22, 2025' },
  { id: 6, name: 'Maroua Eye Centre',         location: 'Maroua',   doctors: 8,  status: 'rejected', plan: '—',     joined: 'May 1, 2025' },
];

const ACTIVITY = [
  { icon: '🏥', text: 'Garoua Regional Clinic submitted registration documents', time: '2h ago', type: 'info' },
  { icon: '✅', text: 'Douala Specialist Clinic subscription renewed (Enterprise)', time: '5h ago', type: 'success' },
  { icon: '⚠️', text: 'Maroua Eye Centre registration was rejected — incomplete docs', time: '1d ago', type: 'warning' },
  { icon: '👤', text: 'New doctor account created at Central General Hospital', time: '1d ago', type: 'info' },
  { icon: '💳', text: 'Bamenda Children Hospital plan upgraded to Basic', time: '2d ago', type: 'success' },
];

export default function AdminDashboard() {
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = HOSPITALS.filter((h) => {
    const matchSearch = h.name.toLowerCase().includes(search.toLowerCase()) ||
                        h.location.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || h.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <DashboardLayout
      title="Super Admin Dashboard"
      subtitle="Welcome back — here's what's happening across OmniHealth today"
    >
      {/* ── Stat cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Total Hospitals"
          value="200"
          change="12% this month"
          changeType="up"
          accent="#0a9396"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
              <polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
          }
        />
        <StatCard
          label="Active Doctors"
          value="1,438"
          change="8% this month"
          changeType="up"
          accent="#ee9b00"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 00-3-3.87"/>
              <path d="M16 3.13a4 4 0 010 7.75"/>
            </svg>
          }
        />
        <StatCard
          label="Appointments Today"
          value="1,248"
          change="3% vs yesterday"
          changeType="up"
          accent="#7b1fa2"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          }
        />
        <StatCard
          label="Pending Approvals"
          value="4"
          change="2 new today"
          changeType="up"
          accent="#c62828"
          icon={
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          }
        />
      </div>

      {/* ── Charts row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">

        {/* Registrations chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="font-display font-bold text-navy text-base">Hospital Registrations</h3>
              <p className="text-xs text-textmuted mt-0.5">Monthly registrations — 2025</p>
            </div>
            <span className="text-xs bg-teal-pale text-teal font-semibold px-3 py-1 rounded-full">+55 this month</span>
          </div>
          <div className="flex items-end gap-2 h-36 mb-3">
            {MONTHLY_DATA.map((d, i) => {
              const max = 55;
              const pct = (d.value / max) * 120;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[0.6rem] text-textmuted font-medium">{d.value}</span>
                  <div
                    className="w-full rounded-t-lg transition-all duration-700"
                    style={{
                      height: `${pct}px`,
                      background: i === MONTHLY_DATA.length - 1
                        ? 'linear-gradient(180deg,#0a9396,#005f73)'
                        : '#e9f5f5',
                      border: i === MONTHLY_DATA.length - 1 ? 'none' : '1px solid #94d2bd44',
                    }}
                  />
                  <span className="text-[0.6rem] text-textmuted">{d.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Plan distribution */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <h3 className="font-display font-bold text-navy text-base mb-1">Plan Distribution</h3>
          <p className="text-xs text-textmuted mb-6">Active subscription plans</p>

          {[
            { plan: 'Enterprise', count: 42, color: '#0a9396', pct: 21 },
            { plan: 'Pro',        count: 98, color: '#ee9b00', pct: 49 },
            { plan: 'Basic',      count: 60, color: '#7b1fa2', pct: 30 },
          ].map((p) => (
            <div key={p.plan} className="mb-4">
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-medium text-navy">{p.plan}</span>
                <span className="text-textmuted">{p.count} hospitals</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${p.pct}%`, background: p.color }}
                />
              </div>
            </div>
          ))}

          <div className="mt-6 pt-4 border-t border-gray-100">
            <div className="text-xs text-textmuted mb-1">Monthly Revenue</div>
            <div className="font-display text-2xl font-bold text-navy">XAF 4.2M</div>
            <div className="text-xs text-green-600 font-medium mt-0.5">↑ 18% vs last month</div>
          </div>
        </div>
      </div>

      {/* ── Hospitals table + activity feed ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">

        {/* Table */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          {/* Table header */}
          <div className="px-6 py-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center gap-3">
            <div>
              <h3 className="font-display font-bold text-navy text-base">All Hospitals</h3>
              <p className="text-xs text-textmuted">Manage and monitor hospital accounts</p>
            </div>
            <div className="sm:ml-auto flex gap-2 flex-wrap">
              {/* Search */}
              <div className="relative">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-textmuted">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input
                  type="text"
                  placeholder="Search hospitals…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-8 pr-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all w-40"
                />
              </div>
              {/* Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="text-xs border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all text-navy bg-white"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Table body */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/60">
                  <th className="text-left text-[0.68rem] font-semibold text-textmuted uppercase tracking-wider px-6 py-3">Hospital</th>
                  <th className="text-left text-[0.68rem] font-semibold text-textmuted uppercase tracking-wider px-4 py-3 hidden sm:table-cell">Plan</th>
                  <th className="text-left text-[0.68rem] font-semibold text-textmuted uppercase tracking-wider px-4 py-3 hidden md:table-cell">Doctors</th>
                  <th className="text-left text-[0.68rem] font-semibold text-textmuted uppercase tracking-wider px-4 py-3">Status</th>
                  <th className="text-left text-[0.68rem] font-semibold text-textmuted uppercase tracking-wider px-4 py-3 hidden lg:table-cell">Joined</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((h) => (
                  <tr key={h.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="px-6 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-teal-pale flex items-center justify-center flex-shrink-0 text-teal text-xs font-bold">
                          {h.name[0]}
                        </div>
                        <div>
                          <div className="font-medium text-navy text-xs">{h.name}</div>
                          <div className="text-textmuted text-[0.65rem]">{h.location}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 hidden sm:table-cell">
                      <span className="text-xs font-medium text-navy">{h.plan}</span>
                    </td>
                    <td className="px-4 py-3.5 hidden md:table-cell">
                      <span className="text-xs text-navy">{h.doctors}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <StatusBadge status={h.status} />
                    </td>
                    <td className="px-4 py-3.5 text-xs text-textmuted hidden lg:table-cell">{h.joined}</td>
                    <td className="px-4 py-3.5">
                      <button className="text-teal hover:text-teal-dark text-xs font-semibold transition-colors whitespace-nowrap">
                        View →
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-10 text-center text-xs text-textmuted">
                      No hospitals match your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-textmuted">Showing {filtered.length} of {HOSPITALS.length} hospitals</span>
            <button className="text-xs text-teal font-semibold hover:text-teal-dark transition-colors">
              View all hospitals →
            </button>
          </div>
        </div>

        {/* Activity feed */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-display font-bold text-navy text-base">Recent Activity</h3>
            <p className="text-xs text-textmuted mt-0.5">Latest system events</p>
          </div>
          <ul className="divide-y divide-gray-50">
            {ACTIVITY.map((a, i) => (
              <li key={i} className="px-5 py-4 flex gap-3 items-start hover:bg-gray-50/50 transition-colors">
                <span className="text-lg flex-shrink-0 mt-0.5">{a.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-navy leading-relaxed">{a.text}</p>
                  <p className="text-[0.65rem] text-textmuted mt-1">{a.time}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="px-5 py-3 border-t border-gray-100">
            <button className="text-xs text-teal font-semibold hover:text-teal-dark transition-colors">
              View all activity →
            </button>
          </div>
        </div>
      </div>

      {/* ── Quick actions ── */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Approve Hospital',   icon: '✅', color: '#0a9396', bg: '#e9f5f5' },
          { label: 'Add Admin User',     icon: '👤', color: '#7b1fa2', bg: '#f3e5f5' },
          { label: 'View Reports',       icon: '📊', color: '#ee9b00', bg: '#fff8e1' },
          { label: 'System Settings',    icon: '⚙️', color: '#c62828', bg: '#fce4ec' },
        ].map((action) => (
          <button
            key={action.label}
            className="flex items-center gap-3 px-4 py-3.5 rounded-xl border border-gray-100 bg-white hover:shadow-card transition-all duration-200 text-left group"
          >
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
              style={{ background: action.bg }}
            >
              {action.icon}
            </span>
            <span className="text-xs font-semibold text-navy">{action.label}</span>
          </button>
        ))}
      </div>
    </DashboardLayout>
  );
}
