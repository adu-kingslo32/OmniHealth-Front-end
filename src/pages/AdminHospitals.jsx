import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const ALL_HOSPITALS = [
  { id:1,  name:'Central General Hospital',  location:'Yaoundé',   doctors:42, patients:1820, plan:'Pro',        status:'active',   joined:'Jan 12, 2025', revenue:'450,000 XAF' },
  { id:2,  name:'Douala Specialist Clinic',   location:'Douala',    doctors:67, patients:3104, plan:'Enterprise', status:'active',   joined:'Feb 3, 2025',  revenue:'980,000 XAF' },
  { id:3,  name:'Bamenda Children Hospital',  location:'Bamenda',   doctors:28, patients:940,  plan:'Basic',      status:'active',   joined:'Mar 18, 2025', revenue:'210,000 XAF' },
  { id:4,  name:'Garoua Regional Clinic',     location:'Garoua',    doctors:19, patients:620,  plan:'Pro',        status:'active',   joined:'Apr 5, 2025',  revenue:'380,000 XAF' },
  { id:5,  name:'Ebolowa District Hospital',  location:'Ebolowa',   doctors:11, patients:310,  plan:'Basic',      status:'active',   joined:'Apr 22, 2025', revenue:'120,000 XAF' },
  { id:6,  name:'Maroua Eye Centre',          location:'Maroua',    doctors:8,  patients:205,  plan:'Basic',      status:'suspended',joined:'May 1, 2025',  revenue:'90,000 XAF' },
  { id:7,  name:'Ngaoundéré Poly Clinic',     location:'Ngaoundéré',doctors:22, patients:510,  plan:'Pro',        status:'active',   joined:'May 14, 2025', revenue:'310,000 XAF' },
  { id:8,  name:'Buea Medical Centre',        location:'Buea',      doctors:15, patients:430,  plan:'Basic',      status:'active',   joined:'Jun 2, 2025',  revenue:'155,000 XAF' },
  { id:9,  name:'Kumba Referral Hospital',    location:'Kumba',     doctors:31, patients:870,  plan:'Pro',        status:'active',   joined:'Jun 8, 2025',  revenue:'420,000 XAF' },
  { id:10, name:'Limbe District Hospital',    location:'Limbe',     doctors:18, patients:490,  plan:'Basic',      status:'active',   joined:'Jun 9, 2025',  revenue:'140,000 XAF' },
];

const PLAN_COLORS = {
  Basic:      'bg-gray-100 text-gray-600 border-gray-200',
  Pro:        'bg-teal-pale text-teal border-teal-light/40',
  Enterprise: 'bg-accent-light text-amber-700 border-accent/30',
};
const STATUS_COLORS = {
  active:    'bg-green-50 text-green-700 border-green-200',
  suspended: 'bg-red-50 text-red-600 border-red-200',
  pending:   'bg-amber-50 text-amber-700 border-amber-200',
};

function HospitalDetailModal({ hospital, onClose }) {
  if (!hospital) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-3xl shadow-card-lg w-full max-w-lg p-8 animate-fadeUp1"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="w-14 h-14 rounded-2xl bg-teal-pale flex items-center justify-center mb-3">
              <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2" className="w-6 h-6">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
              </svg>
            </div>
            <h2 className="font-display text-xl font-bold text-navy">{hospital.name}</h2>
            <p className="text-sm text-textmuted">{hospital.location}</p>
          </div>
          <button onClick={onClose} className="text-textmuted hover:text-navy transition-colors p-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4 mb-6">
          {[
            ['Doctors', hospital.doctors],
            ['Patients', hospital.patients],
            ['Joined', hospital.joined],
            ['Revenue', hospital.revenue],
          ].map(([k,v]) => (
            <div key={k} className="bg-offwhite rounded-xl p-4">
              <div className="text-xs text-textmuted font-medium mb-1">{k}</div>
              <div className="font-display font-bold text-navy text-base">{v}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 mb-6">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${PLAN_COLORS[hospital.plan]}`}>{hospital.plan} Plan</span>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${STATUS_COLORS[hospital.status]}`}>{hospital.status}</span>
        </div>
        <div className="flex gap-3">
          <button className="flex-1 bg-teal text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-teal-dark transition-colors">
            Visit Portal
          </button>
          <button className="flex-1 border border-gray-200 text-navy py-2.5 rounded-xl text-sm font-semibold hover:bg-offwhite transition-colors">
            {hospital.status === 'suspended' ? 'Reactivate' : 'Suspend'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminHospitals() {
  const [search, setSearch] = useState('');
  const [filterPlan, setFilterPlan] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = ALL_HOSPITALS.filter(h => {
    const q = search.toLowerCase();
    const matchQ = h.name.toLowerCase().includes(q) || h.location.toLowerCase().includes(q);
    const matchPlan = filterPlan === 'all' || h.plan === filterPlan;
    const matchSt = filterStatus === 'all' || h.status === filterStatus;
    return matchQ && matchPlan && matchSt;
  });

  return (
    <DashboardLayout title="Hospitals" subtitle="All registered hospitals on the OmniHealth platform">
      {/* Stats strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label:'Total Hospitals', value: ALL_HOSPITALS.length, color:'#0a9396' },
          { label:'Active', value: ALL_HOSPITALS.filter(h=>h.status==='active').length, color:'#22c55e' },
          { label:'Suspended', value: ALL_HOSPITALS.filter(h=>h.status==='suspended').length, color:'#ef4444' },
          { label:'Total Doctors', value: ALL_HOSPITALS.reduce((s,h)=>s+h.doctors,0).toLocaleString(), color:'#ee9b00' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className="font-display text-2xl font-bold text-navy mb-1" style={{ color: s.color }}>{s.value}</div>
            <div className="text-xs text-textmuted font-medium">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-4 border-b border-gray-100">
          <div className="relative flex-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textmuted">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all bg-offwhite"
              placeholder="Search by name or location…"
              value={search} onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            {['all','Basic','Pro','Enterprise'].map(p => (
              <button key={p} onClick={() => setFilterPlan(p)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${filterPlan===p ? 'bg-navy text-white' : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'}`}>
                {p === 'all' ? 'All Plans' : p}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {['all','active','suspended'].map(s => (
              <button key={s} onClick={() => setFilterStatus(s)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold capitalize transition-colors ${filterStatus===s ? 'bg-navy text-white' : 'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'}`}>
                {s === 'all' ? 'All Status' : s}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {['Hospital','Location','Doctors','Patients','Plan','Status','Joined',''].map(h => (
                  <th key={h} className="text-left text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((h) => (
                <tr
                  key={h.id}
                  className="border-b border-gray-50 hover:bg-teal-pale/40 cursor-pointer transition-colors group"
                  onClick={() => setSelected(h)}
                >
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-teal-pale flex items-center justify-center flex-shrink-0 text-teal text-xs font-bold">
                        {h.name[0]}
                      </div>
                      <span className="font-medium text-sm text-navy group-hover:text-teal transition-colors">{h.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-sm text-textmuted">{h.location}</td>
                  <td className="px-4 py-3.5 text-sm font-semibold text-navy tabular-nums">{h.doctors}</td>
                  <td className="px-4 py-3.5 text-sm font-semibold text-navy tabular-nums">{h.patients.toLocaleString()}</td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${PLAN_COLORS[h.plan]}`}>{h.plan}</span>
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[h.status]}`}>{h.status}</span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-textmuted whitespace-nowrap">{h.joined}</td>
                  <td className="px-4 py-3.5">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-textmuted group-hover:text-teal transition-colors">
                      <polyline points="9 18 15 12 9 6"/>
                    </svg>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-textmuted text-sm">No hospitals found matching your filters.</div>
          )}
        </div>
        <div className="px-4 py-3 border-t border-gray-100 text-xs text-textmuted">
          Showing {filtered.length} of {ALL_HOSPITALS.length} hospitals
        </div>
      </div>

      {selected && <HospitalDetailModal hospital={selected} onClose={() => setSelected(null)} />}
    </DashboardLayout>
  );
}