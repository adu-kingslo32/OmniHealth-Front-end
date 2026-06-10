import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const MONTHLY = [
  { month:'Jan', hospitals:18, appointments:3400, revenue:810000 },
  { month:'Feb', hospitals:24, appointments:4200, revenue:1080000 },
  { month:'Mar', hospitals:31, appointments:5800, revenue:1395000 },
  { month:'Apr', hospitals:28, appointments:5100, revenue:1260000 },
  { month:'May', hospitals:42, appointments:7300, revenue:1890000 },
  { month:'Jun', hospitals:55, appointments:9100, revenue:2475000 },
];

const TOP_HOSPITALS = [
  { name:'Douala Specialist Clinic',  appointments:3104, doctors:67, revenue:'980,000 XAF', growth:'+18%' },
  { name:'Central General Hospital',  appointments:1820, doctors:42, revenue:'450,000 XAF', growth:'+12%' },
  { name:'Ngaoundéré Poly Clinic',    appointments:1340, doctors:22, revenue:'310,000 XAF', growth:'+22%' },
  { name:'Kumba Referral Hospital',   appointments:870,  doctors:31, revenue:'420,000 XAF', growth:'+9%' },
  { name:'Garoua Regional Clinic',    appointments:620,  doctors:19, revenue:'380,000 XAF', growth:'+15%' },
];

function BarChart({ data, field, color }) {
  const max = Math.max(...data.map(d => d[field]));
  return (
    <div className="flex items-end gap-2 h-32 mt-4">
      {data.map((d, i) => {
        const pct = (d[field] / max) * 100;
        const isLast = i === data.length - 1;
        return (
          <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
            <span className="text-[0.6rem] text-textmuted font-medium tabular-nums">
              {field === 'revenue' ? `${(d[field]/1000).toFixed(0)}k` : d[field]}
            </span>
            <div
              className="w-full rounded-t-lg transition-all duration-700"
              style={{
                height: `${pct * 0.9}px`,
                background: isLast ? `linear-gradient(180deg,${color},${color}cc)` : `${color}33`,
                border: isLast ? 'none' : `1px solid ${color}44`,
                minHeight: '4px',
              }}
            />
            <span className="text-[0.6rem] text-textmuted">{d.month}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function AdminAnalytics() {
  const [period, setPeriod] = useState('6m');
  const data = period === '3m' ? MONTHLY.slice(-3) : MONTHLY;
  const totalRevenue = data.reduce((s,d) => s + d.revenue, 0);
  const totalAppts = data.reduce((s,d) => s + d.appointments, 0);

  return (
    <DashboardLayout title="Analytics" subtitle="Platform-wide performance metrics and growth trends">
      {/* Period toggle */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-xs text-textmuted font-medium">Period:</span>
        {[['3m','3 Months'],['6m','6 Months']].map(([v,l]) => (
          <button
            key={v}
            onClick={() => setPeriod(v)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              period===v
                ? 'bg-navy text-white'
                : 'bg-white border border-gray-200 text-textmuted hover:bg-teal-pale hover:text-teal'
            }`}
          >
            {l}
          </button>
        ))}
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label:'Total Revenue', value:`${(totalRevenue/1000000).toFixed(2)}M XAF`, change:'+14%', color:'#0a9396' },
          { label:'Total Appointments', value:totalAppts.toLocaleString(), change:'+21%', color:'#7c3aed' },
          { label:'New Hospitals', value:data.reduce((s,d)=>s+d.hospitals,0), change:'+8%', color:'#ee9b00' },
          { label:'Avg Revenue/Hospital', value:`${Math.round(totalRevenue/200/1000)}k XAF`, change:'+5%', color:'#16a34a' },
        ].map(k => (
          <div key={k.label} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <div className="font-display text-2xl font-bold mb-1" style={{color:k.color}}>{k.value}</div>
            <div className="text-xs text-textmuted mb-2">{k.label}</div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-green-50 text-green-600">{k.change}</span>
          </div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-display font-bold text-navy text-sm">Hospital Registrations</h3>
              <p className="text-xs text-textmuted mt-0.5">New hospitals per month</p>
            </div>
            <span className="text-xs bg-teal-pale text-teal font-semibold px-3 py-1 rounded-full">+55 Jun</span>
          </div>
          <BarChart data={data} field="hospitals" color="#0a9396" />
        </div>

        <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-display font-bold text-navy text-sm">Appointment Volume</h3>
              <p className="text-xs text-textmuted mt-0.5">Across all tenant hospitals</p>
            </div>
            <span className="text-xs bg-accent-light text-amber-700 font-semibold px-3 py-1 rounded-full">+9,100 Jun</span>
          </div>
          <BarChart data={data} field="appointments" color="#ee9b00" />
        </div>
      </div>

      {/* Revenue chart */}
      <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-display font-bold text-navy text-sm">Monthly Revenue (XAF)</h3>
            <p className="text-xs text-textmuted mt-0.5">Subscription revenue across all plans</p>
          </div>
          <span className="text-xs bg-green-50 text-green-700 font-semibold px-3 py-1 rounded-full">+2.47M Jun</span>
        </div>
        <BarChart data={data} field="revenue" color="#7c3aed" />
      </div>

      {/* Top hospitals table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h3 className="font-display font-bold text-navy text-sm">Top Performing Hospitals</h3>
          <p className="text-xs text-textmuted mt-0.5">Ranked by total appointments this period</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                {['#','Hospital','Appointments','Doctors','Revenue','Growth'].map(h=>(
                  <th key={h} className="text-left text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted px-4 py-3 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TOP_HOSPITALS.map((h,i) => (
                <tr key={h.name} className="border-b border-gray-50 hover:bg-teal-pale/30 transition-colors">
                  <td className="px-4 py-3.5">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      i===0 ? 'bg-accent text-white' :
                      i===1 ? 'bg-gray-200 text-gray-600' :
                      i===2 ? 'bg-amber-100 text-amber-700' :
                      'bg-offwhite text-textmuted'
                    }`}>
                      {i+1}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 font-medium text-sm text-navy">{h.name}</td>
                  <td className="px-4 py-3.5 text-sm font-semibold text-navy tabular-nums">{h.appointments.toLocaleString()}</td>
                  <td className="px-4 py-3.5 text-sm text-textmuted">{h.doctors}</td>
                  <td className="px-4 py-3.5 text-sm font-semibold text-navy tabular-nums">{h.revenue}</td>
                  <td className="px-4 py-3.5">
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2.5 py-1 rounded-full">{h.growth}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}