import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const PLANS = [
  { name:'Basic',      price:'15,000 XAF/mo',  hospitals:82,  features:['Up to 10 doctors','Appointment management','Patient portal','Email support'] },
  { name:'Pro',        price:'45,000 XAF/mo',  hospitals:94,  features:['Up to 50 doctors','Everything in Basic','Analytics dashboard','SMS notifications','Priority support'] },
  { name:'Enterprise', price:'120,000 XAF/mo', hospitals:24,  features:['Unlimited doctors','Everything in Pro','Custom subdomain','Dedicated support','API access'] },
];

const SUBS = [
  { id:1,  hospital:'Central General Hospital',  plan:'Pro',        status:'active',   amount:'45,000 XAF',  renewal:'Jul 12, 2025',  paid:'Jun 12, 2025' },
  { id:2,  hospital:'Douala Specialist Clinic',  plan:'Enterprise', status:'active',   amount:'120,000 XAF', renewal:'Jul 3, 2025',   paid:'Jun 3, 2025' },
  { id:3,  hospital:'Bamenda Children Hospital', plan:'Basic',      status:'active',   amount:'15,000 XAF',  renewal:'Jul 18, 2025',  paid:'Jun 18, 2025' },
  { id:4,  hospital:'Garoua Regional Clinic',    plan:'Pro',        status:'active',   amount:'45,000 XAF',  renewal:'Jul 5, 2025',   paid:'Jun 5, 2025' },
  { id:5,  hospital:'Ebolowa District Hospital', plan:'Basic',      status:'active',   amount:'15,000 XAF',  renewal:'Jul 22, 2025',  paid:'Jun 22, 2025' },
  { id:6,  hospital:'Maroua Eye Centre',         plan:'Basic',      status:'overdue',  amount:'15,000 XAF',  renewal:'Jun 1, 2025',   paid:'May 1, 2025' },
  { id:7,  hospital:'Ngaoundéré Poly Clinic',    plan:'Pro',        status:'active',   amount:'45,000 XAF',  renewal:'Jul 14, 2025',  paid:'Jun 14, 2025' },
  { id:8,  hospital:'Buea Medical Centre',       plan:'Basic',      status:'expiring', amount:'15,000 XAF',  renewal:'Jun 12, 2025',  paid:'May 12, 2025' },
];

const PLAN_COLORS = {
  Basic:'bg-gray-100 text-gray-600 border-gray-200',
  Pro:'bg-teal-pale text-teal border-teal-light/40',
  Enterprise:'bg-accent-light text-amber-700 border-accent/30',
};
const STATUS_COLORS = {
  active:   'bg-green-50 text-green-700 border-green-200',
  overdue:  'bg-red-50 text-red-600 border-red-200',
  expiring: 'bg-amber-50 text-amber-700 border-amber-200',
};

function SubModal({ sub, onClose }) {
  if (!sub) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" />
      <div className="relative bg-white rounded-3xl shadow-card-lg w-full max-w-md p-8 animate-fadeUp1" onClick={e=>e.stopPropagation()}>
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="font-display text-xl font-bold text-navy">{sub.hospital}</h2>
            <p className="text-sm text-textmuted">Subscription Details</p>
          </div>
          <button onClick={onClose} className="text-textmuted hover:text-navy p-1 transition-colors">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[['Plan',sub.plan],['Amount',sub.amount],['Last Payment',sub.paid],['Renewal Date',sub.renewal]].map(([k,v])=>(
            <div key={k} className="bg-offwhite rounded-xl p-4">
              <div className="text-xs text-textmuted font-medium mb-1">{k}</div>
              <div className="font-semibold text-navy text-sm">{v}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 mb-6">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${PLAN_COLORS[sub.plan]}`}>{sub.plan} Plan</span>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${STATUS_COLORS[sub.status]}`}>{sub.status}</span>
        </div>
        <div className="flex gap-3">
          <button className="flex-1 bg-teal text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-teal-dark transition-colors">Upgrade Plan</button>
          <button className="flex-1 border border-gray-200 text-navy py-2.5 rounded-xl text-sm font-semibold hover:bg-offwhite transition-colors">Send Reminder</button>
        </div>
      </div>
    </div>
  );
}

export default function AdminSubscriptions() {
  const [selected, setSelected] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const filtered = SUBS.filter(s => filterStatus === 'all' || s.status === filterStatus);
  const selectedSub = selected ? SUBS.find(s => s.id === selected) : null;
  const totalRevenue = '3,285,000 XAF';

  return (
    <DashboardLayout title="Subscriptions" subtitle="Monitor plan usage and billing across all hospitals">
      {/* Plan cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {PLANS.map(p => (
          <div key={p.name} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 hover:shadow-card transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${PLAN_COLORS[p.name]}`}>{p.name}</span>
                <div className="font-display text-2xl font-bold text-navy mt-3">{p.hospitals}</div>
                <div className="text-xs text-textmuted">hospitals subscribed</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-textmuted font-medium">{p.price}</div>
              </div>
            </div>
            <ul className="space-y-1.5">
              {p.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-xs text-textsec">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#0a9396" strokeWidth="2.5" className="w-3.5 h-3.5 flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Revenue strip */}
      <div className="bg-navy rounded-2xl p-5 mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="text-white/50 text-xs font-medium mb-1 uppercase tracking-wider">Monthly Recurring Revenue</div>
          <div className="font-display text-3xl font-bold text-white">{totalRevenue}</div>
        </div>
        <div className="flex gap-6">
          {[['Overdue',SUBS.filter(s=>s.status==='overdue').length],['Expiring Soon',SUBS.filter(s=>s.status==='expiring').length]].map(([l,v])=>(
            <div key={l}>
              <div className="font-display text-xl font-bold text-teal-light">{v}</div>
              <div className="text-white/50 text-xs">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <h3 className="font-display font-bold text-navy text-sm">All Subscriptions</h3>
          <div className="flex gap-2">
            {['all','active','expiring','overdue'].map(s=>(
              <button key={s} onClick={()=>setFilterStatus(s)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-colors ${filterStatus===s?'bg-navy text-white':'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'}`}>
                {s==='all'?'All':s}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-gray-100">
              {['Hospital','Plan','Amount','Last Payment','Renewal','Status',''].map(h=>(
                <th key={h} className="text-left text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted px-4 py-3 whitespace-nowrap">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {filtered.map(s=>(
                <tr key={s.id} onClick={()=>setSelected(s.id)} className="border-b border-gray-50 hover:bg-teal-pale/40 cursor-pointer transition-colors group">
                  <td className="px-4 py-3.5 font-medium text-sm text-navy group-hover:text-teal transition-colors">{s.hospital}</td>
                  <td className="px-4 py-3.5"><span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${PLAN_COLORS[s.plan]}`}>{s.plan}</span></td>
                  <td className="px-4 py-3.5 text-sm font-semibold text-navy tabular-nums">{s.amount}</td>
                  <td className="px-4 py-3.5 text-xs text-textmuted">{s.paid}</td>
                  <td className="px-4 py-3.5 text-xs text-textmuted">{s.renewal}</td>
                  <td className="px-4 py-3.5"><span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[s.status]}`}>{s.status}</span></td>
                  <td className="px-4 py-3.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-textmuted group-hover:text-teal transition-colors"><polyline points="9 18 15 12 9 6"/></svg></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      {selectedSub && <SubModal sub={selectedSub} onClose={()=>setSelected(null)} />}
    </DashboardLayout>
  );
}