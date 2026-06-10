import React, { useState } from 'react';
import DashboardLayout from '../components/DashboardLayout';

const ROLES = { superadmin:'Super Admin', hospitaladmin:'Hospital Admin', doctor:'Doctor' };
const ROLE_COLORS = {
  superadmin:   'bg-purple-50 text-purple-700 border-purple-200',
  hospitaladmin:'bg-teal-pale text-teal border-teal-light/40',
  doctor:       'bg-blue-50 text-blue-700 border-blue-200',
};
const STATUS_COLORS = {
  active:   'bg-green-50 text-green-700 border-green-200',
  inactive: 'bg-gray-100 text-gray-500 border-gray-200',
};

const USERS = [
  { id:1,  name:'Dr. Awa Ndoumbe',       email:'awa@centralgh.cm',    role:'doctor',       hospital:'Central General Hospital', status:'active',   joined:'Jan 15, 2025', lastLogin:'Today' },
  { id:2,  name:'Jean-Paul Mbarga',       email:'jp@centralgh.cm',     role:'hospitaladmin',hospital:'Central General Hospital', status:'active',   joined:'Jan 12, 2025', lastLogin:'Today' },
  { id:3,  name:'Dr. Fatima Bello',       email:'fatima@doulasc.cm',   role:'doctor',       hospital:'Douala Specialist Clinic', status:'active',   joined:'Feb 5, 2025',  lastLogin:'Yesterday' },
  { id:4,  name:'Emmanuel Tabi',          email:'etabi@doulasc.cm',    role:'hospitaladmin',hospital:'Douala Specialist Clinic', status:'active',   joined:'Feb 3, 2025',  lastLogin:'Jun 9, 2025' },
  { id:5,  name:'Dr. Sylvie Atanga',      email:'satanga@bamenda.cm',  role:'doctor',       hospital:'Bamenda Children Hospital',status:'active',   joined:'Mar 20, 2025', lastLogin:'Jun 8, 2025' },
  { id:6,  name:'Patrick Nkemdirim',      email:'pnkemdirim@admin.cm', role:'superadmin',   hospital:'OmniHealth HQ',           status:'active',   joined:'Nov 1, 2024',  lastLogin:'Today' },
  { id:7,  name:'Dr. Hassan Garba',       email:'hgarba@garoua.cm',    role:'doctor',       hospital:'Garoua Regional Clinic',  status:'inactive', joined:'Apr 8, 2025',  lastLogin:'May 20, 2025' },
  { id:8,  name:'Marie-Claire Ekwalla',   email:'mce@ebolowa.cm',      role:'hospitaladmin',hospital:'Ebolowa District Hospital',status:'active',  joined:'Apr 22, 2025', lastLogin:'Jun 7, 2025' },
];

function UserModal({ user, onClose }) {
  if (!user) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-navy/40 backdrop-blur-sm" />
      <div className="relative bg-white rounded-3xl shadow-card-lg w-full max-w-md p-8 animate-fadeUp1" onClick={e=>e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-5 right-5 text-textmuted hover:text-navy transition-colors p-1">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        </button>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-14 h-14 rounded-2xl bg-teal flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
            {user.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-navy">{user.name}</h2>
            <p className="text-sm text-textmuted">{user.email}</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {[['Hospital',user.hospital],['Joined',user.joined],['Last Login',user.lastLogin],['Status',user.status]].map(([k,v])=>(
            <div key={k} className="bg-offwhite rounded-xl p-3">
              <div className="text-xs text-textmuted font-medium mb-1">{k}</div>
              <div className="font-semibold text-navy text-xs capitalize">{v}</div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 mb-6">
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${ROLE_COLORS[user.role]}`}>{ROLES[user.role]}</span>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border capitalize ${STATUS_COLORS[user.status]}`}>{user.status}</span>
        </div>
        <div className="flex gap-3">
          <button className="flex-1 bg-teal text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-teal-dark transition-colors">Send Message</button>
          <button className={`flex-1 border py-2.5 rounded-xl text-sm font-semibold transition-colors ${user.status==='active'?'border-red-200 text-red-600 hover:bg-red-50':'border-green-200 text-green-700 hover:bg-green-50'}`}>
            {user.status==='active'?'Deactivate':'Reactivate'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [selected, setSelected] = useState(null);

  const filtered = USERS.filter(u => {
    const q = search.toLowerCase();
    const matchQ = u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.hospital.toLowerCase().includes(q);
    const matchR = filterRole === 'all' || u.role === filterRole;
    return matchQ && matchR;
  });

  const selectedUser = selected ? USERS.find(u=>u.id===selected) : null;

  return (
    <DashboardLayout title="Users" subtitle="Manage all staff accounts across the OmniHealth network">
      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {[
          {label:'Total Users', value:USERS.length, color:'#0a9396'},
          {label:'Super Admins', value:USERS.filter(u=>u.role==='superadmin').length, color:'#7c3aed'},
          {label:'Hospital Admins', value:USERS.filter(u=>u.role==='hospitaladmin').length, color:'#0a9396'},
          {label:'Doctors', value:USERS.filter(u=>u.role==='doctor').length, color:'#2563eb'},
        ].map(s=>(
          <div key={s.label} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <div className="font-display text-2xl font-bold mb-1" style={{color:s.color}}>{s.value}</div>
            <div className="text-xs text-textmuted font-medium">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-4 border-b border-gray-100">
          <div className="relative flex-1">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textmuted">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal/30 focus:border-teal transition-all bg-offwhite"
              placeholder="Search users…" value={search} onChange={e=>setSearch(e.target.value)} />
          </div>
          <div className="flex gap-2 flex-wrap">
            {[['all','All'],['superadmin','Super Admin'],['hospitaladmin','Hospital Admin'],['doctor','Doctor']].map(([v,l])=>(
              <button key={v} onClick={()=>setFilterRole(v)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${filterRole===v?'bg-navy text-white':'bg-offwhite text-textmuted hover:bg-teal-pale hover:text-teal'}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead><tr className="border-b border-gray-100">
              {['User','Hospital','Role','Status','Last Login','Joined',''].map(h=>(
                <th key={h} className="text-left text-[0.68rem] font-semibold uppercase tracking-wider text-textmuted px-4 py-3 whitespace-nowrap">{h}</th>
              ))}
            </tr></thead>
            <tbody>
              {filtered.map(u=>(
                <tr key={u.id} onClick={()=>setSelected(u.id)} className="border-b border-gray-50 hover:bg-teal-pale/40 cursor-pointer transition-colors group">
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-teal flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                        {u.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                      </div>
                      <div>
                        <div className="font-medium text-sm text-navy group-hover:text-teal transition-colors">{u.name}</div>
                        <div className="text-xs text-textmuted">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-textmuted max-w-[150px] truncate">{u.hospital}</td>
                  <td className="px-4 py-3.5"><span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${ROLE_COLORS[u.role]}`}>{ROLES[u.role]}</span></td>
                  <td className="px-4 py-3.5"><span className={`text-xs font-semibold px-2.5 py-1 rounded-full border capitalize ${STATUS_COLORS[u.status]}`}>{u.status}</span></td>
                  <td className="px-4 py-3.5 text-xs text-textmuted">{u.lastLogin}</td>
                  <td className="px-4 py-3.5 text-xs text-textmuted whitespace-nowrap">{u.joined}</td>
                  <td className="px-4 py-3.5"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 text-textmuted group-hover:text-teal transition-colors"><polyline points="9 18 15 12 9 6"/></svg></td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length===0 && <div className="text-center py-16 text-textmuted text-sm">No users found.</div>}
        </div>
        <div className="px-4 py-3 border-t border-gray-100 text-xs text-textmuted">Showing {filtered.length} of {USERS.length} users</div>
      </div>
      {selectedUser && <UserModal user={selectedUser} onClose={()=>setSelected(null)} />}
    </DashboardLayout>
  );
}