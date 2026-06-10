import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';

const MONTHLY_DATA = [
  { label:'Jan', value:18 }, { label:'Feb', value:24 },
  { label:'Mar', value:31 }, { label:'Apr', value:28 },
  { label:'May', value:42 }, { label:'Jun', value:55 },
];
const HOSPITALS = [
  { id:1, name:'Central General Hospital',  location:'Yaoundé',  doctors:42, status:'active',   plan:'Pro',        joined:'Jan 12, 2025' },
  { id:2, name:'Douala Specialist Clinic',  location:'Douala',   doctors:67, status:'active',   plan:'Enterprise', joined:'Feb 3, 2025' },
  { id:3, name:'Bamenda Children Hospital', location:'Bamenda',  doctors:28, status:'active',   plan:'Basic',      joined:'Mar 18, 2025' },
  { id:4, name:'Garoua Regional Clinic',    location:'Garoua',   doctors:19, status:'pending',  plan:'Pro',        joined:'Apr 5, 2025' },
  { id:5, name:'Ebolowa District Hospital', location:'Ebolowa',  doctors:11, status:'pending',  plan:'Basic',      joined:'Apr 22, 2025' },
  { id:6, name:'Maroua Eye Centre',         location:'Maroua',   doctors:8,  status:'rejected', plan:'—',          joined:'May 1, 2025' },
];
const ACTIVITY = [
  { icon:'🏥', text:'Garoua Regional Clinic submitted registration documents',     time:'2h ago',  link:'/admin/approvals' },
  { icon:'✅', text:'Douala Specialist Clinic subscription renewed (Enterprise)',   time:'5h ago',  link:'/admin/subscriptions' },
  { icon:'⚠️', text:'Maroua Eye Centre registration was rejected — incomplete docs',time:'1d ago',  link:'/admin/approvals' },
  { icon:'👤', text:'New doctor account created at Central General Hospital',       time:'1d ago',  link:'/admin/users' },
  { icon:'💳', text:'Bamenda Children Hospital plan upgraded to Basic',             time:'2d ago',  link:'/admin/subscriptions' },
];
const STATUS_MAP = {
  active:   'bg-green-50 text-green-700 border-green-200',
  pending:  'bg-amber-50 text-amber-700 border-amber-200',
  rejected: 'bg-red-50 text-red-600 border-red-200',
};
const PLAN_MAP = {
  Basic:'bg-gray-100 text-gray-600 border-gray-200',
  Pro:'bg-teal-pale text-teal border-teal-light/40',
  Enterprise:'bg-accent-light text-amber-700 border-accent/30',
  '—':'bg-gray-100 text-gray-400 border-gray-200',
};

function StatCard({ label, value, change, changeType, icon, accent, to }) {
  const navigate = useNavigate();
  const isUp = changeType === 'up';
  return (
    <div
      onClick={() => navigate(to)}
      className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-card cursor-pointer hover:border-teal-light/50 transition-all duration-200 group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: accent + '22' }}>
          <span style={{ color: accent }}>{icon}</span>
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-full flex items-center gap-1 ${isUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-500'}`}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-3 h-3">
            {isUp ? <><line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/></> : <><line x1="12" y1="5" x2="12" y2="19"/><polyline points="19 12 12 19 5 12"/></>}
          </svg>
          {change}
        </span>
      </div>
      <div className="font-display text-3xl font-bold text-navy tracking-tight mb-0.5 group-hover:text-teal transition-colors">{value}</div>
      <div className="text-xs text-textmuted font-medium flex items-center gap-1">
        {label}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity ml-1"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = HOSPITALS.filter(h => {
    const matchSearch = h.name.toLowerCase().includes(search.toLowerCase()) || h.location.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || h.status === filterStatus;
    return matchSearch && matchStatus;
  });

  return (
    <DashboardLayout title="Super Admin Dashboard" subtitle="Welcome back — here's what's happening across OmniHealth today">

      {/* Stat cards — all clickable */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard label="Total Hospitals" value="200" change="12% this month" changeType="up" accent="#0a9396" to="/admin/hospitals"
          icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>} />
        <StatCard label="Active Doctors" value="1,438" change="8% this month" changeType="up" accent="#ee9b00" to="/admin/users"
          icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>} />
        <StatCard label="Appointments Today" value="1,248" change="3% vs yesterday" changeType="up" accent="#7b1fa2" to="/admin/analytics"
          icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>} />
        <StatCard label="Pending Approvals" value="4" change="2 new today" changeType="up" accent="#c62828" to="/admin/approvals"
          icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
        {/* Registrations bar chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-card transition-shadow cursor-pointer" onClick={()=>navigate('/admin/analytics')}>
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="font-display font-bold text-navy text-base">Hospital Registrations</h3>
              <p className="text-xs text-textmuted mt-0.5">Monthly registrations — 2025</p>
            </div>
            <span className="text-xs bg-teal-pale text-teal font-semibold px-3 py-1 rounded-full">+55 this month</span>
          </div>
          <div className="flex items-end gap-2 h-36 mb-3">
            {MONTHLY_DATA.map((d, i) => {
              const pct = (d.value / 55) * 120;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <span className="text-[0.6rem] text-textmuted font-medium">{d.value}</span>
                  <div className="w-full rounded-t-lg transition-all duration-700" style={{
                    height: `${pct}px`,
                    background: i === MONTHLY_DATA.length-1 ? 'linear-gradient(180deg,#0a9396,#005f73)' : '#e9f5f5',
                    border: i === MONTHLY_DATA.length-1 ? 'none' : '1px solid #94d2bd44',
                  }} />
                  <span className="text-[0.6rem] text-textmuted">{d.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Plan distribution — clickable to subscriptions */}
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-card transition-shadow cursor-pointer" onClick={()=>navigate('/admin/subscriptions')}>
          <h3 className="font-display font-bold text-navy text-base mb-1">Plan Distribution</h3>
          <p className="text-xs text-textmuted mb-5">Active subscriptions by plan</p>
          <div className="flex flex-col gap-3">
            {[['Basic',82,200,'#94d2bd'],['Pro',94,200,'#0a9396'],['Enterprise',24,200,'#ee9b00']].map(([name,val,total,color])=>(
              <div key={name}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-navy">{name}</span>
                  <span className="text-textmuted">{val} hospitals</span>
                </div>
                <div className="h-2 bg-offwhite rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width:`${(val/total)*100}%`, background:color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-gray-100 grid grid-cols-3 gap-2">
            {[['Basic','15k XAF'],['Pro','45k XAF'],['Enterprise','120k XAF']].map(([p,price])=>(
              <div key={p} className="text-center">
                <div className="text-xs font-semibold text-navy">{p}</div>
                <div className="text-[0.65rem] text-textmuted">{price}/mo</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Hospital table + activity feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Hospital table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-4 border-b border-gray-100">
            <h3 className="font-display font-bold text-navy text-sm flex-1">Recent Hospitals</h3>
            <div className="relative">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textmuted">
                <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
              <input className="pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-xs focus:outline-none focus:ring-2 focus:ring-teal/30 bg-offwhite w-48"
                placeholder="Search…" value={search} onChange={e=>setSearch(e.target.value)} />
            </div>
            <div className="flex gap-1">
              {['all','active','pending','rejected'].map(s=>(
                <button key={s} onClick={()=>setFilterStatus(s)}
                  className={`px-2.5 py-1.5 rounded-lg text-[0.7rem] font-semibold capitalize transition-colors ${filterStatus===s?'bg-navy text-white':'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'}`}>
                  {s==='all'?'All':s}
                </button>
              ))}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-gray-100">
                {['Hospital','Doctors','Plan','Status','Joined',''].map(h=>(
                  <th key={h} className="text-left text-[0.65rem] font-semibold uppercase tracking-wider text-textmuted px-4 py-2.5 whitespace-nowrap">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {filtered.map(h=>(
                  <tr key={h.id} onClick={()=>navigate('/admin/hospitals')}
                    className="border-b border-gray-50 hover:bg-teal-pale/40 cursor-pointer transition-colors group">
                    <td className="px-4 py-3">
                      <div className="font-medium text-xs text-navy group-hover:text-teal transition-colors">{h.name}</div>
                      <div className="text-[0.65rem] text-textmuted">{h.location}</div>
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold text-navy tabular-nums">{h.doctors}</td>
                    <td className="px-4 py-3"><span className={`text-[0.65rem] font-semibold px-2 py-0.5 rounded-full border ${PLAN_MAP[h.plan]}`}>{h.plan}</span></td>
                    <td className="px-4 py-3"><span className={`text-[0.65rem] font-semibold px-2 py-0.5 rounded-full border capitalize ${STATUS_MAP[h.status]}`}>{h.status}</span></td>
                    <td className="px-4 py-3 text-[0.65rem] text-textmuted whitespace-nowrap">{h.joined}</td>
                    <td className="px-4 py-3"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5 text-textmuted group-hover:text-teal transition-colors"><polyline points="9 18 15 12 9 6"/></svg></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-4 py-2.5 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-textmuted">Showing {filtered.length} of 200 hospitals</span>
            <button onClick={()=>navigate('/admin/hospitals')} className="text-xs text-teal font-semibold hover:text-teal-dark transition-colors flex items-center gap-1">
              View all <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><polyline points="9 18 15 12 9 6"/></svg>
            </button>
          </div>
        </div>

        {/* Activity feed */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-display font-bold text-navy text-sm mb-4">Recent Activity</h3>
          <div className="flex flex-col gap-0.5">
            {ACTIVITY.map((a, i) => (
              <div key={i} onClick={()=>navigate(a.link)}
                className="flex gap-3 p-3 rounded-xl hover:bg-teal-pale/50 cursor-pointer transition-colors group">
                <span className="text-base flex-shrink-0 mt-0.5">{a.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-navy leading-snug group-hover:text-teal transition-colors">{a.text}</div>
                  <div className="text-[0.65rem] text-textmuted mt-1">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
          <button onClick={()=>navigate('/admin/analytics')} className="mt-3 w-full text-xs text-teal font-semibold hover:text-teal-dark transition-colors text-center py-2 border-t border-gray-100 flex items-center justify-center gap-1">
            View all activity <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3 h-3"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}